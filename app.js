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
  document.querySelectorAll('.theme-btn').forEach(function(button){
    button.innerHTML=icon(curDark()?'sun':'moon')+(button.closest('.nav')?'<span>'+(curDark()?'لائٹ موڈ':'ڈارک موڈ')+'</span>':'');
  });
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

var DEF = {
  cats: CATS,
  provs: PROVS,
  platforms: ['واٹس ایپ', 'جی میل', 'فون کال', 'دیگر'],
  entries: [],
  routines: [],
  workload: { capacityMinutes: 9600, metrics: [], actions: [], categoryLabels: {}, taskCategories: {} }
};
var WORK_CATEGORIES = ['core', 'support', 'coordination', 'admin', 'non-value'];
var WORK_CATEGORY_LABELS = {
  core: 'بنیادی کام',
  support: 'سپورٹ کام',
  coordination: 'کوآرڈینیشن',
  admin: 'انتظامی کام',
  'non-value': 'غیر ضروری / دوبارہ کام'
};
var FREQUENCY_PERIODS = [
  { id: 'daily', label: 'روزانہ' },
  { id: 'weekly', label: 'ہفتہ وار' },
  { id: 'monthly', label: 'ماہانہ' },
  { id: 'yearly', label: 'سالانہ' }
];
var S = {};
try { S = JSON.parse(localStorage.getItem('wt1')) || {}; } catch (e) {}

function validISODate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  var parts = value.split('-').map(Number), date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.getFullYear() === parts[0] && date.getMonth() === parts[1] - 1 && date.getDate() === parts[2];
}
function validMonth(value) {
  return typeof value === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
}
function isDangerousKey(k) {
  return k === '__proto__' || k === 'constructor' || k === 'prototype';
}
function safeText(v, maxLen) {
  if (typeof v === 'string') return v.slice(0, maxLen || 4000);
  if (typeof v === 'number' && Number.isFinite(v)) return String(v);
  return '';
}
function safeId(v, fallback) {
  return typeof v === 'number' && Number.isSafeInteger(v) && v > 0 ? v : fallback;
}
function safeBool(v) {
  return v === true;
}
function normalizeState(state) {
  var source = state && typeof state === 'object' && !Array.isArray(state) ? state : {};
  var modern = Number(source.schemaVersion) >= 3;
  var result = JSON.parse(JSON.stringify(DEF));
  result.schemaVersion = 3;
  if (modern) {
    ['cats', 'provs', 'platforms', 'entries', 'routines'].forEach(function(key) {
      if (source[key] == null) result[key] = [];
    });
  }
  result.cats = Array.isArray(source.cats)
    ? source.cats.filter(function(c) { return c && typeof c === 'object' && !Array.isArray(c) && typeof c.name === 'string' && c.name.trim(); }).map(function(c) {
      return {
        name: c.name.trim().slice(0, 300),
        items: Array.isArray(c.items) ? Array.from(new Set(c.items.filter(function(h) { return typeof h === 'string' && h.trim(); }).map(function(h) { return h.trim().slice(0, 300); }))) : []
      };
    })
    : (modern && source.cats == null ? [] : JSON.parse(JSON.stringify(CATS)));

  if (!Array.isArray(source.provs)) {
    result.provs = modern && source.provs == null ? [] : JSON.parse(JSON.stringify(PROVS));
  } else {
    result.provs = source.provs.filter(function(p) { return p && typeof p === 'object' && !Array.isArray(p) && typeof p.name === 'string' && p.name.trim(); }).map(function(p) {
      return {
        name: p.name.trim().slice(0, 200),
        divs: Array.isArray(p.divs) ? Array.from(new Set(p.divs.filter(function(d) { return typeof d === 'string' && d.trim(); }).map(function(d) { return d.trim().slice(0, 200); }))) : []
      };
    });
  }

  if (!Array.isArray(source.platforms)) result.platforms = modern && source.platforms == null ? [] : DEF.platforms.slice();
  else result.platforms = Array.from(new Set(source.platforms.filter(function(p) { return typeof p === 'string' && p.trim(); }).map(function(p) { return p.trim().slice(0, 120); })));

  var seenEntryIds = new Set();
  result.entries = Array.isArray(source.entries)
    ? source.entries.filter(function(e) { return e && typeof e === 'object' && !Array.isArray(e) && validISODate(e.date); }).map(function(e, index) {
      var id = safeId(typeof e.id === 'number' ? e.id : (typeof e.id === 'string' && /^\d+$/.test(e.id.trim()) ? Number(e.id.trim()) : NaN), Date.now() + index);
      while (seenEntryIds.has(id)) id++;
      seenEntryIds.add(id);
      var item = {
        id: id,
        date: e.date,
        cat: safeText(e.cat, 300),
        heading: safeText(e.heading, 300),
        platform: safeText(e.platform, 120),
        prov: safeText(e.prov, 200),
        div: safeText(e.div, 200),
        emp: safeText(e.emp, 120),
        desc: safeText(e.desc, 2000),
        count: positiveCount(e.count),
        done: safeBool(e.done),
        fu: safeBool(e.fu),
        fdate: validISODate(e.fdate) ? e.fdate : '',
        fdone: safeBool(e.fdone),
        fnote: safeText(e.fnote, 1000)
      };
      if (e.archivedTask === true) item.archivedTask = true;
      if (WORK_CATEGORIES.indexOf(e.workCategory) >= 0) item.workCategory = e.workCategory;
      if (e.standardMinutes != null && Number.isFinite(Number(e.standardMinutes)) && Number(e.standardMinutes) >= 0) item.standardMinutes = Number(e.standardMinutes);
      if (e.frequency != null && Number.isFinite(Number(e.frequency)) && Number(e.frequency) >= 0) item.frequency = Number(e.frequency);
      if (['daily', 'weekly', 'monthly', 'yearly'].indexOf(e.frequencyPeriod) >= 0) item.frequencyPeriod = e.frequencyPeriod;
      if (e.workloadMinutes != null && Number.isFinite(Number(e.workloadMinutes)) && Number(e.workloadMinutes) >= 0) item.workloadMinutes = Number(e.workloadMinutes);
      if (e.actualMinutes != null && Number.isFinite(Number(e.actualMinutes)) && Number(e.actualMinutes) >= 0) item.actualMinutes = Number(e.actualMinutes);
      if (typeof e.routineId === 'number' && Number.isSafeInteger(e.routineId) && e.routineId > 0) item.routineId = e.routineId;
      if (['daily', 'weekly', 'monthly', 'yearly'].indexOf(e.routineFrequency) >= 0) item.routineFrequency = e.routineFrequency;
      return item;
    })
    : [];

  var seenRoutineIds = new Set();
  result.routines = Array.isArray(source.routines)
    ? source.routines.filter(function(r) {
      return r && typeof r === 'object' && !Array.isArray(r) && typeof r.id === 'number' && Number.isSafeInteger(r.id) && r.id > 0 &&
        typeof r.cat === 'string' && typeof r.heading === 'string' &&
        ['daily', 'weekly', 'monthly', 'yearly'].indexOf(r.frequency) >= 0 &&
        validISODate(r.startDate) &&
        (r.frequency !== 'weekly' || (Array.isArray(r.weekdays) && r.weekdays.some(function(day) { return Number.isInteger(day) && day >= 0 && day <= 6; }))) &&
        ((r.frequency !== 'monthly' && r.frequency !== 'yearly') || (Number.isInteger(Number(r.dayOfMonth)) && Number(r.dayOfMonth) >= 1 && Number(r.dayOfMonth) <= 31)) &&
        (r.frequency !== 'yearly' || (Number.isInteger(Number(r.month)) && Number(r.month) >= 1 && Number(r.month) <= 12));
    }).map(function(r, index) {
      var rid = r.id;
      while (seenRoutineIds.has(rid)) rid++;
      seenRoutineIds.add(rid);
      var out = {
        id: rid,
        cat: safeText(r.cat, 300),
        heading: safeText(r.heading, 300),
        frequency: r.frequency,
        startDate: r.startDate,
        weekdays: Array.isArray(r.weekdays) ? Array.from(new Set(r.weekdays.filter(function(day) { return Number.isInteger(day) && day >= 0 && day <= 6; }))) : [],
        month: r.frequency === 'yearly' ? Number(r.month) : null,
        dayOfMonth: r.frequency === 'monthly' || r.frequency === 'yearly' ? Number(r.dayOfMonth) : null
      };
      if (r.deleted === true) out.deleted = true;
      return out;
    })
    : [];

  var workload = source.workload && typeof source.workload === 'object' && !Array.isArray(source.workload) ? source.workload : {};
  var rawLabels = workload.categoryLabels && typeof workload.categoryLabels === 'object' && !Array.isArray(workload.categoryLabels) ? workload.categoryLabels : {};
  var categoryLabels = {};
  WORK_CATEGORIES.forEach(function(k) {
    var val = rawLabels[k];
    categoryLabels[k] = typeof val === 'string' && val.trim() ? val.trim().slice(0, 120) : WORK_CATEGORY_LABELS[k];
  });
  var seenActionIds = new Set();
  result.workload = {
    capacityMinutes: workload.capacityMinutes != null && Number.isFinite(Number(workload.capacityMinutes)) ? Math.max(0, Number(workload.capacityMinutes)) : 9600,
    metrics: Array.isArray(workload.metrics)
      ? workload.metrics.filter(function(metric) {
        return metric && typeof metric === 'object' && !Array.isArray(metric) && typeof metric.cat === 'string' &&
          typeof metric.heading === 'string' &&
          Number.isFinite(Number(metric.standardMinutes)) && Number(metric.standardMinutes) >= 0 &&
          Number.isFinite(Number(metric.frequency)) && Number(metric.frequency) >= 0 &&
          ['daily', 'weekly', 'monthly', 'yearly'].indexOf(metric.frequencyPeriod) >= 0;
      }).map(function(metric) {
        var out = {
          cat: safeText(metric.cat, 300),
          heading: safeText(metric.heading, 300),
          workCategory: WORK_CATEGORIES.indexOf(metric.workCategory) >= 0 ? metric.workCategory : 'core',
          standardMinutes: Number(metric.standardMinutes) || 0,
          observedMinutes: metric.observedMinutes != null && metric.observedMinutes !== '' && Number.isFinite(Number(metric.observedMinutes)) && Number(metric.observedMinutes) >= 0 ? Number(metric.observedMinutes) : null,
          frequency: Number(metric.frequency) || 0,
          frequencyPeriod: metric.frequencyPeriod || 'monthly'
        };
        if (typeof metric.evidence === 'string' && metric.evidence) out.evidence = metric.evidence.slice(0, 1000);
        if (validISODate(metric.studiedAt)) out.studiedAt = metric.studiedAt;
        return out;
      })
      : [],
    actions: Array.isArray(workload.actions)
      ? workload.actions.filter(function(action) {
        return action && typeof action === 'object' && !Array.isArray(action) && typeof action.id === 'number' &&
          Number.isSafeInteger(action.id) && action.id > 0 &&
          typeof action.title === 'string' && typeof action.status === 'string';
      }).map(function(action) {
        var aid = action.id;
        while (seenActionIds.has(aid)) aid++;
        seenActionIds.add(aid);
        var out = {
          id: aid,
          priority: ['high', 'medium', 'low'].indexOf(action.priority) >= 0 ? action.priority : 'medium',
          title: safeText(action.title, 300),
          action: safeText(action.action, 1000),
          status: ['open', 'in-progress', 'done'].indexOf(action.status) >= 0 ? action.status : 'open',
          month: validMonth(action.month) ? action.month : '',
          cat: safeText(action.cat, 300),
          heading: safeText(action.heading, 300),
          createdAt: validISODate(action.createdAt) ? action.createdAt : ''
        };
        if (validISODate(action.updatedAt)) out.updatedAt = action.updatedAt;
        return out;
      })
      : [],
    categoryLabels: categoryLabels,
    taskCategories: (function() {
      var categories = {};
      if (workload.taskCategories && typeof workload.taskCategories === 'object' && !Array.isArray(workload.taskCategories)) {
        Object.keys(workload.taskCategories).forEach(function(key) {
          if (isDangerousKey(key)) return;
          var val = workload.taskCategories[key];
          if (WORK_CATEGORIES.indexOf(val) < 0) return;
          if (key.indexOf('tc-') === 0) {
            categories[key] = val;
            return;
          }
          var parts = key.split('\u001f');
          if (parts.length === 2) categories[taskCategoryStorageKey(parts[0], parts[1])] = val;
          else {
            var encodedParts = key.split('|');
            if (encodedParts.length === 2) {
              try { categories[taskCategoryStorageKey(decodeURIComponent(encodedParts[0]), decodeURIComponent(encodedParts[1]))] = val; }
              catch (error) {}
            }
          }
        });
      }
      return categories;
    })()
  };
  if (Array.isArray(source.headings) && source.headings.length) {
    result.cats.push({ name: 'دیگر', items: Array.from(new Set(source.headings.filter(function(h) { return typeof h === 'string' && h.trim(); }).map(function(h) { return h.trim().slice(0, 300); }))) });
  }
  // Normalize legacy category-less entries before a heading is renamed or removed.
  result.entries.forEach(function(e) {
    if (!e.cat) {
      var match = result.cats.find(function(c) { return c.items.indexOf(e.heading) >= 0; });
      e.cat = match ? match.name : 'دیگر';
    }
  });
  // One metric per task + heading, even when legacy sync created duplicates.
  var seenMetrics = new Map();
  result.workload.metrics.forEach(function(m) { seenMetrics.set(workloadMetricKey(m.cat, m.heading), m); });
  result.workload.metrics = Array.from(seenMetrics.values());
  result.workload.metrics.forEach(function(m) {
    var key = taskCategoryStorageKey(m.cat, m.heading);
    if (WORK_CATEGORIES.indexOf(result.workload.taskCategories[key]) >= 0) m.workCategory = result.workload.taskCategories[key];
    else result.workload.taskCategories[key] = m.workCategory;
  });
  result.entries.forEach(function(e) {
    if(!result.cats.some(function(c){return c.name===e.cat && c.items.includes(e.heading);})) {
      if(!e.archivedTask) {
        var metric=result.workload.metrics.find(function(m){return m.cat===e.cat&&m.heading===e.heading;});
        if(metric) {
          if(e.standardMinutes==null)e.standardMinutes=metric.standardMinutes;
          if(e.frequency==null)e.frequency=metric.frequency;
          if(!e.frequencyPeriod)e.frequencyPeriod=metric.frequencyPeriod;
          if(!e.workCategory)e.workCategory=metric.workCategory;
        }
      }
      e.archivedTask=true;
    }
  });
  return result;
}
function positiveCount(value) { var n = Number(value); return Number.isSafeInteger(n) && n > 0 ? n : 1; }
function nonnegative(value) { var n = Number(value); return Number.isFinite(n) && n >= 0 ? n : 0; }
try { if (localStorage.getItem('wt1') && !localStorage.getItem('wt1-pre-upgrade-v3')) localStorage.setItem('wt1-pre-upgrade-v3',localStorage.getItem('wt1')); } catch(e) {}
S = normalizeState(S);

