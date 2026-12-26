(()=>{
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)],R=document.documentElement;
const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches,mouse=matchMedia('(hover: hover)').matches;
const lim=x=>Math.max(0,Math.min(1,x));
// troca de página: cortina preta com o nome da página
const cort=$('.cortina');
if(R.classList.contains('chegando')){cort.textContent=sessionStorage.nome||'';sessionStorage.removeItem('nome');
  setTimeout(()=>{cort.classList.add('some');R.classList.remove('chegando');setTimeout(()=>{cort.style.transition='none';cort.classList.remove('some');cort.offsetWidth;cort.style.transition=''},700)},320)}
document.addEventListener('click',e=>{const a=e.target.closest('a[data-nome]');
  if(!a||calmo||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();
  if(a.pathname===location.pathname){fecha();scrollTo({top:0,behavior:'smooth'});return}
  cort.textContent=sessionStorage.nome=a.dataset.nome;cort.classList.add('sobe');setTimeout(()=>location.href=a.href,640)});
addEventListener('pageshow',e=>{if(e.persisted){cort.classList.remove('sobe');sessionStorage.removeItem('nome')}});
// menu
const menu=$('.menu'),abre=$('[data-menu]');
function fecha(){if(!menu.classList.contains('aberto'))return;menu.classList.remove('aberto');menu.inert=true;abre.focus({preventScroll:true})}
abre.onclick=()=>{menu.classList.add('aberto');menu.inert=false;$('.fechar',menu).focus({focusVisible:false})};
$('.fechar',menu).onclick=fecha;
// entradas
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{rootMargin:'0px 0px -7% 0px'});
$$('.rev').forEach(e=>io.observe(e));
// trabalhos
const pl=$('.player'),pv=pl&&$('video',pl);let foco;
function sai(){if(pl&&pl.classList.contains('aberto')){pl.classList.remove('aberto');pl.inert=true;pv.pause();pv.removeAttribute('src');pv.load();foco&&foco.focus({preventScroll:true})}}
const toca=c=>{const v=$('video',c);if(!v.src)v.src=v.dataset.src;v.play().then(()=>c.classList.add('toca')).catch(()=>{})},para=c=>{$('video',c).pause();c.classList.remove('toca')};
const vis=!mouse&&!calmo&&new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting?toca(e.target):para(e.target)),{rootMargin:'-32% 0px -32% 0px'});
$$('.card').forEach(c=>{if(mouse&&!calmo){c.onmouseenter=()=>toca(c);c.onmouseleave=()=>para(c)}else if(vis)vis.observe(c);
  c.onclick=()=>{foco=c;pv.src=c.dataset.v;$('p',pl).textContent=c.dataset.t;pl.inert=false;pl.classList.add('aberto');pv.play().catch(()=>{});$('.fechar',pl).focus({focusVisible:false})}});
if(pl)pl.onclick=e=>{if(e.target!==pv)sai()};
addEventListener('keydown',e=>{if(e.key==='Escape'){sai();fecha()}});
// rolagem
const vm=$('.manifesto video'),topo=$('.topo'),dock=$('.dock'),capa=$('.capa'),man=$('.manifesto'),foto=$('.capa-foto'),noite=$('.noite'),nome=$('.capa-nome'),info=$('.capa-info'),ps=$$('.manifesto .p'),esc=$$('.escuro[data-topo]');
let y0=scrollY,ped=0;
function quadro(){ped=0;const y=scrollY,H=innerHeight;
  if(capa&&!calmo){const t=lim(y/(capa.offsetHeight-H));foto.style.transform=`scale(${1+t*.22})`;nome.style.translate=`0 ${-t*60}px`;info.style.translate=`0 ${-t*36}px`;nome.style.opacity=lim(1-t*2.4);info.style.opacity=t?lim(1-t*2.4):'';noite.style.opacity=lim((t-.35)/.6);}
  if(man&&!calmo){const r=man.getBoundingClientRect();vm.style.opacity=.26*Math.min(lim((H*.45-r.top)/(H*.45)),lim((r.bottom-H*.55)/(H*.45)));const t=lim((-r.top+H*.25)/(r.height-H*1.05));ps.forEach((p,i)=>p.classList.toggle('on',i<t*ps.length*1.2))}
  topo.classList.toggle('solta',!!man&&man.getBoundingClientRect().bottom>H*.9);topo.classList.toggle('claro',(capa&&!calmo&&+noite.style.opacity>.55&&capa.getBoundingClientRect().bottom>34)||esc.some(s=>{const r=s.getBoundingClientRect();return r.top<=34&&r.bottom>34}));
  if(Math.abs(y-y0)>6){dock.classList.toggle('fora',y>y0&&y>H*.4);y0=y}}
addEventListener('scroll',()=>{ped||(ped=requestAnimationFrame(quadro))},{passive:true});addEventListener('resize',quadro);
const vf=$('.manifesto video');if(vf&&!calmo)new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){vf.src||(vf.src=vf.dataset.src);vf.play().catch(()=>{})}else vf.pause()}),{rootMargin:'60% 0px'}).observe(vf);
if(!calmo){const iv=new IntersectionObserver(l=>l.forEach(e=>{const v=e.target;if(e.isIntersecting){v.src||(v.src=v.dataset.vivo);v.play().catch(()=>{})}else v.pause()}),{rootMargin:'20% 0px'});$$('[data-vivo]').forEach(v=>iv.observe(v))}
if(capa)Promise.race([Promise.all([document.fonts.ready,foto.decode().catch(()=>{})]),new Promise(r=>setTimeout(r,2500))]).then(()=>capa.classList.add('pronta'));
quadro();
})();
