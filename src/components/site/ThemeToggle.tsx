export function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // penyimpanan diblokir: tema tetap berlaku untuk sesi ini
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Ganti mode terang atau gelap"
      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-foreground hover:bg-surface"
    >
      <i className="fa-solid fa-moon dark:hidden" aria-hidden="true" />
      <i className="fa-solid fa-sun hidden dark:inline" aria-hidden="true" />
    </button>
  );
}
