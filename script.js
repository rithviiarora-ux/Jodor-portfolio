const cfg=window.portfolio,g=document.querySelector('#gallery'),f=document.querySelector('#filters'),d=document.querySelector('#player'),m=document.querySelector('#media');
let current='All';
function player(p,preview){
 const v=document.createElement('iframe');
 const q=new URLSearchParams({autoplay:'1',mute:preview?'1':'0',playsinline:'1',controls:preview?'0':'1',rel:'0',loop:preview?'1':'0',playlist:p.id});
 v.src='https://www.youtube.com/embed/'+p.id+'?'+q;
 v.title=p.title;v.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';v.allowFullscreen=true;
 return v;
}
function render(c){
 current=c;g.replaceChildren();
 const items=cfg.projects.filter(p=>c==='All'||p.category===c);
 document.querySelector('#empty').hidden=!!items.length;
 for(const p of items){
 const a=document.createElement('article'),box=document.createElement('div');
 box.className='short-preview';box.append(player(p,true));
 const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Enlarge '+p.title);
 const label=document.createElement('span');label.textContent='Expand ↗';b.append(label);
 b.onclick=()=>{g.querySelectorAll('iframe').forEach(v=>v.remove());m.replaceChildren(player(p,false));d.showModal();};
 box.append(b);const h=document.createElement('h3');h.textContent=p.title;
 const link=document.createElement('a');link.href=p.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Watch on YouTube ↗';
 a.append(box,h,link);g.append(a);
 }}
for(const c of ['All',...new Set(cfg.projects.map(p=>p.category))]){
 const b=document.createElement('button');b.textContent=c;b.onclick=()=>{f.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));render(c)};f.append(b);
}
f.firstChild.click();
document.querySelector('#close').onclick=()=>d.close();
d.addEventListener('close',()=>{m.replaceChildren();render(current)});
for(const [label,url] of [['Email',cfg.email?'mailto:'+cfg.email:''],['Discord',cfg.discord]]){if(!url)continue;const a=document.createElement('a');a.className='cta';a.href=url;a.textContent=label;document.querySelector('#links').append(a);document.querySelector('#note').hidden=true}
