import { Photo } from "./components/Photo";
import { ProjectBriefForm } from "./components/ProjectBriefForm";
import { coupleProjects } from "./data/coupleProjects";
import { useReveal } from "./hooks/useReveal";

const process = [
  ["01", "Выбираем формат", "Готовый шаблон или индивидуальная концепция под стилистику свадьбы."],
  ["02", "Собираем материалы", "Вы заполняете короткий бриф и передаёте тексты, фотографии и тайминг."],
  ["03", "Показываем сайт", "Собираем первую версию, вносим согласованные правки и проверяем мобильную версию."],
  ["04", "Отдаём готовую ссылку", "Сайт можно отправлять гостям, а ответы из анкеты собирать в одном месте."]
];

const conceptPreviews = [
  {
    code: "01 / chrome",
    title: "Chrome & Silk",
    description: "Серебро, крупная типографика и мягкие переливы шёлка.",
    theme: "chrome"
  },
  {
    code: "02 / film",
    title: "Film Diary",
    description: "Плёночные кадры, вспышка и композиция личного дневника.",
    theme: "film"
  },
  {
    code: "03 / paper",
    title: "Botanical Paper",
    description: "Бумажная фактура, ботаника и спокойная журнальная сетка.",
    theme: "paper"
  }
] as const;

