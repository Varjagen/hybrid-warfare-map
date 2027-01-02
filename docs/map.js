{
const $=id=>document.getElementById(id);
// Website only: index.html loads this file as map.js?v=<version>, and every data file is asked for with the same version
const V=/[?&]v=(\w+)/.exec(document.currentScript?.src||'')?.[1]||'',Q=V?'?v='+V:'';
function fresh(){if(V)fetch('version.json?'+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(j=>{const u=new URL(location.href);if(j.v&&j.v!==V&&u.searchParams.get('v')!==j.v){u.searchParams.set('v',j.v);location.replace(u)}}).catch(()=>{})}
fresh();addEventListener('pageshow',e=>e.persisted&&fresh());
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Link strength groups. codes = R-codes of the database
const STR=[{n:'Court finding or strong evidence',codes:[1,2]},{n:'Blamed by officials',codes:[3,4]},{n:'Suspected or possible',codes:[5]},{n:'Speculation or thin sourcing',codes:[6,0]},{n:'Contradicted or withdrawn',codes:[7,8]}];
const PAL={light:{s:['#8c0a1c','#e8433c','#f2a024','#8a929b','#2f78d6'],sea:'#dfe5ea',land:'#fbfbfa',off:'#f1f2f2',edge:'#aab2ba',reg:'#d3d8dc',tint:'#d3222f',ink:'#15181c',mute:'#59616a',halo:'#ffffffe6',gap:'#ffffff',hill:.16,sky:'#eef2f5'},
 dark:{s:['#ff3347','#ff8f7a','#f7bd4f','#8f98a2','#5fa3ff'],sea:'#0f1114',land:'#25292e',off:'#1c1f23',edge:'#59616a',reg:'#383e45',tint:'#ff3347',ink:'#f2f3f4',mute:'#a9b0b8',halo:'#15181ce0',gap:'#1a1d21',hill:.42,sky:'#15181c'}};
const mq=matchMedia('(prefers-color-scheme:dark)'),isDark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':mq.matches};
let P=PAL[isDark()?'dark':'light'];
const col=i=>`var(--s${i})`;
const CODE={R0:'The sources are too thin to grade the link.',R1:'A court finding or directly verifiable evidence covers the link.',R2:'Two or more independent origins support the link, each with substantive evidence.',R3:'An official body blames Russia and shows some evidence.',R4:'An official body blames Russia but shows little or no evidence.',R5:'A named, serious source treats the link as possible or gives some evidence.',R6:'Speculation, or a claim without support.',R7:'Substantive public evidence points to another explanation, while the accusation stands.',R8:'The accusation was withdrawn, or an inquiry or court found another cause or actor.'};
const CAT={A:['Physical sabotage','M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3-1-6 1-10z'],
B:['Cyber operations','M3 4h18v12H3zM8 18h8v2H8zM6 7l3 3-3 3 1 1 4-4-4-4zM12 12h5v1.5h-5z'],
C:['Espionage','M12 5C6 5 2 12 2 12s4 7 10 7 10-7 10-7-4-7-10-7zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm0-2.200a1.800 1.800 0 1 0 0-3.600 1.800 1.800 0 0 0 0 3.600z'],
D:['Political and electoral','M4 11h3V9h10v2h3v10H4zM8.500 13v1.500h7V13zM9 2h6v6H9z'],
E:['Information and influence','M3 9v6h4l8 5V4L7 9zM17 8c2 1 2 7 0 8zM19 5c4 3 4 11 0 14l-1-1.500c3-3 3-8 0-11z'],
F:['Sea, air and navigation','M12 2c1 0 1.500 1.500 1.500 3v4l8 5v2l-8-2.500V18l2.500 2v1.500L12 20.500 8 21.500V20l2.500-2v-4.500L2.500 16v-2l8-5V5C10.500 3.500 11 2 12 2z'],
G:['Coercion and destabilisation','M12 2 1.500 21h21zM11 9h2v6h-2zm0 7.500h2v2h-2z'],
H:['Killings and other','M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm-1 3h2v5h5v2h-5v5h-2v-5H6v-2h5z']};
const TIER=['Exact town','Region only','Sea area','Exact place unknown'];
const W={confirmed:'Confirmed',strongly_corroborated:'Strongly corroborated',reported_unverified:'Reported, not verified',disputed:'Disputed',disproven:'Shown not to have happened',unknown:'Unknown'};
const words=s=>{s=String(s||'').replace(/_/g,' ');return s.charAt(0).toUpperCase()+s.slice(1)};
const REL={direct_government:'The Russian government',intelligence_service:'A Russian intelligence service',military:'The Russian military',state_sponsored_non_state_actor:'A group backed by the state',criminal_proxy:'Criminals hired as proxies',ideologically_motivated_individual:'A sympathiser, no tasking alleged',russian_linked_organisation:'An organisation linked to Russia',russian_nationals_no_state_link:'Russian nationals, no state link alleged',unspecified:'Not specified'};
const UNIT={single_event:'One event',wave:'A series of events, counted once',continuing_operation:'A longer operation, counted once',aggregate_report:'A reported total'};
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const day=d=>{if(!d)return'';const[y,m,g]=d.split('-');return(g?+g+' ':'')+(m&&MON[m-1]?MON[m-1]+' ':'')+y};
const when=r=>!r.d?'Date not known':r.e&&r.e!==r.d?`${day(r.d)} to ${day(r.e)}`:day(r.d);
const num=n=>n.toLocaleString('en-GB');
const INV={closed_other_cause:'Closed, another cause found',closed_no_suspect:'Closed without a suspect',convicted_first_instance:'Convicted, first instance',none_known:'None known'};
let D=[],POP={},META,LAND,REG,LAB,byId=new Map,MAXY=2026;
const S={s:new Set(STR.keys()),c:new Set(Object.keys(CAT)),p:new Set([0,1,2]),q:'',cc:'',y0:1991,y1:2026};
const PK=[[0],[1,2],[3]],PN=['Exact town','Region or sea','Place unknown'];   // place filter groups
const GLYPH=['<circle cx="12" cy="12" r="8"/>','<circle cx="12" cy="12" r="6.500" fill="none" stroke="currentColor" stroke-width="4"/>','<circle cx="12" cy="12" r="8"/>'];
const narrow=()=>innerWidth<=860;

/* ---------- filtering ---------- */
const text=r=>r.x??=(r.t+' '+r.i+' '+r.p.map(p=>p[3]).join(' ')+' '+r.n.map(c=>META.countries[c]).join(' ')).toLowerCase();
const tierOn=t=>S.p.has(t===0?0:t<3?1:2);
function pass(r,skip){
  if(skip!=='s'&&!S.s.has(r.s))return false;
  if(skip!=='c'&&!S.c.has(r.c))return false;
  if(skip!=='p'&&!(r.p.length?r.p.some(p=>tierOn(p[2])):tierOn(3)))return false;
  if(S.cc&&!r.n.includes(S.cc))return false;
  if(skip!=='y'&&(r.y?r.y<S.y0||r.y>S.y1:S.y0>1991||S.y1<MAXY))return false; // undated ones show only on the full range
  if(S.q&&!S.q.split(/\s+/).every(w=>text(r).includes(w)))return false;
  return true;
}
let cur=[],shown=0;
const filtered=()=>S.s.size<5||S.c.size<8||S.p.size<3||S.q||S.cc||S.y0>1991||S.y1<MAXY;
function apply(play){
  cur=D.filter(r=>pass(r));D.forEach(r=>r.on=false);cur.forEach(r=>r.on=true);
  facets();bars();shade();
  $('n').textContent=num(cur.length);
  const nd=cur.filter(r=>!r.y).length;
  $('span').textContent=S.y0===S.y1?`in ${S.y0}`:`${S.y0} to ${S.y1}`;
  $('mc').textContent=`${num(cur.length)} shown. ${nd?nd+' have no date.':''}`;
  $('n').title=nd?`${nd} of these have no known date`:'';
  $('reset').hidden=!filtered();
  if(!play)layoutKey++;   // while playing, dots keep their seats
  repaint();
}
function facets(){
  const tally=(skip,f)=>{const m={};for(const r of D)if(pass(r,skip))for(const v of f(r))m[v]=(m[v]||0)+1;return m};
  const s=tally('s',r=>[r.s]),c=tally('c',r=>[r.c]),p=tally('p',r=>new Set(r.p.length?r.p.map(q=>q[2]===0?0:q[2]<3?1:2):[2]));
  const at=document.activeElement?.dataset?.v&&[document.activeElement.dataset.k,document.activeElement.dataset.v];
  $('mix').innerHTML=STR.map((x,i)=>`<i style="background:${col(i)};flex:${S.s.has(i)?s[i]||0:0} 0 0"></i>`).join('');
  $('fs').innerHTML=STR.map((x,i)=>`<button class="f" data-k="s" data-v="${i}" aria-pressed="${S.s.has(i)}"><i style="background:${col(i)}"></i>${x.n}<span>${num(s[i]||0)}</span></button>`).join('');
  $('fc').innerHTML=Object.entries(CAT).map(([k,x])=>`<button class="chip" data-k="c" data-v="${k}" aria-pressed="${S.c.has(k)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${x[1]}"/></svg>${x[0]}<span>${num(c[k]||0)}</span></button>`).join('');
  $('fp').innerHTML=PN.map((x,i)=>`<button class="chip" data-k="p" data-v="${i}" aria-pressed="${S.p.has(i)}"><svg viewBox="0 0 24 24" aria-hidden="true">${GLYPH[i]}</svg>${x}<span>${num(p[i]||0)}</span></button>`).join('');
  if(at)$('side').querySelector(`[data-k="${at[0]}"][data-v="${at[1]}"]`)?.focus({preventScroll:true});
}
$('side').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;b.focus();
  const k=b.dataset.k,v=k==='c'?b.dataset.v:+b.dataset.v,all=k==='c'?Object.keys(CAT):k==='s'?[0,1,2,3,4]:[0,1,2],set=S[k];
  if(set.size===all.length)S[k]=new Set([v]);else{set.has(v)?set.delete(v):set.add(v);if(!set.size)S[k]=new Set(all)} // first click isolates
  apply()});

