document.addEventListener('DOMContentLoaded',()=>{
 const params=new URLSearchParams(location.search);
 const name=(params.get('name')||'Wireless Headphones').trim().slice(0,100);
 const title=document.querySelector('.pd h2');
 const breadcrumb=document.querySelector('.wrap > p');
 const products={
  'Wireless Earbuds Pro':{price:'Rs. 3,499',description:'Enjoy clear wireless audio in a compact design, with a comfortable fit for music, calls and everyday use.'},
  'Smart Watch Series X':{price:'Rs. 7,999',description:'Track your daily activity, check notifications and stay connected with a stylish smartwatch designed for everyday use.'},
  "Men's Running Sneakers":{price:'Rs. 4,299',description:'Lightweight running sneakers designed for everyday comfort, walking and active use.'},
  'Kitchen Blender 500W':{price:'Rs. 5,499',description:'A practical 500W kitchen blender for preparing smoothies, sauces and everyday kitchen mixes.'},
  'Travel Backpack Waterproof':{price:'Rs. 2,899',description:'A versatile water-resistant backpack with useful storage for commuting, travel and everyday carry.'},
  'LED Desk Lamp with Charger':{price:'Rs. 2,199',description:'A modern desk lamp designed to provide focused light for reading, studying and working.'},
  'LED Desk Lamp':{price:'Rs. 2,199',description:'A modern desk lamp designed to provide focused light for reading, studying and working.'},
  'Wireless Headphones':{price:'₹1,299',description:'Enjoy wireless listening with comfortable headphones for music, calls and daily use.'},
  'Running Shoes':{price:'₹2,499',description:'Comfortable running shoes for daily walks, workouts and casual wear.'},
  'Ceramic Coffee Mug':{price:'₹399',description:'A reusable ceramic mug for coffee, tea and other hot drinks.'},
  'Face Serum':{price:'₹749',description:'A daily skincare serum. Check the product packaging for ingredients and usage instructions.'},
  'Smartwatch':{price:'₹3,999',description:'A practical smartwatch for checking notifications and tracking everyday activity.'},
  'Cotton T-shirt':{price:'₹599',description:'A simple cotton T-shirt designed for comfortable everyday wear.'},
  'Desk Lamp':{price:'₹1,199',description:'A compact desk lamp for reading, studying and working.'},
  'Lipstick':{price:'₹349',description:'A cosmetic lipstick for everyday makeup. Check the product packaging for shade and ingredients.'}
 };
 if(title){
  title.textContent=name;
  document.title=name+' | Almari';
  if(breadcrumb)breadcrumb.textContent='Home › Products › '+name;
  const product=products[name];
  const price=document.querySelector('.pd .price');
  if(price&&product)price.firstChild.textContent=product.price+' ';
  const description=document.getElementById('d');
  if(description)description.textContent=product?.description||'Product details will be added soon. Please check the product information before ordering.';
  const image=typeof productImageFor==='function'?productImageFor(name):'';
  const big=document.querySelector('.big img');
  if(big&&image)big.src=image;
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
