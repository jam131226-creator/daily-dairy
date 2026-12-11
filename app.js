var THEME = null;
try { THEME = localStorage.getItem('wt-theme'); } catch (e) {}
function applyTheme() {
  if (THEME) document.documentElement.setAttribute('data-theme', THEME);
  else document.documentElement.removeAttribute('data-theme');
}
function curDark() {
  return THEME ? THEME === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
}
function toggleTheme() {
  THEME = curDark() ? 'light' : 'dark';
  try { localStorage.setItem('wt-theme', THEME); } catch (e) {}
  applyTheme();
  render();
}
applyTheme();

var CATS = [
  { name: '1۔ میلز', items: ['اجارہ، تبادلہ، ریکارڈ کاپی، بحالی میلز', 'ویکنسی ٹرانسفر میلز', 'افتاء رہنمائی میلز'] },
  { name: '2۔ فالو اپ یاد دہانی', items: ['یاد دہانی: اجارہ، تبادلہ، ریکارڈ کاپی، ریکارڈ بحالی میلز', 'یاد دہانی: پی میلز', 'یاد دہانی: افتاء رہنمائی', 'یاد دہانی: واٹس ایپ'] },
  { name: '3۔ ذمہ داران واٹس ایپ / کالز', items: ['جنرل واٹس ایپ: اجارہ، تبادلہ، ریکارڈ کاپی، ریکارڈ بحالی، ویکنسی ٹرانسفر', 'ویکنسی ٹرانسفر واٹس ایپ', 'پی میلز سے متعلق واٹس ایپ', 'افتاء رہنمائی سے متعلق واٹس ایپ', 'واٹس ایپ گروپ کال', 'واٹس ایپ کال', 'نمبر کال'] },
  { name: '4۔ پی میلز ریجن تصدیقات', items: ['تصاویر', 'اسناد', 'ریجن تصدیقات جائزہ', 'ہیڈ آفس تصدیقات جائزہ'] },
  { name: '5۔ شعبہ کارکردگی', items: ['شعبہ کارکردگی جائزہ فالو اپ'] },
  { name: '6۔ سافٹ ویئر', items: ['سافٹ ویئر جائزہ فالو اپ'] },
  { name: '7۔ میٹنگز و مشورے', items: ['میٹنگز و مشورے'] },
  { name: '8۔ تاریخ کے مطابق کام', items: ['یکم تا 5: سیلری تیاری', 'یکم تا 5: غیر تیار شدہ سیلری', 'یکم تا 5: سیلری ریکوسٹیں', 'یکم تا 5: حاضری و سیلری سے متعلقہ پی میلز', 'یکم تا 5: شعبہ کارکردگی', 'یکم تا 5: معذرت / چھوڑ جانے والوں کے سبب شوکاز نوٹس سے متعلقہ پی میلز', '6 تا 16: کاموں کی تفصیل / نوعیت', 'ماہانہ میٹنگز و مشورے'] }
];

var PROVS = [
  { name: 'پنجاب', divs: ['ملتان', 'بہاولپور', 'ڈیرہ غازی خان', 'لاہور', 'فیصل آباد', 'گوجرانوالہ', 'گجرات', 'راولپنڈی', 'ساہیوال', 'سرگودھا', 'شیخوپورہ'] },
  { name: 'سندھ', divs: ['کراچی', 'حیدرآباد', 'سکھر', 'لاڑکانہ', 'میرپورخاص', 'شہید بینظیر آباد'] },
  { name: 'خیبر پختونخوا', divs: ['پشاور', 'مردان', 'مالاکنڈ', 'ہزارہ', 'کوہاٹ', 'بنوں', 'ڈیرہ اسماعیل خان'] },
  { name: 'بلوچستان', divs: ['کوئٹہ', 'قلات', 'ژوب', 'نصیر آباد', 'سبی', 'مکران', 'رخشان', 'لورالائی'] },
  { name: 'گلگت بلتستان', divs: ['گلگت', 'بلتستان', 'دیامر'] },
  { name: 'آزاد کشمیر', divs: ['مظفرآباد', 'میرپور', 'پونچھ'] },
  { name: 'اسلام آباد', divs: ['وفاقی دارالحکومت'] },
  { name: 'لاہور', divs: ['لاہور'] },
  { name: 'کراچی', divs: [] }
];

var DEF = { cats: CATS, provs: PROVS, platforms: ['واٹس ایپ', 'جی میل', 'فون کال', 'دیگر'], entries: [], routines: [] };
var S = {};
try { S = JSON.parse(localStorage.getItem('wt1')) || {}; } catch (e) {}

function validISODate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return false;
  var parts = value.split('-').map(Number), date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.getFullYear() === parts[0] && date.getMonth() === parts[1] - 1 && date.getDate() === parts[2];
}
function normalizeState(state) {
  var result = Object.assign({}, DEF, state || {});
  result.cats = Array.isArray(result.cats)
    ? result.cats.filter(function(c) { return c && typeof c === 'object' && !Array.isArray(c); }).map(function(c) { return Object.assign({}, c, { items: Array.isArray(c.items) ? c.items.slice() : [] }); })
    : JSON.parse(JSON.stringify(CATS));

  if (!Array.isArray(result.provs) || !result.provs.length) {
    result.provs = JSON.parse(JSON.stringify(PROVS));
  } else {
    result.provs = result.provs.filter(function(p) { return p && typeof p === 'object' && !Array.isArray(p); }).map(function(p) { return Object.assign({}, p, { divs: Array.isArray(p.divs) ? p.divs.slice() : [] }); });
  }

  if (!Array.isArray(result.platforms)) result.platforms = DEF.platforms.slice();
  // Clean accidental city names from platforms list
  var allDivs = [].concat.apply([], PROVS.map(function(p) { return p.divs; }));
  result.platforms = result.platforms.filter(function(p) { return allDivs.indexOf(p) < 0; });
  if (!result.platforms.length) result.platforms = DEF.platforms.slice();

  if (!Array.isArray(result.entries)) result.entries = [];
  result.routines = Array.isArray(result.routines)
    ? result.routines.filter(function(r) {
      return r && typeof r === 'object' && typeof r.id === 'number' && isFinite(r.id) &&
        typeof r.cat === 'string' && typeof r.heading === 'string' &&
        ['daily', 'weekly', 'monthly', 'yearly'].indexOf(r.frequency) >= 0 &&
        validISODate(r.startDate) &&
        (r.frequency !== 'weekly' || (Array.isArray(r.weekdays) && r.weekdays.some(function(day) { return Number.isInteger(day) && day >= 0 && day <= 6; }))) &&
        ((r.frequency !== 'monthly' && r.frequency !== 'yearly') || (Number.isInteger(Number(r.dayOfMonth)) && Number(r.dayOfMonth) >= 1 && Number(r.dayOfMonth) <= 31)) &&
        (r.frequency !== 'yearly' || (Number.isInteger(Number(r.month)) && Number(r.month) >= 1 && Number(r.month) <= 12));
    }).map(function(r) {
      return Object.assign({}, r, {
        weekdays: Array.isArray(r.weekdays) ? r.weekdays.filter(function(day) { return Number.isInteger(day) && day >= 0 && day <= 6; }) : []
      });
    })
    : [];
  if (result.headings) {
    if (result.headings.length) result.cats.push({ name: 'دیگر', items: result.headings });
    delete result.headings;
  }
  return result;
}
S = normalizeState(S);

var firebaseDb = null, firebaseRef = null, firebaseReady = false, firebaseTimer = null, localChangesPending = false;
var syncState = 'connecting', syncDetail = '', syncMarker = 'wt1-firebase-migrated';
var pendingSyncMarker = 'wt1-firebase-pending', localChangeVersion = 0;
try { localChangesPending = localStorage.getItem(pendingSyncMarker) === '1'; } catch (e) {}

var lastCat = null, lastProv = '', lastDiv = '';
function catOf(e) {
  if (e.cat) return e.cat;
  for (var i = 0; i < S.cats.length; i++) if (S.cats[i].items.indexOf(e.heading) >= 0) return S.cats[i].name;
  return 'دیگر';
}
function itemsOf(c) { var x = S.cats.find(function(k) { return k.name === c; }); return x ? x.items : []; }
function divsOf(p) { var x = S.provs.find(function(k) { return k.name === p; }); return x ? x.divs : []; }
function taskNumber(c) { var m = String(c || '').match(/^\s*(\d+)/); return m ? Number(m[1]) : 0; }

