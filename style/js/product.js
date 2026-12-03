document.addEventListener('DOMContentLoaded',()=>{
 const params=new URLSearchParams(location.search);
 const name=params.get('name');
 const title=document.querySelector('.pd h2');
 const breadcrumb=document.querySelector('.wrap > p');
 if(name&&title){
  const safeName=name.slice(0,100);
  title.textContent=safeName;
  document.title=safeName+' | Almari';
  if(breadcrumb)breadcrumb.textContent='Home › Products › '+safeName;
  const priceMap={
   'Wireless Earbuds Pro':'Rs. 3,499','Smart Watch Series X':'Rs. 7,999',"Men's Running Sneakers":'Rs. 4,299',
   'Kitchen Blender 500W':'Rs. 5,499','Travel Backpack Waterproof':'Rs. 2,899','LED Desk Lamp':'Rs. 2,199',
   'Wireless Headphones':'₹1,299','Running Shoes':'₹2,499','Ceramic Coffee Mug':'₹399','Face Serum':'₹749',
   'Smartwatch':'₹3,999','Cotton T-shirt':'₹599','Desk Lamp':'₹1,199','Lipstick':'₹349'
  };
  const price=document.querySelector('.pd .price');
  if(price&&priceMap[safeName])price.firstChild.textContent=priceMap[safeName]+' ';
  const image=typeof productImageFor==='function'?productImageFor(safeName):'';
  const big=document.querySelector('.big img');
  if(big&&image)big.src=image;
  document.querySelectorAll('.thumbs img').forEach((img,i)=>{if(image)img.src=image});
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