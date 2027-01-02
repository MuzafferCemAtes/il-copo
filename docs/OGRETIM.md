# ÖĞRETİM — projenin kalbi

> Her oturumda okunur. Bölüm bu kurallara uymuyorsa hikâye ne kadar iyi olursa olsun eksiktir.

## Her yeni konu nasıl öğretilir?
1. **Duy ve oku.** Karakterler yapıyı anlamı belli olan en az 4–5 doğal cümlede kullanır. Oyuncudan henüz istenmez.
2. **Fark et.** Tek bir kısa soru ya da işaret dikkati yapıya çeker: "Nico *ho preso* dedi ama *sono andato* dedi. Neden?" Ardından isteğe bağlı kısa Türkçe açıklama kartı (en çok 6 satır, 2–3 örnek). "Bunu biliyorum" ile geçilir.
3. **Kullan.** Oyuncu gerçek bir amaç için yazar. Amaç, yapıyı doğal olarak gerektirir. "Şu zamanı kullanarak yaz" denmez.
4. **Gör.** Karakter anlama tepki verir ve doğru biçimi kendi cümlesinde kullanır.
5. **Serbest kullan.** Aynı yapı aynı bölümün sonunda ve sonraki bölümlerde *başka bir iş için* gerekir.

## Anlam ve destek (kullanıcı isteği, 1 Ocak 2027)
- **Ne söyleneceği verilir, nasıl söyleneceği verilmez.** Yazmadan önce sadece Türkçe amaç görünür. Kalıp, kelime ve Türkçe karşılık gösterilmez.
- **Kopya diyalogdan çekilir.** Oyuncudan istenen her cümlenin örneği, kelimeleriyle birlikte, daha önce bir karakterin ağzından geçmiş olmalı. `test/deneme.js` ipucunda gösterilen örneği denetler, kelimeleri yazan kişi denetler.
- **Anlam bağlamdan çıkar.** Her replikte kısa bir Türkçe hareket (*jest*) vardır: anlamı sezdirir, çevirmez. Yeni kelime önce bir nesne ya da hareketle duyulur, oyuncudan sonra istenir.
- Kelimeye dokununca çeviri değil, duyulduğu öbür cümleler çıkar. **Anlamlar bölüm bitince** toplu verilir.
- Açıklama kartlarına da kelime karşılığı yazılmaz.
- Çeviri hiçbir bölümde geri gelmez. Beklenen uzunluk: 1–3 bir kısa cümle, 4–8 1–3 cümle, 9–12 2–5 cümle, 13–15 oyuncu karar verir (bölüm sonunda 6–12 cümle). 9'dan sonra amaç da İtalyancaya döner.

**Çok konuştur (kullanıcı isteği, 2 Ocak 2027).** Her bölümde en az 3 `muhabbet` adımı olsun: karakter önce kendinden örnek verir, sonra sorar. Sohbet hikâyeyi bekletir ama zorunlu uzatılmaz; 3 cevaptan sonra oyuncu istediği an geçer. Dinleme düğmesi cümle cümledir.

**İpucu sadece yanlıştan sonra (ya da *Non capisco* deyince) gelir:** 1. diyalogdaki örnek cümle → 2. neye bakacağı → 3. cümlenin başı.
**Anlatım dili:** 1–8 Türkçe. 9'dan sonra kısa anlatımlar yavaş yavaş İtalyanca. Dilbilgisi kartları hep Türkçe.

## Düzeltme
- **Doğru yazınca hikâye sürer.** Kesin bir hata varsa sahne bekler: yanlış parça işaretlenir, doğrusu söylenmeden ipucu verilir, oyuncu yeniden yazar. Büyük harf, noktalama ve eksik aksan hata sayılmaz.
- **Kapı değildir:** ikinci yanlıştan sonra "Böyle geç" çıkar. Geçince doğrusu gösterilir.
- **Temiz kopya** ancak geçince ya da sadece aksan eksikse görünür. Oyuncunun anlatımı korunur, süslenmez.
- En çok **2 düzeltme**, her biri tek satır Türkçe neden. Öncelik: anlamı bozan → bu bölümün konusu → sık tekrarlanan. Gerisi söylenmez.
- Kabul edilebilir başka bir ifade hata diye gösterilmez.
- "Tekrar söyle" düğmesi isteğe bağlıdır.
- Teresa kurgudaki öğretmendir: emekli, nazik, kısa konuşur.

## Tekrar kuralı
Kullanıcı tekrara boğulmak istemiyor. Ama hiç geri gelmeyen şey de unutulur. Çözüm:
- Her bölüm önceki bölümlerden **2–3 konuyu yeni bir durumda** gerektirir. Oyuncuya "tekrar" denmez.
- Aynı alıştırma, aynı cümle, kelime kartı ve test **yok**.
- Sık yapılan hata türleri kaydedilir. Bir tür 3 kez görülürse sonraki sahnede bir karakter o yapıyı doğal olarak birkaç kez kullanır. Oyuncu durdurulmaz.
- Defter isteyen için açıktır, hiçbir zaman zorunlu değildir.

