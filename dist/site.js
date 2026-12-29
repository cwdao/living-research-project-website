'use strict';
const $ = selector => document.querySelector(selector);
const pages={home:['Overview','概览'],feasibility:['Feasibility','感知可行性'],respiration:['Respiration','呼吸监测'],motion:['Motion','动作感知'],timeline:['Timeline','研究历程'],updates:['Weekly reports','周报'],related:['Related work','相关工作']};
const topics={feasibility:['Sensing feasibility','无线感知可行性'],respiration:['Respiration monitoring','呼吸监测'],motion:['Motion sensing','动作感知']};
let lang=location.hash.startsWith('#zh/')?1:0;
let page, entry, gesture=0;
const t=(en,zh)=>lang?zh:en;
const tr=pair=>pair[lang];
const href=path=>'#'+t('en','zh')+'/'+path;
const arrow=(dir='')=>`<svg class="arrow ${dir}" viewBox="0 0 20 20" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 10h15m-6-6 6 6-6 6"/></svg>`;
const mark=()=>`<a class="brand" href="${href('home')}"><img src="assets/mark.svg" width="40" height="37" alt="">BLE Sensing</a>`;
const rowLink=(path,txt)=>`<a class="link" href="${href(path)}">${txt} ${arrow()}</a>`;
const date=id=>new Date(id+'T12:00:00Z').toLocaleDateString(t('en-GB','zh-CN'),{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'});
const label=s=>`<div class="label">${s}</div>`;
function header(){
 $('header').innerHTML=`<div class="wrap bar">${mark()}
 <nav id="menu">${Object.entries(pages).map(([key,name])=>`<a href="${href(key)}" ${key===page?'aria-current="page"':''}>${tr(name)}</a>`).join('')}</nav>
 <button id="language" aria-label="${t('切换到中文','Switch to English')}"><svg viewBox="0 0 22 22" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><circle cx="11" cy="11" r="9"/><ellipse cx="11" cy="11" rx="4" ry="9"/><path d="M2 11h18"/></svg>${t('中文','English')}</button>
 <button id="hamburger" aria-label="${t('Menu','菜单')}" aria-expanded="false" aria-controls="menu">☰</button></div>`;
 $('#hamburger').onclick=()=>{let open=$('nav').classList.toggle('open');$('#hamburger').setAttribute('aria-expanded',open)};
 $('#language').onclick=()=>{let target=location.hash.slice(4)||'home'; location.hash='#'+t('zh','en')+'/'+target};
}
function sketch(motion){
 let lines='';
 for(let j=0;j<34;j++){
   let d='';
   for(let x=0;x<=310;x+=2){
     const p=x/310, u=j/33;
     const y=motion? 163-u*97-96*Math.exp(-Math.pow((x-115-80*u)/32,2))*Math.pow(Math.sin(u*3.5+0.5),2)-28*Math.exp(-Math.pow((x-226+84*u)/27,2))+x*.11 :
     106+27*(u-.5)+(31+24*Math.sin(p*3.2))*Math.sin(p*12-1.9+u*1.7)+8*Math.sin(p*24+u*2);
     d+=(x?'L':'M')+(x+(motion?60*u:0)).toFixed(1)+' '+y.toFixed(1);
   }
   lines+=`<path d="${d}" opacity="${.36+.49*Math.sin(j/33*Math.PI)}"/>`;
 }
 return `<svg class="sketch" viewBox="0 0 310 210" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="1.05" aria-hidden="true">${lines}</svg>`;
}
function card(key,i){
 return `<a class="card ${key}" href="${href(key)}">${key==='feasibility'?radioSketch():sketch(key==='motion')}
 <span class="tag">${t('Topic','专题')} 0${i+1}</span>
 <h3>${tr(topics[key])}</h3>
 <p>${key==='feasibility'?t('Can two fixed radios sense a person who carries no device?','两台蓝牙设备固定不动，能否看出附近的人换了站位？'):key==='motion'?t('Using Bluetooth 6.3 IPT to study when a gesture starts, changes and stops.','借助蓝牙 6.3 的 IPT，追踪手势的起止、节奏与转向线索。'):t('Estimating breathing rate and recovering waveforms with BreatheCS.','BreatheCS 从无线信号的细微起伏中估计呼吸率，重建呼吸波形。')}</p>
 <span class="link">${t('View study','查看研究')} ${arrow()}</span></a>`;
}
function home(){
 return `<div class="wrap">
 <section class="hero"><div class="intro">
 ${label(t('Doctoral research','博士研究项目'))}
 <h1>BLE Sensing</h1>
 <p>${t('Can Bluetooth Low Energy signals reveal the rhythm of a breath or the motion of a hand?','从呼吸的微小起伏到手部的连续动作，低功耗蓝牙信号能告诉我们什么？')}</p>
 <div class="actions"><a class="primary" href="${href('home/topics')}">${t('Explore research','浏览研究专题')} ${arrow('down')}</a>
 <a class="link" href="${href('updates')}">${t('Weekly reports','查看周报')} ${arrow('diag')}</a></div>
 </div><img class="cover" src="assets/field.png" width="1536" height="1024" alt="${t('Concept illustration of a person and a radio wave, not measured data','人体与无线电波的概念插画，非实测数据')}"></section>
 <section id="topics" class="block">
 <div class="heading"><h2>${t('Research topics','研究专题')}</h2>${rowLink('timeline',t('Research timeline','研究历程'))}</div>
 <div class="grid">${Object.keys(topics).map(card).join('')}</div>
 </section>
 ${csPrimer()}
 <section class="block"><div class="heading"><h2>${t('Recent reports','近期周报')}</h2>${rowLink('updates',t('All reports','全部周报'))}</div>${reports.slice(0,3).map(reportRow).join('')}</section></div>`;
}
function reportRow(e){
 return `<a class="row" href="${href('updates/'+e.id)}"><time datetime="${e.id}">${tr(e.week)}</time><span class="category ${e.topic}">${tr(pages[e.topic])}</span><strong>${tr(e.title)}</strong>${arrow('diag')}</a>`;
}
const title=(name,heading,desc)=>`<div class="chapter">${label(name)}<h1>${heading}</h1><p>${desc}</p></div>`;
const paragraph=s=>'<p>'+s+'</p>';
function study(key){
 if(key==='feasibility')return feasibilityStudy();
 const m=key==='motion',other=m?'respiration':'motion';
 return `<article class="wrap ${key}">${title(t('Research topic','研究专题')+(m?' 03 · IPT':' 02 · BreatheCS'),tr(topics[key]),m?
 t('A breath repeats. A gesture starts, changes direction and stops. Which of those events can we see in the radio signal?','一次呼吸有周期可循。手势却有起点、转向与停顿，哪些细节能从信号中读出来？'):
 t('Can two stationary Bluetooth devices recover both the rate and the shape of a breath? BreatheCS uses the differences between 72 radio frequencies to do both.','两台固定的蓝牙设备，能否既测出每分钟呼吸几次，又描出每一次呼吸的起伏？BreatheCS 从 72 个频点之间的差异入手。'))}
 ${m?motion():primerLink()+respiration()}
 ${relatedStrip(key)}
 <section class="block"><div class="heading"><h2>${t('Further reading','延伸阅读')}</h2>${rowLink(other,tr(topics[other]))}</div>${reports.filter(e=>e.topic===key).slice(0,3).map(reportRow).join('')}</section></article>`;
}
const gestures=[['Push','推'],['Pull','拉'],['Swipe right','向右横划'],['Swipe left','向左横划'],['Clap','拍手'],['Counterclockwise circle','逆时针画圈'],['Clockwise circle','顺时针画圈'],['Upward Z','从下向上画 Z'],['Downward Z','从上向下画 Z']];
function frame(){
 const name=tr(gestures[gesture]);
 return `<div class="slice" style="aspect-ratio:1575/${gesture===8?385:346}"><img width="1575" height="3349" style="transform:translateY(${-((gesture*356.65+111)/3349*100)}%)" src="assets/range-time.png" alt="${name} · ${t('range versus time for mean subtraction and first difference','减均值和一阶差分的距离时间图')}"></div>
 <small>${t('Fig. 2 · '+name+'. Time (s) runs horizontally and round-trip range (m) vertically. Cyan marks the static peak. Each panel is scaled to its own peak (−28 to 0 dB). Blank areas have no samples.','图 2 · '+name+'。横轴为时间（秒），纵轴为双程距离（米），青线标记静态主峰。每格以自身峰值归一化（−28 至 0 dB），空白处无样本。')}</small>`;
}
function gestureGallery(){
 return paragraph(t('On the left we subtract the average complex response over the segment. On the right we subtract the preceding frame. Compare a push with a circle. The push stands out more sharply on the right, while a circle breaks into thin streaks.','左图减去整段的复数均值，右图减去前一帧。试着对照推和画圈。右图中，推的瞬间更突出，画圈的连续亮斑却变成了细碎的竖纹。'))+
 `<figure class="gallery"><div class="tools"><label>${t('Gesture','动作')} <select id="gesture">${gestures.map((g,i)=>`<option value="${i}" ${i===gesture?'selected':''}>${tr(g)}</option>`).join('')}</select></label>
 <a class="link" href="assets/range-time.png" target="_blank" rel="noopener">${t('Full figure','完整原图')} ${arrow('diag')}</a></div>
 <div class="pair"><b>${t('Mean subtraction','减均值')}</b><b>${t('First difference','一阶差分')}</b></div>
 <div id="frame" aria-live="polite">${frame()}</div></figure>`+
 paragraph(t('The comparison covers nine gestures and 45 repetitions from one participant in one session. Each row shows the middle repetition in recording order (the later of two for an even count). Compare timing and texture only. The colors cannot tell us which panel has more energy.','这组对照来自同一人同一次采集的九类手势，共 45 次。每行展示按采集顺序居中的一次，偶数时取中间靠后的一次。由于每格单独归一化，只能比较时间和形态，无法借助颜色比较两格能量大小。'));
}
function timeline(){
 const e=reports.find(report=>report.topic==='motion');
 return `<article class="wrap">${title(t('Research timeline','研究历程'),t('From presence to breathing and gestures','从人体存在到呼吸与手势'),t('We first tested whether a person changes a Bluetooth channel. Then we followed a repeating breath. We now ask how much of a single gesture survives in the signal.','我们先验证人换个站位能否引起可见的信道变化，再从微弱的起伏中恢复呼吸节律。现在，我们想看清一次手势从开始到结束的过程。'))}
 <div class="history">${firstEvent()}
 <section class="event respiration"><div><span class="category">BreatheCS</span></div><div><h2><a href="${href('respiration')}">${tr(topics.respiration)} ${arrow('diag')}</a></h2>${p('Can a Bluetooth link track the shape of a breath as well as its rate?','除了每分钟呼吸几次，蓝牙链路还能描出每次呼吸的起伏吗？')}</div></section>
 <section class="event ${e.topic}"><div><time>${date(e.id)}</time><br><a class="category" href="${href(e.topic)}">${tr(topics[e.topic])}</a></div>
 <div><h2><a href="${href('updates/'+e.id)}">${tr(e.title)} ${arrow('diag')}</a></h2><p>${tr(e.note)}</p></div></section></div></article>`;
}
function updates(){
 const e=reports.find(report=>report.id===entry);
 if(!e)return `<article class="wrap archive">
 ${title(t('Research journal','研究进展'),tr(pages.updates),t('Select a week to read the findings, figures and next steps.','选择一期周报，查看实验观察、图表和下一步计划。'))}
 <div class="report-list">${reports.map(reportRow).join('')}</div></article>`;
 return `<article class="wrap reading ${e.topic} report"><a class="link" href="${href('updates')}">${arrow('left')} ${t('All weekly reports','返回周报列表')}</a>
 ${title(t('Weekly report · ','周报 · ')+tr(e.week)+' · '+tr(topics[e.topic]),tr(e.title),tr(e.note))}
 ${e.render()}
 <h2>${t('Next step','下一步')}</h2><p>${tr(e.next)}</p>${rowLink(e.topic,tr(topics[e.topic]))}</article>`;
}
function render(){
 let [locale,route,slug]=location.hash.slice(1).split('/');
 const switching=lang!==(locale==='zh'?1:0)&&page===route;
 const scroll=window.scrollY;
 lang=locale==='zh'?1:0; page=Object.hasOwn(pages,route)?route:'home';entry=slug;
 document.documentElement.lang=t('en','zh-CN');
 $('#skip').textContent=t('Skip to content','跳到正文');
 header();
 $('main').innerHTML=page==='home'?home():page==='timeline'?timeline():page==='updates'?updates():page==='related'?relatedPage():study(page);
 $('footer').innerHTML=`<div class="wrap">${mark()}<span>${t('Doctoral research','博士研究项目')} &nbsp; · &nbsp; ${date(latestReport.id)}</span><button class="link" id="up">${t('Back to top','返回顶部')} ${arrow('up')}</button></div>`;
 $('#up').onclick=()=>{window.scrollTo(0,0);$('.brand').focus()};
 if($('#gesture'))$('#gesture').onchange=e=>{gesture=Number(e.target.value);$('#frame').innerHTML=frame()};
 setupFigures();
 const anchor=slug && document.getElementById(slug);
 if(anchor?.matches('article .part,article .paper,article .related-strip,#cs')){anchor.focus({preventScroll:true});anchor.scrollIntoView()}
 else if(switching)window.scrollTo(0,scroll);
 else if(page==='home'&&slug==='topics')$('#topics').scrollIntoView();
 else window.scrollTo(0,0);
}
$('#skip').onclick=e=>{e.preventDefault();$('main').focus()};
document.addEventListener('click',e=>{
 const a=e.target.closest('a');
 if(a && a.hash===location.hash && a.hash)render();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav.open'))$('#hamburger').click()});
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('hashchange',render);
render();
