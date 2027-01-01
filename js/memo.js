/* PM-0001 — logic: theme, i18n, vim keys, command bar, views. No trackers. */
"use strict";
(function(){
var $=function(s){return document.querySelector(s)},
 $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))},
 root=document.documentElement,
 LS={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},
     set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}},
 T=function(k,l){var d=I18N[l||S.lang];if(!d||!(k in d)){console.warn("i18n missing key:",l||S.lang,k);return "{"+k+"}"}return d[k]},
 F=function(s,o){return String(s).replace(/\{(\w+)\}/g,function(_,k){return k in o?o[k]:"{"+k+"}"})},
 S={lang:"en",view:"rendered",keys:true,q:"",lastG:0,composing:false},
 JUMP=["memo-head","section-1","section-1.1","section-1.2","section-1.3","section-2","section-3","section-4"];
function auditI18n(){var n=0,en=I18N.en,id=I18N.id;
 for(var k in en)if(!(k in id)){console.warn("i18n: key missing in id:",k);n++}
 for(var k2 in id)if(!(k2 in en)){console.warn("i18n: key missing in en:",k2);n++}
 return n}
function applyI18n(l){
 S.lang=l;
 $$("[data-i18n]").forEach(function(el){
  var v=T(el.getAttribute("data-i18n"),l);
  if(Array.isArray(v)){el.textContent="";v.forEach(function(x){var li=document.createElement("li");li.textContent=x;el.appendChild(li)})}
  else el.textContent=v;});
 $$("[data-i18n-list]").forEach(function(el){
  var v=T(el.getAttribute("data-i18n-list"),l),ul=el.querySelector("ul")||el;
  if(!Array.isArray(v))return;ul.textContent="";
  v.forEach(function(x){var li=document.createElement("li");li.textContent=x;ul.appendChild(li)});});
 $$("[data-i18n-attr]").forEach(function(el){
  el.getAttribute("data-i18n-attr").split(";").forEach(function(pair){
   var p=pair.split(":"),v=T(p[1].trim(),l);
   if(Array.isArray(v))v=v.join(", ");
   el.setAttribute(p[0].trim(),v);});});
 root.setAttribute("lang",l==="id"?"id":"en");
 root.setAttribute("data-lang",l);
 document.title=T("meta.title",l);
 var md=$('meta[name="description"]');if(md)md.setAttribute("content",T("meta.desc",l));
 $$("[data-view]").forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-view")===S.view))});
 $$("[data-lang]").forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-lang")===l))});
 var kb=$("#btnkeys");if(kb){kb.textContent=T(S.keys?"keys.on":"keys.off");kb.setAttribute("aria-pressed",String(S.keys))}
 if(S.view!=="rendered")setView(S.view,true);
 footer();
}
function setLang(l,manual){
 if(l!==S.lang){applyI18n(l);
  if(manual){LS.set("pm-lang",l);syncQuery({lang:l});say(F(T("msg.lang"),{v:l==="en"?"English":"Indonesia"}))}}}
function syncQuery(patch){
 try{var u=new URL(location.href);
  for(var k in patch)u.searchParams.set(k,patch[k]);
  history.replaceState(null,"",u.href)}catch(e){}}
function setTheme(t,manual,silent){
 root.setAttribute("data-theme",t);
 $$("[data-bg]").forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-bg")===t))});
 if(manual){LS.set("pm-theme",t);if(!silent)say(F(T("msg.theme"),{v:t}))}
 footer();}
function toggleTheme(){setTheme(root.getAttribute("data-theme")==="dark"?"light":"dark",true)}
function footer(){
 var f=$("#footline");
 if(f)f.textContent="build="+BUILD.version+" commit="+BUILD.commit+" "+BUILD.stamp+
  " | theme="+root.getAttribute("data-theme")+" locale="+(S.lang==="en"?"en_US":"id_ID")+
  " | "+T("footer.claim");}
function say(m){var s=$("#status");if(s)s.textContent=m}
function wrap(s,n){
 return String(s).split("\n").map(function(par){
  if(par.length<=n)return par;
  var m=par.match(/^\s*/),ind=m?m[0]:"",out=[],line=ind;
  par.slice(ind.length).split(" ").forEach(function(w){
   while(w.length>n){if(line!==ind)out.push(line);out.push(w.slice(0,n));w=w.slice(n);line=ind}
   if(line===ind){line+=w}
   else if((line+" "+w).length<=n){line+=" "+w}
   else{out.push(line);line=ind+w}});
  out.push(line);
  return out.join("\n")}).join("\n")}
function hdr(l){return [T("head.memo")+" "+BUILD.memo,T("head.doc"),"Category: "+T("head.category.value"),
 "Status: "+T("head.status.value"),T("head.date")+": "+BUILD.date,""].join("\n")}
