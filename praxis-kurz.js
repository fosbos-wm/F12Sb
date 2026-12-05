/* Kurzbeschreibung unter dem Titel eines Praxisauftrags.
   Die Texte stehen in material.json im Feld "kurz". app.js bleibt unverändert. */
(function(){
  "use strict";
  var texte=new Map(),geplant=false;
  var ZIEL=".lxA-pa > b, .lxp-pxb > b";
  var stil=document.createElement("style");
  stil.textContent=".px-kurz{margin:4px 0 6px;font-size:.84rem;line-height:1.4;font-weight:400;color:#1a3550}";
  document.head.appendChild(stil);
  function ergaenzen(){
    geplant=false;
    document.querySelectorAll(ZIEL).forEach(function(b){
      var t=texte.get(b.textContent.trim()),n=b.nextElementSibling;
      if(!t||(n&&n.classList.contains("px-kurz")))return;
      var p=document.createElement("p");p.className="px-kurz";p.textContent=t;b.after(p);
    });
  }
  function planen(){if(!geplant){geplant=true;requestAnimationFrame(ergaenzen)}}
  fetch("material.json",{cache:"no-cache"}).then(function(r){return r.json()}).then(function(d){
    (d.material||[]).forEach(function(e){if(e.kategorie==="praxis"&&e.kurz)texte.set(String(e.titel).trim(),e.kurz)});
    new MutationObserver(planen).observe(document.body,{childList:true,subtree:true});
    planen();
  }).catch(function(e){console.warn("praxis-kurz:",e)});
})();
