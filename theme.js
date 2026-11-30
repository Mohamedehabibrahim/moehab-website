(function(){
var r=document.documentElement,t;
try{t=localStorage.getItem('theme')}catch(e){}
if(!t){t=(window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches)?'light':'dark'}
r.setAttribute('data-theme',t);
function mount(){
  if(document.getElementById('themeToggle'))return;
  var b=document.createElement('button');
  b.id='themeToggle';b.type='button';b.className='theme-toggle theme-toggle-float';
  b.setAttribute('aria-label','تبديل الوضع الليلي والنهاري');b.title='الوضع الليلي / النهاري';
  function sync(){b.textContent=r.getAttribute('data-theme')==='light'?'🌙':'☀️'}
  b.addEventListener('click',function(){
    var n=r.getAttribute('data-theme')==='light'?'dark':'light';
    r.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(e){}sync();
  });
  sync();var nav=document.querySelector('nav');if(nav){b.className='theme-toggle theme-toggle-nav';nav.appendChild(b)}else{document.body.appendChild(b)}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
