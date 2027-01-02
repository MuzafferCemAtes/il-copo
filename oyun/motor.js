/* Motor: ekranlar, kayıt, defter, ses.
   Adım türleri (bolumler/bolumXX.js):
     anlat   Türkçe anlatım            replik  karakter konuşur, tek tek açılır
     sohbet  oyuncu yazar              rapor   uzun serbest yazma, saklanır
     muhabbet serbest sohbet: soruları Claude üretir, oyuncu istediği kadar sürdürür; Claude yoksa hedefler sırayla sorulur
     dinle   önce ses, sonra yazı      belge   okunacak şey
     yer     haritadan seçim           incele  sahnedeki nesnelere dokunma
     fark    tek soru + isteğe bağlı kart
   Oyuncuya NE diyeceği söylenir (amac), NASIL diyeceği söylenmez. Çeviri bölüm bitene kadar gösterilmez; anlam jestten (bolum.jest) çıkar.
   sohbet.hedefler: id, amac, soru (karakterin sorusu), basit (non capisco cevabı), ipucu [diyalogdaki örnek, dürtme, başlangıç], ornek, gec (takılınca),
     gercek:"ad"|"sehir", oyuncuSorar, serbest (önce Claude), sabit (hazır replik hep kullanılır).
   sohbet.niyetler: eger (regex ya da işlev), hedef, aktif (yalnız sırası gelince), cevap, gercek(), bayrak. */
{
  const { konusma: KON, sozluk: SOZ, kisiler: KISI, bolumler: BOL } = Oyun;
  const $ = s => document.querySelector(s), ANAHTAR = "il-colpo-kayit", SURUM = 1;
  const el = (ad, o = {}, ...c) => { const e = document.createElement(ad); for (const k in o) k === "class" ? e.className = o[k] : k.startsWith("on") ? e.addEventListener(k.slice(2), o[k]) : k in e && k !== "list" ? e[k] = o[k] : e.setAttribute(k, o[k]); e.append(...c.flat().filter(x => x != null && x !== false)); return e; };
  const dugme = (yazi, is, cls = "") => el("button", { type: "button", class: cls, onclick: is }, yazi);

  const yeni = () => ({ surum: SURUM, ad: "", gercek: {}, bolum: 1, adim: "o1", d: bosD(), bayrak: {}, guven: {}, yalan: [], plan: [], kelime: {}, konu: {}, hatalar: {}, pekisti: {}, raporlar: {}, notlar: [], cumle: [], gecmis: [], olcum: {}, ek: {}, ayar: { oku: false, yavas: false }, biten: [], basladi: false, zaman: 0, taslak: "" });
  function bosD() { return { tamam: [], satirlar: [], ben: null, hata: 0, ipucu: 0, i: 0, gezilen: [], bitti: false, acik: false, dinle: 0, kontrol: null, bekleyen: null, say: 0, canli: null }; }
  let S = Oyun.S = yeni(), ekran = "kapak", mesgul = null, uyari = "", yerDonus = null;
  const birlestir = k => { const y = yeni(); return { ...y, ...k, d: { ...y.d, ...k.d }, ayar: { ...y.ayar, ...k.ayar } }; };

  /* ── kayıt: tarayıcı + db ── */
  let dbRef = null, dbYaziyor = false, dbBekle = false, dbKayit = null;
  const yerelOku = () => { try { const k = JSON.parse(localStorage.getItem(ANAHTAR)); return k?.surum ? k : null; } catch { return null; } };
  const yerelYaz = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify(S)); } catch {} };
  let sonAn = Date.now();
  function kaydet() {
    const an = Date.now(), o = S.olcum[S.bolum] ??= { claude: 0, mesaj: 0, sure: 0 };
    o.sure += Math.min(an - sonAn, 180000); sonAn = an; S.zaman = an; yerelYaz(); dbYaz();
  }
  async function dbYaz() {
    if (!dbRef || !S.basladi || dbKayit) return; if (dbYaziyor) { dbBekle = true; return; }
    dbYaziyor = true; try { await dbRef.set({ surum: SURUM, zaman: S.zaman, veri: JSON.stringify(S) }); } catch {}
    dbYaziyor = false; if (dbBekle) { dbBekle = false; dbYaz(); }
  }
  async function dbBagla() {
    if (!window.claude?.use) return;
    try {
      const [db, user] = await Promise.all([window.claude.use("db"), window.claude.use("user")]); const id = db && user && await user.id(); if (!id) return;
      const ref = db.doc(`data/users/${id}/kayit`), snap = await ref.get(); let k = null;
      if (snap.exists) try { k = JSON.parse(snap.data().veri); } catch {}
      if (!snap.exists && snap.metadata?.fromCache) return;
      dbRef = ref;
      if (k?.surum && (k.zaman > S.zaman || !S.basladi)) { if (ekran === "kapak") { S = Oyun.S = birlestir(k); yerelYaz(); ciz(); } else { dbKayit = k; ciz(); } } else dbYaz();
    } catch {}
  }

  /* ── ses ── */
  const ses = { tts: null, it: null, kapali: false, calisiyor: false };
  const sesVar = () => !ses.kapali && !!(ses.tts || ses.it);
  function sesHazirla() {
    window.claude?.use?.("tts").then(t => { ses.tts = t; if (t) t.onState?.(({ state }) => { ses.calisiyor = state !== "idle"; }); ciz(true); }).catch(() => {});
    if (window.speechSynthesis) { const b = () => { const v = speechSynthesis.getVoices().find(v => /^it/i.test(v.lang)); if (v && !ses.it) { ses.it = v; ciz(true); } }; b(); speechSynthesis.addEventListener?.("voiceschanged", b); }
  }
  async function konus(satirlar, yavas) {
    const L = satirlar.map(s => ({ text: s.it, voice: KISI[s.kim]?.ses || "buttery", language: "it" }));
    if (ses.tts) try { await ses.tts.speak(L, { language: "it", rate: yavas || S.ayar.yavas ? .7 : .95 }); return true; } catch (e) { if (e?.code === "not_granted") { ses.kapali = true; ciz(true); return false; } if (e?.code === "stopped") return true; if (!ses.it) { bildir("Ses şu an çalınamadı. Biraz sonra tekrar deneyebilirsin."); return false; } }
    if (ses.it) return new Promise(res => { speechSynthesis.cancel(); L.forEach((s, i) => { const u = new SpeechSynthesisUtterance(s.text); u.voice = ses.it; u.lang = "it-IT"; u.rate = yavas || S.ayar.yavas ? .6 : .92; if (i === L.length - 1) u.onend = () => res(true); u.onerror = () => res(false); speechSynthesis.speak(u); }); });
    return false;
  }

  /* ── mikrofon ── */
  let mik = null, mikAcik = false, mikTaban = "";
  window.claude?.use?.("dictation").then(d => {
    mik = d; if (!d) return; const kutu = () => $("#yazi");
    d.onPartial(({ text }) => { if (kutu()) kutu().value = (mikTaban + " " + text).trim(); });
    d.onFinal(({ text }) => { mikTaban = (mikTaban + " " + text).trim(); if (kutu()) { kutu().value = mikTaban; taslak(); } });
    d.onState(({ state }) => { mikAcik = state === "listening"; $("#mik")?.classList.toggle("dinliyor", mikAcik); }); ciz(true);
  }).catch(() => {});
  const mikBas = () => { if (mikAcik) return void mik.stop().catch(() => {}); mikTaban = $("#yazi")?.value || ""; mik.start().catch(e => { if (e?.code === "not_granted") { mik = null; ciz(true); } }); };

  /* ── yardımcılar ── */
  const B = () => BOL[S.bolum];
  const adimlar = () => B().sahneler.flatMap(s => s.adimlar.map(a => ({ s, a })));
  const simdi = () => { const L = adimlar(); return L.find(x => x.a.id === S.adim) || L[0]; };
  const isle = t => t.replace(/\{ad\}/g, S.ad || "amico").replace(/^amico/, "Amico");
  const dol = r => ({ ...r, it: isle(r.it), tr: r.tr.replace(/\{ad\}/g, S.ad || "arkadaşım"), jest: r.jest ?? B().jest?.[r.it] });
  const MEN = 3, MAKS = 20;                                  // muhabbet: kaç cevaptan sonra "Hikâyeye devam" çıkar, en çok kaç sürer
  const aktifHedef = a => a.tur !== "muhabbet" ? (a.hedefler || []).find(h => !S.d.tamam.includes(h.id))
    : S.d.canli ? { id: "m", serbest: true, basit: S.d.satirlar.slice(-1), ...S.d.canli } : a.hedefler[S.d.say] && { ...a.hedefler[S.d.say], id: "m", serbest: true };
  const cevapEkle = (kim, satirlar) => satirlar.map(dol).map(s => { const x = { kim, ...s }; gordum(x.it); kayda(kim, x); return x; });
  function kayda(kim, x) { S.gecmis.push({ kim, it: x.it, tr: x.tr, jest: x.jest, sh: simdi().s.id, b: S.bolum }); if (S.gecmis.length > 500) S.gecmis.shift(); }
  const kelimeler = t => t.match(/\p{L}+'|\p{L}+/gu) || [];
  const isaretle = (t, k) => { for (const w of kelimeler(t)) { const b = SOZ.bak(w); if (!b || b[1].tr === b[0]) continue; const x = S.kelime[b[0]] ??= { b: S.bolum }; x[k] = (x[k] || 0) + 1; } for (const id in B().konular) { const c = S.konu[id] ??= {}; if (B().konular[id].bul.test(k === "k" ? KON.sade(t).replace(/[.!]/g, "") : KON.sade(t))) { c[k] = (c[k] || 0) + 1; if (k === "k" && !(c.ornek?.length > t.length)) c.ornek = t.slice(0, 90); } } };
  const gordum = t => isaretle(t, "g");
  const not = t => { if (!S.notlar.some(n => n.t === t)) S.notlar.push({ t, b: S.bolum }); };
  let bildirT; function bildir(t) { const k = $("#kelime"); k.replaceChildren(el("div", {}, t)); k.hidden = false; clearTimeout(bildirT); bildirT = setTimeout(() => k.hidden = true, 4000); }

  /* ── adım geçişi ── */
  function git(id) { S.adim = id; S.d = bosD(); S.taslak = ""; uyari = ""; mesgul?.abort(); mesgul = null; basla(); kaydet(); ciz(); }
  function ileri() {
    const { a } = simdi(); if (a.notDefter) a.notDefter.forEach(not);
    if (a.yan) { const d = yerDonus || S.d.donus; yerDonus = null; S.adim = d.adim; S.d = d.d; S.d.sonuc = a.tekrarMetin; S.d.gezilen.push(a.id); S.taslak = ""; kaydet(); return ciz(); }
    const L = adimlar(); let i = L.findIndex(x => x.a.id === a.id) + 1; while (L[i]?.a.yan) i++;
    if (L[i]) return git(L[i].a.id);
    if (!S.biten.includes(S.bolum)) S.biten.push(S.bolum); ekran = "son"; kaydet(); ciz();
  }
  function basla() {                                         // adıma ilk giriş
    const { a } = simdi(), d = S.d; if (d.girdi) return; d.girdi = true;
    if (a.tur === "replik") {
      d.liste = a.satirlar.slice();
      if (a.pekistirYeri) for (const t in B().pekistir) if ((S.hatalar[t] || 0) >= 3 && !S.pekisti[t]) { S.pekisti[t] = S.bolum; d.liste.push(...B().pekistir[t]); }
      d.liste = d.liste.map(dol); d.satirlar = cevapEkle(a.kisi, d.liste.slice(0, 1)); d.i = 1;
    }
    if (["sohbet", "rapor", "muhabbet"].includes(a.tur)) d.satirlar = cevapEkle(a.kisi, [...(a.acilis || []), ...(aktifHedef(a)?.soru || [])]);
    if (a.tur === "belge") [{ it: a.baslik, tr: "" }, ...a.satirlar].forEach(s => { gordum(s.it); kayda("bak", s); });
    if (S.ayar.oku && d.satirlar.length && a.tur !== "dinle") konus(d.satirlar);
  }

  /* ── oyuncunun mesajı ── */
  function hedefBitti(a, idler) { for (const h of idler) if (!S.d.tamam.includes(h)) { S.d.tamam.push(h); S.d.hata = 0; S.d.ipucu = 0; } }
  function uygula(a, metin, c) {
    const d = S.d, muh = a.tur === "muhabbet"; if (!muh) hedefBitti(a, c.hedefler); else if (c.hedefler.length) { d.say++; d.hata = d.ipucu = 0; d.canli = c.canli || null; } else if (c.canli) d.canli = c.canli;
    for (const w in c.ek || {}) if (!SOZ.bak(w)) S.ek[w] ??= { tr: c.ek[w], b: S.bolum }; d.kontrol = d.bekleyen = null;
    if (c.gercek?.ad) { if (!S.ad) S.ad = c.gercek.ad; } if (c.gercek?.sehir) S.gercek.sehir = c.gercek.sehir; if (c.gercek?.canta) S.gercek.canta = c.gercek.canta;
    if (c.guven) S.guven[a.kisi] = Math.max(-5, Math.min(10, (S.guven[a.kisi] || 0) + c.guven));
    if (c.bayrak) Object.assign(S.bayrak, c.bayrak);
    d.ben = { s: metin, temiz: c.temiz, duz: c.duz }; isaretle(c.temiz, "k"); if (metin) kayda("ben", { it: c.temiz });
    if (c.hedefler.length) S.cumle.push({ b: S.bolum, s: metin, t: c.temiz }); if (S.cumle.length > 400) S.cumle.shift();
    let cevap = c.cevap.slice(); const h = aktifHedef(a);
    if (a.tur === "rapor") { S.raporlar[S.bolum] = { s: metin, temiz: c.temiz, zaman: Date.now() }; cevap = a.cevap; d.bitti = true; }
    else if (muh && (d.canli ? d.say < MAKS : h)) { if (!d.canli && c.hedefler.length) cevap.push(...h.soru); }
    else if (!h || muh) { d.bitti = true; cevap.push(...(a.kapanis || [])); }
    else if (h.soru && (c.hedefler.length || !cevap.some(x => /\?/.test(x.it)))) cevap.push(...h.soru);
    d.satirlar = cevapEkle(a.kisi, cevap); S.taslak = ""; uyari = ""; kaydet(); ciz();
    if (S.ayar.oku) konus(d.satirlar);
  }
  /* Yanlışta hikâye durur, doğrusu söylenmez: nereye bakacağı gösterilir. Her denemede ipucu biraz açılır. */
  const TUR = { artikel: "İsmin önündeki küçük kelime uymuyor.", ci: "Bir şey mi var, birden fazla şey mi? Ona göre değişir.", avere: "Fiil uymuyor: “sono” mu, “ho” mu?", essere: "Fazla ya da eksik küçük bir kelime var.", fiil: "Fiil kişiye uymuyor.", uyum: "Son harfe bak: kimden ya da neden söz ediyorsun?",
    edat: "Aradaki küçük kelimeye bak.", olumsuz: "Fiilden önce hangi küçük kelime geliyordu?", lei: "Teresa seninle nasıl konuşuyorsa sen de öyle konuş.", cogul: "Birden fazla olunca son harf değişir.", yazim: "Harflere bir daha bak.", kelime: "İtalyancasını şimdi duydun. Cümleni onunla bir daha kur.", diger: "Bu parçaya bir daha bak." };
  function ipucuYap(x, n) {
    const ara = KON.sade(x.dogru), g = S.gecmis.find(g => g.kim !== "ben" && (" " + KON.sade(g.it)).includes(" " + ara)), ilk = x.ipucu || TUR[x.tur] || TUR.diger;
    return x.tur === "kelime" && x.turkce ? TUR.kelime : n < 2 ? ilk : n < 3 ? (g ? `Diyalogda şöyle geçmişti: “${g.it}”` : ilk) : x.neden || ilk;
  }
  function tut(a, metin, c, satirlar) {
    const d = S.d, h = aktifHedef(a); d.hata++; d.ben = null; for (const x of c.duz) S.hatalar[x.tur] = (S.hatalar[x.tur] || 0) + 1;
    d.bekleyen = c.hedefler.length ? { metin, c } : null; d.kontrol = c.duz.map(x => ({ y: x.yanlis, i: ipucuYap(x, d.hata) })); if (!c.hedefler.length) d.ipucu = Math.min(3, d.ipucu + 1);
    const tk = c.duz.filter(x => x.turkce); if (tk.length) satirlar = [...tk.map(x => ({ it: x.turkce[0].toUpperCase() + x.turkce.slice(1) + "?", tr: x.neden, jest: "Ne demek istediğini anlıyor." })), ...(h.soru || [])];
    if (satirlar) d.satirlar = cevapEkle(a.kisi, satirlar); S.taslak = metin; uyari = ""; kaydet(); ciz(); const k = $("#yazi"); k?.focus({ preventScroll: true });
  }
  const DURUM = { yok: "Bu sayfada Claude'a ulaşılamıyor. Oyun hazır cevaplarla sürüyor; düzeltmeler azalır, kaydın duruyor.", rate_limited: "Claude kullanım sınırın doldu. Oyun hazır cevaplarla sürüyor, kaydın duruyor.", not_granted: "Claude izni verilmedi. Oyun hazır cevaplarla sürüyor; düzeltmeler azalır, kaydın duruyor.", session_expired: "Claude oturumun kapanmış. Oyun hazır cevaplarla sürüyor, kaydın duruyor." };
  let durumGosterildi = "";
  async function gonder(hazir) {
    const a = simdi().a, kutu = $("#yazi"), metin = (kutu?.value || "").trim(); if (mesgul) return; if (mikAcik) mik.stop().catch(() => {});
    if (!metin) { bildir("Önce bir şey yaz. Tek kelime bile olur."); kutu?.focus(); return; }
    S.taslak = metin; S.olcum[S.bolum] ??= { claude: 0, mesaj: 0, sure: 0 }; const o = S.olcum[S.bolum]; o.mesaj++;
    const h = aktifHedef(a), rapor = a.tur === "rapor";
    if (!rapor) {
      const g = KON.genel(metin);
      if (g && g.tur === "anlamadi" && a.tur === "muhabbet" && !KON.kapaliMi()) S.d.ipucu = Math.min(3, S.d.ipucu + 1); else if (g) {
        const y = { hedefler: [], temiz: metin, duz: [], cevap: [] };
        if (g.tur === "anlamadi") { y.cevap = h.basit; S.d.ipucu = Math.min(3, S.d.ipucu + 1); } else if (g.tur === "sozluk") y.cevap = [{ it: g.it, tr: `“${g.tr}” böyle denir.` }];
        else if (g.tur === "anlam") { kelimeAc(g.it); return; }
        else { y.guven = -1; y.cevap = [{ it: a.lei ? "Prego? Piano con le parole!" : "Ehi! Piano con le parole!", tr: a.lei ? "Efendim? Sözlerinize dikkat!" : "Hey! Sözlerine dikkat!", yuz: "endise" }]; }
        return uygula(a, metin, y);
      }
    }
    const y = rapor ? { ...KON.duzelt(metin), bulundu: true, hedefler: ["rapor"], cevap: [], emin: false, gercek: {} } : a.tur === "muhabbet" ? (x => ({ ...x, bulundu: (x.temiz.match(/\p{L}+/gu) || []).some(w => SOZ.bak(w)), hedefler: ["m"], cevap: h.cevap || [{ it: "Ah, bene!", tr: "Ha, güzel!" }], emin: false, gercek: {} }))(KON.duzelt(metin)) : KON.yerel(a, S.d, metin);
    const anlamadi = rapor ? null : [{ it: a.lei ? "Scusi, non capisco." : "Scusa, non capisco.", tr: a.lei ? "Affedersiniz, anlamadım." : "Pardon, anlamadım.", yuz: "endise", jest: "Kaşlarını çatıp başını yana eğiyor." }, ...h.basit];
    const yerelle = () => {
      if (y.duz.length) return tut(a, metin, y, y.bulundu || rapor ? null : anlamadi);
      if (y.bulundu) { const n = a.niyetler?.find(n => n.bayrak && y.hedefler.includes(n.hedef) && (n.eger.test?.(KON.duz(y.temiz)))); return uygula(a, metin, { ...y, bayrak: n?.bayrak }); }
      tut(a, metin, y, anlamadi);
    };
    const sayi = o.claude, claudeGerek = !hazir && sayi < 120 && (rapor || !y.bulundu || !y.duz.length && !(y.emin && y.hedefler.length && y.hedefler.every(id => { const x = a.hedefler.find(x => x.id === id); return x?.sabit || x?.oyuncuSorar && !x.serbest; })));
    if (!claudeGerek) return yerelle();
    const ctl = mesgul = new AbortController(); uyari = ""; ciz(true);
    try {
      const zor = Object.keys(S.hatalar).filter(t => S.hatalar[t] >= 3), son = S.gecmis.filter(g => g.kim !== "bak").slice(-6).map(g => ({ kim: g.kim === "ben" ? "oyuncu" : KISI[g.kim].ad, soz: g.it }));
      const c = await KON.claudeSor({ adim: a, durum: S.d, metin, son, bolum: B(), sinyal: ctl.signal, hatalar: zor });
      if (mesgul !== ctl) return; mesgul = null; o.claude++;
      const hedefler = rapor ? ["rapor"] : [...new Set([...c.hedefler, ...(c.anlasildi && y.bulundu ? y.hedefler : [])])]
        .filter(id => a.hedefler.find(x => x.id === id)?.gercek !== "ad" || c.gercek.ad || y.gercek.ad || S.ad);   // adı duymadan geçme
      const sabit = a.hedefler.filter(x => hedefler.includes(x.id) && (x.sabit || x.oyuncuSorar && !x.serbest));
      let cevap = [{ it: c.replik, tr: c.ceviri, jest: c.jest, yuz: "gulen" }];
      if (sabit.length) cevap = y.bulundu && sabit.every(x => y.hedefler.includes(x.id)) ? y.cevap : sabit.flatMap(x => x.gec);
      const n = a.niyetler?.find(n => n.bayrak && hedefler.includes(n.hedef) && n.eger.test?.(KON.duz(c.temiz)));
      const g = { ...y.gercek, ...c.gercek }; if (!a.hedefler.some(x => x.gercek === "ad")) delete g.ad;
      const sonuc = { ...c, hedefler, cevap, gercek: g, bayrak: n?.bayrak };
      if (c.duz.length) tut(a, metin, sonuc, hedefler.length ? null : cevap); else if (!hedefler.length && !c.anlasildi) tut(a, metin, sonuc, cevap); else uygula(a, metin, sonuc);
    } catch (e) {
      if (mesgul !== ctl) return; mesgul = null; const k = e?.code;
      if (k === "cancelled") return ciz();
      if (DURUM[k] || KON.kapaliMi()) { if (durumGosterildi !== k) { durumGosterildi = k; bildir(DURUM[k] || "Claude şu an kullanılamıyor. Oyun hazır cevaplarla sürüyor, kaydın duruyor."); } return yerelle(); }
      uyari = "Cevap gelirken bir sorun oldu. Yazdığın duruyor."; ciz();
    }
  }
  function gecis() {                                         // takılan oyuncu her zaman geçebilir; doğrusu o zaman gösterilir
    const a = simdi().a, h = aktifHedef(a), b = S.d.bekleyen; if (!b && a.tur === "muhabbet" && S.d.canli) { S.d.canli = null; if (!a.hedefler[S.d.say]) return ileri(); } if (b) return uygula(a, b.metin, b.c);
    if (a.tur === "rapor") return uygula(a, S.taslak || "…", { hedefler: [h.id], cevap: [], temiz: S.taslak || "…", duz: [] });
    uygula(a, "", { hedefler: [h.id], cevap: h.gec || [{ it: "Va bene!", tr: "Tamam!" }], temiz: "", duz: [] }); S.d.ben = h.ornek ? { ornek: isle(h.ornek.replace("Kaan", "{ad}")) } : null; kaydet(); ciz();
  }
  function taslak() { S.taslak = $("#yazi")?.value || ""; yerelYaz(); }

  /* ── çizim ── */
  function italyanca(t, cls = "it") {
    const p = el("p", { class: cls, lang: "it" });
    for (const x of t.split(/(\p{L}+'|\p{L}+)/u)) { if (!x) continue; if (/\p{L}/u.test(x)) p.append(el("span", { class: "k", onclick: e => kelimeAc(x, e.currentTarget) }, x)); else p.append(x); } return p;
  }
  const acikAnlam = w => S.biten.includes(S.kelime[w]?.b || 1);      // anlamlar bölüm bitince açılır
  function kelimeAc(w, dugum) {
    document.querySelectorAll(".k.sec").forEach(e => e.classList.remove("sec")); dugum?.classList.add("sec"); clearTimeout(bildirT);
    const b = SOZ.bak(w), ara = new RegExp("(?<!\\p{L})" + KON.sade(w).replace(/'$/, "'") + "(?!\\p{L})"), yer = [...new Set(S.gecmis.filter(g => g.kim !== "ben" && ara.test(KON.sade(g.it))).map(g => g.it))].slice(-4);
    $("#kelime").replaceChildren(el("div", {}, el("b", { lang: "it" }, w), b && acikAnlam(b[0]) ? b[1].tr : yer.length > 1 ? "Duyduğun yerler:" : "Bunu ilk kez duyuyorsun. Anlamı için sahneye ve harekete bak.", yer.length > 1 && yer.map(t => el("span", { class: "yer", lang: "it" }, t))), ...(sesVar() ? [dugme("Dinle", () => konus([{ it: w.replace(/'$/, ""), kim: "teresa" }], true))] : []), dugme("Kapat", kapatKelime)); $("#kelime").hidden = false;
  }
  function kapatKelime() { $("#kelime").hidden = true; document.querySelectorAll(".k.sec").forEach(e => e.classList.remove("sec")); }
  const zengin = t => t.split(/(\*\*.+?\*\*)/).filter(Boolean).map(x => x.startsWith("**") ? el("b", {}, x.slice(2, -2)) : x);
  /* Her cümlenin kendi dinleme düğmesi var. Çalarken tekrar basınca durur. */
  const cumlele = t => t.split(/(?<=[.!?…])\s+/).reduce((L, c) => { const o = L[L.length - 1]; if (o && kelimeler(o).length <= 2) L[L.length - 1] += " " + c; else L.push(c); return L; }, []);
  let calan = null;
  function sesDugme(it, kim) {
    const b = el("button", { type: "button", class: "ses", "aria-label": "Dinle: " + it, onclick: async () => {
      if (calan === b) { calan = null; b.classList.remove("calan"); ses.tts?.stop().catch(() => {}); window.speechSynthesis?.cancel(); return; }
      calan?.classList.remove("calan"); calan = b; b.classList.add("calan"); await konus([{ it, kim }]); b.classList.remove("calan"); if (calan === b) calan = null; } });
    b.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path class="oynat" d="M7 4l13 8l-13 8z" fill="currentColor"/><path class="dur" d="M6 6h12v12H6z" fill="currentColor"/></svg>'; return b;
  }
  const sesli = (it, kim, cls) => cumlele(it).map(c => el("div", { class: "cumle" }, sesVar() && sesDugme(c, kim), italyanca(c, cls)));
  const yavasDugme = () => el("button", { type: "button", class: "kucuk", "aria-pressed": !!S.ayar.yavas, onclick: e => { S.ayar.yavas = !S.ayar.yavas; e.currentTarget.setAttribute("aria-pressed", S.ayar.yavas); kaydet(); } }, "Yavaş oku");
  const jest = x => x.jest && el("p", { class: "jest" }, x.jest);
  const kimAd = k => k === "ben" ? "Sen" : k === "bak" ? "Gördüğün" : KISI[k].ad;
  function satirlariYaz(kutu, a, L, gecmisle = true) {
    if (gecmisle) { const E = S.gecmis.filter(g => g.sh === simdi().s.id && g.b === S.bolum), eski = E.slice(0, Math.max(0, E.length - S.d.satirlar.length));   // kopya çekmek için sahnenin önceki sözleri
      if (eski.length) kutu.append(el("div", { class: "eski" }, eski.map(g => g.kim === "ben" ? el("div", {}, el("i", {}, "Sen: "), italyanca(g.it, "eskiit")) : el("div", {}, el("i", {}, kimAd(g.kim) + ":"), sesli(g.it, g.kim, "eskiit"))))); }
    kutu.append(el("div", { class: "ad", id: "simdi" }, KISI[a.kisi].ad));
    for (const s of L) kutu.append(el("div", { class: "satir" }, jest(s), sesli(s.it, a.kisi)));
    if (sesVar()) kutu.append(el("div", { class: "arac" }, yavasDugme()));
  }
  function benYaz(kutu) {
    const b = S.d.ben; if (b?.ornek) return kutu.append(el("div", { class: "ben" }, el("p", {}, el("i", {}, "Şöyle diyebilirdin:")), el("p", { class: "temiz", lang: "it" }, b.ornek))); if (!b || !b.s || b.s === "…") return; const degisti = KON.duz(b.temiz) !== KON.duz(b.s) || b.temiz.replace(/[.!?]$/, "").toLowerCase() !== b.s.replace(/[.!?]$/, "").replace(/’/g, "'").toLowerCase();
    kutu.append(el("div", { class: "ben" }, el("p", {}, el("i", {}, "Sen: "), b.s), degisti && b.temiz && el("p", { class: "temiz", lang: "it" }, b.temiz),
      b.duz.map(d => el("p", { class: "duz" }, el("s", {}, d.yanlis), " → ", el("b", {}, d.dogru), ". ", d.neden)),
      degisti && sesVar() && el("div", { class: "arac", style: "margin-top:6px" }, dugme("Doğrusunu dinle", () => konus([{ it: b.temiz, kim: "teresa" }])))));
  }
  function yazmaKutusu(alt, a) {
    const h = aktifHedef(a), n = a.hedefler.length, d = S.d, rap = a.tur === "rapor";
    alt.append(el("p", { class: "amac" }, h.amac, a.tur === "muhabbet" ? el("small", {}, "Sohbet") : n > 1 && el("small", {}, `${d.tamam.length + 1} / ${n}`)));
    if (d.kontrol?.length || d.ipucu && h.ipucu) { const [diyalog, durt, bas] = h.ipucu || [], ip = !d.kontrol?.length || !d.bekleyen;
      alt.append(el("div", { class: "ipucu", role: "status" }, (d.kontrol || []).map(k => el("p", {}, el("u", { lang: "it" }, k.y), "  ", k.i)),
        ip && diyalog && d.ipucu > 0 && el("p", {}, "Diyalogdan hatırla: ", el("b", { lang: "it" }, diyalog)), ip && durt && d.ipucu > 1 && el("p", {}, durt), ip && bas && d.ipucu > 2 && el("p", {}, "Şöyle başla: ", el("b", { lang: "it" }, bas)))); }
    if (uyari) alt.append(el("div", { class: "uyari" }, el("p", {}, uyari), el("div", { class: "satirlik" }, dugme("Tekrar dene", () => gonder()), dugme("Hazır cevapla devam et", () => gonder(true)))));
    const kutu = el("textarea", { id: "yazi", rows: a.tur === "rapor" ? 3 : 1, lang: "it", placeholder: "İtalyanca yaz…", value: S.taslak, autocapitalize: "sentences", autocomplete: "off", spellcheck: false, "aria-label": h.amac, disabled: !!mesgul,
      oninput: e => { boy(e.target); taslak(); }, onkeydown: e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing && a.tur !== "rapor") { e.preventDefault(); gonder(); } },
      onfocus: () => document.body.classList.add("yaziyor"), onblur: () => setTimeout(() => { if (document.activeElement?.id !== "yazi") document.body.classList.remove("yaziyor"); }, 150) });
    alt.append(el("div", { class: "kutu" }, kutu, mesgul ? dugme("İptal", () => { mesgul?.abort(); mesgul = null; ciz(); }) : dugme("Söyle", () => gonder(), "ana")));
    alt.append(mesgul ? el("p", { class: "destek", style: "margin:8px 0 0" }, `${KISI[a.kisi].ad} seni dinliyor…`) : el("div", { class: "satirlik" },
      mik && el("button", { type: "button", id: "mik", class: "kucuk" + (mikAcik ? " dinliyor" : ""), onclick: mikBas }, "Mikrofon"),
      !rap && dugme("Non capisco", () => { const y = kutu.value; kutu.value = "Non capisco"; gonder().then?.(() => {}); S.taslak = y; const k = $("#yazi"); if (k) { k.value = y; boy(k); } }, "kucuk"), (d.hata >= 2 || d.ipucu >= 3 || rap && d.hata > 0) && dugme("Böyle geç", gecis, "kucuk"), a.tur === "muhabbet" && d.canli && d.say >= MEN && dugme("Hikâyeye devam", ileri, "kucuk")));
    if (a.tur === "muhabbet" && d.canli && d.say === MEN && !mesgul) alt.append(el("p", { class: "destek", style: "margin:8px 0 0" }, "İstediğin kadar konuşabilirsin. Sen de ona soru sorabilirsin."));
    boy(kutu);
  }
  const boy = t => { t.style.height = "auto"; if (t.scrollHeight) t.style.height = Math.min(150, t.scrollHeight) + "px"; };
  const devam = (alt, yazi = "Devam", is = ileri) => alt.append(dugme(yazi, is, "ana"));

  function resimCiz(yer, kim, yuz) { const k = [yer, kim, yuz].join(); const r = $("#resim"); if (r.dataset.k === k) return; r.dataset.k = k; r.innerHTML = Oyun.sahne(yer, kim, yuz); }
  function resimBagla(oz, is, adlar) { $("#resim").querySelectorAll(`[data-${oz}]`).forEach(g => { const id = g.dataset[oz]; g.setAttribute("tabindex", is ? 0 : -1); g.setAttribute("role", "button"); g.setAttribute("aria-label", adlar?.[id] || id); g.onclick = is ? () => is(id) : null; g.onkeydown = is ? e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); is(id); } } : null; }); }

  function ciz(koru) {
    const soz = $("#soz"), alt = $("#alt"), odak = document.activeElement?.id === "yazi", sec = odak ? $("#yazi").selectionStart : 0;
    if (koru && !odak && !mesgul && ekran === "kapak" && !soz.childElementCount) return;
    soz.replaceChildren(); alt.replaceChildren(); kapatKelime(); if (!odak) document.body.classList.remove("yaziyor");
    if (ekran === "kapak") return kapak(soz, alt);
    if (ekran === "son") return sonuc(soz, alt);
    queueMicrotask(() => { const m = $("#simdi"); soz.scrollTop = m ? m.offsetTop - 10 : 0; });
    const { s, a } = simdi(), d = S.d; $("#yer").textContent = `${B().gun} · ${s.ad}`;
    let yer = a.yer || s.yer; if (a.kisi === "pina") yer = "pencerede";
    const son = d.satirlar.filter(x => x.yuz).pop(); resimCiz(yer, ["yer", "anlat", "belge", "incele", "fark"].includes(a.tur) ? "" : a.kisi, son?.yuz || "notr");
    resimBagla("yer", null); resimBagla("nesne", null);
    if (dbKayit) soz.append(el("div", { class: "uyari" }, el("p", {}, "Başka bir cihazda daha yeni bir kaydın var."), el("div", { class: "satirlik" }, dugme("O kaydı aç", () => { S = Oyun.S = birlestir(dbKayit); dbKayit = null; yerelYaz(); ciz(); }), dugme("Buradan devam et", () => { dbKayit = null; dbYaz(); ciz(); }))));

    if (a.tur === "anlat") { soz.append(el("div", { class: "anlat" }, a.metin.map(m => el("p", {}, m)))); devam(alt); }
    else if (a.tur === "replik") { satirlariYaz(soz, a, d.satirlar); devam(alt, "Devam", () => { if (d.i < d.liste.length) { d.satirlar.push(...cevapEkle(a.kisi, [d.liste[d.i++]])); kaydet(); ciz(); queueMicrotask(() => soz.scrollTop = soz.scrollHeight); if (S.ayar.oku) konus(d.satirlar.slice(-1)); } else ileri(); }); }
    else if (["sohbet", "rapor", "muhabbet"].includes(a.tur)) {
      satirlariYaz(soz, a, d.satirlar); benYaz(soz);
      if (d.bitti) devam(alt); else { yazmaKutusu(alt, a); if (odak || matchMedia("(hover:hover) and (min-width:900px)").matches) { const k = $("#yazi"); k?.focus({ preventScroll: true }); if (odak) try { k.setSelectionRange(sec, sec); } catch {} } }
    }
    else if (a.tur === "dinle") {
      soz.append(el("p", { class: "giris" }, a.giris));
      const L = a.satirlar.map(x => ({ ...dol(x), kim: a.kisi }));
      if (d.acik || !sesVar()) { if (!d.yazildi) { d.yazildi = true; cevapEkle(a.kisi, a.satirlar); kaydet(); } if (!d.acik) soz.append(el("p", { class: "giris" }, "Bu cihazda İtalyanca ses bulunamadı. Konuşmanın yazısı burada.")); satirlariYaz(soz, a, L, false); devam(alt); }
      else { const cal = y => async () => { if (await konus(L, y)) { S.d.dinle++; kaydet(); ciz(); } };
        alt.append(el("div", { class: "satirlik", style: "margin:0" }, dugme(d.dinle ? "Tekrar dinle" : "Dinle", cal(false), d.dinle < 2 ? "ana" : ""), dugme("Yavaş dinle", cal(true)), dugme("Yazıyı aç", () => { S.d.acik = true; kaydet(); ciz(); }, d.dinle > 1 ? "ana" : ""))); }
    }
    else if (a.tur === "belge") {
      soz.append(el("p", { class: "giris" }, a.giris), el("div", { class: "belge" }, el("h3", { lang: "it" }, a.baslik), a.satirlar.map(x => el("div", { class: "satir" }, sesli(x.it, "teresa"))))); devam(alt);
    }
    else if (a.tur === "yer") {
      soz.append(el("p", { class: "giris" }, a.giris)); if (d.sonuc) soz.append(el("div", { class: "anlat" }, el("p", {}, d.sonuc)));
      const sec = id => { const y = a.yerler.find(y => y.id === id); if (!y) return; if (y.yazi) gordum(y.yazi);
        if (y.git) return ileri(); if (y.adim && !d.gezilen.includes(y.adim)) { const don = { adim: a.id, d: { ...d } }; git(y.adim); S.d.donus = don; return kaydet(); }
        d.sonuc = y.metin || adimlar().find(x => x.a.id === y.adim).a.tekrarMetin; if (!d.gezilen.includes(id)) d.gezilen.push(id); kaydet(); ciz(); };
      alt.append(el("div", { class: "yerler" }, a.yerler.map(y => el("button", { type: "button", onclick: () => sec(y.id) }, el("span", { lang: "it" }, y.ad), y.yazi && el("small", { lang: "it" }, y.yazi))))); resimBagla("yer", sec, Object.fromEntries(a.yerler.map(y => [y.id, y.ad])));
    }
    else if (a.tur === "incele") {
      soz.append(el("p", { class: "giris" }, a.giris)); const n = a.nesneler[d.sonuc];
      if (n) { soz.append(el("div", { class: "satir" }, sesli(n.it, "teresa"))); }
      soz.append(el("p", { class: "tr" }, `Baktığın eşya: ${d.gezilen.length} / ${Object.keys(a.nesneler).length}. İstediğin zaman devam edebilirsin.`));
      resimBagla("nesne", id => { d.sonuc = id; if (!d.gezilen.includes(id)) { d.gezilen.push(id); gordum(a.nesneler[id].it); kayda("bak", a.nesneler[id]); } kaydet(); ciz(); }); $("#resim").querySelectorAll("[data-nesne]").forEach(g => g.classList.toggle("secili", g.dataset.nesne === d.sonuc)); devam(alt);
    }
    else if (a.tur === "fark") {
      soz.append(el("div", { class: "anlat" }, el("p", {}, a.soru)));
      if (d.acik) { soz.append(kart(a)); devam(alt); setTimeout(() => soz.scrollTop = soz.scrollHeight); }
      else alt.append(el("div", { class: "satirlik", style: "margin:0" }, dugme("Açıklamayı göster", () => { d.acik = true; S.konu[a.konu] = { ...S.konu[a.konu], kart: 1 }; kaydet(); ciz(); }, "ana"), dugme("Bunu biliyorum", ileri)));
    }
  }
  const kart = a => el("div", { class: "kart" }, el("h3", {}, a.baslik), a.kart.map(k => el("p", {}, ...zengin(k))));

  function kapak(soz, alt) {
    resimCiz("afis"); $("#yer").textContent = "";
    soz.append(el("div", { class: "kapak" }, el("h1", { lang: "it" }, "Il colpo"), el("p", {}, "Yazarak oynanan, İtalyanca öğreten bir soygun hikâyesi. Hazır cevap yok: ne diyeceğini sen yazarsın. Oyun sana ne diyeceğini söyler, nasıl diyeceğini karakterlerin sözlerinden sen çıkarırsın."),
      el("p", {}, "Türkçe çeviri yok: hareketlere ve duruma bak. Yanlış yazarsan ipucu gelir, doğrusunu yazınca hikâye sürer. Kelimelerin anlamını bölüm bitince alırsın. Önceki sözleri görmek için konuşmayı yukarı kaydır."),
      el("p", { class: "ince" }, "Serbest cevaplarını Claude okur ve düzeltir. İlk seferinde izin ister; kullanım kendi Claude hesabından düşer. İzin vermezsen oyun hazır cevaplarla sürer.")));
    const gir = () => { if (!S.basladi) S.basladi = true; ekran = S.biten.includes(S.bolum) && S.sonda ? "son" : "oyun"; KON.hazirla(); basla(); kaydet(); ciz(); };
    if (S.basladi) alt.append(el("div", { class: "satirlik", style: "margin:0" }, dugme("Devam et", gir, "ana"), dugme("Baştan başla", () => sor("Kaydın ve defterin silinip oyun baştan başlayacak.", "Sil ve başla", () => { const ay = S.ayar; S = Oyun.S = yeni(); S.ayar = ay; gir(); })))); else devam(alt, "1. bölüme başla", gir);
  }
  function sonuc(soz, alt) {
    S.sonda = true; resimCiz("afis"); $("#yer").textContent = `${S.bolum}. bölüm bitti`; const C = S.cumle.filter(c => c.b === S.bolum), o = S.olcum[S.bolum] || {}, k = Object.values(S.kelime), kull = new Set();
    soz.append(el("div", { class: "son" }, el("h2", {}, "Artık şunu yapabiliyorsun"), el("ul", {}, B().yapabilirsin.map(y => { const u = C.filter(c => !kull.has(c.t) && y.bul.test(KON.sade(c.t))).sort((a, b) => b.t.length - a.t.length)[0]; if (u) kull.add(u.t); return el("li", {}, y.ne, u && el("q", { lang: "it" }, u.t)); })),
      S.raporlar[S.bolum] && el("p", {}, "Teresa'nın defterindeki sayfan:", el("q", { lang: "it" }, S.raporlar[S.bolum].temiz)),
      el("p", { class: "tr", style: "margin-top:12px" }, `Bu bölümde ${C.length} cümle kurdun, ${k.filter(x => x.k).length} farklı kelime kullandın. Süre: yaklaşık ${Math.max(1, Math.round((o.sure || 0) / 60000))} dakika. Claude'a sorulan: ${o.claude || 0}.`), el("h2", { style: "margin-top:22px" }, "Bu bölümün kelimeleri"), el("p", { class: "tr" }, "Tahminlerin tuttu mu? Sarı olanları kendi cümlende kullandın."), kelimeListesi(S.bolum)));
    queueMicrotask(() => soz.scrollTop = 0);
    const v = BOL[S.bolum + 1];
    if (v) devam(alt, `${v.no}. bölüme geç`, () => { S.bolum++; S.sonda = false; ekran = "oyun"; git(v.sahneler[0].adimlar[0].id); }); else alt.append(el("p", { class: "amac" }, "2. bölüm henüz yazılmadı. Kaydın duruyor."));
    alt.append(el("div", { class: "satirlik" }, dugme("Deftere bak", () => defter()), dugme("Kapağa dön", () => { ekran = "kapak"; ciz(); })));
  }

  /* ── defter, ayarlar ── */
  let eskiOdak = null;
  function pano(ad, ...ic) { if ($("#perde").hidden) eskiOdak = document.activeElement; $("#pano").replaceChildren(el("div", { class: "bas" }, el("h2", { id: "pano-ad" }, ad), dugme("Kapat", panoKapat)), ...ic.flat().filter(Boolean)); $("#perde").hidden = false; $("#pano button").focus(); }
  function panoKapat() { $("#perde").hidden = true; eskiOdak?.focus?.(); }
  function sor(t, evet, is) { pano("Emin misin?", el("p", {}, t), el("div", { class: "satirlik" }, dugme(evet, () => { panoKapat(); is(); }, "ana"), dugme("Vazgeç", panoKapat))); }
  function defter(sekme = "kelimeler") {
    const S1 = { kelimeler: "Kelimeler", konular: "Konular", notlar: "Notlar", gecmis: "Konuşmalar" }; if (S.plan.length) S1.plan = "Plan panosu"; if (S.yalan.length) S1.yalan = "Yalan defteri";
    const ic = [], tr = t => el("small", {}, t);
    if (sekme === "kelimeler") { if (!S.biten.includes(S.bolum)) ic.push(el("p", { class: "tr" }, "Anlamlar bölüm bitince açılır.")); ic.push(kelimeListesi()); }
    if (sekme === "konular") { for (const b in BOL) for (const id in BOL[b].konular) { const k = BOL[b].konular[id], c = S.konu[id] || {}, f = BOL[b].sahneler.flatMap(s => s.adimlar).filter(a => a.konu === id && adimGecti(a.id)); if (!c.g && !c.k) continue;
      ic.push(el("div", { class: "liste" }, el("b", {}, k.ad), tr(c.k ? `Kullandım: ${c.ornek}` : `Gördüm: ${k.ornek}`), f.map(a => el("details", {}, el("summary", { style: "min-height:44px;padding:10px 0;cursor:pointer" }, a.baslik), kart(a))))); } if (!ic.length) ic.push(el("p", {}, "Öğrendiğin konular burada görünecek.")); }
    if (sekme === "notlar") { const son = S.notlar.slice().reverse(); ic.push(...son.map(n => el("div", { class: "liste" }, n.t, tr(`${n.b}. bölüm`)))); for (const b in S.raporlar) ic.push(el("div", { class: "liste" }, el("span", { lang: "it" }, S.raporlar[b].temiz), tr(`Teresa'nın defteri, ${b}. bölüm`))); if (!ic.length) ic.push(el("p", {}, "Hikâyede öğrendiklerin buraya yazılacak.")); }
    if (sekme === "gecmis") { ic.push(...S.gecmis.slice(-150).map(g => el("div", { class: "liste" }, el("b", {}, kimAd(g.kim) + ": "), el("span", { lang: "it" }, g.it), g.tr && S.biten.includes(g.b || 1) && tr(g.tr)))); if (!ic.length) ic.push(el("p", {}, "Henüz konuşma yok.")); }
    if (sekme === "plan") ic.push(...S.plan.map(x => el("div", { class: "liste", lang: "it" }, x.t || x))); if (sekme === "yalan") ic.push(...S.yalan.map(x => el("div", { class: "liste", lang: "it" }, x.t || x)));
    pano("Defter", el("div", { class: "sekme" }, Object.keys(S1).map(k => el("button", { type: "button", class: "kucuk", "aria-pressed": k === sekme, onclick: () => defter(k) }, S1[k]))), ic);
  }
  function kelimeListesi(bolum) {
    const g = {}; for (const w in S.kelime) { const b = SOZ.bak(w), kb = S.kelime[w].b || 1; if (!b || bolum && kb !== bolum) continue; const n = b[1].isim, a = n ? SOZ.artikelli(n, n.t === "occhiale") : w, x = g[a] ??= { a, tr: S.biten.includes(kb) ? (n ? n.tr : b[1].tr) : "", k: 0, i: !!n }; x.k += S.kelime[w].k || 0; }
    for (const w in S.ek) if (!bolum || S.ek[w].b === bolum) g[w] ??= { a: w, tr: S.biten.includes(S.ek[w].b) ? S.ek[w].tr : "", k: 0, i: false };
    const L = Object.values(g).sort((x, y) => !!y.k - !!x.k || y.i - x.i || x.a.localeCompare(y.a, "it")), yaz = (M, b) => M.length ? [el("h3", {}, `${b} (${M.length})`), el("div", { class: "kelimeler" }, M.map(x => el("div", { class: x.k ? "kul" : "" }, el("b", { lang: "it" }, x.a), x.tr && el("small", {}, x.tr))))] : [];
    return el("div", {}, L.length ? [...yaz(L.filter(x => x.k), "Kullandım"), ...yaz(L.filter(x => !x.k), "Gördüm")] : el("p", {}, "Karşılaştığın kelimeler burada birikecek."));
  }
  function adimGecti(id) { const L = Object.values(BOL).flatMap(b => b.sahneler.flatMap(s => s.adimlar.map(a => b.no + a.id))); const i = L.findIndex(x => x.slice(1) === id), j = L.indexOf(S.bolum + S.adim); return i < j || S.biten.includes(+L[i][0]); }
  function ayarlar() {
    const kutu = (k, t) => el("label", { class: "ayar" }, el("input", { type: "checkbox", id: "a-" + k, checked: S.ayar[k], onchange: e => { S.ayar[k] = e.target.checked; kaydet(); ciz(); } }), t);
    pano("Ayarlar", sesVar() ? kutu("oku", "Replikleri kendiliğinden seslendir") : el("p", { class: "tr" }, "Bu cihazda İtalyanca ses bulunamadı."), el("p", { class: "tr", style: "margin:10px 0" }, "Oyun her mesajından sonra kendiliğinden kaydedilir."), ekran !== "kapak" && dugme("Kapağa dön", () => { panoKapat(); ekran = "kapak"; ciz(); }));
  }
  $("#d-defter").onclick = () => defter(); $("#d-ayar").onclick = ayarlar; $("#perde").onclick = e => { if (e.target.id === "perde") panoKapat(); };
  addEventListener("keydown", e => { if (e.key === "Escape") { if (!$("#perde").hidden) { e.preventDefault(); panoKapat(); } else if (!$("#kelime").hidden) { e.preventDefault(); kapatKelime(); } }
    if (e.key === "Tab" && !$("#perde").hidden) { const f = [...$("#pano").querySelectorAll("button,input,summary")], i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } } });

  const k = yerelOku(); if (k) S = Oyun.S = birlestir(k);
  ciz(); sesHazirla(); dbBagla();
}
