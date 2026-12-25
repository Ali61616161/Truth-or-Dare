/* Duş modu (uzaktan): kim duştaysa ona göre görevler.
   Etiket: ROL[cinsiyet][>partnerCinsiyeti]|metin
   S = sıradaki kişi duşta, partner değil · P = partner duşta, sıradaki değil · B = ikisi de duşta · A = sıradaki duşta (partner olsun olmasın)
   Isı: 1 ısınma · 2 ateşli · 3 sınırsız */
(function(){
const mk=()=>({call:{dare:{1:[],2:[],3:[]}},msg:{dare:{1:[],2:[],3:[]}},truth:{1:[],2:[],3:[]}});
const T=TASKS.shower=mk(),E=TASKS_EN.shower=mk();
const C=(h,a,b)=>{T.call.dare[h].push(a);E.call.dare[h].push(b)};
const M=(h,a,b)=>{T.msg.dare[h].push(a);E.msg.dare[h].push(b)};
const Q=(h,a,b)=>{T.truth[h].push(a);E.truth[h].push(b)};

/* ================= GÖRÜNTÜLÜ · ISINMA ================= */
C(1,"A|Buğulu cama parmağınla {p}'nin baş harfini çiz, arkasından yavaşça kameraya doğru gülümse.","A|Draw {p}'s initial on the steamy glass with your finger, then slowly smile at the camera from behind it.");
C(1,"A|{p}'nin seçtiği bir şarkının nakaratını suyun altında söyle.","A|Sing the chorus of a song {p} picks under the water.");
C(1,"A|{p}'ye kullandığın şampuanı ya da duş jelini göster ve kokusunu tarif et.","A|Show {p} your shampoo or shower gel and describe its scent.");
C(1,"A|Kameraya sırtını dön ve suyun sırtından aşağı akışını {p}'ye 15 saniye izlet. Arkana bakma.","A|Turn your back to the camera and let {p} watch the water run down your back for 15 seconds. Don't look back.");
C(1,"A|{p}'ye suyu kaç derecede sevdiğini göster; buluşunca ortasını nasıl bulacağınızı konuşun.","A|Show {p} how hot you like the water and discuss how you'd meet in the middle.");
C(1,"A|Suyu bir anlığına soğuğa çevir ve 10 saniye dayan. Yüz ifadeni {p}'den saklamak yok.","A|Switch the water to cold for a moment and hold out for 10 seconds. No hiding your face from {p}.");
C(1,"A|Perdenin ya da camın arkasından {p}'ye önce sadece bir omzunu, sonra bir bacağını göster.","A|From behind the curtain or glass, show {p} first just one shoulder, then one leg.");
C(1,"A|Suyun altında {p}'nin seçtiği bir şarkıyla yavaşça dans et; şarkının ilk nakaratına kadar durmak yok.","A|Dance slowly under the water to a song {p} picks; no stopping until the first chorus.");
C(1,"A|Islak elini buğulu cama bastır, avucunun izini bırak ve izin arkasından {p}'ye göz kırp.","A|Press your wet hand on the steamy glass, leave a palm print and wink at {p} from behind it.");
C(1,"A|Kamerayı biraz aşağı indir ve köpüklü ellerini omuzlarından kollarına doğru yavaşça gezdir.","A|Lower the camera a little and slowly run your soapy hands from your shoulders down your arms.");
C(1,"A|Saçlarını şampuanla ve köpükten komik bir saç modeli yap; {p} puan versin.","A|Shampoo your hair into a funny foam hairstyle and let {p} score it.");
C(1,"Ak|Saçını nasıl yıkadığını {p}'ye adım adım göster.","Ak|Show {p} step by step how you wash your hair.");
C(1,"Ae|Kameraya dönük dur, kollarını yukarı kaldır ve suyun göğsünden karnına akışını {p}'ye göster.","Ae|Face the camera, raise your arms and show {p} the water running from your chest down to your stomach.");
C(1,"P|{p} duşta: ekranı tam boy yap ve 30 saniye hiç konuşmadan sadece onu izle. Sonra en çok baktığın yeri kendi vücudunda göster.","P|{p} is in the shower: make the screen full size and watch them for 30 seconds without a word. Then point to the spot you looked at most on your own body.");
C(1,"P|{p} duşa girdi diye sen de kendini serbest bırak: üstündekini çıkar ve ona sadece iç çamaşırınla el salla.","P|{p} is in the shower, so let yourself go too: take your top off and wave at them in just your underwear.");
C(1,"P|{p}'ye duşta dinlemesi için bir şarkı aç.","P|Play {p} a song for the shower.");
C(1,"P|{p}'ye neresini sabunlamasını istediğini işaret parmağınla kendi vücudunda göster; o da oradan başlasın.","P|Point on your own body to where you want {p} to start soaping; they start right there.");
C(1,"B|İkiniz de suyu aynı anda açın ve aynı anda kameraya dönün; ilk gülümseyen diğerine ıslak bir öpücük gönderir.","B|Both of you turn the water on at the same time and face the camera together; whoever smiles first sends the other a wet kiss.");
C(1,"B|Buğulu aynalarınıza aynı anda birer kalp çizin, sonra kalbin ortasından birbirinize bakın.","B|Each draw a heart on your steamy mirrors at the same time, then look at each other through the middle of it.");
C(1,"B|İkiniz de kameraya arkanızı dönün ve aynı anda omzunuzun üstünden bakın; ilk kıkırdayan sırtına soğuk su tutar.","B|Both turn your backs to the camera and look over your shoulders at the same moment; whoever giggles first holds cold water on their back.");

/* ================= GÖRÜNTÜLÜ · ATEŞLİ ================= */
C(2,"A|Kamerayı biraz geri çek ve {p}'ye baştan ayağa çıplak, suyun altında kendini göster. 10 saniye kıpırdama.","A|Pull the camera back and show {p} all of you, naked under the water, head to toe. Don't move for 10 seconds.");
C(2,"A|Köpüklü ellerini göğsünde yavaş daireler çizerek gezdir; {p} 'yeter' diyene kadar durma.","A|Move your soapy hands over your chest in slow circles; don't stop until {p} says 'enough'.");
C(2,"A|Köpüklü elini bacağının iç tarafında yukarı doğru gezdir; {p} 'dur' deyince olduğun yerde kal.","A|Slide your soapy hand up the inside of your thigh; when {p} says 'stop', freeze right there.");
C(2,"A|Duş jelini göğsüne damlat ve {p}'nin söylediği hızda dağıt: o 'yavaş' derse yavaş, 'hızlı' derse hızlı.","A|Drip shower gel onto your chest and spread it at the speed {p} calls: slow when they say slow, fast when they say fast.");
C(2,"A|Bir ayağını küvetin ya da duvarın kenarına koy ve bacağını köpükle baştan sona yavaşça sabunla.","A|Put one foot up on the edge of the tub or wall and slowly soap your whole leg from bottom to top.");
C(2,"A|Suyu kapat, vücudundaki son köpüğü ellerinle yavaşça sıyır ve {p}'ye ıslak, çıplak halinle bir tur dön.","A|Turn off the water, slowly wipe the last of the foam off with your hands and do a full turn for {p}, wet and naked.");
C(2,"A|Kameraya arkanı dön, hafifçe eğil ve suyu belinden kalçana doğru tut. Arkana bakarak {p}'ye gülümse.","A|Turn around, lean forward slightly and aim the water from your lower back to your butt. Smile back at {p}.");
C(2,"A|{p}'ye vücudunun en hassas üç yerini göster ve her birine sırayla suyu tut; tepkini saklama.","A|Show {p} the three most sensitive spots on your body and hold the water on each in turn; don't hide your reaction.");
C(2,"A|{p} kameraya ne kadar yaklaşmanı istiyorsa o kadar yaklaş; nereyi görmek istediğini o seçsin, sen 10 saniye göster.","A|Get as close to the camera as {p} wants; they choose what they want to see and you show it for 10 seconds.");
C(2,"Ak|Göğüslerini köpükle kapla, sonra suyun köpüğü yavaş yavaş akıtmasına izin ver ve çıplak göğüslerini {p}'ye göster.","Ak|Cover your breasts in foam, let the water slowly wash it away and show {p} your bare breasts.");
C(2,"Ak|Göğüslerini köpüklü ellerinle kavra, yavaşça sık ve meme uçlarını parmaklarının arasında gezdir.","Ak|Cup your breasts in your soapy hands, squeeze slowly and roll your nipples between your fingers.");
C(2,"Ak|Bacağını kenara koy, köpüğü bacağının içinden yukarı doğru sür ve tam bacak arasına gelmeden dur. {p}'ye bak.","Ak|Put your leg up, spread the foam up your inner thigh and stop just before you reach between your legs. Look at {p}.");
C(2,"Ak|Duş başlığını göğüslerine tut ve suyun basıncını {p} söyleyene kadar artır.","Ak|Hold the shower head to your breasts and turn up the pressure until {p} tells you to stop.");
C(2,"Ae|Kamerayı geri çek, bir elini fayansa daya ve suyun göğsünden aletine kadar akışını {p}'ye izlet.","Ae|Pull the camera back, put one hand on the tiles and let {p} watch the water run from your chest down to your cock.");
C(2,"Ae|Aletini köpükle kapla ama dokunma; sadece köpüğün yavaşça kaymasını {p}'ye izlet.","Ae|Cover your cock in foam but don't touch it; just let {p} watch the foam slowly slide off.");
C(2,"Ae|Kollarını kaldır, karın kaslarını sık ve köpüğün kasların arasından aşağı akışını {p}'ye göster.","Ae|Raise your arms, tense your abs and show {p} the foam running down between the muscles.");
C(2,"P|{p} duşta: ona vücudunun hangi yerini sabunlamasını istediğini sırayla işaret et; o da her yeri kamerada sabunlasın.","P|{p} is in the shower: point to each part of their body you want soaped, one by one, and they soap each on camera.");
C(2,"P|{p} duşta diye sen de giyinik kalma: tamamen soyun ve görev bitene kadar onunla birlikte çıplak kal.","P|{p} is in the shower, so you don't stay dressed either: strip completely and stay naked with them until this task is over.");
C(2,"P|{p}'ye 'dön' de; arkasını dönsün ve sen 'tamam' diyene kadar kalçasını sabunlasın.","P|Tell {p} to turn around; they soap their butt until you say 'okay'.");
C(2,"P|Kendi parmağını yala ve {p}'ye o parmağı vücudunun neresinde gezdirmesini istediğini göster; o da aynısını yapsın.","P|Lick your own finger and show {p} where you want them to trail theirs; they do exactly that.");
C(2,"P|{p}'ye suyu kapatmasını söyle ve ıslak, çıplak haliyle kameraya yaklaşmasını iste. Ona nasıl baktığını saklama.","P|Ask {p} to turn off the water and come close to the camera, wet and naked. Don't hide how you look at them.");
C(2,"Pe>k|{p}'ye köpüğü göğüslerine nasıl sürmesini istediğini ellerinle havada göster; o da aynısını yapsın.","Pe>k|Show {p} in the air with your hands how you want her to spread foam over her breasts; she copies you.");
C(2,"Pk>e|{p}'ye köpüklü elini nereye kadar indirmesini istediğini parmağınla göster; o da yavaşça oraya insin.","Pk>e|Show {p} with your finger how far down you want his soapy hand to go; he slowly goes there.");
C(2,"B|İkiniz de köpüklü ellerinizi göğsünüze koyun; {p} ellerini hangi yöne gezdirirse sen de aynısını yap, ayna gibi.","B|Both put your soapy hands on your chests; wherever {p} moves their hands, you do the same, like a mirror.");
C(2,"B|İkiniz de kamerayı geri çekin ve aynı anda baştan ayağa çıplak durun; 10 saniye sadece birbirinize bakın.","B|Both pull your cameras back and stand naked head to toe at the same time; just look at each other for 10 seconds.");
C(2,"B|Sırayla birbirinize bir vücut bölgesi söyleyin; ikiniz de o bölgeyi aynı anda sabunlayın. Beş tur.","B|Take turns naming a body part; you both soap it at the same time. Five rounds.");

/* ================= GÖRÜNTÜLÜ · SINIRSIZ ================= */
C(3,"A|{p} 'dur' diyene kadar kendine dokun; dediği anda elini çek, 20 saniye bekle, sonra kaldığın yerden devam et.","A|Touch yourself until {p} says 'stop'; the moment they do, pull your hand away, wait 20 seconds, then pick up where you left off.");
C(3,"A|2 dakika boyunca {p}'nin komutlarıyla kendine dokun: 'yavaş' dedikçe yavaşla, 'hızlı' dedikçe hızlan.","A|For 2 minutes, touch yourself on {p}'s commands: slow down when they say 'slow', speed up when they say 'fast'.");
C(3,"A|Suyun altında {p} için boşal: kameraya bakarak ve adını söyleyerek.","A|Come for {p} under the water: looking into the camera and saying their name.");
C(3,"A|Arkanı dön, eğil ve köpüklü elini kalçalarının arasından aşağı kaydır. Omzunun üstünden {p}'ye bak.","A|Turn around, bend over and slide your soapy hand down between your cheeks. Look back at {p} over your shoulder.");
C(3,"A|Kamerayı yere yakın koy, üstünde dur ve {p}'ye aşağıdan bakış açısıyla kendine dokun.","A|Put the camera low near the floor, stand over it and touch yourself for {p} from that angle.");
C(3,"A|{p}'ye en çok hangi pozisyonda onu istediğini kendi vücudunla, suyun altında göster ve o pozisyonda kendine dokun.","A|Show {p} with your own body, under the water, the position you want them in most, and touch yourself in that position.");
C(3,"A|Kamerayı istediği yere koyması için {p}'ye yön sor; o açıdan 1 dakika kendine dokun ve sesini kısma.","A|Ask {p} where to put the camera; touch yourself from that angle for a minute without holding back your voice.");
C(3,"Ak|Bacaklarını aç, köpüklü parmaklarını bacak arana indir ve {p}'ye 1 dakika kendine nasıl dokunduğunu göster.","Ak|Spread your legs, slide your soapy fingers between them and show {p} for a full minute how you touch yourself.");
C(3,"Ak|Duş başlığını bacak arana tut, basıncı ayarla ve zevkten kıvrılırken yüzünü {p}'den saklama.","Ak|Hold the shower head between your legs, set the pressure and don't hide your face from {p} as you squirm.");
C(3,"Ak|Fayansa yaslan, bir elinle göğsünü sıkarken diğer elinle klitorisini ovala; hızı {p} söylesin.","Ak|Lean on the tiles, squeeze your breast with one hand and rub your clit with the other; {p} sets the speed.");
C(3,"Ak|İki parmağını yavaşça içine sok ve kameraya bakarak 30 saniye ritim tut. Ritmi {p} değiştirebilir.","Ak|Slowly slide two fingers inside and keep a rhythm for 30 seconds while looking at the camera. {p} may change the rhythm.");
C(3,"Ak|Bir ayağını kenara koy, duş başlığını aşağıdan tut ve suyu bacak arana yavaşça yaklaştır; {p} 'şimdi' deyince değdir.","Ak|Put one foot up, hold the shower head from below and slowly bring the water closer between your legs; touch it there when {p} says 'now'.");
C(3,"Ak|Kamerayı yere koy, üstüne çömel ve parmaklarınla kendini aç; {p} ne görmek istiyorsa göster.","Ak|Put the camera on the floor, squat over it and spread yourself open with your fingers; show {p} whatever they want to see.");
C(3,"Ak|Fayansa dönüp ellerini duvara daya, kalçanı kameraya doğru it ve {p}'ye arkandan nasıl alınmak istediğini göster.","Ak|Turn to the tiles, put your hands on the wall, push your hips back to the camera and show {p} how you want to be taken from behind.");
C(3,"Ak|Kendine dokunurken boşalmaya yaklaştığında {p}'ye söyle; o 'gel' demeden bitirmek yasak.","Ak|Tell {p} when you're getting close while touching yourself; you're not allowed to finish until they say 'come'.");
C(3,"Ae|Köpüklü elinle aletini kavra ve {p}'nin gözlerinin içine bakarak 1 dakika yavaş yavaş okşa.","Ae|Grip your cock with a soapy hand and stroke it slowly for a minute, looking straight into {p}'s eyes.");
C(3,"Ae|Bir elini fayansa daya, diğeriyle kendini okşa; kameranın açısını {p} söylesin.","Ae|Put one hand on the tiles and stroke yourself with the other; {p} chooses the camera angle.");
C(3,"Ae|Aletini köpükle kapla, uç kısmında parmaklarınla yavaş daireler çiz ve hızını {p}'ye bırak.","Ae|Cover your cock in foam, draw slow circles around the tip with your fingers and let {p} set the pace.");
C(3,"Ae|Kamerayı aşağıdan tut ve aletini sabunlarken {p}'ye o açıdan baktır.","Ae|Hold the camera low and let {p} look up at you from that angle as you soap your cock.");
C(3,"Ae|Kameraya iyice yaklaştır, sertleşmiş aletinden suyun damlamasını {p}'ye 10 saniye izlet.","Ae|Bring the camera in close and let {p} watch the water drip from your hard cock for 10 seconds.");
C(3,"Ae|Boşalırken kamerayı aletine çevir ve {p}'nin her şeyi görmesine izin ver.","Ae|Point the camera at your cock as you come and let {p} see everything.");
C(3,"P|{p} duşta: sen de soyun ve onu izlerken kendine dokun. İkiniz de birbirinizin yüzünü görecek şekilde durun.","P|{p} is in the shower: strip and touch yourself while you watch them. Position yourselves so you can both see each other's faces.");
C(3,"P|2 dakika boyunca {p}'yi yönet: önce nereye dokunacağını, sonra hangi hızda olacağını sen söyle. O yapacak, sen izleyeceksin.","P|Direct {p} for 2 minutes: you say where they touch first, then how fast. They do it, you watch.");
C(3,"P|{p} kendine dokunurken sen de dokun ama ondan önce boşalmak yasak. O bitirene kadar dayan.","P|Touch yourself while {p} does, but you're not allowed to come before them. Hold out until they finish.");
C(3,"P|{p}'ye suyun altında diz çökmesini söyle ve kameraya yaklaşıp ağzını açmasını iste. Sen de ona ne yapacağını göster.","P|Tell {p} to kneel under the water, come close to the camera and open their mouth. Show them what you'd do.");
C(3,"P|{p}'nin vücudunda en çok dokunmak istediğin yeri kameraya yaklaşarak öp; o da o yere kendisi, senin hızında dokunsun.","P|Kiss the screen over the spot on {p}'s body you most want to touch; they touch that spot themselves, at your pace.");
C(3,"Pe>k|{p}'ye duş başlığını bacak arasına tutmasını söyle ve onu izlerken kendini okşa.","Pe>k|Tell {p} to hold the shower head between her legs and stroke yourself while you watch her.");
C(3,"Pe>k|{p}'ye fayansa yaslanıp kalçasını kameraya çevirmesini söyle; sen de onu öyle izlerken kendini okşa.","Pe>k|Tell {p} to lean on the tiles with her hips turned to the camera; stroke yourself while you watch her like that.");
C(3,"Pe>k|{p}'ye iki parmağını içine sokmasını söyle; ritmi sen ver, o senin saydığın tempoda gitsin.","Pe>k|Tell {p} to slide two fingers inside herself; you set the rhythm and she follows your count.");
C(3,"Pk>e|{p}'ye köpüklü eliyle aletini okşamasını söyle; sen de göğüslerini sıkarken onu izle.","Pk>e|Tell {p} to stroke his cock with a soapy hand; squeeze your breasts while you watch him.");
C(3,"Pk>e|{p}'ye boşalırken kamerayı aletine çevirmesini söyle; sen de o sırada kendine dokun.","Pk>e|Tell {p} to point the camera at his cock when he comes; touch yourself while he does.");
C(3,"Pk>e|{p}'nin okşama hızını sen yönet: el çırptıkça hızlansın, durduğunda dursun. 2 dakika.","Pk>e|You control {p}'s stroking speed: faster each time you clap, stop when you stop. 2 minutes.");
C(3,"B|Aynı anda kendinize dokunun; boşalmaya ilk yaklaşan 'dur' desin, ikiniz de 10 saniye durun, sonra devam edin.","B|Touch yourselves at the same time; whoever gets close first says 'stop', you both pause for 10 seconds, then carry on.");
C(3,"B|İkiniz de duş başlığını bacak aranıza tutun; suyun sıcaklığını ve basıncını {p} seçsin.","B|Both hold your shower heads between your legs; {p} chooses the temperature and pressure.");
C(3,"B|{p} ne yaparsa aynısını yap: eli nereye inerse seninki de oraya, hangi hızdaysa sen de o hızda. 2 dakika.","B|Copy {p} exactly: wherever their hand goes, yours goes too, at the same speed. 2 minutes.");
C(3,"B|Birlikte boşalmaya çalışın: yaklaştıkça birbirinize haber verin ve aynı anda bitirin.","B|Try to come together: tell each other as you get close and finish at the same moment.");
C(3,"Bk>e|Parmaklarını içine sok ve {p}'nin okşama temposuna uy; o hızlanırsa sen de hızlan.","Bk>e|Slide your fingers inside and match {p}'s stroking rhythm; when he speeds up, so do you.");

/* ================= MESAJ · ISINMA ================= */
M(1,"A|Buğulu aynada kendi silüetinin fotoğrafını çek ve {p}'ye gönder.","A|Take a photo of your silhouette in the steamy mirror and send it to {p}.");
M(1,"A|Islak saçlarının ve çıplak omuzlarının fotoğrafını çekip gönder.","A|Send a photo of your wet hair and bare shoulders.");
M(1,"A|Su damlalarının boynundan aşağı aktığı yakın bir fotoğraf gönder.","A|Send a close-up of water drops running down your neck.");
M(1,"A|Buğulu cama {p}'nin adını yaz ve arkasında silüetin görünecek şekilde fotoğrafla.","A|Write {p}'s name on the steamy glass and photograph it with your silhouette behind it.");
M(1,"A|Perdenin arkasından sadece bir bacağının göründüğü bir fotoğraf gönder.","A|Send a photo with only one leg peeking out from behind the curtain.");
M(1,"A|10 saniyelik bir video çek: suyu aç, elini suyun altına tut ve kameraya göz kırp.","A|Film a 10-second video: turn on the water, hold your hand under it and wink at the camera.");
M(1,"A|Köpüklü ellerinin ve kollarının fotoğrafını gönder; köpük ne kadar çoksa o kadar iyi.","A|Send a photo of your soapy hands and arms; the more foam the better.");
M(1,"A|Duştan çıkmadan, ıslak sırtının aynadaki fotoğrafını gönder.","A|Before you step out, send a mirror photo of your wet back.");
M(1,"P|{p} duşa girdi: ona yataktan, sadece iç çamaşırınla bir fotoğraf gönder.","P|{p} just got in the shower: send them a photo from bed in just your underwear.");
M(1,"P|Kendi vücudunda, {p}'nin şu an sabunlamasını istediğin yeri işaret ettiğin bir fotoğraf gönder.","P|Send a photo pointing to the spot on your own body you want {p} to soap right now.");
M(1,"B|Aynı anda ikiniz de buğulu aynadan bir silüet fotoğrafı gönderin.","B|Both send a silhouette photo from your steamy mirrors at the same time.");
M(1,"B|İkiniz de ıslak saçlı bir selfie gönderin; hangisi daha çekici, ikiniz de dürüstçe oylayın.","B|Both send a wet-hair selfie; vote honestly on which is hotter.");

/* ================= MESAJ · ATEŞLİ ================= */
M(2,"A|Köpüklü göğsünün fotoğrafını çek; köpük yalnızca en kritik yerleri kapatsın.","A|Photograph your soapy chest with the foam covering only the most important spots.");
M(2,"A|Arkandan, kalçalarının ve sırtından akan suyun göründüğü bir ayna fotoğrafı gönder.","A|Send a mirror photo from behind showing your butt and the water running down your back.");
M(2,"A|15 saniyelik bir video çek: duş başlığını boynundan göğsüne doğru yavaşça gezdir.","A|Film 15 seconds of slowly moving the shower head from your neck down to your chest.");
M(2,"A|Baştan ayağa çıplak, buğulu aynada bir fotoğraf çek ve 1× olarak gönder.","A|Take a full-length naked photo in the steamy mirror and send it as view-once.");
M(2,"A|Islak vücudunu fayansa yasladığın bir fotoğraf gönder; yüzünde {p}'yi düşündüğün belli olsun.","A|Send a photo pressed against the tiles, with your face making it clear you're thinking of {p}.");
M(2,"A|{p}'nin seçtiği vücut bölgeni sabunlarken 10 saniyelik bir video çekip gönder.","A|Film 10 seconds of soaping the body part {p} chooses and send it.");
M(2,"A|Köpüklü elinin bacağının iç tarafından yukarı çıktığı 10 saniyelik bir video gönder; en kritik anda kes.","A|Send 10 seconds of your soapy hand moving up your inner thigh; cut it at the most crucial moment.");
M(2,"A|Suyun göbeğinin altına kadar aktığı, tam sınırda kesilmiş bir fotoğraf gönder.","A|Send a photo of the water running below your navel, cropped right at the edge.");
M(2,"A|Duştan çıkınca havluya sarılmadan, ıslak ve çıplak bir ayna fotoğrafı gönder.","A|When you step out, send a wet, naked mirror photo before you reach for the towel.");
M(2,"Ak|Göğüslerinden köpüğün aktığı anı yakalayan 1× bir fotoğraf gönder.","Ak|Send a view-once photo catching the moment foam slides off your breasts.");
M(2,"Ak|Göğüslerini köpüklü ellerinle sıktığın 10 saniyelik bir video gönder.","Ak|Send a 10-second video of you squeezing your breasts with soapy hands.");
M(2,"Ak|Yandan, belinden kalçana inen kıvrımın göründüğü ıslak bir fotoğraf gönder.","Ak|Send a wet side shot showing the curve from your waist down to your hip.");
M(2,"Ae|Karnından aşağı inen köpüğün, bel çizginin hemen altına kadar göründüğü bir fotoğraf gönder.","Ae|Send a photo of the foam running down your stomach to just below your waistline.");
M(2,"Ae|Kollarını kaldırıp karnını sıktığın, suyun kasların arasından aktığı bir fotoğraf gönder.","Ae|Send a photo with your arms up and abs tensed, water running between the muscles.");
M(2,"Ae|Köpükle kaplı aletinin, köpük yavaşça kayarken çekilmiş 1× bir fotoğrafını gönder.","Ae|Send a view-once photo of your cock covered in foam as it slowly slides off.");
M(2,"P|{p} duşta: ona yatakta çıplak, sadece çarşafla örtündüğün bir fotoğraf gönder.","P|{p} is in the shower: send them a photo of you naked in bed, covered only by the sheet.");
M(2,"P|{p}'den 1× bir fotoğraf iste ve karşılığında sen de aynı açıdan çıplak bir fotoğraf gönder.","P|Ask {p} for a view-once photo and send back a naked one from the same angle.");
M(2,"P|Şu an duşta yanında olsan {p}'nin ilk neresini öpeceğini, kendi vücudunda o yeri gösterip fotoğrafla.","P|Show on your own body the first place you'd kiss {p} if you were in the shower with them, and photograph it.");
M(2,"P|{p}'ye kendine dokunmaya başladığın, elinin iç çamaşırının içine girdiği bir fotoğraf gönder.","P|Send {p} a photo of you starting to touch yourself, your hand slipping inside your underwear.");
M(2,"B|İkiniz de aynı açıdan, arkadan ve aynadan çıplak bir fotoğraf çekin ve aynı anda gönderin.","B|Both take a naked mirror photo from behind at the same angle and send them at the same moment.");
M(2,"B|İkiniz de köpüklü göğsünüzün fotoğrafını aynı anda 1× gönderin.","B|Both send a view-once photo of your soapy chests at the same time.");
M(2,"B|Sırayla birbirinize bir vücut bölgesi seçin; ikiniz de o bölgenin ıslak fotoğrafını gönderin. Üç tur.","B|Take turns picking a body part; you both send a wet photo of it. Three rounds.");

/* ================= MESAJ · SINIRSIZ ================= */
M(3,"A|Kendine dokunurken çektiğin 15 saniyelik 1× bir video gönder; yüzün de görünsün.","A|Send a 15-second view-once video of you touching yourself, with your face in frame.");
M(3,"A|Boşalma anını 1× video olarak gönder; yüzün mutlaka görünsün.","A|Send the moment you come as a view-once video; your face must be in it.");
M(3,"A|{p}'nin her mesajında bir adım ileri git: önce dokun, sonra hızlan, sonra dur. Her adımı 5 saniyelik videoyla gönder.","A|Go one step further with each message from {p}: touch, speed up, stop. Send each step as a 5-second video.");
M(3,"A|Arkanı dönüp eğil ve aynadan çekilmiş 1× bir fotoğraf gönder; köpüklü elin kalçalarının arasında olsun.","A|Turn around, bend over and send a view-once mirror photo with your soapy hand between your cheeks.");
M(3,"A|Kamerayı yere koy, üstünde dur ve aşağıdan çekilmiş 1× bir fotoğraf gönder.","A|Put the camera on the floor, stand over it and send a view-once photo from below.");
M(3,"Ak|Bacaklarını açıp duş başlığını bacak arana tuttuğun 15 saniyelik 1× bir video gönder.","Ak|Send a 15-second view-once video of you holding the shower head between your spread legs.");
M(3,"Ak|Parmaklarını bacak aranda gezdirdiğin yakın çekim bir 1× video gönder.","Ak|Send a close-up view-once video of your fingers moving between your legs.");
M(3,"Ak|Fayansa yaslanmışken, bir elin göğsünde diğeri bacak aranda çekilmiş 1× bir fotoğraf gönder.","Ak|Send a view-once photo leaning on the tiles, one hand on your breast and the other between your legs.");
M(3,"Ak|İki parmağını içine soktuğun 10 saniyelik 1× bir video gönder.","Ak|Send a 10-second view-once video of two fingers sliding inside you.");
M(3,"Ak|Dizlerinin üstünde, ağzın açık ve dilin dışarıda, yukarı bakarak çekilmiş 1× bir fotoğraf gönder.","Ak|Send a view-once photo on your knees, mouth open, tongue out, looking up.");
M(3,"Ak|Parmaklarınla kendini açtığın yakın bir 1× fotoğraf gönder.","Ak|Send a close-up view-once photo of you spreading yourself open with your fingers.");
M(3,"Ae|Köpüklü elinle kendini okşadığın 15 saniyelik 1× bir video gönder.","Ae|Send a 15-second view-once video of you stroking yourself with a soapy hand.");
M(3,"Ae|Sertleşmiş aletinden suyun aktığı yakın bir 1× fotoğraf gönder.","Ae|Send a close-up view-once photo of water running off your hard cock.");
M(3,"Ae|Boşalırken aletini çektiğin 1× bir video gönder.","Ae|Send a view-once video filmed on your cock as you come.");
M(3,"Ae|Aletinin uç kısmında köpüklü parmaklarınla daireler çizdiğin 10 saniyelik 1× bir video gönder.","Ae|Send a 10-second view-once video of soapy fingers circling the tip of your cock.");
M(3,"Ae|Bir elin fayansta, diğeri aletinde; aynadan çekilmiş 1× bir fotoğraf gönder.","Ae|Send a view-once mirror photo with one hand on the tiles and the other on your cock.");
M(3,"P|{p} duşta: sen de kendine dokunduğun 15 saniyelik 1× bir video gönder ve ona ne yaptığını göster.","P|{p} is in the shower: send a 15-second view-once video of you touching yourself so they see what you're doing.");
M(3,"P|{p}'ye duşta kendine nasıl dokunmasını istediğini adım adım yaz; o her adımın videosunu göndersin.","P|Write {p} step by step how you want them to touch themselves in the shower; they send a video of each step.");
M(3,"Pe>k|{p}'den duş başlığını bacak arasına tutarken bir video iste; karşılığında sen sertleşmiş halinin fotoğrafını gönder.","Pe>k|Ask {p} for a video holding the shower head between her legs; send a photo of how hard you are in return.");
M(3,"Pe>k|{p}'ye fayansa yaslanıp kalçasını kameraya çevirdiği bir 1× fotoğraf göndermesini söyle; sen de kendini okşadığın bir video gönder.","Pe>k|Tell {p} to send a view-once photo leaning on the tiles with her hips to the camera; send her a video of you stroking yourself.");
M(3,"Pk>e|{p}'den kendini okşadığı bir video iste; karşılığında sen göğüslerini sıktığın bir video gönder.","Pk>e|Ask {p} for a video of him stroking himself; send one of you squeezing your breasts in return.");
M(3,"Pk>e|{p}'den boşalma anını 1× video olarak göndermesini iste; sen de o videoyu izlerken kendine dokunduğun bir fotoğraf gönder.","Pk>e|Ask {p} to send the moment he comes as a view-once video; send a photo of you touching yourself while you watch it.");
M(3,"B|Aynı anda kendinize dokunduğunuz 15'er saniyelik 1× videolar gönderin.","B|Send each other 15-second view-once videos of you touching yourselves at the same time.");
M(3,"B|{p} ne yaparsa aynısını yap ve 5 saniyelik videolarla birbirinize gösterin: nereye dokunursa, ne hızda giderse. Beş tur.","B|Copy whatever {p} does and show each other in 5-second videos: where they touch, how fast they go. Five rounds.");

/* ================= DOĞRULUK (iki modda da) ================= */
Q(1,"A|Duşta en çok hangi şarkıyı söylersin, ve şu an {p} için hangisini söylerdin?","A|What song do you sing most in the shower, and which one would you sing for {p} right now?");
Q(1,"A|Duşta hiç {p}'yi düşündün mü? Aklından ne geçti?","A|Have you ever thought about {p} in the shower? What went through your mind?");
Q(1,"A|Şu an {p} kapıyı çalsa ne derdin?","A|If {p} knocked on the door right now, what would you say?");
Q(1,"A|Duşta kendini en seksi hissettiğin an hangisi?","A|When do you feel sexiest in the shower?");
Q(1,"P|{p}'yi şu an duşta hayal ettiğinde aklına gelen ilk sahne ne?","P|When you picture {p} in the shower right now, what's the first scene that comes to mind?");
Q(1,"P|{p}'nin duştan çıktıktan sonraki hangi halini en çok seviyorsun?","P|What's your favourite version of {p} right after a shower?");
Q(1,"B|Birlikte duş alsaydınız, kim kimi sabunlardı?","B|If you showered together, who would soap whom?");
Q(1,"B|Birlikte duş almak mı, birlikte banyo yapmak mı? Neden?","B|A shower together or a bath together? Why?");
Q(2,"A|Duşta kendine en son ne zaman dokundun ve aklında kim vardı?","A|When did you last touch yourself in the shower, and who was on your mind?");
Q(2,"A|Şu an {p} yanında olsa, duşta ilk ne yapmasını isterdin?","A|If {p} were here now, what's the first thing you'd want them to do in the shower?");
Q(2,"A|Vücudunun en çok {p}'nin sabunlamasını istediğin yeri neresi?","A|Which part of your body would you most like {p} to soap?");
Q(2,"A|Duşta {p}'nin seni arkandan sarmasını mı, yoksa karşına geçip öpmesini mi istersin?","A|In the shower, would you rather {p} wrapped around you from behind or stood in front of you and kissed you?");
Q(2,"P|{p}'nin vücudunda en çok sabunlamak istediğin yer neresi?","P|Which part of {p}'s body would you most like to soap?");
Q(2,"P|{p} şu an seni görmeden duşta; ona söylemeye cesaret edemediğin bir şeyi itiraf et.","P|{p} is in the shower and can't see you; confess something you've never dared to tell them.");
Q(2,"B|Birlikte bir duşta en çok yapmak istediğin şey ne?","B|What would you most want to do in a shower together?");
Q(2,"B|Birlikte duştayken ilk dokunuşu kim yapardı ve nereye?","B|In the shower together, who'd make the first touch, and where?");
Q(3,"A|Duşta kendini tatmin ederken en çok hangi fanteziyi düşünürsün?","A|What fantasy do you think about most when you pleasure yourself in the shower?");
Q(3,"A|Duşta {p}'nin sana yapmasını istediğin en kirli şey ne?","A|What's the dirtiest thing you want {p} to do to you in the shower?");
Q(3,"A|Duşta en çok hangi pozisyonda sevişmek isterdin?","A|What position would you most want to have sex in, in the shower?");
Q(3,"A|Duşta {p}'nin önünde diz çökmek mi, onun senin önünde diz çökmesi mi?","A|In the shower, would you rather kneel in front of {p} or have them kneel in front of you?");
Q(3,"Ak|Duş başlığını hiç zevk için kullandın mı? Nasıl?","Ak|Have you ever used the shower head for pleasure? How?");
Q(3,"Ae|Duşta en son ne zaman boşaldın ve kimi düşünüyordun?","Ae|When did you last come in the shower, and who were you thinking about?");
Q(3,"P|{p} şu an duşta: yanında olsan onu duvara yaslayıp ne yapardın, adım adım anlat.","P|{p} is in the shower right now: if you were there, what would you do after pressing them against the wall? Step by step.");
Q(3,"P|{p}'yi duşta izlerken en çok neyi yapmak istiyorsun? Hiçbir şeyi saklamadan söyle.","P|Watching {p} in the shower, what do you want to do most? Hold nothing back.");
Q(3,"B|Birlikte duştayken {p}'nin seni fayansa yaslamasını mı istersin, yoksa senin onu mu?","B|In the shower together, would you rather {p} pressed you against the tiles, or you pressed them?");
Q(3,"B|Aynı duşta olsaydınız şu an kimin ağzı nerede olurdu?","B|If you were in the same shower right now, whose mouth would be where?");
})();
