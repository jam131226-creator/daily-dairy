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
function setCat(c){$('#fh').innerHTML=opts(itemsOf(c),'')}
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
var today=iso(new Date()),day=today,tab='today',editId=null,delId=null,msg='';
var rp={mode:'day',date:today,month:today.slice(0,7),year:today.slice(0,4)};
var MN=['جنوری','فروری','مارچ','اپریل','مئی','جون','جولائی','اگست','ستمبر','اکتوبر','نومبر','دسمبر'];
function fmt(s){var d=parse(s);return d.getDate()+' '+MN[d.getMonth()]+' '+d.getFullYear()+' · '+['اتوار','پیر','منگل','بدھ','جمعرات','جمعہ','ہفتہ'][d.getDay()]}
function pc(p){return p==='واٹس ایپ'?'WA':p==='جی میل'?'GM':p==='فون کال'?'CA':''}
function opts(list,sel){return list.concat(sel&&list.indexOf(sel)<0?[sel]:[]).map(function(x){return '<option'+(x===sel?' selected':'')+'>'+esc(x)+'</option>'}).join('')}
function go(t){tab=t;msg='';render()}
function setDay(v){if(v){day=v;editId=null;render()}}
function card(e,showDate){
 var fu=e.fu?'<span class="chip W">فالو اپ '+(e.fdone?'مکمل':esc(e.fdate||''))+'</span>':'';
 return '<div class="card item'+(e.done?' done':'')+'"><input type="checkbox" aria-label="مکمل" '+(e.done?'checked':'')+' onchange="tog('+e.id+')"><div class="body"><div class="t"><b>'+esc(e.heading)+'</b> <span class="cnt">× '+e.count+'</span></div>'+
 '<div><span class="chip '+pc(e.platform)+'">'+esc(e.platform)+'</span>'+(e.emp?'<span class="chip">کوڈ: '+esc(e.emp)+'</span>':'')+fu+(showDate?'<span class="mut">'+e.date+'</span>':'')+'</div>'+
 (e.desc?'<div class="mut">'+esc(e.desc)+'</div>':'')+
 '<div class="row noprint" style="margin-top:4px"><button class="s" onclick="edit('+e.id+')">ترمیم</button><button class="s d" onclick="del('+e.id+')">'+(delId===e.id?'پکا حذف؟':'حذف')+'</button></div></div></div>'}
function tog(id){var e=S.entries.find(function(x){return x.id===id});e.done=!e.done;save();render()}
function edit(id){editId=id;var e=S.entries.find(function(x){return x.id===id});day=e.date;render();scrollTo(0,0)}
function del(id){if(delId===id){S.entries=S.entries.filter(function(x){return x.id!==id});delId=null;save()}else{delId=id;setTimeout(function(){delId=null;render()},3000)}render()}
function addE(){
 var g=function(i){return $('#'+i).value.trim()};
 if(!g('fh')){msg='پہلے ٹاسک اور عنوان منتخب کریں۔';render();return}
 var o={cat:g('fcat'),heading:g('fh'),platform:plat||S.platforms[0],emp:g('fe'),desc:g('fd'),count:Math.max(1,parseInt(g('fc'))||1),fu:$('#ff').checked,fdate:g('ffd')};
 var ed=editId;lastCat=o.cat;
 if(ed){Object.assign(S.entries.find(function(x){return x.id===ed}),o);editId=null}
 else S.entries.push(Object.assign({id:Date.now(),date:day,done:false,fdone:false,fnote:''},o));
 msg='';save();render();toast(ed?'تبدیلی محفوظ ہو گئی':'اندراج شامل ہو گیا')}
