/* B2B teacher prototype: shared shell and helpers.
   Usage: <body data-rail="home|plan|analytics|students"> ... <script src="shared.js"></script>
   Inserts the header and rail; exposes window.B2B. */
(function () {
  const TEACHER = 'Renata Ocasio';
  const RAIL = [
    { key: 'home', label: 'Home', icon: 'rail-home.svg', href: './index.html' },
    { key: 'plan', label: 'Study Plan', icon: 'rail-study-plan.svg', href: './index.html#plans' },
    { key: 'analytics', label: 'Analytics', icon: 'rail-analytics.svg', href: '#' },
    { key: 'students', label: 'Students', icon: 'rail-students.svg', href: '#' },
  ];

  function shell() {
    const active = document.body.dataset.rail || '';
    const header = document.createElement('header');
    header.className = 'b2b-header';
    header.innerHTML =
      '<a class="b2b-logo" href="./index.html" aria-label="Neomind home"><img src="assets/logo-mark.png" alt=""><span>neomind</span></a>' +
      '<button class="b2b-account" type="button"><img src="assets/icon-circle-user.svg" alt="">' +
      TEACHER + '<img src="assets/icon-chevron-down.svg" alt=""></button>';
    const rail = document.createElement('nav');
    rail.className = 'b2b-rail';
    rail.setAttribute('aria-label', 'Main');
    rail.innerHTML = RAIL.map(
      (r) =>
        `<a href="${r.href}" class="${r.key === active ? 'on' : ''}"${r.key === active ? ' aria-current="page"' : ''}>` +
        `<img src="assets/${r.icon}" alt="">${r.label}</a>`
    ).join('');
    document.body.prepend(rail);
    document.body.prepend(header);
  }

  // Small persisted store, so a plan created in a wizard shows on Home.
  const KEY = 'b2b.state';
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function save(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* private mode */ }
  }

  window.B2B = {
    teacher: TEACHER,
    state: load,
    update(patch) { const s = Object.assign(load(), patch); save(s); return s; },
    // Add a study plan / assessment card to Home. item: {title, meta, dates, standards[], status, type}
    addPlan(item) { const s = load(); s.plans = [item].concat(s.plans || []); save(s); },
    addAssessment(item) { const s = load(); s.assessments = [item].concat(s.assessments || []); save(s); },
    reset() { try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } },
    esc(t) { return String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); },
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', shell);
  else shell();
})();
