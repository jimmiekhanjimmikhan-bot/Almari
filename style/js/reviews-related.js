/* Almari product reviews and related products */
(function(){
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function reviewDialog(fb,button){
  const old=document.getElementById('almari-review-dialog');if(old)old.remove();
  const pid=button.dataset.productId,name=button.dataset.productName||'Product';
  const modal=document.createElement('div');modal.id='almari-review-dialog';modal.className='review-modal';
  modal.innerHTML='<form class="review-dialog card"><button type="button" class="review-close" aria-label="Close">×</button><h2>Review this product</h2><p>'+esc(name)+'</p><label for="review-rating">Your rating</label><select id="review-rating" required><option value="5">★★★★★ - Excellent</option><option value="4">★★★★ - Good</option><option value="3">★★★ - Average</option><option value="2">★★ - Poor</option><option value="1">★ - Very poor</option></select><label for="review-text">Your review</label><textarea id="review-text" rows="4" maxlength="1000" placeholder="Share your experience..." required></textarea><button class="btn block" type="submit">Submit review</button><p class="review-message" role="status"></p></form>';
  document.body.append(modal);
  modal.querySelector('.review-close').onclick=()=>modal.remove();
  modal.addEventListener('click',e=>{if(e.target===modal)modal.remove()});
  modal.querySelector('form').addEventListener('submit',async e=>{
   e.preventDefault();const user=fb.auth.currentUser;if(!user){location.href='login.html';return}
   const submit=modal.querySelector('[type=submit]'),message=modal.querySelector('.review-message');submit.disabled=true;
   try{const rating=Number(modal.querySelector('#review-rating').value),text=modal.querySelector('#review-text').value.trim();if(!text)throw new Error('Please write a review.');const ref=fb.db.ref('productReviews/'+pid);const existing=await ref.orderByChild('userId').equalTo(user.uid).once('value');if(existing.exists())throw new Error('You have already reviewed this product.');await ref.push({userId:user.uid,userName:user.displayName||user.email?.split('@')[0]||'Customer',rating,text,productId:pid,productName:name,orderId:button.dataset.orderId||'',createdAt:firebase.database.ServerValue.TIMESTAMP});message.textContent='Thank you! Your review has been submitted.';setTimeout(()=>modal.remove(),900)}
   catch(err){message.textContent=err.message||'Could not submit review.';submit.disabled=false}
  });
 }
 async function renderProductExtras(fb){
  const pid=new URLSearchParams(location.search).get('id');if(!pid)return;
  const root=document.querySelector('.pd');if(!root)return;
  const extras=document.createElement('section');extras.className='product-extras reveal';extras.innerHTML='<h2>Customer Reviews</h2><div id="product-review-list" class="grid"></div><h2 class="related-heading">You may also like</h2><div id="related-products" class="pgrid"></div>';root.parentElement.append(extras);
  try{
   const [reviewSnap,productSnap,allSnap]=await Promise.all([fb.db.ref('productReviews/'+pid).once('value'),fb.db.ref('products/'+pid).once('value'),fb.db.ref('products').once('value')]);
   const reviews=Object.values(reviewSnap.val()||{}),list=extras.querySelector('#product-review-list');
   if(!reviews.length)list.innerHTML='<p class="mut">No reviews yet. Be the first to review this product after delivery.</p>';
   else{const avg=reviews.reduce((n,r)=>n+Number(r.rating||0),0)/reviews.length;const summary=document.createElement('p');summary.className='review-summary';summary.textContent='★ '+avg.toFixed(1)+' out of 5 · '+reviews.length+' review(s)';list.append(summary);reviews.sort((a,b)=>(b.createdAt||0)-(a.createdAt||0)).forEach(r=>{const card=document.createElement('article');card.className='rev';const name=document.createElement('b');name.textContent=r.userName||'Customer';const stars=document.createElement('p');stars.className='stars';stars.textContent='★'.repeat(Math.max(1,Math.min(5,Number(r.rating)||1)));const body=document.createElement('p');body.textContent=r.text||'';card.append(name,stars,body);list.append(card)})}
   const current=productSnap.val()||{},items=allSnap.val()||{},related=Object.entries(items).filter(([id,p])=>id!==pid&&p&&p.active!==false&&Number(p.stock??1)>0&&String(p.category||'').toLowerCase()===String(current.category||'').toLowerCase()).slice(0,8);
   const grid=extras.querySelector('#related-products');if(!related.length){grid.innerHTML='<p class="mut">More products coming soon.</p>';return}
   related.forEach(([id,p])=>{const card=document.createElement('article');card.className='pc reveal';const link=document.createElement('a');link.className='product-link';link.href='product.html?id='+encodeURIComponent(id);const image=document.createElement('div');image.className='im';const img=document.createElement('img');img.src=p.image||'';img.alt=p.name||'Product';img.loading='lazy';image.append(img);const title=document.createElement('b');title.textContent=p.name||'Product';const price=document.createElement('p');price.className='pr';price.textContent='PKR '+Number(p.price||0).toLocaleString('en-PK');link.append(image,title,price);card.append(link);grid.append(card)});
   observeReveals();
  }catch(e){console.error('Product reviews/related products could not load',e)}
 }
 function observeReveals(){document.querySelectorAll('.pc,.pd,.banner,.order-card').forEach(el=>el.classList.add('reveal'));const els=document.querySelectorAll('.reveal:not(.revealed)');if(!('IntersectionObserver'in window)){els.forEach(x=>x.classList.add('revealed'));return}const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');io.unobserve(e.target)}}),{threshold:.08});els.forEach(x=>io.observe(x))}
 document.addEventListener('click',async e=>{const b=e.target.closest('.review-order-button');if(!b)return;try{const fb=await window.almariFirebaseReady;if(!fb.auth.currentUser){location.href='login.html';return}reviewDialog(fb,b)}catch(err){console.error(err);alert('Please sign in to submit a review.')}});
 document.addEventListener('DOMContentLoaded',()=>{observeReveals();if(document.querySelector('.pd'))window.almariFirebaseReady.then(renderProductExtras).catch(console.error)});
})();