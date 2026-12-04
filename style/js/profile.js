(function(){
 const $=id=>document.getElementById(id);
 const val=(...xs)=>xs.find(x=>x!==undefined&&x!==null&&String(x).trim()!=='')||'';
 function msg(s){if($('profile-status'))$('profile-status').textContent=s}
 function put(id,v){if($(id))$(id).value=v||''}
 function displayName(user,p){return val(p.displayName,p.fullName,p.name,user.displayName,(user.email||'').split('@')[0],'Almari User')}
 function safeText(tag,text){const n=document.createElement(tag);n.textContent=text;return n}
 function renderAddresses(profile){
  const list=$('profile-address-list');if(!list)return;
  list.replaceChildren();
  const addresses=Array.isArray(profile.addresses)?profile.addresses:[];
  if(!addresses.length){list.append(safeText('p','No saved addresses yet.'));return}
  addresses.forEach(a=>{const card=document.createElement('div');card.className='card';card.style.border='1px solid #eee';card.append(safeText('b',val(a.label,'Address')));card.append(safeText('p',val(a.address,a.fullAddress)));list.append(card)});
 }
 function renderOrders(profile){
  const list=$('profile-orders');if(!list)return;
  list.replaceChildren();
  const orders=Array.isArray(profile.orders)?profile.orders:[];
  if(!orders.length){list.append(safeText('p','No orders yet.'));return}
  orders.slice(0,10).forEach(o=>{const card=document.createElement('div');card.className='card order-card';card.append(safeText('b',val(o.orderNumber,o.id,'Order')));const status=String(val(o.status,'Processing'));card.append(safeText('p',val(o.productName,o.items?.[0]?.name,'Order details')));const st=safeText('small',status);st.className='order-status';card.append(st);const delivered=/delivered/i.test(status);const items=Array.isArray(o.items)?o.items:(o.items&&typeof o.items==='object'?Object.values(o.items):[{productId:o.productId,name:o.productName}]);items.forEach(item=>{if(!delivered)return;const pid=val(item.productId,item.id,o.productId);if(!pid)return;const btn=safeText('button','★ Review this product');btn.type='button';btn.className='btn line sm review-order-button';btn.dataset.productId=pid;btn.dataset.productName=val(item.name,o.productName,'Product');btn.dataset.orderId=val(o.orderId,o.id,o.orderNumber);card.append(btn)});list.append(card)});
  if($('profile-order-count'))$('profile-order-count').textContent=String(orders.length);
 }
 function fill(user,p){
  const name=displayName(user,p),email=user.email||'';
  const initials=name.split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0].toUpperCase()).join('')||'?';
  if($('profile-avatar'))$('profile-avatar').textContent=initials;
  if($('profile-name'))$('profile-name').textContent=name;
  if($('profile-email'))$('profile-email').textContent=email;
  put('profile-fullname',name);put('profile-email-field',email);
  put('profile-phone',val(p.phone,p.phoneNumber));
  put('profile-gender',p.gender);put('profile-dob',p.dateOfBirth||p.dob);
  if($('profile-coins'))$('profile-coins').textContent='Almari Coins: '+val(p.coins,'0');
  if($('profile-wishlist-count'))$('profile-wishlist-count').textContent='0';
  if($('profile-voucher-count'))$('profile-voucher-count').textContent='0';
  renderAddresses(p);renderOrders(p);
 }
 async function start(){
  try{
   const fb=await window.almariFirebaseReady;
   fb.auth.onAuthStateChanged(async user=>{
    if(!user){location.replace('login.html');return}
    msg('Loading your account…');
    try{
     const snap=await fb.db.ref('users/'+user.uid).once('value');
     const p=snap.val()||{};
     fill(user,p);
     if(!p.email)await fb.db.ref('users/'+user.uid).update({email:user.email||''});
     msg('');
    }catch(e){console.error('Profile load error',e);fill(user,{});msg('Some saved profile details could not be loaded.')}
   });
   const logout=$('profile-logout');
   if(logout)logout.addEventListener('click',async e=>{
    e.preventDefault();logout.style.pointerEvents='none';
    try{await fb.auth.signOut();location.replace('login.html')}
    catch(err){console.error(err);msg('Could not log out. Please try again.');logout.style.pointerEvents=''}
   });
   const add=$('profile-add-address');
   if(add)add.addEventListener('click',()=>{const address=prompt('Enter your delivery address:');if(!address||!address.trim())return;const user=fb.auth.currentUser;if(!user)return;const ref=fb.db.ref('users/'+user.uid+'/addresses');ref.once('value').then(s=>{const a=Array.isArray(s.val())?s.val():[];a.push({label:'Address',address:address.trim()});return ref.set(a)}).then(()=>location.reload()).catch(err=>{console.error(err);msg('Address could not be saved. Please check your account permissions.')})});
  }catch(e){console.error('Profile initialization error',e);msg('Could not connect to Almari. Refresh and try again.')}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();