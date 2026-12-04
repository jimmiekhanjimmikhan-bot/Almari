document.addEventListener('DOMContentLoaded',()=>{
 const grid=document.getElementById('product-grid');
 if(!grid)return;
 const cards=[...grid.querySelectorAll('.pc')];
 const pills=[...document.querySelectorAll('#category-pills [data-category]')];
 const params=new URLSearchParams(location.search);
 const query=(params.get('search')||'').trim().toLowerCase();
 let active=params.get('category')||'All';
 const count=document.getElementById('results-count');
 const empty=document.getElementById('no-products');
 const sort=document.getElementById('sort-products');
 const selected=(name)=>[...document.querySelectorAll('input[name="'+name+'"]:checked')].map(x=>x.value);
 function matchesPrice(price,ranges){
  if(!ranges.length)return true;
  return ranges.some(r=>{const [min,max]=r.split('-').map(Number);return price>=min&&price<=max});
 }
 function apply(){
  const prices=selected('price'),ratings=selected('rating');
  cards.forEach(card=>{
   const category=(card.dataset.category||'').toLowerCase();
   const name=card.querySelector('b')?.textContent.toLowerCase()||'';
   const price=Number(card.dataset.price)||0,rating=Number(card.dataset.rating)||0;
   const categoryOK=active==='All'||category===active.toLowerCase();
   const searchOK=!query||(name+' '+category).includes(query);
   const priceOK=matchesPrice(price,prices);
   const ratingOK=!ratings.length||ratings.some(v=>rating>=Number(v));
   card.hidden=!(categoryOK&&searchOK&&priceOK&&ratingOK);
  });
  const visible=cards.filter(c=>!c.hidden);
  if(count)count.textContent='Showing '+visible.length+' of '+cards.length+' products';
  if(empty)empty.hidden=visible.length!==0;
  pills.forEach(p=>{const on=p.dataset.category===active;p.classList.toggle('on',on);p.setAttribute('aria-pressed',String(on))});
 }
 pills.forEach(p=>p.addEventListener('click',()=>{active=p.dataset.category;apply()}));
 document.querySelectorAll('input[name="price"],input[name="rating"]').forEach(x=>x.addEventListener('change',apply));
 if(sort)sort.addEventListener('change',()=>{
  const mode=sort.value;
  const sorted=[...cards].sort((a,b)=>{
   const pa=Number(a.dataset.price)||0,pb=Number(b.dataset.price)||0;
   const ra=Number(a.dataset.rating)||0,rb=Number(b.dataset.rating)||0;
   return mode==='price-low'?pa-pb:mode==='price-high'?pb-pa:mode==='rating'?rb-ra:0;
  });
  sorted.forEach(c=>grid.appendChild(c));apply();
 });
 const clear=document.getElementById('clear-filters');
 if(clear)clear.addEventListener('click',()=>{
  document.querySelectorAll('input[name="price"],input[name="rating"]').forEach(x=>x.checked=false);
  active='All';if(sort)sort.value='popular';cards.forEach(c=>grid.appendChild(c));apply();
 });
 apply();
});