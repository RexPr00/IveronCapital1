
const qs=(s,p=document)=>p.querySelector(s),qsa=(s,p=document)=>[...p.querySelectorAll(s)];
qsa('.lang-trigger').forEach(btn=>btn.addEventListener('click',()=>btn.closest('.lang-dropdown').classList.toggle('open')));
document.addEventListener('click',e=>{if(!e.target.closest('.lang-dropdown'))qsa('.lang-dropdown').forEach(d=>d.classList.remove('open'));});
const drawer=qs('.mobile-drawer'),back=qs('.drawer-backdrop'),burger=qs('.burger');
const focusable='a,button,input,summary,[tabindex]:not([tabindex="-1"])';
let trapHandler=null;
function trap(el){const f=qsa(focusable,el);if(!f.length)return;const first=f[0],last=f[f.length-1];trapHandler=e=>{if(e.key==='Escape')closeDrawer();if(e.key==='Tab'){if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}};document.addEventListener('keydown',trapHandler);first.focus();}
function openDrawer(){drawer.classList.add('open');back.classList.add('show');document.body.style.overflow='hidden';drawer.setAttribute('aria-hidden','false');burger.setAttribute('aria-expanded','true');trap(drawer)}
function closeDrawer(){drawer.classList.remove('open');back.classList.remove('show');document.body.style.overflow='';drawer.setAttribute('aria-hidden','true');burger.setAttribute('aria-expanded','false');if(trapHandler)document.removeEventListener('keydown',trapHandler)}
if(burger)burger.addEventListener('click',openDrawer);qs('.drawer-close')?.addEventListener('click',closeDrawer);back?.addEventListener('click',closeDrawer);
qsa('.mobile-drawer a').forEach(a=>a.addEventListener('click',closeDrawer));
qsa('.faq').forEach(f=>f.addEventListener('toggle',e=>{if(e.target.open)qsa('details',f).forEach(d=>d!==e.target&&(d.open=false));},true));
const modal=qs('[data-modal]');
function openModal(){modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';trap(qs('.modal-panel'));}
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';if(trapHandler)document.removeEventListener('keydown',trapHandler)}
qs('[data-modal-open]')?.addEventListener('click',openModal);qsa('[data-modal-close]').forEach(b=>b.addEventListener('click',closeModal));modal?.addEventListener('click',e=>{if(e.target===modal)closeModal()});
qsa('[data-calc]').forEach(card=>{const fmt=new Intl.NumberFormat(document.documentElement.lang,{style:'currency',currency:'USD',maximumFractionDigits:0});let amount=10000;const sl=qs('input[type=range]',card);const out={low:qs('[data-low]',card),base:qs('[data-base]',card),high:qs('[data-high]',card),m:qs('[data-months]',card)};
const calc=()=>{const m=+sl.value;out.m.textContent=`${m} ${out.m.textContent.split(' ').slice(1).join(' ')}`;const fv=r=>fmt.format(amount*Math.pow(1+r,m));out.low.textContent=fv(.08);out.base.textContent=fv(.115);out.high.textContent=fv(.15)};
qsa('.amt',card).forEach(b=>b.addEventListener('click',()=>{qsa('.amt',card).forEach(x=>x.classList.remove('active'));b.classList.add('active');amount=+b.dataset.amt;calc();}));sl.addEventListener('input',calc);calc();});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});qsa('.section-wrap').forEach(s=>io.observe(s));
