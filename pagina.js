'use strict';
const samples = window.AMOSTRAS_MESA;
const money = new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
const modal = document.getElementById('modal');
const body = document.getElementById('modal-body');
const rail = document.getElementById('amostras');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const marker = text => '<div class="eyebrow modal-kicker">'+text+'</div>';
const heading = text => '<h2 class="modal-title" id="modal-title">'+text+'</h2>';
const action = (label,key) => '<button type="button" class="btn" data-buy="'+key+'">'+label+' <span aria-hidden="true">→</span></button>';
function stored(key){try{return sessionStorage.getItem('mesa.lp.'+key)==='1'}catch{return false}}
function remember(key){try{sessionStorage.setItem('mesa.lp.'+key,'1')}catch{/* Session memory is sufficient when storage is unavailable. */}}
let special=stored('especial'),seen=stored('saida'),focusTarget=null,spinTimer=0,checkoutStarted=false;
function refreshPrice(){document.querySelectorAll('[data-price]').forEach(el=>el.textContent=special?'19,90':'27')}
refreshPrice();
rail.innerHTML=samples.map(r=>'<article class="card"><button type="button" data-sample="'+r.id+'" aria-label="Abrir ficha de '+esc(r.title)+'"><img src="'+r.image+'" srcset="'+r.thumbnailSrcset+'" sizes="(max-width: 680px) min(80vw, 340px), (max-width: 950px) 36vw, min(31vw, 400px)" width="640" height="344" style="height:auto" decoding="async" alt="" loading="lazy"><div class="card-content"><span class="card-cat">'+esc(r.categoryLabel)+'</span><h3>'+esc(r.title)+'</h3><div class="card-meta"><b>'+r.protein+' g de proteína</b><span>≈ '+money.format(r.cost)+' / porção ↗</span></div></div></button></article>').join('');
function arrows(){
 document.getElementById('prev').disabled=rail.scrollLeft<2;
 document.getElementById('next').disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2;
}
function move(n){const cards=rail.querySelectorAll('.card');rail.scrollBy({left:n*(cards[1].offsetLeft-cards[0].offsetLeft),behavior:reducedMotion.matches?'instant':'smooth'})}
document.getElementById('prev').onclick=()=>move(-1);
document.getElementById('next').onclick=()=>move(1);
rail.addEventListener('scroll',arrows,{passive:true});window.addEventListener('resize',arrows);requestAnimationFrame(arrows);
function openModal(html,style=''){
 if(!modal.open)focusTarget=document.activeElement;
 modal.className=style;body.innerHTML=html;
 if(!modal.open){modal.showModal();document.body.style.overflow='hidden'}
 modal.scrollTop=0;document.getElementById('fechar').focus({preventScroll:true});
}
function close(){if(modal.open)modal.close()}
document.getElementById('fechar').onclick=close;
modal.addEventListener('close',()=>{
 clearTimeout(spinTimer);document.body.style.overflow='';
 if(focusTarget?.isConnected)focusTarget.focus({preventScroll:true});
});
modal.addEventListener('click',e=>{
 const b=modal.getBoundingClientRect();
 if(e.target===modal&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))close();
});
function sample(id){
 const r=samples.find(item=>item.id===id);
 if(!r)return;
 const facts=[r.time,r.servings+(r.servings===1?' porção':' porções'),r.protein+' g de proteína',r.kcal+' kcal',r.carbs+' g de carboidratos',r.fat+' g de gorduras','≈ '+money.format(r.cost)+' por porção'];
 openModal('<img class="sample-cover" src="'+r.image+'" alt="">'+marker(esc(r.categoryLabel))+heading(esc(r.title))+'<div class="sample-facts">'+facts.map(s=>'<span>'+s+'</span>').join('')+'</div><p class="small">Valores nutricionais por porção. Preços e composição são estimativas.</p><h3>Ingredientes</h3><ul>'+r.ingredients.map(i=>'<li>'+esc(i)+'</li>').join('')+'</ul><h3>Modo de preparo</h3><ol>'+r.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol><button class="btn" data-plans>Ver planos</button>','sample');
}
function upgrade(){
 const value='19,90';
 openModal(marker('Antes de seguir com o Básico')+heading('Quer levar o kit <em>completo?</em>')+
 '<p>O Premium inclui o mesmo e-book com as 150 receitas e acrescenta o app com favoritos, o planner semanal e o guia de substituições.</p>'+
 '<div class="price"><del>R$ 37</del> <span>R$</span> '+value+'</div><p>7 dias de garantia nos dois planos.</p>'+
 action('Escolher Premium por R$ '+value,'saida')+'<button class="secondary" data-buy="basico">Continuar com o Básico por R$ 10</button>');
}
function checkout(key){
 const selected=key==='premium'&&special?'saida':key;
 const options={basico:['Básico','10'],premium:['Premium','27'],saida:['Premium','19,90']};
 if(!Object.hasOwn(options,selected))return;
 const raw=(window.CHECKOUT_MESA?.[selected]||'').trim();
 let url;
 try{url=new URL(raw)}catch{/* No destination configured. */}
 if(url?.protocol==='https:'&&url.hostname&&!url.username&&!url.password){
  const campaign = new URLSearchParams(window.location.search);
  for (const [key, value] of campaign) {
   if ((/^utm_[a-z0-9_]+$/i.test(key) || key === 'src') && value && !url.searchParams.has(key)) {
    url.searchParams.set(key, value);
   }
  }
  checkoutStarted=true;
  window.location.assign(url.href);
  return;
 }
 const [name,price]=options[selected];
 openModal(marker('Plano selecionado')+heading(name+' por R$ '+price)+'<p>O checkout deste plano ainda está indisponível. Tente novamente mais tarde.</p><button class="btn" data-plans>Voltar aos planos</button>');
}
function result(){
 openModal(marker('Oferta liberada')+heading('Premium por <em>R$ 19,90.</em>')+'<p>Você leva o e-book, o app e os dois bônus, com a mesma garantia de 7 dias.</p>'+action('Acessar o Premium por R$ 19,90','saida')+'<button class="secondary" data-dismiss>Continuar na página</button>','wheel-offer');
}
function exitOffer(){
 if(modal.open||checkoutStarted||seen||special)return;
 seen=true;remember('saida');
 const benefits = [
  ['Planner', 'semanal'],
  ['Biblioteca', 'no celular'],
  ['Premium', 'R$ 19,90'],
  ['Guia de', 'substituições'],
  ['150 receitas', 'em PDF'],
  ['Desconto de', 'R$ 7,10']
 ];
 const slices = benefits.map(([first, second], index) => {
  const angle = (index * 60 + 30) * Math.PI / 180;
  const x = 50 + 33 * Math.sin(angle);
  const y = 50 - 33 * Math.cos(angle);
  const winner = index === 2 ? ' winner' : '';
  return `<span class="wheel-label${winner}" style="left:${x}%;top:${y}%"><span>${first}<br>${second}</span></span>`;
 }).join('');
 const wheel = '<div class="wheelbox" aria-hidden="true"><div class="wheel">'+slices+'</div><div class="wheel-hub"><img src="./assets/marca.svg" alt=""></div></div>';
 openModal(marker('Oferta de saída')+heading('Seu kit completo por <em>R$ 19,90.</em>')+
  '<p>Os benefícios da roleta vêm juntos. Gire para liberar o Premium com <strong>R$ 7,10 de desconto</strong> sobre o plano de R$ 27.</p>'+
  wheel+'<button class="btn" id="spin">Girar e liberar meu Premium</button><button class="secondary" data-dismiss>Agora não</button>','wheel-offer');
 document.getElementById('spin').onclick=e=>{
  e.currentTarget.disabled=true;e.currentTarget.textContent='Liberando oferta…';body.querySelector('.wheel').classList.add('turn');
  special=true;remember('especial');refreshPrice();
  spinTimer=setTimeout(()=>{if(modal.open)result()},reducedMotion.matches?300:3050);
 };
}
document.getElementById('basic').onclick=upgrade;
document.addEventListener('click',e=>{
 const el=e.target.closest('button');if(!el)return;
 if(el.hasAttribute('data-sample'))sample(Number(el.dataset.sample));
 else if(el.hasAttribute('data-buy'))checkout(el.dataset.buy);
 else if(el.hasAttribute('data-plans')){close();let p=document.getElementById('planos');p.scrollIntoView();document.getElementById('basic').focus({preventScroll:true})}
 else if(el.hasAttribute('data-dismiss'))close();
});
const started=Date.now();let touched=false,depth=0,lastY=window.scrollY,highPoint=lastY;
const engaged=()=>touched&&Date.now()-started>=3500;
document.addEventListener('pointerdown',()=>{touched=true},{once:true,passive:true});
document.addEventListener('mousemove',()=>{touched=true},{once:true,passive:true});
document.addEventListener('mouseout',e=>{
 if(engaged()&&!e.relatedTarget&&e.clientY<=5&&matchMedia('(hover:hover) and (pointer:fine)').matches)exitOffer();
});
window.addEventListener('scroll',()=>{
 const y=window.scrollY;depth=Math.max(depth,y);if(y>40)touched=true;
 if(y>lastY)highPoint=y;
 if(!modal.open&&engaged()&&matchMedia('(pointer:coarse)').matches&&depth>innerHeight*.8&&highPoint-y>innerHeight*.5&&y<80)exitOffer();
 lastY=y;
},{passive:true});
window.addEventListener('pageshow',()=>{checkoutStarted=false});
