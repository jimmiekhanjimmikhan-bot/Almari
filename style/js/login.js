document.getElementById("eye").onclick=e=>{e.preventDefault();const p=document.getElementById("pw");p.type=p.type==="password"?"text":"password"};
document.getElementById("f").onsubmit=e=>{e.preventDefault();/* TODO: api("/auth/login",{method:"POST",body:JSON.stringify({...})}) */alert("Login submit - API baad mein connect hogi")};
