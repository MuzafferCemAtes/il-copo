/* 1. bölüm: L'autobus. Adım türleri motor.js başında anlatılır. */
window.Oyun = window.Oyun || {};
Oyun.bolumler = Oyun.bolumler || {};
{
  const r = (it, tr, yuz) => ({ it, tr, yuz });
  const S = () => Oyun.S;                         // kayıt
  const ad = () => S().ad || "amico";
  const isim = Oyun.sozluk.isim;
  const benim = w => { const n = isim[w]; return n.g === "f" ? `La tua ${n.t}` : `Il tuo ${n.t}`; };

  // Birden çok sahnede geçen küçük karşılıklar
  const selam = c => ({ eger: /^(ciao|buonasera|buongiorno|salve)( \w+)?$/, cevap: [c] });
  const tesekkur = { eger: /^(grazie|grazie mille)( \w+)?$/, cevap: [r("Prego!", "Rica ederim!", "gulen")] };

  Oyun.bolumler[1] = {
    no: 1, gun: "Cumartesi", ad: "L'autobus", seviye: "A1 (ilk ders): essere, avere, c'è/ci sono, soru kelimeleri, non, artikeller. Yalnızca şimdiki zaman.",
    konuOzeti: "tanışma, tu/Lei, essere, avere, c'è / ci sono, soru kelimeleri, non, un/una, il/la",
    konular: {
      "A1-1": { ad: "Tanışmak, tu ve Lei", ornek: "Mi chiamo… / Come sta?", bul: /\b(mi chiamo|il mio nome e|sono di|piacere|come sta|come stai|come ti chiami|chi sei)\b/ },
      "A1-2": { ad: "essere, avere, c'è / ci sono", ornek: "Sono stanco. Ho fame. C'è una luce.", bul: /\b(sono|ho|c'e|ci sono)\b/ },
      "A1-3": { ad: "Soru kelimeleri ve non", ornek: "Dov'è? Chi è? Non c'è.", bul: /\b(non|chi|dov'e|dove|cosa|perche|come)\b/ },
      "A1-4": { ad: "un / una, il / la", ornek: "un letto, una finestra", bul: /\b(un|una|uno|il|la|lo) \w+|\b(un'|l')\w+/ }
    },
    yapabilirsin: [
      { ne: "Kendini tanıtabiliyorsun.", bul: /\b(mi chiamo|sono di|sono turco|il mio nome)\b/ },
      { ne: "Basit sorular sorabiliyorsun.", bul: /^(?!.*\bmi chiamo\b).*(\?|\b(chi e|chi c'e|dov'e|come sta))/ },
      { ne: "Bir şeyin olup olmadığını söyleyebiliyorsun.", bul: /^(?!.*\?).*\b(non c'e|ci sono|c'e)\b/ }
    ],
    pekistir: {
      artikel: [r("Qui c'è una porta, una scala e un corridoio.", "Burada bir kapı, bir merdiven ve bir koridor var.")],
      ci: [r("C'è un gatto in giardino. Anzi, ci sono due gatti!", "Bahçede bir kedi var. Daha doğrusu iki kedi var!")],
      avere: [r("Io ho sempre freddo e ho sempre sonno!", "Ben hep üşürüm, hep uykum vardır!")]
    },

    jest: {
      "Nella mia borsa ci sono un panino, un libro e un telefono. E nella tua valigia? Cosa c'è?": "Yağmur hızlanıyor, koltuğa oturuyorsunuz. Çantasını açıp içindekileri tek tek diziyor; sonra bavuluna bakıyor.",
      "Io ho una macchina vecchia. E tu? Hai una macchina?": "Telefonundan küçük, paslı, dört tekerlekli bir şeyin fotoğrafını gösteriyor.",
      "Io non sono in vacanza, purtroppo! E tu? Sei in vacanza?": "Üniformasını çekiştirip iç geçiriyor; sonra elleriyle deniz, güneş ve şezlong çiziyor.",
      "Bene! E adesso, l'autobus.": "Ellerini birbirine vurup ayağa kalkıyor.",
      "Io ho molti amici a Roccamora: Pina e due gatti! E tu? Hai amici in Italia?": "Telefonunda fotoğraflar: yaşlı bir hanımla kol kola, sonra iki tüylü surat.",
      "Il caffè qui è buono. E in Turchia? Com'è il caffè?": "Fincanı koklayıp parmaklarını öpüyor.",
      "Io sono sempre in ritardo! E tu? Sei sempre in ritardo?": "Saatine bakıp irkiliyor, sonra omuz silkiyor.",
      "In questa casa ci sono molti libri. E a casa tua? Cosa c'è?": "Duvarlardaki dolu rafları gösteriyor.",
      "Nico ha ventisette anni. E tu? Quanti anni hai?": "Parmaklarıyla önce iki, sonra yedi yapıyor; ardından seni gösteriyor.",
      "La mia cucina è piccola, ma è calda. E la tua camera? Com'è?": "Kollarını açınca iki duvara birden değiyor; ellerini sobaya tutuyor. Sonra yukarıyı gösteriyor.",
      "E tu? Chi sei?": "Fincanı itip merakla sana eğiliyor.",
      "Ciao, {ad}! E buona fortuna!": "Kapıyı senin için tutuyor; kapı elinde kalıyor.",
      "E Lei? Come si chiama?": "Nazikçe başını eğip bekliyor.",
      "Prego, {ad}. Lei ha una domanda?": "Kapının eşiğinde, sabırla bekliyor.",
      "Io sono Teresa, tu sei {ad}. Va bene?": "Önce kendini, sonra seni gösterip göz kırpıyor.",
      "Guarda sul tavolo: cosa c'è?": "Sesi merdivenden geliyor; senin odandan söz ediyor.",
      "E gli occhiali? Ci sono?": "“Hiçbir şey göremiyorum!” der gibi bir yere çarpıyor.",
      "E poi? C'è un altro problema?": "Parmaklarıyla saymaya hazır: bir tamam, iki?",
      "Oh, no. L'autobus è rotto.": "Sergio dumanı tüten motora bakıyor, direksiyona bir tokat atıyor.",
      "L'autobus è vecchio. Anch'io sono vecchio!": "Paslı kapıyı, sonra kendi beyaz bıyığını gösteriyor.",
      "Buonasera. Io mi chiamo Sergio, sono l'autista.": "Şapkasını çıkarıp elini uzatıyor.",
      "E tu? Come ti chiami?": "Parmağıyla seni gösterip bekliyor.",
      "Io sono Sergio. E tu? Chi sei?": "Elini göğsüne koyuyor, sonra seni gösteriyor.",
      "Io sono di Lucca. E tu? Di dove sei?": "Cüzdanından surlu bir şehrin kartpostalını çıkarıyor.",
      "Io sono italiano. Tu sei italiano?": "Cebindeki kimliği gösteriyor, sonra seninkini soruyor.",
      "Io ho una borsa piccola. E tu? Hai una valigia?": "Omzundaki çantaya vuruyor, sonra elindeki bavula bakıyor.",
      "Hai una borsa? Sì o no?": "Çantasını kaldırıyor; başını önce aşağı yukarı, sonra iki yana sallıyor.",
      "C'è un problema. È il motore? Non lo so.": "Kaputu açıyor, içine bakıyor, omuz silkiyor.",
      "Non sono un meccanico. Sono solo l'autista!": "Eline bir İngiliz anahtarı alıyor, ters tutuyor. Sonra direksiyonu gösteriyor.",
      "Dove siamo? Siamo a Roccamora. È un paese piccolo.": "Haritayı açıp minicik bir noktaya basıyor.",
      "Ecco un ombrello per te. E un altro ombrello per me!": "Koltuğun altından çıkardığını sana uzatıyor. Sonra bir tane daha çıkarıp kendi açıyor.",
      "Chi c'è in piazza? Nessuno. Perché? Perché piove!": "Camı siliyor: dışarısı bomboş. Gökyüzünü gösteriyor.",
      "Hai una domanda?": "Kaşlarını kaldırıp yüzüne bakıyor.",
      "Vuoi un altro autobus?": "Duran otobüsü gösterip elini “ileri” der gibi sallıyor.",
      "Un altro autobus? Non lo so.": "Omuz silkiyor.",
      "Un momento: il telefono!": "Cebinde bir şey çalıyor. Parmağını kaldırıp seni bekletiyor.",
      "Hai sentito? C'è un autobus stasera?": "Kulağını gösteriyor, sonra saatine vuruyor.",
      "Un autobus, stasera: sì o no?": "Başparmağını bir yukarı, bir aşağı çeviriyor.",
      "Esatto: non c'è.": "Ellerini iki yana açıyor: boş.",
      "Sono stanco e ho fame.": "Esniyor. Karnı gurulduyor.",
      "Ma va bene: dormo qui, nell'autobus!": "Arka koltuğa uzanıp gözlerini kapatıyor.",
      "E tu? In piazza c'è un bar. È aperto.": "Meydanda ışığı yanan tek kapıyı gösteriyor.",
      "Ciao, {ad}, e buona fortuna!": "El sallıyor.",
      "Buonasera! Lei è tutto bagnato!": "Üstünden damlayan sulara bakıp kahkaha atıyor.",
      "Io sono Pina. Ho ottant'anni e non sento bene!": "Parmaklarıyla sekiz, sonra sıfır yapıyor; elini kulağına götürüyor.",
      "Un albero? Sì, c'è un albero! È lì, in piazza!": "Meydanın ortasındaki yaprakları ıslak şeyi gösteriyor.",
      "È un bell'albero, no?": "Yaprakları gösterip gülümsüyor.",
      "Ah, un albergo! No, qui non c'è un albergo.": "Ellerini yanağına koyup uyur gibi yapıyor, sonra başını sallıyor.",
      "Ma al bar c'è Nico. Nico è di qui!": "Işıklı kapıyı gösteriyor.",
      "Ehi, ciao! Dai, entra! Sei tutto bagnato!": "Eliyle seni çağırıyor; paçalarından yere su akıyor.",
      "Ecco un asciugamano!": "Tezgâhın altından bir şey çekip sana atıyor. Saçını onunla kuruluyorsun.",
      "Dov'è il barista? Boh! Non c'è. Ci sono solo io!": "Tezgâhın arkasına, sonra masanın altına bakıyor. Omuz silkip kendini gösteriyor.",
      "C'è un caffè caldo. È per te. E io sono Nico!": "Dumanı tüten fincanı önüne itiyor.",
      "Il tuo nome?": "Peçeteye “Nico” yazıp kalemi sana veriyor.",
      "Ma perché sei a Roccamora?": "Yağmurlu boş meydana, sonra bavuluna bakıyor.",
      "Hai un accento... Non sei italiano, vero?": "Kulağını kabartıp gözlerini kısıyor.",
      "Rotto? Ancora? Quell'autobus è sempre rotto!": "Gülmekten tezgâha vuruyor; parmaklarıyla bir, iki, üç, dört diye sayıyor.",
      "Io sono stanco e ho fame.": "Esniyor, sonra karnını tutuyor.",
      "Ho anche freddo: la porta è rotta e il bar è vecchio.": "Kapanmayan kapıdan rüzgâr giriyor; kollarını ovuşturuyor.",
      "Ho ventisette anni, ma stasera sono un nonno!": "Beli bükük, eli bastonlu biri gibi yürüyor.",
      "E ho sete, ma il caffè è per te.": "Dilini çıkarıp fincana özlemle bakıyor.",
      "E tu? Come stai?": "Seni baştan aşağı süzüyor.",
      "Hai fame? Hai freddo? Sei stanco?": "Karnını tutuyor, titriyor, esniyor.",
      "Un albergo? Figurati! A Roccamora non c'è un albergo.": "Kahkaha atıyor, boş meydanı gösteriyor.",
      "Ma c'è la casa di Teresa!": "Parmağını şıklatıyor.",
      "Teresa è un'insegnante in pensione. È molto gentile.": "Havaya tebeşirle yazı yazar gibi yapıyor, sonra elini kalbine koyuyor.",
      "E ha una camera libera!": "İki elini yanağının altında birleştirip horluyor.",
      "È qui vicino, in piazza. La porta è rossa.": "Elli adım öteyi gösteriyor, sonra peçetedeki domates lekesini.",
      "Non è verde, eh! Lì c'è un cane!": "Kolundaki diş izlerini gösteriyor.",
      "Un momento, arrivo! Sì? Chi è?": "Kapının arkasında terlik sesleri. Kapı aralanıyor.",
      "Buonasera. Ma Lei è tutto bagnato!": "Ayaklarının dibindeki su birikintisine bakıyor.",
      "Come sta? Lei ha freddo?": "Hırkasını omuzlarına çekip titrer gibi yapıyor.",
      "Io sono Teresa Moretti.": "Elini uzatıyor.",
      "Lei non è di qui. C'è un problema?": "Bavuluna bakıp başını yana eğiyor.",
      "È solo? O c'è un'altra persona?": "Bir parmağını kaldırıyor, arkana bakıp ikinciyi kaldırıyor.",
      "Una persona o due persone?": "Bir parmak. İki parmak.",
      "Prego, entri! E basta con il Lei.": "Kapıyı ardına kadar açıp gülüyor.",
      "Ecco la camera. C'è un letto e c'è una finestra.": "Kapıyı açıyor. Yastığı kabartıyor, perdeyi çekiyor.",
      "Ci sono due sedie e c'è un tavolo.": "Birine oturuyor, öbürünü sana itiyor.",
      "Sul tavolo ci sono tre libri. Sono vecchi, ma sono belli.": "Kapaklarındaki tozu üflüyor, birini kokluyor.",
      "Nell'armadio ci sono due coperte. E c'è uno specchio.": "Kapağını açıp içindeki kalın yünlüleri gösteriyor. Duvardakinde saçını düzeltiyor.",
      "E questa è la luce.": "Duvardaki düğmeye basıyor: oda kararıyor. Bir daha basıyor: aydınlanıyor.",
      "{ad}! Non trovo la chiave e non trovo gli occhiali!": "Aşağıdan çekmece sesleri geliyor. Kapıyı kilitleyemiyor, yazıları okuyamıyor.",
      "Allora, {ad}, va bene la camera? C'è tutto?": "Kapıdan başını uzatıyor. Saçın hâlâ damlıyor.",
      "La zuppa è pronta!": "Aşağıdan nefis bir koku geliyor.",
      "Ecco una zuppa calda, un bicchiere d'acqua e una sedia per te.": "Hepsini tek tek önüne diziyor; sonuncusunu çekip oturmanı bekliyor.",
      "Roccamora è piccola: c'è una piazza, c'è una chiesa e ci sono molti gatti.": "Ekmek kırıntılarıyla masaya kasabayı kuruyor. Pencerede üç çift yeşil göz parlıyor.",
      "Non c'è il mare. C'è solo la montagna.": "Elini dalga gibi yapıp başını sallıyor; sonra parmaklarıyla bir tepe çiziyor.",
      "E la tua città? Com'è? Cosa c'è?": "Kırıntıları sana doğru itiyor: sıra sende.",
      "Ho un quaderno per gli ospiti. Ecco una pagina per te.": "Raftan eski, kalın bir şey indirip boş bir yerini açıyor.",
      "Scrivi: chi sei, di dove sei, cosa hai con te.": "Sana bir kalem veriyor.",
      "È tardi. Buonanotte!": "Duvardaki saate bakıp esniyor, mumu söndürüyor.",
      "{ad}? È tardi. Cosa c'è?": "Elindeki mumla saati gösteriyor.",
      "Una luce? Nella scuola?": "Pencereye bakmıyor bile.",
      "Nessuno. Non c'è nessuno.": "Başını sallıyor, biraz fazla hızlı.",
      "Forse è la luna. È tardi. Buonanotte, {ad}.": "Gökyüzünü gösteriyor.",
      "Non ci sono? Ah, eccoli! Sono sulla mia testa!": "Bir sessizlik. Sonra aşağıdan bir kahkaha: elini saçına götürmüş.",
      "Ah, c'è la chiave! Bene, è la chiave della porta.": "Anahtarı aşağı atıyorsun; kilit dönüyor."
    },

    sahneler: [
    /* ───────────────────────── 1. OTOBÜS */
    { id: "otobus", ad: "Yolda", yer: "yol", adimlar: [
      { id: "o1", tur: "anlat", metin: ["Cumartesi, akşama doğru. İtalya'yı geziyorsun. Yağmur yağıyor ve otobüste senden başka yolcu yok.", "Yokuşun başında motor öksürüyor. Bir daha öksürüyor. Sonra susuyor.", "Şoför iç çekip yanına geliyor."] },
      { id: "o2", tur: "replik", kisi: "sergio", satirlar: [
        r("Oh, no. L'autobus è rotto.", "Ah, hayır. Otobüs bozuk.", "endise"),
        r("L'autobus è vecchio. Anch'io sono vecchio!", "Otobüs eski. Ben de yaşlıyım!", "gulen"),
        r("Buonasera. Io mi chiamo Sergio, sono l'autista.", "İyi akşamlar. Benim adım Sergio, şoförüm.") ] },
      { id: "o3", tur: "sohbet", kisi: "sergio", durumOzeti: "L'autobus è rotto sotto la pioggia, vicino a Roccamora. Sergio conosce l'unico passeggero.",
        bilgi: ["Sergio è di Lucca", "L'autobus è rotto", "Siamo a Roccamora, un paese piccolo", "Sergio ha una borsa piccola"],
        hedefler: [
          { id: "ad", gercek: "ad", amac: "Sergio'ya adını söyle.", soru: [r("E tu? Come ti chiami?", "Ya sen? Adın ne?")], basit: [r("Io sono Sergio. E tu? Chi sei?", "Ben Sergio. Ya sen? Kimsin?")],
            ipucu: ["Io mi chiamo Sergio", "Sergio kendini nasıl tanıttı? Aynısını kendi adınla yap.", "Mi chiamo …"], ornek: "Buonasera, mi chiamo Kaan.", gec: [r("Va bene, amico!", "Tamam, arkadaşım!")] },
          { id: "nereli", gercek: "sehir", amac: "Nereli olduğunu söyle.", soru: [r("Io sono di Lucca. E tu? Di dove sei?", "Ben Luccalıyım. Ya sen? Nerelisin?")], basit: [r("Io sono italiano. Tu sei italiano?", "Ben İtalyanım. Sen İtalyan mısın?")],
            ipucu: ["Io sono di Lucca", "Sergio'nun cümlesinde tek bir kelimeyi, şehri değiştirmen yeter.", "Sono di …"], ornek: "Sono turco, sono di Ankara.", gec: [r("Ah, non sei di qui!", "Ha, buralı değilsin!")] },
          { id: "canta", amac: "Elinde bavulun var. Söyle. (Başka bir şey taşıdığını da söyleyebilirsin.)", soru: [r("Io ho una borsa piccola. E tu? Hai una valigia?", "Benim küçük bir çantam var. Ya sen? Bavulun var mı?")], basit: [r("Hai una borsa? Sì o no?", "Çantan var mı? Evet mi, hayır mı?")],
            ipucu: ["Hai una valigia?", "Sana “Hai…?” diye sordu. Kendinden söz ederken Sergio ne diyor: “Io h…”", "Sì, ho …"], ornek: "Sì, ho uno zaino e una borsa.", gec: [r("Va bene!", "Tamam!")] }
        ],
        niyetler: [
          { hedef: "ad", eger: c => !!c.ad && c.aktif === "ad" || !!c.ad && /mi chiamo|nome/.test(c.t), cevap: c => [r(`Piacere, ${c.ad}!`, `Memnun oldum, ${c.ad}!`, "gulen")] },
          { hedef: "nereli", eger: c => !!c.sehir || /\b(turco|turchia|sono di)\b/.test(c.t), cevap: c => [c.sehir ? r(`Ah, sei di ${c.sehir}! È lontano da qui!`, `Ha, ${c.sehir} demek! Buraya uzak!`, "gulen") : r("Ah, sei turco! Benvenuto in Italia!", "Ha, Türksün! İtalya'ya hoş geldin!", "gulen")] },
          { hedef: "canta", eger: /\b(valigia|zaino|borsa)\b/, gercek: c => ({ canta: /\bnon ho\b/.test(c.t) ? "yok" : c.t.match(/valigia|zaino|borsa/)[0] }),
            cevap: c => /\bnon ho\b/.test(c.t) ? [r("Niente valigia? Va bene!", "Bavul yok mu? Tamam!")] : [r(`Bene. ${benim(c.t.match(/valigia|zaino|borsa/)[0])} è qui, vicino alla porta.`, "Güzel. Eşyan burada, kapının yanında.")] },
          { hedef: "canta", aktif: true, eger: /^(no|no non ho|non ho|no grazie)\b/, gercek: () => ({ canta: "yok" }), cevap: [r("Niente valigia? Va bene!", "Bavul yok mu? Tamam!")] },
          { hedef: "canta", aktif: true, eger: /^(si|si ho)$/, gercek: () => ({ canta: "valigia" }), cevap: [r("Bene. La tua valigia è qui, vicino alla porta.", "Güzel. Bavulun burada, kapının yanında.")] },
          { hedef: "canta", aktif: true, eger: /\bho (un|una|uno|un'|due|il|la|solo)/, cevap: [r("Va bene. È qui, vicino alla porta.", "Tamam. Burada, kapının yanında.")] },
          selam(r("Buonasera!", "İyi akşamlar!", "gulen")), tesekkur,
          { eger: /\b(dove siamo|dov'e roccamora|che paese)\b/, cevap: [r("Siamo a Roccamora. È un paese piccolo.", "Roccamora'dayız. Küçük bir kasaba.")] }
        ] },
      { id: "o3b", tur: "muhabbet", kisi: "sergio", durumOzeti: "Piove forte. Sergio e il passeggero aspettano nell'autobus e parlano un po' per conoscersi.",
        bilgi: ["Sergio è di Lucca", "Ha una borsa piccola con un panino, un libro e un telefono", "Ha una macchina vecchia", "È l'autista della linea 7"], konular: "cosa c'è nella valigia, la macchina, il viaggio, il telefono, la pioggia, sei in vacanza, sei stanco",
        hedefler: [
          { id: "bavulda", soru: [r("Nella mia borsa ci sono un panino, un libro e un telefono. E nella tua valigia? Cosa c'è?", "Çantamda bir sandviç, bir kitap ve bir telefon var. Ya senin bavulunda? Ne var?")], amac: "Bavulunda neler var, say. (Uydurabilirsin.)", basit: [r("C'è un libro? C'è un telefono?", "Kitap var mı? Telefon var mı?")],
            ipucu: ["ci sono un panino, un libro e un telefono", "Sergio kendi çantasını saydı. Aynı cümleye kendi eşyalarını koy.", "Ci sono …"], ornek: "Ci sono un libro e un telefono.", cevap: [r("Ah, bene!", "Ha, güzel!", "gulen")], gec: [r("Va bene!", "Tamam!")] },
          { id: "araba", soru: [r("Io ho una macchina vecchia. E tu? Hai una macchina?", "Benim eski bir arabam var. Ya senin? Araban var mı?")], amac: "Araban var mı, yok mu, söyle.", basit: [r("Una macchina: sì o no?", "Araba: evet mi, hayır mı?")],
            ipucu: ["Io ho una macchina vecchia", "“Hai…?” sorusuna “Ho…” ya da “Non ho…” ile cevap verilir.", "No, non …"], ornek: "No, non ho una macchina.", cevap: [r("Va bene!", "Tamam!", "gulen")], gec: [r("Va bene!", "Tamam!")] },
          { id: "tatil", soru: [r("Io non sono in vacanza, purtroppo! E tu? Sei in vacanza?", "Ben ne yazık ki tatilde değilim! Ya sen? Tatilde misin?")], amac: "Tatilde olduğunu söyle.", basit: [r("Sei qui per il lavoro? O sei in vacanza?", "İş için mi buradasın, yoksa tatilde misin?")],
            ipucu: ["Io non sono in vacanza", "Sergio'nun cümlesinden “değil” diyen kelimeyi çıkar.", "Sì, sono …"], ornek: "Sì, sono in vacanza.", cevap: [r("Che bello!", "Ne güzel!", "gulen")], gec: [r("Va bene!", "Tamam!")] }
        ], kapanis: [r("Bene! E adesso, l'autobus.", "Güzel! Şimdi de otobüs.")] },
      { id: "o4", tur: "replik", kisi: "sergio", satirlar: [
        r("C'è un problema. È il motore? Non lo so.", "Bir sorun var. Motor mu? Bilmiyorum.", "endise"),
        r("Non sono un meccanico. Sono solo l'autista!", "Tamirci değilim. Sadece şoförüm!"),
        r("Dove siamo? Siamo a Roccamora. È un paese piccolo.", "Neredeyiz? Roccamora'dayız. Küçük bir kasaba."),
        r("Ecco un ombrello per te. E un altro ombrello per me!", "İşte sana bir şemsiye. Bana da başka bir şemsiye!", "gulen"),
        r("Chi c'è in piazza? Nessuno. Perché? Perché piove!", "Meydanda kim var? Hiç kimse. Neden? Çünkü yağmur yağıyor!", "gulen") ] },
      { id: "o5", tur: "fark", konu: "A1-3", soru: "Sergio önce “Non sono un meccanico”, sonra “Sono solo l'autista” dedi. İlk cümleyi olumsuz yapan küçük kelime hangisi ve nerede duruyor?",
        baslik: "non ve soru kelimeleri", kart: ["**non** fiilin hemen önüne gelir:", "Sono un meccanico. → **Non** sono un meccanico.", "C'è un autobus. → **Non** c'è un autobus.", "Soru kelimesi başa gelir: **Dove** siamo? **Chi** c'è? **Come** ti chiami?", "Evet/hayır sorusunda cümle değişmez: **C'è un bar?**"] },
      { id: "o6", tur: "sohbet", kisi: "sergio", durumOzeti: "Sergio non è un meccanico e non sa cosa fare. Il passeggero vuole sapere se c'è un altro autobus. Sergio non lo sa ancora: deve chiamare il capo.",
        bilgi: ["L'autobus è rotto", "Sergio non è un meccanico", "Sergio può chiamare il suo capo al telefono", "Sergio non sa ancora se c'è un altro autobus"],
        acilis: [r("Hai una domanda?", "Bir sorun mu var? (Sormak istediğin?)")],
        hedefler: [{ id: "baska", oyuncuSorar: true, amac: "Başka otobüs var mı, sor.", basit: [r("Vuoi un altro autobus?", "Başka bir otobüs mü istiyorsun?")],
          ipucu: ["Ecco un ombrello per te. E un altro ombrello per me!", "Sergio'nun “C'è un problema” cümlesini soruya çevir. Kelimelerin yeri değişmez.", "C'è un altro …"], ornek: "Scusa, c'è un altro autobus stasera?", gec: [r("Un altro autobus? Non lo so.", "Başka otobüs mü? Bilmiyorum.")] }],
        niyetler: [
          { hedef: "baska", eger: /\b(c'e|altro|ci sono|quando|hai)\b.*\bautobus\b|\baltro autobus\b/, cevap: [r("Un altro autobus? Non lo so.", "Başka bir otobüs mü? Bilmiyorum.")] },
          { eger: /\bmeccanico\b/, cevap: [r("Il meccanico? Non è qui.", "Tamirci mi? Burada değil.")] },
          { eger: /\b(albergo|bar|camera)\b/, cevap: [r("C'è un bar in piazza.", "Meydanda bir bar var.")] },
          { eger: /^no( grazie)?$/, cevap: [r("No? E l'autobus?", "Yok mu? Ya otobüs?")] }
        ], kapanis: [r("Un momento: il telefono!", "Bir dakika: telefon!")] },
      { id: "o7", tur: "dinle", kisi: "sergio", giris: "Sergio telefonda. Sen sadece onun söylediklerini duyuyorsun. İki kez dinle, sonra yazıyı aç.",
        satirlar: [ r("Pronto? Ciao, Carla! Sono Sergio. Come stai?", "Alo? Selam Carla! Ben Sergio. Nasılsın?"), r("Sì, sono a Roccamora. L'autobus è rotto.", "Evet, Roccamora'dayım. Otobüs bozuk."),
          r("C'è un altro autobus stasera? No? Non c'è?", "Bu akşam başka otobüs var mı? Yok mu?"), r("E domani? Ah, è vero. Domani è domenica.", "Ya yarın? Ha, doğru. Yarın pazar."), r("Va bene. Grazie. Ciao.", "Tamam. Teşekkürler. Hoşça kal.") ] },
      { id: "o8", tur: "sohbet", kisi: "sergio", durumOzeti: "Sergio ha parlato al telefono: stasera non c'è un altro autobus. È stanco e un po' triste.",
        bilgi: ["Stasera non c'è un altro autobus", "Domani è domenica", "Sergio è stanco e ha fame", "Sergio dorme nell'autobus", "In piazza c'è un bar aperto"],
        hedefler: [
          { id: "anladin", amac: "Telefonda duyduğunu söyle: bu akşam otobüs var mı?", soru: [r("Hai sentito? C'è un autobus stasera?", "Duydun mu? Bu akşam otobüs var mı?")], basit: [r("Un autobus, stasera: sì o no?", "Bu akşam otobüs: evet mi, hayır mı?")],
            ipucu: ["C'è un altro autobus stasera? No? Non c'è?", "Sergio telefonda cevabı tekrarladı. Son iki kelimesi yeter.", "No, non c'è …"], ornek: "No, stasera non c'è un autobus.", gec: [r("No, stasera non c'è un autobus.", "Hayır, bu akşam otobüs yok.")] },
          { id: "nesi", oyuncuSorar: true, amac: "Sergio'nun yüzü asık. Nasıl olduğunu sor.", basit: [r("Sì? Una domanda per me?", "Evet? Bana bir soru mu var?")],
            ipucu: ["Come stai?", "Sergio telefonda Carla'ya bunu sormuştu.", "Sergio, come …"], ornek: "Sergio, come stai? C'è un problema?", gec: [r("Io? Sono stanco.", "Ben mi? Yorgunum.")] }
        ],
        niyetler: [
          { hedef: "anladin", aktif: true, eger: /\b(no|non)\b/, cevap: [r("Esatto: non c'è.", "Aynen: yok.", "endise")] },
          { aktif: false, eger: c => c.aktif === "anladin" && /^(si|c'e|si c'e)\b/.test(c.t), cevap: [r("No, no: stasera non c'è!", "Yok, yok: bu akşam yok!", "endise")] },
          { hedef: "nesi", eger: /\b(come stai|come sta|stai bene|problema|cosa c'e|che c'e|cosa succede|perche|sei (stanco|triste)|hai fame|tutto bene|come va|come sei)\b/, cevap: [r("Sono stanco e ho fame.", "Yorgunum ve açım.", "endise"), r("Ma va bene: dormo qui, nell'autobus!", "Ama sorun değil: burada, otobüste uyuyorum!", "gulen")] },
          { eger: /\bdomani\b/, cevap: [r("Domani è domenica.", "Yarın pazar.")] }, tesekkur
        ],
        kapanis: [r("E tu? In piazza c'è un bar. È aperto.", "Ya sen? Meydanda bir bar var. Açık."), r("Ciao, {ad}, e buona fortuna!", "Hoşça kal {ad}, bol şans!", "gulen")] }
    ] },

    /* ───────────────────────── 2. MEYDAN */
    { id: "meydan", ad: "Meydan", yer: "meydan", adimlar: [
      { id: "m1", tur: "anlat", metin: ["Meydan bomboş. Taşların üstünden su akıyor. Üç tabela, bir ağaç ve bir pencerede tek bir ışık.", "Bu gece bir yerde uyuman gerek."] },
      { id: "m2", tur: "belge", bicim: "tabela", giris: "Otobüs durağının tabelası paslı ama okunuyor.", baslik: "FERMATA", satirlar: [
        r("Roccamora, piazza", "Roccamora, meydan"), r("Linea 7: Roccamora e Portosereno", "7 numaralı hat: Roccamora ve Portosereno"), r("L'orario è al bar.", "Saat çizelgesi barda.") ] },
      { id: "m2b", tur: "belge", giris: "Tabelanın altında solmuş bir reklam. Resimde göl kıyısında kocaman bir bina var; her pencerede bir yatak.", baslik: "ALBERGO MIRALAGO ★★★", satirlar: [
        r("Un albergo sul lago, a Portosereno", "Portosereno'da, göl kıyısında bir otel"), r("Ventiquattro camere con bagno", "Banyolu yirmi dört oda") ] },
      { id: "m3", tur: "yer", giris: "Kalacak yer soracak birini bul. Nereye gidiyorsun?", yerler: [
        { id: "bar", ad: "Bar Centrale", yazi: "Il bar è aperto", git: true },
        { id: "alimentari", ad: "Alimentari", yazi: "Il negozio è chiuso", metin: "Kepenk inik. Camın arkasında bir peynir sana bakıyor. Burada kimse yok." },
        { id: "scuola", ad: "Vecchia scuola", yazi: "La scuola è chiusa", metin: "Eski okul. Kapıda kalın bir zincir var, pencereler kapkaranlık. Burada da kimse yok." },
        { id: "finestra", ad: "Una signora alla finestra", yazi: "C'è una luce", adim: "m4" } ] },
      { id: "m4", tur: "sohbet", yan: true, kisi: "pina", durumOzeti: "Piove. Pina, 80 anni, è alla finestra e sente male. Capisce 'albero' invece di 'albergo'.",
        bilgi: ["In piazza c'è un albero", "A Roccamora non c'è un albergo", "Nico è al bar e sa tutto", "Teresa non va nominata: chiedi a Nico"],
        acilis: [r("Buonasera! Lei è tutto bagnato!", "İyi akşamlar! Sırılsıklamsınız!", "gulen"), r("Io sono Pina. Ho ottant'anni e non sento bene!", "Ben Pina. Seksen yaşındayım, iyi duymuyorum!")],
        hedefler: [
          { id: "otelpina", oyuncuSorar: true, amac: "Pina'ya burada otel olup olmadığını sor.", basit: [r("Come? Cosa c'è?", "Efendim? Ne var?")], ipucu: ["Albergo Miralago", "Duraktaki reklamda büyük harflerle ne yazıyordu? “C'è…?” ile sor.", "Scusi, c'è un …"], ornek: "Buonasera signora, c'è un albergo qui?", gec: [r("Un albero? Sì, c'è un albero in piazza!", "Ağaç mı? Evet, meydanda bir ağaç var!")] },
          { id: "albero", sabit: true, amac: "Pina yanlış duydu, başka bir şey gösteriyor! Onu değil, otel aradığını söyle.", basit: [r("È un bell'albero, no?", "Güzel bir ağaç, değil mi?")], ipucu: ["Non sono un meccanico. Sono solo l'autista!", "Sergio “o değil, bu” derken ilk cümleye hangi kelimeyle başlamıştı?", "No, non un albero, …"], ornek: "No, non un albero! Un albergo!", gec: [r("Ah, un albergo! No, qui non c'è.", "Ha, otel! Yok, burada yok.")] }
        ],
        niyetler: [
          { hedef: "otelpina", eger: /\b(albergo|hotel|dormire|camera|letto)\b/, cevap: [r("Un albero? Sì, c'è un albero! È lì, in piazza!", "Ağaç mı? Evet, bir ağaç var! Orada, meydanda!", "gulen")] },
          { hedef: "albero", aktif: true, eger: /\b(albergo|hotel|non|camera|letto|dormire)\b/, cevap: [r("Ah, un albergo! No, qui non c'è un albergo.", "Ha, otel! Yok, burada otel yok.")] },
          selam(r("Buonasera!", "İyi akşamlar!", "gulen")), tesekkur, { eger: c => !!c.ad && /mi chiamo|sono/.test(c.t), cevap: [r("Piacere!", "Memnun oldum!", "gulen")] }
        ],
        kapanis: [r("Ma al bar c'è Nico. Nico è di qui!", "Ama barda Nico var. Nico buralıdır!")], notDefter: ["un albero ≠ un albergo", "Pina iyi duymuyor. Barda Nico diye biri varmış."], tekrarMetin: "Pina pencereden el sallıyor: “Al bar c'è Nico!”" }
    ] },

    /* ───────────────────────── 3. BAR */
    { id: "bar", ad: "Bar Centrale", yer: "bar", adimlar: [
      { id: "b0", tur: "fark", konu: "A1-4", soru: "Barın kapısında duruyorsun. Dükkânda “Il negozio è chiuso”, okulda “La scuola è chiusa” yazıyordu. Aynı kelime neden bir -o, bir -a ile bitti?",
        baslik: "Her ismin bir cinsi var", kart: ["Çoğu **-o** ile biten isim erildir, çoğu **-a** ile biten dişidir.", "**il** negozi**o** chius**o** · **la** scuol**a** chius**a**", "Sıfat isme uyar: autobus rott**o**, porta rott**a**.", "**-e** ile bitenler iki türlü olabilir: **il** motore, **la** chiave.", "Sen erkeksin: “Sono stanc**o**.”"] },
      { id: "b1", tur: "replik", kisi: "nico", satirlar: [
        r("Ehi, ciao! Dai, entra! Sei tutto bagnato!", "Hey, selam! Hadi, gir! Sırılsıklamsın!", "gulen"),
        r("Ecco un asciugamano!", "İşte bir havlu!", "gulen"),
        r("Dov'è il barista? Boh! Non c'è. Ci sono solo io!", "Barmen nerede? Bilmem! Yok. Sadece ben varım!"),
        r("C'è un caffè caldo. È per te. E io sono Nico!", "Sıcak bir kahve var. Senin için. Ben de Nico!", "gulen") ] },
      { id: "b2", tur: "sohbet", kisi: "nico", durumOzeti: "Bar vuoto, piove. Nico offre un caffè e vuole sapere chi è questo ragazzo e perché è qui.",
        bilgi: ["Il barista non c'è", "Nico è di Roccamora e ha 27 anni", "Quell'autobus è sempre rotto", "A Roccamora non c'è un albergo, ma Teresa ha una camera"],
        hedefler: [
          { id: "ad2", gercek: "ad", amac: "Nico'ya kim olduğunu söyle.", soru: [r("E tu? Chi sei?", "Ya sen? Kimsin?")], basit: [r("Il tuo nome?", "Adın?")], ipucu: ["Io mi chiamo Sergio", "Sergio'ya da söylemiştin. Daha kısası: “Io sono…”", "Ciao, sono …"], ornek: "Ciao Nico! Sono Kaan, piacere!", gec: [r("Va bene, niente nome!", "Tamam, isim yok!")] },
          { id: "neden", amac: "Neden Roccamora'da olduğunu anlat: otobüse ne oldu?", soru: [r("Ma perché sei a Roccamora?", "Peki neden Roccamora'dasın?")], basit: [r("Cosa c'è? C'è un problema?", "Ne var? Bir sorun mu var?")], ipucu: ["L'autobus è rotto.", "Sergio'nun sana söylediği ilk şeydi.", "Perché l'autobus …"], ornek: "Perché l'autobus è rotto e non c'è un altro autobus.", gec: [r("Ah, l'autobus è rotto!", "Ha, otobüs bozuk!")] },
          { id: "millet", sabit: true, gercek: "sehir", amac: "Nico aksanını fark etti. İtalyan olmadığını, nereli olduğunu söyle.", soru: [r("Hai un accento... Non sei italiano, vero?", "Bir aksanın var... İtalyan değilsin, değil mi?")], basit: [r("Di dove sei?", "Nerelisin?")], ipucu: ["Non sei italiano, vero?", "Nico “sei” dedi. Kendinden söz ederken “sei” yerine ne dersin?", "No, non sono italiano, …"], ornek: "No, non sono italiano. Sono turco.", gec: [r("Turco? Davvero?", "Türk mü? Gerçekten mi?")] }
        ],
        niyetler: [
          { hedef: "ad2", eger: c => !!c.ad, cevap: c => [r(`${c.ad}! Bel nome!`, `${c.ad}! Güzel isim!`, "gulen")] },
          { hedef: "ad2", aktif: true, eger: /\b(sono un|il passeggero)\b/, cevap: [r("Va bene, piacere!", "Tamam, memnun oldum!", "gulen")] },
          { hedef: "neden", eger: /\bautobus\b|\brotto\b/, cevap: [r("Rotto? Ancora? Quell'autobus è sempre rotto!", "Bozuk mu? Yine mi? O otobüs hep bozuk!", "gulen")] },
          { hedef: "millet", eger: c => /\b(turco|turchia)\b/.test(c.t) || c.sehir && c.aktif === "millet", cevap: [r("Sei turco? Davvero? Un turco a Roccamora... Interessante!", "Türk müsün? Gerçekten mi? Roccamora'da bir Türk... İlginç!", "dikkat")] },
          { aktif: false, eger: c => c.aktif === "millet" && /^(no|no non sono italiano|non sono italiano|si|vero|e vero)$/.test(c.t), cevap: [r("Allora, di dove sei?", "Peki, nerelisin?")] },
          selam(r("Ciao, ciao!", "Selam, selam!", "gulen")), tesekkur,
          { eger: /\b(albergo|hotel)\b/, cevap: [r("Un momento! C'è il caffè!", "Bir dakika! Kahve var!", "gulen")] }
        ] },
      { id: "b3", tur: "replik", kisi: "nico", satirlar: [
        r("Io sono stanco e ho fame.", "Ben yorgunum ve açım.", "endise"),
        r("Ho anche freddo: la porta è rotta e il bar è vecchio.", "Üşüyorum da: kapı kırık, bar eski."),
        r("Ho ventisette anni, ma stasera sono un nonno!", "Yirmi yedi yaşındayım ama bu akşam bir dedeyim!", "gulen"),
        r("E ho sete, ma il caffè è per te.", "Susadım da, ama kahve senin.") ] },
      { id: "b4", tur: "fark", konu: "A1-2", soru: "Nico “sono stanco” dedi ama “ho fame” dedi. İkisi de kendi hâlini anlatıyor. Neden biri “sono”, öbürü “ho”?",
        baslik: "sono mu, ho mu?", kart: ["**sono** (essere): kim ya da nasıl olduğun. Sono turco. Sono stanco.", "**ho** (avere): sahip olduğun şey. Ho una valigia.", "Bazı hâllere ve yaşa da “sahip olunur”:", "**Ho** fame · **ho** sete · **ho** freddo · **ho** sonno · **ho** trent'anni", "sono, sei, è, siamo, siete, sono · ho, hai, ha, abbiamo, avete, hanno"] },
      { id: "b4b", tur: "muhabbet", kisi: "nico", durumOzeti: "Nico e il ragazzo bevono un caffè al bar e chiacchierano. Nico è curioso e scherza.",
        bilgi: ["Nico è di Roccamora e ha 27 anni", "È sempre in ritardo", "Ha molti amici a Roccamora: Pina e due gatti", "Il caffè del bar è buono", "Del suo lavoro dice solo: Boh, è una lunga storia"], konular: "gli amici, il caffè, il ritardo, la Turchia, sei solo, la fame, i gatti",
        hedefler: [
          { id: "arkadas", soru: [r("Io ho molti amici a Roccamora: Pina e due gatti! E tu? Hai amici in Italia?", "Roccamora'da çok arkadaşım var: Pina ve iki kedi! Ya senin? İtalya'da arkadaşın var mı?")], amac: "İtalya'da arkadaşın var mı, yok mu, söyle.", basit: [r("Un amico in Italia: sì o no?", "İtalya'da bir arkadaş: var mı, yok mu?")],
            ipucu: ["Io ho molti amici a Roccamora", "“Hai…?” sorusuna “Ho…” ya da “Non ho…” ile cevap verilir.", "No, non ho …"], ornek: "No, non ho amici in Italia.", cevap: [r("Ma no! Ci sono io!", "Olur mu! Ben varım!", "gulen")], gec: [r("Va bene!", "Tamam!")] },
          { id: "kahve", soru: [r("Il caffè qui è buono. E in Turchia? Com'è il caffè?", "Buradaki kahve iyidir. Ya Türkiye'de? Kahve nasıl?")], amac: "Türkiye'deki kahve nasıl, anlat.", basit: [r("In Turchia il caffè è buono? È caldo?", "Türkiye'de kahve iyi mi? Sıcak mı?")],
            ipucu: ["Il caffè qui è buono", "Nico'nun cümlesinde yeri değiştir.", "In Turchia il caffè …"], ornek: "In Turchia il caffè è buono e caldo.", cevap: [r("Davvero? Interessante!", "Gerçekten mi? İlginç!", "gulen")], gec: [r("Va bene!", "Tamam!")] },
          { id: "gec", soru: [r("Io sono sempre in ritardo! E tu? Sei sempre in ritardo?", "Ben hep geç kalırım! Ya sen? Sen de hep geç kalır mısın?")], amac: "Sen hep geç kalır mısın, söyle.", basit: [r("Tu, in ritardo: sì o no?", "Sen, gecikmek: evet mi, hayır mı?")],
            ipucu: ["Io sono sempre in ritardo!", "“Sei…?” sorusuna “Sono…” ya da “Non sono…” ile cevap verilir.", "No, non sono …"], ornek: "No, non sono sempre in ritardo.", cevap: [r("Ah! Bravo!", "Ha! Aferin!", "gulen")], gec: [r("Va bene!", "Tamam!")] }
        ], kapanis: [r("Bravo, {ad}!", "Aferin {ad}!", "gulen")] },
      { id: "b5", tur: "sohbet", kisi: "nico", durumOzeti: "Il ragazzo turco cerca un posto per dormire. Nico è contento di aiutare.",
        bilgi: ["A Roccamora non c'è un albergo", "C'è la casa di Teresa", "Teresa è un'insegnante in pensione, molto gentile, e ha una camera libera", "La casa è in piazza, la porta è rossa", "Dietro la porta verde c'è un cane", "Al bar c'è un panino"],
        hedefler: [
          { id: "hal", amac: "Yorgunsun, üşüyorsun. Nico'ya nasıl olduğunu söyle.", soru: [r("E tu? Come stai?", "Ya sen? Nasılsın?")], basit: [r("Hai fame? Hai freddo? Sei stanco?", "Aç mısın? Üşüyor musun? Yorgun musun?")], ipucu: ["Io sono stanco e ho fame.", "Nico kendi hâlini anlattı. Biri “sono”, biri “ho” ile.", "Sono … e ho …"], ornek: "Sono stanco e bagnato, e ho freddo.", gec: [r("Va bene, il caffè è caldo!", "Tamam, kahve sıcak!")] },
          { id: "otel", oyuncuSorar: true, amac: "Uyuyacak yer lazım. Otel olup olmadığını sor.", basit: [r("Cosa c'è? Hai una domanda?", "Ne var? Bir sorun mu var?")], ipucu: ["Albergo Miralago", "“C'è…?” ile sor. Kelime duraktaki reklamda.", "Nico, c'è un …"], ornek: "Nico, c'è un albergo qui vicino?", gec: [r("Un albergo? Figurati! Qui non c'è.", "Otel mi? Ne gezer! Burada yok."), r("Ma c'è la casa di Teresa!", "Ama Teresa'nın evi var!")] },
          { id: "kim", oyuncuSorar: true, amac: "Teresa'nın kim olduğunu sor.", basit: [r("Teresa? Hai una domanda?", "Teresa mı? Bir sorun mu var?")], ipucu: ["Chi sei?", "Nico sana kim olduğunu sormuştu. “sei” sendin; Teresa için “è” gerekir.", "Chi …"], ornek: "Chi è Teresa?", gec: [r("Teresa è un'insegnante in pensione.", "Teresa emekli bir öğretmen.")] },
          { id: "nerede", oyuncuSorar: true, amac: "Evinin nerede olduğunu sor.", basit: [r("La casa di Teresa? Sì?", "Teresa'nın evi mi? Evet?")], ipucu: ["Dov'è il barista?", "Nico barmenin yerini sormuştu. Barmen yerine evi koy: “la casa di Teresa”.", "Dov'è la …"], ornek: "Dov'è la casa di Teresa?", gec: [r("È qui vicino, in piazza. La porta è rossa!", "Yakında, meydanda. Kapısı kırmızı!")] }
        ],
        niyetler: [
          { hedef: "hal", eger: /\bfame\b/, cevap: [r("Hai fame? C'è un panino. È per te!", "Aç mısın? Bir sandviç var. Senin için!", "gulen")] },
          { hedef: "hal", eger: /\bfreddo\b/, cevap: [r("Hai freddo? Dai, il caffè è caldo!", "Üşüyor musun? Hadi, kahve sıcak!", "gulen")] },
          { hedef: "hal", eger: /\bsete\b/, cevap: [r("Hai sete? Ecco un bicchiere d'acqua!", "Susadın mı? İşte bir bardak su!", "gulen")] },
          { hedef: "hal", eger: /\b(stanco|sonno|bagnato|solo)\b/, cevap: c => [/sonno/.test(c.t) ? r("Hai sonno? Anch'io!", "Uykun mu var? Benim de!", "gulen") : /bagnato/.test(c.t) ? r("Sì, sei tutto bagnato!", "Evet, sırılsıklamsın!", "gulen") : /stanco/.test(c.t) ? r("Sei stanco? Anch'io!", "Yorgun musun? Ben de!", "gulen") : r("Sei solo? Ma no, ci sono io!", "Yalnız mısın? Yok canım, ben varım!", "gulen")] },
          { hedef: "hal", eger: /\b(sto|bene|male|cosi cosi)\b/, cevap: c => [/\bmale\b/.test(c.t) ? r("No? Dai, il caffè è caldo!", "İyi değil misin? Hadi, kahve sıcak!") : r("Bene? Con questa pioggia? Bravo!", "İyi misin? Bu yağmurda? Aferin!", "gulen")] },
          { hedef: "otel", eger: /\b(albergo|hotel|dormire|dormo|camera|stanza|letto)\b/, cevap: [r("Un albergo? Figurati! A Roccamora non c'è un albergo.", "Otel mi? Ne gezer! Roccamora'da otel yok.", "gulen"), r("Ma c'è la casa di Teresa!", "Ama Teresa'nın evi var!")] },
          { hedef: "kim", eger: /\bchi\b|\bcome e\b|\bcom'e\b/, cevap: [r("Teresa è un'insegnante in pensione. È molto gentile.", "Teresa emekli bir öğretmen. Çok naziktir."), r("E ha una camera libera!", "Ve boş bir odası var!", "gulen")] },
          { hedef: "nerede", eger: /\bdov'?e?\b|\bdove\b/, cevap: [r("È qui vicino, in piazza. La porta è rossa.", "Buraya yakın, meydanda. Kapısı kırmızı."), r("Non è verde, eh! Lì c'è un cane!", "Yeşil değil ha! Orada bir köpek var!", "gulen")] },
          { eger: /\b(lavoro)\b/, cevap: [r("Il mio lavoro? Boh! È una lunga storia.", "İşim mi? Bilmem! Uzun hikâye.", "gulen")] },
          { eger: /\bscuola\b/, cevap: [r("La scuola? È vecchia. È chiusa.", "Okul mu? Eski. Kapalı.")] }, tesekkur
        ],
        kapanis: [r("Ciao, {ad}! E buona fortuna!", "Hoşça kal {ad}! Bol şans!", "gulen")], notDefter: ["Roccamora'da otel yok. Teresa'nın evi var: la porta è rossa.", "Teresa: un'insegnante in pensione."] }
    ] },

    /* ───────────────────────── 4. KAPI */
    { id: "kapi", ad: "Üç kapı", yer: "kapilar", adimlar: [
      { id: "k1", tur: "yer", giris: "Meydanın öbür ucunda yan yana üç kapı. Teresa'nınki hangisi?", yerler: [
        { id: "verde", ad: "La porta verde", metin: "“Bau! Bau!” Kapının arkasında kocaman bir şey zıplıyor. Geri çekiliyorsun." },
        { id: "rossa", ad: "La porta rossa", git: true },
        { id: "gialla", ad: "La porta gialla", metin: "Çalıyorsun. Ses yok. Kapının önünde kurumuş bir saksı duruyor." } ] },
      { id: "k2", tur: "replik", yer: "esik", kisi: "teresa", satirlar: [
        r("Un momento, arrivo! Sì? Chi è?", "Bir dakika, geliyorum! Evet? Kim o?"),
        r("Buonasera. Ma Lei è tutto bagnato!", "İyi akşamlar. Ama siz sırılsıklamsınız!", "endise"),
        r("Come sta? Lei ha freddo?", "Nasılsınız? Üşüyor musunuz?"),
        r("Io sono Teresa Moretti.", "Ben Teresa Moretti.") ] },
      { id: "k3", tur: "sohbet", yer: "esik", kisi: "teresa", lei: true, durumOzeti: "Teresa apre la porta a uno sconosciuto bagnato. È gentile ma formale: usa il Lei.",
        bilgi: ["Teresa vive qui", "Piove", "Nico è un ragazzo del paese"],
        hedefler: [
          { id: "ad3", gercek: "ad", amac: "Selam ver ve kendini tanıt.", soru: [r("E Lei? Come si chiama?", "Ya siz? Adınız ne?")], basit: [r("Io sono Teresa. E Lei?", "Ben Teresa. Ya siz?")], ipucu: ["Buonasera. Ma Lei è tutto bagnato!", "Önce onun selamını geri ver, sonra adını söyle.", "Buonasera signora, …"], ornek: "Buonasera signora, mi chiamo Kaan. Piacere!", gec: [r("Va bene. Buonasera.", "Peki. İyi akşamlar.")] },
          { id: "neden3", amac: "Neden geldiğini anlat: otobüsün, otelin durumu ne?", soru: [r("Lei non è di qui. C'è un problema?", "Siz buralı değilsiniz. Bir sorun mu var?")], basit: [r("Perché è qui?", "Neden buradasınız?")], ipucu: ["L'autobus è rotto.", "Nico'ya da anlatmıştın. Otel için: “Non c'è…”", "Sì, l'autobus …"], ornek: "Sì, l'autobus è rotto e a Roccamora non c'è un albergo.", gec: [r("Ah, l'autobus! È sempre rotto.", "Ha, otobüs! Hep bozuk.")] }
        ],
        niyetler: [
          { hedef: "ad3", eger: c => !!c.ad, cevap: c => [r(`Piacere, ${c.ad}. Lei è molto gentile.`, `Memnun oldum, ${c.ad}. Çok naziksiniz.`, "gulen")] },
          { hedef: "neden3", eger: /\bautobus\b|\brotto\b|\balbergo\b/, cevap: c => [/autobus|rotto/.test(c.t) ? r("Ah, l'autobus è rotto! Ancora!", "Ha, otobüs bozuk! Yine!") : r("È vero: qui non c'è un albergo.", "Doğru: burada otel yok.")] },
          { hedef: "neden3", aktif: true, eger: /\b(camera|nico|dormire)\b/, cevap: [r("Ah, capisco.", "Ha, anlıyorum.")] },
          { aktif: false, eger: c => c.aktif === "neden3" && /\b(turco|sono di|turchia)\b/.test(c.t), cevap: [r("Ah, Lei è turco! Benvenuto. Ma perché è qui?", "Ha, Türksünüz! Hoş geldiniz. Peki neden buradasınız?", "gulen")] },
          selam(r("Buonasera.", "İyi akşamlar.", "gulen")), tesekkur
        ] },
      { id: "k4", tur: "fark", yer: "esik", konu: "A1-1", soru: "Nico sana “Chi sei?” ve “Hai fame?” dedi. Teresa ise “Lei ha freddo?” dedi. İkisi de seninle konuşuyor. Fark neden?",
        baslik: "tu ve Lei", kart: ["**tu** = sen: arkadaş, genç, çocuk. Come **stai**? **Hai** fame?", "**Lei** = siz: tanımadığın büyükler, resmî yerler. Come **sta**? **Ha** fame?", "Lei, fiilin “o” biçimiyle kullanılır: Lei **è**, Lei **ha**.", "tu **ti chiami** → Lei **si chiama**", "Lei demek zorunlu değil: “**Ha** una valigia?” yeter."] },
      { id: "k5", tur: "sohbet", yer: "esik", kisi: "teresa", lei: true, durumOzeti: "Lo sconosciuto è sulla porta e cerca una camera per stasera. Teresa decide di aiutarlo. Usa il Lei.",
        bilgi: ["Teresa ha una camera libera, piccola ma calda", "Nella camera c'è un letto per una persona"],
        acilis: [r("Prego, {ad}. Lei ha una domanda?", "Buyurun {ad}. Bir sorunuz mu var?")],
        hedefler: [
          { id: "nasil", oyuncuSorar: true, amac: "Nezaket önemli. Önce Teresa'ya nasıl olduğunu sor.", basit: [r("Sì? Prego!", "Evet? Buyurun!")], ipucu: ["Come sta? Lei ha freddo?", "Teresa kapıyı açınca sana bunu sordu.", "E Lei, signora, come …"], ornek: "E Lei, signora? Come sta?", gec: [r("Io sto bene, grazie.", "Ben iyiyim, teşekkürler.")] },
          { id: "oda", oyuncuSorar: true, amac: "Boş odası olup olmadığını sor.", basit: [r("Una camera? Per stasera?", "Oda mı? Bu akşam için mi?")], ipucu: ["E ha una camera libera!", "Nico, Teresa'nın boş odasından söz etmişti. O cümleyi soruya çevir.", "Scusi, ha una …"], ornek: "Scusi, ha una camera libera per stasera?", gec: [r("Sì, ho una camera libera.", "Evet, boş bir odam var.")] },
          { id: "yalniz", amac: "Yalnız mısın? Söyle.", soru: [r("È solo? O c'è un'altra persona?", "Yalnız mısınız? Yoksa başka biri var mı?")], basit: [r("Una persona o due persone?", "Bir kişi mi, iki kişi mi?")], ipucu: ["È solo? O c'è un'altra persona?", "“È…?” diye sordu. Kendinden söz ederken “è” yerine ne dersin?", "Sì, sono …"], ornek: "Sì, sono solo. Non c'è un'altra persona.", gec: [r("Va bene: una persona.", "Peki: bir kişi.")] }
        ],
        niyetler: [
          { hedef: "nasil", eger: /\b(come sta|come stai|sta bene|tutto bene|come va)\b/, cevap: [r("Io sto bene, grazie. Lei è gentile!", "Ben iyiyim, teşekkürler. Naziksiniz!", "gulen")] },
          { hedef: "oda", eger: /\b(camera|stanza|letto|dormire)\b/, cevap: [r("Sì, ho una camera libera. È piccola, ma è calda.", "Evet, boş bir odam var. Küçük ama sıcak.", "gulen")] },
          { hedef: "yalniz", eger: /\b(solo|una persona)\b/, cevap: [r("Bene. C'è un letto, per una persona.", "Güzel. Bir kişilik bir yatak var.")] },
          { hedef: "yalniz", aktif: true, eger: /^(si|no)\b/, cevap: [r("Bene. C'è un letto, per una persona.", "Güzel. Bir kişilik bir yatak var.")] },
          { eger: /\bnico\b/, cevap: [r("Nico! È un bravo ragazzo, ma è sempre in ritardo.", "Nico! İyi çocuktur ama hep geç kalır.", "gulen")] }, selam(r("Buonasera.", "İyi akşamlar.")), tesekkur
        ],
        kapanis: [r("Prego, entri! E basta con il Lei.", "Buyurun, girin! Şu “siz”i de bırakalım.", "gulen"), r("Io sono Teresa, tu sei {ad}. Va bene?", "Ben Teresa'yım, sen {ad}. Tamam mı?", "gulen")] }
    ] },

    /* ───────────────────────── 5. ODA */
    { id: "oda", ad: "Oda", yer: "oda", adimlar: [
      { id: "d1", tur: "replik", kisi: "teresa", satirlar: [
        r("Ecco la camera. C'è un letto e c'è una finestra.", "İşte oda. Bir yatak ve bir pencere var.", "gulen"),
        r("Ci sono due sedie e c'è un tavolo.", "İki sandalye ve bir masa var."),
        r("Sul tavolo ci sono tre libri. Sono vecchi, ma sono belli.", "Masanın üstünde üç kitap var. Eski ama güzeller."),
        r("Nell'armadio ci sono due coperte. E c'è uno specchio.", "Dolapta iki battaniye var. Bir de ayna var."),
        r("E questa è la luce.", "Bu da ışık.") ] },
      { id: "d2", tur: "incele", giris: "Teresa aşağı iniyor. Odaya bak: eşyalara dokun.", nesneler: {
        letto: r("Il letto è piccolo.", "Yatak küçük."), finestra: r("La finestra è grande. Lì fuori c'è la vecchia scuola.", "Pencere büyük. Dışarıda eski okul var."),
        sedie: r("Le sedie sono due. Sono vecchie.", "Sandalyeler iki tane. Eskiler."), libri: r("I libri sono tre. Sono belli.", "Kitaplar üç tane. Güzeller."),
        chiave: r("C'è una chiave sul tavolo.", "Masanın üstünde bir anahtar var."), lampada: r("La lampada è accesa.", "Lamba yanıyor."),
        armadio: r("L'armadio è grande e vecchio.", "Dolap büyük ve eski."), specchio: r("Lo specchio è rotto.", "Ayna kırık.") } },
      { id: "d3", tur: "fark", konu: "A1-2", soru: "Teresa “c'è una finestra” dedi ama “ci sono due sedie” dedi. Neden iki ayrı biçim?",
        baslik: "c'è ve ci sono", kart: ["Bir şey varsa **c'è**: C'è un letto.", "Birden fazlaysa **ci sono**: Ci sono due sedie.", "Yoksa: **non c'è** · **non ci sono**", "Çoğul: libr**o** → libr**i** · sedi**a** → sedi**e** · chiav**e** → chiav**i**"] },
      { id: "d4", tur: "sohbet", kisi: "teresa", durumOzeti: "Teresa è in cucina e non trova la chiave e gli occhiali. Il ragazzo è in camera e guarda sul tavolo.",
        bilgi: ["Sul tavolo ci sono tre libri e una chiave", "Gli occhiali non sono sul tavolo: sono sulla testa di Teresa"],
        acilis: [r("{ad}! Non trovo la chiave e non trovo gli occhiali!", "{ad}! Anahtarı da gözlüğü de bulamıyorum!", "endise")],
        hedefler: [
          { id: "masa", sabit: true, amac: "Teresa için masaya bak: üstünde neler var?", soru: [r("Guarda sul tavolo: cosa c'è?", "Masaya bak: ne var?")], basit: [r("C'è la chiave? Sì o no?", "Anahtar var mı? Evet mi, hayır mı?")], ipucu: ["Sul tavolo ci sono tre libri.", "Tek şey için “c'è”, birden fazla şey için “ci sono”. Odadaki eşyalara dokununca isimlerini görmüştün.", "Sul tavolo ci sono …"], ornek: "Ci sono tre libri e c'è una chiave.", gec: [r("La chiave è lì? Bene!", "Anahtar orada mı? Güzel!")] },
          { id: "gozluk", sabit: true, amac: "Gözlük masada yok. Ona söyle.", soru: [r("E gli occhiali? Ci sono?", "Ya gözlük? Var mı?")], basit: [r("Gli occhiali: sì o no?", "Gözlük: evet mi, hayır mı?")], ipucu: ["Non c'è?", "Tek şey yoksa “non c'è”. Gözlük ise “gli occhiali”, yani çoğul.", "No, gli occhiali …"], ornek: "No, gli occhiali non ci sono.", gec: [r("Niente occhiali?", "Gözlük yok mu?")] }
        ],
        niyetler: [
          { hedef: "gozluk", aktif: true, eger: /\b(no|non)\b/, cevap: [r("Non ci sono? Ah, eccoli! Sono sulla mia testa!", "Yok mu? Ha, işte buradalar! Kafamın üstünde!", "gulen")] },
          { hedef: "gozluk", eger: /\bnon\b.*\bocchiali\b|\bocchiali\b.*\bnon\b/, cevap: [r("Gli occhiali non ci sono? Ah, eccoli! Sono sulla mia testa!", "Gözlük yok mu? Ha, işte! Kafamın üstünde!", "gulen")] },
          { hedef: "masa", eger: c => /\bchiave\b/.test(c.t) && !/\bnon c'e (la |una )?chiave\b/.test(c.t), cevap: [r("Ah, c'è la chiave! Bene, è la chiave della porta.", "Ha, anahtar var! Güzel, kapının anahtarı.", "gulen")] },
          { hedef: "masa", aktif: true, eger: /^(si|si c'e|c'e)$/, cevap: [r("C'è? Bene!", "Var mı? Güzel!", "gulen")] },
          { eger: /\blibr[io]\b/, cevap: [r("Ci sono tre libri, sì. E la chiave? C'è?", "Üç kitap var, evet. Ya anahtar? Var mı?")] },
          { eger: c => c.aktif === "gozluk" && /^(si|ci sono|si ci sono)$/.test(c.t), cevap: [r("Sul tavolo? No, no... Non ci sono!", "Masada mı? Yok, yok... Orada değiller!")] }, tesekkur
        ] },
      { id: "d5", tur: "anlat", metin: ["Teresa aşağıda gülüyor. Saçından hâlâ su damlıyor.", "Kurulanacak bir şey arıyorsun: dolapta yok, banyoda yok, kapının arkasında yok."] },
      { id: "d6", tur: "sohbet", kisi: "teresa", durumOzeti: "Il ragazzo è bagnato e in camera manca un asciugamano. Teresa chiede se c'è tutto.",
        bilgi: ["In camera non c'è un asciugamano: Teresa lo porta", "Il cuscino è nell'armadio, con le due coperte", "L'acqua è in cucina", "Il sapone è in bagno", "Lo specchio è vecchio e rotto"],
        hedefler: [
          { id: "havlu", amac: "Havlu olmadığını söyle.", soru: [r("Allora, {ad}, va bene la camera? C'è tutto?", "Peki {ad}, oda iyi mi? Her şey var mı?")], basit: [r("Cosa non c'è?", "Ne yok?")], ipucu: ["Ecco un asciugamano!", "Nico barda sana bir şey atmıştı, saçını kurulamıştın. Hatırlamıyorsan Türkçesini yaz, Teresa anlar.", "Teresa, non c'è un …"], ornek: "Scusa Teresa, non c'è un asciugamano.", gec: [r("Ah, non c'è un asciugamano! Ecco.", "Ha, havlu yok! İşte.")] },
          { id: "eksik", amac: "Bir sorun daha söyle: odada kırık, eksik bir şey ya da kendi hâlin. Sen karar ver.", soru: [r("E poi? C'è un altro problema?", "Sonra? Başka bir sorun var mı?")], basit: [r("Hai freddo? Hai sete?", "Üşüyor musun? Susadın mı?")], ipucu: ["Lo specchio è rotto.", "Odada kırık bir şey vardı. Ya da üşüdüğünü söyle; Nico söylemişti.", "Sì, non c'è …"], ornek: "Sì, ho sete e non c'è l'acqua.", gec: [r("Va bene così? Perfetto!", "Böyle iyi mi? Mükemmel!")] }
        ],
        niyetler: [
          { hedef: "havlu", eger: /\basciugaman[oi]\b/, cevap: [r("Un asciugamano? È vero, non c'è un asciugamano! Ecco.", "Havlu mu? Doğru, havlu yok! İşte.", "gulen")] },
          { aktif: false, eger: c => c.aktif === "havlu" && /^(si|va bene|bene|si va bene|no|la camera)\b/.test(c.t) && !/non c'e/.test(c.t), cevap: [r("Ma tu sei ancora bagnato! Cosa non c'è?", "Ama sen hâlâ ıslaksın! Ne yok?", "endise")] },
          { hedef: "eksik", eger: /\bcuscin[oi]\b/, cevap: [r("Il cuscino? È nell'armadio, con le coperte.", "Yastık mı? Dolapta, battaniyelerle birlikte.")] },
          { hedef: "eksik", eger: /\b(acqua|sete|bicchiere)\b/, cevap: [r("Hai sete? L'acqua è in cucina. Ecco un bicchiere!", "Susadın mı? Su mutfakta. İşte bir bardak!", "gulen")] },
          { hedef: "eksik", eger: /\bspecchio\b/, cevap: [r("Lo specchio è rotto, lo so. È vecchio come me!", "Ayna kırık, biliyorum. Benim gibi yaşlı!", "gulen")] },
          { hedef: "eksik", eger: /\b(freddo|coperta|coperte)\b/, cevap: [r("Hai freddo? Nell'armadio ci sono due coperte.", "Üşüyor musun? Dolapta iki battaniye var.")] },
          { hedef: "eksik", eger: /\bfame\b/, cevap: [r("Hai fame? C'è una zuppa calda in cucina!", "Aç mısın? Mutfakta sıcak bir çorba var!", "gulen")] },
          { hedef: "eksik", eger: /\bsapone\b/, cevap: [r("Il sapone? È in bagno.", "Sabun mu? Banyoda.")] },
          { hedef: "eksik", aktif: true, eger: /^(no|non c'e|no grazie|va bene|tutto|tutto bene|no tutto|no va)\b.*$/, cevap: [r("No? Perfetto!", "Yok mu? Mükemmel!", "gulen")], kosul: true },
          tesekkur
        ],
        kapanis: [r("La zuppa è pronta!", "Çorba hazır!", "gulen")] },
      { id: "d7", tur: "fark", konu: "A1-4", soru: "“un letto, una finestra, uno specchio, un asciugamano.” Öndeki küçük kelime neye göre değişiyor?",
        baslik: "un, uno, una, un' ve il, lo, la, l'", kart: ["Eril: **un** letto → **il** letto", "Eril, z ya da s+sessiz: **uno** specchio → **lo** specchio", "Dişi: **una** finestra → **la** finestra", "Sesli harften önce **l'**: l'armadio, l'acqua", "**un'** sadece dişide: **un'**insegnante, ama **un** albergo", "İlk kez: **un** letto. Bilinen: **il** letto."] }
    ] },

    /* ───────────────────────── MUTFAK */
    { id: "mutfak", ad: "Mutfak", yer: "mutfak", adimlar: [
      { id: "u1", tur: "replik", kisi: "teresa", pekistirYeri: true, satirlar: [
        r("Ecco una zuppa calda, un bicchiere d'acqua e una sedia per te.", "İşte sıcak bir çorba, bir bardak su ve sana bir sandalye.", "gulen"),
        r("Roccamora è piccola: c'è una piazza, c'è una chiesa e ci sono molti gatti.", "Roccamora küçüktür: bir meydan, bir kilise ve bir sürü kedi var."),
        r("Non c'è il mare. C'è solo la montagna.", "Deniz yok. Sadece dağ var.") ] },
      { id: "u2", tur: "sohbet", kisi: "teresa", durumOzeti: "Teresa e il ragazzo mangiano una zuppa in cucina. Teresa è curiosa della sua città. Poi il ragazzo può fare una domanda a Teresa.",
        bilgi: ["Teresa è un'insegnante in pensione", "Vive sola e ha molti libri", "A Roccamora ci sono una piazza, una chiesa, molti gatti e una vecchia scuola chiusa", "Nico è un bravo ragazzo, sempre in ritardo", "Se si parla della scuola: 'È chiusa. È una lunga storia.' e niente altro"],
        hedefler: [
          { id: "sehrim", serbest: true, amac: "Şehrini anlat: orada neler var, neler yok?", soru: [r("E la tua città? Com'è? Cosa c'è?", "Ya senin şehrin? Nasıl bir yer? Neler var?")], basit: [r("C'è il mare? Ci sono molte persone?", "Deniz var mı? Çok insan var mı?")], ipucu: ["Roccamora è piccola: c'è una piazza, c'è una chiesa e ci sono molti gatti.", "Teresa'nın cümlesini al, içine kendi şehrindekileri koy.", "La mia città è … C'è …"], ornek: "La mia città è grande. C'è il mare e ci sono molte macchine.", gec: [r("È lontana, ma è bella!", "Uzak ama güzel!")] },
          { id: "teresasor", serbest: true, oyuncuSorar: true, amac: "Şimdi sıra sende: Teresa'ya merak ettiğin bir şeyi sor. Konu serbest: kendisi, Nico, kasaba…", basit: [r("Hai una domanda per me?", "Bana bir sorun var mı?")], ipucu: ["Chi sei?", "Bugün duyduğun soru kelimelerinden birini seç: chi, dove, come, perché.", "Teresa, perché …"], ornek: "Teresa, chi è Nico? È un amico?", gec: [r("Va bene. È tardi!", "Tamam. Geç oldu!")] }
        ],
        niyetler: [
          { hedef: "sehrim", eger: /\bmare\b/, cevap: c => [/\bnon c'e il mare\b/.test(c.t) ? r("Non c'è il mare? Come qui!", "Deniz yok mu? Buradaki gibi!", "gulen") : r("C'è il mare? Che bello! Qui non c'è.", "Deniz mi var? Ne güzel! Burada yok.", "gulen")] },
          { hedef: "sehrim", eger: /\b(c'e|ci sono)\b/, cevap: [r("Che bello! È una città interessante.", "Ne güzel! İlginç bir şehir.", "gulen")] },
          { hedef: "sehrim", aktif: true, eger: /\b(grande|bella|piccola|antica|interessante)\b/, cevap: c => [/\bpiccola\b/.test(c.t) ? r("È piccola? Come Roccamora!", "Küçük mü? Roccamora gibi!", "gulen") : r("È una bella città, allora!", "Güzel bir şehir demek!", "gulen")] },
          { hedef: "teresasor", eger: /\bscuola\b/, cevap: [r("La scuola? È chiusa. È una lunga storia.", "Okul mu? Kapalı. Uzun hikâye.", "endise")] },
          { hedef: "teresasor", eger: /\bnico\b/, cevap: [r("Nico è un bravo ragazzo. Ma è sempre in ritardo!", "Nico iyi bir çocuktur. Ama hep geç kalır!", "gulen")] },
          { hedef: "teresasor", eger: /\b(sola|solo|famiglia|figli|marito)\b/, cevap: [r("Sono sola, ma ho molti libri!", "Yalnızım ama çok kitabım var!", "gulen")] },
          { hedef: "teresasor", eger: /\b(lavoro|insegnante)\b/, cevap: [r("Sono un'insegnante in pensione.", "Emekli öğretmenim.")] },
          { hedef: "teresasor", eger: /\bcome stai\b/, cevap: [r("Sto bene, grazie! Sono solo stanca.", "İyiyim, teşekkürler! Sadece yorgunum.", "gulen")] },
          { hedef: "teresasor", eger: /\blibri?\b/, cevap: [r("I libri? Ci sono molti libri in questa casa!", "Kitaplar mı? Bu evde çok kitap var!", "gulen")] },
          { hedef: "teresasor", eger: /\bgatt[oi]\b/, cevap: [r("I gatti? Sono molti e sono belli!", "Kediler mi? Çoklar ve güzeller!", "gulen")] },
          { hedef: "teresasor", eger: /\b(roccamora|chiesa|piazza)\b/, cevap: [r("Roccamora è piccola, ma è bella.", "Roccamora küçük ama güzel.", "gulen")] }, tesekkur
        ] },
      { id: "u2b", tur: "muhabbet", kisi: "teresa", durumOzeti: "Teresa e il ragazzo sono ancora a tavola. Teresa è curiosa e gentile, fa domande semplici sulla sua vita.",
        bilgi: ["Teresa è un'insegnante in pensione, vive sola", "In casa ci sono molti libri", "La cucina è piccola ma calda", "Nico ha 27 anni", "La scuola è chiusa: è una lunga storia, e cambia discorso"], konular: "la tua casa, l'età, la camera, i libri, la famiglia, gli amici, la tua città, il tuo lavoro",
        hedefler: [
          { id: "evde", soru: [r("In questa casa ci sono molti libri. E a casa tua? Cosa c'è?", "Bu evde çok kitap var. Ya senin evinde? Ne var?")], amac: "Evinde neler var, anlat.", basit: [r("A casa tua c'è un gatto? Ci sono molti libri?", "Evinde kedi var mı? Çok kitap var mı?")],
            ipucu: ["In questa casa ci sono molti libri", "Teresa'nın cümlesini kendi evinle kur: “A casa mia…”", "A casa mia c'è …"], ornek: "A casa mia c'è un gatto e ci sono molti libri.", cevap: [r("Che bello!", "Ne güzel!", "gulen")], gec: [r("Va bene!", "Tamam!")] },
          { id: "yas", soru: [r("Nico ha ventisette anni. E tu? Quanti anni hai?", "Nico yirmi yedi yaşında. Ya sen? Kaç yaşındasın?")], amac: "Yaşını söyle. (Rakamla da yazabilirsin.)", basit: [r("Hai vent'anni? Trenta? Quaranta?", "Yirmi yaşında mısın? Otuz mu? Kırk mı?")],
            ipucu: ["Nico ha ventisette anni", "Nico barda kendi yaşını da söylemişti: “Ho…”", "Ho … anni"], ornek: "Ho trent'anni.", cevap: [r("Ah, sei giovane!", "Ha, gençsin!", "gulen")], gec: [r("Va bene!", "Tamam!")] },
          { id: "odan", soru: [r("La mia cucina è piccola, ma è calda. E la tua camera? Com'è?", "Mutfağım küçük ama sıcak. Ya senin odan? Nasıl?")], amac: "Odan nasıl, söyle.", basit: [r("La camera è bella? È calda?", "Oda güzel mi? Sıcak mı?")],
            ipucu: ["La mia cucina è piccola, ma è calda", "Aynı cümleyi oda için kur. İki özellik seç.", "La camera è …"], ornek: "La camera è piccola, ma è bella.", cevap: [r("Bene! Grazie!", "Güzel! Teşekkürler!", "gulen")], gec: [r("Va bene!", "Tamam!")] }
        ], kapanis: [r("Bene, {ad}. Il tuo italiano è bello!", "Güzel {ad}. İtalyancan güzel!", "gulen")] },
      { id: "u3", tur: "rapor", kisi: "teresa", acilis: [r("Ho un quaderno per gli ospiti. Ecco una pagina per te.", "Misafirler için bir defterim var. İşte sana bir sayfa.", "gulen"), r("Scrivi: chi sei, di dove sei, cosa hai con te.", "Yaz: kimsin, nerelisin, yanında neyin var.")],
        durumOzeti: "Teresa ha un quaderno per gli ospiti. Il ragazzo scrive 1–3 frasi: chi è, di dov'è, cosa ha con sé.", bilgi: [],
        hedefler: [{ id: "rapor", amac: "Misafir defterine 1–3 kısa cümle yaz: kimsin, nerelisin, yanında neyin var?", anlam: "Oyuncu kendisi hakkında en az bir İtalyanca cümle yazdı", ipucu: ["Scrivi: chi sei, di dove sei, cosa hai con te.", "Üç kısa cümle: “Mi chiamo…”, “Sono…”, “Ho…”. Hepsini bugün söyledin.", "Mi chiamo … Sono di …"], ornek: "Mi chiamo Kaan. Sono turco, di Ankara. Ho uno zaino e un libro." }],
        cevap: [r("Grazie, {ad}. È una bella pagina.", "Teşekkürler {ad}. Güzel bir sayfa.", "gulen"), r("È tardi. Buonanotte!", "Geç oldu. İyi geceler!", "gulen")] }
    ] },

    /* ───────────────────────── 6. GECE */
    { id: "gece", ad: "Gece", yer: "gece", adimlar: [
      { id: "g1", tur: "anlat", metin: ["Gece. Yağmur dindi ama uyku tutmuyor. Pencereden eski okulun karanlık duvarı görünüyor.", "Sonra camın arkasında küçük, titrek bir ışık beliriyor. Bir el feneri. Sağa gidiyor, sola gidiyor, duruyor.", "Koridorda bir tahta gıcırdıyor. Teresa da uyanık."] },
      { id: "g2", tur: "sohbet", yer: "geceTeresa", kisi: "teresa", durumOzeti: "Notte. Dalla finestra il ragazzo vede una luce nella vecchia scuola. Teresa non vuole parlarne e chiude il discorso con calma.",
        bilgi: ["La scuola è chiusa", "Teresa dice solo: non c'è nessuno, è tardi"],
        acilis: [r("{ad}? È tardi. Cosa c'è?", "{ad}? Geç oldu. Ne var?")],
        hedefler: [
          { id: "isik", sabit: true, amac: "Okulda gördüğünü Teresa'ya anlat.", basit: [r("Cosa c'è? Hai un problema?", "Ne var? Bir sorunun mu var?")], ipucu: ["E questa è la luce.", "“C'è…” ile başla. Yer için Teresa “nell'armadio” demişti; okul dişi: “nella…”", "Teresa, c'è una …"], ornek: "Teresa, c'è una luce nella scuola!", gec: [r("Una luce? No. La scuola è chiusa.", "Işık mı? Hayır. Okul kapalı.", "endise")] },
          { id: "kimvar", sabit: true, oyuncuSorar: true, amac: "Orada kim olduğunu sor.", basit: [r("Cosa? Una domanda?", "Ne? Bir soru mu?")], ipucu: ["Chi c'è in piazza?", "Sergio meydan için aynısını sormuştu.", "Ma chi …"], ornek: "Ma chi c'è nella scuola?", gec: [r("Nessuno. Non c'è nessuno.", "Hiç kimse. Kimse yok.", "endise")] },
          { id: "veda", sabit: true, amac: "İnanmadıysan üstele. Ya da iyi geceler dile. Sen bilirsin.", basit: [r("È tardi, {ad}.", "Geç oldu {ad}.")], ipucu: ["È tardi. Buonanotte!", "Teresa mutfakta vedalaşırken ne demişti? Üsteleyeceksen “Ma…” ile başla.", "Ma Teresa, …"], ornek: "Ma Teresa, la luce c'è! Non è la luna!", gec: [r("Buonanotte, {ad}. A domani.", "İyi geceler {ad}. Yarın görüşürüz.")] }
        ],
        niyetler: [
          { hedef: "kimvar", eger: /\bchi\b|\bdi chi\b|\bqualcuno\b|\buna persona\b|\bun uomo\b/, cevap: [r("Nessuno. Non c'è nessuno.", "Hiç kimse. Kimse yok.", "endise")] },
          { hedef: "isik", eger: /\b(luce|torcia|lampada|luci)\b/, cevap: [r("Una luce? Nella scuola?", "Işık mı? Okulda mı?", "endise"), r("No, no. La scuola è chiusa.", "Yok, yok. Okul kapalı.")] },
          { aktif: false, eger: c => c.aktif === "isik" && /\bscuola\b/.test(c.t), cevap: [r("La scuola? È chiusa. Cosa c'è?", "Okul mu? Kapalı. Ne var?")] },
          { hedef: "veda", aktif: true, eger: /\b(buonanotte|va bene|a domani|ok|scusa|capisco|grazie|si)\b(?!.*\bluce\b)/, cevap: [r("Buonanotte, {ad}. A domani.", "İyi geceler {ad}. Yarın görüşürüz.", "gulen")], bayrak: { gece_ustelendi: false } },
          { hedef: "veda", aktif: true, eger: /\b(ma|luce|c'e|perche|non|no|scuola|vero|sicur[ao]|luna)\b/, cevap: [r("Forse è la luna. È tardi. Buonanotte, {ad}.", "Belki aydır. Geç oldu. İyi geceler {ad}.", "endise")], bayrak: { gece_ustelendi: true } }
        ],
        notDefter: ["Gece eski okulda bir ışık vardı. Teresa: “Non c'è nessuno.”"] },
      { id: "g3", tur: "anlat", yer: "karanlik", metin: ["Teresa perdeyi yavaşça çekiyor ve odasına dönüyor.", "Perdeyi aralıyorsun. Işık sönmüş. Gökyüzü baştan başa bulut; ay falan yok.", "Yarın pazar. Otobüs yok. Belki de bu iyi bir şey."] }
    ] } ]
  };
}
