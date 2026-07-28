import { useState } from "react";
import { BackLink } from "../components/BackLink";
import { Countdown } from "../components/Countdown";
import { Photo } from "../components/Photo";
import { RsvpForm } from "../components/RsvpForm";
import { VenueMap } from "../components/VenueMap";
import { wedding } from "../data/wedding";
import { useAmbientAudio } from "../hooks/useAmbientAudio";
import { useOpeningGate } from "../hooks/useOpeningGate";
import { useReveal } from "../hooks/useReveal";
import { useScrollProgress } from "../hooks/useScrollProgress";

export function CinematicWedding() {
  const [started, setStarted] = useState(false);
  const [leavingIntro, setLeavingIntro] = useState(false);
  const progress = useScrollProgress();
  const audio = useAmbientAudio();
  useOpeningGate(started, "cinematic-main");
  useReveal(".cinematic .reveal");

  function startFilm() {
    if (leavingIntro) return;
    setLeavingIntro(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => setStarted(true), reduced ? 20 : 900);
  }

  return (
    <div className="cinematic">
      <a className="skip-link" href="#cinematic-main">К содержанию</a>
      <BackLink light />
      <div className="cinematic-progress" aria-hidden="true">
        <span style={{ width: `${progress * 100}%` }} />
      </div>
      <div className="cinematic-grain" aria-hidden="true" />

      {!started && (
        <section className={`cinematic-intro${leavingIntro ? " is-leaving" : ""}`} aria-label="Титры приглашения">
          <Photo src={wedding.photos[0].src} alt="" />
          <div className="cinematic-intro__shade" />
          <div className="cinematic-intro__titles">
            <p className="cinematic-title cinematic-title--1">Этим летом</p>
            <p className="cinematic-title cinematic-title--2">начинается наша<br />главная история</p>
            <h1 className="cinematic-title cinematic-title--3">
              {wedding.couple.groom} <i>×</i> {wedding.couple.bride}
            </h1>
            <time className="cinematic-title cinematic-title--4">{wedding.date.numeric}</time>
            <button className="cinematic-title cinematic-title--5" onClick={startFilm} disabled={leavingIntro}>
              Смотреть приглашение
              <span aria-hidden="true">▶</span>
            </button>
          </div>
          <span className="cinematic-intro__rating">Семейная премьера · 0+</span>
        </section>
      )}

      <button
        className={`cinematic-sound${audio.playing ? " is-playing" : ""}`}
        type="button"
        onClick={() => void audio.toggle()}
        aria-label={audio.playing ? "Выключить фоновую музыку" : "Включить фоновую музыку"}
        aria-pressed={audio.playing}
      >
        <span aria-hidden="true">{audio.playing ? "Ⅱ" : "♪"}</span>
        <small>{audio.playing ? "sound on" : "sound off"}</small>
      </button>

      <main id="cinematic-main" tabIndex={-1} aria-hidden={!started} inert={!started}>
        <section className="cinematic-opening-shot cinematic-chapter">
          <Photo src={wedding.photos[0].src} alt={wedding.photos[0].alt} />
          <div className="cinematic-overlay" />
          <div className="cinematic-opening-shot__copy reveal">
            <span>Глава первая · приглашение</span>
            <p>{wedding.universalGreeting}</p>
            <h2>Некоторые истории хочется смотреть снова и снова.</h2>
            <div className="cinematic-opening-shot__note">
              <p>{wedding.invitation}</p>
              <time>{wedding.date.display}</time>
            </div>
          </div>
          <div className="cinematic-scroll-cue" aria-hidden="true">
            <span />
            листайте
          </div>
        </section>

        <section className="cinematic-date cinematic-chapter">
          <div className="cinematic-date__flare" aria-hidden="true" />
          <div className="cinematic-date__copy reveal">
            <p>Дата премьеры</p>
            <h2><span>14</span><i>/</i><span>08</span><i>/</i><span>27</span></h2>
            <Countdown label="До начала сеанса" />
          </div>
          <blockquote className="reveal">
            «Будем рады, если первый кадр нашей семейной жизни начнётся рядом с вами».
          </blockquote>
        </section>

        <section className="cinematic-scenes">
          <header className="cinematic-scenes__header reveal">
            <span>Production schedule</span>
            <h2>Сцены<br />этого дня</h2>
          </header>
          <div className="cinematic-scenes__list">
            {wedding.schedule.map((item, index) => (
              <article className="cinematic-scene reveal" key={item.time}>
                <div className="cinematic-scene__number">
                  <span>Scene</span>
                  <strong>{String(index + 1).padStart(2, "0")}</strong>
                </div>
                <time>{item.time}</time>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <span className="cinematic-scene__duration">
                  {index === 0 ? "00:30" : index === 1 ? "01:00" : index === 2 ? "05:30" : "∞"}
                </span>
              </article>
            ))}
          </div>
        </section>

        <section className="cinematic-venue cinematic-chapter">
          <Photo src={wedding.venue.photo} alt="Лесная резиденция «Тихая вода» на берегу озера" />
          <div className="cinematic-overlay cinematic-overlay--venue" />
          <div className="cinematic-venue__copy reveal">
            <p>Основная локация</p>
            <h2>{wedding.venue.name}</h2>
            <address>{wedding.venue.address}</address>
            <strong>{wedding.venue.gatheringTime}</strong>
          </div>
          <div className="cinematic-venue__map reveal">
            <VenueMap variant="cinematic" />
            <div>
              <a href={wedding.venue.routeUrl} target="_blank" rel="noreferrer">Построить маршрут</a>
              <a href={wedding.venue.mapUrl} target="_blank" rel="noreferrer">Яндекс Карты ↗</a>
            </div>
          </div>
        </section>

        <section className="cinematic-details">
          <div className="cinematic-details__image">
            <Photo src={wedding.photos[2].src} alt={wedding.photos[2].alt} />
            <span>wardrobe / props</span>
          </div>
          <div className="cinematic-details__copy">
            <article className="reveal">
              <span>Detail 01</span>
              <h2>Подарки</h2>
              <p>{wedding.wishes.gifts}</p>
              <p>{wedding.wishes.flowers}</p>
            </article>
            <article className="reveal">
              <span>Detail 02</span>
              <h2>Dress code</h2>
              <p>{wedding.dressCode.text}</p>
              <div className="cinematic-palette" aria-label="Цвета дресс-кода">
                {wedding.dressCode.colors.map((color) => (
                  <span key={color.hex}>
                    <i style={{ background: color.hex }} />
                    {color.name}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="cinematic-montage">
          <header className="reveal">
            <span>Previously in our story</span>
            <h2>До премьеры</h2>
          </header>
          <div className="cinematic-filmstrip">
            {[...wedding.photos.slice(0, 3), ...wedding.photos.slice(0, 2)].map((photo, index) => (
              <figure key={`${photo.src}-${index}`}>
                <Photo src={photo.src} alt={photo.alt} />
                <figcaption>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{photo.caption}</p>
                  <time>{photo.date}</time>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="cinematic-rsvp">
          <div className="cinematic-rsvp__heading reveal">
            <span>Guest casting</span>
            <h2>Ваша роль<br />подтверждена?</h2>
            <p>Пожалуйста, заполните анкету до {wedding.date.rsvpDeadlineDisplay}.</p>
          </div>
          <div className="cinematic-rsvp__form reveal">
            <RsvpForm idPrefix="cinematic" />
          </div>
        </section>

        <section className="cinematic-contact">
          <span>Production contact</span>
          <div className="reveal">
            <p>Организатор свадьбы</p>
            <h2>{wedding.organizer.name}</h2>
            <a href={wedding.organizer.phoneHref}>{wedding.organizer.phone}</a>
          </div>
          <nav aria-label="Контакты организатора">
            <a href={wedding.organizer.telegram} target="_blank" rel="noreferrer">Telegram</a>
            <a href={wedding.organizer.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          </nav>
        </section>

        <footer className="cinematic-credits">
          <div className="cinematic-credits__flare" aria-hidden="true" />
          <p>Продолжение следует…</p>
          <h2>{wedding.couple.groom} <i>×</i> {wedding.couple.bride}</h2>
          <time>{wedding.date.numeric}</time>
          <div>
            <span>Будем счастливы увидеть вас</span>
            <p>на премьере нашей семейной истории</p>
          </div>
          <small>Сделано с любовью · финальные титры</small>
        </footer>
      </main>
    </div>
  );
}
