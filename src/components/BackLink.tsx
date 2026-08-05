export function BackLink({ light = false, label = "Выбрать другой вариант" }: { light?: boolean; label?: string }) {
  return (
    <a className={`back-link${light ? " back-link--light" : ""}`} href="/">
      <span aria-hidden="true">←</span>
      <span>{label}</span>
    </a>
  );
}
