/* Calendari forniti da Marco. Per servizi senza link dedicato si usa la home. */
const BOOKING_URLS = {
  "home": "https://tidycal.com/rdbmassaggi",
  "riflessologia": "https://tidycal.com/rdbmassaggi/riflessologia-plantare-primo-trattamentovalutazione-1woldpw",
  "decontratturante": "https://tidycal.com/rdbmassaggi/riflessologia-plantare-primo-trattamentovalutazione",
  "linfodrenante": "https://tidycal.com/rdbmassaggi/riflessologia-plantare-primo-trattamentovalutazione-3659n0e"
};
document.querySelectorAll('[data-booking]').forEach(link => {
  link.href = BOOKING_URLS[link.dataset.booking] || BOOKING_URLS.home;
  link.removeAttribute('aria-disabled');
  link.title = 'Apri il calendario (si apre in una nuova scheda)';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
});

/* Mostra il ritorno in alto soltanto quando la pagina e lo scorrimento lo richiedono. */
const backToTop = document.querySelector('.back-to-top');
if (backToTop) {
  const updateBackToTop = () => {
    const viewport = window.innerHeight;
    const isLongPage = document.documentElement.scrollHeight > viewport * 1.6;
    backToTop.hidden = !isLongPage || window.scrollY < Math.max(450, viewport * 0.65);
  };
  window.addEventListener('scroll', updateBackToTop, { passive: true });
  window.addEventListener('resize', updateBackToTop);
  window.addEventListener('load', updateBackToTop);
  updateBackToTop();
}