/* ---------- timeline ---------- */
const N=()=>MAXY-1990;
function bars(){
  const b=Array.from({length:N()},()=>[0,0,0,0,0]);for(const r of D)if(r.y>=1991&&pass(r,'y'))b[r.y-1991][r.s]++;
  const top=Math.max(1,...b.map(x=>x.reduce((a,c)=>a+c)));
  if($('bars').children.length!==b.length)$('bars').innerHTML=b.map(()=>`<i>${STR.map((s,j)=>`<u style="background:${col(j)}"></u>`).join('')}</i>`).join('');
  b.forEach((x,i)=>{const e=$('bars').children[i],y=1991+i;e.className=y<S.y0||y>S.y1?'off':'';x.forEach((c,j)=>{e.children[j].style.height=c/top*94+'%'})});
  $('win').style.left=(S.y0-1991)/N()*100+'%';$('win').style.right=(MAXY-S.y1)/N()*100+'%';
  for(const k of['y0','y1']){$(k).setAttribute('aria-valuenow',S[k]);$(k).setAttribute('aria-valuemin',1991);$(k).setAttribute('aria-valuemax',MAXY)}
}
const PL='<svg viewBox="0 0 24 24"><path d="M8 5.200v13.600a1 1 0 0 0 1.500.9l11-6.800a1 1 0 0 0 0-1.800l-11-6.800a1 1 0 0 0-1.500.9z"/></svg>',PA='<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4.500" height="14" rx="1.500"/><rect x="13.500" y="5" width="4.500" height="14" rx="1.500"/></svg>';
let timer=0;
const stop=()=>{if(timer){clearInterval(timer);timer=0;layoutKey++;repaint()}$('play').innerHTML=PL;$('play').setAttribute('aria-label','Play the timeline');$('big').className=''};
$('play').onclick=()=>{if(timer)return stop();if(S.y1>=MAXY)S.y1=S.y0<MAXY?S.y0:(S.y0=1991);$('play').innerHTML=PA;$('play').setAttribute('aria-label','Pause the timeline');
  const show=()=>{$('big').textContent=S.y1;$('big').className='on'};
  if(narrow())shut();apply();show();timer=setInterval(()=>{if(S.y1>=MAXY){stop();return apply()}S.y1++;apply(true);show()},700)};
