const $=s=>document.querySelectorAll(s),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement;
if(!calmo)root.classList.add('ld');
const load=document.getElementById('load');
function fim(){root.classList.remove('ld');load.classList.add('off');setTimeout(()=>load.remove(),1200);setTimeout(mostraAviso,900)}
function mostraAviso(){const a=document.getElementById('aviso');if(!a)return;a.classList.add('on');
 const fecha=()=>{a.classList.remove('on');removeEventListener('scroll',onS);clearTimeout(t)};
 const onS=()=>{if(scrollY>80)fecha()};
 const t=setTimeout(fecha,10000);
 addEventListener('scroll',onS,{passive:true});
 document.getElementById('aviso-x').onclick=fecha}
if(calmo)fim();else setTimeout(fim,2000);
const h1=document.querySelector('h1');
h1.innerHTML=[...h1.textContent].map((c,i)=>`<span aria-hidden="true" style="--i:${i}">${c}</span>`).join('');
$('.faixa div').forEach((d,i)=>d.textContent=(i?'Responsivo ✦ Animações ✦ Acessível ✦ Rápido ✦ Sofisticado ✦ ':'Vibe Coder ✦ UI/UX ✦ JavaScript ✦ TypeScript ✦ Python ✦ PHP ✦ Java ✦ C# ✦ SQL ✦ ').repeat(8));
const p=document.querySelector('.frase p');
p.innerHTML=p.textContent.split(' ').map(w=>`<i>${w}</i>`).join(' ');
const heroEl=document.querySelector('.hero'),sc2=document.querySelector('.scene2'),eyb=document.querySelector('.hstick .eyebrow'),cvs=document.querySelector('.hstick canvas'),letras=$('h1 span'),pal=$('.frase i'),troca=$('.troca em'),circ=document.querySelector('.circ');
function rola(){
 const h=innerHeight,s=Math.min(scrollY/h,1);
 if(!calmo){const hr=heroEl.getBoundingClientRect(),hp=Math.min(Math.max(-hr.top/(hr.height-h),0),1),t=Math.min(hp/.6,1),sc=Math.exp(3.4*t),fd=Math.min(Math.max((t-.7)/.3,0),1),u=Math.min(Math.max((hp-.64)/.22,0),1);
 h1.style.transform='scale('+sc.toFixed(3)+')';h1.style.opacity=1-fd;eyb.style.opacity=1-Math.min(t*5,1);cvs.style.opacity=1-Math.min(t*1.6,1);
 sc2.style.opacity=u;sc2.style.transform='translateY('+((1-u)*40).toFixed(1)+'px)';sc2.classList.toggle('on',u>.5)}
 const r=p.getBoundingClientRect(),n=(h*.85-r.top)/(r.height+h*.3)*pal.length;
 pal.forEach((w,i)=>w.classList.toggle('on',i<n));
 const c=circ.getBoundingClientRect();
 circ.firstElementChild.style.setProperty('--r',8+Math.min(Math.max((h*.6-c.top)/(h*1.4),0),1)*92+'%');
 if(!calmo){const sc=-c.top/h,ix=sc<1.3?0:sc<2.2?1:2;troca.forEach((e,j)=>e.classList.toggle('on',j===ix))}
}
addEventListener('scroll',rola,{passive:true});rola();
const cv=document.querySelector('.hero canvas'),x=cv.getContext('2d');let m={x:-999,y:-999},pts=[];
function mede(){cv.width=cv.offsetWidth;cv.height=cv.offsetHeight;pts=[];for(let a=18;a<cv.width;a+=28)for(let b=18;b<cv.height;b+=28)pts.push([a,b])}
function desenha(t=0){if(scrollY<innerHeight*3.5){x.clearRect(0,0,cv.width,cv.height);x.lineWidth=1;for(const[a,b]of pts){const f=Math.max(0,1-Math.hypot(a-m.x,b-m.y)/170),s=3+f*5,px=a+(a-m.x)*f*.3,py=b+(b-m.y)*f*.3+Math.sin(t/800+a/90)*2;x.strokeStyle=f?'#007aff':'#f5f5f733';x.beginPath();x.moveTo(px-s,py);x.lineTo(px+s,py);x.moveTo(px,py-s);x.lineTo(px,py+s);x.stroke()}}if(!calmo)requestAnimationFrame(desenha)}
mede();desenha();addEventListener('resize',()=>{mede();if(calmo)desenha()});
const hero=document.querySelector('.hstick');
hero.onpointermove=e=>{const r=hero.getBoundingClientRect();m={x:e.clientX-r.left,y:e.clientY-r.top};hero.style.setProperty('--mx',e.clientX-r.left+'px');hero.style.setProperty('--my',e.clientY-r.top+'px');
 letras.forEach(l=>{const b=l.getBoundingClientRect(),d=Math.hypot(e.clientX-(b.left+b.width/2),e.clientY-(b.top+b.height/2));l.style.setProperty('--f',Math.max(0,1-d/230).toFixed(2))})};
