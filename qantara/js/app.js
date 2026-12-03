(function(Q){
var app=document.getElementById('app');
function h(t,a){var e=document.createElement(t);a=a||{};for(var k in a){if(k==='on')for(var v in a.on)e.addEventListener(v,a.on[v]);else e.setAttribute(k,a[k])}
 [].slice.call(arguments,2).flat(9).forEach(function(x){if(x!=null&&x!==false)e.append(x)});return e}
var N=function(x){return h('span',{class:'num'},String(x))};
var fmt=function(s){return String(s).split('\n').map(function(l){return /[\u0600-\u06FF]/.test(l)?h('p',{},l):h('div',{class:'eq',dir:'ltr'},l)})};
var A=function(id){return Q.st.ans[id]||{}};
var fresh=function(){return{ans:{},pins:{},days:{},set:{theme:'auto',fs:1}}};
var day=function(){return new Date().toISOString().slice(0,10)};
var tm;Q.save=function(){clearTimeout(tm);tm=setTimeout(function(){Q.storage.set('state',Q.st)},200)};
addEventListener('pagehide',function(){Q.storage.set('state',Q.st)});
function apply(){var S=Q.st.set,r=document.documentElement;r.dataset.theme=S.theme==='auto'?(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'):S.theme;r.style.setProperty('--fs',S.fs)}
function load(s){return new Promise(function(r){var e=document.createElement('script');e.src='data/'+s.id+'.js';e.onload=e.onerror=function(){r()};document.head.append(e)})}
function rec(q,ok){var a=Q.st.ans[q.id]||(Q.st.ans[q.id]={c:0,n:0});a.n++;if(ok)a.c++;a.last=ok;Q.st.days[day()]=(Q.st.days[day()]||0)+1;Q.save()}
var nf=function(){return h('div',{class:'card'},h('p',{},'الصفحة دي مش موجودة.'),h('a',{class:'btn',href:'#/'},'الرئيسية'))};

function home(){
 var all=Q.questions(),good=all.filter(function(q){return A(q.id).last===true}).length,cap=all.length?Math.round(100*good/all.length):0;
 var st=all.filter(function(q){return A(q.id).last===false}).length,pn=all.filter(function(q){return Q.st.pins[q.id]}).length;
 var link=function(t,u,n){return h('a',{class:'card',href:u},t+' ',N(n))};
 return h('div',{},
  h('div',{class:'card'},h('div',{},'قدرة التحمّل'),h('div',{class:'big'},N(cap),' / ',N(100)),h('div',{class:'bar'},h('i',{style:'width:'+cap+'%'}))),
  h('div',{class:'grid'},link('نقط الإجهاد','#/run/stress',st),link('المثبّتات','#/run/pins',pn)),
  h('h2',{},'الجسور'),
  h('div',{class:'grid'},Q.subjects.map(function(s){return Q.bank.subs[s.id]?h('a',{class:'card',href:'#/s/'+s.id},h('b',{},s.ar)):h('div',{class:'card soon'},h('b',{},s.ar),' ',h('span',{class:'tag'},'قريبًا'))})))}

function subject(id){
 var d=Q.bank.subs[id],s=Q.subjects.find(function(x){return x.id===id});if(!d||!s)return nf();
 return h('div',{},h('h2',{},'جسر '+s.ar),h('a',{class:'btn pri',href:'#/run/'+id},'تدريب على الجسر كله'),
  d.parts.map(function(p,i){var n=p.questions.filter(function(q){return A(q.id).n}).length;
   return h('div',{class:'card'},h('b',{},'الباع ',N(i+1),': '+p.ar),h('div',{class:'bar'},h('i',{style:'width:'+100*n/p.questions.length+'%'})),h('small',{},N(n),' / ',N(p.questions.length)),h('div',{class:'row'},h('a',{class:'btn',href:'#/run/'+id+'/'+p.id},'ابدأ')))}))}

function run(a){
 var qs=Q.questions();
 if(a[0]==='stress')qs=qs.filter(function(q){return A(q.id).last===false});
 else if(a[0]==='pins')qs=qs.filter(function(q){return Q.st.pins[q.id]});
 else qs=qs.filter(function(q){return q.sid===a[0]&&(!a[1]||q.pid===a[1])});
 if(!qs.length)return h('div',{class:'card'},h('p',{},'مفيش أسئلة هنا دلوقتي.'),h('a',{class:'btn',href:'#/'},'الرئيسية'));
 qs.sort(function(x,y){return !!A(x.id).n-!!A(y.id).n});
 var i=0,sc=0,box=h('div');
 function step(){
  if(i>=qs.length){box.replaceChildren(h('div',{class:'card'},h('h2',{},'النتيجة'),h('p',{},N(sc),' من ',N(qs.length)),h('a',{class:'btn pri',href:'#/'},'الرئيسية')));return}
  var q=qs[i],done=false,out=h('div'),nx=h('button',{class:'btn pri',disabled:'',on:{click:function(){i++;step()}}},'التالي');
  var opts=q.opts.map(function(o,k){return h('button',{class:'btn opt',on:{click:function(e){
   if(done)return;done=true;var ok=q.a.includes(k);if(ok)sc++;rec(q,ok);
   opts.forEach(function(b,j){if(q.a.includes(j))b.classList.add('ok')});if(!ok)e.currentTarget.classList.add('no');
   if(q.why)out.append(h('p',{class:'card'},q.why));
   if(Q.ai.available())out.append(h('button',{class:'btn',on:{click:async function(ev){ev.currentTarget.disabled=true;var r=await Q.ai.explain(q,k);out.append(h('p',{class:'card'},(r&&r.text)||'الشرح مش متاح.'))}}},'اشرح'));
   nx.removeAttribute('disabled')}}},o)});
  var pin=h('button',{class:'btn',on:{click:function(e){if(Q.st.pins[q.id])delete Q.st.pins[q.id];else Q.st.pins[q.id]=1;Q.save();e.currentTarget.textContent=Q.st.pins[q.id]?'مثبّت':'ثبّت'}}},Q.st.pins[q.id]?'مثبّت':'ثبّت');
  box.replaceChildren(h('div',{class:'bar'},h('i',{style:'width:'+100*i/qs.length+'%'})),h('div',{class:'card'},h('small',{},N(i+1),' / ',N(qs.length)),fmt(q.q)),...opts,out,h('div',{class:'row'},pin,nx))}
 step();return box}

function settings(){
 var S=Q.st.set,names={auto:'تلقائي',light:'فاتح',dark:'داكن'};
 var th=function(v){return h('button',{class:'btn'+(S.theme===v?' pri':''),on:{click:function(){S.theme=v;Q.save();apply();route()}}},names[v])};
 var file=h('input',{type:'file',accept:'.json',on:{change:async function(e){try{var o=JSON.parse(await e.target.files[0].text());if(!o||typeof o.ans!=='object')throw 0;Q.st=Object.assign(fresh(),o);Q.save();apply();alert('تم الاستيراد.');route()}catch(x){alert('الملف مش صالح.')}}}});
 var exp=function(){var a=h('a',{href:URL.createObjectURL(new Blob([JSON.stringify(Q.st)],{type:'application/json'})),download:'qantara-backup.json'});document.body.append(a);a.click();a.remove()};
 return h('div',{},h('h2',{},'الإعدادات'),
  h('div',{class:'card'},h('b',{},'الشكل'),h('div',{class:'row'},th('auto'),th('light'),th('dark')),h('label',{},'حجم الخط ',h('input',{type:'range',min:'0.85',max:'1.35',step:'0.05',value:S.fs,on:{input:function(e){S.fs=+e.target.value;Q.save();apply()}}}))),
  h('div',{class:'card'},h('b',{},'نسخة احتياطية'),h('p',{},'تقدّمك محفوظ على جهازك بس، وبيتمسح لو مسحت بيانات المتصفح. صدّر ملف واحتفظ بيه، واستورده لما تحتاجه.'),h('div',{class:'row'},h('button',{class:'btn',on:{click:exp}},'تصدير'),file)),
  h('div',{class:'card'},h('button',{class:'btn',on:{click:function(){if(confirm('تمسح كل التقدّم؟')){Q.st=fresh();Q.save();apply();route()}}}},'مسح التقدّم')))}

function route(){
 var a=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean);
 var m={s:function(){return subject(a[1])},run:function(){return run(a.slice(1))},settings:settings};
 app.replaceChildren(a[0]?(m[a[0]]||nf)():home());scrollTo(0,0)}
function header(){
 var logo='<svg width="40" height="26" viewBox="0 0 40 26" fill="none" stroke="#c8372d" stroke-width="3" stroke-linecap="round"><path d="M3 24H37"/><path d="M5 22L13 9"/><path d="M16 7H24"/><path d="M27 9L35 22"/></svg>';
 var b=h('a',{class:'brand',href:'#/'});b.innerHTML=logo;b.append('قنطرة');
 document.getElementById('top').append(b,h('span',{class:'sp'}),h('a',{href:'#/settings'},'الإعدادات'))}
(async function(){
 var s=await Q.storage.get('state',{});Q.st=Object.assign(fresh(),s);Q.st.set=Object.assign(fresh().set,s.set);apply();
 await Promise.all(Q.subjects.map(load));header();route();addEventListener('hashchange',route)})();
})(window.Q=window.Q||{});
