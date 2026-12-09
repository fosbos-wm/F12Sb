"use strict";
/* Alles bleibt im Arbeitsspeicher dieser Seite: kein Speichern, kein Senden. */
const S={schritt:0,tipp:{},antw:{},seite:0,sit:[{t:"",f:"",p:""},{t:"",f:"",p:""}],weisen:[],felder:[],fragen:["Wie sieht ein ganz normaler Arbeitstag bei Ihnen aus?","Welche Eigenschaften brauchen Sie dort wirklich, und welche kann man lernen?",""]};
const SCHRITTE=["Start","Tipp","Test","Profil","Rückspiegel","Berufe-Kompass","Meine Karte"];
const PRO=6,SKALA=["trifft gar nicht zu","trifft eher nicht zu","teils, teils","trifft eher zu","trifft voll zu"];
const ITEMS=[];
for(let i=0;i<6;i++)FAKTOREN.forEach(F=>{const um=i%2===1;ITEMS.push({k:F.k,um,text:F.f[i][um?2:1]})});
const SEITEN_TEST=Math.ceil(ITEMS.length/PRO);
const $=s=>document.querySelector(s),app=$("#app");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fertig=()=>Object.keys(S.antw).length===ITEMS.length;
function werte(k){
  const v=ITEMS.map((it,i)=>[it,S.antw[i]]).filter(([it,a])=>a&&it.k===k).map(([it,a])=>it.um?6-a:a);
  return v.length?v.reduce((x,y)=>x+y,0)/v.length:3;
}
const anteil=m=>(m-1)/4;
const zone=m=>m<2.6?0:m>3.4?2:1;

function geh(n){S.schritt=n;zeige();window.scrollTo(0,0);app.focus({preventScroll:true})}
function erlaubt(n){return n<=2||fertig()}
function leiste(){
  $("#schritte").innerHTML=SCHRITTE.map((t,i)=>`<button type="button" data-geh="${i}" ${i===S.schritt?'aria-current="step"':""} ${erlaubt(i)?"":"disabled"}>${t}</button>`).join("");
}
const weiter=(n,t,aus)=>`<div class="knoepfe">${n>1?`<button type="button" class="zweit" data-geh="${n-2}">Zurück</button>`:""}<button type="button" class="haupt" data-geh="${n}" ${aus?"disabled":""}>${t}</button></div>`;

