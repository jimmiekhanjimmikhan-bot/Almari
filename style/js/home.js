document.addEventListener('DOMContentLoaded',()=>{
 let s=5*3600+12*60+33;const t=document.getElementById("timer");
 if(t)setInterval(()=>{if(s>0)s--;const p=n=>String(n).padStart(2,"0");t.textContent=p(s/3600|0)+':'+p(s%3600/60|0)+':'+p(s%60)},1000);
 const grid=document.querySelector('.pgrid');if(!grid)return;
 window.almariFirebaseReady.then(async fb=>{
  const snap=await fb.db.ref('products').once('value'),data=snap.val()||{};
  const items=Object.entries(data).filter(([,p])=>p&&p.active!==false&&Number(p.stock??0)>0);
  if(!items.length)return;
  grid.replaceChildren();
  items.slice(0,12).forEach(([id,p])=>{
   const card=document.createElement('div');card.className='pc';
   const link=document.createElement('a');link.className='product-link';link.href='product.html?id='+encodeURIComponent(id);
   const box=document.createElement('div');box.className='im';
   if(p.image){const img=document.createElement('img');img.src=p.image;img.alt=p.name||'Product';img.loading='lazy';img.onerror=()=>{img.onerror=null;box.textContent='📦'};box.append(img)}else box.textContent='📦';
   const name=document.createElement('b');name.textContent=p.name||'Product';link.append(box,name);
   const price=document.createElement('div');price.className='pr';price.textContent='Rs. '+Number(p.price||0).toLocaleString('en-PK');
   const category=document.createElement('div');category.textContent=p.category||'Other';
   const button=document.createElement('button');button.className='btn block';button.type='button';button.style.marginTop='8px';button.textContent='Add to Cart';
   button.addEventListener('click',()=>{const cart=almariGet('cart',[]),found=cart.find(x=>x.productId===id);if(found)found.qty++;else cart.push({productId:id,name:p.name,price:price.textContent,image:p.image||'',qty:1});almariSet('cart',cart);updateCartCount();almariToast((p.name||'Product')+' added to cart')});
   card.append(link,price,category,button);grid.append(card);
  });
 }).catch(e=>console.error('Could not load Almari home products',e));
});