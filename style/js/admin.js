document.addEventListener('DOMContentLoaded',()=>{
 const table=document.getElementById('t'),search=document.getElementById('s');
 const rows=()=>[...table.querySelectorAll('tr')].slice(1);
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function renderRow(id,p){
  const tr=document.createElement('tr');tr.dataset.productId=id;
  tr.innerHTML='<td></td><td></td><td></td><td></td><td></td><td><span class="chip">Active</span></td><td><button class="btn line sm edit" type="button">Edit</button> <button class="btn lor sm del" type="button">Delete</button></td>';
  [id,p.name,p.category,p.price,p.stock??0].forEach((v,i)=>tr.children[i].textContent=String(v));
  table.appendChild(tr);wireRow(tr);return tr;
 }
 let fb=null;
 async function adminDb(){
  fb=await window.almariFirebaseReady;
  const user=fb.auth.currentUser;if(!user)throw new Error('Please sign in with your admin account.');
  const token=await user.getIdTokenResult(true);if(token.claims.admin!==true)throw new Error('This account does not have admin permission.');
  return fb.db.ref('products');
 }
 async function loadProducts(){
  try{
   const ref=await adminDb(),snap=await ref.once('value');
   rows().forEach(r=>r.remove());
   const data=snap.val()||{};
   Object.entries(data).forEach(([id,p])=>{if(p&&p.active!==false)renderRow(id,p)});
   const stat=document.querySelector('.stats .card b');if(stat)stat.textContent=String(Object.keys(data).length);
  }catch(e){console.error(e);almariToast(e.message||'Could not load products.')}
 }
 function wireRow(row){
  const id=row.dataset.productId;
  row.querySelector('.del')?.addEventListener('click',async()=>{
   if(!id||!confirm('Delete this product from Almari?'))return;
   try{const ref=await adminDb();await ref.child(id).remove();row.remove();almariToast('Product deleted.')}
   catch(e){console.error(e);almariToast(e.message||'Delete failed.')}
  });
  row.querySelector('.edit')?.addEventListener('click',async()=>{
   if(!id)return;
   try{
    const ref=await adminDb(),snap=await ref.child(id).once('value'),p=snap.val()||{};
    const name=prompt('Product name:',p.name||'');if(name===null)return;
    const category=prompt('Category:',p.category||'');if(category===null)return;
    const price=prompt('Price (numbers only):',p.price||'');if(price===null)return;
    const stock=prompt('Stock quantity:',p.stock??0);if(stock===null)return;
    const image=prompt('Product image URL:',p.image||'');if(image===null)return;
    const description=prompt('Product description:',p.description||'');if(description===null)return;
    if(!name.trim()||!category.trim()||!Number.isFinite(Number(price))||Number(price)<0||!Number.isInteger(Number(stock))||Number(stock)<0){almariToast('Please enter valid name, category, price and stock.');return}
    await ref.child(id).update({name:name.trim(),category:category.trim(),price:Number(price),stock:Number(stock),image:image.trim(),description:description.trim(),updatedAt:firebase.database.ServerValue.TIMESTAMP});
    row.remove();renderRow(id,{...p,name:name.trim(),category:category.trim(),price:Number(price),stock:Number(stock)});almariToast('Product updated.');
   }catch(e){console.error(e);almariToast(e.message||'Update failed.')}
  });
 }
 const add=[...document.querySelectorAll('button')].find(b=>/Add Product/i.test(b.textContent));
 if(add)add.onclick=async()=>{
  try{
   const ref=await adminDb();
   const name=prompt('Product name:');if(!name||!name.trim())return;
   const category=prompt('Choose category (Electronics, Fashion, Home & Living, Beauty, Groceries, or another):');if(!category||!category.trim())return;
   const price=prompt('Price (numbers only, PKR):');if(price===null)return;
   const stock=prompt('Available stock quantity:','1');if(stock===null)return;
   const image=prompt('Product image URL (https://...):');if(image===null)return;
   const description=prompt('Product description:','');if(description===null)return;
   if(!Number.isFinite(Number(price))||Number(price)<0||!Number.isInteger(Number(stock))||Number(stock)<0){almariToast('Enter a valid price and whole-number stock quantity.');return}
   const item={name:name.trim(),category:category.trim(),price:Number(price),currency:'PKR',stock:Number(stock),image:image.trim(),description:description.trim(),rating:0,active:true,createdAt:firebase.database.ServerValue.TIMESTAMP,updatedAt:firebase.database.ServerValue.TIMESTAMP,createdBy:fb.auth.currentUser.uid};
   const created=ref.push();await created.set(item);renderRow(created.key,item);almariToast('Product added. It will appear in its category and filters.');
  }catch(e){console.error(e);almariToast(e.message||'Could not add product.')}
 };
 if(search)search.addEventListener('input',e=>rows().forEach(r=>r.style.display=r.textContent.toLowerCase().includes(e.target.value.toLowerCase())?'':'none'));
 const side=document.querySelector('.adm aside');if(side){const top=document.querySelector('.adm');const btn=document.createElement('button');btn.className='menu-toggle admin-menu-toggle';btn.type='button';btn.innerHTML='<span></span><span></span><span></span>';btn.setAttribute('aria-label','Open admin menu');top.insertBefore(btn,top.firstChild);btn.onclick=()=>{side.classList.toggle('mobile-open');btn.setAttribute('aria-expanded',String(side.classList.contains('mobile-open')))};side.querySelectorAll('a').forEach(a=>a.addEventListener('click',e=>{if(a.getAttribute('href')==='#'){e.preventDefault();almariToast(a.textContent.trim()+' section is not connected yet.')}}))}
 const publish=document.getElementById('publish-site-update');
 if(publish)publish.addEventListener('click',async()=>{try{const ref=await adminDb(),user=fb.auth.currentUser;const title=prompt('Update title:','New update from Almari');if(!title)return;const body=prompt('Message for users:','We have updated the Almari store.');if(!body)return;await fb.db.ref('siteUpdates').push({title,body,createdBy:user.uid,createdAt:firebase.database.ServerValue.TIMESTAMP});almariToast('Update published.')}catch(e){console.error(e);almariToast(e.message||'Could not publish update.')}});
 loadProducts();
});