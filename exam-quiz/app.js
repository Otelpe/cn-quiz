(function () {
  'use strict';

  var BANKS = window.EXAM_BANKS || {};
  var SUBJECTS = ['java', 'java_final', 'dc', 'sz'];
  var KEY = 'exam_review_v2';
  var TNAME = { s: '单选', m: '多选', j: '判断', f: '填空', short: '简答', code: '代码填空' };
  var CIRCLED = ['①', '②', '③', '④', '⑤'];

  var ICON = {
    home: '<path d="M4 11l8-7 8 7"/><path d="M6 10v9h12v-9"/>',
    quiz: '<path d="M5 6h14"/><path d="M5 12h14"/><path d="M5 18h9"/>',
    wrong: '<circle cx="12" cy="12" r="8"/><path d="M9.5 9.5l5 5"/><path d="M14.5 9.5l-5 5"/>',
    fav: '<path d="M12 4l2.5 5 5.5.8-4 3.9.9 5.5L12 16.6 7.1 19.2l.9-5.5-4-3.9 5.5-.8z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>',
    seq: '<path d="M5 7h14"/><path d="M5 12h9"/><path d="M5 17h6"/>',
    shuffle: '<path d="M4 7h3l10 10h3"/><path d="M17 4l3 3-3 3"/><path d="M4 17h3l3-3"/><path d="M17 14l3 3-3 3"/>',
    todo: '<circle cx="12" cy="12" r="8"/><path d="M8.5 12.5l2.3 2.3 4.7-5"/>',
    recite: '<path d="M5 5h5a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H5z"/><path d="M19 5h-5a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h5z"/>',
    cram: '<path d="M13 2 5 14h6l-1 8 8-12h-6z"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    chevron: '<path d="M9 5l7 7-7 7"/>',
    close: '<path d="M6 6l12 12"/><path d="M18 6L6 18"/>',
    download: '<path d="M12 4v10"/><path d="M8 10l4 4 4-4"/><path d="M5 19h14"/>',
    upload: '<path d="M12 15V5"/><path d="M8 9l4-4 4 4"/><path d="M5 19h14"/>',
    reset: '<path d="M4 12a8 8 0 1 0 2.3-5.6"/><path d="M4 5v4h4"/>'
  };

  function icon(name) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICON[name] || '') + '</svg>';
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function $(id) { return document.getElementById(id); }

  function defSubj() { return { ans: {}, wrong: [], fav: [] }; }
  function defState() { return { v: 2, theme: '', subject: 'java_final', subjects: { java: defSubj(), java_final: defSubj(), dc: defSubj(), sz: defSubj() } }; }

  function cleanSubj(s, bank) {
    var out = defSubj();
    if (!s || typeof s !== 'object') return out;
    var valid = {};
    bank.questions.forEach(function (q) { valid[q.id] = 1; });
    if (s.ans && typeof s.ans === 'object') {
      Object.keys(s.ans).forEach(function (k) {
        var id = +k;
        var v = s.ans[k];
        if (valid[id] && v && (v.ok === 0 || v.ok === 1)) {
          out.ans[id] = { ok: v.ok, ts: v.ts || 0 };
        }
      });
    }
    ['wrong', 'fav'].forEach(function (field) {
      if (!Array.isArray(s[field])) return;
      s[field].forEach(function (id) {
        id = +id;
        if (valid[id] && out[field].indexOf(id) < 0) out[field].push(id);
      });
    });
    return out;
  }

  function load() {
    var s = defState();
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return s;
      var o = JSON.parse(raw);
      if (!o || typeof o !== 'object') return s;
      if (o.theme === 'light' || o.theme === 'dark') s.theme = o.theme;
      if (SUBJECTS.indexOf(o.subject) >= 0) s.subject = o.subject;
      if (o.subjects && typeof o.subjects === 'object') {
        SUBJECTS.forEach(function (id) {
          s.subjects[id] = cleanSubj(o.subjects[id], BANKS[id]);
        });
      }
    } catch (e) {}
    return s;
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  }

  var S = load();
  var QBY = {};
  SUBJECTS.forEach(function (sub) {
    QBY[sub] = {};
    BANKS[sub].questions.forEach(function (q) { QBY[sub][q.id] = q; });
  });

  var curView = 'home';
  var quiz = null;
  var searchQuery = '';
  var searchResults = [];

  function subj() { return S.subject; }
  function bank() { return BANKS[S.subject]; }
  function curState() { return S.subjects[S.subject]; }
  function qById(id) { return QBY[S.subject][id]; }
  function allIds(ch) {
    return bank().questions.filter(function (q) { return !ch || ch === 'all' || q.ch === ch; })
      .map(function (q) { return q.id; });
  }
  function chName(ch) {
    var list = bank().chapters;
    for (var i = 0; i < list.length; i++) if (list[i].id === ch) return list[i].name;
    return '';
  }

  function currentTheme() {
    if (S.theme === 'light' || S.theme === 'dark') return S.theme;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  function applyTheme() {
    var t = currentTheme();
    document.documentElement.dataset.theme = t;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'light' ? '#f5f3ee' : '#0e1117');
    var icon = $('themeIcon');
    if (icon) icon.innerHTML = t === 'dark'
      ? '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'
      : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
  }

  function applySubject() {
    document.documentElement.dataset.subject = S.subject;
    var btns = document.querySelectorAll('.segbtn');
    Array.prototype.forEach.call(btns, function (b) {
      var on = b.getAttribute('data-subject') === S.subject;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var b = bank();
    $('subjectSub').textContent = b.name;
    document.title = b.short + '刷题 · 期末刷题';
  }

  function buildSubjects() {
    $('subjects').innerHTML = SUBJECTS.map(function (id) {
      return '<button class="segbtn" type="button" role="tab" data-subject="' + id + '">' +
        '<span class="sdot"></span>' + esc(BANKS[id].short) + '</button>';
    }).join('');
  }

  function bottomNavHtml() {
    var nav = [
      ['home', '首页', ICON.home],
      ['quiz', '刷题', ICON.quiz],
      ['cram', '急救', ICON.cram],
      ['wrong', '错题', ICON.wrong],
      ['fav', '收藏', ICON.fav],
      ['search', '搜索', ICON.search]
    ];
    return nav.map(function (n) {
      return '<button type="button" data-nav="' + n[0] + '">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true">' + n[2] + '</svg>' +
        '<span>' + n[1] + '</span>' +
        (n[0] === 'wrong' ? '<span class="badge" id="wrongBadge"></span>' : '') +
        '</button>';
    }).join('');
  }

  function updateBadge() {
    var el = $('wrongBadge');
    if (!el) return;
    var n = curState().wrong.length;
    el.textContent = n > 99 ? '99+' : String(n);
    el.classList.toggle('on', n > 0);
  }

  function show(view) {
    curView = view;
    Array.prototype.forEach.call(document.querySelectorAll('.view'), function (v) {
      v.classList.toggle('on', v.id === 'v-' + view);
    });
    Array.prototype.forEach.call(document.querySelectorAll('#bbar button'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-nav') === view);
    });
    if (view === 'home') renderHome();
    else if (view === 'quiz') renderQuiz();
    else if (view === 'cram') renderCram();
    else if (view === 'wrong') renderWrong();
    else if (view === 'fav') renderFav();
    else if (view === 'search') renderSearch();
    updateBadge();
    window.scrollTo(0, 0);
  }

  function switchSubject(id) {
    if (SUBJECTS.indexOf(id) < 0 || id === S.subject) return;
    S.subject = id;
    save();
    quiz = null;
    searchQuery = '';
    searchResults = [];
    applySubject();
    show('home');
  }

  /* ---------------- helpers ---------------- */
  function stat(ids) {
    var st = curState();
    var done = 0, right = 0;
    ids.forEach(function (id) {
      var a = st.ans[id];
      if (a) { done++; if (a.ok) right++; }
    });
    return { total: ids.length, done: done, right: right, rate: done ? Math.round(right * 100 / done) : 0 };
  }

  function letter(i) { return String.fromCharCode(65 + i); }

  function answerText(q) {
    if (q.t === 's' || q.t === 'm') {
      return q.a.map(function (i) { return letter(i) + '. ' + q.o[i]; }).join('\n');
    }
    if (q.t === 'j') return q.a ? '正确' : '错误';
    if (q.t === 'code') {
      return q.a.map(function (x, i) { return CIRCLED[i] + ' ' + x; }).join('\n');
    }
    return q.a;
  }

  function answerInline(q) {
    return answerText(q).replace(/\n/g, '；');
  }

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  var toastTimer = 0;
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('on'); }, 1900);
  }

  function emptyCard(title, sub, btn) {
    return '<div class="card empty"><b>' + esc(title) + '</b><div>' + esc(sub || '') + '</div>' +
      (btn ? '<div class="btnrow">' + btn + '</div>' : '') + '</div>';
  }

  /* ---------------- home ---------------- */
  function modeButton(mode, label, ic, desc, primary) {
    return '<button type="button" class="btn mode-btn' + (primary ? ' primary' : '') + '" data-act="mode" data-mode="' + mode + '">' +
      '<span class="ico">' + icon(ic) + '</span>' +
      '<span>' + label + '</span>' +
      (desc ? '<span class="hint">' + desc + '</span>' : '') + '</button>';
  }

  function renderHome() {
    var b = bank();
    var ids = allIds();
    var s = stat(ids);
    var pct = s.total ? Math.round(s.done * 100 / s.total) : 0;
    var st = curState();
    var h = '';

    h += '<div class="card hero">';
    h += '<div class="hero-info"><div class="eyebrow">' + esc(b.short) + ' · 期末复习</div>' +
      '<h1>' + esc(b.tagline) + '</h1>' +
      '<p class="sub">共 ' + s.total + ' 题 · ' + b.chapters.length + ' 个知识模块 · 已做 ' + s.done + ' 题</p></div>';
    h += '<div class="ring" style="--p:' + pct + '"><div><b>' + pct + '%</b><small>总进度</small></div></div>';
    h += '</div>';

    h += '<div class="stats">' +
      '<div class="stat"><div class="k">总题数</div><div class="v">' + s.total + '</div></div>' +
      '<div class="stat"><div class="k">已做</div><div class="v">' + s.done + '<small>/ ' + s.total + '</small></div></div>' +
      '<div class="stat"><div class="k">正确率</div><div class="v">' + s.rate + '%</div></div>' +
      '<div class="stat"><div class="k">错题 · 收藏</div><div class="v">' + st.wrong.length + '<small>· ' + st.fav.length + '</small></div></div>' +
      '</div>';

    h += '<div class="sec-head"><h2>刷题模式</h2></div>';
    h += '<div class="modes">' +
      modeButton('seq', '顺序刷题', 'seq', '从第 1 题开始', true) +
      modeButton('random', '随机刷题', 'shuffle', '打乱顺序') +
      modeButton('wrong', '只刷错题', 'wrong', st.wrong.length + ' 题') +
      modeButton('todo', '只刷未做', 'todo', '') +
      modeButton('recite', '背题模式', 'recite', '直接看答案') +
      '</div>';

    h += '<div class="sec-head"><h2>考前急救</h2></div>';
    h += '<button type="button" class="card cram-entry" data-act="go-cram">' +
      '<span class="cram-entry-ico">' + icon('cram') + '</span>' +
      '<span class="cram-entry-txt"><b>急救速览</b><small>题目、答案与解析，考前快速通读</small></span>' +
      '<span class="cram-entry-go">开始</span></button>';

    h += '<div class="sec-head"><h2>知识模块</h2><span class="sp"></span><span class="cnt">' + b.chapters.length + ' 个</span></div>';
    h += '<div class="chapter-list">';
    b.chapters.forEach(function (c, i) {
      var cids = allIds(c.id);
      var cs = stat(cids);
      var cp = cs.total ? Math.round(cs.done * 100 / cs.total) : 0;
      h += '<div class="card chcard">' +
        '<div class="chhead"><span class="chno">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span>' +
        '<div class="chname">' + esc(c.name) + '</div></div>' +
        '<div class="chmeta"><span>' + cs.total + ' 题 · 已做 ' + cs.done + '</span><span>正确率 ' + cs.rate + '%</span></div>' +
        '<div class="bar"><i style="width:' + cp + '%"></i></div>' +
        '<div class="chacts">' +
        '<button type="button" class="btn sm primary" data-act="chapter" data-ch="' + c.id + '">刷本章</button>' +
        '<button type="button" class="btn sm" data-act="chapter-recite" data-ch="' + c.id + '">背本章</button>' +
        '<button type="button" class="btn sm ghost danger" data-act="chapter-reset" data-ch="' + c.id + '">重置</button>' +
        '</div></div>';
    });
    h += '</div>';
    $('v-home').innerHTML = h;
  }

  function resetChapter(ch) {
    var name = chName(ch);
    if (!window.confirm('确定重置「' + name + '」的答题记录和错题吗？收藏会保留。')) return;
    var st = curState();
    var ids = allIds(ch);
    ids.forEach(function (id) {
      delete st.ans[id];
      var wi = st.wrong.indexOf(id);
      if (wi >= 0) st.wrong.splice(wi, 1);
    });
    save();
    updateBadge();
    toast('已重置本章进度');
    renderHome();
  }

  /* ---------------- quiz ---------------- */
  function quizTitle(mode, ch) {
    if (mode === 'chapter') return chName(ch) + ' · 章节刷题';
    if (mode === 'recite' && ch && ch !== 'all') return chName(ch) + ' · 背题模式';
    var map = { seq: '顺序刷题', random: '随机刷题', wrong: '只刷错题', todo: '只刷未做', recite: '背题模式', fav: '刷收藏', single: '单题查看' };
    return map[mode] || '刷题';
  }

  function startQuiz(opts) {
    var mode = opts.mode;
    var ch = opts.ch || 'all';
    var st = curState();
    var ids;
    if (opts.ids) {
      ids = opts.ids.slice();
    } else {
      ids = allIds(ch);
      if (mode === 'wrong') ids = st.wrong.filter(function (id) { return QBY[S.subject][id] && (ch === 'all' || qById(id).ch === ch); });
      else if (mode === 'fav') ids = st.fav.slice();
      else if (mode === 'todo') ids = ids.filter(function (id) { return !st.ans[id]; });
      else if (mode === 'random') ids = shuffle(ids);
    }
    if (!ids.length) {
      if (mode === 'wrong') toast('错题本是空的');
      else if (mode === 'todo') toast('没有未做的题了');
      else if (mode === 'fav') toast('收藏夹是空的');
      else toast('没有符合条件的题目');
      return;
    }
    quiz = {
      subj: S.subject,
      mode: mode,
      ch: ch,
      ids: ids,
      pos: opts.pos || 0,
      title: opts.title || quizTitle(mode, ch),
      st: {}
    };
    show('quiz');
  }

  function qCur() {
    if (!quiz || !quiz.ids.length || quiz.subj !== S.subject) return null;
    return qById(quiz.ids[quiz.pos]);
  }

  function qstate(q) {
    var s = quiz.st[q.id];
    if (!s) {
      s = { sel: q.t === 'm' ? [] : null, revealed: false, done: false, ok: false };
      quiz.st[q.id] = s;
    }
    return s;
  }

  function isSelfType(q) {
    return q.t === 'f' || q.t === 'short' || q.t === 'code';
  }

  function codeHtml(q) {
    var h = '<pre class="codeblock">';
    q.code.forEach(function (line) {
      var safe = esc(line).replace(/[①②③④⑤]/g, function (m) {
        return '<span class="blank">' + m + '</span>';
      });
      h += '<span class="cl">' + (safe || ' ') + '</span>';
    });
    return h + '</pre>';
  }

  function optionsHtml(q, s, showAns) {
    var opts = q.t === 'j'
      ? [{ v: true, t: '正确' }, { v: false, t: '错误' }]
      : q.o.map(function (t, i) { return { v: i, t: t }; });
    var h = '<div class="opts">';
    opts.forEach(function (o, i) {
      var sel, right;
      if (q.t === 'm') {
        sel = s.sel.indexOf(i) >= 0;
        right = q.a.indexOf(i) >= 0;
      } else if (q.t === 'j') {
        sel = s.sel === o.v;
        right = q.a === o.v;
      } else {
        sel = s.sel === i;
        right = q.a.indexOf(i) >= 0;
      }
      var cls = 'opt';
      if (sel) cls += ' sel';
      if (showAns) {
        if (right) cls += ' right';
        else if (sel) cls += ' wrong';
        cls += ' lock';
      }
      h += '<button type="button" class="' + cls + '" data-act="opt" data-i="' + i + '">' +
        '<span class="key">' + (i + 1) + '</span><span class="otext">' + esc(o.t) + '</span></button>';
    });
    return h + '</div>';
  }

  function rateLabels(q, recite) {
    if (recite) return ['我记住了', '没记住'];
    if (q.t === 'short') return ['我记住了', '没记住'];
    return ['我答对了', '我答错了'];
  }

  function feedbackHtml(q, s, showAns, recite) {
    if (!showAns) return '';
    var cls = 'fb ';
    var res;
    if (!s.done) {
      cls += 'neutral';
      res = recite ? '背题模式 · 参考答案' : '请对照答案自评';
    } else if (q.t === 's' || q.t === 'm' || q.t === 'j') {
      cls += s.ok ? ' ok' : ' bad';
      res = recite ? (s.ok ? '自评：记住了' : '自评：没记住') : (s.ok ? '回答正确' : '回答错误');
    } else {
      cls += s.ok ? ' ok' : ' bad';
      res = s.ok ? '自评：已掌握' : '自评：需复习';
    }
    var h = '<div class="' + cls + '"><div class="res">' + res + '</div>';
    h += '<div class="lbl">' + (isSelfType(q) ? '参考答案' : '正确答案') + '</div>';
    h += '<div class="ansval' + (q.t === 'code' ? ' code' : '') + '">' + esc(answerText(q)) + '</div>';
    if (q.e) {
      h += '<div class="lbl">解析</div><div class="expval">' + esc(q.e) + '</div>';
    }
    if (!s.done) {
      var labels = rateLabels(q, recite);
      h += '<div class="rate-row">' +
        '<button type="button" class="rate-btn ok" data-act="rate" data-ok="1">' + labels[0] + '</button>' +
        '<button type="button" class="rate-btn bad" data-act="rate" data-ok="0">' + labels[1] + '</button>' +
        '</div>';
    }
    return h + '</div>';
  }

  function renderQuiz() {
    var box = $('v-quiz');
    if (!quiz || quiz.subj !== S.subject) {
      box.innerHTML = emptyCard('还没有开始刷题', '从首页选一个模式，或直接进入某个知识模块。',
        '<button type="button" class="btn primary" data-act="mode" data-mode="seq">顺序刷题</button>');
      return;
    }
    if (!quiz.ids.length) {
      box.innerHTML = emptyCard(quiz.title + '：没有符合条件的题', '换个模式或先完成一些题目。',
        '<button type="button" class="btn primary" data-act="go-home">回首页</button>');
      return;
    }
    var q = qCur();
    if (!q) {
      box.innerHTML = emptyCard('题目不存在', '请回到首页重新开始。',
        '<button type="button" class="btn primary" data-act="go-home">回首页</button>');
      return;
    }
    var s = qstate(q);
    var recite = quiz.mode === 'recite';
    var showAns = recite || s.revealed || s.done;
    var st = curState();
    var fav = st.fav.indexOf(q.id) >= 0;
    var last = st.ans[q.id];
    var total = quiz.ids.length;
    var pct = Math.round((quiz.pos + 1) * 100 / total);

    var h = '<div class="card quiz-card">';
    h += '<div class="qtop">' +
      '<span class="tag t">' + TNAME[q.t] + '</span>' +
      '<span class="tag">' + esc(chName(q.ch)) + '</span>' +
      '<span class="tag">第 ' + q.id + ' 题</span>' +
      (last && !showAns ? '<span class="tag ' + (last.ok ? 'ok' : 'bad') + '">上次' + (last.ok ? '答对' : '答错') + '</span>' : '') +
      (s.done && !showAns ? '<span class="tag ' + (s.ok ? 'ok' : 'bad') + '">' + (s.ok ? '已掌握' : '需复习') + '</span>' : '') +
      '<span class="qpos">' + (quiz.pos + 1) + ' / ' + total + '</span></div>';
    h += '<div class="qmode"><span class="qt">' + esc(quiz.title) + '</span>' +
      (q.k ? '<span class="qk" title="知识点">' + esc(q.k) + '</span>' : '') + '</div>';
    h += '<div class="bar" style="margin-bottom:15px"><i style="width:' + pct + '%"></i></div>';
    if (q.title) h += '<div class="qtitle">' + esc(q.title) + '</div>';
    h += '<div class="qtext">' + esc(q.q) + '</div>';

    if (q.t === 'code') h += codeHtml(q);
    if (q.t === 's' || q.t === 'm' || q.t === 'j') {
      h += optionsHtml(q, s, showAns);
    } else if (!showAns) {
      h += '<div class="hint-line">先在心里作答，再查看答案并自评。</div>';
    }

    h += feedbackHtml(q, s, showAns, recite);

    h += '<div class="qacts">' +
      '<button type="button" class="btn nav" data-act="prev"' + (quiz.pos === 0 ? ' disabled' : '') + '>上一题</button>' +
      '<button type="button" class="btn nav" data-act="next">下一题</button>';
    if (!recite && !s.done) {
      if (q.t === 's' || q.t === 'm' || q.t === 'j') {
        h += '<button type="button" class="btn primary" data-act="submit">提交</button>';
      } else if (!s.revealed) {
        h += '<button type="button" class="btn primary" data-act="reveal">查看答案</button>';
      }
    }
    h += '<span class="sp"></span>' +
      '<button type="button" class="btn ghost" data-act="fav">' + (fav ? '★ 已收藏' : '☆ 收藏') + '</button>' +
      '</div>';
    h += '<div class="kbdhint">键盘：1–4 选择 · Enter 提交 / 下一题 · ← → 翻题 · F 收藏</div>';
    h += '</div>';
    box.innerHTML = h;
  }

  function pick(i) {
    var q = qCur();
    if (!q || !quiz || quiz.mode === 'recite') return;
    if (q.t !== 's' && q.t !== 'm' && q.t !== 'j') return;
    var s = qstate(q);
    if (s.done) return;
    if (q.t === 's') {
      if (i < 0 || i >= q.o.length) return;
      s.sel = i;
    } else if (q.t === 'j') {
      if (i !== 0 && i !== 1) return;
      s.sel = (i === 0);
    } else {
      if (i < 0 || i >= q.o.length) return;
      var k = s.sel.indexOf(i);
      if (k >= 0) s.sel.splice(k, 1); else s.sel.push(i);
    }
    renderQuiz();
  }

  function judge(q, s) {
    if (q.t === 's') return s.sel === q.a[0];
    if (q.t === 'j') return s.sel === q.a;
    if (q.t === 'm') {
      if (s.sel.length !== q.a.length) return false;
      for (var i = 0; i < q.a.length; i++) if (s.sel.indexOf(q.a[i]) < 0) return false;
      return true;
    }
    return false;
  }

  function record(q, ok) {
    var st = curState();
    st.ans[q.id] = { ok: ok ? 1 : 0, ts: Date.now() };
    var wi = st.wrong.indexOf(q.id);
    if (!ok && wi < 0) st.wrong.push(q.id);
    if (ok && wi >= 0) st.wrong.splice(wi, 1);
    save();
    updateBadge();
  }

  function submit() {
    var q = qCur();
    if (!q || !quiz || quiz.mode === 'recite') return;
    if (q.t !== 's' && q.t !== 'm' && q.t !== 'j') return;
    var s = qstate(q);
    if (s.done) return;
    if (q.t === 's' || q.t === 'j') {
      if (s.sel === null) { toast('先选一个选项'); return; }
    } else if (q.t === 'm' && !s.sel.length) {
      toast('先选择选项'); return;
    }
    s.ok = judge(q, s);
    s.done = true;
    s.revealed = true;
    record(q, s.ok);
    renderQuiz();
  }

  function reveal() {
    var q = qCur();
    if (!q || !quiz) return;
    var s = qstate(q);
    if (s.revealed || s.done) return;
    s.revealed = true;
    renderQuiz();
  }

  function rate(ok) {
    var q = qCur();
    if (!q || !quiz) return;
    var s = qstate(q);
    if (s.done) return;
    if (!s.revealed && quiz.mode !== 'recite') return;
    s.revealed = true;
    s.done = true;
    s.ok = !!ok;
    record(q, s.ok);
    renderQuiz();
  }

  function move(d) {
    if (!quiz || !quiz.ids.length) return;
    var p = quiz.pos + d;
    if (p < 0) { toast('已经是第一题'); return; }
    if (p >= quiz.ids.length) { toast('已经是最后一题'); return; }
    quiz.pos = p;
    renderQuiz();
    window.scrollTo(0, 0);
  }

  function toggleFav() {
    var q = qCur();
    if (!q) return;
    var st = curState();
    var k = st.fav.indexOf(q.id);
    if (k >= 0) { st.fav.splice(k, 1); toast('已取消收藏'); }
    else { st.fav.push(q.id); toast('已加入收藏'); }
    save();
    renderQuiz();
  }

  function openQuestion(id) {
    var q = qById(id);
    if (!q) { toast('题目不存在'); return; }
    startQuiz({ mode: 'single', ids: [id], title: '单题查看' });
  }

  /* ---------------- wrong / fav / search ---------------- */
  function itemHtml(q, act, actLabel, highlightKw) {
    var preview = ((q.title ? q.title + ' · ' : '') + q.q).replace(/\s+/g, ' ').trim();
    var qHtml = highlightKw ? hl(preview, highlightKw) : esc(preview);
    var h = '<div class="card item">' +
      '<div class="hd"><span class="tag t">' + TNAME[q.t] + '</span><span class="tag">' + esc(chName(q.ch)) + '</span>' +
      '<span class="tag">第 ' + q.id + ' 题</span></div>' +
      '<div class="q clamp">' + qHtml + '</div>' +
      '<details><summary>查看答案与解析</summary>' +
      '<div class="a">答案：' + esc(answerText(q)) + '</div>' +
      (q.e ? '<div class="exp">解析：' + esc(q.e) + '</div>' : '') +
      '</details>' +
      '<div class="acts"><button type="button" class="btn sm" data-act="open-q" data-id="' + q.id + '">查看题目</button>' +
      (act ? '<button type="button" class="btn sm danger" data-act="' + act + '" data-id="' + q.id + '">' + actLabel + '</button>' : '') +
      '</div></div>';
    return h;
  }

  function hl(text, kw) {
    if (!kw) return esc(text);
    var low = text.toLowerCase(), k = kw.toLowerCase();
    var i = low.indexOf(k);
    if (i < 0) return esc(text);
    return esc(text.slice(0, i)) + '<span class="hl">' + esc(text.slice(i, i + kw.length)) + '</span>' +
      esc(text.slice(i + kw.length));
  }

  function renderWrong() {
    var box = $('v-wrong');
    var st = curState();
    if (!st.wrong.length) {
      box.innerHTML = emptyCard('错题本是空的', '答错或自评“没记住”的题会自动收进这里，之后答对会自动移出。',
        '<button type="button" class="btn primary" data-act="go-home">回首页</button>');
      return;
    }
    var h = '<div class="rowhead"><h3>错题本</h3><span class="tag">' + st.wrong.length + ' 题</span><span class="sp"></span>' +
      '<button type="button" class="btn sm primary" data-act="wrong-quiz">刷错题</button>' +
      '<button type="button" class="btn sm danger" data-act="wrong-clear">清空</button></div>';
    bank().chapters.forEach(function (c) {
      var ids = st.wrong.filter(function (id) { return qById(id) && qById(id).ch === c.id; });
      if (!ids.length) return;
      h += '<div class="sec-head"><h2>' + esc(c.name) + '</h2><span class="sp"></span><span class="cnt">' + ids.length + ' 题</span></div>';
      ids.forEach(function (id) { h += itemHtml(qById(id), 'wrong-remove', '移出'); });
    });
    box.innerHTML = h;
  }

  function renderFav() {
    var box = $('v-fav');
    var st = curState();
    if (!st.fav.length) {
      box.innerHTML = emptyCard('收藏夹是空的', '刷题时点“☆ 收藏”，考前可以集中复习。',
        '<button type="button" class="btn primary" data-act="go-home">回首页</button>');
      return;
    }
    var h = '<div class="rowhead"><h3>收藏夹</h3><span class="tag">' + st.fav.length + ' 题</span><span class="sp"></span>' +
      '<button type="button" class="btn sm primary" data-act="fav-quiz">刷收藏</button></div>';
    st.fav.forEach(function (id) {
      var q = qById(id);
      if (q) h += itemHtml(q, 'fav-remove', '取消收藏');
    });
    box.innerHTML = h;
  }

  function searchHay(q) {
    return [q.title || '', q.q, (q.o || []).join(' '), q.k || '', answerText(q), q.e || '', (q.code || []).join(' ')].join('\n').toLowerCase();
  }

  function renderSearch() {
    var box = $('v-search');
    box.innerHTML = '<div class="sec-head"><h2>搜索题目</h2><span class="sp"></span><span class="cnt">' + esc(bank().short) + '</span></div>' +
      '<div class="search-box"><input id="searchInput" class="search-input" type="search" placeholder="搜索题干、选项、答案或解析" value="' + esc(searchQuery) + '">' +
      '<button type="button" class="btn primary" data-act="search-go">搜索</button></div>' +
      '<div id="searchOut"></div>';
    var inp = $('searchInput');
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); runSearch(); }
    });
    if (searchQuery) runSearch(); else renderSearchOut();
  }

  function runSearch() {
    var inp = $('searchInput');
    if (!inp) return;
    searchQuery = inp.value.trim();
    if (!searchQuery) { searchResults = []; renderSearchOut(); return; }
    var kw = searchQuery.toLowerCase();
    searchResults = bank().questions.filter(function (q) { return searchHay(q).indexOf(kw) >= 0; });
    renderSearchOut();
  }

  function renderSearchOut() {
    var out = $('searchOut');
    if (!out) return;
    if (!searchQuery) {
      out.innerHTML = '<div class="card empty"><b>输入关键词查找题目</b><div>可搜索题干、选项、知识点、答案和解析。</div></div>';
      return;
    }
    if (!searchResults.length) {
      out.innerHTML = '<div class="card empty"><b>没有找到相关题目</b><div>换个关键词试试，例如“Kafka”“HDFS”“提示词”。</div></div>';
      return;
    }
    var shown = searchResults.slice(0, 60);
    var h = '<div class="search-info">找到 ' + searchResults.length + ' 题' + (searchResults.length > shown.length ? '，显示前 ' + shown.length + ' 题' : '') + '</div>';
    shown.forEach(function (q) { h += itemHtml(q, '', '', searchQuery); });
    out.innerHTML = h;
  }

  function removeFrom(field, id) {
    var st = curState();
    var k = st[field].indexOf(id);
    if (k >= 0) { st[field].splice(k, 1); save(); updateBadge(); }
  }

  /* ---------------- cram ---------------- */
  function renderCram() {
    var box = $('v-cram');
    var b = bank();
    var h = '<div class="rowhead"><h3>急救速览</h3><span class="tag">' + b.questions.length + ' 题</span></div>' +
      '<p class="cram-intro">题目、正确答案和解析放在一起，按知识模块连续排列，适合考前快速过一遍。</p>';
    b.chapters.forEach(function (c) {
      var qs = b.questions.filter(function (q) { return q.ch === c.id; });
      if (!qs.length) return;
      h += '<div class="sec-head"><h2>' + esc(c.name) + '</h2><span class="sp"></span><span class="cnt">' + qs.length + ' 题</span></div>';
      qs.forEach(function (q) {
        h += '<article class="card cram-card">' +
          '<div class="cram-top"><span class="cram-id">#' + q.id + '</span>' +
          '<span class="tag t">' + TNAME[q.t] + '</span></div>' +
          (q.title ? '<div class="qtitle">' + esc(q.title) + '</div>' : '') +
          '<div class="cram-q">' + esc(q.q) + '</div>' +
          (q.t === 'code' ? codeHtml(q) : '') +
          '<div class="cram-a"><span class="cram-lbl">正确答案</span><div class="cram-val">' + esc(answerText(q)) + '</div></div>' +
          (q.e ? '<div class="cram-e"><span class="cram-lbl">解析</span><div>' + esc(q.e) + '</div></div>' : '') +
          '</article>';
      });
    });
    box.innerHTML = h;
  }

  /* ---------------- backup ---------------- */
  function openBackup() {
    $('modal').innerHTML =
      '<div class="modal-head"><h3>备份与恢复</h3><span style="flex:1"></span>' +
      '<button type="button" class="iconbtn" data-act="modal-close" aria-label="关闭">' + icon('close') + '</button></div>' +
      '<p>进度保存在当前浏览器中。更换设备或清理浏览器数据前，建议先导出备份。备份包含各科进度、错题与收藏。</p>' +
      '<div class="btns">' +
      '<button type="button" class="btn primary wide" data-act="export">' + icon('download') + '导出进度 JSON</button>' +
      '<button type="button" class="btn wide" data-act="import">' + icon('upload') + '导入进度 JSON</button>' +
      '<button type="button" class="btn ghost danger wide" data-act="reset-all">' + icon('reset') + '重置全部进度</button>' +
      '</div>';
    $('mask').classList.add('on');
  }

  function closeModal() { $('mask').classList.remove('on'); }

  function exportState() {
    var payload = { app: 'exam-review', v: 2, exported: new Date().toISOString(), state: S };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    var d = new Date();
    function p(n) { return (n < 10 ? '0' : '') + n; }
    a.href = url;
    a.download = 'exam-review-backup-' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()) + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    closeModal();
    toast('已导出备份');
  }

  function onImportFile(e) {
    var file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var o = JSON.parse(reader.result);
        if (!o || o.app !== 'exam-review' || !o.state || typeof o.state !== 'object') throw new Error('bad');
        var ns = defState();
        var st = o.state;
        ns.theme = (st.theme === 'light' || st.theme === 'dark') ? st.theme : S.theme;
        ns.subject = SUBJECTS.indexOf(st.subject) >= 0 ? st.subject : S.subject;
        if (!st.subjects || typeof st.subjects !== 'object') throw new Error('bad');
        SUBJECTS.forEach(function (id) { ns.subjects[id] = cleanSubj(st.subjects[id], BANKS[id]); });
        S = ns;
        save();
        quiz = null;
        searchQuery = '';
        searchResults = [];
        applyTheme();
        applySubject();
        closeModal();
        show('home');
        toast('导入成功');
      } catch (err) {
        toast('导入失败：文件格式不正确');
      }
    };
    reader.readAsText(file);
  }

  function resetAll() {
    if (!window.confirm('确定清除全部进度、错题和收藏吗？此操作不可撤销。')) return;
    var theme = currentTheme();
    S = defState();
    S.theme = theme;
    save();
    quiz = null;
    searchQuery = '';
    searchResults = [];
    applyTheme();
    applySubject();
    closeModal();
    show('home');
    toast('已重置全部进度');
  }

  /* ---------------- events ---------------- */
  document.addEventListener('click', function (e) {
    var subBtn = e.target.closest('.segbtn');
    if (subBtn) { switchSubject(subBtn.getAttribute('data-subject')); return; }
    var navBtn = e.target.closest('[data-nav]');
    if (navBtn) { show(navBtn.getAttribute('data-nav')); return; }
    var t = e.target.closest('[data-act]');
    if (!t) return;
    var act = t.getAttribute('data-act');
    if (act === 'mode') startQuiz({ mode: t.getAttribute('data-mode') });
    else if (act === 'chapter') startQuiz({ mode: 'chapter', ch: t.getAttribute('data-ch') });
    else if (act === 'chapter-recite') startQuiz({ mode: 'recite', ch: t.getAttribute('data-ch') });
    else if (act === 'chapter-reset') resetChapter(t.getAttribute('data-ch'));
    else if (act === 'opt') pick(+t.getAttribute('data-i'));
    else if (act === 'submit') submit();
    else if (act === 'reveal') reveal();
    else if (act === 'rate') rate(t.getAttribute('data-ok') === '1');
    else if (act === 'prev') move(-1);
    else if (act === 'next') move(1);
    else if (act === 'fav') toggleFav();
    else if (act === 'go-home') show('home');
    else if (act === 'go-cram') show('cram');
    else if (act === 'open-q') openQuestion(+t.getAttribute('data-id'));
    else if (act === 'wrong-remove') { removeFrom('wrong', +t.getAttribute('data-id')); renderWrong(); toast('已移出错题本'); }
    else if (act === 'fav-remove') { removeFrom('fav', +t.getAttribute('data-id')); renderFav(); toast('已取消收藏'); }
    else if (act === 'wrong-quiz') startQuiz({ mode: 'wrong' });
    else if (act === 'fav-quiz') startQuiz({ mode: 'fav', ids: curState().fav.slice(), title: '刷收藏' });
    else if (act === 'wrong-clear') {
      if (window.confirm('确定清空错题本吗？')) {
        curState().wrong = [];
        save();
        updateBadge();
        renderWrong();
        toast('错题本已清空');
      }
    }
    else if (act === 'search-go') runSearch();
    else if (act === 'export') exportState();
    else if (act === 'import') $('impfile').click();
    else if (act === 'reset-all') resetAll();
    else if (act === 'modal-close') closeModal();
  });

  $('mask').addEventListener('click', function (e) {
    if (e.target === $('mask')) closeModal();
  });
  $('btnBackup').addEventListener('click', openBackup);
  $('btnTheme').addEventListener('click', function () {
    S.theme = currentTheme() === 'dark' ? 'light' : 'dark';
    save();
    applyTheme();
  });
  $('impfile').addEventListener('change', onImportFile);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if ($('mask').classList.contains('on')) { closeModal(); return; }
    }
    var ae = document.activeElement;
    if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.tagName === 'SELECT')) return;
    if ($('mask').classList.contains('on')) return;
    if (curView !== 'quiz' || !quiz) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); return; }
    if (e.key === 'ArrowRight') { e.preventDefault(); move(1); return; }
    if (e.key === 'f' || e.key === 'F') { e.preventDefault(); toggleFav(); return; }
    var q = qCur();
    if (!q) return;
    if (/^[1-9]$/.test(e.key)) {
      if (q.t === 's' || q.t === 'm' || q.t === 'j') pick(+e.key - 1);
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      var s = qstate(q);
      if (quiz.mode === 'recite') { if (s.done) move(1); return; }
      if (s.done) { move(1); return; }
      if (q.t === 's' || q.t === 'm' || q.t === 'j') submit();
      else if (!s.revealed) reveal();
    }
  });

  window.addEventListener('storage', function (e) {
    if (e.key !== KEY) return;
    S = load();
    applyTheme();
    applySubject();
    if (curView !== 'quiz') show(curView);
  });

  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    if (!/^https?:$/.test(location.protocol)) return;
    var reg = function () {
      navigator.serviceWorker.register('sw.js?v=8').catch(function () {});
    };
    if (document.readyState === 'complete') reg();
    else window.addEventListener('load', reg);
  }

  /* ---------------- init ---------------- */
  buildSubjects();
  $('bbar').innerHTML = bottomNavHtml();
  applyTheme();
  applySubject();
  show('home');
  registerSW();
})();