function vToday(){
 var L=S.entries.filter(function(e){return e.date===day}),D=L.filter(function(e){return e.done});
 var solved=D.reduce(function(a,e){return a+e.count},0),e=S.entries.find(function(x){return x.id===editId})||{};
 if(editId)plat=e.platform;else if(!plat)plat=S.platforms[0];
 var ec=e.heading?catOf(e):(lastCat||S.cats[0].name),pct=L.length?Math.round(D.length/L.length*100):0;
 var gs={};L.forEach(function(x){var k=catOf(x);(gs[k]=gs[k]||[]).push(x)});
 var list=Object.keys(gs).map(function(k){var a=gs[k];return '<div class="gh"><span>'+esc(k)+'</span><span class="mut">'+a.filter(function(x){return x.done}).length+'/'+a.length+'</span></div>'+a.map(function(x){return card(x)}).join('')}).join('');
 return '<div class="sticky noprint"><div class="row"><button onclick="setDay(addD(day,-1))" aria-label="پچھلا دن">‹</button><input type="date" value="'+day+'" onchange="setDay(this.value)" aria-label="تاریخ"><button onclick="setDay(addD(day,1))" aria-label="اگلا دن">›</button><button onclick="setDay(today)">آج</button></div></div>'+
 '<h1>'+fmt(day)+'</h1><div class="stats"><div><b>'+L.length+'</b>کل اندراجات</div><div><b>'+D.length+'</b>مکمل</div><div><b>'+solved+'</b>حل شدہ مسائل</div></div>'+
 '<div class="bar big"><i style="width:'+pct+'%"></i></div><div class="mut" style="margin:2px 0 10px">'+pct+'٪ مکمل</div>'+
 '<div class="card noprint"><h2>'+(editId?'اندراج میں ترمیم':'نیا اندراج')+'</h2><label>ٹاسک</label><select id="fcat" onchange="setCat(this.value)">'+S.cats.map(function(c){return '<option'+(c.name===ec?' selected':'')+'>'+esc(c.name)+'</option>'}).join('')+'</select>'+
 '<label style="margin-top:8px">عنوان</label><select id="fh">'+opts(itemsOf(ec),e.heading)+'</select>'+
 '<label style="margin-top:8px">پلیٹ فارم</label><div class="seg" id="fp">'+S.platforms.map(function(p){return '<button type="button" data-p="'+esc(p)+'" class="'+(p===plat?'on':'')+'" onclick="pickP(this.dataset.p)">'+esc(p)+'</button>'}).join('')+'</div>'+
 '<div class="row" style="margin-top:8px"><div><label>ملازم کوڈ</label><input id="fe" inputmode="numeric" value="'+esc(e.emp)+'"></div><div><label>تعداد</label><div class="step"><button type="button" onclick="step(-1)" aria-label="کم">−</button><input id="fc" type="number" min="1" value="'+(e.count||1)+'"><button type="button" onclick="step(1)" aria-label="زیادہ">+</button></div></div></div>'+
 '<label style="margin-top:8px">تفصیل</label><textarea id="fd">'+esc(e.desc)+'</textarea>'+
 '<label class="chk"><input type="checkbox" id="ff" '+(e.fu?'checked':'')+' onchange="$(\'#fdw\').hidden=!this.checked">فالو اپ درکار ہے</label><div id="fdw" '+(e.fu?'':'hidden')+'><label>فالو اپ کی تاریخ</label><input id="ffd" type="date" value="'+(e.fdate||addD(day,1))+'"></div>'+
 '<div id="msg">'+esc(msg)+'</div><div class="row"><button class="p big" onclick="addE()">'+(editId?'محفوظ کریں':'شامل کریں')+'</button>'+(editId?'<button class="big" onclick="editId=null;render()">منسوخ</button>':'')+'</div></div>'+
 (L.length?list:'<div class="empty">📝<br>اس دن کا کوئی اندراج نہیں۔<br>اوپر فارم سے پہلا اندراج شامل کریں۔</div>')}
function fuSet(id,k,v){var e=S.entries.find(function(x){return x.id===id});e[k]=v;save();render()}
function vFollow(){
 var F=S.entries.filter(function(e){return e.fu}),P=F.filter(function(e){return !e.fdone}).sort(function(a,b){return(a.fdate||'').localeCompare(b.fdate||'')}),C=F.filter(function(e){return e.fdone});
 var f=function(e){var late=!e.fdone&&e.fdate&&e.fdate<today;
  return '<div class="card"><div><b>'+esc(e.heading)+'</b> <span class="chip '+pc(e.platform)+'">'+esc(e.platform)+'</span>'+(e.emp?'<span class="chip">کوڈ: '+esc(e.emp)+'</span>':'')+'</div>'+(e.desc?'<div class="mut">'+esc(e.desc)+'</div>':'')+
  '<div class="mut">اندراج: '+e.date+(late?' · <b style="color:var(--bad)">تاخیر</b>':'')+'</div><div class="row" style="margin-top:4px"><input type="date" value="'+esc(e.fdate)+'" onchange="fuSet('+e.id+',\'fdate\',this.value)" aria-label="فالو اپ تاریخ"><input placeholder="فالو اپ نوٹ" value="'+esc(e.fnote)+'" onchange="fuSet('+e.id+',\'fnote\',this.value)"><button class="'+(e.fdone?'':'p')+'" onclick="fuSet('+e.id+',\'fdone\','+!e.fdone+')">'+(e.fdone?'دوبارہ کھولیں':'فالو اپ مکمل')+'</button></div></div>'};
 return '<h1>فالو اپ ریکارڈ</h1><h2>زیر التوا ('+P.length+')</h2>'+(P.length?P.map(f).join(''):'<div class="empty">کوئی فالو اپ باقی نہیں۔</div>')+'<h2>مکمل ('+C.length+')</h2>'+(C.length?C.map(f).join(''):'<div class="empty">ابھی کوئی نہیں۔</div>')}
