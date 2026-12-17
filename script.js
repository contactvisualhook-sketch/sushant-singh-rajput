const dot=document.querySelector('.cursor-dot'),ring=document.querySelector('.cursor-ring'),label=document.querySelector('.cursor-label');let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my;addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;dot.style.left=mx+'px';dot.style.top=my+'px';label.style.left=mx+'px';label.style.top=my+'px'});function cursorLoop(){rx+=(mx-rx)*.16;ry+=(my-ry)*.16;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(cursorLoop)}cursorLoop();document.querySelectorAll('a,button,.gallery-photo,.film-card,.timeline article').forEach(el=>{el.addEventListener('mouseenter',()=>{ring.classList.add('hover');label.textContent=el.classList.contains('gallery-photo')?'VIEW':el.classList.contains('film-card')?'FILM':'OPEN';label.classList.add('show')});el.addEventListener('mouseleave',()=>{ring.classList.remove('hover');label.classList.remove('show')})});document.querySelectorAll('.magnetic').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;el.style.transform=`translate(${x*.16}px,${y*.16}px)`});el.addEventListener('mouseleave',()=>el.style.transform='')});const menu=document.querySelector('.menu'),mobile=document.querySelector('.mobile-nav');menu.addEventListener('click',()=>mobile.classList.toggle('open'));mobile.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mobile.classList.remove('open')));const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.section-top,.split,.quote,.section-heading,.timeline article,.film-card,.gallery-photo,.legacy-content').forEach(el=>{el.classList.add('reveal');observer.observe(el)});const modal=document.querySelector('.image-modal');document.querySelectorAll('.gallery-photo').forEach(el=>el.addEventListener('click',()=>{const img=el.querySelector('img'),preview=modal.querySelector('img');preview.src=img?img.src:'assets/tribute-art.svg';preview.alt=img?img.alt:el.dataset.caption;modal.querySelector('p').textContent=el.dataset.caption||'Sushant Singh Rajput';modal.classList.add('open')}));function closeModal(){modal.classList.remove('open')}modal.querySelector('button').addEventListener('click',closeModal);modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
/* Pointer-driven cinematic parallax and soft light reveal */
const hero=document.querySelector('.hero');
if(hero && matchMedia('(hover:hover) and (pointer:fine)').matches){
 let targetX=0,targetY=0,currentX=0,currentY=0;
 hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;targetX=(px-.5)*-22;targetY=(py-.5)*-16;hero.style.setProperty('--pointer-x',(px*100)+'%');hero.style.setProperty('--pointer-y',(py*100)+'%');hero.style.setProperty('--copy-x',((px-.5)*-5)+'px');hero.style.setProperty('--copy-y',((py-.5)*-4)+'px')});
 hero.addEventListener('pointerleave',()=>{targetX=0;targetY=0;hero.style.setProperty('--pointer-x','70%');hero.style.setProperty('--pointer-y','40%');hero.style.setProperty('--copy-x','0px');hero.style.setProperty('--copy-y','0px')});
 const parallax=()=>{currentX+=(targetX-currentX)*.075;currentY+=(targetY-currentY)*.075;hero.style.setProperty('--hero-x',currentX+'px');hero.style.setProperty('--hero-y',currentY+'px');requestAnimationFrame(parallax)};parallax();
}
document.querySelectorAll('.nav nav a').forEach(link=>{const label=link.textContent.trim();link.setAttribute('aria-label',label);link.addEventListener('mouseenter',()=>{link.style.textShadow='0 5px 18px #c8403560'});link.addEventListener('mouseleave',()=>{link.style.textShadow='none'})});

/* Lando-inspired interactive film hover: subtle tilt follows pointer, poster reveals on entry */
document.querySelectorAll('.film-card').forEach(card=>{
 const poster=card.querySelector('.poster');
 card.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse') return;
  const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  const tiltY=(x-.5)*7,tiltX=(.5-y)*6;
  poster.style.transform='perspective(900px) rotateX('+tiltX+'deg) rotateY('+tiltY+'deg) translateY(-3px) scale(1.035)';
  poster.style.setProperty('--shine-x',(x*100)+'%');poster.style.setProperty('--shine-y',(y*100)+'%');
 });
 card.addEventListener('pointerleave',()=>{poster.style.transform=''});
 card.addEventListener('focusin',()=>card.classList.add('keyboard-active'));
 card.addEventListener('focusout',()=>card.classList.remove('keyboard-active'));
});
