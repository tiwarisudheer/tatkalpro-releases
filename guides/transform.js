// Runs on https://tatkalpro-guides.netlify.app (same origin as the live pages).
// Builds the v1.0.15 guide files and returns {text:{path:html}, b64:{path:dataURL}}.
window.tpBuildGuides = async function () {
  const P = window.TP_PATCH;
  const get = async p => (await (await fetch(p, {cache: "no-store"})).text())
      .replace(/<!-- This site is hosted on Netlify[\s\S]*?-->\n?/, "");
  const pull = html => { const imgs = [];
    const sk = html.replace(/data:([a-z\/+]+);base64,[A-Za-z0-9+\/=]+/g, m => { imgs.push(m); return "__IMG_" + (imgs.length - 1) + "__"; });
    return {sk, imgs}; };
  const dataBlock = sk => { const key = "const DATA = "; const a = sk.indexOf(key); const b = sk.indexOf("\n};", a);
    if (a < 0 || b < 0) throw "DATA block not found";
    const DATA = (new Function("return " + sk.slice(a + key.length, b + 2)))();
    return {DATA, a, end: b + 3}; };
  const swapData = (sk, d, DATA) => sk.slice(0, d.a) + "const DATA = " + JSON.stringify(DATA, null, 1) + ";" + sk.slice(d.end);
  const must = (cond, msg) => { if (!cond) throw msg; };
  const LANGS = ["hi","en","bn","te","mr","ta","gu","kn","ml","pa","ur","or","as"];
  const out = {text: {}, b64: {}};

  // ── Home ──
  const home = pull(await get("/"));
  out.b64["/img/logo.png"] = home.imgs[0];
  let h = home.sk.replace("__IMG_0__", "/img/logo.png");
  must(h.includes('class="footer"'), "home footer");
  h = h.replace('<div class="footer">', '<div class="footer">Updated for <b>TatkalPro v1.0.15</b> &nbsp;·&nbsp; ');
  out.text["/index.html"] = h;

  // ── Installation guide ──
  const ins = pull(await get("/install-guide.html"));
  let s = ins.sk.replace(/__IMG_[012]__/g, "/img/logo.png");
  const oldMapA = s.indexOf("const IMG = {"), oldMapB = s.indexOf("};", oldMapA) + 2;
  must(oldMapA > 0, "install IMG map");
  const keep = {5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11, 11: 12};
  const names = {5: "install-05-smartscreen", 6: "install-06-run-anyway", 7: "install-07-location", 8: "install-08-folder-exists",
                 9: "install-09-start-menu", 10: "install-10-shortcuts", 11: "install-11-ready"};
  const map = {1: "/img/install-01-website.png", 2: "/img/install-02-download.png", 14: "/img/app-license.png"};
  for (const k in keep) { map[k] = "/img/" + names[k] + ".png"; out.b64[map[k]] = ins.imgs[keep[k]]; }
  s = s.slice(0, oldMapA) + "const IMG = " + JSON.stringify(map) + ";" + s.slice(oldMapB);
  const di = dataBlock(s);
  for (const l of LANGS) {
    const st = di.DATA[l].steps; must(st.length === 15, "install steps " + l);
    st[1].b = st[1].b.split("Download Free Trial (5 runs)").join("Download free trial");
    st[2].b = st[2].b.split("TatkalPro_Setup_v1.0.2.exe").join("TatkalPro_Setup.exe");
    st[12] = P.INSTALL[l].s13; st[13] = P.INSTALL[l].s14;
  }
  s = swapData(s, di, di.DATA);
  must(!s.includes("v1.0.2") && !s.includes("__IMG_"), "install leftovers");
  out.text["/install-guide.html"] = s;

  // ── How-to guide ──
  const how = pull(await get("/how-to-use.html"));
  let t = how.sk.replace(/__IMG_[012]__/g, "/img/logo.png");
  const mA = t.indexOf("const IMG = {"), mB = t.indexOf("};", t.indexOf("const BONUS_IMG", mA)) + 2;
  must(mA > 0 && mB > mA, "howto IMG maps");
  t = t.slice(0, mA) +
    "const IMG = " + JSON.stringify({1: "/img/app-license.png", 3: "/img/app-journey.png", 4: "/img/app-passengers.png",
      5: "/img/app-payment.png", 7: "/img/app-route-check.png", 8: "/img/app-start-booking.png",
      9: "/img/app-agent-asks.png", 10: "/img/app-history.png"}) + ";\n" +
    "const BONUS_IMG = " + JSON.stringify({train: "/img/app-train-scout.png"}) + ";" + t.slice(mB);
  const dh = dataBlock(t);
  for (const l of LANGS) Object.assign(dh.DATA[l], P.HOWTO[l]);
  for (const l of LANGS) dh.DATA[l].steps[7].note = P.STEP8_NOTE[l];
  t = swapData(t, dh, dh.DATA);
  const line = '<div class="timing-line">${d.timingNonAc}</div>';
  must(t.includes(line), "timing renderer");
  t = t.replace(line, line + '\n          <div class="timing-line">${d.timingGen}</div>');
  must(!/Validate Train|Launch\\" tab|START BOOKING AGENT|__IMG_/.test(t), "howto leftovers");
  out.text["/how-to-use.html"] = t;
  return out;
};
