const expectedApk="app-arm64-v8a.apk",expectedArchive="jarvis-pro-3.5.0-arm64-only.3.zip",repo="mokshith7777/Jarvis-Apk";
const $=s=>document.querySelector(s),fmt=n=>Number(n||0).toLocaleString(),size=n=>n?((n/1048576).toFixed(2)+" MiB"):"—";
async function loadRelease(){
 let release=null;
 try{
  const res=await fetch("https://api.github.com/repos/"+repo+"/releases/latest",{headers:{Accept:"application/vnd.github+json"}});
  if(res.ok){
   const data=await res.json(),assets=data.assets||[];
   const asset=assets.find(a=>a.name===expectedApk)||assets.find(a=>a.name===expectedArchive)||assets.find(a=>/\.zip$/i.test(a.name)&&/jarvis|3[.-]5[.-]0/i.test(a.name));
   if(asset)release={tag:data.tag_name,name:data.name||data.tag_name,date:data.published_at,body:data.body||"",asset,url:data.html_url,isArchive:/\.zip$/i.test(asset.name)};
  }
 }catch(e){console.warn("Release API unavailable",e)}
 if(!release){
  try{
   const fallback=await fetch("release.json").then(r=>r.ok?r.json():null);
   if(fallback?.published&&fallback?.assetUrl)release={tag:fallback.tag,name:"JARVIS PRO "+fallback.version,asset:{name:fallback.assetFilename||expectedArchive,size:fallback.assetSizeBytes||0,browser_download_url:fallback.assetUrl,download_count:fallback.apk?.githubDownloadCount||0},url:"https://github.com/"+repo+"/releases",isArchive:(fallback.assetFilename||"").endsWith(".zip")};
  }catch(e){console.warn("Release metadata fallback unavailable",e)}
 }
 const published=Boolean(release),version=(release?.tag||"v3.5.0").replace(/^v/,"");
 $("#heroVersion").textContent=version;$("#releaseVersion").textContent=version;$("#releaseTag").textContent=release?.tag||"v3.5.0";
 $("#releaseNotes").textContent=release?.body?.trim()||"JARVIS PRO Android release.";
 $("#apkSize").textContent=release?size(release.asset.size):"37.25 MiB";$("#githubDownloads").textContent=release?fmt(release.asset.download_count):"—";
 $("#releaseStatus").textContent=published?"PUBLIC RELEASE AVAILABLE":"WAITING FOR PUBLISHED RELEASE";
 const btn=$("#downloadButton");
 if(published){
  btn.href=release.asset.browser_download_url;btn.textContent=release.isArchive?"Download APK package (.ZIP) ↓":"Download APK ↓";btn.classList.remove("disabled");btn.removeAttribute("aria-disabled");btn.dataset.asset=release.asset.name;btn.dataset.version=release.tag;
  $("#downloadFeedback").textContent=release.isArchive?"GitHub Release ZIP · extract "+expectedApk+" before installing · "+size(release.asset.size):"Direct GitHub Release APK · "+size(release.asset.size);
  $("#releasePage").href=release.url||"https://github.com/"+repo+"/releases";
 }else{
  btn.href="#";btn.textContent="Release asset pending";btn.classList.add("disabled");btn.setAttribute("aria-disabled","true");
  $("#downloadFeedback").textContent="No compatible APK or APK archive was found in the latest public GitHub Release.";
 }
 window.jarvisRelease={release,published,downloads:release?.asset?.download_count||0};
}
$("#copyHash").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("#sha256").textContent);$("#copyHash").textContent="Copied";setTimeout(()=>$("#copyHash").textContent="Copy checksum",1600)}catch(e){$("#copyHash").textContent="Select checksum to copy"}});
$("#menuToggle").addEventListener("click",()=>{const nav=$("#mainNav"),open=nav.classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(open))});
$("#mainNav").addEventListener("click",e=>{if(e.target.closest("a"))$("#mainNav").classList.remove("open")});
const guides={stock:"Settings → Apps → Special app access → Install unknown apps → select the app you used to download the APK → Allow from this source.",samsung:"Settings → Security and privacy → More security settings → Install unknown apps → choose your browser or file manager → Allow.",xiaomi:"Settings → Privacy protection or Apps → Special permissions → Install unknown apps → select your browser/file manager → Allow. Menu names vary by MIUI/HyperOS version.",realme:"Settings → Security → Install unknown apps (or Special app access) → choose the browser/file manager → Allow app installs.",vivo:"Settings → Security → More security settings → Install apps from unknown sources → choose your browser/file manager → Allow."};
$("#oemSelect").addEventListener("change",e=>$("#oemGuide").textContent=guides[e.target.value]);
document.querySelectorAll("[data-check]").forEach(el=>{const key="jarvis-install-"+el.dataset.check;el.checked=localStorage.getItem(key)==="1";el.addEventListener("change",()=>localStorage.setItem(key,el.checked?"1":"0"))});
$("#year").textContent=new Date().getFullYear();loadRelease();