function wStart(s){var d=parse(s);d.setDate(d.getDate()-(d.getDay()+1)%7);return iso(d)}
function range(){var m=rp.mode;
 if(m==='day')return[rp.date,rp.date,fmt(rp.date)];
 if(m==='week'){var a=wStart(rp.date);return[a,addD(a,6),'ہفتہ: '+a+' تا '+addD(a,6)]}
 if(m==='month'){var p=rp.month.split('-');return[rp.month+'-01',rp.month+'-31',MN[p[1]-1]+' '+p[0]]}
 return[rp.year+'-01-01',rp.year+'-12-31','سال '+rp.year]}
function grp(L,fn){var o={};L.forEach(function(e){var k=fn(e)||'—';var g=o[k]||(o[k]={t:0,d:0,c:0});g.t++;if(e.done){g.d++;g.c+=e.count}});
 return Object.keys(o).map(function(k){return[k,o[k]]}).sort(function(a,b){return b[1].c-a[1].c})}
function tbl(title,rows,first){
 if(!rows.length)return'';var mx=Math.max.apply(null,rows.map(function(r){return r[1].c}))||1;
 return '<div class="card scroll"><h2>'+title+'</h2><table><tr><th>'+first+'</th><th class="n">مکمل</th><th class="n">مسائل</th></tr>'+rows.map(function(r){return '<tr><td>'+esc(r[0])+'<div class="bar"><i style="width:'+Math.round(r[1].c/mx*100)+'%"></i></div></td><td class="n">'+r[1].d+'/'+r[1].t+'</td><td class="n"><b>'+r[1].c+'</b></td></tr>'}).join('')+'</table></div>'}
function setR(k,v){if(v){rp[k]=v;render()}}
function vReport(){
 var r=range(),L=S.entries.filter(function(e){return e.date>=r[0]&&e.date<=r[1]}),D=L.filter(function(e){return e.done});
 var solved=D.reduce(function(a,e){return a+e.count},0),F=L.filter(function(e){return e.fu}),FP=F.filter(function(e){return !e.fdone}).length;
 var M=[['day','روزانہ'],['week','ہفتہ وار'],['month','ماہانہ'],['year','سالانہ']];
 var inp=rp.mode==='month'?'<input type="month" value="'+rp.month+'" onchange="setR(\'month\',this.value)">':rp.mode==='year'?'<input type="number" min="2020" max="2100" value="'+rp.year+'" onchange="setR(\'year\',this.value)">':'<input type="date" value="'+rp.date+'" onchange="setR(\'date\',this.value)">';
 var per='';
 if(rp.mode==='week'||rp.mode==='month')per=tbl('تاریخ وار',grp(L,function(e){return e.date}).sort(function(a,b){return a[0]<b[0]?-1:1}),'تاریخ');
 if(rp.mode==='year')per=tbl('ماہ وار',grp(L,function(e){return MN[+e.date.slice(5,7)-1]}).sort(function(a,b){return MN.indexOf(a[0])-MN.indexOf(b[0])}),'ماہ');
 return '<h1>رپورٹ</h1><div class="tabs noprint">'+M.map(function(m){return '<button class="'+(rp.mode===m[0]?'on':'')+'" onclick="rp.mode=\''+m[0]+'\';render()">'+m[1]+'</button>'}).join('')+'</div><div class="noprint" style="margin-bottom:8px">'+inp+'</div>'+
 '<div class="mut" style="margin-bottom:6px">'+r[2]+'</div><div class="stats"><div><b>'+L.length+'</b>کل ٹاسک</div><div><b>'+D.length+'</b>مکمل</div><div><b>'+solved+'</b>حل شدہ مسائل</div></div>'+
 '<div class="card">فالو اپ: کل <b>'+F.length+'</b> · باقی <b>'+FP+'</b> · غیر مکمل ٹاسک <b>'+(L.length-D.length)+'</b></div>'+
 per+tbl('ٹاسک کے مطابق',grp(L,catOf),'ٹاسک')+tbl('عنوان کے مطابق',grp(L,function(e){return e.heading}),'عنوان')+tbl('پلیٹ فارم کے مطابق',grp(L,function(e){return e.platform}),'پلیٹ فارم')+
 tbl('ملازم کوڈ کے مطابق',grp(L.filter(function(e){return e.emp}),function(e){return e.emp}).slice(0,15),'کوڈ')+
 (rp.mode==='day'?L.map(function(x){return card(x)}).join(''):'')+(L.length?'':'<div class="empty">اس مدت میں کوئی ریکارڈ نہیں۔</div>')+
 '<div class="row noprint"><button class="p" onclick="exportXlsx()">ایکسل ڈاؤنلوڈ</button><button class="p" onclick="window.print()">PDF / پرنٹ</button></div><div class="mut noprint">PDF کے لیے کھلنے والی ونڈو میں Save as PDF منتخب کریں۔</div>'}
