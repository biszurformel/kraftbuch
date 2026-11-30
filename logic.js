/* Kraftbuch – Rechenlogik. Wird von der App UND vom Service Worker (Mitteilungen) genutzt.
   Erwartet eine globale Variable S (der gespeicherte Zustand). */
"use strict";
var VAPID_PUBLIC = 'BOnPO6jd9EAf-9zkb7a7vbsEslNPPVOk7gz8ULdhwgaLcM4B1QbOAXvdiRPqtRdOJMnF7Lor_MqUMDjJDlHEHTE';

/* ---------- Stammdaten aus Plan v3 ---------- */
var MUSKELN = ['Brust','Rücken','Schultern','Bizeps','Trizeps','Quadrizeps','Beinbeuger','Gesäß','Waden'];
var KLEIN = ['Bizeps','Trizeps','Schultern','Waden'];          // erholen sich schneller
var ZIEL = {Brust:16,'Rücken':17,Schultern:9,Bizeps:15,Trizeps:15,Quadrizeps:9,Beinbeuger:7,'Gesäß':3,Waden:6};
/* Wochen-Bandbreite in harten Sätzen: untere Grenze = Minimum für Fortschritt, obere = mehr bringt kaum noch etwas */
var BAND_START = {Brust:[12,18],'Rücken':[14,20],Schultern:[8,14],Bizeps:[12,18],Trizeps:[12,18],Quadrizeps:[8,12],Beinbeuger:[6,10],'Gesäß':[3,8],Waden:[6,10]};
var GRUPPEN = {Arme:['Bizeps','Trizeps'],Brust:['Brust'],'Rücken':['Rücken'],Schultern:['Schultern'],Beine:['Quadrizeps','Beinbeuger','Gesäß','Waden'],Bizeps:['Bizeps'],Trizeps:['Trizeps'],Waden:['Waden']};