## İlerleme hissi
- Defterde iki ayrı işaret: *gördüm* ve **kullandım** (oyuncu kendi cümlesinde yazdı).
- Bölüm sonunda "Artık şunu yapabiliyorsun" kartı: en çok 3 madde, yanında oyuncunun **kendi yazdığı** bir cümle.
- Bölüm sonunda Teresa'ya kısa rapor: *Cos'è successo oggi?* Her bölümde biraz uzar. Raporlar saklanır, 8. ve 15. bölümde eskisi yanına konur.

## Dört beceri
- **Yazma:** her sahne.
- **Dinleme:** her bölümde bir sahne önce sadece sesle gelir (telefon, kapı arkası). İki kez, istenirse yavaş dinlenir, sonra yazı açılır. Ses yoksa doğrudan yazı.
- **Okuma:** her bölümde bir belge (tabela, mesaj, haber, mektup).
- **Konuşma:** varsa mikrofonla söyleyip yazıya çevirme. Zorunlu değil.
- **Dürüst sınır:** Oyun B1 konularını ve çok sayıda yazma fırsatını kapsar. Gerçek bir insanla konuşma ve bol dinlemenin yerini tutmaz. B1 garantisi verilmez.

## Konu listesi
### A1
| # | Konu | Bölüm |
|---|---|---|
| A1-1 | Selamlaşma, tanışma, *tu* / *Lei* | 1 |
| A1-2 | *essere*, *avere*, *c'è / ci sono* | 1 |
| A1-3 | Soru kelimeleri, *non* | 1 |
| A1-4 | Cinsiyet, artikeller, çoğul, sıfat uyumu | 1–2 |
| A1-5 | Sayılar, saat, günler | 2 |
| A1-6 | Düzenli fiiller, şimdiki zaman | 2 |
| A1-7 | Edatlar ve artikelli hâlleri | 2 |
| A1-8 | *andare, fare, venire, volere, potere, dovere* | 3 |
| A1-9 | İyelik, aile, meslekler | 3 |
| A1-10 | *mi piace / mi piacciono*, sipariş, *vorrei* kalıbı | 3 |

### A2
| # | Konu | Bölüm |
|---|---|---|
| A2-1 | *passato prossimo* (*avere / essere*) | 4 |
| A2-2 | Dönüşlü fiiller | 4 |
| A2-3 | *da* + süre | 4 |
| A2-4 | *imperfetto* ve *passato prossimo* ile farkı | 5 |
| A2-5 | *sapere / conoscere* | 5 |
| A2-6 | *già, ancora, mai, appena* | 5 |
| A2-7 | Kibar rica: *condizionale presente* | 6 |
| A2-8 | Nesne zamirleri (*lo, la, li, le / gli, le*) | 6 |
| A2-9 | Emir kipi (*tu, Lei*) | 7 |
| A2-10 | *stare* + *gerundio* | 7 |
| A2-11 | Karşılaştırma | 7 |
| A2-12 | Yer bildiren *ci* | 7 |
| A2-13 | *futuro semplice* | 8 |
| A2-14 | Miktar bildiren *ne* | 8 |

### B1
| # | Konu | Bölüm |
|---|---|---|
| B1-1 | Bağlaçlar: *quindi, però, mentre, invece, anche se, siccome* | 9 |
| B1-2 | *che, cui* (*il quale* sadece tanıma) | 9 |
| B1-3 | *ne* ve *ci*: *pensarci, parlarne* | 9 |
| B1-4 | Birleşik zamirler: *me lo, glielo* | 10 |
| B1-5 | *trapassato prossimo* | 10 |
| B1-6 | Dolaylı anlatım | 11 |
| B1-7 | *condizionale passato* | 11 |
| B1-8 | Edilgen yapı ve *si* | 12 |
| B1-9 | *passato remoto* (sadece tanıma) | 12 |
| B1-10 | *congiuntivo presente* ve *passato* | 13 |
| B1-11 | *futuro anteriore* (tahmin) | 13 |
| B1-12 | *congiuntivo imperfetto* + şart cümlesi | 14 |
| B1-13 | *Se avessi saputo...* (kalıp olarak) | 14 |

15. bölümde yeni konu yoktur.

## Bölüm bitti sayılmadan önce kontrol
- [ ] Her yeni konu beş basamağın hepsinden geçti mi?
- [ ] Yeni konu en az 3 farklı amaçla yazıldı mı?
- [ ] Eski 2–3 konu yeni bir durumda gerekti mi?
- [ ] Cevap şıkkı ya da "şu yapıyı kullan" emri var mı? Varsa kaldır.
- [ ] Her İtalyanca cümle tek tek kontrol edildi mi?
- [ ] Oyuncudan istenen her cümlenin örneği ve kelimeleri daha önce diyalogda geçti mi?
- [ ] Her replik, çeviri olmadan jest ve durumdan anlaşılıyor mu?
- [ ] Hatalı cevapta ipucu geliyor, "Böyle geç" ile yine de ilerlenebiliyor mu?
