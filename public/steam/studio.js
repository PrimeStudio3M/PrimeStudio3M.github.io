'use strict';
const $=s=>document.querySelector(s);
const params=new URLSearchParams(location.search);
const from=params.get('src')||params.get('utm_source');
const source=['tiktok','tt'].includes(from)?'tiktok':['youtube','yt'].includes(from)?'youtube':'primestudio3m';
function steamURL(game){
  if(!game.id)return '';
  const url=new URL('https://store.steampowered.com/app/'+game.id+'/');
  url.search=new URLSearchParams({utm_source:source,utm_medium:source==='primestudio3m'?'referral':'organic_social',utm_campaign:'studio_games',utm_content:game.slug});
  return url.href;
}
function icon(s){return '<svg aria-hidden="true"><use href="#'+s+'"/></svg>'}
const steamLabel=g=>g.state==='play'?'View on Steam':'Wishlist on Steam';
const steamLink=g=>'<a class="cta" target="_blank" rel="noopener" href="'+steamURL(g)+'">'+icon('steam')+steamLabel(g)+'</a>';
const shot=(g,i)=>'art/'+g.slug+'-'+(i+1)+'.webp';
const cover=g=>'art/'+g.slug+'.'+(g.ext||'webp');
const cards=$('#cards'),detail=$('#detail'),content=$('#content');
const originalTitle=document.title;
const labeled=(g,text)=>'<a class="preview" href="#'+g.slug+'" aria-label="Explore '+g.title+'">'+text+'</a>';
const galleryIcon='<svg viewBox="0 0 24 24" fill="none" style="fill:none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.5"/><path d="M4 18l5-4 3 2 5-6 4 5"/></svg>';
function render(filter){
  cards.innerHTML=games.slice(1).filter(g=>filter==='all'||(filter==='steam'?g.id:!g.id)).map(g=>
    '<article><a class="cover" href="#'+g.slug+'"><img width="616" height="353" src="'+cover(g)+'" alt="'+g.title+'" loading="lazy"></a>'+
    '<div class="cardBody"><h3>'+labeled(g,g.title)+'</h3><p>'+g.hook+'</p>'+
    '<div class="row">'+(g.id?steamLink(g):labeled(g,galleryIcon+'Screenshots'))+
    '<button type="button" class="mini" data-slug="'+g.slug+'" aria-label="Copy link to '+g.title+'" title="Copy game link">'+icon('link')+'</button></div></div></article>').join('');
}
render('all');
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('[data-filter]').forEach(other=>other.setAttribute('aria-pressed',String(b===other)));
  render(b.dataset.filter);
});
const featured=games[0], mainBtn=$('.hero .cta');
mainBtn.href=steamURL(featured);mainBtn.innerHTML=icon('steam')+steamLabel(featured);
let dismiss,previous;
function closeDetail(){
  if(!detail.open)return;
  if(history.state?.game){history.back();return}
  history.replaceState(null,'',location.pathname+location.search);
  sync();
}
function showGame(g,trailer){
  document.title=g.title+' · Prime Studio';
  const top=trailer?'<video controls playsinline autoplay poster="art/town.jpg" src="art/town.mp4" aria-label="Snowbound Town trailer"></video>':
    '<img id="slide" src="'+shot(g,0)+'" alt="'+g.shots[0]+'"><div class="thumbs">'+g.shots.map((s,i)=>'<button type="button" aria-label="'+s+'" aria-pressed="'+(i===0)+'" data-slide="'+i+'"><img src="'+shot(g,i)+'" alt=""></button>').join('')+'</div>';
  content.innerHTML=top+'<div class="info"><div class="meta">'+g.genre+' &nbsp;·&nbsp; '+(!g.id?'In development':g.state==='play'?'Out now':'Coming to Steam')+'</div>'+
    '<h2 id="detail-title">'+g.title+'</h2>'+(trailer?'':'<p>'+g.about+'</p>')+'<div class="row">'+
    (g.id?steamLink(g):'<a class="alt" href="https://www.youtube.com/@primestudio3m" target="_blank" rel="noopener">Follow on YouTube</a>')+
    '<button class="mini" data-slug="'+g.slug+'" aria-label="Copy link to '+g.title+'" title="Copy game link">'+icon('link')+'</button></div></div>';
  if(!detail.open){previous=document.activeElement;detail.showModal()}
  detail.scrollTop=0;
  let current=0,touchX;
  function display(n){
    current=(n+3)%3;
    $('#slide').src=shot(g,current);$('#slide').alt=g.shots[current];
    document.querySelectorAll('[data-slide]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current)));
  }
  detail.onkeydown=e=>{if(!trailer&&['ArrowLeft','ArrowRight'].includes(e.key))display(current+(e.key==='ArrowLeft'?-1:1))};
  if(!trailer){
    document.querySelectorAll('[data-slide]').forEach((b,i)=>b.onclick=()=>display(i));
    $('#slide').ontouchstart=e=>touchX=e.touches[0].clientX;
    $('#slide').ontouchend=e=>{let delta=e.changedTouches[0].clientX-touchX;if(Math.abs(delta)>45)display(current+(delta>0?-1:1))};
  }
}
function sync(){
  const slug=location.hash.slice(1);
  const game=games.find(g=>g.slug===slug);
  if(game||slug==='trailer')return showGame(game||featured,slug==='trailer');
  document.title=originalTitle;
  if(detail.open){detail.close();content.replaceChildren();previous?.focus({preventScroll:true})}
}
function visit(hash){history.pushState({game:true},'',hash);sync()}
$('.trailer').onclick=()=>visit('#trailer');
$('.close').onclick=closeDetail;
detail.oncancel=e=>{e.preventDefault();closeDetail()};
detail.onclick=e=>{if(e.target===detail)closeDetail()};
window.addEventListener('popstate',sync);
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;
 e.preventDefault();
 if(a.hash==='#home'){document.querySelector('[data-filter="all"]').click();window.scrollTo(0,0);return}
 visit(a.hash);
});
async function copy(slug,btn){
  const u=new URL("./",location.href);if(slug)u.hash=slug;
  try{
    await navigator.clipboard.writeText(u.href);
    const text=btn.innerHTML;
    btn.innerHTML='<svg viewBox="0 0 24 24"><path d="m4 12 5 5 11-11" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'+(slug?'':'Copied!');
    btn.disabled=true;
    setTimeout(()=>{btn.innerHTML=text;btn.disabled=false},1500);
    $('#toast').textContent=slug?'Game link copied':'Page link copied';
    clearTimeout(dismiss);dismiss=setTimeout(()=>$('#toast').textContent='',1700);
  }catch{window.prompt('Copy this link',u.href)}
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-slug], #share');if(b)copy(b.dataset.slug,b)});
sync();
