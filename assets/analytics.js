import { firebaseConfig } from "../firebase-config.js";
const OWNER="mokshithreddy@gmail.com";
const ready=Boolean(firebaseConfig.apiKey&&firebaseConfig.appId);
const visitorKey="jarvis-portal-visitor";
let visitorId=localStorage.getItem(visitorKey);if(!visitorId){visitorId=crypto.randomUUID?crypto.randomUUID():String(Date.now())+"-"+Math.random().toString(36).slice(2);localStorage.setItem(visitorKey,visitorId)}
let db=null,auth=null,user=null,writeEvent=null;
const setStatus=t=>{const el=document.querySelector("#analyticsStatus");if(el)el.textContent=t};
async function boot(){
 if(!ready){setStatus("Firebase setup required · local anonymous session only");return}
 try{
  const [{initializeApp},{getAuth,GoogleAuthProvider,signInWithPopup,onAuthStateChanged,signOut},{getFirestore,doc,setDoc,addDoc,collection,serverTimestamp,getDocs,query,orderBy,limit}]=await Promise.all([import("https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js"),import("https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js"),import("https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js")]);
  const app=initializeApp(firebaseConfig);auth=getAuth(app);db=getFirestore(app);const provider=new GoogleAuthProvider();
  writeEvent=async(type,extra={})=>{try{await addDoc(collection(db,"events"),{type,visitorId,uid:user?.uid||null,version:window.jarvisRelease?.release?.tag||"3.5.0",createdAt:serverTimestamp(),...extra})}catch(e){console.warn("Analytics write failed",e)}};
  document.querySelector("#signInBtn").addEventListener("click",async()=>{try{await signInWithPopup(auth,provider)}catch(e){setStatus("Sign-in failed: "+e.code)}});
  onAuthStateChanged(auth,async u=>{user=u;const btn=document.querySelector("#signInBtn");btn.textContent=u?"Sign out":"Google sign in";btn.onclick=u?()=>signOut(auth):null;
   if(u){await setDoc(doc(db,"users",u.uid),{email:u.email||"",displayName:u.displayName||"",lastVisitAt:serverTimestamp(),firstVisitAt:serverTimestamp()},{merge:true});if(u.email===OWNER){document.querySelector("#adminPanel").classList.remove("hidden");document.querySelector("#adminNav").classList.remove("hidden");document.querySelector("#adminNav").onclick=()=>document.querySelector("#adminPanel").scrollIntoView({behavior:"smooth"});loadAdmin({collection,getDocs,query,orderBy,limit,doc});}}
  });
  await setDoc(doc(db,"visitors",visitorId),{visitorId,firstSeenAt:serverTimestamp(),lastSeenAt:serverTimestamp()},{merge:true});
  await writeEvent("page_view");
  document.querySelector("#downloadButton").addEventListener("click",()=>{if(window.jarvisRelease?.published)void writeEvent("download_click",{asset:window.jarvisRelease.release.asset.name,abi:"arm64-v8a"})});
  let engaged=false;const mark=()=>{if(engaged)return;engaged=true;void writeEvent("engaged")};window.addEventListener("scroll",()=>{if(window.scrollY+window.innerHeight>=document.body.scrollHeight*.55)mark()},{passive:true});
  setStatus("Firebase connected · event tracking active");
 }catch(e){console.error(e);setStatus("Firebase setup error · "+(e.code||e.message))}
}
async function loadAdmin(api){
 try{const {collection,getDocs,query,orderBy,limit}=api;const [events,users,downloads]=await Promise.all([getDocs(collection(db,"events")),getDocs(collection(db,"users")),getDocs(query(collection(db,"events"),orderBy("createdAt","desc"),limit(100)))]);let views=0,engaged=0,clicks=0;const rows=[];events.forEach(d=>{const x=d.data();if(x.type==="page_view")views++;if(x.type==="engaged")engaged++;if(x.type==="download_click")clicks++});document.querySelector("#metricViews").textContent=views;document.querySelector("#metricVisitors").textContent="—";document.querySelector("#metricEngaged").textContent=engaged;document.querySelector("#metricUsers").textContent=users.size;document.querySelector("#metricClicks").textContent=clicks;document.querySelector("#metricGitHub").textContent=window.jarvisRelease?.downloads||"—";downloads.forEach(d=>rows.push(d.data()));document.querySelector("#exportCsv").onclick=()=>{const csv=["type,visitorId,uid,version,asset","...rows.map(x=>[x.type,x.visitorId,x.uid,x.version,x.asset].map(v=>JSON.stringify(v||"")).join(","))].join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="jarvis-portal-events.csv";a.click();URL.revokeObjectURL(a.href)};}catch(e){setStatus("Admin data unavailable · check Firestore rules")}
}
boot();
