"use strict";
/* Erklärtafel: Die Big-Five-Skalen einfach erklärt. Namen, Pole und Zonentexte kommen aus praxis-bigfive/daten.js. */
const FA=k=>FAKTOREN.find(F=>F.k===k);
let rk=0;const R=(html,cls)=>{rk++;return `<div class="r${cls?" "+cls:""}" data-r="${rk}">${html}</div>`};
const ZON=["niedrig","mittel","hoch"];
const bandl=f=>`<div class="sband${f?" fb":""}"><i class="z0"></i><i class="z1"></i><i class="z2"></i></div>`;
const zlab=`<div class="zlab"><span class="a">niedrig · unter 3,4</span><span class="b">mittel · 3,4 bis 4,6</span><span class="c">hoch · über 4,6</span></div>`;
const punkt=(w,f)=>R("","pkt").replace('class="r pkt"',`class="r pkt" style="left:${(w-1)/6*100}%${f?";--f:"+f:""}"`);
const LEIT={O:"Wie offen bin ich für Neues, Ideen und Eindrücke?",C:"Wie geplant, ordentlich und zielgerichtet gehe ich vor?",E:"Wie viel Kontakt und Anregung suche ich?",A:"Wie sehr suche ich Vertrauen, Entgegenkommen und Harmonie?",N:"Wie stark nehme ich Druck und Anspannung wahr?"};
const SZENE={O:"Neuer Kurs mit unbekanntem Thema: niedrig bleibt lieber beim Bewährten, hoch fragt sofort nach neuen Ideen.",C:"Referat in zwei Wochen: niedrig fängt kurz vorher an, hoch hat einen Plan mit Zwischenschritten.",E:"Pause: niedrig sucht eine ruhige Ecke, hoch geht zur größten Gruppe.",A:"Streit in der Gruppenarbeit: niedrig vertritt den eigenen Plan, hoch sucht den Kompromiss.",N:"Vor der Klausur: niedrig bleibt ruhig, hoch nimmt die Anspannung stark wahr. Das ist Sensibilität, kein Fehler."};
function fak(k){rk=0;const F=FA(k);
 return {html:`<h1><i class="fk" style="--f:${F.farbe}">${k}</i> ${F.name}</h1><p class="lead">${LEIT[k]}</p>
 <div class="skala" style="--f:${F.farbe}">${bandl(true)}<div class="spole"><span>${F.p[0]}${F.links!==F.p[0]?`<small>${F.links}</small>`:""}</span><span>${F.p[1]}${F.rechts!==F.p[1]?`<small>${F.rechts}</small>`:""}</span></div></div>
 <div class="drei">${[0,1,2].map(z=>R(`<div class="karte zk" style="--f:${F.farbe}"><b>${ZON[z]}${z===0?" · Richtung "+F.p[0]:z===2?" · Richtung "+F.p[1]:""}</b>${F.text[z]}</div>`)).join("")}</div>
 ${R(`<div class="kasten"><b>Beispiel aus dem Alltag:</b> ${SZENE[k]}</div>`)}
 ${R(`<div class="karte" style="--f:${F.farbe}"><b>Sechs Eigenschaften gehören zu dieser Skala:</b><div class="chips">${F.f.map(x=>`<span>${x[0]}</span>`).join("")}</div></div>`)}`};
}
const FOLIEN=[];
/* 1 Einstieg */
rk=0;FOLIEN.push({html:`<h1>Die Big-Five-Skalen einfach erklärt</h1><p class="lead">Fünf Linien beschreiben, wie jemand typischerweise denkt, fühlt und handelt.</p>
${R(`<div class="fgrid">${"OCEAN".split("").map(k=>`<div class="karte" style="--f:${FA(k).farbe}"><i class="fk" style="--f:${FA(k).farbe}">${k}</i><br><b>${FA(k).name}</b><br><span class="klein">${FA(k).p[0]} – ${FA(k).p[1]}</span></div>`).join("")}</div>`)}
${R(`<div class="kasten"><b>Merkhilfe OCEAN:</b> Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism. Die Anfangsbuchstaben ergeben das Wort „Ozean“.</div>`)}
${R(`<div class="kasten gelb"><b>Heute klären wir:</b> Was bedeutet es, wenn ein Punkt links, in der Mitte oder rechts auf der Linie liegt?</div>`)}`});
/* 2 Skala */
rk=0;FOLIEN.push({html:`<h1>Eine Skala ist eine Linie, kein Kästchen</h1><p class="lead">Beispiel Extraversion: Zwischen zwei Polen gibt es viele Zwischenstufen.</p>
<div class="skala" style="--f:#c40510"><div class="sband"><i class="z0" style="width:100%;background:#dbe3ea"></i></div>${punkt(5.6,"#c40510")}<div class="spole"><span>introvertiert<small>1 = ganz links</small></span><span>extravertiert<small>7 = ganz rechts</small></span></div></div>
${R(`<div class="gegen"><div class="karte nein"><b>Typen-Denken</b><br>„Du bist entweder introvertiert oder extravertiert.“<br><span class="klein">Schubladen, die kaum jemand wirklich füllt.</span></div><div class="karte ja"><b>Skalen-Denken</b><br>„Wie stark ist Extraversion bei dir ausgeprägt?“<br><span class="klein">Der Punkt zeigt die Tendenz, auch dazwischen.</span></div></div>`)}
${R(`<div class="kasten"><b>Beide Pole sind gleichwertig.</b> Introvertiert ist nicht schlechter als extravertiert, es ist eine andere Tendenz.</div>`)}`});
/* 3 Zonen */
rk=0;FOLIEN.push({html:`<h1>Drei Zonen: niedrig, mittel, hoch</h1><p class="lead">Der Testwert liegt zwischen 1 und 7. Wir lesen ihn in drei Zonen.</p>
<div class="skala">${bandl(false)}${zlab}</div>
${R(`<div class="gegen" style="grid-template-columns:repeat(3,1fr)"><div class="karte"><b>niedrig</b><br>Tendenz zum linken Pol</div><div class="karte"><b>mittel</b><br>je nach Situation mal so, mal so</div><div class="karte"><b>hoch</b><br>Tendenz zum rechten Pol</div></div>`)}
${R(`<div class="glocke" aria-label="Die meisten Menschen liegen in der Mitte">${[8,22,48,80,48,22,8].map(h=>`<i style="height:${h}%"></i>`).join("")}</div><p class="klein" style="text-align:center;margin:0">Die meisten Menschen liegen in der Mitte, Extreme sind selten.</p>`)}
${R(`<div class="kasten"><b>Merke:</b> Eine Skala ist eine Linie zwischen zwei Polen. Der Punkt zeigt die Tendenz, nicht ein Urteil.</div>`)}`});
/* 4-8 Faktoren, 9 Überblick */
["O","C","E","A","N"].forEach(k=>FOLIEN.push(fak(k)));
rk=0;FOLIEN.push({html:`<h1>Alle fünf Skalen im Überblick</h1>
<table class="tk"><colgroup><col style="width:24%"><col style="width:26%"><col style="width:50%"></colgroup><thead><tr><th>Skala</th><th>Linker Pol – rechter Pol</th><th>Leitfrage</th></tr></thead>
${"OCEAN".split("").map(k=>R(`<tr><td><i class="fk" style="--f:${FA(k).farbe}">${k}</i><b>${FA(k).name}</b></td><td>${FA(k).p[0]} – ${FA(k).p[1]}</td><td>${LEIT[k]}</td></tr>`).replace('<div class="r"','<tbody class="r"').replace("</div>","</tbody>")).join("")}</table>`});
/* 10 Lesen */
rk=0;FOLIEN.push({html:`<h1>Skalen richtig lesen</h1>
${R(`<div class="karte"><b>1 Zahl wird Zone.</b> Testwert 1 bis 7: unter 3,4 niedrig, 3,4 bis 4,6 mittel, über 4,6 hoch.</div>`)}
${R(`<div class="karte"><b>2 Beide Pole sind gleichwertig.</b> Es gibt kein „richtig“ und „falsch“, nur unterschiedliche Tendenzen.</div>`)}
${R(`<div class="karte"><b>3 Neurotizismus.</b> Hoch heißt emotional sensibel, niedrig heißt belastbar. Nicht in „schlecht“ und „gut“ übersetzen.</div>`)}
${R(`<div class="karte"><b>4 Tendenz statt Schublade.</b> Das Profil beruht auf der Selbstbeschreibung, ist keine Eignungsdiagnose und kann sich verändern.</div>`)}
${R(`<div class="kasten"><b>Merke:</b> Erst die Zone ablesen, dann beschreiben, was sie im Verhalten bedeuten kann.</div>`)}`});
/* 11 Check */
rk=0;
const AUF=[["Lena: Gewissenhaftigkeit 6,2","Zone hoch. Lena geht Dinge eher geplant, ordentlich und zielgerichtet an."],
["Tim: Extraversion 2,8","Zone niedrig, Richtung introvertiert: Tim mag Ruhe, kleine Runden und Zeit für sich. Das ist kein Mangel, sondern ein gleichwertiger Pol."],
["Aylin: Neurotizismus 5,3. „Hat sie ein Problem?“","Nein. Zone hoch heißt emotional sensibel: Aylin nimmt Anspannung deutlich wahr. Das ist eine Tendenz, keine Diagnose und kein Urteil."],
["Paul: Offenheit 4,0","Zone mittel: Paul verbindet Vertrautes und Neues, je nach Situation."]];
FOLIEN.push({html:`<h1>Verständnischeck: Was sagt der Punkt?</h1><p class="lead">Zone bestimmen und in einem Satz beschreiben.</p>
${AUF.map((a,i)=>R(`<div class="karte aufg"><b>${i+1} ${a[0]}</b></div>`)+R(`<div class="kasten loes"><b>Lösung:</b> ${a[1]}</div>`)).join("")}
${R(`<div class="kasten gelb"><b>Dein Auftrag:</b> Mach den Test im Praxisauftrag 1 und lies jede deiner fünf Skalen mit den drei Zonen.</div>`)}`});
/* Steuerung */
const $=s=>document.querySelector(s);
const GR=(document.body.dataset.folien||("1-"+FOLIEN.length)).split("-").map(Number);
if(/embed/.test(location.hash))document.body.classList.add("embed");
const maxR=f=>{const m=f.html.match(/data-r="(\d+)"/g);return m?Math.max(...m.map(x=>+x.replace(/\D/g,""))):0};
const SCHRITTE=[];
for(let i=GR[0]-1;i<=GR[1]-1;i++)for(let s=0;s<=maxR(FOLIEN[i]);s++)SCHRITTE.push([i,s]);
let k=0;
function zeige(){
 const [fi,st]=SCHRITTE[k],f=FOLIEN[fi];
 if($("#folie").dataset.fi!==String(fi)){$("#folie").innerHTML=f.html;$("#folie").dataset.fi=fi;$("#folie").scrollTop=0;
  $("#kopf").textContent=(f.html.match(/<h1>(?:<i[^>]*>.*?<\/i>\s*)?(.*?)<\/h1>/)||[0,"Big-Five-Skalen"])[1]}
 $("#folie").querySelectorAll(".r").forEach(e=>e.classList.toggle("an",+e.dataset.r<=st));
 $("#punkte").innerHTML=SCHRITTE.map((_,i)=>`<i class="${i===k?"an":""}"></i>`).join("");
 $("#stepcount").textContent=`${k+1} / ${SCHRITTE.length}`;
 $("#next").disabled=k>=SCHRITTE.length-1;$("#zu").disabled=k<=0;
}
/* von der Beamer-Ansicht aufgerufen: Schritt direkt anzeigen (0-basiert) */
function show(i){k=Math.max(0,Math.min(SCHRITTE.length-1,Number(i)||0));zeige()}
function weiter(){if(k<SCHRITTE.length-1){k++;zeige()}}
function zurueck(){if(k>0){k--;zeige()}}
$("#next").addEventListener("click",weiter);$("#zu").addEventListener("click",zurueck);
document.addEventListener("keydown",e=>{
 if(e.defaultPrevented)return;
 const tag=e.target&&e.target.tagName;if(/INPUT|TEXTAREA|SELECT/.test(tag))return;
 const btn=tag==="BUTTON";
 if(["ArrowRight","PageDown"].includes(e.key)||((e.key===" "||e.key==="Enter")&&!btn)){e.preventDefault();weiter()}
 else if(["ArrowLeft","PageUp","Backspace"].includes(e.key)){e.preventDefault();zurueck()}});
$("#folie").addEventListener("click",e=>{if(!e.target.closest("a,button"))weiter()});
zeige();
