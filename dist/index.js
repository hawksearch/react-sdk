import e from "i18next";
import { initReactI18next as t, useTranslation as n } from "react-i18next";
import r, { useContext as i, useEffect as a, useId as o, useLayoutEffect as s, useMemo as c, useRef as l, useState as u, useSyncExternalStore as d } from "react";
import { Fragment as f, jsx as p, jsxs as m } from "react/jsx-runtime";
import h from "downshift";
// src/util/i18n.ts
e.use(t).init({
	interpolation: { escapeValue: !1 },
	keySeparator: !1,
	lng: "en",
	resources: {}
});
var g = e, _ = "https://dashboard-na.hawksearch.com";
function v(e) {
	let t = new URL(e, "http://localhost").pathname;
	return t.length > 1 ? t.replace(/\/+$/, "") : "";
}
function y(e) {
	let t = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0)), n = t.searchPageUrl || "/search";
	return {
		dashboardUrl: _,
		removeSearchParams: !0,
		negativeFacetValuePrefix: "-",
		followRedirects: !0,
		updatePageMeta: !0,
		trackPageLoad: !0,
		autocompleteDebounce: 200,
		...t,
		searchPageUrl: n,
		siteDirectory: t.siteDirectory === void 0 ? v(n) : v(t.siteDirectory || "/"),
		enableTrackEvent: t.enableTrackEvent ?? !!t.trackEventUrl
	};
}
function b(e, t) {
	return !t || e === t || e === t + "/" || e.startsWith(t + "/");
}
// src/components/ConfigProvider.tsx
var x = r.createContext({});
function S({ config: e, children: t }) {
	let n = c(() => y(e), [e]);
	return /* @__PURE__ */ p(x.Provider, {
		value: { config: n },
		children: t
	});
}
function C() {
	let e = i(x);
	if (!e.config) throw Error("No HawksearchConfig is available, did you forget to wrap your components in a Hawksearch component?");
	return e;
}
// src/store/Store.ts
var w = /* @__PURE__ */ function(e) {
	return e[e.NotSelected = 0] = "NotSelected", e[e.Selected = 1] = "Selected", e[e.Negated = 2] = "Negated", e;
}({}), T = class {
	constructor(e) {
		Object.assign(this, e);
	}
	get isInitialLoad() {
		return this.isLoading && !this.searchResults;
	}
	isFacetSelected(e, t, n) {
		let r = typeof e == "string" ? e : e.Name, i = typeof e == "string" ? e : e.selectionField, a = typeof t == "string" ? t : t.Value, o = typeof t == "string" ? t : t.Label;
		if (!a) return console.error(`Facet ${r} (${i}) has no facet value for ${o}`), { state: 0 };
		let s = this.pendingSearch.FacetSelections;
		if (!s || !s[i]) return { state: 0 };
		let c = s[i].indexOf(a), l = s[i].indexOf(`${n}${a}`);
		return c === -1 ? l === -1 ? { state: 0 } : {
			state: 2,
			selectedValue: `${n}${a}`,
			selectionIndex: l
		} : {
			state: 1,
			selectedValue: a,
			selectionIndex: c
		};
	}
	get facetSelections() {
		let { pendingSearch: { FacetSelections: e, SearchWithin: t }, searchResults: n, negativeFacetValuePrefix: r } = this, i = {};
		if (!e && !t) return i;
		let a = n ? n.Facets : null;
		if (!a) return i;
		if (t) {
			let e = a.find((e) => e.selectionField === "searchWithin");
			e && (i.searchWithin = {
				facet: e,
				label: e.Name,
				items: [{
					label: t,
					value: t
				}]
			});
		}
		return e && Object.keys(e).forEach((t) => {
			let n = e[t];
			if (!n) return;
			let o = a.find((e) => e.selectionField === t);
			if (!o) return;
			let s = [];
			if (o.FieldType === "range") n.forEach((e) => {
				s.push({
					label: e,
					value: e
				});
			});
			else if (o.FieldType === "tab") return;
			else n.forEach((e) => {
				let t = this.findMatchingValue(e, o.Values, r);
				t && t.Label && s.push({
					label: t.Label,
					value: e,
					path: t.Path
				});
			});
			i[t] = {
				facet: o,
				label: o.Name,
				items: s
			};
		}), i;
	}
	findMatchingValue(e, t, n) {
		let r = null;
		if (!t || t.length === 0) return null;
		for (let i of t) if (r = i.Value !== e && `${n}${i.Value}` !== e ? this.findMatchingValue(e, i.Children, n) : i) return r;
		return r;
	}
}, E = class {
	constructor(e) {
		Object.assign(this, e), this.Items = e.Items.map((e) => new ee(e));
	}
}, ee = class {
	constructor(e) {
		Object.assign(this, e);
	}
}, D = class {
	getDocumentValue(e) {
		if (this.Document) {
			let t = this.Document[e];
			if (t && t.length > 0) return t[0];
		}
	}
	getHittedChildAttributeValue(e) {
		if (!this.Document) return;
		let t = this.Document.hawk_child_attributes_hits;
		if (!t || t.length === 0) return;
		let n = t[0].Items[0];
		if (n && n[e] && n[e].length > 0) return n[e][0];
	}
	constructor(e) {
		Object.assign(this, e);
	}
}, te = class {
	constructor(e) {
		Object.assign(this, e), this.Items = e.Items.map((e) => new O(e));
	}
}, O = class {
	constructor(e) {
		Object.assign(this, e);
	}
}, ne = class {
	constructor(e) {
		Object.assign(this, e), Object.keys(e).forEach((t) => {
			let n = e[t];
			this[t] = new k(n);
		});
	}
}, k = class {
	constructor(e) {
		Object.assign(this, e), this.Items = e.Items.map((e) => new re(e));
	}
}, re = class {
	constructor(e) {
		Object.assign(this, e);
	}
}, ie = class {
	constructor(e) {
		Object.assign(this, e);
	}
}, A = class {
	constructor(e) {
		Object.assign(this, e);
	}
}, ae = class {
	constructor(e) {
		Object.assign(this, e);
	}
}, oe = class {
	get shouldTruncate() {
		return this.DisplayType === "truncating" && this.Values.length > this.TruncateThreshold;
	}
	get shouldSearch() {
		return this.IsSearch && this.Values.length > this.SearchThreshold;
	}
	get selectionField() {
		return this.ParamName ? this.ParamName : this.Field;
	}
	constructor(e) {
		Object.assign(this, e), this.SwatchData = e.SwatchData.map((e) => new A(e)), this.Ranges = e.Ranges.map((e) => new ae(e)), this.Values = e.Values.map((e) => new ie(e));
	}
}, se = class e {
	constructor(t) {
		Object.assign(this, t), t.Parent && (this.Parent = new e(t.Parent)), this.Rules = t.Rules ? t.Rules.map((t) => new e(t)) : [];
	}
}, ce = /* @__PURE__ */ function(e) {
	return e[e.Group = 0] = "Group", e[e.Eval = 1] = "Eval", e;
}({}), le = /* @__PURE__ */ function(e) {
	return e[e.All = 0] = "All", e[e.Any = 1] = "Any", e[e.None = 2] = "None", e;
}({}), ue = class {
	constructor(e) {
		Object.assign(this, e), this.Rule = new se(this.Rule);
	}
}, j = class {
	constructor(e) {
		Object.assign(this, e), e && e.Items && (this.Items = e.Items ? e.Items.map((e) => new et(e)) : []);
	}
}, de = class {
	constructor(e) {
		Object.assign(this, e), e && e.Items && (this.Items = e.Items ? e.Items.map((e) => new tt(e)) : []);
	}
}, M = class {
	constructor(e) {
		Object.assign(this, e), e.FeaturedItems && (this.FeaturedItems = e.FeaturedItems.map((e) => new D(e))), e.Trigger && (this.Trigger = new ue(e.Trigger));
	}
}, et = class extends M {
	constructor(e) {
		super(e), Object.assign(this, e), this.Items = e.Items.map((e) => new D(e));
	}
}, tt = class extends M {
	constructor(e) {
		super(e), Object.assign(this, e);
	}
}, nt = class {
	constructor(e) {
		Object.assign(this, e), this.Items = e.Items.map((e) => new M(e));
	}
}, rt = class {
	constructor(e) {
		Object.assign(this, e), this.Pagination = new E(e.Pagination), this.Merchandising = new de(e.Merchandising), this.FeaturedItems = new j(e.FeaturedItems), this.Results = e.Results.map((e) => new D(e)), this.Facets = e.Facets.map((e) => new oe(e)), this.PageContent = e.PageContent ? e.PageContent.map((e) => new nt(e)) : [], this.Selections = new ne(e.Selections), this.Sorting = new te(e.Sorting);
	}
}, N = /* @__PURE__ */ function(e) {
	return e.Image = "image", e.Widget = "widget", e.Featured = "featured", e.Custom = "custom", e.LandingPage = "landingPage", e;
}({}), it = /* @__PURE__ */ function(e) {
	return e[e.item = 1] = "item", e[e.landing = 2] = "landing", e[e.cart = 3] = "cart", e[e.order = 4] = "order", e[e.custom = 5] = "custom", e;
}(it || {}), at = /* @__PURE__ */ function(e) {
	return e[e.Initial = 1] = "Initial", e[e.Refinement = 2] = "Refinement", e;
}({}), ot = {
	Click: "click",
	Cart: "",
	CopyRequestTracking: "",
	RequestTracking: "",
	Search: "searchtracking",
	Sale: "sale",
	RecommendationImpression: "",
	RecommendationClick: "recommendationclick",
	Rate: "rate",
	PageLoad: "pageload",
	Identify: "",
	BannerImpression: "bannerimpression",
	BannerClick: "bannerclick",
	AutocompleteClick: "autocompleteclick",
	Add2CartMultiple: "add2cartmultiple",
	Add2Cart: "add2cart",
	AutoCompleteItemClick: "autocompleteitemclick",
	AutoCompleteCategoryClick: "autocompletecategoryclick"
}, st = [
	"add2cartmultiple",
	"rate",
	"recommendationclick",
	"click",
	"pageload",
	"searchtracking",
	"autocompleteclick",
	"bannerclick",
	"bannerimpression",
	"sale",
	"add2cart",
	"autocompleteitemclick",
	"autocompletecategoryclick"
], P = class e {
	constructor() {}
	static getInstance(t) {
		return e.instance ||= new e(), e.instance;
	}
	setTrackingURL(e) {
		this.trackingURL = e;
	}
	getTrackingURL() {
		return this.trackingURL;
	}
	setClientGUID(e) {
		this.clientGUID = e;
	}
	getClientGUID() {
		return this.clientGUID;
	}
	configure(e) {
		let t = e.enableTrackEvent ?? !!e.trackEventUrl;
		this.trackingURL = t && e.trackEventUrl ? e.trackEventUrl : "", this.clientGUID = e.clientGuid, this.trackConfig = e.trackConfig, e.language && (this.language = e.language);
	}
	getVisitorExpiry() {
		let e = /* @__PURE__ */ new Date();
		return e.setTime(e.getTime() + 31104e6), e.toUTCString();
	}
	getVisitExpiry() {
		let e = /* @__PURE__ */ new Date();
		return e.setTime(e.getTime() + 144e5), e.toUTCString();
	}
	setLanguage(e) {
		this.language = e;
	}
	getLanguageParams() {
		let e = {};
		return this.language && (e = { CustomDictionary: { language: this.language } }), e;
	}
	createGuid() {
		let e = [], t = "0123456789abcdef";
		for (let n = 0; n < 36; n++) e[n] = t.substr(Math.floor(Math.random() * 16), 1);
		return e[14] = "4", e[19] = t.substr(e[19] & 3 | 8, 1), e[8] = e[13] = e[18] = e[23] = "-", e.join("");
	}
	setTrackConfig(e) {
		this.trackConfig = e;
	}
	getCookie(e) {
		let t = e + "=", n = document.cookie.split(";");
		for (let e = 0; e < n.length; e++) {
			let r = n[e];
			for (; r.charAt(0) === " ";) r = r.substring(1, r.length);
			if (r.indexOf(t) === 0) return r.substring(t.length, r.length);
		}
		return null;
	}
	setCookie(e, t, n) {
		let r;
		r = n ? "; expires=" + n : "", document.cookie = e + "=" + t + r + "; path=/";
	}
	writePageLoad(e, t = void 0) {
		let n = document.documentElement, r = {
			PageTypeId: it[e],
			RequestPath: window.location.pathname,
			Qs: window.location.search,
			ViewportHeight: n.clientHeight,
			ViewportWidth: n.clientWidth
		};
		t && (r.UniqueId = t);
		let i = {
			EventType: 1,
			EventData: btoa(JSON.stringify(r))
		};
		this.mr(i);
	}
	writeSearchTracking(e, t, n) {
		let r = this.createGuid();
		t === 1 && this.setCookie("hawk_query_id", r);
		let i = this.getCookie("hawk_query_id") || r, a = document.documentElement, o = {
			EventType: 2,
			EventData: btoa(JSON.stringify({
				QueryId: i,
				TrackingId: e,
				TypeId: t,
				ViewportHeight: a.clientHeight,
				ViewportWidth: a.clientWidth,
				keyword: encodeURIComponent(n)
			}))
		};
		this.mr(o);
	}
	writeClick(e, t, n, r) {
		let i = document.documentElement, a = {
			EventType: 3,
			EventData: btoa(JSON.stringify({
				Url: r,
				Qs: window.location.search,
				RequestPath: window.location.pathname,
				TrackingId: n,
				UniqueId: t,
				ViewportHeight: i.clientHeight,
				ViewportWidth: i.clientWidth,
				ScrollX: window.scrollX,
				ScrollY: window.scrollY,
				MouseX: e.clientX,
				MouseY: e.clientY
			}))
		};
		this.mr(a);
	}
	writeBannerClick(e, t, n) {
		let r = {
			EventType: 7,
			EventData: btoa(JSON.stringify({
				CampaignId: t,
				BannerId: e,
				TrackingId: n
			}))
		};
		this.mr(r);
	}
	writeBannerImpression(e, t, n) {
		let r = {
			EventType: 8,
			EventData: btoa(JSON.stringify({
				CampaignId: t,
				BannerId: e,
				TrackingId: n
			}))
		};
		this.mr(r);
	}
	writeSale(e, t, n, r, i, a) {
		let o = {
			EventType: 6,
			EventData: btoa(JSON.stringify({
				OrderNo: e,
				ItemList: t,
				Total: n,
				Tax: i,
				SubTotal: r,
				Currency: a
			}))
		};
		this.mr(o);
	}
	writeAdd2Cart(e, t, n, r) {
		let i = {
			EventType: 4,
			EventData: btoa(JSON.stringify({
				UniqueId: e,
				Quantity: n,
				Price: t,
				Currency: r
			}))
		};
		this.mr(i);
	}
	writeAdd2CartMultiple(e) {
		let t = {
			EventType: 14,
			EventData: btoa(JSON.stringify({ ItemsList: e }))
		};
		this.mr(t);
	}
	writeRate(e, t) {
		let n = {
			EventType: 5,
			EventData: btoa(JSON.stringify({
				UniqueId: e,
				Value: t
			}))
		};
		this.mr(n);
	}
	writeRecommendationClick(e, t, n, r) {
		let i = {
			EventType: 10,
			EventData: btoa(JSON.stringify({
				ItemIndex: n,
				RequestId: r,
				UniqueId: t,
				WidgetGuid: e
			}))
		};
		this.mr(i);
	}
	writeAutoCompleteClick(e, t, n, r) {
		if (!e || !String(e).trim()) return;
		let i = {
			EventType: 11,
			EventData: btoa(JSON.stringify({
				Keyword: e,
				Name: n,
				SuggestType: t,
				Url: r
			}))
		};
		this.mr(i);
	}
	writeAutoCompleteCategoryClick(e, t, n) {
		let r = {
			EventType: 17,
			EventData: btoa(JSON.stringify({
				Field: e,
				Value: t,
				Url: n
			}))
		};
		this.mr(r);
	}
	writeAutoCompleteItemClick(e, t) {
		if (!e) return;
		let n = {
			EventType: 18,
			EventData: btoa(JSON.stringify({
				ItemId: e,
				Url: t
			}))
		};
		this.mr(n);
	}
	async mr(e) {
		let t = this.getCookie("hawk_visit_id"), n = this.getCookie("hawk_visitor_id"), r = this.getLanguageParams();
		t ||= (this.setCookie("hawk_visit_id", this.createGuid(), this.getVisitExpiry()), this.getCookie("hawk_visit_id")), n ||= (this.setCookie("hawk_visitor_id", this.createGuid(), this.getVisitorExpiry()), this.getCookie("hawk_visitor_id"));
		let i = Object.assign({
			ClientGuid: this.clientGUID,
			VisitId: t,
			VisitorId: n
		}, r, e);
		await fetch(this.trackingURL, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(i),
			keepalive: !0
		}).catch((e) => {
			console.error("HawkSearch tracking error:", e);
		});
	}
	track(e, t) {
		if (this.trackingURL && this.clientGUID && this.isEnabled(e)) switch (e.toLowerCase()) {
			case "pageload": return this.writePageLoad(t.pageType, t.uniqueId);
			case "searchtracking": return this.writeSearchTracking(t.trackingId, t.typeId, t.keyword);
			case "click": return this.writeClick(t.event, t.uniqueId, t.trackingId, t.url);
			case "bannerclick": return this.writeBannerClick(t.bannerId, t.campaignId, t.trackingId);
			case "bannerimpression": return this.writeBannerImpression(t.bannerId, t.campaignId, t.trackingId);
			case "sale": return this.writeSale(t.orderNo, t.itemList, t.total, t.subTotal, t.tax, t.currency);
			case "add2cart": return this.writeAdd2Cart(t.uniqueId, t.price, t.quantity, t.currency);
			case "add2cartmultiple": return this.writeAdd2CartMultiple(t);
			case "rate": return this.writeRate(t.uniqueId, t.value);
			case "recommendationclick": return this.writeRecommendationClick(t.widgetGuid, t.uniqueId, t.itemIndex, t.requestId);
			case "autocompleteclick": return this.writeAutoCompleteClick(t.keyword, t.suggestType, t.name, t.url);
			case "autocompleteitemclick": return this.writeAutoCompleteItemClick(t.itemId, t.url);
			case "autocompletecategoryclick": return this.writeAutoCompleteCategoryClick(t.field, t.value, t.url);
		}
	}
	isEnabled(e) {
		return !(!st.includes(String(e).toLowerCase()) || this.trackConfig && !this.trackConfig.find((t) => ot[t] === String(e).toLowerCase()));
	}
}.getInstance(), F = /* @__PURE__ */ function(e) {
	return e.Checkbox = "checkbox", e.NestedCheckbox = "nestedcheckbox", e.Link = "link", e.Nestedlink = "nestedlinklist", e.Slider = "slider", e.Swatch = "swatch", e.Rating = "rating", e.Size = "size", e.SearchWithin = "search", e.RecentSearches = "recentsearches", e.RelatedSearches = "related", e.OpenRange = "openRange", e.Distance = "distance", e;
}({}), ct = () => {
	let e = /* @__PURE__ */ new Date();
	return e.setTime(e.getTime() + 31104e6), e.toUTCString();
}, lt = () => {
	let e = /* @__PURE__ */ new Date();
	return e.setTime(e.getTime() + 144e5), e.toUTCString();
}, ut = () => {
	let e = [], t = "0123456789abcdef";
	for (let n = 0; n < 36; n++) e[n] = t.substr(Math.floor(Math.random() * 16), 1);
	return e[14] = "4", e[19] = t.substr(e[19] & 3 | 8, 1), e[8] = e[13] = e[18] = e[23] = "-", e.join("");
}, I = (e) => {
	let t = e + "=", n = document.cookie.split(";");
	for (let e = 0; e < n.length; e++) {
		let r = n[e];
		for (; r.charAt(0) === " ";) r = r.substring(1, r.length);
		if (r.indexOf(t) === 0) return r.substring(t.length, r.length);
	}
	return null;
}, L = (e, t, n) => {
	let r;
	r = n ? "; expires=" + n : "", document.cookie = e + "=" + t + r + "; path=/";
};
function dt() {
	let e = /* @__PURE__ */ new Date();
	return e.setTime(e.getTime() + 432e5), e.toUTCString();
}
var en = (e, t) => {
	if (!e) return {};
	let n = {};
	return (e || "").split(",").forEach((e) => {
		let r = e.split("|");
		t ? r.length > 2 && (n[r[0]] = n[r[0]] || {}, n[r[0]][r[1]] = r[2]) : n[r[0]] = r[1];
	}), n;
};
function tn(e) {
	let t = [];
	return Object.keys(e).forEach((n) => {
		if (typeof e[n] == "object") Object.keys(e[n]).forEach((r, i) => {
			let a = n + "|" + r + "|" + e[n][r];
			t.push(a);
		});
		else {
			let r = n + "|" + e[n];
			t.push(r);
		}
	}), t.join(",");
}
var nn = (e, t) => {
	let n = I(F.RecentSearches);
	if (!n) {
		e ? L(F.RecentSearches, `${e}|${t}|1`, dt()) : L(F.RecentSearches, `${t}|1`, dt());
		return;
	}
	let r = en(n, e);
	e ? (r[e] = r[e] && typeof r[e] == "object" ? r[e] : {}, r[e][t] ? r[e][t] = Number(r[e][t]) + 1 : r[e] = {
		...r[e],
		[t]: 1
	}) : r[t] ? r[t] = Number(r[t]) + 1 : r = {
		...r,
		[t]: 1
	};
	let i = tn(r);
	L(F.RecentSearches, i, dt());
}, rn = (e) => {
	document.cookie = e + "=;expires=Thu, 01 Jan 1970 00:00:01 GMT;";
};
// src/net/HawkClient.ts
function R(e) {
	return e?.name === "AbortError";
}
var an = class {
	constructor(e) {
		this.baseUrl = e.apiUrl, this.searchUrl = e.searchUrl || "/api/v2/search", this.autocompleteUrl = e.autocompleteUrl || "/api/autocomplete";
	}
	search(e, t) {
		return this.post(this.searchUrl, e, t);
	}
	autocomplete(e, t) {
		return this.post(this.autocompleteUrl, e, t);
	}
	async post(e, t, n) {
		if (!this.baseUrl) throw Error("HawkSearch: set apiUrl in the configuration, e.g. https://<engine>.searchapi-na.hawksearch.com");
		let r = await fetch(new URL(e, this.baseUrl).href, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(t),
			signal: n
		});
		if (!r.ok) throw Error(`HawkSearch ${e} answered ${r.status} ${r.statusText}`);
		return await r.json();
	}
}, z = /* @__PURE__ */ function(e) {
	return e.keyword = "keyword", e.sort = "sort", e.pg = "pg", e.lp = "lp", e.PageId = "PageId", e.lpurl = "lpurl", e.mpp = "mpp", e.searchWithin = "searchWithin", e.is100Coverage = "is100Coverage", e.indexName = "indexName", e.ignoreSpellcheck = "ignoreSpellcheck", e.language = "language", e;
}(z || {}), on = [];
function B(e) {
	on.includes(e) || on.push(e);
}
function sn(e) {
	let t = new URLSearchParams(function(e) {
		return e && typeof e == "string" && e.length ? (e[0] === "?" && (e = e.slice(1)), e.split("&").map((e) => {
			let t = e.split("=");
			return t.length === 2 ? t : t.length > 2 ? [t[0], t.slice(1).join("=")] : [t.join(""), ""];
		})) : e;
	}(e)), n = {}, r = {};
	return t.forEach((e, t) => {
		if (z[t]) t === "keyword" ? n[t] = e : n[t] = encodeURIComponent(e);
		else {
			if (!e || [
				"prv",
				"hawkaid",
				"token",
				"refreshToken"
			].indexOf(t) !== -1) return;
			let n = e.split(",");
			z[t.split("-")[0]] ? r[t.split("-")[0]] = n.map((e) => decodeURIComponent(e).replace("::", ",")) : r[t] = n.map((e) => decodeURIComponent(e).replace("::", ","));
		}
	}), {
		defaul: n,
		facet: r
	};
}
function cn(e, t) {
	let n = (t || "").replace(/\/+$/, "");
	if (n && e !== n && !e.startsWith(n + "/")) return;
	let r = e.slice(n.length);
	return r && r !== "/" ? r : void 0;
}
function ln(e) {
	return e.endsWith("/") ? e.replace(/\/+$/, "") : e + "/";
}
function un(e) {
	return !e.Name && !e.PageHeading && !(e.Pagination && e.Pagination.NofResults);
}
function dn(e, t) {
	let n = er(e.search), r = cn(e.pathname, t);
	return r && (n.CustomUrl = r), n;
}
function er(e) {
	let { defaul: t, facet: n } = sn(e), { keyword: r, sort: i, pg: a, mpp: o, lp: s, PageId: c, lpurl: l, searchWithin: u, indexName: d, ignoreSpellcheck: f } = t, p = s || c;
	return {
		Keyword: l || p ? "" : r,
		SortBy: i,
		PageNo: a ? Number(a) : void 0,
		MaxPerPage: o ? Number(o) : void 0,
		PageId: p ? Number(p) : void 0,
		CustomUrl: l,
		SearchWithin: u,
		FacetSelections: n,
		IndexName: d,
		IgnoreSpellcheck: f ? f === "true" : void 0
	};
}
function tr(e) {
	let t = [];
	for (let n in e.default) if (e.default.hasOwnProperty(n)) {
		let r = e.default[n];
		if (r == null) continue;
		if (typeof n != "string") throw Error(`${n} must be a string`);
		n === "keyword" ? t.push(n + "=" + encodeURIComponent(nr(r))) : t.push(n + "=" + encodeURIComponent(r));
	}
	for (let n in e.facet) if (e.facet.hasOwnProperty(n)) {
		let r = e.facet[n];
		if (r) {
			let e = [];
			for (let t of r) on.includes(n) && (t = t.replace(",", "::")), e.push(encodeURIComponent(t));
			z[n] ? t.push(n + "-facet=" + e.join(",")) : t.push(n + "=" + e.join(","));
		}
	}
	return "?" + t.join("&");
}
function V(e) {
	return tr({
		default: {
			keyword: e.Keyword,
			sort: e.SortBy,
			pg: e.PageNo ? String(e.PageNo) : void 0,
			mpp: e.MaxPerPage ? String(e.MaxPerPage) : void 0,
			searchWithin: e.SearchWithin,
			indexName: e.IndexName,
			language: e.Language,
			ignoreSpellcheck: !e.IgnoreSpellcheck || !e.IgnoreSpellcheck ? void 0 : String(e.IgnoreSpellcheck)
		},
		facet: { ...e.FacetSelections }
	});
}
function nr(e) {
	try {
		return decodeURIComponent(e);
	} catch {
		return e;
	}
}
// src/util/MergableState.ts
function rr(e, t) {
	let [n, r] = u(new t(e));
	return [n, function(e) {
		r(typeof e == "function" ? (n) => {
			let r = e(n);
			return new t({
				...n,
				...r
			});
		} : (n) => new t({
			...n,
			...e
		}));
	}];
}
// src/store/HawkState.ts
function ir(e) {
	try {
		return decodeURIComponent(e);
	} catch {
		return e;
	}
}
function ar(e) {
	let t = e.HeaderTitle || e.PageHeading || e.Name;
	if (t && (document.title = t), e.MetaDescription) {
		let t = document.querySelector("meta[name=\"description\"]");
		t || (t = document.createElement("meta"), t.setAttribute("name", "description"), document.head.appendChild(t)), t.setAttribute("content", e.MetaDescription);
	}
}
function or(e) {
	let { config: t } = C(), n = new an(t), [r, i] = rr(new T({
		pendingSearch: e || {},
		isLoading: !!(e && Object.keys(e).length),
		negativeFacetValuePrefix: t.negativeFacetValuePrefix || "-",
		language: new URLSearchParams(location.search).get("language") || t.language
	}), T);
	a(() => {
		let e = new AbortController();
		return Object.keys(r.pendingSearch).length && o(e.signal), () => {
			e.abort();
		};
	}, [r.pendingSearch]);
	async function o(e) {
		i({ isLoading: !0 });
		let a = null, o = dn(location, t.siteDirectory || ""), s = {
			...r.pendingSearch,
			ClientGuid: t.clientGuid,
			ClientData: d(),
			Keyword: r.pendingSearch.Keyword ? ir(r.pendingSearch.Keyword) : r.pendingSearch.Keyword,
			SearchWithin: r.pendingSearch.SearchWithin ? ir(ir(r.pendingSearch.SearchWithin)) : r.pendingSearch.SearchWithin
		};
		if (o.CustomUrl && (s.CustomUrl = o.CustomUrl), t.indexName && (s.IndexName = t.indexName), t.indexNameRequired && !s.IndexName) {
			i({ isLoading: !1 });
			return;
		}
		try {
			a = await n.search(s, e);
		} catch (e) {
			if (R(e)) return;
			console.error("Search request error:", e), i({
				requestError: !0,
				isLoading: !1
			});
			return;
		}
		if (!a) {
			i({ isLoading: !1 });
			return;
		}
		if (!a.Success) {
			console.error("Search result error:", a), i({
				requestError: !0,
				isLoading: !1
			});
			return;
		}
		if (s.CustomUrl && un(a)) try {
			let t = await n.search({
				...s,
				CustomUrl: ln(s.CustomUrl)
			}, e);
			t && t.Success && !un(t) && (a = t);
		} catch (e) {
			if (R(e)) return;
		}
		let c = a.Redirect && a.Redirect.Location;
		if (c && t.followRedirects !== !1) {
			window.location.assign(c);
			return;
		}
		let l = s.FacetSelections ? Object.keys(s.FacetSelections) : [];
		P.setLanguage(r.language);
		let u = !!(s.SortBy || s.PageNo || s.MaxPerPage || l.length || s.SearchWithin);
		P.track("searchtracking", {
			trackingId: a.TrackingId,
			typeId: u ? at.Refinement : at.Initial,
			keyword: s.Keyword
		});
		let f = new rt(a);
		i({
			searchResults: f,
			requestError: !1,
			isLoading: !1
		}), t.updatePageMeta !== !1 && s.CustomUrl && ar(f);
	}
	function s(e, n, r) {
		n === void 0 && (n = !0);
		let a = t.removeSearchParams && r;
		i((r) => {
			let i = {
				pendingSearch: a ? e : {
					...r.pendingSearch,
					...e
				},
				doHistory: n
			};
			return i.pendingSearch.Keyword === "" ? i.pendingSearch.Keyword = void 0 : e.Keyword !== void 0 && nn(t.siteDirectory, e.Keyword), i;
		});
	}
	function c(e, t) {
		s({
			FacetSelections: e,
			SearchWithin: t,
			PageNo: void 0
		});
	}
	function l(e, t, n, r) {
		let i = Object(t).Path, a = Object(e).Values;
		if (e) {
			let t = typeof e == "string" ? e : e.selectionField;
			function o(e) {
				e.forEach((e) => {
					if (e.Children.length > 0) {
						let a = e.Children.filter((e) => n[t].includes(`${r}${e.Value}`));
						a.length && a.forEach((e) => {
							if (i.indexOf(e.Path) === 0 || e.Path.indexOf(i) === 0) {
								let i = n[t].indexOf(`${r}${e.Value}`);
								n[t]?.splice(i, 1);
							}
						}), n[t].length && e.Children && o(e.Children);
					}
				});
			}
			o(a);
		}
	}
	function u(e, t, n) {
		let r = Object(e).Values;
		if (e) {
			function i(r) {
				r.forEach((r) => {
					if (r.Children.length > 0) {
						if (r.Children.find((e) => e.Value === Object(t).Value) === void 0) i(r.Children);
						else {
							let t = typeof e == "string" ? e : e.selectionField;
							n[t].forEach((e) => {
								let i = n[t].indexOf(e);
								r.Children.find((t) => t.Value === e) === void 0 && n[t]?.splice(i);
							});
						}
					}
				});
			}
			i(r);
		}
	}
	function d() {
		let e = I("hawk_visit_id"), t = I("hawk_visitor_id");
		e ||= (L("hawk_visit_id", ut(), lt()), I("hawk_visit_id")), t ||= (L("hawk_visitor_id", ut(), ct()), I("hawk_visitor_id"));
		let n = {
			VisitorId: t || "",
			VisitId: e || "",
			UserAgent: navigator.userAgent
		}, i = r.language;
		return i && (n.Custom = { language: i }), n;
	}
	return [r, {
		search: o,
		setSearch: s,
		toggleFacetValue: function(e, t, n, i) {
			n === void 0 && (n = !1), i === void 0 && (i = r.negativeFacetValuePrefix);
			let a = typeof e == "string" ? e : e.Name, o = typeof e == "string" ? e : e.selectionField, s = typeof t == "string" ? t : t.Value, d = typeof t == "string" ? t : t.Label;
			if (!s) {
				console.error(`Facet ${a} (${o}) has no facet value for ${d}`);
				return;
			}
			let f = r.pendingSearch.FacetSelections;
			if (o === "searchWithin") {
				c(f, s);
				return;
			}
			(f ||= {})[o] || (f[o] = []);
			let { state: p, selectionIndex: m } = r.isFacetSelected(e, t, i), h = [];
			((r.facetSelections[o] || {}).items || []).forEach((e) => {
				((e || {}).path || "").indexOf(s) !== -1 && h.push(e.value);
			});
			let g = function(e, t) {
				return e.filter((e) => t.indexOf(e) < 0);
			}(f[o] || [], h || []), _ = n ? `${i}${s}` : s;
			p === w.Selected || p === w.Negated ? (f[o].splice(m, 1), p === w.Selected && n || p === w.Negated && !n ? f[o].push(_) : e.FacetType === F.NestedCheckbox && (f[o] = g)) : (e.FacetType === F.NestedCheckbox && (!Object(t)?.Children?.length && !n && u(e, t, f), n && i && l(e, t, f, i)), f[o].push(_)), f[o].length === 0 && delete f[o], c(f, r.pendingSearch.SearchWithin);
		},
		setFacetValues: function(e, t) {
			let n = typeof e == "string" ? e : e.Name, i = typeof e == "string" ? e : e.selectionField, a = r.pendingSearch.FacetSelections;
			a ||= {}, a[i] = [];
			for (let e of t) {
				let t = typeof e == "string" ? e : e.Value, r = typeof e == "string" ? e : e.Label;
				if (!t) {
					console.error(`Facet ${n} (${i}) has no facet value for ${r}`);
					return;
				}
				a[i].push(t);
			}
			c(a, r.pendingSearch.SearchWithin);
		},
		clearFacet: function(e) {
			let t = typeof e == "string" ? e : e.selectionField, n = r.pendingSearch.FacetSelections;
			t === "searchWithin" ? c(n, void 0) : n && n[t] && (delete n[t], c(n, r.pendingSearch.SearchWithin));
		},
		clearFacetValue: function(e, t) {
			let n = typeof e == "string" ? e : e.Name, i = typeof e == "string" ? e : e.selectionField, a = typeof t == "string" ? t : t.Value, o = typeof t == "string" ? t : t.Label;
			if (!a) {
				console.error(`Facet ${n} (${i}) has no facet value for ${o}`);
				return;
			}
			if (i === "searchWithin") {
				c(r.pendingSearch.FacetSelections, void 0);
				return;
			}
			let { state: s, selectionIndex: l } = r.isFacetSelected(e, t);
			if (s === w.NotSelected) return;
			let u = r.pendingSearch.FacetSelections;
			u[i].splice(l, 1), u[i].length === 0 && delete u[i], c(u, r.pendingSearch.SearchWithin);
		},
		clearAllFacets: function() {
			c(void 0, void 0);
		},
		setStore: i,
		getClientData: d
	}];
}
// src/util/WidgetBinding.ts
var H = {}, sr = {};
function cr({ dataLayer: e, widgetId: t, store: n, actor: r, config: i }) {
	H.hasOwnProperty(e) || (H[e] = {}), H[e][t] = {
		store: n,
		actor: r
	}, sr[t] = i;
	for (let [r, a] of Object.entries(H[e])) r !== t && a.actor && a.store.searchResults !== n.searchResults && sr[r].indexName === i.indexName && a.actor.setStore(n);
}
// src/components/StoreProvider.tsx
var lr = r.createContext({});
function ur({ initialSearch: e, children: t, widgetId: n }) {
	let [r, i] = or(e), { config: o } = C(), s = o.dataLayer;
	return a(() => {
		s && cr({
			dataLayer: s,
			widgetId: n,
			store: r,
			actor: i,
			config: o
		});
	}, [r.searchResults]), /* @__PURE__ */ p(lr.Provider, {
		value: {
			store: r,
			actor: i
		},
		children: t
	});
}
function U() {
	return i(lr);
}
// src/components/Hawksearch.tsx
var dr = null, ei = () => () => {};
function ti(e) {
	return d(ei, () => !0, () => !1) ? /* @__PURE__ */ p(ni, { ...e }) : /* @__PURE__ */ p(f, { children: e.fallback ?? null });
}
function ni(e) {
	let t = o(), n = c(() => y(e.config), [e.config]);
	P.configure(n);
	let [r, i] = u(e.initialSearch ?? null);
	return s(() => {
		let t = b(location.pathname, n.siteDirectory || "");
		e.initialSearch || i(t ? dn(location, n.siteDirectory || "") : {});
		let r = location.pathname + location.search;
		if (!t || n.trackPageLoad === !1 || dr === r) return;
		dr = r;
		let a = !!cn(location.pathname, n.siteDirectory || "");
		P.track("pageload", { pageType: a ? "landing" : "custom" });
	}, []), r ? /* @__PURE__ */ p(S, {
		config: e.config,
		children: /* @__PURE__ */ p(ur, {
			initialSearch: r,
			widgetId: t,
			children: e.children
		})
	}) : /* @__PURE__ */ p(f, { children: e.fallback ?? null });
}
// src/models/Autocomplete/Suggestion.ts
var W = /* @__PURE__ */ function(e) {
	return e.Product = "product", e.Category = "category", e.Content = "content", e.Popular = "popular", e;
}({}), G = class {
	constructor(e) {
		this.SuggestionType = e;
	}
}, ri = class extends G {
	constructor(e) {
		super(W.Category), Object.assign(this, e);
	}
}, ii = class {
	handleItemChange(e, t) {
		e.Url && location.assign(e.Url);
	}
	toString(e) {
		return this ? e.Value : "";
	}
}, K = {
	title: [
		"title",
		"name",
		"itemname"
	],
	url: ["url", "link"],
	image: [
		"image",
		"imageurl",
		"thumbnail"
	],
	description: void 0,
	id: ["id", "key"]
};
function ai(e, t) {
	if (t) for (let n of Array.isArray(t) ? t : [t]) {
		let t = e.getDocumentValue(n);
		if (t != null && String(t) !== "") return String(t);
	}
}
function q(e, t, n) {
	return ai(e, n && n.resultFields && n.resultFields[t] || K[t]);
}
function J(e, t) {
	return !e || !t || /^([a-z][a-z0-9+.-]*:|\/\/)/i.test(e) ? e : t.replace(/\/+$/, "") + (e.startsWith("/") ? "" : "/") + e;
}
function Y(e) {
	if (!e) return "";
	if (!/[&<]/.test(e) || typeof DOMParser > "u") return e;
	let t = e;
	for (let e = 0; e < 3; e++) {
		let e = new DOMParser().parseFromString(t, "text/html").documentElement.textContent || "";
		if (e === t) break;
		t = e;
	}
	return t;
}
// src/util/Suggestions.ts
function oi(e, t) {
	let n = e.Results && e.Results.Document;
	if (n && t) for (let e of Array.isArray(t) ? t : [t]) {
		let t = n[e];
		if (t && t.length && t[0]) return String(t[0]);
	}
}
function si(e, t) {
	let n;
	if (e.Thumb && typeof e.Thumb == "object") n = e.Thumb.Url;
	else if (typeof e.Thumb == "string") {
		let t = e.Thumb.match(/src\s*=\s*["']([^"']+)["']/i);
		n = t ? t[1] : /^(https?:)?\/\//i.test(e.Thumb.trim()) ? e.Thumb.trim() : void 0;
	}
	return n ||= oi(e, t && t.resultFields && t.resultFields.image || K.image), J(n, t && t.websiteUrl);
}
function ci(e, t) {
	return J(e.Url || oi(e, t && t.resultFields && t.resultFields.url || K.url), t && t.websiteUrl);
}
// src/models/Autocomplete/Product.ts
var li = class extends G {
	constructor(e) {
		super(W.Product), Object.assign(this, e);
	}
}, ui = class {
	handleItemChange(e, t) {
		let n = ci(e);
		n && location.assign(n);
	}
	toString(e) {
		return this ? e.ProductName : "";
	}
}, di = class extends G {
	constructor(e) {
		super(W.Content), Object.assign(this, e);
	}
}, ea = class {
	handleItemChange(e, t) {
		let n = ci(e);
		n && location.assign(n);
	}
	toString(e) {
		return this ? e.Value : "";
	}
}, ta = class extends G {
	constructor(e) {
		super(W.Popular), Object.assign(this, e);
	}
}, na = class {
	handleItemChange(e, t) {}
	toString(e) {
		return this ? e.Value : "";
	}
}, ra = class {
	constructor(e) {
		Object.assign(this, e), this.Categories = e.Categories.map((e) => new ri(e)), this.Products = e.Products.map((e) => new li(e)), this.Popular = e.Popular.map((e) => new ta(e)), this.Content = e.Content.map((e) => new di(e));
	}
};
function ia(e) {
	if (e) return e.RawValue || Y(aa(e.Value || "")).trim() || void 0;
}
function aa(e) {
	return e === null || e === "" ? "" : (e = e.toString(), (e = e.replace(/&raquo;/g, "")).replace(/<[^>]*>/g, ""));
}
function oa({ t: e, products: t, ProductHeading: n, getItemProps: r, redirectItemDetails: i, isAtleastOneExist: a, onViewMatches: o, downshift: s, searchedKeyword: c }) {
	let { config: l } = C();
	return /* @__PURE__ */ p(f, { children: t && t.length ? /* @__PURE__ */ m("ul", { children: [
		/* @__PURE__ */ p("h3", { children: n }),
		t.map((e, t) => /* @__PURE__ */ m("li", {
			...r({
				item: e,
				index: `Product_${t}`,
				key: `Product_${t}`,
				onClick: () => {
					let t = ci(e, l);
					e.IsRecommended && P.track("autocompleteitemclick", {
						itemId: function(e, t) {
							return e.Results && e.Results.DocId ? e.Results.DocId : oi(e, t && t.resultFields && t.resultFields.id || K.id);
						}(e, l),
						url: t
					}), P.track("autocompleteclick", {
						keyword: s.inputValue,
						suggestType: 3,
						name: e.ProductName,
						url: t
					}), i(e.Results && e.Results.DocId, t);
				}
			}),
			children: [si(e, l) && /* @__PURE__ */ p("div", {
				className: "hawk-sqItemImage",
				children: /* @__PURE__ */ p("img", {
					className: "hawk-sqItemImage-thumb",
					src: si(e, l),
					alt: ""
				})
			}), /* @__PURE__ */ p("span", {
				className: "p-name",
				children: Y(e.ProductName)
			})]
		})),
		a && (t[0].IsRecommended === !1 || !t[0].IsRecommended) ? /* @__PURE__ */ p("div", {
			className: "view-matches",
			onClick: () => o(s),
			children: e("View all matches")
		}) : null
	] }) : null });
}
function sa({ downshift: e, searchResults: t, onViewMatches: r, isLoading: i }) {
	let { Popular: o, Categories: s, Products: c, Content: l, DymContentSearch: d, DymProductsSearch: h, PopularHeading: g, CategoryHeading: _, ProductHeading: v, ContentHeading: y, DYMContentHeading: x, DYMProductHeading: S } = t, { actor: w, store: T } = U(), [E, ee] = u(""), [D, te] = u(""), [O, ne] = u([]), { config: k } = C(), { getItemProps: re, getMenuProps: ie, highlightedIndex: A, getInputProps: ae } = e, oe = function(e, t, n, r) {
		let i = e && e.length > 0, a = t && t.length > 0, o = n && n.length > 0, s = r && r.length > 0;
		return i || a || o || s;
	}(o, s, c, l), se = k.isSuggestionChangeEnabled, { t: ce } = n();
	a(() => {
		let e = new AbortController();
		return E && le(E, e.signal), () => {
			e.abort();
		};
	}, [E]);
	async function le(e, t) {
		te(e);
		let n = new an(k), r;
		try {
			r = await n.autocomplete({
				ClientGuid: k.clientGuid ? k.clientGuid : "",
				Keyword: decodeURIComponent(e),
				IndexName: k.indexName,
				DisplayFullResponse: !0,
				FacetSelections: T.pendingSearch.FacetSelections
			}, t);
		} catch (e) {
			if (R(e)) return;
			console.error("Autocomplete request error:", e);
		}
		r && ne(r.Products);
	}
	function ue(e) {
		ee(e);
	}
	function j(e, t) {
		t && window.location.assign(t);
	}
	function de(t, n, r) {
		let i = h ? h.find((e) => e.Value === r) : void 0;
		i === void 0 ? M(t, n, i) : window.location.assign(i.Url), e.toggleMenu();
	}
	function M(t, n, r) {
		P.track("autocompleteclick", {
			keyword: t,
			suggestType: n,
			name: ia(r)
		});
		let i = r.FieldQSName ? {
			FacetSelections: { [r.FieldQSName]: [decodeURI(r.FieldQSValue)] },
			Keyword: ia(r)
		} : { Keyword: ia(r) };
		e.toggleMenu(), b(location.pathname, k.siteDirectory || "") ? w.setSearch(i, !0, !0) : window.location.assign((k.searchPageUrl || "/search") + V({
			...i,
			IndexName: k.indexName
		}));
	}
	return /* @__PURE__ */ m("ul", {
		className: "dropdown-menu autosuggest-menu__list",
		...ie(),
		children: [
			i && /* @__PURE__ */ p("li", {
				className: "autosuggest-menu__item loading-label",
				children: ce("Loading...")
			}),
			O && O.length ? /* @__PURE__ */ p(oa, {
				t: ce,
				products: O,
				ProductHeading: v,
				getItemProps: re,
				redirectItemDetails: j,
				isAtleastOneExist: oe,
				onViewMatches: r,
				downshift: e,
				searchedKeyword: D
			}) : /* @__PURE__ */ p(oa, {
				t: ce,
				products: c,
				ProductHeading: v,
				getItemProps: re,
				redirectItemDetails: j,
				isAtleastOneExist: oe,
				onViewMatches: r,
				downshift: e,
				searchedKeyword: D
			}),
			/* @__PURE__ */ m("div", { children: [
				s && s.length ? /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("h3", { children: _ }), s.map((e, t) => /* @__PURE__ */ p("li", {
					className: A === `Category_${t}` ? "autosuggest-menu__item autosuggest-menu__item--highlighted" : "autosuggest-menu__item",
					onClick: () => {
						M(D, 2, e), e.IsRecommended === !0 && P.track("autocompletecategoryclick", {
							field: e.FieldQSValue,
							value: e.Value,
							url: e.Url
						});
					},
					...ae({ onMouseOver: () => {
						se && ue(aa(e.Value));
					} }),
					children: /* @__PURE__ */ p("div", { dangerouslySetInnerHTML: { __html: e.Value } })
				}, `Category_${t}`))] }) : null,
				o && o.length ? /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("h3", { children: g }), o.map((e, t) => /* @__PURE__ */ p("li", {
					onClick: () => M(D, 1, e),
					className: A === `Popular_${t}` ? "autosuggest-menu__item autosuggest-menu__item--highlighted" : "autosuggest-menu__item",
					...ae({ onMouseOver: () => {
						se && ue(aa(e.Value));
					} }),
					children: /* @__PURE__ */ p("div", { dangerouslySetInnerHTML: { __html: e.Value } })
				}, `Popular_${t}`))] }) : null,
				l && l.length ? /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("h3", { children: y }), l.map((t, n) => /* @__PURE__ */ p("li", {
					onClick: () => {
						let n = ci(t, k);
						P.track("autocompleteclick", {
							keyword: e.inputValue,
							suggestType: 4,
							name: t.Value,
							url: n
						}), j(t.Results && t.Results.DocId, n);
					},
					className: A === `Content_${n}` ? "autosuggest-menu__item autosuggest-menu__item--highlighted" : "autosuggest-menu__item",
					...ae({ onMouseOver: () => {
						ue(aa(t.Value));
					} }),
					children: t.Value
				}, `Content_${n}`))] }) : null,
				h && h.length ? /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("h3", { children: S }), h.map((e, t) => /* @__PURE__ */ p("li", {
					onClick: () => de(D, null, e.Value),
					className: A === `Content_${t}` ? "autosuggest-menu__item autosuggest-menu__item--highlighted" : "autosuggest-menu__item",
					children: e.Value
				}, `Content_${t}`))] }) : d && d.length ? /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("h3", { children: x }), d.map((e, t) => /* @__PURE__ */ p("li", {
					onClick: () => de(D, null, e.Value),
					className: A === `Content_${t}` ? "autosuggest-menu__item autosuggest-menu__item--highlighted" : "autosuggest-menu__item",
					children: e.Value
				}, `Content_${t}`))] }) : null
			] })
		]
	});
}
// src/components/ui/SearchBox/SearchSuggestionsList.tsx
function ca({ isLoading: e, searchResults: t, downshift: n, onViewMatches: r, SuggestionList: i = sa }) {
	let { Popular: a, Categories: o, Products: s, Content: c } = t;
	return /* @__PURE__ */ p(i, {
		isLoading: e,
		downshift: n,
		searchResults: t,
		onViewMatches: r
	});
}
// src/components/ui/SearchBox/SearchSuggestions.tsx
function la({ query: e, downshift: t, onViewMatches: n, SuggestionList: r }) {
	let { config: i } = C(), { store: o, actor: { getClientData: s } } = U(), c = new an(i), [l, d] = u({}), [f, m] = u(!1);
	a(() => {
		let t = i.autocompleteDebounce || 200, n = new AbortController(), r = setTimeout(() => h(e, n.signal), t);
		return () => {
			n.abort(), clearTimeout(r);
		};
	}, [e, i.autocompleteDebounce]);
	async function h(e, t) {
		m(!0);
		let n = null;
		try {
			n = await c.autocomplete({
				ClientGuid: i.clientGuid,
				Keyword: e,
				IndexName: i.indexName,
				DisplayFullResponse: !0,
				FacetSelections: o.pendingSearch.FacetSelections,
				ClientData: s()
			}, t).then((e) => new ra(e));
		} catch (e) {
			if (R(e)) return;
			console.error("Autocomplete request error:", e);
		}
		m(!1), n && d(n);
	}
	return /* @__PURE__ */ p("div", {
		className: "autosuggest-menu",
		children: /* @__PURE__ */ p(ca, {
			onViewMatches: n,
			downshift: t,
			isLoading: f,
			searchResults: l,
			SuggestionList: r
		})
	});
}
// src/components/svg/PlusSVG.tsx
function ua(e) {
	return /* @__PURE__ */ p("svg", {
		viewBox: "0 0 32 32",
		className: "icon " + e.class,
		focusable: "false",
		"aria-hidden": "true",
		children: /* @__PURE__ */ p("path", { d: "M31 12h-11v-11c0-0.552-0.448-1-1-1h-6c-0.552 0-1 0.448-1 1v11h-11c-0.552 0-1 0.448-1 1v6c0 0.552 0.448 1 1 1h11v11c0 0.552 0.448 1 1 1h6c0.552 0 1-0.448 1-1v-11h11c0.552 0 1-0.448 1-1v-6c0-0.552-0.448-1-1-1z" })
	});
}
// src/components/svg/MinusSVG.tsx
function da(e) {
	return /* @__PURE__ */ p("svg", {
		viewBox: "0 0 32 32",
		className: "icon " + e.class,
		focusable: "false",
		"aria-hidden": "true",
		children: /* @__PURE__ */ p("path", { d: "M0 13v6c0 0.552 0.448 1 1 1h30c0.552 0 1-0.448 1-1v-6c0-0.552-0.448-1-1-1h-30c-0.552 0-1 0.448-1 1z" })
	});
}
// src/components/svg/QuestionmarkSVG.tsx
function eo(e) {
	return /* @__PURE__ */ m("svg", {
		viewBox: "0 0 32 32",
		className: "icon " + e.class,
		focusable: "false",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ p("path", { d: "M 10.976562 14.785156 C 10.976562 15.324219 10.539062 15.761719 10 15.761719 C 9.460938 15.761719 9.023438 15.324219 9.023438 14.785156 C 9.023438 14.246094 9.460938 13.808594 10 13.808594 C 10.539062 13.808594 10.976562 14.246094 10.976562 14.785156 Z M 10.976562 14.785156 " }),
			/* @__PURE__ */ p("path", { d: "M 10 0 C 4.472656 0 0 4.472656 0 10 C 0 15.527344 4.472656 20 10 20 C 15.527344 20 20 15.527344 20 10 C 20 4.472656 15.527344 0 10 0 Z M 10 18.4375 C 5.335938 18.4375 1.5625 14.664062 1.5625 10 C 1.5625 5.335938 5.335938 1.5625 10 1.5625 C 14.664062 1.5625 18.4375 5.335938 18.4375 10 C 18.4375 14.664062 14.664062 18.4375 10 18.4375 Z M 10 18.4375 " }),
			/* @__PURE__ */ p("path", { d: "M 10 5.019531 C 8.277344 5.019531 6.875 6.421875 6.875 8.144531 C 6.875 8.574219 7.226562 8.925781 7.65625 8.925781 C 8.085938 8.925781 8.4375 8.574219 8.4375 8.144531 C 8.4375 7.28125 9.136719 6.582031 10 6.582031 C 10.863281 6.582031 11.5625 7.28125 11.5625 8.144531 C 11.5625 9.007812 10.863281 9.707031 10 9.707031 C 9.570312 9.707031 9.21875 10.058594 9.21875 10.488281 L 9.21875 12.441406 C 9.21875 12.871094 9.570312 13.222656 10 13.222656 C 10.429688 13.222656 10.78125 12.871094 10.78125 12.441406 L 10.78125 11.171875 C 12.128906 10.824219 13.125 9.597656 13.125 8.144531 C 13.125 6.421875 11.722656 5.019531 10 5.019531 Z M 10 5.019531 " })
		]
	});
}
// src/components/ui/Facets/Facet.tsx
var to = r.createContext({});
function no({ facet: e, children: t }) {
	let { actor: r } = U(), i = l(null), [a, o] = u(""), [s, c] = u(e.shouldTruncate), [d, h] = u(!!e.IsCollapsedDefault), { t: g } = n(), _ = e.Values;
	e.shouldSearch && a && (_ = e.Values.filter((e) => e.Label ? e.Label.toLowerCase().indexOf(a.toLowerCase()) !== -1 : !1));
	let v = 0;
	if (e.shouldTruncate && s) {
		let t = _.length;
		_ = _.slice(0, e.TruncateThreshold), v = t - e.TruncateThreshold;
	}
	let y = {
		selectFacet: function(t) {
			o(""), r.toggleFacetValue(e, t);
		},
		negateFacet: function(t) {
			o(""), r.toggleFacetValue(e, t, !0);
		},
		setFacets: function(t) {
			o(""), r.setFacetValues(e, t);
		},
		setFilter: o,
		setTruncated: c,
		setCollapsed: h
	}, b = {
		facetValues: _,
		filter: a,
		isTruncated: s,
		isCollapsed: d,
		remainingFacets: v,
		decimalPrecision: 2
	};
	return /* @__PURE__ */ p(to.Provider, {
		value: {
			facet: e,
			state: b,
			actor: y,
			renderer: { renderTruncation: function() {
				return /* @__PURE__ */ p(f, { children: e.shouldTruncate && !a && /* @__PURE__ */ p("button", {
					type: "button",
					onClick: () => y.setTruncated(!s),
					className: "hawk-facet-rail__show-more-btn",
					children: s ? g("(+) Show {{count}} More", { count: v }) : g("(-) Show Less")
				}) });
			} }
		},
		children: /* @__PURE__ */ m("li", {
			className: "hawk-facet-rail__facet",
			children: [/* @__PURE__ */ m("button", {
				type: "button",
				className: "hawk-facet-rail__facet-heading",
				tabIndex: 0,
				onClick: (t) => e.IsCollapsible && function(e) {
					i.current && i.current.contains(e.target) || h(!d);
				}(t),
				"aria-expanded": !d,
				children: [
					/* @__PURE__ */ p("h4", { children: e.Name }),
					e.Tooltip && /* @__PURE__ */ m("div", {
						className: "custom-tooltip",
						ref: i,
						tabIndex: 0,
						children: [/* @__PURE__ */ p(eo, { class: "hawk-questionmark" }), /* @__PURE__ */ m("div", {
							className: "right",
							children: [/* @__PURE__ */ p("div", { dangerouslySetInnerHTML: { __html: e.Tooltip } }), /* @__PURE__ */ p("i", {})]
						})]
					}),
					e.IsCollapsible && (d ? /* @__PURE__ */ m(f, { children: [
						/* @__PURE__ */ p(ua, {}),
						" ",
						/* @__PURE__ */ p("span", {
							className: "visually-hidden",
							children: g("Expand facet category")
						}),
						" "
					] }) : /* @__PURE__ */ m(f, { children: [
						/* @__PURE__ */ p(da, {}),
						" ",
						/* @__PURE__ */ p("span", {
							className: "visually-hidden",
							children: g("Collapse facet category")
						})
					] }))
				]
			}), !d && /* @__PURE__ */ m("div", {
				className: "hawk-facet-rail__facet-body",
				children: [e.shouldSearch && /* @__PURE__ */ p("div", {
					className: "hawk-facet-rail__facet__quick-lookup",
					children: /* @__PURE__ */ p("input", {
						value: a,
						onChange: (e) => o(e.currentTarget.value),
						type: "text",
						placeholder: g("Quick Lookup")
					})
				}), t]
			})]
		})
	});
}
function X() {
	return i(to);
}
// src/components/svg/DashCircleSVG.tsx
function ro(e) {
	return /* @__PURE__ */ m("svg", {
		viewBox: "0 0 32 32",
		className: "icon icon-help-header " + e.class,
		focusable: "false",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ p("path", {
			fill: "#5c5c5c",
			d: "M16 0c8.837 0 16 7.163 16 16s-7.163 16-16 16c-8.837 0-16-7.163-16-16v0c0-8.837 7.163-16 16-16v0z"
		}), /* @__PURE__ */ p("path", {
			fill: "#fff",
			d: "M21.51 17.594h-11.733c-0.884 0-1.6-0.716-1.6-1.6s0.716-1.6 1.6-1.6h11.733c0.884 0 1.6 0.716 1.6 1.6s-0.716 1.6-1.6 1.6z"
		})]
	});
}
// src/components/svg/CheckmarkSVG.tsx
function io(e) {
	return /* @__PURE__ */ p("svg", {
		viewBox: "0 0 32 32",
		className: "icon " + e.class,
		focusable: "false",
		"aria-hidden": "true",
		children: /* @__PURE__ */ p("path", { d: "M27 4l-15 15-7-7-5 5 12 12 20-20z" })
	});
}
// src/components/svg/PlusCircleSVG.tsx
function ao(e) {
	return /* @__PURE__ */ p("svg", {
		viewBox: "0 0 20 20",
		className: "icon " + e.class,
		focusable: "false",
		"aria-hidden": "true",
		children: /* @__PURE__ */ p("path", { d: "M11 9v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM10 20c-5.523 0-10-4.477-10-10s4.477-10 10-10v0c5.523 0 10 4.477 10 10s-4.477 10-10 10v0z" })
	});
}
// src/components/ui/Facets/FacetTypes/Checkbox.tsx
function oo() {
	var e;
	let { t } = n(), { store: r } = U(), { config: i } = C(), { facet: a, state: { facetValues: o }, actor: s, renderer: c } = X();
	function l(e) {
		return /* @__PURE__ */ p("span", {
			className: e ? "hawk-facet-rail__facet-checkbox hawk-facet-rail__facet-checkbox--checked" : "hawk-facet-rail__facet-checkbox",
			children: e ? /* @__PURE__ */ p(io, { class: "hawk-facet-rail__facet-checkbox-icon" }) : null
		});
	}
	function u(e, n) {
		return /* @__PURE__ */ p("button", {
			onClick: (t) => s.negateFacet(e),
			className: "hawk-facet-rail__facet-btn-exclude",
			"aria-describedby": "visually-hidden",
			children: n ? /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p(ao, { class: "hawk-facet-rail__facet-btn-include" }), /* @__PURE__ */ p("span", {
				id: "visually-hidden",
				className: "visually-hidden",
				children: t("Include facet")
			})] }) : /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p(ro, {}), /* @__PURE__ */ p("span", {
				id: "visually-hidden",
				className: "visually-hidden",
				children: t("Exclude facet")
			})] })
		});
	}
	return /* @__PURE__ */ m("div", {
		className: "hawk-facet-rail__facet-values",
		children: [/* @__PURE__ */ p("div", {
			className: "hawk-facet-rail__facet-values-checkbox",
			children: /* @__PURE__ */ p("ul", {
				className: "hawk-facet-rail__facet-list",
				style: (e = a.ScrollHeight) === 0 ? { height: "inherit" } : {
					height: e,
					overflow: "auto"
				},
				children: a.FieldType === "range" ? o.map((e) => {
					let t = a.Ranges.find((t) => t.Value === e.Value);
					if (!t) return null;
					let n = t ? i.dashboardUrl + t.AssetFullUrl : "", o = r.isFacetSelected(a, t.Value, r.negativeFacetValuePrefix).state, c = o !== w.NotSelected, d = o === w.Negated;
					return /* @__PURE__ */ m("li", {
						className: "hawk-facet-rail__facet-list-item",
						children: [/* @__PURE__ */ m("button", {
							type: "button",
							onClick: (e) => s.selectFacet(t.Value),
							className: "hawk-facet-rail__facet-btn",
							"aria-pressed": c,
							children: [l(c), n === "" ? /* @__PURE__ */ p(f, { children: /* @__PURE__ */ m("span", {
								style: d ? { textDecoration: "line-through" } : void 0,
								className: "hawk-facet-rail__facet-name",
								children: [
									t.Label,
									" ",
									a.ShowItemsCount && e ? `(${e.Count})` : ""
								]
							}) }) : /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ m("span", {
								className: "hawk-selectionInner",
								children: [/* @__PURE__ */ p("span", {
									className: "hawk-range-asset",
									title: t.Label
								}), a.FacetRangeDisplayType !== 1 && /* @__PURE__ */ p("img", {
									src: n,
									alt: t.Label
								})]
							}), /* @__PURE__ */ m("span", {
								style: d ? { textDecoration: "line-through" } : void 0,
								className: "hawk-facet-rail__facet-name",
								children: [
									t.Label,
									" ",
									a.ShowItemsCount && e ? `(${e.Count})` : ""
								]
							})] })]
						}), u(t.Value || "", d)]
					}, t.Value);
				}) : o.map((e) => {
					let t = r.isFacetSelected(a, e, r.negativeFacetValuePrefix).state, n = t !== w.NotSelected, i = t === w.Negated, o = `${Y(e.Label || "")} ${a.ShowItemsCount ? `(${e.Count})` : ""}`;
					return /* @__PURE__ */ m("li", {
						className: "hawk-facet-rail__facet-list-item",
						children: [/* @__PURE__ */ m("button", {
							type: "button",
							onClick: (t) => s.selectFacet(e),
							className: "hawk-facet-rail__facet-btn",
							"aria-pressed": n,
							children: [l(n), /* @__PURE__ */ p("span", {
								style: i ? { textDecoration: "line-through" } : void 0,
								className: "hawk-facet-rail__facet-name",
								children: o
							})]
						}), u(e.Value || "", i)]
					}, e.Value);
				})
			})
		}), c.renderTruncation()]
	});
}
// src/components/ui/Facets/FacetTypes/Search.tsx
function so() {
	let { store: e, actor: t } = U(), { facet: r, actor: i } = X(), [a, o] = u(void 0), { t: s, i18n: c } = n();
	return /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("div", {
		className: "hawk-facet-rail__facet-values",
		children: /* @__PURE__ */ p("div", {
			className: "hawk-facet-rail__facet-values__search",
			children: /* @__PURE__ */ p("input", {
				value: a === void 0 ? decodeURIComponent(e.pendingSearch.SearchWithin || "") : a,
				onChange: (e) => o(e.currentTarget.value),
				onKeyDown: function(e) {
					e.key === "Enter" && (o(void 0), i.selectFacet(e.currentTarget.value));
				}
			})
		})
	}), e.pendingSearch.SearchWithin && /* @__PURE__ */ p("div", {
		className: "hawk-facet-rail__facet-values__search-clear",
		children: /* @__PURE__ */ p("button", {
			className: "link-button",
			onClick: function() {
				o(void 0), t.clearFacet(r);
			},
			children: s("Clear")
		})
	})] });
}
// src/components/ui/Facets/FacetTypes/Link.tsx
function co() {
	let { store: e } = U(), { facet: t, state: { facetValues: n }, actor: r, renderer: i } = X();
	return /* @__PURE__ */ m("div", {
		className: "hawk-facet-rail__facet-values",
		children: [/* @__PURE__ */ p("div", {
			className: "hawk-facet-rail__facet-values-link",
			children: /* @__PURE__ */ p("ul", {
				className: "hawk-facet-rail__facet-list",
				children: n.map((n) => {
					let i = e.isFacetSelected(t, n).state, a = i !== w.NotSelected;
					return /* @__PURE__ */ p("li", {
						className: "hawk-facet-rail__facet-list-item",
						children: /* @__PURE__ */ p("button", {
							onClick: (e) => function(e, t) {
								t ? r.selectFacet(e) : r.setFacets([e]);
							}(n, i),
							className: a ? "hawk-facet-rail__facet-btn selected" : "hawk-facet-rail__facet-btn",
							"aria-pressed": a,
							children: /* @__PURE__ */ m("span", {
								className: "hawk-facet-rail__facet-name",
								children: [
									n.Label,
									" ",
									t.ShowItemsCount ? `(${n.Count})` : ""
								]
							})
						})
					}, n.Value);
				})
			})
		}), i.renderTruncation()]
	});
}
// src/components/ui/Facets/SliderCalendarInputs.tsx
function Z(e) {
	let t = new Date(e), n = t.getFullYear().toString(), r = (t.getMonth() + 101).toString().substring(1), i = (t.getDate() + 100).toString().substring(1);
	return n + "-" + r + "-" + i;
}
function lo(e) {
	let [t, n] = u(0), [r, i] = u(0);
	return a(() => {
		n(e.values[0]), i(e.values[1]);
	}, [e]), /* @__PURE__ */ m("div", {
		className: "hawk-sliderNumeric",
		children: [/* @__PURE__ */ p("input", {
			type: "date",
			value: Z(Number(t)),
			className: "hawk-text-input hawk-date-value-start",
			min: Z(e.min),
			max: Z(e.max),
			onChange: function(i) {
				let a = new Date(i.target.value).getTime(), o = Number(a);
				isNaN(o) || t === a || (n(a), e.onValueChange(Number(o), Number(r)));
			}
		}), /* @__PURE__ */ p("input", {
			type: "date",
			value: Z(Number(r)),
			className: "hawk-text-input hawk-date-value-end",
			min: Z(e.min),
			max: Z(e.max),
			onChange: function(n) {
				let a = new Date(n.target.value).getTime(), o = Number(a);
				isNaN(o) || r === a || (i(a), e.onValueChange(Number(t), Number(o)));
			}
		})]
	});
}
// src/components/ui/Facets/RangeSlider.tsx
function uo({ min: e, max: t, values: r, step: i, onChange: o, onValuesUpdated: s }) {
	let { t: c } = n(), [l, d] = u(r);
	a(() => {
		d(r);
	}, [r[0], r[1]]);
	let f = t - e || 1, h = Math.min(l[0], l[1]), g = Math.max(l[0], l[1]), _ = i || (f <= 10 ? f / 100 : 1);
	function v() {
		o && (l[0] !== r[0] || l[1] !== r[1]) && o({ values: [h, g] });
	}
	let y = (e) => {
		[
			"ArrowLeft",
			"ArrowRight",
			"ArrowUp",
			"ArrowDown",
			"Home",
			"End",
			"PageUp",
			"PageDown"
		].includes(e.key) && v();
	};
	return /* @__PURE__ */ m("div", {
		className: "hawk-range-slider",
		children: [
			/* @__PURE__ */ p("div", { className: "hawk-range-slider__track" }),
			/* @__PURE__ */ p("div", {
				className: "hawk-range-slider__progress",
				style: {
					left: `${(h - e) / f * 100}%`,
					right: `${100 - (g - e) / f * 100}%`
				}
			}),
			[h, g].map((n, r) => /* @__PURE__ */ p("input", {
				type: "range",
				className: "hawk-range-slider__input hawk-range-slider__input--" + (r === 0 ? "min" : "max"),
				min: e,
				max: t,
				step: _,
				value: n,
				"aria-label": c(r === 0 ? "Minimum" : "Maximum"),
				onChange: (e) => function(e, t) {
					let n = Number(t), r = e === 0 ? [Math.min(n, g), g] : [h, Math.max(n, h)];
					d(r), s && s({ values: r });
				}(r, e.currentTarget.value),
				onPointerUp: v,
				onTouchEnd: v,
				onKeyUp: y
			}, r))
		]
	});
}
// src/components/ui/Facets/FacetTypes/SliderDate.tsx
function es(e) {
	let t = e.getFullYear().toString(), n = (e.getMonth() + 101).toString().substring(1), r = (e.getDate() + 100).toString().substring(1);
	return t + "-" + n + "-" + r;
}
function ts(e) {
	return e && e.replace(/-/g, "/");
}
function Q(e) {
	return e ? Number(new Date(e).getTime()) : null;
}
function ns() {
	let { store: { facetSelections: e } } = U(), { state: { facetValues: t, decimalPrecision: n }, facet: r, actor: i } = X(), o = t.length > 0 ? t[0] : null, [s, c] = u(o && Q(o.RangeMin)), [l, d] = u(o && Q(o.RangeMax)), [f, h] = u(o && Q(o.RangeStart)), [g, _] = u(o && Q(o.RangeEnd)), [v, y] = u(), [b, x] = u();
	if (a(() => {
		let t = r.ParamName || r.Field;
		t && t in e || (y(void 0), x(void 0));
	}, [e]), a(() => {
		let e = t.length > 0 ? t[0] : null;
		c(e && Q(e.RangeMin)), d(e && Q(e.RangeMax)), h(e && Q(e.RangeStart)), _(e && Q(e.RangeEnd));
	}, [t]), s === null || isNaN(s) || l === null || isNaN(l) || f === null || isNaN(f) || g === null || isNaN(g)) return null;
	function S(e, t) {
		if (e === void 0 || t === void 0 || isNaN(e) || isNaN(t)) return;
		y(e), x(t);
		let n = `${ts(es(new Date(e)))},${ts(es(new Date(t)))}`;
		i.setFacets([n]);
	}
	return B(r.ParamName || r.Field), /* @__PURE__ */ p("div", {
		className: "hawk-facet-rail__facet-values",
		children: /* @__PURE__ */ m("div", {
			className: "hawk-facet-rail__facet-values-link",
			children: [/* @__PURE__ */ p(lo, {
				min: s,
				max: l,
				values: [v === void 0 ? f : Math.max(v, s), b === void 0 ? g : Math.min(b, l)],
				onValueChange: function(e, t) {
					let n = v, r = b;
					v === void 0 && f !== null && (n = f), b === void 0 && g !== null && (r = g), n !== void 0 && r !== void 0 && (n !== e && e <= r && (n = s !== null && e <= s ? s : e), r !== t && t >= n && (r = l !== null && t >= l ? l : t), S(n, r));
				}
			}), /* @__PURE__ */ p(uo, {
				step: 864e5,
				min: s,
				max: l,
				values: [Math.floor(v === void 0 ? f : Math.max(v, s)), Math.ceil(b === void 0 ? g : Math.min(b, l))],
				onValuesUpdated: function(e) {
					let [t, n] = e.values;
					y(t), x(n);
				},
				onChange: function(e) {
					let [t, n] = e.values;
					S(t, n);
				}
			})]
		})
	});
}
// src/components/ui/Facets/SliderNumericInputs.tsx
function rs(e, t, n, r) {
	if (e === "" || isNaN(Number(e))) return e;
	if (!t) return String(Number(Number(e).toFixed(r)));
	let i = Number(e), a = Number.isInteger(i) ? 0 : Math.min(2, r), o = i.toLocaleString("en-US", {
		minimumFractionDigits: a,
		maximumFractionDigits: Math.max(a, r)
	});
	return (n || "") + o;
}
function is({ value: e, label: t, className: n, props: r, onCommit: i }) {
	let [o, s] = u(e), [c, l] = u(!1);
	return a(() => {
		c || s(e);
	}, [e, c]), /* @__PURE__ */ p("input", {
		type: "text",
		inputMode: "decimal",
		className: n,
		"aria-label": t,
		value: c ? o : rs(o, r.isCurrency, r.currencySymbol, r.decimalPrecision),
		onFocus: () => l(!0),
		onChange: (e) => s(e.currentTarget.value.replace(/[^0-9.\-]/g, "")),
		onBlur: () => {
			l(!1), i(o);
		},
		onKeyDown: (e) => {
			e.key === "Enter" && i(o);
		}
	});
}
function as(e) {
	let { t } = n(), [r, i] = e.values.map((e) => String(e));
	function a(t, n) {
		let r = Number(t), i = Number(n);
		t === "" || n === "" || isNaN(r) || isNaN(i) || (r !== e.values[0] || i !== e.values[1]) && e.onValueChange(r, i);
	}
	return /* @__PURE__ */ m("div", {
		className: "hawk-sliderNumeric",
		children: [/* @__PURE__ */ p(is, {
			value: r,
			label: t("min range"),
			className: "hawk-numericInput numeric-from",
			props: e,
			onCommit: (e) => a(e, i)
		}), /* @__PURE__ */ p(is, {
			value: i,
			label: t("max range"),
			className: "hawk-numericInput numeric-to",
			props: e,
			onCommit: (e) => a(r, e)
		})]
	});
}
// src/components/ui/Facets/FacetTypes/SliderNumeric.tsx
function os() {
	let { store: { facetSelections: e } } = U(), { state: { facetValues: t, decimalPrecision: n }, facet: r, actor: i } = X(), o = t.length > 0 ? t[0] : null, [s, c] = u(o && Number(parseFloat(o.RangeMin || "").toFixed(2))), [l, d] = u(o && Number(parseFloat(o.RangeMax || "").toFixed(2))), [f, h] = u(o && Number(parseFloat(o.RangeStart || "").toFixed(2))), [g, _] = u(o && Number(parseFloat(o.RangeEnd || "").toFixed(2))), [v, y] = u(), [b, x] = u(), [S, C] = u(r.IsCurrency), [w, T] = u(r.CurrencySymbol);
	if (a(() => {
		T(r.CurrencySymbol || "$"), C(r.IsCurrency);
	}, [r]), a(() => {
		let t = r.ParamName || r.Field;
		if (!t || !(t in e)) y(void 0), x(void 0);
		else if (t in e && e[t].items && e[t].items.length > 0) {
			let n = e[t].items[0].value.split(",");
			y(Number(n[0])), x(Number(n[1]));
		}
		B(t);
	}, [e]), a(() => {
		let e = t.length > 0 ? t[0] : null;
		c(e && Number(parseFloat(e.RangeMin || "").toFixed(2))), d(e && Number(parseFloat(e.RangeMax || "").toFixed(2))), h(e && Number(parseFloat(e.RangeStart || "").toFixed(2))), _(e && Number(parseFloat(e.RangeEnd || "").toFixed(2)));
	}, [t]), s === null || isNaN(s) || l === null || isNaN(l) || f === null || isNaN(f) || g === null || isNaN(g)) return null;
	function E(e, t) {
		if (e === void 0 || t === void 0 || isNaN(e) || isNaN(t)) return;
		y(e), x(t);
		let n = `${e},${t}`;
		i.setFacets([n]);
	}
	return /* @__PURE__ */ p("div", {
		className: "hawk-facet-rail__facet-values",
		children: /* @__PURE__ */ m("div", {
			className: "hawk-facet-rail__facet-values-link",
			children: [/* @__PURE__ */ p(as, {
				min: s,
				max: l,
				currencySymbol: w,
				isCurrency: S,
				values: [v === void 0 ? f : Math.max(v, s), b === void 0 ? g : Math.min(b, l)],
				onValueChange: function(e, t) {
					let n = v, r = b;
					v === void 0 && f !== null && (n = f), b === void 0 && g !== null && (r = g), n !== void 0 && r !== void 0 && (n !== e && e <= r && (n = s !== null && e <= s ? s : e), r !== t && t >= n && (r = l !== null && t >= l ? l : t), y(n), x(r), E(n, r));
				},
				decimalPrecision: n
			}), /* @__PURE__ */ p(uo, {
				min: s,
				max: l,
				values: [Math.floor(v === void 0 ? f : Math.max(v, s)), Math.ceil(b === void 0 ? g : Math.min(b, l))],
				onChange: function(e) {
					let [t, n] = e.values;
					E(t, n);
				}
			})]
		})
	});
}
// src/components/ui/Facets/FacetTypes/Slider.tsx
function ss() {
	let { facet: e } = X();
	return e.DataType && e.DataType === "datetime" ? /* @__PURE__ */ p(ns, {}) : /* @__PURE__ */ p(os, {});
}
// src/components/ui/Facets/FacetTypes/SwatchItem.tsx
function cs(e) {
	let { config: t } = C(), n = e.swatchValue.Value || "", r = t.dashboardUrl + (e.facetSwatch.AssetUrl ? e.facetSwatch.AssetUrl : e.facetSwatch.AssetName), i = { backgroundColor: e.facetSwatch.Color }, a = "hawk-facet-rail__facet-list-item" + (e.isSelected ? " hawkFacet-active" : "") + (e.isNegated ? " hawkFacet-negative" : "");
	return /* @__PURE__ */ m("li", {
		className: a,
		children: [/* @__PURE__ */ p("button", {
			onClick: (t) => e.onSwatchSelected(n, !1),
			className: "hawk-facet-rail__facet-btn hawk-styleSwatch",
			"aria-pressed": e.isSelected,
			children: /* @__PURE__ */ p("span", {
				className: "hawk-selectionInner",
				children: e.isColor ? /* @__PURE__ */ p("span", {
					className: "hawk-swatchColor",
					style: i,
					title: e.facetSwatch.Value
				}) : /* @__PURE__ */ p("img", {
					src: r,
					alt: e.facetSwatch.Value
				})
			})
		}), /* @__PURE__ */ p("button", {
			className: "hawk-negativeIcon",
			children: /* @__PURE__ */ p("i", {
				className: "hawkIcon-blocked",
				onClick: (t) => e.onSwatchSelected(n, !0)
			})
		})]
	}, e.facetSwatch.Value);
}
// src/components/ui/Facets/FacetTypes/Swatch.tsx
function ls() {
	let { store: e } = U(), { facet: t, actor: n, state: { facetValues: r }, renderer: i } = X();
	function a(e, t) {
		t ? n.negateFacet(e) : n.selectFacet(e);
	}
	return /* @__PURE__ */ m("div", {
		className: "hawk-facet-rail__facet-values",
		children: [/* @__PURE__ */ p("div", {
			className: "hawk-facet-rail__facet-values-swatch",
			children: /* @__PURE__ */ p("ul", {
				className: "hawk-facet-rail__facet-list",
				children: t.SwatchData && r.map((n) => {
					let r = n.Value || "", i = t.SwatchData && t.SwatchData.find((e) => e.Value.toLowerCase() === r.toLowerCase());
					if (!i) return;
					let o = e.isFacetSelected(t, n).state, s = o === w.Negated, c = o !== w.NotSelected, l = !!i.Color;
					return /* @__PURE__ */ p(cs, {
						swatchValue: n,
						facetSwatch: i,
						isSelected: c,
						isColor: l,
						isNegated: s,
						onSwatchSelected: a
					}, r);
				})
			})
		}), i.renderTruncation()]
	});
}
function us(e) {
	let { t } = n(), { store: r } = U(), { facet: i } = X(), [o, s] = u(!1), [c, l] = u(i.shouldTruncate), d = e.hierarchyValue || "", h = e.hierarchyValue.Children || [], g = 0, _ = i.DisplayType === "truncating" && h.length > i.TruncateThreshold;
	if (_ && c) {
		let e = h.length;
		h = h.slice(0, i.TruncateThreshold), g = e - i.TruncateThreshold;
	}
	return a(() => {
		(function(e, t) {
			return !!e.find((e) => (e.path || "").split("/").indexOf(t) !== -1);
		})((r.facetSelections[i.Field] || {}).items || [], e.hierarchyValue.Value) && s(!0);
	}, [e]), /* @__PURE__ */ m("li", {
		className: "hawk-facet-rail__facet-list-item hawkFacet-group",
		children: [/* @__PURE__ */ m("div", {
			className: "hawkFacet-group__inline",
			children: [
				/* @__PURE__ */ m("button", {
					onClick: () => (e.onValueSelected(d, !1), o || s(!0), void 0),
					className: "hawk-facet-rail__facet-btn",
					"aria-pressed": e.isSelected,
					children: [/* @__PURE__ */ p("span", {
						className: e.isSelected ? "hawk-facet-rail__facet-checkbox hawk-facet-rail__facet-checkbox--checked" : "hawk-facet-rail__facet-checkbox",
						children: e.isSelected ? /* @__PURE__ */ p(io, { class: "hawk-facet-rail__facet-checkbox-icon" }) : null
					}), /* @__PURE__ */ m("span", {
						style: e.isNegated ? { textDecoration: "line-through" } : void 0,
						className: "hawk-facet-rail__facet-name",
						children: [
							e.hierarchyValue.Label,
							" (",
							e.hierarchyValue.Count,
							")"
						]
					})]
				}),
				/* @__PURE__ */ p("button", {
					onClick: (t) => e.onValueSelected(d, !0),
					className: "hawk-facet-rail__facet-btn-exclude",
					"aria-describedby": "visually-hidden",
					children: e.isNegated ? /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p(ao, { class: "hawk-facet-rail__facet-btn-include" }), /* @__PURE__ */ p("span", {
						id: "visually-hidden",
						className: "visually-hidden",
						children: t("Include facet")
					})] }) : /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p(ro, {}), /* @__PURE__ */ p("span", {
						id: "visually-hidden",
						className: "visually-hidden",
						children: t("Exclude facet")
					})] })
				}),
				h.length > 0 ? /* @__PURE__ */ p("button", {
					className: function(e) {
						let t = ["hawk-collapseState"];
						return e || t.push("collapsed"), function() {
							let e = window.navigator.userAgent, t = e.indexOf("MSIE "), n = e.indexOf("Trident/");
							return t > -1 || n > -1;
						}() && t.push("ie-fix"), t.join(" ");
					}(o),
					"aria-expanded": "false",
					onClick: () => s(!o),
					children: "\xA0"
				}) : null
			]
		}), o && h ? /* @__PURE__ */ p("div", {
			className: "hawk-facet-rail__w-100",
			children: /* @__PURE__ */ m("ul", {
				className: "hawkFacet-group-inside",
				children: [h.map((t) => {
					let n = r.isFacetSelected(i, t, r.negativeFacetValuePrefix).state, a = n === w.Negated, o = n !== w.NotSelected;
					return /* @__PURE__ */ p(us, {
						hierarchyValue: t,
						isSelected: o,
						isNegated: a,
						onValueSelected: e.onValueSelected
					}, t.Path);
				}), /* @__PURE__ */ p(f, { children: _ && /* @__PURE__ */ p("li", {
					className: "hawk-facet-rail__facet-list-item hawk-show-more",
					children: /* @__PURE__ */ p("button", {
						onClick: () => l(!c),
						className: "hawk-facet-rail__show-more-btn",
						children: c ? `(+) Show ${g} More` : "(-) Show Less"
					})
				}) })]
			})
		}) : /* @__PURE__ */ p(f, {})]
	});
}
// src/components/ui/Facets/FacetTypes/Nested.tsx
function ds() {
	let { store: e } = U(), { facet: t, state: { facetValues: n }, actor: r, renderer: i } = X();
	function a(e, t) {
		t ? r.negateFacet(e) : r.selectFacet(e);
	}
	return /* @__PURE__ */ m("div", {
		className: "hawk-facet-rail__facet-values",
		children: [/* @__PURE__ */ p("div", {
			className: "hawk-facet-rail__facet-values-checkbox",
			children: /* @__PURE__ */ p("ul", {
				className: "hawk-facet-rail__facet-list",
				children: n.map((n) => {
					let r = e.isFacetSelected(t, n, e.negativeFacetValuePrefix).state, i = r !== w.NotSelected, o = r === w.Negated;
					return /* @__PURE__ */ p(us, {
						hierarchyValue: n,
						isSelected: i,
						isNegated: o,
						onValueSelected: a
					}, n.Value);
				})
			})
		}), i.renderTruncation()]
	});
}
// src/util/Dates.ts
function ec(e) {
	if (e == null || e === "") return null;
	let t = e instanceof Date ? e : new Date(typeof e == "string" ? e.replace(/\//g, "-") : e);
	return isNaN(t.getTime()) ? null : t;
}
var tc = (e) => String(e).padStart(2, "0");
function nc(e) {
	let t = ec(e);
	return t ? `${t.getFullYear()}-${tc(t.getMonth() + 1)}-${tc(t.getDate())}T${tc(t.getHours())}:${tc(t.getMinutes())}` : "";
}
function rc(e, t) {
	let n = ec(e);
	if (!n) return typeof e == "string" ? e : "";
	try {
		return new Intl.DateTimeFormat(t || void 0, {
			dateStyle: "full",
			timeStyle: "short"
		}).format(n);
	} catch {
		return n.toLocaleString();
	}
}
function ic(e, t) {
	let n = ec(e);
	if (!n) return typeof e == "string" ? e : "";
	try {
		return new Intl.DateTimeFormat(t || void 0, { dateStyle: "medium" }).format(n);
	} catch {
		return n.toLocaleDateString();
	}
}
// src/components/ui/Facets/FacetTypes/OpenRangeDatetime.tsx
function ac(e) {
	return e && e.replace(/-/g, "/");
}
function oc() {
	let { t: e } = n(), { actor: t } = U(), { store: { facetSelections: r } } = U(), { state: { facetValues: i }, facet: o, actor: s } = X(), c = i.length > 0 ? i[0] : null, l = c ? nc(c.RangeStart) : "", d = c ? nc(c.RangeEnd) : "", [f, h] = u(l || ""), [g, _] = u(d || ""), v = i.length > 0 ? i[0] : null, y = v && v.RangeStart || "", b = v && v.RangeEnd || "";
	if (a(() => {
		let e = o.ParamName || o.Field;
		if (!e || !(e in r)) h(l), _(d);
		else if (e in r && r[e].items && r[e].items.length > 0) {
			let t = r[e].items[0].value.split(",");
			h(t[0].replace(/\//g, "-")), _(t[1].replace(/\//g, "-"));
		}
	}, [r]), y === null || b === null) return null;
	function x(e, n) {
		if (h(e), _(n), e === "" && n === "") t.clearFacet(o);
		else {
			let t = `${ac(e)},${ac(n)}`;
			s.setFacets([t]);
		}
	}
	return B(o.ParamName || o.Field), /* @__PURE__ */ p("div", {
		className: "hawk-facet-rail__facet-values",
		children: /* @__PURE__ */ p("div", {
			className: "hawk-facet-rail__facet-values-link",
			children: /* @__PURE__ */ m("div", {
				className: "hawk-open-range hawk-facet-type-date",
				children: [/* @__PURE__ */ p("input", {
					type: "datetime-local",
					className: "hawk-text-input hawk-date-value-start",
					value: f,
					min: l,
					max: d,
					onChange: function(e) {
						x(e.currentTarget.value, g);
					},
					"aria-label": e("start date")
				}), /* @__PURE__ */ p("input", {
					type: "datetime-local",
					className: "hawk-text-input hawk-date-value-end",
					value: g,
					min: l,
					max: d,
					onChange: function(e) {
						x(f, e.currentTarget.value);
					},
					"aria-label": e("end date")
				})]
			})
		})
	});
}
// src/components/ui/Facets/FacetTypes/OpenRangeNumber.tsx
function sc() {
	let { t: e } = n(), { actor: t } = U(), { state: { facetValues: r }, facet: i, actor: a } = X(), o = r.length > 0 ? r[0] : null, s = o && o.RangeStart || "", c = o && o.RangeEnd || "", [l, d] = u(s || ""), [f, h] = u(c || "");
	function g(e, n) {
		if (d(e), h(n), e === "" && n === "") t.clearFacet(i);
		else {
			let t = `${e},${n}`;
			a.setFacets([t]);
		}
	}
	return s === null || c === null ? null : (B(i.ParamName || i.Field), /* @__PURE__ */ p("div", {
		className: "hawk-facet-rail__facet-values",
		children: /* @__PURE__ */ p("div", {
			className: "hawk-facet-rail__facet-values-link",
			children: /* @__PURE__ */ m("div", {
				className: "hawk-open-range",
				children: [/* @__PURE__ */ p("input", {
					type: "text",
					className: "hawk-text-input value-start",
					"data-type": "currency",
					value: l,
					onChange: function(e) {
						g(e.currentTarget.value, f);
					},
					"aria-label": e("min range")
				}), /* @__PURE__ */ p("input", {
					type: "text",
					className: "hawk-text-input value-end",
					onChange: function(e) {
						g(l, e.currentTarget.value);
					},
					value: f,
					"aria-label": e("max range")
				})]
			})
		})
	}));
}
// src/components/ui/Facets/FacetTypes/OpenRange.tsx
function cc() {
	let { facet: e } = X();
	return e.DataType && e.DataType === "datetime" ? /* @__PURE__ */ p(oc, {}) : /* @__PURE__ */ p(sc, {});
}
// src/components/ui/Facets/FacetTypes/SizeItem.tsx
var lc = r.memo(({ size: e, onSwatchSelected: t, isNegated: n }) => /* @__PURE__ */ p("li", {
	className: e.Selected ? "selected" : "",
	children: /* @__PURE__ */ p("button", {
		onClick: () => t(e.Value, n),
		"aria-pressed": e.Selected,
		children: /* @__PURE__ */ p("div", { children: e.Label })
	})
}, e.Value));
// src/components/ui/Facets/FacetTypes/Size.tsx
function uc() {
	let { store: e } = U(), { facet: t, actor: n, state: { facetValues: r } } = X();
	function i(e, t) {
		t ? n.negateFacet(e) : n.selectFacet(e);
	}
	return /* @__PURE__ */ p("div", {
		className: "hawk-facet-rail__facet-values",
		children: /* @__PURE__ */ p("div", {
			className: "hawk-facet-rail__facet-values-size",
			children: /* @__PURE__ */ p("ul", {
				className: "hawk-facet-rail__facet-list col-sm-8",
				children: t.Values && r.map((n) => {
					let r = e.isFacetSelected(t, n).state === w.Negated;
					return /* @__PURE__ */ p(lc, {
						size: {
							...n,
							Value: n.Value || "",
							Label: n.Label || ""
						},
						onSwatchSelected: i,
						isNegated: r
					}, n.Value);
				})
			})
		})
	});
}
// src/components/ui/Facets/FacetTypes/NestedLinkItem.tsx
function dc(e) {
	let { store: t } = U(), { facet: n } = X(), [r, i] = u(!1), [a, o] = u(n.shouldTruncate), s = e.hierarchyValue || "", c = e.hierarchyValue.Children || [], l = 0, d = n.DisplayType === "truncating" && c.length > n.TruncateThreshold;
	if (d && a) {
		let e = c.length;
		c = c.slice(0, n.TruncateThreshold), l = e - n.TruncateThreshold;
	}
	return /* @__PURE__ */ m("li", {
		className: "hawk-facet-rail__facet-list-item hawkFacet-group",
		children: [/* @__PURE__ */ m("div", {
			className: "hawkFacet-group__inline",
			children: [/* @__PURE__ */ p("button", {
				onClick: () => c.length <= 0 ? e.onValueSelected(s, !1) : null,
				className: "hawk-facet-rail__facet-btn",
				"aria-pressed": e.isSelected,
				children: /* @__PURE__ */ m("span", {
					onClick: () => i(!r),
					style: e.isNegated ? { textDecoration: "line-through" } : void 0,
					className: e.isSelected ? "hawk-facet-rail__facet-name checked" : "hawk-facet-rail__facet-name",
					children: [
						e.hierarchyValue.Label,
						" ",
						n.ShowItemsCount ? `(${e.hierarchyValue.Count})` : ""
					]
				})
			}), c.length > 0 ? /* @__PURE__ */ p("button", {
				className: r ? "hawk-collapseState hawk-linklist" : "hawk-collapseState hawk-linklist collapsed",
				"aria-expanded": "false",
				onClick: () => i(!r),
				children: "\xA0"
			}) : null]
		}), r && c ? /* @__PURE__ */ p("div", {
			className: "hawk-facet-rail__w-100",
			children: /* @__PURE__ */ m("ul", {
				className: "hawkFacet-group-inside",
				children: [c.map((r) => {
					let i = t.isFacetSelected(n, r).state, a = i === w.Negated, o = i !== w.NotSelected;
					return /* @__PURE__ */ p(dc, {
						hierarchyValue: r,
						isSelected: o,
						isNegated: a,
						onValueSelected: e.onValueSelected
					}, r.Path);
				}), /* @__PURE__ */ p(f, { children: d && /* @__PURE__ */ p("li", {
					className: "hawk-facet-rail__facet-list-item hawk-show-more",
					children: /* @__PURE__ */ p("button", {
						onClick: () => o(!a),
						className: "hawk-facet-rail__show-more-btn",
						children: a ? `(+) Show ${l} More` : "(-) Show Less"
					})
				}) })]
			})
		}) : /* @__PURE__ */ p(f, {})]
	});
}
// src/components/ui/Facets/FacetTypes/NestedLink.tsx
function el() {
	let { store: e } = U(), { facet: t, state: { facetValues: n }, actor: r, renderer: i } = X();
	function a(e, t) {
		t ? r.negateFacet(e) : r.selectFacet(e);
	}
	return /* @__PURE__ */ m("div", {
		className: "hawk-facet-rail__facet-values",
		children: [/* @__PURE__ */ p("div", {
			className: "hawk-facet-rail__facet-values-linklist",
			children: /* @__PURE__ */ p("ul", {
				className: "hawk-facet-rail__facet-list",
				children: n.map((n) => {
					let r = e.isFacetSelected(t, n).state, i = r !== w.NotSelected, o = r === w.Negated;
					return /* @__PURE__ */ p(dc, {
						hierarchyValue: n,
						isSelected: i,
						isNegated: o,
						onValueSelected: a
					}, n.Value);
				})
			})
		}), i.renderTruncation()]
	});
}
// src/components/ui/Facets/FacetTypes/Distance.tsx
function tl() {
	var e;
	let { store: t } = U(), { facet: n, actor: r, renderer: i, state: { facetValues: a } } = X();
	return /* @__PURE__ */ m("div", {
		className: "hawk-facet-rail__facet-values",
		children: [/* @__PURE__ */ p("div", {
			className: "hawk-facet-rail__facet-values-link",
			children: /* @__PURE__ */ p("ul", {
				className: "hawk-facet-rail__facet-list",
				style: (e = n.ScrollHeight) === 0 ? { height: "inherit" } : {
					height: e,
					overflow: "auto"
				},
				children: /* @__PURE__ */ p("div", {
					className: "hawk-facet-rail__facet-values",
					children: /* @__PURE__ */ p("div", {
						className: "hawk-facet-rail__facet-values-link",
						children: /* @__PURE__ */ p("ul", {
							className: "hawk-facet-rail__facet-list",
							children: a.map((e) => {
								let i = t.isFacetSelected(n, e, t.negativeFacetValuePrefix).state, a = i !== w.NotSelected;
								return /* @__PURE__ */ p("li", {
									className: "hawk-facet-rail__facet-list-item",
									children: /* @__PURE__ */ p("button", {
										onClick: (t) => function(e, t) {
											t ? r.selectFacet(e) : r.setFacets([e]);
										}(e.Value, i),
										className: a ? "hawk-facet-rail__facet-btn selected" : "hawk-facet-rail__facet-btn",
										"aria-pressed": a,
										children: /* @__PURE__ */ m("span", {
											className: "hawk-facet-rail__facet-name",
											children: [e.Label, n.ShowItemsCount ? ` (${e?.Count})` : ""]
										})
									})
								}, e.Value);
							})
						})
					})
				})
			})
		}), i.renderTruncation()]
	});
}
// src/components/ui/Facets/Overrides.ts
var nl = [
	{
		facetType: F.Checkbox,
		component: oo
	},
	{
		facetType: F.NestedCheckbox,
		component: ds
	},
	{
		facetType: F.SearchWithin,
		component: so
	},
	{
		facetType: F.Link,
		component: co
	},
	{
		facetType: F.Slider,
		component: ss
	},
	{
		facetType: F.Swatch,
		component: ls
	},
	{
		facetType: F.OpenRange,
		component: cc
	},
	{
		facetType: F.Size,
		component: uc
	},
	{
		facetType: F.Nestedlink,
		component: el
	},
	{
		facetType: F.RecentSearches,
		component: 
		// src/components/ui/Facets/FacetTypes/RecentSearches.tsx
		function() {
			let { t: e } = n(), { facet: t } = X(), { actor: r, store: { pendingSearch: i } } = U(), { config: { siteDirectory: o } } = C(), s = I(t.FacetType), [c, l] = u(d(en(s, o), o));
			a(() => {
				l(d(en(s, o), o));
			}, [i.Keyword]);
			function d(e, t) {
				return t ? e[t] || {} : e;
			}
			return /* @__PURE__ */ p("div", {
				className: "hawk-facet-rail__facet-values",
				children: Object.keys(c).length ? /* @__PURE__ */ m("div", {
					className: "hawk-facet-rail__facet-values-recent-search",
					children: [Object.keys(c).map((e, t) => /* @__PURE__ */ m("div", {
						onClick: () => function(e) {
							r.setSearch({
								Keyword: e,
								IgnoreSpellcheck: !1
							}, !0, !0);
						}(e),
						children: [
							decodeURIComponent(e),
							" (",
							c[e],
							")"
						]
					}, t)), /* @__PURE__ */ p("button", {
						type: "button",
						onClick: () => (l([]), rn(t.FacetType), void 0),
						children: e("Clear All")
					})]
				}) : /* @__PURE__ */ p("div", { children: e("Recent searches are empty") })
			});
		}
	},
	{
		facetType: F.Distance,
		component: tl
	}
], rl = [
	{
		SuggestionType: W.Product,
		SuggestionStrategy: new ui()
	},
	{
		SuggestionType: W.Category,
		SuggestionStrategy: new ii()
	},
	{
		SuggestionType: W.Popular,
		SuggestionStrategy: new na()
	},
	{
		SuggestionType: W.Content,
		SuggestionStrategy: new ea()
	}
];
function il(e) {
	let t = [];
	for (let n in F) {
		let r = F[n], i = e.find((e) => e.facetType === r) || nl.find((e) => e.facetType === r);
		i && t.push(i);
	}
	return t;
}
function al(e) {
	let t = [];
	for (let n in W) {
		let r = W[n], i = e.find((e) => e.SuggestionType === r) || rl.find((e) => e.SuggestionType === r);
		i && t.push(i);
	}
	return t;
}
// src/components/ui/SearchBox/SearchBoxBase.tsx
function ol({ initialValue: e, onSubmit: t, onViewMatches: i, SuggestionList: o }) {
	let { config: s } = C(), c = al(s.autocompleteStrategies || []), { t: l, i18n: d } = n(), { store: { pendingSearch: f, searchResults: g } } = U(), [_, v] = u(""), y = s.showSuggestionsOnFocus === !0;
	a(() => {
		v(decodeURIComponent(f.Keyword || ""));
	}, [
		f.Keyword,
		e,
		f.IgnoreSpellcheck
	]), a(() => {
		g && g.AdjustedKeyword && v(decodeURIComponent(g.AdjustedKeyword));
	}, [g]);
	function b(e) {
		if (!e) return "";
		let t = c.find((t) => t.SuggestionType === e.SuggestionType);
		return t ? t.SuggestionStrategy.toString(e) : "";
	}
	return /* @__PURE__ */ p(r.Suspense, {
		fallback: /* @__PURE__ */ m("div", { children: [l("Loading"), "..."] }),
		children: /* @__PURE__ */ p(h, {
			stateReducer: function(e, t) {
				return t.type === "__autocomplete_mouseup__" || t.type === "__autocomplete_keydown_enter__" || t.type === "__autocomplete_click_item__" ? {
					...t,
					inputValue: e.inputValue
				} : t;
			},
			itemToString: (e) => b(e),
			onChange: function(e, t) {
				if (!e) return;
				let n = c.find((t) => t.SuggestionType === e.SuggestionType);
				n && n.SuggestionStrategy.handleItemChange(e, t);
			},
			initialInputValue: decodeURIComponent(e || ""),
			inputValue: _,
			children: (e) => {
				let { isOpen: n, inputValue: r, getInputProps: a, openMenu: s, closeMenu: c } = e, u = n && (r && r.length > 0 || y);
				return /* @__PURE__ */ m("div", {
					className: "hawk__searchBox__searchInput",
					"aria-labelledby": "autocomplete-search-box",
					children: [
						/* @__PURE__ */ p("div", {
							id: "autocomplete-search-box",
							className: "hidden-label",
							children: l("Autocomplete search box")
						}),
						/* @__PURE__ */ p("input", {
							type: "text",
							style: { width: "100%" },
							...a({
								onKeyDown: (n) => {
									t && (t(n, e), c());
								},
								onFocus: () => {
									r && r.length > 0 || y ? s() : c();
								},
								onChange: (e) => {
									v(e.target.value);
								},
								placeholder: l("Enter a search term"),
								"aria-labelledby": "autocomplete-search-box"
							})
						}),
						u ? /* @__PURE__ */ p(la, {
							query: r || "",
							downshift: e,
							onViewMatches: i,
							SuggestionList: o
						}) : null
					]
				});
			}
		})
	});
}
// src/components/ui/SearchBox/GlobalSearchBox.tsx
function sl({ SuggestionList: e }) {
	let { config: t } = C(), { store: n } = U();
	function r(e) {
		let r = V({
			Keyword: e || void 0,
			IndexName: t.indexName,
			Language: n.language || void 0
		});
		location.assign((t.searchPageUrl || "/search") + (r === "?" ? "" : r));
	}
	return /* @__PURE__ */ p("div", {
		className: "hawk hawk__searchBox",
		children: /* @__PURE__ */ p(ol, {
			onSubmit: function(e, t) {
				let { inputValue: n } = t;
				e.key === "Enter" && r(n);
			},
			onViewMatches: function(e) {
				let { inputValue: t, closeMenu: n } = e;
				r(t), n();
			},
			SuggestionList: e
		})
	});
}
// src/components/ui/SearchBox/SearchBox.tsx
function cl({ SuggestionList: e }) {
	let { store: t, actor: n } = U();
	return /* @__PURE__ */ p("div", {
		className: "hawk__searchBox",
		children: /* @__PURE__ */ p(ol, {
			onViewMatches: function(e) {
				let { inputValue: t, closeMenu: r } = e;
				n.setSearch({
					PageId: void 0,
					CustomUrl: void 0,
					Keyword: t || ""
				}, !0, !0), r();
			},
			initialValue: t && t.pendingSearch ? t.pendingSearch.Keyword : "",
			onSubmit: function(e, t) {
				let r = e.currentTarget.value.trim().length;
				e.key === "Enter" && r && n.setSearch({
					Keyword: encodeURIComponent(e.currentTarget.value),
					IgnoreSpellcheck: !1
				}, !0, !0);
			},
			SuggestionList: e
		})
	});
}
// src/components/ui/Facets/PlaceholderFacetValue.tsx
function ll() {
	let [e] = u(Math.round(Math.random() * 100 + 100));
	return /* @__PURE__ */ m("li", {
		className: "hawk-facet-rail__facet-list-item",
		children: [/* @__PURE__ */ p("span", { className: "hawk-facet-rail__facet-checkbox hawk-facet-rail__facet-checkbox-placeholder" }), /* @__PURE__ */ p("button", {
			className: "hawk-facet-rail__facet-btn",
			children: /* @__PURE__ */ p("span", {
				className: "hawk-facet-rail__facet-name",
				children: /* @__PURE__ */ p("div", {
					className: "hawk-facet-rail__facet-name-placeholder",
					style: { width: `${e}px` }
				})
			})
		})]
	});
}
// src/components/ui/Facets/PlaceholderFacet.tsx
function ul() {
	let [e] = u(Math.round(Math.random() * 125 + 125)), [t] = u(Math.round(Math.random() * 7 + 1));
	return /* @__PURE__ */ m("div", {
		className: "hawk-facet-rail__facet",
		children: [/* @__PURE__ */ p("div", {
			className: "hawk-facet-rail__facet-heading",
			children: /* @__PURE__ */ p("div", {
				className: "hawk-facet-rail__facet-heading-placeholder",
				style: { width: `${e}px` }
			})
		}), /* @__PURE__ */ p("div", {
			className: "hawk-facet-rail__facet-body",
			children: /* @__PURE__ */ p("div", {
				className: "hawk-facet-rail__facet-values hawk-facet-rail__facet-values-placeholder",
				children: /* @__PURE__ */ p("div", {
					className: "hawk-facet-rail__facet-values-checkbox",
					children: /* @__PURE__ */ p("ul", {
						className: "hawk-facet-rail__facet-list",
						children: [...Array(t)].map((e, t) => /* @__PURE__ */ p(ll, {}, t))
					})
				})
			})
		})]
	});
}
// src/components/ui/Facets/FacetList.tsx
function dl() {
	let { t: e } = n(), { store: { searchResults: t } } = U(), { config: r } = C(), [i] = u(Math.round(Math.random() * 2 + 3)), a = il(r.facetOverrides || []);
	return /* @__PURE__ */ p("ul", {
		className: "hawk-facet-rail__facet-list",
		tabIndex: 0,
		"aria-label": e("Facet list"),
		children: t ? t.Facets.map((e) => {
			if (!e.IsVisible || e.ScrollThreshold > e.Values.length || e.FieldType === "tab" || e.FacetType === "related") return null;
			let t = a.find((t) => t.facetType === e.FacetType), n = t ? t.component : null;
			return /* @__PURE__ */ p(no, {
				facet: e,
				children: n ? /* @__PURE__ */ p(n, {}) : /* @__PURE__ */ m("div", { children: [
					e.FieldType,
					" ",
					e.FacetType,
					" is not implemented!"
				] })
			}, e.FacetId);
		}) : [...Array(i)].map((e, t) => /* @__PURE__ */ p(ul, {}, t))
	});
}
function eu() {
	return typeof window < "u" && window.matchMedia("(max-width: 767px)").matches;
}
function tu() {
	let { t: e } = n(), [t, r] = u(eu), [i, o] = u(eu);
	return a(() => {
		let e = window.matchMedia("(max-width: 767px)"), t = () => {
			r(e.matches), o(e.matches);
		};
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []), /* @__PURE__ */ m("div", {
		className: "hawk-facet-rail" + (i ? " hawk-facet-rail--collapsed" : ""),
		children: [t ? /* @__PURE__ */ p("button", {
			type: "button",
			className: "hawk-facet-rail__heading",
			"aria-expanded": !i,
			onClick: () => o(!i),
			children: e("Filter By")
		}) : /* @__PURE__ */ p("div", {
			className: "hawk-facet-rail__heading",
			children: e("Filter By")
		}), !i && /* @__PURE__ */ p(dl, {})]
	});
}
// src/components/ui/Facets/StickyComponent.tsx
function nu({ children: e }) {
	let t = r.Children.toArray(e), n = t.filter((e) => e.props && e.props.className === "header"), i = t.filter((e) => !e.props || e.props.className !== "header");
	return /* @__PURE__ */ m("div", {
		className: "hawk-sticky",
		children: [n.length > 0 && /* @__PURE__ */ p("header", {
			className: "hawk-sticky__header hawk-facet-rail",
			children: n
		}), i]
	});
}
// src/components/svg/XCircleSVG.tsx
function ru(e) {
	return /* @__PURE__ */ m("svg", {
		viewBox: "0 0 32 32",
		className: "icon icon-help-header " + e.class,
		focusable: "false",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ p("path", {
				fill: "#d9534f",
				d: "M15.998 0c8.837 0 16 7.163 16 16s-7.163 16-16 16c-8.837 0-16-7.163-16-16v0c0-8.837 7.163-16 16-16v0z"
			}),
			/* @__PURE__ */ p("path", {
				fill: "#fff",
				d: "M13.6 11.646l7.171 7.171c0.541 0.541 0.541 1.417 0 1.958l0.002-0.002c-0.541 0.541-1.417 0.541-1.958 0l-7.171-7.171c-0.541-0.541-0.541-1.417 0-1.958l-0.002 0.002c0.541-0.541 1.417-0.541 1.958 0z"
			}),
			/* @__PURE__ */ p("path", {
				fill: "#fff",
				d: "M20.774 13.6l-7.174 7.174c-0.54 0.54-1.415 0.54-1.955 0l-0.002-0.002c-0.54-0.54-0.54-1.415 0-1.955l7.174-7.174c0.54-0.54 1.415-0.54 1.955 0l0.002 0.002c0.54 0.54 0.54 1.415 0 1.955z"
			})
		]
	});
}
// src/components/ui/Facets/Selections.tsx
function iu() {
	let { store: { facetSelections: e, pendingSearch: t, negativeFacetValuePrefix: r }, actor: i } = U(), { t: a, i18n: o } = n(), s = Object.keys(e).filter((e) => e !== "it");
	if (s.length === 0) return null;
	function c(e, t) {
		t ? i.clearFacetValue(e, t.value) : i.clearFacet(e);
	}
	function l(e, t) {
		let n = e.value;
		if (!n || n.indexOf(",") === -1) {
			let r = t.Ranges.find((t) => t.Value === e.value);
			return r ? r.Label : n;
		}
		let r = n.split(",");
		return t.IsCurrency && r.length > 1 ? `${t.CurrencySymbol} ${r[0]} - ${t.CurrencySymbol} ${r[1]}` : n.replace(",", " - ");
	}
	function u(e, n) {
		if (e.facet.FacetType === "openRange" && e.facet.DataType === "datetime") {
			let [e, r] = (n.label || ",").split(",");
			return e = rc(e, t.Language), r = rc(r, t.Language), `${e} - ${r}`;
		}
		return e.facet.FieldType === "range" ? l(n, e.facet) : e.facet.FacetType === "search" ? decodeURIComponent(decodeURIComponent(n.label)) : n.label;
	}
	return /* @__PURE__ */ m("div", {
		className: "hawk-facet-rail__selections",
		children: [/* @__PURE__ */ p("h4", { children: a("You've Selected") }), /* @__PURE__ */ m("ul", {
			className: "hawk-selections",
			children: [s.map((t) => {
				let n = e[t];
				return /* @__PURE__ */ m("li", {
					className: "hawk-selections__category",
					children: [/* @__PURE__ */ m("div", {
						className: "hawk-selections__category-wrapper",
						children: [/* @__PURE__ */ m("span", {
							className: "hawk-selections__category-name",
							children: [n.label, ":"]
						}), /* @__PURE__ */ p("ul", {
							className: "hawk-selections__item-list",
							children: n.items.map((e) => {
								let i = e.value.startsWith(r);
								return /* @__PURE__ */ m("li", {
									className: "hawk-selections__item",
									children: [/* @__PURE__ */ m("button", {
										onClick: () => c(t, e),
										className: "hawk-selections__item-remove",
										children: [/* @__PURE__ */ p(ru, {}), /* @__PURE__ */ m("span", {
											className: "visually-hidden",
											children: [
												"Unselect facet ",
												n.label,
												" ",
												e.label
											]
										})]
									}), /* @__PURE__ */ p("span", {
										className: i ? "hawk-selections__item-name hawk-selections__item-name--negated" : "hawk-selections__item-name",
										children: u(n, e)
									})]
								}, e.value);
							})
						})]
					}), /* @__PURE__ */ m("button", {
						onClick: () => c(t),
						className: "hawk-selections__category-remove",
						children: [
							/* @__PURE__ */ p(ru, {}),
							" ",
							/* @__PURE__ */ m("span", {
								className: "visually-hidden",
								children: ["Unselect all facets for ", n.label]
							})
						]
					})]
				}, t);
			}), /* @__PURE__ */ p("li", {
				className: "hawk-selections__category",
				children: /* @__PURE__ */ p("button", {
					onClick: function() {
						i.clearAllFacets();
					},
					className: "hawk-btn hawk-btn-primary-outline",
					children: a("Clear All")
				})
			})]
		})]
	});
}
// src/components/ui/Facets/SearchResultsLabel.tsx
function au() {
	let { store: { pendingSearch: e, searchResults: t } } = U(), { t: r } = n(), i = t && t.AdjustedKeyword || e.Keyword || "", a = i;
	try {
		a = decodeURIComponent(i);
	} catch {}
	return e.Keyword ? /* @__PURE__ */ p("div", {
		className: "hawk-facet-rail__results-label",
		children: /* @__PURE__ */ p("h3", { children: r("Search Results for") + " " + a })
	}) : t && t.PageHeading ? /* @__PURE__ */ p("div", {
		className: "hawk-facet-rail__results-label hawk-landing-page__heading",
		children: /* @__PURE__ */ p("h1", { children: t.PageHeading })
	}) : null;
}
// src/components/ui/Results/Tools/Sorting.tsx
function ou() {
	let { store: { searchResults: e, pendingSearch: t }, actor: r } = U(), { t: i } = n(), a = e ? e.Sorting.Items : [], o = a.find((e) => e.Selected), s = t.SortBy || (o ? o.Value : a.length ? a[0].Value : "score");
	return /* @__PURE__ */ m("div", {
		className: "hawk-sorting",
		children: [/* @__PURE__ */ p("span", {
			id: "sort-label",
			className: "hawk-sorting__label",
			children: i("Sort By")
		}), /* @__PURE__ */ p("select", {
			value: s,
			onChange: function(e) {
				r.setSearch({ SortBy: e.currentTarget.value });
			},
			"aria-labelledby": "sort-label",
			children: e ? e.Sorting.Items.map((e) => /* @__PURE__ */ p("option", {
				value: e.Value,
				children: e.Label
			}, e.Value)) : /* @__PURE__ */ p("option", {
				value: "score",
				children: i("Best Match")
			})
		})]
	});
}
// src/components/svg/LeftChevronSVG.tsx
function su(e) {
	return /* @__PURE__ */ p("svg", {
		viewBox: "0 0 19 32",
		className: "icon " + e.class,
		focusable: "false",
		"aria-hidden": "true",
		children: /* @__PURE__ */ p("path", { d: "M18.462 27.891c0.457 0.427 0.742 1.034 0.742 1.707s-0.285 1.279-0.741 1.705l-0.001 0.001c-0.467 0.437-1.097 0.705-1.789 0.705s-1.322-0.268-1.79-0.706l0.002 0.001-14.146-13.598c-0.457-0.427-0.742-1.034-0.742-1.707s0.285-1.28 0.741-1.705l0.001-0.001 14.142-13.589c0.468-0.436 1.097-0.704 1.79-0.704s1.322 0.268 1.791 0.706l-0.002-0.001c0.457 0.427 0.742 1.034 0.742 1.707s-0.285 1.28-0.741 1.705l-0.001 0.001-11.597 11.883z" })
	});
}
// src/components/svg/RightChevronSVG.tsx
function cu(e) {
	return /* @__PURE__ */ p("svg", {
		viewBox: "0 0 19 32",
		className: "icon " + e.class,
		focusable: "false",
		"aria-hidden": "true",
		children: /* @__PURE__ */ p("path", { d: "M0.738 4.109c-0.457-0.427-0.742-1.034-0.742-1.707s0.285-1.28 0.741-1.705l0.001-0.001c0.467-0.437 1.097-0.705 1.789-0.705s1.322 0.268 1.79 0.706l-0.002-0.001 14.146 13.598c0.457 0.427 0.742 1.034 0.742 1.707s-0.285 1.279-0.741 1.705l-0.001 0.001-14.142 13.589c-0.468 0.436-1.097 0.704-1.79 0.704s-1.322-0.268-1.791-0.706l0.002 0.001c-0.457-0.427-0.742-1.034-0.742-1.707s0.285-1.279 0.741-1.705l0.001-0.001 11.597-11.883z" })
	});
}
// src/components/ui/Results/Tools/Pager.tsx
function lu({ page: e, totalPages: t, onPageChange: r }) {
	let [i, a] = u(void 0), [o, s] = u(!1), { t: c } = n();
	function l(e) {
		isNaN(e) || e < 1 || e > t ? (s(!0), setTimeout(() => {
			s(!1);
		}, 500)) : (a(void 0), r(e));
	}
	function d() {
		return i === void 0 ? e : i || "";
	}
	return /* @__PURE__ */ m("div", {
		className: "hawk-pagination__controls",
		children: [
			/* @__PURE__ */ m("button", {
				type: "button",
				className: "hawk-pagination__item",
				onClick: function() {
					l(e - 1);
				},
				children: [/* @__PURE__ */ p(su, { class: "hawk-pagination__left" }), /* @__PURE__ */ p("span", {
					className: "visually-hidden",
					children: c("Previous page")
				})]
			}),
			/* @__PURE__ */ p("input", {
				type: "number",
				value: d(),
				onChange: function(e) {
					a(e.currentTarget.value);
				},
				onKeyDown: function(e) {
					[
						"+",
						"-",
						".",
						"e",
						"E"
					].includes(e.key) ? e.preventDefault() : e.key === "Enter" && l(parseInt(e.currentTarget.value, 10));
				},
				onBlur: function(t) {
					Number(t.currentTarget.value) !== e && l(parseInt(t.currentTarget.value, 10));
				},
				min: "1",
				max: t,
				"aria-label": c("Page {{page}} of {{total}}", {
					page: d(),
					total: t
				}),
				className: o ? "hawk-pagination__input error" : "hawk-pagination__input"
			}),
			/* @__PURE__ */ m("span", {
				className: "hawk-pagination__total-text",
				children: ["\xA0 of ", t]
			}),
			/* @__PURE__ */ m("button", {
				type: "button",
				className: "hawk-pagination__item",
				onClick: function() {
					l(e + 1);
				},
				children: [/* @__PURE__ */ p(cu, { class: "hawk-pagination__right" }), /* @__PURE__ */ p("span", {
					className: "visually-hidden",
					children: c("Next page")
				})]
			})
		]
	});
}
// src/components/ui/Results/Tools/ItemsPerPage.tsx
function uu() {
	let { t: e } = n(), { store: { searchResults: t, pendingSearch: r }, actor: i } = U(), a = t ? t.Pagination.Items : [], o = a.find((e) => e.Selected), s = r.MaxPerPage || (o ? o.PageSize : a.length ? a[0].PageSize : 12);
	return /* @__PURE__ */ p("div", {
		className: "hawk-items-per-page",
		children: /* @__PURE__ */ p("select", {
			value: s,
			onChange: function(e) {
				i.setSearch({
					MaxPerPage: Number(e.currentTarget.value),
					PageNo: 1
				});
			},
			"aria-label": e("Items per page"),
			children: t ? t.Pagination.Items.map((e) => /* @__PURE__ */ p("option", {
				value: e.PageSize,
				children: e.Label
			}, e.PageSize)) : /* @__PURE__ */ p("option", {
				value: 12,
				children: e("12 Items Per Page")
			})
		})
	});
}
// src/components/ui/Results/Tools/Pagination.tsx
function du() {
	let { store: { searchResults: e, pendingSearch: t }, actor: n } = U();
	return /* @__PURE__ */ m("div", {
		className: "hawk-pagination",
		children: [/* @__PURE__ */ p(lu, {
			page: e ? t.PageNo || 1 : 0,
			totalPages: e ? e.Pagination.NofPages : 0,
			onPageChange: function(e) {
				n.setSearch({ PageNo: e }), window.scrollTo(0, 0);
			}
		}), /* @__PURE__ */ p(uu, {})]
	});
}
// src/components/ui/Results/ToolRow.tsx
function ed() {
	return /* @__PURE__ */ m("div", {
		className: "hawk-tool-row",
		children: [/* @__PURE__ */ p("div", {
			className: "hawk-tool-row__item",
			children: /* @__PURE__ */ p(ou, {})
		}), /* @__PURE__ */ p("div", {
			className: "hawk-tool-row__item",
			children: /* @__PURE__ */ p(du, {})
		})]
	});
}
// src/components/svg/PlaceholderSVG.tsx
function td(e) {
	return /* @__PURE__ */ p("svg", {
		x: "0px",
		y: "0px",
		viewBox: "0 0 489.4 489.4",
		className: "icon " + e.class,
		focusable: "false",
		"aria-hidden": "true",
		children: /* @__PURE__ */ p("g", { children: /* @__PURE__ */ m("g", { children: [/* @__PURE__ */ p("path", { d: "M0,437.8c0,28.5,23.2,51.6,51.6,51.6h386.2c28.5,0,51.6-23.2,51.6-51.6V51.6c0-28.5-23.2-51.6-51.6-51.6H51.6\n			C23.1,0,0,23.2,0,51.6C0,51.6,0,437.8,0,437.8z M437.8,464.9H51.6c-14.9,0-27.1-12.2-27.1-27.1v-64.5l92.8-92.8l79.3,79.3\n			c4.8,4.8,12.5,4.8,17.3,0l143.2-143.2l107.8,107.8v113.4C464.9,452.7,452.7,464.9,437.8,464.9z M51.6,24.5h386.2\n			c14.9,0,27.1,12.2,27.1,27.1v238.1l-99.2-99.1c-4.8-4.8-12.5-4.8-17.3,0L205.2,333.8l-79.3-79.3c-4.8-4.8-12.5-4.8-17.3,0\n			l-84.1,84.1v-287C24.5,36.7,36.7,24.5,51.6,24.5z" }), /* @__PURE__ */ p("path", { d: "M151.7,196.1c34.4,0,62.3-28,62.3-62.3s-28-62.3-62.3-62.3s-62.3,28-62.3,62.3S117.3,196.1,151.7,196.1z M151.7,96\n			c20.9,0,37.8,17,37.8,37.8s-17,37.8-37.8,37.8s-37.8-17-37.8-37.8S130.8,96,151.7,96z" })] }) })
	});
}
// src/components/ui/Results/PlaceholderImage.tsx
function nd({ showSpinner: e }) {
	return /* @__PURE__ */ p("div", {
		className: "hawk-results__item-placeholder",
		children: /* @__PURE__ */ p(td, { class: "hawk-placeholderSVG" })
	});
}
// src/components/ui/Results/PlaceholderItem.tsx
function rd() {
	return /* @__PURE__ */ m("li", {
		className: "hawk-results__item hawk-results__item--placeholder",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ p("div", {
			className: "hawk-results__item-image",
			children: /* @__PURE__ */ p(nd, { showSpinner: !1 })
		}), /* @__PURE__ */ p("div", {
			className: "hawk-results__item-name",
			children: /* @__PURE__ */ p("div", { className: "hawk-results__item-name-placeholder" })
		})]
	});
}
// src/components/ui/Spinner.tsx
function id({ isVisible: e }) {
	let { t, i18n: r } = n();
	return e ? /* @__PURE__ */ p("div", {
		className: "hawk-modal",
		children: /* @__PURE__ */ m("div", {
			className: "hawk-modal__content",
			children: [t("Loading"), "..."]
		})
	}) : null;
}
// src/components/ui/Results/ResultImage.tsx
function ad({ item: e, websiteUrl: t, itemTitleFieldName: n, imageUrlFieldName: r, imageUrl: i, imageTitle: a, onLoadCallBack: o, onClickImage: s }) {
	let { config: c } = C(), [l, d] = u("loading"), f = J(i || (r ? ai(e, r) : q(e, "image", c)), t || c.websiteUrl);
	if (!f) return null;
	let h = a || Y(n ? ai(e, n) : q(e, "title", c));
	return /* @__PURE__ */ m("div", {
		className: "hawk-results__item-image",
		...s && { onClick: (e) => s(e) },
		children: [l !== "failed" && /* @__PURE__ */ p("div", {
			style: l === "loaded" ? {} : {
				overflow: "hidden",
				width: "0px",
				height: "0px"
			},
			children: /* @__PURE__ */ p("img", {
				onLoad: () => {
					o && o(), d("loaded");
				},
				onError: () => d("failed"),
				src: f,
				alt: h || ""
			})
		}), l === "loaded" ? null : /* @__PURE__ */ p(nd, { showSpinner: l === "loading" })]
	});
}
// src/util/ResultClick.ts
function od(e, t, n, r) {
	try {
		P.track("click", {
			event: e,
			uniqueId: t.DocId,
			trackingId: n,
			url: r
		});
	} catch {}
}
function sd(e, t) {
	let { store: n } = U();
	return (r) => od(r, e, n.searchResults ? n.searchResults.TrackingId : void 0, t);
}
// src/components/ui/Results/ResultItem.tsx
function cd({ item: e }) {
	let { config: t } = C(), n = Y(q(e, "title", t)), r = J(q(e, "url", t), t.websiteUrl), i = Y(q(e, "description", t)), a = sd(e, r), o = /* @__PURE__ */ m(f, { children: [
		/* @__PURE__ */ p(ad, {
			item: e,
			imageTitle: n
		}),
		/* @__PURE__ */ p("div", {
			className: "hawk-results__item-name",
			children: /* @__PURE__ */ p("span", { children: n })
		}),
		i && /* @__PURE__ */ p("p", {
			className: "hawk-results__item-description",
			children: i
		})
	] });
	return /* @__PURE__ */ p("li", {
		className: "hawk-results__item",
		onClick: a,
		children: r ? /* @__PURE__ */ p("a", {
			className: "hawk-results__item-link",
			href: r,
			children: o
		}) : o
	});
}
// src/components/ui/Results/ResultListing.tsx
function ld({ ResultItem: e = cd }) {
	let { store: { isLoading: t, searchResults: r } } = U(), { t: i } = n(), a = r ? r.Results : [];
	return /* @__PURE__ */ m("ul", {
		className: "hawk-results__listing",
		"aria-label": i("Search results"),
		children: [/* @__PURE__ */ p(id, { isVisible: t }), a.length ? a.map((t) => /* @__PURE__ */ p(e, { item: t }, t.DocId)) : [...Array(12)].map((e, t) => /* @__PURE__ */ p(rd, {}, t))]
	});
}
// src/components/ui/Results/MerchandisingBanner.tsx
function $({ BannerZone: e }) {
	let { store: { isLoading: t, searchResults: n } } = U(), r = n ? n.Merchandising.Items.filter((t) => t.Zone === e) : [];
	r = r.concat(n ? n.FeaturedItems.Items.filter((t) => t.Zone === e) : []);
	function i(e) {
		return { __html: e.Output };
	}
	function a(e, t) {
		function r(e, t) {
			n && n.TrackingId && P.track(e, {
				...t,
				trackingId: n.TrackingId
			});
		}
		switch (e.ContentType) {
			case N.Custom:
			case N.Widget: return /* @__PURE__ */ p("div", { children: /* @__PURE__ */ p("div", {
				onClick: () => {
					r("bannerclick", {
						bannerId: e.BannerId,
						campaignId: e.CampaignId
					});
				},
				className: "text-left",
				dangerouslySetInnerHTML: i(e)
			}) }, t);
			case N.Image:
				let n = e.ImageUrl;
				return /* @__PURE__ */ p("div", {
					className: "text-left",
					children: /* @__PURE__ */ p("a", {
						onClick: () => {
							r("bannerclick", {
								bannerId: e.BannerId,
								campaignId: e.CampaignId
							});
						},
						href: e.ForwardUrl,
						title: e.ImageTitle,
						children: /* @__PURE__ */ p("img", {
							onLoad: () => {
								r("bannerimpression", {
									bannerId: e.BannerId,
									campaignId: e.CampaignId
								});
							},
							src: n,
							title: e.ImageTitle,
							alt: e.AltTag
						})
					})
				}, t);
			default: return null;
		}
	}
	return r.length > 0 ? /* @__PURE__ */ p("div", {
		className: "hawk-preview__banner-container",
		children: r.map((e, t) => a(e, t))
	}) : null;
}
// src/components/ui/Results/Tabs.tsx
function ud() {
	let { actor: e, store: { searchResults: t } } = U(), { config: n } = C(), r = t && t.Facets.find((e) => e.FieldType === "tab");
	return a(() => {
		r && r.Values.filter((e) => e.Selected).length === 0 && n.tabConfig && n.tabConfig.alwaysOn && e.setFacetValues(r, [r.Values[0]]);
	}, [r]), !r || r.Values.length === 0 ? null : /* @__PURE__ */ p("div", {
		className: "hawk-preview__results_tabs",
		children: /* @__PURE__ */ p("ul", {
			className: "hawk-tabs",
			role: "tablist",
			children: r.Values.map((t, n) => /* @__PURE__ */ p("li", {
				className: "hawk-tabs__item" + (t.Selected ? " active" : ""),
				children: /* @__PURE__ */ m("button", {
					type: "button",
					role: "tab",
					"aria-selected": !!t.Selected,
					className: "hawk-tabs__link",
					onClick: () => e.setFacetValues(r, [t]),
					children: [t.Label, typeof t.Count == "number" && /* @__PURE__ */ m("span", {
						className: "hawk-tabs__count",
						children: [
							" (",
							t.Count,
							")"
						]
					})]
				})
			}, `results_type_tab_${n}`))
		})
	});
}
// src/components/ui/AdjustedKeyword.tsx
function dd() {
	let { store: { searchResults: e }, actor: t } = U(), { t: r } = n();
	return !e || !e.AdjustedKeyword ? null : /* @__PURE__ */ m("p", {
		className: "hawk__adjusted-keyword",
		children: [
			r("Showing results for"),
			" ",
			/* @__PURE__ */ p("strong", { children: e.AdjustedKeyword }),
			". ",
			r("Search instead for"),
			" ",
			/* @__PURE__ */ p("button", {
				type: "button",
				className: "hawk__adjusted-keyword-original",
				onClick: () => t.setSearch({
					Keyword: e.Keyword,
					IgnoreSpellcheck: !0
				}, !0, !0),
				children: e.Keyword
			}),
			"."
		]
	});
}
// src/components/ui/AutoCorrect/AutoCorrectSuggestion.tsx
function ef() {
	let { store: { searchResults: e }, actor: t } = U(), { t: r } = n();
	return !e || !e.DidYouMean || !e.DidYouMean.length ? null : /* @__PURE__ */ p("div", {
		className: "hawk-autocorrect-suggestion-container",
		children: /* @__PURE__ */ m("div", {
			className: "hawk-autocorrect-suggestion",
			children: [/* @__PURE__ */ p("h3", { children: r("Did you mean?") }), e.DidYouMean.map((e, n) => /* @__PURE__ */ p("button", {
				type: "button",
				className: "hawk-autocorrect-suggestion__keyword",
				onClick: () => t.setSearch({ Keyword: e }, !0, !0),
				children: e
			}, n))]
		})
	});
}
// src/components/ui/Results/Results.tsx
function tf({ ResultItem: e = cd }) {
	let { store: { isLoading: t, searchResults: r, requestError: i } } = U(), { t: a } = n();
	return i ? /* @__PURE__ */ p("p", {
		className: "hawk-results__error",
		role: "alert",
		children: a("An error occurred while searching for your results. Please contact the site administrator.")
	}) : (!r || r.Results.length === 0) && !t ? /* @__PURE__ */ m("div", {
		className: "hawk-results hawk-results--empty",
		children: [/* @__PURE__ */ p("p", {
			className: "hawk-results__no-results",
			children: a("No Results")
		}), /* @__PURE__ */ p(ef, {})]
	}) : /* @__PURE__ */ m("div", {
		className: "hawk-results",
		children: [
			/* @__PURE__ */ p(au, {}),
			/* @__PURE__ */ p(dd, {}),
			/* @__PURE__ */ p(ef, {}),
			/* @__PURE__ */ p("div", {
				className: "hawk-preview__bannerTop",
				children: /* @__PURE__ */ p($, { BannerZone: "Top" })
			}),
			/* @__PURE__ */ p(iu, {}),
			/* @__PURE__ */ p(ud, {}),
			/* @__PURE__ */ p("div", {
				className: "hawk-results__top-tool-row",
				children: /* @__PURE__ */ p(ed, {})
			}),
			/* @__PURE__ */ p(ld, { ResultItem: e }),
			/* @__PURE__ */ m("div", {
				className: "hawk-preview__bannerBottom",
				children: [
					/* @__PURE__ */ p($, { BannerZone: "Bottom" }),
					/* @__PURE__ */ p($, { BannerZone: "Bottom2" }),
					/* @__PURE__ */ p($, { BannerZone: "BannerBottom2" })
				]
			}),
			/* @__PURE__ */ p("div", {
				className: "hawk-results__bottom-tool-row",
				children: /* @__PURE__ */ p(ed, {})
			})
		]
	});
}
// src/components/ui/RelatedSearch.tsx
function nf() {
	let { actor: e, store: { searchResults: t } } = U(), n = t && t.Facets.length && t.Facets.find((e) => e.FacetType === "related");
	return n ? /* @__PURE__ */ m("div", {
		className: "hawk-related_search-container",
		children: [/* @__PURE__ */ p("span", {
			className: "heading",
			children: "Related Searches: "
		}), n.Values.map((t, r) => /* @__PURE__ */ m("span", {
			onClick: () => function(t) {
				e.setSearch({ Keyword: t });
			}(t.Value),
			className: "related-searched-words",
			children: [
				" ",
				t.Label,
				" ",
				r < n.Values.length - 1 && /* @__PURE__ */ p(f, { children: "|" })
			]
		}, r))]
	}) : null;
}
// src/components/ui/LanguageSelector.tsx
function rf({ title: e, languages: t, facetName: n }) {
	let { store: { pendingSearch: r }, actor: i } = U(), [o, s] = u("sl");
	return a(() => {
		if (n) {
			let e = ((r || {}).FacetSelections || {})[n];
			e && s(e[0]);
		}
	}, [r.FacetSelections]), /* @__PURE__ */ m("div", {
		className: "hawk-language",
		children: [/* @__PURE__ */ p("span", {
			className: "hawk-language__label",
			children: e
		}), /* @__PURE__ */ p("select", {
			value: o,
			onChange: function(e) {
				n && i.setSearch({ Language: e.currentTarget.value });
			},
			children: [{
				value: "sl",
				label: e
			}].concat(t).map((e) => /* @__PURE__ */ p("option", {
				value: e.value,
				disabled: e.value === "sl",
				children: e.label
			}, e.value))
		})]
	});
}
// src/components/ui/CustomPage/CustomPageHtml.tsx
function af() {
	let { store: { searchResults: e } } = U();
	return e && e.CustomHtml !== void 0 ? /* @__PURE__ */ p("div", {
		className: "hawkpagecustomhtml",
		dangerouslySetInnerHTML: { __html: e?.CustomHtml }
	}) : /* @__PURE__ */ p(f, {});
}
// src/components/QueryStringListener.tsx
function of() {
	let { store: e, actor: t } = U();
	return a(() => function(e) {
		return window.addEventListener("popstate", e), () => window.removeEventListener("popstate", e);
	}(() => {
		t.setSearch(er(location.search), !1);
	})), a(() => {
		e.doHistory && function(e) {
			let t = e && e !== "?" ? e.startsWith("?") ? e : "?" + e : "", n = location.pathname + t + location.hash;
			n !== location.pathname + location.search + location.hash && window.history.pushState(window.history.state, "", n);
		}(V(e.pendingSearch));
	}, [e.pendingSearch]), null;
}
// src/components/RedirectURLListener.tsx
function sf({ message: e }) {
	return /* @__PURE__ */ p("p", {
		className: "hawk-redirect",
		children: /* @__PURE__ */ p("a", {
			href: e,
			children: e
		})
	});
}
function cf({ RedirectAlertMessage: e = sf }) {
	let { store: t } = U(), [n, r] = u(""), [i, o] = u(!1);
	return a(() => {
		let e = t.searchResults && t.searchResults.Redirect && t.searchResults.Redirect.Location;
		r(e || "");
	}, [t.searchResults]), a(() => {
		i && n && window.location.assign(n);
	}, [i, n]), n ? /* @__PURE__ */ p(e, {
		message: n,
		setRedirect: o
	}) : null;
}
export { dd as AdjustedKeyword, ef as AutoCorrectSuggestion, oo as Checkbox, S as ConfigProvider, N as ContentType, af as CustomPageHtml, sa as CustomSuggestionList, tl as Distance, no as Facet, dl as FacetList, tu as FacetRail, w as FacetSelectionState, F as FacetType, sl as GlobalSearchBox, ti as Hawksearch, rf as LanguageSelector, co as Link, $ as MerchandisingBanner, ds as NestedCheckbox, el as NestedLink, cc as OpenRange, du as Pagination, rd as PlaceholderItem, of as QueryStringListener, uo as RangeSlider, cf as RedirectURLListener, nf as RelatedSearch, ad as ResultImage, cd as ResultItem, ld as ResultListing, tf as Results, le as RuleOperatorType, ce as RuleType, so as Search, cl as SearchBox, au as SearchResultsLabel, iu as Selections, uc as Size, ss as Slider, ou as Sorting, id as Spinner, nu as StickyComponent, ur as StoreProvider, G as Suggestion, W as SuggestionType, ls as Swatch, cs as SwatchItem, ud as Tabs, ed as ToolRow, P as TrackingEvent, J as absoluteUrl, B as addToRangeFacets, ut as createGuid, Y as decodeEntities, ai as firstValue, ic as formatDate, rc as formatDateTime, I as getCookie, V as getSearchQueryString, lt as getVisitExpiry, ct as getVisitorExpiry, b as isSearchPagePath, un as isUnknownLandingPage, cn as landingPageUrl, ln as otherLandingPageUrl, dn as parseLocation, er as parseSearchQueryString, q as resultField, L as setCookie, g as tConfig, nc as toDateTimeLocal, od as trackResultClick, X as useFacet, C as useHawkConfig, U as useHawksearch, sd as useResultClick, y as withDefaults };

//# sourceMappingURL=index.js.map