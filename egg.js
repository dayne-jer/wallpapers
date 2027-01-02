// First to the Egg, on the wallpaper site: (1) a pop-up after a download, (2) a tall ad on each side on wide PC screens,
// (3) a card among the wallpapers, (4) a small bar at the bottom on phones. All in the visitor's language. Files: egg.js and egg-*.mp4 / egg-*.jpg.
// (5) two ads beside an open wallpaper on wide PC screens, below the picture (egg-w, egg-q, egg-t .webp, egg-font.woff2).
// To switch any of them off, change true to false here:
const EGG={popup:true,sides:true,card:true,bar:true,wall:true};
(()=>{
const GAME='https://firsttotheegg.io',go=(from,w)=>GAME+'/?from='+from+(w?'&w='+encodeURIComponent(w):''),V=4,/* one higher whenever a trailer or card video changes, so nobody keeps an old copy */DAYS=14,KEY='eggpop',root=document.documentElement,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lang=()=>TXT[root.lang]?root.lang:'en',count=p=>{try{goatcounter.count({path:p,title:p,event:true})}catch{}};
// for the numbers page (firsttotheegg.io/numbers/): which ads were on screen, how often they grew, which one was clicked. Nothing about who
const wall=()=>{try{return document.getElementById('lb').classList.contains('open')?document.getElementById('vL').dataset.id||'':''}catch{return''}};
const num={v:{},g:0,had:{}},beam=o=>{try{navigator.sendBeacon(GAME+'/api/seen',JSON.stringify({...o,l:lang()}))}catch{}},saw=k=>{if(!num.had[k])num.had[k]=num.v[k]=1},hit=(c,w)=>beam({c,w}),flush=()=>{if(Object.keys(num.v).length||num.g){beam({v:num.v,g:num.g});num.v={};num.g=0}};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush()});addEventListener('pagehide',flush);
const TXT={
en:['Your download has started','I made a game too','1,000 sperm race to one egg. Type an answer nobody else will think of.','Play free','No thanks'],
es:['Tu descarga ha empezado','También hice un juego','1.000 espermatozoides compiten por un óvulo. Escribe una respuesta que a nadie más se le ocurra.','Juega gratis','No, gracias'],
pt:['Seu download começou','Também fiz um jogo','1.000 espermatozoides correm atrás de um óvulo. Digite uma resposta em que ninguém mais vai pensar.','Jogue grátis','Não, obrigado'],
vi:['Đang tải xuống','Mình cũng làm một trò chơi','1.000 tinh trùng đua tới một quả trứng. Gõ một câu trả lời không ai khác nghĩ ra.','Chơi miễn phí','Không, cảm ơn'],
ja:['ダウンロードを開始しました','ゲームも作りました','1,000匹の精子が1つの卵子を目指します。ほかの誰も思いつかない答えを入力しよう。','無料でプレイ','閉じる'],
'zh-Hans':['已开始下载','我还做了一个游戏','1,000个精子争夺1个卵子。输入一个别人都想不到的答案。','免费开玩','不用了'],
'zh-Hant':['已開始下載','我還做了一個遊戲','1,000個精子爭奪1個卵子。輸入一個別人都想不到的答案。','免費開玩','不用了'],
ko:['다운로드가 시작되었습니다','게임도 만들었어요','정자 1,000마리가 난자 하나를 두고 경쟁합니다. 아무도 생각 못 할 답을 입력하세요.','무료로 플레이','괜찮아요']};
const MINE={en:'My game',es:'Mi juego',pt:'Meu jogo',vi:'Trò chơi của mình',ja:'自作ゲーム','zh-Hans':'我的游戏','zh-Hant':'我的遊戲',ko:'내가 만든 게임'};
const TALL={ // left ad, right ad (short lines)
en:['1,000 swimmers. Only one reaches the egg.','Type an answer nobody else will think of.'],
es:['1.000 nadadores. Solo uno llega al óvulo.','Escribe una respuesta que a nadie más se le ocurra.'],
pt:['1.000 nadadores. Só um chega ao óvulo.','Digite uma resposta em que ninguém mais vai pensar.'],
vi:['1.000 tinh trùng. Chỉ một con tới được trứng.','Gõ một câu trả lời không ai khác nghĩ ra.'],
ja:['1,000匹が泳ぐ。卵子にたどり着くのは1匹だけ。','ほかの誰も思いつかない答えを入力しよう。'],
'zh-Hans':['1,000个选手，只有一个能到达卵子。','输入一个别人都想不到的答案。'],
'zh-Hant':['1,000個選手，只有一個能到達卵子。','輸入一個別人都想不到的答案。'],
ko:['1,000마리 중 단 하나만 난자에 도착합니다.','아무도 생각 못 할 답을 입력하세요.']};
const CSS=`.egp{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(7,11,26,.72);animation:egf .2s}
.egp *{box-sizing:border-box}.egp-c{--h:min(88vh,800px);position:relative;display:flex;width:min(1060px,100%);height:var(--h);overflow:hidden;border-radius:20px;background:#1c0a18;color:#fff1dc;box-shadow:0 20px 70px #000a;animation:egu .25s}
.egp-v{flex:none;height:100%;aspect-ratio:9/16;max-width:48%;background:#1c0a18}.egp-v a{display:block;height:100%}.egp-v video{width:100%;height:100%;object-fit:contain;display:block}
.egp-t{flex:1;min-width:0;padding:64px clamp(24px,4vw,56px) 28px;display:flex;flex-direction:column;justify-content:center;gap:clamp(10px,2.2vh,20px);overflow:auto}
.egp-t small{font-size:16px;color:#d9b9c6}.egp-t h2{margin:0;font-size:clamp(28px,min(4vw,6.4vh),50px);line-height:1.1;color:#ffd35c;text-wrap:balance}.egp-t p{margin:0 0 8px;font-size:clamp(17px,min(1.9vw,3vh),23px);line-height:1.45}
.egp-g{display:flex;align-items:center;justify-content:center;flex:none;min-height:clamp(54px,10vh,80px);padding:8px 22px;border-radius:14px;background:#b8f04a;color:#1c0a18!important;font-size:clamp(20px,3.6vh,29px);font-weight:800;text-decoration:none!important}.egp-g:hover{background:#cbff5e}
.egp-n{flex:none;min-height:44px;border:0;background:none;color:#d9b9c6;font:inherit;font-size:17px;cursor:pointer}.egp-n:hover{color:#fff}
.egp-x,.egp-s{position:absolute;top:12px;height:44px;border:0;border-radius:22px;background:#3a1a30;color:#fff1dc;cursor:pointer;z-index:1}.egp-x:hover,.egp-s:hover{background:#54284a}.egp-x{right:12px;width:44px;font:26px/1 system-ui}.egp-s{right:66px;display:flex;align-items:center;gap:8px;padding:0 16px 0 12px;font:inherit;font-size:15px}
.egp :focus-visible{outline:3px solid #8fd3ff;outline-offset:2px}
@media(max-width:700px){.egp{padding:10px}.egp-c{flex-direction:column;width:100%;max-width:460px;height:auto;max-height:calc(100dvh - 20px)}.egp-v{width:100%;max-width:none;aspect-ratio:auto;height:auto;flex:1 1 56dvh;min-height:150px;max-height:62dvh}.egp-t{flex:none;padding:14px 20px 8px;gap:7px;text-align:center}.egp-t small{font-size:14px}.egp-t h2{font-size:27px}.egp-t p{font-size:16px;line-height:1.4;margin:0 0 4px}.egp-g{min-height:58px;font-size:22px}.egp-x{right:8px;top:8px}.egp-s{left:8px;right:auto;top:8px;width:44px;padding:0;justify-content:center}.egp-s span{display:none}}
@media(min-width:701px) and (max-height:480px){.egp-t{padding:58px 24px 6px;gap:6px}.egp-t small{display:none}.egp-t h2{font-size:24px}.egp-t p{font-size:15px;margin:0 0 2px;line-height:1.35}.egp-g{min-height:46px;font-size:19px}.egp-n{min-height:40px}.egp-x,.egp-s{top:8px}}
@media(max-width:700px) and (max-height:640px){.egp-t h2{font-size:23px}.egp-t p{font-size:15px}.egp-g{min-height:50px}.egp-t{padding-top:10px;gap:5px}}
@keyframes egf{from{opacity:0}}@keyframes egu{from{transform:translateY(18px)}}@media(prefers-reduced-motion:reduce){.egp,.egp-c{animation:none}}
.egs{--w:min(224px,calc((100vw - var(--egw)) / 2 - 30px),calc((100vh - 130px) / 3));position:fixed;z-index:5;top:calc(50% + 33px);width:var(--w);height:calc(var(--w) * 3);container-type:inline-size;transform:translateY(-50%);border-radius:12px;overflow:hidden;background:#d2664f;box-shadow:0 10px 40px #0008;opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s}
.egs.on{opacity:1;visibility:visible}.egs.l{left:max(8px,calc(((100vw - var(--egw)) / 2 - 8px - var(--w)) / 2))}.egs.r{right:max(8px,calc(((100vw - var(--egw)) / 2 - 8px - var(--w)) / 2))}
.egs a{display:block;position:absolute;inset:0;color:#fff1dc!important;text-decoration:none!important}.egs video{display:block;width:100%;height:100%;object-fit:cover}
.egs .egx{position:absolute;left:5%;right:5%;bottom:3.4%;display:flex;flex-direction:column;align-items:center;gap:7.5cqw;text-align:center}.egs p{margin:0;font-size:8cqw;line-height:1.32;font-weight:700;text-shadow:0 2px 0 #1c0a18;text-wrap:balance}
.egs em{padding:5.5cqw 9.5cqw 6cqw;border-radius:2.7cqw;background:#b8f04a;box-shadow:0 1.8cqw 0 #6b9a23;color:#1c0a18;font-style:normal;font-weight:800;font-size:8.8cqw;line-height:1.15;margin-bottom:1.8cqw}.egs a:hover em{background:#cbff5e}
:root{--egw:1168px}@media(min-width:1600px){:root{--egw:1328px}}@media(max-width:1529px),(min-width:1600px) and (max-width:1699px),(max-height:520px){.egs{display:none}}
.egb{display:none}@media(max-width:760px){.egb{display:block;position:fixed;z-index:5;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));border-radius:12px;background:#d05f4e;color:#fff1dc;box-shadow:0 8px 30px #000a;transform:translateY(150%);visibility:hidden;transition:transform .3s,visibility .3s}.egb.on{transform:none;visibility:visible}}
.egb a{display:flex;align-items:center;gap:10px;min-height:68px;padding:8px 12px 8px 8px;color:#fff1dc!important;text-decoration:none!important}.egb img{flex:none;width:66px;height:48px;border-radius:6px;object-fit:cover}.egb span{flex:1;min-width:0;font-size:13px;line-height:1.3}.egb b{display:block;font-size:16px;line-height:1.25}
.egb em{flex:none;max-width:34%;padding:10px 12px;border-radius:7px;background:#b8f04a;box-shadow:0 3px 0 #6b9a23;color:#1c0a18;font-style:normal;font-weight:800;font-size:14px;line-height:1.15;text-align:center}/* room at the very end of the page, so the bar never hides the last lines */@media(max-width:760px){body.egb-pad{padding-bottom:calc(88px + env(safe-area-inset-bottom))}}
@media(max-width:350px){.egb img{display:none}}@media(prefers-reduced-motion:reduce){.egs,.egb{transition:none}}
.egc{position:relative;display:block;border-radius:16px;overflow:hidden;background:#1c0a18;color:#fff1dc!important;text-decoration:none!important;transition:transform .25s,box-shadow .25s}
.egc .egm{display:block;position:relative;aspect-ratio:16/9;background:#26103a}.egc video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.egc .egk{position:absolute;left:10px;bottom:10px;padding:3px 10px;border-radius:99px;background:#b8f04a;color:#1c0a18;font-size:13px;font-weight:700;line-height:1.5}
.egc .egt{display:flex;gap:12px;align-items:center;padding:12px 14px 14px 16px}.egc .egt>span{flex:1;min-width:0}.egc b{display:block;font-size:18px;line-height:1.25;color:#ffd35c}.egc i{display:block;margin-top:4px;font-style:normal;font-size:14px;line-height:1.45;color:#d9b9c6}
.egc .egt>em{flex:none;max-width:42%;padding:9px 14px;border-radius:10px;background:#b8f04a;color:#1c0a18;font-style:normal;font-weight:700;font-size:15px;line-height:1.2;text-align:center}
.egs a:focus-visible,.egb a:focus-visible,.egc:focus-visible{outline:3px solid #8fd3ff;outline-offset:2px}@media(hover:hover){.egc:hover{transform:translateY(-4px);box-shadow:0 18px 50px #0008,0 0 0 1px #b8f04a88}}
@font-face{font-family:EggPx;src:url(egg-font.woff2) format("woff2");font-display:swap}
.egw{--m:calc((100vw - 984px) / 2);--w:min(430px,calc(var(--m) - 44px));position:fixed;bottom:16px;width:var(--w);height:246px;z-index:3;container-type:size;border-radius:16px;overflow:hidden;background:#c65a4e;box-shadow:0 14px 46px #0009;display:none;transition:height .16s ease-out}
/* the slow part is growing; going back is quick, so the ad never lies on the picture */
.egw.big{transition:height .55s cubic-bezier(.2,.8,.25,1)}
.egw.l{left:calc((var(--m) - var(--w)) / 2)}.egw.r{right:calc((var(--m) - var(--w)) / 2)}.lb:not(.dual) .egw.fit{display:block}
.egw a{position:absolute;inset:0;display:block;color:#fff3df!important;text-decoration:none!important}
/* one text goes before the other comes, so they are never on top of each other */
.egw .sm,.egw .tl{position:absolute;inset:0;transition:opacity .22s .1s}.egw .tl{opacity:0;transition:opacity .1s}.egw.big .tl{opacity:1;transition:opacity .22s .1s}.egw.big .sm{opacity:0;transition:opacity .1s}
.egw.l .sm{background:url(egg-w.webp) center bottom/cover}.egw .tl video{position:absolute;left:0;top:0;width:100%;height:auto;aspect-ratio:720/1704;display:block}
.egw .ti{position:absolute;left:0;right:0;top:106cqw;font:400 15.5cqw/.8 EggPx,monospace;text-align:center;text-shadow:0 .055em 0 #c8323c,0 .11em 0 #1c0a18,.055em 0 0 #1c0a18,-.055em 0 0 #1c0a18,0 -.055em 0 #1c0a18,.055em .07em 0 #1c0a18,-.055em .07em 0 #1c0a18}.egw .ti span{white-space:nowrap}.egw.l .tl i{position:absolute;left:50%;transform:translateX(-50%);bottom:7cqw;margin:0;font-size:clamp(17px,7.4cqw,28px);padding:.55em 1.3em;visibility:hidden}
@container (max-aspect-ratio:100/148){.egw .ti{top:108cqw;font-size:21.5cqw}.egw .ti span{display:block}}@container (max-aspect-ratio:100/178){.egw.l .tl i{visibility:visible}}
.egw.r a{background:url(egg-t.webp) center top/100% auto;image-rendering:pixelated}
.egw.r .sm{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 24px}
.egw .tx{display:flex;flex-direction:column;align-items:flex-start;gap:7px;min-width:0;flex:1}.egw strong{font-size:27px;line-height:1.14;font-weight:900;text-shadow:0 2px 0 #1c0a18;text-wrap:balance}
.egw em{font-style:normal;font-weight:700;font-size:18.5px;line-height:1.28;text-shadow:0 1px 0 #1c0a18;text-wrap:balance}
.egw i{font-style:normal;font-weight:900;font-size:20px;line-height:1.3;background:#b7f34a;color:#1c0a18;border-radius:9px;box-shadow:0 5px 0 #6f9a22;padding:10px 22px;margin:7px 0 5px;white-space:nowrap}.egw a:hover i{background:#cbff6b}
.egw .ft{--f:min(74px,calc((100cqh - 26px) / 3.1));flex:none;font:400 var(--f)/.72 EggPx,monospace;text-align:center;text-shadow:0 .055em 0 #c8323c,0 .11em 0 #1c0a18,.055em 0 0 #1c0a18,-.055em 0 0 #1c0a18,0 -.055em 0 #1c0a18,.055em .07em 0 #1c0a18,-.055em .07em 0 #1c0a18}.egw .ft span{display:block;height:.74em}
.egw.r .tl{display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;padding:22px 7cqw;text-align:center}.egw.r .tl .ft{--f:min(36cqw,calc(46cqh / 3.1))}.egw.r .tl .tx{flex:none;align-items:center;gap:3.4cqw;width:100%}
.egw.r .tl strong{font-size:clamp(20px,9.4cqw,36px)}.egw.r .tl em{font-size:clamp(15px,6.4cqw,24px)}.egw.r .tl i{font-size:clamp(17px,7.4cqw,28px);padding:.55em 1.3em;margin-top:.5em;white-space:normal}
@container (max-height:205px){.egw .sm em{display:none}.egw .sm i{margin:4px 0 5px;padding:7px 18px}}
@media(max-width:1879px){.egw.r .sm{padding:10px 18px;gap:8px}.egw .sm strong{font-size:22px}.egw .sm em{font-size:16px}.egw .sm i{font-size:17px;padding:8px 16px}.egw .sm .ft{--f:min(54px,calc((100cqh - 26px) / 3.1))}}
@media(max-width:1719px){.egw.l .sm{background-image:url(egg-q.webp)}}
@media(max-width:1619px){.egw.r .sm{padding:8px 14px}.egw .sm strong{font-size:19px}.egw .sm em{font-size:14.5px}.egw .sm i{font-size:15.5px;padding:7px 13px}.egw .sm .ft{--f:min(42px,calc((100cqh - 26px) / 3.1))}:lang(vi) .egw .sm strong{font-size:16.5px}:lang(vi) .egw .sm em{font-size:13px}:lang(vi) .egw .sm i{font-size:13px;padding:7px 10px;white-space:normal}}
@media(prefers-reduced-motion:reduce){.egw,.egw.big,.egw .sm,.egw .tl{transition:none}}
.egw a:focus-visible{outline:3px solid #8fd3ff;outline-offset:-3px}`;
{const s=document.createElement('style');s.textContent=CSS;document.head.append(s)}
const clip=(name,l)=>`<video muted loop playsinline preload="none" poster="egg-${name}-${l}.jpg?v=${V}" src="egg-${name}-${l}.mp4?v=${V}"></video>`;
const run=(v,on)=>{if(on&&!still){v.muted=true;v.play().catch(()=>{})}else v.pause()};
const SND={en:'Sound',es:'Sonido',pt:'Som',vi:'Âm thanh',ja:'音声','zh-Hans':'声音','zh-Hant':'聲音',ko:'소리'},ICON=on=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="${on?'M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11':'m17 9.5 5 5m0-5-5 5'}"/></svg>`;
const seen=()=>{try{return Date.now()-(+localStorage.getItem(KEY)||0)<DAYS*864e5}catch{return false}},mark=()=>{try{localStorage.setItem(KEY,Date.now())}catch{}};
let open=null;
self.eggPop=force=>{if(open||(!force&&seen()))return;if(!force)mark();
 const l=lang(),t=TXT[l],was=document.activeElement,d=document.createElement('div');
 d.className='egp';d.innerHTML=`<div class="egp-c" role="dialog" aria-modal="true" aria-labelledby="egp-h"><button class="egp-x" type="button" aria-label="${t[4]}">×</button><button class="egp-s" type="button" aria-pressed="false" aria-label="${SND[l]}">${ICON(0)}<span>${SND[l]}</span></button><div class="egp-v"><a href="${go('popup',wall())}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><video muted loop playsinline autoplay poster="egg-trailer-${l}.jpg?v=${V}" src="egg-trailer-${l}.mp4?v=${V}"></video></a></div><div class="egp-t"><small>✓ ${t[0]}</small><h2 id="egp-h">${t[1]}</h2><p>${t[2]}</p><a class="egp-g" href="${go('popup',wall())}" target="_blank" rel="noopener">${t[3]}</a><button class="egp-n" type="button">${t[4]}</button></div></div>`;
 // the site translates its own text and counts its own links: leave this box alone
 d.translate=false;d.setAttribute('data-egg','popup');
 const close=()=>{d.remove();open=null;removeEventListener('keydown',key,true);was?.focus?.({preventScroll:true})};
 const key=e=>{if(e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();close()}else if(e.key==='Tab'){const f=[...d.querySelectorAll('button,.egp-g')],i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}};
 count('egg/popup-shown');saw('popup');const pw=wall();
 d.addEventListener('click',e=>{if(e.target.closest('.egp-g,.egp-v a')){count('egg/popup-play');hit('popup',pw)}if(e.target===d||e.target.closest('.egp-x,.egp-n,.egp-g,.egp-v a'))setTimeout(close)});addEventListener('keydown',key,true);
 // a wallpaper open full screen hides everything outside it
 (document.fullscreenElement||[...document.querySelectorAll('dialog[open]')].pop()||document.body).append(d);open=d;const v=d.querySelector('video');v.muted=true;v.play().catch(()=>{});
 const s=d.querySelector('.egp-s');s.onclick=()=>{v.muted=!v.muted;if(!v.muted)v.currentTime=0;v.play().catch(()=>{});s.setAttribute('aria-pressed',!v.muted);s.querySelector('svg').outerHTML=ICON(!v.muted)};d.querySelector('.egp-g').focus({preventScroll:true})};
