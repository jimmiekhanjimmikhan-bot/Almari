window.almariFirebaseReady=(async()=>{const load=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('Firebase SDK load failed'));document.head.appendChild(s)});try{await load('style/js/firebase-config.js');const b='https://www.gstatic.com/firebasejs/10.14.1/';await load(b+'firebase-app-compat.js');await load(b+'firebase-auth-compat.js');await load(b+'firebase-database-compat.js');await load(b+'firebase-messaging-compat.js');if(!firebase.apps.length)firebase.initializeApp(window.ALMARI_FIREBASE_CONFIG);const auth=firebase.auth(),db=firebase.database();try{await auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL)}catch(e){}let messaging=null;try{if(await firebase.messaging.isSupported())messaging=firebase.messaging()}catch(e){}window.almariFirebase={app:firebase.app(),auth,db,messaging};return window.almariFirebase}catch(e){console.error('Almari Firebase error',e);throw e}})();
const LOGO='<svg viewBox="0 0 30 34" aria-hidden="true"><path d="M8 11V8a7 7 0 0114 0v3" fill="none" stroke="#e8711a" stroke-width="3"/><rect x="2" y="11" width="26" height="21" rx="3" fill="#e8711a"/></svg>';
const ALMARI_IMAGES={
 headphone:'https://images.unsplash.com/photo-1505740420928-5e560c06d30b?w=480&q=72',
 earbuds:'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=480&q=72',
 watch:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=480&q=72',
 shoe:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=480&q=72',
 blender:'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=480&q=72',
 backpack:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=480&q=72',
 lamp:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=480&q=72',
 mug:'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=480&q=72',
 serum:'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=480&q=72',
 shirt:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=480&q=72',
 lipstick:'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=480&q=72',
 bottle:'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=480&q=72',
 hoodie:'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=480&q=72',
 sunglasses:'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=480&q=72',
 jacket:'https://images.unsplash.com/photo-1548883354-7622d03aca27?w=480&q=72'
};
function productImageFor(text){
 const s=String(text||'').toLowerCase();
 if(/earbud/.test(s))return ALMARI_IMAGES.earbuds;
 if(/headphone/.test(s))return ALMARI_IMAGES.headphone;
 if(/watch/.test(s))return ALMARI_IMAGES.watch;
 if(/shoe|sneaker|runner/.test(s))return ALMARI_IMAGES.shoe;
 if(/blender/.test(s))return ALMARI_IMAGES.blender;
 if(/backpack|bag/.test(s))return ALMARI_IMAGES.backpack;
 if(/lamp/.test(s))return ALMARI_IMAGES.lamp;
 if(/mug|coffee/.test(s))return ALMARI_IMAGES.mug;
 if(/serum/.test(s))return ALMARI_IMAGES.serum;
 if(/shirt|t-shirt/.test(s))return ALMARI_IMAGES.shirt;
 if(/lipstick/.test(s))return ALMARI_IMAGES.lipstick;
 if(/bottle/.test(s))return ALMARI_IMAGES.bottle;
 if(/hoodie/.test(s))return ALMARI_IMAGES.hoodie;
 if(/sunglass/.test(s))return ALMARI_IMAGES.sunglasses;
 if(/jacket/.test(s))return ALMARI_IMAGES.jacket;
 return ALMARI_IMAGES.headphone;
}
function almariGet(key,fallback){try{return JSON.parse(localStorage.getItem('almari_'+key))??fallback}catch(e){return fallback}}
function almariSet(key,value){try{localStorage.setItem('almari_'+key,JSON.stringify(value));return true}catch(e){return false}}
function header(dark){return `<header class="hdr ${dark?'dark':''}"><div class="wrap">
<a class="logo" href="index.html">${LOGO}Almari</a>
<form class="search" id="almari-search"><input id="almari-search-input" autocomplete="off" placeholder="Search products, brands and more..." aria-label="Search products"><button type="submit">Search</button><div class="suggestions" id="almari-suggestions" hidden></div></form>
<nav class="icons"><a href="wishlist.html"><b>♡</b>Wishlist</a><a href="#cart" data-cart-open><b>🛒</b>Cart<span class="badge" id="almari-cart-count">0</span></a><a href="profile.html"><b>♙</b>Profile</a><button class="notification-button" type="button" data-enable-notifications aria-label="Enable notifications"><b>♧</b>Alerts</button></nav>
<button class="menu-toggle" id="almari-menu-toggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button></div>
<nav class="menu-panel" id="almari-menu" hidden aria-label="Main menu">
<a href="index.html">Home</a><a href="categories.html">All Categories</a><a href="categories.html">Electronics</a><a href="categories.html">Fashion</a><a href="categories.html">Home &amp; Living</a><a href="categories.html">Beauty</a><a href="wishlist.html">Wishlist</a><a href="#cart" data-cart-open>Shopping Cart</a><a href="order-tracking.html">Track Order</a><a href="profile.html">My Profile</a><a href="settings.html">Settings</a><a href="about.html">About Us</a><a href="contact.html">Contact Us</a><a href="messages.html">Messages</a><a href="login.html">Login / Sign Up</a>
</nav></header>`}
function footer(){return `<footer class="ftr"><div class="wrap"><div class="cols">
<div><h3>Almari</h3><p>Your trusted online store for fashion, electronics, home &amp; more.</p></div>
<div><h3>Categories</h3><a href="categories.html">Electronics</a><a href="categories.html">Fashion</a><a href="categories.html">Home &amp; Living</a><a href="categories.html">Beauty</a></div>
<div><h3>Customer Service</h3><a href="contact.html">Contact Us</a><a href="contact.html">FAQs &amp; Support</a><a href="order-tracking.html">Track Order</a></div>
<div><h3>Company</h3><a href="about.html">About Us</a><a href="settings.html">Privacy &amp; Settings</a><a href="settings.html">Terms &amp; Conditions</a></div></div></div>
<div class="copy">© 2026 Almari. All rights reserved.</div></footer>`}
function almariToast(message){let t=document.getElementById('almari-toast');if(!t){t=document.createElement('div');t.id='almari-toast';t.className='almari-toast';document.body.appendChild(t)}t.textContent=message;t.classList.add('show');clearTimeout(t._timer);t._timer=setTimeout(()=>t.classList.remove('show'),2600)}
function cartItems(){return almariGet('cart',[])}
function updateCartCount(){const el=document.getElementById('almari-cart-count');if(el)el.textContent=cartItems().reduce((n,p)=>n+(p.qty||1),0)}
function addToCart(card,goCheckout=false,quantity=1){
 const name=card.querySelector('h2')?.textContent?.trim()||card.querySelector('b')?.textContent?.trim()||'Selected product';
 const priceText=card.querySelector('.pr,.price')?.textContent||'';
 const image=card.querySelector('img')?.src||productImageFor(name);
 const list=cartItems();const found=list.find(p=>p.name===name);if(found)found.qty+=quantity;else list.push({name,price:priceText,image,qty:quantity});
 almariSet('cart',list);updateCartCount();almariToast(name+' added to your cart');
 if(goCheckout)showCart();
}
function showCart(){
 const old=document.getElementById('almari-cart-modal');if(old)old.remove();
 const items=cartItems();const modal=document.createElement('div');modal.id='almari-cart-modal';modal.className='cart-modal';
 const rows=items.map((p,i)=>`<div class="cart-row"><img src="${p.image}" alt=""><div><b>${p.name}</b><small>${p.price||''}</small><div class="cart-actions"><button data-cart-minus="${i}" aria-label="Decrease quantity">−</button><span>${p.qty}</span><button data-cart-plus="${i}" aria-label="Increase quantity">+</button><button data-cart-remove="${i}">Remove</button></div></div></div>`).join('');
 modal.innerHTML=`<div class="cart-box"><button class="cart-close" data-cart-close aria-label="Close">×</button><h2>Your Shopping Cart</h2>${rows||'<p>Your cart is empty. Browse products to add items.</p>'}<div class="cart-footer"><a class="btn line" href="categories.html">Continue Shopping</a><button class="btn" id="almari-checkout" ${items.length?'':'disabled'}>Proceed to Checkout</button></div></div>`;
 document.body.appendChild(modal);modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('[data-cart-close]'))modal.remove();});
 modal.querySelectorAll('[data-cart-plus],[data-cart-minus],[data-cart-remove]').forEach(b=>b.addEventListener('click',()=>{const i=Number(b.dataset.cartPlus??b.dataset.cartMinus??b.dataset.cartRemove),list=cartItems();if(b.hasAttribute('data-cart-plus'))list[i].qty++;else if(b.hasAttribute('data-cart-minus'))list[i].qty=Math.max(1,list[i].qty-1);else list.splice(i,1);almariSet('cart',list);updateCartCount();modal.remove();showCart()}));
 const checkout=modal.querySelector('#almari-checkout');if(checkout)checkout.onclick=()=>{almariToast('Checkout is a demo until a secure order and payment backend is connected.');};
}
function setupImages(){
 document.querySelectorAll('.im').forEach(box=>{if(box.querySelector('img'))return;const card=box.closest('.pc,.item,.card')||box.parentElement;const name=card.querySelector('b')?.textContent||card.textContent;const img=document.createElement('img');img.src=productImageFor(name);img.alt=name;img.loading='lazy';img.decoding='async';img.onerror=()=>{img.onerror=null;img.src='https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=480&q=72'};box.replaceChildren(img)});
 const big=document.querySelector('.big');if(big&&!big.querySelector('img')){const img=document.createElement('img');img.src=productImageFor(document.querySelector('.pd h2')?.textContent||'headphones');img.alt=document.querySelector('.pd h2')?.textContent||'Product photo';img.loading='eager';img.decoding='async';img.onerror=()=>{img.onerror=null;img.src='https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=480&q=72'};big.replaceChildren(img)}
 document.querySelectorAll('.thumbs div').forEach((box,i)=>{if(box.querySelector('img'))return;const img=document.createElement('img');img.src=productImageFor(document.querySelector('.pd h2')?.textContent||'headphones');img.alt='Product view '+(i+1);img.loading='lazy';img.decoding='async';img.onerror=()=>{img.onerror=null;img.src='https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=480&q=72'};box.replaceChildren(img)});
 document.querySelectorAll('.ico').forEach(box=>{if(box.querySelector('img'))return;const txt=box.parentElement?.textContent||'';const img=document.createElement('img');img.src=/phone/i.test(txt)?'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80':/email/i.test(txt)?'https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=400&q=80':/address/i.test(txt)?'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=400&q=80':ALMARI_IMAGES.headphone;img.alt='';box.replaceChildren(img)});
}
function setupSearch(){
 const form=document.getElementById('almari-search'),input=document.getElementById('almari-search-input'),panel=document.getElementById('almari-suggestions');if(!form||!input||!panel)return;
 const names=['Wireless Earbuds Pro','Smart Watch Series X','Men’s Running Sneakers','Kitchen Blender 500W','Travel Backpack Waterproof','LED Desk Lamp','Wireless Headphones','Ceramic Coffee Mug','Face Serum','Cotton T-Shirt','Lipstick','Smart Water Bottle'];
 const draw=()=>{const q=input.value.trim().toLowerCase();const matches=q?names.filter(n=>n.toLowerCase().includes(q)).slice(0,6):[];panel.innerHTML=matches.map(n=>`<button type="button" data-suggest="${n.replace(/"/g,'&quot;')}">${n}</button>`).join('');panel.hidden=!matches.length};
 input.addEventListener('input',draw);input.addEventListener('focus',draw);panel.addEventListener('click',e=>{const b=e.target.closest('[data-suggest]');if(b){input.value=b.dataset.suggest;panel.hidden=true;location.href='categories.html?search='+encodeURIComponent(input.value)}});
 form.addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim();if(q)location.href='categories.html?search='+encodeURIComponent(q);else almariToast('Type a product name to search')});
 document.addEventListener('click',e=>{if(!form.contains(e.target))panel.hidden=true});
}
document.addEventListener('DOMContentLoaded',()=>{
 const h=document.getElementById('app-header'),f=document.getElementById('app-footer');if(h)h.outerHTML=header(h.dataset.dark==='1');if(f)f.outerHTML=footer();
 setupImages();setupSearch();updateCartCount();
 const toggle=document.getElementById('almari-menu-toggle'),menu=document.getElementById('almari-menu');
 const alertButton=document.querySelector('[data-enable-notifications]');if(alertButton)alertButton.addEventListener('click',enableAlmariNotifications);window.almariFirebaseReady.then(startAlmariRealtimeAlerts).catch(()=>{});
 if(toggle&&menu)toggle.addEventListener('click',()=>{const open=menu.hidden;menu.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.classList.toggle('active',open)});
 document.addEventListener('click',e=>{if(e.target.closest('[data-cart-open]')){e.preventDefault();showCart()}});
 document.addEventListener('click',e=>{const b=e.target.closest('.pc .btn,.pd .btn');if(!b)return;const card=b.closest('.pc')||document.querySelector('.pd');if(/buy now/i.test(b.textContent)){addToCart(card,true,Number(document.getElementById('q')?.textContent)||1)}else if(/cart/i.test(b.textContent)){addToCart(card,false,Number(document.getElementById('q')?.textContent)||1)}});
});
async function api(path,opts={}){const c=window.ALMARI_CONFIG;if(!c?.API_BASE_URL)throw new Error('Almari API is not configured. Add a secure backend configuration first.');const token=localStorage.getItem(c.AUTH_TOKEN_KEY)||'';const r=await fetch(c.API_BASE_URL+path,{headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},...opts});if(!r.ok)throw new Error('Request failed: '+r.status);return r.json()}

