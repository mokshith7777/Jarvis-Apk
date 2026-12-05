(()=>{'use strict';const $=s=>document.querySelector(s),repo='mokshith7777/Jarvis-Apk',apk='app-arm64-v8a.apk';async function release(){try{const r=await fetch('https://api.github.com/repos/'+repo+'/releases/latest',{headers:{Accept:'application/vnd.github+json'}});if(!r.ok)throw Error('release unavailable');const d=await r.json(),a=d.assets||[],f=a.find(x=>x.name===apk)||a.find(x=>/jarvis.*3[.-]5[.-]0.*\.zip/i.test(x.name))||a.find(x=>/\.zip$/i.test(x.name)&&/jarvis/i.test(x.name));if(!f)throw Error('no installer asset');const zip=/\.zip$/i.test(f.name),b=$('#downloadButton');b.href=f.browser_download_url;b.classList.remove('disabled');b.removeAttribute('aria-disabled');b.innerHTML=zip?'Download APK package ↓':'Download JARVIS PRO APK ↓';$('#releaseStatus').textContent='PUBLIC RELEASE AVAILABLE';$('#downloadFeedback').textContent=zip?'Current release asset: '+f.name+'. Extract the archive and install app-arm64-v8a.apk.':'Direct installer: '+f.name+'.';$('#assetType').textContent=zip?'ZIP archive':'Standalone APK';$('#assetHint').textContent=zip?'Extract the downloaded ZIP, then open the APK inside.':'The release provides the APK installer directly.';$('#releasePage').href=d.html_url;window.jarvisRelease={tag:d.tag_name,asset:f.name,archive:zip};}catch(e){$('#releaseStatus').textContent='NO INSTALLER DETECTED';$('#downloadFeedback').textContent='No compatible APK or archive was found in the latest public release. Open GitHub Releases to check availability.';$('#assetType').textContent='Unavailable';$('#assetHint').textContent='No download is offered until a real release asset is published.';}}const toggle=$('#menuToggle'),nav=$('#navLinks');toggle.addEventListener('click',()=>{const v=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(v))});nav.addEventListener('click',e=>{if(e.target.closest('a'))nav.classList.remove('open')});if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const els=document.querySelectorAll('.reveal'),io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});els.forEach(x=>io.observe(x));let raf=0;const onScroll=()=>{if(raf)return;raf=requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty('--scroll',max>0?scrollY/max*1000:0);$('#progressBar').style.transform='scaleX('+(max>0?scrollY/max:0)+')';raf=0})};addEventListener('scroll',onScroll,{passive:true});onScroll();if(matchMedia('(pointer:fine)').matches)addEventListener('pointermove',e=>{document.documentElement.style.setProperty('--px',(e.clientX/innerWidth-.5)*2);document.documentElement.style.setProperty('--py',(e.clientY/innerHeight-.5)*2)},{passive:true})}
// Progressive enhancement: animated word reveals and lightweight ambient particle field.
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduced){
 document.querySelectorAll('h1,h2').forEach(el=>{
  if(el.closest('.brand'))return;
  const original=el.innerHTML;
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(node=>{
   const parts=node.textContent.split(/(\\s+)/);const frag=document.createDocumentFragment();
   parts.forEach(part=>{if(!part)return;if(/^\\s+$/.test(part)){frag.append(part);return;}const span=document.createElement('span');span.className='type-line';const word=document.createElement('span');word.className='type-word';word.style.setProperty('--word-index',String(el.querySelectorAll('.type-word').length));word.textContent=part;span.append(word);frag.append(span);});
   node.replaceWith(frag);
  });
  if(el.querySelector('.type-word')){el.setAttribute('aria-label',el.textContent.trim());el.classList.add('type-target');}
 });
 const typeObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('type-revealed');typeObserver.unobserve(entry.target)}}),{threshold:.25});
 document.querySelectorAll('.type-target').forEach(el=>typeObserver.observe(el));
 const kickers=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');kickers.unobserve(entry.target)}}),{threshold:.4});
 document.querySelectorAll('.kicker').forEach(el=>kickers.observe(el));
 const world=document.querySelector('.world');
 if(world&&matchMedia('(min-width:700px)').matches){
  const canvas=document.createElement('canvas');canvas.className='ambient-canvas';canvas.setAttribute('aria-hidden','true');world.prepend(canvas);
  const ctx=canvas.getContext('2d',{alpha:true});let w=0,h=0,dpr=1,particles=[],frame=0,active=true;
  const resize=()=>{dpr=Math.min(devicePixelRatio||1,1.5);w=world.clientWidth;h=world.clientHeight;canvas.width=Math.floor(w*dpr);canvas.height=Math.floor(h*dpr);canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);const count=Math.min(72,Math.max(34,Math.floor(w*h/22000)));particles=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.18,vy:(Math.random()-.5)*.16,r:.5+Math.random()*1.25,a:.16+Math.random()*.36}));};
  const draw=()=>{if(!active||document.hidden){frame=0;return;}ctx.clearRect(0,0,w,h);const px=(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--px'))||0)*7;particles.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;const x=p.x+px,y=p.y;ctx.beginPath();ctx.arc(x,y,p.r,0,Math.PI*2);ctx.fillStyle='rgba(132,235,255,'+p.a+')';ctx.fill();for(let j=i+1;j<particles.length;j++){const q=particles[j],dx=x-q.x,dy=y-q.y,dist=Math.hypot(dx,dy);if(dist<105){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(q.x,q.y);ctx.strokeStyle='rgba(0,210,235,'+((1-dist/105)*.10)+')';ctx.lineWidth=.6;ctx.stroke();}}});frame=requestAnimationFrame(draw);};
  resize();const ro=new ResizeObserver(resize);ro.observe(world);document.addEventListener('visibilitychange',()=>{active=!document.hidden;if(active&&!frame)frame=requestAnimationFrame(draw);});frame=requestAnimationFrame(draw);
 }
}

 // Cinematic signature-line reveal; original Telugu-English copy stays readable without motion.
 const signature=document.querySelector('.dialogue-strip');
 if(signature&&!reduced){
  const quoteObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('quote-live');quoteObserver.unobserve(entry.target);}
  }),{threshold:.35});
  quoteObserver.observe(signature);
 }
 // Give section labels a restrained staggered entrance.
 if(!reduced){
  document.querySelectorAll('.system-card,.cap-card,.integration-row,.playbook-item,.step').forEach((el,i)=>{
   el.style.setProperty('--card-order',String(i%6));
   el.classList.add('cinema-card');
  });
 }

release()})();