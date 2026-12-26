/* No network or Firebase SDK. Run: node --test tests/workload.test.cjs */
const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function fixture() {
  const store = new Map();
  const ctx = vm.createContext({
    console, setTimeout, clearTimeout,
    document: {documentElement:{setAttribute(){},removeAttribute(){}},querySelector(){return null},querySelectorAll(){return []}},
    localStorage: {getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)},
    matchMedia:()=>({matches:false})
  });
  let source = fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8').replace(/render\(\);\s*initFirebaseSync\(\);\s*$/,'');
  vm.runInContext(source,ctx);
  const run = s => vm.runInContext(s,ctx);
  run(`
    render=function(){};save=function(){};toast=function(){};
    confirmAction=function(t,n,d,fn){fn();};
    S=normalizeState({schemaVersion:3,cats:[{name:'A',items:['H','H2']},{name:'B',items:['H']}],provs:[],platforms:['Email'],routines:[],
      entries:[{id:1,cat:'A',heading:'H',date:'2026-12-01',count:3,done:true},{id:2,cat:'B',heading:'H',date:'2026-11-01',count:1,done:false}],
      workload:{capacityMinutes:0,metrics:[{cat:'A',heading:'H',workCategory:'admin',standardMinutes:15,frequency:2,frequencyPeriod:'daily',observedMinutes:18,evidence:'test'},{cat:'B',heading:'H',workCategory:'core',standardMinutes:20,frequency:1,frequencyPeriod:'monthly'}]}})
  `);
  return { run, get: s=>JSON.parse(JSON.stringify(run(s))) };
}
test('month totals agree with task, heading and work type breakdowns',()=>{
  const {get,run}=fixture();
  const s=get("workloadSummary('2026-12')");
  assert.equal(s.actualMinutes,45); assert.equal(s.completedMinutes,45); assert.equal(s.projectedMinutes,680); assert.equal(s.capacityMinutes,0);
  for(const expr of ["workloadTaskCategoryRows('2026-12').reduce((t,r)=>t+r[1].observed,0)","workloadCategoryRows('2026-12').reduce((t,r)=>t+r[1].observed,0)","workloadHeadingRows('2026-12').reduce((t,r)=>t+r.logged,0)"]) assert.equal(run(expr),45);
});
test('standard changes preserve observed study and update linked estimates',()=>{
  const {run}=fixture();
  run("saveWorkloadMetric({cat:'A',heading:'H',workCategory:'admin',standardMinutes:30,frequency:2,frequencyPeriod:'daily'})");
  assert.equal(run("workloadMetricFor('A','H').evidence"),'test');
  assert.equal(run("workloadMetricFor('A','H').observedMinutes"),18);
  assert.equal(run('workloadMinutesForEntry(S.entries[0])'),90);
});
test('actual diary time stays separate from workload standard and reports extra time',()=>{
  const {run,get}=fixture();
  run("S.entries[0].actualMinutes=45");
  assert.equal(run('workloadMinutesForEntry(S.entries[0])'),45);
  assert.equal(run('actualMinutesForEntry(S.entries[0])'),45);
  assert.equal(run('extraMinutesForEntry(S.entries[0])'),0);
  run("S.entries[0].actualMinutes=60");
  assert.equal(run("workloadMetricFor('A','H').standardMinutes"),15);
  assert.equal(run('workloadMinutesForEntry(S.entries[0])'),45);
  assert.equal(run('actualMinutesForEntry(S.entries[0])'),60);
  assert.equal(run('extraMinutesForEntry(S.entries[0])'),15);
  const s=get("workloadSummary('2026-12')");
  assert.equal(s.actualMinutes,80);
  assert.equal(s.projectedMinutes,680);
});
test('deleting heading preserves history and stops its planned workload',()=>{
  const {run,get}=fixture();
  run("S.routines.push({id:7,cat:'A',heading:'H'});deleteSetting('item',0,0)");
  assert.deepEqual(get("itemsOf('A')"),['H2']);
  assert.equal(run('S.entries[0].archivedTask'),true);
  assert.equal(run('S.routines[0].deleted'),true);
  assert.equal(run('workloadMinutesForEntry(S.entries[0])'),45);
  assert.equal(run("workloadSummary('2026-12').projectedMinutes"),20);
  run("S.cats[0].items.push('H');saveWorkloadMetric({cat:'A',heading:'H',workCategory:'core',standardMinutes:99,frequency:1,frequencyPeriod:'monthly'})");
  assert.equal(run('workloadMinutesForEntry(S.entries[0])'),45);
});
test('three-way sync retains deletion and unrelated new remote entry',()=>{
  const {run,get}=fixture();
  run("var base=cloneState(S);var remote=cloneState(S);deleteSetting('item',0,0);remote.entries.push({id:9,cat:'B',heading:'H',date:'2026-12-01',count:2});S=mergeStates(base,S,remote)");
  assert.deepEqual(get("itemsOf('A')"),['H2']);
  assert.equal(run('S.entries.length'),3);
  assert.equal(run('workloadMinutesForEntry(S.entries[0])'),45);
  assert.equal(run("workloadSummary('2026-12').actualMinutes"),85);
});
test('Firebase omitted empty arrays remain empty and zero capacity remains zero',()=>{
  const {get}=fixture();
  const s=get("normalizeState({schemaVersion:3,workload:{capacityMinutes:0}})");
  assert.deepEqual(s.cats,[]);assert.deepEqual(s.provs,[]);assert.deepEqual(s.platforms,[]);assert.equal(s.workload.capacityMinutes,0);
});
test('report filters and export isolate repeated headings under separate tasks',()=>{
  const {run,get}=fixture();
  run("rp.mode='year';rp.year='2026';rp.cat='A';rp.heading='H'");
  assert.deepEqual(get('reportEntries(range()).map(e=>e.id)'),[1]);
  assert.equal(run('repRows(reportEntries(range()))[0]["کام کا بوجھ (منٹ)"]'),45);
});
test('task heading order follows Settings order',()=>{
  const {run,get}=fixture();
  run("moveSetting('category',1,0,-1)");
  assert.deepEqual(get("workloadTaskMetrics().map(m=>m.cat+':'+m.heading)"),['B:H','A:H','A:H2']);
});
test('time formatting and monthly summary report agree on hours and minutes per task',()=>{
  const {run,get}=fixture();
  assert.equal(run("formatMinutes(0)"),'0 منٹ');
  assert.equal(run("formatMinutes(60)"),'1 گھنٹہ');
  assert.equal(run("formatMinutes(135)"),'2 گھنٹے 15 منٹ');
  assert.equal(run("formatMinutes(119.996)"),'2 گھنٹے');
  run("S.entries.push({id:5,cat:'B',heading:'H',date:'2026-12-05',count:4,done:false})");
  const s=get("monthlyTaskSummaryData('2026-12')");
  assert.equal(s.totalEntries,2);
  assert.equal(s.completedEntries,1);
  assert.equal(s.totalMinutes,125);
  assert.equal(s.completedMinutes,45);
  assert.deepEqual(s.tasks.map(t=>[t.cat,t.minutes,t.completedMinutes]),[['A',45,45],['B',80,0]]);
  const html=run("monthlySummaryReportHtml('2026-12')");
  assert.ok(html.includes('2 گھنٹے 5 منٹ'));
  assert.ok(html.includes('45 منٹ'));
});
test('state normalization and export helpers harden against prototype pollution, type confusion, XSS, and CSV injection',()=>{
  const {run,get}=fixture();
  run("var bad=JSON.parse('{\"schemaVersion\":3,\"__proto__\":{\"polluted\":true},\"cats\":[{\"name\":\"T\",\"items\":[\"I\"]}],\"provs\":[],\"platforms\":[],\"entries\":[{\"id\":10,\"cat\":\"T\",\"heading\":\"I\",\"date\":\"2026-12-01\",\"count\":2,\"done\":\"false\",\"emp\":{\"x\":1}}],\"workload\":{\"capacityMinutes\":600,\"metrics\":[],\"actions\":[{\"id\":null,\"title\":\"bad\",\"status\":\"open\"}],\"categoryLabels\":{\"core\":\"X\",\"__proto__\":{\"p2\":true}},\"taskCategories\":{\"tc-bad\":\"evil\"}}}');S=normalizeState(bad)");
  assert.equal(run('({}).polluted'),undefined);
  assert.equal(run('({}).p2'),undefined);
  assert.equal(get('S.entries[0].done'),false);
  assert.equal(get('S.entries[0].emp'),'');
  assert.equal(get('S.workload.actions').length,0);
  assert.equal(Object.keys(get('S.workload.taskCategories')).length,0);
  assert.equal(run("esc(\"<img src='x' `y`>\")"),'&lt;img src=&#39;x&#39; &#96;y&#96;&gt;');
  assert.equal(run("csvCell(' =cmd|calc')"),"\"' =cmd|calc\"");
  assert.equal(run("csvCell('\\t+1+1')"),"\"'\t+1+1\"");
  assert.equal(run("csvCell(-25)"),'-25');
});
