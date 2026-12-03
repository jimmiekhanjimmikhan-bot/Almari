let q=1;const qe=document.getElementById("q");
document.getElementById("p").onclick=()=>qe.textContent=++q;
document.getElementById("m").onclick=()=>{if(q>1)qe.textContent=--q};
const pick=(sel,el)=>{document.querySelectorAll(sel).forEach(x=>x.classList.remove("on"));el.classList.add("on")};
document.querySelectorAll(".dots i").forEach(d=>d.onclick=()=>pick(".dots i",d));
document.querySelectorAll(".thumbs div").forEach(t=>t.onclick=()=>pick(".thumbs div",t));
document.querySelectorAll(".tabs div").forEach(t=>t.onclick=()=>{pick(".tabs div",t);document.getElementById("d").style.display=t.dataset.t==="d"?"block":"none"});
