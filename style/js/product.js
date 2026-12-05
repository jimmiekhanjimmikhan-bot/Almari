document.addEventListener('DOMContentLoaded',()=>{
 const params=new URLSearchParams(location.search);
 const name=(params.get('name')||'Wireless Headphones').trim().slice(0,100);
 const title=document.querySelector('.pd h2');
 const breadcrumb=document.querySelector('.wrap > p');
 const products={
  'Terracotta Ripple Planter':{price:'PKR 1,850',description:'A hand-finished terracotta planter with a soft ripple texture and warm clay tone. Ideal for small indoor plants, herbs and shelf styling.',image:'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=700&q=80'},
  'Amber Glow Table Lantern':{price:'PKR 3,200',description:'A warm amber glass table lantern that creates a soft evening glow on side tables, shelves and covered patios.',image:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80'},
  'Indigo Loom Cushion Pair':{price:'PKR 2,450',description:'A pair of textured indigo cushion covers with a woven finish, designed to add a calm accent to sofas and beds.',image:'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=700&q=80'},
  'Olive Weave Storage Basket':{price:'PKR 1,650',description:'A handwoven olive-toned basket for organizing throws, magazines, toys and everyday household items.',image:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=80'},
  'Marble Edge Serving Board':{price:'PKR 2,900',description:'A polished serving board with a natural marble edge, suitable for presenting snacks, cheese and small dishes.',image:'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=700&q=80'},
  'Sandstone Linen Throw':{price:'PKR 3,750',description:'A soft sandstone-colored linen-blend throw for layering across a sofa, reading chair or bed.',image:'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=700&q=80'},
  'Celadon Arc Vase':{price:'PKR 2,150',description:'A sculptural celadon ceramic vase with a curved silhouette, made for dried stems or display on its own.',image:'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=700&q=80'},
  'Copper Rim Tea Canister':{price:'PKR 1,250',description:'A lidded tea canister with a copper-tone rim to keep tea bags and loose leaves neatly stored.',image:'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=80'}
 };;
 if(title){
  title.textContent=name;
  document.title=name+' | Almari';
  if(breadcrumb)breadcrumb.textContent='Home › Products › '+name;
  const product=products[name];
  const price=document.querySelector('.pd .price');
  if(price&&product)price.firstChild.textContent=product.price+' ';
  const description=document.getElementById('d');
  if(description)description.textContent=product?.description||'Product details will be added soon. Please check the product information before ordering.';
  const image=product?.image||'';
  const big=document.querySelector('.big img');
  if(big&&image){big.src=image;big.alt=name;}
  document.querySelectorAll('.thumbs img').forEach(img=>{if(image)img.src=image});
 }

 // Load admin-created products from the shared Firebase catalog by product ID.
 const productId=params.get('id');
 if(productId){
  window.almariFirebaseReady.then(async fb=>{
   const snap=await fb.db.ref('products/'+productId).once('value'),p=snap.val();
   if(!p||p.active===false){if(title)title.textContent='Product not available';return}
   if(title)title.textContent=p.name||'Product';
   document.title=(p.name||'Product')+' | Almari';
   if(breadcrumb)breadcrumb.textContent='Home › '+(p.category||'Products')+' › '+(p.name||'Product');
   const price=document.querySelector('.pd .price');
   if(price)price.textContent='PKR '+Number(p.price||0).toLocaleString('en-PK');
   const description=document.getElementById('d');if(description)description.textContent=p.description||'No description available.';
   const big=document.querySelector('.big img');
   if(big&&p.image){big.src=p.image;big.alt=p.name||'Product image';big.onerror=()=>{big.onerror=null;big.alt='Product image unavailable'}}
   document.querySelectorAll('.thumbs img').forEach(img=>{if(p.image){img.src=p.image;img.alt=(p.name||'Product')+' image'}});
   const addButtons=document.querySelectorAll('.pd .btn');
   addButtons.forEach(btn=>btn.addEventListener('click',()=>{
    const item={name:p.name||'Product',price:'PKR '+Number(p.price||0).toLocaleString('en-PK'),image:p.image||'',qty:Number(document.getElementById('q')?.textContent)||1,productId};
    const cart=almariGet('cart',[]),existing=cart.find(x=>x.productId===productId);
    if(existing)existing.qty+=item.qty;else cart.push(item);
    almariSet('cart',cart);updateCartCount();almariToast((p.name||'Product')+' added to cart');
   }));
  }).catch(e=>console.error('Could not load product from Firebase',e));
 }

 let quantity=1;
 const q=document.getElementById('q'),plus=document.getElementById('p'),minus=document.getElementById('m');
 if(plus&&q)plus.addEventListener('click',()=>{quantity++;q.textContent=quantity});
 if(minus&&q)minus.addEventListener('click',()=>{quantity=Math.max(1,quantity-1);q.textContent=quantity});
 const pick=(selector,el)=>{document.querySelectorAll(selector).forEach(x=>x.classList.remove('on'));el.classList.add('on')};
 document.querySelectorAll('.dots i').forEach(d=>d.addEventListener('click',()=>pick('.dots i',d)));
 document.querySelectorAll('.thumbs div').forEach(t=>t.addEventListener('click',()=>{pick('.thumbs div',t);const src=t.querySelector('img')?.src,big=document.querySelector('.big img');if(src&&big)big.src=src}));
 document.querySelectorAll('.tabs div').forEach(t=>t.addEventListener('click',()=>{pick('.tabs div',t);const d=document.getElementById('d'),reviews=document.querySelector('.pd .grid');if(d)d.hidden=t.dataset.t!=='d';if(reviews)reviews.hidden=t.dataset.t!=='r'}));
});
