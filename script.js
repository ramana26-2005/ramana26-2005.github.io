/* Ramana S portfolio — static, accessible browser interactions. */
'use strict';
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const nav = $('#navbar'), menu = $('#mobileMenu'), hamburger = $('#navHamburger');
function closeMenu(){hamburger.classList.remove('active');menu.classList.remove('active');hamburger.setAttribute('aria-expanded','false');document.body.style.overflow='';}
hamburger.addEventListener('click',()=>{if(menu.classList.contains('active')){closeMenu();return;}menu.classList.add('active');hamburger.classList.add('active');hamburger.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';});
$$('.mobile-nav-link').forEach(a=>a.addEventListener('click',closeMenu));
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('active')){closeMenu();hamburger.focus();}});
window.addEventListener('resize',()=>{if(innerWidth>992&&menu.classList.contains('active'))closeMenu();});
const links=$$('.nav-link,.mobile-nav-link').filter(a=>a.hash&&$(a.hash));
function updateNav(){nav.classList.toggle('scrolled',scrollY>40);let active='#home';for(const a of links){if($(a.hash).getBoundingClientRect().top<=140)active=a.hash;}if(innerHeight+scrollY>=document.documentElement.scrollHeight-30)active='#contact';links.forEach(a=>{a.classList.toggle('active',a.hash===active);if(a.hash===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
window.addEventListener('scroll',updateNav,{passive:true});updateNav();
if('IntersectionObserver' in window&&!reduced.matches){document.documentElement.classList.add('js');const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}}),{threshold:.08});$$('.reveal').forEach(e=>io.observe(e));}
const roles=['Engineering Student','Aspiring Software Engineer','Software Testing Enthusiast','Java & Python Developer','Azure Fundamentals Certified','Claude Foundations Certified','Networking & IoT Enthusiast'];
const role=$('#typewriterText');let ri=0,ci=roles[0].length,deleting=true;
function type(){if(reduced.matches){role.textContent=roles[0];return;}let word=roles[ri];ci+=deleting?-1:1;role.textContent=word.slice(0,ci);let delay=deleting?32:60;if(ci===0){deleting=false;ri=(ri+1)%roles.length;delay=300;}else if(ci===word.length&&!deleting){deleting=true;delay=2400;}setTimeout(type,delay);}if(!reduced.matches)setTimeout(type,2400);
function prepareLogos(root=document){root.querySelectorAll('img[data-logo]').forEach(img=>{const loaded=()=>{if(img.naturalWidth>0)img.classList.add('logo-loaded');};img.addEventListener('load',loaded,{once:true});img.addEventListener('error',()=>img.classList.remove('logo-loaded'),{once:true});if(img.complete)loaded();});}
prepareLogos();
function inspect(btn){$$('.skill-button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));$('#skill-name').textContent=btn.dataset.skill;$('#skill-category').textContent=btn.dataset.category;$('#skill-description').textContent=btn.dataset.description;$('#skill-context').textContent=btn.dataset.context;const mark=btn.querySelector('.tech-mark').cloneNode(true);$('#skill-mark').replaceChildren(mark);prepareLogos(mark);}
$$('.skill-button').forEach(b=>{b.addEventListener('click',()=>inspect(b));b.addEventListener('focus',()=>inspect(b));b.addEventListener('mouseenter',()=>inspect(b));});inspect($('.skill-button'));
for(const id of ['skills','projects','certifications']){const sec=$('#'+id);const buttons=$$('.filter-button',sec);buttons.forEach(b=>b.addEventListener('click',()=>{buttons.forEach(x=>{x.classList.toggle('is-active',x===b);x.setAttribute('aria-pressed',String(x===b));});$$('[data-group]',sec).forEach(g=>g.hidden=b.dataset.filter!=='All'&&g.dataset.group!==b.dataset.filter);if(id==='skills'){const visible=$$('.skill-group',sec).find(x=>!x.hidden);if(visible)inspect($('.skill-button',visible));}}));}
const dialog=$('#preview-dialog');let opener;
$$('.image-trigger').forEach(b=>b.addEventListener('click',()=>{opener=b;$('#preview-title').textContent=b.dataset.title;$('#preview-image').src=b.dataset.image;$('#preview-image').alt=b.dataset.title;$('#preview-caption').textContent=b.dataset.caption||'';const verify=$('#preview-verify');verify.hidden=!b.dataset.verify;if(b.dataset.verify)verify.href=b.dataset.verify;else verify.removeAttribute('href');dialog.showModal();$('#close-preview').focus();}));
$('#close-preview').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});dialog.addEventListener('close',()=>{if(opener)opener.focus();});
let toastTimer;function toast(text){const t=$('#toast');t.textContent=text;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,3500);}
$('#copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('ramanasu780@gmail.com');toast('Email copied.');}catch{toast('Email: ramanasu780@gmail.com');}});
$('#contact-form').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);const subject=encodeURIComponent('Portfolio enquiry from '+f.get('name'));const body=encodeURIComponent('Name: '+f.get('name')+'\nEmail: '+f.get('email')+'\n\n'+f.get('message'));$('#contact-status').textContent='Opening your email application. Review and send the draft there.';location.href='mailto:ramanasu780@gmail.com?subject='+subject+'&body='+body;});

// Real public GitHub statistics only; retain the portfolio's offline links on failure.
const ghButton=$('#gh-refresh'), ghStatus=$('#gh-status');
async function loadGitHub(){
  ghButton.disabled=true; ghStatus.textContent='Loading public GitHub statistics…';
  $('#gh-repos').textContent='—'; $('#gh-followers').textContent='—';
  try{
    const response=await fetch('https://api.github.com/users/ramana26-2005',{headers:{Accept:'application/vnd.github+json'},signal:AbortSignal.timeout(7000)});
    if(!response.ok)throw new Error('GitHub request failed');
    const data=await response.json();
    if(!Number.isInteger(data.public_repos)||!Number.isInteger(data.followers))throw new Error('Invalid counts');
    $('#gh-repos').textContent=String(data.public_repos); $('#gh-followers').textContent=String(data.followers);
    ghStatus.textContent='Live public GitHub counts · fetched '+new Date().toLocaleString();
  }catch{ghStatus.textContent='Live GitHub counts unavailable. Open the profile to see current activity.';}
  finally{ghButton.disabled=false;}
}
ghButton.addEventListener('click',loadGitHub);
if('IntersectionObserver' in window){const ghObserver=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){ghObserver.disconnect();loadGitHub();}},{rootMargin:'150px'});ghObserver.observe($('#github'));}else loadGitHub();
// Keep the role region stable and the home anchor clear of the fixed header.
