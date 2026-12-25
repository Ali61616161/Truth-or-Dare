# Doğruluk mu Cesaret mi

Arkadaş, Sevgili, Görüntülü ve Mesaj modları olan, Türkçe/İngilizce web uygulaması (PWA).

## Çevrimiçi eşleşme (Firebase)
1. console.firebase.google.com → proje oluştur → Realtime Database oluştur.
2. Proje ayarları → Web uygulaması ekle → `firebaseConfig` değerini kopyala.
3. `firebase-config.js` içindeki `null` yerine bu nesneyi yaz (databaseURL dahil).
4. Realtime Database → Kurallar:

```json
{
  "rules": {
    "rooms": {
      "$code": {
        ".read": true,
        ".write": true,
        ".validate": "newData.hasChildren(['mode','p0'])",
        "mode": {".validate": "newData.val()=='call'||newData.val()=='msg'||newData.val()=='couple'"},
        "v": {".validate": "newData.isString()&&newData.val().length<12"},
        "ts": {".validate": "newData.isNumber()"},
        "p0": {".validate": "newData.hasChildren(['n','g'])",
          "n": {".validate": "newData.isString()&&newData.val().length>0&&newData.val().length<=16"},
          "g": {".validate": "newData.val()=='e'||newData.val()=='k'"},
          "$o": {".validate": false}},
        "p1": {".validate": "newData.hasChildren(['n','g'])",
          "n": {".validate": "newData.isString()&&newData.val().length>0&&newData.val().length<=16"},
          "g": {".validate": "newData.val()=='e'||newData.val()=='k'"},
          "$o": {".validate": false}},
        "turn": {".validate": "newData.isNumber()&&newData.val()>=0&&newData.val()<100000"},
        "lv": {".validate": "newData.isString()&&newData.val().length<=8"},
        "pa": {".validate": "newData.isNumber()&&newData.val()>=0&&newData.val()<=3"},
        "pb": {".validate": "newData.isNumber()&&newData.val()>=0&&newData.val()<=3"},
        "closed": {".validate": "newData.isBoolean()"},
        "task": {"kind": {".validate": "newData.val()=='truth'||newData.val()=='dare'"},
          "lv": {".validate": "newData.isNumber()&&newData.val()>=0&&newData.val()<=4"},
          "i": {".validate": "newData.isNumber()&&newData.val()>=0&&newData.val()<100000"},
          "pi": {".validate": "newData.isNumber()&&newData.val()>=0&&newData.val()<=1"},
          "setup": {".validate": "newData.isNumber()&&(newData.val()==0||newData.val()==1)"},
          "$o": {".validate": false}},
        "sc": {".validate": "newData.isString()&&newData.val().length<4000"},
        "tm": {".validate": "newData.isString()&&newData.val().length<200"},
        "ro": {".validate": "newData.isString()&&newData.val().length<30000"},
        "ra": {".validate": "newData.isString()&&newData.val().length<30000"},
        "h0": {".validate": "newData.isString()&&newData.val().length<40"},
        "h1": {".validate": "newData.isString()&&newData.val().length<40"},
        "$other": {".validate": false}
      }
    }
  }
}
```

## Görüntülü arama için TURN (mobil veride bağlantı)

Bazı mobil operatörlerde iki telefon doğrudan bağlanamaz; o zaman bağlantı bir TURN aktarma sunucusundan geçer (veri yine uçtan uca şifreli kalır, saklanmaz).

1. https://www.metered.ca/tools/openrelay/ adresinden ücretsiz hesap aç (ayda 20 GB ücretsiz).
2. Panelde bir uygulama oluştur, **TURN Credentials** sayfasındaki API adresini kopyala:
   `https://UYGULAMAADIN.metered.live/api/v1/turn/credentials?apiKey=ANAHTAR`
3. `firebase-config.js` içinde `window.TURN_API='...'` satırına yapıştır.

Bu anahtar herkese açık uygulama kodunda durur; yalnızca TURN kullanımı için geçerlidir. Panelde izin verilen alan adını `ali61616161.github.io` olarak sınırlayabilirsin.

## Test

Bağımlılık gerekmez; görevleri, etiketleri, 18+ girişini ve oyun akışını metin çıktısıyla denetler:

```bash
node tests/test.js
```

## Gizlilik: ne nerede durur?

- **Görüntü, ses, mesaj, fotoğraf, video:** WebRTC ile iki telefon arasında şifreli gider. Firebase'e yazılmaz, hiçbir sunucuda saklanmaz. Sohbet yalnızca bellekte durur; uygulama kapanınca silinir.
- **Firebase'deki oda:** isimler, cinsiyet, sıra, seviye ve görev numarası. Bağlantı bilgisi (IP adresleri) iki telefon bağlanınca, odanın tamamı "Odadan çık" denince silinir. Terk edilmiş oda, 24 saatten sonra yeniden açılmaya çalışılınca silinir.
- **TURN (ayarlanırsa):** yalnızca şifreli paketleri aktarır, içeriği göremez.
- **Oda kilidi:** iki telefon ilk bağlantıda birbirinin anahtarını kaydeder; bağlantı bilgisi bu anahtarla imzalanır. Kodu sonradan öğrenen biri görüntülü aramaya ya da sohbete giremez.
- Oda kodunu bilen kişi isimleri ve görev durumunu okuyabilir, odayı bozabilir; kodu yalnızca partnerinizle paylaşın.
- Uygulama, telefonun kendi ekran görüntüsünü ya da ekran kaydını engelleyemez ve algılayamaz.

## Yayın

Her yayında `index.html` içindeki `VER` ve `sw.js` içindeki `tod-v` numarası birlikte artırılır (test denetler). Uygulama yeni sürümü açılışta arka planda indirir ve ana ekrandayken kendiliğinden yenilenir; sürüm numarası ana ekranın altında yazar.
