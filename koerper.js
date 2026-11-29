/* Kraftbuch – Körperkarte (vorne + hinten), eigene Zeichnung.
   koerperSVG(farben, titel) – farben: {Muskelname: '#hex'} ; nicht genannte Muskeln bleiben grau. */
"use strict";
var KARTE_MUSKELN = ['Brust','Rücken','Schultern','Bizeps','Trizeps','Quadrizeps','Beinbeuger','Gesäß','Waden','Unterarme','Bauch','Trapez','Unterer Rücken','Adduktoren'];
var ROT = ['#fecaca','#fca5a5','#f87171','#dc2626','#991b1b'];      // Hauptmuskel: hell -> dunkel
var ORANGE = ['#fed7aa','#fdba74','#fb923c','#ea580c','#9a3412'];   // Hilfsmuskel
var GRAU = '#cfcfd4', SILH = '#5b5b63';

/* Formen der linken Körperhälfte (Figur 160 breit, Mitte x=80); die rechte wird gespiegelt */
var VORNE = [
 ['Trapez','path','M71,52 L58,63 L73,61 Z'],
 ['Schultern','ellipse',[50,72,12,13,-15]],
 ['Brust','path','M79,62 C67,59 57,66 58,79 C60,92 71,96 79,93 Z'],
 ['Bizeps','ellipse',[43,101,8,18,12]],
 ['Unterarme','ellipse',[36,140,7,20,14]],
 ['Bauch','path','M71,98 L79,98 L79,150 L72,150 C70,135 70,112 71,98 Z'],
 ['Bauch','path','M68,98 C61,110 60,130 65,148 L69,148 C68,130 68,112 68,98 Z'],
 ['Quadrizeps','ellipse',[67,201,12,38,-3]],
 ['Adduktoren','path','M79,168 C74,172 73,190 76,214 L79,214 Z'],
 ['Waden','ellipse',[65,281,8,26,2]],
];
var HINTEN = [
 ['Trapez','path','M80,46 L60,63 L66,70 L80,104 Z'],
 ['Schultern','ellipse',[50,72,12,13,-15]],
 ['Trizeps','ellipse',[43,101,8,18,12]],
 ['Unterarme','ellipse',[36,140,7,20,14]],
 ['Rücken','path','M77,104 L65,72 C58,80 58,98 62,112 C66,124 72,132 78,134 Z'],
 ['Unterer Rücken','path','M72,130 L79,134 L79,156 L71,154 Z'],
 ['Gesäß','ellipse',[69,172,12,15,0]],
 ['Beinbeuger','ellipse',[68,216,11,30,-2]],
 ['Waden','ellipse',[66,274,10,25,2]],
];
var NEUTRAL = [ // Kopf, Hände, Knie, Füße
 ['ellipse',[80,24,15,18,0]],['rect',[74,40,12,14,4]],['ellipse',[31,170,6,9,14]],['ellipse',[66,245,8,7,0]],['ellipse',[63,316,8,5,0]]];

function _form(f,fill,extra){
  if(f[0]==='path') return '<path d="'+f[1]+'" fill="'+fill+'"'+(extra||'')+'/>';
  var e=f[1]; return '<ellipse cx="'+e[0]+'" cy="'+e[1]+'" rx="'+e[2]+'" ry="'+e[3]+'" transform="rotate('+e[4]+' '+e[0]+' '+e[1]+')" fill="'+fill+'"'+(extra||'')+'/>';
}
function _neutral(n){ var a=n[1]; return n[0]==='rect'?'<rect x="'+a[0]+'" y="'+a[1]+'" width="'+a[2]+'" height="'+a[3]+'" rx="'+a[4]+'" fill="'+SILH+'"/>':_form(['ellipse',a],SILH); }
function _silhouette(){ // Grundkörper als Schatten hinter den Muskeln
  return '<g fill="none" stroke="'+SILH+'" stroke-linecap="round" stroke-linejoin="round">'+
   '<path d="M50,70 L42,108 L33,162" stroke-width="20"/><path d="M68,168 L67,240 L64,310" stroke-width="27"/></g>'+
   '<path d="M56,60 C66,52 94,52 104,60 L106,110 C104,140 102,160 104,178 L56,178 C58,160 56,140 54,110 Z" fill="'+SILH+'"/>';
}
function _figur(formen,farben,dx,titel){
  var halb=function(){ return formen.map(function(f){ var m=f[0]; return _form([f[1],f[2]],farben[m]||GRAU,' data-tip="'+m+(farben[m+'_tip']?'|'+farben[m+'_tip']:'')+'" stroke="#00000055" stroke-width=".8"'); }).join(''); };
  var neutral=NEUTRAL.map(_neutral).join('');
  return '<g transform="translate('+dx+',0)">'+_silhouette()+'<g transform="translate(160,0) scale(-1,1)">'+_silhouette()+'</g>'+
    neutral+'<g transform="translate(160,0) scale(-1,1)">'+NEUTRAL.slice(2).map(_neutral).join('')+'</g>'+
    halb()+'<g transform="translate(160,0) scale(-1,1)">'+halb()+'</g>'+
    '<text x="80" y="338" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="1.5" style="fill:var(--tx3)">'+titel+'</text></g>';
}
function koerperSVG(farben){
  return '<svg class="koerper" viewBox="0 0 330 345" role="img" aria-label="Körperkarte vorne und hinten">'+
    _figur(VORNE,farben,0,'VORNE')+_figur(HINTEN,farben,170,'HINTEN')+'</svg>';
}
/* Farbe aus Belastung: p = Sätze als Hauptmuskel, s = als Hilfsmuskel, ref = Sätze für "voll" */
function belastungsFarbe(p,s,ref){
  var last=p+0.5*s; if(last<=0) return null;
  var x=last/ref, i=x<.2?0:x<.45?1:x<.75?2:x<1.05?3:4;
  return (p>0?ROT:ORANGE)[i];
}
