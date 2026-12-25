/* Uygulama içi görüntülü arama ve sohbet (WebRTC).
   Görüntü, ses, mesaj, fotoğraf ve videolar iki telefon arasında doğrudan ve şifreli gider; hiçbir sunucuda saklanmaz.
   Firebase yalnızca bağlantıyı kurmak için gereken teknik bilgiyi (SDP) odada kısa süre taşır.
   Doğrudan bağlantı kurulamayan ağlarda (bazı mobil operatörler) TURN aktarma sunucusu kullanılır:
   window.TURN_API (Metered kimlik adresi) ya da window.TURN_SERVERS (firebase-config.js). Aktarılan veri de uçtan uca şifrelidir. */
(function(){
const BASE_ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}];
const CH=16000,PHOTO_MAX=2560,VIDEO_MAX=200*1024*1024,IMG_MAX=20*1024*1024;
const L={
 tr:{call:'Görüntülü',chat:'Sohbet',camOn:'Kamerayı aç',connecting:'Bağlanıyor…',connected:'Bağlandı',failed:'Bağlantı kurulamadı. Wi‑Fi\'ye geçmeyi dene.',
  typeMsg:'Mesaj yaz…',send:'Gönder',once:'Tek seferlik',photo:'Fotoğraf',video:'Video',media:'Fotoğraf / video',tapView:'Görmek için dokun (tek seferlik)',seen:'Görüldü',opened:'Açıldı ve silindi',
  noCam:'Kamera ya da mikrofon izni verilmedi.',tapSound:'Sesi açmak için dokun',close:'Kapat',empty:'Mesajlar sadece bu iki telefonda, uygulama kapanınca silinir.',
  mic:'Mikrofon',flip:'Çevir',end:'Kapat',mini:'Küçült',sending:'Gönderiliyor',receiving:'Geliyor',failedSend:'Gönderilemedi',
  tooBig:'Video çok büyük (en fazla 200 MB). Daha kısa bir video seç.',badFile:'Bu dosya açılamadı.',onlyFor:'Sadece sana',
  cam:'Kamera',full:'Tam ekran',unfull:'Küçült',set:'Ayarlar',camBusy:'Kamera başka bir uygulamada açık olabilir. Onu kapatıp yeniden dene.',noVid:'Kamera açılamadı, yalnızca ses gidiyor.',
  pWait:'{n} henüz kamerasını açmadı',pCam:'{n} kamerasını kapattı',pMic:'{n} mikrofonunu kapattı',
  setH:'Görüntülü ayarları',q:'Gönderdiğin kalite',qUhd:'4K',qMax:'1080p',qHd:'720p',qLow:'Az veri',use:'İkiniz için de geçerli. Saatte en fazla {n} GB gönderir, bir o kadar da alırsın.',self:'Kendi görüntün',selfN:'Normal',selfM:'Ayna',camMax:'Bu kamera en fazla {n} veriyor.',fit:'Karşı görüntü',cover:'Ekranı doldur',contain:'Tamamını göster',camSel:'Kamera',micSel:'Mikrofon',torch:'Flaş ışığı',on:'Açık',off:'Kapalı',
  sOut:'Giden',sIn:'Gelen',direct:'Doğrudan bağlantı',relay:'Aktarmalı bağlantı (kalite sınırlı)',task:'Görev penceresi',
  unsafe:'Bu bağlantı partnerinden gelmiyor olabilir, engellendi. Odadan çıkıp yeni oda kurun.',
  old:'Partnerinin uygulaması eski sürümde. O cihazda uygulamayı kapatıp açın, sonra yeni oda kurun.',slow:'Bağlantı uzun sürüyor. İkiniz de Wi‑Fi\'ye geçip yeniden deneyin.',retry:'Yeniden dene'},
 en:{call:'Video',chat:'Chat',camOn:'Turn camera on',connecting:'Connecting…',connected:'Connected',failed:'Could not connect. Try switching to Wi‑Fi.',
  typeMsg:'Type a message…',send:'Send',once:'View once',photo:'Photo',video:'Video',media:'Photo / video',tapView:'Tap to view (view once)',seen:'Seen',opened:'Opened and deleted',
  noCam:'Camera or microphone permission was not given.',tapSound:'Tap to turn sound on',close:'Close',empty:'Messages live only on these two phones and disappear when the app closes.',
  mic:'Mic',flip:'Flip',end:'End',mini:'Minimize',sending:'Sending',receiving:'Receiving',failedSend:'Not sent',
  tooBig:'Video is too large (max 200 MB). Pick a shorter one.',badFile:'This file could not be opened.',onlyFor:'Only for you',
  cam:'Camera',full:'Full screen',unfull:'Shrink',set:'Settings',camBusy:'The camera may be open in another app. Close it and try again.',noVid:'Camera could not start, sending audio only.',
  pWait:'{n} has not turned the camera on yet',pCam:'{n} turned the camera off',pMic:'{n} is muted',
  setH:'Video settings',q:'Quality you send',qUhd:'4K',qMax:'1080p',qHd:'720p',qLow:'Save data',use:'Applies to both of you. Sends up to {n} GB per hour and receives as much.',self:'Your own video',selfN:'Normal',selfM:'Mirror',camMax:'This camera gives {n} at most.',fit:'Partner video',cover:'Fill screen',contain:'Show all',camSel:'Camera',micSel:'Microphone',torch:'Flashlight',on:'On',off:'Off',
  sOut:'Sending',sIn:'Receiving',direct:'Direct connection',relay:'Relayed connection (limited quality)',task:'Task window',
  unsafe:'This connection may not come from your partner, so it was blocked. Leave and create a new room.',
  old:'Your partner has an old version of the app. Close and reopen it there, then create a new room.',slow:'Connecting is taking long. Both of you switch to Wi‑Fi and try again.',retry:'Try again'}
};
const tx=k=>((L[(typeof LANG!=='undefined'&&LANG)||'tr']||L.tr)[k]);
const uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36);
const fid=()=>(uid()+uid()).replace(/[^a-z0-9]/g,'').slice(0,16).padEnd(16,'0');
const R=window.RTC={pc:null,dc:null,code:null,seat:0,mode:null,offerId:null,answeredId:null,hiSeen:null,local:null,msgs:[],unread:0,gen:0,
 incoming:{},status:'idle',partner:'',polite:false,makingOffer:false,front:true,camOn:false,micOn:true,videoOpen:false,chatOpen:false,mini:false,autoMini:false,miniPos:null,
 full:false,swap:false,corner:'br',peer:null,q:'uhd',mirror:false,tpos:'t',fullPref:true,fit:'cover',camId:null,micId:null,torch:false};
