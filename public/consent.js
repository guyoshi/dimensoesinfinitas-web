(function(){
var KEY='di-cookie-consent';
function gtag(){(window.dataLayer=window.dataLayer||[]).push(arguments)}
function apply(v){
  var g=v==='accepted'?'granted':'denied';
  gtag('consent','update',{ad_storage:g,ad_user_data:g,ad_personalization:g,analytics_storage:g});
}
function save(v){try{localStorage.setItem(KEY,v)}catch(e){}apply(v);window.dataLayer.push({event:'cookie_consent_'+v});}
function css(){
  var s=document.createElement('style');
  s.textContent='#di-cookie{position:fixed;left:0;right:0;bottom:0;z-index:2147483000;padding:12px;font-family:inherit}'
  +'#di-cookie .box{max-width:760px;margin:0 auto;background:#f7f3eb;color:#1f1a14;border:1px solid #d8c9a6;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.28);padding:16px 18px;display:flex;gap:14px;align-items:center;flex-wrap:wrap}'
  +'#di-cookie p{flex:1 1 320px;margin:0;font-size:.92rem;line-height:1.45}'
  +'#di-cookie a{color:#8a6a1f;text-decoration:underline}'
  +'#di-cookie .acts{display:flex;gap:8px;flex:0 0 auto}'
  +'#di-cookie button{cursor:pointer;font:inherit;font-size:.9rem;font-weight:600;border-radius:999px;padding:9px 18px;border:1px solid #1f1a14}'
  +'#di-cookie .no{background:transparent;color:#1f1a14}'
  +'#di-cookie .yes{background:#1f1a14;color:#f7f3eb}'
  +'#di-cookie button:focus-visible{outline:3px solid #b8913f;outline-offset:2px}'
  +'@media(max-width:520px){#di-cookie .acts{width:100%}#di-cookie button{flex:1}}';
  document.head.appendChild(s);
}
function show(){
  var old=document.getElementById('di-cookie'); if(old) return;
  css();
  var d=document.createElement('div');d.id='di-cookie';d.setAttribute('role','dialog');d.setAttribute('aria-label','Preferências de cookies');
  d.innerHTML='<div class="box"><p>Usamos cookies de estatística e marketing (Google Analytics e Meta) para entender como o site é usado e medir anúncios. Só são ativados se você aceitar. Veja a <a href="/privacidade/">política de privacidade</a>.</p><div class="acts"><button type="button" class="no">Rejeitar</button><button type="button" class="yes">Aceitar</button></div></div>';
  document.body.appendChild(d);
  d.querySelector('.no').onclick=function(){save('rejected');d.remove()};
  d.querySelector('.yes').onclick=function(){save('accepted');d.remove()};
}
function footerLink(){
  var f=document.querySelector('.footer-bottom'); if(!f||f.querySelector('[data-cookie-prefs]')) return;
  var a=document.createElement('a');a.href='#';a.setAttribute('data-cookie-prefs','');a.textContent='Preferências de cookies';a.style.marginLeft='1rem';
  a.onclick=function(e){e.preventDefault();show()};
  f.appendChild(a);
}
function init(){
  var v=null;try{v=localStorage.getItem(KEY)}catch(e){}
  if(!v) show();
  footerLink();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