const clampY=()=>{S.y0=Math.max(1991,Math.min(S.y0,S.y1));S.y1=Math.min(MAXY,Math.max(S.y0,S.y1))};
{let drag=null;const yr=e=>{const b=$('tw').getBoundingClientRect();return(e.clientX-b.left)/b.width*N()};
 $('tw').addEventListener('pointerdown',e=>{stop();const f=yr(e),k=e.target.id;
   if(k==='y0'||k==='y1')drag={k};else if(k==='win'&&(S.y0>1991||S.y1<MAXY))drag={k:'win',f,y0:S.y0,y1:S.y1};else{const y=1991+Math.max(0,Math.min(N()-1,Math.floor(f)));S.y0=S.y1=y;drag={k:'new',y};apply()}
   $('tw').setPointerCapture(e.pointerId);e.preventDefault()});
 $('tw').addEventListener('pointermove',e=>{if(!drag)return;const f=yr(e),o=S.y0+'/'+S.y1;
   if(drag.k==='y0')S.y0=Math.min(S.y1,Math.max(1991,1991+Math.round(f)));
   else if(drag.k==='y1')S.y1=Math.max(S.y0,Math.min(MAXY,1990+Math.round(f)));
   else if(drag.k==='win'){const d=Math.max(1991-drag.y0,Math.min(MAXY-drag.y1,Math.round(f-drag.f)));S.y0=drag.y0+d;S.y1=drag.y1+d}
   else{const y=1991+Math.max(0,Math.min(N()-1,Math.floor(f)));S.y0=Math.min(y,drag.y);S.y1=Math.max(y,drag.y)}
   if(o!==S.y0+'/'+S.y1)apply()});
 for(const t of['pointerup','pointercancel'])$('tw').addEventListener(t,()=>drag=null);
 for(const k of['y0','y1'])$(k).onkeydown=e=>{const d={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[e.key];if(!d)return;e.preventDefault();stop();const v=S[k]+d;if(k==='y0'?v>=1991&&v<=S.y1:v<=MAXY&&v>=S.y0){S[k]=v;apply()}}}

let qt;$('q').oninput=e=>{clearTimeout(qt);qt=setTimeout(()=>{S.q=e.target.value.trim().toLowerCase();apply()},160)};
$('cty').onchange=e=>{S.cc=e.target.value;apply();if(S.cc)frame(S.cc)};
$('reset').onclick=()=>{stop();Object.assign(S,{s:new Set(STR.keys()),c:new Set(Object.keys(CAT)),p:new Set([0,1,2]),q:'',cc:'',y0:1991,y1:MAXY});$('q').value='';$('cty').value='';apply()};
$('about').onclick=()=>$('dlg').showModal();$('dlgx').onclick=()=>$('dlg').close();
$('fb').onclick=()=>document.body.classList.add('filters');$('done').onclick=()=>document.body.classList.remove('filters');

/* ---------- base map ---------- */
let map;
const pad=()=>narrow()?{top:130,bottom:$('draw').classList.contains('shut')?$('key').hidden?170:330:innerHeight*.66,left:14,right:14}:{top:30,bottom:150,left:366,right:$('draw').classList.contains('shut')?$('key').hidden?30:366:436};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fly=(b,z)=>{try{map.fitBounds([[b[0],b[1]],[b[2],b[3]]],{padding:pad(),maxZoom:z||8,duration:calm?0:1100})}
  catch{map.flyTo({center:[(b[0]+b[2])/2,(b[1]+b[3])/2],zoom:Math.min(z||8,Math.max(.9,Math.log2(innerWidth/512*360/(b[2]-b[0])))),duration:calm?0:1100})}};   // too little map left to fit it: go to its middle
const HOME=[-9,36.500,43,64],VIEWS={Europe:HOME,Baltic:[11,53.500,31,61.500],Caucasus:[37,37,52,46.500],'East Asia':[74,24,150,54],'Southeast Asia':[93,-10,150,22],Oceania:[112,-47,186,0],'North America':[-128,25,-56,60],'Latin America':[-112,-50,-36,29],Africa:[-19,-36,45,38],'Middle East':[28,22,62,40],Globe:null},
  ONLY={Oceania:'AU NZ NR VU FJ SB TO TV NC','Southeast Asia':'VN TH LA KH ID PH MY SG PG PW','Latin America':'AR BO BR CL CO EC GT PE',Africa:'ZA LY SD ML NE TD','Middle East':'IL IQ KW'};   // these buttons show only while the data has such countries
$('go').innerHTML='<button id="gt" aria-expanded="false" aria-controls="gm">Regions<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div id="gm" hidden></div>';
const menu=on=>{$('gm').hidden=!on;$('gt').setAttribute('aria-expanded',on)};
$('gt').onclick=()=>menu($('gm').hidden);
addEventListener('pointerdown',e=>{if(!$('go').contains(e.target))menu(false)});
const places=()=>$('gm').innerHTML=Object.keys(VIEWS).filter(k=>!ONLY[k]||D.filter(r=>r.n.some(c=>ONLY[k].split(' ').includes(c))).length>9).map(k=>`<button>${k}</button>`).join('');
$('gm').onclick=e=>{const k=e.target.closest('button')?.textContent;if(!k)return;menu(false);if(narrow())shut();if($('go').contains(document.activeElement))$('gt').focus({preventScroll:true});if(VIEWS[k])fly(VIEWS[k]);else if(k in VIEWS)map.flyTo({center:[28,42],zoom:narrow()?.9:1.9,padding:pad(),duration:calm?0:1400})};
let cNames=true;try{cNames=localStorage.getItem('countryNames')!=='off'}catch{}
const nameBtn=()=>$('names').firstChild.textContent=cNames?'Hide country names':'Show country names';nameBtn();
$('names').firstChild.onclick=()=>{cNames=!cNames;nameBtn();try{localStorage.setItem('countryNames',cNames?'on':'off')}catch{}if(map)pick()};
$('zoom').onclick=e=>{if(e.target.ariaLabel==='Zoom in')map.zoomIn();else if(e.target.ariaLabel)map.zoomOut()};
function hatch(c){const v=document.createElement('canvas');v.width=v.height=16;const g=v.getContext('2d');g.strokeStyle=c;g.lineWidth=2.500;for(const o of[-16,0,16]){g.beginPath();g.moveTo(o,16);g.lineTo(o+16,0);g.stroke()}return g.getImageData(0,0,16,16)}
const tn=k=>['interpolate',['linear'],['coalesce',['feature-state','n'],0],0,0,1,.05*k,30,.11*k,100,.19*k,250,.29*k];
const tint=()=>['interpolate',['linear'],['zoom'],4.500,tn(1),7,tn(.4)];
function paint(){const p=P;if(!map?.getLayer('land'))return;
  const s=(l,k,v)=>map.setPaintProperty(l,k,v);
  s('bg','background-color',p.sea);s('land','fill-color',['case',['in',['get','c'],['literal',[...KNOWN]]],p.land,p.off]);s('tint','fill-color',p.tint);s('lakes','fill-color',p.sea);s('a1','line-color',p.reg);s('edge','line-color',p.edge);s('hover','line-color',p.ink);s('selL','line-color',p.tint);
  for(const n of['world','europe'])s('hill-'+n,'raster-opacity',p.hill);
  if(map.hasImage('hatch'))map.removeImage('hatch');map.addImage('hatch',hatch(p.tint),{pixelRatio:2});
  map.setSky({'sky-color':p.sky,'horizon-color':p.sky,'fog-color':p.sky,'atmosphere-blend':['interpolate',['linear'],['zoom'],0,.6,5,0]});
}
let KNOWN=new Set;
function rethem(){P=PAL[isDark()?'dark':'light'];paint();gis();repaint()}
mq.addEventListener('change',rethem);new MutationObserver(rethem).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
const cFeat={},only={},all={};
function shade(){for(const k in only)only[k]=0;for(const k in all)all[k]=0;for(const r of cur){for(const c of r.n)all[c]=(all[c]||0)+1;for(const p of r.p)if(p[2]===3&&tierOn(3))only[p[4]]=(only[p[4]]||0)+1}
  for(const k in all)map.setFeatureState({source:'c',id:k},{n:all[k]})}
const rings=f=>f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;
const box=r=>{let b=[180,90,-180,-90];for(const[x,y]of r)b=[Math.min(b[0],x),Math.min(b[1],y),Math.max(b[2],x),Math.max(b[3],y)];return b};
const area=r=>{let a=0;for(let i=0,j=r.length-1;i<r.length;j=i++)a+=(r[j][0]-r[i][0])*(r[j][1]+r[i][1]);return Math.abs(a)*Math.cos(r[0][1]*Math.PI/180)};
const frame=cc=>{const f=cFeat[cc];if(f)fly(f.box)};
const inside=(x,y,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};

/* ---------- dots: one per incident and place ---------- */
const cv=$('dots'),g=cv.getContext('2d');
let towns=[],dots=[],layoutKey=0,queued=false,W2=0,H2=0,labels=[],labT=0,hot=null,sel=null;
const rad=z=>z<3.500?.95+Math.max(0,z-1)**1.7*.442:z<8?3.050+(z-3.500)*1.190:Math.min(10,8.400+(z-8)*1.200);
const merc=(la,lo,z)=>{const s=512*2**z;return[(lo+180)/360*s,(.5-Math.log(Math.tan(Math.PI/4+la*Math.PI/360))/(2*Math.PI))*s]};
/* Every dot finds its own free spot near its place, measured as the globe shows it. Close piles first lean away from each other,
   then single dots push until none touch. Done once for each resting view; while the map moves the dots keep their seats. */
const SOFT=.8,NEAR=250;   // SOFT: how far close piles lean apart, 0 mixes them, 1 parts them. NEAR: px around the screen that is worked out in full
const gapOf=z=>rad(z)*2+(z<4?.5:1.200);
let seat=null;
function layout(z){
  const old=seat&&seat.key===layoutKey&&Math.abs(seat.z-z)<.15?seat.o:null,o=new Map,step=gapOf(z),pile=new Map,S=[];   // after a pan, start from the seats the dots had
  for(const d of dots){if(!timer&&!(d.r.on&&tierOn(d.t)))continue;const w=d.w;let p=pile.get(w);if(!p)pile.set(w,p={w,x:w.x,y:w.y,n:0,k:0,near:w.f&&w.x>-NEAR&&w.y>-NEAR&&w.x<W2+NEAR&&w.y<H2+NEAR});p.n++;
    if(p.near)S.push(d);else{const k=p.k++,a=k*2.39996,q=step*(w.s||1)*.56*Math.sqrt(k);o.set(d,[q*Math.cos(a),q*Math.sin(a)])}}
  const L=[...pile.values()].filter(p=>p.near).sort((a,b)=>a.x-b.x),n=S.length,X=new Float64Array(n),Y=new Float64Array(n),HX=new Float64Array(n),HY=new Float64Array(n),Z=new Float64Array(n);
  let top=0;for(const p of L){p.R=step*p.w.s*.56*Math.sqrt(p.n)*SOFT;top=Math.max(top,p.R)}
  let P2=[];
  for(let it=0;it<60;it++){const pull=.08*(1-it/60);
    if(it%12===0){P2=[];L.sort((a,b)=>a.x-b.x);for(let i=0;i<L.length;i++){const a=L[i];for(let j=i+1;j<L.length;j++){const b=L[j],dx=b.x-a.x;if(dx>a.R+top+20)break;const m=a.R+b.R+20;if(dx<m&&Math.abs(b.y-a.y)<m)P2.push(a,b)}}}
    for(const a of L){a.x+=(a.w.x-a.x)*pull;a.y+=(a.w.y-a.y)*pull}
    for(let i=0;i<P2.length;i+=2){const a=P2[i],b=P2[i+1],m=a.R+b.R;let dx=b.x-a.x,dy=b.y-a.y,q=dx*dx+dy*dy;if(q>=m*m)continue;q=Math.sqrt(q);if(q<.01){dx=.01;dy=0;q=.01}const k=(m-q)/q*.5,f=b.n/(a.n+b.n);a.x-=dx*k*f;a.y-=dy*k*f;b.x+=dx*k*(1-f);b.y+=dy*k*(1-f)}}
  S.forEach((d,i)=>{const p=pile.get(d.w),k=p.k++,a=k*2.39996,q=step*d.w.s*.56*Math.sqrt(k),e=old?.get(d);HX[i]=p.x;HY[i]=p.y;Z[i]=d.w.s*step;X[i]=e?d.w.x+e[0]:p.x+q*Math.cos(a);Y[i]=e?d.w.y+e[1]:p.y+q*Math.sin(a)});
  const H=16384,head=new Int32Array(H),next=new Int32Array(n),CX=new Int32Array(n),CY=new Int32Array(n),T=z<3?600:220,cell=(x,y)=>(Math.imul(x,73856093)^Math.imul(y,19349663))&(H-1);
  const meet=(i,j)=>{let dx=X[j]-X[i],dy=Y[j]-Y[i],q=dx*dx+dy*dy;const u=(Z[i]+Z[j])/2;if(q>=u*u)return 0;q=Math.sqrt(q)||.01;const h=q<u*.97?1:0,m=(u-q)/q*.5;dx=dx*m||.1;dy*=m;X[i]-=dx;Y[i]-=dy;X[j]+=dx;Y[j]+=dy;return h};
  const BX=S.map(d=>d.w.x),BY=S.map(d=>d.w.y);let it=0;
  const run=ms=>{const end=performance.now()+ms;let done=false;   // works for a few milliseconds per frame, so slow phones stay smooth
   for(;it<T&&!done;it++){const pull=it<60?.03*(1-it/60):0;let hit=0;head.fill(-1);
    for(let i=0;i<n;i++){X[i]+=(HX[i]-X[i])*pull;Y[i]+=(HY[i]-Y[i])*pull;const h=cell(CX[i]=Math.floor(X[i]/step),CY[i]=Math.floor(Y[i]/step));next[i]=head[h];head[h]=i}
    for(let i=0;i<n;i++){const x=CX[i],y=CY[i];   // own cell, then half of the cells around it, so each pair meets once
      for(let j=next[i];j>=0;j=next[j])if(CX[j]===x&&CY[j]===y)hit+=meet(i,j);
      for(let c=0;c<4;c++){const a=c<3?1:0,b=c<3?c-1:1;for(let j=head[cell(x+a,y+b)];j>=0;j=next[j])if(CX[j]===x+a&&CY[j]===y+b)hit+=meet(i,j)}}
    done=!hit&&!pull;if(!done&&performance.now()>end){it++;break}}
   S.forEach((d,i)=>o.set(d,[X[i]-BX[i],Y[i]-BY[i]]));return done||it>=T};
  return{o,run,done:run(30)};
}
function seats(z){
  const c=map.getCenter(),at=z+','+c.lng+','+c.lat+','+W2+','+H2,still=!map.isMoving();
  if(!seat||seat.key!==layoutKey||(still&&seat.at!==at)||(Math.abs(seat.z-z)>.7&&performance.now()-seat.t>500))seat={...layout(z),key:layoutKey,z,at,t:performance.now()};
  else if(!seat.done)seat.done=seat.run(12);
  return[seat.o,gapOf(z)/gapOf(seat.z)];
}
const repaint=()=>{if(!queued){queued=true;requestAnimationFrame(draw)}};
const REST=[0,0];let was=true;
function size(){const k=Math.min(2,devicePixelRatio||1);W2=innerWidth;H2=innerHeight;cv.width=W2*k;cv.height=H2*k;g.setTransform(k,0,0,k,0,0)}
function draw(){
  queued=false;if(!towns.length||!map)return;
  const z=map.getZoom(),r=rad(z),T=map.transform;
  g.clearRect(0,0,W2,H2);
  const c0=map.getCenter(),R=Math.PI/180,sa=Math.sin(c0.lat*R),ca=Math.cos(c0.lat*R),cosTo=w=>sa*Math.sin(w.la*R)+ca*Math.cos(w.la*R)*Math.cos((w.lo-c0.lng)*R);   // the globe squeezes what lies near its edge, so dots there shrink with it
  for(const w of towns){w.v=w.f=false;if(T.isLocationOccluded?.({lng:w.lo,lat:w.la}))continue;const p=map.project([w.lo,w.la]);w.x=p.x;w.y=p.y;w.f=true;w.s=Math.max(.3,cosTo(w))**.75;w.v=p.x>-150&&p.y>-150&&p.x<W2+150&&p.y<H2+150}
  const[A,f]=seats(z);let moving=!seat.done;
  const hide=hideDots(),Q=[[],[],[],[],[]],H=[[],[],[],[],[]];
  for(const d of dots){const on=!hide&&d.r.on&&tierOn(d.t);d.a+=((on?1:0)-d.a)*(calm?1:.22);if(Math.abs((on?1:0)-d.a)<.02)d.a=on?1:0;else moving=true;d.vis=false;
    const a=A.get(d)||REST,ox=a[0]*f,oy=a[1]*f;
    if(d.a===0){d.ox=ox;d.oy=oy;continue}
    const ex=ox-d.ox,ey=oy-d.oy;if(ex*ex+ey*ey>.3&&!calm){d.ox+=ex*.3;d.oy+=ey*.3;moving=true}else{d.ox=ox;d.oy=oy}
    if(!d.w.v)continue;d.x=d.w.x+d.ox;d.y=d.w.y+d.oy;d.vis=true;(d.t===1||d.t===2?H:Q)[d.r.s].push(d)}
  const disc=(L,k)=>{g.beginPath();for(const d of L){const q=(r*d.w.s+k)*d.a;if(q<=0)continue;g.moveTo(d.x+q,d.y);g.arc(d.x,d.y,q,0,6.2832)}};
  g.fillStyle=P.gap;disc([...Q,...H].flat(),r>3?1.200:.6);g.globalAlpha=.85;g.fill();g.globalAlpha=1;
  for(let i=4;i>=0;i--){g.fillStyle=P.s[i];disc(Q[i],0);g.fill();const lw=Math.max(1.100,r*.36);g.strokeStyle=P.s[i];g.lineWidth=lw;disc(H[i],-lw/2);g.stroke();}
  if(r>=7){for(const L of[Q,H])for(const M of L)for(const d of M){const s=r*1.250/24;g.save();g.translate(d.x-12*s,d.y-12*s);g.scale(s,s);g.fillStyle=L!==Q?P.s[d.r.s]:P.gap;g.fill(ICON[d.r.c],'evenodd');g.restore()}}
  const mark=(d,w)=>{if(d.vis){g.beginPath();g.arc(d.x,d.y,r*d.w.s+w,0,6.2832);g.strokeStyle=P.ink;g.lineWidth=2;g.stroke()}};
  if(sel)for(const d of dots)if(d.r===sel)mark(d,4);
  if(hot)for(const d of hot)mark(d,hot.length>1?.5:2.500);
  text2(z);
  if(moving)repaint();else if(was)settle();   // choose labels once the dots have come to rest
  was=moving;
}
/* labels are chosen when the map settles, and only follow it in between */
function pick(){
  labels=[];const z=map.getZoom(),cell=26,occ=new Map,r=rad(z),taken=[];
  for(const d of dots)if(d.vis&&d.a>.5){const k=Math.floor(d.x/cell)+','+Math.floor(d.y/cell);occ.set(k,(occ.get(k)||0)+1)}
  const cost=(x0,y0,x1,y1)=>{let c=0;for(let i=Math.floor(x0/cell);i<=Math.floor(x1/cell);i++)for(let j=Math.floor(y0/cell);j<=Math.floor(y1/cell);j++)c+=occ.get(i+','+j)||0;return c};
  const hit=q=>taken.some(o=>q[0]<o[2]&&q[2]>o[0]&&q[1]<o[3]&&q[3]>o[1]);
  const L0=narrow()?0:356,B0=H2-(narrow()?165:142),free=(x,y)=>x>L0&&x<W2-10&&y>20&&y<B0&&!map.transform.isLocationOccluded?.(map.unproject([x,y]));
  const cs=Object.values(cFeat).filter(c=>c.tot).sort((a,b)=>(only[b.c]||0)-(only[a.c]||0)||b.tot-a.tot);
  if(cNames&&z<8.500)for(const c of cs){
    const n=only[c.c]||0,fs=z<3?10.500:11.500,t=META.countries[c.c].replace(' of America','').replace('Bosnia and Herzegovina','Bosnia'),w=t.length*fs*.56,h=15;
    const a=map.project([c.box[0],c.box[3]]),b=map.project([c.box[2],c.box[1]]),wide=Math.abs(b.x-a.x);if(wide<w*(n?.4:.8))continue;
    let best=null,bc=1e9;c.pts.forEach(([x,y],i)=>{const p=map.project([x,y]);if(!free(p.x-w/2-4,p.y)||!free(p.x+w/2+4,p.y))return;const q=[p.x-w/2-3,p.y-h/2-2,p.x+w/2+3,p.y+h/2+2];if(hit(q))return;const k=cost(...q)*(z<5?5:9)+(i?6+Math.hypot(p.x-c.lx,p.y-c.ly)*.02:0);if(k<bc){bc=k;best=[x,y,q]}});
    if(best&&bc<(n?1e9:14)){taken.push(best[2]);labels.push({lo:best[0],la:best[1],t,n,fs,k:'c',cc:c.c})}
  }
  if(z>=4.300)for(const w of[...towns].sort((a,b)=>b.live-a.live)){if(!w.v||!w.live||w.t||!free(w.x,w.y))continue;let low=w.y,cx=0,m=0;for(const d of w.with||w.d)if(d.vis&&d.a>.5){low=Math.max(low,d.y);cx+=d.x;m++}if(!m)continue;
    const dy=low-w.y+r+9,tw=w.n.length*5.900,q=[w.x-tw/2-4,w.y+dy-8,w.x+tw/2+4,w.y+dy+8];if(hit(q)||cost(q[0]+8,q[1]+2,q[2]-8,q[3])>(z<6?2:5)+w.live*.25)continue;taken.push(q);labels.push({lo:w.lo,la:w.la,t:w.n,dy,fs:11,k:'t'});if(labels.length>90)break}
  if(z>=4.800)for(const[n,la,lo,rk,cap]of LAB.cities){if(rk>(z<6?2:z<7?4:z<8?6:9)&&!cap||!hideDots()&&names.has(n))continue;const p=map.project([lo,la]);if(!free(p.x,p.y))continue;const q=[p.x-n.length*3.300,p.y-8,p.x+n.length*3.300,p.y+8];if(hit(q)||cost(...q))continue;taken.push(q);labels.push({lo,la,t:n,fs:10.500,k:'b'});if(labels.length>130)break}
  repaint();
}
let names=new Set;
const settle=()=>{clearTimeout(labT);labT=setTimeout(()=>{for(const w of towns)w.live=w.d.reduce((s,d)=>s+(d.r.on&&tierOn(d.t)?1:0),0);pick()},timer?0:260)};
function text2(z){
  g.textBaseline='middle';g.lineJoin='round';
  for(const l of labels){if(map.transform.isLocationOccluded?.({lng:l.lo,lat:l.la}))continue;const p=map.project([l.lo,l.la]),y=p.y+(l.dy||0);l.x=p.x;l.y=y;
    g.font=`${l.k==='c'?600:l.k==='t'?500:400} ${l.fs}px Geist,system-ui,sans-serif`;const w=g.measureText(l.t).width,x=p.x-w/2;
    g.lineWidth=l.k==='c'?3.500:3;g.strokeStyle=P.halo;g.strokeText(l.t,x,y);g.fillStyle=l.k==='c'?P.ink:l.k==='t'?P.ink:P.mute;g.globalAlpha=l.k==='b'?.8:1;g.fillText(l.t,x,y);g.globalAlpha=1;
    l.w=w/2}
}

/* ---------- pointer ---------- */
function under(x,y,slack){let b=null,m=slack**2;for(const d of dots)if(d.vis&&d.a>.5){const q=(d.x-x)**2+(d.y-y)**2;if(q<m){m=q;b=d}}
  if(!b)return null;if(rad(map.getZoom())<3.800){const L=b.w.d.filter(d=>d.vis&&d.a>.5);if(L.length>1)return L}return[b]}
const lab=(x,y)=>labels.find(l=>l.k==='c'&&Math.abs(l.x-x)<l.w+4&&Math.abs(l.y-y)<12)?.cc;
const land=pt=>map.queryRenderedFeatures(pt,{layers:['land']})[0]?.properties.c;
let hc=null;
function over(e){
  if(!D.length)return;const{x,y}=e.point,h=under(x,y,rad(map.getZoom())+3),cc=h?null:lab(x,y)||land(e.point),c=cc&&cFeat[cc]?.tot?cc:null;
  if(c!==hc){map.setFilter('hover',['==',['get','c'],c||'-']);hc=c}
  if((h?.[0])!==(hot?.[0])||h?.length!==hot?.length){hot=h;repaint()}
  map.getCanvas().style.cursor=h||c?'pointer':'';const t=$('tip');if(!h&&!c){t.className='';return}
  if(h?.length===1){const r=h[0].r;t.innerHTML=`${esc(r.t)}<small>${esc(when(r))}. ${STR[r.s].n}.${h[0].t===3?` Somewhere in ${esc(h[0].w.n)}, exact place unknown.`:''}</small>`}
  else if(h)t.innerHTML=`${esc(h[0].w.n)}<small>${h.length} incidents${h[0].t===3?', exact place unknown':''}</small>`;
  else t.innerHTML=`${esc(META.countries[c])}<small>${num(cur.filter(r=>r.n.includes(c)).length)} incidents${only[c]?`, ${num(only[c])} with no exact place`:''}. Click to read.</small>${gisAt(e.lngLat,c)}`;
  t.className='on';const w=t.offsetWidth,hh=t.offsetHeight;t.style.transform=`translate(${Math.min(innerWidth-w-8,Math.max(8,x+14))}px,${y+18+hh>innerHeight?y-hh-12:y+18}px)`;
}
function click(e){$('tip').className='';const{x,y}=e.point,h=under(x,y,rad(map.getZoom())+(narrow()?9:3));
  if(h){last=null;if(narrow()?y>innerHeight*.3:x>innerWidth-450)setTimeout(()=>focus([h[0].w.lo,h[0].w.la],map.getZoom()),0);return h.length===1?show(h[0].r.i,null):list(h.map(d=>d.r),h[0].w.n+(h[0].t===3?', exact place unknown':''),{ll:[h[0].w.lo,h[0].w.la]})}
  const c=lab(x,y)||land(e.point);if(c&&cFeat[c]?.tot)country(c);else shut()}
function country(c){const L=cur.filter(r=>r.n.includes(c)),o=L.filter(r=>r.p.some(p=>p[2]===3&&p[4]===c)&&tierOn(3)),s=new Set(o);
  if(L.length)list([...o,...L.filter(r=>!s.has(r))],META.countries[c],{cc:c,split:o.length});frame(c)}

/* ---------- panel ---------- */
let last=null;
const open=(t,back)=>{$('draw').classList.remove('shut');document.body.classList.add('drawn');document.body.classList.remove('filters');$('dt').textContent=t;$('back').hidden=!back;$('db').scrollTop=0};
const mark=(kind,id)=>{id=id||'-';map.setFilter('selC',['==',['get','c'],kind==='c'?id:'-']);map.setFilter('selR',['==',['get','c'],kind==='r'?id:'-']);map.setFilter('selL',['==',['get','c'],kind==='c'?id:'-']);map.setFilter('selL2',['==',['get','c'],kind==='r'?id:'-'])};
function shut(){if($('draw').classList.contains('shut'))return;$('draw').classList.add('shut');document.body.classList.remove('drawn');mark();sel=null;last=null;history.replaceState(null,'','#');repaint()}
$('close').onclick=shut;$('back').onclick=()=>last&&list(last.r,last.n,last.o);
$('listall').onclick=()=>list(cur,'All shown',{});
const at=r=>r.p.slice(0,2).map(p=>p[3]).filter(Boolean).join(', ')+(r.p.length>2?` and ${r.p.length-2} more`:'');
const row=r=>`<button class="row" data-i="${esc(r.i)}"><i style="background:${col(r.s)}"></i><span><b>${esc(r.t)}</b><small>${esc(when(r))}. ${esc(at(r))}</small></span></button>`;
function list(rs,name,o){
  last={r:rs,n:name,o};sel=null;mark(o.cc?'c':'',o.cc);const by=(a,b)=>(b.d||'0').localeCompare(a.d||'0'),k=o.split||0,A=rs.slice(0,k).sort(by),B=rs.slice(k).sort(by),s=[...A,...B];let n=0;
  open(`${num(s.length)} incidents`,false);$('zoomto').hidden=!(o.cc||o.ll);$('zoomto').onclick=()=>o.cc?frame(o.cc):focus(o.ll,8);history.replaceState(null,'','#');
  const c=STR.map((_,i)=>s.filter(r=>r.s===i).length);
  $('db').innerHTML=`<p class="lead">${esc(name)}</p><div class="mix">${c.map((v,i)=>v?`<i title="${STR[i].n}: ${v}" style="background:${col(i)};flex:${v} 0 0"></i>`:'').join('')}</div><div id="rows"></div><button class="txt" id="more" style="height:44px">Show more</button>`;
  const add=()=>{let h='';for(const r of s.slice(n,n+80)){if(k&&n===0)h+=`<h4>No exact place (${k})</h4><p class="sm">The sources name only the country. ${k===1?'Its dot sits':'Their dots sit'} at the capital, but nothing says ${k===1?'it':'they'} happened there.</p>`;if(k&&n===k)h+=`<h4>With a town, region or sea area (${B.length})</h4>`;h+=row(r);n++}$('rows').insertAdjacentHTML('beforeend',h);$('more').hidden=n>=s.length};
  add();$('more').onclick=add;repaint();
}
$('db').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)show(b.dataset.i,last)});
const cache={};
const chunk=k=>cache[k]??=fetch(`details-${k}.json${Q}`).then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{delete cache[k];throw e});
const focus=(ll,z)=>map.easeTo({center:ll,zoom:z,padding:pad(),duration:calm?0:1000});
async function show(id,from){
  const r=byId.get(id);if(!r)return;if(!from)last=null;sel=r;const q=r.p[0]||[];mark(q[2]===3?'c':q[2]===1?'r':'',q[4]);
  const k=[4,3,2,1,0][r.s];
  const head=`<h3>${esc(r.t)}</h3><p class="sm" style="font-size:14.5px">${esc(when(r))}. ${esc(at(r))}</p>
  <div class="grade"><b><i style="background:${col(r.s)}"></i>${STR[r.s].n}</b>${CODE['R'+r.a]}${r.s<4?`<div class="meter" aria-hidden="true">${[1,2,3,4].map(i=>`<i style="${i<=k?`background:${col(r.s)}`:''}"></i>`).join('')}</div><div class="ends sm"><span>Weak link</span><span>Strong link</span></div>`:''}</div>`;
  const facts=`<dl><dt>Type</dt><dd>${CAT[r.c][0]}${r.k.length?`, also ${r.k.map(k=>CAT[k][0].toLowerCase()).join(', ')}`:''}</dd><dt>Did it happen?</dt><dd>${W[r.o]||esc(r.o)}</dd><dt>Place</dt><dd>${r.p.length?'':'Country not known, so there is no dot on the map'}${r.p.map(p=>esc(p[3])+(p[2]?` <span class="sm">(${p[2]===3?'exact place unknown, the dot at the capital is only a stand-in':TIER[p[2]].toLowerCase()})</span>`:'')).join('<br>')}</dd>`;
  open('Incident '+id,!!from);$('zoomto').hidden=!r.p.length;$('zoomto').onclick=()=>q[2]===3?frame(q[4]):focus([q[1],q[0]],[9,6.500,5.500][q[2]]);
  $('db').innerHTML=head+facts+'</dl><p id="wait" class="sm" style="margin-top:14px">Loading the details</p>';history.replaceState(null,'','#'+id);repaint();
  let x;try{x=(await chunk(Math.floor(r.ix/META.chunk))).find(d=>d.i===id)}catch{if(sel===r&&$('wait'))$('wait').textContent='The details could not be loaded. Close this and try again.';return}
  if(sel!==r||!$('wait'))return;
  const sec=(h,t)=>t?`<h4>${h}</h4><p>${esc(t)}</p>`:'',dd=(h,t)=>t?`<dt>${h}</dt><dd>${esc(t)}</dd>`:'';
  $('db').innerHTML=head+`<p>${esc(x.de)}</p>`+facts+dd('Alleged actor',x.ac)+dd('Alleged tie',x.rel&&(REL[x.rel]||words(x.rel)))+dd('First accuser',x.fa&&x.fa+(x.fd?`, ${day(x.fd)}`:''))+dd('Inquiry',x.inv&&(INV[x.inv]||words(x.inv)))+dd('Counted as',UNIT[x.u]||words(x.u))+dd('Campaign',(x.cam||[]).join('; '))+'</dl>'
  +sec('Why this grade',(x.ra||'').replace(/\s*\((see )?section [\d.]+\)/gi,''))+sec('Evidence offered',x.se)+sec('Evidence against',x.ce)+sec('Other explanations',x.al)+sec('Russia’s response',x.rr)+sec('Consequences',x.co)+sec('What happened next',x.sd)
  +(x.po?`<h4>Part of</h4>${x.po.filter(i=>byId.has(i)).map(i=>row(byId.get(i))).join('')}`:'')
  +(x.h?`<h4>How the accusation developed</h4><ul class="tl">${x.h.map(h=>`<li><b>${esc(day(h[0])||'Undated')}${h[1]?', '+esc(h[1]):''}</b>${esc(h[2])}</li>`).join('')}</ul>`:'')
  +(x.s?`<h4>Sources</h4>${x.s.map(s=>{const b=`<b>${esc(s[0])}</b><span>${esc([s[1],day(s[2]),(s[4]||'').toUpperCase()].filter(Boolean).join(', '))}. Grade ${esc(s[5])}${s[6]==='search_result_only'?', only the headline was seen':''}</span>`;return s[3]?`<a class="src" href="${esc(s[3])}" target="_blank" rel="noopener">${b}</a>`:`<div class="src">${b}</div>`}).join('')}<p class="sm" style="margin-top:9px">Grades run from A (court text or checkable evidence) to E (shown to be wrong).${x.q?' The quoted words in this record have not been compared with the original page.':''}</p>`:'')
  +`<p class="sm">Last checked ${esc(day(x.v))}.</p>`;
}
const fromHash=()=>{const id=location.hash.slice(1),r=byId.get(id);if(!r)return;const q=r.p[0];show(id,null);if(!q)return;q[2]===3?frame(q[4]):focus([q[1],q[0]],[7,6,5][q[2]])};
addEventListener('hashchange',fromHash);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('gm').hidden){menu(false);$('gt').focus()}else if(e.key==='Escape'&&!$('am').hidden){amenu(false);$('at').focus()}else if(e.key==='Escape'&&!$('dlg').open){document.body.classList.remove('filters');shut()}});

