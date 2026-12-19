const toggle=document.querySelector('.menu-toggle');
const menu=document.querySelector('#menu');
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));menu.classList.toggle('open')});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
document.querySelector('#year').textContent=new Date().getFullYear();

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const projectSlides=[...document.querySelectorAll('.project-slide')];
const projectCurrent=document.querySelector('#project-current');
const galleryDelay=4500;
let activeProject=0;

const galleries=[...document.querySelectorAll('[data-gallery]')].map((gallery,galleryIndex)=>{
  const mainImage=gallery.querySelector('.project-main-image');
  const buttons=[...gallery.querySelectorAll('[data-gallery-src]')];
  const count=gallery.querySelector('.gallery-count');
  let activeImage=0;
  let timer;
  let paused=false;

  function selectImage(index,manual=false){
    if(!buttons.length)return;
    activeImage=(index+buttons.length)%buttons.length;
    const button=buttons[activeImage];
    mainImage.classList.add('is-changing');
    const nextImage=new Image();
    nextImage.onload=()=>{mainImage.src=button.dataset.gallerySrc;mainImage.alt=button.dataset.galleryAlt;mainImage.classList.remove('is-changing')};
    nextImage.src=button.dataset.gallerySrc;
    buttons.forEach((item,i)=>{const active=i===activeImage;item.classList.toggle('is-active',active);item.setAttribute('aria-current',active?'true':'false')});
    if(count)count.textContent=`${String(activeImage+1).padStart(2,'0')} / ${String(buttons.length).padStart(2,'0')}`;
    if(manual)schedule();
  }

  function isActiveGallery(){return galleryIndex===activeProject}
  function stop(){clearTimeout(timer)}
  function schedule(){stop();if(buttons.length<2||paused||reducedMotion.matches||document.hidden||!isActiveGallery())return;timer=setTimeout(()=>{selectImage(activeImage+1);schedule()},galleryDelay)}

  buttons.forEach((button,index)=>{button.setAttribute('aria-current',index===0?'true':'false');button.addEventListener('click',()=>selectImage(index,true))});
  gallery.addEventListener('mouseenter',()=>{paused=true;stop()});
  gallery.addEventListener('mouseleave',()=>{paused=false;schedule()});
  gallery.addEventListener('focusin',()=>{paused=true;stop()});
  gallery.addEventListener('focusout',event=>{if(!gallery.contains(event.relatedTarget)){paused=false;schedule()}});

  return{schedule,stop};
});

function showProject(index){
  activeProject=(index+projectSlides.length)%projectSlides.length;
  projectSlides.forEach((slide,i)=>{const active=i===activeProject;slide.classList.toggle('is-active',active);slide.setAttribute('aria-hidden',String(!active))});
  projectCurrent.textContent=String(activeProject+1).padStart(2,'0');
  galleries.forEach((gallery,i)=>i===activeProject?gallery.schedule():gallery.stop());
}

document.querySelector('[data-project-prev]').addEventListener('click',()=>showProject(activeProject-1));
document.querySelector('[data-project-next]').addEventListener('click',()=>showProject(activeProject+1));
const projectViewer=document.querySelector('.project-viewer');
projectViewer.addEventListener('keydown',event=>{if(event.target!==projectViewer)return;if(event.key==='ArrowLeft')showProject(activeProject-1);if(event.key==='ArrowRight')showProject(activeProject+1)});
document.addEventListener('visibilitychange',()=>galleries.forEach((gallery,i)=>i===activeProject?gallery.schedule():gallery.stop()));
reducedMotion.addEventListener?.('change',()=>galleries.forEach((gallery,i)=>i===activeProject?gallery.schedule():gallery.stop()));
galleries[0]?.schedule();

document.querySelector('#contact-form').addEventListener('submit',event=>{event.preventDefault();const data=new FormData(event.currentTarget);const spanish=window.cp9Language==='es';const subject=`${spanish?'Consulta web':'Consulta web'} — ${data.get('service')}`;const body=spanish?[`Nombre: ${data.get('name')}`,`Correo: ${data.get('email')}`,`Teléfono: ${data.get('phone')||'No indicado'}`,`Servicio: ${data.get('service')}`,'',data.get('message')]:[`Nom: ${data.get('name')}`,`Correu: ${data.get('email')}`,`Telèfon: ${data.get('phone')||'No indicat'}`,`Servei: ${data.get('service')}`,'',data.get('message')];window.location.href=`mailto:tecnic@cp9enginyeria.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.join('\n'))}`});

const heroVideo=document.querySelector('.hero-video-media');
if(heroVideo&&reducedMotion.matches)heroVideo.pause();
reducedMotion.addEventListener?.('change',event=>{if(!heroVideo)return;if(event.matches)heroVideo.pause();else heroVideo.play().catch(()=>{})});
