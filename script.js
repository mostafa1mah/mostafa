const menuButton=document.querySelector('#navToggle');
const navLinks=document.querySelector('#navLinks');
menuButton.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
navLinks.querySelectorAll('a').forEach((link)=>link.addEventListener('click',()=>{navLinks.classList.remove('open');menuButton.setAttribute('aria-expanded','false');navLinks.querySelectorAll('a').forEach((item)=>item.classList.remove('active'));link.classList.add('active');}));
document.querySelector('#year').textContent=new Date().getFullYear();
if('IntersectionObserver'in window){const observer=new IntersectionObserver((entries)=>entries.forEach((entry)=>{if(entry.isIntersecting){entry.target.classList.add('show');observer.unobserve(entry.target);}}),{threshold:.12});document.querySelectorAll('.reveal').forEach((element)=>observer.observe(element));}else{document.querySelectorAll('.reveal').forEach((element)=>element.classList.add('show'));}
