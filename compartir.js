/* cuquiz · Compartir un cuestionario con otro docente. Se carga solo al entrar.
   Solo viaja el cuestionario (título y preguntas): nunca clases, estudiantes ni resultados.
   Corto y sin imágenes: va completo dentro del QR, sin internet. Largo o con imágenes subidas: directo de celular a celular (PeerJS). */
(()=>{
'use strict';
const A=window.CQ;if(!A)return;
const TX={
es:{share:'Compartir por QR',recv:'Recibir cuestionario',only:'Solo se comparte el cuestionario, con sus respuestas correctas. Tus estudiantes y notas no se envían.',how:'El otro docente abre cuquiz → Cuestionarios → Recibir y apunta a este QR. También sirve la cámara de su celular.',off:'Todo el cuestionario va dentro de este QR. No necesita internet.',on:'Este cuestionario es largo o tiene imágenes subidas, así que pasa directo de un celular al otro. Los dos necesitan internet.',onCode:'El cuestionario pasa directo de un celular al otro. Los dos necesitan internet.',keep:'Deja esta pantalla abierta hasta que termine.',useCode:'Usar un código',useQr:'Volver al QR sin internet',code:'O puede escribir este código en Recibir:',prep:'Preparando…',wait:'Esperando al otro celular…',sending:'Enviando… {0} %',sent:'Enviado ✓',sentN:'Enviado a {0} celulares ✓',cut:'Se cortó el envío. Pide que lo intente otra vez.',noNet:'No hay conexión. Revisa tu internet e inténtalo de nuevo.',retry:'Reintentar',empty:'Este cuestionario no tiene preguntas.',
 typeH:'Apunta al QR que muestra el otro docente.',orCode:'Escribir un código',scan:'Escanear QR',camNo:'No se pudo abrir la cámara. Revisa el permiso de cámara de cuquiz o escribe el código.',notCq:'Ese QR no es de un cuestionario de cuquiz.',codeL:'Código',go:'Recibir',conn:'Conectando…',getting:'Recibiendo… {0} %',bad:'El código tiene 6 caracteres.',badQr:'No se pudo leer el cuestionario. Escanea el QR otra vez.',gone:'No se encontró ese código. Revisa que la otra pantalla siga abierta.',fail:'No se pudo recibir. Revisa que la otra pantalla siga abierta y que los dos tengan internet.',got:'Te compartieron un cuestionario',q1:'1 pregunta',qn:'{0} preguntas',save:'Guardar en mis cuestionarios',no:'No guardar',saved:'Cuestionario guardado'},
en:{share:'Share by QR',recv:'Receive a quiz',only:'Only the quiz is shared, including its correct answers. Your students and grades are not sent.',how:'The other teacher opens cuquiz → Quizzes → Receive and points at this QR. Their phone camera works too.',off:'The whole quiz is inside this QR. No internet needed.',on:'This quiz is long or has uploaded images, so it goes straight from one phone to the other. Both need internet.',onCode:'The quiz goes straight from one phone to the other. Both need internet.',keep:'Keep this screen open until it finishes.',useCode:'Use a code',useQr:'Back to the offline QR',code:'Or they can type this code in Receive:',prep:'Getting ready…',wait:'Waiting for the other phone…',sending:'Sending… {0}%',sent:'Sent ✓',sentN:'Sent to {0} phones ✓',cut:'Sending was interrupted. Ask them to try again.',noNet:'No connection. Check your internet and try again.',retry:'Try again',empty:'This quiz has no questions.',
 typeH:'Point at the QR shown by the other teacher.',orCode:'Type a code',scan:'Scan QR',camNo:'The camera could not be opened. Check cuquiz’s camera permission or type the code.',notCq:'That QR is not a cuquiz quiz.',codeL:'Code',go:'Receive',conn:'Connecting…',getting:'Receiving… {0}%',bad:'The code has 6 characters.',badQr:'The quiz could not be read. Scan the QR again.',gone:'That code was not found. Check that the other screen is still open.',fail:'Could not receive it. Check that the other screen is still open and that both have internet.',got:'A quiz was shared with you',q1:'1 question',qn:'{0} questions',save:'Save to my quizzes',no:'Don’t save',saved:'Quiz saved'},
pt:{share:'Compartilhar por QR',recv:'Receber questionário',only:'Só o questionário é compartilhado, com as respostas corretas. Seus estudantes e notas não são enviados.',how:'O outro professor abre cuquiz → Questionários → Receber e aponta para este QR. A câmera do celular também serve.',off:'Todo o questionário está dentro deste QR. Não precisa de internet.',on:'Este questionário é longo ou tem imagens enviadas, por isso passa direto de um celular para o outro. Os dois precisam de internet.',onCode:'O questionário passa direto de um celular para o outro. Os dois precisam de internet.',keep:'Deixe esta tela aberta até terminar.',useCode:'Usar um código',useQr:'Voltar ao QR sem internet',code:'Ou pode digitar este código em Receber:',prep:'Preparando…',wait:'Esperando o outro celular…',sending:'Enviando… {0}%',sent:'Enviado ✓',sentN:'Enviado para {0} celulares ✓',cut:'O envio foi interrompido. Peça para tentar de novo.',noNet:'Sem conexão. Verifique sua internet e tente de novo.',retry:'Tentar de novo',empty:'Este questionário não tem perguntas.',
 typeH:'Aponte para o QR que o outro professor mostra.',orCode:'Digitar um código',scan:'Escanear QR',camNo:'Não foi possível abrir a câmera. Verifique a permissão de câmera do cuquiz ou digite o código.',notCq:'Esse QR não é de um questionário do cuquiz.',codeL:'Código',go:'Receber',conn:'Conectando…',getting:'Recebendo… {0}%',bad:'O código tem 6 caracteres.',badQr:'Não foi possível ler o questionário. Escaneie o QR de novo.',gone:'Esse código não foi encontrado. Verifique se a outra tela continua aberta.',fail:'Não foi possível receber. Verifique se a outra tela continua aberta e se os dois têm internet.',got:'Compartilharam um questionário com você',q1:'1 pergunta',qn:'{0} perguntas',save:'Salvar nos meus questionários',no:'Não salvar',saved:'Questionário salvo'}};
const T=(k,v)=>(TX[A.LANG]||TX.es)[k].replace('{0}',()=>v);
const {$,safe,ic,topbar}=A;
const ABC='ABCD',PRE='cuquiz-q-',CH='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',MAXMOD=97,PART=48000;
const nQ=n=>n===1?T('q1'):T('qn',n);

/* ===== Cuestionario limpio: lo recibido viene de afuera, así que solo pasan campos conocidos ===== */
const str=(x,n)=>(typeof x==='string'||typeof x==='number'?String(x):'').slice(0,n).trim();
const img=x=>typeof x==='string'&&/^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$|^https:\/\/[^\s"'<>`\\]{4,1000}$/.test(x)?x:'';
function clean(z){
 if(!z||!Array.isArray(z.questions))throw Error('formato');
 const questions=z.questions.slice(0,300).filter(q=>q&&typeof q==='object').map(q=>{
  const ty=q.type==='tf'||q.type==='poll'?q.type:'mc',n=ty==='tf'?2:ty==='poll'?Math.min(4,Math.max(2,Math.floor(+q.n)||4)):4,o=Array.isArray(q.opts)?q.opts:[],oi=Array.isArray(q.optImages)?q.optImages:[],g=f=>[0,1,2,3].map(j=>j<n?f(j):'');
  const r={text:str(q.text,3000),opts:ty==='tf'?['Verdadero','Falso','','']:g(j=>str(o[j],1000)),optImages:ty==='tf'?['','','','']:g(j=>img(oi[j])),correct:ty==='poll'?'':typeof q.correct==='string'&&q.correct.length===1&&ABC.slice(0,n).includes(q.correct)?q.correct:'A',image:img(q.image)};
  if(ty!=='mc')r.type=ty;if(ty==='poll')r.n=n;const tp=str(q.topic,40);if(tp&&ty!=='poll')r.topic=tp;return r});
 if(!questions.length)throw Error('vacío');
 return{title:str(z.title,80)||'cuquiz',questions}}

/* ===== Dentro del QR: lista corta → comprimida → solo números (el QR guarda números con menos puntos que letras) ===== */
const TY=['mc','tf','poll'];
const pack=z=>[z.title,...z.questions.map(q=>{const im=[q.image,...q.optImages],a=packQ(q);return im.some(Boolean)?[...a,{i:im}]:a})]; // {i}: imágenes por enlace
const packQ=q=>{const k=Math.max(0,TY.indexOf(q.type||'mc')),c=ABC.indexOf(q.correct),tp=q.topic?[q.topic]:[];return k===1?[1,q.text,c,...tp]:k===2?[2,q.text,...q.opts.slice(0,q.n)]:[0,q.text,c,...q.opts,...tp]};
const unpack=a=>({title:a[0],questions:a.slice(1).map(q=>{const x=q[q.length-1],im=x&&x.i?q.pop().i:[];return{...unpackQ(q),image:im[0],optImages:im.slice(1)}})});
const unpackQ=q=>q[0]===1?{type:'tf',text:q[1],correct:ABC[q[2]],topic:q[3]}:q[0]===2?{type:'poll',text:q[1],n:q.length-2,opts:q.slice(2)}:{text:q[1],correct:ABC[q[2]],opts:q.slice(3,7),topic:q[7]};
const DG=[0,3,5,8,10,13,15,17]; // cifras para 0 a 7 bytes
function toDigits(b){let s='';for(let i=0;i<b.length;i+=7){const c=b.subarray(i,i+7);let v=0n;for(const x of c)v=v*256n+BigInt(x);s+=String(v).padStart(DG[c.length],'0')}return s}
function fromDigits(s){const out=[];for(let i=0;i<s.length;i+=17){const c=s.slice(i,i+17),n=DG.indexOf(c.length);let v=BigInt(c);if(n<1||v>=1n<<BigInt(8*n))throw Error('dañado');const r=[];for(let k=0;k<n;k++){r.unshift(Number(v&255n));v>>=8n}out.push(...r)}return Uint8Array.from(out)}
// Descompresor DEFLATE mínimo (RFC 1951): así también lo reciben los celulares viejos
function inflate(s){
 const MAX=400000,out=[];let p=0,bb=0,bn=0;
 const bits=n=>{while(bn<n){if(p>=s.length)throw Error('fin');bb|=s[p++]<<bn;bn+=8}const v=bb&(1<<n)-1;bb>>>=n;bn-=n;return v};
 const mk=l=>{const c=Array(16).fill(0),o=[0,0];l.forEach(x=>c[x]++);c[0]=0;for(let i=1;i<15;i++)o[i+1]=o[i]+c[i];const y=[];l.forEach((x,i)=>{if(x)y[o[x]++]=i});return{c,y}};
 const sym=h=>{let code=0,first=0,ix=0;for(let i=1;i<16;i++){code|=bits(1);const n=h.c[i];if(code-n<first)return h.y[ix+code-first];ix+=n;first=first+n<<1;code<<=1}throw Error('código')};
 const LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LE=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],OR=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
 let last;do{last=bits(1);const ty=bits(2);
  if(ty===0){bb=bn=0;const n=s[p]|s[p+1]<<8;p+=4;if(!(p+n<=s.length)||out.length+n>MAX)throw Error('largo');for(let i=0;i<n;i++)out.push(s[p++])}
  else if(ty===3)throw Error('tipo');
  else{let L,D;
   if(ty===1){const l=[];for(let i=0;i<288;i++)l.push(i<144?8:i<256?9:i<280?7:8);L=mk(l);D=mk(Array(30).fill(5))}
   else{const nl=bits(5)+257,nd=bits(5)+1,nc=bits(4)+4,cl=Array(19).fill(0);for(let i=0;i<nc;i++)cl[OR[i]]=bits(3);const h=mk(cl),l=[];while(l.length<nl+nd){const y=sym(h);if(y<16)l.push(y);else{const v=y===16?l[l.length-1]||0:0;let n=y===16?3+bits(2):y===17?3+bits(3):11+bits(7);while(n--)l.push(v)}}L=mk(l.slice(0,nl));D=mk(l.slice(nl,nl+nd))}
   for(;;){let y=sym(L);if(y===256)break;if(y<256)out.push(y);else{y-=257;if(!(y<29))throw Error('largo');let n=LB[y]+bits(LE[y]);const d=sym(D);if(!(d<30))throw Error('distancia');const ds=DB[d]+bits(d<4?0:(d>>1)-1);if(ds>out.length)throw Error('distancia');while(n--)out.push(out[out.length-ds])}if(out.length>MAX)throw Error('largo')}}
 }while(!last);
 return Uint8Array.from(out)}
async function encode(z){
 const raw=new TextEncoder().encode(JSON.stringify(pack(z)));let b=null;
 try{b=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer()).slice(2,-4)}catch(e){}
 return b&&b.length<raw.length?'1'+toDigits(b):'0'+toDigits(raw)}
function decode(d){const b=fromDigits(d.slice(1)),raw=d[0]==='1'?inflate(b):b;return clean(unpack(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(raw))))}

