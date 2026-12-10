/*!
 * RenoDecks Help Bot - free, rule-based (no AI, no API, no monthly cost).
 * One file. Works on any site: add <script src="/reno-bot.js" defer></script>
 * Edit the CONFIG and FAQS blocks below. Nothing is stored or sent anywhere
 * until the visitor taps "Send on WhatsApp" or "Email instead".
 */
(function () {
  'use strict';
  if (window.__renoBotLoaded) return;
  window.__renoBotLoaded = true;

  /* ============ EDIT THESE ============ */
  var CONFIG = {
    name: 'RenoDecks',
    whatsapp: '27824951628',            // international format, no + or spaces
    phoneDisplay: '+27 82 495 1628',
    email: 'info@renodecks.co.za',
    address: '',
    hours: '',                          // e.g. 'Mon-Fri 8:00-17:00' (leave empty to hide)
    green: '#468341',
    gold: '#B8924A',
    position: 'left',                  // 'right' or 'left'
    buttonLabel: 'Quick help',
    links: {                            // change if your page URLs differ
      services: '/services', projects: '/projects', gallery: '/gallery',
      catalogue: '/catalogue', contact: '/contact'
    }
  };

  // Add your own questions here. First match wins. Only add facts you are sure of.
  var FAQS = [
    // { keys: ['warranty', 'guarantee'], a: 'Our decking comes with ...' },
    // { keys: ['lead time', 'how long', 'timeline'], a: 'Most projects start within ...' }
  ];
  /* ==================================== */

  var TOPICS = {
    services: {
      label: 'What do you offer?',
      keys: ['service', 'offer', 'what do you', 'do you do', 'install', 'supply', 'pergola', 'cladding', 'balustrade', 'facade', 'fa\u00e7ade', 'balustrades'],
      text: 'We design, supply and install composite decking, natural timber decking, architectural cladding, pergolas, balustrades and fa\u00e7ade solutions for homes, hotels and commercial properties.',
      links: [['View services', CONFIG.links.services], ['See our gallery', CONFIG.links.gallery]]
    },
    material: {
      label: 'Composite or timber?',
      keys: ['composite', 'timber', 'wood', 'which is better', 'difference', 'maintenance', 'maintain', 'oil', 'durable'],
      text: 'Generally: composite is low maintenance and keeps a consistent colour, so there is no regular oiling. Natural timber has a warm, authentic character but needs periodic oiling or sealing to keep its look. The best choice depends on your space, budget and style. We can advise at a consultation.',
      links: [['Browse the catalogue', CONFIG.links.catalogue]]
    },
    catalogue: {
      label: 'Colours & catalogue',
      keys: ['colour', 'color', 'catalogue', 'catalog', 'range', 'rockies', 'alps', 'andes', 'sample', 'finish', 'product'],
      text: 'You can browse our ranges and finishes in the catalogue. If you would like to see samples in person, ask us when you book a consultation.',
      links: [['Open catalogue', CONFIG.links.catalogue]]
    },
    process: {
      label: 'How it works',
      keys: ['process', 'how does it work', 'steps', 'aftercare', 'consultation', 'design'],
      text: 'Our process has four steps: 1) Consultation - we discuss your vision and requirements. 2) Design - we explore suitable materials and design options. 3) Installation - we plan and carry out the agreed installation. 4) Aftercare - we discuss care and maintenance for your project.',
      links: []
    },
    area: {
      label: 'Where are you based?',
      keys: ['where', 'area', 'location', 'based', 'cape town', 'travel', 'johannesburg', 'durban', 'province', 'serve'],
      text: 'We work on residential and commercial projects in South Africa and Zimbabwe. Tell us where your project is and we will confirm if we can help.',
      links: []
    },
    price: {
      label: 'Pricing',
      keys: ['price', 'cost', 'how much', 'quote', 'quotation', 'estimate', 'cheap', 'expensive', 'budget', 'per m'],
      text: 'Every project is different. The price depends on the size, material, design and site access, so we quote after understanding your project. I can collect your details now and send them to our team.',
      links: [],
      action: 'quote'
    },
    contact: {
      label: 'Contact us',
      keys: ['contact', 'phone', 'call', 'email', 'address', 'whatsapp', 'number', 'hours', 'open', 'visit', 'showroom'],
      text: function () {
        var t = 'South Africa – Cape Town: ' + CONFIG.phoneDisplay + '\nZimbabwe – Harare: +263 78 134 7860' + '\nEmail: ' + CONFIG.email;
        if (CONFIG.address) t += '\nAddress: ' + CONFIG.address;
        if (CONFIG.hours) t += '\nHours: ' + CONFIG.hours;
        return t;
      },
      links: [['WhatsApp South Africa – Cape Town', 'https://wa.me/' + CONFIG.whatsapp], ['Call us', 'tel:+' + CONFIG.whatsapp], ['WhatsApp Zimbabwe – Harare', 'https://wa.me/263781347860']]
    }
  };
  var MENU = ['services', 'material', 'price', 'process', 'catalogue', 'area', 'contact'];
  var NONE = "I'm not sure about that one. Our team can answer it directly. Message us on WhatsApp, or pick a topic below.";

  function norm(s) { return (' ' + String(s).toLowerCase().replace(/[^a-z0-9\u00e7\s]/g, ' ').replace(/\s+/g, ' ') + ' '); }
  function score(text, keys) {
    var n = 0, t = norm(text);
    for (var i = 0; i < keys.length; i++) if (t.indexOf(norm(keys[i]).trim()) > -1 && keys[i].length > 1) n++;
    return n;
  }
  function match(text) {
    var i, best = null, bestScore = 0;
    for (i = 0; i < FAQS.length; i++) {
      if (score(text, FAQS[i].keys) > 0) return { faq: FAQS[i] };
    }
    for (var k in TOPICS) {
      var s = score(text, TOPICS[k].keys);
      if (s > bestScore) { bestScore = s; best = k; }
    }
    return best ? { topic: best } : null;
  }

  /* ---------- UI ---------- */
  var host = document.createElement('div');
  host.setAttribute('id', 'reno-bot-host');
  var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
  var side = CONFIG.position === 'left' ? 'left' : 'right';

  var css = [
    '.btn{min-width:44px;min-height:44px}.btn[hidden]{display:none!important}.lnk,.chip{color:#234d29!important}.chip.solid{color:white!important}',
    ':host{all:initial}',
    '*{box-sizing:border-box;font-family:Manrope,Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif}',
    '.btn{position:fixed;' + side + ':16px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:2147483000;display:flex;align-items:center;gap:8px;',
    'background:#356b32;color:#fff;border:0;border-radius:999px;padding:8px 12px;font-size:14px;font-weight:600;cursor:pointer;',
    'box-shadow:0 6px 20px rgba(0,0,0,.22);border-bottom:3px solid ' + CONFIG.gold + '}',
    '.btn:focus-visible,.chip:focus-visible,.send:focus-visible,.x:focus-visible,input:focus-visible,a:focus-visible{outline:3px solid ' + CONFIG.gold + ';outline-offset:2px}',
    '.btn svg{width:18px;height:18px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '@media(max-width:700px){.btn span{display:none}.btn{padding:12px;width:44px;height:44px;justify-content:center}}',
    '.panel{position:fixed;' + side + ':16px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:2147483000;width:360px;max-width:calc(100vw - 32px);',
    'height:520px;max-height:calc(100vh - 110px);background:#fff;border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,.28);display:none;flex-direction:column;overflow:hidden;border-top:3px solid ' + CONFIG.gold + '}',
    '.panel.open{display:flex}',
    '@media(max-width:640px){.panel{left:8px;right:8px;width:auto;max-width:none;bottom:calc(72px + env(safe-area-inset-bottom,0px))}}',
    '.head{background:' + CONFIG.green + ';color:#fff;padding:14px 16px;display:flex;justify-content:space-between;align-items:center}',
    '.head b{font-size:15px;display:block}.head small{font-size:12px;opacity:.9}',
    '.x{background:transparent;border:0;color:#fff;font-size:22px;line-height:1;cursor:pointer;padding:4px 8px}',
    '.log{flex:1;overflow-y:auto;padding:14px;background:#f6f8f5;display:flex;flex-direction:column;gap:10px}',
    '.m{max-width:86%;padding:10px 12px;border-radius:12px;font-size:14px;line-height:1.45;white-space:pre-wrap;word-wrap:break-word}',
    '.bot{background:#fff;color:#1d1f1c;border:1px solid #e3e8df;align-self:flex-start;border-bottom-left-radius:4px}',
    '.me{background:' + CONFIG.green + ';color:#fff;align-self:flex-end;border-bottom-right-radius:4px}',
    '.lnk{display:inline-block;margin:6px 6px 0 0;font-size:13px;font-weight:600;color:' + CONFIG.green + ';text-decoration:underline}',
    '.chips{display:flex;flex-wrap:wrap;gap:6px;padding:8px 12px;background:#f6f8f5;border-top:1px solid #e3e8df}',
    '.chip{background:#fff;color:' + CONFIG.green + ';border:1px solid ' + CONFIG.green + ';border-radius:999px;padding:7px 12px;font-size:13px;font-weight:600;cursor:pointer}',
    '.chip.gold{border-color:' + CONFIG.gold + ';color:#7a5d22}',
    '.chip.solid{background:' + CONFIG.green + ';color:#fff}',
    '.form{display:flex;gap:8px;padding:10px 12px;border-top:1px solid #e3e8df;background:#fff}',
    'input{flex:1;border:1px solid #c9d1c4;border-radius:8px;padding:10px;font-size:16px;min-width:0}',
    '.send{background:' + CONFIG.green + ';color:#fff;border:0;border-radius:8px;padding:0 14px;font-weight:600;cursor:pointer}',
    '.note{font-size:11px;color:#6b726a;text-align:center;padding:0 12px 8px;background:#fff}',
    '@media(prefers-reduced-motion:no-preference){.m{animation:in .18s ease-out}@keyframes in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}}'
  ].join('');
  var style = document.createElement('style'); style.textContent = css; root.appendChild(style);

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  var btn = el('button', 'btn'); btn.type = 'button';
  btn.setAttribute('aria-label', 'Open help chat'); btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>';
  btn.appendChild(el('span', '', CONFIG.buttonLabel));

  var panel = el('div', 'panel'); panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', CONFIG.name + ' help');
  var head = el('div', 'head'); var ht = el('div');
  ht.appendChild(el('b', '', CONFIG.name + ' Help')); ht.appendChild(el('small', '', 'Quick answers or request a consultation'));
  var closeBtn = el('button', 'x', '\u00d7'); closeBtn.type = 'button'; closeBtn.setAttribute('aria-label', 'Close help chat');
  head.appendChild(ht); head.appendChild(closeBtn);
  var log = el('div', 'log'); log.setAttribute('role', 'log'); log.setAttribute('aria-live', 'polite');
  var chips = el('div', 'chips');
  var form = el('form', 'form'); var input = el('input'); input.type = 'text'; input.placeholder = 'Type your question...'; input.setAttribute('aria-label', 'Your message'); input.autocomplete = 'off';
  var send = el('button', 'send', 'Send'); send.type = 'submit';
  form.appendChild(input); form.appendChild(send);
  var note = el('div', 'note', 'Automated assistant. Your details are only shared if you choose to send them.');
  panel.appendChild(head); panel.appendChild(log); panel.appendChild(chips); panel.appendChild(form); panel.appendChild(note);
  root.appendChild(panel); root.appendChild(btn);

  function say(who, text, links) {
    var m = el('div', 'm ' + who); m.textContent = text;
    if (links && links.length) {
      m.appendChild(document.createElement('br'));
      links.forEach(function (l) {
        var a = el('a', 'lnk', l[0]); a.href = l[1];
        if (/^https?:/.test(l[1])) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
        m.appendChild(a);
      });
    }
    log.appendChild(m); log.scrollTop = log.scrollHeight; return m;
  }
  function setChips(list) {
    chips.textContent = '';
    list.forEach(function (c) {
      var b = el('button', 'chip' + (c.cls ? ' ' + c.cls : ''), c.label); b.type = 'button';
      b.addEventListener('click', function () { say('me', c.label); c.fn(); });
      chips.appendChild(b);
    });
    chips.style.display = list.length ? 'flex' : 'none';
  }
  function mainMenu() {
    var list = MENU.map(function (k) { return { label: TOPICS[k].label, fn: function () { answer(k); } }; });
    list.unshift({ label: 'Book a consultation', cls: 'solid', fn: startQuote });
    setChips(list);
  }
  function answer(k) {
    var t = TOPICS[k], txt = typeof t.text === 'function' ? t.text() : t.text;
    say('bot', txt, t.links);
    if (t.action === 'quote') { setChips([{ label: 'Yes, start', cls: 'solid', fn: startQuote }, { label: 'Not now', fn: function () { say('bot', 'No problem. Anything else?'); mainMenu(); } }]); }
    else mainMenu();
  }

  /* ---------- quote flow (no server, hands off to WhatsApp or email) ---------- */
  var flow = null;
  var TYPES = ['Composite decking', 'Timber decking', 'Cladding', 'Pergola', 'Balustrades', 'Fa\u00e7ade', 'Not sure yet'];
  var SIZES = ['Under 20 m\u00b2', '20 - 50 m\u00b2', '50 m\u00b2 or more', 'Not sure'];
  function cancelChip() { return { label: 'Cancel', cls: 'gold', fn: function () { flow = null; say('bot', 'No problem. What else can I help with?'); mainMenu(); } }; }
  function startQuote() {
    flow = { step: 'type', d: {} };
    say('bot', "Great, let's get a few details so our team can prepare for your consultation. What are you looking for?");
    setChips(TYPES.map(function (t) { return { label: t, fn: function () { flow.d.type = t; askSize(); } }; }).concat([cancelChip()]));
  }
  function askSize() {
    flow.step = 'size'; say('bot', 'Roughly how big is the area?');
    setChips(SIZES.map(function (s) { return { label: s, fn: function () { flow.d.size = s; askWhere(); } }; }).concat([cancelChip()]));
  }
  function askWhere() { flow.step = 'where'; say('bot', 'Where is the project? (suburb or town)'); setChips([cancelChip()]); }
  function askName() { flow.step = 'name'; say('bot', 'What is your name?'); setChips([cancelChip()]); }
  function askPhone() { flow.step = 'phone'; say('bot', 'Best phone or WhatsApp number to reach you on?'); setChips([cancelChip()]); }
  function summary() {
    var d = flow.d;
    return 'Hi ' + CONFIG.name + ", I'd like to book a design consultation.\nProject: " + d.type + '\nSize: ' + d.size + '\nLocation: ' + d.where + '\nName: ' + d.name + '\nPhone: ' + d.phone + '\n(Sent from the website help bot)';
  }
  function finish() {
    flow.step = 'done'; var s = summary();
    say('bot', 'Thank you, ' + flow.d.name + '. Tap below to send your request to our team. Nothing is sent until you tap.');
    setChips([
      { label: 'WhatsApp South Africa – Cape Town', fn: function () { window.open('https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(s), '_blank', 'noopener'); flow = null; say('bot', 'Opening WhatsApp. Anything else?'); mainMenu(); } },
      { label: 'Send enquiry by email', fn: function () { window.location.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent('Design consultation request') + '&body=' + encodeURIComponent(s); flow = null; mainMenu(); } },
      { label: 'WhatsApp Zimbabwe – Harare', fn: function () { window.open('https://wa.me/263781347860?text=' + encodeURIComponent(s), '_blank', 'noopener'); flow = null; mainMenu(); } },
      cancelChip()
    ]);
  }
  function flowInput(text) {
    var v = text.trim();
    if (/^(cancel|menu|back|stop)$/i.test(v)) { flow = null; say('bot', 'No problem. What else can I help with?'); mainMenu(); return; }
    if (flow.step === 'type') { flow.d.type = v.slice(0, 80); return askSize(); }
    if (flow.step === 'size') { flow.d.size = v.slice(0, 80); return askWhere(); }
    if (flow.step === 'where') { flow.d.where = v.slice(0, 100); return askName(); }
    if (flow.step === 'name') { flow.d.name = v.slice(0, 60); return askPhone(); }
    if (flow.step === 'phone') {
      var digits = v.replace(/\D/g, '');
      if (digits.length < 9 || digits.length > 13) { say('bot', 'That number does not look right. Please enter a valid phone number, for example 082 123 4567.'); return; }
      flow.d.phone = v.slice(0, 30); return finish();
    }
    mainMenu();
  }

  /* ---------- free text ---------- */
  function handle(text) {
    var v = text.trim(); if (!v) return;
    say('me', v);
    if (flow && flow.step !== 'done') return flowInput(v);
    if (/^(hi|hello|hey|hallo|good (morning|afternoon|evening))\b/i.test(v) && v.length < 25) { say('bot', 'Hello! How can I help?'); return mainMenu(); }
    var m = match(v);
    if (!m) { say('bot', NONE, [['WhatsApp us', 'https://wa.me/' + CONFIG.whatsapp]]); return mainMenu(); }
    if (m.faq) { say('bot', m.faq.a, m.faq.links); return mainMenu(); }
    answer(m.topic);
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); var v = input.value; input.value = ''; handle(v); });

  /* ---------- open / close ---------- */
  var started = false;
  function open() {
    if(btn.hidden)return;
    panel.classList.add('open'); btn.setAttribute('aria-expanded', 'true');
    if (!started) { started = true; say('bot', 'Hi! I can answer common questions or book you a design consultation. What would you like to know?'); mainMenu(); }
    setTimeout(function () { input.focus(); }, 50);
  }
  function close() { panel.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.focus(); }
  btn.addEventListener('click', function () { panel.classList.contains('open') ? close() : open(); });
  closeBtn.addEventListener('click', close);
  panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  function mount() {
    document.body.appendChild(host);
    var scheduled = false;
    function check() {
      scheduled = false;
      var focused = document.activeElement;
      var formFocus = focused && focused !== host && focused.matches('input,select,textarea,[contenteditable="true"]');
      var hero = document.querySelector('.hero');
      var footer = document.querySelector('footer');
      var inView = function(node){if(!node)return false;var r=node.getBoundingClientRect();return r.bottom>0 && r.top<window.innerHeight;};
      // Hide throughout the contact form and footer, not just while typing.
      var hide = !!formFocus || inView(hero) || inView(footer) || inView(document.querySelector('.quote-form'));
      if (!hide && !panel.classList.contains('open')) {
        var x=38,y=window.innerHeight-32;
        var target=document.elementFromPoint(x,y);
        if(target && target!==host && target.closest('a,button,input,select,textarea,label,.product-card,.showcase-product')) hide=true;
      }
      if(hide && panel.classList.contains('open')) {panel.classList.remove('open');btn.setAttribute('aria-expanded','false');}
      btn.hidden=hide;
    }
    function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(check);}}
    window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);document.addEventListener('focusin',schedule);document.addEventListener('focusout',schedule);check();
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);

  window.RenoBot = { open: open, close: close, _match: match };
})();