function reportPlatforms() {
  var list = S.platforms.slice();
  if ((S.entries.some(function(e) { return e.platform === 'پی میل'; }) || S.cats.some(function(c) { var n = taskNumber(c.name); return n === 2 || n === 3 || n === 4; })) && list.indexOf('پی میل') < 0) {
    list.push('پی میل');
  }
  return list;
}
function setCat(c) {
  $('#fh').innerHTML = opts(itemsOf(c), '');
}
function setProv(p) {
  var d = divsOf(p);
  $('#fdiv').innerHTML = '<option value="">— ڈویژن منتخب کریں —</option>' + opts(d, '');
}
function step(n) {
  var i = $('#fc');
  i.value = Math.max(1, (parseInt(i.value) || 1) + n);
}
function toast(t) {
  var x = $('#toast');
  x.textContent = t;
  x.classList.add('show');
  setTimeout(function() { x.classList.remove('show'); }, 1800);
}
function syncLabel() {
  return syncState === 'synced' ? 'Firebase: محفوظ' : syncState === 'saving' ? 'Firebase: محفوظ ہو رہا ہے' : syncState === 'error' ? 'Firebase: خرابی' : 'Firebase: رابطہ ہو رہا ہے';
}
function setSyncStatus(state, detail) {
  syncState = state;
  syncDetail = detail || '';
  document.querySelectorAll('.sync-status').forEach(function(node) {
    node.textContent = syncLabel();
    node.title = syncDetail || syncLabel();
    node.classList.toggle('error', state === 'error');
  });
}
function persistLocal() {
  try { localStorage.setItem('wt1', JSON.stringify(S)); return true; }
  catch (error) { console.error('Local storage save failed', error); setSyncStatus('error', 'مقامی براؤزر storage میں محفوظ نہیں ہو سکا'); return false; }
}
function firebaseError(error) {
  var detail = error && ((error.code && error.code + ': ') || '') + (error.message || '') || 'نامعلوم خرابی';
  console.error('Firebase sync failed', error);
  setSyncStatus('error', detail);
  toast('Firebase میں محفوظ نہیں ہوا: ' + detail);
}
function writeFirebase(onSuccess) {
  if (!firebaseRef || !firebaseReady) return;
  var version = localChangeVersion, payload = JSON.parse(JSON.stringify(S));
  setSyncStatus('saving');
  firebaseRef.update(payload).then(function() {
    if (version === localChangeVersion) {
      localChangesPending = false;
      try { localStorage.removeItem(pendingSyncMarker); } catch (error) {
        console.error('Local sync marker cleanup failed', error);
      }
      setSyncStatus('synced');
    }
    if (onSuccess) onSuccess();
  }, firebaseError);
}
function mergeLocalEntries(remote, local, preserveSettings) {
  var merged = normalizeState(remote), ids = {}, routineRuns = {};
  merged.entries.forEach(function(entry, index) {
    if (entry && entry.id != null) ids[String(entry.id)] = true;
    if (entry && entry.routineId != null) routineRuns[String(entry.routineId) + '|' + entry.date] = index;
  });
  local.entries.forEach(function(entry) {
    var routineKey = entry && entry.routineId != null ? String(entry.routineId) + '|' + entry.date : null;
    if (routineKey && Object.prototype.hasOwnProperty.call(routineRuns, routineKey)) {
      if (preserveSettings) {
        var index = routineRuns[routineKey], remoteEntry = merged.entries[index];
        merged.entries[index] = Object.assign({}, remoteEntry, entry, { id: remoteEntry.id });
      }
    } else if (entry && entry.id != null && !ids[String(entry.id)]) {
      merged.entries.push(entry);
      ids[String(entry.id)] = true;
      if (routineKey) routineRuns[routineKey] = merged.entries.length - 1;
    }
  });
  if (preserveSettings) {
    local.routines.forEach(function(routine) {
      var index = merged.routines.findIndex(function(item) { return item.id === routine.id; });
      if (index < 0) merged.routines.push(routine);
      else merged.routines[index] = routine;
    });
    local.cats.forEach(function(category) {
      var existing = merged.cats.find(function(item) { return item.name === category.name; });
      if (!existing) merged.cats.push(category);
      else category.items.forEach(function(item) {
        if (existing.items.indexOf(item) < 0) existing.items.push(item);
      });
    });
    local.provs.forEach(function(province) {
      var existing = merged.provs.find(function(item) { return item.name === province.name; });
      if (!existing) merged.provs.push(province);
      else province.divs.forEach(function(division) {
        if (existing.divs.indexOf(division) < 0) existing.divs.push(division);
      });
    });
    local.platforms.forEach(function(platform) {
      if (merged.platforms.indexOf(platform) < 0) merged.platforms.push(platform);
    });
  }
  return merged;
}
function subscribeFirebase() {
  firebaseRef.on('value', function(snapshot) {
    var value = snapshot.val();
    if (!value || typeof value !== 'object') return;
    var incoming = normalizeState(value);
    if (JSON.stringify(incoming) === JSON.stringify(S)) return;
    if (localChangesPending) {
      S = mergeLocalEntries(incoming, normalizeState(S), true);
      localChangeVersion++;
      persistLocal();
      render();
      if (firebaseTimer) clearTimeout(firebaseTimer);
      setSyncStatus('saving');
      firebaseTimer = setTimeout(function() { firebaseTimer = null; writeFirebase(); }, 350);
      return;
    }
    if (firebaseTimer) { clearTimeout(firebaseTimer); firebaseTimer = null; }
    S = incoming;
    persistLocal();
    render();
    setSyncStatus('synced');
  }, firebaseError);
}
function initFirebaseSync() {
  if (!window.firebase || !window.firebase.database) { setSyncStatus('error', 'Firebase SDK لوڈ نہیں ہوا'); return; }
  try {
    firebase.initializeApp({
      apiKey: 'AIzaSyD_DBXB2HRAXy4VZajM9_jua5IeYIX6N6o',
      authDomain: 'daily-dairy-96515.firebaseapp.com',
      databaseURL: 'https://daily-dairy-96515-default-rtdb.asia-southeast1.firebasedatabase.app',
      projectId: 'daily-dairy-96515',
      storageBucket: 'daily-dairy-96515.firebasestorage.app',
      messagingSenderId: '570165048889',
      appId: '1:570165048889:web:8e39e492beb31cf6983fe8'
    });
    firebaseDb = firebase.database();
    firebaseRef = firebaseDb.ref('dailyDiary');
  } catch (error) { firebaseError(error); return; }
  firebaseRef.once('value').then(function(snapshot) {
    var remote = snapshot.val(), local = normalizeState(S), migrated = false, shouldMigrate = false;
    if (remote && typeof remote === 'object') {
      try { shouldMigrate = localStorage.getItem(syncMarker) !== '1'; } catch (error) {}
      if (shouldMigrate || localChangesPending) {
        var before = JSON.stringify(normalizeState(remote));
        S = mergeLocalEntries(remote, local, localChangesPending);
        migrated = JSON.stringify(S) !== before;
      } else S = normalizeState(remote);
    } else S = local;
    if (migrated && !localChangesPending) save();
    persistLocal();
    firebaseReady = true;
    render();
    if (!remote || migrated || localChangesPending) {
      writeFirebase(function() {
        try { localStorage.setItem(syncMarker, '1'); } catch (error) {}
      });
    } else {
      try { localStorage.setItem(syncMarker, '1'); } catch (error) {}
      setSyncStatus('synced');
    }
    subscribeFirebase();
  }).catch(firebaseError);
}
function save() {
  localChangesPending = true;
  localChangeVersion++;
  persistLocal();
  try { localStorage.setItem(pendingSyncMarker, '1'); } catch (error) {
    console.error('Local sync marker save failed', error);
    setSyncStatus('error', 'مقامی براؤزر storage میں sync کی حالت محفوظ نہیں ہو سکی');
  }
  if (!firebaseReady) { localChangesPending = true; return; }
  if (firebaseTimer) clearTimeout(firebaseTimer);
  setSyncStatus('saving');
  firebaseTimer = setTimeout(function() { firebaseTimer = null; writeFirebase(); }, 350);
}

