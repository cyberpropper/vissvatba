export function VenueMap({ variant = "editorial" }: { variant?: "editorial" | "cinematic" | "story" }) {
  return (
    <div className={`venue-map venue-map--${variant}`} aria-label="Стилизованная схема маршрута к площадке">
      <svg viewBox="0 0 680 360" role="img" aria-labelledby={`map-title-${variant}`}>
        <title id={`map-title-${variant}`}>Маршрут к лесной резиденции «Тихая вода»</title>
        <path className="venue-map__water" d="M-40 270C90 210 175 320 305 270s205-66 415 4v126H-40Z" />
        <path className="venue-map__road" d="M38 78C155 53 184 154 290 145s151-85 341-36" />
        <path className="venue-map__road venue-map__road--minor" d="M167-10c24 83-17 130 18 210s94 72 102 169" />
        <path className="venue-map__route" d="M76 94c91-20 119 67 215 57s157-79 281-47" />
        <circle className="venue-map__start" cx="76" cy="94" r="8" />
        <g className="venue-map__pin" transform="translate(566 68)">
          <path d="M18 0C8 0 0 8 0 18c0 15 18 34 18 34s18-19 18-34C36 8 28 0 18 0Z" />
          <circle cx="18" cy="18" r="6" />
        </g>
        <text x="42" y="76">Озеро Ая</text>
        <text x="505" y="144">Тихая вода</text>
        <text x="428" y="320">Катунская долина</text>
      </svg>
      <span className="venue-map__legend">примерная схема · откройте точный маршрут в Яндекс Картах</span>
    </div>
  );
}
