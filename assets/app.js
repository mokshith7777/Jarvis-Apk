import releaseFallback from "../release.json" with { type: "json" };
const $=s=>document.querySelector(s);
const fmt=n=>Number(n||0).toLocaleString();
const size=n=>n?((n/1024/1024).toFixed(2)+" MiB"):"—";
const expected=releaseFallback.apk.filename;
const repo=releaseFallback.repository;
async function loadRelease(){
 let release=null,source="fallback";
 try{const res=await fetch("https://api.github.com/repos/"+repo+"/releases/latest",{headers:{Accept:"application/vnd.github+json"}});if(res.ok){const data=await res.json();const asset=(data.assets||[]).find(a=>a.name===expected);if(asset){release={tag:data.tag_name,name:data.name||data.tag_name,date:data.published_at,body:data.body||"",asset};source="github";}}}catch(e){console.warn("Release API unavailable",e)}
 const published=Boolean(release);
 const version=(release?.tag||releaseFallback.tag).replace(/^v/,"");
 $("#heroVersion").textContent=version;$("#releaseVersion").textContent=version;$("#releaseTag").textContent=release?.tag||releaseFallback.tag;
 $("#releaseNotes").textContent=release?.body?.trim()||releaseFallback.releaseNotes;
 $("#apkSize").textContent=release?size(release.asset.size):size(releaseFallback.apk.sizeBytes);
 $("#githubDownloads").textContent=release?fmt(release.asset.download_count):"—";
 $("#sha256").textContent=releaseFallback.apk.sha256;
 $("#releaseStatus").textContent=published?"PUBLIC RELEASE AVAILABLE": "WAITING FOR PUBLISHED RELEASE";
 const btn=$("#downloadButton");
 if(published){btn.href=release.asset.browser_download_url;btn.textContent="Download APK ↓";btn.classList.remove("disabled");btn.removeAttribute("aria-disabled");btn.dataset.asset=release.asset.name;btn.dataset.version=release.tag;$("#downloadFeedback").textContent="Direct GitHub Release asset · "+size(release.asset.size);$("#releasePage").href=release.html_url||"https://github.com/"+repo+"/releases";}
 else{btn.href="#";btn.textContent="Release asset pending";btn.classList.add("disabled");btn.setAttribute("aria-disabled","true");$("#downloadFeedback").textContent="The exact APK asset is not published in a public GitHub Release yet. No broken download link is shown.";}
 window.jarvisRelease={release,source,published,downloads:release?.asset?.download_count||0};
}
$("#copyHash").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("#sha256").textContent);$("#copyHash").textContent="Copied";setTimeout(()=>$("#copyHash").textContent="Copy checksum",1600)}catch(e){$("#copyHash").textContent="Select checksum to copy"}});
$("#menuToggle").addEventListener("click",()=>{const nav=$("#mainNav"),open=nav.classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(open))});
$("#mainNav").addEventListener("click",e=>{if(e.target.closest("a"))$("#mainNav").classList.remove("open")});
const guides={stock:"Settings → Apps → Special app access → Install unknown apps → select the app you used to download the APK → Allow from this source.",samsung:"Settings → Security and privacy → More security settings → Install unknown apps → choose your browser or file manager → Allow.",xiaomi:"Settings → Privacy protection or Apps → Special permissions → Install unknown apps → select your browser/file manager → Allow. Menu names vary by MIUI/HyperOS version.",realme:"Settings → Security → Install unknown apps (or Special app access) → choose the browser/file manager → Allow app installs.",vivo:"Settings → Security → More security settings → Install apps from unknown sources → choose your browser/file manager → Allow."};
$("#oemSelect").addEventListener("change",e=>$("#oemGuide").textContent=guides[e.target.value]);
document.querySelectorAll("[data-check]").forEach(el=>{const key="jarvis-install-"+el.dataset.check;el.checked=localStorage.getItem(key)==="1";el.addEventListener("change",()=>localStorage.setItem(key,el.checked?"1":"0"))});
$("#year").textContent=new Date().getFullYear();
loadRelease();
