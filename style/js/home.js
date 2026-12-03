let s=5*3600+12*60+33;const t=document.getElementById("timer");
setInterval(()=>{if(s>0)s--;const p=n=>String(n).padStart(2,"0");t.textContent=`${p(s/3600|0)}:${p(s%3600/60|0)}:${p(s%60)}`},1000);
