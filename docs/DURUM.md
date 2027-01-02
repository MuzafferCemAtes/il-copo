# DURUM

> Her oturumda okunur, sonunda güncellenir. Sadece sonraki bölümler için gereken bilgi.

**Son tamamlanan bölüm:** 1. **Sıradaki iş:** kullanıcının telefonda denemesi, sonra 2. bölüm.
**Artifact:** slug `f3d4a983-5dbc-41f6-b092-20d7fb1bf4e7` · https://claude.ai/artifact/X7LY7VE1tY1qTCDeWB36Na
İzinler (`declare_capabilities`): `sample`, `db`, `tts`, `dictation`, `user`.
**Güncelleme:** `publish_files` ile `oyun/` dosyaları aynı yollarla gönderilir (`slug` + `base_version`).

## Teknik notlar
- Yeni bölüm: `oyun/bolumler/bolumXX.js` yaz, `oyun/index.html` içine `<script>` satırı ekle. Adım türleri `motor.js` başında anlatılır.
- Adım kimlikleri (`o1`, `b2`…) kayıtta tutulur ve bütün bölümlerde **tekil** olmalı. Yayımlanmış kimliği değiştirme.
- `node test/deneme.js`: sözlük kapsamı, örnek cevaplar, düzeltme kuralları. `node test/oyna.js [klasör] [yedek|claude|bozuk|limit]`: telefon boyutunda baştan sona oynar. `oyna.js` şimdilik 1. bölüme göre yazılı.
- Yerel kontrol hedefi tanır ama cümleyi bilinen doğru kalıplarla (`konusma.js` → `KALIP`) eşleştiremezse, Claude'a sorar; serbest hedeflerde kesin hata yoksa karakterin cevabını da Claude verir (bölümde en çok 120 çağrı). Yeni konuların kalıpları `KALIP`'a eklenmeli.
- Plan panosu ve yalan defteri deftere bağlı ama boşken görünmez (`S.plan`, `S.yalan`: `{t}` listesi). Yalan çelişkisi denetimi 4. bölümde yazılacak.

## Öğretilen konular
| Konu | Bölüm | Oyuncunun kullandığı işler | Not |
|---|---|---|---|
| A1-1 | 1 | Sergio, Nico, Teresa'yla tanışma; Teresa'ya Lei ile hâl hatır sorma; misafir defteri | Lei kartı kapıda. Teresa sahnenin sonunda *tu*'ya geçer |
| A1-2 | 1 | Bagaj, hâlini anlatma, masadakiler, eksik eşya, şehrini anlatma, gecedeki ışık | *sono stanco / ho fame* ve *c'è / ci sono* ayrı kartlar |
| A1-3 | 1 | Başka otobüs, Sergio'nun hâli, otel, Teresa kim/nerede, serbest soru, *Chi c'è?* | |
| A1-4 (giriş) | 1 | Bavul, havlu, ikinci eksik, defter | Cins, un/uno/una/un', il/lo/la/l'. Çoğul artikeller ve sıfat uyumu 2'ye kaldı |

## Hikâye bayrakları
| Bayrak | Anlamı | Bölüm |
|---|---|---|
| `S.ad`, `S.gercek.sehir` | Gerçek adı ve şehri (şehir boş olabilir, sadece "turco" demiş olabilir) | 1 |
| `S.gercek.canta` | `valigia`, `zaino`, `borsa`, `yok` ya da tanımsız | 1 |
| `S.bayrak.gece_ustelendi` | true: Teresa'ya ışık konusunda üsteledi; false: iyi geceler dedi; tanımsız olabilir | 1 |
| `S.raporlar[1].temiz` | Misafir defterindeki ilk rapor; 15. bölümde geri gelir | 1 |

## Yazılırken eklenen ayrıntılar
- Sergio Luccalı, otobüste uyuyor. Hat 7: Roccamora – Portosereno. Saat çizelgesi barda. Telefonda "Domani è domenica" dedi; otobüsün ne zaman kalkacağı **söylenmedi**.
- Pina, 80, meydandaki pencerede oturur, iyi duymaz (*albero / albergo* şakası). İsteğe bağlı kişi, *Lei*.
- Sergio'nun telefonda konuştuğu kişi Carla. Durakta Portosereno'daki Albergo Miralago'nun (göl kıyısında, 24 oda) reklamı var. Nico oyuncuya bir havlu attı.
- Bar Centrale. Nico barmen değil: "Il barista non c'è." İşini sorana "Boh! È una lunga storia." der. Oyuncunun Türk olduğunu duyunca "Interessante!" dedi.
- Teresa'nın kapısı kırmızı, meydanda. Yeşil kapıda köpek, sarı kapı sessiz (kimin olduğu belli değil).
- Teresa: emekli öğretmen, yalnız yaşar, çok kitabı var, küpeli, gözlüğünü kafasında unutur. Okul sorulursa: "È chiusa. È una lunga storia."
- Oda: yatak, pencere (okula bakar), 2 sandalye, masa, 3 kitap, anahtar, lamba, dolapta 2 battaniye, kırık ayna.
- Meydan: bar, kapalı bakkal, zincirli eski okul, kilise, ağaç. Bol kedi var, deniz yok.

## Verilen ipuçları
| İpucu (SIR'daki ad) | Bölüm | Deftere nasıl kaydedildi |
|---|---|---|
| (SIR'da yok) Okuldaki ışık, Nico; 2'de açıklanır | 1 | "Gece eski okulda bir ışık vardı. Teresa: 'Non c'è nessuno.'" |

## Ölçümler
| Bölüm | Claude çağrısı | Oynama süresi (kullanıcıdan) | Zorluk (kullanıcıdan) |
|---|---|---|---|
| 1 | Gerçek ölçüm yok. Otomatik denemede örnek cevaplarla 3–4, yaklaşık 30 yazma. Bölüm sonu ekranı gerçek sayıyı gösterir | bekleniyor | bekleniyor |

**Henüz denenmedi:** gerçek Claude çağrısı, Claude sesi, mikrofon ve bulut kaydı (denemeler sahte Claude ile yapıldı).

## Kullanıcı notları
- **2 Ocak 2027:** "Dinle" bütün diyaloğu okuyordu; sadece istediği cümleyi dinlemek istiyor. Claude oyuna daha çok katılsın, onu daha çok konuştursun: dili ne kadar kullanırsa o kadar hızlı öğrenir. → Her cümleye kendi düğmesi, 1. bölüme üç serbest sohbet (o3b, b4b, u2b) eklendi. **Bütün bölümlerde uygula.**
- **1 Ocak 2027 (1. bölümü biraz oynadı):** Türkçe karşılıklara bakıp durmak İtalyancaya odaklanmasını bozdu. Castelluce'de anlamı bağlamdan çıkarmayı ve kelimelerin sonradan verilmesini sevmişti. İstediği: ne yazacağını söyle, nasıl yazacağını söyleme; diyalogdan kopya çeksin; yanlışsa ipucu ver; doğru yazınca hikâye sürsün; kelimeler bölüm sonunda gelsin. → Motor ve 1. bölüm buna göre değişti, kural `OGRETIM.md`'de. **Bütün bölümlerde uygula.**
- Başlangıç notu: önceki oyunda günler kısa geldi, "çok bir şey öğrenmiş gibi hissetmiyorum" dedi. Bu oyunda yazma çok, bölümler uzun olmalı.
