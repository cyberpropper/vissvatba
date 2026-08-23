const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 5;
const attempts = new Map();

const powershellTelegramScript = String.raw`
$ErrorActionPreference = 'Stop'
$utf8Body = [System.Convert]::FromBase64String($env:TELEGRAM_REQUEST_BASE64)
$uri = 'https://api.telegram.org/bot{0}/sendMessage' -f $env:TELEGRAM_BOT_TOKEN
$result = Invoke-RestMethod -Method Post -Uri $uri -ContentType 'application/json; charset=utf-8' -Body $utf8Body -TimeoutSec 15
[Console]::Out.Write(($result | ConvertTo-Json -Compress -Depth 5))
`;

const formatLabels = {
  template: "Шаблонный — 3 000 ₽",
  individual: "Индивидуальный — от 15 000 ₽",
  special: "Special project — от 30 000 ₽",
  unsure: "Пока не определились"
};

const budgetLabels = {
  "3000": "3 000 ₽",
  "15000-30000": "15 000–30 000 ₽",
  "30000+": "Более 30 000 ₽"
};

function sendJson(response, status, payload) {
  response.statusCode = status;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "no-store");
  response.end(JSON.stringify(payload));
}

function clean(value, maxLength = 500) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function clientAddress(request) {
  const forwarded = request.headers["x-forwarded-for"];
  return (Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(",")[0])?.trim()
    || request.socket.remoteAddress
    || "unknown";
}

function isRateLimited(address) {
  const now = Date.now();
  const recent = (attempts.get(address) || []).filter((timestamp) => now - timestamp < RATE_WINDOW_MS);
  recent.push(now);
  attempts.set(address, recent);
  return recent.length > RATE_LIMIT;
}

async function readJson(request) {
  let body = "";
  for await (const chunk of request) {
    body += chunk;
    if (body.length > 32_000) throw new Error("PAYLOAD_TOO_LARGE");
  }
  return JSON.parse(body || "{}");
}

function formatMessage(payload) {
  const lines = [
    "💌 Новая заявка на свадебный сайт",
    "",
    `Имя: ${payload.name}`,
    `Контакт: ${payload.contact}`,
    `Дата свадьбы: ${payload.date || "не указана"}`,
    `Город и площадка: ${payload.location || "не указаны"}`,
    `Количество гостей: ${payload.guests || "не указано"}`,
    `Формат: ${formatLabels[payload.format] || payload.format}`,
    `Бюджет: ${budgetLabels[payload.budget] || payload.budget || "не определён"}`,
    `Функции: ${payload.features.length ? payload.features.join(", ") : "не выбраны"}`,
    `Материалы: ${payload.materials || "не приложены"}`,
    "",
    "Концепция и пожелания:",
    payload.details || "не указаны",
    "",
    `Отправлено: ${new Date().toLocaleString("ru-RU", { timeZone: "Asia/Barnaul" })}`
  ];

  return lines.join("\n").slice(0, 4096);
}

async function sendWithPowerShell(token, requestBody) {
  const { spawn } = await import("node:child_process");
  const encodedRequest = Buffer.from(JSON.stringify(requestBody), "utf8").toString("base64");

  return new Promise((resolve, reject) => {
    const child = spawn(
      "powershell.exe",
      ["-NoProfile", "-NonInteractive", "-Command", powershellTelegramScript],
      {
        env: {
          ...process.env,
          TELEGRAM_BOT_TOKEN: token,
          TELEGRAM_REQUEST_BASE64: encodedRequest
        },
        stdio: ["ignore", "pipe", "pipe"],
        windowsHide: true
      }
    );
    let stdout = "";
    let stderr = "";
    const timer = setTimeout(() => child.kill(), 18_000);

    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (chunk) => { stdout += chunk; });
    child.stderr.on("data", (chunk) => { stderr += chunk; });
    child.on("error", reject);
    child.on("close", (code) => {
      clearTimeout(timer);
      if (code !== 0) {
        reject(new Error(`POWERSHELL_TELEGRAM_FAILED:${stderr.slice(0, 160)}`));
        return;
      }
      try {
        resolve(JSON.parse(stdout));
      } catch {
        reject(new Error("POWERSHELL_TELEGRAM_INVALID_RESPONSE"));
      }
    });
  });
}

async function sendToTelegram(token, requestBody) {
  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestBody),
      signal: AbortSignal.timeout(12_000)
    });
    const result = await response.json();
    return {
      ok: response.ok && result.ok === true,
      status: response.status,
      description: result.description
    };
  } catch (error) {
    if (process.platform !== "win32") throw error;
    const result = await sendWithPowerShell(token, requestBody);
    return {
      ok: result.ok === true,
      status: result.ok === true ? 200 : 502,
      description: result.description
    };
  }
}

export async function handleBriefRequest(request, response, config = process.env) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    sendJson(response, 405, { ok: false, error: "Метод не поддерживается." });
    return;
  }

  if (isRateLimited(clientAddress(request))) {
    sendJson(response, 429, { ok: false, error: "Слишком много попыток. Попробуйте позже." });
    return;
  }

  const token = config.TELEGRAM_BOT_TOKEN;
  const chatId = config.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    sendJson(response, 503, { ok: false, error: "Отправка заявок временно не настроена." });
    return;
  }

  try {
    const body = await readJson(request);
    if (clean(body.website, 100)) {
      sendJson(response, 200, { ok: true });
      return;
    }

    const payload = {
      name: clean(body.name, 120),
      contact: clean(body.contact, 160),
      date: clean(body.date, 30),
      location: clean(body.location, 220),
      guests: clean(body.guests, 20),
      format: clean(body.format, 40),
      budget: clean(body.budget, 40),
      features: Array.isArray(body.features)
        ? body.features.map((item) => clean(item, 80)).filter(Boolean).slice(0, 15)
        : [],
      materials: clean(body.materials, 500),
      details: clean(body.details, 1800),
      consent: body.consent === true
    };

    if (!payload.name || !payload.contact || !payload.format || !payload.consent) {
      sendJson(response, 400, { ok: false, error: "Заполните обязательные поля." });
      return;
    }

    const telegramResult = await sendToTelegram(token, {
      chat_id: chatId,
      text: formatMessage(payload),
      disable_web_page_preview: true
    });

    if (!telegramResult.ok) {
      console.error("Telegram rejected the brief:", telegramResult.description || telegramResult.status);
      sendJson(response, 502, { ok: false, error: "Telegram не принял заявку. Попробуйте ещё раз." });
      return;
    }

    sendJson(response, 200, { ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "UNKNOWN_ERROR";
    console.error("Brief delivery failed:", message);
    const status = message === "PAYLOAD_TOO_LARGE" ? 413 : 500;
    sendJson(response, status, { ok: false, error: "Не удалось отправить заявку. Попробуйте ещё раз." });
  }
}
