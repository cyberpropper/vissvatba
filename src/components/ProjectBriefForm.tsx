import { FormEvent, useState } from "react";

type BriefState = {
  name: string;
  contact: string;
  date: string;
  location: string;
  guests: string;
  format: string;
  budget: string;
  features: string[];
  materials: string;
  details: string;
  consent: boolean;
};

const initialBrief: BriefState = {
  name: "",
  contact: "",
  date: "",
  location: "",
  guests: "",
  format: "",
  budget: "",
  features: [],
  materials: "",
  details: "",
  consent: false
};

const featureOptions = [
  "Анкета гостей",
  "Тайминг",
  "Карта и трансфер",
  "Меню и аллергии",
  "Галерея",
  "Музыка",
  "Второй день",
  "Чат гостей",
  "Персональные обращения"
];

export function ProjectBriefForm() {
  const [brief, setBrief] = useState(initialBrief);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);
  const [sending, setSending] = useState(false);

  function toggleFeature(feature: string) {
    setBrief((current) => ({
      ...current,
      features: current.features.includes(feature)
        ? current.features.filter((item) => item !== feature)
        : [...current.features, feature]
    }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: string[] = [];
    if (!brief.name.trim()) nextErrors.push("Укажите, как к вам обращаться.");
    if (!brief.contact.trim()) nextErrors.push("Оставьте телефон или ник в Telegram.");
    if (!brief.format) nextErrors.push("Выберите подходящий формат.");
    if (!brief.consent) nextErrors.push("Подтвердите согласие на обработку данных.");

    setErrors(nextErrors);
    if (nextErrors.length) {
      requestAnimationFrame(() => document.getElementById("brief-errors")?.focus());
      return;
    }

    setSending(true);
    try {
      const response = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...brief, website })
      });
      const responseBody = await response.text();
      let result: { ok?: boolean; error?: string } = {};
      if (responseBody) {
        try {
          result = JSON.parse(responseBody) as { ok?: boolean; error?: string };
        } catch {
          throw new Error("Сервер отправки настроен неправильно. Проверьте тип сервиса и команду запуска на Render.");
        }
      }
      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Сервер отправки не отвечает. Попробуйте ещё раз позже.");
      }

      const storageKey = "wedding-website-briefs";
      const current = JSON.parse(localStorage.getItem(storageKey) ?? "[]") as unknown[];
      localStorage.setItem(storageKey, JSON.stringify([...current, { ...brief, createdAt: new Date().toISOString() }]));
      setSaved(true);
      setErrors([]);
    } catch (error) {
      setErrors([error instanceof Error ? error.message : "Не удалось отправить заявку. Попробуйте ещё раз."]);
      requestAnimationFrame(() => document.getElementById("brief-errors")?.focus());
    } finally {
      setSending(false);
    }
  }

  if (saved) {
    return (
      <div className="brief-success" role="status">
        <span>✓</span>
        <h3>Заявка отправлена</h3>
        <p>Спасибо! Данные уже переданы менеджеру в Telegram. Мы свяжемся с вами по указанному контакту.</p>
        <button type="button" onClick={() => { setBrief(initialBrief); setWebsite(""); setSaved(false); }}>Заполнить ещё одну</button>
      </div>
    );
  }

  return (
    <form className="brief-form" onSubmit={submit} noValidate>
      <label className="brief-honeypot" aria-hidden="true">
        <span>Ваш сайт</span>
        <input value={website} onChange={(event) => setWebsite(event.target.value)} tabIndex={-1} autoComplete="off" />
      </label>
      {errors.length > 0 && (
        <div className="brief-form__errors" id="brief-errors" role="alert" tabIndex={-1}>
          <strong>Проверьте форму:</strong>
          <ul>{errors.map((error) => <li key={error}>{error}</li>)}</ul>
        </div>
      )}

      <label className="brief-field">
        <span>Ваше имя *</span>
        <input value={brief.name} onChange={(event) => setBrief({ ...brief, name: event.target.value })} autoComplete="name" placeholder="Например, Анна" />
      </label>
      <label className="brief-field">
        <span>Телефон или Telegram *</span>
        <input value={brief.contact} onChange={(event) => setBrief({ ...brief, contact: event.target.value })} placeholder="+7 999 000-00-00 или @username" />
      </label>
      <label className="brief-field">
        <span>Дата свадьбы</span>
        <input type="date" value={brief.date} onChange={(event) => setBrief({ ...brief, date: event.target.value })} />
      </label>
      <label className="brief-field">
        <span>Город и площадка</span>
        <input value={brief.location} onChange={(event) => setBrief({ ...brief, location: event.target.value })} placeholder="Например, Екатеринбург, усадьба…" />
      </label>
      <label className="brief-field">
        <span>Количество гостей</span>
        <input type="number" min="1" inputMode="numeric" value={brief.guests} onChange={(event) => setBrief({ ...brief, guests: event.target.value })} placeholder="Например, 60" />
      </label>
      <label className="brief-field">
        <span>Формат сайта *</span>
        <select value={brief.format} onChange={(event) => setBrief({ ...brief, format: event.target.value })}>
          <option value="">Выберите формат</option>
          <option value="template">Шаблонный — 3 000 ₽</option>
          <option value="individual">Индивидуальный</option>
          <option value="special">Сложный special project</option>
          <option value="unsure">Пока не знаю</option>
        </select>
      </label>
      <label className="brief-field brief-field--wide">
        <span>Ориентир по бюджету</span>
        <select value={brief.budget} onChange={(event) => setBrief({ ...brief, budget: event.target.value })}>
          <option value="">Не определились</option>
          <option value="3000">3 000 ₽</option>
          <option value="15000-30000">15 000–30 000 ₽</option>
          <option value="30000+">Более 30 000 ₽</option>
        </select>
      </label>

      <fieldset className="brief-features brief-field--wide">
        <legend>Что точно понадобится</legend>
        <div>
          {featureOptions.map((feature) => (
            <label key={feature}>
              <input type="checkbox" checked={brief.features.includes(feature)} onChange={() => toggleFeature(feature)} />
              <span>{feature}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="brief-field brief-field--wide">
        <span>Ссылка на фотографии или папку с материалами</span>
        <input type="url" value={brief.materials} onChange={(event) => setBrief({ ...brief, materials: event.target.value })} placeholder="Облако, Яндекс Диск, Google Drive…" />
      </label>

      <label className="brief-field brief-field--wide">
        <span>Расскажите о концепции или пришлите ссылки</span>
        <textarea rows={5} value={brief.details} onChange={(event) => setBrief({ ...brief, details: event.target.value })} placeholder="Стиль, площадка, палитра, настроение, важные детали…" />
      </label>

      <label className="brief-consent brief-field--wide">
        <input type="checkbox" checked={brief.consent} onChange={(event) => setBrief({ ...brief, consent: event.target.checked })} />
        <span>Согласен(а) на обработку указанных данных для связи по заявке *</span>
      </label>

      <div className="brief-submit brief-field--wide">
        <button type="submit" disabled={sending}>{sending ? "Отправляем…" : "Отправить заявку"} <span>↗</span></button>
        <p>Ответ придёт менеджеру в Telegram.</p>
      </div>
    </form>
  );
}
