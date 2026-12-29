/* Metin tabanlı testler (bağımlılık yok): node tests/test.js
   index.html içindeki gerçek kodu küçük bir sahte DOM ile çalıştırır; görüntü üretmez. */
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(ROOT,f),'utf8');
const html=read('index.html');
let fails=0,count=0;
const ok=(c,name,info)=>{count++;if(!c){fails++;console.log('✗ '+name+(info?'\n    '+info:''))}else if(process.argv.includes('-v'))console.log('✓ '+name)};

function app(opts){
 opts=opts||{};
 const store=Object.assign({tod_lang:opts.lang||'tr'},opts.store),alerts=[],body={children:[]};
 const mk=()=>{const e={style:{},dataset:{},children:[],handlers:{},_q:{},value:'',innerHTML:'',className:'',offsetWidth:1,
  classList:{add(){},remove(){},toggle(){}},setAttribute(k,v){e[k]=v},getAttribute:k=>e[k],appendChild(c){c.parent=e;e.children.push(c);return c},append(...c){c.forEach(e.appendChild)},
  remove(){if(e.parent)e.parent.children=e.parent.children.filter(x=>x!==e)},click(){},addEventListener(t,f){e.handlers[t]=f},querySelector:q=>e._q[q]=e._q[q]||mk(),closest:()=>null};return e};
 const els={app:mk()},b=mk();Object.assign(body,b);b.children=body.children;body.appendChild=c=>{c.parent=body;body.children.push(c);return c};
 const LS={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}};
 const document={body,documentElement:{},title:'',head:mk(),visibilityState:'visible',createElement:mk,addEventListener(){},
  getElementById:id=>id==='app'?els.app:(els.app.innerHTML.includes('id="'+id+'"')?(els[id]=els[id]||mk()):null),
  querySelectorAll:q=>q==='.modal'?body.children.filter(x=>x.className==='modal'):[],querySelector:()=>null};
 const rooms={};
 const RT={available:()=>true,rooms,async create(c,d){rooms[c]=d},async exists(c){return !!rooms[c]},async join(){return{err:'notfound'}},watch(c,cb){RT.cb=cb;return()=>{}},async update(c,p){RT.last=p;Object.assign(rooms[c]=rooms[c]||{},p)},now:()=>Date.now()};
 const ctx={console,document,localStorage:LS,sessionStorage:LS,location:{search:'',href:'https://x/',reload(){}},navigator:{language:'tr',userAgent:'node'},
  matchMedia:()=>({matches:false}),alert:m=>alerts.push(m),confirm:()=>true,setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,clearInterval(){},addEventListener(){},scrollTo(){},URL};
 ctx.window=ctx;vm.createContext(ctx);
 for(const m of html.matchAll(/<script src="(tasks[^"]*)"><\/script>/g))vm.runInContext(read(m[1]),ctx,{filename:m[1]});
 ctx.RT=RT;
 vm.runInContext(html.match(/<script>\n([\s\S]*?)<\/script>/)[1],ctx,{filename:'index.html'});
 const run=s=>vm.runInContext(s,ctx);
 return{run,alerts,els,body,store,RT,html:()=>els.app.innerHTML};
}
const P=(a,b)=>`S.players=[{n:'Ali',g:'${a}'},{n:'Ece',g:'${b}'}];`;

/* ---------- 1. Dosya listeleri ---------- */
const files=fs.readdirSync(ROOT).filter(f=>/^tasks.*\.js$/.test(f));
for(const f of files){
 ok(html.includes(`src="${f}"`),f+' index.html içinde');
 ok(read('sw.js').includes(`'${f}'`),f+' sw.js önbelleğinde');
 ok(new RegExp(' '+f.replace('.','\\.')+' ').test(read('.github/workflows/pages.yml')),f+' yayın listesinde');
}

ok((/const VER=(\d+)/.exec(html)||[])[1]===(/tod-v(\d+)/.exec(read('sw.js'))||[])[1],'VER ile sw.js sürümü aynı');

