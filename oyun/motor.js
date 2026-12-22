/* Motor: ekranlar, kayıt, defter, ses.
   Adım türleri (bolumler/bolumXX.js):
     anlat   Türkçe anlatım            replik  karakter konuşur, tek tek açılır
     sohbet  oyuncu yazar              rapor   uzun serbest yazma, saklanır
     dinle   önce ses, sonra yazı      belge   okunacak şey
     yer     haritadan seçim           incele  sahnedeki nesnelere dokunma
     fark    tek soru + isteğe bağlı kart
   sohbet.hedefler: id, amac, soru (karakterin sorusu), basit (non capisco cevabı), kalip, kelime, ipucu[3], gec (takılınca),
     gercek:"ad"|"sehir", oyuncuSorar, serbest (önce Claude), sabit (hazır replik hep kullanılır).
   sohbet.niyetler: eger (regex ya da işlev), hedef, aktif (yalnız sırası gelince), cevap, gercek(), bayrak. */
{
  const { konusma: KON, sozluk: SOZ, kisiler: KISI, bolumler: BOL } = Oyun;
  const $ = s => document.querySelector(s), ANAHTAR = "il-colpo-kayit", SURUM = 1;
  const el = (ad, o = {}, ...c) => { const e = document.createElement(ad); for (const k in o) k === "class" ? e.className = o[k] : k.startsWith("on") ? e.addEventListener(k.slice(2), o[k]) : k in e && k !== "list" ? e[k] = o[k] : e.setAttribute(k, o[k]); e.append(...c.flat().filter(x => x != null && x !== false)); return e; };
  const dugme = (yazi, is, cls = "") => el("button", { type: "button", class: cls, onclick: is }, yazi);

  const yeni = () => ({ surum: SURUM, ad: "", gercek: {}, bolum: 1, adim: "o1", d: bosD(), bayrak: {}, guven: {}, yalan: [], plan: [], kelime: {}, konu: {}, hatalar: {}, pekisti: {}, raporlar: {}, notlar: [], cumle: [], gecmis: [], olcum: {}, ayar: { tr: false, oku: false }, biten: [], basladi: false, zaman: 0, taslak: "" });
  function bosD() { return { tamam: [], satirlar: [], ben: null, hata: 0, ipucu: 0, i: 0, gezilen: [], bitti: false, acik: false, dinle: 0 }; }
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
    if (ses.tts) try { await ses.tts.speak(L, { language: "it", rate: yavas ? .7 : .95 }); return true; } catch (e) { if (e?.code === "not_granted") { ses.kapali = true; ciz(true); return false; } if (e?.code === "stopped") return true; if (!ses.it) { bildir("Ses şu an çalınamadı. Biraz sonra tekrar deneyebilirsin."); return false; } }
    if (ses.it) return new Promise(res => { speechSynthesis.cancel(); L.forEach((s, i) => { const u = new SpeechSynthesisUtterance(s.text); u.voice = ses.it; u.lang = "it-IT"; u.rate = yavas ? .6 : .92; if (i === L.length - 1) u.onend = () => res(true); u.onerror = () => res(false); speechSynthesis.speak(u); }); });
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
  const dol = r => ({ ...r, it: isle(r.it), tr: r.tr.replace(/\{ad\}/g, S.ad || "arkadaşım") });
  const aktifHedef = a => (a.hedefler || []).find(h => !S.d.tamam.includes(h.id));
  const cevapEkle = (kim, satirlar) => satirlar.map(dol).map(s => { const x = { kim, ...s }; gordum(x.it); S.gecmis.push({ kim, it: x.it, tr: x.tr }); if (S.gecmis.length > 160) S.gecmis.shift(); return x; });
  const kelimeler = t => t.match(/\p{L}+'|\p{L}+/gu) || [];
  const isaretle = (t, k) => { for (const w of kelimeler(t)) { const b = SOZ.bak(w); if (!b || b[1].tr === b[0]) continue; const x = S.kelime[b[0]] ??= {}; x[k] = (x[k] || 0) + 1; } for (const id in B().konular) { const c = S.konu[id] ??= {}; if (B().konular[id].bul.test(k === "k" ? KON.sade(t).replace(/[.!]/g, "") : KON.sade(t))) { c[k] = (c[k] || 0) + 1; if (k === "k" && !(c.ornek?.length > t.length)) c.ornek = t.slice(0, 90); } } };
  const gordum = t => isaretle(t, "g");
  const not = t => { if (!S.notlar.some(n => n.t === t)) S.notlar.push({ t, b: S.bolum }); };
  let bildirT; function bildir(t) { const k = $("#kelime"); k.replaceChildren(el("div", {}, t)); k.hidden = false; clearTimeout(bildirT); bildirT = setTimeout(() => k.hidden = true, 4000); }

  /* ── adım geçişi ── */
  function git(id) { S.adim = id; S.d = bosD(); S.taslak = ""; uyari = ""; mesgul?.abort(); mesgul = null; basla(); kaydet(); ciz(); $("#soz").scrollTop = 0; }
  function ileri() {
    const { a } = simdi(); if (a.notDefter) a.notDefter.forEach(not);
    if (a.yan) { const d = yerDonus || S.d.donus; yerDonus = null; S.adim = d.adim; S.d = d.d; S.d.sonuc = a.tekrarMetin; S.d.gezilen.push(a.id); S.taslak = ""; kaydet(); return ciz(); }
    const L = adimlar(); let i = L.findIndex(x => x.a.id === a.id) + 1; while (L[i]?.a.yan) i++;
    if (L[i]) return git(L[i].a.id);
    if (!S.biten.includes(S.bolum)) S.biten.push(S.bolum); ekran = "son"; kaydet(); ciz(); $("#soz").scrollTop = 0;
  }
  function basla() {                                         // adıma ilk giriş
    const { a } = simdi(), d = S.d; if (d.girdi) return; d.girdi = true;
    if (a.tur === "replik") {
      d.liste = a.satirlar.slice();
      if (a.pekistirYeri) for (const t in B().pekistir) if ((S.hatalar[t] || 0) >= 3 && !S.pekisti[t]) { S.pekisti[t] = S.bolum; d.liste.push(...B().pekistir[t]); }
      d.liste = d.liste.map(dol); d.satirlar = cevapEkle(a.kisi, d.liste.slice(0, 1)); d.i = 1;
    }
    if (a.tur === "sohbet" || a.tur === "rapor") d.satirlar = cevapEkle(a.kisi, [...(a.acilis || []), ...(aktifHedef(a)?.soru || [])]);
    if (a.tur === "belge") a.satirlar.forEach(s => gordum(s.it));
    if (S.ayar.oku && d.satirlar.length && a.tur !== "dinle") konus(d.satirlar);
  }

  /* ── oyuncunun mesajı ── */
  function hedefBitti(a, idler) { for (const h of idler) if (!S.d.tamam.includes(h)) { S.d.tamam.push(h); S.d.hata = 0; S.d.ipucu = 0; } }
  function uygula(a, metin, c) {
    const d = S.d; hedefBitti(a, c.hedefler);
    if (c.gercek?.ad) { if (!S.ad) S.ad = c.gercek.ad; } if (c.gercek?.sehir) S.gercek.sehir = c.gercek.sehir; if (c.gercek?.canta) S.gercek.canta = c.gercek.canta;
    if (c.guven) S.guven[a.kisi] = Math.max(-5, Math.min(10, (S.guven[a.kisi] || 0) + c.guven));
    if (c.bayrak) Object.assign(S.bayrak, c.bayrak);
    for (const x of c.duz) S.hatalar[x.tur] = (S.hatalar[x.tur] || 0) + 1;
    d.ben = { s: metin, temiz: c.temiz, duz: c.duz }; isaretle(c.temiz, "k"); S.gecmis.push({ kim: "ben", it: c.temiz });
    if (c.hedefler.length) S.cumle.push({ b: S.bolum, s: metin, t: c.temiz }); if (S.cumle.length > 400) S.cumle.shift();
    let cevap = c.cevap.slice(); const h = aktifHedef(a);
    if (a.tur === "rapor") { S.raporlar[S.bolum] = { s: metin, temiz: c.temiz, zaman: Date.now() }; cevap = a.cevap; d.bitti = true; }
    else if (!h) { d.bitti = true; cevap.push(...(a.kapanis || [])); }
    else if (h.soru && (c.hedefler.length || !cevap.some(x => /\?/.test(x.it)))) cevap.push(...h.soru);
    d.satirlar = cevapEkle(a.kisi, cevap); S.taslak = ""; uyari = ""; kaydet(); ciz(); $("#soz").scrollTop = 0;
    if (S.ayar.oku) konus(d.satirlar);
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
      if (g) {
        const y = { hedefler: [], temiz: metin, duz: [], cevap: [] };
        if (g.tur === "anlamadi") { S.d.acikTr = true; y.cevap = h.basit; } else if (g.tur === "sozluk") y.cevap = [{ it: g.it, tr: `“${g.tr}” böyle denir.` }];
        else if (g.tur === "anlam") { const it = metin; y.cevap = [{ it: `“${g.it}”?`, tr: `${g.it} = ${g.tr}` }]; S.d.acikTr = true; }
        else { y.guven = -1; y.cevap = [{ it: a.lei ? "Prego? Piano con le parole!" : "Ehi! Piano con le parole!", tr: a.lei ? "Efendim? Sözlerinize dikkat!" : "Hey! Sözlerine dikkat!", yuz: "endise" }]; }
        return uygula(a, metin, y);
      }
    }
    const y = rapor ? { ...KON.duzelt(metin), bulundu: true, hedefler: ["rapor"], cevap: [], emin: false, gercek: {} } : KON.yerel(a, S.d, metin);
    const yerelle = () => {
      if (y.bulundu) { const n = a.niyetler?.find(n => n.bayrak && y.hedefler.includes(n.hedef) && (n.eger.test?.(KON.duz(y.temiz)))); return uygula(a, metin, { ...y, bayrak: n?.bayrak }); }
      S.d.hata++; S.d.satirlar = cevapEkle(a.kisi, [{ it: a.lei ? "Scusi, non capisco." : "Scusa, non capisco.", tr: a.lei ? "Affedersiniz, anlamadım." : "Pardon, anlamadım.", yuz: "endise" }, ...h.basit]);
      S.d.ben = { s: metin, temiz: metin, duz: [] }; S.d.ipucu = Math.max(S.d.ipucu, Math.min(S.d.hata, 3)); kaydet(); ciz(); $("#yazi")?.focus();
    };
    const sayi = o.claude, claudeGerek = !hazir && (rapor || !y.bulundu || (!y.emin && sayi < (h?.serbest ? 12 : 8)));
    if (!claudeGerek) return yerelle();
    const ctl = mesgul = new AbortController(); uyari = ""; ciz(true);
    try {
      const zor = Object.keys(S.hatalar).filter(t => S.hatalar[t] >= 3), son = S.gecmis.slice(-6).map(g => ({ kim: g.kim === "ben" ? "oyuncu" : KISI[g.kim].ad, soz: g.it }));
      const c = await KON.claudeSor({ adim: a, durum: S.d, metin, son, bolum: B(), sinyal: ctl.signal, hatalar: zor });
      if (mesgul !== ctl) return; mesgul = null; o.claude++;
      const hedefler = rapor ? ["rapor"] : [...new Set([...c.hedefler, ...(c.anlasildi && y.bulundu ? y.hedefler : [])])]
        .filter(id => a.hedefler.find(x => x.id === id).gercek !== "ad" || c.gercek.ad || y.gercek.ad || S.ad);   // adı duymadan geçme
      const sabit = a.hedefler.filter(x => hedefler.includes(x.id) && (x.sabit || x.oyuncuSorar && !x.serbest));
      let cevap = [{ it: c.replik, tr: c.ceviri || "(çeviri yok)", yuz: "gulen" }];
      if (sabit.length) cevap = y.bulundu && sabit.every(x => y.hedefler.includes(x.id)) ? y.cevap : sabit.flatMap(x => x.gec);
      const n = a.niyetler?.find(n => n.bayrak && hedefler.includes(n.hedef) && n.eger.test?.(KON.duz(c.temiz)));
      const g = { ...y.gercek, ...c.gercek }; if (!a.hedefler.some(x => x.gercek === "ad")) delete g.ad;
      uygula(a, metin, { ...c, hedefler, cevap, gercek: g, bayrak: n?.bayrak });
    } catch (e) {
      if (mesgul !== ctl) return; mesgul = null; const k = e?.code;
      if (k === "cancelled") return ciz();
      if (DURUM[k] || KON.kapaliMi()) { if (durumGosterildi !== k) { durumGosterildi = k; bildir(DURUM[k] || "Claude şu an kullanılamıyor. Oyun hazır cevaplarla sürüyor, kaydın duruyor."); } return yerelle(); }
      uyari = "Cevap gelirken bir sorun oldu. Yazdığın duruyor."; ciz();
    }
  }
  function gecis() { const a = simdi().a, h = aktifHedef(a); uygula(a, "…", { hedefler: [h.id], cevap: h.gec, temiz: "", duz: [] }); S.d.ben = null; S.gecmis = S.gecmis.filter(g => g.kim !== "ben" || g.it); kaydet(); ciz(); }
  function taslak() { S.taslak = $("#yazi")?.value || ""; yerelYaz(); }

  /* ── çizim ── */
  function italyanca(t, cls = "it") {
    const p = el("p", { class: cls, lang: "it" });
    for (const x of t.split(/(\p{L}+'|\p{L}+)/u)) { if (!x) continue; if (/\p{L}/u.test(x)) p.append(el("span", { class: "k", onclick: e => kelimeAc(x, e.currentTarget) }, x)); else p.append(x); } return p;
  }
  function kelimeAc(w, dugum) {
    document.querySelectorAll(".k.sec").forEach(e => e.classList.remove("sec")); dugum?.classList.add("sec"); clearTimeout(bildirT);
    const b = SOZ.bak(w), n = b?.[1].isim, k = $("#kelime"), ad = n ? SOZ.artikelli(n, KON.sade(w) === KON.sade(n.c) && n.c !== n.t || n.t === "occhiale") : w;
    const alt = !b ? (w === S.ad || /^\p{Lu}/u.test(w) ? "özel isim" : "Bu kelime sözlükte yok. Karaktere sorabilirsin: Cosa significa …?") : b[1].tr + (n ? ` · ${n.g === "mf" ? "eril ya da dişi" : n.g === "f" ? "dişi" : "eril"}` : "");
    k.replaceChildren(el("div", {}, el("b", { lang: "it" }, ad), alt), ...(sesVar() ? [dugme("Dinle", () => konus([{ it: ad, kim: "teresa" }], true))] : []), dugme("Kapat", kapatKelime)); k.hidden = false;
  }
  function kapatKelime() { $("#kelime").hidden = true; document.querySelectorAll(".k.sec").forEach(e => e.classList.remove("sec")); }
  const zengin = t => t.split(/(\*\*.+?\*\*)/).filter(Boolean).map(x => x.startsWith("**") ? el("b", {}, x.slice(2, -2)) : x);
  const trAcik = () => S.ayar.tr || S.d.acikTr;
  function satirlariYaz(kutu, a, L) {
    kutu.append(el("div", { class: "ad" }, KISI[a.kisi].ad));
    for (const s of L) kutu.append(el("div", { class: "satir" }, italyanca(s.it), trAcik() && el("p", { class: "tr" }, s.tr)));
    kutu.append(el("div", { class: "arac" }, sesVar() && dugme("Dinle", () => konus(L)), sesVar() && dugme("Yavaş", () => konus(L, true)), !S.ayar.tr && dugme(S.d.acikTr ? "Türkçesini gizle" : "Türkçesi", () => { S.d.acikTr = !S.d.acikTr; ciz(); })));
  }
  function benYaz(kutu) {
    const b = S.d.ben; if (!b || !b.s || b.s === "…") return; const degisti = KON.duz(b.temiz) !== KON.duz(b.s) || b.temiz.replace(/[.!?]$/, "").toLowerCase() !== b.s.replace(/[.!?]$/, "").replace(/’/g, "'").toLowerCase();
    kutu.append(el("div", { class: "ben" }, el("p", {}, el("i", {}, "Sen: "), b.s), degisti && b.temiz && el("p", { class: "temiz", lang: "it" }, b.temiz),
      b.duz.map(d => el("p", { class: "duz" }, el("s", {}, d.yanlis), " → ", el("b", {}, d.dogru), ". ", d.neden)),
      degisti && sesVar() && el("div", { class: "arac", style: "margin-top:6px" }, dugme("Doğrusunu dinle", () => konus([{ it: b.temiz, kim: "teresa" }])))));
  }
  function yazmaKutusu(alt, a) {
    const h = aktifHedef(a), n = a.hedefler.length, d = S.d;
    alt.append(el("p", { class: "amac" }, h.amac, n > 1 && el("small", {}, `${d.tamam.length + 1} / ${n}`)));
    alt.append(el("p", { class: "destek" }, el("b", { lang: "it" }, h.kalip), ...h.kelime.flatMap(([i, t]) => [" · ", el("span", { lang: "it" }, i), " = " + t])));
    if (d.ipucu) { const [k, bas, orn] = h.ipucu; alt.append(el("div", { class: "ipucu" }, el("p", {}, k.map(([i, t]) => `${i}: ${t}`).join(" · ")), d.ipucu > 1 && el("p", {}, "Başlangıç: ", el("b", { lang: "it" }, bas)), d.ipucu > 2 && el("p", {}, "Örnek: ", el("b", { lang: "it" }, orn), " Sen kendininkini yaz."))); }
    if (uyari) alt.append(el("div", { class: "uyari" }, el("p", {}, uyari), el("div", { class: "satirlik" }, dugme("Tekrar dene", () => gonder()), dugme("Hazır cevapla devam et", () => gonder(true)))));
    const kutu = el("textarea", { id: "yazi", rows: a.tur === "rapor" ? 3 : 1, lang: "it", placeholder: "İtalyanca yaz…", value: S.taslak, autocapitalize: "sentences", autocomplete: "off", spellcheck: false, "aria-label": h.amac, disabled: !!mesgul,
      oninput: e => { boy(e.target); taslak(); }, onkeydown: e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing && a.tur !== "rapor") { e.preventDefault(); gonder(); } },
      onfocus: () => document.body.classList.add("yaziyor"), onblur: () => setTimeout(() => { if (document.activeElement?.id !== "yazi") document.body.classList.remove("yaziyor"); }, 150) });
    alt.append(el("div", { class: "kutu" }, kutu, mesgul ? dugme("İptal", () => { mesgul?.abort(); mesgul = null; ciz(); }) : dugme("Söyle", () => gonder(), "ana")));
    alt.append(mesgul ? el("p", { class: "destek", style: "margin:8px 0 0" }, `${KISI[a.kisi].ad} seni dinliyor…`) : el("div", { class: "satirlik" },
      d.ipucu < 3 && dugme("İpucu", () => { S.d.ipucu++; kaydet(); ciz(); $("#yazi")?.focus(); }, "kucuk"), mik && el("button", { type: "button", id: "mik", class: "kucuk" + (mikAcik ? " dinliyor" : ""), onclick: mikBas }, "Mikrofon"),
      dugme("Non capisco", () => { const y = kutu.value; kutu.value = "Non capisco"; gonder().then?.(() => {}); S.taslak = y; const k = $("#yazi"); if (k) { k.value = y; boy(k); } }, "kucuk"), d.hata >= 3 && dugme("Böyle geç", gecis, "kucuk")));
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
    const { s, a } = simdi(), d = S.d; $("#yer").textContent = `${B().gun} · ${s.ad}`;
    let yer = a.yer || s.yer; if (a.kisi === "pina") yer = "pencerede";
    const son = d.satirlar.filter(x => x.yuz).pop(); resimCiz(yer, ["yer", "anlat", "belge", "incele", "fark"].includes(a.tur) ? "" : a.kisi, son?.yuz || "notr");
    resimBagla("yer", null); resimBagla("nesne", null);
    if (dbKayit) soz.append(el("div", { class: "uyari" }, el("p", {}, "Başka bir cihazda daha yeni bir kaydın var."), el("div", { class: "satirlik" }, dugme("O kaydı aç", () => { S = Oyun.S = birlestir(dbKayit); dbKayit = null; yerelYaz(); ciz(); }), dugme("Buradan devam et", () => { dbKayit = null; dbYaz(); ciz(); }))));

    if (a.tur === "anlat") { soz.append(el("div", { class: "anlat" }, a.metin.map(m => el("p", {}, m)))); devam(alt); }
    else if (a.tur === "replik") { satirlariYaz(soz, a, d.satirlar); devam(alt, "Devam", () => { if (d.i < d.liste.length) { d.satirlar.push(...cevapEkle(a.kisi, [d.liste[d.i++]])); kaydet(); ciz(); soz.scrollTop = soz.scrollHeight; if (S.ayar.oku) konus(d.satirlar.slice(-1)); } else ileri(); }); }
    else if (a.tur === "sohbet" || a.tur === "rapor") {
      satirlariYaz(soz, a, d.satirlar); benYaz(soz);
      if (d.bitti) devam(alt); else { yazmaKutusu(alt, a); if (odak || matchMedia("(hover:hover) and (min-width:900px)").matches) { const k = $("#yazi"); k?.focus({ preventScroll: true }); if (odak) try { k.setSelectionRange(sec, sec); } catch {} } }
    }
    else if (a.tur === "dinle") {
      soz.append(el("p", { class: "giris" }, a.giris));
      const L = a.satirlar.map(x => ({ ...dol(x), kim: a.kisi }));
      if (d.acik || !sesVar()) { if (!d.yazildi) { d.yazildi = true; cevapEkle(a.kisi, a.satirlar); kaydet(); } if (!d.acik) soz.append(el("p", { class: "giris" }, "Bu cihazda İtalyanca ses bulunamadı. Konuşmanın yazısı burada.")); satirlariYaz(soz, a, L); devam(alt); }
      else { const cal = y => async () => { if (await konus(L, y)) { S.d.dinle++; kaydet(); ciz(); } };
        alt.append(el("div", { class: "satirlik", style: "margin:0" }, dugme(d.dinle ? "Tekrar dinle" : "Dinle", cal(false), d.dinle < 2 ? "ana" : ""), dugme("Yavaş dinle", cal(true)), dugme("Yazıyı aç", () => { S.d.acik = true; kaydet(); ciz(); }, d.dinle > 1 ? "ana" : ""))); }
    }
    else if (a.tur === "belge") {
      soz.append(el("p", { class: "giris" }, a.giris), el("div", { class: "belge" }, el("h3", { lang: "it" }, a.baslik), a.satirlar.map(x => el("div", { class: "satir" }, italyanca(x.it), trAcik() && el("p", { class: "tr" }, x.tr)))),
        el("div", { class: "arac" }, !S.ayar.tr && dugme(d.acikTr ? "Türkçesini gizle" : "Türkçesi", () => { d.acikTr = !d.acikTr; ciz(); }))); devam(alt);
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
      if (n) { soz.append(el("div", { class: "satir" }, italyanca(n.it), trAcik() && el("p", { class: "tr" }, n.tr)), el("div", { class: "arac" }, sesVar() && dugme("Dinle", () => konus([{ ...n, kim: "teresa" }])), !S.ayar.tr && dugme(d.acikTr ? "Türkçesini gizle" : "Türkçesi", () => { d.acikTr = !d.acikTr; ciz(); }))); }
      soz.append(el("p", { class: "tr" }, `Baktığın eşya: ${d.gezilen.length} / ${Object.keys(a.nesneler).length}. İstediğin zaman devam edebilirsin.`));
      resimBagla("nesne", id => { d.sonuc = id; if (!d.gezilen.includes(id)) { d.gezilen.push(id); gordum(a.nesneler[id].it); } kaydet(); ciz(); }); devam(alt);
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
    soz.append(el("div", { class: "kapak" }, el("h1", { lang: "it" }, "Il colpo"), el("p", {}, "Yazarak oynanan, İtalyanca öğreten bir soygun hikâyesi. Hazır cevap yok: ne diyeceğini sen yazarsın. Hata yapabilirsin, bilmediğin kelimeyi Türkçe yazabilirsin."),
      el("p", {}, "Bir kelimeye dokununca anlamı açılır. Takılırsan “Non capisco” yaz ya da ipucu al."),
      el("p", { class: "ince" }, "Serbest cevaplarını Claude okur ve düzeltir. İlk seferinde izin ister; kullanım kendi Claude hesabından düşer. İzin vermezsen oyun hazır cevaplarla sürer.")));
    const gir = () => { if (!S.basladi) S.basladi = true; ekran = S.biten.includes(S.bolum) && S.sonda ? "son" : "oyun"; KON.hazirla(); basla(); kaydet(); ciz(); };
    if (S.basladi) alt.append(el("div", { class: "satirlik", style: "margin:0" }, dugme("Devam et", gir, "ana"), dugme("Baştan başla", () => sor("Kaydın ve defterin silinip oyun baştan başlayacak.", "Sil ve başla", () => { const ay = S.ayar; S = Oyun.S = yeni(); S.ayar = ay; gir(); })))); else devam(alt, "1. bölüme başla", gir);
  }
  function sonuc(soz, alt) {
    S.sonda = true; resimCiz("afis"); $("#yer").textContent = `${S.bolum}. bölüm bitti`; const C = S.cumle.filter(c => c.b === S.bolum), o = S.olcum[S.bolum] || {}, k = Object.values(S.kelime), kull = new Set();
    soz.append(el("div", { class: "son" }, el("h2", {}, "Artık şunu yapabiliyorsun"), el("ul", {}, B().yapabilirsin.map(y => { const u = C.filter(c => !kull.has(c.t) && y.bul.test(KON.sade(c.t))).sort((a, b) => b.t.length - a.t.length)[0]; if (u) kull.add(u.t); return el("li", {}, y.ne, u && el("q", { lang: "it" }, u.t)); })),
      S.raporlar[S.bolum] && el("p", {}, "Teresa'nın defterindeki sayfan:", el("q", { lang: "it" }, S.raporlar[S.bolum].temiz)),
      el("p", { class: "tr", style: "margin-top:12px" }, `Bu bölümde ${C.length} cümle kurdun, ${k.filter(x => x.k).length} farklı kelime kullandın. Süre: yaklaşık ${Math.max(1, Math.round((o.sure || 0) / 60000))} dakika. Claude'a sorulan: ${o.claude || 0}.`)));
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
    if (sekme === "kelimeler") { const g = {}; for (const w in S.kelime) { const b = SOZ.bak(w); if (!b) continue; const n = b[1].isim, a = n ? SOZ.artikelli(n, n.t === "occhiale") : w; const x = g[a] ??= { a, tr: n ? n.tr : b[1].tr, k: 0, i: !!n }; x.k += S.kelime[w].k || 0; }
      const L = Object.values(g).sort((x, y) => !!y.k - !!x.k || y.i - x.i || x.a.localeCompare(y.a, "it")); const yaz = (f, b) => { const M = L.filter(f); if (M.length) ic.push(el("h3", {}, `${b} (${M.length})`), el("div", { class: "kelimeler" + (f({ k: 1 }) ? " kul" : "") }, M.map(x => el("div", { class: x.k ? "kul" : "" }, el("b", { lang: "it" }, x.a), tr(x.tr))))); };
      yaz(x => x.k, "Kullandım"); yaz(x => !x.k, "Gördüm"); if (!L.length) ic.push(el("p", {}, "Karşılaştığın kelimeler burada birikecek.")); }
    if (sekme === "konular") { for (const b in BOL) for (const id in BOL[b].konular) { const k = BOL[b].konular[id], c = S.konu[id] || {}, f = BOL[b].sahneler.flatMap(s => s.adimlar).filter(a => a.konu === id && adimGecti(a.id)); if (!c.g && !c.k) continue;
      ic.push(el("div", { class: "liste" }, el("b", {}, k.ad), tr(c.k ? `Kullandım: ${c.ornek}` : `Gördüm: ${k.ornek}`), f.map(a => el("details", {}, el("summary", { style: "min-height:44px;padding:10px 0;cursor:pointer" }, a.baslik), kart(a))))); } if (!ic.length) ic.push(el("p", {}, "Öğrendiğin konular burada görünecek.")); }
    if (sekme === "notlar") { const son = S.notlar.slice().reverse(); ic.push(...son.map(n => el("div", { class: "liste" }, n.t, tr(`${n.b}. bölüm`)))); for (const b in S.raporlar) ic.push(el("div", { class: "liste" }, el("span", { lang: "it" }, S.raporlar[b].temiz), tr(`Teresa'nın defteri, ${b}. bölüm`))); if (!ic.length) ic.push(el("p", {}, "Hikâyede öğrendiklerin buraya yazılacak.")); }
    if (sekme === "gecmis") { ic.push(...S.gecmis.slice(-60).map(g => el("div", { class: "liste" }, el("b", {}, (g.kim === "ben" ? "Sen" : KISI[g.kim].ad) + ": "), el("span", { lang: "it" }, g.it), g.tr && tr(g.tr)))); if (!ic.length) ic.push(el("p", {}, "Henüz konuşma yok.")); }
    if (sekme === "plan") ic.push(...S.plan.map(x => el("div", { class: "liste", lang: "it" }, x.t || x))); if (sekme === "yalan") ic.push(...S.yalan.map(x => el("div", { class: "liste", lang: "it" }, x.t || x)));
    pano("Defter", el("div", { class: "sekme" }, Object.keys(S1).map(k => el("button", { type: "button", class: "kucuk", "aria-pressed": k === sekme, onclick: () => defter(k) }, S1[k]))), ic);
  }
  function adimGecti(id) { const L = Object.values(BOL).flatMap(b => b.sahneler.flatMap(s => s.adimlar.map(a => b.no + a.id))); const i = L.findIndex(x => x.slice(1) === id), j = L.indexOf(S.bolum + S.adim); return i < j || S.biten.includes(+L[i][0]); }
  function ayarlar() {
    const kutu = (k, t) => el("label", { class: "ayar" }, el("input", { type: "checkbox", id: "a-" + k, checked: S.ayar[k], onchange: e => { S.ayar[k] = e.target.checked; kaydet(); ciz(); } }), t);
    pano("Ayarlar", kutu("tr", "Türkçe çeviriyi hep göster"), sesVar() ? kutu("oku", "Replikleri kendiliğinden seslendir") : el("p", { class: "tr" }, "Bu cihazda İtalyanca ses bulunamadı."), el("p", { class: "tr", style: "margin:10px 0" }, "Oyun her mesajından sonra kendiliğinden kaydedilir."), ekran !== "kapak" && dugme("Kapağa dön", () => { panoKapat(); ekran = "kapak"; ciz(); }));
  }
  $("#d-defter").onclick = () => defter(); $("#d-ayar").onclick = ayarlar; $("#perde").onclick = e => { if (e.target.id === "perde") panoKapat(); };
  addEventListener("keydown", e => { if (e.key === "Escape") { if (!$("#perde").hidden) { e.preventDefault(); panoKapat(); } else if (!$("#kelime").hidden) { e.preventDefault(); kapatKelime(); } }
    if (e.key === "Tab" && !$("#perde").hidden) { const f = [...$("#pano").querySelectorAll("button,input,summary")], i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } } });

  const k = yerelOku(); if (k) S = Oyun.S = birlestir(k);
  ciz(); sesHazirla(); dbBagla();
}
