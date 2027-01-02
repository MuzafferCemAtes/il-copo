/* Ortak sözlük. Her karakter repliğindeki her kelime burada olmalı (test/deneme.js denetler). */
window.Oyun = window.Oyun || {};
{
  // tekil, çoğul, cins (m/f), Türkçe
  const isimler = `
albergo,alberghi,m,otel
albero,alberi,m,ağaç
amico,amici,m,arkadaş
amica,amiche,f,arkadaş (kadın)
anno,anni,m,yıl; yaş
armadio,armadi,m,dolap
asciugamano,asciugamani,m,havlu
autista,autisti,m,şoför
autobus,autobus,m,otobüs
accento,accenti,m,aksan
acqua,acque,f,su
bagno,bagni,m,banyo
bar,bar,m,"bar (İtalya'da: kahve içilen yer)"
barista,baristi,m,barmen
bicchiere,bicchieri,m,bardak
borsa,borse,f,çanta
caffè,caffè,m,kahve
camera,camere,f,oda
cane,cani,m,köpek
capo,capi,m,patron; şef
casa,case,f,ev
chiave,chiavi,f,anahtar
chiesa,chiese,f,kilise
città,città,f,şehir
coperta,coperte,f,battaniye
corridoio,corridoi,m,koridor
cosa,cose,f,şey; ne
cucina,cucine,f,mutfak
cuscino,cuscini,m,yastık
domanda,domande,f,soru
domenica,domeniche,f,pazar günü
fermata,fermate,f,durak
finestra,finestre,f,pencere
fortuna,fortune,f,şans
fratello,fratelli,m,erkek kardeş
gatto,gatti,m,kedi
insegnante,insegnanti,mf,öğretmen
lampada,lampade,f,lamba
lavoro,lavori,m,iş
vacanza,vacanze,f,tatil
lago,laghi,m,göl
letto,letti,m,yatak
libro,libri,m,kitap
linea,linee,f,hat
luce,luci,f,ışık
luna,lune,f,ay (gökteki)
macchina,macchine,f,araba
mare,mari,m,deniz
meccanico,meccanici,m,tamirci
momento,momenti,m,an
montagna,montagne,f,dağ
moschea,moschee,f,cami
motore,motori,m,motor
museo,musei,m,müze
negozio,negozi,m,dükkân
nome,nomi,m,isim; ad
nonno,nonni,m,dede
ombrello,ombrelli,m,şemsiye
orario,orari,m,saat çizelgesi
ospite,ospiti,mf,misafir
paese,paesi,m,kasaba; ülke
pagina,pagine,f,sayfa
panino,panini,m,sandviç
parco,parchi,m,park
passaporto,passaporti,m,pasaport
persona,persone,f,kişi
piatto,piatti,m,tabak
piazza,piazze,f,meydan
pioggia,piogge,f,yağmur
ponte,ponti,m,köprü
porta,porte,f,kapı
problema,problemi,m,sorun
quaderno,quaderni,m,defter
ragazzo,ragazzi,m,genç; delikanlı
ristorante,ristoranti,m,restoran
sapone,saponi,m,sabun
scala,scale,f,merdiven
scuola,scuole,f,okul
sedia,sedie,f,sandalye
signora,signore,f,hanım
sorella,sorelle,f,kız kardeş
specchio,specchi,m,ayna
storia,storie,f,hikâye
strada,strade,f,yol; sokak
tavolo,tavoli,m,masa
telefono,telefoni,m,telefon
testa,teste,f,baş; kafa
torcia,torce,f,el feneri
uomo,uomini,m,adam
valigia,valigie,f,bavul
zaino,zaini,m,sırt çantası
zuppa,zuppe,f,çorba
famiglia,famiglie,f,aile
giardino,giardini,m,bahçe
stanza,stanze,f,oda
computer,computer,m,bilgisayar
soldo,soldi,m,"para (genelde çoğul: soldi)"
vestito,vestiti,m,giysi
giacca,giacche,f,ceket
biglietto,biglietti,m,bilet
occhiale,occhiali,m,"gözlük (hep çoğul: gli occhiali)"
fame,fami,f,açlık
sete,seti,f,susuzluk
freddo,freddi,m,soğuk; üşüme
sonno,sonni,m,uyku
`;
  const diger = `
a=-e, -de, -da
accesa=açık (ışık)
adesso=şimdi
al=-de, -da (a + il)
alimentari=bakkal
alla=-de, -da (a + la)
allora=o hâlde; peki
altra=başka (dişi)
altro=başka (eril)
anche=de, da; ayrıca
ancora=yine; hâlâ
anch'=de, da (anch'io = ben de)
ah=ha
so=biliyorum (lo so = biliyorum)
vuoi=istiyorsun
me=ben (come me = benim gibi)
ottant'=seksen
vent'=yirmi
trent'=otuz
d'=-in, -ın (di)
così=böyle
lontana=uzak (dişi)
anzi=daha doğrusu
aperto=açık (eril)
aperta=açık (dişi)
arrivo=geliyorum
bagnato=ıslak
basta=yeter
bau=hav
bella=güzel (dişi)
belle=güzel (dişi, çoğul)
bell'=güzel
bel=güzel
bello=güzel (eril)
belli=güzel (çoğul)
bene=iyi
benvenuto=hoş geldin
boh=bilmem ki
bravo=aferin; iyi
brutto=kötü; çirkin
buona=iyi (dişi)
buono=iyi (eril)
buonanotte=iyi geceler
buonasera=iyi akşamlar
buongiorno=günaydın; iyi günler
c'=orada (c'è = var)
calda=sıcak (dişi)
caldo=sıcak (eril)
centrale=merkez
che=ne; hangi
chi=kim
chiamo=arıyorum; mi chiamo = adım
chiama=si chiama = adı
chiami=ti chiami = adın
chiuso=kapalı (eril)
chiusa=kapalı (dişi)
ci=ci sono = var (çoğul)
ciao=selam; hoşça kal
com'=nasıl (com'è = nasıl biri/bir yer)
come=nasıl; gibi
con=ile
da=-den, -dan
dai=hadi
davvero=gerçekten mi
del=-in, -ın (di + il)
della=-in, -ın (di + la)
destra=sağ
di=-in, -ın; -li
domani=yarın
dormo=uyuyorum
dove=nerede
dov'=nerede (dov'è = nerede?)
dei=di + i
due=iki
e=ve
ecco=işte
eccoli=işte buradalar
eh=ha; değil mi
ehi=hey
entra=içeri gir (sen)
entri=buyurun, girin (siz)
esatto=aynen; doğru
fermo=duran
figurati=ne gezer; rica ederim
forse=belki
fuori=dışarıda
gentile=nazik
gialla=sarı (dişi)
gli=çoğul artikel (eril)
grande=büyük
grazie=teşekkürler
guarda=bak
ha=var (onun); sizin var (Lei)
hai=var (senin)
ho=var (benim)
i=çoğul artikel (eril)
il=artikel (eril, tekil)
in=-de, -da; içinde
interessante=ilginç
io=ben
italiano=İtalyan; İtalyanca
italiani=İtalyan (çoğul)
italia=İtalya
italiana=İtalyan (dişi)
l'=artikel (sesli harften önce)
la=artikel (dişi, tekil)
le=artikel (dişi, çoğul)
lei=siz (resmî); o (kadın)
libera=boş (dişi)
libero=boş; serbest (eril)
lì=orada
lo=artikel (eril; z, s+sessiz önünde)
lontano=uzak
lunga=uzun (dişi)
ma=ama
meno=daha az
mi=mi chiamo = adım
mia=benim (dişi)
mio=benim (eril)
molti=çok (çoğul)
molte=çok (dişi, çoğul)
molto=çok
nella=-in içinde (in + la)
nell'=-in içinde (in + l')
nel=-in içinde (in + il)
nessuno=hiç kimse
niente=hiçbir şey; ... yok
no=hayır
non=değil; -me, -ma
o=ya da
oggi=bugün
oh=ah
ore=saat (che ore sono = saat kaç)
ottanta=seksen
parole=sözler
pensione=in pensione = emekli
per=için
perché=neden; çünkü
perfetto=mükemmel
piacere=memnun oldum
piano=yavaş; sakin
piccola=küçük (dişi)
piccolo=küçük (eril)
piove=yağmur yağıyor
poi=sonra
prego=buyurun
pronta=hazır (dişi)
pronto=alo; hazır
qual=qual è = nedir, hangisi
quasi=neredeyse
quell'=şu; o
questa=bu (dişi)
questo=bu (eril)
qui=burada
ritardo=in ritardo = gecikmiş
rossa=kırmızı (dişi)
rosso=kırmızı (eril)
rotta=bozuk; kırık (dişi)
rotto=bozuk; kırık (eril)
scrivi=yaz (sen)
scusa=pardon (sen)
scusi=pardon (siz)
sei=sen ...sin; altı
sempre=hep
sentito=hai sentito = duydun mu
sento=duyuyorum
si=si chiama = adı
sì=evet
sola=yalnız (dişi)
solo=yalnız; sadece
sono=ben ...im; onlar
stai=come stai = nasılsın
sta=come sta = nasılsınız
stanca=yorgun (dişi)
stanco=yorgun (eril)
stasera=bu akşam
sto=sto bene = iyiyim
sul=-in üstünde (su + il)
sulla=-in üstünde (su + la)
tardi=geç
te=sen (per te = senin için)
teresa=Teresa
ti=ti chiami = adın
tre=üç
trovo=buluyorum
tu=sen
tua=senin (dişi)
tuo=senin (eril)
turchia=Türkiye
turco=Türk (erkek)
tutto=her şey; tamamen
siamo=biz ...iz
un=bir (eril)
un'=bir (dişi, sesli harften önce)
una=bir (dişi)
uno=bir (eril; z, s+sessiz önünde)
va=va bene = tamam
vecchi=eski; yaşlı (çoğul)
vecchia=eski; yaşlı (dişi)
vecchie=eski; yaşlı (dişi, çoğul)
vecchio=eski; yaşlı (eril)
ventisette=yirmi yedi
venti=yirmi
trenta=otuz
quaranta=kırk
purtroppo=ne yazık ki
giovane=genç
ventiquattro=yirmi dört
verde=yeşil
vero=doğru; vero? = değil mi
vicino=yakın
vengo=geliyorum
vediamo=bakalım
è=...dir; -dır
nessun=hiçbir
capisco=anlıyorum
ripeto=tekrar ediyorum
dice=si dice = denir
significa=anlamına gelir
capito=hai capito = anladın mı
turca=Türk (dişi)
quando=ne zaman
quanti=kaç tane
cioè=yani
bella=güzel (dişi)
gente=insanlar
centro=merkez
antica=tarihî (dişi)
mille=bin
favore=per favore = lütfen
certo=tabii
parlo=konuşuyorum
poco=az
po'=un po' = biraz
sotto=altında
dietro=arkasında
davanti=önünde
sinistra=sol
anni=yaş; yıl
`;
  const S = {}, isim = {}, sade = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i").replace(/[’‘`´]/g, "'");
  for (const l of diger.trim().split("\n")) { const i = l.indexOf("="); S[l.slice(0, i)] = { tr: l.slice(i + 1) }; }
  for (const l of isimler.trim().split("\n")) {
    const [t, c, g, ...r] = l.split(","), tr = r.join(",").replace(/"/g, "");
    const n = { t, c, g, tr };
    S[t] = { tr, isim: n }; if (c !== t && !S[c]) S[c] = { tr: tr + " (çoğul)", isim: n };
    isim[sade(t)] = { ...n, cogul: false, degismez: t === c }; if (c !== t) isim[sade(c)] = { ...n, cogul: true };
  }
  // "sono", "le" gibi işlev kelimeleri isim biçimleriyle çakışmasın
  const sadeS = {}; for (const k in S) sadeS[sade(k)] ??= k;

  const sesli = w => /^[aeiouh]/.test(sade(w)), zor = w => /^(s[^aeiou]|z|gn|ps|x|y)/.test(sade(w));
  const belirsiz = (n) => n.g === "f" ? (sesli(n.t) ? "un'" : "una") : zor(n.t) ? "uno" : "un";
  const belirli = (n, cogul) => cogul ? (n.g === "f" ? "le" : sesli(n.c) || zor(n.c) ? "gli" : "i")
    : sesli(n.t) ? "l'" : n.g === "f" ? "la" : zor(n.t) ? "lo" : "il";

  // Türkçe kaçış: oyuncunun yazabileceği Türkçe kelimeler
  const turkce = {
    otobüs: "autobus", otel: "albergo", havlu: "asciugamano", yastık: "cuscino", battaniye: "coperta", anahtar: "chiave", kitap: "libro",
    bavul: "valigia", valiz: "valigia", çanta: "borsa", "sırt çantası": "zaino", pencere: "finestra", kapı: "porta", oda: "camera", yatak: "letto",
    masa: "tavolo", sandalye: "sedia", ayna: "specchio", dolap: "armadio", lamba: "lampada", ışık: "luce", okul: "scuola", ev: "casa",
    su: "acqua", sabun: "sapone", deniz: "mare", cami: "moschea", köprü: "ponte", müze: "museo", şehir: "città", sorun: "problema",
    fener: "torcia", "el feneri": "torcia", gözlük: "occhiale", bardak: "bicchiere", telefon: "telefono", pasaport: "passaporto", şoför: "autista",
    tamirci: "meccanico", araba: "macchina", dağ: "montagna", park: "parco", kedi: "gatto", köpek: "cane", yağmur: "pioggia", kahve: "caffè", defter: "quaderno"
  };
  const sifat = { yorgun: "stanco", ıslak: "bagnato", yalnız: "solo", bozuk: "rotto", kırık: "rotto", büyük: "grande", küçük: "piccolo", güzel: "bello", eski: "vecchio" };

  Oyun.sozluk = { S, sadeS, isim, sade, belirsiz, belirli, turkce, sifat,
    bak(w) { const a = w.toLowerCase().replace(/[’‘]/g, "'"); return S[a] ? [a, S[a]] : sadeS[sade(a)] ? [sadeS[sade(a)], S[sadeS[sade(a)]]] : null; },
    artikelli(n, cogul) { const a = belirli(n, cogul); return a + (a.endsWith("'") ? "" : " ") + (cogul ? n.c : n.t); }
  };
}