var UEBUNGEN_START = [
 {id:'dips',name:'Weighted Dips',m:'Brust',bwf:0.95,hands:1,ort:'Dipbarren',sets:4,rmin:6,rmax:8,kgLabel:'+kg'},
 {id:'row',name:'Einarmiges KH-Rudern',m:'Rücken',bwf:0,hands:1,side:true,ort:'Dipbarren',sets:3,rmin:10,rmax:12},
 {id:'pullup',name:'Weighted Pull-ups',m:'Rücken',bwf:1,hands:1,ort:'Tür',sets:4,rmin:6,rmax:8,kgLabel:'+kg'},
 {id:'ringpu',name:'Ring-Liegestütze, Füße erhöht',m:'Brust',bwf:0.7,hands:1,ort:'Tür',sets:3,rmin:10,rmax:12,kgLabel:'+kg'},
 {id:'bss',name:'KH-Bulgarian Split Squats',m:'Quadrizeps',bwf:0,hands:2,side:true,ort:'Drinnen',sets:3,rmin:8,rmax:10},
 {id:'legcurl',name:'Leg Curls / Nordics',m:'Beinbeuger',bwf:0,hands:0,ort:'Drinnen',sets:3,rmin:8,rmax:12,noKg:true},
 {id:'lateral',name:'KH-Seitheben',m:'Schultern',bwf:0,hands:2,ort:'Drinnen',sets:3,rmin:12,rmax:15},
 {id:'calf',name:'Einbeiniges Wadenheben',m:'Waden',bwf:1,hands:1,side:true,ort:'Drinnen',sets:3,rmin:12,rmax:15},
 {id:'curls',name:'KH-Curls',m:'Bizeps',bwf:0,hands:2,ort:'Drinnen',sets:3,rmin:10,rmax:12},
 {id:'ohtri',name:'Overhead KH-Trizepsdrücken',m:'Trizeps',bwf:0,hands:1,ort:'Drinnen',sets:3,rmin:10,rmax:12},
 {id:'chin',name:'Weighted Chin-ups',m:'Rücken',bwf:1,hands:1,ort:'Tür',sets:4,rmin:8,rmax:8,kgLabel:'+kg'},
 {id:'flat',name:'KH-Flachbankdrücken',m:'Brust',bwf:0,hands:2,ort:'Bank',sets:3,rmin:8,rmax:10},
 {id:'rdl',name:'Rumänisches Kreuzheben (KH)',m:'Beinbeuger',bwf:0,hands:2,ort:'Drinnen',sets:4,rmin:8,rmax:10},
 {id:'lunge',name:'Ausfallschritte rückwärts (KH)',m:'Quadrizeps',bwf:0,hands:2,side:true,ort:'Drinnen',sets:3,rmin:10,rmax:10},
 {id:'inclcurl',name:'KH-Schrägbank-Curls',m:'Bizeps',bwf:0,hands:2,ort:'Bank',sets:3,rmin:10,rmax:12},
 {id:'french',name:'French Press (KH, liegend)',m:'Trizeps',bwf:0,hands:2,ort:'Bank',sets:3,rmin:10,rmax:12},
 {id:'rear',name:'Vorgebeugtes Seitheben',m:'Schultern',bwf:0,hands:2,ort:'Drinnen',sets:3,rmin:12,rmax:15},
 {id:'emompull',name:'Klimmzüge (EMOM)',m:'Rücken',bwf:1,hands:1,ort:'Tür',sets:6,rmin:6,rmax:8,prog:'reps',kgLabel:'+kg'},
 {id:'emompush',name:'Liegestütze mit Weste (EMOM)',m:'Brust',bwf:0.65,hands:1,ort:'Tür',sets:6,rmin:10,rmax:15,kgLabel:'Weste'},
 {id:'ohp',name:'KH-Schulterdrücken (sitzend)',m:'Schultern',bwf:0,hands:2,ort:'Bank',sets:3,rmin:8,rmax:10},
 {id:'goblet',name:'Goblet Squats, Fersen erhöht',m:'Quadrizeps',bwf:0,hands:1,ort:'Drinnen',sets:3,rmin:10,rmax:12},
 {id:'hip',name:'KH-Hip-Thrust',m:'Gesäß',bwf:0,hands:1,ort:'Bank',sets:3,rmin:10,rmax:15},
 {id:'hammer',name:'Incline KH-Hammer-Curls',m:'Bizeps',bwf:0,hands:2,ort:'Bank',sets:3,rmin:12,rmax:15},
 {id:'kick',name:'KH-Trizeps-Kickbacks',m:'Trizeps',bwf:0,hands:2,ort:'Drinnen',sets:3,rmin:12,rmax:15},
 {id:'diamond',name:'Diamond-Liegestütze',m:'Trizeps',bwf:0.65,hands:1,ort:'Drinnen',sets:3,rmin:15,rmax:20,kgLabel:'Weste'},
 {id:'gtg',name:'Grease the Groove (Klimmzüge)',m:'Rücken',bwf:1,hands:1,ort:'Tür',sets:6,rmin:6,rmax:6,hard:false,prog:'reps',kgLabel:'+kg'},
];
var TPL_START = {
 A:{name:'Ganzkörper A',sub:'schwer · Druck',items:[['1a','dips'],['1b','row'],['2a','pullup'],['2b','ringpu'],['3','bss'],['4','legcurl'],['5a','lateral'],['5b','calf'],['6a','curls'],['6b','ohtri']]},
 B:{name:'Ganzkörper B',sub:'schwer · Zug',items:[['1a','chin'],['1b','flat'],['2','rdl'],['3','lunge'],['4a','inclcurl'],['4b','french'],['5','rear']]},
 C:{name:'Ganzkörper C',sub:'EMOM · Volumen',items:[['1','emompull'],['1','emompush'],['2a','ohp'],['2b','calf'],['3','goblet'],['4','hip'],['5a','hammer'],['5b','kick']]},
 ArmDi:{name:'Arme Di',sub:'Pump 3+3',items:[['1a','curls',{rmin:15,rmax:20}],['1b','ohtri',{rmin:15,rmax:20}]]},
 ArmSa:{name:'Arme Sa',sub:'Pump 3+3',items:[['1a','hammer',{rmin:15,rmax:20}],['1b','diamond']]},
 GtG:{name:'Grease the Groove',sub:'nie bis Versagen',items:[['','gtg']]},
 Frei:{name:'Freies Training',sub:'Übungen selbst wählen',items:[]},
};
var PLAN_TAG_START = {1:['A'],2:['ArmDi','GtG'],3:['B'],4:['GtG'],5:['C'],6:['ArmSa','GtG'],0:[]};
/* Aktiver Plan: kommt aus dem gespeicherten Zustand (S.plan), Plan v3 ist nur der Startwert */
var TPL = TPL_START, PLAN_TAG = PLAN_TAG_START;
var WOCHE = [1,2,3,4,5,6,0];   // Mo … So
/* Satz-Kennungen neu vergeben: 1, 2a/2b (Supersatz = {ss:true} an der zweiten Übung) */
function planLabels(items){
  var g=0, grp=items.map(function(it,i){ if(!(i>0&&it[2]&&it[2].ss)) g++; return g; });
  items.forEach(function(it,i){ var n=grp.filter(function(x){return x===grp[i];}).length, pos=grp.slice(0,i).filter(function(x){return x===grp[i];}).length;
    it[0]=n>1?grp[i]+'abcdefgh'[pos]:String(grp[i]); });
  return items;
}
var KLIMMZUG_ZIELE = [{v:19,t:'3 Mon.: 18–19'},{v:22,t:'6 Mon.: 20–22'},{v:25,t:'12 Mon.: 25'},{v:30,t:'18–24 Mon.: 30'}];

