var THEME=null;try{THEME=localStorage.getItem('wt-theme')}catch(e){}
function applyTheme(){if(THEME)document.documentElement.setAttribute('data-theme',THEME);else document.documentElement.removeAttribute('data-theme')}
function curDark(){return THEME?THEME==='dark':matchMedia('(prefers-color-scheme:dark)').matches}
function toggleTheme(){THEME=curDark()?'light':'dark';try{localStorage.setItem('wt-theme',THEME)}catch(e){}applyTheme();render()}
applyTheme();
var CATS=[
{name:'1۔ میلز',items:['اجارہ، تبادلہ، ریکارڈ کاپی، بحالی میلز','ویکنسی ٹرانسفر میلز','افتاء رہنمائی میلز']},
{name:'2۔ فالو اپ یاد دہانی',items:['یاد دہانی: اجارہ، تبادلہ، ریکارڈ کاپی، ریکارڈ بحالی میلز','یاد دہانی: پی میلز','یاد دہانی: افتاء رہنمائی','یاد دہانی: واٹس ایپ']},
{name:'3۔ ذمہ داران واٹس ایپ / کالز',items:['جنرل واٹس ایپ: اجارہ، تبادلہ، ریکارڈ کاپی، ریکارڈ بحالی، ویکنسی ٹرانسفر','ویکنسی ٹرانسفر واٹس ایپ','پی میلز سے متعلق واٹس ایپ','افتاء رہنمائی سے متعلق واٹس ایپ','واٹس ایپ گروپ کال','واٹس ایپ کال','نمبر کال']},
{name:'4۔ پی میلز ریجن تصدیقات',items:['تصاویر','اسناد','ریجن تصدیقات جائزہ','ہیڈ آفس تصدیقات جائزہ']},
{name:'5۔ شعبہ کارکردگی',items:['شعبہ کارکردگی جائزہ فالو اپ']},
{name:'6۔ سافٹ ویئر',items:['سافٹ ویئر جائزہ فالو اپ']},
{name:'7۔ میٹنگز و مشورے',items:['میٹنگز و مشورے']},
{name:'8۔ تاریخ کے مطابق کام',items:['یکم تا 5: سیلری تیاری','یکم تا 5: غیر تیار شدہ سیلری','یکم تا 5: سیلری ریکوسٹیں','یکم تا 5: حاضری و سیلری سے متعلقہ پی میلز','یکم تا 5: شعبہ کارکردگی','یکم تا 5: معذرت / چھوڑ جانے والوں کے سبب شوکاز نوٹس سے متعلقہ پی میلز','6 تا 16: کاموں کی تفصیل / نوعیت','ماہانہ میٹنگز و مشورے']}];
var DEF={cats:CATS,platforms:['واٹس ایپ','جی میل','فون کال','دیگر'],entries:[]};
var S={};try{S=JSON.parse(localStorage.getItem('wt1'))||{}}catch(e){}
S=Object.assign({},DEF,S);S.cats=JSON.parse(JSON.stringify(S.cats));
if(S.headings){if(S.headings.length)S.cats.push({name:'دیگر',items:S.headings});delete S.headings}
var plat=null,lastCat=null;
function catOf(e){if(e.cat)return e.cat;for(var i=0;i<S.cats.length;i++)if(S.cats[i].items.indexOf(e.heading)>=0)return S.cats[i].name;return 'دیگر'}
function itemsOf(c){var x=S.cats.find(function(k){return k.name===c});return x?x.items:[]}
function taskNumber(c){var m=String(c||'').match(/^\s*(\d+)/);return m?Number(m[1]):0}
function platformsFor(c){
 var list=S.platforms.slice(),n=taskNumber(c);
 if(n===2||n===3||n===4){
  var at=list.indexOf('جی میل');
  if(at>=0)list.splice(at,1);
  if(list.indexOf('پی میل')<0)list.splice(at<0?list.length:Math.min(at,list.length),0,'پی میل')
 }
 return list
}
function reportPlatforms(){
 var list=S.platforms.slice();
 if((S.entries.some(function(e){return e.platform==='پی میل'})||S.cats.some(function(c){var n=taskNumber(c.name);return n===2||n===3||n===4}))&&list.indexOf('پی میل')<0)list.push('پی میل');
 return list
}
function platformButtons(list){return list.map(function(p){return '<button type="button" data-p="'+esc(p)+'" class="'+(p===plat?'on':'')+'" onclick="pickP(this.dataset.p)">'+esc(p)+'</button>'}).join('')}
function setCat(c){
 $('#fh').innerHTML=opts(itemsOf(c),'');
 var list=platformsFor(c),entry=S.entries.find(function(e){return e.id===editId});
 if(entry&&catOf(entry)===c&&list.indexOf(entry.platform)<0)list.push(entry.platform);
 if(list.indexOf(plat)<0)plat=plat==='پی میل'&&list.indexOf('جی میل')>=0?'جی میل':list.indexOf('پی میل')>=0?'پی میل':list[0]||'';
 $('#fp').innerHTML=platformButtons(list)
}
function pickP(p){plat=p;document.querySelectorAll('#fp button').forEach(function(b){b.classList.toggle('on',b.dataset.p===p)})}
function step(n){var i=$('#fc');i.value=Math.max(1,(parseInt(i.value)||1)+n)}
function toast(t){var x=$('#toast');x.textContent=t;x.classList.add('show');setTimeout(function(){x.classList.remove('show')},1700)}
function save(){try{localStorage.setItem('wt1',JSON.stringify(S))}catch(e){}}
var $=function(s){return document.querySelector(s)};
var pad=function(n){return String(n).padStart(2,'0')};
var iso=function(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
var parse=function(s){var a=s.split('-').map(Number);return new Date(a[0],a[1]-1,a[2])};
var addD=function(s,n){var d=parse(s);d.setDate(d.getDate()+n);return iso(d)};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var today=iso(new Date()),day=today,tab='today',editId=null,delId=null,msg='',settingEdit=null,openCat=null,sortDrag=null;
var rp={mode:'day',date:today,month:today.slice(0,7),year:today.slice(0,4),start:today.slice(0,7)+'-01',end:today,cat:'',platform:'',emp:'',status:'all',prov:'',div:''};
var MN=['جنوری','فروری','مارچ','اپریل','مئی','جون','جولائی','اگست','ستمبر','اکتوبر','نومبر','دسمبر'];
function fmt(s){var d=parse(s);return d.getDate()+' '+MN[d.getMonth()]+' '+d.getFullYear()+' · '+['اتوار','پیر','منگل','بدھ','جمعرات','جمعہ','ہفتہ'][d.getDay()]}
function pc(p){return p==='واٹس ایپ'?'WA':p==='جی میل'?'GM':p==='فون کال'?'CA':''}
function opts(list,sel){return list.concat(sel&&list.indexOf(sel)<0?[sel]:[]).map(function(x){return '<option'+(x===sel?' selected':'')+'>'+esc(x)+'</option>'}).join('')}
function go(t){tab=t;msg='';render()}
function setDay(v){if(v){day=v;editId=null;render()}}
function card(e,showDate){
 var fu=e.fu?'<span class="chip W">فالو اپ '+(e.fdone?'مکمل':esc(e.fdate||''))+'</span>':'';
 return '<div class="card item'+(e.done?' done':'')+'"><input type="checkbox" aria-label="مکمل" '+(e.done?'checked':'')+' onchange="tog('+e.id+')"><div class="body"><div class="t"><b>'+esc(e.heading)+'</b> <span class="cnt">× '+e.count+'</span></div>'+
 '<div><span class="chip '+pc(e.platform)+'">'+esc(e.platform)+'</span>'+(e.emp?'<span class="chip">کوڈ: '+esc(e.emp)+'</span>':'')+(e.prov?'<span class="chip R">'+esc(regionLabel(e))+'</span>':'')+fu+(showDate?'<span class="mut">'+e.date+'</span>':'')+'</div>'+
 (e.desc?'<div class="mut">'+esc(e.desc)+'</div>':'')+
 '<div class="row noprint" style="margin-top:4px"><button class="s" onclick="edit('+e.id+')">ترمیم</button><button class="s d" onclick="del('+e.id+')">'+(delId===e.id?'پکا حذف؟':'حذف')+'</button></div></div></div>'}
function tog(id){var e=S.entries.find(function(x){return x.id===id});e.done=!e.done;save();render()}
function edit(id){editId=id;var e=S.entries.find(function(x){return x.id===id});day=e.date;render();scrollTo(0,0)}
function del(id){if(delId===id){S.entries=S.entries.filter(function(x){return x.id!==id});delId=null;save()}else{delId=id;setTimeout(function(){delId=null;render()},3000)}render()}
function addE(){
 var g=function(i){return $('#'+i).value.trim()};
 if(!g('fh')){msg='پہلے ٹاسک اور عنوان منتخب کریں۔';render();return}
 var o={cat:g('fcat'),heading:g('fh'),platform:plat||S.platforms[0],emp:g('fe'),desc:g('fd'),count:Math.max(1,parseInt(g('fc'))||1),fu:$('#ff').checked,fdate:g('ffd'),prov:g('fprov'),div:g('fdiv')};
 var ed=editId;lastCat=o.cat;lastProv=o.prov;lastDiv=o.div;
 if(ed){Object.assign(S.entries.find(function(x){return x.id===ed}),o);editId=null}
 else S.entries.push(Object.assign({id:Date.now(),date:day,done:false,fdone:false,fnote:''},o));
 msg='';save();render();toast(ed?'تبدیلی محفوظ ہو گئی':'اندراج شامل ہو گیا')}
function vToday(){
 var L=S.entries.filter(function(e){return e.date===day}),D=L.filter(function(e){return e.done});
 var solved=D.reduce(function(a,e){return a+e.count},0),e=S.entries.find(function(x){return x.id===editId})||{},ec=e.heading?catOf(e):(lastCat||S.cats[0].name);
 var pList=platformsFor(ec);
 if(e.platform&&pList.indexOf(e.platform)<0)pList.push(e.platform);
 if(editId)plat=e.platform;else if(pList.indexOf(plat)<0)plat=pList[0]||'';
 var pct=L.length?Math.round(D.length/L.length*100):0;
 var gs={};L.forEach(function(x){var k=catOf(x);(gs[k]=gs[k]||[]).push(x)});
 var list=Object.keys(gs).map(function(k){var a=gs[k];return '<div class="gh"><span>'+esc(k)+'</span><span class="mut">'+a.filter(function(x){return x.done}).length+'/'+a.length+'</span></div>'+a.map(function(x){return card(x)}).join('')}).join('');
 return '<div class="today-layout"><div class="sticky today-date noprint"><div class="row"><button onclick="setDay(addD(day,-1))" aria-label="پچھلا دن">›</button><input type="date" value="'+day+'" onchange="setDay(this.value)" aria-label="تاریخ"><button onclick="setDay(addD(day,1))" aria-label="اگلا دن">‹</button><button onclick="setDay(today)">آج</button></div></div>'+
 '<div class="today-head"><h1>'+fmt(day)+'</h1><div class="today-summary"><div class="stats"><div><b>'+L.length+'</b>کل اندراجات</div><div><b>'+D.length+'</b>مکمل</div><div><b>'+solved+'</b>حل شدہ مسائل</div></div>'+
 '<div class="progress"><div class="bar big"><i style="width:'+pct+'%"></i></div><div class="mut">'+pct+'٪ مکمل</div></div></div></div>'+
 '<div class="card noprint entry-form"><h2>'+(editId?'اندراج میں ترمیم':'نیا اندراج')+'</h2><label>ٹاسک</label><select id="fcat" onchange="setCat(this.value)">'+S.cats.map(function(c){return '<option'+(c.name===ec?' selected':'')+'>'+esc(c.name)+'</option>'}).join('')+(ec&&!S.cats.some(function(c){return c.name===ec})?'<option selected>'+esc(ec)+'</option>':'')+'</select>'+
 '<label style="margin-top:8px">عنوان</label><select id="fh">'+opts(itemsOf(ec),e.heading)+'</select>'+
 '<label style="margin-top:8px">پلیٹ فارم</label><div class="seg" id="fp">'+platformButtons(pList)+'</div>'+
 regionRow(editId?e.prov:lastProv,editId?e.div:lastDiv)+'<div class="row" style="margin-top:8px"><div><label>ملازم کوڈ</label><input id="fe" inputmode="numeric" value="'+esc(e.emp)+'"></div><div><label>تعداد</label><div class="step"><button type="button" onclick="step(-1)" aria-label="کم">−</button><input id="fc" type="number" min="1" value="'+(e.count||1)+'"><button type="button" onclick="step(1)" aria-label="زیادہ">+</button></div></div></div>'+
 '<details class="more"'+(e.desc||e.fu?' open':'')+'><summary>مزید تفصیل اور فالو اپ</summary><label style="margin-top:8px">تفصیل</label><textarea id="fd">'+esc(e.desc)+'</textarea>'+
 '<label class="chk"><input type="checkbox" id="ff" '+(e.fu?'checked':'')+' onchange="$(\'#fdw\').hidden=!this.checked">فالو اپ درکار ہے</label><div id="fdw" '+(e.fu?'':'hidden')+'><label>فالو اپ کی تاریخ</label><input id="ffd" type="date" value="'+(e.fdate||addD(day,1))+'"></div></details>'+
 '<div id="msg">'+esc(msg)+'</div><div class="row"><button class="p big" onclick="addE()">'+(editId?'محفوظ کریں':'شامل کریں')+'</button>'+(editId?'<button class="big" onclick="editId=null;render()">منسوخ</button>':'')+'</div></div>'+
 '<section class="entry-list">'+(L.length?list:'<div class="card empty empty-state"><span class="empty-icon">📝</span><b>آج کوئی اندراج نہیں</b><span>نیا کام دائیں جانب فارم میں درج کریں، پھر شامل کریں دبائیں۔</span></div>')+'</section></div>'}
function fuSet(id,k,v){var e=S.entries.find(function(x){return x.id===id});e[k]=v;save();render()}
function vFollow(){
 var F=S.entries.filter(function(e){return e.fu}),P=F.filter(function(e){return !e.fdone}).sort(function(a,b){return(a.fdate||'').localeCompare(b.fdate||'')}),C=F.filter(function(e){return e.fdone});
 var f=function(e){var late=!e.fdone&&e.fdate&&e.fdate<today;
  return '<div class="card"><div><b>'+esc(e.heading)+'</b> <span class="chip '+pc(e.platform)+'">'+esc(e.platform)+'</span>'+(e.emp?'<span class="chip">کوڈ: '+esc(e.emp)+'</span>':'')+(e.prov?'<span class="chip R">'+esc(regionLabel(e))+'</span>':'')+'</div>'+(e.desc?'<div class="mut">'+esc(e.desc)+'</div>':'')+
  '<div class="mut">اندراج: '+e.date+(late?' · <b style="color:var(--bad)">تاخیر</b>':'')+'</div><div class="row" style="margin-top:4px"><input type="date" value="'+esc(e.fdate)+'" onchange="fuSet('+e.id+',\'fdate\',this.value)" aria-label="فالو اپ تاریخ"><input placeholder="فالو اپ نوٹ" value="'+esc(e.fnote)+'" onchange="fuSet('+e.id+',\'fnote\',this.value)"><button class="'+(e.fdone?'':'p')+'" onclick="fuSet('+e.id+',\'fdone\','+!e.fdone+')">'+(e.fdone?'دوبارہ کھولیں':'فالو اپ مکمل')+'</button></div></div>'};
 return '<div class="follow-layout"><h1>فالو اپ ریکارڈ</h1><section class="follow-column"><h2>زیر التوا ('+P.length+')</h2>'+(P.length?P.map(f).join(''):'<div class="empty">کوئی فالو اپ باقی نہیں۔</div>')+'</section><section class="follow-column"><h2>مکمل ('+C.length+')</h2>'+(C.length?C.map(f).join(''):'<div class="empty">ابھی کوئی نہیں۔</div>')+'</section></div>'}
function wStart(s){var d=parse(s);d.setDate(d.getDate()-(d.getDay()+1)%7);return iso(d)}
function range(){var m=rp.mode;
 if(m==='day')return[rp.date,rp.date,fmt(rp.date)];
 if(m==='week'){var a=wStart(rp.date);return[a,addD(a,6),'ہفتہ: '+a+' تا '+addD(a,6)]}
 if(m==='month'){var p=rp.month.split('-'),last=iso(new Date(Number(p[0]),Number(p[1]),0));return[rp.month+'-01',last,MN[p[1]-1]+' '+p[0]]}
 if(m==='custom')return[rp.start,rp.end,rp.start+' تا '+rp.end];
 return[rp.year+'-01-01',rp.year+'-12-31','سال '+rp.year]}
function previousRange(r){
 if(rp.mode==='month'){
  var p=rp.month.split('-'),y=Number(p[0]),m=Number(p[1]);
  return[iso(new Date(y,m-2,1)),iso(new Date(y,m-1,0))]
 }
 if(rp.mode==='year'){
  var year=Number(rp.year)-1;return[year+'-01-01',year+'-12-31']
 }
 var days=Math.round((parse(r[1])-parse(r[0]))/86400000)+1,end=addD(r[0],-1);
 return[addD(end,-days+1),end]
}
function grp(L,fn){var o={};L.forEach(function(e){var k=fn(e)||'—';var g=o[k]||(o[k]={t:0,d:0,c:0});g.t++;if(e.done){g.d++;g.c+=e.count}});
 return Object.keys(o).map(function(k){return[k,o[k]]}).sort(function(a,b){return b[1].c-a[1].c})}
function tbl(title,rows,first){
 if(!rows.length)return'';var mx=Math.max.apply(null,rows.map(function(r){return r[1].c}))||1;
 return '<div class="card scroll"><h2>'+title+'</h2><table><tr><th>'+first+'</th><th class="n">مکمل</th><th class="n">مسائل</th></tr>'+rows.map(function(r){return '<tr><td>'+esc(r[0])+'<div class="bar"><i style="width:'+Math.round(r[1].c/mx*100)+'%"></i></div></td><td class="n">'+r[1].d+'/'+r[1].t+'</td><td class="n"><b>'+r[1].c+'</b></td></tr>'}).join('')+'</table></div>'}
function setR(k,v){if(v!==undefined){rp[k]=v;render()}}
function reportEntries(r){
 return S.entries.filter(function(e){
  if(e.date<r[0]||e.date>r[1])return false;
  if(rp.cat&&catOf(e)!==rp.cat)return false;
  if(rp.platform&&e.platform!==rp.platform)return false;
  if(rp.prov&&e.prov!==rp.prov)return false;
  if(rp.div&&e.div!==rp.div)return false;
  if(rp.emp&&String(e.emp||'').toLowerCase().indexOf(rp.emp.trim().toLowerCase())<0)return false;
  if(rp.status==='done'&&!e.done)return false;
  if(rp.status==='pending'&&e.done)return false;
  return true
 })
}
function compareReport(L,prev,label){
 var metrics=[['کل اندراجات',function(x){return x.length}],['مکمل اندراجات',function(x){return x.filter(function(e){return e.done}).length}],['حل شدہ مسائل',function(x){return x.filter(function(e){return e.done}).reduce(function(a,e){return a+(Number(e.count)||0)},0)}],['زیر التوا فالو اپ',function(x){return x.filter(function(e){return e.fu&&!e.fdone}).length}]];
 return '<div class="card scroll report-comparison"><h2>مدت کا موازنہ</h2><div class="mut">موجودہ: '+esc(label)+' · پچھلی برابر مدت: '+prev[0]+' تا '+prev[1]+'</div><table><tr><th>پیمانہ</th><th class="n">موجودہ</th><th class="n">پچھلی مدت</th><th class="n">فرق</th></tr>'+metrics.map(function(m){var a=m[1](L),b=m[1](prev[2]);return '<tr><td>'+m[0]+'</td><td class="n">'+a+'</td><td class="n">'+b+'</td><td class="n">'+(a-b>0?'+':'')+(a-b)+'</td></tr>'}).join('')+'</table></div>'
}
function reportDetails(L){
 if(!L.length)return'';
 return '<div class="card scroll report-details"><h2>تمام اندراجات ('+L.length+')</h2><table><tr><th>تاریخ</th><th>ٹاسک</th><th>عنوان / تفصیل</th><th>پلیٹ فارم</th><th>ملازم کوڈ</th><th>تعداد</th><th>حالت</th><th>فالو اپ</th></tr>'+L.slice().sort(function(a,b){return a.date===b.date?(a.id||0)-(b.id||0):a.date<b.date?1:-1}).map(function(e){return '<tr><td>'+esc(e.date)+'</td><td>'+esc(catOf(e))+'</td><td><b>'+esc(e.heading)+'</b>'+(e.prov?'<div class="mut">'+esc(regionLabel(e))+'</div>':'')+(e.desc?'<div class="mut">'+esc(e.desc)+'</div>':'')+(e.fnote?'<div class="mut">نوٹ: '+esc(e.fnote)+'</div>':'')+'</td><td>'+esc(e.platform)+'</td><td>'+esc(e.emp||'—')+'</td><td class="n">'+(Number(e.count)||1)+'</td><td>'+ (e.done?'مکمل':'باقی')+'</td><td>'+ (e.fu?(e.fdone?'مکمل':esc(e.fdate||'باقی')):'—')+'</td></tr>'}).join('')+'</table></div>'
}
function vReport(){
 var r=range();
 var validRange=!!(r[0]&&r[1]&&r[0]<=r[1]),L=validRange?reportEntries(r):[],D=L.filter(function(e){return e.done});
 var solved=D.reduce(function(a,e){return a+e.count},0),F=L.filter(function(e){return e.fu}),FP=F.filter(function(e){return !e.fdone}).length;
 var M=[['day','روزانہ'],['week','ہفتہ وار'],['month','ماہانہ'],['year','سالانہ'],['custom','من پسند مدت']];
 var inp=rp.mode==='custom'?'<div class="row"><div><label>آغاز</label><input type="date" value="'+esc(rp.start)+'" onchange="setR(\'start\',this.value)"></div><div><label>اختتام</label><input type="date" value="'+esc(rp.end)+'" onchange="setR(\'end\',this.value)"></div></div>':rp.mode==='month'?'<input type="month" value="'+rp.month+'" onchange="setR(\'month\',this.value)">':rp.mode==='year'?'<input type="number" min="2020" max="2100" value="'+rp.year+'" onchange="setR(\'year\',this.value)">':'<input type="date" value="'+rp.date+'" onchange="setR(\'date\',this.value)">';
 var per='';
 if(rp.mode==='week'||rp.mode==='month')per=tbl('تاریخ وار',grp(L,function(e){return e.date}).sort(function(a,b){return a[0]<b[0]?-1:1}),'تاریخ');
 if(rp.mode==='year')per=tbl('ماہ وار',grp(L,function(e){return MN[+e.date.slice(5,7)-1]}).sort(function(a,b){return MN.indexOf(a[0])-MN.indexOf(b[0])}),'ماہ');
 var availablePlatforms=reportPlatforms(),filters='<div class="card noprint report-filters"><h2>فلٹرز</h2><div class="row"><div><label>ٹاسک</label><select onchange="setR(\'cat\',this.value)"><option value="">تمام ٹاسک</option>'+S.cats.map(function(c){return '<option value="'+esc(c.name)+'"'+(rp.cat===c.name?' selected':'')+'>'+esc(c.name)+'</option>'}).join('')+'</select></div><div><label>پلیٹ فارم</label><select onchange="setR(\'platform\',this.value)"><option value="">تمام پلیٹ فارم</option>'+availablePlatforms.map(function(p){return '<option value="'+esc(p)+'"'+(rp.platform===p?' selected':'')+'>'+esc(p)+'</option>'}).join('')+'</select></div>'+regFilter()+'<div><label>ملازم کوڈ</label><input value="'+esc(rp.emp)+'" placeholder="کوڈ تلاش کریں" onchange="setR(\'emp\',this.value)"></div><div><label>حالت</label><select onchange="setR(\'status\',this.value)"><option value="all"'+(rp.status==='all'?' selected':'')+'>تمام</option><option value="done"'+(rp.status==='done'?' selected':'')+'>مکمل</option><option value="pending"'+(rp.status==='pending'?' selected':'')+'>باقی</option></select></div></div></div>';
 return '<div class="report-layout"><h1>رپورٹ</h1><div class="report-controls"><div class="tabs noprint report-tabs">'+M.map(function(m){return '<button class="'+(rp.mode===m[0]?'on':'')+'" onclick="rp.mode=\''+m[0]+'\';render()">'+m[1]+'</button>'}).join('')+'</div><div class="noprint report-period">'+inp+'</div>'+filters+'</div>'+
 (!validRange?'<div class="card" id="msg">تاریخ کی حد درست نہیں۔ آغاز کی تاریخ اختتام سے پہلے رکھیں۔</div>':'')+
 '<div class="report-period-label mut">'+r[2]+'</div><div class="report-summary"><div class="stats"><div><b>'+L.length+'</b>کل ٹاسک</div><div><b>'+D.length+'</b>مکمل</div><div><b>'+solved+'</b>حل شدہ مسائل</div></div>'+
 '<div class="card follow-summary">فالو اپ: کل <b>'+F.length+'</b> · باقی <b>'+FP+'</b> · غیر مکمل ٹاسک <b>'+(L.length-D.length)+'</b></div></div>'+
 '<div class="report-breakdowns">'+per+tbl('ٹاسک کے مطابق',grp(L,catOf),'ٹاسک')+tbl('صوبہ کے مطابق',grp(L,function(e){return e.prov||'غیر منتخب'}),'صوبہ')+tbl('ڈویژن کے مطابق',grp(L,function(e){return regionLabel(e)||'غیر منتخب'}),'صوبہ / ڈویژن')+tbl('عنوان کے مطابق',grp(L,function(e){return e.heading}),'عنوان')+tbl('پلیٹ فارم کے مطابق',grp(L,function(e){return e.platform}),'پلیٹ فارم')+
 tbl('ملازم کوڈ کے مطابق',grp(L.filter(function(e){return e.emp}),function(e){return e.emp}).slice(0,15),'کوڈ')+'</div>'+
 (validRange?(function(){var prior=previousRange(r),prev=reportEntries(prior);return compareReport(L,[prior[0],prior[1],prev],r[2])})():'')+reportDetails(L)+(L.length||!validRange?'':'<div class="empty">اس مدت میں کوئی ریکارڈ نہیں۔</div>')+
 '<div class="row noprint report-export"><button class="p" onclick="exportXlsx()">ایکسل ڈاؤنلوڈ</button><button class="p" onclick="printPDF()">PDF رپورٹ</button><div class="mut">A4 پروفیشنل رپورٹ کھلے گی، وہاں Save as PDF منتخب کریں۔</div></div></div>'}
function dragSetting(event,type,ci,ii){
 sortDrag={type:type,ci:ci,index:type==='item'?ii:ci};
 if(event.dataTransfer){event.dataTransfer.effectAllowed='move';event.dataTransfer.setData('text/plain','daily-dairy-sort')}
}
function dropSetting(event,type,ci,ii){
 event.preventDefault();
 if(!sortDrag)return;
 if(sortDrag.type!==type||(type==='item'&&sortDrag.ci!==ci)){sortDrag=null;return}
 var openName=type==='category'&&openCat!==null&&S.cats[openCat]?S.cats[openCat].name:null;
 var list=type==='category'?S.cats:type==='platform'?S.platforms:S.cats[ci].items,from=sortDrag.index,to=type==='item'?ii:ci;
 if(from===to){sortDrag=null;return}
 var item=list.splice(from,1)[0];list.splice(to,0,item);sortDrag=null;
 if(type==='item')openCat=ci;else if(type==='category')openCat=openName?S.cats.findIndex(function(c){return c.name===openName}):null;
 save();render();toast('ترتیب محفوظ ہو گئی')
}
function sortSettings(type,ci){
 var openName=type==='category'&&openCat!==null&&S.cats[openCat]?S.cats[openCat].name:null;
 var list=type==='category'?S.cats:type==='platform'?S.platforms:S.cats[ci].items;
 var collator=new Intl.Collator('ur',{numeric:true,sensitivity:'base'});
 list.sort(function(a,b){return collator.compare(type==='category'?a.name:a,type==='category'?b.name:b)});
 if(type==='item')openCat=ci;else if(type==='category')openCat=openName?S.cats.findIndex(function(c){return c.name===openName}):null;
 save();render();toast('الف ب کے مطابق ترتیب ہو گئی')
}
function startSettingEdit(type,ci,ii){
 var value=type==='category'?S.cats[ci].name:type==='platform'?S.platforms[ci]:S.cats[ci].items[ii];
 settingEdit={key:type+'-'+ci+'-'+ii,value:value};if(type==='item'||type==='category')openCat=ci;msg='';render()
}
function saveSetting(type,ci,ii){
 var value=$('#settingValue').value.trim();
 if(!value){msg='نام خالی نہیں ہو سکتا۔';render();return}
 if(type==='category'){
  var c=S.cats[ci],old=c.name;
  if(S.cats.some(function(x,i){return i!==ci&&x.name===value})){msg='اس نام کا ٹاسک پہلے سے موجود ہے۔';render();return}
  if(rp.cat===old)rp.cat=value;S.entries.forEach(function(e){if(e.cat===old||(!e.cat&&catOf(e)===old))e.cat=value});c.name=value
 }else if(type==='item'){
  var cat=S.cats[ci],oldHeading=cat.items[ii],oldCat=cat.name;
  if(cat.items.some(function(x,i){return i!==ii&&x===value})){msg='یہ عنوان اس ٹاسک میں پہلے سے موجود ہے۔';render();return}
  S.entries.forEach(function(e){if(e.heading===oldHeading&&(e.cat===oldCat||(!e.cat&&catOf(e)===oldCat)))e.heading=value});cat.items[ii]=value
 }else{
  var oldPlatform=S.platforms[ci];
  if(S.platforms.some(function(x,i){return i!==ci&&x===value})){msg='یہ پلیٹ فارم پہلے سے موجود ہے۔';render();return}
  S.platforms[ci]=value;if(rp.platform===oldPlatform)rp.platform=value;if(plat===oldPlatform)plat=value;S.entries.forEach(function(e){if(e.platform===oldPlatform)e.platform=value})
 }
 settingEdit=null;msg='';save();render();toast('ترمیم محفوظ ہو گئی')
}
function deleteSetting(type,ci,ii){
 var key='delete-'+type+'-'+ci+'-'+ii;
 if(delId!==key){delId=key;if(type==='item'||type==='category')openCat=ci;render();setTimeout(function(){if(delId===key){delId=null;render()}},3000);return}
 if(type==='category'){
  if(S.cats.length<2){msg='کم از کم ایک ٹاسک ضروری ہے۔';delId=null;render();return}
  var removedCat=S.cats.splice(ci,1)[0];if(rp.cat===removedCat.name)rp.cat='';if(lastCat===removedCat.name)lastCat=S.cats[0].name;openCat=null
 }else if(type==='item'){S.cats[ci].items.splice(ii,1);openCat=ci}
 else{
  if(S.platforms.length<2){msg='کم از کم ایک پلیٹ فارم ضروری ہے۔';delId=null;render();return}
  var removed=S.platforms.splice(ci,1)[0];if(rp.platform===removed)rp.platform='';if(plat===removed)plat=S.platforms[0]
 }
 delId=null;settingEdit=null;save();render()
}
function settingControl(type,ci,ii,value){
 var key=type+'-'+ci+'-'+ii,delKey='delete-'+key;
 if(settingEdit&&settingEdit.key===key)return '<div class="row"><input id="settingValue" value="'+esc(settingEdit.value)+'" onkeydown="if(event.key===\'Enter\')saveSetting(\''+type+'\','+ci+','+ii+')"><button class="p s" onclick="saveSetting(\''+type+'\','+ci+','+ii+')">محفوظ</button><button class="s" onclick="settingEdit=null;render()">منسوخ</button></div>';
 var handle=type==='category'?'':'<span class="drag-handle" draggable="true" ondragstart="dragSetting(event,\''+type+'\','+ci+','+ii+')" title="کھینچ کر ترتیب بدلیں" aria-label="کھینچ کر ترتیب بدلیں">⠿</span>';
 return '<div class="row it setting-sort-row" ondragover="event.preventDefault()" ondrop="dropSetting(event,\''+type+'\','+ci+','+ii+')">'+handle+'<span>'+esc(value)+'</span><button class="s" onclick="startSettingEdit(\''+type+'\','+ci+','+ii+')">ترمیم</button><button class="s d" onclick="deleteSetting(\''+type+'\','+ci+','+ii+')">'+(delId===delKey?'پکا حذف؟':'حذف')+'</button></div>'
}
function addL(k){var i=$('#n'+k),v=i.value.trim();if(v&&S[k].indexOf(v)<0){S[k].push(v);save()}render()}
function addC(){var v=$('#ncat').value.trim();if(v&&!S.cats.some(function(c){return c.name===v})){S.cats.push({name:v,items:[]});save()}render()}
function addI(ci){var v=$('#ni'+ci).value.trim();if(v&&S.cats[ci].items.indexOf(v)<0){S.cats[ci].items.push(v);save()}openCat=ci;render()}
function delI(ci,ii){deleteSetting('item',ci,ii)}
function delC(ci){deleteSetting('category',ci,0)}
function restoreD(){CATS.forEach(function(d){var c=S.cats.find(function(x){return x.name===d.name});if(!c)S.cats.push(JSON.parse(JSON.stringify(d)));else d.items.forEach(function(i){if(c.items.indexOf(i)<0)c.items.push(i)})});save();render();toast('ڈیفالٹ ٹاسک بحال ہو گئے')}
function delPlatform(i){deleteSetting('platform',i,0)}
function vSet(){return '<div class="settings-layout"><h1>ترتیبات</h1><div class="card settings-actions"><h2>ٹاسک اور عنوانات</h2><div class="mut">⠿ کو پکڑ کر ترتیب بدلیں، یا الف ب کا بٹن دبائیں۔ حذف شدہ نام پرانے اندراجات کی رپورٹ میں برقرار رہیں گے۔</div><div class="row" style="margin:6px 0"><input id="ncat" placeholder="نیا ٹاسک / زمرہ"><button class="p" style="flex:none" onclick="addC()">شامل کریں</button><button class="s" onclick="sortSettings(\'category\',0)">ٹاسک الف ب ترتیب</button></div><button class="s" onclick="restoreD()">ڈیفالٹ ٹاسک بحال کریں</button><div>'+esc(msg)+'</div></div>'+
 '<div class="settings-categories">'+S.cats.map(function(c,ci){return '<details class="card setting-category" ondragover="event.preventDefault()" ondrop="dropSetting(event,\'category\','+ci+',0)" '+(openCat===ci?'open':'')+'><summary><span class="drag-handle" draggable="true" ondragstart="dragSetting(event,\'category\','+ci+',0)" title="کھینچ کر ترتیب بدلیں" aria-label="کھینچ کر ترتیب بدلیں">⠿</span><b>'+esc(c.name)+'</b> <span class="mut">('+c.items.length+')</span></summary>'+settingControl('category',ci,0,c.name)+
 c.items.map(function(x,ii){return settingControl('item',ci,ii,x)}).join('')+
 '<div class="row settings-add-item" style="margin-top:6px"><input id="ni'+ci+'" placeholder="نیا عنوان" onkeydown="if(event.key===\'Enter\')addI('+ci+')"><button class="p s" onclick="addI('+ci+')">شامل</button><button class="s" onclick="sortSettings(\'item\','+ci+')">عنوانات الف ب ترتیب</button></div></details>'}).join('')+'</div>'+
 '<div class="settings-tools">'+regionSettings()+'<div class="card"><h2>پلیٹ فارم</h2><div class="mut">⠿ کو پکڑ کر ترتیب بدلیں، یا الف ب کا بٹن دبائیں۔</div><div class="row"><input id="nplatforms" placeholder="نیا نام لکھیں" onkeydown="if(event.key===\'Enter\')addL(\'platforms\')"><button class="p" onclick="addL(\'platforms\')">شامل کریں</button><button class="s" onclick="sortSettings(\'platform\',0)">الف ب ترتیب</button></div>'+S.platforms.map(function(x,i){return settingControl('platform',i,0,x)}).join('')+'</div>'+
 '<div class="card"><h2>بیک اپ</h2><div class="mut">ڈیٹا صرف اسی براؤزر میں محفوظ ہے۔ دوسرے فون یا کمپیوٹر کے لیے بیک اپ کاپی کر کے وہاں بحال کریں۔</div><textarea id="bk" placeholder="بیک اپ یہاں آئے گا یا بحال کرنے کے لیے یہاں پیسٹ کریں"></textarea><div class="row" style="margin-top:6px"><button onclick="$(\'#bk\').value=JSON.stringify(S)">بیک اپ دکھائیں</button><button onclick="rest()">بیک اپ بحال کریں</button></div></div></div></div>'}
function rest(){try{var o=JSON.parse($('#bk').value);if(!Array.isArray(o.entries))throw 0;S=Object.assign({},DEF,o);save();msg='بحال ہو گیا۔'}catch(e){msg='بیک اپ درست نہیں۔'}render()}
function render(){
 var fp=S.entries.filter(function(e){return e.fu&&!e.fdone}).length;
 $('#app').innerHTML={today:vToday,follow:vFollow,report:vReport,set:vSet}[tab]();
 $('#top').innerHTML='<div class="brand"><span class="logo">✓</span><div><b>روزانہ ورک لوڈ ٹریکر</b><small>DAILY DIARY</small></div></div><button class="theme-btn" onclick="toggleTheme()" aria-label="تھیم بدلیں" title="لائٹ / ڈارک">'+(curDark()?'☀️':'🌙')+'</button>';
 $('#nav').innerHTML=[['today','<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18M9 15l2 2 4-4"/></svg>','آج'],['follow','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 17v-6a6 6 0 1112 0v6l2 2H4z"/><path d="M10 21h4"/></svg>','فالو اپ'+(fp?' <em>'+fp+'</em>':'')],['report','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>','رپورٹ'],['set','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>','ترتیبات']].map(function(t){return '<button class="'+(tab===t[0]?'on':'')+'" onclick="go(\''+t[0]+'\')">'+t[1]+'<span>'+t[2]+'</span></button>'}).join('')}

function repRows(L){return L.slice().sort(function(a,b){return a.date<b.date?-1:1}).map(function(e){return{'تاریخ':e.date,'ٹاسک':catOf(e),'صوبہ':e.prov||'','ڈویژن':e.div||'','عنوان':e.heading,'پلیٹ فارم':e.platform,'ملازم کوڈ':e.emp,'تعداد':e.count,'تفصیل':e.desc,'حالت':e.done?'مکمل':'باقی','فالو اپ':e.fu?(e.fdone?'مکمل':'باقی'):'','فالو اپ تاریخ':e.fu?e.fdate:'','فالو اپ نوٹ':e.fnote||''}})}
function sumRows(L,fn){return grp(L,fn).map(function(x){return{'نام':x[0],'کل':x[1].t,'مکمل':x[1].d,'حل شدہ مسائل':x[1].c}})}
function compareRows(L,prev){
 var metrics=[['کل اندراجات',function(x){return x.length}],['مکمل اندراجات',function(x){return x.filter(function(e){return e.done}).length}],['حل شدہ مسائل',function(x){return x.filter(function(e){return e.done}).reduce(function(a,e){return a+(Number(e.count)||0)},0)}],['زیر التوا فالو اپ',function(x){return x.filter(function(e){return e.fu&&!e.fdone}).length}]];
 return metrics.map(function(m){var current=m[1](L),previous=m[1](prev);return{'پیمانہ':m[0],'موجودہ مدت':current,'پچھلی مدت':previous,'فرق':current-previous}})
}
function exportXlsx(){
 var r=range(),name='report_'+rp.mode+'_'+r[0];
 if(!r[0]||!r[1]||r[0]>r[1]){alert_('تاریخ کی حد درست نہیں۔ آغاز کی تاریخ اختتام سے پہلے رکھیں۔');return}
 var L=reportEntries(r);
 if(!L.length){alert_('اس مدت میں کوئی ریکارڈ نہیں۔');return}
 if(!window.XLSX){
  var rows=repRows(L),k=Object.keys(rows[0]),q=function(v){return '"'+String(v).replace(/"/g,'""')+'"'};
  var csv='\uFEFF'+k.map(q).join(',')+'\n'+rows.map(function(x){return k.map(function(c){return q(x[c])}).join(',')}).join('\n');
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download=name+'.csv';a.click();return}
 var wb=XLSX.utils.book_new();
 var prior=previousRange(r),prev=reportEntries(prior);
 [['اندراجات',repRows(L)],['ٹاسک وار',sumRows(L,catOf)],['صوبہ وار',sumRows(L,function(e){return e.prov||'غیر منتخب'})],['ڈویژن وار',sumRows(L,function(e){return regionLabel(e)||'غیر منتخب'})],['عنوان وار',sumRows(L,function(e){return e.heading})],['پلیٹ فارم وار',sumRows(L,function(e){return e.platform})],['ملازم کوڈ وار',sumRows(L.filter(function(e){return e.emp}),function(e){return e.emp})],['مدت کا موازنہ',compareRows(L,prev)]].forEach(function(s){
  if(s[1].length)XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(s[1]),s[0])});
 wb.Workbook={Views:[{RTL:true}]};
 XLSX.writeFile(wb,name+'.xlsx')}
function alert_(t){msg=t;render()}

var REG=[{name:'پنجاب',divs:['لاہور','ملتان','بہاولپور','فیصل آباد','گوجرانوالہ','راولپنڈی','سرگودھا','ساہیوال','ڈیرہ غازی خان']},{name:'سندھ',divs:['کراچی','حیدرآباد','سکھر','لاڑکانہ','میرپورخاص','شہید بینظیر آباد']},{name:'خیبر پختونخوا',divs:['پشاور','مردان','کوہاٹ','بنوں','ڈیرہ اسماعیل خان','ہزارہ','ملاکنڈ']},{name:'بلوچستان',divs:['کوئٹہ','قلات','مکران','نصیر آباد','سبی','ژوب','رخشان']},{name:'اسلام آباد',divs:['اسلام آباد']},{name:'آزاد کشمیر',divs:['مظفر آباد','میرپور','پونچھ']},{name:'گلگت بلتستان',divs:['گلگت','بلتستان','دیامر']}];
var lastProv='',lastDiv='',openProv=null;
function regs(){return S.regions||(S.regions=JSON.parse(JSON.stringify(REG)))}
function divsOf(p){var x=regs().find(function(r){return r.name===p});return x?x.divs:[]}
function allDivs(){var a=[];regs().forEach(function(r){r.divs.forEach(function(d){if(a.indexOf(d)<0)a.push(d)})});return a}
function regionLabel(e){return e.prov?e.prov+(e.div?' / '+e.div:''):''}
function selOpts(list,sel,ph){return '<option value="">'+ph+'</option>'+list.concat(sel&&list.indexOf(sel)<0?[sel]:[]).map(function(x){return '<option'+(x===sel?' selected':'')+'>'+esc(x)+'</option>'}).join('')}
function setProv(p){$('#fdiv').innerHTML=selOpts(divsOf(p),'','— ڈویژن —')}
function regionRow(p,d){return '<div class="row" style="margin-top:8px"><div><label>صوبہ</label><select id="fprov" onchange="setProv(this.value)">'+selOpts(regs().map(function(r){return r.name}),p,'— صوبہ —')+'</select></div><div><label>ڈویژن</label><select id="fdiv">'+selOpts(divsOf(p),d,'— ڈویژن —')+'</select></div></div>'}
function regFilter(){return '<div><label>صوبہ</label><select onchange="rp.prov=this.value;rp.div=\'\';render()">'+selOpts(regs().map(function(r){return r.name}),rp.prov,'تمام صوبے')+'</select></div><div><label>ڈویژن</label><select onchange="setR(\'div\',this.value)">'+selOpts(rp.prov?divsOf(rp.prov):allDivs(),rp.div,'تمام ڈویژن')+'</select></div>'}
function addProv(){var v=$('#nprov').value.trim();if(v&&!regs().some(function(r){return r.name===v})){regs().push({name:v,divs:[]});save();openProv=regs().length-1}render()}
function addDiv(i){var v=$('#nd'+i).value.trim();if(v&&regs()[i].divs.indexOf(v)<0){regs()[i].divs.push(v);save()}openProv=i;render()}
function delDiv(i,j){regs()[i].divs.splice(j,1);save();openProv=i;render()}
function delProv(i){if(delId==='p'+i){regs().splice(i,1);delId=null;openProv=null;save()}else{delId='p'+i;openProv=i;setTimeout(function(){if(delId==='p'+i){delId=null;render()}},3000)}render()}
function restoreReg(){S.regions=JSON.parse(JSON.stringify(REG));save();render();toast('ڈیفالٹ صوبے بحال ہو گئے')}
function regionSettings(){return '<div class="card"><h2>صوبے اور ڈویژن</h2><div class="row"><input id="nprov" placeholder="نیا صوبہ"><button class="p" style="flex:none" onclick="addProv()">شامل</button></div>'+regs().map(function(r,i){return '<details class="reg" '+(openProv===i?'open':'')+'><summary><b>'+esc(r.name)+'</b> <span class="mut">('+r.divs.length+')</span></summary>'+r.divs.map(function(d,j){return '<div class="row it"><span>'+esc(d)+'</span><button class="s d" style="flex:none" onclick="delDiv('+i+','+j+')">حذف</button></div>'}).join('')+'<div class="row" style="margin-top:6px"><input id="nd'+i+'" placeholder="نیا ڈویژن"><button class="p s" style="flex:none" onclick="addDiv('+i+')">شامل</button></div><button class="s d" style="margin-top:8px" onclick="delProv('+i+')">'+(delId==='p'+i?'پکا حذف؟':'یہ صوبہ حذف کریں')+'</button></details>'}).join('')+'<button class="s" style="margin-top:10px" onclick="restoreReg()">ڈیفالٹ بحال کریں</button></div>'}
/* ---- professional print report ---- */
function pt(h,rows){return '<table><thead><tr>'+h.map(function(x){return '<th>'+x+'</th>'}).join('')+'</tr></thead><tbody>'+rows.map(function(r){return '<tr class="'+(r.c||'')+'">'+r.v.map(function(x){return typeof x==='number'?'<td class="n">'+x+'</td>':'<td>'+esc(x)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table>'}
function addTot(rows){var t=[0,0,0,0];rows.forEach(function(r){if(r.c!=='ch')for(var k=0;k<4;k++)t[k]+=r.v[k+1]});rows.push({c:'tot',v:['کل'].concat(t)});return rows}
function pg(L,fn,first,sortKey){var rows=grp(L,fn);if(sortKey)rows.sort(sortKey);return pt([first,'اندراجات','مکمل','باقی','حل شدہ مسائل'],addTot(rows.map(function(x){return{v:[x[0],x[1].t,x[1].d,x[1].t-x[1].d,x[1].c]}})))}
function pReg(L){var P={};L.forEach(function(e){var p=e.prov||'غیر منتخب',d=e.div||'—',a=P[p]||(P[p]={t:0,d:0,c:0,D:{}}),b=a.D[d]||(a.D[d]={t:0,d:0,c:0});[a,b].forEach(function(g){g.t++;if(e.done){g.d++;g.c+=e.count}})});
 var rows=[],t=[0,0,0,0],row=function(n,g,c){return{c:c,v:[n,g.t,g.d,g.t-g.d,g.c]}};
 Object.keys(P).sort(function(a,b){return P[b].c-P[a].c}).forEach(function(p){var a=P[p];rows.push(row(p,a,'sub'));t[0]+=a.t;t[1]+=a.d;t[2]+=a.t-a.d;t[3]+=a.c;Object.keys(a.D).sort(function(x,y){return a.D[y].c-a.D[x].c}).forEach(function(d){rows.push(row('    ‹ '+d,a.D[d],'ch'))})});
 rows.push({c:'tot',v:['کل'].concat(t)});return pt(['صوبہ / ڈویژن','اندراجات','مکمل','باقی','حل شدہ مسائل'],rows)}
function printPDF(){
 var r=range();if(!r[0]||!r[1]||r[0]>r[1]){alert_('تاریخ کی حد درست نہیں۔');return}
 var L=reportEntries(r);if(!L.length){alert_('اس مدت میں کوئی ریکارڈ نہیں۔');return}
 var D=L.filter(function(e){return e.done}),solved=D.reduce(function(a,e){return a+e.count},0),FP=L.filter(function(e){return e.fu&&!e.fdone}).length,pct=Math.round(D.length/L.length*100);
 var fl=[['ٹاسک',rp.cat],['پلیٹ فارم',rp.platform],['صوبہ',rp.prov],['ڈویژن',rp.div],['ملازم کوڈ',rp.emp],['حالت',rp.status==='done'?'مکمل':rp.status==='pending'?'باقی':'']].filter(function(x){return x[1]});
 var per=rp.mode==='day'?'':rp.mode==='year'?'<h2>ماہ وار جائزہ</h2>'+pg(L,function(e){return MN[+e.date.slice(5,7)-1]},'ماہ',function(a,b){return MN.indexOf(a[0])-MN.indexOf(b[0])}):'<h2>تاریخ وار جائزہ</h2>'+pg(L,function(e){return e.date},'تاریخ',function(a,b){return a[0]<b[0]?-1:1});
 var det=L.slice().sort(function(a,b){return a.date===b.date?(a.id||0)-(b.id||0):a.date<b.date?-1:1}).map(function(e,i){return{v:[i+1,e.date,catOf(e),e.heading+(e.desc?' — '+e.desc:'')+(e.fnote?' [نوٹ: '+e.fnote+']':''),e.platform,regionLabel(e)||'—',e.emp||'—',Number(e.count)||1,e.done?'مکمل':'باقی',e.fu?(e.fdone?'مکمل':(e.fdate||'باقی')):'—']}});
 $('#printdoc').innerHTML='<div class="pd"><div class="pd-head"><div><h1>ورک لوڈ رپورٹ</h1><div class="pd-per">'+esc(r[2])+'</div></div><div class="pd-meta">تیاری کی تاریخ: '+fmt(today)+'<br>کل اندراجات: '+L.length+'</div></div>'+
 (fl.length?'<div class="pd-fl"><b>فلٹرز:</b> '+fl.map(function(x){return '<span>'+x[0]+': '+esc(x[1])+'</span>'}).join('')+'</div>':'')+
 '<div class="pd-kpi"><div><b>'+L.length+'</b>کل اندراجات</div><div><b>'+D.length+'</b>مکمل</div><div><b>'+(L.length-D.length)+'</b>باقی</div><div><b>'+solved+'</b>حل شدہ مسائل</div><div><b>'+pct+'٪</b>تکمیل شرح</div></div>'+
 '<h2>ٹاسک کے مطابق</h2>'+pg(L,catOf,'ٹاسک')+'<h2>صوبہ اور ڈویژن کے مطابق</h2>'+pReg(L)+'<h2>پلیٹ فارم کے مطابق</h2>'+pg(L,function(e){return e.platform},'پلیٹ فارم')+per+
 '<h2>فالو اپ کی صورتحال</h2><p>کل فالو اپ: <b>'+L.filter(function(e){return e.fu}).length+'</b> · باقی: <b>'+FP+'</b></p>'+
 '<h2>تفصیلی اندراجات</h2>'+pt(['#','تاریخ','ٹاسک','عنوان / تفصیل','پلیٹ فارم','صوبہ / ڈویژن','کوڈ','تعداد','حالت','فالو اپ'],det)+
 '<div class="pd-sign"><span>تیار کردہ</span><span>جائزہ</span><span>منظوری</span></div><div class="pd-foot">روزانہ ورک لوڈ ٹریکر · '+esc(r[2])+'</div></div>';
 document.body.classList.add('printing');setTimeout(function(){window.print()},80)}
window.addEventListener('afterprint',function(){document.body.classList.remove('printing');$('#printdoc').innerHTML=''});
render();
