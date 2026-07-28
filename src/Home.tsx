import { Photo } from "./components/Photo";
import { wedding } from "./data/wedding";

const variants = [
  {
    number: "01",
    path: "/variant-1",
    title: "Romantic Editorial",
    subtitle: "Журнал о любви",
    description:
      "Молочная бумага, винная типографика и асимметричная fashion-сетка. Приглашение открывается из настоящего конверта.",
    image: wedding.photos[1],
    className: "selector-card--editorial"
  },
  {
    number: "02",
    path: "/variant-2",
    title: "Cinematic Wedding",
    subtitle: "Премьера семейной истории",
    description:
      "Тёмный эмоциональный трейлер с титрами, сценами свадебного дня, film grain и тихим саундтреком.",
    image: wedding.photos[0],
    className: "selector-card--cinematic"
  },
  {
    number: "03",
    path: "/variant-3",
    title: "Interactive Love Story",
    subtitle: "Личный альбом пары",
    description:
      "Живой digital scrapbook: заметки, билеты, путь отношений и три спрятанные детали для внимательных гостей.",
    image: wedding.photos[2],
    className: "selector-card--story"
  }
];

export function Home() {
  return (
    <main className="selector">
      <header className="selector__header">
        <div className="selector__monogram" aria-hidden="true">
          {wedding.couple.groom[0]}{wedding.couple.bride[0]}
        </div>
        <p>{wedding.couple.groom} & {wedding.couple.bride} · {wedding.date.numeric}</p>
        <h1>Три истории<br />одной свадьбы</h1>
        <div className="selector__intro">
          <span>Выберите настроение</span>
          <p>Одно событие. Одни важные слова. Три совершенно разных способа рассказать о нём.</p>
        </div>
      </header>

      <section className="selector__grid" aria-label="Варианты свадебного приглашения">
        {variants.map((variant) => (
          <article className={`selector-card ${variant.className}`} key={variant.path}>
            <div className="selector-card__visual">
              <Photo src={variant.image.src} alt={variant.image.alt} />
              <span className="selector-card__number">{variant.number}</span>
              {variant.number === "01" && <span className="selector-card__line" aria-hidden="true" />}
              {variant.number === "02" && <span className="selector-card__play" aria-hidden="true">▶</span>}
              {variant.number === "03" && <span className="selector-card__tape" aria-hidden="true" />}
            </div>
            <div className="selector-card__copy">
              <span>{variant.subtitle}</span>
              <h2>{variant.title}</h2>
              <p>{variant.description}</p>
              <a href={variant.path}>
                Открыть макет
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        ))}
      </section>

      <footer className="selector__footer">
        <p>Сделано для дня, который хочется запомнить</p>
        <span>{wedding.date.display}</span>
      </footer>
    </main>
  );
}