/* ---------- Zustand ---------- */
var KEY='kraftbuch_v1';
function neuerZustand(){ return {v:1,settings:{bw:80,bwSet:false,planStart:'2026-11-09'},exercises:UEBUNGEN_START.map(function(e){return Object.assign({},e);}),workouts:[],cardio:[],tests:[],active:null,body:[]}; }
function ergaenze(s){
  UEBUNGEN_START.forEach(function(e){ if(!s.exercises.find(function(x){return x.id===e.id;})) s.exercises.push(Object.assign({},e)); });
  s.settings=s.settings||{}; if(!s.settings.band) s.settings.band=JSON.parse(JSON.stringify(BAND_START));
  MUSKELN.forEach(function(m){ if(!s.settings.band[m]) s.settings.band[m]=BAND_START[m].slice(); });
  if(!s.settings.focus) s.settings.focus=['Arme'];
  if(!s.body) s.body=[];
  if(!s.plan) s.plan={tpl:JSON.parse(JSON.stringify(TPL_START)),tage:JSON.parse(JSON.stringify(PLAN_TAG_START))};
  if(!s.plan.tpl.Frei) s.plan.tpl.Frei={name:'Freies Training',sub:'Übungen selbst wählen',items:[]};
  for(var d=0;d<7;d++) s.plan.tage[d]=(s.plan.tage[d]||[]).filter(function(k){return s.plan.tpl[k];});
  TPL=s.plan.tpl; PLAN_TAG=s.plan.tage;
  return s;
}

/* ---------- IndexedDB-Spiegel (für Mitteilungen im Hintergrund) ---------- */
function idb(){ return new Promise(function(res,rej){ var r=indexedDB.open('kraftbuch',1); r.onupgradeneeded=function(){ r.result.createObjectStore('kv'); }; r.onsuccess=function(){res(r.result);}; r.onerror=function(){rej(r.error);}; }); }
function idbSet(val){ return idb().then(function(db){ return new Promise(function(res){ var t=db.transaction('kv','readwrite'); t.objectStore('kv').put(val,'state'); t.oncomplete=res; t.onerror=res; }); }).catch(function(){}); }
function idbGet(){ return idb().then(function(db){ return new Promise(function(res){ var q=db.transaction('kv').objectStore('kv').get('state'); q.onsuccess=function(){res(q.result||null);}; q.onerror=function(){res(null);}; }); }).catch(function(){return null;}); }

