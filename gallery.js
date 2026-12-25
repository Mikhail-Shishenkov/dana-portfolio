(()=>{const dialog=document.querySelector('#viewer');if(!dialog)return;const image=dialog.querySelector('img'),caption=dialog.querySelector('.dialog-caption'),count=dialog.querySelector('.counter'),prev=dialog.querySelector('.prev'),next=dialog.querySelector('.next');let group=[],i=0,origin;function show(){const el=group[i].querySelector('img');image.src=el.src;image.alt=el.alt;caption.textContent=el.alt;count.textContent=(i+1)+' / '+group.length;prev.disabled=i===0;next.disabled=i===group.length-1}function shift(n){if(i+n>=0&&i+n<group.length){i+=n;show()}}document.querySelectorAll('.shot').forEach(b=>b.addEventListener('click',()=>{origin=b;group=[...document.querySelectorAll('.shot')].filter(x=>x.dataset.group===b.dataset.group);i=group.indexOf(b);show();dialog.showModal();document.body.style.overflow='hidden';dialog.querySelector('.close').focus()}));prev.addEventListener('click',()=>shift(-1));next.addEventListener('click',()=>shift(1));dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')shift(-1);if(e.key==='ArrowRight')shift(1)});dialog.addEventListener('close',()=>{document.body.style.overflow='';image.removeAttribute('src');origin?.focus()})})();
const menu=document.querySelector('.menu'),nav=document.querySelector('#sections');
menu.hidden=false;
function toggleMenu(open){menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Закрыть ×':'Меню';nav.classList.toggle('open',open)}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
nav.onclick=()=>toggleMenu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}});
let start;
const photo=document.querySelector('.dialog-image');
photo.ontouchstart=e=>{start=e.touches.length===1?e.touches[0].clientX:null};
photo.ontouchend=e=>{if(start==null)return;const delta=e.changedTouches[0].clientX-start;if(Math.abs(delta)>60)document.querySelector(delta<0?'.next':'.prev').click();start=null};
