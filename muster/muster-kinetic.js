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
  ],
  lists: {
    controls: {
      de: ['1 · Fahrzeug wählen', '2 · Farbe / Folierung', '3 · Umbau wählen'],
      ru: ['1 · Выбрать автомобиль', '2 · Цвет / плёнка', '3 · Выбрать переоборудование']
    },
    options: {
      de: ['＋ Foto Ihres Fahrzeugs hochladen', '19-Zoll Performance-Felgen', 'Tieferlegung', 'Heckspoiler', 'Frontsplitter', 'Scheibentönung', 'Ihre Auswahl erscheint hier.'],
      ru: ['＋ Загрузить фото автомобиля', '19-дюймовые диски Performance', 'Занижение', 'Задний спойлер', 'Передний сплиттер', 'Тонировка стёкол', 'Ваш выбор появится здесь.']
    },
    parts: {
      ru: [
        'Диски, шины, проставки, пружины, регулируемая подвеска и тормозные обновления — с визуализацией и установкой.',
        'Полная оклейка, крыша, зеркала, тонировка, защитная плёнка и индивидуальный дизайн — своими силами или через партнёра.',
        'Сплиттеры, спойлеры, диффузоры, пороги и обвесы как продажа деталей или полный проект.',
        'Оптимизация мощности, проверка прошивки и удалённый партнёр: мастерская принимает заказ, а нужная экспертиза подключается автоматически.',
        'Дооснащение, диагностика, камеры, датчики, свет, кодирование и цифровые обновления автомобиля.',
        'LED, подсветка салона, руль, сиденья и интерьерные обновления для дополнительных покупок.',
        'Клиент заказывает не только деталь, но сразу добавляет установку, покраску, оклейку или визит в мастерскую.',
        'Если мастерская не выполняет работу сама, заказ не теряется: она координирует партнёра и получает согласованную долю.'
      ]
    },
    lever: {
      ru: [
        ['Автостекло и сколы', 'Повреждение стекла становится отдельным партнёрским случаем: ремонт или замена, сопровождение клиента и следующий заказ.'],
        ['Эксперт и страховой случай', 'Мастерская направляет клиента к подходящему эксперту и превращает сообщение о повреждении, оценку и ремонт в один понятный заказ.'],
        ['Страхование и автопарки', 'Контакты со страховыми и автопарками создают постоянные заказы на кузов, стекло, шины и ремонт.'],
        ['Утилизация автомобилей и детали', 'Автомобили и детали для разборки учитываются как отдельный поток. UNA координирует партнёров и дополнительные возможности дохода.'],
        ['Партнёр по подменным авто', 'При длительном ремонте клиенту сразу предлагается автомобиль на замену. Партнёр даёт мобильность, мастерская получает долю.'],
        ['Абонемент для автопарка', 'Такси и корпоративные автопарки получают фиксированный годовой пакет: сезонная замена шин, напоминания и приоритетная запись.'],
        ['Сеть партнёров мастерской', 'Механика, детейлинг, электрика, шины, стекло, плёнка и тюнинг дополняют друг друга. Работа передаётся подходящему партнёру.'],
        ['Передача оклейки', 'Каждый запрос на оклейку остаётся у мастерской: предложение, координация партнёра и контакт с клиентом идут по понятному процессу.'],
        ['Повторный контакт и повторная покупка', 'После каждого заказа клиент получает подходящие напоминания: сезон шин, уход, обновления, отзыв и следующий сервис.']
      ]
    }
  }
  };

  function setContent(selector, html) {
    document.querySelectorAll(selector).forEach((node) => { node.innerHTML = html; });
  }

  function applyLanguage(lang) {
    const key = lang === 'ru' ? 'ru' : 'de';
    document.documentElement.lang = key;
    translations.blocks.forEach(([selector, de, ru]) => setContent(selector, key === 'ru' ? ru : de));
    document.querySelectorAll('.control > b').forEach((node, index) => {
      if (index < 3) node.textContent = translations.lists.controls[key][index];
    });
    const upload = document.querySelector('.upload');
    if (upload) {
      const input = upload.querySelector('input');
      upload.textContent = translations.lists.options[key][0] + ' ';
      if (input) upload.appendChild(input);
    }
    document.querySelectorAll('[data-option]').forEach((input, index) => {
      const label = input.parentElement;
      const text = translations.lists.options[key][index + 1];
      if (label && text && label.lastChild) label.lastChild.textContent = ' ' + text;
    });
    const selected = document.getElementById('selected-options');
    if (selected && !document.querySelector('[data-option]:checked')) selected.innerHTML = '<span>' + translations.lists.options[key][6] + '</span>';
    document.querySelectorAll('.parts-grid .part p').forEach((node, index) => {
      if (key === 'ru' && translations.lists.parts.ru[index]) node.textContent = translations.lists.parts.ru[index];
    });
    if (key === 'de') {
      const originalParts = [
        'Felgen, Reifen, Spurplatten, Federn, Gewindefahrwerk und Brems-Updates – mit Visualisierung und Einbau.',
        'Vollfolierung, Dach, Spiegel, Tönung, Lackschutzfolie und individuelle Designs – selbst umgesetzt oder über Folierungs-Partner vermittelt.',
        'Splitter, Spoiler, Diffusor, Seitenschweller und Anbauteile als Teileverkauf oder Komplett-Umbau.',
        'Leistungsoptimierung, Kennfeld-Check und Remote-Partnerablauf: Der Betrieb nimmt den Auftrag an, das Spezialwissen wird über den passenden Tuningpartner organisiert.',
        'Nachrüstung, Diagnose, Kameras, Sensorik, Licht, Codierung und digitale Fahrzeug-Updates als wachsender Technikbereich.',
        'LED, Ambientebeleuchtung, Lenkrad, Sitz- und Innenraum-Upgrades für zusätzliche Warenkörbe.',
        'Der Kunde bestellt nicht nur das Teil: Er bucht gleich Einbau, Lackierung, Folierung oder Werkstatttermin dazu.',
        'Was der Betrieb nicht selbst ausführt, wird nicht verloren: Er koordiniert den Fachpartner, hält den Kunden und erhält seinen vereinbarten Anteil.'
      ];
      document.querySelectorAll('.parts-grid .part p').forEach((node, index) => { if (originalParts[index]) node.textContent = originalParts[index]; });
    }
    document.querySelectorAll('.lever-card').forEach((card, index) => {
      if (key !== 'ru') return;
      const entry = translations.lists.lever.ru[index];
      if (!entry) return;
      const heading = card.querySelector('h3');
      const copy = card.querySelector('p');
      if (heading) heading.textContent = entry[0];
      if (copy) copy.textContent = entry[1];
    });
    if (key === 'de') {
      const originalLever = [
        ['Autoglas & Steinschlag', 'Ein Glasschaden wird als eigener Partnerfall aufgenommen: Reparatur oder Scheibentausch, Kundenbetreuung und vermittelter Folgeauftrag.'],
        ['Gutachter & Schadenfälle', 'Der Betrieb kann den Kunden zum passenden Gutachterweg führen und aus Schadenmeldung, Begutachtung und Reparatur einen geordneten Auftrag machen.'],
        ['Versicherung & Flotte', 'Versicherungs- und Flottenkontakte schaffen wiederkehrende Schaden-, Glas-, Reifen- und Karosserieaufträge statt Einzelkunden.'],
        ['Fahrzeug-Verwertung & Teile', 'Verwertbare Altfahrzeuge und Teile werden als eigener Kreislauf erfasst. UNA koordiniert Partner, Teilewege und die zusätzliche Ertragschance über den Betrieb.'],
        ['Ersatzwagen-Partner', 'Bei jedem längeren Werkstatttermin wird ein Ersatzwagen direkt angeboten. Der Partner liefert Mobilität, der Betrieb verdient am vermittelten Auftrag mit.'],
        ['Flotten-Service-Abo', 'Taxi- und Firmenflotten erhalten einen fixen Jahresbetrag mit klaren Leistungen: Reifenwechsel, Erinnerungen, priorisierte Termine und planbare Betreuung.'],
        ['Werkstatt-Partnernetz', 'Mechanik, Aufbereitung, Elektrik, Reifen, Glas, Folierung und Tuning ergänzen sich. Was der Betrieb nicht selbst macht, wird über passende Partner abgewickelt.'],
        ['Folierung vermitteln', 'Jede Folierungsanfrage bleibt beim Betrieb: Angebot, Partnerkoordination und Kundenkontakt laufen über einen klaren Ablauf mit vereinbartem Anteil.'],
        ['Nachfassen & Wiederkauf', 'Nach jedem Auftrag folgen passende Hinweise: Reifen-Saison, Pflege, Tuning-Upgrades, Bewertung und die nächste Service-Erinnerung.']
      ];
      document.querySelectorAll('.lever-card').forEach((card, index) => {
        const entry = originalLever[index];
        if (!entry) return;
        card.querySelector('h3').textContent = entry[0];
        card.querySelector('p').textContent = entry[1];
      });
    }
    const heroFloat = document.querySelector('.hero-float');
    if (heroFloat) heroFloat.innerHTML = key === 'ru' ? 'Сохранить выбор<b>сразу к предложению</b>' : 'Auswahl speichern<b>direkt zum Angebot</b>';
    const contactLabel = document.querySelector('.muster-contact-card b');
    if (contactLabel) contactLabel.textContent = key === 'ru' ? 'Прямой демо-контакт' : 'Direkter Musterkontakt';
    const navCta = document.querySelector('.button.dark');
    if (navCta) navCta.textContent = key === 'ru' ? 'Настроить авто →' : 'Auto tunen →';
    const modelNames = key === 'ru' ? ['BMW 3 / 4 серии', 'Mercedes C-Класс', 'Audi A4 / A5', 'Volkswagen Golf', 'Ваш автомобиль'] : ['BMW 3er / 4er', 'Mercedes C-Klasse', 'Audi A4 / A5', 'Volkswagen Golf', 'Ihr eigenes Fahrzeug'];
    document.querySelectorAll('#car-model option').forEach((option, index) => { if (modelNames[index]) option.textContent = modelNames[index]; });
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
