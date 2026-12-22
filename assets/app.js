const navToggle=document.querySelector('.nav-toggle');
const nav=document.querySelector('.nav');
const navLinks=Array.from(document.querySelectorAll('.nav a[href^="#"]'));
const navSections=navLinks
  .map(link=>({link,section:document.querySelector(link.getAttribute('href'))}))
  .filter(item=>item.section);

function setActiveNav(id){
  navLinks.forEach(link=>{
    const isActive=link.getAttribute('href')===`#${id}`;
    link.classList.toggle('active',isActive);
    if(isActive) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
}

let scrollTicking=false;
function updateActiveNav(){
  scrollTicking=false;
  if(!navSections.length) return;
  const triggerY=window.innerHeight*0.35;
  const nearBottom=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-24;
  if(nearBottom){
    setActiveNav(navSections[navSections.length-1].section.id);
    return;
  }
  let currentId='';
  for(const {section} of navSections){
    if(section.getBoundingClientRect().top<=triggerY){
      currentId=section.id;
    }
  }
  setActiveNav(currentId);
}

window.addEventListener('scroll',()=>{
  if(!scrollTicking){
    scrollTicking=true;
    requestAnimationFrame(updateActiveNav);
  }
},{passive:true});
window.addEventListener('hashchange',()=>{
  const id=location.hash.replace('#','');
  if(id) setActiveNav(id);
});
updateActiveNav();

navToggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');navToggle.setAttribute('aria-expanded',open)});
navLinks.forEach(a=>a.addEventListener('click',()=>{
  nav.classList.remove('open');
  navToggle?.setAttribute('aria-expanded','false');
  const id=a.getAttribute('href').replace('#','');
  if(id) setActiveNav(id);
}));
document.getElementById('year').textContent=new Date().getFullYear();

const contactEmail='klonixtechnologies@gmail.com';
const form=document.getElementById('contactForm');
form?.addEventListener('submit',async(e)=>{
  e.preventDefault();
  const data=new FormData(form);
  if(data.get('_honey')) return;
  const name=String(data.get('name')||'').trim();
  const email=String(data.get('email')||'').trim();
  const message=String(data.get('message')||'').trim();
  const btn=form.querySelector('button[type="submit"]');
  const note=document.getElementById('formNote');
  const origLabel=btn.textContent;
  btn.disabled=true;
  btn.textContent='Sending enquiry...';
  note.style.color='';
  note.textContent='Sending your enquiry...';
  try{
    const res=await fetch(`https://formsubmit.co/ajax/${contactEmail}`,{
      method:'POST',
      headers:{'Content-Type':'application/json','Accept':'application/json'},
      body:JSON.stringify({
        name,
        email,
        message,
        _subject:`Klonix Technologies enquiry from ${name}`,
        _template:'table',
        _captcha:'false'
      })
    });
    if(!res.ok) throw new Error('Submission failed');
    form.reset();
    note.style.color='#67e8f9';
    note.textContent='Enquiry sent! We’ll get back to you shortly.';
  }catch{
    const subject=encodeURIComponent(`Klonix Technologies enquiry from ${name}`);
    const body=encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href=`mailto:${contactEmail}?subject=${subject}&body=${body}`;
    note.textContent='Could not send automatically—opening your email app to send your enquiry.';
  }finally{
    btn.disabled=false;
    btn.textContent=origLabel;
  }
});

const observer=new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{if(entry.isIntersecting) entry.target.style.opacity='1'});
},{threshold:.08});
document.querySelectorAll('.solution,.process,.about-card,.cap-item').forEach(el=>{
  el.style.transition='opacity .5s ease, transform .5s ease';
  el.style.opacity='0';
  observer.observe(el);
});