async function enableAlmariNotifications(){try{const fb=await window.almariFirebaseReady,user=fb.auth.currentUser;if(!user){almariToast('Please sign in first.');location.href='login.html';return}if(!('Notification'in window)||!fb.messaging){almariToast('This browser does not support web push.');return}if(!window.ALMARI_VAPID_KEY){almariToast('Add the Firebase Web Push VAPID public key in firebase-config.js first.');return}const permission=await Notification.requestPermission();if(permission!=='granted'){almariToast('Notification permission was not granted.');return}const registration=await navigator.serviceWorker.register('/firebase-messaging-sw.js');const token=await fb.messaging.getToken({vapidKey:window.ALMARI_VAPID_KEY,serviceWorkerRegistration:registration});if(token){await fb.db.ref('deviceTokens/'+user.uid+'/'+token).set({createdAt:firebase.database.ServerValue.TIMESTAMP,userAgent:navigator.userAgent});almariSet('fcm_enabled',true)}almariToast('Notifications enabled on this device.')}catch(e){console.error(e);almariToast('Could not enable notifications. Check Firebase setup and HTTPS.')}}
function startAlmariRealtimeAlerts(fb){if(fb.messaging&&!window._almariForegroundPush){window._almariForegroundPush=true;fb.messaging.onMessage(p=>{const n=p.notification||{};if('Notification'in window&&Notification.permission==='granted')new Notification(n.title||'Almari',{body:n.body||'New update'})})}fb.auth.onAuthStateChanged(user=>{if(!user||user.uid===window._almariAlertUid)return;window._almariAlertUid=user.uid;if(!almariGet('fcm_enabled',false)){const thread=fb.db.ref('messages/'+user.uid);thread.once('value').then(s=>{const seen=new Set();s.forEach(x=>seen.add(x.key));thread.on('child_added',snap=>{if(seen.has(snap.key))return;seen.add(snap.key);const m=snap.val()||{};if(m.senderUid!==user.uid&&'Notification'in window&&Notification.permission==='granted')new Notification('New message on Almari',{body:m.text||'You received a message.'})})});const updates=fb.db.ref('siteUpdates');updates.once('value').then(s=>{const seen=new Set();s.forEach(x=>seen.add(x.key));updates.on('child_added',snap=>{if(seen.has(snap.key))return;seen.add(snap.key);const u=snap.val()||{};if('Notification'in window&&Notification.permission==='granted')new Notification(u.title||'Almari update',{body:u.body||'New update'})})})}})}
