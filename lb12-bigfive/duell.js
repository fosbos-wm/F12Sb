/* Big Five – Wettbewerbe zu zweit (AFB II). Ein Gerät, zwei Personen.
   Namen und Punkte bleiben nur im Speicher dieser Seite; gemeldet werden nur Team-Punkte. */
(function(){
 var D=DUELL,P=PAGE,H=location.hash||"",EMBED=/[#&]embed/.test(H),TEACHER=/[#&]l(&|$)/.test(H);
 var $=function(s){return document.querySelector(s)};
 var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
 var shuffle=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a};
 var POL={};D.pole.forEach(function(p){POL[p.id]=p});
 var KEY="lb3v-"+P.file,t0=Date.now(),timer=null;
 var S=null;
 var CFG={
  rate:{rounds:8,max:4,unit:"Runde",titel:"Rollenspiel-Raten",wer:["Darsteller","Rater"]},
  beleg:{rounds:12,max:2,unit:"Frage",titel:"Beleg-Duell",wer:["Am Zug","Gegner"]},
  schub:{rounds:6,max:4,unit:"Runde",titel:"Schubladen-Check",wer:["Sprecher","Prüfer"]}
 }[P.mode];

 function melde(p,mx){
  var v=(+localStorage.getItem(KEY)||0)+1;try{localStorage.setItem(KEY,String(v))}catch(e){}
  if(TEACHER)return;
  try{if(window.parent!==window)window.parent.postMessage({ubErgebnis:{sid:"lb3-"+P.file.replace(/\.html$/,""),punkte:Math.max(0,Math.min(mx,Math.round(p))),max:Math.round(mx),zuege:0,sekunden:Math.round((Date.now()-t0)/1000),versuch:v}},location.origin)}catch(e){}
  t0=Date.now();
 }
 function nm(w){return esc(S.n[w]||(w==="A"?"Person A":"Person B"))}
 function other(w){return w==="A"?"B":"A"}
 function scoreHTML(act){
  return '<div class="dl-score"><div class="'+(act==="A"?"on":"")+'"><div class="n">'+nm("A")+'</div><div class="p">'+S.s.A+'</div></div><div class="mid">:</div><div class="'+(act==="B"?"on":"")+'"><div class="n">'+nm("B")+'</div><div class="p">'+S.s.B+'</div></div></div>';
 }
 function polGrid(opt){
  opt=opt||{};var h='<div class="dl-polgrid">';
  ["O","C","E","V","N"].forEach(function(f){
   h+='<div class="dl-fak"><div class="fn">'+esc(D.fak[f])+'</div>';
   D.pole.filter(function(p){return p.f===f}).forEach(function(p){
    var cls="dl-pol"+(opt.ok===p.id?" ok":"")+((opt.bad||[]).indexOf(p.id)>-1?" no":"");
    h+='<button type="button" class="'+cls+'" data-act="pick" data-id="'+p.id+'" '+(opt.lock||(opt.bad||[]).indexOf(p.id)>-1?"disabled":"")+'>'+esc(p.n)+(p.hoch?' <small>(hoch)</small>':' <small>(niedrig)</small>')+'</button>';
   });
   h+='</div>';
  });
  return h+'</div>';
 }
 function area(h){$("#area").innerHTML='<div class="dl-wrap">'+h+'</div>';window.scrollTo(0,0)}

 /* ---------- Start ---------- */
 var RULES={
  rate:'<li><b>Darsteller</b> bekommt eine geheime Karte: Situation und Faktor. Spiele die Szene 20 Sekunden, ohne den Faktor zu nennen.</li><li><b>Rater</b> schaut weg, bis die Szene startet, und tippt dann Faktor und Pol.</li><li>Rater: Faktor richtig <b>+1</b>, Pol richtig <b>+1</b>, Beleg genannt und bestätigt <b>+1</b>. Darsteller: Pol erkannt <b>+1</b>.</li><li>Die Rollen wechseln jede Runde. 8 Runden.</li>',
  beleg:'<li>Ihr seht eine Verhaltensbeschreibung. Wer am Zug ist, tippt den passenden Pol.</li><li>Richtig: <b>+2</b>. Falsch: Die andere Person darf <b>klauen</b> (+1).</li><li>Danach sagt ihr laut: Welches Verhalten im Satz verrät den Faktor?</li><li>12 Fragen, abwechselnd.</li>',
  schub:'<li>Ihr seht ein Etikett („Lea ist faul.“) und drei Beobachtungen.</li><li><b>Sprecher</b> beschreibt die Person laut in drei Schritten: <b>nennen – erklären – verdeutlichen</b>.</li><li><b>Prüfer</b> hakt ab: genannt, erklärt, belegt, ohne Abwertung formuliert. Jeweils <b>+1</b>.</li><li>6 Runden, abwechselnd.</li>'
 }[P.mode];
 function start(){
  S={n:{A:(S&&S.n.A)||"",B:(S&&S.n.B)||""},s:{A:0,B:0},r:0,order:null,done:false};
  area('<div class="box"><h3 style="margin:0 0 4px">🤝 Zu zweit an einem Gerät</h3><p class="small" style="margin:0">Setzt euch so, dass beide den Bildschirm sehen können. Ihr müsst miteinander sprechen.</p>'
   +'<div class="dl-names"><div><label for="nA">Person A</label><input id="nA" maxlength="14" placeholder="Vorname oder Kürzel" value="'+esc(S.n.A)+'"></div><div><label for="nB">Person B</label><input id="nB" maxlength="14" placeholder="Vorname oder Kürzel" value="'+esc(S.n.B)+'"></div></div>'
   +'<p class="small" style="margin:0 0 8px">🔒 Die Namen bleiben nur auf diesem Bildschirm und werden nicht gespeichert. Gemeldet wird nur die Team-Punktzahl.</p>'
   +'<ul class="dl-rules">'+RULES+'</ul>'
   +'<div class="dl-row"><button class="btn" data-act="go">Los geht’s</button></div>'
   +(TEACHER?'<p class="small">Lehrkraft-Ansicht: Ergebnisse werden nicht gemeldet.</p>':'<p class="small">Der erste Versuch zählt für euren Lernstand.</p>')+'</div>');
 }
 function readNames(){S.n.A=($("#nA")||{value:""}).value.trim();S.n.B=($("#nB")||{value:""}).value.trim();}

 /* ---------- Ende ---------- */
 function ende(){
  var mx=CFG.rounds*CFG.max,tot=S.s.A+S.s.B,w=S.s.A===S.s.B?"Unentschieden – ihr seid gleichauf!":"Sieg für <b>"+nm(S.s.A>S.s.B?"A":"B")+"</b>!";
  melde(tot,mx);
  area('<div class="box done dl-end"><div class="big">'+tot+' / '+mx+'</div><p><b>Team-Punkte</b></p><div class="dl-win">'+w+'</div>'+scoreHTML()
   +'<p>Schreibt eure Team-Zahl <b>'+tot+'</b> an die Tafel – der Kurs-Wettbewerb läuft.</p>'
   +'<div class="dl-row"><button class="btn" data-act="again">Noch einmal (neue Karten)</button></div></div>');
 }

 /* ---------- Rollenspiel-Raten ---------- */
 function rateInit(){S.cards=shuffle(D.scenes);// möglichst unterschiedliche Pole
  var seen={},pick=[];S.cards.forEach(function(c){if(!seen[c.p]&&pick.length<8){seen[c.p]=1;pick.push(c)}});
  S.cards.forEach(function(c){if(pick.length<8&&pick.indexOf(c)<0)pick.push(c)});S.cards=shuffle(pick);}
 function rateRound(){
  if(S.r>=CFG.rounds)return ende();
  var d=S.r%2===0?"A":"B",r=other(d);S.d=d;S.rt=r;S.cur=S.cards[S.r];S.res=null;
  area(scoreHTML()+'<div class="dl-prog">Runde '+(S.r+1)+' von '+CFG.rounds+'</div><div class="dl-card"><h3>🎭 '+nm(d)+' spielt – '+nm(r)+' rät</h3>'
   +'<div class="dl-warn">'+nm(r)+', bitte kurz wegschauen. '+nm(d)+' liest die geheime Karte.</div>'
   +'<div class="dl-row"><button class="btn" data-act="show">Geheime Karte zeigen</button></div></div>');
 }
 function rateShow(){
  var c=S.cur,p=POL[c.p];
  area(scoreHTML(S.d)+'<div class="dl-prog">Runde '+(S.r+1)+' von '+CFG.rounds+' · nur '+nm(S.d)+' schaut hin</div><div class="dl-card"><h3>🤫 Geheime Karte für '+nm(S.d)+'</h3>'
   +'<div class="dl-big">'+esc(c.sit)+'</div><div class="dl-secret"><b class="f">'+esc(D.fak[p.f])+' – '+esc(p.n)+' ('+(p.hoch?"hohe":"niedrige")+' Ausprägung)</b><span>Spielidee: '+esc(c.tipp)+'</span></div>'
   +'<div class="dl-warn">Sage das Wort „'+esc(p.n)+'“ und den Faktor nicht. Zeige es nur durch Verhalten.</div>'
   +'<div class="dl-row"><button class="btn" data-act="play">▶ Szene starten (20 Sekunden)</button></div></div>');
 }
 function ratePlay(){
  var end=Date.now()+20000;
  area(scoreHTML(S.d)+'<div class="dl-card"><h3>🎬 '+nm(S.d)+' spielt – '+nm(S.rt)+' beobachtet genau</h3><div class="dl-big">'+esc(S.cur.sit)+'</div><div class="dl-timer" id="tm">20</div>'
   +'<p class="small" style="text-align:center">Merke dir Verhalten, das du siehst oder hörst – du brauchst es als Beleg.</p>'
   +'<div class="dl-row"><button class="btn out" data-act="fertig">Fertig – jetzt raten</button></div></div>');
  clearInterval(timer);
  timer=setInterval(function(){var l=Math.max(0,Math.ceil((end-Date.now())/1000)),e=$("#tm");if(!e){clearInterval(timer);return}e.textContent=l;e.className="dl-timer"+(l<=5?" low":"");if(l<=0){clearInterval(timer);try{navigator.vibrate&&navigator.vibrate(200)}catch(x){}rateAsk()}},250);
 }
 function rateAsk(){
  clearInterval(timer);
  area(scoreHTML(S.rt)+'<div class="dl-card"><h3>🔎 '+nm(S.rt)+': Was hast du gesehen?</h3><div class="dl-big">'+esc(S.cur.sit)+'</div><p>Tippe den Pol, den die Person gespielt hat.</p>'+polGrid()+'</div>');
 }
 function ratePick(id){
  var c=S.cur,p=POL[id],sol=POL[c.p],fOk=p.f===sol.f,pOk=id===c.p,add=(fOk?1:0)+(pOk?1:0);
  S.s[S.rt]+=add;if(pOk)S.s[S.d]+=1;S.res={f:fOk,p:pOk};
  area(scoreHTML()+'<div class="dl-card"><h3>Auflösung</h3>'+polGrid({lock:1,ok:c.p,bad:pOk?[]:[id]})
   +'<div class="dl-fb '+(pOk?"ok":fOk?"n":"no")+'">'+(pOk?'✅ Treffer! Faktor und Pol stimmen. '+nm(S.rt)+' +2, '+nm(S.d)+' +1.':fOk?'Der Faktor stimmt (+1 für '+nm(S.rt)+'), aber der Pol war ein anderer: '+esc(sol.n)+'.':'Gespielt wurde: '+esc(D.fak[sol.f])+' – '+esc(sol.n)+'.')+'</div>'
   +(fOk?'<div class="dl-card" style="margin:0"><h3>Beleg: Woran hast du es erkannt?</h3><p style="margin:0 0 8px">'+nm(S.rt)+' nennt laut ein Verhalten, das er oder sie gesehen oder gehört hat. '+nm(S.d)+': Stimmt das, hast du das gezeigt?</p><div class="dl-row"><button class="btn ok" data-act="beleg" data-v="1">✅ Beleg stimmt (+1 für '+nm(S.rt)+')</button><button class="btn ghost" data-act="beleg" data-v="0">Kein passender Beleg</button></div></div>':'<div class="dl-row"><button class="btn" data-act="next">Weiter</button></div>')
   +'</div>');
 }
 function rateBeleg(v){if(v)S.s[S.rt]+=1;rateNext()}
 function rateNext(){S.r++;rateRound()}

 /* ---------- Beleg-Duell ---------- */
 function belegInit(){S.cards=shuffle(D.beleg).slice(0,CFG.rounds)}
 function belegRound(){
  if(S.r>=CFG.rounds)return ende();
  S.cur=S.cards[S.r];S.act=S.r%2===0?"A":"B";S.bad=[];S.steal=false;belegShow();
 }
 function belegShow(fb){
  var a=S.steal?other(S.act):S.act;
  area(scoreHTML(a)+'<div class="dl-prog">Frage '+(S.r+1)+' von '+CFG.rounds+'</div><div class="dl-card"><h3>'+(S.steal?'🦝 '+nm(a)+' darf klauen (+1)':'👉 '+nm(a)+' ist dran (+2)')+'</h3>'
   +'<div class="dl-big">„'+esc(S.cur.t)+'“</div><p>Welcher Pol wird hier sichtbar?</p>'+(fb||"")+polGrid({bad:S.bad})+'</div>');
 }
 function belegPick(id){
  var sol=S.cur.p,a=S.steal?other(S.act):S.act;
  if(id===sol){S.s[a]+=S.steal?1:2;belegSolve(a,true)}
  else if(!S.steal){S.bad.push(id);S.steal=true;belegShow('<div class="dl-fb no">Leider nicht. '+nm(other(S.act))+' darf jetzt klauen und bekommt +1.</div>')}
  else{S.bad.push(id);belegSolve(null,false)}
 }
 function belegSolve(w,ok){
  var p=POL[S.cur.p];
  area(scoreHTML()+'<div class="dl-card"><h3>Auflösung</h3><div class="dl-big">„'+esc(S.cur.t)+'“</div>'+polGrid({lock:1,ok:S.cur.p,bad:S.bad.filter(function(x){return x!==S.cur.p})})
   +'<div class="dl-fb '+(ok?"ok":"no")+'">'+(ok?'✅ '+nm(w)+' trifft: '+(S.steal?'+1 fürs Klauen.':'+2.'):'Niemand hat getroffen.')+' Richtig ist: <b>'+esc(D.fak[p.f])+' – '+esc(p.n)+'</b>.</div>'
   +'<div class="dl-muster"><p><b>Woran erkennt man das?</b> '+esc(S.cur.h)+'.</p></div>'
   +'<p>🗣️ Sagt beide laut: Welche Stelle im Satz verrät den Faktor? Wie würdet ihr es in einem Satz belegen?</p>'
   +'<div class="dl-row"><button class="btn" data-act="next">'+(S.r+1>=CFG.rounds?'Zum Ergebnis':'Nächste Frage')+'</button></div></div>');
 }

 /* ---------- Schubladen-Check ---------- */
 function schubInit(){S.cards=shuffle(D.schub).slice(0,CFG.rounds)}
 function schubRound(){
  if(S.r>=CFG.rounds)return ende();
  var sp=S.r%2===0?"A":"B",pr=other(sp);S.d=sp;S.rt=pr;S.cur=S.cards[S.r];S.chk=[0,0,0,0];S.muster=false;schubShow();
 }
 var CHK=["Faktor und Ausprägung genannt (nennen)","Bedeutung erklärt (erklären)","mit Verhalten aus dem Fall belegt (verdeutlichen)","ohne Abwertung formuliert („Beschreibung, keine Bewertung“)"];
 function schubShow(){
  var c=S.cur;
  area(scoreHTML(S.d)+'<div class="dl-prog">Runde '+(S.r+1)+' von '+CFG.rounds+'</div><div class="dl-card"><h3>🗄️ '+nm(S.d)+' spricht – '+nm(S.rt)+' prüft</h3>'
   +'<div class="dl-big">Etikett: „'+esc(c.sch)+'“</div><div class="dl-secret"><b>Beobachtungen:</b><ul style="margin:4px 0 0;padding-left:1.2em">'+c.fall.map(function(x){return'<li>'+esc(x)+'</li>'}).join("")+'</ul></div>'
   +'<div class="dl-warn">'+nm(S.d)+': Beschreibe die Person laut in drei Schritten, ohne das Etikett zu benutzen: <b>nennen – erklären – verdeutlichen</b>.</div>'
   +'<h3 style="margin-top:12px">'+nm(S.rt)+' hakt ab, was ihr gehört habt:</h3>'
   +CHK.map(function(t,i){return'<label class="dl-check"><input type="checkbox" data-act="chk" data-i="'+i+'" '+(S.chk[i]?"checked":"")+'><span>'+esc(t)+'</span></label>'}).join("")
   +(S.muster?'<div class="dl-muster"><p><b>Nennen:</b> '+esc(c.n)+'</p><p><b>Erklären:</b> '+esc(c.e)+'</p><p><b>Verdeutlichen:</b> '+esc(c.v)+'</p><p><b>Fazit:</b> '+esc(c.fazit)+'</p></div>':'<div class="dl-row"><button class="btn out" data-act="muster">Musterlösung ansehen (Prüfer)</button></div>')
   +'<div class="dl-row"><button class="btn" data-act="punkte">Punkte übernehmen</button></div></div>');
 }
 function schubPunkte(){var p=S.chk.reduce(function(a,b){return a+(b?1:0)},0);S.s[S.d]+=p;S.s[S.rt]+=0;S.r++;schubRound()}

 /* ---------- Steuerung ---------- */
 document.addEventListener("click",function(e){
  var t=e.target.closest&&e.target.closest("[data-act]");if(!t)return;var a=t.dataset.act;
  if(a==="go"){readNames();S.r=0;if(P.mode==="rate"){rateInit();rateRound()}else if(P.mode==="beleg"){belegInit();belegRound()}else{schubInit();schubRound()}}
  else if(a==="again"){S.s={A:0,B:0};S.r=0;if(P.mode==="rate"){rateInit();rateRound()}else if(P.mode==="beleg"){belegInit();belegRound()}else{schubInit();schubRound()}}
  else if(a==="show")rateShow();
  else if(a==="play")ratePlay();
  else if(a==="fertig")rateAsk();
  else if(a==="pick"){if(P.mode==="rate")ratePick(t.dataset.id);else belegPick(t.dataset.id)}
  else if(a==="beleg")rateBeleg(+t.dataset.v);
  else if(a==="next"){if(P.mode==="rate")rateNext();else{S.r++;belegRound()}}
  else if(a==="muster"){S.muster=true;schubShow()}
  else if(a==="punkte")schubPunkte();
 });
 document.addEventListener("change",function(e){var t=e.target;if(t&&t.dataset&&t.dataset.act==="chk"){S.chk[+t.dataset.i]=t.checked?1:0}});

 /* ---------- Rahmen ---------- */
 var DOT="🔵";
 function frame(){
  document.body.className="blau"+(EMBED?" embed":"");
  var saved=[];try{saved=JSON.parse(localStorage.getItem("lb3-co-bigfive-duell")||"[]")}catch(e){}
  document.getElementById("root").innerHTML='<header><div class="kick">'+DOT+' Ebene 2 · Theorie verstehen · AFB II · Verstehen &amp; Anwenden</div><h1>'+esc(P.title)+'</h1><p>Wettbewerb zu zweit · Infotexte LB2-03 und LB2-04: Big Five</p></header>'
   +'<main><div id="area"></div><div class="checkout"><h3>✅ Check-out: Ich kann …</h3>'+D.checkout.map(function(t,i){return'<label><input type="checkbox" data-co="'+i+'" '+(saved[i]?"checked":"")+'> '+esc(t)+'</label>'}).join("")+'</div>'
   +'<nav class="pnav"><h3>Weitere Wettbewerbe zu zweit</h3>'+P.siblings.map(function(s){return'<a href="'+s[0]+'" class="'+(s[0]===P.self?"on":"")+'">'+esc(s[1])+'</a>'}).join("")+'<a class="home" href="'+P.home+'">← Übersicht Big Five</a></nav></main>';
  document.addEventListener("change",function(e){var t=e.target;if(t&&t.dataset&&t.dataset.co!=null){saved[+t.dataset.co]=t.checked;try{localStorage.setItem("lb3-co-bigfive-duell",JSON.stringify(saved))}catch(x){}}});
 }
 frame();start();
})();
