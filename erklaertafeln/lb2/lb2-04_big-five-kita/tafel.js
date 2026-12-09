"use strict";
/* Erklärtafel: Beispiel Kita (Team-Einsatz mit Big-Five-Profilen). Daten aus praxis-bigfive/daten.js. */
const FA=k=>FAKTOREN.find(F=>F.k===k);
let rk=0;const R=(html)=>{rk++;return `<div class="r" data-r="${rk}">${html}</div>`};
const PERS=[
 {n:"Sabine Hofer",w:"47 · Erzieherin, Igelgruppe",f:"#2a9d6f",p:[1,4,2,2,1]},
 {n:"Jonas Ebner",w:"24 · Erzieher, 2 Jahre im Beruf",f:"#e8892b",p:[4,1,3,3,2]},
 {n:"Leyla Demir",w:"35 · Kinderpflegerin, Teilzeit",f:"#2f7fc1",p:[2,3,1,4,3]},
 {n:"Markus Brandl",w:"52 · Erzieher, Bärengruppe",f:"#d64550",p:[0,2,4,0,0]},
 {n:"Nina Kraus",w:"29 · Erzieherin, 3 Jahre im Haus",f:"#8a5a9e",p:[3,2,2,3,1]}];
const FAK5=["Offenheit","Gewissenhaftigkeit","Extraversion","Verträglichkeit","Neurotizismus"],STUFE=["sehr niedrig","niedrig","mittel","hoch","sehr hoch"];
const karte=x=>`<article class="person" style="--p:${x.f}"><h3>${x.n}</h3><div class="w">${x.w}</div><div class="bal">${FAK5.map((f,i)=>`<span class="l">${f.slice(0,5)}.</span><span class="zellen">${[0,1,2,3,4].map(j=>`<i class="${j<=x.p[i]?"an":""}"></i>`).join("")}</span><span class="t">${STUFE[x.p[i]]}</span>`).join("")}</div></article>`;
function einsatz(kopf,aufgabe,person,zeilen,grenze,warum){
 rk=0;const rows=zeilen.map(z=>R(`<tr><th scope="row">${z[0]}</th><td>${z[1]}</td><td>${z[2]}</td></tr>`).replace('<div class="r"','<tbody class="r"').replace("</div>","</tbody>")).join("");
 return {n:rk+3,html:`<h1>${kopf}</h1><div class="karte"><b>${aufgabe}</b></div>
 ${R(`<p class="ziel"><span class="pfeil">→</span> ${person}</p>`)}
 <table class="tk"><colgroup><col style="width:24%"><col style="width:38%"><col style="width:38%"></colgroup><thead><tr><th>Profil</th><th>Was das bedeutet</th><th>Beleg aus dem Fall</th></tr></thead>${rows}</table>
 ${R(`<div class="kasten gelb"><b>Grenze:</b> ${grenze}</div>`)}
 ${R(`<div class="kasten"><b>Warum nicht jemand anderes?</b> ${warum}</div>`)}`};
}
const FOLIEN=[];
/* 9 Team */
rk=0;FOLIEN.push({n:3,html:`<h1>Du bist Chef/in des Kita-Teams: Wer macht was?</h1><p class="lead">Ihr leitet ab Montag die Kita „Wiesenzwerge“. Fünf Personen, drei Aufgaben.</p>
<div class="team">${PERS.map(karte).join("")}</div>
${R(`<div class="drei"><div class="karte"><b>A Elternabend</b><br>40 Eltern im Januar: begrüßen, moderieren, Fragen und Kritik aufnehmen.</div><div class="karte"><b>B Eingewöhnung</b><br>Vier Krippenkinder (1 bis 2 Jahre): feinfühlige Bezugsperson über mehrere Wochen.</div><div class="karte"><b>C Dokumentation</b><br>Bögen für 40 Kinder pünktlich und vollständig, Überblick behalten, an Fristen erinnern.</div></div>`)}
${R(`<div class="kasten"><i>„Ein Profil sagt, was wahrscheinlich ist, nicht was sicher ist.“</i> (Frau Keller)</div>`)}`});
/* 10-12 Einsatz */
FOLIEN.push(einsatz("A Elternabend: Markus Brandl","40 Eltern im Januar: begrüßen, moderieren, Fragen und Kritik aufnehmen.","Markus Brandl moderiert den Elternabend.",
 [["Extraversion sehr hoch","Spricht gern und viel, hat keine Scheu vor großen Gruppen.","Spricht Eltern am Gartenzaun an, redet in Sitzungen am meisten."],
  ["Neurotizismus sehr niedrig","Emotional sehr stabil, bleibt unter Druck gelassen.","Nimmt Elternbeschwerden gelassen."]],
 "Markus hat niedrige Verträglichkeit. Sein „Das ist doch Unsinn.“ könnte bei Kritik von Eltern hart wirken. Absicherung: Nina (Verträglichkeit hoch) übernimmt die Fragerunde mit, vorher werden Formulierungen abgesprochen.",
 "Leyla ist wenig extravertiert und emotional eher labil, sie schläft vor Elternabenden schlecht. Die große Bühne würde sie belasten."));