function projBlock(p,i,l){
 var nl="\n",sp="  ",n=i+1,d=[];
 d.push("1."+n+" "+p.title+" ("+p.category+")");
 d.push(sp+T("adr.status")+": "+T("proj."+n+".status",l));
 d.push(sp+T("adr.problem")+": "+T("proj."+n+".problem",l));
 d.push(sp+T("adr.constraints")+": "+T("proj."+n+".constraints",l));
 d.push(sp+T("adr.bottleneck")+": "+T("proj."+n+".bottleneck",l));
 d.push(sp+T("adr.decision")+": "+T("proj."+n+".decision",l));
 d.push(sp+T("adr.tradeoffs")+": "+T("proj."+n+".tradeoffs",l));
 d.push(sp+T("adr.features")+":");
 T("proj."+n+".features",l).forEach(function(f){d.push(sp+"- "+f)});
 d.push(sp+T("adr.repository")+": "+p.repo);
 d.push("");
 p.diagram.forEach(function(x){d.push(x)});
 d.push(T("proj."+n+".fig",l));
 return d.join(nl)}
function docText(l){var d=[],nl="\n";
 d.push(hdr(l));
 d.push(T("abstract.h").toUpperCase()+nl+wrap(T("abstract.p",l),72));
 d.push(T("toc.h")+":");
 [1,2,3,4].forEach(function(i){d.push(T("toc."+i))});
 d.push(T("s1.h"));
 PROJECTS.forEach(function(p,i){d.push(projBlock(p,i,l))});
 d.push(T("s2.h")+nl+T("s2.note",l));
 STACK.forEach(function(g){d.push(T(g.key,l)+": "+g.items.join(", "))});
 d.push(T("s3.h"));
 d.push(T("s3.1h"));
 ERRATA.forEach(function(e){d.push(e.id+" "+T(e.key,l))});
 d.push(T("err.limits",l));
 d.push(T("s3.2h"));
 CHANGELOG.forEach(function(c){d.push(c.id+" "+T(c.key,l))});
 d.push(T("s3.3h"));
 PRINCIPLES.forEach(function(p){d.push(p.id+" "+T(p.key,l))});
 d.push(T("s3.4h"));
 CREDENTIALS.forEach(function(c){d.push(c.title+" — "+c.issuer+", "+c.year+" — "+c.url)});
 d.push(T("s4.h")+nl+T("s4.p",l));
 CONTACTS.forEach(function(c){d.push(T(c.key,l)+": "+c.href)});
 d.push("build="+BUILD.version+" commit="+BUILD.commit+" "+BUILD.stamp+" | "+T("footer.claim",l));
 return wrap(d.join(nl+nl),72)}
function docMd(l){var d=[],nl="\n";
 d.push("# "+T("head.doc"));d.push("");
 d.push("*"+T("head.memo")+" "+BUILD.memo+" — Category: "+T("head.category.value")+", Status: "+T("head.status.value")+"*");
 d.push("");d.push("## "+T("abstract.h"));d.push(T("abstract.p",l));d.push("");
 d.push("## "+T("toc.h"));d.push("");
 [1,2,3,4].forEach(function(i){d.push("- "+T("toc."+i))});
 d.push("");d.push("## "+T("s1.h"));d.push("");d.push(T("s1.note",l));d.push("");
 PROJECTS.forEach(function(p,i){var n=i+1;d.push("### 1."+n+" "+p.title);d.push("");
  d.push("`"+p.category+"`");d.push("");
  d.push("- **"+T("adr.status")+"**: "+T("proj."+n+".status",l));
  d.push("- **"+T("adr.problem")+"**: "+T("proj."+n+".problem",l));
  d.push("- **"+T("adr.constraints")+"**: "+T("proj."+n+".constraints",l));
  d.push("- **"+T("adr.bottleneck")+"**: "+T("proj."+n+".bottleneck",l));
  d.push("- **"+T("adr.decision")+"**: "+T("proj."+n+".decision",l));
  d.push("- **"+T("adr.tradeoffs")+"**: "+T("proj."+n+".tradeoffs",l));
  d.push("- **"+T("adr.features")+"**:");T("proj."+n+".features",l).forEach(function(f){d.push("  - "+f)});
  d.push("- **"+T("adr.repository")+"**: "+p.repo);
  d.push("```");p.diagram.forEach(function(x){d.push(x)});d.push("```");d.push("");
  d.push("*"+T("proj."+n+".fig",l)+"*");d.push("")});
 d.push("## "+T("s2.h"));d.push("");d.push(T("s2.note",l));d.push("");
 STACK.forEach(function(g){d.push("- **"+T(g.key,l)+"**: "+g.items.join(", "))});
 d.push("");d.push("## "+T("s3.h"));d.push("");d.push("### "+T("s3.1h"));d.push("");
 ERRATA.forEach(function(e){d.push("- **"+e.id+"**: "+T(e.key,l))});
 d.push("- "+T("err.limits",l));d.push("");
 d.push("### "+T("s3.2h"));d.push("");
 CHANGELOG.forEach(function(c){d.push("- **"+c.id+"**: "+T(c.key,l))});
 d.push("");d.push("### "+T("s3.3h"));d.push("");
 PRINCIPLES.forEach(function(p){d.push("- "+T(p.key,l))});
 d.push("");d.push("### "+T("s3.4h"));d.push("");
 CREDENTIALS.forEach(function(c){d.push("- **"+c.title+"** — "+c.issuer+", "+c.year+" — <"+c.url+">")});
 d.push("");d.push("## "+T("s4.h"));d.push("");d.push(T("s4.p",l));d.push("");
 CONTACTS.forEach(function(c){d.push("- **"+T(c.key,l)+"**: "+c.href)});
 return d.join(nl)}