export function Home() {
  useReveal(".portfolio .reveal");

  return (
    <div className="portfolio">
      <a className="skip-link" href="#portfolio-main">К содержанию</a>

      <header className="portfolio-nav">
        <a className="portfolio-brand" href="#top" aria-label="После да — на главную">
          <strong>после «да»</strong>
          <span>wedding web studio</span>
        </a>
        <nav aria-label="Основная навигация">
          <a href="#template">Шаблон</a>
          <a href="#projects">Примеры</a>
          <a href="#process">Как работаем</a>
        </nav>
        <a className="portfolio-nav__cta" href="#brief">Обсудить сайт</a>
      </header>

      <main id="portfolio-main">
        <section className="portfolio-hero" id="top">
          <div className="portfolio-hero__copy">
            <p className="portfolio-eyebrow">Сайты-приглашения для свадеб</p>
            <h1>Первое<br /><em>впечатление</em><br />о вашем дне</h1>
            <div className="portfolio-hero__lead">
              <p>Создаём удобные приглашения, в которых эстетика свадьбы встречается с понятной информацией для гостей.</p>
              <div>
                <a className="portfolio-button portfolio-button--dark" href="#projects">Смотреть примеры</a>
                <a className="portfolio-text-link" href="#template">Шаблон за 3 000 ₽ <span>↓</span></a>
              </div>
            </div>
          </div>

          <div className="portfolio-hero__visual" aria-label="Примеры свадебной фотографии">
            <figure className="portfolio-hero__photo portfolio-hero__photo--main">
              <Photo src="/portfolio/cinematic.jpg" alt="Молодожёны на церемонии в саду" />
            </figure>
            <figure className="portfolio-hero__photo portfolio-hero__photo--detail">
                <Photo src="/portfolio/detail.jpg" alt="Сервировка свадебного стола в молочно-зелёных оттенках" />
            </figure>
            <span className="portfolio-hero__note">Сделано под ваш<br />сценарий и стиль</span>
            <span className="portfolio-hero__index">web invitation / 2026</span>
          </div>
        </section>

        <div className="portfolio-marquee" aria-hidden="true">
          <span>Приглашение</span><i>✦</i><span>Анкета гостей</span><i>✦</i><span>Тайминг</span><i>✦</i><span>Карта</span><i>✦</i><span>Дресс-код</span>
        </div>

        <section className="portfolio-template reveal" id="template">
          <div className="portfolio-template__mockup">
            <div className="portfolio-phone">
              <span className="portfolio-phone__bar" />
              <Photo src="/portfolio/template.jpg" alt="Молодожёны у светлой свадебной арки" />
              <div className="portfolio-phone__caption">
                <small>save the date</small>
                <strong>Полина<br /><i>&</i> Александр</strong>
                <span>18 · 07 · 2027</span>
              </div>
            </div>
            <span className="portfolio-template__stamp">готово<br />за 1–2 дня</span>
          </div>

          <div className="portfolio-template__copy">
            <p className="portfolio-section-label">Потоковый формат · 01</p>
            <h2>Красивый сайт<br />без сложного выбора</h2>
            <p className="portfolio-template__intro">Один проверенный дизайн для пар, которым важно быстро собрать всю информацию и отправить гостям аккуратную ссылку.</p>
            <div className="portfolio-price"><span>Стоимость</span><strong>3 000 ₽</strong></div>
            <ul>
              <li>замена имён, даты, текстов и фотографий;</li>
              <li>программа дня, адрес, карта и дресс-код;</li>
              <li>анкета подтверждения присутствия;</li>
              <li>адаптация под телефон и одна итерация правок.</li>
            </ul>
            <p className="portfolio-template__limits">Фиксированный дизайн: новые разделы, сложная анимация, второй день и персональные ссылки рассчитываются отдельно.</p>
            <div className="portfolio-template__actions">
              <a className="portfolio-button portfolio-button--accent" href="/budget-template">Открыть демо</a>
              <a className="portfolio-text-link" href="#brief">Заказать шаблон <span>↘</span></a>
            </div>
          </div>
        </section>

        <section className="portfolio-projects" id="projects">
          <header className="portfolio-section-heading reveal">
            <p className="portfolio-section-label">Индивидуальные проекты · 02</p>
            <h2>Когда приглашение<br />становится частью концепции</h2>
            <p>Тринадцать фотосерий — тринадцать отдельных подач. Для каждой пары выбран свой ритм, палитра и характер композиции.</p>
          </header>

          <div className="portfolio-projects__grid">
            {coupleProjects.map((project, index) => (
              <article className={`portfolio-project portfolio-project--${project.theme} reveal`} key={project.slug}>
                <a className="portfolio-project__image" href={`/portfolio/${project.slug}`} aria-label={`Открыть проект ${project.names}`}>
                  <Photo
                    src={project.coverImage ?? project.images[0]}
                    alt={`${project.names} — ${project.mood}`}
                    priority={index < 6}
                  />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <small>{project.category}</small>
                </a>
                <div className="portfolio-project__copy">
                  <span>{project.concept}</span>
                  <h3>{project.names}</h3>
                  <p>{project.description}</p>
                  <a href={`/portfolio/${project.slug}`}>Смотреть проект <span>↗</span></a>
                </div>
              </article>
            ))}
          </div>

          <div className="portfolio-concepts reveal" aria-labelledby="concepts-title">
            <header>
              <p className="portfolio-section-label">Следующие направления</p>
              <h3 id="concepts-title">Концепты<br />в разработке</h3>
              <p>Трендовые визуальные направления, которые можно адаптировать под историю, площадку и фотографии пары.</p>
            </header>
            <div className="portfolio-concepts__grid">
              {conceptPreviews.map((concept) => (
                <article className={`portfolio-concept portfolio-concept--${concept.theme}`} key={concept.title}>
                  <span>{concept.code}</span>
                  <div aria-hidden="true"><i /><i /><i /></div>
                  <h4>{concept.title}</h4>
                  <p>{concept.description}</p>
                  <small>concept preview</small>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio-process" id="process">
          <div className="portfolio-process__heading reveal">
            <p className="portfolio-section-label">Процесс · 03</p>
            <h2>Всё важное —<br />в четырёх шагах</h2>
            <p>Организатор может передать нам заполненный бриф и получить готовую ссылку, не становясь посредником в десятках мелких согласований.</p>
          </div>
          <ol>
            {process.map(([number, title, description]) => (
              <li className="reveal" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="portfolio-pricing reveal" aria-labelledby="pricing-title">
          <header>
            <p className="portfolio-section-label">Форматы и ориентиры</p>
            <h2 id="pricing-title">Под задачу,<br />а не наоборот</h2>
          </header>
          <div className="portfolio-pricing__cards">
            <article>
              <span>Шаблонный</span>
              <strong>3 000 ₽</strong>
              <p>Готовая структура, ваши материалы, быстрый запуск.</p>
              <a href="/budget-template">Посмотреть демо</a>
            </article>
            <article className="is-featured">
              <span>Индивидуальный</span>
              <strong>от 15 000 ₽</strong>
              <p>Новая композиция под концепцию и расширенный сценарий.</p>
              <a href="#brief">Обсудить идею</a>
            </article>
            <article>
              <span>Special project</span>
              <strong>от 30 000 ₽</strong>
              <p>Сложная анимация, интерактив, нестандартные разделы и интеграции.</p>
              <a href="#brief">Заполнить бриф</a>
            </article>
          </div>
        </section>

        <section className="portfolio-brief" id="brief">
          <div className="portfolio-brief__heading reveal">
            <p className="portfolio-section-label">Начнём с короткого брифа · 04</p>
            <h2>Расскажите<br />о вашей свадьбе</h2>
            <p>Форма поможет понять формат и подготовиться к первому разговору. После отправки заявка сразу придёт менеджеру в Telegram.</p>
            <div className="portfolio-brief__aside">
              <span>Обычно отвечаем</span>
              <strong>в течение рабочего дня</strong>
            </div>
          </div>
          <div className="portfolio-brief__form reveal">
            <ProjectBriefForm />
          </div>
        </section>
      </main>

      <footer className="portfolio-footer">
        <a className="portfolio-brand" href="#top"><strong>после «да»</strong><span>wedding web studio</span></a>
        <p>Сайты, с которых начинается предвкушение.</p>
        <a href="#top">Наверх ↑</a>
      </footer>
    </div>
  );
}
