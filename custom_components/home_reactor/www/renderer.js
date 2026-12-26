import { a as d, i as f, n as x, r as de, t as i } from "./suspend.js";
// \0rolldown/runtime.js
var a = Object.create, o = Object.defineProperty, s = Object.getOwnPropertyDescriptor, c = Object.getOwnPropertyNames, l = Object.getPrototypeOf, u = Object.prototype.hasOwnProperty, e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), t = (e, t) => {
	let n = Object.setPrototypeOf({}, null);
	for (var r in e) o(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t & 1 || o(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
}, p = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of c(t)) !u.call(e, i) && i !== n && (r = s(t, i), o(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, 
// node_modules/react/cjs/react.production.js
m = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator, h = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, g = Object.assign, _ = {};
	function v(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	function y() {}
	v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, v.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	}, y.prototype = v.prototype;
	function b(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	var x = b.prototype = new y();
	x.constructor = b, g(x, v.prototype), x.isPureReactComponent = !0;
	var S = Array.isArray;
	function ee() {}
	var C = {
		H: null,
		A: null,
		T: null,
		S: null
	}, w = Object.prototype.hasOwnProperty;
	function te(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function ne(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	var T = /\/+/g;
	function re(e, t) {
		return typeof e == "object" && e && e.key != null ? function(e) {
			var t = {
				"=": "=0",
				":": "=2"
			};
			return "$" + e.replace(/[=:]/g, function(e) {
				return t[e];
			});
		}("" + e.key) : t.toString(36);
	}
	function ie(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, ie(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + re(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(T, "$&/") + "/"), ie(o, r, i, "", function(e) {
			return e;
		})) : o != null && (ne(o) && (o = function(e, t) {
			return te(e.type, t, e.props);
		}(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(T, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + re(a, u), c += ie(a, r, i, s, o);
		else if (typeof (u = function(e) {
			return typeof e != "object" || !e ? null : typeof (e = m && e[m] || e["@@iterator"]) == "function" ? e : null;
		}(e)) == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + re(a, u++), c += ie(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return ie(function(e) {
				switch (e.status) {
					case "fulfilled": return e.value;
					case "rejected": throw e.reason;
					default: switch (typeof e.status == "string" ? e.then(ee, ee) : (e.status = "pending", e.then(function(t) {
						e.status === "pending" && (e.status = "fulfilled", e.value = t);
					}, function(t) {
						e.status === "pending" && (e.status = "rejected", e.reason = t);
					})), e.status) {
						case "fulfilled": return e.value;
						case "rejected": throw e.reason;
					}
				}
				throw e;
			}(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function ae(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return ie(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function oe(e) {
		if (e._status === -1) {
			var t = (0, e._result)();
			t.then(function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = n, t.status === void 0 && (t.status = "fulfilled", t.value = n));
			}, function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = n, t.status === void 0 && (t.status = "rejected", t.reason = n));
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var se = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function ce(e) {
		var t = C.T, n = {};
		n.types = t === null ? null : t.types, C.T = n;
		try {
			var r = e(), i = C.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(ee, se);
		} catch (e) {
			se(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), C.T = t;
		}
	}
	function le(e) {
		var t = C.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else ce(le.bind(null, e));
	}
	var ue = {
		map: ae,
		forEach: function(e, t, n) {
			ae(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return ae(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return ae(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!ne(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = ue, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = C, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return C.H.useMemoCache(e);
		}
	}, e.addTransitionType = le, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = g({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !w.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return te(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) w.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps) i[r] === void 0 && (i[r] = o[r]);
		return te(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = ne, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: oe
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = ce, e.unstable_useCacheRefresh = function() {
		return C.H.useCacheRefresh();
	}, e.use = function(e) {
		return C.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return C.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return C.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return C.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return C.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return C.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return C.H.useEffectEvent(e);
	}, e.useId = function() {
		return C.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return C.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return C.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return C.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return C.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return C.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return C.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return C.H.useRef(e);
	}, e.useState = function(e) {
		return C.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return C.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return C.H.useTransition();
	}, e.version = "19.3.1";
})), 
// node_modules/react/index.js
h = /* @__PURE__ */ e(((e, t) => {
	t.exports = m();
})), 
// node_modules/scheduler/cjs/scheduler.production.js
g = /* @__PURE__ */ e(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, T());
			else {
				var t = n(l);
				t !== null && ae(x, t.startTime - e);
			}
		}
	}
	var S = !1, ee = -1, C = 5, w = -1;
	function te() {
		return g ? !0 : !(e.unstable_now() - w < C);
	}
	function ne() {
		if (g = !1, S) {
			var t = e.unstable_now();
			w = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(ee), ee = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && te());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && ae(x, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? T() : S = !1;
			}
		}
	}
	var T;
	if (typeof y == "function") T = function() {
		y(ne);
	};
	else if (typeof MessageChannel < "u") {
		var re = new MessageChannel(), ie = re.port2;
		re.port1.onmessage = ne, T = function() {
			ie.postMessage(null);
		};
	} else T = function() {
		_(ne, 0);
	};
	function ae(t, n) {
		ee = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : C = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(ee), ee = -1) : h = !0, ae(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, T()))), r;
	}, e.unstable_shouldYield = te, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), 
// node_modules/scheduler/index.js
_ = /* @__PURE__ */ e(((e, t) => {
	t.exports = g();
})), 
// node_modules/react-dom/cjs/react-dom.production.js
v = /* @__PURE__ */ e(((e) => {
	var t = h();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal"), o = Symbol.for("react.recoverable"), s = Symbol.for("react.optimistic_key"), c = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function l(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.browser = function(e) {
		return {
			$$typeof: o,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return function(e, t, n) {
			var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
			return {
				$$typeof: a,
				key: r == null ? null : r === s ? s : "" + r,
				children: e,
				containerInfo: t,
				implementation: n
			};
		}(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = c.T, n = i.p;
		try {
			if (c.T = null, i.p = 2, e) return e();
		} finally {
			c.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = l(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = l(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = l(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = l(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return c.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return c.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), 
// node_modules/react-dom/index.js
y = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = v();
})), 
// node_modules/react-dom/cjs/react-dom-client.production.js
b = /* @__PURE__ */ e(((e) => {
	var t = _(), n = h(), r = y();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		for (var t = e, n = t; n && !n.alternate;) (t = n).flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function o(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function s(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (a(e) !== e) throw Error(i(188));
	}
	function l(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if ((t = l(e)) !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function u(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && u(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function d(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function f(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function p(e) {
		var t = [null, null], n = d(e);
		return n === null || m(t, e, n.child, { foundSelf: !1 }), t;
	}
	function m(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && m(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function g(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var v = null, b = null;
	function x(e, t, n) {
		return e === n || e === t && (v = e, !0);
	}
	function S(e, t, n) {
		return e === n ? (b = e, !1) : e === t && (b !== null && (v = e), !0);
	}
	function ee(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function C(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var w = Object.assign, te = Symbol.for("react.element"), ne = Symbol.for("react.transitional.element"), T = Symbol.for("react.portal"), re = Symbol.for("react.fragment"), ie = Symbol.for("react.strict_mode"), ae = Symbol.for("react.profiler"), oe = Symbol.for("react.consumer"), se = Symbol.for("react.context"), ce = Symbol.for("react.forward_ref"), le = Symbol.for("react.suspense"), ue = Symbol.for("react.suspense_list"), de = Symbol.for("react.memo"), fe = Symbol.for("react.lazy"), pe = Symbol.for("react.activity"), me = Symbol.for("react.legacy_hidden"), he = Symbol.for("react.memo_cache_sentinel"), ge = Symbol.for("react.view_transition"), _e = Symbol.for("react.recoverable"), ve = Symbol.iterator;
	function ye(e) {
		return typeof e != "object" || !e ? null : typeof (e = ve && e[ve] || e["@@iterator"]) == "function" ? e : null;
	}
	var be = Symbol.for("react.client.reference");
	function xe(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === be ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case re: return "Fragment";
			case ae: return "Profiler";
			case ie: return "StrictMode";
			case le: return "Suspense";
			case ue: return "SuspenseList";
			case pe: return "Activity";
			case ge: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case T: return "Portal";
			case se: return e.displayName || "Context";
			case oe: return (e._context.displayName || "Context") + ".Consumer";
			case ce:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
			case de: return (t = e.displayName || null) === null ? xe(e.type) || "Memo" : t;
			case fe:
				t = e._payload, e = e._init;
				try {
					return xe(e(t));
				} catch {}
		}
		return null;
	}
	var Se = Array.isArray, E = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, D = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ce = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, we = [], Te = -1;
	function Ee(e) {
		return { current: e };
	}
	function et(e) {
		0 > Te || (e.current = we[Te], we[Te] = null, Te--);
	}
	function O(e, t) {
		Te++, we[Te] = e.current, e.current = t;
	}
	var tt = Ee(null), nt = Ee(null), rt = Ee(null), it = Ee(null);
	function at(e, t) {
		switch (O(rt, t), O(nt, e), O(tt, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? g6(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = g6(t), e = _6(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		et(tt), O(tt, e);
	}
	function ot() {
		et(tt), et(nt), et(rt);
	}
	function st(e) {
		var t = e.memoizedState;
		t !== null && (Cx._currentValue = t.memoizedState, O(it, e)), t = tt.current;
		var n = _6(t, e.type);
		t !== n && (O(nt, e), O(tt, n));
	}
	function ct(e) {
		nt.current === e && (et(tt), et(nt)), it.current === e && (et(it), Cx._currentValue = Ce);
	}
	var lt, ut;
	function dt(e) {
		if (lt === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			lt = t && t[1] || "", ut = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + lt + e + ut;
	}
	var ft = !1;
	function pt(e, t) {
		if (!e || ft) return "";
		ft = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			ft = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? dt(n) : "";
	}
	function mt(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return dt(e.type);
			case 16: return dt("Lazy");
			case 13: return e.child !== t && t !== null ? dt("Suspense Fallback") : dt("Suspense");
			case 19: return dt("SuspenseList");
			case 0:
			case 15: return pt(e.type, !1);
			case 11: return pt(e.type.render, !1);
			case 1: return pt(e.type, !0);
			case 31: return dt("Activity");
			case 30: return dt("ViewTransition");
			default: return "";
		}
	}
	function ht(e) {
		try {
			var t = "", n = null;
			do
				t += mt(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var gt = Object.prototype.hasOwnProperty, _t = t.unstable_scheduleCallback, vt = t.unstable_cancelCallback, yt = t.unstable_shouldYield, bt = t.unstable_requestPaint, k = t.unstable_now, xt = t.unstable_getCurrentPriorityLevel, St = t.unstable_ImmediatePriority, Ct = t.unstable_UserBlockingPriority, wt = t.unstable_NormalPriority, Tt = t.unstable_LowPriority, Et = t.unstable_IdlePriority, en = t.log, tn = t.unstable_setDisableYieldValue, nn = null, rn = null;
	function an(e) {
		if (typeof en == "function" && tn(e), rn && typeof rn.setStrictMode == "function") try {
			rn.setStrictMode(nn, e);
		} catch {}
	}
	var on = Math.clz32 ? Math.clz32 : function(e) {
		return (e >>>= 0) == 0 ? 32 : 31 - (sn(e) / cn | 0) | 0;
	}, sn = Math.log, cn = Math.LN2, ln = 256, un = 262144, dn = 4194304;
	function fn(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function pn(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a) === 0 ? o === 0 ? n || (n = r & ~e) !== 0 && (i = fn(n)) : i = fn(o) : i = fn(s) : (r = s & ~a) === 0 ? (o &= s) === 0 ? n || (n = s & ~e) !== 0 && (i = fn(n)) : i = fn(o) : i = fn(r), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function mn(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function hn(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - on(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function gn(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function _n() {
		var e = dn;
		return !((dn <<= 1) & 62914560) && (dn = 4194304), e;
	}
	function vn(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function yn(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function bn(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - on(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function xn(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - on(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function Sn(e, t) {
		var n = t & -t;
		return ((n = n & 42 ? 1 : Cn(n)) & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function Cn(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function wn(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function Tn() {
		var e = D.p;
		return e === 0 ? (e = window.event) === void 0 ? 32 : u5(e.type) : e;
	}
	function En(e, t) {
		var n = D.p;
		try {
			return D.p = e, t();
		} finally {
			D.p = n;
		}
	}
	var er = Math.random().toString(36).slice(2), tr = "__reactFiber$" + er, nr = "__reactProps$" + er, rr = "__reactContainer$" + er, ir = "__reactEvents$" + er, ar = "__reactListeners$" + er, or = "__reactHandles$" + er, sr = "__reactResources$" + er, cr = "__reactMarker$" + er, lr = "__reactLoad$" + er;
	function ur(e) {
		delete e[tr], delete e[nr], delete e[ar], delete e[or];
	}
	function dr(e) {
		var t;
		if (t = e[tr]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[rr] || n[tr]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = m8(e); e !== null;) {
					if (n = e[tr]) return n;
					e = m8(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function fr(e) {
		if (e = e[tr] || e[rr]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function pr(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function mr(e) {
		var t = e[sr];
		return t ||= e[sr] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		};
	}
	function hr(e) {
		e[cr] = !0;
	}
	function gr(e) {
		e[lr] = void 0;
	}
	var _r = /* @__PURE__ */ new Set(), vr = {};
	function yr(e, t) {
		br(e, t), br(e + "Capture", t);
	}
	function br(e, t) {
		for (vr[e] = t, e = 0; e < t.length; e++) _r.add(t[e]);
	}
	var xr = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Sr = {}, Cr = {}, A = !1;
	function wr() {
		var e = A;
		return A = !1, e;
	}
	function Tr(e, t, n) {
		if (gt.call(Cr, t) || !gt.call(Sr, t) && (xr.test(t) ? Cr[t] = !0 : (Sr[t] = !0, 0))) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function Er(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function ei(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function ti(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function ni(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function ri(e) {
		if (!e._valueTracker) {
			var t = ni(e) ? "checked" : "value";
			e._valueTracker = function(e, t, n) {
				var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
				if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
					var i = r.get, a = r.set;
					return Object.defineProperty(e, t, {
						configurable: !0,
						get: function() {
							return i.call(this);
						},
						set: function(e) {
							n = "" + e, a.call(this, e);
						}
					}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
						getValue: function() {
							return n;
						},
						setValue: function(e) {
							n = "" + e;
						},
						stopTracking: function() {
							e._valueTracker = null, delete e[t];
						}
					};
				}
			}(e, t, "" + e[t]);
		}
	}
	function ii(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = ni(e) ? e.checked ? "true" : "false" : e.value), (e = r) !== n && (t.setValue(e), !0);
	}
	var ai = /[\n"\\]/g;
	function oi(e) {
		return e.replace(ai, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function si(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + ti(t)) : e.value !== "" + ti(t) && (e.value = "" + ti(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : li(e, ti(n)) : o === "number" && e.value == t ? li(e, ti(e.value)) : li(e, ti(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + ti(s) : e.removeAttribute("name");
	}
	function ci(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				ri(e);
				return;
			}
			n = n == null ? "" : "" + ti(n), t = t == null ? n : "" + ti(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), ri(e);
	}
	function li(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function ui(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + ti(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function di(e, t, n) {
		t != null && ((t = "" + ti(t)) !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + ti(n);
	}
	function fi(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (Se(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			t = n ??= "";
		}
		n = ti(t), e.defaultValue = n, (r = e.textContent) === n && r !== "" && r !== null && (e.value = r), ri(e);
	}
	function pi(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var mi = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function hi(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || mi.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function gi(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", A = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (hi(e, a, r), A = !0);
		} else for (var o in t) t.hasOwnProperty(o) && hi(e, o, t[o]);
	}
	function _i(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var vi = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), yi = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function bi(e) {
		return yi.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function xi() {}
	var Si = null;
	function Ci(e) {
		return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var wi = null, Ti = null;
	function Ei(e) {
		var t = fr(e);
		if (t && (e = t.stateNode)) {
			var n = e[nr] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (si(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + oi("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[nr] || null;
								if (!a) throw Error(i(90));
								si(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) (r = n[t]).form === e.form && ii(r);
					}
					break;
				case "textarea":
					di(e, n.value, n.defaultValue);
					break;
				case "select": (t = n.value) != null && ui(e, !!n.multiple, t, !1);
			}
		}
	}
	var ea = !1;
	function ta(e, t, n) {
		if (ea) return e(t, n);
		ea = !0;
		try {
			return e(t);
		} finally {
			if (ea = !1, (wi !== null || Ti !== null) && (T2(), wi && (t = wi, e = Ti, Ti = wi = null, Ei(t), e))) for (t = 0; t < e.length; t++) Ei(e[t]);
		}
	}
	function na(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[nr] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var ra = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, ia = !1;
	if (ra) try {
		var aa = {};
		Object.defineProperty(aa, "passive", { get: function() {
			ia = !0;
		} }), window.addEventListener("test", aa, aa), window.removeEventListener("test", aa, aa);
	} catch {
		ia = !1;
	}
	var oa = null, sa = null, ca = null;
	function la() {
		if (ca) return ca;
		var e, t = sa, n = t.length, r, i = "value" in oa ? oa.value : oa.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return ca = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function ua(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode) === 0 && t === 13 && (e = 13) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function da() {
		return !0;
	}
	function fa() {
		return !1;
	}
	function pa(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? da : fa, this.isPropagationStopped = fa, this;
		}
		return w(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = da);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = da);
			},
			persist: function() {},
			isPersistent: da
		}), t;
	}
	var ma = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, ha = pa(ma), ga = w({}, ma, {
		view: 0,
		detail: 0
	}), _a = pa(ga), va, ya, ba, xa = w({}, ga, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: ao,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== ba && (ba && e.type === "mousemove" ? (va = e.screenX - ba.screenX, ya = e.screenY - ba.screenY) : ya = va = 0, ba = e), va);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : ya;
		}
	}), Sa = pa(xa), Ca = pa(w({}, xa, { dataTransfer: 0 })), wa = pa(w({}, ga, { relatedTarget: 0 })), Ta = pa(w({}, ma, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Ea = pa(w({}, ma, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), eo = pa(w({}, ma, { data: 0 })), to = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, no = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, ro = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function io(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = ro[e]) ? !!t[e] : !1;
	}
	function ao() {
		return io;
	}
	var oo = pa(w({}, ga, {
		key: function(e) {
			if (e.key) {
				var t = to[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = ua(e)) === 13 ? "Enter" : String.fromCharCode(e) : e.type === "keydown" || e.type === "keyup" ? no[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: ao,
		charCode: function(e) {
			return e.type === "keypress" ? ua(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? ua(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), so = pa(w({}, xa, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), co = pa(w({}, ma, { submitter: 0 })), lo = pa(w({}, ga, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: ao
	})), uo = pa(w({}, ma, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), fo = pa(w({}, xa, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), j = pa(w({}, ma, {
		newState: 0,
		oldState: 0,
		source: 0
	})), po = [
		9,
		13,
		27,
		32
	], mo = ra && "CompositionEvent" in window, ho = null;
	ra && "documentMode" in document && (ho = document.documentMode);
	var go = ra && "TextEvent" in window && !ho, _o = ra && (!mo || ho && 8 < ho && 11 >= ho), vo = " ", yo = !1;
	function bo(e, t) {
		switch (e) {
			case "keyup": return po.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function xo(e) {
		return typeof (e = e.detail) == "object" && "data" in e ? e.data : null;
	}
	var So = !1, Co = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function wo(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!Co[e.type] : t === "textarea";
	}
	function M(e, t, n, r) {
		wi ? Ti ? Ti.push(r) : Ti = [r] : wi = r, t = t6(t, "onChange"), 0 < t.length && (n = new ha("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var To = null, Eo = null;
	function es(e) {
		x3(e, 0);
	}
	function ts(e) {
		if (ii(pr(e))) return e;
	}
	function ns(e, t) {
		if (e === "change") return t;
	}
	var rs = !1;
	if (ra) {
		var is;
		if (ra) {
			var as = "oninput" in document;
			if (!as) {
				var os = document.createElement("div");
				os.setAttribute("oninput", "return;"), as = typeof os.oninput == "function";
			}
			is = as;
		} else is = !1;
		rs = is && (!document.documentMode || 9 < document.documentMode);
	}
	function ss() {
		To && (To.detachEvent("onpropertychange", N), Eo = To = null);
	}
	function N(e) {
		if (e.propertyName === "value" && ts(Eo)) {
			var t = [];
			M(t, Eo, e, Ci(e)), ta(es, t);
		}
	}
	function cs(e, t, n) {
		e === "focusin" ? (ss(), To = t, Eo = n, To.attachEvent("onpropertychange", N)) : e === "focusout" && ss();
	}
	function ls(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return ts(Eo);
	}
	function us(e, t) {
		if (e === "click") return ts(t);
	}
	function ds(e, t) {
		if (e === "input" || e === "change") return ts(t);
	}
	var fs = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	};
	function ps(e, t) {
		if (fs(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!gt.call(t, i) || !fs(e[i], t[i])) return !1;
		}
		return !0;
	}
	function ms(e) {
		if ((e ||= typeof document < "u" ? document : void 0) === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function hs(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function gs(e, t) {
		var n = hs(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = hs(n);
		}
	}
	function _s(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? _s(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function vs(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = ms(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = ms(e.document);
		}
		return t;
	}
	function ys(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var bs = ra && "documentMode" in document && 11 >= document.documentMode, xs = null, Ss = null, Cs = null, ws = !1;
	function Ts(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		ws || xs == null || xs !== ms(r) || (r = xs, "selectionStart" in r && ys(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Cs && ps(Cs, r) || (Cs = r, r = t6(Ss, "onSelect"), 0 < r.length && (t = new ha("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = xs)));
	}
	function Es(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var ec = {
		animationend: Es("Animation", "AnimationEnd"),
		animationiteration: Es("Animation", "AnimationIteration"),
		animationstart: Es("Animation", "AnimationStart"),
		transitionrun: Es("Transition", "TransitionRun"),
		transitionstart: Es("Transition", "TransitionStart"),
		transitioncancel: Es("Transition", "TransitionCancel"),
		transitionend: Es("Transition", "TransitionEnd")
	}, tc = {}, nc = {};
	ra && (nc = document.createElement("div").style, "AnimationEvent" in window || (delete ec.animationend.animation, delete ec.animationiteration.animation, delete ec.animationstart.animation), "TransitionEvent" in window || delete ec.transitionend.transition);
	function rc(e) {
		if (tc[e]) return tc[e];
		if (!ec[e]) return e;
		var t = ec[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in nc) return tc[e] = t[n];
		return e;
	}
	var ic = rc("animationend"), ac = rc("animationiteration"), oc = rc("animationstart"), sc = rc("transitionrun"), cc = rc("transitionstart"), lc = rc("transitioncancel"), uc = rc("transitionend"), dc = /* @__PURE__ */ new Map(), fc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	fc.push("scrollEnd");
	function pc(e, t) {
		dc.set(e, t), yr(t, [e]);
	}
	var mc = 0;
	function hc(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = o2.identifierPrefix;
		var n = mc++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function gc(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = m2;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function _c(e, t) {
		return e = gc(e), (t = gc(t)) == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var vc = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, yc = [], bc = 0, xc = 0;
	function Sc() {
		for (var e = bc, t = xc = bc = 0; t < e;) {
			var n = yc[t];
			yc[t++] = null;
			var r = yc[t];
			yc[t++] = null;
			var i = yc[t];
			yc[t++] = null;
			var a = yc[t];
			if (yc[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && Ec(n, i, a);
		}
	}
	function Cc(e, t, n, r) {
		yc[bc++] = e, yc[bc++] = t, yc[bc++] = n, yc[bc++] = r, xc |= r, e.lanes |= r, (e = e.alternate) !== null && (e.lanes |= r);
	}
	function wc(e, t, n, r) {
		return Cc(e, t, n, r), el(e);
	}
	function Tc(e, t) {
		return Cc(e, null, null, t), el(e);
	}
	function Ec(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, (r = a.alternate) !== null && (r.childLanes |= n), a.tag === 22 && ((e = a.stateNode) === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - on(n), e = a.hiddenUpdates, (r = e[i]) === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function el(e) {
		if (50 < h2) throw h2 = 0, g2 = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var tl = {};
	function nl(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function rl(e, t, n, r) {
		return new nl(e, t, n, r);
	}
	function il(e) {
		return !(!(e = e.prototype) || !e.isReactComponent);
	}
	function al(e, t) {
		var n = e.alternate;
		return n === null ? (n = rl(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function ol(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function sl(e, t, n, r, a, o) {
		var s = 0;
		if (typeof (r = e) == "function") il(r) && (s = 1);
		else if (typeof r == "string") s = function(e, t, n) {
			if (n === 1 || t.itemProp != null) return !1;
			switch (e) {
				case "meta":
				case "title": return !0;
				case "style":
					if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
					return !0;
				case "link":
					if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
					return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
				case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
			}
			return !1;
		}(e, n, tt.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case pe: return e = rl(31, n, t, a), e.elementType = pe, e.lanes = o, e;
			case re: return cl(n.children, a, o, t);
			case ie:
				s = 8, a |= 24;
				break;
			case ae: return e = rl(12, n, t, a | 2), e.elementType = ae, e.lanes = o, e;
			case le: return e = rl(13, n, t, a), e.elementType = le, e.lanes = o, e;
			case ue: return e = rl(19, n, t, a), e.elementType = ue, e.lanes = o, e;
			case me:
			case ge: return e = a | 32, e = rl(30, n, t, e), e.elementType = ge, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case se:
						s = 10;
						break e;
					case oe:
						s = 9;
						break e;
					case ce:
						s = 11;
						break e;
					case de:
						s = 14;
						break e;
					case fe:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = rl(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function cl(e, t, n, r) {
		return e = rl(7, e, r, t), e.lanes = n, e;
	}
	function ll(e, t, n) {
		return e = rl(6, e, null, t), e.lanes = n, e;
	}
	function ul(e) {
		var t = rl(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function dl(e, t, n) {
		return t = rl(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var fl = /* @__PURE__ */ new WeakMap();
	function pl(e, t) {
		if (typeof e == "object" && e) {
			var n = fl.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: ht(t)
			}, fl.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: ht(t)
		};
	}
	var ml = [], hl = 0, gl = null, _l = 0, vl = [], yl = 0, bl = null, xl = 1, Sl = "";
	function P(e, t) {
		ml[hl++] = _l, ml[hl++] = gl, gl = e, _l = t;
	}
	function Cl(e, t, n) {
		vl[yl++] = xl, vl[yl++] = Sl, vl[yl++] = bl, bl = e;
		var r = xl;
		e = Sl;
		var i = 32 - on(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - on(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, xl = 1 << 32 - on(t) + i | n << i | r, Sl = a + e;
		} else xl = 1 << a | n << i | r, Sl = e;
	}
	function wl(e) {
		e.return !== null && (P(e, 1), Cl(e, 1, 0));
	}
	function Tl(e) {
		for (; e === gl;) gl = ml[--hl], ml[hl] = null, _l = ml[--hl], ml[hl] = null;
		for (; e === bl;) bl = vl[--yl], vl[yl] = null, Sl = vl[--yl], vl[yl] = null, xl = vl[--yl], vl[yl] = null;
	}
	function El(e, t) {
		vl[yl++] = xl, vl[yl++] = Sl, vl[yl++] = bl, xl = t.id, Sl = t.overflow, bl = e;
	}
	var eu = null, F = null, I = !1, tu = null, nu = !1, ru = Error(i(519));
	function iu(e) {
		throw uu(pl(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), ru;
	}
	function au(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[tr] = e, t[nr] = r, n) {
			case "dialog":
				Q("cancel", t), Q("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Q("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < y3.length; n++) Q(y3[n], t);
				break;
			case "source":
				Q("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Q("error", t), Q("load", t);
				break;
			case "details":
				Q("toggle", t);
				break;
			case "input":
				Q("invalid", t), ci(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), fi(t, r.value, r.defaultValue, r.children);
		}
		typeof (n = r.children) != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || s6(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = xi), t = !0) : t = !1, t || iu(e, !0);
	}
	function ou(e) {
		for (eu = e.return; eu;) switch (eu.tag) {
			case 5:
			case 31:
			case 13:
				nu = !1;
				return;
			case 27:
			case 3:
				nu = !0;
				return;
			default: eu = eu.return;
		}
	}
	function su(e) {
		if (e !== eu) return !1;
		if (!I) return ou(e), I = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || y6(e.type, e.memoizedProps)), n = !n), n && F && iu(e), ou(e), t === 13) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			F = p8(e);
		} else if (t === 31) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			F = p8(e);
		} else t === 27 ? (t = F, eb(e.type) ? (e = f8, f8 = null, F = e) : F = t) : F = eu ? d8(e.stateNode.nextSibling) : null;
		return !0;
	}
	function cu() {
		F = eu = null, I = !1;
	}
	function lu() {
		var e = tu;
		return e !== null && (Ey === null ? Ey = e : Ey.push.apply(Ey, e), tu = null), e;
	}
	function uu(e) {
		tu === null ? tu = [e] : tu.push(e);
	}
	var du = Ee(null), fu = null, pu = null;
	function mu(e, t, n) {
		O(du, t._currentValue), t._currentValue = n;
	}
	function hu(e) {
		e._currentValue = du.current, et(du);
	}
	function gu(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function _u(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				e: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, (c = o.alternate) !== null && (c.lanes |= n), gu(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if ((s = a.return) === null) throw Error(i(341));
				s.lanes |= n, (o = s.alternate) !== null && (o.lanes |= n), gu(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, (s = a.alternate) !== null && (s.lanes |= n), gu(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if ((a = s.sibling) !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function vu(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if ((s = s.memoizedProps) !== null) {
					var c = a.type;
					fs(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === it.current) {
				if ((s = a.alternate) === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [Cx] : e.push(Cx));
			}
			a = a.return;
		}
		return e !== null && _u(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function yu(e) {
		for (e = e.firstContext; e !== null;) {
			if (!fs(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function bu(e) {
		fu = e, pu = null, (e = e.dependencies) !== null && (e.firstContext = null);
	}
	function xu(e) {
		return Cu(fu, e);
	}
	function Su(e, t) {
		return fu === null && bu(e), Cu(e, t);
	}
	function Cu(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, pu === null) {
			if (e === null) throw Error(i(308));
			pu = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else pu = pu.next = t;
		return n;
	}
	var wu = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, Tu = t.unstable_scheduleCallback, Eu = t.unstable_NormalPriority, L = {
		$$typeof: se,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function ed() {
		return {
			controller: new wu(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function td(e) {
		e.refCount--, e.refCount === 0 && Tu(Eu, function() {
			e.controller.abort();
		});
	}
	function nd(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var rd = null, id = null, ad = 0, od = 0, sd = null;
	function cd() {
		if (--ad === 0 && (rd = null, id !== null)) {
			sd !== null && (sd.status = "fulfilled");
			var e = id;
			id = null, od = 0, sd = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function ld(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var ud = E.S;
	E.S = function(e, t) {
		if (n2 = k(), typeof t == "object" && t && typeof t.then == "function" && function(e, t) {
			if (id === null) {
				var n = id = [];
				ad = 0, od = h3(), sd = {
					status: "pending",
					value: void 0,
					then: function(e) {
						n.push(e);
					}
				};
			}
			return ad++, t.then(cd, cd), t;
		}(e, t), rd !== null) for (var n = n3; n !== null;) nd(n, rd), n = n.next;
		if ((n = e.types) !== null) {
			for (var r = n3; r !== null;) nd(r, n), r = r.next;
			if (od !== 0) {
				(r = rd) === null && (r = rd = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		ud !== null && ud(e, t);
	};
	var dd = Ee(null);
	function fd() {
		var e = dd.current;
		return e === null ? G.pooledCache : e;
	}
	function pd(e, t) {
		t === null ? O(dd, dd.current) : O(dd, t.pool);
	}
	function md() {
		var e = fd();
		return e === null ? null : {
			parent: L._currentValue,
			pool: e
		};
	}
	var hd = Error(i(460)), gd = Error(i(474)), _d = Error(i(542)), vd = { then: function() {} };
	function yd(e) {
		return (e = e.status) === "fulfilled" || e === "rejected";
	}
	function bd(e, t, n) {
		switch ((n = e[n]) === void 0 ? e.push(t) : n !== t && (t.then(xi, xi), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, wd(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(xi, xi);
				else {
					if ((e = G) !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, wd(e), e;
				}
				throw Sd = t, hd;
		}
	}
	function xd(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (Sd = e, hd) : e;
		}
	}
	var Sd = null;
	function Cd() {
		if (Sd === null) throw Error(i(459));
		var e = Sd;
		return Sd = null, e;
	}
	function wd(e) {
		if (e === hd || e === _d) throw Error(i(483));
	}
	var Td = null, Ed = 0;
	function ef(e) {
		var t = Ed;
		return Ed += 1, Td === null && (Td = []), bd(Td, e, t);
	}
	function tf(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function nf(e, t) {
		throw t.$$typeof === te ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function rf(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = al(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate) === null ? (t.flags |= 0x8000002, n) : (r = r.index) < n ? (t.flags |= 2, n) : r : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t = t === null || t.tag !== 6 ? ll(n, e.mode, r) : a(t, n), t.return = e, t;
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === re ? (e = d(e, t, n.props.children, r, n.key), tf(e, n), e) : (t = t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === fe && xd(i) === t.type) ? a(t, n.props) : sl(n.type, n.key, n.props, null, e.mode, r), tf(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t = t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? dl(n, e.mode, r) : a(t, n.children || []), t.return = e, t;
		}
		function d(e, t, n, r, i) {
			return t = t === null || t.tag !== 7 ? cl(n, e.mode, r, i) : a(t, n), t.return = e, t;
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = ll("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case ne: return n = sl(t.type, t.key, t.props, null, e.mode, n), tf(n, t), n.return = e, n;
					case T: return t = dl(t, e.mode, n), t.return = e, t;
					case fe: return t = xd(t), f(e, t, n);
				}
				if (Se(t) || ye(t)) return t = cl(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, ef(t), n);
				if (t.$$typeof === se) return f(e, Su(e, t), n);
				nf(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case ne: return n.key === i ? l(e, t, n, r) : null;
					case T: return n.key === i ? u(e, t, n, r) : null;
					case fe: return n = xd(n), p(e, t, n, r);
				}
				if (Se(n) || ye(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, ef(n), r);
				if (n.$$typeof === se) return p(e, t, Su(e, n), r);
				nf(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case ne: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case T: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case fe: return r = xd(r), m(e, t, n, r, i);
				}
				if (Se(r) || ye(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, ef(r), i);
				if (r.$$typeof === se) return m(e, t, n, Su(t, r), i);
				nf(t, r);
			}
			return null;
		}
		function h(c, l, u, d) {
			if (typeof u == "object" && u && u.type === re && u.key === null && u.props.ref === void 0 && (u = u.props.children), typeof u == "object" && u) {
				switch (u.$$typeof) {
					case ne:
						e: {
							for (var g = u.key; l !== null;) {
								if (l.key === g) {
									if ((g = u.type) === re) {
										if (l.tag === 7) {
											n(c, l.sibling), d = a(l, u.props.children), tf(d, u), d.return = c, c = d;
											break e;
										}
									} else if (l.elementType === g || typeof g == "object" && g && g.$$typeof === fe && xd(g) === l.type) {
										n(c, l.sibling), d = a(l, u.props), tf(d, u), d.return = c, c = d;
										break e;
									}
									n(c, l);
									break;
								}
								t(c, l), l = l.sibling;
							}
							d = u.type === re ? cl(u.props.children, c.mode, d, u.key) : sl(u.type, u.key, u.props, null, c.mode, d), tf(d, u), d.return = c, c = d;
						}
						return s(c);
					case T:
						e: {
							for (g = u.key; l !== null;) {
								if (l.key === g) {
									if (l.tag === 4 && l.stateNode.containerInfo === u.containerInfo && l.stateNode.implementation === u.implementation) {
										n(c, l.sibling), d = a(l, u.children || []), d.return = c, c = d;
										break e;
									}
									n(c, l);
									break;
								}
								t(c, l), l = l.sibling;
							}
							d = dl(u, c.mode, d), d.return = c, c = d;
						}
						return s(c);
					case fe: return u = xd(u), h(c, l, u, d);
				}
				if (Se(u)) return function(i, a, s, c) {
					for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
						d.index > h ? (g = d, d = null) : g = d.sibling;
						var _ = p(i, d, s[h], c);
						if (_ === null) {
							d === null && (d = g);
							break;
						}
						e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
					}
					if (h === s.length) return n(i, d), I && P(i, h), l;
					if (d === null) {
						for (; h < s.length; h++) (d = f(i, s[h], c)) !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
						return I && P(i, h), l;
					}
					for (d = r(d); h < s.length; h++) (g = m(d, i, h, s[h], c)) !== null && (e && (_ = g.alternate) !== null && d.delete(_.key === null ? h : _.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
					return e && d.forEach(function(e) {
						return t(i, e);
					}), I && P(i, h), l;
				}(c, l, u, d);
				if (ye(u)) {
					if (typeof (g = ye(u)) != "function") throw Error(i(150));
					return u = g.call(u), function(a, s, c, l) {
						if (c == null) throw Error(i(151));
						for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
							h.index > g ? (_ = h, h = null) : _ = h.sibling;
							var y = p(a, h, v.value, l);
							if (y === null) {
								h === null && (h = _);
								break;
							}
							e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
						}
						if (v.done) return n(a, h), I && P(a, g), u;
						if (h === null) {
							for (; !v.done; g++, v = c.next()) (v = f(a, v.value, l)) !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
							return I && P(a, g), u;
						}
						for (h = r(h); !v.done; g++, v = c.next()) (v = m(h, a, g, v.value, l)) !== null && (e && (_ = v.alternate) !== null && h.delete(_.key === null ? g : _.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
						return e && h.forEach(function(e) {
							return t(a, e);
						}), I && P(a, g), u;
					}(c, l, u, d);
				}
				if (typeof u.then == "function") return h(c, l, ef(u), d);
				if (u.$$typeof === se) return h(c, l, Su(c, u), d);
				nf(c, u);
			}
			return typeof u == "string" && u !== "" || typeof u == "number" || typeof u == "bigint" ? (u = "" + u, l !== null && l.tag === 6 ? (n(c, l.sibling), d = a(l, u)) : (n(c, l), d = ll(u, c.mode, d)), d.return = c, c = d, s(c)) : n(c, l);
		}
		return function(e, t, n, r) {
			try {
				Ed = 0;
				var i = h(e, t, n, r);
				return Td = null, i;
			} catch (t) {
				if (t === hd || t === _d) throw t;
				var a = rl(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var af = rf(!0), of = rf(!1), sf = !1;
	function cf(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function lf(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function uf(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function df(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, W & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = el(e), Ec(e, null, n), t;
		}
		return Cc(e, r, t, n), el(e);
	}
	function ff(e, t, n) {
		if ((t = t.updateQueue) !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, xn(e, n);
		}
	}
	function pf(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if ((n = n.firstBaseUpdate) !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else (e = n.lastBaseUpdate) === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var mf = !1;
	function hf() {
		if (mf) {
			var e = sd;
			if (e !== null) throw e;
		}
	}
	function gf(e, t, n, r) {
		mf = !1;
		var i = e.updateQueue;
		sf = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, (s = u.lastBaseUpdate) !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (q & f) === f : (r & f) === f) {
					f !== 0 && f === od && (mf = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (typeof (m = h.payload) == "function") {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, (f = typeof m == "function" ? m.call(g, d, f) : m) == null) break e;
								d = w({}, d, f);
								break e;
							case 2: sf = !0;
						}
					}
					(f = s.callback) !== null && (e.flags |= 64, p && (e.flags |= 8192), (p = i.callbacks) === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if ((s = s.next) === null) {
					if ((s = i.shared.pending) === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), by |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function _f(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function vf(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) _f(n[e], t);
	}
	var yf = Ee(null), bf = Ee(0);
	function xf(e, t) {
		e = yy, O(bf, e), O(yf, t), yy = e | t.baseLanes;
	}
	function Sf() {
		O(bf, yy), O(yf, yf.current);
	}
	function Cf() {
		yy = bf.current, et(yf), et(bf);
	}
	var wf = Ee(null), Tf = null;
	function Ef(e) {
		var t = e.alternate;
		O(ip, ip.current & 1), O(wf, e), Tf === null && (t === null || yf.current !== null || t.memoizedState !== null) && (Tf = e);
	}
	function ep(e) {
		O(ip, ip.current), O(wf, e), Tf === null && (Tf = e);
	}
	function tp(e) {
		e.tag === 22 ? (O(ip, ip.current), O(wf, e), Tf === null && (Tf = e)) : np();
	}
	function np() {
		O(ip, ip.current), O(wf, wf.current);
	}
	function rp(e) {
		et(wf), Tf === e && (Tf = null), et(ip);
	}
	var ip = Ee(0);
	function ap(e, t) {
		O(wf, wf.current), O(ip, t);
	}
	function op(e) {
		et(ip), et(wf), Tf === e && (Tf = null);
	}
	function sp(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && ((n = n.dehydrated) === null || c8(n) || l8(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var cp = 0, R = null, z = null, lp = null, up = !1, dp = !1, fp = !1, pp = 0, mp = 0, hp = null, gp = 0;
	function B() {
		throw Error(i(321));
	}
	function _p(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!fs(e[n], t[n])) return !1;
		return !0;
	}
	function vp(e, t, n, r, i, a) {
		return cp = a, R = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, E.H = e === null || e.memoizedState === null ? sg : cg, fp = !1, a = n(r, i), fp = !1, dp && (a = bp(t, n, r, i)), yp(e), a;
	}
	function yp(e) {
		E.H = og;
		var t = z !== null && z.next !== null;
		if (cp = 0, lp = z = R = null, up = !1, mp = 0, hp = null, t) throw Error(i(300));
		e === null || Tg || (e = e.dependencies) !== null && yu(e) && (Tg = !0);
	}
	function bp(e, t, n, r) {
		R = e;
		var a = 0;
		do {
			if (dp && (hp = null), mp = 0, dp = !1, 25 <= a) throw Error(i(301));
			if (a += 1, lp = z = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			E.H = lg, o = t(n, r);
		} while (dp);
		return o;
	}
	function xp() {
		var e = E.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? tm(t) : t, e = e.useState()[0], (z === null ? null : z.memoizedState) !== e && (R.flags |= 1024), t;
	}
	function Sp() {
		var e = pp !== 0;
		return pp = 0, e;
	}
	function Cp(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function wp(e) {
		if (up) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			up = !1;
		}
		cp = 0, lp = z = R = null, dp = !1, mp = pp = 0, hp = null;
	}
	function Tp() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return lp === null ? R.memoizedState = lp = e : lp = lp.next = e, lp;
	}
	function Ep() {
		if (z === null) {
			var e = R.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = z.next;
		var t = lp === null ? R.memoizedState : lp.next;
		if (t !== null) lp = t, z = e;
		else {
			if (e === null) throw R.alternate === null ? Error(i(467)) : Error(i(310));
			z = e, e = {
				memoizedState: z.memoizedState,
				baseState: z.baseState,
				baseQueue: z.baseQueue,
				queue: z.queue,
				next: null
			}, lp === null ? R.memoizedState = lp = e : lp = lp.next = e;
		}
		return lp;
	}
	function em() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function tm(e) {
		var t = mp;
		return mp += 1, hp === null && (hp = []), e = bd(hp, e, t), t = R, (lp === null ? t.memoizedState : lp.next) === null && (t = t.alternate, E.H = t === null || t.memoizedState === null ? sg : cg), e;
	}
	function nm(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return tm(e);
			if (e.$$typeof === _e) return;
			if (e.$$typeof === se) return xu(e);
		}
		throw Error(i(438, String(e)));
	}
	function rm(e) {
		var t = null, n = R.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = R.alternate;
			r !== null && (r = r.updateQueue) !== null && (r = r.memoCache) != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			});
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = em(), R.updateQueue = n), n.memoCache = t, (n = t.data[t.index]) === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = he;
		return t.index++, n;
	}
	function im(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function am(e) {
		return om(Ep(), z, e);
	}
	function om(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (cp & f) === f : (q & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === od && (d = !0);
					else if ((cp & p) === p) {
						u = u.next, p === od && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, R.lanes |= p, by |= p;
					f = u.action, fp && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, R.lanes |= f, by |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !fs(o, e.memoizedState) && (Tg = !0, d && (n = sd) !== null)) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function sm(e) {
		var t = Ep(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			fs(o, t.memoizedState) || (Tg = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function cm(e, t, n) {
		var r = R, a = Ep(), o = I;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !fs((z || a).memoizedState, n);
		if (s && (a.memoizedState = n, Tg = !0), a = a.queue, oh(dm.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || lp !== null && !!(lp.memoizedState.tag & 1), th(e ? 9 : 8, { destroy: void 0 }, um.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, G === null) throw Error(i(349));
			o || cp & 127 || lm(r, t, n);
		}
		return n;
	}
	function lm(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, (t = R.updateQueue) === null ? (t = em(), R.updateQueue = t, t.stores = [e]) : (n = t.stores) === null ? t.stores = [e] : n.push(e);
	}
	function um(e, t, n, r) {
		t.value = n, t.getSnapshot = r, fm(t) && pm(e);
	}
	function dm(e, t, n) {
		return n(function() {
			fm(t) && pm(e);
		});
	}
	function fm(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !fs(e, n);
		} catch {
			return !0;
		}
	}
	function pm(e) {
		var t = Tc(e, 2);
		t !== null && b2(t, e, 2);
	}
	function mm(e) {
		var t = Tp();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), fp) {
				an(!0);
				try {
					n();
				} finally {
					an(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: im,
			lastRenderedState: e
		}, t;
	}
	function hm(e, t, n, r) {
		return e.baseState = n, om(e, z, typeof r == "function" ? r : im);
	}
	function gm(e, t, n, r, a) {
		if (rg(e)) throw Error(i(485));
		if ((e = t.action) !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			E.T === null ? o.isTransition = !1 : n(!0), r(o), (n = t.pending) === null ? (o.next = t.pending = o, _m(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function _m(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = E.T, o = {};
			o.types = a === null ? null : a.types, E.T = o;
			try {
				var s = n(i, r), c = E.S;
				c !== null && c(o, s), vm(e, t, s);
			} catch (n) {
				bm(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), E.T = a;
			}
		} else try {
			a = n(i, r), vm(e, t, a);
		} catch (n) {
			bm(e, t, n);
		}
	}
	function vm(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			ym(e, t, n);
		}, function(n) {
			return bm(e, t, n);
		}) : ym(e, t, n);
	}
	function ym(e, t, n) {
		t.status = "fulfilled", t.value = n, xm(t), e.state = n, (t = e.pending) !== null && ((n = t.next) === t ? e.pending = null : (n = n.next, t.next = n, _m(e, n)));
	}
	function bm(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, xm(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function xm(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Sm(e, t) {
		return t;
	}
	function Cm(e, t) {
		if (I) {
			var n = G.formState;
			if (n !== null) {
				e: {
					var r = R;
					if (I) {
						if (F) {
							t: {
								for (var i = F, a = nu; i.nodeType !== 8;) if (!a || (i = d8(i.nextSibling)) === null) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								F = d8(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						iu(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Tp(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Sm,
			lastRenderedState: t
		}, n.queue = r, n = eg.bind(null, R, r), r.dispatch = n, r = mm(!1), a = ng.bind(null, R, !1, r.queue), r = Tp(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = gm.bind(null, R, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function wm(e) {
		return Tm(Ep(), z, e);
	}
	function Tm(e, t, n) {
		if (t = om(e, t, Sm)[0], e = am(im)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = tm(t);
		} catch (e) {
			throw e === hd ? _d : e;
		}
		else r = t;
		t = Ep();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (R.flags |= 2048, th(9, { destroy: void 0 }, Em.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Em(e, t) {
		e.action = t;
	}
	function eh(e) {
		var t = Ep(), n = z;
		if (n !== null) return Tm(t, n, e);
		Ep(), t = t.memoizedState, n = Ep();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function th(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, (t = R.updateQueue) === null && (t = em(), R.updateQueue = t), (n = t.lastEffect) === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function nh() {
		return Ep().memoizedState;
	}
	function rh(e, t, n, r) {
		var i = Tp();
		R.flags |= e, i.memoizedState = th(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function ih(e, t, n, r) {
		var i = Ep();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		z !== null && r !== null && _p(r, z.memoizedState.deps) ? i.memoizedState = th(t, a, n, r) : (R.flags |= e, i.memoizedState = th(1 | t, a, n, r));
	}
	function ah(e, t) {
		rh(8390656, 8, e, t);
	}
	function oh(e, t) {
		ih(2048, 8, e, t);
	}
	function sh(e) {
		var t = Ep().memoizedState;
		return function(e) {
			R.flags |= 4;
			var t = R.updateQueue;
			if (t === null) t = em(), R.updateQueue = t, t.events = [e];
			else {
				var n = t.events;
				n === null ? t.events = [e] : n.push(e);
			}
		}({
			ref: t,
			nextImpl: e
		}), function() {
			if (W & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function ch(e, t) {
		return ih(4, 2, e, t);
	}
	function lh(e, t) {
		return ih(4, 4, e, t);
	}
	function uh(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function dh(e, t, n) {
		n = n == null ? null : n.concat([e]), ih(4, 4, uh.bind(null, t, e), n);
	}
	function fh() {}
	function ph(e, t) {
		var n = Ep();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && _p(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function mh(e, t) {
		var n = Ep();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && _p(t, r[1])) return r[0];
		if (r = e(), fp) {
			an(!0);
			try {
				e();
			} finally {
				an(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function hh(e, t, n) {
		return n === void 0 || cp & 0x40000000 && !(q & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = v2(), R.lanes |= e, by |= e, n);
	}
	function gh(e, t, n, r) {
		return fs(n, t) ? n : yf.current === null ? !(cp & 106) || cp & 0x40000000 && !(q & 261930) ? (Tg = !0, e.memoizedState = n) : (e = v2(), R.lanes |= e, by |= e, t) : (e = hh(e, n, r), fs(e, t) || (Tg = !0), e);
	}
	function _h(e, t, n, r, i) {
		var a = D.p;
		D.p = a !== 0 && 8 > a ? a : 8;
		var o = E.T, s = {};
		s.types = o === null ? null : o.types, E.T = s, ng(e, !1, t, n);
		try {
			var c = i(), l = E.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? tg(e, t, ld(c, r), _2(e)) : tg(e, t, r, _2(e));
		} catch (n) {
			tg(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, _2());
		} finally {
			D.p = a, o !== null && s.types !== null && (o.types = s.types), E.T = o;
		}
	}
	function vh() {}
	function yh(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		_h(e, bh(e).queue, t, Ce, n === null ? vh : function() {
			return xh(e), n(r);
		});
	}
	function bh(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: Ce,
			baseState: Ce,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: im,
				lastRenderedState: Ce
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: im,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, (e = e.alternate) !== null && (e.memoizedState = t), t;
	}
	function xh(e) {
		var t = bh(e);
		t.next === null && (t = e.alternate.memoizedState), tg(e, t.next.queue, {}, _2());
	}
	function Sh() {
		return xu(Cx);
	}
	function Ch() {
		return Ep().memoizedState;
	}
	function wh() {
		return Ep().memoizedState;
	}
	function Th(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = _2();
					e = uf(n);
					var r = df(t, e, n);
					r !== null && (b2(r, t, n), ff(r, t, n)), t = { cache: ed() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function Eh(e, t, n) {
		var r = _2();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, rg(e) ? ig(t, n) : (n = wc(e, t, n, r)) !== null && (b2(n, e, r), ag(n, t, r));
	}
	function eg(e, t, n) {
		tg(e, t, n, _2());
	}
	function tg(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (rg(e)) ig(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer) !== null) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, fs(s, o)) return Cc(e, t, i, 0), G === null && Sc(), !1;
			} catch {}
			if ((n = wc(e, t, i, r)) !== null) return b2(n, e, r), ag(n, t, r), !0;
		}
		return !1;
	}
	function ng(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: h3(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, rg(e)) {
			if (t) throw Error(i(479));
		} else (t = wc(e, n, r, 2)) !== null && b2(t, e, 2);
	}
	function rg(e) {
		var t = e.alternate;
		return e === R || t !== null && t === R;
	}
	function ig(e, t) {
		dp = up = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function ag(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, xn(e, n);
		}
	}
	var og = {
		readContext: xu,
		use: nm,
		useCallback: B,
		useContext: B,
		useEffect: B,
		useImperativeHandle: B,
		useLayoutEffect: B,
		useInsertionEffect: B,
		useMemo: B,
		useReducer: B,
		useRef: B,
		useState: B,
		useDebugValue: B,
		useDeferredValue: B,
		useTransition: B,
		useSyncExternalStore: B,
		useId: B,
		useHostTransitionStatus: B,
		useFormState: B,
		useActionState: B,
		useOptimistic: B,
		useMemoCache: B,
		useCacheRefresh: B,
		useEffectEvent: B
	}, sg = {
		readContext: xu,
		use: nm,
		useCallback: function(e, t) {
			return Tp().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: xu,
		useEffect: ah,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), rh(4194308, 4, uh.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return rh(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			rh(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Tp();
			t = t === void 0 ? null : t;
			var r = e();
			if (fp) {
				an(!0);
				try {
					e();
				} finally {
					an(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = Tp();
			if (n !== void 0) {
				var i = n(t);
				if (fp) {
					an(!0);
					try {
						n(t);
					} finally {
						an(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = Eh.bind(null, R, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Tp();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = mm(e);
			var t = e.queue, n = eg.bind(null, R, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: fh,
		useDeferredValue: function(e, t) {
			return hh(Tp(), e, t);
		},
		useTransition: function() {
			var e = mm(!1);
			return e = _h.bind(null, R, e.queue, !0, !1), Tp().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = R, a = Tp();
			if (I) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), G === null) throw Error(i(349));
				q & 127 || lm(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, ah(dm.bind(null, r, o, e), [e]), r.flags |= 2048, th(9, { destroy: void 0 }, um.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = Tp(), t = G.identifierPrefix;
			if (I) {
				var n = Sl, r = xl;
				n = (r & ~(1 << 32 - on(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = pp++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = gp++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: Sh,
		useFormState: Cm,
		useActionState: Cm,
		useOptimistic: function(e) {
			var t = Tp();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = ng.bind(null, R, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: rm,
		useCacheRefresh: function() {
			return Tp().memoizedState = Th.bind(null, R);
		},
		useEffectEvent: function(e) {
			var t = Tp(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (W & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, cg = {
		readContext: xu,
		use: nm,
		useCallback: ph,
		useContext: xu,
		useEffect: oh,
		useImperativeHandle: dh,
		useInsertionEffect: ch,
		useLayoutEffect: lh,
		useMemo: mh,
		useReducer: am,
		useRef: nh,
		useState: function() {
			return am(im);
		},
		useDebugValue: fh,
		useDeferredValue: function(e, t) {
			return gh(Ep(), z.memoizedState, e, t);
		},
		useTransition: function() {
			var e = am(im)[0], t = Ep().memoizedState;
			return [typeof e == "boolean" ? e : tm(e), t];
		},
		useSyncExternalStore: cm,
		useId: Ch,
		useHostTransitionStatus: Sh,
		useFormState: wm,
		useActionState: wm,
		useOptimistic: function(e, t) {
			return hm(Ep(), z, e, t);
		},
		useMemoCache: rm,
		useCacheRefresh: wh,
		useEffectEvent: sh
	}, lg = {
		readContext: xu,
		use: nm,
		useCallback: ph,
		useContext: xu,
		useEffect: oh,
		useImperativeHandle: dh,
		useInsertionEffect: ch,
		useLayoutEffect: lh,
		useMemo: mh,
		useReducer: sm,
		useRef: nh,
		useState: function() {
			return sm(im);
		},
		useDebugValue: fh,
		useDeferredValue: function(e, t) {
			var n = Ep();
			return z === null ? hh(n, e, t) : gh(n, z.memoizedState, e, t);
		},
		useTransition: function() {
			var e = sm(im)[0], t = Ep().memoizedState;
			return [typeof e == "boolean" ? e : tm(e), t];
		},
		useSyncExternalStore: cm,
		useId: Ch,
		useHostTransitionStatus: Sh,
		useFormState: eh,
		useActionState: eh,
		useOptimistic: function(e, t) {
			var n = Ep();
			return z === null ? (n.baseState = e, [e, n.queue.dispatch]) : hm(n, z, e, t);
		},
		useMemoCache: rm,
		useCacheRefresh: wh,
		useEffectEvent: sh
	};
	function ug(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : w({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var dg = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = _2(), i = uf(r);
			i.payload = t, n != null && (i.callback = n), (t = df(e, i, r)) !== null && (b2(t, e, r), ff(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = _2(), i = uf(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), (t = df(e, i, r)) !== null && (b2(t, e, r), ff(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = _2(), r = uf(n);
			r.tag = 2, t != null && (r.callback = t), (t = df(e, r, n)) !== null && (b2(t, e, n), ff(t, e, n));
		}
	};
	function fg(e, t, n, r, i, a, o) {
		return typeof (e = e.stateNode).shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !ps(n, r) || !ps(i, a) : !0;
	}
	function pg(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && dg.enqueueReplaceState(t, t.state, null);
	}
	function mg(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = w({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function hg(e) {
		vc(e);
	}
	function gg(e) {
		console.error(e);
	}
	function _g(e) {
		vc(e);
	}
	function vg(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function yg(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function bg(e, t, n) {
		return n = uf(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			vg(e, t);
		}, n;
	}
	function xg(e) {
		return e = uf(e), e.tag = 3, e;
	}
	function Sg(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				yg(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			yg(t, n, r), typeof i != "function" && (a2 === null ? a2 = /* @__PURE__ */ new Set([this]) : a2.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Cg(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if ((t = n.alternate) !== null && vu(t, n, a, !0), (n = wf.current) !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return Tf === null ? a4() : n.alternate === null && Y === 0 && (Y = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === vd ? n.flags |= 16384 : ((t = n.updateQueue) === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), w4(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === vd ? n.flags |= 16384 : ((t = n.updateQueue) === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue) === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r), w4(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return w4(e, r, a), a4(), !1;
		}
		if (I) return (t = wf.current) === null ? (r !== ru && (t = Error(i(423), { cause: r }), uu(pl(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = pl(r, n), a = bg(e.stateNode, r, a), pf(e, a), Y !== 4 && (Y = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== ru && (e = Error(i(422), { cause: r }), uu(pl(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = pl(o, n), Ty === null ? Ty = [o] : Ty.push(o), Y !== 4 && (Y = 2), t === null) return !0;
		r = pl(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = bg(n.stateNode, r, e), pf(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (a2 === null || !a2.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = xg(a), Sg(a, e, n, r), pf(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var wg = Error(i(461)), Tg = !1;
	function Eg(e, t, n, r) {
		t.child = e === null ? of(t, null, n, r) : af(t, e.child, n, r);
	}
	function e_(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return bu(t), r = vp(e, t, n, o, a, i), s = Sp(), e !== null && !Tg ? (Cp(e, t, i), e1(e, t, i)) : (I && s && wl(t), t.flags |= 1, Eg(e, t, r, i), t.child);
	}
	function t_(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !il(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, n_(e, t, a, r, i)) : (e = sl(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !t1(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? ps : n, n(o, r) && e.ref === t.ref) return e1(e, t, i);
		}
		return t.flags |= 1, e = al(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function n_(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (ps(a, r) && e.ref === t.ref) {
				if (Tg = !1, t.pendingProps = r = a, t1(e, i)) e.flags & 131072 && (Tg = !0);
				else return t.lanes = e.lanes, e1(e, t, i);
			}
		}
		return u_(e, t, n, r, i);
	}
	function r_(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return a_(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && pd(t, a === null ? null : a.cachePool), a === null ? Sf() : xf(t, a), tp(t);
			else return r = t.lanes = 536870912, a_(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && pd(t, null), Sf(), np()) : (pd(t, a.cachePool), xf(t, a), np(), t.memoizedState = null);
		return Eg(e, t, i, n), t.child;
	}
	function i_(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function a_(e, t, n, r, i) {
		var a = fd();
		return a = a === null ? null : {
			parent: L._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && pd(t, null), Sf(), tp(t), e !== null && vu(e, t, r, !0), t.childLanes = i, null;
	}
	function o_(e, t) {
		return t = y_({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function s_(e, t, n) {
		return af(t, e.child, null, n), e = o_(t, t.pendingProps), e.flags |= 2, rp(t), t.memoizedState = null, e;
	}
	function c_(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (I) {
				if (r.mode === "hidden") return e = o_(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, i_(null, e);
				if (ep(t), (e = F) ? (e = s8(e, nu), (e = e !== null && e.data === "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: bl === null ? null : {
						id: xl,
						overflow: Sl
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ul(e), n.return = t, t.child = n, eu = t, F = null)) : e = null, e === null) throw iu(t);
				return t.lanes = 536870912, null;
			}
			return o_(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (ep(t), a) {
				if (t.flags & 256) t.flags &= -257, t = s_(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (Tg || vu(e, t, n, !1), a = (n & e.childLanes) !== 0, Tg || a) {
				if (yf.current === null) {
					if ((r = G) !== null && (s = Sn(r, n)) !== 0 && s !== o.retryLane) throw o.retryLane = s, Tc(e, s), b2(r, e, s), wg;
					a4();
				}
				t = s_(e, t, n);
			} else e = o.treeContext, F = d8(s.nextSibling), eu = t, I = !0, tu = null, nu = !1, e !== null && El(t, e), t = o_(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = al(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function l_(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function u_(e, t, n, r, i) {
		return bu(t), n = vp(e, t, n, r, void 0, i), r = Sp(), e !== null && !Tg ? (Cp(e, t, i), e1(e, t, i)) : (I && r && wl(t), t.flags |= 1, Eg(e, t, n, i), t.child);
	}
	function d_(e, t, n, r, i, a) {
		return bu(t), t.updateQueue = null, n = bp(t, r, n, i), yp(e), r = Sp(), e !== null && !Tg ? (Cp(e, t, a), e1(e, t, a)) : (I && r && wl(t), t.flags |= 1, Eg(e, t, n, a), t.child);
	}
	function f_(e, t, n, r, i) {
		if (bu(t), t.stateNode === null) {
			var a = tl, o = n.contextType;
			typeof o == "object" && o && (a = xu(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = dg, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, cf(t), o = n.contextType, a.context = typeof o == "object" && o ? xu(o) : tl, a.state = t.memoizedState, typeof (o = n.getDerivedStateFromProps) == "function" && (ug(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && dg.enqueueReplaceState(a, a.state, null), gf(t, r, a, i), hf(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = mg(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = tl, typeof u == "object" && u && (o = xu(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && pg(t, a, r, o), sf = !1;
			var f = t.memoizedState;
			a.state = f, gf(t, r, a, i), hf(), l = t.memoizedState, s || f !== l || sf ? (typeof d == "function" && (ug(t, n, d, r), l = t.memoizedState), (c = sf || fg(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, lf(e, t), o = t.memoizedProps, u = mg(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = tl, typeof l == "object" && l && (c = xu(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && pg(t, a, r, c), sf = !1, f = t.memoizedState, a.state = f, gf(t, r, a, i), hf();
			var p = t.memoizedState;
			o !== d || f !== p || sf || e !== null && e.dependencies !== null && yu(e.dependencies) ? (typeof s == "function" && (ug(t, n, s, r), p = t.memoizedState), (u = sf || fg(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && yu(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, l_(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = af(t, e.child, null, i), t.child = af(t, null, n, i)) : Eg(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = e1(e, t, i), e;
	}
	function p_(e, t, n, r) {
		return cu(), t.flags |= 256, Eg(e, t, n, r), t.child;
	}
	var m_ = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function h_(e) {
		return {
			baseLanes: e,
			cachePool: md()
		};
	}
	function g_(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Cy), e;
	}
	function __(e, t, n) {
		var r = t.pendingProps, a = !1, o = !!(t.flags & 128), s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : !!(ip.current & 2)), s && (a = !0, t.flags &= -129), s = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (I) {
				if (a ? Ef(t) : np(), (e = F) ? (e = s8(e, nu), (e = e !== null && e.data !== "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: bl === null ? null : {
						id: xl,
						overflow: Sl
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ul(e), n.return = t, t.child = n, eu = t, F = null)) : e = null, e === null) throw iu(t);
				return t.lanes = l8(e) ? 32 : 536870912, null;
			}
			return o = r.children, r = r.fallback, a ? (np(), a = t.mode, o = y_({
				mode: "hidden",
				children: o
			}, a), r = cl(r, a, n, null), o.return = t, r.return = t, o.sibling = r, t.child = o, r = t.child, r.memoizedState = h_(n), r.childLanes = g_(e, s, n), t.memoizedState = m_, i_(null, r)) : (Ef(t), v_(t, o));
		}
		var c = e.memoizedState;
		if (c !== null) {
			var l = c.dehydrated;
			if (l !== null) return function(e, t, n, r, a, o, s, c) {
				if (n) return t.flags & 256 ? (Ef(t), t.flags &= -257, b_(e, t, c)) : t.memoizedState === null ? (np(), o = a.fallback, s = t.mode, a = y_({
					mode: "visible",
					children: a.children
				}, s), o = cl(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, af(t, e.child, null, c), a = t.child, a.memoizedState = h_(c), a.childLanes = g_(e, r, c), t.memoizedState = m_, i_(null, a)) : (np(), t.child = e.child, t.flags |= 128, null);
				if (Ef(t), l8(o)) {
					if (r = o.nextSibling && o.nextSibling.dataset) var l = r.dgst;
					return (r = l) !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, uu({
						value: a,
						source: null,
						stack: null
					})), b_(e, t, c);
				}
				if (Tg || vu(e, t, c, !1), r = (c & e.childLanes) !== 0, Tg || r) {
					if (yf.current !== null) return b_(e, t, c);
					if ((r = G) !== null && (a = Sn(r, c)) !== 0 && a !== s.retryLane) throw s.retryLane = a, Tc(e, a), b2(r, e, a), wg;
					return c8(o) || a4(), b_(e, t, c);
				}
				return c8(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, F = d8(o.nextSibling), eu = t, I = !0, tu = null, nu = !1, e !== null && El(t, e), t = v_(t, a.children), t.flags |= 0x8001000, t);
			}(e, t, o, s, r, l, c, n);
		}
		return a ? (np(), a = r.fallback, o = t.mode, c = e.child, l = c.sibling, r = al(c, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = c.subtreeFlags & 0x47f00000, l === null ? (a = cl(a, o, n, null), a.flags |= 2) : a = al(l, a), a.return = t, r.return = t, r.sibling = a, t.child = r, i_(null, r), r = t.child, (a = e.child.memoizedState) === null ? a = h_(n) : ((o = a.cachePool) === null ? o = md() : (c = L._currentValue, o = o.parent === c ? o : {
			parent: c,
			pool: c
		}), a = {
			baseLanes: a.baseLanes | n,
			cachePool: o
		}), r.memoizedState = a, r.childLanes = g_(e, s, n), t.memoizedState = m_, i_(e.child, r)) : (Ef(t), n = e.child, e = n.sibling, n = al(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && ((s = t.deletions) === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function v_(e, t) {
		return t = y_({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function y_(e, t) {
		return e = rl(22, e, null, t), e.lanes = 0, e;
	}
	function b_(e, t, n) {
		return af(t, e.child, null, n), e = v_(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function x_(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), gu(e.return, t, n);
	}
	function S_(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && sp(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function C_(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function w_(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function T_(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = ip.current;
		if (t.flags & 128) return ap(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, ap(t, o), i === "backwards" && e !== null ? (w_(e), Eg(e, t, r, n), w_(e)) : Eg(e, t, r, n), r = I ? _l : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && x_(e, n, t);
			else if (e.tag === 19) x_(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				(n = S_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, w_(t)), C_(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if ((e = i.alternate) !== null && sp(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				C_(t, !0, n, null, a, r);
				break;
			case "together":
				C_(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: (n = S_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), C_(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function E_(e, t, n) {
		var r = t.pendingProps;
		return mu(t, t.type, r.value), Eg(e, t, r.children, n), t.child;
	}
	function e1(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), by |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (vu(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = al(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = al(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function t1(e, t) {
		return (e.lanes & t) !== 0 || !!((e = e.dependencies) !== null && yu(e));
	}
	function n1(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Tg = !0;
			else {
				if (!t1(e, n) && !(t.flags & 128)) return Tg = !1, function(e, t, n) {
					switch (t.tag) {
						case 3:
							at(t, t.stateNode.containerInfo), mu(t, L, e.memoizedState.cache), cu();
							break;
						case 27:
						case 5:
							st(t);
							break;
						case 4:
							at(t, t.stateNode.containerInfo);
							break;
						case 10:
							mu(t, t.type, t.memoizedProps.value);
							break;
						case 31:
							if (t.memoizedState !== null) return t.flags |= 128, ep(t), null;
							break;
						case 13:
							var r = t.memoizedState;
							if (r !== null) {
								if (r.dehydrated !== null) return Ef(t), t.flags |= 128, null;
								r = vu(e, t, n, !1);
								var i = t.child.childLanes;
								return r || (n & i) !== 0 ? __(e, t, n) : (Ef(t), (e = e1(e, t, n)) === null ? null : e.sibling);
							}
							Ef(t);
							break;
						case 19:
							if (t.flags & 128) return T_(e, t, n);
							if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (vu(e, t, n, !1), (n & t.childLanes) !== 0), i) {
								if (r) return T_(e, t, n);
								t.flags |= 128;
							}
							if ((i = t.memoizedState) !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), ap(t, ip.current), r) break;
							return null;
						case 22: return t.lanes = 0, r_(e, t, n, t.pendingProps);
						case 24: mu(t, L, e.memoizedState.cache);
					}
					return e1(e, t, n);
				}(e, t, n);
				Tg = !!(e.flags & 131072);
			}
		} else Tg = !1, I && t.flags & 1048576 && Cl(t, _l, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = xd(t.elementType), t.type = e, typeof e == "function") il(e) ? (r = mg(e, r), t.tag = 1, t = f_(null, t, e, r, n)) : (t.tag = 0, t = u_(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === ce) {
								t.tag = 11, t = e_(null, t, e, r, n);
								break e;
							}
							if (a === de) {
								t.tag = 14, t = t_(null, t, e, r, n);
								break e;
							}
							if (a === se) {
								t.tag = 10, t.type = e, t = E_(null, t, n);
								break e;
							}
						}
						throw t = xe(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return u_(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = mg(r, t.pendingProps), f_(e, t, r, a, n);
			case 3:
				e: {
					if (at(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, lf(e, t), gf(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, mu(t, L, r), r !== o.cache && _u(t, [L], n, !0), hf(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = p_(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = pl(Error(i(424)), t), uu(a), t = p_(e, t, r, n);
							break e;
						}
						for (e = (e = t.stateNode.containerInfo).nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, F = d8(e.firstChild), eu = t, I = !0, tu = null, nu = !0, n = of(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (cu(), r === a) {
							t = e1(e, t, n);
							break e;
						}
						Eg(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return l_(e, t), e === null ? (n = w8(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : I || (t.stateNode = v6(t.type, t.pendingProps, rt.current, t)) : t.memoizedState = w8(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return st(t), e === null && I && (r = t.stateNode = h8(t.type, t.pendingProps, rt.current), eu = t, nu = !0, a = F, eb(t.type) ? (f8 = a, F = d8(r.firstChild)) : F = a), Eg(e, t, t.pendingProps.children, n), l_(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && I && ((a = r = F) && ((r = a8(r, t.type, t.pendingProps, nu)) === null ? a = !1 : (t.stateNode = r, eu = t, F = d8(r.firstChild), nu = !1, a = !0)), a || iu(t)), st(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, y6(a, o) ? r = null : s !== null && y6(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = vp(e, t, xp, null, null, n), Cx._currentValue = a), l_(e, t), Eg(e, t, r, n), t.child;
			case 6: return e === null && I && ((e = n = F) && ((n = o8(n, t.pendingProps, nu)) === null ? e = !1 : (t.stateNode = n, eu = t, F = null, e = !0)), e || iu(t)), null;
			case 13: return __(e, t, n);
			case 4: return at(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = af(t, null, r, n) : Eg(e, t, r, n), t.child;
			case 11: return e_(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, l_(e, t), Eg(e, t, r, n), t.child;
			case 8:
			case 12: return Eg(e, t, t.pendingProps.children, n), t.child;
			case 10: return E_(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, bu(t), a = xu(a), r = r(a), t.flags |= 1, Eg(e, t, r, n), t.child;
			case 14: return t_(e, t, t.type, t.pendingProps, n);
			case 15: return n_(e, t, t.type, t.pendingProps, n);
			case 19: return T_(e, t, n);
			case 31: return c_(e, t, n);
			case 22: return r_(e, t, n, t.pendingProps);
			case 24: return bu(t), r = xu(L), e === null ? ((a = fd()) === null && (a = G, o = ed(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, cf(t), mu(t, L, a)) : ((e.lanes & n) !== 0 && (lf(e, t), gf(t, null, null, n), hf()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, mu(t, L, r), r !== a.cache && _u(t, [L], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), mu(t, L, r))), Eg(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), (r = t.pendingProps).name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : I && wl(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : l_(e, t), Eg(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function r1(e) {
		e.flags |= 4;
	}
	function i1(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? dx(t, r) : dx(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (n4()) e.flags |= 8192;
				else throw Sd = vd, gd;
			}
		} else e.flags &= -16777217;
	}
	function a1(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !fx(t)) {
			if (n4()) e.flags |= 8192;
			else throw Sd = vd, gd;
		}
	}
	function o1(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : _n(), e.lanes |= t, wy |= t);
	}
	function s1(e, t) {
		if (!I) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function V(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function c1(e, t, n) {
		var r = t.pendingProps;
		switch (Tl(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return V(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), hu(L), ot(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (su(t) ? r1(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, lu())), V(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (r1(t), o === null ? (V(t), i1(t, a, null, r, n)) : (V(t), a1(t, o))) : o ? o === e.memoizedState ? (V(t), t.flags &= -16777217) : (r1(t), V(t), a1(t, o)) : ((e = e.memoizedProps) !== r && r1(t), V(t), i1(t, a, e, r, n)), null;
			case 27:
				if (ct(t), n = rt.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && r1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return V(t), t.subtreeFlags &= -33554433, null;
					}
					e = tt.current, su(t) ? au(t, e) : (e = h8(a, r, n), t.stateNode = e, r1(t));
				}
				return V(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (ct(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && r1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return V(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = tt.current, su(t)) au(t, o);
					else {
						var s = h6(rt.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[tr] = t, o[nr] = r;
						e: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break e;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						switch (t.stateNode = o, l6(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && r1(t);
					}
				}
				return V(t), t.subtreeFlags &= -33554433, i1(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && r1(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = rt.current, su(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, (a = eu) !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[tr] = t, (e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || s6(e.nodeValue, n))) || iu(t, !0);
					} else e = h6(e).createTextNode(r), e[tr] = t, t.stateNode = e;
				}
				return V(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = su(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(557));
							e[tr] = t;
						} else cu(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						V(t), e = !1;
					} else n = lu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (rp(t), t) : (rp(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return V(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = su(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, !(a = a === null ? null : a.dehydrated)) throw Error(i(317));
							a[tr] = t;
						} else cu(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						V(t), a = !1;
					} else a = lu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (rp(t), t) : (rp(t), null);
				}
				return rp(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), o1(t, t.updateQueue), V(t), null);
			case 4: return ot(), e === null && w3(t.stateNode.containerInfo), t.flags |= 67108864, V(t), null;
			case 10: return hu(t.type), V(t), null;
			case 19:
				if (op(t), (r = t.memoizedState) === null) return V(t), null;
				if (a = !!(t.flags & 128), (o = r.rendering) === null) {
					if (a) s1(r, !1);
					else {
						if (Y !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if ((o = sp(e)) !== null) {
								for (t.flags |= 128, s1(r, !1), e = o.updateQueue, t.updateQueue = e, o1(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) ol(n, e), n = n.sibling;
								return ap(t, ip.current & 1 | 2), I && P(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && k() > r2 && (t.flags |= 128, a = !0, s1(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if ((e = sp(o)) !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, o1(t, e), s1(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !I) return V(t), null;
						} else 2 * k() - r.renderingStartTime > r2 && n !== 536870912 && (t.flags |= 128, a = !0, s1(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : ((e = r.last) === null ? t.child = o : e.sibling = o, r.last = o);
				}
				if (r.tail !== null) {
					e = r.tail;
					e: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break e;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = k(), e.sibling = null, o = ip.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || I ? ap(t, o) : (n = o, O(wf, t), O(ip, n), Tf === null && (Tf = t)), I && P(t, r.treeForkCount), e;
				}
				return V(t), null;
			case 22:
			case 23: return rp(t), Cf(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (V(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : V(t), (n = t.updateQueue) !== null && o1(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && et(dd), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), hu(L), V(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, V(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function l1(e, t) {
		switch (Tl(t), t.tag) {
			case 1: return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return hu(L), ot(), (e = t.flags) & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return ct(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (rp(t), t.alternate === null) throw Error(i(340));
					cu();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (rp(t), (e = t.memoizedState) !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					cu();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return op(t), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, (e = t.memoizedState) !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return ot(), null;
			case 10: return hu(t.type), null;
			case 22:
			case 23: return rp(t), Cf(), e !== null && et(dd), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return hu(L), null;
			default: return null;
		}
	}
	function u1(e, t) {
		switch (Tl(t), t.tag) {
			case 3:
				hu(L), ot();
				break;
			case 26:
			case 27:
			case 5:
				ct(t);
				break;
			case 4:
				ot();
				break;
			case 31:
				t.memoizedState !== null && rp(t);
				break;
			case 13:
				rp(t);
				break;
			case 19:
				op(t);
				break;
			case 10:
				hu(t.type);
				break;
			case 22:
			case 23:
				rp(t), Cf(), e !== null && et(dd);
				break;
			case 24: hu(L);
		}
	}
	function d1(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function f1(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Z(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function p1(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				vf(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function m1(e, t, n) {
		n.props = mg(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function h1(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = hc(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = db(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new fb(e);
							u(e.child, !1, e8, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Z(e, t, n);
		}
	}
	function g1(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				Z(e, t, n);
			} finally {
				e.refCleanup = null, (e = e.alternate) != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				Z(e, t, n);
			}
			else n.current = null;
		}
	}
	function _1(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) n8(e.stateNode, t[n]);
	}
	function v1(e) {
		for (var t = e.return; t !== null && (x1(t) && n8(e.stateNode, t.stateNode), !b1(t));) t = t.return;
	}
	function y1(e) {
		for (var t = e.return; t !== null && (x1(t) && r8(e.stateNode, t.stateNode), !b1(t));) t = t.return;
	}
	function b1(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function x1(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function S1(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function C1(e, t, n) {
		try {
			var r = e.stateNode;
			d6(r, e.type, n, t), r[nr] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function w1(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && eb(e.type) || e.tag === 4;
	}
	function T1(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || w1(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && eb(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function E1(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : ((t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).appendChild(i), (n = n._reactRootContainer) != null || t.onclick !== null || (t.onclick = xi)), _1(e, r), A = !0;
		else if (i !== 4 && (i === 27 && (_1(e, r), r = null, eb(e.type) && (n = e.stateNode, t = null)), (e = e.child) !== null)) for (E1(e, t, n, r), e = e.sibling; e !== null;) E1(e, t, n, r), e = e.sibling;
	}
	function e0(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), _1(e, r), A = !0;
		else if (i !== 4 && (i === 27 && (_1(e, r), r = null, eb(e.type) && (n = e.stateNode)), (e = e.child) !== null)) for (e0(e, t, n, r), e = e.sibling; e !== null;) e0(e, t, n, r), e = e.sibling;
	}
	function t0(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			l6(t, r, n), t[tr] = e, t[nr] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var n0 = !1, r0 = null;
	function i0(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (n0 = !0);
	}
	var a0 = null;
	function o0() {
		var e = a0;
		return a0 = null, e;
	}
	var s0 = 0;
	function c0(e, t, n, r, i) {
		return s0 = 0, l0(e.child, t, n, r, i);
	}
	function l0(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = ob(o);
					r.push(s), s.view && (a = !0);
				} else a || ob(o).view && (a = !0);
				n0 = !0, rb(o, s0 === 0 ? t : t + "_" + s0, n), s0++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || l0(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function u0(e, t) {
		for (; e !== null;) e.tag === 5 ? ib(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || u0(e.child, t), e = e.sibling;
	}
	function d0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (d0(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				(t = _c(t.default, t.share)) !== "none" && (c0(e, n, t, null, !1) || u0(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function f0(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = hc(r, n), a = _c(r.default, n.paired ? r.share : r.enter);
			a === "none" ? d0(e) : c0(e, i, a, null, !1) ? (d0(e), n.paired || t || y2(e, r.onEnter)) : u0(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) f0(e, t), e = e.sibling;
		else d0(e);
	}
	function p0(e) {
		if (r0 !== null && r0.size !== 0) {
			var t = r0;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = _c(n.default, n.share);
								if (a !== "none" && (c0(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, y2(e, n.onShare)) : u0(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					p0(e);
				}
				e = e.sibling;
			}
		}
	}
	function m0(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = hc(t, e.stateNode), r = r0 === null ? void 0 : r0.get(n), i = _c(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (c0(e, n, i, null, !1) ? r === void 0 ? y2(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, r0.delete(n), y2(e, t.onShare)) : u0(e.child, !1)), r0 !== null && p0(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) m0(e), e = e.sibling;
		else r0 !== null && p0(e);
	}
	function h0(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = hc(t, e.stateNode);
				t = _c(t.default, t.update), e.flags &= -5, t !== "none" && c0(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && h0(e);
			e = e.sibling;
		}
	}
	function g0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, u0(e.child, !1));
				}
				g0(e);
			}
			e = e.sibling;
		}
	}
	function _0(e) {
		if (e.tag === 30) e.stateNode.paired = null, u0(e.child, !1), g0(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) _0(e), e = e.sibling;
		else g0(e);
	}
	function v0(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? u0(e.child, !1) : e.subtreeFlags & 33554432 && v0(e), e = e.sibling;
	}
	function y0(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && s0 < a.length) {
					var l = a[s0], u = ob(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && rb(c, s0 === 0 ? n : n + "_" + s0, i), s && e.flags & 4 || (a0 === null && (a0 = []), a0.push(c, s0 === 0 ? r : r + "_" + s0, t.memoizedProps)), s0++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : y0(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function b0(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = hc(n, r), a = _c(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(sb);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				s0 = 0, i = y0(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || y2(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && b0(e, t);
			e = e.sibling;
		}
	}
	var x0 = !1, H = !1, S0 = !1, C0 = !1, w0 = typeof WeakSet == "function" ? WeakSet : Set, T0 = null, E0 = !1, ev = !1, tv = !1, nv = !1;
	function rv(e, t, n) {
		if (e = e.containerInfo, p6 = r5, e = vs(e), ys(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (m6 = {
			focusedElem: e,
			selectionRange: r
		}, r5 = !1, n = (n & 335544064) === n, T0 = t, t = n ? 9270 : 1024; T0 !== null;) {
			if (e = T0, n && (r = e.deletions) !== null) for (a = 0; a < r.length; a++) n && m0(r[a]);
			if (e.alternate === null && e.flags & 2) n && i0(e), iv(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && m0(r), iv(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && i0(e), iv(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, T0 = r) : (n && h0(e), iv(n));
			}
		}
		r0 = null;
	}
	function iv(e) {
		for (; T0 !== null;) {
			var t = T0, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = mg(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							Z(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, (n = r.nodeType) === 9) i8(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								i8(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = hc(r.memoizedProps, r.stateNode), a = t.memoizedProps, (a = _c(a.default, a.update)) !== "none" && c0(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if ((r = t.sibling) !== null) {
				r.return = t.return, T0 = r;
				break;
			}
			T0 = t.return;
		}
	}
	function av(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Cv(e, n), r & 4 && d1(5, n);
				break;
			case 1:
				if (Cv(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Z(n, n.return, e);
					}
					else {
						var i = mg(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Z(n, n.return, e);
						}
					}
				}
				r & 64 && p1(n), r & 512 && h1(n, n.return);
				break;
			case 3:
				if (Cv(e, n), r & 64 && (e = n.updateQueue) !== null) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						vf(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && t0(n);
			case 26:
			case 5:
				Cv(e, n), t === null && r & 4 && S1(n), r & 512 && h1(n, n.return);
				break;
			case 12:
				Cv(e, n);
				break;
			case 31:
				Cv(e, n), r & 4 && pv(e, n);
				break;
			case 13:
				Cv(e, n), r & 4 && mv(e, n), r & 64 && (e = n.memoizedState) !== null && (e = e.dehydrated) !== null && (n = e3.bind(null, n), u8(e, n));
				break;
			case 22:
				if (!(r = n.memoizedState !== null || x0)) {
					var a = t !== null && t.memoizedState !== null || H;
					t = x0, i = H, x0 = r, (H = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Tv(e, n, r)) : Cv(e, n), x0 = t, H = i;
				}
				break;
			case 30:
				Cv(e, n), r & 512 && h1(n, n.return);
				break;
			case 7: r & 512 && h1(n, n.return);
			default: Cv(e, n);
		}
	}
	function ov(e, t) {
		for (e = e.child; e !== null;) sv(e, t), e = e.sibling;
	}
	function sv(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					Z(e, e.return, t);
				}
				cv(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, A = !0;
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? nb(s, !0) : nb(e.stateNode, !1);
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && ov(e, t);
				break;
			default: ov(e, t);
		}
	}
	function cv(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						sv(n, r);
						break e;
					case 22:
						n.memoizedState === null && cv(n, r);
						break e;
					default: cv(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function lv(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, lv(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode) !== null && ur(t), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var U = null, uv = !1;
	function dv(e, t, n) {
		for (n = n.child; n !== null;) fv(e, t, n), n = n.sibling;
	}
	function fv(e, t, n) {
		if (rn && typeof rn.onCommitFiberUnmount == "function") try {
			rn.onCommitFiberUnmount(nn, n);
		} catch {}
		switch (n.tag) {
			case 26:
				H || g1(n, t), dv(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !H && (n = n.stateNode).parentNode.removeChild(n);
				break;
			case 27:
				H || g1(n, t), y1(n);
				var r = U, i = uv;
				eb(n.type) && (U = n.stateNode, uv = !1), dv(e, t, n), g8(n.stateNode, n.type, n.memoizedProps), U = r, uv = i;
				break;
			case 5: H || g1(n, t), y1(n);
			case 6:
				if (n.tag === 6 && y1(n), r = U, i = uv, U = null, dv(e, t, n), U = r, uv = i, U !== null) {
					if (uv) try {
						(U.nodeType === 9 ? U.body : U.nodeName === "HTML" ? U.ownerDocument.body : U).removeChild(n.stateNode), A = !0;
					} catch (e) {
						Z(n, t, e);
					}
					else try {
						U.removeChild(n.stateNode), A = !0;
					} catch (e) {
						Z(n, t, e);
					}
				}
				break;
			case 18:
				U !== null && (uv ? (e = U, tb(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), t7(e)) : tb(U, n.stateNode));
				break;
			case 4:
				r = U, i = uv, U = n.stateNode.containerInfo, uv = !0, dv(e, t, n), U = r, uv = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				f1(2, n, t), H || f1(4, n, t), dv(e, t, n);
				break;
			case 1:
				H || (g1(n, t), typeof (r = n.stateNode).componentWillUnmount == "function" && m1(n, t, r)), dv(e, t, n);
				break;
			case 21:
				dv(e, t, n);
				break;
			case 22:
				H = (r = H) || n.memoizedState !== null, dv(e, t, n), H = r;
				break;
			case 30:
				g1(n, t), dv(e, t, n);
				break;
			case 7:
				H || g1(n, t), dv(e, t, n);
				break;
			default: dv(e, t, n);
		}
	}
	function pv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null) {
			e = e.dehydrated;
			try {
				t7(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function mv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null && (e = e.dehydrated) !== null) try {
			t7(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function hv(e, t) {
		var n = function(e) {
			switch (e.tag) {
				case 31:
				case 13:
				case 19:
					var t = e.stateNode;
					return t === null && (t = e.stateNode = new w0()), t;
				case 22: return e = e.stateNode, (t = e._retryCache) === null && (t = e._retryCache = new w0()), t;
				default: throw Error(i(435, e.tag));
			}
		}(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = t3.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function gv(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (eb(l.type)) {
							U = l.stateNode, uv = !1;
							break e;
						}
						break;
					case 5:
						U = l.stateNode, uv = !1;
						break e;
					case 3:
					case 4:
						U = l.stateNode.containerInfo, uv = !0;
						break e;
				}
				l = l.return;
			}
			if (U === null) throw Error(i(160));
			fv(s, c, o), U = null, uv = !1, (s = o.alternate) !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) vv(t, e, n), t = t.sibling;
	}
	var _v = null;
	function vv(e, t, n) {
		var r = e.alternate, a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (a & 4 && (r = e.updateQueue, (r = r === null ? null : r.events) !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				gv(t, e, n), yv(e), a & 4 && (f1(3, e, e.return), d1(3, e), f1(5, e, e.return));
				break;
			case 1:
				gv(t, e, n), yv(e), a & 512 && (H || r === null || g1(r, r.return)), a & 64 && x0 && (e = e.updateQueue) !== null && (t = e.callbacks) !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t));
				break;
			case 26:
				if (o = _v, gv(t, e, n), yv(e), a & 512 && (H || r === null || g1(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (x0) e.stateNode = v6(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										t: switch (t) {
											case "title":
												(!(r = a.getElementsByTagName("title")[0]) || r[cr] || r[tr] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), l6(r, t, n), r[tr] = e, hr(r), t = r;
												break e;
											case "link":
												if (o = lx("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if ((r = o[s]).getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), l6(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = lx("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if ((r = o[s]).getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), l6(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[tr] = e, hr(r), t = r;
									}
									e.stateNode = t;
								}
							} else x0 || ux(o, e.type, e.stateNode);
						} else e.stateNode = ix(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && C1(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode) === null || H || t.parentNode.removeChild(t) : a.count--, n === null ? x0 || ux(o, e.type, e.stateNode) : ix(o, n, e.memoizedProps));
				}
				break;
			case 27:
				gv(t, e, n), yv(e), a & 512 && (H || r === null || g1(r, r.return)), r !== null && a & 4 && C1(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = S0, S0 = !1, gv(t, e, n), S0 = o, yv(e), a & 512 && (H || r === null || g1(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						pi(t, ""), A = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, C1(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (C0 = !0);
				break;
			case 6:
				if (gv(t, e, n), yv(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, A = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (A = !1, cx = null, o = _v, _v = b8(t.containerInfo), gv(t, e, n), _v = o, yv(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					t7(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				C0 && (C0 = !1, bv(e)), A = !1;
				break;
			case 4:
				a = S0, S0 = x0, r = wr(), o = _v, _v = b8(e.stateNode.containerInfo), gv(t, e, n), yv(e), _v = o, A && ev && (tv = !0), A = r, S0 = a;
				break;
			case 12:
				gv(t, e, n), yv(e);
				break;
			case 31:
				gv(t, e, n), yv(e), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, hv(e, t));
				break;
			case 13:
				gv(t, e, n), yv(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (t2 = k()), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, hv(e, t));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = x0, l = H, u = S0;
				x0 = c || o, S0 = u || o, H = l || s, gv(t, e, n), H = l, S0 = u, x0 = c, yv(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || x0 || H || (t = s || H, n = x0, r = H, x0 = o || x0, H = t, wv(e, 2), x0 = n, H = r), !o && S0 || ov(e, o)), a & 4 && (t = e.updateQueue) !== null && (n = t.retryQueue) !== null && (t.retryQueue = null, hv(e, n));
				break;
			case 19:
				gv(t, e, n), yv(e), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, hv(e, t));
				break;
			case 30:
				a & 512 && (H || r === null || g1(r, r.return)), a = wr(), o = ev, s = (n & 335544064) === n, c = e.memoizedProps, ev = s && _c(c.default, c.update) !== "none", gv(t, e, n), yv(e), s && r !== null && A && (e.flags |= 4), ev = o, A = a;
				break;
			case 21: break;
			case 7: a & 512 && (H || r === null || g1(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: gv(t, e, n), yv(e);
		}
	}
	function yv(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (w1(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (x1(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (b1(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						e0(e, T1(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (pi(l, ""), n.flags &= -33), e0(e, T1(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						E1(e, T1(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				Z(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function bv(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			bv(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, r5 = !0, t.reset(), r5 = !1), e = e.sibling;
		}
	}
	function xv(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Sv(t, e), t = t.sibling;
		else b0(t, !1);
	}
	function Sv(e, t) {
		var n = e.alternate;
		if (n === null) f0(e, !1);
		else switch (e.tag) {
			case 3:
				if (nv = E0 = !1, o0(), xv(t, e), !E0 && !tv) {
					if ((e = a0) !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						ib(n, e[r + 2]), (n = n.ownerDocument.documentElement) !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, (e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), nv = !0;
				}
				a0 = null;
				break;
			case 5:
				xv(t, e);
				break;
			case 4:
				r = E0, E0 = !1, xv(t, e), E0 && (tv = !0), E0 = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? xv(t, e) : f0(e, !1));
				break;
			case 30:
				r = E0, i = o0(), E0 = !1, xv(t, e), E0 && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = hc(a, o), o = hc(n.memoizedProps, o);
				var s = _c(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, s0 = 0, t = y0(e, n, t, o, s, a, !0), s0 !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (y2(e, e.memoizedProps.onUpdate), a0 = i) : i !== null && (i.push.apply(i, a0), a0 = i), E0 = e.flags & 32 ? !0 : r;
				break;
			default: xv(t, e);
		}
	}
	function Cv(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) av(e, t.alternate, t), t = t.sibling;
	}
	function wv(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					f1(4, n, n.return), wv(n, r);
					break;
				case 1:
					g1(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && m1(n, n.return, i), wv(n, r);
					break;
				case 27: r & 2 && g8(n.stateNode, n.type, n.memoizedProps);
				case 5:
					g1(n, n.return), n.tag !== 5 && n.tag !== 27 || y1(n), wv(n, r);
					break;
				case 6:
					y1(n);
					break;
				case 26:
					g1(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || H || i.parentNode.removeChild(i), wv(n, r);
					break;
				case 22:
					n.memoizedState === null && wv(n, r);
					break;
				case 30:
					g1(n, n.return), wv(n, r);
					break;
				case 7: g1(n, n.return);
				default: wv(n, r);
			}
			e = e.sibling;
		}
	}
	function Tv(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Tv(i, a, n), d1(4, a);
					break;
				case 1:
					if (Tv(i, a, n), r = a, typeof (i = r.stateNode).componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, (i = r.updateQueue) !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) _f(l[i], c);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					s && o & 64 && p1(a), h1(a, a.return);
					break;
				case 27: n & 2 && t0(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || v1(a), Tv(i, a, n), s && r === null && o & 4 && S1(a), h1(a, a.return);
					break;
				case 6:
					v1(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || x0 || ux(b8(c.ownerDocument), a.type, c), Tv(i, a, n), s && r === null && o & 4 && S1(a), h1(a, a.return);
					break;
				case 12:
					Tv(i, a, n);
					break;
				case 31:
					Tv(i, a, n), s && o & 4 && pv(i, a);
					break;
				case 13:
					Tv(i, a, n), s && o & 4 && mv(i, a);
					break;
				case 22:
					a.memoizedState === null && Tv(i, a, n), h1(a, a.return);
					break;
				case 30:
					Tv(i, a, n), h1(a, a.return);
					break;
				case 7: h1(a, a.return);
				default: Tv(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Ev(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && td(n));
	}
	function ey(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && td(e));
	}
	function ty(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) ny(e, t, n, r), t = t.sibling;
		else i && v0(t);
	}
	function ny(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && _0(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				ty(e, t, n, r), a & 2048 && d1(9, t);
				break;
			case 1:
				ty(e, t, n, r);
				break;
			case 3:
				ty(e, t, n, r), i && nv && (e = e.containerInfo, (e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), (e = e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== a && (t.refCount++, a != null && td(a)));
				break;
			case 12:
				if (a & 2048) {
					ty(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else ty(e, t, n, r);
				break;
			case 31:
			case 13:
				ty(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && _0(t), o._visibility & 2 ? ty(e, t, n, r) : (o._visibility |= 2, ry(e, t, n, r, !!(t.subtreeFlags & 10256)))) : (i && s !== null && s.memoizedState === null && _0(s), o._visibility & 2 ? ty(e, t, n, r) : iy(e, t)), a & 2048 && Ev(s, t);
				break;
			case 24:
				ty(e, t, n, r), a & 2048 && ey(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate) !== null && (u0(a.child, !0), u0(t.child, !0)), ty(e, t, n, r);
				break;
			default: ty(e, t, n, r);
		}
	}
	function ry(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256), t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					ry(a, o, s, c, i), d1(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, ry(a, o, s, c, i)) : u._visibility & 2 ? ry(a, o, s, c, i) : iy(a, o), i && l & 2048 && Ev(o.alternate, o);
					break;
				case 24:
					ry(a, o, s, c, i), i && l & 2048 && ey(o.alternate, o);
					break;
				default: ry(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function iy(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					iy(n, r), i & 2048 && Ev(r.alternate, r);
					break;
				case 24:
					iy(n, r), i & 2048 && ey(r.alternate, r);
					break;
				default: iy(n, r);
			}
			t = t.sibling;
		}
	}
	var ay = 8192;
	function oy(e, t, n) {
		if (e.subtreeFlags & ay) for (e = e.child; e !== null;) sy(e, t, n), e = e.sibling;
	}
	function sy(e, t, n) {
		switch (e.tag) {
			case 26:
				oy(e, t, n), e.flags & ay && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && mx(n, e)) : hx(n, _v, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				oy(e, t, n), e.flags & ay && (e = e.stateNode, (t & 335544128) === t && mx(n, e));
				break;
			case 3:
			case 4:
				var r = _v;
				_v = b8(e.stateNode.containerInfo), oy(e, t, n), _v = r;
				break;
			case 22:
				e.memoizedState === null && ((r = e.alternate) !== null && r.memoizedState !== null ? (r = ay, ay = 16777216, oy(e, t, n), ay = r) : oy(e, t, n));
				break;
			case 30:
				if ((e.flags & ay) !== 0 && (r = e.memoizedProps.name) != null && r !== "auto") {
					var i = e.stateNode;
					i.paired = null, r0 === null && (r0 = /* @__PURE__ */ new Map()), r0.set(r, i);
				}
				oy(e, t, n);
				break;
			default: oy(e, t, n);
		}
	}
	function cy(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child) !== null) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function ly(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				T0 = r, fy(r, e);
			}
			cy(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) uy(e), e = e.sibling;
	}
	function uy(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				ly(e), e.flags & 2048 && f1(9, e, e.return);
				break;
			case 3:
			case 12:
				ly(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, dy(e)) : ly(e);
				break;
			default: ly(e);
		}
	}
	function dy(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				T0 = r, fy(r, e);
			}
			cy(e);
		}
		for (e = e.child; e !== null;) {
			switch ((t = e).tag) {
				case 0:
				case 11:
				case 15:
					f1(8, t, t.return), dy(t);
					break;
				case 22:
					(n = t.stateNode)._visibility & 2 && (n._visibility &= -3, dy(t));
					break;
				default: dy(t);
			}
			e = e.sibling;
		}
	}
	function fy(e, t) {
		for (; T0 !== null;) {
			var n = T0;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					f1(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: td(n.memoizedState.cache);
			}
			if ((r = n.child) !== null) r.return = n, T0 = r;
			else for (n = e; T0 !== null;) {
				r = T0;
				var i = r.sibling, a = r.return;
				if (lv(r), r === n) {
					T0 = null;
					break;
				}
				if (i !== null) {
					i.return = a, T0 = i;
					break;
				}
				T0 = a;
			}
		}
	}
	var py = {
		getCacheForType: function(e) {
			var t = xu(L), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return xu(L).controller.signal;
		}
	}, my = typeof WeakMap == "function" ? WeakMap : Map, W = 0, G = null, K = null, q = 0, J = 0, hy = null, gy = !1, _y = !1, vy = !1, yy = 0, Y = 0, by = 0, xy = 0, Sy = 0, Cy = 0, wy = 0, Ty = null, Ey = null, e2 = !1, t2 = 0, n2 = 0, r2 = 1e400, i2 = null, a2 = null, X = 0, o2 = null, s2 = null, c2 = 0, l2 = 0, u2 = null, d2 = null, f2 = null, p2 = null, m2 = null, h2 = 0, g2 = null;
	function _2() {
		return W & 2 && q !== 0 ? q & -q : E.T === null ? Tn() : h3();
	}
	function v2() {
		if (Cy === 0) {
			if (!(q & 536870912) || I) {
				var e = un;
				!((un <<= 1) & 3932160) && (un = 262144), Cy = e;
			} else Cy = 536870912;
		}
		return (e = wf.current) !== null && (e.flags |= 32), Cy;
	}
	function y2(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = db(hc(e.memoizedProps, n))), p2 === null && (p2 = []), p2.push(t.bind(null, r));
		}
	}
	function b2(e, t, n) {
		(e === G && (J === 2 || J === 9) || e.cancelPendingCommit !== null) && (e4(e, 0), w2(e, q, Cy, !1)), yn(e, n), W & 2 && e === G || (e === G && (!(W & 2) && (xy |= n), Y === 4 && w2(e, q, Cy, !1)), c3(e));
	}
	function x2(e, t, n) {
		if (W & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || mn(e, t), a = r ? function(e, t) {
			var n = W;
			W |= 2;
			var r = r4(), a = i4();
			G !== e || q !== t ? (i2 = null, r2 = k() + 500, e4(e, t)) : _y = mn(e, t);
			e: do
				try {
					if (J !== 0 && K !== null) {
						t = K;
						var o = hy;
						t: switch (J) {
							case 1:
								J = 0, hy = null, d4(e, t, o, 1);
								break;
							case 2:
							case 9:
								if (yd(o)) {
									J = 0, hy = null, u4(t);
									break;
								}
								t = function() {
									J !== 2 && J !== 9 || G !== e || (J = 7), c3(e);
								}, o.then(t, t);
								break e;
							case 3:
								J = 7;
								break e;
							case 4:
								J = 5;
								break e;
							case 7:
								yd(o) ? (J = 0, hy = null, u4(t)) : (J = 0, hy = null, d4(e, t, o, 7));
								break;
							case 5:
								var s = null;
								switch (K.tag) {
									case 26: s = K.memoizedState;
									case 5:
									case 27:
										var c = K;
										if (s ? fx(s) : c.stateNode.complete) {
											J = 0, hy = null;
											var l = c.sibling;
											if (l !== null) K = l;
											else {
												var u = c.return;
												u === null ? K = null : (K = u, f4(u));
											}
											break t;
										}
								}
								J = 0, hy = null, d4(e, t, o, 5);
								break;
							case 6:
								J = 0, hy = null, d4(e, t, o, 6);
								break;
							case 8:
								E2(), Y = 6;
								break e;
							default: throw Error(i(462));
						}
					}
					c4();
					break;
				} catch (t) {
					t4(e, t);
				}
			while (1);
			return pu = fu = null, E.H = r, E.A = a, W = n, K === null ? (G = null, q = 0, Sc(), Y) : 0;
		}(e, t) : o4(e, t, !0), o = r;
		do {
			if (a === 0) {
				_y && !r && w2(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !C2(n)) a = o4(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							a = Ty;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (e4(c, s).flags |= 256), (s = o4(c, s, !1)) !== 2 && s !== 6) {
								if (vy && !l) {
									c.errorRecoveryDisabledLanes |= o, xy |= o, a = 4;
									break e;
								}
								o = Ey, Ey = a, o !== null && (Ey === null ? Ey = o : Ey.push.apply(Ey, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					e4(e, 0), w2(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = a) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							w2(r, t, Cy, !gy);
							break e;
						case 2:
							Ey = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = t2 + 300 - k(), 10 < a)) {
						if (w2(r, t, Cy, !gy), pn(r, 0, !0) !== 0) break e;
						c2 = t, r.timeoutHandle = x6(S2.bind(null, r, n, Ey, i2, e2, t, Cy, xy, wy, gy, o, "Throttled", -0, 0), a);
						break e;
					}
					S2(r, n, Ey, i2, e2, t, Cy, xy, wy, gy, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		c3(e);
	}
	function S2(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: xi
		}, r0 = null, sy(t, a, d), h && (m = d, h = e.containerInfo, (h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition) != null && (m.count++, m.waitingForViewTransition = !0, m = vx.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? t2 - k() : (a & 4194048) === a ? n2 - k() : 0, (m = function(e, t) {
			return e.stylesheets && e.count === 0 && xx(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
				var r = setTimeout(function() {
					if (e.stylesheets && xx(e, e.stylesheets), e.unsuspend) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, 6e4 + t);
				0 < e.imgBytes && gx === 0 && (gx = 62500 * function() {
					if (typeof performance.getEntriesByType == "function") {
						for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
							var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
							if (a && s && f6(o)) {
								for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
									var c = n[r], l = c.startTime;
									if (l > s) break;
									var u = c.transferSize, d = c.initiatorType;
									u && f6(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
								}
								if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
							}
						}
						if (0 < e) return t / e / 1e6;
					}
					return navigator.connection && typeof (e = navigator.connection.downlink) == "number" ? e : 5;
				}());
				var i = setTimeout(function() {
					if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && xx(e, e.stylesheets), e.unsuspend)) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, (e.imgBytes > gx ? 50 : 800) + t);
				return e.unsuspend = n, function() {
					e.unsuspend = null, clearTimeout(r), clearTimeout(i);
				};
			} : null;
		}(d, m)) !== null) ? (c2 = a, e.cancelPendingCommit = m(m4.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), w2(e, a, o, !l)) : m4(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function C2(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue) !== null && (n = n.stores) !== null) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!fs(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function w2(e, t, n, r) {
		t = hn(e, t), t &= ~Sy, t &= ~xy, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - on(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && bn(e, n, t);
	}
	function T2() {
		return W & 6 ? !0 : (l3(0, !1), !1);
	}
	function E2() {
		if (K !== null) {
			if (J === 0) var e = K.return;
			else e = K, pu = fu = null, wp(e), Td = null, Ed = 0, e = K;
			for (; e !== null;) u1(e.alternate, e), e = e.return;
			K = null;
		}
	}
	function e4(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, S6(n)), (n = e.cancelPendingCommit) !== null && (e.cancelPendingCommit = null, n()), c2 = 0, E2(), G = e, K = n = al(e.current, null), q = t, J = 0, hy = null, gy = !1, _y = mn(e, t), vy = !1, wy = Cy = Sy = xy = by = Y = 0, Ey = Ty = null, e2 = !1, yy = hn(e, t), Sc(), n;
	}
	function t4(e, t) {
		R = null, E.H = og, t === hd || t === _d ? (t = Cd(), J = 3) : t === gd ? (t = Cd(), J = 4) : J = t === wg ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, hy = t, K === null && (Y = 1, vg(e, pl(t, e.current)));
	}
	function n4() {
		var e = wf.current;
		return e === null ? !0 : (q & 4194048) === q ? Tf === null : (q & 62914560) === q || q & 536870912 ? e === Tf : !1;
	}
	function r4() {
		var e = E.H;
		return E.H = og, e === null ? og : e;
	}
	function i4() {
		var e = E.A;
		return E.A = py, e;
	}
	function a4() {
		Y = 4, gy || (q & 4194048) !== q && wf.current !== null || (_y = !0), !(by & 0x7ffffff) && !(xy & 0x7ffffff) || G === null || w2(G, q, Cy, !1);
	}
	function o4(e, t, n) {
		var r = W;
		W |= 2;
		var i = r4(), a = i4();
		(G !== e || q !== t) && (i2 = null, e4(e, t)), t = !1;
		var o = Y;
		e: do
			try {
				if (J !== 0 && K !== null) {
					var s = K, c = hy;
					switch (J) {
						case 8:
							E2(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							wf.current === null && (t = !0);
							var l = J;
							if (J = 0, hy = null, d4(e, s, c, l), n && _y) {
								o = 0;
								break e;
							}
							break;
						default: l = J, J = 0, hy = null, d4(e, s, c, l);
					}
				}
				s4(), o = Y;
				break;
			} catch (t) {
				t4(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, pu = fu = null, W = r, E.H = i, E.A = a, K === null && (G = null, q = 0, Sc()), o;
	}
	function s4() {
		for (; K !== null;) l4(K);
	}
	function c4() {
		for (; K !== null && !yt();) l4(K);
	}
	function l4(e) {
		var t = n1(e.alternate, e, yy);
		e.memoizedProps = e.pendingProps, t === null ? f4(e) : K = t;
	}
	function u4(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = d_(n, t, t.pendingProps, t.type, void 0, q);
				break;
			case 11:
				t = d_(n, t, t.pendingProps, t.type.render, t.ref, q);
				break;
			case 5:
				wp(t);
				var r = t;
				r === eu && (I ? (ou(r), r.tag === 5 && r.stateNode != null && (F = r.stateNode)) : (ou(r), I = !0));
			default: u1(n, t), t = K = ol(t, yy), t = n1(n, t, yy);
		}
		e.memoizedProps = e.pendingProps, t === null ? f4(e) : K = t;
	}
	function d4(e, t, n, r) {
		pu = fu = null, wp(t), Td = null, Ed = 0;
		var i = t.return;
		try {
			if (Cg(e, i, t, n, q)) {
				Y = 1, vg(e, pl(n, e.current)), K = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw K = i, t;
			Y = 1, vg(e, pl(n, e.current)), K = null;
			return;
		}
		t.flags & 32768 ? (I || r === 1 ? e = !0 : _y || q & 536870912 ? e = !1 : (gy = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = wf.current) !== null && r.tag === 13 && (r.flags |= 16384)), p4(t, e)) : f4(t);
	}
	function f4(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				p4(t, gy);
				return;
			}
			e = t.return;
			var n = c1(t.alternate, t, yy);
			if (n !== null) {
				K = n;
				return;
			}
			if ((t = t.sibling) !== null) {
				K = t;
				return;
			}
			K = t = e;
		} while (t !== null);
		Y === 0 && (Y = 5);
	}
	function p4(e, t) {
		do {
			var n = l1(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, K = n;
				return;
			}
			if ((n = e.return) !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling) !== null) {
				K = e;
				return;
			}
			K = e = n;
		} while (e !== null);
		Y = 6, K = null;
	}
	function m4(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			x4();
		while (X !== 0);
		if (W & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === G && (K = G = null, q = 0), s2 = t, o2 = e, c2 = n, u2 = a, d2 = r, function(e, t, n, r, i, a, o) {
				var s = t.lanes | t.childLanes;
				if (l2 = s, s |= xc, function(e, t, n, r, i, a) {
					var o = e.pendingLanes;
					e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
					var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
					for (n = o & ~n; 0 < n;) {
						var u = 31 - on(n), d = 1 << u;
						s[u] = 0, c[u] = -1;
						var f = l[u];
						if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
							var p = f[u];
							p !== null && (p.lane &= -536870913);
						}
						n &= ~d;
					}
					r !== 0 && bn(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
				}(e, n, s, r, i, a), p2 = null, (n & 335544064) === n ? (m2 = function(e) {
					var t = e.transitionTypes;
					return e.transitionTypes = null, t;
				}(e), r = 10262) : (m2 = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, function(e, t) {
					return _t(e, t);
				}(wt, function() {
					return S4(), null;
				})) : (e.callbackNode = null, e.callbackPriority = 0), n0 = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
					r = E.T, E.T = null, i = D.p, D.p = 2, a = W, W |= 4;
					try {
						rv(e, t, n);
					} finally {
						W = a, D.p = i, E.T = r;
					}
				}
				X = 1, n0 ? f2 = function(e, t, n, r, i, a, o, s, c) {
					var l = t.nodeType === 9 ? t : t.ownerDocument;
					try {
						var u = l.startViewTransition({
							update: function() {
								var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
								r();
								var s = [];
								if (o === "loaded" && (cb(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
									var f = c[d];
									if (!f.complete) {
										var p = f.getBoundingClientRect();
										if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
											if ((u += px(f)) > gx) {
												s.length = o;
												break;
											}
											f = new Promise(lb.bind(f)), s.push(f);
										}
									}
								}
								if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
									return setTimeout(e, 500);
								})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
								if (i(), n) return n.finished.then(a, a);
								a();
							},
							types: n
						});
						l.__reactViewTransition = u;
						var d = [];
						return u.ready.then(function() {
							for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
								var n = e[t], r = n.effect, i = r.pseudoElement;
								if (i != null && i.startsWith("::view-transition")) {
									d.push(n), n = r.getKeyframes();
									for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
										var u = n[c], f = u.width;
										if (i === void 0) i = f;
										else if (i !== f) {
											s = !1;
											break;
										}
										if (f = u.height, a === void 0) a = f;
										else if (a !== f) {
											s = !1;
											break;
										}
										delete u.width, delete u.height, u.transform === "none" && delete u.transform;
									}
									s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), (s = getComputedStyle(r.target, r.pseudoElement)).width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
								}
							}
							o();
						}, function(e) {
							l.__reactViewTransition === u && (l.__reactViewTransition = null);
							try {
								if (typeof e == "object" && e) switch (e.name) {
									case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
								}
								e !== null && c(e);
							} finally {
								r(), i(), o();
							}
						}), u.finished.finally(function() {
							for (var e = 0; e < d.length; e++) d[e].cancel();
							l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
						}), u;
					} catch {
						return r(), i(), o(), null;
					}
				}(o, e.containerInfo, m2, _4, v4, g4, y4, S4, h4, null, null) : (_4(), v4(), y4());
			}(e, t, n, s, c, l, f);
		}
	}
	function h4(e) {
		X !== 0 && (0, o2.onRecoverableError)(e, { componentStack: null });
	}
	function g4() {
		X === 3 && (X = 0, Sv(s2, o2), X = 4);
	}
	function _4() {
		if (X === 1) {
			X = 0;
			var e = o2, t = s2, n = c2, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = E.T, E.T = null;
				var i = D.p;
				D.p = 2;
				var a = W;
				W |= 4;
				try {
					ev = tv = !1, vv(t, e, n), n = m6;
					var o = vs(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && _s(s.ownerDocument.documentElement, s)) {
						if (c !== null && ys(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = gs(s, h), v = gs(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					r5 = !!p6, m6 = p6 = null;
				} finally {
					W = a, D.p = i, E.T = r;
				}
			}
			e.current = t, X = 2;
		}
	}
	function v4() {
		if (X === 2) {
			X = 0;
			var e = o2, t = s2, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = E.T, E.T = null;
				var r = D.p;
				D.p = 2;
				var i = W;
				W |= 4;
				try {
					av(e, t.alternate, t);
				} finally {
					W = i, D.p = r, E.T = n;
				}
			}
			X = 3;
		}
	}
	function y4() {
		if (X === 4 || X === 3) {
			X = 0;
			var e = f2;
			f2 = null, bt();
			var t = o2, n = s2, r = c2, i = d2, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? X = 5 : (X = 0, s2 = o2 = null, b4(t, t.pendingLanes)), (a = t.pendingLanes) === 0 && (a2 = null), wn(r), n = n.stateNode, rn && typeof rn.onCommitFiberRoot == "function") try {
				rn.onCommitFiberRoot(nn, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = E.T, a = D.p, D.p = 2, E.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					E.T = n, D.p = a;
				}
			}
			if (i = p2, o = m2, m2 = null, i !== null && (p2 = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) (n = (0, i[c])(o)) !== void 0 && e.finished.finally(n);
			c2 & 3 && x4(), c3(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === g2 ? h2++ : (h2 = 0, g2 = t) : (h2 = 0, g2 = null), l3(0, !1);
		}
	}
	function b4(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache) != null && (e.pooledCache = null, td(t));
	}
	function x4() {
		return f2 !== null && (f2.skipTransition(), f2 = null), _4(), v4(), y4(), S4();
	}
	function S4() {
		if (X !== 5) return !1;
		var e = o2, t = l2;
		l2 = 0;
		var n = wn(c2), r = E.T, a = D.p;
		try {
			D.p = 32 > n ? 32 : n, E.T = null, n = u2, u2 = null;
			var o = o2, s = c2;
			if (X = 0, s2 = o2 = null, c2 = 0, W & 6) throw Error(i(331));
			var c = W;
			if (W |= 4, uy(o.current), ny(o, o.current, s, n), W = c, l3(0, !1), rn && typeof rn.onPostCommitFiberRoot == "function") try {
				rn.onPostCommitFiberRoot(nn, o);
			} catch {}
			return !0;
		} finally {
			D.p = a, E.T = r, b4(e, t);
		}
	}
	function C4(e, t, n) {
		t = pl(n, t), t = bg(e.stateNode, t, 2), (e = df(e, t, 2)) !== null && (yn(e, 2), c3(e));
	}
	function Z(e, t, n) {
		if (e.tag === 3) C4(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				C4(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (a2 === null || !a2.has(r))) {
					e = pl(n, e), n = xg(2), (r = df(t, n, 2)) !== null && (Sg(n, r, t, e), yn(r, 2), c3(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function w4(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new my();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else (i = r.get(t)) === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (vy = !0, i.add(n), e = T4.bind(null, e, t, n), t.then(e, e));
	}
	function T4(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, G === e && (q & n) === n && (Y === 4 || Y === 3 && (q & 62914560) === q && 300 > k() - t2 ? W & 2 ? Sy |= n : e4(e, 0) : Sy |= n, wy === q && (wy = 0)), c3(e);
	}
	function E4(e, t) {
		t === 0 && (t = _n()), (e = Tc(e, t)) !== null && (yn(e, t), c3(e));
	}
	function e3(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), E4(e, n);
	}
	function t3(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), E4(e, n);
	}
	var n3 = null, r3 = null, i3 = !1, a3 = !1, o3 = !1, s3 = 0;
	function c3(e) {
		e !== r3 && e.next === null && (r3 === null ? n3 = r3 = e : r3 = r3.next = e), a3 = !0, i3 || (i3 = !0, T6(function() {
			W & 6 ? _t(St, u3) : d3();
		}));
	}
	function l3(e, t) {
		if (!o3 && a3) {
			o3 = !0;
			do
				for (var n = !1, r = n3; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - on(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, m3(r, a));
						} else a = q, !((a = pn(r, r === G ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1)) & 3) || mn(r, a) || (n = !0, m3(r, a));
					}
					r = r.next;
				}
			while (n);
			o3 = !1;
		}
	}
	function u3() {
		d3();
	}
	function d3() {
		a3 = i3 = !1;
		var e = 0;
		s3 !== 0 && function() {
			var e = window.event;
			return e && e.type === "popstate" ? e !== b6 && (b6 = e, !0) : (b6 = null, !1);
		}() && (e = s3);
		for (var t = k(), n = null, r = n3; r !== null;) {
			var i = r.next, a = f3(r, t);
			a === 0 ? (r.next = null, n === null ? n3 = i : n.next = i, i === null && (r3 = n)) : (n = r, (e !== 0 || a & 3) && (a3 = !0)), r = i;
		}
		X !== 0 && X !== 5 || l3(e, !1), s3 !== 0 && (s3 = 0);
	}
	function f3(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - on(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = gn(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = G, n = q, n = pn(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (J === 2 || J === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && vt(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || mn(e, n)) {
			if ((t = n & -n) === e.callbackPriority) return t;
			switch (r !== null && vt(r), wn(n)) {
				case 2:
				case 8:
					n = Ct;
					break;
				case 32:
					n = wt;
					break;
				case 268435456:
					n = Et;
					break;
				default: n = wt;
			}
			return r = p3.bind(null, e), n = _t(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && vt(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function p3(e, t) {
		if (X !== 0 && X !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (x4() && e.callbackNode !== n) return null;
		var r = q;
		return (r = pn(e, e === G ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)) === 0 ? null : (x2(e, r, t), f3(e, k()), e.callbackNode != null && e.callbackNode === n ? p3.bind(null, e) : null);
	}
	function m3(e, t) {
		if (x4()) return null;
		x2(e, t, !0);
	}
	function h3() {
		if (s3 === 0) {
			var e = od;
			e === 0 && (e = ln, !((ln <<= 1) & 261888) && (ln = 256)), s3 = e;
		}
		return s3;
	}
	function g3(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : bi(e);
	}
	for (var _3 = 0; _3 < fc.length; _3++) {
		var v3 = fc[_3];
		pc(v3.toLowerCase(), "on" + (v3[0].toUpperCase() + v3.slice(1)));
	}
	pc(ic, "onAnimationEnd"), pc(ac, "onAnimationIteration"), pc(oc, "onAnimationStart"), pc("dblclick", "onDoubleClick"), pc("focusin", "onFocus"), pc("focusout", "onBlur"), pc(sc, "onTransitionRun"), pc(cc, "onTransitionStart"), pc(lc, "onTransitionCancel"), pc(uc, "onTransitionEnd"), br("onMouseEnter", ["mouseout", "mouseover"]), br("onMouseLeave", ["mouseout", "mouseover"]), br("onPointerEnter", ["pointerout", "pointerover"]), br("onPointerLeave", ["pointerout", "pointerover"]), yr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), yr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), yr("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), yr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), yr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), yr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var y3 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), b3 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(y3));
	function x3(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						vc(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						vc(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[ir];
		n === void 0 && (n = t[ir] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (T3(t, e, 2, !1), n.add(r));
	}
	function S3(e, t, n) {
		var r = 0;
		t && (r |= 4), T3(n, e, r, t);
	}
	var C3 = "_reactListening" + Math.random().toString(36).slice(2);
	function w3(e) {
		if (!e[C3]) {
			e[C3] = !0, _r.forEach(function(t) {
				t !== "selectionchange" && (b3.has(t) || S3(t, !1, e), S3(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[C3] || (t[C3] = !0, S3("selectionchange", !1, t));
		}
	}
	function T3(e, t, n, r) {
		switch (u5(t)) {
			case 2:
				var i = i5;
				break;
			case 8:
				i = a5;
				break;
			default: i = o5;
		}
		n = i.bind(null, t, n, e), i = void 0, !ia || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function E3(e, t, n, r, i) {
		var o = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if ((s = dr(c)) === null) return;
					if ((l = s.tag) === 5 || l === 6 || l === 26 || l === 27) {
						r = o = s;
						continue e;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		ta(function() {
			var r = o, i = Ci(n), s = [];
			e: {
				var c = dc.get(e);
				if (c !== void 0) {
					var l = ha, u = e;
					switch (e) {
						case "keypress": if (ua(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = oo;
							break;
						case "focusin":
							u = "focus", l = wa;
							break;
						case "focusout":
							u = "blur", l = wa;
							break;
						case "beforeblur":
						case "afterblur":
							l = wa;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = Sa;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = Ca;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = lo;
							break;
						case ic:
						case ac:
						case oc:
							l = Ta;
							break;
						case uc:
							l = uo;
							break;
						case "scroll":
						case "scrollend":
							l = _a;
							break;
						case "wheel":
							l = fo;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Ea;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = so;
							break;
						case "submit":
							l = co;
							break;
						case "toggle":
						case "beforetoggle": l = j;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, (g = g.tag) !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = na(m, p)) != null && d.push(e6(m, g, h)), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== Si && (u = n.relatedTarget || n.fromElement) && (dr(u) || u[rr])) break e;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, (l = l ? dr(l) : null) !== null && (f = a(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = Sa, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = so, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : pr(c), h = l == null ? u : pr(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, dr(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? C(c, l, n6) : null, c !== null && r6(s, u, c, d, !1), l !== null && f !== null && r6(s, f, l, d, !0)));
				}
				e: {
					if (c = r ? pr(r) : window, (l = c.nodeName && c.nodeName.toLowerCase()) === "select" || l === "input" && c.type === "file") var _ = ns;
					else if (wo(c)) {
						if (rs) _ = ds;
						else {
							_ = ls;
							var v = cs;
						}
					} else !(l = c.nodeName) || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && _i(r.elementType) && (_ = ns) : _ = us;
					if (_ &&= _(e, r)) {
						M(s, _, n, i);
						break e;
					}
					v && v(e, c, r);
				}
				switch (v = r ? pr(r) : window, e) {
					case "focusin":
						(wo(v) || v.contentEditable === "true") && (xs = v, Ss = r, Cs = null);
						break;
					case "focusout":
						Cs = Ss = xs = null;
						break;
					case "mousedown":
						ws = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						ws = !1, Ts(s, n, i);
						break;
					case "selectionchange": if (bs) break;
					case "keydown":
					case "keyup": Ts(s, n, i);
				}
				var y;
				if (mo) e: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break e;
						case "compositionend":
							b = "onCompositionEnd";
							break e;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break e;
					}
					b = void 0;
				}
				else So ? bo(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (_o && n.locale !== "ko" && (So || b !== "onCompositionStart" ? b === "onCompositionEnd" && So && (y = la()) : (oa = i, sa = "value" in oa ? oa.value : oa.textContent, So = !0)), v = t6(r, b), 0 < v.length && (b = new eo(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), (y || (y = xo(n)) !== null) && (b.data = y))), (y = go ? function(e, t) {
					switch (e) {
						case "compositionend": return xo(t);
						case "keypress": return t.which === 32 ? (yo = !0, vo) : null;
						case "textInput": return (e = t.data) === vo && yo ? null : e;
						default: return null;
					}
				}(e, n) : function(e, t) {
					if (So) return e === "compositionend" || !mo && bo(e, t) ? (e = la(), ca = sa = oa = null, So = !1, e) : null;
					switch (e) {
						case "paste": return null;
						case "keypress":
							if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
								if (t.char && 1 < t.char.length) return t.char;
								if (t.which) return String.fromCharCode(t.which);
							}
							return null;
						case "compositionend": return _o && t.locale !== "ko" ? null : t.data;
						default: return null;
					}
				}(e, n)) && (b = t6(r, "onBeforeInput"), 0 < b.length && (v = new eo("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), function(e, t, n, r, i) {
					if (t === "submit" && n && n.stateNode === i) {
						var a = g3((i[nr] || null).action), o = r.submitter;
						o && (t = (t = o[nr] || null) ? g3(t.formAction) : o.getAttribute("formAction")) !== null && (a = t, o = null);
						var s = new ha("action", "action", null, r, i);
						e.push({
							event: s,
							listeners: [{
								instance: null,
								listener: function() {
									if (r.defaultPrevented) {
										if (s3 !== 0) {
											var e = new FormData(i, o);
											yh(n, {
												pending: !0,
												data: e,
												method: i.method,
												action: a
											}, null, e);
										}
									} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), yh(n, {
										pending: !0,
										data: e,
										method: i.method,
										action: a
									}, a, e));
								},
								currentTarget: i
							}]
						});
					}
				}(s, e, r, n, i);
			}
			x3(s, t);
		});
	}
	function e6(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function t6(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if ((i = i.tag) !== 5 && i !== 26 && i !== 27 || a === null || ((i = na(e, n)) != null && r.unshift(e6(e, i, a)), (i = na(e, t)) != null && r.push(e6(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function n6(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function r6(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = na(n, a)) != null && o.unshift(e6(n, l, c)) : i || (l = na(n, a)) != null && o.push(e6(n, l, c))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var i6 = /\r\n?/g, a6 = /\u0000|\uFFFD/g;
	function o6(e) {
		return (typeof e == "string" ? e : "" + e).replace(i6, "\n").replace(a6, "");
	}
	function s6(e, t) {
		return t = o6(t), o6(e) === t;
	}
	function $(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || pi(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && pi(e, "" + r);
				else return;
				break;
			case "className":
				Er(e, "class", r);
				break;
			case "tabIndex":
				Er(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Er(e, n, r);
				break;
			case "style":
				gi(e, r, o);
				return;
			case "data": if (t !== "object") {
				Er(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = bi(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && $(e, t, "name", a.name, a, null), $(e, t, "formEncType", a.formEncType, a, null), $(e, t, "formMethod", a.formMethod, a, null), $(e, t, "formTarget", a.formTarget, a, null)) : ($(e, t, "encType", a.encType, a, null), $(e, t, "method", a.method, a, null), $(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = bi(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = xi);
				return;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if ((n = r.__html) != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = bi(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				Q("beforetoggle", e), Q("toggle", e), Tr(e, "popover", r);
				break;
			case "xlinkActuate":
				ei(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				ei(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				ei(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				ei(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				ei(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				ei(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				ei(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				ei(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				ei(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Tr(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = vi.get(n) || n, Tr(e, n, r);
			else return;
		}
		A = !0;
	}
	function c6(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				gi(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if ((n = r.__html) != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") pi(e, r);
				else if (typeof r == "number" || typeof r == "bigint") pi(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = xi);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!vr.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[nr] || null, typeof (t = t == null ? null : t[n]) == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break e;
					}
					A = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Tr(e, n, r);
				}
				return;
		}
		A = !0;
	}
	function l6(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				Q("error", e), Q("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: $(e, t, o, s, n, null);
					}
				}
				a && $(e, t, "srcSet", n.srcSet, n, null), r && $(e, t, "src", n.src, n, null);
				return;
			case "input":
				Q("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: $(e, t, r, d, n, null);
					}
				}
				ci(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in Q("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a]) != null) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: $(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && ui(e, !!r, n, !0) : ui(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in Q("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s]) != null) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: $(e, t, s, c, n, null);
				}
				fi(e, r, a, o);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l]) != null && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : $(e, t, l, r, n, null));
				return;
			case "dialog":
				Q("beforetoggle", e), Q("toggle", e), Q("cancel", e), Q("close", e);
				break;
			case "iframe":
			case "object":
				Q("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < y3.length; r++) Q(y3[r], e);
				break;
			case "image":
				Q("error", e), Q("load", e);
				break;
			case "details":
				Q("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Q("error", e), Q("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u]) != null) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: $(e, t, u, r, n, null);
				}
				return;
			default: if (_i(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d]) !== void 0 && c6(e, t, d, r, n, void 0);
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c]) != null && $(e, t, c, r, n, null);
	}
	var u6 = {};
	function d6(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || $(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (A = !0), o = m;
							break;
						case "name":
							m !== f && (A = !0), a = m;
							break;
						case "checked":
							m !== f && (A = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (A = !0), d = m;
							break;
						case "value":
							m !== f && (A = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (A = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				si(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || $(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (A = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (A = !0), c = o;
						break;
					case "multiple": o !== l && (A = !0), s = o;
					default: o !== l && $(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? ui(e, !!n, n ? [] : "", !1) : ui(e, !!n, t, !0)) : ui(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: $(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (A = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (A = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && $(e, t, s, a, r, o);
				}
				di(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : $(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (A = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : $(e, t, l, p, r, m));
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && $(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: $(e, t, u, p, r, m);
				}
				return;
			default: if (_i(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && c6(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || c6(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $(e, t, f, p, r, m);
	}
	function f6(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	var p6 = null, m6 = null;
	function h6(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function g6(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function _6(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function v6(e, t, n, r) {
		return n = h6(n).createElement(e), n[tr] = r, n[nr] = t, l6(n, e, t), hr(n), n;
	}
	function y6(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var b6 = null, x6 = typeof setTimeout == "function" ? setTimeout : void 0, S6 = typeof clearTimeout == "function" ? clearTimeout : void 0, C6 = typeof Promise == "function" ? Promise : void 0, w6 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : x6, T6 = typeof queueMicrotask == "function" ? queueMicrotask : C6 === void 0 ? x6 : function(e) {
		return C6.resolve(null).then(e).catch(E6);
	};
	function E6(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function eb(e) {
		return e === "head";
	}
	function tb(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if ((n = i.data) === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), t7(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") _8(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, _8(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[cr] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && _8(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		t7(t);
	}
	function nb(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if ((n = r.data) === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function rb(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), (n = getComputedStyle(e)).display === "inline") {
			if ((t = e.getClientRects()).length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function ib(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, (n = t.margin) == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function ab(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function ob(e) {
		return ab(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function sb(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return ab(t, n, e);
	}
	function cb(e) {
		return e.documentElement.clientHeight;
	}
	function lb(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function ub(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	function db(e) {
		return {
			name: e,
			group: new ub("group", e),
			imagePair: new ub("image-pair", e),
			old: new ub("old", e),
			new: new ub("new", e)
		};
	}
	function fb(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	function pb(e, t, n, r) {
		return g(e).addEventListener(t, n, r), !1;
	}
	function mb(e, t, n, r) {
		return g(e).removeEventListener(t, n, r), !1;
	}
	function hb(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function gb(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function _b(e, t, n, r) {
		if (e.length === 0) return -1;
		r = gb(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && gb(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	function vb(e, t) {
		return e.tag !== 6 && (e = g(e), function(e, t) {
			function n() {
				r = !0;
			}
			if (e.ownerDocument.activeElement === e) return !0;
			var r = !1;
			try {
				e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
			} finally {
				e.ownerDocument.removeEventListener("focus", n, !0);
			}
			return r;
		}(e, t));
	}
	function yb(e, t) {
		return t.push(e), !1;
	}
	function bb(e, t) {
		return e.tag === 6 ? !1 : (e = g(e)) === t || e.contains(t) ? (t.blur(), !0) : !1;
	}
	function xb(e, t) {
		return e.tag === 6 || (e = g(e), t.observe(e)), !1;
	}
	ub.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : w({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, ub.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, ub.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	}, fb.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null) !== null && r.aborted)) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (_b(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = hb(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), u(this._fragmentFiber.child, !1, pb, e, s, r);
			}
			this._eventListeners = a;
		}
	}, fb.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = _b(r, e, t, n)) !== -1) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = hb(i.optionsOrUseCapture), u(this._fragmentFiber.child, !1, mb, e, n, i), r.splice(t, 1), a !== null && a();
		}
	}, fb.prototype.dispatchEvent = function(e) {
		var t = d(this._fragmentFiber);
		if (t === null) return !0;
		t = g(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, hb(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, hb(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, fb.prototype.focus = function(e) {
		u(this._fragmentFiber.child, !0, vb, e, void 0, void 0);
	}, fb.prototype.focusLast = function(e) {
		var t = [];
		u(this._fragmentFiber.child, !0, yb, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !vb(t[n], e); n--);
	}, fb.prototype.blur = function() {
		var e = d(this._fragmentFiber);
		e !== null && (e = g(e), (e = h6(e).activeElement) !== null && u(this._fragmentFiber.child, !1, bb, e, void 0, void 0));
	}, fb.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), u(this._fragmentFiber.child, !1, xb, e, void 0, void 0);
	}, fb.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), u(this._fragmentFiber.child, !1, Sb, e, void 0, void 0);
			for (var n = t = 0; n < Cb.length; n++) {
				var r = Cb[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Cb[t++] = r;
			}
			Cb.length = t;
		}
	};
	function Sb(e, t) {
		return e.tag === 6 || (e = g(e), t.unobserve(e)), !1;
	}
	var Cb = [], wb = !1;
	function Tb(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = g(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	function Eb(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	fb.prototype.getClientRects = function() {
		var e = [];
		return u(this._fragmentFiber.child, !1, Tb, e, void 0, void 0), e;
	}, fb.prototype.getRootNode = function(e) {
		var t = d(this._fragmentFiber);
		return t === null ? this : g(t).getRootNode(e);
	}, fb.prototype.compareDocumentPosition = function(e) {
		var t = d(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		u(this._fragmentFiber.child, !1, yb, n, void 0, void 0);
		var r = g(t);
		if (n.length === 0) {
			if (n = r, f(this._fragmentFiber)) {
				e: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break e;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && ((n = p(t)[1]) === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = g(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = g(n[0]), i = g(n[n.length - 1]);
		var a = f(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, (t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o) & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || function(e, t, n, r, i) {
			var a = dr(i);
			if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
				if (n = !!a) e: {
					for (; a !== null;) {
						if (a.tag === 7 && (a === t || a.alternate === t)) {
							n = !0;
							break e;
						}
						a = a.return;
					}
					n = !1;
				}
				return n;
			}
			if (e & Node.DOCUMENT_POSITION_CONTAINS) {
				if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
				e: {
					for (a = t, t = d(t); a !== null;) {
						if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
							a = !0;
							break e;
						}
						a = a.return;
					}
					a = !1;
				}
				return a;
			}
			return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && ((t = C(n, a, ee)) === null ? t = !1 : (u(t, !0, x, a, n), a = v, v = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && ((t = C(r, a, ee)) === null ? t = !1 : (u(t, !0, S, a, r), a = v, b = v = null, t = a !== null)), t) : !1;
		}(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	}, fb.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		u(this._fragmentFiber.child, !1, yb, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = p(this._fragmentFiber);
			if ((r = n ? r[1] || r[0] || d(this._fragmentFiber) : r[0] || r[1]) === null) return;
			if (r.tag === 6) {
				e = g(r), Eb(e, n);
				return;
			}
			if ((r = g(r)).nodeType !== 9) {
				if (r.nodeType === 11) {
					(n = "host" in r ? r.host : null) !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = g(a), Eb(a, n)) : g(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function e8(e, t) {
		return e = g(e), t8(e, t), !1;
	}
	function t8(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function n8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, hb(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Cb.length; i++) {
				var a = Cb[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Cb[r++] = a);
			}
			Cb.length = r, n.observe(e);
		}), t8(e, t));
	}
	function r8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, hb(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? function(e, t, n) {
				Cb.push({
					fragmentInstance: e,
					observer: t,
					instance: n
				}), wb || (wb = !0, function(e) {
					w6(function() {
						w6(function(t) {
							return e(t);
						});
					});
				}(function() {
					wb = !1;
					var e = Cb;
					Cb = [];
					for (var t = 0; t < e.length; t++) {
						var n = e[t];
						n.observer.unobserve(n.instance);
					}
				}));
			}(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function i8(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					i8(n), ur(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function a8(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[cr]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if ((a = e.getAttribute("rel")) === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (((a = e.getAttribute("src")) !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if ((e = d8(e.nextSibling)) === null) break;
		}
		return null;
	}
	function o8(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = d8(e.nextSibling)) === null) return null;
		return e;
	}
	function s8(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = d8(e.nextSibling)) === null) return null;
		return e;
	}
	function c8(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function l8(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function u8(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function d8(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if ((t = e.data) === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var f8 = null;
	function p8(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return d8(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function m8(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function h8(e, t, n) {
		switch (t = h6(n), e) {
			case "html":
				if (!(e = t.documentElement)) throw Error(i(452));
				return e;
			case "head":
				if (!(e = t.head)) throw Error(i(453));
				return e;
			case "body":
				if (!(e = t.body)) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function g8(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && $(e, t, r, null, u6, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === xi && (e.onclick = null), ur(e);
	}
	function _8(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		ur(e);
	}
	var v8 = /* @__PURE__ */ new Map(), y8 = /* @__PURE__ */ new Set();
	function b8(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var x8 = D.d;
	D.d = {
		f: function() {
			var e = x8.f(), t = T2();
			return e || t;
		},
		r: function(e) {
			var t = fr(e);
			t !== null && t.tag === 5 && t.type === "form" ? xh(t) : x8.r(e);
		},
		D: function(e) {
			x8.D(e), C8("dns-prefetch", e, null);
		},
		C: function(e, t) {
			x8.C(e, t), C8("preconnect", e, t);
		},
		L: function(e, t, n) {
			x8.L(e, t, n);
			var r = S8;
			if (r && e && t) {
				var i = "link[rel=\"preload\"][as=\"" + oi(t) + "\"]";
				t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + oi(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + oi(n.imageSizes) + "\"]")) : i += "[href=\"" + oi(e) + "\"]";
				var a = i;
				switch (t) {
					case "style":
						a = T8(e);
						break;
					case "script": a = nx(e);
				}
				if (!(v8.has(a) || (e = w({
					rel: "preload",
					href: t === "image" && n && n.imageSrcSet ? void 0 : e,
					as: t
				}, n), v8.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(E8(a)) || t === "script" && r.querySelector(rx(a))))) {
					var o = r.createElement("link");
					l6(o, "link", e), t === "style" && (o[lr] = !0, o.onload = o.onerror = function() {
						gr(o);
					}), hr(o), r.head.appendChild(o);
				}
			}
		},
		m: function(e, t) {
			x8.m(e, t);
			var n = S8;
			if (n && e) {
				var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + oi(r) + "\"][href=\"" + oi(e) + "\"]", a = i;
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": a = nx(e);
				}
				if (!v8.has(a) && (e = w({
					rel: "modulepreload",
					href: e
				}, t), v8.set(a, e), n.querySelector(i) === null)) {
					switch (r) {
						case "audioworklet":
						case "paintworklet":
						case "serviceworker":
						case "sharedworker":
						case "worker":
						case "script": if (n.querySelector(rx(a))) return;
					}
					r = n.createElement("link"), l6(r, "link", e), hr(r), n.head.appendChild(r);
				}
			}
		},
		X: function(e, t) {
			x8.X(e, t);
			var n = S8;
			if (n && e) {
				var r = mr(n).hoistableScripts, i = nx(e), a = r.get(i);
				a || ((a = n.querySelector(rx(i))) || (e = w({
					src: e,
					async: !0
				}, t), (t = v8.get(i)) && sx(e, t), a = n.createElement("script"), hr(a), l6(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		},
		S: function(e, t, n) {
			x8.S(e, t, n);
			var r = S8;
			if (r && e) {
				var i = mr(r).hoistableStyles, a = T8(e);
				t ||= "default";
				var o = i.get(a);
				if (!o) {
					var s = {
						loading: 0,
						preload: null
					};
					if (o = r.querySelector(E8(a))) s.loading = 5;
					else {
						e = w({
							rel: "stylesheet",
							href: e,
							"data-precedence": t
						}, n), (n = v8.get(a)) && ox(e, n);
						var c = o = r.createElement("link");
						hr(c), l6(c, "link", e), c._p = new Promise(function(e, t) {
							c.onload = e, c.onerror = t;
						}), c.addEventListener("load", function() {
							s.loading |= 1;
						}), c.addEventListener("error", function() {
							s.loading |= 2;
						}), s.loading |= 4, ax(o, t, r);
					}
					o = {
						type: "stylesheet",
						instance: o,
						count: 1,
						state: s
					}, i.set(a, o);
				}
			}
		},
		M: function(e, t) {
			x8.M(e, t);
			var n = S8;
			if (n && e) {
				var r = mr(n).hoistableScripts, i = nx(e), a = r.get(i);
				a || ((a = n.querySelector(rx(i))) || (e = w({
					src: e,
					async: !0,
					type: "module"
				}, t), (t = v8.get(i)) && sx(e, t), a = n.createElement("script"), hr(a), l6(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		}
	};
	var S8 = typeof document > "u" ? null : document;
	function C8(e, t, n) {
		var r = S8;
		if (r && typeof t == "string" && t) {
			var i = oi(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), y8.has(i) || (y8.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), l6(t, "link", e), hr(t), r.head.appendChild(t)));
		}
	}
	function w8(e, t, n, r) {
		var a = (a = rt.current) ? b8(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = T8(n.href), t = mr(a).hoistableStyles, (r = t.get(n)) || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = T8(n.href);
					var o = mr(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(E8(e))) ? o._p || (s.instance = o, s.state.loading = 5) : ((o = v8.get(e)) || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, v8.set(e, o)), tx(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, typeof (n = n.src) == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = nx(n), t = mr(a).hoistableScripts, (r = t.get(n)) || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function T8(e) {
		return "href=\"" + oi(e) + "\"";
	}
	function E8(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function ex(e) {
		return w({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function tx(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[lr]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[lr] = !0, t.onload = t.onerror = gr.bind(null, t), l6(t, "link", n), hr(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function nx(e) {
		return "[src=\"" + oi(e) + "\"]";
	}
	function rx(e) {
		return "script[async]" + e;
	}
	function ix(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + oi(n.href) + "\"]");
				if (r) return t.instance = r, hr(r), r;
				var a = w({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), hr(r), l6(r, "style", a), ax(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = T8(n.href);
				var o = e.querySelector(E8(a));
				if (o) return t.state.loading |= 4, t.instance = o, hr(o), o;
				r = ex(n), (a = v8.get(a)) && ox(r, a), o = (e.ownerDocument || e).createElement("link"), hr(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), l6(o, "link", r), t.state.loading |= 4, ax(o, n.precedence, e), t.instance = o;
			case "script": return o = nx(n.src), (a = e.querySelector(rx(o))) ? (t.instance = a, hr(a), a) : (r = n, (a = v8.get(o)) && (r = w({}, n), sx(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), hr(a), l6(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, ax(r, n.precedence, e));
		return t.instance;
	}
	function ax(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n).insertBefore(e, t.firstChild);
	}
	function ox(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function sx(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var cx = null;
	function lx(e, t, n) {
		if (cx === null) {
			var r = /* @__PURE__ */ new Map(), i = cx = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = cx, (r = i.get(n)) || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[cr] || a[tr] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function ux(e, t, n) {
		(e = e.ownerDocument || e).head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function dx(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function fx(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function px(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function mx(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += px(t), e.suspenseyImages.push(t)), e = yx.bind(e), t.decode().then(e, e));
	}
	function hx(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = T8(r.href), a = t.querySelector(E8(i));
				if (a) {
					typeof (t = a._p) == "object" && t && typeof t.then == "function" && (e.count++, e = vx.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, hr(a);
					return;
				}
				a = t.ownerDocument || t, r = ex(r), (i = v8.get(i)) && ox(r, i), a = a.createElement("link"), hr(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), l6(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = vx.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var gx = 0;
	function _x(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) xx(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function vx() {
		this.count--, _x(this);
	}
	function yx() {
		this.imgCount--, _x(this);
	}
	var bx = null;
	function xx(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, bx = /* @__PURE__ */ new Map(), t.forEach(Sx, e), bx = null, vx.call(e));
	}
	function Sx(e, t) {
		if (!(t.state.loading & 4)) {
			var n = bx.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), bx.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), (a = n.get(o) || r) === r && n.set(null, i), n.set(o, i), this.count++, r = vx.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e).insertBefore(i, e.firstChild), t.state.loading |= 4;
		}
	}
	var Cx = {
		$$typeof: se,
		Provider: null,
		Consumer: null,
		_currentValue: Ce,
		_currentValue2: Ce,
		_threadCount: 0
	};
	function wx(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = vn(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = vn(0), this.hiddenUpdates = vn(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function Tx(e, t, n, r, i, a) {
		i = function(e) {
			return e ? e = tl : tl;
		}(i), r.context === null ? r.context = i : r.pendingContext = i, r = uf(t), r.payload = { element: n }, (a = a === void 0 ? null : a) !== null && (r.callback = a), (n = df(e, r, t)) !== null && (b2(n, e, t), ff(n, e, t));
	}
	function Ex(e, t) {
		if ((e = e.memoizedState) !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function e5(e, t) {
		Ex(e, t), (e = e.alternate) && Ex(e, t);
	}
	function t5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Tc(e, 67108864);
			t !== null && b2(t, e, 67108864), e5(e, 67108864);
		}
	}
	function n5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = _2();
			t = Cn(t);
			var n = Tc(e, t);
			n !== null && b2(n, e, t), e5(e, t);
		}
	}
	var r5 = !0;
	function i5(e, t, n, r) {
		var i = E.T;
		E.T = null;
		var a = D.p;
		try {
			D.p = 2, o5(e, t, n, r);
		} finally {
			D.p = a, E.T = i;
		}
	}
	function a5(e, t, n, r) {
		var i = E.T;
		E.T = null;
		var a = D.p;
		try {
			D.p = 8, o5(e, t, n, r);
		} finally {
			D.p = a, E.T = i;
		}
	}
	function o5(e, t, n, r) {
		if (r5) {
			var i = s5(r);
			if (i === null) E3(e, t, r, c5, n), y5(e, r);
			else if (function(e, t, n, r, i) {
				switch (t) {
					case "focusin": return f5 = b5(f5, e, t, n, r, i), !0;
					case "dragenter": return p5 = b5(p5, e, t, n, r, i), !0;
					case "mouseover": return m5 = b5(m5, e, t, n, r, i), !0;
					case "pointerover":
						var a = i.pointerId;
						return h5.set(a, b5(h5.get(a) || null, e, t, n, r, i)), !0;
					case "gotpointercapture": return a = i.pointerId, g5.set(a, b5(g5.get(a) || null, e, t, n, r, i)), !0;
				}
				return !1;
			}(i, e, t, n, r)) r.stopPropagation();
			else if (y5(e, r), t & 4 && -1 < v5.indexOf(e)) {
				for (; i !== null;) {
					var a = fr(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if ((a = a.stateNode).current.memoizedState.isDehydrated) {
								var o = fn(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - on(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									c3(a), !(W & 6) && (r2 = k() + 500, l3(0, !1));
								}
							}
							break;
						case 31:
						case 13: (s = Tc(a, 2)) !== null && b2(s, a, 2), T2(), e5(a, 2);
					}
					if ((a = s5(r)) === null && E3(e, t, r, c5, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else E3(e, t, r, null, n);
		}
	}
	function s5(e) {
		return e = Ci(e), l5(e);
	}
	var c5 = null;
	function l5(e) {
		if (c5 = null, (e = dr(e)) !== null) {
			var t = a(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if ((e = o(t)) !== null) return e;
					e = null;
				} else if (n === 31) {
					if ((e = s(t)) !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return c5 = e, null;
	}
	function u5(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (xt()) {
				case St: return 2;
				case Ct: return 8;
				case wt:
				case Tt: return 32;
				case Et: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var d5 = !1, f5 = null, p5 = null, m5 = null, h5 = /* @__PURE__ */ new Map(), g5 = /* @__PURE__ */ new Map(), _5 = [], v5 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function y5(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				f5 = null;
				break;
			case "dragenter":
			case "dragleave":
				p5 = null;
				break;
			case "mouseover":
			case "mouseout":
				m5 = null;
				break;
			case "pointerover":
			case "pointerout":
				h5.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": g5.delete(t.pointerId);
		}
	}
	function b5(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = fr(t)) !== null && t5(t)) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i)), e;
	}
	function x5(e) {
		var t = dr(e.target);
		if (t !== null) {
			var n = a(t);
			if (n !== null) {
				if ((t = n.tag) === 13) {
					if ((t = o(n)) !== null) {
						e.blockedOn = t, En(e.priority, function() {
							n5(n);
						});
						return;
					}
				} else if (t === 31) {
					if ((t = s(n)) !== null) {
						e.blockedOn = t, En(e.priority, function() {
							n5(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function S5(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = s5(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				Si = r, n.target.dispatchEvent(r), Si = null;
			} else return (t = fr(n)) !== null && t5(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function C5(e, t, n) {
		S5(e) && n.delete(t);
	}
	function w5() {
		d5 = !1, f5 !== null && S5(f5) && (f5 = null), p5 !== null && S5(p5) && (p5 = null), m5 !== null && S5(m5) && (m5 = null), h5.forEach(C5), g5.forEach(C5);
	}
	function T5(e, n) {
		e.blockedOn === n && (e.blockedOn = null, d5 || (d5 = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, w5)));
	}
	var E5 = null;
	function e7(e) {
		E5 !== e && (E5 = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			E5 === e && (E5 = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (l5(r || n) === null) continue;
					break;
				}
				var a = fr(n);
				a !== null && (e.splice(t, 3), t -= 3, yh(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function t7(e) {
		function t(t) {
			return T5(t, e);
		}
		f5 !== null && T5(f5, e), p5 !== null && T5(p5, e), m5 !== null && T5(m5, e), h5.forEach(t), g5.forEach(t);
		for (var n = 0; n < _5.length; n++) {
			var r = _5[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < _5.length && (n = _5[0]).blockedOn === null;) x5(n), n.blockedOn === null && _5.shift();
		if ((n = (e.ownerDocument || e).$$reactFormReplay) != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[nr] || null;
			if (typeof a == "function") o || e7(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[nr] || null) s = o.formAction;
					else if (l5(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), e7(n);
			}
		}
	}
	function n7() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function r7(e) {
		this._internalRoot = e;
	}
	function i7(e) {
		this._internalRoot = e;
	}
	i7.prototype.render = r7.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		Tx(t.current, _2(), e, t, null, null);
	}, i7.prototype.unmount = r7.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			Tx(e.current, 2, null, e, null, null), T2(), t[rr] = null;
		}
	}, i7.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = Tn();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < _5.length && t !== 0 && t < _5[n].priority; n++);
			_5.splice(n, 0, e), n === 0 && x5(e);
		}
	};
	var a7 = n.version;
	if (a7 !== "19.3.1") throw Error(i(527, a7, "19.3.1"));
	D.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = function(e) {
			var t = e.alternate;
			if (!t) {
				if ((t = a(e)) === null) throw Error(i(188));
				return t === e ? e : null;
			}
			for (var n = e, r = t;;) {
				var o = n.return;
				if (o === null) break;
				var s = o.alternate;
				if (s === null) {
					if ((r = o.return) !== null) {
						n = r;
						continue;
					}
					break;
				}
				if (o.child === s.child) {
					for (s = o.child; s;) {
						if (s === n) return c(o), e;
						if (s === r) return c(o), t;
						s = s.sibling;
					}
					throw Error(i(188));
				}
				if (n.return !== r.return) n = o, r = s;
				else {
					for (var l = !1, u = o.child; u;) {
						if (u === n) {
							l = !0, n = o, r = s;
							break;
						}
						if (u === r) {
							l = !0, r = o, n = s;
							break;
						}
						u = u.sibling;
					}
					if (!l) {
						for (u = s.child; u;) {
							if (u === n) {
								l = !0, n = s, r = o;
								break;
							}
							if (u === r) {
								l = !0, r = s, n = o;
								break;
							}
							u = u.sibling;
						}
						if (!l) throw Error(i(189));
					}
				}
				if (n.alternate !== r) throw Error(i(190));
			}
			if (n.tag !== 3) throw Error(i(188));
			return n.stateNode.current === n ? e : t;
		}(t), e = e === null ? null : l(e), e = e === null ? null : e.stateNode;
	};
	var o7 = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: E,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var s7 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!s7.isDisabled && s7.supportsFiber) try {
			nn = s7.inject(o7), rn = s7;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11) throw Error(i(299));
		var n = !1, r = "", a = hg, o = gg, s = _g;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (a = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = function(e, t, n, r, i, a, o, s, c, l, u, d) {
			return e = new wx(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = rl(3, null, null, t), e.current = a, a.stateNode = e, t = ed(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
				element: r,
				isDehydrated: n,
				cache: t
			}, cf(a), e;
		}(e, 1, !1, null, null, n, r, null, a, o, s, n7), e[rr] = t.current, w3(e), new r7(t);
	};
})), 
// node_modules/react-dom/client.js
n = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = b();
})), 
// renderer/style.css?inline
S = /* @__PURE__ */ ((e, t, n) => (n = e == null ? {} : a(l(e)), p(o(n, "default", {
	value: e,
	enumerable: !0
}), e)))(h(), 1), ee = n(), C = ":root{color-scheme:light dark}:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}:root{--_brand:var(--brand-accent,#3451d1);--_on-brand:var(--brand-on-accent,#fff);--bg:light-dark(#f7f7f8,#0a0a0b);--surface:light-dark(#fff,#121214);--sunk:light-dark(#f1f1f3,#1a1a1d);--hover:light-dark(#f1f1f3,#222226);--raised:light-dark(#f1f1f3,#1a1a1d);--ink:light-dark(#0b0b0c,#fff);--ink-2:light-dark(#3a3a40,#d3d3d8);--muted:light-dark(#5a5a62,#a5a5ad);--faint:light-dark(#6b6b74,#8c8c95);--disabled:light-dark(#93939b,#6c6c74);--line:light-dark(#e6e6e9,#ffffff1a);--line-2:light-dark(#dadadf,#ffffff2e);--ctl:light-dark(#c4c4cc,#ffffff4d);--strong:light-dark(#000,#fff);--ink-fill:light-dark(#000,#fff);--on-ink:light-dark(#fff,#0a0a0b);--accent:var(--brand-accent-fill,light-dark(var(--_brand),color-mix(in srgb, var(--_brand) 86%, white)));--on-accent:var(--_on-brand);--accent-text:var(--brand-accent-text,light-dark(var(--_brand),color-mix(in srgb, var(--_brand) 45%, white)));--accent-hover:var(--brand-accent-hover,light-dark(color-mix(in srgb, var(--_brand) 80%, black),color-mix(in srgb, var(--_brand) 80%, white)));--accent-active:var(--brand-accent-active,light-dark(color-mix(in srgb, var(--_brand) 55%, black),color-mix(in srgb, var(--_brand) 60%, white)));--accent-soft:var(--brand-accent-soft,light-dark(color-mix(in srgb, var(--_brand) 8%, white),color-mix(in srgb, var(--_brand) 22%, #121214)));--tint:color-mix(in srgb, var(--_brand) 8%, transparent);--tint-2:color-mix(in srgb, var(--_brand) 14%, transparent);--ring:light-dark(color-mix(in srgb, var(--_brand) 35%, transparent),color-mix(in srgb, var(--_brand) 60%, transparent));--scrim:light-dark(#0a0a0b66,#0000009e);--b1:var(--_brand);--b2:light-dark(color-mix(in srgb, var(--_brand) 82%, white),color-mix(in srgb, var(--_brand) 82%, #121214));--b3:light-dark(color-mix(in srgb, var(--_brand) 64%, white),color-mix(in srgb, var(--_brand) 66%, #121214));--b4:light-dark(color-mix(in srgb, var(--_brand) 42%, white),color-mix(in srgb, var(--_brand) 52%, #121214));--b5:light-dark(color-mix(in srgb, var(--_brand) 30%, white),color-mix(in srgb, var(--_brand) 40%, #121214));--b6:light-dark(color-mix(in srgb, var(--_brand) 15%, white),color-mix(in srgb, var(--_brand) 30%, #121214));--b7:light-dark(color-mix(in srgb, var(--_brand) 8%, white),color-mix(in srgb, var(--_brand) 20%, #121214));--good:light-dark(#17713d,#4cc585);--good-bg:light-dark(#e5f5ec,#4cc58524);--warn:light-dark(#8a5410,#e0a24a);--warn-bg:light-dark(#fbf1df,#e0a24a24);--danger:light-dark(#c7281f,#ff7a70);--danger-bg:light-dark(#fbe8e6,#ff7a7024);--on-danger:#fff;--info:var(--brand-info,light-dark(color-mix(in srgb, var(--_brand) 80%, black),color-mix(in srgb, var(--_brand) 45%, white)));--info-bg:var(--accent-soft);--sev-critical:#e5484d;--sev-high:#f08c3a;--sev-medium:#f2c94c;--sev-low:#4bb8d0;--c1:light-dark(var(--_brand),color-mix(in srgb, var(--_brand) 75%, white));--c2:light-dark(#1f8f4e,#3fb578);--c3:light-dark(#2b2b2d,#e6e7e9);--c4:var(--b4);--c5:light-dark(#b8731a,#e0a24a);--c6:light-dark(#93939b,#8c8c95);--s1:0 1px 2px light-dark(#080a100d,#0006);--s2:0 2px 6px light-dark(#080a1014,#00000073);--s3:0 8px 24px light-dark(#080a101a,#0000008c), 0 2px 6px light-dark(#080a100d,#0006);--sans:var(--brand-font-sans,\"Geist\"), ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif;--mono:var(--brand-font-mono,\"Geist Mono\"), ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;--r-sm:4px;--r-md:6px;--r-lg:10px;--r-xl:16px;--r-pill:999px;--ease:cubic-bezier(.2,.8,.2,1);--dur-fast:.12s;--dur-base:.2s;--dur-slow:.32s}.brand-logo,.brand-mark{background:var(--ink);display:block;mask-size:contain;mask-repeat:no-repeat}.brand-logo{width:var(--brand-logo-width,96px);height:var(--brand-logo-height,24px);mask-position:0}.brand-mark{width:var(--brand-mark-size,24px);height:var(--brand-mark-size,24px);mask-position:50%}:root{--brand-accent:#3451d1;--brand-logo-width:104px;--brand-logo-height:24px}.brand-logo{mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20104%2024'%3e%3cpath%20fill='%23000'%20fill-rule='evenodd'%20d='M4%202h16a2%202%200%200%201%202%202v16a2%202%200%200%201-2%202H4a2%202%200%200%201-2-2V4a2%202%200%200%201%202-2Zm3%205v10h10V7H7Zm3%203h4v4h-4v-4Z'/%3e%3crect%20fill='%23000'%20x='32'%20y='8'%20width='70'%20height='8'%20rx='4'/%3e%3c/svg%3e\")}.brand-mark{mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%3e%3cpath%20fill='%23000'%20d='M4%202h16a2%202%200%200%201%202%202v16a2%202%200%200%201-2%202H4a2%202%200%200%201-2-2V4a2%202%200%200%201%202-2Zm3%205v10h10V7H7Zm3%203h4v4h-4v-4Z'%20fill-rule='evenodd'/%3e%3c/svg%3e\")}.importPage{min-inline-size:0}.interpreted{overflow-wrap:anywhere}.interpreted input[type=range]{width:100%;accent-color:var(--accent);min-height:36px}.interpreted .cardImage hui-image{width:100%;display:block}.interpreted .cardGlance{grid-template-columns:repeat(auto-fit,minmax(min(92px,100%),1fr));gap:8px;display:grid}.interpreted .cardGlance .entity{border:0;min-width:0}.interpreted .cardGlance .rowMain{text-align:center;flex-direction:column;display:flex}.interpreted .cardGlance .value{text-align:center;max-width:100%}.interpreted .cardImage,.interpreted .cardImage img{border-radius:var(--r-lg);width:100%;height:auto;display:block}.interpreted meter{width:100%;height:24px;accent-color:var(--accent);display:block}.interpreted meter[data-tone=yellow]{--meter:var(--warn)}.interpreted meter[data-tone=red]{--meter:var(--danger)}.interpreted meter[data-tone=green]{--meter:var(--good)}.interpreted meter::-webkit-meter-optimum-value{background:var(--meter,var(--accent))}.interpreted meter::-moz-meter-bar{background:var(--meter,var(--accent))}.interpreted .cardControls{flex-wrap:wrap;gap:8px;margin-top:12px;display:flex}.interpreted .forecast{gap:8px;margin:12px 0 0;padding:0;display:grid}.interpreted .forecast li{flex-wrap:wrap;justify-content:space-between;gap:8px;display:flex}.interpreted button,.groupTitle button{touch-action:manipulation}.importPage .importTitle{clip-path:inset(50%);white-space:nowrap;block-size:1px;inline-size:1px;margin:-1px;position:absolute;overflow:hidden}.importPage .importTabs{scroll-padding-inline:10px}.importPage .importTabs button{white-space:nowrap}.importPage .importNative{overflow-wrap:anywhere;--ha-card-border-radius:var(--r-xl);min-inline-size:0}.importPage .importNative>*{max-inline-size:100%;display:block}.importPage :is(.importNative,.importBadge):has(>[hidden]),.importPage :is(.importBadges,.importGroup,.importCards,.importHeader,.importFooter,.importGrid,.importStack):empty{display:none}.importPage .importHeader{grid-template-columns:minmax(0,1fr);gap:12px;display:grid}.importPage .importBadges{flex-wrap:wrap;align-items:center;gap:8px;min-width:0;display:flex}.importPage .importBadges.scrolling{scrollbar-width:thin;flex-wrap:nowrap;padding-block:4px;overflow-x:auto}.importPage .importBadge{flex:none;max-width:100%}.importPage .importHeader.center{--card-text-align:center}.importPage .importHeader.center .importBadges:not(.scrolling){justify-content:center}.importPage .importCards{align-items:start;gap:12px;min-width:0;display:grid}.importPage .importFooter{width:100%;margin-inline:auto}.importPage .importPanel{width:100%;min-width:0;margin-inline:auto}.importPage .importGallery{max-width:clamp(34rem,calc((100dvh - var(--bar) - 9rem)*1.5),78rem)}.importPage .importGallery .importStack{gap:14px}.importPage :is(.importGallery,.importHeader) .importMarkdown{--ha-card-background:transparent;background:0 0;border:0}.importPage .importGallery .importMarkdown{--card-text-align:center}.importPage .importGallery .importPhoto{background:var(--sunk);box-shadow:var(--s2);border:0;overflow:hidden}.importPage .importGallery .importPhoto>*{width:100%;height:auto}@media (width<=760px){.importPage .importCards{gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(140px,100%),1fr))!important}.importPage .importGallery .importStack{gap:10px}.importPage .importHeader.responsive{--card-text-align:center}.importPage .importHeader.responsive .importBadges:not(.scrolling){justify-content:center}}:host{--brand-font-sans:\"Home Reactor Geist\";--gap:20px;--pad:20px;--row:12px;--hit:36px;--safe:env(safe-area-inset-top,0px);font:400 14px/20px var(--sans);text-align:start;color:var(--ink);letter-spacing:normal;text-transform:none;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased}:host([data-density=compact]){--gap:14px;--pad:14px;--row:7px}*,:before,:after{box-sizing:border-box}[hidden]{display:none!important}button,a,input{font:inherit;letter-spacing:inherit;color:inherit;outline-offset:3px}a{text-decoration:none}button,a,.icon{min-width:0;min-height:var(--hit);cursor:pointer;text-align:start;border-radius:var(--r-md);transition:background var(--dur-fast) var(--ease);background:0 0;border:0;justify-content:center;align-items:center;gap:8px;padding:0;font-weight:500;display:inline-flex}button:disabled{cursor:default;opacity:.62}button:hover:not(:disabled),a:hover{background-color:var(--hover)}button:active:not(:disabled){background-color:var(--raised)}:focus-visible{outline:2px solid var(--accent-text)}strong,h1,h2,h3,p,figure{margin:0}strong{overflow-wrap:anywhere;font-weight:550}h1{letter-spacing:-.7px;overflow-wrap:anywhere;font-size:24px;font-weight:600;line-height:32px}h2{letter-spacing:-.25px;font-size:16px;font-weight:600;line-height:24px}h3{margin-block:18px 8px;font-size:14px;font-weight:550}p,small,.muted{color:var(--muted)}p{margin-block:4px;font-size:14px}small{overflow-wrap:anywhere;font-size:13px;font-weight:400;line-height:18px;display:block}svg{flex-shrink:0}svg.lucide{stroke-width:1.7px}svg.lucide[width=\"24\"]{width:18px;height:18px}.grow{flex:1;min-width:0}.primary,.outline,.weather{border:1px solid var(--line-2);background:var(--surface);box-shadow:none;white-space:normal;padding-inline:13px}.primary{color:var(--on-accent);background:var(--accent);border-color:var(--accent)}.primary:hover:not(:disabled){background:var(--accent-hover)}.link{color:var(--accent-text);padding-inline:6px;font-size:13px}.icon{min-width:var(--hit);height:var(--hit);color:var(--muted)}span.icon{cursor:auto}.shell{--nav:236px;--bar:calc(60px + var(--safe))}.shell.compactNav{--nav:68px}header,aside,main{background:var(--surface);z-index:9;position:fixed}header{inset:0 0 auto var(--nav);height:var(--bar);padding:var(--safe) 24px 0 20px;border-bottom:1px solid var(--line);align-items:center;gap:10px;display:flex}.crumb{text-overflow:ellipsis;white-space:nowrap;margin-inline-end:auto;font-weight:550;overflow:hidden}.globalSearch{color:var(--muted);background:var(--bg);border:1px solid var(--line);border-radius:var(--r-lg);justify-content:start;gap:8px;width:min(300px,36vw);padding:0 10px;font-size:13px;font-weight:400}kbd{font:500 12px/18px var(--sans);background:var(--surface);border:1px solid var(--line-2);border-radius:var(--r-sm);margin-inline-start:auto;padding-inline:5px}aside{width:var(--nav);border-right:1px solid var(--line);padding-bottom:env(safe-area-inset-bottom,0px);z-index:10;flex-direction:column;display:flex;inset:0 auto 0 0}aside nav{overscroll-behavior:contain;scrollbar-width:thin;flex:1;padding:0 12px 16px;overflow-y:auto}.brand{height:var(--bar);padding:var(--safe) 20px 0;flex-shrink:0;justify-content:space-between;align-items:center;display:flex}.brand button{letter-spacing:-.35px;gap:10px;font-size:16px}.brand strong,aside a span,footer strong{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.brand button:hover:not(:disabled){background:0 0}.homeMark,.avatar,.symbol{background:var(--sunk);border-radius:var(--r-lg);width:32px;height:32px;color:var(--muted);flex:none;place-items:center;display:inline-grid}.homeMark{background:var(--accent);color:var(--on-accent)}.avatar{background:var(--accent-soft);color:var(--accent-text);border-radius:var(--r-pill);font-weight:600}.groupLabel{color:var(--faint);margin:24px 12px 8px;font-size:12px;font-weight:500}aside a,.navButton,.account{width:100%;min-height:max(var(--hit),38px);color:var(--ink-2);border-radius:var(--r-md);justify-content:start;gap:12px;margin-block:2px;padding:0 12px;font-weight:450;display:flex}aside a svg,.navButton svg{color:var(--muted)}aside a[aria-current],.symbol.active,.item[aria-pressed=true]{background:var(--accent-soft);color:var(--accent-text);font-weight:550}aside a[aria-current] svg{color:inherit}footer{border-top:1px solid var(--line);padding:10px 12px}.account{gap:10px;min-height:56px;margin-top:6px;padding:6px 8px}.account strong{display:block}.account small{font-size:12px}.sideSearch{display:none}.integrated .sideSearch{display:flex}.compactNav .desktopSide :is(.brand strong,a span,.navButton span,.account .grow,.account>svg){display:none}.compactNav .desktopSide .groupLabel{border-top:1px solid var(--line);margin:12px 4px;font-size:0;line-height:0}.compactNav .desktopSide :is(a,.account,.navButton,.brand){justify-content:center;padding-inline:0}.mobile{display:none}main{inset:var(--bar) 0 0 var(--nav);z-index:8;background:var(--bg);overscroll-behavior:contain;color:var(--ink);overflow:auto}.content{width:min(100%,1440px);padding:32px clamp(20px,3vw,48px) calc(32px + env(safe-area-inset-bottom,0px));margin:0 auto}.content,.stack,.dialogBody{gap:var(--gap);flex-direction:column;min-width:0;display:flex}.narrow{width:100%;max-width:880px;margin:0 auto}.bottom{justify-content:end;display:flex}.bottom button{color:var(--muted)}.launcher,.toast{z-index:12;bottom:calc(20px + env(safe-area-inset-bottom,0px));box-shadow:var(--s2);position:fixed;right:20px}.heading,.between,.sectionHead,.toolbar,.row,.rowMain,figcaption{align-items:center;gap:12px;min-width:0;display:flex}.heading,.between,.sectionHead,figcaption{justify-content:space-between}.heading,.toolbar,.sectionHead{flex-wrap:wrap}.heading>.grow{min-width:min(190px,100%)}.heading p{margin-bottom:0}.weather{border-radius:var(--r-pill);min-height:40px;font-weight:450}.rowMain{text-align:start;overflow-wrap:anywhere;flex:1;justify-content:start;width:100%;font-weight:400}.card,.blank,.skeleton,.nativeCard{border:1px solid var(--line);border-radius:var(--r-xl);background-color:var(--surface);padding:var(--pad);min-width:0}.card button.rowMain:hover:not(:disabled),.item.rowMain:hover:not(:disabled){background:var(--bg)}.card.rowMain:hover:not(:disabled){background:var(--surface);border-color:var(--ctl)}.card>.sectionHead{min-height:28px;margin-bottom:10px}.stats{grid-template-columns:repeat(auto-fit,minmax(min(174px,100%),1fr));gap:14px;display:grid}.stat,.room{justify-content:start;width:100%;display:flex}.stat{flex-direction:column;align-items:start;gap:14px}.stat .between{color:var(--muted);align-self:stretch;gap:4px;font-size:13px;font-weight:450}.stat .between>span{align-items:center;gap:8px;display:flex}.stat strong{letter-spacing:-.6px;font-size:21px;font-weight:600;line-height:26px}.stat .between>svg,.room>svg,.account>svg,.person>svg,.item>svg:last-child{color:var(--faint);width:16px}.stat:hover:not(:disabled),.room:hover:not(:disabled){border-color:var(--ctl);background:var(--surface)}.dashboard{gap:var(--gap);grid-template-columns:minmax(0,1.85fr) minmax(270px,1fr);display:grid}.rooms,.importGrid,.miniGrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;display:grid}.rooms{margin-top:-6px}.room{gap:12px;min-height:84px;padding:16px}.room small{margin-top:3px}.room .symbol{border-radius:var(--r-pill);width:40px;height:40px}.importGrid{align-items:start;gap:var(--gap);grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr))}.groupTitle,.miniGrid h2{grid-column:1/-1}.nativeCard{--ha-card-border-width:0px;--ha-card-box-shadow:none;--ha-card-background:var(--surface);padding:0;overflow:visible}.entity+.entity,.item+.item,.person+.person,.groupOption+.groupOption{border-top:1px solid var(--line)}.entity{padding-block:5px}.entity .rowMain,.person{min-height:46px}.person{padding-block:10px}.value{color:var(--muted);text-align:end;overflow-wrap:anywhere;max-width:42%;font-size:13px;font-weight:450}.item{min-height:48px;padding-block:var(--row)}.item.card{padding:var(--pad)}.item strong+small{margin-top:3px}button.item{border-radius:var(--r-sm)}.item svg{color:var(--muted)}.item[aria-checked=true]{color:var(--muted);text-decoration:line-through}.dateBlock{color:var(--accent-text);font-weight:550}.reading{letter-spacing:-.8px;margin-bottom:3px;font-size:30px;font-weight:600;line-height:40px;display:block}.trend{margin-top:18px}.trend svg{width:100%;height:114px;display:block}figcaption{color:var(--muted);margin-top:8px;font-size:12px}.positive{color:var(--good);font-size:13px}[role=alert]{color:var(--danger)}.warning{border-radius:var(--r-lg);background:var(--warn-bg);color:var(--warn);padding:12px}.switch{flex:none;width:44px;min-height:44px;position:relative}.switch>span{border-radius:var(--r-pill);background:var(--faint);width:36px;height:21px;padding:3px;display:flex}.switch>span:after{content:\"\";background:var(--on-accent);border-radius:var(--r-pill);width:15px;height:15px;transition:transform var(--dur-fast)}.switch[aria-checked=true]>span{background:var(--accent)}.switch[aria-checked=true]>span:after{transform:translate(15px)}.segments,.tabs{scrollbar-width:thin;align-items:center;max-width:100%;display:flex;overflow:auto}.segments{background:var(--sunk);border-radius:var(--r-lg);gap:3px;width:fit-content;padding:3px}.segments button,.tabs button{color:var(--muted);outline-offset:-2px;flex:none;padding-inline:13px;font-size:13px}.segments button[aria-pressed=true]{background:var(--surface);color:var(--ink);outline:1px solid var(--line)}.segments button:focus-visible{outline:2px solid var(--accent-text)}.tabs{border-bottom:1px solid var(--line);flex-shrink:0}.tabs button{border-bottom:2px solid #0000;border-radius:0}.tabs button[aria-current]{color:var(--accent-text);border-color:var(--accent-text)}.search,input{color:var(--ink);background:var(--surface);border:1px solid var(--ctl);border-radius:var(--r-lg);min-height:var(--hit);flex:1;align-items:center;gap:8px;min-width:0;padding:0 12px;display:flex}.search{color:var(--muted);min-width:min(100%,200px)}.search input{color:var(--ink);border:0;padding:0;outline:none!important}.search:focus-within{outline:2px solid var(--accent-text)}input::placeholder{color:var(--faint)}dialog{background:var(--surface);border:1px solid var(--line-2);width:min(520px,100vw - 24px);max-height:85dvh;color:var(--ink);box-shadow:var(--s3);border-radius:var(--r-xl);overscroll-behavior:contain;margin:auto;padding:0}dialog::backdrop{background:var(--scrim)}.dialogBody{gap:10px;padding:0 22px 24px}.dialogBody>.sectionHead{background:var(--surface);z-index:1;border-bottom:1px solid var(--line);padding:14px 0 10px;position:sticky;top:0}.drawer{width:min(460px,100%);max-width:100%;height:100dvh;max-height:100dvh;padding:var(--safe) 0 env(safe-area-inset-bottom,0px);border-radius:0;margin:0 0 0 auto}.drawer .dialogBody{min-height:100%}.drawer:has(.mobileSide){width:min(310px,94vw);margin:0 auto 0 0}.drawer:has(.mobileSide) .dialogBody{padding:0}.drawer:has(.mobileSide) .dialogBody>.sectionHead{display:none}.mobileSide aside{height:calc(100dvh - var(--safe));--bar:60px;border:0;width:100%;position:relative}.subpages{padding-inline-start:36px}.blank,.empty{color:var(--muted);text-align:center;padding:24px 10px}.blank{flex-direction:column;align-items:center;gap:12px;display:flex}.skeleton i{background:var(--sunk);border-radius:var(--r-md);width:80%;height:18px;margin:12px 0;display:block}.skeleton i:nth-child(2){width:60%}@media (width<=979px){:host{--hit:44px}.shell,.shell.compactNav{--nav:0px}.desktop,.desktopSide{display:none}.mobile{display:flex}header{gap:4px;padding-inline:12px}.content{padding:24px}.dashboard{grid-template-columns:minmax(0,1.55fr) minmax(260px,1fr)}.room{gap:8px;padding:12px}.room .symbol{width:32px;height:32px}.stats{gap:10px}.stat{padding:14px}.stat strong{font-size:19px}input{font-size:16px}:host([native-desktop]) .integrated .desktopSide{display:block}:host([native-desktop]) .shell.integrated{--nav:236px}:host([native-desktop]) .shell.compactNav.integrated{--nav:68px}}@media (width<=760px){:host{--gap:16px;--pad:16px}.globalSearch{background:0 0;border:0;justify-content:center;width:44px;padding:0}.globalSearch span,kbd{display:none}.dashboard{grid-template-columns:minmax(0,1fr)}.stats{grid-template-columns:repeat(2,minmax(0,1fr))}.content{padding:20px 16px calc(24px + env(safe-area-inset-bottom,0px))}h1{font-size:22px;line-height:28px}.weather{font-size:13px}.room>svg{display:none}.reading{font-size:26px}.stat{gap:8px}.stat .between{font-size:12px}.stat .between>svg{display:none}.stat .between>span{gap:5px}.room .symbol{width:30px;height:30px}.room strong{font-size:13px}.room small{font-size:12px}.dialogBody{padding:0 16px 20px}.toolbar,.row,.rowMain{gap:8px}.rooms{gap:10px}.segments button{padding-inline:10px}}@media (width<=380px){.rooms,.miniGrid{grid-template-columns:1fr}.stat{padding:12px}.stat strong{font-size:17px}}@media (pointer:coarse){:host{--hit:44px}}@media (prefers-reduced-motion:reduce){*,:after{transition:none!important;animation:none!important}}", 
// node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
w = (e) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e) ? e : (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
// node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
function te(e, t, n = []) {
	if (t == null) throw Error("[lucide]: iconNode is required when icon name is used");
	return {
		name: w(e),
		size: 24,
		node: t,
		...n.length > 0 ? { aliases: n } : {}
	};
}
// node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
var ne = (e) => {
	let t = "", n = !1;
	for (let r of e) r === "-" || r === "_" || r <= " " ? n = t.length > 0 : (t.length === 0 ? t += r.toLowerCase() : t += n ? r.toUpperCase() : r, n = !1);
	return t;
}, 
// node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs
T = (e) => {
	let t = ne(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, 
// node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
re = (...e) => {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of n.split(/\s+/)) e && t.add(e);
	return [...t].join(" ");
}, 
// node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
ie = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
};
// node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
function ae(e) {
	return e != null;
}
function oe(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? ie.width, a = e.size ?? e.height ?? ie.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? re(...c) : re("lucide", ...s, ...c), u = t.strokeWidth ?? ie["stroke-width"];
	if (t.absoluteStrokeWidth) {
		let n = Number(u) * Number(e.size ?? e.width ?? ie.width) / Number(t.size ?? t.width ?? ie.width);
		Number.isFinite(n) && (u = n);
	}
	return [
		"svg",
		{
			...Object.entries(ie).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && ae(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && ae(t.width) && { [r("width")]: t.width },
			..."height" in t && ae(t.height) && { [r("height")]: t.height },
			[r("stroke-width")]: u,
			...l && { [r("class")]: l },
			[r("viewBox")]: `0 0 ${i} ${a}`,
			...t.hasA11yProp === !1 ? { [r("aria-hidden")]: "true" } : {},
			..."attributes" in t && t.attributes
		},
		e.node.map((e) => {
			let [n, i, a] = e, o = t.nonScalingStroke ? {
				[r("vector-effect")]: "non-scaling-stroke",
				...i
			} : i;
			return a ? [
				n,
				o,
				a
			] : [n, o];
		})
	];
}
// node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
function se(e, t = {}) {
	return oe(e, {
		...t,
		attributeNames: {
			...t.attributeNames,
			class: "className",
			"stroke-width": "strokeWidth",
			"stroke-linecap": "strokeLinecap",
			"stroke-linejoin": "strokeLinejoin",
			"vector-effect": "vectorEffect"
		}
	});
}
// node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
var ce = (e) => {
	if (typeof e != "object" || !e) return !1;
	for (let t in e) if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null) return !0;
	return !1;
}, 
// node_modules/lucide-react/dist/esm/context.mjs
le = S.createContext({}), 
// node_modules/lucide-react/dist/esm/Icon.mjs
ue = S.forwardRef(({ color: e, size: t, width: n, height: r, strokeWidth: i, absoluteStrokeWidth: a, nonScalingStroke: o, className: s = "", children: c, iconNode: l = [], icon: u = {
	node: l,
	aliases: [],
	size: 24
}, ...d }, f) => {
	let { size: p = 24, strokeWidth: m = 2, absoluteStrokeWidth: h = !1, nonScalingStroke: g = !1, color: _ = "currentColor", className: v = "" } = S.useContext(le) ?? {}, y = ce(d), [b, x, ee = []] = se(u, {
		color: e ?? _,
		width: n ?? t ?? p,
		height: r ?? t ?? p,
		strokeWidth: i ?? m,
		absoluteStrokeWidth: a ?? h,
		nonScalingStroke: o ?? g,
		className: re(v, s),
		hasA11yProp: y,
		attributes: d
	});
	return S.createElement(b, {
		ref: f,
		...x
	}, [...ee.map(([e, t]) => S.createElement(e, t)), ...Array.isArray(c) ? c : [c]]);
});
// node_modules/lucide-react/dist/esm/createLucideIcon.mjs
function r(e, t = [], n = []) {
	let r = typeof e == "string" ? te(e, t, n) : e, i = S.forwardRef(({ className: e, ...t }, n) => S.createElement(ue, {
		ref: n,
		icon: r,
		className: e,
		...t
	}));
	return r.name && (i.displayName = T(r.name)), i;
}
// node_modules/lucide-react/dist/esm/icons/activity.mjs
var fe = {
	name: "activity",
	size: 24,
	node: [["path", {
		d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
		key: "169zse"
	}]]
};
fe.node;
var pe = r(fe), 
// node_modules/lucide-react/dist/esm/icons/air-vent.mjs
me = {
	name: "air-vent",
	size: 24,
	node: [
		["path", {
			d: "M18 17.5a2.5 2.5 0 1 1-4 2.03V12",
			key: "yd12zl"
		}],
		["path", {
			d: "M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
			key: "larmp2"
		}],
		["path", {
			d: "M6 8h12",
			key: "6g4wlu"
		}],
		["path", {
			d: "M6.6 15.572A2 2 0 1 0 10 17v-5",
			key: "1x1kqn"
		}]
	]
};
me.node;
var he = r(me), 
// node_modules/lucide-react/dist/esm/icons/alarm-clock.mjs
ge = {
	name: "alarm-clock",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "13",
			r: "8",
			key: "3y4lt7"
		}],
		["path", {
			d: "M12 9v4l2 2",
			key: "1c63tq"
		}],
		["path", {
			d: "M5 3 2 6",
			key: "18tl5t"
		}],
		["path", {
			d: "m22 6-3-3",
			key: "1opdir"
		}],
		["path", {
			d: "M6.38 18.7 4 21",
			key: "17xu3x"
		}],
		["path", {
			d: "M17.64 18.67 20 21",
			key: "kv2oe2"
		}]
	]
};
ge.node;
var _e = r(ge), 
// node_modules/lucide-react/dist/esm/icons/arrow-left.mjs
ve = {
	name: "arrow-left",
	size: 24,
	node: [["path", {
		d: "m12 19-7-7 7-7",
		key: "1l729n"
	}], ["path", {
		d: "M19 12H5",
		key: "x3x0zl"
	}]]
};
ve.node;
var ye = r(ve), 
// node_modules/lucide-react/dist/esm/icons/arrow-right.mjs
be = {
	name: "arrow-right",
	size: 24,
	node: [["path", {
		d: "M5 12h14",
		key: "1ays0h"
	}], ["path", {
		d: "m12 5 7 7-7 7",
		key: "xquz4c"
	}]]
};
be.node;
var xe = r(be), 
// node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs
Se = {
	name: "arrow-up-right",
	size: 24,
	node: [["path", {
		d: "M7 7h10v10",
		key: "1tivn9"
	}], ["path", {
		d: "M7 17 17 7",
		key: "1vkiza"
	}]]
};
Se.node;
var E = r(Se), 
// node_modules/lucide-react/dist/esm/icons/battery.mjs
D = {
	name: "battery",
	size: 24,
	node: [["path", {
		d: "M22 14v-4",
		key: "14q9d5"
	}], ["rect", {
		x: "2",
		y: "6",
		width: "16",
		height: "12",
		rx: "2",
		key: "13zb55"
	}]]
};
D.node;
var Ce = r(D), 
// node_modules/lucide-react/dist/esm/icons/bed-double.mjs
we = {
	name: "bed-double",
	size: 24,
	node: [
		["path", {
			d: "M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8",
			key: "1k78r4"
		}],
		["path", {
			d: "M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4",
			key: "fb3tl2"
		}],
		["path", {
			d: "M12 4v6",
			key: "1dcgq2"
		}],
		["path", {
			d: "M2 18h20",
			key: "ajqnye"
		}]
	]
};
we.node;
var Te = r(we), 
// node_modules/lucide-react/dist/esm/icons/bell.mjs
Ee = {
	name: "bell",
	size: 24,
	node: [["path", {
		d: "M10.268 21a2 2 0 0 0 3.464 0",
		key: "vwvbt9"
	}], ["path", {
		d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
		key: "11g9vi"
	}]]
};
Ee.node;
var et = r(Ee), 
// node_modules/lucide-react/dist/esm/icons/blinds.mjs
O = {
	name: "blinds",
	size: 24,
	node: [
		["path", {
			d: "M3 3h18",
			key: "o7r712"
		}],
		["path", {
			d: "M20 7H8",
			key: "gd2fo2"
		}],
		["path", {
			d: "M20 11H8",
			key: "1ynp89"
		}],
		["path", {
			d: "M10 19h10",
			key: "19hjk5"
		}],
		["path", {
			d: "M8 15h12",
			key: "1yqzne"
		}],
		["path", {
			d: "M4 3v14",
			key: "fggqzn"
		}],
		["circle", {
			cx: "4",
			cy: "19",
			r: "2",
			key: "p3m9r0"
		}]
	]
};
O.node;
var tt = r(O), 
// node_modules/lucide-react/dist/esm/icons/blocks.mjs
nt = {
	name: "blocks",
	size: 24,
	node: [["path", {
		d: "M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2",
		key: "1ah6g2"
	}], ["rect", {
		x: "14",
		y: "2",
		width: "8",
		height: "8",
		rx: "1",
		key: "88lufb"
	}]]
};
nt.node;
var rt = r(nt), 
// node_modules/lucide-react/dist/esm/icons/book-open.mjs
it = {
	name: "book-open",
	size: 24,
	node: [["path", {
		d: "M12 5v16",
		key: "1f6ucr"
	}], ["path", {
		d: "M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z",
		key: "1hjely"
	}]]
};
it.node;
var at = r(it), 
// node_modules/lucide-react/dist/esm/icons/boxes.mjs
ot = {
	name: "boxes",
	size: 24,
	node: [
		["path", {
			d: "M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z",
			key: "1qlbk4"
		}],
		["path", {
			d: "m7 16.5-4.74-2.85",
			key: "1o9zyk"
		}],
		["path", {
			d: "m7 16.5 5-3",
			key: "va8pkn"
		}],
		["path", {
			d: "M7 16.5v5.17",
			key: "jnp8gn"
		}],
		["path", {
			d: "M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z",
			key: "5rf302"
		}],
		["path", {
			d: "m17 16.5-5-3",
			key: "8arw3v"
		}],
		["path", {
			d: "m17 16.5 4.74-2.85",
			key: "8rfmw"
		}],
		["path", {
			d: "M17 16.5v5.17",
			key: "k6z78m"
		}],
		["path", {
			d: "M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z",
			key: "l0qva1"
		}],
		["path", {
			d: "M12 8 7.26 5.15",
			key: "1vbdud"
		}],
		["path", {
			d: "m12 8 4.74-2.85",
			key: "3rx089"
		}],
		["path", {
			d: "M12 13.5V8",
			key: "1io7kd"
		}]
	]
};
ot.node;
var st = r(ot), 
// node_modules/lucide-react/dist/esm/icons/calendar-days.mjs
ct = {
	name: "calendar-days",
	size: 24,
	node: [
		["path", {
			d: "M8 2v3",
			key: "1ioesn"
		}],
		["path", {
			d: "M16 2v3",
			key: "otl347"
		}],
		["rect", {
			x: "3",
			y: "3",
			width: "18",
			height: "18",
			rx: "2",
			key: "h1oib"
		}],
		["path", {
			d: "M3 9h18",
			key: "1pudct"
		}],
		["path", {
			d: "M8 13h.01",
			key: "1sbv64"
		}],
		["path", {
			d: "M12 13h.01",
			key: "y0uutt"
		}],
		["path", {
			d: "M16 13h.01",
			key: "wip0gl"
		}],
		["path", {
			d: "M8 17h.01",
			key: "p3bg7i"
		}],
		["path", {
			d: "M12 17h.01",
			key: "p32p05"
		}],
		["path", {
			d: "M16 17h.01",
			key: "ql8jdd"
		}]
	]
};
ct.node;
var lt = r(ct), 
// node_modules/lucide-react/dist/esm/icons/camera.mjs
ut = {
	name: "camera",
	size: 24,
	node: [["path", {
		d: "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",
		key: "18u6gg"
	}], ["circle", {
		cx: "12",
		cy: "13",
		r: "3",
		key: "1vg3eu"
	}]]
};
ut.node;
var dt = r(ut), 
// node_modules/lucide-react/dist/esm/icons/chart-no-axes-combined.mjs
ft = {
	name: "chart-no-axes-combined",
	size: 24,
	node: [
		["path", {
			d: "M12 16v5",
			key: "zza2cw"
		}],
		["path", {
			d: "M16 14.639V21",
			key: "1s85h0"
		}],
		["path", {
			d: "M20 10.656V21",
			key: "q45596"
		}],
		["path", {
			d: "m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15",
			key: "1fw8x9"
		}],
		["path", {
			d: "M4 18.463V21",
			key: "1otddq"
		}],
		["path", {
			d: "M8 14.656V21",
			key: "1t2idw"
		}]
	]
};
ft.node;
var pt = r(ft), 
// node_modules/lucide-react/dist/esm/icons/check.mjs
mt = {
	name: "check",
	size: 24,
	node: [["path", {
		d: "M20 6 9 17l-5-5",
		key: "1gmf2c"
	}]]
};
mt.node;
var ht = r(mt), 
// node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
gt = {
	name: "chevron-down",
	size: 24,
	node: [["path", {
		d: "m6 9 6 6 6-6",
		key: "qrunsl"
	}]]
};
gt.node;
var _t = r(gt), 
// node_modules/lucide-react/dist/esm/icons/chevron-left.mjs
vt = {
	name: "chevron-left",
	size: 24,
	node: [["path", {
		d: "m15 18-6-6 6-6",
		key: "1wnfg3"
	}]]
};
vt.node;
var yt = r(vt), 
// node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
bt = {
	name: "chevron-right",
	size: 24,
	node: [["path", {
		d: "m9 18 6-6-6-6",
		key: "mthhwq"
	}]]
};
bt.node;
var k = r(bt), 
// node_modules/lucide-react/dist/esm/icons/circle-check.mjs
xt = {
	name: "circle-check",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}], ["path", {
		d: "m16 9-5.5 5.5L8 12",
		key: "xofnsj"
	}]],
	aliases: ["check-circle-2"]
};
xt.node;
var St = r(xt), 
// node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs
Ct = {
	name: "circle-exclamation-point",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["line", {
			x1: "12",
			x2: "12",
			y1: "8",
			y2: "12",
			key: "1pkeuh"
		}],
		["line", {
			x1: "12",
			x2: "12.01",
			y1: "16",
			y2: "16",
			key: "4dfq90"
		}]
	],
	aliases: ["alert-circle", "circle-alert"]
};
Ct.node;
var wt = r(Ct), 
// node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs
Tt = {
	name: "circle-question-mark",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["path", {
			d: "M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5",
			key: "1k8m61"
		}],
		["path", {
			d: "M12 17h.01",
			key: "p32p05"
		}]
	],
	aliases: ["help-circle", "circle-help"]
};
Tt.node;
var Et = r(Tt), 
// node_modules/lucide-react/dist/esm/icons/clipboard-list.mjs
en = {
	name: "clipboard-list",
	size: 24,
	node: [
		["rect", {
			width: "8",
			height: "4",
			x: "8",
			y: "2",
			rx: "1",
			ry: "1",
			key: "tgr4d6"
		}],
		["path", {
			d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
			key: "116196"
		}],
		["path", {
			d: "M12 11h4",
			key: "1jrz19"
		}],
		["path", {
			d: "M12 16h4",
			key: "n85exb"
		}],
		["path", {
			d: "M8 11h.01",
			key: "1dfujw"
		}],
		["path", {
			d: "M8 16h.01",
			key: "18s6g9"
		}]
	]
};
en.node;
var tn = r(en), 
// node_modules/lucide-react/dist/esm/icons/clock.mjs
nn = {
	name: "clock",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}], ["path", {
		d: "M12 6v6l4 2",
		key: "mmk7yg"
	}]]
};
nn.node;
var rn = r(nn), 
// node_modules/lucide-react/dist/esm/icons/cloud-sun.mjs
an = {
	name: "cloud-sun",
	size: 24,
	node: [
		["path", {
			d: "M12 2v2",
			key: "tus03m"
		}],
		["path", {
			d: "m4.93 4.93 1.41 1.41",
			key: "149t6j"
		}],
		["path", {
			d: "M20 12h2",
			key: "1q8mjw"
		}],
		["path", {
			d: "m19.07 4.93-1.41 1.41",
			key: "1shlcs"
		}],
		["path", {
			d: "M15.947 12.65a4 4 0 0 0-5.925-4.128",
			key: "dpwdj0"
		}],
		["path", {
			d: "M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6",
			key: "13v94r"
		}]
	]
};
an.node;
var on = r(an), 
// node_modules/lucide-react/dist/esm/icons/cooking-pot.mjs
sn = {
	name: "cooking-pot",
	size: 24,
	node: [
		["path", {
			d: "M2 12h20",
			key: "9i4pu4"
		}],
		["path", {
			d: "M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8",
			key: "u0tga0"
		}],
		["path", {
			d: "m4 8 16-4",
			key: "16g0ng"
		}],
		["path", {
			d: "m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8",
			key: "12cejc"
		}]
	]
};
sn.node;
var cn = r(sn), 
// node_modules/lucide-react/dist/esm/icons/cpu.mjs
ln = {
	name: "cpu",
	size: 24,
	node: [
		["path", {
			d: "M12 20v2",
			key: "1lh1kg"
		}],
		["path", {
			d: "M12 2v2",
			key: "tus03m"
		}],
		["path", {
			d: "M17 20v2",
			key: "1rnc9c"
		}],
		["path", {
			d: "M17 2v2",
			key: "11trls"
		}],
		["path", {
			d: "M2 12h2",
			key: "1t8f8n"
		}],
		["path", {
			d: "M2 17h2",
			key: "7oei6x"
		}],
		["path", {
			d: "M2 7h2",
			key: "asdhe0"
		}],
		["path", {
			d: "M20 12h2",
			key: "1q8mjw"
		}],
		["path", {
			d: "M20 17h2",
			key: "1fpfkl"
		}],
		["path", {
			d: "M20 7h2",
			key: "1o8tra"
		}],
		["path", {
			d: "M7 20v2",
			key: "4gnj0m"
		}],
		["path", {
			d: "M7 2v2",
			key: "1i4yhu"
		}],
		["rect", {
			x: "4",
			y: "4",
			width: "16",
			height: "16",
			rx: "2",
			key: "1vbyd7"
		}],
		["rect", {
			x: "8",
			y: "8",
			width: "8",
			height: "8",
			rx: "1",
			key: "z9xiuo"
		}]
	]
};
ln.node;
var un = r(ln), 
// node_modules/lucide-react/dist/esm/icons/database-backup.mjs
dn = {
	name: "database-backup",
	size: 24,
	node: [
		["ellipse", {
			cx: "12",
			cy: "5",
			rx: "9",
			ry: "3",
			key: "msslwz"
		}],
		["path", {
			d: "M3 12a9 3 0 0 0 5 2.69",
			key: "1ui2ym"
		}],
		["path", {
			d: "M21 9.3V5",
			key: "6k6cib"
		}],
		["path", {
			d: "M3 5v14a9 3 0 0 0 6.47 2.88",
			key: "i62tjy"
		}],
		["path", {
			d: "M12 12v4h4",
			key: "1bxaet"
		}],
		["path", {
			d: "M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16",
			key: "1f4ei9"
		}]
	]
};
dn.node;
var fn = r(dn), 
// node_modules/lucide-react/dist/esm/icons/door-open.mjs
pn = {
	name: "door-open",
	size: 24,
	node: [
		["path", {
			d: "M10 21H2",
			key: "1sthdo"
		}],
		["path", {
			d: "M10 3H7a2 2 0 0 0-2 2v16",
			key: "1mrndh"
		}],
		["path", {
			d: "M14 12h.01",
			key: "1jfl7z"
		}],
		["path", {
			d: "M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z",
			key: "17movp"
		}],
		["path", {
			d: "M22 21h-3",
			key: "1ec3tr"
		}]
	]
};
pn.node;
var mn = r(pn), 
// node_modules/lucide-react/dist/esm/icons/download.mjs
hn = {
	name: "download",
	size: 24,
	node: [
		["path", {
			d: "M12 15V3",
			key: "m9g1x1"
		}],
		["path", {
			d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
			key: "ih7n3h"
		}],
		["path", {
			d: "m7 10 5 5 5-5",
			key: "brsn70"
		}]
	]
};
hn.node;
var gn = r(hn), 
// node_modules/lucide-react/dist/esm/icons/fan.mjs
_n = {
	name: "fan",
	size: 24,
	node: [["path", {
		d: "M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618z",
		key: "17audj"
	}], ["path", {
		d: "M12 12v.01",
		key: "u5ubse"
	}]]
};
_n.node;
var vn = r(_n), 
// node_modules/lucide-react/dist/esm/icons/flame.mjs
yn = {
	name: "flame",
	size: 24,
	node: [["path", {
		d: "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",
		key: "1slcih"
	}]]
};
yn.node;
var bn = r(yn), 
// node_modules/lucide-react/dist/esm/icons/gauge.mjs
xn = {
	name: "gauge",
	size: 24,
	node: [["path", {
		d: "m12 14 4-4",
		key: "9kzdfg"
	}], ["path", {
		d: "M3.34 19a10 10 0 1 1 17.32 0",
		key: "19p75a"
	}]]
};
xn.node;
var Sn = r(xn), 
// node_modules/lucide-react/dist/esm/icons/globe.mjs
Cn = {
	name: "globe",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["path", {
			d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",
			key: "13o1zl"
		}],
		["path", {
			d: "M2 12h20",
			key: "9i4pu4"
		}]
	]
};
Cn.node;
var wn = r(Cn), 
// node_modules/lucide-react/dist/esm/icons/grid-2x2.mjs
Tn = {
	name: "grid-2x2",
	size: 24,
	node: [
		["path", {
			d: "M12 3v18",
			key: "108xh3"
		}],
		["path", {
			d: "M3 12h18",
			key: "1i2n21"
		}],
		["rect", {
			x: "3",
			y: "3",
			width: "18",
			height: "18",
			rx: "2",
			key: "h1oib"
		}]
	],
	aliases: ["grid-2-x-2"]
};
Tn.node;
var En = r(Tn), 
// node_modules/lucide-react/dist/esm/icons/heart-pulse.mjs
er = {
	name: "heart-pulse",
	size: 24,
	node: [["path", {
		d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
		key: "mvr1a0"
	}], ["path", {
		d: "M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27",
		key: "auskq0"
	}]]
};
er.node;
var tr = r(er), 
// node_modules/lucide-react/dist/esm/icons/house.mjs
nr = {
	name: "house",
	size: 24,
	node: [["path", {
		d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",
		key: "5wwlr5"
	}], ["path", {
		d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
		key: "r6nss1"
	}]],
	aliases: ["home"]
};
nr.node;
var rr = r(nr), 
// node_modules/lucide-react/dist/esm/icons/info.mjs
ir = {
	name: "info",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["path", {
			d: "M12 16v-4",
			key: "1dtifu"
		}],
		["path", {
			d: "M12 8h.01",
			key: "e9boi3"
		}]
	]
};
ir.node;
var ar = r(ir), 
// node_modules/lucide-react/dist/esm/icons/lamp-desk.mjs
or = {
	name: "lamp-desk",
	size: 24,
	node: [
		["path", {
			d: "M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z",
			key: "sb8slu"
		}],
		["path", {
			d: "m14.207 4.793-3.414 3.414",
			key: "m2x3oj"
		}],
		["path", {
			d: "M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z",
			key: "8b3myj"
		}],
		["path", {
			d: "m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18",
			key: "43s6cu"
		}]
	]
};
or.node;
var sr = r(or), 
// node_modules/lucide-react/dist/esm/icons/layers.mjs
cr = {
	name: "layers",
	size: 24,
	node: [
		["path", {
			d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
			key: "zw3jo"
		}],
		["path", {
			d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
			key: "1wduqc"
		}],
		["path", {
			d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
			key: "kqbvx6"
		}]
	],
	aliases: ["layers-3"]
};
cr.node;
var lr = r(cr), 
// node_modules/lucide-react/dist/esm/icons/layout-dashboard.mjs
ur = {
	name: "layout-dashboard",
	size: 24,
	node: [
		["rect", {
			width: "7",
			height: "9",
			x: "3",
			y: "3",
			rx: "1",
			key: "10lvy0"
		}],
		["rect", {
			width: "7",
			height: "5",
			x: "14",
			y: "3",
			rx: "1",
			key: "16une8"
		}],
		["rect", {
			width: "7",
			height: "9",
			x: "14",
			y: "12",
			rx: "1",
			key: "1hutg5"
		}],
		["rect", {
			width: "7",
			height: "5",
			x: "3",
			y: "16",
			rx: "1",
			key: "ldoo1y"
		}]
	]
};
ur.node;
var dr = r(ur), 
// node_modules/lucide-react/dist/esm/icons/lightbulb.mjs
fr = {
	name: "lightbulb",
	size: 24,
	node: [
		["path", {
			d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
			key: "1gvzjb"
		}],
		["path", {
			d: "M9 18h6",
			key: "x1upvd"
		}],
		["path", {
			d: "M10 22h4",
			key: "ceow96"
		}]
	]
};
fr.node;
var pr = r(fr), 
// node_modules/lucide-react/dist/esm/icons/list-checks.mjs
mr = {
	name: "list-checks",
	size: 24,
	node: [
		["path", {
			d: "M13 5h8",
			key: "a7qcls"
		}],
		["path", {
			d: "M13 12h8",
			key: "h98zly"
		}],
		["path", {
			d: "M13 19h8",
			key: "c3s6r1"
		}],
		["path", {
			d: "m3 17 2 2 4-4",
			key: "1jhpwq"
		}],
		["path", {
			d: "m3 7 2 2 4-4",
			key: "1obspn"
		}]
	]
};
mr.node;
var hr = r(mr), 
// node_modules/lucide-react/dist/esm/icons/lock-keyhole.mjs
gr = {
	name: "lock-keyhole",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "16",
			r: "1",
			key: "1au0dj"
		}],
		["rect", {
			x: "3",
			y: "10",
			width: "18",
			height: "12",
			rx: "2",
			key: "6s8ecr"
		}],
		["path", {
			d: "M7 10V7a5 5 0 0 1 10 0v3",
			key: "1pqi11"
		}]
	]
};
gr.node;
var _r = r(gr), 
// node_modules/lucide-react/dist/esm/icons/map-pin.mjs
vr = {
	name: "map-pin",
	size: 24,
	node: [["path", {
		d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
		key: "1r0f0z"
	}], ["circle", {
		cx: "12",
		cy: "10",
		r: "3",
		key: "ilqhr7"
	}]]
};
vr.node;
var yr = r(vr), 
// node_modules/lucide-react/dist/esm/icons/menu.mjs
br = {
	name: "menu",
	size: 24,
	node: [
		["path", {
			d: "M4 5h16",
			key: "1tepv9"
		}],
		["path", {
			d: "M4 12h16",
			key: "1lakjw"
		}],
		["path", {
			d: "M4 19h16",
			key: "1djgab"
		}]
	]
};
br.node;
var xr = r(br), 
// node_modules/lucide-react/dist/esm/icons/mic.mjs
Sr = {
	name: "mic",
	size: 24,
	node: [
		["path", {
			d: "M12 19v3",
			key: "npa21l"
		}],
		["path", {
			d: "M19 10v2a7 7 0 0 1-14 0v-2",
			key: "1vc78b"
		}],
		["rect", {
			x: "9",
			y: "2",
			width: "6",
			height: "13",
			rx: "3",
			key: "s6n7sd"
		}]
	]
};
Sr.node;
var Cr = r(Sr), 
// node_modules/lucide-react/dist/esm/icons/monitor-play.mjs
A = {
	name: "monitor-play",
	size: 24,
	node: [
		["path", {
			d: "M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z",
			key: "vbtd3f"
		}],
		["path", {
			d: "M12 17v4",
			key: "1riwvh"
		}],
		["path", {
			d: "M8 21h8",
			key: "1ev6f3"
		}],
		["rect", {
			x: "2",
			y: "3",
			width: "20",
			height: "14",
			rx: "2",
			key: "x3v2xh"
		}]
	]
};
A.node;
var wr = r(A), 
// node_modules/lucide-react/dist/esm/icons/network.mjs
Tr = {
	name: "network",
	size: 24,
	node: [
		["rect", {
			x: "16",
			y: "16",
			width: "6",
			height: "6",
			rx: "1",
			key: "4q2zg0"
		}],
		["rect", {
			x: "2",
			y: "16",
			width: "6",
			height: "6",
			rx: "1",
			key: "8cvhb9"
		}],
		["rect", {
			x: "9",
			y: "2",
			width: "6",
			height: "6",
			rx: "1",
			key: "1egb70"
		}],
		["path", {
			d: "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",
			key: "1jsf9p"
		}],
		["path", {
			d: "M12 12V8",
			key: "2874zd"
		}]
	]
};
Tr.node;
var Er = r(Tr), 
// node_modules/lucide-react/dist/esm/icons/paintbrush.mjs
ei = {
	name: "paintbrush",
	size: 24,
	node: [
		["path", {
			d: "m14.622 17.897-10.68-2.913",
			key: "vj2p1u"
		}],
		["path", {
			d: "M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z",
			key: "18tc5c"
		}],
		["path", {
			d: "M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15",
			key: "ytzfxy"
		}]
	]
};
ei.node;
var ti = r(ei), 
// node_modules/lucide-react/dist/esm/icons/panel-left-close.mjs
ni = {
	name: "panel-left-close",
	size: 24,
	node: [
		["rect", {
			width: "18",
			height: "18",
			x: "3",
			y: "3",
			rx: "2",
			key: "afitv7"
		}],
		["path", {
			d: "M9 3v18",
			key: "fh3hqa"
		}],
		["path", {
			d: "m16 15-3-3 3-3",
			key: "14y99z"
		}]
	],
	aliases: ["sidebar-close"]
};
ni.node;
var ri = r(ni), 
// node_modules/lucide-react/dist/esm/icons/panel-left-open.mjs
ii = {
	name: "panel-left-open",
	size: 24,
	node: [
		["rect", {
			width: "18",
			height: "18",
			x: "3",
			y: "3",
			rx: "2",
			key: "afitv7"
		}],
		["path", {
			d: "M9 3v18",
			key: "fh3hqa"
		}],
		["path", {
			d: "m14 9 3 3-3 3",
			key: "8010ee"
		}]
	],
	aliases: ["sidebar-open"]
};
ii.node;
var ai = r(ii), 
// node_modules/lucide-react/dist/esm/icons/plug.mjs
oi = {
	name: "plug",
	size: 24,
	node: [
		["path", {
			d: "M12 22v-5",
			key: "1ega77"
		}],
		["path", {
			d: "M15 8V2",
			key: "18g5xt"
		}],
		["path", {
			d: "M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z",
			key: "1xoxul"
		}],
		["path", {
			d: "M9 8V2",
			key: "14iosj"
		}]
	]
};
oi.node;
var si = r(oi), 
// node_modules/lucide-react/dist/esm/icons/power.mjs
ci = {
	name: "power",
	size: 24,
	node: [["path", {
		d: "M12 2v10",
		key: "mnfbl"
	}], ["path", {
		d: "M18.4 6.6a9 9 0 1 1-12.77.04",
		key: "obofu9"
	}]]
};
ci.node;
var li = r(ci), 
// node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
ui = {
	name: "refresh-cw",
	size: 24,
	node: [
		["path", {
			d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
			key: "v9h5vc"
		}],
		["path", {
			d: "M21 3v5h-5",
			key: "1q7to0"
		}],
		["path", {
			d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
			key: "3uifl3"
		}],
		["path", {
			d: "M8 16H3v5",
			key: "1cv678"
		}]
	]
};
ui.node;
var di = r(ui), 
// node_modules/lucide-react/dist/esm/icons/rotate-ccw-clock.mjs
fi = {
	name: "rotate-ccw-clock",
	size: 24,
	node: [
		["path", {
			d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
			key: "1357e3"
		}],
		["path", {
			d: "M3 3v5h5",
			key: "1xhq8a"
		}],
		["path", {
			d: "M12 7v5l4 2",
			key: "1fdv2h"
		}]
	],
	aliases: ["history"]
};
fi.node;
var pi = r(fi), 
// node_modules/lucide-react/dist/esm/icons/search.mjs
mi = {
	name: "search",
	size: 24,
	node: [["path", {
		d: "m21 21-4.34-4.34",
		key: "14j7rj"
	}], ["circle", {
		cx: "11",
		cy: "11",
		r: "8",
		key: "4ej97u"
	}]]
};
mi.node;
var hi = r(mi), 
// node_modules/lucide-react/dist/esm/icons/server.mjs
gi = {
	name: "server",
	size: 24,
	node: [
		["rect", {
			width: "20",
			height: "8",
			x: "2",
			y: "2",
			rx: "2",
			ry: "2",
			key: "ngkwjq"
		}],
		["rect", {
			width: "20",
			height: "8",
			x: "2",
			y: "14",
			rx: "2",
			ry: "2",
			key: "iecqi9"
		}],
		["line", {
			x1: "6",
			x2: "6.01",
			y1: "6",
			y2: "6",
			key: "16zg32"
		}],
		["line", {
			x1: "6",
			x2: "6.01",
			y1: "18",
			y2: "18",
			key: "nzw8ys"
		}]
	]
};
gi.node;
var _i = r(gi), 
// node_modules/lucide-react/dist/esm/icons/settings-2.mjs
vi = {
	name: "settings-2",
	size: 24,
	node: [
		["path", {
			d: "M14 17H5",
			key: "gfn3mx"
		}],
		["path", {
			d: "M19 7h-9",
			key: "6i9tg"
		}],
		["circle", {
			cx: "17",
			cy: "17",
			r: "3",
			key: "18b49y"
		}],
		["circle", {
			cx: "7",
			cy: "7",
			r: "3",
			key: "dfmy0x"
		}]
	]
};
vi.node;
var yi = r(vi), 
// node_modules/lucide-react/dist/esm/icons/settings.mjs
bi = {
	name: "settings",
	size: 24,
	node: [["path", {
		d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
		key: "1i5ecw"
	}], ["circle", {
		cx: "12",
		cy: "12",
		r: "3",
		key: "1v7zrd"
	}]]
};
bi.node;
var xi = r(bi), 
// node_modules/lucide-react/dist/esm/icons/shapes.mjs
Si = {
	name: "shapes",
	size: 24,
	node: [
		["path", {
			d: "M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z",
			key: "1bo67w"
		}],
		["rect", {
			x: "3",
			y: "14",
			width: "7",
			height: "7",
			rx: "1",
			key: "1bkyp8"
		}],
		["circle", {
			cx: "17.5",
			cy: "17.5",
			r: "3.5",
			key: "w3z12y"
		}]
	]
};
Si.node;
var Ci = r(Si), 
// node_modules/lucide-react/dist/esm/icons/shield-check.mjs
wi = {
	name: "shield-check",
	size: 24,
	node: [["path", {
		d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
		key: "oel41y"
	}], ["path", {
		d: "m9 12 2 2 4-4",
		key: "dzmm74"
	}]]
};
wi.node;
var Ti = r(wi), 
// node_modules/lucide-react/dist/esm/icons/sliders-horizontal.mjs
Ei = {
	name: "sliders-horizontal",
	size: 24,
	node: [
		["path", {
			d: "M10 5H3",
			key: "1qgfaw"
		}],
		["path", {
			d: "M12 19H3",
			key: "yhmn1j"
		}],
		["path", {
			d: "M14 3v4",
			key: "1sua03"
		}],
		["path", {
			d: "M16 17v4",
			key: "1q0r14"
		}],
		["path", {
			d: "M21 12h-9",
			key: "1o4lsq"
		}],
		["path", {
			d: "M21 19h-5",
			key: "1rlt1p"
		}],
		["path", {
			d: "M21 5h-7",
			key: "1oszz2"
		}],
		["path", {
			d: "M8 10v4",
			key: "tgpxqk"
		}],
		["path", {
			d: "M8 12H3",
			key: "a7s4jb"
		}]
	]
};
Ei.node;
var ea = r(Ei), 
// node_modules/lucide-react/dist/esm/icons/sofa.mjs
ta = {
	name: "sofa",
	size: 24,
	node: [
		["path", {
			d: "M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3",
			key: "1dgpiv"
		}],
		["path", {
			d: "M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z",
			key: "xacw8m"
		}],
		["path", {
			d: "M4 18v2",
			key: "jwo5n2"
		}],
		["path", {
			d: "M20 18v2",
			key: "1ar1qi"
		}],
		["path", {
			d: "M12 4v9",
			key: "oqhhn3"
		}]
	]
};
ta.node;
var na = r(ta), 
// node_modules/lucide-react/dist/esm/icons/sparkles.mjs
ra = {
	name: "sparkles",
	size: 24,
	node: [
		["path", {
			d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
			key: "1s2grr"
		}],
		["path", {
			d: "M20 2v4",
			key: "1rf3ol"
		}],
		["path", {
			d: "M22 4h-4",
			key: "gwowj6"
		}],
		["circle", {
			cx: "4",
			cy: "20",
			r: "2",
			key: "6kqj1y"
		}]
	],
	aliases: ["stars"]
};
ra.node;
var ia = r(ra), 
// node_modules/lucide-react/dist/esm/icons/speaker.mjs
aa = {
	name: "speaker",
	size: 24,
	node: [
		["rect", {
			width: "16",
			height: "20",
			x: "4",
			y: "2",
			rx: "2",
			key: "1nb95v"
		}],
		["path", {
			d: "M12 6h.01",
			key: "1vi96p"
		}],
		["circle", {
			cx: "12",
			cy: "14",
			r: "4",
			key: "1jruaj"
		}],
		["path", {
			d: "M12 14h.01",
			key: "1etili"
		}]
	]
};
aa.node;
var oa = r(aa), 
// node_modules/lucide-react/dist/esm/icons/sun.mjs
sa = {
	name: "sun",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "4",
			key: "4exip2"
		}],
		["path", {
			d: "M12 2v2",
			key: "tus03m"
		}],
		["path", {
			d: "M12 20v2",
			key: "1lh1kg"
		}],
		["path", {
			d: "m4.93 4.93 1.41 1.41",
			key: "149t6j"
		}],
		["path", {
			d: "m17.66 17.66 1.41 1.41",
			key: "ptbguv"
		}],
		["path", {
			d: "M2 12h2",
			key: "1t8f8n"
		}],
		["path", {
			d: "M20 12h2",
			key: "1q8mjw"
		}],
		["path", {
			d: "m6.34 17.66-1.41 1.41",
			key: "1m8zz5"
		}],
		["path", {
			d: "m19.07 4.93-1.41 1.41",
			key: "1shlcs"
		}]
	]
};
sa.node;
var ca = r(sa), 
// node_modules/lucide-react/dist/esm/icons/tag.mjs
la = {
	name: "tag",
	size: 24,
	node: [["path", {
		d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
		key: "vktsd0"
	}], ["circle", {
		cx: "7.5",
		cy: "7.5",
		r: ".5",
		fill: "currentColor",
		key: "kqv944"
	}]]
};
la.node;
var ua = r(la), 
// node_modules/lucide-react/dist/esm/icons/thermometer.mjs
da = {
	name: "thermometer",
	size: 24,
	node: [["path", {
		d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0",
		key: "1qwqy4"
	}]]
};
da.node;
var fa = r(da), 
// node_modules/lucide-react/dist/esm/icons/toggle-right.mjs
pa = {
	name: "toggle-right",
	size: 24,
	node: [["circle", {
		cx: "15",
		cy: "12",
		r: "3",
		key: "1afu0r"
	}], ["rect", {
		width: "20",
		height: "14",
		x: "2",
		y: "5",
		rx: "7",
		key: "g7kal2"
	}]]
};
pa.node;
var ma = r(pa), 
// node_modules/lucide-react/dist/esm/icons/trees.mjs
ha = {
	name: "trees",
	size: 24,
	node: [
		["path", {
			d: "M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0",
			key: "wtc0yj"
		}],
		["path", {
			d: "M7 16v6",
			key: "1a82de"
		}],
		["path", {
			d: "M13 19v3",
			key: "13sx9i"
		}],
		["path", {
			d: "M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5",
			key: "1sj9kv"
		}]
	]
};
ha.node;
var ga = r(ha), 
// node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
_a = {
	name: "triangle-exclamation-point",
	size: 24,
	node: [
		["path", {
			d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
			key: "wmoenq"
		}],
		["path", {
			d: "M12 9v4",
			key: "juzpu7"
		}],
		["path", {
			d: "M12 17h.01",
			key: "p32p05"
		}]
	],
	aliases: ["alert-triangle", "triangle-alert"]
};
_a.node;
var va = r(_a), 
// node_modules/lucide-react/dist/esm/icons/user-round.mjs
ya = {
	name: "user-round",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "8",
		r: "5",
		key: "1hypcn"
	}], ["path", {
		d: "M20 21a8 8 0 0 0-16 0",
		key: "rfgkzh"
	}]],
	aliases: ["user-2"]
};
ya.node;
var ba = r(ya), 
// node_modules/lucide-react/dist/esm/icons/users.mjs
xa = {
	name: "users",
	size: 24,
	node: [
		["path", {
			d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
			key: "1yyitq"
		}],
		["path", {
			d: "M16 3.128a4 4 0 0 1 0 7.744",
			key: "16gr8j"
		}],
		["path", {
			d: "M22 21v-2a4 4 0 0 0-3-3.87",
			key: "kshegd"
		}],
		["circle", {
			cx: "9",
			cy: "7",
			r: "4",
			key: "nufk8"
		}]
	]
};
xa.node;
var Sa = r(xa), 
// node_modules/lucide-react/dist/esm/icons/warehouse.mjs
Ca = {
	name: "warehouse",
	size: 24,
	node: [
		["path", {
			d: "M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11",
			key: "pb2vm6"
		}],
		["path", {
			d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z",
			key: "doq5xv"
		}],
		["path", {
			d: "M6 13h12",
			key: "yf64js"
		}],
		["path", {
			d: "M6 17h12",
			key: "1jwigz"
		}]
	]
};
Ca.node;
var wa = r(Ca), 
// node_modules/lucide-react/dist/esm/icons/waves-horizontal.mjs
Ta = {
	name: "waves-horizontal",
	size: 24,
	node: [
		["path", {
			d: "M2 12q2.5 2 5 0t5 0 5 0 5 0",
			key: "8ddzzs"
		}],
		["path", {
			d: "M2 19q2.5 2 5 0t5 0 5 0 5 0",
			key: "1wj4st"
		}],
		["path", {
			d: "M2 5q2.5 2 5 0t5 0 5 0 5 0",
			key: "69x50u"
		}]
	],
	aliases: ["waves"]
};
Ta.node;
var Ea = r(Ta), 
// node_modules/lucide-react/dist/esm/icons/wrench.mjs
eo = {
	name: "wrench",
	size: 24,
	node: [["path", {
		d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",
		key: "1ngwbx"
	}]]
};
eo.node;
var to = r(eo), 
// node_modules/lucide-react/dist/esm/icons/x.mjs
no = {
	name: "x",
	size: 24,
	node: [["path", {
		d: "M18 6 6 18",
		key: "1bl5f8"
	}], ["path", {
		d: "m6 6 12 12",
		key: "d8bk6v"
	}]]
};
no.node;
var ro = r(no), 
// node_modules/lucide-react/dist/esm/icons/zap.mjs
io = {
	name: "zap",
	size: 24,
	node: [["path", {
		d: "M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z",
		key: "1ozidm"
	}]]
};
io.node;
var ao = r(io), 
// src/core/format.ts
oo = " · ", so = (...e) => e.filter(Boolean).join(oo), co = (e, ...t) => t.join(" ").toLowerCase().includes(e.trim().toLowerCase()), lo = (e) => ((e) => String(e || "").replace(/_/g, " "))(e).replace(/[- ]+/g, " ").replace(/^./, (e) => e.toUpperCase()), uo = (e, t) => JSON.stringify(e === void 0 ? null : e) === JSON.stringify(t === void 0 ? null : t), 
// node_modules/react/cjs/react-jsx-runtime.production.js
fo = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.transitional.element");
	function n(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = Symbol.for("react.fragment"), e.jsx = n, e.jsxs = n;
})), 
// renderer/api.tsx
j = (/* @__PURE__ */ e(((e, t) => {
	t.exports = fo();
})))(), po = /* @__PURE__ */ new Map();
function mo(e) {
	if (!/^\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*$/.test(e.path)) throw Error("Use an absolute panel or subpage path");
	if (po.has(e.path)) throw Error("That page already has a renderer");
	return po.set(e.path, e), window.dispatchEvent(new Event("home-reactor-pages")), () => {
		po.delete(e.path), window.dispatchEvent(new Event("home-reactor-pages"));
	};
}
var ho = S.createContext(null), go = S.createContext(null);
function _o() {
	let e = S.useContext(ho);
	if (!e) throw Error("Page outside Home Reactor");
	return e;
}
var vo = (e) => _o().hass.states[e];
function yo(e, t = !1) {
	let n = new URL(e, location.href);
	n.origin === location.origin && e.startsWith("/") && (t ? history.replaceState(history.state, "", n) : history.pushState({ from: location.pathname + location.search + location.hash }, "", n), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: t } })));
}
function bo(e, t, n = location.href) {
	let r = new URL(n, location.origin);
	return t ? r.searchParams.set(e, t) : r.searchParams.delete(e), r.pathname + r.search + r.hash;
}
function xo() {
	yo(bo("home_reactor", "off"));
}
function So() {
	yo(bo("home_reactor", "settings"));
}
var Co = (e, t, n) => ((e) => ({
	callWS: (t, n) => e().connection.sendMessagePromise({
		type: t,
		...n || {}
	}),
	subscribe: (t, n, r) => e().connection.subscribeMessage(r, {
		type: t,
		...n
	}),
	states: () => e().states || {}
}))(() => e).callWS(t, n), wo = (e) => e.entity_id.split(".")[0], M = (e) => String(e.attributes.friendly_name || lo(e.entity_id.split(".")[1] || wo(e))), To = (e) => !!e && e.state !== "unavailable" && e.state !== "unknown";
function Eo(e, t) {
	return e.state === "unavailable" ? "Offline" : e.state === "unknown" ? "No reading" : t.formatEntityState?.(e) || (e.state === "not_home" ? "Away" : lo(e.state) + " " + (e.attributes.unit_of_measurement || "")).trim();
}
var es = (e, t) => {
	let n = e.entities?.[t.entity_id];
	return n?.area_id || n?.device_id && e.devices?.[n.device_id]?.area_id || "";
}, ts = (e, t) => !!t && (!t.require_admin || e.user.is_admin) && ![
	"_my_redirect",
	"app",
	"notfound",
	"my"
].includes(t.url_path);
function ns(e, t) {
	return e.localize?.("panel." + (t.title || t.url_path)) || (t.title && !/^[a-z_-]+$/.test(t.title) ? t.title : {
		home: "Home",
		lovelace: "Overview",
		config: "Settings",
		light: "Lights",
		logbook: "Activity",
		todo: "To-do lists",
		profile: "Profile",
		"media-browser": "Media",
		marketplace: "Apps"
	}[t.url_path] || lo(t.title || t.url_path));
}
function rs(e, t, n, r) {
	let [i, a] = S.useState(0), o = e, { equal: s, paused: c, interval: l } = r || {}, [u, d] = S.useState({ id: "" });
	return S.useEffect(() => {
		if (!l || c) return;
		let e = setInterval(() => {
			document.hidden || a((e) => e + 1);
		}, l);
		return () => clearInterval(e);
	}, [
		o,
		l,
		c
	]), S.useEffect(() => {
		if (c) return;
		let e = !0, n = () => {
			e && d({
				id: o,
				failed: !0
			});
		}, r = setTimeout(() => {
			n(), e = !1;
		}, 2e4);
		return Promise.resolve().then(t).then((t) => {
			e && d((e) => e.id === o && e.data !== void 0 && s?.(e.data, t) ? e : {
				id: o,
				data: t
			});
		}, n).finally(() => clearTimeout(r)), () => {
			e = !1, clearTimeout(r);
		};
	}, [
		o,
		i,
		n,
		c
	]), {
		...u.id === o ? u : {},
		retry: () => a((e) => e + 1)
	};
}
function is({ result: e, children: t }) {
	return e.failed ? /* @__PURE__ */ j.jsxs("div", {
		className: "blank",
		role: "alert",
		children: [
			"Couldn’t load this information.",
			/* @__PURE__ */ j.jsx("button", {
				className: "outline",
				onClick: e.retry,
				children: "Try again"
			}),
			/* @__PURE__ */ j.jsx("button", {
				className: "link",
				onClick: xo,
				children: "Open original"
			})
		]
	}) : e.data === void 0 ? /* @__PURE__ */ j.jsxs("div", {
		role: "status",
		"aria-label": "Loading",
		className: "skeleton",
		children: [
			/* @__PURE__ */ j.jsx("i", {}),
			/* @__PURE__ */ j.jsx("i", {}),
			/* @__PURE__ */ j.jsx("i", {})
		]
	}) : t(e.data);
}
// renderer/components.tsx
var as = {
	home: rr,
	light: pr,
	climate: he,
	security: Ti,
	alarm_control_panel: Ti,
	energy: ao,
	history: pt,
	logbook: pi,
	map: yr,
	config: xi,
	profile: ba,
	lovelace: En,
	todo: hr,
	"media-browser": wr,
	maintenance: to,
	calendar: lt,
	lock: _r,
	scene: ia,
	script: ea,
	automation: ao,
	switch: si,
	input_boolean: ma,
	person: ba,
	media_player: oa,
	weather: on,
	fan: vn,
	sensor: Sn,
	binary_sensor: pe,
	cover: tt,
	camera: dt,
	battery: Ce,
	temperature: fa,
	door: mn,
	sun: ca,
	timer: _e,
	water_heater: bn,
	update: tr,
	button: li
};
function os({ item: e, size: t = 18 }) {
	let n = typeof e == "string" ? as[e] || lr : as[e.attributes.device_class] || as[wo(e)] || Et;
	return /* @__PURE__ */ j.jsx(n, {
		size: t,
		"aria-hidden": !0
	});
}
function ss({ title: e, description: t, children: n }) {
	return /* @__PURE__ */ j.jsxs("div", {
		className: "heading",
		children: [/* @__PURE__ */ j.jsxs("div", {
			className: "grow",
			children: [/* @__PURE__ */ j.jsx("h1", { children: e }), t && /* @__PURE__ */ j.jsx("p", { children: t })]
		}), n]
	});
}
function N({ title: e, children: t, action: n, className: r = "" }) {
	return /* @__PURE__ */ j.jsxs("section", {
		className: "card " + r,
		children: [(e || n) && /* @__PURE__ */ j.jsxs("div", {
			className: "sectionHead",
			children: [/* @__PURE__ */ j.jsx("h2", { children: e }), n]
		}), t]
	});
}
function cs({ title: e, children: t, close: n, drawer: r = !1 }) {
	let i = S.useRef(null);
	return S.useLayoutEffect(() => {
		let e = i.current;
		return e.showModal(), e.querySelector("[data-initial-focus]")?.focus(), () => e.close();
	}, []), /* @__PURE__ */ j.jsx("dialog", {
		ref: i,
		"aria-label": e,
		className: r ? "drawer" : "",
		onCancel: n,
		onClick: (e) => {
			e.target === i.current && n();
		},
		children: /* @__PURE__ */ j.jsxs("div", {
			className: "dialogBody",
			children: [/* @__PURE__ */ j.jsxs("div", {
				className: "sectionHead",
				children: [/* @__PURE__ */ j.jsx("h2", { children: e }), /* @__PURE__ */ j.jsx("button", {
					className: "icon",
					"aria-label": "Close",
					onClick: n,
					children: /* @__PURE__ */ j.jsx(ro, {})
				})]
			}), t]
		})
	});
}
function ls({ label: e, value: t, onChange: n, disabled: r = !1 }) {
	return /* @__PURE__ */ j.jsx("button", {
		className: "switch",
		role: "switch",
		"aria-checked": t,
		"aria-label": e,
		onClick: n,
		disabled: r,
		children: /* @__PURE__ */ j.jsx("span", {})
	});
}
function us({ value: e, onChange: t, label: n, focus: r = !1 }) {
	return /* @__PURE__ */ j.jsxs("label", {
		className: "search",
		children: [/* @__PURE__ */ j.jsx(hi, {}), /* @__PURE__ */ j.jsx("input", {
			type: "search",
			"data-initial-focus": r || void 0,
			value: e,
			"aria-label": n,
			placeholder: n,
			onChange: (e) => t(e.target.value)
		})]
	});
}
function ds({ values: e, current: t, choose: n, label: r }) {
	return /* @__PURE__ */ j.jsx("div", {
		className: "segments",
		role: "group",
		"aria-label": r,
		children: e.map((e) => /* @__PURE__ */ j.jsx("button", {
			"aria-pressed": t === e,
			onClick: () => n(e),
			children: e
		}, e))
	});
}
function fs({ entity: e, label: t, detail: n, readOnly: r = !1, onInfo: i }) {
	let { hass: a, moreInfo: o } = _o(), [s, c] = S.useState(!1), [l, u] = S.useState(!1), d = t || M(e), f = wo(e), p = !r && [
		"light",
		"fan",
		"switch",
		"input_boolean",
		"automation"
	].includes(f), m = !To(e) || a.connected === !1 || s;
	return /* @__PURE__ */ j.jsxs("div", {
		className: "entity",
		children: [/* @__PURE__ */ j.jsxs("div", {
			className: "row",
			children: [/* @__PURE__ */ j.jsxs("button", {
				className: "rowMain",
				onClick: () => (i || o)(e.entity_id),
				children: [
					/* @__PURE__ */ j.jsx("span", {
						className: "symbol " + (e.state === "on" ? "active" : ""),
						children: /* @__PURE__ */ j.jsx(os, { item: e })
					}),
					/* @__PURE__ */ j.jsxs("span", {
						className: "grow",
						children: [/* @__PURE__ */ j.jsx("strong", { children: d }), n && /* @__PURE__ */ j.jsx("small", { children: n })]
					}),
					/* @__PURE__ */ j.jsx("span", {
						className: "value",
						children: s ? "Saving…" : Eo(e, a)
					}),
					!p && /* @__PURE__ */ j.jsx(k, { className: "muted" })
				]
			}), p && /* @__PURE__ */ j.jsx(ls, {
				label: d,
				value: e.state === "on",
				onChange: async () => {
					if (!m) {
						c(!0), u(!1);
						try {
							await a.callService(f, e.state === "on" ? "turn_off" : "turn_on", {}, { entity_id: e.entity_id });
						} catch {
							u(!0);
						} finally {
							c(!1);
						}
					}
				},
				disabled: m
			})]
		}), l && /* @__PURE__ */ j.jsxs("small", {
			role: "alert",
			children: [
				"Couldn’t change ",
				d,
				". Check the connection and try again."
			]
		})]
	});
}
function ps({ list: e, empty: t = "No devices to show.", limit: n = 30, onInfo: r }) {
	let [i, a] = S.useState(n);
	return e.length ? /* @__PURE__ */ j.jsxs(j.Fragment, { children: [e.slice(0, i).map((e) => /* @__PURE__ */ j.jsx(fs, {
		entity: e,
		onInfo: r
	}, e.entity_id)), e.length > i && /* @__PURE__ */ j.jsxs("button", {
		className: "link",
		onClick: () => a(i + n),
		children: [
			"Show more (",
			e.length - i,
			")"
		]
	})] }) : /* @__PURE__ */ j.jsx("p", {
		className: "empty",
		children: t
	});
}
function ms({ label: e = "Open original" }) {
	return /* @__PURE__ */ j.jsxs("button", {
		className: "outline",
		onClick: xo,
		children: [e, /* @__PURE__ */ j.jsx(E, {})]
	});
}
function hs({ values: e, unit: t = "", label: n }) {
	let r = S.useMemo(() => function(e) {
		let t = e[0]?.time, n = e.at(-1)?.time, r = t != null && n != null && n > t && e.every((t, n) => Number.isFinite(t.time) && (!n || t.time >= e[n - 1].time)), i = (i) => 360 * (r ? (e[i].time - t) / (n - t) : i / (e.length - 1)), a = 1e400, o = -1e400, s = [];
		for (let t = 0; t < e.length;) {
			let n = Math.floor(i(t)), r = t, c = t;
			do {
				let n = e[t].value;
				n < e[r].value && (r = t), n > e[c].value && (c = t), a = Math.min(a, n), o = Math.max(o, n), t++;
			} while (t < e.length && Math.floor(i(t)) === n);
			s.push(Math.min(r, c)), r !== c && s.push(Math.max(r, c));
		}
		let c = s.map((t) => [i(t).toFixed(2), o === a ? 52 : 94 - (e[t].value - a) / (o - a) * 84].join(",")).join(" ");
		return {
			min: a,
			max: o,
			points: c
		};
	}(e), [e]);
	if (e.length < 2) return /* @__PURE__ */ j.jsx("p", {
		className: "empty",
		children: "More readings are needed to draw a trend."
	});
	let { min: i, max: a, points: o } = r, s = (e) => e.toLocaleString(void 0, { maximumFractionDigits: 2 }) + t;
	return /* @__PURE__ */ j.jsxs("figure", {
		className: "trend",
		children: [/* @__PURE__ */ j.jsxs("svg", {
			role: "img",
			"aria-label": n + " from " + s(e[0].value) + " to " + s(e.at(-1).value),
			viewBox: "0 0 360 106",
			preserveAspectRatio: "none",
			children: [
				[
					10,
					52,
					94
				].map((e) => /* @__PURE__ */ j.jsx("path", {
					d: "M0 " + e + "H360",
					stroke: "var(--line)",
					strokeDasharray: "4 4"
				}, e)),
				/* @__PURE__ */ j.jsx("polygon", {
					points: "0,104 " + o + " 360,104",
					fill: "var(--tint)"
				}),
				/* @__PURE__ */ j.jsx("polyline", {
					points: o,
					fill: "none",
					stroke: "var(--accent-text)",
					strokeWidth: "2",
					vectorEffect: "non-scaling-stroke",
					strokeLinejoin: "round"
				})
			]
		}), /* @__PURE__ */ j.jsxs("figcaption", { children: [/* @__PURE__ */ j.jsxs("span", { children: ["Low ", s(i)] }), /* @__PURE__ */ j.jsxs("span", { children: ["High ", s(a)] })] })]
	});
}
// src/cards/actions.ts
var gs = [
	"tap_action",
	"hold_action",
	"double_tap_action"
], _s = (e) => !!e && typeof e == "object" && !Array.isArray(e), vs = (e, t) => Object.keys(e).every((e) => t.includes(e)), ys = (e) => /^(light|switch|input_boolean|fan|automation)\./.test(e), bs = (e, t, n) => ({
	kind: "service",
	domain: e.split(".")[0],
	service: t,
	data: n,
	target: { entity_id: e }
}), xs = (e) => ({
	kind: "info",
	id: e
});
function Ss(e, t, n) {
	let r = { ...n };
	for (let n of [
		"tap",
		"hold",
		"double"
	]) {
		let i = n === "double" ? "double_tap_action" : `${n}_action`;
		if (!(i in e)) continue;
		let a = e[i];
		if (!_s(a)) return null;
		let o = ["action", "confirmation"], s;
		switch (a.action) {
			case "fire-dom-event":
				s = {
					kind: "event",
					detail: a
				};
				break;
			case "none":
				if (!vs(a, ["action"])) return null;
				delete r[n];
				continue;
			case "more-info": {
				let e = a.entity ?? t;
				if (!vs(a, [...o, "entity"]) || typeof e != "string" || !e) return null;
				s = xs(e);
				break;
			}
			case "toggle":
				if (!vs(a, o) || !ys(t)) return null;
				s = bs(t, "toggle");
				break;
			case "navigate":
				if (!vs(a, [...o, "navigation_path"]) || typeof a.navigation_path != "string" || !/^\/(?![\\/])/.test(a.navigation_path) || /[\t\r\n]/.test(a.navigation_path)) return null;
				s = {
					kind: "navigate",
					path: a.navigation_path
				};
				break;
			case "perform-action":
			case "call-service": {
				if (!vs(a, [
					...o,
					"service",
					"perform_action",
					"data",
					"service_data",
					"target"
				]) || "service" in a && "perform_action" in a || "data" in a && "service_data" in a) return null;
				let e = a.perform_action ?? a.service, t = a.data ?? a.service_data;
				if (a.data === null || a.service_data === null || typeof e != "string" || !/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e) || t !== void 0 && !_s(t) || a.target !== void 0 && !_s(a.target)) return null;
				let [n, r] = e.split(".");
				s = {
					kind: "service",
					domain: n,
					service: r,
					data: t,
					target: a.target
				};
				break;
			}
			default: return null;
		}
		if (a.confirmation !== void 0 && a.confirmation !== !1) {
			let e = a.confirmation;
			if (e !== !0 && (!_s(e) || !vs(e, ["text"]) || e.text !== void 0 && typeof e.text != "string")) return null;
			s.confirm = e !== !0 && typeof e.text == "string" && e.text ? e.text : "Run this action?";
		}
		r[n] = s;
	}
	return r;
}
// src/cards/model.ts
var Cs = (e, t) => t === 0 ? bs(e, "turn_off") : bs(e, "turn_on", { brightness_pct: t }), ws = [
	"type",
	"grid_options",
	"view_layout",
	"visibility",
	"disabled"
], Ts = 1, Es = 4, ec = [
	"entity",
	"name",
	...gs
], tc = (e) => typeof e == "string" ? e : "", nc = (e) => typeof e == "number" && Number.isFinite(e), rc = (e) => typeof e == "string" && /^\/(local|api\/image\/serve)\//.test(e) && !/[\\\s{}]|(?:^|\/)\.\.(?:\/|$)/.test(e);
function ic(e, t, n) {
	let r = tc(e.entity), i = t.states[r];
	if (!i || !/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/.test(r) || typeof i.state != "string" || e.name !== void 0 && typeof e.name != "string") return;
	let { state: a, attributes: o = {} } = i, s = tc(e.name) || tc(o.friendly_name) || r.split(".")[1].replaceAll("_", " "), c = t.connected !== !1 && !["unknown", "unavailable"].includes(a), l = ys(r), u = Ss(e, r, (n === "button" || n === "custom:mushroom-light-card") && l ? {
		tap: bs(r, "toggle"),
		hold: xs(r)
	} : { tap: xs(r) });
	if (!u) return;
	let d = t.format?.(r) ?? [a, tc(o.unit_of_measurement)].filter(Boolean).join(" ");
	if (typeof d != "string") return;
	let f = l && [
		"tile",
		"entities",
		"light"
	].includes(n) && !gs.some((t) => t in e);
	return {
		id: r,
		name: s,
		state: a,
		online: c,
		actions: u,
		icon: tc(o.device_class) || r.split(".")[0],
		text: t.connected === !1 ? "Offline" : d,
		toggle: f ? bs(r, a === "on" ? "turn_off" : "turn_on") : void 0
	};
}
function ac(e, t) {
	let n = Number(t), r = e.min ?? 0, i = e.max ?? 100;
	if (!t.trim() || !nc(n) || !nc(r) || !nc(i) || r >= i) return;
	let a = {
		min: r,
		max: i,
		value: n
	};
	if (e.severity !== void 0) {
		if (!_s(e.severity) || !vs(e.severity, [
			"green",
			"yellow",
			"red"
		])) return;
		let t = -1e400;
		for (let r of [
			"green",
			"yellow",
			"red"
		]) {
			let i = e.severity[r];
			if (i !== void 0) {
				if (!nc(i)) return;
				i <= n && i > t && (a.tone = r, t = i);
			}
		}
	}
	return a;
}
function oc(e, t) {
	if (!_s(e)) return;
	let n = tc(e.type);
	if (e.title !== void 0 && typeof e.title != "string") return;
	let r = {
		type: n,
		title: tc(e.title),
		rows: [],
		controls: []
	}, i = (...t) => vs(e, [...ws, ...t]);
	if (n === "heading" && i("heading", "heading_style", ...gs) && typeof e.heading == "string" && (e.heading_style === void 0 || e.heading_style === "title" || e.heading_style === "subtitle")) {
		let t = Ss(e, "", {});
		return t ? {
			...r,
			title: e.heading,
			actions: t
		} : void 0;
	}
	if (n === "markdown" && i("title", "content", ...gs)) {
		let n = function(e, t) {
			let n = tc(e).match(/^\s*\{\{\s*states\(\s*(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1\s*\)\s*\}\}\s*$/);
			if (n && typeof t[n[2]]?.state == "string") return [{
				level: 0,
				parts: [{
					text: t[n[2]].state,
					bold: !1
				}]
			}];
			if (typeof e != "string" || /[<>`[\]{}_|~\\]|^\s*(?:[-+*] |\d+\. |#{4}|---)/m.test(e)) return;
			let r = [];
			for (let t of e.split(/\r?\n/)) {
				let e = t.match(/^(#{1,3}) /)?.[1] || "", n = t.slice(e ? e.length + 1 : 0).split("**");
				if (n.length % 2 == 0 || n.some((e) => e.includes("*"))) return;
				r.push({
					level: e.length,
					parts: n.map((e, t) => ({
						text: e,
						bold: t % 2 == 1
					}))
				});
			}
			return r;
		}(e.content, t.states), i = Ss(e, "", {});
		return n && i ? {
			...r,
			blocks: n,
			actions: i
		} : void 0;
	}
	if (n === "picture" || n === "picture-glance" || n === "picture-entity") {
		if (n === "picture-entity" && e.camera_view === "live" && tc(e.entity).startsWith("camera.") && !("image" in e)) r.camera = tc(e.entity);
		else if (rc(e.image) && !("camera_view" in e)) r.image = e.image;
		else return;
		if (n !== "picture-entity") {
			let t = Ss(e, "", {});
			if (!t) return;
			if (r.actions = t, n === "picture") return i("image", "title", ...gs) ? r : void 0;
		}
	}
	if ([
		"entities",
		"glance",
		"picture-glance"
	].includes(n)) {
		if (!i("title", "entities", ...n === "entities" ? ["show_header_toggle"] : n === "glance" ? ["columns"] : ["image", ...gs]) || !Array.isArray(e.entities) || !e.entities.length || e.show_header_toggle !== void 0 && typeof e.show_header_toggle != "boolean") return;
		if (e.columns !== void 0) {
			if (!nc(e.columns) || !Number.isInteger(e.columns) || e.columns < 1 || e.columns > 12) return;
			r.columns = e.columns;
		}
		for (let [i, a] of e.entities.entries()) {
			let e = typeof a == "string" ? { entity: a } : a;
			if (n === "entities" && _s(e) && /^custom:[a-z][a-z0-9_]*-[a-z0-9_-]+$/.test(tc(e.type)) && vs(e, ["type", "entity"]) && typeof e.entity == "string" && t.states[e.entity]) {
				(r.customRows ??= /* @__PURE__ */ new Map()).set(i, e);
				continue;
			}
			if (!_s(e) || !vs(e, ec)) return;
			let o = ic(e, t, n);
			if (!o || n === "entities" && !ys(o.id) && !/^(sensor|binary_sensor|person|device_tracker|weather|sun|zone)\./.test(o.id)) return;
			r.rows.push(o);
		}
		if (n === "entities" && e.show_header_toggle !== !1) {
			let e = r.rows.filter((e) => e.toggle && e.online);
			for (let i of r.customRows?.values() || []) {
				let r = ic({ entity: i.entity }, t, n);
				r?.toggle && r.online && e.push(r);
			}
			e.length && (r.headerToggle = {
				kind: "service",
				domain: "homeassistant",
				service: e.some((e) => e.state === "on") ? "turn_off" : "turn_on",
				target: { entity_id: e.map((e) => e.id) }
			});
		}
		return r;
	}
	let a = {
		tile: ["features"],
		entity: ["card_mod"],
		button: ["title", "show_state"],
		gauge: [
			"min",
			"max",
			"severity"
		],
		"custom:mushroom-light-card": [],
		sensor: ["graph", "hours_to_show"],
		light: [],
		"media-control": [],
		thermostat: [],
		"weather-forecast": ["forecast_type", "show_forecast"],
		"picture-entity": ["image", "camera_view"],
		"todo-list": ["title"],
		"shopping-list": ["title"]
	};
	if (!Object.hasOwn(a, n) || !i(...ec, ...a[n]) || ["show_state", "show_forecast"].some((t) => t in e && typeof e[t] != "boolean") || n === "shopping-list" && (!t.shoppingList || "entity" in e)) return;
	let o = ic(n === "shopping-list" ? {
		...e,
		entity: t.shoppingList
	} : e, t, n);
	if (!o) return;
	r.rows.push(o);
	let { id: s, state: c } = o, l = t.states[s], u = l.attributes ?? {}, d = Number(u.supported_features) || 0, f = (e, t, n) => r.controls.push({
		label: e,
		command: bs(s, t, n)
	});
	switch (n) {
		case "tile":
			if ("features" in e) {
				if (!Array.isArray(e.features) || e.features.length !== 1 || !_s(e.features[0]) || !vs(e.features[0], ["type"]) || e.features[0].type !== "light-brightness" || !s.startsWith("light.") || !Array.isArray(u.supported_color_modes) || !u.supported_color_modes.some((e) => [
					"brightness",
					"color_temp",
					"hs",
					"xy",
					"rgb",
					"rgbw",
					"rgbww",
					"white"
				].includes(e))) return;
				r.brightness = c === "on" && nc(u.brightness) ? Math.round(u.brightness * 100 / 255) : 0;
			}
			break;
		case "entity":
			if ("card_mod" in e) {
				if (!_s(e.card_mod) || !vs(e.card_mod, ["style"])) return;
				let t = tc(e.card_mod.style).match(/^\s*ha-card\s*\{\s*color\s*:\s*(#[0-9a-f]{6}|#[0-9a-f]{3}|red|blue|green|black|white|orange|purple|gray|yellow)\s*(?:;\s*)?\}\s*$/i);
				if (!t) return;
				r.color = t[1];
			}
			break;
		case "custom:mushroom-light-card":
			if (!s.startsWith("light.")) return;
			o.online && c === "on" && nc(u.brightness) && (o.text = `${Math.round(u.brightness * 100 / 255)}%`);
			break;
		case "button":
			e.show_state !== !0 && (o.text = "");
			break;
		case "gauge":
			if (r.scale = ac(e, c), !r.scale && o.online) return;
			break;
		case "sensor":
			if (!s.startsWith("sensor.") || e.graph !== void 0 && !["none", "line"].includes(tc(e.graph))) return;
			if (e.graph === "line") {
				let t = e.hours_to_show ?? 24;
				if (!nc(t) || t <= 0 || t > 744) return;
				r.detail = {
					kind: "history",
					hours: t,
					unit: tc(u.unit_of_measurement)
				};
			}
			break;
		case "light":
			if (!s.startsWith("light.")) return;
			if (nc(u.brightness) && c === "on") {
				r.subtitle = `${Math.round(u.brightness / 2.55)}%`;
				for (let e of [
					25,
					50,
					75,
					100
				]) f(`${e}%`, "turn_on", { brightness_pct: e });
			}
			break;
		case "thermostat": {
			if (!s.startsWith("climate.") || d & 2 && !nc(u.temperature)) return;
			let e = u.temperature, t = nc(u.target_temp_step) ? u.target_temp_step : 1;
			if (r.subtitle = [nc(u.current_temperature) ? `Current ${u.current_temperature}°` : "", nc(e) ? `Target ${e}°` : ""].filter(Boolean).join(" · "), nc(e) && t > 0 && nc(u.min_temp) && nc(u.max_temp)) for (let n of [-t, t]) {
				let t = Number((e + n).toFixed(4));
				t >= u.min_temp && t <= u.max_temp && f(`${n > 0 ? "+" : ""}${n}°`, "set_temperature", { temperature: t });
			}
			if (Array.isArray(u.hvac_modes)) for (let e of u.hvac_modes) typeof e == "string" && e !== c && f(e.replaceAll("_", " "), "set_hvac_mode", { hvac_mode: e });
			break;
		}
		case "media-control":
			if (!s.startsWith("media_player.")) return;
			r.subtitle = [tc(u.media_artist), tc(u.media_title)].filter(Boolean).join(" · "), d & 16 && f("Previous", "media_previous_track"), c === "playing" && d & 1 ? f("Pause", "media_pause") : c !== "playing" && d & 16384 && f("Play", "media_play"), d & 32 && f("Next", "media_next_track"), d & 1024 && (f("Quieter", "volume_down"), f("Louder", "volume_up")), c === "off" && d & 128 && f("Power on", "turn_on"), c !== "off" && d & 256 && f("Power off", "turn_off");
			break;
		case "weather-forecast": {
			if (!s.startsWith("weather.")) return;
			let t = tc(u.temperature_unit);
			if (nc(u.temperature) && (r.subtitle = `${u.temperature}${t}`), e.show_forecast !== !1) {
				let n = e.forecast_type ?? "daily";
				if (n !== "daily" && n !== "hourly" && n !== "twice_daily") return;
				r.detail = {
					kind: "forecast",
					period: n,
					unit: t
				};
			}
			break;
		}
		case "todo-list":
		case "shopping-list":
			if (!s.startsWith("todo.")) return;
			r.detail = {
				kind: "tasks",
				canAdd: !!(d & Ts),
				canEdit: !!(d & Es),
				revision: l.last_updated || c
			};
	}
	return r;
}
// renderer/card-binding.ts
function sc(e) {
	return {
		states: e.states,
		connected: e.connected,
		format: (t) => Eo(e.states[t], e),
		get shoppingList() {
			let t = Object.keys(e.states).filter((t) => t.startsWith("todo.") && !e.entities?.[t]?.hidden), n = t.filter((t) => e.entities?.[t]?.platform === "shopping_list");
			return n.length === 1 ? n[0] : t.length === 1 ? t[0] : void 0;
		}
	};
}
function cc({ hass: e, moreInfo: t, navigate: n }) {
	return async (r) => {
		if (!r.confirm || window.confirm(r.confirm)) switch (r.kind) {
			case "info": return t(r.id);
			case "navigate": return n(r.path);
			case "service":
				if (e.connected === !1) throw Error("Disconnected");
				await e.callService(r.domain, r.service, r.data, r.target);
		}
	};
}
function lc(e) {
	return {
		async history(t, n) {
			return ((await Co(e, "history/history_during_period", {
				entity_ids: [t],
				start_time: (/* @__PURE__ */ new Date(Date.now() - n * 36e5)).toISOString(),
				end_time: (/* @__PURE__ */ new Date()).toISOString(),
				minimal_response: !0,
				no_attributes: !0
			}))[t] || []).flatMap((e) => {
				let t = Number(e.s);
				return Number.isFinite(t) ? [{
					value: t,
					time: e.lu ?? e.lc
				}] : [];
			});
		},
		async tasks(t) {
			return (await Co(e, "todo/item/list", { entity_id: t })).items;
		},
		forecast(t, n, r) {
			return e.connection.subscribeMessage((e) => r(e.forecast || []), {
				type: "weather/subscribe_forecast",
				entity_id: t,
				forecast_type: n
			});
		}
	};
}
// renderer/cards.tsx
function uc({ actions: e, run: t, children: n, className: r, label: i }) {
	let a = S.useRef(null), o = S.useRef({
		actions: e,
		run: t
	}), s = !!(e.tap || e.hold || e.double);
	if (S.useLayoutEffect(() => {
		o.current = {
			actions: e,
			run: t
		};
	}), S.useLayoutEffect(() => {
		if (a.current) return function(e, t, n) {
			let r = new AbortController(), i = { signal: r.signal }, a, o, s = !1, c, l = () => {
				clearTimeout(a), c = void 0;
			}, u = (r) => {
				let i = t()[r];
				i && e.isConnected && !e.disabled && (i.kind === "event" ? (!i.confirm || window.confirm(i.confirm)) && e.dispatchEvent(new CustomEvent("ll-custom", {
					bubbles: !0,
					composed: !0,
					detail: structuredClone(i.detail)
				})) : n(i));
			};
			return e.addEventListener("pointerdown", (e) => {
				e.button === 0 && e.isPrimary && (l(), s = !1, c = e, t().hold && (a = window.setTimeout(() => {
					s = !0, clearTimeout(o), o = void 0, u("hold");
				}, 500)));
			}, i), e.addEventListener("pointermove", (e) => {
				c && Math.hypot(e.clientX - c.clientX, e.clientY - c.clientY) > 10 && (s = !0, l());
			}, i), e.addEventListener("pointerup", l, i), e.addEventListener("pointercancel", () => {
				s = !0, l();
			}, i), e.addEventListener("pointerleave", l, i), e.addEventListener("contextmenu", (e) => {
				t().hold && e.preventDefault();
			}, i), e.addEventListener("keydown", (e) => {
				e.key === "Enter" && (e.altKey || e.shiftKey) && (e.preventDefault(), e.repeat || u(e.altKey ? "hold" : "double"));
			}, i), e.addEventListener("click", (e) => {
				l(), e.detail && s ? s = !1 : !t().double || !e.detail ? (clearTimeout(o), o = void 0, u("tap")) : o === void 0 ? o = window.setTimeout(() => {
					o = void 0, u("tap");
				}, 300) : (clearTimeout(o), o = void 0, u("double"));
			}, i), () => {
				l(), clearTimeout(o), r.abort();
			};
		}(a.current, () => o.current.actions, (e) => o.current.run(e));
	}, [s]), !s) return /* @__PURE__ */ j.jsx("div", {
		className: r,
		children: n
	});
	let c = [e.hold ? "Alt+Enter" : "", e.double ? "Shift+Enter" : ""].filter(Boolean).join(" ");
	return /* @__PURE__ */ j.jsx("button", {
		ref: a,
		className: r,
		"aria-label": i,
		"aria-keyshortcuts": c || void 0,
		children: n
	});
}
function dc({ blocks: e }) {
	return e.map(({ level: e, parts: t }, n) => /* @__PURE__ */ j.jsx(e === 1 ? "h2" : e === 2 ? "h3" : e === 3 ? "h4" : "p", { children: t.map(({ bold: e, text: t }, n) => e ? /* @__PURE__ */ j.jsx("strong", { children: t }, n) : t) }, n));
}
function fc({ reading: e, run: t, busy: n }) {
	let { name: r, state: i, icon: a, text: o, actions: s, toggle: c, online: l } = e;
	return /* @__PURE__ */ j.jsx("div", {
		className: "entity",
		children: /* @__PURE__ */ j.jsxs("div", {
			className: "row",
			children: [/* @__PURE__ */ j.jsxs(uc, {
				className: "rowMain",
				actions: s,
				run: t,
				children: [
					/* @__PURE__ */ j.jsx("span", {
						className: "symbol " + (i === "on" ? "active" : ""),
						children: /* @__PURE__ */ j.jsx(os, { item: a })
					}),
					/* @__PURE__ */ j.jsx("strong", {
						className: "grow",
						children: r
					}),
					o && /* @__PURE__ */ j.jsx("span", {
						className: "value",
						children: o
					})
				]
			}), c && /* @__PURE__ */ j.jsx(ls, {
				label: r,
				value: i === "on",
				disabled: n || !l,
				onChange: () => t(c)
			})]
		})
	});
}
function pc({ id: e, period: t, unit: n, subscribe: r }) {
	let [i, a] = S.useState(), [o, s] = S.useState(!1);
	return S.useEffect(() => {
		let n = !1, i;
		return a(void 0), s(!1), r(e, t, (e) => {
			n || a(e);
		}).then((e) => {
			n ? e() : i = e;
		}).catch(() => {
			n || s(!0);
		}), () => {
			n = !0, i?.();
		};
	}, [
		e,
		t,
		r
	]), o || i?.length === 0 ? /* @__PURE__ */ j.jsx("p", { children: "Forecast unavailable." }) : i ? /* @__PURE__ */ j.jsx("ul", {
		className: "forecast",
		children: i.slice(0, 5).map((e, r) => /* @__PURE__ */ j.jsxs("li", { children: [
			/* @__PURE__ */ j.jsx("time", {
				dateTime: e.datetime,
				children: new Date(e.datetime).toLocaleString(void 0, t === "daily" ? { weekday: "short" } : {
					weekday: "short",
					hour: "numeric"
				})
			}),
			/* @__PURE__ */ j.jsx("span", { children: e.condition?.replaceAll("-", " ") }),
			/* @__PURE__ */ j.jsx("strong", { children: [e.templow, e.temperature].filter((e) => e != null).map((e) => `${e}${n}`).join(" / ") })
		] }, r))
	}) : /* @__PURE__ */ j.jsx("p", {
		role: "status",
		children: "Loading forecast…"
	});
}
function mc({ reading: e, hours: t, unit: n, load: r }) {
	let i = rs(`${e.id}:${t}`, () => r(e.id, t), r, { interval: 12e4 });
	return /* @__PURE__ */ j.jsx(is, {
		result: i,
		children: (t) => /* @__PURE__ */ j.jsx(hs, {
			values: t,
			unit: n,
			label: e.name
		})
	});
}
function hc({ id: e, detail: t, load: n, dispatch: r }) {
	let [i, a] = S.useState(""), [o, s] = S.useState(!1), [c, l] = S.useState(!1), u = rs(e, () => n(e), t.revision, { interval: 6e4 });
	async function d(t) {
		if (!(o || !t && !i.trim())) {
			s(!0), l(!1);
			try {
				await r(t ? bs(e, "update_item", {
					item: t.uid,
					status: t.status === "completed" ? "needs_action" : "completed"
				}) : bs(e, "add_item", { item: i.trim() })), t || a(""), u.retry();
			} catch {
				l(!0);
			} finally {
				s(!1);
			}
		}
	}
	return /* @__PURE__ */ j.jsxs(j.Fragment, { children: [
		t.canAdd && /* @__PURE__ */ j.jsxs("form", {
			className: "toolbar",
			onSubmit: (e) => {
				e.preventDefault(), d();
			},
			children: [/* @__PURE__ */ j.jsx("input", {
				placeholder: "New item",
				"aria-label": "New item",
				value: i,
				disabled: o,
				onChange: (e) => a(e.target.value)
			}), /* @__PURE__ */ j.jsx("button", {
				className: "primary",
				disabled: o || !i.trim(),
				children: "Add"
			})]
		}),
		c && /* @__PURE__ */ j.jsx("p", {
			role: "alert",
			children: "Couldn’t update the list. Try again."
		}),
		/* @__PURE__ */ j.jsx(is, {
			result: u,
			children: (e) => e.length ? [!1, !0].map((n) => {
				let r = e.filter((e) => e.status === "completed" === n);
				return r.length ? /* @__PURE__ */ j.jsxs("div", { children: [/* @__PURE__ */ j.jsxs("h3", { children: [
					n ? "Completed" : "To do",
					" · ",
					r.length
				] }), r.map((e) => /* @__PURE__ */ j.jsxs("button", {
					className: "rowMain item",
					role: "checkbox",
					"aria-checked": n,
					disabled: o || !t.canEdit,
					onClick: () => d(e),
					children: [/* @__PURE__ */ j.jsx("span", {
						"aria-hidden": !0,
						children: n ? "✓" : "○"
					}), e.summary]
				}, e.uid))] }, String(n)) : null;
			}) : /* @__PURE__ */ j.jsx("p", {
				className: "empty",
				children: "Nothing on this list yet."
			})
		})
	] });
}
function gc({ value: e, reading: t, run: n, busy: r }) {
	let i = S.useRef(null);
	return S.useLayoutEffect(() => {
		i.current.value = String(e);
	}, [e, t.id]), S.useLayoutEffect(() => {
		let e = i.current, r = () => {
			e.disabled || n(Cs(t.id, e.valueAsNumber));
		};
		return e.addEventListener("change", r), () => e.removeEventListener("change", r);
	}, [t.id, n]), /* @__PURE__ */ j.jsx("input", {
		ref: i,
		type: "range",
		min: "0",
		max: "100",
		disabled: r || !t.online,
		"aria-label": `${t.name} brightness`
	});
}
// renderer/importer.tsx
function _c(e, t) {
	return Co(e, "lovelace/config", {
		url_path: t,
		force: !1
	});
}
var vc = (e, t, n) => "/" + e + "/" + encodeURIComponent(t.path || String(n)), yc = (e, t) => e.title || (e.path ? lo(e.path) : "View " + (t + 1));
function bc(e, t) {
	return !!e && typeof e == "object" && !Array.isArray(e) && (e.title === void 0 || typeof e.title == "string") && (e.path === void 0 || typeof e.path == "string") && (e.visible === void 0 || e.visible === !0 || Array.isArray(e.visible) && e.visible.some((e) => e?.user === t.user.id));
}
var xc = (e, t) => Object.keys(e).every((e) => t.includes(e));
function Sc(e) {
	let t = [
		"type",
		"grid_options",
		"view_layout",
		"visibility",
		"disabled"
	];
	return [
		"horizontal-stack",
		"vertical-stack",
		"grid"
	].includes(e.type) && Array.isArray(e.cards) && (e.title === void 0 || typeof e.title == "string") && xc(e, [
		...t,
		"title",
		"cards",
		"columns",
		"square"
	]) ? "group" : e.type === "conditional" && e.card && Array.isArray(e.conditions) && e.conditions.length && e.conditions.every((e) => e && typeof e == "object" && "condition" in e && typeof e.condition == "string") && xc(e, [
		...t,
		"conditions",
		"card"
	]) ? "conditional" : "leaf";
}
function Cc(e, t) {
	let n = oc(e, sc(t));
	return n ? {
		kind: "react",
		model: n
	} : {
		kind: "native",
		reason: e.type.startsWith("custom:") ? "custom resource" : e.entity && !t.states[e.entity] ? "missing entity" : "unsupported options or controls"
	};
}
var wc = (e) => e.type === "panel" || e.panel === !0, Tc = (e) => [
	"picture",
	"picture-entity",
	"picture-glance"
].includes(e.type), Ec = (e) => Tc(e) || Sc(e) === "group" && e.cards.some(Ec);
function el(e) {
	try {
		return tl(e);
	} catch {
		return !1;
	}
}
function tl(e) {
	if (e.strategy || ![
		"sections",
		"masonry",
		"sidebar",
		"panel",
		void 0
	].includes(e.type)) return !1;
	for (let t of [
		e.sidebar?.content_label,
		e.sidebar?.sidebar_label,
		e.back_path
	]) if (t !== void 0 && typeof t != "string") return !1;
	if (e.footer?.max_width !== void 0 && typeof e.footer.max_width != "number" || wc(e) && ((e.cards?.length || 0) > 1 || e.sections?.length) || e.cards?.length && e.sections?.length) return !1;
	let t = /* @__PURE__ */ new Set(), n = [], r = (e = []) => e.forEach((e) => {
		if (e && typeof e == "object") {
			if (e.type !== void 0 && typeof e.type != "string") throw Error("Invalid badge type");
			t.add(e);
		}
	}), i = (e) => {
		if (e) {
			if (typeof e.type != "string") throw Error("Invalid card type");
			t.add(e), Sc(e) === "group" && e.cards.forEach(i), Sc(e) === "conditional" && (n.push(e.conditions), i(e.card));
		}
	}, a = (e) => !e || e.strategy || e.type && e.type !== "grid" || e.title !== void 0 && typeof e.title != "string" ? !1 : (t.add(e), e.cards?.forEach(i), r(e.badges), e.sections?.every(a) ?? !0);
	if (e.cards?.forEach(i), r(e.badges), i(e.header?.card), i(e.footer?.card), e.sidebar && t.add(e.sidebar), e.sections?.some((e) => !a(e)) || e.sidebar?.sections?.some((e) => !a(e))) return !1;
	let o = (e) => !e || typeof e != "object" ? !0 : "condition" in e && e.condition === "view_columns" ? !1 : Object.values(e).every(o);
	for (let e of t) {
		if (!e || typeof e != "object" || "visibility" in e && !Array.isArray(e.visibility) || "disabled" in e && typeof e.disabled != "boolean") return !1;
		n.push(e.visibility);
	}
	return o(n);
}
async function nl() {
	let e = window;
	for (let t = 0; t < 50 && !e.loadCardHelpers; t++) await new Promise((e) => setTimeout(e, 100));
	if (!e.loadCardHelpers) throw Error("No dashboard helpers");
	return e.loadCardHelpers();
}
var rl = S.createContext(null);
function il({ item: e, children: t }) {
	return e.disabled ? null : e.visibility?.length ? /* @__PURE__ */ j.jsx(al, {
		item: e,
		children: t
	}) : t;
}
function al({ item: e, children: t }) {
	let n = S.useContext(go), r = e.visibility.map((e) => {
		if (!e || typeof e != "object" || !xc(e, [
			"condition",
			"entity",
			"state",
			"state_not"
		]) || !("condition" in e && e.condition === "state" && "entity" in e && typeof e.entity == "string")) return;
		let t = n.states[e.entity]?.state;
		if (t === void 0 || "state" in e == "state_not" in e) return;
		let r = "state" in e ? e.state : "state_not" in e ? e.state_not : null, i = Array.isArray(r) ? r : [r];
		if (i.length && !i.some((e) => typeof e != "string" || /^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/i.test(e))) return i.includes(t) === "state" in e;
	});
	return r.every((e) => e !== void 0) ? r.every(Boolean) ? t : null : /* @__PURE__ */ j.jsx(ol, {
		item: e,
		children: t
	});
}
function ol({ item: e, children: t }) {
	let n = S.useContext(go), { helpers: r, fallback: i } = S.useContext(rl), a = S.useRef(n), o = S.useRef(null), [s, c] = S.useState(!1);
	return S.useLayoutEffect(() => {
		a.current = n;
		try {
			o.current?.update(n);
		} catch {
			c(!1), i();
		}
	}, [n, i]), S.useLayoutEffect(() => {
		let t = !0;
		return c(!1), r().then((n) => {
			t && (n.subscribeVisibility ? o.current = n.subscribeVisibility(a.current, structuredClone(e.visibility), (e, n) => {
				t && (c(!n && e === "visible"), n && i());
			}, { entity_id: e.entity }) : i());
		}).catch(() => {
			t && i();
		}), () => {
			t = !1;
			let e = o.current;
			o.current = null, e?.unsubscribe();
		};
	}, [
		e.visibility,
		e.entity,
		r,
		i
	]), s ? t : null;
}
function sl(e) {
	return !!e && typeof e == "object" && ("card_mod" in e || Object.values(e).some(sl));
}
function cl({ config: e, badge: t = !1, panel: n = !1, row: r = !1 }) {
	let i = S.useContext(go), { helpers: a, fallback: o, styles: s } = S.useContext(rl), c = S.useRef(i), l = S.useRef(null), [u, d] = S.useState(0), [f, p] = S.useState(!1);
	S.useLayoutEffect(() => {
		c.current = i;
		let e = l.current?.firstElementChild;
		if (e) try {
			e.hass = i;
		} catch {
			e.remove(), p(!0);
		}
	}, [i]), S.useLayoutEffect(() => {
		let i = !0, u, f, m = l.current, h = (e) => {
			if (e.stopPropagation(), u && i) try {
				n && (u.layout = "panel"), u.preview = !1, u.hass = c.current;
			} catch {
				_();
			}
		}, g = (e) => {
			e.stopPropagation(), i && d((e) => e + 1);
		}, _ = () => {
			i && (m.replaceChildren(), p(!0));
		};
		return p(!1), a().then(async (a) => {
			if (!customElements.get("card-mod") && sl(e) && await s(), i) {
				try {
					let n = structuredClone(e);
					u = r ? a.createRowElement?.(n) : t ? a.createBadgeElement?.(n) : a.createCardElement(n);
				} catch {
					_();
					return;
				}
				if (!(u instanceof HTMLElement)) u = void 0, _();
				else if (u.addEventListener("ll-rebuild", g, { once: !0 }), u.addEventListener("ll-upgrade", h, { once: !0 }), [
					"hui-error-card",
					"hui-error-badge",
					"hui-error-entity-row"
				].includes(u.localName)) u.style.display === "none" ? f = window.setTimeout(_, 6e3) : _();
				else try {
					n && (u.layout = "panel"), u.preview = !1, u.hass = c.current, m.replaceChildren(u);
				} catch {
					_();
				}
			}
		}).catch(() => {
			i && o();
		}), () => {
			i = !1, clearTimeout(f), u?.removeEventListener("ll-rebuild", g), u?.removeEventListener("ll-upgrade", h), m.replaceChildren();
		};
	}, [
		e,
		t,
		n,
		r,
		u,
		a,
		o,
		s
	]);
	let m = Tc(e) ? " importPhoto" : e.type === "markdown" ? " importMarkdown" : "";
	return /* @__PURE__ */ j.jsxs(j.Fragment, { children: [/* @__PURE__ */ j.jsx("div", {
		className: r ? "importRow" : t ? "importBadge" : "nativeCard importNative" + m,
		hidden: f,
		ref: l
	}), f && /* @__PURE__ */ j.jsxs("div", {
		className: "card item",
		role: "status",
		children: [
			r ? "Row" : t ? "Badge" : "Card",
			" unavailable: ",
			e.type,
			". ",
			/* @__PURE__ */ j.jsx("button", {
				className: "link",
				onClick: xo,
				children: "Open original"
			})
		]
	})] });
}
function ll({ items: e, scroll: t = !1 }) {
	let n = S.useMemo(() => e?.filter(Boolean).map((e) => typeof e == "string" ? {
		type: "entity",
		entity: e,
		show_name: !0
	} : {
		...e,
		type: e.type || "entity"
	}) || [], [e]);
	return n.length ? /* @__PURE__ */ j.jsx("div", {
		className: "importBadges" + (t ? " scrolling" : ""),
		role: "group",
		"aria-label": "Badges",
		children: n.map((e, t) => /* @__PURE__ */ j.jsx(il, {
			item: e,
			children: /* @__PURE__ */ j.jsx(cl, {
				config: e,
				badge: !0
			})
		}, t))
	}) : null;
}
var ul = class extends S.Component {
	state = { failed: !1 };
	static getDerivedStateFromError() {
		return { failed: !0 };
	}
	componentDidUpdate(e) {
		this.state.failed && e.card !== this.props.card && this.setState({ failed: !1 });
	}
	render() {
		return this.state.failed ? /* @__PURE__ */ j.jsxs("div", {
			className: "card",
			role: "alert",
			children: ["Card unavailable. ", /* @__PURE__ */ j.jsx("button", {
				className: "link",
				onClick: xo,
				children: "Open original"
			})]
		}) : this.props.children;
	}
};
function dl({ card: e, panel: t = !1 }) {
	return /* @__PURE__ */ j.jsx(il, {
		item: e,
		children: /* @__PURE__ */ j.jsx(ul, {
			card: e,
			children: /* @__PURE__ */ j.jsx(hl, {
				card: e,
				panel: t
			})
		})
	});
}
function fl({ id: e, unavailable: t }) {
	let n = S.useContext(go), { helpers: r } = S.useContext(rl), i = S.useRef(null), a = S.useRef(n);
	return S.useLayoutEffect(() => {
		a.current = n;
		let e = i.current?.firstElementChild;
		e && (e.hass = n);
	}, [n]), S.useLayoutEffect(() => {
		let n = !0, o = i.current;
		return r().then(() => {
			if (!n) return;
			if (!customElements.get("hui-image")) return t();
			let r = document.createElement("hui-image");
			Object.assign(r, {
				entity: e,
				cameraImage: e,
				cameraView: "live",
				hass: a.current
			}), o.replaceChildren(r);
		}).catch(() => {
			n && t();
		}), () => {
			n = !1, o.replaceChildren();
		};
	}, [
		e,
		r,
		t
	]), /* @__PURE__ */ j.jsx("span", { ref: i });
}
var pl = S.memo(function({ model: e, dispatch: t, data: n, camera: r, customRows: i }) {
	let { type: a, title: o, rows: s, controls: c, actions: l = {}, blocks: u, image: d, scale: f, detail: p, headerToggle: m } = e, h = s[0], [g, _] = S.useState(!1), [v, y] = S.useState(!1), b = S.useRef(!1), x = (e) => {
		b.current || (b.current = !0, _(!0), y(!1), t(e).catch(() => y(!0)).finally(() => {
			b.current = !1, _(!1);
		}));
	}, ee = v && /* @__PURE__ */ j.jsx("p", {
		role: "alert",
		children: "Action failed. Check the connection and permissions."
	});
	if (a === "heading") return /* @__PURE__ */ j.jsxs("h2", {
		className: "groupTitle",
		"data-react-card": a,
		children: [/* @__PURE__ */ j.jsx(uc, {
			actions: l,
			className: "cardHeading",
			run: x,
			children: o
		}), ee]
	});
	let C = a === "glance" || a === "picture-glance", w = s.map((e, t) => /* @__PURE__ */ j.jsx(fc, {
		reading: e,
		run: x,
		busy: g
	}, e.id + ":" + t));
	return i?.forEach((e, t) => w.splice(t, 0, e)), /* @__PURE__ */ j.jsxs("section", {
		className: "card interpreted",
		"data-react-card": a,
		style: e.color ? { color: e.color } : void 0,
		children: [
			(o || m) && /* @__PURE__ */ j.jsxs("div", {
				className: "sectionHead",
				children: [o && /* @__PURE__ */ j.jsx("h2", { children: o }), m && /* @__PURE__ */ j.jsx("button", {
					className: "outline",
					disabled: g,
					onClick: () => x(m),
					children: m.service === "turn_on" ? "Turn all on" : "Turn all off"
				})]
			}),
			r && /* @__PURE__ */ j.jsx(uc, {
				className: "cardImage",
				run: x,
				actions: h.actions,
				label: h.name,
				children: r
			}),
			d && /* @__PURE__ */ j.jsx(uc, {
				className: "cardImage",
				run: x,
				actions: a === "picture-entity" ? h.actions : l,
				children: /* @__PURE__ */ j.jsx("img", {
					src: d,
					alt: o || h?.name || "Dashboard picture"
				})
			}),
			u && /* @__PURE__ */ j.jsxs("div", {
				className: "markdown",
				children: [/* @__PURE__ */ j.jsx(dc, { blocks: u }), (l.tap || l.hold || l.double) && /* @__PURE__ */ j.jsx(uc, {
					actions: l,
					run: x,
					className: "outline",
					children: "Run action"
				})]
			}),
			/* @__PURE__ */ j.jsx("div", {
				className: C ? "cardGlance" : void 0,
				style: e.columns ? { gridTemplateColumns: `repeat(${e.columns},minmax(0,1fr))` } : void 0,
				children: w
			}),
			e.subtitle && /* @__PURE__ */ j.jsx("p", { children: e.subtitle }),
			e.brightness !== void 0 && /* @__PURE__ */ j.jsx(gc, {
				reading: h,
				value: e.brightness,
				run: x,
				busy: g
			}),
			f && /* @__PURE__ */ j.jsx("meter", {
				"aria-label": h.name,
				min: f.min,
				max: f.max,
				value: f.value,
				"data-tone": f.tone
			}),
			!!c.length && /* @__PURE__ */ j.jsx("div", {
				className: "cardControls",
				children: c.map(({ label: e, command: t }) => /* @__PURE__ */ j.jsx("button", {
					className: "outline",
					disabled: g || !h.online,
					onClick: () => x(t),
					children: e
				}, e))
			}),
			h?.online && p?.kind === "forecast" && /* @__PURE__ */ j.jsx(pc, {
				id: h.id,
				period: p.period,
				unit: p.unit,
				subscribe: n.forecast
			}),
			h?.online && p?.kind === "history" && /* @__PURE__ */ j.jsx(mc, {
				reading: h,
				hours: p.hours,
				unit: p.unit,
				load: n.history
			}),
			h?.online && p?.kind === "tasks" && /* @__PURE__ */ j.jsx(hc, {
				id: h.id,
				detail: p,
				load: n.tasks,
				dispatch: t
			}),
			ee
		]
	});
});
function ml({ card: e, panel: t }) {
	let n = _o(), r = n.hass, i = S.useRef(n);
	S.useLayoutEffect(() => {
		i.current = n;
	});
	let a = S.useMemo(() => (e) => cc(i.current)(e), []), o = S.useMemo(() => lc(r), [r.connection]), s = e.entity && !e.entities ? r.states[e.entity] : r.states, c = S.useMemo(() => Cc(e, r), [
		e,
		s,
		r.connected,
		r.entities,
		r.formatEntityState
	]), [l, u] = S.useState(), d = S.useMemo(() => () => u(e), [e]);
	if (c.kind === "native" || l === e) return /* @__PURE__ */ j.jsx(cl, {
		config: e,
		panel: t
	});
	let { camera: f, customRows: p } = c.model;
	return /* @__PURE__ */ j.jsx(pl, {
		model: c.model,
		data: o,
		dispatch: a,
		camera: f && /* @__PURE__ */ j.jsx(fl, {
			id: f,
			unavailable: d
		}),
		customRows: p && new Map([...p].map(([e, t]) => [e, /* @__PURE__ */ j.jsx(cl, {
			config: t,
			row: !0
		}, e)]))
	}, e.type + ":" + (c.model.rows[0]?.id || ""));
}
function hl({ card: e, panel: t }) {
	let n = Sc(e);
	if (n === "conditional") return /* @__PURE__ */ j.jsx(al, {
		item: { visibility: e.conditions },
		children: /* @__PURE__ */ j.jsx(dl, { card: e.card })
	});
	if (n === "group") {
		let t = e.type === "vertical-stack", n = e.type === "horizontal-stack" ? e.cards.length : Number(e.columns) || 3;
		return /* @__PURE__ */ j.jsxs("div", {
			className: t ? "stack importStack" : "importCards",
			style: t ? void 0 : { gridTemplateColumns: "repeat(" + Math.max(1, Math.min(12, Math.floor(n))) + ",minmax(0,1fr))" },
			children: [e.title && /* @__PURE__ */ j.jsx("h2", {
				className: "groupTitle",
				children: e.title
			}), e.cards.map((e, t) => e && /* @__PURE__ */ j.jsx(dl, { card: e }, t))]
		});
	}
	return /* @__PURE__ */ j.jsx(ml, {
		card: e,
		panel: t
	});
}
function gl({ items: e }) {
	return e.map((e, t) => /* @__PURE__ */ j.jsx(il, {
		item: e,
		children: /* @__PURE__ */ j.jsxs("div", {
			className: "stack importGroup",
			children: [
				e.title && /* @__PURE__ */ j.jsx("h2", { children: e.title }),
				/* @__PURE__ */ j.jsx(ll, { items: e.badges }),
				e.cards?.map((e, t) => e && /* @__PURE__ */ j.jsx(dl, { card: e }, t)),
				!!e.sections?.length && /* @__PURE__ */ j.jsx(gl, { items: e.sections })
			]
		})
	}, t));
}
function _l({ views: e, id: t, current: n }) {
	let { hass: r } = _o(), i = S.useRef(null), a = e[n], o = e.map((e, t) => ({
		v: e,
		i: t
	})).filter(({ v: e }) => bc(e, r) && !e.subview);
	if (S.useLayoutEffect(() => {
		let e = i.current, t = e?.querySelector("[aria-current]");
		if (!e || !t) return;
		let n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
		(r.left < n.left || r.right > n.right) && (e.scrollLeft += r.left - n.left - (n.width - r.width) / 2);
	}, [n]), a.subview) {
		let e = a.back_path && /^\/(?![\/\\])/.test(a.back_path) ? a.back_path : "/" + t;
		return /* @__PURE__ */ j.jsx("div", { children: /* @__PURE__ */ j.jsxs("button", {
			className: "link",
			onClick: () => yo(e),
			children: [/* @__PURE__ */ j.jsx(yt, { "aria-hidden": !0 }), "Back to dashboard"]
		}) });
	}
	return o.length < 2 ? null : /* @__PURE__ */ j.jsx("nav", {
		ref: i,
		className: "tabs importTabs",
		"aria-label": "Dashboard views",
		children: o.map(({ v: e, i: r }) => /* @__PURE__ */ j.jsx("button", {
			"aria-current": n === r ? "page" : void 0,
			onClick: () => yo(vc(t, e, r)),
			children: yc(e, r)
		}, r))
	});
}
function vl({ show: e }) {
	return S.useLayoutEffect(() => (e(!0), () => e(!1)), [e]), null;
}
function yl({ views: e, id: t, current: n, title: r, show: i }) {
	let a = e[n], { header: o, footer: s, sidebar: c } = a, [l, u] = S.useState(), [d, f] = S.useState(0);
	S.useEffect(() => {
		if (l !== a || typeof window.loadCardHelpers == "function") return;
		let e = setInterval(() => {
			typeof window.loadCardHelpers == "function" && (clearInterval(e), f((e) => e + 1), u(void 0));
		}, 1e3);
		return () => clearInterval(e);
	}, [l, a]);
	let p = S.useMemo(() => {
		let e, t;
		return {
			helpers: () => e ??= nl(),
			styles: function() {
				return t ??= new Promise((e) => {
					let t = setTimeout(e, 3e3);
					customElements.whenDefined("card-mod").then(() => {
						clearTimeout(t), e();
					});
				});
			},
			fallback: () => u(a)
		};
	}, [a, d]), m = S.useMemo(() => el(a), [a]);
	if (l === a || !m) return /* @__PURE__ */ j.jsx(vl, { show: i });
	let h = wc(a), g = h && a.cards?.some(Ec), _ = /* @__PURE__ */ j.jsx(ll, {
		items: a.badges,
		scroll: o?.badges_wrap === "scroll"
	}), v = /* @__PURE__ */ j.jsx("div", {
		className: h ? "importPanel" + (g ? " importGallery" : "") : "importGrid",
		children: a.sections?.length ? /* @__PURE__ */ j.jsx(gl, { items: a.sections }) : a.cards?.map((e, t) => e && /* @__PURE__ */ j.jsx(dl, {
			card: e,
			panel: h
		}, t))
	});
	return /* @__PURE__ */ j.jsx(rl.Provider, {
		value: p,
		children: /* @__PURE__ */ j.jsxs("div", {
			className: "importPage stack",
			children: [
				h || o?.card ? /* @__PURE__ */ j.jsx("h1", {
					className: "importTitle",
					children: r
				}) : /* @__PURE__ */ j.jsx(ss, { title: r }),
				/* @__PURE__ */ j.jsx(_l, {
					views: e,
					id: t,
					current: n
				}),
				/* @__PURE__ */ j.jsxs("div", {
					className: "importView stack",
					children: [
						(o?.card || !!a.badges?.length) && /* @__PURE__ */ j.jsxs("div", {
							className: "importHeader " + (o?.layout || "responsive"),
							children: [
								o?.badges_position === "top" && _,
								o?.card && /* @__PURE__ */ j.jsx(dl, { card: o.card }),
								o?.badges_position !== "top" && _
							]
						}),
						c?.sections?.length ? /* @__PURE__ */ j.jsxs("div", {
							className: "dashboard",
							children: [/* @__PURE__ */ j.jsxs("div", {
								className: "stack",
								children: [c.content_label && /* @__PURE__ */ j.jsx("h2", { children: c.content_label }), v]
							}), /* @__PURE__ */ j.jsx(il, {
								item: c,
								children: /* @__PURE__ */ j.jsxs("div", {
									className: "stack",
									children: [c.sidebar_label && /* @__PURE__ */ j.jsx("h2", { children: c.sidebar_label }), /* @__PURE__ */ j.jsx(gl, { items: c.sections })]
								})
							})]
						}) : v,
						s?.card && /* @__PURE__ */ j.jsx("div", {
							className: "importFooter",
							style: { maxWidth: s.max_width || 600 },
							children: /* @__PURE__ */ j.jsx(dl, { card: s.card })
						}),
						!a.cards?.length && !a.sections?.length && !o?.card && !a.badges?.length && !s?.card && !c?.sections?.length && /* @__PURE__ */ j.jsxs(N, { children: [/* @__PURE__ */ j.jsx("p", { children: "This view has no cards." }), /* @__PURE__ */ j.jsx("button", {
							className: "link",
							onClick: xo,
							children: "Edit in Home Assistant"
						})] })
					]
				}, n)
			]
		})
	});
}
function bl({ panel: e, path: t, title: n, hass: r, show: i, classic: a }) {
	let o = e.url_path, s = rs(o, () => _c(r, o), r.connection, {
		equal: uo,
		paused: r.connected === !1
	});
	S.useEffect(() => {
		let e = !1, t;
		return r.connection.subscribeEvents?.((e) => {
			(e.data?.url_path ?? "lovelace") === o && s.retry();
		}, "lovelace_updated").then((n) => {
			e ? n() : t = n;
		}).catch(() => {}), () => {
			e = !0, t?.();
		};
	}, [o, r.connection]);
	let c = /* @__PURE__ */ j.jsx(vl, { show: i });
	return s.failed ? c : /* @__PURE__ */ j.jsx(is, {
		result: s,
		children: (e) => {
			if (!Array.isArray(e?.views) || !e.views.length || e.strategy || t.split("/").length > 3) return c;
			let s = e.views, l;
			try {
				l = decodeURIComponent(t.split("/")[2] || "");
			} catch {
				return c;
			}
			let u = l ? s.findIndex((e) => e?.path === l) : s.findIndex((e) => bc(e, r) && !e.subview);
			u < 0 && /^\d+$/.test(l) && (u = Number(l));
			let d = s[u];
			return !d || !bc(d, r) || a.includes(vc(o, d, u)) ? c : /* @__PURE__ */ j.jsx(yl, {
				views: s,
				id: o,
				current: u,
				title: n,
				show: i
			});
		}
	});
}
// renderer/catalogs.tsx
function xl(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw Error("Unexpected index response");
	return e;
}
function Sl(e) {
	if (!Array.isArray(e)) throw Error("Unexpected list response");
	return e.map(xl);
}
var P = (e) => typeof e == "string" ? e.trim() : "", Cl = (e) => Array.isArray(e) ? e.length : 0, wl = (e) => Date.parse(P(e)) || 0;
function Tl(e, t) {
	return wl(e) ? new Date(wl(e)).toLocaleString(void 0, {
		timeZone: t.config.time_zone,
		dateStyle: "medium",
		timeStyle: "short"
	}) : "Not reported";
}
var El = {
	apps: {
		title: "Apps",
		noun: "App",
		icon: rt,
		filters: [
			"Running",
			"Stopped",
			"Updates"
		],
		load: async function(e) {
			let t = xl(await Co(e, "supervisor/api", {
				endpoint: "/addons",
				method: "get"
			})), n = {
				started: "Running",
				stopped: "Stopped",
				startup: "Starting",
				error: "Needs attention"
			};
			return { items: Sl(t.addons).filter((e) => e.system_managed !== !0).map((e) => {
				let t = n[P(e.state)] || "Unknown", r = e.update_available === !0, i = P(e.version), a = [["Status", t], ["Installed version", i || "Not reported"]];
				return r && a.push(["Available version", P(e.version_latest) || "Update available"]), P(e.stage) && a.push(["Release channel", P(e.stage)]), {
					name: P(e.name) || "Unnamed app",
					subtitle: so(i, r ? "Update available" : ""),
					status: t,
					filters: [t, ...r ? ["Updates"] : []],
					facts: a
				};
			}) };
		}
	},
	backup: {
		title: "Backups",
		noun: "Backup",
		icon: fn,
		filters: ["Automatic settings", "Needs attention"],
		load: async function(e) {
			let t = xl(await Co(e, "backup/info")), n = [];
			wl(t.last_completed_automatic_backup) && n.push(["Last automatic backup", Tl(t.last_completed_automatic_backup, e)]), wl(t.next_automatic_backup) && n.push(["Next automatic backup", Tl(t.next_automatic_backup, e)]);
			let r = t.agent_errors && Object.keys(xl(t.agent_errors)).length ? "Some backup locations didn’t respond. The list may be incomplete." : void 0;
			return {
				items: Sl(t.backups).map((t) => {
					let n = Object.values(xl(t.agents || {})).map(xl), r = Cl(t.failed_agent_ids) + Cl(t.failed_addons) + Cl(t.failed_folders), i = [["Created", Tl(t.date, e)], ["Locations", String(n.length)]];
					n.length && n.every((e) => typeof e.protected == "boolean") && i.push(["Encrypted copies", n.filter((e) => e.protected).length + " of " + n.length]), P(t.homeassistant_version) && i.push(["Home Assistant version", P(t.homeassistant_version)]), r && i.push(["Failed locations or items", String(r)]);
					let a = t.with_automatic_settings === !0;
					return typeof t.with_automatic_settings == "boolean" && i.push(["Automatic settings", a ? "Yes" : "No"]), {
						name: P(t.name) || "Backup",
						subtitle: Tl(t.date, e),
						order: wl(t.date),
						status: r ? "Needs attention" : n.length === 1 ? "1 location" : n.length + " locations",
						filters: [...a ? ["Automatic settings"] : [], ...r ? ["Needs attention"] : []],
						facts: i
					};
				}),
				overview: n,
				warning: r
			};
		}
	},
	tags: {
		title: "Tags",
		noun: "Tag",
		icon: ua,
		filters: ["Scanned", "Unscanned"],
		load: async function(e) {
			return { items: Sl(await Co(e, "tag/list")).map((t) => {
				let n = wl(t.last_scanned), r = e.devices?.[P(t.device_id)], i = [["Last scan", n ? Tl(t.last_scanned, e) : "No scan recorded"]], a = r?.name_by_user || r?.name;
				return a && i.push(["Last scanned by", a]), {
					name: P(t.name) || "Unnamed tag",
					subtitle: n ? "Last scan " + Tl(t.last_scanned, e) : "No scan recorded",
					status: "",
					order: n,
					filters: [n ? "Scanned" : "Unscanned"],
					facts: i
				};
			}) };
		}
	},
	blueprint: {
		title: "Blueprints",
		noun: "Blueprint",
		icon: at,
		filters: ["Automation", "Script"],
		load: async function(e) {
			let t = ["automation", "script"], n = await Promise.allSettled(t.map(async (t) => {
				let n = xl(await Co(e, "blueprint/list", { domain: t })), r = t === "automation" ? "Automation" : "Script";
				return Object.values(n).map((e) => {
					let t = xl(e), n = xl(t.metadata || {}), i = [["Type", r]], a = P(n.author), o = n.homeassistant && P(xl(n.homeassistant).min_version);
					return a && i.push(["Author", a]), typeof o == "string" && o && i.push(["Minimum Home Assistant version", o]), t.error && i.push(["Status", "Open the original list to check this blueprint."]), {
						name: P(n.name) || "Unnamed blueprint",
						subtitle: so(r, a),
						status: t.error ? "Needs attention" : "",
						filters: [r],
						facts: i
					};
				});
			}));
			if (n.every((e) => e.status === "rejected")) throw Error("Blueprint list unavailable");
			let r = n.findIndex((e) => e.status === "rejected");
			return {
				items: n.flatMap((e) => e.status === "fulfilled" ? e.value : []),
				warning: r >= 0 ? "Couldn’t load " + t[r] + " blueprints. Try refreshing the list." : void 0
			};
		}
	},
	"voice-assistants": {
		title: "Voice assistants",
		noun: "Assistant",
		icon: Cr,
		filters: ["Preferred", "Other"],
		load: async function(e) {
			let t = xl(await Co(e, "assist_pipeline/pipeline/list"));
			return { items: Sl(t.pipelines).map((e) => {
				let n = !!e.id && e.id === t.preferred_pipeline, r = function(e) {
					if (!e) return "Not reported";
					try {
						return new Intl.DisplayNames(void 0, { type: "language" }).of(e.replaceAll("_", "-")) || e;
					} catch {
						return e;
					}
				}(P(e.language)), i = [["Language", r], ["Preferred assistant", n ? "Yes" : "No"]];
				return "stt_engine" in e && i.push(["Speech to text", e.stt_engine ? "Configured" : "Off"]), "tts_engine" in e && i.push(["Text to speech", e.tts_engine ? "Configured" : "Off"]), typeof e.prefer_local_intents == "boolean" && i.push(["Prefer local commands", e.prefer_local_intents ? "Yes" : "No"]), {
					name: P(e.name) || "Unnamed assistant",
					subtitle: r,
					status: n ? "Preferred" : "",
					order: Number(n),
					filters: [n ? "Preferred" : "Other"],
					facts: i
				};
			}) };
		}
	}
}, eu = Object.keys(El), F = /* @__PURE__ */ new Map([
	["/config/apps/installed", "apps"],
	["/config/backup/overview", "backup"],
	["/config/voice-assistants/assistants", "voice-assistants"]
]);
function I(e) {
	return F.get(e) ?? eu.find((t) => e === "/config/" + t || e === "/config/" + t + "/dashboard");
}
function tu({ facts: e }) {
	return /* @__PURE__ */ j.jsx("div", { children: e.map(([e, t]) => /* @__PURE__ */ j.jsxs("div", {
		className: "item row",
		children: [/* @__PURE__ */ j.jsx("span", {
			className: "grow",
			children: e
		}), /* @__PURE__ */ j.jsx("span", {
			className: "value",
			children: t
		})]
	}, e)) });
}
function nu({ h: e, definition: t, route: n }) {
	let { title: r, noun: i, icon: a, filters: o, load: s } = t, [c, l] = S.useState(""), [u, d] = S.useState("All"), [f, p] = S.useState(30), [m, h] = S.useState(null), g = rs(n + "/" + e.user.id + "/" + e.connected, async () => {
		let t = await s(e);
		return t.items.sort((e, t) => (t.order || 0) - (e.order || 0) || e.name.localeCompare(t.name)), t;
	}), _ = "Manage " + r.toLowerCase(), v = () => {
		l(""), d("All"), p(30);
	};
	return /* @__PURE__ */ j.jsxs("div", {
		className: "narrow stack",
		children: [/* @__PURE__ */ j.jsx(ss, {
			title: r,
			children: /* @__PURE__ */ j.jsx(ms, { label: _ })
		}), /* @__PURE__ */ j.jsx(is, {
			result: g,
			children: ({ items: e, overview: t, warning: n }) => {
				let s = c.toLowerCase().trim(), y = e.filter((e) => (u === "All" || e.filters.includes(u)) && so(e.name, e.subtitle, e.status).toLowerCase().includes(s));
				return /* @__PURE__ */ j.jsxs(j.Fragment, { children: [
					n && /* @__PURE__ */ j.jsx("p", {
						role: "status",
						className: "warning",
						children: n
					}),
					!!t?.length && /* @__PURE__ */ j.jsx(N, {
						title: "Automatic backups",
						children: /* @__PURE__ */ j.jsx(tu, { facts: t })
					}),
					!!e.length && /* @__PURE__ */ j.jsxs("div", {
						className: "toolbar",
						children: [/* @__PURE__ */ j.jsx(us, {
							value: c,
							label: "Search " + r.toLowerCase(),
							onChange: (e) => {
								l(e), p(30);
							}
						}), /* @__PURE__ */ j.jsx(ds, {
							label: i + " filter",
							current: u,
							values: ["All", ...o],
							choose: (e) => {
								d(e), p(30);
							}
						})]
					}),
					/* @__PURE__ */ j.jsxs("div", {
						className: "between",
						children: [/* @__PURE__ */ j.jsxs("small", {
							role: "status",
							children: [
								y.length === e.length ? e.length : y.length + " of " + e.length,
								" ",
								e.length === 1 ? i.toLowerCase() : r.toLowerCase()
							]
						}), /* @__PURE__ */ j.jsxs("button", {
							className: "link",
							onClick: g.retry,
							children: [/* @__PURE__ */ j.jsx(di, { "aria-hidden": !0 }), "Refresh"]
						})]
					}),
					/* @__PURE__ */ j.jsxs(N, { children: [
						y.slice(0, f).map((e, t) => /* @__PURE__ */ j.jsxs("button", {
							className: "rowMain item",
							"aria-haspopup": "dialog",
							onClick: () => h(e),
							children: [
								/* @__PURE__ */ j.jsx("span", {
									className: "symbol",
									children: /* @__PURE__ */ j.jsx(a, { "aria-hidden": !0 })
								}),
								/* @__PURE__ */ j.jsxs("span", {
									className: "grow",
									children: [/* @__PURE__ */ j.jsx("strong", { children: e.name }), e.subtitle && /* @__PURE__ */ j.jsx("small", { children: e.subtitle })]
								}),
								e.status && /* @__PURE__ */ j.jsx("span", {
									className: "value",
									children: e.status
								}),
								/* @__PURE__ */ j.jsx(k, { "aria-hidden": !0 })
							]
						}, t)),
						!y.length && /* @__PURE__ */ j.jsx("div", {
							className: "empty",
							children: e.length ? /* @__PURE__ */ j.jsxs(j.Fragment, { children: [/* @__PURE__ */ j.jsx("p", { children: "No matches. Try another search or filter." }), /* @__PURE__ */ j.jsx("button", {
								className: "link",
								onClick: v,
								children: "Clear filters"
							})] }) : /* @__PURE__ */ j.jsx("p", { children: n ? "No entries to show." : "No " + r.toLowerCase() + " yet." })
						}),
						y.length > f && /* @__PURE__ */ j.jsxs("button", {
							className: "link",
							onClick: () => p(f + 30),
							children: [
								"Show more (",
								y.length - f,
								")"
							]
						})
					] }),
					m && e.includes(m) && /* @__PURE__ */ j.jsxs(cs, {
						drawer: !0,
						title: i + " details",
						close: () => h(null),
						children: [
							/* @__PURE__ */ j.jsx("strong", { children: m.name }),
							/* @__PURE__ */ j.jsx(tu, { facts: m.facts }),
							/* @__PURE__ */ j.jsx(ms, { label: _ })
						]
					})
				] });
			}
		})]
	});
}
function ru({ hass: e, path: t }) {
	let n = I(t);
	return !e.user.is_admin || !n ? /* @__PURE__ */ j.jsx(ms, {}) : /* @__PURE__ */ j.jsx(nu, {
		h: e,
		route: n,
		definition: El[n]
	}, n);
}
// renderer/directories.tsx
var iu = {
	devices: {
		title: "Devices",
		noun: "device",
		icon: un,
		filters: [
			"All",
			"No area",
			"Unavailable"
		],
		manage: "Manage devices"
	},
	integrations: {
		title: "Integrations",
		noun: "integration",
		icon: st,
		filters: [
			"All",
			"Needs attention",
			"Disabled"
		],
		manage: "Manage integrations"
	},
	areas: {
		title: "Areas",
		noun: "area",
		icon: rr,
		filters: [
			"All",
			"With devices",
			"Empty"
		],
		manage: "Manage areas, labels & zones"
	}
}, au = (e, t) => e + " " + (e === 1 ? t : t === "entity" ? "entities" : t + "s"), ou = (e, t) => e.name.localeCompare(t.name), su = (e) => e.name_by_user || e.name || e.model || "Unnamed device", cu = (e) => "/config/devices/device/" + encodeURIComponent(e) + "?home_reactor=off", lu = {
	loaded: "Loaded",
	setup_retry: "Retrying setup",
	setup_error: "Setup failed",
	migration_error: "Migration failed",
	failed_unload: "Couldn’t unload",
	not_loaded: "Not loaded",
	setup_in_progress: "Setting up",
	unload_in_progress: "Unloading"
}, uu = (e) => !!e.disabled_by, du = (e) => !uu(e) && [
	"setup_error",
	"setup_retry",
	"migration_error",
	"failed_unload",
	"failed_load"
].includes(e.state), fu = (e) => e.state === "unavailable", pu = (e) => !e.devices.size && !e.entities.length;
function mu(e, t) {
	let n = e.entities.filter(fu).length, r = e.entries.some(du) ? "Needs attention" : e.entries.length && e.entries.every(uu) ? "Disabled" : void 0;
	return so(e.subtitle, t === "devices" ? void 0 : au(e.devices.size, "device"), au(e.entities.length, "entity"), e.disabled ? "Disabled" : r, n ? n + " unavailable" : void 0);
}
function hu({ row: e, kind: t, page: n, close: r }) {
	let [i, a] = S.useState(""), [o, s] = S.useState(20), c = iu[t].noun, l = t === "devices" ? cu(e.id) : "/config/" + t + "/" + c + "/" + encodeURIComponent(e.id) + "?home_reactor=off", u = (e) => {
		r(), n.navigate(e);
	}, d = i.trim().toLocaleLowerCase(), f = (e) => co(d, e), p = [...e.devices].filter(([, e]) => f(e)).sort((e, t) => e[1].localeCompare(t[1])), m = e.entities.filter((e) => f(M(e)) || f(e.entity_id)), h = e.entries.filter((e) => f(e.title)), g = h.length + p.length + m.length, _ = (e) => {
		r(), requestAnimationFrame(() => n.moreInfo(e));
	};
	return /* @__PURE__ */ j.jsxs(cs, {
		drawer: !0,
		title: lo(c) + " details",
		close: r,
		children: [
			/* @__PURE__ */ j.jsxs("div", { children: [/* @__PURE__ */ j.jsx("strong", { children: e.name }), /* @__PURE__ */ j.jsx("small", { children: mu(e, t) })] }),
			/* @__PURE__ */ j.jsxs("button", {
				className: "primary",
				onClick: () => u(l),
				children: [
					"Manage ",
					c,
					/* @__PURE__ */ j.jsx(E, { "aria-hidden": !0 })
				]
			}),
			e.entries.length + e.devices.size + e.entities.length > 7 && /* @__PURE__ */ j.jsx(us, {
				label: "Search details",
				value: i,
				onChange: (e) => {
					a(e), s(20);
				}
			}),
			!!h.length && /* @__PURE__ */ j.jsxs("div", { children: [/* @__PURE__ */ j.jsx("h3", { children: "Configuration entries" }), h.slice(0, o).map((t) => /* @__PURE__ */ j.jsxs("div", {
				className: "row item",
				children: [/* @__PURE__ */ j.jsx("strong", {
					className: "grow",
					children: t.title || e.name
				}), /* @__PURE__ */ j.jsx("small", {
					className: !uu(t) && t.state === "loaded" ? "positive" : "",
					children: uu(t) ? "Disabled" : lu[t.state] || lo(t.state || "unknown")
				})]
			}, t.entry_id))] }),
			!!p.length && /* @__PURE__ */ j.jsxs("div", { children: [/* @__PURE__ */ j.jsx("h3", { children: "Devices" }), p.slice(0, o).map(([e, t]) => /* @__PURE__ */ j.jsxs("button", {
				className: "rowMain item",
				onClick: () => u(cu(e)),
				children: [
					/* @__PURE__ */ j.jsx(un, { "aria-hidden": !0 }),
					/* @__PURE__ */ j.jsx("span", {
						className: "grow",
						children: t
					}),
					/* @__PURE__ */ j.jsx(E, { "aria-hidden": !0 })
				]
			}, e))] }),
			!!m.length && /* @__PURE__ */ j.jsxs("div", { children: [/* @__PURE__ */ j.jsx("h3", { children: "Entities" }), m.slice(0, o).map((e) => /* @__PURE__ */ j.jsxs("button", {
				className: "rowMain item",
				onClick: () => _(e.entity_id),
				children: [
					/* @__PURE__ */ j.jsx(os, { item: e }),
					/* @__PURE__ */ j.jsxs("span", {
						className: "grow",
						children: [/* @__PURE__ */ j.jsx("strong", { children: M(e) }), /* @__PURE__ */ j.jsx("small", { children: e.entity_id })]
					}),
					/* @__PURE__ */ j.jsx("span", {
						className: "value",
						children: Eo(e, n.hass)
					}),
					/* @__PURE__ */ j.jsx(k, { "aria-hidden": !0 })
				]
			}, e.entity_id))] }),
			!g && /* @__PURE__ */ j.jsx("p", {
				className: "empty",
				children: d ? "Nothing matches this search." : "No visible devices or entities here yet."
			}),
			Math.max(p.length, h.length, m.length) > o && /* @__PURE__ */ j.jsx("button", {
				className: "link",
				onClick: () => s(o + 20),
				children: "Show more"
			})
		]
	});
}
var gu = [];
function _u({ page: e, kind: t, entries: n = gu, refresh: r }) {
	let i = e.hass, [a, o] = S.useState(""), [s, c] = S.useState(""), [l, u] = S.useState("All"), [d, f] = S.useState(30), { title: p, noun: m, icon: h, filters: g } = iu[t], _ = S.useMemo(() => function(e, t, n) {
		let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = (e, t, n = "") => {
			let i = {
				id: e,
				name: t,
				subtitle: n,
				devices: /* @__PURE__ */ new Map(),
				entries: [],
				entities: []
			};
			return r.set(e, i), i;
		};
		if (t === "areas") for (let t of Object.values(e.areas || {})) a(t.area_id, t.name);
		if (t === "integrations") {
			for (let t of n) {
				let n = e.localize?.("component." + t.domain + ".title") || lo(t.domain);
				(r.get(t.domain) || a(t.domain, n)).entries.push(t), i.set(t.entry_id, t.domain);
			}
			for (let e of r.values()) {
				let t = e.entries.map((e) => e.title).filter(Boolean);
				e.subtitle = t.length > 2 ? t.slice(0, 2).join(", ") + " +" + (t.length - 2) : t.join(", "), e.subtitle === e.name && (e.subtitle = "");
			}
		}
		for (let [n, o] of Object.entries(e.devices || {})) {
			let s = su(o);
			if (t === "devices") {
				let t = o.area_id && e.areas?.[o.area_id]?.name, r = a(n, s, so(t || "No area", o.manufacturer, o.model === s ? void 0 : o.model));
				r.disabled = !!o.disabled_by, r.unassigned = !t;
			} else if (t === "areas") o.area_id && r.get(o.area_id)?.devices.set(n, s);
			else for (let e of o.config_entries || []) {
				let t = i.get(e);
				t && r.get(t)?.devices.set(n, s);
			}
		}
		for (let n of Object.values(e.states)) {
			let a = e.entities?.[n.entity_id];
			if (!a || a.hidden || e.summaryHidden?.has(n.entity_id)) continue;
			let o = a.config_entry_id && i.get(a.config_entry_id), s = t === "areas" ? es(e, n) : t === "devices" ? a.device_id : o || a.platform, c = s && r.get(s);
			if (c && (c.entities.push(n), t === "integrations" && a.device_id)) {
				let t = e.devices?.[a.device_id];
				t && c.devices.set(a.device_id, su(t));
			}
		}
		return [...r.values()].sort(ou);
	}(i, t, n), [
		i.devices,
		i.entities,
		i.areas,
		i.states,
		i.summaryHidden,
		i.localize,
		t,
		n
	]), v = a.trim().toLocaleLowerCase(), y = _.filter((e) => function(e, t) {
		switch (t) {
			case "Needs attention": return e.entries.some(du);
			case "Disabled": return e.entries.some(uu);
			case "Unavailable": return e.entities.some(fu);
			case "No area": return e.unassigned;
			case "With devices": return e.devices.size > 0;
			case "Empty": return pu(e);
			default: return !0;
		}
	}(e, l) && (!v || so(e.name, e.subtitle, ...e.entries.map((e) => e.title)).toLocaleLowerCase().includes(v))), b = _.find((e) => e.id === s);
	return /* @__PURE__ */ j.jsxs(j.Fragment, { children: [
		/* @__PURE__ */ j.jsxs("div", {
			className: "toolbar",
			children: [/* @__PURE__ */ j.jsx(us, {
				label: "Search " + p.toLowerCase(),
				value: a,
				onChange: (e) => {
					o(e), f(30);
				}
			}), /* @__PURE__ */ j.jsx(ds, {
				label: lo(m) + " filter",
				current: l,
				values: g,
				choose: (e) => {
					u(e), f(30);
				}
			})]
		}),
		/* @__PURE__ */ j.jsxs("div", {
			className: "between",
			children: [/* @__PURE__ */ j.jsx("small", {
				role: "status",
				children: y.length === _.length ? au(_.length, m) : y.length + " of " + au(_.length, m)
			}), r && /* @__PURE__ */ j.jsxs("button", {
				className: "link",
				onClick: r,
				children: [/* @__PURE__ */ j.jsx(di, { "aria-hidden": !0 }), "Refresh"]
			})]
		}),
		y.length ? /* @__PURE__ */ j.jsx("div", {
			className: t === "devices" ? "card" : "importGrid",
			children: y.slice(0, d).map((e) => /* @__PURE__ */ j.jsxs("button", {
				className: t === "devices" ? "rowMain item" : "card room",
				"aria-haspopup": "dialog",
				onClick: () => c(e.id),
				children: [
					/* @__PURE__ */ j.jsx("span", {
						className: "symbol",
						children: /* @__PURE__ */ j.jsx(h, { "aria-hidden": !0 })
					}),
					/* @__PURE__ */ j.jsxs("span", {
						className: "grow",
						children: [/* @__PURE__ */ j.jsx("strong", { children: e.name }), /* @__PURE__ */ j.jsx("small", { children: mu(e, t) })]
					}),
					/* @__PURE__ */ j.jsx(k, { "aria-hidden": !0 })
				]
			}, e.id))
		}) : /* @__PURE__ */ j.jsx(N, { children: /* @__PURE__ */ j.jsx("div", {
			className: "empty",
			children: _.length ? /* @__PURE__ */ j.jsxs(j.Fragment, { children: [/* @__PURE__ */ j.jsx("p", { children: "No matches for this search or filter." }), /* @__PURE__ */ j.jsx("button", {
				className: "link",
				onClick: () => {
					o(""), u("All"), f(30);
				},
				children: "Clear filters"
			})] }) : /* @__PURE__ */ j.jsxs("p", { children: [
				"No ",
				p.toLowerCase(),
				" to show yet."
			] })
		}) }),
		y.length > d && /* @__PURE__ */ j.jsxs("button", {
			className: "outline",
			onClick: () => f(d + 30),
			children: [
				"Show more (",
				y.length - d,
				")"
			]
		}),
		b && /* @__PURE__ */ j.jsx(hu, {
			row: b,
			kind: t,
			page: e,
			close: () => c("")
		})
	] });
}
function vu({ page: e }) {
	let t = e.hass, n = rs(t.user.id + ":" + t.connected, async () => {
		let e = await Co(t, "config_entries/get");
		if (!Array.isArray(e)) throw Error("Missing configuration entries");
		return e.filter((e) => e?.entry_id && e.domain).map(({ entry_id: e, domain: t, title: n, state: r, disabled_by: i }) => ({
			entry_id: e,
			domain: t,
			title: n || "",
			state: r,
			disabled_by: i
		}));
	});
	return /* @__PURE__ */ j.jsx(is, {
		result: n,
		children: (t) => /* @__PURE__ */ j.jsx(_u, {
			page: e,
			kind: "integrations",
			entries: t,
			refresh: n.retry
		})
	});
}
function yu(e) {
	let t = e.path.split("/")[2];
	if (!e.hass.user.is_admin || t !== "devices" && t !== "areas" && t !== "integrations") return /* @__PURE__ */ j.jsx(ms, {});
	let { title: n, manage: r } = iu[t];
	return /* @__PURE__ */ j.jsxs("div", {
		className: "stack narrow",
		children: [/* @__PURE__ */ j.jsx(ss, {
			title: n,
			children: /* @__PURE__ */ j.jsx(ms, { label: r })
		}), t === "integrations" ? /* @__PURE__ */ j.jsx(vu, { page: e }) : e.hass[t] ? /* @__PURE__ */ j.jsx(_u, {
			kind: t,
			page: e
		}) : /* @__PURE__ */ j.jsx(N, { children: /* @__PURE__ */ j.jsx("p", { children: "This directory is unavailable. Open the original settings to manage it." }) })]
	});
}
// renderer/profiles.ts
function bu(e) {
	let t = e.config?.home_reactor?.provider;
	if (e.component_name === "custom" && typeof t == "string" && /^[a-z][a-z0-9_]*\/home_reactor_pages$/.test(t)) return t;
}
async function xu(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	return await Promise.all(t.map(async (t) => {
		for (let i = 0; i < 3 && n(); i++) try {
			let n = await e.connection.sendMessagePromise({ type: t });
			if (!n || typeof n != "object") return;
			for (let [i, a] of Object.entries(n)) {
				let n = e.panels[i];
				if (!a || !ts(e, n) || bu(n) !== t || typeof a.title != "string" || !a.title.trim() || !Array.isArray(a.views) || typeof a.source != "string" || !/^\/[a-z0-9_-]+$/.test(a.source)) continue;
				let o = e.panels[a.source.slice(1)];
				ts(e, o) && o.component_name === "lovelace" && r.set(i, a);
			}
			return;
		} catch {
			i < 2 && n() && await new Promise((e) => setTimeout(e, 1e3 * (i + 1)));
		}
	})), r;
}
function Su(e, t) {
	if (!t.size && !Object.values(e.panels).some(bu)) return e;
	let n = {};
	for (let [r, i] of Object.entries(e.panels)) {
		if (!bu(i)) {
			n[r] = i;
			continue;
		}
		let a = t.get(r);
		a && ts(e, i) && (n[r] = {
			...i,
			title: a.title,
			show_in_sidebar: !0,
			default_visible: !0,
			config: {
				...i.config,
				home_reactor: {
					source: a.source,
					views: a.views,
					primary: a.primary === !0
				}
			}
		});
	}
	for (let t of Object.values(e.panels)) {
		let r = t.config?.home_reactor?.display;
		if (!bu(t) || !ts(e, t) || !r || typeof r.path != "string" || !/^\/[a-z0-9_-]+$/.test(r.path) || typeof r.title != "string") continue;
		let i = r.path.slice(1), a = n[i];
		ts(e, a) && a.component_name === "lovelace" && r.title.trim() && (n[i] = {
			...a,
			title: r.title
		});
	}
	return {
		...e,
		panels: n
	};
}
function Cu(e) {
	let t = e.userData?.default_panel || e.systemData?.default_panel, n = Object.values(e.panels).find((t) => t.config?.home_reactor?.primary && ts(e, t));
	return n && (!t || t === n.config?.home_reactor?.source?.slice(1)) ? n.url_path : t || "home";
}
// renderer/home.tsx
function wu(e) {
	return Object.values(e.states).filter((t) => !e.entities?.[t.entity_id]?.hidden && !e.summaryHidden?.has(t.entity_id));
}
var Tu = (e, t) => e.filter((e) => t.includes(wo(e))), Eu = {
	light: ["light"],
	climate: [
		"climate",
		"fan",
		"humidifier",
		"water_heater"
	],
	security: [
		"alarm_control_panel",
		"lock",
		"camera",
		"cover",
		"siren"
	],
	maintenance: ["update"],
	"media-browser": ["media_player", "remote"],
	map: [
		"person",
		"device_tracker",
		"zone"
	],
	automation: ["automation"],
	scene: ["scene"],
	script: ["script"],
	person: ["person"],
	entities: [],
	helpers: [
		"input_boolean",
		"input_text",
		"input_datetime",
		"input_button",
		"input_number",
		"input_select",
		"timer",
		"counter",
		"schedule",
		"group"
	]
}, L = [
	"door",
	"garage_door",
	"window",
	"opening"
], ed = (e) => e.filter((e) => Eu.security.includes(wo(e)) || wo(e) === "binary_sensor" && [
	...L,
	"motion",
	"moisture",
	"smoke",
	"gas"
].includes(e.attributes.device_class)), td = (e) => [
	"sensor",
	"binary_sensor",
	"person",
	"climate",
	"fan",
	"cover",
	"camera",
	"media_player",
	"light",
	"switch",
	"lock",
	"alarm_control_panel",
	"vacuum",
	"weather",
	"remote",
	"water_heater",
	"humidifier",
	"scene",
	"script",
	"input_boolean"
].includes(wo(e)), nd = (e) => {
	for (let [t, n] of [
		[/living|lounge|family|den/i, na],
		[/kitchen|din/i, cn],
		[/bed|nursery|guest/i, Te],
		[/office|study|work/i, sr],
		[/yard|patio|garden|out|porch/i, ga],
		[/garage|shed/i, wa],
		[/bath|pool/i, Ea],
		[/hall|entrance/i, mn]
	]) if (t.test(e)) return n;
	return rr;
};
function rd({ entity: e, period: t = 6 }) {
	let { hass: n } = _o(), r = e.entity_id, i = rs(r + ":" + t, () => lc(n).history(r, t), n.connection, {
		interval: 12e4,
		paused: n.connected === !1
	});
	return /* @__PURE__ */ j.jsx(is, {
		result: i,
		children: (t) => /* @__PURE__ */ j.jsx(hs, {
			values: t,
			unit: e.attributes.unit_of_measurement,
			label: M(e)
		})
	});
}
function id({ hass: e, moreInfo: t }) {
	let [n, r] = S.useState(""), [i, a] = S.useState(""), [o, s] = S.useState(!1), c = S.useMemo(() => wu(e).filter((t) => !e.entities?.[t.entity_id]?.entity_category && td(t)), [
		e.states,
		e.entities,
		e.summaryHidden
	]), l = Tu(c, ["light"]), u = Tu(c, [
		"climate",
		"fan",
		"humidifier",
		"water_heater"
	]), d = Tu(c, ["person"]), f = ed(c).filter((e) => ["cover", "lock"].includes(wo(e)) || L.includes(e.attributes.device_class)), p = f.filter((e) => [
		"open",
		"on",
		"unlocked"
	].includes(e.state)), m = Tu(c, ["weather"]).find(To), h = c.filter((e) => To(e) && e.attributes.device_class === "power" && Number.isFinite(Number(e.state))), g = h.find((e) => /house|home|main|total|grid|current consumption/i.test(M(e))) || h[0], _ = [
		{
			title: "Lights",
			icon: "light",
			list: l,
			value: l.filter((e) => e.state === "on").length + " on"
		},
		{
			title: "Climate",
			icon: "climate",
			list: u,
			value: u.filter((e) => To(e) && e.state !== "off").length + " active"
		},
		{
			title: "Doors & windows",
			icon: "lock",
			list: f,
			value: p.length ? p.length + " open or unlocked" : f.every((e) => e.state === {
				cover: "closed",
				lock: "locked",
				binary_sensor: "off"
			}[wo(e)]) ? "All closed" : "Check status"
		},
		{
			title: "People",
			icon: "person",
			list: d,
			value: d.filter((e) => e.state === "home").length + " at home"
		}
	].filter((e) => e.list.length), v = S.useMemo(() => {
		let t = /* @__PURE__ */ new Map();
		for (let n of c) {
			let r = es(e, n);
			r && (t.has(r) || t.set(r, []), t.get(r).push(n));
		}
		return Object.values(e.areas || {}).map((e) => ({
			...e,
			items: t.get(e.area_id) || []
		})).filter((e) => e.items.length).sort((e, t) => e.name.localeCompare(t.name));
	}, [
		c,
		e.areas,
		e.entities,
		e.devices
	]), y = v.find((e) => e.area_id === n), b = _.find((e) => i === e.title), x = Tu(c, [
		"light",
		"switch",
		"climate",
		"fan",
		"input_boolean",
		"cover",
		"media_player",
		"lock"
	]), ee = [...x].sort((e, t) => (t.last_changed || "").localeCompare(e.last_changed || "")).slice(0, 6), C = i === "Controls" ? x : b?.list || y?.items, w = /* @__PURE__ */ new Date(), te = w.getHours(), ne = e.user.name?.split(" ")[0];
	return /* @__PURE__ */ j.jsxs(j.Fragment, { children: [
		/* @__PURE__ */ j.jsx(ss, {
			title: "Good " + (te < 12 ? "morning" : te < 18 ? "afternoon" : "evening") + (ne ? ", " + ne : ""),
			description: w.toLocaleDateString(void 0, {
				weekday: "long",
				month: "long",
				day: "numeric"
			}),
			children: m && /* @__PURE__ */ j.jsxs("button", {
				className: "weather",
				onClick: () => t(m.entity_id),
				children: [/* @__PURE__ */ j.jsx(os, {
					item: "weather",
					size: 24
				}), /* @__PURE__ */ j.jsxs("span", { children: [m.attributes.temperature == null ? "" : m.attributes.temperature + "° · ", Eo(m, e)] })]
			})
		}),
		!!_.length && /* @__PURE__ */ j.jsx("div", {
			className: "stats",
			children: _.map((e) => /* @__PURE__ */ j.jsxs("button", {
				className: "card stat",
				onClick: () => a(e.title),
				children: [/* @__PURE__ */ j.jsxs("span", {
					className: "between",
					children: [/* @__PURE__ */ j.jsxs("span", { children: [/* @__PURE__ */ j.jsx(os, { item: e.icon }), e.title] }), /* @__PURE__ */ j.jsx(k, {})]
				}), /* @__PURE__ */ j.jsx("strong", { children: e.value })]
			}, e.title))
		}),
		/* @__PURE__ */ j.jsxs("div", {
			className: "dashboard",
			children: [/* @__PURE__ */ j.jsxs("div", {
				className: "stack",
				children: [!!v.length && /* @__PURE__ */ j.jsxs(j.Fragment, { children: [/* @__PURE__ */ j.jsxs("div", {
					className: "between",
					children: [/* @__PURE__ */ j.jsx("h2", { children: "Rooms" }), v.length > 6 && /* @__PURE__ */ j.jsx("button", {
						className: "link",
						onClick: () => s(!o),
						children: o ? "Show fewer" : "All " + v.length + " rooms"
					})]
				}), /* @__PURE__ */ j.jsx("div", {
					className: "rooms",
					children: v.slice(0, o ? v.length : 6).map((t) => {
						let n = nd(t.name), i = t.items.find((e) => e.attributes.device_class === "temperature" && To(e)), a = t.items.filter((e) => wo(e) === "light" && e.state === "on").length;
						return /* @__PURE__ */ j.jsxs("button", {
							className: "card room",
							onClick: () => r(t.area_id),
							children: [
								/* @__PURE__ */ j.jsx("span", {
									className: "symbol " + (a ? "active" : ""),
									children: /* @__PURE__ */ j.jsx(n, { size: 21 })
								}),
								/* @__PURE__ */ j.jsxs("span", {
									className: "grow",
									children: [/* @__PURE__ */ j.jsx("strong", { children: t.name }), /* @__PURE__ */ j.jsx("small", { children: [i && Eo(i, e), a ? a + " light" + (a === 1 ? "" : "s") + " on" : t.items.length + " devices"].filter(Boolean).join(" · ") })]
								}),
								/* @__PURE__ */ j.jsx(k, {})
							]
						}, t.area_id);
					})
				})] }), /* @__PURE__ */ j.jsx(N, {
					title: ee.length ? "Recent controls" : "Devices",
					action: x.length > 6 && /* @__PURE__ */ j.jsx("button", {
						className: "link",
						onClick: () => a("Controls"),
						children: "View all"
					}),
					children: /* @__PURE__ */ j.jsx(ps, {
						list: ee.length ? ee : c,
						empty: "Once you add devices in Settings, they’ll appear here."
					})
				})]
			}), /* @__PURE__ */ j.jsxs("div", {
				className: "stack",
				children: [
					g && /* @__PURE__ */ j.jsxs(N, {
						title: "Power",
						action: /* @__PURE__ */ j.jsx("button", {
							className: "icon",
							"aria-label": "Power details",
							onClick: () => t(g.entity_id),
							children: /* @__PURE__ */ j.jsx(E, {})
						}),
						children: [
							/* @__PURE__ */ j.jsx("strong", {
								className: "reading",
								children: Eo(g, e)
							}),
							/* @__PURE__ */ j.jsxs("small", { children: [M(g), " · Last 6 hours"] }),
							/* @__PURE__ */ j.jsx(rd, { entity: g })
						]
					}),
					!!d.length && /* @__PURE__ */ j.jsx(N, {
						title: "People",
						children: d.map((n) => /* @__PURE__ */ j.jsxs("button", {
							className: "rowMain person",
							onClick: () => t(n.entity_id),
							children: [
								/* @__PURE__ */ j.jsx("span", {
									className: "avatar",
									children: M(n).slice(0, 1)
								}),
								/* @__PURE__ */ j.jsx("strong", {
									className: "grow",
									children: M(n)
								}),
								/* @__PURE__ */ j.jsx("span", {
									className: n.state === "home" ? "positive" : "muted",
									children: Eo(n, e)
								})
							]
						}, n.entity_id))
					}),
					!!u.length && /* @__PURE__ */ j.jsx(N, {
						title: "Climate",
						children: /* @__PURE__ */ j.jsx(ps, { list: u.slice(0, 3) })
					}),
					!g && !d.length && !u.length && /* @__PURE__ */ j.jsx(N, {
						title: "At a glance",
						children: /* @__PURE__ */ j.jsx(ps, {
							list: Tu(c, ["sensor", "weather"]).slice(0, 5),
							empty: "No readings yet."
						})
					})
				]
			})]
		}),
		C && /* @__PURE__ */ j.jsx(cs, {
			drawer: !0,
			title: i || y?.name || "Devices",
			close: () => {
				r(""), a("");
			},
			children: /* @__PURE__ */ j.jsx(ad, {
				list: C,
				onInfo: (e) => {
					r(""), a(""), requestAnimationFrame(() => t(e));
				}
			})
		})
	] });
}
function ad({ list: e, onInfo: t }) {
	let [n, r] = S.useState(""), i = e.filter((e) => M(e).toLowerCase().includes(n.toLowerCase()));
	return /* @__PURE__ */ j.jsxs(j.Fragment, { children: [e.length > 7 && /* @__PURE__ */ j.jsx(us, {
		value: n,
		onChange: r,
		label: "Find a device"
	}), /* @__PURE__ */ j.jsx(ps, {
		list: i,
		onInfo: t,
		empty: n ? "No matching devices." : "No devices to show."
	})] });
}
function od({ panel: e, title: t, hass: n, path: r }) {
	let i = r.startsWith("/config/") ? r.split("/")[2] : e.component_name, [a, o] = S.useState(""), [s, c] = S.useState("All"), l = i === "entities" ? Object.values(n.states) : i === "security" ? ed(wu(n)) : Tu(wu(n), Eu[i] || []), u = l.filter((e) => M(e).toLowerCase().includes(a.toLowerCase()) && (s === "All" || (s === "Offline" ? !To(e) : To(e) && ![
		"off",
		"idle",
		"standby",
		"closed",
		"locked",
		"disarmed",
		"not_home"
	].includes(e.state)))).sort((e, t) => M(e).localeCompare(M(t))), d = {
		"media-browser": "Browse media",
		map: "View map",
		automation: "Manage automations",
		scene: "Manage scenes",
		script: "Manage scripts",
		maintenance: "Manage updates",
		entities: "Manage entities",
		helpers: "Manage helpers",
		person: "Manage people"
	};
	return /* @__PURE__ */ j.jsxs(j.Fragment, { children: [
		/* @__PURE__ */ j.jsx(ss, {
			title: t,
			description: l.length + " " + (l.length === 1 ? "item" : "items"),
			children: d[i] && /* @__PURE__ */ j.jsxs("button", {
				className: "primary",
				onClick: () => yo(r + "?home_reactor=off"),
				children: [
					d[i],
					" ",
					/* @__PURE__ */ j.jsx(E, {})
				]
			})
		}),
		/* @__PURE__ */ j.jsxs("div", {
			className: "toolbar",
			children: [/* @__PURE__ */ j.jsx(us, {
				value: a,
				onChange: o,
				label: "Search " + t.toLowerCase()
			}), /* @__PURE__ */ j.jsx(ds, {
				values: [
					"All",
					"Active",
					"Offline"
				],
				label: "Status",
				current: s,
				choose: c
			})]
		}),
		/* @__PURE__ */ j.jsxs("small", { children: [
			u.length,
			" of ",
			l.length
		] }),
		/* @__PURE__ */ j.jsx(N, { children: /* @__PURE__ */ j.jsx(ps, {
			list: u,
			empty: l.length ? "Nothing matches. Try another name or filter." : "No matching devices have been added yet."
		}) })
	] });
}
// renderer/system.tsx
function sd({ icon: e, label: t, detail: n, open: r }) {
	return /* @__PURE__ */ j.jsxs("button", {
		className: "rowMain item",
		onClick: r,
		children: [
			/* @__PURE__ */ j.jsx("span", {
				className: "symbol",
				children: /* @__PURE__ */ j.jsx(e, {})
			}),
			/* @__PURE__ */ j.jsxs("span", {
				className: "grow",
				children: [/* @__PURE__ */ j.jsx("strong", { children: t }), n && /* @__PURE__ */ j.jsx("small", { children: n })]
			}),
			/* @__PURE__ */ j.jsx(k, {})
		]
	});
}
var cd = (e) => e.config.version, ld = (e) => wu(e).filter((e) => wo(e) === "update"), ud = (e) => e.attributes.in_progress === !0 || typeof e.attributes.in_progress == "number", dd = (e) => e.state === "on" && !ud(e);
function fd({ hass: e, navigate: t }) {
	let n = ld(e), r = md(e), i = n.filter(dd).length, a = [
		[
			"Updates",
			gn,
			n.length ? i + " available" : "Review",
			"updates"
		],
		[
			"Repairs",
			to,
			r.data ? r.data.length + " open" : r.failed ? "Review" : "Checking…",
			"repairs"
		],
		[
			"Devices",
			un,
			e.devices ? Object.keys(e.devices).length.toLocaleString() : "Browse",
			"devices"
		],
		[
			"Entities",
			hr,
			wu(e).length.toLocaleString(),
			"entities"
		]
	];
	return /* @__PURE__ */ j.jsxs(j.Fragment, { children: [
		/* @__PURE__ */ j.jsx(ss, {
			title: "System",
			description: [e.config.location_name, cd(e) && "Core " + cd(e)].filter(Boolean).join(" · "),
			children: /* @__PURE__ */ j.jsx(ms, { label: "System options" })
		}),
		/* @__PURE__ */ j.jsx("div", {
			className: "stats",
			children: a.map(([e, n, r, i]) => /* @__PURE__ */ j.jsxs("button", {
				className: "card stat",
				onClick: () => t("/config/" + i),
				children: [/* @__PURE__ */ j.jsxs("span", {
					className: "between",
					children: [/* @__PURE__ */ j.jsxs("span", { children: [/* @__PURE__ */ j.jsx(n, {}), e] }), /* @__PURE__ */ j.jsx(k, {})]
				}), /* @__PURE__ */ j.jsx("strong", { children: r })]
			}, i))
		}),
		/* @__PURE__ */ j.jsxs(N, {
			title: "Maintenance",
			children: [
				/* @__PURE__ */ j.jsx(sd, {
					icon: fn,
					label: "Backups",
					detail: "Review saved backups and schedules",
					open: () => t("/config/backup")
				}),
				/* @__PURE__ */ j.jsx(sd, {
					icon: Er,
					label: "Connectivity",
					detail: "Manage access to your home",
					open: () => t("/config/connectivity")
				}),
				/* @__PURE__ */ j.jsx(sd, {
					icon: ar,
					label: "About",
					detail: "Home Assistant version and regional settings",
					open: () => t("/config/info")
				})
			]
		}),
		/* @__PURE__ */ j.jsxs(N, {
			title: "Workspace",
			children: [/* @__PURE__ */ j.jsx(sd, {
				icon: dr,
				label: "Dashboards",
				detail: "Browse your dashboards and choose a layout",
				open: () => t("/config/lovelace/dashboards")
			}), /* @__PURE__ */ j.jsx(sd, {
				icon: ti,
				label: "Renderer",
				detail: "Appearance and page overrides",
				open: So
			})]
		})
	] });
}
function pd({ hass: e, moreInfo: t }) {
	let [n, r] = S.useState(""), i = ld(e).sort((e, t) => M(e).localeCompare(M(t))), a = i.filter((e) => co(n, M(e), e.entity_id, e.attributes.installed_version, e.attributes.latest_version));
	return /* @__PURE__ */ j.jsxs(j.Fragment, { children: [
		/* @__PURE__ */ j.jsx(ss, {
			title: "Updates",
			description: "Select an update to review release notes and installation options.",
			children: /* @__PURE__ */ j.jsx(ms, { label: "Manage updates" })
		}),
		i.length > 0 && /* @__PURE__ */ j.jsx(us, {
			label: "Search updates",
			value: n,
			onChange: r
		}),
		[
			"Installing",
			"Available",
			"Skipped",
			"Status unknown",
			"Up to date"
		].map((e) => {
			let n = a.filter((t) => (ud(t) ? "Installing" : dd(t) ? "Available" : t.state === "off" ? t.attributes.skipped_version ? "Skipped" : "Up to date" : "Status unknown") === e);
			return n.length ? /* @__PURE__ */ j.jsx(N, {
				title: e + " · " + n.length,
				children: n.map((n) => {
					let { installed_version: r, latest_version: i, skipped_version: a, in_progress: o, update_percentage: s } = n.attributes, c = e === "Skipped" ? a : i, l = [r, c && c !== r ? c : void 0].filter(Boolean).join(" → "), u = typeof s == "number" ? s : o, d = e === "Up to date" ? St : e === "Status unknown" ? wt : e === "Installing" ? di : gn;
					return /* @__PURE__ */ j.jsxs("button", {
						className: "rowMain item",
						onClick: () => t(n.entity_id),
						children: [
							/* @__PURE__ */ j.jsx("span", {
								className: "symbol" + (dd(n) ? " active" : ""),
								children: /* @__PURE__ */ j.jsx(d, {})
							}),
							/* @__PURE__ */ j.jsxs("span", {
								className: "grow",
								children: [/* @__PURE__ */ j.jsx("strong", { children: M(n) }), /* @__PURE__ */ j.jsx("small", { children: l || n.attributes.title })]
							}),
							ud(n) && typeof u == "number" && /* @__PURE__ */ j.jsxs("span", {
								className: "value",
								children: [Math.round(u), "%"]
							}),
							/* @__PURE__ */ j.jsx(k, {})
						]
					}, n.entity_id);
				})
			}, e) : null;
		}),
		!a.length && /* @__PURE__ */ j.jsx("p", {
			className: "blank",
			children: i.length ? "No updates match your search." : "No update entities are visible here. Check Manage updates for other software."
		})
	] });
}
function md(e) {
	return rs("repairs/" + e.user.id + "/" + e.connected, async () => {
		let t = await Co(e, "repairs/list_issues"), n = Array.isArray(t) ? t : t?.issues;
		if (!Array.isArray(n) || n.some((e) => typeof e?.domain != "string" || typeof e?.issue_id != "string")) throw Error("Missing issues");
		return n.filter((e) => !e.is_ignored && !e.dismissed_version && !e.ignored_version);
	});
}
function hd({ hass: e }) {
	let t = md(e), n = (e) => e.severity === "error" ? 0 : e.severity === "warning" ? 1 : 2;
	return /* @__PURE__ */ j.jsxs(j.Fragment, { children: [/* @__PURE__ */ j.jsx(ss, {
		title: "Repairs",
		description: "Review issues here. Open Home Assistant to follow the repair steps.",
		children: /* @__PURE__ */ j.jsx(ms, { label: "Manage repairs" })
	}), /* @__PURE__ */ j.jsx(is, {
		result: t,
		children: (r) => {
			let i = [...r].sort((e, t) => n(e) - n(t));
			return /* @__PURE__ */ j.jsxs(N, {
				title: "Open issues · " + i.length,
				action: /* @__PURE__ */ j.jsxs("button", {
					className: "link",
					onClick: t.retry,
					children: [/* @__PURE__ */ j.jsx(di, {}), "Refresh"]
				}),
				children: [!i.length && /* @__PURE__ */ j.jsxs("div", {
					className: "blank",
					children: [/* @__PURE__ */ j.jsx(St, { className: "positive" }), "No open repairs."]
				}), i.map((t) => /* @__PURE__ */ j.jsxs("div", {
					className: "row item",
					children: [
						n(t) < 2 ? /* @__PURE__ */ j.jsx(va, {}) : /* @__PURE__ */ j.jsx(ar, {}),
						/* @__PURE__ */ j.jsxs("span", {
							className: "grow",
							children: [/* @__PURE__ */ j.jsx("strong", { children: function(e, t) {
								if (t.title) return t.title;
								let n = "component." + t.domain + ".issues." + t.translation_key + ".title", r = e.localize, i = t.translation_key && r?.(n, t.translation_placeholders || {});
								return i && i !== n ? i : lo(t.translation_key || t.issue_id);
							}(e, t) }), /* @__PURE__ */ j.jsx("small", { children: [
								lo(t.domain),
								t.is_fixable && "Guided repair",
								t.breaks_in_ha_version && "Resolve before " + t.breaks_in_ha_version
							].filter(Boolean).join(" · ") })]
						}),
						/* @__PURE__ */ j.jsx("span", {
							className: "value",
							children: lo(t.severity || "notice")
						})
					]
				}, t.domain + "/" + t.issue_id))]
			});
		}
	})] });
}
function gd({ hass: e, navigate: t }) {
	let n = e.config, r = [
		[
			_i,
			"Home Assistant Core",
			cd(e)
		],
		[
			rr,
			"Home",
			n.location_name
		],
		[
			rn,
			"Time zone",
			n.time_zone
		],
		[
			wn,
			"Units",
			[
				n.unit_system?.temperature,
				n.unit_system?.length,
				n.currency
			].filter(Boolean).join(" · ")
		]
	];
	return /* @__PURE__ */ j.jsxs(j.Fragment, { children: [
		/* @__PURE__ */ j.jsx(ss, {
			title: "About",
			description: "Home Assistant",
			children: /* @__PURE__ */ j.jsx(ms, { label: "System information" })
		}),
		/* @__PURE__ */ j.jsxs(N, {
			title: "Installation",
			children: [r.map(([e, t, n]) => n ? /* @__PURE__ */ j.jsxs("div", {
				className: "row item",
				children: [
					/* @__PURE__ */ j.jsx(e, {}),
					/* @__PURE__ */ j.jsx("span", {
						className: "grow",
						children: t
					}),
					/* @__PURE__ */ j.jsx("strong", {
						className: "value",
						children: n
					})
				]
			}, t) : null), !r.some(([, , e]) => e) && /* @__PURE__ */ j.jsx("p", {
				className: "empty",
				children: "Installation details are available in System information."
			})]
		}),
		/* @__PURE__ */ j.jsxs(N, {
			title: "Support",
			children: [
				/* @__PURE__ */ j.jsx(sd, {
					icon: gn,
					label: "Updates",
					open: () => t("/config/updates")
				}),
				/* @__PURE__ */ j.jsx(sd, {
					icon: to,
					label: "Repairs",
					open: () => t("/config/repairs")
				}),
				/* @__PURE__ */ j.jsx(sd, {
					icon: _i,
					label: "System",
					open: () => t("/config/system")
				})
			]
		})
	] });
}
function _d({ hass: e, navigate: t }) {
	let [n, r] = S.useState(""), i = Cu(e), a = Object.values(e.panels).filter((t) => t.config?.home_reactor?.source && ts(e, t)), o = Object.values(e.panels).filter((t) => ts(e, t) && (["lovelace", "home"].includes(t.component_name) || a.includes(t)) && !a.some((e) => e.config?.home_reactor.source === "/" + t.url_path)).filter((t) => co(n, ns(e, t), t.url_path)).sort((t, n) => Number(n.url_path === i) - Number(t.url_path === i) || ns(e, t).localeCompare(ns(e, n)));
	return /* @__PURE__ */ j.jsxs(j.Fragment, { children: [
		/* @__PURE__ */ j.jsx(ss, {
			title: "Dashboards",
			children: /* @__PURE__ */ j.jsx(ms, { label: "Manage dashboards" })
		}),
		/* @__PURE__ */ j.jsx(us, {
			label: "Find a dashboard",
			value: n,
			onChange: r
		}),
		/* @__PURE__ */ j.jsxs(N, {
			title: "Your dashboards",
			action: /* @__PURE__ */ j.jsxs("button", {
				className: "link",
				onClick: So,
				children: [/* @__PURE__ */ j.jsx(ti, {}), "Renderer"]
			}),
			children: [o.map((n) => {
				let r = n.url_path === i, a = ns(e, n), o = "/" + n.url_path;
				return /* @__PURE__ */ j.jsxs("div", {
					className: "row item",
					children: [/* @__PURE__ */ j.jsxs("button", {
						className: "rowMain",
						onClick: () => t(o),
						children: [/* @__PURE__ */ j.jsx("span", {
							className: "symbol" + (r ? " active" : ""),
							children: r ? /* @__PURE__ */ j.jsx(rr, {}) : /* @__PURE__ */ j.jsx(dr, {})
						}), /* @__PURE__ */ j.jsxs("span", {
							className: "grow",
							children: [/* @__PURE__ */ j.jsx("strong", { children: a }), /* @__PURE__ */ j.jsx("small", { children: [
								r && "Default",
								n.require_admin && "Admin only",
								o
							].filter(Boolean).join(" · ") })]
						})]
					}), /* @__PURE__ */ j.jsxs("button", {
						className: "link",
						"aria-label": "Open original " + a,
						onClick: () => t((n.config?.home_reactor?.source || o) + "?home_reactor=off"),
						children: ["Original", /* @__PURE__ */ j.jsx(E, {})]
					})]
				}, o);
			}), !o.length && /* @__PURE__ */ j.jsx("p", {
				className: "empty",
				children: n ? "No matching dashboards." : "No dashboards available."
			})]
		})
	] });
}
function vd(e) {
	let t = {
		"/config/system": fd,
		"/config/updates": pd,
		"/config/repairs": hd,
		"/config/info": gd,
		"/config/lovelace/dashboards": _d
	}[e.path];
	return /* @__PURE__ */ j.jsx("div", {
		className: "narrow stack",
		children: t ? /* @__PURE__ */ j.jsx(t, { ...e }) : /* @__PURE__ */ j.jsx(ms, {})
	});
}
// renderer/daily.tsx
function yd({ title: e, hass: t, moreInfo: n, panel: r }) {
	let i = r.component_name === "energy", [a, o] = S.useState(""), [s, c] = S.useState("24 hours"), [l, u] = S.useState(""), d = wu(t).filter((e) => wo(e) === "sensor" && (i ? [
		"energy",
		"power",
		"gas",
		"water",
		"monetary"
	].includes(e.attributes.device_class) : Number.isFinite(Number(e.state)))), f = d.find((e) => e.entity_id === l) || d.find((e) => To(e) && /total|house|home|grid/i.test(M(e))) || d.find(To), p = d.filter((e) => M(e).toLowerCase().includes(a.toLowerCase())), [m, h] = S.useState(25);
	return /* @__PURE__ */ j.jsxs(j.Fragment, { children: [
		/* @__PURE__ */ j.jsx(ss, {
			title: e,
			description: i ? "Track individual meters and daily usage." : "Explore numeric readings from your devices.",
			children: /* @__PURE__ */ j.jsx(ms, { label: i ? "Energy dashboard" : "Full history" })
		}),
		f && /* @__PURE__ */ j.jsxs(N, {
			title: M(f),
			action: /* @__PURE__ */ j.jsx(ds, {
				values: [
					"6 hours",
					"24 hours",
					"7 days"
				],
				current: s,
				choose: c,
				label: "Time period"
			}),
			children: [/* @__PURE__ */ j.jsx("button", {
				className: "reading",
				onClick: () => n(f.entity_id),
				children: Eo(f, t)
			}), /* @__PURE__ */ j.jsx(rd, {
				entity: f,
				period: s === "7 days" ? 168 : parseInt(s)
			})]
		}),
		/* @__PURE__ */ j.jsx(us, {
			value: a,
			onChange: o,
			label: "Find a sensor"
		}),
		/* @__PURE__ */ j.jsxs(N, {
			title: p.length + " sensors",
			children: [
				p.slice(0, m).map((e) => /* @__PURE__ */ j.jsxs("button", {
					className: "rowMain item",
					"aria-pressed": f === e,
					onClick: () => u(e.entity_id),
					children: [
						/* @__PURE__ */ j.jsx("span", {
							className: "grow",
							children: M(e)
						}),
						/* @__PURE__ */ j.jsx("strong", { children: Eo(e, t) }),
						f === e && /* @__PURE__ */ j.jsx(ht, {})
					]
				}, e.entity_id)),
				p.length > m && /* @__PURE__ */ j.jsx("button", {
					className: "link",
					onClick: () => h(m + 25),
					children: "Show more"
				}),
				!p.length && /* @__PURE__ */ j.jsx("p", {
					className: "empty",
					children: a ? "No matching sensors." : "No meter readings are available."
				})
			]
		})
	] });
}
function bd({ title: e, hass: t, moreInfo: n }) {
	let [r, i] = S.useState(""), [a, o] = S.useState("6 hours"), [s, c] = S.useState(40), l = rs(a, () => Co(t, "logbook/get_events", { start_time: (/* @__PURE__ */ new Date(Date.now() - parseInt(a) * 36e5)).toISOString() }), t.connection, {
		interval: 6e4,
		paused: t.connected === !1
	});
	return /* @__PURE__ */ j.jsxs(j.Fragment, { children: [
		/* @__PURE__ */ j.jsx(ss, {
			title: e,
			children: /* @__PURE__ */ j.jsx(ds, {
				values: [
					"1 hour",
					"6 hours",
					"24 hours"
				],
				current: a,
				choose: o,
				label: "Time period"
			})
		}),
		/* @__PURE__ */ j.jsx(us, {
			value: r,
			onChange: i,
			label: "Search activity"
		}),
		/* @__PURE__ */ j.jsx(N, { children: /* @__PURE__ */ j.jsx(is, {
			result: l,
			children: (e) => {
				let i = e.map((e) => ({
					...e,
					label: e.name || (t.states[e.entity_id] ? M(t.states[e.entity_id]) : "Home Assistant")
				})).filter((e) => (e.label + " " + (e.message || e.state || "")).toLowerCase().includes(r.toLowerCase())).sort((e, t) => t.when - e.when);
				return /* @__PURE__ */ j.jsxs(j.Fragment, { children: [
					i.slice(0, s).map((e, t) => /* @__PURE__ */ j.jsxs("button", {
						className: "rowMain item",
						onClick: () => e.entity_id ? n(e.entity_id) : xo(),
						children: [/* @__PURE__ */ j.jsxs("span", {
							className: "grow",
							children: [/* @__PURE__ */ j.jsx("strong", { children: e.label }), /* @__PURE__ */ j.jsx("small", { children: e.message || e.state || "Activity recorded" })]
						}), /* @__PURE__ */ j.jsx("small", { children: (/* @__PURE__ */ new Date(e.when * 1e3)).toLocaleTimeString([], {
							hour: "numeric",
							minute: "2-digit"
						}) })]
					}, t)),
					!i.length && /* @__PURE__ */ j.jsx("p", {
						className: "empty",
						children: r ? "No matching activity." : "Nothing recorded during this period."
					}),
					i.length > s && /* @__PURE__ */ j.jsx("button", {
						className: "link",
						onClick: () => c(s + 40),
						children: "Show more"
					})
				] });
			}
		}) })
	] });
}
function xd({ list: e }) {
	let t = _o(), n = t.hass, r = e.entity_id, i = oc({
		type: "todo-list",
		entity: r
	}, sc(n))?.detail;
	return !To(e) || n.connected === !1 || i?.kind !== "tasks" ? /* @__PURE__ */ j.jsx(N, { children: /* @__PURE__ */ j.jsx("p", { children: "This list is offline." }) }) : /* @__PURE__ */ j.jsx(N, {
		title: M(e),
		children: /* @__PURE__ */ j.jsx(hc, {
			id: r,
			detail: i,
			load: lc(n).tasks,
			dispatch: cc(t)
		})
	});
}
function Sd({ title: e, hass: t }) {
	let n = wu(t).filter((e) => wo(e) === "todo"), r = n.find((e) => e.entity_id === new URLSearchParams(location.search).get("entity_id")) || n[0];
	return /* @__PURE__ */ j.jsxs(j.Fragment, { children: [/* @__PURE__ */ j.jsx(ss, {
		title: e,
		children: /* @__PURE__ */ j.jsx(ms, { label: "Manage lists" })
	}), r ? /* @__PURE__ */ j.jsxs(j.Fragment, { children: [/* @__PURE__ */ j.jsx("nav", {
		className: "tabs",
		"aria-label": "Lists",
		children: n.map((e) => /* @__PURE__ */ j.jsx("button", {
			"aria-current": r === e ? "page" : void 0,
			onClick: () => yo(bo("entity_id", e.entity_id)),
			children: M(e)
		}, e.entity_id))
	}), /* @__PURE__ */ j.jsx(xd, { list: r }, r.entity_id)] }) : /* @__PURE__ */ j.jsx("p", { children: "Add a list in Home Assistant to get started." })] });
}
var Cd = (e) => new Date(e.start.dateTime || e.start.date + "T00:00:00");
function wd({ title: e, hass: t }) {
	let n = wu(t).filter((e) => wo(e) === "calendar" && To(e)), [r, i] = S.useState(0), a = /* @__PURE__ */ new Date();
	a.setHours(0, 0, 0, 0), a.setDate(a.getDate() + r);
	let o = new Date(a);
	o.setDate(o.getDate() + 7);
	let s = new URLSearchParams({
		start: a.toISOString(),
		end: o.toISOString()
	}), c = rs(a.toISOString() + n.map((e) => e.entity_id + e.last_updated).join(","), async () => {
		let e = await Promise.allSettled(n.map(async (e) => (await t.callApi("GET", "calendars/" + e.entity_id + "?" + s)).map((t) => ({
			...t,
			calendar: M(e)
		}))));
		return {
			failed: e.some((e) => e.status === "rejected"),
			items: e.flatMap((e) => e.status === "fulfilled" ? e.value : []).sort((e, t) => +Cd(e) - Cd(t))
		};
	}), l = (e) => e.toLocaleDateString([], {
		month: "short",
		day: "numeric"
	});
	return /* @__PURE__ */ j.jsxs(j.Fragment, { children: [
		/* @__PURE__ */ j.jsx(ss, {
			title: e,
			description: l(a) + " – " + l(/* @__PURE__ */ new Date(o - 1)),
			children: /* @__PURE__ */ j.jsx(ms, { label: "Manage events" })
		}),
		/* @__PURE__ */ j.jsxs("div", {
			className: "toolbar",
			children: [
				/* @__PURE__ */ j.jsx("button", {
					className: "icon",
					"aria-label": "Previous week",
					onClick: () => i(r - 7),
					children: /* @__PURE__ */ j.jsx(ye, {})
				}),
				/* @__PURE__ */ j.jsx("button", {
					className: "outline",
					onClick: () => i(0),
					children: "Today"
				}),
				/* @__PURE__ */ j.jsx("button", {
					className: "icon",
					"aria-label": "Next week",
					onClick: () => i(r + 7),
					children: /* @__PURE__ */ j.jsx(xe, {})
				})
			]
		}),
		/* @__PURE__ */ j.jsx(N, {
			title: "Agenda",
			children: /* @__PURE__ */ j.jsx(is, {
				result: c,
				children: ({ items: e, failed: t }) => /* @__PURE__ */ j.jsxs(j.Fragment, { children: [
					t && /* @__PURE__ */ j.jsxs("p", {
						role: "alert",
						children: ["Couldn’t load every calendar. ", /* @__PURE__ */ j.jsx("button", {
							className: "link",
							onClick: c.retry,
							children: "Try again"
						})]
					}),
					!e.length && !t && /* @__PURE__ */ j.jsx("p", {
						className: "empty",
						children: n.length ? "No events this week." : "No calendars available."
					}),
					e.map((e, t) => /* @__PURE__ */ j.jsxs("div", {
						className: "row item",
						children: [
							/* @__PURE__ */ j.jsx("div", {
								className: "dateBlock",
								children: l(Cd(e))
							}),
							/* @__PURE__ */ j.jsxs("span", {
								className: "grow",
								children: [/* @__PURE__ */ j.jsx("strong", { children: e.summary }), /* @__PURE__ */ j.jsx("small", { children: [e.calendar, e.location].filter(Boolean).join(" · ") })]
							}),
							/* @__PURE__ */ j.jsx("small", { children: e.start.date ? "All day" : Cd(e).toLocaleTimeString([], {
								hour: "numeric",
								minute: "2-digit"
							}) })
						]
					}, t))
				] })
			})
		})
	] });
}
function Td({ path: e, hass: t }) {
	let n = e.split("/areas-")[1];
	return /* @__PURE__ */ j.jsxs(j.Fragment, { children: [/* @__PURE__ */ j.jsx(ss, { title: t.areas?.[n]?.name || "Room" }), /* @__PURE__ */ j.jsx(N, { children: /* @__PURE__ */ j.jsx(ps, { list: wu(t).filter((e) => t.entities?.[e.entity_id]?.area_id === n || !t.entities?.[e.entity_id]?.area_id && t.devices?.[t.entities?.[e.entity_id]?.device_id || ""]?.area_id === n) }) })] });
}
// renderer/replacements.ts
var Ed = /^[a-zA-Z0-9_-]+$/;
function ef(e, t) {
	let n = e.config?.home_reactor;
	if (!ts(t, e) || e.component_name !== "custom" || !n || typeof n.source != "string" || !/^\/[\w-]+$/.test(n.source)) return;
	let r = t.panels[n.source.slice(1)];
	if (ts(t, r) && r.component_name === "lovelace" && Array.isArray(n.views) && n.views.length && !n.views.some((e) => !e || typeof e.title != "string" || typeof e.tab != "string" || typeof e.path != "string" || !Ed.test(e.tab) || !Ed.test(e.path) || e.detailPrefix && !Ed.test(e.detailPrefix))) return n;
}
function tf(e) {
	let t = new URLSearchParams(location.search);
	return [
		"edit",
		"edit_mode",
		"edit_dashboard",
		"edit_view"
	].some((e) => t.has(e)) || /\/(edit|new|create|duplicate|editor)(\/|$)/.test(e);
}
function nf(e, t) {
	if (!ts(e, t) || !/^local_[a-z0-9_]+$/.test(t.url_path) || t.component_name === "lovelace") return;
	let n = e.panels[t.url_path.slice(6).replaceAll("_", "-")];
	if (ts(e, n) && n.component_name === "lovelace" && /\(classic\)\s*$/i.test(n.title || "")) return "/" + n.url_path;
}
function rf(e, t) {
	let n = t.slice(e.source.length + 1);
	return n ? e.views.find((e) => e.path === n || !!e.detailPrefix && n.startsWith(e.detailPrefix)) : e.views[0];
}
function af(e, t, n) {
	if (!n.enabled || tf(t)) return;
	let r = new URLSearchParams(location.search);
	if (r.has("home_reactor") || location.hash) return;
	let i = e.panels[t.slice(1)], a = i && nf(e, i);
	if (a && x(n, t) && !r.size) return a + "?home_reactor=off";
	for (let i of Object.values(e.panels)) {
		let a = ef(i, e);
		if (!a) continue;
		let o = "/" + i.url_path;
		if (t === a.source || t.startsWith(a.source + "/")) {
			let e = t.slice(a.source.length + 1), i = rf(a, t);
			return !i || x(n, o + "/" + i.tab) || x(n, t) ? void 0 : (r.set("tab", i.tab), i.detailPrefix && e.startsWith(i.detailPrefix) && r.set("item", e.slice(i.detailPrefix.length)), o + "?" + r);
		}
		if (t === o) {
			let e = a.views.find((e) => e.tab === r.get("tab")) || a.views[0];
			if (!x(n, o + "/" + e.tab)) return;
			let t = r.get("item"), i = e.detailPrefix && t && Ed.test(t) ? e.detailPrefix + t : e.path;
			return r.delete("tab"), r.set("home_reactor", "off"), a.source + "/" + i + "?" + r;
		}
	}
}
// renderer/settings.tsx
var of = {
	"Devices and services": [
		[
			"integrations",
			"Integrations",
			st
		],
		[
			"devices",
			"Devices",
			un
		],
		[
			"entities",
			"Entities",
			hr
		],
		[
			"helpers",
			"Helpers",
			ea
		],
		[
			"areas",
			"Areas, labels & zones",
			rr
		],
		[
			"person",
			"People",
			Sa
		],
		[
			"voice-assistants",
			"Voice assistants",
			Cr
		]
	],
	"Automations and dashboards": [
		[
			"automation",
			"Automations",
			ao
		],
		[
			"scene",
			"Scenes",
			pr
		],
		[
			"script",
			"Scripts",
			at
		],
		[
			"blueprint",
			"Blueprints",
			tn
		],
		[
			"lovelace/dashboards",
			"Dashboards",
			dr
		],
		[
			"tags",
			"Tags",
			Ci
		]
	],
	System: [
		[
			"system",
			"System",
			_i
		],
		[
			"updates",
			"Updates",
			ia
		],
		[
			"repairs",
			"Repairs",
			to
		],
		[
			"backup",
			"Backups",
			fn
		],
		[
			"apps",
			"Apps",
			rt,
			"hassio"
		],
		[
			"connectivity",
			"Connectivity",
			Er
		],
		[
			"tools",
			"Developer tools",
			yi
		],
		[
			"info",
			"About",
			ar
		]
	]
}, sf = of["Devices and services"].concat(of["Automations and dashboards"], of.System), cf = [
	"automation",
	"scene",
	"script",
	"entities",
	"helpers",
	"person"
], lf = [
	...cf,
	...eu,
	"devices",
	"areas",
	"integrations",
	"system",
	"updates",
	"repairs",
	"info",
	"lovelace/dashboards"
], uf = [
	"home",
	"energy",
	"light",
	"climate",
	"security",
	"maintenance",
	"map",
	"media-browser",
	"history",
	"logbook",
	"calendar",
	"todo",
	"config",
	"profile"
];
function df({ title: e, hass: t, panel: n }) {
	let [r, i] = S.useState(""), a = n.component_name === "profile", o = Object.entries(of).map(([e, n]) => ({
		name: e,
		items: n.filter(([, e, , n]) => (!n || t.config.components?.includes(n)) && e.toLowerCase().includes(r.toLowerCase()))
	}));
	return /* @__PURE__ */ j.jsxs("div", {
		className: "narrow stack",
		children: [
			/* @__PURE__ */ j.jsx(ss, {
				title: e,
				children: /* @__PURE__ */ j.jsx(ms, { label: a ? "Account & sign out" : "All settings" })
			}),
			!a && /* @__PURE__ */ j.jsx(us, {
				label: "Find a setting",
				value: r,
				onChange: i
			}),
			(!r || "renderer settings page layouts appearance original views theme".split(" ").some((e) => e.startsWith(r.trim().toLowerCase()))) && /* @__PURE__ */ j.jsxs("button", {
				className: "rowMain item card",
				onClick: So,
				children: [
					/* @__PURE__ */ j.jsx("span", {
						className: "symbol active",
						children: /* @__PURE__ */ j.jsx(ti, {})
					}),
					/* @__PURE__ */ j.jsxs("span", {
						className: "grow",
						children: [/* @__PURE__ */ j.jsx("strong", { children: "Renderer" }), /* @__PURE__ */ j.jsx("small", { children: "Page layouts, appearance and original views" })]
					}),
					/* @__PURE__ */ j.jsx(k, {})
				]
			}),
			a ? /* @__PURE__ */ j.jsx(N, {
				title: t.user.name || "Your account",
				children: /* @__PURE__ */ j.jsxs("button", {
					className: "rowMain item",
					onClick: xo,
					children: [
						/* @__PURE__ */ j.jsx(ba, {}),
						" Profile, language & security ",
						/* @__PURE__ */ j.jsx(k, {})
					]
				})
			}) : o.map((e) => e.items.length ? /* @__PURE__ */ j.jsx(N, {
				title: e.name,
				children: e.items.map(([e, t, n]) => /* @__PURE__ */ j.jsxs("button", {
					className: "rowMain item",
					onClick: () => yo("/config/" + e),
					children: [
						/* @__PURE__ */ j.jsx(n, {}),
						/* @__PURE__ */ j.jsx("span", {
							className: "grow",
							children: t
						}),
						/* @__PURE__ */ j.jsx(k, {})
					]
				}, e))
			}, e.name) : null),
			!a && !o.some((e) => e.items.length) && /* @__PURE__ */ j.jsxs("p", { children: ["Can’t find it here? ", /* @__PURE__ */ j.jsx("button", {
				className: "link",
				onClick: xo,
				children: "Open all settings"
			})] })
		]
	});
}
function ff({ label: e, help: t, path: n, prefs: r, change: i, disabled: a = !1 }) {
	return /* @__PURE__ */ j.jsxs("div", {
		className: "row item",
		children: [/* @__PURE__ */ j.jsxs("span", {
			className: "grow",
			children: [/* @__PURE__ */ j.jsx("strong", { children: e }), t && /* @__PURE__ */ j.jsx("small", { children: t })]
		}), /* @__PURE__ */ j.jsx(ls, {
			value: !x(r, n),
			label: e,
			disabled: a,
			onChange: () => i({ classic: d(r, n) })
		})]
	});
}
function pf({ panel: e }) {
	let { hass: t } = _o(), n = rs(e.url_path, () => _c(t, e.url_path)), r = (e) => `${e.length}${e.length ? " · " + [...new Set(e)].join(", ") : ""}`;
	return /* @__PURE__ */ j.jsx(is, {
		result: n,
		children: (e) => {
			if (e?.strategy || !Array.isArray(e?.views)) return /* @__PURE__ */ j.jsx("p", { children: "Generated dashboard: use the original." });
			let n = e.views.map((e, t) => ({
				v: e,
				i: t
			})).filter(({ v: e }) => e && bc(e, t));
			return n.length ? n.map(({ v: e, i: n }) => {
				let i = function(e, t) {
					if (!el(e)) return null;
					let n = [], r = [], i = !1, a = "theme" in e || "max_columns" in e, o = /* @__PURE__ */ new Set(), s = (e) => e.disabled ? !0 : e.visibility?.length ? (i = !0, !0) : !1, c = (e) => {
						if (!e || s(e)) return;
						("grid_options" in e || "view_layout" in e || "square" in e) && (a = !0);
						let l = Sc(e);
						if (l === "conditional") {
							i = !0;
							return;
						}
						if (l === "group") {
							e.cards.forEach(c);
							return;
						}
						let u = Cc(e, t);
						u.kind === "native" ? (r.push(e.type), o.add(`${e.type}: ${u.reason}`)) : (n.push(e.type), u.model.camera && o.add("picture-entity: HA live camera player"), u.model.customRows && o.add("entities: requires installed custom rows"));
					}, l = (e) => {
						s(e) || (("column_span" in e || "grid_options" in e) && (a = !0), e.cards?.forEach(c), e.sections?.forEach(l), e.badges?.forEach((e) => {
							(typeof e == "string" || e && !s(e)) && r.push("badge");
						}));
					};
					try {
						return c(e.header?.card), l({
							cards: e.cards,
							sections: e.sections,
							badges: e.badges
						}), e.sidebar && l(e.sidebar), c(e.footer?.card), {
							react: n,
							native: r,
							gated: i,
							simplified: a,
							reasons: [...o]
						};
					} catch {
						return null;
					}
				}(e, t);
				return /* @__PURE__ */ j.jsxs("div", {
					className: "item",
					children: [/* @__PURE__ */ j.jsx("strong", { children: yc(e, n) }), i ? /* @__PURE__ */ j.jsxs(j.Fragment, { children: [
						/* @__PURE__ */ j.jsxs("p", { children: ["React: ", r(i.react)] }),
						/* @__PURE__ */ j.jsxs("p", { children: ["Native: ", r(i.native)] }),
						i.reasons.map((e) => /* @__PURE__ */ j.jsx("small", { children: e }, e)),
						i.simplified && /* @__PURE__ */ j.jsx("p", { children: "Layout simplified: view themes, spans or placement may differ." }),
						i.gated && /* @__PURE__ */ j.jsx("p", { children: "Visibility rules checked at runtime." })
					] }) : /* @__PURE__ */ j.jsx("p", { children: "Use the original for this layout." })]
				}, n);
			}) : /* @__PURE__ */ j.jsx("p", { children: "No visible views to check." });
		}
	});
}
function mf({ panel: e, ...t }) {
	let { hass: n } = _o(), r = rs(e.url_path, () => _c(n, e.url_path));
	return /* @__PURE__ */ j.jsx(is, {
		result: r,
		children: (r) => Array.isArray(r?.views) && r.views.length ? /* @__PURE__ */ j.jsx("div", {
			className: "subpages",
			children: r.views.map((r, i) => bc(r, n) && /* @__PURE__ */ S.createElement(ff, {
				...t,
				key: i,
				path: vc(e.url_path, r, i),
				label: yc(r, i)
			}))
		}) : /* @__PURE__ */ j.jsx("p", {
			className: "empty",
			children: "Home Assistant generates these views."
		})
	});
}
function hf({ panel: e, duplicate: t, ...n }) {
	let { hass: r } = _o(), [i, a] = S.useState(!1), o = ns(r, e) + (t ? " · " + e.url_path : ""), s = "/" + e.url_path, c = e.component_name === "lovelace", l = ef(e, r), u = l || c || e.component_name === "config", f = !x(n.prefs, s), p = nf(r, e) ? "Turn off to open the classic dashboard" : l ? "Personal dashboard" : po.has(s) ? "Custom React page" : c ? "Automatic import" : uf.includes(e.component_name) ? "Redesigned" : "Original content in the new navigation";
	return /* @__PURE__ */ j.jsxs("div", {
		className: "groupOption",
		children: [/* @__PURE__ */ j.jsxs("div", {
			className: "row item",
			children: [
				u ? /* @__PURE__ */ j.jsx("button", {
					className: "icon",
					disabled: !f,
					"aria-label": "Views for " + o,
					"aria-expanded": i && f,
					onClick: () => a(!i),
					children: i && f ? /* @__PURE__ */ j.jsx(_t, {}) : /* @__PURE__ */ j.jsx(k, {})
				}) : /* @__PURE__ */ j.jsx("span", {
					className: "icon",
					children: /* @__PURE__ */ j.jsx(os, { item: e.component_name })
				}),
				/* @__PURE__ */ j.jsxs("span", {
					className: "grow",
					children: [/* @__PURE__ */ j.jsx("strong", { children: o }), /* @__PURE__ */ j.jsx("small", { children: f ? p : "Original" })]
				}),
				/* @__PURE__ */ j.jsx(ls, {
					value: f,
					label: o,
					onChange: () => n.change({ classic: d(n.prefs, s) })
				})
			]
		}), i && f && (l ? /* @__PURE__ */ j.jsx("div", {
			className: "subpages",
			children: l.views.map((e) => /* @__PURE__ */ j.jsx(ff, {
				...n,
				label: e.title,
				path: s + "/" + e.tab
			}, e.tab))
		}) : c ? /* @__PURE__ */ j.jsx(mf, {
			panel: e,
			...n
		}) : /* @__PURE__ */ j.jsx("div", {
			className: "subpages",
			children: sf.filter(([e]) => lf.includes(e)).map(([e, t]) => /* @__PURE__ */ j.jsx(ff, {
				...n,
				label: t,
				path: s + "/" + e
			}, e))
		}))]
	});
}
function gf() {
	let [e, t] = S.useState(""), { panel: n } = _o();
	return n.component_name === "lovelace" ? /* @__PURE__ */ j.jsx("button", {
		className: "rowMain item",
		onClick: (e) => {
			let n = e.currentTarget.getRootNode(), r = n.host.getRootNode().querySelector("partial-panel-resolver ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot?.getElementById("view"), i = [...n.querySelectorAll("main hui-history-graph-card")], a = (e) => n.querySelectorAll("main " + e).length, o = r ? r.querySelector("hui-view") ? "mounted" : "detached" : "unknown", s = i.every((e) => "_subscribed" in e) ? i.filter((e) => "_subscribed" in e && e._subscribed).length : "unknown";
			t(`React cards: ${a("[data-react-card]")} · Native cards: ${a(".importNative > *")} · Hosted parts: ${a(".importRow > *, main .cardImage hui-image")} · Original view: ${o} · History handles: ${s}/${i.length}`);
		},
		children: e ? `Refresh view check · ${e}` : "Check current view"
	}) : null;
}
function _f({ close: e, panels: t, ...n }) {
	let { prefs: r, change: i } = n, { hass: a } = _o(), [o, s] = S.useState(""), [c, l] = S.useState(""), u = t.map((e) => ef(e, a)?.source), d = t.map((e) => nf(a, e)), f = t.filter((e) => !u.includes("/" + e.url_path) && !d.includes("/" + e.url_path)), p = f.filter((e) => e.component_name === "lovelace" && !po.has("/" + e.url_path)), m = p.find((e) => e.url_path === c), h = f.filter((e) => ns(a, e).toLowerCase().includes(o.toLowerCase())), g = Array.from(po.values()).filter((e) => e.title.toLowerCase().includes(o.toLowerCase()) && e.path.split("/").length > 2 && ts(a, a.panels[e.path.split("/")[1]]));
	return /* @__PURE__ */ j.jsxs(cs, {
		title: "Renderer",
		close: e,
		drawer: !0,
		children: [
			/* @__PURE__ */ j.jsx("p", { children: "Choose how pages look for this account in this browser." }),
			/* @__PURE__ */ j.jsxs("div", {
				className: "row item",
				children: [/* @__PURE__ */ j.jsxs("span", {
					className: "grow",
					children: [/* @__PURE__ */ j.jsx("strong", { children: "Use React renderer" }), /* @__PURE__ */ j.jsx("small", { children: "Show the new navigation and import existing dashboards automatically. Your originals stay intact." })]
				}), /* @__PURE__ */ j.jsx(ls, {
					label: "Use React renderer",
					value: r.enabled,
					onChange: () => i({ enabled: !r.enabled })
				})]
			}),
			!r.enabled && !!p.length && /* @__PURE__ */ j.jsxs(N, {
				title: "Check compatibility",
				children: [
					/* @__PURE__ */ j.jsx("p", { children: "Preview card types before opting in. Native cards need Home Assistant’s helpers and any installed custom resources." }),
					p.map((e) => /* @__PURE__ */ j.jsxs("button", {
						className: "rowMain item",
						"aria-expanded": e === m,
						onClick: () => l(e === m ? "" : e.url_path),
						children: ["Check ", ns(a, e)]
					}, e.url_path)),
					m && /* @__PURE__ */ j.jsx(pf, { panel: m }, m.url_path)
				]
			}),
			r.enabled && /* @__PURE__ */ j.jsxs(j.Fragment, { children: [
				/* @__PURE__ */ j.jsx(gf, {}),
				/* @__PURE__ */ j.jsx("h3", { children: "Appearance" }),
				/* @__PURE__ */ j.jsx("small", { children: "Auto follows Home Assistant." }),
				/* @__PURE__ */ j.jsx(ds, {
					label: "Theme",
					values: [
						"Auto",
						"Light",
						"Dark"
					],
					current: r.theme === "auto" ? "Auto" : r.theme === "light" ? "Light" : "Dark",
					choose: (e) => i({ theme: e.toLowerCase() })
				}),
				/* @__PURE__ */ j.jsxs("div", {
					className: "row item",
					children: [/* @__PURE__ */ j.jsx("strong", {
						className: "grow",
						children: "Compact spacing"
					}), /* @__PURE__ */ j.jsx(ls, {
						label: "Compact spacing",
						value: r.compact,
						onChange: () => i({ compact: !r.compact })
					})]
				}),
				/* @__PURE__ */ j.jsxs("div", {
					className: "between",
					children: [/* @__PURE__ */ j.jsx("h3", { children: "Pages" }), !!r.classic.length && /* @__PURE__ */ j.jsx("button", {
						className: "link",
						onClick: () => i({ classic: [] }),
						children: "Use new on all"
					})]
				}),
				/* @__PURE__ */ j.jsx("p", { children: "Turn off any page to use its original layout. Expand a dashboard to choose individual views." }),
				/* @__PURE__ */ j.jsx(us, {
					label: "Find a page",
					value: o,
					onChange: s
				}),
				h.map((e) => /* @__PURE__ */ j.jsx(hf, {
					panel: e,
					duplicate: f.some((t) => t !== e && ns(a, t) === ns(a, e)),
					...n
				}, e.url_path)),
				g.map((e) => /* @__PURE__ */ j.jsx(ff, {
					label: e.title,
					path: e.path,
					disabled: x(r, "/" + e.path.split("/")[1]),
					...n
				}, e.path)),
				!h.length && !g.length && /* @__PURE__ */ j.jsx("p", {
					className: "empty",
					children: "No matching pages."
				})
			] })
		]
	});
}
// renderer/Shell.tsx
var vf = class extends S.Component {
	state = { failed: !1 };
	static getDerivedStateFromError() {
		return { failed: !0 };
	}
	componentDidCatch() {
		this.props.clear();
	}
	render() {
		return this.state.failed ? /* @__PURE__ */ j.jsxs("div", {
			className: "blank",
			role: "alert",
			children: ["Couldn’t display this page.", /* @__PURE__ */ j.jsx(ms, {})]
		}) : this.props.children;
	}
};
function yf(e) {
	let { panel: t, path: n, show: r, hass: i } = e, a = t.component_name, [, o, s, c] = n.split("/"), l = po.get(n)?.render;
	if (l) return /* @__PURE__ */ j.jsx(l, { ...e });
	let u = /* @__PURE__ */ j.jsx(vl, { show: r }), d = new URLSearchParams(location.search);
	return d.has("edit") || d.has("edit_mode") || d.has("add_item") || d.has("dialog") || d.has("edit_dashboard") ? u : a === "lovelace" ? /* @__PURE__ */ j.jsx(bl, { ...e }) : a === "config" && i.user.is_admin ? [...d].some(([e, t]) => ![
		"home_reactor",
		"sort",
		"group",
		"direction"
	].includes(e) && (s !== "entities" || e !== "status" || t !== "enabled")) ? u : n === "/config/lovelace/dashboards" ? /* @__PURE__ */ j.jsx(vd, { ...e }) : I(n) ? /* @__PURE__ */ j.jsx(ru, { ...e }) : c && (c !== "dashboard" || n.split("/").length !== 4) ? u : [
		"system",
		"updates",
		"repairs",
		"info"
	].includes(s) && !c ? /* @__PURE__ */ j.jsx(vd, { ...e }) : [
		"devices",
		"areas",
		"integrations"
	].includes(s) ? /* @__PURE__ */ j.jsx(yu, { ...e }) : !s || s === "dashboard" ? /* @__PURE__ */ j.jsx(df, { ...e }) : cf.includes(s) ? /* @__PURE__ */ j.jsx(od, { ...e }) : u : c && c !== "dashboard" ? u : a === "home" && s?.startsWith("areas-") ? /* @__PURE__ */ j.jsx(Td, { ...e }) : a === "home" && (!s || s === "overview") ? /* @__PURE__ */ j.jsx(id, { ...e }) : a === "profile" && (!s || s === "general") ? /* @__PURE__ */ j.jsx(df, { ...e }) : a === "energy" && (!s || [
		"energy",
		"now",
		"overview",
		"electricity"
	].includes(s)) ? /* @__PURE__ */ j.jsx(yd, { ...e }) : s || !o ? u : [
		"light",
		"climate",
		"security",
		"maintenance",
		"media-browser",
		"map"
	].includes(a) ? /* @__PURE__ */ j.jsx(od, { ...e }) : a === "history" && ![...d.keys()].some((e) => e !== "home_reactor") ? /* @__PURE__ */ j.jsx(yd, { ...e }) : a === "logbook" && ![...d.keys()].some((e) => e !== "home_reactor") ? /* @__PURE__ */ j.jsx(bd, { ...e }) : a === "calendar" ? /* @__PURE__ */ j.jsx(wd, { ...e }) : a === "todo" ? /* @__PURE__ */ j.jsx(Sd, { ...e }) : u;
}
function bf({ hass: e, panels: t, close: n, fire: r }) {
	let [i, a] = S.useState(""), o = (e) => e.toLowerCase().includes(i.toLowerCase()), s = wu(e).filter((e) => o(M(e))).slice(0, 20), c = t.filter((t) => o(ns(e, t)));
	return /* @__PURE__ */ j.jsxs(cs, {
		title: "Search",
		close: n,
		children: [
			/* @__PURE__ */ j.jsx(us, {
				value: i,
				onChange: a,
				label: "Find a page or device",
				focus: !0
			}),
			!!c.length && /* @__PURE__ */ j.jsx("h3", { children: "Pages" }),
			c.map((t) => /* @__PURE__ */ j.jsxs("button", {
				className: "rowMain item",
				onClick: () => {
					n(), yo("/" + t.url_path);
				},
				children: [/* @__PURE__ */ j.jsx(os, { item: t.component_name }), ns(e, t)]
			}, t.url_path)),
			!!s.length && /* @__PURE__ */ j.jsx("h3", { children: "Devices" }),
			s.map((e) => /* @__PURE__ */ j.jsxs("button", {
				className: "rowMain item",
				onClick: () => {
					n(), r(e.entity_id);
				},
				children: [/* @__PURE__ */ j.jsx(os, { item: e }), M(e)]
			}, e.entity_id)),
			!s.length && !c.length && /* @__PURE__ */ j.jsx("p", {
				className: "empty",
				children: "No results. Try another name."
			})
		]
	});
}
function xf(e) {
	let { path: t, panel: n, prefs: r, layout: i, hass: a, change: o, mount: s, native: c, show: l, storageError: u, hidden: d, order: f } = e, [p, m] = S.useState(!1), [h, g] = S.useState(!1), _ = new URLSearchParams(location.search), v = _.get("home_reactor") === "settings", y = r.enabled && !x(r, t) && !function(e, t, n) {
		let r = e.panels[t.split("/")[1]];
		if (r?.component_name !== "lovelace") return !1;
		for (let i of Object.values(e.panels)) {
			if (nf(e, i) === "/" + r.url_path) return !0;
			let a = ef(i, e);
			if (a?.source !== "/" + r.url_path) continue;
			let o = rf(a, t);
			if (o && x(n, "/" + i.url_path + "/" + o.tab)) return !0;
		}
		return !1;
	}(a, t, r) && _.get("home_reactor") !== "off", b = n.component_name === "lovelace" && !po.has(t) ? n.url_path : t, ee = t.startsWith("/config/") && sf.find(([e]) => e === (I(t) ?? t.slice(8).replace(/\/dashboard$/, ""))), C = po.get(t)?.title || (ee ? ee[1] : ns(a, n)), w = (e, t = {}) => s.dispatchEvent(new CustomEvent(e, {
		bubbles: !0,
		composed: !0,
		detail: t
	})), te = (e) => {
		w("hass-more-info", { entityId: e });
	}, ne = {
		hass: a,
		panel: n,
		path: t,
		title: C,
		navigate: yo,
		moreInfo: te,
		original: xo
	}, T = Cu(a), { panels: re, entries: ie, all: ae, paired: oe } = S.useMemo(() => {
		let e = Object.values(a.panels).filter((e) => ts(a, e)), t = e.filter((e) => e.url_path === T || e.url_path === n.url_path || ["profile", "config"].includes(e.url_path) || e.title && e.show_in_sidebar !== !1 && !d.includes(e.url_path) && (e.default_visible !== !1 || f.includes(e.url_path))), r = (e) => e.url_path === T ? -1 : f.includes(e.url_path) ? f.indexOf(e.url_path) : f.length;
		t.sort((e, t) => r(e) - r(t));
		let i = t.map((e) => ef(e, a)?.source);
		return {
			panels: t,
			entries: t.filter((e) => !["profile", "config"].includes(e.url_path) && !i.includes("/" + e.url_path)),
			all: e,
			paired: i
		};
	}, [
		a.panels,
		a.user.is_admin,
		T,
		n.url_path,
		f,
		d
	]), se = (e) => [
		"home",
		"lovelace",
		"custom",
		"iframe"
	].includes(e.component_name);
	S.useLayoutEffect(() => {
		i(y ? c ? r.collapsed ? "rail" : "panel" : "page" : "off");
	}, [
		y,
		c,
		r.collapsed,
		i,
		t
	]), S.useEffect(() => {
		g(!1), m(!1), s.shadowRoot?.querySelector("main")?.scrollTo(0, 0);
	}, [t]), S.useEffect(() => {
		if (!y) return;
		let e = (e) => {
			(e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && (e.preventDefault(), m(!0));
		}, t = (e) => {
			e.stopImmediatePropagation();
			let t = s.shadowRoot?.querySelector(".desktopSide");
			t && getComputedStyle(t).display === "none" ? g((e) => !e) : o({ collapsed: !r.collapsed });
		};
		return window.addEventListener("keydown", e), window.addEventListener("hass-toggle-menu", t, !0), () => {
			window.removeEventListener("keydown", e), window.removeEventListener("hass-toggle-menu", t, !0);
		};
	}, [
		y,
		r.collapsed,
		o,
		c
	]);
	let ce = r.collapsed, le = (e) => {
		let t = ns(a, e);
		return /* @__PURE__ */ j.jsxs("a", {
			href: "/" + e.url_path,
			"aria-label": t,
			title: t,
			"aria-current": e.url_path === n.url_path ? "page" : void 0,
			onClick: (t) => {
				t.ctrlKey || t.metaKey || t.shiftKey || t.altKey || (t.preventDefault(), g(!1), yo("/" + e.url_path));
			},
			children: [/* @__PURE__ */ j.jsx(os, { item: e.component_name }), /* @__PURE__ */ j.jsx("span", { children: t })]
		}, e.url_path);
	}, ue = (e, t) => e.length ? /* @__PURE__ */ j.jsxs(j.Fragment, { children: [/* @__PURE__ */ j.jsx("div", {
		className: "groupLabel",
		children: t
	}), e.map(le)] }) : null, de = /* @__PURE__ */ j.jsxs("aside", { children: [
		/* @__PURE__ */ j.jsxs("div", {
			className: "brand",
			children: [/* @__PURE__ */ j.jsxs("button", {
				"aria-label": (a.config.location_name || "Home Assistant") + " — Go home",
				onClick: () => {
					g(!1), yo("/" + (re.find((e) => e.url_path === T)?.url_path || n.url_path));
				},
				children: [/* @__PURE__ */ j.jsx("span", {
					className: "homeMark",
					children: /* @__PURE__ */ j.jsx(rr, { size: 19 })
				}), /* @__PURE__ */ j.jsx("strong", { children: a.config.location_name || "Home Assistant" })]
			}), /* @__PURE__ */ j.jsx("button", {
				className: "icon mobile",
				"aria-label": "Close navigation",
				onClick: () => g(!1),
				children: /* @__PURE__ */ j.jsx(ro, {})
			})]
		}),
		/* @__PURE__ */ j.jsxs("nav", {
			"aria-label": "Main",
			children: [ue(ie.filter(se), "Dashboards"), ue(ie.filter((e) => !se(e)), "Home Assistant")]
		}),
		/* @__PURE__ */ j.jsxs("footer", { children: [
			/* @__PURE__ */ j.jsxs("button", {
				"aria-label": "Search pages",
				className: "navButton sideSearch",
				onClick: () => {
					g(!1), m(!0);
				},
				children: [/* @__PURE__ */ j.jsx(hi, {}), /* @__PURE__ */ j.jsx("span", { children: "Search" })]
			}),
			re.filter((e) => e.url_path === "config").map(le),
			/* @__PURE__ */ j.jsxs("button", {
				className: "navButton",
				"aria-label": "Renderer",
				title: "Renderer",
				onClick: () => {
					g(!1), So();
				},
				children: [/* @__PURE__ */ j.jsx(yi, {}), /* @__PURE__ */ j.jsx("span", { children: "Renderer" })]
			}),
			/* @__PURE__ */ j.jsxs("button", {
				className: "account",
				title: "Open profile",
				onClick: () => {
					g(!1), yo("/profile");
				},
				children: [
					/* @__PURE__ */ j.jsx("span", {
						className: "avatar",
						"aria-hidden": !0,
						children: (a.user.name || "U").split(" ").map((e) => e[0]).join("").slice(0, 2)
					}),
					/* @__PURE__ */ j.jsxs("span", {
						className: "grow",
						children: [/* @__PURE__ */ j.jsx("strong", { children: a.user.name || "Your account" }), /* @__PURE__ */ j.jsx("small", { children: a.user.is_admin ? "Administrator" : "Member" })]
					}),
					/* @__PURE__ */ j.jsx(k, {})
				]
			})
		] })
	] });
	return /* @__PURE__ */ j.jsxs(ho.Provider, {
		value: ne,
		children: [
			y ? /* @__PURE__ */ j.jsxs("div", {
				className: "shell" + (ce ? " compactNav" : "") + (c ? " integrated" : ""),
				children: [
					/* @__PURE__ */ j.jsx("div", {
						className: "desktopSide",
						children: de
					}),
					h && /* @__PURE__ */ j.jsx(cs, {
						drawer: !0,
						title: "Navigation",
						close: () => g(!1),
						children: /* @__PURE__ */ j.jsx("div", {
							className: "mobileSide",
							children: de
						})
					}),
					!c && /* @__PURE__ */ j.jsxs("header", { children: [
						/* @__PURE__ */ j.jsx("button", {
							className: "icon desktop",
							"aria-label": ce ? "Expand sidebar" : "Collapse sidebar",
							onClick: () => o({ collapsed: !ce }),
							children: ce ? /* @__PURE__ */ j.jsx(ai, {}) : /* @__PURE__ */ j.jsx(ri, {})
						}),
						/* @__PURE__ */ j.jsx("button", {
							className: "icon mobile",
							"aria-label": "Open navigation",
							onClick: () => g(!0),
							children: /* @__PURE__ */ j.jsx(xr, {})
						}),
						/* @__PURE__ */ j.jsx("strong", {
							className: "crumb",
							children: C
						}),
						/* @__PURE__ */ j.jsxs("button", {
							className: "globalSearch",
							title: "Search pages and devices",
							"aria-keyshortcuts": "Control+k Meta+k",
							onClick: () => m(!0),
							children: [
								/* @__PURE__ */ j.jsx(hi, {}),
								/* @__PURE__ */ j.jsx("span", { children: "Search pages and devices" }),
								" ",
								/* @__PURE__ */ j.jsx("kbd", { children: "Ctrl K" })
							]
						}),
						/* @__PURE__ */ j.jsx("button", {
							className: "icon",
							"aria-label": "Notifications",
							title: "Notifications",
							onClick: () => w("hass-show-notifications"),
							children: /* @__PURE__ */ j.jsx(et, {})
						}),
						/* @__PURE__ */ j.jsx("button", {
							className: "icon",
							title: "Page settings",
							"aria-label": "Page settings",
							onClick: So,
							children: /* @__PURE__ */ j.jsx(yi, {})
						})
					] }),
					/* @__PURE__ */ j.jsx("main", {
						hidden: c,
						children: /* @__PURE__ */ j.jsxs("div", {
							className: "content",
							children: [
								a.connected === !1 && /* @__PURE__ */ j.jsx("div", {
									className: "warning",
									role: "status",
									children: "Disconnected. Readings may be out of date."
								}),
								/* @__PURE__ */ j.jsx(vf, {
									clear: () => l(!1),
									children: /* @__PURE__ */ j.jsx(yf, {
										...ne,
										show: l,
										classic: r.classic
									})
								}, b),
								/* @__PURE__ */ j.jsx("div", {
									className: "bottom",
									children: /* @__PURE__ */ j.jsx("button", {
										className: "link",
										onClick: xo,
										children: "Open original"
									})
								})
							]
						})
					}),
					p && /* @__PURE__ */ j.jsx(bf, {
						hass: a,
						panels: re.filter((e) => !oe.includes("/" + e.url_path)),
						close: () => m(!1),
						fire: te
					})
				]
			}) : ["config", "profile"].includes(n.component_name) && !v && _.get("home_reactor") !== "off" && /* @__PURE__ */ j.jsxs("button", {
				className: "outline launcher",
				onClick: So,
				children: [/* @__PURE__ */ j.jsx(yi, {}), "Renderer"]
			}),
			v && /* @__PURE__ */ j.jsx(_f, {
				prefs: r,
				change: o,
				panels: ae.filter((e) => e.title || [
					"config",
					"profile",
					"home"
				].includes(e.url_path)),
				close: () => yo(bo("home_reactor"), !0)
			}),
			u && /* @__PURE__ */ j.jsx("div", {
				className: "warning toast",
				role: "alert",
				children: "Couldn’t save these settings. Allow browser storage to keep them."
			})
		]
	});
}
// renderer/pages.ts
var Sf = /* @__PURE__ */ t({
	registerPage: () => mo,
	useEntity: () => vo,
	usePage: () => _o
}), 
// renderer/host.tsx
Cf = window, wf = new URL(import.meta.url), Tf = matchMedia("(prefers-color-scheme: dark)"), Ef = matchMedia("(min-width:871px)");
function ep(e, t) {
	Cf.homeReactor || (Cf.homeReactor = function(e, t) {
		let n, r, a, o, s, c = "", l = "", u, p = !1, m = !1, h = /* @__PURE__ */ new Map(), g = "", _ = 0;
		function v(e) {
			let t = function(e) {
				return [...new Set(Object.values(e.panels).filter((t) => ts(e, t)).map(bu).filter((e) => !!e))];
			}(e), n = JSON.stringify([t, e.connected]);
			if (n === g) return;
			g = n;
			let r = ++_;
			h = /* @__PURE__ */ new Map(), t.length && e.connected !== !1 && xu(e, t, () => r === _).then((e) => {
				_ === r && (h = e, ve(!0));
			});
		}
		let y = /* @__PURE__ */ new Set(), b = [], w = [], te, ne = 0, T;
		function re() {
			ne++, te?.(), te = void 0, T = void 0, g = "", h = /* @__PURE__ */ new Map(), _++, w = [], b = [], y = /* @__PURE__ */ new Set();
		}
		let ie = "", ae = !1, oe = !1, se, ce = (e) => {
			if (!a) return;
			t?.(e === "page"), t = void 0, e === "page" && n ? se ??= i(n) : (se?.(), se = void 0);
			let o = e === "rail" ? 68 : 236;
			r.toggleAttribute("native-desktop", Ef.matches), a.replaceSync(e === "off" ? "" : e === "page" ? "ha-drawer{display:none!important}" : Ef.matches ? "ha-drawer{--ha-sidebar-width:" + o + "px!important}ha-sidebar{visibility:hidden!important}ha-drawer[type=\"modal\"] partial-panel-resolver{margin-inline-start:" + o + "px}" : "ha-drawer{--ha-sidebar-width:0px!important}ha-sidebar{visibility:hidden!important}");
		}, le = () => {
			oe = !0;
			let e = o, t = n?.shadowRoot;
			o = void 0, n = void 0, s = void 0, ce("off"), e?.unmount(), r?.remove(), t && a && (t.adoptedStyleSheets = t.adoptedStyleSheets.filter((e) => e !== a)), a = void 0, re(), c = "", l = "", p = !1, oe = !1;
		};
		function ue() {
			ie = location.href, ce("off"), r && (r.hidden = !0), queueMicrotask(le);
		}
		let fe = (e) => {
			!oe && e !== p && (p = e, ve(!0));
		}, pe = (e) => {
			if (u?.enabled) return new URLSearchParams(location.search).get("home_reactor") !== "off" && !x(u, e);
		}, me = () => {
			if (c && u?.enabled && !x(u, location.pathname) && new URLSearchParams(location.search).get("home_reactor") !== "off") return u.theme === "auto" ? n?.hass?.themes?.darkMode ?? Tf.matches ? "dark" : "light" : u.theme;
		}, he = (e) => {
			u = {
				...u,
				...e
			}, m = !f(c, u), ve(!0), window.dispatchEvent(new Event("home-reactor-change"));
		};
		function ge(e) {
			T = e.connection;
			let t = ++ne;
			y = /* @__PURE__ */ new Set(), Promise.all([
				"climate",
				"security",
				"light",
				"maintenance"
			].map(async (t) => {
				try {
					let n = await e.connection.sendMessagePromise({
						type: "frontend/get_system_data",
						key: t
					});
					return Array.isArray(n?.value?.hidden) ? n.value.hidden : [];
				} catch {
					return [];
				}
			})).then((e) => {
				t === ne && (y = new Set(e.flat()), ve(!0));
			}), e.connection.subscribeMessage(({ value: e }) => {
				t === ne && (b = e?.hiddenPanels || [], w = e?.panelOrder || [], ve(!0));
			}, {
				type: "frontend/subscribe_user_data",
				key: "sidebar"
			}).then((e) => {
				t === ne ? te = e : e();
			}).catch(() => {});
		}
		function _e(t, i) {
			n = t, c = i.user.id, u = de(c, e), a = new CSSStyleSheet(), r = document.createElement("home-reactor-root");
			let s = r.attachShadow({ mode: "open" }), l = new CSSStyleSheet();
			l.replaceSync(C.replace(/:root(\[data-theme=[^\]]+\])/g, ":host($1)").replaceAll(":root", ":host"));
			let d = document.createElement("div");
			s.adoptedStyleSheets = [l], s.append(d), t.shadowRoot.adoptedStyleSheets = [...t.shadowRoot.adoptedStyleSheets, a], t.shadowRoot.append(r), o = ee.createRoot(d, { onUncaughtError: ue }), window.dispatchEvent(new Event("home-reactor-change"));
		}
		function ve(e = !1) {
			if (!(oe || location.href === ie)) try {
				let t = document.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main"), i = t?.hass, a = location.pathname.replace(/\/+$/, "") || "/", d = i?.panels?.[a.split("/")[1]];
				if (!t?.shadowRoot?.querySelector("ha-drawer partial-panel-resolver") || !i?.user || !i.states || i.kioskMode || !ts(i, d)) {
					o && le();
					return;
				}
				t === n && i.user.id === c && r?.isConnected || (o && le(), _e(t, i), e = !0);
				let f = new URLSearchParams(location.search).get("home_reactor") === "settings";
				if (!e && location.href === l && (i === s || !u.enabled && !f)) return;
				if (T && (!u.enabled || T !== i.connection) && re(), u.enabled && !T && i.connected !== !1 && ge(i), !u.enabled && !f && !["profile", "config"].includes(d.component_name) || tf(a)) {
					ce("off"), o.render(null), p = !1, s = i, l = location.href;
					return;
				}
				u.enabled && v(i);
				let g = u.enabled ? Su(i, h) : i, _ = g.panels[d.url_path];
				if (!_) {
					ce("off"), o.render(null), p = !1, s = i, l = location.href;
					return;
				}
				let x = af(g, a, u);
				if (x) {
					yo(x, !0);
					return;
				}
				if (!ae && (u.enabled || ["config", "profile"].includes(_.component_name) || location.search.includes("home_reactor=settings"))) {
					ae = !0;
					for (let e of [
						"400",
						"500",
						"600"
					]) {
						let t = `geist-sans-latin-${e}-normal.woff2`, n = new URL(t, wf), r = new FontFace("Home Reactor Geist", `url("${n.href}")`, {
							weight: e,
							display: "swap"
						});
						document.fonts.add(r);
					}
				}
				s = i, l = location.href, r.dataset.theme = me() || (i.themes?.darkMode ? "dark" : "light"), r.dataset.density = u.compact ? "compact" : "regular", o.render(/* @__PURE__ */ j.jsx(go.Provider, {
					value: i,
					children: /* @__PURE__ */ j.jsx(xf, {
						path: a,
						hass: {
							...g,
							summaryHidden: y
						},
						layout: ce,
						mount: r,
						prefs: u,
						change: he,
						native: p,
						show: fe,
						panel: _,
						storageError: m,
						order: w,
						hidden: b
					})
				}));
			} catch {
				ue();
			}
		}
		let ye = () => {
			ve(!0), requestAnimationFrame(() => ve());
		};
		for (let e of [
			"location-changed",
			"popstate",
			"pageshow",
			"home-reactor-pages"
		]) window.addEventListener(e, ye);
		function be() {
			document.hidden || ve(), window.setTimeout(be, n && !u.enabled ? 2e3 : 250);
		}
		return window.addEventListener("storage", (t) => {
			c && t.key === "home-reactor:v1:" + c && (u = de(c, e), ve(!0), window.dispatchEvent(new Event("home-reactor-change")));
		}), Tf.addEventListener("change", ye), Ef.addEventListener("change", () => {
			p && u?.enabled && ce(u.collapsed ? "rail" : "panel");
		}), window.addEventListener("visibilitychange", ye), queueMicrotask(be), {
			...Sf,
			React: S,
			mode: pe,
			theme: me,
			setClassic(e, t) {
				u?.enabled && u.classic.includes(e) !== t && he({ classic: d(u, e) });
			}
		};
	}(e, t), window.dispatchEvent(new Event("home-reactor-ready")));
}
export { ep as install };
