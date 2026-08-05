import { FormEvent, useState } from "react";
import { BackLink } from "../components/BackLink";
import { Countdown } from "../components/Countdown";
import { Photo } from "../components/Photo";
import { useOpeningGate } from "../hooks/useOpeningGate";
import { useReveal } from "../hooks/useReveal";

const schedule = [
  ["15:00", "Сбор гостей", "Игристое, лёгкие закуски и время увидеться до церемонии."],
  ["15:30", "Церемония", "Самые важные слова в кругу семьи и друзей."],
  ["16:30", "Праздничный ужин", "Тосты, музыка и любимые истории за одним столом."],
  ["22:00", "Торт и финал", "Сладкая точка вечера и огни на летней веранде."]
];

const gallery = [
  ["/budget/portrait.jpg", "Полина и Александр возле старинного здания"],
  ["/budget/kiss.jpg", "Чёрно-белый портрет молодожёнов"],
  ["/budget/piano.jpg", "Невеста в светлом интерьере у рояля"],
  ["/budget/window.jpg", "Молодожёны у большого окна"]
];

export function BudgetInvitation() {
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState("");
  const [guests, setGuests] = useState("1");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useOpeningGate(opened, "budget-main");
  useReveal(".budget .reveal");

  function openInvitation() {
    if (opening) return;
    setOpening(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => setOpened(true), reduced ? 20 : 720);
  }

  function submitRsvp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !attendance) {
      setError("Укажите имя и выберите, сможете ли вы прийти.");
      return;
    }
    const key = "budget-wedding-rsvp";
    const responses = JSON.parse(localStorage.getItem(key) ?? "[]") as unknown[];
    localStorage.setItem(key, JSON.stringify([...responses, { name: name.trim(), attendance, guests, message: message.trim(), createdAt: new Date().toISOString() }]));
    setError("");
    setSubmitted(true);
  }

  return (
    <div className="budget">
      <a className="skip-link" href="#budget-main">К содержанию</a>
      <BackLink label="В портфолио" />

      {!opened && (
        <section className={`budget-cover${opening ? " is-opening" : ""}`} aria-label="Открытие приглашения">
          <div className="budget-cover__card">
            <p>Приглашение на свадьбу</p>
            <span>П</span>
            <h1>Полина <i>&</i> Александр</h1>
            <time>18 · 07 · 2027</time>
            <button type="button" onClick={openInvitation} disabled={opening}>
              {opening ? "Открываем…" : "Открыть приглашение"}
            </button>
          </div>
        </section>
      )}

      <main id="budget-main" tabIndex={-1} aria-hidden={!opened} inert={!opened}>
        <header className="budget-hero">
          <Photo src="/budget/hero.jpg" alt="Полина и Александр в день свадьбы" />
          <div className="budget-hero__shade" />
          <div className="budget-hero__copy">
            <p>Save the date</p>
            <h1>Полина <span>&</span> Александр</h1>
            <time>18 июля 2027</time>
          </div>
          <span className="budget-hero__scroll">Листайте вниз <i>↓</i></span>
        </header>

        <section className="budget-letter reveal">
          <p className="budget-kicker">Дорогие родные и друзья!</p>
          <h2>Мы женимся</h2>
          <p>Совсем скоро состоится день, который невозможно представить без самых близких. Будем счастливы разделить с вами нашу свадьбу, обнять каждого и сохранить этот вечер в общей памяти.</p>
          <strong>Ждём вас 18 июля</strong>
        </section>

        <section className="budget-countdown reveal">
          <Countdown targetDate="2027-07-18T15:00:00+03:00" label="До нашей встречи" />
        </section>

        <section className="budget-program">
          <header className="budget-section-heading reveal">
            <span>01</span>
            <p>Программа</p>
            <h2>Как пройдёт<br />наш день</h2>
          </header>
          <ol>
            {schedule.map(([time, title, description]) => (
              <li className="reveal" key={time}>
                <time>{time}</time>
                <div><h3>{title}</h3><p>{description}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section className="budget-place reveal">
          <div className="budget-place__photo">
            <Photo src="/portfolio/detail.jpg" alt="Летняя сервировка свадебного стола" />
          </div>
          <div className="budget-place__copy">
            <span>02 · Место</span>
            <h2>Усадьба<br />«Белый сад»</h2>
            <address>Московская область, Истринский район,<br />Лесная дорога, 7</address>
            <p>Сбор гостей в 15:00. Для гостей будет организован трансфер от общей точки.</p>
            <a href="https://yandex.ru/maps/?text=%D0%98%D1%81%D1%82%D1%80%D0%B0%20%D0%9C%D0%BE%D1%81%D0%BA%D0%BE%D0%B2%D1%81%D0%BA%D0%B0%D1%8F%20%D0%BE%D0%B1%D0%BB%D0%B0%D1%81%D1%82%D1%8C" target="_blank" rel="noreferrer">Открыть маршрут ↗</a>
          </div>
        </section>

        <section className="budget-details">
          <article className="reveal">
            <span>03 · Dress code</span>
            <h2>Палитра вечера</h2>
            <p>Нам будет особенно приятно, если ваши образы поддержат спокойные природные оттенки праздника.</p>
            <div className="budget-palette" aria-label="Цвета дресс-кода">
              <i style={{ background: "#d8cbbb" }} title="Песочный" />
              <i style={{ background: "#a6ad94" }} title="Шалфей" />
              <i style={{ background: "#8f6e69" }} title="Какао" />
              <i style={{ background: "#313532" }} title="Графит" />
              <i style={{ background: "#ece8df" }} title="Молочный" />
            </div>
          </article>
          <article className="reveal">
            <span>04 · Пожелания</span>
            <h2>Несколько деталей</h2>
            <p>Не переживайте о выборе подарка — мы будем рады вкладу в наше первое семейное путешествие.</p>
            <p>А вместо большого букета можно подарить одну любимую ветку или подписанную открытку.</p>
          </article>
        </section>

        <section className="budget-gallery">
          <header className="budget-section-heading reveal">
            <span>05</span><p>Наша история</p><h2>Несколько<br />любимых кадров</h2>
          </header>
          <div>
            {gallery.map(([src, alt], index) => (
              <figure className={`reveal budget-gallery__item budget-gallery__item--${index + 1}`} key={src}>
                <Photo src={src} alt={alt} />
              </figure>
            ))}
          </div>
        </section>

        <section className="budget-rsvp reveal">
          <div className="budget-rsvp__heading">
            <span>06 · Анкета гостя</span>
            <h2>Будете<br />с нами?</h2>
            <p>Пожалуйста, ответьте до 30 июня 2027 года.</p>
          </div>
          {submitted ? (
            <div className="budget-rsvp__success" role="status"><strong>Спасибо!</strong><p>Ваш ответ сохранён на этом устройстве.</p></div>
          ) : (
            <form className="budget-rsvp__form" onSubmit={submitRsvp} noValidate>
              {error && <p className="budget-rsvp__error" role="alert">{error}</p>}
              <label><span>Имя и фамилия *</span><input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" /></label>
              <fieldset>
                <legend>Сможете присутствовать? *</legend>
                <label><input type="radio" name="budget-attendance" checked={attendance === "yes"} onChange={() => setAttendance("yes")} /><span>Да, с радостью</span></label>
                <label><input type="radio" name="budget-attendance" checked={attendance === "no"} onChange={() => setAttendance("no")} /><span>К сожалению, нет</span></label>
              </fieldset>
              {attendance === "yes" && <label><span>Количество гостей</span><select value={guests} onChange={(event) => setGuests(event.target.value)}><option value="1">1</option><option value="2">2</option><option value="3">3</option></select></label>}
              <label><span>Комментарий</span><textarea rows={4} value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Пожелания, аллергии или важные детали" /></label>
              <button type="submit">Отправить ответ</button>
            </form>
          )}
        </section>

        <footer className="budget-final">
          <p>До встречи этим летом</p>
          <h2>П <i>&</i> А</h2>
          <time>18 · 07 · 2027</time>
        </footer>
      </main>
    </div>
  );
}