// (1) after a download. Once every DAYS days for the same person
if(EGG.popup)document.addEventListener('click',e=>{if(e.isTrusted&&e.target.closest?.('a[download],#dlboth'))setTimeout(()=>self.eggPop(),1500)},true);
if(location.hash==='#eggpop')self.eggPop(true);
// (2) beside the page on a wide PC, and (4) along the bottom on a phone: both below the big picture at the top.
// They can't be closed (Dayne's choice): only the pop-up can
if(EGG.sides||EGG.bar){const box=(c,name)=>{const d=document.createElement('div');d.className=c;d.translate=false;d.dataset.egg=name;document.body.append(d);return d},two=EGG.sides?[box('egs l','side'),box('egs r','side')]:[],bar=EGG.bar?box('egb','bar'):null;if(bar)document.body.classList.add('egb-pad');
 let past=false;
 const show=()=>{for(const d of two){d.classList.toggle('on',past);const v=d.querySelector('video');if(v&&getComputedStyle(d).display!=='none'){run(v,past);if(past)saw('side')}}if(past&&bar&&getComputedStyle(bar).display!=='none')saw('bar');bar?.classList.toggle('on',past)};
 const fill=()=>{const l=lang(),t=TXT[l];two.forEach((d,i)=>{const n='egg-tall-'+'lr'[i];d.innerHTML=`<a href="${go('side-'+'lr'[i])}" target="_blank" rel="noopener" aria-label="First to the Egg. ${TALL[l][i]} ${t[3]}"><video muted loop playsinline preload="none" poster="${n}.jpg" src="${n}.mp4"></video><span class="egx"><p>${TALL[l][i]}</p><em>${t[3]}</em></span></a>`});
  if(bar)bar.innerHTML=`<a href="${go('bar')}" target="_blank" rel="noopener"><img src="egg-bar.jpg" alt="" loading="lazy"><span><b>First to the Egg</b>${TALL[l][0]}</span><em>${t[3]}</em></a>`;show()};
 for(const d of bar?[...two,bar]:two)d.addEventListener('click',e=>{if(e.target.closest('a')){count('egg/'+d.dataset.egg+'-play');hit(d===bar?'bar':d===two[0]?'side-l':'side-r')}});
 // never over the big picture at the top; from there on they stay on screen all the way down
 const hero=document.querySelector('.hero');let due=0;const look=()=>{due=0;const t=two[0]&&getComputedStyle(two[0]).display!=='none'?two[0].getBoundingClientRect().top:innerHeight*.5,now=hero.getBoundingClientRect().bottom<=t;if(now!==past){past=now;show()}};addEventListener('scroll',()=>{due||=requestAnimationFrame(look)},{passive:true});addEventListener('resize',()=>{look();show()});new MutationObserver(fill).observe(root,{attributes:true,attributeFilter:['lang']});fill();look()}
