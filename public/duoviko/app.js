document.querySelector('select').onchange=e=>location.assign(e.target.value);
const range=document.querySelector('input');
if(range){
 const box=range.parentElement,play=document.querySelector('#play'),tabs=[...document.querySelectorAll('.tab')];
 let frame=0;
 function set(x){
  range.value=x;
  box.style.setProperty('--x',range.value+'%');
  const badges=box.querySelectorAll('b');
  badges[0].hidden=range.value<24;
  badges[1].hidden=range.value>76;
 }
 function toggle(on){
  cancelAnimationFrame(frame);frame=0;
  play.setAttribute('aria-pressed',on);
  play.firstElementChild.textContent=on?play.dataset.pause:play.dataset.play;
  if(!on)return;
  const start=performance.now(),offset=Math.asin((range.value-50)/50);
  function loop(t){set(50+50*Math.sin(offset+(t-start)*.001));frame=requestAnimationFrame(loop)}
  frame=requestAnimationFrame(loop);
 }
 range.onpointerdown=()=>toggle(false);
 range.oninput=()=>{toggle(false);set(range.value)};
 play.onclick=()=>toggle(!frame);
 document.onvisibilitychange=()=>{if(document.hidden)toggle(false)};
 tabs.forEach((tab,n)=>tab.onclick=()=>{
  toggle(false);set(50);
  tabs.forEach(x=>x.setAttribute('aria-pressed',x===tab));
  ['before','after'].forEach((id,j)=>document.getElementById(id).src='img/'+(2*n+j)+'.jpg');
 });
}