/* ---------- analysis layers: they follow the filters and the timeline ---------- */
const AN={k:'',R:200,own:false,dots:false},hideDots=()=>!!AN.k&&!AN.dots;
const AK={kde:'Density',odds:'Compared with all incidents',rate:'Per million people'};
const SEQ={light:['#ddd3f2','#c0addf','#9f86ca','#7d5db3','#5a3796','#371468'],dark:['#3a2f57','#54428a','#7259b3','#937ad2','#b8a4e8','#e2d8fb']},
  DIV={light:['#b35806','#eab06a','#c9cdd2','#a08fd0','#52308f'],dark:['#f39a3d','#a8672a','#4a5058','#7e69bd','#c3b2f5']};
const ALPHA=[.5,.6,.68,.74,.8,.85],mode=()=>P===PAL.dark?'dark':'light';
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
// The grid is even in Mercator, as the map stretches the picture. Distances are measured on the sphere, so a circle is the same size in km everywhere
const GR=(()=>{const w=narrow()?1440:2160,my=a=>Math.log(Math.tan(Math.PI/4+a*Math.PI/360)),top=my(82),h=Math.round(w*(top-my(-60))/(2*Math.PI)),s=new Float64Array(h),c=new Float64Array(h),la=new Float64Array(h),cd=new Float64Array(w);
  for(let j=0;j<h;j++){const a=2*Math.atan(Math.exp(top-(j+.5)/w*2*Math.PI))-Math.PI/2;la[j]=a;s[j]=Math.sin(a);c[j]=Math.cos(a)}
  for(let i=0;i<w;i++)cd[i]=Math.cos(i/w*2*Math.PI);
  return{w,h,s,c,la,cd,row:a=>Math.floor((top-my(a))/(2*Math.PI)*w),col:o=>Math.floor((o+180)/360*w)}})();