/* ---------- Hilfen ---------- */
function EX(id){ return S.exercises.find(function(e){return e.id===id;}); }
function uid(){ return Date.now().toString(36)+Math.random().toString(36).slice(2,6); }
function r1(x){ return Math.round(x*10)/10; }
function fmt(x,d){ d=d||0; return (x==null||isNaN(x))?'–':x.toLocaleString('de-DE',{minimumFractionDigits:d,maximumFractionDigits:d}); }
function pad(n){ return String(n).padStart(2,'0'); }
function ds(d){ return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); }
function pd(s){ var a=s.slice(0,10).split('-').map(Number); return new Date(a[0],a[1]-1,a[2]); }
function today(){ return ds(new Date()); }
function monday(s){ var d=pd(s); d.setDate(d.getDate()-((d.getDay()+6)%7)); return ds(d); }
function addDays(s,n){ var d=pd(s); d.setDate(d.getDate()+n); return ds(d); }
function kw(s){ var d=pd(s); d.setDate(d.getDate()+3-((d.getDay()+6)%7)); var w1=new Date(d.getFullYear(),0,4); return 1+Math.round(((d-w1)/864e5-3+((w1.getDay()+6)%7))/7); }
function dShort(s){ var d=pd(s); return pad(d.getDate())+'.'+pad(d.getMonth()+1)+'.'; }
var WT=['So','Mo','Di','Mi','Do','Fr','Sa'];
var WTL=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];

/* ---------- Volumen ---------- */
function bwAt(date){ var b=(S.body||[]).filter(function(x){return x.date<=date;}).sort(function(a,b){return a.date<b.date?1:-1;})[0]; return b?b.kg:S.settings.bw; }
function effLoad(ex,w,bw){ return (ex.bwf||0)*bw + (+w||0)*(ex.hands||0); }
function setVol(ex,s,bw){ return effLoad(ex,s.w,bw)*(+s.r||0)*(ex.side?2:1); }
function e1rm(load,reps){ if(!reps) return 0; return reps===1?load:load*(1+reps/30); }
function brzycki(load,reps){ return reps>=37?0:load*36/(37-reps); }

function weekStats(mon){
  var end=addDays(mon,7), ws=S.workouts.filter(function(w){return w.date>=mon&&w.date<end;});
  var sets={}; MUSKELN.forEach(function(m){sets[m]=0;});
  var vol=0,hard=0,reps=0;
  ws.forEach(function(w){ var bw=bwAt(w.date); w.entries.forEach(function(en){ var ex=EX(en.ex); if(!ex) return;
    en.sets.forEach(function(s){ if(!(+s.r)) return; vol+=setVol(ex,s,bw); reps+=(+s.r); if(ex.hard!==false){ hard++; sets[ex.m]=(sets[ex.m]||0)+1; } }); }); });
  var cs=S.cardio.filter(function(c){return c.date>=mon&&c.date<end;});
  return {mon:mon,ws:ws,sets:sets,vol:vol,hard:hard,reps:reps,cs:cs,
    cmin:cs.reduce(function(a,c){return a+(+c.min||0);},0), ckm:cs.reduce(function(a,c){return a+(+c.km||0);},0)};
}
function setsOn(m,date){ var n=0; S.workouts.forEach(function(w){ if(w.date!==date) return; w.entries.forEach(function(en){ var ex=EX(en.ex); if(ex&&ex.m===m&&ex.hard!==false) n+=en.sets.filter(function(s){return +s.r>0;}).length; }); }); return n; }
function rx(item){ var ex=EX(item[1]), o=item[2]||{}; return {sets:o.sets||ex.sets,rmin:o.rmin||ex.rmin,rmax:o.rmax||ex.rmax}; }
function tplSets(k,m){ return TPL[k].items.reduce(function(a,it){ var ex=EX(it[1]); return a+(ex&&ex.m===m&&ex.hard!==false?rx(it).sets:0); },0); }

/* Volumen-Korridor: Schnitt der letzten 3 Wochen mit Training, +0 bis +10 % */
function tonnageBand(mon){
  var prev=[]; for(var i=1;i<=8&&prev.length<3;i++){ var w=weekStats(addDays(mon,-7*i)); if(w.vol>0) prev.push(w.vol); }
  if(!prev.length) return null;
  var avg=prev.reduce(function(a,b){return a+b;},0)/prev.length;
  return {lo:avg, hi:avg*1.1, basis:prev.length};
}

