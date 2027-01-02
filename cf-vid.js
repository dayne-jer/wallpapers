/* Apple devices need videos sent in pieces: same files, asked for under /wallpapers/s/ (see cf-worker.js).
   If that ever fails, the whole video is fetched first and then played. */
(()=>{const ua=navigator.userAgent;if(!/AppleWebKit/.test(ua)||/Chrome\/|Chromium|Android/.test(ua)||!/(^|\.)daynejer\.(com|workers\.dev)$|^localhost$/.test(location.hostname))return;
const to=u=>{try{const x=new URL(u,document.baseURI);if(x.origin===location.origin&&/^\/wallpapers\/[\w.-]+\.mp4$/.test(x.pathname))return x.pathname.replace("/wallpapers/","/wallpapers/s/")+x.search+x.hash}catch(_){}return u};
const sa=Element.prototype.setAttribute;
for(const C of [HTMLMediaElement,HTMLSourceElement]){const d=Object.getOwnPropertyDescriptor(C.prototype,"src");
Object.defineProperty(C.prototype,"src",{...d,set(v){d.set.call(this,to(String(v)))}});
C.prototype.setAttribute=function(k,v){return sa.call(this,k,String(k).toLowerCase()==="src"?to(String(v)):v)}}
const fix=e=>{const s=e.getAttribute("src");if(s){const t=to(s);if(t!==s)sa.call(e,"src",t)}};
new MutationObserver(l=>{for(const m of l)for(const n of m.addedNodes)if(n.nodeType===1){if(n.matches("video,source"))fix(n);n.querySelectorAll("video,source").forEach(fix)}}).observe(document,{childList:true,subtree:true});
addEventListener("error",async ev=>{const v=ev.target;if(!(v instanceof HTMLMediaElement))return;const s=v.getAttribute("src")||"";if(!s.includes("/wallpapers/s/"))return;
try{const r=await fetch(s.replace("/wallpapers/s/","/wallpapers/"));if(!r.ok||v.getAttribute("src")!==s)return;const b=await r.blob();if(v.getAttribute("src")!==s)return;sa.call(v,"src",URL.createObjectURL(b));if(v.autoplay||v.muted)v.play().catch(()=>{})}catch(_){}},true);
})();