const KM=6371;
// Quartic kernel with a fixed radius, the usual one in GIS software. f(cell, k) gets k from 0 to 1, 1 at the place itself
function spread(la,lo,R,f){const{w,h,s,c,la:L,cd,row}=GR,a=la*Math.PI/180,sa=Math.sin(a),ca=Math.cos(a),q=R/KM,col=Math.floor((lo+180)/360*w),d=q*180/Math.PI,j0=Math.max(0,row(Math.min(81.9,la+d))),j1=Math.min(h-1,row(Math.max(-59.9,la-d))+1),m=2*(KM/R)**2;
  for(let j=j0;j<=j1;j++){const A=1-sa*s[j],B=ca*c[j];for(let i=0;i<w/2;i++){const t=(A-B*cd[i])*m;if(t>=1)break;const k=(1-t)*(1-t);f(j*w+(col+i)%w,k);if(i)f(j*w+(col-i+w)%w,k)}}}
const exact=r=>r.e0??=r.p.filter(p=>p[2]===0);
const own=(r,p)=>p[5]??=r.n.length===1?r.n[0]:r.n.find(c=>LAND.features.some(f=>f.properties.c===c&&f.geometry&&rings(f).some(g=>inside(p[1],p[0],g[0]))))||r.n[0];
const gather=rs=>{const m=new Map;for(const r of rs){const e=exact(r);for(const p of e){const k=p[0]+','+p[1];let x=m.get(k);if(!x)m.set(k,x={la:p[0],lo:p[1],w:0,w2:0,c:own(r,p)});x.w+=1/e.length;x.w2+=1/e.length**2}}return[...m.values()]};
const NICE=[];for(let e=-4;e<5;e++)for(const n of[1,2,5])NICE.push(+(n*10**e).toPrecision(1));
const steps=max=>{let i=NICE.length-1;while(i>5&&NICE[i]>max*.7)i--;return NICE.slice(i-5,i+1)};   // six classes at round numbers
const few=v=>v>=10?num(Math.round(v)):v>=1?(+v.toFixed(1)).toString():(+v.toPrecision(1)).toString();
let GV=null,anT=0,anN=0,anURL='',holdMax=0;
function density(){
  const{w,h}=GR,V=new Float32Array(w*h),R=AN.R,unit=3/(Math.PI*R*R)*1e4,pts=S.p.has(0)?gather(cur):[];let max=0,lv,out=0;
  if(AN.own){const by={};for(const p of pts)(by[p.c]??=[]).push(p);const T=new Float32Array(w*h);
    for(const c in by){const n=by[c].reduce((a,p)=>a+p.w,0);if(n<10){out++;continue}const seen=[];for(const p of by[c])spread(p.la,p.lo,R,(i,k)=>{if(!T[i])seen.push(i);T[i]+=p.w*k});
      let top=0;for(const i of seen)if(T[i]>top)top=T[i];for(const i of seen){const v=T[i]/top*100;if(v>V[i])V[i]=v;T[i]=0}}
    max=100;lv=[10,20,35,50,70,90]}
  else{for(const p of pts)spread(p.la,p.lo,R,(i,k)=>{V[i]+=p.w*k*unit});for(let i=0;i<V.length;i++)if(V[i]>max)max=V[i];
    if(timer)max=holdMax=Math.max(holdMax,max);else holdMax=0;   // while the timeline plays, the scale never shrinks
    lv=steps(max||1)}
  const C=SEQ[mode()].map(rgb);
  return{V,lv,out,n:pts.length,color:(i)=>{const v=V[i];if(v<lv[0])return null;let k=5;while(v<lv[k])k--;return[C[k],ALPHA[k]]}};
}
const cut=()=>S.s.size<5||S.c.size<8||S.q||S.y0>1991||S.y1<MAXY;
function odds(){
  const{w,h}=GR,R=AN.R,F=new Float32Array(w*h),G=new Float32Array(w*h),G2=new Float32Array(w*h),all=D.filter(r=>!S.cc||r.n.includes(S.cc)),a=gather(all),b=S.p.has(0)?gather(cur):[];
  const wa=a.reduce((s,p)=>s+p.w,0),wb=b.reduce((s,p)=>s+p.w,0),p0=wb/wa;
  for(const p of a)spread(p.la,p.lo,R,(i,k)=>{G[i]+=p.w*k;G2[i]+=p.w2*k*k});for(const p of b)spread(p.la,p.lo,R,(i,k)=>{F[i]+=p.w*k});
  const V=new Float32Array(w*h).fill(-1),K=new Int8Array(w*h).fill(-1),se=Math.sqrt(p0*(1-p0));
  for(let i=0;i<V.length;i++)if(G[i]>0){const n=G[i]*G[i]/G2[i];if(n<15)continue;const s=F[i]/G[i],z=(s-p0)/se*Math.sqrt(n),q=s/p0;V[i]=s*100;K[i]=Math.abs(z)<2||q>.8&&q<1.25||n*Math.max(s,p0)<4?2:q<=.5?0:q<1?1:q<2?3:4}
  const C=DIV[mode()].map(rgb),A=[.8,.65,.42,.65,.8];
  return{V,p0,n:wb,color:i=>K[i]<0?null:[C[K[i]],A[K[i]]]};
}
function rate(){
  const n={};for(const r of cur)for(const c of r.n)n[c]=(n[c]||0)+1;const v={};let out=0,max=0;
  for(const c in n){if(!POP[c])continue;if(n[c]<10){out++;continue}v[c]=n[c]/POP[c]*1e6;max=Math.max(max,v[c])}
  return{v,lv:steps(max||1),out,n:Object.keys(v).length};
}
function sheet(o){   // colour the grid and hand it to the map as a picture
  const{w,h}=GR,c=sheet.c??=Object.assign(document.createElement('canvas'),{width:w,height:h}),x=c.getContext('2d'),im=sheet.im??=x.createImageData(w,h),a=im.data;a.fill(0);
  for(let i=0;i<w*h;i++){const q=o.color(i);if(q){const j=i*4;a[j]=q[0][0];a[j+1]=q[0][1];a[j+2]=q[0][2];a[j+3]=q[1]*255}}
  x.putImageData(im,0,0);const my=++anN;
  c.toBlob(b=>{if(my!==anN||!b)return;const url=URL.createObjectURL(b),s=map.getSource('an');
    if(s)s.updateImage({url});else{map.addSource('an',{type:'image',url,coordinates:[[-180,82],[180,82],[180,-60],[-180,-60]]});map.addLayer({id:'an',type:'raster',source:'an',paint:{'raster-fade-duration':0}},'a1')}
    map.setLayoutProperty('an','visibility',AN.k==='kde'||AN.k==='odds'?'visible':'none');const old=anURL;anURL=url;if(old)setTimeout(()=>URL.revokeObjectURL(old),4000)});
}
const swatch=(C,A,L)=>`<div class="ks">${C.map((c,i)=>`<span><i style="background:${c};opacity:${A[i]}"></i>${L[i]}</span>`).join('')}</div>`;
function analyse(){
  anT=0;if(!map?.getLayer('land'))return;const k=AN.k,on=k==='kde'||k==='odds',vis=(l,v)=>map.getLayer(l)&&map.setLayoutProperty(l,'visibility',v?'visible':'none');
  vis('tint',!k);vis('an',on);$('key').hidden=!k;document.body.classList.toggle('keyed',!!k);
  for(const b of $('am').children)b.setAttribute('aria-current',b.dataset.k===k);$('at').firstChild.textContent=k?'Analysis on':'Analysis';
  if(!map.getLayer('rate'))map.addLayer({id:'rate',type:'fill',source:'c',layout:{visibility:'none'},paint:{'fill-antialias':false}},'lakes');
  vis('rate',k==='rate');GV=null;if(!k){anN++;return}
  const used=cur.filter(r=>exact(r).length).length,left=cur.length-used,m=mode();const dotsBox=`<label><input type="checkbox" data-o="dots"${AN.dots?' checked':''}>Show the dots on top</label>`;let leg='',say='',more='',ctl='';
  const radius=`<div class="kr" role="group" aria-label="Search radius"><span>Radius</span>${[100,200,400].map(r=>`<button data-r="${r}" aria-pressed="${AN.R===r}">${r} km</button>`).join('')}</div>`;
  const basis=`Uses the ${num(used)} incidents with an exact town. The other ${num(left)} are left out, because a region, a sea or a whole country would pile up on one false point.`;
  if(k==='kde'){
    const o=S.p.has(0)&&used?density():null;GV=o;if(o)sheet(o);else vis('an',false);
    if(!o)say='No incident in this selection has an exact town.';
    else{const L=o.lv;leg=`<p>${AN.own?'Percent of the country’s own peak':'Incidents per 10,000 km²'}</p>`+swatch(SEQ[m],ALPHA,L.map((v,i)=>few(v)+(i===5?'+':'')));
      say=AN.own?'Compare places within a country, not one country with another.':'Some countries were searched much more than others, so part of this pattern is research effort.';
      more=AN.own?`Every country is scaled to its own busiest area, which takes out differences in how much each was searched.${o.out?` ${o.out} ${o.out>1?'countries':'country'} with fewer than 10 such incidents ${o.out>1?'are':'is'} left out.`:''} `:''}
    ctl=radius+`<label><input type="checkbox" data-o="own"${AN.own?' checked':''}>Scale each country to its own peak</label>`;
    more=`Kernel density: each incident is spread over a circle with this radius. ${more}${basis} Capitals stand out partly because ministries and embassies are there.`}
  else if(k==='odds'){
    const ok=cut()&&S.p.has(0)&&used,o=ok?odds():null;GV=o;if(o)sheet(o);else vis('an',false);ctl=radius;
    if(!o){say=cut()?'No incident in this selection has an exact town.':'Choose what to compare. You can also use any filter or the timeline.';leg=cut()?'':`<div class="kp"><button data-c="A">Physical sabotage</button><button data-c="B">Cyber operations</button><button data-c="C">Espionage</button><button data-y="2022">Since 2022</button></div>`}
    else{leg=`<p>Share of your selection here, against ${(o.p0*100).toFixed(o.p0<.1?1:0)}% ${S.cc?'in this country':'overall'}</p>`+swatch(DIV[m],[.8,.65,.42,.65,.8],['Under half','Lower','Similar or unclear','Higher','Double or more']);
      say='Shows where your selection is a larger or smaller part of all incidents. It says nothing about how many there are.'}
    more=`Comparing with all incidents takes out most of the difference in how much each country was searched, but not extra searches for one topic. “Unclear” means the difference could easily be chance (under 2 standard errors, or fewer than about 4 cases). Places with fewer than about 15 incidents nearby stay blank. ${ok?basis:''}`}
  else{
    const o=rate();GV=o;const C=SEQ[m];for(const c in all)map.setFeatureState({source:'c',id:c},{k:-1});
    for(const c in o.v){let i=5;while(i>=0&&o.v[c]<o.lv[i])i--;map.setFeatureState({source:'c',id:c},{k:Math.max(0,i)})}
    map.setPaintProperty('rate','fill-color',['match',['coalesce',['feature-state','k'],-1],...C.flatMap((c,i)=>[i,c]),'rgba(0,0,0,0)']);map.setPaintProperty('rate','fill-opacity',.8);
    leg=o.n?'<p>Incidents per million inhabitants</p>'+swatch(C,Array(6).fill(.8),o.lv.map((v,i)=>i?few(v)+(i===5?'+':''):'under '+few(o.lv[1]))):'';
    say=o.n?'Small countries rise quickly, and some countries were searched much more than others.':'No country has 10 or more incidents in this selection.';
    more=`Uses every incident connected with a country, also those with no exact place. An incident in several countries counts in each.${o.out?` ${o.out} ${o.out>1?'countries':'country'} with fewer than 10 incidents ${o.out>1?'are':'is'} left blank.`:''} Population: Natural Earth, mostly 2019.`}
  ctl+=dotsBox;const op=$('key').querySelector('details')?.open??false,f=document.activeElement?.dataset;
  const at=$('key').contains(document.activeElement)&&f&&Object.keys(f)[0]&&`[data-${Object.keys(f)[0]}="${Object.values(f)[0]}"]`;
  $('key').innerHTML=`<div class="kh"><strong>${AK[k]}</strong><button class="ib" data-x="1">Turn off</button></div>${leg}<p class="kw">${say}</p>${narrow()?'':ctl}<details${op?' open':''}><summary>${narrow()?'Options and method':'How it is made'}</summary>${narrow()?ctl:''}<p>${more}</p></details>`;
  if(at)$('key').querySelector(at)?.focus({preventScroll:true});
}
const gis=()=>{if(!AN.k&&$('key').hidden)return;if(!anT)anT=setTimeout(analyse,30)};
const gisAt=(ll,c)=>{if(!GV||!AN.k)return'';if(AN.k==='rate')return GV.v[c]?`<small>${few(GV.v[c])} per million inhabitants</small>`:'<small>Too few incidents for a rate</small>';
  const j=GR.row(ll.lat),i=GR.col(ll.lng),v=j>=0&&j<GR.h?GV.V[j*GR.w+i]:0;if(AN.k==='odds')return v<0?'<small>Too few incidents nearby to compare</small>':`<small>Your selection is ${Math.round(v)}% of incidents around here</small>`;
  return v>0?`<small>${AN.own?Math.round(v)+'% of the country’s own peak':few(v)+' incidents per 10,000 km² here'}</small>`:''};
