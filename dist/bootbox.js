/*! @preserve
 * bootbox.js
 * version: 6.0.9
 * author: Nick Payne <nick@kurai.co.uk>
 * license: MIT
 * http://bootboxjs.com/
 */
import * as e from "bootstrap";
var t = {
	ar: {
		OK: "موافق",
		CANCEL: "الغاء",
		CONFIRM: "تأكيد"
	},
	az: {
		OK: "OK",
		CANCEL: "İmtina et",
		CONFIRM: "Təsdiq et"
	},
	bgBG: {
		OK: "Ок",
		CANCEL: "Отказ",
		CONFIRM: "Потвърждавам"
	},
	cs: {
		OK: "OK",
		CANCEL: "Zrušit",
		CONFIRM: "Potvrdit"
	},
	da: {
		OK: "OK",
		CANCEL: "Annuller",
		CONFIRM: "Accepter"
	},
	de: {
		OK: "OK",
		CANCEL: "Abbrechen",
		CONFIRM: "Akzeptieren"
	},
	el: {
		OK: "Εντάξει",
		CANCEL: "Ακύρωση",
		CONFIRM: "Επιβεβαίωση"
	},
	en: {
		OK: "OK",
		CANCEL: "Cancel",
		CONFIRM: "OK"
	},
	es: {
		OK: "OK",
		CANCEL: "Cancelar",
		CONFIRM: "Aceptar"
	},
	et: {
		OK: "OK",
		CANCEL: "Katkesta",
		CONFIRM: "OK"
	},
	eu: {
		OK: "OK",
		CANCEL: "Ezeztatu",
		CONFIRM: "Onartu"
	},
	fa: {
		OK: "قبول",
		CANCEL: "لغو",
		CONFIRM: "تایید"
	},
	fi: {
		OK: "OK",
		CANCEL: "Peruuta",
		CONFIRM: "OK"
	},
	fr: {
		OK: "OK",
		CANCEL: "Annuler",
		CONFIRM: "Confirmer"
	},
	he: {
		OK: "אישור",
		CANCEL: "ביטול",
		CONFIRM: "אישור"
	},
	hr: {
		OK: "OK",
		CANCEL: "Odustani",
		CONFIRM: "Potvrdi"
	},
	hu: {
		OK: "OK",
		CANCEL: "Mégsem",
		CONFIRM: "Megerősít"
	},
	id: {
		OK: "OK",
		CANCEL: "Batal",
		CONFIRM: "OK"
	},
	it: {
		OK: "OK",
		CANCEL: "Annulla",
		CONFIRM: "Conferma"
	},
	ja: {
		OK: "OK",
		CANCEL: "キャンセル",
		CONFIRM: "OK"
	},
	ka: {
		OK: "OK",
		CANCEL: "გაუქმება",
		CONFIRM: "დადასტურება"
	},
	ko: {
		OK: "OK",
		CANCEL: "취소",
		CONFIRM: "확인"
	},
	lt: {
		OK: "Gerai",
		CANCEL: "Atšaukti",
		CONFIRM: "Patvirtinti"
	},
	lv: {
		OK: "Labi",
		CANCEL: "Atcelt",
		CONFIRM: "Apstiprināt"
	},
	nl: {
		OK: "OK",
		CANCEL: "Annuleren",
		CONFIRM: "Accepteren"
	},
	no: {
		OK: "OK",
		CANCEL: "Avbryt",
		CONFIRM: "OK"
	},
	pl: {
		OK: "OK",
		CANCEL: "Anuluj",
		CONFIRM: "Potwierdź"
	},
	pt: {
		OK: "OK",
		CANCEL: "Cancelar",
		CONFIRM: "Confirmar"
	},
	ptBR: {
		OK: "OK",
		CANCEL: "Cancelar",
		CONFIRM: "Sim"
	},
	ru: {
		OK: "OK",
		CANCEL: "Отмена",
		CONFIRM: "Применить"
	},
	sk: {
		OK: "OK",
		CANCEL: "Zrušiť",
		CONFIRM: "Potvrdiť"
	},
	sl: {
		OK: "OK",
		CANCEL: "Prekliči",
		CONFIRM: "Potrdi"
	},
	sq: {
		OK: "OK",
		CANCEL: "Anulo",
		CONFIRM: "Prano"
	},
	sv: {
		OK: "OK",
		CANCEL: "Avbryt",
		CONFIRM: "OK"
	},
	sw: {
		OK: "Sawa",
		CANCEL: "Ghairi",
		CONFIRM: "Thibitisha"
	},
	ta: {
		OK: "சரி",
		CANCEL: "ரத்து செய்",
		CONFIRM: "உறுதி செய்"
	},
	th: {
		OK: "ตกลง",
		CANCEL: "ยกเลิก",
		CONFIRM: "ยืนยัน"
	},
	tr: {
		OK: "Tamam",
		CANCEL: "İptal",
		CONFIRM: "Onayla"
	},
	uk: {
		OK: "OK",
		CANCEL: "Відміна",
		CONFIRM: "Прийняти"
	},
	vi: {
		OK: "OK",
		CANCEL: "Hủy bỏ",
		CONFIRM: "Xác nhận"
	},
	zhCN: {
		OK: "OK",
		CANCEL: "取消",
		CONFIRM: "确认"
	},
	zhTW: {
		OK: "OK",
		CANCEL: "取消",
		CONFIRM: "確認"
	}
}, n = {
	dialog: "<div class=\"bootbox modal\" tabindex=\"-1\" role=\"dialog\" aria-hidden=\"true\"><div class=\"modal-dialog\"><div class=\"modal-content\"><div class=\"modal-body\"><div class=\"bootbox-body\"></div></div></div></div></div>",
	header: "<div class=\"modal-header\"><h5 class=\"modal-title\"></h5></div>",
	footer: "<div class=\"modal-footer\"></div>",
	closeButton: "<button type=\"button\" class=\"bootbox-close-button close btn-close\" aria-label=\"Close\"></button>",
	form: "<form class=\"bootbox-form\"></form>",
	button: "<button type=\"button\" class=\"btn\"></button>",
	option: "<option value=\"\"></option>",
	promptMessage: "<div class=\"bootbox-prompt-message\"></div>",
	inputs: {
		text: "<input class=\"bootbox-input bootbox-input-text form-control\" autocomplete=\"off\" type=\"text\" />",
		textarea: "<textarea class=\"bootbox-input bootbox-input-textarea form-control\"></textarea>",
		email: "<input class=\"bootbox-input bootbox-input-email form-control\" autocomplete=\"off\" type=\"email\" />",
		select: "<select class=\"bootbox-input bootbox-input-select form-select\"></select>",
		checkbox: "<div class=\"form-check checkbox\"><label class=\"form-check-label\"><input class=\"form-check-input bootbox-input bootbox-input-checkbox\" type=\"checkbox\" /></label></div>",
		radio: "<div class=\"form-check radio\"><label class=\"form-check-label\"><input class=\"form-check-input bootbox-input bootbox-input-radio\" type=\"radio\" name=\"bootbox-radio\" /></label></div>",
		date: "<input class=\"bootbox-input bootbox-input-date form-control\" autocomplete=\"off\" type=\"date\" />",
		time: "<input class=\"bootbox-input bootbox-input-time form-control\" autocomplete=\"off\" type=\"time\" />",
		number: "<input class=\"bootbox-input bootbox-input-number form-control\" autocomplete=\"off\" type=\"number\" />",
		password: "<input class=\"bootbox-input bootbox-input-password form-control\" autocomplete=\"off\" type=\"password\" />",
		range: "<input class=\"bootbox-input bootbox-input-range form-control-range\" autocomplete=\"off\" type=\"range\" />"
	}
}, r = {
	locale: "en",
	backdrop: "static",
	animate: !0,
	className: null,
	closeButton: !0,
	show: !0,
	container: "body",
	value: "",
	inputType: "text",
	errorMessage: null,
	swapButtonOrder: !1,
	centerVertical: !1,
	multiple: !1,
	scrollable: !1,
	reusable: !1,
	relatedTarget: null,
	size: null,
	id: null
};
// src/lib/utils.ts
function i(e) {
	return /([01][0-9]|2[0-3]):[0-5][0-9]?:[0-5][0-9]/.test(e);
}
function a(e) {
	return /(\d{4})-(\d{2})-(\d{2})/.test(e);
}
function o(e, t) {
	if (typeof t == "string" && typeof e[t] == "function") e[t]();
	else {
		let n = typeof t == "string" ? new Event(t, { bubbles: !0 }) : t;
		e.dispatchEvent(n);
	}
}
// src/bootbox.ts
var s = "6.0.9", c = t, l = n, u = r;
function d(e) {
	return c[g(e)];
}
function f() {
	return c;
}
function p(e, t) {
	[
		"OK",
		"CANCEL",
		"CONFIRM"
	].forEach((e, n) => {
		if (!t[e]) throw Error(`Please supply a translation for "${e}"`);
	}), c[e] = {
		OK: t.OK,
		CANCEL: t.CANCEL,
		CONFIRM: t.CONFIRM
	};
}
function m(e) {
	if (e !== "en") delete c[e];
	else throw Error("\"en\" is used as the default and fallback locale and cannot be removed.");
}
function h(e) {
	return e &&= g(e), _("locale", e);
}
function g(e) {
	return e.replace(/[-_]/g, "");
}
function _(...e) {
	let t = {};
	e.length === 2 ? t[e[0]] = e[1] : t = e[0], Object.assign(u, t);
}
function v() {
	document.querySelectorAll(".bootbox").forEach((t) => {
		let n = e.Modal.getInstance(t);
		n && n.hide();
	});
}
function y(t) {
	return t || e;
}
function b(t) {
	if (e.Modal === void 0) throw Error("\"bootstrap.Modal\" is not defined; please double check you have included the Bootstrap JavaScript library. See https://getbootstrap.com/docs/5.3/getting-started/introduction/ for more details.");
	t = function(e) {
		let t, n;
		if (!e.message && !e.messageForm) throw Error("\"message\" option must not be null or an empty string.");
		(e = Object.assign({}, u, e)).backdrop ? e.backdrop = typeof e.backdrop == "string" && e.backdrop.toLowerCase() === "static" ? "static" : !0 : e.backdrop = e.backdrop === !1 || e.backdrop === 0 ? !1 : "static", e.buttons || (e.buttons = {}), t = e.buttons, n = k(t);
		let r = 0;
		for (let [i, a] of Object.entries(t)) {
			if (typeof a == "function" && (a = t[i] = {
				callback: a,
				label: "",
				className: ""
			}), Object.prototype.toString.call(a).replace(/^\[object (.+)\]$/, "$1").toLowerCase() !== "object") throw Error(`button with key "${i}" must be an object`);
			if (a.label || (a.label = i), !a.className) {
				let t = !1;
				t = e.swapButtonOrder ? r === 0 : r === n - 1, n <= 2 && t ? a.className = "btn-primary" : a.className = "btn-secondary";
			}
			r++;
		}
		return e;
	}(t);
	let n = M(l.dialog), r = n.querySelector(".modal-dialog"), i = n.querySelector(".modal-body"), a = M(l.header), s = M(l.footer), c = t.buttons;
	t.messageForm ? i.querySelector(".bootbox-body").append(t.messageForm) : typeof t.message == "string" ? i.querySelector(".bootbox-body").innerHTML = t.message : i.querySelector(".bootbox-body").append(t.message);
	let d = {};
	if (typeof t.onEscape == "function" && (d.onEscape = t.onEscape), k(t.buttons) > 0) {
		for (let [e, t] of Object.entries(c)) {
			let n = M(l.button);
			switch (n.dataset.bbHandler = e, t.className.split(" ").forEach((e) => {
				n.classList.add(e);
			}), e) {
				case "ok":
				case "confirm":
					n.classList.add("bootbox-accept");
					break;
				case "cancel": n.classList.add("bootbox-cancel");
			}
			n.innerHTML = t.label, t.id && n.setAttribute("id", t.id), t.disabled === !0 && (n.disabled = !0), s.append(n), typeof t.callback == "function" && (d[e] = t.callback);
		}
		i.after(s);
	}
	if (t.animate === !0 && n.classList.add("fade"), t.className && t.className.split(" ").forEach((e) => {
		n.classList.add(e);
	}), t.id && n.setAttribute("id", t.id), t.size) switch (t.size) {
		case "small":
		case "sm":
			r.classList.add("modal-sm");
			break;
		case "large":
		case "lg":
			r.classList.add("modal-lg");
			break;
		case "extra-large":
		case "xl": r.classList.add("modal-xl");
	}
	if (t.scrollable && r.classList.add("modal-dialog-scrollable"), t.title || t.closeButton) {
		if (t.title ? a.querySelector(".modal-title").innerHTML = t.title : a.classList.add("border-0"), t.closeButton) {
			let e = M(l.closeButton);
			a.append(e);
		}
		i.before(a);
	}
	if (t.centerVertical && r.classList.add("modal-dialog-centered"), t.reusable || n.addEventListener("hidden.bs.modal", (e) => {
		e.target === n && n.remove();
	}, { once: !0 }), t.onHide) {
		if (typeof t.onHide == "function") n.addEventListener("hide.bs.modal", t.onHide);
		else throw Error("Argument supplied to \"onHide\" must be a function");
	}
	if (t.onHidden) {
		if (typeof t.onHidden == "function") n.addEventListener("hidden.bs.modal", t.onHidden);
		else throw Error("Argument supplied to \"onHidden\" must be a function");
	}
	if (t.onShow) {
		if (typeof t.onShow == "function") N(n, "show.bs.modal", t.onShow);
		else throw Error("Argument supplied to \"onShow\" must be a function");
	}
	if (n.addEventListener("shown.bs.modal", O), t.onShown) {
		if (typeof t.onShown == "function") N(n, "shown.bs.modal", t.onShown);
		else throw Error("Argument supplied to \"onShown\" must be a function");
	}
	if (t.backdrop === !0) {
		let e = !1;
		N(n, "mousedown", (t) => {
			t.stopPropagation(), e = !0;
		}, ".modal-content"), N(n, "click", (t) => {
			e || t.target !== t.currentTarget || o(n, "escape.close.bb");
		});
	}
	n.addEventListener("escape.close.bb", (e) => {
		d.onEscape && A(e, n, d.onEscape);
	}), n.addEventListener("click", (e) => {
		if (e.target.closest(".bootbox-close-button")) A(e, n, d.onEscape);
		else if (e.target.nodeName.toLowerCase() === "button" && !e.target.classList.contains("disabled")) {
			let t = e.target.dataset.bbHandler;
			t !== void 0 && A(e, n, d[t]);
		}
	}), n.addEventListener("keyup", (e) => {
		(e.which === 27 || e.detail.which === 27) && o(n, "escape.close.bb");
	}), typeof t.container == "object" ? t.container.append(n) : document.querySelector(t.container)?.append(n);
	let f = new e.Modal(n, {
		backdrop: t.backdrop !== !1 && "static",
		keyboard: !1
	});
	return t.show && (t.relatedTarget ? f.show(t.relatedTarget) : f.show()), {
		_element: n,
		_modal: f,
		_options: t
	};
}
function x(...e) {
	let t = T("alert", ["ok"], ["message", "callback"], e);
	if (t.callback && typeof t.callback != "function") throw Error("alert requires the \"callback\" property to be a function when provided");
	return t.buttons.ok.callback = t.onEscape = function() {
		return typeof t.callback != "function" || t.callback.call(this);
	}, b(t);
}
function S(...e) {
	let t;
	if (typeof (t = T("confirm", ["cancel", "confirm"], ["message", "callback"], e)).callback != "function") throw Error("confirm requires a callback");
	let n = t.buttons.cancel, r = t.buttons.confirm;
	return r ||= (t.buttons.confirm = E("confirm", t.locale), t.buttons.confirm), n ||= (t.buttons.cancel = E("cancel", t.locale), t.buttons.cancel), n.callback = t.onEscape = function() {
		return t.callback?.call(this, null);
	}, r.callback = function() {
		return t.callback?.call(this, !0);
	}, t.buttons.cancel = n, t.buttons.confirm = r, b(t);
}
function C(...e) {
	let t, n, r, i, a, s;
	r = M(l.form), (t = T("prompt", ["cancel", "confirm"], ["title", "callback"], e)).value || (t.value = u.value), t.inputType || (t.inputType = u.inputType), a = t.show === void 0 ? u.show : t.show, t.show = !1;
	var c = t.buttons.cancel;
	c ||= (t.buttons.cancel = E("cancel", t.locale), t.buttons.cancel), c.callback = t.onEscape = function() {
		return t.callback?.call(this, null);
	}, t.buttons.cancel = c;
	var d = t.buttons.confirm;
	if (d ||= (t.buttons.confirm = E("confirm", t.locale), t.buttons.confirm), d.callback = function() {
		let e;
		if (r.classList.add("was-validated"), t.inputType === "checkbox") {
			let n = Array.from(i.querySelectorAll("input[type=\"checkbox\"]:checked"));
			if (e = Array.from(n).map((e) => e.value), t.required === !0 && n.length === 0) return !1;
		} else if (t.inputType === "radio") e = i.querySelector("input[type=\"radio\"]:checked").value;
		else {
			let n = i;
			if (n.setCustomValidity(""), n.checkValidity && !n.checkValidity()) return t.errorMessage && n.setCustomValidity(t.errorMessage), n.reportValidity && n.reportValidity(), !1;
			e = t.inputType === "select" && t.multiple === !0 ? Array.from(i.querySelectorAll("option:checked")).map((e) => e.value) : n.value;
		}
		return t.callback?.call(this, e);
	}, t.buttons.confirm = d, !t.title) throw Error("prompt requires a title");
	if (typeof t.callback != "function") throw Error("prompt requires a callback");
	var f = l.inputs;
	if (!f[t.inputType]) throw Error("Invalid prompt type");
	switch (i = M(f[t.inputType]), t.inputType !== "textarea" && i.addEventListener("keydown", function(e) {
		e.key === "Enter" && (e.preventDefault(), o(n.querySelector(".bootbox-accept"), "click"));
	}), t.inputType) {
		case "text":
		case "textarea":
		case "email":
		case "password":
			i.value = t.value.toString(), t.placeholder && i.setAttribute("placeholder", t.placeholder), t.pattern && i.setAttribute("pattern", t.pattern), t.maxlength && i.setAttribute("maxlength", t.maxlength.toString()), t.required && (i.required = !0), t.inputType === "textarea" && t.rows && !isNaN(parseInt(t.rows.toString())) && i.setAttribute("rows", t.rows.toString());
			break;
		case "date":
		case "time":
		case "number":
		case "range":
			if (i.value = t.value.toString(), t.placeholder && i.setAttribute("placeholder", t.placeholder), t.pattern ? i.setAttribute("pattern", t.pattern) : t.inputType === "date" ? i.setAttribute("pattern", "\\d{4}-\\d{2}-\\d{2}") : t.inputType === "time" && i.setAttribute("pattern", "\\d{2}:\\d{2}"), t.required && (i.required = !0), t.step) {
				if (typeof t.step == "string" && (t.step === "any" || parseFloat(t.step) > 0)) i.setAttribute("step", t.step);
				else if (typeof t.step == "number" && !isNaN(t.step) && t.step > 0) i.setAttribute("step", t.step.toString());
				else throw Error("\"step\" must be a valid positive number or the value \"any\". See https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attr-step for more information.");
			}
			j(t.inputType, t.min, t.max) && (t.min !== void 0 && i.setAttribute("min", t.min.toString()), t.max !== void 0 && i.setAttribute("max", t.max.toString()));
			break;
		case "select":
			var p = {};
			if (s = t.inputOptions || [], !Array.isArray(s)) throw Error("Please pass an array of input options");
			if (!s.length) throw Error("prompt with \"inputType\" set to \"select\" requires at least one option");
			t.required && (i.required = !0), t.multiple && (i.multiple = !0);
			for (let [, e] of Object.entries(s)) {
				let t = i;
				if (e.value === void 0 || e.text === void 0) throw Error("each option needs a \"value\" property and a \"text\" property");
				if (e.group) {
					if (!p[e.group]) {
						var m = M("<optgroup />");
						m.setAttribute("label", e.group), p[e.group] = { Content: m };
					}
					t = p[e.group].Content;
				}
				let n = M(l.option);
				n.setAttribute("value", e.value), n.textContent = e.text, t.append(n);
			}
			for (let [e, t] of Object.entries(p)) i.append(t.Content);
			i.value = t.value.toString();
			break;
		case "checkbox":
			var h = Array.isArray(t.value) ? t.value : [t.value];
			if (!(s = t.inputOptions || []).length) throw Error("prompt with \"inputType\" set to \"checkbox\" requires at least one option");
			i = M("<div class=\"bootbox-checkbox-list\"></div>");
			for (let [e, n] of Object.entries(s)) {
				if (n.value === void 0 || n.text === void 0) throw Error("each option needs a \"value\" property and a \"text\" property");
				let e = M(l.inputs[t.inputType]);
				e.querySelector("input")?.setAttribute("value", n.value), e.querySelector("label")?.append(`
${n.text}`);
				for (let [t, r] of Object.entries(h)) r === n.value && e.querySelector("input")?.setAttribute("checked", "true");
				i.append(e);
			}
			break;
		case "radio":
			if (t.value !== void 0 && Array.isArray(t.value)) throw Error("prompt with \"inputType\" set to \"radio\" requires a single, non-array value for \"value\"");
			if (!(s = t.inputOptions || []).length) throw Error("prompt with \"inputType\" set to \"radio\" requires at least one option");
			i = M("<div class=\"bootbox-radiobutton-list\"></div>");
			var g = !0;
			for (let [e, n] of Object.entries(s)) {
				if (n.value === void 0 || n.text === void 0) throw Error("each option needs a \"value\" property and a \"text\" property");
				let e = M(l.inputs[t.inputType]);
				e.querySelector("input")?.setAttribute("value", n.value), e.querySelector("label")?.append(`
${n.text}`), t.value !== void 0 && n.value === t.value && (e.querySelector("input").checked = !0, g = !1), i.append(e);
			}
			g && i.querySelector("input[type=\"radio\"]")?.setAttribute("checked", "true");
	}
	if (r.append(i), r.addEventListener("submit", (e) => {
		e.preventDefault(), e.stopPropagation(), r.classList.remove("was-validated"), n.querySelector(".bootbox-accept")?.click();
	}), t.message && t.message.trim() !== "") {
		let e = M(l.promptMessage);
		e.innerHTML = t.message, r.prepend(e), t.messageForm = r;
	} else t.messageForm = r;
	let _ = b(t);
	(n = _._element).removeEventListener("shown.bs.modal", O), n.addEventListener("shown.bs.modal", () => {
		i.focus();
	});
	let v = _._modal;
	return a === !0 && v.show(), _;
}
function w(...e) {
	let t = {}, n = !1, r = 0, i = e.length;
	Object.prototype.toString.call(e[0]) === "[object Boolean]" && (n = e[0], r++);
	let a = (e) => {
		for (let r in e) Object.prototype.hasOwnProperty.call(e, r) && (n && Object.prototype.toString.call(e[r]) === "[object Object]" ? t[r] = w(!0, t[r], e[r]) : t[r] = e[r]);
	};
	for (; r < i; r++) a(e[r]);
	return t;
}
function T(e, t, n, r) {
	let i;
	return r && r[0] && (i = r[0].locale || u.locale, r[0].swapButtonOrder || u.swapButtonOrder) && (t = t.reverse()), function(e, t) {
		let n = {};
		for (let [e, r] of Object.entries(t)) n[r] = !0;
		for (let [r] of Object.entries(e.buttons)) if (n[r] === void 0) throw Error(`button key "${r}" is not allowed (options are ${t.join(" ")})`);
		return e;
	}(function(e, t, n) {
		return w({}, e, function(e, t) {
			let n = e.length, r = {};
			if (n < 1 || n > 2) throw Error("Invalid argument length");
			return n === 2 || typeof e[0] == "string" ? (r[t[0]] = e[0], r[t[1]] = e[1]) : r = e[0], r;
		}(t, n));
	}({
		className: `bootbox-${e}`,
		buttons: function(e, t) {
			let n = {};
			for (let r = 0, i = e.length; r < i; r++) {
				let i = e[r], a = i.toLowerCase();
				n[a] = {
					label: D(i.toUpperCase(), t),
					className: ""
				};
			}
			return n;
		}(t, i),
		show: !0,
		closeButton: !0,
		animate: !0,
		locale: "en",
		swapButtonOrder: !1,
		scrollable: !1,
		reusable: !1,
		centerVertical: !1
	}, r, n), t);
}
function E(e, t) {
	return {
		label: D(e.toUpperCase(), t),
		className: ""
	};
}
function D(e, t) {
	let n = c[t];
	return n ? n[e] : c.en[e];
}
function O(e) {
	let t = e.currentTarget.querySelector(".bootbox-accept");
	t && o(t, "focus");
}
function k(e) {
	return Object.keys(e).length;
}
function A(t, n, r) {
	t.stopPropagation(), t.preventDefault(), (typeof r != "function" || r.call(n, t) !== !1) && n && e.Modal.getInstance(n)?.hide();
}
function j(e, t, n) {
	let r = !1, o = !0, s = !0;
	if (e === "date") t !== void 0 && !(o = a(t)) ? console.warn("Invalid \"min\" date format for input type \"date\".") : n !== void 0 && !(s = a(n)) && console.warn("Invalid \"max\" date format for input type \"date\".");
	else if (e === "time") {
		if (t !== void 0 && !(o = i(t))) throw Error("\"min\" is not a valid time.");
		if (n !== void 0 && !(s = i(n))) throw Error("\"max\" is not a valid time.");
	} else {
		if (t !== void 0 && isNaN(Number(t))) throw o = !1, Error("\"min\" must be a valid number.");
		if (n !== void 0 && isNaN(Number(n))) throw s = !1, Error("\"max\" must be a valid number.");
	}
	if (o && s) {
		if (typeof t == "number" && typeof n == "number" && n < t || typeof t == "string" && typeof n == "string" && n < t) throw Error("\"max\" must be greater than or equal to \"min\".");
		r = !0;
	}
	return r;
}
function M(e) {
	let t = document.createElement("template");
	return t.innerHTML = e.trim(), t.content.children[0];
}
function N(e, t, n, r) {
	if (r) {
		let i = (e) => {
			if (!e.target) return;
			let t = e.target.closest(r);
			t && n.call(t, e);
		};
		return e.addEventListener(t, i), i;
	}
	{
		let r = (t) => {
			n.call(e, t);
		};
		return e.addEventListener(t, r), r;
	}
}
export { s as VERSION, p as addLocale, x as alert, S as confirm, b as dialog, f as getAllLocales, d as getLocale, v as hideAll, y as init, C as prompt, m as removeLocale, _ as setDefaults, h as setLocale };

//# sourceMappingURL=bootbox.js.map