/* ---------- Fokus: Soll der Muskel heute trainiert werden? ---------- */
function muskelHeute(m,t){
  var band=S.settings.band[m], lo=band[0], hi=band[1];
  var mon=monday(t), done=0; for(var dd=mon; dd<=t; dd=addDays(dd,1)) done+=setsOn(m,dd);
  var heute=setsOn(m,t), gestern=setsOn(m,addDays(t,-1));
  var grenze=KLEIN.indexOf(m)>=0?6:4, erholt=gestern<grenze;
  var wd=pd(t).getDay();
  var heuteGeloggt=S.workouts.filter(function(w){return w.date===t;}).map(function(w){return w.tpl;});
  var planHeuteTpl=(PLAN_TAG[wd]||[]).filter(function(k){return heuteGeloggt.indexOf(k)<0&&tplSets(k,m)>0;});
  var planHeute=planHeuteTpl.reduce(function(a,k){return a+tplSets(k,m);},0);
  var planSpaeter=0, naechster=null, sonntag=addDays(mon,6);
  for(var d=addDays(t,1); d<=sonntag; d=addDays(d,1)){ (PLAN_TAG[pd(d).getDay()]||[]).forEach(function(k){ var n=tplSets(k,m); if(n){ planSpaeter+=n; if(!naechster) naechster={tag:WT[pd(d).getDay()],tpl:TPL[k].name,n:n}; } }); }
  var prognose=done+planHeute+planSpaeter;
  var cap=KLEIN.indexOf(m)>=0?8:6;
  var r={m:m,lo:lo,hi:hi,done:done,heute:heute,gestern:gestern,planHeute:planHeute,planSpaeter:planSpaeter,prognose:prognose,naechster:naechster,extra:null};
  if(done>=hi){ r.status='erledigt'; r.text='Obergrenze '+hi+' erreicht – diese Woche reicht es.'; }
  else if(heute>0&&!planHeute){ r.status='erledigt'; r.text='Heute schon '+heute+' Sätze gemacht.'+(prognose<lo?' Für die Untergrenze fehlen noch '+(lo-prognose)+' – an einem anderen Tag.':''); }
  else if(!erholt){ r.status='pause'; r.text='Gestern '+gestern+' Sätze – heute erholen.'+(prognose<lo?' Danach fehlen noch '+(lo-prognose)+'.':''); }
  else if(planHeute){ var ex1=Math.max(0,lo-prognose); r.status='los'; r.text='Laut Plan heute '+planHeute+' Sätze ('+planHeuteTpl.map(function(k){return TPL[k].name;}).join(', ')+').'+(ex1?' Dazu '+Math.min(ex1,cap)+' Extra-Sätze.':''); if(ex1) r.extra=[Math.min(ex1,cap),Math.min(ex1+2,hi-prognose,cap)]; }
  else if(done>=lo){ r.status='abgedeckt'; r.text='Untergrenze erreicht – heute nichts nötig (bis zu '+(hi-done)+' weitere wären noch sinnvoll).'; }
  else if(prognose>=lo){ r.status='abgedeckt'; r.text='Der restliche Wochenplan bringt dich auf '+prognose+' Sätze'+(naechster?' (nächste Einheit '+naechster.tag+')':'')+'.'; }
  else { var def=lo-prognose, a=Math.min(def,cap), b=Math.max(a,Math.min(def+2,hi-prognose,cap)); r.status='los'; r.extra=[a,b]; r.text='Ja – heute '+(a===b?a:a+'–'+b)+' Extra-Sätze, sonst bleibst du unter '+lo+'.'; }
  return r;
}
function fokusHeute(gruppe,t){
  var ms=GRUPPEN[gruppe]||[gruppe], list=ms.map(function(m){return muskelHeute(m,t);});
  var st=list.some(function(x){return x.status==='los';})?'los':list.some(function(x){return x.status==='pause';})?'pause':list.every(function(x){return x.status==='erledigt';})?'erledigt':'abgedeckt';
  return {gruppe:gruppe,status:st,list:list};
}
var STATUS_TXT={los:'Heute trainieren',pause:'Heute Pause',abgedeckt:'Nicht nötig',erledigt:'Erledigt'};

