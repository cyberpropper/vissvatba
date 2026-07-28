import { useState } from "react";
import { BackLink } from "../components/BackLink";
import { Countdown } from "../components/Countdown";
import { Photo } from "../components/Photo";
import { RsvpForm } from "../components/RsvpForm";
import { VenueMap } from "../components/VenueMap";
import { wedding } from "../data/wedding";
import { useOpeningGate } from "../hooks/useOpeningGate";
import { useReveal } from "../hooks/useReveal";
import { useScrollProgress } from "../hooks/useScrollProgress";

const storySteps = [
  {
    title: "Мы встретились",
    date: "Весна 2023",
    text: "Случайный разговор затянулся до ночи. Тогда мы ещё не знали, что это первая страница большой истории.",
    photo: wedding.photos[0],
    decoration: "coordinates"
  },
  {
    title: "Первое путешествие",
    date: "Октябрь 2026",
    text: "Собрали один чемодан на двоих, перепутали платформу и поняли: вместе нам интересно даже теряться.",
    photo: wedding.photos[2],
    decoration: "ticket"
  },
  {
    title: "Тот самый вопрос",
    date: "Декабрь 2026",
    text: "Без лишних слов, но с дрожью в голосе. Ответ прозвучал быстрее, чем успела закончиться фраза.",
    photo: wedding.photos[1],
    decoration: "film"
  },
  {
    title: "Мы сказали «да»",
    date: "14 августа 2027",
    text: "Назначили день, нашли место у воды и начали считать недели до встречи со всеми, кого любим.",
    photo: wedding.photos[0],
    decoration: "postcard"
  },
  {
    title: "Теперь ждём вас",
    date: "Следующая остановка",
    text: "Наша история станет ещё счастливее, если эта страница будет написана вместе с вами.",
    photo: wedding.photos[3],
    decoration: "note"
  }
];