// The panel covers part of the map, so what was in sight is fitted beside it, and comes back when the layer is turned off
let home0=null;const spot=()=>[map.getZoom(),...map.getCenter().toArray()].map(v=>v.toFixed(2)).join();
const setAn=k=>{const was=AN.k,q=pad(),z=map.getZoom();let b=null,mid;if(!was&&k&&z>2&&$('draw').classList.contains('shut')){const x=(q.left+innerWidth-q.right)/2,y=(q.top+innerHeight-q.bottom)/2,at=(x,y)=>map.unproject([x,y]),w=at(q.left,y).lng,e=at(innerWidth-q.right,y).lng;mid=at(x,y);if(e>w)b=[w,at(x,innerHeight-q.bottom).lat,e,at(x,q.top).lat]}
  AN.k=k;holdMax=0;clearTimeout(anT);analyse();repaint();settle();
  if(b){home0={c:map.getCenter(),z};if(narrow()){const t=$('key').getBoundingClientRect().top;map.easeTo({center:mid,zoom:z-.5,offset:[0,(130+t)/2-innerHeight/2],duration:calm?0:900})}else fly(b,10);map.once('moveend',()=>{if(home0)home0.at=spot()})}
  else if(!k){if(home0?.at===spot())map.easeTo({center:home0.c,zoom:home0.z,duration:calm?0:900});home0=null}};