function addL(k){var i=$('#n'+k),v=i.value.trim();if(v&&S[k].indexOf(v)<0){S[k].push(v);save()}render()}
function delL(k,i){S[k].splice(i,1);save();render()}
function lst(k,title){return '<div class="card"><h2>'+title+'</h2><div class="row"><input id="n'+k+'" placeholder="نیا نام لکھیں" onkeydown="if(event.key===\'Enter\')addL(\''+k+'\')"><button class="p" onclick="addL(\''+k+'\')">شامل کریں</button></div>'+
 S[k].map(function(x,i){return '<div class="row" style="margin-top:4px"><span>'+esc(x)+'</span><button class="s d" style="flex:none" onclick="delL(\''+k+'\','+i+')">ہٹائیں</button></div>'}).join('')+'</div>'}
function addC(){var v=$('#ncat').value.trim();if(v&&!S.cats.some(function(c){return c.name===v})){S.cats.push({name:v,items:[]});save()}render()}
function addI(ci){var v=$('#ni'+ci).value.trim();if(v&&S.cats[ci].items.indexOf(v)<0){S.cats[ci].items.push(v);save()}render();var d=document.querySelectorAll('details')[ci];if(d)d.open=true}
function delI(ci,ii){S.cats[ci].items.splice(ii,1);save();render();var d=document.querySelectorAll('details')[ci];if(d)d.open=true}
function delC(ci){if(delId==='c'+ci){S.cats.splice(ci,1);delId=null;save()}else{delId='c'+ci;setTimeout(function(){delId=null;render()},3000)}render()}
function restoreD(){CATS.forEach(function(d){var c=S.cats.find(function(x){return x.name===d.name});if(!c)S.cats.push(JSON.parse(JSON.stringify(d)));else d.items.forEach(function(i){if(c.items.indexOf(i)<0)c.items.push(i)})});save();render();toast('ڈیفالٹ ٹاسک بحال ہو گئے')}
function vSet(){return '<h1>ترتیبات</h1><div class="card"><h2>ٹاسک اور عنوانات</h2><div class="mut">ہر ٹاسک کے اندر اپنے عنوان شامل کریں۔</div><div class="row" style="margin:6px 0"><input id="ncat" placeholder="نیا ٹاسک / زمرہ"><button class="p" style="flex:none" onclick="addC()">شامل کریں</button></div><button class="s" onclick="restoreD()">ڈیفالٹ ٹاسک بحال کریں</button></div>'+
 S.cats.map(function(c,ci){return '<details class="card"><summary><b>'+esc(c.name)+'</b> <span class="mut">('+c.items.length+')</span></summary>'+c.items.map(function(x,ii){return '<div class="row it"><span>'+esc(x)+'</span><button class="s d" style="flex:none" onclick="delI('+ci+','+ii+')" aria-label="ہٹائیں">✕</button></div>'}).join('')+
 '<div class="row" style="margin-top:6px"><input id="ni'+ci+'" placeholder="نیا عنوان" onkeydown="if(event.key===\'Enter\')addI('+ci+')"><button class="p s" style="flex:none" onclick="addI('+ci+')">شامل</button></div><button class="s d" style="margin-top:8px" onclick="delC('+ci+')">'+(delId==='c'+ci?'پکا حذف؟':'یہ ٹاسک حذف کریں')+'</button></details>'}).join('')+
 lst('platforms','پلیٹ فارم')+
 '<div class="card"><h2>بیک اپ</h2><div class="mut">ڈیٹا صرف اسی براؤزر میں محفوظ ہے۔ دوسرے فون یا کمپیوٹر کے لیے بیک اپ کاپی کر کے وہاں بحال کریں۔</div><textarea id="bk" placeholder="بیک اپ یہاں آئے گا یا بحال کرنے کے لیے یہاں پیسٹ کریں"></textarea><div class="row" style="margin-top:6px"><button onclick="$(\'#bk\').value=JSON.stringify(S)">بیک اپ دکھائیں</button><button onclick="rest()">بیک اپ بحال کریں</button></div><div id="msg">'+esc(msg)+'</div></div>'}
