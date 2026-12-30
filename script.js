const nav=document.querySelector('.navbar'),btn=document.querySelector('.menu-toggle');
function setMenu(o){nav.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.textContent=o?'✕':'☰'}
btn.onclick=()=>setMenu(!nav.classList.contains('open'));
document.querySelectorAll('.nav-menu a').forEach(a=>a.onclick=()=>setMenu(false));
