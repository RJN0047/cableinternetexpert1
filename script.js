const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',open)});
const drop=document.querySelector('.drop');
const dropButton=document.querySelector('.drop-btn');
dropButton.addEventListener('click',()=>{const open=drop.classList.toggle('open');dropButton.setAttribute('aria-expanded',open)});
document.addEventListener('click',e=>{if(!drop.contains(e.target)){drop.classList.remove('open');dropButton.setAttribute('aria-expanded','false')}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}));
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');revealObserver.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
const countObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;const el=entry.target;countObserver.unobserve(el);const target=Number(el.dataset.count),decimals=Number(el.dataset.decimals||0),suffix=el.dataset.suffix||'',start=performance.now(),duration=1300;function tick(now){const p=Math.min((now-start)/duration,1),ease=1-Math.pow(1-p,4);el.textContent=(target*ease).toFixed(decimals)+suffix;if(p<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)}),{threshold:.6});
document.querySelectorAll('[data-count]').forEach(el=>countObserver.observe(el));
const slides=document.querySelector('.slides'),cards=[...document.querySelectorAll('.quote-card')],dotsWrap=document.querySelector('.slider-dots');let active=0;
const visibleCount=()=>window.innerWidth<=680?1:3;
function buildDots(){dotsWrap.innerHTML='';const pages=Math.max(1,cards.length-visibleCount()+1);for(let i=0;i<pages;i++){const dot=document.createElement('button');dot.setAttribute('aria-label',`Show testimonial ${i+1}`);dot.addEventListener('click',()=>go(i));dotsWrap.append(dot)}go(Math.min(active,pages-1))}
function go(index){const pages=Math.max(1,cards.length-visibleCount()+1);active=(index+pages)%pages;const card=cards[0];const gap=parseFloat(getComputedStyle(slides).gap)||0;slides.style.transform=`translateX(-${active*(card.getBoundingClientRect().width+gap)}px)`;[...dotsWrap.children].forEach((d,i)=>d.classList.toggle('active',i===active))}
document.querySelector('.prev').addEventListener('click',()=>go(active-1));document.querySelector('.next').addEventListener('click',()=>go(active+1));window.addEventListener('resize',buildDots);buildDots();
const topLink=document.querySelector('.to-top');window.addEventListener('scroll',()=>topLink.classList.toggle('visible',window.scrollY>500),{passive:true});
