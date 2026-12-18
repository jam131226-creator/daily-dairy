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

var DEF = {
  cats: CATS,
  provs: PROVS,
  platforms: ['واٹس ایپ', 'جی میل', 'فون کال', 'دیگر'],
  entries: [],
  routines: [],
  workload: { capacityMinutes: 9600, metrics: [], actions: [], categoryLabels: {}, categoryDescriptions: {}, taskCategories: {} }
};
var WORK_CATEGORIES = ['core', 'support', 'coordination', 'admin', 'non-value'];
var WORK_CATEGORY_LABELS = {
  core: 'بنیادی کام',
  support: 'سپورٹ کام',
  coordination: 'کوآرڈینیشن',
  admin: 'انتظامی کام',
  'non-value': 'غیر ضروری / دوبارہ کام'
};
var WORK_CATEGORY_DESCRIPTIONS = {
  core: 'اصل ذمہ داری، براہِ راست نتیجہ یا خدمت پیدا کرنے والا کام۔',
  support: 'بنیادی کام کو ممکن بنانے کے لیے معاونتی مدد، سہولت یا تعاون۔',
  coordination: 'افراد، شعبوں یا اداروں کے درمیان رابطہ، ترتیب اور ہم آہنگی۔',
  admin: 'ریکارڈ، دستاویز، ڈیٹا اندراج، رپورٹنگ اور انتظامی جانچ۔',
  'non-value': 'انتظار، نقل، دوبارہ کام یا غیر ضروری مراحل جو وقت بڑھاتے ہیں۔'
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
  var workload = result.workload && typeof result.workload === 'object' ? result.workload : {};
  result.workload = {
    capacityMinutes: Math.max(0, Number(workload.capacityMinutes) || 9600),
    metrics: Array.isArray(workload.metrics)
      ? workload.metrics.filter(function(metric) {
        return metric && typeof metric === 'object' && typeof metric.cat === 'string' &&
          typeof metric.heading === 'string' &&
          Number(metric.standardMinutes) >= 0 &&
          Number(metric.frequency) >= 0 &&
          ['daily', 'weekly', 'monthly', 'yearly'].indexOf(metric.frequencyPeriod) >= 0;
      }).map(function(metric) {
        return Object.assign({}, metric, {
          standardMinutes: Number(metric.standardMinutes) || 0,
          frequency: Number(metric.frequency) || 0,
          frequencyPeriod: metric.frequencyPeriod || 'monthly',
          workCategory: WORK_CATEGORIES.indexOf(metric.workCategory) >= 0 ? metric.workCategory : 'core'
        });
      })
      : [],
    actions: Array.isArray(workload.actions)
      ? workload.actions.filter(function(action) {
        return action && typeof action === 'object' && typeof action.id === 'number' &&
          typeof action.title === 'string' && typeof action.status === 'string';
      }).map(function(action) {
        return Object.assign({}, action, {
          priority: ['high', 'medium', 'low'].indexOf(action.priority) >= 0 ? action.priority : 'medium',
          status: ['open', 'in-progress', 'done'].indexOf(action.status) >= 0 ? action.status : 'open'
        });
      })
      : [],
    categoryLabels: Object.assign({}, WORK_CATEGORY_LABELS, workload.categoryLabels && typeof workload.categoryLabels === 'object' ? workload.categoryLabels : {}),
    categoryDescriptions: Object.assign({}, WORK_CATEGORY_DESCRIPTIONS, workload.categoryDescriptions && typeof workload.categoryDescriptions === 'object' ? workload.categoryDescriptions : {}),
    taskCategories: (function() {
      var categories = {};
      if (workload.taskCategories && typeof workload.taskCategories === 'object') {
        Object.keys(workload.taskCategories).forEach(function(key) {
          if (key.indexOf('tc-') === 0) {
            categories[key] = workload.taskCategories[key];
            return;
          }
          var parts = key.split('\u001f');
          if (parts.length === 2) categories[taskCategoryStorageKey(parts[0], parts[1])] = workload.taskCategories[key];
          else {
            var encodedParts = key.split('|');
            if (encodedParts.length === 2) {
              try { categories[taskCategoryStorageKey(decodeURIComponent(encodedParts[0]), decodeURIComponent(encodedParts[1]))] = workload.taskCategories[key]; }
              catch (error) {}
            }
          }
        });
      }
      return categories;
    })()
  };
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
var lastGoodMarker = 'wt1-last-good';
try { localChangesPending = localStorage.getItem(pendingSyncMarker) === '1'; } catch (e) {}

var lastCat = null, lastProv = '', lastDiv = '';
var categoryEditId = null;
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
function categoryDescription(category) {
  return S.workload.categoryDescriptions[category] || WORK_CATEGORY_DESCRIPTIONS[category] || '';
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
function workloadMinutesForEntry(entry) {
  var metric = workloadMetricFor(catOf(entry), entry.heading);
  var standardMinutes = Number(entry.standardMinutes) >= 0 && entry.standardMinutes != null
    ? Number(entry.standardMinutes)
    : Number(metric.standardMinutes) || 0;
  return Math.max(0, Number(entry.count) || 1) * standardMinutes;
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
  var keys = {}, metrics = [];
  S.cats.forEach(function(category) {
    category.items.forEach(function(heading) {
      var key = workloadMetricKey(category.name, heading);
      if (!keys[key]) {
        keys[key] = true;
        metrics.push(workloadMetricFor(category.name, heading));
      }
    });
  });
  return metrics.sort(function(a, b) {
    return String(a.cat).localeCompare(String(b.cat)) || String(a.heading).localeCompare(String(b.heading));
  });
}
function saveWorkloadMetric(metric, persist) {
  var key = workloadMetricKey(metric.cat, metric.heading), index = S.workload.metrics.findIndex(function(item) {
    return workloadMetricKey(item.cat, item.heading) === key;
  });
  metric.standardMinutes = Math.max(0, Number(metric.standardMinutes) || 0);
  metric.frequency = Math.max(0, Number(metric.frequency) || 0);
  S.workload.taskCategories[key] = metric.workCategory || taskWorkCategory(metric.cat, metric.heading);
  if (index < 0) S.workload.metrics.push(metric);
  else S.workload.metrics[index] = metric;
  S.entries.forEach(function(entry) {
    if (workloadMetricKey(catOf(entry), entry.heading) === key) syncEntryWorkloadFields(entry, metric);
  });
  if (persist !== false) save();
}
function saveTaskWorkCategory(cat, heading, workCategory) {
  if (WORK_CATEGORIES.indexOf(workCategory) < 0) return;
  var key = taskCategoryStorageKey(cat, heading);
  S.workload.taskCategories[key] = workCategory;
  S.entries.forEach(function(entry) {
    if (catOf(entry) === cat && entry.heading === heading) {
      entry.workCategory = workCategory;
      syncEntryWorkloadFields(entry, workloadMetricFor(cat, heading));
    }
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
  var observed = Number(metric.observedMinutes) || 0, standard = Number(metric.standardMinutes) || 0;
  return standard > 0 ? Math.round((observed - standard) / standard * 100) : null;
}
function saveTimeStudy(index) {
  var metric = workloadTaskMetrics()[index];
  if (!metric) return;
  var observedMinutes = Number($('#wmObserved' + index).value);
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
    id: Date.now(),
    status: 'in-progress',
    month: workloadMonth,
    createdAt: today
  });
  delete stored.metric;
  S.workload.actions.push(stored);
  save();
  render();
  toast('کارروائی کا منصوبہ شامل ہو گیا');
}
function startCategoryEdit(category) {
  categoryEditId = category;
  render();
}
function cancelCategoryEdit() {
  categoryEditId = null;
  render();
}
function saveCategoryEdit(category) {
  var label = $('#categoryLabel-' + category).value.trim();
  var description = $('#categoryDescription-' + category).value.trim();
  if (!label || !description) {
    msg = 'عنوان اور مختصر مطلب دونوں درج کریں۔';
    render();
    return;
  }
  S.workload.categoryLabels[category] = label;
  S.workload.categoryDescriptions[category] = description;
  categoryEditId = null;
  msg = '';
  save();
  render();
  toast('کام کی نوعیت کی معلومات محفوظ ہو گئی');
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
  var action = S.workload.actions.find(function(item) { return item.id === id; });
  if (!action) return;
  if (delId !== 'workload-action-' + id) {
    delId = 'workload-action-' + id;
    render();
    setTimeout(function() {
      if (delId === 'workload-action-' + id) { delId = null; render(); }
    }, 3000);
    return;
  }
  S.workload.actions = S.workload.actions.filter(function(item) { return item.id !== id; });
  delId = null;
  save();
  render();
  toast('کارروائی حذف ہو گئی');
}
function formatMinutes(minutes) {
  minutes = Math.max(0, Math.round(Number(minutes) || 0));
  var hours = Math.floor(minutes / 60), mins = minutes % 60;
  return hours + ' گھنٹے' + (mins ? ' ' + mins + ' منٹ' : '');
}

function reportPlatforms() {
  var list = S.platforms.slice();
  if ((S.entries.some(function(e) { return e.platform === 'پی میل'; }) || S.cats.some(function(c) { var n = taskNumber(c.name); return n === 2 || n === 3 || n === 4; })) && list.indexOf('پی میل') < 0) {
    list.push('پی میل');
  }
  return list;
}
function setCat(c) {
  $('#fh').innerHTML = opts(itemsOf(c), '');
  setWorkloadFields();
}
function setWorkloadFields() {
  var category = $('#fcat'), heading = $('#fh'), standard = $('#fwmin'), workCategory = $('#fwc'),
    frequency = $('#fwfreq'), period = $('#fwperiod');
  if (!category || !heading || !standard || !workCategory || !frequency || !period) return;
  var metric = workloadMetricFor(category.value, heading.value);
  standard.value = metric.standardMinutes || '';
  workCategory.value = metric.workCategory;
  frequency.value = metric.frequency || '';
  period.value = metric.frequencyPeriod;
  updateEntryWorkloadPreview();
}
function linkedEntryCount(cat, heading) {
  return S.entries.filter(function(entry) {
    return catOf(entry) === cat && entry.heading === heading;
  }).length;
}
function entryWorkloadPreview() {
  var category = $('#fcat'), heading = $('#fh'), count = $('#fc'), standard = $('#fwmin'), period = $('#fwperiod');
  if (!category || !heading || !count || !standard || !period) return null;
  var standardMinutes = Math.max(0, Number(standard.value) || 0);
  var taskCount = Math.max(1, Number(count.value) || 1);
  var entryMinutes = taskCount * standardMinutes;
  return {
    linked: linkedEntryCount(category.value, heading.value),
    entryMinutes: entryMinutes,
    period: period.value
  };
}
function updateEntryWorkloadPreview() {
  var preview = entryWorkloadPreview(), node = $('#entryWorkloadPreview');
  if (!preview || !node) return;
  node.innerHTML = '<span><b>' + formatMinutes(preview.entryMinutes) + '</b> اس اندراج کا بوجھ</span>' +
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
      persistLastGood();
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
    local.workload.metrics.forEach(function(metric) {
      var index = merged.workload.metrics.findIndex(function(item) {
        return workloadMetricKey(item.cat, item.heading) === workloadMetricKey(metric.cat, metric.heading);
      });
      if (index < 0) merged.workload.metrics.push(metric);
      else merged.workload.metrics[index] = metric;
    });
    if (local.workload.capacityMinutes !== DEF.workload.capacityMinutes) {
      merged.workload.capacityMinutes = local.workload.capacityMinutes;
    }
    local.workload.actions.forEach(function(action) {
      var index = merged.workload.actions.findIndex(function(item) { return item.id === action.id; });
      if (index < 0) merged.workload.actions.push(action);
      else merged.workload.actions[index] = action;
    });
    Object.keys(local.workload.categoryLabels).forEach(function(category) {
      merged.workload.categoryLabels[category] = local.workload.categoryLabels[category];
    });
    Object.keys(local.workload.categoryDescriptions).forEach(function(category) {
      merged.workload.categoryDescriptions[category] = local.workload.categoryDescriptions[category];
    });
    Object.keys(local.workload.taskCategories).forEach(function(key) {
      merged.workload.taskCategories[key] = local.workload.taskCategories[key];
    });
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
    persistLastGood();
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
    persistLastGood();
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
  var metric = workloadMetricFor(catOf(e), e.heading);
  var standardMinutes = e.standardMinutes != null ? Number(e.standardMinutes) : Number(metric.standardMinutes) || 0;
  var workloadChip = standardMinutes > 0
    ? '<span class="chip">' + esc(categoryLabel(e.workCategory || metric.workCategory)) + ' · ' + formatMinutes(workloadMinutesForEntry(e)) + '</span>'
    : '';
  var searchable = [e.emp, e.heading, e.desc, catOf(e), e.count].concat(e.routineId != null ? [routineFrequencyLabel(e.routineFrequency)] : []).map(function(value) { return String(value || '').toLowerCase(); }).join(' ');
  return '<tr class="' + (e.done ? 'is-done' : '') + '" data-search="' + esc(searchable) + '">' +
    '<td style="width:40px;text-align:center"><input type="checkbox" aria-label="مکمل" ' + (e.done ? 'checked' : '') + ' onchange="tog(' + e.id + ')"></td>' +
    '<td><div class="task-title">' + (number ? '<span class="task-number">' + number + '.</span> ' : '') + esc(e.heading) +
    (e.routineId != null ? ' <span class="chip">' + esc(routineFrequencyLabel(e.routineFrequency)) + '</span>' : '') + workloadChip + '</div>' +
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
    workCategory: g('fwc'),
    standardMinutes: Math.max(0, Number(g('fwmin')) || 0),
    frequency: Math.max(0, Number(g('fwfreq')) || 0),
    frequencyPeriod: g('fwperiod'),
    fu: $('#ff').checked,
    fdate: g('ffd')
  };
  var ed = editId;
  lastCat = o.cat;
  lastProv = o.prov;
  lastDiv = o.div;
  if (ed) { Object.assign(S.entries.find(function(x) { return x.id === ed; }), o); editId = null; }
  else S.entries.push(Object.assign({ id: Date.now(), date: day, done: false, fdone: false, fnote: '' }, o));
  saveWorkloadMetric({
    cat: o.cat,
    heading: o.heading,
    workCategory: o.workCategory,
    standardMinutes: o.standardMinutes,
    frequency: o.frequency,
    frequencyPeriod: o.frequencyPeriod
  }, false);
  var savedEntry = ed ? S.entries.find(function(x) { return x.id === ed; }) : S.entries[S.entries.length - 1];
  syncEntryWorkloadFields(savedEntry, workloadMetricFor(o.cat, o.heading));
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
  var initialHeading = e.heading || itemsOf(ec)[0] || '';
  var initialMetric = workloadMetricFor(ec, initialHeading);
  var eworkCategory = e.workCategory || initialMetric.workCategory;
  var estandardMinutes = e.standardMinutes != null ? e.standardMinutes : initialMetric.standardMinutes;
  var efrequency = e.frequency != null ? e.frequency : initialMetric.frequency;
  var efrequencyPeriod = e.frequencyPeriod || initialMetric.frequencyPeriod;
  var ep = editId ? (e.prov || '') : (lastProv || '');
  var ediv = editId ? (e.div || '') : (lastDiv || '');
  var initialLinkedCount = linkedEntryCount(ec, initialHeading);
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
    '<label style="margin-top:8px">عنوان</label><select id="fh" onchange="setWorkloadFields()">' + opts(itemsOf(ec), e.heading) + '</select>' +
    '</div>' +

    '<div class="form-box"><div class="form-box-head">2️⃣ علاقہ اور تفصیلات</div>' +
    '<div class="row"><div><label>صوبہ</label><select id="fprov" onchange="setProv(this.value)"><option value="">— صوبہ منتخب کریں —</option>' + opts(S.provs.map(function(p) { return p.name; }), ep) + '</select></div>' +
    '<div><label>ڈویژن</label><select id="fdiv"><option value="">— ڈویژن منتخب کریں —</option>' + opts(divsOf(ep), ediv) + '</select></div></div>' +
    '<div class="row" style="margin-top:8px"><div><label>ملازم کوڈ</label><input id="fe" inputmode="numeric" placeholder="مثلاً 1045" value="' + esc(e.emp) + '"></div>' +
    '<div><label>تعداد</label><div class="step"><button type="button" onclick="step(-1)" aria-label="کم">−</button><input id="fc" type="number" min="1" value="' + (e.count || 1) + '" oninput="updateEntryWorkloadPreview()"><button type="button" onclick="step(1)" aria-label="زیادہ">+</button></div></div></div>' +
    '<label style="margin-top:8px">تفصیل / نوٹ</label><textarea id="fd" placeholder="اختیاری وضاحت لکھیں...">' + esc(e.desc) + '</textarea></div>' +

    '<div class="form-box workload-entry-fields"><div class="form-box-head">3️⃣ کام کی پیمائش</div>' +
    '<div class="row"><div><label>کام کی نوعیت</label><select id="fwc" onchange="updateEntryWorkloadPreview()">' + WORK_CATEGORIES.map(function(category) {
      return '<option value="' + category + '"' + (category === eworkCategory ? ' selected' : '') + '>' + categoryLabel(category) + '</option>';
    }).join('') +     '</select></div><div><label>معیارِ وقت (منٹ)</label><input id="fwmin" type="number" min="0" placeholder="مثلاً 15" value="' + (estandardMinutes || '') + '" oninput="updateEntryWorkloadPreview()"></div></div>' +
    '<div class="row" style="margin-top:8px"><div><label>تکرار کی تعداد</label><input id="fwfreq" type="number" min="0" placeholder="مثلاً 20" value="' + (efrequency || '') + '" oninput="updateEntryWorkloadPreview()"></div>' +
    '<div><label>تکرار کی مدت</label><select id="fwperiod" onchange="updateEntryWorkloadPreview()">' + FREQUENCY_PERIODS.map(function(period) {
      return '<option value="' + period.id + '"' + (period.id === efrequencyPeriod ? ' selected' : '') + '>' + period.label + '</option>';
    }).join('') + '</select></div></div>' +
    '<div id="entryWorkloadPreview" class="entry-workload-preview"></div>' +
    '<div class="mut">یہ معلومات اسی category/heading کے تمام matching entries کے ساتھ linked ہیں؛ رپورٹ میں خودکار دکھیں گی۔' +
    (initialLinkedCount ? ' پہلے سے ' + initialLinkedCount + ' اندراجات linked ہیں۔' : '') + '</div></div>' +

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

var workloadMonth = today.slice(0, 7);
function setWorkloadMonth(value) {
  if (!value) return;
  workloadMonth = value;
  render();
}
function saveWorkloadCapacity() {
  var hours = Number($('#workloadCapacityHours').value);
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
  delId = null;
  go('set');
  deleteSetting(type, ci, ii);
}
function workloadSummary(month) {
  var entries = S.entries.filter(function(entry) { return String(entry.date || '').slice(0, 7) === month; });
  var actualMinutes = entries.reduce(function(total, entry) { return total + workloadMinutesForEntry(entry); }, 0);
  var completedMinutes = entries.filter(function(entry) { return entry.done; }).reduce(function(total, entry) {
    return total + workloadMinutesForEntry(entry);
  }, 0);
  var capacityMinutes = Number(S.workload.capacityMinutes) || 0;
  var projectedMinutes = S.workload.metrics.reduce(function(total, metric) {
    return total + (Number(metric.standardMinutes) || 0) * (Number(metric.frequency) || 0) * workloadMonthlyFactor(metric.frequencyPeriod);
  }, 0);
  var utilization = capacityMinutes > 0 ? Math.round(projectedMinutes / capacityMinutes * 100) : 0;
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
function workloadCategoryRows() {
  var rows = {};
  workloadTaskMetrics().forEach(function(metric) {
    var category = metric.workCategory || 'core';
    if (!rows[category]) rows[category] = { projected: 0, observed: 0, tasks: 0 };
    rows[category].projected += (Number(metric.standardMinutes) || 0) * (Number(metric.frequency) || 0) * workloadMonthlyFactor(metric.frequencyPeriod);
    rows[category].tasks++;
  });
  S.entries.forEach(function(entry) {
    var metric = workloadMetricFor(catOf(entry), entry.heading);
    var category = entry.workCategory || metric.workCategory || 'core';
    if (!rows[category]) rows[category] = { projected: 0, observed: 0, tasks: 0 };
    rows[category].observed += workloadMinutesForEntry(entry);
  });
  return WORK_CATEGORIES.map(function(category) {
    return [category, rows[category] || { projected: 0, observed: 0, tasks: 0 }];
  });
}
function workloadTaskCategoryRows() {
  var rows = {};
  workloadTaskMetrics().forEach(function(metric) {
    var category = metric.cat;
    if (!rows[category]) rows[category] = { projected: 0, observed: 0, tasks: 0 };
    rows[category].projected += (Number(metric.standardMinutes) || 0) * (Number(metric.frequency) || 0) * workloadMonthlyFactor(metric.frequencyPeriod);
    rows[category].tasks++;
  });
  S.entries.forEach(function(entry) {
    var category = catOf(entry);
    if (!rows[category]) rows[category] = { projected: 0, observed: 0, tasks: 0 };
    rows[category].observed += workloadMinutesForEntry(entry);
  });
  return S.cats.map(function(category) {
    return [category.name, rows[category.name] || { projected: 0, observed: 0, tasks: 0 }];
  });
}
function workloadRecommendations(summary) {
  var missing = summary.totalTasks - summary.measured;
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
  var categoryRows = workloadCategoryRows().map(function(row) {
    return '<tr><td>' + esc(categoryLabel(row[0])) + '</td><td class="n">' + row[1].tasks + '</td>' +
      '<td class="n">' + formatMinutes(row[1].observed) + '</td><td class="n">' + formatMinutes(row[1].projected) + '</td></tr>';
  }).join('');
  var taskCategoryRows = workloadTaskCategoryRows().map(function(row) {
    return '<tr><td>' + esc(row[0]) + '</td><td class="n">' + row[1].tasks + '</td>' +
      '<td class="n">' + formatMinutes(row[1].observed) + '</td><td class="n">' + formatMinutes(row[1].projected) + '</td></tr>';
  }).join('');
  var categoryDescriptions = WORK_CATEGORIES.map(function(category) {
    if (categoryEditId === category) {
      return '<div class="workload-category-description editing"><div><label>عنوان</label><input id="categoryLabel-' + category + '" value="' + esc(categoryLabel(category)) + '"></div>' +
        '<div><label>مختصر مطلب</label><textarea id="categoryDescription-' + category + '">' + esc(categoryDescription(category)) + '</textarea>' +
        '<div class="row"><button class="s p" onclick="saveCategoryEdit(\'' + category + '\')">محفوظ</button><button class="s" onclick="cancelCategoryEdit()">منسوخ</button></div></div></div>';
    }
    return '<div class="workload-category-description"><div><b>' + esc(categoryLabel(category)) + '</b>' +
      '<span>' + esc(categoryDescription(category)) + '</span></div><button class="s noprint" onclick="startCategoryEdit(\'' + category + '\')">ترمیم</button></div>';
  }).join('');
  var metricRows = S.cats.map(function(category, categoryIndex) {
    var categoryMetrics = metrics.filter(function(metric) { return metric.cat === category.name; });
    var rows = '<tr><td colspan="10"><b>' + esc(category.name) + '</b></td><td>' +
      '<button class="s" onclick="editWorkloadSetting(\'category\',' + categoryIndex + ',0)">ترمیم</button> ' +
      '<button class="s d" onclick="deleteWorkloadSetting(\'category\',' + categoryIndex + ',0)">حذف</button></td></tr>';
    if (!categoryMetrics.length) {
      return rows + '<tr><td colspan="11" class="empty">اس کیٹیگری میں کوئی کام شامل نہیں۔</td></tr>';
    }
    return rows + categoryMetrics.map(function(metric) {
      var index = metrics.indexOf(metric), headingIndex = category.items.indexOf(metric.heading);
      var variance = workloadVariance(metric);
      return '<tr><td><b>' + esc(metric.heading) + '</b></td>' +
        '<td><select id="wmCategory' + index + '">' + WORK_CATEGORIES.map(function(workCategory) {
          return '<option value="' + workCategory + '"' + (workCategory === metric.workCategory ? ' selected' : '') + '>' + categoryLabel(workCategory) + '</option>';
        }).join('') + '</select></td>' +
        '<td><input id="wmStandard' + index + '" type="number" min="0" value="' + (metric.standardMinutes || '') + '" placeholder="منٹ"></td>' +
        '<td><input id="wmFrequency' + index + '" type="number" min="0" value="' + (metric.frequency || '') + '" placeholder="تعداد"></td>' +
        '<td><select id="wmPeriod' + index + '">' + FREQUENCY_PERIODS.map(function(period) {
          return '<option value="' + period.id + '"' + (period.id === metric.frequencyPeriod ? ' selected' : '') + '>' + period.label + '</option>';
        }).join('') + '</select></td>' +
        '<td><input id="wmObserved' + index + '" type="number" min="0" value="' + (metric.observedMinutes || '') + '" placeholder="منٹ"></td>' +
        '<td><span class="' + (variance != null && variance > 20 ? 'bad-text' : '') + '">' + (variance == null ? '—' : (variance > 0 ? '+' : '') + variance + '%') + '</span></td>' +
        '<td><input id="wmEvidence' + index + '" value="' + esc(metric.evidence || '') + '" placeholder="نمونے/نوٹ"></td>' +
        '<td><button class="s" onclick="saveTimeStudy(' + index + ')">وقت کی پیمائش</button></td>' +
        '<td><button class="s p" onclick="saveWorkloadMetricRow(' + index + ')">محفوظ</button></td>' +
        '<td><button class="s" onclick="editWorkloadSetting(\'item\',' + categoryIndex + ',' + headingIndex + ')">ترمیم</button> ' +
        '<button class="s d" onclick="deleteWorkloadSetting(\'item\',' + categoryIndex + ',' + headingIndex + ')">حذف</button></td></tr>';
    }).join('');
  }).join('');
  var actionRows = actionPlan.map(function(action, index) {
    return '<tr><td><span class="priority ' + action.priority + '">' + (action.priority === 'high' ? 'اعلی' : action.priority === 'medium' ? 'درمیانہ' : 'کم') + '</span></td>' +
      '<td><b>' + esc(action.title) + '</b><div class="mut">' + esc(action.action) + '</div></td>' +
      '<td><button class="s" onclick="markWorkloadAction(' + index + ')">عمل میں لائیں</button></td></tr>';
  }).join('');
  var savedActionRows = S.workload.actions.slice().sort(function(a, b) {
    return String(b.month || '').localeCompare(String(a.month || '')) || (a.id || 0) - (b.id || 0);
  }).map(function(action) {
    var statusLabel = action.status === 'done' ? 'مکمل' : action.status === 'in-progress' ? 'عمل جاری' : 'زیر التوا';
    return '<tr><td><span class="priority ' + action.priority + '">' + (action.priority === 'high' ? 'اعلی' : action.priority === 'medium' ? 'درمیانہ' : 'کم') + '</span></td>' +
      '<td><b>' + esc(action.title) + '</b><div class="mut">' + esc(action.action) + '</div><div class="mut">مہینہ: ' + esc(action.month || '—') + ' · ' + esc(statusLabel) + '</div></td>' +
      '<td><select aria-label="Action کی حالت" onchange="updateWorkloadAction(' + action.id + ',this.value)">' +
      ['open', 'in-progress', 'done'].map(function(status) {
        return '<option value="' + status + '"' + (action.status === status ? ' selected' : '') + '>' + (status === 'done' ? 'مکمل' : status === 'in-progress' ? 'عمل جاری' : 'زیر التوا') + '</option>';
      }).join('') + '</select></td>' +
      '<td><button class="s d" onclick="deleteWorkloadAction(' + action.id + ')">' + (delId === 'workload-action-' + action.id ? 'پکا حذف؟' : 'حذف') + '</button></td></tr>';
  }).join('');
  var recommendationRows = recommendations.recommendations.map(function(recommendation) {
    return '<li>' + esc(recommendation) + '</li>';
  }).join('');
  return '<div class="workload-layout"><div class="workload-print-header"><h1>کام کا بوجھ انتظامی رپورٹ</h1>' +
    '<div>مہینہ: ' + esc(workloadMonth) + ' · تاریخِ پرنٹ: ' + esc(fmt(today)) + '</div></div>' +
    '<h1>کام کا بوجھ انتظام</h1>' +
    '<div class="mut">کام کی مقدار، تکرار، معیارِ وقت، دستیاب صلاحیت اور بوجھ کا فرق ڈیٹا کی بنیاد پر منظم کریں۔</div>' +
    '<div class="card workload-controls"><div class="row"><div><label>ماہ منتخب کریں</label><input type="month" value="' + esc(workloadMonth) + '" onchange="setWorkloadMonth(this.value)"></div>' +
    '<div><label>دستیاب صلاحیت (گھنٹے / ماہ)</label><input id="workloadCapacityHours" type="number" min="0" value="' + (summary.capacityMinutes / 60) + '"></div>' +
    '<div><button class="p" onclick="saveWorkloadCapacity()">صلاحیت محفوظ کریں</button></div></div>' +
    '<div class="mut">PDF کی مثال کے مطابق ابتدائی دستیاب صلاحیت 160 گھنٹے فی ماہ ہے۔</div></div>' +
    '<div class="workload-stats stats"><div><b>' + formatMinutes(summary.actualMinutes) + '</b>مشاہدہ شدہ کام کا بوجھ</div>' +
    '<div><b>' + formatMinutes(summary.projectedMinutes) + '</b>ضروری کام کا بوجھ</div>' +
    '<div><b>' + summary.utilization + '%</b>صلاحیت کا استعمال</div></div>' +
    '<div class="card workload-gap ' + statusClass + '"><h2>صلاحیت کا فرق</h2><div><b>' + esc(status) + '</b></div>' +
    '<div class="mut">پیمائش شدہ کام: ' + summary.measured + ' / ' + summary.totalTasks + ' · مکمل کام کا بوجھ: ' + formatMinutes(summary.completedMinutes) + '</div></div>' +
    '<div class="card workload-recommendations ' + recommendations.status + '"><h2>ڈیٹا کی بنیاد پر کارروائی کا منصوبہ</h2>' +
    '<div class="workload-status"><b>' + esc(recommendations.statusLabel) + '</b><span class="mut">استعمال: ' + summary.utilization + '% · ' +
    'پیمائش شدہ: ' + summary.measured + '/' + summary.totalTasks + '</span></div><ul>' + recommendationRows + '</ul>' +
    '<div class="mut">اہم اصول: پہلے عمل میں بہتری کریں، پھر اہلکاروں/صلاحیت کا فیصلہ کریں۔</div></div>' +
    '<div class="card workload-actions scroll"><h2>ماہانہ بہتری کا کارروائی منصوبہ</h2>' +
    '<table><thead><tr><th>ترجیح</th><th>کارروائی / ثبوت</th><th>عمل</th></tr></thead><tbody>' + actionRows + '</tbody></table></div>' +
    '<div class="card workload-saved-actions scroll"><h2>محفوظ کارروائی منصوبہ (' + S.workload.actions.length + ')</h2>' +
    '<table><thead><tr><th>ترجیح</th><th>کارروائی / ثبوت</th><th>حالت</th><th>عمل</th></tr></thead><tbody>' +
    (savedActionRows || '<tr><td colspan="4" class="empty">ابھی کوئی کارروائی محفوظ نہیں۔</td></tr>') + '</tbody></table></div>' +
    '<div class="card scroll"><h2>ٹاسک کیٹیگری کے مطابق بوجھ</h2><table><thead><tr><th>کیٹیگری</th><th class="n">کام</th><th class="n">مشاہدہ شدہ</th><th class="n">متوقع</th></tr></thead><tbody>' +
    taskCategoryRows + '</tbody></table></div>' +
    '<div class="card scroll"><h2>کام کی نوعیت کے مطابق بوجھ</h2><table><thead><tr><th>نوعیت</th><th class="n">کام</th><th class="n">مشاہدہ شدہ</th><th class="n">متوقع</th></tr></thead><tbody>' +
    categoryRows + '</tbody></table><div class="workload-category-descriptions"><h3>نوعیتوں کا مختصر مطلب</h3>' +
    categoryDescriptions + '</div></div>' +
    '<div class="card workload-metrics scroll"><h2>تمام کاموں کی پیمائش</h2><div class="mut">Settings کی تمام کیٹیگریز اور کام یہاں دکھائے جاتے ہیں۔ نام کی ترمیم یا حذف Settings کے ساتھ sync ہوگی۔</div>' +
    '<table><thead><tr><th>کام / عنوان</th><th>کام کی نوعیت</th><th>معیارِ وقت</th><th>تکرار</th><th>مدت</th><th>مشاہدہ شدہ</th><th>فرق</th><th>ثبوت / نوٹ</th><th>وقت کی پیمائش</th><th>پیمائش محفوظ</th><th>کام کی ترتیب</th></tr></thead><tbody>' +
    (metricRows || '<tr><td colspan="11" class="empty">کوئی کیٹیگری دستیاب نہیں۔</td></tr>') + '</tbody></table></div>' +
    '<div class="row noprint workload-export"><button class="p" onclick="exportXlsx()">📊 ایکسل ڈاؤنلوڈ</button>' +
    '<button class="p" onclick="window.print()">🖨️ پی ڈی ایف / پرنٹ</button></div></div>';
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
  return '<div class="card scroll report-details"><h2>تفصیلی اندراجات (' + L.length + ')</h2><table><thead><tr><th>تاریخ</th><th>صوبہ / ڈویژن</th><th>ٹاسک و عنوان</th><th>کام کی نوعیت</th><th>معیارِ وقت</th><th>تکرار / مدت</th><th>کام کا بوجھ</th><th>پلیٹ فارم</th><th>کوڈ</th><th class="n">تعداد</th><th>حالت</th><th>فالو اپ</th></tr></thead><tbody>' +
    L.slice().sort(function(a, b) { return a.date === b.date ? (a.id || 0) - (b.id || 0) : a.date < b.date ? 1 : -1; }).map(function(e) {
      var loc = locLabel(e), metric = workloadMetricFor(catOf(e), e.heading);
      var standardMinutes = e.standardMinutes != null ? Number(e.standardMinutes) : Number(metric.standardMinutes) || 0;
      var frequency = e.frequency != null ? Number(e.frequency) : Number(metric.frequency) || 0;
      var frequencyPeriod = e.frequencyPeriod || metric.frequencyPeriod || 'monthly';
      var periodLabel = FREQUENCY_PERIODS.find(function(item) { return item.id === frequencyPeriod; });
      return '<tr><td>' + esc(e.date) + '</td><td>' + esc(loc || '—') + '</td><td><div class="mut" style="font-size:.78rem">' + esc(catOf(e)) + (e.routineFrequency ? ' · ' + routineFrequencyLabel(e.routineFrequency) : '') + '</div><b>' + esc(e.heading) + '</b>' + (e.desc ? '<div class="mut">' + esc(e.desc) + '</div>' : '') + (e.fnote ? '<div class="mut">نوٹ: ' + esc(e.fnote) + '</div>' : '') + '</td>' +
        '<td>' + esc(categoryLabel(e.workCategory || metric.workCategory)) + '</td>' +
        '<td class="n">' + (standardMinutes ? formatMinutes(standardMinutes) : '—') + '</td>' +
        '<td class="n">' + (frequency ? frequency + ' · ' + esc(periodLabel ? periodLabel.label : 'ماہانہ') : '—') + '</td>' +
        '<td class="n">' + (standardMinutes ? formatMinutes(workloadMinutesForEntry(e)) : '—') + '</td>' +
        '<td>' + esc(e.platform) + '</td><td>' + esc(e.emp || '—') + '</td><td class="n">' + (Number(e.count) || 1) + '</td><td>' + (e.done ? 'مکمل' : 'باقی') + '</td><td>' + (e.fu ? (e.fdone ? 'مکمل' : esc(e.fdate || 'باقی')) : '—') + '</td></tr>';
    }).join('') +
    '</tbody></table></div>';
}

function vReport() {
  var r = range();
  var validRange = !!(r[0] && r[1] && r[0] <= r[1]), L = validRange ? reportEntries(r) : [], D = L.filter(function(e) { return e.done; });
  var solved = D.reduce(function(a, e) { return a + e.count; }, 0), F = L.filter(function(e) { return e.fu; }), FP = F.filter(function(e) { return !e.fdone; }).length;
  var measuredWorkload = L.reduce(function(total, entry) { return total + workloadMinutesForEntry(entry); }, 0);
  var measuredTasks = L.filter(function(entry) {
    var metric = workloadMetricFor(catOf(entry), entry.heading);
    return entry.standardMinutes != null ? Number(entry.standardMinutes) > 0 : Number(metric.standardMinutes) > 0;
  }).length;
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
    '<div class="card follow-summary">فالو اپ: کل <b>' + F.length + '</b> · باقی <b>' + FP + '</b> · غیر مکمل ٹاسک <b>' + (L.length - D.length) + '</b>' +
    '<div>مشاہدہ شدہ کام کا بوجھ: <b>' + formatMinutes(measuredWorkload) + '</b> · پیمائش شدہ کام: <b>' + measuredTasks + ' / ' + L.length + '</b></div></div></div>' +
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
    S.workload.metrics.forEach(function(metric) { if (metric.cat === old) metric.cat = value; });
    c.items.forEach(function(heading) {
      var oldKey = taskCategoryStorageKey(old, heading), classification = S.workload.taskCategories[oldKey];
      if (classification) {
        delete S.workload.taskCategories[oldKey];
        S.workload.taskCategories[taskCategoryStorageKey(value, heading)] = classification;
      }
    });
    c.name = value;
  } else if (type === 'item') {
    var cat = S.cats[ci], oldHeading = cat.items[ii], oldCat = cat.name;
    if (cat.items.some(function(x, i) { return i !== ii && x === value; })) { msg = 'یہ عنوان اس ٹاسک میں پہلے سے موجود ہے۔'; render(); return; }
    S.entries.forEach(function(e) { if (e.heading === oldHeading && (e.cat === oldCat || (!e.cat && catOf(e) === oldCat))) e.heading = value; });
    S.routines.forEach(function(routine) { if (routine.heading === oldHeading && routine.cat === oldCat) routine.heading = value; });
    S.workload.metrics.forEach(function(metric) { if (metric.cat === oldCat && metric.heading === oldHeading) metric.heading = value; });
    var taskKey = taskCategoryStorageKey(oldCat, oldHeading), taskClassification = S.workload.taskCategories[taskKey];
    if (taskClassification) {
      delete S.workload.taskCategories[taskKey];
      S.workload.taskCategories[taskCategoryStorageKey(oldCat, value)] = taskClassification;
    }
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
    S.workload.metrics = S.workload.metrics.filter(function(metric) { return metric.cat !== removedCat.name; });
    removedCat.items.forEach(function(heading) {
      delete S.workload.taskCategories[taskCategoryStorageKey(removedCat.name, heading)];
    });
    if (rp.cat === removedCat.name) rp.cat = '';
    if (lastCat === removedCat.name) lastCat = S.cats[0].name;
    openCat = null;
  } else if (type === 'item') {
    if (S.routines.some(function(routine) { return !routine.deleted && routine.cat === S.cats[ci].name && routine.heading === S.cats[ci].items[ii]; })) {
      msg = 'اس عنوان کا روٹین پہلے حذف کریں یا دوسرا عنوان منتخب کریں۔'; delId = null; render(); return;
    }
    var removedHeading = S.cats[ci].items[ii];
    S.cats[ci].items.splice(ii, 1);
    S.workload.metrics = S.workload.metrics.filter(function(metric) {
      return !(metric.cat === S.cats[ci].name && metric.heading === removedHeading);
    });
    delete S.workload.taskCategories[taskCategoryStorageKey(S.cats[ci].name, removedHeading)];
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
  var lastGood = lastGoodBackupInfo();
  var taskClassificationRows = S.cats.map(function(cat, ci) {
    return cat.items.map(function(heading, ii) {
      var selected = taskWorkCategory(cat.name, heading);
      return '<div class="task-classification-row"><div><b>' + esc(heading) + '</b><div class="mut">' + esc(cat.name) + '</div></div>' +
        '<select id="taskCategory-' + ci + '-' + ii + '">' + WORK_CATEGORIES.map(function(category) {
          return '<option value="' + category + '"' + (category === selected ? ' selected' : '') + '>' + categoryLabel(category) + '</option>';
        }).join('') + '</select>' +
        '<button class="s p" onclick="saveTaskWorkCategoryAt(' + ci + ',' + ii + ')">محفوظ</button></div>';
    }).join('');
  }).join('');
  return '<div class="settings-layout"><h1>ترتیبات</h1><div class="card settings-actions"><h2>ٹاسک اور عنوانات</h2><div class="mut">⠿ کو پکڑ کر ترتیب بدلیں، یا الف ب کا بٹن دبائیں۔</div><div class="row" style="margin:6px 0"><input id="ncat" placeholder="نیا ٹاسک / زمرہ"><button class="p" style="flex:none" onclick="addC()">شامل کریں</button><button class="s" onclick="sortSettings(\'category\',0)">ٹاسک الف ب ترتیب</button></div><button class="s" onclick="restoreD()">ڈیفالٹ ٹاسک و صوبے بحال کریں</button><div>' + esc(msg) + '</div></div>' +
    '<div class="settings-categories">' + S.cats.map(function(c, ci) { return '<details class="card setting-category" ondragover="event.preventDefault()" ondrop="dropSetting(event,\'category\',' + ci + ',0)" ' + (openCat === ci ? 'open' : '') + '><summary><span class="drag-handle" draggable="true" ondragstart="dragSetting(event,\'category\',' + ci + ',0)" title="کھینچ کر ترتیب بدلیں" aria-label="کھینچ کر ترتیب بدلیں">⠿</span><b>' + esc(c.name) + '</b> <span class="mut">(' + c.items.length + ')</span></summary>' + settingControl('category', ci, 0, c.name) + c.items.map(function(x, ii) { return settingControl('item', ci, ii, x); }).join('') + '<div class="row settings-add-item" style="margin-top:6px"><input id="ni' + ci + '" placeholder="نیا عنوان" onkeydown="if(event.key===\'Enter\')addI(' + ci + ')"><button class="p s" onclick="addI(' + ci + ')">شامل</button><button class="s" onclick="sortSettings(\'item\',' + ci + ')">عنوانات الف ب ترتیب</button></div></details>'; }).join('') + '</div>' +

    '<div class="settings-tools">' +
    '<div class="card workload-settings"><h2>کام کی قسم کے مطابق ٹاسک</h2><div class="mut">ہر task کو بنیادی، سپورٹ، کوآرڈینیشن، انتظامی یا غیر ضروری/دوبارہ کام میں assign کریں۔</div>' +
    '<div class="task-classification-list">' + (taskClassificationRows || '<div class="empty">کوئی task دستیاب نہیں۔</div>') + '</div></div>' +
    '<div class="card"><h2>📍 صوبے اور ڈویژنز</h2><div class="mut">رپورٹنگ کے لیے صوبے اور ان کے ماتحت ڈویژنز یہاں سے منظم کریں۔</div><div class="row" style="margin:8px 0"><input id="nprov" placeholder="نیا صوبہ (مثلاً پنجاب)"><button class="p s" onclick="addProv()">شامل کریں</button></div>' +
    S.provs.map(function(p, pi) { return '<details class="setting-category" style="border-bottom:1px solid var(--line);padding:6px 0" ' + (openProv === pi ? 'open' : '') + '><summary><b>' + esc(p.name) + '</b> <span class="mut">(' + p.divs.length + ' ڈویژن)</span></summary><div class="row it"><span><b>' + esc(p.name) + '</b></span><button class="s d" onclick="delProv(' + pi + ')">' + (delId === 'del-prov-' + pi ? 'پکا حذف؟' : 'صوبہ حذف') + '</button></div>' + p.divs.map(function(d, di) { return '<div class="row it"><span>' + esc(d) + '</span><button class="s d" onclick="delDiv(' + pi + ',' + di + ')">' + (delId === 'del-div-' + pi + '-' + di ? 'پکا حذف؟' : 'حذف') + '</button></div>'; }).join('') + '<div class="row" style="margin-top:6px"><input id="ndiv' + pi + '" placeholder="نیا ڈویژن (مثلاً ملتان)" onkeydown="if(event.key===\'Enter\')addDiv(' + pi + ')"><button class="p s" onclick="addDiv(' + pi + ')">ڈویژن شامل</button></div></details>'; }).join('') + '</div>' +

    '<div class="card"><h2>پلیٹ فارم</h2><div class="row"><input id="nplatforms" placeholder="نیا نام لکھیں" onkeydown="if(event.key===\'Enter\')addL(\'platforms\')"><button class="p" onclick="addL(\'platforms\')">شامل کریں</button><button class="s" onclick="sortSettings(\'platform\',0)">الف ب ترتیب</button></div>' + S.platforms.map(function(x, i) { return settingControl('platform', i, 0, x); }).join('') + '</div>' +
    '<div class="card"><h2>بیک اپ</h2><div class="mut">Sync حالت: <span class="sync-status' + (syncState === 'error' ? ' error' : '') + '" id="sync-status-settings" role="status" title="' + esc(syncDetail || syncLabel()) + '">' + syncLabel() + '</span></div><div class="mut">ڈیٹا Firebase کے ساتھ sync ہوتا ہے۔ محفوظ رکھنے کے لیے JSON backup ڈاؤنلوڈ کریں۔</div>' +
    '<div class="mut">آخری محفوظ state: ' + (lastGood ? esc(lastGood.savedAt) : 'دستیاب نہیں') + '</div><textarea id="bk" placeholder="بیک اپ یہاں آئے گا یا بحال کرنے کے لیے یہاں پیسٹ کریں"></textarea><div class="row" style="margin-top:6px"><button onclick="showBackup()">بیک اپ دکھائیں</button><button class="p" onclick="downloadBackup()">JSON ڈاؤنلوڈ</button><button onclick="rest()">بیک اپ بحال کریں</button>' +
    (lastGood ? '<button onclick="restoreLastGood()">آخری محفوظ state</button>' : '') + '</div></div></div></div>';
}

function rest() {
  try {
    var parsed = JSON.parse($('#bk').value), o = parsed && parsed.data ? parsed.data : parsed;
    if (!Array.isArray(o.entries) || !Array.isArray(o.cats) || !Array.isArray(o.provs) || !Array.isArray(o.platforms)) throw 0;
    if (o.entries.some(function(entry) { return !entry || typeof entry !== 'object' || !validISODate(entry.date); })) throw 0;
    S = normalizeState(o);
    save();
    msg = 'بیک اپ بحال ہو گیا۔';
  } catch (e) { msg = 'بیک اپ درست نہیں؛ entries، cats، provs اور platforms موجود ہونا ضروری ہیں۔'; }
  render();
}

function backupPayload() {
  return {
    exportedAt: new Date().toISOString(),
    appVersion: 2,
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
  S = normalizeState(backup.data);
  persistLocal();
  save();
  msg = 'آخری محفوظ state بحال ہو گئی۔';
  render();
  toast('آخری محفوظ بیک اپ بحال ہو گیا');
}
function showBackup() {
  $('#bk').value = JSON.stringify(backupPayload(), null, 2);
}

function render() {
  var fp = S.entries.filter(function(e) { return e.fu && !e.fdone; }).length;
  $('#app').innerHTML = { today: vToday, search: vSearch, workload: vWorkload, follow: vFollow, report: vReport, set: vSet, routines: vRoutines }[tab]();
  $('#nav').innerHTML =
    '<div class="nav-brand"><div class="logo-badge">📒</div><div class="nav-brand-text"><b>روزانہ ورک لوڈ ٹریکر</b><span>DAILY DIARY</span></div></div>' +
    '<div class="nav-links">' + [['today', '<i>📅</i>آج'], ['search', '<i>🔍</i>تلاش'], ['workload', '<i>📐</i>کام کا بوجھ'], ['routines', '<i>🔁</i>روٹین'], ['follow', '<i>🔔</i>فالو اپ' + (fp ? ' (' + fp + ')' : '')], ['report', '<i>📊</i>رپورٹ'], ['set', '<i>⚙️</i>ترتیبات']].map(function(t) { return '<button class="' + (tab === t[0] ? 'on' : '') + '" onclick="go(\'' + t[0] + '\')">' + t[1] + '</button>'; }).join('') + '</div>' +
    '<div class="nav-actions"><span class="sync-status' + (syncState === 'error' ? ' error' : '') + '" id="sync-status" role="status" title="' + esc(syncDetail || syncLabel()) + '">' + syncLabel() + '</span><button class="theme-btn" onclick="toggleTheme()" aria-label="تھیم بدلیں" title="لائٹ / ڈارک تھیم">' + (curDark() ? '☀️' : '🌙') + '</button></div>' +
    '<button class="theme-btn" onclick="toggleTheme()" aria-label="تھیم بدلیں">' + (curDark() ? '☀️' : '🌙') + '</button>';
  if (tab === 'today') filterToday(todaySearch);
  if (tab === 'today') updateEntryWorkloadPreview();
  if (tab === 'search') filterAllSearch();
}

function repRows(L) {
  return L.slice().sort(function(a, b) { return a.date < b.date ? -1 : 1; }).map(function(e) {
    var metric = workloadMetricFor(catOf(e), e.heading);
    return { 'تاریخ': e.date, 'صوبہ': e.prov || '', 'ڈویژن': e.div || '', 'کام': catOf(e), 'دورانیہ': e.routineFrequency ? routineFrequencyLabel(e.routineFrequency) : '', 'عنوان': e.heading, 'پلیٹ فارم': e.platform, 'ملازم کوڈ': e.emp, 'تعداد': e.count, 'کام کی نوعیت': categoryLabel(e.workCategory || metric.workCategory), 'معیارِ وقت (منٹ)': e.standardMinutes != null ? e.standardMinutes : metric.standardMinutes, 'کام کا بوجھ (منٹ)': workloadMinutesForEntry(e), 'تفصیل': e.desc, 'حالت': e.done ? 'مکمل' : 'باقی', 'فالو اپ': e.fu ? (e.fdone ? 'مکمل' : 'باقی') : '', 'فالو اپ تاریخ': e.fu ? e.fdate : '', 'فالو اپ نوٹ': e.fnote || '' };
  });
}
function sumRows(L, fn) { return grp(L, fn).map(function(x) { return { 'نام': x[0], 'کل': x[1].t, 'مکمل': x[1].d, 'حل شدہ مسائل': x[1].c }; }); }
function workloadExportRows() {
  return workloadTaskMetrics().map(function(metric) {
    var projected = (Number(metric.standardMinutes) || 0) * (Number(metric.frequency) || 0) * workloadMonthlyFactor(metric.frequencyPeriod);
    return {
      'کام': metric.cat,
      'عنوان': metric.heading,
      'کام کی نوعیت': categoryLabel(metric.workCategory),
      'معیارِ وقت (منٹ)': metric.standardMinutes,
      'تکرار': metric.frequency,
      'مدت': FREQUENCY_PERIODS.find(function(period) { return period.id === metric.frequencyPeriod; }).label,
      'ماہانہ ضروری بوجھ (منٹ)': projected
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
  [['اندراجات', repRows(L)], ['بوجھ کی پیمائش', workloadExportRows()], ['کارروائی منصوبہ', workloadActionExportRows()], ['صوبہ وار', sumRows(L.filter(function(e) { return e.prov; }), function(e) { return e.prov; })], ['ڈویژن وار', sumRows(L.filter(function(e) { return e.div; }), function(e) { return e.prov ? e.div + ' (' + e.prov + ')' : e.div; })], ['کام وار', sumRows(L, catOf)], ['عنوان وار', sumRows(L, function(e) { return e.heading; })], ['پلیٹ فارم وار', sumRows(L, function(e) { return e.platform; })], ['ملازم کوڈ وار', sumRows(L.filter(function(e) { return e.emp; }), function(e) { return e.emp; })], ['مدت کا موازنہ', compareRows(L, prev)]].forEach(function(s) {
    if (s[1].length) XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(s[1]), s[0]);
  });
  wb.Workbook = { Views: [{ RTL: true }] };
  XLSX.writeFile(wb, name + '.xlsx');
}
function alert_(t) { msg = t; render(); }
render();
initFirebaseSync();