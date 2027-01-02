const chapters = [
  [0,'2010 – 2014','GMR Institute of Technology','B.Tech','Electrical & electronics engineering','I explored how a horizontal-axis wind turbine could drive multiple generators on a single monopole structure.','Wind energy · Electrical design','education'],
  [0,'2015 – 2016','Galada Power','25–30','people on my cross-functional team','I supervised industrial operations in Silvassa, assigned production targets and resolved technical issues to reduce downtime.','Operations · Team leadership'],
  [0,'2016 – 2019','DRDL · DRDO','Real-time','aerospace simulation','I built Python and Qt tools for hardware monitoring and diagnostics. I also validated FPGA interfaces and Ethernet communication on Linux.','Python · C/C++ · Qt'],
  [1,'2018 – 2020','BITS Pilani','M.Tech','Embedded Engineering','My thesis explored acoustic noise and echo cancellation for smart assistants. I modelled the least mean squares algorithm in Simulink.','Signal processing · Simulink','education'],
  [1,'2019 – 2021','Qualcomm / Votary','Audio QA','for Linux and Android devices','I automated playback, recording and VoiceUI tests. My Python tools helped identify background noise, sound pops and latency problems.','PyAudio · Android · IoT'],
  [2,'2021 – 2023','Signant Health','6+','clinical trial automation frameworks','I built reusable end-to-end frameworks and connected REST, GraphQL and database checks to Jenkins. Each release could trigger tests and send results to the team.','Robot Framework · Python · SQL'],
  [3,'2024 – Present','S&P Global','35%','less manual testing effort','I built 7+ Python utilities to process documents, automate UI and API checks, and validate reports for financial ratings applications.','Python · SQL · Databricks'],
  [3,'2024 – Present','S&P Global','25+','QA engineers mentored','I taught framework design, reusable Python libraries and agentic workflows. Code reviews helped teams improve maintainability as their test suites grew.','Mentoring · Architecture · Code review'],
  [4,'2024 – Present','Pynfinity','200+','technical blog posts','I built and run a Flask platform with 6+ developer tools, automation utilities and a content management system.','Flask · Firebase · Python','https://pynfinity.com'],
  [4,'Python package','py4quality','CDP','browser automation in Python','I built a Chromium automation library with simple actions and familiar aliases. Install py4quality and import pyquality to write browser tests.','Python · Chrome DevTools Protocol','https://pypi.org/project/py4quality/'],
  [4,'Personal project','Monthly Money Management','MMM','salary and investment tracking','I built a personal finance app for salary cycles, accounts and loans. It supports CSV imports, dashboard analytics and encryption of financial fields.','Flask · SQLAlchemy','https://github.com/santoshtvk-new/MMM']
];
const $ = id => document.getElementById(id);
const places = [['Embedded',32,68],['Mobile',24,42],['Clinical',53,24],['Finance',80,42],['Projects',64,80]];
let index=6, timer;
const pins = places.map(([label,x,y],i)=>{
  const b=document.createElement('button');
  b.textContent=label;
  b.style.left=x+'%';
  b.style.top=y+'%';
  b.onclick=()=>select([2,4,5,6,8][i]);
  $('pins').append(b);
  return b;
});
function show(i){
  if(!matchMedia("(prefers-reduced-motion: reduce)").matches) document.querySelector("article").animate([{transform:"translateY(6px)",opacity:.65},{transform:"none",opacity:1}],260);
  travel(chapters[index][0],chapters[(i+chapters.length)%chapters.length][0]);
  index=(i+chapters.length)%chapters.length;
  const [place,period,company,metric,result,detail,tags,url='experience']=chapters[index];
  Object.entries({period,company,metric,result,detail,tags}).forEach(([key,value])=>$(key).textContent=value);
  $('visit').href=url.startsWith('https')?url:'../index.html#'+url;
  $('visit').textContent=(['Visit Pynfinity','Open PyPI','View source'][index-8] || (url==='education'?'View education':'View experience'))+' →';
  $('position').textContent='Chapter '+String(index+1).padStart(2,'0')+' / '+chapters.length;
  pins.forEach((p,j)=>p.setAttribute('aria-pressed',String(j===place)));
  $('map').style.setProperty('--x',places[place][1]+'%');
  $('map').style.setProperty('--y',places[place][2]+'%');
}
function stop(){
  clearInterval(timer);
  timer=null;
  $('tour').textContent='▷ 60s tour';
}
function select(i){stop();show(i)}
$('prev').onclick=()=>select(index-1);
$('next').onclick=()=>select(index+1);
$('tour').onclick=()=>{
  if(timer)return stop();
  show(0);
  $('tour').textContent='Ⅱ Stop tour';
  timer=setInterval(()=>index===chapters.length-1?stop():show(index+1),60000/chapters.length);
};
const dialog=document.querySelector('dialog');
$('all').onclick=()=>{stop();dialog.showModal()};
chapters.forEach(([,period,company,metric,result],i)=>{
  const b=document.createElement('button');
  b.textContent=company+' · '+metric+' '+result;
  b.onclick=()=>{dialog.close();select(i)};
  $('list').append(b);
});
document.addEventListener('keydown',e=>{
  if(dialog.open||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='ArrowRight')select(index+1);
  if(e.key==='ArrowLeft')select(index-1);
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
show(index);

// Follow the bridges between destinations, in either direction.
function travel(from,to){
  if(from===to || matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const route=[[32,68],[42,64],[45,56],[41,49],[37,45],[24,42],[34,39],[33,33],[41,27],[53,24],[63,29],[70,36],[80,42],[73,49],[62,52],[57,58],[50,62],[38,68],[45,72],[64,80]];
  const stops=[0,5,9,12,19];
  const path=route.slice(stops[Math.min(from,to)],stops[Math.max(from,to)]+1);
  if(from>to)path.reverse();
  const marker=$('traveller');
  marker.getAnimations().forEach(a=>a.cancel());
  marker.animate(path.map(([x,y])=>({left:x+'%',top:y+'%'})),{duration:500+path.length*50,easing:'ease-in-out'});
}