var firebaseDb = null, firebaseRef = null, firebaseReady = false, firebaseTimer = null, localChangesPending = false;
var syncState = 'connecting', syncDetail = '', syncMarker = 'wt1-firebase-migrated';
var pendingSyncMarker = 'wt1-firebase-pending', localChangeVersion = 0;
var lastGoodMarker = 'wt1-last-good';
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
function categoryLabel(category) {
  return S.workload.categoryLabels[category] || WORK_CATEGORY_LABELS[category] || category;
}
function workloadMetricKey(cat, heading) { return String(cat || '') + '\u001f' + String(heading || ''); }
function taskCategoryStorageKey(cat, heading) {
  var text = String(cat || '') + '\u001f' + String(heading || '');
  var hash1 = 2166136261, hash2 = 5381;
  for (var i = 0; i < text.length; i++) {
    var code = text.charCodeAt(i);
    hash1 = Math.imul(hash1 ^ code, 16777619);
    hash2 = ((hash2 << 5) - hash2) + code;
    hash2 |= 0;
  }
  return 'tc-' + (hash1 >>> 0).toString(36) + '-' + (hash2 >>> 0).toString(36);
}
function taskWorkCategory(cat, heading) {
  var key = taskCategoryStorageKey(cat, heading), saved = S.workload.taskCategories[key];
  if (WORK_CATEGORIES.indexOf(saved) >= 0) return saved;
  var text = String(cat || '') + ' ' + String(heading || '');
  if (/رپوٹنگ|حاضری|تصدیقات|ریکارڈ|دستاویز|ڈیٹا/.test(text)) return 'admin';
  if (/فالواپ|فالو اپ|یادھانی|یاد دہانی|واٹسپ|واٹس ایپ|کال|میلز/.test(text)) return 'support';
  if (/ہیڈ افس|نگران|شعبہ|کوآرڈینیشن|ملاقات|مشورہ/.test(text)) return 'coordination';
  if (/ڈبلنگ|دوبارہ|غیر ضروری|انتظار/.test(text)) return 'non-value';
  return 'core';
}
function taskCategoryLabel(cat, heading) {
  return categoryLabel(taskWorkCategory(cat, heading));
}
function workloadMetricFor(cat, heading) {
  var key = workloadMetricKey(cat, heading);
  return S.workload.metrics.find(function(metric) {
    return workloadMetricKey(metric.cat, metric.heading) === key;
  }) || { cat: cat, heading: heading, workCategory: taskWorkCategory(cat, heading), standardMinutes: 0, frequency: 0, frequencyPeriod: 'monthly' };
}
function entryMeasurement(entry) {
  var cat = catOf(entry), heading = entry.heading;
  var active = !entry.archivedTask && itemsOf(cat).includes(heading);
  var saved = active && S.workload.metrics.find(function(m) { return m.cat === cat && m.heading === heading; });
  if (saved) return Object.assign({}, saved, { workCategory: taskWorkCategory(cat, heading) });
  return {
    standardMinutes: entry.standardMinutes != null ? nonnegative(entry.standardMinutes) : nonnegative(entry.workloadMinutes)/positiveCount(entry.count),
    frequency: nonnegative(entry.frequency),
    frequencyPeriod: ['daily', 'weekly', 'monthly', 'yearly'].indexOf(entry.frequencyPeriod) >= 0 ? entry.frequencyPeriod : 'monthly',
    workCategory: active ? taskWorkCategory(cat, heading) : (WORK_CATEGORIES.indexOf(entry.workCategory) >= 0 ? entry.workCategory : taskWorkCategory(cat, heading))
  };
}
function projectedFor(metric) {
  return nonnegative(metric.standardMinutes) * nonnegative(metric.frequency) * workloadMonthlyFactor(metric.frequencyPeriod);
}
function monthEntries(month) { return S.entries.filter(function(e) { return e.date.slice(0, 7) === month; }); }
function archiveTaskEntries(cat, heading) {
  S.entries.forEach(function(e) {
    if (!e.archivedTask && catOf(e) === cat && (heading == null || e.heading === heading)) {
      var m = entryMeasurement(e);
      e.cat = cat;
      Object.assign(e, { archivedTask: true, workCategory: m.workCategory, standardMinutes: m.standardMinutes,
        frequency: m.frequency, frequencyPeriod: m.frequencyPeriod, workloadMinutes: workloadMinutesForEntry(e) });
    }
  });
}
function workloadMinutesForEntry(entry) {
  return positiveCount(entry.count) * entryMeasurement(entry).standardMinutes;
}
function actualMinutesForEntry(entry) {
  return entry.actualMinutes != null && Number.isFinite(Number(entry.actualMinutes)) && Number(entry.actualMinutes) >= 0
    ? Number(entry.actualMinutes)
    : workloadMinutesForEntry(entry);
}
function extraMinutesForEntry(entry) {
  return actualMinutesForEntry(entry) - workloadMinutesForEntry(entry);
}
function syncEntryWorkloadFields(entry, metric) {
  entry.workCategory = metric.workCategory;
  entry.standardMinutes = Number(metric.standardMinutes) || 0;
  entry.frequency = Number(metric.frequency) || 0;
  entry.frequencyPeriod = metric.frequencyPeriod || 'monthly';
  entry.workloadMinutes = workloadMinutesForEntry(entry);
  return entry;
}
function workloadMonthlyFactor(period) {
  if (period === 'daily') return 22;
  if (period === 'weekly') return 4.33;
  if (period === 'yearly') return 1 / 12;
  return 1;
}
function workloadTaskMetrics() {
  var keys = Object.create(null), metrics = [];
  S.cats.forEach(function(category) {
    category.items.forEach(function(heading) {
      var key = workloadMetricKey(category.name, heading);
      if (!keys[key]) {
        keys[key] = true;
        metrics.push(workloadMetricFor(category.name, heading));
      }
    });
  });
  return metrics;
}
function saveWorkloadMetric(metric, persist) {
  var key = workloadMetricKey(metric.cat, metric.heading), index = S.workload.metrics.findIndex(function(item) {
    return workloadMetricKey(item.cat, item.heading) === key;
  });
  metric.standardMinutes = Math.max(0, Number(metric.standardMinutes) || 0);
  metric.frequency = Math.max(0, Number(metric.frequency) || 0);
  if (!itemsOf(metric.cat).includes(metric.heading)) return;
  var existing = index >= 0 ? S.workload.metrics[index] : {};
  metric = Object.assign({}, existing, metric);
  S.workload.taskCategories[taskCategoryStorageKey(metric.cat, metric.heading)] = metric.workCategory || taskWorkCategory(metric.cat, metric.heading);
  if (index < 0) S.workload.metrics.push(metric);
  else S.workload.metrics[index] = metric;
  S.entries.forEach(function(entry) {
    if (!entry.archivedTask && workloadMetricKey(catOf(entry), entry.heading) === key) syncEntryWorkloadFields(entry, metric);
  });
  if (persist !== false) save();
}
function saveTaskWorkCategory(cat, heading, workCategory) {
  if (WORK_CATEGORIES.indexOf(workCategory) < 0) return;
  var key = taskCategoryStorageKey(cat, heading);
  S.workload.taskCategories[key] = workCategory;
  S.entries.forEach(function(entry) {
    if (!entry.archivedTask && catOf(entry) === cat && entry.heading === heading) entry.workCategory = workCategory;
  });
  S.workload.metrics.forEach(function(metric) {
    if (metric.cat === cat && metric.heading === heading) metric.workCategory = workCategory;
  });
  save();
  render();
  toast('کام کی نوعیت محفوظ ہو گئی');
}
function saveTaskWorkCategoryAt(ci, ii) {
  var cat = S.cats[ci], heading = cat && cat.items[ii];
  if (!cat || heading == null) return;
  saveTaskWorkCategory(cat.name, heading, $('#taskCategory-' + ci + '-' + ii).value);
}
function workloadVariance(metric) {
  if (metric.observedMinutes == null || metric.observedMinutes === '') return null;
  var observed = nonnegative(metric.observedMinutes), standard = nonnegative(metric.standardMinutes);
  return standard > 0 ? Math.round((observed - standard) / standard * 100) : null;
}
function saveTimeStudy(index) {
  var metric = workloadTaskMetrics()[index];
  if (!metric) return;
  var rawObserved = $('#wmObserved' + index).value;
  var observedMinutes = rawObserved.trim() === '' ? NaN : Number(rawObserved);
  var evidence = $('#wmEvidence' + index).value.trim();
  if (!Number.isFinite(observedMinutes) || observedMinutes < 0) {
    msg = 'مشاہدہ شدہ وقت صفر یا مثبت عدد میں درج کریں۔';
    render();
    return;
  }
  saveWorkloadMetric(Object.assign({}, metric, {
    observedMinutes: observedMinutes,
    evidence: evidence,
    studiedAt: today
  }));
  msg = '';
  render();
  toast('وقت کی پیمائش محفوظ ہو گئی');
}
function markWorkloadAction(index) {
  var action = workloadActionPlan(workloadSummary(workloadMonth))[index];
  if (!action) return;
  var stored = Object.assign({}, action, {
    id: nextId(S.workload.actions),
    status: 'in-progress',
    month: workloadMonth,
    cat: action.metric ? action.metric.cat : '', heading: action.metric ? action.metric.heading : '',
    createdAt: today
  });
  delete stored.metric;
  if (S.workload.actions.some(function(a) { return a.month === stored.month && a.title === stored.title && a.status !== 'done'; })) { toast('Already in action plan'); return; }
  S.workload.actions.push(stored);
  save();
  render();
  toast('کارروائی کا منصوبہ شامل ہو گیا');
}
function updateWorkloadAction(id, status) {
  var action = S.workload.actions.find(function(item) { return item.id === id; });
  if (!action || ['open', 'in-progress', 'done'].indexOf(status) < 0) return;
  action.status = status;
  action.updatedAt = today;
  save();
  render();
  toast(status === 'done' ? 'کارروائی مکمل ہو گئی' : 'کارروائی کی حالت اپ ڈیٹ ہو گئی');
}
function deleteWorkloadAction(id) {
  var action=S.workload.actions.find(function(a){return a.id===id;});if(!action)return;
  confirmAction('Delete action?',action.title,'محفوظ کارروائی کا ریکارڈ حذف ہو جائے گا۔',function(){S.workload.actions=S.workload.actions.filter(function(a){return a.id!==id;});save();render();toast('Action deleted');});
}
function formatMinutes(minutes) {
  minutes = Math.round(nonnegative(minutes)*100)/100;
  var hours=Math.floor(minutes/60), mins=Math.round((minutes-hours*60)*100)/100;
  return (hours ? hours + (hours===1?' گھنٹہ':' گھنٹے') : '') + (mins || !hours ? (hours?' ':'')+mins+' منٹ' : '');
}

function reportPlatforms() { return S.platforms.slice(); }
function setCat(c) {
  $('#fh').innerHTML = opts(itemsOf(c), '');
  setWorkloadFields();
}
function setWorkloadFields() {
  var category = $('#fcat'), heading = $('#fh'), standard = $('#fwmin'), workCategory = $('#fwc'),
    frequency = $('#fwfreq'), period = $('#fwperiod'), actual = $('#fwactual'), count = $('#fc');
  if (!category || !heading || !standard || !workCategory || !frequency || !period || !actual) return;
  var metric = workloadMetricFor(category.value, heading.value);
  standard.value = metric.standardMinutes || '';
  workCategory.value = metric.workCategory;
  frequency.value = metric.frequency || '';
  period.value = metric.frequencyPeriod;
  if (count) actual.value = positiveCount(count.value) * nonnegative(metric.standardMinutes) || '';
  updateEntryWorkloadPreview();
}
function linkedEntryCount(cat, heading) {
  return S.entries.filter(function(entry) {
    return catOf(entry) === cat && entry.heading === heading;
  }).length;
}
function entryWorkloadPreview() {
  var category = $('#fcat'), heading = $('#fh'), count = $('#fc'), standard = $('#fwmin'), actual = $('#fwactual'), period = $('#fwperiod');
  if (!category || !heading || !count || !standard || !actual || !period) return null;
  var standardMinutes = nonnegative(standard.value);
  var taskCount = positiveCount(count.value);
  var plannedMinutes = taskCount * standardMinutes;
  var actualMinutes = actual.value.trim() === '' ? plannedMinutes : nonnegative(actual.value);
  return {
    linked: linkedEntryCount(category.value, heading.value),
    entryMinutes: actualMinutes,
    plannedMinutes: plannedMinutes,
    extraMinutes: actualMinutes - plannedMinutes,
    period: period.value
  };
}
function updateEntryWorkloadPreview() {
  var preview = entryWorkloadPreview(), node = $('#entryWorkloadPreview');
  if (!preview || !node) return;
  node.innerHTML = '<span><b>' + formatMinutes(preview.plannedMinutes) + '</b> ورک لوڈ کا معیاری وقت</span>' +
    '<span><b>' + formatMinutes(preview.entryMinutes) + '</b> اس اندراج کا اصل وقت</span>' +
    '<span><b>' + formatMinutes(Math.abs(preview.extraMinutes)) + '</b> ' + (preview.extraMinutes >= 0 ? 'زیادہ وقت' : 'کم وقت') + '</span>' +
    '<span><b>' + preview.linked + '</b> پہلے سے لنک شدہ اندراجات</span>' +
    '<span>' + (preview.entryMinutes > 0 ? 'رپورٹ میں خودکار شامل ہوگا' : 'پیمائش مکمل کریں') + '</span>';
  node.classList.toggle('incomplete', preview.entryMinutes <= 0);
}
function setProv(p) {
  var d = divsOf(p);
  $('#fdiv').innerHTML = '<option value="">— ڈویژن منتخب کریں —</option>' + opts(d, '');
}
function step(n) {
  var i = $('#fc');
  i.value = Math.max(1, (parseInt(i.value) || 1) + n);
  updateEntryWorkloadPreview();
}
function toast(t) {
  var x = $('#toast');
  x.textContent = t;
  x.classList.add('show');
  setTimeout(function() { x.classList.remove('show'); }, 1800);
}
function syncLabel() {
  return syncState === 'synced' ? 'کلاؤڈ سے محفوظ' : syncState === 'saving' ? 'تبدیلیاں محفوظ ہو رہی ہیں…' : syncState === 'error' ? 'سنک دستیاب نہیں' : syncState === 'offline' ? 'آف لائن · مقامی ڈیٹا' : 'رابطہ ہو رہا ہے…';
}
function setSyncStatus(state, detail) {
  syncState = state;
  syncDetail = detail || '';
  document.querySelectorAll('.sync-status').forEach(function(node) {
    node.textContent = syncLabel();
    node.title = syncDetail || syncLabel();
    node.classList.toggle('error', state === 'error');
    node.dataset.state = state;
  });
}
function persistLocal() {
  try { localStorage.setItem('wt1', JSON.stringify(S)); return true; }
  catch (error) { console.error('Local storage save failed', error); setSyncStatus('error', 'مقامی براؤزر storage میں محفوظ نہیں ہو سکا'); return false; }
}
function persistLastGood() {
  try {
    localStorage.setItem(lastGoodMarker, JSON.stringify({
      savedAt: new Date().toISOString(),
      data: JSON.parse(JSON.stringify(S))
    }));
    return true;
  } catch (error) {
    console.error('Last good backup save failed', error);
    setSyncStatus('error', 'آخری محفوظ state کا بیک اپ نہیں بن سکا');
    return false;
  }
}
function firebaseError(error) {
  var detail = error && ((error.code && error.code + ': ') || '') + (error.message || '') || 'نامعلوم خرابی';
  console.error('Firebase sync failed', error);
  setSyncStatus('error', detail);
  toast('Firebase میں محفوظ نہیں ہوا: ' + detail);
}
/* Acknowledged baseline + transactional three-way merge. Empty collections are
   represented by schemaVersion because RTDB removes empty arrays/objects. */