// (3) the fifth card in the list, whenever it isn't being searched or filtered. The page redraws that list, so it's put back each time
if(EGG.card){const grid=document.getElementById('grid'),io=new IntersectionObserver(l=>l.forEach(x=>{run(x.target,x.isIntersecting);if(x.isIntersecting&&x.intersectionRatio>.4)saw('card')}),{rootMargin:'100px 0px',threshold:[0,.5]});let made=null,l0='';
 const put=()=>{const cards=grid.querySelectorAll(':scope>.card'),l=lang(),clr=document.getElementById('clr');if(cards.length<6||clr&&!clr.hidden){made?.remove();return}if(made&&l===l0&&made.parentNode===grid)return;
  if(!made||l!==l0){made?.remove();if(made)io.unobserve(made.querySelector('video'));l0=l;const t=TXT[l];made=document.createElement('a');made.className='egc';made.href=go('card');made.target='_blank';made.rel='noopener';made.translate=false;made.dataset.egg='card';made.innerHTML=`<span class="egm">${clip('card',l)}<span class="egk">${MINE[l]}</span></span><span class="egt"><span><b>First to the Egg</b><i>${t[2]}</i></span><em>${t[3]}</em></span>`;made.addEventListener('click',()=>{count('egg/card-play');hit('card')});io.observe(made.querySelector('video'))}
  cards[3].after(made)};
 new MutationObserver(put).observe(grid,{childList:true});new MutationObserver(put).observe(root,{attributes:true,attributeFilter:['lang']});put()}