FOLIEN.push(einsatz("B Eingewöhnung: Leyla Demir","Vier Krippenkinder (1 bis 2 Jahre): feinfühlige Bezugsperson über mehrere Wochen.","Leyla Demir begleitet die Eingewöhnung.",
 [["Verträglichkeit sehr hoch","Einfühlsam und rücksichtsvoll, achtet auf die Bedürfnisse anderer.","Im Zweiergespräch aufmerksam und herzlich, springt für Kollegen ein."],
  ["Gewissenhaftigkeit hoch","Verlässlich: Kleine Kinder brauchen feste Abläufe und eine Person, auf die sie zählen können.","Springt für Kollegen ein."],
  ["Extraversion niedrig","Ruhig und ohne Drängen: Das Kind bestimmt das Tempo.","Sagt in Teamsitzungen kaum etwas, im Zweiergespräch herzlich."]],
 "Leyla hat hohen Neurotizismus (emotional eher labil). Mehrere Wochen Verantwortung können belasten. Absicherung: Rückhalt im Team, kleine Gruppe, nicht zusätzlich den Elternabend. Alternative als zweite Bezugsperson: Nina (Verträglichkeit hoch, Neurotizismus niedrig).",
 "Markus hat niedrige Verträglichkeit und sehr hohe Extraversion: Er könnte Kinder eher überrollen, als ihnen Zeit zu lassen. Jonas hat niedrige Gewissenhaftigkeit: Feste Abläufe über Wochen sind nicht seine Stärke (Bögen zum dritten Mal zu spät)."));
FOLIEN.push(einsatz("C Dokumentation: Sabine Hofer","Bögen für 40 Kinder pünktlich und vollständig, Überblick behalten, an Fristen erinnern.","Sabine Hofer übernimmt die Dokumentation.",
 [["Gewissenhaftigkeit sehr hoch","Plant, ordnet und hält Fristen zuverlässig ein.","Bögen und Dienstpläne immer vor dem Termin fertig, Ordner sauber beschriftet."],
  ["Neurotizismus niedrig","Emotional stabil, bleibt auch bei Zeitdruck ruhig.","Blieb beim Wasserschaden ruhig."]],
 "Sabine hat niedrige Offenheit („Das haben wir immer so gemacht.“). Bei einem neuen Bogenformat ist mit Widerstand zu rechnen. Absicherung: Neuerungen früh erklären und den Nutzen zeigen.",
 "Jonas hat niedrige Gewissenhaftigkeit: Er gibt die Beobachtungsbögen zum dritten Mal zu spät ab. Nina ist unter Stress „auf den letzten Drücker“."));
