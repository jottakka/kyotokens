/* Player-facing localization. State keys, assets, keyboard bindings and proper names stay canonical. */
(function (K) {
'use strict';
const dictionary = K.localePtBR || {}, storageKey = 'kyotokens-language';
const normalize = value => /^pt(?:-|$)/i.test(value || '') ? 'pt-BR' : value === 'en' || /^en-/i.test(value || '') ? 'en' : null;
const query = normalize(new URLSearchParams(location.search).get('lang'));
let language = query || normalize(K.store.get(storageKey)) || normalize(navigator.language) || 'en';
if (query) K.store.set(storageKey, language);
const cache = new Map(), htmlCache = new Map(), painters = new Map(), missing = new Set();
const entries = Object.entries(dictionary).filter(([key,value]) => key !== value);
// Longest phrases first: dynamic counts/names retain their data while their surrounding copy is translated.
const fragments = entries.filter(([key]) => key.length >= 3).sort((a,b) => b[0].length - a[0].length);
const escape = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const phraseMap = new Map(fragments), phraseRegex = new RegExp(fragments.map(([key]) => (/^[\p{L}\p{N}_]/u.test(key)?'(?<![\\p{L}\\p{N}_])':'')+escape(key)+(/[\p{L}\p{N}_]$/u.test(key)?'(?![\\p{L}\\p{N}_])':'')).join('|'), 'gu');
function t(value) {
  if (typeof value !== 'string' || !value) return value;
  const source = value;
  if (source.length > 600 && /\{[\s\S]*(?:color|position|display|font|padding)\s*:/.test(source)) return source;
  if (language === 'en') return source;
  if (cache.has(source)) return cache.get(source);
  let result = dictionary[source];
  if (result === undefined) {
    const trimmed = source.trim();
    if (dictionary[trimmed] !== undefined) result = source.replace(trimmed, dictionary[trimmed]);
    else result = source.replace(phraseRegex, match => phraseMap.get(match)).replace(/(\d+) of (\d+)/g, '$1 de $2');
  }
  if (result === source && /[A-Za-z]{3}/.test(source) && !Object.hasOwn(dictionary, source) && !Object.hasOwn(dictionary, source.trim())) missing.add(source);
  if (cache.size > 2500) cache.clear();
  cache.set(source,result); return result;
}
const attributes = ['aria-label','aria-valuetext','title','alt','placeholder'];
const skip = node => node.parentElement && node.parentElement.closest('script,style,code,pre,[data-no-translate]');
// Save each node's original copy, so equal translations (SKIP/JUMP -> PULAR) remain reversible.
const textSources = new WeakMap(), attributeSources = new WeakMap();
function translateNode(node) {
  const prior=textSources.get(node),current=node.nodeValue;
  const source=prior && prior.last===current ? prior.source : current;
  const value=t(source);textSources.set(node,{source,last:value});if(value!==current)node.nodeValue=value;
}
function attribute(element,name,source) {
  let originals=attributeSources.get(element);if(!originals){originals=new Map();attributeSources.set(element,originals);}
  const value=t(source);originals.set(name,{source,last:String(value)});element.setAttribute(name,value);return source;
}
function translateTree(root) {
  if(root.nodeType===Node.TEXT_NODE){if(!skip(root))translateNode(root);return;}
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;while((node=walker.nextNode()))if(!skip(node)&&node.nodeValue.trim())translateNode(node);
  const elements=root.querySelectorAll?[...root.querySelectorAll(attributes.map(a=>'['+a+']').join(','))]:[];
  if(root.nodeType===Node.ELEMENT_NODE)elements.unshift(root);
  for(const element of elements){
    if(element.closest('[data-no-translate]'))continue;
    for(const attr of attributes)if(element.hasAttribute(attr)){
      const current=element.getAttribute(attr),prior=attributeSources.get(element)?.get(attr);
      attribute(element,attr,prior&&prior.last===current?prior.source:current);
    }
  }
}
function set(element,property,source) {
  if(!(element instanceof Node)){element[property]=source;return source;}
  if(['title','alt','placeholder'].includes(property))return attribute(element,property,source);
  element[property]=source;translateTree(element);return source;
}
function textNode(source){const node=document.createTextNode(source);translateNode(node);return node;}

function html(value) {
  if (typeof value !== 'string' || !value) return value;
  const key=language+'\0'+value;
  if (htmlCache.has(key)) return htmlCache.get(key);
  const template=document.createElement('template'); template.innerHTML=value; translateTree(template.content);
  const result=template.innerHTML;if(htmlCache.size>800)htmlCache.clear();htmlCache.set(key,result);return result;
}
function watchTexture(texture, paint) {
  painters.set(texture,paint);
  texture.addEventListener('dispose',()=>painters.delete(texture));
}
function setLanguage(value) {
  const next=normalize(value);if(!next || next===language)return;
  language=next;K.store.set(storageKey,language);cache.clear();htmlCache.clear();missing.clear();
  const url=new URL(location.href);if(url.searchParams.has('lang')){url.searchParams.set('lang',language);history.replaceState(null,'',url);}
  document.documentElement.lang=language;
  translateTree(document.body);
  for(const [texture,paint] of painters){paint();texture.needsUpdate=true;}
  K.emit('language',language);
  if(K.UI && K.UI.mapOpen)K.UI.bigMap(true);
  updateControl();
}
const phases={idle:'Aguardando',pickup:'Pegando a pasta',carried:'Transportando',settle:'Preparando entrega',approach:'Aproximando',release:'Soltando',drop:'Depositando', 'back-off':'Recuando',lift:'Erguendo',grab:'Recolhendo',retract:'Recolhendo braço',deploy:'Publicando',reward:'Entregando recompensa',restow:'Finalizando', 'arm-lower':'Baixando braço', 'arm-unroll':'Girando braço', 'arm-forward':'Estendendo braço', 'arm-up':'Erguendo braço', receive:'Pegando a pasta', 'fold-lower':'Baixando braço', 'fold-in':'Recolhendo braço', 'fold-roll':'Girando braço', stow:'Guardando', takeoff:'Decolando', cooldown:'Retornando', unload:'Descarregando'};
function phase(value){return language==='pt-BR' ? phases[value] || t(value.replaceAll('-',' ')) : value.replaceAll('-',' ');}
const api=K.i18n={t,html,set,attribute,textNode,setLanguage,watchTexture,phase,get language(){return language;},audit:()=>({language,missing:[...missing],paintedTextures:painters.size,dictionaryEntries:Object.keys(dictionary).length})};
let control,select,label;
function updateControl(){if(!control)return;set(label,'textContent','Language');attribute(select,'aria-label','Game language');select.value=language;control.hidden=!K.game||!['title','paused','end'].includes(K.game.state);}
function buildControl(){
  document.documentElement.lang=language;
  const style=document.createElement('style');style.textContent='#languageControl{position:fixed;z-index:1500;top:calc(12px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:8px;padding:7px 10px;border:3px solid #241634;border-radius:11px;background:#fff5df;color:#241634;box-shadow:3px 4px 0 #241634;font:700 13px system-ui,sans-serif}#languageControl[hidden],body:has(#bigmap:not([hidden]),#album:not([hidden]),#lf-album:not([hidden])) #languageControl{display:none}#languageControl select{max-width:180px;font:inherit;color:inherit;background:#fff;border:1px solid #6d5a75;border-radius:5px;padding:4px}#languageControl select:focus-visible{outline:3px solid #247d78;outline-offset:2px}@media(max-width:450px){#languageControl{font-size:12px;gap:5px;padding:5px 7px;top:calc(8px + env(safe-area-inset-top,0px))}}';document.head.append(style);
  control=document.createElement('label');control.id='languageControl';control.hidden=true;label=document.createElement('span');select=document.createElement('select');select.id='languageSelect';
  for(const [value,text] of [['pt-BR','Português (Brasil)'],['en','English']]){const option=document.createElement('option');option.value=value;option.textContent=text;option.setAttribute('data-no-translate','');select.append(option);}
  select.addEventListener('change',()=>setLanguage(select.value));control.append(label,select);document.body.append(control);translateTree(document.body);updateControl();
}
K.on('ui',updateControl);K.on('pause',updateControl);K.on('end',updateControl);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',buildControl,{once:true});else buildControl();
})(window.K);
