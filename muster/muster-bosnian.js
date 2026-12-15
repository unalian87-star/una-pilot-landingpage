(function () {
  'use strict';

  const map = [
    ['.navlinks a:nth-child(1)', 'Početna'],
    ['.navlinks a:nth-child(2)', 'Usluge i cijene'],
    ['.navlinks a:nth-child(3)', 'Webshop'],
    ['.navlinks a:nth-child(4)', 'Tuning i performanse'],
    ['.navlinks a:nth-child(5)', 'Prijavi štetu'],
    ['.navlinks a:nth-child(6)', 'UNA koncept'],
    ['.button.dark', 'Podesi vozilo →'],
    ['.hero .eyebrow', 'Demo radionica × UNA Tuning Studio'],
    ['.hero h1', 'Prvo vidi. <em>Onda tjuniraj.</em>'],
    ['.hero .lead', 'Klijent bira svoje vozilo, virtuelno isprobava felge, foliju, spuštanje i dodatke i prije kupovine vidi kako će automobil izgledati. Zatim direktno šalje upit za dijelove, ugradnju i termin u radionici.'],
    ['.hero-badges .badge:nth-child(1)', 'Vizualizacija vozila'],
    ['.hero-badges .badge:nth-child(2)', 'Tuning dijelovi u webshopu'],
    ['.hero-badges .badge:nth-child(3)', 'Zatraži dijelove + ugradnju'],
    ['#studio .heading .eyebrow', 'Interaktivni pregled ponude'],
    ['#studio h2', 'Doživite budući automobil prije prepravke.'],
    ['#studio .intro', 'Klijent konfiguriše željeno vozilo, sačuva izbor i jednim klikom ga šalje radionici. Ova prezentacija pokazuje proces; u stvarnoj verziji povezuje se fotografija klijenta ili pravi 3D konfigurator.'],
    ['.preview-top span:first-child', 'Pregled vozila'],
    ['.preview-top span:last-child', 'DEMO'],
    ['.preview-bottom b', 'Vaš tuning plan je spreman.'],
    ['.preview-bottom p', 'Sačuvajte izbor i zatražite ponudu za dijelove, foliju i ugradnju.'],
    ['#request-plan', 'Zatraži plan →'],
    ['#request-result', 'Hvala! U stvarnom sistemu konfiguracija i podaci o vozilu šalju se radionici kao tuning upit.'],
    ['#teile .heading .eyebrow', 'Prodaja tuning dijelova i tehnike'],
    ['#teile h2', 'Dijelovi, izgled, elektronika i ugradnja u jednoj ponudi.'],
    ['#teile .intro', 'Studio vodi klijenta od ideje direktno do proizvoda, prepravke i termina. Radionica prodaje, ugrađuje sama ili preko mreže partnera prosljeđuje specijalni posao i zarađuje na procesu.'],
    ['.parts-grid .part:nth-child(1) h3', 'Felge i ovjes'],
    ['.parts-grid .part:nth-child(2) h3', 'Folija i izgled'],
    ['.parts-grid .part:nth-child(3) h3', 'Aerodinamika i bodykit'],
    ['.parts-grid .part:nth-child(4) h3', 'Chip tuning i performanse'],
    ['.parts-grid .part:nth-child(5) h3', 'Auto-elektronika'],
    ['.parts-grid .part:nth-child(6) h3', 'Svjetla i enterijer'],
    ['.parts-grid .part:nth-child(7) h3', 'Dijelovi + montaža'],
    ['.parts-grid .part:nth-child(8) h3', 'Proslijedi specijalni posao'],
    ['.parts > .wrap > p a', 'Pogledaj tuning dijelove u webshopu →'],
    ['.lever .heading .eyebrow', 'Dodatni izvori prihoda koje UNA vodi kroz radionicu'],
    ['.lever h2', 'Iz svakog kontakta s vozilom napraviti više posla.'],
    ['.lever .intro', 'Radionica nije vidljiva samo za jedan popravak. Postaje mjesto za nove naloge, a UNA koordinira odgovarajuće pravce, partnere i naredne poslove.'],
    ['.final .eyebrow', 'Tuning kao poluga rasta'],
    ['.final h2', 'Klijent dolazi zbog ideje — i ostaje zbog dijelova, prepravke i servisa.'],
    ['.final-card b', 'Od vizualizacije do naloga'],
    ['.final-card p', 'Klijent vidi željeni automobil, bira dijelove i šalje upit. Radionica dobija jasnu konfiguraciju, korpu i mogući termin — ne samo neodređeno interesovanje.'],
    ['.final-card a', 'Isprobaj Tuning Studio →'],
    ['footer .foot span:first-child', 'DEMO RADIONICA · Tuning Studio'],
    ['footer .foot span:last-child', 'Vizualizacija · tuning dijelovi · ugradnja · UNA partneri']
  ];

  const parts = [
    'Felge, gume, distanceri, opruge, podesivi ovjes i kočnice — sa vizualizacijom i ugradnjom.',
    'Potpuna folija, krov, retrovizori, zatamnjivanje, zaštitna folija i individualni dizajn — samostalno ili preko partnera.',
    'Splitter, spojleri, difuzori, pragovi i dodatni elementi kao prodaja dijelova ili kompletna prepravka.',
    'Optimizacija snage, provjera softvera i partnerski proces na daljinu: radionica prihvata nalog, a stručnost se organizuje preko odgovarajućeg partnera.',
    'Dodatna oprema, dijagnostika, kamere, senzori, svjetla, kodiranje i digitalna ažuriranja vozila.',
    'LED, ambijentalno osvjetljenje, volan, sjedišta i unapređenja enterijera za dodatnu prodaju.',
    'Klijent ne naručuje samo dio: odmah može dodati ugradnju, lakiranje, foliju ili termin u radionici.',
    'Ako radionica posao ne radi sama, nalog se ne gubi: koordinira partnera i dobija dogovoreni dio.'
  ];

  const levers = [
    ['Auto-stakla i kamenčići', 'Oštećenje stakla postaje poseban partnerski slučaj: popravka ili zamjena, briga o klijentu i naredni nalog.'],
    ['Procjenitelj i štete', 'Radionica vodi klijenta prema odgovarajućem procjenitelju i spaja prijavu štete, procjenu i popravku u jasan nalog.'],
    ['Osiguranje i flote', 'Kontakti sa osiguranjima i flotama donose stalne naloge za karoseriju, stakla, gume i servis umjesto samo pojedinačnih klijenata.'],
    ['Vozila za dijelove', 'Vozila i dijelovi za rastavljanje vode se kao poseban tok. UNA koordinira partnere i dodatne mogućnosti zarade.'],
    ['Partner za zamjensko vozilo', 'Kod dužeg servisa klijentu se odmah nudi zamjensko vozilo. Partner obezbjeđuje mobilnost, radionica dobija dio od posredovanja.'],
    ['Flotni servisni paket', 'Taksi i poslovne flote dobijaju godišnji paket: sezonska zamjena guma, podsjetnici i prioritetni termini.'],
    ['Mreža partnera radionice', 'Mehanika, detailing, elektronika, gume, stakla, folije i tuning dopunjuju jedni druge. Posao se šalje odgovarajućem partneru.'],
    ['Posredovanje foliranja', 'Svaki upit za foliju ostaje kod radionice: ponuda, koordinacija partnera i kontakt s klijentom vode se kroz jasan proces.'],
    ['Ponovni kontakt i kupovina', 'Poslije svakog naloga dolaze korisni podsjetnici: sezona guma, njega vozila, tuning nadogradnje, ocjena i naredni servis.']
  ];

  function set(selector, value) {
    document.querySelectorAll(selector).forEach((node) => { node.innerHTML = value; });
  }

  function applyBosnian() {
    document.documentElement.lang = 'bs';
    map.forEach(([selector, value]) => set(selector, value));
    const topline = document.querySelector('.muster-topline .wrap span:last-child');
    if (topline) topline.innerHTML = 'DE / BS · <a href="mailto:office@unagroup.pro">office@unagroup.pro</a>';
    const contact = document.querySelector('.muster-contact-card b');
    if (contact) contact.textContent = 'Direktan demo kontakt';
    const note = document.querySelector('[data-lang-note]');
    if (note) note.textContent = 'Podaci se lako zamijene za konkretnu radionicu.';
    const float = document.querySelector('.hero-float');
    if (float) float.innerHTML = 'Sačuvaj izbor<b>direktno do ponude</b>';
    const controls = ['1 · Izaberi vozilo', '2 · Boja / folija', '3 · Izaberi prepravku'];
    document.querySelectorAll('.control > b').forEach((node, i) => { if (controls[i]) node.textContent = controls[i]; });
    const upload = document.querySelector('.upload');
    if (upload) {
      const input = upload.querySelector('input');
      upload.textContent = '＋ Učitaj fotografiju vozila ';
      if (input) upload.appendChild(input);
    }
    const options = ['Felge Performance 19 inča', 'Spuštanje ovjesa', 'Zadnji spojler', 'Prednji splitter', 'Zatamnjivanje stakala'];
    document.querySelectorAll('[data-option]').forEach((input, i) => {
      if (input.parentElement && input.parentElement.lastChild) input.parentElement.lastChild.textContent = ' ' + options[i];
    });
    const selected = document.getElementById('selected-options');
    if (selected && !document.querySelector('[data-option]:checked')) selected.innerHTML = '<span>Vaš izbor će se pojaviti ovdje.</span>';
    document.querySelectorAll('.parts-grid .part p').forEach((node, i) => { if (parts[i]) node.textContent = parts[i]; });
    document.querySelectorAll('.lever-card').forEach((card, i) => {
      if (!levers[i]) return;
      card.querySelector('h3').textContent = levers[i][0];
      card.querySelector('p').textContent = levers[i][1];
    });
    const models = ['BMW serija 3 / 4', 'Mercedes C-klasa', 'Audi A4 / A5', 'Volkswagen Golf', 'Vaše vozilo'];
    document.querySelectorAll('#car-model option').forEach((option, i) => { if (models[i]) option.textContent = models[i]; });
    const previewModel = document.getElementById('preview-model');
    if (previewModel && previewModel.textContent === 'BMW 3er / 4er') previewModel.textContent = 'BMW serija 3 / 4';
    const plan = document.getElementById('request-plan');
    if (plan) plan.setAttribute('aria-label', 'Zatraži tuning plan');
    const phone = document.querySelector('.muster-phone');
    if (phone) phone.setAttribute('aria-label', 'Pozovi UNA Group');
    ['Crvena', 'Crna', 'Bijela', 'Plava', 'Zelena'].forEach((label, i) => {
      const swatch = document.querySelectorAll('[data-paint]')[i];
      if (swatch) swatch.setAttribute('aria-label', label);
    });
    document.querySelectorAll('.muster-lang').forEach((button) => button.setAttribute('aria-pressed', button.dataset.lang === 'bs' ? 'true' : 'false'));
    localStorage.setItem('una-muster-lang', 'bs');
  }

  function init() {
    const bsButton = document.querySelector('.muster-lang[data-lang="ru"]');
    if (!bsButton) return;
    bsButton.dataset.lang = 'bs';
    bsButton.textContent = 'BS';
    bsButton.setAttribute('aria-label', 'Bosanski');
    bsButton.addEventListener('click', applyBosnian);
    const topline = document.querySelector('.muster-topline .wrap span:last-child');
    if (topline) topline.innerHTML = 'DE / BS · <a href="mailto:office@unagroup.pro">office@unagroup.pro</a>';
    const saved = localStorage.getItem('una-muster-lang');
    const requested = new URLSearchParams(window.location.search).get('lang');
    if (saved === 'bs' || saved === 'ru' || requested === 'bs') applyBosnian();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
