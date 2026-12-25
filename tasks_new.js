/* Yeni paket (TR + EN): Arkadaş + Sevgili (yan yana, görüntülü, mesaj) 1. ve 2. seviye. */
(function(){
const E=TASKS_EN;
const ft=(a,b)=>{TASKS.friend.truth.push(a);E.friend.truth.push(b)};
const fd=(a,b)=>{TASKS.friend.dare.push(a);E.friend.dare.push(b)};
const add=(m,t,l,a,b)=>{TASKS[m][t][l].push(a);E[m][t][l].push(b)};

/* ---------- ARKADAŞ · DOĞRULUK ---------- */
ft("Hangi eşyanı kaybetsen günlerce ararsın?","Which belonging would you search for days if you lost it?");
ft("Bir markette en çok hangi reyonda oyalanırsın?","Which supermarket aisle do you linger in the most?");
ft("Annenin ya da babanın hangi huyu sana da geçti?","Which habit of your mum's or dad's did you inherit?");
ft("Hangi yemeği güzel yaptığını iddia edip rezil oldun?","Which dish did you brag about and then ruin?");
ft("Komşuların seni nasıl biri sanıyor olabilir?","What kind of person might your neighbours think you are?");
ft("Bir müzede heykelin dikilse altında ne yazardı?","If a museum had a statue of you, what would the plaque say?");
ft("Okulda ya da işte en saçma hangi sebeple azar işittin?","What's the silliest reason you were told off at school or work?");
ft("{p} ile ıssız adaya düşsen ilk tartışmanız neden çıkardı?","If you were stranded on an island with {p}, what would your first argument be about?");
ft("Hangi dizi ya da filmi sevmediğini söylemeye çekiniyorsun?","Which show or film are you shy to admit you dislike?");
ft("Evde kimse yokken yaptığın en tuhaf şey ne?","What's the oddest thing you do when nobody's home?");
ft("Hangi yeteneğini kimse bilmiyor ama sen gurur duyuyorsun?","Which skill of yours does nobody know about, though you're proud of it?");
ft("Bir kursa bedava yazılabilsen hangisini seçerdin?","If you could take any course for free, which would you pick?");
ft("Gruptan birine evinin anahtarını emanet etsen kime verirdin?","Who in this group would you trust with your house key?");
ft("Son aldığın hangi şeyden hemen pişman oldun?","Which recent purchase did you regret straight away?");
ft("Yanlış anlayıp yıllarca yanlış söylediğin bir şarkı sözü var mı?","Is there a song lyric you got wrong for years?");
ft("{p} bir ev aleti olsaydı hangisi olurdu, neden?","If {p} were a household appliance, which one and why?");

/* ---------- ARKADAŞ · CESARET ---------- */
fd("Görünmez bir köpeği gezdir; tasması sürekli bir yere takılsın.","Walk an invisible dog whose lead keeps getting caught.");
fd("{p}'yi televizyonda satılan bir ürünmüş gibi tanıt.","Advertise {p} like a product on a shopping channel.");
fd("Bir bardak suyu şarap uzmanı gibi kokla, tat ve yorumla.","Smell, taste and review a glass of water like a wine expert.");
fd("Gruptan üç kelime iste ve onlarla kısa bir masal uydur.","Ask the group for three words and make up a short fairy tale with them.");
fd("Sıradaki turuna kadar her cümlene 'sayın seyirciler' diye başla.","Start every sentence with \"dear viewers\" until your next turn.");
fd("Yakındaki bir eşyaya ödül ver ve onun adına teşekkür konuşması yap.","Give an award to a nearby object and make its thank-you speech.");
fd("{p} ile yüz yüze dur; o ne yaparsa ayna gibi sen de yap.","Stand facing {p} and mirror everything they do.");
fd("Asansörde kalmış bir turisti canlandır.","Act out a tourist stuck in a lift.");
fd("Bir çorabı eline geçir ve ona gruptan şikâyet ettir.","Put a sock on your hand and let it complain about the group.");
fd("Gruptaki herkese birer süper güç ver ve nedenini açıkla.","Give everyone in the group a superpower and explain why.");
fd("Karşındaki duvara bakarak heyecanlı bir at yarışı anlat.","Look at the wall and commentate on a thrilling horse race.");
fd("{p}'ye üç adımda çay demlemeyi yemek programı sunucusu gibi öğret.","Teach {p} to brew tea in three steps like a cooking show host.");
fd("Bir harf seç; grup sana soru sorsun, bütün cevapların o harfle başlasın.","Pick a letter; the group asks you questions and every answer must start with it.");
fd("Ağır çekimde bir penaltı at, kaçır ve üzül.","Take a penalty in slow motion, miss it and be heartbroken.");
fd("Uzaydan yeni gelmiş gibi odadaki bir eşyanın ne işe yaradığını çözmeye çalış.","Pretend you've just arrived from space and work out what an object in the room is for.");
fd("Bir market fişini duygusal bir şiir gibi oku; fiş yoksa uydur.","Read a shopping receipt like an emotional poem; make one up if you have none.");

/* ---------- SEVGİLİ · YAN YANA ---------- */
add("couple","truth",1,"Evimizde en sevdiğin köşe neresi, neden?","Which corner of our home is your favourite, and why?");
add("couple","truth",1,"Hangi ev işini benimle yaparken eğleniyorsun?","Which chore do you actually enjoy doing with me?");
add("couple","truth",1,"Hangi küçük alışkanlığım seni gülümsetiyor?","Which little habit of mine makes you smile?");
add("couple","truth",1,"Bizi anlatan bir film çekilse adı ne olurdu?","If they made a film about us, what would it be called?");
add("couple","dare",1,"{p} için iki kişilik hayalî bir tatil planla ve ona bir reklam gibi anlat.","Plan an imaginary holiday for two and pitch it to {p} like an advert.");
add("couple","dare",1,"{p} ile ikinize özel gizli bir selamlaşma uydurun.","Invent a secret handshake with {p}.");
add("couple","dare",1,"{p}'ye bir kâğıda küçük bir not yaz ve sonra bulması için evde bir yere sakla.","Write {p} a little note and hide it somewhere at home to be found later.");
add("couple","dare",1,"{p}'nin bugün iyi yaptığı üç şeyi say ve ona teşekkür et.","Name three things {p} did well today and thank them.");
add("couple","truth",2,"Tanıştığımız günlerde beni etkilemek için ne yaptın?","What did you do to impress me when we first met?");
add("couple","truth",2,"Kalabalıkta bana gizli bir işaret versen ne olurdu, ne anlama gelirdi?","If you gave me a secret signal in a crowd, what would it be and what would it mean?");
add("couple","truth",2,"Hangi şarkı çalınca aklına ikimiz geliyoruz?","Which song makes you think of the two of us?");
add("couple","dare",2,"Işıkları kıs, {p}'nin elini tut ve onu dansa kaldır.","Dim the lights, take {p}'s hand and ask them to dance.");
add("couple","dare",2,"{p}'nin gözlerinin içine bakıp onda en çekici bulduğun şeyi söyle.","Look into {p}'s eyes and say what you find most attractive about them.");
add("couple","dare",2,"{p}'yi ilk kez görüyormuş gibi yanına git ve onunla flört et.","Walk up to {p} as if seeing them for the first time and flirt.");

/* ---------- SEVGİLİ · GÖRÜNTÜLÜ ---------- */
add("call","truth",1,"Uzaktayken en çok hangi ortak rutinimizi arıyorsun?","Which shared routine do you miss most when we're apart?");
add("call","truth",1,"Bu aramadan bir kare saklasan hangi anı seçerdin?","If you could keep one moment from this call, which would it be?");
add("call","dare",1,"Bulunduğun odayı {p}'ye bir belgesel sunucusu gibi gezdir.","Give {p} a tour of your room like a documentary host.");
add("call","dare",1,"Bir kâğıda {p}'yi 30 saniyede çiz ve kameraya göster.","Draw {p} on paper in 30 seconds and show it to the camera.");
add("call","dare",1,"Kameranın önünde hızlıca üç farklı şapka ya da saç modeli dene; {p} puan versin.","Quickly try three hats or hairstyles on camera and let {p} score them.");
add("call","truth",2,"Ekranda en çok hangi ifademe takılıp kalıyorsun?","Which of my expressions do you get stuck on when you see me on screen?");
add("call","truth",2,"Buluştuğumuz ilk akşam bana ne söylemek istersin?","What do you want to say to me on the first evening we meet again?");
add("call","dare",2,"Kameraya yaklaş ve {p}'ye bir sonraki buluşmanızı fısıltıyla anlat.","Come close to the camera and whisper to {p} about your next date.");
add("call","dare",2,"{p}'nin seçtiği bir şarkıda, kameraya bakarak yavaşça dans et.","Slow dance to a song {p} picks while looking into the camera.");

/* ---------- SEVGİLİ · MESAJ ---------- */
add("msg","truth",1,"Yaz: bugün bana anlatmak istediğin ama unuttuğun küçük şey ne?","Write: what small thing did you mean to tell me today but forgot?");
add("msg","truth",1,"Yaz: sohbetimizin adını değiştirsen ne koyardın?","Write: if you renamed our chat, what would you call it?");
add("msg","dare",1,"{p}'ye ilişkinizi yalnızca beş emojiyle anlat; o da çözmeye çalışsın.","Describe your relationship to {p} in just five emojis and let them decode it.");
add("msg","dare",1,"Şu an gördüğün manzaranın fotoğrafını çek ve {p}'ye bir kartpostal gibi yaz.","Take a photo of your view right now and write it to {p} like a postcard.");
add("msg","dare",1,"{p}'ye adının harfleriyle başlayan güzel sözler yaz.","Write {p} kind words starting with the letters of their name.");
add("msg","truth",2,"Yaz: telefonunda adımı görünce ne hissediyorsun?","Write: what do you feel when you see my name on your phone?");
add("msg","truth",2,"Yaz: bana göndermeyip sildiğin bir mesaj oldu mu, ne yazıyordu?","Write: have you ever deleted a message before sending it to me? What did it say?");
add("msg","dare",2,"{p}'ye yeni tanışmışsınız gibi bir flört mesajı yaz.","Write {p} a flirty message as if you've just met.");
add("msg","dare",2,"{p}'ye bir sonraki baş başa akşamınız için davetiye yaz.","Write {p} an invitation to your next evening alone together.");
})();
