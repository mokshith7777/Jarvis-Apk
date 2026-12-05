import { firebaseConfig } from "../firebase-config.js";
const OWNER="mokshithreddy@gmail.com",ready=Boolean(firebaseConfig.apiKey&&firebaseConfig.appId);
const visitorKey="jarvis-portal-visitor";let visitorId=localStorage.getItem(visitorKey);if(!visitorId){visitorId=crypto.randomUUID?crypto.randomUUID():Date.now()+"-"+Math.random().toString(36).slice(2);localStorage.setItem(visitorKey,visitorId)}
let db=null,user=null,writeEvent=null;
const setStatus=t=>{const el=document.querySelector("#analyticsStatus");if(el)el.textContent=t};
async function boot(){
 if(!ready){setStatus("Firebase setup required · this visit is not sent to a remote database");return}
 try{
  const [{initializeApp},{getAuth,GoogleAuthProvider,signInWithPopup,onAuthStateChanged,signOut},{getFirestore,doc,setDoc,addDoc,collection,getDocs,query,orderBy,limit}]=await Promise.all([import("https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js"),import("https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js"),import("https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js")]);
  const auth=getAuth(initializeApp(firebaseConfig));db=getFirestore();const provider=new GoogleAuthProvider();
  writeEvent=async(type,extra={})=>{try{await addDoc(collection(db,"events"),{type,visitorId,uid:user?.uid||null,version:"3.5.0",createdAt:(await import("https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js")).serverTimestamp(),...extra})}catch(e){console.warn("Analytics write failed",e)}};
  const signButton=document.querySelector("#signInBtn");signButton.addEventListener("click",async()=>{try{if(user)await signOut(auth);else await signInWithPopup(auth,provider)}catch(e){setStatus("Sign-in failed: "+e.code)}});
  onAuthStateChanged(auth,async u=>{user=u;signButton.textContent=u?"Sign out":"Google sign in";if(u){const {serverTimestamp}=await import("https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js");await setDoc(doc(db,"users",u.uid),{email:u.email||"",displayName:u.displayName||"",lastVisitAt:serverTimestamp(),firstVisitAt:serverTimestamp()},{merge:true});if(u.email===OWNER){document.querySelector("#adminPanel").classList.remove("hidden");document.querySelector("#adminNav").classList.remove("hidden");document.querySelector("#adminNav").onclick=()=>document.querySelector("#adminPanel").scrollIntoView({behavior:"smooth"});loadAdmin({collection,getDocs,query,orderBy,limit});}}});
  const {serverTimestamp}=await import("https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js");
  await setDoc(doc(db,"visitors",visitorId),{visitorId,firstSeenAt:serverTimestamp(),lastSeenAt:serverTimestamp()},{merge:true});await writeEvent("page_view");
  document.querySelector("#downloadButton").addEventListener("click",()=>{if(window.jarvisRelease?.published)void writeEvent("download_click",{asset:window.jarvisRelease.release.asset.name,abi:"arm64-v8a"})});
  let engaged=false;const mark=()=>{if(engaged)return;engaged=true;void writeEvent("engaged")};window.addEventListener("scroll",()=>{if(window.scrollY+window.innerHeight>=document.body.scrollHeight*.55)mark()},{passive:true});
  setStatus("Firebase connected · event tracking active");
 }catch(e){console.error(e);setStatus("Firebase setup error · "+(e.code||e.message))}
}
async function loadAdmin(api){
 try{const {collection,getDocs,query,orderBy,limit}=api;const [events,visitors,users]=await Promise.all([getDocs(collection(db,"events")),getDocs(collection(db,"visitors")),getDocs(collection(db,"users"))]);let views=0,engaged=0,clicks=0;events.forEach(d=>{const x=d.data();if(x.type==="page_view")views++;if(x.type==="engaged")engaged++;if(x.type==="download_click")clicks++});document.querySelector("#metricViews").textContent=views;document.querySelector("#metricVisitors").textContent=visitors.size;document.querySelector("#metricEngaged").textContent=engaged;document.querySelector("#metricUsers").textContent=users.size;document.querySelector("#metricClicks").textContent=clicks;document.querySelector("#metricGitHub").textContent=window.jarvisRelease?.downloads||"—";const csvRows=["type,visitorId,uid,version,asset"];events.forEach(d=>{const x=d.data();csvRows.push([x.type,x.visitorId,x.uid,x.version,x.asset].map(v=>JSON.stringify(v||"")).join(","))});document.querySelector("#exportCsv").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csvRows.join("\n")],{type:"text/csv"}));a.download="jarvis-portal-events.csv";a.click();URL.revokeObjectURL(a.href)};}catch(e){setStatus("Admin data unavailable · check Firestore rules")}
}
boot();
