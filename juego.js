/* cuquiz · Modo Juego «Jefe final». Se carga solo al entrar al modo.
   No guarda notas, progreso ni informes: todo vive en memoria mientras dura la partida.
   Lo único que recuerda (aparte, en «cuquiz_game») es el nivel del jefe de cada clase y las opciones elegidas. */
(()=>{
'use strict';
const A=window.CQ;if(!A)return;

/* ---------- Textos ---------- */
const TX={
es:{heroT:'Jefe final',heroP:'Toda la clase contra un jefe final. Cada respuesta correcta es un golpe.',lvl:'Nivel {0}',quiz:'2. Elige el cuestionario',noQuiz:'Necesitas un cuestionario con preguntas de opción múltiple o verdadero/falso.',mkQuiz:'Crear un cuestionario',nq:'{0} preguntas',nq1:'1 pregunta',opts:'3. Opciones',time:'Tiempo por pregunta',none:'Sin límite',bomb:'Pregunta bomba 💣',bombD:'Una pregunta sorpresa vale el doble y tiene 20 segundos.',rand:'Orden aleatorio',randD:'Las preguntas salen mezcladas.',proj:'Proyectar',openWin:'Abrir ventana del proyector',winHelp:'Muévela al proyector y pulsa F11. El juego se ve ahí en vivo.',start:'¡Comenzar misión!',needSt:'La clase necesita estudiantes con tarjeta.',safe:'🔒 Nada de esta partida se guarda en notas, progreso ni informes para padres.',
mission:'MISIÓN',heroes:'{0} héroes',qs:'{0} preguntas',life:'Vida {0}',go:'¡A la batalla!',wait:'Esperando al docente…',q:'Pregunta {0} / {1}',ready:'{0} de {1} listos',raise:'¡Levanten sus tarjetas!',atk:'¡Atacar!',next:'Siguiente',exit:'Salir',cam:'Cámara',manual:'Manual',screen:'Proyector',
exitQ:'¿Salir del juego?',exitT:'La partida termina aquí. No se guarda nada.',bombT:'¡PREGUNTA BOMBA!',bombS:'Daño ×2 · 20 segundos',rage:'¡EL JEFE ESTÁ FURIOSO!',rageS:'Le queda menos de la mitad de vida',ctr:'¡CONTRAATAQUE!',ctrS:'Menos de la mitad acertó: pierden un corazón',crit:'¡CRÍTICO!',combo:'COMBO',
hits:'{0} de {1} acertaron',hits1:'1 de {0} acertó',dmg:'−{0} de vida',noHit:'¡Nadie acertó! El jefe se ríe…',fire:'En racha',boss:'3. Elige al jefe',rnd:'Al azar',rndN:'Jefe sorpresa',won:'Vencidos por esta clase: {0} de 5',beaten:'Vencido',opts4:'4. Opciones',projO:'Proyectar (opcional)',music:'Música',dmgL:'daño al jefe',top:'Héroes con más daño',feed:'¡Ataque de la clase!',ans:'Respuesta correcta',
win:'¡CLASE VICTORIOSA!',winS:'Derrotaron a {0}. ¡Trabajo en equipo!',lose:'¡EL JEFE ESCAPÓ!',loseS:'Le quitaron el {0} % de la vida. ¡Revancha la próxima clase!',loseH:'Se quedaron sin corazones. ¡Revancha la próxima clase!',
mvp:'MVP · más daño',best:'Mejor racha',total:'Daño total',acc:'Aciertos',again:'Jugar otra vez',nextBoss:'Próximo reto: {0} · Nivel {1}',same:'El mismo jefe los espera para la revancha',
manT:'Ingreso manual',manP:'Para una tarjeta que la cámara no reconoce.',taken:'Ese estudiante ya respondió.',allIn:'¡Todos respondieron!',noCam:'Sin cámara: usa el ingreso manual.',
b0:'Comepuntos',s0:'Se está tragando los puntos de todas las tareas. ¡Si no lo detienen, la clase se quedará en cero!',
b1:'Explosivo',s1:'Hace estallar las ideas antes de que alguien las piense. ¡Respondan rápido y bien antes de que explote!',
b2:'Mongo',s2:'Llegó del espacio para llevarse todas las respuestas a su nave. ¡Cada acierto le rompe el visor!',
b3:'Kumi',s3:'Parece tierna, pero hace travesuras: esconde los cuadernos y cambia las respuestas. ¡Atrápenla!',
b4:'Zeus',s4:'El rey del Olimpo quiere ver si son dignos. ¡Esquiven sus rayos con respuestas correctas!'},
en:{heroT:'Final boss',heroP:'The whole class against a final boss. Every correct answer is a hit.',lvl:'Level {0}',quiz:'2. Choose the quiz',noQuiz:'You need a quiz with multiple-choice or true/false questions.',mkQuiz:'Create a quiz',nq:'{0} questions',nq1:'1 question',opts:'3. Options',time:'Time per question',none:'No limit',bomb:'Bomb question 💣',bombD:'A surprise question deals double damage and has 20 seconds.',rand:'Random order',randD:'Questions come up shuffled.',proj:'Project',openWin:'Open projector window',winHelp:'Move it to the projector and press F11. The game shows there live.',start:'Start mission!',needSt:'The class needs students with cards.',safe:'🔒 Nothing from this game is saved to grades, progress or parent reports.',
mission:'MISSION',heroes:'{0} heroes',qs:'{0} questions',life:'Health {0}',go:'To battle!',wait:'Waiting for the teacher…',q:'Question {0} / {1}',ready:'{0} of {1} ready',raise:'Raise your cards!',atk:'Attack!',next:'Next',exit:'Exit',cam:'Camera',manual:'Manual',screen:'Projector',
exitQ:'Exit the game?',exitT:'The game ends here. Nothing is saved.',bombT:'BOMB QUESTION!',bombS:'Damage ×2 · 20 seconds',rage:'THE BOSS IS FURIOUS!',rageS:'Less than half of its health left',ctr:'COUNTERATTACK!',ctrS:'Less than half got it right: you lose a heart',crit:'CRITICAL!',combo:'COMBO',
hits:'{0} of {1} got it right',hits1:'1 of {0} got it right',dmg:'−{0} health',noHit:'Nobody got it! The boss laughs…',fire:'On fire',boss:'3. Choose the boss',rnd:'Random',rndN:'Mystery boss',won:'Beaten by this class: {0} of 5',beaten:'Beaten',opts4:'4. Options',projO:'Project (optional)',music:'Music',dmgL:'damage to the boss',top:'Top damage heroes',feed:'Class attack!',ans:'Correct answer',
win:'CLASS VICTORIOUS!',winS:'You defeated {0}. Great teamwork!',lose:'THE BOSS ESCAPED!',loseS:'You took {0} % of its health. Rematch next class!',loseH:'You ran out of hearts. Rematch next class!',
mvp:'MVP · most damage',best:'Best streak',total:'Total damage',acc:'Correct',again:'Play again',nextBoss:'Next challenge: {0} · Level {1}',same:'The same boss awaits your rematch',
manT:'Manual entry',manP:'For a card the camera doesn\'t recognize.',taken:'That student already answered.',allIn:'Everyone answered!',noCam:'No camera: use manual entry.',
b0:'Dot Muncher',s0:'It is gobbling up the points from every assignment. If you don\'t stop it, the class will be left with zero!',
b1:'Kaboom',s1:'It blows up ideas before anyone can think them. Answer fast and right before it explodes!',
b2:'Mongo',s2:'It came from space to take every answer back to its ship. Each correct answer cracks its visor!',
b3:'Kumi',s3:'She looks cute, but she is a prankster: she hides notebooks and swaps answers. Catch her!',
b4:'Zeus',s4:'The king of Olympus wants to see if you are worthy. Dodge his lightning with correct answers!'},
pt:{heroT:'Chefão final',heroP:'A turma toda contra o chefão final. Cada resposta certa é um golpe.',lvl:'Nível {0}',quiz:'2. Escolha o questionário',noQuiz:'Você precisa de um questionário com perguntas de múltipla escolha ou verdadeiro/falso.',mkQuiz:'Criar um questionário',nq:'{0} perguntas',nq1:'1 pergunta',opts:'3. Opções',time:'Tempo por pergunta',none:'Sem limite',bomb:'Pergunta bomba 💣',bombD:'Uma pergunta surpresa vale o dobro e tem 20 segundos.',rand:'Ordem aleatória',randD:'As perguntas saem embaralhadas.',proj:'Projetar',openWin:'Abrir janela do projetor',winHelp:'Leve-a ao projetor e pressione F11. O jogo aparece lá ao vivo.',start:'Começar missão!',needSt:'A turma precisa de alunos com cartão.',safe:'🔒 Nada desta partida é salvo em notas, progresso ou relatórios para os pais.',
mission:'MISSÃO',heroes:'{0} heróis',qs:'{0} perguntas',life:'Vida {0}',go:'À batalha!',wait:'Aguardando o professor…',q:'Pergunta {0} / {1}',ready:'{0} de {1} prontos',raise:'Levantem seus cartões!',atk:'Atacar!',next:'Próxima',exit:'Sair',cam:'Câmera',manual:'Manual',screen:'Projetor',
exitQ:'Sair do jogo?',exitT:'A partida termina aqui. Nada é salvo.',bombT:'PERGUNTA BOMBA!',bombS:'Dano ×2 · 20 segundos',rage:'O CHEFÃO ESTÁ FURIOSO!',rageS:'Resta menos da metade da vida',ctr:'CONTRA-ATAQUE!',ctrS:'Menos da metade acertou: vocês perdem um coração',crit:'CRÍTICO!',combo:'COMBO',
hits:'{0} de {1} acertaram',hits1:'1 de {0} acertou',dmg:'−{0} de vida',noHit:'Ninguém acertou! O chefão ri…',fire:'Em chamas',boss:'3. Escolha o chefão',rnd:'Aleatório',rndN:'Chefão surpresa',won:'Vencidos por esta turma: {0} de 5',beaten:'Vencido',opts4:'4. Opções',projO:'Projetar (opcional)',music:'Música',dmgL:'dano ao chefão',top:'Heróis com mais dano',feed:'Ataque da turma!',ans:'Resposta correta',
win:'TURMA VITORIOSA!',winS:'Vocês derrotaram {0}. Que trabalho em equipe!',lose:'O CHEFÃO ESCAPOU!',loseS:'Vocês tiraram {0} % da vida dele. Revanche na próxima aula!',loseH:'Vocês ficaram sem corações. Revanche na próxima aula!',
mvp:'MVP · mais dano',best:'Melhor sequência',total:'Dano total',acc:'Acertos',again:'Jogar de novo',nextBoss:'Próximo desafio: {0} · Nível {1}',same:'O mesmo chefão espera a revanche',
manT:'Entrada manual',manP:'Para um cartão que a câmera não reconhece.',taken:'Esse aluno já respondeu.',allIn:'Todos responderam!',noCam:'Sem câmera: use a entrada manual.',
b0:'Come-Pontos',s0:'Está engolindo os pontos de todas as tarefas. Se não o pararem, a turma vai ficar com zero!',
b1:'Explosivo',s1:'Explode as ideias antes que alguém pense nelas. Respondam rápido e certo antes que ele exploda!',
b2:'Mongo',s2:'Veio do espaço para levar todas as respostas para sua nave. Cada acerto racha o seu visor!',
b3:'Kumi',s3:'Parece fofa, mas é travessa: esconde os cadernos e troca as respostas. Peguem ela!',
b4:'Zeus',s4:'O rei do Olimpo quer ver se vocês são dignos. Desviem dos raios com respostas certas!'}};
const T=(k,...a)=>{let s=(TX[A.LANG]||TX.es)[k]??TX.es[k]??k;a.forEach((v,i)=>{s=s.split('{'+i+'}').join(v)});return s};
const esc=A.safe,$=id=>document.getElementById(id),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const fmtN=n=>Number(n).toLocaleString(({es:'es-EC',en:'en-US',pt:'pt-BR'})[A.LANG]||'es-EC');

/* ---------- Memoria aparte (no toca los datos de la app) ---------- */
const LSK='cuquiz_game';
const ls=()=>{try{return JSON.parse(localStorage.getItem(LSK)||'{}')||{}}catch(e){return{}}};
const lsSet=f=>{try{const d=ls();f(d);localStorage.setItem(LSK,JSON.stringify(d))}catch(e){}};
const lvOf=cid=>Math.max(1,+(ls().lv||{})[cid]||1);
const wonOf=cid=>(ls().won||{})[cid]||{};
const nextBoss=(cid,from=-1)=>{const w=wonOf(cid);for(let k=1;k<=5;k++){const i=(from+k+5)%5;if(!w[i])return i}return (from+1+5)%5};
const bossSel=cid=>{const v=(ls().boss||{})[cid];return v==='r'||(v>=0&&v<5)?v:nextBoss(cid)};

/* ---------- Jefes dibujados con código (imagen fija; normal, furioso y KO) ---------- */
let svgN=0;
const bGrad=(g,c)=>`<defs><radialGradient id="${g}" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="${c[0]}"/><stop offset=".5" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient></defs>`;
const bBrow=(x,y,r,c='#1e1b4b',w=6)=>`<path d="${x<100?`M${x-r-2} ${y-r-12}L${x+r+2} ${y-r+1}`:`M${x+r+2} ${y-r-12}L${x-r-2} ${y-r+1}`}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
const bX=(x,y,r,c='#1e1b4b')=>{const k=r*.55;return `<path d="M${x-k} ${y-k}L${x+k} ${y+k}M${x+k} ${y-k}L${x-k} ${y+k}" stroke="${c}" stroke-width="${Math.max(4,r*.28)}" stroke-linecap="round"/>`};
function bEyes(E,col,rage,ko){let s='';E.forEach(([x,y,r])=>{s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#0005" stroke-width="2"/>`;
 if(ko){s+=bX(x,y,r);return}
 s+=`<circle cx="${x}" cy="${y+2}" r="${r*.56}" fill="${rage?'#ef4444':col}"/><circle cx="${x}" cy="${y+2}" r="${r*.28}" fill="#111"/><circle cx="${x-r*.22}" cy="${y-r*.12}" r="${r*.15}" fill="#fff"/>`;if(rage)s+=bBrow(x,y,r)});return s}
