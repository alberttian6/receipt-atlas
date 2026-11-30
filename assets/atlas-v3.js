(function () { const t = document.createElement("link").relList; if (t && t.supports && t.supports("modulepreload"))
    return; for (const i of document.querySelectorAll('link[rel="modulepreload"]'))
    r(i); new MutationObserver(i => { for (const s of i)
    if (s.type === "childList")
        for (const o of s.addedNodes)
            o.tagName === "LINK" && o.rel === "modulepreload" && r(o); }).observe(document, { childList: !0, subtree: !0 }); function n(i) { const s = {}; return i.integrity && (s.integrity = i.integrity), i.referrerPolicy && (s.referrerPolicy = i.referrerPolicy), i.crossOrigin === "use-credentials" ? s.credentials = "include" : i.crossOrigin === "anonymous" ? s.credentials = "omit" : s.credentials = "same-origin", s; } function r(i) { if (i.ep)
    return; i.ep = !0; const s = n(i); fetch(i.href, s); } })();
var xs, Xe, cl, Qn, Rc, ul, ll, dl, ma, No, Mo, fl, Gr = {}, hl = [], Bh = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, Ss = Array.isArray;
function yn(e, t) { for (var n in t)
    e[n] = t[n]; return e; }
function ga(e) { e && e.parentNode && e.parentNode.removeChild(e); }
function jh(e, t, n) { var r, i, s, o = {}; for (s in t)
    s == "key" ? r = t[s] : s == "ref" ? i = t[s] : o[s] = t[s]; if (arguments.length > 2 && (o.children = arguments.length > 3 ? xs.call(arguments, 2) : n), typeof e == "function" && e.defaultProps != null)
    for (s in e.defaultProps)
        o[s] === void 0 && (o[s] = e.defaultProps[s]); return Ki(e, o, r, i, null); }
function Ki(e, t, n, r, i) { var s = { type: e, props: t, key: n, ref: r, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: i ?? ++cl, __i: -1, __u: 0 }; return i == null && Xe.vnode != null && Xe.vnode(s), s; }
function _n(e) { return e.children; }
function Wi(e, t) { this.props = e, this.context = t; }
function gr(e, t) { if (t == null)
    return e.__ ? gr(e.__, e.__i + 1) : null; for (var n; t < e.__k.length; t++)
    if ((n = e.__k[t]) != null && n.__e != null)
        return n.__e; return typeof e.type == "function" ? gr(e) : null; }
function pl(e) { var t, n; if ((e = e.__) != null && e.__c != null) {
    for (e.__e = e.__c.base = null, t = 0; t < e.__k.length; t++)
        if ((n = e.__k[t]) != null && n.__e != null) {
            e.__e = e.__c.base = n.__e;
            break;
        }
    return pl(e);
} }
function Bo(e) { (!e.__d && (e.__d = !0) && Qn.push(e) && !ts.__r++ || Rc != Xe.debounceRendering) && ((Rc = Xe.debounceRendering) || ul)(ts); }
function ts() { for (var e, t, n, r, i, s, o, a = 1; Qn.length;)
    Qn.length > a && Qn.sort(ll), e = Qn.shift(), a = Qn.length, e.__d && (n = void 0, r = void 0, i = (r = (t = e).__v).__e, s = [], o = [], t.__P && ((n = yn({}, r)).__v = r.__v + 1, Xe.vnode && Xe.vnode(n), va(t.__P, n, r, t.__n, t.__P.namespaceURI, 32 & r.__u ? [i] : null, s, i ?? gr(r), !!(32 & r.__u), o), n.__v = r.__v, n.__.__k[n.__i] = n, vl(s, n, o), r.__e = r.__ = null, n.__e != i && pl(n))); ts.__r = 0; }
function ml(e, t, n, r, i, s, o, a, c, d, f) { var p, g, m, b, y, w, _, k = r && r.__k || hl, S = t.length; for (c = Fh(n, t, k, c, S), p = 0; p < S; p++)
    (m = n.__k[p]) != null && (g = m.__i == -1 ? Gr : k[m.__i] || Gr, m.__i = p, w = va(e, m, g, i, s, o, a, c, d, f), b = m.__e, m.ref && g.ref != m.ref && (g.ref && ya(g.ref, null, m), f.push(m.ref, m.__c || b, m)), y == null && b != null && (y = b), (_ = !!(4 & m.__u)) || g.__k === m.__k ? c = gl(m, c, e, _) : typeof m.type == "function" && w !== void 0 ? c = w : b && (c = b.nextSibling), m.__u &= -7); return n.__e = y, c; }
function Fh(e, t, n, r, i) { var s, o, a, c, d, f = n.length, p = f, g = 0; for (e.__k = new Array(i), s = 0; s < i; s++)
    (o = t[s]) != null && typeof o != "boolean" && typeof o != "function" ? (c = s + g, (o = e.__k[s] = typeof o == "string" || typeof o == "number" || typeof o == "bigint" || o.constructor == String ? Ki(null, o, null, null, null) : Ss(o) ? Ki(_n, { children: o }, null, null, null) : o.constructor == null && o.__b > 0 ? Ki(o.type, o.props, o.key, o.ref ? o.ref : null, o.__v) : o).__ = e, o.__b = e.__b + 1, a = null, (d = o.__i = Uh(o, n, c, p)) != -1 && (p--, (a = n[d]) && (a.__u |= 2)), a == null || a.__v == null ? (d == -1 && (i > f ? g-- : i < f && g++), typeof o.type != "function" && (o.__u |= 4)) : d != c && (d == c - 1 ? g-- : d == c + 1 ? g++ : (d > c ? g-- : g++, o.__u |= 4))) : e.__k[s] = null; if (p)
    for (s = 0; s < f; s++)
        (a = n[s]) != null && (2 & a.__u) == 0 && (a.__e == r && (r = gr(a)), _l(a, a)); return r; }
function gl(e, t, n, r) { var i, s; if (typeof e.type == "function") {
    for (i = e.__k, s = 0; i && s < i.length; s++)
        i[s] && (i[s].__ = e, t = gl(i[s], t, n, r));
    return t;
} e.__e != t && (r && (t && e.type && !t.parentNode && (t = gr(e)), n.insertBefore(e.__e, t || null)), t = e.__e); do
    t = t && t.nextSibling;
while (t != null && t.nodeType == 8); return t; }
function Uh(e, t, n, r) { var i, s, o, a = e.key, c = e.type, d = t[n], f = d != null && (2 & d.__u) == 0; if (d === null && e.key == null || f && a == d.key && c == d.type)
    return n; if (r > (f ? 1 : 0)) {
    for (i = n - 1, s = n + 1; i >= 0 || s < t.length;)
        if ((d = t[o = i >= 0 ? i-- : s++]) != null && (2 & d.__u) == 0 && a == d.key && c == d.type)
            return o;
} return -1; }
function Tc(e, t, n) { t[0] == "-" ? e.setProperty(t, n ?? "") : e[t] = n == null ? "" : typeof n != "number" || Bh.test(t) ? n : n + "px"; }
function Pi(e, t, n, r, i) { var s, o; e: if (t == "style")
    if (typeof n == "string")
        e.style.cssText = n;
    else {
        if (typeof r == "string" && (e.style.cssText = r = ""), r)
            for (t in r)
                n && t in n || Tc(e.style, t, "");
        if (n)
            for (t in n)
                r && n[t] == r[t] || Tc(e.style, t, n[t]);
    }
else if (t[0] == "o" && t[1] == "n")
    s = t != (t = t.replace(dl, "$1")), o = t.toLowerCase(), t = o in e || t == "onFocusOut" || t == "onFocusIn" ? o.slice(2) : t.slice(2), e.l || (e.l = {}), e.l[t + s] = n, n ? r ? n.u = r.u : (n.u = ma, e.addEventListener(t, s ? Mo : No, s)) : e.removeEventListener(t, s ? Mo : No, s);
else {
    if (i == "http://www.w3.org/2000/svg")
        t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e)
        try {
            e[t] = n ?? "";
            break e;
        }
        catch { }
    typeof n == "function" || (n == null || n === !1 && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && n == 1 ? "" : n));
} }
function zc(e) { return function (t) { if (this.l) {
    var n = this.l[t.type + e];
    if (t.t == null)
        t.t = ma++;
    else if (t.t < n.u)
        return;
    return n(Xe.event ? Xe.event(t) : t);
} }; }
function va(e, t, n, r, i, s, o, a, c, d) { var f, p, g, m, b, y, w, _, k, S, C, T, D, L, W, j, M, Y = t.type; if (t.constructor != null)
    return null; 128 & n.__u && (c = !!(32 & n.__u), s = [a = t.__e = n.__e]), (f = Xe.__b) && f(t); e: if (typeof Y == "function")
    try {
        if (_ = t.props, k = "prototype" in Y && Y.prototype.render, S = (f = Y.contextType) && r[f.__c], C = f ? S ? S.props.value : f.__ : r, n.__c ? w = (p = t.__c = n.__c).__ = p.__E : (k ? t.__c = p = new Y(_, C) : (t.__c = p = new Wi(_, C), p.constructor = Y, p.render = Zh), S && S.sub(p), p.props = _, p.state || (p.state = {}), p.context = C, p.__n = r, g = p.__d = !0, p.__h = [], p._sb = []), k && p.__s == null && (p.__s = p.state), k && Y.getDerivedStateFromProps != null && (p.__s == p.state && (p.__s = yn({}, p.__s)), yn(p.__s, Y.getDerivedStateFromProps(_, p.__s))), m = p.props, b = p.state, p.__v = t, g)
            k && Y.getDerivedStateFromProps == null && p.componentWillMount != null && p.componentWillMount(), k && p.componentDidMount != null && p.__h.push(p.componentDidMount);
        else {
            if (k && Y.getDerivedStateFromProps == null && _ !== m && p.componentWillReceiveProps != null && p.componentWillReceiveProps(_, C), !p.__e && p.shouldComponentUpdate != null && p.shouldComponentUpdate(_, p.__s, C) === !1 || t.__v == n.__v) {
                for (t.__v != n.__v && (p.props = _, p.state = p.__s, p.__d = !1), t.__e = n.__e, t.__k = n.__k, t.__k.some(function (N) { N && (N.__ = t); }), T = 0; T < p._sb.length; T++)
                    p.__h.push(p._sb[T]);
                p._sb = [], p.__h.length && o.push(p);
                break e;
            }
            p.componentWillUpdate != null && p.componentWillUpdate(_, p.__s, C), k && p.componentDidUpdate != null && p.__h.push(function () { p.componentDidUpdate(m, b, y); });
        }
        if (p.context = C, p.props = _, p.__P = e, p.__e = !1, D = Xe.__r, L = 0, k) {
            for (p.state = p.__s, p.__d = !1, D && D(t), f = p.render(p.props, p.state, p.context), W = 0; W < p._sb.length; W++)
                p.__h.push(p._sb[W]);
            p._sb = [];
        }
        else
            do
                p.__d = !1, D && D(t), f = p.render(p.props, p.state, p.context), p.state = p.__s;
            while (p.__d && ++L < 25);
        p.state = p.__s, p.getChildContext != null && (r = yn(yn({}, r), p.getChildContext())), k && !g && p.getSnapshotBeforeUpdate != null && (y = p.getSnapshotBeforeUpdate(m, b)), j = f, f != null && f.type === _n && f.key == null && (j = yl(f.props.children)), a = ml(e, Ss(j) ? j : [j], t, n, r, i, s, o, a, c, d), p.base = t.__e, t.__u &= -161, p.__h.length && o.push(p), w && (p.__E = p.__ = null);
    }
    catch (N) {
        if (t.__v = null, c || s != null)
            if (N.then) {
                for (t.__u |= c ? 160 : 128; a && a.nodeType == 8 && a.nextSibling;)
                    a = a.nextSibling;
                s[s.indexOf(a)] = null, t.__e = a;
            }
            else {
                for (M = s.length; M--;)
                    ga(s[M]);
                jo(t);
            }
        else
            t.__e = n.__e, t.__k = n.__k, N.then || jo(t);
        Xe.__e(N, t, n);
    }
else
    s == null && t.__v == n.__v ? (t.__k = n.__k, t.__e = n.__e) : a = t.__e = Lh(n.__e, t, n, r, i, s, o, c, d); return (f = Xe.diffed) && f(t), 128 & t.__u ? void 0 : a; }
function jo(e) { e && e.__c && (e.__c.__e = !0), e && e.__k && e.__k.forEach(jo); }
function vl(e, t, n) { for (var r = 0; r < n.length; r++)
    ya(n[r], n[++r], n[++r]); Xe.__c && Xe.__c(t, e), e.some(function (i) { try {
    e = i.__h, i.__h = [], e.some(function (s) { s.call(i); });
}
catch (s) {
    Xe.__e(s, i.__v);
} }); }
function yl(e) { return typeof e != "object" || e == null || e.__b && e.__b > 0 ? e : Ss(e) ? e.map(yl) : yn({}, e); }
function Lh(e, t, n, r, i, s, o, a, c) { var d, f, p, g, m, b, y, w = n.props, _ = t.props, k = t.type; if (k == "svg" ? i = "http://www.w3.org/2000/svg" : k == "math" ? i = "http://www.w3.org/1998/Math/MathML" : i || (i = "http://www.w3.org/1999/xhtml"), s != null) {
    for (d = 0; d < s.length; d++)
        if ((m = s[d]) && "setAttribute" in m == !!k && (k ? m.localName == k : m.nodeType == 3)) {
            e = m, s[d] = null;
            break;
        }
} if (e == null) {
    if (k == null)
        return document.createTextNode(_);
    e = document.createElementNS(i, k, _.is && _), a && (Xe.__m && Xe.__m(t, s), a = !1), s = null;
} if (k == null)
    w === _ || a && e.data == _ || (e.data = _);
else {
    if (s = s && xs.call(e.childNodes), w = n.props || Gr, !a && s != null)
        for (w = {}, d = 0; d < e.attributes.length; d++)
            w[(m = e.attributes[d]).name] = m.value;
    for (d in w)
        if (m = w[d], d != "children") {
            if (d == "dangerouslySetInnerHTML")
                p = m;
            else if (!(d in _)) {
                if (d == "value" && "defaultValue" in _ || d == "checked" && "defaultChecked" in _)
                    continue;
                Pi(e, d, null, m, i);
            }
        }
    for (d in _)
        m = _[d], d == "children" ? g = m : d == "dangerouslySetInnerHTML" ? f = m : d == "value" ? b = m : d == "checked" ? y = m : a && typeof m != "function" || w[d] === m || Pi(e, d, m, w[d], i);
    if (f)
        a || p && (f.__html == p.__html || f.__html == e.innerHTML) || (e.innerHTML = f.__html), t.__k = [];
    else if (p && (e.innerHTML = ""), ml(t.type == "template" ? e.content : e, Ss(g) ? g : [g], t, n, r, k == "foreignObject" ? "http://www.w3.org/1999/xhtml" : i, s, o, s ? s[0] : n.__k && gr(n, 0), a, c), s != null)
        for (d = s.length; d--;)
            ga(s[d]);
    a || (d = "value", k == "progress" && b == null ? e.removeAttribute("value") : b != null && (b !== e[d] || k == "progress" && !b || k == "option" && b != w[d]) && Pi(e, d, b, w[d], i), d = "checked", y != null && y != e[d] && Pi(e, d, y, w[d], i));
} return e; }
function ya(e, t, n) { try {
    if (typeof e == "function") {
        var r = typeof e.__u == "function";
        r && e.__u(), r && t == null || (e.__u = e(t));
    }
    else
        e.current = t;
}
catch (i) {
    Xe.__e(i, n);
} }
function _l(e, t, n) { var r, i; if (Xe.unmount && Xe.unmount(e), (r = e.ref) && (r.current && r.current != e.__e || ya(r, null, t)), (r = e.__c) != null) {
    if (r.componentWillUnmount)
        try {
            r.componentWillUnmount();
        }
        catch (s) {
            Xe.__e(s, t);
        }
    r.base = r.__P = null;
} if (r = e.__k)
    for (i = 0; i < r.length; i++)
        r[i] && _l(r[i], t, n || typeof e.type != "function"); n || ga(e.__e), e.__c = e.__ = e.__e = void 0; }
function Zh(e, t, n) { return this.constructor(e, n); }
function Kh(e, t, n) { var r, i, s, o; t == document && (t = document.documentElement), Xe.__ && Xe.__(e, t), i = (r = !1) ? null : t.__k, s = [], o = [], va(t, e = t.__k = jh(_n, null, [e]), i || Gr, Gr, t.namespaceURI, i ? null : t.firstChild ? xs.call(t.childNodes) : null, s, i ? i.__e : t.firstChild, r, o), vl(s, e, o); }
function Wh(e) { function t(n) { var r, i; return this.getChildContext || (r = new Set, (i = {})[t.__c] = this, this.getChildContext = function () { return i; }, this.componentWillUnmount = function () { r = null; }, this.shouldComponentUpdate = function (s) { this.props.value != s.value && r.forEach(function (o) { o.__e = !0, Bo(o); }); }, this.sub = function (s) { r.add(s); var o = s.componentWillUnmount; s.componentWillUnmount = function () { r && r.delete(s), o && o.call(s); }; }), n.children; } return t.__c = "__cC" + fl++, t.__ = e, t.Provider = t.__l = (t.Consumer = function (n, r) { return n.children(r); }).contextType = t, t; }
xs = hl.slice, Xe = { __e: function (e, t, n, r) { for (var i, s, o; t = t.__;)
        if ((i = t.__c) && !i.__)
            try {
                if ((s = i.constructor) && s.getDerivedStateFromError != null && (i.setState(s.getDerivedStateFromError(e)), o = i.__d), i.componentDidCatch != null && (i.componentDidCatch(e, r || {}), o = i.__d), o)
                    return i.__E = i;
            }
            catch (a) {
                e = a;
            } throw e; } }, cl = 0, Wi.prototype.setState = function (e, t) { var n; n = this.__s != null && this.__s != this.state ? this.__s : this.__s = yn({}, this.state), typeof e == "function" && (e = e(yn({}, n), this.props)), e && yn(n, e), e != null && this.__v && (t && this._sb.push(t), Bo(this)); }, Wi.prototype.forceUpdate = function (e) { this.__v && (this.__e = !0, e && this.__h.push(e), Bo(this)); }, Wi.prototype.render = _n, Qn = [], ul = typeof Promise == "function" ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, ll = function (e, t) { return e.__v.__b - t.__v.__b; }, ts.__r = 0, dl = /(PointerCapture)$|Capture$/i, ma = 0, No = zc(!1), Mo = zc(!0), fl = 0;
var Hh = 0;
function I(e, t, n, r, i, s) { t || (t = {}); var o, a, c = t; if ("ref" in c)
    for (a in c = {}, t)
        a == "ref" ? o = t[a] : c[a] = t[a]; var d = { type: e, props: c, key: n, ref: o, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --Hh, __i: -1, __u: 0, __source: i, __self: s }; if (typeof e == "function" && (o = e.defaultProps))
    for (a in o)
        c[a] === void 0 && (c[a] = o[a]); return Xe.vnode && Xe.vnode(d), d; }
function Fo(e) { const t = Object.values(e).filter(r => typeof r == "number"); return Object.entries(e).filter(([r, i]) => t.indexOf(+r) === -1).map(([r, i]) => i); }
function Pc(e, t = "|") { return e.map(n => Sl(n)).join(t); }
function Uo(e, t) { return typeof t == "bigint" ? t.toString() : t; }
class Vh {
    constructor(t) { this._getter = t, this._value = void 0; }
    get value() { const t = this._getter; return t !== void 0 && (this._value = t(), this._getter = void 0), this._value; }
}
function Is(e) { return new Vh(e); }
function Yh(e) { return e == null; }
function _a(e) { const t = e.startsWith("^") ? 1 : 0, n = e.endsWith("$") ? e.length - 1 : e.length; return e.slice(t, n); }
function Gh(e, t) { const n = e / t, r = Math.round(n), i = 4 * Number.EPSILON * Math.max(Math.abs(n), 1); return Math.abs(n - r) < i ? 0 : n - r; }
function xn(e, t, n) { Object.defineProperty(e, t, { value: n, writable: !0, enumerable: !0, configurable: !0 }); }
function ba(e) { const t = Object.getOwnPropertyDescriptor(e, "shape"); return t?.get ? t.get.raw : t?.value; }
function kn(e) { return ba(e._zod.def) ?? e._zod.def.shape; }
function bl(e, t, n) { Object.defineProperty(e, t, { get() { const r = n(); return xn(this, t, r), r; }, enumerable: !0, configurable: !0 }); }
function wl(e, t, n) { t in e ? xn(e, t, n) : e[t] = n; }
function nr(e, t, n, r) { const i = kn(t); for (const s of n) {
    const o = Object.getOwnPropertyDescriptor(i, s);
    o.enumerable && (o.get ? bl(e, s, () => { const a = t._zod.def.shape[s]; return r ? r(a, s) : a; }) : wl(e, s, r ? r(o.value, s) : o.value));
} }
function qh(e, t) { for (const n of Reflect.ownKeys(t)) {
    const r = Object.getOwnPropertyDescriptor(t, n);
    r.enumerable && (r.get ? bl(e, n, () => t[n]) : wl(e, n, r.value));
} }
function Ut(...e) { const t = {}; for (const n of e) {
    const r = Object.getOwnPropertyDescriptors(n);
    Object.assign(t, r);
} return Object.defineProperties({}, t); }
function Jh(e) { return JSON.stringify(e); }
function Xh(e) { return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, ""); }
const kl = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => { };
function qr(e) { return typeof e == "object" && e !== null && !Array.isArray(e); }
const Qh = Is(() => { if (Jt.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare"))
    return !1; try {
    const e = Function;
    return new e(""), !0;
}
catch {
    return !1;
} });
function vr(e) { if (qr(e) === !1)
    return !1; const t = e.constructor; if (t === void 0 || typeof t != "function")
    return !0; const n = t.prototype; return !(qr(n) === !1 || Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") === !1); }
function xl(e) { return vr(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e; }
const ep = new Set(["string", "number", "symbol"]);
function yr(e) { return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
function Un(e, t, n) { const r = new e._zod.constr(t ?? e._zod.def); return (!t || n?.parent) && (r._zod.parent = e), r; }
function Oe(e) { const t = e; if (!t)
    return {}; if (typeof t == "string")
    return { error: () => t }; if (t?.message !== void 0) {
    if (t?.error !== void 0)
        throw new Error("Cannot specify both `message` and `error` params");
    t.error = t.message;
} return delete t.message, typeof t.error == "string" ? { ...t, error: () => t.error } : t; }
function Sl(e) { return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`; }
function tp(e) { return Object.keys(e).filter(t => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional"); }
const Il = { safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER], int32: [-2147483648, 2147483647], uint32: [0, 4294967295], float32: [-34028234663852886e22, 34028234663852886e22], float64: [-Number.MAX_VALUE, Number.MAX_VALUE] }, np = { int64: [BigInt("-9223372036854775808"), BigInt("9223372036854775807")], uint64: [BigInt(0), BigInt("18446744073709551615")] };
function rp(e, t) { const n = e._zod.def, r = n.checks; if (r && r.length > 0)
    throw new Error(".pick() cannot be used on object schemas containing refinements"); const s = {}; return nr(s, e, As(e, t)), Un(e, Ut(n, { shape: s, checks: [] })); }
function As(e, t) { const n = kn(e), r = []; for (const i of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(n, i)?.enumerable)
        throw new Error(`Unrecognized key: "${String(i)}"`);
    t[i] && r.push(i);
} return r; }
function ip(e, t) { const n = e._zod.def, r = n.checks; if (r && r.length > 0)
    throw new Error(".omit() cannot be used on object schemas containing refinements"); const s = new Set(As(e, t)), o = {}; return nr(o, e, Reflect.ownKeys(kn(e)).filter(a => !s.has(a))), Un(e, Ut(n, { shape: o, checks: [] })); }
function sp(e, t) { if (!vr(t))
    throw new Error("Invalid input to extend: expected a plain object"); const n = e._zod.def.checks; if (n && n.length > 0) {
    const i = kn(e);
    for (const s of Reflect.ownKeys(t))
        if (Object.getOwnPropertyDescriptor(i, s) !== void 0)
            throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
} return Un(e, Ut(e._zod.def, { shape: Al(e, t) })); }
function Al(e, t) { const n = {}; return nr(n, e, Reflect.ownKeys(kn(e))), qh(n, t), n; }
function op(e, t) { if (!vr(t))
    throw new Error("Invalid input to safeExtend: expected a plain object"); return Un(e, Ut(e._zod.def, { shape: Al(e, t) })); }
function ap(e, t) { if (!t?._zod?.def)
    throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`."); if (e._zod.def.checks?.length)
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead."); const n = {}; nr(n, e, Reflect.ownKeys(kn(e))), nr(n, t, Reflect.ownKeys(kn(t))); const r = Ut(e._zod.def, { shape: n, get catchall() { return t._zod.def.catchall; }, checks: t._zod.def.checks ?? [] }); return Un(e, r); }
function Dc(e, t, n, r = "partial") { const s = t._zod.def.checks; if (s && s.length > 0)
    throw new Error(`.${r}() cannot be used on object schemas containing refinements`); const a = n ? new Set(As(t, n)) : void 0, c = {}; return nr(c, t, Reflect.ownKeys(kn(t)), e && ((d, f) => a && !a.has(f) ? d : new e({ type: "optional", innerType: d }))), Un(t, Ut(t._zod.def, { shape: c, checks: [] })); }
function cp(e, t, n) { const r = n ? new Set(As(t, n)) : void 0, i = {}; return nr(i, t, Reflect.ownKeys(kn(t)), (s, o) => r && !r.has(o) ? s : new e({ type: "nonoptional", innerType: s })), Un(t, Ut(t._zod.def, { shape: i })); }
function nn(e, t = 0) { if (e.aborted === !0)
    return !0; for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue !== !0)
        return !0; return !1; }
function up(e, t = 0) { if (e.aborted === !0)
    return !0; for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue === !1)
        return !0; return !1; }
function Dn(e, t) { return t.map(n => { var r; return (r = n).path ?? (r.path = []), n.path.unshift(e), n; }); }
function Mr(e) { return typeof e == "string" ? e : e?.message; }
function $c(e) { const t = []; for (const n of e ?? []) {
    const r = n._zod.def;
    if (!/_(length|size)$|_equals$/.test(r.check))
        break;
    const i = r.maximum ?? r.length ?? r.size;
    i >= 0 && t.push([i, n]);
} return t; }
function Lo(e, t, n) { var r; for (let i = t; i < e.length; i++)
    (r = e[i]).schema ?? (r.schema = n); }
function Nn(e, t, n) { var r; const i = e.inst?._zod?.traits; i?.has("$ZodType") && (i.has("$ZodCheck") ? (r = e).schema ?? (r.schema = e.inst) : e.schema = e.inst); const s = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0, o = e.message ? e.message : Mr(e.inst?._zod.def?.error?.(e)) ?? Mr(s?.(e)) ?? Mr(t?.error?.(e)) ?? Mr(n.customError?.(e)) ?? Mr(n.localeError?.(e)) ?? "Invalid input", a = {}; for (const c of Object.keys(e))
    c === "inst" || c === "schema" || c === "continue" || c === "input" || c === "__proto__" || (a[c] = e[c]); return a.path ?? (a.path = []), a.message = o, t?.reportInput && (a.input = e.input), a; }
const lp = /[\uD800-\uDBFF]/;
function wa(e) { const t = e.length; if (!lp.test(e))
    return t; let n = t; for (let r = 0; r < t - 1; r++)
    (e.charCodeAt(r) & 64512) === 55296 && (e.charCodeAt(r + 1) & 64512) === 56320 && (n--, r++); return n; }
function ka(e) { return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown"; }
function dp(e) { const t = typeof e; switch (t) {
    case "number": return Number.isNaN(e) ? "nan" : "number";
    case "object": {
        if (e === null)
            return "null";
        if (Array.isArray(e))
            return "array";
        const n = e;
        if (n && Object.getPrototypeOf(n) !== Object.prototype && "constructor" in n && n.constructor)
            return n.constructor.name;
    }
} return t; }
function Jr(...e) { const [t, n, r] = e; return typeof t == "string" ? { message: t, code: "custom", input: n, inst: r } : { ...t }; }
function fp(e, t) { for (const n in t) {
    const r = Object.getOwnPropertyDescriptor(t, n);
    r.get ? Object.defineProperty(e, n, { ...r, enumerable: !1 }) : hp(e, n, r.value);
} }
function Mn(e, t, n, r = !0) { return Object.defineProperty(e, t, { configurable: !0, writable: !0, enumerable: r, value: n }), n; }
function El(e, t, n) { return Mn(e, t, n, !1); }
function Cl(e, t) { for (const n in e) {
    const r = e[n];
    Object.defineProperty(t, n, { configurable: !0, enumerable: !0, get() { return Mn(this, n, r(this)); }, set(i) { Mn(this, n, i); } });
} return t; }
function hp(e, t, n) { Object.defineProperty(e, t, { configurable: !0, get() { return this == null ? n : Mn(this, t, n.bind(this)); }, set(r) { Mn(this, t, r); } }); }
function pp(e, t) { const n = Object.getPrototypeOf(e); return t in n ? void 0 : n; }
let _o, zn = !1;
const mp = { configurable: !0, get() { zn = !0; } };
function qe(e, t, n) { const r = Object.getPrototypeOf(e._zod); if (t in r && _o !== e._zod) {
    _o = void 0;
    return;
} _o = e._zod, Object.defineProperty(r, t, { configurable: !0, get() { Object.defineProperty(this, t, mp); const i = zn; zn = !1; try {
        const s = n(this);
        return zn ? delete this[t] : Object.defineProperty(this, t, { configurable: !0, writable: !0, value: s }), zn = zn || i, s;
    }
    catch (s) {
        throw delete this[t], zn = zn || i, s;
    } }, set(i) { Object.defineProperty(this, t, { configurable: !0, writable: !0, value: i }); } }); }
function gp(e, t, n, r) { const i = pp(e, t); i && Object.defineProperty(i, t, { configurable: !0, get() { const s = { configurable: !0, writable: !0, enumerable: r, value: void 0 }; return Object.defineProperty(this, t, s), s.value = n(this), Object.defineProperty(this, t, s), s.value; }, set(s) { Object.defineProperty(this, t, { configurable: !0, writable: !0, enumerable: r, value: s }); } }); }
const vp = "~constantCatch";
function yp(e) { const t = () => e; return t[vp] = !0, t; }
var Nc;
const bo = { value: void 0, enumerable: !1 };
let Mc = "captureStackTrace" in Error ? Error : null;
function _p(e) { const t = Mc; if (t) {
    const n = t.stackTraceLimit;
    if (typeof n == "number") {
        try {
            t.stackTraceLimit = 0;
        }
        catch {
            return Mc = null, new e;
        }
        try {
            return new e;
        }
        finally {
            t.stackTraceLimit = n;
        }
    }
} return new e; }
function oe(e, t, n, r) { const i = {}; function s(g) { this.def = g, this.constr = p, this.traits = new Set; } s.prototype = i; const o = n, a = o && new WeakSet; function c(g, m) { if (g._zod) {
    if (g._zod.traits.has(e))
        return;
}
else {
    bo.value = new s(m);
    try {
        Object.defineProperty(g, "_zod", bo);
    }
    finally {
        bo.value = void 0;
    }
} if (g._zod.traits.add(e), t(g, m), a) {
    const y = Object.getPrototypeOf(g), w = g._zod.constr.prototype;
    let _ = y;
    for (; _ && _ !== w;)
        _ = Object.getPrototypeOf(_);
    const k = _ ?? y;
    a.has(k) || (a.add(k), fp(k, o));
} const b = p.prototype; for (const y in b)
    Object.prototype.hasOwnProperty.call(b, y) && (y in g || (g[y] = b[y].bind(g))); } const d = r?.Parent ?? Object; class f extends d {
} Object.defineProperty(f, "name", { value: e }); function p(g) { const m = r?.Parent ? _p(f) : this; c(m, g); const b = m._zod.deferred; if (b) {
    for (const w of b)
        w();
    m._zod.deferred = void 0;
} const y = globalThis.__zod_globalConfig?.postProcessor; return y && y(m), m; } return Object.defineProperty(p, "init", { value: c }), Object.defineProperty(p, Symbol.hasInstance, { value: g => r?.Parent && g instanceof r.Parent ? !0 : g?._zod?.traits?.has(e) }), Object.defineProperty(p, "name", { value: e }), p; }
class tr extends Error {
    constructor() { super("Encountered Promise during synchronous parse. Use .parseAsync() instead."); }
}
class Ol extends Error {
    constructor(t) { super(`Encountered unidirectional transform during encode: ${t}`), this.name = "ZodEncodeError"; }
}
(Nc = globalThis).__zod_globalConfig ?? (Nc.__zod_globalConfig = {});
const Jt = globalThis.__zod_globalConfig;
function dn(e) { return e && Object.assign(Jt, e), Jt; }
function bp() { const e = this._zod; return e.message ?? (e.message = JSON.stringify(e.def, Uo, 2)), e.message; }
function wp(e) { this._zod.message = e; }
const kp = { get: bp, set: wp, enumerable: !0, configurable: !0 }, wo = { value: void 0, enumerable: !1 }, Bc = new WeakSet([Object.prototype, Error.prototype]), xp = (e, t) => { e.name = "$ZodError", wo.value = t, Object.defineProperty(e, "issues", wo), wo.value = void 0, Object.defineProperty(e, "message", kp); const n = Object.getPrototypeOf(e); Bc.has(n) || (Bc.add(n), Object.defineProperty(n, "toString", { configurable: !0, enumerable: !1, get() { const r = () => this.message; return Object.defineProperty(this, "toString", { value: r, configurable: !0, writable: !0 }), r; }, set(r) { Object.defineProperty(this, "toString", { value: r, configurable: !0, writable: !0 }); } })); }, Sp = oe("$ZodError", xp);
function Ip(e, t, n) { return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, { value: n(), writable: !0, enumerable: !0, configurable: !0 }) : e[t] = n()), e[t]; }
function Ap(e, t = n => n.message) { const n = {}, r = []; for (const i of e.issues)
    i.path.length > 0 ? Ip(n, i.path[0], () => []).push(t(i)) : r.push(t(i)); return { formErrors: r, fieldErrors: n }; }
function Ep(e, t = n => n.message) { const n = { _errors: [] }, r = (i, s = []) => { for (const o of i.issues)
    if (o.code === "invalid_union" && o.errors.length)
        o.errors.map(a => r({ issues: a }, [...s, ...o.path]));
    else if (o.code === "invalid_key")
        r({ issues: o.issues }, [...s, ...o.path]);
    else if (o.code === "invalid_element")
        r({ issues: o.issues }, [...s, ...o.path]);
    else {
        const a = [...s, ...o.path];
        if (a.length === 0)
            n._errors.push(t(o));
        else {
            let c = n, d = 0;
            for (; d < a.length;) {
                const f = a[d], p = d === a.length - 1;
                if (f === "_errors") {
                    p && c._errors.push(t(o)), d++;
                    continue;
                }
                Object.prototype.hasOwnProperty.call(c, f) || Object.defineProperty(c, f, { value: { _errors: [] }, enumerable: !0, writable: !0, configurable: !0 });
                const g = c[f];
                p && g._errors.push(t(o)), c = g, d++;
            }
        }
    } }; return r(e), n; }
function Es(e, t) { return { callee: t?.callee ?? e, Err: t?.Err }; }
const xa = e => { const t = (n, r, i, s) => { const o = i ? { ...i, async: !1 } : { async: !1 }, a = n._zod.run({ value: r, issues: [] }, o); if (a instanceof Promise)
    throw new tr; if (a.issues.length) {
    const c = new (s?.Err ?? e)(a.issues.map(d => Nn(d, o, dn())));
    throw kl(c, s?.callee ?? t), c;
} return a.value; }; return t; }, Sa = e => { const t = async (n, r, i, s) => { const o = i ? { ...i, async: !0 } : { async: !0 }; let a = n._zod.run({ value: r, issues: [] }, o); if (a instanceof Promise && (a = await a), a.issues.length) {
    const c = new (s?.Err ?? e)(a.issues.map(d => Nn(d, o, dn())));
    throw kl(c, s?.callee ?? t), c;
} return a.value; }; return t; }, Ia = e => (t, n, r) => { const i = r ? { ...r, async: !1 } : { async: !1 }, s = t._zod.run({ value: n, issues: [] }, i); if (s instanceof Promise)
    throw new tr; return s.issues.length ? Rl(e, s.issues, i) : { success: !0, data: s.value }; };
function Rl(e, t, n) { let r; return { success: !1, get error() { return r || (r = new e(t.map(i => Nn(i, n, dn()))), t = void 0, n = void 0), r; }, set error(i) { r = i, t = void 0, n = void 0; } }; }
const Aa = e => async (t, n, r) => { const i = r ? { ...r, async: !0 } : { async: !0 }; let s = t._zod.run({ value: n, issues: [] }, i); return s instanceof Promise && (s = await s), s.issues.length ? Rl(e, s.issues, i) : { success: !0, data: s.value }; }, Cp = Symbol.for("zod.compile.invalid"), Op = Symbol.for("zod.compile.fallback"), Rp = ((e, t, n) => { const r = e._zod.bag.validator; if (r !== void 0) {
    if (r(t) !== Cp)
        return !0;
    if (r.definite === !0 && n === void 0)
        return !1;
} return Tp(e, t, n); });
function Tp(e, t, n) { const r = n ? { ...n, async: !1, abortEarly: !0 } : { async: !1, abortEarly: !0 }, i = e._zod.bag.fallbackRun; let s; if (i ? (r[Op] = !0, s = i({ value: t, issues: [] }, r)) : s = e._zod.run({ value: t, issues: [] }, r), s instanceof Promise)
    throw new tr; return s.issues.length === 0; }
const zp = async (e, t, n) => { const r = n ? { ...n, async: !0, abortEarly: !0 } : { async: !0, abortEarly: !0 }; let i = e._zod.run({ value: t, issues: [] }, r); return i instanceof Promise && (i = await i), i.issues.length === 0; }, Pp = e => { const t = xa(e), n = (r, i, s, o) => { const a = s ? { ...s, direction: "backward" } : { direction: "backward" }; return t(r, i, a, Es(n, o)); }; return n; }, Dp = e => { const t = xa(e), n = (r, i, s, o) => t(r, i, s, Es(n, o)); return n; }, $p = e => { const t = Sa(e), n = async (r, i, s, o) => { const a = s ? { ...s, direction: "backward" } : { direction: "backward" }; return await t(r, i, a, Es(n, o)); }; return n; }, Np = e => { const t = Sa(e), n = async (r, i, s, o) => await t(r, i, s, Es(n, o)); return n; }, Mp = e => (t, n, r) => { const i = r ? { ...r, direction: "backward" } : { direction: "backward" }; return Ia(e)(t, n, i); }, Bp = e => (t, n, r) => Ia(e)(t, n, r), jp = e => async (t, n, r) => { const i = r ? { ...r, direction: "backward" } : { direction: "backward" }; return Aa(e)(t, n, i); }, Fp = e => async (t, n, r) => Aa(e)(t, n, r), Up = /^[cC][0-9a-z]{6,}$/, Lp = /^[0-9a-z]+$/, Zp = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, Kp = /^[0-9a-vA-V]{20}$/, Wp = /^[A-Za-z0-9]{27}$/, Hp = /^[a-zA-Z0-9_-]{21}$/;
function Vp(e) { return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`); }
const Yp = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Gp = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, jc = e => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, qp = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Jp = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function Xp() { return new RegExp(Jp, "u"); }
const Qp = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, em = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, tm = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, nm = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, rm = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, im = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, sm = /^https?$/, om = /^\+[1-9]\d{6,14}$/, Tl = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function am(e) { return new RegExp(`^${e}$`); }
const cm = am(Tl);
function Zo(e) { const t = "(?:[01]\\d|2[0-3]):[0-5]\\d"; return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`; }
function um(e) { return new RegExp(`^${Zo(e)}$`); }
function lm(e) { const t = ["Z"]; e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)"); const n = `${Zo({ precision: e.precision, seconds: !0 })}(?:${t.join("|")})`, r = e.local ? `${n}|${Zo({ precision: e.precision })}` : n; return new RegExp(`^${Tl}T(?:${r})$`); }
const dm = /^[\s\S]{0,}$/, fm = /^-?\d+$/, Ea = /^-?\d+(?:\.\d+)?$/, hm = /^(?:true|false)$/i, pm = /^[^A-Z]*$/, mm = /^[^a-z]*$/, Mt = oe("$ZodCheck", (e, t) => { var n; e._zod ?? (e._zod = {}), e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []); }), Ca = e => { const t = e.value; return !Yh(t) && t.length !== void 0; }, ns = { number: "number", bigint: "bigint", object: "date" }, zl = oe("$ZodCheckLessThan", (e, t) => { Mt.init(e, t); const n = ns[typeof t.value]; e._zod.check = r => { (t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({ origin: ns[typeof r.value] ?? n, code: "too_big", maximum: typeof t.value == "object" ? t.value.getTime() : t.value, input: r.value, inclusive: t.inclusive, inst: e, continue: !t.abort }); }; }), Pl = oe("$ZodCheckGreaterThan", (e, t) => { Mt.init(e, t); const n = ns[typeof t.value]; e._zod.check = r => { (t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({ origin: ns[typeof r.value] ?? n, code: "too_small", minimum: typeof t.value == "object" ? t.value.getTime() : t.value, input: r.value, inclusive: t.inclusive, inst: e, continue: !t.abort }); }; }), gm = oe("$ZodCheckMultipleOf", (e, t) => { Mt.init(e, t), e._zod.check = n => { if (typeof n.value != typeof t.value)
    throw new Error("Cannot mix number and bigint in multiple_of check."); (typeof n.value == "bigint" ? t.value !== BigInt(0) && n.value % t.value === BigInt(0) : Gh(n.value, t.value) === 0) || n.issues.push({ origin: typeof n.value, code: "not_multiple_of", divisor: t.value, input: n.value, inst: e, continue: !t.abort }); }; }), vm = oe("$ZodCheckNumberFormat", (e, t) => { Mt.init(e, t), t.format = t.format || "float64"; const n = t.format?.includes("int"), r = n ? "int" : "number", [i, s] = Il[t.format]; e._zod.check = o => { const a = o.value; if (n) {
    if (!Number.isInteger(a)) {
        o.issues.push({ expected: r, format: t.format, code: "invalid_type", continue: !1, input: a, inst: e });
        return;
    }
    if (!Number.isSafeInteger(a)) {
        a > 0 ? o.issues.push({ input: a, code: "too_big", maximum: Number.MAX_SAFE_INTEGER, note: "Integers must be within the safe integer range.", inst: e, origin: r, inclusive: !0, continue: !t.abort }) : o.issues.push({ input: a, code: "too_small", minimum: Number.MIN_SAFE_INTEGER, note: "Integers must be within the safe integer range.", inst: e, origin: r, inclusive: !0, continue: !t.abort });
        return;
    }
} a < i && o.issues.push({ origin: "number", input: a, code: "too_small", minimum: i, inclusive: !0, inst: e, continue: !t.abort }), a > s && o.issues.push({ origin: "number", input: a, code: "too_big", maximum: s, inclusive: !0, inst: e, continue: !t.abort }); }; }), ym = oe("$ZodCheckMaxLength", (e, t) => { var n; Mt.init(e, t), (n = e._zod.def).when ?? (n.when = Ca), e._zod.check = r => { const i = r.value, s = i.length; if ((typeof i == "string" && s > t.maximum ? wa(i) : s) <= t.maximum)
    return; const a = ka(i); r.issues.push({ origin: a, code: "too_big", maximum: t.maximum, inclusive: !0, input: i, inst: e, continue: !t.abort }); }; }), _m = oe("$ZodCheckMinLength", (e, t) => { var n; Mt.init(e, t), (n = e._zod.def).when ?? (n.when = Ca), e._zod.check = r => { const i = r.value, s = i.length; if ((typeof i == "string" && s >= t.minimum && s < t.minimum * 2 ? wa(i) : s) >= t.minimum)
    return; const a = ka(i); r.issues.push({ origin: a, code: "too_small", minimum: t.minimum, inclusive: !0, input: i, inst: e, continue: !t.abort }); }; }), bm = oe("$ZodCheckLengthEquals", (e, t) => { var n; Mt.init(e, t), (n = e._zod.def).when ?? (n.when = Ca), e._zod.check = r => { const i = r.value, s = i.length, o = typeof i == "string" && s >= t.length && s <= t.length * 2 ? wa(i) : s; if (o === t.length)
    return; const a = ka(i), c = o > t.length; r.issues.push({ origin: a, ...c ? { code: "too_big", maximum: t.length } : { code: "too_small", minimum: t.length }, inclusive: !0, exact: !0, input: r.value, inst: e, continue: !t.abort }); }; }), Cs = oe("$ZodCheckStringFormat", (e, t) => { var n, r; Mt.init(e, t), t.pattern ? (n = e._zod).check ?? (n.check = i => { t.pattern.lastIndex = 0, !t.pattern.test(i.value) && i.issues.push({ origin: "string", code: "invalid_format", format: t.format, input: i.value, ...t.pattern ? { pattern: t.pattern.toString() } : {}, inst: e, continue: !t.abort }); }) : (r = e._zod).check ?? (r.check = () => { }); }), wm = oe("$ZodCheckRegex", (e, t) => { Cs.init(e, t), e._zod.check = n => { t.pattern.lastIndex = 0, !t.pattern.test(n.value) && n.issues.push({ origin: "string", code: "invalid_format", format: "regex", input: n.value, pattern: t.pattern.toString(), inst: e, continue: !t.abort }); }; }), km = oe("$ZodCheckLowerCase", (e, t) => { t.pattern ?? (t.pattern = pm), Cs.init(e, t); }), xm = oe("$ZodCheckUpperCase", (e, t) => { t.pattern ?? (t.pattern = mm), Cs.init(e, t); }), Sm = oe("$ZodCheckIncludes", (e, t) => { Mt.init(e, t); const n = yr(t.includes), r = new RegExp(typeof t.position == "number" ? `^.{${t.position},}${n}` : n); t.pattern = r, e._zod.check = i => { i.value.includes(t.includes, t.position) || i.issues.push({ origin: "string", code: "invalid_format", format: "includes", includes: t.includes, input: i.value, inst: e, continue: !t.abort }); }; }), Im = oe("$ZodCheckStartsWith", (e, t) => { Mt.init(e, t); const n = new RegExp(`^${yr(t.prefix)}.*`); t.pattern ?? (t.pattern = n), e._zod.check = r => { r.value.startsWith(t.prefix) || r.issues.push({ origin: "string", code: "invalid_format", format: "starts_with", prefix: t.prefix, input: r.value, inst: e, continue: !t.abort }); }; }), Am = oe("$ZodCheckEndsWith", (e, t) => { Mt.init(e, t); const n = new RegExp(`.*${yr(t.suffix)}$`); t.pattern ?? (t.pattern = n), e._zod.check = r => { r.value.endsWith(t.suffix) || r.issues.push({ origin: "string", code: "invalid_format", format: "ends_with", suffix: t.suffix, input: r.value, inst: e, continue: !t.abort }); }; }), Em = oe("$ZodCheckOverwrite", (e, t) => { Mt.init(e, t), e._zod.check = n => { n.value = t.tx(n.value); }; });
class Cm {
    constructor(t = [], n = {}) { this.content = [], this.indent = 0, this.args = t, this.closed = n; }
    indented(t) { this.indent += 1; try {
        t(this);
    }
    finally {
        this.indent -= 1;
    } }
    write(t) {
        if (typeof t == "function") {
            t(this, { execution: "sync" }), t(this, { execution: "async" });
            return;
        }
        const r = t.split(`
`).filter(o => o), i = Math.min(...r.map(o => o.length - o.trimStart().length)), s = r.map(o => o.slice(i)).map(o => " ".repeat(this.indent * 2) + o);
        for (const o of s)
            this.content.push(o);
    }
    compile() {
        const t = Function, n = this?.content ?? [""];
        return new t(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${n.join(`
`)}
};`)(...Object.values(this.closed));
    }
}
const Om = { major: 4, minor: 6, patch: 7 }, nt = oe("$ZodType", (e, t) => { var n; e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = Om; const r = e._zod.def.checks, i = e._zod.traits.has("$ZodCheck") ? [e, ...r ?? []] : r?.length ? [...r] : []; for (const s of i)
    for (const o of s._zod.onattach)
        o(e); if (i.length === 0)
    (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => { e._zod.run = e._zod.parse; });
else {
    const s = (a, c, d) => { if (a.memo)
        return a; let f = nn(a), p; for (const g of c) {
        if (g._zod.def.when) {
            if (up(a) || !g._zod.def.when(a))
                continue;
        }
        else if (f)
            continue;
        const m = a.issues.length, b = g._zod.check(a);
        if (b instanceof Promise && d?.async === !1)
            throw new tr;
        if (p || b instanceof Promise)
            p = (p ?? Promise.resolve()).then(async () => { await b, a.issues.length !== m && (Lo(a.issues, m, e), f || (f = nn(a, m))); });
        else {
            if (a.issues.length === m)
                continue;
            Lo(a.issues, m, e), f || (f = nn(a, m));
        }
    } return p ? p.then(() => a) : a; }, o = (a, c, d) => { if (nn(a))
        return a.aborted = !0, a; const f = s(c, i, d); if (f instanceof Promise) {
        if (d.async === !1)
            throw new tr;
        return f.then(p => e._zod.parse(p, d));
    } return e._zod.parse(f, d); };
    e._zod.run = (a, c) => { if (c.skipChecks)
        return e._zod.parse(a, c); if (c.direction === "backward") {
        const f = e._zod.parse({ value: a.value, issues: [] }, { ...c, skipChecks: !0 });
        return f instanceof Promise ? f.then(p => o(p, a, c)) : o(f, a, c);
    } const d = e._zod.parse(a, c); if (d instanceof Promise) {
        if (c.async === !1)
            throw new tr;
        return d.then(f => s(f, i, c));
    } return s(d, i, c); };
} }, { get "~standard"() { return El(this, "~standard", $l(this)); }, set "~standard"(e) { Mn(this, "~standard", e); } }), Dl = (e, t) => e.issues.length ? { issues: e.issues.map(n => Nn(n, t, dn())) } : { value: e.value };
async function Rm(e, t) { const n = { async: !0 }; return Dl(await e._zod.run({ value: t, issues: [] }, n), n); }
function $l(e) { return { validate: t => { const n = { async: !1 }; try {
        const r = e._zod.run({ value: t, issues: [] }, n);
        if (!(r instanceof Promise))
            return Dl(r, n);
    }
    catch { } return Rm(e, t); }, vendor: "zod", version: 1 }; }
const Oa = oe("$ZodString", (e, t) => { nt.init(e, t), e._zod.pattern = t.pattern ?? dm, e._zod.parse = (n, r) => { if (t.coerce)
    try {
        n.value = String(n.value);
    }
    catch { } return typeof n.value == "string" || n.issues.push({ expected: "string", code: "invalid_type", input: n.value, inst: e }), n; }; }), ot = oe("$ZodStringFormat", (e, t) => { Cs.init(e, t), Oa.init(e, t); }), Tm = oe("$ZodGUID", (e, t) => { t.pattern ?? (t.pattern = Gp), ot.init(e, t); }), zm = oe("$ZodUUID", (e, t) => { if (t.version) {
    const r = { v1: 1, v2: 2, v3: 3, v4: 4, v5: 5, v6: 6, v7: 7, v8: 8 }[t.version];
    if (r === void 0)
        throw new Error(`Invalid UUID version: "${t.version}"`);
    t.pattern ?? (t.pattern = jc(r));
}
else
    t.pattern ?? (t.pattern = jc()); ot.init(e, t); }), Pm = oe("$ZodEmail", (e, t) => { t.pattern ?? (t.pattern = qp), ot.init(e, t); }), Nl = 1, rs = 2;
function Ml(e) { try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
}
catch {
    return !1;
} }
function Dm(e, t) { return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? Ml(e) || rs : $m(e, t); }
function $m(e, t) { if (!t.normalize && t.protocol?.source === sm.source && !/^https?:\/\//i.test(e))
    return Nl; try {
    if (typeof URL < "u") {
        const n = URL;
        if (typeof n.parse == "function")
            return n.parse(e) ?? rs;
    }
    return new URL(e);
}
catch {
    return rs;
} }
const Nm = /[\t\n\r]/g;
function Fc(e) { return e.replace(Nm, ""); }
function Mm(e, t) { return t.lastIndex = 0, t.test(e.hostname); }
function Bm(e, t) { return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol); }
const jm = oe("$ZodURL", (e, t) => { ot.init(e, t), e._zod.check = n => { try {
    const r = n.value.trim(), i = Dm(r, t);
    if (i === Nl) {
        n.issues.push({ code: "invalid_format", format: "url", note: "Invalid URL format", input: n.value, inst: e, continue: !t.abort });
        return;
    }
    if (i === rs) {
        n.issues.push({ code: "invalid_format", format: "url", input: n.value, inst: e, continue: !t.abort });
        return;
    }
    if (i === !0) {
        n.value = Fc(r);
        return;
    }
    t.hostname && !Mm(i, t.hostname) && n.issues.push({ code: "invalid_format", format: "url", note: "Invalid hostname", pattern: t.hostname.source, input: n.value, inst: e, continue: !t.abort }), t.protocol && !Bm(i, t.protocol) && n.issues.push({ code: "invalid_format", format: "url", note: "Invalid protocol", pattern: t.protocol.source, input: n.value, inst: e, continue: !t.abort }), n.value = t.normalize ? i.href : Fc(r);
    return;
}
catch {
    n.issues.push({ code: "invalid_format", format: "url", input: n.value, inst: e, continue: !t.abort });
} }; }), Fm = oe("$ZodEmoji", (e, t) => { t.pattern ?? (t.pattern = Xp()), ot.init(e, t); }), Um = oe("$ZodNanoID", (e, t) => { if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1))
    throw new Error(`Invalid nanoid length: ${t.length}`); t.pattern ?? (t.pattern = t.length === void 0 ? Hp : Vp(t.length)), ot.init(e, t); }), Lm = oe("$ZodCUID", (e, t) => { t.pattern ?? (t.pattern = Up), ot.init(e, t); }), Zm = oe("$ZodCUID2", (e, t) => { t.pattern ?? (t.pattern = Lp), ot.init(e, t); }), Km = oe("$ZodULID", (e, t) => { t.pattern ?? (t.pattern = Zp), ot.init(e, t); }), Wm = oe("$ZodXID", (e, t) => { t.pattern ?? (t.pattern = Kp), ot.init(e, t); }), Hm = oe("$ZodKSUID", (e, t) => { t.pattern ?? (t.pattern = Wp), ot.init(e, t); }), Vm = oe("$ZodISODateTime", (e, t) => { t.pattern ?? (t.pattern = lm(t)), ot.init(e, t); }), Ym = oe("$ZodISODate", (e, t) => { t.pattern ?? (t.pattern = cm), ot.init(e, t); }), Gm = oe("$ZodISOTime", (e, t) => { t.pattern ?? (t.pattern = um(t)), ot.init(e, t); }), qm = oe("$ZodISODuration", (e, t) => { t.pattern ?? (t.pattern = Yp), ot.init(e, t); }), Jm = oe("$ZodIPv4", (e, t) => { t.pattern ?? (t.pattern = Qp), ot.init(e, t); }), Xm = /^[0-9a-fA-F:.]+$/;
function Bl(e) { return Xm.test(e) ? Ml(`http://[${e}]`) : !1; }
const Qm = oe("$ZodIPv6", (e, t) => { t.pattern ?? (t.pattern = em), ot.init(e, t), e._zod.check = n => { Bl(n.value) || n.issues.push({ code: "invalid_format", format: "ipv6", input: n.value, inst: e, continue: !t.abort }); }; }), eg = oe("$ZodCIDRv4", (e, t) => { t.pattern ?? (t.pattern = tm), ot.init(e, t); });
function tg(e) { const t = e.split("/"); if (t.length !== 2)
    return !1; const [n, r] = t; if (!r)
    return !1; const i = Number(r); return `${i}` !== r || i < 0 || i > 128 ? !1 : Bl(n); }
const ng = oe("$ZodCIDRv6", (e, t) => { t.pattern ?? (t.pattern = nm), ot.init(e, t), e._zod.check = n => { tg(n.value) || n.issues.push({ code: "invalid_format", format: "cidrv6", input: n.value, inst: e, continue: !t.abort }); }; });
function jl(e) { if (e === "")
    return !0; if (/\s/.test(e) || e.length % 4 !== 0)
    return !1; try {
    return atob(e), !0;
}
catch {
    return !1;
} }
const Fl = /^[0-9a-zA-Z+/]*={0,2}$/, rg = oe("$ZodBase64", (e, t) => { t.pattern ?? (t.pattern = Fl), ot.init(e, t), e._zod.check = n => { jl(n.value) || n.issues.push({ code: "invalid_format", format: "base64", input: n.value, inst: e, continue: !t.abort }); }; }), Ra = /^[A-Za-z0-9_-]*$/;
function ig(e) { if (!Ra.test(e))
    return !1; const t = e.replace(/[-_]/g, r => r === "-" ? "+" : "/"), n = t.padEnd(Math.ceil(t.length / 4) * 4, "="); return jl(n); }
const sg = oe("$ZodBase64URL", (e, t) => { t.pattern ?? (t.pattern = Ra), ot.init(e, t), e._zod.check = n => { ig(n.value) || n.issues.push({ code: "invalid_format", format: "base64url", input: n.value, inst: e, continue: !t.abort }); }; }), og = oe("$ZodE164", (e, t) => { t.pattern ?? (t.pattern = om), ot.init(e, t); });
function ag(e, t = null) { try {
    const n = e.split(".");
    if (n.length !== 3)
        return !1;
    const [r] = n;
    if (!r)
        return !1;
    const i = JSON.parse(atob(r));
    return !("typ" in i && i?.typ !== "JWT" || !i.alg || t && (!("alg" in i) || i.alg !== t));
}
catch {
    return !1;
} }
const cg = oe("$ZodJWT", (e, t) => { ot.init(e, t), e._zod.check = n => { ag(n.value, t.alg) || n.issues.push({ code: "invalid_format", format: "jwt", input: n.value, inst: e, continue: !t.abort }); }; }), Ul = oe("$ZodNumber", (e, t) => { nt.init(e, t), e._zod.pattern = Ea, e._zod.parse = (n, r) => { if (t.coerce)
    try {
        n.value = Number(n.value);
    }
    catch { } const i = n.value; if (typeof i == "number" && !Number.isNaN(i) && Number.isFinite(i))
    return n; const s = typeof i == "number" ? Number.isNaN(i) ? "NaN" : Number.isFinite(i) ? void 0 : String(i) : void 0; return n.issues.push({ expected: "number", code: "invalid_type", input: i, inst: e, ...s ? { received: s } : {} }), n; }; }), ug = oe("$ZodNumberFormat", (e, t) => { vm.init(e, t), Ul.init(e, t); }), lg = oe("$ZodBoolean", (e, t) => { nt.init(e, t), e._zod.pattern = hm, e._zod.parse = (n, r) => { if (t.coerce)
    try {
        n.value = !!n.value;
    }
    catch { } const i = n.value; return typeof i == "boolean" || n.issues.push({ expected: "boolean", code: "invalid_type", input: i, inst: e }), n; }; }), dg = oe("$ZodUnknown", (e, t) => { nt.init(e, t), e._zod.parse = n => n; }), fg = oe("$ZodNever", (e, t) => { nt.init(e, t), e._zod.parse = (n, r) => (n.issues.push({ expected: "never", code: "invalid_type", input: n.value, inst: e }), n); });
function hg(e, t) { const n = $c(e._zod.def.checks); if (!n.length)
    return; const r = Math.min(...n.map(s => s[0])), i = e._zod.parse; e._zod.parse = (s, o) => { const a = t(s.value); if (a > r && !o?.skipChecks && o?.direction !== "backward") {
    for (const [c, d] of $c(e._zod.def.checks))
        if (a > c && d._zod.def.when(s)) {
            const f = s.issues.length;
            return d._zod.check(s), s.issues[f].continue = !1, Lo(s.issues, f, e), s;
        }
} return i(s, o); }; }
const pg = e => Array.isArray(e) ? e.length : -1;
function Uc(e, t, n) { e.issues.length && t.issues.push(...Dn(n, e.issues)), t.value[n] = e.value; }
const mg = oe("$ZodArray", (e, t) => { nt.init(e, t); const n = Jt.memoizer; n?.attach(e), e._zod.parse = (r, i) => { const s = r.value; if (!Array.isArray(s))
    return r.issues.push({ expected: "array", code: "invalid_type", input: s, inst: e }), r; r.value = n ? n.alloc(e, r, Array(s.length), i) : Array(s.length); const o = [], a = i?.abortEarly; for (let c = 0; c < s.length; c++) {
    const d = s[c], f = t.element._zod.run({ value: d, issues: [] }, i);
    if (f instanceof Promise)
        o.push(f.then(p => Uc(p, r, c)));
    else if (Uc(f, r, c), a && f.issues.length !== 0 && nn(f))
        break;
} return o.length ? Promise.all(o).then(() => r) : r; }, hg(e, pg); });
function is(e, t, n, r, i, s) { const o = n in r, a = s === "optional"; if (!(!o && a && i === "optional")) {
    if (e.issues.length) {
        if (i !== void 0 && a && !o)
            return;
        t.issues.push(...Dn(n, e.issues));
    }
    if (!o && i === void 0) {
        e.issues.length || t.issues.push({ code: "invalid_type", expected: "nonoptional", input: void 0, path: [n] });
        return;
    }
    e.value === void 0 ? (o || i === "defaulted" && !a) && (t.value[n] = void 0) : t.value[n] = e.value;
} }
const gg = [];
function Ll(e) { const t = Object.keys(e.shape), n = Object.getOwnPropertySymbols(e.shape), r = n.length ? n : gg, i = r.length ? [...t, ...r] : t; for (const o of i)
    if (!e.shape?.[o]?._zod?.traits?.has("$ZodType"))
        throw new Error(`Invalid element at key "${String(o)}": expected a Zod schema`); const s = tp(e.shape); return { ...e, allKeys: i, symbolKeys: r, keySet: new Set(t), numKeys: t.length, optionalKeys: new Set(s) }; }
function Zl(e, t, n, r, i, s, o) { const a = [], c = i.keySet, d = i.catchall._zod, f = d.def.type, p = d.optin, g = d.optout; let m = 0; for (const b in t) {
    if (o && n.issues.length !== m) {
        if (nn(n, m))
            break;
        m = n.issues.length;
    }
    if (c.has(b))
        continue;
    if (b === "__proto__") {
        f === "never" && a.push(b);
        continue;
    }
    if (f === "never") {
        a.push(b);
        continue;
    }
    const y = d.run({ value: t[b], issues: [] }, r);
    y instanceof Promise ? e.push(y.then(w => is(w, n, b, t, p, g))) : is(y, n, b, t, p, g);
} return a.length && n.issues.push({ code: "unrecognized_keys", keys: a, input: t, inst: s, continue: !0 }), e.length ? Promise.all(e).then(() => n) : n; }
const vg = oe("$ZodObject", (e, t) => { nt.init(e, t); const n = Object.getOwnPropertyDescriptor(t, "shape"), r = n?.get ? n.get.raw : t.shape ?? {}; if (r) {
    const d = () => { const f = { ...r }; return Object.defineProperty(t, "shape", { value: f }), d.raw = f, f; };
    d.raw = r, Object.defineProperty(t, "shape", { get: d });
} const i = Is(() => Ll(t)); qe(e, "propValues", d => { const f = d.def.shape, p = {}; for (const g in f) {
    const m = f[g]._zod;
    if (m.values) {
        Object.prototype.hasOwnProperty.call(p, g) || xn(p, g, new Set);
        for (const b of m.values)
            p[g].add(b);
        m.optin !== void 0 && p[g].add(void 0);
    }
} return p; }); const s = qr, o = t.catchall; let a; const c = Jt.memoizer; c?.attach(e), e._zod.parse = (d, f) => { a ?? (a = i.value); const p = d.value; if (!s(p))
    return d.issues.push({ expected: "object", code: "invalid_type", input: p, inst: e }), d; d.value = c ? c.alloc(e, d, {}, f) : {}; const g = [], m = a.shape, b = f?.abortEarly; let y = d.issues.length; for (const w of a.allKeys) {
    if (b && d.issues.length !== y) {
        if (nn(d, y))
            break;
        y = d.issues.length;
    }
    if (w === "__proto__")
        continue;
    const _ = m[w], k = _._zod.optin, S = _._zod.optout, C = _._zod.run({ value: p[w], issues: [] }, f);
    C instanceof Promise ? g.push(C.then(T => is(T, d, w, p, k, S))) : is(C, d, w, p, k, S);
} return o ? Zl(g, p, d, f, i.value, e, b === !0) : g.length ? Promise.all(g).then(() => d) : d; }; }), yg = oe("$ZodObjectJIT", (e, t) => {
    vg.init(e, t);
    const n = e._zod.parse, r = Is(() => Ll(t)), i = Jt.memoizer, s = m => {
        const b = r.value, y = b.symbolKeys, w = new Cm(["payload", "ctx"], { shape: m, inst: e, memo: i, syms: y }), _ = T => `shape[${T}]._zod.run({ value: input[${T}], issues: [] }, ctx)`, k = (T, D) => `
          let ${T}_ab = false;
          for (let i = 0; i < ${T}.issues.length; i++) {
            const iss = ${T}.issues[i];
            iss.path = iss.path ? [${D}, ...iss.path] : [${D}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${T}_ab = true;
          }
          if (${T}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
        w.write("const input = payload.value;");
        const S = Object.create(null);
        let C = 0;
        for (const T of b.allKeys)
            S[T] = `key_${C++}`;
        w.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
        for (const T of b.allKeys) {
            if (T === "__proto__")
                continue;
            const D = S[T], L = typeof T == "symbol" ? `syms[${y.indexOf(T)}]` : Jh(T), W = `${L} in input`, j = m[T], M = j?._zod?.optin, Y = M !== void 0, N = j?._zod?.optout === "optional";
            if (w.write(`const ${D} = ${_(L)};`), Y && N) {
                const H = M === "optional" ? `${D}_present` : `${D}.value !== undefined || ${D}_present`;
                w.write(`
        const ${D}_present = ${W};
        if (!${D}.issues.length || ${D}_present) {
          if (${D}.issues.length) {${k(D, L)}
          }

          if (${H}) {
            newResult[${L}] = ${D}.value;
          }
        }

      `);
            }
            else
                Y ? (w.write(`
        if (${D}.issues.length) {${k(D, L)}
        }
      `), M === "defaulted" ? w.write(`newResult[${L}] = ${D}.value;`) : w.write(`
        if (${D}.value !== undefined || ${W}) {
          newResult[${L}] = ${D}.value;
        }
      `)) : w.write(`
        const ${D}_present = ${W};
        if (${D}.issues.length) {${k(D, L)}
        }
        if (!${D}_present && !${D}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${L}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${D}_present) {
          newResult[${L}] = ${D}.value;
        }

      `);
        }
        return w.write("payload.value = newResult;"), w.write("return payload;"), w.compile();
    };
    let o;
    const a = qr, c = !Jt.jitless, f = c && Qh.value, p = t.catchall;
    let g;
    e._zod.parse = (m, b) => { g ?? (g = r.value); const y = m.value; return a(y) ? c && f && b?.async === !1 && b.jitless !== !0 ? (o || (o = s(t.shape)), m = o(m, b), p ? Zl([], y, m, b, g, e, b?.abortEarly === !0) : m) : n(m, b) : (m.issues.push({ expected: "object", code: "invalid_type", input: y, inst: e }), m); };
});
function Lc(e, t, n, r) { for (const s of e)
    if (s.issues.length === 0)
        return t.value = s.value, t; const i = e.filter(s => !nn(s)); return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({ code: "invalid_union", input: t.value, inst: n, errors: e.map(s => s.issues.map(o => Nn(o, r, dn()))) }), t); }
const Kl = oe("$ZodUnion", (e, t) => { nt.init(e, t), qe(e, "optin", r => r.def.options.some(i => i._zod.optin === "defaulted") ? "defaulted" : r.def.options.some(i => i._zod.optin !== void 0) ? "optional" : void 0), qe(e, "optout", r => r.def.options.some(i => i._zod.optout === "optional") ? "optional" : void 0), qe(e, "values", r => { if (r.def.options.every(i => i._zod.values))
    return new Set(r.def.options.flatMap(i => Array.from(i._zod.values))); }), qe(e, "pattern", r => { if (r.def.options.every(i => i._zod.pattern)) {
    const i = r.def.options.map(s => s._zod.pattern);
    return new RegExp(`^(${i.map(s => _a(s.source)).join("|")})$`);
} }); const n = t.options.length === 1 ? t.options[0]._zod.run : null; e._zod.parse = (r, i) => { if (n)
    return n(r, i); let s = !1; const o = []; for (const a of t.options) {
    const c = a._zod.run({ value: r.value, issues: [] }, i);
    if (c instanceof Promise)
        o.push(c), s = !0;
    else {
        if (c.issues.length === 0)
            return c;
        o.push(c);
    }
} return s ? Promise.all(o).then(a => Lc(a, r, e, i)) : Lc(o, r, e, i); }; });
function _g(e) { const t = new Map; for (const n of e.options) {
    const r = n._zod.propValues?.[e.discriminator];
    if (!r || r.size === 0)
        throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(n)}"`);
    for (const i of r)
        if (t.has(i)) {
            if (i !== void 0)
                throw new Error(`Duplicate discriminator value "${String(i)}"`);
            t.set(i, null);
        }
        else
            t.set(i, n);
} return t; }
const bg = oe("$ZodDiscriminatedUnion", (e, t) => { t.inclusive = !1, Kl.init(e, t); const n = e._zod.parse; qe(e, "propValues", i => { const s = {}; let o = 0; for (const a of i.def.options) {
    const c = a._zod.propValues;
    if (!c || Object.keys(c).length === 0)
        throw new Error(`Invalid discriminated union option at index "${i.def.options.indexOf(a)}"`);
    c[i.def.discriminator]?.has(void 0) && o++;
    for (const [d, f] of Object.entries(c)) {
        Object.prototype.hasOwnProperty.call(s, d) || xn(s, d, new Set);
        for (const p of f)
            s[d].add(p);
    }
} return !i.def.unionFallback && o > 1 && s[i.def.discriminator]?.delete(void 0), s; }), t.options.forEach((i, s) => { const o = ba(i._zod.def); if (o && !Object.prototype.hasOwnProperty.call(o, t.discriminator))
    throw new Error(`Invalid discriminated union option at index "${s}"`); }); const r = Is(() => _g(t)); e._zod.parse = (i, s) => { const o = i.value; if (!qr(o))
    return i.issues.push({ code: "invalid_type", expected: "object", input: o, inst: e }), i; const a = o?.[t.discriminator], c = r.value.get(a); return c && (a !== void 0 || s.direction !== "backward") ? c._zod.run(i, s) : t.unionFallback || s.direction === "backward" ? n(i, s) : (i.issues.push({ code: "invalid_union", errors: [], note: "No matching discriminator", discriminator: t.discriminator, options: Array.from(r.value.keys()).filter(d => r.value.get(d) !== null), input: o, path: [t.discriminator], inst: e }), i); }; }), wg = oe("$ZodIntersection", (e, t) => { nt.init(e, t), e._zod.parse = (n, r) => { const i = n.value, s = t.left._zod.run({ value: i, issues: [] }, r), o = t.right._zod.run({ value: i, issues: [] }, r); return s instanceof Promise || o instanceof Promise ? Promise.all([s, o]).then(([c, d]) => Zc(n, c, d)) : Zc(n, s, o); }; });
function Ko(e, t) { if (e === t)
    return { valid: !0, data: e }; if (e instanceof Date && t instanceof Date && +e == +t)
    return { valid: !0, data: e }; if (vr(e) && vr(t)) {
    const n = Object.keys(t), r = Object.keys(e).filter(s => n.indexOf(s) !== -1), i = { ...e, ...t };
    Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
    for (const s of r) {
        if (s === "__proto__")
            continue;
        const o = Ko(e[s], t[s]);
        if (!o.valid)
            return { valid: !1, mergeErrorPath: [s, ...o.mergeErrorPath] };
        i[s] = o.data;
    }
    return { valid: !0, data: i };
} if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length)
        return { valid: !1, mergeErrorPath: [] };
    const n = [];
    for (let r = 0; r < e.length; r++) {
        const i = e[r], s = t[r], o = Ko(i, s);
        if (!o.valid)
            return { valid: !1, mergeErrorPath: [r, ...o.mergeErrorPath] };
        n.push(o.data);
    }
    return { valid: !0, data: n };
} return { valid: !1, mergeErrorPath: [] }; }
function Zc(e, t, n) { const r = new Map; let i; const s = new Map, o = (d, f) => { let p; if (d.code === "unrecognized_keys" && !d.path?.length)
    i ?? (i = d), p = d.keys;
else if (d.code === "invalid_key" && d.origin === "record" && d.path?.length === 1) {
    const g = String(d.path[0]);
    s.has(g) || s.set(g, d), p = [g];
}
else
    return !1; for (const g of p)
    r.has(g) || r.set(g, {}), r.get(g)[f] = !0; return !0; }; for (const d of t.issues)
    o(d, "l") || e.issues.push(d); for (const d of n.issues)
    o(d, "r") || e.issues.push(d); const a = [...r].filter(([, d]) => d.l && d.r).map(([d]) => d); if (a.length) {
    const d = i ? a.filter(f => i.keys.includes(f)) : [];
    d.length && e.issues.push({ ...i, keys: d });
    for (const f of a)
        !d.includes(f) && s.has(f) && e.issues.push(s.get(f));
} const c = Ko(t.value, n.value); if (!c.valid) {
    if (nn(e))
        return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
} return e.value = c.data, e; }
const kg = oe("$ZodTuple", (e, t) => { nt.init(e, t); const n = t.items, r = Jt.memoizer; r?.attach(e), e._zod.parse = (i, s) => { const o = i.value; if (!Array.isArray(o))
    return i.issues.push({ input: o, inst: e, expected: "tuple", code: "invalid_type" }), i; i.value = r ? r.alloc(e, i, [], s) : []; const a = [], c = Kc(n, "optin"), d = Kc(n, "optout"); if (!t.rest) {
    if (o.length < c)
        return i.issues.push({ code: "too_small", minimum: c, inclusive: !0, input: o, inst: e, origin: "array" }), i;
    o.length > n.length && i.issues.push({ code: "too_big", maximum: n.length, inclusive: !0, input: o, inst: e, origin: "array" });
} const f = new Array(n.length), p = t.rest ? s?.abortEarly : void 0; let g = !1; for (let m = 0; m < n.length; m++) {
    const b = n[m]._zod.run({ value: o[m], issues: [] }, s);
    b instanceof Promise ? a.push(b.then(y => { f[m] = y; })) : (f[m] = b, p && !g && b.issues.length && (g = nn(b)));
} if (t.rest && !g) {
    let m = n.length - 1;
    const b = o.slice(n.length);
    let y = i.issues.length;
    for (const w of b) {
        if (p && i.issues.length !== y) {
            if (nn(i, y))
                break;
            y = i.issues.length;
        }
        m++;
        const _ = t.rest._zod.run({ value: w, issues: [] }, s);
        _ instanceof Promise ? a.push(_.then(k => Wc(k, i, m))) : Wc(_, i, m);
    }
} return a.length ? Promise.all(a).then(() => Hc(f, i, n, o, d)) : Hc(f, i, n, o, d); }; });
function Kc(e, t) { for (let n = e.length - 1; n >= 0; n--)
    if (!(t === "optin" ? e[n]._zod.optin !== void 0 : e[n]._zod.optout === "optional"))
        return n + 1; return 0; }
function Wc(e, t, n) { e.issues.length && t.issues.push(...Dn(n, e.issues)), t.value[n] = e.value; }
function Hc(e, t, n, r, i) { for (let s = 0; s < n.length; s++) {
    const o = e[s], a = s < r.length;
    if (!a && s >= i && n[s]._zod.optin === "optional") {
        t.value.length = s;
        break;
    }
    if (o.issues.length) {
        if (!a && s >= i) {
            t.value.length = s;
            break;
        }
        t.issues.push(...Dn(s, o.issues));
    }
    t.value[s] = o.value;
} for (let s = t.value.length - 1; s >= r.length && (n[s]._zod.optout === "optional" && t.value[s] === void 0); s--)
    t.value.length = s; return t; }
const xg = oe("$ZodRecord", (e, t) => { nt.init(e, t); const n = Jt.memoizer; n?.attach(e), e._zod.parse = (r, i) => { const s = r.value; if (!vr(s))
    return r.issues.push({ expected: "record", code: "invalid_type", input: s, inst: e }), r; const o = [], a = t.keyType._zod.values; if (a && !t.partial) {
    r.value = n ? n.alloc(e, r, {}, i) : {};
    const c = new Set;
    for (const f of a)
        if (typeof f == "string" || typeof f == "number" || typeof f == "symbol") {
            if (c.add(typeof f == "number" ? f.toString() : f), f === "__proto__")
                continue;
            const p = t.keyType._zod.run({ value: f, issues: [] }, i);
            if (p instanceof Promise)
                throw new Error("Async schemas not supported in object keys currently");
            if (p.issues.length) {
                r.issues.push({ code: "invalid_key", origin: "record", issues: p.issues.map(b => Nn(b, i, dn())), input: f, path: [f], inst: e });
                continue;
            }
            const g = p.value;
            if (g === "__proto__")
                continue;
            const m = t.valueType._zod.run({ value: s[f], issues: [] }, i);
            m instanceof Promise ? o.push(m.then(b => { b.issues.length && r.issues.push(...Dn(f, b.issues)), r.value[g] = b.value; })) : (m.issues.length && r.issues.push(...Dn(f, m.issues)), r.value[g] = m.value);
        }
    let d;
    for (const f in s)
        if (!c.has(f))
            if (t.mode === "loose") {
                if (f === "__proto__")
                    continue;
                r.value[f] = s[f];
            }
            else
                d = d ?? [], d.push(f);
    d && d.length > 0 && r.issues.push({ code: "unrecognized_keys", input: s, inst: e, keys: d, continue: !0 });
}
else {
    r.value = n ? n.alloc(e, r, {}, i) : {};
    let c;
    for (const d of Reflect.ownKeys(s)) {
        if (d === "__proto__" || !Object.prototype.propertyIsEnumerable.call(s, d))
            continue;
        let f = t.keyType._zod.run({ value: d, issues: [] }, i);
        if (f instanceof Promise)
            throw new Error("Async schemas not supported in object keys currently");
        if (typeof d == "string" && Ea.test(d) && f.issues.length) {
            const b = t.keyType._zod.run({ value: Number(d), issues: [] }, i);
            if (b instanceof Promise)
                throw new Error("Async schemas not supported in object keys currently");
            b.issues.length === 0 && (f = b);
        }
        if (f.issues.length) {
            t.mode === "loose" ? r.value[d] = s[d] : a ? (c = c ?? [], c.push(d)) : r.issues.push({ code: "invalid_key", origin: "record", issues: f.issues.map(b => Nn(b, i, dn())), input: d, path: [d], inst: e });
            continue;
        }
        const g = f.value;
        if (g === "__proto__")
            continue;
        const m = t.valueType._zod.run({ value: s[d], issues: [] }, i);
        m instanceof Promise ? o.push(m.then(b => { b.issues.length && r.issues.push(...Dn(d, b.issues)), r.value[g] = b.value; })) : (m.issues.length && r.issues.push(...Dn(d, m.issues)), r.value[g] = m.value);
    }
    c && c.length > 0 && r.issues.push({ code: "unrecognized_keys", input: s, inst: e, keys: c, continue: !0 });
} return o.length ? Promise.all(o).then(() => r) : r; }; }), Sg = oe("$ZodEnum", (e, t) => { nt.init(e, t); const n = Fo(t.entries), r = new Set(n); e._zod.values = r, qe(e, "pattern", i => { const s = Fo(i.def.entries).filter(o => ep.has(typeof o)); return new RegExp(s.length ? `^(${s.map(o => yr(o.toString())).join("|")})$` : "^[^\\s\\S]$"); }), e._zod.parse = (i, s) => { const o = i.value; return r.has(o) || i.issues.push({ code: "invalid_value", values: n, input: o, inst: e }), i; }; }), Ig = oe("$ZodLiteral", (e, t) => { nt.init(e, t); const n = new Set(t.values); e._zod.values = n, qe(e, "pattern", r => { const i = r.def.values; return new RegExp(i.length ? `^(${i.map(s => typeof s == "string" ? yr(s) : s ? yr(s.toString()) : String(s)).join("|")})$` : "^[^\\s\\S]$"); }), e._zod.parse = (r, i) => { const s = r.value; return n.has(s) || r.issues.push({ code: "invalid_value", values: t.values, input: s, inst: e }), r; }; }), Ag = oe("$ZodTransform", (e, t) => { nt.init(e, t), e._zod.optin = "optional", Jt.memoizer?.guard(e), e._zod.parse = (n, r) => { if (r.direction === "backward")
    throw new Ol(e.constructor.name); const i = t.transform(n.value, n); if (r.async)
    return (i instanceof Promise ? i : Promise.resolve(i)).then(o => (n.value = o, n)); if (i instanceof Promise)
    throw new tr; return n.value = i, n; }; });
function Vc(e, t) { return e.value = t.issues.length ? void 0 : t.value, e; }
const Wl = oe("$ZodOptional", (e, t) => { nt.init(e, t), qe(e, "optin", n => n.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", qe(e, "values", n => { const r = n.def.innerType._zod.values; return r ? new Set([...r, void 0]) : void 0; }), qe(e, "pattern", n => { const r = n.def.innerType._zod.pattern; return r ? new RegExp(`^(${_a(r.source)})?$`) : void 0; }), e._zod.parse = (n, r) => { if (n.value === void 0) {
    if (t.innerType._zod.optin !== "defaulted")
        return n;
    const i = t.innerType._zod.run({ value: n.value, issues: [] }, r);
    return i instanceof Promise ? i.then(s => Vc(n, s)) : Vc(n, i);
} return t.innerType._zod.run(n, r); }; }), Eg = oe("$ZodExactOptional", (e, t) => { Wl.init(e, t), qe(e, "values", n => n.def.innerType._zod.values), qe(e, "pattern", n => n.def.innerType._zod.pattern), e._zod.parse = (n, r) => t.innerType._zod.run(n, r); }), Cg = oe("$ZodNullable", (e, t) => { nt.init(e, t), qe(e, "optin", n => n.def.innerType._zod.optin), qe(e, "optout", n => n.def.innerType._zod.optout), qe(e, "pattern", n => { const r = n.def.innerType._zod.pattern; return r ? new RegExp(`^(${_a(r.source)}|null)$`) : void 0; }), qe(e, "values", n => n.def.innerType._zod.values ? new Set([...n.def.innerType._zod.values, null]) : void 0), e._zod.parse = (n, r) => n.value === null ? n : t.innerType._zod.run(n, r); }), Og = oe("$ZodDefault", (e, t) => { nt.init(e, t), e._zod.optin = "defaulted", qe(e, "values", n => n.def.innerType._zod.values), e._zod.parse = (n, r) => { if (r.direction === "backward")
    return t.innerType._zod.run(n, r); if (n.value === void 0)
    return n.value = t.defaultValue, n; const i = t.innerType._zod.run(n, r); return i instanceof Promise ? i.then(s => Yc(s, t)) : Yc(i, t); }; });
function Yc(e, t) { return e.value === void 0 && (e.value = t.defaultValue), e; }
const Rg = oe("$ZodPrefault", (e, t) => { nt.init(e, t), e._zod.optin = "defaulted", qe(e, "values", n => n.def.innerType._zod.values), e._zod.parse = (n, r) => (r.direction === "backward" || n.value === void 0 && (n.value = t.defaultValue), t.innerType._zod.run(n, r)); }), Tg = oe("$ZodNonOptional", (e, t) => { nt.init(e, t), qe(e, "values", n => { const r = n.def.innerType._zod.values; return r ? new Set([...r].filter(i => i !== void 0)) : void 0; }), e._zod.parse = (n, r) => { const i = t.innerType._zod.run(n, r); return i instanceof Promise ? i.then(s => Gc(s, e)) : Gc(i, e); }; });
function Gc(e, t) { return !e.issues.length && e.value === void 0 && e.issues.push({ code: "invalid_type", expected: "nonoptional", input: e.value, inst: t }), e; }
function qc(e, t, n, r) { return t.issues.length ? (e.value = n.catchValue({ ...t, value: e.value, error: { issues: t.issues.map(i => Nn(i, r, dn())) }, input: e.value }), e) : (e.value = t.value, t.memo && (e.memo = !0), e); }
const zg = oe("$ZodCatch", (e, t) => { nt.init(e, t), qe(e, "optin", n => n.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), qe(e, "optout", n => n.def.innerType._zod.optout), qe(e, "values", n => n.def.innerType._zod.values), e._zod.parse = (n, r) => { if (r.direction === "backward")
    return t.innerType._zod.run(n, r); const i = t.innerType._zod.run({ value: n.value, issues: [] }, r); return i instanceof Promise ? i.then(s => qc(n, s, t, r)) : qc(n, i, t, r); }; }), Pg = oe("$ZodPipe", (e, t) => { nt.init(e, t), qe(e, "values", n => n.def.in._zod.values), qe(e, "optin", n => n.def.in._zod.optin), qe(e, "optout", n => n.def.out._zod.optout), qe(e, "propValues", n => n.def.in._zod.propValues), e._zod.parse = (n, r) => { if (r.direction === "backward") {
    const s = t.out._zod.run(n, r);
    return s instanceof Promise ? s.then(o => Di(o, t.in, r)) : Di(s, t.in, r);
} const i = t.in._zod.run(n, r); return i instanceof Promise ? i.then(s => Di(s, t.out, r)) : Di(i, t.out, r); }; });
function Di(e, t, n) { return e.issues.some(r => r.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({ value: e.value, issues: e.issues }, n); }
const Dg = oe("$ZodReadonly", (e, t) => { nt.init(e, t), qe(e, "propValues", n => n.def.innerType._zod.propValues), qe(e, "values", n => n.def.innerType._zod.values), qe(e, "optin", n => n.def.innerType?._zod?.optin), qe(e, "optout", n => n.def.innerType?._zod?.optout), e._zod.parse = (n, r) => { if (r.direction === "backward")
    return t.innerType._zod.run(n, r); const i = t.innerType._zod.run(n, r); return i instanceof Promise ? i.then(Jc) : Jc(i); }; });
function Jc(e) { return e.memo || (e.value = Object.freeze(e.value)), e; }
const $g = oe("$ZodCustom", (e, t) => { Mt.init(e, t), nt.init(e, t), e._zod.parse = (n, r) => n, e._zod.check = n => { const r = n.value, i = t.fn(r); if (i instanceof Promise)
    return i.then(s => Xc(s, n, r, e)); Xc(i, n, r, e); }; });
function Xc(e, t, n, r) { if (!e) {
    const i = { code: "custom", input: n, inst: r, path: [...r._zod.def.path ?? []], continue: !r._zod.def.abort };
    r._zod.def.params && (i.params = r._zod.def.params), t.issues.push(Jr(i));
} }
class Ng extends Error {
    constructor() { super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError"; }
}
const Wo = "~memo", Qc = [];
function Hl(e) { return e !== null && typeof e == "object"; }
function ko(e) { return e.map(t => t.path ? { ...t, path: t.path.slice() } : { ...t }); }
const Vl = new WeakMap, jr = 0, Hi = 1, Kr = 2;
function Vi(e, t, n) { const r = Vl.get(e); if (r !== void 0)
    return r ? Kr : jr; if (t.has(e))
    return Kr; t.add(e); let i = jr; const s = f => { if (i !== Kr && f?._zod) {
    const p = Vi(f, t);
    p > i && (i = p);
} }, o = (f, p) => { let g = jr; for (const m of Reflect.ownKeys(f)) {
    const b = Object.getOwnPropertyDescriptor(f, m);
    if (!b.enumerable)
        continue;
    const y = b.get ? Hi : b.value?._zod ? Vi(b.value, t) : jr;
    y > g && (g = y);
} return g; }, a = f => { f > i && (i = f); }, c = e._zod.def; switch (c.type) {
    case "object": {
        const f = ba(c);
        a(f ? o(f) : Hi), s(c.catchall);
        break;
    }
    case "array":
        s(c.element);
        break;
    case "tuple":
        for (const f of c.items)
            s(f);
        s(c.rest);
        break;
    case "record":
    case "map":
        s(c.keyType), s(c.valueType);
        break;
    case "set":
        s(c.valueType);
        break;
    case "union":
        for (const f of c.options)
            s(f);
        break;
    case "intersection":
        s(c.left), s(c.right);
        break;
    case "optional":
    case "nullable":
    case "default":
    case "prefault":
    case "catch":
    case "readonly":
    case "nonoptional":
    case "promise":
    case "success":
        s(c.innerType);
        break;
    case "pipe":
        s(c.in), s(c.out);
        break;
    case "function":
        s(c.input), s(c.output);
        break;
    case "lazy": {
        const f = c._cachedInner ?? void 0;
        a(f ? Vi(f, t) : Hi);
        break;
    }
    case "template_literal":
    case "string":
    case "number":
    case "int":
    case "boolean":
    case "bigint":
    case "symbol":
    case "undefined":
    case "null":
    case "void":
    case "never":
    case "any":
    case "unknown":
    case "date":
    case "nan":
    case "enum":
    case "literal":
    case "file":
    case "transform":
    case "custom": break;
    default: for (const f in c) {
        const p = Object.getOwnPropertyDescriptor(c, f);
        if (!p || p.get)
            continue;
        const g = p.value;
        if (!(!g || typeof g != "object")) {
            if (g._zod)
                s(g);
            else if (Array.isArray(g))
                for (const m of g)
                    s(m);
        }
    }
} return t.delete(e), Mg(e, i); }
function Mg(e, t) { return t !== Hi && Vl.set(e, t === Kr), t; }
function Bg(e, t) { let n = e.buckets.get(t); return n || (n = new WeakMap, e.buckets.set(t, n)), n; }
let $i;
const Ni = [], jg = { alloc(e, t, n) { const r = $i; if (!r)
        return n; $i = void 0; const i = { value: n, issues: null }; return r.set(t.value, i), Ni.push(i), n; }, guard(e) { var t; (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => { const n = e._zod.parse, r = (i, s) => { if (s.direction !== "backward" && Ug(s, i.value))
        throw new Ng; return n(i, s); }; e._zod.parse = r, e._zod.run === n && (e._zod.run = r); }); }, attach(e) { var t; let n, r = !1, i, s; (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => { const o = e._zod.parse, a = (c, d) => { if (n === void 0) {
        const _ = Vi(e, new Set);
        if (_ === jr)
            return e._zod.parse = o, e._zod.run === a && (e._zod.run = o), o(c, d);
        _ === Kr || r ? n = !0 : r = !0;
    } const f = c.value; if (!Hl(f))
        return o(c, d); let p = d[Wo]; p || (p = { buckets: new WeakMap, backEdges: void 0 }, d[Wo] = p); let g; i === d ? g = s : (g = Bg(p, e), i = d, s = g); const m = g.get(f); if (m)
        return c.value = m.value, m.issues ? m.issues.length && c.issues.push(...ko(m.issues)) : (c.memo = !0, p.backEdges ?? (p.backEdges = new WeakSet), p.backEdges.add(m.value)), c; $i = g; const b = Ni.length, y = o(c, d); $i = void 0; const w = Ni.length > b ? Ni.pop() : void 0; return y instanceof Promise ? y.then(_ => (w && (w.issues = _.issues.length ? ko(_.issues) : Qc), _)) : (w && (w.issues = y.issues.length ? ko(y.issues) : Qc), y); }; e._zod.parse = a, e._zod.run === o && (e._zod.run = a); }); } };
function Fg() { return jg; }
function Ug(e, t) { const n = e[Wo]?.backEdges; return n !== void 0 && Hl(t) && n.has(t); }
const Lg = () => { const e = { string: { unit: "characters", verb: "to have" }, file: { unit: "bytes", verb: "to have" }, array: { unit: "items", verb: "to have" }, set: { unit: "items", verb: "to have" }, map: { unit: "entries", verb: "to have" } }; function t(s) { return e[s] ?? null; } const n = { regex: "input", email: "email address", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO datetime", date: "ISO date", time: "ISO time", duration: "ISO duration", ipv4: "IPv4 address", ipv6: "IPv6 address", mac: "MAC address", cidrv4: "IPv4 range", cidrv6: "IPv6 range", base64: "base64-encoded string", base64url: "base64url-encoded string", json_string: "JSON string", e164: "E.164 number", currency_code: "currency code", credit_card: "credit card number", iban: "IBAN", jwt: "JWT", template_literal: "input" }, r = { nan: "NaN" }; function i(s, o) { return s === "number" && typeof o == "number" && !Number.isFinite(o) ? String(o) : r[s] ?? s; } return s => { switch (s.code) {
    case "invalid_type": {
        const o = i(s.expected), a = dp(s.input), c = i(a, s.input);
        return `Invalid input: expected ${o}, received ${c}`;
    }
    case "invalid_value": return s.values.length === 1 ? `Invalid input: expected ${Sl(s.values[0])}` : `Invalid option: expected one of ${Pc(s.values, "|")}`;
    case "too_big": {
        const o = s.exact ? "exactly " : s.inclusive ? "<=" : "<", a = t(s.origin);
        return a ? `Too big: expected ${s.origin ?? "value"} to have ${o}${s.maximum.toString()} ${a.unit ?? "elements"}` : `Too big: expected ${s.origin ?? "value"} to be ${o}${s.maximum.toString()}`;
    }
    case "too_small": {
        const o = s.exact ? "exactly " : s.inclusive ? ">=" : ">", a = t(s.origin);
        return a ? `Too small: expected ${s.origin} to have ${o}${s.minimum.toString()} ${a.unit}` : `Too small: expected ${s.origin} to be ${o}${s.minimum.toString()}`;
    }
    case "invalid_format": {
        const o = s;
        return o.format === "starts_with" ? `Invalid string: must start with "${o.prefix}"` : o.format === "ends_with" ? `Invalid string: must end with "${o.suffix}"` : o.format === "includes" ? `Invalid string: must include "${o.includes}"` : o.format === "regex" ? `Invalid string: must match pattern ${o.pattern}` : `Invalid ${n[o.format] ?? s.format}`;
    }
    case "not_multiple_of": return `Invalid number: must be a multiple of ${s.divisor}`;
    case "unrecognized_keys": return `Unrecognized key${s.keys.length > 1 ? "s" : ""}: ${Pc(s.keys, ", ")}`;
    case "invalid_key": return `Invalid key in ${s.origin}`;
    case "invalid_union": return s.options && Array.isArray(s.options) && s.options.length > 0 ? `Invalid discriminator value. Expected ${s.options.map(a => `'${a}'`).join(" | ")}` : s.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
    case "invalid_element": return `Invalid value in ${s.origin}`;
    default: return "Invalid input";
} }; };
function Zg() { return { localeError: Lg() }; }
var eu;
class Kg {
    constructor() { this._map = new WeakMap, this._idmap = new Map; }
    add(t, ...n) { const r = n[0]; return this._map.set(t, r), r && typeof r == "object" && "id" in r && this._idmap.set(r.id, t), this; }
    clear() { return this._map = new WeakMap, this._idmap = new Map, this; }
    remove(t) { const n = this._map.get(t); return n && typeof n == "object" && "id" in n && this._idmap.delete(n.id), this._map.delete(t), this; }
    get(t) { const n = t._zod.parent; if (n) {
        const r = { ...this.get(n) ?? {} };
        delete r.id;
        const i = { ...r, ...this._map.get(t) };
        return Object.keys(i).length ? i : void 0;
    } return this._map.get(t); }
    has(t) { return this._map.has(t); }
}
function Wg() { return new Kg; }
(eu = globalThis).__zod_globalRegistry ?? (eu.__zod_globalRegistry = Wg());
const Fr = globalThis.__zod_globalRegistry;
function Yl(e) { return e.checks && (e.checks = [...e.checks]), e; }
function Hg(e, t) { return new e(Yl({ type: "string", ...Oe(t) })); }
function Vg(e, t) { return new e({ type: "string", format: "email", check: "string_format", abort: !1, ...Oe(t) }); }
function Yg(e, t) { return new e({ type: "string", format: "guid", check: "string_format", abort: !1, ...Oe(t) }); }
function Gl(e, t) { return new e({ type: "string", format: "uuid", check: "string_format", abort: !1, ...Oe(t) }); }
function Gg(e, t) { return new e({ type: "string", format: "uuid", check: "string_format", abort: !1, version: "v4", ...Oe(t) }); }
function qg(e, t) { return new e({ type: "string", format: "uuid", check: "string_format", abort: !1, version: "v6", ...Oe(t) }); }
function Jg(e, t) { return new e({ type: "string", format: "uuid", check: "string_format", abort: !1, version: "v7", ...Oe(t) }); }
function Xg(e, t) { return new e({ type: "string", format: "url", check: "string_format", abort: !1, ...Oe(t) }); }
function Qg(e, t) { return new e({ type: "string", format: "emoji", check: "string_format", abort: !1, ...Oe(t) }); }
function ev(e, t) { return new e({ type: "string", format: "nanoid", check: "string_format", abort: !1, ...Oe(t) }); }
function tv(e, t) { return new e({ type: "string", format: "cuid", check: "string_format", abort: !1, ...Oe(t) }); }
function nv(e, t) { return new e({ type: "string", format: "cuid2", check: "string_format", abort: !1, ...Oe(t) }); }
function rv(e, t) { return new e({ type: "string", format: "ulid", check: "string_format", abort: !1, ...Oe(t) }); }
function iv(e, t) { return new e({ type: "string", format: "xid", check: "string_format", abort: !1, ...Oe(t) }); }
function sv(e, t) { return new e({ type: "string", format: "ksuid", check: "string_format", abort: !1, ...Oe(t) }); }
function ov(e, t) { return new e({ type: "string", format: "ipv4", check: "string_format", abort: !1, ...Oe(t) }); }
function av(e, t) { return new e({ type: "string", format: "ipv6", check: "string_format", abort: !1, ...Oe(t) }); }
function cv(e, t) { return new e({ type: "string", format: "cidrv4", check: "string_format", abort: !1, ...Oe(t) }); }
function uv(e, t) { return new e({ type: "string", format: "cidrv6", check: "string_format", abort: !1, ...Oe(t) }); }
function lv(e, t) { return new e({ type: "string", format: "base64", check: "string_format", abort: !1, ...Oe(t) }); }
function dv(e, t) { return new e({ type: "string", format: "base64url", check: "string_format", abort: !1, ...Oe(t) }); }
function fv(e, t) { return new e({ type: "string", format: "e164", check: "string_format", abort: !1, ...Oe(t) }); }
function hv(e, t) { return new e({ type: "string", format: "jwt", check: "string_format", abort: !1, ...Oe(t) }); }
function ql(e, t) { return new e({ type: "string", format: "datetime", check: "string_format", offset: !1, local: !1, precision: null, ...Oe(t) }); }
function Jl(e, t) { return new e({ type: "string", format: "date", check: "string_format", ...Oe(t) }); }
function pv(e, t) { return new e({ type: "string", format: "time", check: "string_format", precision: null, ...Oe(t) }); }
function mv(e, t) { return new e({ type: "string", format: "duration", check: "string_format", ...Oe(t) }); }
function gv(e, t) { return new e(Yl({ type: "number", checks: [], ...Oe(t) })); }
function vv(e, t) { return new e({ type: "number", check: "number_format", abort: !1, format: "safeint", ...Oe(t) }); }
function yv(e, t) { return new e({ type: "boolean", ...Oe(t) }); }
function _v(e) { return new e({ type: "unknown" }); }
function bv(e, t) { return new e({ type: "never", ...Oe(t) }); }
function tu(e, t) { return new zl({ check: "less_than", ...Oe(t), value: e, inclusive: !1 }); }
function xo(e, t) { return new zl({ check: "less_than", ...Oe(t), value: e, inclusive: !0 }); }
function nu(e, t) { return new Pl({ check: "greater_than", ...Oe(t), value: e, inclusive: !1 }); }
function So(e, t) { return new Pl({ check: "greater_than", ...Oe(t), value: e, inclusive: !0 }); }
function ru(e, t) { return new gm({ check: "multiple_of", ...Oe(t), value: e }); }
function Xl(e, t) { return new ym({ check: "max_length", ...Oe(t), maximum: e }); }
function ss(e, t) { return new _m({ check: "min_length", ...Oe(t), minimum: e }); }
function Ql(e, t) { return new bm({ check: "length_equals", ...Oe(t), length: e }); }
function wv(e, t) { return new wm({ check: "string_format", format: "regex", ...Oe(t), pattern: e }); }
function kv(e) { return new km({ check: "string_format", format: "lowercase", ...Oe(e) }); }
function xv(e) { return new xm({ check: "string_format", format: "uppercase", ...Oe(e) }); }
function Sv(e, t) { return new Sm({ check: "string_format", format: "includes", ...Oe(t), includes: e }); }
function Iv(e, t) { return new Im({ check: "string_format", format: "starts_with", ...Oe(t), prefix: e }); }
function Av(e, t) { return new Am({ check: "string_format", format: "ends_with", ...Oe(t), suffix: e }); }
function Sr(e) { return new Em({ check: "overwrite", tx: e }); }
function Ev(e) { return Sr(t => t.normalize(e)); }
function Cv() { return Sr(e => e.trim()); }
function Ov() { return Sr(e => e.toLowerCase()); }
function Rv() { return Sr(e => e.toUpperCase()); }
function Tv() { return Sr(e => Xh(e)); }
function zv(e, t, n) { return new e({ type: "array", element: t, ...Oe(n) }); }
function Pv(e, t, n) { return new e({ type: "custom", check: "custom", fn: t, ...Oe(n) }); }
function Dv(e, t) { const n = $v(r => (r.addIssue = i => { if (typeof i == "string")
    r.issues.push(Jr(i, r.value, n._zod.def));
else {
    const s = i;
    s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), "input" in s || (s.input = r.value), s.inst ?? (s.inst = n), s.continue ?? (s.continue = !n._zod.def.abort), r.issues.push(Jr(s));
} }, e(r.value, r)), t); return n; }
function $v(e, t) { const n = new Mt({ check: "custom", ...Oe(t) }); return n._zod.check = e, n; }
function Wr(e, ...t) { for (const n of t)
    for (const r of Reflect.ownKeys(n))
        Object.prototype.propertyIsEnumerable.call(n, r) && xn(e, r, n[r]); return e; }
function ed(e) { let t = e?.target ?? "draft-2020-12"; return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), { processors: e.processors ?? {}, metadataRegistry: e?.metadata ?? Fr, target: t, unrepresentable: e?.unrepresentable ?? "throw", override: e?.override ?? (() => { }), io: e?.io ?? "output", counter: 0, seen: new Map, sharedDefsExtractedFor: void 0, sharedEmitDoneFor: void 0, cycles: e?.cycles ?? "ref", reused: e?.reused ?? "inline", intersections: [], deferred: [], external: e?.external ?? void 0 }; }
function Bn(e, t, n, r, i) { const s = typeof t.unrepresentable == "function" ? t.unrepresentable({ zodSchema: e, path: r.path, message: i }) : t.unrepresentable; if (s === "any")
    return !1; if (s === void 0 || s === "throw")
    throw new Error(i); return Object.assign(n, s), !0; }
function lt(e, t, n = { path: [], schemaPath: [] }) { var r; const i = e._zod.def, s = t.seen.get(e); if (s)
    return s.count++, n.schemaPath.includes(e) && (s.cycle = n.path), s.schema; const o = { schema: {}, count: 1, cycle: void 0, path: n.path }; t.seen.set(e, o), t.sharedDefsExtractedFor = void 0, t.sharedEmitDoneFor = void 0; const a = e._zod.toJSONSchema?.(); if (a)
    o.schema = a;
else {
    const f = { ...n, schemaPath: [...n.schemaPath, e], path: n.path };
    if (e._zod.processJSONSchema)
        e._zod.processJSONSchema(t, o.schema, f);
    else {
        const g = o.schema, m = t.processors[i.type];
        if (!m)
            throw new Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
        m(e, t, g, f);
    }
    const p = e._zod.parent;
    p && (o.ref || (o.ref = p), lt(p, t, f), t.seen.get(p).isParent = !0);
} const c = t.metadataRegistry.get(e); return c && Wr(o.schema, c), t.io === "input" && Tt(e) && (delete o.schema.examples, delete o.schema.default), t.io === "input" && "_prefault" in o.schema && ((r = o.schema).default ?? (r.default = o.schema._prefault)), delete o.schema._prefault, t.seen.get(e).schema; }
function iu(e) { return e.replace(/~/g, "~0").replace(/\//g, "~1"); }
function td(e, t) {
    const n = e.seen.get(t);
    if (!n)
        throw new Error("Unprocessed schema. This is a bug in Zod.");
    if (e.external && e.sharedDefsExtractedFor === e.external)
        return;
    const r = new Map;
    for (const o of e.seen.entries()) {
        const a = e.metadataRegistry.get(o[0])?.id;
        if (a) {
            const c = r.get(a);
            if (c && c !== o[0])
                throw new Error(`Duplicate schema id "${a}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
            r.set(a, o[0]);
        }
    }
    const i = o => { const a = e.target === "draft-2020-12" ? "$defs" : "definitions"; if (e.external) {
        const p = e.external.registry.get(o[0])?.id, g = e.external.uri ?? (b => b);
        if (p)
            return { ref: g(p) };
        const m = o[1].defId ?? o[1].schema.id ?? `schema${e.counter++}`;
        return o[1].defId = m, { defId: m, ref: `${g("__shared")}#/${a}/${iu(m)}` };
    } const c = "#", d = `${c}/${a}/`; if (o[1] === n && !o[1].schema.id)
        return { ref: c }; const f = o[1].schema.id ?? `__schema${e.counter++}`; return { defId: f, ref: d + iu(f) }; }, s = o => { if (o[1].schema.$ref)
        return; const a = o[1], { ref: c, defId: d } = i(o); a.def = { ...a.schema }, d && (a.defId = d); const f = a.schema; for (const p in f)
        delete f[p]; f.$ref = c; };
    if (e.cycles === "throw")
        for (const o of e.seen.entries()) {
            const a = o[1];
            if (a.cycle)
                throw new Error(`Cycle detected: #/${a.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
        }
    for (const o of e.seen.entries()) {
        const a = o[1];
        if (t === o[0]) {
            s(o);
            continue;
        }
        if (e.external) {
            const d = e.external.registry.get(o[0])?.id;
            if (t !== o[0] && d) {
                s(o);
                continue;
            }
        }
        if (e.metadataRegistry.get(o[0])?.id) {
            s(o);
            continue;
        }
        if (a.cycle) {
            s(o);
            continue;
        }
        a.count > 1 && e.reused === "ref" && s(o);
    }
    e.external && (e.sharedDefsExtractedFor = e.external);
}
function nd(e) { const t = e.anyOf; if (!Array.isArray(t) || t.length === 0 || e.type !== void 0)
    return; const n = []; for (const r of t) {
    if (!r || typeof r != "object")
        return;
    nd(r);
    const i = Object.keys(r);
    if (i.length !== 1 || i[0] !== "type")
        return;
    const s = r.type;
    for (const o of Array.isArray(s) ? s : [s]) {
        if (typeof o != "string")
            return;
        n.includes(o) || n.push(o);
    }
} delete e.anyOf, e.type = n.length === 1 ? n[0] : n; }
const rd = new Set(["type", "properties", "required", "additionalProperties"]), su = ["oneOf", "anyOf"];
function ou(e) { const t = e.additionalProperties; return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null; }
function Ho(e) { const t = []; for (const s of e) {
    if (typeof s != "object" || s.type !== "object")
        return null;
    for (const o in s)
        if (!rd.has(o))
            return null;
    t.push(s);
} const n = {}, r = new Set; for (const s of t) {
    for (const o in s.properties) {
        if (Object.prototype.hasOwnProperty.call(n, o))
            continue;
        const a = [];
        for (const d of t) {
            const f = d.properties?.[o] ?? ou(d);
            f != null && (a.some(p => JSON.stringify(p) === JSON.stringify(f)) || a.push(f));
        }
        const c = a.length === 1 ? a[0] : Ho(a) ?? { allOf: a };
        xn(n, o, c);
    }
    for (const o of s.required ?? [])
        r.add(o);
} const i = { type: "object", properties: n }; if (r.size && (i.required = [...r]), t.every(s => s.additionalProperties === !1))
    i.additionalProperties = !1;
else {
    const s = [];
    for (const o of t) {
        const a = ou(o);
        a && !s.some(c => JSON.stringify(c) === JSON.stringify(a)) && s.push(a);
    }
    s.length === 1 ? i.additionalProperties = s[0] : s.length > 1 && (i.additionalProperties = { allOf: s });
} return i; }
function Nv(e) { const t = e.allOf; if (!Array.isArray(t) || t.length < 2)
    return; for (const i of rd)
    if (i in e)
        return; const n = t.filter(i => su.some(s => Array.isArray(i[s]))); let r = null; if (!n.length)
    r = Ho(t);
else {
    const i = n[0], s = su.find(c => Array.isArray(i[c]));
    if (Object.keys(i).length !== 1)
        return;
    const o = t.filter(c => c !== i), a = i[s].map(c => Ho([...o, c]));
    if (a.some(c => !c))
        return;
    r = { [s]: a };
} r && (delete e.allOf, Wr(e, r)); }
function id(e, t) { const n = e.seen.get(t); if (!n)
    throw new Error("Unprocessed schema. This is a bug in Zod."); const r = a => { const c = e.seen.get(a); if (c.ref === null)
    return; const d = c.def ?? c.schema, f = { ...d }, p = c.ref; if (c.ref = null, p) {
    r(p);
    const m = e.seen.get(p), b = m.schema;
    if (b.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (d.allOf = d.allOf ?? [], d.allOf.push(b)) : Wr(d, b), Wr(d, f), a._zod.parent === p)
        for (const w in d)
            w === "$ref" || w === "allOf" || w in f || delete d[w];
    if (b.$ref && m.def)
        for (const w in d)
            w === "$ref" || w === "allOf" || w in m.def && JSON.stringify(d[w]) === JSON.stringify(m.def[w]) && delete d[w];
} const g = a._zod.parent; if (g && g !== p) {
    r(g);
    const m = e.seen.get(g);
    if (m?.schema.$ref && (d.$ref = m.schema.$ref, m.def))
        for (const b in d)
            b === "$ref" || b === "allOf" || b in m.def && JSON.stringify(d[b]) === JSON.stringify(m.def[b]) && delete d[b];
} e.override({ zodSchema: a, jsonSchema: d, path: c.path ?? [] }); }; if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (const a of [...e.seen.entries()].reverse())
        r(a[0]);
    if (e.target !== "openapi-3.0")
        for (const a of e.seen.entries())
            nd(a[1].def ?? a[1].schema);
    for (const a of e.deferred)
        a();
    if (e.intersections.length) {
        const a = new Map;
        for (const c of e.seen.values())
            for (const d of [c.schema, c.def]) {
                const f = d?.allOf;
                if (!Array.isArray(f))
                    continue;
                const p = a.get(f);
                p ? p.push(d) : a.set(f, [d]);
            }
        for (const c of e.intersections)
            for (const d of a.get(c) ?? [])
                Nv(d);
    }
} const i = {}; if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
    const a = e.external.registry.get(t)?.id;
    if (!a)
        throw new Error("Schema is missing an `id` property");
    i.$id = e.external.uri(a);
} Wr(i, n.defId ? n.schema : n.def ?? n.schema); const s = e.metadataRegistry.get(t)?.id; s !== void 0 && i.id === s && delete i.id; const o = e.external?.defs ?? {}; if (!e.external || e.sharedEmitDoneFor !== e.external)
    for (const a of e.seen.entries()) {
        const c = a[1];
        c.def && c.defId && (c.def.id === c.defId && delete c.def.id, xn(o, c.defId, c.def));
    } e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(o).length > 0 && (e.target === "draft-2020-12" ? i.$defs = o : i.definitions = o); try {
    const a = JSON.parse(JSON.stringify(i));
    return Object.defineProperty(a, "~standard", { value: { ...t["~standard"], jsonSchema: { input: os(t, "input", e.processors), output: os(t, "output", e.processors) } }, enumerable: !1, writable: !1 }), a;
}
catch {
    throw new Error("Error converting schema to JSON.");
} }
function Tt(e, t) { const n = t ?? { seen: new Set }; if (n.seen.has(e))
    return !1; n.seen.add(e); const r = e._zod.def; if (r.type === "transform")
    return !0; if (r.type === "array")
    return Tt(r.element, n); if (r.type === "set")
    return Tt(r.valueType, n); if (r.type === "lazy")
    return Tt(r.getter(), n); if (r.type === "promise" || r.type === "optional" || r.type === "nonoptional" || r.type === "nullable" || r.type === "readonly" || r.type === "default" || r.type === "prefault" || r.type === "catch")
    return Tt(r.innerType, n); if (r.type === "intersection")
    return Tt(r.left, n) || Tt(r.right, n); if (r.type === "record" || r.type === "map")
    return Tt(r.keyType, n) || Tt(r.valueType, n); if (r.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : Tt(r.in, n) || Tt(r.out, n); if (r.type === "object") {
    for (const i in r.shape)
        if (Tt(r.shape[i], n))
            return !0;
    return !1;
} if (r.type === "union") {
    for (const i of r.options)
        if (Tt(i, n))
            return !0;
    return !1;
} if (r.type === "tuple") {
    for (const i of r.items)
        if (Tt(i, n))
            return !0;
    return !!(r.rest && Tt(r.rest, n));
} return !1; }
const Mv = (e, t = {}) => n => { const r = ed({ ...n, processors: t }); return lt(e, r), td(r, e), id(r, e); }, os = (e, t, n = {}) => r => { const { libraryOptions: i, target: s } = r ?? {}, o = ed({ ...i ?? {}, target: s, io: t, processors: n }); return lt(e, o), td(o, e), id(o, e); }, _r = (e, t, n) => { (e[t] === void 0 || n > e[t]) && (e[t] = n); }, br = (e, t, n) => { (e[t] === void 0 || n < e[t]) && (e[t] = n); }, au = (e, t) => { _r(e, "minimum", t), br(e, "maximum", t); }, sd = (e, t) => { e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t); }, od = (e, t) => { e.patterns ?? (e.patterns = new Set), e.patterns.add(t); }, ad = (e, t) => { e.mime = e.mime ? e.mime.filter(n => t.includes(n)) : [...t]; }, cd = (e, t) => { e.format = t, t.includes("int") && (e.isInt = !0); }, cu = (e, t) => _r(e, "minimum", t.minimum), uu = (e, t) => br(e, "maximum", t.maximum), lu = e => (t, n) => { cd(t, n.format); const [r, i] = e[n.format]; _r(t, "minimum", r), br(t, "maximum", i); }, Bv = { greater_than: (e, t) => _r(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value), less_than: (e, t) => br(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value), multiple_of: (e, t) => sd(e, t.value), number_format: lu(Il), bigint_format: lu(np), min_length: cu, max_length: uu, length_equals: (e, t) => au(e, t.length), min_size: cu, max_size: uu, size_equals: (e, t) => au(e, t.size), string_format: (e, t) => { cd(e, t.format), t.pattern && od(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0); }, mime_type: (e, t) => ad(e, t.mime) };
function Yt(e) { const t = {}, n = e._zod.def, r = e._zod.traits.has("$ZodCheck") ? [e, ...n.checks ?? []] : n.checks ?? []; for (const s of r)
    Bv[s._zod.def.check]?.(t, s._zod.def); const i = e._zod.bag; i.minimum !== void 0 && _r(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && _r(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && br(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && br(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && sd(t, i.multipleOf), i.format !== void 0 && (t.format ?? (t.format = i.format), i.format.includes("int") && (t.isInt = !0)), i.mime && ad(t, i.mime); for (const s of i.patterns ?? [])
    od(t, s); return t; }
const jv = { guid: "uuid", url: "uri", datetime: "date-time", json_string: "json-string", regex: "" }, Fv = new Map([[Fl, rm], [Ra, im]]), ud = e => Fv.get(e) ?? e, Uv = (e, t, n, r) => { const i = n; i.type = "string"; const { minimum: s, maximum: o, format: a, patterns: c, contentEncoding: d, laxFormat: f } = Yt(e); if (typeof s == "number" && (i.minLength = s), typeof o == "number" && (i.maxLength = o), a && (i.format = jv[a] ?? a, i.format === "" && delete i.format, (a === "time" || f) && delete i.format), d && (i.contentEncoding = d), c && c.size > 0) {
    const p = [...c].map(ud);
    p.length === 1 ? i.pattern = p[0].source : p.length > 1 && (i.allOf = [...p.map(g => ({ ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {}, pattern: g.source }))]);
} }, Lv = (e, t, n, r) => { const i = n, { minimum: s, maximum: o, multipleOf: a, exclusiveMaximum: c, exclusiveMinimum: d, isInt: f } = Yt(e); i.type = f ? "integer" : "number"; const p = typeof d == "number" && d >= (s ?? Number.NEGATIVE_INFINITY), g = typeof c == "number" && c <= (o ?? Number.POSITIVE_INFINITY), m = t.target === "draft-04" || t.target === "openapi-3.0"; if (p ? m ? (i.minimum = d, i.exclusiveMinimum = !0) : i.exclusiveMinimum = d : typeof s == "number" && (i.minimum = s), g ? m ? (i.maximum = c, i.exclusiveMaximum = !0) : i.exclusiveMaximum = c : typeof o == "number" && (i.maximum = o), a) {
    const b = new Set;
    for (const _ of a)
        Number.isFinite(_) && _ !== 0 ? b.add(Math.abs(_)) : Bn(e, t, i, r, `A multipleOf divisor of ${_} cannot be represented in JSON Schema`);
    const [y, ...w] = b;
    y !== void 0 && (i.multipleOf = y), w.length && (i.allOf = [...i.allOf ?? [], ...w.map(_ => ({ multipleOf: _ }))]);
} }, Zv = (e, t, n, r) => { n.type = "boolean"; }, Kv = (e, t, n, r) => { n.not = {}; }, Wv = (e, t, n, r) => { }, Hv = (e, t, n, r) => { const i = e._zod.def, s = Fo(i.entries); if (s.length === 0) {
    n.not = {};
    return;
} s.every(o => typeof o == "number") && (n.type = "number"), s.every(o => typeof o == "string") && (n.type = "string"), n.enum = s; }, Vv = (e, t, n, r) => { const i = e._zod.def; if (i.values.length === 0) {
    n.not = {};
    return;
} const s = []; for (const o of i.values)
    if (o === void 0) {
        if (Bn(e, t, n, r, "Literal `undefined` cannot be represented in JSON Schema"))
            return;
    }
    else if (typeof o == "bigint") {
        if (Bn(e, t, n, r, "BigInt literals cannot be represented in JSON Schema"))
            return;
        s.push(Number(o));
    }
    else
        s.push(o); if (s.length !== 0)
    if (s.length === 1) {
        const o = s[0];
        n.type = o === null ? "null" : typeof o, t.target === "draft-04" || t.target === "openapi-3.0" ? n.enum = [o] : n.const = o;
    }
    else
        s.every(o => typeof o == "number") && (n.type = "number"), s.every(o => typeof o == "string") && (n.type = "string"), s.every(o => typeof o == "boolean") && (n.type = "boolean"), s.every(o => o === null) && (n.type = "null"), n.enum = s; }, Yv = (e, t, n, r) => { Bn(e, t, n, r, "Custom types cannot be represented in JSON Schema"); }, Gv = (e, t, n, r) => { Bn(e, t, n, r, "Transforms cannot be represented in JSON Schema"); }, qv = (e, t, n, r) => { const i = n, s = e._zod.def, { minimum: o, maximum: a } = Yt(e); typeof o == "number" && (i.minItems = o), typeof a == "number" && (i.maxItems = a), i.type = "array", i.items = lt(s.element, t, { ...r, path: [...r.path, "items"] }); };
function Xr(e) { const t = e._zod.def; return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? Xr(t.out) : t.type === "catch" ? Xr(t.innerType) : e._zod.optin; }
const Jv = (e, t, n, r) => { const i = n, s = e._zod.def, o = s.shape; if (Object.getOwnPropertySymbols(o).length && Bn(e, t, i, r, "Symbol keys cannot be represented in JSON Schema"))
    return; i.type = "object", i.properties = {}; for (const d in o)
    xn(i.properties, d, lt(o[d], t, { ...r, path: [...r.path, "properties", d] })); const c = []; for (const d of Object.keys(o)) {
    const f = s.shape[d];
    (t.io === "input" ? Xr(f) === void 0 : f._zod.optout === void 0) && c.push(d);
} c.length > 0 && (i.required = c), s.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : s.catchall ? s.catchall && (i.additionalProperties = lt(s.catchall, t, { ...r, path: [...r.path, "additionalProperties"] })) : t.io === "output" && (i.additionalProperties = !1); }, Xv = (e, t, n, r) => { const i = e._zod.def, s = i.inclusive === !1, o = i.options.map((a, c) => lt(a, t, { ...r, path: [...r.path, s ? "oneOf" : "anyOf", c] })); s ? n.oneOf = o : n.anyOf = o; }, Qv = (e, t, n, r) => { const i = e._zod.def, s = lt(i.left, t, { ...r, path: [...r.path, "allOf", 0] }), o = lt(i.right, t, { ...r, path: [...r.path, "allOf", 1] }), a = d => "allOf" in d && Object.keys(d).length === 1, c = [...a(s) ? s.allOf : [s], ...a(o) ? o.allOf : [o]]; n.allOf = c, t.intersections.push(c); }, ey = (e, t, n, r) => { const i = n, s = e._zod.def; i.type = "array"; const o = t.target === "draft-2020-12" ? "prefixItems" : "items", a = t.target === "draft-2020-12" || t.target === "openapi-3.0" ? "items" : "additionalItems", c = s.items.map((y, w) => lt(y, t, { ...r, path: [...r.path, o, w] })), d = s.rest ? lt(s.rest, t, { ...r, path: [...r.path, a, ...t.target === "openapi-3.0" ? [s.items.length] : []] }) : null; let f = s.items.length; for (; f > 0;) {
    const y = s.items[f - 1];
    if (!(t.io === "input" ? Xr(y) !== void 0 : y._zod.optout === "optional"))
        break;
    f--;
} const p = s.items.length, g = !s.rest; t.target === "draft-2020-12" ? (i.prefixItems = c, g ? i.items = !1 : d && (i.items = d), f > 0 && (i.minItems = f), g && (i.maxItems = p)) : t.target === "openapi-3.0" ? (i.items = { anyOf: c }, d && i.items.anyOf.push(d), f > 0 && (i.minItems = f), g && (i.maxItems = p)) : (i.items = c, g ? i.additionalItems = !1 : d && (i.additionalItems = d), f > 0 && (i.minItems = f), g && (i.maxItems = p)); const { minimum: m, maximum: b } = Yt(e); typeof m == "number" && (i.minItems = m), typeof b == "number" && (i.maxItems = b); };
function Vo(e, t, n) { if (t.$ref) {
    if (n.has(t))
        return t;
    n.add(t);
    const b = e.get(t)?.def;
    if (!b)
        return t;
    const y = Vo(e, b, n);
    return y === b ? t : y;
} for (const b of ["anyOf", "oneOf"]) {
    const y = t[b];
    if (!Array.isArray(y))
        continue;
    const w = y.map(_ => Vo(e, _, n));
    w.some((_, k) => _ !== y[k]) && (t = { ...t, [b]: w });
} const r = Array.isArray(t.type) ? t.type : [t.type], i = !r.includes("string") && r.some(b => b === "number" || b === "integer"), s = t.enum ?? (t.const !== void 0 ? [t.const] : void 0); if (!i && !s?.some(b => typeof b == "number"))
    return t; const { minimum: o, maximum: a, exclusiveMinimum: c, exclusiveMaximum: d, multipleOf: f, format: p, id: g, ...m } = t; return m.enum ? m.enum = m.enum.map(b => typeof b == "number" ? String(b) : b) : typeof m.const == "number" && (m.const = String(m.const)), i && (m.type = "string", s || (m.pattern = (r.includes("number") ? Ea : fm).source)), m; }
const Yo = new WeakMap;
function ty(e) { const t = new Map; for (const r of e.seen.values())
    r.def && !t.has(r.schema) && t.set(r.schema, r); const n = new Map; for (const r of Yo.get(e) ?? []) {
    const i = e.seen.get(r), s = (i?.def ?? i?.schema)?.propertyNames;
    if (!s || s === !0 || n.has(s))
        continue;
    const o = Vo(t, s, new Set);
    o !== s && n.set(s, o);
} if (n.size)
    for (const r of e.seen.values())
        for (const i of [r.schema, r.def]) {
            const s = i && n.get(i.propertyNames);
            s && (i.propertyNames = s);
        } }
const ny = (e, t, n, r) => { const i = n, s = e._zod.def; i.type = "object"; const o = s.keyType, a = Yt(o).patterns; if (s.mode === "loose" && a && a.size > 0) {
    const f = lt(s.valueType, t, { ...r, path: [...r.path, "patternProperties", "*"] });
    i.patternProperties = {};
    for (const p of a)
        xn(i.patternProperties, ud(p).source, f);
}
else {
    if (t.target === "draft-07" || t.target === "draft-2020-12") {
        i.propertyNames = lt(s.keyType, t, { ...r, path: [...r.path, "propertyNames"] });
        let f = Yo.get(t);
        f || (f = [], Yo.set(t, f), t.deferred.push(() => ty(t))), f.push(e);
    }
    i.additionalProperties = lt(s.valueType, t, { ...r, path: [...r.path, "additionalProperties"] });
} const c = o._zod.values, d = t.io === "input" && Xr(s.valueType) !== void 0; if (c && !s.partial && !d) {
    const f = [...c].filter(p => typeof p == "string" || typeof p == "number");
    f.length > 0 && (i.required = f.map(String));
} }, ry = (e, t, n, r) => { const i = e._zod.def, s = lt(i.innerType, t, r), o = t.seen.get(e); t.target === "openapi-3.0" ? (o.ref = i.innerType, n.nullable = !0) : n.anyOf = [s, { type: "null" }]; }, iy = (e, t, n, r) => { const i = e._zod.def; lt(i.innerType, t, r); const s = t.seen.get(e); s.ref = i.innerType; }, Ta = Symbol();
function ld(e, t, n, r, i) { let s = !1; const o = JSON.stringify(e, (a, c) => typeof c != "bigint" ? c : (s = !0, null)); return s ? (Bn(t, n, r, i, "BigInt defaults cannot be represented in JSON Schema"), Ta) : JSON.parse(o); }
const sy = (e, t, n, r) => { const i = e._zod.def; lt(i.innerType, t, r); const s = t.seen.get(e); s.ref = i.innerType; const o = ld(i.defaultValue, e, t, n, r); o !== Ta && (n.default = o); }, oy = (e, t, n, r) => { const i = e._zod.def; lt(i.innerType, t, r); const s = t.seen.get(e); if (s.ref = i.innerType, t.io !== "input")
    return; const o = ld(i.defaultValue, e, t, n, r); o !== Ta && (n._prefault = o); }, ay = (e, t, n, r) => { const i = e._zod.def; lt(i.innerType, t, r); const s = t.seen.get(e); s.ref = i.innerType; let o; try {
    o = i.catchValue(void 0);
}
catch {
    Bn(e, t, n, r, "Dynamic catch values are not supported in JSON Schema");
    return;
} n.default = o; }, cy = (e, t, n, r) => { const i = e._zod.def, s = i.in._zod.traits.has("$ZodTransform"), o = t.io === "input" ? s ? i.out : i.in : i.out; lt(o, t, r); const a = t.seen.get(e); a.ref = o; }, uy = (e, t, n, r) => { const i = e._zod.def; lt(i.innerType, t, r); const s = t.seen.get(e); s.ref = i.innerType, n.readOnly = !0; }, dd = (e, t, n, r) => { const i = e._zod.def; lt(i.innerType, t, r); const s = t.seen.get(e); s.ref = i.innerType; }, du = new WeakSet([Object.prototype, Error.prototype]);
function Mi(e, t, n) { Object.defineProperty(e, t, { configurable: !0, enumerable: !1, get() { const r = n(this); return Object.defineProperty(this, t, { value: r, configurable: !0, writable: !0 }), r; }, set(r) { Object.defineProperty(this, t, { value: r, configurable: !0, writable: !0 }); } }); }
const ly = (e, t) => { Sp.init(e, t), e.name = "ZodError"; const n = Object.getPrototypeOf(e); du.has(n) || (du.add(n), Mi(n, "format", r => i => Ep(r, i)), Mi(n, "flatten", r => i => Ap(r, i)), Mi(n, "addIssue", r => i => { r.issues.push(i), r.message = JSON.stringify(r.issues, Uo, 2); }), Mi(n, "addIssues", r => i => { r.issues.push(...i), r.message = JSON.stringify(r.issues, Uo, 2); }), Object.defineProperty(n, "isEmpty", { configurable: !0, enumerable: !1, get() { return this.issues.length === 0; } })); }, Xt = oe("ZodError", ly, void 0, { Parent: Error }), dy = xa(Xt), fy = Sa(Xt), hy = Ia(Xt), py = Aa(Xt), my = Pp(Xt), gy = Dp(Xt), vy = $p(Xt), yy = Np(Xt), _y = Mp(Xt), by = Bp(Xt), wy = jp(Xt), ky = Fp(Xt);
function xy() { Jt.localeError || dn(Zg()); }
function ii() { Jt.memoizer || dn({ memoizer: Fg() }); }
const at = oe("ZodType", (e, t) => (xy(), nt.init(e, t), e.def = t, e.type = t.type, e), { check(...e) { const t = this.def; return this.clone(Ut(t, { checks: [...t.checks ?? [], ...e.map(n => typeof n == "function" ? { _zod: { check: n, def: { check: "custom" }, onattach: [] } } : n)] }), { parent: !0 }); }, with(...e) { return this.check(...e); }, clone(e, t) { return Un(this, e, t); }, brand() { return this; }, register(e, t) { return e.add(this, t), this; }, refine(e, t) { return this.check(S0(e, t)); }, superRefine(e, t) { return this.check(I0(e, t)); }, overwrite(e) { return this.check(Sr(e)); }, optional() { return pu(this); }, exactOptional() { return d0(this); }, nullable() { return mu(this); }, nullish() { return pu(mu(this)); }, nonoptional(e) { return v0(this, e); }, array() { return wn(this); }, or(e) { return Qy([this, e]); }, and(e) { return r0(this, e); }, transform(e) { return gu(this, l0(e)); }, default(e) { return p0(this, e); }, prefault(e) { return g0(this, e); }, catch(e) { return _0(this, e); }, pipe(e) { return gu(this, e); }, readonly() { return k0(this); }, describe(e) { const t = this.clone(); return Fr.add(t, { description: e }), t; }, meta(...e) { if (e.length === 0)
        return Fr.get(this); const t = this.clone(); return Fr.add(t, e[0]), t; }, isOptional() { return this.safeParse(void 0).success; }, isNullable() { return this.safeParse(null).success; }, apply(e, ...t) { return t.length === 0 ? e(this) : e(this, ...t); }, get "~standard"() { return El(this, "~standard", { ...$l(this), jsonSchema: { input: os(this, "input"), output: os(this, "output") } }); }, set "~standard"(e) { Mn(this, "~standard", e); }, parse: function e(t, n) { return dy(this, t, n, { callee: e }); }, parseAsync: async function e(t, n) { return await fy(this, t, n, { callee: e }); }, safeParse(e, t) { return hy(this, e, t); }, async safeParseAsync(e, t) { return py(this, e, t); }, get spa() { return this?.safeParseAsync; }, set spa(e) { Mn(this, "spa", e); }, validate(e, t) { return Rp(this, e, t); }, validateAsync(e, t) { return zp(this, e, t); }, encode: function e(t, n) { return my(this, t, n, { callee: e }); }, decode: function e(t, n) { return gy(this, t, n, { callee: e }); }, encodeAsync: async function e(t, n) { return await vy(this, t, n, { callee: e }); }, decodeAsync: async function e(t, n) { return await yy(this, t, n, { callee: e }); }, safeEncode(e, t) { return _y(this, e, t); }, safeDecode(e, t) { return by(this, e, t); }, async safeEncodeAsync(e, t) { return wy(this, e, t); }, async safeDecodeAsync(e, t) { return ky(this, e, t); }, toJSONSchema(e) { return Mv(this, {})(e); }, get description() { return Fr.get(this)?.description; }, get _def() { return this._zod.def; } }), fd = oe("_ZodString", (e, t) => { Oa.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => Uv(e, n, r); }, Cl({ format: e => Yt(e).format ?? null, minLength: e => Yt(e).minimum ?? null, maxLength: e => Yt(e).maximum ?? null }, { regex(...e) { return this.check(wv(...e)); }, includes(...e) { return this.check(Sv(...e)); }, startsWith(...e) { return this.check(Iv(...e)); }, endsWith(...e) { return this.check(Av(...e)); }, min(...e) { return this.check(ss(...e)); }, max(...e) { return this.check(Xl(...e)); }, length(...e) { return this.check(Ql(...e)); }, nonempty(...e) { return this.check(ss(1, ...e)); }, lowercase(e) { return this.check(kv(e)); }, uppercase(e) { return this.check(xv(e)); }, trim() { return this.check(Cv()); }, normalize(...e) { return this.check(Ev(...e)); }, toLowerCase() { return this.check(Ov()); }, toUpperCase() { return this.check(Rv()); }, slugify() { return this.check(Tv()); } })), Sy = oe("ZodString", (e, t) => { Oa.init(e, t), fd.init(e, t); }, { email(e) { return this.check(Vg(Ey, e)); }, url(e) { return this.check(Xg(Ry, e)); }, jwt(e) { return this.check(hv(Wy, e)); }, emoji(e) { return this.check(Qg(Ty, e)); }, guid(e) { return this.check(Yg(Cy, e)); }, uuid(e) { return this.check(Gl(Ur, e)); }, uuidv4(e) { return this.check(Gg(Ur, e)); }, uuidv6(e) { return this.check(qg(Ur, e)); }, uuidv7(e) { return this.check(Jg(Ur, e)); }, nanoid(e) { return this.check(ev(zy, e)); }, cuid(e) { return this.check(tv(Py, e)); }, cuid2(e) { return this.check(nv(Dy, e)); }, ulid(e) { return this.check(rv($y, e)); }, base64(e) { return this.check(lv(Ly, e)); }, base64url(e) { return this.check(dv(Zy, e)); }, xid(e) { return this.check(iv(Ny, e)); }, ksuid(e) { return this.check(sv(My, e)); }, ipv4(e) { return this.check(ov(By, e)); }, ipv6(e) { return this.check(av(jy, e)); }, cidrv4(e) { return this.check(cv(Fy, e)); }, cidrv6(e) { return this.check(uv(Uy, e)); }, e164(e) { return this.check(fv(Ky, e)); }, datetime(e) { return this.check(ql(hd, e)); }, date(e) { return this.check(Jl(pd, e)); }, time(e) { return this.check(pv(Iy, e)); }, duration(e) { return this.check(mv(Ay, e)); } });
function Ye(e) { return Hg(Sy, e); }
const ut = oe("ZodStringFormat", (e, t) => { ot.init(e, t), fd.init(e, t); }), hd = oe("ZodISODateTime", (e, t) => { Vm.init(e, t), ut.init(e, t); }), pd = oe("ZodISODate", (e, t) => { Ym.init(e, t), ut.init(e, t); }), Iy = oe("ZodISOTime", (e, t) => { Gm.init(e, t), ut.init(e, t); }), Ay = oe("ZodISODuration", (e, t) => { qm.init(e, t), ut.init(e, t); }), Ey = oe("ZodEmail", (e, t) => { Pm.init(e, t), ut.init(e, t); }), Cy = oe("ZodGUID", (e, t) => { Tm.init(e, t), ut.init(e, t); }), Ur = oe("ZodUUID", (e, t) => { zm.init(e, t), ut.init(e, t); });
function Oy(e) { return Gl(Ur, e); }
const Ry = oe("ZodURL", (e, t) => { jm.init(e, t), ut.init(e, t); }), Ty = oe("ZodEmoji", (e, t) => { Fm.init(e, t), ut.init(e, t); }), zy = oe("ZodNanoID", (e, t) => { Um.init(e, t), ut.init(e, t); }), Py = oe("ZodCUID", (e, t) => { Lm.init(e, t), ut.init(e, t); }), Dy = oe("ZodCUID2", (e, t) => { Zm.init(e, t), ut.init(e, t); }), $y = oe("ZodULID", (e, t) => { Km.init(e, t), ut.init(e, t); }), Ny = oe("ZodXID", (e, t) => { Wm.init(e, t), ut.init(e, t); }), My = oe("ZodKSUID", (e, t) => { Hm.init(e, t), ut.init(e, t); }), By = oe("ZodIPv4", (e, t) => { Jm.init(e, t), ut.init(e, t); }), jy = oe("ZodIPv6", (e, t) => { Qm.init(e, t), ut.init(e, t); }), Fy = oe("ZodCIDRv4", (e, t) => { eg.init(e, t), ut.init(e, t); }), Uy = oe("ZodCIDRv6", (e, t) => { ng.init(e, t), ut.init(e, t); }), Ly = oe("ZodBase64", (e, t) => { rg.init(e, t), ut.init(e, t); }), Zy = oe("ZodBase64URL", (e, t) => { sg.init(e, t), ut.init(e, t); }), Ky = oe("ZodE164", (e, t) => { og.init(e, t), ut.init(e, t); }), Wy = oe("ZodJWT", (e, t) => { cg.init(e, t), ut.init(e, t); }), md = oe("ZodNumber", (e, t) => { Ul.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => Lv(e, n, r, i), e.isFinite = !0; }, Cl({ minValue: e => { const { minimum: t, exclusiveMinimum: n } = Yt(e); return Math.max(t ?? Number.NEGATIVE_INFINITY, n ?? Number.NEGATIVE_INFINITY); }, maxValue: e => { const { maximum: t, exclusiveMaximum: n } = Yt(e); return Math.min(t ?? Number.POSITIVE_INFINITY, n ?? Number.POSITIVE_INFINITY); }, isInt: e => { const { isInt: t, multipleOf: n } = Yt(e); return !!t || !!n?.some(Number.isSafeInteger); }, format: e => Yt(e).format ?? null }, { gt(e, t) { return this.check(nu(e, t)); }, gte(e, t) { return this.check(So(e, t)); }, min(e, t) { return this.check(So(e, t)); }, lt(e, t) { return this.check(tu(e, t)); }, lte(e, t) { return this.check(xo(e, t)); }, max(e, t) { return this.check(xo(e, t)); }, int(e) { return this.check(fu(e)); }, safe(e) { return this.check(fu(e)); }, positive(e) { return this.check(nu(0, e)); }, nonnegative(e) { return this.check(So(0, e)); }, negative(e) { return this.check(tu(0, e)); }, nonpositive(e) { return this.check(xo(0, e)); }, multipleOf(e, t) { return this.check(ru(e, t)); }, step(e, t) { return this.check(ru(e, t)); }, finite() { return this; } }));
function ht(e) { return gv(md, e); }
const Hy = oe("ZodNumberFormat", (e, t) => { ug.init(e, t), md.init(e, t); });
function fu(e) { return vv(Hy, e); }
const Vy = oe("ZodBoolean", (e, t) => { lg.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => Zv(e, n, r); });
function gd(e) { return yv(Vy, e); }
const Yy = oe("ZodUnknown", (e, t) => { dg.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => Wv(); });
function hu() { return _v(Yy); }
const Gy = oe("ZodNever", (e, t) => { fg.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => Kv(e, n, r); });
function qy(e) { return bv(Gy, e); }
const Jy = oe("ZodArray", (e, t) => { ii(), mg.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => qv(e, n, r, i), e.element = t.element; }, { min(e, t) { return this.check(ss(e, t)); }, nonempty(e) { return this.check(ss(1, e)); }, max(e, t) { return this.check(Xl(e, t)); }, length(e, t) { return this.check(Ql(e, t)); }, unwrap() { return this.element; } });
function wn(e, t) { return zv(Jy, e, t); }
const Xy = oe("ZodObject", (e, t) => { ii(), yg.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => Jv(e, n, r, i), gp(e, "shape", n => n._zod.def.shape, !1); }, { keyof() { return $t(Object.keys(this._zod.def.shape)); }, catchall(e) { return this.clone(Ut(this._zod.def, { catchall: e })); }, passthrough() { return this.clone(Ut(this._zod.def, { catchall: hu() })); }, loose() { return this.clone(Ut(this._zod.def, { catchall: hu() })); }, strict() { return this.clone(Ut(this._zod.def, { catchall: qy() })); }, strip() { return this.clone(Ut(this._zod.def, { catchall: void 0 })); }, extend(e) { return sp(this, e); }, safeExtend(e) { return op(this, e); }, merge(e) { return ap(this, e); }, pick(e) { return rp(this, e); }, omit(e) { return ip(this, e); }, partial(...e) { return Dc(za, this, e[0]); }, exactPartial(...e) { return Dc(yd, this, e[0], "exactPartial"); }, required(...e) { return cp(_d, this, e[0]); } });
function wt(e, t) { const n = { type: "object", shape: e ?? {}, ...Oe(t) }; return new Xy(n); }
const vd = oe("ZodUnion", (e, t) => { Kl.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => Xv(e, n, r, i), e.options = t.options; });
function Qy(e, t) { return new vd({ type: "union", options: e, ...Oe(t) }); }
const e0 = oe("ZodDiscriminatedUnion", (e, t) => { vd.init(e, t), bg.init(e, t); });
function t0(e, t, n) { return new e0({ type: "union", options: t, discriminator: e, ...Oe(n) }); }
const n0 = oe("ZodIntersection", (e, t) => { wg.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => Qv(e, n, r, i); });
function r0(e, t) { return new n0({ type: "intersection", left: e, right: t }); }
const i0 = oe("ZodTuple", (e, t) => { ii(), kg.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => ey(e, n, r, i); }, { rest(e) { return this.clone({ ...this._zod.def, rest: e }); }, partial() { const e = this._zod.def; if (e.checks?.length)
        throw new Error(".partial() cannot be used on tuple schemas containing refinements"); return this.clone({ ...e, items: e.items.map(t => new za({ type: "optional", innerType: t })) }); } });
function s0(e, t, n) { const r = t instanceof nt, i = r ? n : t, s = r ? t : null; return new i0({ type: "tuple", items: e, rest: s, ...Oe(i) }); }
const Go = oe("ZodRecord", (e, t) => { ii(), xg.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => ny(e, n, r, i), e.keyType = t.keyType, e.valueType = t.valueType; });
function o0(e, t, n) { return !t || !t._zod ? new Go({ type: "record", keyType: Ye(), valueType: e, ...Oe(t) }) : new Go({ type: "record", keyType: e, valueType: t, ...Oe(n) }); }
function a0(e, t, n) { return new Go({ type: "record", keyType: e, valueType: t, ...Oe(n), partial: !0 }); }
const qo = oe("ZodEnum", (e, t) => { Sg.init(e, t), at.init(e, t), e._zod.processJSONSchema = (r, i, s) => Hv(e, r, i), e.enum = t.entries, e.options = [...e._zod.values]; const n = new Set(Object.keys(t.entries)); e.extract = (r, i) => { const s = {}; for (const o of r)
    if (n.has(o))
        s[o] = t.entries[o];
    else
        throw new Error(`Key ${o} not found in enum`); return new qo({ ...t, checks: [], ...Oe(i), entries: s }); }, e.exclude = (r, i) => { const s = { ...t.entries }; for (const o of r)
    if (n.has(o))
        delete s[o];
    else
        throw new Error(`Key ${o} not found in enum`); return new qo({ ...t, checks: [], ...Oe(i), entries: s }); }; });
function $t(e, t) { const n = Array.isArray(e) ? Object.fromEntries(e.map(r => [r, r])) : e; return new qo({ type: "enum", entries: n, ...Oe(t) }); }
const c0 = oe("ZodLiteral", (e, t) => { Ig.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => Vv(e, n, r, i), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() { if (t.values.length > 1)
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead."); return t.values[0]; } }); });
function Lr(e, t) { return new c0({ type: "literal", values: Array.isArray(e) ? e : [e], ...Oe(t) }); }
const u0 = oe("ZodTransform", (e, t) => { ii(), Ag.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => Gv(e, n, r, i), e._zod.parse = (n, r) => { if (r.direction === "backward")
    throw new Ol(e.constructor.name); n.addIssue = s => { if (typeof s == "string")
    n.issues.push(Jr(s, n.value, t));
else {
    const o = s;
    o.fatal && (o.continue = !1), o.code ?? (o.code = "custom"), "input" in o || (o.input = n.value), o.inst ?? (o.inst = e), n.issues.push(Jr(o));
} }; const i = t.transform(n.value, n); return i instanceof Promise ? i.then(s => (n.value = s, n)) : (n.value = i, n); }; });
function l0(e) { return new u0({ type: "transform", transform: e }); }
const za = oe("ZodOptional", (e, t) => { Wl.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => dd(e, n, r, i), e.unwrap = () => e._zod.def.innerType; });
function pu(e) { return new za({ type: "optional", innerType: e }); }
const yd = oe("ZodExactOptional", (e, t) => { Eg.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => dd(e, n, r, i), e.unwrap = () => e._zod.def.innerType; });
function d0(e) { return new yd({ type: "optional", innerType: e }); }
const f0 = oe("ZodNullable", (e, t) => { Cg.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => ry(e, n, r, i), e.unwrap = () => e._zod.def.innerType; });
function mu(e) { return new f0({ type: "nullable", innerType: e }); }
const h0 = oe("ZodDefault", (e, t) => { Og.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => sy(e, n, r, i), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap; });
function p0(e, t) { return new h0({ type: "default", innerType: e, get defaultValue() { return typeof t == "function" ? t() : xl(t); } }); }
const m0 = oe("ZodPrefault", (e, t) => { Rg.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => oy(e, n, r, i), e.unwrap = () => e._zod.def.innerType; });
function g0(e, t) { return new m0({ type: "prefault", innerType: e, get defaultValue() { return typeof t == "function" ? t() : xl(t); } }); }
const _d = oe("ZodNonOptional", (e, t) => { Tg.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => iy(e, n, r, i), e.unwrap = () => e._zod.def.innerType; });
function v0(e, t) { return new _d({ type: "nonoptional", innerType: e, ...Oe(t) }); }
const y0 = oe("ZodCatch", (e, t) => { zg.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => ay(e, n, r, i), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap; });
function _0(e, t) { return new y0({ type: "catch", innerType: e, catchValue: typeof t == "function" ? t : yp(t) }); }
const b0 = oe("ZodPipe", (e, t) => { Pg.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => cy(e, n, r, i), e.in = t.in, e.out = t.out; });
function gu(e, t) { return new b0({ type: "pipe", in: e, out: t }); }
const w0 = oe("ZodReadonly", (e, t) => { Dg.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => uy(e, n, r, i), e.unwrap = () => e._zod.def.innerType; });
function k0(e) { return new w0({ type: "readonly", innerType: e }); }
const x0 = oe("ZodCustom", (e, t) => { $g.init(e, t), at.init(e, t), e._zod.processJSONSchema = (n, r, i) => Yv(e, n, r, i); });
function S0(e, t = {}) { return Pv(x0, e, t); }
function I0(e, t) { return Dv(e, t); }
function A0(e) { return ql(hd, e); }
function E0(e) { return Jl(pd, e); }
const C0 = 1, bd = 1, qt = Oy();
function Ct() { return crypto.randomUUID(); }
const O0 = /^-?(0|[1-9]\d*)(\.\d+)?$/, R0 = /^-0(\.0+)?$/, rr = Ye().regex(O0, '必须是规范十进制字符串，如 "1234.56" 或 "-12.5"').refine(e => !R0.test(e), "零不带负号").brand(), Jo = rr.refine(e => !e.startsWith("-") && /[1-9]/.test(e), "必须大于零"), rn = A0({ offset: !1 }).brand();
function st() { return new Date().toISOString(); }
const Xo = E0().brand(), T0 = Ye().regex(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/, "必须是 HH:MM 或 HH:MM:SS").brand(), Qr = Ye().regex(/^[A-Z]{3}$/, "必须是三位大写 ISO 4217 代码").brand(), z0 = Ye().regex(/^[A-Z]{2}$/, "必须是两位大写 ISO 3166-1 代码").brand(), P0 = Ye().regex(/^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/, "必须是 BCP 47 语言标签"), wd = Ye().regex(/^[0-9a-f]{64}$/, "必须是 64 位小写十六进制 SHA-256"), Os = wt({ id: qt, rev: wd, createdAt: rn, updatedAt: rn, deviceId: qt, deletedAt: rn.nullable() });
var Zr = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function kd(e) { return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e; }
function sk(e) { if (Object.prototype.hasOwnProperty.call(e, "__esModule"))
    return e; var t = e.default; if (typeof t == "function") {
    var n = function r() { var i = !1; try {
        i = this instanceof r;
    }
    catch { } return i ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments); };
    n.prototype = t.prototype;
}
else
    n = {}; return Object.defineProperty(n, "__esModule", { value: !0 }), Object.keys(e).forEach(function (r) { var i = Object.getOwnPropertyDescriptor(e, r); Object.defineProperty(n, r, i.get ? i : { enumerable: !0, get: function () { return e[r]; } }); }), n; }
var Yi = { exports: {} }, D0 = Yi.exports, vu;
function $0() {
    return vu || (vu = 1, (function (e, t) {
        (function (n, r) { e.exports = r(); })(D0, (function () {
            var n = function (u, l) { return n = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function (h, v) { h.__proto__ = v; } || function (h, v) { for (var x in v)
                Object.prototype.hasOwnProperty.call(v, x) && (h[x] = v[x]); }, n(u, l); };
            function r(u, l) { if (typeof l != "function" && l !== null)
                throw new TypeError("Class extends value " + String(l) + " is not a constructor or null"); n(u, l); function h() { this.constructor = u; } u.prototype = l === null ? Object.create(l) : (h.prototype = l.prototype, new h); }
            var i = function () { return i = Object.assign || function (l) { for (var h, v = 1, x = arguments.length; v < x; v++) {
                h = arguments[v];
                for (var E in h)
                    Object.prototype.hasOwnProperty.call(h, E) && (l[E] = h[E]);
            } return l; }, i.apply(this, arguments); };
            function s(u, l, h) { for (var v = 0, x = l.length, E; v < x; v++)
                (E || !(v in l)) && (E || (E = Array.prototype.slice.call(l, 0, v)), E[v] = l[v]); return u.concat(E || Array.prototype.slice.call(l)); }
            typeof SuppressedError == "function" && SuppressedError;
            var o = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : Zr, a = Object.keys, c = Array.isArray;
            typeof Promise < "u" && !o.Promise && (o.Promise = Promise);
            function d(u, l) { return typeof l != "object" || a(l).forEach(function (h) { u[h] = l[h]; }), u; }
            var f = Object.getPrototypeOf, p = {}.hasOwnProperty;
            function g(u, l) { return p.call(u, l); }
            function m(u, l) { typeof l == "function" && (l = l(f(u))), (typeof Reflect > "u" ? a : Reflect.ownKeys)(l).forEach(function (h) { y(u, h, l[h]); }); }
            var b = Object.defineProperty;
            function y(u, l, h, v) { b(u, l, d(h && g(h, "get") && typeof h.get == "function" ? { get: h.get, set: h.set, configurable: !0 } : { value: h, configurable: !0, writable: !0 }, v)); }
            function w(u) { return { from: function (l) { return u.prototype = Object.create(l.prototype), y(u.prototype, "constructor", u), { extend: m.bind(null, u.prototype) }; } }; }
            var _ = Object.getOwnPropertyDescriptor;
            function k(u, l) { var h = _(u, l), v; return h || (v = f(u)) && k(v, l); }
            var S = [].slice;
            function C(u, l, h) { return S.call(u, l, h); }
            function T(u, l) { return l(u); }
            function D(u) { if (!u)
                throw new Error("Assertion Failed"); }
            function L(u) { o.setImmediate ? setImmediate(u) : setTimeout(u, 0); }
            function W(u, l) { return u.reduce(function (h, v, x) { var E = l(v, x); return E && (h[E[0]] = E[1]), h; }, {}); }
            function j(u, l) { if (typeof l == "string" && g(u, l))
                return u[l]; if (!l)
                return u; if (typeof l != "string") {
                for (var h = [], v = 0, x = l.length; v < x; ++v) {
                    var E = j(u, l[v]);
                    h.push(E);
                }
                return h;
            } var R = l.indexOf("."); if (R !== -1) {
                var z = u[l.substr(0, R)];
                return z == null ? void 0 : j(z, l.substr(R + 1));
            } }
            function M(u, l, h) { if (!(!u || l === void 0) && !("isFrozen" in Object && Object.isFrozen(u)))
                if (typeof l != "string" && "length" in l) {
                    D(typeof h != "string" && "length" in h);
                    for (var v = 0, x = l.length; v < x; ++v)
                        M(u, l[v], h[v]);
                }
                else {
                    var E = l.indexOf(".");
                    if (E !== -1) {
                        var R = l.substr(0, E), z = l.substr(E + 1);
                        if (z === "")
                            h === void 0 ? c(u) && !isNaN(parseInt(R)) ? u.splice(R, 1) : delete u[R] : u[R] = h;
                        else {
                            var P = u[R];
                            if (!P || !g(u, R)) {
                                if (h === void 0)
                                    return;
                                P = u[R] = {};
                            }
                            M(P, z, h);
                        }
                    }
                    else
                        h === void 0 ? c(u) && !isNaN(parseInt(l)) ? u.splice(l, 1) : delete u[l] : u[l] = h;
                } }
            function Y(u, l) { typeof l == "string" ? M(u, l, void 0) : "length" in l && [].map.call(l, function (h) { M(u, h, void 0); }); }
            function N(u) { var l = {}; for (var h in u)
                g(u, h) && (l[h] = u[h]); return l; }
            var H = [].concat;
            function O(u) { return H.apply([], u); }
            var V = "BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(O([8, 16, 32, 64].map(function (u) { return ["Int", "Uint", "Float"].map(function (l) { return l + u + "Array"; }); }))).filter(function (u) { return o[u]; }), me = new Set(V.map(function (u) { return o[u]; }));
            function se(u) { var l = {}; for (var h in u)
                if (g(u, h)) {
                    var v = u[h];
                    l[h] = !v || typeof v != "object" || me.has(v.constructor) ? v : se(v);
                } return l; }
            var Ee = null;
            function ge(u) { Ee = new WeakMap; var l = Ae(u); return Ee = null, l; }
            function Ae(u) { if (!u || typeof u != "object")
                return u; var l = Ee.get(u); if (l)
                return l; if (c(u)) {
                l = [], Ee.set(u, l);
                for (var h = 0, v = u.length; h < v; ++h)
                    l.push(Ae(u[h]));
            }
            else if (me.has(u.constructor))
                l = u;
            else {
                var x = f(u);
                l = x === Object.prototype ? {} : Object.create(x), Ee.set(u, l);
                for (var E in u)
                    g(u, E) && (l[E] = Ae(u[E]));
            } return l; }
            var X = {}.toString;
            function Q(u) { return X.call(u).slice(8, -1); }
            var Re = typeof Symbol < "u" ? Symbol.iterator : "@@iterator", xe = typeof Re == "symbol" ? function (u) { var l; return u != null && (l = u[Re]) && l.apply(u); } : function () { return null; };
            function ye(u, l) { var h = u.indexOf(l); return h >= 0 && u.splice(h, 1), h >= 0; }
            var Le = {};
            function Ge(u) { var l, h, v, x; if (arguments.length === 1) {
                if (c(u))
                    return u.slice();
                if (this === Le && typeof u == "string")
                    return [u];
                if (x = xe(u)) {
                    for (h = []; v = x.next(), !v.done;)
                        h.push(v.value);
                    return h;
                }
                if (u == null)
                    return [u];
                if (l = u.length, typeof l == "number") {
                    for (h = new Array(l); l--;)
                        h[l] = u[l];
                    return h;
                }
                return [u];
            } for (l = arguments.length, h = new Array(l); l--;)
                h[l] = arguments[l]; return h; }
            var Ze = typeof Symbol < "u" ? function (u) { return u[Symbol.toStringTag] === "AsyncFunction"; } : function () { return !1; }, Ke = ["Modify", "Bulk", "OpenFailed", "VersionChange", "Schema", "Upgrade", "InvalidTable", "MissingAPI", "NoSuchDatabase", "InvalidArgument", "SubTransaction", "Unsupported", "Internal", "DatabaseClosed", "PrematureCommit", "ForeignAwait"], dt = ["Unknown", "Constraint", "Data", "TransactionInactive", "ReadOnly", "Version", "NotFound", "InvalidState", "InvalidAccess", "Abort", "Timeout", "QuotaExceeded", "Syntax", "DataClone"], tt = Ke.concat(dt), Zt = { VersionChanged: "Database version changed by other database connection", DatabaseClosed: "Database has been closed", Abort: "Transaction aborted", TransactionInactive: "Transaction has already completed or failed", MissingAPI: "IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb" };
            function _t(u, l) { this.name = u, this.message = l; }
            w(_t).from(Error).extend({ toString: function () { return this.name + ": " + this.message; } });
            function A(u, l) {
                return u + ". Errors: " + Object.keys(l).map(function (h) { return l[h].toString(); }).filter(function (h, v, x) { return x.indexOf(h) === v; }).join(`
`);
            }
            function ae(u, l, h, v) { this.failures = l, this.failedKeys = v, this.successCount = h, this.message = A(u, l); }
            w(ae).from(_t);
            function te(u, l) { this.name = "BulkError", this.failures = Object.keys(l).map(function (h) { return l[h]; }), this.failuresByPos = l, this.message = A(u, this.failures); }
            w(te).from(_t);
            var B = tt.reduce(function (u, l) { return u[l] = l + "Error", u; }, {}), $ = _t, F = tt.reduce(function (u, l) {
                var h = l + "Error";
                function v(x, E) {
                    this.name = h, x ? typeof x == "string" ? (this.message = "".concat(x).concat(E ? `
 ` + E : ""), this.inner = E || null) : typeof x == "object" && (this.message = "".concat(x.name, " ").concat(x.message), this.inner = x) : (this.message = Zt[l] || h, this.inner = null);
                }
                return w(v).from($), u[l] = v, u;
            }, {});
            F.Syntax = SyntaxError, F.Type = TypeError, F.Range = RangeError;
            var he = dt.reduce(function (u, l) { return u[l + "Error"] = F[l], u; }, {});
            function ve(u, l) { if (!u || u instanceof _t || u instanceof TypeError || u instanceof SyntaxError || !u.name || !he[u.name])
                return u; var h = new he[u.name](l || u.message, u); return "stack" in u && y(h, "stack", { get: function () { return this.inner.stack; } }), h; }
            var G = tt.reduce(function (u, l) { return ["Syntax", "Type", "Range"].indexOf(l) === -1 && (u[l + "Error"] = F[l]), u; }, {});
            G.ModifyError = ae, G.DexieError = _t, G.BulkError = te;
            function le() { }
            function Ie(u) { return u; }
            function _e(u, l) { return u == null || u === Ie ? l : function (h) { return l(u(h)); }; }
            function Ce(u, l) { return function () { u.apply(this, arguments), l.apply(this, arguments); }; }
            function Je(u, l) { return u === le ? l : function () { var h = u.apply(this, arguments); h !== void 0 && (arguments[0] = h); var v = this.onsuccess, x = this.onerror; this.onsuccess = null, this.onerror = null; var E = l.apply(this, arguments); return v && (this.onsuccess = this.onsuccess ? Ce(v, this.onsuccess) : v), x && (this.onerror = this.onerror ? Ce(x, this.onerror) : x), E !== void 0 ? E : h; }; }
            function We(u, l) { return u === le ? l : function () { u.apply(this, arguments); var h = this.onsuccess, v = this.onerror; this.onsuccess = this.onerror = null, l.apply(this, arguments), h && (this.onsuccess = this.onsuccess ? Ce(h, this.onsuccess) : h), v && (this.onerror = this.onerror ? Ce(v, this.onerror) : v); }; }
            function Pt(u, l) { return u === le ? l : function () { var h = u.apply(this, arguments), v = arguments[0]; d(v, h); var x = this.onsuccess, E = this.onerror; this.onsuccess = null, this.onerror = null; var R = l.apply(this, arguments); return x && (this.onsuccess = this.onsuccess ? Ce(x, this.onsuccess) : x), E && (this.onerror = this.onerror ? Ce(E, this.onerror) : E), h === void 0 ? R === void 0 ? void 0 : R : d(h, R); }; }
            function Zn(u, l) { return u === le ? l : function () { return l.apply(this, arguments) === !1 ? !1 : u.apply(this, arguments); }; }
            function Dt(u, l) { return u === le ? l : function () { var h = u.apply(this, arguments); if (h && typeof h.then == "function") {
                for (var v = this, x = arguments.length, E = new Array(x); x--;)
                    E[x] = arguments[x];
                return h.then(function () { return l.apply(v, E); });
            } return l.apply(this, arguments); }; }
            var It = typeof location < "u" && /^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);
            function rt(u, l) { It = u; }
            var on = {}, sr = 100, jt = typeof Promise > "u" ? [] : (function () { var u = Promise.resolve(); if (typeof crypto > "u" || !crypto.subtle)
                return [u, f(u), u]; var l = crypto.subtle.digest("SHA-512", new Uint8Array([0])); return [l, f(l), u]; })(), Ir = jt[0], si = jt[1], $s = jt[2], Ns = si && si.then, an = Ir && Ir.constructor, hn = !!$s;
            function or() { queueMicrotask(Sf); }
            var Ar = function (u, l) { Er.push([u, l]), oi && (or(), oi = !1); }, Ms = !0, oi = !0, Kn = [], ai = [], Bs = Ie, pn = { id: "global", global: !0, ref: 0, unhandleds: [], onunhandled: le, pgp: !1, env: {}, finalize: le }, Pe = pn, Er = [], Wn = 0, ci = [];
            function Se(u) { if (typeof this != "object")
                throw new TypeError("Promises must be constructed via new"); this._listeners = [], this._lib = !1; var l = this._PSD = Pe; if (typeof u != "function") {
                if (u !== on)
                    throw new TypeError("Not a function");
                this._state = arguments[1], this._value = arguments[2], this._state === !1 && Fs(this, this._value);
                return;
            } this._state = null, this._value = null, ++l.ref, qa(this, u); }
            var js = { get: function () { var u = Pe, l = fi; function h(v, x) { var E = this, R = !u.global && (u !== Pe || l !== fi), z = R && !An(), P = new Se(function (U, Z) { Us(E, new Ga(Qa(v, u, R, z), Qa(x, u, R, z), U, Z, u)); }); return this._consoleTask && (P._consoleTask = this._consoleTask), P; } return h.prototype = on, h; }, set: function (u) { y(this, "then", u && u.prototype === on ? js : { get: function () { return u; }, set: js.set }); } };
            m(Se.prototype, { then: js, _then: function (u, l) { Us(this, new Ga(null, null, u, l, Pe)); }, catch: function (u) { if (arguments.length === 1)
                    return this.then(null, u); var l = arguments[0], h = arguments[1]; return typeof l == "function" ? this.then(null, function (v) { return v instanceof l ? h(v) : ui(v); }) : this.then(null, function (v) { return v && v.name === l ? h(v) : ui(v); }); }, finally: function (u) { return this.then(function (l) { return Se.resolve(u()).then(function () { return l; }); }, function (l) { return Se.resolve(u()).then(function () { return ui(l); }); }); }, timeout: function (u, l) { var h = this; return u < 1 / 0 ? new Se(function (v, x) { var E = setTimeout(function () { return x(new F.Timeout(l)); }, u); h.then(v, x).finally(clearTimeout.bind(null, E)); }) : this; } }), typeof Symbol < "u" && Symbol.toStringTag && y(Se.prototype, Symbol.toStringTag, "Dexie.Promise"), pn.env = Xa();
            function Ga(u, l, h, v, x) { this.onFulfilled = typeof u == "function" ? u : null, this.onRejected = typeof l == "function" ? l : null, this.resolve = h, this.reject = v, this.psd = x; }
            m(Se, { all: function () { var u = Ge.apply(null, arguments).map(hi); return new Se(function (l, h) { u.length === 0 && l([]); var v = u.length; u.forEach(function (x, E) { return Se.resolve(x).then(function (R) { u[E] = R, --v || l(u); }, h); }); }); }, resolve: function (u) { if (u instanceof Se)
                    return u; if (u && typeof u.then == "function")
                    return new Se(function (h, v) { u.then(h, v); }); var l = new Se(on, !0, u); return l; }, reject: ui, race: function () { var u = Ge.apply(null, arguments).map(hi); return new Se(function (l, h) { u.map(function (v) { return Se.resolve(v).then(l, h); }); }); }, PSD: { get: function () { return Pe; }, set: function (u) { return Pe = u; } }, totalEchoes: { get: function () { return fi; } }, newPSD: In, usePSD: Hn, scheduler: { get: function () { return Ar; }, set: function (u) { Ar = u; } }, rejectionMapper: { get: function () { return Bs; }, set: function (u) { Bs = u; } }, follow: function (u, l) { return new Se(function (h, v) { return In(function (x, E) { var R = Pe; R.unhandleds = [], R.onunhandled = E, R.finalize = Ce(function () { var z = this; If(function () { z.unhandleds.length === 0 ? x() : E(z.unhandleds[0]); }); }, R.finalize), u(); }, l, h, v); }); } }), an && (an.allSettled && y(Se, "allSettled", function () { var u = Ge.apply(null, arguments).map(hi); return new Se(function (l) { u.length === 0 && l([]); var h = u.length, v = new Array(h); u.forEach(function (x, E) { return Se.resolve(x).then(function (R) { return v[E] = { status: "fulfilled", value: R }; }, function (R) { return v[E] = { status: "rejected", reason: R }; }).then(function () { return --h || l(v); }); }); }); }), an.any && typeof AggregateError < "u" && y(Se, "any", function () { var u = Ge.apply(null, arguments).map(hi); return new Se(function (l, h) { u.length === 0 && h(new AggregateError([])); var v = u.length, x = new Array(v); u.forEach(function (E, R) { return Se.resolve(E).then(function (z) { return l(z); }, function (z) { x[R] = z, --v || h(new AggregateError(x)); }); }); }); }), an.withResolvers && (Se.withResolvers = an.withResolvers));
            function qa(u, l) { try {
                l(function (h) { if (u._state === null) {
                    if (h === u)
                        throw new TypeError("A promise cannot be resolved with itself.");
                    var v = u._lib && ar();
                    h && typeof h.then == "function" ? qa(u, function (x, E) { h instanceof Se ? h._then(x, E) : h.then(x, E); }) : (u._state = !0, u._value = h, Ja(u)), v && cr();
                } }, Fs.bind(null, u));
            }
            catch (h) {
                Fs(u, h);
            } }
            function Fs(u, l) { if (ai.push(l), u._state === null) {
                var h = u._lib && ar();
                l = Bs(l), u._state = !1, u._value = l, Af(u), Ja(u), h && cr();
            } }
            function Ja(u) { var l = u._listeners; u._listeners = []; for (var h = 0, v = l.length; h < v; ++h)
                Us(u, l[h]); var x = u._PSD; --x.ref || x.finalize(), Wn === 0 && (++Wn, Ar(function () { --Wn === 0 && Ls(); }, [])); }
            function Us(u, l) { if (u._state === null) {
                u._listeners.push(l);
                return;
            } var h = u._state ? l.onFulfilled : l.onRejected; if (h === null)
                return (u._state ? l.resolve : l.reject)(u._value); ++l.psd.ref, ++Wn, Ar(xf, [h, u, l]); }
            function xf(u, l, h) { try {
                var v, x = l._value;
                !l._state && ai.length && (ai = []), v = It && l._consoleTask ? l._consoleTask.run(function () { return u(x); }) : u(x), !l._state && ai.indexOf(x) === -1 && Ef(l), h.resolve(v);
            }
            catch (E) {
                h.reject(E);
            }
            finally {
                --Wn === 0 && Ls(), --h.psd.ref || h.psd.finalize();
            } }
            function Sf() { Hn(pn, function () { ar() && cr(); }); }
            function ar() { var u = Ms; return Ms = !1, oi = !1, u; }
            function cr() { var u, l, h; do
                for (; Er.length > 0;)
                    for (u = Er, Er = [], h = u.length, l = 0; l < h; ++l) {
                        var v = u[l];
                        v[0].apply(null, v[1]);
                    }
            while (Er.length > 0); Ms = !0, oi = !0; }
            function Ls() { var u = Kn; Kn = [], u.forEach(function (v) { v._PSD.onunhandled.call(null, v._value, v); }); for (var l = ci.slice(0), h = l.length; h;)
                l[--h](); }
            function If(u) { function l() { u(), ci.splice(ci.indexOf(l), 1); } ci.push(l), ++Wn, Ar(function () { --Wn === 0 && Ls(); }, []); }
            function Af(u) { Kn.some(function (l) { return l._value === u._value; }) || Kn.push(u); }
            function Ef(u) { for (var l = Kn.length; l;)
                if (Kn[--l]._value === u._value) {
                    Kn.splice(l, 1);
                    return;
                } }
            function ui(u) { return new Se(on, !1, u); }
            function it(u, l) { var h = Pe; return function () { var v = ar(), x = Pe; try {
                return En(h, !0), u.apply(this, arguments);
            }
            catch (E) {
                l && l(E);
            }
            finally {
                En(x, !1), v && cr();
            } }; }
            var bt = { awaits: 0, echoes: 0, id: 0 }, Cf = 0, li = [], di = 0, fi = 0, Of = 0;
            function In(u, l, h, v) { var x = Pe, E = Object.create(x); E.parent = x, E.ref = 0, E.global = !1, E.id = ++Of, pn.env, E.env = hn ? { Promise: Se, PromiseProp: { value: Se, configurable: !0, writable: !0 }, all: Se.all, race: Se.race, allSettled: Se.allSettled, any: Se.any, resolve: Se.resolve, reject: Se.reject } : {}, l && d(E, l), ++x.ref, E.finalize = function () { --this.parent.ref || this.parent.finalize(); }; var R = Hn(E, u, h, v); return E.ref === 0 && E.finalize(), R; }
            function ur() { return bt.id || (bt.id = ++Cf), ++bt.awaits, bt.echoes += sr, bt.id; }
            function An() { return bt.awaits ? (--bt.awaits === 0 && (bt.id = 0), bt.echoes = bt.awaits * sr, !0) : !1; }
            ("" + Ns).indexOf("[native code]") === -1 && (ur = An = le);
            function hi(u) { return bt.echoes && u && u.constructor === an ? (ur(), u.then(function (l) { return An(), l; }, function (l) { return An(), ft(l); })) : u; }
            function Rf(u) { ++fi, (!bt.echoes || --bt.echoes === 0) && (bt.echoes = bt.awaits = bt.id = 0), li.push(Pe), En(u, !0); }
            function Tf() { var u = li[li.length - 1]; li.pop(), En(u, !1); }
            function En(u, l) { var h = Pe; if ((l ? bt.echoes && (!di++ || u !== Pe) : di && (!--di || u !== Pe)) && queueMicrotask(l ? Rf.bind(null, u) : Tf), u !== Pe && (Pe = u, h === pn && (pn.env = Xa()), hn)) {
                var v = pn.env.Promise, x = u.env;
                (h.global || u.global) && (Object.defineProperty(o, "Promise", x.PromiseProp), v.all = x.all, v.race = x.race, v.resolve = x.resolve, v.reject = x.reject, x.allSettled && (v.allSettled = x.allSettled), x.any && (v.any = x.any));
            } }
            function Xa() { var u = o.Promise; return hn ? { Promise: u, PromiseProp: Object.getOwnPropertyDescriptor(o, "Promise"), all: u.all, race: u.race, allSettled: u.allSettled, any: u.any, resolve: u.resolve, reject: u.reject } : {}; }
            function Hn(u, l, h, v, x) { var E = Pe; try {
                return En(u, !0), l(h, v, x);
            }
            finally {
                En(E, !1);
            } }
            function Qa(u, l, h, v) { return typeof u != "function" ? u : function () { var x = Pe; h && ur(), En(l, !0); try {
                return u.apply(this, arguments);
            }
            finally {
                En(x, !1), v && queueMicrotask(An);
            } }; }
            function Zs(u) { Promise === an && bt.echoes === 0 ? di === 0 ? u() : enqueueNativeMicroTask(u) : setTimeout(u, 0); }
            var ft = Se.reject;
            function Ks(u, l, h, v) { if (!u.idbdb || !u._state.openComplete && !Pe.letThrough && !u._vip) {
                if (u._state.openComplete)
                    return ft(new F.DatabaseClosed(u._state.dbOpenError));
                if (!u._state.isBeingOpened) {
                    if (!u._state.autoOpen)
                        return ft(new F.DatabaseClosed);
                    u.open().catch(le);
                }
                return u._state.dbReadyPromise.then(function () { return Ks(u, l, h, v); });
            }
            else {
                var x = u._createTransaction(l, h, u._dbSchema);
                try {
                    x.create(), u._state.PR1398_maxLoop = 3;
                }
                catch (E) {
                    return E.name === B.InvalidState && u.isOpen() && --u._state.PR1398_maxLoop > 0 ? (console.warn("Dexie: Need to reopen db"), u.close({ disableAutoOpen: !1 }), u.open().then(function () { return Ks(u, l, h, v); })) : ft(E);
                }
                return x._promise(l, function (E, R) { return In(function () { return Pe.trans = x, v(E, R, x); }); }).then(function (E) { if (l === "readwrite")
                    try {
                        x.idbtrans.commit();
                    }
                    catch { } return l === "readonly" ? E : x._completion.then(function () { return E; }); });
            } }
            var ec = "4.4.7", Vn = "￿", Ws = -1 / 0, mn = "Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.", tc = "String expected.", nc = 1e3, pi = "__dbnames", Hs = "readonly", Vs = "readwrite";
            function Yn(u, l) { return u ? l ? function () { return u.apply(this, arguments) && l.apply(this, arguments); } : u : l; }
            var rc = { type: 3, lower: -1 / 0, lowerOpen: !1, upper: [[]], upperOpen: !1 };
            function mi(u) { return typeof u == "string" && !/\./.test(u) ? function (l) { return l[u] === void 0 && u in l && (l = ge(l), delete l[u]), l; } : function (l) { return l; }; }
            function ic() { throw F.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor."); }
            function Ve(u, l) { try {
                var h = sc(u), v = sc(l);
                if (h !== v)
                    return h === "Array" ? 1 : v === "Array" ? -1 : h === "binary" ? 1 : v === "binary" ? -1 : h === "string" ? 1 : v === "string" ? -1 : h === "Date" ? 1 : v !== "Date" ? NaN : -1;
                switch (h) {
                    case "number":
                    case "Date":
                    case "string": return u > l ? 1 : u < l ? -1 : 0;
                    case "binary": return Pf(oc(u), oc(l));
                    case "Array": return zf(u, l);
                }
            }
            catch { } return NaN; }
            function zf(u, l) { for (var h = u.length, v = l.length, x = h < v ? h : v, E = 0; E < x; ++E) {
                var R = Ve(u[E], l[E]);
                if (R !== 0)
                    return R;
            } return h === v ? 0 : h < v ? -1 : 1; }
            function Pf(u, l) { for (var h = u.length, v = l.length, x = h < v ? h : v, E = 0; E < x; ++E)
                if (u[E] !== l[E])
                    return u[E] < l[E] ? -1 : 1; return h === v ? 0 : h < v ? -1 : 1; }
            function sc(u) { var l = typeof u; if (l !== "object")
                return l; if (ArrayBuffer.isView(u))
                return "binary"; var h = Q(u); return h === "ArrayBuffer" ? "binary" : h; }
            function oc(u) { return u instanceof Uint8Array ? u : ArrayBuffer.isView(u) ? new Uint8Array(u.buffer, u.byteOffset, u.byteLength) : new Uint8Array(u); }
            function gi(u, l, h) { var v = u.schema.yProps; return v ? (l && h.numFailures > 0 && (l = l.filter(function (x, E) { return !h.failures[E]; })), Promise.all(v.map(function (x) { var E = x.updatesTable; return l ? u.db.table(E).where("k").anyOf(l).delete() : u.db.table(E).clear(); })).then(function () { return h; })) : h; }
            var Cr = (function () { function u(l) { this["@@propmod"] = l; } return u.prototype.execute = function (l) { var h, v = this["@@propmod"]; if (v.add !== void 0) {
                var x = v.add;
                if (c(x))
                    return s(s([], c(l) ? l : [], !0), x).sort();
                if (typeof x == "number")
                    return (Number(l) || 0) + x;
                if (typeof x == "bigint")
                    try {
                        return BigInt(l) + x;
                    }
                    catch {
                        return BigInt(0) + x;
                    }
                throw new TypeError("Invalid term ".concat(x));
            } if (v.remove !== void 0) {
                var E = v.remove;
                if (c(E))
                    return c(l) ? l.filter(function (z) { return !E.includes(z); }).sort() : [];
                if (typeof E == "number")
                    return Number(l) - E;
                if (typeof E == "bigint")
                    try {
                        return BigInt(l) - E;
                    }
                    catch {
                        return BigInt(0) - E;
                    }
                throw new TypeError("Invalid subtrahend ".concat(E));
            } var R = (h = v.replacePrefix) === null || h === void 0 ? void 0 : h[0]; return R && typeof l == "string" && l.startsWith(R) ? v.replacePrefix[1] + l.substring(R.length) : l; }, u; })();
            function ac(u, l) { for (var h = a(l), v = h.length, x = !1, E = 0; E < v; ++E) {
                var R = h[E], z = l[R], P = j(u, R);
                z instanceof Cr ? (M(u, R, z.execute(P)), x = !0) : P !== z && (M(u, R, z), x = !0);
            } return x; }
            var cc = (function () { function u() { } return u.prototype._trans = function (l, h, v) { var x = this._tx || Pe.trans, E = this.name, R = It && typeof console < "u" && console.createTask && console.createTask("Dexie: ".concat(l === "readonly" ? "read" : "write", " ").concat(this.name)); function z(Z, J, ee) { if (!ee.schema[E])
                throw new F.NotFound("Table " + E + " not part of transaction"); return h(ee.idbtrans, ee); } var P = ar(); try {
                var U = x && x.db._novip === this.db._novip ? x === Pe.trans ? x._promise(l, z, v) : In(function () { return x._promise(l, z, v); }, { trans: x, transless: Pe.transless || Pe }) : Ks(this.db, l, [this.name], z);
                return R && (U._consoleTask = R, U = U.catch(function (Z) { return console.trace(Z), ft(Z); })), U;
            }
            finally {
                P && cr();
            } }, u.prototype.get = function (l, h) { var v = this; return l && l.constructor === Object ? this.where(l).first(h) : l == null ? ft(new F.Type("Invalid argument to Table.get()")) : this._trans("readonly", function (x) { return v.core.get({ trans: x, key: l }).then(function (E) { return v.hook.reading.fire(E); }); }).then(h); }, u.prototype.where = function (l) { if (typeof l == "string")
                return new this.db.WhereClause(this, l); if (c(l))
                return new this.db.WhereClause(this, "[".concat(l.join("+"), "]")); var h = a(l); if (h.length === 1)
                return this.where(h[0]).equals(l[h[0]]); var v = this.schema.indexes.concat(this.schema.primKey).filter(function (Z) { if (Z.compound && h.every(function (ee) { return Z.keyPath.indexOf(ee) >= 0; })) {
                for (var J = 0; J < h.length; ++J)
                    if (h.indexOf(Z.keyPath[J]) === -1)
                        return !1;
                return !0;
            } return !1; }).sort(function (Z, J) { return Z.keyPath.length - J.keyPath.length; })[0]; if (v && this.db._maxKey !== Vn) {
                var x = v.keyPath.slice(0, h.length);
                return this.where(x).equals(x.map(function (Z) { return l[Z]; }));
            } !v && It && console.warn("The query ".concat(JSON.stringify(l), " on ").concat(this.name, " would benefit from a ") + "compound index [".concat(h.join("+"), "]")); var E = this.schema.idxByName; function R(Z, J) { return Ve(Z, J) === 0; } var z = h.reduce(function (Z, J) { var ee = Z[0], ue = Z[1], K = E[J], q = l[J]; return [ee || K, ee || !K ? Yn(ue, K && K.multi ? function (re) { var ne = j(re, J); return c(ne) && ne.some(function (fe) { return R(q, fe); }); } : function (re) { return R(q, j(re, J)); }) : ue]; }, [null, null]), P = z[0], U = z[1]; return P ? this.where(P.name).equals(l[P.keyPath]).filter(U) : v ? this.filter(U) : this.where(h).equals(""); }, u.prototype.filter = function (l) { return this.toCollection().and(l); }, u.prototype.count = function (l) { return this.toCollection().count(l); }, u.prototype.offset = function (l) { return this.toCollection().offset(l); }, u.prototype.limit = function (l) { return this.toCollection().limit(l); }, u.prototype.each = function (l) { return this.toCollection().each(l); }, u.prototype.toArray = function (l) { return this.toCollection().toArray(l); }, u.prototype.toCollection = function () { return new this.db.Collection(new this.db.WhereClause(this)); }, u.prototype.orderBy = function (l) { return new this.db.Collection(new this.db.WhereClause(this, c(l) ? "[".concat(l.join("+"), "]") : l)); }, u.prototype.reverse = function () { return this.toCollection().reverse(); }, u.prototype.mapToClass = function (l) { var h = this, v = h.db, x = h.name; this.schema.mappedClass = l, l.prototype instanceof ic && (l = (function (P) { r(U, P); function U() { return P !== null && P.apply(this, arguments) || this; } return Object.defineProperty(U.prototype, "db", { get: function () { return v; }, enumerable: !1, configurable: !0 }), U.prototype.table = function () { return x; }, U; })(l)); for (var E = new Set, R = l.prototype; R; R = f(R))
                Object.getOwnPropertyNames(R).forEach(function (P) { return E.add(P); }); var z = function (P) { if (!P)
                return P; var U = Object.create(l.prototype); for (var Z in P)
                if (!E.has(Z))
                    try {
                        U[Z] = P[Z];
                    }
                    catch { } return U; }; return this.schema.readHook && this.hook.reading.unsubscribe(this.schema.readHook), this.schema.readHook = z, this.hook("reading", z), l; }, u.prototype.defineClass = function () { function l(h) { d(this, h); } return this.mapToClass(l); }, u.prototype.add = function (l, h) { var v = this, x = this.schema.primKey, E = x.auto, R = x.keyPath, z = l; return R && E && (z = mi(R)(l)), this._trans("readwrite", function (P) { return v.core.mutate({ trans: P, type: "add", keys: h != null ? [h] : null, values: [z] }); }).then(function (P) { return P.numFailures ? Se.reject(P.failures[0]) : P.lastResult; }).then(function (P) { if (R)
                try {
                    M(l, R, P);
                }
                catch { } return P; }); }, u.prototype.upsert = function (l, h) { var v = this, x = this.schema.primKey.keyPath; return this._trans("readwrite", function (E) { return v.core.get({ trans: E, key: l }).then(function (R) { var z = R ?? {}; return ac(z, h), x && M(z, x, l), v.core.mutate({ trans: E, type: "put", values: [z], keys: [l], upsert: !0, updates: { keys: [l], changeSpecs: [h] } }).then(function (P) { return P.numFailures ? Se.reject(P.failures[0]) : !!R; }); }); }); }, u.prototype.update = function (l, h) { if (typeof l == "object" && !c(l)) {
                var v = j(l, this.schema.primKey.keyPath);
                return v === void 0 ? ft(new F.InvalidArgument("Given object does not contain its primary key")) : this.where(":id").equals(v).modify(h);
            }
            else
                return this.where(":id").equals(l).modify(h); }, u.prototype.put = function (l, h) { var v = this, x = this.schema.primKey, E = x.auto, R = x.keyPath, z = l; return R && E && (z = mi(R)(l)), this._trans("readwrite", function (P) { return v.core.mutate({ trans: P, type: "put", values: [z], keys: h != null ? [h] : null }); }).then(function (P) { return P.numFailures ? Se.reject(P.failures[0]) : P.lastResult; }).then(function (P) { if (R)
                try {
                    M(l, R, P);
                }
                catch { } return P; }); }, u.prototype.delete = function (l) { var h = this; return this._trans("readwrite", function (v) { return h.core.mutate({ trans: v, type: "delete", keys: [l] }).then(function (x) { return gi(h, [l], x); }).then(function (x) { return x.numFailures ? Se.reject(x.failures[0]) : void 0; }); }); }, u.prototype.clear = function () { var l = this; return this._trans("readwrite", function (h) { return l.core.mutate({ trans: h, type: "deleteRange", range: rc }).then(function (v) { return gi(l, null, v); }); }).then(function (h) { return h.numFailures ? Se.reject(h.failures[0]) : void 0; }); }, u.prototype.bulkGet = function (l) { var h = this; return this._trans("readonly", function (v) { return h.core.getMany({ keys: l, trans: v }).then(function (x) { return x.map(function (E) { return h.hook.reading.fire(E); }); }); }); }, u.prototype.bulkAdd = function (l, h, v) { var x = this, E = Array.isArray(h) ? h : void 0; v = v || (E ? void 0 : h); var R = v ? v.allKeys : void 0; return this._trans("readwrite", function (z) { var P = x.schema.primKey, U = P.auto, Z = P.keyPath; if (Z && E)
                throw new F.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys"); if (E && E.length !== l.length)
                throw new F.InvalidArgument("Arguments objects and keys must have the same length"); var J = l.length, ee = Z && U ? l.map(mi(Z)) : l; return x.core.mutate({ trans: z, type: "add", keys: E, values: ee, wantResults: R }).then(function (ue) { var K = ue.numFailures, q = ue.results, re = ue.lastResult, ne = ue.failures, fe = R ? q : re; if (K === 0)
                return fe; throw new te("".concat(x.name, ".bulkAdd(): ").concat(K, " of ").concat(J, " operations failed"), ne); }); }); }, u.prototype.bulkPut = function (l, h, v) { var x = this, E = Array.isArray(h) ? h : void 0; v = v || (E ? void 0 : h); var R = v ? v.allKeys : void 0; return this._trans("readwrite", function (z) { var P = x.schema.primKey, U = P.auto, Z = P.keyPath; if (Z && E)
                throw new F.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys"); if (E && E.length !== l.length)
                throw new F.InvalidArgument("Arguments objects and keys must have the same length"); var J = l.length, ee = Z && U ? l.map(mi(Z)) : l; return x.core.mutate({ trans: z, type: "put", keys: E, values: ee, wantResults: R }).then(function (ue) { var K = ue.numFailures, q = ue.results, re = ue.lastResult, ne = ue.failures, fe = R ? q : re; if (K === 0)
                return fe; throw new te("".concat(x.name, ".bulkPut(): ").concat(K, " of ").concat(J, " operations failed"), ne); }); }); }, u.prototype.bulkUpdate = function (l) { var h = this, v = l.map(function (R) { return R.key; }), x = l.map(function (R) { return R.changes; }), E = []; return this._trans("readwrite", function (R) { var z = h.core; return z.getMany({ trans: R, keys: v, cache: "clone" }).then(function (P) { var U = z.schema.primaryKey, Z = U.outbound, J = U.extractKey, ee = [], ue = []; l.forEach(function (q, re) { var ne = q.key, fe = q.changes, de = P[re]; if (de) {
                for (var ie = 0, ce = Object.keys(fe); ie < ce.length; ie++) {
                    var ke = ce[ie];
                    M(de, ke, fe[ke]);
                }
                if (!Z && Ve(J(de), ne) !== 0)
                    throw new F.Constraint("Cannot update primary key in bulkUpdate()");
                E.push(re), ee.push(ne), ue.push(de);
            } }); var K = ee.length; return z.mutate({ trans: R, type: "put", keys: ee, values: ue, updates: { keys: v, changeSpecs: x } }).then(function (q) { var re = q.numFailures, ne = q.failures; if (re === 0)
                return K; for (var fe = 0, de = Object.keys(ne); fe < de.length; fe++) {
                var ie = de[fe], ce = E[Number(ie)];
                if (ce != null) {
                    var ke = ne[ie];
                    delete ne[ie], ne[ce] = ke;
                }
            } throw new te("".concat(h.name, ".bulkUpdate(): ").concat(re, " of ").concat(K, " operations failed"), ne); }); }); }); }, u.prototype.bulkDelete = function (l) { var h = this, v = l.length; return this._trans("readwrite", function (x) { return h.core.mutate({ trans: x, type: "delete", keys: l }).then(function (E) { return gi(h, l, E); }); }).then(function (x) { var E = x.numFailures, R = x.lastResult, z = x.failures; if (E === 0)
                return R; throw new te("".concat(h.name, ".bulkDelete(): ").concat(E, " of ").concat(v, " operations failed"), z); }); }, u; })();
            function Or(u) { var l = {}, h = function (z, P) { if (P) {
                for (var U = arguments.length, Z = new Array(U - 1); --U;)
                    Z[U - 1] = arguments[U];
                return l[z].subscribe.apply(null, Z), u;
            }
            else if (typeof z == "string")
                return l[z]; }; h.addEventType = E; for (var v = 1, x = arguments.length; v < x; ++v)
                E(arguments[v]); return h; function E(z, P, U) { if (typeof z == "object")
                return R(z); P || (P = Zn), U || (U = le); var Z = { subscribers: [], fire: U, subscribe: function (J) { Z.subscribers.indexOf(J) === -1 && (Z.subscribers.push(J), Z.fire = P(Z.fire, J)); }, unsubscribe: function (J) { Z.subscribers = Z.subscribers.filter(function (ee) { return ee !== J; }), Z.fire = Z.subscribers.reduce(P, U); } }; return l[z] = h[z] = Z, Z; } function R(z) { a(z).forEach(function (P) { var U = z[P]; if (c(U))
                E(P, z[P][0], z[P][1]);
            else if (U === "asap")
                var Z = E(P, Ie, function () { for (var ee = arguments.length, ue = new Array(ee); ee--;)
                    ue[ee] = arguments[ee]; Z.subscribers.forEach(function (K) { L(function () { K.apply(null, ue); }); }); });
            else
                throw new F.InvalidArgument("Invalid event config"); }); } }
            function Rr(u, l) { return w(l).from({ prototype: u }), l; }
            function Df(u) { return Rr(cc.prototype, function (h, v, x) { this.db = u, this._tx = x, this.name = h, this.schema = v, this.hook = u._allTables[h] ? u._allTables[h].hook : Or(null, { creating: [Je, le], reading: [_e, Ie], updating: [Pt, le], deleting: [We, le] }); }); }
            function lr(u, l) { return !(u.filter || u.algorithm || u.or) && (l ? u.justLimit : !u.replayFilter); }
            function Ys(u, l) { u.filter = Yn(u.filter, l); }
            function Gs(u, l, h) { var v = u.replayFilter; u.replayFilter = v ? function () { return Yn(v(), l()); } : l, u.justLimit = h && !v; }
            function $f(u, l) { u.isMatch = Yn(u.isMatch, l); }
            function vi(u, l) { if (u.isPrimKey)
                return l.primaryKey; var h = l.getIndexByKeyPath(u.index); if (!h)
                throw new F.Schema("KeyPath " + u.index + " on object store " + l.name + " is not indexed"); return h; }
            function uc(u, l, h) { var v = vi(u, l.schema); return l.openCursor({ trans: h, values: !u.keysOnly, reverse: u.dir === "prev", unique: !!u.unique, query: { index: v, range: u.range } }); }
            function yi(u, l, h, v) { var x = u.replayFilter ? Yn(u.filter, u.replayFilter()) : u.filter; if (u.or) {
                var E = {}, R = function (z, P, U) { if (!x || x(P, U, function (ee) { return P.stop(ee); }, function (ee) { return P.fail(ee); })) {
                    var Z = P.primaryKey, J = "" + Z;
                    J === "[object ArrayBuffer]" && (J = "" + new Uint8Array(Z)), g(E, J) || (E[J] = !0, l(z, P, U));
                } };
                return Promise.all([u.or._iterate(R, h), lc(uc(u, v, h), u.algorithm, R, !u.keysOnly && u.valueMapper)]);
            }
            else
                return lc(uc(u, v, h), Yn(u.algorithm, x), l, !u.keysOnly && u.valueMapper); }
            function lc(u, l, h, v) { var x = v ? function (R, z, P) { return h(v(R), z, P); } : h, E = it(x); return u.then(function (R) { if (R)
                return R.start(function () { var z = function () { return R.continue(); }; (!l || l(R, function (P) { return z = P; }, function (P) { R.stop(P), z = le; }, function (P) { R.fail(P), z = le; })) && E(R.value, R, function (P) { return z = P; }), z(); }); }); }
            var Nf = (function () { function u() { } return u.prototype._read = function (l, h) { var v = this._ctx; return v.error ? v.table._trans(null, ft.bind(null, v.error)) : v.table._trans("readonly", l).then(h); }, u.prototype._write = function (l) { var h = this._ctx; return h.error ? h.table._trans(null, ft.bind(null, h.error)) : h.table._trans("readwrite", l, "locked"); }, u.prototype._addAlgorithm = function (l) { var h = this._ctx; h.algorithm = Yn(h.algorithm, l); }, u.prototype._iterate = function (l, h) { return yi(this._ctx, l, h, this._ctx.table.core); }, u.prototype.clone = function (l) { var h = Object.create(this.constructor.prototype), v = Object.create(this._ctx); return l && d(v, l), h._ctx = v, h; }, u.prototype.raw = function () { return this._ctx.valueMapper = null, this; }, u.prototype.each = function (l) { var h = this._ctx; return this._read(function (v) { return yi(h, l, v, h.table.core); }); }, u.prototype.count = function (l) { var h = this; return this._read(function (v) { var x = h._ctx, E = x.table.core; if (lr(x, !0))
                return E.count({ trans: v, query: { index: vi(x, E.schema), range: x.range } }).then(function (z) { return Math.min(z, x.limit); }); var R = 0; return yi(x, function () { return ++R, !1; }, v, E).then(function () { return R; }); }).then(l); }, u.prototype.sortBy = function (l, h) { var v = l.split(".").reverse(), x = v[0], E = v.length - 1; function R(U, Z) { return Z ? R(U[v[Z]], Z - 1) : U[x]; } var z = this._ctx.dir === "next" ? 1 : -1; function P(U, Z) { var J = R(U, E), ee = R(Z, E); return Ve(J, ee) * z; } return this.toArray(function (U) { return U.slice().sort(P); }).then(h); }, u.prototype.toArray = function (l) { var h = this; return this._read(function (v) { var x = h._ctx; if (lr(x, !0) && x.limit > 0) {
                var E = x.valueMapper, R = vi(x, x.table.core.schema);
                return x.table.core.query({ trans: v, limit: x.limit, values: !0, direction: x.dir === "prev" ? "prev" : void 0, query: { index: R, range: x.range } }).then(function (P) { var U = P.result; return E ? U.map(E) : U; });
            }
            else {
                var z = [];
                return yi(x, function (P) { return z.push(P); }, v, x.table.core).then(function () { return z; });
            } }, l); }, u.prototype.offset = function (l) { var h = this._ctx; return l <= 0 ? this : (h.offset += l, lr(h) ? Gs(h, function () { var v = l; return function (x, E) { return v === 0 ? !0 : v === 1 ? (--v, !1) : (E(function () { x.advance(v), v = 0; }), !1); }; }) : Gs(h, function () { var v = l; return function () { return --v < 0; }; }), this); }, u.prototype.limit = function (l) { return this._ctx.limit = Math.min(this._ctx.limit, l), Gs(this._ctx, function () { var h = l; return function (v, x, E) { return --h <= 0 && x(E), h >= 0; }; }, !0), this; }, u.prototype.until = function (l, h) { return Ys(this._ctx, function (v, x, E) { return l(v.value) ? (x(E), h) : !0; }), this; }, u.prototype.first = function (l) { return this.limit(1).toArray(function (h) { return h[0]; }).then(l); }, u.prototype.last = function (l) { return this.reverse().first(l); }, u.prototype.filter = function (l) { return Ys(this._ctx, function (h) { return l(h.value); }), $f(this._ctx, l), this; }, u.prototype.and = function (l) { return this.filter(l); }, u.prototype.or = function (l) { return new this.db.WhereClause(this._ctx.table, l, this); }, u.prototype.reverse = function () { return this._ctx.dir = this._ctx.dir === "prev" ? "next" : "prev", this._ondirectionchange && this._ondirectionchange(this._ctx.dir), this; }, u.prototype.desc = function () { return this.reverse(); }, u.prototype.eachKey = function (l) { var h = this._ctx; return h.keysOnly = !h.isMatch, this.each(function (v, x) { l(x.key, x); }); }, u.prototype.eachUniqueKey = function (l) { return this._ctx.unique = "unique", this.eachKey(l); }, u.prototype.eachPrimaryKey = function (l) { var h = this._ctx; return h.keysOnly = !h.isMatch, this.each(function (v, x) { l(x.primaryKey, x); }); }, u.prototype.keys = function (l) { var h = this._ctx; h.keysOnly = !h.isMatch; var v = []; return this.each(function (x, E) { v.push(E.key); }).then(function () { return v; }).then(l); }, u.prototype.primaryKeys = function (l) { var h = this._ctx; if (lr(h, !0) && h.limit > 0)
                return this._read(function (x) { var E = vi(h, h.table.core.schema); return h.table.core.query({ trans: x, values: !1, limit: h.limit, direction: h.dir === "prev" ? "prev" : void 0, query: { index: E, range: h.range } }); }).then(function (x) { var E = x.result; return E; }).then(l); h.keysOnly = !h.isMatch; var v = []; return this.each(function (x, E) { v.push(E.primaryKey); }).then(function () { return v; }).then(l); }, u.prototype.uniqueKeys = function (l) { return this._ctx.unique = "unique", this.keys(l); }, u.prototype.firstKey = function (l) { return this.limit(1).keys(function (h) { return h[0]; }).then(l); }, u.prototype.lastKey = function (l) { return this.reverse().firstKey(l); }, u.prototype.distinct = function () { var l = this._ctx, h = l.index && l.table.schema.idxByName[l.index]; if (!h || !h.multi)
                return this; var v = {}; return Ys(this._ctx, function (x) { var E = x.primaryKey.toString(), R = g(v, E); return v[E] = !0, !R; }), this; }, u.prototype.modify = function (l) { var h = this, v = this._ctx; return this._write(function (x) { var E; typeof l == "function" ? E = l : E = function (ne) { return ac(ne, l); }; var R = v.table.core, z = R.schema.primaryKey, P = z.outbound, U = z.extractKey, Z = 200, J = h.db._options.modifyChunkSize; J && (typeof J == "object" ? Z = J[R.name] || J["*"] || 200 : Z = J); var ee = [], ue = 0, K = [], q = function (ne, fe) { var de = fe.failures, ie = fe.numFailures; ue += ne - ie; for (var ce = 0, ke = a(de); ce < ke.length; ce++) {
                var be = ke[ce];
                ee.push(de[be]);
            } }, re = l === dc; return h.clone().primaryKeys().then(function (ne) { var fe = lr(v) && v.limit === 1 / 0 && (typeof l != "function" || re) && { index: v.index, range: v.range }, de = function (ie) { var ce = Math.min(Z, ne.length - ie), ke = ne.slice(ie, ie + ce); return (re ? Promise.resolve([]) : R.getMany({ trans: x, keys: ke, cache: "immutable" })).then(function (be) { var we = [], Te = [], He = P ? [] : null, $e = re ? ke : []; if (!re)
                for (var ze = 0; ze < ce; ++ze) {
                    var Be = be[ze], je = { value: ge(Be), primKey: ne[ie + ze] };
                    E.call(je, je.value, je) !== !1 && (je.value == null ? $e.push(ne[ie + ze]) : !P && Ve(U(Be), U(je.value)) !== 0 ? ($e.push(ne[ie + ze]), we.push(je.value)) : (Te.push(je.value), P && He.push(ne[ie + ze])));
                } return Promise.resolve(we.length > 0 && R.mutate({ trans: x, type: "add", values: we }).then(function (et) { for (var Ne in et.failures)
                $e.splice(parseInt(Ne), 1); q(we.length, et); })).then(function () { return (Te.length > 0 || fe && typeof l == "object") && R.mutate({ trans: x, type: "put", keys: He, values: Te, criteria: fe, changeSpec: typeof l != "function" && l, isAdditionalChunk: ie > 0 }).then(function (et) { return q(Te.length, et); }); }).then(function () { return ($e.length > 0 || fe && re) && R.mutate({ trans: x, type: "delete", keys: $e, criteria: fe, isAdditionalChunk: ie > 0 }).then(function (et) { return gi(v.table, $e, et); }).then(function (et) { return q($e.length, et); }); }).then(function () { return ne.length > ie + ce && de(ie + Z); }); }); }; return de(0).then(function () { if (ee.length > 0)
                throw new ae("Error modifying one or more objects", ee, ue, K); return ne.length; }); }); }); }, u.prototype.delete = function () { var l = this._ctx, h = l.range; return lr(l) && !l.table.schema.yProps && (l.isPrimKey || h.type === 3) ? this._write(function (v) { var x = l.table.core.schema.primaryKey, E = h; return l.table.core.count({ trans: v, query: { index: x, range: E } }).then(function (R) { return l.table.core.mutate({ trans: v, type: "deleteRange", range: E }).then(function (z) { var P = z.failures, U = z.numFailures; if (U)
                throw new ae("Could not delete some values", Object.keys(P).map(function (Z) { return P[Z]; }), R - U); return R - U; }); }); }) : this.modify(dc); }, u; })(), dc = function (u, l) { return l.value = null; };
            function Mf(u) { return Rr(Nf.prototype, function (h, v) { this.db = u; var x = rc, E = null; if (v)
                try {
                    x = v();
                }
                catch (U) {
                    E = U;
                } var R = h._ctx, z = R.table, P = z.hook.reading.fire; this._ctx = { table: z, index: R.index, isPrimKey: !R.index || z.schema.primKey.keyPath && R.index === z.schema.primKey.name, range: x, keysOnly: !1, dir: "next", unique: "", algorithm: null, filter: null, replayFilter: null, justLimit: !0, isMatch: null, offset: 0, limit: 1 / 0, error: E, or: R.or, valueMapper: P !== Ie ? P : null }; }); }
            function Bf(u, l) { return u < l ? -1 : u === l ? 0 : 1; }
            function jf(u, l) { return u > l ? -1 : u === l ? 0 : 1; }
            function Ft(u, l, h) { var v = u instanceof hc ? new u.Collection(u) : u; return v._ctx.error = h ? new h(l) : new TypeError(l), v; }
            function dr(u) { var l = new u.Collection(u, function () { return fc(""); }); return l._addAlgorithm(function () { return !1; }), l; }
            function Ff(u) { return u === "next" ? function (l) { return l.toUpperCase(); } : function (l) { return l.toLowerCase(); }; }
            function Uf(u) { return u === "next" ? function (l) { return l.toLowerCase(); } : function (l) { return l.toUpperCase(); }; }
            function Lf(u, l, h, v, x, E) { for (var R = Math.min(u.length, v.length), z = -1, P = 0; P < R; ++P) {
                var U = l[P];
                if (U !== v[P])
                    return x(u[P], h[P]) < 0 ? u.substr(0, P) + h[P] + h.substr(P + 1) : x(u[P], v[P]) < 0 ? u.substr(0, P) + v[P] + h.substr(P + 1) : z >= 0 ? u.substr(0, z) + l[z] + h.substr(z + 1) : null;
                x(u[P], U) < 0 && (z = P);
            } return R < v.length && E === "next" ? u + h.substr(u.length) : R < u.length && E === "prev" ? u.substr(0, h.length) : z < 0 ? null : u.substr(0, z) + v[z] + h.substr(z + 1); }
            function _i(u, l, h, v) { var x, E, R, z, P, U, Z, J = h.length; if (!h.every(function (q) { return typeof q == "string"; }))
                return Ft(u, tc); function ee(q) { x = Ff(q), E = Uf(q), R = q === "next" ? Bf : jf; var re = h.map(function (ne) { return { lower: E(ne), upper: x(ne) }; }).sort(function (ne, fe) { return R(ne.lower, fe.lower); }); z = re.map(function (ne) { return ne.upper; }), P = re.map(function (ne) { return ne.lower; }), U = q, Z = q === "next" ? "" : v; } ee("next"); var ue = new u.Collection(u, function () { return Cn(z[0], P[J - 1] + v); }); ue._ondirectionchange = function (q) { ee(q); }; var K = 0; return ue._addAlgorithm(function (q, re, ne) { var fe = q.key; if (typeof fe != "string")
                return !1; var de = E(fe); if (l(de, P, K))
                return !0; for (var ie = null, ce = K; ce < J; ++ce) {
                var ke = Lf(fe, de, z[ce], P[ce], R, U);
                ke === null && ie === null ? K = ce + 1 : (ie === null || R(ie, ke) > 0) && (ie = ke);
            } return re(ie !== null ? function () { q.continue(ie + Z); } : ne), !1; }), ue; }
            function Cn(u, l, h, v) { return { type: 2, lower: u, upper: l, lowerOpen: h, upperOpen: v }; }
            function fc(u) { return { type: 1, lower: u, upper: u }; }
            var hc = (function () { function u() { } return Object.defineProperty(u.prototype, "Collection", { get: function () { return this._ctx.table.db.Collection; }, enumerable: !1, configurable: !0 }), u.prototype.between = function (l, h, v, x) { v = v !== !1, x = x === !0; try {
                return this._cmp(l, h) > 0 || this._cmp(l, h) === 0 && (v || x) && !(v && x) ? dr(this) : new this.Collection(this, function () { return Cn(l, h, !v, !x); });
            }
            catch {
                return Ft(this, mn);
            } }, u.prototype.equals = function (l) { return l == null ? Ft(this, mn) : new this.Collection(this, function () { return fc(l); }); }, u.prototype.above = function (l) { return l == null ? Ft(this, mn) : new this.Collection(this, function () { return Cn(l, void 0, !0); }); }, u.prototype.aboveOrEqual = function (l) { return l == null ? Ft(this, mn) : new this.Collection(this, function () { return Cn(l, void 0, !1); }); }, u.prototype.below = function (l) { return l == null ? Ft(this, mn) : new this.Collection(this, function () { return Cn(void 0, l, !1, !0); }); }, u.prototype.belowOrEqual = function (l) { return l == null ? Ft(this, mn) : new this.Collection(this, function () { return Cn(void 0, l); }); }, u.prototype.startsWith = function (l) { return typeof l != "string" ? Ft(this, tc) : this.between(l, l + Vn, !0, !0); }, u.prototype.startsWithIgnoreCase = function (l) { return l === "" ? this.startsWith(l) : _i(this, function (h, v) { return h.indexOf(v[0]) === 0; }, [l], Vn); }, u.prototype.equalsIgnoreCase = function (l) { return _i(this, function (h, v) { return h === v[0]; }, [l], ""); }, u.prototype.anyOfIgnoreCase = function () { var l = Ge.apply(Le, arguments); return l.length === 0 ? dr(this) : _i(this, function (h, v) { return v.indexOf(h) !== -1; }, l, ""); }, u.prototype.startsWithAnyOfIgnoreCase = function () { var l = Ge.apply(Le, arguments); return l.length === 0 ? dr(this) : _i(this, function (h, v) { return v.some(function (x) { return h.indexOf(x) === 0; }); }, l, Vn); }, u.prototype.anyOf = function () { var l = this, h = Ge.apply(Le, arguments), v = this._cmp; try {
                h.sort(v);
            }
            catch {
                return Ft(this, mn);
            } if (h.length === 0)
                return dr(this); var x = new this.Collection(this, function () { return Cn(h[0], h[h.length - 1]); }); x._ondirectionchange = function (R) { v = R === "next" ? l._ascending : l._descending, h.sort(v); }; var E = 0; return x._addAlgorithm(function (R, z, P) { for (var U = R.key; v(U, h[E]) > 0;)
                if (++E, E === h.length)
                    return z(P), !1; return v(U, h[E]) === 0 ? !0 : (z(function () { R.continue(h[E]); }), !1); }), x; }, u.prototype.notEqual = function (l) { return this.inAnyRange([[Ws, l], [l, this.db._maxKey]], { includeLowers: !1, includeUppers: !1 }); }, u.prototype.noneOf = function () { var l = Ge.apply(Le, arguments); if (l.length === 0)
                return new this.Collection(this); try {
                l.sort(this._ascending);
            }
            catch {
                return Ft(this, mn);
            } var h = l.reduce(function (v, x) { return v ? v.concat([[v[v.length - 1][1], x]]) : [[Ws, x]]; }, null); return h.push([l[l.length - 1], this.db._maxKey]), this.inAnyRange(h, { includeLowers: !1, includeUppers: !1 }); }, u.prototype.inAnyRange = function (l, h) { var v = this, x = this._cmp, E = this._ascending, R = this._descending, z = this._min, P = this._max; if (l.length === 0)
                return dr(this); if (!l.every(function (ce) { return ce[0] !== void 0 && ce[1] !== void 0 && E(ce[0], ce[1]) <= 0; }))
                return Ft(this, "First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower", F.InvalidArgument); var U = !h || h.includeLowers !== !1, Z = h && h.includeUppers === !0; function J(ce, ke) { for (var be = 0, we = ce.length; be < we; ++be) {
                var Te = ce[be];
                if (x(ke[0], Te[1]) < 0 && x(ke[1], Te[0]) > 0) {
                    Te[0] = z(Te[0], ke[0]), Te[1] = P(Te[1], ke[1]);
                    break;
                }
            } return be === we && ce.push(ke), ce; } var ee = E; function ue(ce, ke) { return ee(ce[0], ke[0]); } var K; try {
                K = l.reduce(J, []), K.sort(ue);
            }
            catch {
                return Ft(this, mn);
            } var q = 0, re = Z ? function (ce) { return E(ce, K[q][1]) > 0; } : function (ce) { return E(ce, K[q][1]) >= 0; }, ne = U ? function (ce) { return R(ce, K[q][0]) > 0; } : function (ce) { return R(ce, K[q][0]) >= 0; }; function fe(ce) { return !re(ce) && !ne(ce); } var de = re, ie = new this.Collection(this, function () { return Cn(K[0][0], K[K.length - 1][1], !U, !Z); }); return ie._ondirectionchange = function (ce) { ce === "next" ? (de = re, ee = E) : (de = ne, ee = R), K.sort(ue); }, ie._addAlgorithm(function (ce, ke, be) { for (var we = ce.key; de(we);)
                if (++q, q === K.length)
                    return ke(be), !1; return fe(we) ? !0 : (v._cmp(we, K[q][1]) === 0 || v._cmp(we, K[q][0]) === 0 || ke(function () { ee === E ? ce.continue(K[q][0]) : ce.continue(K[q][1]); }), !1); }), ie; }, u.prototype.startsWithAnyOf = function () { var l = Ge.apply(Le, arguments); return l.every(function (h) { return typeof h == "string"; }) ? l.length === 0 ? dr(this) : this.inAnyRange(l.map(function (h) { return [h, h + Vn]; })) : Ft(this, "startsWithAnyOf() only works with strings"); }, u; })();
            function Zf(u) { return Rr(hc.prototype, function (h, v, x) { if (this.db = u, this._ctx = { table: h, index: v === ":id" ? null : v, or: x }, this._cmp = this._ascending = Ve, this._descending = function (E, R) { return Ve(R, E); }, this._max = function (E, R) { return Ve(E, R) > 0 ? E : R; }, this._min = function (E, R) { return Ve(E, R) < 0 ? E : R; }, this._IDBKeyRange = u._deps.IDBKeyRange, !this._IDBKeyRange)
                throw new F.MissingAPI; }); }
            function Qt(u) { return it(function (l) { return Tr(l), u(l.target.error), !1; }); }
            function Tr(u) { u.stopPropagation && u.stopPropagation(), u.preventDefault && u.preventDefault(); }
            var bi = "storagemutated", qs = "x-storagemutated-1", On = Or(null, bi), Kf = (function () { function u() { } return u.prototype._lock = function () { return D(!Pe.global), ++this._reculock, this._reculock === 1 && !Pe.global && (Pe.lockOwnerFor = this), this; }, u.prototype._unlock = function () { if (D(!Pe.global), --this._reculock === 0)
                for (Pe.global || (Pe.lockOwnerFor = null); this._blockedFuncs.length > 0 && !this._locked();) {
                    var l = this._blockedFuncs.shift();
                    try {
                        Hn(l[1], l[0]);
                    }
                    catch { }
                } return this; }, u.prototype._locked = function () { return this._reculock && Pe.lockOwnerFor !== this; }, u.prototype.create = function (l) { var h = this; if (!this.mode)
                return this; var v = this.db.idbdb, x = this.db._state.dbOpenError; if (D(!this.idbtrans), !l && !v)
                switch (x && x.name) {
                    case "DatabaseClosedError": throw new F.DatabaseClosed(x);
                    case "MissingAPIError": throw new F.MissingAPI(x.message, x);
                    default: throw new F.OpenFailed(x);
                } if (!this.active)
                throw new F.TransactionInactive; return D(this._completion._state === null), l = this.idbtrans = l || (this.db.core ? this.db.core.transaction(this.storeNames, this.mode, { durability: this.chromeTransactionDurability }) : v.transaction(this.storeNames, this.mode, { durability: this.chromeTransactionDurability })), l.onerror = it(function (E) { Tr(E), h._reject(l.error); }), l.onabort = it(function (E) { Tr(E), h.active && h._reject(new F.Abort(l.error)), h.active = !1, h.on("abort").fire(E); }), l.oncomplete = it(function () { h.active = !1, h._resolve(), "mutatedParts" in l && On.storagemutated.fire(l.mutatedParts); }), this; }, u.prototype._promise = function (l, h, v) { var x = this; if (l === "readwrite" && this.mode !== "readwrite")
                return ft(new F.ReadOnly("Transaction is readonly")); if (!this.active)
                return ft(new F.TransactionInactive); if (this._locked())
                return new Se(function (R, z) { x._blockedFuncs.push([function () { x._promise(l, h, v).then(R, z); }, Pe]); }); if (v)
                return In(function () { var R = new Se(function (z, P) { x._lock(); var U = h(z, P, x); U && U.then && U.then(z, P); }); return R.finally(function () { return x._unlock(); }), R._lib = !0, R; }); var E = new Se(function (R, z) { var P = h(R, z, x); P && P.then && P.then(R, z); }); return E._lib = !0, E; }, u.prototype._root = function () { return this.parent ? this.parent._root() : this; }, u.prototype.waitFor = function (l) { var h = this._root(), v = Se.resolve(l); if (h._waitingFor)
                h._waitingFor = h._waitingFor.then(function () { return v; });
            else {
                h._waitingFor = v, h._waitingQueue = [];
                var x = h.idbtrans.objectStore(h.storeNames[0]);
                (function R() { for (++h._spinCount; h._waitingQueue.length;)
                    h._waitingQueue.shift()(); h._waitingFor && (x.get(-1 / 0).onsuccess = R); })();
            } var E = h._waitingFor; return new Se(function (R, z) { v.then(function (P) { return h._waitingQueue.push(it(R.bind(null, P))); }, function (P) { return h._waitingQueue.push(it(z.bind(null, P))); }).finally(function () { h._waitingFor === E && (h._waitingFor = null); }); }); }, u.prototype.abort = function () { this.active && (this.active = !1, this.idbtrans && this.idbtrans.abort(), this._reject(new F.Abort)); }, u.prototype.table = function (l) { var h = this._memoizedTables || (this._memoizedTables = {}); if (g(h, l))
                return h[l]; var v = this.schema[l]; if (!v)
                throw new F.NotFound("Table " + l + " not part of transaction"); var x = new this.db.Table(l, v, this); return x.core = this.db.core.table(l), h[l] = x, x; }, u; })();
            function Wf(u) { return Rr(Kf.prototype, function (h, v, x, E, R) { var z = this; h !== "readonly" && v.forEach(function (P) { var U, Z = (U = x[P]) === null || U === void 0 ? void 0 : U.yProps; Z && (v = v.concat(Z.map(function (J) { return J.updatesTable; }))); }), this.db = u, this.mode = h, this.storeNames = v, this.schema = x, this.chromeTransactionDurability = E, this.idbtrans = null, this.on = Or(this, "complete", "error", "abort"), this.parent = R || null, this.active = !0, this._reculock = 0, this._blockedFuncs = [], this._resolve = null, this._reject = null, this._waitingFor = null, this._waitingQueue = null, this._spinCount = 0, this._completion = new Se(function (P, U) { z._resolve = P, z._reject = U; }), this._completion.then(function () { z.active = !1, z.on.complete.fire(); }, function (P) { var U = z.active; return z.active = !1, z.on.error.fire(P), z.parent ? z.parent._reject(P) : U && z.idbtrans && z.idbtrans.abort(), ft(P); }); }); }
            function Js(u, l, h, v, x, E, R, z) { return { name: u, keyPath: l, unique: h, multi: v, auto: x, compound: E, src: (h && !R ? "&" : "") + (v ? "*" : "") + (x ? "++" : "") + pc(l), type: z }; }
            function pc(u) { return typeof u == "string" ? u : u ? "[" + [].join.call(u, "+") + "]" : ""; }
            function Xs(u, l, h) { return { name: u, primKey: l, indexes: h, mappedClass: null, idxByName: W(h, function (v) { return [v.name, v]; }) }; }
            function Hf(u) { return u.length === 1 ? u[0] : u; }
            var zr = function (u) { try {
                return u.only([[]]), zr = function () { return [[]]; }, [[]];
            }
            catch {
                return zr = function () { return Vn; }, Vn;
            } };
            function Qs(u) { return u == null ? function () { } : typeof u == "string" ? Vf(u) : function (l) { return j(l, u); }; }
            function Vf(u) { var l = u.split("."); return l.length === 1 ? function (h) { return h[u]; } : function (h) { return j(h, u); }; }
            function mc(u) { return [].slice.call(u); }
            var Yf = 0;
            function Pr(u) { return u == null ? ":id" : typeof u == "string" ? u : "[".concat(u.join("+"), "]"); }
            function Gf(u, l, h) { function v(ee, ue) { var K = mc(ee.objectStoreNames), q = K.length > 0 ? ue.objectStore(K[0]) : {}; return { schema: { name: ee.name, tables: K.map(function (re) { return ue.objectStore(re); }).map(function (re) { var ne = re.keyPath, fe = re.autoIncrement, de = c(ne), ie = ne == null, ce = {}, ke = { name: re.name, primaryKey: { name: null, isPrimaryKey: !0, outbound: ie, compound: de, keyPath: ne, autoIncrement: fe, unique: !0, extractKey: Qs(ne) }, indexes: mc(re.indexNames).map(function (be) { return re.index(be); }).map(function (be) { var we = be.name, Te = be.unique, He = be.multiEntry, $e = be.keyPath, ze = c($e), Be = { name: we, compound: ze, keyPath: $e, unique: Te, multiEntry: He, extractKey: Qs($e) }; return ce[Pr($e)] = Be, Be; }), getIndexByKeyPath: function (be) { return ce[Pr(be)]; } }; return ce[":id"] = ke.primaryKey, ne != null && (ce[Pr(ne)] = ke.primaryKey), ke; }) }, hasGetAll: K.length > 0 && "getAll" in q && !(typeof navigator < "u" && /Safari/.test(navigator.userAgent) && !/(Chrome\/|Edge\/)/.test(navigator.userAgent) && [].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1] < 604), hasIdb3Features: "getAllRecords" in q }; } function x(ee) { if (ee.type === 3)
                return null; if (ee.type === 4)
                throw new Error("Cannot convert never type to IDBKeyRange"); var ue = ee.lower, K = ee.upper, q = ee.lowerOpen, re = ee.upperOpen, ne = ue === void 0 ? K === void 0 ? null : l.upperBound(K, !!re) : K === void 0 ? l.lowerBound(ue, !!q) : l.bound(ue, K, !!q, !!re); return ne; } function E(ee) { var ue = ee.name; function K(ne) { var fe = ne.trans, de = ne.type, ie = ne.keys, ce = ne.values, ke = ne.range; return new Promise(function (be, we) { be = it(be); var Te = fe.objectStore(ue), He = Te.keyPath == null, $e = de === "put" || de === "add"; if (!$e && de !== "delete" && de !== "deleteRange")
                throw new Error("Invalid operation type: " + de); var ze = (ie || ce || { length: 1 }).length; if (ie && ce && ie.length !== ce.length)
                throw new Error("Given keys array must have same length as given values array."); if (ze === 0)
                return be({ numFailures: 0, failures: {}, results: [], lastResult: void 0 }); var Be, je = [], et = [], Ne = 0, gt = function (kt) { ++Ne, Tr(kt); }; if (de === "deleteRange") {
                if (ke.type === 4)
                    return be({ numFailures: Ne, failures: et, results: [], lastResult: void 0 });
                ke.type === 3 ? je.push(Be = Te.clear()) : je.push(Be = Te.delete(x(ke)));
            }
            else {
                var Kt = $e ? He ? [ce, ie] : [ce, null] : [ie, null], Rt = Kt[0], Jn = Kt[1];
                if ($e)
                    for (var Et = 0; Et < ze; ++Et)
                        je.push(Be = Jn && Jn[Et] !== void 0 ? Te[de](Rt[Et], Jn[Et]) : Te[de](Rt[Et])), Be.onerror = gt;
                else
                    for (var Et = 0; Et < ze; ++Et)
                        je.push(Be = Te[de](Rt[Et])), Be.onerror = gt;
            } var Wt = function (kt) { var Xn = kt.target.result; je.forEach(function (en, zi) { return en.error != null && (et[zi] = en.error); }), be({ numFailures: Ne, failures: et, results: de === "delete" ? ie : je.map(function (en) { return en.result; }), lastResult: Xn }); }; Be.onerror = function (kt) { gt(kt), Wt(kt); }, Be.onsuccess = Wt; }); } function q(ne) { var fe = ne.trans, de = ne.values, ie = ne.query, ce = ne.reverse, ke = ne.unique; return new Promise(function (be, we) { be = it(be); var Te = ie.index, He = ie.range, $e = fe.objectStore(ue), ze = Te.isPrimaryKey ? $e : $e.index(Te.name), Be = ce ? ke ? "prevunique" : "prev" : ke ? "nextunique" : "next", je = de || !("openKeyCursor" in ze) ? ze.openCursor(x(He), Be) : ze.openKeyCursor(x(He), Be); je.onerror = Qt(we), je.onsuccess = it(function (et) { var Ne = je.result; if (!Ne) {
                be(null);
                return;
            } Ne.___id = ++Yf, Ne.done = !1; var gt = Ne.continue.bind(Ne), Kt = Ne.continuePrimaryKey; Kt && (Kt = Kt.bind(Ne)); var Rt = Ne.advance.bind(Ne), Jn = function () { throw new Error("Cursor not started"); }, Et = function () { throw new Error("Cursor not stopped"); }; Ne.trans = fe, Ne.stop = Ne.continue = Ne.continuePrimaryKey = Ne.advance = Jn, Ne.fail = it(we), Ne.next = function () { var Wt = this, kt = 1; return this.start(function () { return kt-- ? Wt.continue() : Wt.stop(); }).then(function () { return Wt; }); }, Ne.start = function (Wt) { var kt = new Promise(function (en, zi) { en = it(en), je.onerror = Qt(zi), Ne.fail = zi, Ne.stop = function (Mh) { Ne.stop = Ne.continue = Ne.continuePrimaryKey = Ne.advance = Et, en(Mh); }; }), Xn = function () { if (je.result)
                try {
                    Wt();
                }
                catch (en) {
                    Ne.fail(en);
                }
            else
                Ne.done = !0, Ne.start = function () { throw new Error("Cursor behind last entry"); }, Ne.stop(); }; return je.onsuccess = it(function (en) { je.onsuccess = Xn, Xn(); }), Ne.continue = gt, Ne.continuePrimaryKey = Kt, Ne.advance = Rt, Xn(), kt; }, be(Ne); }, we); }); } function re(ne, fe) { return function (de) { return new Promise(function (ie, ce) { var ke; ie = it(ie); var be = de.trans, we = de.values, Te = de.limit, He = de.query, $e = (ke = de.direction) !== null && ke !== void 0 ? ke : "next", ze = Te === 1 / 0 ? void 0 : Te, Be = He.index, je = He.range, et = be.objectStore(ue), Ne = Be.isPrimaryKey ? et : et.index(Be.name), gt = x(je); if (Te === 0)
                return ie({ result: [] }); if (fe) {
                var Kt = { query: gt, count: ze, direction: $e }, Rt = we ? Ne.getAll(Kt) : Ne.getAllKeys(Kt);
                Rt.onsuccess = function (kt) { return ie({ result: kt.target.result }); }, Rt.onerror = Qt(ce);
            }
            else if (ne && $e === "next") {
                var Rt = we ? Ne.getAll(gt, ze) : Ne.getAllKeys(gt, ze);
                Rt.onsuccess = function (Xn) { return ie({ result: Xn.target.result }); }, Rt.onerror = Qt(ce);
            }
            else {
                var Jn = 0, Et = we || !("openKeyCursor" in Ne) ? Ne.openCursor(gt, $e) : Ne.openKeyCursor(gt, $e), Wt = [];
                Et.onsuccess = function () { var kt = Et.result; if (!kt)
                    return ie({ result: Wt }); if (Wt.push(we ? kt.value : kt.primaryKey), ++Jn === Te)
                    return ie({ result: Wt }); kt.continue(); }, Et.onerror = Qt(ce);
            } }); }; } return { name: ue, schema: ee, mutate: K, getMany: function (ne) { var fe = ne.trans, de = ne.keys; return new Promise(function (ie, ce) { ie = it(ie); for (var ke = fe.objectStore(ue), be = de.length, we = new Array(be), Te = 0, He = 0, $e, ze = function (Ne) { var gt = Ne.target; (we[gt._pos] = gt.result) != null, ++He === Te && ie(we); }, Be = Qt(ce), je = 0; je < be; ++je) {
                    var et = de[je];
                    et != null && ($e = ke.get(de[je]), $e._pos = je, $e.onsuccess = ze, $e.onerror = Be, ++Te);
                } Te === 0 && ie(we); }); }, get: function (ne) { var fe = ne.trans, de = ne.key; return new Promise(function (ie, ce) { ie = it(ie); var ke = fe.objectStore(ue), be = ke.get(de); be.onsuccess = function (we) { return ie(we.target.result); }, be.onerror = Qt(ce); }); }, query: re(P, U), openCursor: q, count: function (ne) { var fe = ne.query, de = ne.trans, ie = fe.index, ce = fe.range; return new Promise(function (ke, be) { var we = de.objectStore(ue), Te = ie.isPrimaryKey ? we : we.index(ie.name), He = x(ce), $e = He ? Te.count(He) : Te.count(); $e.onsuccess = it(function (ze) { return ke(ze.target.result); }), $e.onerror = Qt(be); }); } }; } var R = v(u, h), z = R.schema, P = R.hasGetAll, U = R.hasIdb3Features, Z = z.tables.map(function (ee) { return E(ee); }), J = {}; return Z.forEach(function (ee) { return J[ee.name] = ee; }), { stack: "dbcore", transaction: u.transaction.bind(u), table: function (ee) { var ue = J[ee]; if (!ue)
                    throw new Error("Table '".concat(ee, "' not found")); return J[ee]; }, MIN_KEY: -1 / 0, MAX_KEY: zr(l), schema: z }; }
            function qf(u, l) { return l.reduce(function (h, v) { var x = v.create; return i(i({}, h), x(h)); }, u); }
            function Jf(u, l, h, v) { var x = h.IDBKeyRange; h.indexedDB; var E = qf(Gf(l, x, v), u.dbcore); return { dbcore: E }; }
            function wi(u, l) { var h = l.db, v = Jf(u._middlewares, h, u._deps, l); u.core = v.dbcore, u.tables.forEach(function (x) { var E = x.name; u.core.schema.tables.some(function (R) { return R.name === E; }) && (x.core = u.core.table(E), u[E] instanceof u.Table && (u[E].core = x.core)); }); }
            function ki(u, l, h, v) { h.forEach(function (x) { var E = v[x]; l.forEach(function (R) { var z = k(R, x); (!z || "value" in z && z.value === void 0) && (R === u.Transaction.prototype || R instanceof u.Transaction ? y(R, x, { get: function () { return this.table(x); }, set: function (P) { b(this, x, { value: P, writable: !0, configurable: !0, enumerable: !0 }); } }) : R[x] = new u.Table(x, E)); }); }); }
            function eo(u, l) { l.forEach(function (h) { for (var v in h)
                h[v] instanceof u.Table && delete h[v]; }); }
            function Xf(u, l) { return u._cfg.version - l._cfg.version; }
            function Qf(u, l, h, v) { var x = u._dbSchema; h.objectStoreNames.contains("$meta") && !x.$meta && (x.$meta = Xs("$meta", vc("")[0], []), u._storeNames.push("$meta")); var E = u._createTransaction("readwrite", u._storeNames, x); E.create(h), E._completion.catch(v); var R = E._reject.bind(E), z = Pe.transless || Pe; In(function () { if (Pe.trans = E, Pe.transless = z, l === 0)
                a(x).forEach(function (P) { no(h, P, x[P].primKey, x[P].indexes); }), wi(u, h), Se.follow(function () { return u.on.populate.fire(E); }).catch(R);
            else
                return wi(u, h), th(u, E, l).then(function (P) { return nh(u, P, E, h); }).catch(R); }); }
            function eh(u, l) { gc(u._dbSchema, l), l.db.version % 10 === 0 && !l.objectStoreNames.contains("$meta") && l.db.createObjectStore("$meta").add(Math.ceil(l.db.version / 10 - 1), "version"); var h = Si(u, u.idbdb, l); Ii(u, u._dbSchema, l); for (var v = to(h, u._dbSchema), x = function (U) { if (U.change.length || U.recreate)
                return console.warn("Unable to patch indexes of table ".concat(U.name, " because it has changes on the type of index or primary key.")), { value: void 0 }; var Z = l.objectStore(U.name); U.add.forEach(function (J) { It && console.debug("Dexie upgrade patch: Creating missing index ".concat(U.name, ".").concat(J.src)), xi(Z, J); }); }, E = 0, R = v.change; E < R.length; E++) {
                var z = R[E], P = x(z);
                if (typeof P == "object")
                    return P.value;
            } }
            function th(u, l, h) { return l.storeNames.includes("$meta") ? l.table("$meta").get("version").then(function (v) { return v ?? h; }) : Se.resolve(h); }
            function nh(u, l, h, v) { var x = [], E = u._versions, R = u._dbSchema = Si(u, u.idbdb, v), z = E.filter(function (U) { return U._cfg.version >= l; }); if (z.length === 0)
                return Se.resolve(); z.forEach(function (U) { x.push(function () { var Z = R, J = U._cfg.dbschema; Ii(u, Z, v), Ii(u, J, v), R = u._dbSchema = J; var ee = to(Z, J); ee.add.forEach(function (fe) { no(v, fe[0], fe[1].primKey, fe[1].indexes); }), ee.change.forEach(function (fe) { if (fe.recreate)
                throw new F.Upgrade("Not yet support for changing primary key"); var de = v.objectStore(fe.name); fe.add.forEach(function (ie) { return xi(de, ie); }), fe.change.forEach(function (ie) { de.deleteIndex(ie.name), xi(de, ie); }), fe.del.forEach(function (ie) { return de.deleteIndex(ie); }); }); var ue = U._cfg.contentUpgrade; if (ue && U._cfg.version > l) {
                wi(u, v), h._memoizedTables = {};
                var K = N(J);
                ee.del.forEach(function (fe) { K[fe] = Z[fe]; }), eo(u, [u.Transaction.prototype]), ki(u, [u.Transaction.prototype], a(K), K), h.schema = K;
                var q = Ze(ue);
                q && ur();
                var re, ne = Se.follow(function () { if (re = ue(h), re && q) {
                    var fe = An.bind(null, null);
                    re.then(fe, fe);
                } });
                return re && typeof re.then == "function" ? Se.resolve(re) : ne.then(function () { return re; });
            } }), x.push(function (Z) { var J = U._cfg.dbschema; rh(J, Z), eo(u, [u.Transaction.prototype]), ki(u, [u.Transaction.prototype], u._storeNames, u._dbSchema), h.schema = u._dbSchema; }), x.push(function (Z) { u.idbdb.objectStoreNames.contains("$meta") && (Math.ceil(u.idbdb.version / 10) === U._cfg.version ? (u.idbdb.deleteObjectStore("$meta"), delete u._dbSchema.$meta, u._storeNames = u._storeNames.filter(function (J) { return J !== "$meta"; })) : Z.objectStore("$meta").put(U._cfg.version, "version")); }); }); function P() { return x.length ? Se.resolve(x.shift()(h.idbtrans)).then(P) : Se.resolve(); } return P().then(function () { gc(R, v); }); }
            function to(u, l) { var h = { del: [], add: [], change: [] }, v; for (v in u)
                l[v] || h.del.push(v); for (v in l) {
                var x = u[v], E = l[v];
                if (!x)
                    h.add.push([v, E]);
                else {
                    var R = { name: v, def: E, recreate: !1, del: [], add: [], change: [] };
                    if ("" + (x.primKey.keyPath || "") != "" + (E.primKey.keyPath || "") || x.primKey.auto !== E.primKey.auto)
                        R.recreate = !0, h.change.push(R);
                    else {
                        var z = x.idxByName, P = E.idxByName, U = void 0;
                        for (U in z)
                            P[U] || R.del.push(U);
                        for (U in P) {
                            var Z = z[U], J = P[U];
                            Z ? Z.src !== J.src && R.change.push(J) : R.add.push(J);
                        }
                        (R.del.length > 0 || R.add.length > 0 || R.change.length > 0) && h.change.push(R);
                    }
                }
            } return h; }
            function no(u, l, h, v) { var x = u.db.createObjectStore(l, h.keyPath ? { keyPath: h.keyPath, autoIncrement: h.auto } : { autoIncrement: h.auto }); return v.forEach(function (E) { return xi(x, E); }), x; }
            function gc(u, l) { a(u).forEach(function (h) { l.db.objectStoreNames.contains(h) || (It && console.debug("Dexie: Creating missing table", h), no(l, h, u[h].primKey, u[h].indexes)); }); }
            function rh(u, l) { [].slice.call(l.db.objectStoreNames).forEach(function (h) { return u[h] == null && l.db.deleteObjectStore(h); }); }
            function xi(u, l) { u.createIndex(l.name, l.keyPath, { unique: l.unique, multiEntry: l.multi }); }
            function Si(u, l, h) { var v = {}, x = C(l.objectStoreNames, 0); return x.forEach(function (E) { for (var R = h.objectStore(E), z = R.keyPath, P = Js(pc(z), z || "", !0, !1, !!R.autoIncrement, z && typeof z != "string", !0), U = [], Z = 0; Z < R.indexNames.length; ++Z) {
                var J = R.index(R.indexNames[Z]);
                z = J.keyPath;
                var ee = Js(J.name, z, !!J.unique, !!J.multiEntry, !1, z && typeof z != "string", !1);
                U.push(ee);
            } v[E] = Xs(E, P, U); }), v; }
            function ih(u, l, h) { u.verno = l.version / 10; var v = u._dbSchema = Si(u, l, h); u._storeNames = C(l.objectStoreNames, 0), ki(u, [u._allTables], a(v), v); }
            function sh(u, l) { var h = Si(u, u.idbdb, l), v = to(h, u._dbSchema); return !(v.add.length || v.change.some(function (x) { return x.add.length || x.change.length; })); }
            function Ii(u, l, h) { for (var v = h.db.objectStoreNames, x = 0; x < v.length; ++x) {
                var E = v[x], R = h.objectStore(E);
                u._hasGetAll = "getAll" in R;
                for (var z = 0; z < R.indexNames.length; ++z) {
                    var P = R.indexNames[z], U = R.index(P).keyPath, Z = typeof U == "string" ? U : "[" + C(U).join("+") + "]";
                    if (l[E]) {
                        var J = l[E].idxByName[Z];
                        J && (J.name = P, delete l[E].idxByName[Z], l[E].idxByName[P] = J);
                    }
                }
            } typeof navigator < "u" && /Safari/.test(navigator.userAgent) && !/(Chrome\/|Edge\/)/.test(navigator.userAgent) && o.WorkerGlobalScope && o instanceof o.WorkerGlobalScope && [].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1] < 604 && (u._hasGetAll = !1); }
            function vc(u) { return u.split(",").map(function (l, h) { var v, x = l.split(":"), E = (v = x[1]) === null || v === void 0 ? void 0 : v.trim(); l = x[0].trim(); var R = l.replace(/([&*]|\+\+)/g, ""), z = /^\[/.test(R) ? R.match(/^\[(.*)\]$/)[1].split("+") : R; return Js(R, z || null, /\&/.test(l), /\*/.test(l), /\+\+/.test(l), c(z), h === 0, E); }); }
            var oh = (function () { function u() { } return u.prototype._createTableSchema = function (l, h, v) { return Xs(l, h, v); }, u.prototype._parseIndexSyntax = function (l) { return vc(l); }, u.prototype._parseStoresSpec = function (l, h) { var v = this; a(l).forEach(function (x) { if (l[x] !== null) {
                var E = v._parseIndexSyntax(l[x]), R = E.shift();
                if (!R)
                    throw new F.Schema("Invalid schema for table " + x + ": " + l[x]);
                if (R.unique = !0, R.multi)
                    throw new F.Schema("Primary key cannot be multiEntry*");
                E.forEach(function (P) { if (P.auto)
                    throw new F.Schema("Only primary key can be marked as autoIncrement (++)"); if (!P.keyPath)
                    throw new F.Schema("Index must have a name and cannot be an empty string"); });
                var z = v._createTableSchema(x, R, E);
                h[x] = z;
            } }); }, u.prototype.stores = function (l) { var h = this.db; this._cfg.storesSource = this._cfg.storesSource ? d(this._cfg.storesSource, l) : l; var v = h._versions, x = {}, E = {}; return v.forEach(function (R) { d(x, R._cfg.storesSource), E = R._cfg.dbschema = {}, R._parseStoresSpec(x, E); }), h._dbSchema = E, eo(h, [h._allTables, h, h.Transaction.prototype]), ki(h, [h._allTables, h, h.Transaction.prototype, this._cfg.tables], a(E), E), h._storeNames = a(E), this; }, u.prototype.upgrade = function (l) { return this._cfg.contentUpgrade = Dt(this._cfg.contentUpgrade || le, l), this; }, u; })();
            function ah(u) { return Rr(oh.prototype, function (h) { this.db = u, this._cfg = { version: h, storesSource: null, dbschema: {}, tables: {}, contentUpgrade: null }; }); }
            var Dr = ch();
            function ch() { if (typeof FinalizationRegistry < "u" && typeof WeakRef < "u") {
                var u = new Set, l = new FinalizationRegistry(function (R) { u.delete(R); }), h = function () { return Array.from(u).map(function (R) { return R.deref(); }).filter(function (R) { return R !== void 0; }); }, v = function (R) { var z = new WeakRef(R._novip); if (u.add(z), l.register(R._novip, z, z), u.size > R._options.maxConnections) {
                    var P = u.values().next().value;
                    u.delete(P), l.unregister(P);
                } }, x = function (R) { if (R)
                    for (var z = u.values(), P = z.next(); !P.done;) {
                        var U = P.value;
                        if (U.deref() === R._novip) {
                            u.delete(U), l.unregister(U);
                            return;
                        }
                        P = z.next();
                    } };
                return { toArray: h, add: v, remove: x };
            }
            else {
                var E = [], h = function () { return E; }, v = function (U) { E.push(U._novip); }, x = function (U) { if (U) {
                    var Z = E.indexOf(U._novip);
                    Z !== -1 && E.splice(Z, 1);
                } };
                return { toArray: h, add: v, remove: x };
            } }
            function ro(u, l) { var h = u._dbNamesDB; return h || (h = u._dbNamesDB = new gn(pi, { addons: [], indexedDB: u, IDBKeyRange: l }), h.version(1).stores({ dbnames: "name" })), h.table("dbnames"); }
            function io(u) { return u && typeof u.databases == "function"; }
            function uh(u) { var l = u.indexedDB, h = u.IDBKeyRange; return io(l) ? Promise.resolve(l.databases()).then(function (v) { return v.map(function (x) { return x.name; }).filter(function (x) { return x !== pi; }); }) : ro(l, h).toCollection().primaryKeys(); }
            function lh(u, l) { var h = u.indexedDB, v = u.IDBKeyRange; !io(h) && l !== pi && ro(h, v).put({ name: l }).catch(le); }
            function dh(u, l) { var h = u.indexedDB, v = u.IDBKeyRange; !io(h) && l !== pi && ro(h, v).delete(l).catch(le); }
            function so(u) { return In(function () { return Pe.letThrough = !0, u(); }); }
            function fh() { var u = !navigator.userAgentData && /Safari\//.test(navigator.userAgent) && !/Chrom(e|ium)\//.test(navigator.userAgent); if (!u || !indexedDB.databases)
                return Promise.resolve(); var l; return new Promise(function (h) { var v = function () { return indexedDB.databases().finally(h); }; l = setInterval(v, 100), v(); }).finally(function () { return clearInterval(l); }); }
            var oo;
            function ao(u) { return !("from" in u); }
            var At = function (u, l) { if (this)
                d(this, arguments.length ? { d: 1, from: u, to: arguments.length > 1 ? l : u } : { d: 0 });
            else {
                var h = new At;
                return u && "d" in u && d(h, u), h;
            } };
            m(At.prototype, (oo = { add: function (u) { return Nr(this, u), this; }, addKey: function (u) { return $r(this, u, u), this; }, addKeys: function (u) { var l = this; return u.forEach(function (h) { return $r(l, h, h); }), this; }, hasKey: function (u) { var l = Ai(this).next(u).value; return l && Ve(l.from, u) <= 0 && Ve(l.to, u) >= 0; } }, oo[Re] = function () { return Ai(this); }, oo));
            function $r(u, l, h) { var v = Ve(l, h); if (!isNaN(v)) {
                if (v > 0)
                    throw RangeError();
                if (ao(u))
                    return d(u, { from: l, to: h, d: 1 });
                var x = u.l, E = u.r;
                if (Ve(h, u.from) < 0)
                    return x ? $r(x, l, h) : u.l = { from: l, to: h, d: 1, l: null, r: null }, _c(u);
                if (Ve(l, u.to) > 0)
                    return E ? $r(E, l, h) : u.r = { from: l, to: h, d: 1, l: null, r: null }, _c(u);
                Ve(l, u.from) < 0 && (u.from = l, u.l = null, u.d = E ? E.d + 1 : 1), Ve(h, u.to) > 0 && (u.to = h, u.r = null, u.d = u.l ? u.l.d + 1 : 1);
                var R = !u.r;
                x && !u.l && Nr(u, x), E && R && Nr(u, E);
            } }
            function Nr(u, l) { function h(v, x) { var E = x.from, R = x.to, z = x.l, P = x.r; $r(v, E, R), z && h(v, z), P && h(v, P); } ao(l) || h(u, l); }
            function yc(u, l) { var h = Ai(l), v = h.next(); if (v.done)
                return !1; for (var x = v.value, E = Ai(u), R = E.next(x.from), z = R.value; !v.done && !R.done;) {
                if (Ve(z.from, x.to) <= 0 && Ve(z.to, x.from) >= 0)
                    return !0;
                Ve(x.from, z.from) < 0 ? x = (v = h.next(z.from)).value : z = (R = E.next(x.from)).value;
            } return !1; }
            function Ai(u) { var l = ao(u) ? null : { s: 0, n: u }; return { next: function (h) { for (var v = arguments.length > 0; l;)
                    switch (l.s) {
                        case 0: if (l.s = 1, v)
                            for (; l.n.l && Ve(h, l.n.from) < 0;)
                                l = { up: l, n: l.n.l, s: 1 };
                        else
                            for (; l.n.l;)
                                l = { up: l, n: l.n.l, s: 1 };
                        case 1: if (l.s = 2, !v || Ve(h, l.n.to) <= 0)
                            return { value: l.n, done: !1 };
                        case 2: if (l.n.r) {
                            l.s = 3, l = { up: l, n: l.n.r, s: 0 };
                            continue;
                        }
                        case 3: l = l.up;
                    } return { done: !0 }; } }; }
            function _c(u) { var l, h, v = (((l = u.r) === null || l === void 0 ? void 0 : l.d) || 0) - (((h = u.l) === null || h === void 0 ? void 0 : h.d) || 0), x = v > 1 ? "r" : v < -1 ? "l" : ""; if (x) {
                var E = x === "r" ? "l" : "r", R = i({}, u), z = u[x];
                u.from = z.from, u.to = z.to, u[x] = z[x], R[x] = z[E], u[E] = R, R.d = bc(R);
            } u.d = bc(u); }
            function bc(u) { var l = u.r, h = u.l; return (l ? h ? Math.max(l.d, h.d) : l.d : h ? h.d : 0) + 1; }
            function Ei(u, l) { return a(l).forEach(function (h) { u[h] ? Nr(u[h], l[h]) : u[h] = se(l[h]); }), u; }
            function co(u, l) { return u.all || l.all || Object.keys(u).some(function (h) { return l[h] && yc(l[h], u[h]); }); }
            var Gn = {}, uo = {}, lo = !1;
            function Ci(u, l) { Ei(uo, u), lo || (lo = !0, setTimeout(function () { lo = !1; var h = uo; uo = {}, fo(h, !1); }, 0)); }
            function fo(u, l) { l === void 0 && (l = !1); var h = new Set; if (u.all)
                for (var v = 0, x = Object.values(Gn); v < x.length; v++) {
                    var E = x[v];
                    wc(E, u, h, l);
                }
            else
                for (var R in u) {
                    var z = /^idb\:\/\/(.*)\/(.*)\//.exec(R);
                    if (z) {
                        var P = z[1], U = z[2], E = Gn["idb://".concat(P, "/").concat(U)];
                        E && wc(E, u, h, l);
                    }
                } h.forEach(function (Z) { return Z(); }); }
            function wc(u, l, h, v) { for (var x = [], E = 0, R = Object.entries(u.queries.query); E < R.length; E++) {
                for (var z = R[E], P = z[0], U = z[1], Z = [], J = 0, ee = U; J < ee.length; J++) {
                    var ue = ee[J];
                    co(l, ue.obsSet) ? ue.subscribers.forEach(function (ne) { return h.add(ne); }) : v && Z.push(ue);
                }
                v && x.push([P, Z]);
            } if (v)
                for (var K = 0, q = x; K < q.length; K++) {
                    var re = q[K], P = re[0], Z = re[1];
                    u.queries.query[P] = Z;
                } }
            function hh(u) { var l = u._state, h = u._deps.indexedDB; if (l.isBeingOpened || u.idbdb)
                return l.dbReadyPromise.then(function () { return l.dbOpenError ? ft(l.dbOpenError) : u; }); l.isBeingOpened = !0, l.dbOpenError = null, l.openComplete = !1; var v = l.openCanceller, x = Math.round(u.verno * 10), E = !1; function R() { if (l.openCanceller !== v)
                throw new F.DatabaseClosed("db.open() was cancelled"); } var z = l.dbReadyResolve, P = null, U = !1, Z = function () { return new Se(function (ee, ue) { if (R(), !h)
                throw new F.MissingAPI; var K = u.name, q = l.autoSchema || !x ? h.open(K) : h.open(K, x); if (!q)
                throw new F.MissingAPI; q.onerror = Qt(ue), q.onblocked = it(u._fireOnBlocked), q.onupgradeneeded = it(function (re) { if (P = q.transaction, l.autoSchema && !u._options.allowEmptyDB) {
                q.onerror = Tr, P.abort(), q.result.close();
                var ne = h.deleteDatabase(K);
                ne.onsuccess = ne.onerror = it(function () { ue(new F.NoSuchDatabase("Database ".concat(K, " doesnt exist"))); });
            }
            else {
                P.onerror = Qt(ue);
                var fe = re.oldVersion > Math.pow(2, 62) ? 0 : re.oldVersion;
                U = fe < 1, u.idbdb = q.result, E && eh(u, P), Qf(u, fe / 10, P, ue);
            } }, ue), q.onsuccess = it(function () { P = null; var re = u.idbdb = q.result, ne = C(re.objectStoreNames); if (ne.length > 0)
                try {
                    var fe = re.transaction(Hf(ne), "readonly");
                    if (l.autoSchema)
                        ih(u, re, fe);
                    else if (Ii(u, u._dbSchema, fe), !sh(u, fe) && !E)
                        return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."), re.close(), x = re.version + 1, E = !0, ee(Z());
                    wi(u, fe);
                }
                catch { } Dr.add(u), re.onversionchange = it(function (de) { l.vcFired = !0, u.on("versionchange").fire(de); }), re.onclose = it(function () { u.close({ disableAutoOpen: !1 }); }), U && lh(u._deps, K), ee(); }, ue); }).catch(function (ee) { switch (ee?.name) {
                case "UnknownError":
                    if (l.PR1398_maxLoop > 0)
                        return l.PR1398_maxLoop--, console.warn("Dexie: Workaround for Chrome UnknownError on open()"), Z();
                    break;
                case "VersionError":
                    if (x > 0)
                        return x = 0, Z();
                    break;
            } return Se.reject(ee); }); }, J = typeof navigator < "u" && !!h && h === o.indexedDB; return Se.race([v, (J ? fh() : Se.resolve()).then(Z)]).then(function () { return R(), l.onReadyBeingFired = [], Se.resolve(so(function () { return u.on.ready.fire(u.vip); })).then(function ee() { if (l.onReadyBeingFired.length > 0) {
                var ue = l.onReadyBeingFired.reduce(Dt, le);
                return l.onReadyBeingFired = [], Se.resolve(so(function () { return ue(u.vip); })).then(ee);
            } }); }).finally(function () { l.openCanceller === v && (l.onReadyBeingFired = null, l.isBeingOpened = !1); }).catch(function (ee) { l.dbOpenError = ee; try {
                P && P.abort();
            }
            catch { } return v === l.openCanceller && u._close(), ft(ee); }).finally(function () { l.openComplete = !0, z(); }).then(function () { if (U) {
                var ee = {};
                u.tables.forEach(function (ue) { ue.schema.indexes.forEach(function (K) { K.name && (ee["idb://".concat(u.name, "/").concat(ue.name, "/").concat(K.name)] = new At(-1 / 0, [[[]]])); }), ee["idb://".concat(u.name, "/").concat(ue.name, "/")] = ee["idb://".concat(u.name, "/").concat(ue.name, "/:dels")] = new At(-1 / 0, [[[]]]); }), On(bi).fire(ee), fo(ee, !0);
            } return u; }); }
            function ho(u) { var l = function (R) { return u.next(R); }, h = function (R) { return u.throw(R); }, v = E(l), x = E(h); function E(R) { return function (z) { var P = R(z), U = P.value; return P.done ? U : !U || typeof U.then != "function" ? c(U) ? Promise.all(U).then(v, x) : v(U) : U.then(v, x); }; } return E(l)(); }
            function ph(u, l, h) { var v = arguments.length; if (v < 2)
                throw new F.InvalidArgument("Too few arguments"); for (var x = new Array(v - 1); --v;)
                x[v - 1] = arguments[v]; h = x.pop(); var E = O(x); return [u, E, h]; }
            function kc(u, l, h, v, x) { return Se.resolve().then(function () { var E = Pe.transless || Pe, R = u._createTransaction(l, h, u._dbSchema, v); R.explicit = !0; var z = { trans: R, transless: E }; if (v)
                R.idbtrans = v.idbtrans;
            else
                try {
                    R.create(), R.idbtrans._explicit = !0, u._state.PR1398_maxLoop = 3;
                }
                catch (J) {
                    return J.name === B.InvalidState && u.isOpen() && --u._state.PR1398_maxLoop > 0 ? (console.warn("Dexie: Need to reopen db"), u.close({ disableAutoOpen: !1 }), u.open().then(function () { return kc(u, l, h, null, x); })) : ft(J);
                } var P = Ze(x); P && ur(); var U, Z = Se.follow(function () { if (U = x.call(R, R), U)
                if (P) {
                    var J = An.bind(null, null);
                    U.then(J, J);
                }
                else
                    typeof U.next == "function" && typeof U.throw == "function" && (U = ho(U)); }, z); return (U && typeof U.then == "function" ? Se.resolve(U).then(function (J) { return R.active ? J : ft(new F.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn")); }) : Z.then(function () { return U; })).then(function (J) { return v && R._resolve(), R._completion.then(function () { return J; }); }).catch(function (J) { return R._reject(J), ft(J); }); }); }
            function Oi(u, l, h) { for (var v = c(u) ? u.slice() : [u], x = 0; x < h; ++x)
                v.push(l); return v; }
            function mh(u) { return i(i({}, u), { table: function (l) { var h = u.table(l), v = h.schema, x = Object.create(null), E = []; function R(q, re, ne) { var fe = Pr(q), de = x[fe] = x[fe] || [], ie = q == null ? 0 : typeof q == "string" ? 1 : q.length, ce = re > 0, ke = i(i({}, ne), { name: ce ? "".concat(fe, "(virtual-from:").concat(ne.name, ")") : ne.name, lowLevelIndex: ne, isVirtual: ce, keyTail: re, keyLength: ie, extractKey: Qs(q), unique: !ce && ne.unique }); if (de.push(ke), ke.isPrimaryKey || E.push(ke), ie > 1) {
                    var be = ie === 2 ? q[0] : q.slice(0, ie - 1);
                    R(be, re + 1, ne);
                } return de.sort(function (we, Te) { return we.keyTail - Te.keyTail; }), ke; } var z = R(v.primaryKey.keyPath, 0, v.primaryKey); x[":id"] = [z]; for (var P = 0, U = v.indexes; P < U.length; P++) {
                    var Z = U[P];
                    R(Z.keyPath, 0, Z);
                } function J(q) { var re = x[Pr(q)]; return re && re[0]; } function ee(q, re) { return { type: q.type === 1 ? 2 : q.type, lower: Oi(q.lower, q.lowerOpen ? u.MAX_KEY : u.MIN_KEY, re), lowerOpen: !0, upper: Oi(q.upper, q.upperOpen ? u.MIN_KEY : u.MAX_KEY, re), upperOpen: !0 }; } function ue(q) { var re = q.query.index; return re.isVirtual ? i(i({}, q), { query: { index: re.lowLevelIndex, range: ee(q.query.range, re.keyTail) } }) : q; } var K = i(i({}, h), { schema: i(i({}, v), { primaryKey: z, indexes: E, getIndexByKeyPath: J }), count: function (q) { return h.count(ue(q)); }, query: function (q) { return h.query(ue(q)); }, openCursor: function (q) { var re = q.query.index, ne = re.keyTail, fe = re.isVirtual, de = re.keyLength; if (!fe)
                        return h.openCursor(q); function ie(ce) { function ke(we) { we != null ? ce.continue(Oi(we, q.reverse ? u.MAX_KEY : u.MIN_KEY, ne)) : q.unique ? ce.continue(ce.key.slice(0, de).concat(q.reverse ? u.MIN_KEY : u.MAX_KEY, ne)) : ce.continue(); } var be = Object.create(ce, { continue: { value: ke }, continuePrimaryKey: { value: function (we, Te) { ce.continuePrimaryKey(Oi(we, u.MAX_KEY, ne), Te); } }, primaryKey: { get: function () { return ce.primaryKey; } }, key: { get: function () { var we = ce.key; return de === 1 ? we[0] : we.slice(0, de); } }, value: { get: function () { return ce.value; } } }); return be; } return h.openCursor(ue(q)).then(function (ce) { return ce && ie(ce); }); } }); return K; } }); }
            var gh = { stack: "dbcore", name: "VirtualIndexMiddleware", level: 1, create: mh };
            function po(u, l, h, v) { return h = h || {}, v = v || "", a(u).forEach(function (x) { if (!g(l, x))
                h[v + x] = void 0;
            else {
                var E = u[x], R = l[x];
                if (typeof E == "object" && typeof R == "object" && E && R) {
                    var z = Q(E), P = Q(R);
                    z !== P ? h[v + x] = l[x] : z === "Object" ? po(E, R, h, v + x + ".") : E !== R && (h[v + x] = l[x]);
                }
                else
                    E !== R && (h[v + x] = l[x]);
            } }), a(l).forEach(function (x) { g(u, x) || (h[v + x] = l[x]); }), h; }
            function mo(u, l) { return l.type === "delete" ? l.keys : l.keys || l.values.map(u.extractKey); }
            var vh = { stack: "dbcore", name: "HooksMiddleware", level: 2, create: function (u) { return i(i({}, u), { table: function (l) { var h = u.table(l), v = h.schema.primaryKey, x = i(i({}, h), { mutate: function (E) { var R = Pe.trans, z = R.table(l).hook, P = z.deleting, U = z.creating, Z = z.updating; switch (E.type) {
                            case "add":
                                if (U.fire === le)
                                    break;
                                return R._promise("readwrite", function () { return J(E); }, !0);
                            case "put":
                                if (U.fire === le && Z.fire === le)
                                    break;
                                return R._promise("readwrite", function () { return J(E); }, !0);
                            case "delete":
                                if (P.fire === le)
                                    break;
                                return R._promise("readwrite", function () { return J(E); }, !0);
                            case "deleteRange":
                                if (P.fire === le)
                                    break;
                                return R._promise("readwrite", function () { return ee(E); }, !0);
                        } return h.mutate(E); function J(K) { var q = Pe.trans, re = K.keys || mo(v, K); if (!re)
                            throw new Error("Keys missing"); return K = K.type === "add" || K.type === "put" ? i(i({}, K), { keys: re }) : i({}, K), K.type !== "delete" && (K.values = s([], K.values)), K.keys && (K.keys = s([], K.keys)), yh(h, K, re).then(function (ne) { var fe = re.map(function (de, ie) { var ce = ne[ie], ke = { onerror: null, onsuccess: null }; if (K.type === "delete")
                            P.fire.call(ke, de, ce, q);
                        else if (K.type === "add" || ce === void 0) {
                            var be = U.fire.call(ke, de, K.values[ie], q);
                            de == null && be != null && (de = be, K.keys[ie] = de, v.outbound || M(K.values[ie], v.keyPath, de));
                        }
                        else {
                            var we = po(ce, K.values[ie]), Te = Z.fire.call(ke, we, de, ce, q);
                            if (Te) {
                                var He = K.values[ie];
                                Object.keys(Te).forEach(function ($e) { g(He, $e) ? He[$e] = Te[$e] : M(He, $e, Te[$e]); });
                            }
                        } return ke; }); return h.mutate(K).then(function (de) { for (var ie = de.failures, ce = de.results, ke = de.numFailures, be = de.lastResult, we = 0; we < re.length; ++we) {
                            var Te = ce ? ce[we] : re[we], He = fe[we];
                            Te == null ? He.onerror && He.onerror(ie[we]) : He.onsuccess && He.onsuccess(K.type === "put" && ne[we] ? K.values[we] : Te);
                        } return { failures: ie, results: ce, numFailures: ke, lastResult: be }; }).catch(function (de) { return fe.forEach(function (ie) { return ie.onerror && ie.onerror(de); }), Promise.reject(de); }); }); } function ee(K) { return ue(K.trans, K.range, 1e4); } function ue(K, q, re) { return h.query({ trans: K, values: !1, query: { index: v, range: q }, limit: re }).then(function (ne) { var fe = ne.result; return J({ type: "delete", keys: fe, trans: K }).then(function (de) { return de.numFailures > 0 ? Promise.reject(de.failures[0]) : fe.length < re ? { failures: [], numFailures: 0, lastResult: void 0 } : ue(K, i(i({}, q), { lower: fe[fe.length - 1], lowerOpen: !0 }), re); }); }); } } }); return x; } }); } };
            function yh(u, l, h) { return l.type === "add" ? Promise.resolve([]) : u.getMany({ trans: l.trans, keys: h, cache: "immutable" }); }
            function xc(u, l, h) { try {
                if (!l || l.keys.length < u.length)
                    return null;
                for (var v = [], x = 0, E = 0; x < l.keys.length && E < u.length; ++x)
                    Ve(l.keys[x], u[E]) === 0 && (v.push(h ? ge(l.values[x]) : l.values[x]), ++E);
                return v.length === u.length ? v : null;
            }
            catch {
                return null;
            } }
            var _h = { stack: "dbcore", level: -1, create: function (u) { return { table: function (l) { var h = u.table(l); return i(i({}, h), { getMany: function (v) { if (!v.cache)
                            return h.getMany(v); var x = xc(v.keys, v.trans._cache, v.cache === "clone"); return x ? Se.resolve(x) : h.getMany(v).then(function (E) { return v.trans._cache = { keys: v.keys, values: v.cache === "clone" ? ge(E) : E }, E; }); }, mutate: function (v) { return v.type !== "add" && (v.trans._cache = null), h.mutate(v); } }); } }; } };
            function Sc(u, l) { return u.trans.mode === "readonly" && !!u.subscr && !u.trans.explicit && u.trans.db._options.cache !== "disabled" && !l.schema.primaryKey.outbound; }
            function Ic(u, l) { switch (u) {
                case "query": return l.values && !l.unique;
                case "get": return !1;
                case "getMany": return !1;
                case "count": return !1;
                case "openCursor": return !1;
            } }
            var bh = { stack: "dbcore", level: 0, name: "Observability", create: function (u) { var l = u.schema.name, h = new At(u.MIN_KEY, u.MAX_KEY); return i(i({}, u), { transaction: function (v, x, E) { if (Pe.subscr && x !== "readonly")
                        throw new F.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(Pe.querier)); return u.transaction(v, x, E); }, table: function (v) { var x = u.table(v), E = x.schema, R = E.primaryKey, z = E.indexes, P = R.extractKey, U = R.outbound, Z = R.autoIncrement && z.filter(function (K) { return K.compound && K.keyPath.includes(R.keyPath); }), J = i(i({}, x), { mutate: function (K) { var q, re, ne = K.trans, fe = K.mutatedParts || (K.mutatedParts = {}), de = function (Be) { var je = "idb://".concat(l, "/").concat(v, "/").concat(Be); return fe[je] || (fe[je] = new At); }, ie = de(""), ce = de(":dels"), ke = K.type, be = K.type === "deleteRange" ? [K.range] : K.type === "delete" ? [K.keys] : K.values.length < 50 ? [mo(R, K).filter(function (Be) { return Be != null; }), K.values] : [], we = be[0], Te = be[1], He = K.trans._cache; if (c(we)) {
                            ie.addKeys(we);
                            var $e = ke === "delete" || we.length === Te.length ? xc(we, He) : null;
                            $e || ce.addKeys(we), ($e || Te) && wh(de, E, $e, Te);
                        }
                        else if (we) {
                            var ze = { from: (q = we.lower) !== null && q !== void 0 ? q : u.MIN_KEY, to: (re = we.upper) !== null && re !== void 0 ? re : u.MAX_KEY };
                            ce.add(ze), ie.add(ze);
                        }
                        else
                            ie.add(h), ce.add(h), E.indexes.forEach(function (Be) { return de(Be.name).add(h); }); return x.mutate(K).then(function (Be) { return we && (K.type === "add" || K.type === "put") && (ie.addKeys(Be.results), Z && Z.forEach(function (je) { for (var et = K.values.map(function (Rt) { return je.extractKey(Rt); }), Ne = je.keyPath.findIndex(function (Rt) { return Rt === R.keyPath; }), gt = 0, Kt = Be.results.length; gt < Kt; ++gt)
                            et[gt][Ne] = Be.results[gt]; de(je.name).addKeys(et); })), ne.mutatedParts = Ei(ne.mutatedParts || {}, fe), Be; }); } }), ee = function (K) { var q, re, ne = K.query, fe = ne.index, de = ne.range; return [fe, new At((q = de.lower) !== null && q !== void 0 ? q : u.MIN_KEY, (re = de.upper) !== null && re !== void 0 ? re : u.MAX_KEY)]; }, ue = { get: function (K) { return [R, new At(K.key)]; }, getMany: function (K) { return [R, new At().addKeys(K.keys)]; }, count: ee, query: ee, openCursor: ee }; return a(ue).forEach(function (K) { J[K] = function (q) { var re = Pe.subscr, ne = !!re, fe = Sc(Pe, x) && Ic(K, q), de = fe ? q.obsSet = {} : re; if (ne) {
                        var ie = function ($e) { var ze = "idb://".concat(l, "/").concat(v, "/").concat($e); return de[ze] || (de[ze] = new At); }, ce = ie(""), ke = ie(":dels"), be = ue[K](q), we = be[0], Te = be[1];
                        if (K === "query" && we.isPrimaryKey && !q.values ? ke.add(Te) : ie(we.name || "").add(Te), !we.isPrimaryKey)
                            if (K === "count")
                                ke.add(h);
                            else {
                                var He = K === "query" && U && q.values && x.query(i(i({}, q), { values: !1 }));
                                return x[K].apply(this, arguments).then(function ($e) { if (K === "query") {
                                    if (U && q.values)
                                        return He.then(function (et) { var Ne = et.result; return ce.addKeys(Ne), $e; });
                                    var ze = q.values ? $e.result.map(P) : $e.result;
                                    q.values ? ce.addKeys(ze) : ke.addKeys(ze);
                                }
                                else if (K === "openCursor") {
                                    var Be = $e, je = q.values;
                                    return Be && Object.create(Be, { key: { get: function () { return ke.addKey(Be.primaryKey), Be.key; } }, primaryKey: { get: function () { var et = Be.primaryKey; return ke.addKey(et), et; } }, value: { get: function () { return je && ce.addKey(Be.primaryKey), Be.value; } } });
                                } return $e; });
                            }
                    } return x[K].apply(this, arguments); }; }), J; } }); } };
            function wh(u, l, h, v) { function x(E) { var R = u(E.name || ""); function z(U) { return U != null ? E.extractKey(U) : null; } var P = function (U) { return E.multiEntry && c(U) ? U.forEach(function (Z) { return R.addKey(Z); }) : R.addKey(U); }; (h || v).forEach(function (U, Z) { var J = h && z(h[Z]), ee = v && z(v[Z]); Ve(J, ee) !== 0 && (J != null && P(J), ee != null && P(ee)); }); } l.indexes.forEach(x); }
            function Ac(u, l, h) { if (h.numFailures === 0)
                return l; if (l.type === "deleteRange")
                return null; var v = l.keys ? l.keys.length : "values" in l && l.values ? l.values.length : 1; if (h.numFailures === v)
                return null; var x = i({}, l); return c(x.keys) && (x.keys = x.keys.filter(function (E, R) { return !(R in h.failures); })), "values" in x && c(x.values) && (x.values = x.values.filter(function (E, R) { return !(R in h.failures); })), x; }
            function kh(u, l) { return l.lower === void 0 ? !0 : l.lowerOpen ? Ve(u, l.lower) > 0 : Ve(u, l.lower) >= 0; }
            function xh(u, l) { return l.upper === void 0 ? !0 : l.upperOpen ? Ve(u, l.upper) < 0 : Ve(u, l.upper) <= 0; }
            function go(u, l) { return kh(u, l) && xh(u, l); }
            function Ec(u, l, h, v, x, E) { if (!h || h.length === 0)
                return u; var R = l.query.index, z = R.multiEntry, P = l.query.range, U = v.schema.primaryKey, Z = U.extractKey, J = R.extractKey, ee = (R.lowLevelIndex || R).extractKey, ue = h.reduce(function (q, re) { var ne = q, fe = []; if (re.type === "add" || re.type === "put")
                for (var de = new At, ie = re.values.length - 1; ie >= 0; --ie) {
                    var ce = re.values[ie], ke = Z(ce);
                    if (!de.hasKey(ke)) {
                        var be = J(ce);
                        (z && c(be) ? be.some(function (ze) { return go(ze, P); }) : go(be, P)) && (de.addKey(ke), fe.push(ce));
                    }
                } switch (re.type) {
                case "add": {
                    var we = new At().addKeys(l.values ? q.map(function (ze) { return Z(ze); }) : q);
                    ne = q.concat(l.values ? fe.filter(function (ze) { var Be = Z(ze); return we.hasKey(Be) ? !1 : (we.addKey(Be), !0); }) : fe.map(function (ze) { return Z(ze); }).filter(function (ze) { return we.hasKey(ze) ? !1 : (we.addKey(ze), !0); }));
                    break;
                }
                case "put": {
                    var Te = new At().addKeys(re.values.map(function (ze) { return Z(ze); }));
                    ne = q.filter(function (ze) { return !Te.hasKey(l.values ? Z(ze) : ze); }).concat(l.values ? fe : fe.map(function (ze) { return Z(ze); }));
                    break;
                }
                case "delete":
                    var He = new At().addKeys(re.keys);
                    ne = q.filter(function (ze) { return !He.hasKey(l.values ? Z(ze) : ze); });
                    break;
                case "deleteRange":
                    var $e = re.range;
                    ne = q.filter(function (ze) { return !go(Z(ze), $e); });
                    break;
            } return ne; }, u); if (ue === u)
                return u; var K = function (q, re) { return Ve(ee(q), ee(re)) || Ve(Z(q), Z(re)); }; return ue.sort(l.direction === "prev" || l.direction === "prevunique" ? function (q, re) { return K(re, q); } : K), l.limit && l.limit < 1 / 0 && (ue.length > l.limit ? ue.length = l.limit : u.length === l.limit && ue.length < l.limit && (x.dirty = !0)), E ? Object.freeze(ue) : ue; }
            function Cc(u, l) { return Ve(u.lower, l.lower) === 0 && Ve(u.upper, l.upper) === 0 && !!u.lowerOpen == !!l.lowerOpen && !!u.upperOpen == !!l.upperOpen; }
            function Sh(u, l, h, v) { if (u === void 0)
                return l !== void 0 ? -1 : 0; if (l === void 0)
                return 1; var x = Ve(u, l); if (x === 0) {
                if (h && v)
                    return 0;
                if (h)
                    return 1;
                if (v)
                    return -1;
            } return x; }
            function Ih(u, l, h, v) { if (u === void 0)
                return l !== void 0 ? 1 : 0; if (l === void 0)
                return -1; var x = Ve(u, l); if (x === 0) {
                if (h && v)
                    return 0;
                if (h)
                    return -1;
                if (v)
                    return 1;
            } return x; }
            function Ah(u, l) { return Sh(u.lower, l.lower, u.lowerOpen, l.lowerOpen) <= 0 && Ih(u.upper, l.upper, u.upperOpen, l.upperOpen) >= 0; }
            function Eh(u, l, h, v) { var x, E = Gn["idb://".concat(u, "/").concat(l)]; if (!E)
                return []; var R = E.queries[h]; if (!R)
                return [null, !1, E, null]; var z = v.query ? v.query.index.name : null, P = R[z || ""]; if (!P)
                return [null, !1, E, null]; switch (h) {
                case "query":
                    var U = (x = v.direction) !== null && x !== void 0 ? x : "next", Z = P.find(function (ue) { var K; return ue.req.limit === v.limit && ue.req.values === v.values && ((K = ue.req.direction) !== null && K !== void 0 ? K : "next") === U && Cc(ue.req.query.range, v.query.range); });
                    if (Z)
                        return [Z, !0, E, P];
                    var J = P.find(function (ue) { var K, q = "limit" in ue.req ? ue.req.limit : 1 / 0; return q >= v.limit && ((K = ue.req.direction) !== null && K !== void 0 ? K : "next") === U && (v.values ? ue.req.values : !0) && Ah(ue.req.query.range, v.query.range); });
                    return [J, !1, E, P];
                case "count":
                    var ee = P.find(function (ue) { return Cc(ue.req.query.range, v.query.range); });
                    return [ee, !!ee, E, P];
            } }
            function Ch(u, l, h, v) { u.subscribers.add(h), v.addEventListener("abort", function () { u.subscribers.delete(h), u.subscribers.size === 0 && Oh(u, l); }); }
            function Oh(u, l) { setTimeout(function () { u.subscribers.size === 0 && ye(l, u); }, 3e3); }
            var Rh = { stack: "dbcore", level: 0, name: "Cache", create: function (u) { var l = u.schema.name, h = i(i({}, u), { transaction: function (v, x, E) { var R = u.transaction(v, x, E); if (x === "readwrite") {
                        var z = new AbortController, P = z.signal, U = function (Z) { return function () { if (z.abort(), x === "readwrite") {
                            for (var J = new Set, ee = 0, ue = v; ee < ue.length; ee++) {
                                var K = ue[ee], q = Gn["idb://".concat(l, "/").concat(K)];
                                if (q) {
                                    var re = u.table(K), ne = q.optimisticOps.filter(function (je) { return je.trans === R; });
                                    if (R._explicit && Z && R.mutatedParts)
                                        for (var fe = 0, de = Object.values(q.queries.query); fe < de.length; fe++)
                                            for (var ie = de[fe], ce = 0, ke = ie.slice(); ce < ke.length; ce++) {
                                                var be = ke[ce];
                                                co(be.obsSet, R.mutatedParts) && (ye(ie, be), be.subscribers.forEach(function (je) { return J.add(je); }));
                                            }
                                    else if (ne.length > 0) {
                                        q.optimisticOps = q.optimisticOps.filter(function (je) { return je.trans !== R; });
                                        for (var we = 0, Te = Object.values(q.queries.query); we < Te.length; we++)
                                            for (var ie = Te[we], He = 0, $e = ie.slice(); He < $e.length; He++) {
                                                var be = $e[He];
                                                if (be.res != null && R.mutatedParts)
                                                    if (Z && !be.dirty) {
                                                        var ze = Object.isFrozen(be.res), Be = Ec(be.res, be.req, ne, re, be, ze);
                                                        be.dirty ? (ye(ie, be), be.subscribers.forEach(function (Ne) { return J.add(Ne); })) : Be !== be.res && (be.res = Be, be.promise = Se.resolve({ result: Be }));
                                                    }
                                                    else
                                                        be.dirty && ye(ie, be), be.subscribers.forEach(function (Ne) { return J.add(Ne); });
                                            }
                                    }
                                }
                            }
                            J.forEach(function (je) { return je(); });
                        } }; };
                        R.addEventListener("abort", U(!1), { signal: P }), R.addEventListener("error", U(!1), { signal: P }), R.addEventListener("complete", U(!0), { signal: P });
                    } return R; }, table: function (v) { var x = u.table(v), E = x.schema.primaryKey, R = i(i({}, x), { mutate: function (z) { var P = Pe.trans; if (E.outbound || P.db._options.cache === "disabled" || P.explicit || P.idbtrans.mode !== "readwrite")
                            return x.mutate(z); var U = Gn["idb://".concat(l, "/").concat(v)]; if (!U)
                            return x.mutate(z); var Z = x.mutate(z); return (z.type === "add" || z.type === "put") && (z.values.length >= 50 || mo(E, z).some(function (J) { return J == null; })) ? Z.then(function (J) { var ee = i(i({}, z), { values: z.values.map(function (K, q) { var re; if (J.failures[q])
                                return K; var ne = !((re = E.keyPath) === null || re === void 0) && re.includes(".") ? ge(K) : i({}, K); return M(ne, E.keyPath, J.results[q]), ne; }) }), ue = Ac(U, ee, J); U.optimisticOps.push(ue), queueMicrotask(function () { return z.mutatedParts && Ci(z.mutatedParts); }); }) : (U.optimisticOps.push(z), z.mutatedParts && Ci(z.mutatedParts), Z.then(function (J) { if (J.numFailures > 0) {
                            ye(U.optimisticOps, z);
                            var ee = Ac(U, z, J);
                            ee && U.optimisticOps.push(ee), z.mutatedParts && Ci(z.mutatedParts);
                        } }), Z.catch(function () { ye(U.optimisticOps, z), z.mutatedParts && Ci(z.mutatedParts); })), Z; }, query: function (z) { var P; if (!Sc(Pe, x) || !Ic("query", z))
                            return x.query(z); var U = ((P = Pe.trans) === null || P === void 0 ? void 0 : P.db._options.cache) === "immutable", Z = Pe, J = Z.requery, ee = Z.signal, ue = Eh(l, v, "query", z), K = ue[0], q = ue[1], re = ue[2], ne = ue[3]; if (K && q)
                            K.obsSet = z.obsSet;
                        else {
                            var fe = x.query(z).then(function (de) { var ie = de.result; if (K && (K.res = ie), U) {
                                for (var ce = 0, ke = ie.length; ce < ke; ++ce)
                                    Object.freeze(ie[ce]);
                                Object.freeze(ie);
                            } return de; }).catch(function (de) { return ne && K && ye(ne, K), Promise.reject(de); });
                            K = { obsSet: z.obsSet, promise: fe, subscribers: new Set, type: "query", req: z, dirty: !1 }, ne ? ne.push(K) : (ne = [K], re || (re = Gn["idb://".concat(l, "/").concat(v)] = { queries: { query: {}, count: {} }, objs: new Map, optimisticOps: [], unsignaledParts: {} }), re.queries.query[z.query.index.name || ""] = ne);
                        } return Ch(K, ne, J, ee), K.promise.then(function (de) { var ie = Ec(de.result, z, re?.optimisticOps, x, K, U); return { result: U ? ie : ge(ie) }; }); } }); return R; } }); return h; } };
            function Ri(u, l) { return new Proxy(u, { get: function (h, v, x) { return v === "db" ? l : Reflect.get(h, v, x); } }); }
            var gn = (function () { function u(l, h) { var v = this; this._middlewares = {}, this.verno = 0; var x = u.dependencies; this._options = h = i({ addons: u.addons, autoOpen: !0, indexedDB: x.indexedDB, IDBKeyRange: x.IDBKeyRange, cache: "cloned", maxConnections: nc }, h), this._deps = { indexedDB: h.indexedDB, IDBKeyRange: h.IDBKeyRange }; var E = h.addons; this._dbSchema = {}, this._versions = [], this._storeNames = [], this._allTables = {}, this.idbdb = null, this._novip = this; var R = { dbOpenError: null, isBeingOpened: !1, onReadyBeingFired: null, openComplete: !1, dbReadyResolve: le, dbReadyPromise: null, cancelOpen: le, openCanceller: null, autoSchema: !0, PR1398_maxLoop: 3, autoOpen: h.autoOpen }; R.dbReadyPromise = new Se(function (P) { R.dbReadyResolve = P; }), R.openCanceller = new Se(function (P, U) { R.cancelOpen = U; }), this._state = R, this.name = l, this.on = Or(this, "populate", "blocked", "versionchange", "close", { ready: [Dt, le] }), this.once = function (P, U) { var Z = function () { for (var J = [], ee = 0; ee < arguments.length; ee++)
                J[ee] = arguments[ee]; v.on(P).unsubscribe(Z), U.apply(v, J); }; return v.on(P, Z); }, this.on.ready.subscribe = T(this.on.ready.subscribe, function (P) { return function (U, Z) { u.vip(function () { var J = v._state; if (J.openComplete)
                J.dbOpenError || Se.resolve().then(U), Z && P(U);
            else if (J.onReadyBeingFired)
                J.onReadyBeingFired.push(U), Z && P(U);
            else {
                P(U);
                var ee = v;
                Z || P(function ue() { ee.on.ready.unsubscribe(U), ee.on.ready.unsubscribe(ue); });
            } }); }; }), this.Collection = Mf(this), this.Table = Df(this), this.Transaction = Wf(this), this.Version = ah(this), this.WhereClause = Zf(this), this.on("versionchange", function (P) { P.newVersion > 0 ? console.warn("Another connection wants to upgrade database '".concat(v.name, "'. Closing db now to resume the upgrade.")) : console.warn("Another connection wants to delete database '".concat(v.name, "'. Closing db now to resume the delete request.")), v.close({ disableAutoOpen: !1 }); }), this.on("blocked", function (P) { !P.newVersion || P.newVersion < P.oldVersion ? console.warn("Dexie.delete('".concat(v.name, "') was blocked")) : console.warn("Upgrade '".concat(v.name, "' blocked by other connection holding version ").concat(P.oldVersion / 10)); }), this._maxKey = zr(h.IDBKeyRange), this._createTransaction = function (P, U, Z, J) { return new v.Transaction(P, U, Z, v._options.chromeTransactionDurability, J); }, this._fireOnBlocked = function (P) { v.on("blocked").fire(P), Dr.toArray().filter(function (U) { return U.name === v.name && U !== v && !U._state.vcFired; }).map(function (U) { return U.on("versionchange").fire(P); }); }, this.use(_h), this.use(Rh), this.use(bh), this.use(gh), this.use(vh); var z = new Proxy(this, { get: function (P, U, Z) { if (U === "_vip")
                    return !0; if (U === "table")
                    return function (ee) { return Ri(v.table(ee), z); }; var J = Reflect.get(P, U, Z); return J instanceof cc ? Ri(J, z) : U === "tables" ? J.map(function (ee) { return Ri(ee, z); }) : U === "_createTransaction" ? function () { var ee = J.apply(this, arguments); return Ri(ee, z); } : J; } }); this.vip = z, E.forEach(function (P) { return P(v); }); } return u.prototype.version = function (l) { if (isNaN(l) || l < .1)
                throw new F.Type("Given version is not a positive number"); if (l = Math.round(l * 10) / 10, this.idbdb || this._state.isBeingOpened)
                throw new F.Schema("Cannot add version when database is open"); this.verno = Math.max(this.verno, l); var h = this._versions, v = h.filter(function (x) { return x._cfg.version === l; })[0]; return v || (v = new this.Version(l), h.push(v), h.sort(Xf), v.stores({}), this._state.autoSchema = !1, v); }, u.prototype._whenReady = function (l) { var h = this; return this.idbdb && (this._state.openComplete || Pe.letThrough || this._vip) ? l() : new Se(function (v, x) { if (h._state.openComplete)
                return x(new F.DatabaseClosed(h._state.dbOpenError)); if (!h._state.isBeingOpened) {
                if (!h._state.autoOpen) {
                    x(new F.DatabaseClosed);
                    return;
                }
                h.open().catch(le);
            } h._state.dbReadyPromise.then(v, x); }).then(l); }, u.prototype.use = function (l) { var h = l.stack, v = l.create, x = l.level, E = l.name; E && this.unuse({ stack: h, name: E }); var R = this._middlewares[h] || (this._middlewares[h] = []); return R.push({ stack: h, create: v, level: x ?? 10, name: E }), R.sort(function (z, P) { return z.level - P.level; }), this; }, u.prototype.unuse = function (l) { var h = l.stack, v = l.name, x = l.create; return h && this._middlewares[h] && (this._middlewares[h] = this._middlewares[h].filter(function (E) { return x ? E.create !== x : v ? E.name !== v : !1; })), this; }, u.prototype.open = function () { var l = this; return Hn(pn, function () { return hh(l); }); }, u.prototype._close = function () { this.on.close.fire(new CustomEvent("close")); var l = this._state; if (Dr.remove(this), this.idbdb) {
                try {
                    this.idbdb.close();
                }
                catch { }
                this.idbdb = null;
            } l.isBeingOpened || (l.dbReadyPromise = new Se(function (h) { l.dbReadyResolve = h; }), l.openCanceller = new Se(function (h, v) { l.cancelOpen = v; })); }, u.prototype.close = function (l) { var h = l === void 0 ? { disableAutoOpen: !0 } : l, v = h.disableAutoOpen, x = this._state; v ? (x.isBeingOpened && x.cancelOpen(new F.DatabaseClosed), this._close(), x.autoOpen = !1, x.dbOpenError = new F.DatabaseClosed) : (this._close(), x.autoOpen = this._options.autoOpen || x.isBeingOpened, x.openComplete = !1, x.dbOpenError = null); }, u.prototype.delete = function (l) { var h = this; l === void 0 && (l = { disableAutoOpen: !0 }); var v = arguments.length > 0 && typeof arguments[0] != "object", x = this._state; return new Se(function (E, R) { var z = function () { h.close(l); var P = h._deps.indexedDB.deleteDatabase(h.name); P.onsuccess = it(function () { dh(h._deps, h.name), E(); }), P.onerror = Qt(R), P.onblocked = h._fireOnBlocked; }; if (v)
                throw new F.InvalidArgument("Invalid closeOptions argument to db.delete()"); x.isBeingOpened ? x.dbReadyPromise.then(z) : z(); }); }, u.prototype.backendDB = function () { return this.idbdb; }, u.prototype.isOpen = function () { return this.idbdb !== null; }, u.prototype.hasBeenClosed = function () { var l = this._state.dbOpenError; return l && l.name === "DatabaseClosedError"; }, u.prototype.hasFailed = function () { return this._state.dbOpenError !== null; }, u.prototype.dynamicallyOpened = function () { return this._state.autoSchema; }, Object.defineProperty(u.prototype, "tables", { get: function () { var l = this; return a(this._allTables).map(function (h) { return l._allTables[h]; }); }, enumerable: !1, configurable: !0 }), u.prototype.transaction = function () { var l = ph.apply(this, arguments); return this._transaction.apply(this, l); }, u.prototype._transaction = function (l, h, v) { var x = this, E = Pe.trans; (!E || E.db !== this || l.indexOf("!") !== -1) && (E = null); var R = l.indexOf("?") !== -1; l = l.replace("!", "").replace("?", ""); var z, P; try {
                if (P = h.map(function (Z) { var J = Z instanceof x.Table ? Z.name : Z; if (typeof J != "string")
                    throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed"); return J; }), l == "r" || l === Hs)
                    z = Hs;
                else if (l == "rw" || l == Vs)
                    z = Vs;
                else
                    throw new F.InvalidArgument("Invalid transaction mode: " + l);
                if (E) {
                    if (E.mode === Hs && z === Vs)
                        if (R)
                            E = null;
                        else
                            throw new F.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");
                    E && P.forEach(function (Z) { if (E && E.storeNames.indexOf(Z) === -1)
                        if (R)
                            E = null;
                        else
                            throw new F.SubTransaction("Table " + Z + " not included in parent transaction."); }), R && E && !E.active && (E = null);
                }
            }
            catch (Z) {
                return E ? E._promise(null, function (J, ee) { ee(Z); }) : ft(Z);
            } var U = kc.bind(null, this, z, P, E, v); return E ? E._promise(z, U, "lock") : Pe.trans ? Hn(Pe.transless, function () { return x._whenReady(U); }) : this._whenReady(U); }, u.prototype.table = function (l) { if (!g(this._allTables, l))
                throw new F.InvalidTable("Table ".concat(l, " does not exist")); return this._allTables[l]; }, u; })(), Th = typeof Symbol < "u" && "observable" in Symbol ? Symbol.observable : "@@observable", zh = (function () { function u(l) { this._subscribe = l; } return u.prototype.subscribe = function (l, h, v) { return this._subscribe(!l || typeof l == "function" ? { next: l, error: h, complete: v } : l); }, u.prototype[Th] = function () { return this; }, u; })(), Ti;
            try {
                Ti = { indexedDB: o.indexedDB || o.mozIndexedDB || o.webkitIndexedDB || o.msIndexedDB, IDBKeyRange: o.IDBKeyRange || o.webkitIDBKeyRange };
            }
            catch {
                Ti = { indexedDB: null, IDBKeyRange: null };
            }
            function Oc(u) { var l = !1, h, v = new zh(function (x) { var E = Ze(u); function R(ne) { var fe = ar(); try {
                E && ur();
                var de = In(u, ne);
                return E && (de = de.finally(An)), de;
            }
            finally {
                fe && cr();
            } } var z = !1, P, U = {}, Z = {}, J = { get closed() { return z; }, unsubscribe: function () { z || (z = !0, P && P.abort(), ee && On.storagemutated.unsubscribe(q)); } }; x.start && x.start(J); var ee = !1, ue = function () { return Zs(re); }; function K() { return co(Z, U); } var q = function (ne) { Ei(U, ne), K() && ue(); }, re = function () { if (!(z || !Ti.indexedDB)) {
                U = {};
                var ne = {};
                P && P.abort(), P = new AbortController;
                var fe = { subscr: ne, signal: P.signal, requery: ue, querier: u, trans: null }, de = R(fe);
                ee || (On.storagemutated.subscribe(q), ee = !0), Promise.resolve(de).then(function (ie) { l = !0, h = ie, !(z || fe.signal.aborted) && (K() ? ue() : (Z = ne, K() ? ue() : (U = {}, Zs(function () { return !z && x.next && x.next(ie); })))); }, function (ie) { z || fe.signal.aborted || (l = !1, ["DatabaseClosedError", "AbortError"].includes(ie?.name) || z || Zs(function () { z || x.error && x.error(ie); })); });
            } }; return setTimeout(ue, 0), J; }); return v.hasValue = function () { return l; }, v.getValue = function () { return h; }, v; }
            var qn = gn;
            m(qn, i(i({}, G), { delete: function (u) { var l = new qn(u, { addons: [] }); return l.delete(); }, exists: function (u) { return new qn(u, { addons: [] }).open().then(function (l) { return l.close(), !0; }).catch("NoSuchDatabaseError", function () { return !1; }); }, getDatabaseNames: function (u) { try {
                    return uh(qn.dependencies).then(u);
                }
                catch {
                    return ft(new F.MissingAPI);
                } }, defineClass: function () { function u(l) { d(this, l); } return u; }, ignoreTransaction: function (u) { return Pe.trans ? Hn(Pe.transless || pn, u) : u(); }, vip: so, async: function (u) { return function () { try {
                    var l = ho(u.apply(this, arguments));
                    return !l || typeof l.then != "function" ? Se.resolve(l) : l;
                }
                catch (h) {
                    return ft(h);
                } }; }, spawn: function (u, l, h) { try {
                    var v = ho(u.apply(h, l || []));
                    return !v || typeof v.then != "function" ? Se.resolve(v) : v;
                }
                catch (x) {
                    return ft(x);
                } }, currentTransaction: { get: function () { return Pe.trans || null; } }, waitFor: function (u, l) { var h = Se.resolve(typeof u == "function" ? qn.ignoreTransaction(u) : u).timeout(l || 6e4); return Pe.trans ? Pe.trans.waitFor(h) : h; }, Promise: Se, debug: { get: function () { return It; }, set: function (u) { rt(u); } }, derive: w, extend: d, props: m, override: T, Events: Or, on: On, liveQuery: Oc, extendObservabilitySet: Ei, getByKeyPath: j, setByKeyPath: M, delByKeyPath: Y, shallowClone: N, deepClone: ge, getObjectDiff: po, cmp: Ve, asap: L, minKey: Ws, addons: [], connections: { get: Dr.toArray }, errnames: B, dependencies: Ti, cache: Gn, semVer: ec, version: ec.split(".").map(function (u) { return parseInt(u); }).reduce(function (u, l, h) { return u + l / Math.pow(10, h * 2); }) })), qn.maxKey = zr(qn.dependencies.IDBKeyRange), typeof dispatchEvent < "u" && typeof addEventListener < "u" && (On(bi, function (u) { if (!Rn) {
                var l;
                l = new CustomEvent(qs, { detail: u }), Rn = !0, dispatchEvent(l), Rn = !1;
            } }), addEventListener(qs, function (u) { var l = u.detail; Rn || vo(l); }));
            function vo(u) { var l = Rn; try {
                Rn = !0, On.storagemutated.fire(u), fo(u, !0);
            }
            finally {
                Rn = l;
            } }
            var Rn = !1, Tn, yo = function () { };
            typeof BroadcastChannel < "u" && (yo = function () { Tn = new BroadcastChannel(qs), Tn.onmessage = function (u) { return u.data && vo(u.data); }; }, yo(), typeof Tn.unref == "function" && Tn.unref(), On(bi, function (u) { Rn || Tn.postMessage(u); })), typeof addEventListener < "u" && (addEventListener("pagehide", function (u) { if (!gn.disableBfCache && u.persisted) {
                It && console.debug("Dexie: handling persisted pagehide"), Tn?.close();
                for (var l = 0, h = Dr.toArray(); l < h.length; l++) {
                    var v = h[l];
                    v.close({ disableAutoOpen: !1 });
                }
            } }), addEventListener("pageshow", function (u) { !gn.disableBfCache && u.persisted && (It && console.debug("Dexie: handling persisted pageshow"), yo(), vo({ all: new At(-1 / 0, [[]]) })); }));
            function Ph(u) { return new Cr({ add: u }); }
            function Dh(u) { return new Cr({ remove: u }); }
            function $h(u, l) { return new Cr({ replacePrefix: [u, l] }); }
            Se.rejectionMapper = ve, rt(It);
            var Nh = Object.freeze({ __proto__: null, DEFAULT_MAX_CONNECTIONS: nc, Dexie: gn, Entity: ic, PropModification: Cr, RangeSet: At, add: Ph, cmp: Ve, default: gn, liveQuery: Oc, mergeRanges: Nr, rangesOverlap: yc, remove: Dh, replacePrefix: $h });
            return i(gn, Nh, { default: gn }), gn;
        }));
    })(Yi)), Yi.exports;
}
var N0 = $0();
const Qo = kd(N0), yu = Symbol.for("Dexie"), as = globalThis[yu] || (globalThis[yu] = Qo);
if (Qo.semVer !== as.semVer)
    throw new Error(`Two different versions of Dexie loaded in the same app: ${Qo.semVer} and ${as.semVer}`);
const { liveQuery: ok, mergeRanges: ak, rangesOverlap: ck, RangeSet: uk, cmp: lk, Entity: dk, PropModification: fk, replacePrefix: hk, add: pk, remove: mk, DexieYProvider: gk } = as;
class M0 extends as {
    transactions;
    receipts;
    fxRates;
    fxConversions;
    revisions;
    aliases;
    sourceKeys;
    attachments;
    blobs;
    ocrRuns;
    fieldCandidates;
    reviews;
    jobs;
    settings;
    constructor(t = "receipt-atlas") { super(t), this.version(1).stores({ transactions: "id, date, bookId, reviewStatus, updatedAt, [bookId+date+currency+total]", receipts: "id, transactionId, bookId, updatedAt", fxRates: "id, [from+to], effectiveDate", fxConversions: "id, transactionId", revisions: "[kind+recordId+rev], [kind+recordId]", aliases: "[kind+aliasId], targetId", sourceKeys: "[kind+key]", attachments: "id, sha256, packedAt", blobs: "id", ocrRuns: "id, attachmentId, receiptId", fieldCandidates: "id, receiptId", reviews: "receiptId, transactionId", jobs: "id, receiptId, status, createdAt", settings: "key" }); }
}
const B0 = { transaction: "transactions", receipt: "receipts", fxRate: "fxRates", fxConversion: "fxConversions" };
function Hr(e, t) { return e[B0[t]]; }
const Pa = ["transaction", "receipt", "fxRate", "fxConversion"], j0 = ["id", "rev", "createdAt", "updatedAt", "deviceId", "fieldSources"];
function ea(e) { return JSON.stringify(ta(e)); }
function ta(e) { if (Array.isArray(e))
    return e.map(ta); if (e !== null && typeof e == "object") {
    const t = {};
    for (const n of Object.keys(e).sort()) {
        const r = e[n];
        r !== void 0 && (t[n] = ta(r));
    }
    return t;
} return e; }
function Vt(e, t) { return ea(e) === ea(t); }
async function wr(e) { const t = typeof e == "string" ? new TextEncoder().encode(e) : e, n = await crypto.subtle.digest("SHA-256", t); return Array.from(new Uint8Array(n), r => r.toString(16).padStart(2, "0")).join(""); }
function pt(e) { const t = { ...e }; for (const n of j0)
    delete t[n]; return t; }
function ei(e, t) { return wr(ea({ content: e, parents: [...t].sort() })); }
async function F0(e) { if (e.prev && Vt(pt(e.prev), e.next))
    return null; const t = e.prev ? [e.prev.rev] : [], n = await ei(e.next, t), r = { ...e.next, ...e.extra ?? {}, id: e.id, rev: n, createdAt: e.prev?.createdAt ?? e.now, updatedAt: e.now, deviceId: e.deviceId }, i = { kind: e.kind, recordId: e.id, rev: n, parents: t, content: e.next }; return { record: r, node: i }; }
class U0 {
    parents = new Map;
    contents = new Map;
    add(t) { for (const n of t) {
        const r = this.parents.get(n.rev) ?? new Set;
        for (const i of n.parents)
            r.add(i);
        this.parents.set(n.rev, r), this.contents.has(n.rev) || this.contents.set(n.rev, n.content);
    } return this; }
    content(t) { return this.contents.get(t); }
    ancestors(t) { const n = new Map([[t, 0]]), r = [t]; for (; r.length;) {
        const i = r.shift();
        for (const s of this.parents.get(i) ?? [])
            n.has(s) || (n.set(s, n.get(i) + 1), r.push(s));
    } return n; }
    isAncestor(t, n) { return this.ancestors(n).has(t); }
    commonAncestor(t, n) { const r = this.ancestors(t), i = this.ancestors(n), s = [...r.keys()].filter(a => i.has(a)); if (!s.length)
        return null; const o = s.filter(a => !s.some(c => c !== a && this.isAncestor(a, c))); return o.sort((a, c) => r.get(a) + i.get(a) - (r.get(c) + i.get(c))), o[0] ?? null; }
}
const Io = "storeVersion";
function Bt() { return { put: [], remove: [], revisions: [], aliases: [], sourceKeys: [], attachments: [], ocrRuns: [], fieldCandidates: [] }; }
class L0 {
    constructor(t) { this.db = t; }
    db;
    async version() { return (await this.db.settings.get(Io))?.value ?? 0; }
    async get(t, n) { return await Hr(this.db, t).get(n); }
    async history(t, n) { return await this.db.revisions.where("[kind+recordId]").equals([t, n]).toArray(); }
    async resolveAlias(t, n) { let r = n; for (let i = 0; i < 16; i++) {
        const s = await this.db.aliases.get([t, r]);
        if (!s)
            return r;
        r = s.targetId;
    } return r; }
    async findBySourceKey(t, n) { return (await this.db.sourceKeys.get([t, n]))?.id; }
    async findDuplicateCandidates(t) { return (await this.db.transactions.where("[bookId+date+currency+total]").equals([t.bookId, t.date, t.currency, t.total]).toArray()).filter(r => r.deletedAt === null); }
    async findAttachmentBySha(t) { const n = await this.db.attachments.where("sha256").equals(t).first(); return n ? xd(n) : void 0; }
    async hasAttachment(t) { return await this.db.attachments.get(t) !== void 0; }
    async hasOcrRun(t) { return await this.db.ocrRuns.get(t) !== void 0; }
    async hasFieldCandidate(t) { return await this.db.fieldCandidates.get(t) !== void 0; }
    async commit(t, n = {}) { const r = this.db, i = n.attachmentsFromPack ?? !0; await r.transaction("rw", [r.transactions, r.receipts, r.fxRates, r.fxConversions, r.revisions, r.aliases, r.sourceKeys, r.attachments, r.blobs, r.ocrRuns, r.fieldCandidates, r.reviews, r.settings], async () => {
        if (n.expectedVersion !== undefined && await this.version() !== n.expectedVersion)
            throw new Lb();
        if (n.expectedTransaction) {
            const current = await r.transactions.get(n.expectedTransaction.id);
            if (current?.rev !== n.expectedTransaction.rev)
                throw new Error("这笔账已在别处更新。请重新打开后再编辑。");
        }
        for (const [key, value] of Object.entries(t.restoredSettings ?? {}))
            await r.settings.put({ key, value });
         for (const { kind: o, id: a } of t.remove)
        await Hr(r, o).delete(a); for (const { kind: o, record: a } of t.put)
        await Hr(r, o).put(a); for (const o of t.revisions) {
        const a = [o.kind, o.recordId, o.rev], c = await r.revisions.get(a);
        if (c) {
            const d = [...new Set([...c.parents, ...o.parents])];
            d.length !== c.parents.length && await r.revisions.put({ ...c, parents: d });
        }
        else
            await r.revisions.put(o);
    } for (const o of t.aliases)
        await r.aliases.put(o); for (const o of t.sourceKeys)
        await r.sourceKeys.put(o); for (const o of t.attachments)
        await r.attachments.put({ ...o.meta, packedAt: null, importedFromPack: i }), await r.blobs.put({ id: o.meta.id, blob: o.blob }); for (const o of t.ocrRuns)
        await r.ocrRuns.put(o); for (const o of t.fieldCandidates)
        await r.fieldCandidates.put(o);
        for (const source of t.restoredSourceKeys ?? []) {
            if (await Hr(r, source.kind).get(source.id) && !await r.sourceKeys.get([source.kind, source.key]))
                await r.sourceKeys.put(source);
        }
        for (const review of t.reviews ?? []) {
            const receipt = await r.receipts.get(review.receiptId);
            if (!receipt || receipt.deletedAt || !receipt.transactionId)
                continue;
            const previous = await r.reviews.get(review.receiptId);
            const newest = !previous || (previous.updatedAt ?? "") < (review.updatedAt ?? "") ? review : previous;
            if (newest !== previous || newest.transactionId !== receipt.transactionId)
                await r.reviews.put({ ...newest, transactionId: receipt.transactionId });
        }
 const s = (await r.settings.get(Io))?.value ?? 0; await r.settings.put({ key: Io, value: s + 1 }); }); }
}
function xd(e) { const { packedAt: t, importedFromPack: n, ...r } = e; return r; }
async function yt(e, t, n) { const r = await e.get(n.kind, n.id), i = await F0({ kind: n.kind, prev: r, next: n.next, id: n.id, deviceId: n.deviceId, now: n.now, ...n.kind === "transaction" ? { extra: { fieldSources: n.fieldSources ?? r?.fieldSources ?? {} } } : {} }); return i ? (t.put.push({ kind: n.kind, record: i.record }), t.revisions.push(i.node), i.record) : r && n.kind === "transaction" && n.fieldSources ? (t.put.push({ kind: n.kind, record: { ...r, fieldSources: n.fieldSources } }), { ...r, fieldSources: n.fieldSources }) : null; }
const Z0 = "00000000-0000-4000-8000-000000000001", K0 = { baseCurrency: "CNY", region: "CN", ocrLanguage: "zh-Hans", confirmGroupMode: "day", confirmDayMode: "receiptDate", lastPackExportAt: null, onboardingDone: !1, exportedAtVersion: 0 };
class W0 {
    db;
    store;
    settings;
    listeners = new Set;
    constructor(t) { this.db = new M0(t), this.store = new L0(this.db); }
    async init() { const t = await this.db.settings.toArray(), n = Object.fromEntries(t.map(i => [i.key, i.value])), r = { ...K0, ...n, deviceId: n.deviceId ?? Ct(), bookId: Z0 }; return n.deviceId || await this.db.settings.put({ key: "deviceId", value: r.deviceId }), this.settings = r, this; }
    async set(t, n) { this.settings = { ...this.settings, [t]: n }, await this.db.settings.put({ key: t, value: n }), this.emit(); }
    subscribe(t) { return this.listeners.add(t), () => this.listeners.delete(t); }
    emit() { for (const t of this.listeners)
        t(); }
}
const H0 = $t(["pending", "needs_review", "confirmed"]), V0 = wt({ country: z0.nullable(), city: Ye().nullable(), address: Ye().nullable() }), Sd = wt({ bookId: qt, merchant: Ye().nullable(), location: V0, date: Xo.nullable(), time: T0.nullable(), currency: Qr.nullable(), total: rr.nullable(), tax: rr.nullable(), category: Ye().nullable(), tags: wn(Ye()), paymentMethod: Ye().nullable(), receiptNumber: Ye().nullable(), notes: Ye(), reviewStatus: H0 });
Object.keys(Sd.shape);
const na = $t(["merchant", "location", "date", "time", "currency", "total", "tax", "category", "paymentMethod", "receiptNumber"]), Y0 = t0("kind", [wt({ kind: Lr("manual"), at: rn }), wt({ kind: Lr("candidate"), candidateId: qt, confirmed: gd(), at: rn }), wt({ kind: Lr("book_default"), at: rn }), wt({ kind: Lr("import"), source: $t(["zip", "xlsx"]), at: rn })]), G0 = Os.extend(Sd.shape).extend({ fieldSources: a0(na, Y0) });
function _u(e, t) { const n = e.fieldSources[t]; return n ? !(n.kind === "manual" || n.kind === "import" || n.kind === "candidate" && n.confirmed) : !0; }
const ra = e => e.normalize("NFKC").toLowerCase().replace(/\s+/g, "");
function q0(e, t) { const n = [...ra(e)], r = [...ra(t)]; if (!n.length && !r.length)
    return 1; let i = Array.from({ length: r.length + 1 }, (s, o) => o); for (let s = 1; s <= n.length; s++) {
    const o = [s];
    for (let a = 1; a <= r.length; a++)
        o[a] = Math.min(i[a] + 1, o[a - 1] + 1, i[a - 1] + (n[s - 1] === r[a - 1] ? 0 : 1));
    i = o;
} return 1 - i[r.length] / Math.max(n.length, r.length); }
function J0(e, t, n = {}) { const r = n.maxOverlap ?? 12, i = n.minLineSim ?? .8, s = n.maxEdgeSkip ?? 1, o = n.minOverlapChars ?? 8; let a = { overlap: 0, skippedA: 0, skippedB: 0, score: 0 }; for (let c = 0; c <= s; c++)
    for (let d = 0; d <= s; d++) {
        const f = e.slice(0, e.length - c), p = t.slice(d);
        for (let g = Math.min(r, f.length, p.length); g >= 1; g--) {
            let m = !0, b = 0, y = 0;
            for (let k = 0; k < g; k++) {
                const S = q0(f[f.length - g + k], p[k]);
                if (S < i) {
                    m = !1;
                    break;
                }
                b += S, y += ra(p[k]).length;
            }
            if (!m || y < o)
                continue;
            const w = b / g;
            (g > a.overlap || g === a.overlap && (c + d < a.skippedA + a.skippedB || c + d === a.skippedA + a.skippedB && w > a.score)) && (a = { overlap: g, skippedA: c, skippedB: d, score: w });
            break;
        }
    } return a; }
function X0(e, t = {}) { const n = { lines: [], seams: [], warnings: [] }; return e.forEach((r, i) => { let s = 0; if (i > 0) {
    const o = e[i - 1].map(c => c.text), a = J0(o, r.map(c => c.text), t);
    if (n.seams.push({ after: i - 1, ...a }), a.overlap === 0)
        n.warnings.push(`第 ${i} 段与第 ${i + 1} 段之间没有找到重叠行：可能漏拍或重复，请人工核对。`);
    else {
        a.skippedA > 0 && n.lines.splice(n.lines.length - a.skippedA, a.skippedA);
        for (let c = 0; c < a.overlap; c++) {
            const d = n.lines[n.lines.length - a.overlap + c], f = r[a.skippedB + c];
            (f.confidence ?? -1) > (d.confidence ?? -1) && Object.assign(d, f, { segment: i, index: a.skippedB + c });
        }
        s = a.skippedB + a.overlap;
    }
} for (let o = s; o < r.length; o++)
    n.lines.push({ ...r[o], segment: i, index: o }); }), n; }
function Q0(e) { const t = e.filter(r => r.polygon?.length).map(r => { const i = r.polygon.map(o => o.y), s = r.polygon.map(o => o.x); return { l: r, cy: (Math.min(...i) + Math.max(...i)) / 2, h: Math.max(...i) - Math.min(...i), x: Math.min(...s) }; }).sort((r, i) => r.cy - i.cy), n = []; for (const r of t) {
    const i = n[n.length - 1];
    i && Math.abs(r.cy - i[0].cy) < Math.max(r.h, i[0].h) * .5 ? i.push(r) : n.push([r]);
} return n.map(r => { r.sort((s, o) => s.x - o.x); const i = r.map(s => s.l.confidence).filter(s => s !== null); return { text: r.map(s => s.l.text).join(" "), confidence: i.length ? Math.min(...i) : null }; }); }
const e_ = /^\s*['’]?\d{2,4}\s*[\/.\-年]\s*\d{1,2}\s*[\/.\-月]\s*\d{1,2}\s*日?\s*(\d{1,2}\s*[:：]\s*\d{2}(\s*[:：]\s*\d{2})?)?\s*(AM|PM)?\s*$/i;
function bu(e) { if (!e_.test(e.text))
    return !1; const t = e.polygon.map(d => d.y), n = e.polygon.map(d => d.x), r = Math.min(...t), i = Math.max(...t), s = Math.min(...n), o = Math.max(...n), a = i > .88 || r < .12, c = o > .85 || s < .15; return a && c; }
const t_ = /(欢迎|歡迎|光临|光臨|welcome|thank|receipt|invoice|小票|收据|收據|发票|發票|签购单|簽購單|结账单|tel|電話|电话|地址|address|www\.|http|收银|收銀|单号|單號|日期|date|时间|時間|台号|桌号|会员|會員|^no\.?\s|交易|交易类型|商户存根|持卡人存根|customer copy|merchant copy)/i;
function n_(e) { for (let t = 0; t < Math.min(e.length, 40); t++) {
    if (!/(商户名称|商戶名稱|商户名|merchant name)/i.test(e[t]))
        continue;
    const n = e[t].replace(/(商户名称|商戶名稱|商户名)?\s*[（(]?\s*merchant name\s*[)）]?|商户名称|商戶名稱|商户名/gi, "").replace(/^[\s:：]+|[\s:：]+$/g, "");
    if (n.length >= 2)
        return { value: n, lineIndex: t };
    const r = e[t + 1]?.trim();
    if (r && r.length >= 2 && !/[:：]$/.test(r))
        return { value: r, lineIndex: t + 1 };
} for (let t = 0; t < Math.min(e.length, 6); t++) {
    const n = e[t].trim(), r = [...n].filter(s => /\p{L}/u.test(s)).length, i = [...n].filter(s => /\d/.test(s)).length;
    if (!(r < 2 || i > r) && !t_.test(n))
        return { value: n.replace(/\s{2,}/g, " "), lineIndex: t };
} return null; }
const Id = 1600;
function Gi(e, t) { if (typeof OffscreenCanvas < "u")
    return new OffscreenCanvas(e, t); const n = document.createElement("canvas"); return n.width = e, n.height = t, n; }
function qi(e) { const t = e.getContext("2d", { willReadFrequently: !0 }); if (!t)
    throw new Error("浏览器不支持 Canvas 2D"); return t; }
async function Ad(e, t = "image/jpeg", n = .9) { return "convertToBlob" in e ? e.convertToBlob({ type: t, quality: n }) : new Promise((r, i) => e.toBlob(s => s ? r(s) : i(new Error("图片编码失败")), t, n)); }
function Ed(e, t, n, r = 12) { let i = 0; for (let b = 0; b < e.length; b++)
    i += e[b]; const s = i / e.length * .75, o = [], a = [], c = Math.max(1, Math.floor(Math.sqrt(t * n / 6e4))); for (let b = 0; b < n; b += c)
    for (let y = 0; y < t; y += c)
        e[b * t + y] < s && (o.push(y - t / 2), a.push(b - n / 2)); if (o.length < 200)
    return { angle: 0, gain: 0 }; const d = Math.ceil(Math.hypot(t, n)), f = b => { const y = b * Math.PI / 180, w = Math.sin(y), _ = Math.cos(y), k = new Float64Array(d + 2); for (let C = 0; C < o.length; C++) {
    const T = Math.round(a[C] * _ - o[C] * w + d / 2);
    T >= 0 && T < k.length && (k[T] += 1);
} let S = 0; for (let C = 0; C < k.length; C++)
    S += k[C] * k[C]; return S; }, p = f(0); let g = 0, m = p; for (let b = -r; b <= r; b += .5) {
    const y = f(b);
    y > m && ([g, m] = [b, y]);
} for (let b = g - .5; b <= g + .5; b += .1) {
    const y = f(b);
    y > m && ([g, m] = [b, y]);
} return { angle: Math.round(g * 10) / 10, gain: p > 0 ? m / p - 1 : 0 }; }
function Bi(e, t) { const n = new Array(9).fill(0); for (let r = 0; r < 3; r++)
    for (let i = 0; i < 3; i++)
        for (let s = 0; s < 3; s++)
            n[r * 3 + i] += e[r * 3 + s] * t[s * 3 + i]; return n; }
async function Cd(e, t = {}) { const n = [], r = await createImageBitmap(e), i = r.width, s = r.height, o = t.longSide ?? Id, a = Math.min(1, o / Math.max(i, s)), c = Math.max(1, Math.round(i * a)), d = Math.max(1, Math.round(s * a)), f = Gi(c, d); qi(f).drawImage(r, 0, 0, c, d), r.close(), a < 1 && n.push(`缩图 ${i}×${s} → ${c}×${d}`); let g = 0; if (t.deskew !== !1) {
    const k = Math.min(1, 700 / Math.max(c, d)), S = Math.max(1, Math.round(c * k)), C = Math.max(1, Math.round(d * k)), T = Gi(S, C), D = qi(T);
    D.drawImage(f, 0, 0, S, C);
    const L = D.getImageData(0, 0, S, C).data, W = new Uint8Array(S * C);
    for (let M = 0; M < W.length; M++)
        W[M] = (L[M * 4] * 299 + L[M * 4 + 1] * 587 + L[M * 4 + 2] * 114) / 1e3;
    const j = Ed(W, S, C);
    Math.abs(j.angle) >= .5 && j.gain > .03 && (g = j.angle);
} let m = f, b = c, y = d, w = [1, 0, 0, 0, 1, 0, 0, 0, 1]; if (g !== 0) {
    const k = -g * Math.PI / 180, S = Math.cos(k), C = Math.sin(k);
    b = Math.ceil(Math.abs(c * S) + Math.abs(d * C)), y = Math.ceil(Math.abs(c * C) + Math.abs(d * S)), m = Gi(b, y);
    const T = qi(m);
    T.fillStyle = "#ffffff", T.fillRect(0, 0, b, y), T.translate(b / 2, y / 2), T.rotate(k), T.drawImage(f, -c / 2, -d / 2), n.push(`纠偏 ${g > 0 ? "+" : ""}${g}°`);
    const D = [b, 0, 0, 0, y, 0, 0, 0, 1], L = [1, 0, -b / 2, 0, 1, -y / 2, 0, 0, 1], W = [S, C, 0, -C, S, 0, 0, 0, 1], j = [1, 0, c / 2, 0, 1, d / 2, 0, 0, 1], M = [1 / c, 0, 0, 0, 1 / d, 0, 0, 0, 1];
    w = Bi(M, Bi(j, Bi(W, Bi(L, D))));
} return { blob: await Ad(m), width: b, height: y, sourceWidth: i, sourceHeight: s, angleDeg: g, scale: a, toOriginal: w, notes: n }; }
async function Od(e, t = 320) { const n = await createImageBitmap(e), r = Math.min(1, t / Math.max(n.width, n.height)), i = Math.max(1, Math.round(n.width * r)), s = Math.max(1, Math.round(n.height * r)), o = Gi(i, s); qi(o).drawImage(n, 0, 0, i, s); const a = n.width, c = n.height; return n.close(), { blob: await Ad(o, "image/jpeg", .75), width: a, height: c }; }
const r_ = Object.freeze(Object.defineProperty({ __proto__: null, TARGET_LONG_SIDE: Id, estimateSkew: Ed, makeThumbnail: Od, preprocess: Cd }, Symbol.toStringTag, { value: "Module" })), i_ = "modulepreload", s_ = function (e, t) { return new URL(e, t).href; }, wu = {}, Sn = function (t, n, r) { let i = Promise.resolve(); if (n && n.length > 0) {
    let d = function (f) { return Promise.all(f.map(p => Promise.resolve(p).then(g => ({ status: "fulfilled", value: g }), g => ({ status: "rejected", reason: g })))); };
    const o = document.getElementsByTagName("link"), a = document.querySelector("meta[property=csp-nonce]"), c = a?.nonce || a?.getAttribute("nonce");
    i = d(n.map(f => { if (f = s_(f, r), f in wu)
        return; wu[f] = !0; const p = f.endsWith(".css"), g = p ? '[rel="stylesheet"]' : ""; if (r)
        for (let b = o.length - 1; b >= 0; b--) {
            const y = o[b];
            if (y.href === f && (!p || y.rel === "stylesheet"))
                return;
        }
    else if (document.querySelector(`link[href="${f}"]${g}`))
        return; const m = document.createElement("link"); if (m.rel = p ? "stylesheet" : i_, p || (m.as = "script"), m.crossOrigin = "", m.href = f, c && m.setAttribute("nonce", c), document.head.appendChild(m), p)
        return new Promise((b, y) => { m.addEventListener("load", b), m.addEventListener("error", () => y(new Error(`Unable to preload CSS for ${f}`))); }); }));
} function s(o) { const a = new Event("vite:preloadError", { cancelable: !0 }); if (a.payload = o, window.dispatchEvent(a), !a.defaultPrevented)
    throw o; } return i.then(o => { for (const a of o || [])
    a.status === "rejected" && s(a.reason); return t().catch(s); }); };
class cn extends Error {
    code;
    engineId;
    constructor(t, n, r, i) { super(r, i), this.name = "OcrError", this.code = t, this.engineId = n; }
}
const o_ = [{ path: "ocr/ort/ort-wasm-simd-threaded.mjs", pack: "paddle", type: "text/javascript", parts: [{ pkg: "onnxruntime-web", ver: "1.31.1", file: "dist/ort-wasm-simd-threaded.mjs", size: 24738, sha256: "30ed0b5cd1182ede931fea448afb567d4dc705ec957af09f108a2be5f770dac3" }] }, { path: "ocr/ort/ort-wasm-simd-threaded.wasm", pack: "paddle", type: "application/wasm", parts: [{ pkg: "onnxruntime-web", ver: "1.31.1", file: "dist/ort-wasm-simd-threaded.wasm", size: 14848852, sha256: "4b884c203b0fa48d057be3332c65513ff85aa3c5bddd6946acc0fab7ecda001d" }] }, { path: "ocr/paddle/PP-OCRv5_mobile_det.tar", pack: "paddle", type: "application/x-tar", parts: [{ pkg: "pdfmarkdown-ppocrv5-models", ver: "1.0.0", file: "detection/PP-OCRv5_mobile_det_infer.ort", size: 4896928, sha256: "30acfc4e21f2a23669d01a75aaeb92190f96874613108a0f7086bed264420abc" }], build: "paddle-det" }, { path: "ocr/paddle/PP-OCRv5_mobile_rec.tar", pack: "paddle", type: "application/x-tar", parts: [{ pkg: "pdfmarkdown-ppocrv5-models", ver: "1.0.0", file: "recognition/PP-OCRv5_mobile_rec_infer.onnx", size: 16559278, sha256: "d253c3cbee6e507828a5271a30ab0ec8ae7c2a99d0cc8e6f844fe380809d22b3" }, { pkg: "pdfmarkdown-ppocrv5-models", ver: "1.0.0", file: "recognition/ppocrv5_dict.txt", size: 74014, sha256: "9dfc80c50b6cb07399a47a7cf25d11db475fb4ad0e1fc96b2eff6467c8166ff3" }], build: "paddle-rec" }, { path: "ocr/tess-js/worker.min.js", pack: "tess", type: "text/javascript", parts: [{ pkg: "tesseract.js", ver: "7.0.0", file: "dist/worker.min.js", size: 111307, sha256: "576b7df7e3393e137e51849357c9adb53fe7ac1bb69bfa06cf3d61520f182c6d" }] }, { path: "ocr/tess-core/tesseract-core-lstm.wasm.js", pack: "tess", type: "text/javascript", parts: [{ pkg: "tesseract.js-core", ver: "7.0.0", file: "tesseract-core-lstm.wasm.js", size: 3896484, sha256: "eef5f8b2f8e20e150680b20adaec4a60babafee3adbe8a94583c81fee46e8680" }] }, { path: "ocr/tess-core/tesseract-core-simd-lstm.wasm.js", pack: "tess", type: "text/javascript", parts: [{ pkg: "tesseract.js-core", ver: "7.0.0", file: "tesseract-core-simd-lstm.wasm.js", size: 3899472, sha256: "c58b46a4c796c0b8afccf77591d5b875b6896b45d402bbce8caa6f5362447b38" }] }, { path: "ocr/tess-core/tesseract-core-relaxedsimd-lstm.wasm.js", pack: "tess", type: "text/javascript", parts: [{ pkg: "tesseract.js-core", ver: "7.0.0", file: "tesseract-core-relaxedsimd-lstm.wasm.js", size: 3905767, sha256: "861a536cf9ef8e63cb644d57bab39c388f37f7d6b6f60024b741c5f6b39a59b3" }] }, { path: "ocr/tess-lang/kor.traineddata.gz", pack: "tess", type: "application/gzip", parts: [{ pkg: "@tesseract.js-data/kor", ver: "1.0.0", file: "4.0.0_best_int/kor.traineddata.gz", size: 1572336, sha256: "78c21276ab14c9bb734d83be1055d9fe5469a4e7e977c51ad385be5737e61126" }] }, { path: "ocr/tess-lang/tha.traineddata.gz", pack: "tess", type: "application/gzip", parts: [{ pkg: "@tesseract.js-data/tha", ver: "1.0.0", file: "4.0.0_best_int/tha.traineddata.gz", size: 896631, sha256: "4550a5505184d1b79cf10416d5b19e643001d95411d5e717954dd26feef3ae74" }] }, { path: "ocr/tess-lang/vie.traineddata.gz", pack: "tess", type: "application/gzip", parts: [{ pkg: "@tesseract.js-data/vie", ver: "1.0.0", file: "4.0.0_best_int/vie.traineddata.gz", size: 1423003, sha256: "2284f610f262a1b19ec8df9f196b9ff6ce38ddb4a66329e998941df4b8961c8d" }] }, { path: "ocr/tess-lang/rus.traineddata.gz", pack: "tess", type: "application/gzip", parts: [{ pkg: "@tesseract.js-data/rus", ver: "1.0.0", file: "4.0.0_best_int/rus.traineddata.gz", size: 2679598, sha256: "f51f5edc992249ff9b70a227b22f242dfa47b2b1bbc7ae0ea74908640c101f6a" }] }, { path: "ocr/tess-lang/ell.traineddata.gz", pack: "tess", type: "application/gzip", parts: [{ pkg: "@tesseract.js-data/ell", ver: "1.0.0", file: "4.0.0_best_int/ell.traineddata.gz", size: 1324749, sha256: "e8a293abb398ec479176c1575aef24e2bacb0611c713f3fa996f97f0cd996fb3" }] }], a_ = { assets: o_ }, Da = a_.assets;
function c_(e) { return Da.filter(t => t.pack === e).flatMap(t => t.parts).reduce((t, n) => t + n.size, 0); }
const Rd = [{ name: "npmmirror", url: e => `https://registry.npmmirror.com/${e.pkg}/${e.ver}/files/${e.file}` }, { name: "jsdelivr", url: e => `https://cdn.jsdelivr.net/npm/${e.pkg}@${e.ver}/${e.file}` }, { name: "unpkg", url: e => `https://unpkg.com/${e.pkg}@${e.ver}/${e.file}` }], u_ = "ocr-parts-v1";
async function ku(e) { const t = await crypto.subtle.digest("SHA-256", e); return Array.from(new Uint8Array(t), n => n.toString(16).padStart(2, "0")).join(""); }
async function l_(e, t, n) { if (!e.body) {
    const c = new Uint8Array(await e.arrayBuffer());
    return n(c.length), c;
} const r = e.body.getReader(), i = []; let s = 0; for (;;) {
    const { done: c, value: d } = await r.read();
    if (c)
        break;
    if (i.push(d), s += d.length, n(d.length), s > t * 2 + 1e6)
        throw new Error("文件比预期大太多");
} const o = new Uint8Array(s); let a = 0; for (const c of i)
    o.set(c, a), a += c.length; return o; }
const xu = e => `https://ocr-parts.invalid/${e.pkg}@${e.ver}/${e.file}`;
let d_ = null;
function f_() { return d_ ??= (async () => { try {
    if (typeof caches > "u")
        throw new Error("no caches");
    const e = await caches.open(u_);
    return { async get(t) { const n = await e.match(t); return n ? new Uint8Array(await n.arrayBuffer()) : null; }, async put(t, n) { await e.put(t, new Response(n)); } };
}
catch {
    if (typeof indexedDB > "u")
        return null;
    const e = await new Promise((n, r) => { const i = indexedDB.open("ra-ocr-parts", 1); i.onupgradeneeded = () => i.result.createObjectStore("p"), i.onsuccess = () => n(i.result), i.onerror = () => r(i.error); }).catch(() => null);
    if (!e)
        return null;
    const t = (n, r) => new Promise((i, s) => { const o = r(e.transaction("p", n).objectStore("p")); o.onsuccess = () => i(o.result), o.onerror = () => s(o.error); });
    return { async get(n) { const r = await t("readonly", i => i.get(n)); return r instanceof Uint8Array ? r : r instanceof ArrayBuffer ? new Uint8Array(r) : null; }, async put(n, r) { await t("readwrite", i => i.put(r, n)); } };
} })(); }
async function Su(e, t, n = {}) { const r = await f_(), i = await r?.get(xu(e)).catch(() => null); if (i) {
    const a = i;
    if (await ku(a) === e.sha256)
        return t(a.length), a;
} const s = [], o = [...n.localUrl ? [{ name: "local", u: n.localUrl }] : [], ...Rd.map(a => ({ name: a.name, u: a.url(e) }))]; for (const { name: a, u: c } of o) {
    let d = 0;
    try {
        const f = await fetch(c, { mode: "cors", credentials: "omit", cache: "no-store" });
        if (!f.ok)
            throw new Error(`HTTP ${f.status}`);
        const p = await l_(f, e.size, g => { d += g, t(g); });
        if (p.length !== e.size || await ku(p) !== e.sha256)
            throw new Error("校验值不符");
        return await r?.put(xu(e), p).catch(() => { }), p;
    }
    catch (f) {
        d && t(-d), s.push(`${a}: ${f.message}`);
    }
} throw new Error(`下载 ${e.file} 失败（${s.join("；")}）`); }
function h_(e, t) { const n = new Uint8Array(512), r = new TextEncoder, i = (a, c, d) => n.set(r.encode(a).slice(0, d), c), s = (a, c) => a.toString(8).padStart(c - 1, "0") + "\0"; i(e, 0, 100), i(s(420, 8), 100, 8), i(s(0, 8), 108, 8), i(s(0, 8), 116, 8), i(s(t, 12), 124, 12), i(s(0, 12), 136, 12), i("        ", 148, 8), i("0", 156, 1), i("ustar\0", 257, 6), i("00", 263, 2); let o = 0; for (const a of n)
    o += a; return i(o.toString(8).padStart(6, "0") + "\0 ", 148, 8), n; }
function Iu(e) { const t = []; for (const s of e) {
    t.push(h_(s.name, s.data.length), s.data);
    const o = (512 - s.data.length % 512) % 512;
    o && t.push(new Uint8Array(o));
} t.push(new Uint8Array(1024)); const n = t.reduce((s, o) => s + o.length, 0), r = new Uint8Array(n); let i = 0; for (const s of t)
    r.set(s, i), i += s.length; return r; }
const p_ = `Global:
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
function m_(e) {
    const t = new TextDecoder().decode(e).split(`
`).map(n => n.replace(/\r$/, "")).filter(n => n !== "");
    return JSON.stringify({ Global: { model_name: "PP-OCRv5_mobile_rec" }, PreProcess: { transform_ops: [{ RecResizeImg: { image_shape: [3, 48, 320] } }] }, PostProcess: { name: "CTCLabelDecode", character_dict: t } });
}
async function g_(e, t, n) { if (!e.build)
    return Su(e.parts[0], t, { localUrl: n ? n + e.path : null }); if (n)
    try {
        const s = await fetch(n + e.path, { cache: "no-store" });
        if (s.ok) {
            const o = new Uint8Array(await s.arrayBuffer());
            if (o.length > 1024)
                return t(e.parts.reduce((a, c) => a + c.size, 0)), o;
        }
    }
    catch { } const r = []; for (const s of e.parts)
    r.push(await Su(s, t)); const i = new TextEncoder; return e.build === "paddle-det" ? Iu([{ name: "PP-OCRv5_mobile_det/inference.onnx", data: r[0] }, { name: "PP-OCRv5_mobile_det/inference.yml", data: i.encode(p_) }]) : Iu([{ name: "PP-OCRv5_mobile_rec/inference.onnx", data: r[0] }, { name: "PP-OCRv5_mobile_rec/inference.yml", data: i.encode(m_(r[1])) }]); }
const Td = new Map, ti = new Set, ia = new Set;
let ni = null;
function $a() { for (const e of ia)
    e(); }
function zd(e) { return ia.add(e), () => ia.delete(e); }
function v_(e) { let t = 0, n = !1; for (const r of Da)
    r.pack === e && (t += Td.get(r.path) ?? 0, ti.has(r.path) && (n = !0)); return { pack: e, loaded: t, total: c_(e), active: n, error: ni?.pack === e ? ni.message : null }; }
function cs(e, t, n) { Td.set(e, t), n ? ti.delete(e) : ti.add(e), $a(); }
typeof navigator < "u" && "serviceWorker" in navigator && navigator.serviceWorker.addEventListener("message", e => { const t = e.data; t?.type === "asset-progress" ? (ni = null, cs(t.path, t.loaded, !1)) : t?.type === "asset-done" ? cs(t.path, t.total, !0) : t?.type === "asset-error" && (ti.delete(t.path), ni = { pack: t.pack, message: t.message ?? "下载失败" }, $a()); });
const Ao = new Map;
async function y_(e) { const t = new URL(e, document.baseURI).href; if (navigator.serviceWorker?.controller)
    return t; const n = Da.find(i => i.path === e); if (!n)
    return t; let r = Ao.get(e); return r || (r = (async () => { let i = 0; try {
    const s = location.protocol === "file:" ? null : new URL("./", document.baseURI).href, o = await g_(n, a => { i += a, cs(e, i, !1); }, s);
    return cs(e, n.parts.reduce((a, c) => a + c.size, 0), !0), URL.createObjectURL(new Blob([o], { type: n.type }));
}
catch (s) {
    throw ti.delete(e), ni = { pack: n.pack, message: s.message }, $a(), Ao.delete(e), s;
} })(), Ao.set(e, r)), r; }
function __() { return !!navigator.serviceWorker?.controller || location.protocol !== "file:"; }
const us = ["zh-Hans", "zh-Hant", "ja", "en", "de", "fr", "es", "it", "pt", "nl"], b_ = 12e4;
class w_ {
    id = "paddleocr-js";
    runner = null;
    idle = null;
    async capabilities() { const t = typeof WebAssembly == "object"; return { available: t, installedLanguages: t ? us : [], supportedLanguages: us, offlineReady: t, maxConcurrency: 1, acceptedMimeTypes: ["image/jpeg", "image/png", "image/webp"] }; }
    init() { return this.runner || (this.runner = (async () => { const { PaddleOCR: t } = await Sn(async () => { const { PaddleOCR: c } = await import("./dist-CFvouG0d.js"); return { PaddleOCR: c }; }, [], import.meta.url), n = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 2) : 1, [r, i, s, o] = await Promise.all(["ocr/ort/ort-wasm-simd-threaded.mjs", "ocr/ort/ort-wasm-simd-threaded.wasm", "ocr/paddle/PP-OCRv5_mobile_det.tar", "ocr/paddle/PP-OCRv5_mobile_rec.tar"].map(y_)); return await t.create({ ortOptions: { backend: "wasm", numThreads: n, simd: !0, wasmPaths: { mjs: r, wasm: i } }, textDetectionModelName: "PP-OCRv5_mobile_det", textDetectionModelAsset: { url: s }, textRecognitionModelName: "PP-OCRv5_mobile_rec", textRecognitionModelAsset: { url: o }, textDetLimitType: "max", textDetLimitSideLen: 1024, worker: !1 }); })().catch(t => { throw this.runner = null, new cn("engine_unavailable", this.id, `PaddleOCR 初始化失败：${t.message}`, { cause: t }); })), this.runner; }
    async recognize(t, n) {
        this.idle && clearTimeout(this.idle), n.onProgress?.(.05);
        const r = await this.init();
        if (n.signal?.aborted)
            throw new cn("aborted", this.id, "已取消");
        n.onProgress?.(.3);
        let i;
        try {
            [i] = await r.predict(t, { textDetLimitType: "max", textDetLimitSideLen: 1024 });
        }
        catch (d) {
            const f = d.message ?? String(d);
            throw new cn(/memory|allocation/i.test(f) ? "out_of_memory" : "internal", this.id, `识别失败：${f}`, { cause: d });
        }
        finally {
            this.idle = setTimeout(() => { this.dispose(); }, b_);
        }
        if (n.onProgress?.(1), !i)
            throw new cn("internal", this.id, "引擎没有返回结果");
        const s = i.image.width, o = i.image.height, a = d => Math.min(1, Math.max(0, d)), c = i.items.map((d, f) => ({ id: `p${f}`, text: d.text, polygon: d.poly.map(p => { const [g, m] = Array.isArray(p) ? p : [p.x, p.y]; return { x: a(g / s), y: a(m / o) }; }), confidence: d.score, level: "line", parentId: null }));
        return { engineId: this.id, engineVersion: "0.4.2", modelVersion: "PP-OCRv5_mobile", imageWidth: s, imageHeight: o, rawText: c.map(d => d.text).join(`
`), detectedLanguages: [], confidenceScale: { kind: "unit_interval", description: "PaddleOCR rec score, 0–1" }, blocks: c, warnings: [] };
    }
    async dispose() { const t = this.runner; if (this.runner = null, t)
        try {
            await (await t).dispose?.();
        }
        catch { } }
}
const sa = { ko: "kor", th: "tha", vi: "vie", ru: "rus", el: "ell" };
function Eo(e) { return new URL(e, document.baseURI).href; }
class k_ {
    id = "tesseract-js";
    worker = null;
    langs = "";
    async capabilities() { const t = Object.keys(sa); return { available: typeof WebAssembly == "object", installedLanguages: t, supportedLanguages: t, offlineReady: !0, maxConcurrency: 1, acceptedMimeTypes: ["image/jpeg", "image/png", "image/webp"] }; }
    async get(t) { const n = t.join("+"); this.worker || (this.langs = n, this.worker = (async () => await (await Sn(() => import("./index-4Pd57STs.js").then(s => s.i), [], import.meta.url)).createWorker(t, 1, { workerPath: Eo("ocr/tess-js/worker.min.js"), corePath: Eo("ocr/tess-core/"), langPath: Eo("ocr/tess-lang"), gzip: !0, cacheMethod: "none", workerBlobURL: !1 }))().catch(i => { throw this.worker = null, new cn("engine_unavailable", this.id, `Tesseract 初始化失败：${i.message}`, { cause: i }); })); const r = await this.worker; return this.langs !== n && (await r.reinitialize(t, 1), this.langs = n), r; }
    async recognize(t, n) { const r = n.languages.map(p => sa[p.split("-")[0]]).filter(p => !!p); if (!__())
        throw new cn("engine_unavailable", this.id, "单文件版暂不支持这种文字，请用网址版"); if (!r.length)
        throw new cn("language_not_installed", this.id, `没有这些语言的语言包：${n.languages.join(", ")}`); n.onProgress?.(.1); const i = await this.get(r), s = await createImageBitmap(t), o = s.width, a = s.height; s.close(); let c; try {
        ({ data: c } = await i.recognize(t, {}, { text: !0, blocks: !0 }));
    }
    catch (p) {
        throw new cn("internal", this.id, `识别失败：${p.message}`, { cause: p });
    } n.onProgress?.(1); const d = [], f = (p, g) => Math.min(1, Math.max(0, p / g)); for (const p of c.blocks ?? [])
        for (const g of p.paragraphs)
            for (const m of g.lines) {
                const b = m.text.trim();
                if (!b)
                    continue;
                const { x0: y, y0: w, x1: _, y1: k } = m.bbox;
                d.push({ id: `t${d.length}`, text: b, polygon: [{ x: f(y, o), y: f(w, a) }, { x: f(_, o), y: f(w, a) }, { x: f(_, o), y: f(k, a) }, { x: f(y, o), y: f(k, a) }], confidence: m.confidence, level: "line", parentId: null });
            } return { engineId: this.id, engineVersion: "7.0.0", modelVersion: "4.0.0_best_int", imageWidth: o, imageHeight: a, rawText: c.text, detectedLanguages: [], confidenceScale: { kind: "percent", description: "Tesseract line confidence, 0–100" }, blocks: d, warnings: [] }; }
    async dispose() { const t = this.worker; this.worker = null, t && await (await t).terminate().catch(() => { }); }
}
const x_ = [{ tag: "zh-Hans", label: "中文（简体/繁体）、日文、英文、西欧文字", engine: "paddle" }, { tag: "ko", label: "韩文", engine: "tesseract" }, { tag: "th", label: "泰文", engine: "tesseract" }, { tag: "vi", label: "越南文", engine: "tesseract" }, { tag: "ru", label: "俄文", engine: "tesseract" }, { tag: "el", label: "希腊文", engine: "tesseract" }];
let S_ = null, I_ = null;
function A_(e) { const t = e.split("-")[0]; if (t in sa)
    return I_ ??= new k_; if (us.includes(e) || us.some(n => n.split("-")[0] === t))
    return S_ ??= new w_; throw new Error(`没有安装 ${e} 的识别模型，请手工录入`); }
const E_ = [[1632, 1641], [1776, 1785], [2406, 2415], [3664, 3673], [3792, 3801], [4160, 4169], [6112, 6121]];
function ln(e) { let t = e.normalize("NFKC"); return t = t.replace(/[٠-٩۰-۹०-९๐-๙໐-໙၀-၉០-៩]/g, n => { const r = n.codePointAt(0); for (const [i] of E_)
    if (r >= i && r <= i + 9)
        return String(r - i); return n; }), t = t.replace(/[−‒–﹣－]/g, "-"), t; }
function ls(e) { return ln(e).toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").normalize("NFC").replace(/đ/g, "d").replace(/ς/g, "σ").replace(/ł/g, "l").replace(/ø/g, "o").replace(/ß/g, "ss"); }
function C_(e) { return /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Thai}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}]/u.test(e); }
function Na(e) { return e.replace(/(\d{4}\s*[-/.]\s*\d{1,2}\s*[-/.]\s*\d{2})(?=\d{1,2}\s*[:：.]\s*\d{2})/g, "$1 "); }
function ds(e) { return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
function O_(e) { return typeof e == "string" ? e.split(/\r?\n/).map(t => ({ text: t })) : e; }
const R_ = { AED: 2, ARS: 2, AUD: 2, BHD: 3, BND: 2, BRL: 2, CAD: 2, CHF: 2, CLP: 0, CNY: 2, COP: 2, CZK: 2, DKK: 2, EGP: 2, EUR: 2, GBP: 2, HKD: 2, HUF: 2, IDR: 2, ILS: 2, INR: 2, IQD: 3, ISK: 0, JOD: 3, JPY: 0, KHR: 2, KRW: 0, KWD: 3, LAK: 2, LKR: 2, LYD: 3, MOP: 2, MMK: 2, MXN: 2, MYR: 2, NOK: 2, NZD: 2, OMR: 3, PEN: 2, PHP: 2, PKR: 2, PLN: 2, PYG: 0, QAR: 2, RON: 2, RSD: 2, RUB: 2, SAR: 2, SEK: 2, SGD: 2, THB: 2, TND: 3, TRY: 2, TWD: 2, UAH: 2, UGX: 0, USD: 2, UYU: 2, VND: 0, XAF: 0, XOF: 0, XPF: 0, ZAR: 2, BGN: 2, GEL: 2, KZT: 2, MNT: 2, NPR: 2, BDT: 2, FJD: 2 }, T_ = [{ symbol: "US$", currencies: ["USD"] }, { symbol: "U$S", currencies: ["USD"] }, { symbol: "CA$", currencies: ["CAD"] }, { symbol: "C$", currencies: ["CAD"], note: "尼加拉瓜科多巴也写 C$，暂不考虑" }, { symbol: "AU$", currencies: ["AUD"] }, { symbol: "A$", currencies: ["AUD"] }, { symbol: "NZ$", currencies: ["NZD"] }, { symbol: "SG$", currencies: ["SGD"] }, { symbol: "S$", currencies: ["SGD"] }, { symbol: "HK$", currencies: ["HKD"] }, { symbol: "NT$", currencies: ["TWD"] }, { symbol: "MX$", currencies: ["MXN"] }, { symbol: "MOP$", currencies: ["MOP"] }, { symbol: "R$", currencies: ["BRL"] }, { symbol: "$", currencies: ["USD", "CAD", "AUD", "NZD", "SGD", "HKD", "TWD", "MXN", "ARS", "CLP", "COP", "UYU", "FJD", "BND"], ambiguous: !0 }, { symbol: "¥", currencies: ["CNY", "JPY"], ambiguous: !0, note: "NFKC 已把全角 ￥ 统一为 ¥" }, { symbol: "円", currencies: ["JPY"] }, { symbol: "元", currencies: ["CNY", "TWD", "HKD", "MOP"], ambiguous: !0, note: "台湾、港澳中文也用“元”；默认偏向 CNY 仅在地区/账本支持时" }, { symbol: "RMB", currencies: ["CNY"] }, { symbol: "人民币", currencies: ["CNY"] }, { symbol: "€", currencies: ["EUR"] }, { symbol: "EURO", currencies: ["EUR"] }, { symbol: "Euro", currencies: ["EUR"] }, { symbol: "£", currencies: ["GBP"], note: "埃及等也用 £，暂视为 GBP；遇 E£ 另判" }, { symbol: "E£", currencies: ["EGP"] }, { symbol: "₩", currencies: ["KRW"] }, { symbol: "원", currencies: ["KRW"] }, { symbol: "฿", currencies: ["THB"] }, { symbol: "บาท", currencies: ["THB"] }, { symbol: "₫", currencies: ["VND"] }, { symbol: "đ", currencies: ["VND"], suffixOnly: !0 }, { symbol: "VNĐ", currencies: ["VND"] }, { symbol: "₱", currencies: ["PHP"] }, { symbol: "₹", currencies: ["INR"] }, { symbol: "₽", currencies: ["RUB"] }, { symbol: "руб", currencies: ["RUB"] }, { symbol: "₴", currencies: ["UAH"] }, { symbol: "грн", currencies: ["UAH"] }, { symbol: "zł", currencies: ["PLN"] }, { symbol: "Kč", currencies: ["CZK"] }, { symbol: "Ft", currencies: ["HUF"], suffixOnly: !0 }, { symbol: "lei", currencies: ["RON"], suffixOnly: !0 }, { symbol: "RM", currencies: ["MYR"], prefixOnly: !0 }, { symbol: "Rp", currencies: ["IDR"], prefixOnly: !0 }, { symbol: "₺", currencies: ["TRY"] }, { symbol: "₪", currencies: ["ILS"] }, { symbol: "៛", currencies: ["KHR"] }, { symbol: "₭", currencies: ["LAK"] }, { symbol: "kr", currencies: ["SEK", "NOK", "DKK", "ISK"], ambiguous: !0 }, { symbol: "Fr.", currencies: ["CHF"], prefixOnly: !0 }], z_ = { CN: "CNY", JP: "JPY", KR: "KRW", TW: "TWD", HK: "HKD", MO: "MOP", US: "USD", CA: "CAD", AU: "AUD", NZ: "NZD", SG: "SGD", MX: "MXN", AR: "ARS", CL: "CLP", CO: "COP", UY: "UYU", BR: "BRL", PE: "PEN", FJ: "FJD", BN: "BND", TH: "THB", VN: "VND", MY: "MYR", ID: "IDR", PH: "PHP", KH: "KHR", LA: "LAK", MM: "MMK", IN: "INR", LK: "LKR", NP: "NPR", BD: "BDT", PK: "PKR", GB: "GBP", IE: "EUR", FR: "EUR", DE: "EUR", NL: "EUR", BE: "EUR", LU: "EUR", IT: "EUR", ES: "EUR", PT: "EUR", AT: "EUR", FI: "EUR", GR: "EUR", SK: "EUR", SI: "EUR", EE: "EUR", LV: "EUR", LT: "EUR", HR: "EUR", MT: "EUR", CY: "EUR", CH: "CHF", LI: "CHF", SE: "SEK", NO: "NOK", DK: "DKK", IS: "ISK", PL: "PLN", CZ: "CZK", HU: "HUF", RO: "RON", BG: "BGN", RS: "RSD", RU: "RUB", UA: "UAH", TR: "TRY", GE: "GEL", KZ: "KZT", MN: "MNT", IL: "ILS", AE: "AED", SA: "SAR", QA: "QAR", KW: "KWD", BH: "BHD", OM: "OMR", JO: "JOD", EG: "EGP", TN: "TND", ZA: "ZAR" }, Ma = { decimals: R_, symbols: T_, regionCurrency: z_ }, Pd = Ma.decimals, P_ = Ma.regionCurrency, D_ = [...Ma.symbols].sort((e, t) => t.symbol.length - e.symbol.length), $_ = Object.keys(Pd), N_ = /[们这个发价收银应实优计额单费货积现务门]/u, M_ = new Set(["RMB", "人民币", "VNĐ", "EURO", "Euro"]);
function B_(e) { return e ? Pd[e] ?? null : null; }
function Au(e) { return e ? P_[e.toUpperCase()] ?? null : null; }
function fs(e) { const t = ln(e), n = new Array(t.length).fill(!1), r = [], i = (c, d) => { for (let f = c; f < c + d; f++)
    n[f] = !0; }, s = (c, d) => { for (let f = c; f < c + d; f++)
    if (n[f])
        return !1; return !0; }; for (const c of D_) {
    const d = ln(c.symbol), f = /\p{L}/u.test(d), p = /^[\p{Script=Latin}\p{Script=Cyrillic}.]+$/u.test(d), g = new RegExp(ds(d), "g");
    let m;
    for (; m = g.exec(t);) {
        const b = m.index, y = t.slice(Math.max(0, b - 2), b), w = t.slice(b + d.length, b + d.length + 2);
        if (!s(b, d.length) || p && (/\p{L}$/u.test(t.slice(0, b)) || /^\p{L}/u.test(t.slice(b + d.length))))
            continue;
        const _ = /\d\s?$/.test(y), k = /^\s?[-\d]/.test(w);
        c.prefixOnly && !k || c.suffixOnly && !_ || f && !M_.has(c.symbol) && !_ && !k || (i(b, d.length), r.push({ token: c.symbol, currencies: c.currencies, ambiguous: !!c.ambiguous, index: b, kind: "symbol" }));
    }
} const o = new RegExp(`(?<![A-Za-z])(${$_.join("|")})(?![A-Za-z])`, "g"); let a; for (; a = o.exec(t);)
    s(a.index, 3) && (i(a.index, 3), r.push({ token: a[1], currencies: [a[1]], ambiguous: !1, index: a.index, kind: "iso" })); return r.sort((c, d) => c.index - d.index); }
function Eu(e, t = {}) { const n = e.primaryText ? fs(e.primaryText) : [], r = fs(e.fullText), i = new Map, s = (C, T, D) => { const L = i.get(C) ?? { value: C, score: 0, reasons: [] }; L.score += T, L.reasons.includes(D) || L.reasons.push(D), i.set(C, L); }, o = () => [...i.values()].sort((C, T) => T.score - C.score), a = []; for (const [C, T, D] of [["primary", n, 100], ["full", r, 60]]) {
    const L = new Set(T.filter(W => !W.ambiguous).flatMap(W => W.currencies));
    for (const W of L)
        s(W, D, `explicit:${C}`);
    if (L.size === 1) {
        const W = [...L][0];
        return T.some(M => M.ambiguous && !M.currencies.includes(W)) ? { value: null, candidates: o(), needsReview: !0, reviewReasons: ["multiple-currencies"] } : { value: W, candidates: o(), needsReview: !1, reviewReasons: [] };
    }
    else if (L.size > 1)
        return a.push("multiple-currencies"), { value: null, candidates: o(), needsReview: !0, reviewReasons: a };
} const c = [...n, ...r].filter(C => C.ambiguous); if (c.length === 0) {
    const C = Au(t.region);
    C && s(C, 10, "region-default-no-evidence"), t.defaultCurrency && s(t.defaultCurrency, 20, "book-default-no-evidence");
    const T = t.defaultCurrency ?? C ?? null;
    return { value: null, suggested: T, candidates: o(), needsReview: !0, reviewReasons: [T ? "confirm-currency-no-evidence" : "no-currency-evidence"] };
} const d = c[0]; let f = new Set(d.currencies); for (const C of c.slice(1))
    f = new Set([...f].filter(T => C.currencies.includes(T))); if (f.size === 0)
    return a.push("multiple-currencies"), { value: null, candidates: o(), needsReview: !0, reviewReasons: a }; for (const C of f)
    s(C, 1, `symbol:${d.token}`); const p = t.defaultCurrency && f.has(t.defaultCurrency) ? t.defaultCurrency : null, g = Au(t.region), m = g && f.has(g) ? g : null; p && s(p, 40, "book-default"), m && s(m, 40, "region"); const b = ln(e.fullText), y = (t.language ?? "").toLowerCase(), w = /[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(b), _ = N_.test(b); let k = null; if (f.has("CNY") && _ && !w ? k = "CNY" : f.has("JPY") && f.has("CNY") && w && !_ && (k = "JPY"), k && s(k, 30, k === "JPY" ? "script:kana" : "script:simplified-chinese"), f.has("JPY") && y.startsWith("ja") && s("JPY", 5, "weak:language-ja"), f.has("CNY") && y.startsWith("zh") && s("CNY", 5, "weak:language-zh"), e.amountHasDecimals !== void 0 && f.has("JPY") && f.has("CNY") && (e.amountHasDecimals ? s("CNY", 3, "weak:amount-has-decimals") : s("JPY", 2, "weak:amount-integer")), p && m && p !== m)
    return { value: null, candidates: o(), needsReview: !0, reviewReasons: ["book-default-conflicts-region"] }; const S = p ?? m ?? k; if (S) {
    const C = k && S !== k;
    return { value: S, candidates: o(), needsReview: !!C, reviewReasons: C ? ["script-conflicts-hint"] : [] };
} return f.size === 1 ? { value: [...f][0], candidates: o(), needsReview: !1, reviewReasons: [] } : { value: null, candidates: o(), needsReview: !0, reviewReasons: [`ambiguous-symbol:${d.token}`] }; }
function Cu(e, t) { if (e.length === 1)
    return !0; const n = e[0], r = e.slice(1); return n.length < 1 || n.length > 3 || n.startsWith("0") && n.length > 1 ? !1 : r.every(i => i.length === 3) ? !0 : t && n.length <= 2 && r.length >= 2 ? r[r.length - 1].length === 3 && r.slice(0, -1).every(s => s.length === 2) : !1; }
function Co(e) { const t = e.replace(/^0+(?=\d)/, ""); return t === "" ? "0" : t; }
function j_(e, t = []) { const n = e.replace(/[  '’ ]/g, " ").trim(); if (!/^\d[\d., ]*$/.test(n) || /[., ]{2,}/.test(n) || /[., ]$/.test(n))
    return { value: null, alternatives: [], reviewReasons: ["unparseable-number"] }; const r = n.split(/([., ])/), i = r.filter((k, S) => S % 2 === 0), s = r.filter((k, S) => S % 2 === 1), o = { value: null, alternatives: [], reviewReasons: ["invalid-grouping"] }; if (s.length === 0)
    return { value: Co(n), alternatives: [], reviewReasons: [] }; const a = s.filter(k => k === ".").length, c = s.filter(k => k === ",").length, d = s[s.length - 1], f = k => { const S = n.lastIndexOf(k), C = n.slice(0, S), T = n.slice(S + 1), D = C.split(/[., ]/), L = new Set(C.match(/[., ]/g) ?? []); if (L.has(k))
    return null; const W = [...L].filter(j => j !== " "); return W.length > 1 || !Cu(D, W[0] === ",") ? null : `${Co(D.join(""))}.${T}`; }, p = () => { const k = new Set(s.filter(S => S !== " ")); return k.size > 1 || !Cu(i, k.has(",")) ? null : Co(i.join("")); }; if (a > 0 && c > 0) {
    if (d === " " || (d === "." ? a : c) !== 1)
        return o;
    const S = f(d);
    return S ? { value: S, alternatives: [], reviewReasons: [] } : o;
} if (a === 0 && c === 0) {
    const k = p();
    return k ? { value: k, alternatives: [], reviewReasons: [] } : o;
} const g = a > 0 ? "." : ","; if (a + c > 1 || d !== g) {
    const k = p();
    return k ? { value: k, alternatives: [], reviewReasons: [] } : o;
} const b = i[i.length - 1].length, y = s.includes(" "); if (b !== 3 || y) {
    const k = f(g);
    return k ? { value: k, alternatives: [], reviewReasons: [] } : o;
} const w = p(), _ = f(g); return t.length > 0 && !t.includes(3) ? w ? { value: w, alternatives: _ ? [_] : [], reviewReasons: [] } : o : t.length > 0 && t.every(k => k === 3) ? { value: null, alternatives: [_, w].filter(k => !!k), reviewReasons: ["ambiguous-separator-3-decimal-currency"] } : t.includes(3) ? { value: null, alternatives: [w, _].filter(k => !!k), reviewReasons: ["ambiguous-separator"] } : w ? { value: w, alternatives: _ ? [_] : [], reviewReasons: ["guess:thousands-separator-unknown-currency"] } : o; }
const Ou = /\d+(?:(?:[.,'’]|[   ](?=\d{3}(?!\d)))\d+)*/g, F_ = /^\s*(?:%|[:/]\d|-\d|年|月|日|時|时|分|秒|点|點|個|个|件|品|枚|本|名|位|개|년|월|일|번|pcs\b|pc\b|items?\b|x\b|×|kg\b|g\b|ml\b|l\b|cm\b|th\b|st\b|nd\b|rd\b|\.\d+\.\d)/iu, U_ = /(?:[/:]|\d-)$|(?:(?<!\p{L})x|[×@#№]|(?<!\p{L})(?:no|tel|fax|nr)\.?)\s*$/iu;
function L_(e, t = {}) { const n = ln(e), r = fs(n), i = []; let s; for (Ou.lastIndex = 0; s = Ou.exec(n);) {
    const o = s[0], a = s.index, c = a + o.length, d = n.slice(0, a), f = n.slice(c), p = r.find(M => { const Y = ln(M.token).length; return M.index + Y <= a && /^\s*$/.test(n.slice(M.index + Y, a)); }), g = r.find(M => M.index >= c && /^\s*$/.test(n.slice(c, M.index))), m = p ?? g;
    if (!p && /\p{L}$/u.test(d) || F_.test(f) && !g || U_.test(d) && !p || !m && /^\d{9,}$/.test(o) || /^\d{1,4}[.,]\d{1,2}[.,]\d{2,4}$/.test(o))
        continue;
    const b = p ? n.slice(0, p.index) : d;
    let y = /(?:^|[\s(])[-△▲]\s*$/u.test(b) || /[△▲]\s*$/u.test(b);
    const w = /\(\s*$/.test(b) && /^\s*(?:\p{Sc}|[A-Z]{3})?\s*\)/u.test(f), _ = g ? n.slice(g.index + ln(g.token).length) : f, k = /^\s*-(?!\d)/.test(_), S = /^\s*CR\b/i.test(_);
    y = y || w || k || S;
    const C = m ? m.currencies : t.currencies ?? [], T = [...new Set(C.map(M => B_(M)).filter(M => M !== null))], D = j_(o, T);
    if (D.reviewReasons.includes("invalid-grouping") || D.reviewReasons.includes("unparseable-number"))
        continue;
    const L = M => y && !/^0(\.0+)?$/.test(M) ? `-${M}` : M, W = D.value === null ? null : L(D.value), j = [...D.reviewReasons];
    if (W && T.length > 0) {
        const M = W.split(".")[1]?.length ?? 0;
        M > 0 && T.every(Y => M > Y) && j.push("decimals-exceed-currency");
    }
    i.push({ raw: o, start: a, end: c, value: W, alternatives: D.alternatives.map(L), negative: y, hasDecimals: (W ?? "").includes("."), currency: m, reviewReasons: j });
} return i; }
const Z_ = { YMD: ["CN", "JP", "KR", "TW", "HU", "LT", "MN", "KP", "IR"], MDY: ["US", "PH", "PR", "FM", "PW", "MH", "GU", "AS"], ambiguous: ["CA"] }, K_ = [{ id: "reiwa", names: ["令和", "R"], startYear: 2019, start: "2019-05-01", end: null }, { id: "heisei", names: ["平成", "H"], startYear: 1989, start: "1989-01-08", end: "2019-04-30" }, { id: "showa", names: ["昭和", "S"], startYear: 1926, start: "1926-12-25", end: "1989-01-07" }], W_ = 543, H_ = 1911, V_ = { en: { january: 1, jan: 1, february: 2, feb: 2, march: 3, mar: 3, april: 4, apr: 4, may: 5, june: 6, jun: 6, july: 7, jul: 7, august: 8, aug: 8, september: 9, sept: 9, sep: 9, october: 10, oct: 10, november: 11, nov: 11, december: 12, dec: 12 }, fr: { janvier: 1, janv: 1, fevrier: 2, fevr: 2, fev: 2, mars: 3, avril: 4, avr: 4, mai: 5, juin: 6, juillet: 7, juil: 7, aout: 8, septembre: 9, octobre: 10, novembre: 11, decembre: 12 }, de: { januar: 1, janner: 1, februar: 2, marz: 3, maerz: 3, mrz: 3, april: 4, mai: 5, juni: 6, juli: 7, august: 8, september: 9, oktober: 10, okt: 10, november: 11, dezember: 12, dez: 12 }, es: { enero: 1, ene: 1, febrero: 2, marzo: 3, abril: 4, abr: 4, mayo: 5, junio: 6, julio: 7, agosto: 8, ago: 8, septiembre: 9, setiembre: 9, set: 9, octubre: 10, noviembre: 11, diciembre: 12, dic: 12 }, it: { gennaio: 1, gen: 1, febbraio: 2, marzo: 3, aprile: 4, maggio: 5, mag: 5, giugno: 6, giu: 6, luglio: 7, lug: 7, agosto: 8, settembre: 9, ottobre: 10, ott: 10, novembre: 11, dicembre: 12 }, pt: { janeiro: 1, fevereiro: 2, marco: 3, abril: 4, maio: 5, junho: 6, julho: 7, agosto: 8, setembro: 9, outubro: 10, out: 10, novembro: 11, dezembro: 12 }, nl: { januari: 1, februari: 2, maart: 3, mrt: 3, april: 4, mei: 5, juni: 6, juli: 7, augustus: 8, september: 9, oktober: 10, november: 11, december: 12 }, id: { januari: 1, februari: 2, maret: 3, april: 4, mei: 5, juni: 6, juli: 7, agustus: 8, agu: 8, ags: 8, september: 9, oktober: 10, november: 11, desember: 12, des: 12 }, ms: { januari: 1, februari: 2, mac: 3, april: 4, mei: 5, jun: 6, julai: 7, ogos: 8, september: 9, oktober: 10, november: 11, disember: 12, dis: 12 }, ru: { января: 1, янв: 1, февраля: 2, фев: 2, марта: 3, мар: 3, апреля: 4, апр: 4, мая: 5, июня: 6, июн: 6, июля: 7, июл: 7, августа: 8, авг: 8, сентября: 9, сен: 9, октября: 10, окт: 10, ноября: 11, ноя: 11, декабря: 12, дек: 12 }, uk: { січня: 1, лютого: 2, березня: 3, квітня: 4, травня: 5, червня: 6, липня: 7, серпня: 8, вересня: 9, жовтня: 10, листопада: 11, грудня: 12 }, pl: { stycznia: 1, lutego: 2, marca: 3, kwietnia: 4, maja: 5, czerwca: 6, lipca: 7, sierpnia: 8, wrzesnia: 9, pazdziernika: 10, listopada: 11, grudnia: 12 }, cs: { ledna: 1, unora: 2, brezna: 3, dubna: 4, kvetna: 5, cervna: 6, cervence: 7, srpna: 8, zari: 9, rijna: 10, listopadu: 11, prosince: 12 }, hu: { januar: 1, februar: 2, marcius: 3, aprilis: 4, majus: 5, junius: 6, julius: 7, augusztus: 8, szeptember: 9, oktober: 10, november: 11, december: 12 }, ro: { ianuarie: 1, februarie: 2, martie: 3, aprilie: 4, mai: 5, iunie: 6, iulie: 7, august: 8, septembrie: 9, octombrie: 10, noiembrie: 11, decembrie: 12 }, el: { ιανουαριου: 1, φεβρουαριου: 2, μαρτιου: 3, απριλιου: 4, μαιου: 5, ιουνιου: 6, ιουλιου: 7, αυγουστου: 8, σεπτεμβριου: 9, οκτωβριου: 10, νοεμβριου: 11, δεκεμβριου: 12 }, th: { "ม.ค.": 1, มกราคม: 1, "ก.พ.": 2, กุมภาพันธ์: 2, "มี.ค.": 3, มีนาคม: 3, "เม.ย.": 4, เมษายน: 4, "พ.ค.": 5, พฤษภาคม: 5, "มิ.ย.": 6, มิถุนายน: 6, "ก.ค.": 7, กรกฎาคม: 7, "ส.ค.": 8, สิงหาคม: 8, "ก.ย.": 9, กันยายน: 9, "ต.ค.": 10, ตุลาคม: 10, "พ.ย.": 11, พฤศจิกายน: 11, "ธ.ค.": 12, ธันวาคม: 12 } }, Y_ = ["date", "datum", "fecha", "data", "date/heure", "日付", "日期", "日時", "取引日", "利用日", "交易日期", "开票日期", "開票日期", "날짜", "일자", "거래일시", "วันที่", "ngay", "tarikh", "tanggal", "tgl", "дата", "data sprzedazy", "datum prodeje", "kelt", "ημερομηνια", "订单时间", "交易时间", "消费时间", "下单时间", "结账时间", "开始时间", "日期时间", "日期/时间", "交易日期/时间", "date/time", "time", "訂單時間", "交易時間"], G_ = ["exp", "expiry", "expires", "valid until", "valid thru", "best before", "use by", "return by", "returns until", "有効期限", "賞味期限", "消費期限", "返品", "有效期", "保质期", "退货", "유효기간", "หมดอายุ", "gultig bis", "haltbar", "valable jusqu", "scadenza", "caducidad", "годен до", "срок", "wazne do", "platnost do", "next visit", "次回", "失效日期", "失效", "到期", "截止", "有效期至", "exp date", "expdate", "二维码有效期"], Gt = { regionDateOrder: Z_, eras: K_, buddhistOffset: W_, rocOffset: H_, months: V_, dateKeywords: Y_, negativeDateKeywords: G_ }, q_ = JSON.parse(`{"en":[["grand total","grandTotal"],["total amount due","grandTotal"],["total due","grandTotal"],["amount due","grandTotal"],["balance due","grandTotal"],["amount payable","grandTotal"],["total payable","grandTotal"],["total to pay","grandTotal"],["to pay","grandTotal"],["total","total"],["total amount","total"],["net total","total","guess"],["ttl","total"],["amount","weakTotal"],["balance","weakTotal"],["purchase","weakTotal","guess"],["sale","weakTotal","guess,strict"],["subtotal","subtotal"],["sub total","subtotal"],["tax","tax"],["sales tax","tax"],["total tax","tax"],["tax total","tax"],["vat","tax"],["vat amount","tax"],["gst","tax"],["hst","tax"],["pst","tax"],["qst","tax"],["incl. vat","taxIncluded"],["incl vat","taxIncluded"],["vat included","taxIncluded"],["includes gst","taxIncluded"],["total includes gst","taxIncluded"],["incl. tax","taxIncluded"],["vatable sales","taxBase"],["vat-exempt sales","taxBase"],["vat exempt sales","taxBase"],["zero-rated sales","taxBase"],["zero rated sales","taxBase"],["net amount","taxBase","guess"],["cash","tendered"],["cash tendered","tendered"],["tendered","tendered"],["amount tendered","tendered"],["amount paid","tendered","guess"],["change","change"],["change due","change"],["your change","change"],["discount","discount"],["savings","discount"],["total savings","discount"],["you saved","discount"],["coupon","discount"],["promo","discount"],["total discount","discount"],["points","points"],["tip","tip"],["gratuity","tip"],["service charge","serviceCharge"],["svc chg","serviceCharge"],["svc charge","serviceCharge"],["rounding","rounding"],["rounding adj","rounding"],["round off","rounding"],["visa","payment"],["mastercard","payment"],["amex","payment"],["credit card","payment"],["debit","payment"],["card payment","payment"],["eftpos","payment"],["unionpay","payment"],["items","itemCount"],["total items","itemCount"],["item count","itemCount"],["no. of items","itemCount"],["number of items","itemCount"],["qty","itemCount"],["total qty","itemCount"]],"zh-Hans":[["合计","total"],["总计","total"],["总额","total"],["总金额","total"],["合计金额","total"],["价税合计","grandTotal"],["应收","grandTotal"],["应收金额","grandTotal"],["应付","grandTotal"],["应付金额","grandTotal"],["实付","grandTotal"],["实付金额","grandTotal"],["实际支付","grandTotal"],["支付金额","grandTotal","guess"],["金额","weakTotal"],["小计","subtotal"],["税额","tax"],["税金","tax"],["增值税","tax"],["不含税金额","taxBase"],["含税","taxIncluded","guess"],["实收","tendered","guess"],["实收金额","tendered","guess"],["现金","tendered","guess"],["收款","tendered","guess"],["找零","change"],["优惠","discount"],["折扣","discount"],["折让","discount"],["优惠券","discount"],["满减","discount"],["会员优惠","discount"],["积分","points"],["小费","tip"],["服务费","serviceCharge"],["抹零","rounding"],["微信支付","payment"],["微信","payment"],["支付宝","payment"],["银联","payment"],["银行卡","payment"],["信用卡","payment"],["云闪付","payment"],["数量","itemCount"],["件数","itemCount"],["商品数","itemCount"]],"zh-Hant":[["合計","total"],["總計","total"],["總額","total"],["總金額","total"],["合計金額","total"],["應收","grandTotal"],["應收金額","grandTotal"],["應付","grandTotal"],["應付金額","grandTotal"],["實付","grandTotal"],["實付金額","grandTotal"],["金額","weakTotal"],["小計","subtotal"],["稅額","tax"],["營業稅","tax"],["稅金","tax"],["未稅","taxBase","guess"],["含稅","taxIncluded","guess"],["實收","tendered","guess"],["現金","tendered","guess"],["找零","change"],["找贖","change"],["找續","change","guess"],["折扣","discount"],["優惠","discount"],["折讓","discount"],["積分","points"],["點數","points","guess"],["小費","tip"],["服務費","serviceCharge"],["加一","serviceCharge","guess"],["信用卡","payment"],["八達通","payment"],["悠遊卡","payment"],["一卡通","payment","guess"],["數量","itemCount"],["件數","itemCount"]],"ja":[["合計","total"],["合計金額","total"],["税込合計","total"],["お買上計","total"],["お買上合計","total"],["お買上げ合計","total"],["お買い上げ合計","total"],["お会計","total"],["御会計","total"],["総合計","grandTotal"],["お支払金額","grandTotal"],["お支払い金額","grandTotal"],["お支払額","grandTotal"],["お支払合計","grandTotal"],["ご請求額","grandTotal"],["ご請求金額","grandTotal"],["請求金額","grandTotal"],["ご利用金額","weakTotal"],["利用金額","weakTotal"],["金額","weakTotal"],["小計","subtotal"],["消費税","tax"],["消費税等","tax"],["外税","tax"],["外消費税","tax"],["消費税等合計","tax"],["内税","taxIncluded"],["内消費税","taxIncluded"],["内消費税等","taxIncluded"],["(内税","taxIncluded"],["うち消費税","taxIncluded"],["対象","taxBase"],["課税対象","taxBase"],["税抜","taxBase","guess"],["非課税","taxBase"],["お預り","tendered"],["お預かり","tendered"],["お預り金額","tendered"],["預り","tendered"],["預かり","tendered"],["預り金","tendered"],["現金","tendered","guess"],["お釣り","change"],["お釣","change"],["おつり","change"],["釣銭","change"],["釣り銭","change"],["お返し","change","guess"],["値引","discount"],["値引き","discount"],["割引","discount"],["クーポン","discount"],["ポイント利用","discount","guess"],["ポイント","points"],["チップ","tip"],["サービス料","serviceCharge"],["端数","rounding","guess"],["クレジット","payment"],["電子マネー","payment"],["交通系","payment"],["paypay","payment"],["quicpay","payment"],["id決済","payment","guess"],["点数","itemCount"],["買上点数","itemCount"],["お買上点数","itemCount"],["合計点数","itemCount"]],"ko":[["합계","total"],["총액","total"],["합계금액","total"],["총합계","grandTotal"],["총금액","total"],["결제금액","grandTotal"],["받을금액","grandTotal"],["청구금액","grandTotal"],["결제 금액","grandTotal"],["금액","weakTotal"],["판매금액","weakTotal","guess"],["소계","subtotal"],["부가세","tax"],["부가가치세","tax"],["과세물품가액","taxBase"],["과세물품","taxBase"],["면세물품","taxBase"],["공급가액","taxBase"],["받은금액","tendered"],["현금","tendered","guess"],["거스름돈","change"],["잔돈","change"],["거스름","change"],["할인","discount"],["쿠폰","discount"],["포인트","points"],["봉사료","serviceCharge"],["팁","tip","guess"],["신용카드","payment"],["카드","payment"],["체크카드","payment"],["수량","itemCount"]],"th":[["รวมทั้งสิ้น","grandTotal"],["ยอดสุทธิ","grandTotal"],["สุทธิ","grandTotal"],["ยอดชำระ","grandTotal"],["ยอดที่ต้องชำระ","grandTotal","guess"],["ยอดรวม","total"],["รวมเงิน","total"],["รวม","total","guess"],["จำนวนเงิน","weakTotal"],["รวมย่อย","subtotal","guess"],["ภาษีมูลค่าเพิ่ม","tax"],["ภาษี","tax"],["มูลค่าสินค้า","taxBase","guess"],["ยอดก่อนภาษี","taxBase","guess"],["เงินสด","tendered"],["รับเงิน","tendered"],["เงินทอน","change"],["ทอน","change"],["ส่วนลด","discount"],["คะแนน","points"],["ค่าบริการ","serviceCharge"],["ทิป","tip","guess"],["บัตรเครดิต","payment"],["จำนวน","itemCount","guess"]],"vi":[["tổng cộng","grandTotal"],["tổng thanh toán","grandTotal"],["tổng tiền thanh toán","grandTotal"],["tổng tiền","total"],["thanh toán","weakTotal"],["thành tiền","weakTotal"],["tạm tính","subtotal"],["cộng tiền hàng","subtotal","guess"],["thuế gtgt","tax"],["thuế vat","tax"],["tiền thuế","tax"],["tiền khách đưa","tendered"],["khách đưa","tendered"],["tiền mặt","tendered"],["khách trả","tendered","guess"],["tiền thối","change"],["tiền thừa","change"],["trả lại","change"],["tiền trả lại","change"],["tiền thối lại","change"],["giảm giá","discount"],["chiết khấu","discount"],["phí dịch vụ","serviceCharge"],["phí phục vụ","serviceCharge"],["số lượng","itemCount"]],"ms":[["jumlah besar","grandTotal"],["jumlah keseluruhan","grandTotal"],["jumlah perlu dibayar","grandTotal","guess"],["jumlah","total"],["jumlah kecil","subtotal"],["cukai","tax"],["sst","tax"],["cukai jualan","tax"],["cukai perkhidmatan","tax"],["tunai","tendered"],["wang tunai","tendered"],["baki","change"],["wang baki","change"],["pulangan","change","guess"],["diskaun","discount"],["pembundaran","rounding"],["pelarasan pembundaran","rounding"],["caj perkhidmatan","serviceCharge"],["mata ganjaran","points","guess"]],"id":[["total bayar","grandTotal"],["total belanja","total"],["total harga","total"],["jumlah bayar","grandTotal","guess"],["harus dibayar","grandTotal","guess"],["pajak","tax"],["ppn","tax"],["pb1","tax"],["pajak restoran","tax"],["dpp","taxBase"],["tunai","tendered"],["bayar","tendered","guess"],["kembali","change"],["kembalian","change"],["diskon","discount"],["potongan","discount"],["hemat","discount","guess"],["biaya layanan","serviceCharge"],["poin","points"],["pembulatan","rounding"]],"fil":[["kabuuan","total"],["kabuuang halaga","total","guess"],["sukli","change"],["bayad","tendered","guess"]],"fr":[["total ttc","grandTotal"],["montant ttc","grandTotal"],["net a payer","grandTotal"],["a payer","grandTotal"],["total a payer","grandTotal"],["montant du","grandTotal","guess"],["total","total"],["montant","weakTotal"],["sous total","subtotal"],["sous-total","subtotal"],["total ht","taxBase"],["montant ht","taxBase"],["tva","tax"],["total tva","tax"],["montant tva","tax"],["dont tva","taxIncluded"],["especes","tendered"],["rendu","change"],["rendu monnaie","change"],["monnaie rendue","change"],["a rendre","change"],["monnaie","change","guess,strict"],["remise","discount"],["reduction","discount"],["pourboire","tip"],["frais de service","serviceCharge"],["carte bancaire","payment"],["cb","payment","strict"],["sans contact","payment","guess"],["nombre d'articles","itemCount"],["nb articles","itemCount"],["arrondi","rounding"]],"de":[["gesamtbetrag","grandTotal"],["endsumme","grandTotal"],["zu zahlen","grandTotal"],["zahlbetrag","grandTotal"],["rechnungsbetrag","grandTotal"],["summe","total"],["gesamt","total"],["gesamtsumme","total"],["betrag","weakTotal"],["brutto","weakTotal"],["zwischensumme","subtotal"],["mwst","tax"],["mwst.","tax"],["ust","tax"],["mehrwertsteuer","tax"],["enth. mwst","taxIncluded"],["inkl. mwst","taxIncluded"],["enthaltene mwst","taxIncluded"],["netto","taxBase"],["gegeben","tendered"],["bar","tendered","strict"],["bar gegeben","tendered"],["ruckgeld","change"],["zuruck","change"],["wechselgeld","change"],["rabatt","discount"],["nachlass","discount"],["trinkgeld","tip"],["rundung","rounding"],["ec-karte","payment"],["girocard","payment"],["kartenzahlung","payment"],["karte","payment","strict"],["anzahl artikel","itemCount"]],"nl":[["te betalen","grandTotal"],["totaal te betalen","grandTotal"],["totaal","total"],["bedrag","weakTotal"],["subtotaal","subtotal"],["btw","tax"],["totaal btw","tax"],["contant","tendered"],["wisselgeld","change"],["terug","change","strict"],["korting","discount"],["fooi","tip"],["pin","payment","guess,strict"],["pinnen","payment"],["aantal artikelen","itemCount"],["afronding","rounding"]],"it":[["totale complessivo","grandTotal"],["da pagare","grandTotal"],["totale","total"],["totale euro","total"],["importo","weakTotal"],["subtotale","subtotal"],["iva","tax"],["di cui iva","taxIncluded"],["imponibile","taxBase"],["contanti","tendered"],["contante","tendered"],["importo pagato","tendered","guess"],["resto","change"],["sconto","discount"],["mancia","tip"],["coperto","serviceCharge"],["servizio","serviceCharge","guess"],["pagamento elettronico","payment"],["carta","payment","strict"],["n. pezzi","itemCount"],["pezzi","itemCount"],["arrotondamento","rounding"]],"es":[["total a pagar","grandTotal"],["importe total","total"],["total","total"],["importe","weakTotal"],["subtotal","subtotal"],["iva","tax"],["base imponible","taxBase"],["iva incluido","taxIncluded"],["efectivo","tendered"],["entregado","tendered"],["cambio","change"],["su cambio","change"],["vuelto","change"],["devolucion","change","guess"],["descuento","discount"],["propina","tip"],["tarjeta","payment"],["articulos","itemCount"],["redondeo","rounding"]],"pt":[["total a pagar","grandTotal"],["valor a pagar","grandTotal"],["valor total","total"],["total","total"],["subtotal","subtotal"],["iva","tax"],["valor recebido","tendered","guess"],["valor pago","tendered","guess"],["dinheiro","tendered"],["troco","change"],["desconto","discount"],["gorjeta","tip"],["taxa de servico","serviceCharge"],["cartao","payment"],["qtd. itens","itemCount"],["qtd itens","itemCount"]],"ru":[["итого к оплате","grandTotal"],["к оплате","grandTotal"],["итого","total"],["итог","total"],["всего","total"],["сумма","weakTotal"],["подытог","subtotal"],["промежуточный итог","subtotal"],["ндс","tax"],["сумма ндс","tax"],["в т.ч. ндс","taxIncluded"],["в том числе ндс","taxIncluded"],["наличными","tendered"],["наличные","tendered"],["получено","tendered"],["сдача","change"],["скидка","discount"],["чаевые","tip"],["бонусы","points"],["безналичными","payment"],["карта","payment","strict"],["электронными","payment"]],"uk":[["до сплати","grandTotal"],["сума до сплати","grandTotal"],["разом","total"],["всього","total"],["сума","weakTotal"],["пдв","tax"],["готівка","tendered"],["готівкою","tendered"],["решта","change"],["знижка","discount"],["чайові","tip"],["картка","payment"],["безготівкова","payment"],["заокруглення","rounding"]],"pl":[["do zaplaty","grandTotal"],["suma pln","total"],["suma","total"],["razem","total"],["ptu","tax"],["suma ptu","tax"],["kwota ptu","tax"],["sprzedaz opodatkowana","taxBase"],["gotowka","tendered"],["zaplacono","tendered","guess"],["reszta","change"],["rabat","discount"],["napiwek","tip"],["karta","payment","strict"]],"cs":[["celkem k uhrade","grandTotal"],["k uhrade","grandTotal"],["k zaplaceni","grandTotal"],["celkem","total"],["mezisoucet","subtotal"],["dph","tax"],["zaklad","taxBase"],["hotove","tendered"],["hotovost","tendered"],["vraceno","change"],["vratit","change"],["sleva","discount"],["spropitne","tip"],["zaokrouhleni","rounding"],["platebni karta","payment"]],"hu":[["vegosszeg","grandTotal"],["fizetendo","grandTotal"],["osszesen","total"],["osszeg","weakTotal"],["reszosszeg","subtotal"],["afa","tax"],["keszpenz","tendered"],["visszajaro","change"],["kedvezmeny","discount"],["borravalo","tip"],["szervizdij","serviceCharge"],["kerekites","rounding"],["bankkartya","payment"]],"ro":[["total de plata","grandTotal"],["de plata","grandTotal"],["total","total"],["subtotal","subtotal"],["tva","tax"],["total tva","tax"],["numerar","tendered"],["rest","change","strict"],["reducere","discount"],["bacsis","tip"],["card","payment","strict"]],"el":[["γενικο συνολο","grandTotal"],["πληρωτεο","grandTotal"],["πληρωτεο ποσο","grandTotal"],["συνολο","total"],["ποσο","weakTotal"],["μερικο συνολο","subtotal"],["φπα","tax"],["μετρητα","tendered"],["ρεστα","change"],["εκπτωση","discount"],["φιλοδωρημα","tip"],["καρτα","payment"]],"km":[["សរុប","total","guess"],["សរុបរួម","grandTotal","guess"],["ប្រាក់អាប់","change","guess"],["អាករលើតម្លៃបន្ថែម","tax","guess"],["បញ្ចុះតម្លៃ","discount","guess"],["ប្រាក់ទទួល","tendered","guess"]],"lo":[["ລວມ","total","guess"],["ລວມທັງໝົດ","grandTotal","guess"],["ເງິນທອນ","change","guess"],["ອາກອນ","tax","guess"],["ສ່ວນຫຼຸດ","discount","guess"],["ຮັບເງິນ","tendered","guess"]],"my":[["စုစုပေါင်း","total","guess"],["ပြန်အမ်းငွေ","change","guess"],["အခွန်","tax","guess"],["လျှော့ဈေး","discount","guess"]]}`), J_ = { languages: q_ };
function Dd(e) { const t = new Set, n = []; for (const r of e) {
    const i = ls(r.term).trim(), s = `${i}|${r.role}|${r.strict ? r.lang : ""}`;
    if (t.has(s))
        continue;
    t.add(s);
    const o = C_(i) ? "spaceless" : "word", a = o === "spaceless" ? ds(i.replace(/\s+/g, "")) : i.split(/[\s-]+/).map(ds).join("[\\s\\-]*"), c = o === "spaceless" ? new RegExp(a, "gu") : new RegExp(`(?<![\\p{L}\\p{N}])${a}(?![\\p{L}])`, "gu");
    n.push({ entry: r, folded: i, mode: o, re: c });
} return n.sort((r, i) => i.folded.replace(/\s/g, "").length - r.folded.replace(/\s/g, "").length), { entries: e, match(r, i) { const s = ls(r), o = { spaceless: s.replace(/\s+/g, ""), word: s.replace(/\s+/g, " ") }, a = { spaceless: new Array(o.spaceless.length).fill(!1), word: new Array(o.word.length).fill(!1) }, c = (i ?? "").toLowerCase(), d = []; for (const f of n) {
        if (f.entry.strict && !(c && (c.startsWith(f.entry.lang.toLowerCase()) || f.entry.lang.toLowerCase().startsWith(c))))
            continue;
        const p = o[f.mode], g = a[f.mode];
        f.re.lastIndex = 0;
        let m;
        for (; m = f.re.exec(p);) {
            const b = m.index, y = b + m[0].length;
            let w = !0;
            for (let _ = b; _ < y; _++)
                if (g[_]) {
                    w = !1;
                    break;
                }
            if (w) {
                for (let _ = b; _ < y; _++)
                    g[_] = !0;
                d.push({ entry: f.entry, position: b, mode: f.mode });
            }
        }
    } return d; } }; }
function X_() { const e = []; for (const [t, n] of Object.entries(J_.languages))
    for (const [r = "", i = "", s = ""] of n) {
        const o = s.split(",");
        e.push({ term: r, role: i, lang: t, guess: o.includes("guess"), strict: o.includes("strict") });
    } return e; }
const Q_ = X_(), eb = Dd(Q_), Rs = new Map;
for (const e of Gt.regionDateOrder.YMD)
    Rs.set(e, "YMD");
for (const e of Gt.regionDateOrder.MDY)
    Rs.set(e, "MDY");
for (const e of Gt.regionDateOrder.ambiguous)
    Rs.set(e, "ambiguous");
function tb(e) { if (!e)
    return null; const t = Rs.get(e.toUpperCase()); return t === "ambiguous" ? null : t ?? "DMY"; }
const Ba = new Map;
for (const e of Object.values(Gt.months))
    for (const [t, n] of Object.entries(e))
        Ba.set(ls(t), n);
const Oo = [...Ba.keys()].sort((e, t) => t.length - e.length).map(ds).join("|"), nb = Dd([...Gt.dateKeywords.map(e => ({ term: e, role: "date", lang: "*", guess: !1, strict: !1 })), ...Gt.negativeDateKeywords.map(e => ({ term: e, role: "notDate", lang: "*", guess: !1, strict: !1 }))]);
function Vr(e, t = 2) { return String(e).padStart(t, "0"); }
function ja(e, t, n) { if (!Number.isInteger(e) || t < 1 || t > 12 || n < 1 || n > 31)
    return null; const r = new Date(Date.UTC(e, t - 1, n)); return r.getUTCFullYear() !== e || r.getUTCMonth() !== t - 1 || r.getUTCDate() !== n ? null : `${Vr(e, 4)}-${Vr(t)}-${Vr(n)}`; }
function rb(e, t) { const [n = 0, r = 1, i = 1] = e.split("-").map(Number); return new Date(Date.UTC(n, r - 1, i + t)).toISOString().slice(0, 10); }
function ib(e) { if (e.referenceDate && /^\d{4}-\d{2}-\d{2}$/.test(e.referenceDate)) {
    const [t = 0, n = 1, r = 1] = e.referenceDate.split("-").map(Number);
    return [ja(t - 20, n, Math.min(r, 28)), rb(e.referenceDate, 1)];
} return ["1970-01-01", "2100-12-31"]; }
function tn(e, t, n, r) { const [i, s] = ib(t), o = new Map, a = new Set; let c = 0; for (const g of e) {
    const m = ja(g.y, g.m, g.d);
    if (!m)
        continue;
    if (m < i || m > s) {
        c++;
        continue;
    }
    const b = [...r, ...g.reasons], y = 10 + (n && g.reasons.includes(`order:${n}`) ? 20 : 0), w = o.get(m);
    if (w) {
        w.score = Math.max(w.score, y);
        for (const _ of b)
            w.reasons.includes(_) || w.reasons.push(_);
    }
    else
        o.set(m, { value: m, score: y, reasons: b });
    g.review && a.add(g.review);
} const d = [...o.values()].sort((g, m) => m.score - g.score); if (d.length === 0)
    return { value: null, candidates: [], needsReview: !0, reviewReasons: [c ? "date-out-of-range" : "invalid-date"] }; const f = d[0], p = d[1]; return f ? p ? f.score > p.score ? (f.reasons.push("resolved-by-order"), t.dateOrder ? { value: f.value, candidates: d, needsReview: a.size > 0, reviewReasons: [...a] } : { value: null, suggested: f.value, candidates: d, needsReview: !0, reviewReasons: ["confirm-date-order-by-region", ...a] }) : { value: null, candidates: d, needsReview: !0, reviewReasons: ["ambiguous-date-order", ...a] } : { value: f.value, candidates: d, needsReview: a.size > 0, reviewReasons: [...a] } : { value: null, candidates: [], needsReview: !0, reviewReasons: ["invalid-date"] }; }
function Ro(e, t) { const n = [{ y: 2e3 + e, reason: "two-digit-year:CE" }]; return (t.region ?? "").toUpperCase() === "TH" && n.push({ y: 2500 + e - Gt.buddhistOffset, reason: "two-digit-year:BE" }), n; }
function ji(e) { return e >= 2400 ? { y: e - Gt.buddhistOffset, reason: "buddhist-era" } : { y: e }; }
function sb(e, t = {}, n) { const r = Na(ln(e)), i = new Array(r.length).fill(!1), s = [], o = t.dateOrder ?? tb(t.region), a = (t.region ?? "").toUpperCase() === "TW" || /民[國国]/.test(n ?? e), c = (w, _, k) => { for (let S = w; S < w + _; S++)
    if (i[S])
        return; for (let S = w; S < w + _; S++)
    i[S] = !0; s.push({ start: w, end: w + _, text: r.slice(w, w + _), field: k }); }, d = (w, _) => { w.lastIndex = 0; let k; for (; k = w.exec(r);) {
    const S = _(k);
    S && c(k.index, k[0].length, S);
} }; d(/(令和|平成|昭和|(?<![A-Za-z])[RHS](?=\s*\d))\s*(元|\d{1,2})\s*(?:年|[./-])\s*(\d{1,2})\s*(?:月|[./-])\s*(\d{1,2})(?!\d)\s*日?/g, w => { const _ = Gt.eras.find(W => W.names.includes(w[1])), k = w[2] === "元" ? 1 : Number(w[2]), S = _.startYear + k - 1, C = Number(w[3]), T = Number(w[4]), D = ja(S, C, T), L = { y: S, m: C, d: T, reasons: [`japanese-era:${_.id}`] }; return D && (D < _.start || _.end && D > _.end) && (L.review = "era-out-of-range"), tn([L], t, null, []); }), d(/民[國国]\s*(\d{2,3})\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日?/g, w => tn([{ y: Number(w[1]) + Gt.rocOffset, m: Number(w[2]), d: Number(w[3]), reasons: ["roc-era"] }], t, null, [])), d(/(?<!\d)(\d{2,4})\s*[年년]\s*(\d{1,2})\s*[月월]\s*(\d{1,2})(?!\d)\s*[日일]?/g, w => { const _ = w[1], k = Number(w[2]), S = Number(w[3]); if (_.length === 4) {
    const C = ji(Number(_));
    return tn([{ y: C.y, m: k, d: S, reasons: C.reason ? [C.reason] : ["cjk-ymd"] }], t, null, []);
} return _.length === 3 ? a ? tn([{ y: Number(_) + Gt.rocOffset, m: k, d: S, reasons: ["roc-era"] }], t, null, []) : null : tn([{ y: 2e3 + Number(_), m: k, d: S, reasons: ["two-digit-year:CE"], review: "two-digit-year" }], t, null, []); }), d(/(?<![\d.])(\d{4})([-/.])(\d{1,2})\2(\d{1,2})(?![\d])/g, w => { const _ = ji(Number(w[1])); return tn([{ y: _.y, m: Number(w[3]), d: Number(w[4]), reasons: [_.reason ?? "iso-like-ymd"] }], t, null, []); }), d(/(?<![\d.])(\d{1,2})([-/.])(\d{1,2})\2(\d{4})(?![\d])/g, w => { const _ = Number(w[1]), k = Number(w[3]), S = ji(Number(w[4])), C = S.reason ? [S.reason] : []; return tn([{ y: S.y, m: k, d: _, reasons: ["order:DMY", ...C] }, { y: S.y, m: _, d: k, reasons: ["order:MDY", ...C] }], t, o, []); }), d(/(?<![\d.])(\d{1,3})([-/.])(\d{1,2})\2(\d{1,2})(?![\d.])/g, w => { const [_, k, S] = [w[1], w[3], w[4]]; if (_.length === 3)
    return a ? tn([{ y: Number(_) + Gt.rocOffset, m: Number(k), d: Number(S), reasons: ["roc-era"] }], t, null, []) : null; const C = []; if (_.length === 2)
    for (const T of Ro(Number(_), t))
        C.push({ y: T.y, m: Number(k), d: Number(S), reasons: ["order:YMD", T.reason] }); if (S.length === 2)
    for (const T of Ro(Number(S), t))
        C.push({ y: T.y, m: Number(k), d: Number(_), reasons: ["order:DMY", T.reason] }), C.push({ y: T.y, m: Number(_), d: Number(k), reasons: ["order:MDY", T.reason] }); return C.length === 0 ? null : tn(C, t, o, []); }); const f = ls(r), p = new Set, g = (w, _, k) => { k.value && p.has(k.value) || (k.value && p.add(k.value), !(k.value && s.some(S => S.field.value === k.value)) && s.push({ start: w, end: w + _, text: f.slice(w, w + _), field: k })); }, m = (w, _) => { let k; for (; k = w.exec(f);) {
    const S = _(k), C = Ba.get(S.mon);
    if (!C)
        continue;
    const T = Number(S.d);
    let D;
    if (S.y.length === 4) {
        const L = ji(Number(S.y));
        D = [{ y: L.y, m: C, d: T, reasons: ["month-name", ...L.reason ? [L.reason] : []] }];
    }
    else
        D = Ro(Number(S.y), t).map(L => ({ y: L.y, m: C, d: T, reasons: ["month-name", L.reason] }));
    g(k.index, k[0].length, tn(D, t, null, []));
} }, b = "(?<![\\p{L}])", y = "(?![\\p{L}])"; m(new RegExp(`(?<!\\d)(\\d{1,2})(?:st|nd|rd|th|\\.)?[\\s\\-/]*(?:de\\s+)?${b}(${Oo})${y}\\.?[\\s,\\-/]*(?:de\\s+|del\\s+)?(\\d{4}|\\d{2})(?!\\d)`, "gu"), w => ({ d: w[1], mon: w[2], y: w[3] })), m(new RegExp(`${b}(${Oo})${y}\\.?\\s*(\\d{1,2})(?:st|nd|rd|th)?,?\\s+(\\d{4})(?!\\d)`, "gu"), w => ({ d: w[2], mon: w[1], y: w[3] })), m(new RegExp(`(?<!\\d)(\\d{4})\\.?\\s*${b}(${Oo})${y}\\.?\\s*(\\d{1,2})(?!\\d)`, "gu"), w => ({ d: w[3], mon: w[2], y: w[1] })); {
    const w = /ngay\s*(\d{1,2})\s*thang\s*(\d{1,2})\s*nam\s*(\d{4})/gu;
    let _;
    for (; _ = w.exec(f);)
        g(_.index, _[0].length, tn([{ y: Number(_[3]), m: Number(_[2]), d: Number(_[1]), reasons: ["vietnamese-words"] }], t, null, []));
} return s.sort((w, _) => w.start - _.start); }
function Ru(e) { const t = Na(ln(e)), n = /(午前|午後|上午|下午|오전|오후)?\s*(?<!\d)([01]?\d|2[0-3])\s*(?::\s*([0-5]\d)|[時时시]\s*([0-5]?\d))(?:\s*[:分분]\s*([0-5]\d))?(?!\d)\s*(?:分|분)?\s*(a\.?m\.?|p\.?m\.?)?/i.exec(t); if (!n)
    return null; let r = Number(n[2]); const i = Vr(Number(n[3] ?? n[4])), s = /午後|下午|오후/.test(n[1] ?? "") || /^p/i.test(n[6] ?? ""), o = /午前|上午|오전/.test(n[1] ?? "") || /^a/i.test(n[6] ?? ""); return s && r < 12 && (r += 12), o && r === 12 && (r = 0), `${Vr(r)}:${i}${n[5] ? `:${n[5]}` : ""}`; }
function ob(e, t = {}) {
    const n = e.map(f => f.text).join(`
`), r = [];
    let i = null;
    e.forEach((f, p) => { const g = Na(ln(f.text)), m = nb.match(g); let b = m.some(S => S.entry.role === "date"), y = m.some(S => S.entry.role === "notDate"); const w = i; i = (b || y) && !/\d/.test(g) ? { pos: b, neg: y } : null; const _ = sb(g, t, n); if (_.length === 0 || (w && !b && !y && ({ pos: b, neg: y } = w), y))
        return; const k = Ru(g.replace(/\d{1,4}[-/.年]\d{1,2}[-/.月]\d{1,4}/g, " ")); for (const S of _) {
        if (S.field.candidates.length === 0)
            continue;
        const C = 10 + (b ? 20 : 0) + (k ? 5 : 0);
        r.push({ match: S, score: C, source: { lineIndex: p, text: f.text, blockId: f.blockId }, time: k });
    } });
    const s = f => { if (!f?.time) {
        const p = e.map((m, b) => ({ t: Ru(m.text), i: b })).filter(m => m.t), g = p[0];
        return p.length === 1 && g?.t ? { value: g.t, candidates: [{ value: g.t, score: 5, reasons: ["only-time-on-receipt"] }], needsReview: !1, reviewReasons: [], source: { lineIndex: g.i, text: e[g.i].text } } : { value: null, candidates: [], needsReview: !1, reviewReasons: [] };
    } return { value: f.time, candidates: [{ value: f.time, score: 10, reasons: ["same-line-as-date"] }], needsReview: !1, reviewReasons: [], source: f.source }; };
    if (r.length === 0)
        return { date: { value: null, candidates: [], needsReview: !0, reviewReasons: ["no-date"] }, time: s() };
    r.sort((f, p) => p.score - f.score);
    const o = r[0], a = [];
    for (const f of r)
        for (const p of f.match.field.candidates)
            a.push({ ...p, score: p.score + f.score, source: f.source });
    a.sort((f, p) => p.score - f.score);
    const c = [];
    for (const f of a)
        c.some(p => p.value === f.value) || c.push(f);
    if (o.match.field.value === null)
        return { date: { value: null, suggested: o.match.field.suggested ?? null, candidates: c, needsReview: !0, reviewReasons: o.match.field.reviewReasons, source: o.source }, time: s(o) };
    const d = r.find(f => f.match.field.value !== o.match.field.value);
    return d && o.score - d.score < 10 ? { date: { value: null, candidates: c, needsReview: !0, reviewReasons: ["multiple-dates"], source: o.source }, time: s(o) } : { date: { ...o.match.field, candidates: c, source: o.source }, time: s(o) };
}
function ir(e) { if (!/^-?\d+(\.\d+)?$/.test(e))
    throw new Error(`not a decimal string: ${e}`); const t = e.startsWith("-"), n = t ? e.slice(1) : e, [r, i = ""] = n.split("."); return { n: BigInt(r + i) * (t ? -1n : 1n), scale: i.length }; }
function Fa(e, t) { const n = Math.max(e.scale, t.scale); return [e.n * 10n ** BigInt(n - e.scale), t.n * 10n ** BigInt(n - t.scale), n]; }
function $d(e, t) { const n = e < 0n; let r = (n ? -e : e).toString().padStart(t + 1, "0"), i = t > 0 ? `${r.slice(0, -t)}.${r.slice(-t)}` : r; return n && e !== 0n ? `-${i}` : i; }
function ab(e, t) { const [n, r] = Fa(ir(e), ir(t)); return n === r ? 0 : n < r ? -1 : 1; }
function Fi(e, t) { return ab(e, t) === 0; }
function cb(e, t) { const [n, r, i] = Fa(ir(e), ir(t)); return $d(n + r, i); }
function Tu(e, t) { const [n, r, i] = Fa(ir(e), ir(t)); return $d(n - r, i); }
function To(e) { return ir(e).n < 0n; }
const Nd = "guess:thousands-separator-unknown-currency", ub = ["itemCount"], zu = { grandTotal: 60, total: 50, weakTotal: 25, payment: 15 };
function lb(e, t = {}, n = []) { const r = e.map((i, s) => { const o = eb.match(i.text, t.language).sort((d, f) => d.position - f.position), a = o.map(d => d.entry.role); let c = o[0]?.entry.role ?? null; for (const d of ub)
    a.includes(d) && (c = d); return { index: s, text: i.text, blockId: i.blockId, roles: a, primaryRole: c, amounts: L_(i.text, { currencies: n }), guessKeywords: o.filter(d => d.entry.guess).map(d => d.entry.term) }; }); for (let i = 0; i < r.length - 1; i++) {
    const s = r[i], o = r[i + 1];
    s.primaryRole && s.amounts.length === 0 && o.roles.length === 0 && o.amounts.length > 0 && (s.amounts = o.amounts, s.amountFromLine = o.index);
} return r; }
function oa(e) { return e.amounts.length === 0 ? null : e.amounts[e.amounts.length - 1] ?? null; }
function er(e) { return { lineIndex: e.amountFromLine ?? e.index, text: e.text, blockId: e.blockId }; }
function vn(e, t) { const n = e.filter(a => a.primaryRole && t.includes(a.primaryRole)), r = [], i = new Set; for (const a of n) {
    const c = oa(a);
    if (!c)
        continue;
    if (c.value === null) {
        for (const f of c.alternatives)
            r.push({ value: f, score: 1, reasons: ["alternative-reading"], source: er(a) });
        c.reviewReasons.forEach(f => i.add(f));
        continue;
    }
    c.reviewReasons.forEach(f => i.add(f));
    const d = r.find(f => f.value === c.value);
    d ? d.score += 5 : r.push({ value: c.value, score: 10, reasons: [`keyword:${a.primaryRole}`], source: er(a) });
} r.sort((a, c) => c.score - a.score); const s = new Set(r.filter(a => a.score >= 10).map(a => a.value)), o = r[0]; return o ? s.size === 1 && i.size === 0 ? { value: o.value, candidates: r, needsReview: !1, reviewReasons: [], source: o.source } : s.size === 0 && r.length === 0 ? { value: null, candidates: [], needsReview: !1, reviewReasons: [] } : s.size === 1 ? i.has(Nd) ? { value: null, suggested: o.value, candidates: r, needsReview: !0, reviewReasons: [...i], source: o.source } : { value: o.value, candidates: r, needsReview: !0, reviewReasons: [...i], source: o.source } : { value: null, candidates: r, needsReview: !0, reviewReasons: [s.size > 1 ? "multiple-values" : "ambiguous-amount", ...i] } : { value: null, candidates: [], needsReview: i.size > 0, reviewReasons: [...i] }; }
function db(e, t = {}, n = []) { const r = lb(e, t, n), i = Math.max(r.length, 1), s = vn(r, ["subtotal"]), o = vn(r, ["tax"]), a = vn(r, ["taxIncluded"]), c = vn(r, ["tendered"]), d = vn(r, ["change"]), f = vn(r, ["discount"]), p = vn(r, ["tip"]), g = vn(r, ["serviceCharge"]), m = vn(r, ["rounding"]), b = r.filter(j => j.primaryRole === "payment").map(oa).filter(j => !!j?.value).map(j => j.value); let y, w = null; a.value !== null || a.candidates.length > 0 ? (y = a, w = !0, o.candidates.length > 0 && (y = { ...a, needsReview: !0, reviewReasons: [...a.reviewReasons, "both-included-and-excluded-tax"] })) : (y = o, w = null); const _ = new Map, k = [], S = new Set; let C = null; for (const j of r) {
    const M = j.primaryRole;
    if (!M || !(M in zu))
        continue;
    const Y = oa(j);
    if (!Y)
        continue;
    const N = new Set(j.amounts.filter(V => V.currency).map(V => V.currency.currencies.join("/"))), H = zu[M] + j.index / i * 5;
    if (M !== "payment" && N.size > 1) {
        S.add("dual-currency-total");
        for (const V of j.amounts)
            V.value && k.push({ value: V.value, score: H, reasons: [`keyword:${M}`, "dual-currency"], source: er(j) });
        continue;
    }
    if (Y.value === null) {
        Y.reviewReasons.forEach(V => S.add(V));
        for (const V of Y.alternatives)
            k.push({ value: V, score: H / 2, reasons: [`keyword:${M}`, "alternative-reading"], source: er(j) });
        continue;
    }
    const O = _.get(Y.value);
    O ? (O.count++, H > O.score - (O.count - 2) * 10 && (O.source = er(j), O.line = j), O.score = Math.max(O.score, H) + 10, O.reasons.push(`keyword:${M}`), O.strong ||= M === "grandTotal" || M === "total") : _.set(Y.value, { value: Y.value, score: H, reasons: [`keyword:${M}`], source: er(j), line: j, strong: M === "grandTotal" || M === "total", count: 1 }), Y.reviewReasons.forEach(V => S.add(V));
} let T = !1; for (const j of _.values())
    c.value && d.value && Fi(Tu(c.value, d.value), j.value) && (j.score += 25, j.reasons.push("tendered-minus-change"), T = !0), s.value && o.value && a.value === null && Fi(cb(s.value, o.value), j.value) && (j.score += 15, j.reasons.push("subtotal-plus-tax")), b.some(M => Fi(M, j.value)) && (j.score += 15, j.reasons.push("matches-payment-line")); const D = [..._.values()].sort((j, M) => M.score - j.score), L = [...D.map(j => ({ value: j.value, score: Math.round(j.score * 10) / 10, reasons: j.reasons, source: j.source })), ...k].sort((j, M) => M.score - j.score); let W; if (D.length === 0)
    k.length > 0 ? W = { value: null, candidates: L, needsReview: !0, reviewReasons: [...S] } : W = { value: null, candidates: r.flatMap(N => N.amounts.filter(H => H.value && !To(H.value)).map(H => ({ a: H, l: N }))).sort((N, H) => Fi(N.a.value, H.a.value) ? 0 : To(Tu(N.a.value, H.a.value)) ? 1 : -1).slice(0, 3).map(({ a: N, l: H }) => ({ value: N.value, score: 1, reasons: ["fallback:largest-amount"], source: er(H) })), needsReview: !0, reviewReasons: ["no-total-keyword"] };
else {
    const j = D[0], M = D[1];
    if (C = j.line, k[0] && k[0].score >= j.score - 10)
        W = { value: null, candidates: L, needsReview: !0, reviewReasons: [...S, "competing-totals"] };
    else if (M && j.score - M.score < 10)
        W = { value: null, candidates: L, needsReview: !0, reviewReasons: [...S, "competing-totals"] };
    else if (!j.strong && !T && !j.reasons.includes("matches-payment-line"))
        W = { value: null, candidates: L, needsReview: !0, reviewReasons: [...S, "weak-keyword-only"] };
    else {
        const Y = [...S];
        To(j.value) && Y.push("negative-total-refund"), j.line.guessKeywords.length > 0 && Y.push("guessed-keyword"), W = Y.includes(Nd) ? { value: null, suggested: j.value, candidates: L, needsReview: !0, reviewReasons: Y, source: j.source } : { value: j.value, candidates: L, needsReview: Y.length > 0, reviewReasons: Y, source: j.source };
    }
} return { total: W, subtotal: s, tax: y, taxIncluded: w, tendered: c, change: d, discount: f, tip: p, serviceCharge: g, rounding: m, totalLine: C, lines: r }; }
const Md = "0.1.0";
function fb(e, t = {}) {
    const n = O_(e), r = n.map(_ => _.text).join(`
`), i = Eu({ fullText: r }, t), s = i.value ? [i.value] : i.candidates.map(_ => _.value), o = fs(r), a = s.length > 0 ? s : [...new Set(o.flatMap(_ => _.currencies))], c = db(n, t, a), d = c.totalLine?.amounts.at(-1), f = Eu({ primaryText: c.totalLine?.text, fullText: r, amountHasDecimals: c.total.value ? c.total.value.includes(".") : d?.hasDecimals }, t), { date: p, time: g } = ob(n, t), { lines: m, totalLine: b, ...y } = c, w = { parserVersion: Md, date: p, time: g, currency: f, ...y, warnings: [] };
    for (const [_, k] of Object.entries(w))
        if (k && typeof k == "object" && "needsReview" in k && k.needsReview)
            for (const S of k.reviewReasons)
                w.warnings.push(`${_}:${S}`);
    return w;
}
const hb = ["confirm-date-order-by-region", "confirm-currency-no-evidence", "guess:thousands-separator-unknown-currency"], pb = ["date", "time", "currency", "total", "subtotal", "tax", "tendered", "change", "discount", "tip", "serviceCharge", "rounding"];
function mb(e) { return hb.includes(e); }
function gb(e, t, n = {}) { const r = n.dayMode ?? "receiptDate"; let i, s = !1; r === "importDay" ? i = n.importDay ?? null : t.date.value ? i = t.date.value : (i = t.date.suggested ?? null, s = i !== null); const o = []; for (const a of pb) {
    const c = t[a];
    if (c.value !== null || c.suggested == null)
        continue;
    const d = c.reviewReasons.find(mb);
    if (!d)
        continue;
    const f = [c.suggested, ...c.candidates.map(p => p.value).filter(p => p !== c.suggested)];
    o.push({ receiptId: e, field: a, reason: d, suggested: c.suggested, options: [...new Set(f)], day: i, dayIsSuggested: s });
} return o; }
function vb(e, t = "day") { const n = new Map; e.forEach((i, s) => { const o = t === "day" ? `${i.day ?? "unknown"}|${i.field}|${i.reason}` : `${i.receiptId}|${i.field}|${s}`, a = n.get(o) ?? { key: o, day: i.day, field: i.field, reason: i.reason, items: [], commonSuggestion: null }; a.items.push(i), n.set(o, a); }); const r = [...n.values()]; for (const i of r) {
    const s = new Set(i.items.map(o => o.suggested));
    i.commonSuggestion = s.size === 1 ? [...s][0] : null;
} return r.sort((i, s) => i.day !== s.day ? i.day === null ? 1 : s.day === null || i.day < s.day ? -1 : 1 : i.field < s.field ? -1 : i.field > s.field ? 1 : 0); }
function Bd(e, t, n, r = "user-confirmed") { const i = e[t], s = { value: n, suggested: null, candidates: [{ value: n, score: Number.MAX_SAFE_INTEGER, reasons: [r] }, ...i.candidates.filter(a => a.value !== n)], needsReview: !1, reviewReasons: [], source: i.source }, o = { ...e, [t]: s }; return o.warnings = e.warnings.filter(a => !a.startsWith(`${t}:`)), o; }
function yb(e, t, n) { const r = new Map; for (const i of e.items) {
    const s = r.get(i.receiptId) ?? t.get(i.receiptId);
    s && r.set(i.receiptId, Bd(s, i.field, n ?? i.suggested, "user-batch-confirmed"));
} return r; }
function Pu(e) { return e.normalize("NFKC").toLowerCase().replace(/[\p{P}\p{S}\p{Z}\s]/gu, ""); }
function _b(e, t) { const n = Pu(e), r = Pu(t); if (!n || !r)
    return 0; if (n === r)
    return 1; const i = d => { const f = [...d]; return f.length < 2 ? [d] : f.slice(0, -1).map((p, g) => p + f[g + 1]); }, s = i(n), o = i(r), a = new Map; for (const d of o)
    a.set(d, (a.get(d) ?? 0) + 1); let c = 0; for (const d of s) {
    const f = a.get(d) ?? 0;
    f > 0 && (c++, a.set(d, f - 1));
} return 2 * c / (s.length + o.length); }
function Du(e) { const [t, n] = e.split(":"); return Number(t) * 60 + Number(n); }
const Ui = { timeSameMinutes: 2, timeDifferentMinutes: 10, merchantSimilar: .6 };
function aa(e, t) { if (e.bookId !== t.bookId || e.date === null || e.currency === null || e.total === null || e.date !== t.date || e.currency !== t.currency || e.total !== t.total)
    return null; const n = ["日期一致", "币种及金额一致"]; let r = !1; if (e.receiptNumber && t.receiptNumber) {
    if (e.receiptNumber.trim() !== t.receiptNumber.trim())
        return null;
    r = !0, n.push("票据编号一致");
} let i = !1; if (e.time && t.time) {
    const a = Math.abs(Du(e.time) - Du(t.time));
    if (a > Ui.timeDifferentMinutes)
        return null;
    a <= Ui.timeSameMinutes ? (i = !0, n.push("交易时间一致")) : n.push(`交易时间相差 ${a} 分钟`);
} let s = !1; if (e.merchant && t.merchant) {
    const a = _b(e.merchant, t.merchant);
    a === 1 ? n.push("商户名称一致") : a >= Ui.merchantSimilar ? n.push("商户名称高度相似") : n.push("商户名称不同"), s = a >= Ui.merchantSimilar;
} return { level: r || i && s ? "high" : "possible", reasons: n }; }
function hs(e = new Date) { const t = n => String(n).padStart(2, "0"); return `${e.getFullYear()}-${t(e.getMonth() + 1)}-${t(e.getDate())}`; }
function bb(e) { return e.replace(/(\d{4}\s*[-\/.]\s*\d{1,2}\s*[-\/.]\s*\d{2})(\d{1,2}\s*[:：]\s*\d{2})/g, "$1 $2"); }
async function wb(e, t, n, r, i, s) { const o = await e.db.blobs.get(n); if (!o)
    throw new cn("unsupported_input", "app", "这张图片不在本机（导入的数据包没有带图片）"); const a = performance.now(), c = await Cd(o.blob), d = A_(r); let f; try {
    f = await d.recognize(c.blob, { languages: [r], onProgress: i });
}
catch (m) {
    throw s.push({ id: Ct(), attachmentId: n, inputAttachmentId: n, inputTransform: c.toOriginal, receiptId: t, requestedLanguages: [r], status: "failed", result: null, error: { code: m instanceof cn ? m.code : "internal", message: m.message }, durationMs: performance.now() - a, createdAt: st(), deviceId: e.settings.deviceId, deletedAt: null }), m;
} const p = f.blocks.filter(m => !bu(m)), g = f.blocks.filter(m => bu(m)).map(m => m.text); return f.warnings.push(...c.notes.map(m => `preprocess: ${m}`), ...g.map(m => `watermark-dropped: ${m}`)), s.push({ id: Ct(), attachmentId: n, inputAttachmentId: n, inputTransform: c.toOriginal, receiptId: t, requestedLanguages: [r], status: "succeeded", result: f, error: null, durationMs: performance.now() - a, createdAt: st(), deviceId: e.settings.deviceId, deletedAt: null }), { rows: Q0(p.map(m => ({ text: m.text, confidence: m.confidence, polygon: m.polygon }))), dropped: g, notes: c.notes }; }
/* ===== DeepSeek 识别（可选，需联网）· 纯逻辑部分 =====
 * 浏览器里的应用和测试脚本共用这一份。不依赖应用内部函数。
 * 规则：DeepSeek 只给建议值，最终仍走“拿不准就问用户”：歧义日期、没有明确币种 → value=null + suggested。
 */
const DS_ENDPOINT = "https://api.deepseek.com";
const DS_DEFAULT_MODEL = "deepseek-flash";
const DS_PROMPT_VERSION = "ds-2";
// 和记录表单里的选项保持一致（表单的 I1 / A1 列表）
const DS_CATEGORIES = ["餐饮", "住宿", "交通", "购物", "门票娱乐", "日用", "通讯", "医疗", "其他"];
const DS_PAYMENTS = ["现金", "信用卡", "借记卡", "移动支付", "交通卡", "其他"];

function dsSystemPrompt() {
  return [
    "你是小票/收据/签购单/酒店账单的信息提取器。用户会发来同一张票据的一张或多张照片（多张时按从上到下的顺序，相邻两张可能有重叠，重叠部分只算一次）。",
    "请只输出一个 JSON 对象（json），不要输出其他文字。字段如下：",
    '{"is_receipt": true/false,',
    ' "lines": ["只抄关键的几行原文：店名、日期时间、合计/实付那一行、币种出现的那一行，最多 8 行"],',
    ' "merchant": "商户/店名（优先用店招或抬头上的名字；签购单用“商户名称”；没有就 null）",',
    ' "date": "消费日期 YYYY-MM-DD，或 null",',
    ' "date_text": "日期在票据上的原文",',
    ' "date_ambiguous": true/false,',
    ' "time": "消费时间 HH:MM（24 小时制），或 null",',
    ' "total": "实际应付/实付总额，纯数字，小数点用 .，不要千分位，如 1234.50；或 null",',
    ' "total_text": "总额在票据上的原文那一行",',
    ' "tax": "税额纯数字，或 null",',
    ' "currency": "ISO 4217 币种代码，如 CNY、JPY、USD，或 null",',
    ' "currency_explicit": true/false,',
    ' "category": "类别，只能从这些里选一个：" + DS_CATEGORIES.join("、") + "；拿不准就 null",',
    ' "payment_method": "支付方式，只能从这些里选一个：" + DS_PAYMENTS.join("、") + "；票面看不出来就 null",',
    ' "receipt_number": "票据/订单/流水/凭证号，原样抄；没有就 null",',
    ' "country": "消费所在国家/地区代码，ISO 3166-1 两位字母，如 CN、JP；看不出来就 null",',
    ' "city": "城市名，或 null",',
    ' "address": "商户地址，或 null",',
    ' "notes": "看不清或拿不准的地方，一句话；没有就空字符串"}',
    "规则：",
    "1. 看不清、找不到就填 null，绝不编造。",
    "2. 日期写法只有数字且日、月顺序无法确定（如 03/04/25）时，按提示里的地区习惯给出 date，并把 date_ambiguous 设为 true。年份写成两位数时补全为 20xx。",
    "3. 照片角落的相机水印时间、卡片“有效期”、打印时间以外的无关日期都不是消费日期。签购单用“日期时间/交易时间”。",
    "4. total 取“合计/总计/应付/实付/TOTAL/合計”等最终金额；酒店账单取本次结账总额；不要取找零、实收现金、积分或单项金额。",
    "5. 票据上明确写了币种（货币代码、币种名称，或在提示地区里没有歧义的货币符号如 ¥ 在中国、円 在日本）时 currency_explicit=true；只是根据地区猜测时为 false。",
    "6. 金额里的逗号和点按票据所在地习惯判断千分位与小数点，输出统一为 1234.56 形式。",
  ].join("\n");
}

function dsUserText(hints) {
  const h = hints || {};
  return [
    "请提取这张票据的信息，输出 json。",
    h.region ? `用户常用地区：${h.region}` : "",
    h.defaultCurrency ? `账本常用币种：${h.defaultCurrency}（只作参考，票据上没写时不要当作明确币种）` : "",
    h.today ? `今天是 ${h.today}（消费日期不会晚于今天）` : "",
    h.parts > 1 ? `共 ${h.parts} 张照片，是同一张票据从上到下的连续部分。` : "",
  ].filter(Boolean).join("\n");
}

function dsBuildBody(model, imageDataUrls, hints, jsonMode = true, noThinking = true) {
  const content = [{ type: "text", text: dsUserText({ ...hints, parts: imageDataUrls.length }) }];
  for (const url of imageDataUrls) content.push({ type: "image_url", image_url: { url } });
  const body = {
    model: model || DS_DEFAULT_MODEL,
    messages: [{ role: "system", content: dsSystemPrompt() }, { role: "user", content }],
    temperature: 0,
    max_tokens: 2000,
    stream: false,
  };
  if (jsonMode) body.response_format = { type: "json_object" };
  // DeepSeek 默认开“思考”（推理，effort=high），读小票用不着，关掉能快很多（官方文档：thinking.type = disabled）
  if (noThinking) body.thinking = { type: "disabled" };
  return body;
}

class DsError extends Error {
  constructor(code, message) { super(message); this.code = code; }
}

/** 调用 DeepSeek；fetchImpl 方便在 node 里测试。 */
async function dsCall({ apiKey, model, imageDataUrls, hints, fetchImpl, timeoutMs = 90000, signal }) {
  const f = fetchImpl || fetch;
  const send = async (jsonMode, noThinking = true) => {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), timeoutMs);
    signal?.addEventListener?.("abort", () => ac.abort(), { once: true });
    let res;
    try {
      res = await f(`${DS_ENDPOINT}/chat/completions`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify(dsBuildBody(model, imageDataUrls, hints, jsonMode, noThinking)),
        signal: ac.signal,
      });
    } catch (e) {
      if (ac.signal.aborted) throw new DsError("timeout", "DeepSeek 超过 90 秒没有回应");
      throw new DsError("network", "连不上 DeepSeek（没有网络，或浏览器不允许直接连接）");
    } finally {
      clearTimeout(timer);
    }
    const text = await res.text();
    if (!res.ok) {
      let msg = text.slice(0, 300);
      try { msg = JSON.parse(text)?.error?.message ?? msg; } catch {}
      throw new DsError(`http_${res.status}`, dsHttpMessage(res.status, msg));
    }
    let data;
    try { data = JSON.parse(text); } catch { throw new DsError("bad_response", "DeepSeek 返回的内容不是 JSON"); }
    return data;
  };
  let data;
  try {
    data = await send(true);
  } catch (e) {
    // 万一图片请求不接受 JSON 模式（官方文档未明确），去掉 response_format 再试一次
    if (e instanceof DsError && e.code === "http_400" && /thinking/i.test(e.message)) data = await send(true, false); // 旧模型名不认 thinking 参数
    else if (e instanceof DsError && e.code === "http_400" && /response_format|json/i.test(e.message)) data = await send(false);
    else throw e;
  }
  const content = data?.choices?.[0]?.message?.content ?? "";
  return { raw: content, parsed: dsParseContent(content), usage: data?.usage ?? null, model: data?.model ?? model };
}

function dsHttpMessage(status, msg) {
  if (status === 401) return "DeepSeek Key 不对或已失效，请在设置里重新粘贴";
  if (status === 402) return "DeepSeek 账户余额不足，请先充值";
  if (status === 429) return "DeepSeek 请求太频繁，请稍后再试";
  if (status === 400 && /image/i.test(msg)) return `当前模型不接受图片（${msg}），请在设置里换一个模型`;
  if (status >= 500) return `DeepSeek 服务暂时出错（${status}）`;
  return `DeepSeek 拒绝了请求（${status}）：${msg}`;
}

/** 从模型回复里取出 JSON 并做格式校验；不合格的字段一律置 null。 */
function dsParseContent(content) {
  let obj = null;
  const s = String(content || "").trim();
  try { obj = JSON.parse(s); } catch {
    const m = s.match(/\{[\s\S]*\}/);
    if (m) { try { obj = JSON.parse(m[0]); } catch {} }
  }
  if (!obj || typeof obj !== "object") throw new DsError("bad_json", "DeepSeek 没有按要求返回 JSON");
  const str = (v) => (typeof v === "string" && v.trim() ? v.trim() : null);
  const out = {
    isReceipt: obj.is_receipt !== false,
    lines: Array.isArray(obj.lines) ? obj.lines.filter((l) => typeof l === "string").map((l) => l.trim()).filter(Boolean).slice(0, 400) : [],
    merchant: str(obj.merchant),
    date: dsNormDate(obj.date),
    dateText: str(obj.date_text),
    dateAmbiguous: obj.date_ambiguous === true,
    time: dsNormTime(obj.time),
    total: dsNormAmount(obj.total),
    totalText: str(obj.total_text),
    tax: dsNormAmount(obj.tax),
    currency: (str(obj.currency) || "").toUpperCase().match(/^[A-Z]{3}$/) ? str(obj.currency).toUpperCase() : null,
    currencyExplicit: obj.currency_explicit === true,
    notes: str(obj.notes) || "",
    category: DS_CATEGORIES.includes(str(obj.category)) ? str(obj.category) : null,
    paymentMethod: DS_PAYMENTS.includes(str(obj.payment_method)) ? str(obj.payment_method) : null,
    receiptNumber: str(obj.receipt_number) && str(obj.receipt_number).length <= 60 ? str(obj.receipt_number) : null,
    country: /^[A-Za-z]{2}$/.test(str(obj.country) || "") ? str(obj.country).toUpperCase() : null,
    city: str(obj.city) ? str(obj.city).slice(0, 60) : null,
    address: str(obj.address) ? str(obj.address).slice(0, 200) : null,
  };
  if (out.merchant && out.merchant.length > 80) out.merchant = out.merchant.slice(0, 80);
  return out;
}

function dsNormDate(v) {
  if (typeof v !== "string") return null;
  const m = v.trim().match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/);
  if (!m) return null;
  const y = +m[1], mo = +m[2], d = +m[3];
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
  if (y < 1990 || y > 2100) return null;
  return `${y}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}
function dsNormTime(v) {
  if (typeof v !== "string") return null;
  const m = v.trim().match(/^(\d{1,2})[:：](\d{2})(?::(\d{2}))?$/);
  if (!m || +m[1] > 23 || +m[2] > 59 || (m[3] && +m[3] > 59)) return null;
  return `${m[1].padStart(2, "0")}:${m[2]}`;
}
function dsNormAmount(v) {
  if (typeof v === "number" && isFinite(v)) v = String(v);
  if (typeof v !== "string") return null;
  const t = v.trim().replace(/[\s,]/g, "");
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  let [i, f] = t.replace(/^-/, "").split(".");
  i = i.replace(/^0+(?=\d)/, "");
  const r = (t.startsWith("-") ? "-" : "") + i + (f !== undefined ? "." + f : "");
  return /^-0(\.0+)?$/.test(r) ? r.slice(1) : r;
}

/**
 * 把 DeepSeek 的结果合进本地解析结果（本地解析器跑在 DeepSeek 抄写的文字上）。
 * - DeepSeek 没给值：保留本地结果。
 * - 两者一致：保留本地结果（含本地的提问规则）。
 * - 歧义日期 / 币种不是票据上明写的：不直接填，作为建议值让用户一键确认（Albert 2026-11-29 规则）。
 * - 其他情况：用 DeepSeek 的值，本地候选放在后面供点选。
 */
function dsMergeParse(local, ds, today) {
  const out = { ...local, warnings: [] };
  const lineOf = (txt) => {
    if (!txt) return 0;
    const i = ds.lines.findIndex((l) => l.includes(txt) || txt.includes(l));
    return i < 0 ? 0 : i;
  };
  const put = (field, value, rawText, opts = {}) => {
    const cur = local[field];
    if (!cur || value == null) return;
    const cand = { value, score: 1000, reasons: ["deepseek"], source: { lineIndex: lineOf(rawText), text: rawText || value } };
    const others = cur.candidates.filter((c) => c.value !== value);
    if (cur.value === value) return;
    if (opts.ask) {
      // 本地已经在问同一个值：保持本地的提问
      if (cur.value === null && cur.suggested === value) return;
      out[field] = { value: null, suggested: value, candidates: [cand, ...others], needsReview: true, reviewReasons: [opts.ask], source: cand.source };
      return;
    }
    out[field] = { value, candidates: [cand, ...others], needsReview: false, reviewReasons: [], suggested: null, source: cand.source };
  };
  if (ds.date) {
    if (today && ds.date > today) put("date", ds.date, ds.dateText, { ask: "deepseek-future-date" });
    else put("date", ds.date, ds.dateText, ds.dateAmbiguous ? { ask: "confirm-date-order-by-region" } : {});
  }
  if (ds.time) put("time", ds.time, ds.dateText);
  if (ds.currency) put("currency", ds.currency, ds.totalText, ds.currencyExplicit ? {} : { ask: "confirm-currency-no-evidence" });
  if (ds.total) put("total", ds.total, ds.totalText);
  if (ds.tax) put("tax", ds.tax, null);
  for (const [k, v] of Object.entries(out)) {
    if (v && typeof v === "object" && "needsReview" in v && v.needsReview) for (const r of v.reviewReasons) out.warnings.push(`${k}:${r}`);
  }
  return out;
}
/* ===== DeepSeek 纯逻辑部分结束 ===== */

/* ===== DeepSeek 识别（可选，需联网）· 应用接入部分 =====
 * Key 只存在本机浏览器（localStorage），不进数据包、不进 Excel。
 */
const DS_STORE_KEY = "ra.deepseek.v1";
function dsLoad() {
  try {
    const v = JSON.parse(localStorage.getItem(DS_STORE_KEY) || "null");
    if (v && typeof v === "object") return {
      enabled: v.enabled === true, apiKey: typeof v.apiKey === "string" ? v.apiKey : "",
      model: typeof v.model === "string" && v.model ? v.model : DS_DEFAULT_MODEL,
      models: Array.isArray(v.models) ? v.models.filter((x) => typeof x === "string") : [],
      localFallback: v.localFallback === true,
    };
  } catch {}
  return { enabled: false, apiKey: "", model: DS_DEFAULT_MODEL, models: [], localFallback: false };
}
/** 用户明确要求本机识别（点了“现在下载”或勾了备用）时记下来。 */
function dsAllowLocal() { const c = dsLoad(); if (!c.localFallback) dsSave({ ...c, localFallback: true }); }
/** 默认选 deepseek-flash（快、便宜）；列表里没有就选第一个。用户可以在下拉框里改。 */
function dsPickModel(ids) {
  if (ids.includes(DS_DEFAULT_MODEL)) return DS_DEFAULT_MODEL;
  return ids[0] ?? DS_DEFAULT_MODEL;
}
async function dsFetchModels(apiKey) {
  let res;
  try { res = await fetch(`${DS_ENDPOINT}/models`, { headers: { Authorization: `Bearer ${apiKey}` } }); }
  catch { throw new DsError("network", "连不上 DeepSeek：没有网络，或这个浏览器不允许网页直接连 DeepSeek"); }
  if (!res.ok) throw new DsError(`http_${res.status}`, dsHttpMessage(res.status, ""));
  const j = await res.json();
  return (j.data || []).map((m) => m.id).filter((x) => typeof x === "string");
}
function dsSave(cfg) {
  try { localStorage.setItem(DS_STORE_KEY, JSON.stringify(cfg)); return true; } catch { return false; }
}
function dsActive() {
  const c = dsLoad();
  return c.enabled && c.apiKey.length > 10;
}

/** 一张照片 → 1–4 张 JPEG（竖拍和长条小票切成几段，每段都保留足够清晰度）。 */
async function dsImageParts(blob) {
  const bmp = await createImageBitmap(blob);
  const W = bmp.width, H = bmp.height;
  const PIX = 1300 * 1300; // DeepSeek 会把每张图缩到约 1300×1300 像素总量
  // 普通照片发一张（约 1300×1300 像素总量，DeepSeek 本来就会缩到这么大）；特别长的小票才切成 2–4 段
  const tall = H / W > 2.2 ? Math.min(4, Math.ceil(H / (W * 1.6))) : 1;
  const overlap = tall > 1 ? Math.round(H * 0.06) : 0;
  const step = Math.ceil((H + overlap * (tall - 1)) / tall);
  const out = [];
  for (let i = 0; i < tall; i++) {
    const y0 = Math.max(0, i * (step - overlap));
    const h = Math.min(step, H - y0);
    const k = Math.min(1, Math.sqrt(PIX / (W * h)));
    const cw = Math.max(1, Math.round(W * k)), ch = Math.max(1, Math.round(h * k));
    const cv = document.createElement("canvas");
    cv.width = cw; cv.height = ch;
    const g = cv.getContext("2d");
    g.fillStyle = "#fff"; g.fillRect(0, 0, cw, ch);
    g.drawImage(bmp, 0, y0, W, h, 0, 0, cw, ch);
    out.push({ url: cv.toDataURL("image/jpeg", 0.82), width: cw, height: ch });
  }
  bmp.close?.();
  return out;
}

/** DeepSeek 路径：成功返回 applyParse 需要的全部参数；失败抛错（调用方回退本机识别）。 */
async function dsRecognizeReceipt(e, t, o, n) {
  const cfg = dsLoad(), s = e.settings, t0 = performance.now();
  if (typeof navigator !== "undefined" && navigator.onLine === false) throw new DsError("offline", "现在没有网络");
  const urls = [], dims = [];
  for (const ref of o.attachments) {
    const row = await e.db.blobs.get(ref.attachmentId);
    if (!row) throw new cn("unsupported_input", "app", "这张图片不在本机（导入的数据包没有带图片）");
    for (const p of await dsImageParts(row.blob)) { urls.push(p.url); dims.push(p); }
  }
  if (urls.length > 12) throw new DsError("too_many", "照片太多（超过 12 段）");
  n(0.2, "DeepSeek 识别中");
  const r = await dsCall({ apiKey: cfg.apiKey, model: cfg.model, imageDataUrls: urls, hints: { region: s.region, defaultCurrency: s.baseCurrency, today: hs() } });
  const ds = r.parsed;
  if (!ds.lines.length && !ds.total && !ds.date) throw new DsError("empty", "DeepSeek 没有读出内容");
  n(0.9, "解析中");
  const lines = ds.lines.map((text) => ({ text, confidence: null, segment: 0 }));
  const local = fb(lines.map((l) => ({ text: bb(l.text) })), { region: s.region, defaultCurrency: s.baseCurrency, referenceDate: hs() });
  const parse = dsMergeParse(local, ds, hs());
  let merchant = null;
  if (ds.merchant) {
    const i = ds.lines.findIndex((l) => l.includes(ds.merchant));
    merchant = { value: ds.merchant, lineIndex: i < 0 ? 0 : i };
  } else merchant = n_(lines.map((l) => l.text));
  const notes = [`由 DeepSeek（${r.model}）识别，${urls.length > 1 ? `共 ${urls.length} 段图片，` : ""}请核对后确认。`];
  if (!ds.isReceipt) notes.push("DeepSeek 认为这张照片可能不是票据。");
  if (ds.notes) notes.push(`DeepSeek 提示：${ds.notes}`);
  // 记一条识别记录，方便以后追溯（坐标是示意的，DeepSeek 不返回文字位置）
  const runId = Ct(), N = Math.max(1, lines.length);
  const blocks = lines.map((l, i) => ({ id: `d${i}`, text: l.text, polygon: [{ x: 0, y: i / N }, { x: 1, y: i / N }, { x: 1, y: (i + 1) / N }, { x: 0, y: (i + 1) / N }], confidence: null, level: "line", parentId: null }));
  const run = {
    id: runId, attachmentId: o.attachments[0].attachmentId, inputAttachmentId: o.attachments[0].attachmentId, inputTransform: [1, 0, 0, 0, 1, 0, 0, 0, 1], receiptId: t,
    requestedLanguages: [s.ocrLanguage], status: "succeeded",
    result: { engineId: "deepseek-api", engineVersion: DS_PROMPT_VERSION, modelVersion: String(r.model || cfg.model), imageWidth: dims[0]?.width || 1, imageHeight: dims[0]?.height || 1, rawText: ds.lines.join("\n"), detectedLanguages: [], confidenceScale: { kind: "none", description: "DeepSeek 不提供置信度" }, blocks, warnings: [] },
    error: null, durationMs: performance.now() - t0, createdAt: st(), deviceId: s.deviceId, deletedAt: null,
  };
  const cs = Bt();
  cs.ocrRuns.push(run);
  await e.store.commit(cs, { attachmentsFromPack: !1 });
  return { parse, merchant, lines, notes, runId, ds };
}

/** 把类别、支付方式、票据编号、国家/城市/地址也填进记录（只填空着且没人工改过的栏）。 */
async function dsFillExtra(e, receiptId, txId, ds, runId) {
  if (!txId || !ds) return;
  const tx = await e.store.get("transaction", txId);
  if (!tx) return;
  const now = st(), cs = Bt(), next = { ...pt(tx) }, sources = { ...tx.fieldSources };
  const candFields = new Set(["receiptNumber", "paymentMethod"]);
  let changed = !1;
  const fill = (field, value) => {
    if (!value || next[field] || !_u(tx, field)) return;
    next[field] = value; changed = !0;
    if (candFields.has(field)) {
      const id = Ct();
      cs.fieldCandidates.push({ id, receiptId, field, value, rawText: value, sourceRunId: runId, sourceBlockIds: [], score: null, reason: "deepseek", parserVersion: Md, createdAt: now });
      sources[field] = { kind: "candidate", candidateId: id, confirmed: !1, at: now };
    }
  };
  fill("category", ds.category);
  fill("paymentMethod", ds.paymentMethod);
  fill("receiptNumber", ds.receiptNumber);
  if (_u(tx, "location")) {
    const loc = { ...(next.location || { country: null, city: null, address: null }) };
    if (!loc.country && ds.country) loc.country = ds.country, changed = !0;
    if (!loc.city && ds.city) loc.city = ds.city, changed = !0;
    if (!loc.address && ds.address) loc.address = ds.address, changed = !0;
    next.location = loc;
  }
  if (!changed) return;
  await yt(e.store, cs, { kind: "transaction", id: txId, next, deviceId: e.settings.deviceId, now, fieldSources: sources });
  await e.store.commit(cs, { attachmentsFromPack: !1 });
  e.emit();
}

/** 设置页里的 DeepSeek 卡片。 */
function DsSettingsCard() {
  const [cfg, setCfg] = Fe(dsLoad), [key, setKey] = Fe(""), [msg, setMsg] = Fe(null), [busy, setBusy] = Fe(!1);
  const update = (next) => { const c = { ...cfg, ...next }; if (!dsSave(c)) setMsg({ bad: !0, text: "这个浏览器不让保存设置（可能是无痕模式）" }); setCfg(c); };
  const masked = cfg.apiKey ? `已保存：${cfg.apiKey.slice(0, 5)}…${cfg.apiKey.slice(-4)}` : "还没有填 Key";
  const test = async () => {
    setBusy(!0); setMsg(null);
    try {
      const res = await fetch(`${DS_ENDPOINT}/user/balance`, { headers: { Authorization: `Bearer ${cfg.apiKey}` } });
      if (!res.ok) throw new DsError(`http_${res.status}`, dsHttpMessage(res.status, ""));
      const b = await res.json();
      const info = (b.balance_infos || []).map((x) => `${x.total_balance} ${x.currency}`).join("，");
      setMsg({ bad: !b.is_available, text: b.is_available ? `连接成功，余额 ${info || "未知"}` : `连接成功，但余额不足（${info || "0"}），请先充值` });
    } catch (err) {
      setMsg({ bad: !0, text: err instanceof DsError ? err.message : "连不上 DeepSeek：没有网络，或这个浏览器不允许网页直接连 DeepSeek" });
    } finally { setBusy(!1); }
  };
  return I("div", { class: "card", children: [
    I("h2", { children: "DeepSeek 识别（可选）" }),
    I("p", { class: "muted small", children: "开启后，有网时把小票照片发给 DeepSeek，由它读出商户、日期、金额、币种，通常比本机识别准，也更省手机内存。没网或出错时自动改用本机识别。拿不准的日期和币种照样会问你。" }),
    I("p", { class: "small warn", children: "注意：照片会离开这台设备，发送到 DeepSeek 的服务器。签购单上的姓名、签名、卡号尾号等也会一起发送。不想发送的票据，请先关掉这个开关再拍。" }),
    I("label", { children: ["DeepSeek API Key（只存在这台设备，不会进数据包和 Excel）", I("input", { type: "password", autoComplete: "off", placeholder: cfg.apiKey ? masked : "sk-…", value: key, onInput: (ev) => setKey(ev.target.value) })] }),
    I("div", { class: "inline wrap", children: [
      I("button", { class: "btn btn-small", disabled: key.trim().length < 10 || busy, onClick: async () => {
        const k = key.trim(); setKey(""); setBusy(!0);
        const base = { ...cfg, apiKey: k, enabled: !0 };
        try {
          const ids = await dsFetchModels(k);
          const model = dsPickModel(ids);
          update({ ...base, models: ids, model });
          setMsg({ bad: !1, text: `Key 已保存并开启。可用模型 ${ids.length} 个，已自动选 ${model}。` });
        } catch (err) {
          update({ ...base, enabled: !1 });
          setMsg({ bad: !0, text: `Key 已保存，但还没开启：${err.message}。确认没问题后点“测试连接”，再勾选下面的开关。` });
        } finally { setBusy(!1); }
      }, children: "保存并开启" }),
      I("button", { class: "btn btn-small", disabled: !cfg.apiKey || busy, onClick: test, children: busy ? "测试中…" : "测试连接" }),
      cfg.apiKey && I("button", { class: "btn btn-small", onClick: () => { update({ apiKey: "", enabled: !1 }); setMsg({ bad: !1, text: "Key 已删除" }); }, children: "删除 Key" }),
    ] }),
    I("p", { class: "muted small", children: masked }),
    cfg.apiKey && I("label", { children: ["模型（自动选好了，一般不用改）", I("select", { value: cfg.model, onChange: (ev) => update({ model: ev.target.value }), children: [...new Set([cfg.model, ...cfg.models])].map((id) => I("option", { value: id, children: id })) })] }),
    I("label", { class: "inline-label", children: [I("input", { type: "checkbox", checked: cfg.enabled, disabled: !cfg.apiKey, onChange: (ev) => update({ enabled: ev.target.checked }) }), " 用 DeepSeek 识别小票（同意把照片发送到 DeepSeek）"] }),
    cfg.enabled && I("label", { class: "inline-label", children: [I("input", { type: "checkbox", checked: cfg.localFallback, onChange: (ev) => { update({ localFallback: ev.target.checked }); if (ev.target.checked && typeof Y1 === "function" && navigator.serviceWorker?.controller) Y1("paddle").catch(() => {}); } }), " 没网或 DeepSeek 出错时用本机识别（要先下载约 35 MB 识别模型，不勾就不下载）"] }),
    msg && I("p", { class: msg.bad ? "small warn" : "small", children: msg.text }),
    I("p", { class: "muted small", children: ["还没有 Key：在电脑或手机浏览器打开 ", I("a", { href: "https://platform.deepseek.com/api_keys", target: "_blank", rel: "noopener", children: "platform.deepseek.com" }), "，手机号登录，充值少量金额，点“创建 API Key”，复制粘贴到上面。识别一张小票大约 1–3 分钱。"] }),
  ] });
}
/* ===== DeepSeek 应用接入部分结束 ===== */

/* 导入时发现“本机已删除、文件里没删”的交易：按合并规则不会自动加回来（删除更新），
 * 由用户在预览里决定是否从回收站恢复（Albert 2026-11-30：删掉后再导入同一文件要能恢复）。 */
function raDeletedLocally(plan, txs) {
  const byId = new Map(txs.map((t) => [t.id, t]));
  const out = [];
  for (const S of plan.items) {
    if (S.kind !== "transaction" || !S.targetId) continue;
    if (S.outcome === "invalid" || S.outcome === "conflict" || S.outcome === "suspected_duplicate") continue;
    const local = byId.get(S.targetId);
    if (!local || !local.deletedAt) continue;
    const C = plan.batch.candidates[S.index];
    const incomingDeleted = C?.mode === "revision" ? C.record?.deletedAt : C?.fields?.deletedAt;
    if (incomingDeleted) continue;
    out.push(S.targetId);
  }
  return [...new Set(out)];
}

/* ===== 误删挽回 + 按范围导出（Albert 2026-11-30） ===== */

/** 这张图片是否还挂在没删除的记录上。没有的话（记录删了），重新上传就当全新导入（Albert 2026-11-30）。 */
async function raAttachmentInUse(app, attachmentId) {
  for (const rc of await app.db.receipts.toArray()) {
    if (rc.deletedAt || !(rc.attachments || []).some((a) => a.attachmentId === attachmentId)) continue;
    const tx = rc.transactionId ? await app.store.get("transaction", rc.transactionId) : null;
    if (!tx || !tx.deletedAt) return true;
  }
  return false;
}

/* ---- 范围导出 ---- */
let raRange = { kind: "all", year: "", month: "", day: "", from: "", to: "", tag: "" };
const raP2 = (n) => String(n).padStart(2, "0");
const raIso = (d) => `${d.getFullYear()}-${raP2(d.getMonth() + 1)}-${raP2(d.getDate())}`;
function raWeekOf(day) {
  const [y, m, d] = day.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  const dow = (dt.getDay() + 6) % 7;
  const mon = new Date(y, m - 1, d - dow), sun = new Date(y, m - 1, d - dow + 6);
  return [raIso(mon), raIso(sun)];
}
/** 当前范围 → { test(tx), label }；“全部”返回 null。 */
function raRangeFilter(r = raRange) {
  const between = (a, b) => (t) => !!t.date && t.date >= a && t.date <= b;
  if (r.kind === "year" && /^\d{4}$/.test(r.year)) return { test: between(`${r.year}-01-01`, `${r.year}-12-31`), label: `${r.year}年` };
  if (r.kind === "month" && /^\d{4}$/.test(r.year) && /^\d{1,2}$/.test(r.month)) { const p = `${r.year}-${raP2(+r.month)}`; return { test: (t) => !!t.date && t.date.startsWith(p), label: p }; }
  if (r.kind === "week" && /^\d{4}-\d{2}-\d{2}$/.test(r.day)) { const [a, b] = raWeekOf(r.day); return { test: between(a, b), label: `${a}至${b}` }; }
  if (r.kind === "range" && /^\d{4}-\d{2}-\d{2}$/.test(r.from) && /^\d{4}-\d{2}-\d{2}$/.test(r.to)) { const [a, b] = r.from <= r.to ? [r.from, r.to] : [r.to, r.from]; return { test: between(a, b), label: `${a}至${b}` }; }
  if (r.kind === "tag" && r.tag) return { test: (t) => (t.tags || []).includes(r.tag), label: `标签-${r.tag}` };
  return null;
}
/** 数据包只留范围内的交易及其票据、图片、识别记录、换算记录。汇率全部保留（很小，换算要用）。 */
function raFilterPack(data, counts, flt) {
  const ids = new Set();
  data.records.transaction = (data.records.transaction || []).filter((x) => flt.test(x.record) && ids.add(x.record.id));
  data.records.receipt = (data.records.receipt || []).filter((x) => ids.has(x.record.transactionId));
  data.records.fxConversion = (data.records.fxConversion || []).filter((x) => ids.has(x.record.transactionId));
  const rids = new Set(data.records.receipt.map((x) => x.record.id));
  data.ocrRuns = data.ocrRuns.filter((x) => rids.has(x.receiptId));
  data.fieldCandidates = data.fieldCandidates.filter((x) => rids.has(x.receiptId));
  data.reviews = data.reviews.filter((x) => rids.has(x.receiptId));
  data.sourceKeys = data.sourceKeys.filter((x) => x.kind !== "transaction" || ids.has(x.id));
  for (const k of Object.keys(data.records)) counts[k] = data.records[k].length;
  data.range = flt.label;
}
function raPackAttIds(data) {
  const s = new Set();
  for (const x of data.records.receipt || []) for (const a of x.record.attachments || []) s.add(a.attachmentId);
  return s;
}

function RaRangePicker({ txs }) {
  const [r, setR] = Fe(() => raRange.year ? raRange : (raRange = { ...raRange, year: String(new Date().getFullYear()), month: String(new Date().getMonth() + 1), day: raIso(new Date()) }));
  const set = (p) => { const n = { ...r, ...p }; raRange = n; setR(n); };
  const live = (txs || []).filter((t) => !t.deletedAt);
  const years = [...new Set([String(new Date().getFullYear()), ...live.map((t) => (t.date || "").slice(0, 4)).filter(Boolean)])].sort().reverse();
  const tags = [...new Set(live.flatMap((t) => t.tags || []))].sort();
  const f = raRangeFilter(r);
  const n = f ? live.filter(f.test).length : live.length;
  const noDate = r.kind !== "all" && r.kind !== "tag" ? live.filter((t) => !t.date).length : 0;
  const opt = (v, label) => I("option", { value: v, children: label });
  return I("div", { class: "card", children: [
    I("h2", { children: "导出范围" }),
    I("label", { children: ["导出哪些记录（Excel 和数据包都按这个范围）", I("select", { value: r.kind, onChange: (ev) => set({ kind: ev.target.value }), children: [opt("all", "全部"), opt("year", "某一年"), opt("month", "某个月"), opt("week", "某一周"), opt("range", "指定日期范围"), opt("tag", "某个行程（按标签）")] })] }),
    (r.kind === "year" || r.kind === "month") && I("div", { class: "two", children: [
      I("label", { children: ["年", I("select", { value: r.year, onChange: (ev) => set({ year: ev.target.value }), children: years.map((y) => opt(y, y)) })] }),
      r.kind === "month" && I("label", { children: ["月", I("select", { value: r.month, onChange: (ev) => set({ month: ev.target.value }), children: Array.from({ length: 12 }, (_, i) => opt(String(i + 1), `${i + 1} 月`)) })] }),
    ] }),
    r.kind === "week" && I("label", { children: ["选这一周里的任意一天（周一到周日）", I("input", { type: "date", value: r.day, onInput: (ev) => set({ day: ev.target.value }) })] }),
    r.kind === "range" && I("div", { class: "two", children: [
      I("label", { children: ["从", I("input", { type: "date", value: r.from, onInput: (ev) => set({ from: ev.target.value }) })] }),
      I("label", { children: ["到", I("input", { type: "date", value: r.to, onInput: (ev) => set({ to: ev.target.value }) })] }),
    ] }),
    r.kind === "tag" && (tags.length ? I("label", { children: ["行程标签", I("select", { value: r.tag, onChange: (ev) => set({ tag: ev.target.value }), children: [opt("", "请选择"), ...tags.map((t) => opt(t, t))] })] })
      : I("p", { class: "muted small", children: "还没有标签。在记录详情里给同一次行程的账目加上同一个标签（比如“东京 2026-08”），就能按行程导出。" })),
    I("p", { class: "muted small", children: [r.kind === "all" ? `全部 ${n} 笔。` : f ? `范围内 ${n} 笔（${f.label}）。` : "请把范围选完整。", noDate ? ` 有 ${noDate} 笔没有日期，按日期导出时不包含。` : "", r.kind !== "all" ? " 部分导出的数据包在另一台设备导入时只合并这些记录，不会删掉那边的其他记录。" : ""] }),
  ] });
}
/* ===== 误删挽回 + 按范围导出 结束 ===== */

const $u = ["date", "time", "currency", "total", "tax"];
/* DeepSeek 开启时先走 DeepSeek；失败（没网、Key 不对、跨域被拦等）自动回退本机识别（kbLocal = 原识别流程）。 */
async function kb(e, t, n = () => { }) {
    if (!dsActive())
        return kbLocal(e, t, n);
    const o = await e.store.get("receipt", t);
    if (!o)
        throw new Error("票据不存在");
    let why;
    try {
        const ds = await dsRecognizeReceipt(e, t, o, n);
        const review = await xb(e, t, o.transactionId, ds.parse, ds.merchant, ds.lines, ds.notes, ds.runId);
        try { await dsFillExtra(e, t, o.transactionId, ds.ds, ds.runId); } catch (err) { console.warn("DeepSeek 附加字段没填上", err); }
        return review;
    }
    catch (err) {
        if (err instanceof cn && err.code === "unsupported_input")
            throw err;
        why = String(err?.message ?? err);
    }
    if (!dsLoad().localFallback)
        throw new Error(`DeepSeek 没用上：${why}。有网后打开这条记录点“重新识别”；想断网也能识别，可在 设置 → DeepSeek 里勾选“用本机识别”。`);
    n(0, "改用本机识别");
    try {
        return await kbLocal(e, t, n, `DeepSeek 没用上（${why}），已改用本机识别。`);
    }
    catch (err) {
        throw new Error(`DeepSeek 没用上（${why}）；本机识别也失败：${err?.message ?? err}`);
    }
}
async function kbLocal(e, t, n = () => { }, dsNote = null) { const { store: r, db: i, settings: s } = e, o = await r.get("receipt", t); if (!o)
    throw new Error("票据不存在"); const a = s.ocrLanguage, c = [], d = [], f = o.attachments.length; try {
    for (const [_, k] of o.attachments.entries())
        n(_ / f, f > 1 ? `识别第 ${_ + 1}/${f} 段` : "识别中"), d.push(await wb(e, t, k.attachmentId, a, S => n((_ + S) / f, f > 1 ? `识别第 ${_ + 1}/${f} 段` : "识别中"), c));
}
finally {
    if (c.length) {
        const _ = Bt();
        _.ocrRuns.push(...c), await r.commit(_, { attachmentsFromPack: !1 });
    }
} n(1, "解析中"); const p = X0(d.map(_ => _.rows), { maxEdgeSkip: 2 }), g = p.lines.map(_ => ({ text: _.text, confidence: _.confidence, segment: _.segment })), m = fb(g.map(_ => ({ text: bb(_.text) })), { region: s.region, defaultCurrency: s.baseCurrency, referenceDate: hs() }), b = n_(g.map(_ => _.text)), y = [...p.warnings, ...d.flatMap((_, k) => [..._.notes.map(S => f > 1 ? `第 ${k + 1} 段：${S}` : S), ..._.dropped.map(S => `已忽略照片水印时间“${S}”`)])], w = c.at(-1)?.id ?? Ct(); dsNote && y.unshift(dsNote); return xb(e, t, o.transactionId, m, b, g, y, w); }
async function xb(e, t, n, r, i, s, o, a) { const { store: c, db: d, settings: f } = e, p = st(), g = [], m = {}, b = (S, C) => { for (const T of C.slice(0, 5)) {
    const D = Ct();
    m[`${S}:${T.value}`] || (m[`${S}:${T.value}`] = D), g.push({ id: D, receiptId: t, field: S, value: T.value, rawText: T.source?.text ?? "", sourceRunId: a, sourceBlockIds: [], score: T.score, reason: T.reasons.join(", "), parserVersion: Md, createdAt: p });
} }; for (const S of $u)
    b(S, r[S].candidates); i && b("merchant", [{ value: i.value, score: 1, reasons: ["heuristic:first-name-like-line"], source: { text: i.value } }]); const y = Bt(); y.fieldCandidates.push(...g); let w, _ = []; if (n && (w = await c.get("transaction", n), w)) {
    const S = { ...pt(w) }, C = { ...w.fieldSources };
    for (const T of $u) {
        if (!_u(w, T))
            continue;
        const D = r[T].value;
        S[T] = D;
        const L = D !== null ? m[`${T}:${D}`] : void 0;
        L ? C[T] = { kind: "candidate", candidateId: L, confirmed: !1, at: p } : delete C[T];
    }
    if (_u(w, "merchant")) {
        S.merchant = i?.value ?? null;
        const T = i ? m[`merchant:${i.value}`] : void 0;
        T ? C.merchant = { kind: "candidate", candidateId: T, confirmed: !1, at: p } : delete C.merchant;
    }
    S.reviewStatus !== "confirmed" && (S.reviewStatus = "needs_review"), w = await yt(c, y, { kind: "transaction", id: w.id, next: S, deviceId: f.deviceId, now: p, fieldSources: C }) ?? w, _ = await jd(e, w);
} await c.commit(y, { attachmentsFromPack: !1 }); const k = { receiptId: t, transactionId: n, lines: s, parse: r, notes: o, confirmedFields: [], duplicates: _, duplicateDecision: "none", updatedAt: p }; return await d.reviews.put(k), e.emit(), k; }
async function jd(e, t) { if (!t.date || !t.currency || !t.total)
    return []; const n = await e.store.findDuplicateCandidates({ bookId: t.bookId, date: t.date, currency: t.currency, total: t.total }), r = []; for (const i of n) {
    if (i.id === t.id)
        continue;
    const s = aa(t, i);
    s && r.push({ transactionId: i.id, level: s.level, reasons: s.reasons });
} return r; }
class Sb {
    constructor(t) { this.ctx = t; }
    ctx;
    running = !1;
    current = null;
    async start() {
        const jobs = this.ctx.db.jobs;
        await this.ctx.db.transaction("rw", jobs, async () => {
            const cutoff = Date.now() - 15 * 60 * 1000;
            await jobs.where("status").equals("running")
                .filter(job => Date.parse(job.updatedAt) < cutoff)
                .modify({ status: "queued", updatedAt: st() });
        });
        this.pump();
    }
    kick() { this.pump(); }
    async retry(t) { await this.ctx.db.jobs.update(t, { status: "queued", error: null, progress: 0, updatedAt: st() }), this.ctx.emit(), this.kick(); }
    async enqueue(t) { const n = st(); await this.ctx.db.jobs.put({ id: crypto.randomUUID(), receiptId: t, status: "queued", error: null, progress: 0, createdAt: n, updatedAt: n }), this.ctx.emit(), this.kick(); }
    async pump() { if (!this.running) {
        this.running = !0;
        try {
            for (;;) {
                const jobs = this.ctx.db.jobs;
                const t = await this.ctx.db.transaction("rw", jobs, async () => {
                    const job = (await jobs.where("status").equals("queued").sortBy("createdAt"))[0];
                    if (job) await jobs.update(job.id, { status: "running", updatedAt: st() });
                    return job;
                });
                if (!t)
                    break;
                this.current = { receiptId: t.receiptId, label: "准备识别", fraction: 0 }, this.ctx.emit();
                const heartbeat = setInterval(() => {
                    jobs.update(t.id, { updatedAt: st() }).catch(console.warn);
                }, 30000);
                try {
                    await kb(this.ctx, t.receiptId, (n, r) => { this.current = { receiptId: t.receiptId, label: r, fraction: n }, this.ctx.emit(); }), await this.ctx.db.jobs.update(t.id, { status: "done", progress: 1, updatedAt: st() });
                }
                catch (n) {
                    console.error(n), await this.ctx.db.jobs.update(t.id, { status: "failed", error: n.message ?? String(n), updatedAt: st() });
                }
                clearInterval(heartbeat), this.current = null, this.ctx.emit();
            }
        }
        finally {
            this.running = !1;
        }
    } }
}
var kr, ct, zo, Nu, ps = 0, Fd = [], mt = Xe, Mu = mt.__b, Bu = mt.__r, ju = mt.diffed, Fu = mt.__c, Uu = mt.unmount, Lu = mt.__;
function Ts(e, t) { mt.__h && mt.__h(ct, e, ps || t), ps = 0; var n = ct.__H || (ct.__H = { __: [], __h: [] }); return e >= n.__.length && n.__.push({}), n.__[e]; }
function Fe(e) { return ps = 1, Ib(Ld, e); }
function Ib(e, t, n) { var r = Ts(kr++, 2); if (r.t = e, !r.__c && (r.__ = [Ld(void 0, t), function (a) { var c = r.__N ? r.__N[0] : r.__[0], d = r.t(c, a); c !== d && (r.__N = [d, r.__[1]], r.__c.setState({})); }], r.__c = ct, !ct.__f)) {
    var i = function (a, c, d) { if (!r.__c.__H)
        return !0; var f = r.__c.__H.__.filter(function (g) { return !!g.__c; }); if (f.every(function (g) { return !g.__N; }))
        return !s || s.call(this, a, c, d); var p = r.__c.props !== a; return f.forEach(function (g) { if (g.__N) {
        var m = g.__[0];
        g.__ = g.__N, g.__N = void 0, m !== g.__[0] && (p = !0);
    } }), s && s.call(this, a, c, d) || p; };
    ct.__f = !0;
    var s = ct.shouldComponentUpdate, o = ct.componentWillUpdate;
    ct.componentWillUpdate = function (a, c, d) { if (this.__e) {
        var f = s;
        s = void 0, i(a, c, d), s = f;
    } o && o.call(this, a, c, d); }, ct.shouldComponentUpdate = i;
} return r.__N || r.__; }
function St(e, t) { var n = Ts(kr++, 3); !mt.__s && Ud(n.__H, t) && (n.__ = e, n.u = t, ct.__H.__h.push(n)); }
function ms(e) { return ps = 5, fr(function () { return { current: e }; }, []); }
function fr(e, t) { var n = Ts(kr++, 7); return Ud(n.__H, t) && (n.__ = e(), n.__H = t, n.__h = e), n.__; }
function Ab(e) { var t = ct.context[e.__c], n = Ts(kr++, 9); return n.c = e, t ? (n.__ == null && (n.__ = !0, t.sub(ct)), t.props.value) : e.__; }
function Eb() { for (var e; e = Fd.shift();)
    if (e.__P && e.__H)
        try {
            e.__H.__h.forEach(Ji), e.__H.__h.forEach(ca), e.__H.__h = [];
        }
        catch (t) {
            e.__H.__h = [], mt.__e(t, e.__v);
        } }
mt.__b = function (e) { ct = null, Mu && Mu(e); }, mt.__ = function (e, t) { e && t.__k && t.__k.__m && (e.__m = t.__k.__m), Lu && Lu(e, t); }, mt.__r = function (e) { Bu && Bu(e), kr = 0; var t = (ct = e.__c).__H; t && (zo === ct ? (t.__h = [], ct.__h = [], t.__.forEach(function (n) { n.__N && (n.__ = n.__N), n.u = n.__N = void 0; })) : (t.__h.forEach(Ji), t.__h.forEach(ca), t.__h = [], kr = 0)), zo = ct; }, mt.diffed = function (e) { ju && ju(e); var t = e.__c; t && t.__H && (t.__H.__h.length && (Fd.push(t) !== 1 && Nu === mt.requestAnimationFrame || ((Nu = mt.requestAnimationFrame) || Cb)(Eb)), t.__H.__.forEach(function (n) { n.u && (n.__H = n.u), n.u = void 0; })), zo = ct = null; }, mt.__c = function (e, t) { t.some(function (n) { try {
    n.__h.forEach(Ji), n.__h = n.__h.filter(function (r) { return !r.__ || ca(r); });
}
catch (r) {
    t.some(function (i) { i.__h && (i.__h = []); }), t = [], mt.__e(r, n.__v);
} }), Fu && Fu(e, t); }, mt.unmount = function (e) { Uu && Uu(e); var t, n = e.__c; n && n.__H && (n.__H.__.forEach(function (r) { try {
    Ji(r);
}
catch (i) {
    t = i;
} }), n.__H = void 0, t && mt.__e(t, n.__v)); };
var Zu = typeof requestAnimationFrame == "function";
function Cb(e) { var t, n = function () { clearTimeout(r), Zu && cancelAnimationFrame(t), setTimeout(e); }, r = setTimeout(n, 35); Zu && (t = requestAnimationFrame(n)); }
function Ji(e) { var t = ct, n = e.__c; typeof n == "function" && (e.__c = void 0, n()), ct = t; }
function ca(e) { var t = ct; e.__c = e.__(), ct = t; }
function Ud(e, t) { return !e || e.length !== t.length || t.some(function (n, r) { return n !== e[r]; }); }
function Ld(e, t) { return typeof t == "function" ? t(e) : t; }
const Ob = $t(["reference_daily", "manual", "purchase_cost", "card_settlement"]), Rb = wt({ fromAmount: Jo, toAmount: Jo, feeAmount: rr.nullable() }), Zd = Os.extend({ from: Qr, to: Qr, rate: Jo, mode: Ob, requestedDate: Xo.nullable(), effectiveDate: Xo.nullable(), provider: Ye().nullable(), retrievedAt: rn.nullable(), isManual: gd(), pairInput: Rb.nullable(), notes: Ye() }).superRefine((e, t) => { const n = r => t.addIssue({ code: "custom", message: r }); e.from === e.to && n("from 与 to 不能相同"), e.mode === "reference_daily" && (e.isManual && n("reference_daily 不能是手工汇率"), (e.provider === null || e.retrievedAt === null) && n("reference_daily 必须有 provider 与 retrievedAt"), e.requestedDate === null && n("reference_daily 必须有 requestedDate")), (e.mode === "manual" || e.mode === "purchase_cost") && !e.isManual && n(`${e.mode} 必须标记 isManual=true`), e.mode === "purchase_cost" && e.pairInput === null && n("purchase_cost 必须保存 pairInput"); }), Tb = $t(["half_up", "half_even", "down", "up"]), zb = wt({ mode: Tb, decimals: ht().int().min(0).max(8) }), Pb = Os.extend({ transactionId: qt, originalCurrency: Qr, originalAmount: rr, reportCurrency: Qr, rateSnapshot: Zd, convertedAmount: rr, rounding: zb, rateBasis: $t(["explicit", "on_or_before", "undated", "after_estimate"]), status: $t(["active", "superseded"]), confirmedAt: rn.nullable(), supersededBy: qt.nullable(), reason: Ye() }).superRefine((e, t) => { (e.rateSnapshot.from !== e.originalCurrency || e.rateSnapshot.to !== e.reportCurrency) && t.addIssue({ code: "custom", message: "汇率方向必须是 originalCurrency → reportCurrency" }), e.status === "superseded" != (e.supersededBy !== null) && t.addIssue({ code: "custom", message: "superseded 时必须填 supersededBy，active 时必须为 null" }); }), Kd = wt({ x: ht().min(0).max(1), y: ht().min(0).max(1) }), Db = wt({ kind: $t(["unit_interval", "percent", "engine_specific", "none"]), description: Ye() }), $b = $t(["block", "line", "word"]), Nb = wt({ id: Ye().min(1), text: Ye(), polygon: wn(Kd).min(3), confidence: ht().nullable(), level: $b, parentId: Ye().nullable() });
wt({ engineId: Ye().min(1), engineVersion: Ye().min(1), modelVersion: Ye().optional(), imageWidth: ht().int().positive(), imageHeight: ht().int().positive(), rawText: Ye(), detectedLanguages: wn(P0), confidenceScale: Db, blocks: wn(Nb), warnings: wn(Ye()) });
const Mb = wt({ attachmentId: qt, region: wn(Kd).min(3).nullable() }), Bb = $t(["receipt", "invoice", "card_slip", "bill", "refund", "other"]), jb = wt({ bookId: qt, transactionId: qt.nullable(), attachments: wn(Mb), type: Bb.nullable(), notes: Ye() }), Fb = Os.extend(jb.shape), gs = Symbol("no-base");
function Ku(e, t, n, r) { const i = { ...n }, s = [], o = []; for (const c of e) {
    const d = n[c], f = r[c];
    if (Vt(d, f))
        continue;
    if (t === gs) {
        o.push({ field: c, base: void 0, local: d, incoming: f });
        continue;
    }
    const p = t[c];
    Vt(d, p) ? (i[c] = f, s.push(c)) : Vt(f, p) || (c === "deletedAt" && d != null && f != null ? i[c] = String(d) < String(f) ? d : f : o.push({ field: c, base: p, local: d, incoming: f }));
} let a = !1; if (t !== gs && e.includes("deletedAt")) {
    const c = t.deletedAt ?? null, d = c === null && n.deletedAt != null, f = c === null && r.deletedAt != null, p = e.some(m => m !== "deletedAt" && !Vt(n[m], t[m])), g = e.some(m => m !== "deletedAt" && !Vt(r[m], t[m]));
    if (f && !d && p || d && !f && g) {
        a = !0, o.some(m => m.field === "deletedAt") || o.push({ field: "deletedAt", base: c, local: n.deletedAt, incoming: r.deletedAt });
        for (const m of s)
            i[m] = n[m];
        s.length = 0;
    }
} return { merged: i, takenFromIncoming: s, conflicts: o, deleteVsEdit: a }; }
const Yr = { transaction: G0, receipt: Fb, fxRate: Zd, fxConversion: Pb }, vs = { transaction: 0, fxRate: 1, receipt: 2, fxConversion: 3 };
function Ub(e, t) { switch (e) {
    case "transaction": return { bookId: t, merchant: null, location: { country: null, city: null, address: null }, date: null, time: null, currency: null, total: null, tax: null, category: null, tags: [], paymentMethod: null, receiptNumber: null, notes: "", reviewStatus: "needs_review", deletedAt: null };
    case "receipt": return { bookId: t, transactionId: null, attachments: [], type: null, notes: "", deletedAt: null };
    case "fxRate": return { mode: "manual", isManual: !0, requestedDate: null, effectiveDate: null, provider: null, retrievedAt: null, pairInput: null, notes: "", deletedAt: null };
    case "fxConversion": return { deletedAt: null };
} }
async function Wu(e, t, n = {}) { const r = (n.now ?? st)(), i = n.newId ?? Ct, s = await t.version(), o = new Map; for (const k of e.aliases)
    o.set(`${k.kind}:${k.aliasId}`, k.targetId); const a = async (k, S) => { let C = S; for (let T = 0; T < 16; T++) {
    const L = o.get(`${k}:${C}`) ?? await t.resolveAlias(k, C);
    if (L === C)
        return C;
    C = L;
} return C; }, c = [], d = new Map; let f = 0, p = 0; for (const [k, S] of e.attachments.entries()) {
    const C = await a("attachment", S.meta.id);
    if (await t.hasAttachment(C)) {
        c.push({ index: k, existingId: C }), p++;
        continue;
    }
    const T = (await t.findAttachmentBySha(S.meta.sha256))?.id ?? d.get(S.meta.sha256);
    T ? (c.push({ index: k, existingId: T }), p++) : (d.set(S.meta.sha256, S.meta.id), c.push({ index: k, existingId: null }), f++);
} const g = e.candidates.map((k, S) => S).sort((k, S) => vs[e.candidates[k].kind] - vs[e.candidates[S].kind] || k - S), m = [], b = new Map, y = []; for (const k of g) {
    const S = e.candidates[k], C = S.kind, T = { index: k, kind: C, sourceKey: S.mode === "patch" ? S.sourceKey : null }, D = { item: void 0, cand: S, local: void 0, foldFrom: null, incoming: {}, incomingRev: null, merged: null, takenFromIncoming: [], conflicts: [], history: [] }, L = (me, se) => { D.item = { ...T, targetId: me, outcome: "invalid", errors: se }, m.push(D); };
    if (S.mode === "revision") {
        const me = Yr[C].safeParse(S.record);
        if (!me.success) {
            L(S.record.id, me.error.issues.map(Le => `${Le.path.join(".")}: ${Le.message}`));
            continue;
        }
        const se = me.data, Ee = pt(se), ge = S.history.find(Le => Le.rev === se.rev);
        if (!ge || !Vt(ge.content, Ee) || await ei(Ee, ge.parents) !== se.rev) {
            L(se.id, [ge ? "rev 与内容不符（数据包可能被修改或损坏）" : "缺少当前版本的历史节点"]);
            continue;
        }
        const Ae = await a(C, se.id);
        let X = await t.get(C, Ae);
        if (!X) {
            for (const Le of e.aliases)
                if (Le.kind === C && Le.targetId === Ae) {
                    const Ge = await t.get(C, Le.aliasId);
                    if (Ge) {
                        X = Ge, D.foldFrom = Le.aliasId;
                        break;
                    }
                }
        }
        if (D.local = X, D.incoming = Ee, D.incomingRev = se.rev, D.history = [...S.history], !X) {
            const Le = C === "transaction" ? await Hu(t, Ee, Ae, y) : [];
            D.item = Le.length ? { ...T, targetId: Ae, outcome: "suspected_duplicate", matches: Le } : { ...T, targetId: Ae, outcome: "insert" }, Le.length || y.push({ index: k, content: Ee }), m.push(D);
            continue;
        }
        const Q = await t.history(C, X.id), Re = new U0().add(Q).add(D.history), xe = pt(X), ye = D.foldFrom !== null;
        if (X.rev === se.rev || Re.isAncestor(se.rev, X.rev))
            D.item = ye ? { ...T, targetId: Ae, outcome: "update", changedFields: ["id"], autoMerged: !1 } : { ...T, targetId: Ae, outcome: "unchanged", reason: X.rev === se.rev ? "same" : "older" }, ye && (D.merged = xe);
        else if (Vt(xe, Ee))
            D.item = { ...T, targetId: Ae, outcome: "unchanged", reason: "same" }, D.merged = xe;
        else if (Re.isAncestor(X.rev, se.rev))
            D.merged = Ee, D.takenFromIncoming = Kb(xe, Ee), D.item = { ...T, targetId: Ae, outcome: "update", changedFields: D.takenFromIncoming, autoMerged: !1 };
        else {
            const Le = Re.commonAncestor(X.rev, se.rev), Ge = Le ? Re.content(Le) : void 0, Ze = Wd(xe, Ee), Ke = Ku(Ze, Ge ?? gs, xe, Ee);
            D.merged = Ke.merged, D.takenFromIncoming = Ke.takenFromIncoming, D.conflicts = Ke.conflicts, D.item = Ke.conflicts.length ? { ...T, targetId: Ae, outcome: "conflict", conflicts: Ke.conflicts, deleteVsEdit: Ke.deleteVsEdit, noBase: !Ge } : { ...T, targetId: Ae, outcome: "update", changedFields: Ke.takenFromIncoming, autoMerged: !0 };
        }
        m.push(D);
        continue;
    }
    let W = S.id ? await a(C, S.id) : null;
    if (!W && S.sourceKey) {
        const me = b.get(`${C}:${S.sourceKey}`) ?? await t.findBySourceKey(C, S.sourceKey);
        me && (W = await a(C, me));
    }
    if ("deletedAt" in S.fields) {
        L(W ?? i(), ["fields 里不能有 deletedAt，删除请用 deleteRequested"]);
        continue;
    }
    const j = W ? await t.get(C, W) : void 0;
    if (D.local = j, !j) {
        const me = W ?? i();
        if (S.sourceKey && b.set(`${C}:${S.sourceKey}`, me), S.deleteRequested) {
            D.item = { ...T, targetId: me, outcome: "unchanged", reason: "delete_of_missing" }, m.push(D);
            continue;
        }
        const se = { ...Ub(C, e.defaultBookId), ...Vu(S.fields) };
        if (C === "fxRate" && e.source === "xlsx" && (
            se.mode === "reference_daily" && (!se.provider || !se.retrievedAt || !se.requestedDate) ||
            se.mode === "purchase_cost" && !se.pairInput
        )) {
            se.notes = [se.notes, "由 Excel 导入，原始汇率来源信息不完整"].filter(Boolean).join(" · ");
            se.mode = "manual";
            se.isManual = true;
        }
        const Ee = Yr[C].safeParse({ ...se, ...Wb(me, r, e.deviceId), ...C === "transaction" ? { fieldSources: {} } : {} });
        if (!Ee.success) {
            L(me, Ee.error.issues.map(Ae => `${Ae.path.join(".")}: ${Ae.message}`));
            continue;
        }
        D.incoming = se;
        const ge = C === "transaction" ? await Hu(t, se, me, y) : [];
        D.item = ge.length ? { ...T, targetId: me, outcome: "suspected_duplicate", matches: ge } : { ...T, targetId: me, outcome: "insert" }, ge.length || y.push({ index: k, content: se }), m.push(D);
        continue;
    }
    const M = pt(j), Y = Vu(S.fields), N = { ...M, ...Y }, H = Object.keys(Y);
    S.deleteRequested && M.deletedAt == null && (N.deletedAt = r, H.push("deletedAt"));
    const O = S.base ? { deletedAt: null, ...S.base } : gs, V = Ku(H, O, M, N);
    if (D.incoming = N, D.merged = V.merged, D.takenFromIncoming = V.takenFromIncoming, D.conflicts = V.conflicts, V.conflicts.length)
        D.item = { ...T, targetId: j.id, outcome: "conflict", conflicts: V.conflicts, deleteVsEdit: V.deleteVsEdit, noBase: S.base === null };
    else if (!V.takenFromIncoming.length)
        D.item = { ...T, targetId: j.id, outcome: "unchanged", reason: "same" };
    else {
        const me = Yr[C].safeParse({ ...j, ...V.merged });
        if (!me.success) {
            L(j.id, me.error.issues.map(se => `${se.path.join(".")}: ${se.message}`));
            continue;
        }
        D.item = { ...T, targetId: j.id, outcome: "update", changedFields: V.takenFromIncoming, autoMerged: !1 };
    }
    m.push(D);
} m.sort((k, S) => k.item.index - S.item.index); const w = m.map(k => k.item), _ = k => w.filter(S => S.outcome === k).length; return { batch: e, storeVersion: s, items: w, summary: { insert: _("insert"), unchanged: _("unchanged"), update: _("update"), conflict: _("conflict"), suspectedDuplicate: _("suspected_duplicate"), invalid: _("invalid"), attachmentsNew: f, attachmentsDuplicate: p }, internal: { prepared: m, attachments: c, now: r } }; }
async function Hu(e, t, n, r) { const i = t; if (i.date === null || i.currency === null || i.total === null || i.deletedAt !== null)
    return []; const s = [], o = await e.findDuplicateCandidates({ bookId: i.bookId, date: i.date, currency: i.currency, total: i.total }); for (const a of o) {
    if (a.id === n)
        continue;
    const c = aa(i, a);
    c && s.push({ existingId: a.id, batchIndex: null, ...c });
} for (const a of r) {
    const c = aa(i, a.content);
    c && s.push({ existingId: null, batchIndex: a.index, ...c });
} return s; }
class Lb extends Error {
    constructor() { super("预览生成后数据库已变化，请重新预览"), this.name = "StalePlanError"; }
}
async function Zb(e, t, n, r = {}) { if (await n.version() !== e.storeVersion)
    throw new Lb; const wasEmpty = await n.db.transactions.count() === 0 && await n.db.fxRates.count() === 0; const { prepared: i, attachments: s, now: o } = e.internal, a = e.batch, c = { put: [], remove: [], revisions: [], aliases: [...a.aliases], sourceKeys: [], attachments: [], ocrRuns: [], fieldCandidates: [] }, d = { inserted: 0, updated: 0, unchanged: 0, mergedDuplicates: 0, deferred: 0, invalid: 0, assigned: [] }, f = new Map; for (const { index: k, existingId: S } of s) {
    const C = a.attachments[k];
    if (S) {
        S !== C.meta.id && (f.set(C.meta.id, S), c.aliases.push({ kind: "attachment", aliasId: C.meta.id, targetId: S, createdAt: o, reason: "same_file" }));
        continue;
    }
    const T = await C.blob();
    if (await wr(new Uint8Array(await T.arrayBuffer())) !== C.meta.sha256)
        throw new Error(`附件 ${C.meta.id} 的 SHA-256 与清单不符，已中止导入`);
    c.attachments.push({ meta: C.meta, blob: T });
} const p = new Map; for (const k of a.aliases)
    k.kind === "transaction" && p.set(k.aliasId, k.targetId); const g = [...i].sort((k, S) => vs[k.item.kind] - vs[S.item.kind] || k.item.index - S.item.index), m = new Map; for (const k of g) {
    const { item: S, cand: C } = k, T = S.kind, D = t[S.index], L = C.mode === "revision" ? C.record.id : C.id, W = M => { C.mode === "patch" && (d.assigned.push({ index: S.index, sourceKey: C.sourceKey, id: M }), C.sourceKey && c.sourceKeys.push({ kind: T, key: C.sourceKey, id: M })); }, j = M => { for (const Y of k.history)
        c.revisions.push({ ...Y, recordId: M }); };
    switch (S.outcome) {
        case "invalid":
            d.invalid++;
            continue;
        case "unchanged":
            d.unchanged++, k.local && j(k.local.id), k.merged && k.local && k.incomingRev && k.incomingRev !== k.local.rev && await _(k, k.merged, [], !0), S.reason !== "delete_of_missing" && W(S.targetId);
            continue;
        case "insert":
            await w(k, S.targetId), d.inserted++, m.set(S.index, S.targetId), W(S.targetId);
            continue;
        case "update": {
            await _(k, k.merged, k.takenFromIncoming, S.autoMerged), d.updated++, W(S.targetId);
            continue;
        }
        case "conflict": {
            if (!D || D.type !== "resolve") {
                d.deferred++;
                continue;
            }
            const M = { ...k.merged }, Y = [...k.takenFromIncoming];
            for (const N of k.conflicts)
                D.choose[N.field] === "incoming" ? (M[N.field] = N.incoming, Y.push(N.field)) : M[N.field] = pt(k.local)[N.field];
            await _(k, M, Y, !0), d.updated++, W(S.targetId);
            continue;
        }
        case "suspected_duplicate": {
            if (!D || D.type === "defer" || D.type === "resolve") {
                d.deferred++;
                continue;
            }
            if (D.type === "keep_separate") {
                await w(k, S.targetId), d.inserted++, m.set(S.index, S.targetId), W(S.targetId);
                continue;
            }
            if (!S.matches.some(me => me.existingId === D.targetId))
                throw new Error(`merge_into 的目标 ${D.targetId} 不在疑似重复列表中`);
            const Y = await n.get("transaction", D.targetId);
            if (!Y)
                throw new Error(`目标交易 ${D.targetId} 不存在`);
            const N = pt(Y), H = { ...N }, O = [];
            for (const [me, se] of Object.entries(k.incoming))
                if (me === "tags" && Array.isArray(se)) {
                    const Ee = [...new Set([...N.tags, ...se])];
                    Ee.length !== N.tags.length && (H.tags = Ee, O.push("tags"));
                }
                else
                    N[me] === null && se !== null && se !== void 0 && (H[me] = se, O.push(me));
            const V = { ...k, local: Y, foldFrom: null };
            await _(V, H, O, !0), L && L !== Y.id && (c.aliases.push({ kind: "transaction", aliasId: L, targetId: Y.id, createdAt: o, reason: "duplicate_merge" }), p.set(L, Y.id)), p.set(S.targetId, Y.id), d.mergedDuplicates++, W(Y.id);
            continue;
        }
    }
} for (const k of a.ocrRuns)
    await n.hasOcrRun(k.id) || c.ocrRuns.push(k); for (const k of a.fieldCandidates)
    await n.hasFieldCandidate(k.id) || c.fieldCandidates.push(k); c.reviews = [...a.reviews ?? []];
    for (const entry of c.put.filter(entry => entry.kind === "receipt")) {
        const review = await n.db.reviews.get(entry.record.id);
        if (review && review.transactionId !== entry.record.transactionId)
            c.reviews.push(review);
    }
    c.restoredSourceKeys = a.restoredSourceKeys?.map(source => source.kind === "transaction" && p.has(source.id) ? { ...source, id: p.get(source.id) } : source);
    if (wasEmpty && d.inserted > 0)
        c.restoredSettings = a.restoredSettings;
    // A previously merged transaction may still exist on this device.
    for (const alias of c.aliases) {
        if (alias.kind !== "transaction" || alias.aliasId === alias.targetId)
            continue;
        const old = await n.get("transaction", alias.aliasId);
        if (!old) continue;
        const kept = c.put.find(entry => entry.kind === "transaction" && entry.record.id === alias.targetId)?.record
            ?? await n.get("transaction", alias.targetId);
        if (!kept) throw new Error("合并目标缺失，请导入含保留交易的完整数据包。");
        const graph = new U0().add(await n.history("transaction", kept.id))
            .add(c.revisions.filter(node => node.kind === "transaction" && node.recordId === kept.id));
        if (!graph.isAncestor(old.rev, kept.rev) && !c.aliases.slice(a.aliases.length).includes(alias))
            throw new Error("被合并的旧交易在本机有独立修改。请备份本机，核对这笔交易后再同步。");
        c.remove.push({ kind: "transaction", id: old.id });
        for (const [kind, table] of [["receipt", n.db.receipts], ["fxConversion", n.db.fxConversions]]) {
            for (const record of await table.where("transactionId").equals(old.id).toArray()) {
                if (c.put.some(entry => entry.kind === kind && entry.record.id === record.id)) continue;
                await yt(n, c, { kind, id: record.id, next: { ...pt(record), transactionId: kept.id }, deviceId: a.deviceId, now: o });
                if (kind === "receipt") {
                    const review = await n.db.reviews.get(record.id);
                    if (review) c.reviews.push(review);
                }
            }
        }
    }
    await n.commit(c, { expectedVersion: e.storeVersion });
    return d;
    function b(k, S) { const C = { ...S }; return (k === "receipt" || k === "fxConversion") && typeof C.transactionId == "string" && (C.transactionId = p.get(C.transactionId) ?? C.transactionId), k === "receipt" && Array.isArray(C.attachments) && (C.attachments = C.attachments.map(T => ({ ...T, attachmentId: f.get(T.attachmentId) ?? T.attachmentId }))), C; } function y() { return a.source === "zip" || a.source === "xlsx" ? { kind: "import", source: a.source, at: o } : a.source === "manual" ? { kind: "manual", at: o } : null; } async function w(k, S) { const C = k.item.kind, T = b(C, k.incoming); if (k.cand.mode === "revision" && Vt(T, k.incoming) && S === k.cand.record.id) {
    c.put.push({ kind: C, record: k.cand.record });
    for (const M of k.history)
        c.revisions.push(M);
    return;
} const D = k.incomingRev ? [k.incomingRev] : [], L = await ei(T, D); let W; if (C === "transaction")
    if (k.cand.mode === "revision")
        W = k.cand.record.fieldSources;
    else {
        W = {};
        const M = y();
        if (M)
            for (const Y of Object.keys(k.cand.fields))
                na.safeParse(Y).success && (W[Y] = M);
    } const j = { ...T, id: S, rev: L, createdAt: k.cand.mode === "revision" ? k.cand.record.createdAt : o, updatedAt: o, deviceId: a.deviceId, ...W ? { fieldSources: W } : {} }; c.put.push({ kind: C, record: Yr[C].parse(j) }); for (const M of k.history)
    c.revisions.push({ ...M, recordId: S }); c.revisions.push({ kind: C, recordId: S, rev: L, parents: D, content: T }); } async function _(k, S, C, T) { const D = k.item.kind, L = k.local, W = k.item.outcome === "suspected_duplicate" ? L.id : k.item.targetId, j = b(D, S); for (const O of k.history)
    c.revisions.push({ ...O, recordId: W }); if (k.foldFrom && c.remove.push({ kind: D, id: k.foldFrom }), !T && k.cand.mode === "revision" && Vt(j, k.incoming) && W === k.cand.record.id) {
    c.put.push({ kind: D, record: k.cand.record });
    return;
} const M = [L.rev]; if (k.incomingRev && k.incomingRev !== L.rev && M.push(k.incomingRev), M.length === 1 && !k.foldFrom && Vt(j, pt(L)))
    return; const Y = await ei(j, M); let N; if (D === "transaction") {
    N = { ...L.fieldSources };
    const O = k.cand.mode === "revision" ? k.cand.record.fieldSources : null, V = y();
    for (const me of C) {
        if (!na.safeParse(me).success)
            continue;
        const se = O ? O[me] : V;
        se ? N[me] = se : delete N[me];
    }
} const H = { ...j, id: W, rev: Y, createdAt: L.createdAt, updatedAt: o, deviceId: a.deviceId, ...N ? { fieldSources: N } : {} }; c.put.push({ kind: D, record: Yr[D].parse(H) }), c.revisions.push({ kind: D, recordId: W, rev: Y, parents: M, content: j }); } }
function Vu(e) { return Object.fromEntries(Object.entries(e).filter(([, t]) => t !== void 0)); }
function Wd(e, t) { return [...new Set([...Object.keys(e), ...Object.keys(t)])]; }
function Kb(e, t) { return Wd(e, t).filter(n => !Vt(e[n], t[n])); }
function Wb(e, t, n) { return { id: e, rev: "0".repeat(64), createdAt: t, updatedAt: t, deviceId: n }; }
function Li(e) { throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.'); }
var Po = { exports: {} };
var Yu;
function Hb() {
    return Yu || (Yu = 1, (function (e, t) {
        (function (n) { e.exports = n(); })(function () {
            return (function n(r, i, s) { function o(d, f) { if (!i[d]) {
                if (!r[d]) {
                    var p = typeof Li == "function" && Li;
                    if (!f && p)
                        return p(d, !0);
                    if (a)
                        return a(d, !0);
                    var g = new Error("Cannot find module '" + d + "'");
                    throw g.code = "MODULE_NOT_FOUND", g;
                }
                var m = i[d] = { exports: {} };
                r[d][0].call(m.exports, function (b) { var y = r[d][1][b]; return o(y || b); }, m, m.exports, n, r, i, s);
            } return i[d].exports; } for (var a = typeof Li == "function" && Li, c = 0; c < s.length; c++)
                o(s[c]); return o; })({ 1: [function (n, r, i) { var s = n("./utils"), o = n("./support"), a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="; i.encode = function (c) { for (var d, f, p, g, m, b, y, w = [], _ = 0, k = c.length, S = k, C = s.getTypeOf(c) !== "string"; _ < c.length;)
                        S = k - _, p = C ? (d = c[_++], f = _ < k ? c[_++] : 0, _ < k ? c[_++] : 0) : (d = c.charCodeAt(_++), f = _ < k ? c.charCodeAt(_++) : 0, _ < k ? c.charCodeAt(_++) : 0), g = d >> 2, m = (3 & d) << 4 | f >> 4, b = 1 < S ? (15 & f) << 2 | p >> 6 : 64, y = 2 < S ? 63 & p : 64, w.push(a.charAt(g) + a.charAt(m) + a.charAt(b) + a.charAt(y)); return w.join(""); }, i.decode = function (c) { var d, f, p, g, m, b, y = 0, w = 0, _ = "data:"; if (c.substr(0, _.length) === _)
                        throw new Error("Invalid base64 input, it looks like a data url."); var k, S = 3 * (c = c.replace(/[^A-Za-z0-9+/=]/g, "")).length / 4; if (c.charAt(c.length - 1) === a.charAt(64) && S--, c.charAt(c.length - 2) === a.charAt(64) && S--, S % 1 != 0)
                        throw new Error("Invalid base64 input, bad content length."); for (k = o.uint8array ? new Uint8Array(0 | S) : new Array(0 | S); y < c.length;)
                        d = a.indexOf(c.charAt(y++)) << 2 | (g = a.indexOf(c.charAt(y++))) >> 4, f = (15 & g) << 4 | (m = a.indexOf(c.charAt(y++))) >> 2, p = (3 & m) << 6 | (b = a.indexOf(c.charAt(y++))), k[w++] = d, m !== 64 && (k[w++] = f), b !== 64 && (k[w++] = p); return k; }; }, { "./support": 30, "./utils": 32 }], 2: [function (n, r, i) { var s = n("./external"), o = n("./stream/DataWorker"), a = n("./stream/Crc32Probe"), c = n("./stream/DataLengthProbe"); function d(f, p, g, m, b) { this.compressedSize = f, this.uncompressedSize = p, this.crc32 = g, this.compression = m, this.compressedContent = b; } d.prototype = { getContentWorker: function () { var f = new o(s.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new c("data_length")), p = this; return f.on("end", function () { if (this.streamInfo.data_length !== p.uncompressedSize)
                            throw new Error("Bug : uncompressed data size mismatch"); }), f; }, getCompressedWorker: function () { return new o(s.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression); } }, d.createWorkerFrom = function (f, p, g) { return f.pipe(new a).pipe(new c("uncompressedSize")).pipe(p.compressWorker(g)).pipe(new c("compressedSize")).withStreamInfo("compression", p); }, r.exports = d; }, { "./external": 6, "./stream/Crc32Probe": 25, "./stream/DataLengthProbe": 26, "./stream/DataWorker": 27 }], 3: [function (n, r, i) { var s = n("./stream/GenericWorker"); i.STORE = { magic: "\0\0", compressWorker: function () { return new s("STORE compression"); }, uncompressWorker: function () { return new s("STORE decompression"); } }, i.DEFLATE = n("./flate"); }, { "./flate": 7, "./stream/GenericWorker": 28 }], 4: [function (n, r, i) { var s = n("./utils"), o = (function () { for (var a, c = [], d = 0; d < 256; d++) {
                        a = d;
                        for (var f = 0; f < 8; f++)
                            a = 1 & a ? 3988292384 ^ a >>> 1 : a >>> 1;
                        c[d] = a;
                    } return c; })(); r.exports = function (a, c) { return a !== void 0 && a.length ? s.getTypeOf(a) !== "string" ? (function (d, f, p, g) { var m = o, b = g + p; d ^= -1; for (var y = g; y < b; y++)
                        d = d >>> 8 ^ m[255 & (d ^ f[y])]; return -1 ^ d; })(0 | c, a, a.length, 0) : (function (d, f, p, g) { var m = o, b = g + p; d ^= -1; for (var y = g; y < b; y++)
                        d = d >>> 8 ^ m[255 & (d ^ f.charCodeAt(y))]; return -1 ^ d; })(0 | c, a, a.length, 0) : 0; }; }, { "./utils": 32 }], 5: [function (n, r, i) { i.base64 = !1, i.binary = !1, i.dir = !1, i.createFolders = !0, i.date = null, i.compression = null, i.compressionOptions = null, i.comment = null, i.unixPermissions = null, i.dosPermissions = null; }, {}], 6: [function (n, r, i) { var s = null; s = typeof Promise < "u" ? Promise : n("lie"), r.exports = { Promise: s }; }, { lie: 37 }], 7: [function (n, r, i) { var s = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Uint32Array < "u", o = n("pako"), a = n("./utils"), c = n("./stream/GenericWorker"), d = s ? "uint8array" : "array"; function f(p, g) { c.call(this, "FlateWorker/" + p), this._pako = null, this._pakoAction = p, this._pakoOptions = g, this.meta = {}; } i.magic = "\b\0", a.inherits(f, c), f.prototype.processChunk = function (p) { this.meta = p.meta, this._pako === null && this._createPako(), this._pako.push(a.transformTo(d, p.data), !1); }, f.prototype.flush = function () { c.prototype.flush.call(this), this._pako === null && this._createPako(), this._pako.push([], !0); }, f.prototype.cleanUp = function () { c.prototype.cleanUp.call(this), this._pako = null; }, f.prototype._createPako = function () { this._pako = new o[this._pakoAction]({ raw: !0, level: this._pakoOptions.level || -1 }); var p = this; this._pako.onData = function (g) { p.push({ data: g, meta: p.meta }); }; }, i.compressWorker = function (p) { return new f("Deflate", p); }, i.uncompressWorker = function () { return new f("Inflate", {}); }; }, { "./stream/GenericWorker": 28, "./utils": 32, pako: 38 }], 8: [function (n, r, i) {
                        function s(m, b) { var y, w = ""; for (y = 0; y < b; y++)
                            w += String.fromCharCode(255 & m), m >>>= 8; return w; }
                        function o(m, b, y, w, _, k) {
                            var S, C, T = m.file, D = m.compression, L = k !== d.utf8encode, W = a.transformTo("string", k(T.name)), j = a.transformTo("string", d.utf8encode(T.name)), M = T.comment, Y = a.transformTo("string", k(M)), N = a.transformTo("string", d.utf8encode(M)), H = j.length !== T.name.length, O = N.length !== M.length, V = "", me = "", se = "", Ee = T.dir, ge = T.date, Ae = { crc32: 0, compressedSize: 0, uncompressedSize: 0 };
                            b && !y || (Ae.crc32 = m.crc32, Ae.compressedSize = m.compressedSize, Ae.uncompressedSize = m.uncompressedSize);
                            var X = 0;
                            b && (X |= 8), L || !H && !O || (X |= 2048);
                            var Q = 0, Re = 0;
                            Ee && (Q |= 16), _ === "UNIX" ? (Re = 798, Q |= (function (ye, Le) { var Ge = ye; return ye || (Ge = Le ? 16893 : 33204), (65535 & Ge) << 16; })(T.unixPermissions, Ee)) : (Re = 20, Q |= (function (ye) { return 63 & (ye || 0); })(T.dosPermissions)), S = ge.getUTCHours(), S <<= 6, S |= ge.getUTCMinutes(), S <<= 5, S |= ge.getUTCSeconds() / 2, C = ge.getUTCFullYear() - 1980, C <<= 4, C |= ge.getUTCMonth() + 1, C <<= 5, C |= ge.getUTCDate(), H && (me = s(1, 1) + s(f(W), 4) + j, V += "up" + s(me.length, 2) + me), O && (se = s(1, 1) + s(f(Y), 4) + N, V += "uc" + s(se.length, 2) + se);
                            var xe = "";
                            return xe += `
\0`, xe += s(X, 2), xe += D.magic, xe += s(S, 2), xe += s(C, 2), xe += s(Ae.crc32, 4), xe += s(Ae.compressedSize, 4), xe += s(Ae.uncompressedSize, 4), xe += s(W.length, 2), xe += s(V.length, 2), { fileRecord: p.LOCAL_FILE_HEADER + xe + W + V, dirRecord: p.CENTRAL_FILE_HEADER + s(Re, 2) + xe + s(Y.length, 2) + "\0\0\0\0" + s(Q, 4) + s(w, 4) + W + V + Y };
                        }
                        var a = n("../utils"), c = n("../stream/GenericWorker"), d = n("../utf8"), f = n("../crc32"), p = n("../signature");
                        function g(m, b, y, w) { c.call(this, "ZipFileWorker"), this.bytesWritten = 0, this.zipComment = b, this.zipPlatform = y, this.encodeFileName = w, this.streamFiles = m, this.accumulate = !1, this.contentBuffer = [], this.dirRecords = [], this.currentSourceOffset = 0, this.entriesCount = 0, this.currentFile = null, this._sources = []; }
                        a.inherits(g, c), g.prototype.push = function (m) { var b = m.meta.percent || 0, y = this.entriesCount, w = this._sources.length; this.accumulate ? this.contentBuffer.push(m) : (this.bytesWritten += m.data.length, c.prototype.push.call(this, { data: m.data, meta: { currentFile: this.currentFile, percent: y ? (b + 100 * (y - w - 1)) / y : 100 } })); }, g.prototype.openedSource = function (m) { this.currentSourceOffset = this.bytesWritten, this.currentFile = m.file.name; var b = this.streamFiles && !m.file.dir; if (b) {
                            var y = o(m, b, !1, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
                            this.push({ data: y.fileRecord, meta: { percent: 0 } });
                        }
                        else
                            this.accumulate = !0; }, g.prototype.closedSource = function (m) { this.accumulate = !1; var b = this.streamFiles && !m.file.dir, y = o(m, b, !0, this.currentSourceOffset, this.zipPlatform, this.encodeFileName); if (this.dirRecords.push(y.dirRecord), b)
                            this.push({ data: (function (w) { return p.DATA_DESCRIPTOR + s(w.crc32, 4) + s(w.compressedSize, 4) + s(w.uncompressedSize, 4); })(m), meta: { percent: 100 } });
                        else
                            for (this.push({ data: y.fileRecord, meta: { percent: 0 } }); this.contentBuffer.length;)
                                this.push(this.contentBuffer.shift()); this.currentFile = null; }, g.prototype.flush = function () { for (var m = this.bytesWritten, b = 0; b < this.dirRecords.length; b++)
                            this.push({ data: this.dirRecords[b], meta: { percent: 100 } }); var y = this.bytesWritten - m, w = (function (_, k, S, C, T) { var D = a.transformTo("string", T(C)); return p.CENTRAL_DIRECTORY_END + "\0\0\0\0" + s(_, 2) + s(_, 2) + s(k, 4) + s(S, 4) + s(D.length, 2) + D; })(this.dirRecords.length, y, m, this.zipComment, this.encodeFileName); this.push({ data: w, meta: { percent: 100 } }); }, g.prototype.prepareNextSource = function () { this.previous = this._sources.shift(), this.openedSource(this.previous.streamInfo), this.isPaused ? this.previous.pause() : this.previous.resume(); }, g.prototype.registerPrevious = function (m) { this._sources.push(m); var b = this; return m.on("data", function (y) { b.processChunk(y); }), m.on("end", function () { b.closedSource(b.previous.streamInfo), b._sources.length ? b.prepareNextSource() : b.end(); }), m.on("error", function (y) { b.error(y); }), this; }, g.prototype.resume = function () { return !!c.prototype.resume.call(this) && (!this.previous && this._sources.length ? (this.prepareNextSource(), !0) : this.previous || this._sources.length || this.generatedError ? void 0 : (this.end(), !0)); }, g.prototype.error = function (m) { var b = this._sources; if (!c.prototype.error.call(this, m))
                            return !1; for (var y = 0; y < b.length; y++)
                            try {
                                b[y].error(m);
                            }
                            catch { } return !0; }, g.prototype.lock = function () { c.prototype.lock.call(this); for (var m = this._sources, b = 0; b < m.length; b++)
                            m[b].lock(); }, r.exports = g;
                    }, { "../crc32": 4, "../signature": 23, "../stream/GenericWorker": 28, "../utf8": 31, "../utils": 32 }], 9: [function (n, r, i) { var s = n("../compressions"), o = n("./ZipFileWorker"); i.generateWorker = function (a, c, d) { var f = new o(c.streamFiles, d, c.platform, c.encodeFileName), p = 0; try {
                        a.forEach(function (g, m) { p++; var b = (function (k, S) { var C = k || S, T = s[C]; if (!T)
                            throw new Error(C + " is not a valid compression method !"); return T; })(m.options.compression, c.compression), y = m.options.compressionOptions || c.compressionOptions || {}, w = m.dir, _ = m.date; m._compressWorker(b, y).withStreamInfo("file", { name: g, dir: w, date: _, comment: m.comment || "", unixPermissions: m.unixPermissions, dosPermissions: m.dosPermissions }).pipe(f); }), f.entriesCount = p;
                    }
                    catch (g) {
                        f.error(g);
                    } return f; }; }, { "../compressions": 3, "./ZipFileWorker": 8 }], 10: [function (n, r, i) { function s() { if (!(this instanceof s))
                        return new s; if (arguments.length)
                        throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide."); this.files = Object.create(null), this.comment = null, this.root = "", this.clone = function () { var o = new s; for (var a in this)
                        typeof this[a] != "function" && (o[a] = this[a]); return o; }; } (s.prototype = n("./object")).loadAsync = n("./load"), s.support = n("./support"), s.defaults = n("./defaults"), s.version = "3.10.1", s.loadAsync = function (o, a) { return new s().loadAsync(o, a); }, s.external = n("./external"), r.exports = s; }, { "./defaults": 5, "./external": 6, "./load": 11, "./object": 15, "./support": 30 }], 11: [function (n, r, i) { var s = n("./utils"), o = n("./external"), a = n("./utf8"), c = n("./zipEntries"), d = n("./stream/Crc32Probe"), f = n("./nodejsUtils"); function p(g) { return new o.Promise(function (m, b) { var y = g.decompressed.getContentWorker().pipe(new d); y.on("error", function (w) { b(w); }).on("end", function () { y.streamInfo.crc32 !== g.decompressed.crc32 ? b(new Error("Corrupted zip : CRC32 mismatch")) : m(); }).resume(); }); } r.exports = function (g, m) { var b = this; return m = s.extend(m || {}, { base64: !1, checkCRC32: !1, optimizedBinaryString: !1, createFolders: !1, decodeFileName: a.utf8decode }), f.isNode && f.isStream(g) ? o.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")) : s.prepareContent("the loaded zip file", g, !0, m.optimizedBinaryString, m.base64).then(function (y) { var w = new c(m); return w.load(y), w; }).then(function (y) { var w = [o.Promise.resolve(y)], _ = y.files; if (m.checkCRC32)
                        for (var k = 0; k < _.length; k++)
                            w.push(p(_[k])); return o.Promise.all(w); }).then(function (y) { for (var w = y.shift(), _ = w.files, k = 0; k < _.length; k++) {
                        var S = _[k], C = S.fileNameStr, T = s.resolve(S.fileNameStr);
                        b.file(T, S.decompressed, { binary: !0, optimizedBinaryString: !0, date: S.date, dir: S.dir, comment: S.fileCommentStr.length ? S.fileCommentStr : null, unixPermissions: S.unixPermissions, dosPermissions: S.dosPermissions, createFolders: m.createFolders }), S.dir || (b.file(T).unsafeOriginalName = C);
                    } return w.zipComment.length && (b.comment = w.zipComment), b; }); }; }, { "./external": 6, "./nodejsUtils": 14, "./stream/Crc32Probe": 25, "./utf8": 31, "./utils": 32, "./zipEntries": 33 }], 12: [function (n, r, i) { var s = n("../utils"), o = n("../stream/GenericWorker"); function a(c, d) { o.call(this, "Nodejs stream input adapter for " + c), this._upstreamEnded = !1, this._bindStream(d); } s.inherits(a, o), a.prototype._bindStream = function (c) { var d = this; (this._stream = c).pause(), c.on("data", function (f) { d.push({ data: f, meta: { percent: 0 } }); }).on("error", function (f) { d.isPaused ? this.generatedError = f : d.error(f); }).on("end", function () { d.isPaused ? d._upstreamEnded = !0 : d.end(); }); }, a.prototype.pause = function () { return !!o.prototype.pause.call(this) && (this._stream.pause(), !0); }, a.prototype.resume = function () { return !!o.prototype.resume.call(this) && (this._upstreamEnded ? this.end() : this._stream.resume(), !0); }, r.exports = a; }, { "../stream/GenericWorker": 28, "../utils": 32 }], 13: [function (n, r, i) { var s = n("readable-stream").Readable; function o(a, c, d) { s.call(this, c), this._helper = a; var f = this; a.on("data", function (p, g) { f.push(p) || f._helper.pause(), d && d(g); }).on("error", function (p) { f.emit("error", p); }).on("end", function () { f.push(null); }); } n("../utils").inherits(o, s), o.prototype._read = function () { this._helper.resume(); }, r.exports = o; }, { "../utils": 32, "readable-stream": 16 }], 14: [function (n, r, i) { r.exports = { isNode: typeof Buffer < "u", newBufferFrom: function (s, o) { if (Buffer.from && Buffer.from !== Uint8Array.from)
                            return Buffer.from(s, o); if (typeof s == "number")
                            throw new Error('The "data" argument must not be a number'); return new Buffer(s, o); }, allocBuffer: function (s) { if (Buffer.alloc)
                            return Buffer.alloc(s); var o = new Buffer(s); return o.fill(0), o; }, isBuffer: function (s) { return Buffer.isBuffer(s); }, isStream: function (s) { return s && typeof s.on == "function" && typeof s.pause == "function" && typeof s.resume == "function"; } }; }, {}], 15: [function (n, r, i) { function s(T, D, L) { var W, j = a.getTypeOf(D), M = a.extend(L || {}, f); M.date = M.date || new Date, M.compression !== null && (M.compression = M.compression.toUpperCase()), typeof M.unixPermissions == "string" && (M.unixPermissions = parseInt(M.unixPermissions, 8)), M.unixPermissions && 16384 & M.unixPermissions && (M.dir = !0), M.dosPermissions && 16 & M.dosPermissions && (M.dir = !0), M.dir && (T = _(T)), M.createFolders && (W = w(T)) && k.call(this, W, !0); var Y = j === "string" && M.binary === !1 && M.base64 === !1; L && L.binary !== void 0 || (M.binary = !Y), (D instanceof p && D.uncompressedSize === 0 || M.dir || !D || D.length === 0) && (M.base64 = !1, M.binary = !0, D = "", M.compression = "STORE", j = "string"); var N = null; N = D instanceof p || D instanceof c ? D : b.isNode && b.isStream(D) ? new y(T, D) : a.prepareContent(T, D, M.binary, M.optimizedBinaryString, M.base64); var H = new g(T, N, M); this.files[T] = H; } var o = n("./utf8"), a = n("./utils"), c = n("./stream/GenericWorker"), d = n("./stream/StreamHelper"), f = n("./defaults"), p = n("./compressedObject"), g = n("./zipObject"), m = n("./generate"), b = n("./nodejsUtils"), y = n("./nodejs/NodejsStreamInputAdapter"), w = function (T) { T.slice(-1) === "/" && (T = T.substring(0, T.length - 1)); var D = T.lastIndexOf("/"); return 0 < D ? T.substring(0, D) : ""; }, _ = function (T) { return T.slice(-1) !== "/" && (T += "/"), T; }, k = function (T, D) { return D = D !== void 0 ? D : f.createFolders, T = _(T), this.files[T] || s.call(this, T, null, { dir: !0, createFolders: D }), this.files[T]; }; function S(T) { return Object.prototype.toString.call(T) === "[object RegExp]"; } var C = { load: function () { throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide."); }, forEach: function (T) { var D, L, W; for (D in this.files)
                            W = this.files[D], (L = D.slice(this.root.length, D.length)) && D.slice(0, this.root.length) === this.root && T(L, W); }, filter: function (T) { var D = []; return this.forEach(function (L, W) { T(L, W) && D.push(W); }), D; }, file: function (T, D, L) { if (arguments.length !== 1)
                            return T = this.root + T, s.call(this, T, D, L), this; if (S(T)) {
                            var W = T;
                            return this.filter(function (M, Y) { return !Y.dir && W.test(M); });
                        } var j = this.files[this.root + T]; return j && !j.dir ? j : null; }, folder: function (T) { if (!T)
                            return this; if (S(T))
                            return this.filter(function (j, M) { return M.dir && T.test(j); }); var D = this.root + T, L = k.call(this, D), W = this.clone(); return W.root = L.name, W; }, remove: function (T) { T = this.root + T; var D = this.files[T]; if (D || (T.slice(-1) !== "/" && (T += "/"), D = this.files[T]), D && !D.dir)
                            delete this.files[T];
                        else
                            for (var L = this.filter(function (j, M) { return M.name.slice(0, T.length) === T; }), W = 0; W < L.length; W++)
                                delete this.files[L[W].name]; return this; }, generate: function () { throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide."); }, generateInternalStream: function (T) { var D, L = {}; try {
                            if ((L = a.extend(T || {}, { streamFiles: !1, compression: "STORE", compressionOptions: null, type: "", platform: "DOS", comment: null, mimeType: "application/zip", encodeFileName: o.utf8encode })).type = L.type.toLowerCase(), L.compression = L.compression.toUpperCase(), L.type === "binarystring" && (L.type = "string"), !L.type)
                                throw new Error("No output type specified.");
                            a.checkSupport(L.type), L.platform !== "darwin" && L.platform !== "freebsd" && L.platform !== "linux" && L.platform !== "sunos" || (L.platform = "UNIX"), L.platform === "win32" && (L.platform = "DOS");
                            var W = L.comment || this.comment || "";
                            D = m.generateWorker(this, L, W);
                        }
                        catch (j) {
                            (D = new c("error")).error(j);
                        } return new d(D, L.type || "string", L.mimeType); }, generateAsync: function (T, D) { return this.generateInternalStream(T).accumulate(D); }, generateNodeStream: function (T, D) { return (T = T || {}).type || (T.type = "nodebuffer"), this.generateInternalStream(T).toNodejsStream(D); } }; r.exports = C; }, { "./compressedObject": 2, "./defaults": 5, "./generate": 9, "./nodejs/NodejsStreamInputAdapter": 12, "./nodejsUtils": 14, "./stream/GenericWorker": 28, "./stream/StreamHelper": 29, "./utf8": 31, "./utils": 32, "./zipObject": 35 }], 16: [function (n, r, i) { r.exports = n("stream"); }, { stream: void 0 }], 17: [function (n, r, i) { var s = n("./DataReader"); function o(a) { s.call(this, a); for (var c = 0; c < this.data.length; c++)
                        a[c] = 255 & a[c]; } n("../utils").inherits(o, s), o.prototype.byteAt = function (a) { return this.data[this.zero + a]; }, o.prototype.lastIndexOfSignature = function (a) { for (var c = a.charCodeAt(0), d = a.charCodeAt(1), f = a.charCodeAt(2), p = a.charCodeAt(3), g = this.length - 4; 0 <= g; --g)
                        if (this.data[g] === c && this.data[g + 1] === d && this.data[g + 2] === f && this.data[g + 3] === p)
                            return g - this.zero; return -1; }, o.prototype.readAndCheckSignature = function (a) { var c = a.charCodeAt(0), d = a.charCodeAt(1), f = a.charCodeAt(2), p = a.charCodeAt(3), g = this.readData(4); return c === g[0] && d === g[1] && f === g[2] && p === g[3]; }, o.prototype.readData = function (a) { if (this.checkOffset(a), a === 0)
                        return []; var c = this.data.slice(this.zero + this.index, this.zero + this.index + a); return this.index += a, c; }, r.exports = o; }, { "../utils": 32, "./DataReader": 18 }], 18: [function (n, r, i) { var s = n("../utils"); function o(a) { this.data = a, this.length = a.length, this.index = 0, this.zero = 0; } o.prototype = { checkOffset: function (a) { this.checkIndex(this.index + a); }, checkIndex: function (a) { if (this.length < this.zero + a || a < 0)
                            throw new Error("End of data reached (data length = " + this.length + ", asked index = " + a + "). Corrupted zip ?"); }, setIndex: function (a) { this.checkIndex(a), this.index = a; }, skip: function (a) { this.setIndex(this.index + a); }, byteAt: function () { }, readInt: function (a) { var c, d = 0; for (this.checkOffset(a), c = this.index + a - 1; c >= this.index; c--)
                            d = (d << 8) + this.byteAt(c); return this.index += a, d; }, readString: function (a) { return s.transformTo("string", this.readData(a)); }, readData: function () { }, lastIndexOfSignature: function () { }, readAndCheckSignature: function () { }, readDate: function () { var a = this.readInt(4); return new Date(Date.UTC(1980 + (a >> 25 & 127), (a >> 21 & 15) - 1, a >> 16 & 31, a >> 11 & 31, a >> 5 & 63, (31 & a) << 1)); } }, r.exports = o; }, { "../utils": 32 }], 19: [function (n, r, i) { var s = n("./Uint8ArrayReader"); function o(a) { s.call(this, a); } n("../utils").inherits(o, s), o.prototype.readData = function (a) { this.checkOffset(a); var c = this.data.slice(this.zero + this.index, this.zero + this.index + a); return this.index += a, c; }, r.exports = o; }, { "../utils": 32, "./Uint8ArrayReader": 21 }], 20: [function (n, r, i) { var s = n("./DataReader"); function o(a) { s.call(this, a); } n("../utils").inherits(o, s), o.prototype.byteAt = function (a) { return this.data.charCodeAt(this.zero + a); }, o.prototype.lastIndexOfSignature = function (a) { return this.data.lastIndexOf(a) - this.zero; }, o.prototype.readAndCheckSignature = function (a) { return a === this.readData(4); }, o.prototype.readData = function (a) { this.checkOffset(a); var c = this.data.slice(this.zero + this.index, this.zero + this.index + a); return this.index += a, c; }, r.exports = o; }, { "../utils": 32, "./DataReader": 18 }], 21: [function (n, r, i) { var s = n("./ArrayReader"); function o(a) { s.call(this, a); } n("../utils").inherits(o, s), o.prototype.readData = function (a) { if (this.checkOffset(a), a === 0)
                        return new Uint8Array(0); var c = this.data.subarray(this.zero + this.index, this.zero + this.index + a); return this.index += a, c; }, r.exports = o; }, { "../utils": 32, "./ArrayReader": 17 }], 22: [function (n, r, i) { var s = n("../utils"), o = n("../support"), a = n("./ArrayReader"), c = n("./StringReader"), d = n("./NodeBufferReader"), f = n("./Uint8ArrayReader"); r.exports = function (p) { var g = s.getTypeOf(p); return s.checkSupport(g), g !== "string" || o.uint8array ? g === "nodebuffer" ? new d(p) : o.uint8array ? new f(s.transformTo("uint8array", p)) : new a(s.transformTo("array", p)) : new c(p); }; }, { "../support": 30, "../utils": 32, "./ArrayReader": 17, "./NodeBufferReader": 19, "./StringReader": 20, "./Uint8ArrayReader": 21 }], 23: [function (n, r, i) { i.LOCAL_FILE_HEADER = "PK", i.CENTRAL_FILE_HEADER = "PK", i.CENTRAL_DIRECTORY_END = "PK", i.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK\x07", i.ZIP64_CENTRAL_DIRECTORY_END = "PK", i.DATA_DESCRIPTOR = "PK\x07\b"; }, {}], 24: [function (n, r, i) { var s = n("./GenericWorker"), o = n("../utils"); function a(c) { s.call(this, "ConvertWorker to " + c), this.destType = c; } o.inherits(a, s), a.prototype.processChunk = function (c) { this.push({ data: o.transformTo(this.destType, c.data), meta: c.meta }); }, r.exports = a; }, { "../utils": 32, "./GenericWorker": 28 }], 25: [function (n, r, i) { var s = n("./GenericWorker"), o = n("../crc32"); function a() { s.call(this, "Crc32Probe"), this.withStreamInfo("crc32", 0); } n("../utils").inherits(a, s), a.prototype.processChunk = function (c) { this.streamInfo.crc32 = o(c.data, this.streamInfo.crc32 || 0), this.push(c); }, r.exports = a; }, { "../crc32": 4, "../utils": 32, "./GenericWorker": 28 }], 26: [function (n, r, i) { var s = n("../utils"), o = n("./GenericWorker"); function a(c) { o.call(this, "DataLengthProbe for " + c), this.propName = c, this.withStreamInfo(c, 0); } s.inherits(a, o), a.prototype.processChunk = function (c) { if (c) {
                        var d = this.streamInfo[this.propName] || 0;
                        this.streamInfo[this.propName] = d + c.data.length;
                    } o.prototype.processChunk.call(this, c); }, r.exports = a; }, { "../utils": 32, "./GenericWorker": 28 }], 27: [function (n, r, i) { var s = n("../utils"), o = n("./GenericWorker"); function a(c) { o.call(this, "DataWorker"); var d = this; this.dataIsReady = !1, this.index = 0, this.max = 0, this.data = null, this.type = "", this._tickScheduled = !1, c.then(function (f) { d.dataIsReady = !0, d.data = f, d.max = f && f.length || 0, d.type = s.getTypeOf(f), d.isPaused || d._tickAndRepeat(); }, function (f) { d.error(f); }); } s.inherits(a, o), a.prototype.cleanUp = function () { o.prototype.cleanUp.call(this), this.data = null; }, a.prototype.resume = function () { return !!o.prototype.resume.call(this) && (!this._tickScheduled && this.dataIsReady && (this._tickScheduled = !0, s.delay(this._tickAndRepeat, [], this)), !0); }, a.prototype._tickAndRepeat = function () { this._tickScheduled = !1, this.isPaused || this.isFinished || (this._tick(), this.isFinished || (s.delay(this._tickAndRepeat, [], this), this._tickScheduled = !0)); }, a.prototype._tick = function () { if (this.isPaused || this.isFinished)
                        return !1; var c = null, d = Math.min(this.max, this.index + 16384); if (this.index >= this.max)
                        return this.end(); switch (this.type) {
                        case "string":
                            c = this.data.substring(this.index, d);
                            break;
                        case "uint8array":
                            c = this.data.subarray(this.index, d);
                            break;
                        case "array":
                        case "nodebuffer": c = this.data.slice(this.index, d);
                    } return this.index = d, this.push({ data: c, meta: { percent: this.max ? this.index / this.max * 100 : 0 } }); }, r.exports = a; }, { "../utils": 32, "./GenericWorker": 28 }], 28: [function (n, r, i) { function s(o) { this.name = o || "default", this.streamInfo = {}, this.generatedError = null, this.extraStreamInfo = {}, this.isPaused = !0, this.isFinished = !1, this.isLocked = !1, this._listeners = { data: [], end: [], error: [] }, this.previous = null; } s.prototype = { push: function (o) { this.emit("data", o); }, end: function () { if (this.isFinished)
                            return !1; this.flush(); try {
                            this.emit("end"), this.cleanUp(), this.isFinished = !0;
                        }
                        catch (o) {
                            this.emit("error", o);
                        } return !0; }, error: function (o) { return !this.isFinished && (this.isPaused ? this.generatedError = o : (this.isFinished = !0, this.emit("error", o), this.previous && this.previous.error(o), this.cleanUp()), !0); }, on: function (o, a) { return this._listeners[o].push(a), this; }, cleanUp: function () { this.streamInfo = this.generatedError = this.extraStreamInfo = null, this._listeners = []; }, emit: function (o, a) { if (this._listeners[o])
                            for (var c = 0; c < this._listeners[o].length; c++)
                                this._listeners[o][c].call(this, a); }, pipe: function (o) { return o.registerPrevious(this); }, registerPrevious: function (o) { if (this.isLocked)
                            throw new Error("The stream '" + this + "' has already been used."); this.streamInfo = o.streamInfo, this.mergeStreamInfo(), this.previous = o; var a = this; return o.on("data", function (c) { a.processChunk(c); }), o.on("end", function () { a.end(); }), o.on("error", function (c) { a.error(c); }), this; }, pause: function () { return !this.isPaused && !this.isFinished && (this.isPaused = !0, this.previous && this.previous.pause(), !0); }, resume: function () { if (!this.isPaused || this.isFinished)
                            return !1; var o = this.isPaused = !1; return this.generatedError && (this.error(this.generatedError), o = !0), this.previous && this.previous.resume(), !o; }, flush: function () { }, processChunk: function (o) { this.push(o); }, withStreamInfo: function (o, a) { return this.extraStreamInfo[o] = a, this.mergeStreamInfo(), this; }, mergeStreamInfo: function () { for (var o in this.extraStreamInfo)
                            Object.prototype.hasOwnProperty.call(this.extraStreamInfo, o) && (this.streamInfo[o] = this.extraStreamInfo[o]); }, lock: function () { if (this.isLocked)
                            throw new Error("The stream '" + this + "' has already been used."); this.isLocked = !0, this.previous && this.previous.lock(); }, toString: function () { var o = "Worker " + this.name; return this.previous ? this.previous + " -> " + o : o; } }, r.exports = s; }, {}], 29: [function (n, r, i) { var s = n("../utils"), o = n("./ConvertWorker"), a = n("./GenericWorker"), c = n("../base64"), d = n("../support"), f = n("../external"), p = null; if (d.nodestream)
                        try {
                            p = n("../nodejs/NodejsStreamOutputAdapter");
                        }
                        catch { } function g(b, y) { return new f.Promise(function (w, _) { var k = [], S = b._internalType, C = b._outputType, T = b._mimeType; b.on("data", function (D, L) { k.push(D), y && y(L); }).on("error", function (D) { k = [], _(D); }).on("end", function () { try {
                        var D = (function (L, W, j) { switch (L) {
                            case "blob": return s.newBlob(s.transformTo("arraybuffer", W), j);
                            case "base64": return c.encode(W);
                            default: return s.transformTo(L, W);
                        } })(C, (function (L, W) { var j, M = 0, Y = null, N = 0; for (j = 0; j < W.length; j++)
                            N += W[j].length; switch (L) {
                            case "string": return W.join("");
                            case "array": return Array.prototype.concat.apply([], W);
                            case "uint8array":
                                for (Y = new Uint8Array(N), j = 0; j < W.length; j++)
                                    Y.set(W[j], M), M += W[j].length;
                                return Y;
                            case "nodebuffer": return Buffer.concat(W);
                            default: throw new Error("concat : unsupported type '" + L + "'");
                        } })(S, k), T);
                        w(D);
                    }
                    catch (L) {
                        _(L);
                    } k = []; }).resume(); }); } function m(b, y, w) { var _ = y; switch (y) {
                        case "blob":
                        case "arraybuffer":
                            _ = "uint8array";
                            break;
                        case "base64": _ = "string";
                    } try {
                        this._internalType = _, this._outputType = y, this._mimeType = w, s.checkSupport(_), this._worker = b.pipe(new o(_)), b.lock();
                    }
                    catch (k) {
                        this._worker = new a("error"), this._worker.error(k);
                    } } m.prototype = { accumulate: function (b) { return g(this, b); }, on: function (b, y) { var w = this; return b === "data" ? this._worker.on(b, function (_) { y.call(w, _.data, _.meta); }) : this._worker.on(b, function () { s.delay(y, arguments, w); }), this; }, resume: function () { return s.delay(this._worker.resume, [], this._worker), this; }, pause: function () { return this._worker.pause(), this; }, toNodejsStream: function (b) { if (s.checkSupport("nodestream"), this._outputType !== "nodebuffer")
                            throw new Error(this._outputType + " is not supported by this method"); return new p(this, { objectMode: this._outputType !== "nodebuffer" }, b); } }, r.exports = m; }, { "../base64": 1, "../external": 6, "../nodejs/NodejsStreamOutputAdapter": 13, "../support": 30, "../utils": 32, "./ConvertWorker": 24, "./GenericWorker": 28 }], 30: [function (n, r, i) { if (i.base64 = !0, i.array = !0, i.string = !0, i.arraybuffer = typeof ArrayBuffer < "u" && typeof Uint8Array < "u", i.nodebuffer = typeof Buffer < "u", i.uint8array = typeof Uint8Array < "u", typeof ArrayBuffer > "u")
                        i.blob = !1;
                    else {
                        var s = new ArrayBuffer(0);
                        try {
                            i.blob = new Blob([s], { type: "application/zip" }).size === 0;
                        }
                        catch {
                            try {
                                var o = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder);
                                o.append(s), i.blob = o.getBlob("application/zip").size === 0;
                            }
                            catch {
                                i.blob = !1;
                            }
                        }
                    } try {
                        i.nodestream = !!n("readable-stream").Readable;
                    }
                    catch {
                        i.nodestream = !1;
                    } }, { "readable-stream": 16 }], 31: [function (n, r, i) { for (var s = n("./utils"), o = n("./support"), a = n("./nodejsUtils"), c = n("./stream/GenericWorker"), d = new Array(256), f = 0; f < 256; f++)
                        d[f] = 252 <= f ? 6 : 248 <= f ? 5 : 240 <= f ? 4 : 224 <= f ? 3 : 192 <= f ? 2 : 1; d[254] = d[254] = 1; function p() { c.call(this, "utf-8 decode"), this.leftOver = null; } function g() { c.call(this, "utf-8 encode"); } i.utf8encode = function (m) { return o.nodebuffer ? a.newBufferFrom(m, "utf-8") : (function (b) { var y, w, _, k, S, C = b.length, T = 0; for (k = 0; k < C; k++)
                        (64512 & (w = b.charCodeAt(k))) == 55296 && k + 1 < C && (64512 & (_ = b.charCodeAt(k + 1))) == 56320 && (w = 65536 + (w - 55296 << 10) + (_ - 56320), k++), T += w < 128 ? 1 : w < 2048 ? 2 : w < 65536 ? 3 : 4; for (y = o.uint8array ? new Uint8Array(T) : new Array(T), k = S = 0; S < T; k++)
                        (64512 & (w = b.charCodeAt(k))) == 55296 && k + 1 < C && (64512 & (_ = b.charCodeAt(k + 1))) == 56320 && (w = 65536 + (w - 55296 << 10) + (_ - 56320), k++), w < 128 ? y[S++] = w : (w < 2048 ? y[S++] = 192 | w >>> 6 : (w < 65536 ? y[S++] = 224 | w >>> 12 : (y[S++] = 240 | w >>> 18, y[S++] = 128 | w >>> 12 & 63), y[S++] = 128 | w >>> 6 & 63), y[S++] = 128 | 63 & w); return y; })(m); }, i.utf8decode = function (m) { return o.nodebuffer ? s.transformTo("nodebuffer", m).toString("utf-8") : (function (b) { var y, w, _, k, S = b.length, C = new Array(2 * S); for (y = w = 0; y < S;)
                        if ((_ = b[y++]) < 128)
                            C[w++] = _;
                        else if (4 < (k = d[_]))
                            C[w++] = 65533, y += k - 1;
                        else {
                            for (_ &= k === 2 ? 31 : k === 3 ? 15 : 7; 1 < k && y < S;)
                                _ = _ << 6 | 63 & b[y++], k--;
                            1 < k ? C[w++] = 65533 : _ < 65536 ? C[w++] = _ : (_ -= 65536, C[w++] = 55296 | _ >> 10 & 1023, C[w++] = 56320 | 1023 & _);
                        } return C.length !== w && (C.subarray ? C = C.subarray(0, w) : C.length = w), s.applyFromCharCode(C); })(m = s.transformTo(o.uint8array ? "uint8array" : "array", m)); }, s.inherits(p, c), p.prototype.processChunk = function (m) { var b = s.transformTo(o.uint8array ? "uint8array" : "array", m.data); if (this.leftOver && this.leftOver.length) {
                        if (o.uint8array) {
                            var y = b;
                            (b = new Uint8Array(y.length + this.leftOver.length)).set(this.leftOver, 0), b.set(y, this.leftOver.length);
                        }
                        else
                            b = this.leftOver.concat(b);
                        this.leftOver = null;
                    } var w = (function (k, S) { var C; for ((S = S || k.length) > k.length && (S = k.length), C = S - 1; 0 <= C && (192 & k[C]) == 128;)
                        C--; return C < 0 || C === 0 ? S : C + d[k[C]] > S ? C : S; })(b), _ = b; w !== b.length && (o.uint8array ? (_ = b.subarray(0, w), this.leftOver = b.subarray(w, b.length)) : (_ = b.slice(0, w), this.leftOver = b.slice(w, b.length))), this.push({ data: i.utf8decode(_), meta: m.meta }); }, p.prototype.flush = function () { this.leftOver && this.leftOver.length && (this.push({ data: i.utf8decode(this.leftOver), meta: {} }), this.leftOver = null); }, i.Utf8DecodeWorker = p, s.inherits(g, c), g.prototype.processChunk = function (m) { this.push({ data: i.utf8encode(m.data), meta: m.meta }); }, i.Utf8EncodeWorker = g; }, { "./nodejsUtils": 14, "./stream/GenericWorker": 28, "./support": 30, "./utils": 32 }], 32: [function (n, r, i) { var s = n("./support"), o = n("./base64"), a = n("./nodejsUtils"), c = n("./external"); function d(y) { return y; } function f(y, w) { for (var _ = 0; _ < y.length; ++_)
                        w[_] = 255 & y.charCodeAt(_); return w; } n("setimmediate"), i.newBlob = function (y, w) { i.checkSupport("blob"); try {
                        return new Blob([y], { type: w });
                    }
                    catch {
                        try {
                            var _ = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder);
                            return _.append(y), _.getBlob(w);
                        }
                        catch {
                            throw new Error("Bug : can't construct the Blob.");
                        }
                    } }; var p = { stringifyByChunk: function (y, w, _) { var k = [], S = 0, C = y.length; if (C <= _)
                            return String.fromCharCode.apply(null, y); for (; S < C;)
                            w === "array" || w === "nodebuffer" ? k.push(String.fromCharCode.apply(null, y.slice(S, Math.min(S + _, C)))) : k.push(String.fromCharCode.apply(null, y.subarray(S, Math.min(S + _, C)))), S += _; return k.join(""); }, stringifyByChar: function (y) { for (var w = "", _ = 0; _ < y.length; _++)
                            w += String.fromCharCode(y[_]); return w; }, applyCanBeUsed: { uint8array: (function () { try {
                                return s.uint8array && String.fromCharCode.apply(null, new Uint8Array(1)).length === 1;
                            }
                            catch {
                                return !1;
                            } })(), nodebuffer: (function () { try {
                                return s.nodebuffer && String.fromCharCode.apply(null, a.allocBuffer(1)).length === 1;
                            }
                            catch {
                                return !1;
                            } })() } }; function g(y) { var w = 65536, _ = i.getTypeOf(y), k = !0; if (_ === "uint8array" ? k = p.applyCanBeUsed.uint8array : _ === "nodebuffer" && (k = p.applyCanBeUsed.nodebuffer), k)
                        for (; 1 < w;)
                            try {
                                return p.stringifyByChunk(y, _, w);
                            }
                            catch {
                                w = Math.floor(w / 2);
                            } return p.stringifyByChar(y); } function m(y, w) { for (var _ = 0; _ < y.length; _++)
                        w[_] = y[_]; return w; } i.applyFromCharCode = g; var b = {}; b.string = { string: d, array: function (y) { return f(y, new Array(y.length)); }, arraybuffer: function (y) { return b.string.uint8array(y).buffer; }, uint8array: function (y) { return f(y, new Uint8Array(y.length)); }, nodebuffer: function (y) { return f(y, a.allocBuffer(y.length)); } }, b.array = { string: g, array: d, arraybuffer: function (y) { return new Uint8Array(y).buffer; }, uint8array: function (y) { return new Uint8Array(y); }, nodebuffer: function (y) { return a.newBufferFrom(y); } }, b.arraybuffer = { string: function (y) { return g(new Uint8Array(y)); }, array: function (y) { return m(new Uint8Array(y), new Array(y.byteLength)); }, arraybuffer: d, uint8array: function (y) { return new Uint8Array(y); }, nodebuffer: function (y) { return a.newBufferFrom(new Uint8Array(y)); } }, b.uint8array = { string: g, array: function (y) { return m(y, new Array(y.length)); }, arraybuffer: function (y) { return y.buffer; }, uint8array: d, nodebuffer: function (y) { return a.newBufferFrom(y); } }, b.nodebuffer = { string: g, array: function (y) { return m(y, new Array(y.length)); }, arraybuffer: function (y) { return b.nodebuffer.uint8array(y).buffer; }, uint8array: function (y) { return m(y, new Uint8Array(y.length)); }, nodebuffer: d }, i.transformTo = function (y, w) { if (w = w || "", !y)
                        return w; i.checkSupport(y); var _ = i.getTypeOf(w); return b[_][y](w); }, i.resolve = function (y) { for (var w = y.split("/"), _ = [], k = 0; k < w.length; k++) {
                        var S = w[k];
                        S === "." || S === "" && k !== 0 && k !== w.length - 1 || (S === ".." ? _.pop() : _.push(S));
                    } return _.join("/"); }, i.getTypeOf = function (y) { return typeof y == "string" ? "string" : Object.prototype.toString.call(y) === "[object Array]" ? "array" : s.nodebuffer && a.isBuffer(y) ? "nodebuffer" : s.uint8array && y instanceof Uint8Array ? "uint8array" : s.arraybuffer && y instanceof ArrayBuffer ? "arraybuffer" : void 0; }, i.checkSupport = function (y) { if (!s[y.toLowerCase()])
                        throw new Error(y + " is not supported by this platform"); }, i.MAX_VALUE_16BITS = 65535, i.MAX_VALUE_32BITS = -1, i.pretty = function (y) { var w, _, k = ""; for (_ = 0; _ < (y || "").length; _++)
                        k += "\\x" + ((w = y.charCodeAt(_)) < 16 ? "0" : "") + w.toString(16).toUpperCase(); return k; }, i.delay = function (y, w, _) { setImmediate(function () { y.apply(_ || null, w || []); }); }, i.inherits = function (y, w) { function _() { } _.prototype = w.prototype, y.prototype = new _; }, i.extend = function () { var y, w, _ = {}; for (y = 0; y < arguments.length; y++)
                        for (w in arguments[y])
                            Object.prototype.hasOwnProperty.call(arguments[y], w) && _[w] === void 0 && (_[w] = arguments[y][w]); return _; }, i.prepareContent = function (y, w, _, k, S) { return c.Promise.resolve(w).then(function (C) { return s.blob && (C instanceof Blob || ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(C)) !== -1) && typeof FileReader < "u" ? new c.Promise(function (T, D) { var L = new FileReader; L.onload = function (W) { T(W.target.result); }, L.onerror = function (W) { D(W.target.error); }, L.readAsArrayBuffer(C); }) : C; }).then(function (C) { var T = i.getTypeOf(C); return T ? (T === "arraybuffer" ? C = i.transformTo("uint8array", C) : T === "string" && (S ? C = o.decode(C) : _ && k !== !0 && (C = (function (D) { return f(D, s.uint8array ? new Uint8Array(D.length) : new Array(D.length)); })(C))), C) : c.Promise.reject(new Error("Can't read the data of '" + y + "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?")); }); }; }, { "./base64": 1, "./external": 6, "./nodejsUtils": 14, "./support": 30, setimmediate: 54 }], 33: [function (n, r, i) { var s = n("./reader/readerFor"), o = n("./utils"), a = n("./signature"), c = n("./zipEntry"), d = n("./support"); function f(p) { this.files = [], this.loadOptions = p; } f.prototype = { checkSignature: function (p) { if (!this.reader.readAndCheckSignature(p)) {
                            this.reader.index -= 4;
                            var g = this.reader.readString(4);
                            throw new Error("Corrupted zip or bug: unexpected signature (" + o.pretty(g) + ", expected " + o.pretty(p) + ")");
                        } }, isSignature: function (p, g) { var m = this.reader.index; this.reader.setIndex(p); var b = this.reader.readString(4) === g; return this.reader.setIndex(m), b; }, readBlockEndOfCentral: function () { this.diskNumber = this.reader.readInt(2), this.diskWithCentralDirStart = this.reader.readInt(2), this.centralDirRecordsOnThisDisk = this.reader.readInt(2), this.centralDirRecords = this.reader.readInt(2), this.centralDirSize = this.reader.readInt(4), this.centralDirOffset = this.reader.readInt(4), this.zipCommentLength = this.reader.readInt(2); var p = this.reader.readData(this.zipCommentLength), g = d.uint8array ? "uint8array" : "array", m = o.transformTo(g, p); this.zipComment = this.loadOptions.decodeFileName(m); }, readBlockZip64EndOfCentral: function () { this.zip64EndOfCentralSize = this.reader.readInt(8), this.reader.skip(4), this.diskNumber = this.reader.readInt(4), this.diskWithCentralDirStart = this.reader.readInt(4), this.centralDirRecordsOnThisDisk = this.reader.readInt(8), this.centralDirRecords = this.reader.readInt(8), this.centralDirSize = this.reader.readInt(8), this.centralDirOffset = this.reader.readInt(8), this.zip64ExtensibleData = {}; for (var p, g, m, b = this.zip64EndOfCentralSize - 44; 0 < b;)
                            p = this.reader.readInt(2), g = this.reader.readInt(4), m = this.reader.readData(g), this.zip64ExtensibleData[p] = { id: p, length: g, value: m }; }, readBlockZip64EndOfCentralLocator: function () { if (this.diskWithZip64CentralDirStart = this.reader.readInt(4), this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8), this.disksCount = this.reader.readInt(4), 1 < this.disksCount)
                            throw new Error("Multi-volumes zip are not supported"); }, readLocalFiles: function () { var p, g; for (p = 0; p < this.files.length; p++)
                            g = this.files[p], this.reader.setIndex(g.localHeaderOffset), this.checkSignature(a.LOCAL_FILE_HEADER), g.readLocalPart(this.reader), g.handleUTF8(), g.processAttributes(); }, readCentralDir: function () { var p; for (this.reader.setIndex(this.centralDirOffset); this.reader.readAndCheckSignature(a.CENTRAL_FILE_HEADER);)
                            (p = new c({ zip64: this.zip64 }, this.loadOptions)).readCentralPart(this.reader), this.files.push(p); if (this.centralDirRecords !== this.files.length && this.centralDirRecords !== 0 && this.files.length === 0)
                            throw new Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length); }, readEndOfCentral: function () { var p = this.reader.lastIndexOfSignature(a.CENTRAL_DIRECTORY_END); if (p < 0)
                            throw this.isSignature(0, a.LOCAL_FILE_HEADER) ? new Error("Corrupted zip: can't find end of central directory") : new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html"); this.reader.setIndex(p); var g = p; if (this.checkSignature(a.CENTRAL_DIRECTORY_END), this.readBlockEndOfCentral(), this.diskNumber === o.MAX_VALUE_16BITS || this.diskWithCentralDirStart === o.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === o.MAX_VALUE_16BITS || this.centralDirRecords === o.MAX_VALUE_16BITS || this.centralDirSize === o.MAX_VALUE_32BITS || this.centralDirOffset === o.MAX_VALUE_32BITS) {
                            if (this.zip64 = !0, (p = this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0)
                                throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
                            if (this.reader.setIndex(p), this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR), this.readBlockZip64EndOfCentralLocator(), !this.isSignature(this.relativeOffsetEndOfZip64CentralDir, a.ZIP64_CENTRAL_DIRECTORY_END) && (this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_END), this.relativeOffsetEndOfZip64CentralDir < 0))
                                throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");
                            this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir), this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_END), this.readBlockZip64EndOfCentral();
                        } var m = this.centralDirOffset + this.centralDirSize; this.zip64 && (m += 20, m += 12 + this.zip64EndOfCentralSize); var b = g - m; if (0 < b)
                            this.isSignature(g, a.CENTRAL_FILE_HEADER) || (this.reader.zero = b);
                        else if (b < 0)
                            throw new Error("Corrupted zip: missing " + Math.abs(b) + " bytes."); }, prepareReader: function (p) { this.reader = s(p); }, load: function (p) { this.prepareReader(p), this.readEndOfCentral(), this.readCentralDir(), this.readLocalFiles(); } }, r.exports = f; }, { "./reader/readerFor": 22, "./signature": 23, "./support": 30, "./utils": 32, "./zipEntry": 34 }], 34: [function (n, r, i) { var s = n("./reader/readerFor"), o = n("./utils"), a = n("./compressedObject"), c = n("./crc32"), d = n("./utf8"), f = n("./compressions"), p = n("./support"); function g(m, b) { this.options = m, this.loadOptions = b; } g.prototype = { isEncrypted: function () { return (1 & this.bitFlag) == 1; }, useUTF8: function () { return (2048 & this.bitFlag) == 2048; }, readLocalPart: function (m) { var b, y; if (m.skip(22), this.fileNameLength = m.readInt(2), y = m.readInt(2), this.fileName = m.readData(this.fileNameLength), m.skip(y), this.compressedSize === -1 || this.uncompressedSize === -1)
                            throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)"); if ((b = (function (w) { for (var _ in f)
                            if (Object.prototype.hasOwnProperty.call(f, _) && f[_].magic === w)
                                return f[_]; return null; })(this.compressionMethod)) === null)
                            throw new Error("Corrupted zip : compression " + o.pretty(this.compressionMethod) + " unknown (inner file : " + o.transformTo("string", this.fileName) + ")"); this.decompressed = new a(this.compressedSize, this.uncompressedSize, this.crc32, b, m.readData(this.compressedSize)); }, readCentralPart: function (m) { this.versionMadeBy = m.readInt(2), m.skip(2), this.bitFlag = m.readInt(2), this.compressionMethod = m.readString(2), this.date = m.readDate(), this.crc32 = m.readInt(4), this.compressedSize = m.readInt(4), this.uncompressedSize = m.readInt(4); var b = m.readInt(2); if (this.extraFieldsLength = m.readInt(2), this.fileCommentLength = m.readInt(2), this.diskNumberStart = m.readInt(2), this.internalFileAttributes = m.readInt(2), this.externalFileAttributes = m.readInt(4), this.localHeaderOffset = m.readInt(4), this.isEncrypted())
                            throw new Error("Encrypted zip are not supported"); m.skip(b), this.readExtraFields(m), this.parseZIP64ExtraField(m), this.fileComment = m.readData(this.fileCommentLength); }, processAttributes: function () { this.unixPermissions = null, this.dosPermissions = null; var m = this.versionMadeBy >> 8; this.dir = !!(16 & this.externalFileAttributes), m == 0 && (this.dosPermissions = 63 & this.externalFileAttributes), m == 3 && (this.unixPermissions = this.externalFileAttributes >> 16 & 65535), this.dir || this.fileNameStr.slice(-1) !== "/" || (this.dir = !0); }, parseZIP64ExtraField: function () { if (this.extraFields[1]) {
                            var m = s(this.extraFields[1].value);
                            this.uncompressedSize === o.MAX_VALUE_32BITS && (this.uncompressedSize = m.readInt(8)), this.compressedSize === o.MAX_VALUE_32BITS && (this.compressedSize = m.readInt(8)), this.localHeaderOffset === o.MAX_VALUE_32BITS && (this.localHeaderOffset = m.readInt(8)), this.diskNumberStart === o.MAX_VALUE_32BITS && (this.diskNumberStart = m.readInt(4));
                        } }, readExtraFields: function (m) { var b, y, w, _ = m.index + this.extraFieldsLength; for (this.extraFields || (this.extraFields = {}); m.index + 4 < _;)
                            b = m.readInt(2), y = m.readInt(2), w = m.readData(y), this.extraFields[b] = { id: b, length: y, value: w }; m.setIndex(_); }, handleUTF8: function () { var m = p.uint8array ? "uint8array" : "array"; if (this.useUTF8())
                            this.fileNameStr = d.utf8decode(this.fileName), this.fileCommentStr = d.utf8decode(this.fileComment);
                        else {
                            var b = this.findExtraFieldUnicodePath();
                            if (b !== null)
                                this.fileNameStr = b;
                            else {
                                var y = o.transformTo(m, this.fileName);
                                this.fileNameStr = this.loadOptions.decodeFileName(y);
                            }
                            var w = this.findExtraFieldUnicodeComment();
                            if (w !== null)
                                this.fileCommentStr = w;
                            else {
                                var _ = o.transformTo(m, this.fileComment);
                                this.fileCommentStr = this.loadOptions.decodeFileName(_);
                            }
                        } }, findExtraFieldUnicodePath: function () { var m = this.extraFields[28789]; if (m) {
                            var b = s(m.value);
                            return b.readInt(1) !== 1 || c(this.fileName) !== b.readInt(4) ? null : d.utf8decode(b.readData(m.length - 5));
                        } return null; }, findExtraFieldUnicodeComment: function () { var m = this.extraFields[25461]; if (m) {
                            var b = s(m.value);
                            return b.readInt(1) !== 1 || c(this.fileComment) !== b.readInt(4) ? null : d.utf8decode(b.readData(m.length - 5));
                        } return null; } }, r.exports = g; }, { "./compressedObject": 2, "./compressions": 3, "./crc32": 4, "./reader/readerFor": 22, "./support": 30, "./utf8": 31, "./utils": 32 }], 35: [function (n, r, i) { function s(b, y, w) { this.name = b, this.dir = w.dir, this.date = w.date, this.comment = w.comment, this.unixPermissions = w.unixPermissions, this.dosPermissions = w.dosPermissions, this._data = y, this._dataBinary = w.binary, this.options = { compression: w.compression, compressionOptions: w.compressionOptions }; } var o = n("./stream/StreamHelper"), a = n("./stream/DataWorker"), c = n("./utf8"), d = n("./compressedObject"), f = n("./stream/GenericWorker"); s.prototype = { internalStream: function (b) { var y = null, w = "string"; try {
                            if (!b)
                                throw new Error("No output type specified.");
                            var _ = (w = b.toLowerCase()) === "string" || w === "text";
                            w !== "binarystring" && w !== "text" || (w = "string"), y = this._decompressWorker();
                            var k = !this._dataBinary;
                            k && !_ && (y = y.pipe(new c.Utf8EncodeWorker)), !k && _ && (y = y.pipe(new c.Utf8DecodeWorker));
                        }
                        catch (S) {
                            (y = new f("error")).error(S);
                        } return new o(y, w, ""); }, async: function (b, y) { return this.internalStream(b).accumulate(y); }, nodeStream: function (b, y) { return this.internalStream(b || "nodebuffer").toNodejsStream(y); }, _compressWorker: function (b, y) { if (this._data instanceof d && this._data.compression.magic === b.magic)
                            return this._data.getCompressedWorker(); var w = this._decompressWorker(); return this._dataBinary || (w = w.pipe(new c.Utf8EncodeWorker)), d.createWorkerFrom(w, b, y); }, _decompressWorker: function () { return this._data instanceof d ? this._data.getContentWorker() : this._data instanceof f ? this._data : new a(this._data); } }; for (var p = ["asText", "asBinary", "asNodeBuffer", "asUint8Array", "asArrayBuffer"], g = function () { throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide."); }, m = 0; m < p.length; m++)
                        s.prototype[p[m]] = g; r.exports = s; }, { "./compressedObject": 2, "./stream/DataWorker": 27, "./stream/GenericWorker": 28, "./stream/StreamHelper": 29, "./utf8": 31 }], 36: [function (n, r, i) { (function (s) { var o, a, c = s.MutationObserver || s.WebKitMutationObserver; if (c) {
                        var d = 0, f = new c(b), p = s.document.createTextNode("");
                        f.observe(p, { characterData: !0 }), o = function () { p.data = d = ++d % 2; };
                    }
                    else if (s.setImmediate || s.MessageChannel === void 0)
                        o = "document" in s && "onreadystatechange" in s.document.createElement("script") ? function () { var y = s.document.createElement("script"); y.onreadystatechange = function () { b(), y.onreadystatechange = null, y.parentNode.removeChild(y), y = null; }, s.document.documentElement.appendChild(y); } : function () { setTimeout(b, 0); };
                    else {
                        var g = new s.MessageChannel;
                        g.port1.onmessage = b, o = function () { g.port2.postMessage(0); };
                    } var m = []; function b() { var y, w; a = !0; for (var _ = m.length; _;) {
                        for (w = m, m = [], y = -1; ++y < _;)
                            w[y]();
                        _ = m.length;
                    } a = !1; } r.exports = function (y) { m.push(y) !== 1 || a || o(); }; }).call(this, typeof Zr < "u" ? Zr : typeof self < "u" ? self : typeof window < "u" ? window : {}); }, {}], 37: [function (n, r, i) { var s = n("immediate"); function o() { } var a = {}, c = ["REJECTED"], d = ["FULFILLED"], f = ["PENDING"]; function p(_) { if (typeof _ != "function")
                        throw new TypeError("resolver must be a function"); this.state = f, this.queue = [], this.outcome = void 0, _ !== o && y(this, _); } function g(_, k, S) { this.promise = _, typeof k == "function" && (this.onFulfilled = k, this.callFulfilled = this.otherCallFulfilled), typeof S == "function" && (this.onRejected = S, this.callRejected = this.otherCallRejected); } function m(_, k, S) { s(function () { var C; try {
                        C = k(S);
                    }
                    catch (T) {
                        return a.reject(_, T);
                    } C === _ ? a.reject(_, new TypeError("Cannot resolve promise with itself")) : a.resolve(_, C); }); } function b(_) { var k = _ && _.then; if (_ && (typeof _ == "object" || typeof _ == "function") && typeof k == "function")
                        return function () { k.apply(_, arguments); }; } function y(_, k) { var S = !1; function C(L) { S || (S = !0, a.reject(_, L)); } function T(L) { S || (S = !0, a.resolve(_, L)); } var D = w(function () { k(T, C); }); D.status === "error" && C(D.value); } function w(_, k) { var S = {}; try {
                        S.value = _(k), S.status = "success";
                    }
                    catch (C) {
                        S.status = "error", S.value = C;
                    } return S; } (r.exports = p).prototype.finally = function (_) { if (typeof _ != "function")
                        return this; var k = this.constructor; return this.then(function (S) { return k.resolve(_()).then(function () { return S; }); }, function (S) { return k.resolve(_()).then(function () { throw S; }); }); }, p.prototype.catch = function (_) { return this.then(null, _); }, p.prototype.then = function (_, k) { if (typeof _ != "function" && this.state === d || typeof k != "function" && this.state === c)
                        return this; var S = new this.constructor(o); return this.state !== f ? m(S, this.state === d ? _ : k, this.outcome) : this.queue.push(new g(S, _, k)), S; }, g.prototype.callFulfilled = function (_) { a.resolve(this.promise, _); }, g.prototype.otherCallFulfilled = function (_) { m(this.promise, this.onFulfilled, _); }, g.prototype.callRejected = function (_) { a.reject(this.promise, _); }, g.prototype.otherCallRejected = function (_) { m(this.promise, this.onRejected, _); }, a.resolve = function (_, k) { var S = w(b, k); if (S.status === "error")
                        return a.reject(_, S.value); var C = S.value; if (C)
                        y(_, C);
                    else {
                        _.state = d, _.outcome = k;
                        for (var T = -1, D = _.queue.length; ++T < D;)
                            _.queue[T].callFulfilled(k);
                    } return _; }, a.reject = function (_, k) { _.state = c, _.outcome = k; for (var S = -1, C = _.queue.length; ++S < C;)
                        _.queue[S].callRejected(k); return _; }, p.resolve = function (_) { return _ instanceof this ? _ : a.resolve(new this(o), _); }, p.reject = function (_) { var k = new this(o); return a.reject(k, _); }, p.all = function (_) { var k = this; if (Object.prototype.toString.call(_) !== "[object Array]")
                        return this.reject(new TypeError("must be an array")); var S = _.length, C = !1; if (!S)
                        return this.resolve([]); for (var T = new Array(S), D = 0, L = -1, W = new this(o); ++L < S;)
                        j(_[L], L); return W; function j(M, Y) { k.resolve(M).then(function (N) { T[Y] = N, ++D !== S || C || (C = !0, a.resolve(W, T)); }, function (N) { C || (C = !0, a.reject(W, N)); }); } }, p.race = function (_) { var k = this; if (Object.prototype.toString.call(_) !== "[object Array]")
                        return this.reject(new TypeError("must be an array")); var S = _.length, C = !1; if (!S)
                        return this.resolve([]); for (var T = -1, D = new this(o); ++T < S;)
                        L = _[T], k.resolve(L).then(function (W) { C || (C = !0, a.resolve(D, W)); }, function (W) { C || (C = !0, a.reject(D, W)); }); var L; return D; }; }, { immediate: 36 }], 38: [function (n, r, i) { var s = {}; (0, n("./lib/utils/common").assign)(s, n("./lib/deflate"), n("./lib/inflate"), n("./lib/zlib/constants")), r.exports = s; }, { "./lib/deflate": 39, "./lib/inflate": 40, "./lib/utils/common": 41, "./lib/zlib/constants": 44 }], 39: [function (n, r, i) { var s = n("./zlib/deflate"), o = n("./utils/common"), a = n("./utils/strings"), c = n("./zlib/messages"), d = n("./zlib/zstream"), f = Object.prototype.toString, p = 0, g = -1, m = 0, b = 8; function y(_) { if (!(this instanceof y))
                        return new y(_); this.options = o.assign({ level: g, method: b, chunkSize: 16384, windowBits: 15, memLevel: 8, strategy: m, to: "" }, _ || {}); var k = this.options; k.raw && 0 < k.windowBits ? k.windowBits = -k.windowBits : k.gzip && 0 < k.windowBits && k.windowBits < 16 && (k.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new d, this.strm.avail_out = 0; var S = s.deflateInit2(this.strm, k.level, k.method, k.windowBits, k.memLevel, k.strategy); if (S !== p)
                        throw new Error(c[S]); if (k.header && s.deflateSetHeader(this.strm, k.header), k.dictionary) {
                        var C;
                        if (C = typeof k.dictionary == "string" ? a.string2buf(k.dictionary) : f.call(k.dictionary) === "[object ArrayBuffer]" ? new Uint8Array(k.dictionary) : k.dictionary, (S = s.deflateSetDictionary(this.strm, C)) !== p)
                            throw new Error(c[S]);
                        this._dict_set = !0;
                    } } function w(_, k) { var S = new y(k); if (S.push(_, !0), S.err)
                        throw S.msg || c[S.err]; return S.result; } y.prototype.push = function (_, k) { var S, C, T = this.strm, D = this.options.chunkSize; if (this.ended)
                        return !1; C = k === ~~k ? k : k === !0 ? 4 : 0, typeof _ == "string" ? T.input = a.string2buf(_) : f.call(_) === "[object ArrayBuffer]" ? T.input = new Uint8Array(_) : T.input = _, T.next_in = 0, T.avail_in = T.input.length; do {
                        if (T.avail_out === 0 && (T.output = new o.Buf8(D), T.next_out = 0, T.avail_out = D), (S = s.deflate(T, C)) !== 1 && S !== p)
                            return this.onEnd(S), !(this.ended = !0);
                        T.avail_out !== 0 && (T.avail_in !== 0 || C !== 4 && C !== 2) || (this.options.to === "string" ? this.onData(a.buf2binstring(o.shrinkBuf(T.output, T.next_out))) : this.onData(o.shrinkBuf(T.output, T.next_out)));
                    } while ((0 < T.avail_in || T.avail_out === 0) && S !== 1); return C === 4 ? (S = s.deflateEnd(this.strm), this.onEnd(S), this.ended = !0, S === p) : C !== 2 || (this.onEnd(p), !(T.avail_out = 0)); }, y.prototype.onData = function (_) { this.chunks.push(_); }, y.prototype.onEnd = function (_) { _ === p && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = o.flattenChunks(this.chunks)), this.chunks = [], this.err = _, this.msg = this.strm.msg; }, i.Deflate = y, i.deflate = w, i.deflateRaw = function (_, k) { return (k = k || {}).raw = !0, w(_, k); }, i.gzip = function (_, k) { return (k = k || {}).gzip = !0, w(_, k); }; }, { "./utils/common": 41, "./utils/strings": 42, "./zlib/deflate": 46, "./zlib/messages": 51, "./zlib/zstream": 53 }], 40: [function (n, r, i) { var s = n("./zlib/inflate"), o = n("./utils/common"), a = n("./utils/strings"), c = n("./zlib/constants"), d = n("./zlib/messages"), f = n("./zlib/zstream"), p = n("./zlib/gzheader"), g = Object.prototype.toString; function m(y) { if (!(this instanceof m))
                        return new m(y); this.options = o.assign({ chunkSize: 16384, windowBits: 0, to: "" }, y || {}); var w = this.options; w.raw && 0 <= w.windowBits && w.windowBits < 16 && (w.windowBits = -w.windowBits, w.windowBits === 0 && (w.windowBits = -15)), !(0 <= w.windowBits && w.windowBits < 16) || y && y.windowBits || (w.windowBits += 32), 15 < w.windowBits && w.windowBits < 48 && (15 & w.windowBits) == 0 && (w.windowBits |= 15), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new f, this.strm.avail_out = 0; var _ = s.inflateInit2(this.strm, w.windowBits); if (_ !== c.Z_OK)
                        throw new Error(d[_]); this.header = new p, s.inflateGetHeader(this.strm, this.header); } function b(y, w) { var _ = new m(w); if (_.push(y, !0), _.err)
                        throw _.msg || d[_.err]; return _.result; } m.prototype.push = function (y, w) { var _, k, S, C, T, D, L = this.strm, W = this.options.chunkSize, j = this.options.dictionary, M = !1; if (this.ended)
                        return !1; k = w === ~~w ? w : w === !0 ? c.Z_FINISH : c.Z_NO_FLUSH, typeof y == "string" ? L.input = a.binstring2buf(y) : g.call(y) === "[object ArrayBuffer]" ? L.input = new Uint8Array(y) : L.input = y, L.next_in = 0, L.avail_in = L.input.length; do {
                        if (L.avail_out === 0 && (L.output = new o.Buf8(W), L.next_out = 0, L.avail_out = W), (_ = s.inflate(L, c.Z_NO_FLUSH)) === c.Z_NEED_DICT && j && (D = typeof j == "string" ? a.string2buf(j) : g.call(j) === "[object ArrayBuffer]" ? new Uint8Array(j) : j, _ = s.inflateSetDictionary(this.strm, D)), _ === c.Z_BUF_ERROR && M === !0 && (_ = c.Z_OK, M = !1), _ !== c.Z_STREAM_END && _ !== c.Z_OK)
                            return this.onEnd(_), !(this.ended = !0);
                        L.next_out && (L.avail_out !== 0 && _ !== c.Z_STREAM_END && (L.avail_in !== 0 || k !== c.Z_FINISH && k !== c.Z_SYNC_FLUSH) || (this.options.to === "string" ? (S = a.utf8border(L.output, L.next_out), C = L.next_out - S, T = a.buf2string(L.output, S), L.next_out = C, L.avail_out = W - C, C && o.arraySet(L.output, L.output, S, C, 0), this.onData(T)) : this.onData(o.shrinkBuf(L.output, L.next_out)))), L.avail_in === 0 && L.avail_out === 0 && (M = !0);
                    } while ((0 < L.avail_in || L.avail_out === 0) && _ !== c.Z_STREAM_END); return _ === c.Z_STREAM_END && (k = c.Z_FINISH), k === c.Z_FINISH ? (_ = s.inflateEnd(this.strm), this.onEnd(_), this.ended = !0, _ === c.Z_OK) : k !== c.Z_SYNC_FLUSH || (this.onEnd(c.Z_OK), !(L.avail_out = 0)); }, m.prototype.onData = function (y) { this.chunks.push(y); }, m.prototype.onEnd = function (y) { y === c.Z_OK && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = o.flattenChunks(this.chunks)), this.chunks = [], this.err = y, this.msg = this.strm.msg; }, i.Inflate = m, i.inflate = b, i.inflateRaw = function (y, w) { return (w = w || {}).raw = !0, b(y, w); }, i.ungzip = b; }, { "./utils/common": 41, "./utils/strings": 42, "./zlib/constants": 44, "./zlib/gzheader": 47, "./zlib/inflate": 49, "./zlib/messages": 51, "./zlib/zstream": 53 }], 41: [function (n, r, i) { var s = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Int32Array < "u"; i.assign = function (c) { for (var d = Array.prototype.slice.call(arguments, 1); d.length;) {
                        var f = d.shift();
                        if (f) {
                            if (typeof f != "object")
                                throw new TypeError(f + "must be non-object");
                            for (var p in f)
                                f.hasOwnProperty(p) && (c[p] = f[p]);
                        }
                    } return c; }, i.shrinkBuf = function (c, d) { return c.length === d ? c : c.subarray ? c.subarray(0, d) : (c.length = d, c); }; var o = { arraySet: function (c, d, f, p, g) { if (d.subarray && c.subarray)
                            c.set(d.subarray(f, f + p), g);
                        else
                            for (var m = 0; m < p; m++)
                                c[g + m] = d[f + m]; }, flattenChunks: function (c) { var d, f, p, g, m, b; for (d = p = 0, f = c.length; d < f; d++)
                            p += c[d].length; for (b = new Uint8Array(p), d = g = 0, f = c.length; d < f; d++)
                            m = c[d], b.set(m, g), g += m.length; return b; } }, a = { arraySet: function (c, d, f, p, g) { for (var m = 0; m < p; m++)
                            c[g + m] = d[f + m]; }, flattenChunks: function (c) { return [].concat.apply([], c); } }; i.setTyped = function (c) { c ? (i.Buf8 = Uint8Array, i.Buf16 = Uint16Array, i.Buf32 = Int32Array, i.assign(i, o)) : (i.Buf8 = Array, i.Buf16 = Array, i.Buf32 = Array, i.assign(i, a)); }, i.setTyped(s); }, {}], 42: [function (n, r, i) { var s = n("./common"), o = !0, a = !0; try {
                        String.fromCharCode.apply(null, [0]);
                    }
                    catch {
                        o = !1;
                    } try {
                        String.fromCharCode.apply(null, new Uint8Array(1));
                    }
                    catch {
                        a = !1;
                    } for (var c = new s.Buf8(256), d = 0; d < 256; d++)
                        c[d] = 252 <= d ? 6 : 248 <= d ? 5 : 240 <= d ? 4 : 224 <= d ? 3 : 192 <= d ? 2 : 1; function f(p, g) { if (g < 65537 && (p.subarray && a || !p.subarray && o))
                        return String.fromCharCode.apply(null, s.shrinkBuf(p, g)); for (var m = "", b = 0; b < g; b++)
                        m += String.fromCharCode(p[b]); return m; } c[254] = c[254] = 1, i.string2buf = function (p) { var g, m, b, y, w, _ = p.length, k = 0; for (y = 0; y < _; y++)
                        (64512 & (m = p.charCodeAt(y))) == 55296 && y + 1 < _ && (64512 & (b = p.charCodeAt(y + 1))) == 56320 && (m = 65536 + (m - 55296 << 10) + (b - 56320), y++), k += m < 128 ? 1 : m < 2048 ? 2 : m < 65536 ? 3 : 4; for (g = new s.Buf8(k), y = w = 0; w < k; y++)
                        (64512 & (m = p.charCodeAt(y))) == 55296 && y + 1 < _ && (64512 & (b = p.charCodeAt(y + 1))) == 56320 && (m = 65536 + (m - 55296 << 10) + (b - 56320), y++), m < 128 ? g[w++] = m : (m < 2048 ? g[w++] = 192 | m >>> 6 : (m < 65536 ? g[w++] = 224 | m >>> 12 : (g[w++] = 240 | m >>> 18, g[w++] = 128 | m >>> 12 & 63), g[w++] = 128 | m >>> 6 & 63), g[w++] = 128 | 63 & m); return g; }, i.buf2binstring = function (p) { return f(p, p.length); }, i.binstring2buf = function (p) { for (var g = new s.Buf8(p.length), m = 0, b = g.length; m < b; m++)
                        g[m] = p.charCodeAt(m); return g; }, i.buf2string = function (p, g) { var m, b, y, w, _ = g || p.length, k = new Array(2 * _); for (m = b = 0; m < _;)
                        if ((y = p[m++]) < 128)
                            k[b++] = y;
                        else if (4 < (w = c[y]))
                            k[b++] = 65533, m += w - 1;
                        else {
                            for (y &= w === 2 ? 31 : w === 3 ? 15 : 7; 1 < w && m < _;)
                                y = y << 6 | 63 & p[m++], w--;
                            1 < w ? k[b++] = 65533 : y < 65536 ? k[b++] = y : (y -= 65536, k[b++] = 55296 | y >> 10 & 1023, k[b++] = 56320 | 1023 & y);
                        } return f(k, b); }, i.utf8border = function (p, g) { var m; for ((g = g || p.length) > p.length && (g = p.length), m = g - 1; 0 <= m && (192 & p[m]) == 128;)
                        m--; return m < 0 || m === 0 ? g : m + c[p[m]] > g ? m : g; }; }, { "./common": 41 }], 43: [function (n, r, i) { r.exports = function (s, o, a, c) { for (var d = 65535 & s | 0, f = s >>> 16 & 65535 | 0, p = 0; a !== 0;) {
                        for (a -= p = 2e3 < a ? 2e3 : a; f = f + (d = d + o[c++] | 0) | 0, --p;)
                            ;
                        d %= 65521, f %= 65521;
                    } return d | f << 16 | 0; }; }, {}], 44: [function (n, r, i) { r.exports = { Z_NO_FLUSH: 0, Z_PARTIAL_FLUSH: 1, Z_SYNC_FLUSH: 2, Z_FULL_FLUSH: 3, Z_FINISH: 4, Z_BLOCK: 5, Z_TREES: 6, Z_OK: 0, Z_STREAM_END: 1, Z_NEED_DICT: 2, Z_ERRNO: -1, Z_STREAM_ERROR: -2, Z_DATA_ERROR: -3, Z_BUF_ERROR: -5, Z_NO_COMPRESSION: 0, Z_BEST_SPEED: 1, Z_BEST_COMPRESSION: 9, Z_DEFAULT_COMPRESSION: -1, Z_FILTERED: 1, Z_HUFFMAN_ONLY: 2, Z_RLE: 3, Z_FIXED: 4, Z_DEFAULT_STRATEGY: 0, Z_BINARY: 0, Z_TEXT: 1, Z_UNKNOWN: 2, Z_DEFLATED: 8 }; }, {}], 45: [function (n, r, i) { var s = (function () { for (var o, a = [], c = 0; c < 256; c++) {
                        o = c;
                        for (var d = 0; d < 8; d++)
                            o = 1 & o ? 3988292384 ^ o >>> 1 : o >>> 1;
                        a[c] = o;
                    } return a; })(); r.exports = function (o, a, c, d) { var f = s, p = d + c; o ^= -1; for (var g = d; g < p; g++)
                        o = o >>> 8 ^ f[255 & (o ^ a[g])]; return -1 ^ o; }; }, {}], 46: [function (n, r, i) { var s, o = n("../utils/common"), a = n("./trees"), c = n("./adler32"), d = n("./crc32"), f = n("./messages"), p = 0, g = 4, m = 0, b = -2, y = -1, w = 4, _ = 2, k = 8, S = 9, C = 286, T = 30, D = 19, L = 2 * C + 1, W = 15, j = 3, M = 258, Y = M + j + 1, N = 42, H = 113, O = 1, V = 2, me = 3, se = 4; function Ee(A, ae) { return A.msg = f[ae], ae; } function ge(A) { return (A << 1) - (4 < A ? 9 : 0); } function Ae(A) { for (var ae = A.length; 0 <= --ae;)
                        A[ae] = 0; } function X(A) { var ae = A.state, te = ae.pending; te > A.avail_out && (te = A.avail_out), te !== 0 && (o.arraySet(A.output, ae.pending_buf, ae.pending_out, te, A.next_out), A.next_out += te, ae.pending_out += te, A.total_out += te, A.avail_out -= te, ae.pending -= te, ae.pending === 0 && (ae.pending_out = 0)); } function Q(A, ae) { a._tr_flush_block(A, 0 <= A.block_start ? A.block_start : -1, A.strstart - A.block_start, ae), A.block_start = A.strstart, X(A.strm); } function Re(A, ae) { A.pending_buf[A.pending++] = ae; } function xe(A, ae) { A.pending_buf[A.pending++] = ae >>> 8 & 255, A.pending_buf[A.pending++] = 255 & ae; } function ye(A, ae) { var te, B, $ = A.max_chain_length, F = A.strstart, he = A.prev_length, ve = A.nice_match, G = A.strstart > A.w_size - Y ? A.strstart - (A.w_size - Y) : 0, le = A.window, Ie = A.w_mask, _e = A.prev, Ce = A.strstart + M, Je = le[F + he - 1], We = le[F + he]; A.prev_length >= A.good_match && ($ >>= 2), ve > A.lookahead && (ve = A.lookahead); do
                        if (le[(te = ae) + he] === We && le[te + he - 1] === Je && le[te] === le[F] && le[++te] === le[F + 1]) {
                            F += 2, te++;
                            do
                                ;
                            while (le[++F] === le[++te] && le[++F] === le[++te] && le[++F] === le[++te] && le[++F] === le[++te] && le[++F] === le[++te] && le[++F] === le[++te] && le[++F] === le[++te] && le[++F] === le[++te] && F < Ce);
                            if (B = M - (Ce - F), F = Ce - M, he < B) {
                                if (A.match_start = ae, ve <= (he = B))
                                    break;
                                Je = le[F + he - 1], We = le[F + he];
                            }
                        }
                    while ((ae = _e[ae & Ie]) > G && --$ != 0); return he <= A.lookahead ? he : A.lookahead; } function Le(A) { var ae, te, B, $, F, he, ve, G, le, Ie, _e = A.w_size; do {
                        if ($ = A.window_size - A.lookahead - A.strstart, A.strstart >= _e + (_e - Y)) {
                            for (o.arraySet(A.window, A.window, _e, _e, 0), A.match_start -= _e, A.strstart -= _e, A.block_start -= _e, ae = te = A.hash_size; B = A.head[--ae], A.head[ae] = _e <= B ? B - _e : 0, --te;)
                                ;
                            for (ae = te = _e; B = A.prev[--ae], A.prev[ae] = _e <= B ? B - _e : 0, --te;)
                                ;
                            $ += _e;
                        }
                        if (A.strm.avail_in === 0)
                            break;
                        if (he = A.strm, ve = A.window, G = A.strstart + A.lookahead, le = $, Ie = void 0, Ie = he.avail_in, le < Ie && (Ie = le), te = Ie === 0 ? 0 : (he.avail_in -= Ie, o.arraySet(ve, he.input, he.next_in, Ie, G), he.state.wrap === 1 ? he.adler = c(he.adler, ve, Ie, G) : he.state.wrap === 2 && (he.adler = d(he.adler, ve, Ie, G)), he.next_in += Ie, he.total_in += Ie, Ie), A.lookahead += te, A.lookahead + A.insert >= j)
                            for (F = A.strstart - A.insert, A.ins_h = A.window[F], A.ins_h = (A.ins_h << A.hash_shift ^ A.window[F + 1]) & A.hash_mask; A.insert && (A.ins_h = (A.ins_h << A.hash_shift ^ A.window[F + j - 1]) & A.hash_mask, A.prev[F & A.w_mask] = A.head[A.ins_h], A.head[A.ins_h] = F, F++, A.insert--, !(A.lookahead + A.insert < j));)
                                ;
                    } while (A.lookahead < Y && A.strm.avail_in !== 0); } function Ge(A, ae) { for (var te, B;;) {
                        if (A.lookahead < Y) {
                            if (Le(A), A.lookahead < Y && ae === p)
                                return O;
                            if (A.lookahead === 0)
                                break;
                        }
                        if (te = 0, A.lookahead >= j && (A.ins_h = (A.ins_h << A.hash_shift ^ A.window[A.strstart + j - 1]) & A.hash_mask, te = A.prev[A.strstart & A.w_mask] = A.head[A.ins_h], A.head[A.ins_h] = A.strstart), te !== 0 && A.strstart - te <= A.w_size - Y && (A.match_length = ye(A, te)), A.match_length >= j)
                            if (B = a._tr_tally(A, A.strstart - A.match_start, A.match_length - j), A.lookahead -= A.match_length, A.match_length <= A.max_lazy_match && A.lookahead >= j) {
                                for (A.match_length--; A.strstart++, A.ins_h = (A.ins_h << A.hash_shift ^ A.window[A.strstart + j - 1]) & A.hash_mask, te = A.prev[A.strstart & A.w_mask] = A.head[A.ins_h], A.head[A.ins_h] = A.strstart, --A.match_length != 0;)
                                    ;
                                A.strstart++;
                            }
                            else
                                A.strstart += A.match_length, A.match_length = 0, A.ins_h = A.window[A.strstart], A.ins_h = (A.ins_h << A.hash_shift ^ A.window[A.strstart + 1]) & A.hash_mask;
                        else
                            B = a._tr_tally(A, 0, A.window[A.strstart]), A.lookahead--, A.strstart++;
                        if (B && (Q(A, !1), A.strm.avail_out === 0))
                            return O;
                    } return A.insert = A.strstart < j - 1 ? A.strstart : j - 1, ae === g ? (Q(A, !0), A.strm.avail_out === 0 ? me : se) : A.last_lit && (Q(A, !1), A.strm.avail_out === 0) ? O : V; } function Ze(A, ae) { for (var te, B, $;;) {
                        if (A.lookahead < Y) {
                            if (Le(A), A.lookahead < Y && ae === p)
                                return O;
                            if (A.lookahead === 0)
                                break;
                        }
                        if (te = 0, A.lookahead >= j && (A.ins_h = (A.ins_h << A.hash_shift ^ A.window[A.strstart + j - 1]) & A.hash_mask, te = A.prev[A.strstart & A.w_mask] = A.head[A.ins_h], A.head[A.ins_h] = A.strstart), A.prev_length = A.match_length, A.prev_match = A.match_start, A.match_length = j - 1, te !== 0 && A.prev_length < A.max_lazy_match && A.strstart - te <= A.w_size - Y && (A.match_length = ye(A, te), A.match_length <= 5 && (A.strategy === 1 || A.match_length === j && 4096 < A.strstart - A.match_start) && (A.match_length = j - 1)), A.prev_length >= j && A.match_length <= A.prev_length) {
                            for ($ = A.strstart + A.lookahead - j, B = a._tr_tally(A, A.strstart - 1 - A.prev_match, A.prev_length - j), A.lookahead -= A.prev_length - 1, A.prev_length -= 2; ++A.strstart <= $ && (A.ins_h = (A.ins_h << A.hash_shift ^ A.window[A.strstart + j - 1]) & A.hash_mask, te = A.prev[A.strstart & A.w_mask] = A.head[A.ins_h], A.head[A.ins_h] = A.strstart), --A.prev_length != 0;)
                                ;
                            if (A.match_available = 0, A.match_length = j - 1, A.strstart++, B && (Q(A, !1), A.strm.avail_out === 0))
                                return O;
                        }
                        else if (A.match_available) {
                            if ((B = a._tr_tally(A, 0, A.window[A.strstart - 1])) && Q(A, !1), A.strstart++, A.lookahead--, A.strm.avail_out === 0)
                                return O;
                        }
                        else
                            A.match_available = 1, A.strstart++, A.lookahead--;
                    } return A.match_available && (B = a._tr_tally(A, 0, A.window[A.strstart - 1]), A.match_available = 0), A.insert = A.strstart < j - 1 ? A.strstart : j - 1, ae === g ? (Q(A, !0), A.strm.avail_out === 0 ? me : se) : A.last_lit && (Q(A, !1), A.strm.avail_out === 0) ? O : V; } function Ke(A, ae, te, B, $) { this.good_length = A, this.max_lazy = ae, this.nice_length = te, this.max_chain = B, this.func = $; } function dt() { this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = k, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new o.Buf16(2 * L), this.dyn_dtree = new o.Buf16(2 * (2 * T + 1)), this.bl_tree = new o.Buf16(2 * (2 * D + 1)), Ae(this.dyn_ltree), Ae(this.dyn_dtree), Ae(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new o.Buf16(W + 1), this.heap = new o.Buf16(2 * C + 1), Ae(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new o.Buf16(2 * C + 1), Ae(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0; } function tt(A) { var ae; return A && A.state ? (A.total_in = A.total_out = 0, A.data_type = _, (ae = A.state).pending = 0, ae.pending_out = 0, ae.wrap < 0 && (ae.wrap = -ae.wrap), ae.status = ae.wrap ? N : H, A.adler = ae.wrap === 2 ? 0 : 1, ae.last_flush = p, a._tr_init(ae), m) : Ee(A, b); } function Zt(A) { var ae = tt(A); return ae === m && (function (te) { te.window_size = 2 * te.w_size, Ae(te.head), te.max_lazy_match = s[te.level].max_lazy, te.good_match = s[te.level].good_length, te.nice_match = s[te.level].nice_length, te.max_chain_length = s[te.level].max_chain, te.strstart = 0, te.block_start = 0, te.lookahead = 0, te.insert = 0, te.match_length = te.prev_length = j - 1, te.match_available = 0, te.ins_h = 0; })(A.state), ae; } function _t(A, ae, te, B, $, F) { if (!A)
                        return b; var he = 1; if (ae === y && (ae = 6), B < 0 ? (he = 0, B = -B) : 15 < B && (he = 2, B -= 16), $ < 1 || S < $ || te !== k || B < 8 || 15 < B || ae < 0 || 9 < ae || F < 0 || w < F)
                        return Ee(A, b); B === 8 && (B = 9); var ve = new dt; return (A.state = ve).strm = A, ve.wrap = he, ve.gzhead = null, ve.w_bits = B, ve.w_size = 1 << ve.w_bits, ve.w_mask = ve.w_size - 1, ve.hash_bits = $ + 7, ve.hash_size = 1 << ve.hash_bits, ve.hash_mask = ve.hash_size - 1, ve.hash_shift = ~~((ve.hash_bits + j - 1) / j), ve.window = new o.Buf8(2 * ve.w_size), ve.head = new o.Buf16(ve.hash_size), ve.prev = new o.Buf16(ve.w_size), ve.lit_bufsize = 1 << $ + 6, ve.pending_buf_size = 4 * ve.lit_bufsize, ve.pending_buf = new o.Buf8(ve.pending_buf_size), ve.d_buf = 1 * ve.lit_bufsize, ve.l_buf = 3 * ve.lit_bufsize, ve.level = ae, ve.strategy = F, ve.method = te, Zt(A); } s = [new Ke(0, 0, 0, 0, function (A, ae) { var te = 65535; for (te > A.pending_buf_size - 5 && (te = A.pending_buf_size - 5);;) {
                            if (A.lookahead <= 1) {
                                if (Le(A), A.lookahead === 0 && ae === p)
                                    return O;
                                if (A.lookahead === 0)
                                    break;
                            }
                            A.strstart += A.lookahead, A.lookahead = 0;
                            var B = A.block_start + te;
                            if ((A.strstart === 0 || A.strstart >= B) && (A.lookahead = A.strstart - B, A.strstart = B, Q(A, !1), A.strm.avail_out === 0) || A.strstart - A.block_start >= A.w_size - Y && (Q(A, !1), A.strm.avail_out === 0))
                                return O;
                        } return A.insert = 0, ae === g ? (Q(A, !0), A.strm.avail_out === 0 ? me : se) : (A.strstart > A.block_start && (Q(A, !1), A.strm.avail_out), O); }), new Ke(4, 4, 8, 4, Ge), new Ke(4, 5, 16, 8, Ge), new Ke(4, 6, 32, 32, Ge), new Ke(4, 4, 16, 16, Ze), new Ke(8, 16, 32, 32, Ze), new Ke(8, 16, 128, 128, Ze), new Ke(8, 32, 128, 256, Ze), new Ke(32, 128, 258, 1024, Ze), new Ke(32, 258, 258, 4096, Ze)], i.deflateInit = function (A, ae) { return _t(A, ae, k, 15, 8, 0); }, i.deflateInit2 = _t, i.deflateReset = Zt, i.deflateResetKeep = tt, i.deflateSetHeader = function (A, ae) { return A && A.state ? A.state.wrap !== 2 ? b : (A.state.gzhead = ae, m) : b; }, i.deflate = function (A, ae) { var te, B, $, F; if (!A || !A.state || 5 < ae || ae < 0)
                        return A ? Ee(A, b) : b; if (B = A.state, !A.output || !A.input && A.avail_in !== 0 || B.status === 666 && ae !== g)
                        return Ee(A, A.avail_out === 0 ? -5 : b); if (B.strm = A, te = B.last_flush, B.last_flush = ae, B.status === N)
                        if (B.wrap === 2)
                            A.adler = 0, Re(B, 31), Re(B, 139), Re(B, 8), B.gzhead ? (Re(B, (B.gzhead.text ? 1 : 0) + (B.gzhead.hcrc ? 2 : 0) + (B.gzhead.extra ? 4 : 0) + (B.gzhead.name ? 8 : 0) + (B.gzhead.comment ? 16 : 0)), Re(B, 255 & B.gzhead.time), Re(B, B.gzhead.time >> 8 & 255), Re(B, B.gzhead.time >> 16 & 255), Re(B, B.gzhead.time >> 24 & 255), Re(B, B.level === 9 ? 2 : 2 <= B.strategy || B.level < 2 ? 4 : 0), Re(B, 255 & B.gzhead.os), B.gzhead.extra && B.gzhead.extra.length && (Re(B, 255 & B.gzhead.extra.length), Re(B, B.gzhead.extra.length >> 8 & 255)), B.gzhead.hcrc && (A.adler = d(A.adler, B.pending_buf, B.pending, 0)), B.gzindex = 0, B.status = 69) : (Re(B, 0), Re(B, 0), Re(B, 0), Re(B, 0), Re(B, 0), Re(B, B.level === 9 ? 2 : 2 <= B.strategy || B.level < 2 ? 4 : 0), Re(B, 3), B.status = H);
                        else {
                            var he = k + (B.w_bits - 8 << 4) << 8;
                            he |= (2 <= B.strategy || B.level < 2 ? 0 : B.level < 6 ? 1 : B.level === 6 ? 2 : 3) << 6, B.strstart !== 0 && (he |= 32), he += 31 - he % 31, B.status = H, xe(B, he), B.strstart !== 0 && (xe(B, A.adler >>> 16), xe(B, 65535 & A.adler)), A.adler = 1;
                        } if (B.status === 69)
                        if (B.gzhead.extra) {
                            for ($ = B.pending; B.gzindex < (65535 & B.gzhead.extra.length) && (B.pending !== B.pending_buf_size || (B.gzhead.hcrc && B.pending > $ && (A.adler = d(A.adler, B.pending_buf, B.pending - $, $)), X(A), $ = B.pending, B.pending !== B.pending_buf_size));)
                                Re(B, 255 & B.gzhead.extra[B.gzindex]), B.gzindex++;
                            B.gzhead.hcrc && B.pending > $ && (A.adler = d(A.adler, B.pending_buf, B.pending - $, $)), B.gzindex === B.gzhead.extra.length && (B.gzindex = 0, B.status = 73);
                        }
                        else
                            B.status = 73; if (B.status === 73)
                        if (B.gzhead.name) {
                            $ = B.pending;
                            do {
                                if (B.pending === B.pending_buf_size && (B.gzhead.hcrc && B.pending > $ && (A.adler = d(A.adler, B.pending_buf, B.pending - $, $)), X(A), $ = B.pending, B.pending === B.pending_buf_size)) {
                                    F = 1;
                                    break;
                                }
                                F = B.gzindex < B.gzhead.name.length ? 255 & B.gzhead.name.charCodeAt(B.gzindex++) : 0, Re(B, F);
                            } while (F !== 0);
                            B.gzhead.hcrc && B.pending > $ && (A.adler = d(A.adler, B.pending_buf, B.pending - $, $)), F === 0 && (B.gzindex = 0, B.status = 91);
                        }
                        else
                            B.status = 91; if (B.status === 91)
                        if (B.gzhead.comment) {
                            $ = B.pending;
                            do {
                                if (B.pending === B.pending_buf_size && (B.gzhead.hcrc && B.pending > $ && (A.adler = d(A.adler, B.pending_buf, B.pending - $, $)), X(A), $ = B.pending, B.pending === B.pending_buf_size)) {
                                    F = 1;
                                    break;
                                }
                                F = B.gzindex < B.gzhead.comment.length ? 255 & B.gzhead.comment.charCodeAt(B.gzindex++) : 0, Re(B, F);
                            } while (F !== 0);
                            B.gzhead.hcrc && B.pending > $ && (A.adler = d(A.adler, B.pending_buf, B.pending - $, $)), F === 0 && (B.status = 103);
                        }
                        else
                            B.status = 103; if (B.status === 103 && (B.gzhead.hcrc ? (B.pending + 2 > B.pending_buf_size && X(A), B.pending + 2 <= B.pending_buf_size && (Re(B, 255 & A.adler), Re(B, A.adler >> 8 & 255), A.adler = 0, B.status = H)) : B.status = H), B.pending !== 0) {
                        if (X(A), A.avail_out === 0)
                            return B.last_flush = -1, m;
                    }
                    else if (A.avail_in === 0 && ge(ae) <= ge(te) && ae !== g)
                        return Ee(A, -5); if (B.status === 666 && A.avail_in !== 0)
                        return Ee(A, -5); if (A.avail_in !== 0 || B.lookahead !== 0 || ae !== p && B.status !== 666) {
                        var ve = B.strategy === 2 ? (function (G, le) { for (var Ie;;) {
                            if (G.lookahead === 0 && (Le(G), G.lookahead === 0)) {
                                if (le === p)
                                    return O;
                                break;
                            }
                            if (G.match_length = 0, Ie = a._tr_tally(G, 0, G.window[G.strstart]), G.lookahead--, G.strstart++, Ie && (Q(G, !1), G.strm.avail_out === 0))
                                return O;
                        } return G.insert = 0, le === g ? (Q(G, !0), G.strm.avail_out === 0 ? me : se) : G.last_lit && (Q(G, !1), G.strm.avail_out === 0) ? O : V; })(B, ae) : B.strategy === 3 ? (function (G, le) { for (var Ie, _e, Ce, Je, We = G.window;;) {
                            if (G.lookahead <= M) {
                                if (Le(G), G.lookahead <= M && le === p)
                                    return O;
                                if (G.lookahead === 0)
                                    break;
                            }
                            if (G.match_length = 0, G.lookahead >= j && 0 < G.strstart && (_e = We[Ce = G.strstart - 1]) === We[++Ce] && _e === We[++Ce] && _e === We[++Ce]) {
                                Je = G.strstart + M;
                                do
                                    ;
                                while (_e === We[++Ce] && _e === We[++Ce] && _e === We[++Ce] && _e === We[++Ce] && _e === We[++Ce] && _e === We[++Ce] && _e === We[++Ce] && _e === We[++Ce] && Ce < Je);
                                G.match_length = M - (Je - Ce), G.match_length > G.lookahead && (G.match_length = G.lookahead);
                            }
                            if (G.match_length >= j ? (Ie = a._tr_tally(G, 1, G.match_length - j), G.lookahead -= G.match_length, G.strstart += G.match_length, G.match_length = 0) : (Ie = a._tr_tally(G, 0, G.window[G.strstart]), G.lookahead--, G.strstart++), Ie && (Q(G, !1), G.strm.avail_out === 0))
                                return O;
                        } return G.insert = 0, le === g ? (Q(G, !0), G.strm.avail_out === 0 ? me : se) : G.last_lit && (Q(G, !1), G.strm.avail_out === 0) ? O : V; })(B, ae) : s[B.level].func(B, ae);
                        if (ve !== me && ve !== se || (B.status = 666), ve === O || ve === me)
                            return A.avail_out === 0 && (B.last_flush = -1), m;
                        if (ve === V && (ae === 1 ? a._tr_align(B) : ae !== 5 && (a._tr_stored_block(B, 0, 0, !1), ae === 3 && (Ae(B.head), B.lookahead === 0 && (B.strstart = 0, B.block_start = 0, B.insert = 0))), X(A), A.avail_out === 0))
                            return B.last_flush = -1, m;
                    } return ae !== g ? m : B.wrap <= 0 ? 1 : (B.wrap === 2 ? (Re(B, 255 & A.adler), Re(B, A.adler >> 8 & 255), Re(B, A.adler >> 16 & 255), Re(B, A.adler >> 24 & 255), Re(B, 255 & A.total_in), Re(B, A.total_in >> 8 & 255), Re(B, A.total_in >> 16 & 255), Re(B, A.total_in >> 24 & 255)) : (xe(B, A.adler >>> 16), xe(B, 65535 & A.adler)), X(A), 0 < B.wrap && (B.wrap = -B.wrap), B.pending !== 0 ? m : 1); }, i.deflateEnd = function (A) { var ae; return A && A.state ? (ae = A.state.status) !== N && ae !== 69 && ae !== 73 && ae !== 91 && ae !== 103 && ae !== H && ae !== 666 ? Ee(A, b) : (A.state = null, ae === H ? Ee(A, -3) : m) : b; }, i.deflateSetDictionary = function (A, ae) { var te, B, $, F, he, ve, G, le, Ie = ae.length; if (!A || !A.state || (F = (te = A.state).wrap) === 2 || F === 1 && te.status !== N || te.lookahead)
                        return b; for (F === 1 && (A.adler = c(A.adler, ae, Ie, 0)), te.wrap = 0, Ie >= te.w_size && (F === 0 && (Ae(te.head), te.strstart = 0, te.block_start = 0, te.insert = 0), le = new o.Buf8(te.w_size), o.arraySet(le, ae, Ie - te.w_size, te.w_size, 0), ae = le, Ie = te.w_size), he = A.avail_in, ve = A.next_in, G = A.input, A.avail_in = Ie, A.next_in = 0, A.input = ae, Le(te); te.lookahead >= j;) {
                        for (B = te.strstart, $ = te.lookahead - (j - 1); te.ins_h = (te.ins_h << te.hash_shift ^ te.window[B + j - 1]) & te.hash_mask, te.prev[B & te.w_mask] = te.head[te.ins_h], te.head[te.ins_h] = B, B++, --$;)
                            ;
                        te.strstart = B, te.lookahead = j - 1, Le(te);
                    } return te.strstart += te.lookahead, te.block_start = te.strstart, te.insert = te.lookahead, te.lookahead = 0, te.match_length = te.prev_length = j - 1, te.match_available = 0, A.next_in = ve, A.input = G, A.avail_in = he, te.wrap = F, m; }, i.deflateInfo = "pako deflate (from Nodeca project)"; }, { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./messages": 51, "./trees": 52 }], 47: [function (n, r, i) { r.exports = function () { this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1; }; }, {}], 48: [function (n, r, i) { r.exports = function (s, o) { var a, c, d, f, p, g, m, b, y, w, _, k, S, C, T, D, L, W, j, M, Y, N, H, O, V; a = s.state, c = s.next_in, O = s.input, d = c + (s.avail_in - 5), f = s.next_out, V = s.output, p = f - (o - s.avail_out), g = f + (s.avail_out - 257), m = a.dmax, b = a.wsize, y = a.whave, w = a.wnext, _ = a.window, k = a.hold, S = a.bits, C = a.lencode, T = a.distcode, D = (1 << a.lenbits) - 1, L = (1 << a.distbits) - 1; e: do {
                        S < 15 && (k += O[c++] << S, S += 8, k += O[c++] << S, S += 8), W = C[k & D];
                        t: for (;;) {
                            if (k >>>= j = W >>> 24, S -= j, (j = W >>> 16 & 255) === 0)
                                V[f++] = 65535 & W;
                            else {
                                if (!(16 & j)) {
                                    if ((64 & j) == 0) {
                                        W = C[(65535 & W) + (k & (1 << j) - 1)];
                                        continue t;
                                    }
                                    if (32 & j) {
                                        a.mode = 12;
                                        break e;
                                    }
                                    s.msg = "invalid literal/length code", a.mode = 30;
                                    break e;
                                }
                                M = 65535 & W, (j &= 15) && (S < j && (k += O[c++] << S, S += 8), M += k & (1 << j) - 1, k >>>= j, S -= j), S < 15 && (k += O[c++] << S, S += 8, k += O[c++] << S, S += 8), W = T[k & L];
                                n: for (;;) {
                                    if (k >>>= j = W >>> 24, S -= j, !(16 & (j = W >>> 16 & 255))) {
                                        if ((64 & j) == 0) {
                                            W = T[(65535 & W) + (k & (1 << j) - 1)];
                                            continue n;
                                        }
                                        s.msg = "invalid distance code", a.mode = 30;
                                        break e;
                                    }
                                    if (Y = 65535 & W, S < (j &= 15) && (k += O[c++] << S, (S += 8) < j && (k += O[c++] << S, S += 8)), m < (Y += k & (1 << j) - 1)) {
                                        s.msg = "invalid distance too far back", a.mode = 30;
                                        break e;
                                    }
                                    if (k >>>= j, S -= j, (j = f - p) < Y) {
                                        if (y < (j = Y - j) && a.sane) {
                                            s.msg = "invalid distance too far back", a.mode = 30;
                                            break e;
                                        }
                                        if (H = _, (N = 0) === w) {
                                            if (N += b - j, j < M) {
                                                for (M -= j; V[f++] = _[N++], --j;)
                                                    ;
                                                N = f - Y, H = V;
                                            }
                                        }
                                        else if (w < j) {
                                            if (N += b + w - j, (j -= w) < M) {
                                                for (M -= j; V[f++] = _[N++], --j;)
                                                    ;
                                                if (N = 0, w < M) {
                                                    for (M -= j = w; V[f++] = _[N++], --j;)
                                                        ;
                                                    N = f - Y, H = V;
                                                }
                                            }
                                        }
                                        else if (N += w - j, j < M) {
                                            for (M -= j; V[f++] = _[N++], --j;)
                                                ;
                                            N = f - Y, H = V;
                                        }
                                        for (; 2 < M;)
                                            V[f++] = H[N++], V[f++] = H[N++], V[f++] = H[N++], M -= 3;
                                        M && (V[f++] = H[N++], 1 < M && (V[f++] = H[N++]));
                                    }
                                    else {
                                        for (N = f - Y; V[f++] = V[N++], V[f++] = V[N++], V[f++] = V[N++], 2 < (M -= 3);)
                                            ;
                                        M && (V[f++] = V[N++], 1 < M && (V[f++] = V[N++]));
                                    }
                                    break;
                                }
                            }
                            break;
                        }
                    } while (c < d && f < g); c -= M = S >> 3, k &= (1 << (S -= M << 3)) - 1, s.next_in = c, s.next_out = f, s.avail_in = c < d ? d - c + 5 : 5 - (c - d), s.avail_out = f < g ? g - f + 257 : 257 - (f - g), a.hold = k, a.bits = S; }; }, {}], 49: [function (n, r, i) { var s = n("../utils/common"), o = n("./adler32"), a = n("./crc32"), c = n("./inffast"), d = n("./inftrees"), f = 1, p = 2, g = 0, m = -2, b = 1, y = 852, w = 592; function _(N) { return (N >>> 24 & 255) + (N >>> 8 & 65280) + ((65280 & N) << 8) + ((255 & N) << 24); } function k() { this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new s.Buf16(320), this.work = new s.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0; } function S(N) { var H; return N && N.state ? (H = N.state, N.total_in = N.total_out = H.total = 0, N.msg = "", H.wrap && (N.adler = 1 & H.wrap), H.mode = b, H.last = 0, H.havedict = 0, H.dmax = 32768, H.head = null, H.hold = 0, H.bits = 0, H.lencode = H.lendyn = new s.Buf32(y), H.distcode = H.distdyn = new s.Buf32(w), H.sane = 1, H.back = -1, g) : m; } function C(N) { var H; return N && N.state ? ((H = N.state).wsize = 0, H.whave = 0, H.wnext = 0, S(N)) : m; } function T(N, H) { var O, V; return N && N.state ? (V = N.state, H < 0 ? (O = 0, H = -H) : (O = 1 + (H >> 4), H < 48 && (H &= 15)), H && (H < 8 || 15 < H) ? m : (V.window !== null && V.wbits !== H && (V.window = null), V.wrap = O, V.wbits = H, C(N))) : m; } function D(N, H) { var O, V; return N ? (V = new k, (N.state = V).window = null, (O = T(N, H)) !== g && (N.state = null), O) : m; } var L, W, j = !0; function M(N) { if (j) {
                        var H;
                        for (L = new s.Buf32(512), W = new s.Buf32(32), H = 0; H < 144;)
                            N.lens[H++] = 8;
                        for (; H < 256;)
                            N.lens[H++] = 9;
                        for (; H < 280;)
                            N.lens[H++] = 7;
                        for (; H < 288;)
                            N.lens[H++] = 8;
                        for (d(f, N.lens, 0, 288, L, 0, N.work, { bits: 9 }), H = 0; H < 32;)
                            N.lens[H++] = 5;
                        d(p, N.lens, 0, 32, W, 0, N.work, { bits: 5 }), j = !1;
                    } N.lencode = L, N.lenbits = 9, N.distcode = W, N.distbits = 5; } function Y(N, H, O, V) { var me, se = N.state; return se.window === null && (se.wsize = 1 << se.wbits, se.wnext = 0, se.whave = 0, se.window = new s.Buf8(se.wsize)), V >= se.wsize ? (s.arraySet(se.window, H, O - se.wsize, se.wsize, 0), se.wnext = 0, se.whave = se.wsize) : (V < (me = se.wsize - se.wnext) && (me = V), s.arraySet(se.window, H, O - V, me, se.wnext), (V -= me) ? (s.arraySet(se.window, H, O - V, V, 0), se.wnext = V, se.whave = se.wsize) : (se.wnext += me, se.wnext === se.wsize && (se.wnext = 0), se.whave < se.wsize && (se.whave += me))), 0; } i.inflateReset = C, i.inflateReset2 = T, i.inflateResetKeep = S, i.inflateInit = function (N) { return D(N, 15); }, i.inflateInit2 = D, i.inflate = function (N, H) { var O, V, me, se, Ee, ge, Ae, X, Q, Re, xe, ye, Le, Ge, Ze, Ke, dt, tt, Zt, _t, A, ae, te, B, $ = 0, F = new s.Buf8(4), he = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]; if (!N || !N.state || !N.output || !N.input && N.avail_in !== 0)
                        return m; (O = N.state).mode === 12 && (O.mode = 13), Ee = N.next_out, me = N.output, Ae = N.avail_out, se = N.next_in, V = N.input, ge = N.avail_in, X = O.hold, Q = O.bits, Re = ge, xe = Ae, ae = g; e: for (;;)
                        switch (O.mode) {
                            case b:
                                if (O.wrap === 0) {
                                    O.mode = 13;
                                    break;
                                }
                                for (; Q < 16;) {
                                    if (ge === 0)
                                        break e;
                                    ge--, X += V[se++] << Q, Q += 8;
                                }
                                if (2 & O.wrap && X === 35615) {
                                    F[O.check = 0] = 255 & X, F[1] = X >>> 8 & 255, O.check = a(O.check, F, 2, 0), Q = X = 0, O.mode = 2;
                                    break;
                                }
                                if (O.flags = 0, O.head && (O.head.done = !1), !(1 & O.wrap) || (((255 & X) << 8) + (X >> 8)) % 31) {
                                    N.msg = "incorrect header check", O.mode = 30;
                                    break;
                                }
                                if ((15 & X) != 8) {
                                    N.msg = "unknown compression method", O.mode = 30;
                                    break;
                                }
                                if (Q -= 4, A = 8 + (15 & (X >>>= 4)), O.wbits === 0)
                                    O.wbits = A;
                                else if (A > O.wbits) {
                                    N.msg = "invalid window size", O.mode = 30;
                                    break;
                                }
                                O.dmax = 1 << A, N.adler = O.check = 1, O.mode = 512 & X ? 10 : 12, Q = X = 0;
                                break;
                            case 2:
                                for (; Q < 16;) {
                                    if (ge === 0)
                                        break e;
                                    ge--, X += V[se++] << Q, Q += 8;
                                }
                                if (O.flags = X, (255 & O.flags) != 8) {
                                    N.msg = "unknown compression method", O.mode = 30;
                                    break;
                                }
                                if (57344 & O.flags) {
                                    N.msg = "unknown header flags set", O.mode = 30;
                                    break;
                                }
                                O.head && (O.head.text = X >> 8 & 1), 512 & O.flags && (F[0] = 255 & X, F[1] = X >>> 8 & 255, O.check = a(O.check, F, 2, 0)), Q = X = 0, O.mode = 3;
                            case 3:
                                for (; Q < 32;) {
                                    if (ge === 0)
                                        break e;
                                    ge--, X += V[se++] << Q, Q += 8;
                                }
                                O.head && (O.head.time = X), 512 & O.flags && (F[0] = 255 & X, F[1] = X >>> 8 & 255, F[2] = X >>> 16 & 255, F[3] = X >>> 24 & 255, O.check = a(O.check, F, 4, 0)), Q = X = 0, O.mode = 4;
                            case 4:
                                for (; Q < 16;) {
                                    if (ge === 0)
                                        break e;
                                    ge--, X += V[se++] << Q, Q += 8;
                                }
                                O.head && (O.head.xflags = 255 & X, O.head.os = X >> 8), 512 & O.flags && (F[0] = 255 & X, F[1] = X >>> 8 & 255, O.check = a(O.check, F, 2, 0)), Q = X = 0, O.mode = 5;
                            case 5:
                                if (1024 & O.flags) {
                                    for (; Q < 16;) {
                                        if (ge === 0)
                                            break e;
                                        ge--, X += V[se++] << Q, Q += 8;
                                    }
                                    O.length = X, O.head && (O.head.extra_len = X), 512 & O.flags && (F[0] = 255 & X, F[1] = X >>> 8 & 255, O.check = a(O.check, F, 2, 0)), Q = X = 0;
                                }
                                else
                                    O.head && (O.head.extra = null);
                                O.mode = 6;
                            case 6:
                                if (1024 & O.flags && (ge < (ye = O.length) && (ye = ge), ye && (O.head && (A = O.head.extra_len - O.length, O.head.extra || (O.head.extra = new Array(O.head.extra_len)), s.arraySet(O.head.extra, V, se, ye, A)), 512 & O.flags && (O.check = a(O.check, V, ye, se)), ge -= ye, se += ye, O.length -= ye), O.length))
                                    break e;
                                O.length = 0, O.mode = 7;
                            case 7:
                                if (2048 & O.flags) {
                                    if (ge === 0)
                                        break e;
                                    for (ye = 0; A = V[se + ye++], O.head && A && O.length < 65536 && (O.head.name += String.fromCharCode(A)), A && ye < ge;)
                                        ;
                                    if (512 & O.flags && (O.check = a(O.check, V, ye, se)), ge -= ye, se += ye, A)
                                        break e;
                                }
                                else
                                    O.head && (O.head.name = null);
                                O.length = 0, O.mode = 8;
                            case 8:
                                if (4096 & O.flags) {
                                    if (ge === 0)
                                        break e;
                                    for (ye = 0; A = V[se + ye++], O.head && A && O.length < 65536 && (O.head.comment += String.fromCharCode(A)), A && ye < ge;)
                                        ;
                                    if (512 & O.flags && (O.check = a(O.check, V, ye, se)), ge -= ye, se += ye, A)
                                        break e;
                                }
                                else
                                    O.head && (O.head.comment = null);
                                O.mode = 9;
                            case 9:
                                if (512 & O.flags) {
                                    for (; Q < 16;) {
                                        if (ge === 0)
                                            break e;
                                        ge--, X += V[se++] << Q, Q += 8;
                                    }
                                    if (X !== (65535 & O.check)) {
                                        N.msg = "header crc mismatch", O.mode = 30;
                                        break;
                                    }
                                    Q = X = 0;
                                }
                                O.head && (O.head.hcrc = O.flags >> 9 & 1, O.head.done = !0), N.adler = O.check = 0, O.mode = 12;
                                break;
                            case 10:
                                for (; Q < 32;) {
                                    if (ge === 0)
                                        break e;
                                    ge--, X += V[se++] << Q, Q += 8;
                                }
                                N.adler = O.check = _(X), Q = X = 0, O.mode = 11;
                            case 11:
                                if (O.havedict === 0)
                                    return N.next_out = Ee, N.avail_out = Ae, N.next_in = se, N.avail_in = ge, O.hold = X, O.bits = Q, 2;
                                N.adler = O.check = 1, O.mode = 12;
                            case 12: if (H === 5 || H === 6)
                                break e;
                            case 13:
                                if (O.last) {
                                    X >>>= 7 & Q, Q -= 7 & Q, O.mode = 27;
                                    break;
                                }
                                for (; Q < 3;) {
                                    if (ge === 0)
                                        break e;
                                    ge--, X += V[se++] << Q, Q += 8;
                                }
                                switch (O.last = 1 & X, Q -= 1, 3 & (X >>>= 1)) {
                                    case 0:
                                        O.mode = 14;
                                        break;
                                    case 1:
                                        if (M(O), O.mode = 20, H !== 6)
                                            break;
                                        X >>>= 2, Q -= 2;
                                        break e;
                                    case 2:
                                        O.mode = 17;
                                        break;
                                    case 3: N.msg = "invalid block type", O.mode = 30;
                                }
                                X >>>= 2, Q -= 2;
                                break;
                            case 14:
                                for (X >>>= 7 & Q, Q -= 7 & Q; Q < 32;) {
                                    if (ge === 0)
                                        break e;
                                    ge--, X += V[se++] << Q, Q += 8;
                                }
                                if ((65535 & X) != (X >>> 16 ^ 65535)) {
                                    N.msg = "invalid stored block lengths", O.mode = 30;
                                    break;
                                }
                                if (O.length = 65535 & X, Q = X = 0, O.mode = 15, H === 6)
                                    break e;
                            case 15: O.mode = 16;
                            case 16:
                                if (ye = O.length) {
                                    if (ge < ye && (ye = ge), Ae < ye && (ye = Ae), ye === 0)
                                        break e;
                                    s.arraySet(me, V, se, ye, Ee), ge -= ye, se += ye, Ae -= ye, Ee += ye, O.length -= ye;
                                    break;
                                }
                                O.mode = 12;
                                break;
                            case 17:
                                for (; Q < 14;) {
                                    if (ge === 0)
                                        break e;
                                    ge--, X += V[se++] << Q, Q += 8;
                                }
                                if (O.nlen = 257 + (31 & X), X >>>= 5, Q -= 5, O.ndist = 1 + (31 & X), X >>>= 5, Q -= 5, O.ncode = 4 + (15 & X), X >>>= 4, Q -= 4, 286 < O.nlen || 30 < O.ndist) {
                                    N.msg = "too many length or distance symbols", O.mode = 30;
                                    break;
                                }
                                O.have = 0, O.mode = 18;
                            case 18:
                                for (; O.have < O.ncode;) {
                                    for (; Q < 3;) {
                                        if (ge === 0)
                                            break e;
                                        ge--, X += V[se++] << Q, Q += 8;
                                    }
                                    O.lens[he[O.have++]] = 7 & X, X >>>= 3, Q -= 3;
                                }
                                for (; O.have < 19;)
                                    O.lens[he[O.have++]] = 0;
                                if (O.lencode = O.lendyn, O.lenbits = 7, te = { bits: O.lenbits }, ae = d(0, O.lens, 0, 19, O.lencode, 0, O.work, te), O.lenbits = te.bits, ae) {
                                    N.msg = "invalid code lengths set", O.mode = 30;
                                    break;
                                }
                                O.have = 0, O.mode = 19;
                            case 19:
                                for (; O.have < O.nlen + O.ndist;) {
                                    for (; Ke = ($ = O.lencode[X & (1 << O.lenbits) - 1]) >>> 16 & 255, dt = 65535 & $, !((Ze = $ >>> 24) <= Q);) {
                                        if (ge === 0)
                                            break e;
                                        ge--, X += V[se++] << Q, Q += 8;
                                    }
                                    if (dt < 16)
                                        X >>>= Ze, Q -= Ze, O.lens[O.have++] = dt;
                                    else {
                                        if (dt === 16) {
                                            for (B = Ze + 2; Q < B;) {
                                                if (ge === 0)
                                                    break e;
                                                ge--, X += V[se++] << Q, Q += 8;
                                            }
                                            if (X >>>= Ze, Q -= Ze, O.have === 0) {
                                                N.msg = "invalid bit length repeat", O.mode = 30;
                                                break;
                                            }
                                            A = O.lens[O.have - 1], ye = 3 + (3 & X), X >>>= 2, Q -= 2;
                                        }
                                        else if (dt === 17) {
                                            for (B = Ze + 3; Q < B;) {
                                                if (ge === 0)
                                                    break e;
                                                ge--, X += V[se++] << Q, Q += 8;
                                            }
                                            Q -= Ze, A = 0, ye = 3 + (7 & (X >>>= Ze)), X >>>= 3, Q -= 3;
                                        }
                                        else {
                                            for (B = Ze + 7; Q < B;) {
                                                if (ge === 0)
                                                    break e;
                                                ge--, X += V[se++] << Q, Q += 8;
                                            }
                                            Q -= Ze, A = 0, ye = 11 + (127 & (X >>>= Ze)), X >>>= 7, Q -= 7;
                                        }
                                        if (O.have + ye > O.nlen + O.ndist) {
                                            N.msg = "invalid bit length repeat", O.mode = 30;
                                            break;
                                        }
                                        for (; ye--;)
                                            O.lens[O.have++] = A;
                                    }
                                }
                                if (O.mode === 30)
                                    break;
                                if (O.lens[256] === 0) {
                                    N.msg = "invalid code -- missing end-of-block", O.mode = 30;
                                    break;
                                }
                                if (O.lenbits = 9, te = { bits: O.lenbits }, ae = d(f, O.lens, 0, O.nlen, O.lencode, 0, O.work, te), O.lenbits = te.bits, ae) {
                                    N.msg = "invalid literal/lengths set", O.mode = 30;
                                    break;
                                }
                                if (O.distbits = 6, O.distcode = O.distdyn, te = { bits: O.distbits }, ae = d(p, O.lens, O.nlen, O.ndist, O.distcode, 0, O.work, te), O.distbits = te.bits, ae) {
                                    N.msg = "invalid distances set", O.mode = 30;
                                    break;
                                }
                                if (O.mode = 20, H === 6)
                                    break e;
                            case 20: O.mode = 21;
                            case 21:
                                if (6 <= ge && 258 <= Ae) {
                                    N.next_out = Ee, N.avail_out = Ae, N.next_in = se, N.avail_in = ge, O.hold = X, O.bits = Q, c(N, xe), Ee = N.next_out, me = N.output, Ae = N.avail_out, se = N.next_in, V = N.input, ge = N.avail_in, X = O.hold, Q = O.bits, O.mode === 12 && (O.back = -1);
                                    break;
                                }
                                for (O.back = 0; Ke = ($ = O.lencode[X & (1 << O.lenbits) - 1]) >>> 16 & 255, dt = 65535 & $, !((Ze = $ >>> 24) <= Q);) {
                                    if (ge === 0)
                                        break e;
                                    ge--, X += V[se++] << Q, Q += 8;
                                }
                                if (Ke && (240 & Ke) == 0) {
                                    for (tt = Ze, Zt = Ke, _t = dt; Ke = ($ = O.lencode[_t + ((X & (1 << tt + Zt) - 1) >> tt)]) >>> 16 & 255, dt = 65535 & $, !(tt + (Ze = $ >>> 24) <= Q);) {
                                        if (ge === 0)
                                            break e;
                                        ge--, X += V[se++] << Q, Q += 8;
                                    }
                                    X >>>= tt, Q -= tt, O.back += tt;
                                }
                                if (X >>>= Ze, Q -= Ze, O.back += Ze, O.length = dt, Ke === 0) {
                                    O.mode = 26;
                                    break;
                                }
                                if (32 & Ke) {
                                    O.back = -1, O.mode = 12;
                                    break;
                                }
                                if (64 & Ke) {
                                    N.msg = "invalid literal/length code", O.mode = 30;
                                    break;
                                }
                                O.extra = 15 & Ke, O.mode = 22;
                            case 22:
                                if (O.extra) {
                                    for (B = O.extra; Q < B;) {
                                        if (ge === 0)
                                            break e;
                                        ge--, X += V[se++] << Q, Q += 8;
                                    }
                                    O.length += X & (1 << O.extra) - 1, X >>>= O.extra, Q -= O.extra, O.back += O.extra;
                                }
                                O.was = O.length, O.mode = 23;
                            case 23:
                                for (; Ke = ($ = O.distcode[X & (1 << O.distbits) - 1]) >>> 16 & 255, dt = 65535 & $, !((Ze = $ >>> 24) <= Q);) {
                                    if (ge === 0)
                                        break e;
                                    ge--, X += V[se++] << Q, Q += 8;
                                }
                                if ((240 & Ke) == 0) {
                                    for (tt = Ze, Zt = Ke, _t = dt; Ke = ($ = O.distcode[_t + ((X & (1 << tt + Zt) - 1) >> tt)]) >>> 16 & 255, dt = 65535 & $, !(tt + (Ze = $ >>> 24) <= Q);) {
                                        if (ge === 0)
                                            break e;
                                        ge--, X += V[se++] << Q, Q += 8;
                                    }
                                    X >>>= tt, Q -= tt, O.back += tt;
                                }
                                if (X >>>= Ze, Q -= Ze, O.back += Ze, 64 & Ke) {
                                    N.msg = "invalid distance code", O.mode = 30;
                                    break;
                                }
                                O.offset = dt, O.extra = 15 & Ke, O.mode = 24;
                            case 24:
                                if (O.extra) {
                                    for (B = O.extra; Q < B;) {
                                        if (ge === 0)
                                            break e;
                                        ge--, X += V[se++] << Q, Q += 8;
                                    }
                                    O.offset += X & (1 << O.extra) - 1, X >>>= O.extra, Q -= O.extra, O.back += O.extra;
                                }
                                if (O.offset > O.dmax) {
                                    N.msg = "invalid distance too far back", O.mode = 30;
                                    break;
                                }
                                O.mode = 25;
                            case 25:
                                if (Ae === 0)
                                    break e;
                                if (ye = xe - Ae, O.offset > ye) {
                                    if ((ye = O.offset - ye) > O.whave && O.sane) {
                                        N.msg = "invalid distance too far back", O.mode = 30;
                                        break;
                                    }
                                    Le = ye > O.wnext ? (ye -= O.wnext, O.wsize - ye) : O.wnext - ye, ye > O.length && (ye = O.length), Ge = O.window;
                                }
                                else
                                    Ge = me, Le = Ee - O.offset, ye = O.length;
                                for (Ae < ye && (ye = Ae), Ae -= ye, O.length -= ye; me[Ee++] = Ge[Le++], --ye;)
                                    ;
                                O.length === 0 && (O.mode = 21);
                                break;
                            case 26:
                                if (Ae === 0)
                                    break e;
                                me[Ee++] = O.length, Ae--, O.mode = 21;
                                break;
                            case 27:
                                if (O.wrap) {
                                    for (; Q < 32;) {
                                        if (ge === 0)
                                            break e;
                                        ge--, X |= V[se++] << Q, Q += 8;
                                    }
                                    if (xe -= Ae, N.total_out += xe, O.total += xe, xe && (N.adler = O.check = O.flags ? a(O.check, me, xe, Ee - xe) : o(O.check, me, xe, Ee - xe)), xe = Ae, (O.flags ? X : _(X)) !== O.check) {
                                        N.msg = "incorrect data check", O.mode = 30;
                                        break;
                                    }
                                    Q = X = 0;
                                }
                                O.mode = 28;
                            case 28:
                                if (O.wrap && O.flags) {
                                    for (; Q < 32;) {
                                        if (ge === 0)
                                            break e;
                                        ge--, X += V[se++] << Q, Q += 8;
                                    }
                                    if (X !== (4294967295 & O.total)) {
                                        N.msg = "incorrect length check", O.mode = 30;
                                        break;
                                    }
                                    Q = X = 0;
                                }
                                O.mode = 29;
                            case 29:
                                ae = 1;
                                break e;
                            case 30:
                                ae = -3;
                                break e;
                            case 31: return -4;
                            default: return m;
                        } return N.next_out = Ee, N.avail_out = Ae, N.next_in = se, N.avail_in = ge, O.hold = X, O.bits = Q, (O.wsize || xe !== N.avail_out && O.mode < 30 && (O.mode < 27 || H !== 4)) && Y(N, N.output, N.next_out, xe - N.avail_out) ? (O.mode = 31, -4) : (Re -= N.avail_in, xe -= N.avail_out, N.total_in += Re, N.total_out += xe, O.total += xe, O.wrap && xe && (N.adler = O.check = O.flags ? a(O.check, me, xe, N.next_out - xe) : o(O.check, me, xe, N.next_out - xe)), N.data_type = O.bits + (O.last ? 64 : 0) + (O.mode === 12 ? 128 : 0) + (O.mode === 20 || O.mode === 15 ? 256 : 0), (Re == 0 && xe === 0 || H === 4) && ae === g && (ae = -5), ae); }, i.inflateEnd = function (N) { if (!N || !N.state)
                        return m; var H = N.state; return H.window && (H.window = null), N.state = null, g; }, i.inflateGetHeader = function (N, H) { var O; return N && N.state ? (2 & (O = N.state).wrap) == 0 ? m : ((O.head = H).done = !1, g) : m; }, i.inflateSetDictionary = function (N, H) { var O, V = H.length; return N && N.state ? (O = N.state).wrap !== 0 && O.mode !== 11 ? m : O.mode === 11 && o(1, H, V, 0) !== O.check ? -3 : Y(N, H, V, V) ? (O.mode = 31, -4) : (O.havedict = 1, g) : m; }, i.inflateInfo = "pako inflate (from Nodeca project)"; }, { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./inffast": 48, "./inftrees": 50 }], 50: [function (n, r, i) { var s = n("../utils/common"), o = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0], a = [16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78], c = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0], d = [16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64]; r.exports = function (f, p, g, m, b, y, w, _) { var k, S, C, T, D, L, W, j, M, Y = _.bits, N = 0, H = 0, O = 0, V = 0, me = 0, se = 0, Ee = 0, ge = 0, Ae = 0, X = 0, Q = null, Re = 0, xe = new s.Buf16(16), ye = new s.Buf16(16), Le = null, Ge = 0; for (N = 0; N <= 15; N++)
                        xe[N] = 0; for (H = 0; H < m; H++)
                        xe[p[g + H]]++; for (me = Y, V = 15; 1 <= V && xe[V] === 0; V--)
                        ; if (V < me && (me = V), V === 0)
                        return b[y++] = 20971520, b[y++] = 20971520, _.bits = 1, 0; for (O = 1; O < V && xe[O] === 0; O++)
                        ; for (me < O && (me = O), N = ge = 1; N <= 15; N++)
                        if (ge <<= 1, (ge -= xe[N]) < 0)
                            return -1; if (0 < ge && (f === 0 || V !== 1))
                        return -1; for (ye[1] = 0, N = 1; N < 15; N++)
                        ye[N + 1] = ye[N] + xe[N]; for (H = 0; H < m; H++)
                        p[g + H] !== 0 && (w[ye[p[g + H]]++] = H); if (L = f === 0 ? (Q = Le = w, 19) : f === 1 ? (Q = o, Re -= 257, Le = a, Ge -= 257, 256) : (Q = c, Le = d, -1), N = O, D = y, Ee = H = X = 0, C = -1, T = (Ae = 1 << (se = me)) - 1, f === 1 && 852 < Ae || f === 2 && 592 < Ae)
                        return 1; for (;;) {
                        for (W = N - Ee, M = w[H] < L ? (j = 0, w[H]) : w[H] > L ? (j = Le[Ge + w[H]], Q[Re + w[H]]) : (j = 96, 0), k = 1 << N - Ee, O = S = 1 << se; b[D + (X >> Ee) + (S -= k)] = W << 24 | j << 16 | M | 0, S !== 0;)
                            ;
                        for (k = 1 << N - 1; X & k;)
                            k >>= 1;
                        if (k !== 0 ? (X &= k - 1, X += k) : X = 0, H++, --xe[N] == 0) {
                            if (N === V)
                                break;
                            N = p[g + w[H]];
                        }
                        if (me < N && (X & T) !== C) {
                            for (Ee === 0 && (Ee = me), D += O, ge = 1 << (se = N - Ee); se + Ee < V && !((ge -= xe[se + Ee]) <= 0);)
                                se++, ge <<= 1;
                            if (Ae += 1 << se, f === 1 && 852 < Ae || f === 2 && 592 < Ae)
                                return 1;
                            b[C = X & T] = me << 24 | se << 16 | D - y | 0;
                        }
                    } return X !== 0 && (b[D + X] = N - Ee << 24 | 64 << 16 | 0), _.bits = me, 0; }; }, { "../utils/common": 41 }], 51: [function (n, r, i) { r.exports = { 2: "need dictionary", 1: "stream end", 0: "", "-1": "file error", "-2": "stream error", "-3": "data error", "-4": "insufficient memory", "-5": "buffer error", "-6": "incompatible version" }; }, {}], 52: [function (n, r, i) { var s = n("../utils/common"), o = 0, a = 1; function c($) { for (var F = $.length; 0 <= --F;)
                        $[F] = 0; } var d = 0, f = 29, p = 256, g = p + 1 + f, m = 30, b = 19, y = 2 * g + 1, w = 15, _ = 16, k = 7, S = 256, C = 16, T = 17, D = 18, L = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], W = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13], j = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7], M = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15], Y = new Array(2 * (g + 2)); c(Y); var N = new Array(2 * m); c(N); var H = new Array(512); c(H); var O = new Array(256); c(O); var V = new Array(f); c(V); var me, se, Ee, ge = new Array(m); function Ae($, F, he, ve, G) { this.static_tree = $, this.extra_bits = F, this.extra_base = he, this.elems = ve, this.max_length = G, this.has_stree = $ && $.length; } function X($, F) { this.dyn_tree = $, this.max_code = 0, this.stat_desc = F; } function Q($) { return $ < 256 ? H[$] : H[256 + ($ >>> 7)]; } function Re($, F) { $.pending_buf[$.pending++] = 255 & F, $.pending_buf[$.pending++] = F >>> 8 & 255; } function xe($, F, he) { $.bi_valid > _ - he ? ($.bi_buf |= F << $.bi_valid & 65535, Re($, $.bi_buf), $.bi_buf = F >> _ - $.bi_valid, $.bi_valid += he - _) : ($.bi_buf |= F << $.bi_valid & 65535, $.bi_valid += he); } function ye($, F, he) { xe($, he[2 * F], he[2 * F + 1]); } function Le($, F) { for (var he = 0; he |= 1 & $, $ >>>= 1, he <<= 1, 0 < --F;)
                        ; return he >>> 1; } function Ge($, F, he) { var ve, G, le = new Array(w + 1), Ie = 0; for (ve = 1; ve <= w; ve++)
                        le[ve] = Ie = Ie + he[ve - 1] << 1; for (G = 0; G <= F; G++) {
                        var _e = $[2 * G + 1];
                        _e !== 0 && ($[2 * G] = Le(le[_e]++, _e));
                    } } function Ze($) { var F; for (F = 0; F < g; F++)
                        $.dyn_ltree[2 * F] = 0; for (F = 0; F < m; F++)
                        $.dyn_dtree[2 * F] = 0; for (F = 0; F < b; F++)
                        $.bl_tree[2 * F] = 0; $.dyn_ltree[2 * S] = 1, $.opt_len = $.static_len = 0, $.last_lit = $.matches = 0; } function Ke($) { 8 < $.bi_valid ? Re($, $.bi_buf) : 0 < $.bi_valid && ($.pending_buf[$.pending++] = $.bi_buf), $.bi_buf = 0, $.bi_valid = 0; } function dt($, F, he, ve) { var G = 2 * F, le = 2 * he; return $[G] < $[le] || $[G] === $[le] && ve[F] <= ve[he]; } function tt($, F, he) { for (var ve = $.heap[he], G = he << 1; G <= $.heap_len && (G < $.heap_len && dt(F, $.heap[G + 1], $.heap[G], $.depth) && G++, !dt(F, ve, $.heap[G], $.depth));)
                        $.heap[he] = $.heap[G], he = G, G <<= 1; $.heap[he] = ve; } function Zt($, F, he) { var ve, G, le, Ie, _e = 0; if ($.last_lit !== 0)
                        for (; ve = $.pending_buf[$.d_buf + 2 * _e] << 8 | $.pending_buf[$.d_buf + 2 * _e + 1], G = $.pending_buf[$.l_buf + _e], _e++, ve === 0 ? ye($, G, F) : (ye($, (le = O[G]) + p + 1, F), (Ie = L[le]) !== 0 && xe($, G -= V[le], Ie), ye($, le = Q(--ve), he), (Ie = W[le]) !== 0 && xe($, ve -= ge[le], Ie)), _e < $.last_lit;)
                            ; ye($, S, F); } function _t($, F) { var he, ve, G, le = F.dyn_tree, Ie = F.stat_desc.static_tree, _e = F.stat_desc.has_stree, Ce = F.stat_desc.elems, Je = -1; for ($.heap_len = 0, $.heap_max = y, he = 0; he < Ce; he++)
                        le[2 * he] !== 0 ? ($.heap[++$.heap_len] = Je = he, $.depth[he] = 0) : le[2 * he + 1] = 0; for (; $.heap_len < 2;)
                        le[2 * (G = $.heap[++$.heap_len] = Je < 2 ? ++Je : 0)] = 1, $.depth[G] = 0, $.opt_len--, _e && ($.static_len -= Ie[2 * G + 1]); for (F.max_code = Je, he = $.heap_len >> 1; 1 <= he; he--)
                        tt($, le, he); for (G = Ce; he = $.heap[1], $.heap[1] = $.heap[$.heap_len--], tt($, le, 1), ve = $.heap[1], $.heap[--$.heap_max] = he, $.heap[--$.heap_max] = ve, le[2 * G] = le[2 * he] + le[2 * ve], $.depth[G] = ($.depth[he] >= $.depth[ve] ? $.depth[he] : $.depth[ve]) + 1, le[2 * he + 1] = le[2 * ve + 1] = G, $.heap[1] = G++, tt($, le, 1), 2 <= $.heap_len;)
                        ; $.heap[--$.heap_max] = $.heap[1], (function (We, Pt) { var Zn, Dt, It, rt, on, sr, jt = Pt.dyn_tree, Ir = Pt.max_code, si = Pt.stat_desc.static_tree, $s = Pt.stat_desc.has_stree, Ns = Pt.stat_desc.extra_bits, an = Pt.stat_desc.extra_base, hn = Pt.stat_desc.max_length, or = 0; for (rt = 0; rt <= w; rt++)
                        We.bl_count[rt] = 0; for (jt[2 * We.heap[We.heap_max] + 1] = 0, Zn = We.heap_max + 1; Zn < y; Zn++)
                        hn < (rt = jt[2 * jt[2 * (Dt = We.heap[Zn]) + 1] + 1] + 1) && (rt = hn, or++), jt[2 * Dt + 1] = rt, Ir < Dt || (We.bl_count[rt]++, on = 0, an <= Dt && (on = Ns[Dt - an]), sr = jt[2 * Dt], We.opt_len += sr * (rt + on), $s && (We.static_len += sr * (si[2 * Dt + 1] + on))); if (or !== 0) {
                        do {
                            for (rt = hn - 1; We.bl_count[rt] === 0;)
                                rt--;
                            We.bl_count[rt]--, We.bl_count[rt + 1] += 2, We.bl_count[hn]--, or -= 2;
                        } while (0 < or);
                        for (rt = hn; rt !== 0; rt--)
                            for (Dt = We.bl_count[rt]; Dt !== 0;)
                                Ir < (It = We.heap[--Zn]) || (jt[2 * It + 1] !== rt && (We.opt_len += (rt - jt[2 * It + 1]) * jt[2 * It], jt[2 * It + 1] = rt), Dt--);
                    } })($, F), Ge(le, Je, $.bl_count); } function A($, F, he) { var ve, G, le = -1, Ie = F[1], _e = 0, Ce = 7, Je = 4; for (Ie === 0 && (Ce = 138, Je = 3), F[2 * (he + 1) + 1] = 65535, ve = 0; ve <= he; ve++)
                        G = Ie, Ie = F[2 * (ve + 1) + 1], ++_e < Ce && G === Ie || (_e < Je ? $.bl_tree[2 * G] += _e : G !== 0 ? (G !== le && $.bl_tree[2 * G]++, $.bl_tree[2 * C]++) : _e <= 10 ? $.bl_tree[2 * T]++ : $.bl_tree[2 * D]++, le = G, Je = (_e = 0) === Ie ? (Ce = 138, 3) : G === Ie ? (Ce = 6, 3) : (Ce = 7, 4)); } function ae($, F, he) { var ve, G, le = -1, Ie = F[1], _e = 0, Ce = 7, Je = 4; for (Ie === 0 && (Ce = 138, Je = 3), ve = 0; ve <= he; ve++)
                        if (G = Ie, Ie = F[2 * (ve + 1) + 1], !(++_e < Ce && G === Ie)) {
                            if (_e < Je)
                                for (; ye($, G, $.bl_tree), --_e != 0;)
                                    ;
                            else
                                G !== 0 ? (G !== le && (ye($, G, $.bl_tree), _e--), ye($, C, $.bl_tree), xe($, _e - 3, 2)) : _e <= 10 ? (ye($, T, $.bl_tree), xe($, _e - 3, 3)) : (ye($, D, $.bl_tree), xe($, _e - 11, 7));
                            le = G, Je = (_e = 0) === Ie ? (Ce = 138, 3) : G === Ie ? (Ce = 6, 3) : (Ce = 7, 4);
                        } } c(ge); var te = !1; function B($, F, he, ve) { xe($, (d << 1) + (ve ? 1 : 0), 3), (function (G, le, Ie, _e) { Ke(G), Re(G, Ie), Re(G, ~Ie), s.arraySet(G.pending_buf, G.window, le, Ie, G.pending), G.pending += Ie; })($, F, he); } i._tr_init = function ($) { te || ((function () { var F, he, ve, G, le, Ie = new Array(w + 1); for (G = ve = 0; G < f - 1; G++)
                        for (V[G] = ve, F = 0; F < 1 << L[G]; F++)
                            O[ve++] = G; for (O[ve - 1] = G, G = le = 0; G < 16; G++)
                        for (ge[G] = le, F = 0; F < 1 << W[G]; F++)
                            H[le++] = G; for (le >>= 7; G < m; G++)
                        for (ge[G] = le << 7, F = 0; F < 1 << W[G] - 7; F++)
                            H[256 + le++] = G; for (he = 0; he <= w; he++)
                        Ie[he] = 0; for (F = 0; F <= 143;)
                        Y[2 * F + 1] = 8, F++, Ie[8]++; for (; F <= 255;)
                        Y[2 * F + 1] = 9, F++, Ie[9]++; for (; F <= 279;)
                        Y[2 * F + 1] = 7, F++, Ie[7]++; for (; F <= 287;)
                        Y[2 * F + 1] = 8, F++, Ie[8]++; for (Ge(Y, g + 1, Ie), F = 0; F < m; F++)
                        N[2 * F + 1] = 5, N[2 * F] = Le(F, 5); me = new Ae(Y, L, p + 1, g, w), se = new Ae(N, W, 0, m, w), Ee = new Ae(new Array(0), j, 0, b, k); })(), te = !0), $.l_desc = new X($.dyn_ltree, me), $.d_desc = new X($.dyn_dtree, se), $.bl_desc = new X($.bl_tree, Ee), $.bi_buf = 0, $.bi_valid = 0, Ze($); }, i._tr_stored_block = B, i._tr_flush_block = function ($, F, he, ve) { var G, le, Ie = 0; 0 < $.level ? ($.strm.data_type === 2 && ($.strm.data_type = (function (_e) { var Ce, Je = 4093624447; for (Ce = 0; Ce <= 31; Ce++, Je >>>= 1)
                        if (1 & Je && _e.dyn_ltree[2 * Ce] !== 0)
                            return o; if (_e.dyn_ltree[18] !== 0 || _e.dyn_ltree[20] !== 0 || _e.dyn_ltree[26] !== 0)
                        return a; for (Ce = 32; Ce < p; Ce++)
                        if (_e.dyn_ltree[2 * Ce] !== 0)
                            return a; return o; })($)), _t($, $.l_desc), _t($, $.d_desc), Ie = (function (_e) { var Ce; for (A(_e, _e.dyn_ltree, _e.l_desc.max_code), A(_e, _e.dyn_dtree, _e.d_desc.max_code), _t(_e, _e.bl_desc), Ce = b - 1; 3 <= Ce && _e.bl_tree[2 * M[Ce] + 1] === 0; Ce--)
                        ; return _e.opt_len += 3 * (Ce + 1) + 5 + 5 + 4, Ce; })($), G = $.opt_len + 3 + 7 >>> 3, (le = $.static_len + 3 + 7 >>> 3) <= G && (G = le)) : G = le = he + 5, he + 4 <= G && F !== -1 ? B($, F, he, ve) : $.strategy === 4 || le === G ? (xe($, 2 + (ve ? 1 : 0), 3), Zt($, Y, N)) : (xe($, 4 + (ve ? 1 : 0), 3), (function (_e, Ce, Je, We) { var Pt; for (xe(_e, Ce - 257, 5), xe(_e, Je - 1, 5), xe(_e, We - 4, 4), Pt = 0; Pt < We; Pt++)
                        xe(_e, _e.bl_tree[2 * M[Pt] + 1], 3); ae(_e, _e.dyn_ltree, Ce - 1), ae(_e, _e.dyn_dtree, Je - 1); })($, $.l_desc.max_code + 1, $.d_desc.max_code + 1, Ie + 1), Zt($, $.dyn_ltree, $.dyn_dtree)), Ze($), ve && Ke($); }, i._tr_tally = function ($, F, he) { return $.pending_buf[$.d_buf + 2 * $.last_lit] = F >>> 8 & 255, $.pending_buf[$.d_buf + 2 * $.last_lit + 1] = 255 & F, $.pending_buf[$.l_buf + $.last_lit] = 255 & he, $.last_lit++, F === 0 ? $.dyn_ltree[2 * he]++ : ($.matches++, F--, $.dyn_ltree[2 * (O[he] + p + 1)]++, $.dyn_dtree[2 * Q(F)]++), $.last_lit === $.lit_bufsize - 1; }, i._tr_align = function ($) { xe($, 2, 3), ye($, S, Y), (function (F) { F.bi_valid === 16 ? (Re(F, F.bi_buf), F.bi_buf = 0, F.bi_valid = 0) : 8 <= F.bi_valid && (F.pending_buf[F.pending++] = 255 & F.bi_buf, F.bi_buf >>= 8, F.bi_valid -= 8); })($); }; }, { "../utils/common": 41 }], 53: [function (n, r, i) { r.exports = function () { this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0; }; }, {}], 54: [function (n, r, i) { (function (s) { (function (o, a) { if (!o.setImmediate) {
                        var c, d, f, p, g = 1, m = {}, b = !1, y = o.document, w = Object.getPrototypeOf && Object.getPrototypeOf(o);
                        w = w && w.setTimeout ? w : o, c = {}.toString.call(o.process) === "[object process]" ? function (C) { process.nextTick(function () { k(C); }); } : (function () { if (o.postMessage && !o.importScripts) {
                            var C = !0, T = o.onmessage;
                            return o.onmessage = function () { C = !1; }, o.postMessage("", "*"), o.onmessage = T, C;
                        } })() ? (p = "setImmediate$" + Math.random() + "$", o.addEventListener ? o.addEventListener("message", S, !1) : o.attachEvent("onmessage", S), function (C) { o.postMessage(p + C, "*"); }) : o.MessageChannel ? ((f = new MessageChannel).port1.onmessage = function (C) { k(C.data); }, function (C) { f.port2.postMessage(C); }) : y && "onreadystatechange" in y.createElement("script") ? (d = y.documentElement, function (C) { var T = y.createElement("script"); T.onreadystatechange = function () { k(C), T.onreadystatechange = null, d.removeChild(T), T = null; }, d.appendChild(T); }) : function (C) { setTimeout(k, 0, C); }, w.setImmediate = function (C) { typeof C != "function" && (C = new Function("" + C)); for (var T = new Array(arguments.length - 1), D = 0; D < T.length; D++)
                            T[D] = arguments[D + 1]; var L = { callback: C, args: T }; return m[g] = L, c(g), g++; }, w.clearImmediate = _;
                    } function _(C) { delete m[C]; } function k(C) { if (b)
                        setTimeout(k, 0, C);
                    else {
                        var T = m[C];
                        if (T) {
                            b = !0;
                            try {
                                (function (D) { var L = D.callback, W = D.args; switch (W.length) {
                                    case 0:
                                        L();
                                        break;
                                    case 1:
                                        L(W[0]);
                                        break;
                                    case 2:
                                        L(W[0], W[1]);
                                        break;
                                    case 3:
                                        L(W[0], W[1], W[2]);
                                        break;
                                    default: L.apply(a, W);
                                } })(T);
                            }
                            finally {
                                _(C), b = !1;
                            }
                        }
                    } } function S(C) { C.source === o && typeof C.data == "string" && C.data.indexOf(p) === 0 && k(+C.data.slice(p.length)); } })(typeof self > "u" ? s === void 0 ? this : s : self); }).call(this, typeof Zr < "u" ? Zr : typeof self < "u" ? self : typeof window < "u" ? window : {}); }, {}] }, {}, [10])(10);
        });
    })(Po)), Po.exports;
}
var Vb = Hb();
const Hd = kd(Vb), Yb = s0([ht(), ht(), ht(), ht(), ht(), ht(), ht(), ht(), ht()]), Gb = $t(["exif_orient", "rotate", "crop", "perspective", "grayscale", "contrast", "denoise", "binarize", "resize"]), qb = wt({ id: qt, sha256: wd, mimeType: Ye().min(1), originalName: Ye().nullable(), size: ht().int().nonnegative(), width: ht().int().positive().nullable(), height: ht().int().positive().nullable(), kind: $t(["original", "derived"]), derivedFrom: qt.nullable(), derivation: wt({ steps: wn(Gb).min(1), toParent: Yb }).nullable(), createdAt: rn, deviceId: qt, deletedAt: rn.nullable() }).superRefine((e, t) => { const n = e.kind === "derived"; (n !== (e.derivedFrom !== null) || n !== (e.derivation !== null)) && t.addIssue({ code: "custom", message: 'kind="derived" 时 derivedFrom 与 derivation 必填，original 时二者必须为 null' }); }), Vd = "receipt-atlas-pack", Jb = wt({ format: Lr(Vd), formatVersion: ht().int(), schemaVersion: ht().int(), exportedAt: Ye(), deviceId: Ye(), appVersion: Ye(), images: $t(["new", "all", "none"]), dataSha256: Ye(), counts: o0(Ye(), ht()) }), Xb = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/heic": "heic", "image/heif": "heif", "application/pdf": "pdf" }, Yd = e => `attachments/${e.sha256}.${Xb[e.mimeType] ?? "bin"}`;
async function Qb(e, t) { const n = await e.db.attachments.toArray(), r = n.filter(s => Gd(s, t)); let i = 0; for (const s of Pa)
    i += await Hr(e.db, s).count(); return { records: i, imagesTotal: n.length, imagesIncluded: r.length, bytesIncluded: r.reduce((s, o) => s + o.size, 0) }; }
function Gd(e, t) { return t === "none" ? !1 : t === "all" ? !0 : !e.importedFromPack; }
async function ew(app, images, appVersion, flt = null) {
    const db = app.db;
    const snapshot = await db.transaction("r",
        [db.transactions, db.receipts, db.fxRates, db.fxConversions, db.revisions, db.aliases,
            db.attachments, db.blobs, db.ocrRuns, db.fieldCandidates, db.reviews, db.sourceKeys, db.settings],
        async () => {
            const data = {
                records: {}, aliases: await db.aliases.toArray(), attachments: [],
                ocrRuns: await db.ocrRuns.toArray(), fieldCandidates: await db.fieldCandidates.toArray(),
                reviews: await db.reviews.toArray(), sourceKeys: await db.sourceKeys.toArray(), bookSettings: {}
            };
            for (const key of ["baseCurrency", "region", "ocrLanguage", "confirmGroupMode", "confirmDayMode"])
                data.bookSettings[key] = (await db.settings.get(key))?.value ?? K0[key];
            const counts = {};
            for (const kind of Pa) {
                const records = await Hr(db, kind).toArray();
                counts[kind] = records.length;
                data.records[kind] = [];
                for (const record of records)
                    data.records[kind].push({ record, history: await app.store.history(kind, record.id) });
            }
            if (flt) raFilterPack(data, counts, flt);
            const attachments = await db.attachments.toArray();
            data.attachments = attachments.map(xd);
            const keepAtt = flt ? raPackAttIds(data) : null;
            if (keepAtt) data.attachments = data.attachments.filter(item => keepAtt.has(item.id));
            const included = [];
            for (const attachment of attachments.filter(item => Gd(item, images) && (!keepAtt || keepAtt.has(item.id)))) {
                const row = await db.blobs.get(attachment.id);
                if (row?.blob) included.push({ attachment, blob: row.blob });
            }
            counts.images = included.length;
            counts.imageMetas = keepAtt ? data.attachments.length : attachments.length;
            return { data, counts, included, version: await app.store.version() };
        });
    const zip = new Hd();
    for (const { attachment, blob } of snapshot.included)
        zip.file(Yd(attachment), new Uint8Array(await blob.arrayBuffer()), { compression: "STORE" });
    const data = JSON.stringify(snapshot.data);
    const date = st();
    const manifest = { format: Vd, formatVersion: bd, schemaVersion: C0, exportedAt: date,
        deviceId: app.settings.deviceId, appVersion, images, dataSha256: await wr(data), counts: snapshot.counts };
    zip.file("data.json", data);
    zip.file("manifest.json", JSON.stringify(manifest, null, 2));
    const blob = await zip.generateAsync({ type: "blob", compression: "DEFLATE", compressionOptions: { level: 6 } });
    const timestamp = date.slice(0, 16).replace(/[-:T]/g, "").replace(/^(\d{8})(\d{4})$/, "$1-$2");
    const suffix = (flt ? `-${flt.label}` : "") + (images === "none" ? "-无图" : images === "all" ? "-全部图片" : "");
    return { blob, name: `ReceiptAtlas-数据包-${timestamp}${suffix}.zip`, manifest, version: snapshot.version };
}
class Br extends Error {
}
async function tw(e, t) { const n = new Uint8Array(await t.arrayBuffer()); let r; try {
    r = await Hd.loadAsync(n);
}
catch {
    throw new Br("这不是有效的 ZIP 文件。");
} const i = r.file("manifest.json"), s = r.file("data.json"); if (!i || !s)
    throw new Br("ZIP 里没有 manifest.json / data.json，不是本软件导出的数据包。"); const o = Jb.safeParse(JSON.parse(await i.async("string"))); if (!o.success)
    throw new Br("数据包说明文件格式不对。"); const a = o.data; if (a.formatVersion > bd)
    throw new Br(`数据包格式版本 ${a.formatVersion} 比本软件新，请先更新本软件。`); const c = await s.async("string"); if (await wr(c) !== a.dataSha256)
    throw new Br("data.json 的校验值不符，数据包可能损坏或被修改，已拒绝导入。"); const d = JSON.parse(c), f = [];
    if (!d.records || typeof d.records !== "object")
        throw new Br("数据包缺少账目。");
    const restoreSettings = {};
    for (const key of ["baseCurrency", "region", "ocrLanguage", "confirmGroupMode", "confirmDayMode"]) {
        const value = d.bookSettings?.[key];
        if (typeof value === "string" && value.length < 30 && (key !== "baseCurrency" || /^[A-Z]{3}$/.test(value)))
            restoreSettings[key] = value;
    } for (const m of Pa)
    for (const b of d.records[m] ?? [])
        f.push({ mode: "revision", kind: m, record: b.record, history: b.history }); const p = []; let g = 0; for (const m of d.attachments ?? []) {
    const b = qb.safeParse(m);
    if (!b.success)
        continue;
    const y = r.file(Yd(b.data));
    if (!y) {
        g++;
        continue;
    }
    p.push({ meta: b.data, blob: async () => new Blob([await y.async("uint8array")], { type: b.data.mimeType }) });
} return { manifest: a, missingImages: g, batch: { source: "zip", label: `数据包（${a.exportedAt.slice(0, 10)} 导出${a.deviceId === e.settings.deviceId ? "，本机" : ""}）`, fileSha256: await wr(n), deviceId: e.settings.deviceId, defaultBookId: e.settings.bookId, candidates: f, aliases: d.aliases ?? [], attachments: p, ocrRuns: d.ocrRuns ?? [], fieldCandidates: d.fieldCandidates ?? [],
        reviews: (Array.isArray(d.reviews) ? d.reviews : []).filter(review =>
            review && qt.safeParse(review.receiptId).success && Array.isArray(review.lines) &&
            Array.isArray(review.duplicates) && Array.isArray(review.notes) && Array.isArray(review.confirmedFields) &&
            ["date", "currency", "total"].every(field => Array.isArray(review.parse?.[field]?.candidates))),
        restoredSourceKeys: (Array.isArray(d.sourceKeys) ? d.sourceKeys : []).filter(source =>
            source && Pa.includes(source.kind) && typeof source.key === "string" && qt.safeParse(source.id).success),
        restoredSettings: restoreSettings } }; }
const Ua = "0.1.1";
async function nw(e, t) { if (/\.zip$/i.test(t.name) || t.type === "application/zip") {
    const { batch: f, missingImages: p } = await tw(e, t), g = await Wu(f, e.store), m = p ? [`数据包里有 ${p} 张图片没有附带（导出时选了“只带新图片”或“不带图片”）。本机已有的不受影响，缺的票据会显示“图片不在本机”。`] : [];
    return { kind: "zip", fileName: t.name, plan: g, issues: m, missingImages: p };
} const { importWorkbook: r, toImportBatch: i } = await Sn(async () => { const { importWorkbook: f, toImportBatch: p } = await import("./excel-v3.js"); return { importWorkbook: f, toImportBatch: p }; }, [], import.meta.url), s = new Uint8Array(await t.arrayBuffer()), o = await r(s, { baseCurrency: e.settings.baseCurrency }), { batch: a } = i(o, { deviceId: e.settings.deviceId, defaultBookId: e.settings.bookId, label: `Excel：${t.name}` }), c = await Wu(a, e.store), d = o.issues.map(f => f.cell ? `${f.cell}：${f.message}` : f.message); return o.missingIds.length && d.push(`工作簿里少了 ${o.missingIds.length} 行之前导出过的交易。缺行不算删除，这些交易保持不变；要删除请在“删除”列标记。`), { kind: "xlsx", fileName: t.name, plan: c, issues: d, excel: { bytes: s, result: o } }; }
async function rw(e, t, n) { const r = await Zb(t.plan, n, e.store); return t.kind === "xlsx" && await iw(e, t.plan.batch, r), t.kind === "zip" && (await e.init()), e.emit(), r; }
async function iw(e, t, r) { const i = new Map; for (const c of r.assigned)
    i.set(c.index, c.id); const s = new Map; t.candidates.forEach((c, d) => { if (c.kind === "fxRate" && c.mode === "patch" && c.sourceKey) {
    const f = i.get(d);
    f && s.set(c.sourceKey, f);
} }); const o = st(), a = Bt(); for (const [c, d] of t.candidates.entries()) {
    if (d.kind !== "transaction" || d.mode !== "patch")
        continue;
    const f = d.fxRateRef;
    if (!f?.sourceKey)
        continue;
    const p = i.get(c), g = s.get(f.sourceKey);
    if (!p || !g)
        continue;
    const m = await e.store.get("transaction", p), b = await e.store.get("fxRate", g);
    if (!m || !b || m.deletedAt || b.deletedAt || m.currency === null || m.total === null || b.from !== m.currency)
        continue;
    const y = (await e.db.fxConversions.where("transactionId").equals(p).toArray()).filter(D => D.status === "active" && D.rateBasis === "explicit" && D.deletedAt === null && D.originalCurrency === m.currency && D.reportCurrency === b.to);
    if (y.some(D => D.rateSnapshot.id === b.id && D.rateSnapshot.rate === b.rate && D.originalAmount === m.total))
        continue;
    const { convertAmount: w, defaultRounding: _ } = await Sn(async () => { const { convertAmount: D, defaultRounding: L } = await Promise.resolve().then(() => hf); return { convertAmount: D, defaultRounding: L }; }, void 0, import.meta.url);
    let k, S;
    try {
        S = _(b.to), k = w(m.total, b, S);
    }
    catch {
        continue;
    }
    const C = Ct();
    for (const D of y)
        await yt(e.store, a, { kind: "fxConversion", id: D.id, next: { ...pt(D), status: "superseded", supersededBy: C }, deviceId: e.settings.deviceId, now: o });
    const T = { transactionId: p, originalCurrency: m.currency, originalAmount: m.total, reportCurrency: b.to, rateSnapshot: b, convertedAmount: k, rounding: S, rateBasis: "explicit", status: "active", confirmedAt: o, supersededBy: null, reason: "Excel 手动汇率", deletedAt: null };
    await yt(e.store, a, { kind: "fxConversion", id: C, next: T, deviceId: e.settings.deviceId, now: o });
} a.put.length && await e.store.commit(a, { attachmentsFromPack: !1 }); }
function publicRates(rates, conversions) {
    const explicit = new Set(conversions.filter(item => item.rateBasis === "explicit").map(item => item.rateSnapshot.id));
    return rates.filter(rate => !explicit.has(rate.id) && !(rate.notes ?? "").startsWith("手动汇率（"));
}
function La(e, t, targetCurrency) { const n = new Map(t.map(i => [i.id, i])), r = new Map; for (const i of e) {
    if (i.status !== "active" || i.rateBasis !== "explicit" || i.deletedAt || targetCurrency && targetCurrency !== i.reportCurrency)
        continue;
    const s = n.get(i.rateSnapshot.id);
    if (s && (s.deletedAt || s.from !== i.originalCurrency || s.to !== i.reportCurrency)) continue;
    const prior = r.get(i.transactionId);
    if (!prior || prior.updatedAt < i.updatedAt || prior.updatedAt === i.updatedAt && prior.id < i.id)
        r.set(i.transactionId, s ? { ...i, rateSnapshot: s } : i);
} return r; }
async function sw(e, flt = null) { const { exportWorkbook: t, transactionToExport: n, fxRateToExport: r } = await Sn(async () => { const { exportWorkbook: f, transactionToExport: p, fxRateToExport: g } = await import("./excel-v3.js"); return { exportWorkbook: f, transactionToExport: p, fxRateToExport: g }; }, [], import.meta.url), i = (await e.db.transactions.toArray()).filter(f => f.deletedAt === null && (!flt || flt.test(f))), s = (await e.db.fxRates.toArray()).filter(f => f.deletedAt === null), conversions = await e.db.fxConversions.toArray(), o = La(conversions, s, e.settings.baseCurrency); i.sort((f, p) => (f.date ?? "9999") < (p.date ?? "9999") ? -1 : (f.date ?? "9999") > (p.date ?? "9999") ? 1 : (f.time ?? "") < (p.time ?? "") ? -1 : 1); const { buffer: a } = await t({ transactions: i.map(f => { const p = o.get(f.id); return n(f, p && p.originalCurrency === f.currency && f.currency !== e.settings.baseCurrency ? { id: p.rateSnapshot.id, rate: p.rateSnapshot.rate } : null); }), fxRates: publicRates(s, conversions).filter(f => f.to === e.settings.baseCurrency).map(r), baseCurrency: e.settings.baseCurrency, appVersion: Ua, bookId: e.settings.bookId }), c = new Date, d = f => String(f).padStart(2, "0"); return { blob: new Blob([a], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), name: `ReceiptAtlas-${c.getFullYear()}${d(c.getMonth() + 1)}${d(c.getDate())}${flt ? "-" + flt.label : ""}.xlsx` }; }
async function ow(e, t) { if (!e.excel || !t.assigned.length)
    return null; const { writeBackIds: n } = await Sn(async () => { const { writeBackIds: i } = await import("./excel-v3.js"); return { writeBackIds: i }; }, [], import.meta.url), { buffer: r } = await n(e.excel.bytes, e.excel.result, t.assigned); return { blob: new Blob([r], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), name: e.fileName.replace(/\.xlsx$/i, "") + "-已写回ID.xlsx" }; }
function ys(e, t) { const n = URL.createObjectURL(e), r = document.createElement("a"); r.href = n, r.download = t, document.body.appendChild(r), r.click(), r.remove(), setTimeout(() => URL.revokeObjectURL(n), 3e4); }
const qd = Wh(null), zt = () => Ab(qd), aw = { transactions: [], receipts: [], receiptsByTx: new Map, attachments: new Map, rates: [], manual: new Map, jobs: [], jobsByReceipt: new Map, reviews: new Map, reviewsByTx: new Map, loaded: !1 };
async function cw(e) { const t = e.db, [n, r, i, s, o, a, c] = await Promise.all([t.transactions.toArray(), t.receipts.toArray(), t.attachments.toArray(), t.fxRates.toArray(), t.fxConversions.toArray(), t.jobs.orderBy("createdAt").toArray(), t.reviews.toArray()]), d = new Map; for (const g of r)
    g.transactionId && g.deletedAt === null && d.set(g.transactionId, [...d.get(g.transactionId) ?? [], g]); const f = new Map; for (const g of a)
    f.set(g.receiptId, g); const p = publicRates(s, o).filter(g => g.deletedAt === null); return { transactions: n, receipts: r, receiptsByTx: d, attachments: new Map(i.map(g => [g.id, g])), rates: p, manual: La(o, s, e.settings.baseCurrency), jobs: a, jobsByReceipt: f, reviews: new Map(c.map(g => [g.receiptId, g])), reviewsByTx: new Map(c.filter(g => g.transactionId).map(g => [g.transactionId, g])), loaded: !0 }; }
function uw(e) { const [t, n] = Fe(aw); return St(() => { let r = !0, i = null; const s = () => { i || (i = setTimeout(async () => { i = null; const a = await cw(e); r && n(a); }, 30)); }; s(); const o = e.subscribe(s); return () => { r = !1, o(); }; }, [e]), t; }
function lw(e) { const [t, n] = Fe(0); return St(() => e.subscribe(() => n(r => r + 1)), [e]), t; }
const pr = new Map;
function dw(e, t) { const [n, r] = Fe(t ? pr.get(t) ?? null : null); return St(() => { if (!t)
    return r(null); const i = pr.get(t); if (i)
    return r(i); let s = !0; return e.db.blobs.get(t).then(o => { if (!o || !s)
    return; const a = URL.createObjectURL(o.blob); pr.set(t, a), r(a); }), () => { s = !1; }; }, [e, t]), n; }
function fw(e, t) { const n = t ? `thumb:${t}` : null, [r, i] = Fe(n ? pr.get(n) ?? null : null); return St(() => { if (!n || !t)
    return i(null); const s = pr.get(n); if (s)
    return i(s); let o = !0; return (async () => { let a = await e.db.blobs.get(n); if (!a) {
    const d = await e.db.blobs.get(t);
    if (!d)
        return o && i("missing");
    try {
        const { makeThumbnail: f } = await Sn(async () => { const { makeThumbnail: g } = await Promise.resolve().then(() => r_); return { makeThumbnail: g }; }, void 0, import.meta.url), p = await f(d.blob);
        a = { id: n, blob: p.blob }, await e.db.blobs.put(a);
    }
    catch {
        return o && i("missing");
    }
} const c = URL.createObjectURL(a.blob); pr.set(n, c), o && i(c); })(), () => { o = !1; }; }, [e, n]), r; }
function hw() { const e = () => location.hash.replace(/^#/, "") || "/list", [t, n] = Fe(e()); return St(() => { const r = () => n(e()); return addEventListener("hashchange", r), () => removeEventListener("hashchange", r); }, []), [t, r => location.hash = r]; }
var hr = 9e15, Ln = 1e9, ua = "0123456789abcdef", _s = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", bs = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", la = { precision: 20, rounding: 4, modulo: 1, toExpNeg: -7, toExpPos: 21, minE: -hr, maxE: hr, crypto: !1 }, Jd, bn, Ue = !0, zs = "[DecimalError] ", jn = zs + "Invalid argument: ", Xd = zs + "Precision limit exceeded", Qd = zs + "crypto unavailable", ef = "[object Decimal]", Ot = Math.floor, vt = Math.pow, pw = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, mw = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, gw = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, tf = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, sn = 1e7, Me = 7, vw = 9007199254740991, yw = _s.length - 1, da = bs.length - 1, pe = { toStringTag: ef };
pe.absoluteValue = pe.abs = function () { var e = new this.constructor(this); return e.s < 0 && (e.s = 1), De(e); };
pe.ceil = function () { return De(new this.constructor(this), this.e + 1, 2); };
pe.clampedTo = pe.clamp = function (e, t) { var n, r = this, i = r.constructor; if (e = new i(e), t = new i(t), !e.s || !t.s)
    return new i(NaN); if (e.gt(t))
    throw Error(jn + t); return n = r.cmp(e), n < 0 ? e : r.cmp(t) > 0 ? t : new i(r); };
pe.comparedTo = pe.cmp = function (e) { var t, n, r, i, s = this, o = s.d, a = (e = new s.constructor(e)).d, c = s.s, d = e.s; if (!o || !a)
    return !c || !d ? NaN : c !== d ? c : o === a ? 0 : !o ^ c < 0 ? 1 : -1; if (!o[0] || !a[0])
    return o[0] ? c : a[0] ? -d : 0; if (c !== d)
    return c; if (s.e !== e.e)
    return s.e > e.e ^ c < 0 ? 1 : -1; for (r = o.length, i = a.length, t = 0, n = r < i ? r : i; t < n; ++t)
    if (o[t] !== a[t])
        return o[t] > a[t] ^ c < 0 ? 1 : -1; return r === i ? 0 : r > i ^ c < 0 ? 1 : -1; };
pe.cosine = pe.cos = function () { var e, t, n = this, r = n.constructor; return n.d ? n.d[0] ? (e = r.precision, t = r.rounding, r.precision = e + Math.max(n.e, n.sd()) + Me, r.rounding = 1, n = _w(r, af(r, n)), r.precision = e, r.rounding = t, De(bn == 2 || bn == 3 ? n.neg() : n, e, t, !0)) : new r(1) : new r(NaN); };
pe.cubeRoot = pe.cbrt = function () { var e, t, n, r, i, s, o, a, c, d, f = this, p = f.constructor; if (!f.isFinite() || f.isZero())
    return new p(f); for (Ue = !1, s = f.s * vt(f.s * f, 1 / 3), !s || Math.abs(s) == 1 / 0 ? (n = xt(f.d), e = f.e, (s = (e - n.length + 1) % 3) && (n += s == 1 || s == -2 ? "0" : "00"), s = vt(n, 1 / 3), e = Ot((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), s == 1 / 0 ? n = "5e" + e : (n = s.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), r = new p(n), r.s = f.s) : r = new p(s.toString()), o = (e = p.precision) + 3;;)
    if (a = r, c = a.times(a).times(a), d = c.plus(f), r = Qe(d.plus(f).times(a), d.plus(c), o + 2, 1), xt(a.d).slice(0, o) === (n = xt(r.d)).slice(0, o))
        if (n = n.slice(o - 3, o + 1), n == "9999" || !i && n == "4999") {
            if (!i && (De(a, e + 1, 0), a.times(a).times(a).eq(f))) {
                r = a;
                break;
            }
            o += 4, i = 1;
        }
        else {
            (!+n || !+n.slice(1) && n.charAt(0) == "5") && (De(r, e + 1, 1), t = !r.times(r).times(r).eq(f));
            break;
        } return Ue = !0, De(r, e, p.rounding, t); };
pe.decimalPlaces = pe.dp = function () { var e, t = this.d, n = NaN; if (t) {
    if (e = t.length - 1, n = (e - Ot(this.e / Me)) * Me, e = t[e], e)
        for (; e % 10 == 0; e /= 10)
            n--;
    n < 0 && (n = 0);
} return n; };
pe.dividedBy = pe.div = function (e) { return Qe(this, new this.constructor(e)); };
pe.dividedToIntegerBy = pe.divToInt = function (e) { var t = this, n = t.constructor; return De(Qe(t, new n(e), 0, 1, 1), n.precision, n.rounding); };
pe.equals = pe.eq = function (e) { return this.cmp(e) === 0; };
pe.floor = function () { return De(new this.constructor(this), this.e + 1, 3); };
pe.greaterThan = pe.gt = function (e) { return this.cmp(e) > 0; };
pe.greaterThanOrEqualTo = pe.gte = function (e) { var t = this.cmp(e); return t == 1 || t === 0; };
pe.hyperbolicCosine = pe.cosh = function () { var e, t, n, r, i, s = this, o = s.constructor, a = new o(1); if (!s.isFinite())
    return new o(s.s ? 1 / 0 : NaN); if (s.isZero())
    return a; n = o.precision, r = o.rounding, o.precision = n + Math.max(s.e, s.sd()) + 4, o.rounding = 1, i = s.d.length, i < 32 ? (e = Math.ceil(i / 3), t = (1 / Ds(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), s = xr(o, 1, s.times(t), new o(1), !0); for (var c, d = e, f = new o(8); d--;)
    c = s.times(s), s = a.minus(c.times(f.minus(c.times(f)))); return De(s, o.precision = n, o.rounding = r, !0); };
pe.hyperbolicSine = pe.sinh = function () { var e, t, n, r, i = this, s = i.constructor; if (!i.isFinite() || i.isZero())
    return new s(i); if (t = s.precision, n = s.rounding, s.precision = t + Math.max(i.e, i.sd()) + 4, s.rounding = 1, r = i.d.length, r < 3)
    i = xr(s, 2, i, i, !0);
else {
    e = 1.4 * Math.sqrt(r), e = e > 16 ? 16 : e | 0, i = i.times(1 / Ds(5, e)), i = xr(s, 2, i, i, !0);
    for (var o, a = new s(5), c = new s(16), d = new s(20); e--;)
        o = i.times(i), i = i.times(a.plus(o.times(c.times(o).plus(d))));
} return s.precision = t, s.rounding = n, De(i, t, n, !0); };
pe.hyperbolicTangent = pe.tanh = function () { var e, t, n = this, r = n.constructor; return n.isFinite() ? n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + 7, r.rounding = 1, Qe(n.sinh(), n.cosh(), r.precision = e, r.rounding = t)) : new r(n.s); };
pe.inverseCosine = pe.acos = function () { var e = this, t = e.constructor, n = e.abs().cmp(1), r = t.precision, i = t.rounding; return n !== -1 ? n === 0 ? e.isNeg() ? un(t, r, i) : new t(0) : new t(NaN) : e.isZero() ? un(t, r + 4, i).times(.5) : (t.precision = r + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = r, t.rounding = i, e.times(2)); };
pe.inverseHyperbolicCosine = pe.acosh = function () { var e, t, n = this, r = n.constructor; return n.lte(1) ? new r(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = r.precision, t = r.rounding, r.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, r.rounding = 1, Ue = !1, n = n.times(n).minus(1).sqrt().plus(n), Ue = !0, r.precision = e, r.rounding = t, n.ln()) : new r(n); };
pe.inverseHyperbolicSine = pe.asinh = function () { var e, t, n = this, r = n.constructor; return !n.isFinite() || n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, r.rounding = 1, Ue = !1, n = n.times(n).plus(1).sqrt().plus(n), Ue = !0, r.precision = e, r.rounding = t, n.ln()); };
pe.inverseHyperbolicTangent = pe.atanh = function () { var e, t, n, r, i = this, s = i.constructor; return i.isFinite() ? i.e >= 0 ? new s(i.abs().eq(1) ? i.s / 0 : i.isZero() ? i : NaN) : (e = s.precision, t = s.rounding, r = i.sd(), Math.max(r, e) < 2 * -i.e - 1 ? De(new s(i), e, t, !0) : (s.precision = n = r - i.e, i = Qe(i.plus(1), new s(1).minus(i), n + e, 1), s.precision = e + 4, s.rounding = 1, i = i.ln(), s.precision = e, s.rounding = t, i.times(.5))) : new s(NaN); };
pe.inverseSine = pe.asin = function () { var e, t, n, r, i = this, s = i.constructor; return i.isZero() ? new s(i) : (t = i.abs().cmp(1), n = s.precision, r = s.rounding, t !== -1 ? t === 0 ? (e = un(s, n + 4, r).times(.5), e.s = i.s, e) : new s(NaN) : (s.precision = n + 6, s.rounding = 1, i = i.div(new s(1).minus(i.times(i)).sqrt().plus(1)).atan(), s.precision = n, s.rounding = r, i.times(2))); };
pe.inverseTangent = pe.atan = function () { var e, t, n, r, i, s, o, a, c, d = this, f = d.constructor, p = f.precision, g = f.rounding; if (d.isFinite()) {
    if (d.isZero())
        return new f(d);
    if (d.abs().eq(1) && p + 4 <= da)
        return o = un(f, p + 4, g).times(.25), o.s = d.s, o;
}
else {
    if (!d.s)
        return new f(NaN);
    if (p + 4 <= da)
        return o = un(f, p + 4, g).times(.5), o.s = d.s, o;
} for (f.precision = a = p + 10, f.rounding = 1, n = Math.min(28, a / Me + 2 | 0), e = n; e; --e)
    d = d.div(d.times(d).plus(1).sqrt().plus(1)); for (Ue = !1, t = Math.ceil(a / Me), r = 1, c = d.times(d), o = new f(d), i = d; e !== -1;)
    if (i = i.times(c), s = o.minus(i.div(r += 2)), i = i.times(c), o = s.plus(i.div(r += 2)), o.d[t] !== void 0)
        for (e = t; o.d[e] === s.d[e] && e--;)
            ; return n && (o = o.times(2 << n - 1)), Ue = !0, De(o, f.precision = p, f.rounding = g, !0); };
pe.isFinite = function () { return !!this.d; };
pe.isInteger = pe.isInt = function () { return !!this.d && Ot(this.e / Me) > this.d.length - 2; };
pe.isNaN = function () { return !this.s; };
pe.isNegative = pe.isNeg = function () { return this.s < 0; };
pe.isPositive = pe.isPos = function () { return this.s > 0; };
pe.isZero = function () { return !!this.d && this.d[0] === 0; };
pe.lessThan = pe.lt = function (e) { return this.cmp(e) < 0; };
pe.lessThanOrEqualTo = pe.lte = function (e) { return this.cmp(e) < 1; };
pe.logarithm = pe.log = function (e) { var t, n, r, i, s, o, a, c, d = this, f = d.constructor, p = f.precision, g = f.rounding, m = 5; if (e == null)
    e = new f(10), t = !0;
else {
    if (e = new f(e), n = e.d, e.s < 0 || !n || !n[0] || e.eq(1))
        return new f(NaN);
    t = e.eq(10);
} if (n = d.d, d.s < 0 || !n || !n[0] || d.eq(1))
    return new f(n && !n[0] ? -1 / 0 : d.s != 1 ? NaN : n ? 0 : 1 / 0); if (t)
    if (n.length > 1)
        s = !0;
    else {
        for (i = n[0]; i % 10 === 0;)
            i /= 10;
        s = i !== 1;
    } if (Ue = !1, a = p + m, o = $n(d, a), r = t ? ws(f, a + 10) : $n(e, a), c = Qe(o, r, a, 1), ri(c.d, i = p, g))
    do
        if (a += 10, o = $n(d, a), r = t ? ws(f, a + 10) : $n(e, a), c = Qe(o, r, a, 1), !s) {
            +xt(c.d).slice(i + 1, i + 15) + 1 == 1e14 && (c = De(c, p + 1, 0));
            break;
        }
    while (ri(c.d, i += 10, g)); return Ue = !0, De(c, p, g); };
pe.minus = pe.sub = function (e) { var t, n, r, i, s, o, a, c, d, f, p, g, m = this, b = m.constructor; if (e = new b(e), !m.d || !e.d)
    return !m.s || !e.s ? e = new b(NaN) : m.d ? e.s = -e.s : e = new b(e.d || m.s !== e.s ? m : NaN), e; if (m.s != e.s)
    return e.s = -e.s, m.plus(e); if (d = m.d, g = e.d, a = b.precision, c = b.rounding, !d[0] || !g[0]) {
    if (g[0])
        e.s = -e.s;
    else if (d[0])
        e = new b(m);
    else
        return new b(c === 3 ? -0 : 0);
    return Ue ? De(e, a, c) : e;
} if (n = Ot(e.e / Me), f = Ot(m.e / Me), d = d.slice(), s = f - n, s) {
    for (p = s < 0, p ? (t = d, s = -s, o = g.length) : (t = g, n = f, o = d.length), r = Math.max(Math.ceil(a / Me), o) + 2, s > r && (s = r, t.length = 1), t.reverse(), r = s; r--;)
        t.push(0);
    t.reverse();
}
else {
    for (r = d.length, o = g.length, p = r < o, p && (o = r), r = 0; r < o; r++)
        if (d[r] != g[r]) {
            p = d[r] < g[r];
            break;
        }
    s = 0;
} for (p && (t = d, d = g, g = t, e.s = -e.s), o = d.length, r = g.length - o; r > 0; --r)
    d[o++] = 0; for (r = g.length; r > s;) {
    if (d[--r] < g[r]) {
        for (i = r; i && d[--i] === 0;)
            d[i] = sn - 1;
        --d[i], d[r] += sn;
    }
    d[r] -= g[r];
} for (; d[--o] === 0;)
    d.pop(); for (; d[0] === 0; d.shift())
    --n; return d[0] ? (e.d = d, e.e = Ps(d, n), Ue ? De(e, a, c) : e) : new b(c === 3 ? -0 : 0); };
pe.modulo = pe.mod = function (e) { var t, n = this, r = n.constructor; return e = new r(e), !n.d || !e.s || e.d && !e.d[0] ? new r(NaN) : !e.d || n.d && !n.d[0] ? De(new r(n), r.precision, r.rounding) : (Ue = !1, r.modulo == 9 ? (t = Qe(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = Qe(n, e, 0, r.modulo, 1), t = t.times(e), Ue = !0, n.minus(t)); };
pe.naturalExponential = pe.exp = function () { return fa(this); };
pe.naturalLogarithm = pe.ln = function () { return $n(this); };
pe.negated = pe.neg = function () { var e = new this.constructor(this); return e.s = -e.s, De(e); };
pe.plus = pe.add = function (e) { var t, n, r, i, s, o, a, c, d, f, p = this, g = p.constructor; if (e = new g(e), !p.d || !e.d)
    return !p.s || !e.s ? e = new g(NaN) : p.d || (e = new g(e.d || p.s === e.s ? p : NaN)), e; if (p.s != e.s)
    return e.s = -e.s, p.minus(e); if (d = p.d, f = e.d, a = g.precision, c = g.rounding, !d[0] || !f[0])
    return f[0] || (e = new g(p)), Ue ? De(e, a, c) : e; if (s = Ot(p.e / Me), r = Ot(e.e / Me), d = d.slice(), i = s - r, i) {
    for (i < 0 ? (n = d, i = -i, o = f.length) : (n = f, r = s, o = d.length), s = Math.ceil(a / Me), o = s > o ? s + 1 : o + 1, i > o && (i = o, n.length = 1), n.reverse(); i--;)
        n.push(0);
    n.reverse();
} for (o = d.length, i = f.length, o - i < 0 && (i = o, n = f, f = d, d = n), t = 0; i;)
    t = (d[--i] = d[i] + f[i] + t) / sn | 0, d[i] %= sn; for (t && (d.unshift(t), ++r), o = d.length; d[--o] == 0;)
    d.pop(); return e.d = d, e.e = Ps(d, r), Ue ? De(e, a, c) : e; };
pe.precision = pe.sd = function (e) { var t, n = this; if (e !== void 0 && e !== !!e && e !== 1 && e !== 0)
    throw Error(jn + e); return n.d ? (t = nf(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t; };
pe.round = function () { var e = this, t = e.constructor; return De(new t(e), e.e + 1, t.rounding); };
pe.sine = pe.sin = function () { var e, t, n = this, r = n.constructor; return n.isFinite() ? n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + Math.max(n.e, n.sd()) + Me, r.rounding = 1, n = ww(r, af(r, n)), r.precision = e, r.rounding = t, De(bn > 2 ? n.neg() : n, e, t, !0)) : new r(NaN); };
pe.squareRoot = pe.sqrt = function () { var e, t, n, r, i, s, o = this, a = o.d, c = o.e, d = o.s, f = o.constructor; if (d !== 1 || !a || !a[0])
    return new f(!d || d < 0 && (!a || a[0]) ? NaN : a ? o : 1 / 0); for (Ue = !1, d = Math.sqrt(+o), d == 0 || d == 1 / 0 ? (t = xt(a), (t.length + c) % 2 == 0 && (t += "0"), d = Math.sqrt(t), c = Ot((c + 1) / 2) - (c < 0 || c % 2), d == 1 / 0 ? t = "5e" + c : (t = d.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + c), r = new f(t)) : r = new f(d.toString()), n = (c = f.precision) + 3;;)
    if (s = r, r = s.plus(Qe(o, s, n + 2, 1)).times(.5), xt(s.d).slice(0, n) === (t = xt(r.d)).slice(0, n))
        if (t = t.slice(n - 3, n + 1), t == "9999" || !i && t == "4999") {
            if (!i && (De(s, c + 1, 0), s.times(s).eq(o))) {
                r = s;
                break;
            }
            n += 4, i = 1;
        }
        else {
            (!+t || !+t.slice(1) && t.charAt(0) == "5") && (De(r, c + 1, 1), e = !r.times(r).eq(o));
            break;
        } return Ue = !0, De(r, c, f.rounding, e); };
pe.tangent = pe.tan = function () { var e, t, n = this, r = n.constructor; return n.isFinite() ? n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + 10, r.rounding = 1, n = n.sin(), n.s = 1, n = Qe(n, new r(1).minus(n.times(n)).sqrt(), e + 10, 0), r.precision = e, r.rounding = t, De(bn == 2 || bn == 4 ? n.neg() : n, e, t, !0)) : new r(NaN); };
pe.times = pe.mul = function (e) { var t, n, r, i, s, o, a, c, d, f = this, p = f.constructor, g = f.d, m = (e = new p(e)).d; if (e.s *= f.s, !g || !g[0] || !m || !m[0])
    return new p(!e.s || g && !g[0] && !m || m && !m[0] && !g ? NaN : !g || !m ? e.s / 0 : e.s * 0); for (n = Ot(f.e / Me) + Ot(e.e / Me), c = g.length, d = m.length, c < d && (s = g, g = m, m = s, o = c, c = d, d = o), s = [], o = c + d, r = o; r--;)
    s.push(0); for (r = d; --r >= 0;) {
    for (t = 0, i = c + r; i > r;)
        a = s[i] + m[r] * g[i - r - 1] + t, s[i--] = a % sn | 0, t = a / sn | 0;
    s[i] = (s[i] + t) % sn | 0;
} for (; !s[--o];)
    s.pop(); return t ? ++n : s.shift(), e.d = s, e.e = Ps(s, n), Ue ? De(e, p.precision, p.rounding) : e; };
pe.toBinary = function (e, t) { return Za(this, 2, e, t); };
pe.toDecimalPlaces = pe.toDP = function (e, t) { var n = this, r = n.constructor; return n = new r(n), e === void 0 ? n : (Nt(e, 0, Ln), t === void 0 ? t = r.rounding : Nt(t, 0, 8), De(n, e + n.e + 1, t)); };
pe.toExponential = function (e, t) { var n, r = this, i = r.constructor; return e === void 0 ? n = fn(r, !0) : (Nt(e, 0, Ln), t === void 0 ? t = i.rounding : Nt(t, 0, 8), r = De(new i(r), e + 1, t), n = fn(r, !0, e + 1)), r.isNeg() && !r.isZero() ? "-" + n : n; };
pe.toFixed = function (e, t) { var n, r, i = this, s = i.constructor; return e === void 0 ? n = fn(i) : (Nt(e, 0, Ln), t === void 0 ? t = s.rounding : Nt(t, 0, 8), r = De(new s(i), e + i.e + 1, t), n = fn(r, !1, e + r.e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n; };
pe.toFraction = function (e) { var t, n, r, i, s, o, a, c, d, f, p, g, m = this, b = m.d, y = m.constructor; if (!b)
    return new y(m); if (d = n = new y(1), r = c = new y(0), t = new y(r), s = t.e = nf(b) - m.e - 1, o = s % Me, t.d[0] = vt(10, o < 0 ? Me + o : o), e == null)
    e = s > 0 ? t : d;
else {
    if (a = new y(e), !a.isInt() || a.lt(d))
        throw Error(jn + a);
    e = a.gt(t) ? s > 0 ? t : d : a;
} for (Ue = !1, a = new y(xt(b)), f = y.precision, y.precision = s = b.length * Me * 2; p = Qe(a, t, 0, 1, 1), i = n.plus(p.times(r)), i.cmp(e) != 1;)
    n = r, r = i, i = d, d = c.plus(p.times(i)), c = i, i = t, t = a.minus(p.times(i)), a = i; return i = Qe(e.minus(n), r, 0, 1, 1), c = c.plus(i.times(d)), n = n.plus(i.times(r)), c.s = d.s = m.s, g = Qe(d, r, s, 1).minus(m).abs().cmp(Qe(c, n, s, 1).minus(m).abs()) < 1 ? [d, r] : [c, n], y.precision = f, Ue = !0, g; };
pe.toHexadecimal = pe.toHex = function (e, t) { return Za(this, 16, e, t); };
pe.toNearest = function (e, t) { var n = this, r = n.constructor; if (n = new r(n), e == null) {
    if (!n.d)
        return n;
    e = new r(1), t = r.rounding;
}
else {
    if (e = new r(e), t === void 0 ? t = r.rounding : Nt(t, 0, 8), !n.d)
        return e.s ? n : e;
    if (!e.d)
        return e.s && (e.s = n.s), e;
} return e.d[0] ? (Ue = !1, n = Qe(n, e, 0, t, 1).times(e), Ue = !0, De(n)) : (e.s = n.s, n = e), n; };
pe.toNumber = function () { return +this; };
pe.toOctal = function (e, t) { return Za(this, 8, e, t); };
pe.toPower = pe.pow = function (e) { var t, n, r, i, s, o, a = this, c = a.constructor, d = +(e = new c(e)); if (!a.d || !e.d || !a.d[0] || !e.d[0])
    return new c(vt(+a, d)); if (a = new c(a), a.eq(1))
    return a; if (r = c.precision, s = c.rounding, e.eq(1))
    return De(a, r, s); if (t = Ot(e.e / Me), t >= e.d.length - 1 && (n = d < 0 ? -d : d) <= vw)
    return i = rf(c, a, n, r), e.s < 0 ? new c(1).div(i) : De(i, r, s); if (o = a.s, o < 0) {
    if (t < e.d.length - 1)
        return new c(NaN);
    if ((e.d[t] & 1) == 0 && (o = 1), a.e == 0 && a.d[0] == 1 && a.d.length == 1)
        return a.s = o, a;
} return n = vt(+a, d), t = n == 0 || !isFinite(n) ? Ot(d * (Math.log("0." + xt(a.d)) / Math.LN10 + a.e + 1)) : new c(n + "").e, t > c.maxE + 1 || t < c.minE - 1 ? new c(t > 0 ? o / 0 : 0) : (Ue = !1, c.rounding = a.s = 1, n = Math.min(12, (t + "").length), i = fa(e.times($n(a, r + n)), r), i.d && (i = De(i, r + 5, 1), ri(i.d, r, s) && (t = r + 10, i = De(fa(e.times($n(a, t + n)), t), t + 5, 1), +xt(i.d).slice(r + 1, r + 15) + 1 == 1e14 && (i = De(i, r + 1, 0)))), i.s = o, Ue = !0, c.rounding = s, De(i, r, s)); };
pe.toPrecision = function (e, t) { var n, r = this, i = r.constructor; return e === void 0 ? n = fn(r, r.e <= i.toExpNeg || r.e >= i.toExpPos) : (Nt(e, 1, Ln), t === void 0 ? t = i.rounding : Nt(t, 0, 8), r = De(new i(r), e, t), n = fn(r, e <= r.e || r.e <= i.toExpNeg, e)), r.isNeg() && !r.isZero() ? "-" + n : n; };
pe.toSignificantDigits = pe.toSD = function (e, t) { var n = this, r = n.constructor; return e === void 0 ? (e = r.precision, t = r.rounding) : (Nt(e, 1, Ln), t === void 0 ? t = r.rounding : Nt(t, 0, 8)), De(new r(n), e, t); };
pe.toString = function () { var e = this, t = e.constructor, n = fn(e, e.e <= t.toExpNeg || e.e >= t.toExpPos); return e.isNeg() && !e.isZero() ? "-" + n : n; };
pe.truncated = pe.trunc = function () { return De(new this.constructor(this), this.e + 1, 1); };
pe.valueOf = pe.toJSON = function () { var e = this, t = e.constructor, n = fn(e, e.e <= t.toExpNeg || e.e >= t.toExpPos); return e.isNeg() ? "-" + n : n; };
function xt(e) { var t, n, r, i = e.length - 1, s = "", o = e[0]; if (i > 0) {
    for (s += o, t = 1; t < i; t++)
        r = e[t] + "", n = Me - r.length, n && (s += Pn(n)), s += r;
    o = e[t], r = o + "", n = Me - r.length, n && (s += Pn(n));
}
else if (o === 0)
    return "0"; for (; o % 10 === 0;)
    o /= 10; return s + o; }
function Nt(e, t, n) { if (e !== ~~e || e < t || e > n)
    throw Error(jn + e); }
function ri(e, t, n, r) { var i, s, o, a; for (s = e[0]; s >= 10; s /= 10)
    --t; return --t < 0 ? (t += Me, i = 0) : (i = Math.ceil((t + 1) / Me), t %= Me), s = vt(10, Me - t), a = e[i] % s | 0, r == null ? t < 3 ? (t == 0 ? a = a / 100 | 0 : t == 1 && (a = a / 10 | 0), o = n < 4 && a == 99999 || n > 3 && a == 49999 || a == 5e4 || a == 0) : o = (n < 4 && a + 1 == s || n > 3 && a + 1 == s / 2) && (e[i + 1] / s / 100 | 0) == vt(10, t - 2) - 1 || (a == s / 2 || a == 0) && (e[i + 1] / s / 100 | 0) == 0 : t < 4 ? (t == 0 ? a = a / 1e3 | 0 : t == 1 ? a = a / 100 | 0 : t == 2 && (a = a / 10 | 0), o = (r || n < 4) && a == 9999 || !r && n > 3 && a == 4999) : o = ((r || n < 4) && a + 1 == s || !r && n > 3 && a + 1 == s / 2) && (e[i + 1] / s / 1e3 | 0) == vt(10, t - 3) - 1, o; }
function Xi(e, t, n) { for (var r, i = [0], s, o = 0, a = e.length; o < a;) {
    for (s = i.length; s--;)
        i[s] *= t;
    for (i[0] += ua.indexOf(e.charAt(o++)), r = 0; r < i.length; r++)
        i[r] > n - 1 && (i[r + 1] === void 0 && (i[r + 1] = 0), i[r + 1] += i[r] / n | 0, i[r] %= n);
} return i.reverse(); }
function _w(e, t) { var n, r, i; if (t.isZero())
    return t; r = t.d.length, r < 32 ? (n = Math.ceil(r / 3), i = (1 / Ds(4, n)).toString()) : (n = 16, i = "2.3283064365386962890625e-10"), e.precision += n, t = xr(e, 1, t.times(i), new e(1)); for (var s = n; s--;) {
    var o = t.times(t);
    t = o.times(o).minus(o).times(8).plus(1);
} return e.precision -= n, t; }
var Qe = (function () { function e(r, i, s) { var o, a = 0, c = r.length; for (r = r.slice(); c--;)
    o = r[c] * i + a, r[c] = o % s | 0, a = o / s | 0; return a && r.unshift(a), r; } function t(r, i, s, o) { var a, c; if (s != o)
    c = s > o ? 1 : -1;
else
    for (a = c = 0; a < s; a++)
        if (r[a] != i[a]) {
            c = r[a] > i[a] ? 1 : -1;
            break;
        } return c; } function n(r, i, s, o) { for (var a = 0; s--;)
    r[s] -= a, a = r[s] < i[s] ? 1 : 0, r[s] = a * o + r[s] - i[s]; for (; !r[0] && r.length > 1;)
    r.shift(); } return function (r, i, s, o, a, c) { var d, f, p, g, m, b, y, w, _, k, S, C, T, D, L, W, j, M, Y, N, H = r.constructor, O = r.s == i.s ? 1 : -1, V = r.d, me = i.d; if (!V || !V[0] || !me || !me[0])
    return new H(!r.s || !i.s || (V ? me && V[0] == me[0] : !me) ? NaN : V && V[0] == 0 || !me ? O * 0 : O / 0); for (c ? (m = 1, f = r.e - i.e) : (c = sn, m = Me, f = Ot(r.e / m) - Ot(i.e / m)), Y = me.length, j = V.length, _ = new H(O), k = _.d = [], p = 0; me[p] == (V[p] || 0); p++)
    ; if (me[p] > (V[p] || 0) && f--, s == null ? (D = s = H.precision, o = H.rounding) : a ? D = s + (r.e - i.e) + 1 : D = s, D < 0)
    k.push(1), b = !0;
else {
    if (D = D / m + 2 | 0, p = 0, Y == 1) {
        for (g = 0, me = me[0], D++; (p < j || g) && D--; p++)
            L = g * c + (V[p] || 0), k[p] = L / me | 0, g = L % me | 0;
        b = g || p < j;
    }
    else {
        for (g = c / (me[0] + 1) | 0, g > 1 && (me = e(me, g, c), V = e(V, g, c), Y = me.length, j = V.length), W = Y, S = V.slice(0, Y), C = S.length; C < Y;)
            S[C++] = 0;
        N = me.slice(), N.unshift(0), M = me[0], me[1] >= c / 2 && ++M;
        do
            g = 0, d = t(me, S, Y, C), d < 0 ? (T = S[0], Y != C && (T = T * c + (S[1] || 0)), g = T / M | 0, g > 1 ? (g >= c && (g = c - 1), y = e(me, g, c), w = y.length, C = S.length, d = t(y, S, w, C), d == 1 && (g--, n(y, Y < w ? N : me, w, c))) : (g == 0 && (d = g = 1), y = me.slice()), w = y.length, w < C && y.unshift(0), n(S, y, C, c), d == -1 && (C = S.length, d = t(me, S, Y, C), d < 1 && (g++, n(S, Y < C ? N : me, C, c))), C = S.length) : d === 0 && (g++, S = [0]), k[p++] = g, d && S[0] ? S[C++] = V[W] || 0 : (S = [V[W]], C = 1);
        while ((W++ < j || S[0] !== void 0) && D--);
        b = S[0] !== void 0;
    }
    k[0] || k.shift();
} if (m == 1)
    _.e = f, Jd = b;
else {
    for (p = 1, g = k[0]; g >= 10; g /= 10)
        p++;
    _.e = p + f * m - 1, De(_, a ? s + _.e + 1 : s, o, b);
} return _; }; })();
function De(e, t, n, r) { var i, s, o, a, c, d, f, p, g, m = e.constructor; e: if (t != null) {
    if (p = e.d, !p)
        return e;
    for (i = 1, a = p[0]; a >= 10; a /= 10)
        i++;
    if (s = t - i, s < 0)
        s += Me, o = t, f = p[g = 0], c = f / vt(10, i - o - 1) % 10 | 0;
    else if (g = Math.ceil((s + 1) / Me), a = p.length, g >= a)
        if (r) {
            for (; a++ <= g;)
                p.push(0);
            f = c = 0, i = 1, s %= Me, o = s - Me + 1;
        }
        else
            break e;
    else {
        for (f = a = p[g], i = 1; a >= 10; a /= 10)
            i++;
        s %= Me, o = s - Me + i, c = o < 0 ? 0 : f / vt(10, i - o - 1) % 10 | 0;
    }
    if (r = r || t < 0 || p[g + 1] !== void 0 || (o < 0 ? f : f % vt(10, i - o - 1)), d = n < 4 ? (c || r) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : c > 5 || c == 5 && (n == 4 || r || n == 6 && (s > 0 ? o > 0 ? f / vt(10, i - o) : 0 : p[g - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !p[0])
        return p.length = 0, d ? (t -= e.e + 1, p[0] = vt(10, (Me - t % Me) % Me), e.e = -t || 0) : p[0] = e.e = 0, e;
    if (s == 0 ? (p.length = g, a = 1, g--) : (p.length = g + 1, a = vt(10, Me - s), p[g] = o > 0 ? (f / vt(10, i - o) % vt(10, o) | 0) * a : 0), d)
        for (;;)
            if (g == 0) {
                for (s = 1, o = p[0]; o >= 10; o /= 10)
                    s++;
                for (o = p[0] += a, a = 1; o >= 10; o /= 10)
                    a++;
                s != a && (e.e++, p[0] == sn && (p[0] = 1));
                break;
            }
            else {
                if (p[g] += a, p[g] != sn)
                    break;
                p[g--] = 0, a = 1;
            }
    for (s = p.length; p[--s] === 0;)
        p.pop();
} return Ue && (e.e > m.maxE ? (e.d = null, e.e = NaN) : e.e < m.minE && (e.e = 0, e.d = [0])), e; }
function fn(e, t, n) { if (!e.isFinite())
    return of(e); var r, i = e.e, s = xt(e.d), o = s.length; return t ? (n && (r = n - o) > 0 ? s = s.charAt(0) + "." + s.slice(1) + Pn(r) : o > 1 && (s = s.charAt(0) + "." + s.slice(1)), s = s + (e.e < 0 ? "e" : "e+") + e.e) : i < 0 ? (s = "0." + Pn(-i - 1) + s, n && (r = n - o) > 0 && (s += Pn(r))) : i >= o ? (s += Pn(i + 1 - o), n && (r = n - i - 1) > 0 && (s = s + "." + Pn(r))) : ((r = i + 1) < o && (s = s.slice(0, r) + "." + s.slice(r)), n && (r = n - o) > 0 && (i + 1 === o && (s += "."), s += Pn(r))), s; }
function Ps(e, t) { var n = e[0]; for (t *= Me; n >= 10; n /= 10)
    t++; return t; }
function ws(e, t, n) { if (t > yw)
    throw Ue = !0, n && (e.precision = n), Error(Xd); return De(new e(_s), t, 1, !0); }
function un(e, t, n) { if (t > da)
    throw Error(Xd); return De(new e(bs), t, n, !0); }
function nf(e) { var t = e.length - 1, n = t * Me + 1; if (t = e[t], t) {
    for (; t % 10 == 0; t /= 10)
        n--;
    for (t = e[0]; t >= 10; t /= 10)
        n++;
} return n; }
function Pn(e) { for (var t = ""; e--;)
    t += "0"; return t; }
function rf(e, t, n, r) { var i, s = new e(1), o = Math.ceil(r / Me + 4); for (Ue = !1;;) {
    if (n % 2 && (s = s.times(t), qu(s.d, o) && (i = !0)), n = Ot(n / 2), n === 0) {
        n = s.d.length - 1, i && s.d[n] === 0 && ++s.d[n];
        break;
    }
    t = t.times(t), qu(t.d, o);
} return Ue = !0, s; }
function Gu(e) { return e.d[e.d.length - 1] & 1; }
function sf(e, t, n) { for (var r, i, s = new e(t[0]), o = 0; ++o < t.length;) {
    if (i = new e(t[o]), !i.s) {
        s = i;
        break;
    }
    r = s.cmp(i), (r === n || r === 0 && s.s === n) && (s = i);
} return s; }
function fa(e, t) { var n, r, i, s, o, a, c, d = 0, f = 0, p = 0, g = e.constructor, m = g.rounding, b = g.precision; if (!e.d || !e.d[0] || e.e > 17)
    return new g(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN); for (t == null ? (Ue = !1, c = b) : c = t, a = new g(.03125); e.e > -2;)
    e = e.times(a), p += 5; for (r = Math.log(vt(2, p)) / Math.LN10 * 2 + 5 | 0, c += r, n = s = o = new g(1), g.precision = c;;) {
    if (s = De(s.times(e), c, 1), n = n.times(++f), a = o.plus(Qe(s, n, c, 1)), xt(a.d).slice(0, c) === xt(o.d).slice(0, c)) {
        for (i = p; i--;)
            o = De(o.times(o), c, 1);
        if (t == null)
            if (d < 3 && ri(o.d, c - r, m, d))
                g.precision = c += 10, n = s = a = new g(1), f = 0, d++;
            else
                return De(o, g.precision = b, m, Ue = !0);
        else
            return g.precision = b, o;
    }
    o = a;
} }
function $n(e, t) { var n, r, i, s, o, a, c, d, f, p, g, m = 1, b = 10, y = e, w = y.d, _ = y.constructor, k = _.rounding, S = _.precision; if (y.s < 0 || !w || !w[0] || !y.e && w[0] == 1 && w.length == 1)
    return new _(w && !w[0] ? -1 / 0 : y.s != 1 ? NaN : w ? 0 : y); if (t == null ? (Ue = !1, f = S) : f = t, _.precision = f += b, n = xt(w), r = n.charAt(0), Math.abs(s = y.e) < 15e14) {
    for (; r < 7 && r != 1 || r == 1 && n.charAt(1) > 3;)
        y = y.times(e), n = xt(y.d), r = n.charAt(0), m++;
    s = y.e, r > 1 ? (y = new _("0." + n), s++) : y = new _(r + "." + n.slice(1));
}
else
    return d = ws(_, f + 2, S).times(s + ""), y = $n(new _(r + "." + n.slice(1)), f - b).plus(d), _.precision = S, t == null ? De(y, S, k, Ue = !0) : y; for (p = y, c = o = y = Qe(y.minus(1), y.plus(1), f, 1), g = De(y.times(y), f, 1), i = 3;;) {
    if (o = De(o.times(g), f, 1), d = c.plus(Qe(o, new _(i), f, 1)), xt(d.d).slice(0, f) === xt(c.d).slice(0, f))
        if (c = c.times(2), s !== 0 && (c = c.plus(ws(_, f + 2, S).times(s + ""))), c = Qe(c, new _(m), f, 1), t == null)
            if (ri(c.d, f - b, k, a))
                _.precision = f += b, d = o = y = Qe(p.minus(1), p.plus(1), f, 1), g = De(y.times(y), f, 1), i = a = 1;
            else
                return De(c, _.precision = S, k, Ue = !0);
        else
            return _.precision = S, c;
    c = d, i += 2;
} }
function of(e) { return String(e.s * e.s / 0); }
function Qi(e, t) { var n, r, i; for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (r = t.search(/e/i)) > 0 ? (n < 0 && (n = r), n += +t.slice(r + 1), t = t.substring(0, r)) : n < 0 && (n = t.length), r = 0; t.charCodeAt(r) === 48; r++)
    ; for (i = t.length; t.charCodeAt(i - 1) === 48; --i)
    ; if (t = t.slice(r, i), t) {
    if (i -= r, e.e = n = n - r - 1, e.d = [], r = (n + 1) % Me, n < 0 && (r += Me), r < i) {
        for (r && e.d.push(+t.slice(0, r)), i -= Me; r < i;)
            e.d.push(+t.slice(r, r += Me));
        t = t.slice(r), r = Me - t.length;
    }
    else
        r -= i;
    for (; r--;)
        t += "0";
    e.d.push(+t), Ue && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
}
else
    e.e = 0, e.d = [0]; return e; }
function bw(e, t) { var n, r, i, s, o, a, c, d, f; if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), tf.test(t))
        return Qi(e, t);
}
else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e; if (mw.test(t))
    n = 16, t = t.toLowerCase();
else if (pw.test(t))
    n = 2;
else if (gw.test(t))
    n = 8;
else
    throw Error(jn + t); for (s = t.search(/p/i), s > 0 ? (c = +t.slice(s + 1), t = t.substring(2, s)) : t = t.slice(2), s = t.indexOf("."), o = s >= 0, r = e.constructor, o && (t = t.replace(".", ""), a = t.length, s = a - s, i = rf(r, new r(n), s, s * 2)), d = Xi(t, n, sn), f = d.length - 1, s = f; d[s] === 0; --s)
    d.pop(); return s < 0 ? new r(e.s * 0) : (e.e = Ps(d, f), e.d = d, Ue = !1, o && (e = Qe(e, i, a * 4)), c && (e = e.times(Math.abs(c) < 54 ? vt(2, c) : Lt.pow(2, c))), Ue = !0, e); }
function ww(e, t) { var n, r = t.d.length; if (r < 3)
    return t.isZero() ? t : xr(e, 2, t, t); n = 1.4 * Math.sqrt(r), n = n > 16 ? 16 : n | 0, t = t.times(1 / Ds(5, n)), t = xr(e, 2, t, t); for (var i, s = new e(5), o = new e(16), a = new e(20); n--;)
    i = t.times(t), t = t.times(s.plus(i.times(o.times(i).minus(a)))); return t; }
function xr(e, t, n, r, i) { var s, o, a, c, d = e.precision, f = Math.ceil(d / Me); for (Ue = !1, c = n.times(n), a = new e(r);;) {
    if (o = Qe(a.times(c), new e(t++ * t++), d, 1), a = i ? r.plus(o) : r.minus(o), r = Qe(o.times(c), new e(t++ * t++), d, 1), o = a.plus(r), o.d[f] !== void 0) {
        for (s = f; o.d[s] === a.d[s] && s--;)
            ;
        if (s == -1)
            break;
    }
    s = a, a = r, r = o, o = s;
} return Ue = !0, o.d.length = f + 1, o; }
function Ds(e, t) { for (var n = e; --t;)
    n *= e; return n; }
function af(e, t) { var n, r = t.s < 0, i = un(e, e.precision, 1), s = i.times(.5); if (t = t.abs(), t.lte(s))
    return bn = r ? 4 : 1, t; if (n = t.divToInt(i), n.isZero())
    bn = r ? 3 : 2;
else {
    if (t = t.minus(n.times(i)), t.lte(s))
        return bn = Gu(n) ? r ? 2 : 3 : r ? 4 : 1, t;
    bn = Gu(n) ? r ? 1 : 4 : r ? 3 : 2;
} return t.minus(i).abs(); }
function Za(e, t, n, r) { var i, s, o, a, c, d, f, p, g, m = e.constructor, b = n !== void 0; if (b ? (Nt(n, 1, Ln), r === void 0 ? r = m.rounding : Nt(r, 0, 8)) : (n = m.precision, r = m.rounding), !e.isFinite())
    f = of(e);
else {
    for (f = fn(e), o = f.indexOf("."), b ? (i = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : i = t, o >= 0 && (f = f.replace(".", ""), g = new m(1), g.e = f.length - o, g.d = Xi(fn(g), 10, i), g.e = g.d.length), p = Xi(f, 10, i), s = c = p.length; p[--c] == 0;)
        p.pop();
    if (!p[0])
        f = b ? "0p+0" : "0";
    else {
        if (o < 0 ? s-- : (e = new m(e), e.d = p, e.e = s, e = Qe(e, g, n, r, 0, i), p = e.d, s = e.e, d = Jd), o = p[n], a = i / 2, d = d || p[n + 1] !== void 0, d = r < 4 ? (o !== void 0 || d) && (r === 0 || r === (e.s < 0 ? 3 : 2)) : o > a || o === a && (r === 4 || d || r === 6 && p[n - 1] & 1 || r === (e.s < 0 ? 8 : 7)), p.length = n, d)
            for (; ++p[--n] > i - 1;)
                p[n] = 0, n || (++s, p.unshift(1));
        for (c = p.length; !p[c - 1]; --c)
            ;
        for (o = 0, f = ""; o < c; o++)
            f += ua.charAt(p[o]);
        if (b) {
            if (c > 1)
                if (t == 16 || t == 8) {
                    for (o = t == 16 ? 4 : 3, --c; c % o; c++)
                        f += "0";
                    for (p = Xi(f, i, t), c = p.length; !p[c - 1]; --c)
                        ;
                    for (o = 1, f = "1."; o < c; o++)
                        f += ua.charAt(p[o]);
                }
                else
                    f = f.charAt(0) + "." + f.slice(1);
            f = f + (s < 0 ? "p" : "p+") + s;
        }
        else if (s < 0) {
            for (; ++s;)
                f = "0" + f;
            f = "0." + f;
        }
        else if (++s > c)
            for (s -= c; s--;)
                f += "0";
        else
            s < c && (f = f.slice(0, s) + "." + f.slice(s));
    }
    f = (t == 16 ? "0x" : t == 2 ? "0b" : t == 8 ? "0o" : "") + f;
} return e.s < 0 ? "-" + f : f; }
function qu(e, t) { if (e.length > t)
    return e.length = t, !0; }
function kw(e) { return new this(e).abs(); }
function xw(e) { return new this(e).acos(); }
function Sw(e) { return new this(e).acosh(); }
function Iw(e, t) { return new this(e).plus(t); }
function Aw(e) { return new this(e).asin(); }
function Ew(e) { return new this(e).asinh(); }
function Cw(e) { return new this(e).atan(); }
function Ow(e) { return new this(e).atanh(); }
function Rw(e, t) { e = new this(e), t = new this(t); var n, r = this.precision, i = this.rounding, s = r + 4; return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = un(this, s, 1).times(t.s > 0 ? .25 : .75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? un(this, r, i) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = un(this, s, 1).times(.5), n.s = e.s) : t.s < 0 ? (this.precision = s, this.rounding = 1, n = this.atan(Qe(e, t, s, 1)), t = un(this, s, 1), this.precision = r, this.rounding = i, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(Qe(e, t, s, 1)), n; }
function Tw(e) { return new this(e).cbrt(); }
function zw(e) { return De(e = new this(e), e.e + 1, 2); }
function Pw(e, t, n) { return new this(e).clamp(t, n); }
function Dw(e) { if (!e || typeof e != "object")
    throw Error(zs + "Object expected"); var t, n, r, i = e.defaults === !0, s = ["precision", 1, Ln, "rounding", 0, 8, "toExpNeg", -hr, 0, "toExpPos", 0, hr, "maxE", 0, hr, "minE", -hr, 0, "modulo", 0, 9]; for (t = 0; t < s.length; t += 3)
    if (n = s[t], i && (this[n] = la[n]), (r = e[n]) !== void 0)
        if (Ot(r) === r && r >= s[t + 1] && r <= s[t + 2])
            this[n] = r;
        else
            throw Error(jn + n + ": " + r); if (n = "crypto", i && (this[n] = la[n]), (r = e[n]) !== void 0)
    if (r === !0 || r === !1 || r === 0 || r === 1)
        if (r)
            if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
                this[n] = !0;
            else
                throw Error(Qd);
        else
            this[n] = !1;
    else
        throw Error(jn + n + ": " + r); return this; }
function $w(e) { return new this(e).cos(); }
function Nw(e) { return new this(e).cosh(); }
function cf(e) { var t, n, r; function i(s) { var o, a, c, d = this; if (!(d instanceof i))
    return new i(s); if (d.constructor = i, Ju(s)) {
    d.s = s.s, Ue ? !s.d || s.e > i.maxE ? (d.e = NaN, d.d = null) : s.e < i.minE ? (d.e = 0, d.d = [0]) : (d.e = s.e, d.d = s.d.slice()) : (d.e = s.e, d.d = s.d ? s.d.slice() : s.d);
    return;
} if (c = typeof s, c === "number") {
    if (s === 0) {
        d.s = 1 / s < 0 ? -1 : 1, d.e = 0, d.d = [0];
        return;
    }
    if (s < 0 ? (s = -s, d.s = -1) : d.s = 1, s === ~~s && s < 1e7) {
        for (o = 0, a = s; a >= 10; a /= 10)
            o++;
        Ue ? o > i.maxE ? (d.e = NaN, d.d = null) : o < i.minE ? (d.e = 0, d.d = [0]) : (d.e = o, d.d = [s]) : (d.e = o, d.d = [s]);
        return;
    }
    if (s * 0 !== 0) {
        s || (d.s = NaN), d.e = NaN, d.d = null;
        return;
    }
    return Qi(d, s.toString());
} if (c === "string")
    return (a = s.charCodeAt(0)) === 45 ? (s = s.slice(1), d.s = -1) : (a === 43 && (s = s.slice(1)), d.s = 1), tf.test(s) ? Qi(d, s) : bw(d, s); if (c === "bigint")
    return s < 0 ? (s = -s, d.s = -1) : d.s = 1, Qi(d, s.toString()); throw Error(jn + s); } if (i.prototype = pe, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.EUCLID = 9, i.config = i.set = Dw, i.clone = cf, i.isDecimal = Ju, i.abs = kw, i.acos = xw, i.acosh = Sw, i.add = Iw, i.asin = Aw, i.asinh = Ew, i.atan = Cw, i.atanh = Ow, i.atan2 = Rw, i.cbrt = Tw, i.ceil = zw, i.clamp = Pw, i.cos = $w, i.cosh = Nw, i.div = Mw, i.exp = Bw, i.floor = jw, i.hypot = Fw, i.ln = Uw, i.log = Lw, i.log10 = Kw, i.log2 = Zw, i.max = Ww, i.min = Hw, i.mod = Vw, i.mul = Yw, i.pow = Gw, i.random = qw, i.round = Jw, i.sign = Xw, i.sin = Qw, i.sinh = e1, i.sqrt = t1, i.sub = n1, i.sum = r1, i.tan = i1, i.tanh = s1, i.trunc = o1, e === void 0 && (e = {}), e && e.defaults !== !0)
    for (r = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < r.length;)
        e.hasOwnProperty(n = r[t++]) || (e[n] = this[n]); return i.config(e), i; }
function Mw(e, t) { return new this(e).div(t); }
function Bw(e) { return new this(e).exp(); }
function jw(e) { return De(e = new this(e), e.e + 1, 3); }
function Fw() { var e, t, n = new this(0); for (Ue = !1, e = 0; e < arguments.length;)
    if (t = new this(arguments[e++]), t.d)
        n.d && (n = n.plus(t.times(t)));
    else {
        if (t.s)
            return Ue = !0, new this(1 / 0);
        n = t;
    } return Ue = !0, n.sqrt(); }
function Ju(e) { return e instanceof Lt || e && e.toStringTag === ef || !1; }
function Uw(e) { return new this(e).ln(); }
function Lw(e, t) { return new this(e).log(t); }
function Zw(e) { return new this(e).log(2); }
function Kw(e) { return new this(e).log(10); }
function Ww() { return sf(this, arguments, -1); }
function Hw() { return sf(this, arguments, 1); }
function Vw(e, t) { return new this(e).mod(t); }
function Yw(e, t) { return new this(e).mul(t); }
function Gw(e, t) { return new this(e).pow(t); }
function qw(e) { var t, n, r, i, s = 0, o = new this(1), a = []; if (e === void 0 ? e = this.precision : Nt(e, 1, Ln), r = Math.ceil(e / Me), this.crypto)
    if (crypto.getRandomValues)
        for (t = crypto.getRandomValues(new Uint32Array(r)); s < r;)
            i = t[s], i >= 429e7 ? t[s] = crypto.getRandomValues(new Uint32Array(1))[0] : a[s++] = i % 1e7;
    else if (crypto.randomBytes) {
        for (t = crypto.randomBytes(r *= 4); s < r;)
            i = t[s] + (t[s + 1] << 8) + (t[s + 2] << 16) + ((t[s + 3] & 127) << 24), i >= 214e7 ? crypto.randomBytes(4).copy(t, s) : (a.push(i % 1e7), s += 4);
        s = r / 4;
    }
    else
        throw Error(Qd);
else
    for (; s < r;)
        a[s++] = Math.random() * 1e7 | 0; for (r = a[--s], e %= Me, r && e && (i = vt(10, Me - e), a[s] = (r / i | 0) * i); a[s] === 0; s--)
    a.pop(); if (s < 0)
    n = 0, a = [0];
else {
    for (n = -1; a[0] === 0; n -= Me)
        a.shift();
    for (r = 1, i = a[0]; i >= 10; i /= 10)
        r++;
    r < Me && (n -= Me - r);
} return o.e = n, o.d = a, o; }
function Jw(e) { return De(e = new this(e), e.e + 1, this.rounding); }
function Xw(e) { return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN; }
function Qw(e) { return new this(e).sin(); }
function e1(e) { return new this(e).sinh(); }
function t1(e) { return new this(e).sqrt(); }
function n1(e, t) { return new this(e).sub(t); }
function r1() { var e = 0, t = arguments, n = new this(t[e]); for (Ue = !1; n.s && ++e < t.length;)
    n = n.plus(t[e]); return Ue = !0, De(n, this.precision, this.rounding); }
function i1(e) { return new this(e).tan(); }
function s1(e) { return new this(e).tanh(); }
function o1(e) { return De(e = new this(e), e.e + 1, 1); }
pe[Symbol.for("nodejs.util.inspect.custom")] = pe.toString;
pe[Symbol.toStringTag] = "Decimal";
var Lt = pe.constructor = cf(la);
_s = new Lt(_s);
bs = new Lt(bs);
const a1 = { CNY: 2, HKD: 2, MOP: 2, TWD: 2, JPY: 0, KRW: 0, THB: 2, VND: 0, MYR: 2, IDR: 2, PHP: 2, SGD: 2, KHR: 2, LAK: 2, MMK: 2, BND: 2, EUR: 2, GBP: 2, CHF: 2, RUB: 2, UAH: 2, PLN: 2, CZK: 2, HUF: 2, RON: 2, SEK: 2, NOK: 2, DKK: 2, ISK: 0, TRY: 2, USD: 2, CAD: 2, AUD: 2, NZD: 2, MXN: 2, BRL: 2, CLP: 0, AED: 2, SAR: 2, ILS: 2, INR: 2, BHD: 3, KWD: 3, OMR: 3, JOD: 3 };
function uf(e) { return a1[e] ?? null; }
const c1 = Lt.clone({ precision: 50, rounding: Lt.ROUND_HALF_UP, toExpNeg: -100, toExpPos: 100 }), u1 = { half_up: Lt.ROUND_HALF_UP, half_even: Lt.ROUND_HALF_EVEN, down: Lt.ROUND_DOWN, up: Lt.ROUND_UP }, lf = "half_up";
function l1(e, t, n) { let r = e.toFixed(t, u1[n]); return /^-0(\.0+)?$/.test(r) && (r = r.slice(1)), rr.parse(r); }
class df extends Error {
    constructor(t) { super(t), this.name = "FxError"; }
}
function Ka(e) { const t = uf(e); if (t === null)
    throw new df(`未知币种 ${e} 的小数位，需要显式指定 rounding.decimals`); return { mode: lf, decimals: t }; }
function ff(e, t, n = Ka(t.to)) { const r = new c1(e), i = t.pairInput ? r.mul(t.pairInput.toAmount).div(t.pairInput.fromAmount) : r.mul(t.rate); return l1(i, n.decimals, n.mode); }
const hf = Object.freeze(Object.defineProperty({ __proto__: null, DEFAULT_ROUNDING_MODE: lf, FxError: df, convertAmount: ff, defaultRounding: Ka }, Symbol.toStringTag, { value: "Module" }));
function Do(e, t) { return e.isManual !== t.isManual ? e.isManual ? e : t : e.updatedAt >= t.updatedAt ? e : t; }
function pf(e, t, n, r) { if (t === n)
    return { kind: "same_currency" }; const i = e.filter(c => c.deletedAt === null && c.from === t && c.to === n); let s = null, o = null, a = null; for (const c of i) {
    const d = c.effectiveDate;
    d === null ? a = a ? Do(a, c) : c : r !== null && d <= r ? (!s || d > s.effectiveDate || d === s.effectiveDate && Do(s, c) === c) && (s = c) : r !== null && (!o || d < o.effectiveDate || d === o.effectiveDate && Do(o, c) === c) && (o = c);
} return s ? { kind: "rate", rate: s, basis: "on_or_before", estimated: !1 } : a ? { kind: "rate", rate: a, basis: "undated", estimated: !1 } : o ? { kind: "rate", rate: o, basis: "after_estimate", estimated: !0 } : { kind: "missing" }; }
function Wa(e, t, n, r) { if (e.total === null || e.currency === null)
    return { amount: null, basis: "unknown_amount", rate: null }; if (e.currency === t)
    return { amount: e.total, basis: "same", rate: "1" }; const i = r.get(e.id); let s = null, o = "missing"; if (i && i.originalCurrency === e.currency && i.reportCurrency === t)
    s = i.rateSnapshot, o = "manual";
else {
    const a = pf(n, e.currency, t, e.date);
    a.kind === "rate" && (s = a.rate, o = a.basis);
} if (!s)
    return { amount: null, basis: "missing", rate: null }; try {
    return { amount: ff(e.total, s, Ka(t)), basis: o, rate: s.rate };
}
catch {
    return { amount: null, basis: "missing", rate: s.rate };
} }
function Xu(e, t) { let n = new Lt(0); for (const i of e)
    n = n.add(i); const r = uf(t) ?? 2; return n.toFixed(r); }
function Fn(e, t) { if (e === null)
    return "—"; const n = e.startsWith("-"), [r, i] = (n ? e.slice(1) : e).split("."), s = r.replace(/\B(?=(\d{3})+(?!\d))/g, ","); return `${n ? "-" : ""}${s}${i !== void 0 ? "." + i : ""}${t ? " " + t : ""}`; }
function Ha(e) { return { bookId: e, merchant: null, location: { country: null, city: null, address: null }, date: null, time: null, currency: null, total: null, tax: null, category: null, tags: [], paymentMethod: null, receiptNumber: null, notes: "", reviewStatus: "pending", deletedAt: null }; }
async function d1(e, t, n) { const r = await wr(new Uint8Array(await t.arrayBuffer())); let i = null, s = null, o = null; try {
    const a = await Od(t);
    i = a.width, s = a.height, o = a.blob;
}
catch { } return { meta: { id: Ct(), sha256: r, mimeType: t.type || "application/octet-stream", originalName: n, size: t.size, width: i, height: s, kind: "original", derivedFrom: null, derivation: null, createdAt: st(), deviceId: e.settings.deviceId, deletedAt: null }, blob: t, thumb: o }; }
async function mf(e, t, n = {}) { const r = { receiptIds: [], duplicateFiles: [] }, { settings: i, store: s, db: o } = e; for (const a of t) {
    const c = Bt(), d = [], f = [];
    for (const b of a) {
        const y = await d1(e, b, b.name || null), w = await s.findAttachmentBySha(y.meta.sha256);
        if (w) {
            if (!(await raAttachmentInUse(e, w.id))) {
                (await o.blobs.get(w.id)) || await o.blobs.put({ id: w.id, blob: y.blob });
                d.push({ attachmentId: w.id, region: null });
                continue;
            }
            r.duplicateFiles.push({ name: b.name, existingAttachmentId: w.id });
            continue;
        }
        c.attachments.push({ meta: y.meta, blob: y.blob }), y.thumb && f.push({ id: `thumb:${y.meta.id}`, blob: y.thumb }), d.push({ attachmentId: y.meta.id, region: null });
    }
    if (!d.length)
        continue;
    const p = st(), g = Ct(), m = Ct();
    await yt(s, c, { kind: "transaction", id: g, next: Ha(i.bookId), deviceId: i.deviceId, now: p, fieldSources: {} }), await yt(s, c, { kind: "receipt", id: m, next: { bookId: i.bookId, transactionId: g, attachments: d, type: null, notes: "", deletedAt: null }, deviceId: i.deviceId, now: p }), await s.commit(c, { attachmentsFromPack: !1 }), await o.blobs.bulkPut(f), n.enqueue !== !1 && await o.jobs.put({ id: Ct(), receiptId: m, status: "queued", error: null, progress: 0, createdAt: p, updatedAt: p }), r.receiptIds.push(m);
} return e.emit(), r; }
async function gf(e) { const t = Bt(), n = Ct(), r = { ...Ha(e.settings.bookId), reviewStatus: "needs_review" }; return await yt(e.store, t, { kind: "transaction", id: n, next: r, deviceId: e.settings.deviceId, now: st(), fieldSources: {} }), await e.store.commit(t, { attachmentsFromPack: !1 }), e.emit(), n; }
const f1 = Object.freeze(Object.defineProperty({ __proto__: null, captureReceipts: mf, createManualTransaction: gf, emptyTransaction: Ha }, Symbol.toStringTag, { value: "Module" })), Ht = { merchant: "商户", date: "日期", time: "时间", currency: "币种", total: "金额", tax: "税额", category: "类别", paymentMethod: "支付方式", receiptNumber: "票据编号", notes: "备注", tags: "标签", location: "地点", reviewStatus: "审核状态", subtotal: "小计", tendered: "实收", change: "找零", discount: "折扣", tip: "小费", serviceCharge: "服务费", rounding: "抹零", from: "原币", to: "目标币", rate: "汇率", effectiveDate: "生效日期", mode: "汇率类型", deletedAt: "删除", transactionId: "所属交易", attachments: "图片" }, h1 = { "confirm-date-order-by-region": "日期顺序有歧义，按地区习惯建议", "confirm-currency-no-evidence": "小票上没有币种，建议账本币种", "guess:thousands-separator-unknown-currency": "“1.234”是千位还是小数？" }, ks = { pending: "待识别", needs_review: "待审核", confirmed: "已确认" };
function Va({ attachmentId: e, alt: t = "", class: n = "thumb" }) { const { app: r } = zt(), i = fw(r, e); return e ? i === "missing" ? I("div", { class: `${n} thumb-empty`, title: "图片不在本机", children: "🖼️" }) : i ? I("img", { class: n, src: i, alt: t, loading: "lazy" }) : I("div", { class: `${n} thumb-empty`, children: "…" }) : I("div", { class: `${n} thumb-empty`, "aria-hidden": "true", children: "🧾" }); }
function p1({ attachmentId: e }) { const { app: t } = zt(), n = dw(t, e); return n ? I("a", { href: n, target: "_blank", rel: "noopener", children: I("img", { class: "full-image", src: n, alt: "票据图片" }) }) : I("div", { class: "img-missing", children: "图片不在本机（导入的数据包没有附带这张图）" }); }
function ha(e) { switch (e.basis) {
    case "manual": return "手动汇率";
    case "after_estimate": return "估算";
    case "missing": return "缺汇率";
    case "undated": return "兜底汇率";
    default: return null;
} }
function vf({ tx: e, data: t, base: n }) { const r = n ? Wa(e, n, t.rates, t.manual) : { amount: null, basis: "missing" }, i = ha(r); return I("div", { class: "amount", children: [I("div", { class: "amount-main", children: e.total === null ? I("span", { class: "unknown", children: "金额未知" }) : Fn(e.total, e.currency ?? "?") }), n && e.currency && e.currency !== n && e.total !== null && I("div", { class: `amount-sub ${r.basis === "missing" ? "warn" : ""}`, children: [r.amount !== null ? `≈ ${Fn(r.amount, n)}` : "", i && I("span", { class: `tag ${r.basis === "after_estimate" || r.basis === "missing" ? "tag-warn" : ""}`, children: i })] })] }); }
function mr(e) { return e < 1024 ? `${e} B` : e < 1024 * 1024 ? `${(e / 1024).toFixed(0)} KB` : e < 1024 ** 3 ? `${(e / 1024 / 1024).toFixed(1)} MB` : `${(e / 1024 ** 3).toFixed(2)} GB`; }
function Qu(e) { if (e == null || e === "")
    return "（空）"; if (Array.isArray(e))
    return e.length ? e.join("、") : "（空）"; if (typeof e == "object") {
    const t = e;
    return "country" in t ? [t.country, t.city, t.address].filter(Boolean).join(" ") || "（空）" : JSON.stringify(e);
} return typeof e == "string" && ks[e] ? ks[e] : String(e); }
function yf(e) { const t = new Date(e + "T00:00:00"); return ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][t.getDay()] ?? ""; }
function x1({ data: e }) { const { app: t } = zt(), n = t.settings.baseCurrency, [r, i] = Fe(""), [s, o] = Fe("all"), [a, c] = Fe(""), d = fr(() => [...new Set(e.transactions.filter(y => y.date).map(y => y.date.slice(0, 7)))].sort().reverse(), [e]), f = fr(() => { const y = r.trim().toLowerCase().split(/\s+/).filter(Boolean); return e.transactions.filter(w => { if ((s === "deleted" ? w.deletedAt === null : w.deletedAt !== null) || s !== "all" && s !== "deleted" && w.reviewStatus !== s || a && !(w.date ?? "").startsWith(a))
    return !1; if (!y.length)
    return !0; const _ = e.reviewsByTx.get(w.id)?.lines.map(S => S.text).join(" ") ?? "", k = [w.merchant, w.notes, w.category, w.paymentMethod, w.receiptNumber, w.total, w.currency, w.date, w.tags.join(" "), w.location.city, w.location.address, _].filter(Boolean).join(" ").toLowerCase(); return y.every(S => k.includes(S)); }).sort((w, _) => S1(w, _)); }, [e, r, s, a]), [p, g] = Fe(!1), m = fr(() => { const y = new Map, w = []; let _ = 0, k = 0, S = 0; for (const C of f) {
    if (C.deletedAt)
        continue;
    if (C.total === null || C.currency === null) {
        k++;
        continue;
    }
    y.set(C.currency, [...y.get(C.currency) ?? [], C.total]);
    const T = Wa(C, n, e.rates, e.manual);
    T.amount === null ? _++ : w.push(T.amount), T.basis === "after_estimate" && S++;
} return { per: [...y].map(([C, T]) => [C, Xu(T, C)]), conv: Xu(w, n), missing: _, unknown: k, estimated: S }; }, [f, e, n]);  const b = fr(() => { const y = new Map; for (const w of f) {
    const _ = w.date ?? "";
    y.set(_, [...y.get(_) ?? [], w]);
} return [...y]; }, [f]); return I("div", { class: "view", children: [I("div", { class: "toolbar", children: [I("input", { class: "search", type: "search", placeholder: "搜索商户、备注、金额、小票原文…", value: r, onInput: y => i(y.target.value), "aria-label": "搜索" }), I("select", { value: s, onChange: y => o(y.target.value), "aria-label": "状态", children: [I("option", { value: "all", children: "全部状态" }), I("option", { value: "needs_review", children: "待审核" }), I("option", { value: "pending", children: "待识别" }), I("option", { value: "confirmed", children: "已确认" }), I("option", { value: "deleted", children: "回收站" })] }), I("select", { value: a, onChange: y => c(y.target.value), "aria-label": "月份", children: [I("option", { value: "", children: "全部月份" }), d.map(y => I("option", { value: y, children: y }))] }), I("button", { class: "btn", onClick: async () => location.hash = `/tx/${await gf(t)}`, children: "＋ 手工记一笔" })] }), I("section", { class: "summary card", "aria-label": "当前账目合计", children: [
    I("div", { class: "summary-head", children: [
        I("span", { class: "kpi-label", children: [f.length, " 笔"] }),
        m.per.length > 0 && I("button", { type: "button", class: "btn btn-small", "aria-expanded": p,
            onClick: () => g(!p), children: p ? "收起折合" : "查看折合" })
    ] }),
    I("div", { class: "ledger-totals", children: m.per.length ? m.per.map(([currency, total]) =>
        I("span", { key: currency, children: Fn(total, currency) })) : I("span", { class: "muted", children: "暂无可汇总金额" }) }),
    m.unknown > 0 && I("p", { class: "muted small", children: [m.unknown, " 笔金额或币种未知"] }),
    p && I("div", { class: "ledger-conversion", children: [
        I("strong", { children: m.missing === f.length - m.unknown ? "暂无可折合金额" : ["当前已折合 ", Fn(m.conv, n)] }),
        m.missing > 0 && I("span", { class: "muted small", children: [m.missing, " 笔按原币显示"] }),
        m.estimated > 0 && I("span", { class: "muted small", children: [m.estimated, " 笔使用较晚日期的参考汇率"] }),
        I("a", { href: "#/settings", class: "small", children: "折合币种与汇率" })
    ] })
] }), e.loaded ? f.length === 0 ? I("div", { class: "empty card", children: [I("p", { children: e.transactions.length ? "没有符合条件的记录。" : "还没有记录。" }), !e.transactions.length && I("a", { class: "btn btn-primary", href: "#/capture", children: "拍第一张小票" })] }) : b.map(([y, w]) => I("div", { class: "day-group", children: [I("h3", { class: "day-head", children: y ? `${y} ${yf(y)}` : "日期未知" }), I("ul", { class: "tx-list", children: w.map(_ => { const k = e.receiptsByTx.get(_.id)?.[0], S = k?.attachments[0]?.attachmentId ?? null, C = k ? e.jobsByReceipt.get(k.id) : void 0, T = e.reviewsByTx.get(_.id); return I("li", { children: I("a", { class: "tx-row", href: `#/tx/${_.id}`, children: [I(Va, { attachmentId: S }), I("div", { class: "tx-main", children: [I("div", { class: "tx-merchant", children: _.merchant ?? I("span", { class: "unknown", children: "商户未知" }) }), I("div", { class: "tx-meta", children: [_.time && I("span", { children: _.time.slice(0, 5) }), _.category && I("span", { children: _.category }), (k?.attachments.length ?? 0) > 1 && I("span", { children: [k.attachments.length, " 段"] }), C && (C.status === "queued" || C.status === "running") && I("span", { class: "tag", children: "识别中" }), C?.status === "failed" && I("span", { class: "tag tag-warn", children: "识别失败" }), _.reviewStatus !== "confirmed" && I("span", { class: `tag ${_.reviewStatus === "needs_review" ? "tag-review" : ""}`, children: ks[_.reviewStatus] }), T && T.duplicates.length > 0 && T.duplicateDecision === "none" && I("span", { class: "tag tag-warn", children: "疑似重复" })] })] }), I(vf, { tx: _, data: e, base: p ? n : null })] }) }); }) })] })) : I("p", { class: "muted", children: "读取中…" })] }); }
function S1(e, t) { const n = e.date ?? "9999-99-99", r = t.date ?? "9999-99-99"; if (n !== r)
    return n < r ? 1 : -1; const i = e.time ?? "", s = t.time ?? ""; return i !== s ? i < s ? 1 : -1 : e.createdAt < t.createdAt ? 1 : -1; }
const I1 = ["餐饮", "住宿", "交通", "购物", "门票娱乐", "日用", "通讯", "医疗", "其他"], A1 = ["现金", "信用卡", "借记卡", "移动支付", "交通卡", "其他"], E1 = ["merchant", "location", "date", "time", "currency", "total", "tax", "category", "paymentMethod", "receiptNumber"];
async function C1(e, t, n, r = {}) { const i = await e.store.get("transaction", t); if (!i)
    throw new Error("交易不存在"); if (r.expectedRev && r.expectedRev !== i.rev)
        throw new Error("这笔账已在别处更新。请重新打开后再编辑。");
    const s = st(), o = pt(i), a = { ...o, ...n }, c = { ...i.fieldSources }; for (const g of Object.keys(n))
    E1.includes(g) && JSON.stringify(o[g]) !== JSON.stringify(n[g]) && (c[g] = { kind: "manual", at: s }); if (r.confirm) {
    a.reviewStatus = "confirmed";
    for (const [g, m] of Object.entries(c))
        m.kind === "candidate" && (c[g] = { ...m, confirmed: !0 });
} const d = Bt(), f = await yt(e.store, d, { kind: "transaction", id: t, next: a, deviceId: e.settings.deviceId, now: s, fieldSources: c }); if (!d.put.length)
    return i; await e.store.commit(d, { attachmentsFromPack: !1, expectedTransaction: { id: t, rev: i.rev } }); const p = await e.db.reviews.where("transactionId").equals(t).first(); return p && f && p.duplicateDecision === "none" && await e.db.reviews.put({ ...p, duplicates: await jd(e, f) }), e.emit(), f; }
async function tl(e, t, n) { const r = await e.store.get("transaction", t); if (!r)
    return; const i = st(), s = Bt(); await yt(e.store, s, { kind: "transaction", id: t, next: { ...pt(r), deletedAt: n ? i : null }, deviceId: e.settings.deviceId, now: i }); const o = await e.db.receipts.where("transactionId").equals(t).toArray(); for (const a of o)
    a.deletedAt !== null !== n && await yt(e.store, s, { kind: "receipt", id: a.id, next: { ...pt(a), deletedAt: n ? i : null }, deviceId: e.settings.deviceId, now: i }); await e.store.commit(s, { attachmentsFromPack: !1 }), e.emit(); }
async function O1(e) { const t = await e.db.reviews.toArray(), n = new Map, r = [], i = hs(); for (const s of t) {
    if (!s.transactionId)
        continue;
    const o = await e.store.get("transaction", s.transactionId);
    if (!(!o || o.deletedAt)) {
        n.set(s.receiptId, s);
        for (const a of gb(s.receiptId, s.parse, { dayMode: e.settings.confirmDayMode, importDay: s.updatedAt ? hs(new Date(s.updatedAt)) : i })) {
            const c = o.fieldSources[a.field];
            c && (c.kind === "manual" || c.kind === "import" || c.kind === "candidate" && c.confirmed) || a.field in o && r.push({ ...a, transactionId: s.transactionId });
        }
    }
} return { items: r, reviews: n }; }
function R1(e, t) { return vb(e, t); }
async function T1(e, t, n, r) { const i = new Map([...n].map(([c, d]) => [c, d.parse])), s = t.items.length === 1 && r !== void 0 ? new Map([[t.items[0].receiptId, Bd(i.get(t.items[0].receiptId), t.field, r, "user-confirmed")]]) : yb(t, i, r), o = st(), a = Bt(); for (const c of t.items) {
    const d = s.get(c.receiptId), f = n.get(c.receiptId);
    if (!d || !f)
        continue;
    const p = d[c.field].value, g = await e.store.get("transaction", c.transactionId);
    if (!g)
        continue;
    const m = (await e.db.fieldCandidates.where("receiptId").equals(c.receiptId).toArray()).find(w => w.field === c.field && w.value === p), b = { ...g.fieldSources, [c.field]: m ? { kind: "candidate", candidateId: m.id, confirmed: !0, at: o } : { kind: "manual", at: o } }, y = { ...pt(g), [c.field]: p };
    await yt(e.store, a, { kind: "transaction", id: g.id, next: y, deviceId: e.settings.deviceId, now: o, fieldSources: b }), await e.db.reviews.put({ ...f, parse: d, confirmedFields: [...new Set([...f.confirmedFields, c.field])] }), n.set(c.receiptId, { ...f, parse: d });
} await e.store.commit(a, { attachmentsFromPack: !1 }), e.emit(); }
async function z1(e, t, n) { const { store: r, db: i, settings: s } = e, o = await r.get("transaction", t), a = await r.get("transaction", n); if (!o || !a)
    throw new Error("交易不存在"); const c = st(), d = pt(a), f = pt(o), p = { ...d }, g = { ...a.fieldSources }; for (const [w, _] of Object.entries(f))
    if (w === "tags")
        p.tags = [...new Set([...d.tags, ..._])];
    else if (d[w] === null && _ !== null) {
        p[w] = _;
        const k = o.fieldSources[w];
        k && (g[w] = k);
    } d.notes === "" && f.notes && (p.notes = f.notes); const m = Bt(), b = [a.rev, o.rev], y = await ei(p, b); m.put.push({ kind: "transaction", record: { ...p, id: a.id, rev: y, createdAt: a.createdAt, updatedAt: c, deviceId: s.deviceId, fieldSources: g } }); for (const w of await r.history("transaction", t))
    m.revisions.push({ ...w, recordId: n }); m.revisions.push({ kind: "transaction", recordId: n, rev: y, parents: b, content: p }), m.remove.push({ kind: "transaction", id: t }), m.aliases.push({ kind: "transaction", aliasId: t, targetId: n, createdAt: c, reason: "duplicate_merge" }); for (const w of await i.receipts.where("transactionId").equals(t).toArray())
    await yt(r, m, { kind: "receipt", id: w.id, next: { ...pt(w), transactionId: n }, deviceId: s.deviceId, now: c }); for (const w of await i.fxConversions.where("transactionId").equals(t).toArray())
    await yt(r, m, { kind: "fxConversion", id: w.id, next: { ...pt(w), transactionId: n }, deviceId: s.deviceId, now: c }); await r.commit(m, { attachmentsFromPack: !1 }); for (const w of await i.reviews.where("transactionId").equals(t).toArray())
    await i.reviews.put({ ...w, transactionId: n, duplicates: [], duplicateDecision: "merged" }); e.emit(); }
async function P1(e, t) { const n = await e.db.reviews.get(t); n && await e.db.reviews.put({ ...n, duplicateDecision: "kept_separate" }), e.emit(); }
async function D1(e, t, n, r, i, s = "") { const o = st(), a = Bt(), c = { from: t, to: n, rate: r, mode: "manual", requestedDate: i, effectiveDate: i, provider: null, retrievedAt: null, isManual: !0, pairInput: null, notes: s, deletedAt: null }; await yt(e.store, a, { kind: "fxRate", id: Ct(), next: c, deviceId: e.settings.deviceId, now: o }), await e.store.commit(a, { attachmentsFromPack: !1 }), e.emit(); }
async function $1(e, t) { const n = st(), r = Bt(); await yt(e.store, r, { kind: "fxRate", id: t.id, next: { ...pt(t), deletedAt: n }, deviceId: e.settings.deviceId, now: n }), await e.store.commit(r, { attachmentsFromPack: !1 }), e.emit(); }
async function N1(e, t, n) { const { convertAmount: r, defaultRounding: i } = await Sn(async () => { const { convertAmount: p, defaultRounding: g } = await Promise.resolve().then(() => hf); return { convertAmount: p, defaultRounding: g }; }, void 0, import.meta.url), s = await e.store.get("transaction", t); if (!s)
    return; const o = e.settings.baseCurrency, a = st(), c = Bt(), d = (await e.db.fxConversions.where("transactionId").equals(t).toArray()).filter(p => p.status === "active" && p.rateBasis === "explicit" && p.deletedAt === null && p.originalCurrency === s.currency && p.reportCurrency === o), f = n !== null ? Ct() : null; for (const p of d) {
    const g = f ? { ...pt(p), status: "superseded", supersededBy: f } : { ...pt(p), deletedAt: a };
    await yt(e.store, c, { kind: "fxConversion", id: p.id, next: g, deviceId: e.settings.deviceId, now: a });
} if (n !== null && f && s.currency && s.total !== null && s.currency !== o) {
    const p = Ct(), g = { from: s.currency, to: o, rate: n, mode: "manual", requestedDate: s.date, effectiveDate: s.date, provider: null, retrievedAt: null, isManual: !0, pairInput: null, notes: `手动汇率（${s.merchant ?? "交易"}）`, deletedAt: null }, m = await yt(e.store, c, { kind: "fxRate", id: p, next: g, deviceId: e.settings.deviceId, now: a }), b = i(o), y = { transactionId: t, originalCurrency: s.currency, originalAmount: s.total, reportCurrency: o, rateSnapshot: m, convertedAmount: r(s.total, m, b), rounding: b, rateBasis: "explicit", status: "active", confirmedAt: a, supersededBy: null, reason: "网页里设定的手动汇率", deletedAt: null };
    await yt(e.store, c, { kind: "fxConversion", id: f, next: y, deviceId: e.settings.deviceId, now: a });
} await e.store.commit(c, { attachmentsFromPack: !1 }), e.emit(); }
async function M1(e, t, n) { const { captureReceipts: r } = await Sn(async () => { const { captureReceipts: f } = await Promise.resolve().then(() => f1); return { captureReceipts: f }; }, void 0, import.meta.url), i = await e.store.get("receipt", t); if (!i)
    return; const o = (await r(e, [n], { enqueue: !1 })).receiptIds[0]; if (!o)
    return; const a = await e.store.get("receipt", o); if (!a)
    return; const c = st(), d = Bt(); await yt(e.store, d, { kind: "receipt", id: t, next: { ...pt(i), attachments: [...i.attachments, ...a.attachments] }, deviceId: e.settings.deviceId, now: c }), d.remove.push({ kind: "receipt", id: o }), a.transactionId && d.remove.push({ kind: "transaction", id: a.transactionId }), await e.store.commit(d, { attachmentsFromPack: !1 }), await e.db.revisions.where("[kind+recordId]").anyOf([["receipt", o], ["transaction", a.transactionId ?? ""]]).delete(), e.emit(); }
const B1 = ["CNY", "HKD", "TWD", "JPY", "KRW", "USD", "EUR", "GBP", "THB", "SGD", "MYR", "VND", "AUD", "CAD", "CHF", "RUB"];
function j1(e) { return { merchant: e.merchant ?? "", date: e.date ?? "", time: e.time ?? "", currency: e.currency ?? "", total: e.total ?? "", tax: e.tax ?? "", category: e.category ?? "", paymentMethod: e.paymentMethod ?? "", receiptNumber: e.receiptNumber ?? "", city: e.location.city ?? "", address: e.location.address ?? "", notes: e.notes, tags: e.tags.join(", ") }; }
function es(e) { let t = e.trim().replace(/\s/g, "").replace(/^＋|^\+/, ""); return t === "" ? null : (t = t.replace(/[０-９]/g, n => String.fromCharCode(n.charCodeAt(0) - 65248)).replace("．", ".").replace("－", "-"), /^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t) && (t = t.replace(/,/g, "")), /^-?\d+(\.\d+)?$/.test(t) ? (t = t.replace(/^(-?)0+(?=\d)/, "$1"), /^-0(\.0+)?$/.test(t) && (t = t.slice(1)), t) : "invalid"); }
function F1({ id: e, data: t }) {
    const { app: n, queue: r } = zt(), i = t.transactions.find(M => M.id === e), [s, o] = Fe(null), [a, c] = Fe(null), [d, f] = Fe(null), [p, g] = Fe(""), m = ms(null), [b, y] = Fe(null);
    St(() => { i && o(j1(i)); }, [i?.rev]), St(() => { const M = t.manual.get(e); g(M && M.originalCurrency === i?.currency ? M.rateSnapshot.rate : ""); }, [t.manual, e, i?.currency]);
    const w = t.receiptsByTx.get(e) ?? [], _ = t.reviewsByTx.get(e), k = n.settings.baseCurrency, S = fr(() => _ && _.duplicateDecision === "none" ? _.duplicates.map(M => ({ ...M, tx: t.transactions.find(Y => Y.id === M.transactionId) })).filter(M => M.tx && !M.tx.deletedAt) : [], [_, t]);
    if (!t.loaded)
        return I("p", { class: "muted", children: "读取中…" });
    if (!i || !s)
        return I("div", { class: "view", children: [I("p", { children: "这笔记录不存在（可能已与另一笔合并）。" }), I("a", { href: "#/list", children: "返回列表" })] });
    const C = M => Y => o({ ...s, [M]: Y.target.value }), T = (M, Y) => o({ ...s, [M]: Y });
    async function D(M) { c(null); const Y = es(s.total), N = es(s.tax); if (Y === "invalid")
        return c("金额格式不对：请只写数字和小数点，例如 1234.50 或 -12.5"); if (N === "invalid")
        return c("税额格式不对"); const H = s.currency.trim().toUpperCase(); if (H && !/^[A-Z]{3}$/.test(H))
        return c("币种请用三位代码，例如 CNY、JPY、USD"); if (s.time && !/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(s.time))
        return c("时间格式应为 HH:MM"); const O = { merchant: s.merchant.trim() || null, date: s.date || null, time: s.time || null, currency: H || null, total: Y, tax: N, category: s.category.trim() || null, paymentMethod: s.paymentMethod.trim() || null, receiptNumber: s.receiptNumber.trim() || null, location: { ...i.location, city: s.city.trim() || null, address: s.address.trim() || null }, notes: s.notes, tags: s.tags.split(/[,，、]/).map(V => V.trim()).filter(Boolean) }; try {
        await C1(n, i.id, O, { confirm: M, expectedRev: i.rev }), f(M ? "已保存并确认" : "已保存"), setTimeout(() => f(null), 2e3);
    }
    catch (V) {
        c(V.message);
    } }
    const L = M => { const Y = _?.parse[M]; if (!Y)
        return null; const N = [...new Set([Y.suggested, ...Y.candidates.map(H => H.value)].filter(H => !!H))].filter(H => H !== s[M]).slice(0, 4); return N.length ? I("div", { class: "chips", "aria-label": "识别候选", children: N.map(H => I("button", { type: "button", class: `chip ${H === Y.suggested ? "chip-suggested" : ""}`, onClick: () => T(M, H), children: [H, H === Y.suggested ? "（建议）" : ""] })) }) : null; }, W = M => { const Y = i.fieldSources[M]; if (!Y)
        return null; const N = Y.kind === "manual" ? "人工" : Y.kind === "import" ? "导入" : Y.kind === "candidate" ? Y.confirmed ? "识别·已确认" : "识别·未确认" : "默认"; return I("span", { class: `src src-${Y.kind}${Y.kind === "candidate" && !Y.confirmed ? " src-unconfirmed" : ""}`, children: N }); }, j = Wa(i, k, t.rates, t.manual);
    return I("div", { class: "view detail", children: [I("div", { class: "detail-head", children: [I("a", { href: "#/list", class: "back", children: "← 列表" }), I("span", { class: `tag ${i.reviewStatus === "needs_review" ? "tag-review" : ""}`, children: ks[i.reviewStatus] }), i.deletedAt && I("span", { class: "tag tag-warn", children: "已删除" })] }), I("div", { class: "detail-grid", children: [I("div", { class: "detail-images", children: [w.length === 0 && I("div", { class: "card muted", children: i.deletedAt ? "这笔记录已删除。想重新记这张票，到“拍票”重新上传原图就行，会重新识别。" : "手工记账，没有图片。" }), w.map(M => { const Y = t.jobsByReceipt.get(M.id); return I("div", { class: "card", children: [M.attachments.map((N, H) => I("figure", { class: "segment", children: [M.attachments.length > 1 && I("figcaption", { children: ["第 ", H + 1, " 段"] }), I(p1, { attachmentId: N.attachmentId })] })), I("div", { class: "row-actions", children: [Y && (Y.status === "queued" || Y.status === "running") && I("span", { class: "muted", children: r.current?.receiptId === M.id ? `${r.current.label} ${Math.round(r.current.fraction * 100)}%` : "排队识别中…" }), Y?.status === "failed" && I("span", { class: "warn", children: ["识别失败：", Y.error] }), I("button", { class: "btn btn-small", onClick: () => { r.enqueue(M.id); }, disabled: Y?.status === "queued" || Y?.status === "running", children: "重新识别" }), I("button", { class: "btn btn-small", onClick: () => { y(M.id), m.current?.click(); }, children: "追加一段" })] })] }); }), I("input", { ref: m, type: "file", accept: "image/*", multiple: !0, hidden: !0, onChange: async (M) => { const Y = [...M.target.files ?? []]; M.target.value = "", Y.length && b && (await M1(n, b, Y), await r.enqueue(b)); } }), _ && _.notes.length > 0 && I("div", { class: "card notes", children: _.notes.map(M => I("p", { class: /没有找到重叠/.test(M) ? "warn" : "muted", children: M })) }), _ && _.lines.length > 0 && I("details", { class: "card", children: [I("summary", { children: ["识别原文（", _.lines.length, " 行）"] }), I("pre", { class: "ocr-text", children: _.lines.map(M => M.text).join(`
`) })] })] }), I("form", { class: "detail-form card", onSubmit: M => { M.preventDefault(), D(!0); }, children: [S.length > 0 && I("div", { class: "dup-box", children: [I("strong", { children: "可能和已有记录是同一笔" }), S.map(M => I("div", { class: "dup-item", children: [I("a", { href: `#/tx/${M.tx.id}`, children: [M.tx.merchant ?? "商户未知", " · ", M.tx.date, " ", M.tx.time ?? "", " · ", Fn(M.tx.total, M.tx.currency)] }), I("span", { class: `tag ${M.level === "high" ? "tag-warn" : ""}`, children: [M.level === "high" ? "高度疑似" : "可能重复", "：", M.reasons.join("、")] }), I("button", { type: "button", class: "btn btn-small", onClick: async () => { await z1(n, i.id, M.tx.id), location.hash = `/tx/${M.tx.id}`; }, children: "合并为一笔（保留两张凭证）" })] })), I("button", { type: "button", class: "btn btn-small", onClick: () => _ && void P1(n, _.receiptId), children: "不是重复，是另一笔" })] }), I("label", { children: [Ht.merchant, " ", W("merchant"), I("input", { value: s.merchant, onInput: C("merchant") })] }), I("div", { class: "two", children: [I("label", { children: [Ht.date, " ", W("date"), I("input", { type: "date", value: s.date, onInput: C("date") }), L("date")] }), I("label", { children: [Ht.time, " ", W("time"), I("input", { type: "time", step: "60", value: s.time.slice(0, 5), onInput: C("time") }), L("time")] })] }), I("div", { class: "two", children: [I("label", { children: [Ht.total, " ", W("total"), I("input", { inputMode: "decimal", value: s.total, onInput: C("total"), placeholder: "未知请留空" }), L("total")] }), I("label", { children: [Ht.currency, " ", W("currency"), I("input", { list: "currencies", value: s.currency, onInput: C("currency"), placeholder: "如 CNY", autoCapitalize: "characters" }), L("currency")] })] }), I("datalist", { id: "currencies", children: B1.map(M => I("option", { value: M })) }), I("div", { class: "two", children: [I("label", { children: [Ht.tax, " ", W("tax"), I("input", { inputMode: "decimal", value: s.tax, onInput: C("tax") }), L("tax")] }), I("label", { children: [Ht.category, I("input", { list: "cats", value: s.category, onInput: C("category") })] })] }), I("datalist", { id: "cats", children: I1.map(M => I("option", { value: M })) }), I("div", { class: "two", children: [I("label", { children: [Ht.paymentMethod, I("input", { list: "pays", value: s.paymentMethod, onInput: C("paymentMethod") })] }), I("label", { children: [Ht.receiptNumber, I("input", { value: s.receiptNumber, onInput: C("receiptNumber") })] })] }), I("datalist", { id: "pays", children: A1.map(M => I("option", { value: M })) }), I("div", { class: "two", children: [I("label", { children: ["城市", I("input", { value: s.city, onInput: C("city") })] }), I("label", { children: ["地址", I("input", { value: s.address, onInput: C("address") })] })] }), I("label", { children: ["标签（逗号分隔）", I("input", { value: s.tags, onInput: C("tags") })] }), I("label", { children: ["备注", I("textarea", { rows: 2, value: s.notes, onInput: C("notes") })] }), i.currency && i.currency !== k && i.total !== null && I("div", { class: "fx-box", children: [I("div", { children: ["折合 ", k, "：", I("strong", { children: j.amount !== null ? Fn(j.amount, k) : "缺汇率" }), " ", ha(j) && I("span", { class: "tag", children: ha(j) }), " ", j.rate && I("span", { class: "muted", children: ["（1 ", i.currency, " = ", j.rate, " ", k, "）"] })] }), I("div", { class: "inline", children: [I("label", { class: "inline-label", children: ["手动汇率 1 ", i.currency, " =", I("input", { inputMode: "decimal", value: p, onInput: M => g(M.target.value), placeholder: "留空用参考汇率" }), " ", k] }), I("button", { type: "button", class: "btn btn-small", onClick: async () => { const M = es(p); if (M === "invalid" || M !== null && !/[1-9]/.test(M) || (M ?? "").startsWith("-"))
                                                    return c("汇率必须是大于 0 的数字"); await N1(n, i.id, M); }, children: "应用" })] })] }), a && I("p", { class: "error", role: "alert", children: a }), d && I("p", { class: "ok", role: "status", children: d }), I("div", { class: "form-actions", children: [I("button", { type: "button", class: "btn", onClick: () => { D(!1); }, children: "保存" }), I("button", { type: "submit", class: "btn btn-primary", children: "保存并确认" }), I("span", { class: "spacer" }), i.deletedAt ? I("button", { type: "button", class: "btn", onClick: () => { tl(n, i.id, !1); }, children: "从回收站恢复" }) : I("button", { type: "button", class: "btn btn-danger", onClick: async () => { await tl(n, i.id, !0), location.hash = "/list"; }, children: "删除" })] }), I("p", { class: "muted small", children: "删除会进回收站，并随数据包同步到其他设备。" })] })] })] });
}
function U1({ data: e }) { const { app: t, queue: n } = zt(), [r, i] = Fe("single"), [s, o] = Fe([]), [a, c] = Fe(null), [d, f] = Fe(!1), p = ms(null), g = ms(null); async function m(w) { f(!0); try {
    const _ = await mf(t, w);
    n.kick();
    const k = [];
    _.receiptIds.length && k.push(`已保存 ${_.receiptIds.length} 张票据，正在后台识别。`), _.duplicateFiles.length && k.push(`${_.duplicateFiles.length} 张图片和已有图片完全相同，没有重复保存（原记录在“账目”里）。`), c(k.join(" "));
}
catch (_) {
    c(`保存失败：${_.message}`);
}
finally {
    f(!1);
} } function b(w) { w.length && (r === "segments" ? o(_ => [..._, ...w].slice(0, 6)) : m(w.map(_ => [_]))); } const y = e.jobs.slice(-8).reverse(); return I("div", { class: "view", children: [I("div", { class: "card", children: [I("div", { class: "seg-toggle", role: "radiogroup", "aria-label": "拍摄方式", children: [I("button", { role: "radio", "aria-checked": r === "single", class: r === "single" ? "on" : "", onClick: () => i("single"), children: "每张照片一张票据" }), I("button", { role: "radio", "aria-checked": r === "segments", class: r === "segments" ? "on" : "", onClick: () => i("segments"), children: "长票分段拍" })] }), r === "segments" && I("p", { class: "hint", children: ["从上到下分 2–3 段拍同一张小票，", I("strong", { children: "相邻两段重叠两三行" }), "。识别后自动拼接、去掉重复行；找不到重叠时会提示你核对。"] }), I("div", { class: "capture-buttons", children: [I("button", { class: "btn btn-primary btn-big", disabled: d, onClick: () => p.current?.click(), children: ["📷 拍照", r === "segments" && s.length ? `（第 ${s.length + 1} 段）` : ""] }), I("button", { class: "btn btn-big", disabled: d, onClick: () => g.current?.click(), children: ["🖼️ 从相册或文件选", r === "single" ? "（可多选）" : ""] })] }), I("input", { ref: p, type: "file", accept: "image/*", capture: "environment", hidden: !0, onChange: w => { const _ = w.target; b([..._.files ?? []]), _.value = ""; } }), I("input", { ref: g, type: "file", accept: "image/*", multiple: !0, hidden: !0, onChange: w => { const _ = w.target; b([..._.files ?? []]), _.value = ""; } }), r === "segments" && s.length > 0 && I("div", { class: "staged", children: [I("ol", { class: "staged-list", children: s.map((w, _) => I("li", { children: [I(L1, { file: w }), I("span", { children: ["第 ", _ + 1, " 段"] }), I("div", { class: "staged-btns", children: [I("button", { class: "btn btn-small", disabled: _ === 0, onClick: () => o(k => nl(k, _, _ - 1)), "aria-label": "上移", children: "↑" }), I("button", { class: "btn btn-small", disabled: _ === s.length - 1, onClick: () => o(k => nl(k, _, _ + 1)), "aria-label": "下移", children: "↓" }), I("button", { class: "btn btn-small", onClick: () => o(k => k.filter((S, C) => C !== _)), "aria-label": "移除", children: "✕" })] })] })) }), I("div", { class: "form-actions", children: [I("button", { class: "btn btn-primary", disabled: d, onClick: async () => { await m([s]), o([]); }, children: ["完成这张票据（", s.length, " 段）"] }), I("button", { class: "btn", onClick: () => o([]), children: "清空" })] })] }), a && I("p", { class: "ok", role: "status", children: [a, " ", I("a", { href: "#/review", children: "去审核" })] })] }), y.length > 0 && I("div", { class: "card", children: [I("h2", { children: "识别队列" }), I("ul", { class: "job-list", children: y.map(w => { const _ = e.receipts.find(S => S.id === w.receiptId), k = n.current?.receiptId === w.receiptId ? n.current : null; return I("li", { children: [I("a", { href: _?.transactionId ? `#/tx/${_.transactionId}` : "#/list", children: new Date(w.createdAt).toLocaleString() }), I("span", { children: w.status === "queued" ? "排队中" : w.status === "running" ? `${k?.label ?? "识别中"} ${k ? Math.round(k.fraction * 100) + "%" : ""}` : w.status === "done" ? "完成" : "失败" }), w.status === "failed" && I(_n, { children: [I("span", { class: "warn small", children: w.error }), I("button", { class: "btn btn-small", onClick: () => { n.retry(w.id); }, children: "重试" })] })] }); }) }), I("p", { class: "muted small", children: (dsActive() ? "已开启 DeepSeek 识别：照片会发给 DeepSeek，需要联网。可在 设置 里关闭。" : "第一次识别需要加载识别模型（约 3 秒）。识别全程在本机进行，不联网。") })] })] }); }
function nl(e, t, n) { const r = [...e]; return [r[t], r[n]] = [r[n], r[t]], r; }
function L1({ file: e }) { const [t, n] = Fe(null); return St(() => { const r = URL.createObjectURL(e); return n(r), () => URL.revokeObjectURL(r); }, [e]), t ? I("img", { class: "thumb", src: t, alt: "" }) : null; }
function Z1({ data: e }) { const { app: t } = zt(), n = t.settings.confirmGroupMode, r = t.settings.confirmDayMode, [i, s] = Fe(null); St(() => { let c = !0; return O1(t).then(({ items: d, reviews: f }) => c && s({ groups: R1(d, n), reviews: f })), () => { c = !1; }; }, [e, n, r]); const o = e.transactions.filter(c => c.deletedAt === null && c.reviewStatus !== "confirmed").sort((c, d) => (c.date ?? "") < (d.date ?? "") ? 1 : -1), a = e.transactions.filter(c => c.deletedAt === null && (e.reviewsByTx.get(c.id)?.duplicates.length ?? 0) > 0 && e.reviewsByTx.get(c.id)?.duplicateDecision === "none"); return I("div", { class: "view", children: [I("div", { class: "card", children: [I("div", { class: "card-head", children: [I("h2", { children: "需要你确认的建议" }), I("div", { class: "seg-toggle small", role: "radiogroup", "aria-label": "处理方式", children: [I("button", { role: "radio", "aria-checked": n === "day", class: n === "day" ? "on" : "", onClick: () => { t.set("confirmGroupMode", "day"); }, children: "按天批量" }), I("button", { role: "radio", "aria-checked": n === "single", class: n === "single" ? "on" : "", onClick: () => { t.set("confirmGroupMode", "single"); }, children: "逐张处理" })] })] }), n === "day" && I("label", { class: "inline-label small", children: ["分组依据", I("select", { value: r, onChange: c => { t.set("confirmDayMode", c.target.value); }, children: [I("option", { value: "receiptDate", children: "消费日期" }), I("option", { value: "importDay", children: "识别当天" })] })] }), I("p", { class: "muted small", children: "日期顺序有歧义、小票上没写币种、或“1.234”这类数字时，程序只给建议、不自动填写。已预选建议值，点一下即可确认。" }), i ? i.groups.length === 0 ? I("p", { class: "ok", children: "没有待确认的建议。" }) : i.groups.map(c => I(K1, { g: c, reviews: i.reviews, data: e }, c.key)) : I("p", { class: "muted", children: "读取中…" })] }), a.length > 0 && I("div", { class: "card", children: [I("h2", { children: ["疑似重复（", a.length, "）"] }), I("p", { class: "muted small", children: "同一天、同金额、同币种，可能是同一张票拍了两次，或结账单和签购单。打开后选择“合并为一笔”或“不是重复”。" }), I("ul", { class: "tx-list", children: a.map(c => I(rl, { t: c, data: e })) })] }), I("div", { class: "card", children: [I("h2", { children: ["待审核的记录（", o.length, "）"] }), o.length === 0 ? I("p", { class: "ok", children: "全部确认完了。" }) : I("ul", { class: "tx-list", children: o.map(c => I(rl, { t: c, data: e })) })] })] }); }
function rl({ t: e, data: t }) { const { app: n } = zt(), r = t.receiptsByTx.get(e.id)?.[0]?.attachments[0]?.attachmentId ?? null; return I("li", { children: I("a", { class: "tx-row", href: `#/tx/${e.id}`, children: [I(Va, { attachmentId: r }), I("div", { class: "tx-main", children: [I("div", { class: "tx-merchant", children: e.merchant ?? I("span", { class: "unknown", children: "商户未知" }) }), I("div", { class: "tx-meta", children: [I("span", { children: e.date ?? "日期未知" }), e.reviewStatus === "pending" && I("span", { class: "tag", children: "待识别" })] })] }), I(vf, { tx: e, data: t, base: n.settings.baseCurrency })] }) }); }
function K1({ g: e, reviews: t, data: n }) { const { app: r } = zt(), i = [...new Set(e.items.flatMap(b => b.options))], [s, o] = Fe(e.commonSuggestion ?? (e.items.length === 1 ? e.items[0].suggested : null)), [a, c] = Fe(""), [d, f] = Fe(!1), p = Ht[e.field] ?? e.field, g = async (b) => { f(!0); try {
    await T1(r, e, t, b);
}
finally {
    f(!1);
} }, m = a.trim() ? e.field === "currency" ? a.trim().toUpperCase() : a.trim() : s; return I("div", { class: "group", children: [I("div", { class: "group-head", children: [I("strong", { children: e.day ? `${e.day} ${yf(e.day)}` : "日期未知" }), I("span", { children: p }), I("span", { class: "muted small", children: h1[e.reason] ?? e.reason }), e.items.length > 1 && I("span", { class: "tag", children: [e.items.length, " 张"] })] }), I("div", { class: "group-items", children: e.items.map(b => { const y = n.transactions.find(k => k.id === b.transactionId), w = n.receipts.find(k => k.id === b.receiptId)?.attachments[0]?.attachmentId ?? null, _ = t.get(b.receiptId)?.parse[b.field]?.candidates[0]?.source?.text; return I("a", { class: "group-item", href: `#/tx/${b.transactionId}`, children: [I(Va, { attachmentId: w }), I("span", { children: y?.merchant ?? "商户未知" }), _ && I("code", { class: "small", children: _ }), e.items.length > 1 && !e.commonSuggestion && I("span", { class: "muted small", children: ["建议 ", b.suggested] })] }); }) }), I("div", { class: "chips", role: "radiogroup", "aria-label": `${p}选项`, children: [i.map(b => I("button", { type: "button", role: "radio", "aria-checked": s === b && !a, class: `chip ${s === b && !a ? "chip-on" : ""}`, onClick: () => { o(b), c(""); }, children: b })), I("input", { class: "chip-input", placeholder: "其他…", value: a, onInput: b => c(b.target.value), "aria-label": "其他值", inputMode: e.field === "total" ? "decimal" : "text", type: e.field === "date" ? "date" : "text" })] }), I("div", { class: "form-actions", children: [m && I("button", { class: "btn btn-primary", disabled: d, onClick: () => { g(m); }, children: e.items.length > 1 ? `全部设为 ${m}` : `确认 ${m}` }), e.items.length > 1 && !e.commonSuggestion && I("button", { class: "btn", disabled: d, onClick: () => { g(); }, children: "每张采用各自的建议" })] })] }); }
const pa = { transaction: "交易", receipt: "票据", fxRate: "汇率", fxConversion: "换算记录" };
function W1({ data: e }) { const { app: t } = zt(), [n, r] = Fe("all"), [i, s] = Fe(null), [o, a] = Fe(null), [c, d] = Fe(null), [f, p] = Fe(null), g = ms(null); St(() => { Qb(t, n).then(s); }, [e, n]); const m = (b, y) => async () => { a(b), d(null); try {
    await y();
}
catch (w) {
    console.error(w), d(w.message);
}
finally {
    a(null);
} }; return f ? I(H1, { prep: f, onClose: () => p(null) }) : I("div", { class: "view", children: [I(RaRangePicker, { txs: e.transactions }), I("div", { class: "card", children: [I("h2", { children: "导出" }), I("div", { class: "export-row", children: [I("div", { children: [I("strong", { children: "Excel 工作簿" }), I("p", { class: "muted small", children: "在 Excel / WPS 里查看、筛选、修改，改完可以再导入回来（按字段合并，不会重复）。不含图片。" })] }), I("button", { class: "btn btn-primary", disabled: !!o, onClick: m("excel", async () => { const b = await sw(t, raRangeFilter()); ys(b.blob, b.name); }), children: o === "excel" ? "生成中…" : "导出 Excel" })] }), I("div", { class: "export-row", children: [I("div", { children: [I("strong", { children: "数据包（ZIP）" }), I("p", { class: "muted small", children: "换设备、或在另一台设备上合并用。包含全部账目和修改历史。" }), I("fieldset", { class: "radio-row", children: [I("legend", { class: "small", children: "图片" }), I("label", { children: [I("input", { type: "radio", name: "img", checked: n === "new", onChange: () => r("new") }), " 只带本机拍摄的图片"] }), I("label", { children: [I("input", { type: "radio", name: "img", checked: n === "all", onChange: () => r("all") }), " 全部图片（完整备份）"] }), I("label", { children: [I("input", { type: "radio", name: "img", checked: n === "none", onChange: () => r("none") }), " 不带图片"] })] }), i && I("p", { class: "muted small", children: ["整个账本：", i.records, " 条记录；图片 ", i.imagesIncluded, "/", i.imagesTotal, " 张，约 ", mr(i.bytesIncluded), "。", n === "new" && "此选项每次都附带本机拍摄的图片。迁移到新设备时请选全部图片。"] }), t.settings.lastPackExportAt && I("p", { class: "muted small", children: ["上次生成数据包：", new Date(t.settings.lastPackExportAt).toLocaleString()] })] }), I("button", { class: "btn btn-primary", disabled: !!o, onClick: m("zip", async () => { const rf = raRangeFilter(), b = await ew(t, n, Ua, rf);
        ys(b.blob, b.name);
        if (rf) return;
        await t.set("lastPackExportAt", b.manifest.exportedAt);
        if (n === "all" && b.manifest.counts.images === b.manifest.counts.imageMetas)
            await t.set("exportedAtVersion", b.version); }), children: o === "zip" ? "打包中…" : "导出数据包" })] })] }), I("div", { class: "card", children: [I("h2", { children: "导入" }), I("p", { class: "muted small", children: "选择 Excel（.xlsx）或数据包（.zip）。先显示预览，确认后才写入。同一个文件导入多次不会重复。" }), I("button", { class: "btn btn-primary", disabled: !!o, onClick: () => g.current?.click(), children: o === "import" ? "读取中…" : "选择文件" }), I("input", { ref: g, type: "file", accept: ".xlsx,.zip,application/zip,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", hidden: !0, onChange: b => { const y = b.target, w = y.files?.[0]; y.value = "", w && m("import", async () => p(await nw(t, w)))(); } })] }), c && I("p", { class: "error card", role: "alert", children: c })] }); }
function Zi(e, t, n) { const r = t.plan.batch.candidates[e.index], i = r.mode === "revision" ? r.record : { ...n.transactions.find(o => o.id === e.targetId) ?? {}, ...r.fields }; if (e.kind === "transaction")
    return `${i.date ?? "日期未知"} · ${i.merchant ?? "商户未知"} · ${Fn(i.total ?? null, i.currency ?? "")}`; if (e.kind === "fxRate")
    return `1 ${i.from} = ${i.rate} ${i.to}${i.effectiveDate ? `（${i.effectiveDate}）` : ""}`; const s = r.mode === "patch" && r.origin.position ? `第 ${r.origin.position} 行` : ""; return `${pa[e.kind]} ${s}`; }
function H1({ prep: e, onClose: t }) { const { app: n } = zt(), { plan: r } = e, i = r.summary, [s, o] = Fe(() => { const S = {}; for (const C of r.items)
    C.outcome === "conflict" && (S[C.index] = { type: "resolve", choose: Object.fromEntries(C.conflicts.map(T => [T.field, "local"])) }), C.outcome === "suspected_duplicate" && (S[C.index] = { type: "defer" }); return S; }), [a, c] = Fe(null), [d, f] = Fe(null), [p, g] = Fe(!1), [m, b] = Fe(null); St(() => { Promise.all([n.db.transactions.toArray()]).then(([S]) => b({ transactions: S })); }, []); const y = r.items.filter(S => S.outcome === "conflict"), w = r.items.filter(S => S.outcome === "suspected_duplicate"), _ = r.items.filter(S => S.outcome === "invalid"), k = r.items.filter(S => S.outcome === "insert" || S.outcome === "update"), rsIds = m ? raDeletedLocally(r, m.transactions) : []; return m ? a ? I("div", { class: "view", children: I("div", { class: "card", children: [I("h2", { children: "导入完成" }), I("p", { children: ["新增 ", a.inserted, "，更新 ", a.updated, "，无变化 ", a.unchanged, "，合并重复 ", a.mergedDuplicates, "，暂不处理 ", a.deferred, "，无效 ", a.invalid, "。", a.restored ? ` 其中 ${a.restored} 条之前删除过，已重新导入。` : ""] }), a.deferred > 0 && I("p", { class: "muted small", children: "暂不处理的条目下次导入同一文件时会再问。" }), I("div", { class: "form-actions", children: [e.kind === "xlsx" && a.assigned.length > 0 && I("button", { class: "btn btn-primary", onClick: async () => { try {
                            const S = await ow(e, a);
                            S && ys(S.blob, S.name);
                        }
                        catch (S) {
                            f(S.message);
                        } }, children: "下载更新版工作簿（新行已写回 ID）" }), I("button", { class: "btn", onClick: t, children: "完成" })] }), e.kind === "xlsx" && a.assigned.length > 0 && I("p", { class: "muted small", children: "建议以后在更新版工作簿上继续编辑。旧文件再导入也不会重复，只是每次要重新匹配。" }), d && I("p", { class: "error", children: d })] }) }) : I("div", { class: "view", children: [I("div", { class: "card", children: [I("div", { class: "card-head", children: [I("h2", { children: ["导入预览：", e.fileName] }), I("button", { class: "btn btn-small", onClick: t, children: "取消" })] }), I("div", { class: "stats", children: [I("span", { class: "chip-static", children: ["新增 ", i.insert] }), I("span", { class: "chip-static", children: ["更新 ", i.update] }), I("span", { class: "chip-static", children: ["无变化 ", i.unchanged] }), I("span", { class: `chip-static ${i.conflict ? "warn" : ""}`, children: ["冲突 ", i.conflict] }), I("span", { class: `chip-static ${i.suspectedDuplicate ? "warn" : ""}`, children: ["疑似重复 ", i.suspectedDuplicate] }), I("span", { class: `chip-static ${i.invalid ? "warn" : ""}`, children: ["无效 ", i.invalid] }), e.kind === "zip" && I("span", { class: "chip-static", children: ["新图片 ", i.attachmentsNew, "，已有 ", i.attachmentsDuplicate] })] }), e.issues.length > 0 && I("ul", { class: "issues", children: e.issues.map(S => I("li", { children: S })) })] }), y.length > 0 && I("div", { class: "card", children: [I("h2", { children: ["冲突：两边都改了（", y.length, "）"] }), I("p", { class: "muted small", children: ["默认保留本机的值。", y.some(S => S.outcome === "conflict" && S.noBase) && "标“无基准”的条目找不到共同的旧版本，只要两边不同就列出来，不猜哪边更新。"] }), y.map(S => S.outcome === "conflict" && I("div", { class: "conflict", children: [I("div", { class: "conflict-title", children: [pa[S.kind], "：", Zi(S, e, m), " ", S.noBase && I("span", { class: "tag", children: "无基准" }), " ", S.deleteVsEdit && I("span", { class: "tag tag-warn", children: "一边删除、一边修改" })] }), I("table", { class: "conflict-table", children: [I("thead", { children: I("tr", { children: [I("th", { children: "字段" }), I("th", { children: "本机" }), I("th", { children: "导入" })] }) }), I("tbody", { children: S.conflicts.map(C => { const T = s[S.index].choose[C.field], D = L => o({ ...s, [S.index]: { type: "resolve", choose: { ...s[S.index].choose, [C.field]: L } } }); return I("tr", { children: [I("td", { children: Ht[C.field] ?? C.field }), I("td", { children: I("label", { children: [I("input", { type: "radio", checked: T === "local", onChange: () => D("local") }), " ", Qu(C.local)] }) }), I("td", { children: I("label", { children: [I("input", { type: "radio", checked: T === "incoming", onChange: () => D("incoming") }), " ", Qu(C.incoming)] }) })] }); }) })] })] }))] }), w.length > 0 && I("div", { class: "card", children: [I("h2", { children: ["疑似重复（", w.length, "）"] }), I("p", { class: "muted small", children: "不会自动删除或合并。默认“暂不处理”，下次导入再问。" }), w.map(S => S.outcome === "suspected_duplicate" && I("div", { class: "conflict", children: [I("div", { class: "conflict-title", children: ["导入：", Zi(S, e, m)] }), S.matches.map(C => { const T = C.existingId ? m.transactions.find(D => D.id === C.existingId) : null; return I("label", { class: "dup-choice", children: [I("input", { type: "radio", name: `d${S.index}`, disabled: !C.existingId, checked: s[S.index]?.type === "merge_into" && s[S.index].targetId === C.existingId, onChange: () => C.existingId && o({ ...s, [S.index]: { type: "merge_into", targetId: C.existingId } }) }), "并入已有：", T ? `${T.date} · ${T.merchant ?? "商户未知"} · ${Fn(T.total, T.currency)}` : `本批第 ${(C.batchIndex ?? 0) + 1} 条`, " ", I("span", { class: `tag ${C.level === "high" ? "tag-warn" : ""}`, children: [C.level === "high" ? "高度疑似" : "可能重复", "：", C.reasons.join("、")] })] }); }), I("label", { class: "dup-choice", children: [I("input", { type: "radio", name: `d${S.index}`, checked: s[S.index]?.type === "keep_separate", onChange: () => o({ ...s, [S.index]: { type: "keep_separate" } }) }), " 不是重复，另记一笔"] }), I("label", { class: "dup-choice", children: [I("input", { type: "radio", name: `d${S.index}`, checked: s[S.index]?.type === "defer", onChange: () => o({ ...s, [S.index]: { type: "defer" } }) }), " 暂不处理"] })] }))] }), _.length > 0 && I("div", { class: "card", children: [I("h2", { children: ["无效，不会导入（", _.length, "）"] }), I("ul", { class: "issues", children: _.map(S => S.outcome === "invalid" && I("li", { children: [Zi(S, e, m), "：", S.errors.join("；")] })) })] }), k.length > 0 && I("details", { class: "card", children: [I("summary", { children: ["新增与更新明细（", k.length, "）"] }), I("ul", { class: "issues", children: k.map(S => { const C = r.batch.candidates[S.index], T = C.mode === "patch" ? C.issues : []; return I("li", { children: [S.outcome === "insert" ? "新增" : "更新", " ", pa[S.kind], "：", Zi(S, e, m), S.outcome === "update" && `（${S.changedFields.map(D => Ht[D] ?? D).join("、")}）`, T.length > 0 && I("span", { class: "warn small", children: [" ", T.map(D => D.message).join("；")] })] }); }) })] }), I("div", { class: "card form-actions sticky-actions", children: [I("button", { class: "btn btn-primary", disabled: p, onClick: async () => { g(!0), f(null); try {
                        { const rep = await rw(n, e, s); let restored = 0; for (const id of rsIds) { const cur = await n.store.get("transaction", id); if (cur?.deletedAt) { await tl(n, id, !1); restored++; } } c({ ...rep, restored }); }
                    }
                    catch (S) {
                        console.error(S), f(S.name === "StalePlanError" ? "预览之后数据有变化，请重新选择文件导入。" : S.message);
                    }
                    finally {
                        g(!1);
                    } }, children: p ? "导入中…" : "确认导入" }), I("button", { class: "btn", onClick: t, children: "取消" }), d && I("p", { class: "error", children: d })] })] }) : I("p", { class: "muted", children: "读取中…" }); }
function kf(e) { return new Promise((t, n) => { const r = navigator.serviceWorker?.controller; if (!r)
    return n(new Error("还没有离线缓存（页面未被接管）")); const i = new MessageChannel; i.port1.onmessage = s => t(s.data), r.postMessage(e, [i.port2]); }); }
async function Ya() { if (!("serviceWorker" in navigator) || !isSecureContext || location.protocol === "file:")
    return { supported: !1, shell: !1, packs: {} }; try {
    return { supported: !0, ...await kf("status") };
}
catch {
    return { supported: !0, shell: !1, packs: {} };
} }
async function V1(e) { if (!(!("serviceWorker" in navigator) || !isSecureContext || location.protocol === "file:"))
    try {
        if (await navigator.serviceWorker.register(new URL("sw.js", document.baseURI).href, { scope: "./" }), await navigator.serviceWorker.ready, (!navigator.serviceWorker.controller || !self.crossOriginIsolated) && !sessionStorage.getItem("ra-reloaded")) {
            sessionStorage.setItem("ra-reloaded", "1"), navigator.serviceWorker.controller ? location.reload() : navigator.serviceWorker.addEventListener("controllerchange", () => location.reload(), { once: !0 });
            return;
        }
        e();
    }
    catch (t) {
        console.warn("service worker 注册失败", t);
    } }
async function Y1(e) { const t = await kf(`prefetch:${e}`); if (!t.ok)
    throw new Error(t.message ?? "下载失败"); }
const G1 = [["CN", "中国大陆"], ["HK", "香港"], ["TW", "台湾"], ["JP", "日本"], ["KR", "韩国"], ["TH", "泰国"], ["VN", "越南"], ["SG", "新加坡"], ["MY", "马来西亚"], ["US", "美国"], ["GB", "英国"], ["DE", "德国"], ["FR", "法国"], ["RU", "俄罗斯"], ["GR", "希腊"]];
function q1({ data: e }) { const { app: t } = zt(), n = t.settings, [r, i] = Fe(null), [s, o] = Fe(null), [a, c] = Fe({ from: "", rate: "", date: "" }), [d, f] = Fe(null), p = async () => { const g = await navigator.storage?.estimate?.(), m = await navigator.storage?.persisted?.() ?? !1; g && i({ usage: g.usage ?? 0, quota: g.quota ?? 0, persisted: m }), o(await Ya()); }; return St(() => { p(); }, [e]), I("div", { class: "view", children: [I("div", { class: "card", children: [I("h2", { children: "记账设置" }), I("div", { class: "two", children: [I("label", { children: ["折合币种（可选统计）", I("input", { defaultValue: n.baseCurrency, maxLength: 3, autoCapitalize: "characters", onChange: g => { const m = g.target.value.trim().toUpperCase(); /^[A-Z]{3}$/.test(m) && t.set("baseCurrency", m); } })] }), I("label", { children: ["常用地区（判断日期顺序、¥/$ 等符号）", I("select", { value: n.region, onChange: g => { t.set("region", g.target.value); }, children: G1.map(([g, m]) => I("option", { value: g, children: m })) })] })] }), I("label", { children: ["小票文字（选择识别引擎）", I("select", { value: n.ocrLanguage, onChange: g => { t.set("ocrLanguage", g.target.value); }, children: x_.map(g => I("option", { value: g.tag, children: g.label })) })] }), I("p", { class: "muted small", children: "中日英和西欧文字用 PaddleOCR；韩、泰、越、俄、希腊文用 Tesseract。其他文字暂时只能手工录入。" })] }), I(DsSettingsCard, {}), I("div", { class: "card", children: [I("h2", { children: "汇率" }), I("p", { class: "muted small", children: "换算规则与 Excel 一致：消费日当天或之前最近的一条 → 不限日期的兜底汇率 → 之后最近的一条（标“估算”）→ 缺汇率（不算 0）。单笔交易上的手动汇率优先。" }), I("table", { class: "rates", children: [I("thead", { children: I("tr", { children: [I("th", { children: "生效日期" }), I("th", { children: "汇率" }), I("th", { children: "类型" }), I("th", {})] }) }), I("tbody", { children: e.rates.slice().sort((g, m) => (g.from + (g.effectiveDate ?? "")).localeCompare(m.from + (m.effectiveDate ?? ""))).map(g => I("tr", { children: [I("td", { children: g.effectiveDate ?? "不限（兜底）" }), I("td", { children: ["1 ", g.from, " = ", g.rate, " ", g.to] }), I("td", { children: g.mode === "manual" ? "手动" : g.mode === "purchase_cost" ? "购汇成本" : g.mode === "reference_daily" ? I("span", { title: `${g.provider ?? ""} · ${g.retrievedAt ?? ""}${g.notes ? " · " + g.notes : ""}`, children: "参考" }) : g.mode }), I("td", { children: I("button", { class: "btn btn-small", onClick: () => { $1(t, g); }, children: "删除" }) })] })) })] }), I("div", { class: "inline wrap", children: [I("label", { class: "inline-label", children: ["1", I("input", { class: "w5", placeholder: "JPY", value: a.from, onInput: g => c({ ...a, from: g.target.value }) })] }), I("label", { class: "inline-label", children: ["=", I("input", { class: "w8", inputMode: "decimal", placeholder: "0.047", value: a.rate, onInput: g => c({ ...a, rate: g.target.value }) }), " ", n.baseCurrency] }), I("label", { class: "inline-label", children: ["生效日期", I("input", { type: "date", value: a.date, onInput: g => c({ ...a, date: g.target.value }) })] }), I("button", { class: "btn btn-small", onClick: async () => { f(null); const g = a.from.trim().toUpperCase(), m = es(a.rate); if (!/^[A-Z]{3}$/.test(g) || g === n.baseCurrency)
                                return f("原币请填三位代码，且不能等于本位币"); if (m === null || m === "invalid" || m.startsWith("-") || !/[1-9]/.test(m))
                                return f("汇率必须是大于 0 的数字"); await D1(t, g, n.baseCurrency, m, a.date || null), c({ from: "", rate: "", date: "" }); }, children: "添加" })] }), I("p", { class: "muted small", children: "日期留空 = 兜底汇率。" }), d && I("p", { class: "error", children: d })] }), I("div", { class: "card", children: [I("h2", { children: "离线与存储" }), I("ul", { class: "plain", children: [I("li", { children: ["App 离线缓存：", s ? s.shell ? "✅ 已缓存，断网可打开" : s.supported ? "⏳ 尚未完成" : "❌ 当前浏览器或地址不支持（需要 https 或 localhost）" : "…"] }), s?.supported && ["paddle", "tess"].map(g => { const m = s.packs[g], b = g === "paddle" ? "中日英西欧识别包" : "韩泰越俄希腊识别包", y = !!m && m.total > 0 && m.done >= m.total; return I("li", { children: [b, "（约 ", m ? mr(m.bytesTotal) : "…", "）：", y ? "✅ 已下载，断网可识别" : `${dsActive() && !dsLoad().localFallback ? "未下载（已用 DeepSeek 识别，不会自动下载" : "未下载完（第一次识别时自动下载"}${m && m.done ? `，已有 ${m.done}/${m.total} 个文件` : ""}）`, " ", !y && I("button", { class: "btn btn-small", onClick: () => { dsAllowLocal(); Y1(g).catch(w => f(w.message)).then(p); }, children: "现在下载" })] }); }), r && I("li", { children: ["本机已用 ", mr(r.usage), " / 可用约 ", mr(r.quota)] }), r && I("li", { children: ["持久存储：", r.persisted ? "✅ 已开启（浏览器不会自动清理）" : "未开启，空间紧张时浏览器可能清理数据", " ", !r.persisted && I("button", { class: "btn btn-small", onClick: async () => { await navigator.storage?.persist?.(), await p(); }, children: "申请开启" })] }), I("li", { children: ["跨源隔离（多线程识别）：", self.crossOriginIsolated ? "✅" : "未开启（单线程，识别较慢）"] })] }), I("p", { class: "muted small", children: "账目和图片只存在这台设备的浏览器里，不上传。清除浏览器网站数据会删除它们，请定期导出数据包备份。" })] }), I("div", { class: "card", children: [I("h2", { children: "关于" }), I("div", { class: "form-actions", children: [I("button", { class: "btn", onClick: () => { t.set("onboardingDone", !1); }, children: "重新看新手引导" }), I("a", { class: "btn", href: "#/check", children: "自检" })] }), I("p", { class: "muted small", children: ["Receipt Atlas ", Ua, " · 本机设备 ID ", n.deviceId.slice(0, 8), "…"] })] })] }); }
const il = { paddle: "中日英识别模型", tess: "韩泰越俄希腊识别模型" };
function J1() { const { app: e } = zt(), [, t] = Fe(0); St(() => zd(() => t(r => r + 1)), []); const n = ["paddle", "tess"].map(v_).filter(r => r.active || r.error); return n.length ? I("div", { class: "banner", role: "status", "aria-live": "polite", children: n.map(r => { const i = r.total ? Math.min(100, Math.round(r.loaded / r.total * 100)) : 0; return r.error && !r.active ? I("div", { class: "banner-row banner-error", children: [I("span", { children: [il[r.pack], "下载失败：请检查网络后重试。已经下好的部分不会重新下载。"] }), I("button", { class: "btn btn-small", onClick: async () => { for (const s of await e.db.jobs.where("status").equals("failed").toArray())
                    await e.db.jobs.update(s.id, { status: "queued", error: null }); location.reload(); }, children: "重试" }), I("details", { class: "small", children: [I("summary", { children: "详情" }), r.error] })] }) : I("div", { class: "banner-row", children: [I("span", { children: ["正在下载", il[r.pack], " ", mr(r.loaded), " / ", mr(r.total), "（", i, "%）· 只需下载一次，之后断网也能识别"] }), I("div", { class: "progress", "aria-label": "下载进度", children: I("div", { class: "progress-bar", style: { width: `${i}%` } }) })] }); }) }) : null; }
function X1() { const { app: e } = zt(), [t, n] = Fe(null); if (St(() => { const s = () => { Ya().then(n); }; s(); const o = zd(s), a = e.subscribe(s); return () => { o(), a(); }; }, []), !t?.supported)
    return null; const pack = x_.find(language => language.tag === e.settings.ocrLanguage)?.engine === "tesseract" ? "tess" : "paddle";
    const r = t.packs[pack], i = !!r && r.done >= r.total && r.total > 0; return t.shell ? I("a", { href: "#/settings", class: `tag ${i ? "tag-ok" : ""}`, title: i ? "记账和识别都能断网使用" : (dsActive() ? "记账可以断网使用；识别用 DeepSeek（需联网）" : "记账可以断网使用；识别模型第一次拍票时下载"), children: i ? "✓ 可离线识别" : "✓ 可离线记账" }) : I("span", { class: "tag", children: "正在准备离线…" }); }
function Q1({ data: e }) { const { app: t } = zt(), [n, r] = Fe(!1), i = location.protocol === "file:"; return St(() => { i && t.store.version().then(s => r(s > (t.settings.exportedAtVersion ?? 0))); }, [e, t.settings.exportedAtVersion]), St(() => { if (!i || !n)
    return; const s = o => { o.preventDefault(), o.returnValue = ""; }; return addEventListener("beforeunload", s), () => removeEventListener("beforeunload", s); }, [n]), !i || !n ? null : I("div", { class: "banner", children: I("div", { class: "banner-row banner-error", children: I("span", { children: ["有改动还没导出。单文件版请在离开前 ", I("a", { href: "#/data", children: "导出数据包" }), " 保存（选“全部图片”）。"] }) }) }); }
async function ek() { const e = [], t = (o, a, c = "") => e.push({ name: o, ok: a, detail: c }); t("浏览器", null, navigator.userAgent), t("安全环境（https / localhost）", isSecureContext, location.protocol + "//" + location.host), t("从主屏图标打开", matchMedia("(display-mode: standalone)").matches || navigator.standalone === !0 || null, "不是也没关系；在浏览器里打开也能用"); try {
    const o = await new Promise((a, c) => { const d = indexedDB.open("ra-selftest", 1); d.onupgradeneeded = () => d.result.createObjectStore("s"), d.onsuccess = () => a(d.result), d.onerror = () => c(d.error); });
    await new Promise((a, c) => { const d = o.transaction("s", "readwrite"); d.objectStore("s").put(new Blob(["x"]), "k"), d.oncomplete = () => a(), d.onerror = () => c(d.error); }), o.close(), t("本机数据库（保存账目和照片）", !0);
}
catch (o) {
    t("本机数据库（保存账目和照片）", !1, String(o));
} try {
    await crypto.subtle.digest("SHA-256", new Uint8Array([1])), t("校验值计算（SHA-256）", !0);
}
catch (o) {
    t("校验值计算（SHA-256）", !1, String(o));
} t("WebAssembly（识别引擎）", typeof WebAssembly == "object"), t("多线程识别（更快）", self.crossOriginIsolated, self.crossOriginIsolated ? "" : "单线程也能用，只是慢一些"); try {
    const o = new OffscreenCanvas(4, 4);
    t("图片处理", !!o.getContext("2d"));
}
catch {
    t("图片处理", typeof document.createElement("canvas").getContext == "function", "用普通 canvas");
} const n = await Ya(); if (t("离线缓存", n.supported ? n.shell : !1, n.supported ? n.shell ? "App 已缓存，断网可打开" : "还没缓存完，请联网刷新一次" : "这个打开方式不支持离线缓存"), n.supported)
    for (const [o, a] of Object.entries(n.packs))
        t(`识别模型（${o === "paddle" ? "中日英" : "韩泰越俄希"}）`, a.done >= a.total, `${a.done}/${a.total} 个文件已在本机`); const r = await navigator.storage?.persisted?.().catch(() => !1); t("持久存储（不被浏览器自动清理）", r ?? null, r ? "" : "可在设置里申请开启"); const i = await navigator.storage?.estimate?.().catch(() => { }); i && t("可用空间", (i.quota ?? 0) > 2e8, `${Math.round((i.usage ?? 0) / 1e6)} MB 已用 / 约 ${Math.round((i.quota ?? 0) / 1e6)} MB`); for (const o of Rd) {
    const a = o.url({ pkg: "tesseract.js", ver: "7.0.0", file: "package.json", size: 0, sha256: "" }), c = performance.now();
    try {
        const d = await fetch(a, { mode: "cors", cache: "no-store", signal: AbortSignal.timeout(8e3) });
        t(`模型下载源：${o.name}`, d.ok, `${d.status}，${Math.round(performance.now() - c)} ms`);
    }
    catch (d) {
        t(`模型下载源：${o.name}`, !1, `${d.name}（${Math.round(performance.now() - c)} ms）`);
    }
} return t("当前联网", navigator.onLine), e; }
function tk() {
    const [e, t] = Fe(null), [n, r] = Fe(!1), [i, s] = Fe(null);
    return I("div", { class: "view", children: I("div", { class: "card", children: [I("h2", { children: "自检" }), I("p", { class: "muted small", children: "检查这台设备能不能正常使用。有 ❌ 的项目截图发给开发者即可。" }), I("div", { class: "form-actions", children: [I("button", { class: "btn btn-primary", disabled: n, onClick: async () => { r(!0); try {
                                t(await ek());
                            }
                            finally {
                                r(!1);
                            } }, children: n ? "检查中…" : "开始自检" }), I("label", { class: "btn", children: ["选一张照片测试", I("input", { type: "file", accept: "image/*", hidden: !0, onChange: o => { const a = o.target.files?.[0]; a && s(`✅ 读到照片：${a.name || "（相机）"}，${Math.round(a.size / 1024)} KB，${a.type || "未知类型"}`); } })] }), I("button", { class: "btn", onClick: () => ys(new Blob([`票据记账自检：能下载文件
`], { type: "text/plain" }), "自检-下载测试.txt"), children: "测试导出文件" })] }), i && I("p", { class: "ok", children: i }), e && I("table", { class: "rates", children: I("tbody", { children: e.map(o => I("tr", { children: [I("td", { children: o.ok === null ? "ℹ️" : o.ok ? "✅" : "❌" }), I("td", { children: o.name }), I("td", { class: "muted small", children: o.detail })] })) }) }), I("p", { class: "muted small", children: "离线测试：装好后打开飞行模式，从主屏图标打开，看能不能记账、能不能识别。" })] }) });
}
const sl = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1, ol = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === !0, $o = [{ title: "欢迎使用票据记账", body: () => I(_n, { children: [I("p", { children: ["拍小票，自动识别金额、日期、币种，生成账目。", I("strong", { children: "账目和照片只存在这台设备上" }), "，不上传到任何服务器（除非你在设置里开启 DeepSeek 识别，那时只把小票照片发给 DeepSeek）。"] }), sl() && !ol() && I("p", { class: "hint", children: ["iPhone / iPad：点 Safari 底部的 ", I("strong", { children: "分享" }), " 按钮 → ", I("strong", { children: "添加到主屏幕" }), "。以后从主屏图标打开，断网也能用。"] }), !sl() && !ol() && I("p", { class: "hint", children: ["手机上可以在浏览器菜单里选 ", I("strong", { children: "添加到主屏幕 / 安装应用" }), "，以后像 App 一样打开，断网也能用。"] })] }) }, { title: "① 拍第一张小票", body: () => I(_n, { children: [I("p", { children: ["点下方 ", I("strong", { children: "📷 拍票" }), "。可以直接拍照，也可以从相册选（能多选）。"] }), I("p", { children: ["长小票可以选“长票分段拍”，从上到下拍 2–3 张，", I("strong", { children: "相邻两张重叠两三行" }), "，会自动拼起来。"] }), I("p", { class: "muted small", children: "两种识别方式：① 本机识别，第一次要先下载识别模型（约 35 MB，有进度条，只下一次），之后断网也能识别；② 在 ⚙️ 设置 里填 DeepSeek Key，通常更准，不用下载模型，但需要联网，照片会发给 DeepSeek。" })] }) }, { title: "② 看一眼，点确认", body: () => I(_n, { children: [I("p", { children: ["识别完的记录会出现在 ", I("strong", { children: "✅ 审核" }), "。拿不准的地方（比如小票上没写币种、日期是 03/04 这种）程序不会乱填，会给一个建议，", I("strong", { children: "点一下就确认" }), "。同一天的可以一次全部确认。"] }), I("p", { children: "打开一条记录可以对照照片修改任何字段。" })] }) }, { title: "③ 备份和换设备", body: () => I(_n, { children: [I("p", { children: ["在 ", I("strong", { children: "⇅ 导入导出" }), "："] }), I("ul", { class: "plain", children: [I("li", { children: [I("strong", { children: "导出数据包" }), "：在另一台设备上“导入”就能合并，不会重复。也是备份。"] }), I("li", { children: [I("strong", { children: "导出 Excel" }), "：在 Excel / WPS 里查看、修改，改完可以再导回来。"] })] }), I("p", { class: "warn small", children: "清除浏览器数据会删掉本机账目，请定期导出数据包。" })] }) }];
function nk({ onDone: e }) { const [t, n] = Fe(0), r = $o[t], i = t === $o.length - 1; return I("div", { class: "modal-backdrop", role: "dialog", "aria-modal": "true", "aria-labelledby": "ob-title", children: I("div", { class: "modal card", children: [I("div", { class: "ob-dots", "aria-hidden": "true", children: $o.map((s, o) => I("span", { class: o === t ? "on" : "" })) }), I("h2", { id: "ob-title", children: r.title }), I("div", { class: "ob-body", children: r.body() }), I("div", { class: "form-actions", children: [I("button", { class: "btn", onClick: e, children: "跳过" }), I("span", { class: "spacer" }), t > 0 && I("button", { class: "btn", onClick: () => n(t - 1), children: "上一步" }), I("button", { class: "btn btn-primary", onClick: () => i ? (e(), location.hash = "/capture") : n(t + 1), children: i ? "开始拍第一张" : "下一步" })] })] }) }); }
const al = [{ path: "/list", icon: "📒", label: "账目" }, { path: "/capture", icon: "📷", label: "拍票" }, { path: "/review", icon: "✅", label: "审核" }, { path: "/data", icon: "⇅", label: "导入导出" }, { path: "/settings", icon: "⚙️", label: "设置" }];
function rk({ app: e, queue: t }) { const n = uw(e); lw(e); const [r] = hw(), i = n.transactions.filter(c => c.deletedAt === null && c.reviewStatus !== "confirmed").length, s = n.jobs.filter(c => c.status === "queued" || c.status === "running").length; let o; r.startsWith("/tx/") ? o = I(F1, { id: r.slice(4), data: n }) : r === "/capture" ? o = I(U1, { data: n }) : r === "/review" ? o = I(Z1, { data: n }) : r === "/data" ? o = I(W1, { data: n }) : r === "/settings" ? o = I(q1, { data: n }) : r === "/check" ? o = I(tk, {}) : o = I(x1, { data: n }); const a = r.startsWith("/tx/") ? "记录详情" : r === "/check" ? "自检" : al.find(c => r.startsWith(c.path))?.label ?? "账目"; return I(qd.Provider, { value: { app: e, queue: t }, children: I("div", { class: "shell", children: [I("nav", { class: "nav", "aria-label": "主菜单", children: [I("div", { class: "brand", children: [I("svg", { width: "28", height: "28", viewBox: "0 0 512 512", "aria-hidden": "true", children: [I("rect", { width: "512", height: "512", rx: "96", fill: "#1f4fb8" }), I("path", { d: "M150 96h212v320l-35-24-35 24-36-24-35 24-36-24-35 24z", fill: "#fff" }), I("rect", { x: "190", y: "290", width: "132", height: "26", rx: "10", fill: "#e8a33b" })] }), " ", I("span", { children: "票据记账" })] }), al.map(c => I("a", { href: `#${c.path}`, class: `nav-item ${r.startsWith(c.path) || c.path === "/list" && r.startsWith("/tx/") ? "active" : ""}`, "aria-current": r.startsWith(c.path) ? "page" : void 0, children: [I("span", { class: "nav-icon", "aria-hidden": "true", children: c.icon }), I("span", { class: "nav-label", children: c.label }), c.path === "/review" && i > 0 && I("span", { class: "badge", children: i }), c.path === "/capture" && s > 0 && I("span", { class: "badge badge-busy", children: s })] }))] }), I("main", { class: "main", children: [I("header", { class: "topbar", children: [I("h1", { children: a }), t.current && I("span", { class: "muted small", children: [t.current.label, " ", Math.round(t.current.fraction * 100), "%"] }), I("span", { class: "spacer" }), !navigator.onLine && I("span", { class: "tag", children: "当前离线" }), I(X1, {})] }), I(J1, {}), I(Q1, { data: n }), o] }), !e.settings.onboardingDone && I(nk, { onDone: () => { e.set("onboardingDone", !0); } })] }) }); }
async function ik() { const e = document.getElementById("app"); try {
    const t = await new W0().init(), n = new Sb(t);
    n.start(), Kh(I(rk, { app: t, queue: n }), e), V1(() => t.emit()), window.__atlas = { app: t, queue: n };
}
catch (t) {
    e.innerHTML = `<div style="padding:24px;font-family:sans-serif"><h2>无法打开本地数据库</h2><p>${String(t.message ?? t)}</p><p>如果是隐私/无痕模式，请改用普通窗口。</p></div>`;
} }
ik();
export { Lt as D, Hd as J, Sn as _, Zr as a, sk as b, Li as c, kd as g, uf as m, j_ as p };