/* Text für die tägliche Mitteilung */
function mitteilungHeute(t){
  t=t||today();
  var fs=(S.settings.focus||[]).map(function(g){return fokusHeute(g,t);});
  var plan=(PLAN_TAG[pd(t).getDay()]||[]).map(function(k){return TPL[k].name;});
  if(!fs.length) return {title:'Heute: '+(plan.join(' + ')||'Ruhetag'),body:'Kein Fokus gewählt.'};
  var f=fs[0];
  var title='Fokus '+fs.map(function(x){return x.gruppe;}).join(', ')+': '+STATUS_TXT[f.status];
  var body=fs.map(function(x){ return x.list.map(function(r){ return r.m+' '+r.done+'/'+r.lo+'–'+r.hi+': '+r.text; }).join('\n'); }).join('\n');
  if(plan.length) body+='\nPlan heute: '+plan.join(' + ');
  return {title:title,body:body};
}

/* ---------- Muskelzuordnung (Katalog) und Belastung für die Körperkarte ---------- */
var PLAN_KATALOG = {dips:'dip_w',row:'k_row1',pullup:'pull_w',ringpu:'pu_ring',bss:'k_bss',legcurl:'legcurl_floor',lateral:'k_lateral',calf:'k_calf_sl',curls:'k_curl',ohtri:'k_oh_tri',chin:'chin_w',flat:'k_bench',rdl:'k_rdl',lunge:'k_lunge_r',inclcurl:'k_curl_incl',french:'k_french',rear:'k_rear',emompull:'pull',emompush:'pu',ohp:'k_ohp_sit',goblet:'k_goblet_heel',hip:'k_hipthrust',hammer:'k_hammer_incl',kick:'k_kick',diamond:'pu_diamond',gtg:'pull'};
function katalogEintrag(ex){ var k=ex.k||PLAN_KATALOG[ex.id]||ex.id; return (typeof KATALOG!=='undefined')?KATALOG.find(function(e){return e.id===k;}):null; }
function muskeln(ex){ if(ex.prim) return {prim:ex.prim,sek:ex.sek||[]}; var k=katalogEintrag(ex); return k?{prim:k.prim,sek:k.sek}:{prim:[ex.m],sek:[]}; }
function meineZuKatalog(kid){ return S.exercises.find(function(e){ return (e.k||PLAN_KATALOG[e.id]||e.id)===kid; }); }
/* Übung aus dem Katalog in "Meine Übungen" übernehmen */
function ausKatalog(kid){
  var vorh=meineZuKatalog(kid); if(vorh) return vorh;
  var k=KATALOG.find(function(e){return e.id===kid;});
  var nid=k.id; while(S.exercises.some(function(e){return e.id===nid;})) nid+='_';
  var ex={id:nid,k:k.id,name:k.name,m:k.prim[0],prim:k.prim.slice(),sek:k.sek.slice(),bwf:k.bwf,hands:k.noKg?0:k.hands,side:k.side,ort:k.cat==='C'?'Calisthenics':'Kurzhantel',sets:3,rmin:k.rmin,rmax:k.rmax,kgLabel:k.kgLabel,noKg:k.noKg,hold:k.hold,eigen:true};
  S.exercises.push(ex); return ex;
}
/* Sätze je Muskel als Haupt- (p) und Hilfsmuskel (s) */
function belastung(workouts){
  var b={}; workouts.forEach(function(w){ w.entries.forEach(function(en){ var ex=EX(en.ex); if(!ex||ex.hard===false) return;
    var n=en.sets.filter(function(s){return +s.r>0||s.done;}).length; if(!n) return; var mm=muskeln(ex);
    mm.prim.forEach(function(m){ b[m]=b[m]||{p:0,s:0}; b[m].p+=n; }); mm.sek.forEach(function(m){ b[m]=b[m]||{p:0,s:0}; b[m].s+=n; }); }); });
  return b;
}
function bezugsSaetze(m){ return (S.settings.band&&S.settings.band[m])?S.settings.band[m][1]:10; }