const SEITEN=[
()=>`<h1>Was sagt mein Profil – und was sagt meine Erfahrung?</h1>
<p class="lead">Du schätzt dich ein, machst den Big-Five-Test und prüfst das Ergebnis an Situationen aus deinem Praktikum. Daraus entsteht deine Karte für die Berufsorientierung.</p>
<ol class="weg"><li><b>Tipp</b> – Wo siehst du dich? (3 Min.)</li><li><b>Test</b> – 30 kurze Aussagen (5 Min.)</li><li><b>Profil</b> – Test und Tipp im Vergleich (5 Min.)</li><li><b>Rückspiegel</b> – zwei Situationen aus dem Praktikum (10 Min.)</li><li><b>Berufe-Kompass</b> – Arbeitsweisen, Berufsfelder, Fragen (15 Min.)</li></ol>
<div class="kasten"><b>Deine Daten bleiben bei dir.</b> Nichts wird gespeichert oder verschickt. Wenn du die Seite schließt oder neu lädst, ist alles weg. Niemand muss das eigene Profil zeigen.</div>
<div class="kasten grau"><b>Gut zu wissen:</b> Das ist eine Selbsteinschätzung zum Nachdenken, kein geprüftes Testverfahren und keine Diagnose. Es gibt keine richtigen oder falschen Antworten und kein besseres Ende einer Linie.</div>
<div class="knoepfe"><button type="button" class="haupt" data-geh="1">Los geht’s</button></div>`,

()=>`<h1>Dein Tipp</h1><p class="lead">Bevor du den Test machst: Wo siehst du dich? Tippe auf jeder Linie auf einen Punkt.</p>
${FAKTOREN.map(F=>`<fieldset class="tipp" style="--f:${F.farbe}"><legend>${F.name}</legend><div class="punkte">${[1,2,3,4,5].map(w=>`<button type="button" data-tipp="${F.k}" data-w="${w}" aria-pressed="${S.tipp[F.k]===w}" aria-label="${F.name}: Position ${w} von 5"></button>`).join("")}</div><div class="pole"><span>${F.links}</span><span>${F.rechts}</span></div></fieldset>`).join("")}
${weiter(2,"Weiter zum Test")}`,

()=>{const von=S.seite*PRO,bis=Math.min(von+PRO,ITEMS.length),n=Object.keys(S.antw).length,letzte=bis>=ITEMS.length;
const seitefertig=ITEMS.slice(von,bis).every((_,j)=>S.antw[von+j]);
return `<h1>Test</h1><p class="lead">Wie sehr trifft die Aussage auf dich zu? Denk an die letzten Monate. Ein Klick pro Aussage genügt.</p>
<div class="fort" id="fort" role="progressbar" aria-valuemin="0" aria-valuemax="${ITEMS.length}" aria-valuenow="${n}"><i style="width:${n/ITEMS.length*100}%"></i></div>
<p class="zaehler" id="zaehler">${n} von ${ITEMS.length} Aussagen beantwortet · Seite ${S.seite+1} von ${SEITEN_TEST}</p>
<div class="testblock"><div class="legende" aria-hidden="true"><span>trifft gar nicht zu</span><span>teils, teils</span><span>trifft voll zu</span></div>
${ITEMS.slice(von,bis).map((it,j)=>{const i=von+j;return `<div class="zeile-t" role="group" aria-label="Aussage ${i+1}"><p class="aus">${it.text}</p><div class="dots">${[1,2,3,4,5].map(w=>`<button type="button" class="d d${w}" data-antw="${w}" data-i="${i}" aria-pressed="${S.antw[i]===w}" aria-label="${SKALA[w-1]}"></button>`).join("")}</div></div>`}).join("")}</div>
<div class="knoepfe"><button type="button" class="zweit" ${S.seite?`data-seite="${S.seite-1}"`:'data-geh="1"'}>Zurück</button>
<button type="button" class="haupt" id="tweiter" ${letzte?'data-geh="3"':`data-seite="${S.seite+1}"`} ${(letzte?fertig():seitefertig)?"":"disabled"}>${letzte?"Mein Profil ansehen":"Weiter"}</button></div>`},

()=>`<h1>Dein Profil</h1><p class="lead">Ein Profil ist eine Beschreibung, keine Bewertung. Beide Enden einer Linie sind gleich viel wert.</p>
<section class="karte"><h2>Deine Wort-Waage</h2>${waage()}<details><summary>Was bedeutet das?</summary>${FAKTOREN.map(F=>`<p><b>${F.name}:</b> ${F.text[zone(werte(F.k))]}</p>`).join("")}</details></section>
<section class="karte"><h2>Dein Tipp und der Test</h2>${vergleich()}</section>
<div class="kasten grau">Dein Verhalten hängt auch von der Situation ab. Genau das prüfst du im nächsten Schritt.</div>
<div class="knoepfe"><button type="button" class="zweit" data-druck="profil">Profil nur für mich drucken oder als PDF sichern</button></div>
${weiter(4,"Weiter zum Rückspiegel")}`,

()=>`<h1>Rückspiegel: dein Praktikum</h1><p class="lead">Erinnere dich an zwei Situationen aus deiner fachpraktischen Ausbildung. Ohne Praktikum nimmst du Nebenjob, Ausbildung oder Ehrenamt. Schreibe keine Namen von Kindern, Betreuten oder Kolleginnen und Kollegen auf.</p>
${["Eine Situation, die mir Energie gegeben hat","Eine Situation, die mich Energie gekostet hat"].map((t,i)=>`<section class="karte"><h2>${t}</h2>
<label>Was ist passiert, und was hast du getan?<textarea rows="3" data-sit="${i}" data-feld="t">${esc(S.sit[i].t)}</textarea></label>
<label>Welcher Faktor spielte dabei vermutlich mit?<select data-sit="${i}" data-feld="f"><option value="">bitte wählen</option>${FAKTOREN.map(F=>`<option ${S.sit[i].f===F.name?"selected":""}>${F.name}</option>`).join("")}</select></label>
<label>Passt dein Verhalten zu deinem Profil?<select data-sit="${i}" data-feld="p"><option value="">bitte wählen</option>${["Ja, das passt","Teils","Nein, da war ich anders – weil die Situation es verlangt hat","Nein, und ich weiß noch nicht warum"].map(o=>`<option ${S.sit[i].p===o?"selected":""}>${o}</option>`).join("")}</select></label></section>`).join("")}
<div class="kasten grau"><b>Denk kurz nach:</b> Nenne den Faktor, erkläre ihn und verdeutliche ihn an deiner Situation.</div>
${weiter(5,"Weiter zum Berufe-Kompass")}`,

()=>{const passt=p=>{const m=werte(p[0]);return p[1]==="+"?zone(m)===2:zone(m)===0};
return `<h1>Berufe-Kompass</h1><p class="lead">Der Test sagt dir nicht, was du werden sollst. Persönlichkeit ist nur ein Teil – Interessen, Werte und Können zählen genauso.</p>
<section class="karte"><h2>1. So möchte ich arbeiten</h2><p>Wähle bis zu vier. Der Rahmen zeigt Ideen, die zu deinem Profil passen könnten. Du entscheidest.</p><div class="chips">${ARBEITSWEISEN.map(([id,t,p])=>`<button type="button" data-weise="${id}" aria-pressed="${S.weisen.includes(id)}" class="${passt(p)?"idee":""}">${t}</button>`).join("")}</div></section>
<section class="karte"><h2>2. Zwei Berufsfelder zum Erkunden</h2><p>Wähle nach Interesse. Es darf auch eines dabei sein, das dich überrascht.</p>${FELDER.map(([n,bsp,w],i)=>{const g=w.filter(x=>S.weisen.includes(x));return `<button type="button" class="feld" data-bfeld="${i}" aria-pressed="${S.felder.includes(i)}"><b>${n}</b><span>${bsp}</span><span>Kommt dort oft vor: ${w.map(x=>weisenText(x)).join(" · ")}</span>${g.length?`<em>Deckt sich mit deiner Auswahl: ${g.map(weisenText).join(" · ")}</em>`:""}</button>`}).join("")}<p class="klein">Beispiele zur Anregung. Arbeitsalltag und Zugangsvoraussetzungen unterscheiden sich, bitte prüfen.</p></section>
<section class="karte"><h2>3. Drei Fragen an jemanden aus dem Beruf</h2>${S.fragen.map((f,i)=>`<label>Frage ${i+1}<textarea rows="2" data-frage="${i}" placeholder="Deine eigene Frage">${esc(f)}</textarea></label>`).join("")}</section>
${weiter(6,"Meine Karte erstellen")}`},

()=>`<h1>Meine Karte</h1><p class="lead">Diese Karte enthält keine Testwerte. Du kannst sie zeigen, besprechen oder abgeben.</p>
${erkundung()}
<section class="karte nur-schirm"><h2>Weiter erkunden</h2><ul><li><a href="https://berufenet.arbeitsagentur.de/" target="_blank" rel="noopener noreferrer">BERUFENET</a>: Berufe und Tätigkeiten nachschlagen</li><li><a href="https://www.check-u.de/" target="_blank" rel="noopener noreferrer">Check-U</a>: Erkundungstool der Bundesagentur für Arbeit zu Studium und Ausbildung</li><li>Die Berufsberatung der Agentur für Arbeit</li></ul><p class="klein">Auf diesen Seiten gelten deren eigene Datenschutzregeln.</p></section>
<div class="knoepfe"><button type="button" class="zweit" data-geh="5">Zurück</button><button type="button" class="haupt" data-druck="karte">Karte drucken oder als PDF sichern</button></div>`
];
function weisenText(id){return ARBEITSWEISEN.find(a=>a[0]===id)[1]}
function erkundung(){
  const li=a=>a.length?`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:'<p class="leer">noch offen</p>';
  return `<section class="karte erkundung"><p class="name">Name: ____________________ &nbsp; Datum: ____________</p><h2>So möchte ich arbeiten</h2>${li(S.weisen.map(weisenText))}<h2>Diese Berufsfelder erkunde ich</h2>${li(S.felder.map(i=>FELDER[i][0]+" ("+FELDER[i][1]+")"))}<h2>Meine Fragen an die Berufswelt</h2>${li(S.fragen.map(f=>f.trim()).filter(Boolean))}<h2>Mein nächster Schritt</h2><p class="zeile"></p><p class="zeile"></p></section>`;
}
function waage(){
  return FAKTOREN.map(F=>{const m=werte(F.k),z=zone(m);return `<div class="waage" style="--f:${F.farbe}"><div class="wname">${F.name}${z===1?" · dazwischen":""}</div><span class="wl${z===0?" an":""}">${F.p[0]}</span><div class="linie" aria-hidden="true"><i style="left:${anteil(m)*100}%"></i></div><span class="wr${z===2?" an":""}">${F.p[1]}</span></div>`}).join("");
}
function vergleich(){
  let anders=0;
  const wort=(F,z)=>z===1?"dazwischen":F.p[z/2];
  const zeilen=FAKTOREN.map(F=>{const t=S.tipp[F.k],z=zone(werte(F.k)),a=t&&zone(t)!==z;if(a)anders++;return `<tr><th scope="row"><i style="background:${F.farbe}"></i>${F.name}</th><td>${t?wort(F,zone(t)):"–"}</td><td><span class="${a?"anders":""}">${wort(F,z)}</span></td></tr>`}).join("");
  const satz=anders?"Farbig markiert: Hier zeigt der Test etwas anderes als dein Tipp. Nimm eine dieser Stellen mit in den Rückspiegel: Warum könntest du dich anders eingeschätzt haben?":Object.keys(S.tipp).length?"Dein Tipp und der Test zeigen in dieselbe Richtung. Prüfe im Rückspiegel, ob das auch im Praktikum so war.":"Du hast keinen Tipp abgegeben.";
  return `<table><thead><tr><th scope="col">Faktor</th><th scope="col">Dein Tipp</th><th scope="col">Der Test</th></tr></thead><tbody>${zeilen}</tbody></table><p class="satz">${satz}</p>`;
}
function zeige(){leiste();app.innerHTML=SEITEN[S.schritt]();app.dataset.schritt=S.schritt}
/* neu zeichnen, ohne dass die Seite springt oder der Fokus verloren geht */
function neu(sel){const y=window.scrollY;zeige();window.scrollTo(0,y);const e=sel&&$(sel);if(e)e.focus({preventScroll:true})}

/* Antwort ohne Neuzeichnen: der Punkt füllt sich sofort, die Seite springt nicht */
function antwort(i,w){
  S.antw[i]=w;
  const z=app.querySelector(`[data-i="${i}"]`).closest(".zeile-t");
  z.querySelectorAll(".d").forEach(x=>x.setAttribute("aria-pressed",String(+x.dataset.antw===w)));
  z.classList.add("beantwortet");
  const n=Object.keys(S.antw).length;
  $("#fort i").style.width=n/ITEMS.length*100+"%";$("#fort").setAttribute("aria-valuenow",n);
  $("#zaehler").textContent=`${n} von ${ITEMS.length} Aussagen beantwortet · Seite ${S.seite+1} von ${SEITEN_TEST}`;
  const von=S.seite*PRO,bis=Math.min(von+PRO,ITEMS.length),ok=ITEMS.slice(von,bis).every((_,j)=>S.antw[von+j]);
  $("#tweiter").disabled=!(bis>=ITEMS.length?fertig():ok);
  leiste();
  const next=[...app.querySelectorAll(".zeile-t")].find(r=>!r.querySelector('[aria-pressed="true"]'));
  const ziel=next||$("#tweiter");
  setTimeout(()=>ziel.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:next?"center":"end"}),180);
}
document.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b||b.disabled)return;const d=b.dataset;
  if(d.geh!==undefined){if(erlaubt(+d.geh))geh(+d.geh)}
  else if(d.tipp){S.tipp[d.tipp]=+d.w;neu(`[data-tipp="${d.tipp}"][data-w="${d.w}"]`)}
  else if(d.antw){antwort(+d.i,+d.antw)}
  else if(d.seite!==undefined){S.seite=+d.seite;zeige();window.scrollTo(0,0);app.focus({preventScroll:true})}
  else if(d.weise){const i=S.weisen.indexOf(d.weise);if(i>=0)S.weisen.splice(i,1);else if(S.weisen.length<4)S.weisen.push(d.weise);neu(`[data-weise="${d.weise}"]`)}
  else if(d.bfeld!==undefined){const n=+d.bfeld,i=S.felder.indexOf(n);if(i>=0)S.felder.splice(i,1);else{if(S.felder.length>=2)S.felder.shift();S.felder.push(n)}neu(`[data-bfeld="${n}"]`)}
  else if(d.druck){document.body.dataset.druck=d.druck;if(d.druck==="profil")document.querySelectorAll("details").forEach(x=>x.open=true);window.print()}
});
document.addEventListener("input",e=>{const d=e.target.dataset;if(d.sit!==undefined)S.sit[+d.sit][d.feld]=e.target.value;else if(d.frage!==undefined)S.fragen[+d.frage]=e.target.value});
window.addEventListener("beforeunload",e=>{if(Object.keys(S.antw).length){e.preventDefault();e.returnValue=""}});
zeige();