/* 13 Jonas und Nina */
rk=0;FOLIEN.push({n:3,html:`<h1>Und Jonas und Nina?</h1><p class="lead">Wer bei den drei Aufgaben nicht an erster Stelle steht, hat trotzdem Stärken, die das Team braucht.</p>
${R(`<div class="karte" style="border-left:.35em solid #e8892b"><b>Jonas Ebner</b><br>Offenheit sehr hoch, Extraversion hoch, Verträglichkeit hoch: Er bringt Ideen und Schwung (Waldtag, Experimente). Einsatz: Projekte und Programmideen, zum Beispiel ein Aktionsteil beim Elternabend. Nicht: Fristen und Dokumentation allein.</div>`)}
${R(`<div class="karte" style="border-left:.35em solid #8a5a9e"><b>Nina Kraus</b><br>Offenheit hoch, Verträglichkeit hoch, Neurotizismus niedrig: Sie hört beiden Seiten zu und bringt Fachwissen aus Fortbildungen mit. Einsatz: Co-Moderation beim Elternabend, Vermittlung bei Konflikten, zweite Bezugsperson in der Eingewöhnung. Nicht: Aufgaben mit engen Fristen allein, denn unter Stress wird sie oft erst spät fertig.</div>`)}
${R(`<div class="kasten"><b>Merke:</b> Man setzt Menschen nicht nur dort ein, wo sie am besten passen, sondern sichert auch ihre Grenzen ab.</div>`)}`});
/* 14 Teamkarte */
rk=0;FOLIEN.push({n:3,html:`<h1>Die Teamkarte auf einen Blick</h1>
<table class="tk"><colgroup><col style="width:24%"><col style="width:38%"><col style="width:38%"></colgroup><thead><tr><th>Aufgabe</th><th>Wer?</th><th>Begründung in Kürze</th></tr></thead><tbody>
<tr><td><b>A</b> Elternabend</td><td>Markus</td><td>Extraversion sehr hoch, Neurotizismus sehr niedrig. Grenze: niedrige Verträglichkeit, Nina hilft bei den Fragen.</td></tr>
<tr><td><b>B</b> Eingewöhnung</td><td>Leyla</td><td>Verträglichkeit sehr hoch, Gewissenhaftigkeit hoch, ruhig. Grenze: hoher Neurotizismus, Rückhalt im Team.</td></tr>
<tr><td><b>C</b> Dokumentation</td><td>Sabine</td><td>Gewissenhaftigkeit sehr hoch, Neurotizismus niedrig. Grenze: niedrige Offenheit bei Neuem.</td></tr></tbody></table>
${R(`<div class="kasten gelb"><b>Tipp für eure Karte:</b> Verhalten beschreiben, keine Schubladen: „Die Bögen fehlen seit drei Wochen“ statt „Du bist unzuverlässig“.</div>`)}
${R(`<div class="kasten"><b>Eure Abgabe:</b> Teamkarte und ein Kurzvortrag in 2 Minuten. Begründet die Zuordnung und nennt eine Grenze eurer Einschätzung.</div>`)}`});
/* Steuerung: eine Tafelseite zeigt die Folien von..bis (data-folien am body), Schritte werden fortlaufend gezählt */
const $=s=>document.querySelector(s);
const GR=(document.body.dataset.folien||("1-"+FOLIEN.length)).split("-").map(Number);
const EMBED=/embed/.test(location.hash);
if(EMBED)document.body.classList.add("embed");
const maxR=f=>{const m=f.html.match(/data-r="(\d+)"/g);return m?Math.max(...m.map(x=>+x.replace(/\D/g,""))):0};
const SCHRITTE=[];
for(let i=GR[0]-1;i<=GR[1]-1;i++)for(let s=0;s<=maxR(FOLIEN[i]);s++)SCHRITTE.push([i,s]);
let k=0;
function zeige(){
 const [fi,st]=SCHRITTE[k],f=FOLIEN[fi],neuFolie=$("#folie").dataset.fi!==String(fi);
 if(neuFolie){$("#folie").innerHTML=f.html;$("#folie").dataset.fi=fi;$("#folie").scrollTop=0;
  $("#kopf").textContent=(f.html.match(/<h1>(.*?)<\/h1>/)||[0,"Big Five am Beispiel"])[1]}
 $("#folie").querySelectorAll(".r").forEach(e=>e.classList.toggle("an",+e.dataset.r<=st));
 $("#punkte").innerHTML=SCHRITTE.map((_,i)=>`<i class="${i===k?"an":""}"></i>`).join("");
 $("#stepcount").textContent=`${k+1} / ${SCHRITTE.length}`;
 $("#next").disabled=k>=SCHRITTE.length-1;
 $("#zu").disabled=k<=0;
}
/* von der Beamer-Ansicht aufgerufen: Schritt direkt anzeigen (0-basiert) */
function show(i){k=Math.max(0,Math.min(SCHRITTE.length-1,Number(i)||0));zeige()}
function weiter(){if(k<SCHRITTE.length-1){k++;zeige()}}
function zurueck(){if(k>0){k--;zeige()}}
$("#next").addEventListener("click",weiter);$("#zu").addEventListener("click",zurueck);
document.addEventListener("keydown",e=>{
 if(e.defaultPrevented)return;
 const tag=e.target&&e.target.tagName;
 if(/INPUT|TEXTAREA|SELECT/.test(tag))return;
 const btn=tag==="BUTTON";
 if(["ArrowRight","PageDown"].includes(e.key)||((e.key===" "||e.key==="Enter")&&!btn)){e.preventDefault();weiter()}
 else if(["ArrowLeft","PageUp","Backspace"].includes(e.key)){e.preventDefault();zurueck()}});
$("#folie").addEventListener("click",e=>{if(!e.target.closest("a,button"))weiter()});
zeige();
