export function BackLink({ light = false }: { light?: boolean }) {
  return (
    <a className={`back-link${light ? " back-link--light" : ""}`} href="/">
      <span aria-hidden="true">←</span>
      <span>Выбрать другой вариант</span>
    </a>
  );
}
