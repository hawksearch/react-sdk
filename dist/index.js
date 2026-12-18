import e from "i18next";
import { initReactI18next as t, useTranslation as n } from "react-i18next";
import r, { useContext as i, useEffect as a, useMemo as o, useRef as s, useState as c } from "react";
import { Fragment as l, jsx as u, jsxs as d } from "react/jsx-runtime";
import f from "downshift";
// src/util/i18n.ts
e.use(t).init({
	interpolation: { escapeValue: !1 },
	keySeparator: !1,
	lng: "en",
	resources: {}
});
var p = e, m = "https://dashboard-na.hawksearch.com";
function h(e) {
	let t = new URL(e, "http://localhost").pathname;
	return t.length > 1 ? t.replace(/\/+$/, "") : "";
}
function g(e) {
	let t = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0)), n = t.searchPageUrl || "/search";
	return {
		dashboardUrl: m,
		removeSearchParams: !0,
		negativeFacetValuePrefix: "-",
		followRedirects: !0,
		updatePageMeta: !0,
		trackPageLoad: !0,
		autocompleteDebounce: 200,
		...t,
		searchPageUrl: n,
		siteDirectory: t.siteDirectory === void 0 ? h(n) : h(t.siteDirectory || "/"),
		enableTrackEvent: t.enableTrackEvent ?? !!t.trackEventUrl
	};
}
function _(e, t) {
	return !t || e === t || e === t + "/" || e.startsWith(t + "/");
}
// src/components/ConfigProvider.tsx
var v = r.createContext({});
function y({ config: e, children: t }) {
	let n = o(() => g(e), [e]);
	return /* @__PURE__ */ u(v.Provider, {
		value: { config: n },
		children: t
	});
}
function b() {
	let e = i(v);
	if (!e.config) throw Error("No HawksearchConfig is available, did you forget to wrap your components in a Hawksearch component?");
	return e;
}
// src/store/Store.ts
var x = /* @__PURE__ */ function(e) {
	return e[e.NotSelected = 0] = "NotSelected", e[e.Selected = 1] = "Selected", e[e.Negated = 2] = "Negated", e;
}({}), S = class {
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
}, ee = class {
	constructor(e) {
		Object.assign(this, e), this.Items = e.Items.map((e) => new te(e));
	}
}, te = class {
	constructor(e) {
		Object.assign(this, e);
	}
}, C = class {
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
}, w = class {
	constructor(e) {
		Object.assign(this, e), this.Items = e.Items.map((e) => new ne(e));
	}
}, ne = class {
	constructor(e) {
		Object.assign(this, e);
	}
}, T = class {
	constructor(e) {
		Object.assign(this, e), Object.keys(e).forEach((t) => {
			let n = e[t];
			this[t] = new re(n);
		});
	}
}, re = class {
	constructor(e) {
		Object.assign(this, e), this.Items = e.Items.map((e) => new E(e));
	}
}, E = class {
	constructor(e) {
		Object.assign(this, e);
	}
}, ie = class {
	constructor(e) {
		Object.assign(this, e);
	}
}, D = class {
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
		Object.assign(this, e), this.SwatchData = e.SwatchData.map((e) => new D(e)), this.Ranges = e.Ranges.map((e) => new ae(e)), this.Values = e.Values.map((e) => new ie(e));
	}
}, O = class e {
	constructor(t) {
		Object.assign(this, t), t.Parent && (this.Parent = new e(t.Parent)), this.Rules = t.Rules ? t.Rules.map((t) => new e(t)) : [];
	}
}, k = /* @__PURE__ */ function(e) {
	return e[e.Group = 0] = "Group", e[e.Eval = 1] = "Eval", e;
}({}), se = /* @__PURE__ */ function(e) {
	return e[e.All = 0] = "All", e[e.Any = 1] = "Any", e[e.None = 2] = "None", e;
}({}), ce = class {
	constructor(e) {
		Object.assign(this, e), this.Rule = new O(this.Rule);
	}
}, A = class {
	constructor(e) {
		Object.assign(this, e), e && e.Items && (this.Items = e.Items ? e.Items.map((e) => new M(e)) : []);
	}
}, le = class {
	constructor(e) {
		Object.assign(this, e), e && e.Items && (this.Items = e.Items ? e.Items.map((e) => new ue(e)) : []);
	}
}, j = class {
	constructor(e) {
		Object.assign(this, e), e.FeaturedItems && (this.FeaturedItems = e.FeaturedItems.map((e) => new C(e))), e.Trigger && (this.Trigger = new ce(e.Trigger));
	}
}, M = class extends j {
	constructor(e) {
		super(e), Object.assign(this, e), this.Items = e.Items.map((e) => new C(e));
	}
}, ue = class extends j {
	constructor(e) {
		super(e), Object.assign(this, e);
	}
}, de = class {
	constructor(e) {
		Object.assign(this, e), this.Items = e.Items.map((e) => new j(e));
	}
}, et = class {
	constructor(e) {
		Object.assign(this, e), this.Pagination = new ee(e.Pagination), this.Merchandising = new le(e.Merchandising), this.FeaturedItems = new A(e.FeaturedItems), this.Results = e.Results.map((e) => new C(e)), this.Facets = e.Facets.map((e) => new oe(e)), this.PageContent = e.PageContent ? e.PageContent.map((e) => new de(e)) : [], this.Selections = new T(e.Selections), this.Sorting = new w(e.Sorting);
	}
}, tt = /* @__PURE__ */ function(e) {
	return e.Image = "image", e.Widget = "widget", e.Featured = "featured", e.Custom = "custom", e.LandingPage = "landingPage", e;
}({}), nt = /* @__PURE__ */ function(e) {
	return e[e.item = 1] = "item", e[e.landing = 2] = "landing", e[e.cart = 3] = "cart", e[e.order = 4] = "order", e[e.custom = 5] = "custom", e;
}(nt || {}), rt = /* @__PURE__ */ function(e) {
	return e[e.Initial = 1] = "Initial", e[e.Refinement = 2] = "Refinement", e;
}({}), it = {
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
}, at = [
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
], N = class e {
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
			PageTypeId: nt[e],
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
		return !(!at.includes(String(e).toLowerCase()) || this.trackConfig && !this.trackConfig.find((t) => it[t] === String(e).toLowerCase()));
	}
}.getInstance(), P = /* @__PURE__ */ function(e) {
	return e.Checkbox = "checkbox", e.NestedCheckbox = "nestedcheckbox", e.Link = "link", e.Nestedlink = "nestedlinklist", e.Slider = "slider", e.Swatch = "swatch", e.Rating = "rating", e.Size = "size", e.SearchWithin = "search", e.RecentSearches = "recentsearches", e.RelatedSearches = "related", e.OpenRange = "openRange", e.Distance = "distance", e;
}({}), ot = () => {
	let e = /* @__PURE__ */ new Date();
	return e.setTime(e.getTime() + 31104e6), e.toUTCString();
}, st = () => {
	let e = /* @__PURE__ */ new Date();
	return e.setTime(e.getTime() + 144e5), e.toUTCString();
}, ct = () => {
	let e = [], t = "0123456789abcdef";
	for (let n = 0; n < 36; n++) e[n] = t.substr(Math.floor(Math.random() * 16), 1);
	return e[14] = "4", e[19] = t.substr(e[19] & 3 | 8, 1), e[8] = e[13] = e[18] = e[23] = "-", e.join("");
}, lt = () => {
	let e = [];
	for (let t = 0; t < 16; t++) e[t] = "0123456789abcdef".substr(Math.floor(Math.random() * 16), 1);
	return e.join("");
}, F = (e) => {
	let t = e + "=", n = document.cookie.split(";");
	for (let e = 0; e < n.length; e++) {
		let r = n[e];
		for (; r.charAt(0) === " ";) r = r.substring(1, r.length);
		if (r.indexOf(t) === 0) return r.substring(t.length, r.length);
	}
	return null;
}, I = (e, t, n) => {
	let r;
	r = n ? "; expires=" + n : "", document.cookie = e + "=" + t + r + "; path=/";
};
function ut() {
	let e = /* @__PURE__ */ new Date();
	return e.setTime(e.getTime() + 432e5), e.toUTCString();
}
var dt = (e, t) => {
	if (!e) return {};
	let n = {};
	return (e || "").split(",").forEach((e) => {
		let r = e.split("|");
		t ? r.length > 2 && (n[r[0]] = n[r[0]] || {}, n[r[0]][r[1]] = r[2]) : n[r[0]] = r[1];
	}), n;
};
function en(e) {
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
var tn = (e, t) => {
	let n = F(P.RecentSearches);
	if (!n) {
		e ? I(P.RecentSearches, `${e}|${t}|1`, ut()) : I(P.RecentSearches, `${t}|1`, ut());
		return;
	}
	let r = dt(n, e);
	e ? (r[e] = r[e] && typeof r[e] == "object" ? r[e] : {}, r[e][t] ? r[e][t] = Number(r[e][t]) + 1 : r[e] = {
		...r[e],
		[t]: 1
	}) : r[t] ? r[t] = Number(r[t]) + 1 : r = {
		...r,
		[t]: 1
	};
	let i = en(r);
	I(P.RecentSearches, i, ut());
}, nn = (e) => {
	document.cookie = e + "=;expires=Thu, 01 Jan 1970 00:00:01 GMT;";
};
// src/net/HawkClient.ts
function rn(e) {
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
}, L = /* @__PURE__ */ function(e) {
	return e.keyword = "keyword", e.sort = "sort", e.pg = "pg", e.lp = "lp", e.PageId = "PageId", e.lpurl = "lpurl", e.mpp = "mpp", e.searchWithin = "searchWithin", e.is100Coverage = "is100Coverage", e.indexName = "indexName", e.ignoreSpellcheck = "ignoreSpellcheck", e.language = "language", e;
}(L || {}), on = [];
function R(e) {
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
		if (L[t]) t === "keyword" ? n[t] = e : n[t] = encodeURIComponent(e);
		else {
			if (!e || [
				"prv",
				"hawkaid",
				"token",
				"refreshToken"
			].indexOf(t) !== -1) return;
			let n = e.split(",");
			L[t.split("-")[0]] ? r[t.split("-")[0]] = n.map((e) => decodeURIComponent(e).replace("::", ",")) : r[t] = n.map((e) => decodeURIComponent(e).replace("::", ","));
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
function ln(e, t) {
	let n = un(e.search), r = cn(e.pathname, t);
	return r && (n.CustomUrl = r), n;
}
function un(e) {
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
function dn(e) {
	let t = [];
	for (let n in e.default) if (e.default.hasOwnProperty(n)) {
		let r = e.default[n];
		if (r == null) continue;
		if (typeof n != "string") throw Error(`${n} must be a string`);
		n === "keyword" ? t.push(n + "=" + encodeURIComponent(er(r))) : t.push(n + "=" + encodeURIComponent(r));
	}
	for (let n in e.facet) if (e.facet.hasOwnProperty(n)) {
		let r = e.facet[n];
		if (r) {
			let e = [];
			for (let t of r) on.includes(n) && (t = t.replace(",", "::")), e.push(encodeURIComponent(t));
			L[n] ? t.push(n + "-facet=" + e.join(",")) : t.push(n + "=" + e.join(","));
		}
	}
	return "?" + t.join("&");
}
function z(e) {
	return dn({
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
function er(e) {
	try {
		return decodeURIComponent(e);
	} catch {
		return e;
	}
}
// src/util/MergableState.ts
function tr(e, t) {
	let [n, r] = c(new t(e));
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
function nr(e) {
	try {
		return decodeURIComponent(e);
	} catch {
		return e;
	}
}
function rr(e) {
	let t = e.HeaderTitle || e.PageHeading || e.Name;
	if (t && (document.title = t), e.MetaDescription) {
		let t = document.querySelector("meta[name=\"description\"]");
		t || (t = document.createElement("meta"), t.setAttribute("name", "description"), document.head.appendChild(t)), t.setAttribute("content", e.MetaDescription);
	}
}
function ir(e) {
	let { config: t } = b(), n = new an(t), [r, i] = tr(new S({
		pendingSearch: e || {},
		isLoading: !!(e && Object.keys(e).length),
		negativeFacetValuePrefix: t.negativeFacetValuePrefix || "-",
		language: new URLSearchParams(location.search).get("language") || t.language
	}), S);
	a(() => {
		let e = new AbortController();
		return Object.keys(r.pendingSearch).length && o(e.signal), () => {
			e.abort();
		};
	}, [r.pendingSearch]);
	async function o(e) {
		i({ isLoading: !0 });
		let a = null, o = ln(location, t.siteDirectory || ""), s = {
			...r.pendingSearch,
			ClientGuid: t.clientGuid,
			ClientData: d(),
			Keyword: r.pendingSearch.Keyword ? nr(r.pendingSearch.Keyword) : r.pendingSearch.Keyword,
			SearchWithin: r.pendingSearch.SearchWithin ? nr(nr(r.pendingSearch.SearchWithin)) : r.pendingSearch.SearchWithin
		};
		if (o.CustomUrl && (s.CustomUrl = o.CustomUrl), t.indexName && (s.IndexName = t.indexName), t.indexNameRequired && !s.IndexName) {
			i({ isLoading: !1 });
			return;
		}
		try {
			a = await n.search(s, e);
		} catch (e) {
			if (rn(e)) return;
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
		let c = a.Redirect && a.Redirect.Location;
		if (c && t.followRedirects !== !1) {
			window.location.assign(c);
			return;
		}
		let l = s.FacetSelections ? Object.keys(s.FacetSelections) : [];
		N.setLanguage(r.language);
		let u = !!(s.SortBy || s.PageNo || s.MaxPerPage || l.length || s.SearchWithin);
		N.track("searchtracking", {
			trackingId: a.TrackingId,
			typeId: u ? rt.Refinement : rt.Initial,
			keyword: s.Keyword
		});
		let f = new et(a);
		i({
			searchResults: f,
			requestError: !1,
			isLoading: !1
		}), t.updatePageMeta !== !1 && s.CustomUrl && rr(f);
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
			return i.pendingSearch.Keyword === "" ? i.pendingSearch.Keyword = void 0 : e.Keyword !== void 0 && tn(t.siteDirectory, e.Keyword), i;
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
		let e = F("hawk_visit_id"), t = F("hawk_visitor_id");
		e ||= (I("hawk_visit_id", ct(), st()), F("hawk_visit_id")), t ||= (I("hawk_visitor_id", ct(), ot()), F("hawk_visitor_id"));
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
			p === x.Selected || p === x.Negated ? (f[o].splice(m, 1), p === x.Selected && n || p === x.Negated && !n ? f[o].push(_) : e.FacetType === P.NestedCheckbox && (f[o] = g)) : (e.FacetType === P.NestedCheckbox && (!Object(t)?.Children?.length && !n && u(e, t, f), n && i && l(e, t, f, i)), f[o].push(_)), f[o].length === 0 && delete f[o], c(f, r.pendingSearch.SearchWithin);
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
			if (s === x.NotSelected) return;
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
var B = {}, ar = {};
function or({ dataLayer: e, widgetId: t, store: n, actor: r, config: i }) {
	B.hasOwnProperty(e) || (B[e] = {}), B[e][t] = {
		store: n,
		actor: r
	}, ar[t] = i;
	for (let [r, a] of Object.entries(B[e])) r !== t && a.actor && a.store.searchResults !== n.searchResults && ar[r].indexName === i.indexName && a.actor.setStore(n);
}
// src/components/StoreProvider.tsx
var sr = r.createContext({});
function cr({ initialSearch: e, children: t, widgetId: n }) {
	let [r, i] = ir(e), { config: o } = b(), s = o.dataLayer;
	return a(() => {
		s && or({
			dataLayer: s,
			widgetId: n,
			store: r,
			actor: i,
			config: o
		});
	}, [r.searchResults]), /* @__PURE__ */ u(sr.Provider, {
		value: {
			store: r,
			actor: i
		},
		children: t
	});
}
function V() {
	return i(sr);
}
// src/components/Hawksearch.tsx
var lr = !1;
function ur(e) {
	let [t] = c(lt), n = o(() => g(e.config), [e.config]);
	N.configure(n);
	let r = _(location.pathname, n.siteDirectory || ""), [i] = c(() => e.initialSearch ? e.initialSearch : r ? ln(location, n.siteDirectory || "") : {});
	return a(() => {
		if (!r || n.trackPageLoad === !1 || lr) return;
		lr = !0;
		let e = !!cn(location.pathname, n.siteDirectory || "");
		N.track("pageload", { pageType: e ? "landing" : "custom" });
	}, []), /* @__PURE__ */ u(y, {
		config: e.config,
		children: /* @__PURE__ */ u(cr, {
			initialSearch: i,
			widgetId: t,
			children: e.children
		})
	});
}
// src/models/Autocomplete/Suggestion.ts
var H = /* @__PURE__ */ function(e) {
	return e.Product = "product", e.Category = "category", e.Content = "content", e.Popular = "popular", e;
}({}), U = class {
	constructor(e) {
		this.SuggestionType = e;
	}
}, dr = class extends U {
	constructor(e) {
		super(H.Category), Object.assign(this, e);
	}
}, ei = class {
	handleItemChange(e, t) {
		e.Url && location.assign(e.Url);
	}
	toString(e) {
		return this ? e.Value : "";
	}
}, ti = {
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
	description: void 0
};
function W(e, t) {
	if (t) for (let n of Array.isArray(t) ? t : [t]) {
		let t = e.getDocumentValue(n);
		if (t != null && String(t) !== "") return String(t);
	}
}
function G(e, t, n) {
	return W(e, n && n.resultFields && n.resultFields[t] || ti[t]);
}
function K(e, t) {
	return !e || !t || /^([a-z][a-z0-9+.-]*:|\/\/)/i.test(e) ? e : t.replace(/\/+$/, "") + (e.startsWith("/") ? "" : "/") + e;
}
function q(e) {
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
function ni(e, t) {
	let n = e.Results && e.Results.Document;
	if (n && t) for (let e of Array.isArray(t) ? t : [t]) {
		let t = n[e];
		if (t && t.length && t[0]) return String(t[0]);
	}
}
function ri(e, t) {
	let n;
	if (e.Thumb && typeof e.Thumb == "object") n = e.Thumb.Url;
	else if (typeof e.Thumb == "string") {
		let t = e.Thumb.match(/src\s*=\s*["']([^"']+)["']/i);
		n = t ? t[1] : /^(https?:)?\/\//i.test(e.Thumb.trim()) ? e.Thumb.trim() : void 0;
	}
	return n ||= ni(e, t && t.resultFields && t.resultFields.image || ti.image), K(n, t && t.websiteUrl);
}
function J(e, t) {
	return K(e.Url || ni(e, t && t.resultFields && t.resultFields.url || ti.url), t && t.websiteUrl);
}
// src/models/Autocomplete/Product.ts
var ii = class extends U {
	constructor(e) {
		super(H.Product), Object.assign(this, e);
	}
}, ai = class {
	handleItemChange(e, t) {
		let n = J(e);
		n && location.assign(n);
	}
	toString(e) {
		return this ? e.ProductName : "";
	}
}, oi = class extends U {
	constructor(e) {
		super(H.Content), Object.assign(this, e);
	}
}, si = class {
	handleItemChange(e, t) {
		let n = J(e);
		n && location.assign(n);
	}
	toString(e) {
		return this ? e.Value : "";
	}
}, ci = class extends U {
	constructor(e) {
		super(H.Popular), Object.assign(this, e);
	}
}, li = class {
	handleItemChange(e, t) {}
	toString(e) {
		return this ? e.Value : "";
	}
}, ui = class {
	constructor(e) {
		Object.assign(this, e), this.Categories = e.Categories.map((e) => new dr(e)), this.Products = e.Products.map((e) => new ii(e)), this.Popular = e.Popular.map((e) => new ci(e)), this.Content = e.Content.map((e) => new oi(e));
	}
};
function di(e) {
	if (e) return e.RawValue || q(Y(e.Value || "")).trim() || void 0;
}
function Y(e) {
	return e === null || e === "" ? "" : (e = e.toString(), (e = e.replace(/&raquo;/g, "")).replace(/<[^>]*>/g, ""));
}
function ea({ t: e, products: t, ProductHeading: n, getItemProps: r, redirectItemDetails: i, isAtleastOneExist: a, onViewMatches: o, downshift: s, searchedKeyword: c }) {
	let { config: f } = b();
	return /* @__PURE__ */ u(l, { children: t && t.length ? /* @__PURE__ */ d("ul", { children: [
		/* @__PURE__ */ u("h3", { children: n }),
		t.map((e, t) => /* @__PURE__ */ d("li", {
			...r({
				item: e,
				index: `Product_${t}`,
				key: `Product_${t}`,
				onClick: () => {
					let t = J(e, f);
					e.IsRecommended && N.track("autocompleteitemclick", {
						itemId: e.Results && e.Results.DocId,
						url: t
					}), N.track("autocompleteclick", {
						keyword: s.inputValue,
						suggestType: 3,
						name: e.ProductName,
						url: t
					}), i(e.Results && e.Results.DocId, t);
				}
			}),
			children: [ri(e, f) && /* @__PURE__ */ u("div", {
				className: "hawk-sqItemImage",
				children: /* @__PURE__ */ u("img", {
					className: "hawk-sqItemImage-thumb",
					src: ri(e, f),
					alt: ""
				})
			}), /* @__PURE__ */ u("span", {
				className: "p-name",
				children: q(e.ProductName)
			})]
		})),
		a && (t[0].IsRecommended === !1 || !t[0].IsRecommended) ? /* @__PURE__ */ u("div", {
			className: "view-matches",
			onClick: () => o(s),
			children: e("View all matches")
		}) : null
	] }) : null });
}
function ta({ downshift: e, searchResults: t, onViewMatches: r, isLoading: i }) {
	let { Popular: o, Categories: s, Products: f, Content: p, DymContentSearch: m, DymProductsSearch: h, PopularHeading: g, CategoryHeading: v, ProductHeading: y, ContentHeading: x, DYMContentHeading: S, DYMProductHeading: ee } = t, { actor: te, store: C } = V(), [w, ne] = c(""), [T, re] = c(""), [E, ie] = c([]), { config: D } = b(), { getItemProps: ae, getMenuProps: oe, highlightedIndex: O, getInputProps: k } = e, se = function(e, t, n, r) {
		let i = e && e.length > 0, a = t && t.length > 0, o = n && n.length > 0, s = r && r.length > 0;
		return i || a || o || s;
	}(o, s, f, p), ce = D.isSuggestionChangeEnabled, { t: A } = n();
	a(() => {
		let e = new AbortController();
		return w && le(w, e.signal), () => {
			e.abort();
		};
	}, [w]);
	async function le(e, t) {
		re(e);
		let n = new an(D), r;
		try {
			r = await n.autocomplete({
				ClientGuid: D.clientGuid ? D.clientGuid : "",
				Keyword: decodeURIComponent(e),
				IndexName: D.indexName,
				DisplayFullResponse: !0,
				FacetSelections: C.pendingSearch.FacetSelections
			}, t);
		} catch (e) {
			if (rn(e)) return;
			console.error("Autocomplete request error:", e);
		}
		r && ie(r.Products);
	}
	function j(e) {
		ne(e);
	}
	function M(e, t) {
		t && window.location.assign(t);
	}
	function ue(t, n, r) {
		let i = h ? h.find((e) => e.Value === r) : void 0;
		i === void 0 ? de(t, n, i) : window.location.assign(i.Url), e.toggleMenu();
	}
	function de(t, n, r) {
		N.track("autocompleteclick", {
			keyword: t,
			suggestType: n,
			name: di(r)
		});
		let i = r.FieldQSName ? {
			FacetSelections: { [r.FieldQSName]: [decodeURI(r.FieldQSValue)] },
			Keyword: di(r)
		} : { Keyword: di(r) };
		e.toggleMenu(), _(location.pathname, D.siteDirectory || "") ? te.setSearch(i, !0, !0) : window.location.assign((D.searchPageUrl || "/search") + z({
			...i,
			IndexName: D.indexName
		}));
	}
	return /* @__PURE__ */ d("ul", {
		className: "dropdown-menu autosuggest-menu__list",
		...oe(),
		children: [
			i && /* @__PURE__ */ u("li", {
				className: "autosuggest-menu__item loading-label",
				children: A("Loading...")
			}),
			E && E.length ? /* @__PURE__ */ u(ea, {
				t: A,
				products: E,
				ProductHeading: y,
				getItemProps: ae,
				redirectItemDetails: M,
				isAtleastOneExist: se,
				onViewMatches: r,
				downshift: e,
				searchedKeyword: T
			}) : /* @__PURE__ */ u(ea, {
				t: A,
				products: f,
				ProductHeading: y,
				getItemProps: ae,
				redirectItemDetails: M,
				isAtleastOneExist: se,
				onViewMatches: r,
				downshift: e,
				searchedKeyword: T
			}),
			/* @__PURE__ */ d("div", { children: [
				s && s.length ? /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u("h3", { children: v }), s.map((e, t) => /* @__PURE__ */ u("li", {
					className: O === `Category_${t}` ? "autosuggest-menu__item autosuggest-menu__item--highlighted" : "autosuggest-menu__item",
					onClick: () => {
						de(T, 2, e), e.IsRecommended === !0 && N.track("autocompletecategoryclick", {
							field: e.FieldQSValue,
							value: e.Value,
							url: e.Url
						});
					},
					...k({ onMouseOver: () => {
						ce && j(Y(e.Value));
					} }),
					children: /* @__PURE__ */ u("div", { dangerouslySetInnerHTML: { __html: e.Value } })
				}, `Category_${t}`))] }) : null,
				o && o.length ? /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u("h3", { children: g }), o.map((e, t) => /* @__PURE__ */ u("li", {
					onClick: () => de(T, 1, e),
					className: O === `Popular_${t}` ? "autosuggest-menu__item autosuggest-menu__item--highlighted" : "autosuggest-menu__item",
					...k({ onMouseOver: () => {
						ce && j(Y(e.Value));
					} }),
					children: /* @__PURE__ */ u("div", { dangerouslySetInnerHTML: { __html: e.Value } })
				}, `Popular_${t}`))] }) : null,
				p && p.length ? /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u("h3", { children: x }), p.map((t, n) => /* @__PURE__ */ u("li", {
					onClick: () => {
						let n = J(t, D);
						N.track("autocompleteclick", {
							keyword: e.inputValue,
							suggestType: 4,
							name: t.Value,
							url: n
						}), M(t.Results && t.Results.DocId, n);
					},
					className: O === `Content_${n}` ? "autosuggest-menu__item autosuggest-menu__item--highlighted" : "autosuggest-menu__item",
					...k({ onMouseOver: () => {
						j(Y(t.Value));
					} }),
					children: t.Value
				}, `Content_${n}`))] }) : null,
				h && h.length ? /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u("h3", { children: ee }), h.map((e, t) => /* @__PURE__ */ u("li", {
					onClick: () => ue(T, null, e.Value),
					className: O === `Content_${t}` ? "autosuggest-menu__item autosuggest-menu__item--highlighted" : "autosuggest-menu__item",
					children: e.Value
				}, `Content_${t}`))] }) : m && m.length ? /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u("h3", { children: S }), m.map((e, t) => /* @__PURE__ */ u("li", {
					onClick: () => ue(T, null, e.Value),
					className: O === `Content_${t}` ? "autosuggest-menu__item autosuggest-menu__item--highlighted" : "autosuggest-menu__item",
					children: e.Value
				}, `Content_${t}`))] }) : null
			] })
		]
	});
}
// src/components/ui/SearchBox/SearchSuggestionsList.tsx
function na({ isLoading: e, searchResults: t, downshift: n, onViewMatches: r, SuggestionList: i = ta }) {
	let { Popular: a, Categories: o, Products: s, Content: c } = t;
	return /* @__PURE__ */ u(i, {
		isLoading: e,
		downshift: n,
		searchResults: t,
		onViewMatches: r
	});
}
// src/components/ui/SearchBox/SearchSuggestions.tsx
function ra({ query: e, downshift: t, onViewMatches: n, SuggestionList: r }) {
	let { config: i } = b(), { store: o, actor: { getClientData: s } } = V(), l = new an(i), [d, f] = c({}), [p, m] = c(!1);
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
			n = await l.autocomplete({
				ClientGuid: i.clientGuid,
				Keyword: e,
				IndexName: i.indexName,
				DisplayFullResponse: !0,
				FacetSelections: o.pendingSearch.FacetSelections,
				ClientData: s()
			}, t).then((e) => new ui(e));
		} catch (e) {
			if (rn(e)) return;
			console.error("Autocomplete request error:", e);
		}
		m(!1), n && f(n);
	}
	return /* @__PURE__ */ u("div", {
		className: "autosuggest-menu",
		children: /* @__PURE__ */ u(na, {
			onViewMatches: n,
			downshift: t,
			isLoading: p,
			searchResults: d,
			SuggestionList: r
		})
	});
}
// src/components/svg/PlusSVG.tsx
function ia(e) {
	return /* @__PURE__ */ u("svg", {
		viewBox: "0 0 32 32",
		className: "icon " + e.class,
		focusable: "false",
		"aria-hidden": "true",
		children: /* @__PURE__ */ u("path", { d: "M31 12h-11v-11c0-0.552-0.448-1-1-1h-6c-0.552 0-1 0.448-1 1v11h-11c-0.552 0-1 0.448-1 1v6c0 0.552 0.448 1 1 1h11v11c0 0.552 0.448 1 1 1h6c0.552 0 1-0.448 1-1v-11h11c0.552 0 1-0.448 1-1v-6c0-0.552-0.448-1-1-1z" })
	});
}
// src/components/svg/MinusSVG.tsx
function aa(e) {
	return /* @__PURE__ */ u("svg", {
		viewBox: "0 0 32 32",
		className: "icon " + e.class,
		focusable: "false",
		"aria-hidden": "true",
		children: /* @__PURE__ */ u("path", { d: "M0 13v6c0 0.552 0.448 1 1 1h30c0.552 0 1-0.448 1-1v-6c0-0.552-0.448-1-1-1h-30c-0.552 0-1 0.448-1 1z" })
	});
}
// src/components/svg/QuestionmarkSVG.tsx
function oa(e) {
	return /* @__PURE__ */ d("svg", {
		viewBox: "0 0 32 32",
		className: "icon " + e.class,
		focusable: "false",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ u("path", { d: "M 10.976562 14.785156 C 10.976562 15.324219 10.539062 15.761719 10 15.761719 C 9.460938 15.761719 9.023438 15.324219 9.023438 14.785156 C 9.023438 14.246094 9.460938 13.808594 10 13.808594 C 10.539062 13.808594 10.976562 14.246094 10.976562 14.785156 Z M 10.976562 14.785156 " }),
			/* @__PURE__ */ u("path", { d: "M 10 0 C 4.472656 0 0 4.472656 0 10 C 0 15.527344 4.472656 20 10 20 C 15.527344 20 20 15.527344 20 10 C 20 4.472656 15.527344 0 10 0 Z M 10 18.4375 C 5.335938 18.4375 1.5625 14.664062 1.5625 10 C 1.5625 5.335938 5.335938 1.5625 10 1.5625 C 14.664062 1.5625 18.4375 5.335938 18.4375 10 C 18.4375 14.664062 14.664062 18.4375 10 18.4375 Z M 10 18.4375 " }),
			/* @__PURE__ */ u("path", { d: "M 10 5.019531 C 8.277344 5.019531 6.875 6.421875 6.875 8.144531 C 6.875 8.574219 7.226562 8.925781 7.65625 8.925781 C 8.085938 8.925781 8.4375 8.574219 8.4375 8.144531 C 8.4375 7.28125 9.136719 6.582031 10 6.582031 C 10.863281 6.582031 11.5625 7.28125 11.5625 8.144531 C 11.5625 9.007812 10.863281 9.707031 10 9.707031 C 9.570312 9.707031 9.21875 10.058594 9.21875 10.488281 L 9.21875 12.441406 C 9.21875 12.871094 9.570312 13.222656 10 13.222656 C 10.429688 13.222656 10.78125 12.871094 10.78125 12.441406 L 10.78125 11.171875 C 12.128906 10.824219 13.125 9.597656 13.125 8.144531 C 13.125 6.421875 11.722656 5.019531 10 5.019531 Z M 10 5.019531 " })
		]
	});
}
// src/components/ui/Facets/Facet.tsx
var sa = r.createContext({});
function ca({ facet: e, children: t }) {
	let { actor: r } = V(), i = s(null), [a, o] = c(""), [f, p] = c(e.shouldTruncate), [m, h] = c(!!e.IsCollapsedDefault), { t: g } = n(), _ = e.Values;
	e.shouldSearch && a && (_ = e.Values.filter((e) => e.Label ? e.Label.toLowerCase().indexOf(a.toLowerCase()) !== -1 : !1));
	let v = 0;
	if (e.shouldTruncate && f) {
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
		setTruncated: p,
		setCollapsed: h
	}, b = {
		facetValues: _,
		filter: a,
		isTruncated: f,
		isCollapsed: m,
		remainingFacets: v,
		decimalPrecision: 2
	};
	return /* @__PURE__ */ u(sa.Provider, {
		value: {
			facet: e,
			state: b,
			actor: y,
			renderer: { renderTruncation: function() {
				return /* @__PURE__ */ u(l, { children: e.shouldTruncate && !a && /* @__PURE__ */ u("button", {
					type: "button",
					onClick: () => y.setTruncated(!f),
					className: "hawk-facet-rail__show-more-btn",
					children: f ? g("(+) Show {{count}} More", { count: v }) : g("(-) Show Less")
				}) });
			} }
		},
		children: /* @__PURE__ */ d("li", {
			className: "hawk-facet-rail__facet",
			children: [/* @__PURE__ */ d("button", {
				type: "button",
				className: "hawk-facet-rail__facet-heading",
				tabIndex: 0,
				onClick: (t) => e.IsCollapsible && function(e) {
					i.current && i.current.contains(e.target) || h(!m);
				}(t),
				"aria-expanded": !m,
				children: [
					/* @__PURE__ */ u("h4", { children: e.Name }),
					e.Tooltip && /* @__PURE__ */ d("div", {
						className: "custom-tooltip",
						ref: i,
						tabIndex: 0,
						children: [/* @__PURE__ */ u(oa, { class: "hawk-questionmark" }), /* @__PURE__ */ d("div", {
							className: "right",
							children: [/* @__PURE__ */ u("div", { dangerouslySetInnerHTML: { __html: e.Tooltip } }), /* @__PURE__ */ u("i", {})]
						})]
					}),
					e.IsCollapsible && (m ? /* @__PURE__ */ d(l, { children: [
						/* @__PURE__ */ u(ia, {}),
						" ",
						/* @__PURE__ */ u("span", {
							className: "visually-hidden",
							children: g("Expand facet category")
						}),
						" "
					] }) : /* @__PURE__ */ d(l, { children: [
						/* @__PURE__ */ u(aa, {}),
						" ",
						/* @__PURE__ */ u("span", {
							className: "visually-hidden",
							children: g("Collapse facet category")
						})
					] }))
				]
			}), !m && /* @__PURE__ */ d("div", {
				className: "hawk-facet-rail__facet-body",
				children: [e.shouldSearch && /* @__PURE__ */ u("div", {
					className: "hawk-facet-rail__facet__quick-lookup",
					children: /* @__PURE__ */ u("input", {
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
	return i(sa);
}
// src/components/svg/DashCircleSVG.tsx
function la(e) {
	return /* @__PURE__ */ d("svg", {
		viewBox: "0 0 32 32",
		className: "icon icon-help-header " + e.class,
		focusable: "false",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ u("path", {
			fill: "#5c5c5c",
			d: "M16 0c8.837 0 16 7.163 16 16s-7.163 16-16 16c-8.837 0-16-7.163-16-16v0c0-8.837 7.163-16 16-16v0z"
		}), /* @__PURE__ */ u("path", {
			fill: "#fff",
			d: "M21.51 17.594h-11.733c-0.884 0-1.6-0.716-1.6-1.6s0.716-1.6 1.6-1.6h11.733c0.884 0 1.6 0.716 1.6 1.6s-0.716 1.6-1.6 1.6z"
		})]
	});
}
// src/components/svg/CheckmarkSVG.tsx
function ua(e) {
	return /* @__PURE__ */ u("svg", {
		viewBox: "0 0 32 32",
		className: "icon " + e.class,
		focusable: "false",
		"aria-hidden": "true",
		children: /* @__PURE__ */ u("path", { d: "M27 4l-15 15-7-7-5 5 12 12 20-20z" })
	});
}
// src/components/svg/PlusCircleSVG.tsx
function da(e) {
	return /* @__PURE__ */ u("svg", {
		viewBox: "0 0 20 20",
		className: "icon " + e.class,
		focusable: "false",
		"aria-hidden": "true",
		children: /* @__PURE__ */ u("path", { d: "M11 9v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM10 20c-5.523 0-10-4.477-10-10s4.477-10 10-10v0c5.523 0 10 4.477 10 10s-4.477 10-10 10v0z" })
	});
}
// src/components/ui/Facets/FacetTypes/Checkbox.tsx
function eo() {
	var e;
	let { t } = n(), { store: r } = V(), { config: i } = b(), { facet: a, state: { facetValues: o }, actor: s, renderer: c } = X();
	function f(e) {
		return /* @__PURE__ */ u("span", {
			className: e ? "hawk-facet-rail__facet-checkbox hawk-facet-rail__facet-checkbox--checked" : "hawk-facet-rail__facet-checkbox",
			children: e ? /* @__PURE__ */ u(ua, { class: "hawk-facet-rail__facet-checkbox-icon" }) : null
		});
	}
	function p(e, n) {
		return /* @__PURE__ */ u("button", {
			onClick: (t) => s.negateFacet(e),
			className: "hawk-facet-rail__facet-btn-exclude",
			"aria-describedby": "visually-hidden",
			children: n ? /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u(da, { class: "hawk-facet-rail__facet-btn-include" }), /* @__PURE__ */ u("span", {
				id: "visually-hidden",
				className: "visually-hidden",
				children: t("Include facet")
			})] }) : /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u(la, {}), /* @__PURE__ */ u("span", {
				id: "visually-hidden",
				className: "visually-hidden",
				children: t("Exclude facet")
			})] })
		});
	}
	return /* @__PURE__ */ d("div", {
		className: "hawk-facet-rail__facet-values",
		children: [/* @__PURE__ */ u("div", {
			className: "hawk-facet-rail__facet-values-checkbox",
			children: /* @__PURE__ */ u("ul", {
				className: "hawk-facet-rail__facet-list",
				style: (e = a.ScrollHeight) === 0 ? { height: "inherit" } : {
					height: e,
					overflow: "auto"
				},
				children: a.FieldType === "range" ? o.map((e) => {
					let t = a.Ranges.find((t) => t.Value === e.Value);
					if (!t) return null;
					let n = t ? i.dashboardUrl + t.AssetFullUrl : "", o = r.isFacetSelected(a, t.Value, r.negativeFacetValuePrefix).state, c = o !== x.NotSelected, m = o === x.Negated;
					return /* @__PURE__ */ d("li", {
						className: "hawk-facet-rail__facet-list-item",
						children: [/* @__PURE__ */ d("button", {
							type: "button",
							onClick: (e) => s.selectFacet(t.Value),
							className: "hawk-facet-rail__facet-btn",
							"aria-pressed": c,
							children: [f(c), n === "" ? /* @__PURE__ */ u(l, { children: /* @__PURE__ */ d("span", {
								style: m ? { textDecoration: "line-through" } : void 0,
								className: "hawk-facet-rail__facet-name",
								children: [
									t.Label,
									" ",
									a.ShowItemsCount && e ? `(${e.Count})` : ""
								]
							}) }) : /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ d("span", {
								className: "hawk-selectionInner",
								children: [/* @__PURE__ */ u("span", {
									className: "hawk-range-asset",
									title: t.Label
								}), a.FacetRangeDisplayType !== 1 && /* @__PURE__ */ u("img", {
									src: n,
									alt: t.Label
								})]
							}), /* @__PURE__ */ d("span", {
								style: m ? { textDecoration: "line-through" } : void 0,
								className: "hawk-facet-rail__facet-name",
								children: [
									t.Label,
									" ",
									a.ShowItemsCount && e ? `(${e.Count})` : ""
								]
							})] })]
						}), p(t.Value || "", m)]
					}, t.Value);
				}) : o.map((e) => {
					let t = r.isFacetSelected(a, e, r.negativeFacetValuePrefix).state, n = t !== x.NotSelected, i = t === x.Negated, o = `${q(e.Label || "")} ${a.ShowItemsCount ? `(${e.Count})` : ""}`;
					return /* @__PURE__ */ d("li", {
						className: "hawk-facet-rail__facet-list-item",
						children: [/* @__PURE__ */ d("button", {
							type: "button",
							onClick: (t) => s.selectFacet(e),
							className: "hawk-facet-rail__facet-btn",
							"aria-pressed": n,
							children: [f(n), /* @__PURE__ */ u("span", {
								style: i ? { textDecoration: "line-through" } : void 0,
								className: "hawk-facet-rail__facet-name",
								children: o
							})]
						}), p(e.Value || "", i)]
					}, e.Value);
				})
			})
		}), c.renderTruncation()]
	});
}
// src/components/ui/Facets/FacetTypes/Search.tsx
function to() {
	let { store: e, actor: t } = V(), { facet: r, actor: i } = X(), [a, o] = c(void 0), { t: s, i18n: f } = n();
	return /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u("div", {
		className: "hawk-facet-rail__facet-values",
		children: /* @__PURE__ */ u("div", {
			className: "hawk-facet-rail__facet-values__search",
			children: /* @__PURE__ */ u("input", {
				value: a === void 0 ? decodeURIComponent(e.pendingSearch.SearchWithin || "") : a,
				onChange: (e) => o(e.currentTarget.value),
				onKeyDown: function(e) {
					e.key === "Enter" && (o(void 0), i.selectFacet(e.currentTarget.value));
				}
			})
		})
	}), e.pendingSearch.SearchWithin && /* @__PURE__ */ u("div", {
		className: "hawk-facet-rail__facet-values__search-clear",
		children: /* @__PURE__ */ u("button", {
			className: "link-button",
			onClick: function() {
				o(void 0), t.clearFacet(r);
			},
			children: s("Clear")
		})
	})] });
}
// src/components/ui/Facets/FacetTypes/Link.tsx
function no() {
	let { store: e } = V(), { facet: t, state: { facetValues: n }, actor: r, renderer: i } = X();
	return /* @__PURE__ */ d("div", {
		className: "hawk-facet-rail__facet-values",
		children: [/* @__PURE__ */ u("div", {
			className: "hawk-facet-rail__facet-values-link",
			children: /* @__PURE__ */ u("ul", {
				className: "hawk-facet-rail__facet-list",
				children: n.map((n) => {
					let i = e.isFacetSelected(t, n).state, a = i !== x.NotSelected;
					return /* @__PURE__ */ u("li", {
						className: "hawk-facet-rail__facet-list-item",
						children: /* @__PURE__ */ u("button", {
							onClick: (e) => function(e, t) {
								t ? r.selectFacet(e) : r.setFacets([e]);
							}(n, i),
							className: a ? "hawk-facet-rail__facet-btn selected" : "hawk-facet-rail__facet-btn",
							"aria-pressed": a,
							children: /* @__PURE__ */ d("span", {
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
function ro(e) {
	let [t, n] = c(0), [r, i] = c(0);
	return a(() => {
		n(e.values[0]), i(e.values[1]);
	}, [e]), /* @__PURE__ */ d("div", {
		className: "hawk-sliderNumeric",
		children: [/* @__PURE__ */ u("input", {
			type: "date",
			value: Z(Number(t)),
			className: "hawk-text-input hawk-date-value-start",
			min: Z(e.min),
			max: Z(e.max),
			onChange: function(i) {
				let a = new Date(i.target.value).getTime(), o = Number(a);
				isNaN(o) || t === a || (n(a), e.onValueChange(Number(o), Number(r)));
			}
		}), /* @__PURE__ */ u("input", {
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
function io({ min: e, max: t, values: r, step: i, onChange: o, onValuesUpdated: s }) {
	let { t: l } = n(), [f, p] = c(r);
	a(() => {
		p(r);
	}, [r[0], r[1]]);
	let m = t - e || 1, h = Math.min(f[0], f[1]), g = Math.max(f[0], f[1]), _ = i || (m <= 10 ? m / 100 : 1);
	function v() {
		o && (f[0] !== r[0] || f[1] !== r[1]) && o({ values: [h, g] });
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
	return /* @__PURE__ */ d("div", {
		className: "hawk-range-slider",
		children: [
			/* @__PURE__ */ u("div", { className: "hawk-range-slider__track" }),
			/* @__PURE__ */ u("div", {
				className: "hawk-range-slider__progress",
				style: {
					left: `${(h - e) / m * 100}%`,
					right: `${100 - (g - e) / m * 100}%`
				}
			}),
			[h, g].map((n, r) => /* @__PURE__ */ u("input", {
				type: "range",
				className: "hawk-range-slider__input hawk-range-slider__input--" + (r === 0 ? "min" : "max"),
				min: e,
				max: t,
				step: _,
				value: n,
				"aria-label": l(r === 0 ? "Minimum" : "Maximum"),
				onChange: (e) => function(e, t) {
					let n = Number(t), r = e === 0 ? [Math.min(n, g), g] : [h, Math.max(n, h)];
					p(r), s && s({ values: r });
				}(r, e.currentTarget.value),
				onPointerUp: v,
				onTouchEnd: v,
				onKeyUp: y
			}, r))
		]
	});
}
// src/components/ui/Facets/FacetTypes/SliderDate.tsx
function ao(e) {
	let t = e.getFullYear().toString(), n = (e.getMonth() + 101).toString().substring(1), r = (e.getDate() + 100).toString().substring(1);
	return t + "-" + n + "-" + r;
}
function oo(e) {
	return e && e.replace(/-/g, "/");
}
function Q(e) {
	return e ? Number(new Date(e).getTime()) : null;
}
function so() {
	let { store: { facetSelections: e } } = V(), { state: { facetValues: t, decimalPrecision: n }, facet: r, actor: i } = X(), o = t.length > 0 ? t[0] : null, [s, l] = c(o && Q(o.RangeMin)), [f, p] = c(o && Q(o.RangeMax)), [m, h] = c(o && Q(o.RangeStart)), [g, _] = c(o && Q(o.RangeEnd)), [v, y] = c(), [b, x] = c();
	if (a(() => {
		let t = r.ParamName || r.Field;
		t && t in e || (y(void 0), x(void 0));
	}, [e]), a(() => {
		let e = t.length > 0 ? t[0] : null;
		l(e && Q(e.RangeMin)), p(e && Q(e.RangeMax)), h(e && Q(e.RangeStart)), _(e && Q(e.RangeEnd));
	}, [t]), s === null || isNaN(s) || f === null || isNaN(f) || m === null || isNaN(m) || g === null || isNaN(g)) return null;
	function S(e, t) {
		if (e === void 0 || t === void 0 || isNaN(e) || isNaN(t)) return;
		y(e), x(t);
		let n = `${oo(ao(new Date(e)))},${oo(ao(new Date(t)))}`;
		i.setFacets([n]);
	}
	return R(r.ParamName || r.Field), /* @__PURE__ */ u("div", {
		className: "hawk-facet-rail__facet-values",
		children: /* @__PURE__ */ d("div", {
			className: "hawk-facet-rail__facet-values-link",
			children: [/* @__PURE__ */ u(ro, {
				min: s,
				max: f,
				values: [v === void 0 ? m : Math.max(v, s), b === void 0 ? g : Math.min(b, f)],
				onValueChange: function(e, t) {
					let n = v, r = b;
					v === void 0 && m !== null && (n = m), b === void 0 && g !== null && (r = g), n !== void 0 && r !== void 0 && (n !== e && e <= r && (n = s !== null && e <= s ? s : e), r !== t && t >= n && (r = f !== null && t >= f ? f : t), S(n, r));
				}
			}), /* @__PURE__ */ u(io, {
				step: 864e5,
				min: s,
				max: f,
				values: [Math.floor(v === void 0 ? m : Math.max(v, s)), Math.ceil(b === void 0 ? g : Math.min(b, f))],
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
function co(e, t, n, r) {
	if (e === "" || isNaN(Number(e))) return e;
	if (!t) return String(Number(Number(e).toFixed(r)));
	let i = Number(e), a = Number.isInteger(i) ? 0 : Math.min(2, r), o = i.toLocaleString("en-US", {
		minimumFractionDigits: a,
		maximumFractionDigits: Math.max(a, r)
	});
	return (n || "") + o;
}
function lo({ value: e, label: t, className: n, props: r, onCommit: i }) {
	let [o, s] = c(e), [l, d] = c(!1);
	return a(() => {
		l || s(e);
	}, [e, l]), /* @__PURE__ */ u("input", {
		type: "text",
		inputMode: "decimal",
		className: n,
		"aria-label": t,
		value: l ? o : co(o, r.isCurrency, r.currencySymbol, r.decimalPrecision),
		onFocus: () => d(!0),
		onChange: (e) => s(e.currentTarget.value.replace(/[^0-9.\-]/g, "")),
		onBlur: () => {
			d(!1), i(o);
		},
		onKeyDown: (e) => {
			e.key === "Enter" && i(o);
		}
	});
}
function uo(e) {
	let { t } = n(), [r, i] = e.values.map((e) => String(e));
	function a(t, n) {
		let r = Number(t), i = Number(n);
		t === "" || n === "" || isNaN(r) || isNaN(i) || (r !== e.values[0] || i !== e.values[1]) && e.onValueChange(r, i);
	}
	return /* @__PURE__ */ d("div", {
		className: "hawk-sliderNumeric",
		children: [/* @__PURE__ */ u(lo, {
			value: r,
			label: t("min range"),
			className: "hawk-numericInput numeric-from",
			props: e,
			onCommit: (e) => a(e, i)
		}), /* @__PURE__ */ u(lo, {
			value: i,
			label: t("max range"),
			className: "hawk-numericInput numeric-to",
			props: e,
			onCommit: (e) => a(r, e)
		})]
	});
}
// src/components/ui/Facets/FacetTypes/SliderNumeric.tsx
function es() {
	let { store: { facetSelections: e } } = V(), { state: { facetValues: t, decimalPrecision: n }, facet: r, actor: i } = X(), o = t.length > 0 ? t[0] : null, [s, l] = c(o && Number(parseFloat(o.RangeMin || "").toFixed(2))), [f, p] = c(o && Number(parseFloat(o.RangeMax || "").toFixed(2))), [m, h] = c(o && Number(parseFloat(o.RangeStart || "").toFixed(2))), [g, _] = c(o && Number(parseFloat(o.RangeEnd || "").toFixed(2))), [v, y] = c(), [b, x] = c(), [S, ee] = c(r.IsCurrency), [te, C] = c(r.CurrencySymbol);
	if (a(() => {
		C(r.CurrencySymbol || "$"), ee(r.IsCurrency);
	}, [r]), a(() => {
		let t = r.ParamName || r.Field;
		if (!t || !(t in e)) y(void 0), x(void 0);
		else if (t in e && e[t].items && e[t].items.length > 0) {
			let n = e[t].items[0].value.split(",");
			y(Number(n[0])), x(Number(n[1]));
		}
		R(t);
	}, [e]), a(() => {
		let e = t.length > 0 ? t[0] : null;
		l(e && Number(parseFloat(e.RangeMin || "").toFixed(2))), p(e && Number(parseFloat(e.RangeMax || "").toFixed(2))), h(e && Number(parseFloat(e.RangeStart || "").toFixed(2))), _(e && Number(parseFloat(e.RangeEnd || "").toFixed(2)));
	}, [t]), s === null || isNaN(s) || f === null || isNaN(f) || m === null || isNaN(m) || g === null || isNaN(g)) return null;
	function w(e, t) {
		if (e === void 0 || t === void 0 || isNaN(e) || isNaN(t)) return;
		y(e), x(t);
		let n = `${e},${t}`;
		i.setFacets([n]);
	}
	return /* @__PURE__ */ u("div", {
		className: "hawk-facet-rail__facet-values",
		children: /* @__PURE__ */ d("div", {
			className: "hawk-facet-rail__facet-values-link",
			children: [/* @__PURE__ */ u(uo, {
				min: s,
				max: f,
				currencySymbol: te,
				isCurrency: S,
				values: [v === void 0 ? m : Math.max(v, s), b === void 0 ? g : Math.min(b, f)],
				onValueChange: function(e, t) {
					let n = v, r = b;
					v === void 0 && m !== null && (n = m), b === void 0 && g !== null && (r = g), n !== void 0 && r !== void 0 && (n !== e && e <= r && (n = s !== null && e <= s ? s : e), r !== t && t >= n && (r = f !== null && t >= f ? f : t), y(n), x(r), w(n, r));
				},
				decimalPrecision: n
			}), /* @__PURE__ */ u(io, {
				min: s,
				max: f,
				values: [Math.floor(v === void 0 ? m : Math.max(v, s)), Math.ceil(b === void 0 ? g : Math.min(b, f))],
				onChange: function(e) {
					let [t, n] = e.values;
					w(t, n);
				}
			})]
		})
	});
}
// src/components/ui/Facets/FacetTypes/Slider.tsx
function ts() {
	let { facet: e } = X();
	return e.DataType && e.DataType === "datetime" ? /* @__PURE__ */ u(so, {}) : /* @__PURE__ */ u(es, {});
}
// src/components/ui/Facets/FacetTypes/SwatchItem.tsx
function ns(e) {
	let { config: t } = b(), n = e.swatchValue.Value || "", r = t.dashboardUrl + (e.facetSwatch.AssetUrl ? e.facetSwatch.AssetUrl : e.facetSwatch.AssetName), i = { backgroundColor: e.facetSwatch.Color }, a = "hawk-facet-rail__facet-list-item" + (e.isSelected ? " hawkFacet-active" : "") + (e.isNegated ? " hawkFacet-negative" : "");
	return /* @__PURE__ */ d("li", {
		className: a,
		children: [/* @__PURE__ */ u("button", {
			onClick: (t) => e.onSwatchSelected(n, !1),
			className: "hawk-facet-rail__facet-btn hawk-styleSwatch",
			"aria-pressed": e.isSelected,
			children: /* @__PURE__ */ u("span", {
				className: "hawk-selectionInner",
				children: e.isColor ? /* @__PURE__ */ u("span", {
					className: "hawk-swatchColor",
					style: i,
					title: e.facetSwatch.Value
				}) : /* @__PURE__ */ u("img", {
					src: r,
					alt: e.facetSwatch.Value
				})
			})
		}), /* @__PURE__ */ u("button", {
			className: "hawk-negativeIcon",
			children: /* @__PURE__ */ u("i", {
				className: "hawkIcon-blocked",
				onClick: (t) => e.onSwatchSelected(n, !0)
			})
		})]
	}, e.facetSwatch.Value);
}
// src/components/ui/Facets/FacetTypes/Swatch.tsx
function rs() {
	let { store: e } = V(), { facet: t, actor: n, state: { facetValues: r }, renderer: i } = X();
	function a(e, t) {
		t ? n.negateFacet(e) : n.selectFacet(e);
	}
	return /* @__PURE__ */ d("div", {
		className: "hawk-facet-rail__facet-values",
		children: [/* @__PURE__ */ u("div", {
			className: "hawk-facet-rail__facet-values-swatch",
			children: /* @__PURE__ */ u("ul", {
				className: "hawk-facet-rail__facet-list",
				children: t.SwatchData && r.map((n) => {
					let r = n.Value || "", i = t.SwatchData && t.SwatchData.find((e) => e.Value.toLowerCase() === r.toLowerCase());
					if (!i) return;
					let o = e.isFacetSelected(t, n).state, s = o === x.Negated, c = o !== x.NotSelected, l = !!i.Color;
					return /* @__PURE__ */ u(ns, {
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
function is(e) {
	let { t } = n(), { store: r } = V(), { facet: i } = X(), [o, s] = c(!1), [f, p] = c(i.shouldTruncate), m = e.hierarchyValue || "", h = e.hierarchyValue.Children || [], g = 0, _ = i.DisplayType === "truncating" && h.length > i.TruncateThreshold;
	if (_ && f) {
		let e = h.length;
		h = h.slice(0, i.TruncateThreshold), g = e - i.TruncateThreshold;
	}
	return a(() => {
		(function(e, t) {
			return !!e.find((e) => (e.path || "").split("/").indexOf(t) !== -1);
		})((r.facetSelections[i.Field] || {}).items || [], e.hierarchyValue.Value) && s(!0);
	}, [e]), /* @__PURE__ */ d("li", {
		className: "hawk-facet-rail__facet-list-item hawkFacet-group",
		children: [/* @__PURE__ */ d("div", {
			className: "hawkFacet-group__inline",
			children: [
				/* @__PURE__ */ d("button", {
					onClick: () => (e.onValueSelected(m, !1), o || s(!0), void 0),
					className: "hawk-facet-rail__facet-btn",
					"aria-pressed": e.isSelected,
					children: [/* @__PURE__ */ u("span", {
						className: e.isSelected ? "hawk-facet-rail__facet-checkbox hawk-facet-rail__facet-checkbox--checked" : "hawk-facet-rail__facet-checkbox",
						children: e.isSelected ? /* @__PURE__ */ u(ua, { class: "hawk-facet-rail__facet-checkbox-icon" }) : null
					}), /* @__PURE__ */ d("span", {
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
				/* @__PURE__ */ u("button", {
					onClick: (t) => e.onValueSelected(m, !0),
					className: "hawk-facet-rail__facet-btn-exclude",
					"aria-describedby": "visually-hidden",
					children: e.isNegated ? /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u(da, { class: "hawk-facet-rail__facet-btn-include" }), /* @__PURE__ */ u("span", {
						id: "visually-hidden",
						className: "visually-hidden",
						children: t("Include facet")
					})] }) : /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u(la, {}), /* @__PURE__ */ u("span", {
						id: "visually-hidden",
						className: "visually-hidden",
						children: t("Exclude facet")
					})] })
				}),
				h.length > 0 ? /* @__PURE__ */ u("button", {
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
		}), o && h ? /* @__PURE__ */ u("div", {
			className: "hawk-facet-rail__w-100",
			children: /* @__PURE__ */ d("ul", {
				className: "hawkFacet-group-inside",
				children: [h.map((t) => {
					let n = r.isFacetSelected(i, t, r.negativeFacetValuePrefix).state, a = n === x.Negated, o = n !== x.NotSelected;
					return /* @__PURE__ */ u(is, {
						hierarchyValue: t,
						isSelected: o,
						isNegated: a,
						onValueSelected: e.onValueSelected
					}, t.Path);
				}), /* @__PURE__ */ u(l, { children: _ && /* @__PURE__ */ u("li", {
					className: "hawk-facet-rail__facet-list-item hawk-show-more",
					children: /* @__PURE__ */ u("button", {
						onClick: () => p(!f),
						className: "hawk-facet-rail__show-more-btn",
						children: f ? `(+) Show ${g} More` : "(-) Show Less"
					})
				}) })]
			})
		}) : /* @__PURE__ */ u(l, {})]
	});
}
// src/components/ui/Facets/FacetTypes/Nested.tsx
function as() {
	let { store: e } = V(), { facet: t, state: { facetValues: n }, actor: r, renderer: i } = X();
	function a(e, t) {
		t ? r.negateFacet(e) : r.selectFacet(e);
	}
	return /* @__PURE__ */ d("div", {
		className: "hawk-facet-rail__facet-values",
		children: [/* @__PURE__ */ u("div", {
			className: "hawk-facet-rail__facet-values-checkbox",
			children: /* @__PURE__ */ u("ul", {
				className: "hawk-facet-rail__facet-list",
				children: n.map((n) => {
					let r = e.isFacetSelected(t, n, e.negativeFacetValuePrefix).state, i = r !== x.NotSelected, o = r === x.Negated;
					return /* @__PURE__ */ u(is, {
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
function os(e) {
	if (e == null || e === "") return null;
	let t = e instanceof Date ? e : new Date(typeof e == "string" ? e.replace(/\//g, "-") : e);
	return isNaN(t.getTime()) ? null : t;
}
var ss = (e) => String(e).padStart(2, "0");
function cs(e) {
	let t = os(e);
	return t ? `${t.getFullYear()}-${ss(t.getMonth() + 1)}-${ss(t.getDate())}T${ss(t.getHours())}:${ss(t.getMinutes())}` : "";
}
function ls(e, t) {
	let n = os(e);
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
function us(e, t) {
	let n = os(e);
	if (!n) return typeof e == "string" ? e : "";
	try {
		return new Intl.DateTimeFormat(t || void 0, { dateStyle: "medium" }).format(n);
	} catch {
		return n.toLocaleDateString();
	}
}
// src/components/ui/Facets/FacetTypes/OpenRangeDatetime.tsx
function ds(e) {
	return e && e.replace(/-/g, "/");
}
function ec() {
	let { t: e } = n(), { actor: t } = V(), { store: { facetSelections: r } } = V(), { state: { facetValues: i }, facet: o, actor: s } = X(), l = i.length > 0 ? i[0] : null, f = l ? cs(l.RangeStart) : "", p = l ? cs(l.RangeEnd) : "", [m, h] = c(f || ""), [g, _] = c(p || ""), v = i.length > 0 ? i[0] : null, y = v && v.RangeStart || "", b = v && v.RangeEnd || "";
	if (a(() => {
		let e = o.ParamName || o.Field;
		if (!e || !(e in r)) h(f), _(p);
		else if (e in r && r[e].items && r[e].items.length > 0) {
			let t = r[e].items[0].value.split(",");
			h(t[0].replace(/\//g, "-")), _(t[1].replace(/\//g, "-"));
		}
	}, [r]), y === null || b === null) return null;
	function x(e, n) {
		if (h(e), _(n), e === "" && n === "") t.clearFacet(o);
		else {
			let t = `${ds(e)},${ds(n)}`;
			s.setFacets([t]);
		}
	}
	return R(o.ParamName || o.Field), /* @__PURE__ */ u("div", {
		className: "hawk-facet-rail__facet-values",
		children: /* @__PURE__ */ u("div", {
			className: "hawk-facet-rail__facet-values-link",
			children: /* @__PURE__ */ d("div", {
				className: "hawk-open-range hawk-facet-type-date",
				children: [/* @__PURE__ */ u("input", {
					type: "datetime-local",
					className: "hawk-text-input hawk-date-value-start",
					value: m,
					min: f,
					max: p,
					onChange: function(e) {
						x(e.currentTarget.value, g);
					},
					"aria-label": e("start date")
				}), /* @__PURE__ */ u("input", {
					type: "datetime-local",
					className: "hawk-text-input hawk-date-value-end",
					value: g,
					min: f,
					max: p,
					onChange: function(e) {
						x(m, e.currentTarget.value);
					},
					"aria-label": e("end date")
				})]
			})
		})
	});
}
// src/components/ui/Facets/FacetTypes/OpenRangeNumber.tsx
function tc() {
	let { t: e } = n(), { actor: t } = V(), { state: { facetValues: r }, facet: i, actor: a } = X(), o = r.length > 0 ? r[0] : null, s = o && o.RangeStart || "", l = o && o.RangeEnd || "", [f, p] = c(s || ""), [m, h] = c(l || "");
	function g(e, n) {
		if (p(e), h(n), e === "" && n === "") t.clearFacet(i);
		else {
			let t = `${e},${n}`;
			a.setFacets([t]);
		}
	}
	return s === null || l === null ? null : (R(i.ParamName || i.Field), /* @__PURE__ */ u("div", {
		className: "hawk-facet-rail__facet-values",
		children: /* @__PURE__ */ u("div", {
			className: "hawk-facet-rail__facet-values-link",
			children: /* @__PURE__ */ d("div", {
				className: "hawk-open-range",
				children: [/* @__PURE__ */ u("input", {
					type: "text",
					className: "hawk-text-input value-start",
					"data-type": "currency",
					value: f,
					onChange: function(e) {
						g(e.currentTarget.value, m);
					},
					"aria-label": e("min range")
				}), /* @__PURE__ */ u("input", {
					type: "text",
					className: "hawk-text-input value-end",
					onChange: function(e) {
						g(f, e.currentTarget.value);
					},
					value: m,
					"aria-label": e("max range")
				})]
			})
		})
	}));
}
// src/components/ui/Facets/FacetTypes/OpenRange.tsx
function nc() {
	let { facet: e } = X();
	return e.DataType && e.DataType === "datetime" ? /* @__PURE__ */ u(ec, {}) : /* @__PURE__ */ u(tc, {});
}
// src/components/ui/Facets/FacetTypes/SizeItem.tsx
var rc = r.memo(({ size: e, onSwatchSelected: t, isNegated: n }) => /* @__PURE__ */ u("li", {
	className: e.Selected ? "selected" : "",
	children: /* @__PURE__ */ u("button", {
		onClick: () => t(e.Value, n),
		"aria-pressed": e.Selected,
		children: /* @__PURE__ */ u("div", { children: e.Label })
	})
}, e.Value));
// src/components/ui/Facets/FacetTypes/Size.tsx
function ic() {
	let { store: e } = V(), { facet: t, actor: n, state: { facetValues: r } } = X();
	function i(e, t) {
		t ? n.negateFacet(e) : n.selectFacet(e);
	}
	return /* @__PURE__ */ u("div", {
		className: "hawk-facet-rail__facet-values",
		children: /* @__PURE__ */ u("div", {
			className: "hawk-facet-rail__facet-values-size",
			children: /* @__PURE__ */ u("ul", {
				className: "hawk-facet-rail__facet-list col-sm-8",
				children: t.Values && r.map((n) => {
					let r = e.isFacetSelected(t, n).state === x.Negated;
					return /* @__PURE__ */ u(rc, {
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
function ac(e) {
	let { store: t } = V(), { facet: n } = X(), [r, i] = c(!1), [a, o] = c(n.shouldTruncate), s = e.hierarchyValue || "", f = e.hierarchyValue.Children || [], p = 0, m = n.DisplayType === "truncating" && f.length > n.TruncateThreshold;
	if (m && a) {
		let e = f.length;
		f = f.slice(0, n.TruncateThreshold), p = e - n.TruncateThreshold;
	}
	return /* @__PURE__ */ d("li", {
		className: "hawk-facet-rail__facet-list-item hawkFacet-group",
		children: [/* @__PURE__ */ d("div", {
			className: "hawkFacet-group__inline",
			children: [/* @__PURE__ */ u("button", {
				onClick: () => f.length <= 0 ? e.onValueSelected(s, !1) : null,
				className: "hawk-facet-rail__facet-btn",
				"aria-pressed": e.isSelected,
				children: /* @__PURE__ */ d("span", {
					onClick: () => i(!r),
					style: e.isNegated ? { textDecoration: "line-through" } : void 0,
					className: e.isSelected ? "hawk-facet-rail__facet-name checked" : "hawk-facet-rail__facet-name",
					children: [
						e.hierarchyValue.Label,
						" ",
						n.ShowItemsCount ? `(${e.hierarchyValue.Count})` : ""
					]
				})
			}), f.length > 0 ? /* @__PURE__ */ u("button", {
				className: r ? "hawk-collapseState hawk-linklist" : "hawk-collapseState hawk-linklist collapsed",
				"aria-expanded": "false",
				onClick: () => i(!r),
				children: "\xA0"
			}) : null]
		}), r && f ? /* @__PURE__ */ u("div", {
			className: "hawk-facet-rail__w-100",
			children: /* @__PURE__ */ d("ul", {
				className: "hawkFacet-group-inside",
				children: [f.map((r) => {
					let i = t.isFacetSelected(n, r).state, a = i === x.Negated, o = i !== x.NotSelected;
					return /* @__PURE__ */ u(ac, {
						hierarchyValue: r,
						isSelected: o,
						isNegated: a,
						onValueSelected: e.onValueSelected
					}, r.Path);
				}), /* @__PURE__ */ u(l, { children: m && /* @__PURE__ */ u("li", {
					className: "hawk-facet-rail__facet-list-item hawk-show-more",
					children: /* @__PURE__ */ u("button", {
						onClick: () => o(!a),
						className: "hawk-facet-rail__show-more-btn",
						children: a ? `(+) Show ${p} More` : "(-) Show Less"
					})
				}) })]
			})
		}) : /* @__PURE__ */ u(l, {})]
	});
}
// src/components/ui/Facets/FacetTypes/NestedLink.tsx
function oc() {
	let { store: e } = V(), { facet: t, state: { facetValues: n }, actor: r, renderer: i } = X();
	function a(e, t) {
		t ? r.negateFacet(e) : r.selectFacet(e);
	}
	return /* @__PURE__ */ d("div", {
		className: "hawk-facet-rail__facet-values",
		children: [/* @__PURE__ */ u("div", {
			className: "hawk-facet-rail__facet-values-linklist",
			children: /* @__PURE__ */ u("ul", {
				className: "hawk-facet-rail__facet-list",
				children: n.map((n) => {
					let r = e.isFacetSelected(t, n).state, i = r !== x.NotSelected, o = r === x.Negated;
					return /* @__PURE__ */ u(ac, {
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
function sc() {
	var e;
	let { store: t } = V(), { facet: n, actor: r, renderer: i, state: { facetValues: a } } = X();
	return /* @__PURE__ */ d("div", {
		className: "hawk-facet-rail__facet-values",
		children: [/* @__PURE__ */ u("div", {
			className: "hawk-facet-rail__facet-values-link",
			children: /* @__PURE__ */ u("ul", {
				className: "hawk-facet-rail__facet-list",
				style: (e = n.ScrollHeight) === 0 ? { height: "inherit" } : {
					height: e,
					overflow: "auto"
				},
				children: /* @__PURE__ */ u("div", {
					className: "hawk-facet-rail__facet-values",
					children: /* @__PURE__ */ u("div", {
						className: "hawk-facet-rail__facet-values-link",
						children: /* @__PURE__ */ u("ul", {
							className: "hawk-facet-rail__facet-list",
							children: a.map((e) => {
								let i = t.isFacetSelected(n, e, t.negativeFacetValuePrefix).state, a = i !== x.NotSelected;
								return /* @__PURE__ */ u("li", {
									className: "hawk-facet-rail__facet-list-item",
									children: /* @__PURE__ */ u("button", {
										onClick: (t) => function(e, t) {
											t ? r.selectFacet(e) : r.setFacets([e]);
										}(e.Value, i),
										className: a ? "hawk-facet-rail__facet-btn selected" : "hawk-facet-rail__facet-btn",
										"aria-pressed": a,
										children: /* @__PURE__ */ d("span", {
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
var cc = [
	{
		facetType: P.Checkbox,
		component: eo
	},
	{
		facetType: P.NestedCheckbox,
		component: as
	},
	{
		facetType: P.SearchWithin,
		component: to
	},
	{
		facetType: P.Link,
		component: no
	},
	{
		facetType: P.Slider,
		component: ts
	},
	{
		facetType: P.Swatch,
		component: rs
	},
	{
		facetType: P.OpenRange,
		component: nc
	},
	{
		facetType: P.Size,
		component: ic
	},
	{
		facetType: P.Nestedlink,
		component: oc
	},
	{
		facetType: P.RecentSearches,
		component: 
		// src/components/ui/Facets/FacetTypes/RecentSearches.tsx
		function() {
			let { t: e } = n(), { facet: t } = X(), { actor: r, store: { pendingSearch: i } } = V(), { config: { siteDirectory: o } } = b(), s = F(t.FacetType), [l, f] = c(p(dt(s, o), o));
			a(() => {
				f(p(dt(s, o), o));
			}, [i.Keyword]);
			function p(e, t) {
				return t ? e[t] || {} : e;
			}
			return /* @__PURE__ */ u("div", {
				className: "hawk-facet-rail__facet-values",
				children: Object.keys(l).length ? /* @__PURE__ */ d("div", {
					className: "hawk-facet-rail__facet-values-recent-search",
					children: [Object.keys(l).map((e, t) => /* @__PURE__ */ d("div", {
						onClick: () => function(e) {
							r.setSearch({
								Keyword: e,
								IgnoreSpellcheck: !1
							}, !0, !0);
						}(e),
						children: [
							decodeURIComponent(e),
							" (",
							l[e],
							")"
						]
					}, t)), /* @__PURE__ */ u("button", {
						type: "button",
						onClick: () => (f([]), nn(t.FacetType), void 0),
						children: e("Clear All")
					})]
				}) : /* @__PURE__ */ u("div", { children: e("Recent searches are empty") })
			});
		}
	},
	{
		facetType: P.Distance,
		component: sc
	}
], lc = [
	{
		SuggestionType: H.Product,
		SuggestionStrategy: new ai()
	},
	{
		SuggestionType: H.Category,
		SuggestionStrategy: new ei()
	},
	{
		SuggestionType: H.Popular,
		SuggestionStrategy: new li()
	},
	{
		SuggestionType: H.Content,
		SuggestionStrategy: new si()
	}
];
function uc(e) {
	let t = [];
	for (let n in P) {
		let r = P[n], i = e.find((e) => e.facetType === r) || cc.find((e) => e.facetType === r);
		i && t.push(i);
	}
	return t;
}
function dc(e) {
	let t = [];
	for (let n in H) {
		let r = H[n], i = e.find((e) => e.SuggestionType === r) || lc.find((e) => e.SuggestionType === r);
		i && t.push(i);
	}
	return t;
}
// src/components/ui/SearchBox/SearchBoxBase.tsx
function el({ initialValue: e, onSubmit: t, onViewMatches: i, SuggestionList: o }) {
	let { config: s } = b(), l = dc(s.autocompleteStrategies || []), { t: p, i18n: m } = n(), { store: { pendingSearch: h, searchResults: g } } = V(), [_, v] = c(""), y = s.showSuggestionsOnFocus === !0;
	a(() => {
		v(decodeURIComponent(h.Keyword || ""));
	}, [
		h.Keyword,
		e,
		h.IgnoreSpellcheck
	]), a(() => {
		g && g.AdjustedKeyword && v(decodeURIComponent(g.AdjustedKeyword));
	}, [g]);
	function x(e) {
		if (!e) return "";
		let t = l.find((t) => t.SuggestionType === e.SuggestionType);
		return t ? t.SuggestionStrategy.toString(e) : "";
	}
	return /* @__PURE__ */ u(r.Suspense, {
		fallback: /* @__PURE__ */ d("div", { children: [p("Loading"), "..."] }),
		children: /* @__PURE__ */ u(f, {
			stateReducer: function(e, t) {
				return t.type === "__autocomplete_mouseup__" || t.type === "__autocomplete_keydown_enter__" || t.type === "__autocomplete_click_item__" ? {
					...t,
					inputValue: e.inputValue
				} : t;
			},
			itemToString: (e) => x(e),
			onChange: function(e, t) {
				if (!e) return;
				let n = l.find((t) => t.SuggestionType === e.SuggestionType);
				n && n.SuggestionStrategy.handleItemChange(e, t);
			},
			initialInputValue: decodeURIComponent(e || ""),
			inputValue: _,
			children: (e) => {
				let { isOpen: n, inputValue: r, getInputProps: a, openMenu: s, closeMenu: c } = e, l = n && (r && r.length > 0 || y);
				return /* @__PURE__ */ d("div", {
					className: "hawk__searchBox__searchInput",
					"aria-labelledby": "autocomplete-search-box",
					children: [
						/* @__PURE__ */ u("div", {
							id: "autocomplete-search-box",
							className: "hidden-label",
							children: p("Autocomplete search box")
						}),
						/* @__PURE__ */ u("input", {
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
								placeholder: p("Enter a search term"),
								"aria-labelledby": "autocomplete-search-box"
							})
						}),
						l ? /* @__PURE__ */ u(ra, {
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
function tl({ SuggestionList: e }) {
	let { config: t } = b(), { store: n } = V();
	function r(e) {
		let r = z({
			Keyword: e || void 0,
			IndexName: t.indexName,
			Language: n.language || void 0
		});
		location.assign((t.searchPageUrl || "/search") + (r === "?" ? "" : r));
	}
	return /* @__PURE__ */ u("div", {
		className: "hawk hawk__searchBox",
		children: /* @__PURE__ */ u(el, {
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
function nl({ SuggestionList: e }) {
	let { store: t, actor: n } = V();
	return /* @__PURE__ */ u("div", {
		className: "hawk__searchBox",
		children: /* @__PURE__ */ u(el, {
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
function rl() {
	let [e] = c(Math.round(Math.random() * 100 + 100));
	return /* @__PURE__ */ d("li", {
		className: "hawk-facet-rail__facet-list-item",
		children: [/* @__PURE__ */ u("span", { className: "hawk-facet-rail__facet-checkbox hawk-facet-rail__facet-checkbox-placeholder" }), /* @__PURE__ */ u("button", {
			className: "hawk-facet-rail__facet-btn",
			children: /* @__PURE__ */ u("span", {
				className: "hawk-facet-rail__facet-name",
				children: /* @__PURE__ */ u("div", {
					className: "hawk-facet-rail__facet-name-placeholder",
					style: { width: `${e}px` }
				})
			})
		})]
	});
}
// src/components/ui/Facets/PlaceholderFacet.tsx
function il() {
	let [e] = c(Math.round(Math.random() * 125 + 125)), [t] = c(Math.round(Math.random() * 7 + 1));
	return /* @__PURE__ */ d("div", {
		className: "hawk-facet-rail__facet",
		children: [/* @__PURE__ */ u("div", {
			className: "hawk-facet-rail__facet-heading",
			children: /* @__PURE__ */ u("div", {
				className: "hawk-facet-rail__facet-heading-placeholder",
				style: { width: `${e}px` }
			})
		}), /* @__PURE__ */ u("div", {
			className: "hawk-facet-rail__facet-body",
			children: /* @__PURE__ */ u("div", {
				className: "hawk-facet-rail__facet-values hawk-facet-rail__facet-values-placeholder",
				children: /* @__PURE__ */ u("div", {
					className: "hawk-facet-rail__facet-values-checkbox",
					children: /* @__PURE__ */ u("ul", {
						className: "hawk-facet-rail__facet-list",
						children: [...Array(t)].map((e, t) => /* @__PURE__ */ u(rl, {}, t))
					})
				})
			})
		})]
	});
}
// src/components/ui/Facets/FacetList.tsx
function al() {
	let { t: e } = n(), { store: { searchResults: t } } = V(), { config: r } = b(), [i] = c(Math.round(Math.random() * 2 + 3)), a = uc(r.facetOverrides || []);
	return /* @__PURE__ */ u("ul", {
		className: "hawk-facet-rail__facet-list",
		tabIndex: 0,
		"aria-label": e("Facet list"),
		children: t ? t.Facets.map((e) => {
			if (!e.IsVisible || e.ScrollThreshold > e.Values.length || e.FieldType === "tab" || e.FacetType === "related") return null;
			let t = a.find((t) => t.facetType === e.FacetType), n = t ? t.component : null;
			return /* @__PURE__ */ u(ca, {
				facet: e,
				children: n ? /* @__PURE__ */ u(n, {}) : /* @__PURE__ */ d("div", { children: [
					e.FieldType,
					" ",
					e.FacetType,
					" is not implemented!"
				] })
			}, e.FacetId);
		}) : [...Array(i)].map((e, t) => /* @__PURE__ */ u(il, {}, t))
	});
}
function ol() {
	return typeof window < "u" && window.matchMedia("(max-width: 767px)").matches;
}
function sl() {
	let { t: e } = n(), [t, r] = c(ol), [i, o] = c(ol);
	return a(() => {
		let e = window.matchMedia("(max-width: 767px)"), t = () => {
			r(e.matches), o(e.matches);
		};
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []), /* @__PURE__ */ d("div", {
		className: "hawk-facet-rail" + (i ? " hawk-facet-rail--collapsed" : ""),
		children: [t ? /* @__PURE__ */ u("button", {
			type: "button",
			className: "hawk-facet-rail__heading",
			"aria-expanded": !i,
			onClick: () => o(!i),
			children: e("Filter By")
		}) : /* @__PURE__ */ u("div", {
			className: "hawk-facet-rail__heading",
			children: e("Filter By")
		}), !i && /* @__PURE__ */ u(al, {})]
	});
}
// src/components/ui/Facets/StickyComponent.tsx
function cl({ children: e }) {
	let t = r.Children.toArray(e), n = t.filter((e) => e.props && e.props.className === "header"), i = t.filter((e) => !e.props || e.props.className !== "header");
	return /* @__PURE__ */ d("div", {
		className: "hawk-sticky",
		children: [n.length > 0 && /* @__PURE__ */ u("header", {
			className: "hawk-sticky__header hawk-facet-rail",
			children: n
		}), i]
	});
}
// src/components/svg/XCircleSVG.tsx
function ll(e) {
	return /* @__PURE__ */ d("svg", {
		viewBox: "0 0 32 32",
		className: "icon icon-help-header " + e.class,
		focusable: "false",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ u("path", {
				fill: "#d9534f",
				d: "M15.998 0c8.837 0 16 7.163 16 16s-7.163 16-16 16c-8.837 0-16-7.163-16-16v0c0-8.837 7.163-16 16-16v0z"
			}),
			/* @__PURE__ */ u("path", {
				fill: "#fff",
				d: "M13.6 11.646l7.171 7.171c0.541 0.541 0.541 1.417 0 1.958l0.002-0.002c-0.541 0.541-1.417 0.541-1.958 0l-7.171-7.171c-0.541-0.541-0.541-1.417 0-1.958l-0.002 0.002c0.541-0.541 1.417-0.541 1.958 0z"
			}),
			/* @__PURE__ */ u("path", {
				fill: "#fff",
				d: "M20.774 13.6l-7.174 7.174c-0.54 0.54-1.415 0.54-1.955 0l-0.002-0.002c-0.54-0.54-0.54-1.415 0-1.955l7.174-7.174c0.54-0.54 1.415-0.54 1.955 0l0.002 0.002c0.54 0.54 0.54 1.415 0 1.955z"
			})
		]
	});
}
// src/components/ui/Facets/Selections.tsx
function ul() {
	let { store: { facetSelections: e, pendingSearch: t, negativeFacetValuePrefix: r }, actor: i } = V(), { t: a, i18n: o } = n(), s = Object.keys(e).filter((e) => e !== "it");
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
	function f(e, n) {
		if (e.facet.FacetType === "openRange" && e.facet.DataType === "datetime") {
			let [e, r] = (n.label || ",").split(",");
			return e = ls(e, t.Language), r = ls(r, t.Language), `${e} - ${r}`;
		}
		return e.facet.FieldType === "range" ? l(n, e.facet) : e.facet.FacetType === "search" ? decodeURIComponent(decodeURIComponent(n.label)) : n.label;
	}
	return /* @__PURE__ */ d("div", {
		className: "hawk-facet-rail__selections",
		children: [/* @__PURE__ */ u("h4", { children: a("You've Selected") }), /* @__PURE__ */ d("ul", {
			className: "hawk-selections",
			children: [s.map((t) => {
				let n = e[t];
				return /* @__PURE__ */ d("li", {
					className: "hawk-selections__category",
					children: [/* @__PURE__ */ d("div", {
						className: "hawk-selections__category-wrapper",
						children: [/* @__PURE__ */ d("span", {
							className: "hawk-selections__category-name",
							children: [n.label, ":"]
						}), /* @__PURE__ */ u("ul", {
							className: "hawk-selections__item-list",
							children: n.items.map((e) => {
								let i = e.value.startsWith(r);
								return /* @__PURE__ */ d("li", {
									className: "hawk-selections__item",
									children: [/* @__PURE__ */ d("button", {
										onClick: () => c(t, e),
										className: "hawk-selections__item-remove",
										children: [/* @__PURE__ */ u(ll, {}), /* @__PURE__ */ d("span", {
											className: "visually-hidden",
											children: [
												"Unselect facet ",
												n.label,
												" ",
												e.label
											]
										})]
									}), /* @__PURE__ */ u("span", {
										className: i ? "hawk-selections__item-name hawk-selections__item-name--negated" : "hawk-selections__item-name",
										children: f(n, e)
									})]
								}, e.value);
							})
						})]
					}), /* @__PURE__ */ d("button", {
						onClick: () => c(t),
						className: "hawk-selections__category-remove",
						children: [
							/* @__PURE__ */ u(ll, {}),
							" ",
							/* @__PURE__ */ d("span", {
								className: "visually-hidden",
								children: ["Unselect all facets for ", n.label]
							})
						]
					})]
				}, t);
			}), /* @__PURE__ */ u("li", {
				className: "hawk-selections__category",
				children: /* @__PURE__ */ u("button", {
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
function dl() {
	let { store: { pendingSearch: e, searchResults: t } } = V(), { t: r } = n(), i = t && t.AdjustedKeyword || e.Keyword || "", a = i;
	try {
		a = decodeURIComponent(i);
	} catch {}
	return e.Keyword ? /* @__PURE__ */ u("div", {
		className: "hawk-facet-rail__results-label",
		children: /* @__PURE__ */ u("h3", { children: r("Search Results for") + " " + a })
	}) : t && t.PageHeading ? /* @__PURE__ */ u("div", {
		className: "hawk-facet-rail__results-label hawk-landing-page__heading",
		children: /* @__PURE__ */ u("h1", { children: t.PageHeading })
	}) : null;
}
// src/components/ui/Results/Tools/Sorting.tsx
function eu() {
	let { store: { searchResults: e, pendingSearch: t }, actor: r } = V(), { t: i } = n(), a = e ? e.Sorting.Items : [], o = a.find((e) => e.Selected), s = t.SortBy || (o ? o.Value : a.length ? a[0].Value : "score");
	return /* @__PURE__ */ d("div", {
		className: "hawk-sorting",
		children: [/* @__PURE__ */ u("span", {
			id: "sort-label",
			className: "hawk-sorting__label",
			children: i("Sort By")
		}), /* @__PURE__ */ u("select", {
			value: s,
			onChange: function(e) {
				r.setSearch({ SortBy: e.currentTarget.value });
			},
			"aria-labelledby": "sort-label",
			children: e ? e.Sorting.Items.map((e) => /* @__PURE__ */ u("option", {
				value: e.Value,
				children: e.Label
			}, e.Value)) : /* @__PURE__ */ u("option", {
				value: "score",
				children: i("Best Match")
			})
		})]
	});
}
// src/components/svg/LeftChevronSVG.tsx
function tu(e) {
	return /* @__PURE__ */ u("svg", {
		viewBox: "0 0 19 32",
		className: "icon " + e.class,
		focusable: "false",
		"aria-hidden": "true",
		children: /* @__PURE__ */ u("path", { d: "M18.462 27.891c0.457 0.427 0.742 1.034 0.742 1.707s-0.285 1.279-0.741 1.705l-0.001 0.001c-0.467 0.437-1.097 0.705-1.789 0.705s-1.322-0.268-1.79-0.706l0.002 0.001-14.146-13.598c-0.457-0.427-0.742-1.034-0.742-1.707s0.285-1.28 0.741-1.705l0.001-0.001 14.142-13.589c0.468-0.436 1.097-0.704 1.79-0.704s1.322 0.268 1.791 0.706l-0.002-0.001c0.457 0.427 0.742 1.034 0.742 1.707s-0.285 1.28-0.741 1.705l-0.001 0.001-11.597 11.883z" })
	});
}
// src/components/svg/RightChevronSVG.tsx
function nu(e) {
	return /* @__PURE__ */ u("svg", {
		viewBox: "0 0 19 32",
		className: "icon " + e.class,
		focusable: "false",
		"aria-hidden": "true",
		children: /* @__PURE__ */ u("path", { d: "M0.738 4.109c-0.457-0.427-0.742-1.034-0.742-1.707s0.285-1.28 0.741-1.705l0.001-0.001c0.467-0.437 1.097-0.705 1.789-0.705s1.322 0.268 1.79 0.706l-0.002-0.001 14.146 13.598c0.457 0.427 0.742 1.034 0.742 1.707s-0.285 1.279-0.741 1.705l-0.001 0.001-14.142 13.589c-0.468 0.436-1.097 0.704-1.79 0.704s-1.322-0.268-1.791-0.706l0.002 0.001c-0.457-0.427-0.742-1.034-0.742-1.707s0.285-1.279 0.741-1.705l0.001-0.001 11.597-11.883z" })
	});
}
// src/components/ui/Results/Tools/Pager.tsx
function ru({ page: e, totalPages: t, onPageChange: r }) {
	let [i, a] = c(void 0), [o, s] = c(!1), { t: l } = n();
	function f(e) {
		isNaN(e) || e < 1 || e > t ? (s(!0), setTimeout(() => {
			s(!1);
		}, 500)) : (a(void 0), r(e));
	}
	function p() {
		return i === void 0 ? e : i || "";
	}
	return /* @__PURE__ */ d("div", {
		className: "hawk-pagination__controls",
		children: [
			/* @__PURE__ */ d("button", {
				type: "button",
				className: "hawk-pagination__item",
				onClick: function() {
					f(e - 1);
				},
				children: [/* @__PURE__ */ u(tu, { class: "hawk-pagination__left" }), /* @__PURE__ */ u("span", {
					className: "visually-hidden",
					children: l("Previous page")
				})]
			}),
			/* @__PURE__ */ u("input", {
				type: "number",
				value: p(),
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
					].includes(e.key) ? e.preventDefault() : e.key === "Enter" && f(parseInt(e.currentTarget.value, 10));
				},
				onBlur: function(t) {
					Number(t.currentTarget.value) !== e && f(parseInt(t.currentTarget.value, 10));
				},
				min: "1",
				max: t,
				"aria-label": l("Page {{page}} of {{total}}", {
					page: p(),
					total: t
				}),
				className: o ? "hawk-pagination__input error" : "hawk-pagination__input"
			}),
			/* @__PURE__ */ d("span", {
				className: "hawk-pagination__total-text",
				children: ["\xA0 of ", t]
			}),
			/* @__PURE__ */ d("button", {
				type: "button",
				className: "hawk-pagination__item",
				onClick: function() {
					f(e + 1);
				},
				children: [/* @__PURE__ */ u(nu, { class: "hawk-pagination__right" }), /* @__PURE__ */ u("span", {
					className: "visually-hidden",
					children: l("Next page")
				})]
			})
		]
	});
}
// src/components/ui/Results/Tools/ItemsPerPage.tsx
function iu() {
	let { t: e } = n(), { store: { searchResults: t, pendingSearch: r }, actor: i } = V(), a = t ? t.Pagination.Items : [], o = a.find((e) => e.Selected), s = r.MaxPerPage || (o ? o.PageSize : a.length ? a[0].PageSize : 12);
	return /* @__PURE__ */ u("div", {
		className: "hawk-items-per-page",
		children: /* @__PURE__ */ u("select", {
			value: s,
			onChange: function(e) {
				i.setSearch({
					MaxPerPage: Number(e.currentTarget.value),
					PageNo: 1
				});
			},
			"aria-label": e("Items per page"),
			children: t ? t.Pagination.Items.map((e) => /* @__PURE__ */ u("option", {
				value: e.PageSize,
				children: e.Label
			}, e.PageSize)) : /* @__PURE__ */ u("option", {
				value: 12,
				children: e("12 Items Per Page")
			})
		})
	});
}
// src/components/ui/Results/Tools/Pagination.tsx
function au() {
	let { store: { searchResults: e, pendingSearch: t }, actor: n } = V();
	return /* @__PURE__ */ d("div", {
		className: "hawk-pagination",
		children: [/* @__PURE__ */ u(ru, {
			page: e ? t.PageNo || 1 : 0,
			totalPages: e ? e.Pagination.NofPages : 0,
			onPageChange: function(e) {
				n.setSearch({ PageNo: e }), window.scrollTo(0, 0);
			}
		}), /* @__PURE__ */ u(iu, {})]
	});
}
// src/components/ui/Results/ToolRow.tsx
function ou() {
	return /* @__PURE__ */ d("div", {
		className: "hawk-tool-row",
		children: [/* @__PURE__ */ u("div", {
			className: "hawk-tool-row__item",
			children: /* @__PURE__ */ u(eu, {})
		}), /* @__PURE__ */ u("div", {
			className: "hawk-tool-row__item",
			children: /* @__PURE__ */ u(au, {})
		})]
	});
}
// src/components/svg/PlaceholderSVG.tsx
function su(e) {
	return /* @__PURE__ */ u("svg", {
		x: "0px",
		y: "0px",
		viewBox: "0 0 489.4 489.4",
		className: "icon " + e.class,
		focusable: "false",
		"aria-hidden": "true",
		children: /* @__PURE__ */ u("g", { children: /* @__PURE__ */ d("g", { children: [/* @__PURE__ */ u("path", { d: "M0,437.8c0,28.5,23.2,51.6,51.6,51.6h386.2c28.5,0,51.6-23.2,51.6-51.6V51.6c0-28.5-23.2-51.6-51.6-51.6H51.6\n			C23.1,0,0,23.2,0,51.6C0,51.6,0,437.8,0,437.8z M437.8,464.9H51.6c-14.9,0-27.1-12.2-27.1-27.1v-64.5l92.8-92.8l79.3,79.3\n			c4.8,4.8,12.5,4.8,17.3,0l143.2-143.2l107.8,107.8v113.4C464.9,452.7,452.7,464.9,437.8,464.9z M51.6,24.5h386.2\n			c14.9,0,27.1,12.2,27.1,27.1v238.1l-99.2-99.1c-4.8-4.8-12.5-4.8-17.3,0L205.2,333.8l-79.3-79.3c-4.8-4.8-12.5-4.8-17.3,0\n			l-84.1,84.1v-287C24.5,36.7,36.7,24.5,51.6,24.5z" }), /* @__PURE__ */ u("path", { d: "M151.7,196.1c34.4,0,62.3-28,62.3-62.3s-28-62.3-62.3-62.3s-62.3,28-62.3,62.3S117.3,196.1,151.7,196.1z M151.7,96\n			c20.9,0,37.8,17,37.8,37.8s-17,37.8-37.8,37.8s-37.8-17-37.8-37.8S130.8,96,151.7,96z" })] }) })
	});
}
// src/components/ui/Results/PlaceholderImage.tsx
function cu({ showSpinner: e }) {
	return /* @__PURE__ */ u("div", {
		className: "hawk-results__item-placeholder",
		children: /* @__PURE__ */ u(su, { class: "hawk-placeholderSVG" })
	});
}
// src/components/ui/Results/PlaceholderItem.tsx
function lu() {
	return /* @__PURE__ */ d("li", {
		className: "hawk-results__item hawk-results__item--placeholder",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ u("div", {
			className: "hawk-results__item-image",
			children: /* @__PURE__ */ u(cu, { showSpinner: !1 })
		}), /* @__PURE__ */ u("div", {
			className: "hawk-results__item-name",
			children: /* @__PURE__ */ u("div", { className: "hawk-results__item-name-placeholder" })
		})]
	});
}
// src/components/ui/Spinner.tsx
function uu({ isVisible: e }) {
	let { t, i18n: r } = n();
	return e ? /* @__PURE__ */ u("div", {
		className: "hawk-modal",
		children: /* @__PURE__ */ d("div", {
			className: "hawk-modal__content",
			children: [t("Loading"), "..."]
		})
	}) : null;
}
// src/components/ui/Results/ResultImage.tsx
function du({ item: e, websiteUrl: t, itemTitleFieldName: n, imageUrlFieldName: r, imageUrl: i, imageTitle: a, onLoadCallBack: o, onClickImage: s }) {
	let { config: l } = b(), [f, p] = c("loading"), m = K(i || (r ? W(e, r) : G(e, "image", l)), t || l.websiteUrl);
	if (!m) return null;
	let h = a || q(n ? W(e, n) : G(e, "title", l));
	return /* @__PURE__ */ d("div", {
		className: "hawk-results__item-image",
		...s && { onClick: (e) => s(e) },
		children: [f !== "failed" && /* @__PURE__ */ u("div", {
			style: f === "loaded" ? {} : {
				overflow: "hidden",
				width: "0px",
				height: "0px"
			},
			children: /* @__PURE__ */ u("img", {
				onLoad: () => {
					o && o(), p("loaded");
				},
				onError: () => p("failed"),
				src: m,
				alt: h || ""
			})
		}), f === "loaded" ? null : /* @__PURE__ */ u(cu, { showSpinner: f === "loading" })]
	});
}
// src/util/ResultClick.ts
function ed(e, t, n, r) {
	try {
		N.track("click", {
			event: e,
			uniqueId: t.DocId,
			trackingId: n,
			url: r
		});
	} catch {}
}
function td(e, t) {
	let { store: n } = V();
	return (r) => ed(r, e, n.searchResults ? n.searchResults.TrackingId : void 0, t);
}
// src/components/ui/Results/ResultItem.tsx
function nd({ item: e }) {
	let { config: t } = b(), n = q(G(e, "title", t)), r = K(G(e, "url", t), t.websiteUrl), i = q(G(e, "description", t)), a = td(e, r), o = /* @__PURE__ */ d(l, { children: [
		/* @__PURE__ */ u(du, {
			item: e,
			imageTitle: n
		}),
		/* @__PURE__ */ u("div", {
			className: "hawk-results__item-name",
			children: /* @__PURE__ */ u("span", { children: n })
		}),
		i && /* @__PURE__ */ u("p", {
			className: "hawk-results__item-description",
			children: i
		})
	] });
	return /* @__PURE__ */ u("li", {
		className: "hawk-results__item",
		onClick: a,
		children: r ? /* @__PURE__ */ u("a", {
			className: "hawk-results__item-link",
			href: r,
			children: o
		}) : o
	});
}
// src/components/ui/Results/ResultListing.tsx
function rd({ ResultItem: e = nd }) {
	let { store: { isLoading: t, searchResults: r } } = V(), { t: i } = n(), a = r ? r.Results : [];
	return /* @__PURE__ */ d("ul", {
		className: "hawk-results__listing",
		"aria-label": i("Search results"),
		children: [/* @__PURE__ */ u(uu, { isVisible: t }), a.length ? a.map((t) => /* @__PURE__ */ u(e, { item: t }, t.DocId)) : [...Array(12)].map((e, t) => /* @__PURE__ */ u(lu, {}, t))]
	});
}
// src/components/ui/Results/MerchandisingBanner.tsx
function $({ BannerZone: e }) {
	let { store: { isLoading: t, searchResults: n } } = V(), r = n ? n.Merchandising.Items.filter((t) => t.Zone === e) : [];
	r = r.concat(n ? n.FeaturedItems.Items.filter((t) => t.Zone === e) : []);
	function i(e) {
		return { __html: e.Output };
	}
	function a(e, t) {
		function r(e, t) {
			n && n.TrackingId && N.track(e, {
				...t,
				trackingId: n.TrackingId
			});
		}
		switch (e.ContentType) {
			case tt.Custom:
			case tt.Widget: return /* @__PURE__ */ u("div", { children: /* @__PURE__ */ u("div", {
				onClick: () => {
					r("bannerclick", {
						bannerId: e.BannerId,
						campaignId: e.CampaignId
					});
				},
				className: "text-left",
				dangerouslySetInnerHTML: i(e)
			}) }, t);
			case tt.Image:
				let n = e.ImageUrl;
				return /* @__PURE__ */ u("div", {
					className: "text-left",
					children: /* @__PURE__ */ u("a", {
						onClick: () => {
							r("bannerclick", {
								bannerId: e.BannerId,
								campaignId: e.CampaignId
							});
						},
						href: e.ForwardUrl,
						title: e.ImageTitle,
						children: /* @__PURE__ */ u("img", {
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
	return r.length > 0 ? /* @__PURE__ */ u("div", {
		className: "hawk-preview__banner-container",
		children: r.map((e, t) => a(e, t))
	}) : null;
}
// src/components/ui/Results/Tabs.tsx
function id() {
	let { actor: e, store: { searchResults: t } } = V(), { config: n } = b(), r = t && t.Facets.find((e) => e.FieldType === "tab");
	return a(() => {
		r && r.Values.filter((e) => e.Selected).length === 0 && n.tabConfig && n.tabConfig.alwaysOn && e.setFacetValues(r, [r.Values[0]]);
	}, [r]), !r || r.Values.length === 0 ? null : /* @__PURE__ */ u("div", {
		className: "hawk-preview__results_tabs",
		children: /* @__PURE__ */ u("ul", {
			className: "hawk-tabs",
			role: "tablist",
			children: r.Values.map((t, n) => /* @__PURE__ */ u("li", {
				className: "hawk-tabs__item" + (t.Selected ? " active" : ""),
				children: /* @__PURE__ */ d("button", {
					type: "button",
					role: "tab",
					"aria-selected": !!t.Selected,
					className: "hawk-tabs__link",
					onClick: () => e.setFacetValues(r, [t]),
					children: [t.Label, typeof t.Count == "number" && /* @__PURE__ */ d("span", {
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
function ad() {
	let { store: { searchResults: e }, actor: t } = V(), { t: r } = n();
	return !e || !e.AdjustedKeyword ? null : /* @__PURE__ */ d("p", {
		className: "hawk__adjusted-keyword",
		children: [
			r("Showing results for"),
			" ",
			/* @__PURE__ */ u("strong", { children: e.AdjustedKeyword }),
			". ",
			r("Search instead for"),
			" ",
			/* @__PURE__ */ u("button", {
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
function od() {
	let { store: { searchResults: e }, actor: t } = V(), { t: r } = n();
	return !e || !e.DidYouMean || !e.DidYouMean.length ? null : /* @__PURE__ */ u("div", {
		className: "hawk-autocorrect-suggestion-container",
		children: /* @__PURE__ */ d("div", {
			className: "hawk-autocorrect-suggestion",
			children: [/* @__PURE__ */ u("h3", { children: r("Did you mean?") }), e.DidYouMean.map((e, n) => /* @__PURE__ */ u("button", {
				type: "button",
				className: "hawk-autocorrect-suggestion__keyword",
				onClick: () => t.setSearch({ Keyword: e }, !0, !0),
				children: e
			}, n))]
		})
	});
}
// src/components/ui/Results/Results.tsx
function sd({ ResultItem: e = nd }) {
	let { store: { isLoading: t, searchResults: r, requestError: i } } = V(), { t: a } = n();
	return i ? /* @__PURE__ */ u("p", {
		className: "hawk-results__error",
		role: "alert",
		children: a("An error occurred while searching for your results. Please contact the site administrator.")
	}) : (!r || r.Results.length === 0) && !t ? /* @__PURE__ */ d("div", {
		className: "hawk-results hawk-results--empty",
		children: [/* @__PURE__ */ u("p", {
			className: "hawk-results__no-results",
			children: a("No Results")
		}), /* @__PURE__ */ u(od, {})]
	}) : /* @__PURE__ */ d("div", {
		className: "hawk-results",
		children: [
			/* @__PURE__ */ u(dl, {}),
			/* @__PURE__ */ u(ad, {}),
			/* @__PURE__ */ u(od, {}),
			/* @__PURE__ */ u("div", {
				className: "hawk-preview__bannerTop",
				children: /* @__PURE__ */ u($, { BannerZone: "Top" })
			}),
			/* @__PURE__ */ u(ul, {}),
			/* @__PURE__ */ u(id, {}),
			/* @__PURE__ */ u("div", {
				className: "hawk-results__top-tool-row",
				children: /* @__PURE__ */ u(ou, {})
			}),
			/* @__PURE__ */ u(rd, { ResultItem: e }),
			/* @__PURE__ */ d("div", {
				className: "hawk-preview__bannerBottom",
				children: [
					/* @__PURE__ */ u($, { BannerZone: "Bottom" }),
					/* @__PURE__ */ u($, { BannerZone: "Bottom2" }),
					/* @__PURE__ */ u($, { BannerZone: "BannerBottom2" })
				]
			}),
			/* @__PURE__ */ u("div", {
				className: "hawk-results__bottom-tool-row",
				children: /* @__PURE__ */ u(ou, {})
			})
		]
	});
}
// src/components/ui/RelatedSearch.tsx
function cd() {
	let { actor: e, store: { searchResults: t } } = V(), n = t && t.Facets.length && t.Facets.find((e) => e.FacetType === "related");
	return n ? /* @__PURE__ */ d("div", {
		className: "hawk-related_search-container",
		children: [/* @__PURE__ */ u("span", {
			className: "heading",
			children: "Related Searches: "
		}), n.Values.map((t, r) => /* @__PURE__ */ d("span", {
			onClick: () => function(t) {
				e.setSearch({ Keyword: t });
			}(t.Value),
			className: "related-searched-words",
			children: [
				" ",
				t.Label,
				" ",
				r < n.Values.length - 1 && /* @__PURE__ */ u(l, { children: "|" })
			]
		}, r))]
	}) : null;
}
// src/components/ui/LanguageSelector.tsx
function ld({ title: e, languages: t, facetName: n }) {
	let { store: { pendingSearch: r }, actor: i } = V(), [o, s] = c("sl");
	return a(() => {
		if (n) {
			let e = ((r || {}).FacetSelections || {})[n];
			e && s(e[0]);
		}
	}, [r.FacetSelections]), /* @__PURE__ */ d("div", {
		className: "hawk-language",
		children: [/* @__PURE__ */ u("span", {
			className: "hawk-language__label",
			children: e
		}), /* @__PURE__ */ u("select", {
			value: o,
			onChange: function(e) {
				n && i.setSearch({ Language: e.currentTarget.value });
			},
			children: [{
				value: "sl",
				label: e
			}].concat(t).map((e) => /* @__PURE__ */ u("option", {
				value: e.value,
				disabled: e.value === "sl",
				children: e.label
			}, e.value))
		})]
	});
}
// src/components/ui/CustomPage/CustomPageHtml.tsx
function ud() {
	let { store: { searchResults: e } } = V();
	return e && e.CustomHtml !== void 0 ? /* @__PURE__ */ u("div", {
		className: "hawkpagecustomhtml",
		dangerouslySetInnerHTML: { __html: e?.CustomHtml }
	}) : /* @__PURE__ */ u(l, {});
}
// src/components/QueryStringListener.tsx
function dd() {
	let { store: e, actor: t } = V();
	return a(() => function(e) {
		return window.addEventListener("popstate", e), () => window.removeEventListener("popstate", e);
	}(() => {
		t.setSearch(un(location.search), !1);
	})), a(() => {
		e.doHistory && function(e) {
			let t = e && e !== "?" ? e.startsWith("?") ? e : "?" + e : "", n = location.pathname + t + location.hash;
			n !== location.pathname + location.search + location.hash && window.history.pushState(window.history.state, "", n);
		}(z(e.pendingSearch));
	}, [e.pendingSearch]), null;
}
// src/components/RedirectURLListener.tsx
function ef({ message: e }) {
	return /* @__PURE__ */ u("p", {
		className: "hawk-redirect",
		children: /* @__PURE__ */ u("a", {
			href: e,
			children: e
		})
	});
}
function tf({ RedirectAlertMessage: e = ef }) {
	let { store: t } = V(), [n, r] = c(""), [i, o] = c(!1);
	return a(() => {
		let e = t.searchResults && t.searchResults.Redirect && t.searchResults.Redirect.Location;
		r(e || "");
	}, [t.searchResults]), a(() => {
		i && n && window.location.assign(n);
	}, [i, n]), n ? /* @__PURE__ */ u(e, {
		message: n,
		setRedirect: o
	}) : null;
}
export { ad as AdjustedKeyword, od as AutoCorrectSuggestion, eo as Checkbox, y as ConfigProvider, tt as ContentType, ud as CustomPageHtml, ta as CustomSuggestionList, sc as Distance, ca as Facet, al as FacetList, sl as FacetRail, x as FacetSelectionState, P as FacetType, tl as GlobalSearchBox, ur as Hawksearch, ld as LanguageSelector, no as Link, $ as MerchandisingBanner, as as NestedCheckbox, oc as NestedLink, nc as OpenRange, au as Pagination, lu as PlaceholderItem, dd as QueryStringListener, io as RangeSlider, tf as RedirectURLListener, cd as RelatedSearch, du as ResultImage, nd as ResultItem, rd as ResultListing, sd as Results, se as RuleOperatorType, k as RuleType, to as Search, nl as SearchBox, dl as SearchResultsLabel, ul as Selections, ic as Size, ts as Slider, eu as Sorting, uu as Spinner, cl as StickyComponent, cr as StoreProvider, U as Suggestion, H as SuggestionType, rs as Swatch, ns as SwatchItem, id as Tabs, ou as ToolRow, N as TrackingEvent, K as absoluteUrl, R as addToRangeFacets, ct as createGuid, q as decodeEntities, W as firstValue, us as formatDate, ls as formatDateTime, F as getCookie, z as getSearchQueryString, st as getVisitExpiry, ot as getVisitorExpiry, _ as isSearchPagePath, cn as landingPageUrl, ln as parseLocation, un as parseSearchQueryString, G as resultField, I as setCookie, p as tConfig, cs as toDateTimeLocal, ed as trackResultClick, X as useFacet, b as useHawkConfig, V as useHawksearch, td as useResultClick, g as withDefaults };

//# sourceMappingURL=index.js.map