/* NOOR — UI */
(function () {
  var qs = new URLSearchParams(location.search);
  var STILL = qs.get('still') === '1';
  if (STILL) document.documentElement.classList.add('still');

  function fmt(n) {
    if (n >= 1000) {
      var k = n / 1000;
      var s = k >= 100 ? k.toFixed(0) : k.toFixed(1);
      return s.replace(/\.0$/, '') + 'k';
    }
    return String(n);
  }
  var catLabel = {};
  CATS.forEach(function (c) { catLabel[c.id] = c.label; });

  /* ---------- cards ---------- */
  var grid = document.getElementById('grid');
  var chips = document.getElementById('chips');
  var q = document.getElementById('q');
  var empty = document.getElementById('empty');
  var state = { cat: 'all', term: '' };

  function cardEl(p, i) {
    var el = document.createElement('div');
    el.className = 'card';
    el.setAttribute('data-cat', p.cat);
    el.setAttribute('data-name', (p.name + ' ' + p.repo).toLowerCase());
    el.style.transitionDelay = (i % 3) * 55 + 'ms';
    var demo = p.home
      ? '<a class="card-demo" href="' + p.home + '" target="_blank" rel="noopener">الموقع الرسمي ↗</a>'
      : '';
    el.innerHTML =
      '<div class="card-top"><span class="card-cat">' + catLabel[p.cat] + '</span>' +
      '<span class="star">★ ' + fmt(p.stars) + '</span></div>' +
      '<a class="card-body" href="' + p.url + '" target="_blank" rel="noopener">' +
        '<h3 class="card-name">' + p.name + ' <span class="arrow">↗</span></h3>' +
        '<p>' + p.ar + '</p>' +
      '</a>' +
      '<div class="card-meta"><span>آخر تحديث ' + p.updated + '</span>' + demo +
      '<span class="lic">' + p.lic + '</span></div>';
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
    return el;
  }

  PROJECTS.forEach(function (p, i) { grid.appendChild(cardEl(p, i)); });
  var cards = [].slice.call(grid.children);

  function chip(id, label) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (id === 'all' ? ' on' : '');
    b.textContent = label;
    b.addEventListener('click', function () {
      state.cat = id;
      [].forEach.call(chips.children, function (c) { c.classList.remove('on'); });
      b.classList.add('on');
      apply();
    });
    return b;
  }
  chips.appendChild(chip('all', 'الكل'));
  CATS.forEach(function (c) { chips.appendChild(chip(c.id, c.label)); });

  function apply() {
    var shown = 0;
    cards.forEach(function (c) {
      var okCat = state.cat === 'all' || c.getAttribute('data-cat') === state.cat;
      var okTerm = !state.term || c.getAttribute('data-name').indexOf(state.term) > -1;
      var ok = okCat && okTerm;
      c.style.display = ok ? '' : 'none';
      if (ok) { shown++; c.classList.add('in'); }
    });
    empty.hidden = shown > 0;
    reveal();
  }
  q.addEventListener('input', function () {
    state.term = q.value.trim().toLowerCase();
    apply();
  });

  /* ---------- layers ---------- */
  var LAYERS = [
    { n: '01', name: 'Ollama', tag: 'التشغيل', inStack: true,
      role: 'بيشغّل الموديلات على الجهاز وبيقدّم API محلي. موجود في ملف البداية.' },
    { n: '02', name: 'Open WebUI', tag: 'الواجهة', inStack: true,
      role: 'شات بواجهة كاملة متوصل بـ Ollama. موجود في ملف البداية.' },
    { n: '03', name: 'n8n', tag: 'الأتمتة', inStack: true,
      role: 'أتمتة وربط خدمات. موجود في ملف البداية برخصته الخاصة (مش OSI).' },
    { n: '04', name: 'Firecrawl', tag: 'المعرفة', inStack: false,
      role: 'بيحوّل المواقع لبيانات نظيفة. مش في الملف: يحتاج مفتاح API أو نسخة self-host من مستودده.' },
    { n: '05', name: 'Dify', tag: 'الوكلاء', inStack: false,
      role: 'سيناريوهات وكلاء و RAG. مش في الملف: له ملف docker-compose خاص في مستودده.' },
    { n: '06', name: 'ComfyUI', tag: 'الصورة', inStack: false,
      role: 'توليد صور وفيديو بالعُقد. مش في الملف: مالوش صورة Docker رسمية، بيتثبت من مستودده.' },
    { n: '07', name: 'VoiceStudio + whisper.cpp', tag: 'الصوت', inStack: false,
      role: 'استنساخ صوت وتفريغ. مش في الملف: خطوات تثبيت من مستودد كل واحد.' }
  ];
  var layers = document.getElementById('layers');
  LAYERS.forEach(function (l) {
    var d = document.createElement('div');
    d.className = 'layer';
    var badge = l.inStack
      ? '<span class="l-badge in">في ملف البداية</span>'
      : '<span class="l-badge out">تتضاف لوحدها</span>';
    d.className = 'layer' + (l.inStack ? ' is-stack' : '');
    d.innerHTML = '<span class="num">' + l.n + '</span>' +
      '<span class="l-name">' + l.name + ' <small>' + l.tag + '</small>' + badge + '</span>' +
      '<span class="l-role">' + l.role + '</span>';
    layers.appendChild(d);
  });

  /* ---------- reveal (scroll-driven; works even if IO is throttled) ---------- */
  var rvs = [].slice.call(document.querySelectorAll('.rv'));
  function reveal() {
    var vh = window.innerHeight || 800;
    for (var i = 0; i < rvs.length; i++) {
      if (!rvs[i].classList.contains('in') && rvs[i].getBoundingClientRect().top < vh * 0.94) rvs[i].classList.add('in');
    }
    for (var j = 0; j < cards.length; j++) {
      if (cards[j].style.display === 'none') continue;
      if (!cards[j].classList.contains('in') && cards[j].getBoundingClientRect().top < vh * 0.96) {
        cards[j].classList.add('in');
      }
    }
    if (statsEl && !counted && statsEl.getBoundingClientRect().top < vh * 0.85) runCounters();
  }
  var statsEl = document.querySelector('.stats');

  /* ---------- counters ---------- */
  var counted = false;
  function runCounters() {
    if (counted) return;
    counted = true;
    if (STILL) {
      [].forEach.call(document.querySelectorAll('.stat b'), function (el) {
        el.textContent = parseFloat(el.getAttribute('data-count')).toFixed(parseInt(el.getAttribute('data-decimals') || '0', 10)) + (el.getAttribute('data-suffix') || '');
      });
      return;
    }
    [].forEach.call(document.querySelectorAll('.stat b'), function (el) {
      var target = parseFloat(el.getAttribute('data-count'));
      var dec = parseInt(el.getAttribute('data-decimals') || '0', 10);
      var suf = el.getAttribute('data-suffix') || '';
      var t0 = performance.now(), dur = 1500;
      function tick(now) {
        var p = Math.min(1, (now - t0) / dur);
        var e = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * e).toFixed(dec) + suf;
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target.toFixed(dec) + suf;
      }
      requestAnimationFrame(tick);
    });
  }


  /* ---------- beats + scene scroll ---------- */
  var beats = document.getElementById('beats');
  var beatEls = [].slice.call(document.querySelectorAll('.beat'));
  var dots = [].slice.call(document.querySelectorAll('.dot'));
  var lastIdx = -1;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    var nav = document.getElementById('nav');
    if (y > 30) nav.classList.add('solid'); else nav.classList.remove('solid');

    var r = beats.getBoundingClientRect();
    var total = beats.offsetHeight - window.innerHeight;
    var p = Math.max(0, Math.min(1, -r.top / Math.max(1, total)));

    if (window.NOOR_SCENE) window.NOOR_SCENE.setScroll(p);

    var idx = Math.min(3, Math.floor(p * 4.0 + 0.12));
    if (idx !== lastIdx) {
      lastIdx = idx;
      beatEls.forEach(function (b, i) { b.classList.toggle('is-on', i === idx); });
      dots.forEach(function (d, i) { d.classList.toggle('is-on', i === idx); });
    }
    var off = r.bottom < window.innerHeight * 0.35;
    document.body.classList.toggle('scene-off', off);
    if (window.NOOR_SCENE) window.NOOR_SCENE.setActive(!off);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  reveal();
  window.addEventListener('scroll', reveal, { passive: true });
  window.addEventListener('resize', reveal);

  /* ---------- copy ---------- */
  var copyBtn = document.getElementById('copy');
  copyBtn.addEventListener('click', function () {
    var txt = document.getElementById('cmd').innerText;
    var done = function () {
      copyBtn.textContent = 'تم النسخ';
      setTimeout(function () { copyBtn.textContent = 'نسخ'; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(done, fallback);
    } else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = txt; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      document.body.removeChild(ta);
    }
  });

  /* ---------- debug: section offsets ---------- */
  if (qs.get('info') === '1') {
    var offs = {};
    ['top', 'beats', 'projects', 'stack', 'run'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) offs[id] = Math.round(el.getBoundingClientRect().top + window.scrollY);
    });
    offs.total = document.body.scrollHeight;
    document.title = JSON.stringify(offs);
  }

  /* ---------- screenshot helper ---------- */
  var y = qs.get('y');
  if (y) {
    [].forEach.call(document.querySelectorAll('.rv, .card'), function (el) { el.classList.add('in'); });
    document.documentElement.style.scrollBehavior = 'auto';
    setTimeout(function () { window.scrollTo(0, parseInt(y, 10)); onScroll(); }, 60);
  }
  if (STILL) {
    [].forEach.call(document.querySelectorAll('.rv, .card'), function (el) { el.classList.add('in'); });
  }
})();