var baselineMarker = 'wt1-sync-base-v3', syncBaseline = null, syncWriting = false;
try {
  var baseRaw = JSON.parse(localStorage.getItem(baselineMarker) || 'null');
  if (baseRaw) syncBaseline = normalizeState(baseRaw);
} catch (error) {}
function cloneState(value) { return value === undefined ? undefined : JSON.parse(JSON.stringify(value)); }
function stable(value) {
  if (Array.isArray(value)) return '[' + value.map(stable).join(',') + ']';
  if (value && typeof value === 'object') return '{' + Object.keys(value).sort().map(function(k) { return JSON.stringify(k) + ':' + stable(value[k]); }).join(',') + '}';
  return JSON.stringify(value);
}
function same(a,b) { return stable(a) === stable(b); }
function storeBaseline(state) {
  syncBaseline = cloneState(state);
  try { localStorage.setItem(baselineMarker, JSON.stringify(syncBaseline)); } catch (e) {}
}
function mergeFields(base, local, remote) {
  if (same(local, base)) return cloneState(remote);
  if (same(remote, base) || same(local, remote)) return cloneState(local);
  if (local === undefined || remote === undefined) return undefined; // deletion wins
  if (local && remote && typeof local === 'object' && typeof remote === 'object' && !Array.isArray(local) && !Array.isArray(remote)) {
    var out = Object.create(null);
    new Set(Object.keys(base || {}).concat(Object.keys(local), Object.keys(remote))).forEach(function(k) {
      if (isDangerousKey(k)) return;
      var val = mergeFields(base && base[k], local[k], remote[k]);
      if (val !== undefined) out[k] = val;
    });
    return out;
  }
  return cloneState(local); // conflicting scalar edits: pending local edit wins
}
function mergeCollection(base, local, remote, key, combine) {
  var b = new Map(base.map(function(x){return [key(x),x];}));
  var l = new Map(local.map(function(x){return [key(x),x];}));
  var r = new Map(remote.map(function(x){return [key(x),x];}));
  var localOrder = local.map(key), remoteOrder = remote.map(key), baseOrder = base.map(key);
  var order = same(localOrder,baseOrder) ? remoteOrder.concat(localOrder) : localOrder.concat(remoteOrder);
  var out = [];
  Array.from(new Set(order)).forEach(function(k) {
    var bv=b.get(k),lv=l.get(k),rv=r.get(k),v;
    if (!b.has(k)) v = l.has(k) ? (r.has(k) && combine ? combine(undefined,lv,rv) : lv) : rv;
    else if (!l.has(k) || !r.has(k)) return; // do not resurrect removed items
    else v = combine ? combine(bv,lv,rv) : mergeFields(bv,lv,rv);
    if (v !== undefined) out.push(v);
  });
  return out;
}
function mergeLists(base, local, remote) { return mergeCollection(base,local,remote,function(x){return x;}); }
function mergeNamed(base, local, remote, listKey) {
  var result=Object.assign({},mergeFields(base || {},local,remote));
  result[listKey]=mergeLists(base ? base[listKey] : [],local[listKey],remote[listKey]);
  return result;
}
function mergeStates(base,local,remote) {
  var out=Object.assign({},remote,local,{schemaVersion:3});
  var byName=function(x){return x.name;}, byId=function(x){return String(x.id);};
  out.cats=mergeCollection(base.cats,local.cats,remote.cats,byName,function(b,l,r){return mergeNamed(b,l,r,'items');});
  out.provs=mergeCollection(base.provs,local.provs,remote.provs,byName,function(b,l,r){return mergeNamed(b,l,r,'divs');});
  out.platforms=mergeLists(base.platforms,local.platforms,remote.platforms);
  out.entries=mergeCollection(base.entries,local.entries,remote.entries,byId);
  out.routines=mergeCollection(base.routines,local.routines,remote.routines,byId);
  out.workload=Object.assign({},mergeFields(base.workload,local.workload,remote.workload));
  out.workload.metrics=mergeCollection(base.workload.metrics,local.workload.metrics,remote.workload.metrics,function(m){return workloadMetricKey(m.cat,m.heading);});
  out.workload.actions=mergeCollection(base.workload.actions,local.workload.actions,remote.workload.actions,byId);
  // A deletion of a task/heading always removes its active metrics, even if
  // a second browser edited that metric at the same time.
  var active=new Set(out.cats.flatMap(function(c){return c.items.map(function(h){return workloadMetricKey(c.name,h);});}));
  out.workload.metrics=out.workload.metrics.filter(function(m){return active.has(workloadMetricKey(m.cat,m.heading));});
  var activeClassKeys=new Set(out.cats.flatMap(function(c){return c.items.map(function(h){return taskCategoryStorageKey(c.name,h);});}));
  Object.keys(out.workload.taskCategories||{}).forEach(function(k){if(!activeClassKeys.has(k))delete out.workload.taskCategories[k];});
  out.routines.forEach(function(r){if(!active.has(workloadMetricKey(r.cat,r.heading))) r.deleted=true;});
  out.entries.forEach(function(e){
    if(!active.has(workloadMetricKey(e.cat,e.heading))) {
      var old=local.workload.metrics.concat(remote.workload.metrics,base.workload.metrics).find(function(m){return m.cat===e.cat&&m.heading===e.heading;});
      if(!e.archivedTask && old && e.standardMinutes == null) Object.assign(e,{standardMinutes:old.standardMinutes,frequency:old.frequency,frequencyPeriod:old.frequencyPeriod,workCategory:old.workCategory});
      e.archivedTask=true;
    }
  });
  return normalizeState(out);
}
function queueSync() {
  if (!firebaseReady || syncWriting || !localChangesPending) return;
  if (firebaseTimer) clearTimeout(firebaseTimer);
  setSyncStatus('saving');
  firebaseTimer=setTimeout(function(){firebaseTimer=null;writeFirebase();},350);
}
function writeFirebase(onSuccess) {
  if (!firebaseRef || !firebaseReady || syncWriting || !localChangesPending) return;
  var version=localChangeVersion, payload=normalizeState(cloneState(S)), base=syncBaseline && normalizeState(cloneState(syncBaseline));
  syncWriting=true; setSyncStatus('saving');
  firebaseRef.transaction(function(value) {
    if (!value) return cloneState(payload);
    var remote=normalizeState(value);
    return cloneState(base ? mergeStates(base,payload,remote) : payload);
  },undefined,false).then(function(result){
    syncWriting=false;
    if(!result.committed) throw new Error('Sync transaction not committed');
    var ack=normalizeState(result.snapshot.val());
    storeBaseline(ack);
    if(version===localChangeVersion) {
      var changed=!same(S,ack);
      S=ack; localChangesPending=false;
      try { localStorage.removeItem(pendingSyncMarker); localStorage.setItem(syncMarker,'1'); } catch(e) {}
      persistLocal(); persistLastGood(); if(changed) render(); setSyncStatus('synced');
    } else {
      S=mergeStates(payload,normalizeState(S),ack); persistLocal(); queueSync();
    }
    if(onSuccess) onSuccess();
  }).catch(function(error){syncWriting=false;firebaseError(error);});
}
function subscribeFirebase() {
  firebaseRef.on('value',function(snapshot){
    if(localChangesPending || syncWriting) return;
    var value=snapshot.val();
    if(!value || typeof value!=='object') return;
    var incoming=normalizeState(value);
    storeBaseline(incoming);
    if(!same(incoming,S)) { S=incoming; persistLocal(); persistLastGood(); render(); }
    setSyncStatus('synced');
  },firebaseError);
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
    var value=snapshot.val(), local=normalizeState(S), remote=value && typeof value==='object' ? normalizeState(value) : null;
    var migrated=false;
    try { migrated=localStorage.getItem(syncMarker)==='1'; } catch(e) {}
    if (remote) {
      if(localChangesPending) {
        // Older versions have no confirmed baseline. Keep pending local settings
        // authoritative, and retain the original remote state as a recovery copy.
        if(!syncBaseline) {
          try { localStorage.setItem('wt1-pre-upgrade-remote',JSON.stringify({savedAt:new Date().toISOString(),data:remote})); } catch(e) {}
          // No reliable acknowledged v3 baseline: pending local settings are authoritative.
          // Keep the remote recovery copy above; this path is only used on first upgrade.
        }
        S=local;
      } else if(!migrated && local.entries.length) {
        // First migration imports only local entries, never resurrects settings.
        S=remote;
        var ids=new Set(S.entries.map(function(e){return e.id;}));
        var runs=new Set(S.entries.filter(function(e){return e.routineId!=null;}).map(function(e){return e.routineId+'|'+e.date;}));
        local.entries.forEach(function(e){if(!ids.has(e.id)&&(e.routineId==null||!runs.has(e.routineId+'|'+e.date))) {S.entries.push(e);ids.add(e.id);}});
        storeBaseline(remote);
        if(!same(S,remote)) {localChangesPending=true;localChangeVersion++;}
      } else {S=remote;storeBaseline(remote);}
    } else {S=local;localChangesPending=true;localChangeVersion++;}
    if(localChangesPending) {
      try {localStorage.setItem(pendingSyncMarker,'1');}catch(e){}
    } else {
      try {localStorage.setItem(syncMarker,'1');}catch(e){}
      persistLastGood();
    }
    persistLocal();firebaseReady=true;render();subscribeFirebase();
    firebaseDb.ref('.info/connected').on('value',function(status){
      if(status.val()) {if(localChangesPending) queueSync(); else setSyncStatus('synced');}
      else setSyncStatus('offline');
    });
    if(localChangesPending) queueSync();else setSyncStatus('synced');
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
  if (!firebaseReady) { if(syncState !== 'error') setSyncStatus('offline'); return; }
  queueSync();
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
var esc = function(s) { return String(s == null ? '' : s).replace(/[&<>"'`]/g, function(c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '`': '&#96;' }[c]; }); };

var today = iso(new Date()), day = today, tab = 'today', editId = null, delId = null, msg = '', settingEdit = null, openCat = null, openProv = null, sortDrag = null, todaySearch = '';
var routineEditId = null, routineDeleteId = null, routineMsg = '';
var WEEKDAYS = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'];
var ROUTINE_FREQUENCIES = [
  { id: 'daily', label: 'روزانہ' },
  { id: 'weekly', label: 'ہفتہ وار' },
  { id: 'monthly', label: 'ماہانہ' },
  { id: 'yearly', label: 'سالانہ' }
];
var rp = { mode: 'day', date: today, month: today.slice(0, 7), year: today.slice(0, 4), start: today.slice(0, 7) + '-01', end: today, cat: '', heading: '', prov: '', div: '', platform: '', emp: '', frequency: '', status: 'all' };
var MN = ['جنوری', 'فروری', 'مارچ', 'اپریل', 'مئی', 'جون', 'جولائی', 'اگست', 'ستمبر', 'اکتوبر', 'نومبر', 'دسمبر'];
function fmt(s) { var d = parse(s); return d.getDate() + ' ' + MN[d.getMonth()] + ' ' + d.getFullYear() + ' · ' + ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'][d.getDay()]; }
function pc(p) { return p === 'واٹس ایپ' ? 'WA' : p === 'جی میل' ? 'GM' : p === 'فون کال' ? 'CA' : ''; }
function opts(list, sel) { return list.concat(sel && list.indexOf(sel) < 0 ? [sel] : []).map(function(x) { return '<option value="' + esc(x) + '"' + (x === sel ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join(''); }
function go(t) { tab = t; msg = ''; render(); scrollTo(0, 0); }
function setDay(v) { if (validISODate(v)) { day = v; editId = null; render(); } }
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
  if (count) count.textContent = 'Daily entries (' + matches + (query ? ' / ' + document.querySelectorAll('#taskTable tr[data-search]').length : '') + ')';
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
    var match =
      (!employeeQuery || row.getAttribute('data-emp').indexOf(employeeQuery) >= 0) &&
      (!natureQuery || row.getAttribute('data-issue').indexOf(natureQuery) >= 0);
    row.hidden = !match;
    if (match) matches++;
  });
  var count = $('#allSearchCount');
  if (count) count.textContent = active ? 'ملنے والے ریکارڈ: ' + matches : 'کل ریکارڈ: ' + S.entries.length;
  var hint = $('#allSearchHint'), empty = $('#allSearchEmpty');
  if (hint) hint.hidden = active;
  if (empty) empty.hidden = matches > 0;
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
  var fu = e.fu ? '<span class="chip W">' + (e.fdone ? '✓ مکمل' : '' + esc(e.fdate || 'باقی')) + '</span>' : '<span class="mut">—</span>';
  var loc = locLabel(e);
  var metric = entryMeasurement(e);
  var standardMinutes = nonnegative(metric.standardMinutes);
  var actualMinutes = actualMinutesForEntry(e);
  var extraMinutes = extraMinutesForEntry(e);
  var workloadChip = standardMinutes > 0
    ? '<span class="chip">' + esc(categoryLabel(metric.workCategory)) + ' · اصل ' + formatMinutes(actualMinutes) +
      (extraMinutes !== 0 ? ' · ' + (extraMinutes > 0 ? '+' : '−') + formatMinutes(Math.abs(extraMinutes)) : '') + '</span>'
    : '';
  var searchable = [e.emp, e.heading, e.desc, catOf(e), e.count].concat(e.routineId != null ? [routineFrequencyLabel(e.routineFrequency)] : []).map(function(value) { return String(value || '').toLowerCase(); }).join(' ');
  return '<tr class="' + (e.done ? 'is-done' : '') + '" data-search="' + esc(searchable) + '">' +
    '<td style="width:40px;text-align:center"><input type="checkbox" aria-label="مکمل" ' + (e.done ? 'checked' : '') + ' onchange="tog(' + e.id + ')"></td>' +
    '<td><div class="task-title">' + (number ? '<span class="task-number">' + number + '.</span> ' : '') + esc(e.heading) + (e.archivedTask ? ' <span class="chip archived">Archived</span>' : '') +
    (e.routineId != null ? ' <span class="chip">' + esc(routineFrequencyLabel(e.routineFrequency)) + '</span>' : '') + workloadChip + '</div>' +
    (e.desc ? '<div class="task-desc">' + esc(e.desc) + '</div>' : '') + '</td>' +
    '<td>' + (loc ? '<span class="chip LOC">' + esc(loc) + '</span>' : '<span class="mut">—</span>') +
    (e.emp ? ' <span class="chip">کوڈ: ' + esc(e.emp) + '</span>' : '') + '</td>' +
    '<td><span class="chip ' + pc(e.platform) + '">' + esc(e.platform) + '</span></td>' +
    '<td class="n"><span class="cnt-badge">× ' + e.count + '</span></td>' +
    '<td>' + fu + '</td>' +
    '<td style="text-align:end;white-space:nowrap"><div class="tbl-actions noprint">' +
    '<button class="icon-btn" onclick="edit(' + e.id + ')" title="ترمیم">ترمیم</button>' +
    (e.routineId == null ? '<button class="icon-btn del" onclick="del(' + e.id + ')" title="حذف">' + (delId === e.id ? 'پکا حذف؟' : 'Delete') + '</button>' : '') +
    '</div></td></tr>';
}

function tog(id) { var e = S.entries.find(function(x) { return x.id === id; }); if (!e) return; e.done = !e.done; save(); render(); }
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
  var entry=S.entries.find(function(e){return e.id===id;});
  if(!entry)return;
  confirmAction('Delete entry?',entry.heading,'یہ اندراج اور اس کا وقت رپورٹس سے حذف ہو جائے گا۔',function(){S.entries=S.entries.filter(function(e){return e.id!==id;});if(editId===id)editId=null;save();render();toast('Entry deleted');});
}

function nextId(list) { var id = Date.now(); while (list.some(function(x) { return x.id === id; })) id++; return id; }
function addE() {
  var g = function(i) { return $('#' + i).value.trim(); };
  var oldEntry = S.entries.find(function(x) { return x.id === editId; });
  var archived = oldEntry && (oldEntry.archivedTask || !itemsOf(catOf(oldEntry)).includes(oldEntry.heading));
  var sameArchived = archived && g('fcat') === catOf(oldEntry) && g('fh') === oldEntry.heading;
  if (!g('fh') || (!sameArchived && !itemsOf(g('fcat')).includes(g('fh')))) { toast('پہلے موجودہ ٹاسک اور عنوان منتخب کریں۔'); return; }
  if (!Number.isSafeInteger(Number(g('fc'))) || Number(g('fc')) < 1 ||
      !Number.isFinite(Number(g('fwmin'))) || Number(g('fwmin')) < 0 ||
      (g('fwactual') !== '' && (!Number.isFinite(Number(g('fwactual'))) || Number(g('fwactual')) < 0)) ||
      !Number.isFinite(Number(g('fwfreq'))) || Number(g('fwfreq')) < 0) { toast('تعداد اور وقت درست درج کریں۔'); return; }
  var plannedEntryMinutes = positiveCount(g('fc')) * Math.max(0, Number(g('fwmin')) || 0);
  var actualEntryMinutes = g('fwactual') === '' ? plannedEntryMinutes : Math.max(0, Number(g('fwactual')) || 0);
  var o = {
    cat: g('fcat'),
    heading: g('fh'),
    platform: g('fplatform'),
    archivedTask: !!sameArchived,
    prov: g('fprov'),
    div: g('fdiv'),
    emp: g('fe'),
    desc: g('fd'),
    count: positiveCount(g('fc')),
    workCategory: g('fwc'),
    standardMinutes: Math.max(0, Number(g('fwmin')) || 0),
    actualMinutes: actualEntryMinutes,
    frequency: Math.max(0, Number(g('fwfreq')) || 0),
    frequencyPeriod: g('fwperiod'),
    fu: $('#ff').checked,
    fdate: g('ffd')
  };
  var ed = editId;
  lastCat = o.cat;
  lastProv = o.prov;
  lastDiv = o.div;
  if (ed) { if (!oldEntry) { toast('Entry no longer available'); return; } if (!o.fu || !oldEntry.fu) { o.fdone = false; } Object.assign(oldEntry, o); editId = null; }
  else S.entries.push(Object.assign({ id: nextId(S.entries), date: day, done: false, fdone: false, fnote: '' }, o));
  var savedEntry = ed ? S.entries.find(function(x) { return x.id === ed; }) : S.entries[S.entries.length - 1];
  if (!sameArchived) syncEntryWorkloadFields(savedEntry, workloadMetricFor(o.cat, o.heading));
  else savedEntry.workloadMinutes = workloadMinutesForEntry(savedEntry);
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
  return '<div class="card pending-completion noprint"><h2>Pending entries</h2>' +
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
  var L = S.entries.filter(function(e) { return e.date === day; }), D = L.filter(function(e) { return e.done; });
  var solved = D.reduce(function(a, e) { return a + positiveCount(e.count); }, 0);
  var e = S.entries.find(function(x) { return x.id === editId; }) || {};
  var ec = e.heading ? catOf(e) : ((S.cats.find(function(c) { return c.name === lastCat && c.items.length; }) || S.cats.find(function(c) { return c.items.length; }) || S.cats[0] || {}).name || '');
  var initialHeading = e.heading || itemsOf(ec)[0] || '';
  var initialMetric = e.heading ? entryMeasurement(e) : workloadMetricFor(ec, initialHeading);
  var eworkCategory = initialMetric.workCategory;
  var estandardMinutes = initialMetric.standardMinutes;
  var eactualMinutes = e.heading && e.actualMinutes != null ? Number(e.actualMinutes) : (positiveCount(e.count) || 1) * initialMetric.standardMinutes;
  var efrequency = initialMetric.frequency;
  var efrequencyPeriod = initialMetric.frequencyPeriod;
  var ep = editId ? (e.prov || '') : (lastProv || '');
  var ediv = editId ? (e.div || '') : (lastDiv || '');
  var initialLinkedCount = linkedEntryCount(ec, initialHeading);
  var pct = L.length ? Math.round(D.length / L.length * 100) : 0;
  var tableRows = '', nextPendingNumber = 0;
  [{ done: false, label: 'باقی ٹاسک' }, { done: true, label: 'مکمل ٹاسک' }].forEach(function(status) {
    var tasks = L.filter(function(task) { return !!task.done === status.done; });
    if (!tasks.length) return;
    var groups = Object.create(null);
    tasks.forEach(function(task) { var category = catOf(task); (groups[category] = groups[category] || []).push(task); });
    var statusKey = status.done ? 'done' : 'pending';
    tableRows += '<tbody class="task-status-group" data-status-group="' + statusKey + '"><tr class="cat-group-row status-group-row"><td colspan="7">' + status.label + ' (' + tasks.length + ')</td></tr></tbody>';
    orderedTaskNames(Object.keys(groups)).forEach(function(category) {
      var categoryTasks = groups[category].slice().sort(function(a,b) { return headingRank(category,a.heading)-headingRank(category,b.heading); });
      tableRows += '<tbody class="task-category-group" data-status-group="' + statusKey + '"><tr class="cat-group-row"><td colspan="7"><div class="cat-group-flex"><span>' + esc(category) + '</span><span>' + categoryTasks.length + ' ٹاسک</span></div></td></tr>' +
        categoryTasks.map(function(task) { return taskRow(task, status.done ? null : ++nextPendingNumber); }).join('') + '</tbody>';
    });
  });

  var tableHtml = '<div class="card task-table-card">' +
    '<div class="task-table-head"><h2 id="task-count">آج کے کاموں کی فہرست (' + L.length + ')</h2><input class="task-search noprint" type="search" value="' + esc(todaySearch) + '" placeholder="ملازم کوڈ یا مسئلہ تلاش کریں" aria-label="ملازم کوڈ یا مسئلہ تلاش کریں" oninput="filterToday(this.value)"></div>' +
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
    '<input type="date" value="' + esc(day) + '" onchange="setDay(this.value)" aria-label="تاریخ">' +
    '<button onclick="setDay(addD(day,1))" aria-label="اگلا دن">›</button>' +
    '<button onclick="setDay(today)">آج</button>' +
    '</div></div>' +

    '<div class="today-head"><h1>' + fmt(day) + '</h1><div class="today-summary"><div class="stats">' +
    '<div><b>' + L.length + '</b>کل اندراجات</div>' +
    '<div><b>' + D.length + '</b>مکمل</div>' +
    '<div><b>' + solved + '</b>حل شدہ مسائل</div>' +
    '<div><b>' + formatMinutes(L.reduce(function(t,e){return t+actualMinutesForEntry(e);},0)) + '</b>اصل وقت</div>' +
    '<div><b>' + formatMinutes(D.reduce(function(t,e){return t+actualMinutesForEntry(e);},0)) + '</b>مکمل کام کا اصل وقت</div></div>' +
    '<div class="progress"><div class="bar big"><i style="width:' + pct + '%"></i></div><div class="mut">' + pct + '٪ مکمل</div></div></div></div>' +

    '<div class="card noprint entry-form"><h2>' + (editId ? 'Edit entry' : 'New entry') + '</h2>' +
    '<div class="form-box"><div class="form-box-head">Task & heading</div>' + (!S.cats.some(function(c){return c.items.length;}) && !editId ? '<p class="mut">کوئی فعال عنوان دستیاب نہیں۔ <button class="s" onclick="go(\'set\')">Open Settings</button></p>' : '') +
    '<label>ٹاسک (زمرہ)</label><select id="fcat" onchange="setCat(this.value)">' + S.cats.map(function(c) { return '<option value="' + esc(c.name) + '"' + (c.name === ec ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + (ec && !S.cats.some(function(c) { return c.name === ec; }) ? '<option selected>' + esc(ec) + '</option>' : '') + '</select>' +
    '<label style="margin-top:8px">عنوان</label><select id="fh" onchange="setWorkloadFields()">' + opts(itemsOf(ec), e.heading) + '</select>' +
    '</div>' +

    '<div class="form-box"><div class="form-box-head">Location & details</div>' +
    '<div class="row"><div><label>صوبہ</label><select id="fprov" onchange="setProv(this.value)"><option value="">— صوبہ منتخب کریں —</option>' + opts(S.provs.map(function(p) { return p.name; }), ep) + '</select></div>' +
    '<div><label>ڈویژن</label><select id="fdiv"><option value="">— ڈویژن منتخب کریں —</option>' + opts(divsOf(ep), ediv) + '</select></div></div>' +
    '<div class="row" style="margin-top:8px"><div><label>ملازم کوڈ</label><input id="fe" inputmode="numeric" placeholder="مثلاً 1045" value="' + esc(e.emp) + '"></div>' +
    '<div><label>تعداد</label><div class="step"><button type="button" onclick="step(-1)" aria-label="کم">−</button><input id="fc" type="number" min="1" value="' + (positiveCount(e.count) || 1) + '" oninput="updateEntryWorkloadPreview()"><button type="button" onclick="step(1)" aria-label="زیادہ">+</button></div></div></div>' +
    '<label style="margin-top:8px">Platform</label><select id="fplatform"><option value="">Select platform</option>' + opts(reportPlatforms(), e.platform) + '</select>' +
    '<label style="margin-top:8px">تفصیل / نوٹ</label><textarea id="fd" placeholder="اختیاری وضاحت لکھیں...">' + esc(e.desc) + '</textarea></div>' +

    '<div class="form-box workload-entry-fields"><div class="form-box-head">Workload measurement</div>' +
    '<div class="row"><div><label>کام کی نوعیت</label><select id="fwc" disabled>' + WORK_CATEGORIES.map(function(category) {
      return '<option value="' + category + '"' + (category === eworkCategory ? ' selected' : '') + '>' + esc(categoryLabel(category)) + '</option>';
    }).join('') +     '</select></div><div><label>ورک لوڈ معیارِ وقت (منٹ)</label><input id="fwmin" type="number" min="0" placeholder="مثلاً 15" value="' + (estandardMinutes || '') + '" readonly></div></div>' +
    '<div class="row" style="margin-top:8px"><div><label>تکرار کی تعداد</label><input id="fwfreq" type="number" min="0" placeholder="مثلاً 20" value="' + (efrequency || '') + '" readonly></div>' +
    '<div><label>تکرار کی مدت</label><select id="fwperiod" disabled>' + FREQUENCY_PERIODS.map(function(period) {
      return '<option value="' + period.id + '"' + (period.id === efrequencyPeriod ? ' selected' : '') + '>' + period.label + '</option>';
    }).join('') + '</select></div></div>' +
    '<div style="margin-top:8px"><label>اصل لاگ وقت (منٹ)</label><input id="fwactual" type="number" min="0" placeholder="مثلاً 45" value="' + (eactualMinutes || '') + '" oninput="updateEntryWorkloadPreview()"></div>' +
    '<div id="entryWorkloadPreview" class="entry-workload-preview"></div>' +
    '<div class="mut">یہ معلومات اسی category/heading کے تمام matching entries کے ساتھ linked ہیں؛ رپورٹ میں خودکار دکھیں گی۔' +
    (initialLinkedCount ? ' پہلے سے ' + initialLinkedCount + ' اندراجات linked ہیں۔' : '') + '</div></div>' +

    '<div class="entry-footer"><label class="chk"><input type="checkbox" id="ff" ' + (e.fu ? 'checked' : '') + ' onchange="$(\'#fdw\').hidden=!this.checked">فالو اپ درکار ہے</label>' +
    '<div id="fdw" ' + (e.fu ? '' : 'hidden') + ' style="margin-bottom:10px"><label>فالو اپ کی تاریخ</label><input id="ffd" type="date" value="' + esc(e.fdate || addD(day, 1)) + '"></div>' +
    '<div id="msg">' + esc(msg) + '</div>' +
    '<div class="row"><button class="p big" onclick="addE()">' + (editId ? 'تبدیلی محفوظ کریں' : 'اندراج شامل کریں') + '</button>' + (editId ? '<button class="big" onclick="editId=null;render()">منسوخ</button>' : '') + '</div></div></div>' +

    pendingCompletionPanel() +

    '<section class="entry-list">' + (L.length ? tableHtml : '<div class="card empty empty-state"><span class="empty-icon">—</span><b>آج کوئی اندراج نہیں</b><span>نیا اندراج شامل کریں۔</span></div>') + '</section></div>';
}

function fuSet(id, k, v) { var e = S.entries.find(function(x) { return x.id === id; }); if (!e || ['fdate', 'fnote', 'fdone'].indexOf(k) < 0) return; e[k] = k === 'fdate' ? (validISODate(v) ? v : '') : k === 'fdone' ? !!v : safeText(v, 1000); save(); render(); }
function vFollow() {
  var F = S.entries.filter(function(e) { return e.fu; });
  var P = F.filter(function(e) { return !e.fdone; }).sort(function(a, b) { return (a.fdate || '').localeCompare(b.fdate || ''); });
  var C = F.filter(function(e) { return e.fdone; });
  var f = function(e) {
    var late = !e.fdone && e.fdate && e.fdate < today, loc = locLabel(e);
    return '<div class="card"><div><b>' + esc(e.heading) + '</b> <span class="chip ' + pc(e.platform) + '">' + esc(e.platform) + '</span>' + (loc ? ' <span class="chip LOC">' + esc(loc) + '</span>' : '') + (e.emp ? ' <span class="chip">کوڈ: ' + esc(e.emp) + '</span>' : '') + '</div>' +
      (e.desc ? '<div class="mut">' + esc(e.desc) + '</div>' : '') +
      '<div class="mut">اندراج: ' + esc(e.date) + (late ? ' · <b style="color:var(--bad)">تاخیر</b>' : '') + '</div>' +
      '<div class="row" style="margin-top:6px"><input type="date" value="' + esc(e.fdate) + '" onchange="fuSet(' + e.id + ',\'fdate\',this.value)" aria-label="فالو اپ تاریخ"><input placeholder="فالو اپ نوٹ" value="' + esc(e.fnote) + '" onchange="fuSet(' + e.id + ',\'fnote\',this.value)"><button class="' + (e.fdone ? '' : 'p') + '" onclick="fuSet(' + e.id + ',\'fdone\',' + !e.fdone + ')">' + (e.fdone ? 'دوبارہ کھولیں' : 'فالو اپ مکمل') + '</button></div></div>';
  };
  return '<div class="follow-layout"><h1>Follow-ups</h1><section class="follow-column"><h2>زیر التوا (' + P.length + ')</h2>' + (P.length ? P.map(f).join('') : '<div class="card empty">کوئی فالو اپ باقی نہیں۔</div>') + '</section><section class="follow-column"><h2>مکمل (' + C.length + ')</h2>' + (C.length ? C.map(f).join('') : '<div class="card empty">ابھی کوئی نہیں۔</div>') + '</section></div>';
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
  return '<div class="search-layout"><h1>Search records</h1>' +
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
  if (!category || !heading || !itemsOf(category).includes(heading) || !validISODate(startDate)) { routineMsg = 'ٹاسک، عنوان اور شروع ہونے کی تاریخ منتخب کریں۔'; render(); return; }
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
  var routine=S.routines.find(function(r){return r.id===id;});if(!routine)return;
  confirmAction('Delete routine?',routine.heading,'پرانے اندراجات محفوظ رہیں گے۔',function(){routine.deleted=true;if(routineEditId===id)routineEditId=null;save();render();toast('Routine deleted');});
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
  var category = editing ? editing.cat : (S.cats.find(function(c) { return c.items.length; }) || S.cats[0] || {}).name || '';
  var frequency = editing ? editing.frequency : 'daily';
  var duplicateGroups = recurringDuplicateGroups();
  var duplicateSection = '<section class="recurring-duplicates"><h2>اضافی ہفتہ وار / ماہانہ ٹاسک (' + duplicateGroups.length + ')</h2>' +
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
  return '<div class="routine-layout"><h1>Routines</h1><div class="mut">اپنے کام یہاں دورانیے اور زمرے کے مطابق منظم کریں۔ روٹین میں شامل کام روزانہ ٹاسک میں خودکار طور پر شامل نہیں ہوں گے۔</div>' +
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

var workloadMonth = today.slice(0, 7);
function setWorkloadMonth(value) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(value)) return;
  workloadMonth = value;
  render();
}
function saveWorkloadCapacity() {
  var rawHours = $('#workloadCapacityHours').value;
  var hours = rawHours.trim() === '' ? NaN : Number(rawHours);
  if (!Number.isFinite(hours) || hours < 0) {
    msg = 'دستیاب capacity درست گھنٹوں میں درج کریں۔';
    render();
    return;
  }
  S.workload.capacityMinutes = Math.round(hours * 60);
  msg = '';
  save();
  render();
  toast('دستیاب capacity محفوظ ہو گئی');
}
function saveWorkloadMetricRow(index) {
  var metric = workloadTaskMetrics()[index];
  if (!metric) return;
  var standardMinutes = Number($('#wmStandard' + index).value);
  var frequency = Number($('#wmFrequency' + index).value);
  if (!Number.isFinite(standardMinutes) || standardMinutes < 0 ||
      !Number.isFinite(frequency) || frequency < 0) {
    msg = 'معیارِ وقت اور frequency صفر یا مثبت عدد میں درج کریں۔';
    render();
    return;
  }
  saveWorkloadMetric({
    cat: metric.cat,
    heading: metric.heading,
    workCategory: $('#wmCategory' + index).value,
    standardMinutes: standardMinutes,
    frequency: frequency,
    frequencyPeriod: $('#wmPeriod' + index).value
  });
  msg = '';
  render();
  toast('کام کی پیمائش محفوظ ہو گئی');
}
function editWorkloadSetting(type, ci, ii) {
  go('set');
  startSettingEdit(type, ci, ii);
}
function deleteWorkloadSetting(type, ci, ii) {
  deleteSetting(type, ci, ii);
}
function utilizationLabel(summary) { return summary.capacityMinutes > 0 && Number.isFinite(summary.utilization) ? summary.utilization + '%' : 'N/A'; }
function orderedTaskNames(names) {
  var order = S.cats.map(function(c) { return c.name; });
  var unique = Array.from(new Set(names));
  return unique.sort(function(a,b) { var ai=order.indexOf(a),bi=order.indexOf(b); return (ai<0?Infinity:ai)-(bi<0?Infinity:bi) || (ai<0 && bi<0 ? a.localeCompare(b) : 0); });
}
function headingRank(cat, heading) { var rank=itemsOf(cat).indexOf(heading); return rank < 0 ? 999999 : rank; }
function taskHeadingLabel(e) { return catOf(e) + ' — ' + e.heading; }
function workloadSummary(month) {
  var entries = monthEntries(month);
  var actualMinutes = entries.reduce(function(total, entry) { return total + actualMinutesForEntry(entry); }, 0);
  var completedMinutes = entries.filter(function(entry) { return entry.done; }).reduce(function(total, entry) {
    return total + actualMinutesForEntry(entry);
  }, 0);
  var capacityMinutes = Number(S.workload.capacityMinutes) || 0;
  var projectedMinutes = workloadTaskMetrics().reduce(function(total, metric) {
    return total + projectedFor(metric);
  }, 0);
  var utilization = capacityMinutes > 0 ? Math.round(projectedMinutes / capacityMinutes * 100) : (projectedMinutes > 0 ? Infinity : 0);
  var gap = projectedMinutes - capacityMinutes;
  var measured = workloadTaskMetrics().filter(function(metric) { return Number(metric.standardMinutes) > 0; }).length;
  return {
    entries: entries,
    actualMinutes: actualMinutes,
    completedMinutes: completedMinutes,
    projectedMinutes: projectedMinutes,
    capacityMinutes: capacityMinutes,
    utilization: utilization,
    gap: gap,
    measured: measured,
    totalTasks: workloadTaskMetrics().length
  };
}
function workloadCategoryRows(month) {
  var rows = Object.create(null);
  workloadTaskMetrics().forEach(function(metric) {
    var category = metric.workCategory || 'core';
    if (!rows[category]) rows[category] = { projected: 0, observed: 0, tasks: 0 };
    rows[category].projected += projectedFor(metric);
    rows[category].tasks++;
  });
  monthEntries(month || workloadMonth).forEach(function(entry) {
    var category = entryMeasurement(entry).workCategory;
    if (!WORK_CATEGORIES.includes(category)) category = 'core';
    if (!rows[category]) rows[category] = { projected: 0, observed: 0, tasks: 0 };
    rows[category].observed += actualMinutesForEntry(entry);
  });
  return WORK_CATEGORIES.map(function(category) {
    return [category, rows[category] || { projected: 0, observed: 0, tasks: 0 }];
  });
}
function workloadTaskCategoryRows(month) {
  var rows = Object.create(null);
  workloadTaskMetrics().forEach(function(metric) {
    var category = metric.cat;
    if (!rows[category]) rows[category] = { projected: 0, observed: 0, tasks: 0 };
    rows[category].projected += projectedFor(metric);
    rows[category].tasks++;
  });
  monthEntries(month || workloadMonth).forEach(function(entry) {
    var category = catOf(entry);
    if (!rows[category]) rows[category] = { projected: 0, observed: 0, tasks: 0 };
    rows[category].observed += actualMinutesForEntry(entry);
  });
  return orderedTaskNames(Object.keys(rows).concat(S.cats.map(function(c) { return c.name; }))).map(function(name) { return [name, rows[name] || { projected: 0, observed: 0, tasks: 0 }]; });
}
function workloadHeadingRows(month) {
  var map=new Map();
  workloadTaskMetrics().forEach(function(m){
    map.set(workloadMetricKey(m.cat,m.heading),{cat:m.cat,heading:m.heading,active:true,logged:0,completed:0,projected:projectedFor(m),count:0});
  });
  monthEntries(month).forEach(function(e){
    var cat=catOf(e), key=workloadMetricKey(cat,e.heading), row=map.get(key);
    if(!row){row={cat:cat,heading:e.heading,active:false,logged:0,completed:0,projected:0,count:0};map.set(key,row);}
    var minutes=actualMinutesForEntry(e);
    row.logged+=minutes;row.count+=positiveCount(e.count);if(e.done)row.completed+=minutes;
  });
  var order=orderedTaskNames(Array.from(map.values()).map(function(r){return r.cat;}));
  return Array.from(map.values()).sort(function(a,b){return order.indexOf(a.cat)-order.indexOf(b.cat)||headingRank(a.cat,a.heading)-headingRank(b.cat,b.heading)||a.heading.localeCompare(b.heading);});
}
function workloadRecommendations(summary) {
  var missing = summary.totalTasks - summary.measured;
  var noFrequency=workloadTaskMetrics().filter(function(m){return m.standardMinutes>0 && !(m.frequency>0);}).length;
  var recommendations = [];
  var status = 'data';
  var statusLabel = 'پیمائش مکمل کریں';
  if (summary.measured === 0) {
    recommendations.push('پہلے ہر کام کا معیارِ وقت اور تکرار وقت و حرکت کی پیمائش سے تصدیق کریں۔');
    recommendations.push('کم از کم بنیادی اور بار بار ہونے والے کاموں کی پیمائش شروع کریں۔');
  } else if (summary.utilization > 100) {
    status = 'overloaded';
    statusLabel = 'کام کا بوجھ زیادہ ہے';
    recommendations.push('پہلے عمل کو آسان/خودکار کریں؛ پھر کام کو دوسروں میں تقسیم کریں۔');
    recommendations.push('غیر ضروری مراحل، انتظار، نقل کام اور دوبارہ کام کی فہرست بنا کر کم کریں۔');
    recommendations.push('صلاحیت بڑھانے سے پہلے زیادہ تعداد والے کاموں کا معیاری وقت دوبارہ تصدیق کریں۔');
  } else if (summary.utilization >= 80) {
    status = 'balanced';
    statusLabel = 'صلاحیت مناسب ہے';
    recommendations.push('موجودہ عمل برقرار رکھیں اور زیادہ بوجھ کے ادوار کے لیے اضافی صلاحیت محفوظ کریں۔');
    recommendations.push('ہر ماہ معیاری وقت اور تکرار کو اصل ڈیٹا سے موازنہ کریں۔');
  } else {
    status = 'underutilized';
    statusLabel = 'صلاحیت دستیاب ہے';
    recommendations.push('کام کی تقسیم یا عمل میں بہتری کے لیے دستیاب صلاحیت استعمال کریں۔');
    recommendations.push('کم بوجھ والے کاموں کو باہمی تربیت اور مہارت فروغ میں لگائیں۔');
  }
  if(noFrequency>0) recommendations.unshift(noFrequency+' عنوانات کی تکرار صفر یا غیر متعین ہے؛ ماہانہ تخمینے کی تصدیق کریں۔');
  if(summary.capacityMinutes===0) recommendations.unshift('دستیاب ماہانہ صلاحیت صفر ہے؛ استعمال کا فیصد قابلِ حساب نہیں۔');
  if (missing > 0) {
    recommendations.unshift(missing + ' کاموں کی پیمائش ابھی موجود نہیں؛ نتائج میں غیر یقینی صورتحال ہے۔');
  }
  return { status: status, statusLabel: statusLabel, recommendations: recommendations };
}
function workloadActionPlan(summary) {
  var actions = [];
  workloadTaskMetrics().forEach(function(metric) {
    var variance = workloadVariance(metric);
    if (variance != null && variance > 20) {
      actions.push({
        priority: 'high',
        title: metric.heading + ': observed time standard سے ' + variance + '% زیادہ',
        action: 'process mapping، waiting/rework اور unnecessary steps identify کریں۔',
        metric: metric
      });
    }
  });
  if (summary.utilization > 100) {
    actions.unshift({
      priority: 'high',
      title: 'صلاحیت سے زیادہ بوجھ',
      action: 'زیادہ تعداد والے کام خودکار/آسان کریں اور کام دوبارہ تقسیم کریں۔'
    });
  }
  if (summary.totalTasks - summary.measured > 0) {
    actions.push({
      priority: 'medium',
      title: 'معیاری وقت موجود نہیں',
      action: (summary.totalTasks - summary.measured) + ' کاموں کی وقت و حرکت کی پیمائش کریں۔'
    });
  }
  if (!actions.length) {
    actions.push({
      priority: 'low',
      title: 'مسلسل بہتری',
      action: 'ہر ماہ معیاری وقت، تکرار اور مشاہدہ شدہ وقت کا موازنہ کریں۔'
    });
  }
  return actions.sort(function(a, b) {
    var rank = { high: 0, medium: 1, low: 2 };
    return rank[a.priority] - rank[b.priority];
  });
}
function vWorkload() {
  var summary = workloadSummary(workloadMonth), metrics = workloadTaskMetrics();
  var recommendations = workloadRecommendations(summary);
  var actionPlan = workloadActionPlan(summary);
  var status = summary.gap > 0 ? 'صلاحیت سے ' + formatMinutes(summary.gap) + ' زیادہ بوجھ' :
    summary.gap < 0 ? formatMinutes(Math.abs(summary.gap)) + ' صلاحیت دستیاب' : 'بوجھ اور صلاحیت برابر';
  var statusClass = summary.gap > 0 ? 'bad' : summary.gap < 0 ? 'good' : '';
  var headingRows = workloadHeadingRows(workloadMonth).map(function(r){return '<tr data-heading-search="'+esc((r.cat+' '+r.heading).toLowerCase())+'"><td>'+esc(r.cat)+'</td><td>'+esc(r.heading)+(r.active?'':' <span class="chip archived">Archived</span>')+'</td><td class="n">'+r.count+'</td><td>'+formatMinutes(r.logged)+'</td><td>'+formatMinutes(r.completed)+'</td><td>'+formatMinutes(r.projected)+'</td></tr>';}).join('');
  var categoryRows = workloadCategoryRows().map(function(row) {
    return '<tr><td>' + esc(categoryLabel(row[0])) + '</td><td class="n">' + row[1].tasks + '</td>' +
      '<td class="n">' + formatMinutes(row[1].observed) + '</td><td class="n">' + formatMinutes(row[1].projected) + '</td></tr>';
  }).join('');
  var taskCategoryRows = workloadTaskCategoryRows().map(function(row) {
    return '<tr><td>' + esc(row[0]) + (!S.cats.some(function(c){return c.name===row[0];})?' <span class="chip archived">Archived</span>':'') + '</td><td class="n">' + row[1].tasks + '</td>' +
      '<td class="n">' + formatMinutes(row[1].observed) + '</td><td class="n">' + formatMinutes(row[1].projected) + '</td></tr>';
  }).join('');
  var metricRows = S.cats.map(function(category, categoryIndex) {
    var categoryMetrics = metrics.filter(function(metric) { return metric.cat === category.name; });
    var rows = '<tr><td colspan="10"><b>' + esc(category.name) + '</b></td><td class="workload-btn-cell"><div class="tbl-actions">' +
      '<button class="s" onclick="editWorkloadSetting(\'category\',' + categoryIndex + ',0)">ترمیم</button>' +
      '<button class="s d" onclick="deleteWorkloadSetting(\'category\',' + categoryIndex + ',0)">حذف</button></div></td></tr>';
    if (!categoryMetrics.length) {
      return rows + '<tr><td colspan="11" class="empty">اس کیٹیگری میں کوئی کام شامل نہیں۔</td></tr>';
    }
    return rows + categoryMetrics.map(function(metric) {
      var index = metrics.indexOf(metric), headingIndex = category.items.indexOf(metric.heading);
      var variance = workloadVariance(metric);
      return '<tr data-metric-search="' + esc((metric.cat + ' ' + metric.heading).toLowerCase()) + '"><td><b>' + esc(metric.heading) + '</b></td>' +
        '<td><select id="wmCategory' + index + '">' + WORK_CATEGORIES.map(function(workCategory) {
          return '<option value="' + workCategory + '"' + (workCategory === metric.workCategory ? ' selected' : '') + '>' + esc(categoryLabel(workCategory)) + '</option>';
        }).join('') + '</select></td>' +
        '<td><input id="wmStandard' + index + '" type="number" min="0" value="' + (metric.standardMinutes || '') + '" placeholder="منٹ"></td>' +
        '<td><input id="wmFrequency' + index + '" type="number" min="0" value="' + (metric.frequency || '') + '" placeholder="تعداد"></td>' +
        '<td><select id="wmPeriod' + index + '">' + FREQUENCY_PERIODS.map(function(period) {
          return '<option value="' + period.id + '"' + (period.id === metric.frequencyPeriod ? ' selected' : '') + '>' + period.label + '</option>';
        }).join('') + '</select></td>' +
        '<td><input id="wmObserved' + index + '" type="number" min="0" value="' + esc(metric.observedMinutes == null ? '' : metric.observedMinutes) + '" placeholder="منٹ"></td>' +
        '<td><span class="' + (variance != null && variance > 20 ? 'bad-text' : '') + '">' + (variance == null ? '—' : (variance > 0 ? '+' : '') + variance + '%') + '</span></td>' +
        '<td><input id="wmEvidence' + index + '" value="' + esc(metric.evidence || '') + '" placeholder="نمونے/نوٹ"></td>' +
        '<td class="workload-btn-cell"><button class="s" onclick="saveTimeStudy(' + index + ')">وقت کی پیمائش</button></td>' +
        '<td class="workload-btn-cell"><button class="s p" onclick="saveWorkloadMetricRow(' + index + ')">محفوظ</button></td>' +
        '<td class="workload-btn-cell"><div class="tbl-actions"><button class="s" onclick="editWorkloadSetting(\'item\',' + categoryIndex + ',' + headingIndex + ')">ترمیم</button>' +
        '<button class="s d" onclick="deleteWorkloadSetting(\'item\',' + categoryIndex + ',' + headingIndex + ')">حذف</button></div></td></tr>';
    }).join('');
  }).join('');
  var actionRows = actionPlan.map(function(action, index) {
    return '<tr><td><span class="priority ' + action.priority + '">' + (action.priority === 'high' ? 'اعلی' : action.priority === 'medium' ? 'درمیانہ' : 'کم') + '</span></td>' +
      '<td><b>' + esc(action.title) + '</b><div class="mut">' + esc(action.action) + '</div></td>' +
      '<td class="workload-btn-cell"><button class="s" onclick="markWorkloadAction(' + index + ')">عمل میں لائیں</button></td></tr>';
  }).join('');
  var savedActionRows = S.workload.actions.filter(function(a) { return a.month === workloadMonth; }).sort(function(a, b) {
    return String(b.month || '').localeCompare(String(a.month || '')) || (a.id || 0) - (b.id || 0);
  }).map(function(action) {
    var statusLabel = action.status === 'done' ? 'مکمل' : action.status === 'in-progress' ? 'عمل جاری' : 'زیر التوا';
    return '<tr><td><span class="priority ' + action.priority + '">' + (action.priority === 'high' ? 'اعلی' : action.priority === 'medium' ? 'درمیانہ' : 'کم') + '</span></td>' +
      '<td><b>' + esc(action.title) + '</b><div class="mut">' + esc(action.action) + '</div><div class="mut">مہینہ: ' + esc(action.month || '—') + ' · ' + esc(statusLabel) + '</div></td>' +
      '<td><select aria-label="Action کی حالت" onchange="updateWorkloadAction(' + action.id + ',this.value)">' +
      ['open', 'in-progress', 'done'].map(function(status) {
        return '<option value="' + status + '"' + (action.status === status ? ' selected' : '') + '>' + (status === 'done' ? 'مکمل' : status === 'in-progress' ? 'عمل جاری' : 'زیر التوا') + '</option>';
      }).join('') + '</select></td>' +
      '<td class="workload-btn-cell"><button class="s d" onclick="deleteWorkloadAction(' + action.id + ')">' + (delId === 'workload-action-' + action.id ? 'پکا حذف؟' : 'حذف') + '</button></td></tr>';
  }).join('');
  var recommendationRows = recommendations.recommendations.map(function(recommendation) {
    return '<li>' + esc(recommendation) + '</li>';
  }).join('');
  return '<div class="workload-layout"><div class="workload-print-header"><h1>کام کا بوجھ انتظامی رپورٹ</h1>' +
    '<div>مہینہ: ' + esc(workloadMonth) + ' · تاریخِ پرنٹ: ' + esc(fmt(today)) + '</div></div>' +
    '<div class="workload-page-title"><h1>Workload management</h1><button class="noprint" onclick="jumpMeasurements()">Task measurements</button></div>' +
    '<div class="mut">کام کی مقدار، تکرار، معیارِ وقت، دستیاب صلاحیت اور بوجھ کا فرق ڈیٹا کی بنیاد پر منظم کریں۔</div>' +
    '<div class="card workload-controls"><div class="row"><div><label>ماہ منتخب کریں</label><input type="month" value="' + esc(workloadMonth) + '" onchange="setWorkloadMonth(this.value)"></div>' +
    '<div><label>دستیاب صلاحیت (گھنٹے / ماہ)</label><input id="workloadCapacityHours" type="number" min="0" value="' + (summary.capacityMinutes / 60) + '"></div>' +
    '<div><button class="p" onclick="saveWorkloadCapacity()">صلاحیت محفوظ کریں</button></div></div>' +
    '<div class="mut">ماہانہ تخمینہ = معیارِ وقت × تکرار × مدت: روزانہ 22 ورکنگ دن، ہفتہ وار 4.33 ہفتے، سالانہ ÷ 12۔ درج شدہ وقت حقیقی timer نہیں بلکہ اسی معیار سے حساب کیا گیا تخمینہ ہے۔ تمام ماہ کے اہداف موجودہ فعال Settings کے مطابق ہیں۔</div></div>' +
    '<div class="workload-stats stats"><div><b>' + formatMinutes(summary.actualMinutes) + '</b>اندراجات کا اصل وقت</div>' +
    '<div><b>' + formatMinutes(summary.projectedMinutes) + '</b>ضروری کام کا بوجھ</div>' +
    '<div><b>' + utilizationLabel(summary) + '</b>صلاحیت کا استعمال</div></div>' +
    '<div class="card workload-gap ' + statusClass + '"><h2>صلاحیت کا فرق</h2><div><b>' + esc(status) + '</b></div>' +
    '<div class="mut">پیمائش شدہ کام: ' + summary.measured + ' / ' + summary.totalTasks + ' · مکمل کام کا بوجھ: ' + formatMinutes(summary.completedMinutes) + '</div></div>' +
    '<div class="card workload-recommendations ' + recommendations.status + '"><h2>ڈیٹا کی بنیاد پر کارروائی کا منصوبہ</h2>' +
    '<div class="workload-status"><b>' + esc(recommendations.statusLabel) + '</b><span class="mut">استعمال: ' + utilizationLabel(summary) + ' · ' +
    'پیمائش شدہ: ' + summary.measured + '/' + summary.totalTasks + '</span></div><ul>' + recommendationRows + '</ul>' +
    '<div class="mut">اہم اصول: پہلے عمل میں بہتری کریں، پھر اہلکاروں/صلاحیت کا فیصلہ کریں۔</div></div>' +
    '<div class="card workload-actions scroll"><h2>ماہانہ بہتری کا کارروائی منصوبہ</h2>' +
    '<table><thead><tr><th>ترجیح</th><th>کارروائی / ثبوت</th><th>عمل</th></tr></thead><tbody>' + actionRows + '</tbody></table></div>' +
    '<div class="card workload-saved-actions scroll"><h2>محفوظ کارروائی منصوبہ (' + S.workload.actions.filter(function(a) { return a.month === workloadMonth; }).length + ')</h2>' +
    '<table><thead><tr><th>ترجیح</th><th>کارروائی / ثبوت</th><th>حالت</th><th>عمل</th></tr></thead><tbody>' +
    (savedActionRows || '<tr><td colspan="4" class="empty">ابھی کوئی کارروائی محفوظ نہیں۔</td></tr>') + '</tbody></table></div>' +
    '<div class="card scroll"><h2>ٹاسک کیٹیگری کے مطابق بوجھ</h2><table><thead><tr><th>کیٹیگری</th><th class="n">کام</th><th class="n">اصل لاگ وقت</th><th class="n">متوقع</th></tr></thead><tbody>' +
    taskCategoryRows + '</tbody></table></div>' +
    '<div class="card scroll heading-time"><div class="section-toolbar"><h2>Task & heading time</h2><input type="search" placeholder="Search tasks / headings" oninput="filterHeadingTime(this.value)"></div><table><thead><tr><th>ٹاسک</th><th>عنوان</th><th>Quantity</th><th>اصل لاگ وقت</th><th>مکمل وقت</th><th>Monthly target</th></tr></thead><tbody>' + (headingRows || '<tr><td colspan="6" class="empty">No tasks available</td></tr>') + '</tbody></table></div>' +
    '<div class="card scroll"><h2>کام کی نوعیت کے مطابق بوجھ</h2><table><thead><tr><th>نوعیت</th><th class="n">کام</th><th class="n">اصل لاگ وقت</th><th class="n">متوقع</th></tr></thead><tbody>' +
    categoryRows + '</tbody></table></div>' +
    '<div class="card workload-metrics scroll"><div class="section-toolbar"><h2 id="measurementHeading">Task measurements</h2><input type="search" aria-label="Filter tasks" placeholder="Search tasks / headings" oninput="filterWorkload(this.value)"></div><div class="mut">Settings کی تمام کیٹیگریز اور کام یہاں دکھائے جاتے ہیں۔ نام کی ترمیم یا حذف Settings کے ساتھ sync ہوگی۔</div>' +
    '<table><thead><tr><th>کام / عنوان</th><th>کام کی نوعیت</th><th>معیارِ وقت</th><th>تکرار</th><th>مدت</th><th>Observed / study</th><th>فرق</th><th>ثبوت / نوٹ</th><th>وقت کی پیمائش</th><th>پیمائش محفوظ</th><th>کام کی ترتیب</th></tr></thead><tbody>' +
    (metricRows || '<tr><td colspan="11" class="empty">کوئی کیٹیگری دستیاب نہیں۔</td></tr>') + '</tbody></table></div>' +
    '<div class="row noprint workload-export"><button class="p" onclick="exportWorkloadXlsx()">ایکسل ڈاؤنلوڈ</button>' +
    '<button class="p" onclick="window.print()">پی ڈی ایف / پرنٹ</button>' +
    '<button class="p" onclick="printMonthlyTaskSummary(workloadMonth)">ماہانہ خلاصہ PDF رپورٹ</button></div></div>';
}

function wStart(s) { var d = parse(s); d.setDate(d.getDate() - (d.getDay() + 1) % 7); return iso(d); }
function range() {
  var m = rp.mode;
  if ((m === 'day' || m === 'week') && !validISODate(rp.date) || m === 'month' && !/^\d{4}-(0[1-9]|1[0-2])$/.test(rp.month) || m === 'year' && !/^\d{4}$/.test(rp.year) || m === 'custom' && (!validISODate(rp.start) || !validISODate(rp.end))) return ['', '', 'Invalid date range'];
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
  var o = Object.create(null);
  L.forEach(function(e) {
    var k = fn(e) || '—';
    var g = o[k] || (o[k] = { t: 0, d: 0, c: 0, minutes: 0, completedMinutes: 0 });
    g.t++;
    g.minutes += actualMinutesForEntry(e);
    if (e.done) { g.d++; g.c += positiveCount(e.count); g.completedMinutes += actualMinutesForEntry(e); }
  });
  return Object.keys(o).map(function(k) { return [k, o[k]]; }).sort(function(a, b) { return b[1].c - a[1].c; });
}
function orderedGroups(rows) { var order=orderedTaskNames(rows.map(function(r){return r[0];}));return rows.slice().sort(function(a,b){return order.indexOf(a[0])-order.indexOf(b[0]);}); }
function tbl(title, rows, first) {
  if (!rows.length) return '';
  var mx = Math.max.apply(null, rows.map(function(r) { return r[1].c; })) || 1;
  return '<div class="card scroll"><h2>' + title + '</h2><table><thead><tr><th>' + first + '</th><th class="n">مکمل / کل</th><th class="n">مسائل</th><th>Estimated time</th><th>Completed time</th></tr></thead><tbody>' +
    rows.map(function(r) { return '<tr><td>' + esc(r[0]) + '<div class="bar"><i style="width:' + Math.round(r[1].c / mx * 100) + '%"></i></div></td><td class="n">' + r[1].d + ' / ' + r[1].t + '</td><td class="n"><b>' + r[1].c + '</b></td><td>' + formatMinutes(r[1].minutes) + '</td><td>' + formatMinutes(r[1].completedMinutes) + '</td></tr>'; }).join('') +
    '</tbody></table></div>';
}

function setR(k, v) {
  if (v === undefined) return;
  if (['prov', 'div', 'cat', 'heading', 'frequency', 'platform', 'emp', 'status', 'date', 'month', 'year', 'start', 'end'].indexOf(k) < 0) return;
  if ((k === 'date' || k === 'start' || k === 'end') && !validISODate(v)) return;
  if (k === 'month' && !validMonth(v)) return;
  if (k === 'year' && !/^\d{4}$/.test(String(v))) return;
  if (k === 'status' && ['all', 'done', 'pending'].indexOf(v) < 0) return;
  rp[k] = String(v);
  if (k === 'prov') rp.div = '';
  if (k === 'cat') rp.heading = '';
  render();
}
function reportEntries(r) {
  return S.entries.filter(function(e) {
    if (e.date < r[0] || e.date > r[1]) return false;
    if (rp.cat && catOf(e) !== rp.cat) return false;
    if (rp.heading && e.heading !== rp.heading) return false;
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
    ['زیر التوا فالو اپ', function(x) { return x.filter(function(e) { return e.fu && !e.fdone; }).length; }],
    ['اصل وقت (منٹ)',function(x){return x.reduce(function(t,e){return t+actualMinutesForEntry(e);},0);}],
    ['مکمل کام کا اصل وقت',function(x){return x.filter(function(e){return e.done;}).reduce(function(t,e){return t+actualMinutesForEntry(e);},0);}]
  ];
  return '<div class="card scroll report-comparison"><h2>مدت کا موازنہ</h2><div class="mut" style="margin-bottom:6px">موجودہ: ' + esc(label) + ' · پچھلی مدت: ' + esc(prev[0]) + ' تا ' + esc(prev[1]) + '</div><table><thead><tr><th>پیمانہ</th><th class="n">موجودہ</th><th class="n">پچھلی مدت</th><th class="n">فرق</th></tr></thead><tbody>' +
    metrics.map(function(m) { var a = Math.round(m[1](L) * 100) / 100, b = Math.round(m[1](prev[2]) * 100) / 100, diff = Math.round((a - b) * 100) / 100; return '<tr><td>' + m[0] + '</td><td class="n">' + a + '</td><td class="n">' + b + '</td><td class="n"><b>' + (diff > 0 ? '+' : '') + diff + '</b></td></tr>'; }).join('') +
    '</tbody></table></div>';
}
function reportDetails(L) {
  if (!L.length) return '';
  return '<div class="card scroll report-details"><h2>تفصیلی اندراجات (' + L.length + ')</h2><table><thead><tr><th>تاریخ</th><th>صوبہ / ڈویژن</th><th>ٹاسک و عنوان</th><th>کام کی نوعیت</th><th>معیارِ وقت</th><th>تکرار / مدت</th><th>اصل وقت</th><th>زیادہ / کم وقت</th><th>پلیٹ فارم</th><th>کوڈ</th><th class="n">تعداد</th><th>حالت</th><th>فالو اپ</th></tr></thead><tbody>' +
    L.slice().sort(function(a, b) { return a.date === b.date ? (a.id || 0) - (b.id || 0) : a.date < b.date ? 1 : -1; }).map(function(e) {
      var loc = locLabel(e), metric = entryMeasurement(e);
      var standardMinutes = nonnegative(metric.standardMinutes);
      var frequency = metric.frequency;
      var frequencyPeriod = metric.frequencyPeriod;
      var periodLabel = FREQUENCY_PERIODS.find(function(item) { return item.id === frequencyPeriod; });
      return '<tr><td>' + esc(e.date) + '</td><td>' + esc(loc || '—') + '</td><td><div class="mut" style="font-size:.78rem">' + esc(catOf(e)) + (e.routineFrequency ? ' · ' + routineFrequencyLabel(e.routineFrequency) : '') + '</div><b>' + esc(e.heading) + '</b>' + (e.desc ? '<div class="mut">' + esc(e.desc) + '</div>' : '') + (e.fnote ? '<div class="mut">نوٹ: ' + esc(e.fnote) + '</div>' : '') + '</td>' +
        '<td>' + esc(categoryLabel(metric.workCategory)) + '</td>' +
        '<td class="n">' + (standardMinutes ? formatMinutes(standardMinutes) : '—') + '</td>' +
        '<td class="n">' + (frequency ? frequency + ' · ' + esc(periodLabel ? periodLabel.label : 'ماہانہ') : '—') + '</td>' +
        '<td class="n">' + formatMinutes(actualMinutesForEntry(e)) + '</td>' +
        '<td class="n">' + (extraMinutesForEntry(e) > 0 ? '+' : extraMinutesForEntry(e) < 0 ? '−' : '') + (extraMinutesForEntry(e) !== 0 ? formatMinutes(Math.abs(extraMinutesForEntry(e))) : '0 منٹ') + '</td>' +
        '<td>' + esc(e.platform) + '</td><td>' + esc(e.emp || '—') + '</td><td class="n">' + (Number(e.count) || 1) + '</td><td>' + (e.done ? 'مکمل' : 'باقی') + '</td><td>' + (e.fu ? (e.fdone ? 'مکمل' : esc(e.fdate || 'باقی')) : '—') + '</td></tr>';
    }).join('') +
    '</tbody></table></div>';
}

function vReport() {
  var r = range();
  var validRange = !!(r[0] && r[1] && r[0] <= r[1]), L = validRange ? reportEntries(r) : [], D = L.filter(function(e) { return e.done; });
  var solved = D.reduce(function(a, e) { return a + positiveCount(e.count); }, 0), F = L.filter(function(e) { return e.fu; }), FP = F.filter(function(e) { return !e.fdone; }).length;
  var measuredWorkload = L.reduce(function(total, entry) { return total + actualMinutesForEntry(entry); }, 0);
  var extraWorkload = L.reduce(function(total, entry) { return total + extraMinutesForEntry(entry); }, 0);
  var measuredTasks = L.filter(function(entry) {
    return entryMeasurement(entry).standardMinutes > 0;
  }).length;
  var M = [['day', 'روزانہ'], ['week', 'ہفتہ وار'], ['month', 'ماہانہ'], ['year', 'سالانہ'], ['custom', 'من پسند مدت']];
  var inp = rp.mode === 'custom'
    ? '<div class="row"><div><label>آغاز</label><input type="date" value="' + esc(rp.start) + '" onchange="setR(\'start\',this.value)"></div><div><label>اختتام</label><input type="date" value="' + esc(rp.end) + '" onchange="setR(\'end\',this.value)"></div></div>'
    : rp.mode === 'month' ? '<input type="month" value="' + esc(rp.month) + '" onchange="setR(\'month\',this.value)">'
    : rp.mode === 'year' ? '<input type="number" min="2020" max="2100" value="' + esc(rp.year) + '" onchange="setR(\'year\',this.value)">'
    : '<input type="date" value="' + esc(rp.date) + '" onchange="setR(\'date\',this.value)">';
  var per = '';
  if (rp.mode === 'week' || rp.mode === 'month') per = tbl('تاریخ وار', grp(L, function(e) { return e.date; }).sort(function(a, b) { return a[0] < b[0] ? -1 : 1; }), 'تاریخ');
  if (rp.mode === 'year') per = tbl('ماہ وار', grp(L, function(e) { return MN[+e.date.slice(5, 7) - 1]; }).sort(function(a, b) { return MN.indexOf(a[0]) - MN.indexOf(b[0]); }), 'ماہ');

  var availablePlatforms = Array.from(new Set(reportPlatforms().concat(S.entries.map(function(e) { return e.platform; }).filter(Boolean))));
  var reportCats = orderedTaskNames(S.cats.map(function(c) {return c.name;}).concat(S.entries.map(catOf)));
  var reportHeadings = Array.from(new Set((rp.cat ? itemsOf(rp.cat) : S.cats.flatMap(function(c) { return c.items; })).concat(S.entries.filter(function(e) { return !rp.cat || catOf(e) === rp.cat; }).map(function(e) { return e.heading; }).filter(Boolean))));
  var reportProvs=Array.from(new Set(S.provs.map(function(p){return p.name;}).concat(S.entries.map(function(e){return e.prov;}).filter(Boolean))));
  var provDivs = Array.from(new Set((rp.prov ? divsOf(rp.prov) : S.provs.flatMap(function(p){return p.divs;})).concat(S.entries.filter(function(e){return !rp.prov||e.prov===rp.prov;}).map(function(e){return e.div;}).filter(Boolean))));
  var filters = '<div class="card noprint report-filters"><h2>رپورٹ فلٹرز (صوبہ، ڈویژن اور ٹاسک)</h2><div class="row">' +
    '<div><label>صوبہ</label><select onchange="setR(\'prov\',this.value)"><option value="">تمام صوبے</option>' + opts(reportProvs,rp.prov) + '</select></div>' +
    '<div><label>ڈویژن</label><select onchange="setR(\'div\',this.value)"><option value="">تمام ڈویژنز</option>' + provDivs.map(function(d) { return '<option value="' + esc(d) + '"' + (rp.div === d ? ' selected' : '') + '>' + esc(d) + '</option>'; }).join('') + '</select></div>' +
    '<div><label>ٹاسک</label><select onchange="setR(\'cat\',this.value)"><option value="">تمام ٹاسک</option>' + opts(reportCats, rp.cat) + '</select></div>' +
    '<div><label>عنوان</label><select onchange="setR(\'heading\',this.value)"><option value="">تمام عنوانات</option>' + opts(reportHeadings, rp.heading) + '</select></div>' +
    '<div><label>دورانیہ</label><select onchange="setR(\'frequency\',this.value)"><option value="">تمام دورانیے</option>' + ROUTINE_FREQUENCIES.map(function(item) { return '<option value="' + item.id + '"' + (rp.frequency === item.id ? ' selected' : '') + '>' + item.label + '</option>'; }).join('') + '</select></div>' +
    '<div><label>پلیٹ فارم</label><select onchange="setR(\'platform\',this.value)"><option value="">تمام پلیٹ فارم</option>' + availablePlatforms.map(function(p) { return '<option value="' + esc(p) + '"' + (rp.platform === p ? ' selected' : '') + '>' + esc(p) + '</option>'; }).join('') + '</select></div>' +
    '<div><label>ملازم کوڈ</label><input value="' + esc(rp.emp) + '" placeholder="کوڈ..." onchange="setR(\'emp\',this.value)"></div>' +
    '<div><label>حالت</label><select onchange="setR(\'status\',this.value)"><option value="all"' + (rp.status === 'all' ? ' selected' : '') + '>تمام</option><option value="done"' + (rp.status === 'done' ? ' selected' : '') + '>مکمل</option><option value="pending"' + (rp.status === 'pending' ? ' selected' : '') + '>باقی</option></select></div></div></div>';

  var printHeader = '<div class="print-header"><div class="print-header-top"><div><h1 class="print-title">روزانہ ورک لوڈ کارکردگی رپورٹ</h1><div class="print-subtitle">Daily Diary · آفیشل کارکردگی جائزہ</div></div><div class="print-subtitle">تاریخِ پرنٹ: ' + fmt(today) + '</div></div>' +
    '<div class="print-meta"><span><b>مدت:</b> ' + esc(r[2]) + '</span>' +
    (rp.prov ? '<span><b>صوبہ:</b> ' + esc(rp.prov) + '</span>' : '<span><b>صوبہ:</b> تمام صوبے</span>') +
    (rp.div ? '<span><b>ڈویژن:</b> ' + esc(rp.div) + '</span>' : '') +
    (rp.cat ? '<span><b>ٹاسک:</b> ' + esc(rp.cat) + '</span>' : '') +
    (rp.heading ? '<span><b>عنوان:</b> ' + esc(rp.heading) + '</span>' : '') +
    (rp.platform ? '<span><b>پلیٹ فارم:</b> ' + esc(rp.platform) + '</span>' : '') +
    (rp.emp ? '<span><b>ملازم کوڈ:</b> ' + esc(rp.emp) + '</span>' : '') +
    '</div></div>';

  var printFooter = '<div class="print-footer"><div class="print-sign">تیار کردہ (رپورٹنگ آفیسر)</div><div class="print-sign">تصدیق کنندہ (نگران / افسرِ اعلیٰ)</div></div>';

  return '<div class="report-layout">' + printHeader + '<h1>Reports & analytics</h1><div class="report-controls"><div class="tabs noprint report-tabs">' + M.map(function(m) { return '<button class="' + (rp.mode === m[0] ? 'on' : '') + '" onclick="rp.mode=\'' + m[0] + '\';render()">' + m[1] + '</button>'; }).join('') + '</div><div class="noprint report-period">' + inp + '</div>' + filters + '</div>' +
    (!validRange ? '<div class="card" id="msg">تاریخ کی حد درست نہیں۔ آغاز کی تاریخ اختتام سے پہلے رکھیں۔</div>' : '') +
    '<div class="report-period-label">منتخب مدت: ' + esc(r[2]) + (rp.prov ? ' · صوبہ: ' + esc(rp.prov) : '') + (rp.div ? ' · ڈویژن: ' + esc(rp.div) : '') + '</div><div class="report-summary"><div class="stats"><div><b>' + L.length + '</b>کل ٹاسک</div><div><b>' + D.length + '</b>مکمل</div><div><b>' + solved + '</b>حل شدہ مسائل</div></div>' +
    '<div class="card follow-summary">فالو اپ: کل <b>' + F.length + '</b> · باقی <b>' + FP + '</b> · غیر مکمل ٹاسک <b>' + (L.length - D.length) + '</b>' +
    '<div>اصل لگایا گیا وقت: <b>' + formatMinutes(measuredWorkload) + '</b> · اضافہ / کمی: <b>' + (extraWorkload >= 0 ? '+' : '−') + formatMinutes(Math.abs(extraWorkload)) + '</b> · مکمل کام کا اصل وقت: <b>' + formatMinutes(D.reduce(function(t,e){return t+actualMinutesForEntry(e);},0)) + '</b> · پیمائش شدہ کام: <b>' + measuredTasks + ' / ' + L.length + '</b></div></div></div>' +
    '<div class="report-breakdowns">' + per +
    tbl('صوبہ وار کارکردگی', grp(L.filter(function(e) { return e.prov; }), function(e) { return e.prov; }), 'صوبہ') +
    tbl('ڈویژن وار کارکردگی', grp(L.filter(function(e) { return e.div; }), function(e) { return e.prov ? e.div + ' (' + e.prov + ')' : e.div; }), 'ڈویژن') +
    tbl('ٹاسک کے مطابق', orderedGroups(grp(L, catOf)), 'ٹاسک') +
    tbl('عنوان کے مطابق', grp(L, taskHeadingLabel), 'عنوان') +
    tbl('پلیٹ فارم کے مطابق', grp(L, function(e) { return e.platform; }), 'پلیٹ فارم') +
    tbl('ملازم کوڈ کے مطابق', grp(L.filter(function(e) { return e.emp; }), function(e) { return e.emp; }).slice(0, 15), 'کوڈ') + '</div>' +
    (validRange ? (function() { var prior = previousRange(r), prev = reportEntries(prior); return compareReport(L, [prior[0], prior[1], prev], r[2]); })() : '') + reportDetails(L) + (L.length || !validRange ? '' : '<div class="card empty">اس مدت میں کوئی ریکارڈ نہیں۔</div>') +
    '<div class="row noprint report-export"><button class="p" onclick="exportXlsx()">ایکسل (Excel) ڈاؤنلوڈ</button><button class="p" onclick="window.print()">مکمل PDF / پرنٹ رپورٹ</button><button class="p" onclick="printMonthlyTaskSummary(reportSummaryMonth())">ماہانہ خلاصہ PDF رپورٹ</button><div class="mut">PDF محفوظ کرنے کے لیے پرنٹ ونڈو میں Save as PDF منتخب کریں۔</div></div>' + printFooter + '</div>';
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
function moveSetting(type, ci, ii, delta) {
  var list=type==='category'?S.cats:type==='platform'?S.platforms:S.cats[ci].items;
  var index=type==='item'?ii:ci, next=index+delta;
  if(next<0||next>=list.length)return;
  var value=list.splice(index,1)[0];list.splice(next,0,value);
  if(type==='category')openCat=next;else if(type==='item')openCat=ci;
  settingEdit=null;save();render();toast('Order saved');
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
  if (!value) { toast('نام خالی نہیں ہو سکتا۔'); return; }
  if (type === 'category') {
    var c = S.cats[ci], old = c.name;
    if (S.cats.some(function(x, i) { return i !== ci && x.name === value; })) { toast('اس نام کا ٹاسک پہلے سے موجود ہے۔'); return; }
    if (rp.cat === old) rp.cat = value;
    if (lastCat === old) lastCat = value;
    S.entries.forEach(function(e) { if (!e.archivedTask && (e.cat === old || (!e.cat && catOf(e) === old))) e.cat = value; });
    S.routines.forEach(function(routine) { if (routine.cat === old) routine.cat = value; });
    S.workload.metrics.forEach(function(metric) { if (metric.cat === old) metric.cat = value; });
    c.items.forEach(function(heading) {
      var oldKey = taskCategoryStorageKey(old, heading), classification = S.workload.taskCategories[oldKey];
      if (classification) {
        delete S.workload.taskCategories[oldKey];
        S.workload.taskCategories[taskCategoryStorageKey(value, heading)] = classification;
      }
    });
    S.workload.actions.forEach(function(a){if(a.cat===old)a.cat=value;});
    c.name = value;
  } else if (type === 'item') {
    var cat = S.cats[ci], oldHeading = cat.items[ii], oldCat = cat.name;
    if (cat.items.some(function(x, i) { return i !== ii && x === value; })) { toast('یہ عنوان اس ٹاسک میں پہلے سے موجود ہے۔'); return; }
    S.entries.forEach(function(e) { if (!e.archivedTask && e.heading === oldHeading && (e.cat === oldCat || (!e.cat && catOf(e) === oldCat))) e.heading = value; });
    S.routines.forEach(function(routine) { if (routine.heading === oldHeading && routine.cat === oldCat) routine.heading = value; });
    S.workload.metrics.forEach(function(metric) { if (metric.cat === oldCat && metric.heading === oldHeading) metric.heading = value; });
    var taskKey = taskCategoryStorageKey(oldCat, oldHeading), taskClassification = S.workload.taskCategories[taskKey];
    if (taskClassification) {
      delete S.workload.taskCategories[taskKey];
      S.workload.taskCategories[taskCategoryStorageKey(oldCat, value)] = taskClassification;
    }
    S.workload.actions.forEach(function(a){if(a.cat===oldCat&&a.heading===oldHeading)a.heading=value;});
    cat.items[ii] = value;
    if (rp.cat === oldCat && rp.heading === oldHeading) rp.heading = value;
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
  var cat = S.cats[ci], name = type === 'category' ? cat && cat.name : type === 'item' ? cat && cat.items[ii] : S.platforms[ci];
  if (name == null) return;
  var match = function(x) { return x.cat === cat.name && (type === 'category' || x.heading === name); };
  var taskDelete = type === 'category' || type === 'item';
  var linked = taskDelete ? S.entries.filter(function(e) { return !e.archivedTask && catOf(e) === cat.name && (type === 'category' || e.heading === name); }).length : 0;
  var routines = taskDelete ? S.routines.filter(function(r) { return !r.deleted && match(r); }).length : 0;
  confirmAction('Delete ' + (type === 'category' ? 'task' : type === 'item' ? 'heading' : 'platform') + '?', name,
    taskDelete ? 'یہ اور اس کی فعال workload settings حذف ہو جائیں گی۔ ' + linked + ' پرانے اندراجات اور ان کا وقت محفوظ رہے گا۔ ' + routines + ' متعلقہ routines غیر فعال ہو جائیں گی۔' : 'پرانے اندراجات محفوظ رہیں گے۔', function() {
    if (taskDelete) {
      // Resolve by name again in case sync changed array positions while the dialog was open.
      var current = S.cats.find(function(c) { return c.name === cat.name; });
      if (!current || (type === 'item' && !current.items.includes(name))) return;
      archiveTaskEntries(current.name, type === 'item' ? name : null);
      S.routines.forEach(function(r) { if (match(r)) r.deleted = true; });
      S.workload.metrics = S.workload.metrics.filter(function(m) { return !match(m); });
      (type === 'category' ? current.items : [name]).forEach(function(h) { delete S.workload.taskCategories[taskCategoryStorageKey(current.name, h)]; });
      if (type === 'category') {
        S.cats = S.cats.filter(function(c) { return c !== current; });
        if (lastCat === current.name) lastCat = null;
        openCat = null;
      } else {
        current.items = current.items.filter(function(h) { return h !== name; });
        openCat = S.cats.indexOf(current);
      }
    } else S.platforms = S.platforms.filter(function(p) { return p !== name; });
    settingEdit = null; delId = null; msg = '';
    save(); render(); toast('Deleted successfully');
  });
}
function settingControl(type, ci, ii, value) {
  var key = type + '-' + ci + '-' + ii, delKey = 'delete-' + key;
  if (settingEdit && settingEdit.key === key) return '<div class="row"><input id="settingValue" value="' + esc(settingEdit.value) + '" onkeydown="if(event.key===\'Enter\')saveSetting(\'' + type + '\',' + ci + ',' + ii + ')"><button class="p s" onclick="saveSetting(\'' + type + '\',' + ci + ',' + ii + ')">محفوظ</button><button class="s" onclick="settingEdit=null;render()">منسوخ</button></div>';
  var handle = type === 'category' ? '' : '<span class="drag-handle" draggable="true" ondragstart="dragSetting(event,\'' + type + '\',' + ci + ',' + ii + ')" title="کھینچ کر ترتیب بدلیں" aria-label="کھینچ کر ترتیب بدلیں">⠿</span>';
  var move = '<button class="s move-btn" aria-label="Move up" onclick="moveSetting(\''+type+'\','+ci+','+ii+',-1)">↑</button><button class="s move-btn" aria-label="Move down" onclick="moveSetting(\''+type+'\','+ci+','+ii+',1)">↓</button>';
  return '<div class="row it setting-sort-row" ondragover="event.preventDefault()" ondrop="dropSetting(event,\'' + type + '\',' + ci + ',' + ii + ')">' + handle + '<span>' + esc(value) + '</span>' + move + '<button class="s" onclick="startSettingEdit(\'' + type + '\',' + ci + ',' + ii + ')">ترمیم</button><button class="s d" onclick="deleteSetting(\'' + type + '\',' + ci + ',' + ii + ')">' + (delId === delKey ? 'پکا حذف؟' : 'حذف') + '</button></div>';
}
function addL(k) { var i = $('#n' + k), v = i.value.trim(); if (v && S[k].indexOf(v) < 0) { S[k].push(v); save(); } render(); }
function addC() { var v = $('#ncat').value.trim(); if (v && !S.cats.some(function(c) { return c.name === v; })) { S.cats.push({ name: v, items: [] }); save(); } render(); }
function addI(ci) { var v = $('#ni' + ci).value.trim(); if (v && S.cats[ci].items.indexOf(v) < 0) { S.cats[ci].items.push(v); save(); } openCat = ci; render(); }

function addProv() { var v = $('#nprov').value.trim(); if (v && !S.provs.some(function(p) { return p.name === v; })) { S.provs.push({ name: v, divs: [] }); save(); } render(); }
function delProv(pi) {
  var province=S.provs[pi];if(!province)return;
  confirmAction('Delete province?',province.name,'پرانے اندراجات محفوظ رہیں گے۔',function(){S.provs=S.provs.filter(function(p){return p.name!==province.name;});openProv=null;save();render();toast('Province deleted');});
}
function addDiv(pi) { var v = $('#ndiv' + pi).value.trim(); if (v && S.provs[pi].divs.indexOf(v) < 0) { S.provs[pi].divs.push(v); save(); } openProv = pi; render(); }
function delDiv(pi,di) {
  var province=S.provs[pi],division=province&&province.divs[di];if(division==null)return;
  confirmAction('Delete division?',division,'پرانے اندراجات محفوظ رہیں گے۔',function(){province.divs=province.divs.filter(function(d){return d!==division;});openProv=pi;save();render();toast('Division deleted');});
}

function restoreD() {
  confirmAction('Restore default settings?','Default tasks, provinces & platforms','ڈیفالٹ نام اور عنوانات واپس شامل ہوں گے؛ موجودہ ڈیٹا برقرار رہے گا۔',restoreDefaults);
}
function restoreDefaults() {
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
  DEF.platforms.forEach(function(p) { if (!S.platforms.includes(p)) S.platforms.push(p); });
  save();
  render();
  toast('ڈیفالٹ ٹاسک اور صوبے بحال ہو گئے');
}

function vSet() {
  var lastGood = lastGoodBackupInfo();
  var taskClassificationRows = S.cats.map(function(cat, ci) {
    return cat.items.map(function(heading, ii) {
      var selected = taskWorkCategory(cat.name, heading);
      return '<div class="task-classification-row"><div><b>' + esc(heading) + '</b><div class="mut">' + esc(cat.name) + '</div></div>' +
        '<select id="taskCategory-' + ci + '-' + ii + '">' + WORK_CATEGORIES.map(function(category) {
          return '<option value="' + category + '"' + (category === selected ? ' selected' : '') + '>' + esc(categoryLabel(category)) + '</option>';
        }).join('') + '</select>' +
        '<button class="s p" onclick="saveTaskWorkCategoryAt(' + ci + ',' + ii + ')">محفوظ</button></div>';
    }).join('');
  }).join('');
  return '<div class="settings-layout"><h1>Settings</h1><div class="card settings-actions"><h2>Tasks & headings</h2><div class="mut">⠿ کو پکڑ کر ترتیب بدلیں، یا الف ب کا بٹن دبائیں۔</div><div class="row" style="margin:6px 0"><input id="ncat" placeholder="نیا ٹاسک / زمرہ"><button class="p" style="flex:none" onclick="addC()">شامل کریں</button><button class="s" onclick="sortSettings(\'category\',0)">ٹاسک الف ب ترتیب</button></div><button class="s" onclick="restoreD()">ڈیفالٹ ٹاسک و صوبے بحال کریں</button><div>' + esc(msg) + '</div></div>' +
    '<div class="settings-categories">' + S.cats.map(function(c, ci) { return '<details class="card setting-category" ondragover="event.preventDefault()" ondrop="dropSetting(event,\'category\',' + ci + ',0)" ' + (openCat === ci ? 'open' : '') + '><summary><span class="drag-handle" draggable="true" ondragstart="dragSetting(event,\'category\',' + ci + ',0)" title="کھینچ کر ترتیب بدلیں" aria-label="کھینچ کر ترتیب بدلیں">⠿</span><b>' + esc(c.name) + '</b> <span class="mut">(' + c.items.length + ')</span></summary>' + settingControl('category', ci, 0, c.name) + c.items.map(function(x, ii) { return settingControl('item', ci, ii, x); }).join('') + '<div class="row settings-add-item" style="margin-top:6px"><input id="ni' + ci + '" placeholder="نیا عنوان" onkeydown="if(event.key===\'Enter\')addI(' + ci + ')"><button class="p s" onclick="addI(' + ci + ')">شامل</button><button class="s" onclick="sortSettings(\'item\',' + ci + ')">عنوانات الف ب ترتیب</button></div></details>'; }).join('') + '</div>' +

    '<div class="settings-tools">' +
    '<div class="card workload-settings"><h2>Task classifications</h2><div class="mut">ہر task کو بنیادی، سپورٹ، کوآرڈینیشن، انتظامی یا غیر ضروری/دوبارہ کام میں assign کریں۔</div>' +
    '<div class="task-classification-list">' + (taskClassificationRows || '<div class="empty">کوئی task دستیاب نہیں۔</div>') + '</div></div>' +
    '<div class="card"><h2>Provinces & divisions</h2><div class="mut">رپورٹنگ کے لیے صوبے اور ان کے ماتحت ڈویژنز یہاں سے منظم کریں۔</div><div class="row" style="margin:8px 0"><input id="nprov" placeholder="نیا صوبہ (مثلاً پنجاب)"><button class="p s" onclick="addProv()">شامل کریں</button></div>' +
    S.provs.map(function(p, pi) { return '<details class="setting-category" style="border-bottom:1px solid var(--line);padding:6px 0" ' + (openProv === pi ? 'open' : '') + '><summary><b>' + esc(p.name) + '</b> <span class="mut">(' + p.divs.length + ' ڈویژن)</span></summary><div class="row it"><span><b>' + esc(p.name) + '</b></span><button class="s d" onclick="delProv(' + pi + ')">' + (delId === 'del-prov-' + pi ? 'پکا حذف؟' : 'صوبہ حذف') + '</button></div>' + p.divs.map(function(d, di) { return '<div class="row it"><span>' + esc(d) + '</span><button class="s d" onclick="delDiv(' + pi + ',' + di + ')">' + (delId === 'del-div-' + pi + '-' + di ? 'پکا حذف؟' : 'حذف') + '</button></div>'; }).join('') + '<div class="row" style="margin-top:6px"><input id="ndiv' + pi + '" placeholder="نیا ڈویژن (مثلاً ملتان)" onkeydown="if(event.key===\'Enter\')addDiv(' + pi + ')"><button class="p s" onclick="addDiv(' + pi + ')">ڈویژن شامل</button></div></details>'; }).join('') + '</div>' +

    '<div class="card"><h2>Platforms</h2><div class="row"><input id="nplatforms" placeholder="نیا نام لکھیں" onkeydown="if(event.key===\'Enter\')addL(\'platforms\')"><button class="p" onclick="addL(\'platforms\')">شامل کریں</button><button class="s" onclick="sortSettings(\'platform\',0)">الف ب ترتیب</button></div>' + S.platforms.map(function(x, i) { return settingControl('platform', i, 0, x); }).join('') + '</div>' +
    '<div class="card"><h2>Backup & restore</h2><div class="mut">Sync حالت: <span class="sync-status' + (syncState === 'error' ? ' error' : '') + '" id="sync-status-settings" role="status" title="' + esc(syncDetail || syncLabel()) + '">' + syncLabel() + '</span></div><div class="mut">Cloud sync دستیاب نہ ہو تو ڈیٹا مقامی براؤزر میں محفوظ رہے گا۔ JSON backup باقاعدگی سے ڈاؤنلوڈ کریں۔</div>' +
    '<div class="row" style="margin:8px 0"><button class="s" onclick="retrySync()">Retry sync</button><button class="s" onclick="downloadPreUpgrade()">Previous local backup</button><button class="s" onclick="downloadPreUpgrade(true)">Previous cloud backup</button></div><div class="mut">آخری محفوظ state: ' + (lastGood ? esc(lastGood.savedAt) : 'دستیاب نہیں') + '</div><textarea id="bk" placeholder="بیک اپ یہاں آئے گا یا بحال کرنے کے لیے یہاں پیسٹ کریں"></textarea><div class="row" style="margin-top:6px"><button onclick="showBackup()">بیک اپ دکھائیں</button><button class="p" onclick="downloadBackup()">JSON ڈاؤنلوڈ</button><button onclick="rest()">بیک اپ بحال کریں</button>' +
    (lastGood ? '<button onclick="restoreLastGood()">آخری محفوظ state</button>' : '') + '</div></div></div></div>';
}

function rest() {
  try {
    var raw = $('#bk').value;
    if (typeof raw !== 'string' || raw.length > 10 * 1024 * 1024) throw 0;
    var parsed = JSON.parse(raw), o = parsed && typeof parsed === 'object' && !Array.isArray(parsed) && parsed.data && typeof parsed.data === 'object' && !Array.isArray(parsed.data) ? parsed.data : parsed;
    if (!o || typeof o !== 'object' || Array.isArray(o) || !Array.isArray(o.entries) || !Array.isArray(o.cats) || !Array.isArray(o.provs) || !Array.isArray(o.platforms)) throw 0;
    if (o.entries.some(function(entry) { return !entry || typeof entry !== 'object' || Array.isArray(entry) || !validISODate(entry.date); })) throw 0;
    var candidate = normalizeState(o);
    confirmAction('Restore backup?','Replace current data','موجودہ ڈیٹا کی جگہ یہ backup لے گا۔ پہلے اپنا موجودہ JSON backup محفوظ کر لیں۔',function(){S=candidate;save();msg='بیک اپ بحال ہو گیا۔';render();toast('Backup restored');});
    return;
  } catch (e) { msg = 'بیک اپ درست نہیں؛ entries، cats، provs اور platforms موجود ہونا ضروری ہیں۔'; }
  render();
}

function backupPayload() {
  return {
    exportedAt: new Date().toISOString(),
    appVersion: 3,
    data: JSON.parse(JSON.stringify(S))
  };
}
function downloadBackup() {
  var payload = backupPayload(), blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
  var url = URL.createObjectURL(blob), link = document.createElement('a');
  link.href = url;
  link.download = 'daily-dairy-backup-' + iso(new Date()) + '.json';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(function() { URL.revokeObjectURL(url); }, 1000);
  toast('JSON بیک اپ ڈاؤنلوڈ ہو گیا');
}
function downloadPreUpgrade(remote) {
  try { var raw=localStorage.getItem(remote?'wt1-pre-upgrade-remote':'wt1-pre-upgrade-v3'); if(!raw){toast('No pre-upgrade backup available');return;}downloadText(raw,'daily-diary-pre-upgrade.json','application/json'); }catch(e){toast('Backup unavailable');}
}
function retrySync() {
  if(firebaseReady){if(localChangesPending)queueSync();else { firebaseRef.once('value').then(function(snap){var v=snap.val();if(v&&!localChangesPending){S=normalizeState(v);storeBaseline(S);persistLocal();persistLastGood();render();setSyncStatus('synced');}}).catch(firebaseError);}}
  else {toast('Reload the page to retry cloud connection. Your local changes are kept.');}
}
function lastGoodBackupInfo() {
  try {
    var backup = JSON.parse(localStorage.getItem(lastGoodMarker) || 'null');
    return backup && backup.data && backup.savedAt ? backup : null;
  } catch (error) {
    console.error('Last good backup read failed', error);
    return null;
  }
}
function restoreLastGood() {
  var backup = lastGoodBackupInfo();
  if (!backup) {
    msg = 'آخری محفوظ بیک اپ دستیاب نہیں۔';
    render();
    return;
  }
  confirmAction('Restore last synced backup?', backup.savedAt, 'موجودہ ڈیٹا تبدیل ہوگا۔',function(){S=normalizeState(backup.data);save();render();toast('Backup restored');});
}
function showBackup() {
  $('#bk').value = JSON.stringify(backupPayload(), null, 2);
}

var pendingConfirm = null;
function confirmAction(title, name, detail, action) {
  var dialog = $('#confirmDialog');
  pendingConfirm = action;
  $('#confirmTitle').textContent = title;
  $('#confirmName').textContent = name;
  $('#confirmDetail').textContent = detail;
  if (dialog.open) dialog.close();
  dialog.showModal();
  $('#confirmCancel').focus();
}
function closeConfirm() { pendingConfirm = null; $('#confirmDialog').close(); }
function runConfirm() {
  var action = pendingConfirm;
  closeConfirm();
  if (action) action();
}
function jumpMeasurements(){var h=$('#measurementHeading');if(h)h.scrollIntoView({block:'start'});}
function filterHeadingTime(value) {
  var q=String(value||'').trim().toLowerCase();
  document.querySelectorAll('[data-heading-search]').forEach(function(r){r.hidden=!!q&&!r.dataset.headingSearch.includes(q);});
}
function filterWorkload(value) {
  var q = String(value || '').trim().toLowerCase();
  document.querySelectorAll('.workload-metrics tr[data-metric-search]').forEach(function(row) {
    row.hidden = !!q && !row.dataset.metricSearch.includes(q);
  });
}
function exportWorkloadXlsx() {
  var summary = workloadSummary(workloadMonth);
  var rows = [
    ['Summary', [{ Month: workloadMonth, 'Capacity minutes': summary.capacityMinutes, 'Projected minutes': summary.projectedMinutes,
      'Logged estimated minutes': summary.actualMinutes, 'Completed minutes': summary.completedMinutes, 'Utilization': utilizationLabel(summary) }]],
    ['By task', workloadTaskCategoryRows(workloadMonth).map(function(r){ return {Task:r[0], Headings:r[1].tasks, 'Logged estimated minutes':r[1].observed, 'Projected minutes':r[1].projected}; })],
    ['By work type', workloadCategoryRows(workloadMonth).map(function(r){ return {Type:categoryLabel(r[0]), Headings:r[1].tasks, 'Logged estimated minutes':r[1].observed, 'Projected minutes':r[1].projected}; })],
    ['By heading', workloadHeadingRows(workloadMonth).map(function(r){return {Task:r.cat,Heading:r.heading,Active:r.active,Quantity:r.count,'Actual logged minutes':r.logged,'Completed minutes':r.completed,'Projected minutes':r.projected};})],
    ['Measurements', workloadExportRows()],
    ['Entries', repRows(summary.entries)],
    ['Actions', workloadActionExportRows().filter(function(a){return a['مہینہ']===workloadMonth;})]
  ];
  if (window.XLSX) {
    var wb = XLSX.utils.book_new();
    rows.forEach(function(r){ if(r[1].length) XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(safeSheetRows(r[1])),r[0]); });
    XLSX.writeFile(wb,'workload-'+workloadMonth+'.xlsx');
  } else {
    var csvRows = rows.flatMap(function(r){ return [[r[0]]].concat(r[1].length ? [Object.keys(r[1][0])].concat(r[1].map(function(x){return Object.values(x);})) : [], [[]]); });
    var csv = '\uFEFF'+csvRows.map(function(r){ return r.map(csvCell).join(','); }).join('\n');
    downloadText(csv,'workload-'+workloadMonth+'.csv','text/csv;charset=utf-8');
  }
}
function safeCellText(v) {
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  var t = String(v == null ? '' : v);
  return /^[\u0000-\u0020]*[=+\-@]|^[\t\r]/.test(t) ? "'" + t : t;
}
function safeSheetRows(list) {
  return list.map(function(row) {
    var out = {};
    Object.keys(row).forEach(function(k) { out[k] = safeCellText(row[k]); });
    return out;
  });
}
function csvCell(v) {
  if (typeof v === 'number' && Number.isFinite(v)) return String(v);
  var t = String(v == null ? '' : v);
  if (/^[\u0000-\u0020]*[=+\-@]|^[\t\r]/.test(t)) t = "'" + t;
  return '"' + t.replace(/"/g, '""') + '"';
}
function reportSummaryMonth() {
  if (rp.mode === 'month' && validMonth(rp.month)) return rp.month;
  if (rp.mode === 'custom' && validISODate(rp.start)) return rp.start.slice(0, 7);
  if (validISODate(rp.date)) return rp.date.slice(0, 7);
  return today.slice(0, 7);
}
function monthlyTaskSummaryData(month) {
  var m = validMonth(month) ? month : today.slice(0, 7);
  var entries = monthEntries(m);
  var taskMap = Object.create(null);
  var headingMap = new Map();
  var totalEntries = 0, completedEntries = 0, totalQty = 0, totalMinutes = 0, completedMinutes = 0, extraMinutes = 0;
  entries.forEach(function(e) {
    var cat = catOf(e);
    var qty = positiveCount(e.count);
    var mins = actualMinutesForEntry(e);
    var extra = extraMinutesForEntry(e);
    var metric = entryMeasurement(e);
    totalEntries++;
    totalQty += qty;
    totalMinutes += mins;
    extraMinutes += extra;
    if (e.done) { completedEntries++; completedMinutes += mins; }
    var tg = taskMap[cat] || (taskMap[cat] = { cat: cat, total: 0, done: 0, qty: 0, minutes: 0, completedMinutes: 0, extraMinutes: 0 });
    tg.total++;
    tg.qty += qty;
    tg.minutes += mins;
    tg.extraMinutes += extra;
    if (e.done) { tg.done++; tg.completedMinutes += mins; }
    var hKey = workloadMetricKey(cat, e.heading);
    var hg = headingMap.get(hKey);
    if (!hg) {
      hg = { cat: cat, heading: e.heading, standardMinutes: nonnegative(metric.standardMinutes), total: 0, done: 0, qty: 0, minutes: 0, completedMinutes: 0, extraMinutes: 0 };
      headingMap.set(hKey, hg);
    }
    hg.total++;
    hg.qty += qty;
    hg.minutes += mins;
    hg.extraMinutes += extra;
    if (e.done) { hg.done++; hg.completedMinutes += mins; }
  });
  var tasks = orderedTaskNames(Object.keys(taskMap)).map(function(name) { return taskMap[name]; });
  var order = orderedTaskNames(Array.from(headingMap.values()).map(function(r) { return r.cat; }));
  var headings = Array.from(headingMap.values()).sort(function(a, b) {
    return order.indexOf(a.cat) - order.indexOf(b.cat) || headingRank(a.cat, a.heading) - headingRank(b.cat, b.heading) || a.heading.localeCompare(b.heading);
  });
  return { month: m, tasks: tasks, headings: headings, totalEntries: totalEntries, completedEntries: completedEntries, totalQty: totalQty, totalMinutes: totalMinutes, completedMinutes: completedMinutes, extraMinutes: extraMinutes };
}
function monthlySummaryReportHtml(month) {
  var data = monthlyTaskSummaryData(month);
  var parts = data.month.split('-').map(Number);
  var monthTitle = MN[parts[1] - 1] + ' ' + parts[0];
  var body = data.totalEntries
    ? '<h2>ٹاسک کے مطابق وقت کا خلاصہ</h2><table><thead><tr><th>ٹاسک</th><th class="n">مکمل / کل اندراجات</th><th class="n">تعداد</th><th>لگایا گیا اصل وقت</th><th>زیادہ / کم وقت</th><th>مکمل کام کا وقت</th><th class="n">وقت کا حصہ</th></tr></thead><tbody>' +
      data.tasks.map(function(t) {
        var share = data.totalMinutes > 0 ? Math.round(t.minutes / data.totalMinutes * 100) + '%' : '—';
        return '<tr><td><b>' + esc(t.cat) + '</b></td><td class="n"><span dir="ltr">' + t.done + ' / ' + t.total + '</span></td><td class="n">' + t.qty + '</td><td>' + formatMinutes(t.minutes) + '</td><td>' + (t.extraMinutes >= 0 ? '+' : '−') + formatMinutes(Math.abs(t.extraMinutes)) + '</td><td>' + formatMinutes(t.completedMinutes) + '</td><td class="n">' + share + '</td></tr>';
      }).join('') +
      '</tbody><tfoot><tr><td>مجموعی کل</td><td class="n"><span dir="ltr">' + data.completedEntries + ' / ' + data.totalEntries + '</span></td><td class="n">' + data.totalQty + '</td><td>' + formatMinutes(data.totalMinutes) + '</td><td>' + (data.extraMinutes >= 0 ? '+' : '−') + formatMinutes(Math.abs(data.extraMinutes)) + '</td><td>' + formatMinutes(data.completedMinutes) + '</td><td class="n">100%</td></tr></tfoot></table>' +
      '<h2>ٹاسک اور عنوان کے مطابق وقت کی تفصیل</h2><table><thead><tr><th>ٹاسک</th><th>عنوان</th><th class="n">مکمل / کل</th><th class="n">تعداد</th><th>معیارِ وقت</th><th>لگایا گیا اصل وقت</th><th>زیادہ / کم وقت</th><th>مکمل وقت</th></tr></thead><tbody>' +
      data.headings.map(function(h) {
        return '<tr><td>' + esc(h.cat) + '</td><td><b>' + esc(h.heading) + '</b></td><td class="n"><span dir="ltr">' + h.done + ' / ' + h.total + '</span></td><td class="n">' + h.qty + '</td><td>' + (h.standardMinutes ? formatMinutes(h.standardMinutes) : '—') + '</td><td>' + formatMinutes(h.minutes) + '</td><td>' + (h.extraMinutes >= 0 ? '+' : '−') + formatMinutes(Math.abs(h.extraMinutes)) + '</td><td>' + formatMinutes(h.completedMinutes) + '</td></tr>';
      }).join('') +
      '</tbody><tfoot><tr><td colspan="2">مجموعی کل</td><td class="n"><span dir="ltr">' + data.completedEntries + ' / ' + data.totalEntries + '</span></td><td class="n">' + data.totalQty + '</td><td>—</td><td>' + formatMinutes(data.totalMinutes) + '</td><td>' + (data.extraMinutes >= 0 ? '+' : '−') + formatMinutes(Math.abs(data.extraMinutes)) + '</td><td>' + formatMinutes(data.completedMinutes) + '</td></tr></tfoot></table>'
    : '<div class="card empty">اس مہینے (' + esc(monthTitle) + ') میں کوئی اندراج موجود نہیں۔</div>';
  return '<div class="print-header"><div class="print-header-top"><div><h1 class="print-title">ماہانہ ٹاسک وقت خلاصہ رپورٹ</h1><div class="print-subtitle">روزانہ ڈائری · اس مہینے کے کاموں اور وقت کا خلاصہ</div></div><div class="print-subtitle">تاریخِ پرنٹ: ' + esc(fmt(today)) + '</div></div>' +
    '<div class="print-meta"><span><b>مہینہ:</b> ' + esc(monthTitle) + ' (' + esc(data.month) + ')</span><span><b>شامل ٹاسک:</b> ' + data.tasks.length + '</span></div></div>' +
    '<div class="summary-print-grid"><div><span>کل اندراجات</span><b>' + data.totalEntries + '</b></div><div><span>مکمل اندراجات</span><b>' + data.completedEntries + '</b></div><div><span>کل لگایا گیا وقت</span><b>' + formatMinutes(data.totalMinutes) + '</b></div><div><span>مکمل کاموں کا وقت</span><b>' + formatMinutes(data.completedMinutes) + '</b></div></div>' +
    body +
    '<div class="print-footer"><div class="print-sign">تیار کردہ (رپورٹنگ آفیسر)</div><div class="print-sign">تصدیق کنندہ (نگران / افسرِ اعلیٰ)</div></div>';
}
function printMonthlyTaskSummary(month) {
  var container = $('#monthlySummaryPrint');
  if (!container) { window.print(); return; }
  container.innerHTML = monthlySummaryReportHtml(month);
  document.body.classList.add('print-summary-mode');
  var cleanup = function() {
    document.body.classList.remove('print-summary-mode');
    container.innerHTML = '';
  };
  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('afterprint', cleanup, { once: true });
    setTimeout(cleanup, 60000);
  }
  window.print();
}
function downloadText(content,name,type) {
  var a=document.createElement('a'), url=URL.createObjectURL(new Blob([content],{type:type}));
  a.href=url; a.download=name; a.click(); setTimeout(function(){URL.revokeObjectURL(url);},1000);
}
var NAV_ITEMS = [
  ['today','روزانہ ڈائری','calendar'], ['search','تلاش','search'], ['workload','ورک لوڈ','chart'],
  ['routines','روٹین','repeat'], ['follow','فالو اپ','bell'], ['report','رپورٹس','file'], ['set','ترتیبات','settings']
];
function icon(name) {
  var paths={
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 15h2m4 0h2"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    chart:'<path d="M3 3v18h18M7 16l4-5 4 3 5-8"/><path d="M17 6h3v3"/>',
    repeat:'<path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4m14-1v2a3 3 0 0 1-3 3H3"/>',
    bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
    file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M8 13h8M8 17h6"/>',
    settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/><circle cx="12" cy="12" r="7"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4 12H2m20 0h-2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
    moon:'<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/>',
    book:'<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M5 3v18M9 8h7M9 12h7M9 16h4M3 7h4M3 12h4M3 17h4"/>',
    arrow:'<path d="m9 18 6-6-6-6"/>'
  };
  return '<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+(paths[name]||paths.book)+'</svg>';
}
var buttonLabels = {
  'آج':'Today','ترمیم':'Edit','محفوظ':'Save','منسوخ':'Cancel','حذف':'Delete','پکا حذف؟':'Confirm delete','پکا حذف کریں؟':'Confirm delete','شامل کریں':'Add','شامل':'Add',
  'اندراج شامل کریں':'Add entry','تبدیلی محفوظ کریں':'Save changes','فلٹر صاف کریں':'Clear filters','صاف کریں':'Clear','دوبارہ کھولیں':'Reopen','فالو اپ مکمل':'Complete',
  'روٹین شامل کریں':'Add routine','صلاحیت محفوظ کریں':'Save capacity','وقت کی پیمائش':'Save study','عمل میں لائیں':'Add action','ٹاسک الف ب ترتیب':'Sort tasks',
  'عنوانات الف ب ترتیب':'Sort headings','الف ب ترتیب':'Sort A–Z','ڈیفالٹ ٹاسک و صوبے بحال کریں':'Restore defaults','صوبہ حذف':'Delete province','ڈویژن شامل':'Add division',
  'بیک اپ دکھائیں':'View backup','JSON ڈاؤنلوڈ':'Download JSON','بیک اپ بحال کریں':'Restore backup','آخری محفوظ state':'Restore last synced',
  'ایکسل ڈاؤنلوڈ':'Export Excel','ایکسل (Excel) ڈاؤنلوڈ':'Export Excel','مکمل PDF / پرنٹ رپورٹ':'Print / PDF','پی ڈی ایف / پرنٹ':'Print / PDF',
  'تمام اضافی نقل ٹاسک حذف کریں':'Remove duplicates','روزانہ':'Daily','ہفتہ وار':'Weekly','ماہانہ':'Monthly','سالانہ':'Yearly','من پسند مدت':'Custom',
};
function polishPage() {
  // Only static UI text is translated; user-entered names and descriptions remain untouched.
  document.querySelectorAll('#app button').forEach(function(b) {
    var raw=b.textContent.trim(), label=buttonLabels[raw];
    if(label) {b.textContent=label;b.dir='ltr';}
    if(b.classList.contains('del') && !label && raw==='') {b.textContent='Delete';b.dir='ltr';}
  });
  document.querySelectorAll('#app input:not([type=checkbox]), #app select, #app textarea').forEach(function(el) {
    if(el.type==='date'||el.type==='month'||el.type==='number') el.dir='ltr';
    else if(el.tagName!=='SELECT') el.dir='auto';
    if(!el.getAttribute('aria-label') && !el.labels?.length) {
      var prev=el.previousElementSibling;
      if(prev&&prev.tagName==='LABEL') { if(el.id) prev.htmlFor=el.id; else el.setAttribute('aria-label',prev.textContent.trim()); }
      else if(el.placeholder) el.setAttribute('aria-label',el.placeholder);
    }
  });
  document.querySelectorAll('#app .scroll').forEach(function(el){el.tabIndex=0;el.setAttribute('aria-label','Scrollable table');});
  document.querySelectorAll('#app .setting-category').forEach(function(el){el.addEventListener('toggle',function(){if(el.open){var cat=Array.from(document.querySelectorAll('.settings-categories > details')).indexOf(el);if(cat>=0)openCat=cat;}});});
}
function render() {
  var fp = S.entries.filter(function(e) { return e.fu && !e.fdone; }).length;
  var views = {today:vToday,search:vSearch,workload:vWorkload,follow:vFollow,report:vReport,set:vSet,routines:vRoutines};
  $('#app').innerHTML = views[tab]();
  var current = NAV_ITEMS.find(function(t){return t[0]===tab;});
  $('#nav').innerHTML =
    '<div class="nav-brand"><div class="logo-badge">'+icon('book')+'</div><div class="nav-brand-text"><b>روزانہ ڈائری</b><span>کام کا انتظام</span></div></div>' +
    '<div class="nav-links">' + NAV_ITEMS.map(function(t) { return '<button class="' + (tab === t[0] ? 'on' : '') + '" '+(tab===t[0]?'aria-current="page"':'')+' onclick="go(\'' + t[0] + '\')">' + icon(t[2]) + '<span class="nav-label">' + t[1] + '</span>'+(t[0]==='follow'&&fp?'<small class="nav-count">'+fp+'</small>':'')+'</button>'; }).join('') + '</div>' +
    '<div class="nav-actions"><span class="sync-status" data-state="'+syncState+'" role="status" title="'+esc(syncDetail||syncLabel())+'">'+syncLabel()+'</span><button class="theme-btn" onclick="toggleTheme()" aria-label="تھیم بدلیں">'+icon(curDark()?'sun':'moon')+'<span>'+(curDark()?'لائٹ موڈ':'ڈارک موڈ')+'</span></button></div>';
  $('#topbar').innerHTML='<div class="page-context"><span class="mobile-mark">'+icon('book')+'</span><b>'+current[1]+'</b></div><div class="top-actions"><span class="sync-status" data-state="'+syncState+'" title="'+esc(syncDetail||syncLabel())+'">'+syncLabel()+'</span><button class="theme-btn" onclick="toggleTheme()" aria-label="تھیم بدلیں" title="تھیم بدلیں">'+icon(curDark()?'sun':'moon')+'</button></div>';
  polishPage();
  if(tab==='today') { filterToday(todaySearch); updateEntryWorkloadPreview(); }
  if(tab==='search') filterAllSearch();
}
function repRows(L) {
  return L.slice().sort(function(a, b) { return a.date < b.date ? -1 : 1; }).map(function(e) {
    var metric = entryMeasurement(e);
    return { 'تاریخ': e.date, 'صوبہ': e.prov || '', 'ڈویژن': e.div || '', 'کام': catOf(e), 'دورانیہ': e.routineFrequency ? routineFrequencyLabel(e.routineFrequency) : '', 'عنوان': e.heading, 'پلیٹ فارم': e.platform, 'ملازم کوڈ': e.emp, 'تعداد': e.count, 'کام کی نوعیت': categoryLabel(metric.workCategory), 'معیارِ وقت (منٹ)': metric.standardMinutes, 'اصل وقت (منٹ)': actualMinutesForEntry(e), 'زیادہ / کم وقت (منٹ)': extraMinutesForEntry(e), 'تفصیل': e.desc, 'حالت': e.done ? 'مکمل' : 'باقی', 'فالو اپ': e.fu ? (e.fdone ? 'مکمل' : 'باقی') : '', 'فالو اپ تاریخ': e.fu ? e.fdate : '', 'فالو اپ نوٹ': e.fnote || '' };
  });
}
function sumRows(L, fn) { return grp(L, fn).map(function(x) { return { 'نام': x[0], 'کل': x[1].t, 'مکمل': x[1].d, 'حل شدہ مسائل': x[1].c, 'اصل وقت (منٹ)': x[1].minutes, 'مکمل کام کا اصل وقت': x[1].completedMinutes }; }); }
function workloadExportRows() {
  return workloadTaskMetrics().map(function(metric) {
    var projected = projectedFor(metric);
    return {
      'کام': metric.cat,
      'عنوان': metric.heading,
      'کام کی نوعیت': categoryLabel(metric.workCategory),
      'معیارِ وقت (منٹ)': metric.standardMinutes,
      'تکرار': metric.frequency,
      'مدت': (FREQUENCY_PERIODS.find(function(period) { return period.id === metric.frequencyPeriod; }) || { label: 'ماہانہ' }).label,
      'ماہانہ ضروری بوجھ (منٹ)': projected, 'Observed minutes (study)':metric.observedMinutes==null?'':metric.observedMinutes, 'Variance (%)':workloadVariance(metric)==null?'':workloadVariance(metric), 'Evidence':metric.evidence||'', 'Studied at':metric.studiedAt||''
    };
  });
}
function workloadActionExportRows() {
  return (S.workload.actions || []).map(function(action) {
    return {
      'مہینہ': action.month || '',
      'ترجیح': action.priority === 'high' ? 'اعلی' : action.priority === 'medium' ? 'درمیانہ' : 'کم',
      'کارروائی': action.title || '',
      'تفصیل': action.action || '',
      'حالت': action.status === 'done' ? 'مکمل' : action.status === 'in-progress' ? 'عمل جاری' : 'زیر التوا',
      'تاریخ': action.createdAt || ''
    };
  });
}
function compareRows(L, prev) {
  var metrics = [
    ['کل اندراجات', function(x) { return x.length; }],
    ['مکمل اندراجات', function(x) { return x.filter(function(e) { return e.done; }).length; }],
    ['حل شدہ مسائل', function(x) { return x.filter(function(e) { return e.done; }).reduce(function(a, e) { return a + (Number(e.count) || 0); }, 0); }],
    ['زیر التوا فالو اپ', function(x) { return x.filter(function(e) { return e.fu && !e.fdone; }).length; }],
    ['اصل وقت (منٹ)',function(x){return x.reduce(function(t,e){return t+actualMinutesForEntry(e);},0);}],
    ['مکمل کام کا اصل وقت',function(x){return x.filter(function(e){return e.done;}).reduce(function(t,e){return t+actualMinutesForEntry(e);},0);}]
  ];
  return metrics.map(function(m) { var current = Math.round(m[1](L) * 100) / 100, previous = Math.round(m[1](prev) * 100) / 100; return { 'پیمانہ': m[0], 'موجودہ مدت': current, 'پچھلی مدت': previous, 'فرق': Math.round((current - previous) * 100) / 100 }; });
}
function exportXlsx() {
  var r = range(), name = 'report_' + rp.mode + '_' + r[0];
  if (!r[0] || !r[1] || r[0] > r[1]) { alert_('تاریخ کی حد درست نہیں۔ آغاز کی تاریخ اختتام سے پہلے رکھیں۔'); return; }
  var L = reportEntries(r);
  if (!L.length) { alert_('اس مدت میں کوئی ریکارڈ نہیں۔'); return; }
  if (!window.XLSX) {
    var rows = repRows(L), k = Object.keys(rows[0]), q = csvCell;
    var csv = '\uFEFF' + k.map(q).join(',') + '\n' + rows.map(function(x) { return k.map(function(c) { return q(x[c]); }).join(','); }).join('\n');
    downloadText(csv, name + '.csv', 'text/csv;charset=utf-8');
    return;
  }
  var wb = XLSX.utils.book_new();
  var prior = previousRange(r), prev = reportEntries(prior);
  [['اندراجات', repRows(L)], ['بوجھ کی پیمائش', workloadExportRows()], ['کارروائی منصوبہ', workloadActionExportRows()], ['صوبہ وار', sumRows(L.filter(function(e) { return e.prov; }), function(e) { return e.prov; })], ['ڈویژن وار', sumRows(L.filter(function(e) { return e.div; }), function(e) { return e.prov ? e.div + ' (' + e.prov + ')' : e.div; })], ['کام وار', sumRows(L, catOf)], ['عنوان وار', sumRows(L, function(e) { return e.heading; })], ['پلیٹ فارم وار', sumRows(L, function(e) { return e.platform; })], ['ملازم کوڈ وار', sumRows(L.filter(function(e) { return e.emp; }), function(e) { return e.emp; })], ['مدت کا موازنہ', compareRows(L, prev)]].forEach(function(s) {
    if (s[1].length) XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(safeSheetRows(s[1])), s[0]);
  });
  wb.Workbook = { Views: [{ RTL: true }] };
  XLSX.writeFile(wb, name + '.xlsx');
}
function alert_(t) { msg = t; render(); }
render();
initFirebaseSync();