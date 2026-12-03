const rows=()=>[...document.querySelectorAll("#t tr")].slice(1);
document.getElementById("s").oninput=e=>rows().forEach(r=>r.style.display=r.textContent.toLowerCase().includes(e.target.value.toLowerCase())?"":"none");
document.querySelectorAll(".del").forEach(b=>b.onclick=()=>confirm("Delete this product?")&&b.closest("tr").remove());
