import { useMemo, useState } from "react";
import { BackLink } from "../components/BackLink";
import { Countdown } from "../components/Countdown";
import { Photo } from "../components/Photo";
import { RsvpForm } from "../components/RsvpForm";
import { VenueMap } from "../components/VenueMap";
import { wedding } from "../data/wedding";
import { useOpeningGate } from "../hooks/useOpeningGate";
import { useReveal } from "../hooks/useReveal";
import { useScrollProgress } from "../hooks/useScrollProgress";

export function RomanticEditorial() {
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const progress = useScrollProgress();
  useOpeningGate(opened, "editorial-main");
  useReveal();

  const guest = useMemo(() => {
    const value = new URLSearchParams(window.location.search).get("guest")?.trim();
    return value ? value.slice(0, 80) : "";
  }, []);

  const greeting = guest ? `Дорогой ${guest}!` : wedding.universalGreeting;

  function openInvitation() {
    if (opening) return;
    setOpening(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => setOpened(true), reduced ? 30 : 2_050);
  }

  return (
    <div className="editorial" style={{ "--editorial-scroll": progress } as React.CSSProperties}>
      <a className="skip-link" href="#editorial-main">К содержанию</a>
      <BackLink />

      {!opened && (
        <div className={`editorial-opening${opening ? " is-opening" : ""}`}>
          <p className="editorial-opening__issue">Частное приглашение · выпуск 14/08</p>
          <div className="envelope" aria-label="Закрытое бумажное приглашение">
            <div className="envelope__card">
              <span>Save the date</span>
              <strong>{wedding.couple.groom}<i>&</i>{wedding.couple.bride}</strong>
              <p>{greeting}</p>
            </div>
            <div className="envelope__back" />
            <div className="envelope__flap" />
            <div className="envelope__front">
              <span className="envelope__monogram">{wedding.couple.short}</span>
            </div>
          </div>
          <button className="editorial-opening__button" onClick={openInvitation} disabled={opening}>
            {opening ? "Приглашение открывается…" : "Открыть приглашение"}
          </button>
          <span className="editorial-opening__hint">нажмите, чтобы продолжить</span>
        </div>
      )}

      <main id="editorial-main" tabIndex={-1} aria-hidden={!opened} inert={!opened}>
        <header className="editorial-hero">
          <div className="editorial-hero__rail">
            <span>Wedding journal</span>
            <span>No. 01</span>
          </div>
          <div className="editorial-hero__copy">
            <p>Приглашение на свадьбу</p>
            <h1>
              {wedding.couple.groom}
              <em>&</em>
              {wedding.couple.bride}
            </h1>
            <div className="editorial-hero__date">
              <span>Суббота</span>
              <strong>14</strong>
              <span>Августа<br />2027</span>
            </div>
          </div>
          <figure className="editorial-hero__photo">
            <Photo
              src={wedding.photos[1].src}
              alt={wedding.photos[1].alt}
            />
            <figcaption>
              <span>История в лицах</span>
              <span>Алтай / 2027</span>
            </figcaption>
          </figure>
        </header>

        <section className="editorial-letter reveal">
          <div className="editorial-section-mark">
            <span>01</span>
            <i>Обращение</i>
          </div>
          <div>
            <p className="editorial-kicker">{greeting}</p>
            <h2>В нашей жизни предстоят счастливые перемены.</h2>
          </div>
          <div className="editorial-letter__body">
            <p>{wedding.invitation}</p>
            <div className="editorial-signature">
              С любовью,<br />{wedding.couple.groom} и {wedding.couple.bride}
            </div>
          </div>
        </section>

        <section className="editorial-countdown reveal" aria-label="Обратный отсчёт">
          <div className="editorial-countdown__word">Save</div>
          <Countdown label="До нашей встречи осталось" />
          <div className="editorial-countdown__word">Date</div>
        </section>

        <section className="editorial-program reveal">
          <div className="editorial-section-mark">
            <span>02</span>
            <i>Программа</i>
          </div>
          <div className="editorial-program__heading">
            <p>Порядок дня</p>
            <h2>Один день.<br />Четыре главы.</h2>
          </div>
          <ol>
            {wedding.schedule.map((item, index) => (
              <li key={item.time}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <time>{item.time}</time>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="editorial-venue reveal">
          <div className="editorial-venue__photo">
            <Photo src={wedding.venue.photo} alt="Деревянная резиденция «Тихая вода» у озера" />
            <span>51.94° N / 85.80° E</span>
          </div>
          <div className="editorial-venue__copy">
            <div className="editorial-section-mark">
              <span>03</span>
              <i>Место</i>
            </div>
            <p className="editorial-kicker">Точка встречи</p>
            <h2>{wedding.venue.name}</h2>
            <p>{wedding.venue.address}</p>
            <strong>{wedding.venue.gatheringTime}</strong>
            <VenueMap variant="editorial" />
            <div className="editorial-actions">
              <a href={wedding.venue.routeUrl} target="_blank" rel="noreferrer">Построить маршрут ↗</a>
              <a href={wedding.venue.mapUrl} target="_blank" rel="noreferrer">Открыть в Яндекс Картах</a>
            </div>
          </div>
        </section>

        <section className="editorial-wishes reveal">
          <div className="editorial-wishes__title">
            <span>04 / детали</span>
            <h2>О подарках<br />и оттенках</h2>
          </div>
          <article>
            <span>Подарки</span>
            <h3>Букет, который останется в памяти</h3>
            <p>{wedding.wishes.gifts}</p>
            <p>{wedding.wishes.flowers}</p>
          </article>
          <article>
            <span>Dress code</span>
            <h3>Палитра нашего вечера</h3>
            <p>{wedding.dressCode.text}</p>
            <div className="editorial-palette" aria-label="Цвета дресс-кода">
              {wedding.dressCode.colors.map((color) => (
                <span key={color.hex} title={color.name} style={{ background: color.hex }}>
                  <i>{color.name}</i>
                </span>
              ))}
            </div>
          </article>
        </section>

        <section className="editorial-gallery reveal">
          <div className="editorial-section-mark">
            <span>05</span>
            <i>Архив</i>
          </div>
          <div className="editorial-gallery__lead">
            <p>До свадьбы</p>
            <h2>Несколько кадров<br />нашей истории</h2>
          </div>
          {wedding.photos.slice(0, 3).map((photo, index) => (
            <figure key={photo.src} className={`editorial-gallery__item editorial-gallery__item--${index + 1}`}>
              <Photo src={photo.src} alt={photo.alt} />
              <figcaption><span>{photo.caption}</span><time>{photo.date}</time></figcaption>
            </figure>
          ))}
        </section>

        <section className="editorial-rsvp reveal">
          <div className="editorial-rsvp__heading">
            <span>06 / R.S.V.P.</span>
            <h2>Будете<br />с нами?</h2>
            <p>Ваши ответы помогут нам позаботиться о каждом госте.</p>
          </div>
          <RsvpForm idPrefix="editorial" />
        </section>

        <section className="editorial-contact reveal">
          <div>
            <span>Есть вопрос?</span>
            <h2>Свяжитесь с нашим организатором</h2>
          </div>
          <div>
            <strong>{wedding.organizer.name}</strong>
            <a href={wedding.organizer.phoneHref}>{wedding.organizer.phone}</a>
          </div>
          <nav aria-label="Мессенджеры организатора">
            <a href={wedding.organizer.telegram} target="_blank" rel="noreferrer">Telegram ↗</a>
            <a href={wedding.organizer.whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a>
          </nav>
        </section>

        <footer className="editorial-final">
          <span className="editorial-final__vertical">thank you for being part of our story</span>
          <p>Будем счастливы<br />видеть вас</p>
          <h2>{wedding.couple.groom} <em>&</em> {wedding.couple.bride}</h2>
          <time>14 · 08 · 2027</time>
        </footer>
      </main>
    </div>
  );
}