$('am').innerHTML=Object.entries(AK).map(([k,n])=>`<button data-k="${k}">${n}</button>`).join('')+'<button data-k="">None</button>';
const amenu=on=>{$('am').hidden=!on;$('at').setAttribute('aria-expanded',on)};
$('at').onclick=()=>amenu($('am').hidden);addEventListener('pointerdown',e=>{if(!$('an').contains(e.target))amenu(false)});
$('am').onclick=e=>{const b=e.target.closest('button');if(!b)return;amenu(false);$('at').focus({preventScroll:true});$('key').innerHTML='';if(narrow())shut();setAn(b.dataset.k)};
$('key').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.x){setAn('');$('at').focus()}else if(d.r){AN.R=+d.r;analyse()}else if(d.c){S.c=new Set([d.c]);apply()}else if(d.y){S.y0=+d.y;S.y1=MAXY;apply()}};
$('key').onchange=e=>{const o=e.target.dataset.o;if(!o)return;AN[o]=e.target.checked;analyse();repaint();settle()};

/* ---------- start ---------- */
const ICON={};for(const k in CAT)ICON[k]=new Path2D(CAT[k][1]);
const get=n=>fetch(n+'.json'+Q).then(r=>{if(!r.ok)throw new Error(n);return r.json()});
const feat=t=>topojson.feature(t,Object.values(t.objects)[0]);
async function start(saved){
  try{
    let done=0;const step=p=>p.then(v=>{$('lb').style.width=++done/9*100+'%';return v});
    const[m,inc,co,li,la,rg,lb,pop]=await Promise.all(['meta','incidents','countries','lines','lakes','regions','labels','pop'].map(n=>step(get(n))));
    META=m;LAND=feat(co);LAB=lb;D=inc;POP=pop;
    D.forEach((r,i)=>{r.ix=i;r.s=STR.findIndex(s=>s.codes.includes(r.a));byId.set(r.i,r);if(r.y>MAXY)MAXY=r.y;for(const p of r.p)if(p[2]===3)only[p[4]]=0});
    const cc={};D.forEach(r=>r.n.forEach(k=>cc[k]=(cc[k]||0)+1));KNOWN=new Set(Object.keys(cc));
    // countries: main landmass, and points where a label may sit
    for(const f of LAND.features){const c=f.properties.c;if(!cc[c]||!f.geometry||cFeat[c])continue;const r=rings(f).map(p=>p[0]).sort((a,b)=>area(b)-area(a))[0],b=c==='RU'?[28,43,135,72]:box(r),pts=[],n=11;
      const cx=c==='RU'?48:(b[0]+b[2])/2,cy=c==='RU'?57:(b[1]+b[3])/2;for(let i=1;i<n;i++)for(let j=1;j<n;j++){const x=b[0]+(b[2]-b[0])*i/n,y=b[1]+(b[3]-b[1])*j/n;if(inside(x,y,r))pts.push([x,y])}
      pts.sort((p,q)=>Math.hypot(p[0]-cx,p[1]-cy)-Math.hypot(q[0]-cx,q[1]-cy));if(!pts.length)pts.push([cx,cy]);cFeat[c]={c,box:b,pts,tot:cc[c],lx:0,ly:0}}
    const T=new Map;for(const r of[...D].sort((a,b)=>a.s-b.s))for(const p of r.p){const k=p[0]+','+p[1]+','+(p[2]===3?p[4]:p[2]?1:0);let w=T.get(k);if(!w)T.set(k,w={la:p[0],lo:p[1],n:p[3]||'',t:p[2],cc:p[2]===3?p[4]:null,d:[],m:merc(p[0],p[1],0)});const d={r,w,t:p[2],a:0,ox:0,oy:0};w.d.push(d);dots.push(d)}
    towns=[...T.values()];
    for(const w of towns)if(w.t===3){const v=towns.filter(v=>!v.t&&Math.hypot(v.la-w.la,v.lo-w.lo)<.12).sort((a,b)=>b.d.length-a.d.length)[0];if(v)v.with=[...v.d,...w.d]} // the capital's label clears both piles
names=new Set(towns.filter(w=>!w.t).map(w=>w.n));
    const none=['==',['get','c'],'-'],fc=f=>({type:'geojson',data:f,tolerance:.2});
    const img=(n,b)=>({type:'image',url:new URL(`relief-${n}.webp${Q}`,document.baseURI).href,coordinates:[[b[0],b[3]],[b[2],b[3]],[b[2],b[1]],[b[0],b[1]]]});
    map=new maplibregl.Map({container:'map',attributionControl:false,minZoom:.6,maxZoom:10.500,dragRotate:false,pitchWithRotate:false,renderWorldCopies:false,fadeDuration:0,bounds:[[HOME[0],HOME[1]],[HOME[2],HOME[3]]],fitBoundsOptions:{padding:pad()},
      style:{version:8,projection:{type:'globe'},sources:{c:{...fc(LAND),promoteId:'c'},a1:fc(feat(li)),lakes:fc(feat(la)),r:fc(feat(rg)),hw:img('world',[-180,-60,180,82]),he:img('europe',[-25,33,65,72])},
      layers:[{id:'bg',type:'background'},{id:'land',type:'fill',source:'c',paint:{'fill-antialias':false}},{id:'hill-world',type:'raster',source:'hw'},{id:'hill-europe',type:'raster',source:'he'},
        {id:'tint',type:'fill',source:'c',paint:{'fill-opacity':tint(),'fill-antialias':false}},{id:'lakes',type:'fill',source:'lakes'},
        {id:'a1',type:'line',source:'a1',minzoom:4.500,paint:{'line-width':.8,'line-opacity':['interpolate',['linear'],['zoom'],4.500,0,5.500,1]}},
        {id:'selC',type:'fill',source:'c',filter:none},{id:'selR',type:'fill',source:'r',filter:none},
        {id:'edge',type:'line',source:'c',paint:{'line-width':['interpolate',['linear'],['zoom'],1,.4,5,1,8,1.600]}},
        {id:'selL',type:'line',source:'c',filter:none,paint:{'line-width':2}},{id:'selL2',type:'line',source:'r',filter:none,paint:{'line-width':1.600}},{id:'hover',type:'line',source:'c',filter:none,paint:{'line-width':1.500}}]}});
    map.touchZoomRotate.disableRotation();map.keyboard.disableRotation?.();
    await new Promise((ok,no)=>{map.once('load',ok);setTimeout(()=>map.isStyleLoaded()?ok():0,8000)});step(Promise.resolve());
    paint();for(const l of['selC','selR']){map.setPaintProperty(l,'fill-pattern','hatch');map.setPaintProperty(l,'fill-opacity',.42)}map.setPaintProperty('selL2','line-color',P.tint);
    size();map.on('render',repaint);map.on('move',repaint);map.on('moveend',()=>{settle();repaint()});map.on('resize',()=>{size();settle();repaint()});map.on('mousemove',over);map.on('mouseout',()=>{$('tip').className='';hot=null;repaint()});map.on('click',click);
    places();$('up').textContent=`1991 to ${MAXY}, updated ${day(m.built)}`;
    const[t,gg,s,c,no]=m.tiers;$('tierp').textContent=`${num(t)} incidents have an exact town, ${num(gg)} a region, ${num(s)} a sea area and ${num(c)} only a country.${no?` ${num(no)} ${no>1?'have':'has'} no known country, so ${no>1?'they are':'it is'} in the list but not on the map.`:''}`;
    Object.keys(cc).filter(k=>m.countries[k]).sort((a,b)=>m.countries[a].localeCompare(m.countries[b])).forEach(k=>$('cty').add(new Option(`${m.countries[k]} (${cc[k]})`,k)));
    $('yrs').innerHTML=(narrow()?[1991,2000,2010,2020]:[1991,1995,2000,2005,2010,2015,2020,2025]).map(y=>`<span style="left:${Math.max(2.200,(y-1990.500)/N()*100)}%">${y}</span>`).join('');
    S.y1=MAXY;if(saved?.S){const v=saved.S;Object.assign(S,v,{s:new Set(v.s),c:new Set(v.c),p:new Set(v.p)});clampY();$('q').value=S.q;$('cty').value=S.cc;map.jumpTo({center:saved.c,zoom:saved.z})}
    stop();apply();document.fonts?.ready.then(settle);settle();$('load').className='gone';fromHash();window.mapReady=true;document.dispatchEvent(new CustomEvent('mapready',{detail:map}));
  }catch(e){console.error(e);$('load').className='';$('lt').textContent=window.WebGLRenderingContext?'The map could not be loaded. Reload the page to try again.':'This browser has 3D graphics turned off, which the map needs.'}
}
{const a=apply;apply=function(p){a(p);if(map){settle();gis()}}}
const hotR=window.claude?.hot;
hotR?.snapshot?.(()=>map&&({S:{...S,s:[...S.s],c:[...S.c],p:[...S.p]},c:map.getCenter().toArray(),z:map.getZoom()}));
hotR?.ready?hotR.ready(start):start(hotR?.data);
}
