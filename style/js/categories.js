const pills=[...document.querySelectorAll('.pill')],cards=[...document.querySelectorAll('.pgrid .pc')];
let active='All';
function filterCards(){const q=new URLSearchParams(location.search).get('search')?.toLowerCase()||'';cards.forEach(card=>{const text=card.textContent.toLowerCase();const category=card.dataset.category||'';card.hidden=!!(q&&!text.includes(q))||!!(active!=='All'&&!text.includes(active.toLowerCase())&&!category.includes(active.toLowerCase()))})}
pills.forEach(p=>p.addEventListener('click',()=>{pills.forEach(x=>x.classList.remove('on'));p.classList.add('on');active=p.textContent.trim();filterCards()}));
filterCards();