const base=()=>(/^https?:$/.test(location.protocol)?location.origin+location.pathname:'https://cuquiz.com/')+'#/recibir/';
function qrSvg(val,num){try{const q=window.qrcode(0,num?'L':'M');q.addData(base());q.addData(val,num?'Numeric':'Alphanumeric');q.make();if(num&&q.getModuleCount()>MAXMOD)return'';return q.createSvgTag({cellSize:4,margin:8,scalable:true})}catch(e){return''}}

/* ===== Conexión directa ===== */
let tok=0,peer=null,lock=null;
const stop=()=>{tok++;camOff();try{peer?.destroy()}catch(e){}peer=null;try{lock?.release()}catch(e){}lock=null};
const awake=async()=>{const k=tok;try{const l=await navigator.wakeLock.request('screen');if(k===tok)lock=l;else l.release()}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible'){if(cam||camT)camStop();return}if(!peer)return;awake();if(peer.disconnected&&!peer.destroyed)try{peer.reconnect()}catch(e){}});
function css(){if($('shCss'))return;const s=document.createElement('style');s.id='shCss';s.textContent='.sh{max-width:460px;margin:0 auto;text-align:center}.sh .qr{background:#fff;border-radius:20px;padding:6px;box-shadow:0 6px 22px #0f2a6b1a;max-width:min(100%,62vh);margin:0 auto}.sh .sc{position:relative;aspect-ratio:1;max-width:min(100%,52vh);margin:0 auto;border-radius:22px;overflow:hidden;background:#0f1d33;display:grid;place-items:center}.sh .sc video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.sh .sc.on:after{content:"";position:absolute;inset:9%;border:3px solid #fffc;border-radius:18px;pointer-events:none}.sh .sc .btn{margin:0;position:relative}.sh .qr svg{display:block;width:100%;height:auto}.sh p{margin:14px 0 0}.sh .shcd{font-size:34px;font-weight:800;letter-spacing:.2em;padding-left:.2em;color:var(--blue);margin-top:4px}.sh .shlk,.sh summary{display:block;margin:14px auto 0;padding:12px;border:0;background:none;color:var(--blue);font:inherit;font-size:14px;font-weight:700;cursor:pointer;list-style:none}.sh summary::-webkit-details-marker{display:none}.sh .rstat{justify-content:center;margin-top:18px}.sh .btn{margin-top:16px}.sh ol{text-align:left;margin:16px 0 0;padding-left:26px;max-height:38vh;overflow:auto;color:var(--ink)}.sh li{margin:0 0 8px;overflow-wrap:anywhere}.sh h2{margin:6px 0 0;color:var(--navy);overflow-wrap:anywhere}';document.head.appendChild(s)}
const page=(title,back,html)=>{$('app').innerHTML=`<div translate="no">${topbar(title,back)}<div class="sh">${html}</div></div>`};
const stat=(x,wait)=>{const e=$('shSt');if(e){e.className='rstat'+(wait?' wait':'');e.innerHTML='<i></i>'+safe(x)}};

/* ===== Enviar ===== */
async function send(byCode){
 stop();const k=tok,ok=()=>k===tok,qz=A.getQuiz(A.params[0]);if(!qz){A.go('#/cuestionarios');return}
 const back='#/cuestionario/'+qz.id;let z;try{z=clean(qz)}catch(e){page(T('share'),back,`<p class="muted">${T('empty')}</p>`);return}
 page(T('share'),back,`<p class="muted">${T('prep')}</p>`);
 const err=()=>{if(!ok())return;stop();page(T('share'),back,`<p class="msg">${T('noNet')}</p><button class="btn" id="shR">${T('retry')}</button>`);$('shR').onclick=()=>send(byCode)};
 try{await A.loadQR()}catch(e){err();return}
 let svg='';if(!z.questions.some(q=>[q.image,...q.optImages].some(x=>x.startsWith('data:'))))svg=qrSvg(await encode(z),true);
 if(!ok())return;
 const head=`<h2>${safe(z.title)}</h2><p class="muted small" style="margin:4px 0 16px">${nQ(z.questions.length)}</p>`,only=`<p class="muted small">🔒 ${T('only')}</p>`;
 if(svg&&!byCode){page(T('share'),back,`${head}<div class="qr" id="shQr">${svg}</div><p><b>${T('how')}</b></p><p class="muted small">${T('off')}</p>${only}<button class="shlk" id="shM">${T('useCode')}</button>`);$('shM').onclick=()=>send(true);awake();return}
 try{await A.loadPeer()}catch(e){err();return}
 if(!ok())return;
 const data=JSON.stringify(z),n=Math.ceil(data.length/PART),done=new Set();let shown=false;
 const open=()=>{const code=Array.from(crypto.getRandomValues(new Uint8Array(6)),b=>CH[b%32]).join(''),p=new window.Peer(PRE+code,A.peerOpts());peer=p;
  const to=setTimeout(()=>{if(peer===p&&!shown)err()},15000);
  p.on('open',()=>{clearTimeout(to);if(!ok()||peer!==p||shown)return;shown=true;
   page(T('share'),back,`${head}<div class="qr" id="shQr">${qrSvg(code)}</div><p><b>${T('how')}</b></p><p class="muted small">${T('code')}</p><div class="shcd" id="shCode">${code}</div><div class="rstat wait" id="shSt"></div><p class="muted small">${T(svg?'onCode':'on')} ${T('keep')}</p>${only}${svg?`<button class="shlk" id="shM">${T('useQr')}</button>`:''}`);
   stat(T('wait'),true);if(svg)$('shM').onclick=()=>send();awake()});
  p.on('error',e=>{if(!ok()||peer!==p||e.type==='peer-unavailable')return;if(e.type==='unavailable-id'){clearTimeout(to);try{p.destroy()}catch(_){}open();return}if(!shown){clearTimeout(to);err()}});
  p.on('disconnected',()=>{if(ok()&&peer===p&&shown)setTimeout(()=>{if(ok()&&p.disconnected&&!p.destroyed)try{p.reconnect()}catch(e){}},2000)});
  p.on('connection',c=>{let fin=false,began=false;
   c.on('data',d=>{if(!ok()||!d)return;
    if(d.t==='hi')c.send({t:'meta',n});
    else if(d.t==='get'&&Number.isInteger(d.i)&&d.i>=0&&d.i<n){began=true;c.send({t:'part',i:d.i,d:data.slice(d.i*PART,(d.i+1)*PART)});stat(T('sending',Math.round(100*d.i/n)),true)}
    else if(d.t==='ok'&&!fin){fin=true;done.add(c);stat(done.size>1?T('sentN',done.size):T('sent'))}});
   c.on('close',()=>{if(ok()&&began&&!fin)stat(T('cut'),true)});c.on('error',()=>{})})};
 open();
}

/* ===== Recibir ===== */
const LIST='#/cuestionarios';
/* Lector de QR dentro de cuquiz: 6 lecturas por segundo sobre el cuadro central; se apaga al leer, al salir o tras 1 minuto */
let cam=null,camT=0,camN=0;
function camOff(){camN++;clearTimeout(camT);camT=0;try{cam?.getTracks().forEach(x=>x.stop())}catch(e){}cam=null}
function camStop(){camOff();const b=$('shSc');if(b){b.classList.remove('on');b.innerHTML=`<button type="button" class="btn">${ic('qr')} ${T('scan')}</button>`;b.firstChild.onclick=camOn}}
const camMsg=m=>{const e=$('shMsg');if(e){e.textContent=m;e.classList.toggle('hide',!m)}};
async function camOn(){
 camOff();const k=camN,ok=()=>k===camN&&$('shSc');camMsg('');$('shSc').innerHTML='<video playsinline muted autoplay></video>';
 try{
  const [st]=await Promise.all([navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}}}).then(x=>{if(!ok())x.getTracks().forEach(y=>y.stop());else cam=x;return x}),A.loadScan()]);
  if(!ok())return;
  const v=$('shSc').firstChild;v.srcObject=st;await v.play();if(!ok())return;$('shSc').classList.add('on');
  const tr=st.getVideoTracks()[0];try{if(tr.getCapabilities?.().focusMode?.includes('continuous'))tr.applyConstraints({advanced:[{focusMode:'continuous'}]}).catch(()=>{})}catch(e){}
  const c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true}),S0=60000;let end=Date.now()+S0,was='';
  const tick=()=>{if(!ok())return;if(Date.now()>end){camStop();return}
   if(v.readyState>1&&v.videoWidth){const s=Math.min(v.videoWidth,v.videoHeight),n=Math.min(s,800);if(c.width!==n)c.width=c.height=n;x.drawImage(v,(v.videoWidth-s)/2,(v.videoHeight-s)/2,s,s,0,0,n,n);let d='';try{d=window.cqQR(x.getImageData(0,0,n,n))}catch(e){}
    if(d){const m=String(d).match(/#\/recibir\/([A-Z0-9]+)$/i);if(!m)camMsg(T('notCq'));else if(m[1]!==was){was=m[1];end=Date.now()+S0;if(take(was.toUpperCase())){A.buzz(40);return}}}}
   camT=setTimeout(tick,160)};tick();
 }catch(e){if(ok()){camStop();camMsg(T('camNo'));$('shD').open=true}}
}
// Lo leído (enlace o cámara): código de 6 caracteres o cuestionario completo en números
function take(v){
 if(/^[A-Z0-9]{6}$/.test(v)){fetchQuiz(v);return true}
 let z;try{if(!/^[01]\d{3,}$/.test(v))throw 0;z=decode(v)}catch(e){camMsg(T('badQr'));return false}
 stop();offer(z);return true}
function form(msg='',val='',scan=false){
 page(T('recv'),LIST,`<p class="muted" style="margin:0 0 16px">${T('typeH')}</p><div class="sc" id="shSc"></div><p class="msg ${msg?'':'hide'}" id="shMsg" role="alert">${msg}</p><details id="shD" ${val?'open':''}><summary>${T('orCode')}</summary><form id="shF" class="row" style="flex-wrap:nowrap"><input id="shI" class="field code" maxlength="6" value="${safe(val)}" autocapitalize="characters" autocomplete="off" spellcheck="false" aria-label="${T('codeL')}"><button class="btn" style="margin:0">${T('go')}</button></form></details>`);
 camStop();if(scan)camOn();
 $('shF').onsubmit=e=>{e.preventDefault();const v=$('shI').value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(v.length!==6){camMsg(T('bad'));return}fetchQuiz(v)}}
async function fetchQuiz(code){
 stop();const k=tok,ok=()=>k===tok;
 page(T('recv'),LIST,'<div class="rstat wait" id="shSt"></div>');stat(T('conn'),true);
 let to;const fail=m=>{clearTimeout(to);if(!ok())return;stop();form(T(m),code)},arm=()=>{clearTimeout(to);to=setTimeout(()=>fail('fail'),20000)};
 try{await A.loadPeer()}catch(e){fail('noNet');return}
 if(!ok())return;
 const p=peer=new window.Peer(A.peerOpts());arm();awake();
 p.on('error',e=>fail(e.type==='peer-unavailable'?'gone':'fail'));
 p.on('open',()=>{if(!ok())return;const c=p.connect(PRE+code,{reliable:true}),parts=[];let n=0;
  c.on('open',()=>{arm();c.send({t:'hi'})});
  c.on('data',d=>{if(!ok()||!d)return;
   if(d.t==='meta'&&!n&&Number.isInteger(d.n)&&d.n>0&&d.n<=1000){n=d.n;arm();c.send({t:'get',i:0})}
   else if(d.t==='part'&&n&&d.i===parts.length&&typeof d.d==='string'&&d.d.length<=PART){parts.push(d.d);arm();stat(T('getting',Math.round(100*parts.length/n)),true);
    if(parts.length<n){c.send({t:'get',i:parts.length});return}
    clearTimeout(to);let z;try{z=clean(JSON.parse(parts.join('')))}catch(e){fail('fail');return}
    c.send({t:'ok'});tok++;const old=peer;peer=null;setTimeout(()=>{try{old.destroy()}catch(e){}},1500);stop();offer(z)}});
  c.on('close',()=>fail('fail'));c.on('error',()=>{})});
}
function offer(z){
 page(T('recv'),LIST,`<div class="ibox lg" style="margin:0 auto">${ic('clip')}</div><p class="muted">${T('got')}</p><h2>${safe(z.title)}</h2><p class="muted small" style="margin:4px 0 0">${nQ(z.questions.length)}</p><ol>${z.questions.map(q=>`<li>${safe(q.text)}</li>`).join('')}</ol><button class="btn block" id="shS">${ic('save')} ${T('save')}</button><button class="btn outline block" id="shN" style="margin-top:10px">${T('no')}</button>`);
 // replace: al tocar «atrás» no se vuelve a importar
 $('shN').onclick=()=>location.replace(LIST);
 $('shS').onclick=()=>{const S=A.S,has=x=>S.quizzes.some(q=>q.title===x);let title=z.title;for(let i=2;has(title);i++)title=`${z.title} (${i})`;
  const q={id:A.uid(),title,questions:z.questions};S.quizzes.push(q);if(!A.save()){S.quizzes.pop();return}A.toast(T('saved'));location.replace('#/cuestionario/'+q.id)}}
function receive(){stop();const v=(A.params[0]||'').toUpperCase();if(!v)form('','',true);else if(!take(v))form(T('badQr'))}

window.CQShare={render(){css();A.cleanup=stop;A.screen==='compartir'?send():receive()},_t:{encode,decode,clean,inflate}};
})();