function docJson(l){
 return JSON.stringify({
  memo:BUILD.memo,build:{version:BUILD.version,commit:BUILD.commit,stamp:BUILD.stamp},
  document:{category:T("head.category.value"),status:T("head.status.value"),date:BUILD.date},
  identity:{name:IDENTITY.name,handle:IDENTITY.handle,role:IDENTITY.role,location:IDENTITY.location,
   repository:IDENTITY.repo,work_contact:IDENTITY.email,
   focus:IDENTITY.focus.map(function(k){return T(k,l)})},
  abstract:T("abstract.p",l),
  projects:PROJECTS.map(function(p,i){var n=i+1;return{number:"1."+n,title:p.title,category:p.category,
   tags:p.tags,repository:p.repo,status:T("proj."+n+".status",l),problem:T("proj."+n+".problem",l),
   constraints:T("proj."+n+".constraints",l),bottleneck:T("proj."+n+".bottleneck",l),
   decision:T("proj."+n+".decision",l),tradeoffs:T("proj."+n+".tradeoffs",l),
   features:T("proj."+n+".features",l),diagram:p.diagram.join("\n")}}),
  stack:STACK.map(function(g){return{group:T(g.key,l),items:g.items}}),
  errata:{known_issues:ERRATA.map(function(e){return{id:e.id,text:T(e.key,l),status:"Open"}}),
   limitations:T("err.limits",l),
   changelog:CHANGELOG.map(function(c){return{id:c.id,text:T(c.key,l)}}),
   principles:PRINCIPLES.map(function(p){return{id:p.id,text:T(p.key,l)}})},
  credentials:CREDENTIALS.map(function(c){return{title:c.title,issuer:c.issuer,year:c.year,verification_url:c.url}}),
  contacts:CONTACTS.map(function(c){return{label:T(c.key,l),value:c.value,href:c.href}})}
 ,null,2)}
function setView(v,keepMsg){
 S.view=v;
 var doc=$("#doc"),raw=$("#rawview"),pre=$("#rawpre");
 $$("[data-view]").forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-view")===v))});
 if(v==="rendered"){doc.style.display="";raw.style.display="none"}
 else{doc.style.display="none";raw.style.display="block";
  pre.textContent=v==="txt"?docText(S.lang):v==="md"?docMd(S.lang):docJson(S.lang)}
 if(!keepMsg)say(T("msg.nocmd"))}
function resetFilter(){$("#filter").value="";applyFilter("")}
function applyFilter(q){
 S.q=q.toLowerCase();
 var es=$$("[data-search]"),m=0;
 es.forEach(function(el){
  var hit=!q||el.getAttribute("data-search").toLowerCase().indexOf(S.q)>=0;
  el.classList.toggle("filterset",!hit);
  if(hit)m++});
 if(q)say(F(T("msg.filter"),{n:m,m:es.length}));
 else say("")}
function help(show){var h=$("#help");h.style.display=show?"block":"none";h.setAttribute("aria-hidden",String(!show))}
function runCmd(raw){
 var c=raw.replace(/^:/,"").trim(),l=S.lang;
 if(c==="help"){help(true)}
 else if(c==="set bg=dark"){setTheme("dark",true)}
 else if(c==="set bg=light"){setTheme("light",true)}
 else if(c==="set keys"){setKeys(true)}
 else if(c==="set nokeys"){setKeys(false)}
 else if(c==="lang en"){setLang("en",true)}
 else if(c==="lang id"){setLang("id",true)}
 else if(c==="q!"){help(false);resetFilter();closeCmd();say(T("msg.q"))}
 else if(c==="brew"){say(T("msg.brew"))}
 else if(c===""){say(T("msg.nocmd"))}
 else say(F(T("msg.e492"),{cmd:c}))}