// (5) beside an open wallpaper, like the two big ads in Dayne's picture. They start right below the picture, never on it, and stay on screen while scrolling
if(EGG.wall&&!root.classList.contains('app')){const DL={"en": ["Your wallpaper is downloading", "Play my game while you wait?"], "es": ["Tu fondo se está descargando", "¿Juegas a mi juego mientras esperas?"], "pt": ["Seu papel de parede está baixando", "Que tal jogar meu jogo enquanto espera?"], "vi": ["Hình nền của bạn đang tải xuống", "Chơi thử trò chơi của mình trong lúc chờ nhé?"], "ja": ["壁紙をダウンロード中です", "待っている間に、私のゲームで遊びませんか？"], "zh-Hans": ["壁纸正在下载", "等待时要不要玩玩我做的游戏？"], "zh-Hant": ["桌布正在下載", "等待時要不要玩玩我做的遊戲？"], "ko": ["배경화면을 다운로드하는 중입니다", "기다리는 동안 제 게임을 해 보실래요?"]};
 const lb=document.getElementById('lb'),rm=document.getElementById('room'),mk=c=>{const d=document.createElement('div');d.className='egw '+c;d.translate=false;d.dataset.egg='wallpaper';lb.append(d);d.addEventListener('click',e=>{if(e.target.closest('a')){count('egg/wallpaper-play');hit(at(c),wall())}});for(const k of['pointerdown','focusin'])d.addEventListener(k,()=>{const a=d.querySelector('a');if(a)a.href=go(at(c),wall())});return d},at=c=>'wall-'+c+(big?'-tall':''),L=mk('l'),R=mk('r');let dl=false,due=0,was=false,big=false,grew=false;
 const fill=()=>{const l=lang(),t=TXT[l],w=dl?DL[l]:[t[1],TALL[l][1]],a=x=>`<a href="${go('wall')}" target="_blank" rel="noopener" ${x}`,ft='<span class="ft" aria-hidden="true"><span>First</span><span>to</span><span>the</span><span>Egg</span></span>',tx=`<span class="tx"><strong>${w[0]}</strong><em>${w[1]}</em><i>${t[3]}</i></span>`;
  L.innerHTML=a('tabindex="-1" aria-hidden="true">')+'<span class="sm"></span><span class="tl"><video muted loop playsinline preload="none" poster="egg-wall.jpg" src="egg-wall.mp4"></video><span class="ti"><span>First to </span><span>the Egg</span></span><i>'+t[3]+'</i></span></a>';R.innerHTML=a('>')+`<span class="sm">${tx}${ft}</span><span class="tl" aria-hidden="true">${ft}${tx}</span></a>`;run(L.querySelector('video'),big)};
 // at the top they fill the space under the picture (at most 246 high); once somebody scrolls they grow upwards into tall ads, same width
 const place=()=>{due=0;const on=lb.classList.contains('open');if(on&&!was){dl=big=grew=false;fill()}was=on;const fit=on&&!lb.classList.contains('dual')&&innerWidth>=1520&&innerHeight>=480,free=innerHeight-16-Math.max(lb.querySelector('.lbh').getBoundingClientRect().bottom,rm.getBoundingClientRect().bottom)-17;
  for(const d of[L,R])d.classList.toggle('fit',fit&&free>=110);if(fit&&free>=110)saw('wall');if(!fit){if(big){big=false;run(L.querySelector('video'),false);for(const d of[L,R])d.classList.remove('big')}return}
  const w=L.offsetWidth,b=lb.scrollTop>24&&free>=w*1.25&&free>300;if(b!==big){big=b;run(L.querySelector('video'),b);for(const d of[L,R])d.classList.toggle('big',b);if(b&&!grew){grew=true;num.g++;saw('tall');count('egg/wallpaper-grew')}}
  const h=Math.round(big?Math.min(free,w*2.36):Math.min(246,free));for(const d of[L,R]){d.style.transitionDuration=h<d.offsetHeight?'0s':'';d.style.height=h+'px'}};
 const soon=()=>{due||=requestAnimationFrame(place)};lb.addEventListener('scroll',soon,{passive:true});addEventListener('resize',soon);new MutationObserver(soon).observe(lb,{attributes:true,attributeFilter:['class']});new ResizeObserver(soon).observe(rm);new MutationObserver(fill).observe(root,{attributes:true,attributeFilter:['lang']});
 document.addEventListener('click',e=>{if(e.isTrusted&&lb.contains(e.target)&&e.target.closest?.('a[download],#dlboth')){dl=true;fill()}},true);fill();place()}
})();
