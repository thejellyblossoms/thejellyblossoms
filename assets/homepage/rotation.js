// Each entry owns its photo, logo and CSS theme. Add future sets here in play order.
(() => {
  const sets = [
    { theme: 'cabaret', image: 'cabaret.webp', logo: 'assets/homepage/neon.webp',
      alt: 'Tyler and Mizue beneath wooden beams, in blue and turquoise with bright pink shoes' },
    { theme: 'skytree', image: 'skytree.jpg', logo: 'assets/jellyblossoms-logo.svg',
      alt: 'The Jellyblossoms playing guitar beside the illuminated Tokyo Skytree at night' }
  ];
  const week = 7 * 86400000;
  const start = Date.parse('2027-01-04T00:00:00+09:00');
  const home = document.querySelector('.photo-home');
  let timer;
  function refresh() {
    clearTimeout(timer);
    const now = Date.now();
    const n = Math.max(0, Math.floor((now - start) / week));
    const set = sets[n % sets.length];
    if (home.dataset.theme !== set.theme) {
      const photo = home.querySelector('.hero-original');
      home.dataset.theme = set.theme;
      photo.alt = set.alt;
      photo.src = 'assets/homepage/' + set.image;
      home.querySelector('.brand-logo').src = set.logo;
    }
    timer = setTimeout(refresh, Math.min(week, start + (n+1)*week - now + 100));
  }
  refresh();
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', refresh);
})();
