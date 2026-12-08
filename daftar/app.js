(function () {
  'use strict';

  var DATA_URL = 'data.json';
  var STALE_HOURS = 12;

  var main = document.getElementById('main');
  var tabsEl = document.getElementById('tabs');
  var dataTimeEl = document.getElementById('data-time');
  var readTimeEl = document.getElementById('read-time');
  var staleEl = document.getElementById('stale');
  var liveEl = document.getElementById('live');
  var refreshBtn = document.getElementById('refresh');

  var DATA = null;
  var LIVE = { status: 'idle', got: 0, total: 0, at: null };

  var timeFmt = new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
    day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit'
  });
  var shortFmt = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { day: 'numeric', month: 'short' });

  var STATUS = {
    open: { label: 'شغال', cls: 's-open' },
    waiting: { label: 'مستني', cls: 's-waiting' },
    done: { label: 'خلص', cls: 's-done' },
    paused: { label: 'واقف', cls: 's-paused' }
  };

  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Arabic runs RTL; a Latin token inside it must be isolated or the bidi
  // algorithm re-orders its letters (data.json renders as data . j son).
  function bdi(text) {
    return escHtml(text).replace(/[A-Za-z][A-Za-z0-9@._:+\/#-]*(?: [A-Za-z][A-Za-z0-9@._:+\/#-]*)*/g, function (m) {
      return '<bdi dir="ltr">' + m + '</bdi>';
    });
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.innerHTML = bdi(text);
    return n;
  }

  function parseDate(s) {
    if (!s) return null;
    var d = new Date(s);
    return isNaN(d.getTime()) ? null : d;
  }

  function fmtFull(s) {
    var d = parseDate(s);
    return d ? timeFmt.format(d) : 'وقت غير معروف';
  }

  function fmtRel(s) {
    var d = parseDate(s);
    if (!d) return '';
    var mins = Math.round((Date.now() - d.getTime()) / 60000);
    if (mins < 1) return 'دلوقتي';
    if (mins < 60) return 'من ' + mins + ' دقيقة';
    var hrs = Math.round(mins / 60);
    if (hrs < 24) return 'من ' + hrs + ' ساعة';
    var days = Math.round(hrs / 24);
    if (days < 14) return 'من ' + days + ' يوم';
    return 'من ' + shortFmt.format(d);
  }

  function metaLine(obj) {
    var meta = el('div', 'meta');
    if (obj.as_of) {
      var t = el('span');
      t.appendChild(el('b', null, 'الوقت: '));
      t.appendChild(el('span', null, fmtFull(obj.as_of) + ' (' + fmtRel(obj.as_of) + ')'));
      meta.appendChild(t);
    }
    if (obj.source) {
      var s = el('span');
      s.appendChild(el('b', null, 'المصدر: '));
      if (obj.url) {
        var a = el('a', 'src', obj.source);
        a.href = obj.url; a.target = '_blank'; a.rel = 'noopener';
        s.appendChild(a);
      } else {
        s.appendChild(el('span', null, obj.source));
      }
      meta.appendChild(s);
    }
    return meta;
  }

  function statusChip(status) {
    var s = STATUS[status] || STATUS.open;
    return el('span', 'badge ' + s.cls, s.label);
  }

  function itemCard(item, compact) {
    var card = el('article', 'card' + (compact ? ' compact' : ''));
    var head = el('div', 'card-head');
    head.appendChild(el('h3', null, item.title));
    head.appendChild(statusChip(item.status));
    card.appendChild(head);
    if (item.detail) card.appendChild(el('p', 'detail', item.detail));
    if (item.next) {
      var nx = el('p', 'next');
      nx.appendChild(el('b', null, 'الجاي: '));
      nx.appendChild(el('span', null, item.next));
      card.appendChild(nx);
    }
    card.appendChild(metaLine(item));
    return card;
  }

  function projectById(id) {
    var list = DATA.projects || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return { id: id, title: id };
  }

  function itemsOf(id) {
    return (DATA.items || []).filter(function (i) { return i.project === id; });
  }

  function counts(id) {
    var c = { open: 0, waiting: 0, done: 0, paused: 0 };
    itemsOf(id).forEach(function (i) { if (c[i.status] != null) c[i.status]++; });
    return c;
  }

  function countLine(id) {
    var c = counts(id);
    var rows = itemsOf(id).length;
    var bits = [];
    if (c.open) bits.push(c.open + ' شغال');
    if (c.waiting) bits.push(c.waiting + ' مستني');
    if (c.paused) bits.push(c.paused + ' واقف');
    if (c.done) bits.push(c.done + ' خلص');
    bits.push(rows + ' بند');
    return bits.join(' · ');
  }

  function sectionCount(id) {
    if (id === 'wip') return (DATA.items || []).filter(function (i) { return i.status === 'open'; }).length;
    if (id === 'paused') return (DATA.items || []).filter(function (i) { return i.status === 'paused'; }).length;
    if (id === 'waiting') return (DATA.items || []).filter(function (i) { return i.status === 'waiting'; }).length;
    if (id === 'projects') return (DATA.projects || []).length;
    if (id === 'decisions') return (DATA.decisions || []).length;
    if (id === 'numbers') return (DATA.numbers || []).length;
    if (id === 'links') return (DATA.links || []).length;
    return 0;
  }

  function renderTabs() {
    tabsEl.textContent = '';
    (DATA.sections || []).forEach(function (s) {
      var b = el('button', 'tab');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.dataset.id = s.id;
      b.appendChild(document.createTextNode(s.title));
      var c = sectionCount(s.id);
      if (c) b.appendChild(el('span', 'n', String(c)));
      b.addEventListener('click', function () { location.hash = s.id; });
      tabsEl.appendChild(b);
    });
  }

  function activeId() {
    var id = (location.hash || '').replace('#', '');
    var ok = (DATA.sections || []).some(function (s) { return s.id === id; });
    return ok ? id : (DATA.sections && DATA.sections[0] ? DATA.sections[0].id : '');
  }

  function groupHeading(project) {
    var h = el('div', 'group');
    h.appendChild(el('span', 'group-t', project.title));
    var c = countLine(project.id);
    if (c) h.appendChild(el('span', 'group-c', c));
    return h;
  }

  function renderStatusList(statuses) {
    var shown = 0;
    (DATA.projects || []).forEach(function (p) {
      var list = itemsOf(p.id).filter(function (i) { return statuses.indexOf(i.status) !== -1; });
      if (!list.length) return;
      main.appendChild(groupHeading(p));
      list.forEach(function (item) { main.appendChild(itemCard(item, true)); shown++; });
    });
    return shown;
  }

  function renderProjects() {
    var shown = 0;
    (DATA.projects || []).forEach(function (p) {
      var list = itemsOf(p.id);
      var d = document.createElement('details');
      d.className = 'proj';
      var sum = document.createElement('summary');
      var top = el('div', 'proj-top');
      top.appendChild(el('div', 'proj-t', p.title));
      top.appendChild(el('div', 'proj-c', countLine(p.id) || 'مفيش بنود'));
      sum.appendChild(top);
      if (p.note) sum.appendChild(el('div', 'proj-n', p.note));
      d.appendChild(sum);

      var body = el('div', 'proj-body');
      if (p.url) {
        var a = el('a', 'proj-link', p.url);
        a.href = p.url; a.target = '_blank'; a.rel = 'noopener';
        body.appendChild(a);
      }
      if (!list.length) body.appendChild(el('p', 'empty', 'مفيش بنود هنا.'));
      list.forEach(function (item) { body.appendChild(itemCard(item, true)); });
      body.appendChild(metaLine(p));
      d.appendChild(body);
      main.appendChild(d);
      shown++;
    });
    return shown;
  }

  function renderSection() {
    var id = activeId();
    Array.prototype.forEach.call(tabsEl.children, function (b) {
      b.setAttribute('aria-selected', b.dataset.id === id ? 'true' : 'false');
    });

    main.textContent = '';
    var shown = 0;

    if (id === 'wip') shown = renderStatusList(['open']);
    else if (id === 'waiting') shown = renderStatusList(['waiting']);
    else if (id === 'paused') shown = renderStatusList(['paused']);
    else if (id === 'projects') shown = renderProjects();
    else if (id === 'decisions') {
      (DATA.decisions || []).forEach(function (d) {
        var card = el('article', 'card');
        card.appendChild(el('h3', null, d.title));
        if (d.detail) card.appendChild(el('p', 'detail', d.detail));
        card.appendChild(metaLine(d));
        main.appendChild(card); shown++;
      });
    } else if (id === 'numbers') {
      var nums = DATA.numbers || [];
      if (nums.length) {
        var grid = el('div', 'nums');
        nums.forEach(function (n) {
          var card = el('article', 'num');
          if (n.live) {
            var lh = el('div', 'num-live');
            lh.appendChild(el('span', 'badge live', 'حيّ الآن'));
            card.appendChild(lh);
          }
          card.appendChild(el('div', 'v', n.value));
          if (n.unit) card.appendChild(el('div', 'u', n.unit));
          card.appendChild(el('div', 'l', n.label));
          card.appendChild(metaLine(n));
          grid.appendChild(card); shown++;
        });
        main.appendChild(grid);
      }
    } else if (id === 'links') {
      (DATA.links || []).forEach(function (l) {
        var a = el('a', 'link');
        a.href = l.url; a.target = '_blank'; a.rel = 'noopener';
        a.appendChild(el('div', 't', l.label));
        a.appendChild(el('div', 'u', l.url));
        if (l.note) a.appendChild(el('div', 'note', l.note));
        main.appendChild(a); shown++;
      });
    }

    if (!shown) main.appendChild(el('p', 'empty', 'مفيش حاجة هنا دلوقتي.'));
  }

  var GH_RE = /^v(\d+)\b/i;

  function githubNumber(repo) {
    var url = 'https://api.github.com/repos/' + repo + '/commits?per_page=20';
    return fetch(url, { cache: 'no-store', headers: { 'Accept': 'application/vnd.github+json' } })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (list) {
        if (!Array.isArray(list)) throw new Error('رد غير متوقع');
        for (var i = 0; i < list.length; i++) {
          var c = list[i].commit || {};
          var first = String(c.message || '').split('\n')[0].trim();
          var m = first.match(GH_RE);
          if (m) {
            var who = c.committer || c.author || {};
            return { value: m[1], as_of: who.date || null, url: list[i].html_url || null };
          }
        }
        throw new Error('مفيش كوميت vNNN');
      });
  }

  function ensureLiveStyles() {
    if (document.getElementById('live-style')) return;
    var st = document.createElement('style');
    st.id = 'live-style';
    st.textContent =
      '.live{margin:10px 0 0;padding:9px 12px;border:1px solid rgba(128,128,128,.32);border-radius:8px;font-size:11.5px;line-height:1.6}' +
      '.num-live{margin-bottom:6px}';
    document.head.appendChild(st);
  }

  function renderLive() {
    if (!liveEl) return;
    ensureLiveStyles();
    var total = LIVE.total;
    if (LIVE.status === 'idle' || !total) { liveEl.hidden = true; return; }
    liveEl.hidden = false;
    if (LIVE.status === 'pending') {
      liveEl.className = 'live';
      liveEl.innerHTML = bdi('بقرا نسخ البيلد الحية من api.github.com…');
      return;
    }
    if (LIVE.status === 'ok') {
      liveEl.className = 'live live-ok';
      liveEl.innerHTML = bdi('الحي دلوقتي: ' + LIVE.got + ' أرقام اتقروا من api.github.com الساعة ' +
        fmtFull(LIVE.at) + '. الباقي (المشاريع والبنود وباقي الأرقام) من الملف الملتزم، آخر تحديث ' +
        fmtFull(DATA.updated_at) + '.');
      return;
    }
    if (LIVE.status === 'partial') {
      liveEl.className = 'live live-warn';
      liveEl.innerHTML = bdi('الحي دلوقتي: ' + LIVE.got + ' من ' + total +
        ' أرقام اتقروا من api.github.com الساعة ' + fmtFull(LIVE.at) +
        '. الباقي — ومنهم رقم البيلد اللي مقراش — من الملف الملتزم، آخر تحديث ' + fmtFull(DATA.updated_at) + '.');
      return;
    }
    liveEl.className = 'live live-warn';
    liveEl.innerHTML = bdi('الأرقام الحية مش راضية تتقرا من api.github.com (rate limit أو النت). ' +
      'كل الأرقام دي من الملف الملتزم، آخر تحديث ' + fmtFull(DATA.updated_at) + ' — مش من اللحظة دي.');
  }

  function refreshLive() {
    var targets = (DATA.numbers || []).filter(function (n) { return n.repo; });
    LIVE.total = targets.length;
    if (!targets.length) { LIVE.status = 'idle'; renderLive(); return; }
    LIVE.status = 'pending';
    renderLive();
    Promise.all(targets.map(function (n) {
      return githubNumber(n.repo).then(function (r) {
        n.value = r.value;
        n.as_of = r.as_of;
        if (r.url) n.url = r.url;
        n.live = true;
        return true;
      }).catch(function () { n.live = false; return false; });
    })).then(function (res) {
      LIVE.got = res.filter(Boolean).length;
      LIVE.at = new Date().toISOString();
      LIVE.status = LIVE.got === LIVE.total ? 'ok' : (LIVE.got ? 'partial' : 'fail');
      renderLive();
      if ((location.hash || '').replace('#', '') === 'numbers') renderSection();
    });
  }

  function renderStamp() {
    dataTimeEl.textContent = fmtFull(DATA.updated_at) + ' (' + fmtRel(DATA.updated_at) + ')';
    readTimeEl.textContent = fmtFull(new Date().toISOString());
    var d = parseDate(DATA.updated_at);
    if (d) {
      var hours = (Date.now() - d.getTime()) / 3600000;
      if (hours > STALE_HOURS) {
        staleEl.textContent = 'الملف بقاله ' + Math.round(hours) + ' ساعة من غير تحديث. البنود اللي فيه ممكن تكون قديمة.';
        staleEl.hidden = false;
      } else {
        staleEl.hidden = true;
      }
    }
  }

  function showError(msg) {
    main.textContent = '';
    var box = el('div', 'err');
    box.appendChild(el('h2', null, 'الملف مش راضي يتقرا'));
    box.appendChild(el('p', null, 'الصفحة بتحاول تقرا data.json ومش لاقياه أو مش قادرة توصله.'));
    box.appendChild(el('code', null, msg));
    var b = el('button', 'retry', 'جرب تاني');
    b.type = 'button';
    b.addEventListener('click', function () { boot(); });
    box.appendChild(b);
    main.appendChild(box);
    dataTimeEl.textContent = '—';
    staleEl.hidden = true;
  }

  function load() {
    return fetch(DATA_URL + '?t=' + Date.now(), { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status + ' — ' + DATA_URL);
      return r.json();
    });
  }

  function boot() {
    refreshBtn.disabled = true;
    load().then(function (json) {
      DATA = json;
      renderTabs();
      renderStamp();
      renderSection();
      refreshLive();
      refreshBtn.disabled = false;
    }).catch(function (e) {
      showError(e && e.message ? e.message : String(e));
      refreshBtn.disabled = false;
    });
  }

  refreshBtn.addEventListener('click', boot);
  window.addEventListener('hashchange', function () { if (DATA) renderSection(); });

  boot();
})();
