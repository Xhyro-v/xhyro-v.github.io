(function(){
'use strict';
const Q=(s,r)=>(r||document).querySelector(s),
 A=(s,r)=>[...(r||document).querySelectorAll(s)],
 D=JSON.parse(Q('#memo-data').textContent),I=window.MEMO_I18N,R=document.documentElement,
 out=Q('#cmd-output'),doc=Q('#doc'),raw=Q('#raw-view'),bar=Q('#cmdbar'),inp=Q('#cmd-input'),
 ovl=Q('#overlay'),ovt=Q('#overlay-title'),ovb=Q('#overlay-body'),
 AL={about:'abstract',projects:'section-1',stack:'section-2',contact:'section-4',certifications:'appendix-a','main-content':'main'},
 V=['rendered','txt','md','json'];
let la=R.lang==='id'?'id':'en',th=R.getAttribute('data-theme')==='dark'?'dark':'light',
 vw='rendered',ko=true,fq='',ni=-1,lg=0,cm='command',ov=null,lf=null,
 mn=/^(light|dark)$/.test(ls('theme_preference')||''),lmk=null,lma=null;

function ls(k){try{return localStorage.getItem(k)}catch(e){return null}}
function ws(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function t(k){const v=I[la]&&I[la][k];if(v===undefined){console.warn('Missing i18n key:',la,k);return k}return v}
function loc(){return la==='en'?'en_US':'id_ID'}
function say(s){out.textContent=s;lmk=null}
function sayx(){if(lmk)out.textContent=t(lmk).replace(/\{(\w+)\}/g,(m,x)=>lma&&x in lma?lma[x]:m)}
function sayk(k,a){lmk=k;lma=a||null;sayx()}
for(const k in I.en)if(!(k in I.id))console.warn('i18n key missing in id:',k);
for(const k in I.id)if(!(k in I.en))console.warn('i18n key missing in en:',k);

function wrap(s,w,f,n){
  const o=[];let l='',p=f||'';
  const lim=()=>Math.max(1,w-p.length);
  for(const x0 of String(s).split(/\s+/).filter(Boolean)){
    let x=x0;
    while(x.length>lim()){
      if(l){o.push(p+l);l='';p=n||''}
      o.push(p+x.slice(0,lim()));x=x.slice(lim());p=n||'';
    }
    if(!l)l=x;else if(l.length+1+x.length<=lim())l+=' '+x;else{o.push(p+l);l=x;p=n||''}
  }
  if(l)o.push(p+l);
  return o;
}

function sync(){
  const mk=(a,v)=>A('[data-'+a+'-set]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[a+'Set']===v)));
  mk('theme',th);mk('lang',la);mk('view',vw);mk('keys',ko?'on':'off');
  const f=Q('#theme-locale');if(f)f.textContent='theme='+th+' locale='+loc();
}
function refreshRaw(){if(vw!=='rendered'&&!raw.hidden)raw.textContent=serialize(vw)}
function setTheme(n,m){th=n==='dark'?'dark':'light';R.setAttribute('data-theme',th);if(m){mn=true;ws('theme_preference',th)}sync();refreshRaw()}

function i18n(){
  R.lang=la;document.title=t('meta.title');
  [['#meta-description',t('meta.description')],['#og-title',t('meta.title')],['#og-description',t('meta.description')],['#og-locale',loc()]].forEach(x=>{const e=Q(x[0]);if(e)e.content=x[1]});
  A('[data-i18n]').forEach(e=>{const v=t(e.dataset.i18n);e.textContent=Array.isArray(v)?v.join(' '):v});
  A('[data-i18n-list]').forEach(e=>{
    const v=t(e.dataset.i18nList);if(!Array.isArray(v))return;
    e.replaceChildren(...v.map(x=>{const l=document.createElement('li');l.textContent=x;return l}));
  });
  A('[data-i18n-attr]').forEach(e=>e.dataset.i18nAttr.split(';').forEach(p=>{const i=p.indexOf(':');if(i>0)e.setAttribute(p.slice(0,i).trim(),t(p.slice(i+1).trim()))}));
  A('[data-diagram]').forEach(e=>e.textContent=t('p'+e.dataset.diagram+'.diagram'));
  if(!bar.hidden){inp.placeholder=t(cm==='filter'?'cmd.phFilter':'cmd.phCommand');inp.setAttribute('aria-label',t(cm==='filter'?'cmd.filterMode':'cmd.input'))}
  sync();if(ov)ovRender();if(fq)flt(fq);sayx();refreshRaw();R.classList.remove('i18n-loading');
}
function setLang(n,save){
  if(n!=='en'&&n!=='id')return;
  la=n;
  if(save){
    ws('lang_preference',n);
    try{const u=new URL(location.href);u.searchParams.set('lang',n);history.replaceState(null,'',u.pathname+u.search+u.hash)}catch(e){}
  }
  i18n();
}
function setView(v){
  if(!V.includes(v))return;
  vw=v;R.setAttribute('data-view',v);
  doc.hidden=v!=='rendered';raw.hidden=v==='rendered';
  if(v!=='rendered')raw.textContent=serialize(v);
  sync();
}
function setKeys(on,ann){ko=!!on;sync();if(ann)sayk(ko?'msg.keysOn':'msg.keysOff')}

function addP(p,s,c){const e=document.createElement('p');if(c)e.className=c;e.textContent=s;p.appendChild(e)}
function addL(p,a){
  const u=document.createElement('ul');u.className='plain-list';
  a.forEach(x=>{const l=document.createElement('li');l.textContent=x;u.appendChild(l)});
  p.appendChild(u);
}
function ovRender(){
  if(!ov)return;
  ovb.textContent='';
  if(ov.kind==='help'){ovt.textContent=t('help.title');addP(ovb,t('help.note'),'meta');addL(ovb,t('help.keys'));addL(ovb,t('help.commands'))}
  else if(ov.kind==='404'){ovt.textContent=t('overlay.404.title');addP(ovb,t('overlay.404.body').replace('{hash}',ov.arg))}
  else{ovt.textContent=t('overlay.418.title');addP(ovb,t('overlay.418.body'))}
}
function ovOpen(k,a){ov={kind:k,arg:a||''};lf=document.activeElement;ovl.hidden=false;ovRender();Q('#overlay-close').focus()}
function ovClose(r){ovl.hidden=true;ov=null;ovb.textContent='';if(r&&lf&&document.contains(lf)&&lf.focus)lf.focus()}

function flt(q){
  const s=String(q||'').trim().toLowerCase();let pc=0,sc=0;
  const hit=e=>{const h=!s||e.textContent.toLowerCase().includes(s);e.hidden=!h;return h};
  A('[data-project]').forEach(e=>{if(hit(e)&&s)pc++});
  A('[data-stack-item]').forEach(e=>{if(hit(e)&&s)sc++});
  A('[data-stack-group]').forEach(g=>{g.hidden=!!s&&!A('.stack-item:not([hidden])',g).length});
  if(!s){say('');return}
  sayk(pc+sc?'msg.filterLive':'msg.filterNone',{p:pc,s:sc,q:s});
}

function cmdOpen(m){
  if(m==='filter'&&vw!=='rendered')setView('rendered');
  cm=m;lf=document.activeElement;
  Q('#cmd-prompt').textContent=m==='filter'?'/':':';inp.value=m==='filter'?fq:'';
  inp.placeholder=t(m==='filter'?'cmd.phFilter':'cmd.phCommand');
  inp.setAttribute('aria-label',t(m==='filter'?'cmd.filterMode':'cmd.input'));
  bar.hidden=false;inp.focus();
}
function cmdClose(r){bar.hidden=true;if(r&&lf&&lf!==inp&&document.contains(lf)&&lf.focus)lf.focus()}
function cmdCancel(){
  if(cm==='filter'){const h=!!fq||!!inp.value.trim();fq='';flt('');cmdClose(true);if(h)sayk('msg.filterReset')}
  else cmdClose(true);
}

function quit(){if(!bar.hidden)cmdClose(true);if(ov)ovClose(true);fq='';flt('');lg=0;setView('rendered');sayk('msg.quit')}
function exec(raw){
  const v=String(raw||'').trim();if(!v)return;
  switch(v){
    case 'help':ovOpen('help');return sayk('help.title');
    case 'brew':ovOpen('418');return say("418 I'm a teapot");
    case 'q!':return quit();
    case 'cv':return sayk('msg.cv');
  }
  if(/^set (nokeys|keys)$/.test(v)){const on=v==='set keys';setKeys(on);return sayk(on?'msg.keysOn':'msg.keysOff')}
  if(/^lang (en|id)$/.test(v)){setLang(v.slice(5),true);return say('locale='+loc())}
  if(/^set bg=(light|dark)$/.test(v)){setTheme(v.slice(7),true);return say('theme='+th)}
  sayk('msg.unknown',{cmd:v});
}

const navList=()=>vw!=='rendered'?[]:A('[data-nav]').filter(e=>!e.hidden&&!e.closest('[hidden]'));
function focusNav(el){
  const l=navList(),i=l.indexOf(el);if(i>-1)ni=i;
  el.focus({preventScroll:true});el.scrollIntoView({block:'start'});
  try{history.replaceState(null,'','#'+el.id)}catch(e){}
}
function moveNav(d){const l=navList();if(!l.length)return;ni=ni<0?(d>0?0:l.length-1):Math.max(0,Math.min(l.length-1,ni+d));focusNav(l[ni])}
function edgeNav(w){const l=navList();if(!l.length)return;ni=w==='bottom'?l.length-1:0;focusNav(l[ni])}
function esc(){
  if(!bar.hidden)return cmdCancel();
  if(ov)return ovClose(true);
  if(fq){fq='';flt('');return sayk('msg.filterReset')}
  lg=0;
}
function route(){
  let h=location.hash.slice(1);try{h=decodeURIComponent(h)}catch(e){}
  if(!h)return;
  if(AL[h]){h=AL[h];try{history.replaceState(null,'',location.pathname+location.search+'#'+h)}catch(e){}}
  const el=document.getElementById(h);
  if(el){if(ov)ovClose(false);el.scrollIntoView({block:'start'});if(el.hasAttribute('data-nav'))ni=navList().indexOf(el);return}
  ovOpen('404','#'+h);
}

function model(){
  const L=k=>I[la][k],c=D.contact;
  return {
    memo:'Personal Memo',category:'Portfolio',status:'Maintained',title:'Naufal Azhar — Backend Developer',
    identity:{name:'Naufal Azhar',handle:'Xhyro-v',role:'Backend Developer',system_focus:L('header.focus'),repository:c.ghUrl,work_contact:c.email},
    abstract:L('abstract.body'),
    table_of_contents:[L('sec.abstract'),'1. '+L('sec.projects'),...D.projects.map(p=>p.id+'. '+p.title),'2. '+L('sec.stack'),'3. '+L('sec.errata'),'4. '+L('sec.contact'),L('sec.appendix')],
    projects:D.projects.map(p=>{
      const k='p'+p.id.split('.')[1];
      return {number:p.id,title:p.title,category:p.category,tags:p.tags.slice(),status:L(k+'.status'),problem:L(k+'.problem'),features:L(k+'.features').slice(),constraints:L(k+'.constraints'),bottleneck:L(k+'.bottleneck'),decision:L(k+'.decision').slice(),tradeoffs:L(k+'.tradeoffs'),diagram:L(k+'.diagram').split('\n'),repository:p.repo};
    }),
    stack:D.stack.map(g=>({group:L('group.'+g[0]),items:g[1].map(x=>({name:x[0],context:L('stack.'+x[1])}))})),
    errata:L('errata.items').slice(),
    contact:{note:L('contact.lead'),email:c.email,whatsapp:{label:c.waLabel,url:c.waUrl},github:{label:c.ghLabel,url:c.ghUrl},linkedin:c.linkedin,dicoding:{label:c.dicodingLabel,url:c.dicodingUrl},cv:c.cv},
    appendix_a:{title:L('sec.appendix'),note:L('cert.note'),certifications:D.certs.map(x=>({title:x.title,issuer:x.issuer,date:x.date,credential:x.id,verification_url:x.url||null}))},
    footer:{build_version:'{{BUILD_VERSION}}',commit:'{{COMMIT_HASH}}',timestamp:'{{BUILD_TIMESTAMP}}',theme:th,locale:loc(),privacy:'0 trackers, 0 cookies, 0 tracking pixels'}
  };
}

function toMd(m){
  const L=k=>I[la][k],c=D.contact,U=a=>a.map(x=>'- '+x).join('\n'),
   pj=m.projects.map((x,i)=>`### ${x.number}. ${x.title}

**${L('field.category')}:** ${x.category}
**${L('field.tags')}:** ${x.tags.join(', ')}
**Status:** ${x.status}
**${L('field.problem')}:** ${x.problem}

${U(x.features)}

**${L('field.constraints')}:** ${x.constraints}
**${L('field.bottleneck')}:** ${x.bottleneck}
**${L('field.decision')}:**

${U(x.decision)}

**${L('field.tradeoffs')}:** ${x.tradeoffs}

\`\`\`text
${x.diagram.join('\n')}
\`\`\`

*${L('p'+(i+1)+'.fig')}*

**${L('field.repository')}:** [${x.repository}](${x.repository})`).join('\n\n'),
   sg=m.stack.map(g=>`### ${g.group}\n\n${U(g.items.map(x=>`**${x.name}**: ${x.context}`))}`).join('\n\n'),
   ct=U([
    `Email: [${c.email}](mailto:${c.email})`,
    `WhatsApp: [${c.waLabel}](${c.waUrl})`,
    `GitHub: [${c.ghLabel}](${c.ghUrl})`,
    `LinkedIn: ${c.linkedin}`,
    `Dicoding: [${c.dicodingLabel}](${c.dicodingUrl})`,
    `CV: ${c.cv}`
   ]),
   ap=U(D.certs.map(x=>`${x.title} — ${x.issuer} — ${x.date} — ${x.id}${x.url?' ('+x.url+')':''}`));
  return `# ${m.title}

**Personal Memo**

Category: Portfolio  
Status: Maintained

**${L('header.focusLabel')}:** ${m.identity.system_focus}
**${L('header.repoLabel')}:** [${c.ghLabel}](${c.ghUrl})
**${L('header.workLabel')}:** [${c.email}](mailto:${c.email})

## ${L('sec.abstract')}

${m.abstract}

## ${L('toc.title')}

${U(m.table_of_contents)}

## 1. ${L('sec.projects')}

${pj}

## 2. ${L('sec.stack')}

${sg}

## 3. ${L('sec.errata')}

${m.errata.map((x,i)=>`${i+1}. ${x}`).join('\n')}

## 4. ${L('sec.contact')}

${m.contact.note}

${ct}

## ${m.appendix_a.title}

${m.appendix_a.note}

${ap}

---

build ${m.footer.build_version} commit ${m.footer.commit}

timestamp ${m.footer.timestamp}

theme=${m.footer.theme} locale=${m.footer.locale}

${m.footer.privacy}
`.trim()+'\n';
}

function toTxt(md){
  const out=[];let fenced=false;
  md.split('\n').forEach(raw=>{
    if(/^```/.test(raw)){fenced=!fenced;return}
    if(fenced){out.push(raw);return}
    if(raw==='---'){out.push('-'.repeat(72),'');return}
    const s=raw.replace(/\[([^\]]+)\]\(([^)]+)\)/g,(a,txt,url)=>url==='mailto:'+txt?txt:txt+' ('+url+')')
      .replace(/\*\*([^*]+)\*\*/g,'$1').replace(/^#{1,6}\s+/,'').replace(/^\*([^*].*)\*$/,'$1').replace(/  $/,'');
    if(!s.trim()){out.push('');return}
    const m=s.match(/^(\s*)(- |\d+\. )(.*)$/);
    out.push(...wrap(m?m[3]:s,72,m?m[1]+m[2]:'',m&&m[1]+' '.repeat(m[2].length)));
  });
  return out.join('\n').replace(/\n{3,}/g,'\n\n').trim()+'\n';
}

function serialize(v){
  if(v==='json')return JSON.stringify(model(),null,2);
  if(v==='md')return toMd(model());
  if(v==='txt')return toTxt(toMd(model()));
  return '';
}

function init(){
  const P=e=>e.preventDefault();
  setTheme(th,false);setView('rendered');i18n();
  document.onclick=e=>{
    const b=e.target.closest&&e.target.closest('button');if(!b)return;
    const d=b.dataset;
    if(d.themeSet)setTheme(d.themeSet,true);else if(d.langSet)setLang(d.langSet,true);
    else if(d.viewSet)setView(d.viewSet);else if(d.keysSet)setKeys(d.keysSet==='on',true);
    else if(b.id==='cmd-open')cmdOpen('command');else if(b.id==='cmd-close')cmdCancel();
    else if(b.id==='overlay-close')ovClose(true);
  };
  bar.onsubmit=e=>{
    P(e);
    if(cm==='filter'){fq=inp.value.trim();flt(fq);cmdClose(true)}
    else{const v=inp.value;cmdClose(true);exec(v)}
  };
  inp.oninput=()=>{if(cm==='filter'){fq=inp.value.trim();flt(fq)}};
  inp.onkeydown=e=>{if(e.key==='Escape'){P(e);cmdCancel()}};
  document.onkeydown=e=>{
    if(e.isComposing||e.keyCode===229||e.ctrlKey||e.metaKey||e.altKey)return;
    const tg=e.target;
    if(tg&&(/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)||tg.isContentEditable))return;
    const k=e.key;
    if(k==='Escape')return esc();
    if(ov||!ko)return;
    if(k==='g'){const n=Date.now();if(n-lg<700){lg=0;P(e);edgeNav('top')}else lg=n;return}
    lg=0;
    if(k==='j'||k==='k'){P(e);moveNav(k==='j'?1:-1)}
    else if(k==='G'){P(e);edgeNav('bottom')}
    else if(k==='/'){P(e);cmdOpen('filter')}
    else if(k==='?'){P(e);ovOpen('help')}
    else if(k===':'){P(e);cmdOpen('command')}
    else if(k==='t'){P(e);setTheme(th==='dark'?'light':'dark',true)}
  };
  const mq=matchMedia('(prefers-color-scheme: dark)'),on=ev=>{if(!mn)setTheme(ev.matches?'dark':'light',false)};
  mq.addEventListener?mq.addEventListener('change',on):mq.addListener(on);
  onhashchange=route;route();
  console.info('%cPersonal Memo%c — 0 trackers, 0 cookies, 0 tracking pixels. Press ? for keys or : for commands.','font-weight:600','');
}
init();
})();
