const languageButtons=[...document.querySelectorAll('[data-language]')];
const documents=[...document.querySelectorAll('[data-privacy-language]')];
const localizedElements=[...document.querySelectorAll('[data-ca][data-es]')];
const skipLink=document.querySelector('.skip-link');
const languageGroup=document.querySelector('.language-switcher');
const description=document.querySelector('meta[name="description"]');

function setPrivacyLanguage(language){
  const selected=language==='es'?'es':'ca';
  document.documentElement.lang=selected;
  document.title=selected==='es'?'Política de privacidad | CP9 Enginyeria':'Política de privacitat | CP9 Enginyeria';
  if(description)description.content=selected==='es'?'Política de privacidad de CP9 Enginyeria, versión aplicable desde el 1 de enero de 2027.':'Política de privacitat de CP9 Enginyeria, versió aplicable des de l’1 de gener de 2027.';
  documents.forEach(documentBlock=>{documentBlock.hidden=documentBlock.dataset.privacyLanguage!==selected});
  localizedElements.forEach(element=>{element.textContent=element.dataset[selected]});
  languageButtons.forEach(button=>{const active=button.dataset.language===selected;button.classList.toggle('is-active',active);button.setAttribute('aria-pressed',String(active))});
  skipLink.textContent=selected==='es'?'Ir al contenido':'Anar al contingut';
  languageGroup.setAttribute('aria-label',selected==='es'?'Selecciona el idioma':'Selecciona l’idioma');
}

languageButtons.forEach(button=>button.addEventListener('click',()=>setPrivacyLanguage(button.dataset.language)));
document.querySelector('#year').textContent=new Date().getFullYear();
setPrivacyLanguage('ca');