try{const o=JSON.parse(localStorage.getItem('tod_vc')||'{}');if(o.v===2&&['uhd','max','hd','low'].includes(o.q))R.q=o.q;R.mirror=o.mirror===true;R.fullPref=o.full!==false;if(o.tpos==='b')R.tpos='b';if(o.fit==='contain')R.fit='contain'}catch(e){}
const saveVc=()=>{try{localStorage.setItem('tod_vc',JSON.stringify({v:2,q:R.q,mirror:R.mirror,full:R.fullPref,tpos:R.tpos,fit:R.fit}))}catch(e){}};
/* Gönderilen görüntü (b = saniyede en fazla bit). Kamera, ağ ya da telefon yetişmezse tarayıcı kendiliğinden düşürür */
const Q={uhd:{w:3840,h:2160,b:16e6},max:{w:1920,h:1080,b:8e6},hd:{w:1280,h:720,b:3e6},low:{w:640,h:360,b:5e5}};
const gbh=q=>Q[q].b*3600/8/1e9;
const RELAY_MAX=2.5e6;   // aktarma sunucusunun aylık kotası çabuk bitmesin
const svg=d=>`<svg viewBox="0 0 24 24" style="fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round">${d}</svg>`;
const I={
 mic:svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>'),
 micOff:svg('<path d="M9 9v2a3 3 0 0 0 5 2.2M15 10.5V6a3 3 0 0 0-5.7-1.3M5.5 11.5a6.5 6.5 0 0 0 10.6 5M18.5 11.5a6 6 0 0 1-.4 2.2M12 18v3M4 4l16 16"/>'),
 cam:svg('<rect x="3" y="6.5" width="12" height="11" rx="2.5"/><path d="m15 10.5 6-3v9l-6-3"/>'),
 camOff:svg('<path d="M9.5 6.5h3A2.5 2.5 0 0 1 15 9v1.5l6-3v9l-3-1.5M15 15.5a2.5 2.5 0 0 1-2.5 2h-7A2.5 2.5 0 0 1 3 15V9a2.5 2.5 0 0 1 2-2.4M4 4l16 16"/>'),
 flip:svg('<path d="M4 11a8 8 0 0 1 14-4.5L20 8.5M20 4v4.5h-4.5M20 13a8 8 0 0 1-14 4.5L4 15.500M4 20v-4.500h4.500"/>'),
 chat:svg('<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/>'),
 full:svg('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
 unfull:svg('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),
 set:svg('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'),
 end:svg('<path d="M6 6l12 12M18 6 6 18"/>')};

/* ---------- TURN / ICE ---------- */
let iceCache=null,iceAt=0;
async function getIce(){
 let extra=Array.isArray(window.TURN_SERVERS)?window.TURN_SERVERS.slice():[];
 if(typeof window.TURN_API==='string'&&/^https:\/\//.test(window.TURN_API)){
  if(!iceCache||Date.now()-iceAt>3600e3){
   try{
    const ac=new AbortController(),t=setTimeout(()=>ac.abort(),4000);
    const r=await fetch(window.TURN_API,{signal:ac.signal,cache:'no-store'});clearTimeout(t);
    const j=await r.json();
    if(Array.isArray(j)){iceCache=j.filter(s=>s&&(typeof s.urls==='string'||Array.isArray(s.urls))).slice(0,6);iceAt=Date.now()}
   }catch(e){}
  }
  if(iceCache)extra=extra.concat(iceCache);
 }
 return BASE_ICE.concat(extra);
}
R.route=async function(){ // test/teşhis: seçili bağlantı türü (host/srflx/relay)
 if(!R.pc)return null;const st=await R.pc.getStats();let pair=null;
 st.forEach(s=>{if(s.type==='transport'&&s.selectedCandidatePairId)pair=st.get(s.selectedCandidatePairId)});
 if(!pair)st.forEach(s=>{if(s.type==='candidate-pair'&&s.nominated&&s.state==='succeeded')pair=s});
 if(!pair)return null;const lc=st.get(pair.localCandidateId),rc=st.get(pair.remoteCandidateId);
 return{local:lc&&lc.candidateType,remote:rc&&rc.candidateType};
};

/* ---------- arayüz (oyun ekranının dışında, yeniden çizimde kaybolmaz) ---------- */
function el(tag,attrs,html){const e=document.createElement(tag);for(const k in attrs||{})e.setAttribute(k,attrs[k]);if(html!=null)e.innerHTML=html;return e}
function escH(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
let ui=null;
const BIG='body.vc-on:not(.vc-mini)',FULL='body.vc-on.vc-full:not(.vc-mini)';
function buildUI(){
 if(ui)return ui;
 const css=el('style',{},`
 #rtcbar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom) + 12px);display:none;gap:10px;z-index:20}
 body.rtc-on #rtcbar{display:flex}
 body.rtc-on #app{padding-bottom:calc(env(safe-area-inset-bottom) + 84px)}
 #rtcbar button{white-space:nowrap;position:relative;display:flex;align-items:center;gap:8px;border:1px solid var(--line);background:var(--surf2);color:var(--txt);border-radius:99px;padding:12px 18px;font:600 15px inherit;font-family:inherit;box-shadow:0 6px 20px rgba(0,0,0,.4)}
 #rtcbar button.on{background:var(--acc);border-color:var(--acc);color:#fff}
 #rtcbar .badge{position:absolute;top:-4px;right:-4px;background:var(--acc);color:#fff;border-radius:99px;font-size:11px;min-width:18px;height:18px;display:grid;place-items:center;padding:0 5px}
 #rtcst{font-size:12px;color:var(--mut);align-self:center}
 #vc{position:fixed;top:0;left:0;width:100vw;height:62vh;background:#000;z-index:15;display:none;touch-action:none;overflow:hidden}
 body.vc-on #vc{display:block}
 ${BIG} #app{padding-top:calc(62vh + 6px)}
 ${BIG} #app .top{min-height:0}
 ${BIG} #app .top .pill{padding:3px 9px;font-size:11px}
 ${BIG} #app .top button{padding:2px 0}
 ${BIG} #app .who{margin:2px 0}
 ${BIG} #app .who .av{width:34px;height:34px;font-size:16px;border-width:2px}
 ${BIG} #app .who .nm{font-size:22px}
 ${BIG} #app .who .hearts svg{width:15px;height:15px}
 ${BIG} #app .lvrow{margin:2px 0}
 ${BIG} #app .lvrow .flames svg{width:16px;height:16px}
 ${BIG} #app .modebtn{padding:5px 10px;font-size:12px}
 ${BIG} #app .card{min-height:0;padding:14px 16px;margin:6px 0 8px;border-radius:18px}
 ${BIG} #app .card .kind{margin-bottom:6px;font-size:11px}
 ${BIG} #app .card .txt{font-size:18px;line-height:1.3}
 ${BIG} #app .card .wm,${BIG} #app .card .eico{display:none}
 ${BIG} #app .card.empty .txt{font-size:16px}
 ${BIG} #app .btn{padding:12px 14px;font-size:15px}
 ${BIG} #app .stack{gap:8px}
 ${BIG} #app .choose button{padding:12px 8px;font-size:16px;flex-direction:row;gap:8px}
 ${BIG} #app .choose button svg{width:22px;height:22px}
 ${BIG} #app .waitnote{margin:0 0 6px}
 ${BIG}.rtc-on #app{padding-bottom:calc(env(safe-area-inset-bottom) + 12px)}
 ${BIG} #rtcbar{display:none}
 body.vc-on.vc-mini #vc{top:auto;left:auto;right:12px;bottom:calc(env(safe-area-inset-bottom) + 80px);width:36vw;max-width:190px;height:auto;aspect-ratio:3/4;border-radius:18px;box-shadow:0 12px 34px rgba(0,0,0,.65);border:2px solid rgba(255,255,255,.25);z-index:33;cursor:pointer}
 body.vc-mini #vc .ctl,body.vc-mini #vc video.pip,body.vc-mini #vc .minb,body.vc-mini #vc .pst{display:none!important}
 body.vc-mini #vc .msg{font-size:12px;padding:8px}
 #vc .exp{display:none;position:absolute;top:6px;right:6px;width:26px;height:26px;border-radius:99px;background:rgba(0,0,0,.55);color:#fff;font-size:14px;place-items:center;pointer-events:none}
 body.vc-mini #vc .exp{display:grid}
 #vc .minb{position:absolute;z-index:3;top:calc(env(safe-area-inset-top) + 10px);left:10px;border:0;border-radius:99px;background:rgba(0,0,0,.55);color:#fff;font:600 13px inherit;font-family:inherit;padding:8px 12px}
 #vc video{background:#111}
 #vc video.me.mir{transform:scaleX(-1)}
 #vc video.hid{visibility:hidden}
 #vc video.big{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
 #vc.contain video.big{object-fit:contain;background:#000}
 #vc video.pip{position:absolute;z-index:2;width:27%;max-width:140px;aspect-ratio:3/4;object-fit:cover;border-radius:16px;box-shadow:0 0 0 1.5px rgba(255,255,255,.55),0 8px 24px rgba(0,0,0,.5);touch-action:none;cursor:pointer;animation:pipin .28s cubic-bezier(.2,.8,.2,1);transition:bottom .25s,top .25s}
 @keyframes pipin{from{opacity:0;scale:.7}to{opacity:1;scale:1}}
 #vc[data-c=br] .pip,#vc[data-c=tr] .pip{right:12px}#vc[data-c=bl] .pip,#vc[data-c=tl] .pip{left:12px}
 #vc[data-c=br] .pip,#vc[data-c=bl] .pip{bottom:calc(var(--sb) + 76px)}
 #vc[data-c=tr] .pip,#vc[data-c=tl] .pip{top:calc(env(safe-area-inset-top) + 54px)}
 #vc{--sb:0px}
 #vc .ctl{position:absolute;z-index:3;left:0;right:0;bottom:calc(var(--sb) + 12px);display:flex;justify-content:center;gap:7px;padding:0 10px;transition:opacity .25s,transform .25s}
 #vc .ctl button{position:relative;flex:0 1 48px;aspect-ratio:1;min-width:0;border:0;border-radius:50%;padding:0;display:grid;place-items:center;background:rgba(20,14,16,.58);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:#fff;transition:transform .12s,background .2s}
 #vc .ctl button:active{transform:scale(.9)}
 #vc .ctl svg{width:22px;height:22px}
 #vc .ctl button.off{background:#fff;color:#1a1114}
 #vc .ctl button.end{background:#e5484d}
 #vc .ctl .badge{position:absolute;top:-3px;right:-3px;background:var(--acc);color:#fff;border-radius:99px;font:700 11px/18px inherit;min-width:18px;height:18px;padding:0 5px}
 #vc .pst{position:absolute;z-index:3;top:calc(env(safe-area-inset-top) + 12px);right:12px;border-radius:99px;background:rgba(20,14,16,.58);color:#fff;font-size:12px;padding:7px 11px;display:none}
 #vc .pst.on{display:block}
 #app .vtog{display:none}
 ${FULL}{overflow:hidden}
 ${FULL} #vc{height:100vh;height:100dvh;--sb:env(safe-area-inset-bottom)}
 ${FULL} #vc .minb{display:none}
 ${FULL} #vc[data-c=tr] .pip,${FULL} #vc[data-c=tl] .pip{top:calc(env(safe-area-inset-top) + var(--vth,110px) + 20px)}
 ${FULL} #vc .pst{top:calc(env(safe-area-inset-top) + var(--vth,110px) + 20px)}
 ${FULL}.vc-idle #vc .ctl{opacity:0;transform:translateY(16px);pointer-events:none}
 ${FULL}.vc-idle #vc[data-c=br] .pip,${FULL}.vc-idle #vc[data-c=bl] .pip{bottom:calc(var(--sb) + 16px)}
 ${FULL} #app,${FULL}.rtc-on #app{position:fixed;z-index:16;top:calc(env(safe-area-inset-top) + 8px);left:10px;right:10px;max-width:460px;min-height:0;max-height:42vh;overflow-y:auto;margin:0 auto;padding:9px 12px;border-radius:22px;background:rgba(20,13,15,.52);-webkit-backdrop-filter:blur(18px) saturate(1.3);backdrop-filter:blur(18px) saturate(1.3);border:1px solid rgba(255,255,255,.14);box-shadow:0 10px 30px rgba(0,0,0,.35);animation:vtin .3s cubic-bezier(.2,.8,.2,1)}
 ${FULL}:not(.vt-scr) #app,${FULL} #app .who{touch-action:none}
 ${FULL} #app::before{content:'';display:block;width:34px;height:4px;border-radius:9px;background:rgba(255,255,255,.35);margin:-2px auto 6px}
 ${FULL}.vt-bot #app,${FULL}.vt-bot.rtc-on #app{top:auto;bottom:calc(env(safe-area-inset-bottom) + 72px)}
 ${FULL}.vt-bot #vc[data-c=tr] .pip,${FULL}.vt-bot #vc[data-c=tl] .pip,${FULL}.vt-bot #vc .pst{top:calc(env(safe-area-inset-top) + 12px)}
 ${FULL}.vt-bot #vc[data-c=br] .pip,${FULL}.vt-bot #vc[data-c=bl] .pip{bottom:calc(var(--sb) + var(--vth,110px) + 84px)}
 @keyframes vtin{from{opacity:.2;transform:translateY(-10px)}to{opacity:1;transform:none}}
 ${FULL} #app .top,${FULL} #app .spacer,${FULL} #app .flames,${FULL} #app .lvrow.act{display:none}
 ${FULL} #app .who{gap:9px;margin:0}
 ${FULL} #app .who .av{width:28px;height:28px;font-size:14px}
 ${FULL} #app .who .nm{font-size:17px;letter-spacing:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 ${FULL} #app .vtog{display:grid;place-items:center;border:0;background:rgba(255,255,255,.12);color:#fff;width:32px;height:32px;border-radius:50%;flex:0 0 auto;padding:0}
 ${FULL} #app .vtog svg{width:16px;height:16px;transform:rotate(180deg);transition:transform .25s}
 ${FULL} #app .lvrow{justify-content:center;margin:7px 0 0}
 ${FULL} #app .modebtn{background:rgba(255,255,255,.1);border-color:transparent}
 ${FULL} #app .card{background:none;border:0;border-radius:0;padding:0;margin:7px 2px 8px;animation:none;overflow:visible}
 ${FULL} #app .card .kind{margin-bottom:3px}
 ${FULL} #app .card .txt,${FULL} #app .card.empty .txt{font-size:16px;line-height:1.32;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.5)}
 ${FULL} #app .choose{gap:8px}
 ${FULL} #app .choose button{padding:10px 8px;font-size:15px;border-radius:14px;background:rgba(255,255,255,.1);border-color:transparent}
 ${FULL} #app .stack{flex-direction:row}
 ${FULL} #app .stack .btn{padding:10px 8px;font-size:14px;border-radius:14px;flex:1}
 ${FULL} #app .stack .btn:not(.main){background:rgba(255,255,255,.1);border-color:transparent}
 ${FULL} #app .timer{margin:0 0 8px}${FULL} #app .timer .big{font-size:26px}
 ${FULL} #app .waitnote{margin:0;font-size:13px;color:rgba(255,255,255,.75)}
 ${FULL}.vt-min #app .lvrow,${FULL}.vt-min #app .card,${FULL}.vt-min #app .choose,${FULL}.vt-min #app .stack,${FULL}.vt-min #app .waitnote{display:none}
 ${FULL}.vt-min #app .timer{margin:4px 0 0}
 ${FULL}.vt-min #app .vtog svg{transform:none}
 .vset h2{margin:0 0 2px;font-size:24px}
 .vset .lb{font-size:13px;color:var(--mut);margin:4px 2px -4px}
 .vset .sg{display:flex;gap:6px;background:var(--surf2);border-radius:16px;padding:4px}
 .vset .sg button{flex:1;border:0;border-radius:12px;background:none;color:var(--mut);font:600 14px inherit;font-family:inherit;padding:11px 6px}
 .vset .sg button.on{background:var(--acc);color:#fff}
 .vset select{width:100%;padding:13px;border-radius:14px;border:1px solid var(--line);background:var(--surf2);color:var(--txt);font:15px inherit;font-family:inherit}
 .vset .use{font-size:12px;color:var(--mut);text-align:center;margin:-4px 0 0}
 .vset .st{font-size:12px;color:var(--mut);line-height:1.6;text-align:center;font-variant-numeric:tabular-nums;min-height:38px}
 #vc .rty{pointer-events:auto;margin-top:12px;border:0;border-radius:99px;background:#fff;color:#1a1114;font:600 15px inherit;font-family:inherit;padding:11px 20px}
 #vc .msg{align-content:center;position:absolute;inset:0;z-index:1;display:grid;place-items:center;color:#fff;font-size:15px;text-align:center;padding:20px;pointer-events:none}
 #vc .tap{pointer-events:auto;background:rgba(0,0,0,.6);border:0;color:#fff;padding:12px 18px;border-radius:99px;font:600 15px inherit}
 #chat{position:fixed;inset:0;z-index:30;background:var(--bg);display:none;flex-direction:column;padding:calc(env(safe-area-inset-top) + 10px) 14px calc(env(safe-area-inset-bottom) + 10px)}
 body.chat-on #chat{display:flex}
 body.chat-on.vc-mini #vc{bottom:calc(env(safe-area-inset-bottom) + 76px)}
 #chat .hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
 #chat .hd b{font-family:var(--serif);font-size:22px}
 #chat .hd button{background:none;border:0;color:var(--mut);font:15px inherit;font-family:inherit;padding:8px}
 #chat .list{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding:6px 2px;-webkit-user-select:text;user-select:text}
 #chat .b{max-width:78%;padding:10px 13px;border-radius:18px;font-size:16px;line-height:1.35;word-wrap:break-word;white-space:pre-wrap}
 #chat .b.me{align-self:flex-end;background:var(--acc);color:#fff;border-bottom-right-radius:6px}
 #chat .b.th{align-self:flex-start;background:var(--surf2);border-bottom-left-radius:6px}
 #chat .b.med{padding:4px}
 #chat .b img,#chat .b video{display:block;max-width:100%;max-height:46vh;border-radius:14px;background:#000}
 #chat .b img{cursor:zoom-in}
 #chat .b .meta{font-size:11px;opacity:.8;margin:4px 6px 2px}
 #chat .b.lock{cursor:pointer;border:1px dashed var(--line);padding:12px 14px}
 #chat .empty{color:var(--mut);font-size:13px;text-align:center;margin:20px 10px}
 #chat .in{display:flex;gap:8px;align-items:center;margin-top:8px}
 #chat .in input[type=text]{flex:1;min-width:0;padding:13px;border-radius:99px}
 #chat .oncehint{font-size:12px;color:var(--acc);text-align:center;min-height:14px}
 #chat .in button,#chat .in label{flex:0 0 auto;border:1px solid var(--line);background:var(--surf);color:var(--txt);border-radius:99px;padding:12px 14px;font:600 14px inherit;font-family:inherit;white-space:nowrap}
 #chat .in label.on{background:var(--acc);border-color:var(--acc);color:#fff}
 #viewer{position:fixed;inset:0;background:rgba(0,0,0,0);z-index:40;display:none;align-items:center;justify-content:center;flex-direction:column;transition:background .22s;touch-action:none}
 #viewer.on{display:flex}
 #viewer.in{background:#000}
 #viewer .vb{position:relative;overflow:hidden;transform:scale(.82);opacity:0;transition:transform .24s cubic-bezier(.2,.8,.2,1),opacity .24s}
 #viewer.in .vb{transform:none;opacity:1}
 #viewer img,#viewer video{display:block;max-width:100vw;max-height:84vh;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}
 #viewer .wm{position:absolute;inset:0;pointer-events:none;overflow:hidden;display:flex;flex-wrap:wrap;align-content:space-around;justify-content:space-around;color:rgba(255,255,255,.16);font:700 15px/1 system-ui,sans-serif;transform:rotate(-24deg) scale(1.3)}
 #viewer .cd{color:#fff;font-size:15px;margin-top:10px;min-height:18px}
 #viewer .x{position:absolute;top:calc(env(safe-area-inset-top) + 12px);right:14px;border:0;border-radius:99px;background:rgba(255,255,255,.14);color:#fff;font-size:18px;width:40px;height:40px}
 `);
 document.head.appendChild(css);
 const bar=el('div',{id:'rtcbar'});
 bar.innerHTML=`<button id="rtcV"></button><button id="rtcC"></button><span id="rtcst"></span>`;
 const vc=el('div',{id:'vc'});
 vc.innerHTML=`<video class="r big" playsinline autoplay></video><video class="l me pip" playsinline autoplay muted></video><div class="msg"></div><span class="exp">⤢</span>
  <button class="minb" data-a="mini"></button>
  <div class="ctl">${["mic","cam","flip","chat","full","set","end"].map(a=>`<button data-a="${a}"></button>`).join("")}</div><span class="pst"></span>`;
 vc.dataset.c=R.corner;
 const chat=el('div',{id:'chat'});
 chat.innerHTML=`<div class="hd"><b></b><button data-a="close"></button></div><div class="list"></div>
  <div class="oncehint"></div><div class="in"><label data-a="pic"><input type="file" accept="image/*,video/*" style="display:none"><span></span></label><label data-a="once"></label>
  <input type="text" maxlength="1000" enterkeyhint="send"><button data-a="send"></button></div>`;
 const viewer=el('div',{id:'viewer'});
 document.body.append(vc,bar,chat,viewer);
 ui={bar,vc,chat,viewer,rv:vc.querySelector('video.r'),lv:vc.querySelector('video.l'),pst:vc.querySelector('.pst'),vmsg:vc.querySelector('.msg'),nodes:new Map()};
 ui.rv.addEventListener('playing',()=>{const t=ui.vmsg.querySelector('.tap');if(t)ui.vmsg.innerHTML='';drawBar()});
 bar.querySelector('#rtcV').onclick=()=>toggleVideo();
 bar.querySelector('#rtcC').onclick=()=>openChat(true);
 vc.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;wakeCtl();
  ({mic:toggleMic,cam:toggleCam,flip:flipCam,end:endVideo,mini:()=>setMini(true),chat:()=>openChat(true),full:()=>setFull(!R.full),set:openSettings})[a]()});
 initDrag(vc);initPip(ui.rv);initPip(ui.lv);
 const app=document.getElementById('app');
 document.body.classList.toggle('vt-bot',R.tpos==='b');if(app)initTaskDrag(app);
 if(app&&window.ResizeObserver)new ResizeObserver(()=>{if(!R.full||R.mini)return;document.body.style.setProperty('--vth',app.offsetHeight+'px');document.body.classList.toggle('vt-scr',app.scrollHeight>app.clientHeight+2)}).observe(app);
 document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&R.fsApi){R.fsApi=false;setFull(false)}});
 chat.querySelector('[data-a=close]').onclick=()=>openChat(false);
 chat.querySelector('[data-a=send]').onclick=sendText;
 chat.querySelector('input[type=text]').addEventListener('keydown',e=>{if(e.key==='Enter')sendText()});
 const once=chat.querySelector('[data-a=once]');once.onclick=()=>{R.onceOn=!R.onceOn;drawChat()};
 chat.querySelector('input[type=file]').onchange=e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(f)sendMedia(f)};
 return ui;
}

