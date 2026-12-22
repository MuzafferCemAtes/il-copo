/* node test/oyna.js [ekran-klasörü] [yedek|claude|bozuk|limit] — bölümü telefon boyutunda baştan sona oynar: Claude yokken, sahte Claude ile ve bozuk cevapla. */
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path"), K = path.join(__dirname, "../oyun"), CIK = process.argv[2];
const tur = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sahte = kip => { window.cagri = 0; const depo = {}; window.claude = { use: async n => {
  if (n === "sample") { const f = async () => ({ text: "" }); f.json = async p => { window.cagri++; window.sonIstem = p; if (kip === "limit") throw { code: "rate_limited" }; if (kip === "bozuk" && window.cagri % 2) throw { code: "invalid_json" };
    await new Promise(r => setTimeout(r, 30)); const h = JSON.parse(p.match(/Açık hedefler: (\[.*\])/)[1]); return { anlasildi: true, replik: "Ah, capisco!", ceviri: "Ha, anlıyorum!", hedefler: [h[0].id, "uydurma"], guven: 9, gercekler: { sehir: "İzmir", sir: "x" }, temiz: "Sono Cem.", duzeltmeler: [{ yanlis: "x", dogru: "y", neden: "<b>z</b>" }] }; }; return f; }
  if (n === "user") return { id: async () => "u1" }; if (n === "db") return { doc: y => ({ get: async () => ({ exists: y in depo, data: () => depo[y], metadata: {} }), set: async v => { depo[y] = v; window.dbYazi = (window.dbYazi || 0) + 1; } }) }; return null; } }; };
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(K, q.url === "/" ? "index.html" : q.url.split("?")[0]); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": tur[path.extname(f)] }); r.end(fs.readFileSync(f)); }).listen(0); const U = "http://localhost:" + srv.address().port;
  const b = await chromium.launch(); let sorun = 0;
  for (const [ad, kip, en, boy] of [["yedek", null, 390, 760], ["claude", "iyi", 390, 760], ["bozuk", "bozuk", 390, 760], ["limit", "limit", 1280, 800]].filter(x => !process.argv[3] || x[0] === process.argv[3])) {
    const c = await b.newContext({ viewport: { width: en, height: boy } }), s = await c.newPage(), H = []; s.setDefaultTimeout(4000); await s.route(/fonts\.g/, r => CIK ? r.continue() : r.abort()); s.on("pageerror", e => H.push(e.message)); s.on("console", m => m.type() === "error" && !/ERR_|Failed to load/.test(m.text()) && H.push(m.text()));
    if (kip) await s.addInitScript(sahte, kip); await s.goto(U); await s.waitForTimeout(300);
    const gor = async n => { if (CIK) await s.screenshot({ path: `${CIK}/${ad}-${n}.png` }); }; await gor("00"); let i = 0, onceki = "", ayni = 0, yaz = 0; const goruldu = new Set();
    for (; i < 170; i++) {
      const d = await s.evaluate(() => ({ id: Oyun.S.adim, d: Oyun.S.d.tamam.length, son: !!document.querySelector(".son"), kutu: !!document.querySelector("#yazi:not([disabled])"), yer: !!document.querySelector(".yerler"), tasma: document.documentElement.scrollWidth > innerWidth || document.querySelector("#soz").scrollWidth > document.querySelector("#soz").clientWidth + 1 }));
      if (d.tasma) H.push("yatay taşma " + d.id); if (d.son) break; if (!goruldu.has(d.id + d.d)) { goruldu.add(d.id + d.d); await gor(String(goruldu.size).padStart(2, "0") + "-" + d.id); }
      if (d.id === "u2" && !goruldu.has("yenile")) { goruldu.add("yenile"); await s.reload(); await s.waitForTimeout(200); await s.click("button:text-is('Devam et')"); const y = await s.evaluate(() => Oyun.S.adim); if (y !== "u2") H.push("yenileme kaydı bozdu: " + y); continue; }
      if (await s.$("button:text-is('Tekrar dene')")) { if ((await s.inputValue("#yazi")).length < 1) H.push("yazı silindi"); goruldu.has("tk") ? await s.click("button:text-is('Hazır cevapla devam et')") : (goruldu.add("tk"), await gor("tekrar"), await s.click("button:text-is('Tekrar dene')")); await s.waitForTimeout(80); continue; }
      if (d.yer) { await s.click(d.id === "m3" && !goruldu.has("pina") ? (goruldu.add("pina"), "text=Una signora") : d.id === "m3" ? "text=Bar Centrale" : "text=La porta rossa"); continue; }
      if (d.kutu) { const k = d.id + d.d; yaz++; const orn = await s.evaluate(() => { const S = Oyun.S, a = Oyun.bolumler[1].sahneler.flatMap(x => x.adimlar).find(x => x.id === S.adim); return a.hedefler.find(h => !S.d.tamam.includes(h.id)).ipucu[2]; });
        if (k === "o30" && !goruldu.has("bos")) { goruldu.add("bos"); await s.click("#alt .kutu .ana"); await s.click("#kelime >> text=Kapat").catch(() => {}); await s.click("button:text-is('Non capisco')"); await gor("noncapisco"); await s.fill("#yazi", "come si dice havlu"); await s.press("#yazi", "Enter"); await s.fill("#yazi", "<img src=x onerror=alert(1)> qwerty zxcv"); await s.press("#yazi", "Enter"); await s.waitForTimeout(100); await gor("anlamadi"); continue; }
        await s.fill("#yazi", k === "o30" ? "cem" : k === "o32" ? "si, ho un valigia" : k === "d60" ? "non c'e un havlu" : orn); await s.click("#alt .kutu .ana"); await s.waitForTimeout(80); continue; }
      const t = await s.$("button:text-is('Açıklamayı göster')") || await s.$("button:text-is('Yazıyı aç')") || await s.$("#alt .ana"); if (!t) { if (++ayni > 20) { H.push("takıldı " + d.id); break; } await s.waitForTimeout(50); continue; } await t.click();
    }
    await gor("99"); if (!await s.$(".son")) { console.log(ad, "BİTMEDİ", await s.evaluate(() => Oyun.S.adim), i, H); sorun++; await c.close(); continue; } await s.click("button:text-is('Deftere bak')"); await gor("defter"); for (const x of ["Konular", "Notlar", "Konuşmalar"]) await s.click(`.sekme >> text=${x}`);
    const o = await s.evaluate(() => ({ ad: Oyun.S.ad, sehir: Oyun.S.gercek.sehir, olcum: Oyun.S.olcum[1], cumle: Oyun.S.cumle.length, not: Oyun.S.notlar.length, cagri: window.cagri, db: window.dbYazi, bayrak: Oyun.S.bayrak }));
    console.log(ad, "yazma:", yaz, JSON.stringify(o), H.length ? "SORUN " + JSON.stringify([...new Set(H)]) : "tamam"); sorun += H.length; await c.close();
  }
  await b.close(); srv.close(); process.exitCode = sorun ? 1 : 0;
})();
