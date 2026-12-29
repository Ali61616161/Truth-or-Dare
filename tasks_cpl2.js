/* Sevgili modu genişletme paketi A: seviye 1-2 (TR + EN) */
(function(){
const C=TASKS.couple,E=TASKS_EN.couple;
const D=(l,a,b)=>{C.dare[l].push(a);E.dare[l].push(b)};
const T=(l,a,b)=>{C.truth[l].push(a);E.truth[l].push(b)};

/* ===== Seviye 1 ===== */
T(1,"Bende asla değişmesini istemediğin şey ne?","Is there something about me you'd never want to change?");
T(1,"Bana en çok ne zaman hayran kaldın?","When were you most in awe of me?");
T(1,"Sence seni en iyi anlayan kişi ben miyim, neden?","Do you think I understand you best, and why?");
T(1,"Birlikte yaptığımız en çılgın şey neydi?","What's the craziest thing we've done together?");
T(1,"Bana yazdığın ama göndermediğin bir mesaj var mı?","Is there a message you wrote to me but never sent?");
T(1,"Hangi anımızı fotoğraf olarak saklamak isterdin?","Which moment of ours would you want to keep as a photo?");
T(1,"Seni en çok hangi gülüşüm etkiliyor?","Which of my smiles do you love the most?");
T(1,"Beni bir şarkıyla anlatsan hangisi olurdu?","If you described me with a song, which would it be?");
T(1,"En komik kavgamız hangisiydi?","What was our funniest argument?");
T(1,"Birlikte en çok neyi paylaşmaktan hoşlanıyorsun?","What do you most enjoy sharing with me?");
T(1,"Aramızda sadece ikimizin bildiği bir şey var mı?","Is there something only the two of us know?");
D(1,"{p}'nin elini al ve ona üç şey için teşekkür et.","Take {p}'s hand and thank them for three things.");
D(1,"{p}'ye en tatlı sarılmanı ver ve 10 saniye bekle.","Give {p} your sweetest hug and hold it for 10 seconds.");
D(1,"{p}'nin başını dizlerine yatır ve saçlarını okşa.","Lay {p}'s head in your lap and stroke their hair.");
D(1,"{p}'nin elini tut ve yürüyüşe çıkmış gibi evin içinde dolaşın.","Hold {p}'s hand and stroll around as if on a walk.");
D(1,"{p}'nin yanağını okşa ve gözlerinin rengini söyle.","Stroke {p}'s cheek and name the colour of their eyes.");
D(1,"{p}'ye hiç kullanmadığın bir lakapla seslen.","Call {p} by a nickname you've never used.");
D(1,"{p}'nin ellerini tut ve birlikte iki dakika hiç konuşmadan oturun.","Hold {p}'s hands and sit together in silence.");
D(1,"{p}'ye hiç söylemediğin bir hayranlığı fısılda.","Whisper something you admire about {p} but have never told them.");
D(1,"{p}'nin parmaklarını sırayla say ve her birine bir öpücük ver.","Count {p}'s fingers and give each a kiss.");
D(1,"{p}'nin kulağına bir sır ver.","Tell {p} a secret in their ear.");
D(1,"{p}'nin saçını bir kez toparla ve boynuna bir öpücük bırak.","Gather {p}'s hair up and kiss their neck.");
D(1,"{p}'ye bir battaniye ört ve sarıl.","Wrap {p} in a blanket and hug them.");
D(1,"{p} ile kameraya değil birbirinize bakarken bir selfie çekin.","Take a selfie with {p} while looking at each other, not the camera.");
D(1,"{p} için bir şarkı seç ve birlikte dinleyin.","Pick a song for {p} and listen to it together.");
D(1,"{p}'ye üç şey yapmasını söyle: biri tatlı, biri komik, biri romantik.","Ask {p} to do three things: one sweet, one funny, one romantic.");
D(1,"{p}'ye hiç beklemediği bir anda sürpriz bir öpücük ver.","Surprise {p} with a kiss when they least expect it.");
D(1,"{p}'nin parmağına hayali bir yüzük tak ve bir söz ver.","Put an imaginary ring on {p}'s finger and make a promise.");
D(1,"{p}'ye en sevdiği yemeği tarif et ve nasıl yapacağını anlat.","Describe {p}'s favourite meal and how you'd make it.");
D(1,"{p}'ye bir resim çiz ve ona hediye et.","Draw {p} a picture and give it as a gift.");
D(1,"{p}'ye 'sen benim en sevdiğim' diye başlayan 3 cümle kur.","Say 3 sentences to {p} that start with \"you're my favourite\".");
D(1,"Ellerini {p}'nin kalbinin üzerine koy ve birlikte nefes alın.","Put your hands over your hearts and breathe together with {p}.");
D(1,"{p}'ye sarıl ve sana nasıl hissettirdiğini söyle.","Hug {p} and tell them how they make you feel.");
D(1,"k|{p}'nin saçını okşa ve alnına bir öpücük bırak.","k|Stroke {p}'s hair and kiss their forehead.");
D(1,"e|{p}'ye çiçek verir gibi bir iltifat et.","e|Compliment {p} as if giving them flowers.");

/* ===== Seviye 2 ===== */
T(2,"Beni en çok hangi hâlimle çekici buluyorsun?","When do you find me most attractive?");
T(2,"Ben dokunduğumda aklından ne geçiyor?","What goes through your mind when I touch you?");
T(2,"Seni istediğimi ilk ne zaman fark ettin?","When did you first notice that I wanted you?");
T(2,"Kulağına neyi fısıldamamı isterdin?","What would you like me to whisper in your ear?");
T(2,"Bu akşam beni nereye götürmek ve sonra benimle ne yapmak isterdin?","Where would you take me tonight, and what would you do with me afterwards?");
T(2,"Seni en çok neyim sinirlendiriyor ama aslında hoşuna gidiyor?","What annoys you about me that you secretly like?");
T(2,"Seni bir odaya kilitlesem ne yapmamı isterdin?","If I locked us in a room, what would you want me to do?");
T(2,"Bana yaptırdığın en tatlı şey neydi?","What's the sweetest thing you've had me do?");
T(2,"Seni en çok neyim cezbediyor: sesim, gözlerim, ellerim?","What draws you most: my voice, eyes or hands?");
T(2,"Sence bizi en çok yaklaştıran şey ne?","What do you think brings us closest?");
D(2,"{p}'ye sırtından sarıl, ellerini karnına koy ve boynunu öp.","Hold {p} from behind, put your hands on their stomach and kiss their neck.");
D(2,"{p}'yi sandalyeye oturt, arkasına geç ve omuzlarına masaj yap.","Sit {p} on a chair and massage their shoulders from behind.");
D(2,"{p}'nin tişörtünün altından sırtına dokun ve omurgasını parmakla çiz.","Touch {p}'s back under their shirt and trace their spine.");
D(2,"{p}'nin göz kapaklarını, burnunu ve çenesini öp; dudaklarına en son geç.","Kiss {p}'s eyelids, nose and chin, leaving the lips for last.");
D(2,"{p}'nin dudaklarında parmağını yavaşça gezdir, sonra öp.","Slowly trace {p}'s lips with your finger and kiss.");
D(2,"{p}'ye ne yapmak istediğini fısıldayarak anlat, sonra bir öpücükle sus.","Whisper to {p} what you want to do, then stop with a kiss.");
D(2,"{p}'nin boynuna ve omzuna dudaklarınla bir yol çiz.","Trace a path with your lips along {p}'s neck and shoulder.");
D(2,"{p}'nin saçını geriye al ve kulağının arkasını öp.","Sweep back {p}'s hair and kiss behind their ear.");
D(2,"{p} ile 30 saniye boyunca gözlerinizi ayırmadan öpüşün.","Kiss {p} for 30 seconds without breaking eye contact.");
D(2,"Bir buz küpünü {p}'nin dudaklarında gezdir, sonra onu öp.","Trace {p}'s lips with an ice cube and kiss.");
D(2,"{p}'yi omuzlarından tut ve gözlerine bakarak 'seni istiyorum' de.","Hold {p} by the shoulders and say \"I want you\" looking into their eyes.");
D(2,"Bir şarkı aç ve {p} ile birbirinize sürünerek yavaş yavaş dans edin.","Put on a song and dance slowly, pressed against each other, with {p}.");
D(2,"k|{p}'nin gömleğinin düğmelerini yavaşça çöz ve sadece bak.","k|Slowly undo {p}'s shirt buttons and just look.");
D(2,"e|{p}'ye arkadan sarıl ve kulağına 'seni bırakmayacağım' fısılda.","e|Hold {p} from behind and whisper \"I won't let you go\".");
})();
