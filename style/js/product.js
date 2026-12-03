let q=1;const qe=document.getElementById('q'),plus=document.getElementById('p'),minus=document.getElementById('m');
if(plus&&qe)plus.onclick=()=>{q++;qe.textContent=q};if(minus&&qe)minus.onclick=()=>{q=Math.max(1,q-1);qe.textContent=q};
const pick=(sel,el)=>{document.querySelectorAll(sel).forEach(x=>x.classList.remove('on'));el.classList.add('on')};
document.querySelectorAll('.dots i').forEach(d=>d.onclick=()=>pick('.dots i',d));
document.querySelectorAll('.thumbs div').forEach(t=>t.onclick=()=>{pick('.thumbs div',t);const src=t.querySelector('img')?.src,big=document.querySelector('.big img');if(src&&big)big.src=src});
document.querySelectorAll('.tabs div').forEach(t=>t.onclick=()=>{pick('.tabs div',t);const d=document.getElementById('d'),reviews=document.querySelector('.pd .grid');if(d)d.hidden=t.dataset.t!=='d';if(reviews)reviews.hidden=t.dataset.t!=='r'});
