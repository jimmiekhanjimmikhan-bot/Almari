document.addEventListener('DOMContentLoaded',async()=>{
 const grid=document.getElementById('product-grid');if(!grid)return;
 const pills=[...document.querySelectorAll('#category-pills [data-category]')],params=new URLSearchParams(location.search);
 const query=(params.get('search')||'').trim().toLowerCase();let active=params.get('category')||'All';
 const count=document.getElementById('results-count'),empty=document.getElementById('no-products'),sort=document.getElementById('sort-products');
 let products=[];
 const money=n=>'Rs. '+Number(n||0).toLocaleString('en-PK');
 function makeCard(id,p){
  const card=document.createElement('article');card.className='pc';card.dataset.id=id;card.dataset.category=p.category||'Other';card.dataset.price=Number(p.price)||0;card.dataset.rating=Number(p.rating)||0;
  const link=document.createElement('a');link.className='product-link';link.href='product.html?id='+encodeURIComponent(id);
  const box=document.createElement('div');box.className='im';
  if(p.image){const img=document.createElement('img');img.src=p.image;img.alt=p.name||'Product';img.loading='lazy';img.onerror=()=>{img.onerror=null;box.textContent='📦'};box.append(img)}else box.textContent='📦';
  const name=document.createElement('b');name.textContent=p.name||'Product';
  link.append(box,name);const price=document.createElement('div');price.className='pr';price.textContent=money(p.price);
  const rating=document.createElement('div');rating.textContent=(Number(p.rating)||0)+'★';
  const btn=document.createElement('button');btn.className='btn block';btn.style.marginTop='8px';btn.type='button';btn.textContent='Add to Cart';
  card.append(link,price,rating,btn);return card;
 }
 function selected(n){return [...document.querySelectorAll('input[name="'+n+'"]:checked')].map(x=>x.value)}
 function apply(){
  const prices=selected('price'),ratings=selected('rating');let cards=[...grid.querySelectorAll('.pc')];
  cards.forEach(c=>{const cat=(c.dataset.category||'').toLowerCase(),name=c.querySelector('b')?.textContent.toLowerCase()||'',price=Number(c.dataset.price)||0,rating=Number(c.dataset.rating)||0;
   const categoryOK=active==='All'||cat===active.toLowerCase(),searchOK=!query||(name+' '+cat).includes(query);
   const priceOK=!prices.length||prices.some(v=>{const [a,b]=v.split('-').map(Number);return price>=a&&price<=b});
   const ratingOK=!ratings.length||ratings.some(v=>rating>=Number(v));
   c.hidden=!(categoryOK&&searchOK&&priceOK&&ratingOK);
  });
  const visible=cards.filter(c=>!c.hidden);if(count)count.textContent='Showing '+visible.length+' of '+cards.length+' products';if(empty)empty.hidden=!!visible.length;
  pills.forEach(p=>{const on=p.dataset.category===active;p.classList.toggle('on',on);p.setAttribute('aria-pressed',String(on))});
 }
 function sortCards(){const mode=sort?.value||'popular',cards=[...grid.querySelectorAll('.pc')];cards.sort((a,b)=>mode==='price-low'?a.dataset.price-b.dataset.price:mode==='price-high'?b.dataset.price-a.dataset.price:mode==='rating'?b.dataset.rating-a.dataset.rating:0).forEach(c=>grid.append(c));apply()}
 pills.forEach(p=>p.addEventListener('click',()=>{active=p.dataset.category;apply()}));
 document.querySelectorAll('input[name="price"],input[name="rating"]').forEach(x=>x.addEventListener('change',apply));
 if(sort)sort.addEventListener('change',sortCards);
 document.getElementById('clear-filters')?.addEventListener('click',()=>{document.querySelectorAll('input[name="price"],input[name="rating"]').forEach(x=>x.checked=false);active='All';if(sort)sort.value='popular';sortCards()});
 try{
  const fb=await window.almariFirebaseReady,snap=await fb.db.ref('products').once('value'),data=snap.val()||{};
  products=Object.entries(data).filter(([,p])=>p&&p.active!==false&&Number(p.stock??0)>0);
  if(products.length){grid.replaceChildren(...products.map(([id,p])=>makeCard(id,p)))}
  else if(!Object.keys(data).length){/* Keep the starter catalog visible until products are added. */}
  else grid.replaceChildren();
 }catch(e){console.error('Could not load live products',e)}
 apply();
});