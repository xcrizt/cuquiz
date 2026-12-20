/* cuquiz · Puntos de participación y premios. Se carga solo al entrar.
   Los puntos viven en cada clase (c.pts por estudiante, c.prizes, c.redeems) y van en la copia de seguridad.
   No tocan notas, progreso ni informes. */
(()=>{
'use strict';
const A=window.CQ;if(!A)return;
const TX={
es:{sub:'Aparte de las notas',give:'⭐ Dar puntos',redeem:'🎁 Canjear',giveH:'Cada tarjeta que la cámara lee suma +1. Para dar otro punto, la tarjeta debe salir de la cámara unos segundos.',redeemH:'El estudiante gira su tarjeta a la letra del premio que quiere. Tú confirmas el canje.',cam:'Iniciar cámara',stop:'Detener',students:'Estudiantes',rank:'Ranking',prizes:'Premios',prizesH:'Escribe tus 4 premios y su precio en puntos.',pts:'pts',hist:'Historial de canjes',none:'Todavía no hay canjes.',refund:'Devolver',plus:'+1 para {0}',ask:'¿Canjear premio?',askT:'{0} canjea «{1}» por {2} puntos. Le quedarán {3}.',ok:'Canjear',short:'A {0} le faltan {1} puntos para «{2}».',done:'¡{0} canjeó «{1}»!',refQ:'¿Devolver los puntos?',refT:'Se devolverán {0} puntos a {1} y se quitará este canje.',reset:'Reiniciar puntos',resetQ:'¿Reiniciar todos los puntos?',resetT:'Todos los estudiantes de esta clase quedarán con 0 puntos. El historial se conserva.',total:'{0} puntos repartidos',noSt:'La clase no tiene estudiantes.',rankT:'Puntos de participación',close:'Cerrar',
 d:['Sticker','Elegir la canción de la clase','5 minutos extra de recreo','Ayudante del día']},
en:{sub:'Separate from grades',give:'⭐ Give points',redeem:'🎁 Redeem',giveH:'Each card the camera reads adds +1. To give another point, the card must leave the camera for a few seconds.',redeemH:'The student turns their card to the letter of the prize they want. You confirm the redemption.',cam:'Start camera',stop:'Stop',students:'Students',rank:'Ranking',prizes:'Prizes',prizesH:'Write your 4 prizes and their price in points.',pts:'pts',hist:'Redemption history',none:'No redemptions yet.',refund:'Refund',plus:'+1 for {0}',ask:'Redeem prize?',askT:'{0} redeems “{1}” for {2} points. {3} will remain.',ok:'Redeem',short:'{0} needs {1} more points for “{2}”.',done:'{0} redeemed “{1}”!',refQ:'Refund the points?',refT:'{0} points will go back to {1} and this redemption will be removed.',reset:'Reset points',resetQ:'Reset all points?',resetT:'Every student in this class will have 0 points. The history is kept.',total:'{0} points given',noSt:'The class has no students.',rankT:'Participation points',close:'Close',
 d:['Sticker','Choose the class song','5 extra minutes of recess','Helper of the day']},
pt:{sub:'Separado das notas',give:'⭐ Dar pontos',redeem:'🎁 Trocar',giveH:'Cada cartão que a câmera lê soma +1. Para dar outro ponto, o cartão precisa sair da câmera por alguns segundos.',redeemH:'O aluno gira o cartão para a letra do prêmio que quer. Você confirma a troca.',cam:'Iniciar câmera',stop:'Parar',students:'Alunos',rank:'Ranking',prizes:'Prêmios',prizesH:'Escreva seus 4 prêmios e o preço em pontos.',pts:'pts',hist:'Histórico de trocas',none:'Ainda não há trocas.',refund:'Devolver',plus:'+1 para {0}',ask:'Trocar prêmio?',askT:'{0} troca “{1}” por {2} pontos. Restarão {3}.',ok:'Trocar',short:'Faltam {1} pontos para {0} trocar “{2}”.',done:'{0} trocou “{1}”!',refQ:'Devolver os pontos?',refT:'{0} pontos voltarão para {1} e esta troca será removida.',reset:'Zerar pontos',resetQ:'Zerar todos os pontos?',resetT:'Todos os alunos desta turma ficarão com 0 pontos. O histórico é mantido.',total:'{0} pontos distribuídos',noSt:'A turma não tem alunos.',rankT:'Pontos de participação',close:'Fechar',
 d:['Adesivo','Escolher a música da turma','5 minutos extras de recreio','Ajudante do dia']}};
const T=(k,...a)=>{let s=(TX[A.LANG]||TX.es)[k]??TX.es[k];if(typeof s!=='string')return s;a.forEach((v,i)=>{s=s.split('{'+i+'}').join(v)});return s};
const esc=A.safe,$=id=>document.getElementById(id),L=['A','B','C','D'],COST=[5,10,15,20];
const CSS=`.pt-seg{display:grid;grid-template-columns:1fr 1fr;gap:8px;background:#eef2f7;padding:5px;border-radius:999px;margin:4px 0 14px}
.pt-seg button{min-height:46px;border:0;border-radius:999px;background:transparent;font-weight:800;font-size:15px;color:#64748b}
.pt-seg button.on{background:#fff;color:var(--ink);box-shadow:0 2px 8px #0f2a6b1a}
.pt-help{margin:10px 0 0;text-align:center;font-size:13px;color:var(--muted)}
.pt-cam{position:relative;aspect-ratio:4/3;max-height:52vh;margin:0 auto;border-radius:20px;overflow:hidden;background:#0b1730;display:grid;place-items:center}
.pt-cam video,.pt-cam canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.pt-cam canvas{z-index:1}
.pt-cam:not(.live){display:none}.pt-cam .ph{display:none}
.pt-cam .cs{position:absolute;z-index:2;right:10px;bottom:10px;display:flex;gap:8px}
.pt-ctl{display:flex;justify-content:center;gap:10px;margin-top:12px}
.pt-pz{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:12px}
.pt-pz div{border-radius:14px;padding:8px 6px;text-align:center;color:#fff;font-weight:800;font-size:12.5px;line-height:1.2;min-width:0}
.pt-pz b{display:block;font-size:20px}.pt-pz span{display:block;overflow-wrap:anywhere}.pt-pz small{display:block;opacity:.9;margin-top:3px}
.pt-row{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)}.pt-row:last-child{border-bottom:0}
.pt-row .n{flex:1;min-width:0;font-weight:700;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pt-row .n small{color:var(--muted);font-weight:600;margin-right:6px}
.pt-row .v{min-width:58px;text-align:center;font-weight:900;font-size:18px;color:#b45309}.pt-row .v.flash{animation:ptf .5s}
@keyframes ptf{40%{transform:scale(1.5);color:#16a34a}}
.pt-b{width:40px;height:40px;border-radius:12px;border:0;background:var(--soft);color:var(--blue);font-size:22px;font-weight:800;line-height:1;display:grid;place-items:center}
.pt-b.m{background:#f1f5f9;color:#64748b}
.pt-ed{display:grid;grid-template-columns:40px minmax(0,1fr) 84px;gap:8px;align-items:center;margin-top:10px}
.pt-ed b{width:40px;height:40px;border-radius:12px;color:#fff;display:grid;place-items:center;font-size:18px}
.pt-ed .field{min-height:44px}.pt-ed .cost{position:relative}.pt-ed .cost input{padding-right:34px;text-align:right}.pt-ed .cost span{position:absolute;right:10px;top:50%;transform:translateY(-50%);font-size:12px;color:var(--muted);font-weight:700}
.pt-h{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid var(--line);font-size:14px}.pt-h:last-child{border-bottom:0}.pt-h .grow small{display:block;color:var(--muted)}
.pt-rk{position:fixed;inset:0;z-index:9500;display:flex;flex-direction:column;padding:4vh 5vw;color:#fff;background:radial-gradient(circle at 80% 0,#f59e0b55,transparent 50%),linear-gradient(160deg,#1e1b4b,#312e81 60%,#4c1d95);overflow:auto}
.pt-rk h1{margin:0 0 2vh;font-size:clamp(24px,4.4vw,56px);font-weight:900;text-align:center}.pt-rk h1 small{display:block;font-size:.42em;opacity:.8;font-weight:700}
.pt-rk ol{list-style:none;margin:0 auto;padding:0;width:100%;max-width:1100px;display:grid;gap:1.2vh}
.pt-rk li{display:flex;align-items:center;gap:2vw;background:#ffffff14;border-radius:16px;padding:1.2vh 2vw;font-size:clamp(16px,2.4vw,32px);font-weight:800}
.pt-rk li i{font-style:normal;width:2.2em;text-align:center}.pt-rk li .bar{flex:1;height:.55em;border-radius:99px;background:#ffffff1f;overflow:hidden}.pt-rk li .bar span{display:block;height:100%;background:linear-gradient(90deg,#facc15,#f97316);border-radius:99px}
.pt-rk li .nm{width:34%;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pt-rk li b{min-width:3em;text-align:right;color:#fde047}
.pt-rk .pz{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1.4vw;max-width:1100px;width:100%;margin:3vh auto 0}
.pt-rk .pz div{border-radius:16px;padding:1.4vh 1vw;text-align:center;font-weight:800;font-size:clamp(12px,1.6vw,22px)}.pt-rk .pz b{display:block;font-size:1.8em}
.pt-rk .x{position:fixed;top:14px;right:14px;width:46px;height:46px;border-radius:50%;border:0;background:#ffffff26;color:#fff;font-size:20px}`;
const COL={A:'#e8445a',B:'#2f74e0',C:'#f2a516',D:'#2fa84f'};
let cid=null,mode='give',camOn=false,track=new Map(),runs=0,paused=false;
const cls=()=>A.getClass(cid);
/* Premios: lo que el docente no escribió queda vacío (t:'', cost:0) y se muestra la sugerencia del idioma actual.
   Una sola vez por clase: los premios sugeridos que antes se guardaban como texto vuelven a ser sugerencias. */
const DEF=i=>['es','en','pt'].map(l=>TX[l].d[i]);
function prep(c){c.pts??={};c.redeems??=[];if(!Array.isArray(c.prizes)||c.prizes.length!==4){c.prizes=L.map(()=>({t:'',cost:0}));c.pzv=2}
 if(c.pzv!==2){c.prizes.forEach((p,i)=>{if(DEF(i).includes(p.t)){p.t='';if(+p.cost===COST[i])p.cost=0}});c.pzv=2}return c}
const PZ=(c,i)=>{const p=c.prizes[i]||{};return{t:p.t||T('d')[i],cost:+p.cost||COST[i]}};
const ptsOf=(c,st)=>Math.max(0,+(c.pts[st.sid]||0));
function add(c,st,n){c.pts[st.sid]=Math.max(0,ptsOf(c,st)+n);A.save();const v=document.querySelector(`[data-v="${st.sid}"]`);if(v){v.textContent=c.pts[st.sid];v.classList.remove('flash');void v.offsetWidth;if(n>0)v.classList.add('flash')}drawTotal(c)}
function drawTotal(c){const el=$('ptTot');if(el)el.textContent=T('total',c.students.reduce((x,s)=>x+ptsOf(c,s),0))}
function render(fromRoute){
 css();
 if(fromRoute&&A.params?.[0]&&A.getClass(A.params[0]))cid=A.params[0];
 if(!A.getClass(cid))cid=A.todayClass()?.id;const c=cls();
 if(!c){A.$('app').innerHTML=`${A.topbar('Puntos y premios','#/')}${A.classSel(null)}`;return}
 prep(c);const sts=c.students.slice().sort((a,b)=>a.card-b.card);
 A.$('app').innerHTML=`${A.topbar('Puntos y premios','#/',T('sub'))}
 ${A.classSel(cid,'','Clase')}
 <div translate="no" style="margin-top:16px">
 <div class="pt-seg"><button class="${mode==='give'?'on':''}" data-m="give">${esc(T('give'))}</button><button class="${mode==='redeem'?'on':''}" data-m="redeem">${esc(T('redeem'))}</button></div>
 <div class="pt-cam" id="cam"><video id="video" playsinline autoplay muted></video><canvas id="overlay"></canvas><div class="ph">📷</div></div>
 <div class="pt-ctl"><button class="btn ${camOn?'outline':''}" id="ptCam">${A.ic(camOn?'stop':'camera')} ${esc(camOn?T('stop'):T('cam'))}</button></div>
 <p class="pt-help" id="scanStatus">${esc(mode==='give'?T('giveH'):T('redeemH'))}</p>
 ${mode==='redeem'?`<div class="pt-pz">${L.map((_,i)=>PZ(c,i)).map((p,i)=>`<div style="background:${COL[L[i]]}"><b>${L[i]}</b><span>${esc(p.t)}</span><small>${p.cost} ${esc(T('pts'))}</small></div>`).join('')}</div>`:''}
 <div class="card" style="margin-top:16px"><div class="card-h"><div class="ibox" style="background:#fef3c7;color:#b45309">${A.ic('star')}</div><h3 class="grow">${esc(T('students'))}<div class="muted small" id="ptTot" style="font-weight:600"></div></h3><button class="btn light sm" id="ptRank">${A.ic('trophy')} ${esc(T('rank'))}</button></div>
  ${sts.length?sts.map(st=>`<div class="pt-row"><span class="n"><small>#${st.card+1}</small>${esc(st.name)}</span><button class="pt-b m" data-a="${st.sid}" data-n="-1" aria-label="−1">−</button><span class="v" data-v="${st.sid}">${ptsOf(c,st)}</span><button class="pt-b" data-a="${st.sid}" data-n="1" aria-label="+1">+</button></div>`).join(''):`<p class="muted">${esc(T('noSt'))}</p>`}</div>
 <details class="tune" style="margin-top:14px"><summary>🎁 ${esc(T('prizes'))}</summary><div style="padding:0 16px 16px"><p class="muted small" style="margin:0">${esc(T('prizesH'))}</p>
  ${c.prizes.map((p,i)=>`<div class="pt-ed"><b style="background:${COL[L[i]]}">${L[i]}</b><input class="field" data-pt="${i}" maxlength="60" value="${esc(p.t)}" placeholder="${esc(T('d')[i])}" aria-label="${esc(T('prizes'))} ${L[i]}"><label class="cost"><input class="field" type="number" min="1" max="999" inputmode="numeric" data-pc="${i}" value="${+p.cost||''}" placeholder="${COST[i]}" aria-label="${L[i]} ${esc(T('pts'))}"><span>${esc(T('pts'))}</span></label></div>`).join('')}
  <button class="btn danger-ghost sm" id="ptReset" style="margin-top:14px">${A.ic('refresh')} ${esc(T('reset'))}</button></div></details>
 <details class="tune" style="margin-top:12px"><summary>🕘 ${esc(T('hist'))}</summary><div style="padding:0 16px 12px">${c.redeems.length?c.redeems.slice(0,30).map((r,i)=>`<div class="pt-h"><b style="color:${COL[L[r.k]]};width:18px">${L[r.k]}</b><div class="grow">${esc(r.n)} · ${esc(r.t)}<small>${esc(A.fdate(r.at))} · −${r.cost} ${esc(T('pts'))}</small></div><button class="btn light sm" data-rf="${i}">${esc(T('refund'))}</button></div>`).join(''):`<p class="muted small">${esc(T('none'))}</p>`}</div></details>
 </div>`;
 drawTotal(c);
 A.wireClassSel(cid,id=>{cid=id;stopCam();render()});
 document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{if(mode===b.dataset.m)return;mode=b.dataset.m;track.clear();const on=camOn;stopCam();render();if(on)startCam()});
 document.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const st=c.students.find(s=>s.sid===b.dataset.a);if(st)add(c,st,+b.dataset.n)});
 document.querySelectorAll('[data-pt]').forEach(i=>i.onchange=()=>{c.prizes[+i.dataset.pt].t=i.value.trim();A.save()});
 document.querySelectorAll('[data-pc]').forEach(i=>i.onchange=()=>{const v=i.value.trim()===''?0:Math.max(1,Math.min(999,Math.round(+i.value)||1));i.value=v||'';c.prizes[+i.dataset.pc].cost=v;A.save()});
 document.querySelectorAll('[data-rf]').forEach(b=>b.onclick=async()=>{const r=c.redeems[+b.dataset.rf];if(!r||!await A.ask(T('refQ'),T('refT',r.cost,r.n),T('refund')))return;c.pts[r.sid]=(+c.pts[r.sid]||0)+r.cost;c.redeems.splice(+b.dataset.rf,1);A.save();render()});
 $('ptReset').onclick=async()=>{if(!await A.ask(T('resetQ'),T('resetT'),T('reset'),true))return;c.pts={};A.save();render()};
 $('ptCam').onclick=()=>{camOn?stopCam():startCam();};
 $('ptRank').onclick=()=>ranking(c);
 A.cleanup=()=>{stopCam();$('ptRk')?.remove()};
}
function startCam(){if(!cls()?.students.length){A.toast(T('noSt'));return}camOn=true;track.clear();A.startCamera();const b=$('ptCam');if(b)b.innerHTML=`${A.ic('stop')} ${esc(T('stop'))}`,b.classList.add('outline')}
function stopCam(){camOn=false;paused=false;A.stopCamera();const b=$('ptCam');if(b)b.innerHTML=`${A.ic('camera')} ${esc(T('cam'))}`,b.classList.remove('outline')}
function scan(id,w,h,ctx){
 ctx.clearRect(0,0,w,h);const c=cls();if(!c||paused)return;let ms=[];try{ms=A.detect(id)}catch(e){return}
 const now=performance.now(),run=++runs,byCard=new Map(c.students.map(s=>[s.card,s])),need=mode==='give'?2:3;ctx.lineWidth=Math.max(4,w/160);ctx.font=`bold ${Math.max(16,Math.round(w/30))}px system-ui`;
 for(const m of ms){const st=byCard.get(m.id);if(!st)continue;const a=A.answerFromCorners(m.corners);let t=track.get(m.id);
  if(!t||now-t.seen>3000)t={k:0,a:null,lock:false};t.k=t.a===(mode==='give'?'x':a)?t.k+1:1;t.a=mode==='give'?'x':a;t.seen=now;track.set(m.id,t);
  if(!t.lock&&t.k>=need){t.lock=true;if(mode==='give'){add(c,st,1);A.play('tick');A.buzz(35)}else ask(c,st,L.indexOf(a))}
  ctx.strokeStyle=t.lock?'#4ade80':'#facc15';ctx.beginPath();m.corners.forEach((p,j)=>j?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.stroke();
  if(t.lock&&mode==='give'){const x=Math.min(...m.corners.map(p=>p.x)),y=Math.min(...m.corners.map(p=>p.y));ctx.fillStyle='#4ade80';ctx.fillText('+1',x,Math.max(20,y-8))}}
}
async function ask(c,st,k){
 if(!c.prizes[k])return;const p=PZ(c,k),have=ptsOf(c,st);
 if(have<p.cost){A.toast(T('short',st.name,p.cost-have,p.t));return}
 paused=true;const ok=await A.ask(T('ask'),T('askT',st.name,p.t,p.cost,have-p.cost),T('ok'));paused=false;
 if(!ok)return;c.pts[st.sid]=have-p.cost;c.redeems.unshift({sid:st.sid,n:st.name,k,t:p.t,cost:p.cost,at:Date.now()});c.redeems.length=Math.min(c.redeems.length,100);A.save();A.play('fanfare');A.buzz([60,80,60]);
 A.toast(T('done',st.name,p.t));const on=camOn;render();if(on){camOn=false;startCam()}}
function rankData(c){return{t:c.name,rows:c.students.map(s=>[s.name,ptsOf(c,s)]).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,10),pz:L.map((_,i)=>{const p=PZ(c,i);return[p.t,p.cost]})}}
function rankHTML(d,remote){const mx=Math.max(1,...d.rows.map(r=>r[1]));
 return `${remote?'':`<button class="x" aria-label="${esc(T('close'))}">✕</button>`}<h1>⭐ ${esc(T('rankT'))}<small>${esc(d.t)}</small></h1><ol>${d.rows.map(([n,v],i)=>`<li><i>${['🥇','🥈','🥉'][i]||i+1}</i><span class="nm">${esc(n)}</span><span class="bar"><span style="width:${100*v/mx}%"></span></span><b>${v}</b></li>`).join('')}</ol>
 <div class="pz">${d.pz.map(([t,cost],i)=>`<div style="background:${COL[L[i]]}"><b>${L[i]}</b>${esc(t||'—')}<br>${cost} ${esc(T('pts'))}</div>`).join('')}</div>`}
function css(){if(!$('ptCSS')){const s=document.createElement('style');s.id='ptCSS';s.textContent=CSS;document.head.appendChild(s)}}
function ranking(c){
 const el=document.createElement('div');el.className='pt-rk';el.id='ptRk';el.setAttribute('translate','no');
 el.innerHTML=rankHTML(rankData(c));
 document.body.appendChild(el);A.enterFullscreen();el.querySelector('.x').onclick=()=>{A.leaveFullscreen();el.remove()}}
// Pantalla remota: mientras estás en Puntos, la otra pantalla muestra el ranking en vivo
const payload=()=>{const c=A.screen==='puntos'&&cls();return c?rankData(prep(c)):null};
const remoteHTML=d=>{css();return `<div class="pt-rk" translate="no" style="position:absolute">${rankHTML(d,true)}</div>`};
window.CQPts={render:()=>render(true),scan,payload,remoteHTML};
})();
