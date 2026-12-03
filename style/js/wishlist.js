const upd=()=>document.getElementById("cnt").textContent=`${document.querySelectorAll(".card").length} items saved to your wishlist`;
document.querySelectorAll(".rm").forEach(b=>b.onclick=()=>{b.closest(".card").remove();upd()});
