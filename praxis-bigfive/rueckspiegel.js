"use strict";
/* Alles bleibt im Arbeitsspeicher dieser Seite: kein Speichern, kein Senden. */
const S={schritt:0,antw:{}};
const SCHRITTE=["1 Test","1 Ergebnis","2 Beruf"];
const PUNKTE=7;
const ITEMS=[];
for(let i=0;i<6;i++)FAKTOREN.forEach(F=>{const um=i%2===1;ITEMS.push({k:F.k,um,text:F.f[i][um?2:1]})});
const $=s=>document.querySelector(s),app=$("#app");
const fertig=()=>Object.keys(S.antw).length===ITEMS.length;
/* Wert 1..7: 7 = „Ich stimme zu“ (linker Kreis), 1 = „Ich stimme nicht zu“ (rechter Kreis) */
function werte(k){
  const v=ITEMS.map((it,i)=>[it,S.antw[i]]).filter(([it,a])=>a&&it.k===k).map(([it,a])=>it.um?PUNKTE+1-a:a);
  return v.length?v.reduce((x,y)=>x+y,0)/v.length:4;
}
const anteil=m=>(m-1)/(PUNKTE-1);
const zone=m=>m<3.4?0:m>4.6?2:1;
const ZONE=["niedrig","mittel","hoch"];
const komma=n=>n.toFixed(1).replace(".",",");

function geh(n){S.schritt=n;zeige();window.scrollTo(0,0);app.focus({preventScroll:true})}
function erlaubt(n){return n===0||fertig()}
S.alle=false;
function leiste(){
  $("#schritte").innerHTML=SCHRITTE.map((t,i)=>`<button type="button" data-geh="${i}" ${i===S.schritt?'aria-current="step"':""} ${erlaubt(i)?"":"disabled"}>${t}</button>`).join("");
}
const zeile=(it,i)=>`<div class="zeile-t${S.antw[i]?" beantwortet":""}" role="group" aria-labelledby="a${i}"><p class="aus" id="a${i}"><span class="nr">${i+1}</span>${it.text}</p>
<div class="reihe"><span class="pl">Ich stimme zu</span><div class="dots">${[1,2,3,4,5,6,7].map(p=>{const w=PUNKTE+1-p;return `<button type="button" class="d d${p}" data-antw="${w}" data-i="${i}" aria-pressed="${S.antw[i]===w}" aria-label="${["Ich stimme voll zu","Ich stimme zu","Ich stimme eher zu","teils, teils","Ich stimme eher nicht zu","Ich stimme nicht zu","Ich stimme gar nicht zu"][p-1]}"></button>`}).join("")}</div><span class="pr">Ich stimme nicht zu</span></div></div>`;

