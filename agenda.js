/* Agéndese: modal al tocar WhatsApp + botón flotante + recomendar. Lista Hecho en Colombia. */
(()=>{
const G='https://calendar.google.com/calendar/render?action=TEMPLATE&text=Elecci%C3%B3n+Junta+Directiva+CCB%3A+votar+por+la+lista+%C2%ABHecho+en+Colombia%C2%BB&dates=20270304T080000%2F20270304T160000&ctz=America%2FBogota&details=Jueves+4+de+marzo+de+2027%2C+de+8%3A00+a.+m.+a+4%3A00+p.+m.+Vota+el+representante+legal+de+la+empresa+afiliada.+C%C3%B3mo+votar+y+sedes%3A+https%3A%2F%2Fcolombianocompracolombiano.co%2Fcomo-votar.html+%C2%B7+Dudas+por+WhatsApp%3A+%2B57+313+443+1619+%28wa.me%2F573134431619%29&location=Sedes+habilitadas+en+Bogot%C3%A1+%E2%80%94+ver+colombianocompracolombiano.co%2Fcomo-votar.html';
const S='https://colombianocompracolombiano.co';
const ios=/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
const and=/Android/.test(navigator.userAgent);
const css=`.ag-f{position:fixed;right:16px;bottom:16px;z-index:50;display:flex;gap:8px;align-items:center;background:#f5b301;color:#0b1236;font:800 15px/1 Montserrat,system-ui,sans-serif;border-radius:999px;padding:14px 18px;box-shadow:0 8px 24px #0004;text-decoration:none;border:0;cursor:pointer}
.ag-m{position:fixed;inset:0;z-index:60;background:#060c3acc;display:none;align-items:flex-end;justify-content:center;padding:16px}
.ag-m.on{display:flex}.ag-b{background:#fff;color:#0d1236;border-radius:24px;max-width:460px;width:100%;padding:24px 22px 18px;font:500 16px/1.5 Montserrat,system-ui,sans-serif;animation:agup .25s ease-out}
@keyframes agup{from{transform:translateY(30px);opacity:0}}
.ag-b h3{margin:0 0 6px;font-size:22px;font-weight:900;color:#0b1f8c}.ag-b p{margin:0 0 14px;color:#4a5078;font-size:15px}
.ag-b a,.ag-b button{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:50px;border-radius:999px;margin:8px 0;font-weight:800;font-size:15px;text-decoration:none;border:0;cursor:pointer}
.ag-1{background:#0b1f8c;color:#fff}.ag-2{background:#f3f5ff;color:#0b1f8c}.ag-x{background:none;color:#4a5078;min-height:40px!important}body{padding-bottom:84px}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const gBtn=`<a class="ag-${ios?2:1}" href="${G}" target="_blank" rel="noopener">📅 Agregar a Google Calendar</a>`;
const iBtn=`<a class="ag-${ios?1:2}" href="eleccion.ics" download>📅 Calendario iPhone / Outlook</a>`;
const m=document.createElement('div');m.className='ag-m';m.setAttribute('role','dialog');m.setAttribute('aria-label','Agéndese para el 4 de marzo');
m.innerHTML=`<div class="ag-b"><h3>¿Lo agendamos? 4 de marzo</h3><p>Le dejamos la elección en su calendario, de 8:00 a. m. a 4:00 p. m., con recordatorios 3 días antes, el día anterior y el mismo día.</p>${ios?iBtn+gBtn:gBtn+iBtn}<a class="ag-2" href="webcal://colombianocompracolombiano.co/calendario.ics">🔔 Seguir el calendario de la lista</a><a class="ag-2" href="lista-hecho-en-colombia.vcf" download>👤 Guardar el contacto de la lista</a><button class="ag-2" id="ag-share">🤝 Recomiéndenos a otro empresario</button><button class="ag-x" id="ag-x">Ahora no</button></div>`;
document.body.appendChild(m);
const open=()=>m.classList.add('on'),close=()=>m.classList.remove('on');
m.addEventListener('click',e=>{if(e.target===m)close()});m.querySelector('#ag-x').onclick=close;
m.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{try{localStorage.setItem('ag_ok','1')}catch(e){}}));
m.querySelector('#ag-share').onclick=async()=>{const t='Conozca la lista «Hecho en Colombia» a la Junta Directiva de la Cámara de Comercio de Bogotá. La elección es el jueves 4 de marzo de 2027: '+S;
  try{if(navigator.share){await navigator.share({title:'Lista Hecho en Colombia',text:t,url:S});return}}catch(e){}
  window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank');};
if(!/agendar\.html/.test(location.pathname)){const f=document.createElement('button');f.className='ag-f';f.type='button';f.innerHTML='📅 Agéndese: 4 de marzo';f.onclick=open;document.body.appendChild(f);}
document.addEventListener('click',e=>{const a=e.target.closest('a[href*="wa.me/573134431619"]');if(!a)return;a.target='_blank';a.rel='noopener';
  let ok=false;try{ok=localStorage.getItem('ag_ok')==='1'}catch(x){}if(!ok)setTimeout(open,700);});
if(/^#qr/.test(location.hash)){const tag=' (vengo del QR '+(location.hash.includes('remision')?'de la remisión':'del almacén')+')';document.querySelectorAll('a[href*="wa.me/573134431619"]').forEach(a=>{if(a.href.includes('text='))a.href+=encodeURIComponent(tag);});}
if(location.hash==='#agendar')open();
})();