export function InteractiveLoveStory() {
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const [found, setFound] = useState<number[]>([]);
  const progress = useScrollProgress();
  useOpeningGate(opened, "story-main");
  useReveal(".story .reveal");

  function openAlbum() {
    if (opening) return;
    setOpening(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => setOpened(true), reduced ? 20 : 1_750);
  }

  function findHeart(id: number) {
    setFound((current) => current.includes(id) ? current : [...current, id]);
  }

  return (
    <div className="story" style={{ "--story-progress": `${progress * 100}%` } as React.CSSProperties}>
      <a className="skip-link" href="#story-main">К содержанию</a>
      <BackLink />

      {!opened && (
        <section className={`story-cover${opening ? " is-opening" : ""}`} aria-label="Обложка истории">
          <div className="story-cover__book">
            <span className="story-cover__tape" aria-hidden="true" />
            <p>личный альбом</p>
            <h1>Наша<br />история</h1>
            <div className="story-cover__photo">
              <Photo src={wedding.photos[0].src} alt={wedding.photos[0].alt} />
              <span>{wedding.couple.groom} + {wedding.couple.bride}</span>
            </div>
            <time>{wedding.date.numeric}</time>
            <button onClick={openAlbum} disabled={opening}>
              {opening ? "Перелистываем…" : "Открыть альбом"}
              <span aria-hidden="true">→</span>
            </button>
          </div>
          <span className="story-cover__elastic" aria-hidden="true" />
        </section>
      )}

      <aside className="story-progress" aria-label={`Найдено деталей: ${found.length} из 3`}>
        <span className="story-progress__start">начало</span>
        <span className="story-progress__line"><i /></span>
        <span className="story-progress__car" aria-hidden="true">▰</span>
        <span className="story-progress__end">14.08</span>
      </aside>

      <div className="story-found" aria-live="polite">
        <span>{found.length} / 3</span>
        <p>{found.length === 3 ? "Все детали найдены" : "Спрятанные детали"}</p>
      </div>

      {found.length === 3 && (
        <div className="story-toast" role="status">
          <button aria-label="Закрыть сообщение" onClick={() => setFound([])}>×</button>
          <strong>Вы нашли все детали нашей истории.</strong>
          <p>Теперь осталось встретиться на свадьбе!</p>
        </div>
      )}

      <main id="story-main" tabIndex={-1} aria-hidden={!opened} inert={!opened}>
        <header className="story-hero">
          <span className="story-hero__sun" aria-hidden="true" />
          <div className="story-hero__copy">
            <p>Save our date · 14/08/2027</p>
            <h1>
              {wedding.couple.groom}
              <span>&</span>
              {wedding.couple.bride}
            </h1>
            <div className="story-hero__note">
              <span>Дорогие родные и друзья,</span>
              <p>листайте — мы собрали здесь несколько страниц о нас и одну очень важную для всех нас дату.</p>
            </div>
          </div>
          <figure className="story-polaroid story-polaroid--hero">
            <Photo src={wedding.photos[1].src} alt={wedding.photos[1].alt} />
            <figcaption>всё самое хорошее — впереди</figcaption>
          </figure>
          <div className="story-hero__ticket">
            <span>admit two</span>
            <strong>А + М</strong>
            <time>14 AUG 2027</time>
          </div>
          <button className="hidden-heart hidden-heart--1" onClick={() => findHeart(1)} disabled={found.includes(1)} aria-label="Найти первую спрятанную деталь">
            {found.includes(1) ? "✓" : "♥"}
          </button>
        </header>

        <section className="story-invite reveal">
          <div className="story-invite__stamp" aria-hidden="true">with love<br />from us</div>
          <p className="story-hand">Коротко о главном</p>
          <h2>Мы женимся<br />и очень ждём вас</h2>
          <p>{wedding.invitation}</p>
          <div className="story-invite__signature">{wedding.couple.groom} & {wedding.couple.bride}</div>
        </section>

        <section className="story-countdown reveal">
          <div className="story-countdown__calendar">
            <span>АВГУСТ</span>
            <strong>14</strong>
            <p>суббота · 15:30</p>
          </div>
          <Countdown label="Считаем дни до объятий" />
          <div className="story-countdown__scribble" aria-hidden="true">
            совсем<br />скоро!
            <svg viewBox="0 0 120 60"><path d="M5 16c27 0 45 24 76 20 17-2 25-14 32-27M99 8l14 1-4 13" /></svg>
          </div>
        </section>

        <section className="story-chapters">
          <header className="story-chapters__header reveal">
            <p>5 остановок</p>
            <h2>Маршрут нашей истории</h2>
            <span>Собрано из фотографий, билетов и очень личных воспоминаний</span>
          </header>
          <div className="story-chapters__path" aria-hidden="true" />
          {storySteps.map((step, index) => (
            <article className={`story-step story-step--${index + 1} reveal`} key={step.title}>
              <div className="story-step__number">{String(index + 1).padStart(2, "0")}</div>
              <figure className="story-polaroid">
                <Photo src={step.photo.src} alt={step.photo.alt} />
                <figcaption>{step.photo.caption}</figcaption>
              </figure>
              <div className="story-step__copy">
                <time>{step.date}</time>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
              {step.decoration === "coordinates" && (
                <div className="story-decor story-decor--coordinates">51.9422° N<br />85.8008° E</div>
              )}
              {step.decoration === "ticket" && (
                <div className="story-decor story-decor--ticket"><span>ONE WAY</span><b>TOGETHER</b><i>№ 1427</i></div>
              )}
              {step.decoration === "film" && (
                <div className="story-decor story-decor--film"><i /><i /><i /><span>frame 03</span></div>
              )}
              {step.decoration === "postcard" && (
                <div className="story-decor story-decor--postcard">ДА!<span>ответ, который<br />изменил всё</span></div>
              )}
              {step.decoration === "note" && (
                <div className="story-decor story-decor--note">ваше место<br />уже ждёт вас →</div>
              )}
              {index === 2 && (
                <button className="hidden-heart hidden-heart--2" onClick={() => findHeart(2)} disabled={found.includes(2)} aria-label="Найти вторую спрятанную деталь">
                  {found.includes(2) ? "✓" : "♥"}
                </button>
              )}
            </article>
          ))}
        </section>

        <section className="story-day">
          <header className="story-day__heading reveal">
            <p className="story-hand">План на день</p>
            <h2>Едем<br />на свадьбу!</h2>
            <span>{wedding.date.display}</span>
          </header>
          <div className="story-day__route">
            <div className="story-day__line" aria-hidden="true"><span>➤</span></div>
            {wedding.schedule.map((item, index) => (
              <article className="reveal" key={item.time}>
                <span>{index === 0 ? "◎" : index === 1 ? "◇" : index === 2 ? "♫" : "✦"}</span>
                <time>{item.time}</time>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="story-venue">
          <div className="story-venue__collage reveal">
            <figure className="story-polaroid">
              <Photo src={wedding.venue.photo} alt="Лесная резиденция «Тихая вода» у озера" />
              <figcaption>встречаемся здесь!</figcaption>
            </figure>
            <span className="story-venue__pin">место на карте<br />↘</span>
          </div>
          <div className="story-venue__copy reveal">
            <p className="story-hand">Следующая остановка</p>
            <h2>{wedding.venue.name}</h2>
            <address>{wedding.venue.address}</address>
            <strong>{wedding.venue.gatheringTime}</strong>
            <VenueMap variant="story" />
            <div>
              <a href={wedding.venue.routeUrl} target="_blank" rel="noreferrer">Построить маршрут →</a>
              <a href={wedding.venue.mapUrl} target="_blank" rel="noreferrer">Открыть в Яндекс Картах ↗</a>
            </div>
          </div>
          <button className="hidden-heart hidden-heart--3" onClick={() => findHeart(3)} disabled={found.includes(3)} aria-label="Найти третью спрятанную деталь">
            {found.includes(3) ? "✓" : "♥"}
          </button>
        </section>

        <section className="story-details">
          <article className="story-details__gift reveal">
            <span className="story-details__tape" aria-hidden="true" />
            <p className="story-hand">Маленькая просьба</p>
            <h2>Подарки</h2>
            <p>{wedding.wishes.gifts}</p>
            <p>{wedding.wishes.flowers}</p>
            <div aria-hidden="true">🍷</div>
          </article>
          <article className="story-details__dress reveal">
            <span>цветовая заметка № 04</span>
            <h2>Dress code</h2>
            <p>{wedding.dressCode.text}</p>
            <div className="story-palette" aria-label="Цвета дресс-кода">
              {wedding.dressCode.colors.map((color, index) => (
                <span key={color.hex} style={{ background: color.hex, transform: `rotate(${index % 2 ? 2 : -2}deg)` }}>
                  <i>{color.name}</i>
                </span>
              ))}
            </div>
          </article>
        </section>

        <section className="story-rsvp">
          <div className="story-rsvp__card reveal">
            <header>
              <p className="story-hand">Последняя страница — ваша</p>
              <h2>Ответная<br />открытка</h2>
              <span>Заполните до {wedding.date.rsvpDeadlineDisplay}</span>
            </header>
            <RsvpForm idPrefix="story" />
          </div>
        </section>

        <section className="story-contact reveal">
          <div className="story-contact__avatar">О</div>
          <div>
            <p>По всем вопросам поможет</p>
            <h2>{wedding.organizer.name}</h2>
            <a href={wedding.organizer.phoneHref}>{wedding.organizer.phone}</a>
          </div>
          <nav aria-label="Мессенджеры организатора">
            <a href={wedding.organizer.telegram} target="_blank" rel="noreferrer">написать в Telegram ↗</a>
            <a href={wedding.organizer.whatsapp} target="_blank" rel="noreferrer">написать в WhatsApp ↗</a>
          </nav>
        </section>

        <footer className="story-final">
          <span className="story-final__tape" aria-hidden="true" />
          <p className="story-hand">Следующая страница</p>
          <h2>Будем счастливы<br />видеть вас!</h2>
          <div className="story-final__photo">
            <Photo src={wedding.photos[0].src} alt={wedding.photos[0].alt} />
          </div>
          <strong>{wedding.couple.groom} + {wedding.couple.bride}</strong>
          <time>{wedding.date.numeric}</time>
          <p>Спасибо, что вы — часть нашей истории.</p>
        </footer>
      </main>
    </div>
  );
}
