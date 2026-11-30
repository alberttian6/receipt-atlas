"use strict";
(() => {
    var b = { paddle: ["assets/dist-CFvouG0d.js", "assets/ort.wasm.bundle.min-bFFpZPN5.js"], tess: ["assets/atlas-v3.js", "assets/index-4Pd57STs.js"] };
    var u = ["./", "index.html", "assets/atlas-v3.js", "assets/atlas-v3.css", "assets/excel-v3.js", "icon-192.png", "icon-512.png", "icon.svg", "manifest.webmanifest"];
    var S = { generatedAt: "2026-11-29T17:22:41.307Z", assets: [{ path: "ocr/ort/ort-wasm-simd-threaded.mjs", pack: "paddle", type: "text/javascript", parts: [{ pkg: "onnxruntime-web", ver: "1.31.1", file: "dist/ort-wasm-simd-threaded.mjs", size: 24738, sha256: "30ed0b5cd1182ede931fea448afb567d4dc705ec957af09f108a2be5f770dac3" }] }, { path: "ocr/ort/ort-wasm-simd-threaded.wasm", pack: "paddle", type: "application/wasm", parts: [{ pkg: "onnxruntime-web", ver: "1.31.1", file: "dist/ort-wasm-simd-threaded.wasm", size: 14848852, sha256: "4b884c203b0fa48d057be3332c65513ff85aa3c5bddd6946acc0fab7ecda001d" }] }, { path: "ocr/paddle/PP-OCRv5_mobile_det.tar", pack: "paddle", type: "application/x-tar", parts: [{ pkg: "pdfmarkdown-ppocrv5-models", ver: "1.0.0", file: "detection/PP-OCRv5_mobile_det_infer.ort", size: 4896928, sha256: "30acfc4e21f2a23669d01a75aaeb92190f96874613108a0f7086bed264420abc" }], build: "paddle-det" }, { path: "ocr/paddle/PP-OCRv5_mobile_rec.tar", pack: "paddle", type: "application/x-tar", parts: [{ pkg: "pdfmarkdown-ppocrv5-models", ver: "1.0.0", file: "recognition/PP-OCRv5_mobile_rec_infer.onnx", size: 16559278, sha256: "d253c3cbee6e507828a5271a30ab0ec8ae7c2a99d0cc8e6f844fe380809d22b3" }, { pkg: "pdfmarkdown-ppocrv5-models", ver: "1.0.0", file: "recognition/ppocrv5_dict.txt", size: 74014, sha256: "9dfc80c50b6cb07399a47a7cf25d11db475fb4ad0e1fc96b2eff6467c8166ff3" }], build: "paddle-rec" }, { path: "ocr/tess-js/worker.min.js", pack: "tess", type: "text/javascript", parts: [{ pkg: "tesseract.js", ver: "7.0.0", file: "dist/worker.min.js", size: 111307, sha256: "576b7df7e3393e137e51849357c9adb53fe7ac1bb69bfa06cf3d61520f182c6d" }] }, { path: "ocr/tess-core/tesseract-core-lstm.wasm.js", pack: "tess", type: "text/javascript", parts: [{ pkg: "tesseract.js-core", ver: "7.0.0", file: "tesseract-core-lstm.wasm.js", size: 3896484, sha256: "eef5f8b2f8e20e150680b20adaec4a60babafee3adbe8a94583c81fee46e8680" }] }, { path: "ocr/tess-core/tesseract-core-simd-lstm.wasm.js", pack: "tess", type: "text/javascript", parts: [{ pkg: "tesseract.js-core", ver: "7.0.0", file: "tesseract-core-simd-lstm.wasm.js", size: 3899472, sha256: "c58b46a4c796c0b8afccf77591d5b875b6896b45d402bbce8caa6f5362447b38" }] }, { path: "ocr/tess-core/tesseract-core-relaxedsimd-lstm.wasm.js", pack: "tess", type: "text/javascript", parts: [{ pkg: "tesseract.js-core", ver: "7.0.0", file: "tesseract-core-relaxedsimd-lstm.wasm.js", size: 3905767, sha256: "861a536cf9ef8e63cb644d57bab39c388f37f7d6b6f60024b741c5f6b39a59b3" }] }, { path: "ocr/tess-lang/kor.traineddata.gz", pack: "tess", type: "application/gzip", parts: [{ pkg: "@tesseract.js-data/kor", ver: "1.0.0", file: "4.0.0_best_int/kor.traineddata.gz", size: 1572336, sha256: "78c21276ab14c9bb734d83be1055d9fe5469a4e7e977c51ad385be5737e61126" }] }, { path: "ocr/tess-lang/tha.traineddata.gz", pack: "tess", type: "application/gzip", parts: [{ pkg: "@tesseract.js-data/tha", ver: "1.0.0", file: "4.0.0_best_int/tha.traineddata.gz", size: 896631, sha256: "4550a5505184d1b79cf10416d5b19e643001d95411d5e717954dd26feef3ae74" }] }, { path: "ocr/tess-lang/vie.traineddata.gz", pack: "tess", type: "application/gzip", parts: [{ pkg: "@tesseract.js-data/vie", ver: "1.0.0", file: "4.0.0_best_int/vie.traineddata.gz", size: 1423003, sha256: "2284f610f262a1b19ec8df9f196b9ff6ce38ddb4a66329e998941df4b8961c8d" }] }, { path: "ocr/tess-lang/rus.traineddata.gz", pack: "tess", type: "application/gzip", parts: [{ pkg: "@tesseract.js-data/rus", ver: "1.0.0", file: "4.0.0_best_int/rus.traineddata.gz", size: 2679598, sha256: "f51f5edc992249ff9b70a227b22f242dfa47b2b1bbc7ae0ea74908640c101f6a" }] }, { path: "ocr/tess-lang/ell.traineddata.gz", pack: "tess", type: "application/gzip", parts: [{ pkg: "@tesseract.js-data/ell", ver: "1.0.0", file: "4.0.0_best_int/ell.traineddata.gz", size: 1324749, sha256: "e8a293abb398ec479176c1575aef24e2bacb0611c713f3fa996f97f0cd996fb3" }] }] };
    var m = S.assets;
    var $ = [{ name: "npmmirror", url: e => `https://registry.npmmirror.com/${e.pkg}/${e.ver}/files/${e.file}` }, { name: "jsdelivr", url: e => `https://cdn.jsdelivr.net/npm/${e.pkg}@${e.ver}/${e.file}` }, { name: "unpkg", url: e => `https://unpkg.com/${e.pkg}@${e.ver}/${e.file}` }], g = "ocr-parts-v1", h = "ocr-assets-v1";
    async function x(e) { let t = await crypto.subtle.digest("SHA-256", e); return Array.from(new Uint8Array(t), r => r.toString(16).padStart(2, "0")).join(""); }
    async function D(e, t, r) { if (!e.body) {
        let i = new Uint8Array(await e.arrayBuffer());
        return r(i.length), i;
    } let n = e.body.getReader(), a = [], s = 0; for (;;) {
        let { done: i, value: p } = await n.read();
        if (i)
            break;
        if (a.push(p), s += p.length, r(p.length), s > t * 2 + 1e6)
            throw new Error("\u6587\u4EF6\u6BD4\u9884\u671F\u5927\u592A\u591A");
    } let c = new Uint8Array(s), o = 0; for (let i of a)
        c.set(i, o), o += i.length; return c; }
    var R = e => `https://ocr-parts.invalid/${e.pkg}@${e.ver}/${e.file}`, z = null;
    function H() { return z ?? (z = (async () => { try {
        if (typeof caches > "u")
            throw new Error("no caches");
        let e = await caches.open(g);
        return { async get(t) { let r = await e.match(t); return r ? new Uint8Array(await r.arrayBuffer()) : null; }, async put(t, r) { await e.put(t, new Response(r)); } };
    }
    catch {
        if (typeof indexedDB > "u")
            return null;
        let e = await new Promise((r, n) => { let a = indexedDB.open("ra-ocr-parts", 1); a.onupgradeneeded = () => a.result.createObjectStore("p"), a.onsuccess = () => r(a.result), a.onerror = () => n(a.error); }).catch(() => null);
        if (!e)
            return null;
        let t = (r, n) => new Promise((a, s) => { let c = n(e.transaction("p", r).objectStore("p")); c.onsuccess = () => a(c.result), c.onerror = () => s(c.error); });
        return { async get(r) { let n = await t("readonly", a => a.get(r)); return n instanceof Uint8Array ? n : n instanceof ArrayBuffer ? new Uint8Array(n) : null; }, async put(r, n) { await t("readwrite", a => a.put(n, r)); } };
    } })()); }
    async function E(e, t, r = {}) { let n = await H(), a = await n?.get(R(e)).catch(() => null); if (a) {
        let o = a;
        if (await x(o) === e.sha256)
            return t(o.length), o;
    } let s = [], c = [...r.localUrl ? [{ name: "local", u: r.localUrl }] : [], ...$.map(o => ({ name: o.name, u: o.url(e) }))]; for (let { name: o, u: i } of c) {
        let p = 0;
        try {
            let d = await fetch(i, { mode: "cors", credentials: "omit", cache: "no-store" });
            if (!d.ok)
                throw new Error(`HTTP ${d.status}`);
            let l = await D(d, e.size, A => { p += A, t(A); });
            if (l.length !== e.size || await x(l) !== e.sha256)
                throw new Error("\u6821\u9A8C\u503C\u4E0D\u7B26");
            return await n?.put(R(e), l).catch(() => { }), l;
        }
        catch (d) {
            p && t(-p), s.push(`${o}: ${d.message}`);
        }
    } throw new Error(`\u4E0B\u8F7D ${e.file} \u5931\u8D25\uFF08${s.join("\uFF1B")}\uFF09`); }
    function N(e, t) { let r = new Uint8Array(512), n = new TextEncoder, a = (o, i, p) => r.set(n.encode(o).slice(0, p), i), s = (o, i) => o.toString(8).padStart(i - 1, "0") + "\0"; a(e, 0, 100), a(s(420, 8), 100, 8), a(s(0, 8), 108, 8), a(s(0, 8), 116, 8), a(s(t, 12), 124, 12), a(s(0, 12), 136, 12), a("        ", 148, 8), a("0", 156, 1), a("ustar\0", 257, 6), a("00", 263, 2); let c = 0; for (let o of r)
        c += o; return a(c.toString(8).padStart(6, "0") + "\0 ", 148, 8), r; }
    function U(e) { let t = []; for (let s of e) {
        t.push(N(s.name, s.data.length), s.data);
        let c = (512 - s.data.length % 512) % 512;
        c && t.push(new Uint8Array(c));
    } t.push(new Uint8Array(1024)); let r = t.reduce((s, c) => s + c.length, 0), n = new Uint8Array(r), a = 0; for (let s of t)
        n.set(s, a), a += s.length; return n; }
    var I = `Global:
  model_name: PP-OCRv5_mobile_det
PreProcess:
  transform_ops:
  - DetResizeForTest:
      resize_long: 960
  - NormalizeImage:
      mean: [0.485, 0.456, 0.406]
      scale: 1./255.
      std: [0.229, 0.224, 0.225]
PostProcess:
  name: DBPostProcess
  thresh: 0.3
  box_thresh: 0.6
  max_candidates: 1000
  unclip_ratio: 1.5
`;
    function M(e) {
        let t = new TextDecoder().decode(e).split(`
`).map(r => r.replace(/\r$/, "")).filter(r => r !== "");
        return JSON.stringify({ Global: { model_name: "PP-OCRv5_mobile_rec" }, PreProcess: { transform_ops: [{ RecResizeImg: { image_shape: [3, 48, 320] } }] }, PostProcess: { name: "CTCLabelDecode", character_dict: t } });
    }
    async function j(e, t, r) { if (!e.build)
        return E(e.parts[0], t, { localUrl: r ? r + e.path : null }); if (r)
        try {
            let s = await fetch(r + e.path, { cache: "no-store" });
            if (s.ok) {
                let c = new Uint8Array(await s.arrayBuffer());
                if (c.length > 1024)
                    return t(e.parts.reduce((o, i) => o + i.size, 0)), c;
            }
        }
        catch { } let n = []; for (let s of e.parts)
        n.push(await E(s, t)); let a = new TextEncoder; return e.build === "paddle-det" ? U([{ name: "PP-OCRv5_mobile_det/inference.onnx", data: n[0] }, { name: "PP-OCRv5_mobile_det/inference.yml", data: a.encode(I) }]) : U([{ name: "PP-OCRv5_mobile_rec/inference.onnx", data: n[0] }, { name: "PP-OCRv5_mobile_rec/inference.yml", data: a.encode(M(n[1])) }]); }
    var k = "runtime-v3-012", v = "shell-v3-012", P = new URL(self.registration.scope), f = e => new URL(e, P).href, B = new Map(m.map(e => [f(e.path), e]));
    self.addEventListener("install", e => { e.waitUntil(caches.open(v).then(t => t.addAll(u.map(f))).then(() => self.skipWaiting())); });
    self.addEventListener("activate", e => { e.waitUntil((async () => { for (let t of await caches.keys())
        (t.startsWith("shell-") && t !== v || t.startsWith("runtime-") && t !== k) && await caches.delete(t); await self.clients.claim(); })()); });
    async function w(e) { for (let t of await self.clients.matchAll({ includeUncontrolled: !0 }))
        t.postMessage(e); }
    var y = new Map;
    async function C(e) { let t = f(e.path), r = await caches.open(h), n = await r.match(t); if (n)
        return n; let a = y.get(t); return a || (a = (async () => { let s = 0, c = 0, o = e.parts.reduce((d, l) => d + l.size, 0), i = await j(e, d => { c += d; let l = Date.now(); l - s > 200 && (s = l, w({ type: "asset-progress", path: e.path, pack: e.pack, loaded: c, total: o })); }, P.href), p = new Response(i, { headers: { "Content-Type": e.type, "Content-Length": String(i.length) } }); return await r.put(t, p.clone()), w({ type: "asset-done", path: e.path, pack: e.pack, loaded: o, total: o }), p; })(), y.set(t, a), a.catch(s => { w({ type: "asset-error", path: e.path, pack: e.pack, message: String(s.message ?? s) }); }).finally(() => y.delete(t))), (await a).clone(); }
    async function W() { var a; let e = await caches.open(v), t = await caches.open(h), r = new Set((await t.keys()).map(s => s.url)), n = {}; for (let s of m) {
        let c = n[a = s.pack] ?? (n[a] = { done: 0, total: 0, bytesDone: 0, bytesTotal: 0 }), o = s.parts.reduce((i, p) => i + p.size, 0);
        c.total++, c.bytesTotal += o, r.has(f(s.path)) && (c.done++, c.bytesDone += o);
    }
        const runtime = await caches.open(k);
        for (const [pack, files] of Object.entries(b)) {
            const hits = await Promise.all(files.map(path => runtime.match(f(path))));
            n[pack].total += files.length;
            n[pack].done += hits.filter(Boolean).length;
        }
        return { shell: (await Promise.all(u.map(path => e.match(f(path))))).every(Boolean), packs: n, version: "v3-012" };
    }
    self.addEventListener("message", e => { let t = e.ports[0], r = e.data; if (r === "status" && e.waitUntil(W().then(n => t?.postMessage(n))), typeof r == "string" && r.startsWith("prefetch:")) {
        let n = r.slice(9);
        e.waitUntil((async () => { try {
            let a = await caches.open(k);
            for (let s of b[n] ?? [])
                if (!await a.match(f(s))) {
                    let c = await fetch(f(s));
                    if (!c.ok) throw new Error(`无法缓存 ${s}（HTTP ${c.status}）`);
                    await a.put(f(s), c);
                }
            for (let s of m)
                s.pack === n && await C(s);
            t?.postMessage({ ok: !0 });
        }
        catch (a) {
            t?.postMessage({ ok: !1, message: String(a.message ?? a) });
        } })());
    } r === "clear-ocr" && e.waitUntil(Promise.all([caches.delete(h), caches.delete(g)]).then(() => t?.postMessage({ ok: !0 }))); });
    function _(e) { if (!e || e.status === 0 || e.type === "opaque")
        return e; let t = new Headers(e.headers); return t.set("Cross-Origin-Opener-Policy", "same-origin"), t.set("Cross-Origin-Embedder-Policy", "require-corp"), t.set("Cross-Origin-Resource-Policy", "same-origin"), new Response(e.body, { status: e.status, statusText: e.statusText, headers: t }); }
    self.addEventListener("fetch", e => { let t = e.request, r = new URL(t.url); if (t.method !== "GET" || r.origin !== P.origin)
        return; let n = r.origin + r.pathname; e.respondWith((async () => { let a = B.get(n); if (a)
        try {
            return _(await C(a));
        }
        catch (c) {
            return new Response(String(c.message ?? c), { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
        } let s = await caches.match(n, { ignoreSearch: !0 }); if (!s && t.mode === "navigate" && (s = await caches.match(f("index.html"))), s)
        return _(s); try {
        let c = await fetch(t);
        return c.ok && r.pathname.includes("/assets/") && await (await caches.open(k)).put(n, c.clone()), _(c);
    }
    catch {
        return new Response("\u79BB\u7EBF\uFF0C\u4E14\u8FD9\u4E2A\u6587\u4EF6\u8FD8\u6CA1\u6709\u7F13\u5B58", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
    } })()); });
})();
