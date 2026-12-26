/* Lista «Hecho en Colombia» — chat web de Electo (Meteor).
   El chat se carga solo cuando la persona toca la burbuja: cada carga crea un contacto en Meteor y el plan tiene un cupo. */
(function(){
  var en=(document.documentElement.lang||'').slice(0,2)==='en';
  function anfitrion(){return [].slice.call(document.querySelectorAll('body > *, html > *')).filter(function(e){return e.shadowRoot&&e.shadowRoot.querySelector('button.l')})[0]}
  function poner(){
    if(document.getElementById('ctchat'))return;
    var b=document.createElement('button');b.id='ctchat';b.type='button';
    b.setAttribute('aria-label',en?'Chat with our assistant':'Chatear con la lista');b.title=en?'Chat with our assistant':'Chatear con la lista';
    b.style.cssText='position:fixed;left:22px;bottom:22px;width:56px;height:56px;padding:0;border:2px solid #fff;border-radius:50%;background:#0b1f8c;color:#fff;display:grid;place-items:center;cursor:pointer;z-index:49;box-shadow:0 8px 24px -6px rgba(0,0,0,.35)';
    b.innerHTML='<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C6.9 3 3 6.5 3 10.8c0 2.4 1.2 4.5 3.2 5.9L5.5 21l4.3-2.6c.7.1 1.4.2 2.2.2 5.1 0 9-3.5 9-7.8S17.1 3 12 3z"/></svg>';
    b.onclick=function(){abrir(b)};document.body.appendChild(b);
  }
  function abrir(b){
    if(b.dataset.c)return;b.dataset.c='1';b.style.opacity='.6';
    window.$metChat={token:atob('d2d0X2xpdmVfMjljMGI2YmE0NmYwNzFjNTZlODg1MzVk')};
    var j=document.createElement('script');j.async=true;j.src='https://api.met.meteor.com.co/widget/v1.js';
    j.onerror=function(){b.dataset.c='';b.style.opacity='1';location.href='https://wa.me/573134431619'};
    document.head.appendChild(j);
    var n=0,t=setInterval(function(){
      var h=anfitrion();
      if(h){clearInterval(t);b.remove();h.shadowRoot.querySelector('button.l').click()}
      else if(++n>60){clearInterval(t);b.dataset.c='';b.style.opacity='1'}
    },250);
  }
  if(document.readyState!=='loading')poner();else document.addEventListener('DOMContentLoaded',poner);
})();
