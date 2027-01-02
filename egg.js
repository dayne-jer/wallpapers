// First to the Egg, on the wallpaper site: (1) a pop-up after a download, (2) a tall ad on each side on wide PC screens,
// (3) a card among the wallpapers, (4) a small bar at the bottom on phones. All in the visitor's language. Files: egg.js and egg-*.mp4 / egg-*.jpg.
// To switch any of them off, change true to false here:
const EGG={popup:true,sides:true,card:true,bar:true};
(()=>{
const GAME='https://firsttotheegg.io',DAYS=14,KEY='eggpop',root=document.documentElement,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lang=()=>TXT[root.lang]?root.lang:'en',count=p=>{try{goatcounter.count({path:p,title:p,event:true})}catch{}};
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
.egp *{box-sizing:border-box}.egp-c{position:relative;display:flex;width:min(680px,100%);max-height:calc(100dvh - 32px);overflow:auto;border-radius:16px;background:#1c0a18;color:#fff1dc;box-shadow:0 20px 70px #000a;animation:egu .25s}
.egp-v{position:relative;flex:none;width:270px;aspect-ratio:9/16;display:block;background:#4b1030}.egp-v video{width:100%;height:100%;object-fit:cover;display:block}
.egp-v a{display:block;height:100%}.egp-s{position:absolute;left:8px;bottom:8px;width:44px;height:44px;border:0;border-radius:50%;background:#1c0a18d9;color:#fff1dc;display:grid;place-items:center;cursor:pointer}
.egp-t{flex:1;min-width:0;padding:34px 30px 26px;display:flex;flex-direction:column;justify-content:center;gap:12px}
.egp-t small{font-size:14px;color:#d9b9c6}.egp-t h2{margin:0;font-size:32px;line-height:1.12;color:#ffd35c;text-wrap:balance}.egp-t p{margin:0 0 8px;font-size:17px;line-height:1.5}
.egp-g{display:flex;align-items:center;justify-content:center;min-height:54px;padding:8px 22px;border-radius:10px;background:#b8f04a;color:#1c0a18!important;font-size:20px;font-weight:700;text-decoration:none!important}.egp-g:hover{background:#cbff5e}
.egp-n{min-height:44px;border:0;background:none;color:#d9b9c6;font:inherit;font-size:16px;cursor:pointer}.egp-n:hover{color:#fff}
.egp-x{position:absolute;right:8px;top:8px;width:44px;height:44px;border:0;border-radius:50%;background:#1c0a18cc;color:#fff1dc;font:26px/1 system-ui;cursor:pointer;z-index:1}
.egp :focus-visible{outline:3px solid #8fd3ff;outline-offset:2px}
@media(max-width:600px){.egp-c{flex-direction:column;max-width:360px}.egp-v{width:100%;aspect-ratio:auto;height:min(46dvh,400px)}.egp-v video{object-fit:contain}.egp-t{padding:18px 20px 10px;gap:8px;text-align:center}.egp-t h2{font-size:26px}.egp-t p{font-size:16px;margin:0 0 4px}}
@media(max-width:600px) and (max-height:640px){.egp-v{height:34dvh}}@keyframes egf{from{opacity:0}}@keyframes egu{from{transform:translateY(18px)}}@media(prefers-reduced-motion:reduce){.egp,.egp-c{animation:none}}
.egs{--w:min(224px,calc((100vw - var(--egw)) / 2 - 30px),calc((100vh - 130px) / 3));position:fixed;z-index:5;top:calc(50% + 33px);width:var(--w);height:calc(var(--w) * 3);container-type:inline-size;transform:translateY(-50%);border-radius:12px;overflow:hidden;background:#d2664f;box-shadow:0 10px 40px #0008;opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s}
.egs.on{opacity:1;visibility:visible}.egs.l{left:max(8px,calc(((100vw - var(--egw)) / 2 - 8px - var(--w)) / 2))}.egs.r{right:max(8px,calc(((100vw - var(--egw)) / 2 - 8px - var(--w)) / 2))}
.egs a{display:block;position:absolute;inset:0;color:#fff1dc!important;text-decoration:none!important}.egs video{display:block;width:100%;height:100%;object-fit:cover}
.egs .egx{position:absolute;left:5%;right:5%;bottom:3.4%;display:flex;flex-direction:column;align-items:center;gap:7.5cqw;text-align:center}.egs p{margin:0;font-size:8cqw;line-height:1.32;font-weight:700;text-shadow:0 2px 0 #1c0a18;text-wrap:balance}
.egs em{padding:5.5cqw 9.5cqw 6cqw;border-radius:2.7cqw;background:#b8f04a;box-shadow:0 1.8cqw 0 #6b9a23;color:#1c0a18;font-style:normal;font-weight:800;font-size:8.8cqw;line-height:1.15;margin-bottom:1.8cqw}.egs a:hover em{background:#cbff5e}
.egs button,.egb button{position:absolute;right:6px;top:6px;width:24px;height:24px;padding:0;border:0;border-radius:50%;background:#3a2018e0;color:#fff1dc;font:17px/22px system-ui;cursor:pointer}
:root{--egw:1168px}@media(min-width:1600px){:root{--egw:1328px}}@media(max-width:1529px),(min-width:1600px) and (max-width:1699px),(max-height:520px){.egs{display:none}}
.egb{display:none}@media(max-width:760px){.egb{display:block;position:fixed;z-index:5;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));border-radius:12px;background:#d05f4e;color:#fff1dc;box-shadow:0 8px 30px #000a;transform:translateY(150%);visibility:hidden;transition:transform .3s,visibility .3s}.egb.on{transform:none;visibility:visible}}
.egb a{display:flex;align-items:center;gap:10px;min-height:68px;padding:8px 46px 8px 8px;color:#fff1dc!important;text-decoration:none!important}.egb img{flex:none;width:66px;height:48px;border-radius:6px;object-fit:cover}.egb span{flex:1;min-width:0;font-size:13px;line-height:1.3}.egb b{display:block;font-size:16px;line-height:1.25}
.egb em{flex:none;max-width:34%;padding:10px 12px;border-radius:7px;background:#b8f04a;box-shadow:0 3px 0 #6b9a23;color:#1c0a18;font-style:normal;font-weight:800;font-size:14px;line-height:1.15;text-align:center}.egb button{right:2px;top:50%;width:44px;height:44px;margin-top:-22px;background:none;font-size:0}.egb button::before{content:'×';display:block;width:24px;height:24px;margin:auto;border-radius:50%;background:#3a2018;font:17px/23px system-ui}
@media(max-width:350px){.egb img{display:none}}@media(prefers-reduced-motion:reduce){.egs,.egb{transition:none}}
.egc{position:relative;display:block;border-radius:16px;overflow:hidden;background:#1c0a18;color:#fff1dc!important;text-decoration:none!important;transition:transform .25s,box-shadow .25s}
.egc .egm{display:block;position:relative;aspect-ratio:16/9;background:#26103a}.egc video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.egc .egk{position:absolute;left:10px;bottom:10px;padding:3px 10px;border-radius:99px;background:#b8f04a;color:#1c0a18;font-size:13px;font-weight:700;line-height:1.5}
.egc .egt{display:flex;gap:12px;align-items:center;padding:12px 14px 14px 16px}.egc .egt>span{flex:1;min-width:0}.egc b{display:block;font-size:18px;line-height:1.25;color:#ffd35c}.egc i{display:block;margin-top:4px;font-style:normal;font-size:14px;line-height:1.45;color:#d9b9c6}
.egc .egt>em{flex:none;max-width:42%;padding:9px 14px;border-radius:10px;background:#b8f04a;color:#1c0a18;font-style:normal;font-weight:700;font-size:15px;line-height:1.2;text-align:center}
.egs a:focus-visible,.egs button:focus-visible,.egb a:focus-visible,.egb button:focus-visible,.egc:focus-visible{outline:3px solid #8fd3ff;outline-offset:2px}@media(hover:hover){.egc:hover{transform:translateY(-4px);box-shadow:0 18px 50px #0008,0 0 0 1px #b8f04a88}}`;
{const s=document.createElement('style');s.textContent=CSS;document.head.append(s)}
const clip=(name,l)=>`<video muted loop playsinline preload="none" poster="egg-${name}-${l}.jpg" src="egg-${name}-${l}.mp4"></video>`;
const run=(v,on)=>{if(on&&!still){v.muted=true;v.play().catch(()=>{})}else v.pause()};
const SND={en:'Sound',es:'Sonido',pt:'Som',vi:'Âm thanh',ja:'音声','zh-Hans':'声音','zh-Hant':'聲音',ko:'소리'},ICON=on=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="${on?'M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11':'m17 9.5 5 5m0-5-5 5'}"/></svg>`;
const seen=()=>{try{return Date.now()-(+localStorage.getItem(KEY)||0)<DAYS*864e5}catch{return false}},mark=()=>{try{localStorage.setItem(KEY,Date.now())}catch{}};
let open=null;
self.eggPop=force=>{if(open||(!force&&seen()))return;if(!force)mark();
 const l=lang(),t=TXT[l],was=document.activeElement,d=document.createElement('div');
 d.className='egp';d.innerHTML=`<div class="egp-c" role="dialog" aria-modal="true" aria-labelledby="egp-h"><button class="egp-x" type="button" aria-label="${t[4]}">×</button><div class="egp-v"><a href="${GAME}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><video muted loop playsinline autoplay poster="egg-trailer-${l}.jpg" src="egg-trailer-${l}.mp4"></video></a><button class="egp-s" type="button" aria-pressed="false" aria-label="${SND[l]}" title="${SND[l]}">${ICON(0)}</button></div><div class="egp-t"><small>✓ ${t[0]}</small><h2 id="egp-h">${t[1]}</h2><p>${t[2]}</p><a class="egp-g" href="${GAME}" target="_blank" rel="noopener">${t[3]}</a><button class="egp-n" type="button">${t[4]}</button></div></div>`;
 // the site translates its own text and counts its own links: leave this box alone
 d.translate=false;d.setAttribute('data-egg','popup');
 const close=()=>{d.remove();open=null;removeEventListener('keydown',key,true);was?.focus?.({preventScroll:true})};
 const key=e=>{if(e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();close()}else if(e.key==='Tab'){const f=[...d.querySelectorAll('button,.egp-g')],i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}};
 count('egg/popup-shown');
 d.addEventListener('click',e=>{if(e.target.closest('.egp-g,.egp-v a'))count('egg/popup-play');if(e.target===d||e.target.closest('.egp-x,.egp-n,.egp-g,.egp-v a'))setTimeout(close)});addEventListener('keydown',key,true);
 // a wallpaper open full screen hides everything outside it
 (document.fullscreenElement||[...document.querySelectorAll('dialog[open]')].pop()||document.body).append(d);open=d;const v=d.querySelector('video');v.muted=true;v.play().catch(()=>{});
 const s=d.querySelector('.egp-s');s.onclick=()=>{v.muted=!v.muted;if(!v.muted)v.currentTime=0;v.play().catch(()=>{});s.setAttribute('aria-pressed',!v.muted);s.innerHTML=ICON(!v.muted)};d.querySelector('.egp-g').focus({preventScroll:true})};
// (1) after a download. Once every DAYS days for the same person
if(EGG.popup)document.addEventListener('click',e=>{if(e.isTrusted&&e.target.closest?.('a[download],#dlboth'))setTimeout(()=>self.eggPop(),1500)},true);
if(location.hash==='#eggpop')self.eggPop(true);
// (2) beside the page on a wide PC, and (4) along the bottom on a phone: both below the big picture at the top.
// Closing one keeps it away for DAYS days
if(EGG.sides||EGG.bar){const box=(c,name)=>{const d=document.createElement('div');d.className=c;d.translate=false;d.dataset.egg=name;document.body.append(d);return d},two=EGG.sides?[box('egs l','side'),box('egs r','side')]:[],bar=EGG.bar?box('egb','bar'):null;
 const off=k=>{try{return Date.now()-(+localStorage.getItem(k)||0)<DAYS*864e5}catch{return false}};let past=false;const shut={side:off('eggside'),bar:off('eggbar')};
 const show=()=>{for(const d of two){d.classList.toggle('on',past&&!shut.side);const v=d.querySelector('video');if(v&&getComputedStyle(d).display!=='none')run(v,past&&!shut.side)}bar?.classList.toggle('on',past&&!shut.bar)};
 const fill=()=>{const l=lang(),t=TXT[l],x=`<button type="button" aria-label="${t[4]}">×</button>`;two.forEach((d,i)=>{const n='egg-tall-'+'lr'[i];d.innerHTML=`<a href="${GAME}" target="_blank" rel="noopener" aria-label="First to the Egg. ${TALL[l][i]} ${t[3]}"><video muted loop playsinline preload="none" poster="${n}.jpg" src="${n}.mp4"></video><span class="egx"><p>${TALL[l][i]}</p><em>${t[3]}</em></span></a>${x}`});
  if(bar)bar.innerHTML=`<a href="${GAME}" target="_blank" rel="noopener"><img src="egg-bar.jpg" alt="" loading="lazy"><span><b>First to the Egg</b>${TALL[l][0]}</span><em>${t[3]}</em></a>${x}`;show()};
 for(const d of bar?[...two,bar]:two)d.addEventListener('click',e=>{const k=d.dataset.egg;if(e.target.closest('button')){shut[k]=true;try{localStorage.setItem('egg'+k,Date.now())}catch{}show()}else if(e.target.closest('a'))count('egg/'+k+'-play')});
 // never over the big picture at the top; from there on they stay on screen all the way down
 const hero=document.querySelector('.hero');let due=0;const look=()=>{due=0;const t=two[0]&&getComputedStyle(two[0]).display!=='none'?two[0].getBoundingClientRect().top:innerHeight*.5,now=hero.getBoundingClientRect().bottom<=t;if(now!==past){past=now;show()}};addEventListener('scroll',()=>{due||=requestAnimationFrame(look)},{passive:true});addEventListener('resize',()=>{look();show()});new MutationObserver(fill).observe(root,{attributes:true,attributeFilter:['lang']});fill();look()}
// (3) the fifth card in the list, whenever it isn't being searched or filtered. The page redraws that list, so it's put back each time
if(EGG.card){const grid=document.getElementById('grid'),io=new IntersectionObserver(l=>l.forEach(x=>run(x.target,x.isIntersecting)),{rootMargin:'100px 0px'});let made=null,l0='';
 const put=()=>{const cards=grid.querySelectorAll(':scope>.card'),l=lang(),clr=document.getElementById('clr');if(cards.length<6||clr&&!clr.hidden){made?.remove();return}if(made&&l===l0&&made.parentNode===grid)return;
  if(!made||l!==l0){made?.remove();if(made)io.unobserve(made.querySelector('video'));l0=l;const t=TXT[l];made=document.createElement('a');made.className='egc';made.href=GAME;made.target='_blank';made.rel='noopener';made.translate=false;made.dataset.egg='card';made.innerHTML=`<span class="egm">${clip('card',l)}<span class="egk">${MINE[l]}</span></span><span class="egt"><span><b>First to the Egg</b><i>${t[2]}</i></span><em>${t[3]}</em></span>`;made.addEventListener('click',()=>count('egg/card-play'));io.observe(made.querySelector('video'))}
  cards[3].after(made)};
 new MutationObserver(put).observe(grid,{childList:true});new MutationObserver(put).observe(root,{attributes:true,attributeFilter:['lang']});put()}
})();
