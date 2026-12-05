const expectedApk="app-arm64-v8a.apk",expectedArchive="jarvis-pro-3.5.0-arm64-only.3.zip",repo="mokshith7777/Jarvis-Apk";
const $=s=>document.querySelector(s),fmt=n=>Number(n||0).toLocaleString(),size=n=>n?((n/1048576).toFixed(2)+" MiB"):"—";
async function loadRelease(){
 let release=null;
 try{
  const res=await fetch("https://api.github.com/repos/"+repo+"/releases/latest",{headers:{Accept:"application/vnd.github+json"}});
  if(res.ok){
   const data=await res.json(),assets=data.assets||[];
   const asset=assets.find(a=>a.name===expectedApk)||assets.find(a=>a.name===expectedArchive)||assets.find(a=>/\.zip$/i.test(a.name)&&/jarvis|3[.-]5[.-]0/i.test(a.name));
   if(asset)release={tag:data.tag_name,body:data.body||"",asset,url:data.html_url,isArchive:/\.zip$/i.test(asset.name)};
  }
 }catch(e){console.warn("Release API unavailable",e)}
 if(!release){
  try{
   const fallback=await fetch("release.json").then(r=>r.ok?r.json():null);
   if(fallback?.published&&fallback?.assetUrl)release={tag:fallback.tag,name:"JARVIS PRO "+fallback.version,asset:{name:fallback.assetFilename||expectedArchive,size:fallback.assetSizeBytes||0,browser_download_url:fallback.assetUrl,download_count:0},url:"https://github.com/"+repo+"/releases",isArchive:(fallback.assetFilename||"").endsWith(".zip")};
  }catch(e){console.warn("Release metadata fallback unavailable",e)}
 }
 const published=Boolean(release),version=(release?.tag||"v3.5.0").replace(/^v/,"");
 $("#heroVersion").textContent=version;$("#releaseVersion").textContent=version;$("#releaseTag").textContent=release?.tag||"v3.5.0";
 $("#releaseNotes").textContent=release?.body?.trim()||"JARVIS PRO Android release.";
 $("#apkSize").textContent=release?size(release.asset.size):"—";$("#githubDownloads").textContent=release?fmt(release.asset.download_count):"—";
 $("#releaseStatus").textContent=published?"PUBLIC RELEASE AVAILABLE":"WAITING FOR PUBLISHED RELEASE";
 const btn=$("#downloadButton");
 if(published){
  btn.href=release.asset.browser_download_url;btn.textContent=release.isArchive?"Download APK package (.ZIP) ↓":"Download APK ↓";btn.classList.remove("disabled");btn.removeAttribute("aria-disabled");btn.dataset.asset=release.asset.name;btn.dataset.version=release.tag;
  $("#downloadFeedback").textContent=release.isArchive?"GitHub Release archive · extract "+expectedApk+" before installing · "+size(release.asset.size):"Direct APK installer · "+size(release.asset.size);
  $("#releasePage").href=release.url||"https://github.com/"+repo+"/releases";
 }else{
  btn.href="#";btn.textContent="Release asset pending";btn.classList.add("disabled");btn.setAttribute("aria-disabled","true");
  $("#downloadFeedback").textContent="No compatible APK or APK archive was found in the latest public GitHub Release.";
 }
 window.jarvisRelease={release,published,downloads:release?.asset?.download_count||0};
}
$("#menuToggle").addEventListener("click",()=>{const nav=$("#mainNav"),open=nav.classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(open))});
$("#mainNav").addEventListener("click",e=>{if(e.target.closest("a"))$("#mainNav").classList.remove("open")});
const guides={stock:"Settings → Apps → Special app access → Install unknown apps → select the app you used to download the APK → Allow from this source.",samsung:"Settings → Security and privacy → More security settings → Install unknown apps → choose your browser or file manager → Allow.",xiaomi:"Settings → Privacy protection or Apps → Special permissions → Install unknown apps → select your browser/file manager → Allow. Menu names vary by MIUI/HyperOS version.",realme:"Settings → Security → Install unknown apps (or Special app access) → choose the browser/file manager → Allow app installs.",vivo:"Settings → Security → More security settings → Install apps from unknown sources → choose your browser/file manager → Allow."};
$("#oemSelect").addEventListener("change",e=>$("#oemGuide").textContent=guides[e.target.value]);
document.querySelectorAll("[data-check]").forEach(el=>{const key="jarvis-install-"+el.dataset.check;el.checked=localStorage.getItem(key)==="1";el.addEventListener("change",()=>localStorage.setItem(key,el.checked?"1":"0"))});
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!reduced){
 const revealTargets=document.querySelectorAll(".section-head,.release-card,.notice,.cap-card,.step,.install-side,.security-grid,.faq");
 revealTargets.forEach(el=>el.classList.add("reveal"));
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:"0px 0px -40px 0px"});
 revealTargets.forEach(el=>observer.observe(el));
 let frame=0;
 const updateScroll=()=>{if(frame)return;frame=requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty("--scroll-progress",max>0?String(scrollY/max):"0");document.documentElement.style.setProperty("--hero-shift",scrollY+"px");frame=0})};
 addEventListener("scroll",updateScroll,{passive:true});updateScroll();
 const visual=$(".hero-visual");
 if(visual&&matchMedia("(pointer:fine)").matches){
  visual.addEventListener("pointermove",e=>{const r=visual.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;visual.style.transform="rotateY("+(x*8)+"deg) rotateX("+(-y*7)+"deg) translateY("+Math.min(scrollY*.025,18)+"px)"});
  visual.addEventListener("pointerleave",()=>visual.style.transform="");
 }
}
$("#year").textContent=new Date().getFullYear();loadRelease();