var $ = function(s) { return document.querySelector(s); };
var pad = function(n) { return String(n).padStart(2, '0'); };
var iso = function(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
var parse = function(s) { var a = s.split('-').map(Number); return new Date(a[0], a[1] - 1, a[2]); };
var addD = function(s, n) { var d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
function routineFrequencyLabel(frequency) {
  var item = ROUTINE_FREQUENCIES.find(function(x) { return x.id === frequency; });
  return item ? item.label : 'روٹین';
}
function routineScheduleLabel(routine) {
  if (routine.frequency === 'daily') return 'ہر روز';
  if (routine.frequency === 'weekly') return 'ہر ہفتے: ' + routine.weekdays.map(function(day) { return WEEKDAYS[day]; }).join('، ');
  if (routine.frequency === 'monthly') return 'ہر مہینے کی ' + routine.dayOfMonth + ' تاریخ (مختصر مہینے میں آخری دن)';
  return 'ہر سال ' + MN[(Number(routine.month) || 1) - 1] + ' کی ' + routine.dayOfMonth + ' تاریخ (تاریخ نہ ہونے پر آخری دن)';
}
var esc = function(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function(c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

var today = iso(new Date()), day = today, tab = 'today', editId = null, delId = null, msg = '', settingEdit = null, openCat = null, openProv = null, sortDrag = null, todaySearch = '';
var routineEditId = null, routineDeleteId = null, routineMsg = '';
var WEEKDAYS = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'];
var ROUTINE_FREQUENCIES = [
  { id: 'daily', label: 'روزانہ' },
  { id: 'weekly', label: 'ہفتہ وار' },
  { id: 'monthly', label: 'ماہانہ' },
  { id: 'yearly', label: 'سالانہ' }
];
var rp = { mode: 'day', date: today, month: today.slice(0, 7), year: today.slice(0, 4), start: today.slice(0, 7) + '-01', end: today, cat: '', prov: '', div: '', platform: '', emp: '', frequency: '', status: 'all' };
var MN = ['جنوری', 'فروری', 'مارچ', 'اپریل', 'مئی', 'جون', 'جولائی', 'اگست', 'ستمبر', 'اکتوبر', 'نومبر', 'دسمبر'];
function fmt(s) { var d = parse(s); return d.getDate() + ' ' + MN[d.getMonth()] + ' ' + d.getFullYear() + ' · ' + ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'][d.getDay()]; }
function pc(p) { return p === 'واٹس ایپ' ? 'WA' : p === 'جی میل' ? 'GM' : p === 'فون کال' ? 'CA' : ''; }
function opts(list, sel) { return list.concat(sel && list.indexOf(sel) < 0 ? [sel] : []).map(function(x) { return '<option value="' + esc(x) + '"' + (x === sel ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join(''); }
function go(t) { tab = t; msg = ''; render(); scrollTo(0, 0); }
function setDay(v) { if (v) { day = v; editId = null; render(); } }
function filterToday(value) {
  todaySearch = value;
  var query = String(value || '').trim().toLowerCase(), matches = 0;
  document.querySelectorAll('#taskTable tr[data-search]').forEach(function(row) {
    var match = !query || row.getAttribute('data-search').indexOf(query) >= 0;
    row.hidden = !match;
    if (match) matches++;
  });
  document.querySelectorAll('#taskTable tbody.task-category-group').forEach(function(group) {
    group.hidden = !group.querySelector('tr[data-search]:not([hidden])');
  });
  document.querySelectorAll('#taskTable tbody.task-status-group').forEach(function(group) {
    var status = group.getAttribute('data-status-group');
    group.hidden = !document.querySelector('#taskTable tbody.task-category-group[data-status-group="' + status + '"]:not([hidden])');
  });
  var count = $('#task-count');
  if (count) count.textContent = '📋 آج کے کاموں کی فہرست (' + matches + (query ? ' / ' + document.querySelectorAll('#taskTable tr[data-search]').length : '') + ')';
  var empty = $('#taskSearchEmpty');
  if (empty) empty.hidden = !(query && matches === 0);
}

function filterAllSearch() {
  var employee = $('#allSearchEmployee'), nature = $('#allSearchNature');
  if (!employee || !nature) return;
  var employeeQuery = employee.value.trim().toLowerCase();
  var natureQuery = nature.value.trim().toLowerCase();
  var active = !!(employeeQuery || natureQuery), matches = 0;
  document.querySelectorAll('#allSearchTable tr[data-emp]').forEach(function(row) {
    var match = active &&
      (!employeeQuery || row.getAttribute('data-emp').indexOf(employeeQuery) >= 0) &&
      (!natureQuery || row.getAttribute('data-issue').indexOf(natureQuery) >= 0);
    row.hidden = !match;
    if (match) matches++;
  });
  var count = $('#allSearchCount');
  if (count) count.textContent = active ? 'ملنے والے ریکارڈ: ' + matches : 'کل ریکارڈ: ' + S.entries.length;
  var hint = $('#allSearchHint'), empty = $('#allSearchEmpty');
  if (hint) hint.hidden = active;
  if (empty) empty.hidden = !active || matches > 0;
}

function clearAllSearch() {
  $('#allSearchEmployee').value = '';
  $('#allSearchNature').value = '';
  filterAllSearch();
}

function locLabel(e) {
  if (e.prov && e.div) return e.prov + ' (' + e.div + ')';
  return e.prov || e.div || '';
}

/* Clean Table Row for Today's Tasks */
function taskRow(e, number) {
  var fu = e.fu ? '<span class="chip W">' + (e.fdone ? '✓ مکمل' : '📅 ' + esc(e.fdate || 'باقی')) + '</span>' : '<span class="mut">—</span>';
  var loc = locLabel(e);
  var searchable = [e.emp, e.heading, e.desc, catOf(e), e.count].concat(e.routineId != null ? [routineFrequencyLabel(e.routineFrequency)] : []).map(function(value) { return String(value || '').toLowerCase(); }).join(' ');
  return '<tr class="' + (e.done ? 'is-done' : '') + '" data-search="' + esc(searchable) + '">' +
    '<td style="width:40px;text-align:center"><input type="checkbox" aria-label="مکمل" ' + (e.done ? 'checked' : '') + ' onchange="tog(' + e.id + ')"></td>' +
    '<td><div class="task-title">' + (number ? '<span class="task-number">' + number + '.</span> ' : '') + esc(e.heading) +
    (e.routineId != null ? ' <span class="chip">' + esc(routineFrequencyLabel(e.routineFrequency)) + '</span>' : '') + '</div>' +
    (e.desc ? '<div class="task-desc">' + esc(e.desc) + '</div>' : '') + '</td>' +
    '<td>' + (loc ? '<span class="chip LOC">📍 ' + esc(loc) + '</span>' : '<span class="mut">—</span>') +
    (e.emp ? ' <span class="chip">کوڈ: ' + esc(e.emp) + '</span>' : '') + '</td>' +
    '<td><span class="chip ' + pc(e.platform) + '">' + esc(e.platform) + '</span></td>' +
    '<td class="n"><span class="cnt-badge">× ' + e.count + '</span></td>' +
    '<td>' + fu + '</td>' +
    '<td style="text-align:end;white-space:nowrap"><div class="tbl-actions noprint">' +
    '<button class="icon-btn" onclick="edit(' + e.id + ')" title="ترمیم">✏️ ترمیم</button>' +
    (e.routineId == null ? '<button class="icon-btn del" onclick="del(' + e.id + ')" title="حذف">' + (delId === e.id ? '⚠️ پکا حذف؟' : '🗑️') + '</button>' : '') +
    '</div></td></tr>';
}

function tog(id) { var e = S.entries.find(function(x) { return x.id === id; }); e.done = !e.done; save(); render(); }
function completePendingTask(id) {
  var entry = S.entries.find(function(x) { return x.id === id; });
  if (!entry || entry.done) return;
  entry.done = true;
  save();
  render();
  toast('ٹاسک مکمل ہو گیا');
}
function edit(id) { editId = id; var e = S.entries.find(function(x) { return x.id === id; }); day = e.date; render(); scrollTo(0, 0); }
function del(id) {
  if (delId === id) { S.entries = S.entries.filter(function(x) { return x.id !== id; }); delId = null; save(); }
  else { delId = id; setTimeout(function() { delId = null; render(); }, 3000); }
  render();
}

function addE() {
  var g = function(i) { return $('#' + i).value.trim(); };
  if (!g('fh')) { msg = 'پہلے ٹاسک اور عنوان منتخب کریں۔'; render(); return; }
  var o = {
    cat: g('fcat'),
    heading: g('fh'),
    prov: g('fprov'),
    div: g('fdiv'),
    emp: g('fe'),
    desc: g('fd'),
    count: Math.max(1, parseInt(g('fc')) || 1),
    fu: $('#ff').checked,
    fdate: g('ffd')
  };
  var ed = editId;
  lastCat = o.cat;
  lastProv = o.prov;
  lastDiv = o.div;
  if (ed) { Object.assign(S.entries.find(function(x) { return x.id === ed; }), o); editId = null; }
  else S.entries.push(Object.assign({ id: Date.now(), date: day, done: false, fdone: false, fnote: '' }, o));
  msg = '';
  save();
  render();
  toast(ed ? 'تبدیلی محفوظ ہو گئی' : 'اندراج ٹیبل میں شامل ہو گیا');
}

function pendingIssueKey(entry) {
  return catOf(entry) + ' — ' + (entry.heading || '');
}
function pendingCompletionPanel() {
  var pending = S.entries.filter(function(entry) { return !entry.done; });
  var employeeCodes = pending.map(function(entry) { return String(entry.emp || '').trim(); }).filter(function(value, index, values) {
    return value && values.indexOf(value) === index;
  }).sort();
  var issueTypes = pending.map(pendingIssueKey).filter(function(value, index, values) {
    return value && values.indexOf(value) === index;
  }).sort();
  var rows = pending.slice().sort(function(a, b) {
    return (a.date || '').localeCompare(b.date || '') || (a.id || 0) - (b.id || 0);
  }).map(function(entry) {
    return '<tr data-pending-employee="' + esc(String(entry.emp || '').toLowerCase()) + '" data-pending-issue="' + esc(pendingIssueKey(entry).toLowerCase()) + '">' +
      '<td style="width:42px;text-align:center"><input type="checkbox" aria-label="ٹاسک مکمل کریں" onchange="completePendingTask(' + entry.id + ')"></td>' +
      '<td>' + esc(entry.date || '—') + '</td><td><b>' + esc(entry.heading || '—') + '</b><div class="mut">' + esc(catOf(entry)) + '</div>' +
      (entry.desc ? '<div class="task-desc">' + esc(entry.desc) + '</div>' : '') + '</td>' +
      '<td>' + esc(entry.emp || '—') + '</td></tr>';
  }).join('');
  return '<div class="card pending-completion noprint"><h2>✅ کسی بھی تاریخ کا زیر التوا ٹاسک مکمل کریں</h2>' +
    '<div class="mut">ملازم کوڈ اور مسئلہ کی نوعیت منتخب کریں، پھر مطلوبہ ٹاسک کے سامنے چیک لگائیں۔</div>' +
    '<div class="pending-completion-fields"><div><label for="pendingEmployee">ملازم کوڈ</label><select id="pendingEmployee" onchange="filterPendingCompletion()"><option value="">تمام ملازم کوڈ</option>' +
    employeeCodes.map(function(code) { return '<option value="' + esc(code.toLowerCase()) + '">' + esc(code) + '</option>'; }).join('') +
    '</select></div><div><label for="pendingIssue">مسئلہ / کام کی نوعیت</label><select id="pendingIssue" onchange="filterPendingCompletion()"><option value="">تمام نوعیتیں</option>' +
    issueTypes.map(function(issue) { return '<option value="' + esc(issue.toLowerCase()) + '">' + esc(issue) + '</option>'; }).join('') +
    '</select></div></div>' +
    '<div class="pending-completion-summary"><span id="pendingCompletionCount" class="mut">زیر التوا ٹاسک: ' + pending.length + '</span><button class="s" onclick="clearPendingCompletion()">فلٹر صاف کریں</button></div>' +
    '<div class="scroll"><table id="pendingCompletionTable" class="task-table"><thead><tr><th>✓</th><th>تاریخ</th><th>مسئلہ / تفصیل</th><th>ملازم کوڈ</th></tr></thead><tbody>' + rows +
    '<tr id="pendingCompletionEmpty" hidden><td colspan="4" class="empty">منتخب فلٹر کے مطابق کوئی زیر التوا ٹاسک نہیں۔</td></tr></tbody></table></div>' +
    (pending.length ? '' : '<div class="empty">فی الحال کوئی زیر التوا ٹاسک نہیں۔</div>') + '</div>';
}
function filterPendingCompletion() {
  var employee = $('#pendingEmployee'), issue = $('#pendingIssue');
  if (!employee || !issue) return;
  var employeeValue = employee.value, issueValue = issue.value, matches = 0;
  document.querySelectorAll('#pendingCompletionTable tr[data-pending-employee]').forEach(function(row) {
    var match = (!employeeValue || row.getAttribute('data-pending-employee') === employeeValue) &&
      (!issueValue || row.getAttribute('data-pending-issue') === issueValue);
    row.hidden = !match;
    if (match) matches++;
  });
  $('#pendingCompletionCount').textContent = 'ملنے والے زیر التوا ٹاسک: ' + matches;
  $('#pendingCompletionEmpty').hidden = matches > 0;
}
function clearPendingCompletion() {
  $('#pendingEmployee').value = '';
  $('#pendingIssue').value = '';
  filterPendingCompletion();
}

function vToday() {
  var L = S.entries.filter(function(e) { return e.date === day && e.routineId == null; }), D = L.filter(function(e) { return e.done; });
  var solved = D.reduce(function(a, e) { return a + e.count; }, 0);
  var e = S.entries.find(function(x) { return x.id === editId; }) || {};
  var ec = e.heading ? catOf(e) : (lastCat || S.cats[0].name);
  var ep = editId ? (e.prov || '') : (lastProv || '');
  var ediv = editId ? (e.div || '') : (lastDiv || '');
  var pct = L.length ? Math.round(D.length / L.length * 100) : 0;
  var tableRows = '', nextPendingNumber = 0;
  [{ done: false, label: 'باقی ٹاسک' }, { done: true, label: 'مکمل ٹاسک' }].forEach(function(status) {
    var tasks = L.filter(function(task) { return !!task.done === status.done; });
    if (!tasks.length) return;
    var groups = {};
    tasks.forEach(function(task) { var category = catOf(task); (groups[category] = groups[category] || []).push(task); });
    var statusKey = status.done ? 'done' : 'pending';
    tableRows += '<tbody class="task-status-group" data-status-group="' + statusKey + '"><tr class="cat-group-row status-group-row"><td colspan="7">' + status.label + ' (' + tasks.length + ')</td></tr></tbody>';
    Object.keys(groups).forEach(function(category) {
      var categoryTasks = groups[category];
      tableRows += '<tbody class="task-category-group" data-status-group="' + statusKey + '"><tr class="cat-group-row"><td colspan="7"><div class="cat-group-flex"><span>📂 ' + esc(category) + '</span><span>' + categoryTasks.length + ' ٹاسک</span></div></td></tr>' +
        categoryTasks.map(function(task) { return taskRow(task, status.done ? null : ++nextPendingNumber); }).join('') + '</tbody>';
    });
  });

  var tableHtml = '<div class="card task-table-card">' +
    '<div class="task-table-head"><h2 id="task-count">📋 آج کے کاموں کی فہرست (' + L.length + ')</h2><input class="task-search noprint" type="search" value="' + esc(todaySearch) + '" placeholder="ملازم کوڈ یا مسئلہ تلاش کریں" aria-label="ملازم کوڈ یا مسئلہ تلاش کریں" oninput="filterToday(this.value)"></div>' +
    '<div class="scroll"><table id="taskTable" class="task-table"><thead><tr>' +
    '<th style="width:40px;text-align:center">✓</th>' +
    '<th>عنوان اور تفصیل</th>' +
    '<th>صوبہ / ڈویژن</th>' +
    '<th>ذریعہ</th>' +
    '<th class="n">تعداد</th>' +
    '<th>فالو اپ</th>' +
    '<th style="text-align:end">عمل</th>' +
    '</tr></thead>' + tableRows + '<tbody><tr id="taskSearchEmpty" hidden><td colspan="7" class="empty">تلاش کے مطابق کوئی ٹاسک نہیں ملا۔</td></tr></tbody></table></div></div>';

  return '<div class="today-layout">' +
    '<div class="sticky today-date noprint"><div class="row">' +
    '<button onclick="setDay(addD(day,-1))" aria-label="پچھلا دن">‹</button>' +
    '<input type="date" value="' + day + '" onchange="setDay(this.value)" aria-label="تاریخ">' +
    '<button onclick="setDay(addD(day,1))" aria-label="اگلا دن">›</button>' +
    '<button onclick="setDay(today)">آج</button>' +
    '</div></div>' +

    '<div class="today-head"><h1>' + fmt(day) + '</h1><div class="today-summary"><div class="stats">' +
    '<div><b>' + L.length + '</b>کل اندراجات</div>' +
    '<div><b>' + D.length + '</b>مکمل</div>' +
    '<div><b>' + solved + '</b>حل شدہ مسائل</div></div>' +
    '<div class="progress"><div class="bar big"><i style="width:' + pct + '%"></i></div><div class="mut">' + pct + '٪ مکمل</div></div></div></div>' +

    '<div class="card noprint entry-form"><h2>' + (editId ? '✏️ اندراج میں ترمیم' : '➕ نیا اندراج شامل کریں') + '</h2>' +
    '<div class="form-box"><div class="form-box-head">1️⃣ کام کی نوعیت</div>' +
    '<label>ٹاسک (زمرہ)</label><select id="fcat" onchange="setCat(this.value)">' + S.cats.map(function(c) { return '<option value="' + esc(c.name) + '"' + (c.name === ec ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + (ec && !S.cats.some(function(c) { return c.name === ec; }) ? '<option selected>' + esc(ec) + '</option>' : '') + '</select>' +
    '<label style="margin-top:8px">عنوان</label><select id="fh">' + opts(itemsOf(ec), e.heading) + '</select>' +
    '</div>' +

    '<div class="form-box"><div class="form-box-head">2️⃣ علاقہ اور تفصیلات</div>' +
    '<div class="row"><div><label>صوبہ</label><select id="fprov" onchange="setProv(this.value)"><option value="">— صوبہ منتخب کریں —</option>' + opts(S.provs.map(function(p) { return p.name; }), ep) + '</select></div>' +
    '<div><label>ڈویژن</label><select id="fdiv"><option value="">— ڈویژن منتخب کریں —</option>' + opts(divsOf(ep), ediv) + '</select></div></div>' +
    '<div class="row" style="margin-top:8px"><div><label>ملازم کوڈ</label><input id="fe" inputmode="numeric" placeholder="مثلاً 1045" value="' + esc(e.emp) + '"></div>' +
    '<div><label>تعداد</label><div class="step"><button type="button" onclick="step(-1)" aria-label="کم">−</button><input id="fc" type="number" min="1" value="' + (e.count || 1) + '"><button type="button" onclick="step(1)" aria-label="زیادہ">+</button></div></div></div>' +
    '<label style="margin-top:8px">تفصیل / نوٹ</label><textarea id="fd" placeholder="اختیاری وضاحت لکھیں...">' + esc(e.desc) + '</textarea></div>' +

    '<label class="chk"><input type="checkbox" id="ff" ' + (e.fu ? 'checked' : '') + ' onchange="$(\'#fdw\').hidden=!this.checked">فالو اپ درکار ہے</label>' +
    '<div id="fdw" ' + (e.fu ? '' : 'hidden') + ' style="margin-bottom:10px"><label>فالو اپ کی تاریخ</label><input id="ffd" type="date" value="' + (e.fdate || addD(day, 1)) + '"></div>' +
    '<div id="msg">' + esc(msg) + '</div>' +
    '<div class="row"><button class="p big" onclick="addE()">' + (editId ? 'تبدیلی محفوظ کریں' : 'اندراج شامل کریں') + '</button>' + (editId ? '<button class="big" onclick="editId=null;render()">منسوخ</button>' : '') + '</div></div>' +

    pendingCompletionPanel() +

    '<section class="entry-list">' + (L.length ? tableHtml : '<div class="card empty empty-state"><span class="empty-icon">📋</span><b>آج کوئی اندراج نہیں</b><span>فارم سے نیا کام شامل کریں، وہ یہاں خوبصورت ٹیبل کی صورت میں نظر آئے گا۔</span></div>') + '</section></div>';
}

function fuSet(id, k, v) { var e = S.entries.find(function(x) { return x.id === id; }); e[k] = v; save(); render(); }
function vFollow() {
  var F = S.entries.filter(function(e) { return e.fu; });
  var P = F.filter(function(e) { return !e.fdone; }).sort(function(a, b) { return (a.fdate || '').localeCompare(b.fdate || ''); });
  var C = F.filter(function(e) { return e.fdone; });
  var f = function(e) {
    var late = !e.fdone && e.fdate && e.fdate < today, loc = locLabel(e);
    return '<div class="card"><div><b>' + esc(e.heading) + '</b> <span class="chip ' + pc(e.platform) + '">' + esc(e.platform) + '</span>' + (loc ? ' <span class="chip LOC">📍 ' + esc(loc) + '</span>' : '') + (e.emp ? ' <span class="chip">کوڈ: ' + esc(e.emp) + '</span>' : '') + '</div>' +
      (e.desc ? '<div class="mut">' + esc(e.desc) + '</div>' : '') +
      '<div class="mut">اندراج: ' + e.date + (late ? ' · <b style="color:var(--bad)">تاخیر</b>' : '') + '</div>' +
      '<div class="row" style="margin-top:6px"><input type="date" value="' + esc(e.fdate) + '" onchange="fuSet(' + e.id + ',\'fdate\',this.value)" aria-label="فالو اپ تاریخ"><input placeholder="فالو اپ نوٹ" value="' + esc(e.fnote) + '" onchange="fuSet(' + e.id + ',\'fnote\',this.value)"><button class="' + (e.fdone ? '' : 'p') + '" onclick="fuSet(' + e.id + ',\'fdone\',' + !e.fdone + ')">' + (e.fdone ? 'دوبارہ کھولیں' : 'فالو اپ مکمل') + '</button></div></div>';
  };
  return '<div class="follow-layout"><h1>فالو اپ ریکارڈ</h1><section class="follow-column"><h2>زیر التوا (' + P.length + ')</h2>' + (P.length ? P.map(f).join('') : '<div class="card empty">کوئی فالو اپ باقی نہیں۔</div>') + '</section><section class="follow-column"><h2>مکمل (' + C.length + ')</h2>' + (C.length ? C.map(f).join('') : '<div class="card empty">ابھی کوئی نہیں۔</div>') + '</section></div>';
}

function vSearch() {
  var entries = S.entries.slice().sort(function(a, b) { return (b.date || '').localeCompare(a.date || ''); });
  var rows = entries.map(function(entry) {
    var issue = [catOf(entry), entry.heading, entry.desc].filter(Boolean).join(' ').toLowerCase();
    return '<tr hidden data-emp="' + esc(String(entry.emp || '').toLowerCase()) + '" data-issue="' + esc(issue) + '">' +
      '<td>' + esc(entry.date || '—') + '</td><td>' + esc(catOf(entry)) + '</td>' +
      '<td><b>' + esc(entry.heading || '—') + '</b>' + (entry.desc ? '<div class="mut">' + esc(entry.desc) + '</div>' : '') + '</td>' +
      '<td>' + esc(entry.emp || '—') + '</td><td>' + (entry.done ? 'مکمل' : 'باقی') + '</td></tr>';
  }).join('');
  return '<div class="search-layout"><h1>تلاش</h1>' +
    '<div class="card global-search-card"><div class="global-search-fields">' +
    '<div><label for="allSearchEmployee">ملازم کوڈ</label><input id="allSearchEmployee" type="search" placeholder="ملازم کوڈ لکھیں" oninput="filterAllSearch()"></div>' +
    '<div><label for="allSearchNature">مسئلہ / کام کی نوعیت</label><input id="allSearchNature" type="search" placeholder="عنوان، تفصیل یا زمرہ لکھیں" oninput="filterAllSearch()"></div>' +
    '</div><div class="row global-search-actions"><span id="allSearchCount" class="mut">کل ریکارڈ: ' + S.entries.length + '</span><button onclick="clearAllSearch()">صاف کریں</button></div>' +
    '<div id="allSearchHint" class="mut">تمام تاریخوں اور ٹاسکس میں تلاش کے لیے ملازم کوڈ یا مسئلہ کی نوعیت درج کریں۔</div></div>' +
    '<div class="card task-table-card global-search-results"><div class="scroll"><table id="allSearchTable" class="task-table"><thead><tr><th>تاریخ</th><th>ٹاسک</th><th>مسئلہ / تفصیل</th><th>ملازم کوڈ</th><th>حالت</th></tr></thead>' +
    '<tbody>' + rows + '<tr id="allSearchEmpty" hidden><td colspan="5" class="empty">تلاش کے مطابق کوئی ریکارڈ نہیں ملا۔</td></tr></tbody></table></div></div></div>';
}

function routineScheduleFields(frequency, routine) {
  routine = routine || {};
  if (frequency === 'weekly') {
    return '<label>ہفتے کے دن منتخب کریں</label><div class="routine-weekdays">' + WEEKDAYS.map(function(name, index) {
      return '<label class="routine-day"><input type="checkbox" name="routineWeekday" value="' + index + '"' + ((routine.weekdays || []).indexOf(index) >= 0 ? ' checked' : '') + '> ' + name + '</label>';
    }).join('') + '</div>';
  }
  if (frequency === 'monthly') {
    return '<label>ہر مہینے کی تاریخ</label><input id="routineDayOfMonth" type="number" min="1" max="31" value="' + (routine.dayOfMonth || 1) + '"><div class="mut">اگر مہینے میں یہ تاریخ نہ ہو تو آخری دن کام آئے گا۔</div>';
  }
  if (frequency === 'yearly') {
    return '<div class="row"><div><label>مہینہ</label><select id="routineMonth">' + MN.map(function(name, index) {
      return '<option value="' + (index + 1) + '"' + (Number(routine.month || 1) === index + 1 ? ' selected' : '') + '>' + name + '</option>';
    }).join('') + '</select></div><div><label>تاریخ</label><input id="routineDayOfMonth" type="number" min="1" max="31" value="' + (routine.dayOfMonth || 1) + '"></div></div><div class="mut">اگر منتخب مہینے میں یہ تاریخ نہ ہو تو آخری دن کام آئے گا۔</div>';
  }
  return '<div class="mut">یہ روٹین روزانہ کی بنیاد پر منظم ہوگا، روزانہ ٹاسک خودکار طور پر نہیں بنیں گے۔</div>';
}
function setRoutineHeadings(category) {
  $('#routineHeading').innerHTML = opts(itemsOf(category), '');
}
function updateRoutineSchedule() {
  var frequency = $('#routineFrequency').value;
  $('#routineSchedule').innerHTML = routineScheduleFields(frequency, null);
}
function startRoutineEdit(id) {
  routineEditId = id;
  routineDeleteId = null;
  routineMsg = '';
  render();
}
function cancelRoutineEdit() {
  routineEditId = null;
  routineMsg = '';
  render();
}
function saveRoutine() {
  var category = $('#routineCategory').value, heading = $('#routineHeading').value;
  var frequency = $('#routineFrequency').value, startDate = $('#routineStartDate').value;
  if (!category || !heading || !startDate) { routineMsg = 'ٹاسک، عنوان اور شروع ہونے کی تاریخ منتخب کریں۔'; render(); return; }
  var routine = {
    id: routineEditId,
    cat: category,
    heading: heading,
    frequency: frequency,
    startDate: startDate,
    weekdays: [],
    month: null,
    dayOfMonth: null
  };
  if (frequency === 'weekly') {
    routine.weekdays = Array.prototype.slice.call(document.querySelectorAll('input[name="routineWeekday"]:checked')).map(function(input) { return Number(input.value); });
    if (!routine.weekdays.length) { routineMsg = 'ہفتے کا کم از کم ایک دن منتخب کریں۔'; render(); return; }
  } else if (frequency === 'monthly' || frequency === 'yearly') {
    routine.dayOfMonth = Number($('#routineDayOfMonth').value);
    if (!Number.isInteger(routine.dayOfMonth) || routine.dayOfMonth < 1 || routine.dayOfMonth > 31) {
      routineMsg = 'تاریخ 1 سے 31 کے درمیان منتخب کریں۔'; render(); return;
    }
    if (frequency === 'yearly') routine.month = Number($('#routineMonth').value);
  }
  if (routineEditId === null) {
    routine.id = Date.now();
    while (S.routines.some(function(item) { return item.id === routine.id; })) routine.id++;
    S.routines.push(routine);
  } else {
    var existing = S.routines.find(function(item) { return item.id === routineEditId; });
    if (!existing) { routineMsg = 'یہ روٹین ٹاسک دستیاب نہیں۔'; routineEditId = null; render(); return; }
    Object.assign(existing, routine);
  }
  routineEditId = null;
  routineMsg = '';
  routineDeleteId = null;
  save();
  render();
  toast('روٹین ٹاسک محفوظ ہو گیا');
}
function deleteRoutine(id) {
  if (routineDeleteId !== id) {
    routineDeleteId = id;
    render();
    setTimeout(function() { if (routineDeleteId === id) { routineDeleteId = null; render(); } }, 3000);
    return;
  }
  var routine = S.routines.find(function(item) { return item.id === id; });
  if (routine) routine.deleted = true;
  routineDeleteId = null;
  if (routineEditId === id) routineEditId = null;
  save();
  render();
}
function recurringDuplicateGroups() {
  var groups = {};
  S.entries.forEach(function(entry) {
    if (entry.routineId == null) return;
    var routine = S.routines.find(function(item) { return item.id === entry.routineId; });
    var frequency = entry.routineFrequency || (routine && routine.frequency);
    if (['weekly', 'monthly'].indexOf(frequency) < 0) return;
    var key = String(entry.routineId) + '|' + entry.date;
    (groups[key] = groups[key] || []).push(entry);
  });
  return Object.keys(groups).map(function(key) {
    var entries = groups[key].slice().sort(function(a, b) {
      return Number(!!b.done) - Number(!!a.done) || (a.id || 0) - (b.id || 0);
    });
    var routine = S.routines.find(function(item) { return item.id === entries[0].routineId; });
    return {
      key: key,
      routine: routine,
      entries: entries,
      extras: entries.slice(1)
    };
  }).filter(function(group) { return group.extras.length > 0; });
}
function deleteRecurringDuplicates() {
  var key = 'delete-recurring-duplicates';
  if (delId !== key) {
    delId = key;
    render();
    setTimeout(function() { if (delId === key) { delId = null; render(); } }, 3000);
    return;
  }
  var duplicateIds = {};
  recurringDuplicateGroups().forEach(function(group) {
    group.extras.forEach(function(entry) { duplicateIds[String(entry.id)] = true; });
  });
  S.entries = S.entries.filter(function(entry) { return !duplicateIds[String(entry.id)]; });
  delId = null;
  save();
  render();
  toast('اضافی نقل ٹاسک حذف ہو گئے');
}
function vRoutines() {
  var editing = routineEditId === null ? null : S.routines.find(function(item) { return item.id === routineEditId; });
  var category = editing ? editing.cat : S.cats[0].name;
  var frequency = editing ? editing.frequency : 'daily';
  var duplicateGroups = recurringDuplicateGroups();
  var duplicateSection = '<section class="recurring-duplicates"><h2>⚠️ اضافی ہفتہ وار / ماہانہ ٹاسک (' + duplicateGroups.length + ')</h2>' +
    (duplicateGroups.length ? '<div class="mut">ہر روٹین اور تاریخ کے لیے ایک ٹاسک رکھا گیا ہے؛ مکمل ٹاسک کو ترجیح دی گئی ہے۔</div>' +
      duplicateGroups.map(function(group) {
        var entry = group.entries[0], routine = group.routine || {};
        return '<div class="card duplicate-routine-card"><div><b>' + esc(entry.heading || routine.heading || 'روٹین ٹاسک') + '</b> ' +
          '<span class="chip">' + esc(routineFrequencyLabel(entry.routineFrequency || routine.frequency)) + '</span>' +
          '<div class="mut">تاریخ: ' + esc(entry.date || '—') + ' · نقل اندراجات: ' + group.entries.length + ' · اضافی: ' + group.extras.length + '</div></div></div>';
      }).join('') +
      '<button class="p" onclick="deleteRecurringDuplicates()">' + (delId === 'delete-recurring-duplicates' ? 'پکا حذف کریں؟' : 'تمام اضافی نقل ٹاسک حذف کریں') + '</button>'
      : '<div class="card empty">کوئی اضافی ہفتہ وار یا ماہانہ ٹاسک نہیں ملا۔</div>') + '</section>';
  var routineRows = ROUTINE_FREQUENCIES.map(function(item) {
    var routines = S.routines.filter(function(routine) { return !routine.deleted && routine.frequency === item.id; });
    return '<section><h2>' + item.label + ' (' + routines.length + ')</h2>' + (routines.length ? routines.map(function(routine) {
      return '<div class="card routine-card"><div><b>' + esc(routine.heading) + '</b> <span class="chip">' + esc(routine.cat) + '</span><div class="mut">' + esc(routineScheduleLabel(routine)) + ' · آغاز: ' + esc(routine.startDate) + '</div></div><div class="row"><button class="s" onclick="startRoutineEdit(' + routine.id + ')">ترمیم</button><button class="s d" onclick="deleteRoutine(' + routine.id + ')">' + (routineDeleteId === routine.id ? 'پکا حذف؟' : 'حذف') + '</button></div></div>';
    }).join('') : '<div class="card empty">اس دورانیے کا کوئی ٹاسک نہیں۔</div>') + '</section>';
  }).join('');
  return '<div class="routine-layout"><h1>دورانیہ وار ٹاسک</h1><div class="mut">اپنے کام یہاں دورانیے اور زمرے کے مطابق منظم کریں۔ روٹین میں شامل کام روزانہ ٹاسک میں خودکار طور پر شامل نہیں ہوں گے۔</div>' +
    '<div class="card"><h2>' + (editing ? 'روٹین ٹاسک میں ترمیم' : 'نیا روٹین ٹاسک') + '</h2><div class="row"><div><label>ٹاسک (زمرہ)</label><select id="routineCategory" onchange="setRoutineHeadings(this.value)">' + S.cats.map(function(item) {
      return '<option value="' + esc(item.name) + '"' + (item.name === category ? ' selected' : '') + '>' + esc(item.name) + '</option>';
    }).join('') + '</select></div><div><label>عنوان</label><select id="routineHeading">' + opts(itemsOf(category), editing ? editing.heading : '') + '</select></div></div>' +
    '<div class="row" style="margin-top:8px"><div><label>دورانیہ</label><select id="routineFrequency" onchange="updateRoutineSchedule()">' + ROUTINE_FREQUENCIES.map(function(item) {
      return '<option value="' + item.id + '"' + (frequency === item.id ? ' selected' : '') + '>' + item.label + '</option>';
    }).join('') + '</select></div><div><label>شروع ہونے کی تاریخ</label><input id="routineStartDate" type="date" value="' + (editing ? editing.startDate : today) + '"></div></div>' +
    '<div id="routineSchedule" style="margin-top:8px">' + routineScheduleFields(frequency, editing) + '</div><div class="mut" style="margin-top:8px">آغاز کی تاریخ روٹین میں محفوظ ہوگی؛ اس سے روزانہ ٹاسک خودکار طور پر نہیں بنیں گے۔</div><div id="msg">' + esc(routineMsg) + '</div>' +
    '<div class="row"><button class="p" onclick="saveRoutine()">' + (editing ? 'تبدیلی محفوظ کریں' : 'روٹین شامل کریں') + '</button>' + (editing ? '<button onclick="cancelRoutineEdit()">منسوخ</button>' : '') + '</div></div>' +
    '<div class="routine-groups">' + duplicateSection + routineRows + '</div></div>';
}

function wStart(s) { var d = parse(s); d.setDate(d.getDate() - (d.getDay() + 1) % 7); return iso(d); }
function range() {
  var m = rp.mode;
  if (m === 'day') return [rp.date, rp.date, fmt(rp.date)];
  if (m === 'week') { var a = wStart(rp.date); return [a, addD(a, 6), 'ہفتہ: ' + a + ' تا ' + addD(a, 6)]; }
  if (m === 'month') { var p = rp.month.split('-'), last = iso(new Date(Number(p[0]), Number(p[1]), 0)); return [rp.month + '-01', last, MN[p[1] - 1] + ' ' + p[0]]; }
  if (m === 'custom') return [rp.start, rp.end, rp.start + ' تا ' + rp.end];
  return [rp.year + '-01-01', rp.year + '-12-31', 'سال ' + rp.year];
}
function previousRange(r) {
  if (rp.mode === 'month') {
    var p = rp.month.split('-'), y = Number(p[0]), m = Number(p[1]);
    return [iso(new Date(y, m - 2, 1)), iso(new Date(y, m - 1, 0))];
  }
  if (rp.mode === 'year') {
    var year = Number(rp.year) - 1;
    return [year + '-01-01', year + '-12-31'];
  }
  var days = Math.round((parse(r[1]) - parse(r[0])) / 86400000) + 1, end = addD(r[0], -1);
  return [addD(end, -days + 1), end];
}
function grp(L, fn) {
  var o = {};
  L.forEach(function(e) {
    var k = fn(e) || '—';
    var g = o[k] || (o[k] = { t: 0, d: 0, c: 0 });
    g.t++;
    if (e.done) { g.d++; g.c += e.count; }
  });
  return Object.keys(o).map(function(k) { return [k, o[k]]; }).sort(function(a, b) { return b[1].c - a[1].c; });
}
function tbl(title, rows, first) {
  if (!rows.length) return '';
  var mx = Math.max.apply(null, rows.map(function(r) { return r[1].c; })) || 1;
  return '<div class="card scroll"><h2>' + title + '</h2><table><thead><tr><th>' + first + '</th><th class="n">مکمل / کل</th><th class="n">مسائل</th></tr></thead><tbody>' +
    rows.map(function(r) { return '<tr><td>' + esc(r[0]) + '<div class="bar"><i style="width:' + Math.round(r[1].c / mx * 100) + '%"></i></div></td><td class="n">' + r[1].d + ' / ' + r[1].t + '</td><td class="n"><b>' + r[1].c + '</b></td></tr>'; }).join('') +
    '</tbody></table></div>';
}

function setR(k, v) {
  if (v !== undefined) {
    rp[k] = v;
    if (k === 'prov') rp.div = '';
    render();
  }
}
function reportEntries(r) {
  return S.entries.filter(function(e) {
    if (e.date < r[0] || e.date > r[1]) return false;
    if (rp.cat && catOf(e) !== rp.cat) return false;
    if (rp.frequency && e.routineFrequency !== rp.frequency) return false;
    if (rp.prov && (e.prov || '') !== rp.prov) return false;
    if (rp.div && (e.div || '') !== rp.div) return false;
    if (rp.platform && e.platform !== rp.platform) return false;
    if (rp.emp && String(e.emp || '').toLowerCase().indexOf(rp.emp.trim().toLowerCase()) < 0) return false;
    if (rp.status === 'done' && !e.done) return false;
    if (rp.status === 'pending' && e.done) return false;
    return true;
  });
}
function compareReport(L, prev, label) {
  var metrics = [
    ['کل اندراجات', function(x) { return x.length; }],
    ['مکمل اندراجات', function(x) { return x.filter(function(e) { return e.done; }).length; }],
    ['حل شدہ مسائل', function(x) { return x.filter(function(e) { return e.done; }).reduce(function(a, e) { return a + (Number(e.count) || 0); }, 0); }],
    ['زیر التوا فالو اپ', function(x) { return x.filter(function(e) { return e.fu && !e.fdone; }).length; }]
  ];
  return '<div class="card scroll report-comparison"><h2>مدت کا موازنہ</h2><div class="mut" style="margin-bottom:6px">موجودہ: ' + esc(label) + ' · پچھلی برابر مدت: ' + prev[0] + ' تا ' + prev[1] + '</div><table><thead><tr><th>پیمانہ</th><th class="n">موجودہ</th><th class="n">پچھلی مدت</th><th class="n">فرق</th></tr></thead><tbody>' +
    metrics.map(function(m) { var a = m[1](L), b = m[1](prev[2]); return '<tr><td>' + m[0] + '</td><td class="n">' + a + '</td><td class="n">' + b + '</td><td class="n"><b>' + (a - b > 0 ? '+' : '') + (a - b) + '</b></td></tr>'; }).join('') +
    '</tbody></table></div>';
}
function reportDetails(L) {
  if (!L.length) return '';
  return '<div class="card scroll report-details"><h2>تفصیلی اندراجات (' + L.length + ')</h2><table><thead><tr><th>تاریخ</th><th>صوبہ / ڈویژن</th><th>ٹاسک و عنوان</th><th>پلیٹ فارم</th><th>کوڈ</th><th class="n">تعداد</th><th>حالت</th><th>فالو اپ</th></tr></thead><tbody>' +
    L.slice().sort(function(a, b) { return a.date === b.date ? (a.id || 0) - (b.id || 0) : a.date < b.date ? 1 : -1; }).map(function(e) {
      var loc = locLabel(e);
      return '<tr><td>' + esc(e.date) + '</td><td>' + esc(loc || '—') + '</td><td><div class="mut" style="font-size:.78rem">' + esc(catOf(e)) + (e.routineFrequency ? ' · ' + routineFrequencyLabel(e.routineFrequency) : '') + '</div><b>' + esc(e.heading) + '</b>' + (e.desc ? '<div class="mut">' + esc(e.desc) + '</div>' : '') + (e.fnote ? '<div class="mut">نوٹ: ' + esc(e.fnote) + '</div>' : '') + '</td><td>' + esc(e.platform) + '</td><td>' + esc(e.emp || '—') + '</td><td class="n">' + (Number(e.count) || 1) + '</td><td>' + (e.done ? 'مکمل' : 'باقی') + '</td><td>' + (e.fu ? (e.fdone ? 'مکمل' : esc(e.fdate || 'باقی')) : '—') + '</td></tr>';
    }).join('') +
    '</tbody></table></div>';
}

function vReport() {
  var r = range();
  var validRange = !!(r[0] && r[1] && r[0] <= r[1]), L = validRange ? reportEntries(r) : [], D = L.filter(function(e) { return e.done; });
  var solved = D.reduce(function(a, e) { return a + e.count; }, 0), F = L.filter(function(e) { return e.fu; }), FP = F.filter(function(e) { return !e.fdone; }).length;
  var M = [['day', 'روزانہ'], ['week', 'ہفتہ وار'], ['month', 'ماہانہ'], ['year', 'سالانہ'], ['custom', 'من پسند مدت']];
  var inp = rp.mode === 'custom'
    ? '<div class="row"><div><label>آغاز</label><input type="date" value="' + esc(rp.start) + '" onchange="setR(\'start\',this.value)"></div><div><label>اختتام</label><input type="date" value="' + esc(rp.end) + '" onchange="setR(\'end\',this.value)"></div></div>'
    : rp.mode === 'month' ? '<input type="month" value="' + rp.month + '" onchange="setR(\'month\',this.value)">'
    : rp.mode === 'year' ? '<input type="number" min="2020" max="2100" value="' + rp.year + '" onchange="setR(\'year\',this.value)">'
    : '<input type="date" value="' + rp.date + '" onchange="setR(\'date\',this.value)">';
  var per = '';
  if (rp.mode === 'week' || rp.mode === 'month') per = tbl('تاریخ وار', grp(L, function(e) { return e.date; }).sort(function(a, b) { return a[0] < b[0] ? -1 : 1; }), 'تاریخ');
  if (rp.mode === 'year') per = tbl('ماہ وار', grp(L, function(e) { return MN[+e.date.slice(5, 7) - 1]; }).sort(function(a, b) { return MN.indexOf(a[0]) - MN.indexOf(b[0]); }), 'ماہ');

  var availablePlatforms = reportPlatforms();
  var provDivs = rp.prov ? divsOf(rp.prov) : [].concat.apply([], S.provs.map(function(p) { return p.divs; }));
  var filters = '<div class="card noprint report-filters"><h2>🔍 رپورٹ فلٹرز (صوبہ، ڈویژن اور ٹاسک)</h2><div class="row">' +
    '<div><label>صوبہ</label><select onchange="setR(\'prov\',this.value)"><option value="">تمام صوبے</option>' + S.provs.map(function(p) { return '<option value="' + esc(p.name) + '"' + (rp.prov === p.name ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') + '</select></div>' +
    '<div><label>ڈویژن</label><select onchange="setR(\'div\',this.value)"><option value="">تمام ڈویژنز</option>' + provDivs.map(function(d) { return '<option value="' + esc(d) + '"' + (rp.div === d ? ' selected' : '') + '>' + esc(d) + '</option>'; }).join('') + '</select></div>' +
    '<div><label>ٹاسک</label><select onchange="setR(\'cat\',this.value)"><option value="">تمام ٹاسک</option>' + S.cats.map(function(c) { return '<option value="' + esc(c.name) + '"' + (rp.cat === c.name ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</select></div>' +
    '<div><label>دورانیہ</label><select onchange="setR(\'frequency\',this.value)"><option value="">تمام دورانیے</option>' + ROUTINE_FREQUENCIES.map(function(item) { return '<option value="' + item.id + '"' + (rp.frequency === item.id ? ' selected' : '') + '>' + item.label + '</option>'; }).join('') + '</select></div>' +
    '<div><label>پلیٹ فارم</label><select onchange="setR(\'platform\',this.value)"><option value="">تمام پلیٹ فارم</option>' + availablePlatforms.map(function(p) { return '<option value="' + esc(p) + '"' + (rp.platform === p ? ' selected' : '') + '>' + esc(p) + '</option>'; }).join('') + '</select></div>' +
    '<div><label>ملازم کوڈ</label><input value="' + esc(rp.emp) + '" placeholder="کوڈ..." onchange="setR(\'emp\',this.value)"></div>' +
    '<div><label>حالت</label><select onchange="setR(\'status\',this.value)"><option value="all"' + (rp.status === 'all' ? ' selected' : '') + '>تمام</option><option value="done"' + (rp.status === 'done' ? ' selected' : '') + '>مکمل</option><option value="pending"' + (rp.status === 'pending' ? ' selected' : '') + '>باقی</option></select></div></div></div>';

  var printHeader = '<div class="print-header"><div class="print-header-top"><div><h1 class="print-title">روزانہ ورک لوڈ کارکردگی رپورٹ</h1><div class="print-subtitle">Daily Diary · آفیشل کارکردگی جائزہ</div></div><div class="print-subtitle">تاریخِ پرنٹ: ' + fmt(today) + '</div></div>' +
    '<div class="print-meta"><span><b>مدت:</b> ' + esc(r[2]) + '</span>' +
    (rp.prov ? '<span><b>صوبہ:</b> ' + esc(rp.prov) + '</span>' : '<span><b>صوبہ:</b> تمام صوبے</span>') +
    (rp.div ? '<span><b>ڈویژن:</b> ' + esc(rp.div) + '</span>' : '') +
    (rp.cat ? '<span><b>ٹاسک:</b> ' + esc(rp.cat) + '</span>' : '') +
    (rp.platform ? '<span><b>پلیٹ فارم:</b> ' + esc(rp.platform) + '</span>' : '') +
    (rp.emp ? '<span><b>ملازم کوڈ:</b> ' + esc(rp.emp) + '</span>' : '') +
    '</div></div>';

  var printFooter = '<div class="print-footer"><div class="print-sign">تیار کردہ (رپورٹنگ آفیسر)</div><div class="print-sign">تصدیق کنندہ (نگران / افسرِ اعلیٰ)</div></div>';

  return '<div class="report-layout">' + printHeader + '<h1>رپورٹ و تجزیہ</h1><div class="report-controls"><div class="tabs noprint report-tabs">' + M.map(function(m) { return '<button class="' + (rp.mode === m[0] ? 'on' : '') + '" onclick="rp.mode=\'' + m[0] + '\';render()">' + m[1] + '</button>'; }).join('') + '</div><div class="noprint report-period">' + inp + '</div>' + filters + '</div>' +
    (!validRange ? '<div class="card" id="msg">تاریخ کی حد درست نہیں۔ آغاز کی تاریخ اختتام سے پہلے رکھیں۔</div>' : '') +
    '<div class="report-period-label">📅 منتخب مدت: ' + r[2] + (rp.prov ? ' · صوبہ: ' + rp.prov : '') + (rp.div ? ' · ڈویژن: ' + rp.div : '') + '</div><div class="report-summary"><div class="stats"><div><b>' + L.length + '</b>کل ٹاسک</div><div><b>' + D.length + '</b>مکمل</div><div><b>' + solved + '</b>حل شدہ مسائل</div></div>' +
    '<div class="card follow-summary">فالو اپ: کل <b>' + F.length + '</b> · باقی <b>' + FP + '</b> · غیر مکمل ٹاسک <b>' + (L.length - D.length) + '</b></div></div>' +
    '<div class="report-breakdowns">' + per +
    tbl('صوبہ وار کارکردگی', grp(L.filter(function(e) { return e.prov; }), function(e) { return e.prov; }), 'صوبہ') +
    tbl('ڈویژن وار کارکردگی', grp(L.filter(function(e) { return e.div; }), function(e) { return e.prov ? e.div + ' (' + e.prov + ')' : e.div; }), 'ڈویژن') +
    tbl('ٹاسک کے مطابق', grp(L, catOf), 'ٹاسک') +
    tbl('عنوان کے مطابق', grp(L, function(e) { return e.heading; }), 'عنوان') +
    tbl('پلیٹ فارم کے مطابق', grp(L, function(e) { return e.platform; }), 'پلیٹ فارم') +
    tbl('ملازم کوڈ کے مطابق', grp(L.filter(function(e) { return e.emp; }), function(e) { return e.emp; }).slice(0, 15), 'کوڈ') + '</div>' +
    (validRange ? (function() { var prior = previousRange(r), prev = reportEntries(prior); return compareReport(L, [prior[0], prior[1], prev], r[2]); })() : '') + reportDetails(L) + (L.length || !validRange ? '' : '<div class="card empty">اس مدت میں کوئی ریکارڈ نہیں۔</div>') +
    '<div class="row noprint report-export"><button class="p" onclick="exportXlsx()">📊 ایکسل (Excel) ڈاؤنلوڈ</button><button class="p" onclick="window.print()">🖨️ مکمل PDF / پرنٹ رپورٹ</button><div class="mut">PDF محفوظ کرنے کے لیے پرنٹ ونڈو میں Save as PDF منتخب کریں۔</div></div>' + printFooter + '</div>';
}

function dragSetting(event, type, ci, ii) {
  sortDrag = { type: type, ci: ci, index: type === 'item' ? ii : ci };
  if (event.dataTransfer) { event.dataTransfer.effectAllowed = 'move'; event.dataTransfer.setData('text/plain', 'daily-dairy-sort'); }
}
function dropSetting(event, type, ci, ii) {
  event.preventDefault();
  if (!sortDrag) return;
  if (sortDrag.type !== type || (type === 'item' && sortDrag.ci !== ci)) { sortDrag = null; return; }
  var openName = type === 'category' && openCat !== null && S.cats[openCat] ? S.cats[openCat].name : null;
  var list = type === 'category' ? S.cats : type === 'platform' ? S.platforms : S.cats[ci].items, from = sortDrag.index, to = type === 'item' ? ii : ci;
  if (from === to) { sortDrag = null; return; }
  var item = list.splice(from, 1)[0];
  list.splice(to, 0, item);
  sortDrag = null;
  if (type === 'item') openCat = ci;
  else if (type === 'category') openCat = openName ? S.cats.findIndex(function(c) { return c.name === openName; }) : null;
  save();
  render();
  toast('ترتیب محفوظ ہو گئی');
}
function sortSettings(type, ci) {
  var openName = type === 'category' && openCat !== null && S.cats[openCat] ? S.cats[openCat].name : null;
  var list = type === 'category' ? S.cats : type === 'platform' ? S.platforms : S.cats[ci].items;
  var collator = new Intl.Collator('ur', { numeric: true, sensitivity: 'base' });
  list.sort(function(a, b) { return collator.compare(type === 'category' ? a.name : a, type === 'category' ? b.name : b); });
  if (type === 'item') openCat = ci;
  else if (type === 'category') openCat = openName ? S.cats.findIndex(function(c) { return c.name === openName; }) : null;
  save();
  render();
  toast('الف ب کے مطابق ترتیب ہو گئی');
}
function startSettingEdit(type, ci, ii) {
  var value = type === 'category' ? S.cats[ci].name : type === 'platform' ? S.platforms[ci] : S.cats[ci].items[ii];
  settingEdit = { key: type + '-' + ci + '-' + ii, value: value };
  if (type === 'item' || type === 'category') openCat = ci;
  msg = '';
  render();
}
function saveSetting(type, ci, ii) {
  var value = $('#settingValue').value.trim();
  if (!value) { msg = 'نام خالی نہیں ہو سکتا۔'; render(); return; }
  if (type === 'category') {
    var c = S.cats[ci], old = c.name;
    if (S.cats.some(function(x, i) { return i !== ci && x.name === value; })) { msg = 'اس نام کا ٹاسک پہلے سے موجود ہے۔'; render(); return; }
    if (rp.cat === old) rp.cat = value;
    S.entries.forEach(function(e) { if (e.cat === old || (!e.cat && catOf(e) === old)) e.cat = value; });
    S.routines.forEach(function(routine) { if (routine.cat === old) routine.cat = value; });
    c.name = value;
  } else if (type === 'item') {
    var cat = S.cats[ci], oldHeading = cat.items[ii], oldCat = cat.name;
    if (cat.items.some(function(x, i) { return i !== ii && x === value; })) { msg = 'یہ عنوان اس ٹاسک میں پہلے سے موجود ہے۔'; render(); return; }
    S.entries.forEach(function(e) { if (e.heading === oldHeading && (e.cat === oldCat || (!e.cat && catOf(e) === oldCat))) e.heading = value; });
    S.routines.forEach(function(routine) { if (routine.heading === oldHeading && routine.cat === oldCat) routine.heading = value; });
    cat.items[ii] = value;
  } else {
    var oldPlatform = S.platforms[ci];
    if (S.platforms.some(function(x, i) { return i !== ci && x === value; })) { msg = 'یہ پلیٹ فارم پہلے سے موجود ہے۔'; render(); return; }
    S.platforms[ci] = value;
    if (rp.platform === oldPlatform) rp.platform = value;
    S.entries.forEach(function(e) { if (e.platform === oldPlatform) e.platform = value; });
  }
  settingEdit = null;
  msg = '';
  save();
  render();
  toast('ترمیم محفوظ ہو گئی');
}
function deleteSetting(type, ci, ii) {
  var key = 'delete-' + type + '-' + ci + '-' + ii;
  if (delId !== key) { delId = key; if (type === 'item' || type === 'category') openCat = ci; render(); setTimeout(function() { if (delId === key) { delId = null; render(); } }, 3000); return; }
  if (type === 'category') {
    if (S.cats.length < 2) { msg = 'کم از کم ایک ٹاسک ضروری ہے۔'; delId = null; render(); return; }
    if (S.routines.some(function(routine) { return !routine.deleted && routine.cat === S.cats[ci].name; })) {
      msg = 'اس ٹاسک کے روٹین پہلے منتقل یا حذف کریں۔'; delId = null; render(); return;
    }
    var removedCat = S.cats.splice(ci, 1)[0];
    if (rp.cat === removedCat.name) rp.cat = '';
    if (lastCat === removedCat.name) lastCat = S.cats[0].name;
    openCat = null;
  } else if (type === 'item') {
    if (S.routines.some(function(routine) { return !routine.deleted && routine.cat === S.cats[ci].name && routine.heading === S.cats[ci].items[ii]; })) {
      msg = 'اس عنوان کا روٹین پہلے حذف کریں یا دوسرا عنوان منتخب کریں۔'; delId = null; render(); return;
    }
    S.cats[ci].items.splice(ii, 1);
    openCat = ci;
  }
  else {
    if (S.platforms.length < 2) { msg = 'کم از کم ایک پلیٹ فارم ضروری ہے۔'; delId = null; render(); return; }
    var removed = S.platforms.splice(ci, 1)[0];
    if (rp.platform === removed) rp.platform = '';
  }
  delId = null;
  settingEdit = null;
  save();
  render();
}
function settingControl(type, ci, ii, value) {
  var key = type + '-' + ci + '-' + ii, delKey = 'delete-' + key;
  if (settingEdit && settingEdit.key === key) return '<div class="row"><input id="settingValue" value="' + esc(settingEdit.value) + '" onkeydown="if(event.key===\'Enter\')saveSetting(\'' + type + '\',' + ci + ',' + ii + ')"><button class="p s" onclick="saveSetting(\'' + type + '\',' + ci + ',' + ii + ')">محفوظ</button><button class="s" onclick="settingEdit=null;render()">منسوخ</button></div>';
  var handle = type === 'category' ? '' : '<span class="drag-handle" draggable="true" ondragstart="dragSetting(event,\'' + type + '\',' + ci + ',' + ii + ')" title="کھینچ کر ترتیب بدلیں" aria-label="کھینچ کر ترتیب بدلیں">⠿</span>';
  return '<div class="row it setting-sort-row" ondragover="event.preventDefault()" ondrop="dropSetting(event,\'' + type + '\',' + ci + ',' + ii + ')">' + handle + '<span>' + esc(value) + '</span><button class="s" onclick="startSettingEdit(\'' + type + '\',' + ci + ',' + ii + ')">ترمیم</button><button class="s d" onclick="deleteSetting(\'' + type + '\',' + ci + ',' + ii + ')">' + (delId === delKey ? 'پکا حذف؟' : 'حذف') + '</button></div>';
}
function addL(k) { var i = $('#n' + k), v = i.value.trim(); if (v && S[k].indexOf(v) < 0) { S[k].push(v); save(); } render(); }
function addC() { var v = $('#ncat').value.trim(); if (v && !S.cats.some(function(c) { return c.name === v; })) { S.cats.push({ name: v, items: [] }); save(); } render(); }
function addI(ci) { var v = $('#ni' + ci).value.trim(); if (v && S.cats[ci].items.indexOf(v) < 0) { S.cats[ci].items.push(v); save(); } openCat = ci; render(); }

function addProv() { var v = $('#nprov').value.trim(); if (v && !S.provs.some(function(p) { return p.name === v; })) { S.provs.push({ name: v, divs: [] }); save(); } render(); }
function delProv(pi) {
  var key = 'del-prov-' + pi;
  if (delId !== key) { delId = key; render(); setTimeout(function() { if (delId === key) { delId = null; render(); } }, 3000); return; }
  S.provs.splice(pi, 1);
  delId = null;
  openProv = null;
  save();
  render();
}
function addDiv(pi) { var v = $('#ndiv' + pi).value.trim(); if (v && S.provs[pi].divs.indexOf(v) < 0) { S.provs[pi].divs.push(v); save(); } openProv = pi; render(); }
function delDiv(pi, di) {
  var key = 'del-div-' + pi + '-' + di;
  if (delId !== key) { delId = key; openProv = pi; render(); setTimeout(function() { if (delId === key) { delId = null; render(); } }, 3000); return; }
  S.provs[pi].divs.splice(di, 1);
  delId = null;
  openProv = pi;
  save();
  render();
}

function restoreD() {
  CATS.forEach(function(d) {
    var c = S.cats.find(function(x) { return x.name === d.name; });
    if (!c) S.cats.push(JSON.parse(JSON.stringify(d)));
    else d.items.forEach(function(i) { if (c.items.indexOf(i) < 0) c.items.push(i); });
  });
  PROVS.forEach(function(d) {
    var p = S.provs.find(function(x) { return x.name === d.name; });
    if (!p) S.provs.push(JSON.parse(JSON.stringify(d)));
    else d.divs.forEach(function(i) { if (p.divs.indexOf(i) < 0) p.divs.push(i); });
  });
  S.platforms = DEF.platforms.slice();
  save();
  render();
  toast('ڈیفالٹ ٹاسک اور صوبے بحال ہو گئے');
}

function vSet() {
  return '<div class="settings-layout"><h1>ترتیبات</h1><div class="card settings-actions"><h2>ٹاسک اور عنوانات</h2><div class="mut">⠿ کو پکڑ کر ترتیب بدلیں، یا الف ب کا بٹن دبائیں۔</div><div class="row" style="margin:6px 0"><input id="ncat" placeholder="نیا ٹاسک / زمرہ"><button class="p" style="flex:none" onclick="addC()">شامل کریں</button><button class="s" onclick="sortSettings(\'category\',0)">ٹاسک الف ب ترتیب</button></div><button class="s" onclick="restoreD()">ڈیفالٹ ٹاسک و صوبے بحال کریں</button><div>' + esc(msg) + '</div></div>' +
    '<div class="settings-categories">' + S.cats.map(function(c, ci) { return '<details class="card setting-category" ondragover="event.preventDefault()" ondrop="dropSetting(event,\'category\',' + ci + ',0)" ' + (openCat === ci ? 'open' : '') + '><summary><span class="drag-handle" draggable="true" ondragstart="dragSetting(event,\'category\',' + ci + ',0)" title="کھینچ کر ترتیب بدلیں" aria-label="کھینچ کر ترتیب بدلیں">⠿</span><b>' + esc(c.name) + '</b> <span class="mut">(' + c.items.length + ')</span></summary>' + settingControl('category', ci, 0, c.name) + c.items.map(function(x, ii) { return settingControl('item', ci, ii, x); }).join('') + '<div class="row settings-add-item" style="margin-top:6px"><input id="ni' + ci + '" placeholder="نیا عنوان" onkeydown="if(event.key===\'Enter\')addI(' + ci + ')"><button class="p s" onclick="addI(' + ci + ')">شامل</button><button class="s" onclick="sortSettings(\'item\',' + ci + ')">عنوانات الف ب ترتیب</button></div></details>'; }).join('') + '</div>' +

    '<div class="settings-tools">' +
    '<div class="card"><h2>📍 صوبے اور ڈویژنز</h2><div class="mut">رپورٹنگ کے لیے صوبے اور ان کے ماتحت ڈویژنز یہاں سے منظم کریں۔</div><div class="row" style="margin:8px 0"><input id="nprov" placeholder="نیا صوبہ (مثلاً پنجاب)"><button class="p s" onclick="addProv()">شامل کریں</button></div>' +
    S.provs.map(function(p, pi) { return '<details class="setting-category" style="border-bottom:1px solid var(--line);padding:6px 0" ' + (openProv === pi ? 'open' : '') + '><summary><b>' + esc(p.name) + '</b> <span class="mut">(' + p.divs.length + ' ڈویژن)</span></summary><div class="row it"><span><b>' + esc(p.name) + '</b></span><button class="s d" onclick="delProv(' + pi + ')">' + (delId === 'del-prov-' + pi ? 'پکا حذف؟' : 'صوبہ حذف') + '</button></div>' + p.divs.map(function(d, di) { return '<div class="row it"><span>' + esc(d) + '</span><button class="s d" onclick="delDiv(' + pi + ',' + di + ')">' + (delId === 'del-div-' + pi + '-' + di ? 'پکا حذف؟' : 'حذف') + '</button></div>'; }).join('') + '<div class="row" style="margin-top:6px"><input id="ndiv' + pi + '" placeholder="نیا ڈویژن (مثلاً ملتان)" onkeydown="if(event.key===\'Enter\')addDiv(' + pi + ')"><button class="p s" onclick="addDiv(' + pi + ')">ڈویژن شامل</button></div></details>'; }).join('') + '</div>' +

    '<div class="card"><h2>پلیٹ فارم</h2><div class="row"><input id="nplatforms" placeholder="نیا نام لکھیں" onkeydown="if(event.key===\'Enter\')addL(\'platforms\')"><button class="p" onclick="addL(\'platforms\')">شامل کریں</button><button class="s" onclick="sortSettings(\'platform\',0)">الف ب ترتیب</button></div>' + S.platforms.map(function(x, i) { return settingControl('platform', i, 0, x); }).join('') + '</div>' +
    '<div class="card"><h2>بیک اپ</h2><div class="mut">Sync حالت: <span class="sync-status' + (syncState === 'error' ? ' error' : '') + '" id="sync-status-settings" role="status" title="' + esc(syncDetail || syncLabel()) + '">' + syncLabel() + '</span></div><div class="mut">ڈیٹا اسی براؤزر میں محفوظ رہتا ہے اور Firebase Realtime Database کے ساتھ sync ہوتا ہے۔</div><textarea id="bk" placeholder="بیک اپ یہاں آئے گا یا بحال کرنے کے لیے یہاں پیسٹ کریں"></textarea><div class="row" style="margin-top:6px"><button onclick="$(\'#bk\').value=JSON.stringify(S)">بیک اپ دکھائیں</button><button onclick="rest()">بیک اپ بحال کریں</button></div></div></div></div>';
}

function rest() {
  try {
    var o = JSON.parse($('#bk').value);
    if (!Array.isArray(o.entries)) throw 0;
    S = normalizeState(o);
    save();
    msg = 'بحال ہو گیا۔';
  } catch (e) { msg = 'بیک اپ درست نہیں۔'; }
  render();
}

function render() {
  var fp = S.entries.filter(function(e) { return e.fu && !e.fdone; }).length;
  $('#app').innerHTML = { today: vToday, search: vSearch, follow: vFollow, report: vReport, set: vSet, routines: vRoutines }[tab]();
  $('#nav').innerHTML =
    '<div class="nav-brand"><div class="logo-badge">📒</div><div class="nav-brand-text"><b>روزانہ ورک لوڈ ٹریکر</b><span>DAILY DIARY</span></div></div>' +
    '<div class="nav-links">' + [['today', '<i>📅</i>آج'], ['search', '<i>🔍</i>تلاش'], ['routines', '<i>🔁</i>روٹین'], ['follow', '<i>🔔</i>فالو اپ' + (fp ? ' (' + fp + ')' : '')], ['report', '<i>📊</i>رپورٹ'], ['set', '<i>⚙️</i>ترتیبات']].map(function(t) { return '<button class="' + (tab === t[0] ? 'on' : '') + '" onclick="go(\'' + t[0] + '\')">' + t[1] + '</button>'; }).join('') + '</div>' +
    '<div class="nav-actions"><span class="sync-status' + (syncState === 'error' ? ' error' : '') + '" id="sync-status" role="status" title="' + esc(syncDetail || syncLabel()) + '">' + syncLabel() + '</span><button class="theme-btn" onclick="toggleTheme()" aria-label="تھیم بدلیں" title="لائٹ / ڈارک تھیم">' + (curDark() ? '☀️' : '🌙') + '</button></div>' +
    '<button class="theme-btn" onclick="toggleTheme()" aria-label="تھیم بدلیں">' + (curDark() ? '☀️' : '🌙') + '</button>';
  if (tab === 'today') filterToday(todaySearch);
  if (tab === 'search') filterAllSearch();
}

function repRows(L) {
  return L.slice().sort(function(a, b) { return a.date < b.date ? -1 : 1; }).map(function(e) {
    return { 'تاریخ': e.date, 'صوبہ': e.prov || '', 'ڈویژن': e.div || '', 'ٹاسک': catOf(e), 'دورانیہ': e.routineFrequency ? routineFrequencyLabel(e.routineFrequency) : '', 'عنوان': e.heading, 'پلیٹ فارم': e.platform, 'ملازم کوڈ': e.emp, 'تعداد': e.count, 'تفصیل': e.desc, 'حالت': e.done ? 'مکمل' : 'باقی', 'فالو اپ': e.fu ? (e.fdone ? 'مکمل' : 'باقی') : '', 'فالو اپ تاریخ': e.fu ? e.fdate : '', 'فالو اپ نوٹ': e.fnote || '' };
  });
}
function sumRows(L, fn) { return grp(L, fn).map(function(x) { return { 'نام': x[0], 'کل': x[1].t, 'مکمل': x[1].d, 'حل شدہ مسائل': x[1].c }; }); }
function compareRows(L, prev) {
  var metrics = [
    ['کل اندراجات', function(x) { return x.length; }],
    ['مکمل اندراجات', function(x) { return x.filter(function(e) { return e.done; }).length; }],
    ['حل شدہ مسائل', function(x) { return x.filter(function(e) { return e.done; }).reduce(function(a, e) { return a + (Number(e.count) || 0); }, 0); }],
    ['زیر التوا فالو اپ', function(x) { return x.filter(function(e) { return e.fu && !e.fdone; }).length; }]
  ];
  return metrics.map(function(m) { var current = m[1](L), previous = m[1](prev); return { 'پیمانہ': m[0], 'موجودہ مدت': current, 'پچھلی مدت': previous, 'فرق': current - previous }; });
}
function exportXlsx() {
  var r = range(), name = 'report_' + rp.mode + '_' + r[0];
  if (!r[0] || !r[1] || r[0] > r[1]) { alert_('تاریخ کی حد درست نہیں۔ آغاز کی تاریخ اختتام سے پہلے رکھیں۔'); return; }
  var L = reportEntries(r);
  if (!L.length) { alert_('اس مدت میں کوئی ریکارڈ نہیں۔'); return; }
  if (!window.XLSX) {
    var rows = repRows(L), k = Object.keys(rows[0]), q = function(v) { return '"' + String(v).replace(/"/g, '""') + '"'; };
    var csv = '\uFEFF' + k.map(q).join(',') + '\n' + rows.map(function(x) { return k.map(function(c) { return q(x[c]); }).join(','); }).join('\n');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = name + '.csv';
    a.click();
    return;
  }
  var wb = XLSX.utils.book_new();
  var prior = previousRange(r), prev = reportEntries(prior);
  [['اندراجات', repRows(L)], ['صوبہ وار', sumRows(L.filter(function(e) { return e.prov; }), function(e) { return e.prov; })], ['ڈویژن وار', sumRows(L.filter(function(e) { return e.div; }), function(e) { return e.prov ? e.div + ' (' + e.prov + ')' : e.div; })], ['ٹاسک وار', sumRows(L, catOf)], ['عنوان وار', sumRows(L, function(e) { return e.heading; })], ['پلیٹ فارم وار', sumRows(L, function(e) { return e.platform; })], ['ملازم کوڈ وار', sumRows(L.filter(function(e) { return e.emp; }), function(e) { return e.emp; })], ['مدت کا موازنہ', compareRows(L, prev)]].forEach(function(s) {
    if (s[1].length) XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(s[1]), s[0]);
  });
  wb.Workbook = { Views: [{ RTL: true }] };
  XLSX.writeFile(wb, name + '.xlsx');
}
function alert_(t) { msg = t; render(); }
render();
initFirebaseSync();