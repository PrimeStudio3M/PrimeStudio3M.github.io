const dropdown=document.querySelector('select');
const langs=new Set(Array.from(dropdown.options,o=>o.value));
const segments=location.pathname.slice("/dailuno".length).split('/').filter(Boolean);
const forced=langs.has(segments[0]);
if(forced)segments.shift();
function pathFor(l){return '/dailuno/'+l+'/'+segments.join('/')+(segments.length?'/':'')+location.hash}
if(!forced){
 for(const lang of (navigator.languages||[navigator.language])){
  const [base]=lang.split('-');
  const code=base==='zh'?(/Hant|HK|TW|MO/i.test(lang)?'zh-TW':'zh-CN'):({no:'nb',tl:'fil',iw:'he',in:'id'}[base]||base);
  if(langs.has(code)){if(code!=='en')location.replace(pathFor(code));break}
 }
}
dropdown.addEventListener('change',()=>location.assign(pathFor(dropdown.value)));
const tabs=document.querySelectorAll('.tabs button');
for(const button of tabs)button.addEventListener('click',()=>{
 for(const b of tabs)b.setAttribute('aria-pressed',String(b===button));
 const img=document.querySelector('.phone img');
 img.src=button.dataset.image;img.alt=button.textContent;
 document.querySelector('h1').textContent=button.dataset.head;
 document.querySelector('.copy p').textContent=button.dataset.copy;
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)img.animate([{opacity:.35},{opacity:1}],{duration:280});
});

const codeBadge=document.createElement('span');
codeBadge.className='code-badge';
codeBadge.textContent=document.documentElement.lang.toUpperCase();
codeBadge.setAttribute('aria-hidden','true');
dropdown.before(codeBadge);