const SEITEN=[
()=>{const n=Object.keys(S.antw).length;
return `<p class="schritt">Schritt 1 von 2 · Was ist dein eigenes Big-Five-Profil?</p><h1>Dein Big-Five-Test</h1>
<p class="lead">Wie sehr trifft die Aussage auf dich zu? Denk an die letzten Monate. Klicke auf einen Kreis: Je näher am Rand, desto stärker stimmst du zu oder nicht zu.</p>
<div class="kasten grau"><b>Deine Daten bleiben bei dir.</b> Nichts wird gespeichert oder verschickt. Wenn du die Seite schließt oder neu lädst, ist alles weg. Das ist eine Selbsteinschätzung zum Nachdenken, keine Diagnose. Es gibt keine richtigen oder falschen Antworten.</div>
<div class="kopf-fort"><div class="fort" id="fort" role="progressbar" aria-label="Fortschritt" aria-valuemin="0" aria-valuemax="${ITEMS.length}" aria-valuenow="${n}"><i style="width:${n/ITEMS.length*100}%"></i></div><p class="zaehler" id="zaehler">${n} von ${ITEMS.length} Aussagen beantwortet</p></div>
<div class="testblock">${ITEMS.map(zeile).join("")}</div>
<div class="knoepfe"><span class="hinweis" id="rest"></span><button type="button" class="haupt" id="tweiter" data-geh="1" ${fertig()?"":"disabled"}>Ergebnis ansehen</button></div>`},

()=>`<p class="schritt">Schritt 1 von 2 · Was ist dein eigenes Big-Five-Profil?</p><h1>Dein Ergebnis</h1><p class="lead">Ein Profil ist eine Beschreibung, keine Bewertung. Beide Enden einer Linie sind gleich viel wert.</p>
<p class="name">Name: ____________________ &nbsp; Datum: ____________</p>
<section class="karte"><h2>Dein Big-Five-Profil</h2>${waage()}</section>
<section class="karte"><h2>Dein Ergebnis zum Übertragen</h2>
<table><thead><tr><th scope="col">Faktor</th><th scope="col">Ausprägung</th><th scope="col">Testwert</th></tr></thead><tbody>${FAKTOREN.map(F=>{const m=werte(F.k),z=zone(m);return `<tr><th scope="row"><i style="background:${F.farbe}">${F.k}</i>${F.name}<small>${F.text[z]}</small></th><td><b>${ZONE[z]}</b></td><td>${komma(m)} von ${PUNKTE}</td></tr>`}).join("")}</tbody></table>
<p class="satz">Testwert 1 bis 7: Je höher, desto stärker ist der Faktor bei dir ausgeprägt. „Niedrig“ bis „hoch“ gilt für den Faktor, wie er in der Tabelle steht, bei Neurotizismus also: niedrig = emotional eher stabil.</p></section>
<div class="kasten nur-schirm"><b>Wie geht es weiter?</b> Speichere dein Ergebnis als PDF oder schreibe die Tabelle in dein Arbeitsblatt „Für welchen Beruf passt mein Profil?“ (Aufgabe 1) ab. Schritt 2 zeigt dir, welche Berufe zu deinem Profil passen.</div>
<div class="knoepfe"><button type="button" class="zweit" data-geh="0">Antworten ändern</button><button type="button" class="zweit" data-druck="1">Ergebnis als PDF sichern oder drucken</button><button type="button" class="haupt" data-geh="2">Weiter zu Schritt 2: Welcher Beruf passt zu mir?</button></div>`,
()=>beruf()
];

