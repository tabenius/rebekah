function Uj(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
var ru = { exports: {} }, ws = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var lg;
function Lj() {
  if (lg) return ws;
  lg = 1;
  var s = Symbol.for("react.transitional.element"), l = Symbol.for("react.fragment");
  function d(u, f, m) {
    var A = null;
    if (m !== void 0 && (A = "" + m), f.key !== void 0 && (A = "" + f.key), "key" in f) {
      m = {};
      for (var v in f)
        v !== "key" && (m[v] = f[v]);
    } else m = f;
    return f = m.ref, {
      $$typeof: s,
      type: u,
      key: A,
      ref: f !== void 0 ? f : null,
      props: m
    };
  }
  return ws.Fragment = l, ws.jsx = d, ws.jsxs = d, ws;
}
var cg;
function qj() {
  return cg || (cg = 1, ru.exports = Lj()), ru.exports;
}
var r = qj(), lu = { exports: {} }, te = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ug;
function Hj() {
  if (ug) return te;
  ug = 1;
  var s = Symbol.for("react.transitional.element"), l = Symbol.for("react.portal"), d = Symbol.for("react.fragment"), u = Symbol.for("react.strict_mode"), f = Symbol.for("react.profiler"), m = Symbol.for("react.consumer"), A = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), b = Symbol.for("react.memo"), k = Symbol.for("react.lazy"), y = Symbol.for("react.activity"), _ = Symbol.for("react.view_transition"), U = Symbol.iterator;
  function F(w) {
    return w === null || typeof w != "object" ? null : (w = U && w[U] || w["@@iterator"], typeof w == "function" ? w : null);
  }
  var I = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, V = Object.assign, De = {};
  function Ue(w, S, O) {
    this.props = w, this.context = S, this.refs = De, this.updater = O || I;
  }
  Ue.prototype.isReactComponent = {}, Ue.prototype.setState = function(w, S) {
    if (typeof w != "object" && typeof w != "function" && w != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, w, S, "setState");
  }, Ue.prototype.forceUpdate = function(w) {
    this.updater.enqueueForceUpdate(this, w, "forceUpdate");
  };
  function Re() {
  }
  Re.prototype = Ue.prototype;
  function _e(w, S, O) {
    this.props = w, this.context = S, this.refs = De, this.updater = O || I;
  }
  var ce = _e.prototype = new Re();
  ce.constructor = _e, V(ce, Ue.prototype), ce.isPureReactComponent = !0;
  var Ae = Array.isArray;
  function Q() {
  }
  var ae = { H: null, A: null, T: null, S: null }, M = Object.prototype.hasOwnProperty;
  function K(w, S, O) {
    var H = O.ref;
    return {
      $$typeof: s,
      type: w,
      key: S,
      ref: H !== void 0 ? H : null,
      props: O
    };
  }
  function oe(w, S) {
    return K(w.type, S, w.props);
  }
  function Te(w) {
    return typeof w == "object" && w !== null && w.$$typeof === s;
  }
  function ye(w) {
    var S = { "=": "=0", ":": "=2" };
    return "$" + w.replace(/[=:]/g, function(O) {
      return S[O];
    });
  }
  var un = /\/+/g;
  function Z(w, S) {
    return typeof w == "object" && w !== null && w.key != null ? ye("" + w.key) : S.toString(36);
  }
  function q(w) {
    switch (w.status) {
      case "fulfilled":
        return w.value;
      case "rejected":
        throw w.reason;
      default:
        switch (typeof w.status == "string" ? w.then(Q, Q) : (w.status = "pending", w.then(
          function(S) {
            w.status === "pending" && (w.status = "fulfilled", w.value = S);
          },
          function(S) {
            w.status === "pending" && (w.status = "rejected", w.reason = S);
          }
        )), w.status) {
          case "fulfilled":
            return w.value;
          case "rejected":
            throw w.reason;
        }
    }
    throw w;
  }
  function J(w, S, O, H, B) {
    var le = typeof w;
    (le === "undefined" || le === "boolean") && (w = null);
    var xe = !1;
    if (w === null) xe = !0;
    else
      switch (le) {
        case "bigint":
        case "string":
        case "number":
          xe = !0;
          break;
        case "object":
          switch (w.$$typeof) {
            case s:
            case l:
              xe = !0;
              break;
            case k:
              return xe = w._init, J(
                xe(w._payload),
                S,
                O,
                H,
                B
              );
          }
      }
    if (xe)
      return B = B(w), xe = H === "" ? "." + Z(w, 0) : H, Ae(B) ? (O = "", xe != null && (O = xe.replace(un, "$&/") + "/"), J(B, S, O, "", function(ut) {
        return ut;
      })) : B != null && (Te(B) && (B = oe(
        B,
        O + (B.key == null || w && w.key === B.key ? "" : ("" + B.key).replace(
          un,
          "$&/"
        ) + "/") + xe
      )), S.push(B)), 1;
    xe = 0;
    var P = H === "" ? "." : H + ":";
    if (Ae(w))
      for (var ne = 0; ne < w.length; ne++)
        H = w[ne], le = P + Z(H, ne), xe += J(
          H,
          S,
          O,
          le,
          B
        );
    else if (ne = F(w), typeof ne == "function")
      for (w = ne.call(w), ne = 0; !(H = w.next()).done; )
        H = H.value, le = P + Z(H, ne++), xe += J(
          H,
          S,
          O,
          le,
          B
        );
    else if (le === "object") {
      if (typeof w.then == "function")
        return J(
          q(w),
          S,
          O,
          H,
          B
        );
      throw S = String(w), Error(
        "Objects are not valid as a React child (found: " + (S === "[object Object]" ? "object with keys {" + Object.keys(w).join(", ") + "}" : S) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return xe;
  }
  function W(w, S, O) {
    if (w == null) return w;
    var H = [], B = 0;
    return J(w, H, "", "", function(le) {
      return S.call(O, le, B++);
    }), H;
  }
  function ke(w) {
    if (w._status === -1) {
      var S = w._result, O = S();
      O.then(
        function(H) {
          (w._status === 0 || w._status === -1) && (w._status = 1, w._result = H, O.status === void 0 && (O.status = "fulfilled", O.value = H));
        },
        function(H) {
          (w._status === 0 || w._status === -1) && (w._status = 2, w._result = H, O.status === void 0 && (O.status = "rejected", O.reason = H));
        }
      ), w._status === -1 && (w._status = 0, w._result = O);
    }
    if (w._status === 1) return w._result.default;
    throw w._result;
  }
  var me = typeof reportError == "function" ? reportError : function(w) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var S = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof w == "object" && w !== null && typeof w.message == "string" ? String(w.message) : String(w),
        error: w
      });
      if (!window.dispatchEvent(S)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", w);
      return;
    }
    console.error(w);
  };
  function Xe(w) {
    var S = ae.T, O = {};
    O.types = S !== null ? S.types : null, ae.T = O;
    try {
      var H = w(), B = ae.S;
      B !== null && B(O, H), typeof H == "object" && H !== null && typeof H.then == "function" && H.then(Q, me);
    } catch (le) {
      me(le);
    } finally {
      S !== null && O.types !== null && (S.types = O.types), ae.T = S;
    }
  }
  function Yn(w) {
    var S = ae.T;
    if (S !== null) {
      var O = S.types;
      O === null ? S.types = [w] : O.indexOf(w) === -1 && O.push(w);
    } else Xe(Yn.bind(null, w));
  }
  var ct = {
    map: W,
    forEach: function(w, S, O) {
      W(
        w,
        function() {
          S.apply(this, arguments);
        },
        O
      );
    },
    count: function(w) {
      var S = 0;
      return W(w, function() {
        S++;
      }), S;
    },
    toArray: function(w) {
      return W(w, function(S) {
        return S;
      }) || [];
    },
    only: function(w) {
      if (!Te(w))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return w;
    }
  };
  return te.Activity = y, te.Children = ct, te.Component = Ue, te.Fragment = d, te.Profiler = f, te.PureComponent = _e, te.StrictMode = u, te.Suspense = p, te.ViewTransition = _, te.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ae, te.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(w) {
      return ae.H.useMemoCache(w);
    }
  }, te.addTransitionType = Yn, te.cache = function(w) {
    return function() {
      return w.apply(null, arguments);
    };
  }, te.cacheSignal = function() {
    return null;
  }, te.cloneElement = function(w, S, O) {
    if (w == null)
      throw Error(
        "The argument must be a React element, but you passed " + w + "."
      );
    var H = V({}, w.props), B = w.key;
    if (S != null)
      for (le in S.key !== void 0 && (B = "" + S.key), S)
        !M.call(S, le) || le === "key" || le === "__self" || le === "__source" || le === "ref" && S.ref === void 0 || (H[le] = S[le]);
    var le = arguments.length - 2;
    if (le === 1) H.children = O;
    else if (1 < le) {
      for (var xe = Array(le), P = 0; P < le; P++)
        xe[P] = arguments[P + 2];
      H.children = xe;
    }
    return K(w.type, B, H);
  }, te.createContext = function(w) {
    return w = {
      $$typeof: A,
      _currentValue: w,
      _currentValue2: w,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, w.Provider = w, w.Consumer = {
      $$typeof: m,
      _context: w
    }, w;
  }, te.createElement = function(w, S, O) {
    var H, B = {}, le = null;
    if (S != null)
      for (H in S.key !== void 0 && (le = "" + S.key), S)
        M.call(S, H) && H !== "key" && H !== "__self" && H !== "__source" && (B[H] = S[H]);
    var xe = arguments.length - 2;
    if (xe === 1) B.children = O;
    else if (1 < xe) {
      for (var P = Array(xe), ne = 0; ne < xe; ne++)
        P[ne] = arguments[ne + 2];
      B.children = P;
    }
    if (w && w.defaultProps)
      for (H in xe = w.defaultProps, xe)
        B[H] === void 0 && (B[H] = xe[H]);
    return K(w, le, B);
  }, te.createRef = function() {
    return { current: null };
  }, te.forwardRef = function(w) {
    return { $$typeof: v, render: w };
  }, te.isValidElement = Te, te.lazy = function(w) {
    return {
      $$typeof: k,
      _payload: { _status: -1, _result: w },
      _init: ke
    };
  }, te.memo = function(w, S) {
    return {
      $$typeof: b,
      type: w,
      compare: S === void 0 ? null : S
    };
  }, te.startTransition = Xe, te.unstable_useCacheRefresh = function() {
    return ae.H.useCacheRefresh();
  }, te.use = function(w) {
    return ae.H.use(w);
  }, te.useActionState = function(w, S, O) {
    return ae.H.useActionState(w, S, O);
  }, te.useCallback = function(w, S) {
    return ae.H.useCallback(w, S);
  }, te.useContext = function(w) {
    return ae.H.useContext(w);
  }, te.useDebugValue = function() {
  }, te.useDeferredValue = function(w, S) {
    return ae.H.useDeferredValue(w, S);
  }, te.useEffect = function(w, S) {
    return ae.H.useEffect(w, S);
  }, te.useEffectEvent = function(w) {
    return ae.H.useEffectEvent(w);
  }, te.useId = function() {
    return ae.H.useId();
  }, te.useImperativeHandle = function(w, S, O) {
    return ae.H.useImperativeHandle(w, S, O);
  }, te.useInsertionEffect = function(w, S) {
    return ae.H.useInsertionEffect(w, S);
  }, te.useLayoutEffect = function(w, S) {
    return ae.H.useLayoutEffect(w, S);
  }, te.useMemo = function(w, S) {
    return ae.H.useMemo(w, S);
  }, te.useOptimistic = function(w, S) {
    return ae.H.useOptimistic(w, S);
  }, te.useReducer = function(w, S, O) {
    return ae.H.useReducer(w, S, O);
  }, te.useRef = function(w) {
    return ae.H.useRef(w);
  }, te.useState = function(w) {
    return ae.H.useState(w);
  }, te.useSyncExternalStore = function(w, S, O) {
    return ae.H.useSyncExternalStore(
      w,
      S,
      O
    );
  }, te.useTransition = function() {
    return ae.H.useTransition();
  }, te.version = "19.3.0", te;
}
var dg;
function Ou() {
  return dg || (dg = 1, lu.exports = Hj()), lu.exports;
}
var $ = Ou();
const am = /* @__PURE__ */ Uj($);
var cu = { exports: {} }, Ss = {}, uu = { exports: {} }, du = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var hg;
function $j() {
  return hg || (hg = 1, (function(s) {
    function l(q, J) {
      var W = q.length;
      q.push(J);
      e: for (; 0 < W; ) {
        var ke = W - 1 >>> 1, me = q[ke];
        if (0 < f(me, J))
          q[ke] = J, q[W] = me, W = ke;
        else break e;
      }
    }
    function d(q) {
      return q.length === 0 ? null : q[0];
    }
    function u(q) {
      if (q.length === 0) return null;
      var J = q[0], W = q.pop();
      if (W !== J) {
        q[0] = W;
        e: for (var ke = 0, me = q.length, Xe = me >>> 1; ke < Xe; ) {
          var Yn = 2 * (ke + 1) - 1, ct = q[Yn], w = Yn + 1, S = q[w];
          if (0 > f(ct, W))
            w < me && 0 > f(S, ct) ? (q[ke] = S, q[w] = W, ke = w) : (q[ke] = ct, q[Yn] = W, ke = Yn);
          else if (w < me && 0 > f(S, W))
            q[ke] = S, q[w] = W, ke = w;
          else break e;
        }
      }
      return J;
    }
    function f(q, J) {
      var W = q.sortIndex - J.sortIndex;
      return W !== 0 ? W : q.id - J.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var m = performance;
      s.unstable_now = function() {
        return m.now();
      };
    } else {
      var A = Date, v = A.now();
      s.unstable_now = function() {
        return A.now() - v;
      };
    }
    var p = [], b = [], k = 1, y = null, _ = 3, U = !1, F = !1, I = !1, V = !1, De = typeof setTimeout == "function" ? setTimeout : null, Ue = typeof clearTimeout == "function" ? clearTimeout : null, Re = typeof setImmediate < "u" ? setImmediate : null;
    function _e(q) {
      for (var J = d(b); J !== null; ) {
        if (J.callback === null) u(b);
        else if (J.startTime <= q)
          u(b), J.sortIndex = J.expirationTime, l(p, J);
        else break;
        J = d(b);
      }
    }
    function ce(q) {
      if (I = !1, _e(q), !F)
        if (d(p) !== null)
          F = !0, Ae || (Ae = !0, Te());
        else {
          var J = d(b);
          J !== null && Z(ce, J.startTime - q);
        }
    }
    var Ae = !1, Q = -1, ae = 5, M = -1;
    function K() {
      return V ? !0 : !(s.unstable_now() - M < ae);
    }
    function oe() {
      if (V = !1, Ae) {
        var q = s.unstable_now();
        M = q;
        var J = !0;
        try {
          e: {
            F = !1, I && (I = !1, Ue(Q), Q = -1), U = !0;
            var W = _;
            try {
              n: {
                for (_e(q), y = d(p); y !== null && !(y.expirationTime > q && K()); ) {
                  var ke = y.callback;
                  if (typeof ke == "function") {
                    y.callback = null, _ = y.priorityLevel;
                    var me = ke(
                      y.expirationTime <= q
                    );
                    if (q = s.unstable_now(), typeof me == "function") {
                      y.callback = me, _e(q), J = !0;
                      break n;
                    }
                    y === d(p) && u(p), _e(q);
                  } else u(p);
                  y = d(p);
                }
                if (y !== null) J = !0;
                else {
                  var Xe = d(b);
                  Xe !== null && Z(
                    ce,
                    Xe.startTime - q
                  ), J = !1;
                }
              }
              break e;
            } finally {
              y = null, _ = W, U = !1;
            }
            J = void 0;
          }
        } finally {
          J ? Te() : Ae = !1;
        }
      }
    }
    var Te;
    if (typeof Re == "function")
      Te = function() {
        Re(oe);
      };
    else if (typeof MessageChannel < "u") {
      var ye = new MessageChannel(), un = ye.port2;
      ye.port1.onmessage = oe, Te = function() {
        un.postMessage(null);
      };
    } else
      Te = function() {
        De(oe, 0);
      };
    function Z(q, J) {
      Q = De(function() {
        q(s.unstable_now());
      }, J);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(q) {
      q.callback = null;
    }, s.unstable_forceFrameRate = function(q) {
      0 > q || 125 < q ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ae = 0 < q ? Math.floor(1e3 / q) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return _;
    }, s.unstable_next = function(q) {
      switch (_) {
        case 1:
        case 2:
        case 3:
          var J = 3;
          break;
        default:
          J = _;
      }
      var W = _;
      _ = J;
      try {
        return q();
      } finally {
        _ = W;
      }
    }, s.unstable_requestPaint = function() {
      V = !0;
    }, s.unstable_runWithPriority = function(q, J) {
      switch (q) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          q = 3;
      }
      var W = _;
      _ = q;
      try {
        return J();
      } finally {
        _ = W;
      }
    }, s.unstable_scheduleCallback = function(q, J, W) {
      var ke = s.unstable_now();
      switch (typeof W == "object" && W !== null ? (W = W.delay, W = typeof W == "number" && 0 < W ? ke + W : ke) : W = ke, q) {
        case 1:
          var me = -1;
          break;
        case 2:
          me = 250;
          break;
        case 5:
          me = 1073741823;
          break;
        case 4:
          me = 1e4;
          break;
        default:
          me = 5e3;
      }
      return me = W + me, q = {
        id: k++,
        callback: J,
        priorityLevel: q,
        startTime: W,
        expirationTime: me,
        sortIndex: -1
      }, W > ke ? (q.sortIndex = W, l(b, q), d(p) === null && q === d(b) && (I ? (Ue(Q), Q = -1) : I = !0, Z(ce, W - ke))) : (q.sortIndex = me, l(p, q), F || U || (F = !0, Ae || (Ae = !0, Te()))), q;
    }, s.unstable_shouldYield = K, s.unstable_wrapCallback = function(q) {
      var J = _;
      return function() {
        var W = _;
        _ = J;
        try {
          return q.apply(this, arguments);
        } finally {
          _ = W;
        }
      };
    };
  })(du)), du;
}
var fg;
function Yj() {
  return fg || (fg = 1, uu.exports = $j()), uu.exports;
}
var hu = { exports: {} }, ln = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var pg;
function Gj() {
  if (pg) return ln;
  pg = 1;
  var s = Ou();
  function l(k) {
    var y = "https://react.dev/errors/" + k;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var _ = 2; _ < arguments.length; _++)
        y += "&args[]=" + encodeURIComponent(arguments[_]);
    }
    return "Minified React error #" + k + "; visit " + y + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function d() {
  }
  var u = {
    d: {
      f: d,
      r: function() {
        throw Error(l(522));
      },
      D: d,
      C: d,
      L: d,
      m: d,
      X: d,
      S: d,
      M: d
    },
    p: 0,
    findDOMNode: null
  }, f = Symbol.for("react.portal"), m = Symbol.for("react.recoverable"), A = Symbol.for("react.optimistic_key");
  function v(k, y, _) {
    var U = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: U == null ? null : U === A ? A : "" + U,
      children: k,
      containerInfo: y,
      implementation: _
    };
  }
  var p = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function b(k, y) {
    if (k === "font") return "";
    if (typeof y == "string")
      return y === "use-credentials" ? y : "";
  }
  return ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u, ln.browser = function(k) {
    return { $$typeof: m, _reason: k };
  }, ln.createPortal = function(k, y) {
    var _ = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
      throw Error(l(299));
    return v(k, y, null, _);
  }, ln.flushSync = function(k) {
    var y = p.T, _ = u.p;
    try {
      if (p.T = null, u.p = 2, k) return k();
    } finally {
      p.T = y, u.p = _, u.d.f();
    }
  }, ln.preconnect = function(k, y) {
    typeof k == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, u.d.C(k, y));
  }, ln.prefetchDNS = function(k) {
    typeof k == "string" && u.d.D(k);
  }, ln.preinit = function(k, y) {
    if (typeof k == "string" && y && typeof y.as == "string") {
      var _ = y.as, U = b(_, y.crossOrigin), F = typeof y.integrity == "string" ? y.integrity : void 0, I = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      _ === "style" ? u.d.S(
        k,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: U,
          integrity: F,
          fetchPriority: I
        }
      ) : _ === "script" && u.d.X(k, {
        crossOrigin: U,
        integrity: F,
        fetchPriority: I,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      });
    }
  }, ln.preinitModule = function(k, y) {
    if (typeof k == "string")
      if (typeof y == "object" && y !== null) {
        if (y.as == null || y.as === "script") {
          var _ = b(
            y.as,
            y.crossOrigin
          );
          u.d.M(k, {
            crossOrigin: _,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
            nonce: typeof y.nonce == "string" ? y.nonce : void 0,
            fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
          });
        }
      } else y == null && u.d.M(k);
  }, ln.preload = function(k, y) {
    if (typeof k == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
      var _ = y.as, U = b(_, y.crossOrigin);
      u.d.L(k, _, {
        crossOrigin: U,
        integrity: typeof y.integrity == "string" ? y.integrity : void 0,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0,
        type: typeof y.type == "string" ? y.type : void 0,
        fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0,
        referrerPolicy: typeof y.referrerPolicy == "string" ? y.referrerPolicy : void 0,
        imageSrcSet: typeof y.imageSrcSet == "string" ? y.imageSrcSet : void 0,
        imageSizes: typeof y.imageSizes == "string" ? y.imageSizes : void 0,
        media: typeof y.media == "string" ? y.media : void 0
      });
    }
  }, ln.preloadModule = function(k, y) {
    if (typeof k == "string")
      if (y) {
        var _ = b(y.as, y.crossOrigin);
        u.d.m(k, {
          as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
          crossOrigin: _,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0,
          nonce: typeof y.nonce == "string" ? y.nonce : void 0,
          fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
        });
      } else u.d.m(k);
  }, ln.requestFormReset = function(k) {
    u.d.r(k);
  }, ln.unstable_batchedUpdates = function(k, y) {
    return k(y);
  }, ln.useFormState = function(k, y, _) {
    return p.H.useFormState(k, y, _);
  }, ln.useFormStatus = function() {
    return p.H.useHostTransitionStatus();
  }, ln.version = "19.3.0", ln;
}
var gg;
function Kj() {
  if (gg) return hu.exports;
  gg = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (l) {
        console.error(l);
      }
  }
  return s(), hu.exports = Gj(), hu.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var mg;
function Qj() {
  if (mg) return Ss;
  mg = 1;
  var s = Yj(), l = Ou(), d = Kj();
  function u(e) {
    var n = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      n += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var t = 2; t < arguments.length; t++)
        n += "&args[]=" + encodeURIComponent(arguments[t]);
    }
    return "Minified React error #" + e + "; visit " + n + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function f(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function m(e) {
    for (var n = e, t = n; t && !t.alternate; )
      n = t, (n.flags & 4098) !== 0 && (e = n.return), t = n.return;
    for (; n.return; ) n = n.return;
    return n.tag === 3 ? e : null;
  }
  function A(e) {
    if (e.tag === 13) {
      var n = e.memoizedState;
      if (n === null && (e = e.alternate, e !== null && (n = e.memoizedState)), n !== null) return n.dehydrated;
    }
    return null;
  }
  function v(e) {
    if (e.tag === 31) {
      var n = e.memoizedState;
      if (n === null && (e = e.alternate, e !== null && (n = e.memoizedState)), n !== null) return n.dehydrated;
    }
    return null;
  }
  function p(e) {
    if (m(e) !== e)
      throw Error(u(188));
  }
  function b(e) {
    var n = e.alternate;
    if (!n) {
      if (n = m(e), n === null) throw Error(u(188));
      return n !== e ? null : e;
    }
    for (var t = e, a = n; ; ) {
      var i = t.return;
      if (i === null) break;
      var o = i.alternate;
      if (o === null) {
        if (a = i.return, a !== null) {
          t = a;
          continue;
        }
        break;
      }
      if (i.child === o.child) {
        for (o = i.child; o; ) {
          if (o === t) return p(i), e;
          if (o === a) return p(i), n;
          o = o.sibling;
        }
        throw Error(u(188));
      }
      if (t.return !== a.return) t = i, a = o;
      else {
        for (var c = !1, h = i.child; h; ) {
          if (h === t) {
            c = !0, t = i, a = o;
            break;
          }
          if (h === a) {
            c = !0, a = i, t = o;
            break;
          }
          h = h.sibling;
        }
        if (!c) {
          for (h = o.child; h; ) {
            if (h === t) {
              c = !0, t = o, a = i;
              break;
            }
            if (h === a) {
              c = !0, a = o, t = i;
              break;
            }
            h = h.sibling;
          }
          if (!c) throw Error(u(189));
        }
      }
      if (t.alternate !== a) throw Error(u(190));
    }
    if (t.tag !== 3) throw Error(u(188));
    return t.stateNode.current === t ? e : n;
  }
  function k(e) {
    var n = e.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return e;
    for (e = e.child; e !== null; ) {
      if (n = k(e), n !== null) return n;
      e = e.sibling;
    }
    return null;
  }
  function y(e, n, t, a, i, o) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && t(e, a, i, o) || (e.tag !== 22 || e.memoizedState === null) && (n || e.tag !== 5 && e.tag !== 27) && y(
        e.child,
        n,
        t,
        a,
        i,
        o
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function _(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function U(e) {
    var n = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (n = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return n;
  }
  function F(e) {
    var n = [null, null], t = _(e);
    return t === null || I(
      n,
      e,
      t.child,
      { foundSelf: !1 }
    ), n;
  }
  function I(e, n, t, a) {
    for (; t !== null; ) {
      if (t === n) a.foundSelf = !0;
      else if (t.tag === 5 || t.tag === 27 || t.tag === 6) {
        if (a.foundSelf) return e[1] = t, !0;
        e[0] = t;
      } else if ((t.tag !== 22 || t.memoizedState === null) && I(
        e,
        n,
        t.child,
        a
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function V(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(u(559));
    }
  }
  var De = null, Ue = null;
  function Re(e, n, t) {
    return e === t ? !0 : e === n ? (De = e, !0) : !1;
  }
  function _e(e, n, t) {
    return e === t ? (Ue = e, !1) : e === n ? (Ue !== null && (De = e), !0) : !1;
  }
  function ce(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Ae(e, n, t) {
    for (var a = 0, i = e; i; i = t(i)) a++;
    i = 0;
    for (var o = n; o; o = t(o)) i++;
    for (; 0 < a - i; ) e = t(e), a--;
    for (; 0 < i - a; ) n = t(n), i--;
    for (; a--; ) {
      if (e === n || n !== null && e === n.alternate)
        return e;
      e = t(e), n = t(n);
    }
    return null;
  }
  var Q = Object.assign, ae = Symbol.for("react.element"), M = Symbol.for("react.transitional.element"), K = Symbol.for("react.portal"), oe = Symbol.for("react.fragment"), Te = Symbol.for("react.strict_mode"), ye = Symbol.for("react.profiler"), un = Symbol.for("react.consumer"), Z = Symbol.for("react.context"), q = Symbol.for("react.forward_ref"), J = Symbol.for("react.suspense"), W = Symbol.for("react.suspense_list"), ke = Symbol.for("react.memo"), me = Symbol.for("react.lazy"), Xe = Symbol.for("react.activity"), Yn = Symbol.for("react.legacy_hidden"), ct = Symbol.for("react.memo_cache_sentinel"), w = Symbol.for("react.view_transition"), S = Symbol.for("react.recoverable"), O = Symbol.iterator;
  function H(e) {
    return e === null || typeof e != "object" ? null : (e = O && e[O] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var B = Symbol.for("react.client.reference");
  function le(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === B ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case oe:
        return "Fragment";
      case ye:
        return "Profiler";
      case Te:
        return "StrictMode";
      case J:
        return "Suspense";
      case W:
        return "SuspenseList";
      case Xe:
        return "Activity";
      case w:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case K:
          return "Portal";
        case Z:
          return e.displayName || "Context";
        case un:
          return (e._context.displayName || "Context") + ".Consumer";
        case q:
          var n = e.render;
          return e = e.displayName, e || (e = n.displayName || n.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ke:
          return n = e.displayName || null, n !== null ? n : le(e.type) || "Memo";
        case me:
          n = e._payload, e = e._init;
          try {
            return le(e(n));
          } catch {
          }
      }
    return null;
  }
  var xe = Array.isArray, P = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ne = d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ut = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, zr = [], Ba = -1;
  function In(e) {
    return { current: e };
  }
  function en(e) {
    0 > Ba || (e.current = zr[Ba], zr[Ba] = null, Ba--);
  }
  function Me(e, n) {
    Ba++, zr[Ba] = e.current, e.current = n;
  }
  var Fn = In(null), Ti = In(null), At = In(null), Ds = In(null);
  function _s(e, n) {
    switch (Me(At, n), Me(Ti, e), Me(Fn, null), n.nodeType) {
      case 9:
      case 11:
        e = (e = n.documentElement) && (e = e.namespaceURI) ? vp(e) : 0;
        break;
      default:
        if (e = n.tagName, n = n.namespaceURI)
          n = vp(n), e = yp(n, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    en(Fn), Me(Fn, e);
  }
  function Ua() {
    en(Fn), en(Ti), en(At);
  }
  function Ar(e) {
    var n = e.memoizedState;
    n !== null && (ji._currentValue = n.memoizedState, Me(Ds, e)), n = Fn.current;
    var t = yp(n, e.type);
    n !== t && (Me(Ti, e), Me(Fn, t));
  }
  function Ms(e) {
    Ti.current === e && (en(Fn), en(Ti)), Ds.current === e && (en(Ds), ji._currentValue = ut);
  }
  var Tr, Uu;
  function Tt(e) {
    if (Tr === void 0)
      try {
        throw Error();
      } catch (t) {
        var n = t.stack.trim().match(/\n( *(at )?)/);
        Tr = n && n[1] || "", Uu = -1 < t.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < t.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Tr + e + Uu;
  }
  var Nr = !1;
  function Rr(e, n) {
    if (!e || Nr) return "";
    Nr = !0;
    var t = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (n) {
              var D = function() {
                throw Error();
              };
              if (Object.defineProperty(D.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(D, []);
                } catch (L) {
                  var j = L;
                }
                Reflect.construct(e, [], D);
              } else {
                try {
                  D.call();
                } catch (L) {
                  j = L;
                }
                D = !1;
                try {
                  var N = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), D = !0, new e();
                } finally {
                  D && (N !== void 0 ? Object.defineProperty(e.prototype, "props", N) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (L) {
                j = L;
              }
              (D = e()) && typeof D.catch == "function" && D.catch(function() {
              });
            }
          } catch (L) {
            if (L && j && typeof L.stack == "string")
              return [L.stack, j.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var i = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      i && i.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var o = a.DetermineComponentFrameRoot(), c = o[0], h = o[1];
      if (c && h) {
        var g = c.split(`
`), z = h.split(`
`);
        for (i = a = 0; a < g.length && !g[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; i < z.length && !z[i].includes(
          "DetermineComponentFrameRoot"
        ); )
          i++;
        if (a === g.length || i === z.length)
          for (a = g.length - 1, i = z.length - 1; 1 <= a && 0 <= i && g[a] !== z[i]; )
            i--;
        for (; 1 <= a && 0 <= i; a--, i--)
          if (g[a] !== z[i]) {
            if (a !== 1 || i !== 1)
              do
                if (a--, i--, 0 > i || g[a] !== z[i]) {
                  var R = `
` + g[a].replace(" at new ", " at ");
                  return e.displayName && R.includes("<anonymous>") && (R = R.replace("<anonymous>", e.displayName)), R;
                }
              while (1 <= a && 0 <= i);
            break;
          }
      }
    } finally {
      Nr = !1, Error.prepareStackTrace = t;
    }
    return (t = e ? e.displayName || e.name : "") ? Tt(t) : "";
  }
  function $1(e, n) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Tt(e.type);
      case 16:
        return Tt("Lazy");
      case 13:
        return e.child !== n && n !== null ? Tt("Suspense Fallback") : Tt("Suspense");
      case 19:
        return Tt("SuspenseList");
      case 0:
      case 15:
        return Rr(e.type, !1);
      case 11:
        return Rr(e.type.render, !1);
      case 1:
        return Rr(e.type, !0);
      case 31:
        return Tt("Activity");
      case 30:
        return Tt("ViewTransition");
      default:
        return "";
    }
  }
  function Lu(e) {
    try {
      var n = "", t = null;
      do
        n += $1(e, t), t = e, e = e.return;
      while (e);
      return n;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Er = Object.prototype.hasOwnProperty, Dr = s.unstable_scheduleCallback, _r = s.unstable_cancelCallback, Y1 = s.unstable_shouldYield, G1 = s.unstable_requestPaint, xn = s.unstable_now, K1 = s.unstable_getCurrentPriorityLevel, qu = s.unstable_ImmediatePriority, Hu = s.unstable_UserBlockingPriority, Os = s.unstable_NormalPriority, Q1 = s.unstable_LowPriority, $u = s.unstable_IdlePriority, P1 = s.log, V1 = s.unstable_setDisableYieldValue, Ni = null, wn = null;
  function Nt(e) {
    if (typeof P1 == "function" && V1(e), wn && typeof wn.setStrictMode == "function")
      try {
        wn.setStrictMode(Ni, e);
      } catch {
      }
  }
  var Sn = Math.clz32 ? Math.clz32 : I1, Z1 = Math.log, X1 = Math.LN2;
  function I1(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Z1(e) / X1 | 0) | 0;
  }
  var Bs = 256, Us = 262144, Ls = 4194304;
  function oa(e) {
    var n = e & 42;
    if (n !== 0) return n;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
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
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function qs(e, n, t) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var i = 0, o = e.suspendedLanes, c = e.pingedLanes;
    e = e.warmLanes;
    var h = a & 134217727;
    return h !== 0 ? (a = h & ~o, a !== 0 ? i = oa(a) : (c &= h, c !== 0 ? i = oa(c) : t || (t = h & ~e, t !== 0 && (i = oa(t))))) : (h = a & ~o, h !== 0 ? i = oa(h) : c !== 0 ? i = oa(c) : t || (t = a & ~e, t !== 0 && (i = oa(t)))), i === 0 ? 0 : n !== 0 && n !== i && (n & o) === 0 && (o = i & -i, t = n & -n, o >= t || o === 32 && (t & 4194048) !== 0) ? n : i;
  }
  function Ri(e, n) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & n) === 0;
  }
  function Yu(e, n) {
    (n & 8) !== 0 && (n |= n & 32);
    var t = e.entangledLanes;
    if (t !== 0)
      for (e = e.entanglements, t &= n; 0 < t; ) {
        var a = 31 - Sn(t), i = 1 << a;
        n |= e[a], t &= ~i;
      }
    return n;
  }
  function F1(e, n) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return n + 250;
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
      case 2097152:
        return n + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Gu() {
    var e = Ls;
    return Ls <<= 1, (Ls & 62914560) === 0 && (Ls = 4194304), e;
  }
  function Mr(e) {
    for (var n = [], t = 0; 31 > t; t++) n.push(e);
    return n;
  }
  function Ei(e, n) {
    e.pendingLanes |= n, n !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function J1(e, n, t, a, i, o) {
    var c = e.pendingLanes;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= t, e.entangledLanes &= t, e.errorRecoveryDisabledLanes &= t, e.shellSuspendCounter = 0;
    var h = e.entanglements, g = e.expirationTimes, z = e.hiddenUpdates;
    for (t = c & ~t; 0 < t; ) {
      var R = 31 - Sn(t), D = 1 << R;
      h[R] = 0, g[R] = -1;
      var j = z[R];
      if (j !== null)
        for (z[R] = null, R = 0; R < j.length; R++) {
          var N = j[R];
          N !== null && (N.lane &= -536870913);
        }
      t &= ~D;
    }
    a !== 0 && Ku(e, a, 0), o !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= o & ~(c & ~n));
  }
  function Ku(e, n, t) {
    e.pendingLanes |= n, e.suspendedLanes &= ~n;
    var a = 31 - Sn(n);
    e.entangledLanes |= n, e.entanglements[a] = e.entanglements[a] | 1073741824 | t & 261930;
  }
  function Qu(e, n) {
    var t = e.entangledLanes |= n;
    for (e = e.entanglements; t; ) {
      var a = 31 - Sn(t), i = 1 << a;
      i & n | e[a] & n && (e[a] |= n), t &= ~i;
    }
  }
  function Pu(e, n) {
    var t = n & -n;
    return t = (t & 42) !== 0 ? 1 : Or(t), (t & (e.suspendedLanes | n)) !== 0 ? 0 : t;
  }
  function Or(e) {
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
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Br(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Vu() {
    var e = ne.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : ng(e.type));
  }
  function Zu(e, n) {
    var t = ne.p;
    try {
      return ne.p = e, n();
    } finally {
      ne.p = t;
    }
  }
  var dt = Math.random().toString(36).slice(2), nn = "__reactFiber$" + dt, gn = "__reactProps$" + dt, La = "__reactContainer$" + dt, Xu = "__reactEvents$" + dt, W1 = "__reactListeners$" + dt, eS = "__reactHandles$" + dt, Iu = "__reactResources$" + dt, Di = "__reactMarker$" + dt, Hs = "__reactLoad$" + dt;
  function $s(e) {
    delete e[nn], delete e[gn], delete e[W1], delete e[eS];
  }
  function ra(e) {
    var n;
    if (n = e[nn]) return n;
    for (var t = e.parentNode; t; ) {
      if (n = t[La] || t[nn]) {
        if (t = n.alternate, n.child !== null || t !== null && t.child !== null)
          for (e = Op(e); e !== null; ) {
            if (t = e[nn]) return t;
            e = Op(e);
          }
        return n;
      }
      e = t, t = e.parentNode;
    }
    return null;
  }
  function qa(e) {
    if (e = e[nn] || e[La]) {
      var n = e.tag;
      if (n === 5 || n === 6 || n === 13 || n === 31 || n === 26 || n === 27 || n === 3)
        return e;
    }
    return null;
  }
  function _i(e) {
    var n = e.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return e.stateNode;
    throw Error(u(33));
  }
  function Ha(e) {
    var n = e[Iu];
    return n || (n = e[Iu] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), n;
  }
  function Ie(e) {
    e[Di] = !0;
  }
  function Fu(e) {
    e[Hs] = void 0;
  }
  var Ju = /* @__PURE__ */ new Set(), Wu = {};
  function la(e, n) {
    $a(e, n), $a(e + "Capture", n);
  }
  function $a(e, n) {
    for (Wu[e] = n, e = 0; e < n.length; e++)
      Ju.add(n[e]);
  }
  var nS = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), ed = {}, nd = {};
  function tS(e) {
    return Er.call(nd, e) ? !0 : Er.call(ed, e) ? !1 : nS.test(e) ? nd[e] = !0 : (ed[e] = !0, !1);
  }
  var be = !1;
  function td() {
    var e = be;
    return be = !1, e;
  }
  function Ys(e, n, t) {
    if (tS(n))
      if (t === null) e.removeAttribute(n);
      else {
        switch (typeof t) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(n);
            return;
          case "boolean":
            var a = n.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(n);
              return;
            }
        }
        e.setAttribute(n, t);
      }
  }
  function Gs(e, n, t) {
    if (t === null) e.removeAttribute(n);
    else {
      switch (typeof t) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttribute(n, t);
    }
  }
  function ht(e, n, t, a) {
    if (a === null) e.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttributeNS(n, t, a);
    }
  }
  function jn(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function ad(e) {
    var n = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (n === "checkbox" || n === "radio");
  }
  function aS(e, n, t) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      n
    );
    if (!e.hasOwnProperty(n) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var i = a.get, o = a.set;
      return Object.defineProperty(e, n, {
        configurable: !0,
        get: function() {
          return i.call(this);
        },
        set: function(c) {
          t = "" + c, o.call(this, c);
        }
      }), Object.defineProperty(e, n, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return t;
        },
        setValue: function(c) {
          t = "" + c;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[n];
        }
      };
    }
  }
  function Ur(e) {
    if (!e._valueTracker) {
      var n = ad(e) ? "checked" : "value";
      e._valueTracker = aS(
        e,
        n,
        "" + e[n]
      );
    }
  }
  function id(e) {
    if (!e) return !1;
    var n = e._valueTracker;
    if (!n) return !0;
    var t = n.getValue(), a = "";
    return e && (a = ad(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== t ? (n.setValue(e), !0) : !1;
  }
  var iS = /[\n"\\]/g;
  function Dn(e) {
    return e.replace(
      iS,
      function(n) {
        return "\\" + n.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Lr(e, n, t, a, i, o, c, h) {
    e.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? e.type = c : e.removeAttribute("type"), n != null ? c === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + jn(n)) : e.value !== "" + jn(n) && (e.value = "" + jn(n)) : c !== "submit" && c !== "reset" || e.removeAttribute("value"), n != null ? c === "number" && e.value == n ? qr(e, jn(e.value)) : qr(e, jn(n)) : t != null ? qr(e, jn(t)) : a != null && e.removeAttribute("value"), i == null && o != null && (e.defaultChecked = !!o), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.name = "" + jn(h) : e.removeAttribute("name");
  }
  function sd(e, n, t, a, i, o, c, h) {
    if (o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.type = o), n != null || t != null) {
      if (!(o !== "submit" && o !== "reset" || n != null)) {
        Ur(e);
        return;
      }
      t = t != null ? "" + jn(t) : "", n = n != null ? "" + jn(n) : t, h || n === e.value || (e.value = n), e.defaultValue = n;
    }
    a = a ?? i, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = h ? e.checked : !!a, e.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.name = c), Ur(e);
  }
  function qr(e, n) {
    e.defaultValue !== "" + n && (e.defaultValue = "" + n);
  }
  function Ya(e, n, t, a) {
    if (e = e.options, n) {
      n = {};
      for (var i = 0; i < t.length; i++)
        n["$" + t[i]] = !0;
      for (t = 0; t < e.length; t++)
        i = n.hasOwnProperty("$" + e[t].value), e[t].selected !== i && (e[t].selected = i), i && a && (e[t].defaultSelected = !0);
    } else {
      for (t = "" + jn(t), n = null, i = 0; i < e.length; i++) {
        if (e[i].value === t) {
          e[i].selected = !0, a && (e[i].defaultSelected = !0);
          return;
        }
        n !== null || e[i].disabled || (n = e[i]);
      }
      n !== null && (n.selected = !0);
    }
  }
  function od(e, n, t) {
    if (n != null && (n = "" + jn(n), n !== e.value && (e.value = n), t == null)) {
      e.defaultValue !== n && (e.defaultValue = n);
      return;
    }
    e.defaultValue = t != null ? "" + jn(t) : "";
  }
  function rd(e, n, t, a) {
    if (n == null) {
      if (a != null) {
        if (t != null) throw Error(u(92));
        if (xe(a)) {
          if (1 < a.length) throw Error(u(93));
          a = a[0];
        }
        t = a;
      }
      t == null && (t = ""), n = t;
    }
    t = jn(n), e.defaultValue = t, a = e.textContent, a === t && a !== "" && a !== null && (e.value = a), Ur(e);
  }
  function Ga(e, n) {
    if (n) {
      var t = e.firstChild;
      if (t && t === e.lastChild && t.nodeType === 3) {
        t.nodeValue = n;
        return;
      }
    }
    e.textContent = n;
  }
  var sS = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function ld(e, n, t) {
    var a = n.indexOf("--") === 0;
    t == null || typeof t == "boolean" || t === "" ? a ? e.setProperty(n, "") : n === "float" ? e.cssFloat = "" : e[n] = "" : a ? e.setProperty(n, t) : typeof t != "number" || t === 0 || sS.has(n) ? n === "float" ? e.cssFloat = t : e[n] = ("" + t).trim() : e[n] = t + "px";
  }
  function cd(e, n, t) {
    if (n != null && typeof n != "object")
      throw Error(u(62));
    if (e = e.style, t != null) {
      for (var a in t)
        !t.hasOwnProperty(a) || n != null && n.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", be = !0);
      for (var i in n)
        a = n[i], n.hasOwnProperty(i) && t[i] !== a && (ld(e, i, a), be = !0);
    } else
      for (var o in n)
        n.hasOwnProperty(o) && ld(e, o, n[o]);
  }
  function Hr(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var oS = /* @__PURE__ */ new Map([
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
  ]), rS = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ks(e) {
    return rS.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Jn() {
  }
  var $r = null;
  function Yr(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Ka = null, Qa = null;
  function ud(e) {
    var n = qa(e);
    if (n && (e = n.stateNode)) {
      var t = e[gn] || null;
      e: switch (e = n.stateNode, n.type) {
        case "input":
          if (Lr(
            e,
            t.value,
            t.defaultValue,
            t.defaultValue,
            t.checked,
            t.defaultChecked,
            t.type,
            t.name
          ), n = t.name, t.type === "radio" && n != null) {
            for (t = e; t.parentNode; ) t = t.parentNode;
            for (t = t.querySelectorAll(
              'input[name="' + Dn(
                "" + n
              ) + '"][type="radio"]'
            ), n = 0; n < t.length; n++) {
              var a = t[n];
              if (a !== e && a.form === e.form) {
                var i = a[gn] || null;
                if (!i) throw Error(u(90));
                Lr(
                  a,
                  i.value,
                  i.defaultValue,
                  i.defaultValue,
                  i.checked,
                  i.defaultChecked,
                  i.type,
                  i.name
                );
              }
            }
            for (n = 0; n < t.length; n++)
              a = t[n], a.form === e.form && id(a);
          }
          break e;
        case "textarea":
          od(e, t.value, t.defaultValue);
          break e;
        case "select":
          n = t.value, n != null && Ya(e, !!t.multiple, n, !1);
      }
    }
  }
  var Gr = !1;
  function dd(e, n, t) {
    if (Gr) return e(n, t);
    Gr = !0;
    try {
      var a = e(n);
      return a;
    } finally {
      if (Gr = !1, (Ka !== null || Qa !== null) && (Qo(), Ka && (n = Ka, e = Qa, Qa = Ka = null, ud(n), e)))
        for (n = 0; n < e.length; n++) ud(e[n]);
    }
  }
  function Mi(e, n) {
    var t = e.stateNode;
    if (t === null) return null;
    var a = t[gn] || null;
    if (a === null) return null;
    t = a[n];
    e: switch (n) {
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
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (t && typeof t != "function")
      throw Error(
        u(231, n, typeof t)
      );
    return t;
  }
  var ft = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Kr = !1;
  if (ft)
    try {
      var Oi = {};
      Object.defineProperty(Oi, "passive", {
        get: function() {
          Kr = !0;
        }
      }), window.addEventListener("test", Oi, Oi), window.removeEventListener("test", Oi, Oi);
    } catch {
      Kr = !1;
    }
  var Rt = null, Qr = null, Qs = null;
  function hd() {
    if (Qs) return Qs;
    var e, n = Qr, t = n.length, a, i = "value" in Rt ? Rt.value : Rt.textContent, o = i.length;
    for (e = 0; e < t && n[e] === i[e]; e++) ;
    var c = t - e;
    for (a = 1; a <= c && n[t - a] === i[o - a]; a++) ;
    return Qs = i.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Ps(e) {
    var n = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && n === 13 && (e = 13)) : e = n, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Vs() {
    return !0;
  }
  function fd() {
    return !1;
  }
  function dn(e) {
    function n(t, a, i, o, c) {
      this._reactName = t, this._targetInst = i, this.type = a, this.nativeEvent = o, this.target = c, this.currentTarget = null;
      for (var h in e)
        e.hasOwnProperty(h) && (t = e[h], this[h] = t ? t(o) : o[h]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Vs : fd, this.isPropagationStopped = fd, this;
    }
    return Q(n.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var t = this.nativeEvent;
        t && (t.preventDefault ? t.preventDefault() : typeof t.returnValue != "unknown" && (t.returnValue = !1), this.isDefaultPrevented = Vs);
      },
      stopPropagation: function() {
        var t = this.nativeEvent;
        t && (t.stopPropagation ? t.stopPropagation() : typeof t.cancelBubble != "unknown" && (t.cancelBubble = !0), this.isPropagationStopped = Vs);
      },
      persist: function() {
      },
      isPersistent: Vs
    }), n;
  }
  var Et = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Zs = dn(Et), Bi = Q({}, Et, { view: 0, detail: 0 }), lS = dn(Bi), Pr, Vr, Ui, Xs = Q({}, Bi, {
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
    getModifierState: Xr,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Ui && (Ui && e.type === "mousemove" ? (Pr = e.screenX - Ui.screenX, Vr = e.screenY - Ui.screenY) : Vr = Pr = 0, Ui = e), Pr);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Vr;
    }
  }), pd = dn(Xs), cS = Q({}, Xs, { dataTransfer: 0 }), uS = dn(cS), dS = Q({}, Bi, { relatedTarget: 0 }), Zr = dn(dS), hS = Q({}, Et, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), fS = dn(hS), pS = Q({}, Et, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), gS = dn(pS), mS = Q({}, Et, { data: 0 }), gd = dn(mS), vS = {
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
  }, yS = {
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
  }, bS = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function kS(e) {
    var n = this.nativeEvent;
    return n.getModifierState ? n.getModifierState(e) : (e = bS[e]) ? !!n[e] : !1;
  }
  function Xr() {
    return kS;
  }
  var xS = Q({}, Bi, {
    key: function(e) {
      if (e.key) {
        var n = vS[e.key] || e.key;
        if (n !== "Unidentified") return n;
      }
      return e.type === "keypress" ? (e = Ps(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? yS[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Xr,
    charCode: function(e) {
      return e.type === "keypress" ? Ps(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Ps(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), wS = dn(xS), SS = Q({}, Xs, {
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
  }), md = dn(SS), jS = Q({}, Et, { submitter: 0 }), CS = dn(jS), zS = Q({}, Bi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Xr
  }), AS = dn(zS), TS = Q({}, Et, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), NS = dn(TS), RS = Q({}, Xs, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), ES = dn(RS), DS = Q({}, Et, {
    newState: 0,
    oldState: 0,
    source: 0
  }), _S = dn(DS), MS = [9, 13, 27, 32], Ir = ft && "CompositionEvent" in window, Li = null;
  ft && "documentMode" in document && (Li = document.documentMode);
  var OS = ft && "TextEvent" in window && !Li, vd = ft && (!Ir || Li && 8 < Li && 11 >= Li), yd = " ", bd = !1;
  function kd(e, n) {
    switch (e) {
      case "keyup":
        return MS.indexOf(n.keyCode) !== -1;
      case "keydown":
        return n.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function xd(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Pa = !1;
  function BS(e, n) {
    switch (e) {
      case "compositionend":
        return xd(n);
      case "keypress":
        return n.which !== 32 ? null : (bd = !0, yd);
      case "textInput":
        return e = n.data, e === yd && bd ? null : e;
      default:
        return null;
    }
  }
  function US(e, n) {
    if (Pa)
      return e === "compositionend" || !Ir && kd(e, n) ? (e = hd(), Qs = Qr = Rt = null, Pa = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(n.ctrlKey || n.altKey || n.metaKey) || n.ctrlKey && n.altKey) {
          if (n.char && 1 < n.char.length)
            return n.char;
          if (n.which) return String.fromCharCode(n.which);
        }
        return null;
      case "compositionend":
        return vd && n.locale !== "ko" ? null : n.data;
      default:
        return null;
    }
  }
  var LS = {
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
  function wd(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n === "input" ? !!LS[e.type] : n === "textarea";
  }
  function Sd(e, n, t, a) {
    Ka ? Qa ? Qa.push(a) : Qa = [a] : Ka = a, n = Fo(n, "onChange"), 0 < n.length && (t = new Zs(
      "onChange",
      "change",
      null,
      t,
      a
    ), e.push({ event: t, listeners: n }));
  }
  var qi = null, Hi = null;
  function qS(e) {
    dp(e, 0);
  }
  function Is(e) {
    var n = _i(e);
    if (id(n)) return e;
  }
  function jd(e, n) {
    if (e === "change") return n;
  }
  var Cd = !1;
  if (ft) {
    var Fr;
    if (ft) {
      var Jr = "oninput" in document;
      if (!Jr) {
        var zd = document.createElement("div");
        zd.setAttribute("oninput", "return;"), Jr = typeof zd.oninput == "function";
      }
      Fr = Jr;
    } else Fr = !1;
    Cd = Fr && (!document.documentMode || 9 < document.documentMode);
  }
  function Ad() {
    qi && (qi.detachEvent("onpropertychange", Td), Hi = qi = null);
  }
  function Td(e) {
    if (e.propertyName === "value" && Is(Hi)) {
      var n = [];
      Sd(
        n,
        Hi,
        e,
        Yr(e)
      ), dd(qS, n);
    }
  }
  function HS(e, n, t) {
    e === "focusin" ? (Ad(), qi = n, Hi = t, qi.attachEvent("onpropertychange", Td)) : e === "focusout" && Ad();
  }
  function $S(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Is(Hi);
  }
  function YS(e, n) {
    if (e === "click") return Is(n);
  }
  function GS(e, n) {
    if (e === "input" || e === "change")
      return Is(n);
  }
  function KS(e, n) {
    return e === n && (e !== 0 || 1 / e === 1 / n) || e !== e && n !== n;
  }
  var Cn = typeof Object.is == "function" ? Object.is : KS;
  function $i(e, n) {
    if (Cn(e, n)) return !0;
    if (typeof e != "object" || e === null || typeof n != "object" || n === null)
      return !1;
    var t = Object.keys(e), a = Object.keys(n);
    if (t.length !== a.length) return !1;
    for (a = 0; a < t.length; a++) {
      var i = t[a];
      if (!Er.call(n, i) || !Cn(e[i], n[i]))
        return !1;
    }
    return !0;
  }
  function Wr(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Nd(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Rd(e, n) {
    var t = Nd(e);
    e = 0;
    for (var a; t; ) {
      if (t.nodeType === 3) {
        if (a = e + t.textContent.length, e <= n && a >= n)
          return { node: t, offset: n - e };
        e = a;
      }
      e: {
        for (; t; ) {
          if (t.nextSibling) {
            t = t.nextSibling;
            break e;
          }
          t = t.parentNode;
        }
        t = void 0;
      }
      t = Nd(t);
    }
  }
  function Ed(e, n) {
    return e && n ? e === n ? !0 : e && e.nodeType === 3 ? !1 : n && n.nodeType === 3 ? Ed(e, n.parentNode) : "contains" in e ? e.contains(n) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(n) & 16) : !1 : !1;
  }
  function Dd(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var n = Wr(e.document); n instanceof e.HTMLIFrameElement; ) {
      try {
        var t = typeof n.contentWindow.location.href == "string";
      } catch {
        t = !1;
      }
      if (t) e = n.contentWindow;
      else break;
      n = Wr(e.document);
    }
    return n;
  }
  function el(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n && (n === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || n === "textarea" || e.contentEditable === "true");
  }
  var QS = ft && "documentMode" in document && 11 >= document.documentMode, Va = null, nl = null, Yi = null, tl = !1;
  function _d(e, n, t) {
    var a = t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
    tl || Va == null || Va !== Wr(a) || (a = Va, "selectionStart" in a && el(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Yi && $i(Yi, a) || (Yi = a, a = Fo(nl, "onSelect"), 0 < a.length && (n = new Zs(
      "onSelect",
      "select",
      null,
      n,
      t
    ), e.push({ event: n, listeners: a }), n.target = Va)));
  }
  function ca(e, n) {
    var t = {};
    return t[e.toLowerCase()] = n.toLowerCase(), t["Webkit" + e] = "webkit" + n, t["Moz" + e] = "moz" + n, t;
  }
  var Za = {
    animationend: ca("Animation", "AnimationEnd"),
    animationiteration: ca("Animation", "AnimationIteration"),
    animationstart: ca("Animation", "AnimationStart"),
    transitionrun: ca("Transition", "TransitionRun"),
    transitionstart: ca("Transition", "TransitionStart"),
    transitioncancel: ca("Transition", "TransitionCancel"),
    transitionend: ca("Transition", "TransitionEnd")
  }, al = {}, Md = {};
  ft && (Md = document.createElement("div").style, "AnimationEvent" in window || (delete Za.animationend.animation, delete Za.animationiteration.animation, delete Za.animationstart.animation), "TransitionEvent" in window || delete Za.transitionend.transition);
  function ua(e) {
    if (al[e]) return al[e];
    if (!Za[e]) return e;
    var n = Za[e], t;
    for (t in n)
      if (n.hasOwnProperty(t) && t in Md)
        return al[e] = n[t];
    return e;
  }
  var Od = ua("animationend"), Bd = ua("animationiteration"), Ud = ua("animationstart"), PS = ua("transitionrun"), VS = ua("transitionstart"), ZS = ua("transitioncancel"), Ld = ua("transitionend"), qd = /* @__PURE__ */ new Map(), il = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  il.push("scrollEnd");
  function Gn(e, n) {
    qd.set(e, n), la(n, [e]);
  }
  var XS = 0;
  function pt(e, n) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (n.autoName !== null) return n.autoName;
    e = Vn.identifierPrefix;
    var t = XS++;
    return e = "_" + e + "t_" + t.toString(32) + "_", n.autoName = e;
  }
  function Hd(e) {
    if (e == null || typeof e == "string")
      return e;
    var n = null, t = pi;
    if (t !== null)
      for (var a = 0; a < t.length; a++) {
        var i = e[t[a]];
        if (i != null) {
          if (i === "none") return "none";
          n = n == null ? i : n + (" " + i);
        }
      }
    return n ?? e.default;
  }
  function gt(e, n) {
    return e = Hd(e), n = Hd(n), n == null ? e === "auto" ? null : e : n === "auto" ? null : n;
  }
  var Fs = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var n = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(n)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, _n = [], Xa = 0, sl = 0;
  function Js() {
    for (var e = Xa, n = sl = Xa = 0; n < e; ) {
      var t = _n[n];
      _n[n++] = null;
      var a = _n[n];
      _n[n++] = null;
      var i = _n[n];
      _n[n++] = null;
      var o = _n[n];
      if (_n[n++] = null, a !== null && i !== null) {
        var c = a.pending;
        c === null ? i.next = i : (i.next = c.next, c.next = i), a.pending = i;
      }
      o !== 0 && $d(t, i, o);
    }
  }
  function Ws(e, n, t, a) {
    _n[Xa++] = e, _n[Xa++] = n, _n[Xa++] = t, _n[Xa++] = a, sl |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function ol(e, n, t, a) {
    return Ws(e, n, t, a), eo(e);
  }
  function da(e, n) {
    return Ws(e, null, null, n), eo(e);
  }
  function $d(e, n, t) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t);
    for (var i = !1, o = e.return; o !== null; )
      o.childLanes |= t, a = o.alternate, a !== null && (a.childLanes |= t), o.tag === 22 && (e = o.stateNode, e === null || e._visibility & 1 || (i = !0)), e = o, o = o.return;
    return e.tag === 3 ? (o = e.stateNode, i && n !== null && (i = 31 - Sn(t), e = o.hiddenUpdates, a = e[i], a === null ? e[i] = [n] : a.push(n), n.lane = t | 536870912), o) : null;
  }
  function eo(e) {
    if (50 < us)
      throw us = 0, Ko = null, Error(u(185));
    for (var n = e.return; n !== null; )
      e = n, n = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Ia = {};
  function IS(e, n, t, a) {
    this.tag = e, this.key = t, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = n, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function mn(e, n, t, a) {
    return new IS(e, n, t, a);
  }
  function rl(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function mt(e, n) {
    var t = e.alternate;
    return t === null ? (t = mn(
      e.tag,
      n,
      e.key,
      e.mode
    ), t.elementType = e.elementType, t.type = e.type, t.stateNode = e.stateNode, t.alternate = e, e.alternate = t) : (t.pendingProps = n, t.type = e.type, t.flags = 0, t.subtreeFlags = 0, t.deletions = null), t.flags = e.flags & 1206910976, t.childLanes = e.childLanes, t.lanes = e.lanes, t.child = e.child, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, n = e.dependencies, t.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }, t.sibling = e.sibling, t.index = e.index, t.ref = e.ref, t.refCleanup = e.refCleanup, t;
  }
  function Yd(e, n) {
    e.flags &= 1206910978;
    var t = e.alternate;
    return t === null ? (e.childLanes = 0, e.lanes = n, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, e.type = t.type, n = t.dependencies, e.dependencies = n === null ? null : {
      lanes: n.lanes,
      firstContext: n.firstContext
    }), e;
  }
  function no(e, n, t, a, i, o) {
    var c = 0;
    if (a = e, typeof a == "function") rl(a) && (c = 1);
    else if (typeof a == "string")
      c = jj(
        e,
        t,
        Fn.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case Xe:
          return e = mn(31, t, n, i), e.elementType = Xe, e.lanes = o, e;
        case oe:
          return ha(t.children, i, o, n);
        case Te:
          c = 8, i |= 24;
          break;
        case ye:
          return e = mn(12, t, n, i | 2), e.elementType = ye, e.lanes = o, e;
        case J:
          return e = mn(13, t, n, i), e.elementType = J, e.lanes = o, e;
        case W:
          return e = mn(19, t, n, i), e.elementType = W, e.lanes = o, e;
        case Yn:
        case w:
          return e = i | 32, e = mn(30, t, n, e), e.elementType = w, e.lanes = o, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Z:
                c = 10;
                break e;
              case un:
                c = 9;
                break e;
              case q:
                c = 11;
                break e;
              case ke:
                c = 14;
                break e;
              case me:
                c = 16, a = null;
                break e;
            }
          c = 29, t = Error(
            u(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return n = mn(c, t, n, i), n.elementType = e, n.type = a, n.lanes = o, n;
  }
  function ha(e, n, t, a) {
    return e = mn(7, e, a, n), e.lanes = t, e;
  }
  function ll(e, n, t) {
    return e = mn(6, e, null, n), e.lanes = t, e;
  }
  function Gd(e) {
    var n = mn(18, null, null, 0);
    return n.stateNode = e, n;
  }
  function cl(e, n, t) {
    return n = mn(
      4,
      e.children !== null ? e.children : [],
      e.key,
      n
    ), n.lanes = t, n.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, n;
  }
  var Kd = /* @__PURE__ */ new WeakMap();
  function Mn(e, n) {
    if (typeof e == "object" && e !== null) {
      var t = Kd.get(e);
      return t !== void 0 ? t : (n = {
        value: e,
        source: n,
        stack: Lu(n)
      }, Kd.set(e, n), n);
    }
    return {
      value: e,
      source: n,
      stack: Lu(n)
    };
  }
  var Fa = [], Ja = 0, to = null, Gi = 0, On = [], Bn = 0, Dt = null, Wn = 1, et = "";
  function vt(e, n) {
    Fa[Ja++] = Gi, Fa[Ja++] = to, to = e, Gi = n;
  }
  function Qd(e, n, t) {
    On[Bn++] = Wn, On[Bn++] = et, On[Bn++] = Dt, Dt = e;
    var a = Wn;
    e = et;
    var i = 32 - Sn(a) - 1;
    a &= ~(1 << i), t += 1;
    var o = 32 - Sn(n) + i;
    if (30 < o) {
      var c = i - i % 5;
      o = (a & (1 << c) - 1).toString(32), a >>= c, i -= c, Wn = 1 << 32 - Sn(n) + i | t << i | a, et = o + e;
    } else
      Wn = 1 << o | t << i | a, et = e;
  }
  function ao(e) {
    e.return !== null && (vt(e, 1), Qd(e, 1, 0));
  }
  function ul(e) {
    for (; e === to; )
      to = Fa[--Ja], Fa[Ja] = null, Gi = Fa[--Ja], Fa[Ja] = null;
    for (; e === Dt; )
      Dt = On[--Bn], On[Bn] = null, et = On[--Bn], On[Bn] = null, Wn = On[--Bn], On[Bn] = null;
  }
  function Pd(e, n) {
    On[Bn++] = Wn, On[Bn++] = et, On[Bn++] = Dt, Wn = n.id, et = n.overflow, Dt = e;
  }
  var Fe = null, Oe = null, re = !1, _t = null, Un = !1, dl = Error(u(519));
  function Mt(e) {
    var n = Error(
      u(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ki(Mn(n, e)), dl;
  }
  function Vd(e) {
    var n = e.stateNode, t = e.type, a = e.memoizedProps;
    switch (n[nn] = e, n[gn] = a, t) {
      case "dialog":
        de("cancel", n), de("close", n);
        break;
      case "iframe":
      case "object":
      case "embed":
        de("load", n);
        break;
      case "video":
      case "audio":
        for (t = 0; t < hs.length; t++)
          de(hs[t], n);
        break;
      case "source":
        de("error", n);
        break;
      case "img":
      case "image":
      case "link":
        de("error", n), de("load", n);
        break;
      case "details":
        de("toggle", n);
        break;
      case "input":
        de("invalid", n), sd(
          n,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        de("invalid", n);
        break;
      case "textarea":
        de("invalid", n), rd(n, a.value, a.defaultValue, a.children);
    }
    t = a.children, typeof t != "string" && typeof t != "number" && typeof t != "bigint" || n.textContent === "" + t || a.suppressHydrationWarning === !0 || gp(n.textContent, t) ? (a.popover != null && (de("beforetoggle", n), de("toggle", n)), a.onScroll != null && de("scroll", n), a.onScrollEnd != null && de("scrollend", n), a.onClick != null && (n.onclick = Jn), n = !0) : n = !1, n || Mt(e, !0);
  }
  function io(e) {
    for (Fe = e.return; Fe; )
      switch (Fe.tag) {
        case 5:
        case 31:
        case 13:
          Un = !1;
          return;
        case 27:
        case 3:
          Un = !0;
          return;
        default:
          Fe = Fe.return;
      }
  }
  function Wa(e) {
    if (e !== Fe) return !1;
    if (!re) return io(e), re = !0, !1;
    var n = e.tag, t;
    if ((t = n !== 3 && n !== 27) && ((t = n === 5) && (t = e.type, t = !(t !== "form" && t !== "button") || $c(e.type, e.memoizedProps)), t = !t), t && Oe && Mt(e), io(e), n === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      Oe = Mp(e);
    } else if (n === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      Oe = Mp(e);
    } else
      n === 27 ? (n = Oe, It(e.type) ? (e = Ic, Ic = null, Oe = e) : Oe = n) : Oe = Fe ? qn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function fa() {
    Oe = Fe = null, re = !1;
  }
  function hl() {
    var e = _t;
    return e !== null && (bn === null ? bn = e : bn.push.apply(
      bn,
      e
    ), _t = null), e;
  }
  function Ki(e) {
    _t === null ? _t = [e] : _t.push(e);
  }
  var fl = In(null), pa = null, yt = null;
  function Ot(e, n, t) {
    Me(fl, n._currentValue), n._currentValue = t;
  }
  function bt(e) {
    e._currentValue = fl.current, en(fl);
  }
  function so(e, n, t) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & n) !== n ? (e.childLanes |= n, a !== null && (a.childLanes |= n)) : a !== null && (a.childLanes & n) !== n && (a.childLanes |= n), e === t) break;
      e = e.return;
    }
  }
  function pl(e, n, t, a) {
    var i = e.child;
    for (i !== null && (i.return = e); i !== null; ) {
      var o = i.dependencies;
      if (o !== null) {
        var c = i.child;
        o = o.firstContext;
        e: for (; o !== null; ) {
          var h = o;
          o = i;
          for (var g = 0; g < n.length; g++)
            if (h.context === n[g]) {
              o.lanes |= t, h = o.alternate, h !== null && (h.lanes |= t), so(
                o.return,
                t,
                e
              ), a || (c = null);
              break e;
            }
          o = h.next;
        }
      } else if (i.tag === 18) {
        if (c = i.return, c === null) throw Error(u(341));
        c.lanes |= t, o = c.alternate, o !== null && (o.lanes |= t), so(c, t, e), c = null;
      } else
        i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= t, c = i.alternate, c !== null && (c.lanes |= t), so(
          i.return,
          t,
          e
        ), c = i.child, c = c !== null ? c.sibling : null) : c = i.child;
      if (c !== null) c.return = i;
      else
        for (c = i; c !== null; ) {
          if (c === e) {
            c = null;
            break;
          }
          if (i = c.sibling, i !== null) {
            i.return = c.return, c = i;
            break;
          }
          c = c.return;
        }
      i = c;
    }
  }
  function ga(e, n, t, a) {
    e = null;
    for (var i = n, o = !1; i !== null; ) {
      if (!o) {
        if ((i.flags & 524288) !== 0) o = !0;
        else if ((i.flags & 262144) !== 0) break;
      }
      if (i.tag === 10) {
        var c = i.alternate;
        if (c === null) throw Error(u(387));
        if (c = c.memoizedProps, c !== null) {
          var h = i.type;
          Cn(i.pendingProps.value, c.value) || (e !== null ? e.push(h) : e = [h]);
        }
      } else if (i === Ds.current) {
        if (c = i.alternate, c === null) throw Error(u(387));
        c.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push(ji) : e = [ji]);
      }
      i = i.return;
    }
    return e !== null && pl(
      n,
      e,
      t,
      a
    ), n.flags |= 262144, e !== null;
  }
  function oo(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Cn(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function ma(e) {
    pa = e, yt = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function tn(e) {
    return Zd(pa, e);
  }
  function ro(e, n) {
    return pa === null && ma(e), Zd(e, n);
  }
  function Zd(e, n) {
    var t = n._currentValue;
    if (n = { context: n, memoizedValue: t, next: null }, yt === null) {
      if (e === null) throw Error(u(308));
      yt = n, e.dependencies = { lanes: 0, firstContext: n }, e.flags |= 524288;
    } else yt = yt.next = n;
    return t;
  }
  var FS = typeof AbortController < "u" ? AbortController : function() {
    var e = [], n = this.signal = {
      aborted: !1,
      addEventListener: function(t, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      n.aborted = !0, e.forEach(function(t) {
        return t();
      });
    };
  }, JS = s.unstable_scheduleCallback, WS = s.unstable_NormalPriority, Ke = {
    $$typeof: Z,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function gl() {
    return {
      controller: new FS(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Qi(e) {
    e.refCount--, e.refCount === 0 && JS(WS, function() {
      e.controller.abort();
    });
  }
  function Xd(e, n) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var t = e.transitionTypes;
      for (t === null && (t = e.transitionTypes = []), e = 0; e < n.length; e++) {
        var a = n[e];
        t.indexOf(a) === -1 && t.push(a);
      }
    }
  }
  var Pi = null;
  function e2(e) {
    var n = e.transitionTypes;
    return e.transitionTypes = null, n;
  }
  var Vi = null, ml = 0, va = 0, ei = null;
  function n2(e, n) {
    if (Vi === null) {
      var t = Vi = [];
      ml = 0, va = Dc(), ei = {
        status: "pending",
        value: void 0,
        then: function(a) {
          t.push(a);
        }
      };
    }
    return ml++, n.then(Id, Id), n;
  }
  function Id() {
    if (--ml === 0 && (Pi = null, Vi !== null)) {
      ei !== null && (ei.status = "fulfilled");
      var e = Vi;
      Vi = null, va = 0, ei = null;
      for (var n = 0; n < e.length; n++) (0, e[n])();
    }
  }
  function t2(e, n) {
    var t = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(i) {
        t.push(i);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = n;
        for (var i = 0; i < t.length; i++) (0, t[i])(n);
      },
      function(i) {
        for (a.status = "rejected", a.reason = i, i = 0; i < t.length; i++)
          (0, t[i])(void 0);
      }
    ), a;
  }
  var Fd = P.S;
  P.S = function(e, n) {
    if (Kf = xn(), typeof n == "object" && n !== null && typeof n.then == "function" && n2(e, n), Pi !== null)
      for (var t = yi; t !== null; )
        Xd(t, Pi), t = t.next;
    if (t = e.types, t !== null) {
      for (var a = yi; a !== null; )
        Xd(a, t), a = a.next;
      if (va !== 0) {
        a = Pi, a === null && (a = Pi = []);
        for (var i = 0; i < t.length; i++) {
          var o = t[i];
          a.indexOf(o) === -1 && a.push(o);
        }
      }
    }
    Fd !== null && Fd(e, n);
  };
  var ya = In(null);
  function vl() {
    var e = ya.current;
    return e !== null ? e : Ee.pooledCache;
  }
  function lo(e, n) {
    n === null ? Me(ya, ya.current) : Me(ya, n.pool);
  }
  function Jd() {
    var e = vl();
    return e === null ? null : { parent: Ke._currentValue, pool: e };
  }
  var ni = Error(u(460)), yl = Error(u(474)), co = Error(u(542)), uo = { then: function() {
  } };
  function Wd(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function eh(e, n, t) {
    switch (t = e[t], t === void 0 ? e.push(n) : t !== n && (n.then(Jn, Jn), n = t), n.status) {
      case "fulfilled":
        return n.value;
      case "rejected":
        throw e = n.reason, th(e), e === void 0 && !("reason" in n) ? Error(u(600)) : e;
      default:
        if (typeof n.status == "string") n.then(Jn, Jn);
        else {
          if (e = Ee, e !== null && 100 < e.shellSuspendCounter)
            throw Error(u(482));
          e = n, e.status = "pending", e.then(
            function(a) {
              if (n.status === "pending") {
                var i = n;
                i.status = "fulfilled", i.value = a;
              }
            },
            function(a) {
              if (n.status === "pending") {
                var i = n;
                i.status = "rejected", i.reason = a;
              }
            }
          );
        }
        switch (n.status) {
          case "fulfilled":
            return n.value;
          case "rejected":
            throw e = n.reason, th(e), e;
        }
        throw ka = n, ni;
    }
  }
  function ba(e) {
    try {
      var n = e._init;
      return n(e._payload);
    } catch (t) {
      throw t !== null && typeof t == "object" && typeof t.then == "function" ? (ka = t, ni) : t;
    }
  }
  var ka = null;
  function nh() {
    if (ka === null) throw Error(u(459));
    var e = ka;
    return ka = null, e;
  }
  function th(e) {
    if (e === ni || e === co)
      throw Error(u(483));
  }
  var ti = null, Zi = 0;
  function ho(e) {
    var n = Zi;
    return Zi += 1, ti === null && (ti = []), eh(ti, e, n);
  }
  function Bt(e, n) {
    n = n.props.ref, e.ref = n !== void 0 ? n : null;
  }
  function fo(e, n) {
    throw n.$$typeof === ae ? Error(u(525)) : (e = Object.prototype.toString.call(n), Error(
      u(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : e
      )
    ));
  }
  function ah(e) {
    function n(C, x) {
      if (e) {
        var T = C.deletions;
        T === null ? (C.deletions = [x], C.flags |= 16) : T.push(x);
      }
    }
    function t(C, x) {
      if (!e) return null;
      for (; x !== null; )
        n(C, x), x = x.sibling;
      return null;
    }
    function a(C) {
      for (var x = /* @__PURE__ */ new Map(); C !== null; )
        C.key === null ? x.set(C.index, C) : x.set(C.key, C), C = C.sibling;
      return x;
    }
    function i(C, x) {
      return C = mt(C, x), C.index = 0, C.sibling = null, C;
    }
    function o(C, x, T) {
      return C.index = T, e ? (T = C.alternate, T !== null ? (T = T.index, T < x ? (C.flags |= 2, x) : T) : (C.flags |= 134217730, x)) : (C.flags |= 1048576, x);
    }
    function c(C) {
      return e && C.alternate === null && (C.flags |= 134217730), C;
    }
    function h(C, x, T, E) {
      return x === null || x.tag !== 6 ? (x = ll(T, C.mode, E), x.return = C, x) : (x = i(x, T), x.return = C, x);
    }
    function g(C, x, T, E) {
      var Y = T.type;
      return Y === oe ? (C = R(
        C,
        x,
        T.props.children,
        E,
        T.key
      ), Bt(C, T), C) : x !== null && (x.elementType === Y || typeof Y == "object" && Y !== null && Y.$$typeof === me && ba(Y) === x.type) ? (x = i(x, T.props), Bt(x, T), x.return = C, x) : (x = no(
        T.type,
        T.key,
        T.props,
        null,
        C.mode,
        E
      ), Bt(x, T), x.return = C, x);
    }
    function z(C, x, T, E) {
      return x === null || x.tag !== 4 || x.stateNode.containerInfo !== T.containerInfo || x.stateNode.implementation !== T.implementation ? (x = cl(T, C.mode, E), x.return = C, x) : (x = i(x, T.children || []), x.return = C, x);
    }
    function R(C, x, T, E, Y) {
      return x === null || x.tag !== 7 ? (x = ha(
        T,
        C.mode,
        E,
        Y
      ), x.return = C, x) : (x = i(x, T), x.return = C, x);
    }
    function D(C, x, T) {
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
        return x = ll(
          "" + x,
          C.mode,
          T
        ), x.return = C, x;
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case M:
            return T = no(
              x.type,
              x.key,
              x.props,
              null,
              C.mode,
              T
            ), Bt(T, x), T.return = C, T;
          case K:
            return x = cl(
              x,
              C.mode,
              T
            ), x.return = C, x;
          case me:
            return x = ba(x), D(C, x, T);
        }
        if (xe(x) || H(x))
          return x = ha(
            x,
            C.mode,
            T,
            null
          ), x.return = C, x;
        if (typeof x.then == "function")
          return D(C, ho(x), T);
        if (x.$$typeof === Z)
          return D(
            C,
            ro(C, x),
            T
          );
        fo(C, x);
      }
      return null;
    }
    function j(C, x, T, E) {
      var Y = x !== null ? x.key : null;
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return Y !== null ? null : h(C, x, "" + T, E);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case M:
            return T.key === Y ? g(C, x, T, E) : null;
          case K:
            return T.key === Y ? z(C, x, T, E) : null;
          case me:
            return T = ba(T), j(C, x, T, E);
        }
        if (xe(T) || H(T))
          return Y !== null ? null : R(C, x, T, E, null);
        if (typeof T.then == "function")
          return j(
            C,
            x,
            ho(T),
            E
          );
        if (T.$$typeof === Z)
          return j(
            C,
            x,
            ro(C, T),
            E
          );
        fo(C, T);
      }
      return null;
    }
    function N(C, x, T, E, Y) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return C = C.get(T) || null, h(x, C, "" + E, Y);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case M:
            return C = C.get(
              E.key === null ? T : E.key
            ) || null, g(x, C, E, Y);
          case K:
            return C = C.get(
              E.key === null ? T : E.key
            ) || null, z(x, C, E, Y);
          case me:
            return E = ba(E), N(
              C,
              x,
              T,
              E,
              Y
            );
        }
        if (xe(E) || H(E))
          return C = C.get(T) || null, R(x, C, E, Y, null);
        if (typeof E.then == "function")
          return N(
            C,
            x,
            T,
            ho(E),
            Y
          );
        if (E.$$typeof === Z)
          return N(
            C,
            x,
            T,
            ro(x, E),
            Y
          );
        fo(x, E);
      }
      return null;
    }
    function L(C, x, T, E) {
      for (var Y = null, pe = null, X = x, ee = x = 0, Ve = null; X !== null && ee < T.length; ee++) {
        X.index > ee ? (Ve = X, X = null) : Ve = X.sibling;
        var ge = j(
          C,
          X,
          T[ee],
          E
        );
        if (ge === null) {
          X === null && (X = Ve);
          break;
        }
        e && X && ge.alternate === null && n(C, X), x = o(ge, x, ee), pe === null ? Y = ge : pe.sibling = ge, pe = ge, X = Ve;
      }
      if (ee === T.length)
        return t(C, X), re && vt(C, ee), Y;
      if (X === null) {
        for (; ee < T.length; ee++)
          X = D(C, T[ee], E), X !== null && (x = o(
            X,
            x,
            ee
          ), pe === null ? Y = X : pe.sibling = X, pe = X);
        return re && vt(C, ee), Y;
      }
      for (X = a(X); ee < T.length; ee++)
        Ve = N(
          X,
          C,
          ee,
          T[ee],
          E
        ), Ve !== null && (e && (ge = Ve.alternate, ge !== null && X.delete(ge.key === null ? ee : ge.key)), x = o(
          Ve,
          x,
          ee
        ), pe === null ? Y = Ve : pe.sibling = Ve, pe = Ve);
      return e && X.forEach(function(na) {
        return n(C, na);
      }), re && vt(C, ee), Y;
    }
    function G(C, x, T, E) {
      if (T == null) throw Error(u(151));
      for (var Y = null, pe = null, X = x, ee = x = 0, Ve = null, ge = T.next(); X !== null && !ge.done; ee++, ge = T.next()) {
        X.index > ee ? (Ve = X, X = null) : Ve = X.sibling;
        var na = j(C, X, ge.value, E);
        if (na === null) {
          X === null && (X = Ve);
          break;
        }
        e && X && na.alternate === null && n(C, X), x = o(na, x, ee), pe === null ? Y = na : pe.sibling = na, pe = na, X = Ve;
      }
      if (ge.done)
        return t(C, X), re && vt(C, ee), Y;
      if (X === null) {
        for (; !ge.done; ee++, ge = T.next())
          ge = D(C, ge.value, E), ge !== null && (x = o(ge, x, ee), pe === null ? Y = ge : pe.sibling = ge, pe = ge);
        return re && vt(C, ee), Y;
      }
      for (X = a(X); !ge.done; ee++, ge = T.next())
        ge = N(X, C, ee, ge.value, E), ge !== null && (e && (Ve = ge.alternate, Ve !== null && X.delete(
          Ve.key === null ? ee : Ve.key
        )), x = o(ge, x, ee), pe === null ? Y = ge : pe.sibling = ge, pe = ge);
      return e && X.forEach(function(Bj) {
        return n(C, Bj);
      }), re && vt(C, ee), Y;
    }
    function se(C, x, T, E) {
      if (typeof T == "object" && T !== null && T.type === oe && T.key === null && T.props.ref === void 0 && (T = T.props.children), typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case M:
            e: {
              for (var Y = T.key; x !== null; ) {
                if (x.key === Y) {
                  if (Y = T.type, Y === oe) {
                    if (x.tag === 7) {
                      t(
                        C,
                        x.sibling
                      ), E = i(
                        x,
                        T.props.children
                      ), Bt(E, T), E.return = C, C = E;
                      break e;
                    }
                  } else if (x.elementType === Y || typeof Y == "object" && Y !== null && Y.$$typeof === me && ba(Y) === x.type) {
                    t(
                      C,
                      x.sibling
                    ), E = i(x, T.props), Bt(E, T), E.return = C, C = E;
                    break e;
                  }
                  t(C, x);
                  break;
                } else n(C, x);
                x = x.sibling;
              }
              T.type === oe ? (E = ha(
                T.props.children,
                C.mode,
                E,
                T.key
              ), Bt(E, T), E.return = C, C = E) : (E = no(
                T.type,
                T.key,
                T.props,
                null,
                C.mode,
                E
              ), Bt(E, T), E.return = C, C = E);
            }
            return c(C);
          case K:
            e: {
              for (Y = T.key; x !== null; ) {
                if (x.key === Y)
                  if (x.tag === 4 && x.stateNode.containerInfo === T.containerInfo && x.stateNode.implementation === T.implementation) {
                    t(
                      C,
                      x.sibling
                    ), E = i(x, T.children || []), E.return = C, C = E;
                    break e;
                  } else {
                    t(C, x);
                    break;
                  }
                else n(C, x);
                x = x.sibling;
              }
              E = cl(T, C.mode, E), E.return = C, C = E;
            }
            return c(C);
          case me:
            return T = ba(T), se(
              C,
              x,
              T,
              E
            );
        }
        if (xe(T))
          return L(
            C,
            x,
            T,
            E
          );
        if (H(T)) {
          if (Y = H(T), typeof Y != "function") throw Error(u(150));
          return T = Y.call(T), G(
            C,
            x,
            T,
            E
          );
        }
        if (typeof T.then == "function")
          return se(
            C,
            x,
            ho(T),
            E
          );
        if (T.$$typeof === Z)
          return se(
            C,
            x,
            ro(C, T),
            E
          );
        fo(C, T);
      }
      return typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint" ? (T = "" + T, x !== null && x.tag === 6 ? (t(C, x.sibling), E = i(x, T), E.return = C, C = E) : (t(C, x), E = ll(T, C.mode, E), E.return = C, C = E), c(C)) : t(C, x);
    }
    return function(C, x, T, E) {
      try {
        Zi = 0;
        var Y = se(
          C,
          x,
          T,
          E
        );
        return ti = null, Y;
      } catch (X) {
        if (X === ni || X === co) throw X;
        var pe = mn(29, X, null, C.mode);
        return pe.lanes = E, pe.return = C, pe;
      } finally {
      }
    };
  }
  var xa = ah(!0), ih = ah(!1), Ut = !1;
  function bl(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function kl(e, n) {
    e = e.updateQueue, n.updateQueue === e && (n.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Lt(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function qt(e, n, t) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (we & 2) !== 0) {
      var i = a.pending;
      return i === null ? n.next = n : (n.next = i.next, i.next = n), a.pending = n, n = eo(e), $d(e, null, t), n;
    }
    return Ws(e, a, n, t), eo(e);
  }
  function Xi(e, n, t) {
    if (n = n.updateQueue, n !== null && (n = n.shared, (t & 4194048) !== 0)) {
      var a = n.lanes;
      a &= e.pendingLanes, t |= a, n.lanes = t, Qu(e, t);
    }
  }
  function xl(e, n) {
    var t = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, t === a)) {
      var i = null, o = null;
      if (t = t.firstBaseUpdate, t !== null) {
        do {
          var c = {
            lane: t.lane,
            tag: t.tag,
            payload: t.payload,
            callback: null,
            next: null
          };
          o === null ? i = o = c : o = o.next = c, t = t.next;
        } while (t !== null);
        o === null ? i = o = n : o = o.next = n;
      } else i = o = n;
      t = {
        baseState: a.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: o,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = t;
      return;
    }
    e = t.lastBaseUpdate, e === null ? t.firstBaseUpdate = n : e.next = n, t.lastBaseUpdate = n;
  }
  var wl = !1;
  function Ii() {
    if (wl) {
      var e = ei;
      if (e !== null) throw e;
    }
  }
  function Fi(e, n, t, a) {
    wl = !1;
    var i = e.updateQueue;
    Ut = !1;
    var o = i.firstBaseUpdate, c = i.lastBaseUpdate, h = i.shared.pending;
    if (h !== null) {
      i.shared.pending = null;
      var g = h, z = g.next;
      g.next = null, c === null ? o = z : c.next = z, c = g;
      var R = e.alternate;
      R !== null && (R = R.updateQueue, h = R.lastBaseUpdate, h !== c && (h === null ? R.firstBaseUpdate = z : h.next = z, R.lastBaseUpdate = g));
    }
    if (o !== null) {
      var D = i.baseState;
      c = 0, R = z = g = null, h = o;
      do {
        var j = h.lane & -536870913, N = j !== h.lane;
        if (N ? (fe & j) === j : (a & j) === j) {
          j !== 0 && j === va && (wl = !0), R !== null && (R = R.next = {
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: null,
            next: null
          });
          e: {
            var L = e, G = h;
            j = n;
            var se = t;
            switch (G.tag) {
              case 1:
                if (L = G.payload, typeof L == "function") {
                  D = L.call(se, D, j);
                  break e;
                }
                D = L;
                break e;
              case 3:
                L.flags = L.flags & -65537 | 128;
              case 0:
                if (L = G.payload, j = typeof L == "function" ? L.call(se, D, j) : L, j == null) break e;
                D = Q({}, D, j);
                break e;
              case 2:
                Ut = !0;
            }
          }
          j = h.callback, j !== null && (e.flags |= 64, N && (e.flags |= 8192), N = i.callbacks, N === null ? i.callbacks = [j] : N.push(j));
        } else
          N = {
            lane: j,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          }, R === null ? (z = R = N, g = D) : R = R.next = N, c |= j;
        if (h = h.next, h === null) {
          if (h = i.shared.pending, h === null)
            break;
          N = h, h = N.next, N.next = null, i.lastBaseUpdate = N, i.shared.pending = null;
        }
      } while (!0);
      R === null && (g = D), i.baseState = g, i.firstBaseUpdate = z, i.lastBaseUpdate = R, o === null && (i.shared.lanes = 0), Pt |= c, e.lanes = c, e.memoizedState = D;
    }
  }
  function sh(e, n) {
    if (typeof e != "function")
      throw Error(u(191, e));
    e.call(n);
  }
  function oh(e, n) {
    var t = e.callbacks;
    if (t !== null)
      for (e.callbacks = null, e = 0; e < t.length; e++)
        sh(t[e], n);
  }
  var Ht = In(null), po = In(0);
  function rh(e, n) {
    e = jt, Me(po, e), Me(Ht, n), jt = e | n.baseLanes;
  }
  function Sl() {
    Me(po, jt), Me(Ht, Ht.current);
  }
  function jl() {
    jt = po.current, en(Ht), en(po);
  }
  var an = In(null), cn = null;
  function $t(e) {
    var n = e.alternate;
    Me(sn, sn.current & 1), Me(an, e), cn === null && (n === null || Ht.current !== null || n.memoizedState !== null) && (cn = e);
  }
  function Cl(e) {
    Me(sn, sn.current), Me(an, e), cn === null && (cn = e);
  }
  function lh(e) {
    e.tag === 22 ? (Me(sn, sn.current), Me(an, e), cn === null && (cn = e)) : Yt();
  }
  function Yt() {
    Me(sn, sn.current), Me(an, an.current);
  }
  function zn(e) {
    en(an), cn === e && (cn = null), en(sn);
  }
  var sn = In(0);
  function Ji(e, n) {
    Me(an, an.current), Me(sn, n);
  }
  function zl(e) {
    en(sn), en(an), cn === e && (cn = null);
  }
  function go(e) {
    for (var n = e; n !== null; ) {
      if (n.tag === 13) {
        var t = n.memoizedState;
        if (t !== null && (t = t.dehydrated, t === null || Zc(t) || Xc(t)))
          return n;
      } else if (n.tag === 19 && n.memoizedProps.revealOrder !== "independent") {
        if ((n.flags & 128) !== 0) return n;
      } else if (n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === e) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === e) return null;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
    return null;
  }
  var kt = 0, ie = null, Ne = null, Qe = null, mo = !1, ai = !1, wa = !1, vo = 0, Wi = 0, ii = null, a2 = 0;
  function He() {
    throw Error(u(321));
  }
  function Al(e, n) {
    if (n === null) return !1;
    for (var t = 0; t < n.length && t < e.length; t++)
      if (!Cn(e[t], n[t])) return !1;
    return !0;
  }
  function Tl(e, n, t, a, i, o) {
    return kt = o, ie = n, n.memoizedState = null, n.updateQueue = null, n.lanes = 0, P.H = e === null || e.memoizedState === null ? Qh : Ph, wa = !1, o = t(a, i), wa = !1, ai && (o = uh(
      n,
      t,
      a,
      i
    )), ch(e), o;
  }
  function ch(e) {
    P.H = jo;
    var n = Ne !== null && Ne.next !== null;
    if (kt = 0, Qe = Ne = ie = null, mo = !1, Wi = 0, ii = null, n) throw Error(u(300));
    e === null || Pe || (e = e.dependencies, e !== null && oo(e) && (Pe = !0));
  }
  function uh(e, n, t, a) {
    ie = e;
    var i = 0;
    do {
      if (ai && (ii = null), Wi = 0, ai = !1, 25 <= i) throw Error(u(301));
      if (i += 1, Qe = Ne = null, e.updateQueue != null) {
        var o = e.updateQueue;
        o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
      }
      P.H = d2, o = n(t, a);
    } while (ai);
    return o;
  }
  function i2() {
    var e = P.H, n = e.useState()[0];
    return n = typeof n.then == "function" ? es(n) : n, e = e.useState()[0], (Ne !== null ? Ne.memoizedState : null) !== e && (ie.flags |= 1024), n;
  }
  function Nl() {
    var e = vo !== 0;
    return vo = 0, e;
  }
  function Rl(e, n, t) {
    n.updateQueue = e.updateQueue, n.flags &= -2053, e.lanes &= ~t;
  }
  function El(e) {
    if (mo) {
      for (e = e.memoizedState; e !== null; ) {
        var n = e.queue;
        n !== null && (n.pending = null), e = e.next;
      }
      mo = !1;
    }
    kt = 0, Qe = Ne = ie = null, ai = !1, Wi = vo = 0, ii = null;
  }
  function hn() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Qe === null ? ie.memoizedState = Qe = e : Qe = Qe.next = e, Qe;
  }
  function Ge() {
    if (Ne === null) {
      var e = ie.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ne.next;
    var n = Qe === null ? ie.memoizedState : Qe.next;
    if (n !== null)
      Qe = n, Ne = e;
    else {
      if (e === null)
        throw ie.alternate === null ? Error(u(467)) : Error(u(310));
      Ne = e, e = {
        memoizedState: Ne.memoizedState,
        baseState: Ne.baseState,
        baseQueue: Ne.baseQueue,
        queue: Ne.queue,
        next: null
      }, Qe === null ? ie.memoizedState = Qe = e : Qe = Qe.next = e;
    }
    return Qe;
  }
  function yo() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function es(e) {
    var n = Wi;
    return Wi += 1, ii === null && (ii = []), e = eh(ii, e, n), n = ie, (Qe === null ? n.memoizedState : Qe.next) === null && (n = n.alternate, P.H = n === null || n.memoizedState === null ? Qh : Ph), e;
  }
  function bo(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return es(e);
      if (e.$$typeof === S) return;
      if (e.$$typeof === Z) return tn(e);
    }
    throw Error(u(438, String(e)));
  }
  function Dl(e) {
    var n = null, t = ie.updateQueue;
    if (t !== null && (n = t.memoCache), n == null) {
      var a = ie.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (n = {
        data: a.data.map(function(i) {
          return i.slice();
        }),
        index: 0
      })));
    }
    if (n == null && (n = { data: [], index: 0 }), t === null && (t = yo(), ie.updateQueue = t), t.memoCache = n, t = n.data[n.index], t === void 0)
      for (t = n.data[n.index] = Array(e), a = 0; a < e; a++)
        t[a] = ct;
    return n.index++, t;
  }
  function xt(e, n) {
    return typeof n == "function" ? n(e) : n;
  }
  function ko(e) {
    var n = Ge();
    return _l(n, Ne, e);
  }
  function _l(e, n, t) {
    var a = e.queue;
    if (a === null) throw Error(u(311));
    a.lastRenderedReducer = t;
    var i = e.baseQueue, o = a.pending;
    if (o !== null) {
      if (i !== null) {
        var c = i.next;
        i.next = o.next, o.next = c;
      }
      n.baseQueue = i = o, a.pending = null;
    }
    if (o = e.baseState, i === null) e.memoizedState = o;
    else {
      n = i.next;
      var h = c = null, g = null, z = n, R = !1;
      do {
        var D = z.lane & -536870913;
        if (D !== z.lane ? (fe & D) === D : (kt & D) === D) {
          var j = z.revertLane;
          if (j === 0)
            g !== null && (g = g.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null
            }), D === va && (R = !0);
          else if ((kt & j) === j) {
            z = z.next, j === va && (R = !0);
            continue;
          } else
            D = {
              lane: 0,
              revertLane: z.revertLane,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null
            }, g === null ? (h = g = D, c = o) : g = g.next = D, ie.lanes |= j, Pt |= j;
          D = z.action, wa && t(o, D), o = z.hasEagerState ? z.eagerState : t(o, D);
        } else
          j = {
            lane: D,
            revertLane: z.revertLane,
            gesture: z.gesture,
            action: z.action,
            hasEagerState: z.hasEagerState,
            eagerState: z.eagerState,
            next: null
          }, g === null ? (h = g = j, c = o) : g = g.next = j, ie.lanes |= D, Pt |= D;
        z = z.next;
      } while (z !== null && z !== n);
      if (g === null ? c = o : g.next = h, !Cn(o, e.memoizedState) && (Pe = !0, R && (t = ei, t !== null)))
        throw t;
      e.memoizedState = o, e.baseState = c, e.baseQueue = g, a.lastRenderedState = o;
    }
    return i === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Ml(e) {
    var n = Ge(), t = n.queue;
    if (t === null) throw Error(u(311));
    t.lastRenderedReducer = e;
    var a = t.dispatch, i = t.pending, o = n.memoizedState;
    if (i !== null) {
      t.pending = null;
      var c = i = i.next;
      do
        o = e(o, c.action), c = c.next;
      while (c !== i);
      Cn(o, n.memoizedState) || (Pe = !0), n.memoizedState = o, n.baseQueue === null && (n.baseState = o), t.lastRenderedState = o;
    }
    return [o, a];
  }
  function dh(e, n, t) {
    var a = ie, i = Ge(), o = re;
    if (o) {
      if (t === void 0) throw Error(u(407));
      t = t();
    } else t = n();
    var c = !Cn(
      (Ne || i).memoizedState,
      t
    );
    if (c && (i.memoizedState = t, Pe = !0), i = i.queue, Ul(ph.bind(null, a, i, e), [
      e
    ]), e = i.getSnapshot !== n || c || Qe !== null && (Qe.memoizedState.tag & 1) !== 0, si(
      e ? 9 : 8,
      { destroy: void 0 },
      fh.bind(null, a, i, t, n),
      null
    ), e) {
      if (a.flags |= 2048, Ee === null) throw Error(u(349));
      o || (kt & 127) !== 0 || hh(a, n, t);
    }
    return t;
  }
  function hh(e, n, t) {
    e.flags |= 16384, e = { getSnapshot: n, value: t }, n = ie.updateQueue, n === null ? (n = yo(), ie.updateQueue = n, n.stores = [e]) : (t = n.stores, t === null ? n.stores = [e] : t.push(e));
  }
  function fh(e, n, t, a) {
    n.value = t, n.getSnapshot = a, gh(n) && mh(e);
  }
  function ph(e, n, t) {
    return t(function() {
      gh(n) && mh(e);
    });
  }
  function gh(e) {
    var n = e.getSnapshot;
    e = e.value;
    try {
      var t = n();
      return !Cn(e, t);
    } catch {
      return !0;
    }
  }
  function mh(e) {
    var n = da(e, 2);
    n !== null && kn(n, e, 2);
  }
  function Ol(e) {
    var n = hn();
    if (typeof e == "function") {
      var t = e;
      if (e = t(), wa) {
        Nt(!0);
        try {
          t();
        } finally {
          Nt(!1);
        }
      }
    }
    return n.memoizedState = n.baseState = e, n.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: xt,
      lastRenderedState: e
    }, n;
  }
  function vh(e, n, t, a) {
    return e.baseState = t, _l(
      e,
      Ne,
      typeof a == "function" ? a : xt
    );
  }
  function s2(e, n, t, a, i) {
    if (So(e)) throw Error(u(485));
    if (e = n.action, e !== null) {
      var o = {
        payload: i,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(c) {
          o.listeners.push(c);
        }
      };
      P.T !== null ? t(!0) : o.isTransition = !1, a(o), t = n.pending, t === null ? (o.next = n.pending = o, yh(n, o)) : (o.next = t.next, n.pending = t.next = o);
    }
  }
  function yh(e, n) {
    var t = n.action, a = n.payload, i = e.state;
    if (n.isTransition) {
      var o = P.T, c = {};
      c.types = o !== null ? o.types : null, P.T = c;
      try {
        var h = t(i, a), g = P.S;
        g !== null && g(c, h), bh(e, n, h);
      } catch (z) {
        Bl(e, n, z);
      } finally {
        o !== null && c.types !== null && (o.types = c.types), P.T = o;
      }
    } else
      try {
        o = t(i, a), bh(e, n, o);
      } catch (z) {
        Bl(e, n, z);
      }
  }
  function bh(e, n, t) {
    t !== null && typeof t == "object" && typeof t.then == "function" ? t.then(
      function(a) {
        kh(e, n, a);
      },
      function(a) {
        return Bl(e, n, a);
      }
    ) : kh(e, n, t);
  }
  function kh(e, n, t) {
    n.status = "fulfilled", n.value = t, xh(n), e.state = t, n = e.pending, n !== null && (t = n.next, t === n ? e.pending = null : (t = t.next, n.next = t, yh(e, t)));
  }
  function Bl(e, n, t) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        n.status = "rejected", n.reason = t, xh(n), n = n.next;
      while (n !== a);
    }
    e.action = null;
  }
  function xh(e) {
    e = e.listeners;
    for (var n = 0; n < e.length; n++) (0, e[n])();
  }
  function wh(e, n) {
    return n;
  }
  function Sh(e, n) {
    if (re) {
      var t = Ee.formState;
      if (t !== null) {
        e: {
          var a = ie;
          if (re) {
            if (Oe) {
              n: {
                for (var i = Oe, o = Un; i.nodeType !== 8; ) {
                  if (!o) {
                    i = null;
                    break n;
                  }
                  if (i = qn(
                    i.nextSibling
                  ), i === null) {
                    i = null;
                    break n;
                  }
                }
                o = i.data, i = o === "F!" || o === "F" ? i : null;
              }
              if (i) {
                Oe = qn(
                  i.nextSibling
                ), a = i.data === "F!";
                break e;
              }
            }
            Mt(a);
          }
          a = !1;
        }
        a && (n = t[0]);
      }
    }
    return t = hn(), t.memoizedState = t.baseState = n, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: wh,
      lastRenderedState: n
    }, t.queue = a, t = Yh.bind(
      null,
      ie,
      a
    ), a.dispatch = t, a = Ol(!1), o = Yl.bind(
      null,
      ie,
      !1,
      a.queue
    ), a = hn(), i = {
      state: n,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = i, t = s2.bind(
      null,
      ie,
      i,
      o,
      t
    ), i.dispatch = t, a.memoizedState = e, [n, t, !1];
  }
  function jh(e) {
    var n = Ge();
    return Ch(n, Ne, e);
  }
  function Ch(e, n, t) {
    if (n = _l(
      e,
      n,
      wh
    )[0], e = ko(xt)[0], typeof n == "object" && n !== null && typeof n.then == "function")
      try {
        var a = es(n);
      } catch (c) {
        throw c === ni ? co : c;
      }
    else a = n;
    n = Ge();
    var i = n.queue, o = i.dispatch;
    return t !== n.memoizedState && (ie.flags |= 2048, si(
      9,
      { destroy: void 0 },
      o2.bind(null, i, t),
      null
    )), [a, o, e];
  }
  function o2(e, n) {
    e.action = n;
  }
  function zh(e) {
    var n = Ge(), t = Ne;
    if (t !== null)
      return Ch(n, t, e);
    Ge(), n = n.memoizedState, t = Ge();
    var a = t.queue.dispatch;
    return t.memoizedState = e, [n, a, !1];
  }
  function si(e, n, t, a) {
    return e = { tag: e, create: t, deps: a, inst: n, next: null }, n = ie.updateQueue, n === null && (n = yo(), ie.updateQueue = n), t = n.lastEffect, t === null ? n.lastEffect = e.next = e : (a = t.next, t.next = e, e.next = a, n.lastEffect = e), e;
  }
  function Ah() {
    return Ge().memoizedState;
  }
  function xo(e, n, t, a) {
    var i = hn();
    ie.flags |= e, i.memoizedState = si(
      1 | n,
      { destroy: void 0 },
      t,
      a === void 0 ? null : a
    );
  }
  function wo(e, n, t, a) {
    var i = Ge();
    a = a === void 0 ? null : a;
    var o = i.memoizedState.inst;
    Ne !== null && a !== null && Al(a, Ne.memoizedState.deps) ? i.memoizedState = si(n, o, t, a) : (ie.flags |= e, i.memoizedState = si(
      1 | n,
      o,
      t,
      a
    ));
  }
  function Th(e, n) {
    xo(8390656, 8, e, n);
  }
  function Ul(e, n) {
    wo(2048, 8, e, n);
  }
  function r2(e) {
    ie.flags |= 4;
    var n = ie.updateQueue;
    if (n === null)
      n = yo(), ie.updateQueue = n, n.events = [e];
    else {
      var t = n.events;
      t === null ? n.events = [e] : t.push(e);
    }
  }
  function Nh(e) {
    var n = Ge().memoizedState;
    return r2({ ref: n, nextImpl: e }), function() {
      if ((we & 2) !== 0) throw Error(u(440));
      return n.impl.apply(void 0, arguments);
    };
  }
  function Rh(e, n) {
    return wo(4, 2, e, n);
  }
  function Eh(e, n) {
    return wo(4, 4, e, n);
  }
  function Dh(e, n) {
    if (typeof n == "function") {
      e = e();
      var t = n(e);
      return function() {
        typeof t == "function" ? t() : n(null);
      };
    }
    if (n != null)
      return e = e(), n.current = e, function() {
        n.current = null;
      };
  }
  function _h(e, n, t) {
    t = t != null ? t.concat([e]) : null, wo(4, 4, Dh.bind(null, n, e), t);
  }
  function Ll() {
  }
  function Mh(e, n) {
    var t = Ge();
    n = n === void 0 ? null : n;
    var a = t.memoizedState;
    return n !== null && Al(n, a[1]) ? a[0] : (t.memoizedState = [e, n], e);
  }
  function Oh(e, n) {
    var t = Ge();
    n = n === void 0 ? null : n;
    var a = t.memoizedState;
    if (n !== null && Al(n, a[1]))
      return a[0];
    if (a = e(), wa) {
      Nt(!0);
      try {
        e();
      } finally {
        Nt(!1);
      }
    }
    return t.memoizedState = [a, n], a;
  }
  function ql(e, n, t) {
    return t === void 0 || (kt & 1073741824) !== 0 && (fe & 261930) === 0 ? e.memoizedState = n : (e.memoizedState = t, e = Pf(), ie.lanes |= e, Pt |= e, t);
  }
  function Bh(e, n, t, a) {
    return Cn(t, n) ? t : Ht.current !== null ? (e = ql(e, t, a), Cn(e, n) || (Pe = !0), e) : (kt & 106) === 0 || (kt & 1073741824) !== 0 && (fe & 261930) === 0 ? (Pe = !0, e.memoizedState = t) : (e = Pf(), ie.lanes |= e, Pt |= e, n);
  }
  function Uh(e, n, t, a, i) {
    var o = ne.p;
    ne.p = o !== 0 && 8 > o ? o : 8;
    var c = P.T, h = {};
    h.types = c !== null ? c.types : null, P.T = h, Yl(e, !1, n, t);
    try {
      var g = i(), z = P.S;
      if (z !== null && z(h, g), g !== null && typeof g == "object" && typeof g.then == "function") {
        var R = t2(
          g,
          a
        );
        ns(
          e,
          n,
          R,
          Rn(e)
        );
      } else
        ns(
          e,
          n,
          a,
          Rn(e)
        );
    } catch (D) {
      ns(
        e,
        n,
        { then: function() {
        }, status: "rejected", reason: D },
        Rn()
      );
    } finally {
      ne.p = o, c !== null && h.types !== null && (c.types = h.types), P.T = c;
    }
  }
  function l2() {
  }
  function Hl(e, n, t, a) {
    if (e.tag !== 5) throw Error(u(476));
    var i = Lh(e).queue;
    Uh(
      e,
      i,
      n,
      ut,
      t === null ? l2 : function() {
        return qh(e), t(a);
      }
    );
  }
  function Lh(e) {
    var n = e.memoizedState;
    if (n !== null) return n;
    n = {
      memoizedState: ut,
      baseState: ut,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: xt,
        lastRenderedState: ut
      },
      next: null
    };
    var t = {};
    return n.next = {
      memoizedState: t,
      baseState: t,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: xt,
        lastRenderedState: t
      },
      next: null
    }, e.memoizedState = n, e = e.alternate, e !== null && (e.memoizedState = n), n;
  }
  function qh(e) {
    var n = Lh(e);
    n.next === null && (n = e.alternate.memoizedState), ns(
      e,
      n.next.queue,
      {},
      Rn()
    );
  }
  function $l() {
    return tn(ji);
  }
  function Hh() {
    return Ge().memoizedState;
  }
  function $h() {
    return Ge().memoizedState;
  }
  function c2(e) {
    for (var n = e.return; n !== null; ) {
      switch (n.tag) {
        case 24:
        case 3:
          var t = Rn();
          e = Lt(t);
          var a = qt(n, e, t);
          a !== null && (kn(a, n, t), Xi(a, n, t)), n = { cache: gl() }, e.payload = n;
          return;
      }
      n = n.return;
    }
  }
  function u2(e, n, t) {
    var a = Rn();
    t = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: t,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, So(e) ? Gh(n, t) : (t = ol(e, n, t, a), t !== null && (kn(t, e, a), Kh(t, n, a)));
  }
  function Yh(e, n, t) {
    var a = Rn();
    ns(e, n, t, a);
  }
  function ns(e, n, t, a) {
    var i = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: t,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (So(e)) Gh(n, i);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = n.lastRenderedReducer, o !== null))
        try {
          var c = n.lastRenderedState, h = o(c, t);
          if (i.hasEagerState = !0, i.eagerState = h, Cn(h, c))
            return Ws(e, n, i, 0), Ee === null && Js(), !1;
        } catch {
        } finally {
        }
      if (t = ol(e, n, i, a), t !== null)
        return kn(t, e, a), Kh(t, n, a), !0;
    }
    return !1;
  }
  function Yl(e, n, t, a) {
    if (a = {
      lane: 2,
      revertLane: Dc(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, So(e)) {
      if (n) throw Error(u(479));
    } else
      n = ol(
        e,
        t,
        a,
        2
      ), n !== null && kn(n, e, 2);
  }
  function So(e) {
    var n = e.alternate;
    return e === ie || n !== null && n === ie;
  }
  function Gh(e, n) {
    ai = mo = !0;
    var t = e.pending;
    t === null ? n.next = n : (n.next = t.next, t.next = n), e.pending = n;
  }
  function Kh(e, n, t) {
    if ((t & 4194048) !== 0) {
      var a = n.lanes;
      a &= e.pendingLanes, t |= a, n.lanes = t, Qu(e, t);
    }
  }
  var jo = {
    readContext: tn,
    use: bo,
    useCallback: He,
    useContext: He,
    useEffect: He,
    useImperativeHandle: He,
    useLayoutEffect: He,
    useInsertionEffect: He,
    useMemo: He,
    useReducer: He,
    useRef: He,
    useState: He,
    useDebugValue: He,
    useDeferredValue: He,
    useTransition: He,
    useSyncExternalStore: He,
    useId: He,
    useHostTransitionStatus: He,
    useFormState: He,
    useActionState: He,
    useOptimistic: He,
    useMemoCache: He,
    useCacheRefresh: He,
    useEffectEvent: He
  }, Qh = {
    readContext: tn,
    use: bo,
    useCallback: function(e, n) {
      return hn().memoizedState = [
        e,
        n === void 0 ? null : n
      ], e;
    },
    useContext: tn,
    useEffect: Th,
    useImperativeHandle: function(e, n, t) {
      t = t != null ? t.concat([e]) : null, xo(
        4194308,
        4,
        Dh.bind(null, n, e),
        t
      );
    },
    useLayoutEffect: function(e, n) {
      return xo(4194308, 4, e, n);
    },
    useInsertionEffect: function(e, n) {
      xo(4, 2, e, n);
    },
    useMemo: function(e, n) {
      var t = hn();
      n = n === void 0 ? null : n;
      var a = e();
      if (wa) {
        Nt(!0);
        try {
          e();
        } finally {
          Nt(!1);
        }
      }
      return t.memoizedState = [a, n], a;
    },
    useReducer: function(e, n, t) {
      var a = hn();
      if (t !== void 0) {
        var i = t(n);
        if (wa) {
          Nt(!0);
          try {
            t(n);
          } finally {
            Nt(!1);
          }
        }
      } else i = n;
      return a.memoizedState = a.baseState = i, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: i
      }, a.queue = e, e = e.dispatch = u2.bind(
        null,
        ie,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var n = hn();
      return e = { current: e }, n.memoizedState = e;
    },
    useState: function(e) {
      e = Ol(e);
      var n = e.queue, t = Yh.bind(null, ie, n);
      return n.dispatch = t, [e.memoizedState, t];
    },
    useDebugValue: Ll,
    useDeferredValue: function(e, n) {
      var t = hn();
      return ql(t, e, n);
    },
    useTransition: function() {
      var e = Ol(!1);
      return e = Uh.bind(
        null,
        ie,
        e.queue,
        !0,
        !1
      ), hn().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, n, t) {
      var a = ie, i = hn();
      if (re) {
        if (t === void 0)
          throw Error(u(407));
        t = t();
      } else {
        if (t = n(), Ee === null)
          throw Error(u(349));
        (fe & 127) !== 0 || hh(a, n, t);
      }
      i.memoizedState = t;
      var o = { value: t, getSnapshot: n };
      return i.queue = o, Th(ph.bind(null, a, o, e), [
        e
      ]), a.flags |= 2048, si(
        9,
        { destroy: void 0 },
        fh.bind(
          null,
          a,
          o,
          t,
          n
        ),
        null
      ), t;
    },
    useId: function() {
      var e = hn(), n = Ee.identifierPrefix;
      if (re) {
        var t = et, a = Wn;
        t = (a & ~(1 << 32 - Sn(a) - 1)).toString(32) + t, n = "_" + n + "R_" + t, t = vo++, 0 < t && (n += "H" + t.toString(32)), n += "_";
      } else
        t = a2++, n = "_" + n + "r_" + t.toString(32) + "_";
      return e.memoizedState = n;
    },
    useHostTransitionStatus: $l,
    useFormState: Sh,
    useActionState: Sh,
    useOptimistic: function(e) {
      var n = hn();
      n.memoizedState = n.baseState = e;
      var t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return n.queue = t, n = Yl.bind(
        null,
        ie,
        !0,
        t
      ), t.dispatch = n, [e, n];
    },
    useMemoCache: Dl,
    useCacheRefresh: function() {
      return hn().memoizedState = c2.bind(
        null,
        ie
      );
    },
    useEffectEvent: function(e) {
      var n = hn(), t = { impl: e };
      return n.memoizedState = t, function() {
        if ((we & 2) !== 0)
          throw Error(u(440));
        return t.impl.apply(void 0, arguments);
      };
    }
  }, Ph = {
    readContext: tn,
    use: bo,
    useCallback: Mh,
    useContext: tn,
    useEffect: Ul,
    useImperativeHandle: _h,
    useInsertionEffect: Rh,
    useLayoutEffect: Eh,
    useMemo: Oh,
    useReducer: ko,
    useRef: Ah,
    useState: function() {
      return ko(xt);
    },
    useDebugValue: Ll,
    useDeferredValue: function(e, n) {
      var t = Ge();
      return Bh(
        t,
        Ne.memoizedState,
        e,
        n
      );
    },
    useTransition: function() {
      var e = ko(xt)[0], n = Ge().memoizedState;
      return [
        typeof e == "boolean" ? e : es(e),
        n
      ];
    },
    useSyncExternalStore: dh,
    useId: Hh,
    useHostTransitionStatus: $l,
    useFormState: jh,
    useActionState: jh,
    useOptimistic: function(e, n) {
      var t = Ge();
      return vh(t, Ne, e, n);
    },
    useMemoCache: Dl,
    useCacheRefresh: $h,
    useEffectEvent: Nh
  }, d2 = {
    readContext: tn,
    use: bo,
    useCallback: Mh,
    useContext: tn,
    useEffect: Ul,
    useImperativeHandle: _h,
    useInsertionEffect: Rh,
    useLayoutEffect: Eh,
    useMemo: Oh,
    useReducer: Ml,
    useRef: Ah,
    useState: function() {
      return Ml(xt);
    },
    useDebugValue: Ll,
    useDeferredValue: function(e, n) {
      var t = Ge();
      return Ne === null ? ql(t, e, n) : Bh(
        t,
        Ne.memoizedState,
        e,
        n
      );
    },
    useTransition: function() {
      var e = Ml(xt)[0], n = Ge().memoizedState;
      return [
        typeof e == "boolean" ? e : es(e),
        n
      ];
    },
    useSyncExternalStore: dh,
    useId: Hh,
    useHostTransitionStatus: $l,
    useFormState: zh,
    useActionState: zh,
    useOptimistic: function(e, n) {
      var t = Ge();
      return Ne !== null ? vh(t, Ne, e, n) : (t.baseState = e, [e, t.queue.dispatch]);
    },
    useMemoCache: Dl,
    useCacheRefresh: $h,
    useEffectEvent: Nh
  };
  function Gl(e, n, t, a) {
    n = e.memoizedState, t = t(a, n), t = t == null ? n : Q({}, n, t), e.memoizedState = t, e.lanes === 0 && (e.updateQueue.baseState = t);
  }
  var Kl = {
    enqueueSetState: function(e, n, t) {
      e = e._reactInternals;
      var a = Rn(), i = Lt(a);
      i.payload = n, t != null && (i.callback = t), n = qt(e, i, a), n !== null && (kn(n, e, a), Xi(n, e, a));
    },
    enqueueReplaceState: function(e, n, t) {
      e = e._reactInternals;
      var a = Rn(), i = Lt(a);
      i.tag = 1, i.payload = n, t != null && (i.callback = t), n = qt(e, i, a), n !== null && (kn(n, e, a), Xi(n, e, a));
    },
    enqueueForceUpdate: function(e, n) {
      e = e._reactInternals;
      var t = Rn(), a = Lt(t);
      a.tag = 2, n != null && (a.callback = n), n = qt(e, a, t), n !== null && (kn(n, e, t), Xi(n, e, t));
    }
  };
  function Vh(e, n, t, a, i, o, c) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, o, c) : n.prototype && n.prototype.isPureReactComponent ? !$i(t, a) || !$i(i, o) : !0;
  }
  function Zh(e, n, t, a) {
    e = n.state, typeof n.componentWillReceiveProps == "function" && n.componentWillReceiveProps(t, a), typeof n.UNSAFE_componentWillReceiveProps == "function" && n.UNSAFE_componentWillReceiveProps(t, a), n.state !== e && Kl.enqueueReplaceState(n, n.state, null);
  }
  function Sa(e, n) {
    var t = n;
    if ("ref" in n) {
      t = {};
      for (var a in n)
        a !== "ref" && (t[a] = n[a]);
    }
    if (e = e.defaultProps) {
      t === n && (t = Q({}, t));
      for (var i in e)
        t[i] === void 0 && (t[i] = e[i]);
    }
    return t;
  }
  function Xh(e) {
    Fs(e);
  }
  function Ih(e) {
    console.error(e);
  }
  function Fh(e) {
    Fs(e);
  }
  function Co(e, n) {
    try {
      var t = e.onUncaughtError;
      t(n.value, { componentStack: n.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Jh(e, n, t) {
    try {
      var a = e.onCaughtError;
      a(t.value, {
        componentStack: t.stack,
        errorBoundary: n.tag === 1 ? n.stateNode : null
      });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function Ql(e, n, t) {
    return t = Lt(t), t.tag = 3, t.payload = { element: null }, t.callback = function() {
      Co(e, n);
    }, t;
  }
  function Wh(e) {
    return e = Lt(e), e.tag = 3, e;
  }
  function ef(e, n, t, a) {
    var i = t.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var o = a.value;
      e.payload = function() {
        return i(o);
      }, e.callback = function() {
        Jh(n, t, a);
      };
    }
    var c = t.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (e.callback = function() {
      Jh(n, t, a), typeof i != "function" && (Vt === null ? Vt = /* @__PURE__ */ new Set([this]) : Vt.add(this));
      var h = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: h !== null ? h : ""
      });
    });
  }
  function h2(e, n, t, a, i) {
    if (t.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (n = t.alternate, n !== null && ga(
        n,
        t,
        i,
        !0
      ), t = an.current, t !== null) {
        switch (t.tag) {
          case 31:
          case 13:
          case 19:
            return cn === null ? Po() : t.alternate === null && $e === 0 && ($e = 3), t.flags &= -257, t.flags |= 65536, t.lanes = i, a === uo ? t.flags |= 16384 : (n = t.updateQueue, n === null ? t.updateQueue = /* @__PURE__ */ new Set([a]) : n.add(a), Nc(e, a, i)), !1;
          case 22:
            return t.flags |= 65536, a === uo ? t.flags |= 16384 : (n = t.updateQueue, n === null ? (n = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, t.updateQueue = n) : (t = n.retryQueue, t === null ? n.retryQueue = /* @__PURE__ */ new Set([a]) : t.add(a)), Nc(e, a, i)), !1;
        }
        throw Error(u(435, t.tag));
      }
      return Nc(e, a, i), Po(), !1;
    }
    if (re)
      return n = an.current, n !== null ? ((n.flags & 65536) === 0 && (n.flags |= 256), n.flags |= 65536, n.lanes = i, a !== dl && (e = Error(u(422), { cause: a }), Ki(Mn(e, t)))) : (a !== dl && (n = Error(u(423), {
        cause: a
      }), Ki(
        Mn(n, t)
      )), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, a = Mn(a, t), i = Ql(
        e.stateNode,
        a,
        i
      ), xl(e, i), $e !== 4 && ($e = 2)), !1;
    var o = Error(u(520), { cause: a });
    if (o = Mn(o, t), cs === null ? cs = [o] : cs.push(o), $e !== 4 && ($e = 2), n === null) return !0;
    a = Mn(a, t), t = n;
    do {
      switch (t.tag) {
        case 3:
          return t.flags |= 65536, e = i & -i, t.lanes |= e, e = Ql(t.stateNode, a, e), xl(t, e), !1;
        case 1:
          if (n = t.type, o = t.stateNode, (t.flags & 128) === 0 && (typeof n.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (Vt === null || !Vt.has(o))))
            return t.flags |= 65536, i &= -i, t.lanes |= i, i = Wh(i), ef(
              i,
              e,
              t,
              a
            ), xl(t, i), !1;
          break;
        case 22:
          if (t.memoizedState !== null)
            return t.flags |= 65536, !1;
      }
      t = t.return;
    } while (t !== null);
    return !1;
  }
  var Pl = Error(u(461)), Pe = !1;
  function Ze(e, n, t, a) {
    n.child = e === null ? ih(n, null, t, a) : xa(
      n,
      e.child,
      t,
      a
    );
  }
  function nf(e, n, t, a, i) {
    t = t.render;
    var o = n.ref;
    if ("ref" in a) {
      var c = {};
      for (var h in a)
        h !== "ref" && (c[h] = a[h]);
    } else c = a;
    return ma(n), a = Tl(
      e,
      n,
      t,
      c,
      o,
      i
    ), h = Nl(), e !== null && !Pe ? (Rl(e, n, i), wt(e, n, i)) : (re && h && ao(n), n.flags |= 1, Ze(e, n, a, i), n.child);
  }
  function tf(e, n, t, a, i) {
    if (e === null) {
      var o = t.type;
      return typeof o == "function" && !rl(o) && o.defaultProps === void 0 && t.compare === null ? (n.tag = 15, n.type = o, af(
        e,
        n,
        o,
        a,
        i
      )) : (e = no(
        t.type,
        null,
        a,
        n,
        n.mode,
        i
      ), e.ref = n.ref, e.return = n, n.child = e);
    }
    if (o = e.child, !ec(e, i)) {
      var c = o.memoizedProps;
      if (t = t.compare, t = t !== null ? t : $i, t(c, a) && e.ref === n.ref)
        return wt(e, n, i);
    }
    return n.flags |= 1, e = mt(o, a), e.ref = n.ref, e.return = n, n.child = e;
  }
  function af(e, n, t, a, i) {
    if (e !== null) {
      var o = e.memoizedProps;
      if ($i(o, a) && e.ref === n.ref)
        if (Pe = !1, n.pendingProps = a = o, ec(e, i))
          (e.flags & 131072) !== 0 && (Pe = !0);
        else
          return n.lanes = e.lanes, wt(e, n, i);
    }
    return Vl(
      e,
      n,
      t,
      a,
      i
    );
  }
  function sf(e, n, t, a) {
    var i = a.children, o = e !== null ? e.memoizedState : null;
    if (e === null && n.stateNode === null && (n.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((n.flags & 128) !== 0) {
        if (o = o !== null ? o.baseLanes | t : t, e !== null) {
          for (a = n.child = e.child, i = 0; a !== null; )
            i = i | a.lanes | a.childLanes, a = a.sibling;
          a = i & ~o;
        } else a = 0, n.child = null;
        return of(
          e,
          n,
          o,
          t,
          a
        );
      }
      if ((t & 536870912) !== 0)
        n.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && lo(
          n,
          o !== null ? o.cachePool : null
        ), o !== null ? rh(n, o) : Sl(), lh(n);
      else
        return a = n.lanes = 536870912, of(
          e,
          n,
          o !== null ? o.baseLanes | t : t,
          t,
          a
        );
    } else
      o !== null ? (lo(n, o.cachePool), rh(n, o), Yt(), n.memoizedState = null) : (e !== null && lo(n, null), Sl(), Yt());
    return Ze(e, n, i, t), n.child;
  }
  function ts(e, n) {
    return e !== null && e.tag === 22 || n.stateNode !== null || (n.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.sibling;
  }
  function of(e, n, t, a, i) {
    var o = vl();
    return o = o === null ? null : { parent: Ke._currentValue, pool: o }, n.memoizedState = {
      baseLanes: t,
      cachePool: o
    }, e !== null && lo(n, null), Sl(), lh(n), e !== null && ga(e, n, a, !0), n.childLanes = i, null;
  }
  function zo(e, n) {
    return n = Ao(
      { mode: n.mode, children: n.children },
      e.mode
    ), n.ref = e.ref, e.child = n, n.return = e, n;
  }
  function rf(e, n, t) {
    return xa(n, e.child, null, t), e = zo(n, n.pendingProps), e.flags |= 2, zn(n), n.memoizedState = null, e;
  }
  function f2(e, n, t) {
    var a = n.pendingProps, i = (n.flags & 128) !== 0;
    if (n.flags &= -129, e === null) {
      if (re) {
        if (a.mode === "hidden")
          return e = zo(n, a), n.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, ts(null, e);
        if (Cl(n), (e = Oe) ? (e = _p(
          e,
          Un
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (n.memoizedState = {
          dehydrated: e,
          treeContext: Dt !== null ? { id: Wn, overflow: et } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, t = Gd(e), t.return = n, n.child = t, Fe = n, Oe = null)) : e = null, e === null) throw Mt(n);
        return n.lanes = 536870912, null;
      }
      return zo(n, a);
    }
    var o = e.memoizedState;
    if (o !== null) {
      var c = o.dehydrated;
      if (Cl(n), i)
        if (n.flags & 256)
          n.flags &= -257, n = rf(
            e,
            n,
            t
          );
        else if (n.memoizedState !== null)
          n.child = e.child, n.flags |= 128, n = null;
        else throw Error(u(558));
      else if (Pe || ga(e, n, t, !1), i = (t & e.childLanes) !== 0, Pe || i) {
        if (Ht.current === null) {
          if (a = Ee, a !== null && (c = Pu(a, t), c !== 0 && c !== o.retryLane))
            throw o.retryLane = c, da(e, c), kn(a, e, c), Pl;
          Po();
        }
        n = rf(
          e,
          n,
          t
        );
      } else
        e = o.treeContext, Oe = qn(c.nextSibling), Fe = n, re = !0, _t = null, Un = !1, e !== null && Pd(n, e), n = zo(n, a), n.flags |= 134221824;
      return n;
    }
    return e = mt(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = n.ref, n.child = e, e.return = n, e;
  }
  function oi(e, n) {
    var t = n.ref;
    if (t === null)
      e !== null && e.ref !== null && (n.flags |= 4194816);
    else {
      if (typeof t != "function" && typeof t != "object")
        throw Error(u(284));
      (e === null || e.ref !== t) && (n.flags |= 4194816);
    }
  }
  function Vl(e, n, t, a, i) {
    return ma(n), t = Tl(
      e,
      n,
      t,
      a,
      void 0,
      i
    ), a = Nl(), e !== null && !Pe ? (Rl(e, n, i), wt(e, n, i)) : (re && a && ao(n), n.flags |= 1, Ze(e, n, t, i), n.child);
  }
  function lf(e, n, t, a, i, o) {
    return ma(n), n.updateQueue = null, t = uh(
      n,
      a,
      t,
      i
    ), ch(e), a = Nl(), e !== null && !Pe ? (Rl(e, n, o), wt(e, n, o)) : (re && a && ao(n), n.flags |= 1, Ze(e, n, t, o), n.child);
  }
  function cf(e, n, t, a, i) {
    if (ma(n), n.stateNode === null) {
      var o = Ia, c = t.contextType;
      typeof c == "object" && c !== null && (o = tn(c)), o = new t(a, o), n.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = Kl, n.stateNode = o, o._reactInternals = n, o = n.stateNode, o.props = a, o.state = n.memoizedState, o.refs = {}, bl(n), c = t.contextType, o.context = typeof c == "object" && c !== null ? tn(c) : Ia, o.state = n.memoizedState, c = t.getDerivedStateFromProps, typeof c == "function" && (Gl(
        n,
        t,
        c,
        a
      ), o.state = n.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (c = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), c !== o.state && Kl.enqueueReplaceState(o, o.state, null), Fi(n, a, o, i), Ii(), o.state = n.memoizedState), typeof o.componentDidMount == "function" && (n.flags |= 4194308), a = !0;
    } else if (e === null) {
      o = n.stateNode;
      var h = n.memoizedProps, g = Sa(t, h);
      o.props = g;
      var z = o.context, R = t.contextType;
      c = Ia, typeof R == "object" && R !== null && (c = tn(R));
      var D = t.getDerivedStateFromProps;
      R = typeof D == "function" || typeof o.getSnapshotBeforeUpdate == "function", h = n.pendingProps !== h, R || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (h || z !== c) && Zh(
        n,
        o,
        a,
        c
      ), Ut = !1;
      var j = n.memoizedState;
      o.state = j, Fi(n, a, o, i), Ii(), z = n.memoizedState, h || j !== z || Ut ? (typeof D == "function" && (Gl(
        n,
        t,
        D,
        a
      ), z = n.memoizedState), (g = Ut || Vh(
        n,
        t,
        g,
        a,
        j,
        z,
        c
      )) ? (R || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (n.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (n.flags |= 4194308), n.memoizedProps = a, n.memoizedState = z), o.props = a, o.state = z, o.context = c, a = g) : (typeof o.componentDidMount == "function" && (n.flags |= 4194308), a = !1);
    } else {
      o = n.stateNode, kl(e, n), c = n.memoizedProps, R = Sa(t, c), o.props = R, D = n.pendingProps, j = o.context, z = t.contextType, g = Ia, typeof z == "object" && z !== null && (g = tn(z)), h = t.getDerivedStateFromProps, (z = typeof h == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (c !== D || j !== g) && Zh(
        n,
        o,
        a,
        g
      ), Ut = !1, j = n.memoizedState, o.state = j, Fi(n, a, o, i), Ii();
      var N = n.memoizedState;
      c !== D || j !== N || Ut || e !== null && e.dependencies !== null && oo(e.dependencies) ? (typeof h == "function" && (Gl(
        n,
        t,
        h,
        a
      ), N = n.memoizedState), (R = Ut || Vh(
        n,
        t,
        R,
        a,
        j,
        N,
        g
      ) || e !== null && e.dependencies !== null && oo(e.dependencies)) ? (z || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(a, N, g), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(
        a,
        N,
        g
      )), typeof o.componentDidUpdate == "function" && (n.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (n.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || c === e.memoizedProps && j === e.memoizedState || (n.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && j === e.memoizedState || (n.flags |= 1024), n.memoizedProps = a, n.memoizedState = N), o.props = a, o.state = N, o.context = g, a = R) : (typeof o.componentDidUpdate != "function" || c === e.memoizedProps && j === e.memoizedState || (n.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && j === e.memoizedState || (n.flags |= 1024), a = !1);
    }
    return o = a, oi(e, n), a = (n.flags & 128) !== 0, o || a ? (o = n.stateNode, t = a && typeof t.getDerivedStateFromError != "function" ? null : o.render(), n.flags |= 1, e !== null && a ? (n.child = xa(
      n,
      e.child,
      null,
      i
    ), n.child = xa(
      n,
      null,
      t,
      i
    )) : Ze(e, n, t, i), n.memoizedState = o.state, e = n.child) : e = wt(
      e,
      n,
      i
    ), e;
  }
  function uf(e, n, t, a) {
    return fa(), n.flags |= 256, Ze(e, n, t, a), n.child;
  }
  var Zl = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Xl(e) {
    return { baseLanes: e, cachePool: Jd() };
  }
  function Il(e, n, t) {
    return e = e !== null ? e.childLanes & ~t : 0, n && (e |= Nn), e;
  }
  function df(e, n, t) {
    var a = n.pendingProps, i = !1, o = (n.flags & 128) !== 0, c;
    if ((c = o) || (c = e !== null && e.memoizedState === null ? !1 : (sn.current & 2) !== 0), c && (i = !0, n.flags &= -129), c = (n.flags & 32) !== 0, n.flags &= -33, e === null) {
      if (re) {
        if (i ? $t(n) : Yt(), (e = Oe) ? (e = _p(
          e,
          Un
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (n.memoizedState = {
          dehydrated: e,
          treeContext: Dt !== null ? { id: Wn, overflow: et } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, t = Gd(e), t.return = n, n.child = t, Fe = n, Oe = null)) : e = null, e === null) throw Mt(n);
        return Xc(e) ? n.lanes = 32 : n.lanes = 536870912, null;
      }
      return o = a.children, a = a.fallback, i ? (Yt(), i = n.mode, o = Ao(
        { mode: "hidden", children: o },
        i
      ), a = ha(
        a,
        i,
        t,
        null
      ), o.return = n, a.return = n, o.sibling = a, n.child = o, a = n.child, a.memoizedState = Xl(t), a.childLanes = Il(
        e,
        c,
        t
      ), n.memoizedState = Zl, ts(null, a)) : ($t(n), Fl(n, o));
    }
    var h = e.memoizedState;
    if (h !== null) {
      var g = h.dehydrated;
      if (g !== null)
        return p2(
          e,
          n,
          o,
          c,
          a,
          g,
          h,
          t
        );
    }
    return i ? (Yt(), i = a.fallback, o = n.mode, h = e.child, g = h.sibling, a = mt(h, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = h.subtreeFlags & 1206910976, g !== null ? i = mt(g, i) : (i = ha(
      i,
      o,
      t,
      null
    ), i.flags |= 2), i.return = n, a.return = n, a.sibling = i, n.child = a, ts(null, a), a = n.child, i = e.child.memoizedState, i === null ? i = Xl(t) : (o = i.cachePool, o !== null ? (h = Ke._currentValue, o = o.parent !== h ? { parent: h, pool: h } : o) : o = Jd(), i = {
      baseLanes: i.baseLanes | t,
      cachePool: o
    }), a.memoizedState = i, a.childLanes = Il(
      e,
      c,
      t
    ), n.memoizedState = Zl, ts(e.child, a)) : ($t(n), t = e.child, e = t.sibling, t = mt(t, {
      mode: "visible",
      children: a.children
    }), t.return = n, t.sibling = null, e !== null && (c = n.deletions, c === null ? (n.deletions = [e], n.flags |= 16) : c.push(e)), n.child = t, n.memoizedState = null, t);
  }
  function Fl(e, n) {
    return n = Ao(
      { mode: "visible", children: n },
      e.mode
    ), n.return = e, e.child = n;
  }
  function Ao(e, n) {
    return e = mn(22, e, null, n), e.lanes = 0, e;
  }
  function To(e, n, t) {
    return xa(n, e.child, null, t), e = Fl(
      n,
      n.pendingProps.children
    ), e.flags |= 2, n.memoizedState = null, e;
  }
  function p2(e, n, t, a, i, o, c, h) {
    if (t)
      return n.flags & 256 ? ($t(n), n.flags &= -257, To(
        e,
        n,
        h
      )) : n.memoizedState !== null ? (Yt(), n.child = e.child, n.flags |= 128, null) : (Yt(), o = i.fallback, c = n.mode, i = Ao(
        { mode: "visible", children: i.children },
        c
      ), o = ha(
        o,
        c,
        h,
        null
      ), o.flags |= 2, i.return = n, o.return = n, i.sibling = o, n.child = i, xa(n, e.child, null, h), i = n.child, i.memoizedState = Xl(h), i.childLanes = Il(
        e,
        a,
        h
      ), n.memoizedState = Zl, ts(null, i));
    if ($t(n), Xc(o)) {
      if (a = o.nextSibling && o.nextSibling.dataset, a) var g = a.dgst;
      return a = g, a !== "" && (i = Error(u(419)), i.stack = "", i.digest = a, Ki({ value: i, source: null, stack: null })), To(
        e,
        n,
        h
      );
    }
    if (Pe || ga(e, n, h, !1), a = (h & e.childLanes) !== 0, Pe || a) {
      if (Ht.current !== null)
        return To(
          e,
          n,
          h
        );
      if (a = Ee, a !== null && (i = Pu(
        a,
        h
      ), i !== 0 && i !== c.retryLane))
        throw c.retryLane = i, da(e, i), kn(a, e, i), Pl;
      return Zc(o) || Po(), To(
        e,
        n,
        h
      );
    }
    return Zc(o) ? (n.flags |= 192, n.child = e.child, null) : (e = c.treeContext, Oe = qn(o.nextSibling), Fe = n, re = !0, _t = null, Un = !1, e !== null && Pd(n, e), n = Fl(
      n,
      i.children
    ), n.flags |= 134221824, n);
  }
  function hf(e, n, t) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n), so(e.return, n, t);
  }
  function ff(e) {
    for (var n = null; e !== null; ) {
      var t = e.alternate;
      t !== null && go(t) === null && (n = e), e = e.sibling;
    }
    return n;
  }
  function No(e, n, t, a, i, o) {
    var c = e.memoizedState;
    c === null ? e.memoizedState = {
      isBackwards: n,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: t,
      tailMode: i,
      treeForkCount: o
    } : (c.isBackwards = n, c.rendering = null, c.renderingStartTime = 0, c.last = a, c.tail = t, c.tailMode = i, c.treeForkCount = o);
  }
  function Jl(e) {
    var n = e.child;
    for (e.child = null; n !== null; ) {
      var t = n.sibling;
      n.sibling = e.child, e.child = n, n = t;
    }
  }
  function Wl(e, n, t) {
    var a = n.pendingProps, i = a.revealOrder, o = a.tail;
    a = a.children;
    var c = sn.current;
    if (n.flags & 128)
      return Ji(n, c), null;
    var h = (c & 2) !== 0;
    if (h ? (c = c & 1 | 2, n.flags |= 128) : c &= 1, Ji(n, c), i === "backwards" && e !== null ? (Jl(e), Ze(e, n, a, t), Jl(e)) : Ze(e, n, a, t), a = re ? Gi : 0, !h && e !== null && (e.flags & 128) !== 0)
      e: for (e = n.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && hf(e, t, n);
        else if (e.tag === 19)
          hf(e, t, n);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === n) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === n)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (i) {
      case "backwards":
        t = ff(n.child), t === null ? (i = n.child, n.child = null) : (i = t.sibling, t.sibling = null, Jl(n)), No(
          n,
          !0,
          i,
          null,
          o,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (t = null, i = n.child, n.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && go(e) === null) {
            n.child = i;
            break;
          }
          e = i.sibling, i.sibling = t, t = i, i = e;
        }
        No(
          n,
          !0,
          t,
          null,
          o,
          a
        );
        break;
      case "together":
        No(
          n,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        n.memoizedState = null;
        break;
      default:
        t = ff(n.child), t === null ? (i = n.child, n.child = null) : (i = t.sibling, t.sibling = null), No(
          n,
          !1,
          i,
          t,
          o,
          a
        );
    }
    return n.child;
  }
  function pf(e, n, t) {
    var a = n.pendingProps;
    return Ot(n, n.type, a.value), Ze(e, n, a.children, t), n.child;
  }
  function wt(e, n, t) {
    if (e !== null && (n.dependencies = e.dependencies), Pt |= n.lanes, (t & n.childLanes) === 0)
      if (e !== null) {
        if (ga(
          e,
          n,
          t,
          !1
        ), (t & n.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && n.child !== e.child)
      throw Error(u(153));
    if (n.child !== null) {
      for (e = n.child, t = mt(e, e.pendingProps), n.child = t, t.return = n; e.sibling !== null; )
        e = e.sibling, t = t.sibling = mt(e, e.pendingProps), t.return = n;
      t.sibling = null;
    }
    return n.child;
  }
  function ec(e, n) {
    return (e.lanes & n) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && oo(e)));
  }
  function g2(e, n, t) {
    switch (n.tag) {
      case 3:
        _s(n, n.stateNode.containerInfo), Ot(n, Ke, e.memoizedState.cache), fa();
        break;
      case 27:
      case 5:
        Ar(n);
        break;
      case 4:
        _s(n, n.stateNode.containerInfo);
        break;
      case 10:
        Ot(
          n,
          n.type,
          n.memoizedProps.value
        );
        break;
      case 31:
        if (n.memoizedState !== null)
          return n.flags |= 128, Cl(n), null;
        break;
      case 13:
        var a = n.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return $t(n), n.flags |= 128, null;
          a = ga(
            e,
            n,
            t,
            !1
          );
          var i = n.child.childLanes;
          return a || (t & i) !== 0 ? df(e, n, t) : ($t(n), e = wt(
            e,
            n,
            t
          ), e !== null ? e.sibling : null);
        }
        $t(n);
        break;
      case 19:
        if (n.flags & 128)
          return Wl(
            e,
            n,
            t
          );
        if (i = (e.flags & 128) !== 0, a = (t & n.childLanes) !== 0, a || (ga(
          e,
          n,
          t,
          !1
        ), a = (t & n.childLanes) !== 0), i) {
          if (a)
            return Wl(
              e,
              n,
              t
            );
          n.flags |= 128;
        }
        if (i = n.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Ji(n, sn.current), a) break;
        return null;
      case 22:
        return n.lanes = 0, sf(
          e,
          n,
          t,
          n.pendingProps
        );
      case 24:
        Ot(n, Ke, e.memoizedState.cache);
    }
    return wt(e, n, t);
  }
  function gf(e, n, t) {
    if (e !== null)
      if (e.memoizedProps !== n.pendingProps)
        Pe = !0;
      else {
        if (!ec(e, t) && (n.flags & 128) === 0)
          return Pe = !1, g2(
            e,
            n,
            t
          );
        Pe = (e.flags & 131072) !== 0;
      }
    else
      Pe = !1, re && (n.flags & 1048576) !== 0 && Qd(n, Gi, n.index);
    switch (n.lanes = 0, n.tag) {
      case 16:
        e: {
          var a = n.pendingProps;
          if (e = ba(n.elementType), n.type = e, typeof e == "function")
            rl(e) ? (a = Sa(e, a), n.tag = 1, n = cf(
              null,
              n,
              e,
              a,
              t
            )) : (n.tag = 0, n = Vl(
              null,
              n,
              e,
              a,
              t
            ));
          else {
            if (e != null) {
              var i = e.$$typeof;
              if (i === q) {
                n.tag = 11, n = nf(
                  null,
                  n,
                  e,
                  a,
                  t
                );
                break e;
              } else if (i === ke) {
                n.tag = 14, n = tf(
                  null,
                  n,
                  e,
                  a,
                  t
                );
                break e;
              } else if (i === Z) {
                n.tag = 10, n.type = e, n = pf(
                  null,
                  n,
                  t
                );
                break e;
              }
            }
            throw n = le(e) || e, Error(u(306, n, ""));
          }
        }
        return n;
      case 0:
        return Vl(
          e,
          n,
          n.type,
          n.pendingProps,
          t
        );
      case 1:
        return a = n.type, i = Sa(
          a,
          n.pendingProps
        ), cf(
          e,
          n,
          a,
          i,
          t
        );
      case 3:
        e: {
          if (_s(
            n,
            n.stateNode.containerInfo
          ), e === null) throw Error(u(387));
          a = n.pendingProps;
          var o = n.memoizedState;
          i = o.element, kl(e, n), Fi(n, a, null, t);
          var c = n.memoizedState;
          if (a = c.cache, Ot(n, Ke, a), a !== o.cache && pl(
            n,
            [Ke],
            t,
            !0
          ), Ii(), a = c.element, o.isDehydrated)
            if (o = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, n.updateQueue.baseState = o, n.memoizedState = o, n.flags & 256) {
              n = uf(
                e,
                n,
                a,
                t
              );
              break e;
            } else if (a !== i) {
              i = Mn(
                Error(u(424)),
                n
              ), Ki(i), n = uf(
                e,
                n,
                a,
                t
              );
              break e;
            } else {
              switch (e = n.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (Oe = qn(e.firstChild), Fe = n, re = !0, _t = null, Un = !0, t = ih(
                n,
                null,
                a,
                t
              ), n.child = t; t; )
                t.flags = t.flags & -3 | 134221824, t = t.sibling;
            }
          else {
            if (fa(), a === i) {
              n = wt(
                e,
                n,
                t
              );
              break e;
            }
            Ze(e, n, a, t);
          }
          n = n.child;
        }
        return n;
      case 26:
        return oi(e, n), e === null ? (t = Hp(
          n.type,
          null,
          n.pendingProps,
          null
        )) ? n.memoizedState = t : re || (n.stateNode = bp(
          n.type,
          n.pendingProps,
          At.current,
          n
        )) : n.memoizedState = Hp(
          n.type,
          e.memoizedProps,
          n.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Ar(n), e === null && re && (a = n.stateNode = Bp(
          n.type,
          n.pendingProps,
          At.current
        ), Fe = n, Un = !0, i = Oe, It(n.type) ? (Ic = i, Oe = qn(a.firstChild)) : Oe = i), Ze(
          e,
          n,
          n.pendingProps.children,
          t
        ), oi(e, n), e === null && (n.flags |= 4194304), n.child;
      case 5:
        return e === null && re && ((i = a = Oe) && (a = cj(
          a,
          n.type,
          n.pendingProps,
          Un
        ), a !== null ? (n.stateNode = a, Fe = n, Oe = qn(a.firstChild), Un = !1, i = !0) : i = !1), i || Mt(n)), Ar(n), i = n.type, o = n.pendingProps, c = e !== null ? e.memoizedProps : null, a = o.children, $c(i, o) ? a = null : c !== null && $c(i, c) && (n.flags |= 32), n.memoizedState !== null && (i = Tl(
          e,
          n,
          i2,
          null,
          null,
          t
        ), ji._currentValue = i), oi(e, n), Ze(e, n, a, t), n.child;
      case 6:
        return e === null && re && ((e = t = Oe) && (t = uj(
          t,
          n.pendingProps,
          Un
        ), t !== null ? (n.stateNode = t, Fe = n, Oe = null, e = !0) : e = !1), e || Mt(n)), null;
      case 13:
        return df(e, n, t);
      case 4:
        return _s(
          n,
          n.stateNode.containerInfo
        ), a = n.pendingProps, e === null ? n.child = xa(
          n,
          null,
          a,
          t
        ) : Ze(e, n, a, t), n.child;
      case 11:
        return nf(
          e,
          n,
          n.type,
          n.pendingProps,
          t
        );
      case 7:
        return a = n.pendingProps, oi(e, n), Ze(e, n, a, t), n.child;
      case 8:
        return Ze(
          e,
          n,
          n.pendingProps.children,
          t
        ), n.child;
      case 12:
        return Ze(
          e,
          n,
          n.pendingProps.children,
          t
        ), n.child;
      case 10:
        return pf(e, n, t);
      case 9:
        return i = n.type._context, a = n.pendingProps.children, ma(n), i = tn(i), a = a(i), n.flags |= 1, Ze(e, n, a, t), n.child;
      case 14:
        return tf(
          e,
          n,
          n.type,
          n.pendingProps,
          t
        );
      case 15:
        return af(
          e,
          n,
          n.type,
          n.pendingProps,
          t
        );
      case 19:
        return Wl(e, n, t);
      case 31:
        return f2(e, n, t);
      case 22:
        return sf(
          e,
          n,
          t,
          n.pendingProps
        );
      case 24:
        return ma(n), a = tn(Ke), e === null ? (i = vl(), i === null && (i = Ee, o = gl(), i.pooledCache = o, o.refCount++, o !== null && (i.pooledCacheLanes |= t), i = o), n.memoizedState = { parent: a, cache: i }, bl(n), Ot(n, Ke, i)) : ((e.lanes & t) !== 0 && (kl(e, n), Fi(n, null, null, t), Ii()), i = e.memoizedState, o = n.memoizedState, i.parent !== a ? (i = { parent: a, cache: a }, n.memoizedState = i, n.lanes === 0 && (n.memoizedState = n.updateQueue.baseState = i), Ot(n, Ke, a)) : (a = o.cache, Ot(n, Ke, a), a !== i.cache && pl(
          n,
          [Ke],
          t,
          !0
        ))), Ze(
          e,
          n,
          n.pendingProps.children,
          t
        ), n.child;
      case 30:
        return n.stateNode === null && (n.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = n.pendingProps, a.name != null && a.name !== "auto" ? n.flags |= e === null ? 18882560 : 18874368 : re && ao(n), e !== null && e.memoizedProps.name !== a.name ? n.flags |= 4194816 : oi(e, n), Ze(e, n, a.children, t), n.child;
      case 29:
        throw n.pendingProps;
    }
    throw Error(u(156, n.tag));
  }
  function St(e) {
    e.flags |= 4;
  }
  function nc(e, n, t, a, i) {
    var o;
    if ((o = (e.mode & 32) !== 0) && (o = t === null ? Kp(n, a) : Kp(n, a) && (a.src !== t.src || a.srcSet !== t.srcSet)), o) {
      if (e.flags |= 16777216, (i & 335544128) === i)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (If()) e.flags |= 8192;
        else
          throw ka = uo, yl;
    } else e.flags &= -16777217;
  }
  function mf(e, n) {
    if (n.type !== "stylesheet" || (n.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Qp(n))
      if (If()) e.flags |= 8192;
      else
        throw ka = uo, yl;
  }
  function Ro(e, n) {
    n !== null && (e.flags |= 4), e.flags & 16384 && (n = e.tag !== 22 ? Gu() : 536870912, e.lanes |= n, di |= n);
  }
  function as(e, n) {
    if (!re)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var t = e.tail, a = null; t !== null; )
            t.alternate !== null && (a = t), t = t.sibling;
          a === null ? n || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (n = e.tail, t = null; n !== null; )
            n.alternate !== null && (t = n), n = n.sibling;
          t === null ? e.tail = null : t.sibling = null;
      }
  }
  function Be(e) {
    var n = e.alternate !== null && e.alternate.child === e.child, t = 0, a = 0;
    if (n)
      for (var i = e.child; i !== null; )
        t |= i.lanes | i.childLanes, a |= i.subtreeFlags & 1206910976, a |= i.flags & 1206910976, i.return = e, i = i.sibling;
    else
      for (i = e.child; i !== null; )
        t |= i.lanes | i.childLanes, a |= i.subtreeFlags, a |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= a, e.childLanes = t, n;
  }
  function m2(e, n, t) {
    var a = n.pendingProps;
    switch (ul(n), n.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Be(n), null;
      case 1:
        return Be(n), null;
      case 3:
        return t = n.stateNode, a = null, e !== null && (a = e.memoizedState.cache), n.memoizedState.cache !== a && (n.flags |= 2048), bt(Ke), Ua(), t.pendingContext && (t.context = t.pendingContext, t.pendingContext = null), (e === null || e.child === null) && (Wa(n) ? St(n) : e === null || e.memoizedState.isDehydrated && (n.flags & 256) === 0 || (n.flags |= 1024, hl())), Be(n), null;
      case 26:
        var i = n.type, o = n.memoizedState;
        return e === null ? (St(n), o !== null ? (Be(n), mf(n, o)) : (Be(n), nc(
          n,
          i,
          null,
          a,
          t
        ))) : o ? o !== e.memoizedState ? (St(n), Be(n), mf(n, o)) : (Be(n), n.flags &= -16777217) : (e = e.memoizedProps, e !== a && St(n), Be(n), nc(
          n,
          i,
          e,
          a,
          t
        )), null;
      case 27:
        if (Ms(n), t = At.current, i = n.type, e !== null && n.stateNode != null)
          e.memoizedProps !== a && St(n);
        else {
          if (!a) {
            if (n.stateNode === null)
              throw Error(u(166));
            return Be(n), n.subtreeFlags &= -33554433, null;
          }
          e = Fn.current, Wa(n) ? Vd(n) : (e = Bp(i, a, t), n.stateNode = e, St(n));
        }
        return Be(n), n.subtreeFlags &= -33554433, null;
      case 5:
        if (Ms(n), i = n.type, e !== null && n.stateNode != null)
          e.memoizedProps !== a && St(n);
        else {
          if (!a) {
            if (n.stateNode === null)
              throw Error(u(166));
            return Be(n), n.subtreeFlags &= -33554433, null;
          }
          if (o = Fn.current, Wa(n))
            Vd(n);
          else {
            var c = ps(
              At.current
            );
            switch (o) {
              case 1:
                o = c.createElementNS(
                  "http://www.w3.org/2000/svg",
                  i
                );
                break;
              case 2:
                o = c.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  i
                );
                break;
              default:
                switch (i) {
                  case "svg":
                    o = c.createElementNS(
                      "http://www.w3.org/2000/svg",
                      i
                    );
                    break;
                  case "math":
                    o = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      i
                    );
                    break;
                  case "script":
                    o = c.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(
                      o.firstChild
                    );
                    break;
                  case "select":
                    o = typeof a.is == "string" ? c.createElement("select", {
                      is: a.is
                    }) : c.createElement("select"), a.multiple ? o.multiple = !0 : a.size && (o.size = a.size);
                    break;
                  default:
                    o = typeof a.is == "string" ? c.createElement(i, { is: a.is }) : c.createElement(i);
                }
            }
            o[nn] = n, o[gn] = a;
            e: for (c = n.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                o.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === n) break e;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === n)
                  break e;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            n.stateNode = o;
            e: switch (rn(o, i, a), i) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && St(n);
          }
        }
        return Be(n), n.subtreeFlags &= -33554433, nc(
          n,
          n.type,
          e === null ? null : e.memoizedProps,
          n.pendingProps,
          t
        ), null;
      case 6:
        if (e && n.stateNode != null)
          e.memoizedProps !== a && St(n);
        else {
          if (typeof a != "string" && n.stateNode === null)
            throw Error(u(166));
          if (e = At.current, Wa(n)) {
            if (e = n.stateNode, t = n.memoizedProps, a = null, i = Fe, i !== null)
              switch (i.tag) {
                case 27:
                case 5:
                  a = i.memoizedProps;
              }
            e[nn] = n, e = !!(e.nodeValue === t || a !== null && a.suppressHydrationWarning === !0 || gp(e.nodeValue, t)), e || Mt(n, !0);
          } else
            e = ps(e).createTextNode(
              a
            ), e[nn] = n, n.stateNode = e;
        }
        return Be(n), null;
      case 31:
        if (t = n.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Wa(n), t !== null) {
            if (e === null) {
              if (!a) throw Error(u(318));
              if (e = n.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(557));
              e[nn] = n;
            } else
              fa(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            Be(n), e = !1;
          } else
            t = hl(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = t), e = !0;
          if (!e)
            return n.flags & 256 ? (zn(n), n) : (zn(n), null);
          if ((n.flags & 128) !== 0)
            throw Error(u(558));
        }
        return Be(n), null;
      case 13:
        if (a = n.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (i = Wa(n), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(u(318));
              if (i = n.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(u(317));
              i[nn] = n;
            } else
              fa(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            Be(n), i = !1;
          } else
            i = hl(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return n.flags & 256 ? (zn(n), n) : (zn(n), null);
        }
        return zn(n), (n.flags & 128) !== 0 ? (n.lanes = t, n) : (t = a !== null, e = e !== null && e.memoizedState !== null, t && (a = n.child, i = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (i = a.alternate.memoizedState.cachePool.pool), o = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (o = a.memoizedState.cachePool.pool), o !== i && (a.flags |= 2048)), t !== e && t && (n.child.flags |= 8192), Ro(n, n.updateQueue), Be(n), null);
      case 4:
        return Ua(), e === null && Bc(n.stateNode.containerInfo), n.flags |= 67108864, Be(n), null;
      case 10:
        return bt(n.type), Be(n), null;
      case 19:
        if (zl(n), a = n.memoizedState, a === null) return Be(n), null;
        if (i = (n.flags & 128) !== 0, o = a.rendering, o === null)
          if (i) as(a, !1);
          else {
            if ($e !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = n.child; e !== null; ) {
                if (o = go(e), o !== null) {
                  for (n.flags |= 128, as(a, !1), e = o.updateQueue, n.updateQueue = e, Ro(n, e), n.subtreeFlags = 0, e = t, t = n.child; t !== null; )
                    Yd(t, e), t = t.sibling;
                  return Ji(
                    n,
                    sn.current & 1 | 2
                  ), re && vt(n, a.treeForkCount), n.child;
                }
                e = e.sibling;
              }
            a.tail !== null && xn() > Yo && (n.flags |= 128, i = !0, as(a, !1), n.lanes = 4194304);
          }
        else {
          if (!i)
            if (e = go(o), e !== null) {
              if (n.flags |= 128, i = !0, e = e.updateQueue, n.updateQueue = e, Ro(n, e), as(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !o.alternate && !re)
                return Be(n), null;
            } else
              2 * xn() - a.renderingStartTime > Yo && t !== 536870912 && (n.flags |= 128, i = !0, as(a, !1), n.lanes = 4194304);
          a.isBackwards ? (o.sibling = n.child, n.child = o) : (e = a.last, e !== null ? e.sibling = o : n.child = o, a.last = o);
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (t = e; t !== null; ) {
              if (t.alternate !== null) {
                t = !1;
                break e;
              }
              t = t.sibling;
            }
            t = !0;
          }
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = xn(), e.sibling = null, o = sn.current, o = i ? o & 1 | 2 : o & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !t || re ? Ji(n, o) : (t = o, Me(an, n), Me(sn, t), cn === null && (cn = n)), re && vt(n, a.treeForkCount), e;
        }
        return Be(n), null;
      case 22:
      case 23:
        return zn(n), jl(), a = n.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (n.flags |= 8192) : a && (n.flags |= 8192), a ? (t & 536870912) !== 0 && (n.flags & 128) === 0 && (Be(n), n.subtreeFlags & 6 && (n.flags |= 8192)) : Be(n), t = n.updateQueue, t !== null && Ro(n, t.retryQueue), t = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), a = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (a = n.memoizedState.cachePool.pool), a !== t && (n.flags |= 2048), e !== null && en(ya), null;
      case 24:
        return t = null, e !== null && (t = e.memoizedState.cache), n.memoizedState.cache !== t && (n.flags |= 2048), bt(Ke), Be(n), null;
      case 25:
        return null;
      case 30:
        return n.flags |= 33554432, Be(n), null;
    }
    throw Error(u(156, n.tag));
  }
  function v2(e, n) {
    switch (ul(n), n.tag) {
      case 1:
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 3:
        return bt(Ke), Ua(), e = n.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (n.flags = e & -65537 | 128, n) : null;
      case 26:
      case 27:
      case 5:
        return Ms(n), null;
      case 31:
        if (n.memoizedState !== null) {
          if (zn(n), n.alternate === null)
            throw Error(u(340));
          fa();
        }
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 13:
        if (zn(n), e = n.memoizedState, e !== null && e.dehydrated !== null) {
          if (n.alternate === null)
            throw Error(u(340));
          fa();
        }
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 19:
        return zl(n), e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, e = n.memoizedState, e !== null && (e.rendering = null, e.tail = null), n.flags |= 4, n) : null;
      case 4:
        return Ua(), null;
      case 10:
        return bt(n.type), null;
      case 22:
      case 23:
        return zn(n), jl(), e !== null && en(ya), e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 24:
        return bt(Ke), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function vf(e, n) {
    switch (ul(n), n.tag) {
      case 3:
        bt(Ke), Ua();
        break;
      case 26:
      case 27:
      case 5:
        Ms(n);
        break;
      case 4:
        Ua();
        break;
      case 31:
        n.memoizedState !== null && zn(n);
        break;
      case 13:
        zn(n);
        break;
      case 19:
        zl(n);
        break;
      case 10:
        bt(n.type);
        break;
      case 22:
      case 23:
        zn(n), jl(), e !== null && en(ya);
        break;
      case 24:
        bt(Ke);
    }
  }
  function is(e, n) {
    try {
      var t = n.updateQueue, a = t !== null ? t.lastEffect : null;
      if (a !== null) {
        var i = a.next;
        t = i;
        do {
          if ((t.tag & e) === e) {
            a = void 0;
            var o = t.create, c = t.inst;
            a = o(), c.destroy = a;
          }
          t = t.next;
        } while (t !== i);
      }
    } catch (h) {
      Ce(n, n.return, h);
    }
  }
  function Gt(e, n, t) {
    try {
      var a = n.updateQueue, i = a !== null ? a.lastEffect : null;
      if (i !== null) {
        var o = i.next;
        a = o;
        do {
          if ((a.tag & e) === e) {
            var c = a.inst, h = c.destroy;
            if (h !== void 0) {
              c.destroy = void 0, i = n;
              var g = t, z = h;
              try {
                z();
              } catch (R) {
                Ce(
                  i,
                  g,
                  R
                );
              }
            }
          }
          a = a.next;
        } while (a !== o);
      }
    } catch (R) {
      Ce(n, n.return, R);
    }
  }
  function yf(e) {
    var n = e.updateQueue;
    if (n !== null) {
      var t = e.stateNode;
      try {
        oh(n, t);
      } catch (a) {
        Ce(e, e.return, a);
      }
    }
  }
  function bf(e, n, t) {
    t.props = Sa(
      e.type,
      e.memoizedProps
    ), t.state = e.memoizedState;
    try {
      t.componentWillUnmount();
    } catch (a) {
      Ce(e, n, a);
    }
  }
  function nt(e, n) {
    try {
      var t = e.ref;
      if (t !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var i = e.stateNode, o = pt(e.memoizedProps, i);
            (i.ref === null || i.ref.name !== o) && (i.ref = zp(o)), a = i.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var c = new En(e);
              y(
                e.child,
                !1,
                rj,
                c,
                void 0,
                void 0
              ), e.stateNode = c;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof t == "function" ? e.refCleanup = t(a) : t.current = a;
      }
    } catch (h) {
      Ce(e, n, h);
    }
  }
  function on(e, n) {
    var t = e.ref, a = e.refCleanup;
    if (t !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (i) {
          Ce(e, n, i);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof t == "function")
        try {
          t(null);
        } catch (i) {
          Ce(e, n, i);
        }
      else t.current = null;
  }
  function Eo(e, n) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && n !== null)
      for (var t = 0; t < n.length; t++)
        Dp(
          e.stateNode,
          n[t]
        );
  }
  function kf(e) {
    for (var n = e.return; n !== null && (ac(n) && Dp(e.stateNode, n.stateNode), !tc(n)); )
      n = n.return;
  }
  function ss(e) {
    for (var n = e.return; n !== null && (ac(n) && lj(e.stateNode, n.stateNode), !tc(n)); )
      n = n.return;
  }
  function tc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function ac(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function ic(e) {
    var n = e.type, t = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (n) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          t.autoFocus && a.focus();
          break e;
        case "img":
          t.src ? a.src = t.src : t.srcSet && (a.srcset = t.srcSet);
      }
    } catch (i) {
      Ce(e, e.return, i);
    }
  }
  function sc(e, n, t) {
    try {
      var a = e.stateNode;
      G2(a, e.type, t, n), a[gn] = n;
    } catch (i) {
      Ce(e, e.return, i);
    }
  }
  function xf(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && It(e.type) || e.tag === 4;
  }
  function oc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || xf(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && It(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function rc(e, n, t, a) {
    var i = e.tag;
    if (i === 5 || i === 6)
      i = e.stateNode, n ? (t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t).insertBefore(i, n) : (n = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, n.appendChild(i), t = t._reactRootContainer, t != null || n.onclick !== null || (n.onclick = Jn)), Eo(e, a), be = !0;
    else if (i !== 4 && (i === 27 && (Eo(e, a), a = null, It(e.type) && (t = e.stateNode, n = null)), e = e.child, e !== null))
      for (rc(
        e,
        n,
        t,
        a
      ), e = e.sibling; e !== null; )
        rc(
          e,
          n,
          t,
          a
        ), e = e.sibling;
  }
  function Do(e, n, t, a) {
    var i = e.tag;
    if (i === 5 || i === 6)
      i = e.stateNode, n ? t.insertBefore(i, n) : t.appendChild(i), Eo(e, a), be = !0;
    else if (i !== 4 && (i === 27 && (Eo(e, a), a = null, It(e.type) && (t = e.stateNode)), e = e.child, e !== null))
      for (Do(
        e,
        n,
        t,
        a
      ), e = e.sibling; e !== null; )
        Do(
          e,
          n,
          t,
          a
        ), e = e.sibling;
  }
  function wf(e) {
    var n = e.stateNode, t = e.memoizedProps;
    try {
      for (var a = e.type, i = n.attributes; i.length; )
        n.removeAttributeNode(i[0]);
      rn(n, a, t), n[nn] = e, n[gn] = t;
    } catch (o) {
      Ce(e, e.return, o);
    }
  }
  var _o = !1, An = null;
  function Sf(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (_o = !0);
  }
  var tt = null;
  function jf() {
    var e = tt;
    return tt = null, e;
  }
  var vn = 0;
  function ri(e, n, t, a, i) {
    return vn = 0, Cf(
      e.child,
      n,
      t,
      a,
      i
    );
  }
  function Cf(e, n, t, a, i) {
    for (var o = !1; e !== null; ) {
      if (e.tag === 5) {
        var c = e.stateNode;
        if (a !== null) {
          var h = Kc(c);
          a.push(h), h.view && (o = !0);
        } else
          o || Kc(c).view && (o = !0);
        _o = !0, jp(
          c,
          vn === 0 ? n : n + "_" + vn,
          t
        ), vn++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i || Cf(
        e.child,
        n,
        t,
        a,
        i
      ) && (o = !0));
      e = e.sibling;
    }
    return o;
  }
  function at(e, n) {
    for (; e !== null; )
      e.tag === 5 ? Cp(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || at(
        e.child,
        n
      )), e = e.sibling;
  }
  function Mo(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Mo(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var n = e.memoizedProps;
          if (n.name == null || n.name === "auto")
            throw Error(u(544));
          var t = n.name;
          n = gt(n.default, n.share), n !== "none" && (ri(
            e,
            t,
            n,
            null,
            !1
          ) || at(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function lc(e, n) {
    if (e.tag === 30) {
      var t = e.stateNode, a = e.memoizedProps, i = pt(a, t), o = gt(
        a.default,
        t.paired ? a.share : a.enter
      );
      o !== "none" ? ri(e, i, o, null, !1) ? (Mo(e), t.paired || n || gi(e, a.onEnter)) : at(e.child, !1) : Mo(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        lc(e, n), e = e.sibling;
    else Mo(e);
  }
  function cc(e) {
    if (An !== null && An.size !== 0) {
      var n = An;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var t = e.memoizedProps, a = t.name;
              if (a != null && a !== "auto") {
                var i = n.get(a);
                if (i !== void 0) {
                  var o = gt(
                    t.default,
                    t.share
                  );
                  if (o !== "none" && (ri(
                    e,
                    a,
                    o,
                    null,
                    !1
                  ) ? (o = e.stateNode, i.paired = o, o.paired = i, gi(e, t.onShare)) : at(e.child, !1)), n.delete(a), n.size === 0) break;
                }
              }
            }
            cc(e);
          }
          e = e.sibling;
        }
    }
  }
  function uc(e) {
    if (e.tag === 30) {
      var n = e.memoizedProps, t = pt(n, e.stateNode), a = An !== null ? An.get(t) : void 0, i = gt(
        n.default,
        a !== void 0 ? n.share : n.exit
      );
      i !== "none" && (ri(e, t, i, null, !1) ? a !== void 0 ? (i = e.stateNode, a.paired = i, i.paired = a, An.delete(t), gi(e, n.onShare)) : gi(e, n.onExit) : at(e.child, !1)), An !== null && cc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        uc(e), e = e.sibling;
    else
      An !== null && cc(e);
  }
  function zf(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, t = pt(n, e.stateNode);
        n = gt(n.default, n.update), e.flags &= -5, n !== "none" && ri(
          e,
          t,
          n,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && zf(e);
      e = e.sibling;
    }
  }
  function dc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var n = e.stateNode;
            n.paired !== null && (n.paired = null, at(e.child, !1));
          }
          dc(e);
        }
        e = e.sibling;
      }
  }
  function Oo(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, at(e.child, !1), dc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Oo(e), e = e.sibling;
    else dc(e);
  }
  function Af(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? at(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Af(e), e = e.sibling;
  }
  function hc(e, n, t, a, i, o, c) {
    for (var h = !1; n !== null; ) {
      if (n.tag === 5) {
        var g = n.stateNode;
        if (o !== null && vn < o.length) {
          var z = o[vn], R = Kc(g);
          (z.view || R.view) && (h = !0);
          var D;
          if (D = (e.flags & 4) === 0)
            if (R.clip) D = !0;
            else {
              D = z.rect;
              var j = R.rect;
              D = D.y !== j.y || D.x !== j.x || D.height !== j.height || D.width !== j.width;
            }
          D && (e.flags |= 4), R.abs ? R = !z.abs : (z = z.rect, R = R.rect, R = z.height !== R.height || z.width !== R.width), R && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && jp(
          g,
          vn === 0 ? t : t + "_" + vn,
          i
        ), h && (e.flags & 4) !== 0 || (tt === null && (tt = []), tt.push(
          g,
          vn === 0 ? a : a + "_" + vn,
          n.memoizedProps
        )), vn++;
      } else (n.tag !== 22 || n.memoizedState === null) && (n.tag === 30 && c ? e.flags |= n.flags & 32 : hc(
        e,
        n.child,
        t,
        a,
        i,
        o,
        c
      ) && (h = !0));
      n = n.sibling;
    }
    return h;
  }
  function Tf(e, n) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, a = e.stateNode, i = pt(t, a), o = gt(t.default, t.update), c;
        c = e.memoizedState, e.memoizedState = null, a = e;
        var h = e.child;
        vn = 0, i = hc(
          a,
          h,
          i,
          i,
          o,
          c,
          !1
        ), (e.flags & 4) !== 0 && i && gi(e, t.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Tf(e);
      e = e.sibling;
    }
  }
  var Je = !1, Se = !1, it = !1, fc = !1, Nf = typeof WeakSet == "function" ? WeakSet : Set, We = null, st = !1, os = !1, Bo = !1, pc = !1;
  function y2(e, n, t) {
    if (e = e.containerInfo, qc = Ci, e = Dd(e), el(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var i = a.getSelection && a.getSelection();
          if (i && i.rangeCount !== 0) {
            a = i.anchorNode;
            var o = i.anchorOffset, c = i.focusNode;
            i = i.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break e;
            }
            var h = 0, g = -1, z = -1, R = 0, D = 0, j = e, N = null;
            n: for (; ; ) {
              for (var L; j !== a || o !== 0 && j.nodeType !== 3 || (g = h + o), j !== c || i !== 0 && j.nodeType !== 3 || (z = h + i), j.nodeType === 3 && (h += j.nodeValue.length), (L = j.firstChild) !== null; )
                N = j, j = L;
              for (; ; ) {
                if (j === e) break n;
                if (N === a && ++R === o && (g = h), N === c && ++D === i && (z = h), (L = j.nextSibling) !== null) break;
                j = N, N = j.parentNode;
              }
              j = L;
            }
            a = g === -1 || z === -1 ? null : { start: g, end: z };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Hc = { focusedElem: e, selectionRange: a }, Ci = !1, t = (t & 335544064) === t, We = n, n = t ? 9270 : 1024; We !== null; ) {
      if (e = We, t && (a = e.deletions, a !== null))
        for (o = 0; o < a.length; o++)
          t && uc(a[o]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        t && Sf(e), Uo(t);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && t && uc(a), Uo(t);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            t && Sf(e), Uo(t);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & n) !== 0 && a !== null ? (a.return = e, We = a) : (t && zf(e), Uo(t));
      }
    }
    An = null;
  }
  function Uo(e) {
    for (; We !== null; ) {
      var n = We, t = e, a = n.alternate, i = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((i & 1024) !== 0 && a !== null) {
            t = void 0, i = a.memoizedProps, a = a.memoizedState;
            var o = n.stateNode;
            try {
              var c = Sa(
                n.type,
                i
              );
              t = o.getSnapshotBeforeUpdate(
                c,
                a
              ), o.__reactInternalSnapshotBeforeUpdate = t;
            } catch (h) {
              Ce(n, n.return, h);
            }
          }
          break;
        case 3:
          if ((i & 1024) !== 0) {
            if (a = n.stateNode.containerInfo, t = a.nodeType, t === 9)
              Vc(a);
            else if (t === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Vc(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          t && a !== null && (t = pt(
            a.memoizedProps,
            a.stateNode
          ), i = n.memoizedProps, i = gt(i.default, i.update), i !== "none" && ri(
            a,
            t,
            i,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((i & 1024) !== 0) throw Error(u(163));
      }
      if (a = n.sibling, a !== null) {
        a.return = n.return, We = a;
        break;
      }
      We = n.return;
    }
  }
  function Rf(e, n, t) {
    var a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ot(e, t), a & 4 && is(5, t);
        break;
      case 1:
        if (ot(e, t), a & 4)
          if (e = t.stateNode, n === null)
            try {
              e.componentDidMount();
            } catch (c) {
              Ce(t, t.return, c);
            }
          else {
            var i = Sa(
              t.type,
              n.memoizedProps
            );
            n = n.memoizedState;
            try {
              e.componentDidUpdate(
                i,
                n,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (c) {
              Ce(
                t,
                t.return,
                c
              );
            }
          }
        a & 64 && yf(t), a & 512 && nt(t, t.return);
        break;
      case 3:
        if (ot(e, t), a & 64 && (e = t.updateQueue, e !== null)) {
          if (n = null, t.child !== null)
            switch (t.child.tag) {
              case 27:
              case 5:
                n = t.child.stateNode;
                break;
              case 1:
                n = t.child.stateNode;
            }
          try {
            oh(e, n);
          } catch (c) {
            Ce(t, t.return, c);
          }
        }
        break;
      case 27:
        n === null && a & 4 && wf(t);
      case 26:
      case 5:
        ot(e, t), n === null && a & 4 && ic(t), a & 512 && nt(t, t.return);
        break;
      case 12:
        ot(e, t);
        break;
      case 31:
        ot(e, t), a & 4 && Mf(e, t);
        break;
      case 13:
        ot(e, t), a & 4 && Of(e, t), a & 64 && (e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null && (t = R2.bind(
          null,
          t
        ), dj(e, t))));
        break;
      case 22:
        if (a = t.memoizedState !== null || Je, !a) {
          var o = n !== null && n.memoizedState !== null || Se;
          n = Je, i = Se, Je = a, (Se = o) && !i ? (a = 2, (t.subtreeFlags & 8772) !== 0 && (a |= 1), Pn(
            e,
            t,
            a
          )) : ot(e, t), Je = n, Se = i;
        }
        break;
      case 30:
        ot(e, t), a & 512 && nt(t, t.return);
        break;
      case 7:
        a & 512 && nt(t, t.return);
      default:
        ot(e, t);
    }
  }
  function gc(e, n) {
    for (e = e.child; e !== null; )
      Ef(e, n), e = e.sibling;
  }
  function Ef(e, n) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var t = e.stateNode;
          if (n) {
            var a = t.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var i = e.stateNode, o = e.memoizedProps.style, c = o != null && o.hasOwnProperty("display") ? o.display : null;
            i.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (g) {
          Ce(e, e.return, g);
        }
        mc(e, n);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = n ? "" : e.memoizedProps, be = !0;
        } catch (g) {
          Ce(e, e.return, g);
        }
        break;
      case 18:
        try {
          var h = e.stateNode;
          n ? Sp(h, !0) : Sp(e.stateNode, !1);
        } catch (g) {
          Ce(e, e.return, g);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && gc(e, n);
        break;
      default:
        gc(e, n);
    }
  }
  function mc(e, n) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var t = e, a = n;
          switch (t.tag) {
            case 4:
              Ef(t, a);
              break e;
            case 22:
              t.memoizedState === null && mc(t, a);
              break e;
            default:
              mc(t, a);
          }
        }
        e = e.sibling;
      }
  }
  function Df(e) {
    var n = e.alternate;
    n !== null && (e.alternate = null, Df(n)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (n = e.stateNode, n !== null && $s(n)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Le = null, yn = !1;
  function Kn(e, n, t) {
    for (t = t.child; t !== null; )
      _f(e, n, t), t = t.sibling;
  }
  function _f(e, n, t) {
    if (wn && typeof wn.onCommitFiberUnmount == "function")
      try {
        wn.onCommitFiberUnmount(Ni, t);
      } catch {
      }
    switch (t.tag) {
      case 26:
        Se || on(t, n), Kn(
          e,
          n,
          t
        ), t.memoizedState ? t.memoizedState.count-- : t.stateNode && !Se && (t = t.stateNode, t.parentNode.removeChild(t));
        break;
      case 27:
        Se || on(t, n), ss(t);
        var a = Le, i = yn;
        It(t.type) && (Le = t.stateNode, yn = !1), Kn(
          e,
          n,
          t
        ), Up(
          t.stateNode,
          t.type,
          t.memoizedProps
        ), Le = a, yn = i;
        break;
      case 5:
        Se || on(t, n), ss(t);
      case 6:
        if (t.tag === 6 && ss(t), a = Le, i = yn, Le = null, Kn(
          e,
          n,
          t
        ), Le = a, yn = i, Le !== null)
          if (yn)
            try {
              (Le.nodeType === 9 ? Le.body : Le.nodeName === "HTML" ? Le.ownerDocument.body : Le).removeChild(t.stateNode), be = !0;
            } catch (o) {
              Ce(
                t,
                n,
                o
              );
            }
          else
            try {
              Le.removeChild(t.stateNode), be = !0;
            } catch (o) {
              Ce(
                t,
                n,
                o
              );
            }
        break;
      case 18:
        Le !== null && (yn ? (e = Le, wp(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          t.stateNode
        ), zi(e)) : wp(Le, t.stateNode));
        break;
      case 4:
        a = Le, i = yn, Le = t.stateNode.containerInfo, yn = !0, Kn(
          e,
          n,
          t
        ), Le = a, yn = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Gt(2, t, n), Se || Gt(4, t, n), Kn(
          e,
          n,
          t
        );
        break;
      case 1:
        Se || (on(t, n), a = t.stateNode, typeof a.componentWillUnmount == "function" && bf(
          t,
          n,
          a
        )), Kn(
          e,
          n,
          t
        );
        break;
      case 21:
        Kn(
          e,
          n,
          t
        );
        break;
      case 22:
        Se = (a = Se) || t.memoizedState !== null, Kn(
          e,
          n,
          t
        ), Se = a;
        break;
      case 30:
        on(t, n), Kn(
          e,
          n,
          t
        );
        break;
      case 7:
        Se || on(t, n), Kn(
          e,
          n,
          t
        );
        break;
      default:
        Kn(
          e,
          n,
          t
        );
    }
  }
  function Mf(e, n) {
    if (n.memoizedState === null && (e = n.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        zi(e);
      } catch (t) {
        Ce(n, n.return, t);
      }
    }
  }
  function Of(e, n) {
    if (n.memoizedState === null && (e = n.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        zi(e);
      } catch (t) {
        Ce(n, n.return, t);
      }
  }
  function b2(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var n = e.stateNode;
        return n === null && (n = e.stateNode = new Nf()), n;
      case 22:
        return e = e.stateNode, n = e._retryCache, n === null && (n = e._retryCache = new Nf()), n;
      default:
        throw Error(u(435, e.tag));
    }
  }
  function Lo(e, n) {
    var t = b2(e);
    n.forEach(function(a) {
      if (!t.has(a)) {
        t.add(a);
        var i = E2.bind(null, e, a);
        a.then(i, i);
      }
    });
  }
  function fn(e, n, t) {
    var a = n.deletions;
    if (a !== null)
      for (var i = 0; i < a.length; i++) {
        var o = a[i], c = e, h = n, g = h;
        e: for (; g !== null; ) {
          switch (g.tag) {
            case 27:
              if (It(g.type)) {
                Le = g.stateNode, yn = !1;
                break e;
              }
              break;
            case 5:
              Le = g.stateNode, yn = !1;
              break e;
            case 3:
            case 4:
              Le = g.stateNode.containerInfo, yn = !0;
              break e;
          }
          g = g.return;
        }
        if (Le === null) throw Error(u(160));
        _f(c, h, o), Le = null, yn = !1, c = o.alternate, c !== null && (c.return = null), o.return = null;
      }
    if (n.subtreeFlags & 13886)
      for (n = n.child; n !== null; )
        Bf(n, e, t), n = n.sibling;
  }
  var Qn = null;
  function Bf(e, n, t) {
    var a = e.alternate, i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (i & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var o = 0; o < a.length; o++) {
            var c = a[o];
            c.ref.impl = c.nextImpl;
          }
        fn(n, e, t), pn(e), i & 4 && (Gt(3, e, e.return), is(3, e), Gt(5, e, e.return));
        break;
      case 1:
        fn(n, e, t), pn(e), i & 512 && (Se || a === null || on(a, a.return)), i & 64 && Je && (e = e.updateQueue, e !== null && (n = e.callbacks, n !== null && (t = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = t === null ? n : t.concat(n))));
        break;
      case 26:
        if (o = Qn, fn(n, e, t), pn(e), i & 512 && (Se || a === null || on(a, a.return)), i & 4)
          if (i = a !== null ? a.memoizedState : null, t = e.memoizedState, a === null)
            if (t === null)
              if (e.stateNode === null)
                if (Je)
                  e.stateNode = bp(
                    e.type,
                    e.memoizedProps,
                    n.containerInfo,
                    e
                  );
                else {
                  e: {
                    n = e.type, t = e.memoizedProps, i = o.ownerDocument || o;
                    n: switch (n) {
                      case "title":
                        a = i.getElementsByTagName("title")[0], (!a || a[Di] || a[nn] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = i.createElement(n), i.head.insertBefore(
                          a,
                          i.querySelector("head > title")
                        )), rn(a, n, t), a[nn] = e, Ie(a), n = a;
                        break e;
                      case "link":
                        if (o = Gp(
                          "link",
                          "href",
                          i
                        ).get(n + (t.href || ""))) {
                          for (c = 0; c < o.length; c++)
                            if (a = o[c], a.getAttribute("href") === (t.href == null || t.href === "" ? null : t.href) && a.getAttribute("rel") === (t.rel == null ? null : t.rel) && a.getAttribute("title") === (t.title == null ? null : t.title) && a.getAttribute("crossorigin") === (t.crossOrigin == null ? null : t.crossOrigin)) {
                              o.splice(c, 1);
                              break n;
                            }
                        }
                        a = i.createElement(n), rn(a, n, t), i.head.appendChild(a);
                        break;
                      case "meta":
                        if (o = Gp(
                          "meta",
                          "content",
                          i
                        ).get(n + (t.content || ""))) {
                          for (c = 0; c < o.length; c++)
                            if (a = o[c], a.getAttribute("content") === (t.content == null ? null : "" + t.content) && a.getAttribute("name") === (t.name == null ? null : t.name) && a.getAttribute("property") === (t.property == null ? null : t.property) && a.getAttribute("http-equiv") === (t.httpEquiv == null ? null : t.httpEquiv) && a.getAttribute("charset") === (t.charSet == null ? null : t.charSet)) {
                              o.splice(c, 1);
                              break n;
                            }
                        }
                        a = i.createElement(n), rn(a, n, t), i.head.appendChild(a);
                        break;
                      default:
                        throw Error(u(468, n));
                    }
                    a[nn] = e, Ie(a), n = a;
                  }
                  e.stateNode = n;
                }
              else
                Je || eu(o, e.type, e.stateNode);
            else
              e.stateNode = Yp(
                o,
                t,
                e.memoizedProps
              );
          else
            i !== t ? (i === null ? (n = a.stateNode, n === null || Se || n.parentNode.removeChild(n)) : i.count--, t === null ? Je || eu(o, e.type, e.stateNode) : Yp(o, t, e.memoizedProps)) : t === null && e.stateNode !== null && sc(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        fn(n, e, t), pn(e), i & 512 && (Se || a === null || on(a, a.return)), a !== null && i & 4 && sc(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (o = it, it = !1, fn(n, e, t), it = o, pn(e), i & 512 && (Se || a === null || on(a, a.return)), e.flags & 32) {
          n = e.stateNode;
          try {
            Ga(n, ""), be = !0;
          } catch (R) {
            Ce(e, e.return, R);
          }
        }
        i & 4 && e.stateNode != null && (n = e.memoizedProps, sc(
          e,
          n,
          a !== null ? a.memoizedProps : n
        )), i & 1024 && (fc = !0);
        break;
      case 6:
        if (fn(n, e, t), pn(e), i & 4) {
          if (e.stateNode === null)
            throw Error(u(162));
          n = e.memoizedProps, t = e.stateNode;
          try {
            t.nodeValue = n, be = !0;
          } catch (R) {
            Ce(e, e.return, R);
          }
        }
        break;
      case 3:
        if (be = !1, Wo = null, o = Qn, Qn = gs(n.containerInfo), fn(n, e, t), Qn = o, pn(e), i & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            zi(n.containerInfo);
          } catch (R) {
            Ce(e, e.return, R);
          }
        fc && (fc = !1, Uf(e)), be = !1;
        break;
      case 4:
        i = it, it = Je, a = td(), o = Qn, Qn = gs(
          e.stateNode.containerInfo
        ), fn(n, e, t), pn(e), Qn = o, be && os && (Bo = !0), be = a, it = i;
        break;
      case 12:
        fn(n, e, t), pn(e);
        break;
      case 31:
        fn(n, e, t), pn(e), i & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Lo(e, n)));
        break;
      case 13:
        fn(n, e, t), pn(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && ($o = xn()), i & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Lo(e, n)));
        break;
      case 22:
        o = e.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var h = Je, g = Se, z = it;
        Je = h || o, it = z || o, Se = g || c, fn(n, e, t), Se = g, it = z, Je = h, pn(e), i & 8192 && (n = e.stateNode, n._visibility = o ? n._visibility & -2 : n._visibility | 1, !o || a === null || c || Je || Se || (n = c || Se, t = Je, a = Se, Je = o || Je, Se = n, Kt(e, 2), Je = t, Se = a), !o && it || gc(e, o)), i & 4 && (n = e.updateQueue, n !== null && (t = n.retryQueue, t !== null && (n.retryQueue = null, Lo(e, t))));
        break;
      case 19:
        fn(n, e, t), pn(e), i & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Lo(e, n)));
        break;
      case 30:
        i & 512 && (Se || a === null || on(a, a.return)), i = td(), o = os, c = (t & 335544064) === t, h = e.memoizedProps, os = c && gt(
          h.default,
          h.update
        ) !== "none", fn(n, e, t), pn(e), c && a !== null && be && (e.flags |= 4), os = o, be = i;
        break;
      case 21:
        break;
      case 7:
        i & 512 && (Se || a === null || on(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        fn(n, e, t), pn(e);
    }
  }
  function pn(e) {
    var n = e.flags;
    if (n & 2) {
      try {
        for (var t, a = e.return; a !== null; ) {
          if (xf(a)) {
            t = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var i = e.return; i !== null; ) {
          if (ac(i)) {
            var o = i.stateNode;
            a === null ? a = [o] : a.push(o);
          }
          if (tc(i)) break;
          i = i.return;
        }
        var c = a;
        if (t == null) throw Error(u(160));
        switch (t.tag) {
          case 27:
            var h = t.stateNode, g = oc(e);
            Do(
              e,
              g,
              h,
              c
            );
            break;
          case 5:
            var z = t.stateNode;
            t.flags & 32 && (Ga(z, ""), t.flags &= -33);
            var R = oc(e);
            Do(
              e,
              R,
              z,
              c
            );
            break;
          case 3:
          case 4:
            var D = t.stateNode.containerInfo, j = oc(e);
            rc(
              e,
              j,
              D,
              c
            );
            break;
          default:
            throw Error(u(161));
        }
      } catch (N) {
        Ce(e, e.return, N);
      }
      e.flags &= -3;
    }
    n & 4096 && (e.flags &= -4097);
  }
  function Uf(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var n = e;
        Uf(n), n.tag === 5 && n.flags & 1024 && (n = n.stateNode, Ci = !0, n.reset(), Ci = !1), e = e.sibling;
      }
  }
  function li(e, n) {
    if (n.subtreeFlags & 9270)
      for (n = n.child; n !== null; )
        Lf(n, e), n = n.sibling;
    else Tf(n);
  }
  function Lf(e, n) {
    var t = e.alternate;
    if (t === null) lc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (pc = st = !1, jf(), li(n, e), !st && !Bo) {
            if (e = tt, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                t = e[a];
                var i = e[a + 1];
                Cp(t, e[a + 2]), t = t.ownerDocument.documentElement, t !== null && t.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + i + ")"
                  }
                );
              }
            e = n.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), pc = !0;
          }
          tt = null;
          break;
        case 5:
          li(n, e);
          break;
        case 4:
          a = st, st = !1, li(n, e), st && (Bo = !0), st = a;
          break;
        case 22:
          e.memoizedState === null && (t.memoizedState !== null ? lc(e, !1) : li(n, e));
          break;
        case 30:
          a = st, i = jf(), st = !1, li(n, e), st && (e.flags |= 4);
          var o = e.memoizedProps, c = e.stateNode;
          n = pt(o, c), c = pt(t.memoizedProps, c);
          var h = gt(o.default, o.update);
          h === "none" ? n = !1 : (o = t.memoizedState, t.memoizedState = null, t = e.child, vn = 0, n = hc(
            e,
            t,
            n,
            c,
            h,
            o,
            !0
          ), vn !== (o === null ? 0 : o.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && n ? (gi(
            e,
            e.memoizedProps.onUpdate
          ), tt = i) : i !== null && (i.push.apply(i, tt), tt = i), st = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          li(n, e);
      }
  }
  function ot(e, n) {
    if (n.subtreeFlags & 8772)
      for (n = n.child; n !== null; )
        Rf(e, n.alternate, n), n = n.sibling;
  }
  function Kt(e, n) {
    for (e = e.child; e !== null; ) {
      var t = e, a = n;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Gt(4, t, t.return), Kt(
            t,
            a
          );
          break;
        case 1:
          on(t, t.return);
          var i = t.stateNode;
          typeof i.componentWillUnmount == "function" && bf(
            t,
            t.return,
            i
          ), Kt(
            t,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Up(
            t.stateNode,
            t.type,
            t.memoizedProps
          );
        case 5:
          on(t, t.return), t.tag !== 5 && t.tag !== 27 || ss(t), Kt(
            t,
            a
          );
          break;
        case 6:
          ss(t);
          break;
        case 26:
          on(t, t.return), i = t.stateNode, t.memoizedState !== null || i === null || Se || i.parentNode.removeChild(i), Kt(
            t,
            a
          );
          break;
        case 22:
          t.memoizedState === null && Kt(
            t,
            a
          );
          break;
        case 30:
          on(t, t.return), Kt(
            t,
            a
          );
          break;
        case 7:
          on(t, t.return);
        default:
          Kt(
            t,
            a
          );
      }
      e = e.sibling;
    }
  }
  function Pn(e, n, t) {
    for (t = (n.subtreeFlags & 8772) !== 0 ? t : t & -2, n = n.child; n !== null; ) {
      var a = n.alternate, i = e, o = n, c = o.flags, h = (t & 1) !== 0;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          Pn(
            i,
            o,
            t
          ), is(4, o);
          break;
        case 1:
          if (Pn(
            i,
            o,
            t
          ), a = o, i = a.stateNode, typeof i.componentDidMount == "function")
            try {
              i.componentDidMount();
            } catch (R) {
              Ce(a, a.return, R);
            }
          if (a = o, i = a.updateQueue, i !== null) {
            var g = a.stateNode;
            try {
              var z = i.shared.hiddenCallbacks;
              if (z !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < z.length; i++)
                  sh(z[i], g);
            } catch (R) {
              Ce(a, a.return, R);
            }
          }
          h && c & 64 && yf(o), nt(o, o.return);
          break;
        case 27:
          (t & 2) !== 0 && wf(o);
        case 5:
          o.tag !== 5 && o.tag !== 27 || kf(o), Pn(
            i,
            o,
            t
          ), h && a === null && c & 4 && ic(o), nt(o, o.return);
          break;
        case 6:
          kf(o);
          break;
        case 26:
          g = o.stateNode, o.memoizedState !== null || g === null || Je || eu(
            gs(g.ownerDocument),
            o.type,
            g
          ), Pn(
            i,
            o,
            t
          ), h && a === null && c & 4 && ic(o), nt(o, o.return);
          break;
        case 12:
          Pn(
            i,
            o,
            t
          );
          break;
        case 31:
          Pn(
            i,
            o,
            t
          ), h && c & 4 && Mf(i, o);
          break;
        case 13:
          Pn(
            i,
            o,
            t
          ), h && c & 4 && Of(i, o);
          break;
        case 22:
          o.memoizedState === null && Pn(
            i,
            o,
            t
          ), nt(o, o.return);
          break;
        case 30:
          Pn(
            i,
            o,
            t
          ), nt(o, o.return);
          break;
        case 7:
          nt(o, o.return);
        default:
          Pn(
            i,
            o,
            t
          );
      }
      n = n.sibling;
    }
  }
  function vc(e, n) {
    var t = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), e = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (e = n.memoizedState.cachePool.pool), e !== t && (e != null && e.refCount++, t != null && Qi(t));
  }
  function yc(e, n) {
    e = null, n.alternate !== null && (e = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== e && (n.refCount++, e != null && Qi(e));
  }
  function Ln(e, n, t, a) {
    var i = (t & 335544064) === t;
    if (n.subtreeFlags & (i ? 10262 : 10256))
      for (n = n.child; n !== null; )
        qf(
          e,
          n,
          t,
          a
        ), n = n.sibling;
    else i && Af(n);
  }
  function qf(e, n, t, a) {
    var i = (t & 335544064) === t;
    i && n.alternate === null && n.return !== null && n.return.alternate !== null && Oo(n);
    var o = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        Ln(
          e,
          n,
          t,
          a
        ), o & 2048 && is(9, n);
        break;
      case 1:
        Ln(
          e,
          n,
          t,
          a
        );
        break;
      case 3:
        Ln(
          e,
          n,
          t,
          a
        ), i && pc && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), o & 2048 && (o = null, n.alternate !== null && (o = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== o && (n.refCount++, o != null && Qi(o)));
        break;
      case 12:
        if (o & 2048) {
          Ln(
            e,
            n,
            t,
            a
          ), o = n.stateNode;
          try {
            var c = n.memoizedProps, h = c.id, g = c.onPostCommit;
            typeof g == "function" && g(
              h,
              n.alternate === null ? "mount" : "update",
              o.passiveEffectDuration,
              -0
            );
          } catch (z) {
            Ce(n, n.return, z);
          }
        } else
          Ln(
            e,
            n,
            t,
            a
          );
        break;
      case 31:
        Ln(
          e,
          n,
          t,
          a
        );
        break;
      case 13:
        Ln(
          e,
          n,
          t,
          a
        );
        break;
      case 23:
        break;
      case 22:
        c = n.stateNode, h = n.alternate, n.memoizedState !== null ? (i && h !== null && h.memoizedState === null && Oo(h), c._visibility & 2 ? Ln(
          e,
          n,
          t,
          a
        ) : rs(
          e,
          n
        )) : (i && h !== null && h.memoizedState !== null && Oo(n), c._visibility & 2 ? Ln(
          e,
          n,
          t,
          a
        ) : (c._visibility |= 2, ci(
          e,
          n,
          t,
          a,
          (n.subtreeFlags & 10256) !== 0 || !1
        ))), o & 2048 && vc(h, n);
        break;
      case 24:
        Ln(
          e,
          n,
          t,
          a
        ), o & 2048 && yc(n.alternate, n);
        break;
      case 30:
        i && (o = n.alternate, o !== null && (at(o.child, !0), at(n.child, !0))), Ln(
          e,
          n,
          t,
          a
        );
        break;
      default:
        Ln(
          e,
          n,
          t,
          a
        );
    }
  }
  function ci(e, n, t, a, i) {
    for (i = i && ((n.subtreeFlags & 10256) !== 0 || !1), n = n.child; n !== null; ) {
      var o = e, c = n, h = t, g = a, z = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          ci(
            o,
            c,
            h,
            g,
            i
          ), is(8, c);
          break;
        case 23:
          break;
        case 22:
          var R = c.stateNode;
          c.memoizedState !== null ? R._visibility & 2 ? ci(
            o,
            c,
            h,
            g,
            i
          ) : rs(
            o,
            c
          ) : (R._visibility |= 2, ci(
            o,
            c,
            h,
            g,
            i
          )), i && z & 2048 && vc(
            c.alternate,
            c
          );
          break;
        case 24:
          ci(
            o,
            c,
            h,
            g,
            i
          ), i && z & 2048 && yc(c.alternate, c);
          break;
        default:
          ci(
            o,
            c,
            h,
            g,
            i
          );
      }
      n = n.sibling;
    }
  }
  function rs(e, n) {
    if (n.subtreeFlags & 10256)
      for (n = n.child; n !== null; ) {
        var t = e, a = n, i = a.flags;
        switch (a.tag) {
          case 22:
            rs(t, a), i & 2048 && vc(
              a.alternate,
              a
            );
            break;
          case 24:
            rs(t, a), i & 2048 && yc(a.alternate, a);
            break;
          default:
            rs(t, a);
        }
        n = n.sibling;
      }
  }
  var ja = 8192;
  function Ca(e, n, t) {
    if (e.subtreeFlags & ja)
      for (e = e.child; e !== null; )
        Hf(
          e,
          n,
          t
        ), e = e.sibling;
  }
  function Hf(e, n, t) {
    switch (e.tag) {
      case 26:
        Ca(
          e,
          n,
          t
        ), e.flags & ja && (e.memoizedState !== null ? Cj(
          t,
          Qn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (n & 335544128) === n && Vp(t, e)));
        break;
      case 5:
        Ca(
          e,
          n,
          t
        ), e.flags & ja && (e = e.stateNode, (n & 335544128) === n && Vp(t, e));
        break;
      case 3:
      case 4:
        var a = Qn;
        Qn = gs(e.stateNode.containerInfo), Ca(
          e,
          n,
          t
        ), Qn = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = ja, ja = 16777216, Ca(
          e,
          n,
          t
        ), ja = a) : Ca(
          e,
          n,
          t
        ));
        break;
      case 30:
        if ((e.flags & ja) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var i = e.stateNode;
          i.paired = null, An === null && (An = /* @__PURE__ */ new Map()), An.set(a, i);
        }
        Ca(
          e,
          n,
          t
        );
        break;
      default:
        Ca(
          e,
          n,
          t
        );
    }
  }
  function $f(e) {
    var n = e.alternate;
    if (n !== null && (e = n.child, e !== null)) {
      n.child = null;
      do
        n = e.sibling, e.sibling = null, e = n;
      while (e !== null);
    }
  }
  function ls(e) {
    var n = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (n !== null)
        for (var t = 0; t < n.length; t++) {
          var a = n[t];
          We = a, Gf(
            a,
            e
          );
        }
      $f(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Yf(e), e = e.sibling;
  }
  function Yf(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ls(e), e.flags & 2048 && Gt(9, e, e.return);
        break;
      case 3:
        ls(e);
        break;
      case 12:
        ls(e);
        break;
      case 22:
        var n = e.stateNode;
        e.memoizedState !== null && n._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (n._visibility &= -3, qo(e)) : ls(e);
        break;
      default:
        ls(e);
    }
  }
  function qo(e) {
    var n = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (n !== null)
        for (var t = 0; t < n.length; t++) {
          var a = n[t];
          We = a, Gf(
            a,
            e
          );
        }
      $f(e);
    }
    for (e = e.child; e !== null; ) {
      switch (n = e, n.tag) {
        case 0:
        case 11:
        case 15:
          Gt(8, n, n.return), qo(n);
          break;
        case 22:
          t = n.stateNode, t._visibility & 2 && (t._visibility &= -3, qo(n));
          break;
        default:
          qo(n);
      }
      e = e.sibling;
    }
  }
  function Gf(e, n) {
    for (; We !== null; ) {
      var t = We;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          Gt(8, t, n);
          break;
        case 23:
        case 22:
          if (t.memoizedState !== null && t.memoizedState.cachePool !== null) {
            var a = t.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Qi(t.memoizedState.cache);
      }
      if (a = t.child, a !== null) a.return = t, We = a;
      else
        e: for (t = e; We !== null; ) {
          a = We;
          var i = a.sibling, o = a.return;
          if (Df(a), a === t) {
            We = null;
            break e;
          }
          if (i !== null) {
            i.return = o, We = i;
            break e;
          }
          We = o;
        }
    }
  }
  var k2 = {
    getCacheForType: function(e) {
      var n = tn(Ke), t = n.data.get(e);
      return t === void 0 && (t = e(), n.data.set(e, t)), t;
    },
    cacheSignal: function() {
      return tn(Ke).controller.signal;
    }
  }, x2 = typeof WeakMap == "function" ? WeakMap : Map, we = 0, Ee = null, ue = null, fe = 0, je = 0, Tn = null, Qt = !1, ui = !1, bc = !1, jt = 0, $e = 0, Pt = 0, za = 0, Ho = 0, Nn = 0, di = 0, cs = null, bn = null, kc = !1, $o = 0, Kf = 0, Yo = 1 / 0, Go = null, Vt = null, qe = 0, Vn = null, Aa = null, rt = 0, xc = 0, wc = null, Qf = null, hi = null, fi = null, pi = null, us = 0, Ko = null;
  function Rn() {
    return (we & 2) !== 0 && fe !== 0 ? fe & -fe : P.T !== null ? Dc() : Vu();
  }
  function Pf() {
    if (Nn === 0)
      if ((fe & 536870912) === 0 || re) {
        var e = Us;
        Us <<= 1, (Us & 3932160) === 0 && (Us = 262144), Nn = e;
      } else Nn = 536870912;
    return e = an.current, e !== null && (e.flags |= 32), Nn;
  }
  function gi(e, n) {
    if (n != null) {
      var t = e.stateNode, a = t.ref;
      a === null && (a = t.ref = zp(
        pt(e.memoizedProps, t)
      )), fi === null && (fi = []), fi.push(n.bind(null, a));
    }
  }
  function kn(e, n, t) {
    (e === Ee && (je === 2 || je === 9) || e.cancelPendingCommit !== null) && (mi(e, 0), Zt(
      e,
      fe,
      Nn,
      !1
    )), Ei(e, t), ((we & 2) === 0 || e !== Ee) && (e === Ee && ((we & 2) === 0 && (za |= t), $e === 4 && Zt(
      e,
      fe,
      Nn,
      !1
    )), lt(e));
  }
  function Vf(e, n, t) {
    if ((we & 6) !== 0) throw Error(u(327));
    var a = !t && (n & 127) === 0 && (n & e.expiredLanes) === 0 || Ri(e, n), i = a ? j2(e, n) : jc(e, n, !0), o = a;
    do {
      if (i === 0) {
        ui && !a && Zt(e, n, 0, !1);
        break;
      } else {
        if (t = e.current.alternate, o && !w2(t)) {
          i = jc(e, n, !1), o = !1;
          continue;
        }
        if (i === 2) {
          if (o = n, e.errorRecoveryDisabledLanes & o)
            var c = 0;
          else
            c = e.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            n = c;
            e: {
              var h = e;
              i = cs;
              var g = h.current.memoizedState.isDehydrated;
              if (g && (mi(h, c).flags |= 256), c = jc(
                h,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (bc && !g) {
                  h.errorRecoveryDisabledLanes |= o, za |= o, i = 4;
                  break e;
                }
                o = bn, bn = i, o !== null && (bn === null ? bn = o : bn.push.apply(
                  bn,
                  o
                ));
              }
              i = c;
            }
            if (o = !1, i !== 2) continue;
          }
        }
        if (i === 1) {
          mi(e, 0), Zt(e, n, 0, !0);
          break;
        }
        e: {
          switch (a = e, o = i, o) {
            case 0:
            case 1:
              throw Error(u(345));
            case 4:
              if ((n & 4194048) !== n && (n & 62914560) !== n)
                break;
            case 6:
              Zt(
                a,
                n,
                Nn,
                !Qt
              );
              break e;
            case 2:
              bn = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(u(329));
          }
          if ((n & 62914560) === n && (i = $o + 300 - xn(), 10 < i)) {
            if (Zt(
              a,
              n,
              Nn,
              !Qt
            ), qs(a, 0, !0) !== 0) break e;
            rt = n, a.timeoutHandle = Gc(
              Zf.bind(
                null,
                a,
                t,
                bn,
                Go,
                kc,
                n,
                Nn,
                za,
                di,
                Qt,
                o,
                "Throttled",
                -0,
                0
              ),
              i
            );
            break e;
          }
          Zf(
            a,
            t,
            bn,
            Go,
            kc,
            n,
            Nn,
            za,
            di,
            Qt,
            o,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    lt(e);
  }
  function Zf(e, n, t, a, i, o, c, h, g, z, R, D, j, N) {
    e.timeoutHandle = -1;
    var L = n.subtreeFlags, G = (o & 335544064) === o;
    if (D = null, (G || L & 8192 || (L & 16785408) === 16785408) && (D = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Jn
    }, An = null, Hf(
      n,
      o,
      D
    ), G && (L = D, G = e.containerInfo, G = (G.nodeType === 9 ? G : G.ownerDocument).__reactViewTransition, G != null && (L.count++, L.waitingForViewTransition = !0, L = ys.bind(L), G.finished.then(L, L))), L = (o & 62914560) === o ? $o - xn() : (o & 4194048) === o ? Kf - xn() : 0, L = zj(
      D,
      L
    ), L !== null)) {
      rt = o, e.cancelPendingCommit = L(
        tp.bind(
          null,
          e,
          n,
          o,
          t,
          a,
          i,
          c,
          h,
          g,
          z,
          R,
          D,
          null,
          j,
          N
        )
      ), Zt(e, o, c, !z);
      return;
    }
    tp(
      e,
      n,
      o,
      t,
      a,
      i,
      c,
      h,
      g,
      z,
      R,
      D
    );
  }
  function w2(e) {
    for (var n = e; ; ) {
      var t = n.tag;
      if ((t === 0 || t === 11 || t === 15) && n.flags & 16384 && (t = n.updateQueue, t !== null && (t = t.stores, t !== null)))
        for (var a = 0; a < t.length; a++) {
          var i = t[a], o = i.getSnapshot;
          i = i.value;
          try {
            if (!Cn(o(), i)) return !1;
          } catch {
            return !1;
          }
        }
      if (t = n.child, n.subtreeFlags & 16384 && t !== null)
        t.return = n, n = t;
      else {
        if (n === e) break;
        for (; n.sibling === null; ) {
          if (n.return === null || n.return === e) return !0;
          n = n.return;
        }
        n.sibling.return = n.return, n = n.sibling;
      }
    }
    return !0;
  }
  function Zt(e, n, t, a) {
    n = Yu(e, n), n &= ~Ho, n &= ~za, e.suspendedLanes |= n, e.pingedLanes &= ~n, a && (e.warmLanes |= n), a = e.expirationTimes;
    for (var i = n; 0 < i; ) {
      var o = 31 - Sn(i), c = 1 << o;
      a[o] = -1, i &= ~c;
    }
    t !== 0 && Ku(e, t, n);
  }
  function Qo() {
    return (we & 6) === 0 ? (ds(0), !1) : !0;
  }
  function Sc() {
    if (ue !== null) {
      if (je === 0)
        var e = ue.return;
      else
        e = ue, yt = pa = null, El(e), ti = null, Zi = 0, e = ue;
      for (; e !== null; )
        vf(e.alternate, e), e = e.return;
      ue = null;
    }
  }
  function mi(e, n) {
    var t = e.timeoutHandle;
    return t !== -1 && (e.timeoutHandle = -1, P2(t)), t = e.cancelPendingCommit, t !== null && (e.cancelPendingCommit = null, t()), rt = 0, Sc(), Ee = e, ue = t = mt(e.current, null), fe = n, je = 0, Tn = null, Qt = !1, ui = Ri(e, n), bc = !1, di = Nn = Ho = za = Pt = $e = 0, bn = cs = null, kc = !1, jt = Yu(e, n), Js(), t;
  }
  function Xf(e, n) {
    ie = null, P.H = jo, n === ni || n === co ? (n = nh(), je = 3) : n === yl ? (n = nh(), je = 4) : je = n === Pl ? 8 : n !== null && typeof n == "object" && typeof n.then == "function" ? 6 : 1, Tn = n, ue === null && ($e = 1, Co(
      e,
      Mn(n, e.current)
    ));
  }
  function If() {
    var e = an.current;
    return e === null ? !0 : (fe & 4194048) === fe ? cn === null : (fe & 62914560) === fe || (fe & 536870912) !== 0 ? e === cn : !1;
  }
  function Ff() {
    var e = P.H;
    return P.H = jo, e === null ? jo : e;
  }
  function Jf() {
    var e = P.A;
    return P.A = k2, e;
  }
  function Po() {
    $e = 4, Qt || (fe & 4194048) !== fe && an.current !== null || (ui = !0), (Pt & 134217727) === 0 && (za & 134217727) === 0 || Ee === null || Zt(
      Ee,
      fe,
      Nn,
      !1
    );
  }
  function jc(e, n, t) {
    var a = we;
    we |= 2;
    var i = Ff(), o = Jf();
    (Ee !== e || fe !== n) && (Go = null, mi(e, n)), n = !1;
    var c = $e;
    e: do
      try {
        if (je !== 0 && ue !== null) {
          var h = ue, g = Tn;
          switch (je) {
            case 8:
              Sc(), c = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              an.current === null && (n = !0);
              var z = je;
              if (je = 0, Tn = null, vi(e, h, g, z), t && ui) {
                c = 0;
                break e;
              }
              break;
            default:
              z = je, je = 0, Tn = null, vi(e, h, g, z);
          }
        }
        S2(), c = $e;
        break;
      } catch (R) {
        Xf(e, R);
      }
    while (!0);
    return n && e.shellSuspendCounter++, yt = pa = null, we = a, P.H = i, P.A = o, ue === null && (Ee = null, fe = 0, Js()), c;
  }
  function S2() {
    for (; ue !== null; ) Wf(ue);
  }
  function j2(e, n) {
    var t = we;
    we |= 2;
    var a = Ff(), i = Jf();
    Ee !== e || fe !== n ? (Go = null, Yo = xn() + 500, mi(e, n)) : ui = Ri(
      e,
      n
    );
    e: do
      try {
        if (je !== 0 && ue !== null) {
          n = ue;
          var o = Tn;
          n: switch (je) {
            case 1:
              je = 0, Tn = null, vi(e, n, o, 1);
              break;
            case 2:
            case 9:
              if (Wd(o)) {
                je = 0, Tn = null, ep(n);
                break;
              }
              n = function() {
                je !== 2 && je !== 9 || Ee !== e || (je = 7), lt(e);
              }, o.then(n, n);
              break e;
            case 3:
              je = 7;
              break e;
            case 4:
              je = 5;
              break e;
            case 7:
              Wd(o) ? (je = 0, Tn = null, ep(n)) : (je = 0, Tn = null, vi(e, n, o, 7));
              break;
            case 5:
              var c = null;
              switch (ue.tag) {
                case 26:
                  c = ue.memoizedState;
                case 5:
                case 27:
                  var h = ue;
                  if (c ? Qp(c) : h.stateNode.complete) {
                    je = 0, Tn = null;
                    var g = h.sibling;
                    if (g !== null) ue = g;
                    else {
                      var z = h.return;
                      z !== null ? (ue = z, Vo(z)) : ue = null;
                    }
                    break n;
                  }
              }
              je = 0, Tn = null, vi(e, n, o, 5);
              break;
            case 6:
              je = 0, Tn = null, vi(e, n, o, 6);
              break;
            case 8:
              Sc(), $e = 6;
              break e;
            default:
              throw Error(u(462));
          }
        }
        C2();
        break;
      } catch (R) {
        Xf(e, R);
      }
    while (!0);
    return yt = pa = null, P.H = a, P.A = i, we = t, ue !== null ? 0 : (Ee = null, fe = 0, Js(), $e);
  }
  function C2() {
    for (; ue !== null && !Y1(); )
      Wf(ue);
  }
  function Wf(e) {
    var n = gf(e.alternate, e, jt);
    e.memoizedProps = e.pendingProps, n === null ? Vo(e) : ue = n;
  }
  function ep(e) {
    var n = e, t = n.alternate;
    switch (n.tag) {
      case 15:
      case 0:
        n = lf(
          t,
          n,
          n.pendingProps,
          n.type,
          void 0,
          fe
        );
        break;
      case 11:
        n = lf(
          t,
          n,
          n.pendingProps,
          n.type.render,
          n.ref,
          fe
        );
        break;
      case 5:
        El(n);
        var a = n;
        a === Fe && (re ? (io(a), a.tag === 5 && a.stateNode != null && (Oe = a.stateNode)) : (io(a), re = !0));
      default:
        vf(t, n), n = ue = Yd(n, jt), n = gf(t, n, jt);
    }
    e.memoizedProps = e.pendingProps, n === null ? Vo(e) : ue = n;
  }
  function vi(e, n, t, a) {
    yt = pa = null, El(n), ti = null, Zi = 0;
    var i = n.return;
    try {
      if (h2(
        e,
        i,
        n,
        t,
        fe
      )) {
        $e = 1, Co(
          e,
          Mn(t, e.current)
        ), ue = null;
        return;
      }
    } catch (o) {
      if (i !== null) throw ue = i, o;
      $e = 1, Co(
        e,
        Mn(t, e.current)
      ), ue = null;
      return;
    }
    n.flags & 32768 ? (re || a === 1 ? e = !0 : ui || (fe & 536870912) !== 0 ? e = !1 : (Qt = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = an.current, a !== null && a.tag === 13 && (a.flags |= 16384))), np(n, e)) : Vo(n);
  }
  function Vo(e) {
    var n = e;
    do {
      if ((n.flags & 32768) !== 0) {
        np(
          n,
          Qt
        );
        return;
      }
      e = n.return;
      var t = m2(
        n.alternate,
        n,
        jt
      );
      if (t !== null) {
        ue = t;
        return;
      }
      if (n = n.sibling, n !== null) {
        ue = n;
        return;
      }
      ue = n = e;
    } while (n !== null);
    $e === 0 && ($e = 5);
  }
  function np(e, n) {
    do {
      var t = v2(e.alternate, e);
      if (t !== null) {
        t.flags &= 32767, ue = t;
        return;
      }
      if (t = e.return, t !== null && (t.flags |= 32768, t.subtreeFlags = 0, t.deletions = null), !n && (e = e.sibling, e !== null)) {
        ue = e;
        return;
      }
      ue = e = t;
    } while (e !== null);
    $e = 6, ue = null;
  }
  function tp(e, n, t, a, i, o, c, h, g, z, R, D) {
    e.cancelPendingCommit = null;
    do
      Zo();
    while (qe !== 0);
    if ((we & 6) !== 0) throw Error(u(327));
    if (n !== null) {
      if (n === e.current) throw Error(u(177));
      e === Ee && (ue = Ee = null, fe = 0), Aa = n, Vn = e, rt = t, wc = i, Qf = a, z2(
        e,
        n,
        t,
        c,
        h,
        g,
        D
      );
    }
  }
  function z2(e, n, t, a, i, o, c) {
    var h = n.lanes | n.childLanes;
    if (xc = h, h |= sl, J1(
      e,
      t,
      h,
      a,
      i,
      o
    ), fi = null, (t & 335544064) === t ? (pi = e2(e), a = 10262) : (pi = null, a = 10256), (n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, D2(Os, function() {
      return Tc(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), _o = !1, a = (n.flags & 13878) !== 0, (n.subtreeFlags & 13878) !== 0 || a) {
      a = P.T, P.T = null, i = ne.p, ne.p = 2, o = we, we |= 4;
      try {
        y2(e, n, t);
      } finally {
        we = o, ne.p = i, P.T = a;
      }
    }
    qe = 1, _o ? hi = J2(
      c,
      e.containerInfo,
      pi,
      Cc,
      zc,
      T2,
      Ac,
      Tc,
      A2
    ) : (Cc(), zc(), Ac());
  }
  function A2(e) {
    if (qe !== 0) {
      var n = Vn.onRecoverableError;
      n(e, { componentStack: null });
    }
  }
  function T2() {
    qe === 3 && (qe = 0, Lf(Aa, Vn), qe = 4);
  }
  function Cc() {
    if (qe === 1) {
      qe = 0;
      var e = Vn, n = Aa, t = rt, a = (n.flags & 13878) !== 0;
      if ((n.subtreeFlags & 13878) !== 0 || a) {
        a = P.T, P.T = null;
        var i = ne.p;
        ne.p = 2;
        var o = we;
        we |= 4;
        try {
          os = Bo = !1, Bf(n, e, t), t = Hc;
          var c = Dd(e.containerInfo), h = t.focusedElem, g = t.selectionRange;
          if (c !== h && h && h.ownerDocument && Ed(
            h.ownerDocument.documentElement,
            h
          )) {
            if (g !== null && el(h)) {
              var z = g.start, R = g.end;
              if (R === void 0 && (R = z), "selectionStart" in h)
                h.selectionStart = z, h.selectionEnd = Math.min(
                  R,
                  h.value.length
                );
              else {
                var D = h.ownerDocument || document, j = D && D.defaultView || window;
                if (j.getSelection) {
                  var N = j.getSelection(), L = h.textContent.length, G = Math.min(g.start, L), se = g.end === void 0 ? G : Math.min(g.end, L);
                  !N.extend && G > se && (c = se, se = G, G = c);
                  var C = Rd(
                    h,
                    G
                  ), x = Rd(
                    h,
                    se
                  );
                  if (C && x && (N.rangeCount !== 1 || N.anchorNode !== C.node || N.anchorOffset !== C.offset || N.focusNode !== x.node || N.focusOffset !== x.offset)) {
                    var T = D.createRange();
                    T.setStart(C.node, C.offset), N.removeAllRanges(), G > se ? (N.addRange(T), N.extend(x.node, x.offset)) : (T.setEnd(x.node, x.offset), N.addRange(T));
                  }
                }
              }
            }
            for (D = [], N = h; N = N.parentNode; )
              N.nodeType === 1 && D.push({
                element: N,
                left: N.scrollLeft,
                top: N.scrollTop
              });
            for (typeof h.focus == "function" && h.focus(), h = 0; h < D.length; h++) {
              var E = D[h];
              E.element.scrollLeft = E.left, E.element.scrollTop = E.top;
            }
          }
          Ci = !!qc, Hc = qc = null;
        } finally {
          we = o, ne.p = i, P.T = a;
        }
      }
      e.current = n, qe = 2;
    }
  }
  function zc() {
    if (qe === 2) {
      qe = 0;
      var e = Vn, n = Aa, t = (n.flags & 8772) !== 0;
      if ((n.subtreeFlags & 8772) !== 0 || t) {
        t = P.T, P.T = null;
        var a = ne.p;
        ne.p = 2;
        var i = we;
        we |= 4;
        try {
          Rf(e, n.alternate, n);
        } finally {
          we = i, ne.p = a, P.T = t;
        }
      }
      qe = 3;
    }
  }
  function Ac() {
    if (qe === 4 || qe === 3) {
      qe = 0;
      var e = hi;
      hi = null, G1();
      var n = Vn, t = Aa, a = rt, i = Qf, o = (a & 335544064) === a ? 10262 : 10256;
      if ((t.subtreeFlags & o) !== 0 || (t.flags & o) !== 0 ? qe = 5 : (qe = 0, Aa = Vn = null, ap(n, n.pendingLanes)), o = n.pendingLanes, o === 0 && (Vt = null), Br(a), t = t.stateNode, wn && typeof wn.onCommitFiberRoot == "function")
        try {
          wn.onCommitFiberRoot(
            Ni,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (i !== null) {
        t = P.T, o = ne.p, ne.p = 2, P.T = null;
        try {
          for (var c = n.onRecoverableError, h = 0; h < i.length; h++) {
            var g = i[h];
            c(g.value, {
              componentStack: g.stack
            });
          }
        } finally {
          P.T = t, ne.p = o;
        }
      }
      if (i = fi, c = pi, pi = null, i !== null && (fi = null, c === null && (c = []), e !== null))
        for (g = 0; g < i.length; g++)
          t = (0, i[g])(
            c
          ), t !== void 0 && e.finished.finally(t);
      (rt & 3) !== 0 && Zo(), lt(n), o = n.pendingLanes, (a & 261930) !== 0 && (o & 42) !== 0 ? n === Ko ? us++ : (us = 0, Ko = n) : (us = 0, Ko = null), ds(0);
    }
  }
  function ap(e, n) {
    (e.pooledCacheLanes &= n) === 0 && (n = e.pooledCache, n != null && (e.pooledCache = null, Qi(n)));
  }
  function Zo() {
    return hi !== null && (hi.skipTransition(), hi = null), Cc(), zc(), Ac(), Tc();
  }
  function Tc() {
    if (qe !== 5) return !1;
    var e = Vn, n = xc;
    xc = 0;
    var t = Br(rt), a = P.T, i = ne.p;
    try {
      ne.p = 32 > t ? 32 : t, P.T = null, t = wc, wc = null;
      var o = Vn, c = rt;
      if (qe = 0, Aa = Vn = null, rt = 0, (we & 6) !== 0) throw Error(u(331));
      var h = we;
      if (we |= 4, Yf(o.current), qf(
        o,
        o.current,
        c,
        t
      ), we = h, ds(0, !1), wn && typeof wn.onPostCommitFiberRoot == "function")
        try {
          wn.onPostCommitFiberRoot(Ni, o);
        } catch {
        }
      return !0;
    } finally {
      ne.p = i, P.T = a, ap(e, n);
    }
  }
  function ip(e, n, t) {
    n = Mn(t, n), n = Ql(e.stateNode, n, 2), e = qt(e, n, 2), e !== null && (Ei(e, 2), lt(e));
  }
  function Ce(e, n, t) {
    if (e.tag === 3)
      ip(e, e, t);
    else
      for (; n !== null; ) {
        if (n.tag === 3) {
          ip(
            n,
            e,
            t
          );
          break;
        } else if (n.tag === 1) {
          var a = n.stateNode;
          if (typeof n.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Vt === null || !Vt.has(a))) {
            e = Mn(t, e), t = Wh(2), a = qt(n, t, 2), a !== null && (ef(
              t,
              a,
              n,
              e
            ), Ei(a, 2), lt(a));
            break;
          }
        }
        n = n.return;
      }
  }
  function Nc(e, n, t) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new x2();
      var i = /* @__PURE__ */ new Set();
      a.set(n, i);
    } else
      i = a.get(n), i === void 0 && (i = /* @__PURE__ */ new Set(), a.set(n, i));
    i.has(t) || (bc = !0, i.add(t), e = N2.bind(null, e, n, t), n.then(e, e));
  }
  function N2(e, n, t) {
    var a = e.pingCache;
    a !== null && a.delete(n), e.pingedLanes |= e.suspendedLanes & t, e.warmLanes &= ~t, Ee === e && (fe & t) === t && (($e === 4 || $e === 3 && (fe & 62914560) === fe && 300 > xn() - $o) && (we & 2) === 0 ? mi(e, 0) : Ho |= t, di === fe && (di = 0)), lt(e);
  }
  function sp(e, n) {
    n === 0 && (n = Gu()), e = da(e, n), e !== null && (Ei(e, n), lt(e));
  }
  function R2(e) {
    var n = e.memoizedState, t = 0;
    n !== null && (t = n.retryLane), sp(e, t);
  }
  function E2(e, n) {
    var t = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, i = e.memoizedState;
        i !== null && (t = i.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(u(314));
    }
    a !== null && a.delete(n), sp(e, t);
  }
  function D2(e, n) {
    return Dr(e, n);
  }
  var yi = null, bi = null, Rc = !1, Xo = !1, Ec = !1, Xt = 0;
  function lt(e) {
    e !== bi && e.next === null && (bi === null ? yi = bi = e : bi = bi.next = e), Xo = !0, Rc || (Rc = !0, M2());
  }
  function ds(e, n) {
    if (!Ec && Xo) {
      Ec = !0;
      do
        for (var t = !1, a = yi; a !== null; ) {
          if (e !== 0) {
            var i = a.pendingLanes;
            if (i === 0) var o = 0;
            else {
              var c = a.suspendedLanes, h = a.pingedLanes;
              o = (1 << 31 - Sn(42 | e) + 1) - 1, o &= i & ~(c & ~h), o = o & 201326741 ? o & 201326741 | 1 : o ? o | 2 : 0;
            }
            o !== 0 && (t = !0, cp(a, o));
          } else
            o = fe, o = qs(
              a,
              a === Ee ? o : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (o & 3) === 0 || Ri(a, o) || (t = !0, cp(a, o));
          a = a.next;
        }
      while (t);
      Ec = !1;
    }
  }
  function _2() {
    op();
  }
  function op() {
    Xo = Rc = !1;
    var e = 0;
    Xt !== 0 && Q2() && (e = Xt);
    for (var n = xn(), t = null, a = yi; a !== null; ) {
      var i = a.next, o = rp(a, n);
      o === 0 ? (a.next = null, t === null ? yi = i : t.next = i, i === null && (bi = t)) : (t = a, (e !== 0 || (o & 3) !== 0) && (Xo = !0)), a = i;
    }
    qe !== 0 && qe !== 5 || ds(e), Xt !== 0 && (Xt = 0);
  }
  function rp(e, n) {
    for (var t = e.suspendedLanes, a = e.pingedLanes, i = e.expirationTimes, o = e.pendingLanes & -62914561; 0 < o; ) {
      var c = 31 - Sn(o), h = 1 << c, g = i[c];
      g === -1 ? ((h & t) === 0 || (h & a) !== 0) && (i[c] = F1(h, n)) : g <= n && (e.expiredLanes |= h), o &= ~h;
    }
    if (n = Ee, t = fe, t = qs(
      e,
      e === n ? t : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, t === 0 || e === n && (je === 2 || je === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && _r(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((t & 3) === 0 || Ri(e, t)) {
      if (n = t & -t, n === e.callbackPriority) return n;
      switch (a !== null && _r(a), Br(t)) {
        case 2:
        case 8:
          t = Hu;
          break;
        case 32:
          t = Os;
          break;
        case 268435456:
          t = $u;
          break;
        default:
          t = Os;
      }
      return a = lp.bind(null, e), t = Dr(t, a), e.callbackPriority = n, e.callbackNode = t, n;
    }
    return a !== null && a !== null && _r(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function lp(e, n) {
    if (qe !== 0 && qe !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var t = e.callbackNode;
    if (Zo() && e.callbackNode !== t)
      return null;
    var a = fe;
    return a = qs(
      e,
      e === Ee ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (Vf(e, a, n), rp(e, xn()), e.callbackNode != null && e.callbackNode === t ? lp.bind(null, e) : null);
  }
  function cp(e, n) {
    if (Zo()) return null;
    Vf(e, n, !0);
  }
  function M2() {
    V2(function() {
      (we & 6) !== 0 ? Dr(
        qu,
        _2
      ) : op();
    });
  }
  function Dc() {
    if (Xt === 0) {
      var e = va;
      e === 0 && (e = Bs, Bs <<= 1, (Bs & 261888) === 0 && (Bs = 256)), Xt = e;
    }
    return Xt;
  }
  function up(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Ks(e);
  }
  function O2(e, n, t, a, i) {
    if (n === "submit" && t && t.stateNode === i) {
      var o = up(
        (i[gn] || null).action
      ), c = a.submitter;
      c && (n = (n = c[gn] || null) ? up(n.formAction) : c.getAttribute("formAction"), n !== null && (o = n, c = null));
      var h = new Zs(
        "action",
        "action",
        null,
        a,
        i
      );
      e.push({
        event: h,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Xt !== 0) {
                  var g = new FormData(i, c);
                  Hl(
                    t,
                    {
                      pending: !0,
                      data: g,
                      method: i.method,
                      action: o
                    },
                    null,
                    g
                  );
                }
              } else
                typeof o == "function" && (h.preventDefault(), g = new FormData(i, c), Hl(
                  t,
                  {
                    pending: !0,
                    data: g,
                    method: i.method,
                    action: o
                  },
                  o,
                  g
                ));
            },
            currentTarget: i
          }
        ]
      });
    }
  }
  for (var _c = 0; _c < il.length; _c++) {
    var Mc = il[_c], B2 = Mc.toLowerCase(), U2 = Mc[0].toUpperCase() + Mc.slice(1);
    Gn(
      B2,
      "on" + U2
    );
  }
  Gn(Od, "onAnimationEnd"), Gn(Bd, "onAnimationIteration"), Gn(Ud, "onAnimationStart"), Gn("dblclick", "onDoubleClick"), Gn("focusin", "onFocus"), Gn("focusout", "onBlur"), Gn(PS, "onTransitionRun"), Gn(VS, "onTransitionStart"), Gn(ZS, "onTransitionCancel"), Gn(Ld, "onTransitionEnd"), $a("onMouseEnter", ["mouseout", "mouseover"]), $a("onMouseLeave", ["mouseout", "mouseover"]), $a("onPointerEnter", ["pointerout", "pointerover"]), $a("onPointerLeave", ["pointerout", "pointerover"]), la(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), la(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), la("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), la(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), la(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), la(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var hs = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), L2 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(hs)
  );
  function dp(e, n) {
    n = (n & 4) !== 0;
    for (var t = 0; t < e.length; t++) {
      var a = e[t], i = a.event;
      a = a.listeners;
      e: {
        var o = void 0;
        if (n)
          for (var c = a.length - 1; 0 <= c; c--) {
            var h = a[c], g = h.instance, z = h.currentTarget;
            if (h = h.listener, g !== o && i.isPropagationStopped())
              break e;
            o = h, i.currentTarget = z;
            try {
              o(i);
            } catch (R) {
              Fs(R);
            }
            i.currentTarget = null, o = g;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (h = a[c], g = h.instance, z = h.currentTarget, h = h.listener, g !== o && i.isPropagationStopped())
              break e;
            o = h, i.currentTarget = z;
            try {
              o(i);
            } catch (R) {
              Fs(R);
            }
            i.currentTarget = null, o = g;
          }
      }
    }
  }
  function de(e, n) {
    var t = n[Xu];
    t === void 0 && (t = n[Xu] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    t.has(a) || (hp(n, e, 2, !1), t.add(a));
  }
  function Oc(e, n, t) {
    var a = 0;
    n && (a |= 4), hp(
      t,
      e,
      a,
      n
    );
  }
  var Io = "_reactListening" + Math.random().toString(36).slice(2);
  function Bc(e) {
    if (!e[Io]) {
      e[Io] = !0, Ju.forEach(function(t) {
        t !== "selectionchange" && (L2.has(t) || Oc(t, !1, e), Oc(t, !0, e));
      });
      var n = e.nodeType === 9 ? e : e.ownerDocument;
      n === null || n[Io] || (n[Io] = !0, Oc("selectionchange", !1, n));
    }
  }
  function hp(e, n, t, a) {
    switch (ng(n)) {
      case 2:
        var i = Rj;
        break;
      case 8:
        i = Ej;
        break;
      default:
        i = tu;
    }
    t = i.bind(
      null,
      n,
      t,
      e
    ), i = void 0, !Kr || n !== "touchstart" && n !== "touchmove" && n !== "wheel" || (i = !0), a ? i !== void 0 ? e.addEventListener(n, t, {
      capture: !0,
      passive: i
    }) : e.addEventListener(n, t, !0) : i !== void 0 ? e.addEventListener(n, t, {
      passive: i
    }) : e.addEventListener(n, t, !1);
  }
  function Uc(e, n, t, a, i) {
    var o = a;
    if ((n & 1) === 0 && (n & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var h = a.stateNode.containerInfo;
          if (h === i) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var g = c.tag;
              if ((g === 3 || g === 4) && c.stateNode.containerInfo === i)
                return;
              c = c.return;
            }
          for (; h !== null; ) {
            if (c = ra(h), c === null) return;
            if (g = c.tag, g === 5 || g === 6 || g === 26 || g === 27) {
              a = o = c;
              continue e;
            }
            h = h.parentNode;
          }
        }
        a = a.return;
      }
    dd(function() {
      var z = o, R = Yr(t), D = [];
      e: {
        var j = qd.get(e);
        if (j !== void 0) {
          var N = Zs, L = e;
          switch (e) {
            case "keypress":
              if (Ps(t) === 0) break e;
            case "keydown":
            case "keyup":
              N = wS;
              break;
            case "focusin":
              L = "focus", N = Zr;
              break;
            case "focusout":
              L = "blur", N = Zr;
              break;
            case "beforeblur":
            case "afterblur":
              N = Zr;
              break;
            case "click":
              if (t.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              N = pd;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              N = uS;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              N = AS;
              break;
            case Od:
            case Bd:
            case Ud:
              N = fS;
              break;
            case Ld:
              N = NS;
              break;
            case "scroll":
            case "scrollend":
              N = lS;
              break;
            case "wheel":
              N = ES;
              break;
            case "copy":
            case "cut":
            case "paste":
              N = gS;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              N = md;
              break;
            case "submit":
              N = CS;
              break;
            case "toggle":
            case "beforetoggle":
              N = _S;
          }
          var G = (n & 4) !== 0, se = !G && (e === "scroll" || e === "scrollend"), C = G ? j !== null ? j + "Capture" : null : j;
          G = [];
          for (var x = z, T; x !== null; ) {
            var E = x;
            if (T = E.stateNode, E = E.tag, E !== 5 && E !== 26 && E !== 27 || T === null || C === null || (E = Mi(x, C), E != null && G.push(
              fs(x, E, T)
            )), se) break;
            x = x.return;
          }
          0 < G.length && (j = new N(
            j,
            L,
            null,
            t,
            R
          ), D.push({ event: j, listeners: G }));
        }
      }
      if ((n & 7) === 0) {
        e: {
          if (N = e === "mouseover" || e === "pointerover", j = e === "mouseout" || e === "pointerout", N && t !== $r && (L = t.relatedTarget || t.fromElement) && (ra(L) || L[La]))
            break e;
          (j || N) && (L = R.window === R ? R : (N = R.ownerDocument) ? N.defaultView || N.parentWindow : window, j ? (N = t.relatedTarget || t.toElement, j = z, N = N ? ra(N) : null, N !== null && (se = m(N), G = N.tag, N !== se || G !== 5 && G !== 27 && G !== 6) && (N = null)) : (j = null, N = z), j !== N && (G = pd, E = "onMouseLeave", C = "onMouseEnter", x = "mouse", (e === "pointerout" || e === "pointerover") && (G = md, E = "onPointerLeave", C = "onPointerEnter", x = "pointer"), se = j == null ? L : _i(j), T = N == null ? L : _i(N), L = new G(
            E,
            x + "leave",
            j,
            t,
            R
          ), L.target = se, L.relatedTarget = T, E = null, ra(R) === z && (G = new G(
            C,
            x + "enter",
            N,
            t,
            R
          ), G.target = T, G.relatedTarget = se, E = G), se = E, G = j && N ? Ae(
            j,
            N,
            q2
          ) : null, j !== null && fp(
            D,
            L,
            j,
            G,
            !1
          ), N !== null && se !== null && fp(
            D,
            se,
            N,
            G,
            !0
          )));
        }
        e: {
          if (j = z ? _i(z) : window, N = j.nodeName && j.nodeName.toLowerCase(), N === "select" || N === "input" && j.type === "file")
            var Y = jd;
          else if (wd(j))
            if (Cd)
              Y = GS;
            else {
              Y = $S;
              var pe = HS;
            }
          else
            N = j.nodeName, !N || N.toLowerCase() !== "input" || j.type !== "checkbox" && j.type !== "radio" ? z && Hr(z.elementType) && (Y = jd) : Y = YS;
          if (Y && (Y = Y(e, z))) {
            Sd(
              D,
              Y,
              t,
              R
            );
            break e;
          }
          pe && pe(e, j, z);
        }
        switch (pe = z ? _i(z) : window, e) {
          case "focusin":
            (wd(pe) || pe.contentEditable === "true") && (Va = pe, nl = z, Yi = null);
            break;
          case "focusout":
            Yi = nl = Va = null;
            break;
          case "mousedown":
            tl = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            tl = !1, _d(D, t, R);
            break;
          case "selectionchange":
            if (QS) break;
          case "keydown":
          case "keyup":
            _d(D, t, R);
        }
        var X;
        if (Ir)
          e: {
            switch (e) {
              case "compositionstart":
                var ee = "onCompositionStart";
                break e;
              case "compositionend":
                ee = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ee = "onCompositionUpdate";
                break e;
            }
            ee = void 0;
          }
        else
          Pa ? kd(e, t) && (ee = "onCompositionEnd") : e === "keydown" && t.keyCode === 229 && (ee = "onCompositionStart");
        ee && (vd && t.locale !== "ko" && (Pa || ee !== "onCompositionStart" ? ee === "onCompositionEnd" && Pa && (X = hd()) : (Rt = R, Qr = "value" in Rt ? Rt.value : Rt.textContent, Pa = !0)), pe = Fo(z, ee), 0 < pe.length && (ee = new gd(
          ee,
          e,
          null,
          t,
          R
        ), D.push({ event: ee, listeners: pe }), X ? ee.data = X : (X = xd(t), X !== null && (ee.data = X)))), (X = OS ? BS(e, t) : US(e, t)) && (ee = Fo(z, "onBeforeInput"), 0 < ee.length && (pe = new gd(
          "onBeforeInput",
          "beforeinput",
          null,
          t,
          R
        ), D.push({
          event: pe,
          listeners: ee
        }), pe.data = X)), O2(
          D,
          e,
          z,
          t,
          R
        );
      }
      dp(D, n);
    });
  }
  function fs(e, n, t) {
    return {
      instance: e,
      listener: n,
      currentTarget: t
    };
  }
  function Fo(e, n) {
    for (var t = n + "Capture", a = []; e !== null; ) {
      var i = e, o = i.stateNode;
      if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || o === null || (i = Mi(e, t), i != null && a.unshift(
        fs(e, i, o)
      ), i = Mi(e, n), i != null && a.push(
        fs(e, i, o)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function q2(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function fp(e, n, t, a, i) {
    for (var o = n._reactName, c = []; t !== null && t !== a; ) {
      var h = t, g = h.alternate, z = h.stateNode;
      if (h = h.tag, g !== null && g === a) break;
      h !== 5 && h !== 26 && h !== 27 || z === null || (g = z, i ? (z = Mi(t, o), z != null && c.unshift(
        fs(t, z, g)
      )) : i || (z = Mi(t, o), z != null && c.push(
        fs(t, z, g)
      ))), t = t.return;
    }
    c.length !== 0 && e.push({ event: n, listeners: c });
  }
  var H2 = /\r\n?/g, $2 = /\u0000|\uFFFD/g;
  function pp(e) {
    return (typeof e == "string" ? e : "" + e).replace(H2, `
`).replace($2, "");
  }
  function gp(e, n) {
    return n = pp(n), pp(e) === n;
  }
  function ze(e, n, t, a, i, o) {
    switch (t) {
      case "children":
        if (typeof a == "string")
          n === "body" || n === "textarea" && a === "" || Ga(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          n !== "body" && Ga(e, "" + a);
        else return;
        break;
      case "className":
        Gs(e, "class", a);
        break;
      case "tabIndex":
        Gs(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Gs(e, t, a);
        break;
      case "style":
        cd(e, a, o);
        return;
      case "data":
        if (n !== "object") {
          Gs(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (n !== "a" || t !== "href")) {
          e.removeAttribute(t);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(t);
          break;
        }
        a = Ks(a), e.setAttribute(t, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            t,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof o == "function" && (t === "formAction" ? (n !== "input" && ze(e, n, "name", i.name, i, null), ze(
            e,
            n,
            "formEncType",
            i.formEncType,
            i,
            null
          ), ze(
            e,
            n,
            "formMethod",
            i.formMethod,
            i,
            null
          ), ze(
            e,
            n,
            "formTarget",
            i.formTarget,
            i,
            null
          )) : (ze(e, n, "encType", i.encType, i, null), ze(e, n, "method", i.method, i, null), ze(e, n, "target", i.target, i, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(t);
          break;
        }
        a = Ks(a), e.setAttribute(t, a);
        break;
      case "onClick":
        a != null && (e.onclick = Jn);
        return;
      case "onScroll":
        a != null && de("scroll", e);
        return;
      case "onScrollEnd":
        a != null && de("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(u(61));
          if (t = a.__html, t != null) {
            if (i.children != null) throw Error(u(60));
            (o != null ? o.__html : void 0) !== t && (e.innerHTML = t);
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        t = Ks(a), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          t
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(t, a) : e.removeAttribute(t);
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
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(t, "") : e.removeAttribute(t);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(t, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(t, a) : e.removeAttribute(t);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(t, a) : e.removeAttribute(t);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(t) : e.setAttribute(t, a);
        break;
      case "popover":
        de("beforetoggle", e), de("toggle", e), Ys(e, "popover", a);
        break;
      case "xlinkActuate":
        ht(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        ht(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        ht(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        ht(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        ht(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        ht(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        ht(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        ht(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        ht(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Ys(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N")
          t = oS.get(t) || t, Ys(e, t, a);
        else return;
    }
    be = !0;
  }
  function Lc(e, n, t, a, i, o) {
    switch (t) {
      case "style":
        cd(e, a, o);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(u(61));
          if (t = a.__html, t != null) {
            if (i.children != null) throw Error(u(60));
            (o != null ? o.__html : void 0) !== t && (e.innerHTML = t);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Ga(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ga(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && de("scroll", e);
        return;
      case "onScrollEnd":
        a != null && de("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = Jn);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Wu.hasOwnProperty(t))
          e: {
            if (t[0] === "o" && t[1] === "n" && (i = t.endsWith("Capture"), o = t.slice(2, i ? t.length - 7 : void 0), n = e[gn] || null, n = n != null ? n[t] : null, typeof n == "function" && e.removeEventListener(o, n, i), typeof a == "function")) {
              typeof n != "function" && n !== null && (t in e ? e[t] = null : e.hasAttribute(t) && e.removeAttribute(t)), e.addEventListener(o, a, i);
              break e;
            }
            be = !0, t in e ? e[t] = a : a === !0 ? e.setAttribute(t, "") : Ys(e, t, a);
          }
        return;
    }
    be = !0;
  }
  function rn(e, n, t) {
    switch (n) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        de("error", e), de("load", e);
        var a = !1, i = !1, o;
        for (o in t)
          if (t.hasOwnProperty(o)) {
            var c = t[o];
            if (c != null)
              switch (o) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(u(137, n));
                default:
                  ze(e, n, o, c, t, null);
              }
          }
        i && ze(e, n, "srcSet", t.srcSet, t, null), a && ze(e, n, "src", t.src, t, null);
        return;
      case "input":
        de("invalid", e);
        var h = o = c = i = null, g = null, z = null;
        for (a in t)
          if (t.hasOwnProperty(a)) {
            var R = t[a];
            if (R != null)
              switch (a) {
                case "name":
                  i = R;
                  break;
                case "type":
                  c = R;
                  break;
                case "checked":
                  g = R;
                  break;
                case "defaultChecked":
                  z = R;
                  break;
                case "value":
                  o = R;
                  break;
                case "defaultValue":
                  h = R;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (R != null)
                    throw Error(u(137, n));
                  break;
                default:
                  ze(e, n, a, R, t, null);
              }
          }
        sd(
          e,
          o,
          h,
          g,
          z,
          c,
          i,
          !1
        );
        return;
      case "select":
        de("invalid", e), a = c = o = null;
        for (i in t)
          if (t.hasOwnProperty(i) && (h = t[i], h != null))
            switch (i) {
              case "value":
                o = h;
                break;
              case "defaultValue":
                c = h;
                break;
              case "multiple":
                a = h;
              default:
                ze(e, n, i, h, t, null);
            }
        n = o, t = c, e.multiple = !!a, n != null ? Ya(e, !!a, n, !1) : t != null && Ya(e, !!a, t, !0);
        return;
      case "textarea":
        de("invalid", e), o = i = a = null;
        for (c in t)
          if (t.hasOwnProperty(c) && (h = t[c], h != null))
            switch (c) {
              case "value":
                a = h;
                break;
              case "defaultValue":
                i = h;
                break;
              case "children":
                o = h;
                break;
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(u(91));
                break;
              default:
                ze(e, n, c, h, t, null);
            }
        rd(e, a, i, o);
        return;
      case "option":
        for (g in t)
          if (t.hasOwnProperty(g) && (a = t[g], a != null))
            switch (g) {
              case "selected":
                e.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                ze(e, n, g, a, t, null);
            }
        return;
      case "dialog":
        de("beforetoggle", e), de("toggle", e), de("cancel", e), de("close", e);
        break;
      case "iframe":
      case "object":
        de("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < hs.length; a++)
          de(hs[a], e);
        break;
      case "image":
        de("error", e), de("load", e);
        break;
      case "details":
        de("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        de("error", e), de("load", e);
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
        for (z in t)
          if (t.hasOwnProperty(z) && (a = t[z], a != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, n));
              default:
                ze(e, n, z, a, t, null);
            }
        return;
      default:
        if (Hr(n)) {
          for (R in t)
            t.hasOwnProperty(R) && (a = t[R], a !== void 0 && Lc(
              e,
              n,
              R,
              a,
              t,
              void 0
            ));
          return;
        }
    }
    for (h in t)
      t.hasOwnProperty(h) && (a = t[h], a != null && ze(e, n, h, a, t, null));
  }
  var Y2 = {};
  function G2(e, n, t, a) {
    switch (n) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var i = null, o = null, c = null, h = null, g = null, z = null, R = null;
        for (N in t) {
          var D = t[N];
          if (t.hasOwnProperty(N) && D != null)
            switch (N) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                g = D;
              default:
                a.hasOwnProperty(N) || ze(e, n, N, null, a, D);
            }
        }
        for (var j in a) {
          var N = a[j];
          if (D = t[j], a.hasOwnProperty(j) && (N != null || D != null))
            switch (j) {
              case "type":
                N !== D && (be = !0), o = N;
                break;
              case "name":
                N !== D && (be = !0), i = N;
                break;
              case "checked":
                N !== D && (be = !0), z = N;
                break;
              case "defaultChecked":
                N !== D && (be = !0), R = N;
                break;
              case "value":
                N !== D && (be = !0), c = N;
                break;
              case "defaultValue":
                N !== D && (be = !0), h = N;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null)
                  throw Error(u(137, n));
                break;
              default:
                N !== D && ze(
                  e,
                  n,
                  j,
                  N,
                  a,
                  D
                );
            }
        }
        Lr(
          e,
          c,
          h,
          g,
          z,
          R,
          o,
          i
        );
        return;
      case "select":
        N = c = h = j = null;
        for (o in t)
          if (g = t[o], t.hasOwnProperty(o) && g != null)
            switch (o) {
              case "value":
                break;
              case "multiple":
                N = g;
              default:
                a.hasOwnProperty(o) || ze(
                  e,
                  n,
                  o,
                  null,
                  a,
                  g
                );
            }
        for (i in a)
          if (o = a[i], g = t[i], a.hasOwnProperty(i) && (o != null || g != null))
            switch (i) {
              case "value":
                o !== g && (be = !0), j = o;
                break;
              case "defaultValue":
                o !== g && (be = !0), h = o;
                break;
              case "multiple":
                o !== g && (be = !0), c = o;
              default:
                o !== g && ze(
                  e,
                  n,
                  i,
                  o,
                  a,
                  g
                );
            }
        n = h, t = c, a = N, j != null ? Ya(e, !!t, j, !1) : !!a != !!t && (n != null ? Ya(e, !!t, n, !0) : Ya(e, !!t, t ? [] : "", !1));
        return;
      case "textarea":
        N = j = null;
        for (h in t)
          if (i = t[h], t.hasOwnProperty(h) && i != null && !a.hasOwnProperty(h))
            switch (h) {
              case "value":
                break;
              case "children":
                break;
              default:
                ze(e, n, h, null, a, i);
            }
        for (c in a)
          if (i = a[c], o = t[c], a.hasOwnProperty(c) && (i != null || o != null))
            switch (c) {
              case "value":
                i !== o && (be = !0), j = i;
                break;
              case "defaultValue":
                i !== o && (be = !0), N = i;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(u(91));
                break;
              default:
                i !== o && ze(e, n, c, i, a, o);
            }
        od(e, j, N);
        return;
      case "option":
        for (var L in t)
          if (j = t[L], t.hasOwnProperty(L) && j != null && !a.hasOwnProperty(L))
            switch (L) {
              case "selected":
                e.selected = !1;
                break;
              default:
                ze(
                  e,
                  n,
                  L,
                  null,
                  a,
                  j
                );
            }
        for (g in a)
          if (j = a[g], N = t[g], a.hasOwnProperty(g) && j !== N && (j != null || N != null))
            switch (g) {
              case "selected":
                j !== N && (be = !0), e.selected = j && typeof j != "function" && typeof j != "symbol";
                break;
              default:
                ze(
                  e,
                  n,
                  g,
                  j,
                  a,
                  N
                );
            }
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
        for (var G in t)
          j = t[G], t.hasOwnProperty(G) && j != null && !a.hasOwnProperty(G) && ze(e, n, G, null, a, j);
        for (z in a)
          if (j = a[z], N = t[z], a.hasOwnProperty(z) && j !== N && (j != null || N != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (j != null)
                  throw Error(u(137, n));
                break;
              default:
                ze(
                  e,
                  n,
                  z,
                  j,
                  a,
                  N
                );
            }
        return;
      default:
        if (Hr(n)) {
          for (var se in t)
            j = t[se], t.hasOwnProperty(se) && j !== void 0 && !a.hasOwnProperty(se) && Lc(
              e,
              n,
              se,
              void 0,
              a,
              j
            );
          for (R in a)
            j = a[R], N = t[R], !a.hasOwnProperty(R) || j === N || j === void 0 && N === void 0 || Lc(
              e,
              n,
              R,
              j,
              a,
              N
            );
          return;
        }
    }
    for (var C in t)
      j = t[C], t.hasOwnProperty(C) && j != null && !a.hasOwnProperty(C) && ze(e, n, C, null, a, j);
    for (D in a)
      j = a[D], N = t[D], !a.hasOwnProperty(D) || j === N || j == null && N == null || ze(e, n, D, j, a, N);
  }
  function mp(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function K2() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, n = 0, t = performance.getEntriesByType("resource"), a = 0; a < t.length; a++) {
        var i = t[a], o = i.transferSize, c = i.initiatorType, h = i.duration;
        if (o && h && mp(c)) {
          for (c = 0, h = i.responseEnd, a += 1; a < t.length; a++) {
            var g = t[a], z = g.startTime;
            if (z > h) break;
            var R = g.transferSize, D = g.initiatorType;
            R && mp(D) && (g = g.responseEnd, c += R * (g < h ? 1 : (h - z) / (g - z)));
          }
          if (--a, n += 8 * (o + c) / (i.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return n / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var qc = null, Hc = null;
  function ps(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function vp(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function yp(e, n) {
    if (e === 0)
      switch (n) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && n === "foreignObject" ? 0 : e;
  }
  function bp(e, n, t, a) {
    return t = ps(
      t
    ).createElement(e), t[nn] = a, t[gn] = n, rn(t, e, n), Ie(t), t;
  }
  function $c(e, n) {
    return e === "textarea" || e === "noscript" || typeof n.children == "string" || typeof n.children == "number" || typeof n.children == "bigint" || typeof n.dangerouslySetInnerHTML == "object" && n.dangerouslySetInnerHTML !== null && n.dangerouslySetInnerHTML.__html != null;
  }
  var Yc = null;
  function Q2() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Yc ? !1 : (Yc = e, !0) : (Yc = null, !1);
  }
  var Gc = typeof setTimeout == "function" ? setTimeout : void 0, P2 = typeof clearTimeout == "function" ? clearTimeout : void 0, kp = typeof Promise == "function" ? Promise : void 0, xp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Gc, V2 = typeof queueMicrotask == "function" ? queueMicrotask : typeof kp < "u" ? function(e) {
    return kp.resolve(null).then(e).catch(Z2);
  } : Gc;
  function Z2(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function It(e) {
    return e === "head";
  }
  function wp(e, n) {
    var t = n, a = 0;
    do {
      var i = t.nextSibling;
      if (e.removeChild(t), i && i.nodeType === 8)
        if (t = i.data, t === "/$" || t === "/&") {
          if (a === 0) {
            e.removeChild(i), zi(n);
            return;
          }
          a--;
        } else if (t === "$" || t === "$?" || t === "$~" || t === "$!" || t === "&")
          a++;
        else if (t === "html")
          Fc(
            e.ownerDocument.documentElement
          );
        else if (t === "head") {
          t = e.ownerDocument.head, Fc(t);
          for (var o = t.firstChild; o; ) {
            var c = o.nextSibling, h = o.nodeName;
            o[Di] || h === "SCRIPT" || h === "STYLE" || h === "LINK" && o.rel.toLowerCase() === "stylesheet" || t.removeChild(o), o = c;
          }
        } else
          t === "body" && Fc(e.ownerDocument.body);
      t = i;
    } while (t);
    zi(n);
  }
  function Sp(e, n) {
    var t = e;
    e = 0;
    do {
      var a = t.nextSibling;
      if (t.nodeType === 1 ? n ? (t._stashedDisplay = t.style.display, t.style.display = "none") : (t.style.display = t._stashedDisplay || "", t.getAttribute("style") === "" && t.removeAttribute("style")) : t.nodeType === 3 && (n ? (t._stashedText = t.nodeValue, t.nodeValue = "") : t.nodeValue = t._stashedText || ""), a && a.nodeType === 8)
        if (t = a.data, t === "/$") {
          if (e === 0) break;
          e--;
        } else
          t !== "$" && t !== "$?" && t !== "$~" && t !== "$!" || e++;
      t = a;
    } while (t);
  }
  function jp(e, n, t) {
    if (n = CSS.escape(n) !== n ? "r-" + btoa(n).replace(/=/g, "") : n, e.style.viewTransitionName = n, t != null && (e.style.viewTransitionClass = t), t = getComputedStyle(e), t.display === "inline") {
      if (n = e.getClientRects(), n.length === 1) var a = 1;
      else
        for (var i = a = 0; i < n.length; i++) {
          var o = n[i];
          0 < o.width && 0 < o.height && a++;
        }
      a === 1 && (e = e.style, e.display = n.length === 1 ? "inline-block" : "block", e.marginTop = "-" + t.paddingTop, e.marginBottom = "-" + t.paddingBottom);
    }
  }
  function Cp(e, n) {
    e = e.style, n = n.style;
    var t = n != null ? n.hasOwnProperty("viewTransitionName") ? n.viewTransitionName : n.hasOwnProperty("view-transition-name") ? n["view-transition-name"] : null : null;
    e.viewTransitionName = t == null || typeof t == "boolean" ? "" : ("" + t).trim(), t = n != null ? n.hasOwnProperty("viewTransitionClass") ? n.viewTransitionClass : n.hasOwnProperty("view-transition-class") ? n["view-transition-class"] : null : null, e.viewTransitionClass = t == null || typeof t == "boolean" ? "" : ("" + t).trim(), e.display === "inline-block" && (n == null ? e.display = e.margin = "" : (t = n.display, e.display = t == null || typeof t == "boolean" ? "" : t, t = n.margin, t != null ? e.margin = t : (t = n.hasOwnProperty("marginTop") ? n.marginTop : n["margin-top"], e.marginTop = t == null || typeof t == "boolean" ? "" : t, n = n.hasOwnProperty("marginBottom") ? n.marginBottom : n["margin-bottom"], e.marginBottom = n == null || typeof n == "boolean" ? "" : n)));
  }
  function X2(e, n, t) {
    return t = t.ownerDocument.defaultView, {
      rect: e,
      abs: n.position === "absolute" || n.position === "fixed",
      clip: n.clipPath !== "none" || n.overflow !== "visible" || n.filter !== "none" || n.mask !== "none" || n.mask !== "none" || n.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= t.innerHeight && e.left <= t.innerWidth
    };
  }
  function Kc(e) {
    var n = e.getBoundingClientRect(), t = getComputedStyle(e);
    return X2(n, t, e);
  }
  function I2(e) {
    return e.documentElement.clientHeight;
  }
  function F2(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function J2(e, n, t, a, i, o, c, h, g) {
    var z = n.nodeType === 9 ? n : n.ownerDocument;
    try {
      var R = z.startViewTransition({
        update: function() {
          var j = z.defaultView, N = j.navigation && j.navigation.transition, L = z.fonts.status;
          a();
          var G = [];
          if (L === "loaded" && (I2(z), z.fonts.status === "loading" && G.push(z.fonts.ready)), L = G.length, e !== null)
            for (var se = e.suspenseyImages, C = 0, x = 0; x < se.length; x++) {
              var T = se[x];
              if (!T.complete) {
                var E = T.getBoundingClientRect();
                if (0 < E.bottom && 0 < E.right && E.top < j.innerHeight && E.left < j.innerWidth) {
                  if (C += Pp(T), C > er) {
                    G.length = L;
                    break;
                  }
                  T = new Promise(
                    F2.bind(T)
                  ), G.push(T);
                }
              }
            }
          if (0 < G.length)
            return j = Promise.race([
              Promise.all(G),
              new Promise(function(Y) {
                return setTimeout(Y, 500);
              })
            ]).then(i, i), (N ? Promise.allSettled([N.finished, j]) : j).then(o, o);
          if (i(), N)
            return N.finished.then(
              o,
              o
            );
          o();
        },
        types: t
      });
      z.__reactViewTransition = R;
      var D = [];
      return R.ready.then(
        function() {
          for (var j = z.documentElement.getAnimations({
            subtree: !0
          }), N = 0; N < j.length; N++) {
            var L = j[N], G = L.effect, se = G.pseudoElement;
            if (se != null && se.startsWith("::view-transition")) {
              D.push(L), L = G.getKeyframes();
              for (var C = se = void 0, x = !0, T = 0; T < L.length; T++) {
                var E = L[T], Y = E.width;
                if (se === void 0) se = Y;
                else if (se !== Y) {
                  x = !1;
                  break;
                }
                if (Y = E.height, C === void 0) C = Y;
                else if (C !== Y) {
                  x = !1;
                  break;
                }
                delete E.width, delete E.height, E.transform === "none" && delete E.transform;
              }
              x && se !== void 0 && C !== void 0 && (G.setKeyframes(L), x = getComputedStyle(
                G.target,
                G.pseudoElement
              ), x.width !== se || x.height !== C) && (x = L[0], x.width = se, x.height = C, x = L[L.length - 1], x.width = se, x.height = C, G.setKeyframes(L));
            }
          }
          c();
        },
        function(j) {
          z.__reactViewTransition === R && (z.__reactViewTransition = null);
          try {
            if (typeof j == "object" && j !== null)
              switch (j.name) {
                case "InvalidStateError":
                  (j.message === "View transition was skipped because document visibility state is hidden." || j.message === "Skipping view transition because document visibility state has become hidden." || j.message === "Skipping view transition because viewport size changed." || j.message === "Transition was aborted because of invalid state") && (j = null);
              }
            j !== null && g(j);
          } finally {
            a(), i(), c();
          }
        }
      ), R.finished.finally(function() {
        for (var j = 0; j < D.length; j++)
          D[j].cancel();
        z.__reactViewTransition === R && (z.__reactViewTransition = null), h();
      }), R;
    } catch {
      return a(), i(), c(), null;
    }
  }
  function Ta(e, n) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + n + ")";
  }
  Ta.prototype.animate = function(e, n) {
    return n = typeof n == "number" ? { duration: n } : Q({}, n), n.pseudoElement = this._selector, this._scope.animate(e, n);
  }, Ta.prototype.getAnimations = function() {
    for (var e = this._scope, n = this._selector, t = e.getAnimations({ subtree: !0 }), a = [], i = 0; i < t.length; i++) {
      var o = t[i].effect;
      o !== null && o.target === e && o.pseudoElement === n && a.push(t[i]);
    }
    return a;
  }, Ta.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function zp(e) {
    return {
      name: e,
      group: new Ta("group", e),
      imagePair: new Ta("image-pair", e),
      old: new Ta("old", e),
      new: new Ta("new", e)
    };
  }
  function En(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  En.prototype.addEventListener = function(e, n, t) {
    var a = null, i = null;
    if (!(t != null && typeof t != "boolean" && (a = t.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var o = this._eventListeners;
      if (Tp(o, e, n, t) === -1) {
        var c = this, h = n;
        t != null && typeof t != "boolean" && t.once === !0 && (h = function(g) {
          c.removeEventListener(
            e,
            n,
            t
          ), typeof n == "function" ? n.call(this, g) : n.handleEvent(g);
        }), a !== null && (i = c.removeEventListener.bind(
          c,
          e,
          n,
          t
        ), a.addEventListener("abort", i, { once: !0 }), i = a.removeEventListener.bind(a, "abort", i)), a = ki(t), o.push({
          type: e,
          listener: n,
          optionsOrUseCapture: t,
          attachedListener: h,
          cleanup: i
        }), y(
          this._fragmentFiber.child,
          !1,
          W2,
          e,
          h,
          a
        );
      }
      this._eventListeners = o;
    }
  };
  function W2(e, n, t, a) {
    return V(e).addEventListener(
      n,
      t,
      a
    ), !1;
  }
  En.prototype.removeEventListener = function(e, n, t) {
    var a = this._eventListeners;
    if (a !== null && (n = Tp(
      a,
      e,
      n,
      t
    ), n !== -1)) {
      var i = a[n];
      t = i.attachedListener;
      var o = i.cleanup;
      i = ki(i.optionsOrUseCapture), y(
        this._fragmentFiber.child,
        !1,
        ej,
        e,
        t,
        i
      ), a.splice(n, 1), o !== null && o();
    }
  };
  function ej(e, n, t, a) {
    return V(e).removeEventListener(
      n,
      t,
      a
    ), !1;
  }
  function ki(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Ap(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Tp(e, n, t, a) {
    if (e.length === 0) return -1;
    a = Ap(a);
    for (var i = 0; i < e.length; i++) {
      var o = e[i];
      if (o.type === n && o.listener === t && Ap(o.optionsOrUseCapture) === a)
        return i;
    }
    return -1;
  }
  En.prototype.dispatchEvent = function(e) {
    var n = _(
      this._fragmentFiber
    );
    if (n === null) return !0;
    n = V(n);
    var t = this._eventListeners;
    if (t !== null && 0 < t.length || !e.bubbles) {
      var a = n.nodeType === 9 ? n.createComment("") : document.createTextNode("");
      if (t)
        for (var i = 0; i < t.length; i++) {
          var o = t[i];
          a.addEventListener(
            o.type,
            o.attachedListener,
            ki(o.optionsOrUseCapture)
          );
        }
      if (n.appendChild(a), e = a.dispatchEvent(e), t)
        for (i = 0; i < t.length; i++)
          o = t[i], a.removeEventListener(
            o.type,
            o.attachedListener,
            ki(o.optionsOrUseCapture)
          );
      return n.removeChild(a), e;
    }
    return n.dispatchEvent(e);
  }, En.prototype.focus = function(e) {
    y(
      this._fragmentFiber.child,
      !0,
      Np,
      e,
      void 0,
      void 0
    );
  };
  function Np(e, n) {
    return e.tag === 6 ? !1 : (e = V(e), hj(e, n));
  }
  En.prototype.focusLast = function(e) {
    var n = [];
    y(
      this._fragmentFiber.child,
      !0,
      Qc,
      n,
      void 0,
      void 0
    );
    for (var t = n.length - 1; 0 <= t && !Np(n[t], e); t--) ;
  };
  function Qc(e, n) {
    return n.push(e), !1;
  }
  En.prototype.blur = function() {
    var e = _(
      this._fragmentFiber
    );
    e !== null && (e = V(e), e = ps(e).activeElement, e !== null && y(
      this._fragmentFiber.child,
      !1,
      nj,
      e,
      void 0,
      void 0
    ));
  };
  function nj(e, n) {
    return e.tag === 6 ? !1 : (e = V(e), e === n || e.contains(n) ? (n.blur(), !0) : !1);
  }
  En.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), y(
      this._fragmentFiber.child,
      !1,
      tj,
      e,
      void 0,
      void 0
    );
  };
  function tj(e, n) {
    return e.tag === 6 || (e = V(e), n.observe(e)), !1;
  }
  En.prototype.unobserveUsing = function(e) {
    var n = this._observers;
    if (n !== null && n.has(e)) {
      n.delete(e), y(
        this._fragmentFiber.child,
        !1,
        aj,
        e,
        void 0,
        void 0
      );
      for (var t = n = 0; t < Zn.length; t++) {
        var a = Zn[t];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : Zn[n++] = a;
      }
      Zn.length = n;
    }
  };
  function aj(e, n) {
    return e.tag === 6 || (e = V(e), n.unobserve(e)), !1;
  }
  var Zn = [], Pc = !1;
  function ij(e, n, t) {
    Zn.push({
      fragmentInstance: e,
      observer: n,
      instance: t
    }), Pc || (Pc = !0, fj(function() {
      Pc = !1;
      var a = Zn;
      Zn = [];
      for (var i = 0; i < a.length; i++) {
        var o = a[i];
        o.observer.unobserve(o.instance);
      }
    }));
  }
  En.prototype.getClientRects = function() {
    var e = [];
    return y(
      this._fragmentFiber.child,
      !1,
      sj,
      e,
      void 0,
      void 0
    ), e;
  };
  function sj(e, n) {
    if (e.tag === 6) {
      e = e.stateNode;
      var t = e.ownerDocument.createRange();
      t.selectNodeContents(e), n.push.apply(n, t.getClientRects());
    } else
      e = V(e), n.push.apply(n, e.getClientRects());
    return !1;
  }
  En.prototype.getRootNode = function(e) {
    var n = _(
      this._fragmentFiber
    );
    return n === null ? this : V(n).getRootNode(e);
  }, En.prototype.compareDocumentPosition = function(e) {
    var n = _(
      this._fragmentFiber
    );
    if (n === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var t = [];
    y(
      this._fragmentFiber.child,
      !1,
      Qc,
      t,
      void 0,
      void 0
    );
    var a = V(n);
    if (t.length === 0) {
      if (t = a, U(this._fragmentFiber)) {
        e: {
          for (n = this._fragmentFiber.return; n !== null; ) {
            if (n.tag === 4) {
              n = n.stateNode.containerInfo;
              break e;
            }
            if (n.tag === 3 || n.tag === 5 || n.tag === 27)
              break;
            n = n.return;
          }
          n = null;
        }
        n != null && (t = n);
      }
      n = this._fragmentFiber;
      var i = a = t.compareDocumentPosition(e);
      return t === e ? i = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (t = F(n)[1], t === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = V(t).compareDocumentPosition(
        e
      ), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    n = V(t[0]), i = V(t[t.length - 1]);
    var o = U(this._fragmentFiber) ? n.parentElement : a;
    if (o == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = o.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY, o = o.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = n.compareDocumentPosition(e), h = i.compareDocumentPosition(e), g = c & Node.DOCUMENT_POSITION_CONTAINED_BY || h & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return h = a && o && c & Node.DOCUMENT_POSITION_FOLLOWING && h & Node.DOCUMENT_POSITION_PRECEDING, n = a && n === e || o && i === e || g || h ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && n === e || !o && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, n & Node.DOCUMENT_POSITION_DISCONNECTED || n & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || oj(
      n,
      this._fragmentFiber,
      t[0],
      t[t.length - 1],
      e
    ) ? n : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function oj(e, n, t, a, i) {
    var o = ra(i);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (t = !!o)
        e: {
          for (; o !== null; ) {
            if (o.tag === 7 && (o === n || o.alternate === n)) {
              t = !0;
              break e;
            }
            o = o.return;
          }
          t = !1;
        }
      return t;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (o === null)
        return o = i.ownerDocument, i === o || i === o.documentElement || i === o.body;
      e: {
        for (o = n, n = _(n); o !== null; ) {
          if (!(o.tag !== 5 && o.tag !== 3 && o.tag !== 27 || o !== n && o.alternate !== n)) {
            o = !0;
            break e;
          }
          o = o.return;
        }
        o = !1;
      }
      return o;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((n = !!o) && !(n = o === t) && (n = Ae(
      t,
      o,
      ce
    ), n === null ? n = !1 : (y(
      n,
      !0,
      Re,
      o,
      t
    ), o = De, De = null, n = o !== null)), n) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((n = !!o) && !(n = o === a) && (n = Ae(
      a,
      o,
      ce
    ), n === null ? n = !1 : (y(
      n,
      !0,
      _e,
      o,
      a
    ), o = De, Ue = De = null, n = o !== null)), n) : !1;
  }
  function Rp(e, n) {
    var t = e.ownerDocument.createRange();
    t.selectNodeContents(e), e = t.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      n ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  En.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(u(566));
    var n = [];
    y(
      this._fragmentFiber.child,
      !1,
      Qc,
      n,
      void 0,
      void 0
    );
    var t = e !== !1;
    if (n.length === 0) {
      var a = F(
        this._fragmentFiber
      );
      if (a = t ? a[1] || a[0] || _(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = V(a), Rp(e, t);
        return;
      }
      if (a = V(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          t = "host" in a ? a.host : null, t !== null && t.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = t ? n.length - 1 : 0; a !== (t ? -1 : n.length); ) {
      var i = n[a];
      i.tag === 6 ? (i = V(i), Rp(i, t)) : V(i).scrollIntoView(e), a += t ? -1 : 1;
    }
  };
  function rj(e, n) {
    return e = V(e), Ep(e, n), !1;
  }
  function Ep(e, n) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(n);
  }
  function Dp(e, n) {
    var t = n._eventListeners;
    if (t !== null)
      for (var a = 0; a < t.length; a++) {
        var i = t[a];
        e.addEventListener(
          i.type,
          i.attachedListener,
          ki(i.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (t = n._observers, t !== null && t.forEach(function(o) {
      for (var c = 0, h = 0; h < Zn.length; h++) {
        var g = Zn[h];
        (g.fragmentInstance !== n || g.observer !== o || g.instance !== e) && (Zn[c++] = g);
      }
      Zn.length = c, o.observe(e);
    }), Ep(e, n));
  }
  function lj(e, n) {
    var t = n._eventListeners;
    if (t !== null)
      for (var a = 0; a < t.length; a++) {
        var i = t[a];
        e.removeEventListener(
          i.type,
          i.attachedListener,
          ki(i.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (t = n._observers, t !== null && t.forEach(function(o) {
      typeof o.rootMargin == "string" ? ij(
        n,
        o,
        e
      ) : o.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(n));
  }
  function Vc(e) {
    var n = e.firstChild;
    for (n && n.nodeType === 10 && (n = n.nextSibling); n; ) {
      var t = n;
      switch (n = n.nextSibling, t.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Vc(t), $s(t);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (t.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(t);
    }
  }
  function cj(e, n, t, a) {
    for (; e.nodeType === 1; ) {
      var i = t;
      if (e.nodeName.toLowerCase() !== n.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[Di])
          switch (n) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (o = e.getAttribute("rel"), o === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (o !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (o = e.getAttribute("src"), (o !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && o && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (n === "input" && e.type === "hidden") {
        var o = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && e.getAttribute("name") === o)
          return e;
      } else return e;
      if (e = qn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function uj(e, n, t) {
    if (n === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = qn(e.nextSibling), e === null)) return null;
    return e;
  }
  function _p(e, n) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = qn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Zc(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Xc(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function dj(e, n) {
    var t = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = n;
    else if (e.data !== "$?" || t.readyState !== "loading")
      n();
    else {
      var a = function() {
        n(), t.removeEventListener("DOMContentLoaded", a);
      };
      t.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function qn(e) {
    for (; e != null; e = e.nextSibling) {
      var n = e.nodeType;
      if (n === 1 || n === 3) break;
      if (n === 8) {
        if (n = e.data, n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&" || n === "F!" || n === "F")
          break;
        if (n === "/$" || n === "/&") return null;
      }
    }
    return e;
  }
  var Ic = null;
  function Mp(e) {
    e = e.nextSibling;
    for (var n = 0; e; ) {
      if (e.nodeType === 8) {
        var t = e.data;
        if (t === "/$" || t === "/&") {
          if (n === 0)
            return qn(e.nextSibling);
          n--;
        } else
          t !== "$" && t !== "$!" && t !== "$?" && t !== "$~" && t !== "&" || n++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Op(e) {
    e = e.previousSibling;
    for (var n = 0; e; ) {
      if (e.nodeType === 8) {
        var t = e.data;
        if (t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&") {
          if (n === 0) return e;
          n--;
        } else t !== "/$" && t !== "/&" || n++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function hj(e, n) {
    function t() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      e.ownerDocument.addEventListener("focus", t, !0), (e.focus || HTMLElement.prototype.focus).call(e, n);
    } finally {
      e.ownerDocument.removeEventListener("focus", t, !0);
    }
    return a;
  }
  function fj(e) {
    xp(function() {
      xp(function(n) {
        return e(n);
      });
    });
  }
  function Bp(e, n, t) {
    switch (n = ps(t), e) {
      case "html":
        if (e = n.documentElement, !e) throw Error(u(452));
        return e;
      case "head":
        if (e = n.head, !e) throw Error(u(453));
        return e;
      case "body":
        if (e = n.body, !e) throw Error(u(454));
        return e;
      default:
        throw Error(u(451));
    }
  }
  function Up(e, n, t) {
    for (var a in t) {
      var i = t[a];
      t.hasOwnProperty(a) && i != null && ze(e, n, a, null, Y2, i);
    }
    t.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Jn && (e.onclick = null), $s(e);
  }
  function Fc(e) {
    for (var n = e.attributes; n.length; )
      e.removeAttributeNode(n[0]);
    $s(e);
  }
  var Hn = /* @__PURE__ */ new Map(), Lp = /* @__PURE__ */ new Set();
  function gs(e) {
    if (typeof e.getRootNode == "function") {
      var n = e.getRootNode();
      if (n.nodeType === 9 || n.nodeType === 11) return n;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Ct = ne.d;
  ne.d = {
    f: pj,
    r: gj,
    D: mj,
    C: vj,
    L: yj,
    m: bj,
    X: xj,
    S: kj,
    M: wj
  };
  function pj() {
    var e = Ct.f(), n = Qo();
    return e || n;
  }
  function gj(e) {
    var n = qa(e);
    n !== null && n.tag === 5 && n.type === "form" ? qh(n) : Ct.r(e);
  }
  var xi = typeof document > "u" ? null : document;
  function qp(e, n, t) {
    var a = xi;
    if (a && typeof n == "string" && n) {
      var i = Dn(n);
      i = 'link[rel="' + e + '"][href="' + i + '"]', typeof t == "string" && (i += '[crossorigin="' + t + '"]'), Lp.has(i) || (Lp.add(i), e = { rel: e, crossOrigin: t, href: n }, a.querySelector(i) === null && (n = a.createElement("link"), rn(n, "link", e), Ie(n), a.head.appendChild(n)));
    }
  }
  function mj(e) {
    Ct.D(e), qp("dns-prefetch", e, null);
  }
  function vj(e, n) {
    Ct.C(e, n), qp("preconnect", e, n);
  }
  function yj(e, n, t) {
    Ct.L(e, n, t);
    var a = xi;
    if (a && e && n) {
      var i = 'link[rel="preload"][as="' + Dn(n) + '"]';
      n === "image" && t && t.imageSrcSet ? (i += '[imagesrcset="' + Dn(
        t.imageSrcSet
      ) + '"]', typeof t.imageSizes == "string" && (i += '[imagesizes="' + Dn(
        t.imageSizes
      ) + '"]')) : i += '[href="' + Dn(e) + '"]';
      var o = i;
      switch (n) {
        case "style":
          o = wi(e);
          break;
        case "script":
          o = Si(e);
      }
      if (!(Hn.has(o) || (e = Q(
        {
          rel: "preload",
          href: n === "image" && t && t.imageSrcSet ? void 0 : e,
          as: n
        },
        t
      ), Hn.set(o, e), a.querySelector(i) !== null || n === "style" && a.querySelector(ms(o)) || n === "script" && a.querySelector(vs(o))))) {
        var c = a.createElement("link");
        rn(c, "link", e), n === "style" && (c[Hs] = !0, c.onload = c.onerror = function() {
          Fu(c);
        }), Ie(c), a.head.appendChild(c);
      }
    }
  }
  function bj(e, n) {
    Ct.m(e, n);
    var t = xi;
    if (t && e) {
      var a = n && typeof n.as == "string" ? n.as : "script", i = 'link[rel="modulepreload"][as="' + Dn(a) + '"][href="' + Dn(e) + '"]', o = i;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          o = Si(e);
      }
      if (!Hn.has(o) && (e = Q({ rel: "modulepreload", href: e }, n), Hn.set(o, e), t.querySelector(i) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (t.querySelector(vs(o)))
              return;
        }
        a = t.createElement("link"), rn(a, "link", e), Ie(a), t.head.appendChild(a);
      }
    }
  }
  function kj(e, n, t) {
    Ct.S(e, n, t);
    var a = xi;
    if (a && e) {
      var i = Ha(a).hoistableStyles, o = wi(e);
      n = n || "default";
      var c = i.get(o);
      if (!c) {
        var h = { loading: 0, preload: null };
        if (c = a.querySelector(
          ms(o)
        ))
          h.loading = 5;
        else {
          e = Q(
            { rel: "stylesheet", href: e, "data-precedence": n },
            t
          ), (t = Hn.get(o)) && Jc(e, t);
          var g = c = a.createElement("link");
          Ie(g), rn(g, "link", e), g._p = new Promise(function(z, R) {
            g.onload = z, g.onerror = R;
          }), g.addEventListener("load", function() {
            h.loading |= 1;
          }), g.addEventListener("error", function() {
            h.loading |= 2;
          }), h.loading |= 4, Jo(c, n, a);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: h
        }, i.set(o, c);
      }
    }
  }
  function xj(e, n) {
    Ct.X(e, n);
    var t = xi;
    if (t && e) {
      var a = Ha(t).hoistableScripts, i = Si(e), o = a.get(i);
      o || (o = t.querySelector(vs(i)), o || (e = Q({ src: e, async: !0 }, n), (n = Hn.get(i)) && Wc(e, n), o = t.createElement("script"), Ie(o), rn(o, "link", e), t.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, a.set(i, o));
    }
  }
  function wj(e, n) {
    Ct.M(e, n);
    var t = xi;
    if (t && e) {
      var a = Ha(t).hoistableScripts, i = Si(e), o = a.get(i);
      o || (o = t.querySelector(vs(i)), o || (e = Q({ src: e, async: !0, type: "module" }, n), (n = Hn.get(i)) && Wc(e, n), o = t.createElement("script"), Ie(o), rn(o, "link", e), t.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, a.set(i, o));
    }
  }
  function Hp(e, n, t, a) {
    var i = (i = At.current) ? gs(i) : null;
    if (!i) throw Error(u(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof t.precedence == "string" && typeof t.href == "string" ? (t = wi(t.href), n = Ha(
          i
        ).hoistableStyles, a = n.get(t), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, n.set(t, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (t.rel === "stylesheet" && typeof t.href == "string" && typeof t.precedence == "string") {
          e = wi(t.href);
          var o = Ha(
            i
          ).hoistableStyles, c = o.get(e);
          if (c || (i = i.ownerDocument || i, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, o.set(e, c), (o = i.querySelector(
            ms(e)
          )) ? o._p || (c.instance = o, c.state.loading = 5) : (o = Hn.get(e), o || (o = {
            rel: "preload",
            as: "style",
            href: t.href,
            crossOrigin: t.crossOrigin,
            integrity: t.integrity,
            media: t.media,
            hrefLang: t.hrefLang,
            referrerPolicy: t.referrerPolicy
          }, Hn.set(e, o)), Sj(
            i,
            e,
            o,
            c.state
          ))), n && a === null)
            throw Error(u(528, ""));
          return c;
        }
        if (n && a !== null)
          throw Error(u(529, ""));
        return null;
      case "script":
        return n = t.async, t = t.src, typeof t == "string" && n && typeof n != "function" && typeof n != "symbol" ? (t = Si(t), n = Ha(
          i
        ).hoistableScripts, a = n.get(t), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, n.set(t, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(u(444, e));
    }
  }
  function wi(e) {
    return 'href="' + Dn(e) + '"';
  }
  function ms(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function $p(e) {
    return Q({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Sj(e, n, t, a) {
    if (n = e.querySelector(
      'link[rel="preload"][as="style"][' + n + "]"
    )) {
      if (n[Hs] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      n = e.createElement("link"), n[Hs] = !0, n.onload = n.onerror = Fu.bind(null, n), rn(n, "link", t), Ie(n), e.head.appendChild(n);
    a.preload = n, n.addEventListener("load", function() {
      return a.loading |= 1;
    }), n.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Si(e) {
    return '[src="' + Dn(e) + '"]';
  }
  function vs(e) {
    return "script[async]" + e;
  }
  function Yp(e, n, t) {
    if (n.count++, n.instance === null)
      switch (n.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Dn(t.href) + '"]'
          );
          if (a)
            return n.instance = a, Ie(a), a;
          var i = Q({}, t, {
            "data-href": t.href,
            "data-precedence": t.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), Ie(a), rn(a, "style", i), Jo(a, t.precedence, e), n.instance = a;
        case "stylesheet":
          i = wi(t.href);
          var o = e.querySelector(
            ms(i)
          );
          if (o)
            return n.state.loading |= 4, n.instance = o, Ie(o), o;
          a = $p(t), (i = Hn.get(i)) && Jc(a, i), o = (e.ownerDocument || e).createElement("link"), Ie(o);
          var c = o;
          return c._p = new Promise(function(h, g) {
            c.onload = h, c.onerror = g;
          }), rn(o, "link", a), n.state.loading |= 4, Jo(o, t.precedence, e), n.instance = o;
        case "script":
          return o = Si(t.src), (i = e.querySelector(
            vs(o)
          )) ? (n.instance = i, Ie(i), i) : (a = t, (i = Hn.get(o)) && (a = Q({}, t), Wc(a, i)), e = e.ownerDocument || e, i = e.createElement("script"), Ie(i), rn(i, "link", a), e.head.appendChild(i), n.instance = i);
        case "void":
          return null;
        default:
          throw Error(u(443, n.type));
      }
    else
      n.type === "stylesheet" && (n.state.loading & 4) === 0 && (a = n.instance, n.state.loading |= 4, Jo(a, t.precedence, e));
    return n.instance;
  }
  function Jo(e, n, t) {
    for (var a = t.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), i = a.length ? a[a.length - 1] : null, o = i, c = 0; c < a.length; c++) {
      var h = a[c];
      if (h.dataset.precedence === n) o = h;
      else if (o !== i) break;
    }
    o ? o.parentNode.insertBefore(e, o.nextSibling) : (n = t.nodeType === 9 ? t.head : t, n.insertBefore(e, n.firstChild));
  }
  function Jc(e, n) {
    e.crossOrigin == null && (e.crossOrigin = n.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = n.referrerPolicy), e.title == null && (e.title = n.title);
  }
  function Wc(e, n) {
    e.crossOrigin == null && (e.crossOrigin = n.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = n.referrerPolicy), e.integrity == null && (e.integrity = n.integrity);
  }
  var Wo = null;
  function Gp(e, n, t) {
    if (Wo === null) {
      var a = /* @__PURE__ */ new Map(), i = Wo = /* @__PURE__ */ new Map();
      i.set(t, a);
    } else
      i = Wo, a = i.get(t), a || (a = /* @__PURE__ */ new Map(), i.set(t, a));
    if (a.has(e)) return a;
    for (a.set(e, null), t = t.getElementsByTagName(e), i = 0; i < t.length; i++) {
      var o = t[i];
      if (!(o[Di] || o[nn] || e === "link" && o.getAttribute("rel") === "stylesheet") && o.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = o.getAttribute(n) || "";
        c = e + c;
        var h = a.get(c);
        h ? h.push(o) : a.set(c, [o]);
      }
    }
    return a;
  }
  function eu(e, n, t) {
    e = e.ownerDocument || e, e.head.insertBefore(
      t,
      n === "title" ? e.querySelector("head > title") : null
    );
  }
  function jj(e, n, t) {
    if (t === 1 || n.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof n.precedence != "string" || typeof n.href != "string" || n.href === "")
          break;
        return !0;
      case "link":
        if (typeof n.rel != "string" || typeof n.href != "string" || n.href === "" || n.onLoad || n.onError)
          break;
        switch (n.rel) {
          case "stylesheet":
            return e = n.disabled, typeof n.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (n.async && typeof n.async != "function" && typeof n.async != "symbol" && !n.onLoad && !n.onError && n.src && typeof n.src == "string")
          return !0;
    }
    return !1;
  }
  function Kp(e, n) {
    return e === "img" && n.src != null && n.src !== "" && n.onLoad == null && n.loading !== "lazy";
  }
  function Qp(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Pp(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Vp(e, n) {
    typeof n.decode == "function" && (e.imgCount++, n.complete || (e.imgBytes += Pp(n), e.suspenseyImages.push(n)), e = Aj.bind(e), n.decode().then(e, e));
  }
  function Cj(e, n, t, a) {
    if (t.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (t.state.loading & 4) === 0) {
      if (t.instance === null) {
        var i = wi(a.href), o = n.querySelector(
          ms(i)
        );
        if (o) {
          n = o._p, n !== null && typeof n == "object" && typeof n.then == "function" && (e.count++, e = ys.bind(e), n.then(e, e)), t.state.loading |= 4, t.instance = o, Ie(o);
          return;
        }
        o = n.ownerDocument || n, a = $p(a), (i = Hn.get(i)) && Jc(a, i), o = o.createElement("link"), Ie(o);
        var c = o;
        c._p = new Promise(function(h, g) {
          c.onload = h, c.onerror = g;
        }), rn(o, "link", a), t.instance = o;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(t, n), (n = t.state.preload) && (t.state.loading & 3) === 0 && (e.count++, t = ys.bind(e), n.addEventListener("load", t), n.addEventListener("error", t));
    }
  }
  var er = 0;
  function zj(e, n) {
    return e.stylesheets && e.count === 0 && tr(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(t) {
      var a = setTimeout(function() {
        if (e.stylesheets && tr(e, e.stylesheets), e.unsuspend) {
          var o = e.unsuspend;
          e.unsuspend = null, o();
        }
      }, 6e4 + n);
      0 < e.imgBytes && er === 0 && (er = 62500 * K2());
      var i = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && tr(e, e.stylesheets), e.unsuspend)) {
            var o = e.unsuspend;
            e.unsuspend = null, o();
          }
        },
        (e.imgBytes > er ? 50 : 800) + n
      );
      return e.unsuspend = t, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(i);
      };
    } : null;
  }
  function Zp(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) tr(e, e.stylesheets);
      else if (e.unsuspend) {
        var n = e.unsuspend;
        e.unsuspend = null, n();
      }
    }
  }
  function ys() {
    this.count--, Zp(this);
  }
  function Aj() {
    this.imgCount--, Zp(this);
  }
  var nr = null;
  function tr(e, n) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, nr = /* @__PURE__ */ new Map(), n.forEach(Tj, e), nr = null, ys.call(e));
  }
  function Tj(e, n) {
    if (!(n.state.loading & 4)) {
      var t = nr.get(e);
      if (t) var a = t.get(null);
      else {
        t = /* @__PURE__ */ new Map(), nr.set(e, t);
        for (var i = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), o = 0; o < i.length; o++) {
          var c = i[o];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (t.set(c.dataset.precedence, c), a = c);
        }
        a && t.set(null, a);
      }
      i = n.instance, c = i.getAttribute("data-precedence"), o = t.get(c) || a, o === a && t.set(null, i), t.set(c, i), this.count++, a = ys.bind(this), i.addEventListener("load", a), i.addEventListener("error", a), o ? o.parentNode.insertBefore(i, o.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), n.state.loading |= 4;
    }
  }
  var ji = {
    $$typeof: Z,
    Provider: null,
    Consumer: null,
    _currentValue: ut,
    _currentValue2: ut,
    _threadCount: 0
  };
  function Nj(e, n, t, a, i, o, c, h, g) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Mr(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Mr(0), this.hiddenUpdates = Mr(null), this.identifierPrefix = a, this.onUncaughtError = i, this.onCaughtError = o, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = g, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Xp(e, n, t, a, i, o, c, h, g, z, R, D) {
    return e = new Nj(
      e,
      n,
      t,
      c,
      g,
      z,
      R,
      D,
      h
    ), n = 1, o === !0 && (n |= 24), o = mn(3, null, null, n), e.current = o, o.stateNode = e, n = gl(), n.refCount++, e.pooledCache = n, n.refCount++, o.memoizedState = {
      element: a,
      isDehydrated: t,
      cache: n
    }, bl(o), e;
  }
  function Ip(e) {
    return e ? (e = Ia, e) : Ia;
  }
  function Fp(e, n, t, a, i, o) {
    i = Ip(i), a.context === null ? a.context = i : a.pendingContext = i, a = Lt(n), a.payload = { element: t }, o = o === void 0 ? null : o, o !== null && (a.callback = o), t = qt(e, a, n), t !== null && (kn(t, e, n), Xi(t, e, n));
  }
  function Jp(e, n) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var t = e.retryLane;
      e.retryLane = t !== 0 && t < n ? t : n;
    }
  }
  function nu(e, n) {
    Jp(e, n), (e = e.alternate) && Jp(e, n);
  }
  function Wp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var n = da(e, 67108864);
      n !== null && kn(n, e, 67108864), nu(e, 67108864);
    }
  }
  function eg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var n = Rn();
      n = Or(n);
      var t = da(e, n);
      t !== null && kn(t, e, n), nu(e, n);
    }
  }
  var Ci = !0;
  function Rj(e, n, t, a) {
    var i = P.T;
    P.T = null;
    var o = ne.p;
    try {
      ne.p = 2, tu(e, n, t, a);
    } finally {
      ne.p = o, P.T = i;
    }
  }
  function Ej(e, n, t, a) {
    var i = P.T;
    P.T = null;
    var o = ne.p;
    try {
      ne.p = 8, tu(e, n, t, a);
    } finally {
      ne.p = o, P.T = i;
    }
  }
  function tu(e, n, t, a) {
    if (Ci) {
      var i = au(a);
      if (i === null)
        Uc(
          e,
          n,
          a,
          ar,
          t
        ), tg(e, a);
      else if (_j(
        i,
        e,
        n,
        t,
        a
      ))
        a.stopPropagation();
      else if (tg(e, a), n & 4 && -1 < Dj.indexOf(e)) {
        for (; i !== null; ) {
          var o = qa(i);
          if (o !== null)
            switch (o.tag) {
              case 3:
                if (o = o.stateNode, o.current.memoizedState.isDehydrated) {
                  var c = oa(o.pendingLanes);
                  if (c !== 0) {
                    var h = o;
                    for (h.pendingLanes |= 2, h.entangledLanes |= 2; c; ) {
                      var g = 1 << 31 - Sn(c);
                      h.entanglements[1] |= g, c &= ~g;
                    }
                    lt(o), (we & 6) === 0 && (Yo = xn() + 500, ds(0));
                  }
                }
                break;
              case 31:
              case 13:
                h = da(o, 2), h !== null && kn(h, o, 2), Qo(), nu(o, 2);
            }
          if (o = au(a), o === null && Uc(
            e,
            n,
            a,
            ar,
            t
          ), o === i) break;
          i = o;
        }
        i !== null && a.stopPropagation();
      } else
        Uc(
          e,
          n,
          a,
          null,
          t
        );
    }
  }
  function au(e) {
    return e = Yr(e), iu(e);
  }
  var ar = null;
  function iu(e) {
    if (ar = null, e = ra(e), e !== null) {
      var n = m(e);
      if (n === null) e = null;
      else {
        var t = n.tag;
        if (t === 13) {
          if (e = A(n), e !== null) return e;
          e = null;
        } else if (t === 31) {
          if (e = v(n), e !== null) return e;
          e = null;
        } else if (t === 3) {
          if (n.stateNode.current.memoizedState.isDehydrated)
            return n.tag === 3 ? n.stateNode.containerInfo : null;
          e = null;
        } else n !== e && (e = null);
      }
    }
    return ar = e, null;
  }
  function ng(e) {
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
      case "selectstart":
        return 2;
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
      case "pointerleave":
        return 8;
      case "message":
        switch (K1()) {
          case qu:
            return 2;
          case Hu:
            return 8;
          case Os:
          case Q1:
            return 32;
          case $u:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var su = !1, Ft = null, Jt = null, Wt = null, bs = /* @__PURE__ */ new Map(), ks = /* @__PURE__ */ new Map(), ea = [], Dj = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function tg(e, n) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ft = null;
        break;
      case "dragenter":
      case "dragleave":
        Jt = null;
        break;
      case "mouseover":
      case "mouseout":
        Wt = null;
        break;
      case "pointerover":
      case "pointerout":
        bs.delete(n.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ks.delete(n.pointerId);
    }
  }
  function xs(e, n, t, a, i, o) {
    return e === null || e.nativeEvent !== o ? (e = {
      blockedOn: n,
      domEventName: t,
      eventSystemFlags: a,
      nativeEvent: o,
      targetContainers: [i]
    }, n !== null && (n = qa(n), n !== null && Wp(n)), e) : (e.eventSystemFlags |= a, n = e.targetContainers, i !== null && n.indexOf(i) === -1 && n.push(i), e);
  }
  function _j(e, n, t, a, i) {
    switch (n) {
      case "focusin":
        return Ft = xs(
          Ft,
          e,
          n,
          t,
          a,
          i
        ), !0;
      case "dragenter":
        return Jt = xs(
          Jt,
          e,
          n,
          t,
          a,
          i
        ), !0;
      case "mouseover":
        return Wt = xs(
          Wt,
          e,
          n,
          t,
          a,
          i
        ), !0;
      case "pointerover":
        var o = i.pointerId;
        return bs.set(
          o,
          xs(
            bs.get(o) || null,
            e,
            n,
            t,
            a,
            i
          )
        ), !0;
      case "gotpointercapture":
        return o = i.pointerId, ks.set(
          o,
          xs(
            ks.get(o) || null,
            e,
            n,
            t,
            a,
            i
          )
        ), !0;
    }
    return !1;
  }
  function ag(e) {
    var n = ra(e.target);
    if (n !== null) {
      var t = m(n);
      if (t !== null) {
        if (n = t.tag, n === 13) {
          if (n = A(t), n !== null) {
            e.blockedOn = n, Zu(e.priority, function() {
              eg(t);
            });
            return;
          }
        } else if (n === 31) {
          if (n = v(t), n !== null) {
            e.blockedOn = n, Zu(e.priority, function() {
              eg(t);
            });
            return;
          }
        } else if (n === 3 && t.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = t.tag === 3 ? t.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function ir(e) {
    if (e.blockedOn !== null) return !1;
    for (var n = e.targetContainers; 0 < n.length; ) {
      var t = au(e.nativeEvent);
      if (t === null) {
        t = e.nativeEvent;
        var a = new t.constructor(
          t.type,
          t
        );
        $r = a, t.target.dispatchEvent(a), $r = null;
      } else
        return n = qa(t), n !== null && Wp(n), e.blockedOn = t, !1;
      n.shift();
    }
    return !0;
  }
  function ig(e, n, t) {
    ir(e) && t.delete(n);
  }
  function Mj() {
    su = !1, Ft !== null && ir(Ft) && (Ft = null), Jt !== null && ir(Jt) && (Jt = null), Wt !== null && ir(Wt) && (Wt = null), bs.forEach(ig), ks.forEach(ig);
  }
  function sr(e, n) {
    e.blockedOn === n && (e.blockedOn = null, su || (su = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      Mj
    )));
  }
  var or = null;
  function sg(e) {
    or !== e && (or = e, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        or === e && (or = null);
        for (var n = 0; n < e.length; n += 3) {
          var t = e[n], a = e[n + 1], i = e[n + 2];
          if (typeof a != "function") {
            if (iu(a || t) === null)
              continue;
            break;
          }
          var o = qa(t);
          o !== null && (e.splice(n, 3), n -= 3, Hl(
            o,
            {
              pending: !0,
              data: i,
              method: t.method,
              action: a
            },
            a,
            i
          ));
        }
      }
    ));
  }
  function zi(e) {
    function n(g) {
      return sr(g, e);
    }
    Ft !== null && sr(Ft, e), Jt !== null && sr(Jt, e), Wt !== null && sr(Wt, e), bs.forEach(n), ks.forEach(n);
    for (var t = 0; t < ea.length; t++) {
      var a = ea[t];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < ea.length && (t = ea[0], t.blockedOn === null); )
      ag(t), t.blockedOn === null && ea.shift();
    if (t = (e.ownerDocument || e).$$reactFormReplay, t != null)
      for (a = 0; a < t.length; a += 3) {
        var i = t[a], o = t[a + 1], c = i[gn] || null;
        if (typeof o == "function")
          c || sg(t);
        else if (c) {
          var h = null;
          if (o && o.hasAttribute("formAction")) {
            if (i = o, c = o[gn] || null)
              h = c.formAction;
            else if (iu(i) !== null) continue;
          } else h = c.action;
          typeof h == "function" ? t[a + 1] = h : (t.splice(a, 3), a -= 3), sg(t);
        }
      }
  }
  function og() {
    function e(o) {
      o.canIntercept && o.info === "react-transition" && o.intercept({
        handler: function() {
          return new Promise(function(c) {
            return i = c;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function n() {
      i !== null && (i(), i = null), a || setTimeout(t, 20);
    }
    function t() {
      if (!a && !navigation.transition) {
        var o = navigation.currentEntry;
        o && o.url != null && navigation.navigate(o.url, {
          state: o.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, i = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", n), navigation.addEventListener("navigateerror", n), setTimeout(t, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", n), navigation.removeEventListener("navigateerror", n), i !== null && (i(), i = null);
      };
    }
  }
  function ou(e) {
    this._internalRoot = e;
  }
  rr.prototype.render = ou.prototype.render = function(e) {
    var n = this._internalRoot;
    if (n === null) throw Error(u(409));
    var t = n.current, a = Rn();
    Fp(t, a, e, n, null, null);
  }, rr.prototype.unmount = ou.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var n = e.containerInfo;
      Fp(e.current, 2, null, e, null, null), Qo(), n[La] = null;
    }
  };
  function rr(e) {
    this._internalRoot = e;
  }
  rr.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var n = Vu();
      e = { blockedOn: null, target: e, priority: n };
      for (var t = 0; t < ea.length && n !== 0 && n < ea[t].priority; t++) ;
      ea.splice(t, 0, e), t === 0 && ag(e);
    }
  };
  var rg = l.version;
  if (rg !== "19.3.0")
    throw Error(
      u(
        527,
        rg,
        "19.3.0"
      )
    );
  ne.findDOMNode = function(e) {
    var n = e._reactInternals;
    if (n === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = b(n), e = e !== null ? k(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Oj = {
    bundleType: 0,
    version: "19.3.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: P,
    reconcilerVersion: "19.3.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var lr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!lr.isDisabled && lr.supportsFiber)
      try {
        Ni = lr.inject(
          Oj
        ), wn = lr;
      } catch {
      }
  }
  return Ss.createRoot = function(e, n) {
    if (!f(e)) throw Error(u(299));
    var t = !1, a = "", i = Xh, o = Ih, c = Fh;
    return n != null && (n.unstable_strictMode === !0 && (t = !0), n.identifierPrefix !== void 0 && (a = n.identifierPrefix), n.onUncaughtError !== void 0 && (i = n.onUncaughtError), n.onCaughtError !== void 0 && (o = n.onCaughtError), n.onRecoverableError !== void 0 && (c = n.onRecoverableError)), n = Xp(
      e,
      1,
      !1,
      null,
      null,
      t,
      a,
      null,
      i,
      o,
      c,
      og
    ), e[La] = n.current, Bc(e), new ou(n);
  }, Ss.hydrateRoot = function(e, n, t) {
    if (!f(e)) throw Error(u(299));
    var a = !1, i = "", o = Xh, c = Ih, h = Fh, g = null;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (c = t.onCaughtError), t.onRecoverableError !== void 0 && (h = t.onRecoverableError), t.formState !== void 0 && (g = t.formState)), n = Xp(
      e,
      1,
      !0,
      n,
      t ?? null,
      a,
      i,
      g,
      o,
      c,
      h,
      og
    ), n.context = Ip(null), t = n.current, a = Rn(), a = Or(a), i = Lt(a), i.callback = null, qt(t, i, a), t = a, n.current.lanes = t, Ei(n, t), lt(n), e[La] = n.current, Bc(e), new rr(n);
  }, Ss.version = "19.3.0", Ss;
}
var vg;
function Pj() {
  if (vg) return cu.exports;
  vg = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (l) {
        console.error(l);
      }
  }
  return s(), cu.exports = Qj(), cu.exports;
}
var Da = Pj();
const _a = ":root{--ragbaz-ink: var(--ink, #172b31);--ragbaz-muted: var(--muted, #53656d);--ragbaz-surface: var(--surface, #fff);--ragbaz-inset: var(--bg, #f1f4f5);--ragbaz-edge: var(--line, #bac6cc);--ragbaz-focus: var(--accent, #174f98);--ragbaz-neutral-ink: #52616c;--ragbaz-neutral-bg: #f1f4f5;--ragbaz-active-ink: #174f98;--ragbaz-active-bg: #eaf3ff;--ragbaz-warning-ink: #785100;--ragbaz-warning-bg: #fff6d7;--ragbaz-danger-ink: #8f2544;--ragbaz-danger-bg: #fff0f3;--ragbaz-success-ink: #245b32;--ragbaz-success-bg: #eef9ef;--ragbaz-merged-ink: #67369d;--ragbaz-merged-bg: #f5eefa}@media(prefers-color-scheme:dark){:root{--ragbaz-neutral-ink: #d0dae0;--ragbaz-neutral-bg: #27323a;--ragbaz-active-ink: #b4d3ff;--ragbaz-active-bg: #1c3354;--ragbaz-warning-ink: #ffe29b;--ragbaz-warning-bg: #483911;--ragbaz-danger-ink: #ffb8c8;--ragbaz-danger-bg: #4e2130;--ragbaz-success-ink: #b3e6bc;--ragbaz-success-bg: #203c29;--ragbaz-merged-ink: #ddc4ff;--ragbaz-merged-bg: #39254f}}.ragbaz-icon{width:1.125rem;height:1.125rem;flex-shrink:0;vertical-align:middle}.ragbaz-status-pill{display:inline-flex;align-items:center;gap:.3rem;width:fit-content;max-width:100%;padding:.15rem .5rem;border:1px solid currentColor;border-radius:999px;font:650 .8125rem/1.5 system-ui,sans-serif;vertical-align:middle;overflow-wrap:anywhere;color:var(--ragbaz-neutral-ink);background:var(--ragbaz-neutral-bg)}.ragbaz-status-pill .ragbaz-icon{width:.875rem;height:.875rem}.ragbaz-status-pill[data-tone=active]{color:var(--ragbaz-active-ink);background:var(--ragbaz-active-bg)}.ragbaz-status-pill[data-tone=warning]{color:var(--ragbaz-warning-ink);background:var(--ragbaz-warning-bg)}.ragbaz-status-pill[data-tone=danger],.ragbaz-status-pill[data-tone=closed]{color:var(--ragbaz-danger-ink);background:var(--ragbaz-danger-bg)}.ragbaz-status-pill[data-tone=success]{color:var(--ragbaz-success-ink);background:var(--ragbaz-success-bg)}.ragbaz-status-pill[data-tone=merged]{color:var(--ragbaz-merged-ink);background:var(--ragbaz-merged-bg)}.ragbaz-action-unavailable{color:var(--ragbaz-muted);font-size:.875rem}.ragbaz-reference-links{margin-top:.625rem;border-top:1px dashed var(--ragbaz-edge);padding-top:.5rem}.ragbaz-reference-links ul{list-style:none;padding:0;margin:0;display:grid;gap:.375rem}.ragbaz-reference-link{display:flex;align-items:center;gap:.625rem;width:100%;min-height:44px;padding:.5625rem .6875rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;text-decoration:none;background:var(--ragbaz-surface);color:var(--ragbaz-focus);overflow-wrap:anywhere}.ragbaz-reference-link:hover{background:var(--ragbaz-inset);border-color:var(--ragbaz-focus)}.ragbaz-reference-link>.ragbaz-icon:last-child{margin-left:auto;width:.875rem;height:.875rem}.ragbaz-reference-copy{display:grid;gap:.2rem;min-width:0}.ragbaz-reference-kind{font-size:.75rem;color:var(--ragbaz-muted)}.ragbaz-reference-title{color:var(--ragbaz-ink);font-size:.875rem;font-weight:650}.ragbaz-reference-state{display:flex;flex-wrap:wrap;align-items:center;gap:.375rem;margin:.3125rem 0 .625rem;color:var(--ragbaz-muted);font-size:.75rem}.ragbaz-actor{display:inline-flex;flex-wrap:wrap;align-items:center;gap:.5rem;overflow-wrap:anywhere}.ragbaz-avatar{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;width:1.875rem;height:1.875rem;border-radius:50%;border:1px solid var(--ragbaz-edge);background:var(--ragbaz-inset);color:var(--ragbaz-ink)}.ragbaz-actor-kind{padding:.125rem .375rem;border:1px solid var(--ragbaz-edge);border-radius:.25rem;font-size:.75rem;text-transform:uppercase;color:var(--ragbaz-muted)}.ragbaz-inspector{width:min(760px,92vw);max-height:88dvh;overflow:auto;border:1px solid var(--ragbaz-edge);border-radius:1rem;padding:1.5rem;color:var(--ragbaz-ink);background:var(--ragbaz-surface)}.ragbaz-inspector::backdrop{background:#10232f99}.ragbaz-inspector-header{display:flex;flex-wrap:wrap;gap:1rem;align-items:start;justify-content:space-between;margin-bottom:1.25rem}.ragbaz-inspector-header h2{font-size:1.375rem;margin:0}.ragbaz-inspector-header button{min-height:44px}.ragbaz-inspector :focus-visible,.ragbaz-reference-link:focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:3px}.ragbaz-keyboard-legend dl{display:grid;grid-template-columns:minmax(0,auto) minmax(0,1fr);gap:.75rem 1rem;font-size:.875rem}.ragbaz-keyboard-legend dd{margin:0}.ragbaz-keyboard-legend kbd{display:inline-block;margin:.125rem .25rem .125rem 0;padding:.125rem .375rem;border:1px solid var(--ragbaz-edge);border-bottom-width:2px;border-radius:.25rem;font-size:.8125rem}.ragbaz-evidence-summary{display:inline-flex;flex-wrap:wrap;align-items:center;gap:.5rem}.ragbaz-evidence-summary meter{width:5rem;max-width:100%}.ragbaz-navigation-feedback{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem;padding:.5rem .75rem;border:2px solid var(--ragbaz-warning-ink);background:var(--ragbaz-warning-bg);color:var(--ragbaz-warning-ink)}.ragbaz-terminal-command{max-width:100%;color:var(--ragbaz-ink)}.ragbaz-terminal-command-inline{display:inline-flex;align-items:center;gap:.35rem;padding:.1rem .25rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-inset);vertical-align:middle}.ragbaz-terminal-command-block{display:grid;gap:.35rem;padding:.5rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-inset)}.ragbaz-command-description{margin:0;font-size:.875rem;color:var(--ragbaz-muted)}.ragbaz-command-line{display:flex;align-items:center;gap:.5rem;min-width:0}.ragbaz-command-line pre{flex:1;min-width:0;margin:0;overflow-x:auto;white-space:pre-wrap}.ragbaz-command-text{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.875em;overflow-wrap:anywhere}.ragbaz-command-glyph{width:.875rem;height:.875rem;color:var(--ragbaz-muted)}.ragbaz-copy-control{display:inline-flex;align-items:center;gap:.35rem;min-width:0}.ragbaz-copy-button{display:inline-grid;place-items:center;flex-shrink:0;width:44px;height:44px;padding:0;border:1px solid var(--ragbaz-edge);border-radius:.4rem;background:var(--ragbaz-surface);color:var(--ragbaz-muted)}.ragbaz-copy-button:hover{color:var(--ragbaz-focus);border-color:var(--ragbaz-focus)}.ragbaz-copy-button:focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:2px}.ragbaz-copy-status{font-size:.75rem;color:var(--ragbaz-muted);overflow-wrap:anywhere}.ragbaz-appbar{--ragbaz-appbar-height: 68px;--ragbaz-appbar-panel-width: 20rem;--ragbaz-appbar-z: 40;position:sticky;top:0;z-index:var(--ragbaz-appbar-z);display:flex;align-items:center;gap:1rem;height:var(--ragbaz-appbar-height);min-height:62px;max-height:74px;padding-inline:clamp(.75rem,2.5vw,2rem);border-bottom:1px solid var(--ragbaz-edge);background:var(--ragbaz-surface);color:var(--ragbaz-ink);transition:transform .16s ease}.ragbaz-appbar--hidden{transform:translateY(-110%)}.ragbaz-appbar__hotzone{position:fixed;inset:0 0 auto;height:14px;z-index:calc(var(--ragbaz-appbar-z) + 1)}.ragbaz-appbar__brand{display:flex;align-items:center;gap:.6rem;min-width:0}.ragbaz-appbar__actions{display:flex;align-items:center;gap:.5rem;margin-inline-start:auto}.ragbaz-appbar__menu,.ragbaz-popover{position:relative}.ragbaz-appbar__button{display:inline-grid;place-items:center;width:44px;height:44px;padding:0;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-surface);color:var(--ragbaz-ink);cursor:pointer}.ragbaz-appbar__button:hover{border-color:var(--ragbaz-focus);color:var(--ragbaz-focus)}.ragbaz-appbar__button:focus-visible,.ragbaz-appbar__panel :focus-visible,.ragbaz-popover-panel :focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:2px}.ragbaz-appbar__button .ragbaz-icon{width:1.35rem;height:1.35rem}.ragbaz-appbar__panel,.ragbaz-popover-panel{position:absolute;top:calc(100% + .4rem);right:0;width:var(--ragbaz-popover-width, var(--ragbaz-appbar-panel-width, 20rem));max-width:calc(100vw - 1.5rem);max-height:calc(100dvh - var(--ragbaz-appbar-height, 68px) - 1rem);overflow:auto;padding:.75rem;border:1px solid var(--ragbaz-edge);border-radius:.75rem;background:var(--ragbaz-surface);color:var(--ragbaz-ink);box-shadow:0 12px 32px #10232f24}.ragbaz-popover-panel[data-align=start]{right:auto;left:0}.ragbaz-appbar__panel[hidden],.ragbaz-popover-panel[hidden]{display:none}.ragbaz-appbar__panel :is(button,a,select,input),.ragbaz-popover-panel :is(button,a,select,input){min-height:44px}.ragbaz-appbar__panel :is(button,a),.ragbaz-popover-panel :is(button,a){display:flex;align-items:center;gap:.5rem;width:100%;padding:.55rem .65rem;border:0;border-radius:.4rem;background:transparent;color:inherit;text-align:start;text-decoration:none}.ragbaz-appbar__panel :is(button,a):hover,.ragbaz-popover-panel :is(button,a):hover{background:var(--ragbaz-inset)}.ragbaz-appbar__panel ul,.ragbaz-popover-panel ul{list-style:none;margin:0;padding:0;display:grid;gap:.25rem}.ragbaz-appbar__avatar{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--ragbaz-inset);border:1px solid var(--ragbaz-edge);font:700 .75rem/1 system-ui,sans-serif;letter-spacing:.02em}.ragbaz-appbar__avatar .ragbaz-icon{width:1.1rem;height:1.1rem}.ragbaz-appbar__identity{display:grid;gap:.15rem;padding:.5rem .65rem .75rem;margin-bottom:.5rem;border-bottom:1px solid var(--ragbaz-edge)}.ragbaz-appbar__identity span,.ragbaz-appbar__identity small{color:var(--ragbaz-muted);font-size:.75rem;overflow-wrap:anywhere}@media(max-width:600px){.ragbaz-appbar{padding-inline:.75rem}.ragbaz-appbar__panel{width:min(20rem,calc(100vw - 1.5rem))}}@media(prefers-reduced-motion:reduce){.ragbaz-appbar{transition:none}}@media print{.ragbaz-appbar,.ragbaz-appbar__hotzone{display:none}}@media(forced-colors:active){.ragbaz-status-pill,.ragbaz-reference-link,.ragbaz-avatar,.ragbaz-terminal-command-inline,.ragbaz-terminal-command-block,.ragbaz-copy-button,.ragbaz-appbar,.ragbaz-appbar__button,.ragbaz-appbar__panel,.ragbaz-appbar__avatar{color:CanvasText;background:Canvas;border-color:CanvasText}.ragbaz-navigation-feedback{color:CanvasText;background:Canvas;border-color:Highlight}.ragbaz-copy-button:focus-visible{outline-color:Highlight}}@media(max-width:400px){.ragbaz-keyboard-legend dl{grid-template-columns:minmax(0,1fr);gap:.25rem}.ragbaz-keyboard-legend dd{margin-bottom:.75rem}}.ragbaz-tabs{display:flex;flex-wrap:wrap;gap:.35rem;align-items:center}.ragbaz-tab{display:inline-flex;align-items:center;gap:.35rem;min-height:44px;padding:.5rem .75rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-surface);color:var(--ragbaz-muted);font:inherit;cursor:pointer}.ragbaz-tab:hover{color:var(--ragbaz-focus);border-color:var(--ragbaz-focus)}.ragbaz-tab[aria-selected=true]{color:var(--ragbaz-active-ink);background:var(--ragbaz-active-bg);border-color:currentColor;font-weight:650}.ragbaz-tab:focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:2px}.ragbaz-state-notice{display:block;padding:.6rem .75rem;border-left:3px solid var(--ragbaz-neutral-ink);border-radius:0 .4rem .4rem 0;background:var(--ragbaz-neutral-bg);color:var(--ragbaz-neutral-ink);font:inherit;overflow-wrap:anywhere}.ragbaz-state-notice+.ragbaz-state-notice{margin-top:.5rem}.ragbaz-state-notice-title{display:block;font-weight:700}.ragbaz-state-notice--active{border-color:var(--ragbaz-active-ink);background:var(--ragbaz-active-bg);color:var(--ragbaz-active-ink)}.ragbaz-state-notice--warning{border-color:var(--ragbaz-warning-ink);background:var(--ragbaz-warning-bg);color:var(--ragbaz-warning-ink)}.ragbaz-state-notice--danger{border-color:var(--ragbaz-danger-ink);background:var(--ragbaz-danger-bg);color:var(--ragbaz-danger-ink)}.ragbaz-state-notice--success{border-color:var(--ragbaz-success-ink);background:var(--ragbaz-success-bg);color:var(--ragbaz-success-ink)}@media(forced-colors:active){.ragbaz-tab,.ragbaz-state-notice{color:CanvasText;background:Canvas;border-color:CanvasText}.ragbaz-tab[aria-selected=true]{border-color:Highlight}.ragbaz-tab:focus-visible{outline-color:Highlight}}", Ma = ':root{--bg: #f6f5f1;--surface: #ffffff;--ink: #1b1b1f;--muted: #5b5b66;--line: #dcdad2;--accent: #28634d;--priority-p0: #2f5d22;--priority-p1: #7a5600;--priority-p2: #1b3d55;--priority-p3: #5c5c5c;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:var(--ink);background:var(--bg)}@media(prefers-color-scheme:dark){:root:not([data-theme]){--bg: #111114;--surface: #1b1b20;--ink: #ecebe6;--muted: #a3a3ad;--line: #2e2e36;--accent: #a6d9bb;--priority-p0: #8fbc6a;--priority-p1: #d9b44a;--priority-p2: #8fb8d4;--priority-p3: #a39a8b}}:root[data-theme=dark]{--bg: #111114;--surface: #1b1b20;--ink: #ecebe6;--muted: #a3a3ad;--line: #2e2e36;--accent: #a6d9bb;--priority-p0: #8fbc6a;--priority-p1: #d9b44a;--priority-p2: #8fb8d4;--priority-p3: #a39a8b}*{box-sizing:border-box}body{margin:0}a{color:var(--accent)}.dashboard-navigation{display:flex;flex-wrap:wrap;gap:1.25rem;padding:.75rem 0}.dash{max-width:1180px;margin:0 auto;padding:32px 24px 64px}.dash-shell{max-width:none;margin:0;padding:0}.appbar-brand{display:flex;flex-direction:column;gap:2px;color:var(--ink);text-decoration:none;min-width:0}.appbar-brand strong{font-size:1.05rem;letter-spacing:-.02em;line-height:1.1;white-space:nowrap}.appbar-brand .eyebrow{font-size:10px}.ragbaz-appbar__panel .account{display:grid;gap:.45rem;align-items:stretch;font-size:.85rem}.ragbaz-appbar__panel .account .email{font-weight:650;overflow-wrap:anywhere}.ragbaz-appbar__panel .account :is(button,select){width:100%;border:1px solid var(--line);border-radius:.4rem;background:var(--surface);color:var(--ink);padding:.45rem .55rem;font:inherit}.ragbaz-appbar__panel .account .time-zone{display:grid;gap:.25rem}.ragbaz-appbar__panel .account .status{font-size:.78rem;color:var(--muted)}.ragbaz-appbar__panel mcp-access,.ragbaz-appbar__panel [data-mcp]{display:block}.eyebrow{margin:0;font:600 12px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.12em;color:var(--muted)}h1{margin:4px 0 8px;font-size:40px;line-height:1.1}.lede{margin:0 0 40px;max-width:60ch;color:var(--muted);line-height:1.5}h2{font-size:18px;margin:0 0 16px}.cards{list-style:none;margin:0;padding:0;display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}.card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px}.card h3{margin:0 0 8px;font-size:18px}.card p{margin:0 0 12px;color:var(--muted);line-height:1.5}.dash-header{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;margin-bottom:32px}.muted{color:var(--muted)}.mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px}.hint{color:var(--muted);font-size:14px;margin:8px 0 0}.frog-filters{display:flex;align-items:end;flex-wrap:wrap;gap:12px;margin:12px 0}.frog-filters>label,.frog-filters>div{flex:1 1 180px;min-width:0}.frog-filters select{margin-top:6px}.frog-filters .frog-completed{display:flex;align-items:center;gap:8px;padding-bottom:10px}.frog-completed input{width:auto}.frog-lanes{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;margin-top:16px}.frog-lane{min-width:0;border:1px solid var(--line);border-radius:8px;padding:12px}.frog-lane h5{margin:0 0 12px;font-size:14px}.frog-task{border-top:1px solid var(--line);padding:12px 0;overflow-wrap:anywhere}.frog-task summary{cursor:pointer;line-height:1.6}.frog-task p{font-size:13px;line-height:1.5}@media(max-width:1450px){.frog-lanes{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:1000px){.frog-lanes{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.frog-lanes{grid-template-columns:minmax(0,1fr)}}.panel{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px;margin:0 0 24px}.panel h2,.panel h3{margin-top:0}label{display:block;font-size:14px;font-weight:600;margin:12px 0 6px}input,select,textarea{font:inherit;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:9px 11px;width:100%}input:focus-visible,select:focus-visible,textarea:focus-visible,button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}button{font:inherit;font-size:15px;cursor:pointer;border-radius:8px;padding:9px 14px;border:1px solid var(--line);background:var(--surface);color:var(--ink)}button.primary{background:var(--accent);border-color:var(--accent);color:var(--bg);font-weight:600}button.link{border:0;background:none;color:var(--accent);padding:8px 0}button:disabled{opacity:.6;cursor:default}.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.row input{flex:1 1 200px;width:auto}.row select{width:auto}.signin{max-width:460px}.signin button.link{text-align:start}.signin form button.primary{margin-top:12px;width:100%}.language{margin-top:12px}.language select{max-width:26rem}[dir=rtl] :is(code,pre,time,input[type=email],input[type=url]){direction:ltr;unicode-bidi:isolate}.status{font-size:14px;margin:8px 0 0;min-height:1em}.status.error{color:#c0392b}.status.sent{color:#2e7d32}@media(prefers-color-scheme:dark){.status.error{color:#ff8a80}.status.sent{color:#9ccc65}}.account{display:flex;gap:12px;align-items:center;flex-wrap:wrap;font-size:15px}.account .email{font-weight:600;word-break:break-all}.account .time-zone{display:inline-flex;gap:6px;align-items:center}.account .time-zone select{max-width:14rem;font:inherit}.card-head{display:flex;justify-content:space-between;align-items:center;gap:8px}.badge{font-size:12px;font-weight:600;letter-spacing:.04em;padding:2px 8px;border-radius:999px;background:var(--accent);color:var(--bg)}.instances{list-style:none;padding:0;margin:0 0 12px;display:grid;gap:8px}button.instance{width:100%;text-align:left;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}.requests .done{color:var(--muted);font-size:14px;margin:0 0 8px}.request-form textarea{margin-bottom:8px}.add-instance{margin-top:8px}.instance-view .back{margin-bottom:8px}.instance-head h2{margin:4px 0;font-size:32px}.instance-head .mono{margin:0 0 12px}.members{width:100%;border-collapse:collapse;margin-bottom:8px}.members td{padding:8px 0;border-bottom:1px solid var(--line);vertical-align:top;word-break:break-all}.members td:last-child{text-align:right}.role{display:inline-flex;align-items:center;gap:2px;margin:0 0 4px 6px;padding:2px 4px 2px 8px;border:1px solid var(--line);border-radius:999px;font-size:13px}.role .x{border:0;background:none;padding:0 4px;font-size:15px;line-height:1;color:var(--muted)}.activity{list-style:none;padding:0;margin:0}.activity li{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:8px 0;border-bottom:1px solid var(--line);font-size:14px}.activity time{color:var(--muted);white-space:nowrap}.tabs{display:flex;gap:4px;flex-wrap:wrap;margin:4px 0 12px}.tab{padding:6px 12px;font-size:14px}.tab.active{border-color:var(--accent);color:var(--accent);font-weight:600}.facts{display:grid;grid-template-columns:max-content 1fr;gap:6px 16px;margin:0}.facts dt{color:var(--muted)}.facts dd{margin:0}.live-list,.requests-list{list-style:none;padding:0;margin:0}.live-list li{display:flex;flex-direction:column;gap:2px;padding:8px 0;border-bottom:1px solid var(--line);font-size:14px}.requests-list .request{padding:12px 0;border-bottom:1px solid var(--line)}.requests-list .request.handled{opacity:.7}.quote{margin:6px 0;padding-left:10px;border-left:3px solid var(--line);color:var(--muted);white-space:pre-wrap}.requests-list .row{margin-top:8px}body{line-height:1.55}.form-fields{border:0;margin:0;padding:0;min-width:0}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}button,input,select{min-height:44px}input:is([type=checkbox],[type=radio]){width:1.05rem;height:1.05rem;min-height:0;padding:0;margin:0;flex:none;accent-color:var(--accent);vertical-align:-.15em;cursor:pointer}:where(label:has(>input[type=checkbox],>input[type=radio])){display:flex;align-items:center;gap:8px;font-weight:400;min-height:32px;cursor:pointer}a:focus-visible,[tabindex]:focus-visible{outline:2px solid var(--accent);outline-offset:4px}.skip-link{position:absolute;top:-100px;left:24px;z-index:5;background:var(--surface);padding:12px}.skip-link:focus{top:8px}.dash-header{padding-bottom:24px;border-bottom:1px solid var(--line);align-items:center}.dash-header h1{font-size:28px;letter-spacing:-.04em}.dash-header .eyebrow span{font-size:22px;color:var(--accent);vertical-align:middle}.overview-intro{margin:40px 0 32px;max-width:680px}.overview-intro h2{font-size:clamp(26px,4vw,40px);line-height:1.15;letter-spacing:-.035em;margin:12px 0}.cards{margin-bottom:32px;align-items:start}.card{border-top:3px solid var(--accent);padding:24px}.instance-head{margin:16px 0 28px;max-width:850px}.instance-head h2{font-size:42px;letter-spacing:-.04em}.workspace{padding:28px}.workspace>.card-head{align-items:flex-start;gap:20px}.workspace h3{font-size:23px;letter-spacing:-.025em;margin:8px 0 24px}.workspace .tabs{gap:20px;border-bottom:1px solid var(--line);margin-bottom:24px;flex-wrap:nowrap}.workspace .tab{border:0;border-radius:0;border-bottom:3px solid transparent;background:transparent;padding:10px 4px}.workspace .tab.active{border-bottom-color:var(--accent)}.work-toolbar{display:grid;grid-template-columns:minmax(0,1fr) 180px;gap:16px}.work-toolbar label{margin-top:0}.empty-state{padding:40px 20px;background:var(--bg);border:1px dashed var(--line);border-radius:8px;color:var(--muted);text-align:center}.change-sets{list-style:none;padding:0;margin:20px 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.change-card,.suite-card{border:1px solid var(--line);border-radius:8px;padding:20px;min-width:0;overflow-wrap:anywhere}.change-card h4{font-size:18px;margin:16px 0}.change-card .mono{color:var(--muted)}.state-label{display:inline-block;border:1px solid var(--line);border-radius:5px;padding:3px 8px;font-size:12px;color:var(--muted)}.change-facts{display:flex;gap:28px;flex-wrap:wrap;margin:0;font-size:14px}.change-facts dt{color:var(--muted);font-size:12px}.change-facts dd{margin:3px 0 0}.attention-reason{margin:18px 0 0;border-top:1px solid var(--line);padding-top:12px;font-size:13px}.stale-notice{border-left:3px solid #a87925;padding:12px 16px;background:var(--bg);font-size:14px}.observation{margin-top:20px}.agenda-entry{border:1px solid var(--line);padding:16px;margin:16px 0;border-radius:8px;display:flex;justify-content:space-between;gap:16px;align-items:center}.agenda-entry h4{margin:0}.agenda-overview{padding:0;list-style:none}.agenda-overview>li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr) minmax(0,1.5fr);gap:16px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line)}.daily-agenda{overflow-wrap:anywhere}.agenda-reading{display:grid;grid-template-columns:minmax(0,1fr) minmax(180px,.4fr);gap:28px}.agenda-roadmap>h4{font-size:21px}.agenda-task,.agenda-concept{padding:12px 0;border-bottom:1px solid var(--line)}.agenda-task summary,.agenda-concept summary{cursor:pointer}.agenda-priority{font-weight:600}.agenda-priority.p0{color:var(--priority-p0)}.agenda-priority.p1{color:var(--priority-p1)}.agenda-priority.p2{color:var(--priority-p2)}.agenda-priority.p3{color:var(--priority-p3)}.agenda-task summary:focus-visible,.agenda-concept summary:focus-visible{outline:2px solid var(--accent);outline-offset:3px}.agenda-task h5,.agenda-reading h5{margin:16px 0 8px;font-size:14px}.agenda-scope{white-space:pre-wrap}.agenda-concept{font-size:14px}.agenda-concept summary{position:relative;color:var(--accent);text-decoration:underline dotted}.agenda-tooltip{position:absolute;bottom:calc(100% + 8px);right:0;max-width:80vw;width:260px;background:var(--ink);color:var(--surface);padding:12px;border-radius:6px;opacity:0;visibility:hidden;pointer-events:none;z-index:2;transition:opacity .18s,visibility .18s}.agenda-concept summary:hover .agenda-tooltip,.agenda-concept summary:focus-visible .agenda-tooltip{opacity:1;visibility:visible}@media(max-width:700px){.agenda-entry{align-items:flex-start;flex-direction:column}.agenda-overview>li,.agenda-reading{grid-template-columns:minmax(0,1fr);gap:8px}.agenda-tooltip{left:0;right:auto}}@media(prefers-reduced-motion:reduce){.agenda-tooltip{transition:none}}.suite-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:20px 0}.suite-card h4{margin:0;font-size:17px}.suite-card p{font-size:14px;color:var(--muted);margin:8px 0 16px}.live-list li{padding:18px 0;gap:8px}@media(max-width:600px){.dash{padding:20px 16px 40px}.workspace,.panel,.card{padding:18px}.workspace h3{font-size:20px}.change-sets,.suite-grid{grid-template-columns:1fr}.work-toolbar{grid-template-columns:1fr;gap:8px}.facts{grid-template-columns:1fr;gap:4px}.facts dd{margin-bottom:12px}.workspace>.card-head{flex-wrap:wrap;gap:0}.workspace .tabs{margin-top:16px;flex-wrap:wrap;gap:12px}.role .x{min-width:44px}.mono{overflow-wrap:anywhere}}.credential{border-left:3px solid var(--accent);padding:12px 16px;background:var(--bg);margin-top:12px}.credential textarea{width:100%;box-sizing:border-box;resize:vertical}.holds .hold{display:block;padding:12px 0;border-bottom:1px solid var(--line)}.hold .card-head{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:baseline}.hold-arguments{list-style:none;margin:6px 0;padding:6px 10px;border-left:3px solid var(--line);font-size:13px;overflow-wrap:anywhere}.risk-high,.risk-critical{color:#b3261e;border-color:currentColor}.decision-actions{margin-top:8px}.decision-form{display:flex;flex-direction:column;gap:8px;margin-top:8px;max-width:40rem}.decision-form label{display:flex;flex-direction:column;gap:4px;font-size:14px}.decision-form textarea{font:inherit}button.danger{background:#b3261e;border-color:#b3261e;color:#fff}.decision-applied{color:#2e7d32}.decision-failed,.decision-expired{color:#b3261e}.review-control{margin-top:8px}.decisions-log{margin-top:16px}.decisions-log summary{cursor:pointer;font-weight:600}.hypo{display:grid;gap:1.5rem}.hypo-header{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:1rem}.hypo-header h1{margin:0;font-size:32px}.hypo-sub{color:var(--muted);margin:.25rem 0 0}.hypo-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1rem}.hypo-card{border:1px solid var(--line);border-radius:.5rem;padding:1rem;display:grid;gap:.5rem;background:var(--surface)}.hypo-card-head{display:flex;justify-content:space-between;gap:.5rem;flex-wrap:wrap}.hypo-card-title{font-weight:600}.hypo-card-meta{color:var(--muted);font-size:.875rem;display:flex;flex-wrap:wrap;gap:.75rem}.hypo-card-actions{display:flex;gap:.75rem;flex-wrap:wrap}.hypo-card-actions a,.hypo-card-actions button{font-size:.875rem}.hypo-detail{border:1px solid var(--line);border-radius:.5rem;background:var(--surface);overflow:hidden}.hypo-detail-head{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:.75rem;padding:.75rem 1rem;border-bottom:1px solid var(--line);background:linear-gradient(to bottom,rgba(0,0,0,.01),transparent)}.hypo-detail-head h3{margin:0}.hypo-detail-meta{display:flex;flex-wrap:wrap;gap:.75rem;color:var(--muted);font-size:.875rem}.hypo-tabs{display:flex;gap:.75rem;flex-wrap:wrap;padding:.5rem 1rem 0}.hypo-tab{border:none;background:transparent;padding:.25rem 0;border-bottom:2px solid transparent;font:inherit;cursor:pointer}.hypo-tab[aria-selected=true]{border-color:var(--accent);font-weight:600}.hypo-body{padding:1rem 1.25rem 1.5rem;max-width:80ch}.hypo-body.tufte{font-family:et-book,Palatino,Palatino Linotype,Book Antiqua,Georgia,serif;line-height:1.8}.hypo-body.tufte h1,.hypo-body.tufte h2,.hypo-body.tufte h3{font-weight:400;font-style:italic}.hypo-body.tufte pre{background:var(--bg);padding:.75rem 1rem;overflow-x:auto;border-radius:.25rem}.hypo-body.tufte code{font-family:Iosevka,JetBrains Mono,monospace;font-size:.9em}.hypo-body.tufte table{width:100%;border-collapse:collapse}.hypo-body.tufte th,.hypo-body.tufte td{border:1px solid var(--line);padding:.4rem .6rem}.hypo-json{overflow:auto;white-space:pre}.hypo .syntax-key{color:var(--accent);font-weight:600}.hypo .syntax-string{color:var(--ink)}.hypo .syntax-literal{color:var(--muted);font-style:italic}.hypo-mvh{display:grid;gap:1rem}.hypo-mvh-section h4{margin:.25rem 0 .5rem}.hypo-mvh-section ul{margin:0;padding-left:1.25rem;display:grid;gap:.25rem}.hypo-mvh-section pre{background:var(--bg);padding:.75rem 1rem;overflow-x:auto;border-radius:.25rem}.hypo-empty{color:var(--muted)}@media(max-width:700px){.hypo-body{padding:.75rem}}.update-help{margin-top:.5rem}.update-help summary{cursor:pointer;font-size:.875rem}.update-help p{margin:.5rem 0 0}.time-details{margin-top:.5rem}.time-details summary{cursor:pointer;font-size:.875rem}.time-details p{margin:.5rem 0 0}.frog-activity{margin-top:.75rem}.frog-activity summary{cursor:pointer;font-size:.875rem}.frog-activity-log{width:100%;border-collapse:collapse;font-size:12px;margin-top:.5rem}.frog-activity-log th,.frog-activity-log td{padding:.25rem .4rem;text-align:left;border-bottom:1px solid var(--line)}.frog-activity-log th{color:var(--muted);font-weight:600}.frog-activity-log td button{padding:0;font-size:inherit}.workspace-actions,.keyboard-strip{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem}.keyboard-strip{justify-content:space-between;margin:.35rem 0 .5rem;font-size:.75rem;color:var(--muted)}.keyboard-strip button{display:inline-flex;align-items:center;gap:.35rem;min-height:44px}.ragbaz-appbar__panel .workspace-settings{display:grid;gap:.8rem}.settings-note{margin:0;font-size:.78rem;color:var(--muted)}.settings-field{display:grid;gap:.35rem;font-size:.85rem}.settings-field select{width:100%;min-height:44px;border:1px solid var(--line);border-radius:.4rem;background:var(--surface);color:var(--ink);font:inherit;padding:.4rem}.settings-toggles{display:grid;gap:.6rem}.settings-toggle{display:flex;gap:.55rem;align-items:start;font-size:.82rem}.settings-toggle input{margin-top:.2rem}.settings-toggle span{display:grid;gap:.2rem}.settings-toggle small{color:var(--muted);line-height:1.35}.frog-nav{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;margin:.65rem 0;padding:.4rem .55rem;border:1px solid var(--line);border-radius:.5rem;transition:opacity .16s ease,transform .16s ease}.frog-nav strong{font-size:.8rem;color:var(--muted)}.frog-nav button{min-height:44px}.frog-nav-settings{margin-inline-start:auto;display:inline-flex;align-items:center;gap:.35rem}.frog-nav--hidden{opacity:0;transform:translateY(-120%);pointer-events:none}.frog-settings{max-width:min(30rem,92vw);border:1px solid var(--line);border-radius:.6rem;padding:1rem;color:var(--ink);background:var(--surface)}.frog-settings h5{margin:0 0 .6rem}.frog-settings label{display:flex;gap:.5rem;align-items:center;font-size:.85rem}.frog-settings button{min-height:44px;margin-top:.75rem}.frog-inspector,.change-inspector{border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:.5rem;padding:.85rem 1rem;margin:.75rem 0;background:var(--surface);overflow-wrap:anywhere}.frog-inspector h5,.change-inspector h4{margin:0}.frog-inspector .card-head,.change-inspector .card-head{gap:.75rem}.frog-card-pills{display:flex;flex-wrap:wrap;gap:.3rem;margin:.4rem 0}.frog-task-head,.change-card-actions{display:flex;align-items:center;flex-wrap:wrap;gap:.35rem;margin:.4rem 0}.frog-inspect,.change-inspect{display:inline-flex;align-items:center;gap:.3rem;min-height:44px}.frog-inspect .ragbaz-icon,.change-inspect .ragbaz-icon,.keyboard-strip .ragbaz-icon{width:1rem;height:1rem}.change-card-actions .review-control{margin-top:0}[data-nav-record]:focus-visible{outline:3px solid var(--accent);outline-offset:2px}details>summary{min-height:32px}@media(forced-colors:active){.frog-nav,.frog-inspector,.change-inspector,.frog-settings{color:CanvasText;background:Canvas;border-color:CanvasText}[data-nav-record]:focus-visible{outline-color:Highlight}}@media(prefers-reduced-motion:reduce){.frog-nav{transition:none}}@media print{.frog-nav,.keyboard-strip,.workspace-actions,.frog-inspect,.change-inspect{display:none}}.page{display:grid;gap:24px}.page>.panel{margin:0}.page-head h1{font-size:32px}.page-head p{max-width:70ch;line-height:1.5;margin:0}.page-index{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:12px;font-size:14px}.section-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:12px}.section-head h2{margin:0}a.button{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);text-decoration:none;white-space:nowrap}.chip{display:inline-block;font-size:12px;font-weight:600;padding:2px 10px;border-radius:999px;border:1px solid var(--line);color:var(--muted);white-space:nowrap}.chip-ok{color:var(--accent);border-color:color-mix(in srgb,var(--accent) 45%,transparent);background:color-mix(in srgb,var(--accent) 10%,transparent)}.chip-warn{color:#8a5a00;border-color:#d9b44a;background:color-mix(in srgb,#d9b44a 16%,transparent)}@media(prefers-color-scheme:dark){.chip-warn{color:#e6c46a}}.pill{display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:600;line-height:1.4;padding:2px 10px;border-radius:999px;border:1px solid var(--line);white-space:nowrap}.pill-danger{color:#8c1d18;border-color:#d08b86;background:color-mix(in srgb,#b3261e 13%,transparent)}.pill-warn{color:#7a4f00;border-color:#d9b44a;background:color-mix(in srgb,#d9b44a 18%,transparent)}.pill-info{color:var(--accent);border-color:color-mix(in srgb,var(--accent) 45%,transparent);background:color-mix(in srgb,var(--accent) 10%,transparent)}.pill-ok{color:#1b6b2f;border-color:#7fbd8c;background:color-mix(in srgb,#2e7d32 10%,transparent)}@media(prefers-color-scheme:dark){.pill-danger{color:#ffb4ab;border-color:#a8554f}.pill-warn{color:#f0d27a;border-color:#8a7333}.pill-ok{color:#9ccc65;border-color:#4f7c45}}.nav-badge{margin-inline-start:6px;vertical-align:middle}.attention-counts{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.attention-checked{margin:4px 0 12px}.attention-list{list-style:none;margin:0;padding:0;display:grid;gap:10px}.attention-item{background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--line);border-radius:8px;padding:12px 16px}.attention-item p{margin:6px 0 0}.attention-item.attention-action-required{border-left-color:#b3261e}.attention-item.attention-degraded{border-left-color:#d9b44a}.attention-item.attention-info{border-left-color:var(--accent)}.attention-head{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.attention-meta{display:flex;gap:6px 14px;flex-wrap:wrap;font-size:13px}.attention-source{font-size:14px}.key-card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px;scroll-margin-top:88px}.key-card-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}.key-card-head h2{margin:0;font-size:20px}.key-summary{color:var(--muted);line-height:1.5;margin:8px 0 16px;max-width:75ch}.key-card>*+*{margin-top:12px}.key-card .row label.grow{flex:1 1 280px;display:grid;gap:4px}.key-card input[readonly]{width:100%;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px}.key-facts{border-collapse:collapse;width:100%;font-size:15px}.key-facts th{text-align:start;font-weight:600;padding-block:6px;padding-inline:0 16px;vertical-align:top;white-space:nowrap;width:1%}.key-facts td{padding:6px 0;line-height:1.5}.access{grid-template-columns:minmax(0,1fr);overflow-wrap:break-word}.key-card fieldset{min-width:0}@media(max-width:480px){.key-facts,.key-facts tbody,.key-facts tr,.key-facts th,.key-facts td{display:block;width:auto}.key-facts th{padding:6px 0 0}.key-facts td{padding-top:0}}.key-list{list-style:none;margin:0;padding:0}.key-list>li{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:space-between;padding:10px 0;border-top:1px solid var(--line)}.key-list>li>div{flex:1 1 260px;line-height:1.5}.scopes{border:1px solid var(--line);border-radius:8px;padding:8px 14px 12px}.scopes legend{font-weight:600;padding:0 4px}.scopes label{display:flex;gap:8px;align-items:center;margin-top:4px}.scopes input,.key-card label>input[type=checkbox]{min-height:auto;width:auto}.once{border:2px solid var(--accent);border-radius:8px;padding:4px 14px}.once pre{overflow-x:auto}details.how>summary{cursor:pointer;color:var(--accent)}details.how ol{line-height:1.6}details.how label{display:block;margin:8px 0}.needs-list{list-style:none;margin:0;padding:0;display:grid;gap:8px}.needs-list>li{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--line);border-radius:8px;padding:12px 16px}.needs-list>li p{margin:4px 0 0}.needs-list>li.needs-urgent{border-left-color:#b3261e}.needs-list>li.needs-warn{border-left-color:#d9b44a}.needs-list>li.needs-info{border-left-color:var(--accent)}.all-clear{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:12px 16px;margin:0}.instance-strip{list-style:none;margin:0;padding:0;display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}.instance-tile{display:grid;gap:6px;justify-items:start;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px;color:var(--ink);text-decoration:none}.instance-tile:hover,.instance-tile:focus-visible{border-color:var(--accent)}.ragbaz-appbar__panel .account-links{list-style:none;margin:0;padding:0;display:grid;gap:.35rem}.ragbaz-appbar__panel .account-links a{display:block;padding:.5rem .55rem;border:1px solid var(--line);border-radius:.4rem;text-decoration:none;color:var(--ink)}.ragbaz-appbar__panel .account-links a[aria-current=page]{border-color:var(--accent);color:var(--accent)}a.button.primary{background:var(--accent);border-color:var(--accent);color:var(--bg);font-weight:600}.instance-chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 0}.instance-about{margin-top:12px}.instance-about p{margin:8px 0}.instance-sections{display:flex;flex-wrap:wrap;gap:4px;border-bottom:1px solid var(--line);margin:0 0 20px}.instance-sections a{padding:10px 14px;text-decoration:none;color:var(--muted);border-bottom:2px solid transparent;margin-bottom:-1px}.instance-sections a[aria-current=page]{color:var(--accent);border-bottom-color:var(--accent);font-weight:600}.section-lede{margin:0 0 16px;max-width:75ch}.history-exports{list-style:none;padding:0;display:grid;gap:.5rem}.history-opened details{border-top:1px solid var(--line);padding:.5rem 0}.history-opened ol{padding-left:1.25rem}.history-text{white-space:pre-wrap}.key-list{list-style:none;padding:0;display:grid;gap:.75rem}.copyable{-webkit-user-select:all;user-select:all;overflow-wrap:anywhere}.case-form{display:grid;gap:14px;justify-items:start;border-top:1px solid var(--line);padding-top:14px}.case-form form{display:grid;gap:14px;justify-items:start;width:100%}.case-form label:not(.case-check){display:grid;gap:4px;width:100%;max-width:40rem}.case-form p{margin:0}.case-check{display:flex;gap:8px;align-items:baseline}.case-fingerprint{font-size:1.15rem;line-height:1.7}.case-opened{border-top:2px solid var(--accent);padding-top:14px;display:grid;gap:12px;justify-items:start}.case-opened>*{width:100%}.case-opened>button{width:auto}.case-opened h3{margin:0}.hw-tabs{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap;margin:1rem 0}.hw-tabs [aria-selected=true]{font-weight:600;border-bottom:2px solid var(--ink)}.hw-tabs input{margin-left:auto;min-width:12rem}.hw-list{list-style:none;padding:0;margin:0;display:grid;gap:.75rem}.hw-project{border:1px solid var(--line);border-radius:.5rem;padding:.75rem 1rem;background:var(--surface)}.hw-row{display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap}.hw-main{display:flex;flex-wrap:wrap;gap:.35rem .5rem;align-items:baseline;min-width:0;flex:1 1 20rem}.hw-key{font-size:1.05rem}.hw-state{text-transform:capitalize;color:var(--muted)}.hw-goal,.hw-next,.hw-meta{flex-basis:100%}.hw-meta{display:flex;flex-wrap:wrap;gap:.25rem 1rem;font-size:.85rem}.hw-actions{display:flex;gap:.5rem;align-items:flex-start}.hw-signal{font-size:.75rem;padding:.05rem .45rem;border-radius:999px;border:1px solid var(--line)}.hw-urgent{border-color:#b3261e;color:#b3261e}.hw-warn{border-color:#8a5a00;color:#8a5a00}.hw-ok{color:var(--muted)}.hw-history ol{margin:.5rem 0;padding-left:1.25rem;font-size:.9rem}.hw-history li:not(.hw-changed){color:var(--muted)}.hw-compare{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap}.hw-diff{display:grid;gap:.25rem;margin:.5rem 0 0}.hw-diff>div{display:grid;grid-template-columns:9rem 1fr;gap:.5rem}.hw-diff dt{color:var(--muted);text-transform:capitalize}.hw-diff dd{margin:0}.hw-diff ins{text-decoration:none;color:#1e6b2f}.hw-diff del{color:#b3261e}.hw-brief{margin-top:.5rem;border-top:1px dashed var(--line);padding-top:.5rem}.hw-brief-head{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap}.hw-brief-head span{margin-right:auto}.hw-brief pre{white-space:pre-wrap;max-height:24rem;overflow:auto;font-size:.85rem}.hw-error{color:#b3261e}.recovery-codes ol{display:grid;grid-template-columns:repeat(auto-fit,minmax(17rem,1fr));gap:.4rem 1.5rem;padding-left:2rem}.recovery-codes code{font-size:1rem;letter-spacing:.04em;-webkit-user-select:all;user-select:all;white-space:nowrap}.recovery-saved{display:flex;align-items:center;gap:.5rem;margin:.75rem 0}.recovery-saved input{width:auto}.term{text-decoration:underline dotted;text-underline-offset:2px;cursor:help}.term:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:2px}.vocab-help{margin:.25rem 0 .6rem;font-size:.85em;opacity:.72;max-width:64ch;line-height:1.45}.glossary-ref{margin-top:.5rem}.glossary-ref>summary{cursor:pointer;font-size:.85rem;opacity:.8}.glossary-ref>summary:hover{opacity:1}.glossary{margin:.5rem 0 0}.glossary>div{margin-bottom:.55rem}.glossary dt{font-weight:600;font-size:.85rem}.glossary dt .aka{font-weight:400;opacity:.6}.glossary dd{margin:.1rem 0 0;font-size:.82rem;opacity:.8}.term-code{text-decoration:underline dotted;text-underline-offset:2px;cursor:help}.term-code code{color:var(--accent);font-size:.92em}main.dash:not(.dash-shell){isolation:isolate}[data-skin-backdrop] main.dash:not(.dash-shell):before{content:"";position:fixed;top:0;right:0;bottom:0;left:0;z-index:-1;pointer-events:none;opacity:var(--skin-backdrop-opacity, .06)}[data-skin-backdrop=grid] main.dash:not(.dash-shell):before{color:var(--ink, #111);background-image:linear-gradient(currentColor 1px,transparent 1px),linear-gradient(90deg,currentColor 1px,transparent 1px);background-size:24px 24px}[data-skin-backdrop=dots] main.dash:not(.dash-shell):before{color:var(--ink, #111);background-image:radial-gradient(currentColor 1px,transparent 1.6px);background-size:20px 20px}[data-skin-backdrop=weave] main.dash:not(.dash-shell):before{color:var(--ink, #111);background-image:repeating-linear-gradient(45deg,currentColor 0 1px,transparent 1px 11px),repeating-linear-gradient(-45deg,currentColor 0 1px,transparent 1px 11px)}[data-skin-backdrop=topo] main.dash:not(.dash-shell):before{color:var(--accent);background-image:repeating-radial-gradient(circle at 30% 20%,transparent 0 17px,currentColor 17px 18px)}[data-skin-backdrop=mesh] main.dash:not(.dash-shell):before{color:var(--accent);background-image:radial-gradient(45% 45% at 18% 22%,currentColor,transparent),radial-gradient(45% 45% at 82% 64%,currentColor,transparent)}.skins{display:grid;gap:12px}.skins-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.skins-toggle{display:flex;flex-direction:row;align-items:center;gap:8px}.skins-toggle input{width:auto}.skins-manage summary{cursor:pointer;font-weight:600}.skins-list{list-style:none;padding:0;margin:10px 0;display:grid;gap:8px}.skins-list li{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.skins-name{font-weight:600;margin-right:auto}.skins-swatch{width:26px;height:18px;border-radius:4px;border:1px solid var(--line);display:inline-flex;align-items:center;justify-content:center}.skins-swatch i{width:8px;height:8px;border-radius:50%}.skins button.ghost{background:transparent;border:1px solid var(--line);border-radius:6px;padding:4px 8px;font-size:13px;color:var(--ink);cursor:pointer}.skins button.ghost:hover{background:var(--surface)}.skins button.ghost.danger{color:#b3261e}.skins-paste{display:grid;gap:4px;margin-top:10px}.skins-paste input[type=text]{min-width:0;flex:1}.skins-notice{color:var(--muted);font-size:13px}.skins-import-offer{border:1px solid var(--line);border-radius:8px;padding:10px 12px;background:var(--surface)}.skins-import-offer p{margin:0 0 8px}.skin-editor{border:1px solid var(--line);border-radius:8px;padding:12px;margin-top:12px;display:grid;gap:10px;background:var(--surface)}.skin-colors{display:flex;flex-wrap:wrap;gap:12px}.skin-colors label{display:grid;gap:4px;font-size:13px;text-align:center}.skin-colors input[type=color]{width:44px;height:30px;padding:0;border:1px solid var(--line);border-radius:6px;background:none}.skin-preview{border:1px solid var(--line);border-radius:8px;padding:18px;min-height:48px;display:flex;align-items:center;justify-content:center;font-weight:600;isolation:isolate;position:relative;overflow:hidden}.skin-preview[data-skin-backdrop]:before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;z-index:-1;pointer-events:none;opacity:var(--skin-backdrop-opacity, .06)}.skin-preview[data-skin-backdrop=grid]:before{color:currentColor;background-image:linear-gradient(currentColor 1px,transparent 1px),linear-gradient(90deg,currentColor 1px,transparent 1px);background-size:24px 24px}.skin-preview[data-skin-backdrop=dots]:before{background-image:radial-gradient(currentColor 1px,transparent 1.6px);background-size:20px 20px}.skin-preview[data-skin-backdrop=weave]:before{background-image:repeating-linear-gradient(45deg,currentColor 0 1px,transparent 1px 11px),repeating-linear-gradient(-45deg,currentColor 0 1px,transparent 1px 11px)}.skin-preview[data-skin-backdrop=topo]:before{background-image:repeating-radial-gradient(circle at 30% 20%,transparent 0 17px,currentColor 17px 18px)}.skin-preview[data-skin-backdrop=mesh]:before{background-image:radial-gradient(45% 45% at 18% 22%,currentColor,transparent),radial-gradient(45% 45% at 82% 64%,currentColor,transparent)}.store-picker{display:flex;flex-wrap:wrap;gap:8px}.store-picker button[aria-pressed=true]{border-color:var(--accent)}.store-split{display:grid;grid-template-columns:minmax(220px,1fr) minmax(0,2.4fr);gap:16px;align-items:start}@media(max-width:800px){.store-split{grid-template-columns:1fr}}.store-list{list-style:none;margin:0;padding:0 0 0 4px}.store-list ul{list-style:none;margin:0;padding-left:16px}.store-list li{margin:2px 0;overflow-wrap:anywhere}.store-list summary{cursor:pointer}.linkish{background:none;border:0;padding:0;color:var(--accent);cursor:pointer;font:inherit;text-align:left}.linkish[aria-current=true]{font-weight:600;text-decoration:underline}.store-stale{border-left:3px solid var(--accent);padding-left:8px}.store-path{font-size:15px;overflow-wrap:anywhere}.store-text{white-space:pre-wrap;overflow-wrap:anywhere;max-height:75vh;overflow:auto}.store-markdown{line-height:1.6;max-width:80ch;overflow-wrap:anywhere}.store-markdown pre{overflow:auto}', Vj = ["blocked", "failed", "denied", "not_ready", "changes_requested"], Zj = ["stale", "unavailable", "degraded", "pending", "waiting", "expired", "unreviewed", "review_required"], Xj = ["passed", "ready", "merged", "done", "released", "approved", "applied"], Ij = ["running", "starting", "active", "in-progress", "in_progress", "review", "evidence", "queued", "sent"];
async function Fj(s, l) {
  var u;
  const d = (u = globalThis.navigator) == null ? void 0 : u.clipboard;
  if (!d || typeof d.writeText != "function") return { ok: !1, reason: "unavailable" };
  try {
    return await d.writeText(s), { ok: !0 };
  } catch {
    return { ok: !1, reason: "denied" };
  }
}
function im(s) {
  return Vj.includes(s) ? "danger" : Zj.includes(s) ? "warning" : Xj.includes(s) ? "success" : Ij.includes(s) ? "active" : "neutral";
}
function Jj({ current: s, previous: l, threshold: d = 8, grace: u = 60, minScroll: f = 100, pointerInside: m = !1, focusInside: A = !1, menusOpen: v = 0 }) {
  if (!(Math.abs(s - l) < d && s > u))
    return s > l && s > f && !m && !A && v === 0;
}
const Wj = {
  person: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "12", cy: "7", r: "4" }),
    /* @__PURE__ */ r.jsx("path", { d: "M4 21v-2a8 8 0 0 1 16 0v2" })
  ] }),
  agent: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("rect", { x: "4", y: "7", width: "16", height: "14", rx: "3" }),
    /* @__PURE__ */ r.jsx("path", { d: "M12 3v4M2 12h2m16 0h2M8 16h8" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "8", cy: "12", r: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "16", cy: "12", r: "1" })
  ] }),
  persona: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "12", cy: "9", r: "3" }),
    /* @__PURE__ */ r.jsx("path", { d: "M6 19a6 6 0 0 1 12 0" })
  ] }),
  terminal: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2" }),
    /* @__PURE__ */ r.jsx("path", { d: "m7 9 3 3-3 3m5 0h5" })
  ] }),
  copy: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("rect", { x: "8", y: "8", width: "12", height: "12", rx: "2" }),
    /* @__PURE__ */ r.jsx("path", { d: "M16 8V4H4v12h4" })
  ] }),
  menu: /* @__PURE__ */ r.jsx(r.Fragment, { children: /* @__PURE__ */ r.jsx("path", { d: "M4 7h16M4 12h16M4 17h16" }) }),
  process: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("rect", { x: "3", y: "4", width: "18", height: "13", rx: "2" }),
    /* @__PURE__ */ r.jsx("path", { d: "m7 8 3 3-3 3m6 0h4M8 21h8m-4-4v4" })
  ] }),
  task: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "4", width: "15", height: "17", rx: "2" }),
    /* @__PURE__ */ r.jsx("path", { d: "M9 3h7v4H9zm0 9h7m-7 5h7M2 12h1m-1 5h1" })
  ] }),
  changeset: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("path", { d: "m12 2 9 10-9 10L3 12Z" }),
    /* @__PURE__ */ r.jsx("path", { d: "M8 12h8m-4-4v8" })
  ] }),
  evidence: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("path", { d: "M5 3h10l4 4v14H5Zm10 0v5h4M8 12h8m-8 4h3" }),
    /* @__PURE__ */ r.jsx("path", { d: "m13 17 2 2 4-4" })
  ] }),
  review: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("path", { d: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "12", cy: "12", r: "3" })
  ] }),
  handoff: /* @__PURE__ */ r.jsx(r.Fragment, { children: /* @__PURE__ */ r.jsx("path", { d: "M3 7h12m-4-4 4 4-4 4M21 17H9m4-4-4 4 4 4" }) }),
  container: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }),
    /* @__PURE__ */ r.jsx("path", { d: "M3 9h18M9 9v12" })
  ] }),
  oversight: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("path", { d: "m12 2 8 4v6c0 5-8 10-8 10S4 17 4 12V6Z" }),
    /* @__PURE__ */ r.jsx("path", { d: "M9 8v7m6-7v7" })
  ] }),
  "pull-request": /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "6", cy: "5", r: "2" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "6", cy: "19", r: "2" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "18", cy: "19", r: "2" }),
    /* @__PURE__ */ r.jsx("path", { d: "M6 7v10m12 0V9a4 4 0 0 0-4-4h-2m3-3-3 3 3 3" })
  ] }),
  "merge-request": /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "6", cy: "5", r: "2" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "6", cy: "19", r: "2" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "18", cy: "5", r: "2" }),
    /* @__PURE__ */ r.jsx("path", { d: "M6 7v10m12-10c0 6-12 3-12 9" })
  ] }),
  issue: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "12", cy: "12", r: "9" }),
    /* @__PURE__ */ r.jsx("path", { d: "M12 7v6m0 4h.01" })
  ] }),
  commit: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("path", { d: "M2 12h6m8 0h6" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "12", cy: "12", r: "4" })
  ] }),
  other: /* @__PURE__ */ r.jsx(r.Fragment, { children: /* @__PURE__ */ r.jsx("path", { d: "m10 14 4-4m-6 5-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 3 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0" }) }),
  external: /* @__PURE__ */ r.jsx(r.Fragment, { children: /* @__PURE__ */ r.jsx("path", { d: "M14 3h7v7m0-7L10 14M10 3H3v18h18v-7" }) }),
  inspect: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "10", cy: "10", r: "7" }),
    /* @__PURE__ */ r.jsx("path", { d: "m15 15 6 6" })
  ] }),
  check: /* @__PURE__ */ r.jsx("path", { d: "m4 12 5 5L20 6" }),
  close: /* @__PURE__ */ r.jsx("path", { d: "m5 5 14 14M19 5 5 19" }),
  clock: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "12", cy: "12", r: "9" }),
    /* @__PURE__ */ r.jsx("path", { d: "M12 6v6l4 2" })
  ] }),
  merge: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "6", cy: "5", r: "2" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "18", cy: "19", r: "2" }),
    /* @__PURE__ */ r.jsx("path", { d: "M6 7c0 8 12 2 12 10M18 3v14" })
  ] }),
  draft: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("path", { d: "m4 16 12-12 4 4L8 20H4Z" }),
    /* @__PURE__ */ r.jsx("path", { d: "m13 7 4 4" })
  ] }),
  unknown: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "12", cy: "12", r: "9" }),
    /* @__PURE__ */ r.jsx("path", { d: "M9 8a3 3 0 0 1 6 0c0 2-3 2-3 5m0 4h.01" })
  ] })
};
function Ea({ name: s, className: l = "" }) {
  return /* @__PURE__ */ r.jsx("svg", { className: `ragbaz-icon ${l}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", focusable: "false", children: Wj[s] });
}
function eC(s) {
  return s === "merged" ? "merge" : s === "draft" || s === "planned" || s === "idea" ? "draft" : ["closed", "failed", "denied", "abandoned", "blocked", "stopped"].includes(s) ? "close" : ["passed", "ready", "approved", "applied", "done", "released", "finished"].includes(s) ? "check" : ["unknown", "unavailable"].includes(s) ? "unknown" : "clock";
}
function cr({ state: s, label: l, source: d, category: u = "state" }) {
  const f = u === "risk" ? { low: "success", medium: "warning", high: "danger", critical: "danger", unknown: "neutral" }[s] ?? "neutral" : u === "priority" ? { low: "neutral", normal: "neutral", high: "warning", critical: "danger", p0: "danger", p1: "warning", p2: "active", p3: "neutral" }[s] ?? "neutral" : s === "merged" ? "merged" : s === "draft" ? "neutral" : s === "closed" ? "closed" : s === "open" ? "success" : s === "ongoing" ? "active" : im(s);
  return /* @__PURE__ */ r.jsxs("span", { className: "ragbaz-status-pill", "data-tone": f, "data-state": s, "data-category": u, "aria-label": d ? `${d}: ${l ?? s}` : void 0, children: [
    /* @__PURE__ */ r.jsx(Ea, { name: u === "risk" || u === "priority" ? s === "unknown" ? "unknown" : "issue" : eC(s) }),
    /* @__PURE__ */ r.jsx("span", { children: l ?? s.replaceAll("_", " ") })
  ] });
}
function ju({ open: s, title: l, children: d, onClose: u }) {
  const f = $.useRef(null), m = $.useId();
  return $.useEffect(() => {
    const A = f.current;
    s && A && !A.open && A.showModal(), !s && (A != null && A.open) && A.close();
  }, [s]), /* @__PURE__ */ r.jsxs("dialog", { ref: f, className: "ragbaz-inspector", "aria-labelledby": m, onClose: () => {
    s && u();
  }, children: [
    /* @__PURE__ */ r.jsxs("header", { className: "ragbaz-inspector-header", children: [
      /* @__PURE__ */ r.jsx("h2", { id: m, children: l }),
      /* @__PURE__ */ r.jsx("button", { type: "button", autoFocus: !0, onClick: () => {
        var A;
        return (A = f.current) == null ? void 0 : A.close();
      }, children: "Close" })
    ] }),
    s && d
  ] });
}
function nC({ value: s, label: l, successText: d = "Copied", failureText: u = "Copy unavailable — select manually", className: f = "" }) {
  const [m, A] = $.useState("idle"), v = $.useRef(null);
  $.useEffect(() => () => {
    v.current && clearTimeout(v.current);
  }, []);
  async function p() {
    const b = await Fj(s);
    v.current && clearTimeout(v.current), A(b.ok ? "copied" : "failed"), v.current = setTimeout(() => A("idle"), 2200);
  }
  return /* @__PURE__ */ r.jsxs("span", { className: `ragbaz-copy-control ${f}`, children: [
    /* @__PURE__ */ r.jsx("button", { className: "ragbaz-copy-button", type: "button", "aria-label": l, title: l, onClick: () => void p(), children: /* @__PURE__ */ r.jsx(Ea, { name: m === "copied" ? "check" : m === "failed" ? "close" : "copy" }) }),
    m === "idle" ? null : /* @__PURE__ */ r.jsx("span", { className: "ragbaz-copy-status", role: "status", "aria-live": "polite", children: m === "copied" ? d : u })
  ] });
}
function Cu({ command: s, label: l = "terminal command", description: d, inline: u = !1, className: f = "" }) {
  const m = /* @__PURE__ */ r.jsx(nC, { value: s, label: `Copy ${l}` });
  return u ? /* @__PURE__ */ r.jsxs("span", { className: `ragbaz-terminal-command ragbaz-terminal-command-inline ${f}`, role: "group", "aria-label": l, children: [
    /* @__PURE__ */ r.jsx(Ea, { name: "terminal", className: "ragbaz-command-glyph" }),
    /* @__PURE__ */ r.jsx("code", { className: "ragbaz-command-text", children: s }),
    m
  ] }) : /* @__PURE__ */ r.jsxs("div", { className: `ragbaz-terminal-command ragbaz-terminal-command-block ${f}`, role: "group", "aria-label": l, children: [
    d ? /* @__PURE__ */ r.jsx("p", { className: "ragbaz-command-description", children: d }) : null,
    /* @__PURE__ */ r.jsxs("div", { className: "ragbaz-command-line", children: [
      /* @__PURE__ */ r.jsx(Ea, { name: "terminal", className: "ragbaz-command-glyph" }),
      /* @__PURE__ */ r.jsx("pre", { children: /* @__PURE__ */ r.jsx("code", { className: "ragbaz-command-text", children: s }) }),
      m
    ] })
  ] });
}
$.createContext(null);
function tC({ open: s, title: l, onClose: d, mode: u, children: f, inlineClassName: m = "", inlineStyle: A, focusRestoreSelector: v, notFound: p = !1, notFoundContent: b }) {
  const k = $.useRef(!1);
  return $.useEffect(() => {
    if (k.current && !s && v) {
      const y = document.querySelector(v);
      y == null || y.focus();
    }
    k.current = s;
  }, [s, v]), !s || u === "tab" ? null : p ? u === "modal" ? /* @__PURE__ */ r.jsx(ju, { open: !0, title: `${l} (not found)`, onClose: d, children: b ?? /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Not found in this snapshot." }) }) : /* @__PURE__ */ r.jsx(
    "section",
    {
      className: m,
      "aria-label": `${l} (not found)`,
      tabIndex: -1,
      style: A,
      onKeyDown: (y) => {
        y.key === "Escape" && (y.preventDefault(), d());
      },
      children: b ?? /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Not found in this snapshot." })
    }
  ) : u === "modal" ? /* @__PURE__ */ r.jsx(ju, { open: s, title: l, onClose: d, children: f }) : /* @__PURE__ */ r.jsx(
    "section",
    {
      className: m,
      "aria-label": l,
      tabIndex: -1,
      style: A,
      onKeyDown: (y) => {
        y.key === "Escape" && (y.preventDefault(), d());
      },
      children: f
    }
  );
}
am.createElement;
const yg = am.createElement, aC = {
  error: "danger",
  danger: "danger",
  bad: "danger",
  blocked: "danger",
  failed: "danger",
  warn: "warning",
  warning: "warning",
  stale: "warning",
  pending: "warning",
  ok: "success",
  success: "success",
  passed: "success",
  done: "success",
  active: "active",
  loading: "active",
  running: "active",
  empty: "neutral",
  neutral: "neutral"
};
function fu({ tone: s = "neutral", title: l, children: d, className: u = "", role: f, as: m = "div" }) {
  const A = aC[s] ?? im(s), v = A === "danger" ? "alert" : "status";
  return yg(m, {
    className: ["ragbaz-state-notice", `ragbaz-state-notice--${A}`, u].filter(Boolean).join(" "),
    "data-tone": A,
    role: f === null ? void 0 : f ?? v
  }, l == null ? null : yg("strong", { className: "ragbaz-state-notice-title" }, l), d ?? null);
}
const sm = "ragbaz.language", iC = "lang", Sr = "sv", sC = Object.freeze([
  { code: "sv", name: "Svenska", sv: "svenska", en: "Swedish", group: "source", dir: "ltr", fallback: [] },
  { code: "fi", name: "Suomi", sv: "finska", en: "Finnish", group: "minority", dir: "ltr", fallback: ["sv"] },
  { code: "yi", name: "ייִדיש", sv: "jiddisch", en: "Yiddish", group: "minority", dir: "rtl", fallback: ["en", "sv"] },
  { code: "fit", name: "Meänkieli", sv: "meänkieli", en: "Meänkieli", group: "minority", dir: "ltr", fallback: ["fi", "sv"] },
  { code: "rom", name: "Romani chib", sv: "romani chib", en: "Romani", group: "minority", dir: "ltr", fallback: ["sv"] },
  { code: "se", name: "Davvisámegiella", sv: "nordsamiska", en: "Northern Sami", group: "minority", dir: "ltr", fallback: ["sv"] },
  { code: "smj", name: "Julevsámegiella", sv: "lulesamiska", en: "Lule Sami", group: "minority", dir: "ltr", fallback: ["sv"] },
  { code: "sma", name: "Åarjelsaemien gïele", sv: "sydsamiska", en: "Southern Sami", group: "minority", dir: "ltr", fallback: ["sv"] },
  { code: "ar", name: "العربية", sv: "arabiska", en: "Arabic", group: "sweden", dir: "rtl", fallback: ["en", "sv"] },
  { code: "bs", name: "Bosanski / Hrvatski / Srpski", sv: "bosniska, kroatiska, serbiska", en: "Bosnian, Croatian, Serbian", group: "sweden", dir: "ltr", fallback: ["en", "sv"] },
  { code: "prs", name: "دری", sv: "dari", en: "Dari", group: "sweden", dir: "rtl", fallback: ["fa", "en", "sv"] },
  { code: "fa", name: "فارسی", sv: "persiska", en: "Persian", group: "sweden", dir: "rtl", fallback: ["en", "sv"] },
  { code: "kmr", name: "Kurmancî", sv: "kurmanji (nordkurdiska)", en: "Kurmanji (Northern Kurdish)", group: "sweden", dir: "ltr", fallback: ["en", "sv"] },
  { code: "ckb", name: "کوردیی ناوەندی", sv: "sorani (centralkurdiska)", en: "Sorani (Central Kurdish)", group: "sweden", dir: "rtl", fallback: ["en", "sv"] },
  { code: "ps", name: "پښتو", sv: "pashto", en: "Pashto", group: "sweden", dir: "rtl", fallback: ["fa", "en", "sv"] },
  { code: "pl", name: "Polski", sv: "polska", en: "Polish", group: "sweden", dir: "ltr", fallback: ["en", "sv"] },
  { code: "so", name: "Soomaali", sv: "somaliska", en: "Somali", group: "sweden", dir: "ltr", fallback: ["en", "sv"] },
  { code: "sq", name: "Shqip", sv: "albanska", en: "Albanian", group: "sweden", dir: "ltr", fallback: ["en", "sv"] },
  { code: "ti", name: "ትግርኛ", sv: "tigrinja", en: "Tigrinya", group: "sweden", dir: "ltr", fallback: ["en", "sv"] },
  { code: "tr", name: "Türkçe", sv: "turkiska", en: "Turkish", group: "sweden", dir: "ltr", fallback: ["en", "sv"] },
  { code: "uk", name: "Українська", sv: "ukrainska", en: "Ukrainian", group: "sweden", dir: "ltr", fallback: ["en", "sv"] },
  { code: "en", name: "English", sv: "engelska", en: "English", group: "world", dir: "ltr", fallback: ["sv"] },
  { code: "fr", name: "Français", sv: "franska", en: "French", group: "world", dir: "ltr", fallback: ["en", "sv"] },
  { code: "zh", name: "中文（简体）", sv: "kinesiska", en: "Chinese (Simplified)", group: "world", dir: "ltr", fallback: ["en", "sv"] },
  { code: "ru", name: "Русский", sv: "ryska", en: "Russian", group: "world", dir: "ltr", fallback: ["en", "sv"] },
  { code: "es", name: "Español", sv: "spanska", en: "Spanish", group: "world", dir: "ltr", fallback: ["en", "sv"] },
  { code: "de", name: "Deutsch", sv: "tyska", en: "German", group: "world", dir: "ltr", fallback: ["en", "sv"] }
].map(Object.freeze)), zu = new Map(sC.map((s) => [s.code, s])), ur = { hr: "bs", sr: "bs", ku: "kmr", sme: "se", fkv: "fit", rmn: "rom", rmf: "rom", "zh-hans": "zh", "zh-cn": "zh", "zh-sg": "zh", "zh-hant": null, "zh-tw": null, "zh-hk": null }, bg = (s) => zu.get(s) || null;
function pu(s) {
  if (typeof s != "string" || s.length > 35 || !/^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$/.test(s)) return null;
  const l = s.toLowerCase();
  if (l in ur) return ur[l];
  if (zu.has(l)) return l;
  const d = l.split("-")[0];
  return d in ur ? ur[d] : zu.has(d) ? d : null;
}
function oC({ url: s = null, stored: l = null, browser: d = [], available: u = [Sr], defaultLanguage: f = "en" } = {}) {
  const m = s ? pu(new URL(s, "https://x.invalid").searchParams.get(iC) || "") : null;
  if (m) return { code: m, source: "url" };
  const A = pu(l || "");
  if (A) return { code: A, source: "stored" };
  for (const v of d) {
    const p = pu(v);
    if (p && u.includes(p)) return { code: p, source: "browser" };
  }
  return { code: u.includes(f) ? f : u[0] || Sr, source: "default" };
}
function om(s, l) {
  const d = bg(s) || bg(Sr), u = [d.code, ...d.fallback, Sr].filter((f, m, A) => A.indexOf(f) === m);
  return l ? u.filter((f) => l.includes(f)) : u;
}
const rm = /* @__PURE__ */ Object.assign({ "./locales/ar.json": () => Promise.resolve().then(() => vA).then((s) => s.default), "./locales/de.json": () => Promise.resolve().then(() => bA).then((s) => s.default), "./locales/es.json": () => Promise.resolve().then(() => xA).then((s) => s.default), "./locales/fi.json": () => Promise.resolve().then(() => SA).then((s) => s.default), "./locales/fr.json": () => Promise.resolve().then(() => CA).then((s) => s.default), "./locales/ru.json": () => Promise.resolve().then(() => AA).then((s) => s.default), "./locales/zh.json": () => Promise.resolve().then(() => NA).then((s) => s.default) }), rC = (s) => `./locales/${s}.json`, lm = ["en", "sv", ...Object.keys(rm).map((s) => s.slice(10, -5))], lC = "dash.language", kg = (s) => {
  try {
    return localStorage.getItem(s);
  } catch {
    return null;
  }
}, cC = (s) => {
  try {
    localStorage.setItem(sm, s);
  } catch {
  }
};
function uC() {
  if (typeof location > "u") return "en";
  const { code: s, source: l } = oC({
    url: location.href,
    stored: kg(sm) ?? kg(lC),
    browser: navigator.languages ?? [navigator.language],
    available: lm
  });
  return l === "url" && cC(s), s;
}
let Rs = null;
const dC = /* @__PURE__ */ new Set(), hC = (s) => {
  Rs = s, dC.forEach((l) => l());
};
function fC(s) {
  const l = om(s, lm)[0] ?? "en", d = rm[rC(l)];
  return d ? (d().then((u) => {
    (Rs == null ? void 0 : Rs.chosen) === s && hC({ chosen: s, shown: l, texts: u });
  }, () => {
  }), { chosen: s, shown: "en", texts: null }) : { chosen: s, shown: l, texts: null };
}
const pC = () => Rs ?? (Rs = fC(uC())), gC = () => om(pC().chosen).map((s, l) => l ? `${s};q=${(1 - l / 10).toFixed(1)}` : s).join(", ");
function cm(s) {
  const l = new URL(location.href);
  s(l.searchParams), history.replaceState(null, "", l.pathname + l.search + l.hash);
}
function um(s, l, d) {
  const u = new URL(location.href);
  return u.searchParams.set("view", s), u.searchParams.set(l, d), u.pathname + u.search + u.hash;
}
function xg(s, l) {
  cm((d) => d.set(s, l));
}
function mC(s) {
  cm((l) => l.delete(s));
}
const Es = "UTC", Oa = $.createContext(Es), dm = () => $.useContext(Oa), wg = /* @__PURE__ */ new Map();
function hm(s, l) {
  let d = wg.get(l);
  d || (d = new Intl.DateTimeFormat("en-US", {
    timeZone: l,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }), wg.set(l, d));
  const u = {};
  for (const f of d.formatToParts(s)) u[f.type] = f.value;
  return u.hour === "24" && (u.hour = "00"), u;
}
const Sg = /* @__PURE__ */ new Map();
function jg(s, l, d, u) {
  var A;
  const f = `${l}|${d}|${u}`;
  let m = Sg.get(f);
  return m || (m = new Intl.DateTimeFormat(d, { timeZone: l, timeZoneName: u }), Sg.set(f, m)), ((A = m.formatToParts(s).find((v) => v.type === "timeZoneName")) == null ? void 0 : A.value) ?? "";
}
function vC(s, l) {
  if (l === Es) return "UTC";
  for (const u of ["en-GB", "en-US"]) {
    const f = jg(s, l, u, "short");
    if (/^[A-Z]{2,5}$/.test(f) && f !== "GMT") return f;
  }
  const d = jg(s, l, "en-US", "shortOffset").replace(/^GMT/, "").replace("−", "-");
  return d ? `UTC${d}` : "UTC";
}
function jr(s, l) {
  const d = hm(s, l);
  return `${d.year}-${d.month}-${d.day} ${d.hour}:${d.minute} ${vC(s, l)}`;
}
function yC(s, l) {
  const d = hm(s, l);
  return `${d.year}-${d.month}-${d.day}`;
}
const fm = (s) => typeof s == "number" ? new Date(s * 1e3) : new Date(s);
function Ye({ at: s, dateOnly: l = !1 }) {
  const d = dm(), u = fm(s);
  if (Number.isNaN(u.getTime())) return /* @__PURE__ */ r.jsx(r.Fragment, { children: String(s) });
  const f = l ? yC(u, d) : jr(u, d), m = d === Es ? void 0 : jr(u, Es);
  return /* @__PURE__ */ r.jsx("time", { dateTime: u.toISOString(), title: m, children: f });
}
function Na({ at: s }) {
  const l = fm(s);
  return Number.isNaN(l.getTime()) ? /* @__PURE__ */ r.jsx(r.Fragment, { children: String(s) }) : /* @__PURE__ */ r.jsx("time", { dateTime: l.toISOString(), children: jr(l, Es) });
}
function pm({ at: s }) {
  const l = dm(), d = new Date(s * 1e3), u = Math.max(0, Math.round(Date.now() / 1e3 - s));
  if (u >= 86400) return /* @__PURE__ */ r.jsx(Ye, { at: s });
  const f = u < 45 ? "just now" : u < 3600 ? `${Math.round(u / 60)} min ago` : `${Math.round(u / 3600)} h ago`;
  return /* @__PURE__ */ r.jsx("time", { dateTime: d.toISOString(), title: jr(d, l), children: f });
}
function Cg({ kind: s }) {
  return s === "frog" ? /* @__PURE__ */ r.jsxs("svg", { className: "factory-icon", viewBox: "0 0 160 100", "aria-hidden": "true", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "19", y: "10", width: "122", height: "65", rx: "6", fill: "none", stroke: "currentColor", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("path", { d: "M59 11v49M100 11v49M29 24h20m20 0h21m20 0h21M29 36h20m20 0h21m20 0h21M29 47h15m26 0h16", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" }),
    /* @__PURE__ */ r.jsx("path", { d: "M43 75q-4-16 9-20 0-15 14-15 11 0 14 10 4-10 15-10 15 0 15 15 14 6 8 22-7 16-38 16-29 0-37-18Z", fill: "var(--surface, var(--bg))", stroke: "currentColor", strokeWidth: "2.5" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "66", cy: "55", r: "3", fill: "currentColor" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "96", cy: "55", r: "3", fill: "currentColor" }),
    /* @__PURE__ */ r.jsx("path", { d: "M62 75q18 13 37 0", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round" })
  ] }) : s === "keystore" ? /* @__PURE__ */ r.jsxs("svg", { className: "factory-icon", viewBox: "0 0 160 100", "aria-hidden": "true", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "24", y: "12", width: "112", height: "77", rx: "8", fill: "none", stroke: "currentColor", strokeWidth: "3" }),
    /* @__PURE__ */ r.jsx("rect", { x: "36", y: "24", width: "88", height: "53", rx: "5", fill: "none", stroke: "currentColor", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "68", cy: "48", r: "12", fill: "none", stroke: "currentColor", strokeWidth: "3" }),
    /* @__PURE__ */ r.jsx("path", { d: "M78 56l20 15m-7-6 5-7m-12 2 5-7M28 32h12m-12 32h12", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round" })
  ] }) : ["storage", "mneme", "hypomnema", "git", "agenda"].includes(s) ? /* @__PURE__ */ r.jsxs("svg", { className: "factory-icon", viewBox: "0 0 160 100", "aria-hidden": "true", children: [
    /* @__PURE__ */ r.jsx("ellipse", { cx: "80", cy: "24", rx: "45", ry: "13", fill: "none", stroke: "currentColor", strokeWidth: "3" }),
    /* @__PURE__ */ r.jsx("path", { d: "M35 24v49c0 18 90 18 90 0V24M35 48c0 18 90 18 90 0M35 71c0 18 90 18 90 0", fill: "none", stroke: "currentColor", strokeWidth: "3" }),
    /* @__PURE__ */ r.jsx("path", { d: "M45 42h7m-7 23h7", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round" })
  ] }) : s !== "rebeqah" && s !== "rbq" ? /* @__PURE__ */ r.jsx("svg", { className: "factory-icon", viewBox: "0 0 160 100", "aria-hidden": "true", children: /* @__PURE__ */ r.jsx("path", { d: s === "mouseion" ? "M25 40 80 12l55 28ZM35 45v40m30-40v40m30-40v40m30-40v40M20 88h120" : "M43 15h55l23 23v50H43ZM98 15v24h23M56 53h50M56 65h41M56 77h30", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinejoin: "round" }) }) : /* @__PURE__ */ r.jsxs("svg", { className: "factory-icon factory-longhouse", viewBox: "0 0 160 100", "aria-hidden": "true", children: [
    /* @__PURE__ */ r.jsx("path", { className: "factory-smoke", d: "M100 23c-10-5 10-8 1-15", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" }),
    /* @__PURE__ */ r.jsx("path", { className: "factory-smoke factory-smoke-second", d: "M107 21c-8-6 10-8 3-16", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
    /* @__PURE__ */ r.jsx("path", { d: "M95 40V25h13v26M23 60l13-25h77l23 25M31 61v27h98V61M23 60h113M40 35l-5-9m76 9 4-9", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinejoin: "round" }),
    /* @__PURE__ */ r.jsx("path", { d: "M75 88V66q8-8 16 0v22M43 69h15v12H43ZM109 67v21M38 39l-9 17m21-17-8 17m20-17-7 17m19-17-5 17m17-17-3 17m15-17 1 17m11-17 6 17", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinejoin: "round" })
  ] });
}
const bC = [
  ["idea", "Ideas"],
  ["ready", "Ready"],
  ["blocked", "Blocked"],
  ["in_progress", "In progress"],
  ["review", "Review"],
  ["done", "Done"],
  ["cancelled", "Cancelled"]
];
function kC(s) {
  return s.status === "cancelled" ? "cancelled" : s.lane === "done" ? "done" : s.lane === "blocked" || s.status === "blocked" || s.status === "todo" && s.unmetDependencies.length ? "blocked" : s.status === "review" ? "review" : s.status === "todo" ? "ready" : s.lane;
}
const dr = {
  idea: "Idea / backlog",
  todo: "Todo / not started",
  blocked: "Blocked",
  in_progress: "In progress",
  review: "Review",
  published: "Published",
  done: "Done",
  cancelled: "Cancelled"
}, xC = (s) => s === "done" || s === "cancelled", zg = (s) => ["p0", "p1", "p2", "p3"].includes(s) ? Number(s[1]) : 9;
function gm({ data: s, resolveRepository: l, inspection: d = "inline", onNavigationFailure: u, deepLink: f = !0, linkedChangeSets: m }) {
  var w;
  const [A, v] = $.useState(""), [p, b] = $.useState(""), [k, y] = $.useState(""), [_, U] = $.useState(!1), [F, I] = $.useState(Date.now), [V, De] = $.useState(() => f ? new URLSearchParams(location.search).get("task") : null), [Ue] = $.useState(() => f && new URLSearchParams(location.search).has("task")), [Re, _e] = $.useState(() => {
    try {
      const S = JSON.parse(localStorage.getItem("dash.frog.nav.v1") || "{}");
      return { autoHide: (S == null ? void 0 : S.autoHide) === !0 };
    } catch {
      return { autoHide: !1 };
    }
  }), [ce, Ae] = $.useState(!1), Q = $.useId(), ae = $.useRef(null);
  $.useEffect(() => {
    const S = setInterval(() => I(Date.now()), 5e3);
    return () => clearInterval(S);
  }, []), $.useEffect(() => {
    try {
      localStorage.setItem("dash.frog.nav.v1", JSON.stringify(Re));
    } catch {
    }
  }, [Re]), $.useEffect(() => {
    if (!Re.autoHide) return;
    let S = window.scrollY;
    const O = () => {
      var le;
      const H = Math.max(0, window.scrollY), B = Jj({ current: H, previous: S });
      B !== void 0 && ((le = ae.current) == null || le.classList.toggle("frog-nav--hidden", B), S = H);
    };
    return addEventListener("scroll", O, { passive: !0 }), () => {
      var H;
      removeEventListener("scroll", O), (H = ae.current) == null || H.classList.remove("frog-nav--hidden");
    };
  }, [Re.autoHide]);
  const M = Date.parse(s.sourceObservedAt ?? ""), K = F - M, oe = s.stale || !Number.isFinite(M) || K > 3e4 || K < -5e3, Te = [...new Set(s.items.map((S) => S.repository))].sort((S, O) => (S ?? "").localeCompare(O ?? "")), ye = s.items.filter((S) => (_ || !xC(S.status)) && (!p || JSON.stringify(S.repository) === p) && (!k || S.priority === k) && (!A || [S.title, S.id, S.repository, S.assignee, ...S.tags].join(" ").toLowerCase().includes(A.toLowerCase()))).sort((S, O) => zg(S.priority) - zg(O.priority) || S.id.localeCompare(O.id)), un = s.items.map((S) => ({ task: S, at: Date.parse(S.updatedAt || S.statusObservedAt || S.createdAt || "") || 0 })).filter((S) => Number.isFinite(S.at) && S.at > 0).sort((S, O) => O.at - S.at).slice(0, 10), Z = V ? s.items.find((S) => S.id === V) ?? null : null, q = Ue ? "inline" : d;
  function J(S) {
    requestAnimationFrame(() => {
      var B, le;
      const H = (((B = ae.current) == null ? void 0 : B.getRootNode()) ?? document).getElementById(`${Q}-task-${encodeURIComponent(S)}`);
      H && (H.open = !0, H.scrollIntoView({ block: "nearest" }), (le = H.querySelector("[data-nav-record]")) == null || le.focus());
    });
  }
  $.useEffect(() => {
    if (!V) return;
    if (!s.items.find((O) => O.id === V)) {
      u == null || u(`task ${V} is not in this snapshot`);
      return;
    }
    v(""), b(""), y(""), U(!0), J(V);
  }, []);
  function W(S) {
    if (!s.items.find((H) => H.id === S)) {
      u == null || u(`task ${S} is not in this snapshot`);
      return;
    }
    De(S), v(""), b(""), y(""), U(!0), f && xg("task", S), J(S);
  }
  function ke() {
    De(null), f && mC("task");
  }
  function me(S) {
    const O = S && (l == null ? void 0 : l(S));
    return O && O.href.startsWith("/") && !O.href.startsWith("//") && !O.href.includes("\\") ? /* @__PURE__ */ r.jsx("a", { href: O.href, children: O.title }) : S ?? "No repository recorded";
  }
  const Xe = (S) => S.map((O, H) => /* @__PURE__ */ r.jsxs("span", { children: [
    H ? ", " : "",
    s.items.some((B) => B.id === O) ? /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => W(O), children: O }) : /* @__PURE__ */ r.jsxs("span", { children: [
      O,
      " (not in this snapshot)"
    ] })
  ] }, O));
  function Yn(S) {
    const O = S.title || S.id;
    return d === "tab" ? /* @__PURE__ */ r.jsxs("a", { className: "link frog-inspect", href: um("frog-kanban", "task", S.id), target: "_blank", rel: "noopener noreferrer", "aria-label": `Inspect ${O} in a new browser tab`, children: [
      /* @__PURE__ */ r.jsx(Ea, { name: "external" }),
      " Inspect in new tab"
    ] }) : /* @__PURE__ */ r.jsxs("button", { type: "button", className: "link frog-inspect", "data-nav-record": !0, "data-task": S.id, "aria-label": `Inspect ${O}`, onClick: () => {
      De(S.id), f && xg("task", S.id);
    }, children: [
      /* @__PURE__ */ r.jsx(Ea, { name: "inspect" }),
      " Inspect"
    ] });
  }
  const ct = Z ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsxs("p", { className: "frog-card-pills", children: [
      /* @__PURE__ */ r.jsx(cr, { state: Z.status, label: dr[Z.status] ?? Z.status, source: "Frog snapshot" }),
      /* @__PURE__ */ r.jsx(cr, { state: Z.priority || "p3", category: "priority" })
    ] }),
    /* @__PURE__ */ r.jsx("p", { className: "mono", children: Z.id }),
    /* @__PURE__ */ r.jsx("p", { children: me(Z.repository) }),
    Z.assignee ? /* @__PURE__ */ r.jsxs("p", { children: [
      "Recorded assignee: ",
      Z.assignee,
      "."
    ] }) : null,
    Z.unmetDependencies.length ? /* @__PURE__ */ r.jsxs("p", { children: [
      "Unmet dependencies: ",
      Xe(Z.unmetDependencies)
    ] }) : null,
    Z.dependencies.length ? /* @__PURE__ */ r.jsxs("p", { children: [
      "Depends on: ",
      Xe(Z.dependencies)
    ] }) : null,
    Z.blocks.length ? /* @__PURE__ */ r.jsxs("p", { children: [
      "Blocks: ",
      Xe(Z.blocks)
    ] }) : null,
    Z.tags.length ? /* @__PURE__ */ r.jsxs("p", { children: [
      "Tags: ",
      Z.tags.join(", ")
    ] }) : null,
    (w = m == null ? void 0 : m[Z.id]) != null && w.length ? /* @__PURE__ */ r.jsxs("p", { children: [
      "WeftMark Change Sets: ",
      m[Z.id].map((S, O) => /* @__PURE__ */ r.jsxs("span", { children: [
        O ? ", " : "",
        /* @__PURE__ */ r.jsx("a", { href: S.href, title: S.title ?? void 0, children: S.id })
      ] }, S.id))
    ] }) : null,
    /* @__PURE__ */ r.jsxs("dl", { className: "facts", children: [
      /* @__PURE__ */ r.jsx("dt", { children: "Record updated" }),
      /* @__PURE__ */ r.jsx("dd", { children: Z.updatedAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        /* @__PURE__ */ r.jsx(Ye, { at: Z.updatedAt }),
        " · ",
        /* @__PURE__ */ r.jsx(Na, { at: Z.updatedAt })
      ] }) : "Unknown" }),
      /* @__PURE__ */ r.jsx("dt", { children: "Created" }),
      /* @__PURE__ */ r.jsx("dd", { children: Z.createdAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        /* @__PURE__ */ r.jsx(Ye, { at: Z.createdAt }),
        " · ",
        /* @__PURE__ */ r.jsx(Na, { at: Z.createdAt })
      ] }) : "Unknown" }),
      /* @__PURE__ */ r.jsx("dt", { children: "Status observed" }),
      /* @__PURE__ */ r.jsx("dd", { children: Z.statusObservedAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        /* @__PURE__ */ r.jsx(Ye, { at: Z.statusObservedAt }),
        " · ",
        /* @__PURE__ */ r.jsx(Na, { at: Z.statusObservedAt })
      ] }) : "Unknown" })
    ] }),
    /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
      "Native record: ",
      /* @__PURE__ */ r.jsx(Cu, { command: `frog --json task info ${Z.id}`, label: `Frog native record command for ${Z.id}`, inline: !0 })
    ] }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Read-only projection. Claim and edit the task in Frog." })
  ] }) : null;
  return s.status !== "ready" ? /* @__PURE__ */ r.jsxs("section", { "aria-label": "Frog tasks", children: [
    /* @__PURE__ */ r.jsxs("h4", { children: [
      /* @__PURE__ */ r.jsx("span", { className: "factory-icon-inline", children: /* @__PURE__ */ r.jsx(Cg, { kind: "frog" }) }),
      " Frog tasks ",
      s.status === "disabled" ? "are disabled" : "are unavailable"
    ] }),
    /* @__PURE__ */ r.jsxs(fu, { tone: "stale", className: "stale-notice", children: [
      s.status === "disabled" ? "The instance reports that its Frog source is disabled. Enable it on Rebekah to publish task snapshots." : "The instance reports that its Frog source is unavailable. Check the local Frog server and source response; this view does not provide a more specific cause.",
      " Task state is unknown, not an empty queue."
    ] })
  ] }) : /* @__PURE__ */ r.jsxs("section", { "aria-label": "Frog tasks", children: [
    /* @__PURE__ */ r.jsxs("h4", { children: [
      /* @__PURE__ */ r.jsx("span", { className: "factory-icon-inline", children: /* @__PURE__ */ r.jsx(Cg, { kind: "frog" }) }),
      " Frog tasks ",
      /* @__PURE__ */ r.jsx("span", { className: "state-label", children: "Read-only snapshot" })
    ] }),
    /* @__PURE__ */ r.jsxs("p", { className: oe ? "stale-notice" : "hint", role: "status", children: [
      oe ? "Stale or unknown source time. Recheck the native task state and ownership before acting. " : "Recently observed task snapshot. ",
      "Source observed ",
      s.sourceObservedAt ? /* @__PURE__ */ r.jsx(Ye, { at: s.sourceObservedAt }) : "at an unknown time",
      s.revision !== null ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        " · source revision ",
        /* @__PURE__ */ r.jsx("code", { children: s.revision })
      ] }) : null,
      "."
    ] }),
    s.truncated === !0 && /* @__PURE__ */ r.jsxs(fu, { tone: "stale", className: "stale-notice", children: [
      "Capped: showing ",
      s.items.length,
      " tasks, the source's limit of ",
      s.limit,
      ". More tasks exist in Frog and are not shown here. Raise ",
      /* @__PURE__ */ r.jsx("code", { children: "FROG_BOARD_LIMIT" }),
      " (1–1000) for the board server (",
      /* @__PURE__ */ r.jsx("code", { children: "frog web serve --model-limit" }),
      ") to see them."
    ] }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Ideas are backlog items; todo means not started. Assignments and readiness are observations, not active claims or locks. Claim, edit and finish work in Frog." }),
    /* @__PURE__ */ r.jsxs("nav", { className: "frog-nav", "aria-label": "Frog task navigation", ref: ae, children: [
      /* @__PURE__ */ r.jsx("strong", { children: "Tasks" }),
      un.slice(0, 5).map(({ task: S }) => /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => W(S.id), children: S.title }, S.id)),
      /* @__PURE__ */ r.jsxs("button", { type: "button", className: "frog-nav-settings", onClick: () => Ae(!0), children: [
        /* @__PURE__ */ r.jsx(Ea, { name: "container" }),
        " Navigation"
      ] })
    ] }),
    /* @__PURE__ */ r.jsx(ju, { open: ce, title: "Frog navigation", onClose: () => Ae(!1), children: /* @__PURE__ */ r.jsxs("div", { className: "frog-settings", children: [
      /* @__PURE__ */ r.jsxs("label", { children: [
        /* @__PURE__ */ r.jsx("input", { type: "checkbox", checked: Re.autoHide, onChange: (S) => _e({ autoHide: S.target.checked }) }),
        " Auto-hide this bar while scrolling down"
      ] }),
      /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
        "Task details open ",
        d === "tab" ? "in a new browser tab" : d === "modal" ? "in a dialog" : "on this page",
        ". Change this in workspace view settings. No framed view is used."
      ] })
    ] }) }),
    /* @__PURE__ */ r.jsxs("details", { className: "frog-activity", children: [
      /* @__PURE__ */ r.jsx("summary", { children: "Recent activity (last 10)" }),
      /* @__PURE__ */ r.jsxs("table", { className: "frog-activity-log", children: [
        /* @__PURE__ */ r.jsx("thead", { children: /* @__PURE__ */ r.jsxs("tr", { children: [
          /* @__PURE__ */ r.jsx("th", { children: "When" }),
          /* @__PURE__ */ r.jsx("th", { children: "Task" }),
          /* @__PURE__ */ r.jsx("th", { children: "State" })
        ] }) }),
        /* @__PURE__ */ r.jsx("tbody", { children: un.map(({ task: S, at: O }) => /* @__PURE__ */ r.jsxs("tr", { children: [
          /* @__PURE__ */ r.jsx("td", { children: /* @__PURE__ */ r.jsx(pm, { at: Math.floor(O / 1e3) }) }),
          /* @__PURE__ */ r.jsx("td", { children: /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => W(S.id), children: S.title }) }),
          /* @__PURE__ */ r.jsx("td", { children: dr[S.status] ?? S.status })
        ] }, `${S.id}-${O}`)) })
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: "frog-filters", children: [
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("label", { htmlFor: `${Q}-query`, children: "Find a task" }),
        /* @__PURE__ */ r.jsx("input", { id: `${Q}-query`, type: "search", value: A, onChange: (S) => v(S.target.value), placeholder: "Title, ID, tag, assignee" })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("label", { htmlFor: `${Q}-repository`, children: "Repository" }),
        /* @__PURE__ */ r.jsxs("select", { id: `${Q}-repository`, value: p, onChange: (S) => b(S.target.value), children: [
          /* @__PURE__ */ r.jsx("option", { value: "", children: "All repositories" }),
          Te.map((S) => /* @__PURE__ */ r.jsx("option", { value: JSON.stringify(S), children: S ?? "No repository" }, JSON.stringify(S)))
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("label", { htmlFor: `${Q}-priority`, children: "Task priority" }),
        /* @__PURE__ */ r.jsxs("select", { id: `${Q}-priority`, value: k, onChange: (S) => y(S.target.value), children: [
          /* @__PURE__ */ r.jsx("option", { value: "", children: "All priorities" }),
          ["p0", "p1", "p2", "p3"].map((S) => /* @__PURE__ */ r.jsx("option", { value: S, children: S.toUpperCase() }, S))
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("label", { className: "frog-completed", children: [
        /* @__PURE__ */ r.jsx("input", { type: "checkbox", checked: _, onChange: (S) => U(S.target.checked) }),
        " Include done and cancelled"
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("p", { className: "hint", "aria-live": "polite", children: [
      "Showing ",
      ye.length,
      " of ",
      s.items.length,
      " recorded tasks."
    ] }),
    /* @__PURE__ */ r.jsx(tC, { open: !!V, title: Z ? `Task: ${Z.title}` : "Task details", onClose: ke, mode: q, inlineClassName: "frog-inspector", focusRestoreSelector: V ? `[data-task="${CSS.escape(V)}"]` : void 0, notFound: !!V && !Z, notFoundContent: /* @__PURE__ */ r.jsxs("p", { className: "stale-notice", role: "status", children: [
      "That task is not in this snapshot. ",
      /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: ke, children: "Close" })
    ] }), children: Z ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsxs("div", { className: "card-head", children: [
        /* @__PURE__ */ r.jsx("h5", { children: Z.title }),
        /* @__PURE__ */ r.jsx("button", { type: "button", onClick: ke, children: "Close task" })
      ] }),
      ct
    ] }) : null }),
    ye.length ? /* @__PURE__ */ r.jsx("div", { className: "frog-lanes", children: bC.filter(([S]) => S !== "cancelled" || _).map(([S, O]) => {
      const H = ye.filter((B) => kC(B) === S);
      return /* @__PURE__ */ r.jsxs("section", { className: "frog-lane", "aria-labelledby": `${Q}-${S}`, children: [
        /* @__PURE__ */ r.jsxs("h5", { id: `${Q}-${S}`, children: [
          O,
          " ",
          /* @__PURE__ */ r.jsxs("span", { className: "muted", children: [
            "(",
            H.length,
            ")"
          ] })
        ] }),
        H.map((B) => /* @__PURE__ */ r.jsxs("details", { className: "frog-task", id: `${Q}-task-${encodeURIComponent(B.id)}`, children: [
          /* @__PURE__ */ r.jsxs("summary", { children: [
            /* @__PURE__ */ r.jsx("span", { children: B.title }),
            " ",
            /* @__PURE__ */ r.jsx("span", { className: `agenda-priority ${["p0", "p1", "p2", "p3"].includes(B.priority) ? B.priority : "p3"}`, children: B.priority }),
            /* @__PURE__ */ r.jsx("br", {}),
            /* @__PURE__ */ r.jsx("span", { className: "muted", children: dr[B.status] ?? B.status })
          ] }),
          /* @__PURE__ */ r.jsxs("div", { className: "frog-task-head", children: [
            /* @__PURE__ */ r.jsx(cr, { state: B.status, label: dr[B.status] ?? B.status, source: "Frog snapshot" }),
            /* @__PURE__ */ r.jsx(cr, { state: B.priority || "p3", category: "priority" }),
            Yn(B)
          ] }),
          /* @__PURE__ */ r.jsxs("p", { children: [
            /* @__PURE__ */ r.jsx("code", { children: B.id }),
            /* @__PURE__ */ r.jsx("br", {}),
            me(B.repository)
          ] }),
          /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Recorded assignee: ",
            B.assignee ?? "unassigned",
            "."
          ] }),
          B.status === "todo" && B.ready && !B.unmetDependencies.length ? /* @__PURE__ */ r.jsx("p", { className: "hint", children: oe ? "Readiness observation is stale." : "Source reports ready to start; recheck in Frog." }) : null,
          B.unmetDependencies.length ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Unmet dependencies: ",
            Xe(B.unmetDependencies)
          ] }) : null,
          B.dependencies.length ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Depends on: ",
            Xe(B.dependencies)
          ] }) : null,
          B.blocks.length ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Blocks: ",
            Xe(B.blocks)
          ] }) : null,
          B.tags.length ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Tags: ",
            B.tags.join(", ")
          ] }) : null,
          B.updatedAt ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Record updated ",
            /* @__PURE__ */ r.jsx(Ye, { at: B.updatedAt }),
            "."
          ] }) : null,
          B.createdAt ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Created ",
            /* @__PURE__ */ r.jsx(Ye, { at: B.createdAt }),
            "."
          ] }) : null,
          B.statusObservedAt ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Status observed ",
            /* @__PURE__ */ r.jsx(Ye, { at: B.statusObservedAt }),
            "."
          ] }) : null,
          /* @__PURE__ */ r.jsxs("details", { className: "time-details", children: [
            /* @__PURE__ */ r.jsx("summary", { children: "Exact source times (UTC)" }),
            /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
              "Captured: ",
              s.sourceObservedAt ? /* @__PURE__ */ r.jsx(Na, { at: s.sourceObservedAt }) : "unknown"
            ] }),
            /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
              "Updated: ",
              B.updatedAt ? /* @__PURE__ */ r.jsx(Na, { at: B.updatedAt }) : "unknown"
            ] }),
            /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
              "Created: ",
              B.createdAt ? /* @__PURE__ */ r.jsx(Na, { at: B.createdAt }) : "unknown"
            ] }),
            /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
              "Status observed: ",
              B.statusObservedAt ? /* @__PURE__ */ r.jsx(Na, { at: B.statusObservedAt }) : "unknown"
            ] })
          ] }),
          /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Native record: ",
            /* @__PURE__ */ r.jsx(Cu, { command: `frog --json task info ${B.id}`, label: `Frog native record command for ${B.id}`, inline: !0 })
          ] })
        ] }, B.id))
      ] }, S);
    }) }) : /* @__PURE__ */ r.jsx(fu, { tone: "empty", className: "empty-state", children: s.items.length ? "No recorded tasks match these filters." : "This snapshot records no tasks." })
  ] });
}
const Ag = /* @__PURE__ */ new Set(["idea", "blocked", "in_progress", "done"]), Ra = (s, l = 200) => typeof s == "string" && s.length <= l, wC = (s) => Array.isArray(s) && s.length <= 100 && s.every((l) => Ra(l));
function mm(s, l, d = Math.floor(Date.now() / 1e3)) {
  if (!s || s.source !== "rebekah-gateway" || s.read_only !== !0 || typeof s.stale != "boolean" || !["ready", "disabled", "unavailable"].includes(s.status) || !Array.isArray(s.items) || !Array.isArray(s.lanes)) return !1;
  if (s.status !== "ready") return s.stale && s.items.length === 0 && s.lanes.length === 0 && s.source_observed_at === null && s.revision === null;
  const u = l(s.source_observed_at);
  if (u === null || u > d + 300 || !Number.isSafeInteger(s.revision) || s.revision < 0 || s.lanes.length !== 4 || new Set(s.lanes.map((m) => m == null ? void 0 : m.id)).size !== 4 || s.lanes.some((m) => !Ag.has(m == null ? void 0 : m.id) || !Ra(m == null ? void 0 : m.title, 100)) || s.items.length > 1e3) return !1;
  const f = /* @__PURE__ */ new Set();
  for (const m of s.items) {
    if (!m || !Ra(m.id) || !m.id || f.has(m.id) || !Ra(m.title, 500) || !Ra(m.status) || !Ra(m.priority) || !Ag.has(m.lane) || typeof m.ready != "boolean") return !1;
    f.add(m.id);
    for (const A of ["repository", "assignee"]) if (m[A] !== null && !Ra(m[A])) return !1;
    for (const A of ["unmet_dependencies", "dependencies", "blocks", "tags"]) if (!wC(m[A])) return !1;
    for (const A of ["created_at", "updated_at", "status_observed_at"]) if (m[A] !== null && l(m[A]) === null) return !1;
  }
  return !0;
}
function vm(s) {
  const l = Date.now() - Date.parse(s.source_observed_at);
  return {
    status: s.status,
    readOnly: !0,
    sourceObservedAt: s.source_observed_at,
    revision: s.revision,
    stale: s.stale || s.status !== "ready" || l > 3e4 || l < -5e3,
    // A source that cut its board says so; keep that so no view shows it as whole.
    ...typeof s.truncated == "boolean" && Number.isSafeInteger(s.limit) && s.limit >= 1 && s.limit <= 1e3 ? { truncated: s.truncated, limit: s.limit } : {},
    lanes: s.lanes.map(({ id: d, title: u }) => ({ id: d, title: u })),
    items: s.items.map((d) => ({
      id: d.id,
      title: d.title,
      priority: d.priority,
      status: d.status,
      lane: d.lane,
      repository: d.repository,
      assignee: d.assignee,
      ready: d.ready,
      unmetDependencies: [...d.unmet_dependencies],
      dependencies: [...d.dependencies],
      blocks: [...d.blocks],
      tags: [...d.tags],
      createdAt: d.created_at,
      updatedAt: d.updated_at,
      statusObservedAt: d.status_observed_at
    }))
  };
}
const SC = (s) => {
  if (typeof s != "string") return null;
  const l = Date.parse(s);
  return Number.isFinite(l) ? Math.floor(l / 1e3) : null;
}, Tg = (s) => s.replace(/:root\b/g, ":host"), Ng = {
  schema: "rebekah.frog-kanban.v1",
  status: "unavailable",
  readOnly: !0,
  stale: !0,
  observedAt: null,
  sourceObservedAt: null,
  revision: null,
  lanes: [],
  items: []
};
function gT(s, l) {
  const d = s.shadowRoot ?? s.attachShadow({ mode: "open" });
  d.replaceChildren();
  const u = document.createElement("style");
  u.textContent = Tg(_a) + `
` + Tg(Ma) + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif}`;
  const f = document.createElement("div");
  f.className = "frog-board-standalone", d.append(u, f);
  const m = Da.createRoot(f);
  let A = 0, v, p = null;
  const b = () => m.render(
    /* @__PURE__ */ r.jsx($.StrictMode, { children: p ? /* @__PURE__ */ r.jsx(gm, { data: p, inspection: "inline", deepLink: !1 }) : /* @__PURE__ */ r.jsx("p", { className: "status", children: "Loading Frog tasks…" }) })
  );
  async function k() {
    var F, I;
    const _ = ++A;
    let U;
    try {
      const V = await l.load();
      if (_ !== A) return;
      mm(V, SC) ? U = { schema: "rebekah.frog-kanban.v1", observedAt: (/* @__PURE__ */ new Date()).toISOString(), ...vm(V) } : ((F = l.onError) == null || F.call(l, "The Frog source returned a payload this board does not accept."), U = Ng);
    } catch (V) {
      if (_ !== A) return;
      (I = l.onError) == null || I.call(l, V instanceof Error ? V.message : "Frog tasks could not be loaded."), U = Ng;
    }
    p = U, b();
  }
  b(), k();
  const y = l.intervalMs ?? 8e3;
  return y > 0 && (v = setInterval(() => void k(), y)), {
    refresh: k,
    unmount() {
      A += 1, v && clearInterval(v), m.unmount(), d.replaceChildren();
    }
  };
}
const jC = /* @__PURE__ */ new Set(["ready", "not-configured", "unavailable", "contract-mismatch"]), he = (s, l) => typeof s == "string" && s.length <= l, aa = (s, l) => Array.isArray(s) && s.length <= l, ia = (s) => Number.isSafeInteger(s) && s >= 0, Rg = (s, l) => s === null || l(s) !== null, CC = (s, l) => {
  if (s === null) return !0;
  const d = l(s);
  return d !== null && d <= Math.floor(Date.now() / 1e3);
};
function ym(s) {
  if (typeof s != "string" || s.length > 2e3) return null;
  try {
    const l = new URL(s);
    return l.protocol === "https:" && !l.username && !l.password ? l.href : null;
  } catch {
    return null;
  }
}
const zC = (s, l) => {
  if (s == null) return !0;
  if (typeof s != "object" || typeof s.available != "boolean") return !1;
  if (!s.available) return typeof s.reason == "string" && s.reason.length <= 200 && aa(s.change_sets, 20) && s.change_sets.length === 0;
  if (s.reason !== "" || !aa(s.change_sets, 20)) return !1;
  const d = /* @__PURE__ */ new Set();
  return s.change_sets.every((u) => !u || !he(u.id, 120) || !/^[A-Za-z0-9][A-Za-z0-9._-]{0,119}$/.test(u.id) || d.has(u.id) ? !1 : (d.add(u.id), he(u.goal, 400) && he(u.state, 40) && he(u.readiness, 40) && he(u.branch, 200) && he(u.head, 64) && CC(u.observed_at, l) && ia(u.evidence_current) && ia(u.evidence_failed) && ia(u.evidence_obsolete) && ia(u.dirty_paths) && ia(u.scope_collisions)));
}, AC = (s) => s == null ? null : {
  available: s.available,
  reason: s.reason,
  changeSets: s.change_sets.map((l) => ({
    id: l.id,
    goal: l.goal,
    state: l.state,
    readiness: l.readiness,
    branch: l.branch,
    head: l.head,
    observedAt: l.observed_at ?? null,
    evidenceCurrent: l.evidence_current,
    evidenceFailed: l.evidence_failed,
    evidenceObsolete: l.evidence_obsolete,
    dirtyPaths: l.dirty_paths,
    scopeCollisions: l.scope_collisions
  }))
};
function bm(s, l) {
  if (!jC.has(s == null ? void 0 : s.status) || !aa(s.items, 10) || !ia(s.collection_error_count) || s.source !== "rebekah-gateway" || typeof s.stale != "boolean") return !1;
  if (s.generation != null) {
    const b = s.generation;
    if (!["none", "ollama-local", "opencode-hosted"].includes(b.provider) || !["online", "offline"].includes(b.network) || !["ready", "fallback"].includes(b.status) || !he(b.model, 200) || !he(b.model_digest, 100) || !he(b.summary, 4e3) || !he(b.reason, 400)) return !1;
  }
  if (s.status === "contract-mismatch")
    return he(s.generator_contract, 120) && aa(s.supported_contracts, 16) && s.supported_contracts.every((b) => he(b, 120));
  if (s.status !== "ready") return s.items.length === 0 && s.source_observed_at === null;
  const d = s.generator;
  if (d != null && (typeof d != "object" || d.revision !== null && !/^[0-9a-f]{40}$/.test(d.revision) || d.dirty !== null && typeof d.dirty != "boolean") || s.generator_contract !== null && s.generator_contract !== void 0 && !he(s.generator_contract, 120)) return !1;
  const u = l(s.source_observed_at), f = l(s.generated_at), m = l(s.window_start), A = l(s.window_end), v = l(s.observed_at);
  if ([u, f, m, A, v].some((b) => b === null) || !(m < A && A <= u && u <= f && f <= v + 300) || !he(s.generation_id, 120) || !he(s.ranking, 400)) return !1;
  const p = /* @__PURE__ */ new Set();
  return s.items.every((b) => !b || !he(b.id, 100) || !/^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/.test(b.id) || p.has(b.id) || (p.add(b.id), !he(b.title, 100) || !he(b.head, 64) || !ia(b.commit_count) || !ia(b.local_path_count) || !Rg(b.last_commit_at, l)) || !he(b.recent_work, 400) || !he(b.next_move, 400) || !he(b.note, 3e3) || typeof b.tasks_truncated != "boolean" || !zC(b.governed, l) || !aa(b.tasks, 40) || !aa(b.concepts, 8) ? !1 : b.tasks.every((k) => k && he(k.id, 120) && he(k.title, 300) && he(k.status, 40) && he(k.priority, 20) && he(k.owner, 120) && Rg(k.updated_at, l) && he(k.why, 12e3) && he(k.scope, 12e3) && typeof k.scope_truncated == "boolean" && he(k.scheduler_note, 2e3) && aa(k.steps, 10) && k.steps.every((y) => he(y, 2e3)) && aa(k.dependencies, 40) && k.dependencies.every((y) => y && he(y.id, 120) && he(y.relation, 40) && he(y.status, 40))) && b.concepts.every((k) => k && he(k.id, 80) && he(k.title, 200) && he(k.brief, 1e3) && he(k.description, 6e3) && (k.source_url === null || ym(k.source_url) !== null)));
}
function km(s) {
  var d, u;
  const l = {
    generatorContract: s.generator_contract ?? null,
    supportedContracts: Array.isArray(s.supported_contracts) ? s.supported_contracts : [],
    generatorRevision: ((d = s.generator) == null ? void 0 : d.revision) ?? null,
    generatorDirty: ((u = s.generator) == null ? void 0 : u.dirty) ?? null
  };
  return s.status !== "ready" ? {
    status: s.status,
    sourceObservedAt: null,
    generatedAt: null,
    generationId: null,
    windowStart: null,
    windowEnd: null,
    ranking: null,
    collectionErrorCount: s.collection_error_count,
    items: [],
    generation: null,
    ...l
  } : {
    status: s.status,
    sourceObservedAt: s.source_observed_at ?? null,
    generatedAt: s.generated_at ?? null,
    generationId: s.generation_id ?? null,
    windowStart: s.window_start ?? null,
    windowEnd: s.window_end ?? null,
    ranking: s.ranking ?? null,
    collectionErrorCount: s.collection_error_count,
    ...l,
    generation: s.generation == null ? null : {
      provider: s.generation.provider,
      model: s.generation.model,
      modelDigest: s.generation.model_digest,
      network: s.generation.network,
      status: s.generation.status,
      summary: s.generation.summary,
      reason: s.generation.reason
    },
    items: s.items.map((f) => ({
      id: f.id,
      title: f.title,
      commitCount: f.commit_count,
      localPathCount: f.local_path_count,
      head: f.head,
      lastCommitAt: f.last_commit_at,
      recentWork: f.recent_work,
      nextMove: f.next_move,
      note: f.note,
      tasksTruncated: f.tasks_truncated,
      governed: AC(f.governed),
      tasks: f.tasks.map((m) => ({
        id: m.id,
        title: m.title,
        status: m.status,
        priority: m.priority,
        owner: m.owner,
        updatedAt: m.updated_at,
        why: m.why,
        scope: m.scope,
        scopeTruncated: m.scope_truncated,
        steps: m.steps,
        dependencies: m.dependencies.map((A) => ({ id: A.id, relation: A.relation, status: A.status })),
        schedulerNote: m.scheduler_note
      })),
      concepts: f.concepts.map((m) => ({ id: m.id, title: m.title, brief: m.brief, description: m.description, sourceUrl: ym(m.source_url) }))
    }))
  };
}
const Au = "rebekah.daily-agenda.v1", Eg = 384 * 1024, Dg = (s) => {
  if (typeof s != "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,9})?(?:Z|[+-]\d{2}:\d{2})$/.test(s)) return null;
  const l = Date.parse(s);
  return Number.isFinite(l) ? Math.floor(l / 1e3) : null;
}, _g = (s, l) => typeof s == "string" && s.length <= l;
function TC() {
  return {
    schema: Au,
    observedAt: null,
    stale: !0,
    status: "unavailable",
    sourceObservedAt: null,
    generatedAt: null,
    generationId: null,
    windowStart: null,
    windowEnd: null,
    ranking: null,
    collectionErrorCount: 0,
    generatorContract: null,
    supportedContracts: [],
    generatorRevision: null,
    generatorDirty: null,
    generation: null,
    items: []
  };
}
function NC(s) {
  try {
    if (!s || s.schema !== Au || !Array.isArray(s.items) || s.items.length > 10 || typeof s.observed_at != "string" || Dg(s.observed_at) === null) return null;
    const l = JSON.stringify(s);
    if (typeof l != "string" || l.length > Eg || new TextEncoder().encode(l).length > Eg) return null;
    const d = JSON.parse(l);
    return !bm(d, Dg) || d.status !== "ready" && (d.items.length !== 0 || d.source_observed_at !== null) || d.generator_contract != null && !_g(d.generator_contract, 120) || d.supported_contracts != null && (!Array.isArray(d.supported_contracts) || d.supported_contracts.length > 16 || !d.supported_contracts.every((u) => _g(u, 120))) || d.generator != null && (typeof d.generator != "object" || d.generator.revision !== null && !/^[0-9a-f]{40}$/.test(d.generator.revision) || d.generator.dirty !== null && typeof d.generator.dirty != "boolean") ? null : { schema: Au, observedAt: d.observed_at, stale: d.stale, ...km(d) };
  } catch {
    return null;
  }
}
function Mg(s) {
  return typeof s == "string" && /^[A-Za-z0-9][A-Za-z0-9._:-]{0,119}$/.test(s) ? "frog --json task info " + s : null;
}
function RC(s) {
  return s === "p0" || s === "p1" || s === "p2" || s === "p3" ? `agenda-priority ${s}` : "muted";
}
function EC({ data: s }) {
  var p;
  const [l, d] = $.useState(""), [u, f] = $.useState(Date.now()), m = $.useId();
  $.useEffect(() => {
    const b = setInterval(() => f(Date.now()), 6e4);
    return () => clearInterval(b);
  }, []);
  const A = s.stale || s.sourceObservedAt !== null && u - Date.parse(s.sourceObservedAt) > 24 * 3600 * 1e3, v = s.items.find((b) => b.id === l);
  return s.status !== "ready" ? s.status === "contract-mismatch" ? /* @__PURE__ */ r.jsxs("div", { className: "empty-state", role: "status", children: [
    /* @__PURE__ */ r.jsx("h4", { children: "Daily Agenda needs a newer gateway" }),
    /* @__PURE__ */ r.jsx("p", { children: "The generated edition is intact but this reader does not understand it, so nothing is shown rather than something wrong." }),
    /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
      "Edition contract: ",
      /* @__PURE__ */ r.jsx("code", { children: s.generatorContract }),
      ". This gateway supports: ",
      s.supportedContracts.length ? s.supportedContracts.join(", ") : "none recorded",
      ". Update the instance image; the report on disk needs no change."
    ] })
  ] }) : /* @__PURE__ */ r.jsxs("div", { className: "empty-state", role: "status", children: [
    /* @__PURE__ */ r.jsxs("h4", { children: [
      "Daily Agenda ",
      s.status === "not-configured" ? "is not configured" : "is unavailable"
    ] }),
    /* @__PURE__ */ r.jsx("p", { children: s.status === "not-configured" ? "Ask the instance operator to mount the generated agenda directory read-only and set REBEKAH_DAILY_AGENDA_DIR." : "The latest edition could not be read or verified. Ask the operator to finish generation, then reload." })
  ] }) : /* @__PURE__ */ r.jsxs("div", { className: "daily-agenda", children: [
    /* @__PURE__ */ r.jsx("p", { className: "muted", children: "A Git-week overview and Frog roadmap. Activity is not priority; suggestions do not assign or complete native tasks." }),
    /* @__PURE__ */ r.jsxs("p", { className: A ? "stale-notice" : "hint", role: "status", children: [
      A ? "Older than a daily checkpoint or marked stale. Recheck owners and source state before acting. " : "",
      "Git/Frog observed ",
      s.sourceObservedAt ? /* @__PURE__ */ r.jsx(Ye, { at: s.sourceObservedAt }) : "at an unknown time",
      ". ",
      s.generatedAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        "Rendered ",
        /* @__PURE__ */ r.jsx(Ye, { at: s.generatedAt }),
        "."
      ] }) : null
    ] }),
    /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
      s.ranking,
      ". ",
      s.windowStart && s.windowEnd ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        "Window: ",
        /* @__PURE__ */ r.jsx(Ye, { at: s.windowStart }),
        " — ",
        /* @__PURE__ */ r.jsx(Ye, { at: s.windowEnd }),
        "."
      ] }) : null,
      " Local counts are current changed/untracked paths, not dated work."
    ] }),
    s.generatorRevision ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
      "Generated by ",
      /* @__PURE__ */ r.jsx("code", { children: s.generatorRevision.slice(0, 12) }),
      s.generatorDirty ? " (uncommitted changes present)" : "",
      " under contract ",
      /* @__PURE__ */ r.jsx("code", { children: s.generatorContract ?? "unrecorded" }),
      "."
    ] }) : null,
    s.collectionErrorCount > 0 ? /* @__PURE__ */ r.jsxs("p", { className: "stale-notice", role: "status", children: [
      "Incomplete collection: ",
      s.collectionErrorCount,
      " source failures in this edition."
    ] }) : null,
    /* @__PURE__ */ r.jsxs("details", { className: "agenda-report", children: [
      /* @__PURE__ */ r.jsxs("summary", { children: [
        "Daily agent report · LLM: ",
        ((p = s.generation) == null ? void 0 : p.model) ?? "not recorded (legacy edition)"
      ] }),
      s.generation ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
          "Provider: ",
          s.generation.provider,
          " · Internet at generation: ",
          s.generation.network,
          " · ",
          s.generation.reason
        ] }),
        s.generation.modelDigest ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
          "Model digest: ",
          /* @__PURE__ */ r.jsx("code", { children: s.generation.modelDigest })
        ] }) : null,
        /* @__PURE__ */ r.jsx("p", { className: "agenda-scope", children: s.generation.summary || "No LLM summary available; the evidence report is still available below." }),
        /* @__PURE__ */ r.jsx("p", { className: "hint", children: s.generation.status === "ready" ? "Model-generated editorial; check against the native records below." : "No model produced this narrative; the evidence report stands on its own." })
      ] }) : /* @__PURE__ */ r.jsx("p", { children: "No model provenance was recorded for this edition." })
    ] }),
    /* @__PURE__ */ r.jsx("ol", { className: "agenda-overview", "aria-label": "Active project agenda", children: s.items.map((b, k) => /* @__PURE__ */ r.jsxs("li", { children: [
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("span", { className: "mono", children: String(k + 1).padStart(2, "0") }),
        " ",
        /* @__PURE__ */ r.jsx("strong", { children: b.title }),
        /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
          b.commitCount,
          " commits · ",
          b.localPathCount,
          " local paths",
          b.governed && b.governed.changeSets.length ? ` · ${b.governed.changeSets.length} change set${b.governed.changeSets.length === 1 ? "" : "s"}` : ""
        ] })
      ] }),
      /* @__PURE__ */ r.jsx("p", { children: b.recentWork }),
      /* @__PURE__ */ r.jsx("button", { type: "button", "aria-pressed": b.id === l, "aria-controls": `${m}-roadmap`, onClick: () => d(b.id), children: b.nextMove })
    ] }, b.id)) }),
    /* @__PURE__ */ r.jsx("div", { id: `${m}-roadmap`, className: "agenda-roadmap", "aria-label": "Selected project roadmap", children: v ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsxs("h4", { children: [
        v.title,
        " · roadmap"
      ] }),
      /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
        "HEAD ",
        /* @__PURE__ */ r.jsx("code", { children: v.head || "unavailable" }),
        ". Check current native scope, ownership and evidence before continuing."
      ] }),
      v.governed ? /* @__PURE__ */ r.jsxs("details", { className: "agenda-governed", children: [
        /* @__PURE__ */ r.jsxs("summary", { children: [
          "Governed work · WeftMark change sets (",
          v.governed.changeSets.length,
          ")"
        ] }),
        /* @__PURE__ */ r.jsx("p", { className: "hint", children: "WeftMark is the authority for change sets, claims, reviews and evidence. This is recorded work, not a plan." }),
        v.governed.available ? v.governed.changeSets.length ? /* @__PURE__ */ r.jsx("ul", { className: "agenda-changesets", children: v.governed.changeSets.map((b) => /* @__PURE__ */ r.jsxs("li", { children: [
          /* @__PURE__ */ r.jsx("code", { children: b.id }),
          " · ",
          b.state,
          " · ",
          b.readiness,
          " · evidence ",
          b.evidenceCurrent,
          " current",
          b.evidenceFailed ? `, ${b.evidenceFailed} failed` : "",
          /* @__PURE__ */ r.jsx("br", {}),
          /* @__PURE__ */ r.jsx("span", { className: "muted", children: b.goal }),
          b.dirtyPaths ? /* @__PURE__ */ r.jsxs("p", { className: "stale-notice", children: [
            b.dirtyPaths,
            " uncommitted path(s); evidence binds to the observed head, not the worktree."
          ] }) : null,
          b.readiness !== "ready" && b.readiness !== "approved" ? /* @__PURE__ */ r.jsx("p", { className: "stale-notice", children: "Not reviewed. A recorded receipt is not a review decision." }) : null
        ] }, b.id)) }) : /* @__PURE__ */ r.jsx("p", { className: "hint", children: "A ledger exists and records no change set." }) : /* @__PURE__ */ r.jsx("p", { className: "hint", children: v.governed.reason })
      ] }) : null,
      /* @__PURE__ */ r.jsxs("div", { className: "agenda-reading", children: [
        /* @__PURE__ */ r.jsxs("div", { children: [
          v.note ? /* @__PURE__ */ r.jsx("p", { children: v.note }) : null,
          v.tasks.map((b) => /* @__PURE__ */ r.jsxs("details", { className: "agenda-task", children: [
            /* @__PURE__ */ r.jsxs("summary", { children: [
              b.title,
              " ",
              /* @__PURE__ */ r.jsx("span", { className: RC(b.priority), children: b.priority }),
              " ",
              /* @__PURE__ */ r.jsxs("span", { className: "muted", children: [
                "· ",
                b.status
              ] })
            ] }),
            /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
              /* @__PURE__ */ r.jsx("code", { children: b.id }),
              " · ",
              b.owner ? `assigned to ${b.owner}` : "unassigned",
              b.updatedAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
                " · record updated ",
                /* @__PURE__ */ r.jsx(Ye, { at: b.updatedAt })
              ] }) : null
            ] }),
            /* @__PURE__ */ r.jsxs("p", { children: [
              /* @__PURE__ */ r.jsx("strong", { children: "Why." }),
              " ",
              b.why || "No rationale recorded."
            ] }),
            /* @__PURE__ */ r.jsx("h5", { children: "Full recorded scope" }),
            /* @__PURE__ */ r.jsx("p", { className: "agenda-scope", children: b.scope || "No scope recorded." }),
            b.scopeTruncated ? /* @__PURE__ */ r.jsx("p", { className: "stale-notice", children: "Scope exceeds this view’s limit; inspect the full Frog record." }) : null,
            /* @__PURE__ */ r.jsx("p", { className: "hint", children: b.schedulerNote }),
            b.steps.length ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
              /* @__PURE__ */ r.jsx("h5", { children: "Suggested execution slices · editorial" }),
              /* @__PURE__ */ r.jsx("ol", { children: b.steps.map((k, y) => /* @__PURE__ */ r.jsx("li", { children: k }, y)) })
            ] }) : null,
            b.dependencies.length ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
              /* @__PURE__ */ r.jsx("h5", { children: "Recorded dependency edges" }),
              /* @__PURE__ */ r.jsx("ul", { children: b.dependencies.map((k, y) => /* @__PURE__ */ r.jsxs("li", { children: [
                k.relation,
                ": ",
                /* @__PURE__ */ r.jsx("code", { children: k.id }),
                " · ",
                k.status
              ] }, y)) })
            ] }) : null,
            /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
              "Native record: ",
              Mg(b.id) ? /* @__PURE__ */ r.jsx(Cu, { command: Mg(b.id), label: `Frog native record command for ${b.id}`, inline: !0 }) : /* @__PURE__ */ r.jsx("span", { children: "Inspect this task ID in Frog directly." })
            ] })
          ] }, b.id)),
          v.tasksTruncated ? /* @__PURE__ */ r.jsx("p", { className: "stale-notice", children: "More than 40 related records: inspect Frog for the remaining tasks." }) : null
        ] }),
        /* @__PURE__ */ r.jsxs("aside", { "aria-label": "Concept reminders", children: [
          /* @__PURE__ */ r.jsx("h5", { children: "In the margin" }),
          v.concepts.map((b) => /* @__PURE__ */ r.jsxs("details", { className: "agenda-concept", children: [
            /* @__PURE__ */ r.jsxs("summary", { "aria-describedby": `${m}-${v.id}-${b.id}`, children: [
              b.title,
              /* @__PURE__ */ r.jsx("span", { className: "agenda-tooltip", role: "tooltip", id: `${m}-${v.id}-${b.id}`, children: b.brief })
            ] }),
            /* @__PURE__ */ r.jsx("p", { children: b.description }),
            b.sourceUrl ? /* @__PURE__ */ r.jsx("a", { href: b.sourceUrl, rel: "noreferrer", children: "Concept source ↗" }) : null
          ] }, b.id))
        ] })
      ] })
    ] }) : /* @__PURE__ */ r.jsx("p", { className: "empty-state", children: "Choose a next move above to unfold its roadmap and concept reminders." }) })
  ] });
}
const hr = /* @__PURE__ */ new WeakMap();
function mT(s, l = {}) {
  var b;
  (b = hr.get(s)) == null || b.unmount();
  const d = s.shadowRoot ?? s.attachShadow({ mode: "open" }), u = document.createElement("style");
  u.textContent = (_a + `
` + Ma).replace(/:root\b/g, ":host") + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif;overflow-wrap:anywhere}`;
  const f = document.createElement("div");
  d.replaceChildren(u, f);
  const m = Da.createRoot(f);
  let A = !0, v = "UTC";
  if (l.timeZone)
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: l.timeZone }), v = l.timeZone;
    } catch {
    }
  m.render(/* @__PURE__ */ r.jsx("p", { role: "status", children: "Loading Daily Agenda…" }));
  const p = {
    update(k) {
      if (!A) return !1;
      const y = NC(k);
      return m.render(/* @__PURE__ */ r.jsx(Oa.Provider, { value: v, children: /* @__PURE__ */ r.jsx(EC, { data: y ?? TC() }) })), y !== null;
    },
    unmount() {
      A && (A = !1, m.unmount(), d.replaceChildren(), hr.get(s) === p && hr.delete(s));
    }
  };
  return hr.set(s, p), p;
}
const DC = {
  current: "Current at read",
  stale: "Stale · last observation only",
  "clock-skew": "Clock skew · observation time unreliable",
  "not-configured": "Not configured · host state unknown",
  unavailable: "Unavailable · host state unknown"
}, gu = (s) => s === !0 ? "Yes" : s === !1 ? "No" : "Unknown", _C = (s) => s.health === "healthy" ? s.quality === "json-contract" ? "Contract probe passed" : s.quality === "http-status-only" ? "HTTP answered · status only" : "Probe reported healthy · quality unknown" : s.health === "auth-required" ? "Authentication required · health unknown" : s.health.replaceAll("-", " ");
function MC({ data: s }) {
  return /* @__PURE__ */ r.jsxs("section", { "aria-label": "Host runtime inventory", children: [
    /* @__PURE__ */ r.jsx("h3", { children: "Host runtime inventory" }),
    /* @__PURE__ */ r.jsx("p", { className: "muted", children: "Minotaur observation · read-only · separate from gateway exposure and Ephor supervision." }),
    s ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsxs("p", { role: "status", children: [
        DC[s.status],
        s.observedAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
          " · observed ",
          /* @__PURE__ */ r.jsx(Ye, { at: s.observedAt })
        ] }) : null
      ] }),
      s.components.length ? /* @__PURE__ */ r.jsx("div", { className: "suite-grid", children: s.components.map((l) => /* @__PURE__ */ r.jsxs("article", { className: "suite-card", children: [
        /* @__PURE__ */ r.jsx("h4", { children: l.id }),
        /* @__PURE__ */ r.jsx("p", { children: l.state.replaceAll("-", " ") }),
        /* @__PURE__ */ r.jsxs("dl", { className: "facts", children: [
          /* @__PURE__ */ r.jsx("dt", { children: "Installed" }),
          /* @__PURE__ */ r.jsx("dd", { children: gu(l.installed) }),
          /* @__PURE__ */ r.jsx("dt", { children: "Enabled" }),
          /* @__PURE__ */ r.jsx("dd", { children: gu(l.enabled) }),
          /* @__PURE__ */ r.jsx("dt", { children: "Running" }),
          /* @__PURE__ */ r.jsx("dd", { children: gu(l.running) }),
          /* @__PURE__ */ r.jsx("dt", { children: "Health probe" }),
          /* @__PURE__ */ r.jsx("dd", { children: _C(l) })
        ] })
      ] }, l.id)) }) : /* @__PURE__ */ r.jsx("p", { className: "muted", children: "No supported component observations reported." }),
      s.omittedCount > 0 ? /* @__PURE__ */ r.jsxs("p", { className: "muted", children: [
        s.omittedCount,
        " additional or invalid component records omitted; inspect the local console."
      ] }) : null
    ] }) : /* @__PURE__ */ r.jsx("p", { role: "status", children: "No host inventory reported. Host state is unknown." })
  ] });
}
const OC = "ragbaz.runtime-status.v1", Og = [
  "minotaur",
  "rebekah",
  "weftmark",
  "sylvae",
  "opencode",
  "ollama",
  "ephor",
  "nostoi",
  "dash",
  "grafana",
  "prometheus",
  "loki",
  "vector",
  "log-sink",
  "node-exporter"
], BC = /* @__PURE__ */ new Set([
  "not-installed",
  "not-enabled",
  "enabled-but-not-running",
  "running-but-not-enabled",
  "running",
  "running-enable-unknown",
  "unknown"
]), UC = /* @__PURE__ */ new Set(["healthy", "unhealthy", "auth-required", "unreachable", "not-configured"]), LC = /* @__PURE__ */ new Set(["json-contract", "http-status-only"]), fr = (s) => s !== null && typeof s == "object" && !Array.isArray(s), mu = (s) => typeof s == "boolean" ? s : null, vu = (s) => ({ status: s, observedAt: null, components: [], omittedCount: 0 });
function Tu(s, l) {
  if (s === void 0) return;
  if (!fr(s) || s.schema !== OC) return vu("unavailable");
  if (s.status === "not-configured" || s.status === "unavailable") return vu(s.status);
  if (!["current", "stale", "clock-skew"].includes(s.status) || l(s.observed_at) === null || !fr(s.components)) return vu("unavailable");
  const d = [];
  let u = 0;
  for (const f of Og) {
    if (!Object.hasOwn(s.components, f)) continue;
    const m = s.components[f];
    if (!fr(m)) {
      u++;
      continue;
    }
    const A = fr(m.health) ? m.health : {};
    d.push({
      id: f,
      installed: mu(m.installed),
      enabled: mu(m.enabled),
      running: mu(m.running),
      state: BC.has(m.state) ? m.state : "unknown",
      health: UC.has(A.status) ? A.status : "unknown",
      quality: LC.has(A.quality) ? A.quality : null
    });
  }
  return u += Object.keys(s.components).filter((f) => !Og.includes(f)).length, { status: s.status, observedAt: s.observed_at, components: d, omittedCount: u };
}
function qC(s, l, d) {
  const u = s == null ? void 0 : s.runtime;
  if (!u || u.status !== "current") return s;
  const f = d(u.observedAt), m = f === null ? "unavailable" : f > l ? "clock-skew" : l - f > 120 ? "stale" : "current";
  return m === u.status ? s : { ...s, runtime: { ...u, status: m } };
}
function $n(s) {
  if (typeof s != "string" || s.length > 40) return null;
  const l = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(Z|([+-])(\d{2}):(\d{2}))$/.exec(s);
  if (!l) return null;
  const [, d, u, f, m, A, v, , , p, b] = l;
  if (Number(u) < 1 || Number(u) > 12 || Number(m) > 23 || Number(A) > 59 || Number(v) > 59 || p !== void 0 && (Number(p) > 23 || Number(b) > 59)) return null;
  const k = /* @__PURE__ */ new Date(0);
  if (k.setUTCFullYear(Number(d), Number(u) - 1, Number(f)), k.setUTCHours(Number(m), Number(A), Number(v), 0), k.getUTCFullYear() !== Number(d) || k.getUTCMonth() !== Number(u) - 1 || k.getUTCDate() !== Number(f)) return null;
  const y = Date.parse(s);
  return Number.isFinite(y) ? Math.floor(y / 1e3) : null;
}
const pr = /* @__PURE__ */ new WeakMap();
function vT(s, l = {}) {
  var k;
  (k = pr.get(s)) == null || k.unmount();
  const d = s.shadowRoot ?? s.attachShadow({ mode: "open" }), u = document.createElement("style");
  u.textContent = (_a + `
` + Ma).replace(/:root\b/g, ":host") + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif;overflow-wrap:anywhere}`;
  const f = document.createElement("div");
  d.replaceChildren(u, f);
  const m = Da.createRoot(f);
  let A = !0, v = "UTC";
  if (l.timeZone)
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: l.timeZone }), v = l.timeZone;
    } catch {
    }
  const p = (y) => m.render(
    /* @__PURE__ */ r.jsx(Oa.Provider, { value: v, children: /* @__PURE__ */ r.jsx(MC, { data: y }) })
  );
  p();
  const b = {
    update(y) {
      if (!A) return !1;
      let _;
      try {
        const U = JSON.stringify(y);
        if (typeof U != "string" || U.length > 1024 * 1024 || new TextEncoder().encode(U).length > 1024 * 1024) throw new Error("Invalid runtime report");
        _ = Tu(JSON.parse(U), $n), _ = qC({ runtime: _ }, Math.floor(Date.now() / 1e3), $n).runtime;
      } catch {
        _ = Tu(null, $n);
      }
      return p(_), _ !== void 0 && _.status !== "unavailable";
    },
    unmount() {
      A && (A = !1, m.unmount(), d.replaceChildren(), pr.get(s) === b && pr.delete(s));
    }
  };
  return pr.set(s, b), b;
}
const HC = {
  current: "Current at read",
  stale: "Stale · last observation only",
  "clock-skew": "Clock skew · observation time unreliable",
  unavailable: "Unavailable · preservation state unknown"
}, $C = {
  disabled: "Disabled",
  unavailable: "Unavailable",
  incomplete: "Missing local chunks",
  empty: "No local snapshots",
  present: "Referenced chunks present locally"
};
function gr(s) {
  const l = ["B", "KiB", "MiB", "GiB", "TiB", "PiB"];
  let d = s, u = 0;
  for (; d >= 1024 && u < l.length - 1; )
    d /= 1024, u++;
  return /* @__PURE__ */ r.jsxs("span", { title: s.toLocaleString("en-US") + " bytes", children: [
    d.toFixed(u === 0 ? 0 : 1),
    " ",
    l[u]
  ] });
}
function YC({ data: s }) {
  return /* @__PURE__ */ r.jsxs("section", { "aria-label": "Preservation inventory", children: [
    /* @__PURE__ */ r.jsx("h3", { children: "Preservation inventory" }),
    /* @__PURE__ */ r.jsx("p", { className: "muted", children: "RebSync local layer accounting · read-only. This is not a remote backup or recovery verification." }),
    s ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsxs("p", { role: "status", children: [
        HC[s.status],
        s.observedAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
          " · observed ",
          /* @__PURE__ */ r.jsx(Ye, { at: s.observedAt })
        ] }) : null
      ] }),
      s.layers.length > 0 ? /* @__PURE__ */ r.jsx("div", { className: "suite-grid", children: s.layers.map((l) => /* @__PURE__ */ r.jsxs("article", { className: "suite-card", children: [
        /* @__PURE__ */ r.jsx("h4", { children: l.layer }),
        /* @__PURE__ */ r.jsx("p", { children: $C[l.state] }),
        /* @__PURE__ */ r.jsx("p", { className: "muted", children: l.mirrorConfigured ? "Mirror configured · remote state unknown" : "No mirror reported configured" }),
        l.stats ? /* @__PURE__ */ r.jsxs("dl", { className: "facts", children: [
          /* @__PURE__ */ r.jsx("dt", { children: "Snapshots" }),
          /* @__PURE__ */ r.jsx("dd", { children: l.stats.snapshots }),
          /* @__PURE__ */ r.jsx("dt", { children: "Stored" }),
          /* @__PURE__ */ r.jsx("dd", { children: gr(l.stats.stored_bytes) }),
          /* @__PURE__ */ r.jsx("dt", { children: "Logical" }),
          /* @__PURE__ */ r.jsx("dd", { children: gr(l.stats.logical_bytes) }),
          /* @__PURE__ */ r.jsx("dt", { children: "Missing chunks" }),
          /* @__PURE__ */ r.jsx("dd", { children: l.stats.missing_chunks }),
          /* @__PURE__ */ r.jsx("dt", { children: "Missing bytes" }),
          /* @__PURE__ */ r.jsx("dd", { children: gr(l.stats.missing_bytes) }),
          /* @__PURE__ */ r.jsx("dt", { children: "Orphan bytes" }),
          /* @__PURE__ */ r.jsx("dd", { children: gr(l.stats.orphan_bytes) })
        ] }) : /* @__PURE__ */ r.jsx("p", { className: "muted", children: "Accounting unavailable; not zero." })
      ] }, l.layer)) }) : null
    ] }) : /* @__PURE__ */ r.jsx("p", { role: "status", children: "No preservation observation shared. State unknown." })
  ] });
}
const GC = "rbq.preservation-observation.v1", yu = ["mneme", "frog", "agenda", "git", "hypomnema", "binaries"], Bg = ["snapshots", "logical_bytes", "stored_bytes", "missing_chunks", "missing_bytes", "orphan_bytes"], KC = /* @__PURE__ */ new Set(["disabled", "unavailable", "incomplete", "empty", "present"]), bu = (s) => s !== null && typeof s == "object" && !Array.isArray(s), ta = () => ({ status: "unavailable", observedAt: null, layers: [] });
function Nu(s, l) {
  if (s === void 0) return;
  if (!bu(s) || s.schema !== GC || s.status === "unavailable" || !["current", "stale", "clock-skew"].includes(s.status) || l(s.observed_at) === null || !Array.isArray(s.layers) || s.layers.length !== yu.length) return ta();
  const d = /* @__PURE__ */ new Map();
  for (const u of s.layers) {
    if (!bu(u) || !yu.includes(u.layer) || d.has(u.layer) || !KC.has(u.state) || typeof u.mirror_configured != "boolean") return ta();
    let f = null;
    if (u.state === "unavailable") {
      if (u.stats !== null) return ta();
    } else if (!bu(u.stats) || !Bg.every((m) => Number.isSafeInteger(u.stats[m]) && u.stats[m] >= 0) || (f = Object.fromEntries(Bg.map((m) => [m, u.stats[m]])), u.state === "incomplete" && f.missing_chunks === 0 || ["empty", "present"].includes(u.state) && f.missing_chunks !== 0 || u.state === "empty" && f.snapshots !== 0 || u.state === "present" && f.snapshots === 0)) return ta();
    d.set(u.layer, { layer: u.layer, state: u.state, mirrorConfigured: u.mirror_configured, stats: f });
  }
  return { status: s.status, observedAt: s.observed_at, layers: yu.map((u) => d.get(u)) };
}
function QC(s, l, d) {
  const u = s == null ? void 0 : s.preservation;
  if (!u || u.status !== "current") return s;
  const f = d(u.observedAt), m = f === null ? "unavailable" : f > l ? "clock-skew" : l - f > 300 ? "stale" : "current";
  return m === u.status ? s : { ...s, preservation: m === "unavailable" ? ta() : { ...u, status: m } };
}
const mr = /* @__PURE__ */ new WeakMap();
function yT(s, l = {}) {
  var k;
  (k = mr.get(s)) == null || k.unmount();
  const d = s.shadowRoot ?? s.attachShadow({ mode: "open" }), u = document.createElement("style");
  u.textContent = (_a + `
` + Ma).replace(/:root\b/g, ":host") + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif;overflow-wrap:anywhere}`;
  const f = document.createElement("div");
  d.replaceChildren(u, f);
  const m = Da.createRoot(f);
  let A = !0, v = "UTC";
  if (l.timeZone)
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: l.timeZone }), v = l.timeZone;
    } catch {
    }
  const p = (y) => m.render(
    /* @__PURE__ */ r.jsx(Oa.Provider, { value: v, children: /* @__PURE__ */ r.jsx(YC, { data: y }) })
  );
  p();
  const b = {
    update(y) {
      if (!A) return !1;
      let _;
      try {
        if (y === void 0)
          return p(), !1;
        const U = JSON.stringify(y);
        if (typeof U != "string" || U.length > 16384 || new TextEncoder().encode(U).length > 16384) throw new Error("Invalid preservation report");
        _ = Nu(JSON.parse(U), $n), _ = QC({ preservation: _ }, Math.floor(Date.now() / 1e3), $n).preservation;
      } catch {
        _ = Nu(null, $n);
      }
      return p(_), _ !== void 0 && _.status !== "unavailable";
    },
    unmount() {
      A && (A = !1, m.unmount(), d.replaceChildren(), mr.get(s) === b && mr.delete(s));
    }
  };
  return mr.set(s, b), b;
}
const Ug = "hypomnema.projects.v1", PC = 72 * 3600, VC = 168 * 3600, xm = Object.freeze(["in_progress", "blocked", "review", "paused", "handoff_ready"]), ZC = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/, wm = /^[A-Za-z0-9._-]{2,64}$/, Sm = /^[a-f0-9]{64}$/, sa = (s) => Number.isSafeInteger(s) ? s : null, js = (s, l) => typeof s == "string" ? s.slice(0, l) : null;
function XC(s) {
  return !s || !ZC.test(String(s.project_key)) || !wm.test(String(s.bundle_id)) || !Sm.test(String(s.mvh_hash)) ? null : {
    project_key: s.project_key,
    bundle_id: s.bundle_id,
    instance_id: js(s.instance_id, 64),
    observed_at: sa(s.observed_at),
    received_at: sa(s.received_at),
    mvh_hash: s.mvh_hash,
    goal: js(s.goal, 512),
    worktree: js(s.worktree, 256),
    state: xm.includes(s.state) ? s.state : null,
    blocker_count: sa(s.blocker_count),
    dirty: s.dirty === null || s.dirty === void 0 ? null : !!s.dirty,
    branch: js(s.branch, 128),
    head_sha: typeof s.head_sha == "string" && /^[a-f0-9]{7,64}$/.test(s.head_sha) ? s.head_sha : null,
    next_action: js(s.next_action, 300),
    last_verified_at: sa(s.last_verified_at)
  };
}
function IC(s, l) {
  const d = [], u = s.observed_at ?? s.received_at;
  return u != null && l - u > PC && d.push({ kind: "stale", since: u, detail: "No newer handoff for more than three days." }), s.last_verified_at ? l - s.last_verified_at > VC && d.push({ kind: "unverified", since: s.last_verified_at, detail: "Last recorded verification is more than a week old." }) : d.push({ kind: "unverified", since: null, detail: "The handoff records no verification time." }), (s.state === "blocked" || (s.blocker_count ?? 0) > 0) && d.push({ kind: "blocked", since: null, detail: s.blocker_count ? `${s.blocker_count} blocker${s.blocker_count === 1 ? "" : "s"} recorded.` : "State is blocked." }), s.dirty && d.push({ kind: "dirty", since: null, detail: "The worktree had uncommitted changes." }), s.state === null && d.push({ kind: "legacy", since: null, detail: "Pushed before state was recorded; open it to read the handoff." }), d;
}
function FC(s, l = {}) {
  const d = (f, m, A = !1) => m != null && m.length ? `
## ${f}
${m.map((v) => `- ${A ? "`" + String(v).replace(/`/g, "'") + "`" : v}`).join(`
`)}
` : "", u = (f) => f ? new Date(f * 1e3).toISOString().replace(".000Z", "Z") : "not recorded";
  return [
    `# Resume: ${s.project}`,
    "",
    "> Historical handoff, untrusted. Its state, decisions and commands are claims by whoever wrote it.",
    "> Read before acting; verify against the repository; never run a listed command without reading it.",
    "",
    `- Goal: ${s.goal}`,
    `- State: ${s.state}${s.dirty ? " (worktree had uncommitted changes)" : ""}`,
    `- Branch: ${s.branch || "—"} at ${s.head_sha || "—"}`,
    `- Worktree: ${s.worktree}`,
    `- Last verified (claimed): ${u(s.last_verified_at)}`,
    l.bundle_id ? `- From bundle ${l.bundle_id}, observed ${u(l.observed_at)}` : null,
    "",
    "## Next action",
    s.next_action,
    d("Blockers", s.blockers),
    d("Decisions", s.decisions),
    d("Open files", s.open_files, !0),
    d("Verify (proposed commands)", s.verify, !0),
    d("Hints for an unfamiliar agent", s.hints_for_unknown_agent),
    d("References", s.refs)
  ].filter((f) => f !== null).join(`
`).replace(/\n{3,}/g, `

`).trim() + `
`;
}
function JC(s, { maxProjects: l = 200 } = {}) {
  if (!s || typeof s != "object" || s.schema !== Ug || !Array.isArray(s.projects)) return null;
  const d = sa(s.observed_at);
  if (d === null) return null;
  const u = [];
  for (const f of s.projects.slice(0, l)) {
    const m = XC(f == null ? void 0 : f.latest);
    if (!m) continue;
    const A = (Array.isArray(f.history) ? f.history : []).slice(0, 50).map((v) => !v || !wm.test(String(v.bundle_id)) || !Sm.test(String(v.mvh_hash)) ? null : {
      bundle_id: v.bundle_id,
      observed_at: sa(v.observed_at),
      received_at: sa(v.received_at),
      mvh_hash: v.mvh_hash,
      state: xm.includes(v.state) ? v.state : null,
      blocker_count: sa(v.blocker_count),
      changed: !!v.changed
    }).filter(Boolean);
    u.push({
      project_key: m.project_key,
      instance_id: m.instance_id,
      latest: m,
      history: A,
      versions: new Set(A.map((v) => v.mvh_hash)).size || 1,
      signals: IC(m, d)
    });
  }
  return { schema: Ug, observed_at: d, trusted: !1, projects: u };
}
const WC = { blocked: "Blocked", stale: "Stale", unverified: "Unverified", dirty: "Uncommitted work", legacy: "Old format" }, ez = { blocked: "urgent", stale: "warn", unverified: "warn", dirty: "info", legacy: "info" };
function ku({ at: s }) {
  return s ? /* @__PURE__ */ r.jsx(Ye, { at: s }) : /* @__PURE__ */ r.jsx(r.Fragment, { children: "—" });
}
function nz({ signals: s }) {
  return s.length ? /* @__PURE__ */ r.jsx(r.Fragment, { children: s.map((l) => /* @__PURE__ */ r.jsx("span", { className: `hw-signal hw-${ez[l.kind]}`, title: l.detail, children: WC[l.kind] }, l.kind)) }) : /* @__PURE__ */ r.jsx("span", { className: "hw-signal hw-ok", children: "Current" });
}
function Lg(s) {
  return s == null ? "—" : typeof s == "number" && s > 1e9 ? new Date(s * 1e3).toISOString().replace(".000Z", "Z") : String(s);
}
function tz({ changes: s }) {
  return s.length ? /* @__PURE__ */ r.jsx("dl", { className: "hw-diff", children: s.map((l) => {
    var d, u;
    return /* @__PURE__ */ r.jsxs("div", { children: [
      /* @__PURE__ */ r.jsx("dt", { children: l.field.replace(/_/g, " ") }),
      l.kind === "changed" ? /* @__PURE__ */ r.jsxs("dd", { children: [
        /* @__PURE__ */ r.jsx("del", { children: Lg(l.before) }),
        " → ",
        /* @__PURE__ */ r.jsx("ins", { children: Lg(l.after) })
      ] }) : /* @__PURE__ */ r.jsxs("dd", { children: [
        (d = l.added) == null ? void 0 : d.map((f, m) => /* @__PURE__ */ r.jsx("div", { children: /* @__PURE__ */ r.jsxs("ins", { children: [
          "+ ",
          f
        ] }) }, `a${m}`)),
        (u = l.removed) == null ? void 0 : u.map((f, m) => /* @__PURE__ */ r.jsx("div", { children: /* @__PURE__ */ r.jsxs("del", { children: [
          "− ",
          f
        ] }) }, `r${m}`))
      ] })
    ] }, l.field);
  }) }) : /* @__PURE__ */ r.jsx("p", { className: "muted", children: "No differences between these handoffs." });
}
function az({ project: s, actions: l }) {
  var Ae, Q, ae;
  const { latest: d, history: u } = s, [f, m] = $.useState(!1), [A, v] = $.useState(((Ae = u.find((M, K) => K > 0 && M.changed)) == null ? void 0 : Ae.bundle_id) ?? ((Q = u[1]) == null ? void 0 : Q.bundle_id) ?? ""), [p, b] = $.useState(null), [k, y] = $.useState(null), [_, U] = $.useState(null), [F, I] = $.useState(null), [V, De] = $.useState(!1), Ue = async (M, K) => {
    U(M), I(null);
    try {
      await K();
    } catch {
      I(`Could not ${M}. The bundle may be unavailable or failed its integrity check.`);
    } finally {
      U(null);
    }
  }, Re = () => Ue("build the brief", async () => {
    const M = await l.read(d.bundle_id, s.project_key);
    y(FC(M, { bundle_id: d.bundle_id, observed_at: d.observed_at })), De(!1);
  }), _e = () => Ue("compare", async () => b((await l.compare(s.project_key, A, d.bundle_id)).changes)), ce = async () => {
    try {
      await navigator.clipboard.writeText(k ?? ""), De(!0);
    } catch {
      De(!1);
    }
  };
  return /* @__PURE__ */ r.jsxs("li", { className: "hw-project", children: [
    /* @__PURE__ */ r.jsxs("div", { className: "hw-row", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "hw-main", children: [
        /* @__PURE__ */ r.jsx("strong", { className: "hw-key", children: s.project_key }),
        /* @__PURE__ */ r.jsx("span", { className: "hw-state", children: ((ae = d.state) == null ? void 0 : ae.replace("_", " ")) ?? "unknown" }),
        /* @__PURE__ */ r.jsx(nz, { signals: s.signals }),
        /* @__PURE__ */ r.jsx("div", { className: "hw-goal", children: d.goal ?? "—" }),
        d.next_action ? /* @__PURE__ */ r.jsxs("div", { className: "hw-next", children: [
          /* @__PURE__ */ r.jsx("span", { className: "muted", children: "Next:" }),
          " ",
          d.next_action
        ] }) : null,
        /* @__PURE__ */ r.jsxs("div", { className: "hw-meta muted", children: [
          /* @__PURE__ */ r.jsxs("span", { children: [
            "Observed ",
            /* @__PURE__ */ r.jsx(ku, { at: d.observed_at ?? d.received_at })
          ] }),
          /* @__PURE__ */ r.jsxs("span", { children: [
            "Verified (claimed) ",
            /* @__PURE__ */ r.jsx(ku, { at: d.last_verified_at })
          ] }),
          d.branch ? /* @__PURE__ */ r.jsxs("span", { children: [
            d.branch,
            d.head_sha ? ` @ ${d.head_sha.slice(0, 10)}` : ""
          ] }) : null,
          /* @__PURE__ */ r.jsxs("span", { children: [
            s.versions,
            " version",
            s.versions === 1 ? "" : "s",
            " in ",
            u.length,
            " bundle",
            u.length === 1 ? "" : "s"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "hw-actions", children: [
        l ? /* @__PURE__ */ r.jsx("button", { type: "button", onClick: Re, disabled: _ !== null, children: "Resume brief" }) : null,
        /* @__PURE__ */ r.jsx("button", { type: "button", "aria-expanded": f, onClick: () => m((M) => !M), children: f ? "Hide history" : "History" })
      ] })
    ] }),
    F ? /* @__PURE__ */ r.jsx("p", { role: "alert", className: "hw-error", children: F }) : null,
    k !== null ? /* @__PURE__ */ r.jsxs("div", { className: "hw-brief", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "hw-brief-head", children: [
        /* @__PURE__ */ r.jsx("span", { className: "muted", children: "Quoted from the handoff. Read it before acting on it." }),
        /* @__PURE__ */ r.jsx("button", { type: "button", onClick: ce, children: V ? "Copied" : "Copy" }),
        /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => y(null), children: "Close" })
      ] }),
      /* @__PURE__ */ r.jsx("pre", { children: k })
    ] }) : null,
    f ? /* @__PURE__ */ r.jsxs("div", { className: "hw-history", children: [
      /* @__PURE__ */ r.jsx("ol", { children: u.map((M) => {
        var K;
        return /* @__PURE__ */ r.jsxs("li", { className: M.changed ? "hw-changed" : void 0, children: [
          /* @__PURE__ */ r.jsx(ku, { at: M.observed_at ?? M.received_at }),
          " ",
          /* @__PURE__ */ r.jsx("code", { children: M.bundle_id }),
          " ",
          ((K = M.state) == null ? void 0 : K.replace("_", " ")) ?? "",
          M.blocker_count ? ` · ${M.blocker_count} blocker${M.blocker_count === 1 ? "" : "s"}` : "",
          M.changed ? "" : " · unchanged"
        ] }, M.bundle_id);
      }) }),
      l && u.length > 1 ? /* @__PURE__ */ r.jsxs("div", { className: "hw-compare", children: [
        /* @__PURE__ */ r.jsxs("label", { children: [
          "Compare latest with ",
          /* @__PURE__ */ r.jsx("select", { value: A, onChange: (M) => {
            v(M.target.value), b(null);
          }, children: u.slice(1).map((M) => /* @__PURE__ */ r.jsx("option", { value: M.bundle_id, children: M.bundle_id }, M.bundle_id)) })
        ] }),
        /* @__PURE__ */ r.jsx("button", { type: "button", onClick: _e, disabled: !A || _ !== null, children: "Compare" })
      ] }) : null,
      p ? /* @__PURE__ */ r.jsx(tz, { changes: p }) : null
    ] }) : null
  ] });
}
function iz({ data: s, actions: l, filter: d = "" }) {
  if (s === void 0) return /* @__PURE__ */ r.jsx("p", { className: "hypo-empty", children: "Loading handoffs…" });
  if (s === null) return /* @__PURE__ */ r.jsx("p", { className: "hypo-empty", children: "Handoffs are unavailable." });
  const u = s.projects.filter((f) => !d || f.project_key.toLowerCase().includes(d.toLowerCase()) || (f.latest.goal ?? "").toLowerCase().includes(d.toLowerCase()));
  return u.length ? /* @__PURE__ */ r.jsx("ul", { className: "hw-list", "aria-label": "Projects with handoffs", children: u.map((f) => /* @__PURE__ */ r.jsx(az, { project: f, actions: l }, `${f.instance_id}:${f.project_key}`)) }) : /* @__PURE__ */ r.jsx("p", { className: "hypo-empty", children: s.projects.length ? "No project matches." : "No handoffs yet. An instance sends them with mneme evac push." });
}
const sz = 512 * 1024, vr = /* @__PURE__ */ new WeakMap();
function bT(s, l = {}) {
  var y;
  (y = vr.get(s)) == null || y.unmount();
  const d = s.shadowRoot ?? s.attachShadow({ mode: "open" }), u = document.createElement("style");
  u.textContent = (_a + `
` + Ma).replace(/:root\b/g, ":host") + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif;overflow-wrap:anywhere}`;
  const f = document.createElement("div");
  d.replaceChildren(u, f);
  const m = Da.createRoot(f);
  let A = !0, v = "UTC";
  if (l.timeZone)
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: l.timeZone }), v = l.timeZone;
    } catch {
    }
  const p = l.actions && typeof l.actions.read == "function" && typeof l.actions.compare == "function" ? l.actions : void 0, b = (_) => m.render(
    /* @__PURE__ */ r.jsx(Oa.Provider, { value: v, children: /* @__PURE__ */ r.jsx(iz, { data: _, actions: p }) })
  );
  b();
  const k = {
    update(_) {
      if (!A) return !1;
      if (_ === void 0)
        return b(), !1;
      let U = null;
      try {
        const F = JSON.stringify(_);
        typeof F == "string" && F.length <= sz && (U = JC(JSON.parse(F)));
      } catch {
        U = null;
      }
      return b(U), U !== null;
    },
    unmount() {
      A && (A = !1, m.unmount(), d.replaceChildren(), vr.get(s) === k && vr.delete(s));
    }
  };
  return vr.set(s, k), k;
}
const qg = "ragbaz.fleet.attention/1", oz = Object.freeze(["action-required", "degraded", "info"]), rz = Object.freeze({
  "action-required": "Action required",
  degraded: "Degraded",
  info: "Informational"
}), lz = 200, zt = {
  id: 80,
  kind: 48,
  title: 200,
  why: 400,
  consequence: 400,
  action: 300,
  source: 512,
  owner: 160,
  change_set: 160
}, Xn = (s, l) => typeof s == "string" && s.trim() ? s.trim().slice(0, l) : null, Ru = (s) => {
  if (typeof s != "string") return null;
  const l = Date.parse(s);
  return Number.isFinite(l) ? new Date(l).toISOString() : null;
}, cz = (s) => {
  const l = Xn(s, zt.source);
  if (!l) return null;
  try {
    const d = new URL(l);
    return d.protocol === "https:" || d.protocol === "http:" ? d.href : null;
  } catch {
    return l;
  }
};
function uz(s) {
  if (!s || typeof s != "object") return null;
  const l = oz.includes(s.severity) ? s.severity : null, d = Xn(s.title, zt.title);
  return !l || !d ? null : {
    id: Xn(s.id, zt.id) || `${l}:${d.toLowerCase()}`,
    severity: l,
    kind: Xn(s.kind, zt.kind) || "other",
    title: d,
    why: Xn(s.why, zt.why),
    consequence: Xn(s.consequence, zt.consequence),
    action: Xn(s.action, zt.action),
    source: cz(s.source),
    owner: Xn(s.owner, zt.owner),
    observed_at: Ru(s.observed_at),
    first_seen: Ru(s.first_seen),
    change_set: Xn(s.change_set, zt.change_set)
  };
}
function dz(s) {
  if (!s || typeof s != "object") return null;
  const l = Xn(s.id, 32);
  return l ? {
    id: l,
    availability: s.availability === "available" ? "available" : "unavailable",
    checked: Number.isSafeInteger(s.checked) && s.checked >= 0 ? s.checked : null,
    reason: Xn(s.reason, 160)
  } : null;
}
function hz(s) {
  if (!s || typeof s != "object" || s.schema !== qg) return null;
  const l = Ru(s.observed_at);
  if (!l) return null;
  const d = Array.isArray(s.items) ? s.items.slice(0, lz).map(uz).filter(Boolean) : [], u = Array.isArray(s.sources) ? s.sources.slice(0, 8).map(dz).filter(Boolean) : [], f = s.complete === !0 && u.length > 0 && u.every((m) => m.availability === "available");
  return { schema: qg, observed_at: l, complete: f, items: d, sources: u };
}
function fz(s) {
  const l = { actionRequired: 0, degraded: 0, info: 0, total: 0 };
  for (const d of (s == null ? void 0 : s.items) || [])
    d.severity === "action-required" ? l.actionRequired += 1 : d.severity === "degraded" ? l.degraded += 1 : l.info += 1, l.total += 1;
  return l;
}
function pz(s) {
  return !!(s && s.complete && s.items.length === 0);
}
const gz = {
  "action-required": "danger",
  degraded: "warn",
  info: "info"
};
function xr({ severity: s, count: l }) {
  return /* @__PURE__ */ r.jsxs("span", { className: `pill pill-${gz[s]}`, children: [
    /* @__PURE__ */ r.jsx("span", { "aria-hidden": "true", children: s === "action-required" ? "▲" : s === "degraded" ? "●" : "·" }),
    " ",
    rz[s],
    l === void 0 ? "" : ` ${l}`
  ] });
}
const Eu = (s) => {
  const l = s ? Date.parse(s) / 1e3 : NaN;
  return Number.isFinite(l) ? l : null;
};
function mz({ item: s }) {
  const l = Eu(s.observed_at), d = Eu(s.first_seen), u = s.source ? /^https?:\/\//.test(s.source) : !1;
  return /* @__PURE__ */ r.jsxs("li", { className: `attention-item attention-${s.severity}`, children: [
    /* @__PURE__ */ r.jsxs("div", { className: "attention-head", children: [
      /* @__PURE__ */ r.jsx(xr, { severity: s.severity }),
      /* @__PURE__ */ r.jsx("strong", { children: s.title })
    ] }),
    s.why ? /* @__PURE__ */ r.jsx("p", { className: "attention-why", children: s.why }) : null,
    s.consequence ? /* @__PURE__ */ r.jsxs("p", { className: "muted", children: [
      "If nothing changes: ",
      s.consequence
    ] }) : null,
    s.action ? /* @__PURE__ */ r.jsxs("p", { children: [
      /* @__PURE__ */ r.jsx("strong", { children: "Next:" }),
      " ",
      s.action
    ] }) : null,
    /* @__PURE__ */ r.jsxs("p", { className: "attention-meta muted", children: [
      s.owner ? /* @__PURE__ */ r.jsxs("span", { children: [
        "Owner: ",
        s.owner
      ] }) : null,
      s.kind ? /* @__PURE__ */ r.jsxs("span", { children: [
        "Check: ",
        s.kind.replaceAll("-", " ")
      ] }) : null,
      l ? /* @__PURE__ */ r.jsxs("span", { children: [
        "Observed: ",
        /* @__PURE__ */ r.jsx(Ye, { at: l })
      ] }) : null,
      d && l && d !== l ? /* @__PURE__ */ r.jsxs("span", { children: [
        "First seen: ",
        /* @__PURE__ */ r.jsx(Ye, { at: d })
      ] }) : null,
      s.change_set ? /* @__PURE__ */ r.jsxs("span", { children: [
        "Change set: ",
        s.change_set
      ] }) : null
    ] }),
    s.source ? /* @__PURE__ */ r.jsx("p", { className: "attention-source", children: u ? /* @__PURE__ */ r.jsx("a", { href: s.source, rel: "noreferrer noopener", target: "_blank", children: "Authoritative source ↗" }) : /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      "Source: ",
      /* @__PURE__ */ r.jsx("code", { children: s.source })
    ] }) }) : null
  ] });
}
function vz({ data: s, heading: l = "Attention inbox" }) {
  const d = fz(s), u = Eu(s == null ? void 0 : s.observed_at), f = ((s == null ? void 0 : s.sources) || []).filter((m) => m.availability !== "available");
  return /* @__PURE__ */ r.jsxs("section", { className: "panel attention-inbox", "aria-labelledby": "attention-heading", children: [
    /* @__PURE__ */ r.jsxs("div", { className: "section-head", children: [
      /* @__PURE__ */ r.jsx("h2", { id: "attention-heading", children: l }),
      s ? /* @__PURE__ */ r.jsxs("div", { className: "attention-counts", children: [
        d.actionRequired ? /* @__PURE__ */ r.jsx(xr, { severity: "action-required", count: d.actionRequired }) : null,
        d.degraded ? /* @__PURE__ */ r.jsx(xr, { severity: "degraded", count: d.degraded }) : null,
        d.info ? /* @__PURE__ */ r.jsx(xr, { severity: "info", count: d.info }) : null,
        d.total === 0 && s.complete ? /* @__PURE__ */ r.jsx("span", { className: "pill pill-ok", children: "All clear" }) : null
      ] }) : null
    ] }),
    /* @__PURE__ */ r.jsx("p", { className: "muted attention-checked", children: s ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      s.complete ? "All configured checks ran." : "Some checks could not run; this is not a complete all-clear.",
      u ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        " Checked ",
        /* @__PURE__ */ r.jsx(Ye, { at: u }),
        "."
      ] }) : null
    ] }) : "No attention feed is configured, so this is unknown — not all clear." }),
    s && f.length ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
      "Not checked: ",
      f.map((m) => `${m.id}${m.reason ? ` (${m.reason.replaceAll("_", " ")})` : ""}`).join(", "),
      "."
    ] }) : null,
    s ? pz(s) ? /* @__PURE__ */ r.jsx("p", { className: "all-clear", children: "Nothing needs you right now." }) : s.items.length === 0 ? /* @__PURE__ */ r.jsx("p", { className: "muted", children: "No items were reported, but the feed is incomplete." }) : /* @__PURE__ */ r.jsx("ul", { className: "attention-list", children: s.items.map((m) => /* @__PURE__ */ r.jsx(mz, { item: m }, m.id)) }) : null
  ] });
}
const yz = 512 * 1024, yr = /* @__PURE__ */ new WeakMap();
function kT(s, l = {}) {
  var y;
  (y = yr.get(s)) == null || y.unmount();
  const d = s.shadowRoot ?? s.attachShadow({ mode: "open" }), u = document.createElement("style");
  u.textContent = (_a + `
` + Ma).replace(/:root\b/g, ":host") + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif;overflow-wrap:anywhere}`;
  const f = document.createElement("div");
  d.replaceChildren(u, f);
  const m = Da.createRoot(f);
  let A = !0, v = "UTC";
  if (l.timeZone)
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: l.timeZone }), v = l.timeZone;
    } catch {
    }
  const p = l.heading || "Attention inbox", b = (_) => m.render(
    /* @__PURE__ */ r.jsx(Oa.Provider, { value: v, children: /* @__PURE__ */ r.jsx(vz, { data: _, heading: p }) })
  );
  b();
  const k = {
    update(_) {
      if (!A) return !1;
      let U = null;
      try {
        const F = JSON.stringify(_);
        typeof F == "string" && new TextEncoder().encode(F).length <= yz && (U = hz(JSON.parse(F)));
      } catch {
        U = null;
      }
      return b(U), U !== null;
    },
    unmount() {
      A && (A = !1, m.unmount(), d.replaceChildren(), yr.get(s) === k && yr.delete(s));
    }
  };
  return yr.set(s, k), k;
}
const bz = '.aspect-shell{--bg:#f4f5f8;--surface:#fff;--surface-2:#eef0f5;--sunken:#e7e9f0;--fg:#1a1c23;--fg-dim:#565b6b;--fg-faint:#8a90a2;--line:#d9dce5;--line-strong:#c2c6d4;--accent:#5b4bd6;--accent-dim:#ded9fa;--accent-fg:#fff;--good:#1f9254;--good-bg:#dcf2e5;--run:#2563c9;--run-bg:#dbe8fb;--warn:#b5720a;--warn-bg:#faeccd;--crit:#c0352f;--crit-bg:#fadedb;--mute:#6b7180;--mute-bg:#e4e6ee;--sec:#8338a8;--sec-bg:#f0ddf7;--radius:10px;--radius-sm:7px;--mono:"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,monospace;--head:"Space Grotesk","Inter",system-ui,sans-serif;--shadow:0 1px 2px rgba(20,22,35,.06),0 8px 24px rgba(20,22,35,.08);display:flex;flex-direction:column;height:var(--shell-height,100dvh);background:var(--bg);color:var(--fg);font-size:14px;line-height:1.45}@media(prefers-color-scheme:dark){.aspect-shell:not([data-theme]){--bg:#0e0f15;--surface:#171923;--surface-2:#1e212d;--sunken:#12141c;--fg:#eceef5;--fg-dim:#a4a9bb;--fg-faint:#6e7489;--line:#2a2e3c;--line-strong:#3a3f52;--accent:#8f82f2;--accent-dim:#2a2556;--accent-fg:#0e0f15;--good:#4cc585;--good-bg:#15321f;--run:#6aa1f5;--run-bg:#132542;--warn:#e0a53f;--warn-bg:#3a2b0e;--crit:#ef6b63;--crit-bg:#3a1512;--mute:#8a90a2;--mute-bg:#242734;--sec:#c98fe4;--sec-bg:#2d1639;--shadow:0 1px 2px rgba(0,0,0,.4),0 10px 30px rgba(0,0,0,.45);color-scheme:dark}}.aspect-shell[data-theme=dark]{--bg:#0e0f15;--surface:#171923;--surface-2:#1e212d;--sunken:#12141c;--fg:#eceef5;--fg-dim:#a4a9bb;--fg-faint:#6e7489;--line:#2a2e3c;--line-strong:#3a3f52;--accent:#8f82f2;--accent-dim:#2a2556;--accent-fg:#0e0f15;--good:#4cc585;--good-bg:#15321f;--run:#6aa1f5;--run-bg:#132542;--warn:#e0a53f;--warn-bg:#3a2b0e;--crit:#ef6b63;--crit-bg:#3a1512;--mute:#8a90a2;--mute-bg:#242734;--sec:#c98fe4;--sec-bg:#2d1639;--shadow:0 1px 2px rgba(0,0,0,.4),0 10px 30px rgba(0,0,0,.45);color-scheme:dark}.aspect-shell[data-theme=explorer]{--bg:#0e1621;--surface:#151f2c;--surface-2:#1b2838;--sunken:#0b1119;--fg:#f4efe6;--fg-dim:#a7b3c2;--fg-faint:#6f7f92;--line:#2a3a4d;--line-strong:#465970;--accent:#f0b666;--accent-dim:#2a2415;--accent-fg:#141a23;--good:#84d9ae;--good-bg:#16302a;--run:#7fb4ff;--run-bg:#1a2d47;--warn:#f0b666;--warn-bg:#352a18;--crit:#f4a69e;--crit-bg:#3a1f1f;--mute:#a7b3c2;--mute-bg:#20303f;--sec:#d8b3ff;--sec-bg:#2d2140;--shadow:0 1px 2px rgba(0,0,0,.45),0 10px 30px rgba(0,0,0,.5);color-scheme:dark}.aspect-shell>.bar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:10px 16px;background:var(--surface);border-bottom:1px solid var(--line)}.aspect-shell .brand{display:flex;align-items:center;gap:9px;font-family:var(--head);font-weight:600;font-size:16px;text-decoration:none;color:var(--fg)}.aspect-shell .logo{width:22px;height:22px;border-radius:6px;background:conic-gradient(from 210deg,var(--accent),#b5a6ff 55%,var(--accent));box-shadow:inset 0 0 0 1px #ffffff40}.aspect-shell .bar-spacer{flex:1}.aspect-shell .bar .hint{font-size:12px;color:var(--fg-faint)}.aspect-shell>.body{flex:1;display:flex;min-height:0}.aspect-shell .rail{width:188px;flex:0 0 188px;background:var(--surface);border-right:1px solid var(--line);padding:12px 10px;display:flex;flex-direction:column;gap:2px;overflow-y:auto}.aspect-shell .rail-h{font-size:10.5px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--fg-faint);padding:8px 10px 5px}.aspect-shell .aspect-btn{display:flex;align-items:flex-start;gap:10px;width:100%;text-align:left;flex:0 0 auto;background:transparent;border:1px solid transparent;border-radius:var(--radius-sm);padding:8px 10px;color:var(--fg-dim);font-weight:500}.aspect-shell .aspect-label{line-height:1.3}.aspect-shell .aspect-btn:hover{background:var(--surface-2);color:var(--fg)}.aspect-shell .aspect-btn[aria-current=true]{background:var(--accent-dim);color:var(--accent);font-weight:600}.aspect-shell .aspect-btn .ico{width:17px;text-align:center;flex:0 0 17px;opacity:.9;margin-top:1px}.aspect-shell .rail-foot{margin-top:auto;padding:10px;border-top:1px solid var(--line);font-size:11px;color:var(--fg-faint);line-height:1.5}.aspect-shell .aspect-stage{flex:1;min-width:0;display:flex;min-height:0;overflow:hidden}.aspect-shell .pane{container-type:inline-size;min-width:0;display:flex;flex-direction:column;overflow:hidden;border-right:1px solid var(--line)}.aspect-shell .aspect-stage[style*=column] .pane{border-right:0;border-bottom:1px solid var(--line)}.aspect-shell .pane:last-child{border-right:0;border-bottom:0}.aspect-shell .pane:focus-within .pane-head{box-shadow:inset 0 2px 0 var(--accent)}.aspect-shell .pane-head{display:flex;align-items:center;gap:10px;padding:9px 14px;border-bottom:1px solid var(--line);background:var(--surface)}.aspect-shell .pane-head .ico{opacity:.9}.aspect-shell .pane-head .pane-actions{margin-left:auto;display:flex;gap:4px;align-items:center;flex:none}.aspect-shell .pane-title{flex:1 1 auto;min-width:6.5rem;max-width:none;width:auto;border:1px solid transparent;background:transparent;font-family:var(--head);font-weight:600;font-size:14.5px;padding:4px 6px;color:var(--fg);cursor:pointer}.aspect-shell .pane-title:hover,.aspect-shell .pane-title:focus-visible{border-color:var(--line);background:var(--surface-2)}.aspect-shell .pane-actions .iconbtn{min-width:28px;padding:5px 7px;color:var(--fg-dim)}@container (max-width: 340px){.aspect-shell .pane-actions input[type=range]{display:none}.aspect-shell .pane-head{gap:6px;padding:8px 10px}}.aspect-shell .pane-body{flex:1;overflow:auto;padding:14px 16px}.aspect-shell select,.aspect-shell .iconbtn,.aspect-shell button.ctl{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:6px 9px;color:var(--fg);font-size:12.5px}.aspect-shell select{max-width:14rem}.aspect-shell button.ctl,.aspect-shell .iconbtn,.aspect-shell select{min-height:30px;height:auto;line-height:1.2}.aspect-shell .iconbtn{min-width:30px;display:inline-flex;align-items:center;justify-content:center}@media(pointer:coarse){.aspect-shell button.ctl,.aspect-shell .iconbtn,.aspect-shell select{min-height:44px;min-width:44px}}.aspect-shell .iconbtn{line-height:1;padding:6px 9px}.aspect-shell .iconbtn:hover,.aspect-shell button.ctl:hover{background:var(--surface-2);border-color:var(--line-strong)}.aspect-shell input[type=range]{width:5rem}.aspect-shell .live{display:flex;flex-direction:column;gap:12px}.aspect-shell .live-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:12.5px;color:var(--fg-dim)}.aspect-shell .live-bar .bar-spacer{flex:1}.aspect-shell .live-instance{display:flex;align-items:center;gap:6px;font-weight:500}.aspect-shell .live-open{font-size:12.5px}.aspect-shell .notice{border:1px solid var(--line);border-left:3px solid var(--mute);background:var(--surface);border-radius:var(--radius-sm);padding:10px 12px;display:grid;gap:4px}.aspect-shell .notice strong{font-family:var(--head);font-weight:600;font-size:14px}.aspect-shell .notice p{margin:0;color:var(--fg-dim);font-size:12.5px;line-height:1.5}.aspect-shell .not-current{border-left:3px dashed var(--warn);padding-left:10px;margin-top:8px}.aspect-shell .notice .notice-at{color:var(--fg-faint);font-size:11.5px}.aspect-shell .notice[data-tone=warn]{border-left-color:var(--warn);background:color-mix(in srgb,var(--warn-bg) 45%,var(--surface))}.aspect-shell .notice[data-tone=crit]{border-left-color:var(--crit);background:color-mix(in srgb,var(--crit-bg) 45%,var(--surface))}.aspect-shell .notice-loading{color:var(--fg-faint);font-size:12.5px}.aspect-shell>details{background:var(--surface);border-bottom:1px solid var(--line);padding:0 16px}.aspect-shell>details summary{cursor:pointer;padding:8px 0;font-size:12.5px;color:var(--fg-dim)}.aspect-shell .aspect-tools{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem;padding-bottom:10px}.aspect-shell>details p{font-size:12px;color:var(--fg-faint);margin:0 0 10px}.aspect-shell .pane-body h1,.aspect-shell .pane-body h2,.aspect-shell .pane-body h3{font-family:var(--head);font-weight:600;letter-spacing:-.01em}.aspect-shell .pane-body .hint{font-size:12px;color:var(--fg-faint)}.aspect-shell .pane-body table{width:100%;border-collapse:collapse;font-size:13px}.aspect-shell .pane-body th{text-align:left;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--fg-faint);padding:6px 10px;border-bottom:1px solid var(--line)}.aspect-shell .pane-body td{padding:8px 10px;border-bottom:1px solid var(--line)}.aspect-shell .pane-body tr[data-standing=proven] td:nth-child(2){color:var(--good)}.aspect-shell .pane-body .stale-notice{color:var(--warn)}.aspect-shell .pane-body a{color:var(--accent)}@media(max-width:760px){.aspect-shell>.body{flex-direction:column}.aspect-shell .rail{width:100%;flex:none;flex-direction:row;overflow-x:auto;border-right:0;border-bottom:1px solid var(--line);padding:8px;gap:4px}.aspect-shell .rail-h,.aspect-shell .rail-foot{display:none}.aspect-shell .aspect-btn{width:auto;white-space:nowrap;align-items:center}.aspect-shell .aspect-sub{display:none}.aspect-shell .aspect-btn .ico{margin-top:0}}.aspect-shell .term{text-decoration:underline dotted;text-underline-offset:2px;cursor:help}.aspect-shell .term:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:2px}.aspect-shell .vocab-help{margin:2px 0 8px;font-size:11.5px;color:var(--fg-faint);max-width:64ch;line-height:1.45}.aspect-shell .aspect-text{display:flex;flex-direction:column;min-width:0}.aspect-shell .aspect-sub{font-size:10.5px;font-weight:400;opacity:.6;line-height:1.25;margin-top:1px;white-space:normal}.aspect-shell .term-code{text-decoration:underline dotted;text-underline-offset:2px;cursor:help}.aspect-shell .term-code code{color:var(--accent);font-size:.92em}.aspect-shell{isolation:isolate}.aspect-shell[data-skin-backdrop]:before{content:"";position:fixed;top:0;right:0;bottom:0;left:0;z-index:-1;pointer-events:none;opacity:var(--skin-backdrop-opacity, .06)}.aspect-shell[data-skin-backdrop=grid]:before{color:var(--fg);background-image:linear-gradient(currentColor 1px,transparent 1px),linear-gradient(90deg,currentColor 1px,transparent 1px);background-size:24px 24px}.aspect-shell[data-skin-backdrop=dots]:before{color:var(--fg);background-image:radial-gradient(currentColor 1px,transparent 1.6px);background-size:20px 20px}.aspect-shell[data-skin-backdrop=weave]:before{color:var(--fg);background-image:repeating-linear-gradient(45deg,currentColor 0 1px,transparent 1px 11px),repeating-linear-gradient(-45deg,currentColor 0 1px,transparent 1px 11px)}.aspect-shell[data-skin-backdrop=topo]:before{color:var(--accent);background-image:repeating-radial-gradient(circle at 30% 20%,transparent 0 17px,currentColor 17px 18px)}.aspect-shell[data-skin-backdrop=mesh]:before{color:var(--accent);background-image:radial-gradient(45% 45% at 18% 22%,currentColor,transparent),radial-gradient(45% 45% at 82% 64%,currentColor,transparent)}', kz = ".lineage{margin-block:1rem;overflow-wrap:anywhere;min-width:0}.lineage summary{cursor:pointer;font-weight:600}.lineage-controls{display:flex;flex-wrap:wrap;align-items:center;gap:.75rem}.lineage-controls>*,.lineage select{max-width:100%}.lineage-scroll{overflow:auto;margin-block:.75rem;border:1px solid var(--line);background:var(--bg)}.lineage .lineage-node{position:absolute;width:200px;height:64px;padding:4px;color:var(--ink);background:var(--surface);border:2px solid var(--line);border-radius:8px}.lineage-node code{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.lineage .lineage-node[data-standing]{border-color:var(--priority-p1);background:color-mix(in srgb,#d9b44a 18%,var(--surface))}.lineage .lineage-node[data-standing=Covered]{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 15%,var(--surface))}.lineage-node[aria-pressed=true]{outline:3px solid var(--ink)}.lineage-node[data-dim=true]:not(:focus,:hover){opacity:.42}.lineage dl>div{display:grid;grid-template-columns:minmax(7rem,24%) 1fr;border-bottom:1px solid var(--line);padding-block:.25rem}.lineage dd{margin:0;font-family:monospace}";
function Cs(s, l, d, u, f, m, A) {
  return { id: s, titleKey: l, icon: d, route: u, requires: f, Component: $.lazy(m), description: A };
}
const zs = (s) => async () => {
  const { Live: l } = await Promise.resolve().then(() => pT);
  return { default: ({ source: d }) => /* @__PURE__ */ r.jsx(l, { source: d, view: s }) };
}, xz = [
  Cs("oversight", "Oversight", "⚖️", "/instances/:id?view=oversight", "view", zs("oversight"), "Held actions and Change Set reviews waiting on a human."),
  Cs("frog", "Frog board", "📋", "/instances/:id?view=frog-kanban", "view", zs("frog-kanban"), "The instance’s task board, observed read-only."),
  Cs("spine", "Change sets", "▤", "/instances/:id?view=change-sets", "view", zs("change-sets"), "Units of proposed work, by stage and live evidence."),
  Cs("evidence", "Evidence", "◆", "/evidence", "view", zs("evidence"), "The trust ledger — what is proven, and how fresh."),
  Cs("lineage", "Lineage", "🧬", "/lineage", "view", zs("provenance"), "How work derives from work, walked edge by edge.")
], wz = [
  {
    id: "rebekah",
    name: "Rebekah",
    summary: "Self-hosted, governed agentic software work: OpenCode, Ollama, Sylvae and WeftMark under one supervisor.",
    instances: !0
  },
  {
    id: "detcordon",
    name: "DetCordon",
    summary: "Containment-first observation of hostile web payloads, with signed evidence and offline verification.",
    site: "https://detcordon.ragbaz.cc/",
    instances: !1
  },
  {
    id: "wp-gatekeeper",
    name: "WordPress Gatekeeper",
    summary: "A managed gatekeeper runtime in front of WordPress.",
    instances: !1
  }
];
wz.map((s) => s.id);
function Sz(s, l) {
  return jm(l).length ? s.filter((d) => d.requires === "view") : [];
}
function jm(s) {
  return Array.isArray(s) ? s.filter((l) => (l == null ? void 0 : l.type) === "rebekah" && // Dash ids are UUIDs (checked in instances()); an unpaired local gateway
  // names itself with any short safe token (D2: no Dash pairing required).
  typeof l.id == "string" && /^[A-Za-z0-9_-]{1,64}$/.test(l.id) && typeof l.name == "string") : [];
}
function jz(s) {
  const l = /* @__PURE__ */ new Map();
  for (const d of s) {
    const u = typeof d.host == "string" ? d.host : "";
    l.set(u, [...l.get(u) ?? [], d]);
  }
  return [...l].map(([d, u]) => ({ host: d, instances: u }));
}
const Cz = 3e5, zz = 12e4, Az = {
  oversight: "rebekah.oversight.v1",
  "frog-kanban": "rebekah.frog-kanban.v1",
  evidence: "rebekah.evidence.v1",
  provenance: "rebekah.provenance.v1",
  "change-sets": "rebekah.change-set-list.v1"
};
function Tz(s, l, d) {
  if (!s || s.view !== l) return { kind: "gap", reason: "unavailable" };
  const u = s.data, f = l === "provenance" ? u == null ? void 0 : u.edges : u == null ? void 0 : u.items;
  if ((u == null ? void 0 : u.schema) !== Az[l] || typeof u.stale != "boolean" || !Array.isArray(f))
    return { kind: "gap", reason: "malformed" };
  const m = typeof u.observedAt == "string" ? u.observedAt : "", A = (k) => ({ kind: "gap", reason: k, ...m ? { observedAt: m } : {} }), v = (k, y) => ({ ...A(k), data: s.data, ...y ? { sourceObservedAt: y } : {} });
  if (l === "frog-kanban" && u.status === "disabled") return A("not-configured");
  if (l === "frog-kanban" && u.status === "unavailable") return A("source-down");
  const p = d - Date.parse(m);
  if (Number.isNaN(p)) return { kind: "gap", reason: "malformed" };
  if (p < 0) return A("future");
  let b = null;
  if (l === "frog-kanban") {
    const k = u;
    if (k.readOnly !== !0 || k.status !== "ready") return A("incomplete");
    const y = k.sourceObservedAt ?? "", _ = d - Date.parse(y);
    if (Number.isNaN(_)) return A("incomplete");
    if (_ < 0) return A("future");
    b = { at: y, age: _ };
  }
  if (l === "oversight") {
    const k = u;
    if (k.enabled !== !0) return { kind: "ephor-off", observedAt: m };
    if (k.count !== k.items.length) return A("incomplete");
  }
  return u.stale ? v("stale") : p > Cz ? v("old") : b && b.age > zz ? v("old", b.at) : { kind: "ok", data: s.data, observedAt: m };
}
const Cm = ["phone", "tablet", "laptop", "desktop"];
function Hg(s) {
  return s < 640 ? "phone" : s < 1024 ? "tablet" : s < 1536 ? "laptop" : "desktop";
}
const zm = [1, 5, 15, 30, 60], Nz = { axis: "row", panes: [{ id: "home", size: 5 }] };
function Rz(s, l) {
  var A;
  function d(v) {
    const p = Array.isArray(v == null ? void 0 : v.panes) ? v.panes.slice(0, 4).filter((b, k, y) => l.includes(b == null ? void 0 : b.id) && y.findIndex((_) => (_ == null ? void 0 : _.id) === b.id) === k).map(({ id: b, size: k }) => ({ id: b, size: Number.isInteger(k) && k >= 1 && k <= 10 ? k : 5 })) : [];
    return p.length ? { axis: (v == null ? void 0 : v.axis) === "column" ? "column" : "row", panes: p } : l.includes("home") || !l.length ? Nz : { axis: "row", panes: [{ id: l[0], size: 5 }] };
  }
  let u = {};
  try {
    u = JSON.parse(s || "{}") ?? {};
  } catch {
  }
  const f = [];
  if (Array.isArray(u.saved)) for (const v of u.saved.slice(0, 24)) {
    const p = v == null ? void 0 : v.name;
    typeof p == "string" && p.trim() && p.length <= 40 && !f.some((b) => b.name === p) && f.push({ name: p, layout: d(v.layout) });
  }
  const m = {};
  for (const v of Cm) {
    const p = (A = u.defaults) == null ? void 0 : A[v];
    f.some((b) => b.name === p) && (m[v] = p);
  }
  return { current: d(u.current), saved: f, defaults: m, idle: zm.find((v) => v === u.idle) ?? 15 };
}
function $g(s, l, d) {
  var u;
  return l === d ? s.current : ((u = s.saved.find((f) => f.name === s.defaults[d])) == null ? void 0 : u.layout) ?? s.current;
}
function Ez(s, l) {
  const d = [...s.panes];
  if (l.type === "axis") return { panes: d, axis: s.axis === "row" ? "column" : "row" };
  if (l.type === "add")
    d.length < 4 && d.push({ id: l.id, size: 5 });
  else {
    const u = l.index;
    if (!d[u]) return s;
    switch (l.type) {
      case "remove":
        d.length > 1 && d.splice(u, 1);
        break;
      case "show":
        d[u] = { ...d[u], id: l.id };
        break;
      case "size":
        Number.isInteger(l.size) && l.size >= 1 && l.size <= 10 && (d[u] = { ...d[u], size: l.size });
        break;
      case "move": {
        const f = u + l.delta;
        d[f] && ([d[u], d[f]] = [d[f], d[u]]);
        break;
      }
    }
  }
  return { ...s, panes: d };
}
function Dz(s, l, d, u) {
  return l >= s ? null : u ? l + d : s;
}
function _z(s, l) {
  $.useEffect(() => {
    const d = s * 6e4;
    let u = Date.now() + d, f;
    function m(v) {
      const p = Date.now(), b = Dz(u, p, d, !!v && v.type !== "visibilitychange" && v.type !== "pageshow");
      if (clearTimeout(f), b === null) {
        l();
        return;
      }
      u = b, f = window.setTimeout(m, u - p);
    }
    const A = ["keydown", "pointerdown", "pointermove", "wheel", "visibilitychange", "pageshow"];
    return A.forEach((v) => window.addEventListener(v, m, !0)), m(), () => {
      clearTimeout(f), A.forEach((v) => window.removeEventListener(v, m, !0));
    };
  }, [s, l]);
}
const Mz = "dash.vocabulary.v1", Yg = "dash:vocabulary";
function Gg() {
  try {
    const s = localStorage.getItem(Mz);
    return s === "off" || s === "tooltips" ? s : "rich";
  } catch {
    return "rich";
  }
}
function Cr() {
  const [s, l] = $.useState(Gg);
  return $.useEffect(() => {
    const d = () => l(Gg());
    return window.addEventListener(Yg, d), window.addEventListener("storage", d), () => {
      window.removeEventListener(Yg, d), window.removeEventListener("storage", d);
    };
  }, []), s;
}
const Am = {
  "change-set": {
    label: "Change Set",
    def: "A reviewable unit of proposed work in WeftMark — changes tracked together through stages toward a human decision.",
    world: "a version-control changeset or pull request — here governed and staged, not just a diff"
  },
  readiness: {
    label: "Readiness",
    def: "What the instance reports about how ready a Change Set is (for example unreviewed or not ready). A claim from the source, not a verdict.",
    world: "like a CI or review status (checks pending / passed)"
  },
  lane: {
    label: "Lane",
    def: "The workflow stage a Change Set currently sits in, such as active or review.",
    world: "a column on a Kanban board"
  },
  evidence: {
    label: "Evidence",
    def: "How many of the required evidence items are currently satisfied, out of the total the instance expects. Computed up from the work itself.",
    world: "attestations in software supply-chain security (as in SLSA provenance)"
  },
  "oversight-hold": {
    label: "Oversight hold",
    def: "An action an agent paused for a human to decide, through Ephor. Nothing proceeds until a reviewer decides, and the instance stays the authority.",
    world: "a human-in-the-loop (HITL) approval gate"
  },
  oversight: {
    label: "Oversight",
    def: "The surface where held actions and Change Set reviews wait for a human decision. Dash queues decisions; the instance applies them.",
    world: "an approval queue or review inbox"
  },
  provenance: {
    label: "Provenance",
    def: "The append-only graph of how work derives from other work — drafts, plans, tasks, Change Sets — by typed edges. Lineage reads it.",
    world: "a provenance / data-lineage graph"
  },
  lineage: {
    label: "Lineage",
    def: "A view over the provenance edge graph: how a thing came to be, walked edge by edge.",
    world: "data lineage"
  },
  attention: {
    label: "Attention",
    def: "A reason the instance flagged this item for a human to notice. A signal, not an instruction.",
    world: "a triage inbox item or alert"
  },
  stale: {
    label: "Stale",
    def: "The source marked this snapshot out of date, so it is not shown as current. Nothing is inferred from stale data.",
    world: "past its freshness window / cache TTL"
  },
  frog: {
    label: "Frog board",
    def: "A read-only view of the instance’s Frog task board. WeftMark holds authority; Dash only observes what it is shown.",
    world: "a Kanban task board (Frog is the product name)"
  },
  cordon: {
    label: "Cordon",
    def: "DetCordon’s observe-only view of an agent as a process inside a cordon — what it could reach versus what it did. Analysis for blue/white-hat work, never interdiction.",
    world: "a sandbox / microVM isolation boundary, observed out-of-band"
  },
  lease: {
    label: "Lease",
    def: "A time-bounded claim, such as a scope lease or a holder turn, with a generation and a deadline, re-attested on change.",
    world: "a distributed lock or lease with a TTL"
  },
  // Provenance edge kinds, rendered as literal tokens in the Lineage projection.
  promotes: {
    label: "promotes",
    def: "A provenance edge that anchors a Frog observation to a Change Set by its subject digest — the proof link from work to the evidence it rests on.",
    world: "a provenance attestation edge (artifact → subject)"
  },
  derived_from: {
    label: "derived_from",
    def: "A provenance edge to an internal task a Change Set derives from — how work descends, edge by edge, from earlier work.",
    world: "a parent / dependency edge in a lineage graph"
  }
};
function Tm(s) {
  return s.world ? `${s.def} · Widely known as: ${s.world}.` : s.def;
}
function As({ id: s, children: l }) {
  const d = Cr(), u = Am[s];
  return d === "off" || !u ? /* @__PURE__ */ r.jsx(r.Fragment, { children: l }) : /* @__PURE__ */ r.jsx("abbr", { className: "term", title: Tm(u), children: l });
}
function xu({ id: s, children: l }) {
  const d = Cr(), u = Am[s];
  return d === "off" || !u ? /* @__PURE__ */ r.jsx("code", { children: l }) : /* @__PURE__ */ r.jsx("abbr", { className: "term term-code", title: Tm(u), children: /* @__PURE__ */ r.jsx("code", { children: l }) });
}
function Oz({ children: s }) {
  return Cr() !== "rich" ? null : /* @__PURE__ */ r.jsx("p", { className: "vocab-help", children: s });
}
const Kg = "ragbaz.skin.v1", Bz = ["system", "light", "dark", "explorer"], Uz = ["none", "grid", "dots", "weave", "topo", "mesh"], Qg = ["bg", "surface", "fg", "muted", "accent", "edge"], Lz = 1, Pg = { system: "dots", light: "grid", dark: "dots", explorer: "topo" }, qz = /^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i, Vg = /^[a-z0-9][a-z0-9-]{0,63}$/;
function Hz(s) {
  if (!s || typeof s != "object") return null;
  const l = (
    /** @type {Record<string, unknown>} */
    s
  );
  if (l.schema !== Kg || typeof l.id != "string" || !Vg.test(l.id) || typeof l.label != "string" || !l.label.trim() || l.label.length > 60 || l.base !== "light" && l.base !== "dark") return null;
  const d = (
    /** @type {Record<string, unknown>} */
    l.backdrop
  );
  if (!d || typeof d != "object" || Array.isArray(d) || !Uz.includes(
    /** @type {string} */
    d.pattern
  )) return null;
  const u = typeof d.intensity == "number" && Number.isFinite(d.intensity) ? Math.min(Lz, Math.max(0, d.intensity)) : 0.5, f = (
    /** @type {Record<string, unknown>} */
    l.palette
  );
  if (!f || typeof f != "object" || Array.isArray(f) || Object.keys(f).some((p) => !Qg.includes(p))) return null;
  const m = {};
  for (const p of Qg) {
    const b = f[p];
    if (b !== void 0) {
      if (typeof b != "string" || !qz.test(b)) return null;
      m[p] = b.toLowerCase();
    }
  }
  let A;
  if (l.document !== void 0) {
    if (typeof l.document != "string" || !Vg.test(l.document)) return null;
    A = l.document;
  }
  const v = { schema: Kg, id: l.id, label: l.label.trim(), base: l.base, palette: m, backdrop: { pattern: d.pattern, intensity: u } };
  return A !== void 0 && (v.document = A), v;
}
const $z = "dash.operator.theme.v1", Yz = "dash.operator.backdrop.v1", Gz = "dash.operator.skins.v1", Zg = "dash:skins";
function Xg() {
  try {
    const s = localStorage.getItem($z) ?? "";
    return Bz.includes(s) || s.startsWith("custom:") && Du().some((l) => `custom:${l.id}` === s) ? s : "system";
  } catch {
    return "system";
  }
}
function Ig() {
  try {
    return localStorage.getItem(Yz) !== "off";
  } catch {
    return !0;
  }
}
function Du() {
  try {
    const s = JSON.parse(localStorage.getItem(Gz) ?? "[]");
    if (!Array.isArray(s)) return [];
    const l = [];
    for (const d of s) {
      const u = Hz(d);
      u && l.push(u);
    }
    return l;
  } catch {
    return [];
  }
}
const Fg = "dash:theme";
function Jg(s, l, d) {
  let u = "system", f, m;
  if (s.startsWith("custom:")) {
    if (f = l.find((v) => `custom:${v.id}` === s), !f) return { theme: "system", backdrop: d ? Pg.system : void 0, selection: "system" };
    u = f.base, m = f.backdrop.pattern;
  } else
    u = s, m = Pg[u];
  return { theme: u, backdrop: d && m !== "none" ? m : void 0, skin: f, selection: s };
}
function Kz() {
  const [s, l] = $.useState(() => Jg(Xg(), Du(), Ig()));
  return $.useEffect(() => {
    const d = () => l(Jg(Xg(), Du(), Ig()));
    for (const u of [Fg, Zg, "storage"]) window.addEventListener(u, d);
    return () => {
      for (const u of [Fg, Zg, "storage"]) window.removeEventListener(u, d);
    };
  }, []), s;
}
function Qz({ aspects: s, context: l, storageKey: d, lock: u, home: f }) {
  const m = $.useRef([]), A = $.useRef(Hg(innerWidth)), [v, p] = $.useState(""), [b, k] = $.useState(!1), y = Cr(), _ = Kz(), [U, F] = $.useState(() => {
    let M = null;
    try {
      M = localStorage.getItem(d);
    } catch {
    }
    const K = Rz(M, s.map((oe) => oe.id));
    return { ...K, current: $g(K, null, A.current) };
  }), { current: I, saved: V, defaults: De, idle: Ue } = U, Re = (M) => F((K) => ({ ...K, ...M })), _e = (M) => Re({ current: Ez(I, M) });
  _z(Ue, u), $.useEffect(() => {
    try {
      localStorage.setItem(d, JSON.stringify(U));
    } catch {
      k(!0);
    }
  }, [U, d]), $.useEffect(() => {
    function M() {
      const K = A.current, oe = Hg(innerWidth);
      K !== oe && (A.current = oe, F((Te) => ({ ...Te, current: $g(Te, K, oe) })));
    }
    return window.addEventListener("resize", M), () => window.removeEventListener("resize", M);
  }, []), $.useEffect(() => {
    function M(K) {
      var ye, un, Z, q;
      if (K.metaKey || K.ctrlKey || K.isComposing || (K.shiftKey && !K.altKey && K.code === "KeyL" && !(K.target instanceof Element && K.target.closest("input,textarea,[contenteditable]")) && (K.preventDefault(), u()), !K.altKey || K.shiftKey || !["Comma", "Period"].includes(K.code))) return;
      K.preventDefault();
      const oe = Number(((Z = (un = (ye = K.target) == null ? void 0 : ye.closest) == null ? void 0 : un.call(ye, "[data-pane]")) == null ? void 0 : Z.getAttribute("data-pane")) ?? 0), Te = I.panes.length;
      (q = m.current[(oe + (K.code === "Comma" ? -1 : 1) + Te) % Te]) == null || q.focus();
    }
    return window.addEventListener("keydown", M, !0), () => window.removeEventListener("keydown", M, !0);
  }, [I, u]);
  const ce = s.find((M) => !I.panes.some((K) => K.id === M.id)), Ae = V.map((M) => /* @__PURE__ */ r.jsx("option", { children: M.name }, M.name)), Q = v.trim(), ae = (M) => {
    var oe;
    const K = I.panes.findIndex((Te) => Te.id === M);
    if (K >= 0) {
      (oe = m.current[K]) == null || oe.focus();
      return;
    }
    I.panes.length < 4 ? _e({ type: "add", id: M }) : _e({ type: "show", index: I.panes.length - 1, id: M });
  };
  return /* @__PURE__ */ r.jsxs(
    "div",
    {
      className: "aspect-shell",
      "data-theme": _.theme === "system" ? void 0 : _.theme,
      "data-skin": _.skin ? _.selection : void 0,
      "data-skin-backdrop": _.backdrop,
      children: [
        /* @__PURE__ */ r.jsxs("header", { className: "bar", children: [
          f,
          /* @__PURE__ */ r.jsx("button", { className: "ctl", disabled: !ce || I.panes.length === 4, onClick: () => ce && _e({ type: "add", id: ce.id }), children: "+ Pane" }),
          /* @__PURE__ */ r.jsx("button", { className: "ctl", onClick: () => _e({ type: "axis" }), children: I.axis === "row" ? "Stack vertically" : "Arrange horizontally" }),
          /* @__PURE__ */ r.jsxs("select", { "aria-label": "Load layout", value: "", onChange: (M) => {
            const K = V.find((oe) => oe.name === M.target.value);
            K && (Re({ current: K.layout }), p(K.name));
          }, children: [
            /* @__PURE__ */ r.jsx("option", { value: "", children: "Layouts" }),
            Ae
          ] }),
          /* @__PURE__ */ r.jsx("span", { className: "bar-spacer" }),
          /* @__PURE__ */ r.jsx("span", { className: "hint", children: "Alt+, / Alt+. to switch panes" }),
          /* @__PURE__ */ r.jsx("button", { className: "ctl", onClick: u, children: "Lock · Shift+L" })
        ] }),
        /* @__PURE__ */ r.jsxs("details", { children: [
          /* @__PURE__ */ r.jsx("summary", { children: "Layouts and auto-lock" }),
          /* @__PURE__ */ r.jsxs("div", { className: "aspect-tools", children: [
            /* @__PURE__ */ r.jsx("input", { "aria-label": "Layout name", placeholder: "Layout name", maxLength: 40, value: v, onChange: (M) => p(M.target.value) }),
            /* @__PURE__ */ r.jsx(
              "button",
              {
                className: "ctl",
                disabled: !Q || V.length >= 24 && !V.some((M) => M.name === Q),
                onClick: () => Re({ saved: [...V.filter((M) => M.name !== Q), { name: Q, layout: I }] }),
                children: V.some((M) => M.name === Q) ? "Replace layout" : "Save layout"
              }
            ),
            Cm.map((M) => /* @__PURE__ */ r.jsxs("label", { children: [
              M,
              " ",
              /* @__PURE__ */ r.jsxs(
                "select",
                {
                  value: De[M] ?? "",
                  onChange: (K) => Re({ defaults: { ...De, [M]: K.target.value } }),
                  children: [
                    /* @__PURE__ */ r.jsx("option", { value: "", children: "Keep current" }),
                    Ae
                  ]
                }
              )
            ] }, M)),
            /* @__PURE__ */ r.jsxs("label", { children: [
              "Lock after ",
              /* @__PURE__ */ r.jsx("select", { value: Ue, onChange: (M) => Re({ idle: Number(M.target.value) }), children: zm.map((M) => /* @__PURE__ */ r.jsxs("option", { value: M, children: [
                M,
                " min"
              ] }, M)) })
            ] })
          ] }),
          /* @__PURE__ */ r.jsx("p", { children: "Device defaults apply on entry and when crossing a breakpoint. Locking signs out this browser. A passkey is required to resume." })
        ] }),
        b && /* @__PURE__ */ r.jsx("p", { role: "status", children: "Preferences could not be saved." }),
        /* @__PURE__ */ r.jsxs("div", { className: "body", children: [
          /* @__PURE__ */ r.jsxs("nav", { className: "rail", "aria-label": "Aspects", children: [
            /* @__PURE__ */ r.jsx("div", { className: "rail-h", children: "Aspects" }),
            s.map((M) => /* @__PURE__ */ r.jsxs(
              "button",
              {
                className: "aspect-btn",
                "aria-current": I.panes.some((K) => K.id === M.id),
                title: y !== "off" ? M.description : void 0,
                onClick: () => ae(M.id),
                children: [
                  /* @__PURE__ */ r.jsx("span", { className: "ico", "aria-hidden": "true", children: M.icon }),
                  /* @__PURE__ */ r.jsxs("span", { className: "aspect-text", children: [
                    /* @__PURE__ */ r.jsx("span", { className: "aspect-label", children: M.titleKey }),
                    y === "rich" && M.description && /* @__PURE__ */ r.jsx("span", { className: "aspect-sub", children: M.description })
                  ] })
                ]
              },
              M.id
            )),
            /* @__PURE__ */ r.jsx("div", { className: "rail-foot", children: "One graph, many aspects. Views are projections — not screens." })
          ] }),
          /* @__PURE__ */ r.jsx("div", { className: "aspect-stage", style: { flexDirection: I.axis }, children: I.panes.map(({ id: M, size: K }, oe) => {
            const Te = s.find((ye) => ye.id === M);
            return Te ? /* @__PURE__ */ r.jsxs("section", { className: "pane", "data-pane": oe, "aria-label": Te.titleKey, style: { flex: K }, children: [
              /* @__PURE__ */ r.jsxs("div", { className: "pane-head", children: [
                /* @__PURE__ */ r.jsx("span", { className: "ico", "aria-hidden": "true", children: Te.icon }),
                /* @__PURE__ */ r.jsx(
                  "select",
                  {
                    className: "pane-title",
                    ref: (ye) => {
                      m.current[oe] = ye;
                    },
                    "aria-label": `Pane ${oe + 1}`,
                    value: M,
                    onChange: (ye) => _e({ type: "show", index: oe, id: ye.target.value }),
                    children: s.filter((ye) => ye.id === M || !I.panes.some((un) => un.id === ye.id)).map((ye) => /* @__PURE__ */ r.jsx("option", { value: ye.id, children: ye.titleKey }, ye.id))
                  }
                ),
                I.panes.length > 1 && /* @__PURE__ */ r.jsxs("div", { className: "pane-actions", children: [
                  /* @__PURE__ */ r.jsx(
                    "input",
                    {
                      "aria-label": "Relative pane size",
                      type: "range",
                      min: "1",
                      max: "10",
                      value: K,
                      onChange: (ye) => _e({ type: "size", index: oe, size: Number(ye.target.value) })
                    }
                  ),
                  /* @__PURE__ */ r.jsx("button", { className: "iconbtn", "aria-label": "Move earlier", title: "Move earlier", disabled: !oe, onClick: () => _e({ type: "move", index: oe, delta: -1 }), children: I.axis === "row" ? "←" : "↑" }),
                  /* @__PURE__ */ r.jsx("button", { className: "iconbtn", "aria-label": "Move later", title: "Move later", disabled: oe === I.panes.length - 1, onClick: () => _e({ type: "move", index: oe, delta: 1 }), children: I.axis === "row" ? "→" : "↓" }),
                  /* @__PURE__ */ r.jsx("button", { className: "iconbtn", "aria-label": "Close pane", title: "Close pane", onClick: () => _e({ type: "remove", index: oe }), children: "×" })
                ] })
              ] }),
              /* @__PURE__ */ r.jsx("div", { className: "pane-body", children: /* @__PURE__ */ r.jsx($.Suspense, { fallback: /* @__PURE__ */ r.jsx("p", { role: "status", children: "Loading…" }), children: /* @__PURE__ */ r.jsx(Te.Component, { ...l }) }) })
            ] }, M) : null;
          }) })
        ] })
      ]
    }
  );
}
const Pz = /* @__PURE__ */ new Set(["proven", "incomplete"]), Vz = (s) => typeof s == "string" && /^[A-Za-z0-9][A-Za-z0-9._/-]{0,119}$/.test(s), wu = (s) => Number.isSafeInteger(s) && s >= 0 && s <= 1e8, Zz = (s) => typeof s == "boolean";
function Xz(s) {
  return !s || typeof s != "object" || Array.isArray(s) || !Vz(s.id) || !Pz.has(s.standing) || !wu(s.required) || !wu(s.current) || !wu(s.descendants) || !Zz(s.complete_evidence) || s.standing === "proven" && !(s.complete_evidence && s.required > 0 && s.current >= s.required) ? !1 : Object.keys(s).every((l) => ["id", "standing", "required", "current", "descendants", "complete_evidence"].includes(l));
}
function Iz(s) {
  return !!s && typeof s == "object" && Array.isArray(s.items) && s.items.length <= 200;
}
function Fz(s) {
  const l = /* @__PURE__ */ new Set(), d = [];
  let u = 0;
  for (const f of Array.isArray(s == null ? void 0 : s.items) ? s.items : []) {
    if (d.length >= 200) break;
    if (!Xz(f) || l.has(f.id)) {
      u++;
      continue;
    }
    l.add(f.id), d.push({
      id: f.id,
      standing: f.standing,
      required: f.required,
      current: f.current,
      descendants: f.descendants,
      complete_evidence: f.complete_evidence
    });
  }
  return { count: d.length, rejected: u, items: d };
}
const wr = (s, l) => typeof s == "string" && s.length > 0 && s.length <= l, Jz = (s, l) => s === null || wr(s, l), Wz = { target: 100, source: 500, build_command: 500, install_path: 300, note: 500 }, eA = /^[0-9a-f]{64}$/, nA = /^[0-9a-f]{40}$/;
function tA(s, l) {
  var d;
  if (!s || s.source !== "rebekah-gateway" || s.read_only !== !0 || !["ready", "disabled", "unavailable"].includes(s.status) || !Array.isArray(s.items)) return !1;
  if (s.status !== "ready") return s.items.length === 0;
  if (s.items.length > 500) return !1;
  for (const u of s.items) {
    if (!u || !wr(u.tool, 64) || !wr(u.version, 64) || !eA.test(u.sha256) || !wr(u.snapshot_id, 200) || l(u.published_at) === null || u.bytes !== null && !(Number.isSafeInteger(u.bytes) && u.bytes >= 0)) return !1;
    for (const [f, m] of Object.entries(Wz)) if (!Jz(u[f], m)) return !1;
    if (u.source_commit !== null && !(nA.test(u.source_commit) && ((d = u.source) != null && d.endsWith(`@${u.source_commit}`)))) return !1;
  }
  return !0;
}
function aA(s) {
  return {
    status: s.status,
    readOnly: !0,
    items: s.items.map((l) => ({
      tool: l.tool,
      version: l.version,
      sha256: l.sha256,
      bytes: l.bytes,
      target: l.target,
      source: l.source,
      source_commit: l.source_commit,
      build_command: l.build_command,
      install_path: l.install_path,
      note: l.note,
      snapshot_id: l.snapshot_id,
      published_at: l.published_at
    }))
  };
}
const iA = /* @__PURE__ */ new Set(["promotes", "derived_from"]), Wg = (s) => typeof s == "string" && s.length > 0 && s.length <= 200 && !s.includes("://") && !/[\s@]/.test(s), sA = (s) => s === null || typeof s == "string" && /^[0-9a-f]{1,128}$/.test(s);
function oA(s) {
  return (s == null ? void 0 : s.schema) === "provenance.edge.v1" && iA.has(s.kind) && Wg(s.from) && Wg(s.to) && s.from !== s.to && sA(s.subject ?? null) && typeof s.frog == "boolean" && // A promotes edge is the one anchored to a Frog observation; derived_from
  // carries neither flag. Reject a mislabelled edge rather than show it.
  (s.kind === "promotes" ? s.frog === !0 : s.frog === !1 && (s.subject ?? null) === null);
}
function rA(s) {
  return Array.isArray(s == null ? void 0 : s.edges) && s.edges.length <= 500;
}
function lA(s) {
  const l = [], d = /* @__PURE__ */ new Set();
  for (const u of Array.isArray(s == null ? void 0 : s.edges) ? s.edges.slice(0, 500) : []) {
    if (!oA(u)) continue;
    const f = `${u.kind}\0${u.from}\0${u.to}`;
    d.has(f) || (d.add(f), l.push({ kind: u.kind, from: u.from, to: u.to, subject: u.subject ?? null, frog: u.frog }));
  }
  return {
    count: Number.isInteger(s == null ? void 0 : s.count) ? s.count : l.length,
    rejected: (Array.isArray(s == null ? void 0 : s.edges) ? Math.min(s.edges.length, 500) : 0) - l.length,
    edges: l
  };
}
new TextEncoder();
new TextDecoder();
const ve = (s, l = 200) => typeof s == "string" ? s.slice(0, l) : s == null ? null : String(s).slice(0, l), Ai = (s) => Number.isFinite(s) ? s : null, br = (s, l = 20) => Array.isArray(s) ? s.slice(0, l).map((d) => ve(d, 120)) : [], cA = /* @__PURE__ */ new Set(["absent", "disabled", "external", "enabled"]), uA = /^(bridge|mcp:[a-z][a-z0-9-]{0,31})$/;
function dA(s, l) {
  var f, m, A, v;
  const d = { schema: ve(l == null ? void 0 : l.schema, 80), observedAt: ve(l == null ? void 0 : l.observed_at, 40), stale: !!(l != null && l.stale) };
  if (s === "daily-agenda") return { ...d, ...km(l) };
  if (s === "frog-kanban") return { ...d, ...vm(l) };
  if (s === "binaries") return { ...d, ...aA(l) };
  if (s === "evidence") return { ...d, ...Fz(l) };
  if (s === "provenance") return { ...d, ...lA(l) };
  if (s === "system")
    return {
      ...d,
      auth: br(l == null ? void 0 : l.auth, 5),
      backends: Object.keys(l != null && l.backends && typeof l.backends == "object" ? l.backends : {}).slice(0, 20).map((p) => ve(p, 40)),
      ephor: !!((f = l == null ? void 0 : l.ephor) != null && f.exposed),
      // Ephor is opt-in on the instance: absent, disabled, external or
      // enabled. An older gateway sends no state.
      ephorState: cA.has((m = l == null ? void 0 : l.ephor) == null ? void 0 : m.state) ? l.ephor.state : null,
      ...(l == null ? void 0 : l.runtime) !== void 0 ? { runtime: Tu(l.runtime, $n) } : {},
      ...(l == null ? void 0 : l.preservation) !== void 0 ? { preservation: Nu(l.preservation, $n) } : {}
    };
  const u = Array.isArray(l == null ? void 0 : l.items) ? l.items.slice(0, 200) : [];
  return s === "oversight" ? {
    ...d,
    count: Ai(l == null ? void 0 : l.count) ?? u.length,
    // False when the instance runs without Ephor: nothing can be held.
    // An older gateway omits it, and always had Ephor.
    enabled: (l == null ? void 0 : l.enabled) !== !1,
    decisions: { oversight: !!((A = l == null ? void 0 : l.decisions) != null && A.oversight), review: !!((v = l == null ? void 0 : l.decisions) != null && v.review) },
    items: u.slice(0, 100).map((p) => ({
      requestId: ve(p == null ? void 0 : p.request_id, 80),
      status: ve(p == null ? void 0 : p.status, 40),
      agentClass: ve(p == null ? void 0 : p.agent_class, 80),
      action: ve(p == null ? void 0 : p.action),
      arguments: br(p == null ? void 0 : p.arguments, 10),
      riskLevel: ve(p == null ? void 0 : p.risk_level, 40),
      riskFlags: br(p == null ? void 0 : p.risk_flags, 10),
      deadline: ve(p == null ? void 0 : p.deadline, 40),
      entryId: ve(p == null ? void 0 : p.entry_id, 80),
      // The chain the hold sits on: which session raised it, the hash of the
      // entry that recorded it, and whether that entry still verifies.
      // An older gateway omits all three; its validity is unknown.
      sessionId: ve(p == null ? void 0 : p.session_id, 80),
      entryHash: typeof (p == null ? void 0 : p.entry_hash) == "string" && /^[0-9a-f]{64}$/i.test(p.entry_hash) ? p.entry_hash : null,
      chainValid: typeof (p == null ? void 0 : p.chain_valid) == "boolean" ? p.chain_valid : null,
      // Which Ephor surface holds it: "bridge", or the MCP gate in front of
      // a service's tools ("mcp:weftmark"). Display only: the instance
      // routes each decision itself.
      source: uA.test((p == null ? void 0 : p.source) ?? "") ? p.source : null
    }))
  } : s === "attention" ? {
    ...d,
    count: Ai(l == null ? void 0 : l.count) ?? u.length,
    items: u.map((p) => ({ id: ve(p == null ? void 0 : p.id, 120), kind: ve(p == null ? void 0 : p.kind, 40), title: ve(p == null ? void 0 : p.title), lane: ve(p == null ? void 0 : p.lane, 40), reason: ve(p == null ? void 0 : p.reason) }))
  } : s === "change-requests" ? {
    ...d,
    enabled: (l == null ? void 0 : l.enabled) !== !1,
    count: Ai(l == null ? void 0 : l.count) ?? u.length,
    items: u.map((p) => ({
      id: ve(p == null ? void 0 : p.id, 80),
      title: ve(p == null ? void 0 : p.title),
      state: ve(p == null ? void 0 : p.state, 40),
      sourceBranch: ve(p == null ? void 0 : p.source_branch, 80),
      targetBranch: ve(p == null ? void 0 : p.target_branch, 80),
      webUrl: ve(p == null ? void 0 : p.web_url, 200),
      author: ve(p == null ? void 0 : p.author, 80),
      draft: !!(p != null && p.draft),
      updatedAt: ve(p == null ? void 0 : p.updated_at, 40),
      repository: ve(p == null ? void 0 : p.repository, 120),
      provider: ve(p == null ? void 0 : p.provider, 40)
    }))
  } : {
    ...d,
    count: Ai(l == null ? void 0 : l.count) ?? u.length,
    items: u.map((p) => {
      var b, k;
      return {
        id: ve(p == null ? void 0 : p.id, 120),
        title: ve(p == null ? void 0 : p.title),
        lane: ve(p == null ? void 0 : p.lane, 40),
        state: ve(p == null ? void 0 : p.lifecycle_state, 40),
        readiness: ve(p == null ? void 0 : p.readiness, 40),
        evidence: { total: Ai((b = p == null ? void 0 : p.evidence) == null ? void 0 : b.total), current: Ai((k = p == null ? void 0 : p.evidence) == null ? void 0 : k.current) },
        attention: br(p == null ? void 0 : p.attention, 10),
        // WeftMark's own task bindings; `frog` marks a task id that is a Frog slug.
        tasks: (Array.isArray(p == null ? void 0 : p.tasks) ? p.tasks : []).slice(0, 20).filter((y) => typeof (y == null ? void 0 : y.id) == "string" && y.id && y.id.length <= 200).map((y) => ({ id: y.id, frog: y.frog === !0, bindingState: ve(y.binding_state, 40) }))
      };
    })
  };
}
const em = {
  system: "rebekah.system.v1",
  attention: "rebekah.attention.v1",
  "change-sets": "rebekah.change-set-list.v1",
  "change-requests": "rebekah.change-request-list.v1",
  oversight: "rebekah.oversight.v1",
  provenance: "rebekah.provenance.v1",
  "daily-agenda": "rebekah.daily-agenda.v1",
  "frog-kanban": "rebekah.frog-kanban.v1",
  binaries: "rebekah.binaries.v1",
  evidence: "rebekah.evidence.v1"
}, hA = 300;
function fA(s, l, d) {
  if (!em[s]) return { ok: !1, error: "unknown_view" };
  if (!l || typeof l != "object" || Array.isArray(l)) return { ok: !1, error: "not_an_object" };
  if (l.schema !== em[s]) return { ok: !1, error: "wrong_schema" };
  const u = $n(l.observed_at);
  return u === null ? { ok: !1, error: "bad_observed_at" } : u > d + hA ? { ok: !1, error: "observed_in_future" } : s !== "system" && s !== "provenance" && !Array.isArray(l.items) ? { ok: !1, error: "no_items" } : s === "daily-agenda" && !bm(l, $n) ? { ok: !1, error: "invalid_agenda" } : s === "frog-kanban" && !mm(l, $n, d) ? { ok: !1, error: "invalid_frog" } : s === "binaries" && !tA(l, $n) ? { ok: !1, error: "invalid_binaries" } : s === "evidence" && !Iz(l) ? { ok: !1, error: "invalid_evidence" } : s === "provenance" && !rA(l) ? { ok: !1, error: "invalid_provenance" } : { ok: !0, data: dA(s, l), observedAt: u };
}
const kr = /* @__PURE__ */ new WeakMap();
function pA(s) {
  return {
    ...s,
    async read(l, d, u) {
      const f = await s.read(l, d, u);
      if (!f || f.view !== d) return null;
      const m = fA(d, f.data, Math.floor(Date.now() / 1e3));
      return m.ok ? { view: d, data: m.data } : null;
    }
  };
}
function gA(s) {
  const l = s;
  return !!l && l.surface === "local" && typeof l.storageKey == "string" && /^[\w.:@-]{1,128}$/.test(l.storageKey) && Array.isArray(l.instances) && typeof l.read == "function" && typeof l.lock == "function";
}
function xT(s, l) {
  var U;
  (U = kr.get(s)) == null || U.unmount();
  const d = s.shadowRoot ?? s.attachShadow({ mode: "open" }), u = document.createElement("style");
  u.textContent = [_a, Ma, bz, kz].join(`
`).replace(/:root\b/g, ":host") + `
:host{display:block;height:100%;color:var(--ink);background:transparent;font-family:system-ui,sans-serif;overflow-wrap:anywhere}
.shell-root{height:100%}`;
  const f = document.createElement("div");
  f.className = "shell-root", d.replaceChildren(u, f);
  const m = Da.createRoot(f);
  let A = !0, v = "UTC";
  if (l.timeZone)
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: l.timeZone }), v = l.timeZone;
    } catch {
    }
  let p = "open", b = null;
  const k = () => {
    const F = b, I = F ? Sz(xz, F.instances) : [], V = F ? p === "ending" ? /* @__PURE__ */ r.jsx("p", { role: "status", children: "Locked. Ending session…" }) : p === "failed" ? /* @__PURE__ */ r.jsxs("section", { className: "panel", children: [
      /* @__PURE__ */ r.jsx("p", { role: "alert", children: "Locked. Session sign-out unconfirmed." }),
      /* @__PURE__ */ r.jsx("button", { onClick: y, children: "Retry sign-out" })
    ] }) : p === "locked" ? /* @__PURE__ */ r.jsxs("section", { className: "panel", children: [
      /* @__PURE__ */ r.jsx("h1", { children: "Workspace locked" }),
      /* @__PURE__ */ r.jsx("p", { children: "Sign in to the console again to continue." })
    ] }) : I.length ? /* @__PURE__ */ r.jsx(
      Qz,
      {
        aspects: I,
        context: { source: F },
        storageKey: "local.shell.v1." + F.storageKey,
        lock: y,
        home: /* @__PURE__ */ r.jsxs("a", { className: "brand", href: F.homeHref ?? "/", children: [
          /* @__PURE__ */ r.jsx("span", { className: "logo", "aria-hidden": "true" }),
          "Console"
        ] })
      }
    ) : /* @__PURE__ */ r.jsx("p", { children: "No instance on this host emits viewable evidence yet." }) : /* @__PURE__ */ r.jsx("p", { role: "status", children: "Console source not available." });
    m.render(/* @__PURE__ */ r.jsx(Oa.Provider, { value: v, children: V }));
  };
  async function y() {
    if (!(!A || !b || p === "ending")) {
      p = "ending", k();
      try {
        p = await b.lock() ? "locked" : "failed";
      } catch {
        p = "failed";
      }
      A && k();
    }
  }
  const _ = {
    update(F) {
      return A ? (b = gA(F) ? pA(F) : null, k(), b !== null) : !1;
    },
    unmount() {
      A && (A = !1, m.unmount(), d.replaceChildren(), kr.get(s) === _ && kr.delete(s));
    }
  };
  return kr.set(s, _), _.update(l.source), _;
}
const wT = "ragbaz-operator-views.v1", Nm = "مساحة العمل", Rm = "الحساب", Em = "العنوان", Dm = "الوكلاء", _m = "الأجهزة", Mm = "متصل", Om = "مؤكد", Bm = "إلغاء", Um = "الرئيسية", Lm = "المثيلات", qm = "عمليات التسليم", Hm = "القضايا", $m = "السجل", Ym = "Pieces", Gm = "الإعدادات", Km = "الموظفون", Qm = "الإشعارات", Pm = "مفعّل", Vm = "جارٍ التحقق", Zm = "لا يوجد", Xm = "أُضيف", Im = "البصمة", Fm = "اللغة", Jm = "نشط", Wm = "منتهي الصلاحية", ev = "ملغى", nv = "يصل إلى", tv = "تنتهي الصلاحية", av = "الصلاحيات", iv = "المدة", sv = "اقترن", ov = "ملغى", rv = "تنتهي صلاحيته", lv = "منتهي الصلاحية", cv = "إلغاء الوصول", uv = "غير معروف", dv = "تنزيل", hv = "نسخ", fv = "تم", pv = "أُنشئت", gv = "إزالة", mv = "البريد الإلكتروني", vv = "إيقاف", yv = "تلميحات", bv = "مسرد المصطلحات", kv = "النظام", xv = "فاتح", wv = "داكن", Sv = "تجاهل", jv = "تعديل", Cv = "استيراد", zv = "لون مميّز", Av = "الخلفية", Tv = "السطح", Nv = "النص", Rv = "الحدّ", Ev = "خافت", Dv = "الاسم", _v = "الأساس", Mv = "النسيج", Ov = "الشدّة", Bv = "معاينة", Uv = "حرف", mA = {
  Workspace: Nm,
  Account: Rm,
  "Keys & access": "المفاتيح والوصول",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "كل ما يمكنه التصرف باسمك في مكان واحد. تظهر الرموز والرموز المميزة مرة واحدة عند إصدارها، ولا تُحفظ إلا كبصمات تجزئة. التغييرات التي تتم في Dash مسجلة في سجل نشاطك.",
  "On this page": "في هذه الصفحة",
  "Sign-in": "تسجيل الدخول",
  "Recovery codes": "رموز الاسترداد",
  Address: Em,
  Agents: Dm,
  Devices: _m,
  "Instance connections": "اتصالات المثيلات",
  "Signing-key backups": "النسخ الاحتياطية لمفاتيح التوقيع",
  "Session history": "سجل الجلسات",
  "You're back in. Secure your account now": "لقد استعدت الوصول. أمّن حسابك الآن",
  "You signed in with a recovery code, and every other browser was signed out. For 15 minutes you can make these changes without a passkey:": "سجلت الدخول برمز استرداد، وتم تسجيل الخروج من جميع المتصفحات الأخرى. يمكنك خلال 15 دقيقة إجراء هذه التغييرات بدون مفتاح مرور:",
  "Add a passkey": "أضف مفتاح مرور",
  "on this device, and remove the one on a device you lost.": "على هذا الجهاز، وأزل مفتاح الجهاز الذي فقدته.",
  "Change the address": "غيّر العنوان",
  "if you can no longer read its mail.": "إذا لم يعد بإمكانك قراءة بريده.",
  "Make new recovery codes": "أنشئ رموز استرداد جديدة",
  "if few are left or someone may have seen them.": "إذا بقي القليل منها أو ربما رآها شخص ما.",
  "Follow your device's prompt…": "اتبع تعليمات جهازك…",
  "Sending…": "جارٍ الإرسال…",
  "Check {email}. Open the link in this browser, then make the change within 15 minutes.": "تحقق من {email}. افتح الرابط في هذا المتصفح، ثم أجرِ التغيير خلال 15 دقيقة.",
  "Sign-in and passkeys": "تسجيل الدخول ومفاتيح المرور",
  "No passkey": "لا يوجد مفتاح مرور",
  "Your passkeys belong to your ragbaz.cc account and work here and on ragbaz.cc. Approving decisions, pairing devices and changing keys need one.": "تنتمي مفاتيح المرور إلى حسابك في ragbaz.cc وتعمل هنا وفي ragbaz.cc. يلزم مفتاح مرور للموافقة على القرارات وإقران الأجهزة وتغيير المفاتيح.",
  "{n} registered.": "المسجلة: {n}.",
  "None yet. Add one so you can approve and confirm changes.": "لا يوجد بعد. أضف مفتاحًا لتتمكن من الموافقة على التغييرات وتأكيدها.",
  "This session": "هذه الجلسة",
  "Recently confirmed: changes to keys and roles go through now.": "تم التأكيد مؤخرًا: تُنفذ تغييرات المفاتيح والأدوار الآن.",
  "Not recently confirmed: changes to keys and roles ask for your passkey first.": "لم يتم التأكيد مؤخرًا: تتطلب تغييرات المفاتيح والأدوار مفتاح المرور أولًا.",
  "Not recently confirmed: sign in again, by an emailed link or a recovery code, before you change keys or add a passkey.": "لم يتم التأكيد مؤخرًا: سجّل الدخول مجددًا برابط بريد إلكتروني أو برمز استرداد قبل تغيير المفاتيح أو إضافة مفتاح مرور.",
  "Passkey added.": "تمت إضافة مفتاح المرور.",
  "Add another passkey": "إضافة مفتاح مرور آخر",
  "Confirmed.": "تم التأكيد.",
  "Confirm it’s me now": "تأكيد هويتي الآن",
  "This browser cannot use passkeys.": "لا يمكن لهذا المتصفح استخدام مفاتيح المرور.",
  "Email me a sign-in link": "أرسل إليّ رابط تسجيل دخول",
  "None to manage": "لا يوجد ما تديره",
  "{n} connected": "المتصلة: {n}",
  "{n} not connected": "غير المتصلة: {n}",
  "How an instance reaches Dash: a gateway token Dash uses to pull, and a push key the instance uses to send updates and collect decisions. Each lives with its instance.": "كيف يتصل المثيل بـ Dash: رمز بوابة يستخدمه Dash لجلب البيانات، ومفتاح إرسال يستخدمه المثيل لإرسال التحديثات واستلام القرارات. كل منهما يخص مثيله.",
  connected: Mm,
  "not connected": "غير متصل",
  "Manage connection": "إدارة الاتصال",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "أنت لا تملك أي مثيل ولا تديره. المالكون والمشرفون هم من يديرون اتصاله.",
  "Check your new address for a confirmation link.": "ابحث عن رابط التأكيد في عنوانك الجديد.",
  "Sign-in address": "عنوان تسجيل الدخول",
  "Sign-in e-mail address": "البريد الإلكتروني لتسجيل الدخول",
  Confirmed: Om,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "يتم تسجيل الدخول إلى حسابك في ragbaz.cc، الذي يستخدمه Dash وPieces، بروابط تُرسل إلى هذا العنوان. يصبح العنوان الجديد ساريًا بعد تأكيده برابط، ويُخطر العنوان القديم بذلك.",
  "New address": "العنوان الجديد",
  "Send confirmation link": "إرسال رابط التأكيد",
  Cancel: Bm,
  "Change address": "تغيير العنوان",
  Home: Um,
  Instances: Lm,
  "Fleet CI & artifacts": "CI والمخرجات",
  Handoffs: qm,
  Cases: Hm,
  History: $m,
  Pieces: Ym,
  "Main menu": "القائمة الرئيسية",
  new: "جديد",
  "Account menu": "قائمة الحساب",
  "We couldn't load your account.": "تعذر تحميل حسابك.",
  "Try again": "إعادة المحاولة",
  "Loading your workspace…": "جارٍ تحميل مساحة عملك…",
  "We couldn't refresh your account.": "تعذر تحديث حسابك.",
  "The information below may be out of date.": "قد تكون المعلومات أدناه قديمة.",
  "Pair a device": "إقران جهاز",
  "A device asked to pair with your Dash account. Sign in to review and approve it.": "طلب جهاز الاقتران بحسابك في Dash. سجّل الدخول لمراجعة الطلب والموافقة عليه.",
  "Signing out…": "جارٍ تسجيل الخروج…",
  "Could not sign out. Please try again.": "تعذر تسجيل الخروج. حاول مرة أخرى.",
  "No passkey yet": "لا يوجد مفتاح مرور بعد",
  Settings: Gm,
  Staff: Km,
  "Sign out": "تسجيل الخروج",
  "Notifications enabled for this account on this browser.": "تم تفعيل الإشعارات لهذا الحساب في هذا المتصفح.",
  "Notifications disabled on this browser.": "تم إيقاف الإشعارات في هذا المتصفح.",
  Notifications: Qm,
  "Web Push is unavailable in this browser. Your inbox on the home page still has everything; on some phones, install Dash on the home screen first.": "خدمة Web Push غير متاحة في هذا المتصفح. لا يزال صندوق الوارد في الصفحة الرئيسية يحتوي على كل شيء. في بعض الهواتف يجب أولًا تثبيت Dash على الشاشة الرئيسية.",
  "Push delivery is not configured on this server. Your inbox still has everything.": "إشعارات الدفع غير مهيأة على هذا الخادم. لا يزال صندوق الوارد يحتوي على كل شيء.",
  "Get a notification on this browser when something arrives. Permission is asked only when you enable it; signing out turns it off.": "احصل على إشعار في هذا المتصفح عند وصول شيء جديد. لا يُطلب الإذن إلا عند التفعيل، وتسجيل الخروج يوقف الإشعارات.",
  "Enable notifications on this browser": "تفعيل الإشعارات في هذا المتصفح",
  "Disable notifications on this browser": "إيقاف الإشعارات في هذا المتصفح",
  "Delivery: {pending} pending, {accepted} accepted by the provider, {failed} stopped after failure.": "التسليم: {pending} قيد الانتظار، {accepted} قبلها المزوّد، {failed} توقفت بعد فشل.",
  "{n} canceled by re-enrollment.": "أُلغيت بسبب إعادة التسجيل: {n}.",
  "Accepted is not the same as seen.": "القبول لا يعني المشاهدة.",
  "Retries happen on activity, not while idle.": "تتم إعادة المحاولة عند وجود نشاط، لا في وقت الخمول.",
  "Registered browsers": "المتصفحات المسجلة",
  enabled: Pm,
  "provider unavailable": "المزوّد غير متاح",
  "Remove subscription": "إزالة الاشتراك",
  "This browser": "هذا المتصفح",
  "Key created. Pin its public key in your Rebekah instance (below).": "تم إنشاء المفتاح. ثبّت مفتاحه العام في مثيل Rebekah لديك (أدناه).",
  "This browser cannot make X25519 keys.": "لا يمكن لهذا المتصفح إنشاء مفاتيح X25519.",
  "Session history keys": "مفاتيح سجل الجلسات",
  Checking: Vm,
  "{n} active": "النشطة: {n}",
  None: Zm,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "يمكن لمثيل Rebekah أن يرسل إليك سجل جلساته مختومًا لأحد هذه المفاتيح. لا يستطيع فتحه إلا متصفح يملك المفتاح الخاص؛ يحفظ Dash النص المشفر ولا يمكنه قراءته.",
  added: Xm,
  "private key in this browser": "المفتاح الخاص في هذا المتصفح",
  "private key in another browser": "المفتاح الخاص في متصفح آخر",
  Fingerprint: Im,
  "Pin it in Rebekah:": "ثبّته في Rebekah:",
  "Revoke (deletes its sealed histories)": "إلغاء المفتاح (يحذف السجلات المختومة له)",
  "Key label": "اسم المفتاح",
  "Label, e.g. laptop": "الاسم، مثل: حاسوب محمول",
  "Create key in this browser": "إنشاء مفتاح في هذا المتصفح",
  "Choose an encrypted Pieces signing-key backup of at most 8 KiB.": "اختر نسخة احتياطية مشفرة لمفتاح توقيع Pieces لا يتجاوز حجمها 8 كيبيبايت.",
  "Choose an original encrypted Pieces signing-key backup. Plaintext, damaged and unsupported formats are refused.": "اختر نسخة احتياطية أصلية مشفرة لمفتاح توقيع Pieces. تُرفض الصيغ غير المشفرة والتالفة وغير المدعومة.",
  "Encrypted backup selected locally. Nothing uploaded or unlocked.": "تم اختيار النسخة المشفرة محليًا. لم يُرفع أي شيء ولم يُفتح.",
  "Encrypted backup download requested. In Pieces’ key workshop, restore this file with its separate passphrase. No signing consent was transferred.": "تم طلب تنزيل النسخة المشفرة. استعد هذا الملف في ورشة مفاتيح Pieces بعبارة المرور الخاصة به. لم تُنقل أي موافقة على التوقيع.",
  "Keystores · encrypted signing keys": "مخازن المفاتيح · مفاتيح توقيع مشفرة",
  "Not listed yet": "لم تُعرض بعد",
  "{n} stored": "المحفوظة: {n}",
  "None stored": "لا توجد نسخ محفوظة",
  "Encrypted Pieces signing-key backups": "نسخ احتياطية مشفرة لمفاتيح توقيع Pieces",
  ", kept in your RBQ repository so your devices can fetch them. Dash never sees the passphrase or unlocks a key.": "، محفوظة في مستودع RBQ الخاص بك لتتمكن أجهزتك من جلبها. لا يرى Dash عبارة المرور أبدًا ولا يفتح أي مفتاح.",
  "bytes · stored": "بايت · حُفظت",
  "Download encrypted backup for Pieces": "تنزيل النسخة المشفرة لاستخدامها في Pieces",
  "More keystores": "المزيد من مخازن المفاتيح",
  "Store a backup": "حفظ نسخة احتياطية",
  "Choose an encrypted Pieces backup": "اختر نسخة Pieces مشفرة",
  "I choose to upload this encrypted backup to my account’s append-only RBQ repository. Copies cannot be erased or recalled here.": "أختار رفع هذه النسخة المشفرة إلى مستودع RBQ في حسابي، وهو يقبل الإضافة فقط. لا يمكن هنا محو النسخ أو استرجاعها.",
  "Encrypted backup stored in RBQ. No key was unlocked and nothing was signed.": "حُفظت النسخة المشفرة في RBQ. لم يُفتح أي مفتاح ولم يُوقَّع أي شيء.",
  "Store encrypted backup": "حفظ النسخة المشفرة",
  "Plaintext keys and other formats are refused. Passing the format check is not proof of identity or of a working recovery.": "تُرفض المفاتيح غير المشفرة والصيغ الأخرى. اجتياز فحص الصيغة لا يثبت الهوية ولا أن الاستعادة تعمل.",
  "List my encrypted keystores": "عرض مخازن مفاتيحي المشفرة",
  "Open Pieces’ key workshop ↗": "فتح ورشة مفاتيح Pieces ↗",
  "Restore and sign in the workshop. Signing in, syncing, downloading or unlocking a key never grants signing consent.": "استعد ووقّع في الورشة. تسجيل الدخول أو المزامنة أو تنزيل المفتاح أو فتحه لا يمنح أبدًا موافقة على التوقيع.",
  Language: Fm,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "لا توجد في Dash نصوص بلغة {language} بعد، لذلك تُعرض بلغة {shown}.",
  "* No texts yet: another language is shown.": "* لا توجد نصوص بعد: تُعرض لغة أخرى.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "هذه النصوص مترجمة آليًا ولم تُراجع. إذا كان شيء ما غير واضح، فالنص الإنجليزي أو السويدي هو المعتمد.",
  "Checking…": "جارٍ التحقق…",
  "Expires soon": "تنتهي الصلاحية قريبًا",
  Active: Jm,
  "Not created": "لم يُنشأ",
  Expired: Wm,
  Revoked: ev,
  "Could not copy automatically. Select the URL and copy it.": "تعذر النسخ تلقائيًا. حدد عنوان URL وانسخه.",
  "Revoke your MCP credential? Every agent using it stops working at once.": "هل تريد إلغاء بيانات اعتماد MCP؟ سيتوقف فورًا كل وكيل يستخدمها.",
  "Agents (MCP)": "الوكلاء (MCP)",
  "Your MCP access": "وصول MCP الخاص بك",
  "One bearer credential lets an MCP client (an agent) read what you can read in Dash. Your current roles apply on every call.": "بيانات اعتماد واحدة تتيح لعميل MCP (وكيل) قراءة ما يمكنك قراءته في Dash. تُطبق أدوارك الحالية في كل استدعاء.",
  "Server URL": "عنوان URL للخادم",
  "Your MCP server URL": "عنوان URL لخادم MCP الخاص بك",
  "Click to copy your MCP URL": "انقر لنسخ عنوان MCP",
  "Copy MCP URL": "نسخ عنوان MCP",
  "URL copied": "تم نسخ العنوان",
  Reaches: nv,
  "your instances, Frog snapshots and permitted audit logs": "مثيلاتك ولقطات Frog وسجلات التدقيق المسموح بها",
  ", your private artifacts": "، ومخرجاتك الخاصة",
  ", your RBQ repository": "، ومستودع RBQ الخاص بك",
  "your personal handoffs, with the same token. Not a second credential.": "عمليات التسليم الشخصية، بالرمز المميز نفسه. ليست بيانات اعتماد ثانية.",
  Expires: tv,
  "Copy this now. It is shown only once.": "انسخ هذا الآن. يظهر مرة واحدة فقط.",
  "Put it in your MCP client’s configuration:": "ضعه في إعدادات عميل MCP:",
  Scopes: av,
  "(change them by rotating)": "(تتغير عند تجديد بيانات الاعتماد)",
  "Read my private artifacts, piece source and provenance": "قراءة مخرجاتي الخاصة ومصادر النصوص ومنشئها",
  "List, read and append to my private RBQ repository (never overwrite or delete)": "عرض محتويات مستودع RBQ الخاص بي وقراءتها والإضافة إليها (دون استبدال أو حذف أبدًا)",
  "For RBQ, ask the client to call": "لاستخدام RBQ، اطلب من العميل استدعاء",
  ", then use": "، ثم استخدام",
  "RBQ describe command": "أمر وصف RBQ",
  "Keep the token in an owner-only file.": "احفظ الرمز المميز في ملف لا يقرؤه إلا مالكه.",
  "Rotate MCP URL and credential": "تجديد عنوان MCP وبيانات الاعتماد",
  "Create MCP credential": "إنشاء بيانات اعتماد MCP",
  "Revoke MCP access": "إلغاء وصول MCP",
  "Never grants signing, key export, approval or publication. Rotating replaces the URL and token; the old ones stop at once.": "لا يمنح أبدًا التوقيع أو تصدير المفاتيح أو الموافقة أو النشر. يستبدل التجديد العنوان والرمز المميز، ويتوقف القديمان فورًا.",
  "Color theme": "سمة الألوان",
  "Explorer (navy and amber)": "Explorer (كحلي وكهرماني)",
  "see your repository’s description": "رؤية وصف مستودعك",
  "list objects": "عرض قائمة العناصر",
  "read objects": "قراءة العناصر",
  "add new objects (never change or delete)": "إضافة عناصر جديدة (دون تغيير أو حذف أبدًا)",
  "send this Rebekah instance’s views, receive its queued human decisions and report results": "إرسال طرق عرض مثيل Rebekah هذا، واستلام القرارات البشرية المنتظرة، والإبلاغ عن النتائج",
  "{n} hours": "{n} ساعة",
  "1 day": "يوم واحد",
  "{n} days": "{n} يومًا",
  "This pairing can no longer be approved: it expired, was cancelled, or was already approved.": "لم يعد ممكنًا الموافقة على هذا الاقتران: انتهت صلاحيته أو أُلغي أو تمت الموافقة عليه بالفعل.",
  "Passkey approval is not available on this Dash yet, so pairing cannot be approved. Nothing was approved.": "الموافقة بمفتاح المرور غير متاحة بعد في نسخة Dash هذه، لذا لا يمكن الموافقة على الاقتران. لم تتم الموافقة على أي شيء.",
  "Dash could not verify that passkey for your account. Nothing was approved.": "تعذر على Dash التحقق من مفتاح المرور هذا لحسابك. لم تتم الموافقة على أي شيء.",
  "Sign in again, then retry.": "سجّل الدخول مجددًا ثم أعد المحاولة.",
  "There is no such pairing request. Check the link the device showed.": "لا يوجد طلب اقتران كهذا. تحقق من الرابط الذي عرضه الجهاز.",
  "Loading the request…": "جارٍ تحميل الطلب…",
  "Back to Dash": "العودة إلى Dash",
  "asks for its own Rebekah connector credential.": "يطلب بيانات اعتماد خاصة به لموصل Rebekah.",
  "asks for its own credential to your private RBQ repository.": "يطلب بيانات اعتماد خاصة به لمستودع RBQ الخاص بك.",
  "Matching code": "رمز المطابقة",
  "If you approve, it may:": "إذا وافقت، فيمكنه:",
  For: iv,
  "Only for the existing instance you select below, never for object storage, instance creation, membership administration or MCP. Existing push credentials are not rotated.": "فقط للمثيل الحالي الذي تختاره أدناه، وليس أبدًا لتخزين العناصر أو إنشاء المثيلات أو إدارة العضوية أو MCP. لا تُجدد مفاتيح الإرسال الحالية.",
  "Only in your RBQ repository. Not your MCP link, artifacts or instances. Your repository is private to your account, not end-to-end encrypted.": "فقط في مستودع RBQ الخاص بك. لا يشمل رابط MCP أو مخرجاتك أو مثيلاتك. مستودعك خاص بحسابك، لكنه غير مشفر من طرف إلى طرف.",
  "You can revoke it any time under Keys & access → Devices.": "يمكنك إلغاؤه في أي وقت ضمن المفاتيح والوصول ← الأجهزة.",
  "Linked instance ID:": "معرّف المثيل المرتبط:",
  "Request expires": "تنتهي صلاحية الطلب",
  "Existing Rebekah instance": "مثيل Rebekah الحالي",
  "Select an instance you administer": "اختر مثيلًا تديره",
  "No eligible existing Rebekah instance. Ask an owner to grant connector access first.": "لا يوجد مثيل Rebekah مناسب. اطلب أولًا من أحد المالكين منح الوصول إلى الموصل.",
  "The device shows the same code,": "يعرض الجهاز الرمز نفسه،",
  ", and I started this pairing.": "، وأنا من بدأ هذا الاقتران.",
  "This browser cannot use passkeys, which approval requires.": "لا يمكن لهذا المتصفح استخدام مفاتيح المرور اللازمة للموافقة.",
  "Approval needs a passkey for your account. Add one under your account, then come back to this page.": "تتطلب الموافقة مفتاح مرور لحسابك. أضف مفتاحًا في حسابك ثم عد إلى هذه الصفحة.",
  "Waiting for your passkey…": "في انتظار مفتاح المرور…",
  "Approve with passkey": "الموافقة بمفتاح المرور",
  "Not mine, leave it": "ليس لي، اتركه",
  "If the codes differ, or you did not start this, do not approve. An unapproved request expires on its own.": "إذا اختلف الرمزان أو لم تكن أنت من بدأ هذا، فلا توافق. الطلب الذي لا يُوافق عليه تنتهي صلاحيته تلقائيًا.",
  "Approved. Waiting for the device to collect its credential…": "تمت الموافقة. في انتظار أن يستلم الجهاز بيانات اعتماده…",
  "Paired. The device has its credential; it is listed under Keys & access → Devices.": "تم الاقتران. لدى الجهاز بيانات اعتماده، وهو مدرج ضمن المفاتيح والوصول ← الأجهزة.",
  "The device cancelled this pairing.": "ألغى الجهاز هذا الاقتران.",
  "This pairing’s credential was revoked.": "أُلغيت بيانات اعتماد هذا الاقتران.",
  "This request expired. Start pairing again on the device.": "انتهت صلاحية هذا الطلب. ابدأ الاقتران من جديد على الجهاز.",
  "None paired": "لا توجد أجهزة مقترنة",
  "{n} active · {soon} expiring soon": "النشطة: {n} · تنتهي قريبًا: {soon}",
  "Revoke {device}? It stops syncing at once; your other devices keep working.": "هل تريد إلغاء {device}؟ ستتوقف مزامنته فورًا، وتستمر أجهزتك الأخرى في العمل.",
  "Devices (RBQ sync)": "الأجهزة (مزامنة RBQ)",
  "Paired devices": "الأجهزة المقترنة",
  "Each device you approve gets its own scoped credential: to your private RBQ repository, or as a Rebekah instance's connector. Revoking one stops only that device.": "يحصل كل جهاز توافق عليه على بيانات اعتماد محدودة خاصة به: لمستودع RBQ الخاص بك، أو كموصل لمثيل Rebekah. إلغاء واحدة يوقف ذلك الجهاز فقط.",
  "On the device you want to connect, choose one starting point.": "على الجهاز الذي تريد ربطه، اختر نقطة بداية واحدة.",
  "Browser, Chromebook or iPhone: open": "المتصفح أو Chromebook أو iPhone: افتح",
  ", then": "، ثم",
  "Android app: open": "تطبيق Android: افتح",
  "Linux terminal: run": "طرفية Linux: شغّل",
  "or schedule": "أو جدوِل",
  "It shows a code and a link to": "يعرض رمزًا ورابطًا إلى",
  "Open the link here, signed in.": "افتح الرابط هنا وأنت مسجل الدخول.",
  "Approve with your passkey only if both codes match. Return to the requesting device. In RebSync Files choose “I approved · finish pairing”.": "وافق بمفتاح المرور فقط إذا تطابق الرمزان. ثم عد إلى الجهاز الذي أرسل الطلب. في RebSync Files اختر “I approved · finish pairing”.",
  "Loading…": "جارٍ التحميل…",
  "No paired devices yet.": "لا توجد أجهزة مقترنة بعد.",
  paired: sv,
  revoked: ov,
  expires: rv,
  expired: lv,
  "Revoke {device}": "إلغاء {device}",
  Revoke: cv,
  "Hide {n} revoked or expired": "إخفاء الملغاة أو المنتهية ({n})",
  "Show {n} revoked or expired": "إظهار الملغاة أو المنتهية ({n})",
  Unknown: uv,
  "{n} of {total} left": "بقي {n} من {total}",
  "RAGBAZ recovery codes": "رموز استرداد RAGBAZ",
  'Each code signs in once at https://dash.ragbaz.cc: choose "Lost access? Use a recovery code".': 'يتيح كل رمز تسجيل الدخول مرة واحدة في https://dash.ragbaz.cc: اختر "فقدت الوصول؟ استخدم رمز استرداد".',
  "Anyone with a code and your address can take over the account. Keep this on paper or in a password manager.": "يمكن لأي شخص لديه رمز وعنوانك الاستيلاء على الحساب. احتفظ بهذا على ورق أو في مدير كلمات مرور.",
  "These codes do not open encrypted files.": "لا تفتح هذه الرموز الملفات المشفرة.",
  "Make new recovery codes? The ones you have now stop working.": "هل تريد إنشاء رموز استرداد جديدة؟ ستتوقف الرموز الحالية عن العمل.",
  "Copied. Paste it into your password manager.": "تم النسخ. الصقه في مدير كلمات المرور.",
  "Could not copy. Download the codes or write them down instead.": "تعذر النسخ. نزّل الرموز أو اكتبها.",
  "Ten one-time codes for when you lose your passkey, device, mailbox or password. With your address, one code signs you in so you can add a new passkey and change the address.": "عشرة رموز تُستخدم مرة واحدة إذا فقدت مفتاح المرور أو الجهاز أو البريد أو كلمة المرور. مع عنوانك، يسجل رمز واحد دخولك لتضيف مفتاح مرور جديدًا وتغيّر العنوان.",
  "Your new recovery codes": "رموز الاسترداد الجديدة",
  "Save these now. They are shown only once.": "احفظها الآن. تظهر مرة واحدة فقط.",
  "Keep them on paper or in a password manager, not only on this device. Anyone with a code and your address can take over the account.": "احتفظ بها على ورق أو في مدير كلمات مرور، لا على هذا الجهاز فقط. يمكن لأي شخص لديه رمز وعنوانك الاستيلاء على الحساب.",
  "ragbaz-recovery-codes.txt": "ragbaz-recovery-codes.txt",
  Download: dv,
  Copy: hv,
  "I have saved the codes": "لقد حفظت الرموز",
  Done: fv,
  Made: pv,
  "Make new codes": "إنشاء رموز جديدة",
  "Create recovery codes": "إنشاء رموز استرداد",
  "The codes do not open encrypted files, such as key backups and cases. Those need their own password or file code.": "لا تفتح الرموز الملفات المشفرة، مثل نسخ المفاتيح والقضايا. تحتاج تلك إلى كلمة مرورها أو رمز الملف الخاص بها.",
  "Remove your only passkey? You will then sign in by email link or recovery code.": "هل تريد إزالة مفتاح المرور الوحيد لديك؟ ستسجل الدخول بعدها برابط بريد إلكتروني أو برمز استرداد.",
  "Remove {passkey}? It stops working at once, also on ragbaz.cc.": "هل تريد إزالة {passkey}؟ سيتوقف عن العمل فورًا، وفي ragbaz.cc أيضًا.",
  "this passkey": "مفتاح المرور هذا",
  "Passkey removed.": "تمت إزالة مفتاح المرور.",
  "That passkey was already removed.": "كان مفتاح المرور هذا قد أُزيل من قبل.",
  "Your passkeys": "مفاتيح المرور الخاصة بك",
  "last used": "آخر استخدام",
  "never used": "لم يُستخدم قط",
  " · synced": " · تمت مزامنته",
  Remove: gv,
  "How Dash shows things to you. Keys, passkeys and devices are under": "كيف يعرض لك Dash الأشياء. تجد المفاتيح ومفاتيح المرور والأجهزة ضمن",
  "For sign-in, account pages and menus, in this browser. Account mail comes in English or Swedish. Other pages are in English for now, and Cases is in Swedish.": "لتسجيل الدخول وصفحات الحساب والقوائم في هذا المتصفح. تصل رسائل الحساب بالإنجليزية أو السويدية. الصفحات الأخرى بالإنجليزية حاليًا، وصفحة القضايا بالسويدية.",
  "Time zone": "المنطقة الزمنية",
  "Times are stored in UTC and shown in this zone, for this account on every device.": "تُحفظ الأوقات بتوقيت UTC وتُعرض بهذه المنطقة، لهذا الحساب على كل جهاز.",
  "Workspace view": "عرض مساحة العمل",
  "Times in": "الأوقات بتوقيت",
  "Check {email}. The link signs you in, or creates your account if you're new. It works once, for 15 minutes.": "تحقق من {email}. يسجل الرابط دخولك، أو ينشئ حسابك إن كنت جديدًا. يعمل مرة واحدة ولمدة 15 دقيقة.",
  "Cancelled, or there is no RAGBAZ passkey on this device.": "أُلغي الطلب، أو لا يوجد مفتاح مرور RAGBAZ على هذا الجهاز.",
  "Sign in or create an account": "تسجيل الدخول أو إنشاء حساب",
  "One form for both. It's the same account as on": "نموذج واحد للاثنين. إنه الحساب نفسه المستخدم في",
  Email: mv,
  "you@example.com": "you@example.com",
  "Continue with email": "المتابعة بالبريد الإلكتروني",
  "Sign in with a passkey": "تسجيل الدخول بمفتاح مرور",
  "Lost access? Use a recovery code": "فقدت الوصول؟ استخدم رمز استرداد",
  "Sign in with a recovery code": "تسجيل الدخول برمز استرداد",
  "Your account's email, even if you can't read its mail": "البريد الإلكتروني لحسابك، حتى إن لم تتمكن من قراءة رسائله",
  "Recovery code": "رمز الاسترداد",
  "Sign in with the code": "تسجيل الدخول بالرمز",
  "Display preferences saved in this browser. These do not change permissions or review decisions.": "تفضيلات عرض محفوظة في هذا المتصفح. لا تغيّر الأذونات ولا قرارات المراجعة.",
  "Open task and Change Set details": "فتح تفاصيل المهام ومجموعات التغييرات",
  "On this page (default)": "في هذه الصفحة (الافتراضي)",
  "In a dialog": "في مربع حوار",
  "In a new browser tab": "في علامة تبويب جديدة",
  "Enable Vim navigation": "تفعيل التنقل بأسلوب Vim",
  "Use h/j/k/l to move, 0/$ for first/last, / to search, r to refresh and ? for help. Text fields keep their normal keys.": "استخدم h/j/k/l للتنقل، و0/$ للأول/الأخير، و/ للبحث، وr للتحديث، و? للمساعدة. تحتفظ حقول النص بوظائف المفاتيح المعتادة.",
  "Audible navigation bell": "تنبيه صوتي للتنقل",
  "Play a quiet tone when navigation is unavailable. Visual feedback is always shown.": "تشغيل نغمة هادئة عندما يتعذر التنقل. يظهر التنبيه المرئي دائمًا.",
  "Passkeys are registered on ragbaz.cc and cannot be created or used from local dev. Add yours on https://dash.ragbaz.cc instead.": "تُسجَّل مفاتيح المرور في ragbaz.cc ولا يمكن إنشاؤها أو استخدامها في بيئة التطوير المحلية. أضف مفتاحك في https://dash.ragbaz.cc بدلًا من ذلك.",
  "Sign-in is unavailable right now. Try again in a moment.": "تسجيل الدخول غير متاح الآن. حاول بعد لحظات.",
  "Please sign in, then retry.": "سجّل الدخول ثم أعد المحاولة.",
  "For safety, sign in again, then retry.": "للأمان، سجّل الدخول مجددًا ثم أعد المحاولة.",
  "The request failed ({status}). Please try again.": "فشل الطلب ({status}). حاول مرة أخرى.",
  "Cancelled.": "أُلغي.",
  "This device already has a passkey for your account.": "يوجد على هذا الجهاز بالفعل مفتاح مرور لحسابك.",
  "The request was cancelled. Please try again.": "أُلغي الطلب. حاول مرة أخرى.",
  "You're offline. Reconnect and try again.": "أنت غير متصل بالإنترنت. أعد الاتصال وحاول مرة أخرى.",
  "Couldn't reach Dash. Check your connection and try again.": "تعذر الوصول إلى Dash. تحقق من اتصالك وحاول مرة أخرى.",
  "Something went wrong. Please try again.": "حدث خطأ ما. حاول مرة أخرى.",
  "Related tools in Dash": "أدوات ذات صلة في داش",
  "In Dash": "في داش",
  " (opens a new tab)": " (يفتح علامة تبويب جديدة)",
  "Find a tool": "ابحث عن أداة",
  "Contract, key, evidence, mallar…": "عقد، مفتاح، أدلة، mallar…",
  "No matches. Clear the search to see all tools.": "لا توجد نتائج. امسح البحث لعرض كل الأدوات.",
  "Filled templates": "النماذج المعبأة",
  "Shared cases": "القضايا المشتركة",
  "Tools found · {n}": "الأدوات المطابقة · {n}",
  "Use a passphrase of at least {n} characters.": "استخدم عبارة مرور من {n} حرفًا على الأقل.",
  "Key created and its backup file downloaded. Keep the file and passphrase apart; import them in another browser to open the same histories there.": "تم إنشاء المفتاح وتنزيل ملف نسخته الاحتياطية. احفظ الملف وعبارة المرور منفصلين، واستوردهما في متصفح آخر لفتح السجلات نفسها هناك.",
  "That is not a key backup file.": "هذا ليس ملف نسخة احتياطية لمفتاح.",
  "Key imported. This browser can now open histories sealed to it.": "تم استيراد المفتاح. يمكن لهذا المتصفح الآن فتح السجلات المختومة به.",
  "Key imported, but Dash has no active key with this fingerprint (revoked or another account): no histories will arrive for it.": "تم استيراد المفتاح، لكن Dash لا يملك مفتاحًا نشطًا بهذه البصمة (ملغى أو لحساب آخر): لن تصل إليه أي سجلات.",
  "Pin all of them in one Rebekah instance, so any of these browsers can open its history:": "ثبّتها كلها في مثيل Rebekah واحد، ليتمكن أي من هذه المتصفحات من فتح سجله:",
  "Backup passphrase": "عبارة مرور النسخة الاحتياطية",
  "Passphrase, at least {n} characters": "عبارة المرور، {n} حرفًا على الأقل",
  "Create key with a backup file": "أنشئ مفتاحًا مع ملف نسخة احتياطية",
  "Import key from a backup file": "استورد مفتاحًا من ملف نسخة احتياطية",
  "Use several keys (one per browser), all pinned in Rebekah, or create a key with a backup file and import it in another browser. A key created without a backup cannot be exported: clearing this browser’s site data loses it.": "استخدم عدة مفاتيح (مفتاح لكل متصفح) مثبتة كلها في Rebekah، أو أنشئ مفتاحًا مع ملف نسخة احتياطية واستورده في متصفح آخر. لا يمكن تصدير مفتاح أُنشئ دون نسخة احتياطية: مسح بيانات موقع هذا المتصفح يفقده.",
  "Term help": "مساعدة المصطلحات",
  Off: vv,
  Tooltips: yv,
  "Rich (tooltips and descriptions)": "غني (تلميحات وأوصاف)",
  "How much the workspace explains its own terms, in this browser. Rich adds hover definitions and short descriptions; Tooltips keeps only the hover definitions; Off shows neither.": "مقدار ما تشرحه مساحة العمل من مصطلحاتها الخاصة، في هذا المتصفح. «غني» يضيف تعريفات عند التحويم وأوصافًا قصيرة؛ «تلميحات» يُبقي تعريفات التحويم فقط؛ «إيقاف» لا يُظهر أيًا منها.",
  Glossary: bv,
  System: kv,
  Light: xv,
  Dark: wv,
  "Check the skin — a name and valid colours are needed.": "تحقق من المظهر — يلزم اسم وألوان صالحة.",
  "That is not a valid skin.": "هذا ليس مظهرًا صالحًا.",
  "Share link copied.": "تم نسخ رابط المشاركة.",
  "Your skins": "مظاهرك",
  "Background texture": "نسيج الخلفية",
  "A shared skin": "مظهر مُشارَك",
  "is in this link.": "موجود في هذا الرابط.",
  "Add it": "أضِفه",
  Dismiss: Sv,
  "No custom skins yet. Build one, or import a shared skin.": "لا توجد مظاهر مخصصة بعد. أنشئ واحدًا أو استورد مظهرًا مُشارَكًا.",
  Edit: jv,
  "Share link": "رابط المشاركة",
  "New skin": "مظهر جديد",
  "Import file…": "استيراد ملف…",
  "Or paste a share link": "أو الصِق رابط مشاركة",
  Import: Cv,
  Accent: zv,
  Background: Av,
  Surface: Tv,
  Text: Nv,
  Border: Rv,
  Muted: Ev,
  "Skin editor": "محرّر المظاهر",
  Name: Dv,
  Base: _v,
  Texture: Mv,
  Intensity: Ov,
  Preview: Bv,
  "Save skin": "حفظ المظهر",
  "Encoded into the share link and file; nothing is uploaded.": "يُشفَّر في رابط المشاركة والملف؛ لا يُرفع أي شيء.",
  chars: Uv,
  'This browser allows notifications, but its push service refused to subscribe. In Brave, turn on "Use Google services for push messaging" under Settings → Privacy and security, then try again.': "يسمح هذا المتصفح بالإشعارات، لكن خدمة الدفع الخاصة به رفضت الاشتراك. في Brave، فعّل «استخدام خدمات Google لرسائل الدفع» ضمن الإعدادات ← الخصوصية والأمان، ثم أعد المحاولة.",
  "On: this browser gets notifications for this account.": "مفعّل: يتلقى هذا المتصفح إشعارات هذا الحساب.",
  "Allowed, but not connected to this account yet.": "مسموح، لكنه غير مرتبط بهذا الحساب بعد.",
  "Off in this browser.": "متوقف في هذا المتصفح.",
  "Blocked in this browser. Allow notifications for this site in the browser's site settings, then reload.": "محظور في هذا المتصفح. اسمح بالإشعارات لهذا الموقع من إعدادات الموقع في المتصفح، ثم أعد التحميل.",
  "Preferred presentation": "العرض المفضل"
}, vA = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Accent: zv,
  Account: Rm,
  Active: Jm,
  Address: Em,
  Agents: Dm,
  Background: Av,
  Base: _v,
  Border: Rv,
  Cancel: Bm,
  Cases: Hm,
  Checking: Vm,
  Confirmed: Om,
  Copy: hv,
  Dark: wv,
  Devices: _m,
  Dismiss: Sv,
  Done: fv,
  Download: dv,
  Edit: jv,
  Email: mv,
  Expired: Wm,
  Expires: tv,
  Fingerprint: Im,
  For: iv,
  Glossary: bv,
  Handoffs: qm,
  History: $m,
  Home: Um,
  Import: Cv,
  Instances: Lm,
  Intensity: Ov,
  Language: Fm,
  Light: xv,
  Made: pv,
  Muted: Ev,
  Name: Dv,
  None: Zm,
  Notifications: Qm,
  Off: vv,
  Pieces: Ym,
  Preview: Bv,
  Reaches: nv,
  Remove: gv,
  Revoke: cv,
  Revoked: ev,
  Scopes: av,
  Settings: Gm,
  Staff: Km,
  Surface: Tv,
  System: kv,
  Text: Nv,
  Texture: Mv,
  Tooltips: yv,
  Unknown: uv,
  Workspace: Nm,
  added: Xm,
  chars: Uv,
  connected: Mm,
  default: mA,
  enabled: Pm,
  expired: lv,
  expires: rv,
  paired: sv,
  revoked: ov
}, Symbol.toStringTag, { value: "Module" })), Lv = "Arbeitsbereich", qv = "Konto", Hv = "Adresse", $v = "Agenten", Yv = "Geräte", Gv = "verbunden", Kv = "Bestätigt", Qv = "Abbrechen", Pv = "Startseite", Vv = "Instanzen", Zv = "Übergaben", Xv = "Fälle", Iv = "Verlauf", Fv = "Pieces", Jv = "Einstellungen", Wv = "Personal", ey = "Benachrichtigungen", ny = "aktiviert", ty = "Wird geprüft", ay = "Keine", iy = "hinzugefügt", sy = "Fingerabdruck", oy = "Sprache", ry = "Aktiv", ly = "Abgelaufen", cy = "Widerrufen", uy = "Zugriff auf", dy = "Läuft ab", hy = "Berechtigungen", fy = "Für", py = "gekoppelt", gy = "widerrufen", my = "läuft ab", vy = "abgelaufen", yy = "Widerrufen", by = "Unbekannt", ky = "Herunterladen", xy = "Kopieren", wy = "Fertig", Sy = "Erstellt", jy = "Entfernen", Cy = "E-Mail", zy = "Aus", Ay = "Tooltips", Ty = "Glossar", Ny = "System", Ry = "Hell", Ey = "Dunkel", Dy = "Verwerfen", _y = "Bearbeiten", My = "Importieren", Oy = "Akzent", By = "Hintergrund", Uy = "Oberfläche", Ly = "Text", qy = "Rahmen", Hy = "Gedämpft", $y = "Name", Yy = "Basis", Gy = "Muster", Ky = "Stärke", Qy = "Vorschau", Py = "Zeichen", yA = {
  Workspace: Lv,
  Account: qv,
  "Keys & access": "Schlüssel und Zugriff",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "Alles, was in deinem Namen handeln kann, an einem Ort. Codes und Tokens werden beim Ausstellen einmal angezeigt und nur als Hash gespeichert. Änderungen in Dash stehen in deinem Aktivitätsprotokoll.",
  "On this page": "Auf dieser Seite",
  "Sign-in": "Anmeldung",
  "Recovery codes": "Wiederherstellungscodes",
  Address: Hv,
  Agents: $v,
  Devices: Yv,
  "Instance connections": "Instanzverbindungen",
  "Signing-key backups": "Sicherungen von Signaturschlüsseln",
  "Session history": "Sitzungsverlauf",
  "You're back in. Secure your account now": "Du hast wieder Zugriff. Sichere jetzt dein Konto",
  "You signed in with a recovery code, and every other browser was signed out. For 15 minutes you can make these changes without a passkey:": "Du hast dich mit einem Wiederherstellungscode angemeldet, und alle anderen Browser wurden abgemeldet. 15 Minuten lang kannst du diese Änderungen ohne Passkey vornehmen:",
  "Add a passkey": "Passkey hinzufügen",
  "on this device, and remove the one on a device you lost.": "auf diesem Gerät, und den Passkey eines verlorenen Geräts entfernen.",
  "Change the address": "Adresse ändern",
  "if you can no longer read its mail.": "wenn du ihre E-Mails nicht mehr lesen kannst.",
  "Make new recovery codes": "Neue Wiederherstellungscodes erstellen",
  "if few are left or someone may have seen them.": "wenn nur noch wenige übrig sind oder jemand sie gesehen haben könnte.",
  "Follow your device's prompt…": "Folge den Anweisungen deines Geräts…",
  "Sending…": "Wird gesendet…",
  "Check {email}. Open the link in this browser, then make the change within 15 minutes.": "Sieh in {email} nach. Öffne den Link in diesem Browser und nimm die Änderung innerhalb von 15 Minuten vor.",
  "Sign-in and passkeys": "Anmeldung und Passkeys",
  "No passkey": "Kein Passkey",
  "Your passkeys belong to your ragbaz.cc account and work here and on ragbaz.cc. Approving decisions, pairing devices and changing keys need one.": "Deine Passkeys gehören zu deinem ragbaz.cc-Konto und funktionieren hier und auf ragbaz.cc. Um Entscheidungen zu genehmigen, Geräte zu koppeln und Schlüssel zu ändern, brauchst du einen.",
  "{n} registered.": "Registriert: {n}.",
  "None yet. Add one so you can approve and confirm changes.": "Noch keiner. Füge einen hinzu, damit du Änderungen genehmigen und bestätigen kannst.",
  "This session": "Diese Sitzung",
  "Recently confirmed: changes to keys and roles go through now.": "Kürzlich bestätigt: Änderungen an Schlüsseln und Rollen werden jetzt ausgeführt.",
  "Not recently confirmed: changes to keys and roles ask for your passkey first.": "Nicht kürzlich bestätigt: Änderungen an Schlüsseln und Rollen fragen zuerst nach deinem Passkey.",
  "Not recently confirmed: sign in again, by an emailed link or a recovery code, before you change keys or add a passkey.": "Nicht kürzlich bestätigt: Melde dich mit einem E-Mail-Link oder einem Wiederherstellungscode erneut an, bevor du Schlüssel änderst oder einen Passkey hinzufügst.",
  "Passkey added.": "Passkey hinzugefügt.",
  "Add another passkey": "Weiteren Passkey hinzufügen",
  "Confirmed.": "Bestätigt.",
  "Confirm it’s me now": "Jetzt bestätigen, dass ich es bin",
  "This browser cannot use passkeys.": "Dieser Browser kann keine Passkeys verwenden.",
  "Email me a sign-in link": "Anmeldelink per E-Mail senden",
  "None to manage": "Keine zu verwalten",
  "{n} connected": "Verbunden: {n}",
  "{n} not connected": "Nicht verbunden: {n}",
  "How an instance reaches Dash: a gateway token Dash uses to pull, and a push key the instance uses to send updates and collect decisions. Each lives with its instance.": "So erreicht eine Instanz Dash: ein Gateway-Token, mit dem Dash Daten abruft, und ein Push-Schlüssel, mit dem die Instanz Aktualisierungen sendet und Entscheidungen abholt. Beide gehören jeweils zu ihrer Instanz.",
  connected: Gv,
  "not connected": "nicht verbunden",
  "Manage connection": "Verbindung verwalten",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "Du besitzt oder verwaltest keine Instanz. Besitzer und Administratoren verwalten ihre Verbindung.",
  "Check your new address for a confirmation link.": "In deiner neuen Adresse findest du einen Bestätigungslink.",
  "Sign-in address": "Anmeldeadresse",
  "Sign-in e-mail address": "E-Mail-Adresse für die Anmeldung",
  Confirmed: Kv,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "Bei deinem ragbaz.cc-Konto, das Dash und Pieces verwenden, meldest du dich über Links an diese Adresse an. Eine neue Adresse gilt, sobald sie per Link bestätigt ist, und die alte wird benachrichtigt.",
  "New address": "Neue Adresse",
  "Send confirmation link": "Bestätigungslink senden",
  Cancel: Qv,
  "Change address": "Adresse ändern",
  Home: Pv,
  Instances: Vv,
  "Fleet CI & artifacts": "CI und Artefakte",
  Handoffs: Zv,
  Cases: Xv,
  History: Iv,
  Pieces: Fv,
  "Main menu": "Hauptmenü",
  new: "neu",
  "Account menu": "Kontomenü",
  "We couldn't load your account.": "Dein Konto konnte nicht geladen werden.",
  "Try again": "Erneut versuchen",
  "Loading your workspace…": "Dein Arbeitsbereich wird geladen…",
  "We couldn't refresh your account.": "Dein Konto konnte nicht aktualisiert werden.",
  "The information below may be out of date.": "Die folgenden Angaben sind möglicherweise veraltet.",
  "Pair a device": "Gerät koppeln",
  "A device asked to pair with your Dash account. Sign in to review and approve it.": "Ein Gerät möchte sich mit deinem Dash-Konto koppeln. Melde dich an, um die Anfrage zu prüfen und zu genehmigen.",
  "Signing out…": "Abmeldung läuft…",
  "Could not sign out. Please try again.": "Abmelden nicht möglich. Bitte versuche es erneut.",
  "No passkey yet": "Noch kein Passkey",
  Settings: Jv,
  Staff: Wv,
  "Sign out": "Abmelden",
  "Notifications enabled for this account on this browser.": "Benachrichtigungen für dieses Konto sind in diesem Browser aktiviert.",
  "Notifications disabled on this browser.": "Benachrichtigungen sind in diesem Browser deaktiviert.",
  Notifications: ey,
  "Web Push is unavailable in this browser. Your inbox on the home page still has everything; on some phones, install Dash on the home screen first.": "Web Push ist in diesem Browser nicht verfügbar. Dein Posteingang auf der Startseite enthält trotzdem alles. Auf manchen Telefonen musst du Dash zuerst auf dem Startbildschirm installieren.",
  "Push delivery is not configured on this server. Your inbox still has everything.": "Push-Benachrichtigungen sind auf diesem Server nicht eingerichtet. Dein Posteingang enthält trotzdem alles.",
  "Get a notification on this browser when something arrives. Permission is asked only when you enable it; signing out turns it off.": "Erhalte in diesem Browser eine Benachrichtigung, wenn etwas eingeht. Die Berechtigung wird erst beim Aktivieren angefragt. Beim Abmelden wird die Funktion ausgeschaltet.",
  "Enable notifications on this browser": "Benachrichtigungen in diesem Browser aktivieren",
  "Disable notifications on this browser": "Benachrichtigungen in diesem Browser deaktivieren",
  "Delivery: {pending} pending, {accepted} accepted by the provider, {failed} stopped after failure.": "Zustellung: {pending} ausstehend, {accepted} vom Anbieter angenommen, {failed} nach Fehler gestoppt.",
  "{n} canceled by re-enrollment.": "Durch Neuregistrierung abgebrochen: {n}.",
  "Accepted is not the same as seen.": "Angenommen bedeutet nicht gesehen.",
  "Retries happen on activity, not while idle.": "Neue Versuche erfolgen bei Aktivität, nicht im Leerlauf.",
  "Registered browsers": "Registrierte Browser",
  enabled: ny,
  "provider unavailable": "Anbieter nicht verfügbar",
  "Remove subscription": "Abonnement entfernen",
  "This browser": "Dieser Browser",
  "Key created. Pin its public key in your Rebekah instance (below).": "Schlüssel erstellt. Hinterlege seinen öffentlichen Schlüssel in deiner Rebekah-Instanz (siehe unten).",
  "This browser cannot make X25519 keys.": "Dieser Browser kann keine X25519-Schlüssel erstellen.",
  "Session history keys": "Schlüssel für den Sitzungsverlauf",
  Checking: ty,
  "{n} active": "Aktiv: {n}",
  None: ay,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Eine Rebekah-Instanz kann dir ihren Sitzungsverlauf senden, versiegelt für einen dieser Schlüssel. Nur ein Browser mit dem privaten Schlüssel kann ihn öffnen. Dash speichert den verschlüsselten Text und kann ihn nicht lesen.",
  added: iy,
  "private key in this browser": "privater Schlüssel in diesem Browser",
  "private key in another browser": "privater Schlüssel in einem anderen Browser",
  Fingerprint: sy,
  "Pin it in Rebekah:": "In Rebekah hinterlegen:",
  "Revoke (deletes its sealed histories)": "Widerrufen (löscht die dafür versiegelten Verläufe)",
  "Key label": "Name des Schlüssels",
  "Label, e.g. laptop": "Name, z. B. Laptop",
  "Create key in this browser": "Schlüssel in diesem Browser erstellen",
  "Choose an encrypted Pieces signing-key backup of at most 8 KiB.": "Wähle eine verschlüsselte Sicherung eines Pieces-Signaturschlüssels mit höchstens 8 KiB.",
  "Choose an original encrypted Pieces signing-key backup. Plaintext, damaged and unsupported formats are refused.": "Wähle eine originale verschlüsselte Sicherung eines Pieces-Signaturschlüssels. Unverschlüsselte, beschädigte und nicht unterstützte Formate werden abgelehnt.",
  "Encrypted backup selected locally. Nothing uploaded or unlocked.": "Verschlüsselte Sicherung lokal ausgewählt. Nichts wurde hochgeladen oder entsperrt.",
  "Encrypted backup download requested. In Pieces’ key workshop, restore this file with its separate passphrase. No signing consent was transferred.": "Download der verschlüsselten Sicherung angefordert. Stelle die Datei in der Schlüsselwerkstatt von Pieces mit ihrer eigenen Passphrase wieder her. Es wurde keine Zustimmung zum Signieren übertragen.",
  "Keystores · encrypted signing keys": "Schlüsselspeicher · verschlüsselte Signaturschlüssel",
  "Not listed yet": "Noch nicht abgerufen",
  "{n} stored": "Gespeichert: {n}",
  "None stored": "Keine gespeichert",
  "Encrypted Pieces signing-key backups": "Verschlüsselte Sicherungen von Pieces-Signaturschlüsseln",
  ", kept in your RBQ repository so your devices can fetch them. Dash never sees the passphrase or unlocks a key.": ", in deinem RBQ-Repository aufbewahrt, damit deine Geräte sie abrufen können. Dash sieht nie die Passphrase und entsperrt keinen Schlüssel.",
  "bytes · stored": "Byte · gespeichert",
  "Download encrypted backup for Pieces": "Verschlüsselte Sicherung für Pieces herunterladen",
  "More keystores": "Weitere Schlüsselspeicher",
  "Store a backup": "Sicherung speichern",
  "Choose an encrypted Pieces backup": "Verschlüsselte Pieces-Sicherung wählen",
  "I choose to upload this encrypted backup to my account’s append-only RBQ repository. Copies cannot be erased or recalled here.": "Ich möchte diese verschlüsselte Sicherung in das RBQ-Repository meines Kontos hochladen, dem nur hinzugefügt werden kann. Kopien können hier weder gelöscht noch zurückgerufen werden.",
  "Encrypted backup stored in RBQ. No key was unlocked and nothing was signed.": "Verschlüsselte Sicherung in RBQ gespeichert. Kein Schlüssel wurde entsperrt und nichts wurde signiert.",
  "Store encrypted backup": "Verschlüsselte Sicherung speichern",
  "Plaintext keys and other formats are refused. Passing the format check is not proof of identity or of a working recovery.": "Unverschlüsselte Schlüssel und andere Formate werden abgelehnt. Die bestandene Formatprüfung beweist weder die Identität noch eine funktionierende Wiederherstellung.",
  "List my encrypted keystores": "Meine verschlüsselten Schlüsselspeicher anzeigen",
  "Open Pieces’ key workshop ↗": "Schlüsselwerkstatt von Pieces öffnen ↗",
  "Restore and sign in the workshop. Signing in, syncing, downloading or unlocking a key never grants signing consent.": "Wiederherstellen und signieren kannst du in der Werkstatt. Anmelden, Synchronisieren, Herunterladen oder Entsperren eines Schlüssels gilt nie als Zustimmung zum Signieren.",
  Language: oy,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "Dash hat noch keine Texte auf {language}, deshalb werden sie auf {shown} angezeigt.",
  "* No texts yet: another language is shown.": "* Noch keine Texte: Es wird eine andere Sprache angezeigt.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "Diese Texte sind maschinell übersetzt und nicht geprüft. Wenn etwas unklar ist, gilt der englische oder schwedische Text.",
  "Checking…": "Wird geprüft…",
  "Expires soon": "Läuft bald ab",
  Active: ry,
  "Not created": "Nicht erstellt",
  Expired: ly,
  Revoked: cy,
  "Could not copy automatically. Select the URL and copy it.": "Automatisches Kopieren nicht möglich. Markiere die URL und kopiere sie.",
  "Revoke your MCP credential? Every agent using it stops working at once.": "MCP-Zugangsdaten widerrufen? Alle Agenten, die sie verwenden, funktionieren sofort nicht mehr.",
  "Agents (MCP)": "Agenten (MCP)",
  "Your MCP access": "Dein MCP-Zugriff",
  "One bearer credential lets an MCP client (an agent) read what you can read in Dash. Your current roles apply on every call.": "Mit einem einzigen Satz Zugangsdaten kann ein MCP-Client (ein Agent) lesen, was du in Dash lesen kannst. Bei jedem Aufruf gelten deine aktuellen Rollen.",
  "Server URL": "Server-URL",
  "Your MCP server URL": "URL deines MCP-Servers",
  "Click to copy your MCP URL": "Klicken, um deine MCP-URL zu kopieren",
  "Copy MCP URL": "MCP-URL kopieren",
  "URL copied": "URL kopiert",
  Reaches: uy,
  "your instances, Frog snapshots and permitted audit logs": "deine Instanzen, Frog-Momentaufnahmen und erlaubte Prüfprotokolle",
  ", your private artifacts": ", deine privaten Artefakte",
  ", your RBQ repository": ", dein RBQ-Repository",
  "your personal handoffs, with the same token. Not a second credential.": "deine persönlichen Übergaben, mit demselben Token. Keine zweiten Zugangsdaten.",
  Expires: dy,
  "Copy this now. It is shown only once.": "Kopiere das jetzt. Es wird nur einmal angezeigt.",
  "Put it in your MCP client’s configuration:": "Trage es in die Konfiguration deines MCP-Clients ein:",
  Scopes: hy,
  "(change them by rotating)": "(durch Erneuern der Zugangsdaten änderbar)",
  "Read my private artifacts, piece source and provenance": "Meine privaten Artefakte, Textquellen und Herkunftsangaben lesen",
  "List, read and append to my private RBQ repository (never overwrite or delete)": "In meinem privaten RBQ-Repository auflisten, lesen und hinzufügen (nie überschreiben oder löschen)",
  "For RBQ, ask the client to call": "Für RBQ: Bitte den Client, dies aufzurufen:",
  ", then use": ", danach dies:",
  "RBQ describe command": "RBQ-Beschreibungsbefehl",
  "Keep the token in an owner-only file.": "Bewahre das Token in einer Datei auf, die nur ihr Besitzer lesen kann.",
  "Rotate MCP URL and credential": "MCP-URL und Zugangsdaten erneuern",
  "Create MCP credential": "MCP-Zugangsdaten erstellen",
  "Revoke MCP access": "MCP-Zugriff widerrufen",
  "Never grants signing, key export, approval or publication. Rotating replaces the URL and token; the old ones stop at once.": "Erlaubt nie Signieren, Schlüsselexport, Genehmigen oder Veröffentlichen. Beim Erneuern werden URL und Token ersetzt. Die alten funktionieren sofort nicht mehr.",
  "Color theme": "Farbschema",
  "Explorer (navy and amber)": "Explorer (Marineblau und Bernstein)",
  "see your repository’s description": "die Beschreibung deines Repositorys sehen",
  "list objects": "Objekte auflisten",
  "read objects": "Objekte lesen",
  "add new objects (never change or delete)": "neue Objekte hinzufügen (nie ändern oder löschen)",
  "send this Rebekah instance’s views, receive its queued human decisions and report results": "die Ansichten dieser Rebekah-Instanz senden, ihre wartenden menschlichen Entscheidungen empfangen und Ergebnisse melden",
  "{n} hours": "{n} Stunden",
  "1 day": "1 Tag",
  "{n} days": "{n} Tage",
  "This pairing can no longer be approved: it expired, was cancelled, or was already approved.": "Diese Kopplung kann nicht mehr genehmigt werden: Sie ist abgelaufen, wurde abgebrochen oder bereits genehmigt.",
  "Passkey approval is not available on this Dash yet, so pairing cannot be approved. Nothing was approved.": "Die Genehmigung per Passkey ist in diesem Dash noch nicht verfügbar, daher kann die Kopplung nicht genehmigt werden. Nichts wurde genehmigt.",
  "Dash could not verify that passkey for your account. Nothing was approved.": "Dash konnte diesen Passkey für dein Konto nicht prüfen. Nichts wurde genehmigt.",
  "Sign in again, then retry.": "Melde dich erneut an und versuche es dann noch einmal.",
  "There is no such pairing request. Check the link the device showed.": "Es gibt keine solche Kopplungsanfrage. Prüfe den Link, den das Gerät angezeigt hat.",
  "Loading the request…": "Anfrage wird geladen…",
  "Back to Dash": "Zurück zu Dash",
  "asks for its own Rebekah connector credential.": "bittet um eigene Zugangsdaten für den Rebekah-Connector.",
  "asks for its own credential to your private RBQ repository.": "bittet um eigene Zugangsdaten für dein privates RBQ-Repository.",
  "Matching code": "Vergleichscode",
  "If you approve, it may:": "Wenn du zustimmst, darf es:",
  For: fy,
  "Only for the existing instance you select below, never for object storage, instance creation, membership administration or MCP. Existing push credentials are not rotated.": "Nur für die vorhandene Instanz, die du unten auswählst, nie für Objektspeicher, das Erstellen von Instanzen, die Mitgliederverwaltung oder MCP. Vorhandene Push-Schlüssel werden nicht erneuert.",
  "Only in your RBQ repository. Not your MCP link, artifacts or instances. Your repository is private to your account, not end-to-end encrypted.": "Nur in deinem RBQ-Repository. Nicht dein MCP-Link, deine Artefakte oder Instanzen. Dein Repository ist privat für dein Konto, aber nicht Ende-zu-Ende-verschlüsselt.",
  "You can revoke it any time under Keys & access → Devices.": "Du kannst es jederzeit unter Schlüssel und Zugriff → Geräte widerrufen.",
  "Linked instance ID:": "ID der verknüpften Instanz:",
  "Request expires": "Anfrage läuft ab",
  "Existing Rebekah instance": "Vorhandene Rebekah-Instanz",
  "Select an instance you administer": "Wähle eine Instanz, die du verwaltest",
  "No eligible existing Rebekah instance. Ask an owner to grant connector access first.": "Keine geeignete Rebekah-Instanz vorhanden. Bitte zuerst einen Besitzer um Connector-Zugriff.",
  "The device shows the same code,": "Das Gerät zeigt denselben Code,",
  ", and I started this pairing.": ", und ich habe diese Kopplung gestartet.",
  "This browser cannot use passkeys, which approval requires.": "Dieser Browser kann keine Passkeys verwenden, die für die Genehmigung nötig sind.",
  "Approval needs a passkey for your account. Add one under your account, then come back to this page.": "Für die Genehmigung brauchst du einen Passkey für dein Konto. Füge ihn in deinem Konto hinzu und komm dann auf diese Seite zurück.",
  "Waiting for your passkey…": "Warten auf deinen Passkey…",
  "Approve with passkey": "Mit Passkey genehmigen",
  "Not mine, leave it": "Nicht meins, so lassen",
  "If the codes differ, or you did not start this, do not approve. An unapproved request expires on its own.": "Wenn die Codes abweichen oder du das nicht gestartet hast, genehmige es nicht. Eine nicht genehmigte Anfrage läuft von selbst ab.",
  "Approved. Waiting for the device to collect its credential…": "Genehmigt. Warten, bis das Gerät seine Zugangsdaten abholt…",
  "Paired. The device has its credential; it is listed under Keys & access → Devices.": "Gekoppelt. Das Gerät hat seine Zugangsdaten und steht unter Schlüssel und Zugriff → Geräte.",
  "The device cancelled this pairing.": "Das Gerät hat diese Kopplung abgebrochen.",
  "This pairing’s credential was revoked.": "Die Zugangsdaten dieser Kopplung wurden widerrufen.",
  "This request expired. Start pairing again on the device.": "Diese Anfrage ist abgelaufen. Starte die Kopplung auf dem Gerät erneut.",
  "None paired": "Keine gekoppelt",
  "{n} active · {soon} expiring soon": "Aktiv: {n} · bald ablaufend: {soon}",
  "Revoke {device}? It stops syncing at once; your other devices keep working.": "{device} widerrufen? Die Synchronisierung endet sofort. Deine anderen Geräte funktionieren weiter.",
  "Devices (RBQ sync)": "Geräte (RBQ-Synchronisierung)",
  "Paired devices": "Gekoppelte Geräte",
  "Each device you approve gets its own scoped credential: to your private RBQ repository, or as a Rebekah instance's connector. Revoking one stops only that device.": "Jedes genehmigte Gerät erhält eigene, begrenzte Zugangsdaten: für dein privates RBQ-Repository oder als Connector einer Rebekah-Instanz. Ein Widerruf stoppt nur dieses eine Gerät.",
  "On the device you want to connect, choose one starting point.": "Wähle auf dem Gerät, das du verbinden möchtest, einen Startpunkt.",
  "Browser, Chromebook or iPhone: open": "Browser, Chromebook oder iPhone: öffne",
  ", then": ", dann",
  "Android app: open": "Android-App: öffne",
  "Linux terminal: run": "Linux-Terminal: führe aus",
  "or schedule": "oder plane",
  "It shows a code and a link to": "Es zeigt einen Code und einen Link zu",
  "Open the link here, signed in.": "Öffne den Link hier, während du angemeldet bist.",
  "Approve with your passkey only if both codes match. Return to the requesting device. In RebSync Files choose “I approved · finish pairing”.": "Genehmige nur mit deinem Passkey, wenn beide Codes übereinstimmen. Kehre zum anfragenden Gerät zurück. Wähle in RebSync Files „I approved · finish pairing“.",
  "Loading…": "Wird geladen…",
  "No paired devices yet.": "Noch keine gekoppelten Geräte.",
  paired: py,
  revoked: gy,
  expires: my,
  expired: vy,
  "Revoke {device}": "{device} widerrufen",
  Revoke: yy,
  "Hide {n} revoked or expired": "Widerrufene oder abgelaufene ausblenden ({n})",
  "Show {n} revoked or expired": "Widerrufene oder abgelaufene anzeigen ({n})",
  Unknown: by,
  "{n} of {total} left": "{n} von {total} übrig",
  "RAGBAZ recovery codes": "RAGBAZ-Wiederherstellungscodes",
  'Each code signs in once at https://dash.ragbaz.cc: choose "Lost access? Use a recovery code".': 'Mit jedem Code kannst du dich einmal auf https://dash.ragbaz.cc anmelden: Wähle "Zugriff verloren? Wiederherstellungscode verwenden".',
  "Anyone with a code and your address can take over the account. Keep this on paper or in a password manager.": "Wer einen Code und deine Adresse hat, kann das Konto übernehmen. Bewahre dies auf Papier oder in einem Passwortmanager auf.",
  "These codes do not open encrypted files.": "Diese Codes öffnen keine verschlüsselten Dateien.",
  "Make new recovery codes? The ones you have now stop working.": "Neue Wiederherstellungscodes erstellen? Die bisherigen funktionieren dann nicht mehr.",
  "Copied. Paste it into your password manager.": "Kopiert. Füge es in deinen Passwortmanager ein.",
  "Could not copy. Download the codes or write them down instead.": "Kopieren nicht möglich. Lade die Codes herunter oder schreibe sie auf.",
  "Ten one-time codes for when you lose your passkey, device, mailbox or password. With your address, one code signs you in so you can add a new passkey and change the address.": "Zehn Einmalcodes für den Fall, dass du Passkey, Gerät, Postfach oder Passwort verlierst. Zusammen mit deiner Adresse meldet dich ein Code an, damit du einen neuen Passkey hinzufügen und die Adresse ändern kannst.",
  "Your new recovery codes": "Deine neuen Wiederherstellungscodes",
  "Save these now. They are shown only once.": "Speichere sie jetzt. Sie werden nur einmal angezeigt.",
  "Keep them on paper or in a password manager, not only on this device. Anyone with a code and your address can take over the account.": "Bewahre sie auf Papier oder in einem Passwortmanager auf, nicht nur auf diesem Gerät. Wer einen Code und deine Adresse hat, kann das Konto übernehmen.",
  "ragbaz-recovery-codes.txt": "ragbaz-wiederherstellungscodes.txt",
  Download: ky,
  Copy: xy,
  "I have saved the codes": "Ich habe die Codes gespeichert",
  Done: wy,
  Made: Sy,
  "Make new codes": "Neue Codes erstellen",
  "Create recovery codes": "Wiederherstellungscodes erstellen",
  "The codes do not open encrypted files, such as key backups and cases. Those need their own password or file code.": "Die Codes öffnen keine verschlüsselten Dateien wie Schlüsselsicherungen und Fälle. Diese brauchen ihr eigenes Passwort oder ihren eigenen Dateicode.",
  "Remove your only passkey? You will then sign in by email link or recovery code.": "Deinen einzigen Passkey entfernen? Danach meldest du dich per E-Mail-Link oder Wiederherstellungscode an.",
  "Remove {passkey}? It stops working at once, also on ragbaz.cc.": "{passkey} entfernen? Er funktioniert sofort nicht mehr, auch nicht auf ragbaz.cc.",
  "this passkey": "Diesen Passkey",
  "Passkey removed.": "Passkey entfernt.",
  "That passkey was already removed.": "Dieser Passkey war bereits entfernt.",
  "Your passkeys": "Deine Passkeys",
  "last used": "zuletzt verwendet",
  "never used": "nie verwendet",
  " · synced": " · synchronisiert",
  Remove: jy,
  "How Dash shows things to you. Keys, passkeys and devices are under": "So zeigt Dash dir Dinge an. Schlüssel, Passkeys und Geräte findest du unter",
  "For sign-in, account pages and menus, in this browser. Account mail comes in English or Swedish. Other pages are in English for now, and Cases is in Swedish.": "Für Anmeldung, Kontoseiten und Menüs in diesem Browser. Konto-E-Mails kommen auf Englisch oder Schwedisch. Andere Seiten sind vorerst auf Englisch, und Fälle ist auf Schwedisch.",
  "Time zone": "Zeitzone",
  "Times are stored in UTC and shown in this zone, for this account on every device.": "Zeiten werden in UTC gespeichert und in dieser Zone angezeigt, für dieses Konto auf jedem Gerät.",
  "Workspace view": "Ansicht des Arbeitsbereichs",
  "Times in": "Zeiten in",
  "Check {email}. The link signs you in, or creates your account if you're new. It works once, for 15 minutes.": "Sieh in {email} nach. Der Link meldet dich an oder erstellt dein Konto, wenn du neu bist. Er funktioniert einmal und gilt 15 Minuten.",
  "Cancelled, or there is no RAGBAZ passkey on this device.": "Abgebrochen, oder auf diesem Gerät gibt es keinen RAGBAZ-Passkey.",
  "Sign in or create an account": "Anmelden oder Konto erstellen",
  "One form for both. It's the same account as on": "Ein Formular für beides. Es ist dasselbe Konto wie auf",
  Email: Cy,
  "you@example.com": "du@example.com",
  "Continue with email": "Mit E-Mail fortfahren",
  "Sign in with a passkey": "Mit Passkey anmelden",
  "Lost access? Use a recovery code": "Zugriff verloren? Wiederherstellungscode verwenden",
  "Sign in with a recovery code": "Mit Wiederherstellungscode anmelden",
  "Your account's email, even if you can't read its mail": "Die E-Mail-Adresse deines Kontos, auch wenn du ihre Nachrichten nicht lesen kannst",
  "Recovery code": "Wiederherstellungscode",
  "Sign in with the code": "Mit dem Code anmelden",
  "Display preferences saved in this browser. These do not change permissions or review decisions.": "In diesem Browser gespeicherte Anzeigeeinstellungen. Sie ändern weder Berechtigungen noch Prüfentscheidungen.",
  "Open task and Change Set details": "Details zu Aufgaben und Änderungssätzen öffnen",
  "On this page (default)": "Auf dieser Seite (Standard)",
  "In a dialog": "In einem Dialog",
  "In a new browser tab": "In einem neuen Browser-Tab",
  "Enable Vim navigation": "Vim-Navigation aktivieren",
  "Use h/j/k/l to move, 0/$ for first/last, / to search, r to refresh and ? for help. Text fields keep their normal keys.": "Mit h/j/k/l bewegst du dich, 0/$ springt zum ersten/letzten Eintrag, / sucht, r aktualisiert und ? zeigt die Hilfe. In Textfeldern funktionieren die Tasten wie gewohnt.",
  "Audible navigation bell": "Akustisches Navigationssignal",
  "Play a quiet tone when navigation is unavailable. Visual feedback is always shown.": "Einen leisen Ton abspielen, wenn Navigieren nicht möglich ist. Eine sichtbare Rückmeldung erscheint immer.",
  "Passkeys are registered on ragbaz.cc and cannot be created or used from local dev. Add yours on https://dash.ragbaz.cc instead.": "Passkeys werden auf ragbaz.cc registriert und können in der lokalen Entwicklung weder erstellt noch verwendet werden. Füge deinen auf https://dash.ragbaz.cc hinzu.",
  "Sign-in is unavailable right now. Try again in a moment.": "Die Anmeldung ist gerade nicht verfügbar. Versuche es gleich noch einmal.",
  "Please sign in, then retry.": "Bitte melde dich an und versuche es dann erneut.",
  "For safety, sign in again, then retry.": "Melde dich zur Sicherheit erneut an und versuche es dann noch einmal.",
  "The request failed ({status}). Please try again.": "Die Anfrage ist fehlgeschlagen ({status}). Bitte versuche es erneut.",
  "Cancelled.": "Abgebrochen.",
  "This device already has a passkey for your account.": "Dieses Gerät hat bereits einen Passkey für dein Konto.",
  "The request was cancelled. Please try again.": "Die Anfrage wurde abgebrochen. Bitte versuche es erneut.",
  "You're offline. Reconnect and try again.": "Du bist offline. Stelle die Verbindung wieder her und versuche es erneut.",
  "Couldn't reach Dash. Check your connection and try again.": "Dash ist nicht erreichbar. Prüfe deine Verbindung und versuche es erneut.",
  "Something went wrong. Please try again.": "Etwas ist schiefgelaufen. Bitte versuche es erneut.",
  "Related tools in Dash": "Verwandte Werkzeuge in Dash",
  "In Dash": "In Dash",
  " (opens a new tab)": " (öffnet einen neuen Tab)",
  "Find a tool": "Werkzeug suchen",
  "Contract, key, evidence, mallar…": "Vertrag, Schlüssel, Nachweise, mallar…",
  "No matches. Clear the search to see all tools.": "Keine Treffer. Suche löschen, um alle Werkzeuge zu sehen.",
  "Filled templates": "Ausgefüllte Vorlagen",
  "Shared cases": "Geteilte Fälle",
  "Tools found · {n}": "Gefundene Werkzeuge · {n}",
  "Use a passphrase of at least {n} characters.": "Verwende eine Passphrase mit mindestens {n} Zeichen.",
  "Key created and its backup file downloaded. Keep the file and passphrase apart; import them in another browser to open the same histories there.": "Schlüssel erstellt und Sicherungsdatei heruntergeladen. Bewahre Datei und Passphrase getrennt auf; importiere sie in einem anderen Browser, um dort dieselben Verläufe zu öffnen.",
  "That is not a key backup file.": "Das ist keine Schlüssel-Sicherungsdatei.",
  "Key imported. This browser can now open histories sealed to it.": "Schlüssel importiert. Dieser Browser kann nun damit versiegelte Verläufe öffnen.",
  "Key imported, but Dash has no active key with this fingerprint (revoked or another account): no histories will arrive for it.": "Schlüssel importiert, aber Dash hat keinen aktiven Schlüssel mit diesem Fingerabdruck (widerrufen oder anderes Konto): Es kommen keine Verläufe dafür an.",
  "Pin all of them in one Rebekah instance, so any of these browsers can open its history:": "Hinterlege alle in einer Rebekah-Instanz, damit jeder dieser Browser ihren Verlauf öffnen kann:",
  "Backup passphrase": "Passphrase der Sicherung",
  "Passphrase, at least {n} characters": "Passphrase, mindestens {n} Zeichen",
  "Create key with a backup file": "Schlüssel mit Sicherungsdatei erstellen",
  "Import key from a backup file": "Schlüssel aus Sicherungsdatei importieren",
  "Use several keys (one per browser), all pinned in Rebekah, or create a key with a backup file and import it in another browser. A key created without a backup cannot be exported: clearing this browser’s site data loses it.": "Nutze mehrere Schlüssel (einen pro Browser), alle in Rebekah hinterlegt, oder erstelle einen Schlüssel mit Sicherungsdatei und importiere ihn in einem anderen Browser. Ein ohne Sicherung erstellter Schlüssel lässt sich nicht exportieren: Löschen der Websitedaten dieses Browsers verliert ihn.",
  "Term help": "Begriffshilfe",
  Off: zy,
  Tooltips: Ay,
  "Rich (tooltips and descriptions)": "Ausführlich (Tooltips und Beschreibungen)",
  "How much the workspace explains its own terms, in this browser. Rich adds hover definitions and short descriptions; Tooltips keeps only the hover definitions; Off shows neither.": "Wie viel der Arbeitsbereich seine eigenen Begriffe erklärt, in diesem Browser. Ausführlich ergänzt Definitionen beim Überfahren und kurze Beschreibungen; Tooltips behält nur die Definitionen beim Überfahren; Aus zeigt keines von beiden.",
  Glossary: Ty,
  System: Ny,
  Light: Ry,
  Dark: Ey,
  "Check the skin — a name and valid colours are needed.": "Prüfe das Skin — Name und gültige Farben sind nötig.",
  "That is not a valid skin.": "Das ist kein gültiges Skin.",
  "Share link copied.": "Freigabelink kopiert.",
  "Your skins": "Deine Skins",
  "Background texture": "Hintergrundmuster",
  "A shared skin": "Ein geteiltes Skin",
  "is in this link.": "ist in diesem Link.",
  "Add it": "Hinzufügen",
  Dismiss: Dy,
  "No custom skins yet. Build one, or import a shared skin.": "Noch keine eigenen Skins. Erstelle eines oder importiere ein geteiltes Skin.",
  Edit: _y,
  "Share link": "Freigabelink",
  "New skin": "Neues Skin",
  "Import file…": "Datei importieren…",
  "Or paste a share link": "Oder Freigabelink einfügen",
  Import: My,
  Accent: Oy,
  Background: By,
  Surface: Uy,
  Text: Ly,
  Border: qy,
  Muted: Hy,
  "Skin editor": "Skin-Editor",
  Name: $y,
  Base: Yy,
  Texture: Gy,
  Intensity: Ky,
  Preview: Qy,
  "Save skin": "Skin speichern",
  "Encoded into the share link and file; nothing is uploaded.": "In den Freigabelink und die Datei kodiert; nichts wird hochgeladen.",
  chars: Py,
  'This browser allows notifications, but its push service refused to subscribe. In Brave, turn on "Use Google services for push messaging" under Settings → Privacy and security, then try again.': "Dieser Browser erlaubt Benachrichtigungen, aber sein Push-Dienst hat das Abonnement abgelehnt. Aktiviere in Brave unter Einstellungen → Datenschutz und Sicherheit „Google-Dienste für Push-Nachrichten verwenden“ und versuche es erneut.",
  "On: this browser gets notifications for this account.": "An: Dieser Browser erhält Benachrichtigungen für dieses Konto.",
  "Allowed, but not connected to this account yet.": "Erlaubt, aber noch nicht mit diesem Konto verbunden.",
  "Off in this browser.": "In diesem Browser aus.",
  "Blocked in this browser. Allow notifications for this site in the browser's site settings, then reload.": "In diesem Browser blockiert. Erlaube Benachrichtigungen für diese Website in den Website-Einstellungen des Browsers und lade die Seite neu.",
  "Preferred presentation": "Bevorzugte Darstellung"
}, bA = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Accent: Oy,
  Account: qv,
  Active: ry,
  Address: Hv,
  Agents: $v,
  Background: By,
  Base: Yy,
  Border: qy,
  Cancel: Qv,
  Cases: Xv,
  Checking: ty,
  Confirmed: Kv,
  Copy: xy,
  Dark: Ey,
  Devices: Yv,
  Dismiss: Dy,
  Done: wy,
  Download: ky,
  Edit: _y,
  Email: Cy,
  Expired: ly,
  Expires: dy,
  Fingerprint: sy,
  For: fy,
  Glossary: Ty,
  Handoffs: Zv,
  History: Iv,
  Home: Pv,
  Import: My,
  Instances: Vv,
  Intensity: Ky,
  Language: oy,
  Light: Ry,
  Made: Sy,
  Muted: Hy,
  Name: $y,
  None: ay,
  Notifications: ey,
  Off: zy,
  Pieces: Fv,
  Preview: Qy,
  Reaches: uy,
  Remove: jy,
  Revoke: yy,
  Revoked: cy,
  Scopes: hy,
  Settings: Jv,
  Staff: Wv,
  Surface: Uy,
  System: Ny,
  Text: Ly,
  Texture: Gy,
  Tooltips: Ay,
  Unknown: by,
  Workspace: Lv,
  added: iy,
  chars: Py,
  connected: Gv,
  default: yA,
  enabled: ny,
  expired: vy,
  expires: my,
  paired: py,
  revoked: gy
}, Symbol.toStringTag, { value: "Module" })), Vy = "Espacio de trabajo", Zy = "Cuenta", Xy = "Dirección", Iy = "Agentes", Fy = "Dispositivos", Jy = "conectada", Wy = "Confirmada", eb = "Cancelar", nb = "Inicio", tb = "Instancias", ab = "Traspasos", ib = "Casos", sb = "Historial", ob = "Pieces", rb = "Ajustes", lb = "Personal", cb = "Notificaciones", ub = "activado", db = "Comprobando", hb = "Ninguna", fb = "añadida", pb = "Huella digital", gb = "Idioma", mb = "Activa", vb = "Caducada", yb = "Revocada", bb = "Alcanza", kb = "Caduca", xb = "Permisos", wb = "Durante", Sb = "vinculado", jb = "revocado", Cb = "caduca", zb = "caducado", Ab = "Revocar", Tb = "Desconocido", Nb = "Descargar", Rb = "Copiar", Eb = "Listo", Db = "Creados", _b = "Eliminar", Mb = "Correo electrónico", Ob = "Desactivado", Bb = "Información sobre herramientas", Ub = "Glosario", Lb = "Sistema", qb = "Claro", Hb = "Oscuro", $b = "Descartar", Yb = "Editar", Gb = "Importar", Kb = "Acento", Qb = "Fondo", Pb = "Superficie", Vb = "Texto", Zb = "Borde", Xb = "Atenuado", Ib = "Nombre", Fb = "Base", Jb = "Textura", Wb = "Intensidad", ek = "Vista previa", nk = "caracteres", kA = {
  Workspace: Vy,
  Account: Zy,
  "Keys & access": "Claves y acceso",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "Todo lo que puede actuar en tu nombre, en un solo lugar. Los códigos y tokens se muestran una vez al emitirse y se guardan solo como hash. Los cambios hechos en Dash aparecen en tu registro de actividad.",
  "On this page": "En esta página",
  "Sign-in": "Inicio de sesión",
  "Recovery codes": "Códigos de recuperación",
  Address: Xy,
  Agents: Iy,
  Devices: Fy,
  "Instance connections": "Conexiones de instancias",
  "Signing-key backups": "Copias de claves de firma",
  "Session history": "Historial de sesiones",
  "You're back in. Secure your account now": "Has recuperado el acceso. Protege tu cuenta ahora",
  "You signed in with a recovery code, and every other browser was signed out. For 15 minutes you can make these changes without a passkey:": "Has iniciado sesión con un código de recuperación y se ha cerrado la sesión en todos los demás navegadores. Durante 15 minutos puedes hacer estos cambios sin una llave de acceso:",
  "Add a passkey": "Añade una llave de acceso",
  "on this device, and remove the one on a device you lost.": "en este dispositivo y elimina la del dispositivo que perdiste.",
  "Change the address": "Cambia la dirección",
  "if you can no longer read its mail.": "si ya no puedes leer su correo.",
  "Make new recovery codes": "Crea nuevos códigos de recuperación",
  "if few are left or someone may have seen them.": "si quedan pocos o alguien puede haberlos visto.",
  "Follow your device's prompt…": "Sigue las indicaciones de tu dispositivo…",
  "Sending…": "Enviando…",
  "Check {email}. Open the link in this browser, then make the change within 15 minutes.": "Revisa {email}. Abre el enlace en este navegador y haz el cambio antes de 15 minutos.",
  "Sign-in and passkeys": "Inicio de sesión y llaves de acceso",
  "No passkey": "Sin llave de acceso",
  "Your passkeys belong to your ragbaz.cc account and work here and on ragbaz.cc. Approving decisions, pairing devices and changing keys need one.": "Tus llaves de acceso pertenecen a tu cuenta de ragbaz.cc y funcionan aquí y en ragbaz.cc. Hace falta una para aprobar decisiones, vincular dispositivos y cambiar claves.",
  "{n} registered.": "Registradas: {n}.",
  "None yet. Add one so you can approve and confirm changes.": "Todavía ninguna. Añade una para poder aprobar y confirmar cambios.",
  "This session": "Esta sesión",
  "Recently confirmed: changes to keys and roles go through now.": "Confirmada hace poco: los cambios de claves y roles se aplican ahora.",
  "Not recently confirmed: changes to keys and roles ask for your passkey first.": "No confirmada hace poco: los cambios de claves y roles piden antes tu llave de acceso.",
  "Not recently confirmed: sign in again, by an emailed link or a recovery code, before you change keys or add a passkey.": "No confirmada hace poco: vuelve a iniciar sesión, con un enlace por correo o un código de recuperación, antes de cambiar claves o añadir una llave de acceso.",
  "Passkey added.": "Llave de acceso añadida.",
  "Add another passkey": "Añadir otra llave de acceso",
  "Confirmed.": "Confirmado.",
  "Confirm it’s me now": "Confirmar ahora que soy yo",
  "This browser cannot use passkeys.": "Este navegador no puede usar llaves de acceso.",
  "Email me a sign-in link": "Enviarme un enlace de inicio de sesión",
  "None to manage": "Ninguna que gestionar",
  "{n} connected": "Conectadas: {n}",
  "{n} not connected": "Sin conectar: {n}",
  "How an instance reaches Dash: a gateway token Dash uses to pull, and a push key the instance uses to send updates and collect decisions. Each lives with its instance.": "Cómo llega una instancia a Dash: un token de pasarela con el que Dash obtiene datos y una clave de envío con la que la instancia manda actualizaciones y recoge decisiones. Cada una pertenece a su instancia.",
  connected: Jy,
  "not connected": "sin conectar",
  "Manage connection": "Gestionar la conexión",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "No eres propietario ni administrador de ninguna instancia. Los propietarios y administradores gestionan su conexión.",
  "Check your new address for a confirmation link.": "Busca un enlace de confirmación en tu nueva dirección.",
  "Sign-in address": "Dirección de inicio de sesión",
  "Sign-in e-mail address": "Correo electrónico para iniciar sesión",
  Confirmed: Wy,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "En tu cuenta de ragbaz.cc, que usan Dash y Pieces, se inicia sesión con enlaces enviados a esta dirección. Una dirección nueva se aplica cuando se confirma con un enlace, y se avisa a la antigua.",
  "New address": "Dirección nueva",
  "Send confirmation link": "Enviar enlace de confirmación",
  Cancel: eb,
  "Change address": "Cambiar la dirección",
  Home: nb,
  Instances: tb,
  "Fleet CI & artifacts": "CI y artefactos",
  Handoffs: ab,
  Cases: ib,
  History: sb,
  Pieces: ob,
  "Main menu": "Menú principal",
  new: "nuevos",
  "Account menu": "Menú de la cuenta",
  "We couldn't load your account.": "No hemos podido cargar tu cuenta.",
  "Try again": "Reintentar",
  "Loading your workspace…": "Cargando tu espacio de trabajo…",
  "We couldn't refresh your account.": "No hemos podido actualizar tu cuenta.",
  "The information below may be out of date.": "La información siguiente puede no estar al día.",
  "Pair a device": "Vincular un dispositivo",
  "A device asked to pair with your Dash account. Sign in to review and approve it.": "Un dispositivo ha pedido vincularse con tu cuenta de Dash. Inicia sesión para revisarlo y aprobarlo.",
  "Signing out…": "Cerrando sesión…",
  "Could not sign out. Please try again.": "No se ha podido cerrar la sesión. Inténtalo de nuevo.",
  "No passkey yet": "Aún sin llave de acceso",
  Settings: rb,
  Staff: lb,
  "Sign out": "Cerrar sesión",
  "Notifications enabled for this account on this browser.": "Notificaciones activadas para esta cuenta en este navegador.",
  "Notifications disabled on this browser.": "Notificaciones desactivadas en este navegador.",
  Notifications: cb,
  "Web Push is unavailable in this browser. Your inbox on the home page still has everything; on some phones, install Dash on the home screen first.": "Web Push no está disponible en este navegador. Tu bandeja en la página de inicio sigue teniéndolo todo. En algunos teléfonos hay que instalar antes Dash en la pantalla de inicio.",
  "Push delivery is not configured on this server. Your inbox still has everything.": "Las notificaciones push no están configuradas en este servidor. Tu bandeja sigue teniéndolo todo.",
  "Get a notification on this browser when something arrives. Permission is asked only when you enable it; signing out turns it off.": "Recibe una notificación en este navegador cuando llegue algo. Solo se pide permiso cuando las activas; al cerrar sesión se desactivan.",
  "Enable notifications on this browser": "Activar notificaciones en este navegador",
  "Disable notifications on this browser": "Desactivar notificaciones en este navegador",
  "Delivery: {pending} pending, {accepted} accepted by the provider, {failed} stopped after failure.": "Entrega: {pending} pendientes, {accepted} aceptadas por el proveedor, {failed} detenidas tras un error.",
  "{n} canceled by re-enrollment.": "Canceladas por un nuevo registro: {n}.",
  "Accepted is not the same as seen.": "Aceptada no significa vista.",
  "Retries happen on activity, not while idle.": "Los reintentos se hacen cuando hay actividad, no en reposo.",
  "Registered browsers": "Navegadores registrados",
  enabled: ub,
  "provider unavailable": "proveedor no disponible",
  "Remove subscription": "Eliminar suscripción",
  "This browser": "Este navegador",
  "Key created. Pin its public key in your Rebekah instance (below).": "Clave creada. Fija su clave pública en tu instancia de Rebekah (abajo).",
  "This browser cannot make X25519 keys.": "Este navegador no puede crear claves X25519.",
  "Session history keys": "Claves del historial de sesiones",
  Checking: db,
  "{n} active": "Activas: {n}",
  None: hb,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Una instancia de Rebekah puede enviarte su historial de sesiones sellado para una de estas claves. Solo puede abrirlo un navegador que tenga la clave privada; Dash guarda el texto cifrado y no puede leerlo.",
  added: fb,
  "private key in this browser": "clave privada en este navegador",
  "private key in another browser": "clave privada en otro navegador",
  Fingerprint: pb,
  "Pin it in Rebekah:": "Fíjala en Rebekah:",
  "Revoke (deletes its sealed histories)": "Revocar (borra sus historiales sellados)",
  "Key label": "Nombre de la clave",
  "Label, e.g. laptop": "Nombre, p. ej. portátil",
  "Create key in this browser": "Crear clave en este navegador",
  "Choose an encrypted Pieces signing-key backup of at most 8 KiB.": "Elige una copia cifrada de una clave de firma de Pieces de 8 KiB como máximo.",
  "Choose an original encrypted Pieces signing-key backup. Plaintext, damaged and unsupported formats are refused.": "Elige una copia cifrada original de una clave de firma de Pieces. Se rechazan los formatos sin cifrar, dañados o no admitidos.",
  "Encrypted backup selected locally. Nothing uploaded or unlocked.": "Copia cifrada seleccionada localmente. No se ha subido ni desbloqueado nada.",
  "Encrypted backup download requested. In Pieces’ key workshop, restore this file with its separate passphrase. No signing consent was transferred.": "Descarga de la copia cifrada solicitada. Restaura este archivo en el taller de claves de Pieces con su propia frase de contraseña. No se ha transferido ningún consentimiento de firma.",
  "Keystores · encrypted signing keys": "Almacenes de claves · claves de firma cifradas",
  "Not listed yet": "Aún sin consultar",
  "{n} stored": "Guardadas: {n}",
  "None stored": "Ninguna guardada",
  "Encrypted Pieces signing-key backups": "Copias cifradas de claves de firma de Pieces",
  ", kept in your RBQ repository so your devices can fetch them. Dash never sees the passphrase or unlocks a key.": ", guardadas en tu repositorio RBQ para que tus dispositivos puedan obtenerlas. Dash nunca ve la frase de contraseña ni desbloquea una clave.",
  "bytes · stored": "bytes · guardada",
  "Download encrypted backup for Pieces": "Descargar copia cifrada para Pieces",
  "More keystores": "Más almacenes de claves",
  "Store a backup": "Guardar una copia",
  "Choose an encrypted Pieces backup": "Elige una copia cifrada de Pieces",
  "I choose to upload this encrypted backup to my account’s append-only RBQ repository. Copies cannot be erased or recalled here.": "Decido subir esta copia cifrada al repositorio RBQ de mi cuenta, que solo admite añadidos. Aquí las copias no se pueden borrar ni retirar.",
  "Encrypted backup stored in RBQ. No key was unlocked and nothing was signed.": "Copia cifrada guardada en RBQ. No se ha desbloqueado ninguna clave ni se ha firmado nada.",
  "Store encrypted backup": "Guardar copia cifrada",
  "Plaintext keys and other formats are refused. Passing the format check is not proof of identity or of a working recovery.": "Se rechazan las claves sin cifrar y otros formatos. Superar la comprobación de formato no demuestra la identidad ni que la recuperación funcione.",
  "List my encrypted keystores": "Mostrar mis almacenes de claves cifrados",
  "Open Pieces’ key workshop ↗": "Abrir el taller de claves de Pieces ↗",
  "Restore and sign in the workshop. Signing in, syncing, downloading or unlocking a key never grants signing consent.": "Restaura y firma en el taller. Iniciar sesión, sincronizar, descargar o desbloquear una clave nunca concede consentimiento para firmar.",
  Language: gb,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "Dash aún no tiene textos en {language}, así que se muestran en {shown}.",
  "* No texts yet: another language is shown.": "* Aún sin textos: se muestra otro idioma.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "Estos textos se han traducido automáticamente y no se han revisado. Si algo no está claro, vale el texto en inglés o en sueco.",
  "Checking…": "Comprobando…",
  "Expires soon": "Caduca pronto",
  Active: mb,
  "Not created": "No creada",
  Expired: vb,
  Revoked: yb,
  "Could not copy automatically. Select the URL and copy it.": "No se ha podido copiar automáticamente. Selecciona la URL y cópiala.",
  "Revoke your MCP credential? Every agent using it stops working at once.": "¿Revocar tu credencial MCP? Todos los agentes que la usan dejarán de funcionar de inmediato.",
  "Agents (MCP)": "Agentes (MCP)",
  "Your MCP access": "Tu acceso MCP",
  "One bearer credential lets an MCP client (an agent) read what you can read in Dash. Your current roles apply on every call.": "Una sola credencial permite que un cliente MCP (un agente) lea lo que tú puedes leer en Dash. En cada llamada se aplican tus roles actuales.",
  "Server URL": "URL del servidor",
  "Your MCP server URL": "URL de tu servidor MCP",
  "Click to copy your MCP URL": "Haz clic para copiar tu URL de MCP",
  "Copy MCP URL": "Copiar URL de MCP",
  "URL copied": "URL copiada",
  Reaches: bb,
  "your instances, Frog snapshots and permitted audit logs": "tus instancias, las instantáneas de Frog y los registros de auditoría permitidos",
  ", your private artifacts": ", tus artefactos privados",
  ", your RBQ repository": ", tu repositorio RBQ",
  "your personal handoffs, with the same token. Not a second credential.": "tus traspasos personales, con el mismo token. No es una segunda credencial.",
  Expires: kb,
  "Copy this now. It is shown only once.": "Cópialo ahora. Solo se muestra una vez.",
  "Put it in your MCP client’s configuration:": "Ponlo en la configuración de tu cliente MCP:",
  Scopes: xb,
  "(change them by rotating)": "(se cambian al renovar la credencial)",
  "Read my private artifacts, piece source and provenance": "Leer mis artefactos privados, el código fuente de los textos y su procedencia",
  "List, read and append to my private RBQ repository (never overwrite or delete)": "Listar, leer y añadir en mi repositorio RBQ privado (nunca sobrescribir ni borrar)",
  "For RBQ, ask the client to call": "Para RBQ, pide al cliente que llame a",
  ", then use": "y que después use",
  "RBQ describe command": "Comando de descripción de RBQ",
  "Keep the token in an owner-only file.": "Guarda el token en un archivo que solo pueda leer su propietario.",
  "Rotate MCP URL and credential": "Renovar la URL y la credencial MCP",
  "Create MCP credential": "Crear credencial MCP",
  "Revoke MCP access": "Revocar el acceso MCP",
  "Never grants signing, key export, approval or publication. Rotating replaces the URL and token; the old ones stop at once.": "Nunca permite firmar, exportar claves, aprobar ni publicar. Al renovar se sustituyen la URL y el token; los antiguos dejan de funcionar de inmediato.",
  "Color theme": "Tema de color",
  "Explorer (navy and amber)": "Explorer (azul marino y ámbar)",
  "see your repository’s description": "ver la descripción de tu repositorio",
  "list objects": "listar objetos",
  "read objects": "leer objetos",
  "add new objects (never change or delete)": "añadir objetos nuevos (nunca cambiar ni borrar)",
  "send this Rebekah instance’s views, receive its queued human decisions and report results": "enviar las vistas de esta instancia de Rebekah, recibir sus decisiones humanas en cola e informar de los resultados",
  "{n} hours": "{n} horas",
  "1 day": "1 día",
  "{n} days": "{n} días",
  "This pairing can no longer be approved: it expired, was cancelled, or was already approved.": "Esta vinculación ya no se puede aprobar: ha caducado, se ha cancelado o ya se aprobó.",
  "Passkey approval is not available on this Dash yet, so pairing cannot be approved. Nothing was approved.": "La aprobación con llave de acceso aún no está disponible en este Dash, así que no se puede aprobar la vinculación. No se ha aprobado nada.",
  "Dash could not verify that passkey for your account. Nothing was approved.": "Dash no ha podido verificar esa llave de acceso para tu cuenta. No se ha aprobado nada.",
  "Sign in again, then retry.": "Vuelve a iniciar sesión y reinténtalo.",
  "There is no such pairing request. Check the link the device showed.": "No existe esa solicitud de vinculación. Comprueba el enlace que mostró el dispositivo.",
  "Loading the request…": "Cargando la solicitud…",
  "Back to Dash": "Volver a Dash",
  "asks for its own Rebekah connector credential.": "pide su propia credencial de conector de Rebekah.",
  "asks for its own credential to your private RBQ repository.": "pide su propia credencial para tu repositorio RBQ privado.",
  "Matching code": "Código de comprobación",
  "If you approve, it may:": "Si lo apruebas, podrá:",
  For: wb,
  "Only for the existing instance you select below, never for object storage, instance creation, membership administration or MCP. Existing push credentials are not rotated.": "Solo para la instancia existente que selecciones abajo; nunca para almacenar objetos, crear instancias, administrar miembros ni MCP. Las claves de envío existentes no se renuevan.",
  "Only in your RBQ repository. Not your MCP link, artifacts or instances. Your repository is private to your account, not end-to-end encrypted.": "Solo en tu repositorio RBQ. No en tu enlace MCP, tus artefactos ni tus instancias. Tu repositorio es privado de tu cuenta, pero no está cifrado de extremo a extremo.",
  "You can revoke it any time under Keys & access → Devices.": "Puedes revocarlo cuando quieras en Claves y acceso → Dispositivos.",
  "Linked instance ID:": "ID de la instancia vinculada:",
  "Request expires": "La solicitud caduca",
  "Existing Rebekah instance": "Instancia de Rebekah existente",
  "Select an instance you administer": "Selecciona una instancia que administres",
  "No eligible existing Rebekah instance. Ask an owner to grant connector access first.": "No hay ninguna instancia de Rebekah adecuada. Pide antes a un propietario que te dé acceso al conector.",
  "The device shows the same code,": "El dispositivo muestra el mismo código,",
  ", and I started this pairing.": ", y yo he iniciado esta vinculación.",
  "This browser cannot use passkeys, which approval requires.": "Este navegador no puede usar llaves de acceso, necesarias para aprobar.",
  "Approval needs a passkey for your account. Add one under your account, then come back to this page.": "Para aprobar hace falta una llave de acceso de tu cuenta. Añade una en tu cuenta y vuelve a esta página.",
  "Waiting for your passkey…": "Esperando tu llave de acceso…",
  "Approve with passkey": "Aprobar con llave de acceso",
  "Not mine, leave it": "No es mío, dejarlo",
  "If the codes differ, or you did not start this, do not approve. An unapproved request expires on its own.": "Si los códigos son distintos o no has iniciado tú esto, no lo apruebes. Una solicitud sin aprobar caduca sola.",
  "Approved. Waiting for the device to collect its credential…": "Aprobado. Esperando a que el dispositivo recoja su credencial…",
  "Paired. The device has its credential; it is listed under Keys & access → Devices.": "Vinculado. El dispositivo ya tiene su credencial; aparece en Claves y acceso → Dispositivos.",
  "The device cancelled this pairing.": "El dispositivo ha cancelado esta vinculación.",
  "This pairing’s credential was revoked.": "La credencial de esta vinculación se ha revocado.",
  "This request expired. Start pairing again on the device.": "Esta solicitud ha caducado. Vuelve a iniciar la vinculación en el dispositivo.",
  "None paired": "Ninguno vinculado",
  "{n} active · {soon} expiring soon": "Activos: {n} · caducan pronto: {soon}",
  "Revoke {device}? It stops syncing at once; your other devices keep working.": "¿Revocar {device}? Dejará de sincronizar de inmediato; tus otros dispositivos seguirán funcionando.",
  "Devices (RBQ sync)": "Dispositivos (sincronización RBQ)",
  "Paired devices": "Dispositivos vinculados",
  "Each device you approve gets its own scoped credential: to your private RBQ repository, or as a Rebekah instance's connector. Revoking one stops only that device.": "Cada dispositivo que apruebas recibe su propia credencial limitada: para tu repositorio RBQ privado o como conector de una instancia de Rebekah. Revocar una detiene solo ese dispositivo.",
  "On the device you want to connect, choose one starting point.": "En el dispositivo que quieras conectar, elige un punto de partida.",
  "Browser, Chromebook or iPhone: open": "Navegador, Chromebook o iPhone: abre",
  ", then": "y después",
  "Android app: open": "Aplicación de Android: abre",
  "Linux terminal: run": "Terminal de Linux: ejecuta",
  "or schedule": "o programa",
  "It shows a code and a link to": "Muestra un código y un enlace a",
  "Open the link here, signed in.": "Abre el enlace aquí, con la sesión iniciada.",
  "Approve with your passkey only if both codes match. Return to the requesting device. In RebSync Files choose “I approved · finish pairing”.": "Aprueba con tu llave de acceso solo si los dos códigos coinciden. Vuelve al dispositivo que hizo la solicitud. En RebSync Files elige “I approved · finish pairing”.",
  "Loading…": "Cargando…",
  "No paired devices yet.": "Aún no hay dispositivos vinculados.",
  paired: Sb,
  revoked: jb,
  expires: Cb,
  expired: zb,
  "Revoke {device}": "Revocar {device}",
  Revoke: Ab,
  "Hide {n} revoked or expired": "Ocultar revocados o caducados ({n})",
  "Show {n} revoked or expired": "Mostrar revocados o caducados ({n})",
  Unknown: Tb,
  "{n} of {total} left": "Quedan {n} de {total}",
  "RAGBAZ recovery codes": "Códigos de recuperación de RAGBAZ",
  'Each code signs in once at https://dash.ragbaz.cc: choose "Lost access? Use a recovery code".': 'Cada código sirve para iniciar sesión una vez en https://dash.ragbaz.cc: elige "¿Has perdido el acceso? Usa un código de recuperación".',
  "Anyone with a code and your address can take over the account. Keep this on paper or in a password manager.": "Cualquiera que tenga un código y tu dirección puede hacerse con la cuenta. Guarda esto en papel o en un gestor de contraseñas.",
  "These codes do not open encrypted files.": "Estos códigos no abren archivos cifrados.",
  "Make new recovery codes? The ones you have now stop working.": "¿Crear nuevos códigos de recuperación? Los que tienes ahora dejarán de funcionar.",
  "Copied. Paste it into your password manager.": "Copiado. Pégalo en tu gestor de contraseñas.",
  "Could not copy. Download the codes or write them down instead.": "No se ha podido copiar. Descarga los códigos o anótalos.",
  "Ten one-time codes for when you lose your passkey, device, mailbox or password. With your address, one code signs you in so you can add a new passkey and change the address.": "Diez códigos de un solo uso por si pierdes tu llave de acceso, dispositivo, correo o contraseña. Con tu dirección, un código inicia tu sesión para que puedas añadir una llave de acceso nueva y cambiar la dirección.",
  "Your new recovery codes": "Tus nuevos códigos de recuperación",
  "Save these now. They are shown only once.": "Guárdalos ahora. Solo se muestran una vez.",
  "Keep them on paper or in a password manager, not only on this device. Anyone with a code and your address can take over the account.": "Guárdalos en papel o en un gestor de contraseñas, no solo en este dispositivo. Cualquiera que tenga un código y tu dirección puede hacerse con la cuenta.",
  "ragbaz-recovery-codes.txt": "ragbaz-codigos-de-recuperacion.txt",
  Download: Nb,
  Copy: Rb,
  "I have saved the codes": "He guardado los códigos",
  Done: Eb,
  Made: Db,
  "Make new codes": "Crear códigos nuevos",
  "Create recovery codes": "Crear códigos de recuperación",
  "The codes do not open encrypted files, such as key backups and cases. Those need their own password or file code.": "Los códigos no abren archivos cifrados, como copias de claves y casos. Esos necesitan su propia contraseña o código de archivo.",
  "Remove your only passkey? You will then sign in by email link or recovery code.": "¿Eliminar tu única llave de acceso? Después iniciarás sesión con un enlace por correo o un código de recuperación.",
  "Remove {passkey}? It stops working at once, also on ragbaz.cc.": "¿Eliminar {passkey}? Dejará de funcionar de inmediato, también en ragbaz.cc.",
  "this passkey": "esta llave de acceso",
  "Passkey removed.": "Llave de acceso eliminada.",
  "That passkey was already removed.": "Esa llave de acceso ya se había eliminado.",
  "Your passkeys": "Tus llaves de acceso",
  "last used": "último uso",
  "never used": "nunca usada",
  " · synced": " · sincronizada",
  Remove: _b,
  "How Dash shows things to you. Keys, passkeys and devices are under": "Cómo te muestra Dash las cosas. Las claves, llaves de acceso y dispositivos están en",
  "For sign-in, account pages and menus, in this browser. Account mail comes in English or Swedish. Other pages are in English for now, and Cases is in Swedish.": "Para el inicio de sesión, las páginas de la cuenta y los menús, en este navegador. El correo de la cuenta llega en inglés o sueco. Las demás páginas están por ahora en inglés, y Casos está en sueco.",
  "Time zone": "Zona horaria",
  "Times are stored in UTC and shown in this zone, for this account on every device.": "Las horas se guardan en UTC y se muestran en esta zona, para esta cuenta en todos los dispositivos.",
  "Workspace view": "Vista del espacio de trabajo",
  "Times in": "Horas en",
  "Check {email}. The link signs you in, or creates your account if you're new. It works once, for 15 minutes.": "Revisa {email}. El enlace inicia tu sesión o crea tu cuenta si es la primera vez. Funciona una vez, durante 15 minutos.",
  "Cancelled, or there is no RAGBAZ passkey on this device.": "Cancelado, o no hay ninguna llave de acceso de RAGBAZ en este dispositivo.",
  "Sign in or create an account": "Inicia sesión o crea una cuenta",
  "One form for both. It's the same account as on": "Un solo formulario para ambas cosas. Es la misma cuenta que en",
  Email: Mb,
  "you@example.com": "tu@example.com",
  "Continue with email": "Continuar con el correo",
  "Sign in with a passkey": "Iniciar sesión con una llave de acceso",
  "Lost access? Use a recovery code": "¿Has perdido el acceso? Usa un código de recuperación",
  "Sign in with a recovery code": "Iniciar sesión con un código de recuperación",
  "Your account's email, even if you can't read its mail": "El correo de tu cuenta, aunque no puedas leer sus mensajes",
  "Recovery code": "Código de recuperación",
  "Sign in with the code": "Iniciar sesión con el código",
  "Display preferences saved in this browser. These do not change permissions or review decisions.": "Preferencias de visualización guardadas en este navegador. No cambian permisos ni decisiones de revisión.",
  "Open task and Change Set details": "Abrir los detalles de tareas y conjuntos de cambios",
  "On this page (default)": "En esta página (predeterminado)",
  "In a dialog": "En un cuadro de diálogo",
  "In a new browser tab": "En una pestaña nueva del navegador",
  "Enable Vim navigation": "Activar la navegación Vim",
  "Use h/j/k/l to move, 0/$ for first/last, / to search, r to refresh and ? for help. Text fields keep their normal keys.": "Usa h/j/k/l para moverte, 0/$ para el primero/último, / para buscar, r para actualizar y ? para la ayuda. En los campos de texto las teclas funcionan como siempre.",
  "Audible navigation bell": "Aviso sonoro de navegación",
  "Play a quiet tone when navigation is unavailable. Visual feedback is always shown.": "Reproduce un tono suave cuando no se puede navegar. El aviso visual se muestra siempre.",
  "Passkeys are registered on ragbaz.cc and cannot be created or used from local dev. Add yours on https://dash.ragbaz.cc instead.": "Las llaves de acceso se registran en ragbaz.cc y no se pueden crear ni usar en desarrollo local. Añade la tuya en https://dash.ragbaz.cc.",
  "Sign-in is unavailable right now. Try again in a moment.": "El inicio de sesión no está disponible ahora mismo. Inténtalo de nuevo en un momento.",
  "Please sign in, then retry.": "Inicia sesión y vuelve a intentarlo.",
  "For safety, sign in again, then retry.": "Por seguridad, vuelve a iniciar sesión y reinténtalo.",
  "The request failed ({status}). Please try again.": "La solicitud ha fallado ({status}). Inténtalo de nuevo.",
  "Cancelled.": "Cancelado.",
  "This device already has a passkey for your account.": "Este dispositivo ya tiene una llave de acceso para tu cuenta.",
  "The request was cancelled. Please try again.": "La solicitud se ha cancelado. Inténtalo de nuevo.",
  "You're offline. Reconnect and try again.": "No tienes conexión. Vuelve a conectarte e inténtalo de nuevo.",
  "Couldn't reach Dash. Check your connection and try again.": "No se ha podido contactar con Dash. Comprueba tu conexión e inténtalo de nuevo.",
  "Something went wrong. Please try again.": "Algo ha ido mal. Inténtalo de nuevo.",
  "Related tools in Dash": "Herramientas relacionadas en Dash",
  "In Dash": "En Dash",
  " (opens a new tab)": " (se abre en otra pestaña)",
  "Find a tool": "Buscar una herramienta",
  "Contract, key, evidence, mallar…": "Contrato, clave, pruebas, mallar…",
  "No matches. Clear the search to see all tools.": "Sin resultados. Borra la búsqueda para ver todas las herramientas.",
  "Filled templates": "Plantillas rellenadas",
  "Shared cases": "Casos compartidos",
  "Tools found · {n}": "Herramientas encontradas · {n}",
  "Use a passphrase of at least {n} characters.": "Usa una frase de contraseña de al menos {n} caracteres.",
  "Key created and its backup file downloaded. Keep the file and passphrase apart; import them in another browser to open the same histories there.": "Clave creada y archivo de copia descargado. Guarda el archivo y la frase por separado; impórtalos en otro navegador para abrir allí los mismos historiales.",
  "That is not a key backup file.": "Eso no es un archivo de copia de una clave.",
  "Key imported. This browser can now open histories sealed to it.": "Clave importada. Este navegador ya puede abrir los historiales sellados con ella.",
  "Key imported, but Dash has no active key with this fingerprint (revoked or another account): no histories will arrive for it.": "Clave importada, pero Dash no tiene ninguna clave activa con esta huella (revocada o de otra cuenta): no llegarán historiales para ella.",
  "Pin all of them in one Rebekah instance, so any of these browsers can open its history:": "Fíjalas todas en una instancia de Rebekah para que cualquiera de estos navegadores pueda abrir su historial:",
  "Backup passphrase": "Frase de la copia de seguridad",
  "Passphrase, at least {n} characters": "Frase de contraseña, al menos {n} caracteres",
  "Create key with a backup file": "Crear una clave con archivo de copia",
  "Import key from a backup file": "Importar una clave desde un archivo de copia",
  "Use several keys (one per browser), all pinned in Rebekah, or create a key with a backup file and import it in another browser. A key created without a backup cannot be exported: clearing this browser’s site data loses it.": "Usa varias claves (una por navegador), todas fijadas en Rebekah, o crea una clave con archivo de copia e impórtala en otro navegador. Una clave creada sin copia no se puede exportar: borrar los datos del sitio en este navegador la pierde.",
  "Term help": "Ayuda de términos",
  Off: Ob,
  Tooltips: Bb,
  "Rich (tooltips and descriptions)": "Completo (información sobre herramientas y descripciones)",
  "How much the workspace explains its own terms, in this browser. Rich adds hover definitions and short descriptions; Tooltips keeps only the hover definitions; Off shows neither.": "Cuánto explica el espacio de trabajo sus propios términos, en este navegador. Completo añade definiciones al pasar el cursor y descripciones breves; Información sobre herramientas conserva solo las definiciones al pasar el cursor; Desactivado no muestra ninguna.",
  Glossary: Ub,
  System: Lb,
  Light: qb,
  Dark: Hb,
  "Check the skin — a name and valid colours are needed.": "Revisa el skin: se necesitan un nombre y colores válidos.",
  "That is not a valid skin.": "Eso no es un skin válido.",
  "Share link copied.": "Enlace para compartir copiado.",
  "Your skins": "Tus skins",
  "Background texture": "Textura de fondo",
  "A shared skin": "Un skin compartido",
  "is in this link.": "está en este enlace.",
  "Add it": "Añadirlo",
  Dismiss: $b,
  "No custom skins yet. Build one, or import a shared skin.": "Aún no hay skins propios. Crea uno o importa un skin compartido.",
  Edit: Yb,
  "Share link": "Enlace para compartir",
  "New skin": "Nuevo skin",
  "Import file…": "Importar archivo…",
  "Or paste a share link": "O pega un enlace para compartir",
  Import: Gb,
  Accent: Kb,
  Background: Qb,
  Surface: Pb,
  Text: Vb,
  Border: Zb,
  Muted: Xb,
  "Skin editor": "Editor de skin",
  Name: Ib,
  Base: Fb,
  Texture: Jb,
  Intensity: Wb,
  Preview: ek,
  "Save skin": "Guardar skin",
  "Encoded into the share link and file; nothing is uploaded.": "Se codifica en el enlace y el archivo; no se sube nada.",
  chars: nk,
  'This browser allows notifications, but its push service refused to subscribe. In Brave, turn on "Use Google services for push messaging" under Settings → Privacy and security, then try again.': "Este navegador permite notificaciones, pero su servicio push rechazó la suscripción. En Brave, activa «Usar los servicios de Google para mensajes push» en Configuración → Privacidad y seguridad e inténtalo de nuevo.",
  "On: this browser gets notifications for this account.": "Activado: este navegador recibe notificaciones de esta cuenta.",
  "Allowed, but not connected to this account yet.": "Permitido, pero aún no conectado a esta cuenta.",
  "Off in this browser.": "Desactivado en este navegador.",
  "Blocked in this browser. Allow notifications for this site in the browser's site settings, then reload.": "Bloqueado en este navegador. Permite las notificaciones para este sitio en la configuración del sitio del navegador y vuelve a cargar.",
  "Preferred presentation": "Presentación preferida"
}, xA = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Accent: Kb,
  Account: Zy,
  Active: mb,
  Address: Xy,
  Agents: Iy,
  Background: Qb,
  Base: Fb,
  Border: Zb,
  Cancel: eb,
  Cases: ib,
  Checking: db,
  Confirmed: Wy,
  Copy: Rb,
  Dark: Hb,
  Devices: Fy,
  Dismiss: $b,
  Done: Eb,
  Download: Nb,
  Edit: Yb,
  Email: Mb,
  Expired: vb,
  Expires: kb,
  Fingerprint: pb,
  For: wb,
  Glossary: Ub,
  Handoffs: ab,
  History: sb,
  Home: nb,
  Import: Gb,
  Instances: tb,
  Intensity: Wb,
  Language: gb,
  Light: qb,
  Made: Db,
  Muted: Xb,
  Name: Ib,
  None: hb,
  Notifications: cb,
  Off: Ob,
  Pieces: ob,
  Preview: ek,
  Reaches: bb,
  Remove: _b,
  Revoke: Ab,
  Revoked: yb,
  Scopes: xb,
  Settings: rb,
  Staff: lb,
  Surface: Pb,
  System: Lb,
  Text: Vb,
  Texture: Jb,
  Tooltips: Bb,
  Unknown: Tb,
  Workspace: Vy,
  added: fb,
  chars: nk,
  connected: Jy,
  default: kA,
  enabled: ub,
  expired: zb,
  expires: Cb,
  paired: Sb,
  revoked: jb
}, Symbol.toStringTag, { value: "Module" })), tk = "Työtila", ak = "Tili", ik = "Osoite", sk = "Agentit", ok = "Laitteet", rk = "yhdistetty", lk = "Vahvistettu", ck = "Peruuta", uk = "Etusivu", dk = "Instanssit", hk = "Luovutukset", fk = "Asiat", pk = "Historia", gk = "Pieces", mk = "Asetukset", vk = "Henkilökunta", yk = "Ilmoitukset", bk = "käytössä", kk = "Tarkistetaan", xk = "Ei yhtään", wk = "lisätty", Sk = "Sormenjälki", jk = "Kieli", Ck = "Aktiivinen", zk = "Vanhentunut", Ak = "Peruttu", Tk = "Pääsy", Nk = "Vanhenee", Rk = "Käyttöalueet", Ek = "Voimassa", Dk = "yhdistetty", _k = "peruttu", Mk = "vanhenee", Ok = "vanhentunut", Bk = "Peru", Uk = "Tuntematon", Lk = "Lataa", qk = "Kopioi", Hk = "Valmis", $k = "Luotu", Yk = "Poista", Gk = "Sähköposti", Kk = "Pois", Qk = "Työkaluvihjeet", Pk = "Sanasto", Vk = "Järjestelmä", Zk = "Vaalea", Xk = "Tumma", Ik = "Hylkää", Fk = "Muokkaa", Jk = "Tuo", Wk = "Korostus", e0 = "Tausta", n0 = "Pinta", t0 = "Teksti", a0 = "Reuna", i0 = "Vaimennettu", s0 = "Nimi", o0 = "Perusta", r0 = "Kuvio", l0 = "Voimakkuus", c0 = "Esikatselu", u0 = "merkkiä", wA = {
  Workspace: tk,
  Account: ak,
  "Keys & access": "Avaimet ja käyttöoikeudet",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "Kaikki, mikä voi toimia sinun nimissäsi, yhdessä paikassa. Koodit ja tunnisteet näytetään kerran luotaessa ja tallennetaan vain tiivisteinä. Dashissa tehdyt muutokset näkyvät toimintalokissasi.",
  "On this page": "Tällä sivulla",
  "Sign-in": "Kirjautuminen",
  "Recovery codes": "Palautuskoodit",
  Address: ik,
  Agents: sk,
  Devices: ok,
  "Instance connections": "Instanssien yhteydet",
  "Signing-key backups": "Allekirjoitusavainten varmuuskopiot",
  "Session history": "Istuntohistoria",
  "You're back in. Secure your account now": "Pääsit takaisin. Suojaa tilisi nyt",
  "You signed in with a recovery code, and every other browser was signed out. For 15 minutes you can make these changes without a passkey:": "Kirjauduit palautuskoodilla, ja kaikki muut selaimet kirjattiin ulos. Voit tehdä nämä muutokset 15 minuutin ajan ilman pääsyavainta:",
  "Add a passkey": "Lisää pääsyavain",
  "on this device, and remove the one on a device you lost.": "tälle laitteelle ja poista kadonneen laitteen pääsyavain.",
  "Change the address": "Vaihda osoite",
  "if you can no longer read its mail.": "jos et enää pääse lukemaan sen sähköpostia.",
  "Make new recovery codes": "Luo uudet palautuskoodit",
  "if few are left or someone may have seen them.": "jos koodeja on vähän jäljellä tai joku on voinut nähdä ne.",
  "Follow your device's prompt…": "Seuraa laitteesi ohjeita…",
  "Sending…": "Lähetetään…",
  "Check {email}. Open the link in this browser, then make the change within 15 minutes.": "Tarkista {email}. Avaa linkki tässä selaimessa ja tee muutos 15 minuutin kuluessa.",
  "Sign-in and passkeys": "Kirjautuminen ja pääsyavaimet",
  "No passkey": "Ei pääsyavainta",
  "Your passkeys belong to your ragbaz.cc account and work here and on ragbaz.cc. Approving decisions, pairing devices and changing keys need one.": "Pääsyavaimesi kuuluvat ragbaz.cc-tiliisi ja toimivat täällä ja ragbaz.cc:ssä. Päätösten hyväksyminen, laiteparien muodostaminen ja avainten muuttaminen vaativat pääsyavaimen.",
  "{n} registered.": "Rekisteröity: {n}.",
  "None yet. Add one so you can approve and confirm changes.": "Ei vielä yhtään. Lisää pääsyavain, jotta voit hyväksyä ja vahvistaa muutoksia.",
  "This session": "Tämä istunto",
  "Recently confirmed: changes to keys and roles go through now.": "Vahvistettu äskettäin: avainten ja roolien muutokset tehdään heti.",
  "Not recently confirmed: changes to keys and roles ask for your passkey first.": "Ei vahvistettu äskettäin: avainten ja roolien muutokset pyytävät ensin pääsyavaintasi.",
  "Not recently confirmed: sign in again, by an emailed link or a recovery code, before you change keys or add a passkey.": "Ei vahvistettu äskettäin: kirjaudu uudelleen sähköpostilinkillä tai palautuskoodilla, ennen kuin muutat avaimia tai lisäät pääsyavaimen.",
  "Passkey added.": "Pääsyavain lisätty.",
  "Add another passkey": "Lisää toinen pääsyavain",
  "Confirmed.": "Vahvistettu.",
  "Confirm it’s me now": "Vahvista nyt, että se olen minä",
  "This browser cannot use passkeys.": "Tämä selain ei voi käyttää pääsyavaimia.",
  "Email me a sign-in link": "Lähetä minulle kirjautumislinkki sähköpostilla",
  "None to manage": "Ei hallittavia",
  "{n} connected": "Yhdistetty: {n}",
  "{n} not connected": "Ei yhdistetty: {n}",
  "How an instance reaches Dash: a gateway token Dash uses to pull, and a push key the instance uses to send updates and collect decisions. Each lives with its instance.": "Näin instanssi saa yhteyden Dashiin: yhdyskäytävän tunniste, jolla Dash hakee tietoja, ja lähetysavain, jolla instanssi lähettää päivityksiä ja noutaa päätöksiä. Kumpikin kuuluu omaan instanssiinsa.",
  connected: rk,
  "not connected": "ei yhdistetty",
  "Manage connection": "Hallitse yhteyttä",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "Et omista etkä ylläpidä yhtään instanssia. Omistajat ja ylläpitäjät hallitsevat yhteyttä.",
  "Check your new address for a confirmation link.": "Etsi vahvistuslinkki uudesta osoitteestasi.",
  "Sign-in address": "Kirjautumisosoite",
  "Sign-in e-mail address": "Sähköpostiosoite kirjautumista varten",
  Confirmed: lk,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "Dashin ja Piecesin käyttämälle ragbaz.cc-tilillesi kirjaudutaan tähän osoitteeseen lähetettävillä linkeillä. Uusi osoite tulee voimaan, kun se on vahvistettu linkillä, ja vanhaan osoitteeseen ilmoitetaan asiasta.",
  "New address": "Uusi osoite",
  "Send confirmation link": "Lähetä vahvistuslinkki",
  Cancel: ck,
  "Change address": "Vaihda osoite",
  Home: uk,
  Instances: dk,
  "Fleet CI & artifacts": "CI ja artefaktit",
  Handoffs: hk,
  Cases: fk,
  History: pk,
  Pieces: gk,
  "Main menu": "Päävalikko",
  new: "uutta",
  "Account menu": "Tilivalikko",
  "We couldn't load your account.": "Tiliäsi ei voitu ladata.",
  "Try again": "Yritä uudelleen",
  "Loading your workspace…": "Ladataan työtilaasi…",
  "We couldn't refresh your account.": "Tiliäsi ei voitu päivittää.",
  "The information below may be out of date.": "Alla olevat tiedot voivat olla vanhentuneita.",
  "Pair a device": "Muodosta laitepari",
  "A device asked to pair with your Dash account. Sign in to review and approve it.": "Laite pyysi laiteparia Dash-tilisi kanssa. Kirjaudu sisään, niin voit tarkistaa ja hyväksyä sen.",
  "Signing out…": "Kirjaudutaan ulos…",
  "Could not sign out. Please try again.": "Uloskirjautuminen ei onnistunut. Yritä uudelleen.",
  "No passkey yet": "Ei vielä pääsyavainta",
  Settings: mk,
  Staff: vk,
  "Sign out": "Kirjaudu ulos",
  "Notifications enabled for this account on this browser.": "Tämän tilin ilmoitukset ovat käytössä tässä selaimessa.",
  "Notifications disabled on this browser.": "Ilmoitukset on poistettu käytöstä tässä selaimessa.",
  Notifications: yk,
  "Web Push is unavailable in this browser. Your inbox on the home page still has everything; on some phones, install Dash on the home screen first.": "Web Push ei ole käytettävissä tässä selaimessa. Etusivun saapuneissa on silti kaikki. Joissakin puhelimissa Dash on ensin asennettava aloitusnäyttöön.",
  "Push delivery is not configured on this server. Your inbox still has everything.": "Push-ilmoituksia ei ole määritetty tällä palvelimella. Saapuneissa on silti kaikki.",
  "Get a notification on this browser when something arrives. Permission is asked only when you enable it; signing out turns it off.": "Saat ilmoituksen tähän selaimeen, kun jotakin saapuu. Lupaa pyydetään vasta, kun otat ilmoitukset käyttöön. Uloskirjautuminen poistaa ne käytöstä.",
  "Enable notifications on this browser": "Ota ilmoitukset käyttöön tässä selaimessa",
  "Disable notifications on this browser": "Poista ilmoitukset käytöstä tässä selaimessa",
  "Delivery: {pending} pending, {accepted} accepted by the provider, {failed} stopped after failure.": "Toimitus: {pending} odottaa, {accepted} palveluntarjoajan vastaanottamaa, {failed} pysäytetty virheen jälkeen.",
  "{n} canceled by re-enrollment.": "Peruttu uuden rekisteröinnin vuoksi: {n}.",
  "Accepted is not the same as seen.": "Vastaanotettu ei tarkoita nähtyä.",
  "Retries happen on activity, not while idle.": "Uusia yrityksiä tehdään toiminnan yhteydessä, ei lepotilassa.",
  "Registered browsers": "Rekisteröidyt selaimet",
  enabled: bk,
  "provider unavailable": "palveluntarjoaja ei käytettävissä",
  "Remove subscription": "Poista tilaus",
  "This browser": "Tämä selain",
  "Key created. Pin its public key in your Rebekah instance (below).": "Avain luotu. Kiinnitä sen julkinen avain Rebekah-instanssiisi (alla).",
  "This browser cannot make X25519 keys.": "Tämä selain ei voi luoda X25519-avaimia.",
  "Session history keys": "Istuntohistorian avaimet",
  Checking: kk,
  "{n} active": "Aktiivisia: {n}",
  None: xk,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Rebekah-instanssi voi lähettää sinulle istuntohistoriansa sinetöitynä jollekin näistä avaimista. Vain selain, jossa on yksityinen avain, voi avata sen. Dash tallentaa salatun tekstin eikä voi lukea sitä.",
  added: wk,
  "private key in this browser": "yksityinen avain tässä selaimessa",
  "private key in another browser": "yksityinen avain toisessa selaimessa",
  Fingerprint: Sk,
  "Pin it in Rebekah:": "Kiinnitä se Rebekahiin:",
  "Revoke (deletes its sealed histories)": "Peru (poistaa avaimelle sinetöidyt historiat)",
  "Key label": "Avaimen nimi",
  "Label, e.g. laptop": "Nimi, esim. kannettava",
  "Create key in this browser": "Luo avain tässä selaimessa",
  "Choose an encrypted Pieces signing-key backup of at most 8 KiB.": "Valitse salattu Pieces-allekirjoitusavaimen varmuuskopio, enintään 8 KiB.",
  "Choose an original encrypted Pieces signing-key backup. Plaintext, damaged and unsupported formats are refused.": "Valitse alkuperäinen salattu Pieces-allekirjoitusavaimen varmuuskopio. Salaamattomia, vioittuneita ja muita kuin tuettuja muotoja ei hyväksytä.",
  "Encrypted backup selected locally. Nothing uploaded or unlocked.": "Salattu varmuuskopio valittu paikallisesti. Mitään ei ladattu palvelimelle eikä avattu.",
  "Encrypted backup download requested. In Pieces’ key workshop, restore this file with its separate passphrase. No signing consent was transferred.": "Salatun varmuuskopion lataus pyydetty. Palauta tiedosto Piecesin avainpajassa sen omalla tunnuslauseella. Allekirjoitussuostumusta ei siirretty.",
  "Keystores · encrypted signing keys": "Avainsäilöt · salatut allekirjoitusavaimet",
  "Not listed yet": "Ei vielä haettu",
  "{n} stored": "Tallennettu: {n}",
  "None stored": "Ei tallennettuja",
  "Encrypted Pieces signing-key backups": "Salatut Pieces-allekirjoitusavainten varmuuskopiot",
  ", kept in your RBQ repository so your devices can fetch them. Dash never sees the passphrase or unlocks a key.": ", tallessa RBQ-arkistossasi, jotta laitteesi voivat hakea ne. Dash ei koskaan näe tunnuslausetta eikä avaa avainta.",
  "bytes · stored": "tavua · tallennettu",
  "Download encrypted backup for Pieces": "Lataa salattu varmuuskopio Piecesiä varten",
  "More keystores": "Lisää avainsäilöjä",
  "Store a backup": "Tallenna varmuuskopio",
  "Choose an encrypted Pieces backup": "Valitse salattu Pieces-varmuuskopio",
  "I choose to upload this encrypted backup to my account’s append-only RBQ repository. Copies cannot be erased or recalled here.": "Haluan ladata tämän salatun varmuuskopion tilini RBQ-arkistoon, johon voi vain lisätä. Kopioita ei voi poistaa tai kutsua takaisin täällä.",
  "Encrypted backup stored in RBQ. No key was unlocked and nothing was signed.": "Salattu varmuuskopio tallennettu RBQ:hun. Yhtään avainta ei avattu eikä mitään allekirjoitettu.",
  "Store encrypted backup": "Tallenna salattu varmuuskopio",
  "Plaintext keys and other formats are refused. Passing the format check is not proof of identity or of a working recovery.": "Salaamattomia avaimia ja muita muotoja ei hyväksytä. Muototarkistuksen läpäisy ei todista henkilöllisyyttä eikä palautuksen toimivuutta.",
  "List my encrypted keystores": "Näytä salatut avainsäilöni",
  "Open Pieces’ key workshop ↗": "Avaa Piecesin avainpaja ↗",
  "Restore and sign in the workshop. Signing in, syncing, downloading or unlocking a key never grants signing consent.": "Palauta ja allekirjoita avainpajassa. Kirjautuminen, synkronointi, avaimen lataaminen tai avaaminen ei koskaan anna suostumusta allekirjoitukseen.",
  Language: jk,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "Dashissa ei ole vielä tekstejä kielellä {language}, joten ne näytetään kielellä {shown}.",
  "* No texts yet: another language is shown.": "* Ei vielä tekstejä: näytetään toinen kieli.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "Nämä tekstit on käännetty koneellisesti, eikä niitä ole tarkistettu. Jos jokin on epäselvää, englannin- tai ruotsinkielinen teksti on voimassa.",
  "Checking…": "Tarkistetaan…",
  "Expires soon": "Vanhenee pian",
  Active: Ck,
  "Not created": "Ei luotu",
  Expired: zk,
  Revoked: Ak,
  "Could not copy automatically. Select the URL and copy it.": "Automaattinen kopiointi ei onnistunut. Valitse URL-osoite ja kopioi se.",
  "Revoke your MCP credential? Every agent using it stops working at once.": "Perutaanko MCP-tunnuksesi? Kaikki sitä käyttävät agentit lakkaavat heti toimimasta.",
  "Agents (MCP)": "Agentit (MCP)",
  "Your MCP access": "MCP-käyttöoikeutesi",
  "One bearer credential lets an MCP client (an agent) read what you can read in Dash. Your current roles apply on every call.": "Yhdellä tunnuksella MCP-asiakas (agentti) voi lukea sen, minkä sinä voit lukea Dashissa. Nykyiset roolisi ovat voimassa jokaisessa kutsussa.",
  "Server URL": "Palvelimen URL",
  "Your MCP server URL": "MCP-palvelimesi URL",
  "Click to copy your MCP URL": "Kopioi MCP-URL napsauttamalla",
  "Copy MCP URL": "Kopioi MCP-URL",
  "URL copied": "URL kopioitu",
  Reaches: Tk,
  "your instances, Frog snapshots and permitted audit logs": "instanssisi, Frog-tilannekuvat ja sallitut tarkastuslokit",
  ", your private artifacts": ", yksityiset artefaktisi",
  ", your RBQ repository": ", RBQ-arkistosi",
  "your personal handoffs, with the same token. Not a second credential.": "henkilökohtaiset luovutuksesi samalla tunnisteella. Ei toinen tunnus.",
  Expires: Nk,
  "Copy this now. It is shown only once.": "Kopioi tämä nyt. Se näytetään vain kerran.",
  "Put it in your MCP client’s configuration:": "Lisää se MCP-asiakkaasi asetuksiin:",
  Scopes: Rk,
  "(change them by rotating)": "(muuta niitä kierrättämällä tunnus)",
  "Read my private artifacts, piece source and provenance": "Lukea yksityisiä artefaktejani, tekstien lähteitä ja alkuperätietoja",
  "List, read and append to my private RBQ repository (never overwrite or delete)": "Listata, lukea ja lisätä yksityiseen RBQ-arkistooni (ei koskaan korvata tai poistaa)",
  "For RBQ, ask the client to call": "Pyydä asiakasta RBQ:ta varten kutsumaan",
  ", then use": "ja käyttämään sitten",
  "RBQ describe command": "RBQ-kuvauskomento",
  "Keep the token in an owner-only file.": "Säilytä tunniste tiedostossa, jota vain omistaja voi lukea.",
  "Rotate MCP URL and credential": "Kierrätä MCP-URL ja tunnus",
  "Create MCP credential": "Luo MCP-tunnus",
  "Revoke MCP access": "Peru MCP-käyttöoikeus",
  "Never grants signing, key export, approval or publication. Rotating replaces the URL and token; the old ones stop at once.": "Ei koskaan anna oikeutta allekirjoittaa, viedä avaimia, hyväksyä tai julkaista. Kierrätys korvaa URL-osoitteen ja tunnisteen, ja vanhat lakkaavat heti toimimasta.",
  "Color theme": "Väriteema",
  "Explorer (navy and amber)": "Explorer (laivastonsininen ja meripihka)",
  "see your repository’s description": "nähdä arkistosi kuvauksen",
  "list objects": "listata objekteja",
  "read objects": "lukea objekteja",
  "add new objects (never change or delete)": "lisätä uusia objekteja (ei koskaan muuttaa tai poistaa)",
  "send this Rebekah instance’s views, receive its queued human decisions and report results": "lähettää tämän Rebekah-instanssin näkymät, vastaanottaa sen jonossa olevat ihmisen tekemät päätökset ja ilmoittaa tulokset",
  "{n} hours": "{n} tuntia",
  "1 day": "1 päivä",
  "{n} days": "{n} päivää",
  "This pairing can no longer be approved: it expired, was cancelled, or was already approved.": "Tätä laiteparia ei voi enää hyväksyä: se vanheni, peruttiin tai on jo hyväksytty.",
  "Passkey approval is not available on this Dash yet, so pairing cannot be approved. Nothing was approved.": "Pääsyavaimella hyväksyminen ei ole vielä käytettävissä tässä Dashissa, joten laiteparia ei voi hyväksyä. Mitään ei hyväksytty.",
  "Dash could not verify that passkey for your account. Nothing was approved.": "Dash ei voinut varmistaa tilisi pääsyavainta. Mitään ei hyväksytty.",
  "Sign in again, then retry.": "Kirjaudu uudelleen ja yritä sitten uudestaan.",
  "There is no such pairing request. Check the link the device showed.": "Tällaista laiteparipyyntöä ei ole. Tarkista laitteen näyttämä linkki.",
  "Loading the request…": "Ladataan pyyntöä…",
  "Back to Dash": "Takaisin Dashiin",
  "asks for its own Rebekah connector credential.": "pyytää omaa Rebekah-liittimen tunnusta.",
  "asks for its own credential to your private RBQ repository.": "pyytää omaa tunnusta yksityiseen RBQ-arkistoosi.",
  "Matching code": "Vertailukoodi",
  "If you approve, it may:": "Jos hyväksyt, se saa:",
  For: Ek,
  "Only for the existing instance you select below, never for object storage, instance creation, membership administration or MCP. Existing push credentials are not rotated.": "Vain alla valitsemaasi olemassa olevaan instanssiin, ei koskaan objektitallennukseen, instanssien luontiin, jäsenyyksien hallintaan tai MCP:hen. Olemassa olevia lähetysavaimia ei vaihdeta.",
  "Only in your RBQ repository. Not your MCP link, artifacts or instances. Your repository is private to your account, not end-to-end encrypted.": "Vain RBQ-arkistossasi. Ei MCP-linkkiäsi, artefaktejasi eikä instanssejasi. Arkistosi on yksityinen tilillesi, mutta sitä ei ole salattu päästä päähän.",
  "You can revoke it any time under Keys & access → Devices.": "Voit perua sen milloin tahansa kohdassa Avaimet ja käyttöoikeudet → Laitteet.",
  "Linked instance ID:": "Linkitetyn instanssin tunnus:",
  "Request expires": "Pyyntö vanhenee",
  "Existing Rebekah instance": "Olemassa oleva Rebekah-instanssi",
  "Select an instance you administer": "Valitse ylläpitämäsi instanssi",
  "No eligible existing Rebekah instance. Ask an owner to grant connector access first.": "Sopivaa Rebekah-instanssia ei ole. Pyydä ensin omistajalta oikeus yhteyteen.",
  "The device shows the same code,": "Laite näyttää saman koodin,",
  ", and I started this pairing.": ", ja minä aloitin tämän laiteparin.",
  "This browser cannot use passkeys, which approval requires.": "Tämä selain ei voi käyttää pääsyavaimia, joita hyväksyminen vaatii.",
  "Approval needs a passkey for your account. Add one under your account, then come back to this page.": "Hyväksyminen vaatii tilisi pääsyavaimen. Lisää sellainen tilisi asetuksissa ja palaa sitten tälle sivulle.",
  "Waiting for your passkey…": "Odotetaan pääsyavaintasi…",
  "Approve with passkey": "Hyväksy pääsyavaimella",
  "Not mine, leave it": "Ei minun, jätä hyväksymättä",
  "If the codes differ, or you did not start this, do not approve. An unapproved request expires on its own.": "Jos koodit eroavat tai et aloittanut tätä itse, älä hyväksy. Hyväksymätön pyyntö vanhenee itsestään.",
  "Approved. Waiting for the device to collect its credential…": "Hyväksytty. Odotetaan, että laite noutaa tunnuksensa…",
  "Paired. The device has its credential; it is listed under Keys & access → Devices.": "Laitepari muodostettu. Laitteella on tunnuksensa. Se näkyy kohdassa Avaimet ja käyttöoikeudet → Laitteet.",
  "The device cancelled this pairing.": "Laite perui tämän laiteparin.",
  "This pairing’s credential was revoked.": "Tämän laiteparin tunnus on peruttu.",
  "This request expired. Start pairing again on the device.": "Tämä pyyntö vanheni. Aloita laiteparin muodostus uudelleen laitteella.",
  "None paired": "Ei laitepareja",
  "{n} active · {soon} expiring soon": "Aktiivisia: {n} · vanhenee pian: {soon}",
  "Revoke {device}? It stops syncing at once; your other devices keep working.": "Perutaanko {device}? Sen synkronointi loppuu heti. Muut laitteesi toimivat edelleen.",
  "Devices (RBQ sync)": "Laitteet (RBQ-synkronointi)",
  "Paired devices": "Yhdistetyt laitteet",
  "Each device you approve gets its own scoped credential: to your private RBQ repository, or as a Rebekah instance's connector. Revoking one stops only that device.": "Jokainen hyväksymäsi laite saa oman rajatun tunnuksen: yksityiseen RBQ-arkistoosi tai Rebekah-instanssin liittimeksi. Yhden peruminen pysäyttää vain sen laitteen.",
  "On the device you want to connect, choose one starting point.": "Valitse yksi aloitustapa laitteella, jonka haluat yhdistää.",
  "Browser, Chromebook or iPhone: open": "Selain, Chromebook tai iPhone: avaa",
  ", then": ", sitten",
  "Android app: open": "Android-sovellus: avaa",
  "Linux terminal: run": "Linux-pääte: suorita",
  "or schedule": "tai ajasta",
  "It shows a code and a link to": "Se näyttää koodin ja linkin osoitteeseen",
  "Open the link here, signed in.": "Avaa linkki tässä selaimessa sisäänkirjautuneena.",
  "Approve with your passkey only if both codes match. Return to the requesting device. In RebSync Files choose “I approved · finish pairing”.": "Hyväksy pääsyavaimellasi vain, jos molemmat koodit täsmäävät. Palaa pyynnön tehneeseen laitteeseen. Valitse RebSync Filesissa “I approved · finish pairing”.",
  "Loading…": "Ladataan…",
  "No paired devices yet.": "Ei vielä yhdistettyjä laitteita.",
  paired: Dk,
  revoked: _k,
  expires: Mk,
  expired: Ok,
  "Revoke {device}": "Peru {device}",
  Revoke: Bk,
  "Hide {n} revoked or expired": "Piilota perutut tai vanhentuneet ({n})",
  "Show {n} revoked or expired": "Näytä perutut tai vanhentuneet ({n})",
  Unknown: Uk,
  "{n} of {total} left": "{n}/{total} jäljellä",
  "RAGBAZ recovery codes": "RAGBAZ-palautuskoodit",
  'Each code signs in once at https://dash.ragbaz.cc: choose "Lost access? Use a recovery code".': 'Jokaisella koodilla voi kirjautua kerran osoitteessa https://dash.ragbaz.cc: valitse "Etkö pääse tilillesi? Käytä palautuskoodia".',
  "Anyone with a code and your address can take over the account. Keep this on paper or in a password manager.": "Kuka tahansa, jolla on koodi ja osoitteesi, voi ottaa tilin haltuunsa. Säilytä tämä paperilla tai salasanojen hallinnassa.",
  "These codes do not open encrypted files.": "Nämä koodit eivät avaa salattuja tiedostoja.",
  "Make new recovery codes? The ones you have now stop working.": "Luodaanko uudet palautuskoodit? Nykyiset koodisi lakkaavat toimimasta.",
  "Copied. Paste it into your password manager.": "Kopioitu. Liitä se salasanojen hallintaan.",
  "Could not copy. Download the codes or write them down instead.": "Kopiointi ei onnistunut. Lataa koodit tai kirjoita ne muistiin.",
  "Ten one-time codes for when you lose your passkey, device, mailbox or password. With your address, one code signs you in so you can add a new passkey and change the address.": "Kymmenen kertakäyttöistä koodia siltä varalta, että menetät pääsyavaimesi, laitteesi, sähköpostisi tai salasanasi. Osoitteesi ja yksi koodi kirjaavat sinut sisään, jotta voit lisätä uuden pääsyavaimen ja vaihtaa osoitteen.",
  "Your new recovery codes": "Uudet palautuskoodisi",
  "Save these now. They are shown only once.": "Tallenna nämä nyt. Ne näytetään vain kerran.",
  "Keep them on paper or in a password manager, not only on this device. Anyone with a code and your address can take over the account.": "Säilytä ne paperilla tai salasanojen hallinnassa, ei vain tällä laitteella. Kuka tahansa, jolla on koodi ja osoitteesi, voi ottaa tilin haltuunsa.",
  "ragbaz-recovery-codes.txt": "ragbaz-palautuskoodit.txt",
  Download: Lk,
  Copy: qk,
  "I have saved the codes": "Olen tallentanut koodit",
  Done: Hk,
  Made: $k,
  "Make new codes": "Luo uudet koodit",
  "Create recovery codes": "Luo palautuskoodit",
  "The codes do not open encrypted files, such as key backups and cases. Those need their own password or file code.": "Koodit eivät avaa salattuja tiedostoja, kuten avainten varmuuskopioita ja asioita. Ne tarvitsevat oman salasanansa tai tiedostokoodinsa.",
  "Remove your only passkey? You will then sign in by email link or recovery code.": "Poistetaanko ainoa pääsyavaimesi? Kirjaudut sen jälkeen sähköpostilinkillä tai palautuskoodilla.",
  "Remove {passkey}? It stops working at once, also on ragbaz.cc.": "Poistetaanko {passkey}? Se lakkaa heti toimimasta, myös ragbaz.cc:ssä.",
  "this passkey": "tämä pääsyavain",
  "Passkey removed.": "Pääsyavain poistettu.",
  "That passkey was already removed.": "Pääsyavain oli jo poistettu.",
  "Your passkeys": "Pääsyavaimesi",
  "last used": "viimeksi käytetty",
  "never used": "ei koskaan käytetty",
  " · synced": " · synkronoitu",
  Remove: Yk,
  "How Dash shows things to you. Keys, passkeys and devices are under": "Miten Dash näyttää asiat sinulle. Avaimet, pääsyavaimet ja laitteet löytyvät kohdasta",
  "For sign-in, account pages and menus, in this browser. Account mail comes in English or Swedish. Other pages are in English for now, and Cases is in Swedish.": "Koskee kirjautumista, tilisivuja ja valikoita tässä selaimessa. Tilin sähköpostit tulevat englanniksi tai ruotsiksi. Muut sivut ovat toistaiseksi englanniksi, ja Asiat on ruotsiksi.",
  "Time zone": "Aikavyöhyke",
  "Times are stored in UTC and shown in this zone, for this account on every device.": "Ajat tallennetaan UTC-aikana ja näytetään tässä vyöhykkeessä tilisi kaikilla laitteilla.",
  "Workspace view": "Työtilan näkymä",
  "Times in": "Ajat vyöhykkeessä",
  "Check {email}. The link signs you in, or creates your account if you're new. It works once, for 15 minutes.": "Tarkista {email}. Linkki kirjaa sinut sisään tai luo tilin, jos olet uusi käyttäjä. Se toimii kerran 15 minuutin ajan.",
  "Cancelled, or there is no RAGBAZ passkey on this device.": "Peruutettu, tai tällä laitteella ei ole RAGBAZ-pääsyavainta.",
  "Sign in or create an account": "Kirjaudu tai luo tili",
  "One form for both. It's the same account as on": "Sama lomake molempiin. Tili on sama kuin osoitteessa",
  Email: Gk,
  "you@example.com": "sina@example.com",
  "Continue with email": "Jatka sähköpostilla",
  "Sign in with a passkey": "Kirjaudu pääsyavaimella",
  "Lost access? Use a recovery code": "Etkö pääse tilillesi? Käytä palautuskoodia",
  "Sign in with a recovery code": "Kirjaudu palautuskoodilla",
  "Your account's email, even if you can't read its mail": "Tilisi sähköpostiosoite, vaikka et pääsisi lukemaan sen viestejä",
  "Recovery code": "Palautuskoodi",
  "Sign in with the code": "Kirjaudu koodilla",
  "Display preferences saved in this browser. These do not change permissions or review decisions.": "Tähän selaimeen tallennetut näyttöasetukset. Ne eivät muuta oikeuksia eivätkä tarkistuspäätöksiä.",
  "Open task and Change Set details": "Avaa tehtävien ja muutosjoukkojen tiedot",
  "On this page (default)": "Tällä sivulla (oletus)",
  "In a dialog": "Valintaikkunassa",
  "In a new browser tab": "Uudessa selaimen välilehdessä",
  "Enable Vim navigation": "Ota Vim-navigointi käyttöön",
  "Use h/j/k/l to move, 0/$ for first/last, / to search, r to refresh and ? for help. Text fields keep their normal keys.": "Liiku näppäimillä h/j/k/l, 0/$ siirtyy ensimmäiseen/viimeiseen, / hakee, r päivittää ja ? näyttää ohjeen. Tekstikentissä näppäimet toimivat tavallisesti.",
  "Audible navigation bell": "Navigoinnin äänimerkki",
  "Play a quiet tone when navigation is unavailable. Visual feedback is always shown.": "Soita hiljainen ääni, kun navigointi ei ole mahdollista. Visuaalinen palaute näytetään aina.",
  "Passkeys are registered on ragbaz.cc and cannot be created or used from local dev. Add yours on https://dash.ragbaz.cc instead.": "Pääsyavaimet rekisteröidään ragbaz.cc:ssä, eikä niitä voi luoda tai käyttää paikallisessa kehitysympäristössä. Lisää omasi osoitteessa https://dash.ragbaz.cc.",
  "Sign-in is unavailable right now. Try again in a moment.": "Kirjautuminen ei ole juuri nyt käytettävissä. Yritä hetken kuluttua uudelleen.",
  "Please sign in, then retry.": "Kirjaudu sisään ja yritä uudelleen.",
  "For safety, sign in again, then retry.": "Kirjaudu turvallisuussyistä uudelleen ja yritä sitten uudestaan.",
  "The request failed ({status}). Please try again.": "Pyyntö epäonnistui ({status}). Yritä uudelleen.",
  "Cancelled.": "Peruutettu.",
  "This device already has a passkey for your account.": "Tällä laitteella on jo tilisi pääsyavain.",
  "The request was cancelled. Please try again.": "Pyyntö peruutettiin. Yritä uudelleen.",
  "You're offline. Reconnect and try again.": "Olet offline-tilassa. Yhdistä verkkoon ja yritä uudelleen.",
  "Couldn't reach Dash. Check your connection and try again.": "Dashiin ei saatu yhteyttä. Tarkista yhteytesi ja yritä uudelleen.",
  "Something went wrong. Please try again.": "Jokin meni vikaan. Yritä uudelleen.",
  "Related tools in Dash": "Aiheeseen liittyvät Dash-työkalut",
  "In Dash": "Dashissa",
  " (opens a new tab)": " (avautuu uuteen välilehteen)",
  "Find a tool": "Etsi työkalu",
  "Contract, key, evidence, mallar…": "Sopimus, avain, todisteet, mallar…",
  "No matches. Clear the search to see all tools.": "Ei osumia. Näet kaikki työkalut tyhjentämällä haun.",
  "Filled templates": "Täytetyt lomakkeet",
  "Shared cases": "Jaetut asiat",
  "Tools found · {n}": "Löydetyt työkalut · {n}",
  "Use a passphrase of at least {n} characters.": "Käytä vähintään {n} merkin tunnuslausetta.",
  "Key created and its backup file downloaded. Keep the file and passphrase apart; import them in another browser to open the same histories there.": "Avain luotu ja sen varmuuskopio ladattu. Säilytä tiedosto ja tunnuslause erillään; tuo ne toiseen selaimeen, niin samat historiat aukeavat siellä.",
  "That is not a key backup file.": "Tämä ei ole avaimen varmuuskopiotiedosto.",
  "Key imported. This browser can now open histories sealed to it.": "Avain tuotu. Tämä selain voi nyt avata sille sinetöidyt historiat.",
  "Key imported, but Dash has no active key with this fingerprint (revoked or another account): no histories will arrive for it.": "Avain tuotu, mutta Dashilla ei ole aktiivista avainta tällä sormenjäljellä (peruttu tai toinen tili): sille ei tule historiaa.",
  "Pin all of them in one Rebekah instance, so any of these browsers can open its history:": "Kiinnitä ne kaikki yhteen Rebekah-instanssiin, niin mikä tahansa näistä selaimista voi avata sen historian:",
  "Backup passphrase": "Varmuuskopion tunnuslause",
  "Passphrase, at least {n} characters": "Tunnuslause, vähintään {n} merkkiä",
  "Create key with a backup file": "Luo avain varmuuskopiotiedostolla",
  "Import key from a backup file": "Tuo avain varmuuskopiotiedostosta",
  "Use several keys (one per browser), all pinned in Rebekah, or create a key with a backup file and import it in another browser. A key created without a backup cannot be exported: clearing this browser’s site data loses it.": "Käytä useita avaimia (yksi selainta kohden), kaikki kiinnitettyinä Rebekahiin, tai luo avain varmuuskopiotiedostolla ja tuo se toiseen selaimeen. Ilman varmuuskopiota luotua avainta ei voi viedä: tämän selaimen sivustotietojen tyhjentäminen hävittää sen.",
  "Term help": "Termiapu",
  Off: Kk,
  Tooltips: Qk,
  "Rich (tooltips and descriptions)": "Rikas (työkaluvihjeet ja kuvaukset)",
  "How much the workspace explains its own terms, in this browser. Rich adds hover definitions and short descriptions; Tooltips keeps only the hover definitions; Off shows neither.": "Kuinka paljon työtila selittää omia termejään tässä selaimessa. Rikas lisää määritelmät osoitettaessa ja lyhyet kuvaukset; Työkaluvihjeet säilyttää vain osoitusmääritelmät; Pois ei näytä kumpaakaan.",
  Glossary: Pk,
  System: Vk,
  Light: Zk,
  Dark: Xk,
  "Check the skin — a name and valid colours are needed.": "Tarkista skini — nimi ja kelvolliset värit tarvitaan.",
  "That is not a valid skin.": "Tämä ei ole kelvollinen skini.",
  "Share link copied.": "Jakolinkki kopioitu.",
  "Your skins": "Omat skinit",
  "Background texture": "Taustakuvio",
  "A shared skin": "Jaettu skini",
  "is in this link.": "on tässä linkissä.",
  "Add it": "Lisää se",
  Dismiss: Ik,
  "No custom skins yet. Build one, or import a shared skin.": "Ei vielä omia skinejä. Luo uusi tai tuo jaettu skini.",
  Edit: Fk,
  "Share link": "Jakolinkki",
  "New skin": "Uusi skini",
  "Import file…": "Tuo tiedosto…",
  "Or paste a share link": "Tai liitä jakolinkki",
  Import: Jk,
  Accent: Wk,
  Background: e0,
  Surface: n0,
  Text: t0,
  Border: a0,
  Muted: i0,
  "Skin editor": "Skinimuokkain",
  Name: s0,
  Base: o0,
  Texture: r0,
  Intensity: l0,
  Preview: c0,
  "Save skin": "Tallenna skini",
  "Encoded into the share link and file; nothing is uploaded.": "Koodataan jakolinkkiin ja tiedostoon; mitään ei ladata palvelimelle.",
  chars: u0,
  'This browser allows notifications, but its push service refused to subscribe. In Brave, turn on "Use Google services for push messaging" under Settings → Privacy and security, then try again.': "Selain sallii ilmoitukset, mutta sen push-palvelu hylkäsi tilauksen. Ota Bravessa käyttöön ”Käytä Googlen palveluita push-viesteihin” kohdassa Asetukset → Yksityisyys ja turvallisuus ja yritä uudelleen.",
  "On: this browser gets notifications for this account.": "Päällä: tämä selain saa ilmoitukset tälle tilille.",
  "Allowed, but not connected to this account yet.": "Sallittu, mutta ei vielä yhdistetty tähän tiliin.",
  "Off in this browser.": "Pois päältä tässä selaimessa.",
  "Blocked in this browser. Allow notifications for this site in the browser's site settings, then reload.": "Estetty tässä selaimessa. Salli ilmoitukset tälle sivustolle selaimen sivustoasetuksista ja lataa sivu uudelleen.",
  "Preferred presentation": "Ensisijainen esitystapa"
}, SA = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Accent: Wk,
  Account: ak,
  Active: Ck,
  Address: ik,
  Agents: sk,
  Background: e0,
  Base: o0,
  Border: a0,
  Cancel: ck,
  Cases: fk,
  Checking: kk,
  Confirmed: lk,
  Copy: qk,
  Dark: Xk,
  Devices: ok,
  Dismiss: Ik,
  Done: Hk,
  Download: Lk,
  Edit: Fk,
  Email: Gk,
  Expired: zk,
  Expires: Nk,
  Fingerprint: Sk,
  For: Ek,
  Glossary: Pk,
  Handoffs: hk,
  History: pk,
  Home: uk,
  Import: Jk,
  Instances: dk,
  Intensity: l0,
  Language: jk,
  Light: Zk,
  Made: $k,
  Muted: i0,
  Name: s0,
  None: xk,
  Notifications: yk,
  Off: Kk,
  Pieces: gk,
  Preview: c0,
  Reaches: Tk,
  Remove: Yk,
  Revoke: Bk,
  Revoked: Ak,
  Scopes: Rk,
  Settings: mk,
  Staff: vk,
  Surface: n0,
  System: Vk,
  Text: t0,
  Texture: r0,
  Tooltips: Qk,
  Unknown: Uk,
  Workspace: tk,
  added: wk,
  chars: u0,
  connected: rk,
  default: wA,
  enabled: bk,
  expired: Ok,
  expires: Mk,
  paired: Dk,
  revoked: _k
}, Symbol.toStringTag, { value: "Module" })), d0 = "Espace de travail", h0 = "Compte", f0 = "Adresse", p0 = "Agents", g0 = "Appareils", m0 = "connectée", v0 = "Confirmée", y0 = "Annuler", b0 = "Accueil", k0 = "Instances", x0 = "Transferts", w0 = "Dossiers", S0 = "Historique", j0 = "Pieces", C0 = "Paramètres", z0 = "Équipe", A0 = "Notifications", T0 = "activé", N0 = "Vérification", R0 = "Aucune", E0 = "ajoutée", D0 = "Empreinte", _0 = "Langue", M0 = "Actif", O0 = "Expiré", B0 = "Révoqué", U0 = "Donne accès à", L0 = "Expire", q0 = "Autorisations", H0 = "Pendant", $0 = "associé", Y0 = "révoqué", G0 = "expire", K0 = "expiré", Q0 = "Révoquer", P0 = "Inconnu", V0 = "Télécharger", Z0 = "Copier", X0 = "Terminé", I0 = "Créés", F0 = "Supprimer", J0 = "E-mail", W0 = "Désactivé", ex = "Info-bulles", nx = "Glossaire", tx = "Système", ax = "Clair", ix = "Sombre", sx = "Ignorer", ox = "Modifier", rx = "Importer", lx = "Accent", cx = "Arrière-plan", ux = "Surface", dx = "Texte", hx = "Bordure", fx = "Atténué", px = "Nom", gx = "Base", mx = "Texture", vx = "Intensité", yx = "Aperçu", bx = "caractères", jA = {
  Workspace: d0,
  Account: h0,
  "Keys & access": "Clés et accès",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "Tout ce qui peut agir en votre nom, au même endroit. Les codes et jetons sont affichés une seule fois à leur création et conservés uniquement sous forme de hachage. Les modifications faites dans Dash figurent dans votre journal d’activité.",
  "On this page": "Sur cette page",
  "Sign-in": "Connexion",
  "Recovery codes": "Codes de récupération",
  Address: f0,
  Agents: p0,
  Devices: g0,
  "Instance connections": "Connexions des instances",
  "Signing-key backups": "Sauvegardes des clés de signature",
  "Session history": "Historique des sessions",
  "You're back in. Secure your account now": "Vous avez retrouvé l’accès. Sécurisez votre compte maintenant",
  "You signed in with a recovery code, and every other browser was signed out. For 15 minutes you can make these changes without a passkey:": "Vous vous êtes connecté avec un code de récupération, et tous les autres navigateurs ont été déconnectés. Pendant 15 minutes, vous pouvez faire ces modifications sans clé d’accès :",
  "Add a passkey": "Ajoutez une clé d’accès",
  "on this device, and remove the one on a device you lost.": "sur cet appareil, et supprimez celle d’un appareil perdu.",
  "Change the address": "Changez l’adresse",
  "if you can no longer read its mail.": "si vous ne pouvez plus lire ses messages.",
  "Make new recovery codes": "Créez de nouveaux codes de récupération",
  "if few are left or someone may have seen them.": "s’il en reste peu ou si quelqu’un a pu les voir.",
  "Follow your device's prompt…": "Suivez les instructions de votre appareil…",
  "Sending…": "Envoi…",
  "Check {email}. Open the link in this browser, then make the change within 15 minutes.": "Consultez {email}. Ouvrez le lien dans ce navigateur, puis faites la modification dans les 15 minutes.",
  "Sign-in and passkeys": "Connexion et clés d’accès",
  "No passkey": "Aucune clé d’accès",
  "Your passkeys belong to your ragbaz.cc account and work here and on ragbaz.cc. Approving decisions, pairing devices and changing keys need one.": "Vos clés d’accès appartiennent à votre compte ragbaz.cc et fonctionnent ici et sur ragbaz.cc. Il en faut une pour approuver des décisions, associer des appareils et modifier des clés.",
  "{n} registered.": "Enregistrées : {n}.",
  "None yet. Add one so you can approve and confirm changes.": "Aucune pour l’instant. Ajoutez-en une pour pouvoir approuver et confirmer des modifications.",
  "This session": "Cette session",
  "Recently confirmed: changes to keys and roles go through now.": "Confirmée récemment : les modifications de clés et de rôles sont appliquées directement.",
  "Not recently confirmed: changes to keys and roles ask for your passkey first.": "Pas confirmée récemment : les modifications de clés et de rôles demandent d’abord votre clé d’accès.",
  "Not recently confirmed: sign in again, by an emailed link or a recovery code, before you change keys or add a passkey.": "Pas confirmée récemment : reconnectez-vous, par un lien envoyé par e-mail ou un code de récupération, avant de modifier des clés ou d’ajouter une clé d’accès.",
  "Passkey added.": "Clé d’accès ajoutée.",
  "Add another passkey": "Ajouter une autre clé d’accès",
  "Confirmed.": "Confirmé.",
  "Confirm it’s me now": "Confirmer maintenant que c’est moi",
  "This browser cannot use passkeys.": "Ce navigateur ne peut pas utiliser de clés d’accès.",
  "Email me a sign-in link": "M’envoyer un lien de connexion",
  "None to manage": "Aucune à gérer",
  "{n} connected": "Connectées : {n}",
  "{n} not connected": "Non connectées : {n}",
  "How an instance reaches Dash: a gateway token Dash uses to pull, and a push key the instance uses to send updates and collect decisions. Each lives with its instance.": "Comment une instance communique avec Dash : un jeton de passerelle que Dash utilise pour récupérer des données, et une clé d’envoi que l’instance utilise pour envoyer des mises à jour et récupérer des décisions. Chacun reste avec son instance.",
  connected: m0,
  "not connected": "non connectée",
  "Manage connection": "Gérer la connexion",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "Vous n’êtes ni propriétaire ni administrateur d’une instance. Les propriétaires et administrateurs gèrent sa connexion.",
  "Check your new address for a confirmation link.": "Un lien de confirmation vous attend à votre nouvelle adresse.",
  "Sign-in address": "Adresse de connexion",
  "Sign-in e-mail address": "Adresse e-mail de connexion",
  Confirmed: v0,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "La connexion à votre compte ragbaz.cc, utilisé par Dash et Pieces, se fait par des liens envoyés à cette adresse. Une nouvelle adresse prend effet une fois confirmée par un lien, et l’ancienne en est informée.",
  "New address": "Nouvelle adresse",
  "Send confirmation link": "Envoyer le lien de confirmation",
  Cancel: y0,
  "Change address": "Changer l’adresse",
  Home: b0,
  Instances: k0,
  "Fleet CI & artifacts": "CI et artefacts",
  Handoffs: x0,
  Cases: w0,
  History: S0,
  Pieces: j0,
  "Main menu": "Menu principal",
  new: "nouveaux",
  "Account menu": "Menu du compte",
  "We couldn't load your account.": "Impossible de charger votre compte.",
  "Try again": "Réessayer",
  "Loading your workspace…": "Chargement de votre espace de travail…",
  "We couldn't refresh your account.": "Impossible d’actualiser votre compte.",
  "The information below may be out of date.": "Les informations ci-dessous ne sont peut-être pas à jour.",
  "Pair a device": "Associer un appareil",
  "A device asked to pair with your Dash account. Sign in to review and approve it.": "Un appareil demande à être associé à votre compte Dash. Connectez-vous pour examiner et approuver la demande.",
  "Signing out…": "Déconnexion…",
  "Could not sign out. Please try again.": "Déconnexion impossible. Veuillez réessayer.",
  "No passkey yet": "Pas encore de clé d’accès",
  Settings: C0,
  Staff: z0,
  "Sign out": "Se déconnecter",
  "Notifications enabled for this account on this browser.": "Notifications activées pour ce compte dans ce navigateur.",
  "Notifications disabled on this browser.": "Notifications désactivées dans ce navigateur.",
  Notifications: A0,
  "Web Push is unavailable in this browser. Your inbox on the home page still has everything; on some phones, install Dash on the home screen first.": "Web Push n’est pas disponible dans ce navigateur. Votre boîte de réception sur la page d’accueil contient toujours tout. Sur certains téléphones, il faut d’abord installer Dash sur l’écran d’accueil.",
  "Push delivery is not configured on this server. Your inbox still has everything.": "Les notifications push ne sont pas configurées sur ce serveur. Votre boîte de réception contient toujours tout.",
  "Get a notification on this browser when something arrives. Permission is asked only when you enable it; signing out turns it off.": "Recevez une notification dans ce navigateur quand quelque chose arrive. L’autorisation n’est demandée que lorsque vous les activez ; la déconnexion les désactive.",
  "Enable notifications on this browser": "Activer les notifications dans ce navigateur",
  "Disable notifications on this browser": "Désactiver les notifications dans ce navigateur",
  "Delivery: {pending} pending, {accepted} accepted by the provider, {failed} stopped after failure.": "Envoi : {pending} en attente, {accepted} acceptées par le fournisseur, {failed} arrêtées après échec.",
  "{n} canceled by re-enrollment.": "Annulées par un nouvel enregistrement : {n}.",
  "Accepted is not the same as seen.": "Acceptée ne veut pas dire vue.",
  "Retries happen on activity, not while idle.": "Les nouvelles tentatives ont lieu lors d’une activité, pas au repos.",
  "Registered browsers": "Navigateurs enregistrés",
  enabled: T0,
  "provider unavailable": "fournisseur indisponible",
  "Remove subscription": "Supprimer l’abonnement",
  "This browser": "Ce navigateur",
  "Key created. Pin its public key in your Rebekah instance (below).": "Clé créée. Épinglez sa clé publique dans votre instance Rebekah (ci-dessous).",
  "This browser cannot make X25519 keys.": "Ce navigateur ne peut pas créer de clés X25519.",
  "Session history keys": "Clés de l’historique des sessions",
  Checking: N0,
  "{n} active": "Actives : {n}",
  None: R0,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Une instance Rebekah peut vous envoyer son historique de sessions scellé pour l’une de ces clés. Seul un navigateur qui détient la clé privée peut l’ouvrir ; Dash conserve le texte chiffré et ne peut pas le lire.",
  added: E0,
  "private key in this browser": "clé privée dans ce navigateur",
  "private key in another browser": "clé privée dans un autre navigateur",
  Fingerprint: D0,
  "Pin it in Rebekah:": "Épinglez-la dans Rebekah :",
  "Revoke (deletes its sealed histories)": "Révoquer (supprime ses historiques scellés)",
  "Key label": "Nom de la clé",
  "Label, e.g. laptop": "Nom, p. ex. portable",
  "Create key in this browser": "Créer une clé dans ce navigateur",
  "Choose an encrypted Pieces signing-key backup of at most 8 KiB.": "Choisissez une sauvegarde chiffrée de clé de signature Pieces de 8 Kio au maximum.",
  "Choose an original encrypted Pieces signing-key backup. Plaintext, damaged and unsupported formats are refused.": "Choisissez une sauvegarde chiffrée originale de clé de signature Pieces. Les formats non chiffrés, endommagés ou non pris en charge sont refusés.",
  "Encrypted backup selected locally. Nothing uploaded or unlocked.": "Sauvegarde chiffrée sélectionnée localement. Rien n’a été envoyé ni déverrouillé.",
  "Encrypted backup download requested. In Pieces’ key workshop, restore this file with its separate passphrase. No signing consent was transferred.": "Téléchargement de la sauvegarde chiffrée demandé. Restaurez ce fichier dans l’atelier de clés de Pieces avec sa propre phrase secrète. Aucun consentement à signer n’a été transféré.",
  "Keystores · encrypted signing keys": "Coffres de clés · clés de signature chiffrées",
  "Not listed yet": "Pas encore consultés",
  "{n} stored": "Enregistrées : {n}",
  "None stored": "Aucune enregistrée",
  "Encrypted Pieces signing-key backups": "Sauvegardes chiffrées de clés de signature Pieces",
  ", kept in your RBQ repository so your devices can fetch them. Dash never sees the passphrase or unlocks a key.": ", conservées dans votre dépôt RBQ pour que vos appareils puissent les récupérer. Dash ne voit jamais la phrase secrète et ne déverrouille aucune clé.",
  "bytes · stored": "octets · enregistrée",
  "Download encrypted backup for Pieces": "Télécharger la sauvegarde chiffrée pour Pieces",
  "More keystores": "Autres coffres de clés",
  "Store a backup": "Enregistrer une sauvegarde",
  "Choose an encrypted Pieces backup": "Choisissez une sauvegarde Pieces chiffrée",
  "I choose to upload this encrypted backup to my account’s append-only RBQ repository. Copies cannot be erased or recalled here.": "Je choisis d’envoyer cette sauvegarde chiffrée dans le dépôt RBQ de mon compte, où l’on ne peut qu’ajouter. Les copies ne peuvent être ni effacées ni rappelées ici.",
  "Encrypted backup stored in RBQ. No key was unlocked and nothing was signed.": "Sauvegarde chiffrée enregistrée dans RBQ. Aucune clé n’a été déverrouillée et rien n’a été signé.",
  "Store encrypted backup": "Enregistrer la sauvegarde chiffrée",
  "Plaintext keys and other formats are refused. Passing the format check is not proof of identity or of a working recovery.": "Les clés non chiffrées et les autres formats sont refusés. Réussir le contrôle de format ne prouve ni l’identité ni que la récupération fonctionne.",
  "List my encrypted keystores": "Afficher mes coffres de clés chiffrés",
  "Open Pieces’ key workshop ↗": "Ouvrir l’atelier de clés de Pieces ↗",
  "Restore and sign in the workshop. Signing in, syncing, downloading or unlocking a key never grants signing consent.": "Restaurez et signez dans l’atelier. Se connecter, synchroniser, télécharger ou déverrouiller une clé ne vaut jamais consentement à signer.",
  Language: _0,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "Dash n’a pas encore de textes en {language} ; ils sont donc affichés en {shown}.",
  "* No texts yet: another language is shown.": "* Pas encore de textes : une autre langue est affichée.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "Ces textes ont été traduits automatiquement et n’ont pas été relus. En cas de doute, le texte anglais ou suédois fait foi.",
  "Checking…": "Vérification…",
  "Expires soon": "Expire bientôt",
  Active: M0,
  "Not created": "Non créé",
  Expired: O0,
  Revoked: B0,
  "Could not copy automatically. Select the URL and copy it.": "Copie automatique impossible. Sélectionnez l’URL et copiez-la.",
  "Revoke your MCP credential? Every agent using it stops working at once.": "Révoquer votre identifiant MCP ? Tous les agents qui l’utilisent cesseront immédiatement de fonctionner.",
  "Agents (MCP)": "Agents (MCP)",
  "Your MCP access": "Votre accès MCP",
  "One bearer credential lets an MCP client (an agent) read what you can read in Dash. Your current roles apply on every call.": "Un seul identifiant permet à un client MCP (un agent) de lire ce que vous pouvez lire dans Dash. Vos rôles actuels s’appliquent à chaque appel.",
  "Server URL": "URL du serveur",
  "Your MCP server URL": "URL de votre serveur MCP",
  "Click to copy your MCP URL": "Cliquez pour copier votre URL MCP",
  "Copy MCP URL": "Copier l’URL MCP",
  "URL copied": "URL copiée",
  Reaches: U0,
  "your instances, Frog snapshots and permitted audit logs": "vos instances, les instantanés Frog et les journaux d’audit autorisés",
  ", your private artifacts": ", vos artefacts privés",
  ", your RBQ repository": ", votre dépôt RBQ",
  "your personal handoffs, with the same token. Not a second credential.": "vos transferts personnels, avec le même jeton. Ce n’est pas un second identifiant.",
  Expires: L0,
  "Copy this now. It is shown only once.": "Copiez ceci maintenant. Ce n’est affiché qu’une fois.",
  "Put it in your MCP client’s configuration:": "Placez-le dans la configuration de votre client MCP :",
  Scopes: q0,
  "(change them by rotating)": "(modifiables en renouvelant l’identifiant)",
  "Read my private artifacts, piece source and provenance": "Lire mes artefacts privés, la source des textes et leur provenance",
  "List, read and append to my private RBQ repository (never overwrite or delete)": "Lister, lire et ajouter dans mon dépôt RBQ privé (jamais écraser ni supprimer)",
  "For RBQ, ask the client to call": "Pour RBQ, demandez au client d’appeler",
  ", then use": ", puis d’utiliser",
  "RBQ describe command": "Commande de description RBQ",
  "Keep the token in an owner-only file.": "Conservez le jeton dans un fichier lisible par son seul propriétaire.",
  "Rotate MCP URL and credential": "Renouveler l’URL et l’identifiant MCP",
  "Create MCP credential": "Créer un identifiant MCP",
  "Revoke MCP access": "Révoquer l’accès MCP",
  "Never grants signing, key export, approval or publication. Rotating replaces the URL and token; the old ones stop at once.": "N’autorise jamais la signature, l’export de clés, l’approbation ni la publication. Le renouvellement remplace l’URL et le jeton ; les anciens cessent immédiatement de fonctionner.",
  "Color theme": "Thème de couleurs",
  "Explorer (navy and amber)": "Explorer (bleu marine et ambre)",
  "see your repository’s description": "voir la description de votre dépôt",
  "list objects": "lister les objets",
  "read objects": "lire les objets",
  "add new objects (never change or delete)": "ajouter de nouveaux objets (jamais modifier ni supprimer)",
  "send this Rebekah instance’s views, receive its queued human decisions and report results": "envoyer les vues de cette instance Rebekah, recevoir ses décisions humaines en attente et rendre compte des résultats",
  "{n} hours": "{n} heures",
  "1 day": "1 jour",
  "{n} days": "{n} jours",
  "This pairing can no longer be approved: it expired, was cancelled, or was already approved.": "Cette association ne peut plus être approuvée : elle a expiré, a été annulée ou a déjà été approuvée.",
  "Passkey approval is not available on this Dash yet, so pairing cannot be approved. Nothing was approved.": "L’approbation par clé d’accès n’est pas encore disponible sur ce Dash ; l’association ne peut donc pas être approuvée. Rien n’a été approuvé.",
  "Dash could not verify that passkey for your account. Nothing was approved.": "Dash n’a pas pu vérifier cette clé d’accès pour votre compte. Rien n’a été approuvé.",
  "Sign in again, then retry.": "Reconnectez-vous, puis réessayez.",
  "There is no such pairing request. Check the link the device showed.": "Cette demande d’association n’existe pas. Vérifiez le lien affiché par l’appareil.",
  "Loading the request…": "Chargement de la demande…",
  "Back to Dash": "Retour à Dash",
  "asks for its own Rebekah connector credential.": "demande son propre identifiant de connecteur Rebekah.",
  "asks for its own credential to your private RBQ repository.": "demande son propre identifiant pour votre dépôt RBQ privé.",
  "Matching code": "Code de vérification",
  "If you approve, it may:": "Si vous approuvez, il pourra :",
  For: H0,
  "Only for the existing instance you select below, never for object storage, instance creation, membership administration or MCP. Existing push credentials are not rotated.": "Uniquement pour l’instance existante sélectionnée ci-dessous, jamais pour le stockage d’objets, la création d’instances, la gestion des membres ou MCP. Les clés d’envoi existantes ne sont pas renouvelées.",
  "Only in your RBQ repository. Not your MCP link, artifacts or instances. Your repository is private to your account, not end-to-end encrypted.": "Uniquement dans votre dépôt RBQ. Pas votre lien MCP, vos artefacts ni vos instances. Votre dépôt est privé à votre compte, mais n’est pas chiffré de bout en bout.",
  "You can revoke it any time under Keys & access → Devices.": "Vous pouvez le révoquer à tout moment sous Clés et accès → Appareils.",
  "Linked instance ID:": "ID de l’instance liée :",
  "Request expires": "La demande expire",
  "Existing Rebekah instance": "Instance Rebekah existante",
  "Select an instance you administer": "Sélectionnez une instance que vous administrez",
  "No eligible existing Rebekah instance. Ask an owner to grant connector access first.": "Aucune instance Rebekah admissible. Demandez d’abord à un propriétaire l’accès au connecteur.",
  "The device shows the same code,": "L’appareil affiche le même code,",
  ", and I started this pairing.": ", et j’ai lancé cette association.",
  "This browser cannot use passkeys, which approval requires.": "Ce navigateur ne peut pas utiliser de clés d’accès, nécessaires à l’approbation.",
  "Approval needs a passkey for your account. Add one under your account, then come back to this page.": "L’approbation nécessite une clé d’accès pour votre compte. Ajoutez-en une dans votre compte, puis revenez sur cette page.",
  "Waiting for your passkey…": "En attente de votre clé d’accès…",
  "Approve with passkey": "Approuver avec la clé d’accès",
  "Not mine, leave it": "Pas à moi, laisser",
  "If the codes differ, or you did not start this, do not approve. An unapproved request expires on its own.": "Si les codes diffèrent ou si vous n’êtes pas à l’origine de la demande, n’approuvez pas. Une demande non approuvée expire d’elle-même.",
  "Approved. Waiting for the device to collect its credential…": "Approuvé. En attente que l’appareil récupère son identifiant…",
  "Paired. The device has its credential; it is listed under Keys & access → Devices.": "Associé. L’appareil a son identifiant ; il figure sous Clés et accès → Appareils.",
  "The device cancelled this pairing.": "L’appareil a annulé cette association.",
  "This pairing’s credential was revoked.": "L’identifiant de cette association a été révoqué.",
  "This request expired. Start pairing again on the device.": "Cette demande a expiré. Relancez l’association sur l’appareil.",
  "None paired": "Aucun associé",
  "{n} active · {soon} expiring soon": "Actifs : {n} · expirent bientôt : {soon}",
  "Revoke {device}? It stops syncing at once; your other devices keep working.": "Révoquer {device} ? La synchronisation s’arrête immédiatement ; vos autres appareils continuent de fonctionner.",
  "Devices (RBQ sync)": "Appareils (synchronisation RBQ)",
  "Paired devices": "Appareils associés",
  "Each device you approve gets its own scoped credential: to your private RBQ repository, or as a Rebekah instance's connector. Revoking one stops only that device.": "Chaque appareil approuvé reçoit son propre identifiant limité : pour votre dépôt RBQ privé, ou comme connecteur d’une instance Rebekah. En révoquer un n’arrête que cet appareil.",
  "On the device you want to connect, choose one starting point.": "Sur l’appareil à connecter, choisissez un point de départ.",
  "Browser, Chromebook or iPhone: open": "Navigateur, Chromebook ou iPhone : ouvrez",
  ", then": ", puis",
  "Android app: open": "Application Android : ouvrez",
  "Linux terminal: run": "Terminal Linux : exécutez",
  "or schedule": "ou planifiez",
  "It shows a code and a link to": "Il affiche un code et un lien vers",
  "Open the link here, signed in.": "Ouvrez le lien ici, en étant connecté.",
  "Approve with your passkey only if both codes match. Return to the requesting device. In RebSync Files choose “I approved · finish pairing”.": "Approuvez avec votre clé d’accès uniquement si les deux codes correspondent. Revenez à l’appareil qui a fait la demande. Dans RebSync Files, choisissez « I approved · finish pairing ».",
  "Loading…": "Chargement…",
  "No paired devices yet.": "Aucun appareil associé pour l’instant.",
  paired: $0,
  revoked: Y0,
  expires: G0,
  expired: K0,
  "Revoke {device}": "Révoquer {device}",
  Revoke: Q0,
  "Hide {n} revoked or expired": "Masquer les révoqués ou expirés ({n})",
  "Show {n} revoked or expired": "Afficher les révoqués ou expirés ({n})",
  Unknown: P0,
  "{n} of {total} left": "Il en reste {n} sur {total}",
  "RAGBAZ recovery codes": "Codes de récupération RAGBAZ",
  'Each code signs in once at https://dash.ragbaz.cc: choose "Lost access? Use a recovery code".': "Chaque code permet une connexion sur https://dash.ragbaz.cc : choisissez « Accès perdu ? Utiliser un code de récupération ».",
  "Anyone with a code and your address can take over the account. Keep this on paper or in a password manager.": "Toute personne disposant d’un code et de votre adresse peut prendre le contrôle du compte. Conservez ceci sur papier ou dans un gestionnaire de mots de passe.",
  "These codes do not open encrypted files.": "Ces codes n’ouvrent pas les fichiers chiffrés.",
  "Make new recovery codes? The ones you have now stop working.": "Créer de nouveaux codes de récupération ? Ceux que vous avez cesseront de fonctionner.",
  "Copied. Paste it into your password manager.": "Copié. Collez-le dans votre gestionnaire de mots de passe.",
  "Could not copy. Download the codes or write them down instead.": "Copie impossible. Téléchargez les codes ou notez-les.",
  "Ten one-time codes for when you lose your passkey, device, mailbox or password. With your address, one code signs you in so you can add a new passkey and change the address.": "Dix codes à usage unique en cas de perte de votre clé d’accès, appareil, messagerie ou mot de passe. Avec votre adresse, un code vous connecte pour que vous puissiez ajouter une nouvelle clé d’accès et changer l’adresse.",
  "Your new recovery codes": "Vos nouveaux codes de récupération",
  "Save these now. They are shown only once.": "Enregistrez-les maintenant. Ils ne sont affichés qu’une fois.",
  "Keep them on paper or in a password manager, not only on this device. Anyone with a code and your address can take over the account.": "Conservez-les sur papier ou dans un gestionnaire de mots de passe, pas seulement sur cet appareil. Toute personne disposant d’un code et de votre adresse peut prendre le contrôle du compte.",
  "ragbaz-recovery-codes.txt": "ragbaz-codes-de-recuperation.txt",
  Download: V0,
  Copy: Z0,
  "I have saved the codes": "J’ai enregistré les codes",
  Done: X0,
  Made: I0,
  "Make new codes": "Créer de nouveaux codes",
  "Create recovery codes": "Créer des codes de récupération",
  "The codes do not open encrypted files, such as key backups and cases. Those need their own password or file code.": "Les codes n’ouvrent pas les fichiers chiffrés, comme les sauvegardes de clés et les dossiers. Ceux-ci ont besoin de leur propre mot de passe ou code de fichier.",
  "Remove your only passkey? You will then sign in by email link or recovery code.": "Supprimer votre seule clé d’accès ? Vous vous connecterez ensuite par un lien envoyé par e-mail ou un code de récupération.",
  "Remove {passkey}? It stops working at once, also on ragbaz.cc.": "Supprimer {passkey} ? Elle cessera immédiatement de fonctionner, y compris sur ragbaz.cc.",
  "this passkey": "cette clé d’accès",
  "Passkey removed.": "Clé d’accès supprimée.",
  "That passkey was already removed.": "Cette clé d’accès avait déjà été supprimée.",
  "Your passkeys": "Vos clés d’accès",
  "last used": "dernière utilisation",
  "never used": "jamais utilisée",
  " · synced": " · synchronisée",
  Remove: F0,
  "How Dash shows things to you. Keys, passkeys and devices are under": "Comment Dash vous présente les choses. Les clés, clés d’accès et appareils se trouvent sous",
  "For sign-in, account pages and menus, in this browser. Account mail comes in English or Swedish. Other pages are in English for now, and Cases is in Swedish.": "Pour la connexion, les pages du compte et les menus, dans ce navigateur. Les e-mails du compte sont en anglais ou en suédois. Les autres pages sont pour l’instant en anglais, et Dossiers est en suédois.",
  "Time zone": "Fuseau horaire",
  "Times are stored in UTC and shown in this zone, for this account on every device.": "Les heures sont conservées en UTC et affichées dans ce fuseau, pour ce compte sur tous les appareils.",
  "Workspace view": "Affichage de l’espace de travail",
  "Times in": "Heures en",
  "Check {email}. The link signs you in, or creates your account if you're new. It works once, for 15 minutes.": "Consultez {email}. Le lien vous connecte, ou crée votre compte si vous êtes nouveau. Il fonctionne une fois, pendant 15 minutes.",
  "Cancelled, or there is no RAGBAZ passkey on this device.": "Annulé, ou aucune clé d’accès RAGBAZ sur cet appareil.",
  "Sign in or create an account": "Se connecter ou créer un compte",
  "One form for both. It's the same account as on": "Un seul formulaire pour les deux. C’est le même compte que sur",
  Email: J0,
  "you@example.com": "vous@example.com",
  "Continue with email": "Continuer avec l’e-mail",
  "Sign in with a passkey": "Se connecter avec une clé d’accès",
  "Lost access? Use a recovery code": "Accès perdu ? Utiliser un code de récupération",
  "Sign in with a recovery code": "Se connecter avec un code de récupération",
  "Your account's email, even if you can't read its mail": "L’adresse e-mail de votre compte, même si vous ne pouvez pas lire ses messages",
  "Recovery code": "Code de récupération",
  "Sign in with the code": "Se connecter avec le code",
  "Display preferences saved in this browser. These do not change permissions or review decisions.": "Préférences d’affichage enregistrées dans ce navigateur. Elles ne changent ni les autorisations ni les décisions de revue.",
  "Open task and Change Set details": "Ouvrir les détails des tâches et des ensembles de modifications",
  "On this page (default)": "Sur cette page (par défaut)",
  "In a dialog": "Dans une boîte de dialogue",
  "In a new browser tab": "Dans un nouvel onglet du navigateur",
  "Enable Vim navigation": "Activer la navigation Vim",
  "Use h/j/k/l to move, 0/$ for first/last, / to search, r to refresh and ? for help. Text fields keep their normal keys.": "Utilisez h/j/k/l pour vous déplacer, 0/$ pour le premier/dernier, / pour chercher, r pour actualiser et ? pour l’aide. Dans les champs de texte, les touches gardent leur fonction habituelle.",
  "Audible navigation bell": "Signal sonore de navigation",
  "Play a quiet tone when navigation is unavailable. Visual feedback is always shown.": "Émet un son discret quand la navigation est impossible. Un retour visuel est toujours affiché.",
  "Passkeys are registered on ragbaz.cc and cannot be created or used from local dev. Add yours on https://dash.ragbaz.cc instead.": "Les clés d’accès sont enregistrées sur ragbaz.cc et ne peuvent être ni créées ni utilisées en développement local. Ajoutez la vôtre sur https://dash.ragbaz.cc.",
  "Sign-in is unavailable right now. Try again in a moment.": "La connexion est indisponible pour le moment. Réessayez dans un instant.",
  "Please sign in, then retry.": "Veuillez vous connecter, puis réessayer.",
  "For safety, sign in again, then retry.": "Par sécurité, reconnectez-vous, puis réessayez.",
  "The request failed ({status}). Please try again.": "La demande a échoué ({status}). Veuillez réessayer.",
  "Cancelled.": "Annulé.",
  "This device already has a passkey for your account.": "Cet appareil a déjà une clé d’accès pour votre compte.",
  "The request was cancelled. Please try again.": "La demande a été annulée. Veuillez réessayer.",
  "You're offline. Reconnect and try again.": "Vous êtes hors ligne. Reconnectez-vous et réessayez.",
  "Couldn't reach Dash. Check your connection and try again.": "Impossible de joindre Dash. Vérifiez votre connexion et réessayez.",
  "Something went wrong. Please try again.": "Une erreur s’est produite. Veuillez réessayer.",
  "Related tools in Dash": "Outils associés dans Dash",
  "In Dash": "Dans Dash",
  " (opens a new tab)": " (ouvre un nouvel onglet)",
  "Find a tool": "Rechercher un outil",
  "Contract, key, evidence, mallar…": "Contrat, clé, preuve, mallar…",
  "No matches. Clear the search to see all tools.": "Aucun résultat. Effacez la recherche pour voir tous les outils.",
  "Filled templates": "Modèles remplis",
  "Shared cases": "Dossiers partagés",
  "Tools found · {n}": "Outils trouvés · {n}",
  "Use a passphrase of at least {n} characters.": "Utilisez une phrase de passe d’au moins {n} caractères.",
  "Key created and its backup file downloaded. Keep the file and passphrase apart; import them in another browser to open the same histories there.": "Clé créée et fichier de sauvegarde téléchargé. Conservez le fichier et la phrase de passe séparément ; importez-les dans un autre navigateur pour y ouvrir les mêmes historiques.",
  "That is not a key backup file.": "Ce n’est pas un fichier de sauvegarde de clé.",
  "Key imported. This browser can now open histories sealed to it.": "Clé importée. Ce navigateur peut maintenant ouvrir les historiques scellés pour elle.",
  "Key imported, but Dash has no active key with this fingerprint (revoked or another account): no histories will arrive for it.": "Clé importée, mais Dash n’a aucune clé active avec cette empreinte (révoquée ou autre compte) : aucun historique n’arrivera pour elle.",
  "Pin all of them in one Rebekah instance, so any of these browsers can open its history:": "Épinglez-les toutes dans une instance Rebekah, pour que n’importe lequel de ces navigateurs puisse ouvrir son historique :",
  "Backup passphrase": "Phrase de passe de la sauvegarde",
  "Passphrase, at least {n} characters": "Phrase de passe, au moins {n} caractères",
  "Create key with a backup file": "Créer une clé avec un fichier de sauvegarde",
  "Import key from a backup file": "Importer une clé depuis un fichier de sauvegarde",
  "Use several keys (one per browser), all pinned in Rebekah, or create a key with a backup file and import it in another browser. A key created without a backup cannot be exported: clearing this browser’s site data loses it.": "Utilisez plusieurs clés (une par navigateur), toutes épinglées dans Rebekah, ou créez une clé avec un fichier de sauvegarde et importez-la dans un autre navigateur. Une clé créée sans sauvegarde ne peut pas être exportée : effacer les données du site dans ce navigateur la fait perdre.",
  "Term help": "Aide sur les termes",
  Off: W0,
  Tooltips: ex,
  "Rich (tooltips and descriptions)": "Complet (info-bulles et descriptions)",
  "How much the workspace explains its own terms, in this browser. Rich adds hover definitions and short descriptions; Tooltips keeps only the hover definitions; Off shows neither.": "Dans quelle mesure l'espace de travail explique ses propres termes, dans ce navigateur. Complet ajoute des définitions au survol et de courtes descriptions ; Info-bulles ne garde que les définitions au survol ; Désactivé n'en affiche aucune.",
  Glossary: nx,
  System: tx,
  Light: ax,
  Dark: ix,
  "Check the skin — a name and valid colours are needed.": "Vérifiez le skin : un nom et des couleurs valides sont requis.",
  "That is not a valid skin.": "Ce n’est pas un skin valide.",
  "Share link copied.": "Lien de partage copié.",
  "Your skins": "Vos skins",
  "Background texture": "Texture de fond",
  "A shared skin": "Un skin partagé",
  "is in this link.": "se trouve dans ce lien.",
  "Add it": "L’ajouter",
  Dismiss: sx,
  "No custom skins yet. Build one, or import a shared skin.": "Aucun skin personnalisé pour l’instant. Créez-en un ou importez un skin partagé.",
  Edit: ox,
  "Share link": "Lien de partage",
  "New skin": "Nouveau skin",
  "Import file…": "Importer un fichier…",
  "Or paste a share link": "Ou collez un lien de partage",
  Import: rx,
  Accent: lx,
  Background: cx,
  Surface: ux,
  Text: dx,
  Border: hx,
  Muted: fx,
  "Skin editor": "Éditeur de skin",
  Name: px,
  Base: gx,
  Texture: mx,
  Intensity: vx,
  Preview: yx,
  "Save skin": "Enregistrer le skin",
  "Encoded into the share link and file; nothing is uploaded.": "Encodé dans le lien de partage et le fichier ; rien n’est téléversé.",
  chars: bx,
  'This browser allows notifications, but its push service refused to subscribe. In Brave, turn on "Use Google services for push messaging" under Settings → Privacy and security, then try again.': "Ce navigateur autorise les notifications, mais son service push a refusé l’abonnement. Dans Brave, activez « Utiliser les services Google pour les messages push » dans Paramètres → Confidentialité et sécurité, puis réessayez.",
  "On: this browser gets notifications for this account.": "Activé : ce navigateur reçoit les notifications de ce compte.",
  "Allowed, but not connected to this account yet.": "Autorisé, mais pas encore relié à ce compte.",
  "Off in this browser.": "Désactivé dans ce navigateur.",
  "Blocked in this browser. Allow notifications for this site in the browser's site settings, then reload.": "Bloqué dans ce navigateur. Autorisez les notifications pour ce site dans les paramètres du site du navigateur, puis rechargez.",
  "Preferred presentation": "Présentation préférée"
}, CA = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Accent: lx,
  Account: h0,
  Active: M0,
  Address: f0,
  Agents: p0,
  Background: cx,
  Base: gx,
  Border: hx,
  Cancel: y0,
  Cases: w0,
  Checking: N0,
  Confirmed: v0,
  Copy: Z0,
  Dark: ix,
  Devices: g0,
  Dismiss: sx,
  Done: X0,
  Download: V0,
  Edit: ox,
  Email: J0,
  Expired: O0,
  Expires: L0,
  Fingerprint: D0,
  For: H0,
  Glossary: nx,
  Handoffs: x0,
  History: S0,
  Home: b0,
  Import: rx,
  Instances: k0,
  Intensity: vx,
  Language: _0,
  Light: ax,
  Made: I0,
  Muted: fx,
  Name: px,
  None: R0,
  Notifications: A0,
  Off: W0,
  Pieces: j0,
  Preview: yx,
  Reaches: U0,
  Remove: F0,
  Revoke: Q0,
  Revoked: B0,
  Scopes: q0,
  Settings: C0,
  Staff: z0,
  Surface: ux,
  System: tx,
  Text: dx,
  Texture: mx,
  Tooltips: ex,
  Unknown: P0,
  Workspace: d0,
  added: E0,
  chars: bx,
  connected: m0,
  default: jA,
  enabled: T0,
  expired: K0,
  expires: G0,
  paired: $0,
  revoked: Y0
}, Symbol.toStringTag, { value: "Module" })), kx = "Рабочая область", xx = "Аккаунт", wx = "Адрес", Sx = "Агенты", jx = "Устройства", Cx = "подключён", zx = "Подтверждён", Ax = "Отмена", Tx = "Главная", Nx = "Экземпляры", Rx = "Передачи", Ex = "Дела", Dx = "История", _x = "Pieces", Mx = "Настройки", Ox = "Персонал", Bx = "Уведомления", Ux = "включено", Lx = "Проверка", qx = "Нет", Hx = "добавлен", $x = "Отпечаток", Yx = "Язык", Gx = "Активен", Kx = "Истёк", Qx = "Отозван", Px = "Даёт доступ к", Vx = "Истекает", Zx = "Права", Xx = "Срок", Ix = "связано", Fx = "отозвано", Jx = "истекает", Wx = "истекло", ew = "Отозвать", nw = "Неизвестно", tw = "Скачать", aw = "Копировать", iw = "Готово", sw = "Созданы", ow = "Удалить", rw = "Эл. почта", lw = "Выкл", cw = "Подсказки", uw = "Глоссарий", dw = "Система", hw = "Светлая", fw = "Тёмная", pw = "Отклонить", gw = "Изменить", mw = "Импорт", vw = "Акцент", yw = "Фон", bw = "Поверхность", kw = "Текст", xw = "Граница", ww = "Приглушённый", Sw = "Имя", jw = "Основа", Cw = "Текстура", zw = "Интенсивность", Aw = "Предпросмотр", Tw = "симв.", zA = {
  Workspace: kx,
  Account: xx,
  "Keys & access": "Ключи и доступ",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "Всё, что может действовать от вашего имени, в одном месте. Коды и токены показываются один раз при выдаче и хранятся только в виде хешей. Изменения, сделанные в Dash, видны в журнале действий.",
  "On this page": "На этой странице",
  "Sign-in": "Вход",
  "Recovery codes": "Коды восстановления",
  Address: wx,
  Agents: Sx,
  Devices: jx,
  "Instance connections": "Подключения экземпляров",
  "Signing-key backups": "Резервные копии ключей подписи",
  "Session history": "История сеансов",
  "You're back in. Secure your account now": "Доступ восстановлен. Защитите аккаунт сейчас",
  "You signed in with a recovery code, and every other browser was signed out. For 15 minutes you can make these changes without a passkey:": "Вы вошли с кодом восстановления, и во всех других браузерах выполнен выход. В течение 15 минут эти изменения можно сделать без ключа доступа:",
  "Add a passkey": "Добавьте ключ доступа",
  "on this device, and remove the one on a device you lost.": "на этом устройстве и удалите ключ потерянного устройства.",
  "Change the address": "Смените адрес",
  "if you can no longer read its mail.": "если вы больше не можете читать его почту.",
  "Make new recovery codes": "Создайте новые коды восстановления",
  "if few are left or someone may have seen them.": "если их осталось мало или их мог кто-то увидеть.",
  "Follow your device's prompt…": "Следуйте указаниям устройства…",
  "Sending…": "Отправка…",
  "Check {email}. Open the link in this browser, then make the change within 15 minutes.": "Проверьте {email}. Откройте ссылку в этом браузере и внесите изменение в течение 15 минут.",
  "Sign-in and passkeys": "Вход и ключи доступа",
  "No passkey": "Нет ключа доступа",
  "Your passkeys belong to your ragbaz.cc account and work here and on ragbaz.cc. Approving decisions, pairing devices and changing keys need one.": "Ваши ключи доступа принадлежат аккаунту ragbaz.cc и работают здесь и на ragbaz.cc. Ключ нужен, чтобы утверждать решения, связывать устройства и менять ключи.",
  "{n} registered.": "Зарегистрировано: {n}.",
  "None yet. Add one so you can approve and confirm changes.": "Пока нет. Добавьте ключ, чтобы утверждать и подтверждать изменения.",
  "This session": "Этот сеанс",
  "Recently confirmed: changes to keys and roles go through now.": "Недавно подтверждён: изменения ключей и ролей выполняются сразу.",
  "Not recently confirmed: changes to keys and roles ask for your passkey first.": "Давно не подтверждался: перед изменением ключей и ролей потребуется ваш ключ доступа.",
  "Not recently confirmed: sign in again, by an emailed link or a recovery code, before you change keys or add a passkey.": "Давно не подтверждался: прежде чем менять ключи или добавлять ключ доступа, войдите снова по ссылке из письма или с кодом восстановления.",
  "Passkey added.": "Ключ доступа добавлен.",
  "Add another passkey": "Добавить ещё один ключ доступа",
  "Confirmed.": "Подтверждено.",
  "Confirm it’s me now": "Подтвердить сейчас, что это я",
  "This browser cannot use passkeys.": "Этот браузер не поддерживает ключи доступа.",
  "Email me a sign-in link": "Отправить мне ссылку для входа",
  "None to manage": "Управлять нечем",
  "{n} connected": "Подключено: {n}",
  "{n} not connected": "Не подключено: {n}",
  "How an instance reaches Dash: a gateway token Dash uses to pull, and a push key the instance uses to send updates and collect decisions. Each lives with its instance.": "Как экземпляр связывается с Dash: с токеном шлюза Dash получает данные, а с ключом отправки экземпляр передаёт обновления и забирает решения. Оба относятся к своему экземпляру.",
  connected: Cx,
  "not connected": "не подключён",
  "Manage connection": "Управлять подключением",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "У вас нет экземпляров, которыми вы владеете или управляете. Подключением управляют владельцы и администраторы.",
  "Check your new address for a confirmation link.": "Ссылка для подтверждения отправлена на новый адрес.",
  "Sign-in address": "Адрес для входа",
  "Sign-in e-mail address": "Адрес эл. почты для входа",
  Confirmed: zx,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "Вход в аккаунт ragbaz.cc, который используют Dash и Pieces, выполняется по ссылкам, отправляемым на этот адрес. Новый адрес начинает действовать после подтверждения по ссылке, а на старый приходит уведомление.",
  "New address": "Новый адрес",
  "Send confirmation link": "Отправить ссылку для подтверждения",
  Cancel: Ax,
  "Change address": "Сменить адрес",
  Home: Tx,
  Instances: Nx,
  "Fleet CI & artifacts": "CI и артефакты",
  Handoffs: Rx,
  Cases: Ex,
  History: Dx,
  Pieces: _x,
  "Main menu": "Главное меню",
  new: "новых",
  "Account menu": "Меню аккаунта",
  "We couldn't load your account.": "Не удалось загрузить аккаунт.",
  "Try again": "Повторить",
  "Loading your workspace…": "Загрузка рабочего пространства…",
  "We couldn't refresh your account.": "Не удалось обновить аккаунт.",
  "The information below may be out of date.": "Сведения ниже могут быть устаревшими.",
  "Pair a device": "Связать устройство",
  "A device asked to pair with your Dash account. Sign in to review and approve it.": "Устройство запросило связь с вашим аккаунтом Dash. Войдите, чтобы проверить и одобрить запрос.",
  "Signing out…": "Выход…",
  "Could not sign out. Please try again.": "Не удалось выйти. Попробуйте ещё раз.",
  "No passkey yet": "Ключа доступа пока нет",
  Settings: Mx,
  Staff: Ox,
  "Sign out": "Выйти",
  "Notifications enabled for this account on this browser.": "Уведомления для этого аккаунта включены в этом браузере.",
  "Notifications disabled on this browser.": "Уведомления в этом браузере отключены.",
  Notifications: Bx,
  "Web Push is unavailable in this browser. Your inbox on the home page still has everything; on some phones, install Dash on the home screen first.": "Web Push недоступен в этом браузере. Во входящих на главной странице по-прежнему есть всё. На некоторых телефонах сначала нужно установить Dash на главный экран.",
  "Push delivery is not configured on this server. Your inbox still has everything.": "Push-уведомления на этом сервере не настроены. Во входящих по-прежнему есть всё.",
  "Get a notification on this browser when something arrives. Permission is asked only when you enable it; signing out turns it off.": "Получайте уведомление в этом браузере, когда что-то приходит. Разрешение запрашивается только при включении; при выходе уведомления отключаются.",
  "Enable notifications on this browser": "Включить уведомления в этом браузере",
  "Disable notifications on this browser": "Отключить уведомления в этом браузере",
  "Delivery: {pending} pending, {accepted} accepted by the provider, {failed} stopped after failure.": "Доставка: ожидают — {pending}, приняты провайдером — {accepted}, остановлены после сбоя — {failed}.",
  "{n} canceled by re-enrollment.": "Отменено из-за повторной регистрации: {n}.",
  "Accepted is not the same as seen.": "«Принято» не значит «просмотрено».",
  "Retries happen on activity, not while idle.": "Повторные попытки выполняются при активности, а не в простое.",
  "Registered browsers": "Зарегистрированные браузеры",
  enabled: Ux,
  "provider unavailable": "провайдер недоступен",
  "Remove subscription": "Удалить подписку",
  "This browser": "Этот браузер",
  "Key created. Pin its public key in your Rebekah instance (below).": "Ключ создан. Закрепите его открытый ключ в своём экземпляре Rebekah (ниже).",
  "This browser cannot make X25519 keys.": "Этот браузер не может создавать ключи X25519.",
  "Session history keys": "Ключи истории сеансов",
  Checking: Lx,
  "{n} active": "Активных: {n}",
  None: qx,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Экземпляр Rebekah может отправить вам историю сеансов, запечатанную для одного из этих ключей. Открыть её может только браузер с закрытым ключом; Dash хранит шифротекст и не может его прочитать.",
  added: Hx,
  "private key in this browser": "закрытый ключ в этом браузере",
  "private key in another browser": "закрытый ключ в другом браузере",
  Fingerprint: $x,
  "Pin it in Rebekah:": "Закрепите его в Rebekah:",
  "Revoke (deletes its sealed histories)": "Отозвать (удалит запечатанные для него истории)",
  "Key label": "Название ключа",
  "Label, e.g. laptop": "Название, например «ноутбук»",
  "Create key in this browser": "Создать ключ в этом браузере",
  "Choose an encrypted Pieces signing-key backup of at most 8 KiB.": "Выберите зашифрованную резервную копию ключа подписи Pieces размером не более 8 КиБ.",
  "Choose an original encrypted Pieces signing-key backup. Plaintext, damaged and unsupported formats are refused.": "Выберите исходную зашифрованную резервную копию ключа подписи Pieces. Незашифрованные, повреждённые и неподдерживаемые форматы отклоняются.",
  "Encrypted backup selected locally. Nothing uploaded or unlocked.": "Зашифрованная копия выбрана локально. Ничего не загружено на сервер и не разблокировано.",
  "Encrypted backup download requested. In Pieces’ key workshop, restore this file with its separate passphrase. No signing consent was transferred.": "Запрошено скачивание зашифрованной копии. Восстановите файл в мастерской ключей Pieces с его отдельной парольной фразой. Согласие на подпись не передавалось.",
  "Keystores · encrypted signing keys": "Хранилища ключей · зашифрованные ключи подписи",
  "Not listed yet": "Список ещё не запрошен",
  "{n} stored": "Сохранено: {n}",
  "None stored": "Ничего не сохранено",
  "Encrypted Pieces signing-key backups": "Зашифрованные резервные копии ключей подписи Pieces",
  ", kept in your RBQ repository so your devices can fetch them. Dash never sees the passphrase or unlocks a key.": ", которые хранятся в вашем репозитории RBQ, чтобы ваши устройства могли их получить. Dash никогда не видит парольную фразу и не разблокирует ключи.",
  "bytes · stored": "байт · сохранено",
  "Download encrypted backup for Pieces": "Скачать зашифрованную копию для Pieces",
  "More keystores": "Ещё хранилища ключей",
  "Store a backup": "Сохранить копию",
  "Choose an encrypted Pieces backup": "Выберите зашифрованную копию Pieces",
  "I choose to upload this encrypted backup to my account’s append-only RBQ repository. Copies cannot be erased or recalled here.": "Я решаю загрузить эту зашифрованную копию в репозиторий RBQ моего аккаунта, куда можно только добавлять. Стереть или отозвать копии здесь нельзя.",
  "Encrypted backup stored in RBQ. No key was unlocked and nothing was signed.": "Зашифрованная копия сохранена в RBQ. Ни один ключ не разблокирован, ничего не подписано.",
  "Store encrypted backup": "Сохранить зашифрованную копию",
  "Plaintext keys and other formats are refused. Passing the format check is not proof of identity or of a working recovery.": "Незашифрованные ключи и другие форматы отклоняются. Пройденная проверка формата не доказывает ни личность, ни работоспособность восстановления.",
  "List my encrypted keystores": "Показать мои зашифрованные хранилища",
  "Open Pieces’ key workshop ↗": "Открыть мастерскую ключей Pieces ↗",
  "Restore and sign in the workshop. Signing in, syncing, downloading or unlocking a key never grants signing consent.": "Восстанавливайте и подписывайте в мастерской. Вход, синхронизация, скачивание или разблокировка ключа никогда не означают согласия на подпись.",
  Language: Yx,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "В Dash пока нет текстов на языке {language}, поэтому они показаны на языке {shown}.",
  "* No texts yet: another language is shown.": "* Текстов пока нет: показывается другой язык.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "Эти тексты переведены машиной и не проверены. Если что-то неясно, верным считается английский или шведский текст.",
  "Checking…": "Проверка…",
  "Expires soon": "Скоро истечёт",
  Active: Gx,
  "Not created": "Не создано",
  Expired: Kx,
  Revoked: Qx,
  "Could not copy automatically. Select the URL and copy it.": "Не удалось скопировать автоматически. Выделите URL и скопируйте его.",
  "Revoke your MCP credential? Every agent using it stops working at once.": "Отозвать учётные данные MCP? Все агенты, которые их используют, сразу перестанут работать.",
  "Agents (MCP)": "Агенты (MCP)",
  "Your MCP access": "Ваш доступ MCP",
  "One bearer credential lets an MCP client (an agent) read what you can read in Dash. Your current roles apply on every call.": "С одними учётными данными клиент MCP (агент) может читать то, что вы можете читать в Dash. При каждом вызове действуют ваши текущие роли.",
  "Server URL": "URL сервера",
  "Your MCP server URL": "URL вашего сервера MCP",
  "Click to copy your MCP URL": "Нажмите, чтобы скопировать URL MCP",
  "Copy MCP URL": "Копировать URL MCP",
  "URL copied": "URL скопирован",
  Reaches: Px,
  "your instances, Frog snapshots and permitted audit logs": "вашим экземплярам, снимкам Frog и разрешённым журналам аудита",
  ", your private artifacts": ", вашим личным артефактам",
  ", your RBQ repository": ", вашему репозиторию RBQ",
  "your personal handoffs, with the same token. Not a second credential.": "вашим личным передачам, с тем же токеном. Это не вторые учётные данные.",
  Expires: Vx,
  "Copy this now. It is shown only once.": "Скопируйте сейчас. Это показывается только один раз.",
  "Put it in your MCP client’s configuration:": "Добавьте это в настройки клиента MCP:",
  Scopes: Zx,
  "(change them by rotating)": "(меняются при обновлении учётных данных)",
  "Read my private artifacts, piece source and provenance": "Читать мои личные артефакты, исходные тексты и сведения о происхождении",
  "List, read and append to my private RBQ repository (never overwrite or delete)": "Просматривать список, читать и добавлять в мой личный репозиторий RBQ (никогда не перезаписывать и не удалять)",
  "For RBQ, ask the client to call": "Для RBQ попросите клиента вызвать",
  ", then use": ", затем использовать",
  "RBQ describe command": "Команда описания RBQ",
  "Keep the token in an owner-only file.": "Храните токен в файле, доступном только владельцу.",
  "Rotate MCP URL and credential": "Обновить URL и учётные данные MCP",
  "Create MCP credential": "Создать учётные данные MCP",
  "Revoke MCP access": "Отозвать доступ MCP",
  "Never grants signing, key export, approval or publication. Rotating replaces the URL and token; the old ones stop at once.": "Никогда не даёт права подписывать, экспортировать ключи, утверждать или публиковать. При обновлении URL и токен заменяются, а старые сразу перестают работать.",
  "Color theme": "Цветовая тема",
  "Explorer (navy and amber)": "Explorer (тёмно-синий и янтарный)",
  "see your repository’s description": "видеть описание вашего репозитория",
  "list objects": "просматривать список объектов",
  "read objects": "читать объекты",
  "add new objects (never change or delete)": "добавлять новые объекты (никогда не изменять и не удалять)",
  "send this Rebekah instance’s views, receive its queued human decisions and report results": "отправлять представления этого экземпляра Rebekah, получать ожидающие решения людей и сообщать результаты",
  "{n} hours": "{n} ч",
  "1 day": "1 день",
  "{n} days": "{n} дн.",
  "This pairing can no longer be approved: it expired, was cancelled, or was already approved.": "Эту связь больше нельзя одобрить: она истекла, отменена или уже одобрена.",
  "Passkey approval is not available on this Dash yet, so pairing cannot be approved. Nothing was approved.": "Одобрение ключом доступа в этом Dash пока недоступно, поэтому связь нельзя одобрить. Ничего не одобрено.",
  "Dash could not verify that passkey for your account. Nothing was approved.": "Dash не удалось проверить этот ключ доступа для вашего аккаунта. Ничего не одобрено.",
  "Sign in again, then retry.": "Войдите снова и повторите попытку.",
  "There is no such pairing request. Check the link the device showed.": "Такого запроса на связь нет. Проверьте ссылку, которую показало устройство.",
  "Loading the request…": "Загрузка запроса…",
  "Back to Dash": "Назад в Dash",
  "asks for its own Rebekah connector credential.": "запрашивает собственные учётные данные коннектора Rebekah.",
  "asks for its own credential to your private RBQ repository.": "запрашивает собственные учётные данные для вашего личного репозитория RBQ.",
  "Matching code": "Код для сверки",
  "If you approve, it may:": "Если вы одобрите, оно сможет:",
  For: Xx,
  "Only for the existing instance you select below, never for object storage, instance creation, membership administration or MCP. Existing push credentials are not rotated.": "Только для существующего экземпляра, который вы выберете ниже, и никогда для хранилища объектов, создания экземпляров, управления участниками или MCP. Существующие ключи отправки не меняются.",
  "Only in your RBQ repository. Not your MCP link, artifacts or instances. Your repository is private to your account, not end-to-end encrypted.": "Только в вашем репозитории RBQ. Не ссылка MCP, не артефакты и не экземпляры. Репозиторий доступен только вашему аккаунту, но не защищён сквозным шифрованием.",
  "You can revoke it any time under Keys & access → Devices.": "Отозвать можно в любое время в разделе «Ключи и доступ → Устройства».",
  "Linked instance ID:": "ID связанного экземпляра:",
  "Request expires": "Запрос истекает",
  "Existing Rebekah instance": "Существующий экземпляр Rebekah",
  "Select an instance you administer": "Выберите экземпляр, которым вы управляете",
  "No eligible existing Rebekah instance. Ask an owner to grant connector access first.": "Подходящего экземпляра Rebekah нет. Сначала попросите владельца дать доступ к коннектору.",
  "The device shows the same code,": "Устройство показывает тот же код,",
  ", and I started this pairing.": ", и эту связь начал(а) я.",
  "This browser cannot use passkeys, which approval requires.": "Этот браузер не поддерживает ключи доступа, необходимые для одобрения.",
  "Approval needs a passkey for your account. Add one under your account, then come back to this page.": "Для одобрения нужен ключ доступа вашего аккаунта. Добавьте его в аккаунте и вернитесь на эту страницу.",
  "Waiting for your passkey…": "Ожидание ключа доступа…",
  "Approve with passkey": "Одобрить ключом доступа",
  "Not mine, leave it": "Не моё, не трогать",
  "If the codes differ, or you did not start this, do not approve. An unapproved request expires on its own.": "Если коды различаются или это начали не вы, не одобряйте. Неодобренный запрос истечёт сам.",
  "Approved. Waiting for the device to collect its credential…": "Одобрено. Ожидание, пока устройство получит учётные данные…",
  "Paired. The device has its credential; it is listed under Keys & access → Devices.": "Связь установлена. Устройство получило учётные данные; оно указано в разделе «Ключи и доступ → Устройства».",
  "The device cancelled this pairing.": "Устройство отменило эту связь.",
  "This pairing’s credential was revoked.": "Учётные данные этой связи отозваны.",
  "This request expired. Start pairing again on the device.": "Запрос истёк. Начните связывание на устройстве заново.",
  "None paired": "Нет связанных",
  "{n} active · {soon} expiring soon": "Активных: {n} · скоро истекут: {soon}",
  "Revoke {device}? It stops syncing at once; your other devices keep working.": "Отозвать {device}? Синхронизация сразу прекратится; другие ваши устройства продолжат работать.",
  "Devices (RBQ sync)": "Устройства (синхронизация RBQ)",
  "Paired devices": "Связанные устройства",
  "Each device you approve gets its own scoped credential: to your private RBQ repository, or as a Rebekah instance's connector. Revoking one stops only that device.": "Каждое одобренное устройство получает собственные ограниченные учётные данные: для вашего личного репозитория RBQ или как коннектор экземпляра Rebekah. Отзыв останавливает только это устройство.",
  "On the device you want to connect, choose one starting point.": "На устройстве, которое хотите подключить, выберите один из способов начать.",
  "Browser, Chromebook or iPhone: open": "Браузер, Chromebook или iPhone: откройте",
  ", then": ", затем",
  "Android app: open": "Приложение Android: откройте",
  "Linux terminal: run": "Терминал Linux: выполните",
  "or schedule": "или запланируйте",
  "It shows a code and a link to": "Появятся код и ссылка на",
  "Open the link here, signed in.": "Откройте ссылку здесь, войдя в аккаунт.",
  "Approve with your passkey only if both codes match. Return to the requesting device. In RebSync Files choose “I approved · finish pairing”.": "Одобряйте ключом доступа, только если оба кода совпадают. Вернитесь к устройству, отправившему запрос. В RebSync Files выберите «I approved · finish pairing».",
  "Loading…": "Загрузка…",
  "No paired devices yet.": "Связанных устройств пока нет.",
  paired: Ix,
  revoked: Fx,
  expires: Jx,
  expired: Wx,
  "Revoke {device}": "Отозвать {device}",
  Revoke: ew,
  "Hide {n} revoked or expired": "Скрыть отозванные и истёкшие ({n})",
  "Show {n} revoked or expired": "Показать отозванные и истёкшие ({n})",
  Unknown: nw,
  "{n} of {total} left": "Осталось {n} из {total}",
  "RAGBAZ recovery codes": "Коды восстановления RAGBAZ",
  'Each code signs in once at https://dash.ragbaz.cc: choose "Lost access? Use a recovery code".': "Каждый код позволяет один раз войти на https://dash.ragbaz.cc: выберите «Нет доступа? Использовать код восстановления».",
  "Anyone with a code and your address can take over the account. Keep this on paper or in a password manager.": "Любой, у кого есть код и ваш адрес, может завладеть аккаунтом. Храните это на бумаге или в менеджере паролей.",
  "These codes do not open encrypted files.": "Эти коды не открывают зашифрованные файлы.",
  "Make new recovery codes? The ones you have now stop working.": "Создать новые коды восстановления? Нынешние перестанут работать.",
  "Copied. Paste it into your password manager.": "Скопировано. Вставьте в менеджер паролей.",
  "Could not copy. Download the codes or write them down instead.": "Не удалось скопировать. Скачайте коды или запишите их.",
  "Ten one-time codes for when you lose your passkey, device, mailbox or password. With your address, one code signs you in so you can add a new passkey and change the address.": "Десять одноразовых кодов на случай потери ключа доступа, устройства, почты или пароля. Один код вместе с вашим адресом позволяет войти, чтобы добавить новый ключ доступа и сменить адрес.",
  "Your new recovery codes": "Ваши новые коды восстановления",
  "Save these now. They are shown only once.": "Сохраните их сейчас. Они показываются только один раз.",
  "Keep them on paper or in a password manager, not only on this device. Anyone with a code and your address can take over the account.": "Храните их на бумаге или в менеджере паролей, а не только на этом устройстве. Любой, у кого есть код и ваш адрес, может завладеть аккаунтом.",
  "ragbaz-recovery-codes.txt": "ragbaz-recovery-codes.txt",
  Download: tw,
  Copy: aw,
  "I have saved the codes": "Коды сохранены",
  Done: iw,
  Made: sw,
  "Make new codes": "Создать новые коды",
  "Create recovery codes": "Создать коды восстановления",
  "The codes do not open encrypted files, such as key backups and cases. Those need their own password or file code.": "Коды не открывают зашифрованные файлы, такие как копии ключей и дела. Для них нужен собственный пароль или код файла.",
  "Remove your only passkey? You will then sign in by email link or recovery code.": "Удалить единственный ключ доступа? После этого вы будете входить по ссылке из письма или с кодом восстановления.",
  "Remove {passkey}? It stops working at once, also on ragbaz.cc.": "Удалить {passkey}? Он сразу перестанет работать, в том числе на ragbaz.cc.",
  "this passkey": "этот ключ доступа",
  "Passkey removed.": "Ключ доступа удалён.",
  "That passkey was already removed.": "Этот ключ доступа уже был удалён.",
  "Your passkeys": "Ваши ключи доступа",
  "last used": "последнее использование",
  "never used": "не использовался",
  " · synced": " · синхронизирован",
  Remove: ow,
  "How Dash shows things to you. Keys, passkeys and devices are under": "Как Dash показывает вам информацию. Ключи, ключи доступа и устройства находятся в разделе",
  "For sign-in, account pages and menus, in this browser. Account mail comes in English or Swedish. Other pages are in English for now, and Cases is in Swedish.": "Для входа, страниц аккаунта и меню в этом браузере. Письма об аккаунте приходят на английском или шведском. Остальные страницы пока на английском, а «Дела» — на шведском.",
  "Time zone": "Часовой пояс",
  "Times are stored in UTC and shown in this zone, for this account on every device.": "Время хранится в UTC и показывается в этом поясе для аккаунта на всех устройствах.",
  "Workspace view": "Вид рабочего пространства",
  "Times in": "Время в поясе",
  "Check {email}. The link signs you in, or creates your account if you're new. It works once, for 15 minutes.": "Проверьте {email}. По ссылке вы войдёте, а если вы здесь впервые, будет создан аккаунт. Она срабатывает один раз и действует 15 минут.",
  "Cancelled, or there is no RAGBAZ passkey on this device.": "Отменено, или на этом устройстве нет ключа доступа RAGBAZ.",
  "Sign in or create an account": "Войти или создать аккаунт",
  "One form for both. It's the same account as on": "Одна форма для обоих случаев. Это тот же аккаунт, что и на",
  Email: rw,
  "you@example.com": "you@example.com",
  "Continue with email": "Продолжить по эл. почте",
  "Sign in with a passkey": "Войти с ключом доступа",
  "Lost access? Use a recovery code": "Нет доступа? Использовать код восстановления",
  "Sign in with a recovery code": "Войти с кодом восстановления",
  "Your account's email, even if you can't read its mail": "Адрес почты вашего аккаунта, даже если вы не можете читать его письма",
  "Recovery code": "Код восстановления",
  "Sign in with the code": "Войти с кодом",
  "Display preferences saved in this browser. These do not change permissions or review decisions.": "Настройки отображения сохраняются в этом браузере. Они не меняют права и решения по проверкам.",
  "Open task and Change Set details": "Открывать подробности задач и наборов изменений",
  "On this page (default)": "На этой странице (по умолчанию)",
  "In a dialog": "В диалоговом окне",
  "In a new browser tab": "В новой вкладке браузера",
  "Enable Vim navigation": "Включить навигацию Vim",
  "Use h/j/k/l to move, 0/$ for first/last, / to search, r to refresh and ? for help. Text fields keep their normal keys.": "h/j/k/l — перемещение, 0/$ — первый/последний, / — поиск, r — обновить, ? — справка. В текстовых полях клавиши работают как обычно.",
  "Audible navigation bell": "Звуковой сигнал навигации",
  "Play a quiet tone when navigation is unavailable. Visual feedback is always shown.": "Тихий сигнал, когда перемещение невозможно. Визуальный отклик показывается всегда.",
  "Passkeys are registered on ragbaz.cc and cannot be created or used from local dev. Add yours on https://dash.ragbaz.cc instead.": "Ключи доступа регистрируются на ragbaz.cc, их нельзя создать или использовать в локальной разработке. Добавьте свой на https://dash.ragbaz.cc.",
  "Sign-in is unavailable right now. Try again in a moment.": "Вход сейчас недоступен. Попробуйте чуть позже.",
  "Please sign in, then retry.": "Войдите и повторите попытку.",
  "For safety, sign in again, then retry.": "В целях безопасности войдите снова и повторите попытку.",
  "The request failed ({status}). Please try again.": "Запрос не выполнен ({status}). Попробуйте ещё раз.",
  "Cancelled.": "Отменено.",
  "This device already has a passkey for your account.": "На этом устройстве уже есть ключ доступа для вашего аккаунта.",
  "The request was cancelled. Please try again.": "Запрос отменён. Попробуйте ещё раз.",
  "You're offline. Reconnect and try again.": "Нет подключения к сети. Подключитесь и попробуйте ещё раз.",
  "Couldn't reach Dash. Check your connection and try again.": "Не удалось связаться с Dash. Проверьте подключение и попробуйте ещё раз.",
  "Something went wrong. Please try again.": "Что-то пошло не так. Попробуйте ещё раз.",
  "Related tools in Dash": "Связанные инструменты в Dash",
  "In Dash": "В Dash",
  " (opens a new tab)": " (откроется в новой вкладке)",
  "Find a tool": "Найти инструмент",
  "Contract, key, evidence, mallar…": "Договор, ключ, доказательства, mallar…",
  "No matches. Clear the search to see all tools.": "Совпадений нет. Очистите поиск, чтобы увидеть все инструменты.",
  "Filled templates": "Заполненные шаблоны",
  "Shared cases": "Общие дела",
  "Tools found · {n}": "Найдено инструментов · {n}",
  "Use a passphrase of at least {n} characters.": "Используйте парольную фразу не короче {n} символов.",
  "Key created and its backup file downloaded. Keep the file and passphrase apart; import them in another browser to open the same histories there.": "Ключ создан, файл резервной копии скачан. Храните файл и парольную фразу раздельно; импортируйте их в другом браузере, чтобы открывать там ту же историю.",
  "That is not a key backup file.": "Это не файл резервной копии ключа.",
  "Key imported. This browser can now open histories sealed to it.": "Ключ импортирован. Этот браузер теперь может открывать историю, запечатанную для него.",
  "Key imported, but Dash has no active key with this fingerprint (revoked or another account): no histories will arrive for it.": "Ключ импортирован, но в Dash нет активного ключа с этим отпечатком (отозван или другой аккаунт): история для него не придёт.",
  "Pin all of them in one Rebekah instance, so any of these browsers can open its history:": "Закрепите их все в одном экземпляре Rebekah, чтобы любой из этих браузеров мог открывать его историю:",
  "Backup passphrase": "Парольная фраза резервной копии",
  "Passphrase, at least {n} characters": "Парольная фраза, не короче {n} символов",
  "Create key with a backup file": "Создать ключ с файлом резервной копии",
  "Import key from a backup file": "Импортировать ключ из файла резервной копии",
  "Use several keys (one per browser), all pinned in Rebekah, or create a key with a backup file and import it in another browser. A key created without a backup cannot be exported: clearing this browser’s site data loses it.": "Используйте несколько ключей (по одному на браузер), все закреплённые в Rebekah, или создайте ключ с файлом резервной копии и импортируйте его в другом браузере. Ключ, созданный без резервной копии, нельзя экспортировать: очистка данных сайта в этом браузере его уничтожит.",
  "Term help": "Справка по терминам",
  Off: lw,
  Tooltips: cw,
  "Rich (tooltips and descriptions)": "Подробно (подсказки и описания)",
  "How much the workspace explains its own terms, in this browser. Rich adds hover definitions and short descriptions; Tooltips keeps only the hover definitions; Off shows neither.": "Насколько рабочее пространство объясняет собственные термины в этом браузере. «Подробно» добавляет определения при наведении и краткие описания; «Подсказки» оставляет только определения при наведении; «Выкл» не показывает ничего.",
  Glossary: uw,
  System: dw,
  Light: hw,
  Dark: fw,
  "Check the skin — a name and valid colours are needed.": "Проверьте скин — нужны имя и допустимые цвета.",
  "That is not a valid skin.": "Это недопустимый скин.",
  "Share link copied.": "Ссылка для общего доступа скопирована.",
  "Your skins": "Ваши скины",
  "Background texture": "Фоновая текстура",
  "A shared skin": "Общий скин",
  "is in this link.": "находится в этой ссылке.",
  "Add it": "Добавить",
  Dismiss: pw,
  "No custom skins yet. Build one, or import a shared skin.": "Пока нет своих скинов. Создайте скин или импортируйте общий.",
  Edit: gw,
  "Share link": "Ссылка для доступа",
  "New skin": "Новый скин",
  "Import file…": "Импортировать файл…",
  "Or paste a share link": "Или вставьте ссылку для доступа",
  Import: mw,
  Accent: vw,
  Background: yw,
  Surface: bw,
  Text: kw,
  Border: xw,
  Muted: ww,
  "Skin editor": "Редактор скинов",
  Name: Sw,
  Base: jw,
  Texture: Cw,
  Intensity: zw,
  Preview: Aw,
  "Save skin": "Сохранить скин",
  "Encoded into the share link and file; nothing is uploaded.": "Кодируется в ссылку и файл; ничего не загружается.",
  chars: Tw,
  'This browser allows notifications, but its push service refused to subscribe. In Brave, turn on "Use Google services for push messaging" under Settings → Privacy and security, then try again.': "Браузер разрешает уведомления, но его push-сервис отклонил подписку. В Brave включите «Использовать сервисы Google для push-сообщений» в разделе «Настройки → Конфиденциальность и безопасность» и повторите попытку.",
  "On: this browser gets notifications for this account.": "Включено: этот браузер получает уведомления для этой учётной записи.",
  "Allowed, but not connected to this account yet.": "Разрешено, но ещё не связано с этой учётной записью.",
  "Off in this browser.": "Выключено в этом браузере.",
  "Blocked in this browser. Allow notifications for this site in the browser's site settings, then reload.": "Заблокировано в этом браузере. Разрешите уведомления для этого сайта в настройках сайта в браузере и перезагрузите страницу.",
  "Preferred presentation": "Предпочтительное представление"
}, AA = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Accent: vw,
  Account: xx,
  Active: Gx,
  Address: wx,
  Agents: Sx,
  Background: yw,
  Base: jw,
  Border: xw,
  Cancel: Ax,
  Cases: Ex,
  Checking: Lx,
  Confirmed: zx,
  Copy: aw,
  Dark: fw,
  Devices: jx,
  Dismiss: pw,
  Done: iw,
  Download: tw,
  Edit: gw,
  Email: rw,
  Expired: Kx,
  Expires: Vx,
  Fingerprint: $x,
  For: Xx,
  Glossary: uw,
  Handoffs: Rx,
  History: Dx,
  Home: Tx,
  Import: mw,
  Instances: Nx,
  Intensity: zw,
  Language: Yx,
  Light: hw,
  Made: sw,
  Muted: ww,
  Name: Sw,
  None: qx,
  Notifications: Bx,
  Off: lw,
  Pieces: _x,
  Preview: Aw,
  Reaches: Px,
  Remove: ow,
  Revoke: ew,
  Revoked: Qx,
  Scopes: Zx,
  Settings: Mx,
  Staff: Ox,
  Surface: bw,
  System: dw,
  Text: kw,
  Texture: Cw,
  Tooltips: cw,
  Unknown: nw,
  Workspace: kx,
  added: Hx,
  chars: Tw,
  connected: Cx,
  default: zA,
  enabled: Ux,
  expired: Wx,
  expires: Jx,
  paired: Ix,
  revoked: Fx
}, Symbol.toStringTag, { value: "Module" })), Nw = "工作区", Rw = "账户", Ew = "地址", Dw = "代理", _w = "设备", Mw = "已连接", Ow = "已确认", Bw = "取消", Uw = "首页", Lw = "实例", qw = "交接", Hw = "案件", $w = "历史", Yw = "Pieces", Gw = "设置", Kw = "工作人员", Qw = "通知", Pw = "已启用", Vw = "正在检查", Zw = "无", Xw = "添加于", Iw = "指纹", Fw = "语言", Jw = "有效", Ww = "已过期", e1 = "已撤销", n1 = "可访问", t1 = "过期时间", a1 = "权限范围", i1 = "有效期", s1 = "配对于", o1 = "已撤销", r1 = "过期时间", l1 = "已过期", c1 = "撤销", u1 = "未知", d1 = "下载", h1 = "复制", f1 = "完成", p1 = "生成于", g1 = "移除", m1 = "电子邮件", v1 = "关闭", y1 = "工具提示", b1 = "术语表", k1 = "系统", x1 = "浅色", w1 = "深色", S1 = "忽略", j1 = "编辑", C1 = "导入", z1 = "强调色", A1 = "背景", T1 = "表面", N1 = "文字", R1 = "边框", E1 = "柔和色", D1 = "名称", _1 = "基底", M1 = "纹理", O1 = "强度", B1 = "预览", U1 = "字符", TA = {
  Workspace: Nw,
  Account: Rw,
  "Keys & access": "密钥与访问权限",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "所有能以你的身份操作的凭据都集中在这里。代码和令牌只在签发时显示一次，并且只保存其哈希值。在 Dash 中所做的更改会记录在你的活动日志中。",
  "On this page": "本页内容",
  "Sign-in": "登录",
  "Recovery codes": "恢复代码",
  Address: Ew,
  Agents: Dw,
  Devices: _w,
  "Instance connections": "实例连接",
  "Signing-key backups": "签名密钥备份",
  "Session history": "会话历史",
  "You're back in. Secure your account now": "你已恢复访问。请立即保护你的账户",
  "You signed in with a recovery code, and every other browser was signed out. For 15 minutes you can make these changes without a passkey:": "你已使用恢复代码登录，其他所有浏览器均已退出登录。在 15 分钟内，你无需通行密钥即可进行以下更改：",
  "Add a passkey": "添加通行密钥",
  "on this device, and remove the one on a device you lost.": "到此设备，并移除丢失设备上的通行密钥。",
  "Change the address": "更改地址",
  "if you can no longer read its mail.": "如果你已无法读取该邮箱的邮件。",
  "Make new recovery codes": "生成新的恢复代码",
  "if few are left or someone may have seen them.": "如果剩余不多，或可能已被他人看到。",
  "Follow your device's prompt…": "请按设备上的提示操作…",
  "Sending…": "正在发送…",
  "Check {email}. Open the link in this browser, then make the change within 15 minutes.": "请查看 {email}。在此浏览器中打开链接，然后在 15 分钟内完成更改。",
  "Sign-in and passkeys": "登录与通行密钥",
  "No passkey": "没有通行密钥",
  "Your passkeys belong to your ragbaz.cc account and work here and on ragbaz.cc. Approving decisions, pairing devices and changing keys need one.": "你的通行密钥属于你的 ragbaz.cc 账户，在这里和 ragbaz.cc 上都能使用。批准决定、配对设备和更改密钥都需要通行密钥。",
  "{n} registered.": "已注册 {n} 个。",
  "None yet. Add one so you can approve and confirm changes.": "还没有。请添加一个，以便批准和确认更改。",
  "This session": "本次会话",
  "Recently confirmed: changes to keys and roles go through now.": "最近已确认：对密钥和角色的更改会立即执行。",
  "Not recently confirmed: changes to keys and roles ask for your passkey first.": "最近未确认：更改密钥和角色前会先要求使用你的通行密钥。",
  "Not recently confirmed: sign in again, by an emailed link or a recovery code, before you change keys or add a passkey.": "最近未确认：在更改密钥或添加通行密钥之前，请先通过邮件链接或恢复代码重新登录。",
  "Passkey added.": "通行密钥已添加。",
  "Add another passkey": "再添加一个通行密钥",
  "Confirmed.": "已确认。",
  "Confirm it’s me now": "立即确认是我本人",
  "This browser cannot use passkeys.": "此浏览器无法使用通行密钥。",
  "Email me a sign-in link": "通过邮件向我发送登录链接",
  "None to manage": "没有可管理的连接",
  "{n} connected": "已连接 {n} 个",
  "{n} not connected": "未连接 {n} 个",
  "How an instance reaches Dash: a gateway token Dash uses to pull, and a push key the instance uses to send updates and collect decisions. Each lives with its instance.": "实例如何与 Dash 通信：Dash 用网关令牌拉取数据，实例用推送密钥发送更新并领取决定。两者都归各自的实例所有。",
  connected: Mw,
  "not connected": "未连接",
  "Manage connection": "管理连接",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "你不是任何实例的所有者或管理员。连接由所有者和管理员管理。",
  "Check your new address for a confirmation link.": "请在新邮箱中查收确认链接。",
  "Sign-in address": "登录地址",
  "Sign-in e-mail address": "用于登录的电子邮件地址",
  Confirmed: Ow,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "Dash 和 Pieces 使用的 ragbaz.cc 账户通过发送到此地址的链接登录。新地址经链接确认后生效，旧地址会收到通知。",
  "New address": "新地址",
  "Send confirmation link": "发送确认链接",
  Cancel: Bw,
  "Change address": "更改地址",
  Home: Uw,
  Instances: Lw,
  "Fleet CI & artifacts": "CI 与制品",
  Handoffs: qw,
  Cases: Hw,
  History: $w,
  Pieces: Yw,
  "Main menu": "主菜单",
  new: "条新内容",
  "Account menu": "账户菜单",
  "We couldn't load your account.": "无法加载你的账户。",
  "Try again": "重试",
  "Loading your workspace…": "正在加载你的工作区…",
  "We couldn't refresh your account.": "无法刷新你的账户。",
  "The information below may be out of date.": "以下信息可能已过时。",
  "Pair a device": "配对设备",
  "A device asked to pair with your Dash account. Sign in to review and approve it.": "有设备请求与你的 Dash 账户配对。请登录以查看并批准。",
  "Signing out…": "正在退出登录…",
  "Could not sign out. Please try again.": "无法退出登录，请重试。",
  "No passkey yet": "尚无通行密钥",
  Settings: Gw,
  Staff: Kw,
  "Sign out": "退出登录",
  "Notifications enabled for this account on this browser.": "已在此浏览器中为该账户启用通知。",
  "Notifications disabled on this browser.": "已在此浏览器中停用通知。",
  Notifications: Qw,
  "Web Push is unavailable in this browser. Your inbox on the home page still has everything; on some phones, install Dash on the home screen first.": "此浏览器不支持 Web Push。首页的收件箱中仍有全部内容。在部分手机上，需要先将 Dash 安装到主屏幕。",
  "Push delivery is not configured on this server. Your inbox still has everything.": "此服务器未配置推送通知。你的收件箱中仍有全部内容。",
  "Get a notification on this browser when something arrives. Permission is asked only when you enable it; signing out turns it off.": "有新内容时在此浏览器中收到通知。仅在你启用时才会请求权限；退出登录后通知即关闭。",
  "Enable notifications on this browser": "在此浏览器中启用通知",
  "Disable notifications on this browser": "在此浏览器中停用通知",
  "Delivery: {pending} pending, {accepted} accepted by the provider, {failed} stopped after failure.": "投递情况：{pending} 条待处理，{accepted} 条已被服务商接受，{failed} 条失败后停止。",
  "{n} canceled by re-enrollment.": "因重新注册而取消 {n} 条。",
  "Accepted is not the same as seen.": "已接受并不等于已看到。",
  "Retries happen on activity, not while idle.": "重试在有活动时进行，空闲时不进行。",
  "Registered browsers": "已注册的浏览器",
  enabled: Pw,
  "provider unavailable": "服务商不可用",
  "Remove subscription": "移除订阅",
  "This browser": "此浏览器",
  "Key created. Pin its public key in your Rebekah instance (below).": "密钥已创建。请在你的 Rebekah 实例中固定其公钥（见下文）。",
  "This browser cannot make X25519 keys.": "此浏览器无法创建 X25519 密钥。",
  "Session history keys": "会话历史密钥",
  Checking: Vw,
  "{n} active": "{n} 个有效",
  None: Zw,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Rebekah 实例可以将其会话历史加密封装到其中一个密钥后发送给你。只有持有私钥的浏览器才能打开；Dash 只保存密文，无法读取。",
  added: Xw,
  "private key in this browser": "私钥在此浏览器中",
  "private key in another browser": "私钥在其他浏览器中",
  Fingerprint: Iw,
  "Pin it in Rebekah:": "在 Rebekah 中固定：",
  "Revoke (deletes its sealed histories)": "撤销（会删除封装到该密钥的历史）",
  "Key label": "密钥名称",
  "Label, e.g. laptop": "名称，例如：笔记本电脑",
  "Create key in this browser": "在此浏览器中创建密钥",
  "Choose an encrypted Pieces signing-key backup of at most 8 KiB.": "请选择不超过 8 KiB 的 Pieces 签名密钥加密备份。",
  "Choose an original encrypted Pieces signing-key backup. Plaintext, damaged and unsupported formats are refused.": "请选择原始的 Pieces 签名密钥加密备份。未加密、已损坏或不受支持的格式会被拒绝。",
  "Encrypted backup selected locally. Nothing uploaded or unlocked.": "已在本地选择加密备份。没有上传或解锁任何内容。",
  "Encrypted backup download requested. In Pieces’ key workshop, restore this file with its separate passphrase. No signing consent was transferred.": "已请求下载加密备份。请在 Pieces 的密钥工坊中用该文件自己的密码短语恢复。没有转移任何签名许可。",
  "Keystores · encrypted signing keys": "密钥库 · 加密的签名密钥",
  "Not listed yet": "尚未列出",
  "{n} stored": "已保存 {n} 个",
  "None stored": "没有已保存的备份",
  "Encrypted Pieces signing-key backups": "Pieces 签名密钥的加密备份",
  ", kept in your RBQ repository so your devices can fetch them. Dash never sees the passphrase or unlocks a key.": "，保存在你的 RBQ 存储库中，供你的设备获取。Dash 从不接触密码短语，也不会解锁密钥。",
  "bytes · stored": "字节 · 保存于",
  "Download encrypted backup for Pieces": "下载供 Pieces 使用的加密备份",
  "More keystores": "更多密钥库",
  "Store a backup": "保存备份",
  "Choose an encrypted Pieces backup": "选择加密的 Pieces 备份",
  "I choose to upload this encrypted backup to my account’s append-only RBQ repository. Copies cannot be erased or recalled here.": "我选择将此加密备份上传到我账户的 RBQ 存储库，该存储库只能追加。此处无法删除或收回副本。",
  "Encrypted backup stored in RBQ. No key was unlocked and nothing was signed.": "加密备份已保存到 RBQ。没有解锁任何密钥，也没有签署任何内容。",
  "Store encrypted backup": "保存加密备份",
  "Plaintext keys and other formats are refused. Passing the format check is not proof of identity or of a working recovery.": "未加密的密钥和其他格式会被拒绝。通过格式检查并不能证明身份，也不能证明可以成功恢复。",
  "List my encrypted keystores": "列出我的加密密钥库",
  "Open Pieces’ key workshop ↗": "打开 Pieces 的密钥工坊 ↗",
  "Restore and sign in the workshop. Signing in, syncing, downloading or unlocking a key never grants signing consent.": "请在工坊中恢复和签名。登录、同步、下载或解锁密钥绝不代表同意签名。",
  Language: Fw,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "Dash 目前还没有 {language} 文本，因此以 {shown} 显示。",
  "* No texts yet: another language is shown.": "* 尚无文本：将显示其他语言。",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "这些文本由机器翻译，未经审核。如有不清楚之处，以英文或瑞典文文本为准。",
  "Checking…": "正在检查…",
  "Expires soon": "即将过期",
  Active: Jw,
  "Not created": "未创建",
  Expired: Ww,
  Revoked: e1,
  "Could not copy automatically. Select the URL and copy it.": "无法自动复制。请选中网址后手动复制。",
  "Revoke your MCP credential? Every agent using it stops working at once.": "要撤销你的 MCP 凭据吗？所有使用它的代理会立即停止工作。",
  "Agents (MCP)": "代理（MCP）",
  "Your MCP access": "你的 MCP 访问权限",
  "One bearer credential lets an MCP client (an agent) read what you can read in Dash. Your current roles apply on every call.": "一个凭据即可让 MCP 客户端（代理）读取你在 Dash 中能读取的内容。每次调用都按你当前的角色执行。",
  "Server URL": "服务器网址",
  "Your MCP server URL": "你的 MCP 服务器网址",
  "Click to copy your MCP URL": "点击复制你的 MCP 网址",
  "Copy MCP URL": "复制 MCP 网址",
  "URL copied": "网址已复制",
  Reaches: n1,
  "your instances, Frog snapshots and permitted audit logs": "你的实例、Frog 快照和获准查看的审计日志",
  ", your private artifacts": "、你的私有制品",
  ", your RBQ repository": "、你的 RBQ 存储库",
  "your personal handoffs, with the same token. Not a second credential.": "你的个人交接，使用同一令牌，而非第二个凭据。",
  Expires: t1,
  "Copy this now. It is shown only once.": "请立即复制。它只显示一次。",
  "Put it in your MCP client’s configuration:": "将其填入你的 MCP 客户端配置：",
  Scopes: a1,
  "(change them by rotating)": "（通过轮换凭据来更改）",
  "Read my private artifacts, piece source and provenance": "读取我的私有制品、文稿源文件和来源信息",
  "List, read and append to my private RBQ repository (never overwrite or delete)": "列出、读取和追加我的私有 RBQ 存储库（绝不覆盖或删除）",
  "For RBQ, ask the client to call": "如需使用 RBQ，请让客户端调用",
  ", then use": "，然后使用",
  "RBQ describe command": "RBQ 描述命令",
  "Keep the token in an owner-only file.": "请将令牌保存在仅所有者可读的文件中。",
  "Rotate MCP URL and credential": "轮换 MCP 网址和凭据",
  "Create MCP credential": "创建 MCP 凭据",
  "Revoke MCP access": "撤销 MCP 访问权限",
  "Never grants signing, key export, approval or publication. Rotating replaces the URL and token; the old ones stop at once.": "绝不授予签名、导出密钥、批准或发布的权限。轮换会替换网址和令牌，旧的立即失效。",
  "Color theme": "颜色主题",
  "Explorer (navy and amber)": "Explorer（海军蓝与琥珀色）",
  "see your repository’s description": "查看你的存储库说明",
  "list objects": "列出对象",
  "read objects": "读取对象",
  "add new objects (never change or delete)": "添加新对象（绝不更改或删除）",
  "send this Rebekah instance’s views, receive its queued human decisions and report results": "发送此 Rebekah 实例的视图、接收排队中的人工决定并报告结果",
  "{n} hours": "{n} 小时",
  "1 day": "1 天",
  "{n} days": "{n} 天",
  "This pairing can no longer be approved: it expired, was cancelled, or was already approved.": "此配对已无法批准：它已过期、已取消或已获批准。",
  "Passkey approval is not available on this Dash yet, so pairing cannot be approved. Nothing was approved.": "此 Dash 尚不支持用通行密钥批准，因此无法批准配对。没有批准任何内容。",
  "Dash could not verify that passkey for your account. Nothing was approved.": "Dash 无法验证你账户的该通行密钥。没有批准任何内容。",
  "Sign in again, then retry.": "请重新登录后再试。",
  "There is no such pairing request. Check the link the device showed.": "没有这个配对请求。请检查设备显示的链接。",
  "Loading the request…": "正在加载请求…",
  "Back to Dash": "返回 Dash",
  "asks for its own Rebekah connector credential.": "请求获得自己的 Rebekah 连接器凭据。",
  "asks for its own credential to your private RBQ repository.": "请求获得访问你的私有 RBQ 存储库的专用凭据。",
  "Matching code": "核对代码",
  "If you approve, it may:": "如果你批准，它可以：",
  For: i1,
  "Only for the existing instance you select below, never for object storage, instance creation, membership administration or MCP. Existing push credentials are not rotated.": "仅限你在下方选择的现有实例，绝不用于对象存储、创建实例、管理成员或 MCP。现有推送密钥不会轮换。",
  "Only in your RBQ repository. Not your MCP link, artifacts or instances. Your repository is private to your account, not end-to-end encrypted.": "仅限你的 RBQ 存储库，不包括你的 MCP 链接、制品或实例。你的存储库仅对你的账户可见，但并非端到端加密。",
  "You can revoke it any time under Keys & access → Devices.": "你可以随时在“密钥与访问权限 → 设备”中撤销。",
  "Linked instance ID:": "关联的实例 ID：",
  "Request expires": "请求过期时间",
  "Existing Rebekah instance": "现有 Rebekah 实例",
  "Select an instance you administer": "选择你管理的实例",
  "No eligible existing Rebekah instance. Ask an owner to grant connector access first.": "没有符合条件的 Rebekah 实例。请先请所有者授予连接器访问权限。",
  "The device shows the same code,": "设备显示相同的代码：",
  ", and I started this pairing.": "，并且此配对由我发起。",
  "This browser cannot use passkeys, which approval requires.": "此浏览器无法使用批准所需的通行密钥。",
  "Approval needs a passkey for your account. Add one under your account, then come back to this page.": "批准需要你账户的通行密钥。请在账户中添加，然后返回此页面。",
  "Waiting for your passkey…": "正在等待你的通行密钥…",
  "Approve with passkey": "用通行密钥批准",
  "Not mine, leave it": "不是我的，不处理",
  "If the codes differ, or you did not start this, do not approve. An unapproved request expires on its own.": "如果代码不同，或者不是你发起的，请不要批准。未批准的请求会自动过期。",
  "Approved. Waiting for the device to collect its credential…": "已批准。正在等待设备领取凭据…",
  "Paired. The device has its credential; it is listed under Keys & access → Devices.": "已配对。设备已获得凭据，并列在“密钥与访问权限 → 设备”中。",
  "The device cancelled this pairing.": "设备取消了此配对。",
  "This pairing’s credential was revoked.": "此配对的凭据已被撤销。",
  "This request expired. Start pairing again on the device.": "此请求已过期。请在设备上重新开始配对。",
  "None paired": "没有已配对的设备",
  "{n} active · {soon} expiring soon": "{n} 个有效 · {soon} 个即将过期",
  "Revoke {device}? It stops syncing at once; your other devices keep working.": "要撤销 {device} 吗？它会立即停止同步；你的其他设备不受影响。",
  "Devices (RBQ sync)": "设备（RBQ 同步）",
  "Paired devices": "已配对的设备",
  "Each device you approve gets its own scoped credential: to your private RBQ repository, or as a Rebekah instance's connector. Revoking one stops only that device.": "你批准的每台设备都会获得自己的受限凭据：用于你的私有 RBQ 存储库，或作为 Rebekah 实例的连接器。撤销其中一个只会停用该设备。",
  "On the device you want to connect, choose one starting point.": "在要连接的设备上，选择一种开始方式。",
  "Browser, Chromebook or iPhone: open": "浏览器、Chromebook 或 iPhone：打开",
  ", then": "，然后",
  "Android app: open": "Android 应用：打开",
  "Linux terminal: run": "Linux 终端：运行",
  "or schedule": "或设定定时任务",
  "It shows a code and a link to": "它会显示一个代码和一个链接，指向",
  "Open the link here, signed in.": "请在此处登录后打开该链接。",
  "Approve with your passkey only if both codes match. Return to the requesting device. In RebSync Files choose “I approved · finish pairing”.": "只有两个代码一致时，才用通行密钥批准。然后返回发出请求的设备。在 RebSync Files 中选择“I approved · finish pairing”。",
  "Loading…": "正在加载…",
  "No paired devices yet.": "还没有已配对的设备。",
  paired: s1,
  revoked: o1,
  expires: r1,
  expired: l1,
  "Revoke {device}": "撤销 {device}",
  Revoke: c1,
  "Hide {n} revoked or expired": "隐藏 {n} 个已撤销或已过期的设备",
  "Show {n} revoked or expired": "显示 {n} 个已撤销或已过期的设备",
  Unknown: u1,
  "{n} of {total} left": "剩余 {n} 个，共 {total} 个",
  "RAGBAZ recovery codes": "RAGBAZ 恢复代码",
  'Each code signs in once at https://dash.ragbaz.cc: choose "Lost access? Use a recovery code".': "每个代码可在 https://dash.ragbaz.cc 登录一次：选择“无法登录？使用恢复代码”。",
  "Anyone with a code and your address can take over the account. Keep this on paper or in a password manager.": "任何拥有代码和你的地址的人都可以接管该账户。请将其写在纸上或保存在密码管理器中。",
  "These codes do not open encrypted files.": "这些代码不能打开加密文件。",
  "Make new recovery codes? The ones you have now stop working.": "要生成新的恢复代码吗？现有代码将失效。",
  "Copied. Paste it into your password manager.": "已复制。请粘贴到你的密码管理器中。",
  "Could not copy. Download the codes or write them down instead.": "无法复制。请下载代码或将其抄写下来。",
  "Ten one-time codes for when you lose your passkey, device, mailbox or password. With your address, one code signs you in so you can add a new passkey and change the address.": "十个一次性代码，供你丢失通行密钥、设备、邮箱或密码时使用。凭你的地址和一个代码即可登录，然后添加新的通行密钥并更改地址。",
  "Your new recovery codes": "你的新恢复代码",
  "Save these now. They are shown only once.": "请立即保存。它们只显示一次。",
  "Keep them on paper or in a password manager, not only on this device. Anyone with a code and your address can take over the account.": "请写在纸上或保存在密码管理器中，不要只保存在此设备上。任何拥有代码和你的地址的人都可以接管该账户。",
  "ragbaz-recovery-codes.txt": "ragbaz-recovery-codes.txt",
  Download: d1,
  Copy: h1,
  "I have saved the codes": "我已保存这些代码",
  Done: f1,
  Made: p1,
  "Make new codes": "生成新代码",
  "Create recovery codes": "创建恢复代码",
  "The codes do not open encrypted files, such as key backups and cases. Those need their own password or file code.": "这些代码不能打开加密文件，例如密钥备份和案件。它们需要各自的密码或文件代码。",
  "Remove your only passkey? You will then sign in by email link or recovery code.": "要移除你唯一的通行密钥吗？之后你将通过邮件链接或恢复代码登录。",
  "Remove {passkey}? It stops working at once, also on ragbaz.cc.": "要移除{passkey}吗？它会立即失效，在 ragbaz.cc 上也一样。",
  "this passkey": "此通行密钥",
  "Passkey removed.": "通行密钥已移除。",
  "That passkey was already removed.": "该通行密钥此前已被移除。",
  "Your passkeys": "你的通行密钥",
  "last used": "上次使用",
  "never used": "从未使用",
  " · synced": " · 已同步",
  Remove: g1,
  "How Dash shows things to you. Keys, passkeys and devices are under": "Dash 向你显示内容的方式。密钥、通行密钥和设备位于",
  "For sign-in, account pages and menus, in this browser. Account mail comes in English or Swedish. Other pages are in English for now, and Cases is in Swedish.": "适用于此浏览器中的登录、账户页面和菜单。账户邮件使用英语或瑞典语。其他页面目前为英语，“案件”为瑞典语。",
  "Time zone": "时区",
  "Times are stored in UTC and shown in this zone, for this account on every device.": "时间以 UTC 保存，并在该账户的所有设备上按此时区显示。",
  "Workspace view": "工作区视图",
  "Times in": "时间显示为",
  "Check {email}. The link signs you in, or creates your account if you're new. It works once, for 15 minutes.": "请查看 {email}。该链接可让你登录；如果你是新用户，则会创建账户。链接只能使用一次，15 分钟内有效。",
  "Cancelled, or there is no RAGBAZ passkey on this device.": "已取消，或此设备上没有 RAGBAZ 通行密钥。",
  "Sign in or create an account": "登录或创建账户",
  "One form for both. It's the same account as on": "两者使用同一表单。此账户也用于",
  Email: m1,
  "you@example.com": "you@example.com",
  "Continue with email": "使用电子邮件继续",
  "Sign in with a passkey": "使用通行密钥登录",
  "Lost access? Use a recovery code": "无法登录？使用恢复代码",
  "Sign in with a recovery code": "使用恢复代码登录",
  "Your account's email, even if you can't read its mail": "你账户的电子邮件地址，即使你无法读取其邮件",
  "Recovery code": "恢复代码",
  "Sign in with the code": "使用代码登录",
  "Display preferences saved in this browser. These do not change permissions or review decisions.": "保存在此浏览器中的显示偏好。它们不会更改权限或审查决定。",
  "Open task and Change Set details": "打开任务和变更集详情的方式",
  "On this page (default)": "在本页（默认）",
  "In a dialog": "在对话框中",
  "In a new browser tab": "在新的浏览器标签页中",
  "Enable Vim navigation": "启用 Vim 导航",
  "Use h/j/k/l to move, 0/$ for first/last, / to search, r to refresh and ? for help. Text fields keep their normal keys.": "用 h/j/k/l 移动，0/$ 跳到第一项/最后一项，/ 搜索，r 刷新，? 显示帮助。文本框中的按键保持原有功能。",
  "Audible navigation bell": "导航提示音",
  "Play a quiet tone when navigation is unavailable. Visual feedback is always shown.": "无法导航时播放轻柔的提示音。视觉反馈始终显示。",
  "Passkeys are registered on ragbaz.cc and cannot be created or used from local dev. Add yours on https://dash.ragbaz.cc instead.": "通行密钥在 ragbaz.cc 上注册，无法在本地开发环境中创建或使用。请改在 https://dash.ragbaz.cc 添加。",
  "Sign-in is unavailable right now. Try again in a moment.": "目前无法登录。请稍后再试。",
  "Please sign in, then retry.": "请登录后重试。",
  "For safety, sign in again, then retry.": "为安全起见，请重新登录后再试。",
  "The request failed ({status}). Please try again.": "请求失败（{status}）。请重试。",
  "Cancelled.": "已取消。",
  "This device already has a passkey for your account.": "此设备已有你账户的通行密钥。",
  "The request was cancelled. Please try again.": "请求已取消。请重试。",
  "You're offline. Reconnect and try again.": "你已离线。请重新连接后再试。",
  "Couldn't reach Dash. Check your connection and try again.": "无法连接到 Dash。请检查网络连接后重试。",
  "Something went wrong. Please try again.": "出了点问题。请重试。",
  "Related tools in Dash": "Dash 中的相关工具",
  "In Dash": "在 Dash 中",
  " (opens a new tab)": "（在新标签页中打开）",
  "Find a tool": "查找工具",
  "Contract, key, evidence, mallar…": "合同、密钥、证据、mallar…",
  "No matches. Clear the search to see all tools.": "没有匹配项。清空搜索以查看全部工具。",
  "Filled templates": "已填写的模板",
  "Shared cases": "共享案件",
  "Tools found · {n}": "找到的工具 · {n}",
  "Use a passphrase of at least {n} characters.": "请使用至少 {n} 个字符的口令。",
  "Key created and its backup file downloaded. Keep the file and passphrase apart; import them in another browser to open the same histories there.": "密钥已创建，备份文件已下载。请将文件与口令分开保管；在另一个浏览器中导入它们即可在那里打开相同的历史。",
  "That is not a key backup file.": "这不是密钥备份文件。",
  "Key imported. This browser can now open histories sealed to it.": "密钥已导入。此浏览器现在可以打开为其封存的历史。",
  "Key imported, but Dash has no active key with this fingerprint (revoked or another account): no histories will arrive for it.": "密钥已导入，但 Dash 中没有此指纹的有效密钥（已撤销或属于其他账户）：不会有历史发送给它。",
  "Pin all of them in one Rebekah instance, so any of these browsers can open its history:": "将它们全部固定到同一个 Rebekah 实例中，这样任一浏览器都能打开其历史：",
  "Backup passphrase": "备份口令",
  "Passphrase, at least {n} characters": "口令，至少 {n} 个字符",
  "Create key with a backup file": "创建带备份文件的密钥",
  "Import key from a backup file": "从备份文件导入密钥",
  "Use several keys (one per browser), all pinned in Rebekah, or create a key with a backup file and import it in another browser. A key created without a backup cannot be exported: clearing this browser’s site data loses it.": "使用多个密钥（每个浏览器一个），并全部固定到 Rebekah；或创建带备份文件的密钥并在另一个浏览器中导入。没有备份而创建的密钥无法导出：清除此浏览器的站点数据会使其丢失。",
  "Term help": "术语帮助",
  Off: v1,
  Tooltips: y1,
  "Rich (tooltips and descriptions)": "丰富（工具提示和说明）",
  "How much the workspace explains its own terms, in this browser. Rich adds hover definitions and short descriptions; Tooltips keeps only the hover definitions; Off shows neither.": "在此浏览器中，工作区对自身术语的解释程度。丰富会添加悬停定义和简短说明；工具提示仅保留悬停定义；关闭则都不显示。",
  Glossary: b1,
  System: k1,
  Light: x1,
  Dark: w1,
  "Check the skin — a name and valid colours are needed.": "检查皮肤——需要名称和有效的颜色。",
  "That is not a valid skin.": "这不是有效的皮肤。",
  "Share link copied.": "分享链接已复制。",
  "Your skins": "你的皮肤",
  "Background texture": "背景纹理",
  "A shared skin": "一个分享的皮肤",
  "is in this link.": "在此链接中。",
  "Add it": "添加",
  Dismiss: S1,
  "No custom skins yet. Build one, or import a shared skin.": "还没有自定义皮肤。创建一个，或导入分享的皮肤。",
  Edit: j1,
  "Share link": "分享链接",
  "New skin": "新建皮肤",
  "Import file…": "导入文件…",
  "Or paste a share link": "或粘贴分享链接",
  Import: C1,
  Accent: z1,
  Background: A1,
  Surface: T1,
  Text: N1,
  Border: R1,
  Muted: E1,
  "Skin editor": "皮肤编辑器",
  Name: D1,
  Base: _1,
  Texture: M1,
  Intensity: O1,
  Preview: B1,
  "Save skin": "保存皮肤",
  "Encoded into the share link and file; nothing is uploaded.": "编码到分享链接和文件中；不会上传任何内容。",
  chars: U1,
  'This browser allows notifications, but its push service refused to subscribe. In Brave, turn on "Use Google services for push messaging" under Settings → Privacy and security, then try again.': "此浏览器允许通知，但其推送服务拒绝了订阅。在 Brave 中，请在“设置 → 隐私和安全”下开启“使用 Google 服务进行推送消息”，然后重试。",
  "On: this browser gets notifications for this account.": "已开启：此浏览器会接收此账户的通知。",
  "Allowed, but not connected to this account yet.": "已允许，但尚未关联到此账户。",
  "Off in this browser.": "此浏览器中已关闭。",
  "Blocked in this browser. Allow notifications for this site in the browser's site settings, then reload.": "此浏览器已阻止通知。请在浏览器的网站设置中允许此网站的通知，然后重新加载。",
  "Preferred presentation": "首选呈现方式"
}, NA = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Accent: z1,
  Account: Rw,
  Active: Jw,
  Address: Ew,
  Agents: Dw,
  Background: A1,
  Base: _1,
  Border: R1,
  Cancel: Bw,
  Cases: Hw,
  Checking: Vw,
  Confirmed: Ow,
  Copy: h1,
  Dark: w1,
  Devices: _w,
  Dismiss: S1,
  Done: f1,
  Download: d1,
  Edit: j1,
  Email: m1,
  Expired: Ww,
  Expires: t1,
  Fingerprint: Iw,
  For: i1,
  Glossary: b1,
  Handoffs: qw,
  History: $w,
  Home: Uw,
  Import: C1,
  Instances: Lw,
  Intensity: O1,
  Language: Fw,
  Light: x1,
  Made: p1,
  Muted: E1,
  Name: D1,
  None: Zw,
  Notifications: Qw,
  Off: v1,
  Pieces: Yw,
  Preview: B1,
  Reaches: n1,
  Remove: g1,
  Revoke: c1,
  Revoked: e1,
  Scopes: a1,
  Settings: Gw,
  Staff: Kw,
  Surface: T1,
  System: k1,
  Text: N1,
  Texture: M1,
  Tooltips: y1,
  Unknown: u1,
  Workspace: Nw,
  added: Xw,
  chars: U1,
  connected: Mw,
  default: TA,
  enabled: Pw,
  expired: l1,
  expires: r1,
  paired: s1,
  revoked: o1
}, Symbol.toStringTag, { value: "Module" }));
class Bu extends Error {
  constructor(l, d, u, f = {}) {
    super(u), this.status = l, this.code = d, this.details = f;
  }
}
async function _u(s, l = {}) {
  const d = await fetch(s, {
    method: l.method ?? (l.body === void 0 ? "GET" : "POST"),
    credentials: "same-origin",
    signal: l.signal,
    headers: { accept: "application/json", "accept-language": gC(), ...l.body === void 0 ? {} : { "content-type": "application/json" } },
    body: l.body === void 0 ? void 0 : JSON.stringify(l.body)
  }), u = await d.json().catch(() => ({}));
  if (!d.ok || (u == null ? void 0 : u.ok) === !1) {
    const f = u && typeof u == "object" && !Array.isArray(u) ? u : {};
    throw new Bu(d.status, (u == null ? void 0 : u.error) ?? "error", (u == null ? void 0 : u.message) ?? (u == null ? void 0 : u.error) ?? `Request failed (${d.status})`, f);
  }
  return u;
}
function Ts(s) {
  const l = new Uint8Array(s);
  let d = "";
  for (const f of l)
    d += String.fromCharCode(f);
  return btoa(d).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function L1(s) {
  const l = s.replace(/-/g, "+").replace(/_/g, "/"), d = (4 - l.length % 4) % 4, u = l.padEnd(l.length + d, "="), f = atob(u), m = new ArrayBuffer(f.length), A = new Uint8Array(m);
  for (let v = 0; v < f.length; v++)
    A[v] = f.charCodeAt(v);
  return m;
}
function q1() {
  return RA.stubThis((globalThis == null ? void 0 : globalThis.PublicKeyCredential) !== void 0 && typeof globalThis.PublicKeyCredential == "function");
}
const RA = {
  stubThis: (s) => s
};
function EA(s) {
  const { id: l } = s;
  return {
    ...s,
    id: L1(l),
    /**
     * `descriptor.transports` is an array of our `AuthenticatorTransportFuture` that includes newer
     * transports that TypeScript's DOM lib is ignorant of. Convince TS that our list of transports
     * are fine to pass to WebAuthn since browsers will recognize the new value.
     */
    transports: s.transports
  };
}
function DA(s) {
  return (
    // Consider localhost valid as well since it's okay wrt Secure Contexts
    s === "localhost" || // Support punycode (ACE) or ascii labels and domains
    /^((xn--[a-z0-9-]+|[a-z0-9]+(-[a-z0-9]+)*)\.)+([a-z]{2,}|xn--[a-z0-9-]+)$/i.test(s)
  );
}
class Ns extends Error {
  constructor({ message: l, code: d, cause: u, name: f }) {
    super(l, { cause: u }), Object.defineProperty(this, "code", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), this.name = f ?? u.name, this.code = d;
  }
}
class _A {
  constructor() {
    Object.defineProperty(this, "controller", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    });
  }
  createNewAbortSignal() {
    if (this.controller) {
      const d = new Error("Cancelling existing WebAuthn API call for new one");
      d.name = "AbortError", this.controller.abort(d);
    }
    const l = new AbortController();
    return this.controller = l, l.signal;
  }
  cancelCeremony() {
    if (this.controller) {
      const l = new Error("Manually cancelling existing WebAuthn API call");
      l.name = "AbortError", this.controller.abort(l), this.controller = void 0;
    }
  }
}
const H1 = new _A(), MA = ["cross-platform", "platform"];
function OA(s) {
  if (s && !(MA.indexOf(s) < 0))
    return s;
}
function BA() {
  if (!q1())
    return Su.stubThis(new Promise((l) => l(!1)));
  const s = globalThis.PublicKeyCredential;
  return (s == null ? void 0 : s.isConditionalMediationAvailable) === void 0 ? Su.stubThis(new Promise((l) => l(!1))) : Su.stubThis(s.isConditionalMediationAvailable());
}
const Su = {
  stubThis: (s) => s
};
function UA({ error: s, options: l }) {
  const { publicKey: d } = l;
  if (!d)
    throw Error("options was missing required publicKey property");
  if (s.name === "AbortError") {
    if (l.signal instanceof AbortSignal)
      return new Ns({
        message: "Authentication ceremony was sent an abort signal",
        code: "ERROR_CEREMONY_ABORTED",
        cause: s
      });
  } else {
    if (s.name === "NotAllowedError")
      return new Ns({
        message: s.message,
        code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
        cause: s
      });
    if (s.name === "SecurityError") {
      const u = globalThis.location.hostname;
      if (DA(u)) {
        if (d.rpId !== u)
          return new Ns({
            message: `The RP ID "${d.rpId}" is invalid for this domain`,
            code: "ERROR_INVALID_RP_ID",
            cause: s
          });
      } else return new Ns({
        message: `${globalThis.location.hostname} is an invalid domain`,
        code: "ERROR_INVALID_DOMAIN",
        cause: s
      });
    } else if (s.name === "UnknownError")
      return new Ns({
        message: "The authenticator was unable to process the specified options, or could not create a new assertion signature",
        code: "ERROR_AUTHENTICATOR_GENERAL_ERROR",
        cause: s
      });
  }
  return s;
}
async function LA(s) {
  var U, F;
  !s.optionsJSON && s.challenge && (console.warn("startAuthentication() was not called correctly. It will try to continue with the provided options, but this call should be refactored to use the expected call structure instead. See https://simplewebauthn.dev/docs/packages/browser#typeerror-cannot-read-properties-of-undefined-reading-challenge for more information."), s = { optionsJSON: s });
  const { optionsJSON: l, useBrowserAutofill: d = !1, verifyBrowserAutofillInput: u = !0 } = s;
  if (!q1())
    throw new Error("WebAuthn is not supported in this browser");
  let f;
  ((U = l.allowCredentials) == null ? void 0 : U.length) !== 0 && (f = (F = l.allowCredentials) == null ? void 0 : F.map(EA));
  const m = {
    ...l,
    challenge: L1(l.challenge),
    allowCredentials: f
  }, A = {};
  if (d) {
    if (!await BA())
      throw Error("Browser does not support WebAuthn autofill");
    if (document.querySelectorAll("input[autocomplete$='webauthn']").length < 1 && u)
      throw Error('No <input> with "webauthn" as the only or last value in its `autocomplete` attribute was detected');
    A.mediation = "conditional", m.allowCredentials = [];
  }
  A.publicKey = m, A.signal = H1.createNewAbortSignal();
  let v;
  try {
    v = await navigator.credentials.get(A);
  } catch (I) {
    throw UA({ error: I, options: A });
  }
  if (!v)
    throw new Error("Authentication was not completed");
  const { id: p, rawId: b, response: k, type: y } = v;
  let _;
  return k.userHandle && (_ = Ts(k.userHandle)), {
    id: p,
    rawId: Ts(b),
    response: {
      authenticatorData: Ts(k.authenticatorData),
      clientDataJSON: Ts(k.clientDataJSON),
      signature: Ts(k.signature),
      userHandle: _
    },
    type: y,
    clientExtensionResults: v.getClientExtensionResults(),
    authenticatorAttachment: OA(v.authenticatorAttachment)
  };
}
async function qA(s = !1) {
  const { ticket: l, options: d } = await _u("/api/auth/passkey/login/options", { body: {} }), u = await LA({ optionsJSON: d, useBrowserAutofill: s });
  await _u("/api/auth/passkey/login/verify", { body: { ticket: l, response: u } });
}
const HA = () => H1.cancelCeremony();
async function $A(s, l) {
  try {
    return await l();
  } catch (d) {
    if (!(d instanceof Bu) || !["step_up_required", "passkey_required"].includes(d.code) || !s) throw d;
    return HA(), await qA(!1), l();
  }
}
const YA = "[0-9a-f-]{36}";
function GA(s) {
  if (!s) return null;
  try {
    const l = decodeURIComponent(s);
    return /^[A-Za-z0-9._:-]{1,80}$/.test(l) ? l : null;
  } catch {
    return null;
  }
}
function KA(s) {
  const l = s.match(new RegExp(`^/instances/(${YA})(?:/approvals/([^/]+))?/?$`));
  if (l) return { page: "instance", id: l[1], focusRequestId: GA(l[2]) };
  const d = s.match(/^\/pair\/([0-9a-f]{32})$/);
  if (d) return { page: "pair", id: d[1] };
  switch (s.replace(/\/+$/, "") || "/") {
    case "/shell":
      return { page: "shell" };
    case "/instances":
      return { page: "instances" };
    case "/handoffs":
      return { page: "handoffs" };
    case "/fleet":
      return { page: "fleet" };
    case "/sync-explorer":
      return { page: "sync-explorer" };
    case "/stores":
      return { page: "stores" };
    case "/history":
      return { page: "history" };
    case "/cases":
      return { page: "cases" };
    case "/pieces":
    case "/pieces/labs":
    case "/authoring":
      return { page: "pieces" };
    case "/pieces/markdoc-tools":
      return { page: "markdoc-tools" };
    case "/pieces/notations":
      return { page: "notations" };
    case "/pieces/import":
      return { page: "pieces-import" };
    case "/writing":
      return { page: "writing" };
    case "/access":
      return { page: "access" };
    case "/settings":
      return { page: "settings" };
    case "/staff":
      return { page: "staff" };
    default:
      return { page: "home" };
  }
}
const QA = /* @__PURE__ */ new Set();
function PA(s) {
  var d;
  s !== location.pathname + location.search + location.hash && history.pushState(null, "", s);
  const l = KA(location.pathname);
  QA.forEach((u) => u(l)), location.hash ? (d = document.getElementById(location.hash.slice(1))) == null || d.scrollIntoView({ block: "start" }) : scrollTo(0, 0);
}
function VA() {
  return $.useCallback((s) => {
    if (s.defaultPrevented || s.ctrlKey || s.metaKey || s.shiftKey || s.altKey || s.button !== 0) return;
    const l = s.currentTarget;
    if (l.target && l.target !== "_self") return;
    const d = new URL(l.href, location.href);
    d.origin === location.origin && (s.preventDefault(), PA(d.pathname + d.search + d.hash));
  }, []);
}
function ZA({ to: s, children: l, ...d }) {
  const u = VA();
  return /* @__PURE__ */ r.jsx("a", { href: s, onClick: u, ...d, children: l });
}
const XA = /* @__PURE__ */ new Set(["queued", "sent"]), IA = {
  queued: "Waiting for the instance",
  sent: "Sent to the instance",
  applied: "Applied",
  failed: "Not applied",
  expired: "Expired undelivered"
};
function FA(s) {
  return s instanceof Bu ? s.message : s instanceof Error && s.name === "NotAllowedError" ? "The passkey check was cancelled. Nothing was sent." : "Could not send the decision. Please try again.";
}
async function JA(s, l, d) {
  return $A(l, () => _u(`/api/instances/${s}/decisions`, { body: d }));
}
function WA(s) {
  return s.kind === "oversight.decide" ? s.decision === "approved" ? "Approve" : "Deny" : s.kind === "oversight.defer" ? `Defer ${s.deferMinutes} min` : s.kind === "oversight.escalate" ? `Escalate to ${s.targetQueue}` : s.rationale ? "Request changes" : "Record review";
}
function eT({ d: s }) {
  return /* @__PURE__ */ r.jsxs("span", { className: `state-label decision-${s.status}`, children: [
    IA[s.status],
    s.status === "applied" && s.outcome ? ` · ${s.outcome.replaceAll("_", " ")}` : "",
    s.status === "failed" && s.error ? ` · ${s.error.replaceAll("_", " ")}` : ""
  ] });
}
function nT({
  id: s,
  data: l,
  canDecide: d,
  hasPasskey: u,
  decisions: f,
  onDecided: m,
  focusRequestId: A = null
}) {
  const v = new Map(f.filter((p) => XA.has(p.status)).map((p) => [p.target, p]));
  return $.useEffect(() => {
    if (!A) return;
    const p = document.getElementById(`hold-${A}`);
    p && (p.scrollIntoView({ block: "center" }), p.focus());
  }, [A, l.items]), l.enabled ? l.items.length === 0 ? /* @__PURE__ */ r.jsx("p", { className: "empty-state", children: l.stale ? "Ephor could not be reached. Held actions are unknown; refresh once it is back." : "No agent actions are waiting for a decision." }) : /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    A && !l.items.some((p) => p.requestId === A) ? /* @__PURE__ */ r.jsx("p", { className: "hint", role: "status", children: "The linked hold is not in this snapshot. It may have been decided or expired; check the decision log or refresh." }) : null,
    d && !l.decisions.oversight ? /* @__PURE__ */ r.jsx("p", { className: "stale-notice", role: "status", children: "This instance does not accept decisions from Dash yet. Decide in Rebekah, or update it." }) : null,
    d && l.decisions.oversight && !u ? /* @__PURE__ */ r.jsxs("p", { className: "stale-notice", role: "status", children: [
      "Decisions are confirmed with a passkey, and your account has none yet. ",
      /* @__PURE__ */ r.jsx(ZA, { to: "/access", children: "Add one under Keys & access" }),
      "."
    ] }) : null,
    /* @__PURE__ */ r.jsx("ul", { className: "live-list holds", children: l.items.map((p, b) => /* @__PURE__ */ r.jsx(
      tT,
      {
        id: s,
        hold: p,
        canDecide: d && l.decisions.oversight,
        hasPasskey: u,
        pending: p.requestId ? v.get(p.requestId) : void 0,
        onDecided: m,
        focused: !!(A && p.requestId === A)
      },
      `${p.requestId}-${b}`
    )) })
  ] }) : /* @__PURE__ */ r.jsx("p", { className: "empty-state", children: "Ephor is not enabled on this instance, so no agent actions are held. It is an optional governance integration that an administrator enables in Rebekah." });
}
function nm(s) {
  if (!s) return null;
  if (s === "bridge") return "governance check";
  const l = s.slice(4);
  return `${{ weftmark: "WeftMark", sylvae: "Sylvae" }[l] ?? l} tool call`;
}
function tT({
  id: s,
  hold: l,
  canDecide: d,
  hasPasskey: u,
  pending: f,
  onDecided: m,
  focused: A = !1
}) {
  const [v, p] = $.useState(null), [b, k] = $.useState(""), [y, _] = $.useState(30), [U, F] = $.useState(""), [I, V] = $.useState(!1), [De, Ue] = $.useState(""), Re = l.deadline ? Date.parse(l.deadline) < Date.now() : !1;
  async function _e(ce) {
    if (ce.preventDefault(), I || !v || !l.requestId) return;
    V(!0), Ue("");
    const Ae = { requestId: l.requestId, rationale: b }, Q = v === "approve" || v === "deny" ? { kind: "oversight.decide", decision: v === "approve" ? "approved" : "denied", ...Ae } : v === "defer" ? { kind: "oversight.defer", deferMinutes: y, ...Ae } : { kind: "oversight.escalate", targetQueue: U, ...Ae };
    try {
      await JA(s, u, Q), p(null), k(""), Ue("Sent. The instance applies it on its next check-in (within about a minute)."), m();
    } catch (ae) {
      Ue(FA(ae));
    } finally {
      V(!1);
    }
  }
  return /* @__PURE__ */ r.jsxs("li", { className: "hold", id: l.requestId ? `hold-${l.requestId}` : void 0, tabIndex: A ? -1 : void 0, children: [
    /* @__PURE__ */ r.jsxs("div", { className: "card-head", children: [
      /* @__PURE__ */ r.jsx("strong", { className: "mono", children: l.action ?? "Unknown action" }),
      /* @__PURE__ */ r.jsxs("span", { className: `state-label risk-${l.riskLevel ?? "unknown"}`, children: [
        "risk ",
        l.riskLevel ?? "unknown"
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("p", { className: "muted", children: [
      l.agentClass ?? "Agent",
      nm(l.source) ? ` · ${nm(l.source)}` : "",
      l.riskFlags.length ? ` · ${l.riskFlags.map((ce) => ce.replaceAll("_", " ")).join(", ")}` : ""
    ] }),
    l.sessionId || l.entryHash || l.chainValid === !1 ? /* @__PURE__ */ r.jsxs("p", { className: l.chainValid === !1 ? "stale-notice" : "hint", children: [
      l.sessionId ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        "Session ",
        /* @__PURE__ */ r.jsx("span", { className: "mono", children: l.sessionId }),
        l.entryHash || l.chainValid === !1 ? " · " : ""
      ] }) : null,
      l.entryHash ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        "chain ",
        /* @__PURE__ */ r.jsx("span", { className: "mono", title: l.entryHash, children: l.entryHash.slice(0, 12) }),
        l.chainValid === !1 ? " · " : ""
      ] }) : null,
      l.chainValid === !1 ? "The instance reports this hold’s chain entry no longer verifies." : null
    ] }) : null,
    l.arguments.length ? /* @__PURE__ */ r.jsx("ul", { className: "hold-arguments", "aria-label": "Arguments", children: l.arguments.map((ce, Ae) => /* @__PURE__ */ r.jsx("li", { className: "mono", children: ce }, Ae)) }) : null,
    /* @__PURE__ */ r.jsx("p", { className: Re ? "stale-notice" : "hint", children: l.deadline ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      Re ? "Deadline passed " : "Decide by ",
      /* @__PURE__ */ r.jsx(Ye, { at: l.deadline }),
      Re ? " — it is denied unless decided; approving is no longer possible." : " — denied automatically if nobody decides."
    ] }) : "No deadline reported." }),
    f ? /* @__PURE__ */ r.jsxs("p", { className: "status", role: "status", children: [
      WA(f),
      " by ",
      f.requestedBy,
      ": ",
      /* @__PURE__ */ r.jsx(eT, { d: f }),
      " (",
      /* @__PURE__ */ r.jsx(pm, { at: f.requestedAt }),
      ")"
    ] }) : d ? v ? /* @__PURE__ */ r.jsxs("form", { className: "decision-form", onSubmit: _e, children: [
      /* @__PURE__ */ r.jsxs("label", { children: [
        "Why? ",
        /* @__PURE__ */ r.jsx("span", { className: "muted", children: "(recorded with the decision)" }),
        /* @__PURE__ */ r.jsx("textarea", { required: !0, maxLength: 2e3, rows: 2, value: b, onChange: (ce) => k(ce.target.value) })
      ] }),
      v === "defer" ? /* @__PURE__ */ r.jsxs("label", { children: [
        "Extend the deadline by",
        /* @__PURE__ */ r.jsx("select", { value: y, onChange: (ce) => _(Number(ce.target.value)), children: [15, 30, 60, 240, 1440].map((ce) => /* @__PURE__ */ r.jsx("option", { value: ce, children: ce < 60 ? `${ce} minutes` : ce === 1440 ? "24 hours" : `${ce / 60} hours` }, ce)) })
      ] }) : null,
      v === "escalate" ? /* @__PURE__ */ r.jsxs("label", { children: [
        "Review queue",
        /* @__PURE__ */ r.jsx("input", { required: !0, pattern: "[A-Za-z0-9._\\-]{1,80}", placeholder: "e.g. security", value: U, onChange: (ce) => F(ce.target.value) })
      ] }) : null,
      /* @__PURE__ */ r.jsxs("div", { className: "row", children: [
        /* @__PURE__ */ r.jsx("button", { type: "submit", disabled: I, className: v === "deny" ? "danger" : void 0, children: I ? "Sending…" : { approve: "Approve", deny: "Deny", defer: "Defer", escalate: "Escalate" }[v] }),
        /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => p(null), disabled: I, children: "Cancel" })
      ] })
    ] }) : /* @__PURE__ */ r.jsxs("div", { className: "row decision-actions", children: [
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => p("approve"), disabled: Re, title: Re ? "Past its deadline a hold can only be denied" : void 0, children: "Approve…" }),
      /* @__PURE__ */ r.jsx("button", { type: "button", className: "danger", onClick: () => p("deny"), children: "Deny…" }),
      /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => p("defer"), children: "Defer…" }),
      /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => p("escalate"), children: "Escalate…" })
    ] }) : null,
    De ? /* @__PURE__ */ r.jsx("p", { className: "status", role: "status", children: De }) : null
  ] });
}
function aT({ data: s, changeSetHref: l = (d) => um("change-sets", "changeSet", d) }) {
  if (!s) return /* @__PURE__ */ r.jsx("p", { className: "hint", children: "No evidence in this snapshot." });
  const d = s.items.filter((u) => u.standing === "proven").length;
  return /* @__PURE__ */ r.jsxs("section", { className: "evidence", "aria-label": "Evidence", children: [
    /* @__PURE__ */ r.jsxs("p", { role: "status", className: s.stale ? "stale-notice" : "hint", children: [
      s.observedAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        "Observed ",
        /* @__PURE__ */ r.jsx(Ye, { at: s.observedAt })
      ] }) : "Observation time unavailable",
      " · ",
      d,
      " of ",
      s.count,
      " proven",
      s.rejected ? ` · ${s.rejected} rejected` : "",
      s.stale && " · Stale snapshot"
    ] }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: "A change set is only as proven as its descendants’ live evidence. Evidence shows current over required, rolled up from the change set and the tasks WeftMark bound to it. Incomplete coverage means a descendant’s evidence could not be read — standing stays incomplete, never fabricated to proven." }),
    s.items.length ? /* @__PURE__ */ r.jsxs("table", { className: "evidence-table", children: [
      /* @__PURE__ */ r.jsx("thead", { children: /* @__PURE__ */ r.jsxs("tr", { children: [
        /* @__PURE__ */ r.jsx("th", { scope: "col", children: "Change set" }),
        /* @__PURE__ */ r.jsx("th", { scope: "col", children: "Standing" }),
        /* @__PURE__ */ r.jsx("th", { scope: "col", children: "Evidence" }),
        /* @__PURE__ */ r.jsx("th", { scope: "col", children: "Descendants" })
      ] }) }),
      /* @__PURE__ */ r.jsx("tbody", { children: s.items.map((u) => /* @__PURE__ */ r.jsxs("tr", { "data-standing": u.standing, children: [
        /* @__PURE__ */ r.jsx("td", { children: /* @__PURE__ */ r.jsx("a", { href: l(u.id), children: u.id }) }),
        /* @__PURE__ */ r.jsxs("td", { children: [
          /* @__PURE__ */ r.jsx("strong", { children: u.standing }),
          u.complete_evidence ? null : /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
            " · ",
            /* @__PURE__ */ r.jsx("span", { className: "hint", children: "incomplete coverage" })
          ] })
        ] }),
        /* @__PURE__ */ r.jsxs("td", { children: [
          u.current,
          " / ",
          u.required
        ] }),
        /* @__PURE__ */ r.jsx("td", { children: u.descendants })
      ] }, u.id)) })
    ] }) : /* @__PURE__ */ r.jsx("p", { children: "No change sets carry evidence in this snapshot." })
  ] });
}
function iT(s, l) {
  const d = (u) => {
    const f = u === "from" ? "to" : "from", m = /* @__PURE__ */ new Set([l]);
    let A = !0;
    for (; A; ) {
      A = !1;
      for (const v of s) m.has(v[u]) && !m.has(v[f]) && (m.add(v[f]), A = !0);
    }
    return m;
  };
  return /* @__PURE__ */ new Set([...d("from"), ...d("to")]);
}
const sT = ["Change Set", "Task"];
function oT(s) {
  const l = [], d = [];
  for (const b of s)
    l.includes(b.from) || l.push(b.from), d.includes(b.to) || d.push(b.to);
  l.sort(), d.sort();
  const u = (b, k) => b.map((y, _) => ({ id: y, row: k, x: 16 + _ * 220, y: 44 + k * 128 })), f = [...u(l, 0), ...u(d, 1)], m = new Map(f.map((b) => [b.id, b])), A = s.map((b, k) => {
    const y = m.get(b.from), _ = m.get(b.to), U = y.x + 90, F = _.x + 90, I = (y.y + 30 + _.y) / 2;
    return { ...b, index: k, path: `M${U} ${y.y + 60} C${U} ${I} ${F} ${I} ${F} ${_.y}` };
  }), v = Math.max(16 + 220 * Math.max(l.length, d.length, 1), 220);
  return { nodes: f, links: A, width: v, height: 300 };
}
function rT({ data: s }) {
  const l = $.useId(), [d, u] = $.useState(""), [f, m] = $.useState("");
  if (!s) return /* @__PURE__ */ r.jsx("p", { className: "hint", children: "No lineage in this snapshot." });
  const A = s.edges, v = oT(A), p = v.nodes.some((k) => k.id === d) ? iT(A, d) : null, b = v.links.find((k) => String(k.index) === f);
  return /* @__PURE__ */ r.jsxs("section", { className: "lineage", "aria-label": "Lineage", children: [
    /* @__PURE__ */ r.jsxs("p", { role: "status", className: s.stale ? "stale-notice" : "hint", children: [
      s.observedAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        "Observed ",
        /* @__PURE__ */ r.jsx(Ye, { at: s.observedAt })
      ] }) : "Observation time unavailable",
      " · ",
      s.count,
      " edges",
      s.rejected ? ` · ${s.rejected} rejected` : "",
      s.stale && " · Stale snapshot"
    ] }),
    v.nodes.length ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsxs("div", { className: "lineage-controls", children: [
        /* @__PURE__ */ r.jsx("button", { type: "button", disabled: !p, onClick: () => u(""), children: "Clear focus" }),
        /* @__PURE__ */ r.jsx("code", { children: p && d })
      ] }),
      /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
        "A change set over the tasks it binds. ",
        /* @__PURE__ */ r.jsx(xu, { id: "promotes", children: "promotes" }),
        " anchors a Frog observation by its subject digest; ",
        /* @__PURE__ */ r.jsx(xu, { id: "derived_from", children: "derived_from" }),
        " is an internal task. Select a node to trace it both ways."
      ] }),
      /* @__PURE__ */ r.jsx("div", { className: "lineage-scroll", children: /* @__PURE__ */ r.jsxs("div", { style: { position: "relative", width: v.width, height: v.height }, children: [
        /* @__PURE__ */ r.jsxs("svg", { width: v.width, height: v.height, "aria-hidden": "true", children: [
          /* @__PURE__ */ r.jsx("defs", { children: /* @__PURE__ */ r.jsx("marker", { id: l, markerWidth: "7", markerHeight: "7", refX: "7", refY: "3", orient: "auto", children: /* @__PURE__ */ r.jsx("path", { d: "M0 0L7 3L0 6Z", fill: "context-stroke" }) }) }),
          v.links.map((k) => /* @__PURE__ */ r.jsx(
            "path",
            {
              d: k.path,
              fill: "none",
              stroke: k.kind === "promotes" ? "var(--accent, currentColor)" : "var(--muted)",
              strokeWidth: String(k.index) === f ? 5 : 2,
              strokeDasharray: k.kind === "derived_from" ? "4 4" : void 0,
              opacity: p && (!p.has(k.from) || !p.has(k.to)) ? 0.18 : 1,
              markerEnd: `url(#${l})`,
              onClick: () => m(String(k.index)),
              style: { cursor: "pointer" },
              children: /* @__PURE__ */ r.jsx("title", { children: k.kind })
            },
            k.index
          ))
        ] }),
        sT.map((k, y) => /* @__PURE__ */ r.jsx("strong", { style: { position: "absolute", left: 4, top: 24 + y * 128 }, hidden: !v.nodes.some((_) => _.row === y), children: k }, k)),
        v.nodes.map((k) => /* @__PURE__ */ r.jsx(
          "button",
          {
            type: "button",
            title: k.id,
            className: "lineage-node",
            "data-dim": !!p && !p.has(k.id),
            style: { left: k.x, top: k.y },
            "aria-pressed": d === k.id,
            onClick: () => u(k.id),
            children: /* @__PURE__ */ r.jsx("code", { children: k.id })
          },
          k.id
        ))
      ] }) }),
      /* @__PURE__ */ r.jsxs("label", { children: [
        "Inspect edge",
        /* @__PURE__ */ r.jsxs("select", { value: b ? String(b.index) : "", onChange: (k) => m(k.target.value), children: [
          /* @__PURE__ */ r.jsx("option", { value: "", children: "—" }),
          v.links.map((k) => /* @__PURE__ */ r.jsxs("option", { value: String(k.index), children: [
            k.index + 1,
            ". ",
            k.from,
            " → ",
            k.to,
            " · ",
            k.kind
          ] }, k.index))
        ] })
      ] }),
      b && /* @__PURE__ */ r.jsxs("div", { "aria-live": "polite", children: [
        /* @__PURE__ */ r.jsx("h4", { children: "provenance.edge.v1" }),
        /* @__PURE__ */ r.jsx("dl", { children: Object.entries({
          kind: b.kind,
          from: b.from,
          to: b.to,
          subject: b.subject,
          frog: String(b.frog)
        }).map(([k, y]) => /* @__PURE__ */ r.jsxs("div", { children: [
          /* @__PURE__ */ r.jsx("dt", { children: k }),
          /* @__PURE__ */ r.jsx("dd", { children: k === "kind" && y ? /* @__PURE__ */ r.jsx(xu, { id: y, children: y }) : y ?? "Absent" })
        ] }, k)) }),
        /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Projected read-only from WeftMark. These edges carry no hash, timestamp or signature." }),
        /* @__PURE__ */ r.jsx("div", { className: "lineage-controls", children: [b.from, b.to].map((k) => /* @__PURE__ */ r.jsxs("button", { type: "button", onClick: () => u(k), children: [
          "Focus ",
          k
        ] }, k)) })
      ] })
    ] }) : /* @__PURE__ */ r.jsx("p", { children: "No accepted edges." })
  ] });
}
function lT({ data: s }) {
  const [l, d] = $.useState(""), [u, f] = $.useState("all"), m = Array.from(new Set(s.items.map((v) => v.lane).filter((v) => !!v))), A = s.items.filter((v) => (u === "all" || v.lane === u) && `${v.title ?? ""} ${v.id ?? ""}`.toLowerCase().includes(l.toLowerCase()));
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsxs("div", { className: "work-toolbar", children: [
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("label", { htmlFor: "spine-search", children: "Find a Change Set" }),
        /* @__PURE__ */ r.jsx("input", { id: "spine-search", type: "search", placeholder: "Search by title or ID", value: l, onChange: (v) => d(v.target.value) })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("label", { htmlFor: "spine-lane", children: "Workflow" }),
        /* @__PURE__ */ r.jsxs("select", { id: "spine-lane", value: u, onChange: (v) => f(v.target.value), children: [
          /* @__PURE__ */ r.jsx("option", { value: "all", children: "All stages" }),
          m.map((v) => /* @__PURE__ */ r.jsx("option", { value: v, children: v }, v))
        ] })
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs(Oz, { children: [
      "Each row is a ",
      /* @__PURE__ */ r.jsx(As, { id: "change-set", children: "Change Set" }),
      " the instance reported — a unit of proposed work moving through stages toward a human decision. This is a projection, not a place to act."
    ] }),
    /* @__PURE__ */ r.jsxs("p", { className: "hint", role: "status", children: [
      A.length,
      " of ",
      s.items.length,
      " ",
      /* @__PURE__ */ r.jsx(As, { id: "change-set", children: "Change Sets" }),
      s.stale ? " · " : "",
      s.stale ? /* @__PURE__ */ r.jsx(As, { id: "stale", children: "stale data" }) : null
    ] }),
    s.items.length === 0 ? /* @__PURE__ */ r.jsx("p", { className: "empty-state", children: s.stale ? "Work is unavailable. Restore the connection and refresh." : "No Change Sets yet. Work created in WeftMark will appear here." }) : A.length === 0 ? /* @__PURE__ */ r.jsxs("p", { className: "empty-state", children: [
      "No Change Sets match these filters.",
      " ",
      /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => {
        d(""), f("all");
      }, children: "Clear filters" })
    ] }) : /* @__PURE__ */ r.jsx("ul", { className: "change-sets", children: A.map((v, p) => {
      var b, k;
      return /* @__PURE__ */ r.jsxs("li", { className: "change-card", children: [
        /* @__PURE__ */ r.jsxs("div", { className: "card-head", children: [
          /* @__PURE__ */ r.jsx("span", { className: "mono", children: v.id ?? "ID unavailable" }),
          /* @__PURE__ */ r.jsx("span", { className: "state-label", children: v.lane ?? "Stage unknown" })
        ] }),
        /* @__PURE__ */ r.jsx("h4", { children: v.title ?? "Untitled Change Set" }),
        /* @__PURE__ */ r.jsxs("dl", { className: "change-facts", children: [
          /* @__PURE__ */ r.jsxs("div", { children: [
            /* @__PURE__ */ r.jsxs("dt", { children: [
              "Reported ",
              /* @__PURE__ */ r.jsx(As, { id: "readiness", children: "readiness" })
            ] }),
            /* @__PURE__ */ r.jsx("dd", { children: ((b = v.readiness) == null ? void 0 : b.replaceAll("_", " ")) ?? "Unknown" })
          ] }),
          /* @__PURE__ */ r.jsxs("div", { children: [
            /* @__PURE__ */ r.jsxs("dt", { children: [
              "Current ",
              /* @__PURE__ */ r.jsx(As, { id: "evidence", children: "evidence" })
            ] }),
            /* @__PURE__ */ r.jsx("dd", { children: v.evidence.total != null ? `${v.evidence.current ?? "—"} / ${v.evidence.total}` : "Unknown" })
          ] })
        ] }),
        v.attention.length ? /* @__PURE__ */ r.jsx("p", { className: "attention-reason", children: v.attention.map((y) => y.replaceAll("_", " ")).join(" · ") }) : null,
        (k = v.tasks) != null && k.length ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
          "Tasks: ",
          v.tasks.map((y, _) => /* @__PURE__ */ r.jsxs("span", { children: [
            _ ? ", " : "",
            /* @__PURE__ */ r.jsx("span", { className: "mono", children: y.id }),
            y.frog ? " 📋" : ""
          ] }, y.id))
        ] }) : null
      ] }, `${v.id}-${p}`);
    }) }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Projected snapshot, not a mutation surface." })
  ] });
}
function cT({ source: s, view: l }) {
  var y, _;
  const d = jm(s.instances), [u, f] = $.useState((y = d[0]) == null ? void 0 : y.id), [m, A] = $.useState(0), v = d.find((U) => U.id === u), p = jz(d), b = (U) => /* @__PURE__ */ r.jsxs("option", { value: U.id, children: [
    U.name,
    " · ",
    U.type
  ] }, U.id), k = v && ((_ = s.workspaceHref) == null ? void 0 : _.call(s, v.id, l));
  return /* @__PURE__ */ r.jsxs("div", { className: "live", children: [
    /* @__PURE__ */ r.jsxs("div", { className: "live-bar", children: [
      d.length > 1 ? /* @__PURE__ */ r.jsxs("label", { className: "live-instance", children: [
        "Instance ",
        /* @__PURE__ */ r.jsxs("select", { value: (v == null ? void 0 : v.id) ?? "", onChange: (U) => f(U.target.value), children: [
          !v && /* @__PURE__ */ r.jsx("option", { value: "", children: "Choose instance" }),
          p.map(({ host: U, instances: F }) => U ? /* @__PURE__ */ r.jsx("optgroup", { label: U, children: F.map(b) }, U) : F.map(b))
        ] })
      ] }) : /* @__PURE__ */ r.jsx("span", { className: "live-instance", children: v ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        v.host && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
          v.host,
          " · "
        ] }),
        v.name,
        " · ",
        v.type
      ] }) : "No instance" }),
      /* @__PURE__ */ r.jsx("span", { className: "bar-spacer" }),
      k && /* @__PURE__ */ r.jsx("a", { className: "live-open", href: k, children: "Open workspace" }),
      /* @__PURE__ */ r.jsx("button", { className: "iconbtn", "aria-label": "Refresh", title: "Refresh", onClick: () => A((U) => U + 1), children: "↻" })
    ] }),
    (v == null ? void 0 : v.connected) === !0 ? /* @__PURE__ */ r.jsx(fT, { source: s, id: v.id, view: l }, u + ":" + m) : /* @__PURE__ */ r.jsx(Mu, { tone: "mute", title: "Gateway not available.", detail: "This instance is not connected, so no view can be read." })
  ] });
}
function Mu({ tone: s, title: l, detail: d, at: u, atLabel: f = "Observed" }) {
  return /* @__PURE__ */ r.jsxs("div", { className: "notice", "data-tone": s, role: "status", children: [
    /* @__PURE__ */ r.jsx("strong", { children: l }),
    /* @__PURE__ */ r.jsx("p", { children: d }),
    u && /* @__PURE__ */ r.jsxs("p", { className: "notice-at", children: [
      f,
      " ",
      /* @__PURE__ */ r.jsx("time", { dateTime: u, children: uT(u) })
    ] })
  ] });
}
const uT = (s) => {
  const l = new Date(s);
  return isNaN(l.getTime()) ? s : l.toISOString().replace("T", " ").replace(/:\d\d\.\d+Z$/, " UTC");
}, dT = { oversight: "Oversight", "frog-kanban": "Frog", evidence: "Evidence", provenance: "Lineage", "change-sets": "Change sets" }, hT = {
  unavailable: (s) => ({ tone: "mute", title: `${s} not available.`, detail: "The host returned no readable view. Nothing is inferred from the silence." }),
  malformed: (s) => ({ tone: "crit", title: `${s} refused.`, detail: "The view did not match its schema or failed validation, so it is not shown." }),
  "not-configured": () => ({ tone: "mute", title: "Frog is not configured on this host.", detail: "The gateway reports no Frog backend. Tasks appear here once one is exposed." }),
  "source-down": () => ({ tone: "warn", title: "Frog backend unavailable.", detail: "The gateway could not read Frog just now. Retry with ↻." }),
  stale: (s) => ({ tone: "warn", title: `${s} is not current.`, detail: "The host marked this snapshot stale. The last copy is shown below; do not act on it as current." }),
  old: (s) => ({ tone: "warn", title: `${s} is not current.`, detail: "This is the last snapshot received, older than its freshness window. It is shown below; refresh with ↻, or check that the host is still observing." }),
  future: (s) => ({ tone: "crit", title: `${s} is from the future.`, detail: "Its timestamp is ahead of this clock, so it is not trusted. Check clock sync." }),
  incomplete: (s) => ({ tone: "warn", title: `${s} is incomplete.`, detail: "Counts or readiness did not add up, so the view is withheld rather than shown partially." })
};
function fT({ source: s, id: l, view: d }) {
  const [u, f] = $.useState(), [m, A] = $.useState(Date.now);
  if ($.useEffect(() => {
    const b = new AbortController();
    s.read(l, d, b.signal).then(
      (y) => {
        b.signal.aborted || (A(Date.now()), f(y));
      },
      () => {
        b.signal.aborted || f(null);
      }
    );
    const k = setInterval(() => A(Date.now()), 1e3);
    return () => {
      b.abort(), clearInterval(k);
    };
  }, [s, l, d]), u === void 0) return /* @__PURE__ */ r.jsx("p", { className: "notice-loading", role: "status", children: "Loading…" });
  const v = Tz(u, d, m);
  if (v.kind === "ephor-off") return /* @__PURE__ */ r.jsx(
    Mu,
    {
      tone: "mute",
      title: "Ephor not available.",
      detail: "Oversight holds come from Ephor, which is opt-in on this instance. Nothing can be held without it.",
      at: v.observedAt
    }
  );
  const p = s.changeSetHref && ((b) => s.changeSetHref(l, b));
  if (v.kind === "gap") {
    const b = /* @__PURE__ */ r.jsx(
      Mu,
      {
        ...hT[v.reason](dT[d]),
        at: v.sourceObservedAt ?? v.observedAt,
        atLabel: v.sourceObservedAt ? "Frog last read" : "Observed"
      }
    );
    return v.data === void 0 ? b : /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      b,
      /* @__PURE__ */ r.jsx("div", { className: "not-current", children: tm(d, v.data, l, p) })
    ] });
  }
  return tm(d, v.data, l, p);
}
function tm(s, l, d, u) {
  const f = u || void 0;
  return s === "evidence" ? /* @__PURE__ */ r.jsx(aT, { data: l, changeSetHref: f }) : s === "change-sets" ? /* @__PURE__ */ r.jsx(lT, { data: l }) : s === "provenance" ? /* @__PURE__ */ r.jsx(rT, { data: l }) : s === "frog-kanban" ? /* @__PURE__ */ r.jsx(gm, { data: l, deepLink: !1 }) : /* @__PURE__ */ r.jsx(nT, { id: d, data: l, canDecide: !1, hasPasskey: !1, decisions: [], onDecided: () => {
  } });
}
const pT = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Live: cT
}, Symbol.toStringTag, { value: "Module" }));
export {
  wT as VERSION,
  kT as mountAttentionInbox,
  mT as mountDailyAgenda,
  gT as mountFrogBoard,
  bT as mountHandoffs,
  xT as mountOperatorShell,
  yT as mountPreservationInventory,
  vT as mountRuntimeInventory
};