/* ---------- 2. Görev verisi ---------- */
const A=app(),T=A.run('TASKS'),E=A.run('TASKS_EN');
const TAG=/^(?:([ek])(?:>([ek]))?)?([!*~^@%&])?\|/,SH=/^([SPBA])([ek])?(?:>([ek]))?\|/;
const walk=(o,e,p,f)=>{if(Array.isArray(o)){ok(Array.isArray(e)&&e.length===o.length,p+' TR/EN sayısı eşit');o.forEach((s,i)=>f(s,e[i]||'',p,i));return}for(const k in o)walk(o[k],e[k]||{},p?p+'.'+k:k,f)};
const seen=new Map(),norm=s=>s.toLocaleLowerCase('tr').replace(/[^a-zçğıöşü0-9{}]+/g,' ').trim();
const bad=[];
walk(T,E,'',(s,e,p,i)=>{
 const R=p.startsWith('shower')?SH:TAG,m=R.exec(s),me=R.exec(e),tag=m?m[0]:'',txt=s.slice(tag.length),en=e.slice(me?me[0].length:0),at=p+'#'+i+' '+s;
 if(p.startsWith('shower')&&!m)bad.push('etiketsiz duş görevi: '+at);
 if(tag!==(me?me[0]:''))bad.push('TR/EN etiketi farklı: '+at);
 if(!txt.trim()||!en.trim())bad.push('boş metin: '+at);
 if(/\|/.test(txt))bad.push('tanınmayan etiket: '+at);
 for(const x of txt.matchAll(/\{([^}]*)\}('?)([a-zçğıöşü]*)/g))if(!/^[po]$/.test(x[1])||(x[2]&&!['nin','ye','yi','den','de','yle'].includes(x[3]))||(!x[2]&&x[3]))bad.push('bilinmeyen ek: '+at);
 if(/\{p\}/.test(en)&&!/\{p\}/.test(txt))0;
 if(!m||!m[p.startsWith('shower')?3:2])if(!p.startsWith('friend')&&/\b(him|his|he|she|her|hers|himself|herself)\b/i.test(en))bad.push('EN cinsiyetli zamir: '+at+' || '+e);
 if(/dare/.test(p)&&!tag.replace(/[^ek]/g,'')&&/içine gir(?!\.$)|penis|klitoris|sutyen/i.test(txt)&&!/battaniye|iç çamaşırının içine/.test(txt))bad.push('cinsiyet etiketi eksik: '+at);
 if(/mırılda(?!n)/.test(txt))bad.push('yazım (mırıldan): '+at);
 const pool=p.replace(/\.\d$/,''),key=pool+'|'+tag+'|'+norm(txt);
 if(seen.has(key))bad.push('tekrar: '+at+' = '+seen.get(key));else seen.set(key,p+'#'+i);
});
ok(!bad.length,'görev verisi temiz',bad.join('\n    '));
const SEXY=/seks|yatakta|sevişmek|sevişti|öpüş|çıplak|soyun|iç çamaşır|sutyen|külot|orgazm|bir gece geçir|en iyi öper|birlikte oldun|müsait misin|fantezi|(?:^|[^y])azdır/i;
const fs1=[...T.friend.truth,...T.friend.dare].filter(s=>SEXY.test(s));
ok(!fs1.length,'Arkadaş modunda seksi görev yok',fs1.join(' / '));
const dr=JSON.stringify([T,E]).match(/\bo (?:kıyafet|elbise)(?:yle|le|nin|yi)|\bin that (?:outfit|dress)/gi)||[];
ok(!dr.length,'görevlerde "o kıyafetle" kalıbı yok',dr.join(' / '));
const SEXYEN=/\bsex|\bin bed\b|naked|undress|\bstrip\b|lingerie|orgasm|spend a night|best kisser|made out|slept with|you up tonight/i;
const fs2=[...E.friend.truth,...E.friend.dare].filter(s=>SEXYEN.test(s));
ok(!fs2.length,'Arkadaş modunda seksi görev yok (EN)',fs2.join(' / '));

/* ---------- 3. 18+ onayı ---------- */
{const a=app();
 a.run("pickMode('couple')");
 ok(/18\+/.test(a.html())&&a.html().includes('coupleWhere()')&&!a.html().includes("setMode('couple')"),'Sevgili modu önce 18+ onayı ister');
 a.run('home()');ok(!/coupleWhere|setMode\('couple'\)|playHow/.test(a.html()),'ana ekrandan onaysız geçiş yok');
 a.run("pickMode('friend')");ok(!/18\+/.test(a.html())&&a.run('S.mode')==='friend','Arkadaş modu doğrudan açılır');
 a.run("playHow('call')");ok(a.html().includes(a.run("t('callW')")),'Görüntülü modda gizlilik uyarısı görünür');
 a.run("playHow('msg')");ok(a.html().includes(a.run("t('msgW')")),'Mesaj modunda gizlilik uyarısı görünür');}

/* ---------- 4. Oyun akışı: her mod, seviye ve cinsiyet ---------- */
for(const mode of ['couple','call','msg'])for(const g of ['ek','ke','ee','kk'])for(const lv of ["'auto'","'random'",1,2,3,4]){
 const a=app();a.run(`S.mode='${mode}';`+P(g[0],g[1])+`start();S.lvMode=${lv};`);
 const err=[];let repeat=0,last=null,bigger=0,strip=0,dressAfter=0;
 for(let n=0;n<240;n++){
  a.run(`pick(Math.random()<.4?'truth':'dare')`);
  const tk=a.run('S.task');
  if(!tk){err.push('tur '+n+': görev yok');break}
  const txt=a.run('taskText(S.task)'),raw=T[mode][tk.kind][tk.lv][tk.i],m=TAG.exec(raw)||[];
  if(!txt||/[{}|]/.test(txt)||/undefined/.test(txt))err.push('bozuk metin: '+txt);
  const act=g[n%2],par=g[1-n%2];
  if((m[1]&&m[1]!==act)||(m[2]&&m[2]!==par))err.push('yanlış cinsiyet: '+raw);
  if(txt===last)repeat++;last=txt;
  if(typeof lv==='number'&&tk.lv>lv)bigger++;
  if(m[3]==='~')strip++;
  if(m[3]==='!'&&a.run('S.stage')>=2)dressAfter++;
  a.run('done()');
 }
 const nm=`${mode} ${g} seviye ${lv}`;
 ok(!err.length&&!a.alerts.length,nm+' oynanır',[...new Set(err)].slice(0,3).join(' | ')+a.alerts.join());
 ok(!repeat,nm+' art arda aynı görev gelmez');
 ok(!bigger,nm+' sabit seviyenin üstüne çıkmaz','üst seviyeden '+bigger+' görev');
 ok(!dressAfter,nm+' soyduktan sonra giydirme gelmez');
 if((g==='ee'||g==='kk')&&(lv===3||lv===4))ok(strip>0,nm+' parça çıkarma görevleri gelebilir');
}
/* Havuz bitmeden tekrar yok */
{const a=app();a.run("S.mode='friend';S.players=[{n:'Ali',g:'e'},{n:'Can',g:'e'},{n:'Ece',g:'k'}];start()");
 const got=[];for(let n=0;n<300;n++){a.run("pick('dare')");got.push(a.run('S.task.i'));a.run('done()')}
 const uniq=new Set(got.slice(0,200));ok(uniq.size===200,'Arkadaş modu 200 turda tekrar etmez',uniq.size+'/200');}

/* ---------- 5. Duş modu ---------- */
for(const mode of ['call','msg'])for(const g of ['ek','ke','ee','kk'])for(const sh of [1,2,3])for(const lv of [1,2,3,4]){
 const a=app();a.run(`S.mode='${mode}';`+P(g[0],g[1])+`start();S.lvMode=${lv};S.sh=${sh};`);
 const err=[],lvs={1:0,2:0,3:0};
 for(let n=0;n<80;n++){
  a.run(`pick(Math.random()<.4?'truth':'dare')`);const tk=a.run('S.task'),i=n%2;
  if(!tk||!a.run('S.taskSh')){err.push('duş görevi gelmedi');break}
  const raw=(tk.kind==='truth'?T.shower.truth:T.shower[mode].dare)[tk.lv][tk.i],m=SH.exec(raw),me=(sh>>i)&1,pa=(sh>>(1-i))&1;
  const role=me&&pa?'B':me?'S':'P';lvs[tk.lv]++;
  if(!(m[1]===role||(m[1]==='A'&&me)))err.push('yanlış rol '+raw);
  if((m[2]&&m[2]!==g[i])||(m[3]&&m[3]!==g[1-i]))err.push('yanlış cinsiyet '+raw);
  a.run('done()');
 }
 ok(!err.length,`duş ${mode} ${g} sh${sh} seviye ${lv}`,err[0]);
 if(lv===1)ok(!lvs[3]&&!lvs[2],`duş ${mode} ${g} sh${sh}: Isınma'da yalnızca ısınma görevleri`,JSON.stringify(lvs));
}

/* ---------- 6. Arayüz hataları ---------- */
{const a=app();a.run("S.mode='couple';"+P('e','k')+'start()');
 a.run("S.task={kind:'truth',lv:3,i:TASKS.couple.truth[3].findIndex(s=>s.includes('10 dakikan olsa')),pi:1};game()");
 ok(!a.html().includes('startTimer'),'Doğruluk sorusunda sayaç çıkmaz');
 const b=app({lang:'en'});b.run("S.mode='call';"+P('k','e')+"start();S.task={kind:'dare',lv:2,i:TASKS.call.dare[2].findIndex(s=>s.includes('1 dakikalık yavaş bir dans')),pi:1};game()");
 ok(b.html().includes('startTimer(60)'),'sayaç süresi iki dilde aynı');}
{const a=app();a.run("S.mode='call';"+P('e','k')+"start();S.online=true;NET.code='ABCDE';showerSheet()");
 ok(a.body.children.length===1,'duş penceresi açıldı');
 a.run('onRoom(null)');ok(a.body.children.length===0,'oda kapanınca açık pencere de kapanır');}
{const a=app();a.run("S.mode='friend';S.players=[{n:'ilker',g:'e'},{n:'😀x',g:'k'}];start()");
 ok(a.html().includes('>İ<'),'Türkçe baş harf: ilker → İ');a.run('done()');ok(a.html().includes('>😀<'),'emoji ile başlayan isim bozulmaz');
 a.run("setMode('friend');S.players=[{n:'İlker',g:'e'}];S.tmpG='e';setup()");a.run("document.getElementById('nm').value='ilker';addPlayer()");
 ok(a.run('S.players.length')===1&&a.alerts.length===1,'İlker / ilker aynı isim sayılır');
 a.run("S.mode='couple';S.players=[{n:'Ali',g:'e'},{n:'$&',g:'k'}];start();S.task={kind:'truth',lv:1,i:10,pi:1}");
 ok(a.run('taskText(S.task)').includes("$&"),'özel karakterli isim metni bozmaz',a.run('taskText(S.task)'));}
{const a=app();a.run("S.mode='couple';"+P('e','k')+"start();S.task={kind:'dare',lv:1,i:0,pi:1};game();startTimer(30)");
 ok(JSON.parse(a.store.tod_game).tmr,'sayaç yenilemeden sonra da sürer');}
{const a=app();for(const [n,s,w] of [['Ali','ye',"Ali'ye"],['Mehmet','den',"Mehmet'ten"],['Burak','nin',"Burak'ın"],['Ayşe','nin',"Ayşe'nin"],['Gül','yi',"Gül'ü"],['Can','yle',"Can'la"],['Naz','de',"Naz'da"]])
 ok(a.run(`'${n}'+"'"+trEk('${n}','${s}')`)===w,'ek uyumu '+w);}

(async()=>{
 const a=app();a.run("S.mode='call';S.tmpG='e';genCode=(()=>{let n=0;return()=>n++?'BBBBB':'AAAAA'})();onlineSetup('call')");
 a.RT.rooms.AAAAA={dolu:1};a.run("document.getElementById('nm').value='Ali'");
 await a.run('createRoom()');
 ok(a.RT.rooms.AAAAA.dolu===1&&a.RT.rooms.BBBBB,'var olan oda kodunun üstüne yazılmaz');
 console.log(fails?`\n${fails}/${count} test başarısız`:`${count} testin hepsi geçti`);process.exit(fails?1:0);
})();