hero.onpointerleave=()=>{m={x:-999,y:-999};letras.forEach(l=>l.style.setProperty('--f',0))};
const met=document.querySelector('.met'),cards=$('.etapa'),lista=document.querySelector('.etapas');
function metRola(){const r=met.getBoundingClientRect(),t=Math.min(Math.max(-r.top/(r.height-innerHeight),0),1);cards.forEach((c,i)=>c.classList.toggle('in',t>.05+i*.13));lista.classList.toggle('contraste',t>.7)}
addEventListener('scroll',metRola,{passive:true});metRola();
cards.forEach(c=>c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')});
const ET=[{"t": "Descoberta", "d": "É o ponto de partida. Antes de desenhar qualquer tela, conversamos para entender quem você é, o que oferece e quem precisa encontrar o seu site.", "l": ["Conversa sobre o negócio, os objetivos e o público.", "Referências de sites que você gosta e dos que não gosta.", "Levantamento do conteúdo: textos, fotos e identidade que já existem."], "r": "Um briefing claro, que guia todas as decisões das próximas etapas."}, {"t": "Estratégia", "d": "Com o briefing em mãos, organizo como o site vai funcionar: o que aparece, em que ordem e com qual prioridade.", "l": ["Mapa do site e das seções.", "Hierarquia do conteúdo: o que o visitante precisa ver primeiro.", "Definição dos botões de ação, como o contato pelo WhatsApp."], "r": "A estrutura aprovada do site, antes de qualquer detalhe visual."}, {"t": "Design", "d": "Aqui o site ganha cara: cores, fontes, espaçamentos e o jeito como tudo se movimenta na tela.", "l": ["Layout pensado primeiro para o celular e depois adaptado ao computador.", "Paleta de cores e tipografia alinhadas à sua identidade.", "Animações e interações que ajudam a navegar, sem atrapalhar."], "r": "Um layout aprovado por você antes de ir para o código."}, {"t": "Entrega", "d": "Com o design aprovado, desenvolvo o site, testo tudo e coloco no ar, para você começar a receber visitas.", "l": ["Código limpo, responsivo e leve.", "Testes em celulares, tablets e computadores.", "Publicação e ajustes finais depois de você ver o site funcionando."], "r": "Um site no ar, pronto para apresentar o seu trabalho."}];
const dlg=document.getElementById('dlg-etapa'),$i=id=>document.getElementById(id);let ei=0;
function mostra(i){ei=(i+ET.length)%ET.length;const e=ET[ei];$i('dlg-n').textContent='Etapa 0'+(ei+1)+' de 0'+ET.length;$i('dlg-t').textContent=e.t;$i('dlg-d').textContent=e.d;$i('dlg-r').textContent=e.r;$i('dlg-l').innerHTML=e.l.map(x=>'<li>'+x+'</li>').join('')}
$('.etapa .abre').forEach((b,i)=>b.onclick=()=>{mostra(i);dlg.showModal()});
$i('dlg-x').onclick=()=>dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
const nav=document.querySelector('nav.top'),menu=nav.querySelector('.menu'),lnks=document.querySelectorAll('.links a,.dock a');
menu.onclick=()=>{const a=nav.classList.toggle('aberto');menu.setAttribute('aria-expanded',a);menu.setAttribute('aria-label',a?'Fechar menu':'Abrir menu')};
lnks.forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('aberto');menu.setAttribute('aria-expanded','false')}));
nav.querySelector('.logo').onclick=e=>{e.preventDefault();scrollTo({top:0,behavior:'smooth'})};
let ult=0;
function navRola(){const y=scrollY,mx=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty('--p',(mx>0?y/mx*100:0)+'%');const oc=y>ult&&y>200&&!nav.classList.contains('aberto');nav.classList.toggle('esconde',oc);document.getElementById('dock').classList.toggle('esconde',oc);if(y<300)lnks.forEach(a=>{a.classList.remove('ativo');a.removeAttribute('aria-current')});ult=y}
addEventListener('scroll',navRola,{passive:true});navRola();
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&scrollY>=300)lnks.forEach(a=>{const on=a.getAttribute('href')==='#'+e.target.id;a.classList.toggle('ativo',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})}),{rootMargin:'-45% 0px -50% 0px'});
['sobre','metodologia','trabalhos','valores','contato'].forEach(id=>{const x=document.getElementById(id);x&&io2.observe(x)});
(function(){
const box=document.querySelector('.leque');if(!box||!window.gsap)return;
document.documentElement.classList.add('gs');
const cards=[...box.querySelectorAll('.preco')],c=cards.length>>1,mq=matchMedia('(min-width:900px)');
let entered=false,busy=false,active=null,timer=null;
const cfg=s=>{const d=c?(s-c)/c:0,a=Math.abs(d),w=cards[0].offsetWidth;return{x:d*w*1.06,y:a*a*34,rotation:d*7,scale:1-.07*a,zIndex:10-Math.abs(s-c)}};
function layout(h,dur){cards.forEach((el,s)=>{const t=cfg(s);let delay=0;
 if(h!==null){const dist=Math.abs(s-h);delay=dist*.02;
  if(s===h){t.y-=40;t.scale*=1.08;t.zIndex=20}
  else{const dir=s<h?-1:1;t.x+=dir*40;t.rotation+=dir*3/(dist+1)}}
 gsap.to(el,{x:t.x,y:t.y,rotation:t.rotation,scale:t.scale,zIndex:t.zIndex,duration:dur||.5,delay,ease:'elastic.out(1,.75)',overwrite:'auto'})})}
function entra(){entered=true;busy=true;
 if(mq.matches){let n=0;cards.forEach((el,s)=>{gsap.set(el,{x:0,y:192,rotation:0,scale:.5,opacity:0});
  gsap.to(el,{...cfg(s),opacity:1,duration:1.2,ease:'elastic.out(1.05,.78)',delay:.2+s*.06,onComplete:()=>{if(++n===cards.length)busy=false}})})}
 else{gsap.fromTo(cards,{y:70,scale:.9,opacity:0},{y:0,scale:1,opacity:1,duration:1,ease:'elastic.out(1,.7)',stagger:.12,delay:.1,onComplete:()=>{busy=false}})}}
new IntersectionObserver((es,io)=>{if(es.some(e=>e.isIntersecting)&&!entered){entra();io.disconnect()}},{threshold:.25}).observe(box);
cards.forEach((el,s)=>el.addEventListener('mouseenter',()=>{if(busy||!mq.matches)return;clearTimeout(timer);if(active!==s){active=s;layout(s)}}));
box.addEventListener('mouseleave',()=>{if(busy||!mq.matches)return;clearTimeout(timer);timer=setTimeout(()=>{active=null;layout(null)},50)});
mq.addEventListener('change',()=>{if(!entered)return;gsap.killTweensOf(cards);active=null;
 if(mq.matches)cards.forEach((el,s)=>gsap.set(el,{...cfg(s),opacity:1}));else gsap.set(cards,{clearProps:'transform,zIndex',opacity:1})});
let medido=false;new ResizeObserver(()=>{if(!medido){medido=true;return}if(entered&&!busy&&mq.matches)layout(active)}).observe(box);
})();
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('aberto')){nav.classList.remove('aberto');menu.setAttribute('aria-expanded','false')}});
document.addEventListener('click',e=>{if(nav.classList.contains('aberto')&&!nav.contains(e.target)){nav.classList.remove('aberto');menu.setAttribute('aria-expanded','false')}});
const dock=document.getElementById('dock'),dis=[...dock.querySelectorAll('.di')];
let raf=0,px=0;dock.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;px=e.clientX;if(raf)return;raf=requestAnimationFrame(()=>{raf=0;dis.forEach(d=>{const r=d.getBoundingClientRect(),dx=px-(r.left+r.width/2);d.style.setProperty('--s',(1+.3*Math.exp(-(dx*dx)/5000)).toFixed(3))})})});
dock.addEventListener('pointerleave',()=>dis.forEach(d=>d.style.setProperty('--s',1)));
dock.querySelector('[data-top]').addEventListener('click',e=>{e.preventDefault();scrollTo({top:0,behavior:'smooth'})});
const grip=document.getElementById('dlg-grip');let gy=null;
grip.addEventListener('touchstart',e=>{gy=e.touches[0].clientY;dlg.style.transition='none'},{passive:true});
grip.addEventListener('touchmove',e=>{if(gy===null)return;dlg.style.transform='translateY('+Math.max(0,e.touches[0].clientY-gy)+'px)'},{passive:true});
grip.addEventListener('touchend',e=>{if(gy===null)return;const d=e.changedTouches[0].clientY-gy;gy=null;dlg.style.transition='transform .25s';
 if(d>110){dlg.style.transform='translateY(100%)';setTimeout(()=>dlg.close(),230)}else dlg.style.transform=''});