function rest(){try{var o=JSON.parse($('#bk').value);if(!Array.isArray(o.entries))throw 0;S=Object.assign({},DEF,o);save();msg='بحال ہو گیا۔'}catch(e){msg='بیک اپ درست نہیں۔'}render()}
function render(){
 var fp=S.entries.filter(function(e){return e.fu&&!e.fdone}).length;
 $('#app').innerHTML={today:vToday,follow:vFollow,report:vReport,set:vSet}[tab]();
 $('#nav').innerHTML=[['today','<i>📅</i>آج'],['follow','<i>🔔</i>فالو اپ'+(fp?' ('+fp+')':'')],['report','<i>📊</i>رپورٹ'],['set','<i>⚙️</i>ترتیبات']].map(function(t){return '<button class="'+(tab===t[0]?'on':'')+'" onclick="go(\''+t[0]+'\')">'+t[1]+'</button>'}).join('')}

function repRows(L){return L.slice().sort(function(a,b){return a.date<b.date?-1:1}).map(function(e){return{'تاریخ':e.date,'ٹاسک':catOf(e),'عنوان':e.heading,'پلیٹ فارم':e.platform,'ملازم کوڈ':e.emp,'تعداد':e.count,'تفصیل':e.desc,'حالت':e.done?'مکمل':'باقی','فالو اپ':e.fu?(e.fdone?'مکمل':'باقی'):'','فالو اپ تاریخ':e.fu?e.fdate:'','فالو اپ نوٹ':e.fnote||''}})}
function sumRows(L,fn){return grp(L,fn).map(function(x){return{'نام':x[0],'کل':x[1].t,'مکمل':x[1].d,'حل شدہ مسائل':x[1].c}})}
function exportXlsx(){
 var r=range(),L=S.entries.filter(function(e){return e.date>=r[0]&&e.date<=r[1]}),name='report_'+rp.mode+'_'+r[0];
 if(!L.length){alert_('اس مدت میں کوئی ریکارڈ نہیں۔');return}
 if(!window.XLSX){
  var rows=repRows(L),k=Object.keys(rows[0]),q=function(v){return '"'+String(v).replace(/"/g,'""')+'"'};
  var csv='\uFEFF'+k.map(q).join(',')+'\n'+rows.map(function(x){return k.map(function(c){return q(x[c])}).join(',')}).join('\n');
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download=name+'.csv';a.click();return}
 var wb=XLSX.utils.book_new();
 [['اندراجات',repRows(L)],['ٹاسک وار',sumRows(L,catOf)],['عنوان وار',sumRows(L,function(e){return e.heading})],['پلیٹ فارم وار',sumRows(L,function(e){return e.platform})],['ملازم کوڈ وار',sumRows(L.filter(function(e){return e.emp}),function(e){return e.emp})]].forEach(function(s){
  if(s[1].length)XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(s[1]),s[0])});
 wb.Workbook={Views:[{RTL:true}]};
 XLSX.writeFile(wb,name+'.xlsx')}
function alert_(t){msg=t;render()}
render();
