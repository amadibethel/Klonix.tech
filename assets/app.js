const navToggle=document.querySelector('.nav-toggle');
const nav=document.querySelector('.nav');
navToggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');navToggle.setAttribute('aria-expanded',open)});
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();

const contactEmail='klonixtechnologies@gmail.com';
const form=document.getElementById('contactForm');
form?.addEventListener('submit',(e)=>{
  e.preventDefault();
  const data=new FormData(form);
  const name=data.get('name'), email=data.get('email'), message=data.get('message');
  const subject=encodeURIComponent(`Klonix Technologies enquiry from ${name}`);
  const body=encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href=`mailto:${contactEmail}?subject=${subject}&body=${body}`;
  document.getElementById('formNote').textContent=`Your email app should now be open with your enquiry addressed to ${contactEmail}.`;
});

const observer=new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{if(entry.isIntersecting) entry.target.style.opacity='1'});
},{threshold:.08});
document.querySelectorAll('.solution,.process,.about-card,.cap-item').forEach(el=>{
  el.style.transition='opacity .5s ease, transform .5s ease';
  el.style.opacity='0';
  observer.observe(el);
});
