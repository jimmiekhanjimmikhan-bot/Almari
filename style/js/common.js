const LOGO='<svg viewBox="0 0 30 34"><path d="M8 11V8a7 7 0 0114 0v3" fill="none" stroke="#e8711a" stroke-width="3"/><rect x="2" y="11" width="26" height="21" rx="3" fill="#e8711a"/></svg>';
function header(dark){return `<header class="hdr ${dark?'dark':''}"><div class="wrap">
<a class="logo" href="index.html">${LOGO}Almari</a>
<form class="search" onsubmit="return false"><input placeholder="Search for products, brands and more..."><button>Search</button></form>
<nav class="icons"><a href="wishlist.html"><b>♡</b>Wishlist</a><a href="categories.html"><b>🛒</b>Cart<span class="badge">3</span></a><a href="profile.html"><b>👤</b>Profile</a></nav></div></header>`}
function footer(){return `<footer class="ftr"><div class="wrap"><div class="cols">
<div><h3>Almari</h3><p>Your trusted online store for fashion, electronics, home &amp; more.</p></div>
<div><h3>Categories</h3><a href="categories.html">Electronics</a><a href="categories.html">Fashion</a><a href="categories.html">Home &amp; Living</a><a href="categories.html">Beauty</a></div>
<div><h3>Customer Service</h3><a href="contact.html">Contact Us</a><a href="#">FAQs</a><a href="#">Returns &amp; Refunds</a><a href="order-tracking.html">Track Order</a></div>
<div><h3>Company</h3><a href="about.html">About Us</a><a href="#">Privacy Policy</a><a href="#">Terms &amp; Conditions</a></div></div></div>
<div class="copy">© 2024 Almari. All rights reserved.</div></footer>`}
document.addEventListener("DOMContentLoaded",()=>{
  const h=document.getElementById("app-header"),f=document.getElementById("app-footer");
  if(h)h.outerHTML=header(h.dataset.dark==="1");
  if(f)f.outerHTML=footer();
});
// API helper (config.js se base url leta hai)
async function api(path,opts={}){
  const c=window.ALMARI_CONFIG;
  const r=await fetch(c.API_BASE_URL+path,{headers:{"Content-Type":"application/json",Authorization:"Bearer "+(localStorage.getItem(c.AUTH_TOKEN_KEY)||"")},...opts});
  return r.json();
}
