import type { CSSProperties } from "react";
import { BackLink } from "../components/BackLink";
import { Photo } from "../components/Photo";
import { RsvpForm } from "../components/RsvpForm";
import type { CoupleProject } from "../data/coupleProjects";
import { useReveal } from "../hooks/useReveal";

const schedule = [
  ["15:00", "Welcome", "Встречаемся, знакомимся и настраиваемся на красивый вечер."],
  ["16:00", "Церемония", "Главные слова прозвучат в кругу самых близких."],
  ["17:00", "Ужин", "Длинные тосты, любимая музыка и праздничная программа."],
  ["21:30", "Вечеринка", "Торт, танцы и продолжение вечера без строгого тайминга."]
];

function CoupleNames({ names }: { names: string }) {
  const [first, second] = names.split(" & ");
  return (
    <>
      <span>{first}</span>
      <i>&</i>
      <span>{second}</span>
    </>
  );
}

export function CoupleShowcase({ project }: { project: CoupleProject }) {
  useReveal(".couple-case .reveal");

  const style = { "--case-accent": project.accent } as CSSProperties;

  return (
    <div className={`couple-case couple-case--${project.theme}`} style={style}>
      <a className="skip-link" href="#case-main">К приглашению</a>
      <BackLink light={project.theme === "noir" || project.theme === "slate"} label="Все примеры" />

      <main id="case-main">
        <header className="case-hero">
          <img
            className="case-hero__image"
            src={project.coverImage ?? project.images[0]}
            alt={`${project.names} — обложка свадебного сайта`}
            fetchPriority="high"
          />
          <div className="case-hero__shade" />
          <div className="case-hero__meta">
            <span>{project.category}</span>
            <span>{project.concept}</span>
          </div>
          <div className="case-hero__content">
            <p>{project.date}</p>
            <h1><CoupleNames names={project.names} /></h1>
            <a href="#invitation">Открыть приглашение <span>↓</span></a>
          </div>
          <span className="case-hero__monogram" aria-hidden="true">{project.monogram}</span>
        </header>

        <section className="case-invitation" id="invitation">
          <div className="case-invitation__copy reveal">
            <p className="case-kicker">Дорогие родные и друзья</p>
            <h2>{project.mood}</h2>
            <p className="case-invitation__lead">{project.invitation}</p>
            <div className="case-signature">
              <span>с любовью,</span>
              <strong>{project.names}</strong>
            </div>
          </div>
          <figure className="case-invitation__portrait reveal">
            <Photo src={project.images[1]} alt={`${project.names} — фотография пары`} />
            <figcaption>{project.concept} / wedding web concept</figcaption>
          </figure>
          <figure className="case-invitation__detail reveal">
            <Photo src={project.images[2]} alt={`${project.names} — деталь свадебной истории`} />
          </figure>
        </section>

        <section className="case-date reveal">
          <p className="case-kicker">Сохраните дату</p>
          <div className="case-date__line">
            <span>{project.dateLong}</span>
            <i aria-hidden="true">✦</i>
            <span>{project.location}</span>
          </div>
        </section>

        <section className="case-program">
          <header className="case-section-heading reveal">
            <p className="case-kicker">Программа дня</p>
            <h2>Время быть<br />вместе</h2>
          </header>
          <ol>
            {schedule.map(([time, title, description]) => (
              <li className="reveal" key={time}>
                <time>{time}</time>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="case-venue">
          <div className="case-venue__image reveal">
            <Photo src={project.images[3]} alt={`${project.names} — атмосфера площадки`} />
          </div>
          <div className="case-venue__copy reveal">
            <p className="case-kicker">Место встречи</p>
            <h2>{project.venue}</h2>
            <p>{project.location}</p>
            <p>{project.detail}</p>
            <a href="#rsvp">Подтвердить присутствие <span>↘</span></a>
          </div>
        </section>

        <section className="case-details">
          <div className="case-details__copy reveal">
            <p className="case-kicker">Dress code</p>
            <h2>Будем благодарны,<br />если вы поддержите<br />палитру вечера</h2>
            <p>{project.dressCode}</p>
            <div className="case-palette" aria-label="Цветовая палитра">
              {project.palette.map((color) => <span key={color} style={{ backgroundColor: color }} />)}
            </div>
          </div>
          <figure className="case-details__photo reveal">
            <Photo src={project.images[4]} alt={`${project.names} — образ и детали`} />
          </figure>
        </section>

        <section className="case-gallery">
          <header className="case-section-heading reveal">
            <p className="case-kicker">Наша история</p>
            <h2>Кадры, которые<br />говорят за нас</h2>
          </header>
          <div className="case-gallery__grid">
            {[project.images[1], project.images[5], project.images[2], project.images[0]].map((image, index) => (
              <figure className="reveal" key={`${image}-${index}`}>
                <Photo src={image} alt={`${project.names} — фотография ${index + 1}`} />
              </figure>
            ))}
          </div>
        </section>

        <section className="case-rsvp" id="rsvp">
          <div className="case-rsvp__heading reveal">
            <p className="case-kicker">Анкета гостя</p>
            <h2>Будете<br />с нами?</h2>
            <p>Пожалуйста, заполните короткую анкету — это поможет всё подготовить.</p>
          </div>
          <div className="case-rsvp__form reveal">
            <RsvpForm idPrefix={`case-${project.slug}`} />
          </div>
        </section>
      </main>

      <footer className="case-footer">
        <strong>{project.monogram}</strong>
        <p>{project.names} · {project.date}</p>
        <small>Демонстрационная концепция: даты, площадки и программа используются как пример наполнения.</small>
        <a href="/#projects">Смотреть другие примеры ↑</a>
      </footer>
    </div>
  );
}
