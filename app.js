'use strict';
const root=document.documentElement, theme=document.querySelector('#theme'), status=document.querySelector('#status');
let saved;try{saved=localStorage.getItem('profile-theme')}catch{};
function applyTheme(value){root.dataset.theme=value;theme.textContent=value==='dark'?'☀':'☾';theme.setAttribute('aria-label',value==='dark'?'Activar modo claro':'Activar modo oscuro');try{localStorage.setItem('profile-theme',value)}catch{}}
applyTheme(saved==='light'||saved==='dark'?saved:matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');
theme.addEventListener('click',()=>applyTheme(root.dataset.theme==='dark'?'light':'dark'));
const publicUrl=location.protocol==='file:'?'https://anibal0645.github.io/':location.origin+location.pathname;
document.querySelector('#share').addEventListener('click',async()=>{try{if(navigator.share){await navigator.share({title:document.title,url:publicUrl});return}await navigator.clipboard.writeText(publicUrl);status.textContent='Enlace copiado.'}catch(error){if(error.name!=='AbortError')status.textContent='Copia este enlace: '+publicUrl}});
const modal=document.querySelector('#modal'),qrImage=document.querySelector('#qrImage'),qrError=document.querySelector('#qrError');
qrImage.addEventListener('error',()=>{qrError.textContent='No se pudo cargar el QR. Puedes copiar el enlace.'});
document.querySelector('#qr').addEventListener('click',()=>{document.querySelector('#qrUrl').textContent=publicUrl;qrError.textContent='';qrImage.src='https://api.qrserver.com/v1/create-qr-code/?size=220x220&data='+encodeURIComponent(publicUrl);modal.showModal()});
const canvas=document.querySelector('#particles'),ctx=canvas.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)');let dots=[],frame=0;
function resize(){canvas.width=innerWidth;canvas.height=innerHeight;dots=Array.from({length:Math.min(80,Math.round(innerWidth/15))},()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*1.8+.5,v:Math.random()*.35+.1}));}
function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle=root.dataset.theme==='dark'?'#67e8f988':'#087c9c55';for(const d of dots){ctx.beginPath();ctx.arc(d.x,d.y,d.r,0,Math.PI*2);ctx.fill();if(!motion.matches)d.y=(d.y+d.v)%canvas.height}if(!motion.matches&&!document.hidden)frame=requestAnimationFrame(draw)}
function restart(){cancelAnimationFrame(frame);resize();draw()}
if(ctx){addEventListener('resize',restart);motion.addEventListener('change',restart);document.addEventListener('visibilitychange',restart);restart()}