const bKoMouth=y=>`<path d="M78 ${y}q5.5-6 11 0t11 0 11 0 11 0" stroke="#3b0764" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M104 ${y+2}q3 14 9 12q5-2 1-12" fill="#f472b6" stroke="#be185d" stroke-width="2"/>`;
const bBolt=(x,y,k)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M14 0 0 30h12L4 58 30 20H17L26 0Z" fill="#facc15" stroke="#a16207" stroke-width="2.5" stroke-linejoin="round"/>`;
const BOSSES=[
 // Comepuntos: bola glotona con bocota que se come los puntos
 (ko,rage,g)=>{let s=bGrad(g,['#fed7aa','#fb923c','#c2410c'])+`<circle cx="100" cy="108" r="84" fill="url(#${g})" stroke="#9a3412" stroke-width="3"/><path d="M34 112 100 120 166 112 100 190Z" fill="#431407" stroke="#7c2d12" stroke-width="3" stroke-linejoin="round"/>`;
  for(let k=0;k<5;k++)s+=`<path d="M${46+k*22} 113l11 1-5.5 ${12-Math.abs(k-2)*2}Z" fill="#fff"/>`;
  s+=`<path d="M90 172q10 12 20 0" fill="#fb7185"/>`;if(!ko)[[180,160,7],[196,182,5],[6,170,6]].forEach(([x,y,r])=>s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>`);
  return s+`<ellipse cx="72" cy="52" rx="22" ry="10" fill="#fff" opacity=".35" transform="rotate(-20 72 52)"/>`+bEyes([[70,80,19],[130,80,19]],'#16a34a',rage,ko)},
 // Explosivo: cabeza cuadrada de bloques verdes
 (ko,rage)=>{const P=['#4ade80','#22c55e','#16a34a','#15803d','#86efac'];let s=`<rect x="24" y="28" width="152" height="156" rx="6" fill="#15803d"/>`,r=7;
  const d=['','','','',''];for(let y=0;y<8;y++)for(let x=0;x<8;x++){r=(r*37+11)%97;d[r%5]+=`M${26+x*18.5} ${30+y*19}h18.5v19h-18.5Z`}
  d.forEach((p,k)=>{if(p)s+=`<path d="${p}" fill="${P[k]}"/>`});
  s+=`<rect x="24" y="28" width="152" height="156" rx="6" fill="none" stroke="#14532d" stroke-width="4"/>`;
  [[48,70],[116,70]].forEach(([x,y])=>{s+=`<rect x="${x}" y="${y}" width="36" height="34" fill="#fff" stroke="#14532d" stroke-width="3"/>`;
   if(ko){s+=bX(x+18,y+17,22,'#052e16');return}
   s+=`<rect x="${x+9}" y="${y+10}" width="18" height="18" fill="${rage?'#ef4444':'#0f172a'}"/><rect x="${x+10}" y="${y+11}" width="6" height="6" fill="#fff"/>`;
   if(rage)s+=`<path d="${x<100?`M${x-4} ${y-16}L${x+40} ${y-2}`:`M${x+40} ${y-16}L${x-4} ${y-2}`}" stroke="#052e16" stroke-width="9" fill="none"/>`});
  return s+`<path d="M56 128h88v14h-12v14h-64v-14H56Z" fill="#052e16"/><path d="M68 128h10v8H68ZM90 128h10v8H90ZM112 128h10v8h-10Z" fill="#fff"/>`},
 // Mongo: casco redondo con visor ancho
 (ko,rage,g)=>{const v=g+'v',hot=rage&&!ko;let s=bGrad(g,['#fecaca','#ef4444','#7f1d1d'])+`<defs><linearGradient id="${v}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hot?'#fca5a5':'#a5f3fc'}"/><stop offset="1" stop-color="${hot?'#991b1b':'#0e7490'}"/></linearGradient></defs>`;
  s+=`<path d="M100 24c50 0 78 40 78 86 0 50-32 80-78 80s-78-30-78-80c0-46 28-86 78-86Z" fill="url(#${g})" stroke="#7f1d1d" stroke-width="3"/><rect x="40" y="62" width="120" height="70" rx="35" fill="#1e293b"/><rect x="45" y="66" width="110" height="62" rx="31" fill="url(#${v})" stroke="#0f172a" stroke-width="3"/><path d="M62 78q14-8 34-8" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6" fill="none"/>`;
  [[78,100],[122,100]].forEach(([x,y])=>{if(ko){s+=bX(x,y,20,'#ecfeff');return}s+=`<ellipse cx="${x}" cy="${y}" rx="11" ry="${rage?7:13}" fill="${rage?'#fef08a':'#ecfeff'}"/>`;if(rage)s+=`<path d="${x<100?`M${x-14} ${y-16}L${x+14} ${y-6}`:`M${x+14} ${y-16}L${x-14} ${y-6}`}" stroke="#fef08a" stroke-width="5" stroke-linecap="round"/>`});
  return s},
 // Kumi: capucha oscura con orejas de conejo, calaverita y colita de diablillo
 (ko,rage,g)=>{const ear=`<path d="M58 60C40 20 44-6 62-10c16 6 18 36 14 66Z" fill="url(#${g})" stroke="#1e1b4b" stroke-width="3"/><path d="M60 48C50 22 54 4 62 2c8 6 8 26 6 46Z" fill="#f9a8d4"/>`;
  let s=bGrad(g,['#a78bfa','#4c1d95','#1e1b4b'])+ear+`<g transform="translate(200 0) scale(-1 1) rotate(-14 70 60)">${ear}</g>`;
  s+=`<g transform="translate(46 34)"><path d="M0 0c-10 0-16 7-16 15 0 6 3 9 6 10v6h20v-6c3-1 6-4 6-10 0-8-6-15-16-15Z" fill="#fff" stroke="#1e1b4b" stroke-width="2.5"/><circle cx="-6" cy="14" r="4" fill="#1e1b4b"/><circle cx="6" cy="14" r="4" fill="#1e1b4b"/><path d="M-4 26v5M0 26v5M4 26v5" stroke="#1e1b4b" stroke-width="1.6"/></g>`;
  s+=`<path d="M170 176q24 0 22-24" stroke="#1e1b4b" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M186 154l6-14 8 12Z" fill="#1e1b4b"/>`;
  s+=`<path d="M100 40c52 0 80 38 78 82-2 44-32 70-78 70s-76-26-78-70c-2-44 26-82 78-82Z" fill="url(#${g})" stroke="#1e1b4b" stroke-width="3"/><path d="M100 70c40 0 58 26 56 54-2 28-24 50-56 50s-54-22-56-50c-2-28 16-54 56-54Z" fill="#fdf4ff" stroke="#1e1b4b" stroke-width="2.5"/><circle cx="62" cy="138" r="9" fill="#f472b6" opacity=".45"/><circle cx="138" cy="138" r="9" fill="#f472b6" opacity=".45"/>`;
  s+=bEyes([[76,116,16],[124,116,16]],'#a855f7',rage,ko);
  return s+(ko?bKoMouth(150):rage?`<path d="M84 150q16-10 32 0q-16 14-32 0Z" fill="#4c1d95"/><path d="M90 150l4 7 4-7M104 150l4 7 4-7" fill="#fff"/>`:`<path d="M86 148q7 8 14 0 7 8 14 0" stroke="#4c1d95" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M92 151l3 7 3-6Z" fill="#fff"/>`)},
 // Zeus: barba de nube, corona de laurel y rayos
 (ko,rage,g)=>{const cl=a=>`<g fill="#f8fafc" stroke="#cbd5e1" stroke-width="2">${a.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
  let s=bGrad(g,['#fde7c8','#f2bf91','#a86b44'])+cl([[44,62,26],[100,40,30],[156,62,26],[30,96,20],[170,96,20]])+`<ellipse cx="100" cy="104" rx="62" ry="66" fill="url(#${g})" stroke="#a86b44" stroke-width="3"/>`;
  s+=cl([[50,140,24],[150,140,24],[66,166,26],[134,166,26],[100,180,30],[100,150,26]])+`<path d="M70 132q15-12 30-2 15-10 30 2" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>`;
  s+=ko?`<path d="M84 150q5.5-6 11 0t11 0 11 0" stroke="#7c2d12" stroke-width="4" stroke-linecap="round" fill="none"/>`:rage?`<path d="M82 146q18 14 36 0Z" fill="#7f1d1d"/>`:`<path d="M84 148q16 8 32 0" stroke="#7c2d12" stroke-width="4" stroke-linecap="round" fill="none"/>`;
  for(let k=0;k<5;k++){const t=-60+k*14,a=t*Math.PI/180,y=66+Math.sin(a)*30;[[100-Math.cos(a)*60,t+20],[100+Math.cos(a)*60,-t-20]].forEach(([x,r])=>s+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="10" ry="5" fill="#eab308" stroke="#a16207" stroke-width="1.5" transform="rotate(${r} ${x.toFixed(1)} ${y.toFixed(1)})"/>`)}
  s+=`<path d="M58 84q14-10 30-4M142 84q-14-10-30-4" stroke="#e2e8f0" stroke-width="7" stroke-linecap="round" fill="none"/>`;
  s+=rage&&!ko?[[76,104],[124,104]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="13" ry="9" fill="#fef9c3" stroke="#facc15" stroke-width="3"/><path d="M${x<100?x-16:x+16} 88L${x<100?x+14:x-14} 98" stroke="#e2e8f0" stroke-width="8" stroke-linecap="round"/>`).join(''):bEyes([[76,106,14],[124,106,14]],'#0ea5e9',false,ko);
  s+=`<path d="M100 112q-6 14 0 18 6 2 8-2" fill="none" stroke="#a86b44" stroke-width="3" stroke-linecap="round"/>`;
  if(!ko)s+=bBolt(166,104,1.1);if(rage&&!ko)s+=bBolt(-4,104,1)+bBolt(150,-10,.7)+bBolt(20,-12,.7);return s}];
function bossSVG(i,ko,rage){
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -14 224 228"><ellipse cx="100" cy="200" rx="64" ry="9" fill="#000" opacity=".4"/>${BOSSES[((i%5)+5)%5](ko,rage,'gbg'+(++svgN))}</svg>`;
}

/* ---------- Guerreros de la clase ---------- */
const HEROES=[
 {c:'#2563eb',d:'#1e3a8a',skin:'#f6c9a3',hat:k=>`<path d="M30 34q20-26 40 0v8H30Z" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/><rect x="30" y="38" width="40" height="6" rx="3" fill="#64748b"/><path d="M50 10q14-6 18 6-10-2-18 2Z" fill="#ef4444"/>`,w:`<rect x="-2" y="-40" width="5" height="34" rx="2" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/><rect x="-7" y="-7" width="15" height="4" rx="2" fill="#a16207"/><rect x="-1.5" y="-4" width="4" height="9" rx="1.5" fill="#78350f"/>`},
 {c:'#7c3aed',d:'#4c1d95',skin:'#e0a77a',hat:k=>`<path d="M26 40 52 2 74 40Z" fill="#6d28d9" stroke="#4c1d95" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="50" cy="40" rx="27" ry="5" fill="#5b21b6"/><path d="M52 18l2 4 4 .6-3 2.8.8 4-3.8-2-3.8 2 .8-4-3-2.8 4-.6Z" fill="#facc15"/>`,w:`<rect x="-1.5" y="-44" width="4" height="50" rx="2" fill="#92400e"/><circle cx=".5" cy="-46" r="6" fill="#67e8f9" stroke="#0891b2" stroke-width="2"/>`},
 {c:'#16a34a',d:'#14532d',skin:'#8d5a3b',hat:k=>`<path d="M28 44q-2-30 22-32 24 2 22 32-4-14-22-16-18 2-22 16Z" fill="#15803d" stroke="#14532d" stroke-width="2.5"/><path d="M50 12q10 2 16 12" stroke="#14532d" stroke-width="2" fill="none"/>`,w:`<path d="M0-40q16 18 0 36" stroke="#92400e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M0-40V-4" stroke="#e5e7eb" stroke-width="1.2"/>`},
 {c:'#ea580c',d:'#7c2d12',skin:'#f3d2b5',hat:k=>`<path d="M30 38q20-24 40 0Z" fill="#a8a29e" stroke="#57534e" stroke-width="2.5"/><path d="M31 32q-12-6-10-20 6 10 14 12Z M69 32q12-6 10-20-6 10-14 12Z" fill="#fef3c7" stroke="#b45309" stroke-width="2"/><path d="M37 64q13 16 26 0q-13 5-26 0Z" fill="#f59e0b"/>`,w:`<rect x="-1.5" y="-30" width="4" height="36" rx="2" fill="#78350f"/><rect x="-10" y="-40" width="22" height="12" rx="3" fill="#9ca3af" stroke="#4b5563" stroke-width="2"/>`}];
function heroSVG(i,happy){
 const h=HEROES[i],eyes=happy?`<path d="M41 52q3-4 6 0M53 52q3-4 6 0" stroke="#1f2937" stroke-width="2.6" fill="none" stroke-linecap="round"/>`:`<circle cx="44" cy="53" r="2.4" fill="#1f2937"/><circle cx="56" cy="53" r="2.4" fill="#1f2937"/><path d="M38 49.5l8-3.5M62 49.5l-8-3.5" stroke="#1f2937" stroke-width="2.2" stroke-linecap="round"/>`;
 const mouth=happy?`<path d="M43 60q7 8 14 0Z" fill="#7f1d1d"/>`:`<path d="M44 63q6-5 12 0" stroke="#7f1d1d" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M60 56q2 4 0 6q-2-2 0-6Z" fill="#7dd3fc"/>`;
 const armL=happy?`<path d="M36 78 22 56" stroke="${h.skin}" stroke-width="7" stroke-linecap="round"/>`:`<path d="M36 78 30 100" stroke="${h.skin}" stroke-width="7" stroke-linecap="round"/>`;
 const armR=happy?`<path d="M64 78 78 56" stroke="${h.skin}" stroke-width="7" stroke-linecap="round"/><g transform="translate(79 56) rotate(18)">${h.w}</g>`:`<path d="M64 78 70 100" stroke="${h.skin}" stroke-width="7" stroke-linecap="round"/><g transform="translate(72 108) rotate(150)">${h.w}</g>`;
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 140"><ellipse cx="50" cy="134" rx="22" ry="4" fill="#000" opacity=".35"/><g class="hb">
  <rect x="38" y="104" width="9" height="26" rx="4" fill="${h.d}"/><rect x="53" y="104" width="9" height="26" rx="4" fill="${h.d}"/>
  ${armL}<path d="M34 76q16-8 32 0l4 32H30Z" fill="${h.c}" stroke="${h.d}" stroke-width="2.5" stroke-linejoin="round"/><rect x="32" y="98" width="36" height="5" rx="2" fill="#78350f"/>${armR}
  <g${happy?'':' transform="translate(0 4) rotate(-4 50 72)"'}><circle cx="50" cy="54" r="18" fill="${h.skin}" stroke="#0003" stroke-width="1.5"/>${happy?`<circle cx="40" cy="59" r="3" fill="#fb7185" opacity=".5"/><circle cx="60" cy="59" r="3" fill="#fb7185" opacity=".5"/>`:''}${eyes}${mouth}${h.hat()}</g></g></svg>`}
const IMGC={};
const svgURL=(k,f)=>IMGC[k]??=('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(f()));
const bossURL=(i,ko,rage)=>svgURL('b'+i+(ko?'k':'')+(rage?'r':''),()=>bossSVG(i,ko,rage));
const heroURL=(i,h)=>svgURL('h'+i+(h?'j':'s'),()=>heroSVG(i,h));
const img=(u,c='')=>`<img src="${u}" alt="" draggable="false"${c?` class="${c}"`:''}>`;
const bossLive=i=>`<div class="gl"></div><div class="bf">${img(bossURL(i))}${img(bossURL(i,0,1),'r')}</div>`;
function sceneHTML(win,bi){
 const hs=[0,1,2,3].map(i=>`<div class="gm-hero ${win?'joy':'sad'}" style="--d:${i*.13}s">${img(heroURL(i,win))}</div>`).join('');
 return win?`<div class="gm-scene"><div class="gm-ko">${img(bossURL(bi,1))}<span class="gm-dz">⭐</span><span class="gm-dz b">💫</span><span class="gm-dz c">⭐</span></div><div class="gm-crew">${hs}</div></div>`
  :`<div class="gm-scene"><div class="gm-crew"><div class="gm-rain"><b>☁️☁️☁️</b><i></i><i></i><i></i><i></i><i></i></div>${hs}</div></div>`}

/* ---------- Sonidos generados (sin archivos) ---------- */
let nbuf=null;
function nz(start,dur,{vol=.2,f=800,f2=0,q=1}={}){const a=A.audio();if(!a)return;if(!nbuf){nbuf=a.createBuffer(1,a.sampleRate*1.3|0,a.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 const t=a.currentTime+start,s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();s.buffer=nbuf;fl.type='lowpass';fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+dur);fl.Q.value=q;
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl).connect(g).connect(a.destination);s.start(t);s.stop(t+dur+.05)}
const tn=(f,s,d,o)=>A.tone(f,s,d,o);
const SFX={
 hit(i=0){nz(0,.12,{vol:.22,f:2200,f2:300});tn(220+Math.min(i,26)*17,0,.12,{type:'square',vol:.06,slide:.5})},
 crit(){nz(0,.22,{vol:.3,f:3500,f2:400});tn(880,0,.28,{type:'triangle',vol:.13,slide:2});tn(1320,.07,.28,{type:'triangle',vol:.1,slide:1.5})},
 roar(){tn(150,0,1.1,{type:'sawtooth',vol:.11,slide:.45});tn(157,0,1.1,{type:'sawtooth',vol:.08,slide:.5});nz(0,1.1,{vol:.2,f:700,f2:140,q:4})},
 boom(){nz(0,1.3,{vol:.45,f:1000,f2:40});tn(90,0,1,{vol:.3,slide:.3})},
 alarm(){for(let i=0;i<6;i++)tn(i%2?660:880,i*.18,.16,{type:'square',vol:.07})},
 tick(u){tn(u?1500:1000,0,.06,{type:'square',vol:u?.08:.05})},
 pop(){tn(720,0,.07,{vol:.07,slide:1.4})},
 drum(){[0,.32,.64].forEach(s=>{tn(70,s,.35,{vol:.35,slide:.5});nz(s,.12,{vol:.14,f:500})})},
 win(){[[523,0],[659,.12],[784,.24],[1047,.36],[784,.6],[1047,.72],[1319,.84]].forEach(([f,s],i)=>tn(f,s,i>5?1:.2,{type:'triangle',vol:.13}));tn(262,.84,1,{type:'sawtooth',vol:.05})},
 lose(){[392,370,349,330].forEach((f,i)=>tn(f,i*.32,.42,{type:'triangle',vol:.12}));tn(110,1.3,1,{type:'sawtooth',vol:.06,slide:.7})},
 laugh(){[0,.17,.34,.51].forEach((s,i)=>tn(320-i*24,s,.14,{type:'sawtooth',vol:.07,slide:.6}))},
 heart(){tn(240,0,.5,{type:'square',vol:.08,slide:.35})}};

/* ---------- Estilos (solo se inyectan con el modo) ---------- */
const CSS=`
.gm-wrap{position:fixed;inset:0;z-index:9000;display:flex;flex-direction:column;background:#0b0820;color:#fff}
.gm{position:relative;flex:1;min-height:0;width:100%;height:100%;overflow:hidden;container-type:size;color:#fff;-webkit-user-select:none;user-select:none;
 background:radial-gradient(ellipse 70% 45% at 28% 100%,#7c3aed66,transparent 70%),radial-gradient(ellipse 60% 50% at 85% -10%,#1d4ed855,transparent 60%),linear-gradient(#0b0820,#1a1145 65%,#2b1263)}
.gm-sky{position:absolute;inset:0;pointer-events:none;opacity:.75;background-image:radial-gradient(1.6px 1.6px at 7% 14%,#fff,transparent),radial-gradient(1.4px 1.4px at 23% 38%,#fffc,transparent),radial-gradient(2px 2px at 41% 9%,#fff,transparent),radial-gradient(1.4px 1.4px at 58% 31%,#fffa,transparent),radial-gradient(1.8px 1.8px at 72% 12%,#fff,transparent),radial-gradient(1.4px 1.4px at 88% 40%,#fffc,transparent),radial-gradient(1.6px 1.6px at 94% 8%,#fff,transparent),radial-gradient(1.4px 1.4px at 14% 62%,#fff8,transparent),radial-gradient(1.4px 1.4px at 50% 55%,#fff6,transparent),radial-gradient(1.6px 1.6px at 80% 66%,#fff8,transparent)}
.gm-in{position:absolute;inset:0;display:grid;grid-template-rows:auto minmax(0,1fr);gap:1.6cqmin;padding:2.4cqmin 2.8cqmin}
.gm-top{display:flex;align-items:center;gap:1.8cqmin;font-weight:800;min-width:0}
.gm-pill{background:linear-gradient(90deg,#f97316,#db2777);padding:.8cqmin 1.9cqmin;border-radius:99px;font-size:2.3cqmin;letter-spacing:.08em;white-space:nowrap;box-shadow:0 .5cqmin 0 #9d174d}
.gm-qn{font-size:2.8cqmin;opacity:.9;white-space:nowrap}
.gm-bomb-tag{font-size:2.4cqmin;background:#dc2626;padding:.5cqmin 1.4cqmin;border-radius:99px;animation:gpulse .8s ease-in-out infinite alternate}
.gm-sp{flex:1}
.gm-hearts{display:flex;gap:.5cqmin;font-size:4.4cqmin;line-height:1}
.gm-hearts i{font-style:normal;display:inline-block;transition:filter .4s,opacity .4s,transform .4s}
.gm-hearts i.off{filter:grayscale(1) brightness(.6);opacity:.45;transform:scale(.8)}
.gm-hearts i.brk{animation:gbrk .9s}
@keyframes gbrk{0%{transform:scale(1)}30%{transform:scale(1.7) rotate(-12deg)}60%{transform:scale(1.2) rotate(10deg)}100%{transform:scale(.8)}}
.gm-timer{position:relative;width:9cqmin;height:9cqmin;flex:none}
.gm-timer svg{width:100%;height:100%;transform:rotate(-90deg)}
.gm-timer circle{fill:none;stroke-width:5}
.gm-timer .bg{stroke:#ffffff26}.gm-timer .fg{stroke:#4ade80;stroke-linecap:round;transition:stroke .3s}
.gm-timer.warn .fg{stroke:#ef4444}.gm-timer.warn b{color:#fca5a5}
.gm-timer b{position:absolute;inset:0;display:grid;place-items:center;font-size:3.4cqmin}
@keyframes gpulse{to{transform:scale(1.12)}}
.gm-main{display:grid;grid-template-columns:1.05fr 1fr;gap:2.6cqmin;min-height:0}
.gm-arena{position:relative;display:flex;flex-direction:column;align-items:center;min-height:0;min-width:0}
.gm-plate{display:flex;align-items:center;gap:1.4cqmin;font-size:3.6cqmin;font-weight:900;text-shadow:0 .4cqmin 0 #0007;white-space:nowrap;max-width:100%}
.gm-plate span{font-size:2.2cqmin;background:#ffffff22;padding:.4cqmin 1.3cqmin;border-radius:99px;font-weight:800}
.gm-hp{position:relative;width:94%;height:4.6cqmin;border-radius:99px;background:#0009;box-shadow:inset 0 0 0 .35cqmin #ffffff3a,0 0 3cqmin #0006;overflow:hidden;margin-top:1.2cqmin;flex:none}
.gm-hp em,.gm-hp i{position:absolute;left:0;top:0;bottom:0;border-radius:99px}
.gm-hp em{background:#fde047;transition:width .9s .35s ease-out}
.gm-hp i{background:linear-gradient(180deg,#86efac,#16a34a);transition:width .18s ease-out}
.gm-hp.mid i{background:linear-gradient(180deg,#fde68a,#f59e0b)}.gm-hp.low i{background:linear-gradient(180deg,#fca5a5,#dc2626)}
.gm-hp span{position:absolute;inset:0;display:grid;place-items:center;font-size:2.5cqmin;font-weight:900;text-shadow:0 1px 3px #000}
.gm-bwrap{position:relative;flex:1;min-height:0;width:100%;display:grid;place-items:center}
.gm-boss{position:absolute;inset:0;margin:auto;height:94%;width:auto;max-width:100%;aspect-ratio:1}
.gm-boss svg{width:100%;height:100%;overflow:visible;display:block}
.gm-fx{position:absolute;inset:0;pointer-events:none;z-index:3}
.gm-combo{position:absolute;right:3%;top:8%;z-index:3;text-align:center;font-weight:900;font-size:7cqmin;line-height:.9;color:#facc15;text-shadow:0 .5cqmin 0 #9a3412,0 0 3cqmin #f59e0b88;transform:rotate(-8deg);opacity:0;transition:opacity .3s}
.gm-combo.on{opacity:1}.gm-combo small{display:block;font-size:2.4cqmin;letter-spacing:.2em;color:#fff}
.gm-side{display:flex;flex-direction:column;gap:1.6cqmin;min-height:0;min-width:0}
.gm-card{background:#fff;color:#0f172a;border-radius:3cqmin;padding:2.4cqmin 2.6cqmin;box-shadow:0 1.2cqmin 0 #0005;flex:none;max-height:72cqh;overflow:hidden;display:flex;flex-direction:column}
.gm-card.blank{display:grid;place-items:center;min-height:30cqh;font-size:12cqmin;background:#ffffff12;box-shadow:none}
.gm-qt{font-size:3.6cqmin;font-weight:800;line-height:1.2}.gm-qt.long{font-size:3cqmin}.gm-qt.xlong{font-size:2.4cqmin}
.gm-img{max-height:16cqh;max-width:100%;border-radius:1.4cqmin;display:block;margin:1.2cqmin auto 0;object-fit:contain}
.gm-opts{display:grid;grid-template-columns:1fr 1fr;gap:1.2cqmin;margin-top:1.8cqmin}
.gm-opt{display:flex;align-items:center;gap:1.2cqmin;border-radius:2cqmin;padding:1.1cqmin 1.4cqmin;font-weight:800;font-size:2.7cqmin;line-height:1.15;color:#fff;background:var(--c);box-shadow:0 .6cqmin 0 #0003;transition:opacity .35s,transform .35s,box-shadow .35s;min-width:0}
.gm-opt>span{min-width:0;overflow-wrap:anywhere}
.gm-opt b{width:5.2cqmin;height:5.2cqmin;border-radius:1.3cqmin;background:#ffffff40;display:grid;place-items:center;font-size:3.2cqmin;flex:none}
.gm-opt img{height:7cqmin;max-width:40%;border-radius:1cqmin;margin-left:auto;background:#fff;object-fit:contain}
.gm-opts.rv .gm-opt{opacity:.25;transform:scale(.96)}
.gm-opts.rv .gm-opt.ok{opacity:1;transform:scale(1.04);box-shadow:0 0 0 .55cqmin #fff,0 0 5cqmin #4ade80}
.gm-info{flex:1;min-height:0;background:#ffffff14;border:1px solid #ffffff1c;border-radius:3cqmin;padding:1.8cqmin 2.2cqmin;display:flex;flex-direction:column;gap:1.3cqmin;overflow:hidden}
.gm-st{font-size:2.8cqmin;font-weight:900;display:flex;align-items:center;gap:1.2cqmin;flex-wrap:wrap}
.gm-st small{font-size:2.2cqmin;font-weight:700;opacity:.75}
.gm-bar{height:1.6cqmin;border-radius:99px;background:#ffffff1f;overflow:hidden;flex:none}.gm-bar i{display:block;height:100%;background:linear-gradient(90deg,#4ade80,#a3e635);border-radius:99px;transition:width .3s}
.gm-chips{display:flex;flex-wrap:wrap;gap:.8cqmin;align-content:flex-start;overflow:hidden;min-height:0}
.gm-chip{font-size:2cqmin;font-weight:800;padding:.55cqmin 1.3cqmin;border-radius:99px;background:#ffffff1a;color:#ffffff8c;white-space:nowrap}
.gm-chip.on{background:#4ade80;color:#052e16}.gm-chip.new{animation:gpop .45s}
.gm-chip.fire{background:linear-gradient(90deg,#f97316,#dc2626);color:#fff;font-size:2.4cqmin}
@keyframes gpop{40%{transform:scale(1.4)}}
.gm-top5{display:grid;gap:.7cqmin}.gm-top5 div{display:flex;align-items:center;gap:1.2cqmin;background:#00000030;border-radius:1.6cqmin;padding:.7cqmin 1.4cqmin;font-weight:800;font-size:2.4cqmin;animation:gup .4s backwards}
.gm-top5 div:nth-child(2){animation-delay:.08s}.gm-top5 div:nth-child(3){animation-delay:.16s}.gm-top5 div:nth-child(4){animation-delay:.24s}.gm-top5 div:nth-child(5){animation-delay:.32s}
.gm-top5 i{font-style:normal;width:3.6cqmin;text-align:center}.gm-top5 span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.gm-top5 b{color:#fde047}
.gm-feed .gm-chip{color:#052e16}.gm-feed .gm-chip.fire{color:#fff}
.gm-big{display:flex;gap:2cqmin;align-items:stretch}
.gm-big div{flex:1;background:#00000040;border-radius:2.2cqmin;padding:1.4cqmin 1.8cqmin}
.gm-big b{display:block;font-size:5cqmin;line-height:1.05}.gm-big small{font-size:2.1cqmin;font-weight:700;opacity:.8}
.gm-big .ok b{color:#4ade80}.gm-big .dm b{color:#fde047}
.gm-ban{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);z-index:6;text-align:center;pointer-events:none}
.gm-ban>div{display:inline-block;padding:2cqmin 9cqmin;font-size:8cqmin;font-weight:900;line-height:1.05;color:#fff;text-shadow:0 .6cqmin 0 #0008;background:linear-gradient(90deg,transparent,var(--bc,#dc2626) 14%,var(--bc,#dc2626) 86%,transparent);animation:gban var(--bd,2.2s) forwards}
.gm-ban small{display:block;font-size:3cqmin;font-weight:800;opacity:.92;margin-top:.6cqmin}
.gm-ban .bm{font-size:13cqmin;display:block;animation:gpulse .35s ease-in-out infinite alternate}
@keyframes gban{0%{transform:scale(2.6);opacity:0}12%{transform:scale(1);opacity:1}86%{transform:scale(1);opacity:1}100%{transform:scale(.92);opacity:0}}
.gm-dmg{position:absolute;font-weight:900;font-size:5.6cqmin;line-height:1;color:#fff;-webkit-text-stroke:.22cqmin #7f1d1d;text-shadow:0 .5cqmin 0 #0009;animation:gdmg 1s ease-out forwards;white-space:nowrap;text-align:center;transform:translate(-50%,-50%)}
.gm-dmg small{display:block;font-size:2.3cqmin;-webkit-text-stroke:0;color:#fde68a;margin-top:.3cqmin}
.gm-dmg.crit{font-size:8.4cqmin;color:#fde047;-webkit-text-stroke-color:#9a3412}
.gm-dmg.crit em{display:block;font-style:normal;font-size:2.8cqmin;color:#fff;-webkit-text-stroke:0;letter-spacing:.1em}
@keyframes gdmg{0%{transform:translate(-50%,-50%) scale(.3);opacity:0}18%{transform:translate(-50%,-85%) scale(1.2);opacity:1}100%{transform:translate(-50%,-200%) scale(1);opacity:0}}
.gm-orb{position:absolute;width:3.4cqmin;height:3.4cqmin;margin:-1.7cqmin 0 0 -1.7cqmin;border-radius:50%;background:radial-gradient(#fff 15%,#facc15 45%,#f9731600 72%);box-shadow:0 0 3cqmin #facc15}
.gm-orb.f{background:radial-gradient(#fff 15%,#fb923c 45%,#dc262600 72%);box-shadow:0 0 3cqmin #f97316}
.gm-flash{position:absolute;inset:0;pointer-events:none;z-index:7;opacity:0}
.gm-cf{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:9}
.gm-ov{position:absolute;inset:0;z-index:8;display:grid;place-items:center;padding:3cqmin;background:radial-gradient(circle at 35% 45%,#3b0f8ccc,#0b0820f5 70%);animation:gfade .5s}
.gm-ov.hide{display:none}
.gm[data-ph=intro] .gm-in{visibility:hidden}
.gm-ov.fin{background:radial-gradient(circle at 50% 45%,#3b0f8cee,#0b0820fa 70%)}
@keyframes gfade{from{opacity:0}}
.gm-ovb{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:4cqmin;max-width:94cqw}
.gm-ovboss{position:relative;width:min(52cqh,38cqw);aspect-ratio:1}
.gm-kick{letter-spacing:.32em;font-weight:900;color:#facc15;font-size:2.6cqmin}
.gm-ov h1{font-size:7.6cqmin;margin:.8cqmin 0 1.2cqmin;line-height:1;font-weight:900;background:linear-gradient(#fff 30%,#c4b5fd);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 .5cqmin 0 #0008)}
.gm-ov.won h1{background:linear-gradient(#fef08a 20%,#f59e0b);-webkit-background-clip:text;background-clip:text}
.gm-ov p{font-size:3cqmin;margin:0 0 2cqmin;opacity:.92;line-height:1.35;max-width:62cqw}
.gm-tags{display:flex;flex-wrap:wrap;gap:1.2cqmin}.gm-tags span{background:#ffffff1f;border-radius:99px;padding:.8cqmin 1.8cqmin;font-weight:800;font-size:2.6cqmin}
.gm-typing{border-right:.3cqmin solid #facc15;animation:gcar .7s step-end infinite}
@keyframes gcar{50%{border-color:transparent}}
.gm-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1.6cqmin;margin-top:1cqmin}
.gm-stat{background:#ffffff17;border:1px solid #ffffff22;border-radius:2.4cqmin;padding:1.6cqmin;text-align:center;animation:gup .6s backwards}
.gm-stat:nth-child(2){animation-delay:.15s}.gm-stat:nth-child(3){animation-delay:.3s}.gm-stat:nth-child(4){animation-delay:.45s}
@keyframes gup{from{transform:translateY(4cqmin);opacity:0}}
.gm-stat i{font-style:normal;font-size:4.4cqmin;display:block}
.gm-stat b{display:block;font-size:3.4cqmin;line-height:1.1;overflow-wrap:anywhere}.gm-stat small{display:block;font-size:2cqmin;font-weight:700;opacity:.75;margin-top:.4cqmin}
.gm-scene{display:flex;align-items:flex-end;justify-content:center;gap:2cqmin;height:min(30cqh,24cqw);margin:0 auto 1.4cqmin}
.gm-ko{position:relative;height:92%;margin-right:1cqmin;aspect-ratio:1;transform:rotate(-80deg) translateX(-14%);animation:gko .8s cubic-bezier(.3,1.5,.5,1) backwards}
.gm-ko img{width:100%;height:100%;display:block}
@keyframes gko{from{transform:rotate(0) translateY(-30%);opacity:0}}
.gm-dz{position:absolute;left:50%;top:50%;font-size:5cqmin;animation:gdz 1.6s linear infinite;transform-origin:0 0}
.gm-dz.b{animation-delay:-.53s}.gm-dz.c{animation-delay:-1.06s}
@keyframes gdz{from{transform:rotate(80deg) rotate(0) translate(7cqmin) rotate(0)}to{transform:rotate(80deg) rotate(360deg) translate(7cqmin) rotate(-360deg)}}
.gm-crew{position:relative;display:flex;align-items:flex-end;height:100%}
.gm-hero{height:100%;aspect-ratio:100/140;margin:0 -1.4cqmin}.gm-hero img{width:100%;height:100%;display:block}
.gm-hero.joy{animation:ghop .7s ease-in-out infinite;animation-delay:var(--d);will-change:transform}
@keyframes ghop{0%,100%{transform:none}40%{transform:translateY(-9%)}}
.gm-hero.sad img{opacity:.8}
.gm-rain{position:absolute;left:50%;top:-16%;transform:translateX(-50%);width:100%;height:40%;pointer-events:none}
.gm-rain b{display:block;text-align:center;font-size:8cqmin;letter-spacing:-2cqmin;line-height:1;filter:grayscale(1) brightness(.8)}
.gm-rain i{position:absolute;top:55%;width:.4cqmin;height:2.4cqmin;border-radius:9px;background:#7dd3fc;animation:gdrop 1s linear infinite;opacity:0}
.gm-rain i:nth-of-type(1){left:18%}.gm-rain i:nth-of-type(2){left:42%;animation-delay:-.4s}.gm-rain i:nth-of-type(3){left:52%;animation-delay:-.7s}.gm-rain i:nth-of-type(4){left:62%;animation-delay:-.2s}.gm-rain i:nth-of-type(5){left:82%;animation-delay:-.55s}
@keyframes gdrop{0%{transform:translateY(0);opacity:0}20%{opacity:1}100%{transform:translateY(14cqh);opacity:0}}
.gm-nextb{margin-top:2cqmin;font-weight:800;font-size:2.6cqmin;color:#c4b5fd}
.gm-wait{margin-top:2cqmin;font-size:2.4cqmin;opacity:.7}
/* jefe: imagen fija; solo se mueve el contenedor (barato para el celular) */
.gm-boss .bf,.gm-ovboss .bf{position:absolute;inset:0;animation:gbob 2.6s ease-in-out infinite;will-change:transform}
@keyframes gbob{50%{transform:translateY(-3%) scale(1.02,.98)}}
.gm-boss img,.gm-ovboss img{position:absolute;inset:0;width:100%;height:100%}
.gm-boss img.r{opacity:0;transition:opacity .4s}
.gm-boss .gl{position:absolute;inset:-8%;border-radius:50%;background:radial-gradient(circle,#ef444470,transparent 62%);opacity:0;transition:opacity .4s}
.gm-boss.rage img.r,.gm-boss.rage .gl{opacity:1}.gm-boss.rage .bf{animation-duration:1.1s}
.gm-boss.roar{animation:groar .9s}
@keyframes groar{25%,70%{transform:scale(1.08) rotate(-2deg)}}
.gm-boss.laugh{animation:glaugh .25s ease-in-out 6}
@keyframes glaugh{50%{transform:translateY(-4%) rotate(3deg)}}
.gm-boss.enter,.gm-ovboss.enter{animation:genter 1.3s cubic-bezier(.2,1.3,.4,1) backwards}
@keyframes genter{0%{transform:scale(.25) translateY(25%);opacity:0}100%{transform:none}}
.gm-boss.dead{animation:gdie 1.5s forwards}
@keyframes gdie{0%{transform:none}15%{transform:translate(-3%,0) rotate(-4deg)}30%{transform:translate(3%,0) rotate(4deg)}45%{transform:translate(-3%,0) rotate(-4deg)}100%{transform:scale(0) rotate(30deg);opacity:0}}
.gm-boss.flee{animation:gflee 2s forwards}
@keyframes gflee{30%{transform:translateY(-6%) scale(1.06)}100%{transform:translate(80%,-40%) scale(.15) rotate(20deg);opacity:0}}
@media (prefers-reduced-motion:reduce){.gm-boss .bf,.gm-ovboss .bf,.gm-hero,.gm-dz,.gm-rain i,.gmhero .hb img{animation:none!important}}
.rm .gm-boss .bf,.rm .gm-ovboss .bf,.rm .gm-hero,.rm .gm-dz,.rm .gm-rain i,.rm .gmhero .hb img{animation:none!important}
@container (aspect-ratio < 1){
 .gm-in{padding:2.2cqw 3cqw;gap:1.6cqw}
 .gm-main{grid-template-columns:1fr;grid-template-rows:minmax(0,40%) minmax(0,1fr);gap:2cqw}
 .gm-top{gap:2cqw}.gm-pill{font-size:2.8cqw}.gm-qn{font-size:3.4cqw}.gm-hearts{font-size:5.4cqw}.gm-timer{width:11cqw;height:11cqw}.gm-timer b{font-size:4.2cqw}
 .gm-plate{font-size:4.6cqw}.gm-plate span{font-size:3cqw}.gm-hp{height:5.4cqw}.gm-hp span{font-size:3.2cqw}
 .gm-card{max-height:none;padding:3.4cqw}.gm-qt{font-size:4.8cqw}.gm-qt.long{font-size:4.2cqw}.gm-qt.xlong{font-size:3.6cqw}
 .gm-opt{font-size:3.8cqw;padding:1.8cqw}.gm-opt b{width:7cqw;height:7cqw;font-size:4.4cqw}
 .gm-top5 div{font-size:3.2cqw}.gm-st{font-size:3.8cqw}.gm-st small{font-size:3cqw}.gm-chip{font-size:2.9cqw}.gm-chip.fire{font-size:3.2cqw}.gm-big b{font-size:7cqw}.gm-big small{font-size:3cqw}
 .gm-dmg{font-size:8cqw}.gm-dmg small{font-size:3.2cqw}.gm-dmg.crit{font-size:11cqw}.gm-combo{font-size:10cqw}
 .gm-ban>div{font-size:9cqw;padding:3cqw 8cqw}.gm-ban small{font-size:4cqw}
 .gm-ovb{grid-template-columns:1fr;text-align:center;justify-items:center;gap:2cqw}.gm-ovboss{width:min(52cqw,32cqh)}
 .gm-kick{font-size:3.4cqw}.gm-ov h1{font-size:9.6cqw}.gm-ov p{font-size:4cqw;max-width:none}.gm-tags{justify-content:center}.gm-tags span{font-size:3.4cqw}
 .gm-scene{height:min(24cqh,23cqw)}.gm-dz{font-size:5cqw}
 .gm-stats{grid-template-columns:1fr 1fr}.gm-stat b{font-size:4.6cqw}.gm-stat small{font-size:3cqw}.gm-stat i{font-size:6cqw}.gm-nextb,.gm-wait{font-size:3.6cqw}
}
.gm-ctl{flex:none;display:flex;align-items:center;gap:10px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:#0b0820;border-top:1px solid #ffffff1f}
.gm-cam{position:relative;width:128px;aspect-ratio:4/3;border-radius:12px;overflow:hidden;background:#000;flex:none;box-shadow:0 0 0 2px #ffffff33;cursor:pointer}
.gm-cam.big{position:fixed;left:12px;bottom:84px;width:min(78vw,440px);z-index:9;box-shadow:0 0 0 3px #facc15,0 20px 50px #000a}
.gm-cam video,.gm-cam canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.gm-cam canvas{z-index:1}
.gm-cam .cn{position:absolute;z-index:2;left:6px;bottom:6px;background:#0b0820cc;color:#fff;font-size:12px;font-weight:800;padding:3px 8px;border-radius:99px}
.gm-cam .off{position:absolute;inset:0;display:grid;place-items:center;font-size:12px;font-weight:700;color:#fff9;text-align:center;padding:6px}
.gm-cam.live .off{display:none}
.gm-cam.zz video{opacity:.35}
.gm-btns{flex:1;display:flex;align-items:center;justify-content:flex-end;gap:8px;min-width:0}
.gm-bt{min-height:48px;padding:0 18px;border-radius:999px;border:0;font-weight:800;font-size:15px;background:#ffffff1f;color:#fff;display:inline-flex;align-items:center;gap:8px;white-space:nowrap}
.gm-bt:disabled{opacity:.35}
.gm-bt svg.i{width:20px;height:20px}
.gm-bt.pri{background:linear-gradient(90deg,#f97316,#db2777);box-shadow:0 4px 0 #9d174d;font-size:17px;padding:0 24px}
.gm-bt.pri:active{transform:translateY(2px);box-shadow:0 2px 0 #9d174d}
.gm-bt.ic{width:48px;padding:0;justify-content:center}
.gm-bt.on{background:#4ade80;color:#052e16}
@media(max-width:520px){.gm-ctl{gap:6px;padding-left:8px;padding-right:8px}.gm-btns{gap:6px}.gm-cam{width:84px}.gm-bt{min-height:44px;padding:0 12px;font-size:14px}.gm-bt.ic{width:44px}.gm-bt .tx{display:none}.gm-bt.pri .tx{display:inline}.gm-bt.pri{padding:0 18px}}
/* pantalla de preparación */
.gmhero{position:relative;overflow:hidden;display:flex;align-items:center;gap:16px;border-radius:24px;padding:18px 20px;color:#fff;background:radial-gradient(circle at 15% 80%,#7c3aed88,transparent 55%),linear-gradient(120deg,#1e1b4b,#4c1d95 60%,#7e22ce);box-shadow:0 14px 32px #4c1d9540}
.gmhero .hb{width:118px;height:118px;flex:none}.gmhero .hb img{width:100%;height:100%;display:block;animation:gbob 2.6s ease-in-out infinite;will-change:transform}
.gmhero .k{display:inline-block;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;background:#facc15;color:#422006;padding:4px 10px;border-radius:99px}
.gmhero h2{margin:8px 0 4px;font-size:22px;font-weight:900;line-height:1.1}.gmhero p{margin:0;font-size:13.5px;opacity:.85;line-height:1.4}
@media(max-width:480px){.gmhero{flex-direction:column;text-align:center}.gmhero .hb{width:130px;height:130px}}
.gmhero .hb{position:relative}.gmhero .hb.mys img{filter:brightness(0);opacity:.85;animation:none}.gmhero .hb.mys b{position:absolute;inset:0;display:grid;place-items:center;font-size:54px;font-weight:900;color:#facc15;text-shadow:0 3px 0 #0008}
.gmbosses{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
@media(min-width:640px){.gmbosses{grid-template-columns:repeat(6,minmax(0,1fr))}}
.gmb{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 6px 10px;border-radius:18px;border:1.5px solid var(--line);background:#fff;box-shadow:var(--shadow);text-align:center}
.gmb.on{border-color:#7c3aed;background:#f5f0ff;box-shadow:0 0 0 3px #7c3aed33}
.gmb .bi{width:64px;height:64px;display:grid;place-items:center}.gmb .bi img{width:100%;height:100%;display:block}.gmb .bi.rq{font-size:40px}
.gmb .bn{font-size:12.5px;font-weight:800;color:var(--ink);line-height:1.2;min-height:2.4em;display:flex;align-items:center}
.gmb .bw{position:absolute;top:6px;right:6px;font-size:11px;font-weight:800;background:#fef3c7;color:#92400e;border-radius:99px;padding:2px 7px}
.gmwon{margin:10px 0 0;text-align:center;font-size:13px;font-weight:700;color:var(--muted)}
.gmproj{margin-top:16px}.gmproj .card{box-shadow:none;border:1px solid var(--line)}
.seg4.gmt button{font-size:15px;white-space:nowrap;padding:0 4px}
.gmsafe{margin:14px 0 0;text-align:center;font-size:13px;color:var(--muted)}
.btn.gmgo{background:linear-gradient(90deg,#f97316,#db2777);box-shadow:0 5px 0 #9d174d;font-size:19px;min-height:58px}
.btn.gmgo:hover{background:linear-gradient(90deg,#ea580c,#be185d)}
`;
function injectCSS(){if($('gmCSS'))return;const st=document.createElement('style');st.id='gmCSS';st.textContent=CSS;document.head.appendChild(st)}

/* ---------- Utilidades ---------- */
const COL={A:'#e8445a',B:'#2f74e0',C:'#f2a516',D:'#2fa84f'};
const LET=['A','B','C','D'];
const short=n=>{const w=String(n||'').trim().split(/\s+/).filter(Boolean);const cap=x=>x?x.charAt(0).toUpperCase()+x.slice(1).toLowerCase():'';return w.length>1?cap(w[0])+' '+cap(w[1]).charAt(0)+'.':cap(w[0])||'?'};
const stepOf=n=>Math.max(70,Math.min(300,2400/Math.max(1,n)));
const durOf=a=>650+a.hits.length*stepOf(a.hits.length)+600+(a.hits.length?0:1200)+(a.ctr?1900:0)+(a.rage?1700:0)+300;
function confetti(cv,mode,x0=.5,y0=.5){
 const r=cv.getBoundingClientRect();if(!r.width)return;const w=cv.width=Math.round(r.width),h=cv.height=Math.round(r.height),ctx=cv.getContext('2d');
 const cols=['#facc15','#f472b6','#60a5fa','#4ade80','#f97316','#a78bfa','#ffffff'],P=[],n=mode==='burst'?110:130,sz=Math.max(5,Math.min(w,h)/90);
 for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=(4+Math.random()*12)*sz/6;P.push(mode==='burst'?{x:x0*w,y:y0*h,vx:Math.cos(a)*v,vy:Math.sin(a)*v-4,g:.28}:{x:Math.random()*w,y:-Math.random()*h*.9,vx:(Math.random()-.5)*2,vy:2+Math.random()*3,g:.04});const p=P[i];p.s=sz*(.6+Math.random()*.9);p.c=cols[i%cols.length];p.r=Math.random()*6;p.vr=(Math.random()-.5)*.4}
 const t0=performance.now();cv._run=(cv._run||0)+1;const id=cv._run;
 const f=now=>{if(cv._run!==id||!cv.isConnected)return;ctx.clearRect(0,0,w,h);let alive=0;for(const p of P){p.vy+=p.g;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;if(p.y<h+20){alive++;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle=p.c;ctx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);ctx.restore()}}
  if(alive&&now-t0<6500)requestAnimationFrame(f);else ctx.clearRect(0,0,w,h)};
 requestAnimationFrame(f)}

/* ---------- Vista del juego (la misma en el equipo del docente y en el proyector) ---------- */
class View{
 constructor(host,ctl){this.host=host;this.ctl=ctl;this.g=null;this.tok=0;this.anim=false;this.tEnd=0;this.lastSec=-1;this.imgs={};
  this.iv=setInterval(()=>this.tick(),200)}
 destroy(){this.stopMusic();clearInterval(this.iv);this.tok++;if(this.root?.isConnected)this.root.remove();this.root=null}
 canPlay(){return A.prefs.sound&&!(this.ctl&&A.extOpen())}
 setMusic(on,fast){this.musFast=fast;if(on&&this.canPlay()){if(!this.mus)this.startMusic()}else if(this.mus)this.stopMusic()}
 startMusic(){const a=A.audio();if(!a)return;const g=a.createGain();g.gain.setValueAtTime(0,a.currentTime);g.gain.linearRampToValueAtTime(.055,a.currentTime+2);g.connect(a.destination);this.mus={g,step:0,t:a.currentTime+.15};this.musT=setInterval(()=>this.musTick(),90)}
 stopMusic(){clearInterval(this.musT);const m=this.mus;this.mus=null;if(!m)return;const a=A.audio();if(!a)return;const t=a.currentTime;m.g.gain.cancelScheduledValues(t);m.g.gain.setValueAtTime(m.g.gain.value,t);m.g.gain.linearRampToValueAtTime(0,t+.6);setTimeout(()=>{try{m.g.disconnect()}catch(e){}},900)}
 musTick(){const a=A.audio(),m=this.mus;if(!a||!m)return;const d=60/(this.musFast?136:112)/2;if(m.t<a.currentTime)m.t=a.currentTime+.05;
  while(m.t<a.currentTime+.35){const s=m.step,bar=s>>3,i=s&7,r=[45,41,43,40][bar],ch=bar?[0,4,7]:[0,3,7],hz=n=>440*2**((n-69)/12);
   this.mnote(hz(r+[0,0,12,0,0,12,0,7][i]),m.t,d*.9,'triangle',.9);this.mnote(hz(r+24+ch[[0,1,2,1,0,1,2,1][i]]),m.t,d*.55,'square',.16);
   if(i%4===0)this.mnote(70,m.t,.18,'sine',1,.45);m.t+=d;m.step=(s+1)%32}}
 mnote(f,t,d,type,v,slide){const a=A.audio(),m=this.mus;if(!a||!m)return;const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(f*slide,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(m.g);o.start(t);o.stop(t+d+.03)}
 snd(n,...a){if(!A.prefs.sound)return;if(this.ctl&&A.extOpen())return;try{SFX[n](...a)}catch(e){}}
 q(sel){return this.root.querySelector(sel)}
 mount(){
  this.tok++;this.anim=false;this.tEnd=0;this.atkId=null;this.bi=-1;this.ph=null;this.qkey=null;this.ended=false;
  this.host.innerHTML=`<div class="gm" translate="no"><div class="gm-sky"></div><div class="gm-in">
   <div class="gm-top"><span class="gm-pill">🎮 ${esc(A.tr('Modo Juego')).toUpperCase()}</span><span class="gm-qn"></span><span class="gm-btag"></span><span class="gm-sp"></span><span class="gm-hearts"></span><div class="gm-timer hide"><svg viewBox="0 0 44 44"><circle class="bg" cx="22" cy="22" r="19"/><circle class="fg" cx="22" cy="22" r="19" stroke-dasharray="119.4" stroke-dashoffset="0"/></svg><b></b></div></div>
   <div class="gm-main"><div class="gm-arena"><div class="gm-plate"></div><div class="gm-hp"><em></em><i></i><span></span></div><div class="gm-bwrap"><div class="gm-boss"></div><div class="gm-fx"></div><div class="gm-combo"></div></div></div>
   <div class="gm-side"><div class="gm-card blank"></div><div class="gm-info"></div></div></div></div>
   <div class="gm-ban"></div><div class="gm-ov hide"></div><div class="gm-flash"></div><canvas class="gm-cf"></canvas></div>`;
  this.root=this.host.querySelector('.gm');this.boss=this.q('.gm-boss')}
 name(c){return this.g?.st.find(x=>x.c===c)?.n||'#'+(c+1)}
 setHP(v,mx){const p=mx?Math.max(0,Math.min(100,100*v/mx)):0,hp=this.q('.gm-hp');hp.querySelector('i').style.width=p+'%';hp.querySelector('em').style.width=p+'%';hp.classList.toggle('mid',p<=50&&p>20);hp.classList.toggle('low',p<=20);hp.querySelector('span').textContent=`${fmtN(Math.max(0,Math.round(v)))} / ${fmtN(mx)}`}
 hearts(n){this.q('.gm-hearts').innerHTML=[0,1,2].map(i=>`<i class="${i<n?'':'off'}">❤️</i>`).join('')}
 update(g){
  const p=this.g;
  if(!this.root||!this.root.isConnected||!p||p.run!==g.run){this.g=g;this.mount()}else this.g=g;
  const key=g.run+':'+g.qi;if('img' in g.q)this.imgs[key]={img:g.q.img,oi:g.q.oi||[]};
  if(this.bi!==g.bi){this.bi=g.bi;this.boss.innerHTML=bossLive(g.bi);this.q('.gm-plate').innerHTML=`${esc(T('b'+(g.bi%5)))}<span>${esc(T('lvl',g.lv))}</span>`}
  this.boss.classList.toggle('rage',!!g.rage&&!(this.anim&&g.atk?.rage));
  this.setMusic(!!g.mu&&/^(ask|atk|res|bomb)$/.test(g.ph),!!g.rage);
  this.q('.gm-qn').textContent=T('q',g.qi+1,g.nq);
  this.q('.gm-btag').innerHTML=g.bomb&&g.ph!=='intro'?`<span class="gm-bomb-tag">💣 ×2</span>`:'';
  if(!this.anim){this.hearts(g.he);this.setHP(g.hp,g.mx)}
  // tiempo
  if(g.ph==='ask'&&g.lm!=null){const ne=Date.now()+g.lm;if(this.qkey!==key||!this.tEnd||Math.abs(ne-this.tEnd)>1500)this.tEnd=ne}else this.tEnd=0;
  this.q('.gm-timer').classList.toggle('hide',!(g.ph==='ask'&&g.lm!=null));
  this.root.dataset.ph=g.ph;const phChanged=this.ph!==g.ph||this.qkey!==key;const prevPh=this.ph;this.ph=g.ph;this.qkey=key;
  if(g.ph==='intro'){if(phChanged)this.intro(g);return}
  this.q('.gm-ov').classList.add('hide');
  if(prevPh==='intro'&&phChanged){this.boss.classList.remove('enter');void this.boss.offsetWidth;this.boss.classList.add('enter');this.snd('roar');setTimeout(()=>this.roar(),400)}
  if(g.ph==='bomb'){if(phChanged){this.q('.gm-card').className='gm-card blank';this.q('.gm-card').innerHTML='💣';this.q('.gm-info').innerHTML='';this.banner(`<span class="bm">💣</span>${esc(T('bombT'))}<small>${esc(T('bombS'))}</small>`,'#dc2626',2.5);this.snd('alarm')}return}
  if(phChanged||g.ph==='atk'&&this.atkId!==g.atk?.id)this.card(g);
  if(g.ph==='ask')this.askInfo(g,phChanged);
  if(g.ph==='atk'&&g.atk&&this.atkId!==g.atk.id){this.atkId=g.atk.id;this.attack(g)}
  if(g.ph==='res'&&!this.anim)this.resInfo(g);
  if(g.ph==='end'&&!this.anim&&!this.ended)this.end(g);
 }
 card(g){
  const im=this.imgs[g.run+':'+g.qi]||{},L=LET.slice(0,g.q.o.length),t=g.q.t||'',rv=!!g.q.c;
  const el=this.q('.gm-card');el.className='gm-card';
  el.innerHTML=`<div class="gm-qt ${t.length>160?'xlong':t.length>80?'long':''}">${esc(t)}</div>${im.img?`<img class="gm-img" src="${im.img}" alt="">`:''}
  <div class="gm-opts ${rv?'rv':''}">${L.map((l,j)=>`<div class="gm-opt ${rv&&l===g.q.c?'ok':''}" style="--c:${COL[l]}"><b>${l}</b><span>${esc(g.q.o[j]||'')}</span>${im.oi?.[j]?`<img src="${im.oi[j]}" alt="">`:''}</div>`).join('')}</div>`}
 askInfo(g,fresh){
  const inf=this.q('.gm-info'),n=g.st.length,k=g.ans.length,set=new Set(g.ans);
  if(fresh||!inf.querySelector('.gm-chips')){inf.innerHTML=`<div class="gm-st">✋ <span class="rd"></span></div><div class="gm-bar"><i></i></div><div class="gm-chips">${g.st.map(s=>`<span class="gm-chip" data-c="${s.c}">${esc(s.n)}</span>`).join('')}</div>`;this.seen=new Set()}
  inf.querySelector('.rd').innerHTML=k>=n&&n?esc(T('allIn')):`${esc(T('ready',k,n))} <small>· ${esc(T('raise'))}</small>`;
  inf.querySelector('.gm-bar i').style.width=(n?100*k/n:0)+'%';
  let nw=0;inf.querySelectorAll('.gm-chip').forEach(ch=>{const c=+ch.dataset.c,on=set.has(c);ch.classList.toggle('on',on);if(on&&!this.seen.has(c)){this.seen.add(c);ch.classList.add('new');nw++}});
  if(nw&&!fresh&&!this.ctl)this.snd('pop')}
 resInfo(g){
  const a=g.atk;if(!a)return;const inf=this.q('.gm-info'),sum=a.from-a.to;
  inf.innerHTML=`<div class="gm-big"><div class="ok"><b>✓ ${a.ok}</b><small>${esc(a.ok===1?T('hits1',a.n):T('hits',a.ok,a.n))}</small></div><div class="dm"><b>${sum?'−'+fmtN(sum):'0'}</b><small>${esc(T('dmgL'))}</small></div></div>
   ${a.ok?'':`<div class="gm-st">😈 ${esc(T('noHit'))}</div>`}
   ${g.fire.length?`<div class="gm-st">🔥 ${esc(T('fire'))}</div><div class="gm-chips">${g.fire.map(([c,k])=>`<span class="gm-chip fire">🔥 ${esc(this.name(c))} ×${k}</span>`).join('')}</div>`:''}
   ${g.top?.length?`<div class="gm-st">🏅 ${esc(T('top'))}</div><div class="gm-top5">${g.top.map(([c,d],i)=>`<div><i>${['🥇','🥈','🥉','4','5'][i]}</i><span>${esc(this.name(c))}</span><b>${fmtN(d)}</b></div>`).join('')}</div>`:''}`}
 banner(html,col='#dc2626',dur=2.2){const b=this.q('.gm-ban');b.innerHTML=`<div style="--bc:${col};--bd:${dur}s">${html}</div>`;clearTimeout(this.banT);this.banT=setTimeout(()=>{if(this.root)b.innerHTML=''},dur*1000)}
 flash(col,ms=500){this.q('.gm-flash').animate([{background:col,opacity:.75},{background:col,opacity:0}],{duration:ms,easing:'ease-out'})}
 shake(px=12){if(A.prefs.rm)return;this.root.animate([0,1,2,3,4,5,6].map(i=>({transform:i===6?'none':`translate(${(i%2?1:-1)*px*(1-i/7)}px,${(i%3-1)*px/3}px)`})),{duration:450})}
 roar(){this.boss.classList.remove('roar');void this.boss.offsetWidth;this.boss.classList.add('roar')}
 intro(g){
  const ov=this.q('.gm-ov');ov.className='gm-ov';const story=T('s'+(g.bi%5));
  ov.innerHTML=`<div class="gm-ovb"><div class="gm-ovboss enter"><div class="bf">${img(bossURL(g.bi))}</div></div><div><div class="gm-kick">${esc(T('mission'))} · ${esc(T('lvl',g.lv))}</div><h1>${esc(T('b'+(g.bi%5)))}</h1><p><span class="gm-ty"></span></p>
   <div class="gm-tags"><span>❤️ ${esc(T('life',fmtN(g.mx)))}</span><span>📝 ${esc(T('qs',g.nq))}</span><span>🦸 ${esc(T('heroes',g.st.length))}</span></div>${this.ctl?'':`<div class="gm-wait">${esc(T('wait'))}</div>`}</div></div>`;
  this.snd('drum');setTimeout(()=>this.snd('roar'),900);
  const ty=ov.querySelector('.gm-ty'),tok=this.tok;let i=0;ty.classList.add('gm-typing');
  const step=()=>{if(this.tok!==tok||!ty.isConnected)return;i+=2;ty.textContent=story.slice(0,i);if(i<story.length)setTimeout(step,28);else ty.classList.remove('gm-typing')};setTimeout(step,700)}
 shoot(c,d,f,i,crit,fire){
  const fx=this.q('.gm-fx'),r=fx.getBoundingClientRect(),br=this.boss.getBoundingClientRect();
  const tx=br.left-r.left+br.width*(.3+Math.random()*.4),ty=br.top-r.top+br.height*(.3+Math.random()*.38);
  const sx=r.width*(.1+Math.random()*.8),sy=r.height+20;
  const orb=document.createElement('div');orb.className='gm-orb'+(fire?' f':'');orb.style.left=tx+'px';orb.style.top=ty+'px';fx.appendChild(orb);
  const an=orb.animate([{transform:`translate(${sx-tx}px,${sy-ty}px) scale(.6)`},{transform:'translate(0,0) scale(1.2)'}],{duration:260,easing:'cubic-bezier(.4,0,.8,.6)'});
  an.onfinish=()=>{orb.remove();if(!this.root)return;
   const el=document.createElement('div');el.className='gm-dmg'+(crit?' crit':'');el.style.left=tx+'px';el.style.top=ty+'px';
   el.innerHTML=`${crit?`<em>${esc(T('crit'))}</em>`:''}−${d}<small>${fire?'🔥 ':''}${esc(this.name(c))}</small>`;fx.appendChild(el);setTimeout(()=>el.remove(),1000);
   if(!A.prefs.rm)this.boss.animate([{transform:'none',filter:'none'},{transform:'translate(-2%,1%) scale(.97)',filter:'brightness(2.4)'},{transform:'translate(2%,-1%)',filter:'brightness(1.4)'},{transform:'none',filter:'none'}],{duration:crit?320:200});
   this.snd(crit?'crit':'hit',i);if(crit){this.flash('#fde047',260);this.shake(6)}}}
 async attack(g){
  const a=g.atk,tok=++this.tok,ok=()=>this.tok===tok&&this.root;this.anim=true;
  let hp=a.from;this.setHP(hp,g.mx);this.hearts(a.ctr?g.he+1:g.he);
  if(a.rage)this.boss.classList.remove('rage');
  const combo=this.q('.gm-combo');this.q('.gm-info').innerHTML=`<div class="gm-st">⚔️ ${esc(T('feed'))}</div><div class="gm-chips gm-feed"></div>`;const feed=this.q('.gm-feed');
  await sleep(650);if(!ok())return;
  const st=stepOf(a.hits.length);
  for(let i=0;i<a.hits.length;i++){const [c,d,f]=a.hits[i];this.shoot(c,d,f,i,f&1,f&2);
   setTimeout(()=>{if(!ok())return;hp=Math.max(0,hp-d);this.setHP(hp,g.mx);const ch=document.createElement('span');ch.className='gm-chip on new'+(f&2?' fire':'');ch.textContent=`${f&2?'🔥':'⚔️'} ${this.name(c)} −${d}`;feed.appendChild(ch)},260);
   if(i>=1){combo.innerHTML=`×${i+1}<small>${esc(T('combo'))}</small>`;combo.classList.add('on');combo.animate([{transform:'rotate(-8deg) scale(1.35)'},{transform:'rotate(-8deg) scale(1)'}],{duration:180})}
   await sleep(st);if(!ok())return}
  await sleep(600);if(!ok())return;combo.classList.remove('on');this.setHP(a.to,g.mx);
  if(!a.hits.length){this.boss.classList.add('laugh');this.snd('laugh');await sleep(1200);if(!ok())return;this.boss.classList.remove('laugh')}
  if(a.ctr&&a.to>0){this.banner(`${esc(T('ctr'))}<small>${esc(T('ctrS'))}</small>`,'#7f1d1d',1.9);this.roar();this.snd('roar');
   this.boss.animate([{transform:'none'},{transform:'scale(1.4) translateY(8%)'},{transform:'none'}],{duration:700,easing:'ease-in-out'});
   await sleep(420);if(!ok())return;this.flash('#dc2626',700);this.shake(18);this.snd('boom');A.buzz([120,60,120]);
   this.hearts(g.he);const hs=this.q('.gm-hearts').children[g.he];hs?.classList.add('brk');setTimeout(()=>this.snd('heart'),300);
   await sleep(1480);if(!ok())return}
  else if(a.ctr)await sleep(1900);
  if(a.rage){this.banner(`😡 ${esc(T('rage'))}<small>${esc(T('rageS'))}</small>`,'#b91c1c',1.7);this.boss.classList.add('rage');this.roar();this.snd('roar');this.shake(10);await sleep(1700);if(!ok())return}
  this.anim=false;const cur=this.g;this.hearts(cur.he);this.setHP(cur.hp,cur.mx);
  if(cur.ph==='res'||cur.ph==='atk')this.resInfo(cur);
  if(cur.ph==='end')this.end(cur)}
 async end(g){
  if(this.ended)return;this.ended=true;const e=g.end,tok=this.tok,ok=()=>this.tok===tok&&this.root;if(!e)return;
  this.q('.gm-timer').classList.add('hide');
  if(this.atkId!==g.atk?.id&&g.atk){this.atkId=g.atk.id;this.card(g);this.resInfo(g)}
  if(e.win){this.boss.classList.add('dead');this.snd('boom');this.shake(16);
   setTimeout(()=>{if(!ok())return;this.flash('#ffffff',600);const r=this.root.getBoundingClientRect(),b=this.boss.getBoundingClientRect();confetti(this.q('.gm-cf'),'burst',(b.left+b.width/2-r.left)/r.width,(b.top+b.height/2-r.top)/r.height)},700);
   await sleep(1700)}
  else{this.boss.classList.add('laugh');this.snd('laugh');await sleep(900);if(!ok())return;this.boss.classList.remove('laugh');this.boss.classList.add('flee');await sleep(1500)}
  if(!ok())return;
  const ov=this.q('.gm-ov');ov.className='gm-ov fin'+(e.win?' won':'');const bn=T('b'+(g.bi%5));
  const pct=Math.round(100*e.dmg/Math.max(1,g.mx));
  ov.innerHTML=`<div style="text-align:center;max-width:92cqw">${sceneHTML(e.win,g.bi)}<div class="gm-kick">${e.win?'🏆':'💨'} ${esc(T('mission'))} · ${esc(T('lvl',g.lv))}</div><h1>${esc(e.win?T('win'):T('lose'))}</h1>
   <p style="margin-left:auto;margin-right:auto">${esc(e.win?T('winS',bn):e.why==='he'?T('loseH'):T('loseS',pct))}</p>
   <div class="gm-stats"><div class="gm-stat"><i>👑</i><b>${e.mvp?esc(this.name(e.mvp[0])):'—'}</b><small>${esc(T('mvp'))}${e.mvp?' · '+fmtN(e.mvp[1]):''}</small></div>
   <div class="gm-stat"><i>🔥</i><b>${e.best?esc(this.name(e.best[0]))+' ×'+e.best[1]:'—'}</b><small>${esc(T('best'))}</small></div>
   <div class="gm-stat"><i>⚔️</i><b>${fmtN(e.dmg)}</b><small>${esc(T('total'))} · ${pct} %</small></div>
   <div class="gm-stat"><i>🎯</i><b>${e.acc} %</b><small>${esc(T('acc'))}</small></div></div>
   <div class="gm-nextb">${e.next?esc(T('nextBoss',T('b'+(e.next.bi%5)),e.next.lv)):esc(T('same'))}</div></div>`;
  if(e.win){this.snd('win');confetti(this.q('.gm-cf'),'rain')}else this.snd('lose')}
 tick(){
  if(!this.root||!this.g||this.g.ph!=='ask'||!this.tEnd)return;
  const left=Math.max(0,this.tEnd-Date.now()),sec=Math.ceil(left/1000),tt=(this.g.tt||30)*1000,tm=this.q('.gm-timer');
  if(sec===this.lastSec)return;this.lastSec=sec; // solo se toca la pantalla una vez por segundo
  tm.querySelector('b').textContent=sec;tm.querySelector('.fg').style.strokeDashoffset=String(119.4*(1-Math.min(1,sec*1000/tt)));
  const warn=sec<=(this.g.bomb?10:5);tm.classList.toggle('warn',warn&&sec>0);if(warn&&sec>0)this.snd('tick',sec<=3)}
}

/* ---------- Partida (equipo del docente) ---------- */
let G=null,view=null,camOn=false,camNap=null;
const later=(fn,ms)=>{const run=G?.run;const id=setTimeout(()=>{if(G&&G.run===run)fn()},ms);G?.timers.push(id);return id};
function build(withImg){
 const q=G.qs[G.qi],L=A.qL(q),rv=G.ph==='atk'||G.ph==='res'||G.ph==='end';
 const out={v:1,mu:G.mu,run:G.run,ph:G.ph,lv:G.lv,bi:G.bi,hp:G.hp,mx:G.mx,he:G.he,qi:G.qi,nq:G.nq,bomb:G.qi===G.bombQi,rage:G.rage,
  q:{t:A.t(q.text||''),o:L.map((_,j)=>A.t(q.opts?.[j]||'')),c:rv?q.correct:null},
  st:G.st,ans:G.order.slice(),lm:G.ph==='ask'&&G.tEnd?Math.max(0,G.tEnd-Date.now()):null,tt:G.tt,atk:G.atk,end:G.end||null,
  top:Object.entries(G.dmg).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([c,d])=>[+c,d]),
  fire:G.st.filter(s=>(G.streak[s.c]||0)>=3).map(s=>[s.c,G.streak[s.c]]).sort((a,b)=>b[1]-a[1]).slice(0,8)};
 if(withImg){out.q.img=q.image||'';out.q.oi=(q.optImages||[]).slice(0,L.length)}
 return out}
function push(){
 if(!G)return;const g=build(true);view?.update(g);
 try{A.projectorChannel?.postMessage({type:'game',g})}catch(e){}
 if(A.remote.conn?.open)A.sendRemote();
 drawCtl()}
function payload(){if(!G)return null;const key='g:'+G.run+':'+G.qi,wi=A.remote.liveKey!==key;if(wi)A.remote.liveKey=key;return build(wi)}
function canScan(){return !!G}
/* Ahorro de cámara: solo se analiza con la pregunta abierta. Fuera de ella la cámara «duerme» (sin imágenes, se reanuda al instante)
   y, si pasan 15 s sin pregunta, se apaga del todo. Con la app en segundo plano también se apaga. */
function ensureCam(){clearTimeout(camNap);camNap=null;if(document.hidden)return;if(camOn&&A.resumeCamera())return;camOn=true;A.startCamera()}
function restCam(){if(!camOn)return;A.pauseCamera();clearTimeout(camNap);camNap=setTimeout(()=>{camNap=null;if(G&&G.ph!=='ask'&&camOn){A.stopCamera();camOn=false}},15000)}
function offCam(){clearTimeout(camNap);camNap=null;if(camOn){A.stopCamera();camOn=false}}
function onVis(){if(!G)return;if(document.hidden)offCam();else if(G.ph==='ask')ensureCam()}
/* Ritmo del escaneo: nada fuera de la pregunta ni cuando ya respondieron todos; sin tarjetas a la vista, ~1,5 lecturas/s. */
function want(dt){if(!G||G.ph!=='ask'||G.order.length>=G.st.length)return false;return Date.now()-G.seenAt<4000||dt>=700}
function register(card,ans){
 if(!G||G.ph!=='ask'||G.resp[card]||!G.byCard.has(card)||!G.L.includes(ans))return false;
 G.resp[card]=ans;G.order.push(card);A.buzz(35);if(A.prefs.sound)A.play('tick');
 if(G.order.length>=G.st.length){later(attack,1400)}
 push();return true}
function scan(id,w,h,ctx){
 ctx.clearRect(0,0,w,h);if(!G||G.ph!=='ask')return;let ms=[];try{ms=A.detect(id)}catch(e){return}
 const need=+A.scanPrefs.confirm||3,run=++G.runs,seen=new Set();ctx.lineWidth=Math.max(4,w/160);
 for(const m of ms){if(!Number.isInteger(m.id)||!G.byCard.has(m.id)||seen.has(m.id))continue;seen.add(m.id);G.seenAt=Date.now();
  const a=A.answerFromCorners(m.corners),okL=G.L.includes(a),p=G.track.get(m.id),k=p&&p.a===a&&p.r>=run-2?p.k+1:1;G.track.set(m.id,{a,k,r:run});
  if(okL&&!G.resp[m.id]&&k>=need)register(m.id,a);
  const locked=!!G.resp[m.id];ctx.strokeStyle=locked?'#4ade80':okL?'#facc15':'#f87171';ctx.beginPath();m.corners.forEach((pt,j)=>j?ctx.lineTo(pt.x,pt.y):ctx.moveTo(pt.x,pt.y));ctx.closePath();ctx.stroke()}
 const cn=$('gmCn');if(cn)cn.textContent=`${G.order.length}/${G.st.length}`}
function beginAsk(){
 const q=G.qs[G.qi];G.L=A.qL(q);G.ph='ask';G.resp={};G.order=[];G.track.clear();G.atk=null;G.seenAt=0;
 const secs=G.qi===G.bombQi?20:G.time;G.tt=secs||0;G.tEnd=secs?Date.now()+secs*1000:0;push();ensureCam()}
function attack(){
 if(!G||G.ph!=='ask')return;G.tEnd=0;
 const q=G.qs[G.qi],bomb=G.qi===G.bombQi,n=G.order.length;
 if(!G.played&&n&&n<G.st.length){const mx=Math.max(3,Math.round(n*G.nq*G.k));G.mx=G.hp=mx} // el jefe se ajusta a los presentes
 const hits=[];const okSet=new Set();
 for(const c of G.order)if(G.resp[c]===q.correct){okSet.add(c);const s=G.streak[c]=(G.streak[c]||0)+1;let d=1,f=0;if(Math.random()<.15){d*=2;f|=1}if(bomb)d*=2;if(s>=3){d+=1;f|=2}
  G.dmg[c]=(G.dmg[c]||0)+d;G.bestSt[c]=Math.max(G.bestSt[c]||0,s);hits.push([c,d,f])}
 G.st.forEach(s=>{if(!okSet.has(s.c))G.streak[s.c]=0});
 G.played++;G.corr+=hits.length;G.seen+=n;
 const from=G.hp,sum=hits.reduce((x,h)=>x+h[1],0),to=Math.max(0,from-sum);G.hp=to;
 const ctr=to>0&&(n===0||hits.length/n<.5);if(ctr)G.he--;
 const rage=!G.rage&&to>0&&to<=G.mx/2&&G.he>0;if(rage)G.rage=true;
 G.atk={id:++G.aid,hits,ok:hits.length,n:Math.max(n,hits.length),ctr,from,to,rage};G.ph='atk';push();restCam();
 later(()=>{if(G.hp<=0||G.he<=0||G.qi>=G.nq-1)finish();else{G.ph='res';push()}},durOf(G.atk))}
function finish(){
 const win=G.hp<=0,top=(o)=>Object.entries(o).sort((a,b)=>b[1]-a[1])[0];const dm=top(G.dmg),bs=top(G.bestSt);
 G.end={win,mvp:dm?[+dm[0],dm[1]]:null,best:bs&&bs[1]>=2?[+bs[0],bs[1]]:null,dmg:G.mx-G.hp,acc:G.seen?Math.round(100*G.corr/G.seen):0,why:win?'':G.he<=0?'he':'q',next:null};
 if(win){const cid=G.cid,nl=G.lv+1,bi=G.bi;lsSet(d=>{d.lv=d.lv||{};d.lv[cid]=nl;d.won=d.won||{};d.won[cid]=d.won[cid]||{};d.won[cid][bi]=(d.won[cid][bi]||0)+1});const nb=nextBoss(cid,bi);lsSet(d=>{d.boss=d.boss||{};if(d.boss[cid]!=='r')d.boss[cid]=nb});G.end.next={bi:nb,lv:nl}}
 G.ph='end';push();offCam()}
function nextQ(){if(!G||G.ph!=='res')return;G.qi++;if(G.qi===G.bombQi){G.ph='bomb';G.atk=null;push();ensureCam();later(beginAsk,2700)}else beginAsk()}

function newGame(c,q,o){
 const qs0=q.questions.filter(A.isGraded),qs=o.rand?A.shuffled(qs0):qs0.slice();
 const st=c.students.slice().sort((a,b)=>a.card-b.card).map(s=>({c:s.card,n:short(s.name)}));
 const lv=lvOf(c.id),k=.65+.12*Math.min(lv-1,6),N=st.length,Q=qs.length,mx=Math.max(3,Math.round(N*Q*k));
 return{run:Math.floor(Math.random()*1e9),cid:c.id,qid:q.id,o,lv,bi:o.bi==='r'||o.bi==null?Math.floor(Math.random()*5):+o.bi,k,mu:ls().music!==false,st,byCard:new Set(st.map(s=>s.c)),qs,nq:Q,qi:0,ph:'intro',hp:mx,mx,he:3,
  resp:{},order:[],L:[],streak:{},bestSt:{},dmg:{},corr:0,seen:0,played:0,bombQi:o.bomb&&Q>=2?1+Math.floor(Math.random()*(Q-1)):-1,time:+o.time||0,tt:0,tEnd:0,atk:null,aid:0,rage:false,track:new Map(),runs:0,timers:[]}}
function onHello(e){if(e.data?.type==='gameHello'&&G)push()}
let clock=null;
function play(c,q,o){
 injectCSS();clearGame(false);
 G=newGame(c,q,o);
 const root=document.createElement('div');root.id='gameRoot';root.className='gm-wrap';root.setAttribute('translate','no');
 root.innerHTML=`<div id="gmStage" style="flex:1;min-height:0;position:relative"></div><div class="gm-ctl"><div class="gm-cam" id="cam" title="${esc(T('cam'))}"><video id="video" playsinline autoplay muted></video><canvas id="overlay"></canvas><span class="off">📷 ${esc(T('cam'))}</span><span class="cn" id="gmCn"></span></div><div class="gm-btns" id="gmBtns"></div></div>`;
 document.body.appendChild(root);
 $('cam').onclick=()=>{if(!$('cam').classList.contains('live')&&G?.ph==='ask'){offCam();ensureCam();return}$('cam').classList.toggle('big')};
 view=new View($('gmStage'),true);
 A.projectorChannel?.addEventListener('message',onHello);document.addEventListener('visibilitychange',onVis);
 clock=setInterval(()=>{if(G&&G.ph==='ask'&&G.tEnd&&Date.now()>=G.tEnd)attack()},250);
 try{if(location.hash!=='#/juego/jugar')history.pushState(null,'','#/juego/jugar')}catch(e){}
 A.cleanup=()=>clearGame(true);
 push()}
function clearGame(full){
 if(G)G.timers.forEach(clearTimeout);const had=!!G;G=null;clearInterval(clock);
 A.projectorChannel?.removeEventListener('message',onHello);document.removeEventListener('visibilitychange',onVis);
 offCam();
 view?.destroy();view=null;$('gameRoot')?.remove();A.closeModal();
 if(had){try{A.projectorChannel?.postMessage({type:'game',g:null})}catch(e){}if(A.remote.conn?.open)A.sendRemote(true)}
 if(full)A.leaveFullscreen()}
function exitGame(){A.ask(T('exitQ'),T('exitT'),T('exit'),true).then(ok=>{if(!ok)return;clearGame(true);try{history.replaceState(null,'','#/juego')}catch(e){}A.cleanup=null;setup()})}
function manual(){
 if(!G||G.ph!=='ask')return;const left=G.st.filter(s=>!G.resp[s.c]);
 const m=A.modal(`<h3>${esc(T('manT'))}</h3><p class="muted small" style="margin:6px 0 12px">${esc(T('manP'))}</p><div class="manual" style="display:grid;grid-template-columns:1fr repeat(${G.L.length},48px);gap:8px"><select class="field" id="gmMs">${left.map(s=>`<option value="${s.c}">${s.c+1}. ${esc(s.n)}</option>`).join('')}</select>${G.L.map(a=>`<button class="bg-${a}" data-ma="${a}">${a}</button>`).join('')}</div><div class="acts"><button class="btn outline" data-x>${esc(A.tr('Cerrar'))}</button></div>`);
 m.querySelector('[data-x]').onclick=A.closeModal;
 m.querySelectorAll('[data-ma]').forEach(b=>b.onclick=()=>{const c=+m.querySelector('#gmMs').value;if(register(c,b.dataset.ma))A.closeModal();else A.toast(T('taken'))})}
const I={x:A.ic('x'),cam:A.ic('camera'),hand:A.ic('edit'),next:A.ic('right'),proj:A.ic('proj'),again:A.ic('refresh')};
function drawCtl(){
 const b=$('gmBtns');if(!b||!G)return;const ph=G.ph;let h='';
 h+=`<button class="gm-bt ic" id="gmX" aria-label="${esc(T('exit'))}" title="${esc(T('exit'))}">${I.x}</button>`;
 if(!A.isPhone())h+=`<button class="gm-bt ic" id="gmP" aria-label="${esc(T('openWin'))}" title="${esc(T('openWin'))}">${I.proj}</button>`;
 h+=`<button class="gm-bt ic ${G.mu?'on':''}" id="gmMu" aria-label="${esc(T('music'))}" title="${esc(T('music'))}">${G.mu?'🎵':'🔇'}</button>`;
 if(ph==='ask')h+=`<button class="gm-bt" id="gmM">${I.hand}<span class="tx">${esc(T('manual'))}</span></button>`;
 h+=`<span style="flex:1"></span>`;
 if(ph==='intro')h+=`<button class="gm-bt pri" id="gmGo">⚔️ <span class="tx">${esc(T('go'))}</span></button>`;
 if(ph==='ask')h+=`<button class="gm-bt pri" id="gmA">⚔️ <span class="tx">${esc(T('atk'))}</span></button>`;
 if(ph==='atk'||ph==='bomb')h+=`<button class="gm-bt pri" disabled>⚔️ <span class="tx">${esc(T('atk'))}</span></button>`;
 if(ph==='res')h+=`<button class="gm-bt pri" id="gmN"><span class="tx">${esc(T('next'))}</span> ${I.next}</button>`;
 if(ph==='end')h+=`<button class="gm-bt pri" id="gmR">${I.again} <span class="tx">${esc(T('again'))}</span></button>`;
 b.innerHTML=h;
 const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};
 on('gmX',exitGame);on('gmP',()=>{if(!A.openProjector())A.toast(A.tr('El navegador bloqueó la ventana. Permite las ventanas emergentes.'));else A.toast(T('winHelp'))});
 on('gmM',manual);on('gmA',attack);on('gmN',nextQ);
 on('gmGo',()=>{if(G.ph==='intro'){G.qi=0;beginAsk()}});
 on('gmR',()=>{const c=A.getClass(G.cid),q=A.getQuiz(G.qid),o={...G.o,bi:bossSel(G.cid)};if(c&&q)play(c,q,o)});
 on('gmMu',()=>{G.mu=!G.mu;lsSet(d=>{d.music=G.mu});push()});
 const cn=$('gmCn');if(cn)cn.textContent=ph==='ask'?`${G.order.length}/${G.st.length}`:''}

/* ---------- Pantalla de preparación ---------- */
function setup(){
 injectCSS();const S=A.S,saved=ls();
 let cid=A.todayClass()?.id,o=Object.assign({time:30,bomb:true,rand:false},saved.opt||{});delete o.bi;
 const okQ=q=>q.questions.some(A.isGraded);
 let qid=saved.quiz;if(!A.getQuiz(qid)||!okQ(A.getQuiz(qid)))qid=(A.getQuiz(S.last.quizId)&&okQ(A.getQuiz(S.last.quizId)))?S.last.quizId:S.quizzes.find(okQ)?.id;
 let bsel=bossSel(cid),projOpen=false;
 const draw=()=>{
  if(A.screen!=='juego')return;
  const c=A.getClass(cid),q=A.getQuiz(qid),lv=c?lvOf(c.id):1,qs=S.quizzes.filter(okQ),won=c?wonOf(c.id):{},nWon=Object.keys(won).length,rnd=bsel==='r';
  const ready=c&&c.students.length&&q&&okQ(q);
  const sw=(id,on,t,d)=>`<div class="setrow"><div class="grow"><b style="color:var(--ink)">${esc(t)}</b><div class="muted small">${esc(d)}</div></div><button class="switch ${on?'on':''}" id="${id}" role="switch" aria-checked="${on}" aria-label="${esc(t)}"></button></div>`;
  A.$('app').innerHTML=`${A.topbar('Modo Juego','#/')}
  <div class="gmhero" translate="no"><div class="hb ${rnd?'mys':''}">${img(bossURL(rnd?0:bsel))}${rnd?'<b>?</b>':''}</div><div><span class="k">${esc(T('heroT'))} · ${esc(T('lvl',lv))}</span><h2>${esc(rnd?T('rndN'):T('b'+bsel))}</h2><p>${esc(T('heroP'))}</p></div></div>
  ${A.classSel(cid,'','1. Clase')}
  ${c&&!c.students.length?`<p class="msg">${esc(T('needSt'))}</p>`:''}
  <h2 class="sec" translate="no">${esc(T('quiz'))}</h2><div class="stack" translate="no">${qs.length?qs.map(x=>{const n=x.questions.filter(A.isGraded).length;return `<button class="pick ${x.id===qid?'on':''}" data-q="${x.id}"><div class="radio"></div><div class="grow"><b style="color:var(--ink)">${esc(x.title)}</b><div class="muted small">${esc(n===1?T('nq1'):T('nq',n))}</div></div>${A.ic('clip')}</button>`}).join(''):`<div class="card empty">${esc(T('noQuiz'))}<div style="margin-top:12px"><button class="btn light sm" data-go="#/cuestionarios">${esc(T('mkQuiz'))}</button></div></div>`}</div>
  <h2 class="sec" translate="no">${esc(T('boss'))}</h2>
  <div class="gmbosses" translate="no">${[0,1,2,3,4].map(i=>`<button class="gmb ${bsel===i?'on':''}" data-b="${i}"><span class="bi">${img(bossURL(i))}</span><span class="bn">${esc(T('b'+i))}</span>${won[i]?`<span class="bw">🏆${won[i]>1?' ×'+won[i]:''}</span>`:''}</button>`).join('')}<button class="gmb ${rnd?'on':''}" data-b="r"><span class="bi rq">🎲</span><span class="bn">${esc(T('rnd'))}</span></button></div>
  <p class="gmwon" translate="no">🏆 ${esc(T('won',nWon))}</p>
  <h2 class="sec" translate="no">${esc(T('opts4'))}</h2>
  <div class="card" translate="no" style="padding-top:6px;padding-bottom:6px">
   <div style="padding:12px 0 14px;border-bottom:1px solid var(--line)"><b style="color:var(--ink);display:block;margin-bottom:10px">⏱️ ${esc(T('time'))}</b><div class="seg seg4 gmt">${[0,20,30,45].map(v=>`<button type="button" data-t="${v}" class="${+o.time===v?'on':''}">${v?v+' s':esc(T('none'))}</button>`).join('')}</div></div>
   ${sw('gmSwB',o.bomb,T('bomb'),T('bombD'))}${sw('gmSwR',o.rand,T('rand'),T('randD'))}
  </div>
  <details class="tune gmproj" id="gmProj" ${projOpen?'open':''} translate="no"><summary>${A.ic('proj')} ${esc(T('projO'))}</summary><div style="padding:0 16px 16px">
   ${A.isPhone()?'':`<button class="btn light block sm" id="gmWin">${A.ic('ext')} ${esc(T('openWin'))}</button><p class="muted small" style="margin:8px 0 0;text-align:center">${esc(T('winHelp'))}</p>`}
   <div id="remoteWrap" style="margin-top:12px"></div></div></details>
  <button class="btn block gmgo" id="gmStart" style="margin-top:22px" ${ready?'':'disabled'} translate="no">🎮 ${esc(T('start'))}</button>
  <p class="gmsafe" translate="no">${esc(T('safe'))}</p>`;
  A.wireClassSel(cid,id=>{cid=id;bsel=bossSel(cid);draw()});
  document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{qid=b.dataset.q;draw()});
  document.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{bsel=b.dataset.b==='r'?'r':+b.dataset.b;if(c)lsSet(d=>{d.boss=d.boss||{};d.boss[c.id]=bsel});draw()});
  document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{o.time=+b.dataset.t;draw()});
  $('gmSwB').onclick=()=>{o.bomb=!o.bomb;draw()};$('gmSwR').onclick=()=>{o.rand=!o.rand;draw()};
  $('gmProj').ontoggle=e=>{projOpen=e.target.open};
  $('gmWin')&&($('gmWin').onclick=()=>{if(!A.openProjector())A.toast(A.tr('El navegador bloqueó la ventana. Permite las ventanas emergentes.'))});
  A.remoteUI();
  $('gmStart').onclick=()=>{if(!ready)return;lsSet(d=>{d.opt=o;d.quiz=qid});A.enterFullscreen();play(c,q,{...o,bi:bsel})};
 };
 draw();
}

/* ---------- Lado proyector / otra pantalla ---------- */
let dview=null;
function show(host,g){if(!dview||dview.host!==host||!dview.root?.isConnected){dview?.destroy();injectCSS();dview=new View(host,false)}dview.update(g)}
function hide(){dview?.destroy();dview=null}

window.CQGame={setup,scan,canScan,want,payload,show,hide,active:()=>!!G};
})();
