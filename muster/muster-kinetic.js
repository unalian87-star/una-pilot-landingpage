(function () {
  'use strict';

  const PHONE = '+387 65 242 437';
  const EMAIL = 'office@unagroup.pro';
  const translations = {
    nav: {
      de: ['Start', 'Leistungen & Preise', 'Shop', 'Tuning & Performance', 'Schaden melden', 'UNA Konzept'],
      ru: ['Главная', 'Услуги и цены', 'Магазин', 'Тюнинг и производительность', 'Сообщить о повреждении', 'Концепция UNA']
    },
    blocks: [
      ['.hero .eyebrow', 'Musterbetrieb × UNA Tuning Studio', 'Демо-предприятие × Тюнинг-студия UNA'],
      ['.hero h1', 'Erst sehen. <em>Dann tunen.</em>', 'Сначала увидеть. <em>Потом тюнинг.</em>'],
      ['.hero .lead', 'Kunden wählen ihr Fahrzeug, testen Felgen, Folierung, Tieferlegung und Anbauteile virtuell – und sehen vor dem Kauf, wie ihr Auto später aussehen kann. Danach fragt der Kunde direkt Teile, Umbau und Termin beim Betrieb an.', 'Клиент выбирает автомобиль, виртуально пробует диски, плёнку, занижение и обвесы и заранее видит будущий результат. Затем он сразу запрашивает детали, установку и дату в мастерской.'],
      ['.hero-badges .badge:nth-child(1)', 'Fahrzeug-Visualisierung', 'Визуализация автомобиля'],
      ['.hero-badges .badge:nth-child(2)', 'Tuningteile im Shop', 'Тюнинг-детали в магазине'],
      ['.hero-badges .badge:nth-child(3)', 'Teile + Einbau anfragen', 'Запросить детали и установку'],
      ['#studio .heading .eyebrow', 'Interaktive Angebots-Vorschau', 'Интерактивный предпросмотр предложения'],
      ['#studio h2', 'Das zukünftige Auto schon vor dem Umbau erleben.', 'Увидеть будущий автомобиль ещё до переоборудования.'],
      ['#studio .intro', 'Der Kunde konfiguriert sein Wunschfahrzeug, speichert seine Auswahl und übergibt sie mit einem Klick an den Betrieb. Diese Präsentation zeigt den Ablauf mit einem realistischen Fahrzeugmotiv; im Live-Ausbau wird sie mit einem Fahrzeugfoto des Kunden oder einem echten 3D-Konfigurator verbunden.', 'Клиент настраивает автомобиль, сохраняет выбор и одним кликом отправляет его в мастерскую. Эта демо-страница показывает процесс; в рабочей версии подключается фото клиента или настоящий 3D-конфигуратор.'],
      ['.preview-top span:first-child', 'Fahrzeugvorschau', 'Предпросмотр автомобиля'],
      ['.preview-top span:last-child', 'DEMO', 'ДЕМО'],
      ['.preview-bottom b', 'Ihr Tuningplan ist bereit.', 'Ваш план тюнинга готов.'],
      ['.preview-bottom p', 'Auswahl speichern und Angebot für Teile, Folierung und Einbau anfragen.', 'Сохраните выбор и запросите предложение на детали, плёнку и установку.'],
      ['#request-plan', 'Plan anfragen →', 'Запросить план →'],
      ['#request-result', 'Danke! Im echten System wird Ihre Konfiguration samt Fahrzeugdaten als Tuning-Anfrage an den Betrieb übergeben.', 'Спасибо! В рабочей системе конфигурация и данные автомобиля будут переданы в мастерскую как заявка на тюнинг.'],
      ['#teile .heading .eyebrow', 'Tuningteile & Technik verkaufen', 'Продажа тюнинг-деталей и техники'],
      ['#teile h2', 'Teile, Optik, Elektronik und Einbau in einem Angebot.', 'Детали, внешний вид, электроника и установка — в одном предложении.'],
      ['#teile .intro', 'Das Studio führt den Kunden nicht nur zu einer Idee, sondern direkt zu Produkt, Umbau und Termin. Der Betrieb verkauft, baut selbst ein oder vermittelt den Spezialauftrag über sein Partnernetz und verdient am Ablauf mit.', 'Студия ведёт клиента не только к идее, но и к товару, переоборудованию и записи. Мастерская продаёт, устанавливает сама или передаёт специальный заказ партнёру и получает доход от процесса.'],
      ['.parts-grid .part:nth-child(1) h3', 'Felgen & Fahrwerk', 'Диски и подвеска'],
      ['.parts-grid .part:nth-child(2) h3', 'Folierung & Optik', 'Плёнка и внешний вид'],
      ['.parts-grid .part:nth-child(3) h3', 'Aerodynamik & Bodykits', 'Аэродинамика и обвесы'],
      ['.parts-grid .part:nth-child(4) h3', 'Chiptuning & Performance', 'Чип-тюнинг и производительность'],
      ['.parts-grid .part:nth-child(5) h3', 'Fahrzeugelektronik', 'Автомобильная электроника'],
      ['.parts-grid .part:nth-child(6) h3', 'Licht & Innenraum', 'Свет и интерьер'],
      ['.parts-grid .part:nth-child(7) h3', 'Teile + Montage', 'Детали + монтаж'],
      ['.parts-grid .part:nth-child(8) h3', 'Spezialauftrag vermitteln', 'Передача специального заказа'],
      ['.parts > .wrap > p a', 'Tuningteile im Shop ansehen →', 'Смотреть тюнинг-детали в магазине →'],
      ['.lever .heading .eyebrow', 'Weitere Umsatzwege, die UNA über den Betrieb steuert', 'Дополнительные источники дохода, которые UNA организует через мастерскую'],
      ['.lever h2', 'Aus jedem Fahrzeugkontakt mehr Geschäft machen.', 'Получать больше бизнеса из каждого контакта с автомобилем.'],
      ['.lever .intro', 'Die Werkstatt wird nicht nur für eine einzelne Reparatur sichtbar. Sie wird zur Anlaufstelle und UNA koordiniert die passenden Wege, Partner und Folgeaufträge über den Betrieb.', 'Мастерская становится не только местом одного ремонта, а точкой входа для новых заказов. UNA координирует подходящие направления, партнёров и последующие работы.'],
      ['.final .eyebrow', 'Der Tuning-Hebel', 'Тюнинг как рычаг роста'],
      ['.final h2', 'Der Kunde kommt wegen einer Idee – und bleibt für Teile, Umbau und Service.', 'Клиент приходит за идеей — и остаётся ради деталей, переоборудования и сервиса.'],
      ['.final-card b', 'Von der Visualisierung zum Auftrag', 'От визуализации к заказу'],
      ['.final-card p', 'Der Kunde sieht sein Wunschfahrzeug, wählt Teile und gibt seine Anfrage ab. Der Betrieb bekommt nicht nur einen Interessenten, sondern eine klare Konfiguration, einen Warenkorb und einen möglichen Werkstatttermin.', 'Клиент видит будущий автомобиль, выбирает детали и отправляет заявку. Мастерская получает не просто интерес, а понятную конфигурацию, корзину и возможную дату визита.'],
      ['.final-card a', 'Tuning Studio ausprobieren →', 'Открыть тюнинг-студию →'],
      ['footer .foot span:first-child', 'MUSTERBETRIEB · Tuning Studio', 'ДЕМО-ПРЕДПРИЯТИЕ · Тюнинг-студия'],
      ['footer .foot span:last-child', 'Visualisierung · Tuningteile · Einbau · UNA Partnerwege', 'Визуализация · тюнинг-детали · установка · партнёры UNA']
    ]
  };

  function setContent(selector, html) {
    document.querySelectorAll(selector).forEach((node) => { node.innerHTML = html; });
  }

  function applyLanguage(lang) {
    const key = lang === 'ru' ? 'ru' : 'de';
    document.documentElement.lang = key;
    translations.blocks.forEach(([selector, de, ru]) => setContent(selector, key === 'ru' ? ru : de));
    document.querySelectorAll('.navlinks a').forEach((link, index) => {
      link.textContent = translations.nav[key][index] || link.textContent;
    });
    const plan = document.getElementById('request-plan');
    if (plan) plan.setAttribute('aria-label', key === 'ru' ? 'Запросить план тюнинга' : 'Tuningplan anfragen');
    document.querySelectorAll('.muster-lang').forEach((button) => button.setAttribute('aria-pressed', button.dataset.lang === key ? 'true' : 'false'));
    document.querySelectorAll('[data-lang-note]').forEach((node) => { node.textContent = key === 'ru' ? node.dataset.ru : node.dataset.de; });
    localStorage.setItem('una-muster-lang', key);
  }

  function makeTopline() {
    const header = document.querySelector('header');
    const nav = header && header.querySelector('nav');
    if (!header || !nav) return;
    document.body.classList.add('muster-kinetic');
    const topline = document.createElement('div');
    topline.className = 'muster-topline';
    topline.innerHTML = '<div class="wrap"><span><strong>UNA AI SHOP</strong> · Musterseite / Kinetic Interface</span><span>DE / RU · <a href="mailto:' + EMAIL + '">' + EMAIL + '</a></span></div>';
    header.prepend(topline);
    const tools = document.createElement('div');
    tools.className = 'muster-tools';
    tools.innerHTML = '<a class="muster-phone" href="tel:+38765242437" aria-label="UNA Group anrufen">☎ ' + PHONE + '</a><button class="muster-lang" type="button" data-lang="de" aria-pressed="true">DE</button><button class="muster-lang" type="button" data-lang="ru" aria-pressed="false">RU</button>';
    nav.appendChild(tools);
    document.querySelectorAll('.hero .hero-grid > div:first-child').forEach((heroCopy) => {
      if (heroCopy.querySelector('.muster-contact-card')) return;
      const card = document.createElement('div');
      card.className = 'muster-contact-card muster-signal';
      card.innerHTML = '<b>Direkter Musterkontakt</b><a href="tel:+38765242437">☎ ' + PHONE + '</a><a href="mailto:' + EMAIL + '">✉ ' + EMAIL + '</a><span data-lang-note data-de="Für den jeweiligen Betrieb einfach austauschen." data-ru="Для конкретной мастерской данные легко заменить.">Für den jeweiligen Betrieb einfach austauschen.</span>';
      heroCopy.appendChild(card);
    });
    document.querySelectorAll('.muster-lang').forEach((button) => button.addEventListener('click', () => applyLanguage(button.dataset.lang)));
  }

  function init() {
    makeTopline();
    applyLanguage(localStorage.getItem('una-muster-lang') || 'de');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