function openCmd(){var i=$("#cmd");i.style.display="inline-block";i.focus()}
function closeCmd(){var i=$("#cmd");i.style.display="none";i.value=""}
function setKeys(on){
 S.keys=on;LS.set("pm-keys",on?"on":"off");
 var b=$("#btnkeys");
 b.textContent=T(on?"keys.on":"keys.off");
 b.setAttribute("aria-pressed",String(on));
 say(T(on?"msg.keys.on":"msg.keys.off"))}
function anchor(){
 var h=location.hash;
 if(!h){return}
 if(OLD_ANCHORS[h]){var now=OLD_ANCHORS[h];
  try{var u=new URL(location.href);u.hash=now;history.replaceState(null,"",u.href)}catch(e){}
  var el=document.getElementById(now.slice(1));
  if(el)el.scrollIntoView();
  say(F(T("msg.redirect"),{old:h,now:now}));return}
 var el2=document.getElementById(h.slice(1));
 if(!el2){say(F(T("msg.404"),{anchor:h}));console.warn("404 Not Found:",h)}}
function typing(el){return el&&(el.tagName==="INPUT"||el.tagName==="TEXTAREA"||el.tagName==="SELECT"||el.isContentEditable)}
function move(dir){
 var y=window.scrollY+90,cur=0,i,t;
 for(i=0;i<JUMP.length;i++){t=document.getElementById(JUMP[i]);if(t&&t.getBoundingClientRect().top+window.scrollY<=y)cur=i}
 var n=Math.max(0,Math.min(JUMP.length-1,cur+dir));
 t=document.getElementById(JUMP[n]);if(t)t.scrollIntoView({block:"start"})}
function onKey(e){
 if(e.isComposing||S.composing)return true;
 if(e.ctrlKey||e.metaKey||e.altKey)return true;
 if(e.key==="Escape"){help(false);closeCmd();
  var fb=$("#filterbox");if(fb)fb.classList.remove("open");
  if(S.q)resetFilter();else say("");return true}
 if(typing(e.target))return true;
 if(e.key===":"){e.preventDefault();openCmd();return false}
 if(!S.keys)return true;
 var g=Date.now();
 switch(e.key){
  case"j":move(1);break;
  case"k":move(-1);break;
  case"g":if(S.lastG&&g-S.lastG<700){window.scrollTo(0,0)}S.lastG=g;break;
  case"G":window.scrollTo(0,document.body.scrollHeight);break;
  case"t":toggleTheme();break;
  case"/":e.preventDefault();var fb=$("#filterbox");fb.classList.add("open");$("#filter").focus();break;
  case"?":help(true);break;
  default:return true}
 return false}
function init(){
 var l=root.getAttribute("data-lang");
 if(l!=="en"&&l!=="id")l="en";
 S.keys=LS.get("pm-keys")!=="off";
 auditI18n();
 applyI18n(l);
 $$("[data-bg]").forEach(function(x){x.setAttribute("aria-pressed",String(x.getAttribute("data-bg")===root.getAttribute("data-theme")))});
 $$("[data-bg]").forEach(function(b){b.onclick=function(){setTheme(b.getAttribute("data-bg"),true)}});
 $$("[data-lang]").forEach(function(b){b.onclick=function(){setLang(b.getAttribute("data-lang"),true)}});
 $$("[data-view]").forEach(function(b){b.onclick=function(){setView(b.getAttribute("data-view"))}});
 var kb=$("#btnkeys");kb.onclick=function(){setKeys(!S.keys)};
 $("#btncmd").onclick=openCmd;
 $("#helpclose").onclick=function(){help(false)};
 setView("rendered",true);
 help(false);
 document.addEventListener("compositionstart",function(){S.composing=true});
 document.addEventListener("compositionend",function(){S.composing=false});
 document.addEventListener("keydown",onKey,false);
 $("#cmd").addEventListener("keydown",function(e){if(e.key==="Enter"){runCmd(this.value);this.value=""}if(e.key==="Escape")closeCmd()});
 $("#filter").addEventListener("input",function(){applyFilter(this.value)});
 window.addEventListener("hashchange",anchor);
 anchor();
 console.info("%c"+T("msg.console"),"font-family:monospace;padding:4px 8px");
 try{window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",function(ev){
  if(!LS.get("pm-theme"))setTheme(ev.matches?"dark":"light",false)})}catch(e){}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
else init();
})();
