"use strict";
/* Alles bleibt im Arbeitsspeicher dieser Seite: kein Speichern, kein Senden. */
const FAK=["Offenheit","Gewissenhaftigkeit","Extraversion","Verträglichkeit","Neurotizismus"];
const STUFE=["sehr niedrig","niedrig","mittel","hoch","sehr hoch"];
const P=[
 {id:"s",n:"Sabine Hofer",w:"47 · Erzieherin, Igelgruppe",f:"#2a9d6f",e:"👩",p:[1,4,2,2,1],b:["Bögen und Dienstpläne immer vor dem Termin fertig, Ordner sauber beschriftet.","Auf neue Ideen: „Das haben wir immer so gemacht.“ Blieb beim Wasserschaden ruhig."]},
 {id:"j",n:"Jonas Ebner",w:"24 · Erzieher, 2 Jahre im Beruf",f:"#e8892b",e:"👨",p:[4,1,3,3,2],b:["Bringt fast jede Woche eine neue Projektidee mit (Waldtag, Experimente).","Gibt die Beobachtungsbögen zum dritten Mal zu spät ab, sagt schnell „klar, mach ich“."]},
 {id:"l",n:"Leyla Demir",w:"35 · Kinderpflegerin, Teilzeit",f:"#2f7fc1",e:"👩",p:[2,3,1,4,3],b:["Sagt in Teamsitzungen kaum etwas, im Zweiergespräch aufmerksam und herzlich.","Springt für Kollegen ein, widerspricht selten, schläft vor Elternabenden schlecht."]},
 {id:"m",n:"Markus Brandl",w:"52 · Erzieher, Bärengruppe",f:"#d64550",e:"👨",p:[0,2,4,0,0],b:["Spricht Eltern am Gartenzaun an, redet in Sitzungen am meisten.","Sagt Kollegen offen „Das ist doch Unsinn.“, nimmt Elternbeschwerden gelassen."]},
 {id:"n",n:"Nina Kraus",w:"29 · Erzieherin, 3 Jahre im Haus",f:"#8a5a9e",e:"👩",p:[3,2,2,3,1],b:["Liest Fachliteratur, bringt Anregungen aus Fortbildungen mit.","Hört bei Streit beiden Seiten zu, meist pünktlich, unter Stress auf den letzten Drücker."]}
];
/* p: Index 0..4 = sehr niedrig .. sehr hoch (Offenheit, Gewissenhaftigkeit, Extraversion, Verträglichkeit, Neurotizismus) */
const AUF=[["A","Elternabend","40 Eltern im Januar: begrüßen, moderieren, Fragen und Kritik aufnehmen."],["B","Eingewöhnung","Vier Krippenkinder (1 bis 2 Jahre): feinfühlige Bezugsperson über mehrere Wochen."],["C","Dokumentation","Bögen für 40 Kinder pünktlich und vollständig, Überblick behalten, an Fristen erinnern."]];
const S={schritt:0,wer:{},t:{}};
const $=s=>document.querySelector(s),app=$("#app"),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const SCHRITTE=["1 Fall und Team","2 Teamkarte"];
function leiste(){$("#schritte").innerHTML=SCHRITTE.map((t,i)=>`<button type="button" data-geh="${i}" ${i===S.schritt?'aria-current="step"':""}>${t}</button>`).join("")}
function karte(x){return `<article class="person" style="--p:${x.f}"><h3>${x.e} ${x.n}</h3><p class="wer">${x.w}</p><div class="bal">${FAK.map((f,i)=>`<span class="l">${f}</span><span class="zellen" aria-hidden="true">${[0,1,2,3,4].map(k=>`<i class="${k<=x.p[i]?"an":""}"></i>`).join("")}</span><span class="w">${STUFE[x.p[i]]}</span>`).join("")}</div><ul>${x.b.map(b=>`<li>${b}</li>`).join("")}</ul></article>`}
const eingabe=(id,l,h)=>`<label class="t" for="${id}">${l}</label><textarea id="${id}" data-t="${id}" rows="3">${esc(S.t[id]||"")}</textarea><div class="druckwert" data-d="${id}">${esc(S.t[id]||"")}</div>`;
const SEITEN=[
()=>`<p class="schritt">Zu zweit, zu dritt oder zu viert · ca. 30 Minuten</p><h1>Das Kita-Team</h1>
<div class="fall"><small>DER FALL · KITA „WIESENZWERGE“</small>Ihr seid ab Montag die neue Leitung der Kita und übernehmt ein Team aus fünf Personen, das ihr kaum kennt. Die bisherige Leiterin hat zu jeder Person ein Big-Five-Profil und Beobachtungen hinterlassen. Frau Keller sagt: <i>„Ein Profil sagt, was wahrscheinlich ist, nicht was sicher ist.“</i></div>
<div class="drei"><div><b>1 Nennen</b>Faktor und Ausprägung<br><i>„Extraversion: hoch“</i></div><div><b>2 Erklären</b>Was bedeutet das?<br><i>„Sucht schnell Kontakt.“</i></div><div><b>3 Verdeutlichen</b>Beleg aus dem Fall<br><i>„Spricht Eltern am Gartenzaun an.“</i></div></div>
<p class="klein">Balken: 1 Feld = sehr niedrig · 3 = mittel · 5 = sehr hoch. Neurotizismus hoch = emotional eher labil, niedrig = emotional stabil. Alle Personen sind erfunden.</p>
<div class="team">${P.map(karte).join("")}
<div class="person" style="--p:#bbb"><h3>So teilt ihr euch auf</h3><div class="bal" style="display:block;font-size:13.5px;line-height:1.5"><b>Zu zweit</b> Gemeinsam lesen und beschließen, beim Schreiben und Vortragen abwechseln.<br><b>Zu dritt</b> Moderation · Schreiber/in · Zeit und Vortrag.<br><b>Zu viert</b> Zwei bearbeiten Aufgaben A bis C, zwei den Konflikt.<br><b>Rollenspiel (Konflikt, ab 3):</b> Leitung, Sabine, Jonas, Beobachtung. 3 Minuten spielen, die Beobachtung sagt, wo Verhalten beschrieben und wo bewertet wurde. Beim Vortrag spricht jede Person.</div></div></div>
<div class="knoepfe"><span></span><button type="button" class="haupt" data-geh="1">Weiter zur Teamkarte</button></div>`,
()=>`<p class="schritt">Teamkarte</p><h1>Aufgaben und Teamkarte</h1>
<p class="name nurdruck">Namen: ____________________ ____________________</p>
<div class="nur-schirm"><label class="t" for="namen">Namen</label><textarea id="namen" data-t="namen" rows="1" style="min-height:42px">${esc(S.t.namen||"")}</textarea></div><div class="druckwert" data-d="namen">${esc(S.t.namen||"")}</div>
<section class="karte"><h2>1 Aufgaben verteilen</h2><p class="klein">Wer übernimmt welche Aufgabe? Wähle eine Person und begründe: nennen – erklären – verdeutlichen (Faktor und Ausprägung, was das bedeutet, Beobachtung als Beleg).</p>
${AUF.map(([k,t,x])=>`<div class="auf"><b>${k}</b><div style="flex:1"><b>${t}</b><br>${x}
<div class="wahl" role="group" aria-label="Wer übernimmt ${t}?">${P.map(p=>`<button type="button" style="--p:${p.f}" data-wer="${k}" data-p="${p.id}" aria-pressed="${S.wer[k]===p.id}">${p.n.split(" ")[0]}</button>`).join("")}</div>
${eingabe("b"+k,"Begründung (nennen – erklären – verdeutlichen)")}</div></div><hr style="border:0;border-top:1px solid #e1ebf3;margin:14px 0">`).join("")}</section>
<section class="karte"><h2>2 Konflikt ansprechen</h2>
<p>Teamsitzung: Sabine legt drei Bögen auf den Tisch, die Jonas nicht abgegeben hat und die sie selbst ergänzt hat. Sabine: „Zum dritten Mal! So kann ich nicht arbeiten.“ Jonas: „Ich bin kein Typ für Papierkram. Die Kinder sind wichtiger.“ Leyla schaut auf den Tisch und sagt nichts.</p>
${eingabe("k1","Gesprächsangebot der Leitung: gemeinsamer Nenner, Beobachtung ohne Bewertung, was jede Person braucht, Vorschlag und Rückfrage (3 bis 4 Sätze)")}
<div class="zwei"><div>${eingabe("k2","Unsere Vereinbarung (Was? Bis wann? Wer hilft?)")}</div><div>${eingabe("k3","Grenze unserer Einschätzung (mit Fachbegriff)")}</div></div></section>
<div class="kasten"><b>Abgabe:</b> diese Seite als Teamkarte (PDF oder Ausdruck) und ein Kurzvortrag in 2 Minuten (Zuordnung begründen, eine Grenze nennen).<br><b>Tipp:</b> Verhalten beschreiben, keine Schubladen („Die Bögen fehlen seit drei Wochen“ statt „Du bist unzuverlässig“).</div>
<p class="klein nur-schirm">Deine Eingaben bleiben nur auf dieser Seite. Wenn du sie schließt oder neu lädst, sind sie weg: Speichere die Teamkarte vorher als PDF.</p>
<div class="knoepfe"><button type="button" class="zweit" data-geh="0">Zurück zum Fall</button><button type="button" class="haupt" data-druck="1">Teamkarte als PDF sichern oder drucken</button></div>`];
function zeige(){leiste();app.innerHTML=SEITEN[S.schritt]();}
function geh(n){S.schritt=n;zeige();window.scrollTo(0,0)}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.geh!==undefined)geh(+d.geh);
 else if(d.wer){S.wer[d.wer]=S.wer[d.wer]===d.p?undefined:d.p;b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(S.wer[d.wer]===x.dataset.p)))}
 else if(d.druck)window.print()});
document.addEventListener("input",e=>{const t=e.target.dataset&&e.target.dataset.t;if(!t)return;S.t[t]=e.target.value;const d=app.querySelector(`[data-d="${t}"]`);if(d)d.textContent=e.target.value});
window.addEventListener("beforeunload",e=>{if(Object.keys(S.t).length||Object.values(S.wer).some(Boolean)){e.preventDefault();e.returnValue=""}});
zeige();