/* Schritt 2: Abgleich mit der Berufeliste. Gewicht ++ / −− = 2, + / − = 1, ○ = 0 */
const GEW={"++":2,"+":1,"○":0,"−−":2,"−":1};
function passung(b){
  let s=0,g=0;
  "OCEAN".split("").forEach((k,i)=>{const w=GEW[b[2][i]]||0,m=werte(k),f=k==="N"?(4-m)/3:(m-4)/3;s+=w*f;g+=w});
  return g?s/g:0;
}
const ZP=p=>p>=0.25?"deckt sich weitgehend":p>-0.1?"deckt sich teilweise":"deckt sich weniger";
const SYM={"++":"●●","+":"●","○":"–","−−":"●●","−":"●"};
function beruf(){
  const L=BERUFE.map(b=>({b,p:passung(b)})).sort((x,y)=>y.p-x.p||x.b[1].localeCompare(y.b[1],"de"));
  const n=S.alle?L.length:10;
  return `<p class="schritt">Schritt 2 von 2 · Welcher Beruf passt zu mir?</p><h1>Berufe im Abgleich mit deinem Profil</h1>
<p class="lead">Die Liste vergleicht deine Testwerte mit den Big-Five-Merkmalen, die sich in einem Beruf häufig günstig auswirken. Oben stehen die Berufe, bei denen sich dein Profil am stärksten mit diesen Merkmalen deckt.</p>
<div class="kasten"><b>So liest du die Liste:</b> Die Punkte zeigen, wie wichtig ein Merkmal im Beruf ist (●● besonders, ● eher, – wenig). Bei N steht ● für niedrigen Neurotizismus, also emotionale Stabilität. Das sind Tendenzen und keine Eignungsprüfung: In jedem Beruf arbeiten Menschen mit ganz verschiedenen Profilen erfolgreich.</div>
<p class="name">Name: ____________________ &nbsp; Datum: ____________</p>
<div class="berufe">${L.slice(0,n).map(({b,p},i)=>`<div class="beruf"><div class="bk"><span class="bn">${i+1}</span><div><b>${b[1]}</b><small>${b[0]}</small></div><span class="bz">${ZP(p)}</span></div>
<div class="bm">${"OCEAN".split("").map((k,j)=>{const F=FAKTOREN.find(x=>x.k===k);return `<span class="bf${b[2][j]==="○"?" aus0":""}" style="--f:${F.farbe}"><i>${k}</i>${SYM[b[2][j]]}</span>`}).join("")}<span class="bh">${b[3]}</span></div></div>`).join("")}</div>
<p class="klein nur-schirm">Alle Berufe zum Ausdrucken: <a href="../aufgaben/LB2-04_Arbeitsblatt_Big-Five_Profil-und-Beruf.pdf" target="_blank" rel="noopener">Arbeitsblatt mit Berufeliste (PDF)</a></p>
<div class="knoepfe nur-schirm"><button type="button" class="zweit" data-geh="1">Zurück zum Ergebnis</button><button type="button" class="zweit" data-alle="1">${S.alle?"Nur die ersten 10 zeigen":"Alle 50 Berufe zeigen"}</button><button type="button" class="haupt" data-druck="1">Als PDF sichern oder drucken</button></div>`;
}
function waage(){
  return FAKTOREN.map(F=>{const m=werte(F.k),z=zone(m);return `<div class="waage" style="--f:${F.farbe}"><div class="wname">${F.name}${z===1?" · dazwischen":""}</div><span class="wl${z===0?" an":""}">${F.p[0]}</span><div class="linie" aria-hidden="true"><i style="left:${anteil(m)*100}%"></i></div><span class="wr${z===2?" an":""}">${F.p[1]}</span></div>`}).join("");
}
function zeige(){leiste();app.innerHTML=SEITEN[S.schritt]();app.dataset.schritt=S.schritt;if(S.schritt===0)stand()}
function stand(){
  const n=Object.keys(S.antw).length,rest=ITEMS.length-n;
  $("#fort i").style.width=n/ITEMS.length*100+"%";$("#fort").setAttribute("aria-valuenow",n);
  $("#zaehler").textContent=`${n} von ${ITEMS.length} Aussagen beantwortet`;
  $("#tweiter").disabled=!fertig();
  $("#rest").textContent=rest?`Noch ${rest} Aussage${rest===1?"":"n"} offen`:"";
}
/* Antwort ohne Neuzeichnen: Der Kreis füllt sich sofort, die Seite springt nicht */
function antwort(i,w){
  S.antw[i]=w;
  const z=app.querySelector(`[data-i="${i}"]`).closest(".zeile-t");
  z.querySelectorAll(".d").forEach(x=>x.setAttribute("aria-pressed",String(+x.dataset.antw===w)));
  z.classList.add("beantwortet");
  stand();leiste();
  const alle=[...app.querySelectorAll(".zeile-t")],next=alle.slice(alle.indexOf(z)+1).concat(alle).find(r=>!r.querySelector('[aria-pressed="true"]'));
  const ziel=next||$("#tweiter");
  setTimeout(()=>ziel.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"center"}),180);
}
document.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b||b.disabled)return;const d=b.dataset;
  if(d.geh!==undefined){if(erlaubt(+d.geh))geh(+d.geh)}
  else if(d.antw){antwort(+d.i,+d.antw)}
  else if(d.alle){S.alle=!S.alle;zeige()}
  else if(d.druck){window.print()}
});
window.addEventListener("beforeunload",e=>{if(Object.keys(S.antw).length){e.preventDefault();e.returnValue=""}});
zeige();