/* ---------- YouTube tarzı küçülen pencere ---------- */
function morph(fn){
 const v=ui.vc,a=v.getBoundingClientRect();fn();const b=v.getBoundingClientRect();
 if(!a.width||!b.width){return}
 v.style.transition='none';v.style.transformOrigin='0 0';
 v.style.transform=`translate(${a.left-b.left}px,${a.top-b.top}px) scale(${a.width/b.width},${a.height/b.height})`;
 v.getBoundingClientRect();
 v.style.transition='transform .3s cubic-bezier(.2,.8,.2,1)';v.style.transform='';
 setTimeout(()=>{v.style.transition='';v.style.transformOrigin=''},340);
}
function placeMini(){
 const v=ui.vc;
 if(R.mini&&R.miniPos){v.style.left=R.miniPos.x+'px';v.style.top=R.miniPos.y+'px';v.style.right='auto';v.style.bottom='auto'}
 else{v.style.left=v.style.top=v.style.right=v.style.bottom=''}
}
function setMini(on,auto){
 if(!R.videoOpen||R.mini===on)return;
 if(on)setSwap(false);
 R.autoMini=!!(on&&auto);
 morph(()=>{R.mini=on;document.body.classList.toggle('vc-mini',on);placeMini()});
 if(!on)window.scrollTo(0,0);
 drawBar();
}
R.setMini=setMini;
/* Tam ekran: görüntü bütün ekranı kaplar, oyun üstte küçük bir pencerede kalır */
function setFull(on,auto){
 if(R.full===on||(on&&!R.videoOpen))return;
 if(!auto){R.fullPref=on;saveVc()}
 morph(()=>{R.full=on;document.body.classList.toggle('vc-full',on)});
 const de=document.documentElement,alone=navigator.standalone||matchMedia('(display-mode: standalone)').matches;
 if(on&&!auto&&!alone&&de.requestFullscreen)de.requestFullscreen().then(()=>{if(R.full)R.fsApi=true;else document.exitFullscreen().catch(()=>{})}).catch(()=>{});
 else if(!on&&R.fsApi){R.fsApi=false;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
 window.scrollTo(0,0);wakeCtl();drawBar();
}
R.setFull=setFull;
/* Tam ekranda düğmeler birkaç saniye sonra kaybolur, dokununca geri gelir */
let idleT=null;
function wakeCtl(){
 clearTimeout(idleT);document.body.classList.remove('vc-idle');
 if(R.full&&R.videoOpen)idleT=setTimeout(()=>{if(R.full&&!R.mini&&hasRemote()&&!document.querySelector('.modal'))document.body.classList.add('vc-idle')},5000);
}
function taskMin(on){
 const app=document.getElementById('app'),b=document.body;if(b.classList.contains('vt-min')===on)return;
 const h0=app.offsetHeight;b.classList.toggle('vt-min',on);const h1=app.offsetHeight;
 if(R.full&&!R.mini&&app.animate)app.animate([{height:h0+'px',overflow:'hidden'},{height:h1+'px',overflow:'hidden'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'});
}
/* Tam ekranda görev penceresi sürüklenerek ekranın üstüne ya da altına alınır */
function initTaskDrag(app){
 let d=null;
 app.addEventListener('pointerdown',e=>{
  if(!R.full||R.mini||!R.videoOpen||e.target.closest('button,select,input,[onclick]'))return;
  if(document.body.classList.contains('vt-scr')&&!e.target.closest('.who'))return;   // uzun görev kaydırılabilsin
  d={y:e.clientY,id:e.pointerId,moved:false};try{app.setPointerCapture(e.pointerId)}catch(x){}
 });
 app.addEventListener('pointermove',e=>{
  if(!d||e.pointerId!==d.id)return;const dy=e.clientY-d.y;if(Math.abs(dy)>8)d.moved=true;if(d.moved)app.style.translate='0 '+dy+'px';
 });
 const up=e=>{
  if(!d||e.pointerId!==d.id)return;const moved=d.moved;d=null;wakeCtl();if(!moved)return;
  const a=app.getBoundingClientRect();
  if(e.type==='pointerup'){R.tpos=a.top+a.height/2>innerHeight/2?'b':'t';saveVc()}
  app.style.translate='';document.body.classList.toggle('vt-bot',R.tpos==='b');const b=app.getBoundingClientRect();
  if(app.animate)app.animate([{translate:'0 '+(a.top-b.top)+'px'},{translate:'0 0'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'});
 };
 app.addEventListener('pointerup',up);app.addEventListener('pointercancel',up);
 app.addEventListener('touchmove',e=>{if(d&&e.cancelable)e.preventDefault()},{passive:false});   // yoksa hızlı bırakınca tarayıcı kaydırma sanıp sonraki dokunuşu yutar
}
R.toggleTask=()=>taskMin(!document.body.classList.contains('vt-min'));
R.gameChanged=k=>{if(k!==R._gk){R._gk=k;document.body.classList.remove('vt-min')}};   // yeni sıra ya da görev gelince pencere açılır
/* Küçük pencereye dokununca iki görüntü yer değiştirir */
function setSwap(on){
 on=!!on&&!!ui&&R.camOn;if(R.swap===on||!ui)return;R.swap=on;
 ui.rv.classList.toggle('big',!on);ui.rv.classList.toggle('pip',on);ui.lv.classList.toggle('big',on);ui.lv.classList.toggle('pip',!on);
 drawBar();
}
R.setSwap=setSwap;
function initPip(n){
 let d=null;
 n.addEventListener('pointerdown',e=>{
  if(!n.classList.contains('pip')||R.mini)return;e.stopPropagation();
  d={x:e.clientX,y:e.clientY,id:e.pointerId,moved:false};try{n.setPointerCapture(e.pointerId)}catch(x){}
 });
 n.addEventListener('pointermove',e=>{
  if(!d||e.pointerId!==d.id)return;e.stopPropagation();
  const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.hypot(dx,dy)>8)d.moved=true;if(d.moved)n.style.translate=dx+'px '+dy+'px';
 });
 const up=e=>{
  if(!d||e.pointerId!==d.id)return;e.stopPropagation();const moved=d.moved;d=null;wakeCtl();
  if(!moved){if(e.type==='pointerup')setSwap(!R.swap);return}
  const a=n.getBoundingClientRect(),v=ui.vc.getBoundingClientRect();
  R.corner=(a.top+a.height/2<v.top+v.height/2?'t':'b')+(a.left+a.width/2<v.left+v.width/2?'l':'r');
  n.style.translate='';n.style.transition='none';ui.vc.dataset.c=R.corner;const b=n.getBoundingClientRect();n.style.transition='';
  if(n.animate)n.animate([{translate:(a.left-b.left)+'px '+(a.top-b.top)+'px'},{translate:'0px 0px'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'});
 };
 n.addEventListener('pointerup',up);n.addEventListener('pointercancel',up);
}
function initDrag(v){
 let d=null,lastTap=0;
 v.addEventListener('pointerdown',e=>{
  if(e.target.closest('button'))return;
  const r=v.getBoundingClientRect();d={x:e.clientX,y:e.clientY,l:r.left,t:r.top,w:r.width,h:r.height,moved:false,id:e.pointerId};
  try{v.setPointerCapture(e.pointerId)}catch(x){}
 });
 v.addEventListener('pointermove',e=>{
  if(!d||e.pointerId!==d.id)return;
  const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.hypot(dx,dy)>8)d.moved=true;if(!d.moved)return;
  if(R.mini){
   const x=Math.max(6,Math.min(innerWidth-d.w-6,d.l+dx)),y=Math.max(6,Math.min(innerHeight-d.h-6,d.t+dy));
   R.miniPos={x,y};placeMini();
  }else if(dy>0){v.style.transition='none';v.style.transform=`translateY(${dy*0.45}px) scale(${Math.max(0.8,1-dy/1200)})`}
 });
 const up=e=>{
  if(!d||e.pointerId!==d.id)return;
  const dy=e.clientY-d.y,moved=d.moved;d=null;
  if(R.mini){if(!moved)setMini(false)}
  else{
   v.style.transform='';v.style.transition='';
   if(moved){if(dy>70){if(R.full)setFull(false);else setMini(true)}return}
   if(e.type!=='pointerup')return;
   const now=Date.now();if(now-lastTap<300){lastTap=0;setFull(!R.full);return}lastTap=now;   // çift dokunuş: tam ekran
   if(R.full&&!document.body.classList.contains('vc-idle')&&hasRemote()){clearTimeout(idleT);document.body.classList.add('vc-idle')}else wakeCtl();
  }
 };
 v.addEventListener('pointerup',up);v.addEventListener('pointercancel',up);
 v.addEventListener('touchmove',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
}

function drawBar(){
 if(!ui)return;
 const v=ui.bar.querySelector('#rtcV'),c=ui.bar.querySelector('#rtcC');
 v.style.display=R.mode==='call'?'':'none';
 v.className=R.videoOpen?'on':'';v.textContent='📹 '+tx('call');
 c.innerHTML='💬 '+tx('chat')+(R.unread?`<span class="badge">${R.unread}</span>`:'');
 ui.bar.querySelector('#rtcst').textContent=R.status==='connected'?'':(['failed','unsafe','old'].includes(R.status)?'⚠︎':tx('connecting'));
 const set=(a,ic,label,cls)=>{const b=ui.vc.querySelector(`.ctl [data-a=${a}]`);b.className=cls||'';b.setAttribute('aria-label',label);b.title=label;if(b._h!==ic){b._h=ic;b.innerHTML=ic}};
 set('mic',R.micOn?I.mic:I.micOff,tx('mic'),R.micOn?'':'off');
 set('cam',R.camOn?I.cam:I.camOff,tx('cam'),R.camOn?'':'off');
 set('flip',I.flip,tx('flip'));
 set('chat',I.chat+(R.unread?`<span class="badge">${R.unread}</span>`:''),tx('chat'));
 set('full',R.full?I.unfull:I.full,tx(R.full?'unfull':'full'));
 set('set',I.set,tx('set'));
 set('end',I.end,tx('end'),'end');
 ui.vc.querySelector('.minb').textContent='⌄ '+tx('mini');
 const hr=hasRemote(),nm=k=>tx(k).replace('{n}',()=>R.partner);
 if(!ui.vmsg.querySelector('.tap'))ui.vmsg.textContent=['unsafe','old','failed'].includes(R.status)?tx(R.status):R.status!=='connected'?tx(R.slow?'slow':'connecting'):(hr||R.swap)?'':(R.peer&&R.peer.open?(R.peer.cam?tx('connecting'):nm('pCam')):nm('pWait'));
 if(!ui.vmsg.querySelector('button')&&(R.status==='failed'||(R.status==='connecting'&&R.slow))){const b=el('button',{class:'rty'},escH(tx('retry')));b.onclick=()=>{R.slow=false;R.status='connecting';restart();watchSlow();drawBar()};ui.vmsg.appendChild(b)}
 ui.rv.classList.toggle('hid',!hr);
 ui.pst.className='pst'+(R.status==='connected'&&R.peer&&R.peer.open&&!R.peer.mic?' on':'');ui.pst.textContent=nm('pMic');
 ui.lv.style.display=R.camOn?'':'none';ui.lv.classList.toggle('mir',R.mirror&&R.front);
 ui.vc.classList.toggle('contain',R.fit==='contain');
}
/* Karşının görüntüsü gerçekten geliyor mu */
function hasRemote(){
 const st=ui&&ui.rv.srcObject;
 return !!st&&!(R.peer&&!(R.peer.open&&R.peer.cam))&&st.getVideoTracks().some(t=>t.readyState==='live'&&!t.muted);
}
const sendState=()=>dcSend({t:'st',open:R.videoOpen&&!!R.local,cam:R.camOn,mic:R.micOn});

/* ---------- oda kilidi ----------
   Her telefonun oda için gizli bir anahtarı var; bağlantı bilgisi onunla imzalanır. İlk bağlantıda karşının anahtarı
   kaydedilir, sonra oda kodunu bilen biri sunucuya kendi bağlantısını yazsa bile kabul edilmez. */
const KEYK='tod_key',ALG={name:'ECDSA',namedCurve:'P-256'},SIGN={name:'ECDSA',hash:'SHA-256'};
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),unb=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const store=()=>typeof ST!=='undefined'?ST:localStorage;
async function loadKey(code,seat){
 let o=null;try{o=JSON.parse(store().getItem(KEYK)||'null')}catch(e){}
 if(!o||o.code!==code||o.seat!==seat||!o.jwk){
  const k=await crypto.subtle.generateKey(ALG,true,['sign','verify']);
  o={code,seat,jwk:await crypto.subtle.exportKey('jwk',k.privateKey),pub:b64(await crypto.subtle.exportKey('raw',k.publicKey)),peer:null};
 }
 const id={o,key:await crypto.subtle.importKey('jwk',o.jwk,ALG,false,['sign']),save(){try{store().setItem(KEYK,JSON.stringify(o))}catch(e){}}};
 id.save();return id;
}
const sigData=(code,kind,o)=>new TextEncoder().encode(JSON.stringify([code,kind,o.id,o.sdp]));
async function signed(kind,o){
 const code=R.code,id=await R.keyP;
 return JSON.stringify({id:o.id,sdp:o.sdp,k:id.o.pub,s:b64(await crypto.subtle.sign(SIGN,id.key,sigData(code,kind,o)))});
}
async function trusted(kind,o){
 try{
  const code=R.code,kp=R.keyP,id=await kp;
  if(typeof o.k!=='string'||typeof o.s!=='string'||o.k===id.o.pub||(id.o.peer&&id.o.peer!==o.k))return false;
  const pub=await crypto.subtle.importKey('raw',unb(o.k),ALG,false,['verify']);
  if(!await crypto.subtle.verify(SIGN,pub,unb(o.s),sigData(code,kind,o)))return false;
  if(R.keyP!==kp||(id.o.peer&&id.o.peer!==o.k))return false;
  if(!id.o.peer){id.o.peer=o.k;id.save()}
  return true;
 }catch(e){return false}
}
function blocked(o){if(R.status!=='connected'){R.status=typeof o.k==='string'?'unsafe':'old';drawBar();drawChat()}}

/* ---------- bağlantı ---------- */
function newPc(ice){
 const pc=new RTCPeerConnection({iceServers:ice,iceTransportPolicy:window.ICE_RELAY_ONLY?'relay':'all'});
 pc.ontrack=e=>{
  const st=(ui.rv.srcObject instanceof MediaStream)?ui.rv.srcObject:new MediaStream();
  if(!st.getTracks().includes(e.track))st.addTrack(e.track);
  ui.rv.srcObject=st;
  e.track.onunmute=e.track.onmute=drawBar;e.track.onended=()=>{st.removeTrack(e.track);drawBar()};
  ui.rv.play().catch(err=>{if(!err||err.name!=='NotAllowedError'||!ui.rv.paused)return;   // yalnızca tarayıcı sesi engellediyse
   ui.vmsg.innerHTML=`<button class="tap">${escH(tx('tapSound'))}</button>`;ui.vmsg.querySelector('.tap').onclick=()=>{ui.rv.play().catch(()=>{});ui.vmsg.innerHTML='';drawBar()}});
  drawBar();
 };
 pc.onconnectionstatechange=()=>{
  const s=pc.connectionState;
  if(s==='connected'){R.status='connected';applyQuality();if(R.seat===0&&R.pc===pc)Promise.resolve(RT.update(R.code,{ro:null,ra:null})).catch(()=>{})}   // bağlantı bilgisi (IP adresleri) sunucuda kalmaz
  else if(s==='failed'){R.status='failed';setTimeout(()=>{if(R.pc===pc&&pc.connectionState==='failed')restart()},2500)}
  else if(s==='disconnected'){setTimeout(()=>{if(R.pc===pc&&pc.connectionState==='disconnected')restart()},6000)}
  drawBar();
 };
 pc.onicecandidate=e=>{if(e.candidate&&R.dc&&R.dc.readyState==='open')dcSend({t:'ice',c:e.candidate})};
 pc.onnegotiationneeded=async()=>{
  if(!R.dc||R.dc.readyState!=='open'){pc._pendingNeg=true;return}   // kanal açılınca dc.onopen yeniden dener
  pc._pendingNeg=false;
  try{R.makingOffer=true;const o=await pc.createOffer();await pc.setLocalDescription(o);dcSend({t:'sdp',d:pc.localDescription})}catch(e){}finally{R.makingOffer=false}
 };
 pc.onsignalingstatechange=()=>{if(pc.signalingState==='stable'&&R.pc===pc)applyQuality()};
 pc.ondatachannel=e=>setupDc(e.channel);
 return pc;
}
/* 25 saniyede bağlanamazsa kullanıcıya nedenini ve yeniden dene düğmesini gösterir */
function watchSlow(){clearTimeout(R.slowT);R.slow=false;R.slowT=setTimeout(()=>{if(R.code&&R.status==='connecting'){R.slow=true;drawBar()}},25000)}
function waitIce(pc){return new Promise(res=>{if(pc.iceGatheringState==='complete')return res();const t=setTimeout(res,4000);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);res()}})})}
function addLocal(pc){if(R.local)R.local.getTracks().forEach(t=>{try{pc.addTrack(t,R.local)}catch(e){}})}
function closePc(){R.peer=null;try{R.dc&&R.dc.close()}catch(e){}try{R.pc&&R.pc.close()}catch(e){}R.pc=null;R.dc=null;if(ui&&ui.rv){ui.rv.srcObject=null;ui.vmsg.textContent=''}}
async function makeOffer(){
 const g=++R.gen;closePc();R.status='connecting';watchSlow();drawBar();
 const ice=await getIce();if(g!==R.gen)return;
 const pc=R.pc=newPc(ice);
 setupDc(pc.createDataChannel('c',{ordered:true}));
 addLocal(pc);
 const id=uid();R.offerId=id;
 const o=await pc.createOffer();await pc.setLocalDescription(o);await waitIce(pc);
 if(R.pc!==pc)return;
 const ro=await signed('ro',{id,sdp:pc.localDescription.sdp});if(R.pc!==pc)return;
 RT.update(R.code,{ro});
}
async function answer(ro){
 const g=++R.gen;closePc();R.answeredId=ro.id;R.status='connecting';watchSlow();drawBar();
 const ice=await getIce();if(g!==R.gen)return;
 const pc=R.pc=newPc(ice);
 addLocal(pc);
 await pc.setRemoteDescription({type:'offer',sdp:fastStart(ro.sdp)});
 const a=await pc.createAnswer();await pc.setLocalDescription(a);await waitIce(pc);
 if(R.pc!==pc)return;
 const ra=await signed('ra',{id:ro.id,sdp:pc.localDescription.sdp});if(R.pc!==pc)return;
 RT.update(R.code,{ra});
}
function restart(){
 if(!R.code)return;
 if(R.seat===0)makeOffer();
 else RT.update(R.code,{h1:uid()});   // teklif sahibinden yeni bağlantı iste
}
/* Görüntü bulanık başlayıp yavaş yavaş açılmasın: gönderim 300 kb/s yerine 3 Mb/s'den başlar, ağ yetişmezse kendiliğinden düşer */
function fastStart(sdp){
 return sdp.split(/(?=^m=)/m).map(s=>s.startsWith('m=video')?s.replace(/^(a=fmtp:\d+ )(?!apt=)([^\r\n]*)/gm,(l,a,b)=>/x-google-start-bitrate/.test(b)?l:a+b+';x-google-start-bitrate=3000'):s).join('');
}
function parseSig(s){if(typeof s!=='string'||s.length>30000)return null;try{const o=JSON.parse(s);return(o&&typeof o.id==='string'&&o.id.length<40&&typeof o.sdp==='string')?o:null}catch(e){return null}}

/* Oda her güncellendiğinde çağrılır */
R.sync=function(code,seat,raw,mode,players){
 if(!window.RTCPeerConnection)return;
 buildUI();
 const fresh=R.code!==code||R.seat!==seat;
 if(fresh){R.stop(true);R.code=code;R.seat=seat;R.checking=null;R.keyP=loadKey(code,seat);R.polite=seat===1;clearMsgs();R.unread=0;R.incoming={};R.offerId=null;R.answeredId=null;R.hiSeen=null;
  RT.update(code,{['h'+seat]:uid()})}
 R.mode=mode;R.partner=(players[1-seat]||{}).n||'';R.me=(players[seat]||{}).n||'';
 document.body.classList.add('rtc-on');
 if(seat===0){
  const hi=typeof raw.h1==='string'?raw.h1:null;
  if((!R.pc&&!R.pending)||hi!==R.hiSeen||(R.pc&&R.pc.connectionState==='failed')){R.hiSeen=hi;R.pending=true;makeOffer().catch(()=>{}).finally(()=>{R.pending=false})}
  else if(R.pc){const ra=parseSig(raw.ra);if(ra&&ra.id===R.offerId&&R.pc.signalingState==='have-local-offer'&&R.checking!==ra.s){
   const pc=R.pc;R.checking=ra.s;
   trusted('ra',ra).then(ok=>{if(R.pc!==pc||pc.signalingState!=='have-local-offer')return;if(!ok){blocked(ra);return}pc.setRemoteDescription({type:'answer',sdp:fastStart(ra.sdp)}).catch(()=>{})});
  }}
 }else{
  const ro=parseSig(raw.ro);
  if(ro&&ro.id!==R.answeredId&&R.checking!==ro.s){
   R.checking=ro.s;
   trusted('ro',ro).then(ok=>{if(R.code!==code||R.checking!==ro.s)return;if(!ok){blocked(ro);return}answer(ro).catch(()=>{})});
  }
 }
 drawBar();drawChat();
};
R.stop=function(keepUi){
 R.gen++;closePc();
 if(R.local){R.local.getTracks().forEach(t=>t.stop());R.local=null}
 if(R._viewerClose){R._viewerClose();R._viewerClose=null}   // açık fotoğraf/video ekranda kalmasın
 clearMsgs();R.incoming={};R.unread=0;R.chatOpen=false;R.onceOn=false;R.autoMini=false;
 leaveFull();R.camOn=false;R.camLost=false;R.videoOpen=false;R.mini=false;R.code=null;R.status='idle';
 document.body.classList.remove('rtc-on','vc-on','vc-mini','chat-on');
 if(ui){ui.lv.srcObject=null;ui.chat.querySelector('input[type=text]').value='';placeMini();drawBar();drawChat()}
};

/* ---------- veri kanalı ---------- */
const enc=new TextEncoder(),dec=new TextDecoder();
const unsent=pc=>pc.getTransceivers().some(t=>t.sender.track&&!/send/.test(t.currentDirection||''));
function setupDc(dc){
 R.dc=dc;dc.binaryType='arraybuffer';
 // yarım kalan aktarımlar yeni bağlantıda devam edemez
 for(const id in R.incoming){const m=R.msgs.find(x=>x.id===id&&!x.me);if(m){m.failed=true}delete R.incoming[id]}
 dc.onopen=()=>{
  R.status='connected';sendState();if(R.seat===0)dcSend({t:'q',q:R.q});drawBar();drawChat();
  const pc=R.pc;if(pc&&R.dc===dc&&pc._pendingNeg&&unsent(pc))pc.onnegotiationneeded();   // bağlanırken açılan kamera da karşıya gitsin
 };
 dc.onclose=()=>{drawBar()};
 dc.onmessage=async e=>{
  if(e.data instanceof ArrayBuffer){gotChunk(e.data);return}
  let m;try{m=JSON.parse(e.data)}catch(x){return}
  const pc=R.pc;if(!pc||!m||typeof m!=='object')return;
  if(m.t==='sdp'&&m.d&&typeof m.d.sdp==='string'){
   m.d={type:m.d.type,sdp:fastStart(m.d.sdp)};
   const collision=m.d.type==='offer'&&(R.makingOffer||pc.signalingState!=='stable');
   if(!R.polite&&collision)return;
   try{
    if(collision)await Promise.all([pc.setLocalDescription({type:'rollback'}).catch(()=>{}),pc.setRemoteDescription(m.d)]);
    else await pc.setRemoteDescription(m.d);
    if(m.d.type==='offer'){const a=await pc.createAnswer();await pc.setLocalDescription(a);dcSend({t:'sdp',d:pc.localDescription})}
   }catch(x){}
  }else if(m.t==='st'){R.peer={open:!!m.open,cam:!!m.cam,mic:!!m.mic};if(R.swap&&!R.camOn)setSwap(false);drawBar()
  }else if(m.t==='q'&&Object.keys(Q).includes(m.q)){setQuality(m.q)
  }else if(m.t==='ice'&&m.c){try{await pc.addIceCandidate(m.c)}catch(x){}}
  else if(m.t==='m'&&typeof m.text==='string'){addMsg({id:String(m.id).slice(0,40),me:false,type:'text',text:m.text.slice(0,1000)})}
  else if(m.t==='f0'){
   const id=typeof m.id==='string'&&/^[a-z0-9]{16}$/.test(m.id)?m.id:null,kind=m.kind==='video'?'video':m.kind==='photo'?'photo':null,size=Number(m.size);
   if(!id||!kind||R.incoming[id]||!Number.isInteger(size)||size<=0||size>(kind==='video'?VIDEO_MAX:IMG_MAX))return;
   const mime=kind==='photo'?'image/jpeg':(/^video\/(mp4|quicktime|webm|3gpp|x-m4v)$/.test(m.mime)?m.mime:'video/mp4');
   R.incoming[id]={kind,mime,size,parts:[],got:0};
   addMsg({id,me:false,type:kind,once:!!m.once,prog:0,size});
  }
  else if(m.t==='seen'){const x=R.msgs.find(y=>y.id===m.id&&y.me);if(x){x.seen=true;if(x.url&&x.once){URL.revokeObjectURL(x.url);x.url=null}drawChat()}}
 };
}
function gotChunk(buf){
 if(buf.byteLength<17)return;
 const id=dec.decode(new Uint8Array(buf,0,16)),s=R.incoming[id];if(!s)return;
 const part=buf.slice(16);s.parts.push(part);s.got+=part.byteLength;
 const m=R.msgs.find(x=>x.id===id&&!x.me);
 if(s.got>s.size){delete R.incoming[id];if(m){m.failed=true;drawChat()}return}
 if(!m){delete R.incoming[id];return}
 if(s.got===s.size){
  delete R.incoming[id];
  let type=s.mime;if(s.kind==='video'){const t=document.createElement('video');if(!t.canPlayType(type))type='video/mp4'}
  m.url=URL.createObjectURL(new Blob(s.parts,{type}));m.prog=100;drawChat();
 }else{const p=Math.floor(s.got*100/s.size);if(p!==m.prog){m.prog=p;updProg(m)}}
}
function dcSend(o){try{if(R.dc&&R.dc.readyState==='open'){R.dc.send(JSON.stringify(o));return true}}catch(e){}return false}

/* ---------- görüntülü ---------- */
const videoC=()=>{const q=Q[R.q],c={width:{ideal:q.w},height:{ideal:q.h},frameRate:{ideal:30,max:30}};if(R.camId)c.deviceId={exact:R.camId};else c.facingMode=R.front?'user':'environment';return c};
const audioC=()=>{const c={echoCancellation:true,noiseSuppression:true,autoGainControl:true};if(R.micId)c.deviceId={exact:R.micId};return c};
/* İstenen çözünürlük açılamazsa kameranın kendi varsayılanıyla dener */
async function getCam(audio){
 const c=audio?{audio}:{},g=v=>navigator.mediaDevices.getUserMedia(Object.assign({video:v},c));
 try{return await g(videoC())}catch(e){if(e&&e.name==='NotAllowedError')throw e;const v=videoC();delete v.width;delete v.height;delete v.frameRate;return g(v)}
}
/* Telefonun donanımla kodlayabildiği en verimli biçim: aynı kalite için daha az veri ve pil. Bulunamazsa tarayıcının seçimi kalır */
const codecMemo={};
function bestCodec(){
 const q=R.q;return codecMemo[q]=codecMemo[q]||(async()=>{
  const mc=navigator.mediaCapabilities;if(!mc||!mc.encodingInfo)return null;
  for(const m of ['video/H265','video/VP9'].concat(q==='uhd'?['video/H264']:[])){
   try{const video={contentType:m,width:Q[q].w,height:Q[q].h,bitrate:Q[q].b,framerate:30},a=await mc.encodingInfo({type:'webrtc',video}),b=await mc.decodingInfo({type:'webrtc',video});
    if(a.supported&&a.powerEfficient&&b.supported&&b.powerEfficient)return m}catch(e){}
  }
  return null;
 })();
}
const vTrack=()=>R.local&&R.local.getVideoTracks()[0]||null;
const senderOf=kind=>{const t=R.pc&&R.pc.getTransceivers().find(t=>t.receiver.track.kind===kind&&/send/.test(t.direction));return t?t.sender:null};
async function sendTrack(tr){   // var olan yolu kullanır; yoksa yeni yol açılır ve bağlantı kendiliğinden yenilenir
 if(!R.pc)return;const s=senderOf(tr.kind);
 if(s)await s.replaceTrack(tr);else R.pc.addTrack(tr,R.local);
}
function watchTrack(tr){tr.addEventListener('ended',()=>{if(R.local&&R.local.getTracks().includes(tr)&&tr.kind==='video'){R.local.removeTrack(tr);R.camOn=false;R.camLost=true;setSwap(false);sendState();drawBar()}})}
async function startCam(){
 if(R.starting)return;R.starting=true;const code=R.code;
 try{
  let st;
  try{st=await getCam(audioC())}
  catch(e){
   if(e&&e.name==='NotAllowedError')throw e;
   st=await navigator.mediaDevices.getUserMedia({audio:true});alert(tx('noVid'));   // kamera meşgul ya da yok: en azından ses gitsin
  }
  if(R.code!==code||!R.videoOpen){st.getTracks().forEach(t=>t.stop());return}   // izin beklerken kapatıldı
  R.local=st;R.camOn=!!st.getVideoTracks().length;st.getAudioTracks().forEach(t=>t.enabled=R.micOn);st.getTracks().forEach(watchTrack);
  ui.lv.srcObject=st;ui.lv.play().catch(()=>{});
  if(R.pc)for(const t of st.getTracks())await sendTrack(t);
  keepAwake();
 }catch(e){alert(tx('noCam'))}
 finally{R.starting=false}
 sendState();applyQuality();wakeCtl();drawBar();
}
/* Kamerayı aç, değiştir ya da kaliteyi yenile. Eski kamera önce bırakılır: birçok Android iki kamerayı aynı anda açamaz */
async function openVideo(){
 if(!R.local||R.starting)return false;R.starting=true;const local=R.local,old=vTrack();
 try{
  if(old){local.removeTrack(old);old.stop()}
  const nt=(await getCam()).getVideoTracks()[0];
  if(R.local!==local){nt.stop();return false}
  local.addTrack(nt);watchTrack(nt);R.camOn=true;R.camLost=false;R.torch=false;
  await sendTrack(nt);ui.lv.srcObject=local;ui.lv.play().catch(()=>{});return true;
 }catch(e){R.camOn=!!vTrack();return false}
 finally{R.starting=false;if(!R.camOn)setSwap(false);sendState();applyQuality();drawBar()}
}
/* Kalite ikisi için ortaktır: biri seçince diğer telefon da aynı kalitede gönderir */
async function setQuality(v){
 if(R.q===v)return;const old=R.q;R.q=v;saveVc();
 for(let i=0;R.starting&&i<50;i++)await new Promise(r=>setTimeout(r,200));
 if(R.q!==v)return;
 const t=vTrack();
 if(t){
  let ok=Q[v].w<Q[old].w;if(ok)try{await t.applyConstraints(videoC())}catch(x){ok=false}   // yükseltirken kamera yeniden açılır: bazı telefonlar aksi hâlde küçük görüntüyü büyütür
  if(!ok&&!await openVideo()&&!await openVideo())alert(tx('camBusy'));
 }
 applyQuality();if(R.setDraw)R.setDraw();
}
async function applyQuality(){
 const pc=R.pc;if(!pc)return;const v=senderOf('video'),a=senderOf('audio');
 let cap=Q[R.q].b;
 try{const r=await R.route();if(r&&(r.local==='relay'||r.remote==='relay'))cap=Math.min(cap,RELAY_MAX)}catch(e){}
 const set=async(s,f)=>{try{if(!s||!s.track)return;const p=s.getParameters();if(!p.encodings||!p.encodings.length)return;f(p);await s.setParameters(p)}catch(e){}};
 const lim=p=>{p.encodings[0].maxBitrate=cap;p.encodings[0].maxFramerate=30;p.encodings[0].scaleResolutionDownBy=1;p.degradationPreference='balanced'};
 await set(v,lim);
 const m=await bestCodec();
 if(m&&R.pc===pc)await set(v,p=>{lim(p);const c=(p.codecs||[]).find(c=>c.mimeType.toLowerCase()===m.toLowerCase());if(c)p.encodings[0].codec={mimeType:c.mimeType,clockRate:c.clockRate,...(c.sdpFmtpLine?{sdpFmtpLine:c.sdpFmtpLine}:{})}});   // desteklemeyen tarayıcı bunu yok sayar
 await set(a,p=>{p.encodings[0].maxBitrate=64000});
}
/* Görüşme sürerken ekran kararmasın */
async function keepAwake(){try{if(R.videoOpen&&navigator.wakeLock&&!R.wl){R.wl=await navigator.wakeLock.request('screen');R.wl.addEventListener('release',()=>{R.wl=null});if(!R.videoOpen)R.wl.release()}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&R.videoOpen)keepAwake()});
function toggleVideo(){
 if(R.videoOpen&&R.mini){setMini(false);return}   // küçükken dokununca büyüt
 if(R.videoOpen){endVideo();window.scrollTo(0,0);return}   // panel kapanınca kamera ve mikrofon da kapanır
 R.videoOpen=true;document.body.classList.add('vc-on');placeMini();if(R.fullPref)setFull(true,true);   // görüntü büyük, görev küçük açılır
 if(!R.local)startCam();
 drawBar();window.scrollTo(0,0);
}
function toggleMic(){if(!R.local){startCam();return}R.micOn=!R.micOn;R.local.getAudioTracks().forEach(t=>t.enabled=R.micOn);sendState();drawBar()}
/* Başka uygulamaya ya da telefon görüşmesine geçince sistem kamerayı, mikrofonu ve bağlantıyı kesebilir; dönünce onarılır */
async function heal(){
 if(document.visibilityState!=='visible'||!R.code)return;
 const pc=R.pc;
 if(pc&&['disconnected','failed'].includes(pc.connectionState))setTimeout(()=>{if(R.pc===pc&&['disconnected','failed'].includes(pc.connectionState))restart()},1500);
 if(!R.local||R.starting||R.healing)return;R.healing=true;
 try{
  await new Promise(r=>setTimeout(r,1200));   // sistem çoğu zaman kendisi geri verir
  const local=R.local,bad=t=>!t||t.readyState==='ended'||t.muted;
  if(!local||R.starting||document.visibilityState!=='visible')return;
  const at=local.getAudioTracks()[0];
  if(bad(at)){
   const nt=(await navigator.mediaDevices.getUserMedia({audio:audioC()})).getAudioTracks()[0];
   if(R.local!==local){nt.stop();return}
   nt.enabled=R.micOn;if(at){local.removeTrack(at);at.stop()}local.addTrack(nt);watchTrack(nt);await sendTrack(nt);
  }
  if((R.camOn||R.camLost)&&bad(vTrack())){R.camLost=false;await openVideo()}
 }catch(e){}finally{R.healing=false;sendState();drawBar()}
}
document.addEventListener('visibilitychange',heal);
window.addEventListener('online',heal);
/* Kamera kapatılınca cihaz gerçekten bırakılır (kamera ışığı söner), ses sürer */
async function toggleCam(){
 if(!R.local){startCam();return}
 if(R.starting)return;
 if(!R.camOn){if(!await openVideo())alert(tx('camBusy'));return}
 const t=vTrack(),s=senderOf('video');R.camOn=false;R.camLost=false;setSwap(false);
 if(t){R.local.removeTrack(t);t.stop()}
 if(s)try{await s.replaceTrack(null)}catch(e){}
 sendState();drawBar();
}
async function flipCam(){
 if(!R.local||R.starting)return;const was=R.camOn,id=R.camId;
 R.front=!R.front;R.camId=null;
 if(was&&!await openVideo()){R.front=!R.front;R.camId=id;if(!await openVideo())alert(tx('camBusy'))}
 drawBar();
}
function leaveFull(){
 clearTimeout(idleT);R.full=false;R.swap=false;document.body.classList.remove('vc-full','vc-idle','vt-min');
 document.querySelectorAll('.modal.vsetm').forEach(m=>m.remove());
 if(R.fsApi){R.fsApi=false;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
 if(R.wl)try{R.wl.release()}catch(e){}
 if(ui){ui.rv.classList.add('big');ui.rv.classList.remove('pip');ui.lv.classList.add('pip');ui.lv.classList.remove('big')}
}
function endVideo(){
 if(R.pc)R.pc.getSenders().forEach(s=>{try{R.pc.removeTrack(s)}catch(e){}});
 if(R.local){R.local.getTracks().forEach(t=>t.stop());R.local=null}
 leaveFull();R.camOn=false;R.camLost=false;R.videoOpen=false;R.mini=false;document.body.classList.remove('vc-on','vc-mini');placeMini();ui.lv.srcObject=null;sendState();drawBar();
}

/* ---------- ayarlar ---------- */
async function openSettings(){
 document.querySelectorAll('.modal.vsetm').forEach(m=>m.remove());
 const m=el('div',{class:'modal vsetm'}),box=el('div',{class:'stack vset'});m.appendChild(box);document.body.appendChild(m);
 let last=null,iv=null;
 const close=()=>{m.remove();clearInterval(iv);wakeCtl()};
 const num=n=>n.toLocaleString(typeof LANG!=='undefined'&&LANG==='en'?'en':'tr',{maximumFractionDigits:1});
 const line=(k,x,b)=>x&&x.frameWidth?`${tx(k)}: ${x.frameWidth}×${x.frameHeight} · ${Math.round(x.framesPerSecond||0)} fps · ${num(b*8/1e6)} Mb/s`:'';
 const tick=async()=>{
  if(!m.isConnected){clearInterval(iv);return}
  if(!R.pc)return;let o=null,i=null;(await R.pc.getStats()).forEach(s=>{if(s.kind!=='video')return;if(s.type==='outbound-rtp')o=s;if(s.type==='inbound-rtp')i=s});
  const r=await R.route(),n={t:performance.now(),o:o&&o.bytesSent||0,i:i&&i.bytesReceived||0},dt=last?(n.t-last.t)/1000:0;
  const st=box.querySelector('.st');
  if(st&&dt)st.innerHTML=[line('sOut',R.camOn&&o,Math.max(0,n.o-last.o)/dt),line('sIn',hasRemote()&&i,Math.max(0,n.i-last.i)/dt),r?tx(r.local==='relay'||r.remote==='relay'?'relay':'direct'):''].filter(Boolean).map(escH).join('<br>');
  last=n;
 };
 const capNote=vt=>{const s=vt&&vt.getSettings();return R.q==='uhd'&&s&&s.width&&Math.max(s.width,s.height)<3200?' '+escH(tx('camMax').replace('{n}',s.width+'×'+s.height)):''};
 const draw=async()=>{
  let dev=[];try{dev=await navigator.mediaDevices.enumerateDevices()}catch(e){}
  const cams=dev.filter(d=>d.kind==='videoinput'&&d.deviceId),mics=dev.filter(d=>d.kind==='audioinput'&&d.deviceId);
  const vt=vTrack(),at=R.local&&R.local.getAudioTracks()[0],cv=vt&&vt.getSettings().deviceId,ca=at&&at.getSettings().deviceId;
  let tor=false;try{tor=!!(vt&&vt.getCapabilities&&vt.getCapabilities().torch)}catch(e){}
  const seg=(n,cur,o)=>`<div class="sg" data-n="${n}">${o.map(([v,l])=>`<button data-v="${v}" class="${cur===v?'on':''}">${escH(l)}</button>`).join('')}</div>`;
  const sel=(n,cur,l)=>`<select data-n="${n}">${l.map((d,k)=>`<option value="${escH(d.deviceId)}"${d.deviceId===cur?' selected':''}>${escH(d.label||tx(n)+' '+(k+1))}</option>`).join('')}</select>`;
  const st=box.querySelector('.st'),keep=st?st.innerHTML:'';
  box.innerHTML=`<h2>${escH(tx('setH'))}</h2><div class="lb">${escH(tx('q'))}</div>${seg('q',R.q,[['uhd',tx('qUhd')],['max',tx('qMax')],['hd',tx('qHd')],['low',tx('qLow')]])}
  <div class="use">${escH(tx('use').replace('{n}',num(gbh(R.q))))}${capNote(vt)}</div>
  <div class="lb">${escH(tx('fit'))}</div>${seg('fit',R.fit,[['cover',tx('cover')],['contain',tx('contain')]])}
  <div class="lb">${escH(tx('self'))}</div>${seg('self',R.mirror?'1':'0',[['0',tx('selfN')],['1',tx('selfM')]])}
  ${cams.length>1?`<div class="lb">${escH(tx('camSel'))}</div>${sel('camSel',cv,cams)}`:''}${mics.length>1?`<div class="lb">${escH(tx('micSel'))}</div>${sel('micSel',ca,mics)}`:''}
  ${tor?`<div class="lb">${escH(tx('torch'))}</div>${seg('torch',R.torch?'1':'0',[['0',tx('off')],['1',tx('on')]])}`:''}
  <div class="st">${keep}</div><button class="btn" data-x>${escH(tx('close'))}</button>`;
 };
 m.addEventListener('click',async e=>{
  if(e.target===m||e.target.closest('[data-x]')){close();return}
  const b=e.target.closest('.sg button');if(!b||R.starting)return;const n=b.parentNode.dataset.n,v=b.dataset.v;
  if(n==='fit'){R.fit=v;saveVc();drawBar()}
  if(n==='torch'){try{await vTrack().applyConstraints({advanced:[{torch:v==='1'}]});R.torch=v==='1'}catch(x){}}
  if(n==='self'){R.mirror=v==='1';saveVc();drawBar()}
  if(n==='q'&&R.q!==v){dcSend({t:'q',q:v});await setQuality(v)}
  draw();
 });
 m.addEventListener('change',async e=>{
  const n=e.target.dataset.n,v=e.target.value;if(!R.local)return;
  if(n==='camSel'){
   const old=R.camId,f0=R.front;R.camId=v;const lb=e.target.selectedOptions[0].textContent;if(/back|rear|arka|environment/i.test(lb))R.front=false;else if(/front|ön|user|facetime/i.test(lb))R.front=true;
   if(!await openVideo()){R.camId=old;R.front=f0;if(!await openVideo())alert(tx('camBusy'))}
  }
  if(n==='micSel'){
   const old=R.micId;R.micId=v;
   try{const nt=(await navigator.mediaDevices.getUserMedia({audio:audioC()})).getAudioTracks()[0],o=R.local&&R.local.getAudioTracks()[0];
    if(!R.local){nt.stop();return}
    nt.enabled=R.micOn;if(o){R.local.removeTrack(o);o.stop()}R.local.addTrack(nt);await sendTrack(nt)}catch(x){R.micId=old}
  }
  draw();
 });
 R.setDraw=()=>{if(m.isConnected)draw()};
 await draw();tick();iv=setInterval(tick,1500);
}

/* ---------- sohbet ---------- */
function clearMsgs(){R.msgs.forEach(m=>{if(m.url)URL.revokeObjectURL(m.url)});R.msgs=[];if(ui)ui.nodes.clear()}
function addMsg(m){
 R.msgs.push(m);
 if(R.msgs.length>300){const o=R.msgs.shift();if(o.url)URL.revokeObjectURL(o.url);if(ui)ui.nodes.delete(o.id)}
 if(!m.me&&!R.chatOpen){R.unread++;try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}}
 drawBar();drawChat();
}
function openChat(on){
 R.chatOpen=on;document.body.classList.toggle('chat-on',on);
 if(on){if(R.videoOpen&&!R.mini)setMini(true,true);R.unread=0;drawBar();drawChat();setTimeout(()=>{const i=ui.chat.querySelector('input[type=text]');i&&i.focus()},50)}
 else if(R.autoMini&&R.mini)setMini(false);
}
function sendText(){
 const i=ui.chat.querySelector('input[type=text]');const v=(i.value||'').trim();if(!v)return;
 const id=uid();if(dcSend({t:'m',id,text:v})){addMsg({id,me:true,type:'text',text:v});i.value=''}
}
function loadImage(file){
 return new Promise((res,rej)=>{const img=new Image(),url=URL.createObjectURL(file);img.onload=()=>{URL.revokeObjectURL(url);res(img)};img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('img'))};img.src=url});
}
async function sendMedia(file){
 if(!R.dc||R.dc.readyState!=='open')return;
 const once=!!R.onceOn;
 if(/^video\//.test(file.type)||/\.(mp4|mov|m4v|webm|3gp)$/i.test(file.name||'')){
  if(file.size>VIDEO_MAX){alert(tx('tooBig'));return}
  return sendBlob(file,'video',file.type||'video/mp4',once);
 }
 try{
  const img=await loadImage(file);
  const sc=Math.min(1,PHOTO_MAX/Math.max(img.naturalWidth,img.naturalHeight));
  const c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*sc);c.height=Math.round(img.naturalHeight*sc);
  const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(img,0,0,c.width,c.height);
  const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',0.92));
  if(!blob)throw new Error('enc');
  return sendBlob(blob,'photo','image/jpeg',once);
 }catch(e){alert(tx('badFile'))}
}
R.sendMedia=sendMedia;
async function sendBlob(blob,kind,mime,once){
 const dc=R.dc,id=fid(),size=blob.size;
 if(!dcSend({t:'f0',id,kind,mime,size,once}))return;
 const m={id,me:true,type:kind,once,prog:0,size,url:URL.createObjectURL(blob)};
 addMsg(m);
 const head=enc.encode(id);
 dc.bufferedAmountLowThreshold=1<<20;
 const waitLow=()=>new Promise(r=>{const f=()=>{dc.removeEventListener('bufferedamountlow',f);r()};dc.addEventListener('bufferedamountlow',f);setTimeout(f,500)});
 try{
  for(let off=0;off<size;){
   const big=new Uint8Array(await blob.slice(off,off+(1<<20)).arrayBuffer());
   for(let k=0;k<big.length;k+=CH){
    if(R.dc!==dc||dc.readyState!=='open')throw new Error('closed');
    while(dc.bufferedAmount>(4<<20))await waitLow();
    const part=big.subarray(k,k+CH),out=new Uint8Array(16+part.length);out.set(head);out.set(part,16);dc.send(out.buffer);
   }
   off+=big.length;const p=Math.floor(off*100/size);if(p!==m.prog&&p<100){m.prog=p;updProg(m)}
  }
  m.prog=100;
 }catch(e){m.failed=true}
 drawChat();
}
function updProg(m){
 const n=ui&&ui.nodes.get(m.id);const p=n&&n.el.querySelector('.prog');
 if(p)p.textContent=tx(m.me?'sending':'receiving')+' %'+m.prog;
}
function viewMedia(m,once){
 if(!m.url)return;
 const v=ui.viewer;v.innerHTML='';v.className='on';
 const box=el('div',{class:'vb'});let media;
 if(m.type==='video'){
  media=el('video',{playsinline:'',controlslist:'nodownload noplaybackrate',disablepictureinpicture:''});media.playsInline=true;media.src=m.url;
  if(!once)media.controls=true;
 }else media=el('img',{alt:'',draggable:'false'}),media.src=m.url;
 media.oncontextmenu=e=>e.preventDefault();
 box.appendChild(media);
 if(once){const w=el('div',{class:'wm'});const t=escH((R.me||tx('onlyFor'))+' · '+new Date().toLocaleDateString());w.innerHTML=Array(24).fill(`<span>${t}</span>`).join('');box.appendChild(w)}
 const cd=el('div',{class:'cd'}),x=el('button',{class:'x','aria-label':tx('close')},'✕');
 v.append(box,cd,x);
 if(m.type==='video')media.play().catch(()=>{media.controls=true});
 requestAnimationFrame(()=>requestAnimationFrame(()=>v.classList.add('in')));
 let it=null,done=false;
 const fin=()=>{
  if(done)return;done=true;clearInterval(it);document.removeEventListener('visibilitychange',hid);window.removeEventListener('blur',fin);
  try{media.pause&&media.pause()}catch(e){}
  v.classList.remove('in');setTimeout(()=>{if(done){v.className='';v.innerHTML=''}},230);
  if(once){URL.revokeObjectURL(m.url);m.url=null;m.seen=true;dcSend({t:'seen',id:m.id});drawChat()}
 };
 const hid=()=>{if(document.visibilityState==='hidden')fin()};
 if(once){document.addEventListener('visibilitychange',hid);window.addEventListener('blur',fin)}   // uygulamadan çıkılırsa hemen kapanır
 if(once&&m.type==='photo'){let s=10;cd.textContent=s;it=setInterval(()=>{s--;cd.textContent=s;if(s<=0)fin()},1000)}
 if(m.type==='video'&&once)media.addEventListener('ended',fin);
 x.onclick=fin;
 // aşağı kaydırınca küçülerek kapanır
 let sy=null;
 v.onpointerdown=e=>{if(e.target===x||(m.type==='video'&&!once&&e.target===media&&e.clientY>media.getBoundingClientRect().bottom-60))return;sy=e.clientY};
 v.onpointermove=e=>{if(sy==null)return;const dy=Math.max(0,e.clientY-sy);box.style.transition='none';box.style.transform=`translateY(${dy}px) scale(${Math.max(.6,1-dy/700)})`};
 v.onpointerup=v.onpointercancel=e=>{if(sy==null)return;const dy=e.clientY-sy;sy=null;box.style.transition='';box.style.transform='';if(dy>90)fin();else if(Math.abs(dy)<6&&m.type==='photo'&&!once)fin()};
 R._viewerClose=fin;
}
function bubble(m){
 const b=el('div',{class:'b '+(m.me?'me':'th')});
 if(m.type==='text'){b.textContent=m.text;return b}
 const ic=m.type==='video'?'🎬':'📷',nm=tx(m.type==='video'?'video':'photo');
 const prog=m.prog<100&&!m.failed?`<div class="meta prog">${escH(tx(m.me?'sending':'receiving'))} %${m.prog}</div>`:'';
 if(m.failed){b.innerHTML=`${ic} ${escH(nm)}<div class="meta">${escH(tx('failedSend'))}</div>`;return b}
 if(m.once){
  if(m.me)b.innerHTML=`${ic} ${escH(tx('once'))}${prog}<div class="meta">${m.seen?escH(tx('seen')):''}</div>`;
  else if(m.prog<100)b.innerHTML=`🔒 ${ic} ${escH(tx('once'))}${prog}`;
  else if(m.url){b.classList.add('lock');b.textContent='🔒 '+ic+' '+tx('tapView');b.onclick=()=>viewMedia(m,true)}
  else b.innerHTML=`<span class="meta">${escH(tx('opened'))}</span>`;
  return b;
 }
 if(!m.url){b.innerHTML=`${ic} ${escH(nm)}${prog}`;return b}
 b.classList.add('med');
 if(m.type==='video'){const vd=el('video',{playsinline:'',controls:'',preload:'metadata'});vd.playsInline=true;vd.src=m.url+'#t=0.1';b.appendChild(vd)}
 else{const im=el('img',{alt:''});im.src=m.url;im.onclick=()=>viewMedia(m,false);b.appendChild(im)}
 if(prog)b.insertAdjacentHTML('beforeend',prog);
 return b;
}
function drawChat(){
 if(!ui)return;
 const c=ui.chat;
 c.querySelector('.hd b').textContent=R.partner||tx('chat');
 c.querySelector('[data-a=close]').textContent=tx('close');
 c.querySelector('[data-a=send]').textContent=tx('send');
 c.querySelector('[data-a=pic] span').textContent='📎';c.querySelector('[data-a=pic]').title=tx('media');
 const once=c.querySelector('[data-a=once]');once.textContent='1×';once.title=tx('once');once.className=R.onceOn?'on':'';
 c.querySelector('.oncehint').textContent=R.onceOn?'1× '+tx('once'):'';
 c.querySelector('input[type=text]').placeholder=tx('typeMsg');
 const open=R.dc&&R.dc.readyState==='open';
 c.querySelector('[data-a=send]').disabled=!open;
 const list=c.querySelector('.list');
 if(!R.msgs.length){ui.nodes.clear();list.innerHTML=`<p class="empty">${escH(open?tx('empty'):tx(['unsafe','old'].includes(R.status)?R.status:'connecting'))}</p>`;return}
 const em=list.querySelector('.empty');if(em)em.remove();
 const atEnd=list.scrollHeight-list.scrollTop-list.clientHeight<80;
 const keep=new Set();
 R.msgs.forEach((m,i)=>{
  const sig=[m.prog===100||m.prog==null?1:0,!!m.url,!!m.seen,!!m.failed].join();
  let n=ui.nodes.get(m.id);
  if(!n||n.sig!==sig){const e=bubble(m);if(n&&n.el.parentNode)n.el.replaceWith(e);n={el:e,sig};ui.nodes.set(m.id,n)}
  keep.add(n.el);
  if(list.children[i]!==n.el)list.insertBefore(n.el,list.children[i]||null);
 });
 [...list.children].forEach(ch=>{if(!keep.has(ch))ch.remove()});
 if(atEnd)list.scrollTop=list.scrollHeight;
}
})();
