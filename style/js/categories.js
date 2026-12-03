document.querySelectorAll(".pill").forEach(p=>p.onclick=()=>{document.querySelectorAll(".pill").forEach(x=>x.classList.remove("on"));p.classList.add("on")});
document.querySelectorAll(".pc .btn").forEach(b=>b.onclick=()=>{const n=document.querySelector(".badge");n.textContent=+n.textContent+1});
