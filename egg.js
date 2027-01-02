// First to the Egg, on the wallpaper site: (1) a pop-up after a download, (2) an ad on each side on wide PC screens,
// (3) a card among the wallpapers. All in the visitor's language. Files: egg.js and egg-*.mp4 / egg-*.jpg.
// To switch any of them off, change true to false here:
const EGG={popup:true,sides:true,card:true};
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
.egs{position:fixed;z-index:5;top:50%;width:min(180px,calc((100vw - var(--egw)) / 2 - 42px));aspect-ratio:1/2;transform:translateY(-50%);border-radius:12px;overflow:hidden;box-shadow:0 10px 40px #0008;opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s}
.egs.on{opacity:1;visibility:visible}.egs.l{left:14px}.egs.r{right:14px}.egs a,.egs video{display:block;width:100%;height:100%}.egs video{object-fit:cover}
.egs button{position:absolute;right:0;top:0;width:24px;height:22px;border:0;border-radius:0 0 0 8px;background:#1c0a18cc;color:#fff1dc;font:17px/1 system-ui;cursor:pointer}
.egs a:hover{filter:brightness(1.08)}:root{--egw:1168px}@media(min-width:1600px){:root{--egw:1328px}}
@media(max-width:1529px),(min-width:1600px) and (max-width:1719px),(max-height:520px){.egs{display:none}}
.egc{position:relative;display:block;border-radius:16px;overflow:hidden;background:#1c0a18;color:#fff1dc!important;text-decoration:none!important;transition:transform .25s,box-shadow .25s}
.egc .egm{display:block;position:relative;aspect-ratio:16/9;background:#26103a}.egc video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.egc .egk{position:absolute;left:10px;bottom:10px;padding:3px 10px;border-radius:99px;background:#b8f04a;color:#1c0a18;font-size:13px;font-weight:700;line-height:1.5}
.egc .egt{display:flex;gap:12px;align-items:center;padding:12px 14px 14px 16px}.egc .egt>span{flex:1;min-width:0}.egc b{display:block;font-size:18px;line-height:1.25;color:#ffd35c}.egc i{display:block;margin-top:4px;font-style:normal;font-size:14px;line-height:1.45;color:#d9b9c6}
.egc .egt>em{flex:none;max-width:42%;padding:9px 14px;border-radius:10px;background:#b8f04a;color:#1c0a18;font-style:normal;font-weight:700;font-size:15px;line-height:1.2;text-align:center}
.egs a:focus-visible,.egs button:focus-visible,.egc:focus-visible{outline:3px solid #8fd3ff;outline-offset:2px}@media(hover:hover){.egc:hover{transform:translateY(-4px);box-shadow:0 18px 50px #0008,0 0 0 1px #b8f04a88}}`;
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
// (2) beside the page, below the big picture at the top, where there's room next to the wallpapers
if(EGG.sides){const hero=document.querySelector('.hero'),two=['l','r'].map(side=>{const d=document.createElement('div');d.className='egs '+side;d.translate=false;d.dataset.egg='side';document.body.append(d);return d});
 let past=false,closed=false;try{closed=Date.now()-(+localStorage.getItem('eggside')||0)<DAYS*864e5}catch{}
 const fill=()=>{for(const d of two)d.innerHTML=`<a href="${GAME}" target="_blank" rel="noopener" aria-label="First to the Egg. ${TXT[lang()][3]}">${clip('side',lang())}</a><button type="button" aria-label="${TXT[lang()][4]}">×</button>`;show()};
 const show=()=>{for(const d of two){const on=past&&!closed;d.classList.toggle('on',on);const v=d.querySelector('video');if(v&&getComputedStyle(d).display!=='none')run(v,on)}};
 for(const d of two)d.addEventListener('click',e=>{if(e.target.closest('button')){closed=true;try{localStorage.setItem('eggside',Date.now())}catch{}show()}else if(e.target.closest('a'))count('egg/side-play')});
 new IntersectionObserver(([x])=>{past=!x.isIntersecting;show()},{rootMargin:'-35% 0px 0px'}).observe(hero);addEventListener('resize',show);new MutationObserver(fill).observe(root,{attributes:true,attributeFilter:['lang']});fill()}
// (3) the fifth card in the list, whenever it isn't being searched or filtered. The page redraws that list, so it's put back each time
if(EGG.card){const grid=document.getElementById('grid'),io=new IntersectionObserver(l=>l.forEach(x=>run(x.target,x.isIntersecting)),{rootMargin:'100px 0px'});let made=null,l0='';
 const put=()=>{const cards=grid.querySelectorAll(':scope>.card'),l=lang(),clr=document.getElementById('clr');if(cards.length<6||clr&&!clr.hidden){made?.remove();return}if(made&&l===l0&&made.parentNode===grid)return;
  if(!made||l!==l0){made?.remove();if(made)io.unobserve(made.querySelector('video'));l0=l;const t=TXT[l];made=document.createElement('a');made.className='egc';made.href=GAME;made.target='_blank';made.rel='noopener';made.translate=false;made.dataset.egg='card';made.innerHTML=`<span class="egm">${clip('card',l)}<span class="egk">${MINE[l]}</span></span><span class="egt"><span><b>First to the Egg</b><i>${t[2]}</i></span><em>${t[3]}</em></span>`;made.addEventListener('click',()=>count('egg/card-play'));io.observe(made.querySelector('video'))}
  cards[3].after(made)};
 new MutationObserver(put).observe(grid,{childList:true});new MutationObserver(put).observe(root,{attributes:true,attributeFilter:['lang']});put()}
})();