dlg.addEventListener('close',()=>{dlg.style.transform='';dlg.style.transition=''});
const tl=document.querySelector('.tl'),itens=$('.tl .it'),vis=$('.tl .vis'),N=itens.length;
function tlRola(){const r=tl.getBoundingClientRect(),t=Math.min(Math.max(-r.top/(r.height-innerHeight),0),1),s=t*N,i=Math.min(Math.floor(s),N-1),f=s-i,m=Math.min(Math.max((f-.7)/.3,0),1),k=i<N-1?i+m*m*(3-2*m):N-1,a=Math.round(k);
 tl.style.setProperty('--k',k.toFixed(3));tl.style.setProperty('--t',t.toFixed(3));tl.dataset.c=a;
 itens.forEach((e,j)=>e.classList.toggle('on',j===a));vis.forEach((e,j)=>e.classList.toggle('on',j===a))}
addEventListener('scroll',tlRola,{passive:true});tlRola();
(function(){const b=document.querySelector('.btn.grande');if(!b||!window.gsap||calmo)return;
const el=(o)=>gsap.to(b,{overwrite:'auto',...o});
b.addEventListener('pointerenter',()=>el({scale:1.1,duration:1,ease:'elastic.out(1,.4)'}));
b.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=b.getBoundingClientRect();el({x:(e.clientX-(r.left+r.width/2))*.3,y:(e.clientY-(r.top+r.height/2))*.4,duration:.4,ease:'power2.out'})});
b.addEventListener('pointerleave',()=>el({x:0,y:0,scale:1,duration:1.2,ease:'elastic.out(1,.35)'}));
b.addEventListener('pointerdown',()=>el({scale:.92,duration:.15,ease:'power2.out'}));
b.addEventListener('pointerup',()=>el({scale:b.matches(':hover')?1.1:1,duration:.9,ease:'elastic.out(1,.4)'}));
})();
const fim2=document.querySelector('.fim');
fim2.onpointermove=e=>{const r=fim2.getBoundingClientRect();fim2.style.setProperty('--mx',e.clientX-r.left+'px');fim2.style.setProperty('--my',e.clientY-r.top+'px')};
$('.marq2 div').forEach(d=>d.textContent='Vamos conversar ✦ '.repeat(14));
$('[data-d]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.d).showModal());
document.getElementById('ano').textContent=new Date().getFullYear();
