/* Kurzbeschreibung unter dem Titel eines Praxisauftrags.
   Die Texte stehen in material.json im Feld "kurz". app.js bleibt unverändert. */
(function(){
  "use strict";
  var texte=new Map(),zusatz=new Map(),knopf=new Map(),geplant=false;
  var ZIEL=".lxA-pa > b, .lxp-pxb > b";
  var stil=document.createElement("style");
  stil.textContent=".px-kurz{margin:4px 0 6px;font-size:.84rem;line-height:1.4;font-weight:400;color:#1a3550}.px-zusatz{display:inline-flex;align-items:center;text-decoration:none;background:#fff!important;color:#1a3550!important;border:1px solid #1a3550!important;border-radius:8px;padding:5px 13px;font-size:.84rem}.px-zusatz small{display:none}";
  document.head.appendChild(stil);
  function ergaenzen(){
    geplant=false;
    document.querySelectorAll(ZIEL).forEach(function(b){
      var t=texte.get(b.textContent.trim()),n=b.nextElementSibling;
      if(t&&!(n&&n.classList.contains("px-kurz"))){
        var p=document.createElement("p");p.className="px-kurz";p.textContent=t;b.after(p);
      }
      var kn=knopf.get(b.textContent.trim()),box=b.parentElement;
      if(kn&&box)box.querySelectorAll(".kw-datei:not(.px-zusatz) > span,a.lxp-lk").forEach(function(s){if(/^Unterlagen (ansehen|öffnen)$/.test(s.textContent.trim()))s.textContent=kn});
      var z=zusatz.get(b.textContent.trim());
      if(z&&box&&!box.querySelector("a.px-zusatz")){
        var ziel=box.querySelector(".lxA-pb")||box;
        z.forEach(function(l){
          var a=document.createElement("a");a.className="kw-datei px-zusatz";a.href=l.url;a.target="_blank";a.rel="noopener";
          a.innerHTML="<span></span>";a.firstChild.textContent=l.titel;
          var hol=ziel.querySelector(".lxA-hol");hol?ziel.insertBefore(a,hol):ziel.appendChild(a);
        });
      }
    });
  }
  function planen(){if(!geplant){geplant=true;requestAnimationFrame(ergaenzen)}}
  fetch("material.json",{cache:"no-cache"}).then(function(r){return r.json()}).then(function(d){
    (d.material||[]).forEach(function(e){if(e.kategorie!=="praxis")return;if(e.kurz)texte.set(String(e.titel).trim(),e.kurz);if(e.knopf)knopf.set(String(e.titel).trim(),e.knopf);if(e.zusatz)zusatz.set(String(e.titel).trim(),e.zusatz)});
    new MutationObserver(planen).observe(document.body,{childList:true,subtree:true});
    planen();
  }).catch(function(e){console.warn("praxis-kurz:",e)});
})();
