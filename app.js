/* Mustafa Mohamed Zeidan & Yousra Sherif Kamel — wedding invitation */
(() => {
  'use strict';

  // ---- Settings -----------------------------------------------------------
  const CONFIG = {
    dayStart: '2026-12-28T00:00:00+02:00', // the wedding day begins (Cairo): "See you tonight" mode
    start: '2026-12-28T19:00:00+02:00',   // 7:00 PM Cairo time: replies close, "We are celebrating" mode
    end:   '2026-12-29T00:00:00+02:00',   // midnight: thank-you mode
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Le%20Ciel%20Hotel%20Heliopolis%20Cairo',
    // After the wedding, a "Share your photos" button opens this link (e.g. a shared Google Photos album).
    // Leave empty to hide the button.
    photosUrl: '',
    // Background music: a music-box Canon in D (Pachelbel, public domain), rendered for this site.
    // To use another song, put the file in assets/ and name it here. Only music the couple may share.
    musicFile: 'assets/music.m4a',
  };

  const TEXT = {
    en: {
      title: 'Mustafa Mohamed Zeidan & Yousra Sherif Kamel · 28.12.2026',
      langSwitch: 'عربي',
      gateKicker: 'You are invited',
      tapToOpen: 'Tap the seal to open',
      soundHint: 'Best with sound on',
      music: 'Background music',
      shortDate: '28 · 12 · 2026',
      openLabel: 'Open the invitation',
      dear: 'Dear',
      envDefault: 'Mustafa Mohamed Zeidan & Yousra Sherif Kamel',
      kicker: 'Together with their families',
      groom: 'Mustafa Mohamed Zeidan',
      and: 'and',
      bride: 'Yousra Sherif Kamel',
      inviteLine: 'joyfully invite you to celebrate their wedding.',
      heroWhen: 'December 28, 2026<br>7:00 PM<br>Le Ciel Hotel<br>La Reine Hall',
      scrollHint: 'Scroll down',
      countTitle: 'Counting down',
      countTitle_today: 'See you tonight',
      days: 'Days', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds',
      gateKicker_today: 'See you tonight',
      gateKicker_live: 'We are celebrating',
      gateKicker_after: 'With thanks',
      dayTitle_today: 'Today is the day',
      dayLead_today: 'We can’t wait to see you tonight at 7:00 PM, Le Ciel Hotel, La Reine Hall.',
      dayTitle_live: 'We are celebrating now',
      dayLead_live: 'The party is on until midnight at Le Ciel Hotel, La Reine Hall. Come and join us!',
      dayTitle_after: 'Thank you',
      dayLead_after: 'Thank you for celebrating with us. Your love made our night unforgettable.',
      dayMaps: 'Directions to the hotel',
      dayPhotos: 'Share your photos',
      detailsTitle: 'When & Where',
      when: 'The day',
      dateLong: 'Monday, 28 December 2026',
      timeLong: '7:00 PM until midnight',
      gcal: 'Google Calendar',
      ical: 'Apple / Outlook',
      where: 'The place',
      venue: 'Le Ciel Hotel',
      hall: 'La Reine Hall · Heliopolis, Cairo',
      directions: 'Get directions',
      paletteTitle: 'Colour Palette',
      paletteLead: 'We would love to see you in these soft shades.',
      c1: 'Sand', c2: 'Dusty Rose', c3: 'Dove Grey', c4: 'Slate Blue', c5: 'Olive', c6: 'Mauve',
      noteSub: 'With love, we kindly ask that this be an adults-only celebration.',
      rsvpTitle: 'Kindly reply',
      rsvpLead: 'Please let us know if you can join us.',
      rsvpName: 'Your name',
      rsvpQ: 'Will you join us?',
      rsvpYes: 'Joyfully attending',
      rsvpNo: 'Sadly, can’t make it',
      rsvpCount: 'How many people, including you?',
      rsvpUpTo: (n) => `Up to ${n}`,
      rsvpLess: 'Fewer', rsvpMore: 'More',
      rsvpNote: 'A note for the couple (optional)',
      rsvpSend: 'Send my reply',
      rsvpSending: 'Sending…',
      rsvpErrChoice: 'Please choose an answer.',
      rsvpErrName: 'Please write your name.',
      rsvpErrSend: 'We couldn’t send your reply. Please check your connection and try again.',
      rsvpErrClosed: 'Replies are now closed.',
      rsvpErrBusy: 'Too many tries. Please wait a little and try again.',
      rsvpThanksYes: (n) => `Thank you, ${n}!`,
      rsvpSumYes: (c) => `Attending: ${c} ${c === 1 ? 'person' : 'people'}. See you on 28 December!`,
      rsvpThanksNo: 'Thank you for letting us know',
      rsvpSumNo: 'You will be missed, and you will be in our hearts.',
      rsvpChange: 'Change my reply',
      withLove: 'With love',
      coupleShort: 'Mustafa Mohamed Zeidan & Yousra Sherif Kamel',
      calTitle: "Mustafa Mohamed Zeidan & Yousra Sherif Kamel's Wedding",
      calDetails: 'Together with their families, Mustafa Mohamed Zeidan and Yousra Sherif Kamel joyfully invite you to celebrate their wedding.',
      calPlace: 'Le Ciel Hotel, La Reine Hall, Heliopolis, Cairo',
    },
    ar: {
      title: 'مصطفى محمد زيدان و يسرا شريف كامل · ٢٨.١٢.٢٠٢٦',
      langSwitch: 'English',
      gateKicker: 'دعوة زفاف',
      tapToOpen: 'اضغط على الختم لفتح الدعوة',
      soundHint: 'يفضل تشغيل الصوت',
      music: 'الموسيقى',
      shortDate: '٢٨ · ١٢ · ٢٠٢٦',
      openLabel: 'افتح الدعوة',
      dear: 'إلى',
      envDefault: 'مصطفى محمد زيدان و يسرا شريف كامل',
      kicker: 'يسعدنا ويشرفنا دعوتكم<br>لحضور حفل زفافنا',
      groom: 'مصطفى محمد زيدان',
      and: 'و',
      bride: 'يسرا شريف كامل',
      inviteLine: '',
      heroWhen: 'وذلك يوم الاثنين ٢٨ ديسمبر ٢٠٢٦<br>الساعة ٧:٠٠ إلى ١٢:٠٠ مساءً<br>بفندق لوسيال · قاعة لا رين',
      scrollHint: 'اسحب للأسفل',
      countTitle: 'باقي على الفرح',
      countTitle_today: 'نراكم الليلة',
      days: 'يوم', hours: 'ساعة', minutes: 'دقيقة', seconds: 'ثانية',
      gateKicker_today: 'نراكم الليلة',
      gateKicker_live: 'الفرح الآن',
      gateKicker_after: 'شكراً لكم',
      dayTitle_today: 'اليوم موعدنا',
      dayLead_today: 'ننتظركم الليلة الساعة ٧:٠٠ مساءً في فندق لوسيال، قاعة لا رين',
      dayTitle_live: 'الفرح بدأ',
      dayLead_live: 'الاحتفال مستمر حتى منتصف الليل في فندق لوسيال، قاعة لا رين. ننتظركم!',
      dayTitle_after: 'شكراً من القلب',
      dayLead_after: 'شكراً لمشاركتكم فرحتنا، وجودكم جعل ليلتنا لا تُنسى',
      dayMaps: 'الاتجاهات إلى الفندق',
      dayPhotos: 'شاركونا صوركم',
      detailsTitle: 'الموعد والمكان',
      when: 'الموعد',
      dateLong: 'الاثنين ٢٨ ديسمبر ٢٠٢٦',
      timeLong: 'من ٧:٠٠ مساءً حتى منتصف الليل',
      gcal: 'تقويم جوجل',
      ical: 'تقويم آبل / أوتلوك',
      where: 'المكان',
      venue: 'فندق لوسيال',
      hall: 'قاعة لا رين · مصر الجديدة، القاهرة',
      directions: 'الاتجاهات على الخريطة',
      paletteTitle: 'ألوان الحفل',
      paletteLead: 'يسعدنا أن تشاركونا هذه الألوان الهادئة في إطلالتكم',
      c1: 'رملي', c2: 'وردي هادئ', c3: 'رمادي', c4: 'أزرق رمادي', c5: 'زيتي', c6: 'موف',
      noteSub: '',
      rsvpTitle: 'تأكيد الحضور',
      rsvpLead: 'يسعدنا أن تخبرونا بحضوركم',
      rsvpName: 'الاسم',
      rsvpQ: 'هل ستشاركوننا فرحتنا؟',
      rsvpYes: 'سأحضر بكل سرور',
      rsvpNo: 'أعتذر عن الحضور',
      rsvpCount: 'عدد الحضور (بما فيهم أنت)',
      rsvpUpTo: (n) => `حتى ${digits(n)}`,
      rsvpLess: 'أقل', rsvpMore: 'أكثر',
      rsvpNote: 'كلمة للعروسين (اختياري)',
      rsvpSend: 'إرسال الرد',
      rsvpSending: 'جارٍ الإرسال…',
      rsvpErrChoice: 'من فضلك اختر إجابة',
      rsvpErrName: 'من فضلك اكتب اسمك',
      rsvpErrSend: 'تعذّر إرسال الرد. تأكد من الاتصال بالإنترنت وحاول مرة أخرى',
      rsvpErrClosed: 'انتهى وقت تأكيد الحضور',
      rsvpErrBusy: 'محاولات كثيرة. من فضلك انتظر قليلاً وحاول مرة أخرى',
      rsvpThanksYes: (n) => `شكراً ${n}!`,
      rsvpSumYes: (c) => `عدد الحضور: ${digits(c)} · نراكم يوم ٢٨ ديسمبر`,
      rsvpThanksNo: 'شكراً لإخبارنا',
      rsvpSumNo: 'سنفتقد وجودكم، وستكونون في قلوبنا',
      rsvpChange: 'تعديل الرد',
      withLove: 'مع خالص الحب',
      coupleShort: 'مصطفى محمد زيدان و يسرا شريف كامل',
      calTitle: 'حفل زفاف مصطفى محمد زيدان ويسرا شريف كامل',
      calDetails: 'يسعدنا ويشرفنا دعوتكم لحضور حفل زفاف مصطفى محمد زيدان ويسرا شريف كامل.',
      calPlace: 'فندق لوسيال، قاعة لا رين، مصر الجديدة، القاهرة',
    },
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const params = new URLSearchParams(location.search);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } },
  };
  // same cleaning as the server, so a guest's opens and replies match their name on the list
  const INVISIBLE = /[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;
  function clean(v, max = 60) {
    const s = String(v == null ? '' : v).normalize('NFC').replace(INVISIBLE, '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().replace(/\s+/g, ' ');
    return Array.from(s).slice(0, max).join('').trim();
  }
  const guest = clean(params.get('to'));
  const seats = Math.min(20, Math.max(0, parseInt(params.get('n'), 10) || 0));   // optional cap from the guest list
  const linkKey = (params.get('k') || '').replace(/[^0-9a-f]/g, '').slice(0, 32);   // signature of a personal link

  // ---- Which stage of the wedding are we in? --------------------------------
  const dayAt = Date.parse(CONFIG.dayStart);
  const startAt = Date.parse(CONFIG.start);
  const endAt = Date.parse(CONFIG.end);
  const PREVIEW = { today: startAt - 3 * 3600e3, live: startAt + 3600e3, after: endAt + 86400e3, before: dayAt - 3 * 86400e3 };
  const mode = params.get('mode');
  const preview = ['before', 'today', 'live', 'after'].indexOf(mode) >= 0;   // ?mode= previews from the dashboard
  const offset = preview && !(mode === 'before' && Date.now() < dayAt) ? PREVIEW[mode] - Date.now() : 0;
  const now = () => Date.now() + offset;
  const phaseAt = (t) => (t < dayAt ? 'before' : t < startAt ? 'today' : t < endAt ? 'live' : 'after');
  let phase = phaseAt(now());

  // ---- Language -------------------------------------------------------------
  const okLang = (l) => l === 'en' || l === 'ar';
  let lang = params.get('lang');
  if (!okLang(lang)) { try { lang = localStorage.getItem('my-lang'); } catch (e) { lang = null; } }
  if (!okLang(lang)) lang = (navigator.language || '').toLowerCase().startsWith('ar') ? 'ar' : 'en';

  const gDate = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

  function applyLang(next) {
    lang = next;
    const t = TEXT[lang];
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.title;
    $$('[data-i18n]').forEach((el) => { el.textContent = t[el.dataset.i18n]; });
    $$('[data-i18n-html]').forEach((el) => { el.innerHTML = t[el.dataset.i18nHtml]; });
    $$('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', t[el.dataset.i18nAria]));
    const tog = $('#langToggle');
    tog.textContent = t.langSwitch;
    tog.lang = lang === 'ar' ? 'en' : 'ar';
    const envTo = $('#envTo');
    envTo.textContent = guest ? `${t.dear} ${guest}` : t.envDefault;
    envTo.classList.toggle('is-long', envTo.textContent.length > 20);

    const gcal = new URL('https://calendar.google.com/calendar/render');
    gcal.search = new URLSearchParams({
      action: 'TEMPLATE',
      text: t.calTitle,
      dates: `${gDate(new Date(CONFIG.start))}/${gDate(new Date(CONFIG.end))}`,
      details: t.calDetails,
      location: t.calPlace,
    }).toString();
    $('#gcal').href = gcal.toString();
    $('#ics').href = `calendar/${lang}.ics`;
    $('#maps').href = CONFIG.mapsUrl;
    $('#dayMaps').href = CONFIG.mapsUrl;
    if (CONFIG.photosUrl) $('#dayPhotos').href = CONFIG.photosUrl;

    applyPhase();
    Rsvp.render();
    tick(true);
    Music.ui();
    store.set('my-lang', lang);
  }

  // texts and sections that change on the wedding day and after it
  function applyPhase() {
    const t = TEXT[lang];
    const pick = (k) => t[`${k}_${phase}`] || t[k];
    const root = document.documentElement;
    ['before', 'today', 'live', 'after'].forEach((p) => root.classList.toggle(`phase-${p}`, p === phase));
    $('.gate-kicker').textContent = pick('gateKicker');
    $('#countTitle').textContent = pick('countTitle');
    const partyOn = phase === 'live' || phase === 'after';
    $('#day').hidden = phase === 'before';
    if (phase !== 'before') {
      $('#dayTitle').textContent = t[`dayTitle_${phase}`];
      $('#dayLead').textContent = t[`dayLead_${phase}`];
      $('#dayMaps').hidden = phase === 'after';
      $('#dayPhotos').hidden = !(phase === 'after' && CONFIG.photosUrl);
      $('#dayActions').hidden = phase === 'after' && !CONFIG.photosUrl;
    }
    $('#countdown').hidden = partyOn;
    $('#calActions').hidden = partyOn;
    $('#rsvp').hidden = partyOn;
    $('#scrollCue').setAttribute('href', phase === 'before' ? '#countdown' : '#day');
  }
  $('#langToggle').addEventListener('click', () => applyLang(lang === 'ar' ? 'en' : 'ar'));

  // ---- Countdown ------------------------------------------------------------
  const digits = (str) => (lang === 'ar' ? String(str).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]) : String(str));
  const nums = Object.fromEntries($$('.num').map((el) => [el.dataset.u, el]));
  function tick(force) {
    const t = now();
    const p = phaseAt(t);
    if (p !== phase) { phase = p; applyPhase(); }    // e.g. the page is open when the party starts
    if (t >= startAt) return;
    const s = Math.floor((startAt - t) / 1000);
    const v = { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
    for (const k in v) {
      const txt = digits(String(v[k]).padStart(2, '0'));
      const el = nums[k];
      if (el.textContent !== txt) {
        el.textContent = txt;
        if (!force && !calm) { el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); }
      }
    }
  }
  setInterval(tick, 1000);

  // ---- Reveal on scroll -----------------------------------------------------
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
    : null;
  function watchReveals() {
    $$('.rv').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));
  }

  // ---- Petals (only the burst when the envelope opens) --------------------
  const Petals = (() => {
    const c = $('.petals');
    const ctx = c.getContext('2d');
    const colors = ['#d6b0a4', '#e3c7bd', '#dcc9b6', '#e2c88f', '#d4b06a'];   // blush and wax-seal gold
    let W = 0, H = 0, list = [], raf = 0, last = 0;
    const rnd = (a, b) => a + Math.random() * (b - a);
    function size() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      c.width = W * dpr; c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function draw(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, Math.max(.25, Math.abs(Math.cos(p.ph))));
      ctx.globalAlpha = p.a;
      ctx.fillStyle = p.col;
      const s = p.s;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * .95, -s * .55, s * .7, s * .75, 0, s);
      ctx.bezierCurveTo(-s * .7, s * .75, -s * .95, -s * .55, 0, -s);
      ctx.fill();
      ctx.restore();
    }
    function frame(t) {
      const dt = Math.min((t - (last || t)) / 1000, .05);
      last = t;
      ctx.clearRect(0, 0, W, H);
      list = list.filter((p) => {
        p.vy = Math.min(p.vy + 520 * dt, 90);
        p.vx *= (1 - .9 * dt);
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.rot += p.vr * dt; p.ph += p.vph * dt;
        if (p.y > H + 30 || p.x < -60 || p.x > W + 60) return false;
        draw(p);
        return true;
      });
      if (list.length) raf = requestAnimationFrame(frame);
      else { raf = 0; c.width = c.height = 0; }      // free the canvas when done
    }
    return {
      burst(x, y) {
        if (calm) return;
        size();
        for (let i = 0; i < 28; i++) {
          const ang = rnd(-Math.PI * .95, -Math.PI * .05);
          const sp = rnd(160, 400);
          list.push({
            x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp,
            s: rnd(9, 15), rot: rnd(0, Math.PI * 2), vr: rnd(-2, 2), ph: rnd(0, Math.PI * 2), vph: rnd(2, 4),
            col: colors[(Math.random() * colors.length) | 0], a: rnd(.7, .95),
          });
        }
        if (!raf) { last = 0; raf = requestAnimationFrame(frame); }
      },
    };
  })();

  // ---- Music (a small audio file; costs almost nothing to play) ------------
  const Music = (() => {
    const btn = $('#musicBtn');
    const audio = new Audio();
    audio.loop = true;
    audio.preload = 'none';
    let on = false, loaded = false, started = false, fadeTimer = 0;
    function load() {
      if (loaded) return;
      loaded = true;
      audio.preload = 'auto';
      audio.src = CONFIG.musicFile;
    }
    // fetch it quietly once the page has finished loading
    addEventListener('load', () => setTimeout(load, 600));
    function setVol(v) { try { audio.volume = v; } catch (e) { /* iPhone: volume is fixed */ } }
    function fadeTo(target, ms, then) {   // plain timer, so it works even where screen refresh is paused
      clearInterval(fadeTimer);
      const from = audio.volume, t0 = Date.now();
      fadeTimer = setInterval(() => {
        const k = Math.min(1, (Date.now() - t0) / ms);
        setVol(from + (target - from) * k);
        if (k >= 1) { clearInterval(fadeTimer); if (then) then(); }
      }, 40);
    }
    function ui() {
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', String(on));
    }
    function play() {
      load();
      on = true;
      ui();
      clearInterval(fadeTimer);
      // the recording fades in by itself; a resumed song fades in here
      if (started) { setVol(0.25); fadeTo(0.9, 900); } else setVol(0.9);
      started = true;
      const p = audio.play();
      if (p) p.catch(() => { on = false; ui(); });
    }
    function pause() {
      on = false;
      ui();
      fadeTo(0, 350, () => { if (!on) audio.pause(); });
    }
    document.addEventListener('visibilitychange', () => {   // quiet while the phone is on another app
      if (!on) return;
      if (document.hidden) audio.pause(); else audio.play().catch(() => { on = false; ui(); });
    });
    const remember = (v) => { try { localStorage.setItem('my-music', v); } catch (e) { /* private mode */ } };
    btn.addEventListener('click', () => { if (on) { pause(); remember('off'); } else { play(); remember('on'); } });
    return {
      ui,
      autoStart() {
        let pref = null;
        try { pref = localStorage.getItem('my-music'); } catch (e) { /* private mode */ }
        if (pref !== 'off') play();
      },
    };
  })();

  // ---- Scroll prompt ---------------------------------------------------------
  let scrolled = false;
  addEventListener('scroll', () => {         // only touches the page when the state flips
    const now = window.scrollY > 40;
    if (now !== scrolled) { scrolled = now; document.body.classList.toggle('is-scrolled', now); }
  }, { passive: true });

  // drop the drawing-in masks once they have finished (lighter to scroll)
  document.addEventListener('animationend', (e) => {
    if (/^(grow-r|grow-p|write|write-rtl)$/.test(e.animationName)) e.target.classList.add('grown');
  });

  // ---- Replies (RSVP) --------------------------------------------------------
  const Rsvp = (() => {
    const form = $('#rsvpForm'), done = $('#rsvpDone'), err = $('#rsvpErr');
    const nameIn = $('#rsvpName'), noteIn = $('#rsvpNote'), out = $('#rsvpCount');
    const less = $('#rsvpLess'), more = $('#rsvpMore'), send = $('#rsvpSend');
    const max = seats || 10;
    const slot = guest || '*';                    // replies are remembered per invitation link
    let all = {};
    try { all = JSON.parse(store.get('my-rsvp') || '{}') || {}; } catch (e) { all = {}; }
    let saved = all[slot] || null;
    let choice = null, count = 1, busy = false, errKey = '';
    $('#rsvpNameField').hidden = !!guest;

    function setChoice(c) {
      choice = c;
      $$('.opt input', form).forEach((i) => {
        i.checked = c !== null && i.value === (c ? 'y' : 'n');
        i.parentNode.classList.toggle('on', i.checked);
      });
      $('#rsvpCountField').hidden = c !== true;
    }
    function show(which) {
      form.hidden = which !== 'form';
      done.hidden = which !== 'done';
    }
    function fill() {                              // put a saved reply back into the form
      setChoice(saved ? saved.coming : null);
      count = Math.min(max, Math.max(1, saved && saved.people ? saved.people : 1));
      if (saved) { noteIn.value = saved.note || ''; if (!guest) nameIn.value = saved.name || ''; }
    }
    function render() {
      const t = TEXT[lang];
      out.textContent = digits(count);
      less.disabled = count <= 1;
      more.disabled = count >= max;
      $('#rsvpUpTo').textContent = seats ? t.rsvpUpTo(seats) : '';
      err.textContent = errKey ? t[errKey] : '';
      err.hidden = !errKey;
      send.textContent = busy ? t.rsvpSending : t.rsvpSend;
      if (saved) {
        $('#rsvpThanks').textContent = saved.coming ? t.rsvpThanksYes(saved.name) : t.rsvpThanksNo;
        $('#rsvpSummary').textContent = saved.coming ? t.rsvpSumYes(saved.people) : t.rsvpSumNo;
      }
    }

    form.addEventListener('change', (e) => {
      if (e.target.name !== 'coming') return;
      setChoice(e.target.value === 'y');
      if (errKey === 'rsvpErrChoice') errKey = '';
      render();
    });
    less.addEventListener('click', () => { count = Math.max(1, count - 1); render(); });
    more.addEventListener('click', () => { count = Math.min(max, count + 1); render(); });
    $('#rsvpEdit').addEventListener('click', () => {
      fill();
      errKey = '';
      show('form');
      render();
      try { $('.opt input', form).focus({ preventScroll: true }); } catch (e) { /* old browsers */ }
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (busy) return;
      const name = guest || clean(nameIn.value);
      errKey = !name ? 'rsvpErrName' : choice === null ? 'rsvpErrChoice' : now() >= startAt ? 'rsvpErrClosed' : '';
      if (errKey) { render(); if (!name) nameIn.focus(); return; }
      const reply = { name, coming: choice, people: choice ? count : 0, note: clean(noteIn.value, 140) };
      busy = true;
      send.disabled = true;
      render();
      try {
        if (!preview) {                            // dashboard previews never save a reply
          const res = await fetch('/api/rsvp', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ v: 1, name, coming: choice, count: reply.people, note: reply.note, lang, n: seats, k: linkKey, hp_x7: form.elements.hp_x7.value }),
          });
          const data = await res.json().catch(() => ({}));
          if (data.error === 'closed') throw Object.assign(new Error('closed'), { key: 'rsvpErrClosed' });
          if (data.error === 'busy') throw Object.assign(new Error('busy'), { key: 'rsvpErrBusy' });
          if (!res.ok || !data.ok || !data.name) throw new Error('send');      // only a saved reply counts
          Object.assign(reply, { name: data.name, people: data.people, note: data.note });
          all[slot] = Object.assign({ t: Date.now() }, reply);
          store.set('my-rsvp', JSON.stringify(all));
        }
        saved = reply;
        errKey = '';
        show('done');
      } catch (er) {
        errKey = er.key || 'rsvpErrSend';
      } finally {
        busy = false;
        send.disabled = false;
        render();
      }
      if (!done.hidden) { try { $('#rsvpThanks').focus({ preventScroll: true }); } catch (er) { /* old browsers */ } }
    });

    fill();
    show(saved ? 'done' : 'form');
    return { render };
  })();

  // ---- Count the open, for the couple's dashboard (once per guest and phone) --
  function countOpen() {
    if (!guest || !linkKey) return;                                         // only signed personal links are counted
    if (preview || params.has('open') || store.get('my-admin')) return;   // not previews, not the couple's own phones
    let seen = [];
    try { seen = JSON.parse(store.get('my-seen') || '[]'); } catch (e) { seen = []; }
    if (!Array.isArray(seen)) seen = [];
    const id = guest;
    if (seen.indexOf(id) >= 0) return;
    fetch('/api/track', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ v: 1, to: guest, n: seats, k: linkKey, lang }),
      keepalive: true,
    }).then((r) => {
      if (r.ok) { seen.push(id); store.set('my-seen', JSON.stringify(seen.slice(-30))); }
    }).catch(() => { /* offline: it is counted on the next visit */ });
  }
  addEventListener('load', () => setTimeout(countOpen, 1500));

  // ---- Opening ------------------------------------------------------------
  const gate = $('#gate');
  const invite = $('#invite');
  let opened = false;
  invite.inert = true;

  function reveal() {
    document.body.classList.remove('is-locked');
    document.body.classList.add('is-opened');
    invite.inert = false;
    window.scrollTo(0, 0);
    watchReveals();
    try { $('.names').focus({ preventScroll: true }); } catch (e) { /* old browsers */ }
    setTimeout(() => document.body.classList.add('cue-ready'), calm ? 0 : 4600);
  }

  function open() {
    if (opened) return;
    opened = true;
    try { Music.autoStart(); } catch (e) { /* never let music block the invitation */ }
    gate.classList.add('is-open');
    if (navigator.vibrate) { try { navigator.vibrate(12); } catch (e) { /* ignore */ } }
    const seal = $('#seal').getBoundingClientRect();
    setTimeout(() => Petals.burst(seal.left + seal.width / 2, seal.top + seal.height / 2), calm ? 0 : 380);
    setTimeout(() => {
      gate.classList.add('is-gone');
      reveal();
      setTimeout(() => { gate.hidden = true; }, 1400);
    }, calm ? 200 : 2300);
  }

  $('#envelope').addEventListener('click', open);
  $('#seal').addEventListener('click', (e) => { e.stopPropagation(); open(); });

  // ---- Go -------------------------------------------------------------------
  applyLang(lang);
  document.documentElement.classList.add('ready');
  window.__inviteReady = true;
  if (params.has('open')) {        // skip the envelope (used for previews)
    opened = true;
    gate.hidden = true;
    reveal();
  }
})();
