(function () {
  'use strict';
  const bs = [
    ['.nav-links a:nth-child(1)', 'Početna'],
    ['.nav-links a:nth-child(2)', 'Usluge'],
    ['.nav-links a:nth-child(3)', 'Kako funkcioniše'],
    ['.nav-links a:nth-child(4)', 'Cijene i termini'],
    ['.nav-links a:nth-child(5)', 'Proizvodi'],
    ['.nav-links a:nth-child(6)', 'Webshop'],
    ['.nav-cta', 'Prijavi štetu →'],
    ['.hero .eyebrow', 'Vaš grad · Karoserija i lakiranje'],
    ['.hero h1', 'Vaš automobil u <em>dobrim rukama.</em> Od prijave štete do preuzimanja.'],
    ['.hero .lead', 'Bilo da je u pitanju mala ogrebotina ili saobraćajna nezgoda: Vaše vozilo dobija jasan, ličan i pouzdan proces — uključujući pomoć oko prijave štete.'],
    ['.hero .button-main', 'Prijavi štetu online ↗'],
    ['.micro-proof span', 'Lični savjet. Jasan proces. Bez nepotrebnog gubljenja vremena.'],
    ['#leistungen h2', 'Sve važne usluge na jednom mjestu.'],
    ['#ablauf h2', 'Od fotografije do jasnog narednog koraka.'],
    ['#katalog h2', 'Cijene i termini bez čekanja.'],
    ['#produkte h2', 'Dijelovi i proizvodi mogu raditi i bez vlastitog lagera.'],
    ['#sichtbarkeit h2', 'Budite pronađeni tamo gdje klijenti već traže.'],
    ['#partner h2', 'Više partnera znači više mogućnosti.'],
    ['#fragen h2', 'Najčešća pitanja'],
    ['#kontakt h2', 'Vi brinete o vozilu. Mi organizujemo ostalo.'],
    ['footer .foot span:last-child', 'UNA obrazac · Prilagodljiv za lokalne radionice']
  ];

  function set(selector, value) { document.querySelectorAll(selector).forEach((node) => { node.innerHTML = value; }); }

  function applyBosnian() {
    document.documentElement.lang = 'bs';
    bs.forEach(([selector, value]) => set(selector, value));
    document.querySelectorAll('.muster-lang').forEach((button) => button.setAttribute('aria-pressed', button.dataset.lang === 'bs' ? 'true' : 'false'));
    const top = document.querySelector('.muster-topline .wrap span:last-child');
    if (top) top.textContent = 'DE / BS · Podaci radionice se ovdje upisuju';
    localStorage.setItem('una-muster-lang', 'bs');
  }

  function init() {
    document.body.classList.add('muster-kinetic');
    const header = document.querySelector('header');
    const nav = header && header.querySelector('nav');
    if (!header || !nav) return;
    const top = document.createElement('div');
    top.className = 'muster-topline';
    top.innerHTML = '<div class="wrap"><span><strong>UNA AI SHOP</strong> · Neutrale Musterseite</span><span>DE / BS · Podaci radionice se ovdje upisuju</span></div>';
    header.prepend(top);
    const tools = document.createElement('div');
    tools.className = 'muster-tools';
    tools.innerHTML = '<span class="muster-phone">☎ Telefon / WhatsApp einsetzen</span><button class="muster-lang" type="button" data-lang="de" aria-pressed="true">DE</button><button class="muster-lang" type="button" data-lang="bs" aria-pressed="false" aria-label="Bosanski">BS</button>';
    nav.appendChild(tools);
    document.querySelectorAll('.muster-lang[data-lang="de"]').forEach((button) => button.addEventListener('click', () => { localStorage.setItem('una-muster-lang', 'de'); location.reload(); }));
    document.querySelectorAll('.muster-lang[data-lang="bs"]').forEach((button) => button.addEventListener('click', applyBosnian));
    if (localStorage.getItem('una-muster-lang') === 'bs' || new URLSearchParams(window.location.search).get('lang') === 'bs') applyBosnian();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
