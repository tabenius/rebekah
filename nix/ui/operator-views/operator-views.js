function Dw(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
var su = { exports: {} }, ws = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var tg;
function Mw() {
  if (tg) return ws;
  tg = 1;
  var s = Symbol.for("react.transitional.element"), l = Symbol.for("react.fragment");
  function d(u, h, m) {
    var R = null;
    if (m !== void 0 && (R = "" + m), h.key !== void 0 && (R = "" + h.key), "key" in h) {
      m = {};
      for (var w in h)
        w !== "key" && (m[w] = h[w]);
    } else m = h;
    return h = m.ref, {
      $$typeof: s,
      type: u,
      key: R,
      ref: h !== void 0 ? h : null,
      props: m
    };
  }
  return ws.Fragment = l, ws.jsx = d, ws.jsxs = d, ws;
}
var ag;
function Ow() {
  return ag || (ag = 1, su.exports = Mw()), su.exports;
}
var r = Ow(), ou = { exports: {} }, ne = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ig;
function Uw() {
  if (ig) return ne;
  ig = 1;
  var s = Symbol.for("react.transitional.element"), l = Symbol.for("react.portal"), d = Symbol.for("react.fragment"), u = Symbol.for("react.strict_mode"), h = Symbol.for("react.profiler"), m = Symbol.for("react.consumer"), R = Symbol.for("react.context"), w = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), b = Symbol.for("react.memo"), k = Symbol.for("react.lazy"), v = Symbol.for("react.activity"), D = Symbol.for("react.view_transition"), O = Symbol.iterator;
  function $(x) {
    return x === null || typeof x != "object" ? null : (x = O && x[O] || x["@@iterator"], typeof x == "function" ? x : null);
  }
  var ie = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, J = Object.assign, je = {};
  function ye(x, S, U) {
    this.props = x, this.context = S, this.refs = je, this.updater = U || ie;
  }
  ye.prototype.isReactComponent = {}, ye.prototype.setState = function(x, S) {
    if (typeof x != "object" && typeof x != "function" && x != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, x, S, "setState");
  }, ye.prototype.forceUpdate = function(x) {
    this.updater.enqueueForceUpdate(this, x, "forceUpdate");
  };
  function Me() {
  }
  Me.prototype = ye.prototype;
  function Ze(x, S, U) {
    this.props = x, this.context = S, this.refs = je, this.updater = U || ie;
  }
  var se = Ze.prototype = new Me();
  se.constructor = Ze, J(se, ye.prototype), se.isPureReactComponent = !0;
  var Te = Array.isArray;
  function M() {
  }
  var L = { H: null, A: null, T: null, S: null }, V = Object.prototype.hasOwnProperty;
  function pe(x, S, U) {
    var Y = U.ref;
    return {
      $$typeof: s,
      type: x,
      key: S,
      ref: Y !== void 0 ? Y : null,
      props: U
    };
  }
  function de(x, S) {
    return pe(x.type, S, x.props);
  }
  function Ye(x) {
    return typeof x == "object" && x !== null && x.$$typeof === s;
  }
  function cn(x) {
    var S = { "=": "=0", ":": "=2" };
    return "$" + x.replace(/[=:]/g, function(U) {
      return S[U];
    });
  }
  var kn = /\/+/g;
  function X(x, S) {
    return typeof x == "object" && x !== null && x.key != null ? cn("" + x.key) : S.toString(36);
  }
  function H(x) {
    switch (x.status) {
      case "fulfilled":
        return x.value;
      case "rejected":
        throw x.reason;
      default:
        switch (typeof x.status == "string" ? x.then(M, M) : (x.status = "pending", x.then(
          function(S) {
            x.status === "pending" && (x.status = "fulfilled", x.value = S);
          },
          function(S) {
            x.status === "pending" && (x.status = "rejected", x.reason = S);
          }
        )), x.status) {
          case "fulfilled":
            return x.value;
          case "rejected":
            throw x.reason;
        }
    }
    throw x;
  }
  function I(x, S, U, Y, B) {
    var re = typeof x;
    (re === "undefined" || re === "boolean") && (x = null);
    var xe = !1;
    if (x === null) xe = !0;
    else
      switch (re) {
        case "bigint":
        case "string":
        case "number":
          xe = !0;
          break;
        case "object":
          switch (x.$$typeof) {
            case s:
            case l:
              xe = !0;
              break;
            case k:
              return xe = x._init, I(
                xe(x._payload),
                S,
                U,
                Y,
                B
              );
          }
      }
    if (xe)
      return B = B(x), xe = Y === "" ? "." + X(x, 0) : Y, Te(B) ? (U = "", xe != null && (U = xe.replace(kn, "$&/") + "/"), I(B, S, U, "", function(ut) {
        return ut;
      })) : B != null && (Ye(B) && (B = de(
        B,
        U + (B.key == null || x && x.key === B.key ? "" : ("" + B.key).replace(
          kn,
          "$&/"
        ) + "/") + xe
      )), S.push(B)), 1;
    xe = 0;
    var Z = Y === "" ? "." : Y + ":";
    if (Te(x))
      for (var ee = 0; ee < x.length; ee++)
        Y = x[ee], re = Z + X(Y, ee), xe += I(
          Y,
          S,
          U,
          re,
          B
        );
    else if (ee = $(x), typeof ee == "function")
      for (x = ee.call(x), ee = 0; !(Y = x.next()).done; )
        Y = Y.value, re = Z + X(Y, ee++), xe += I(
          Y,
          S,
          U,
          re,
          B
        );
    else if (re === "object") {
      if (typeof x.then == "function")
        return I(
          H(x),
          S,
          U,
          Y,
          B
        );
      throw S = String(x), Error(
        "Objects are not valid as a React child (found: " + (S === "[object Object]" ? "object with keys {" + Object.keys(x).join(", ") + "}" : S) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return xe;
  }
  function F(x, S, U) {
    if (x == null) return x;
    var Y = [], B = 0;
    return I(x, Y, "", "", function(re) {
      return S.call(U, re, B++);
    }), Y;
  }
  function ke(x) {
    if (x._status === -1) {
      var S = x._result, U = S();
      U.then(
        function(Y) {
          (x._status === 0 || x._status === -1) && (x._status = 1, x._result = Y, U.status === void 0 && (U.status = "fulfilled", U.value = Y));
        },
        function(Y) {
          (x._status === 0 || x._status === -1) && (x._status = 2, x._result = Y, U.status === void 0 && (U.status = "rejected", U.reason = Y));
        }
      ), x._status === -1 && (x._status = 0, x._result = U);
    }
    if (x._status === 1) return x._result.default;
    throw x._result;
  }
  var me = typeof reportError == "function" ? reportError : function(x) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var S = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof x == "object" && x !== null && typeof x.message == "string" ? String(x.message) : String(x),
        error: x
      });
      if (!window.dispatchEvent(S)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", x);
      return;
    }
    console.error(x);
  };
  function Pe(x) {
    var S = L.T, U = {};
    U.types = S !== null ? S.types : null, L.T = U;
    try {
      var Y = x(), B = L.S;
      B !== null && B(U, Y), typeof Y == "object" && Y !== null && typeof Y.then == "function" && Y.then(M, me);
    } catch (re) {
      me(re);
    } finally {
      S !== null && U.types !== null && (S.types = U.types), L.T = S;
    }
  }
  function Qn(x) {
    var S = L.T;
    if (S !== null) {
      var U = S.types;
      U === null ? S.types = [x] : U.indexOf(x) === -1 && U.push(x);
    } else Pe(Qn.bind(null, x));
  }
  var ct = {
    map: F,
    forEach: function(x, S, U) {
      F(
        x,
        function() {
          S.apply(this, arguments);
        },
        U
      );
    },
    count: function(x) {
      var S = 0;
      return F(x, function() {
        S++;
      }), S;
    },
    toArray: function(x) {
      return F(x, function(S) {
        return S;
      }) || [];
    },
    only: function(x) {
      if (!Ye(x))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return x;
    }
  };
  return ne.Activity = v, ne.Children = ct, ne.Component = ye, ne.Fragment = d, ne.Profiler = h, ne.PureComponent = Ze, ne.StrictMode = u, ne.Suspense = p, ne.ViewTransition = D, ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = L, ne.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(x) {
      return L.H.useMemoCache(x);
    }
  }, ne.addTransitionType = Qn, ne.cache = function(x) {
    return function() {
      return x.apply(null, arguments);
    };
  }, ne.cacheSignal = function() {
    return null;
  }, ne.cloneElement = function(x, S, U) {
    if (x == null)
      throw Error(
        "The argument must be a React element, but you passed " + x + "."
      );
    var Y = J({}, x.props), B = x.key;
    if (S != null)
      for (re in S.key !== void 0 && (B = "" + S.key), S)
        !V.call(S, re) || re === "key" || re === "__self" || re === "__source" || re === "ref" && S.ref === void 0 || (Y[re] = S[re]);
    var re = arguments.length - 2;
    if (re === 1) Y.children = U;
    else if (1 < re) {
      for (var xe = Array(re), Z = 0; Z < re; Z++)
        xe[Z] = arguments[Z + 2];
      Y.children = xe;
    }
    return pe(x.type, B, Y);
  }, ne.createContext = function(x) {
    return x = {
      $$typeof: R,
      _currentValue: x,
      _currentValue2: x,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, x.Provider = x, x.Consumer = {
      $$typeof: m,
      _context: x
    }, x;
  }, ne.createElement = function(x, S, U) {
    var Y, B = {}, re = null;
    if (S != null)
      for (Y in S.key !== void 0 && (re = "" + S.key), S)
        V.call(S, Y) && Y !== "key" && Y !== "__self" && Y !== "__source" && (B[Y] = S[Y]);
    var xe = arguments.length - 2;
    if (xe === 1) B.children = U;
    else if (1 < xe) {
      for (var Z = Array(xe), ee = 0; ee < xe; ee++)
        Z[ee] = arguments[ee + 2];
      B.children = Z;
    }
    if (x && x.defaultProps)
      for (Y in xe = x.defaultProps, xe)
        B[Y] === void 0 && (B[Y] = xe[Y]);
    return pe(x, re, B);
  }, ne.createRef = function() {
    return { current: null };
  }, ne.forwardRef = function(x) {
    return { $$typeof: w, render: x };
  }, ne.isValidElement = Ye, ne.lazy = function(x) {
    return {
      $$typeof: k,
      _payload: { _status: -1, _result: x },
      _init: ke
    };
  }, ne.memo = function(x, S) {
    return {
      $$typeof: b,
      type: x,
      compare: S === void 0 ? null : S
    };
  }, ne.startTransition = Pe, ne.unstable_useCacheRefresh = function() {
    return L.H.useCacheRefresh();
  }, ne.use = function(x) {
    return L.H.use(x);
  }, ne.useActionState = function(x, S, U) {
    return L.H.useActionState(x, S, U);
  }, ne.useCallback = function(x, S) {
    return L.H.useCallback(x, S);
  }, ne.useContext = function(x) {
    return L.H.useContext(x);
  }, ne.useDebugValue = function() {
  }, ne.useDeferredValue = function(x, S) {
    return L.H.useDeferredValue(x, S);
  }, ne.useEffect = function(x, S) {
    return L.H.useEffect(x, S);
  }, ne.useEffectEvent = function(x) {
    return L.H.useEffectEvent(x);
  }, ne.useId = function() {
    return L.H.useId();
  }, ne.useImperativeHandle = function(x, S, U) {
    return L.H.useImperativeHandle(x, S, U);
  }, ne.useInsertionEffect = function(x, S) {
    return L.H.useInsertionEffect(x, S);
  }, ne.useLayoutEffect = function(x, S) {
    return L.H.useLayoutEffect(x, S);
  }, ne.useMemo = function(x, S) {
    return L.H.useMemo(x, S);
  }, ne.useOptimistic = function(x, S) {
    return L.H.useOptimistic(x, S);
  }, ne.useReducer = function(x, S, U) {
    return L.H.useReducer(x, S, U);
  }, ne.useRef = function(x) {
    return L.H.useRef(x);
  }, ne.useState = function(x) {
    return L.H.useState(x);
  }, ne.useSyncExternalStore = function(x, S, U) {
    return L.H.useSyncExternalStore(
      x,
      S,
      U
    );
  }, ne.useTransition = function() {
    return L.H.useTransition();
  }, ne.version = "19.3.0", ne;
}
var sg;
function Tu() {
  return sg || (sg = 1, ou.exports = Uw()), ou.exports;
}
var G = Tu();
const Hg = /* @__PURE__ */ Dw(G);
var ru = { exports: {} }, Ss = {}, lu = { exports: {} }, cu = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var og;
function Bw() {
  return og || (og = 1, (function(s) {
    function l(H, I) {
      var F = H.length;
      H.push(I);
      e: for (; 0 < F; ) {
        var ke = F - 1 >>> 1, me = H[ke];
        if (0 < h(me, I))
          H[ke] = I, H[F] = me, F = ke;
        else break e;
      }
    }
    function d(H) {
      return H.length === 0 ? null : H[0];
    }
    function u(H) {
      if (H.length === 0) return null;
      var I = H[0], F = H.pop();
      if (F !== I) {
        H[0] = F;
        e: for (var ke = 0, me = H.length, Pe = me >>> 1; ke < Pe; ) {
          var Qn = 2 * (ke + 1) - 1, ct = H[Qn], x = Qn + 1, S = H[x];
          if (0 > h(ct, F))
            x < me && 0 > h(S, ct) ? (H[ke] = S, H[x] = F, ke = x) : (H[ke] = ct, H[Qn] = F, ke = Qn);
          else if (x < me && 0 > h(S, F))
            H[ke] = S, H[x] = F, ke = x;
          else break e;
        }
      }
      return I;
    }
    function h(H, I) {
      var F = H.sortIndex - I.sortIndex;
      return F !== 0 ? F : H.id - I.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var m = performance;
      s.unstable_now = function() {
        return m.now();
      };
    } else {
      var R = Date, w = R.now();
      s.unstable_now = function() {
        return R.now() - w;
      };
    }
    var p = [], b = [], k = 1, v = null, D = 3, O = !1, $ = !1, ie = !1, J = !1, je = typeof setTimeout == "function" ? setTimeout : null, ye = typeof clearTimeout == "function" ? clearTimeout : null, Me = typeof setImmediate < "u" ? setImmediate : null;
    function Ze(H) {
      for (var I = d(b); I !== null; ) {
        if (I.callback === null) u(b);
        else if (I.startTime <= H)
          u(b), I.sortIndex = I.expirationTime, l(p, I);
        else break;
        I = d(b);
      }
    }
    function se(H) {
      if (ie = !1, Ze(H), !$)
        if (d(p) !== null)
          $ = !0, Te || (Te = !0, Ye());
        else {
          var I = d(b);
          I !== null && X(se, I.startTime - H);
        }
    }
    var Te = !1, M = -1, L = 5, V = -1;
    function pe() {
      return J ? !0 : !(s.unstable_now() - V < L);
    }
    function de() {
      if (J = !1, Te) {
        var H = s.unstable_now();
        V = H;
        var I = !0;
        try {
          e: {
            $ = !1, ie && (ie = !1, ye(M), M = -1), O = !0;
            var F = D;
            try {
              n: {
                for (Ze(H), v = d(p); v !== null && !(v.expirationTime > H && pe()); ) {
                  var ke = v.callback;
                  if (typeof ke == "function") {
                    v.callback = null, D = v.priorityLevel;
                    var me = ke(
                      v.expirationTime <= H
                    );
                    if (H = s.unstable_now(), typeof me == "function") {
                      v.callback = me, Ze(H), I = !0;
                      break n;
                    }
                    v === d(p) && u(p), Ze(H);
                  } else u(p);
                  v = d(p);
                }
                if (v !== null) I = !0;
                else {
                  var Pe = d(b);
                  Pe !== null && X(
                    se,
                    Pe.startTime - H
                  ), I = !1;
                }
              }
              break e;
            } finally {
              v = null, D = F, O = !1;
            }
            I = void 0;
          }
        } finally {
          I ? Ye() : Te = !1;
        }
      }
    }
    var Ye;
    if (typeof Me == "function")
      Ye = function() {
        Me(de);
      };
    else if (typeof MessageChannel < "u") {
      var cn = new MessageChannel(), kn = cn.port2;
      cn.port1.onmessage = de, Ye = function() {
        kn.postMessage(null);
      };
    } else
      Ye = function() {
        je(de, 0);
      };
    function X(H, I) {
      M = je(function() {
        H(s.unstable_now());
      }, I);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(H) {
      H.callback = null;
    }, s.unstable_forceFrameRate = function(H) {
      0 > H || 125 < H ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : L = 0 < H ? Math.floor(1e3 / H) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return D;
    }, s.unstable_next = function(H) {
      switch (D) {
        case 1:
        case 2:
        case 3:
          var I = 3;
          break;
        default:
          I = D;
      }
      var F = D;
      D = I;
      try {
        return H();
      } finally {
        D = F;
      }
    }, s.unstable_requestPaint = function() {
      J = !0;
    }, s.unstable_runWithPriority = function(H, I) {
      switch (H) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          H = 3;
      }
      var F = D;
      D = H;
      try {
        return I();
      } finally {
        D = F;
      }
    }, s.unstable_scheduleCallback = function(H, I, F) {
      var ke = s.unstable_now();
      switch (typeof F == "object" && F !== null ? (F = F.delay, F = typeof F == "number" && 0 < F ? ke + F : ke) : F = ke, H) {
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
      return me = F + me, H = {
        id: k++,
        callback: I,
        priorityLevel: H,
        startTime: F,
        expirationTime: me,
        sortIndex: -1
      }, F > ke ? (H.sortIndex = F, l(b, H), d(p) === null && H === d(b) && (ie ? (ye(M), M = -1) : ie = !0, X(se, F - ke))) : (H.sortIndex = me, l(p, H), $ || O || ($ = !0, Te || (Te = !0, Ye()))), H;
    }, s.unstable_shouldYield = pe, s.unstable_wrapCallback = function(H) {
      var I = D;
      return function() {
        var F = D;
        D = I;
        try {
          return H.apply(this, arguments);
        } finally {
          D = F;
        }
      };
    };
  })(cu)), cu;
}
var rg;
function Lw() {
  return rg || (rg = 1, lu.exports = Bw()), lu.exports;
}
var uu = { exports: {} }, rn = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var lg;
function qw() {
  if (lg) return rn;
  lg = 1;
  var s = Tu();
  function l(k) {
    var v = "https://react.dev/errors/" + k;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var D = 2; D < arguments.length; D++)
        v += "&args[]=" + encodeURIComponent(arguments[D]);
    }
    return "Minified React error #" + k + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  }, h = Symbol.for("react.portal"), m = Symbol.for("react.recoverable"), R = Symbol.for("react.optimistic_key");
  function w(k, v, D) {
    var O = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: h,
      key: O == null ? null : O === R ? R : "" + O,
      children: k,
      containerInfo: v,
      implementation: D
    };
  }
  var p = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function b(k, v) {
    if (k === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return rn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u, rn.browser = function(k) {
    return { $$typeof: m, _reason: k };
  }, rn.createPortal = function(k, v) {
    var D = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(l(299));
    return w(k, v, null, D);
  }, rn.flushSync = function(k) {
    var v = p.T, D = u.p;
    try {
      if (p.T = null, u.p = 2, k) return k();
    } finally {
      p.T = v, u.p = D, u.d.f();
    }
  }, rn.preconnect = function(k, v) {
    typeof k == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, u.d.C(k, v));
  }, rn.prefetchDNS = function(k) {
    typeof k == "string" && u.d.D(k);
  }, rn.preinit = function(k, v) {
    if (typeof k == "string" && v && typeof v.as == "string") {
      var D = v.as, O = b(D, v.crossOrigin), $ = typeof v.integrity == "string" ? v.integrity : void 0, ie = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      D === "style" ? u.d.S(
        k,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: O,
          integrity: $,
          fetchPriority: ie
        }
      ) : D === "script" && u.d.X(k, {
        crossOrigin: O,
        integrity: $,
        fetchPriority: ie,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, rn.preinitModule = function(k, v) {
    if (typeof k == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var D = b(
            v.as,
            v.crossOrigin
          );
          u.d.M(k, {
            crossOrigin: D,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && u.d.M(k);
  }, rn.preload = function(k, v) {
    if (typeof k == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var D = v.as, O = b(D, v.crossOrigin);
      u.d.L(k, D, {
        crossOrigin: O,
        integrity: typeof v.integrity == "string" ? v.integrity : void 0,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0,
        type: typeof v.type == "string" ? v.type : void 0,
        fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
        referrerPolicy: typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0,
        imageSrcSet: typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0,
        imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0,
        media: typeof v.media == "string" ? v.media : void 0
      });
    }
  }, rn.preloadModule = function(k, v) {
    if (typeof k == "string")
      if (v) {
        var D = b(v.as, v.crossOrigin);
        u.d.m(k, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: D,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else u.d.m(k);
  }, rn.requestFormReset = function(k) {
    u.d.r(k);
  }, rn.unstable_batchedUpdates = function(k, v) {
    return k(v);
  }, rn.useFormState = function(k, v, D) {
    return p.H.useFormState(k, v, D);
  }, rn.useFormStatus = function() {
    return p.H.useHostTransitionStatus();
  }, rn.version = "19.3.0", rn;
}
var cg;
function Hw() {
  if (cg) return uu.exports;
  cg = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (l) {
        console.error(l);
      }
  }
  return s(), uu.exports = qw(), uu.exports;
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
var ug;
function Yw() {
  if (ug) return Ss;
  ug = 1;
  var s = Lw(), l = Tu(), d = Hw();
  function u(e) {
    var n = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      n += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var t = 2; t < arguments.length; t++)
        n += "&args[]=" + encodeURIComponent(arguments[t]);
    }
    return "Minified React error #" + e + "; visit " + n + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function h(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function m(e) {
    for (var n = e, t = n; t && !t.alternate; )
      n = t, (n.flags & 4098) !== 0 && (e = n.return), t = n.return;
    for (; n.return; ) n = n.return;
    return n.tag === 3 ? e : null;
  }
  function R(e) {
    if (e.tag === 13) {
      var n = e.memoizedState;
      if (n === null && (e = e.alternate, e !== null && (n = e.memoizedState)), n !== null) return n.dehydrated;
    }
    return null;
  }
  function w(e) {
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
        for (var c = !1, f = i.child; f; ) {
          if (f === t) {
            c = !0, t = i, a = o;
            break;
          }
          if (f === a) {
            c = !0, a = i, t = o;
            break;
          }
          f = f.sibling;
        }
        if (!c) {
          for (f = o.child; f; ) {
            if (f === t) {
              c = !0, t = o, a = i;
              break;
            }
            if (f === a) {
              c = !0, a = o, t = i;
              break;
            }
            f = f.sibling;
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
  function v(e, n, t, a, i, o) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && t(e, a, i, o) || (e.tag !== 22 || e.memoizedState === null) && (n || e.tag !== 5 && e.tag !== 27) && v(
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
  function D(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function O(e) {
    var n = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (n = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return n;
  }
  function $(e) {
    var n = [null, null], t = D(e);
    return t === null || ie(
      n,
      e,
      t.child,
      { foundSelf: !1 }
    ), n;
  }
  function ie(e, n, t, a) {
    for (; t !== null; ) {
      if (t === n) a.foundSelf = !0;
      else if (t.tag === 5 || t.tag === 27 || t.tag === 6) {
        if (a.foundSelf) return e[1] = t, !0;
        e[0] = t;
      } else if ((t.tag !== 22 || t.memoizedState === null) && ie(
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
  function J(e) {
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
  var je = null, ye = null;
  function Me(e, n, t) {
    return e === t ? !0 : e === n ? (je = e, !0) : !1;
  }
  function Ze(e, n, t) {
    return e === t ? (ye = e, !1) : e === n ? (ye !== null && (je = e), !0) : !1;
  }
  function se(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Te(e, n, t) {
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
  var M = Object.assign, L = Symbol.for("react.element"), V = Symbol.for("react.transitional.element"), pe = Symbol.for("react.portal"), de = Symbol.for("react.fragment"), Ye = Symbol.for("react.strict_mode"), cn = Symbol.for("react.profiler"), kn = Symbol.for("react.consumer"), X = Symbol.for("react.context"), H = Symbol.for("react.forward_ref"), I = Symbol.for("react.suspense"), F = Symbol.for("react.suspense_list"), ke = Symbol.for("react.memo"), me = Symbol.for("react.lazy"), Pe = Symbol.for("react.activity"), Qn = Symbol.for("react.legacy_hidden"), ct = Symbol.for("react.memo_cache_sentinel"), x = Symbol.for("react.view_transition"), S = Symbol.for("react.recoverable"), U = Symbol.iterator;
  function Y(e) {
    return e === null || typeof e != "object" ? null : (e = U && e[U] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var B = Symbol.for("react.client.reference");
  function re(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === B ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case de:
        return "Fragment";
      case cn:
        return "Profiler";
      case Ye:
        return "StrictMode";
      case I:
        return "Suspense";
      case F:
        return "SuspenseList";
      case Pe:
        return "Activity";
      case x:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case pe:
          return "Portal";
        case X:
          return e.displayName || "Context";
        case kn:
          return (e._context.displayName || "Context") + ".Consumer";
        case H:
          var n = e.render;
          return e = e.displayName, e || (e = n.displayName || n.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ke:
          return n = e.displayName || null, n !== null ? n : re(e.type) || "Memo";
        case me:
          n = e._payload, e = e._init;
          try {
            return re(e(n));
          } catch {
          }
      }
    return null;
  }
  var xe = Array.isArray, Z = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ee = d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ut = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, jr = [], Ua = -1;
  function Jn(e) {
    return { current: e };
  }
  function We(e) {
    0 > Ua || (e.current = jr[Ua], jr[Ua] = null, Ua--);
  }
  function Ee(e, n) {
    Ua++, jr[Ua] = e.current, e.current = n;
  }
  var In = Jn(null), Ri = Jn(null), At = Jn(null), Ts = Jn(null);
  function Ns(e, n) {
    switch (Ee(At, n), Ee(Ri, e), Ee(In, null), n.nodeType) {
      case 9:
      case 11:
        e = (e = n.documentElement) && (e = e.namespaceURI) ? dp(e) : 0;
        break;
      default:
        if (e = n.tagName, n = n.namespaceURI)
          n = dp(n), e = fp(n, e);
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
    We(In), Ee(In, e);
  }
  function Ba() {
    We(In), We(Ri), We(At);
  }
  function zr(e) {
    var n = e.memoizedState;
    n !== null && (ji._currentValue = n.memoizedState, Ee(Ts, e)), n = In.current;
    var t = fp(n, e.type);
    n !== t && (Ee(Ri, e), Ee(In, t));
  }
  function Es(e) {
    Ri.current === e && (We(In), We(Ri)), Ts.current === e && (We(Ts), ji._currentValue = ut);
  }
  var Cr, Eu;
  function Rt(e) {
    if (Cr === void 0)
      try {
        throw Error();
      } catch (t) {
        var n = t.stack.trim().match(/\n( *(at )?)/);
        Cr = n && n[1] || "", Eu = -1 < t.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < t.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Cr + e + Eu;
  }
  var Ar = !1;
  function Rr(e, n) {
    if (!e || Ar) return "";
    Ar = !0;
    var t = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (n) {
              var _ = function() {
                throw Error();
              };
              if (Object.defineProperty(_.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(_, []);
                } catch (q) {
                  var j = q;
                }
                Reflect.construct(e, [], _);
              } else {
                try {
                  _.call();
                } catch (q) {
                  j = q;
                }
                _ = !1;
                try {
                  var T = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), _ = !0, new e();
                } finally {
                  _ && (T !== void 0 ? Object.defineProperty(e.prototype, "props", T) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (q) {
                j = q;
              }
              (_ = e()) && typeof _.catch == "function" && _.catch(function() {
              });
            }
          } catch (q) {
            if (q && j && typeof q.stack == "string")
              return [q.stack, j.stack];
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
      var o = a.DetermineComponentFrameRoot(), c = o[0], f = o[1];
      if (c && f) {
        var g = c.split(`
`), C = f.split(`
`);
        for (i = a = 0; a < g.length && !g[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; i < C.length && !C[i].includes(
          "DetermineComponentFrameRoot"
        ); )
          i++;
        if (a === g.length || i === C.length)
          for (a = g.length - 1, i = C.length - 1; 1 <= a && 0 <= i && g[a] !== C[i]; )
            i--;
        for (; 1 <= a && 0 <= i; a--, i--)
          if (g[a] !== C[i]) {
            if (a !== 1 || i !== 1)
              do
                if (a--, i--, 0 > i || g[a] !== C[i]) {
                  var N = `
` + g[a].replace(" at new ", " at ");
                  return e.displayName && N.includes("<anonymous>") && (N = N.replace("<anonymous>", e.displayName)), N;
                }
              while (1 <= a && 0 <= i);
            break;
          }
      }
    } finally {
      Ar = !1, Error.prepareStackTrace = t;
    }
    return (t = e ? e.displayName || e.name : "") ? Rt(t) : "";
  }
  function B0(e, n) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Rt(e.type);
      case 16:
        return Rt("Lazy");
      case 13:
        return e.child !== n && n !== null ? Rt("Suspense Fallback") : Rt("Suspense");
      case 19:
        return Rt("SuspenseList");
      case 0:
      case 15:
        return Rr(e.type, !1);
      case 11:
        return Rr(e.type.render, !1);
      case 1:
        return Rr(e.type, !0);
      case 31:
        return Rt("Activity");
      case 30:
        return Rt("ViewTransition");
      default:
        return "";
    }
  }
  function _u(e) {
    try {
      var n = "", t = null;
      do
        n += B0(e, t), t = e, e = e.return;
      while (e);
      return n;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Tr = Object.prototype.hasOwnProperty, Nr = s.unstable_scheduleCallback, Er = s.unstable_cancelCallback, L0 = s.unstable_shouldYield, q0 = s.unstable_requestPaint, xn = s.unstable_now, H0 = s.unstable_getCurrentPriorityLevel, Du = s.unstable_ImmediatePriority, Mu = s.unstable_UserBlockingPriority, _s = s.unstable_NormalPriority, Y0 = s.unstable_LowPriority, Ou = s.unstable_IdlePriority, Q0 = s.log, G0 = s.unstable_setDisableYieldValue, Ti = null, wn = null;
  function Tt(e) {
    if (typeof Q0 == "function" && G0(e), wn && typeof wn.setStrictMode == "function")
      try {
        wn.setStrictMode(Ti, e);
      } catch {
      }
  }
  var Sn = Math.clz32 ? Math.clz32 : Z0, K0 = Math.log, V0 = Math.LN2;
  function Z0(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (K0(e) / V0 | 0) | 0;
  }
  var Ds = 256, Ms = 262144, Os = 4194304;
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
  function Us(e, n, t) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var i = 0, o = e.suspendedLanes, c = e.pingedLanes;
    e = e.warmLanes;
    var f = a & 134217727;
    return f !== 0 ? (a = f & ~o, a !== 0 ? i = oa(a) : (c &= f, c !== 0 ? i = oa(c) : t || (t = f & ~e, t !== 0 && (i = oa(t))))) : (f = a & ~o, f !== 0 ? i = oa(f) : c !== 0 ? i = oa(c) : t || (t = a & ~e, t !== 0 && (i = oa(t)))), i === 0 ? 0 : n !== 0 && n !== i && (n & o) === 0 && (o = i & -i, t = n & -n, o >= t || o === 32 && (t & 4194048) !== 0) ? n : i;
  }
  function Ni(e, n) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & n) === 0;
  }
  function Uu(e, n) {
    (n & 8) !== 0 && (n |= n & 32);
    var t = e.entangledLanes;
    if (t !== 0)
      for (e = e.entanglements, t &= n; 0 < t; ) {
        var a = 31 - Sn(t), i = 1 << a;
        n |= e[a], t &= ~i;
      }
    return n;
  }
  function $0(e, n) {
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
  function Bu() {
    var e = Os;
    return Os <<= 1, (Os & 62914560) === 0 && (Os = 4194304), e;
  }
  function _r(e) {
    for (var n = [], t = 0; 31 > t; t++) n.push(e);
    return n;
  }
  function Ei(e, n) {
    e.pendingLanes |= n, n !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function P0(e, n, t, a, i, o) {
    var c = e.pendingLanes;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= t, e.entangledLanes &= t, e.errorRecoveryDisabledLanes &= t, e.shellSuspendCounter = 0;
    var f = e.entanglements, g = e.expirationTimes, C = e.hiddenUpdates;
    for (t = c & ~t; 0 < t; ) {
      var N = 31 - Sn(t), _ = 1 << N;
      f[N] = 0, g[N] = -1;
      var j = C[N];
      if (j !== null)
        for (C[N] = null, N = 0; N < j.length; N++) {
          var T = j[N];
          T !== null && (T.lane &= -536870913);
        }
      t &= ~_;
    }
    a !== 0 && Lu(e, a, 0), o !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= o & ~(c & ~n));
  }
  function Lu(e, n, t) {
    e.pendingLanes |= n, e.suspendedLanes &= ~n;
    var a = 31 - Sn(n);
    e.entangledLanes |= n, e.entanglements[a] = e.entanglements[a] | 1073741824 | t & 261930;
  }
  function qu(e, n) {
    var t = e.entangledLanes |= n;
    for (e = e.entanglements; t; ) {
      var a = 31 - Sn(t), i = 1 << a;
      i & n | e[a] & n && (e[a] |= n), t &= ~i;
    }
  }
  function Hu(e, n) {
    var t = n & -n;
    return t = (t & 42) !== 0 ? 1 : Dr(t), (t & (e.suspendedLanes | n)) !== 0 ? 0 : t;
  }
  function Dr(e) {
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
  function Mr(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Yu() {
    var e = ee.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Xp(e.type));
  }
  function Qu(e, n) {
    var t = ee.p;
    try {
      return ee.p = e, n();
    } finally {
      ee.p = t;
    }
  }
  var dt = Math.random().toString(36).slice(2), en = "__reactFiber$" + dt, pn = "__reactProps$" + dt, La = "__reactContainer$" + dt, Gu = "__reactEvents$" + dt, X0 = "__reactListeners$" + dt, J0 = "__reactHandles$" + dt, Ku = "__reactResources$" + dt, _i = "__reactMarker$" + dt, Bs = "__reactLoad$" + dt;
  function Ls(e) {
    delete e[en], delete e[pn], delete e[X0], delete e[J0];
  }
  function ra(e) {
    var n;
    if (n = e[en]) return n;
    for (var t = e.parentNode; t; ) {
      if (n = t[La] || t[en]) {
        if (t = n.alternate, n.child !== null || t !== null && t.child !== null)
          for (e = Tp(e); e !== null; ) {
            if (t = e[en]) return t;
            e = Tp(e);
          }
        return n;
      }
      e = t, t = e.parentNode;
    }
    return null;
  }
  function qa(e) {
    if (e = e[en] || e[La]) {
      var n = e.tag;
      if (n === 5 || n === 6 || n === 13 || n === 31 || n === 26 || n === 27 || n === 3)
        return e;
    }
    return null;
  }
  function Di(e) {
    var n = e.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return e.stateNode;
    throw Error(u(33));
  }
  function Ha(e) {
    var n = e[Ku];
    return n || (n = e[Ku] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), n;
  }
  function Xe(e) {
    e[_i] = !0;
  }
  function Vu(e) {
    e[Bs] = void 0;
  }
  var Zu = /* @__PURE__ */ new Set(), $u = {};
  function la(e, n) {
    Ya(e, n), Ya(e + "Capture", n);
  }
  function Ya(e, n) {
    for ($u[e] = n, e = 0; e < n.length; e++)
      Zu.add(n[e]);
  }
  var I0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Pu = {}, Xu = {};
  function F0(e) {
    return Tr.call(Xu, e) ? !0 : Tr.call(Pu, e) ? !1 : I0.test(e) ? Xu[e] = !0 : (Pu[e] = !0, !1);
  }
  var be = !1;
  function Ju() {
    var e = be;
    return be = !1, e;
  }
  function qs(e, n, t) {
    if (F0(n))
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
  function Hs(e, n, t) {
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
  function ft(e, n, t, a) {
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
  function Iu(e) {
    var n = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (n === "checkbox" || n === "radio");
  }
  function W0(e, n, t) {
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
  function Or(e) {
    if (!e._valueTracker) {
      var n = Iu(e) ? "checked" : "value";
      e._valueTracker = W0(
        e,
        n,
        "" + e[n]
      );
    }
  }
  function Fu(e) {
    if (!e) return !1;
    var n = e._valueTracker;
    if (!n) return !0;
    var t = n.getValue(), a = "";
    return e && (a = Iu(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== t ? (n.setValue(e), !0) : !1;
  }
  var ex = /[\n"\\]/g;
  function _n(e) {
    return e.replace(
      ex,
      function(n) {
        return "\\" + n.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Ur(e, n, t, a, i, o, c, f) {
    e.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? e.type = c : e.removeAttribute("type"), n != null ? c === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + jn(n)) : e.value !== "" + jn(n) && (e.value = "" + jn(n)) : c !== "submit" && c !== "reset" || e.removeAttribute("value"), n != null ? c === "number" && e.value == n ? Br(e, jn(e.value)) : Br(e, jn(n)) : t != null ? Br(e, jn(t)) : a != null && e.removeAttribute("value"), i == null && o != null && (e.defaultChecked = !!o), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.name = "" + jn(f) : e.removeAttribute("name");
  }
  function Wu(e, n, t, a, i, o, c, f) {
    if (o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.type = o), n != null || t != null) {
      if (!(o !== "submit" && o !== "reset" || n != null)) {
        Or(e);
        return;
      }
      t = t != null ? "" + jn(t) : "", n = n != null ? "" + jn(n) : t, f || n === e.value || (e.value = n), e.defaultValue = n;
    }
    a = a ?? i, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = f ? e.checked : !!a, e.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.name = c), Or(e);
  }
  function Br(e, n) {
    e.defaultValue !== "" + n && (e.defaultValue = "" + n);
  }
  function Qa(e, n, t, a) {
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
  function ed(e, n, t) {
    if (n != null && (n = "" + jn(n), n !== e.value && (e.value = n), t == null)) {
      e.defaultValue !== n && (e.defaultValue = n);
      return;
    }
    e.defaultValue = t != null ? "" + jn(t) : "";
  }
  function nd(e, n, t, a) {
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
    t = jn(n), e.defaultValue = t, a = e.textContent, a === t && a !== "" && a !== null && (e.value = a), Or(e);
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
  var nx = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function td(e, n, t) {
    var a = n.indexOf("--") === 0;
    t == null || typeof t == "boolean" || t === "" ? a ? e.setProperty(n, "") : n === "float" ? e.cssFloat = "" : e[n] = "" : a ? e.setProperty(n, t) : typeof t != "number" || t === 0 || nx.has(n) ? n === "float" ? e.cssFloat = t : e[n] = ("" + t).trim() : e[n] = t + "px";
  }
  function ad(e, n, t) {
    if (n != null && typeof n != "object")
      throw Error(u(62));
    if (e = e.style, t != null) {
      for (var a in t)
        !t.hasOwnProperty(a) || n != null && n.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", be = !0);
      for (var i in n)
        a = n[i], n.hasOwnProperty(i) && t[i] !== a && (td(e, i, a), be = !0);
    } else
      for (var o in n)
        n.hasOwnProperty(o) && td(e, o, n[o]);
  }
  function Lr(e) {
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
  var tx = /* @__PURE__ */ new Map([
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
  ]), ax = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ys(e) {
    return ax.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Fn() {
  }
  var qr = null;
  function Hr(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Ka = null, Va = null;
  function id(e) {
    var n = qa(e);
    if (n && (e = n.stateNode)) {
      var t = e[pn] || null;
      e: switch (e = n.stateNode, n.type) {
        case "input":
          if (Ur(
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
              'input[name="' + _n(
                "" + n
              ) + '"][type="radio"]'
            ), n = 0; n < t.length; n++) {
              var a = t[n];
              if (a !== e && a.form === e.form) {
                var i = a[pn] || null;
                if (!i) throw Error(u(90));
                Ur(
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
              a = t[n], a.form === e.form && Fu(a);
          }
          break e;
        case "textarea":
          ed(e, t.value, t.defaultValue);
          break e;
        case "select":
          n = t.value, n != null && Qa(e, !!t.multiple, n, !1);
      }
    }
  }
  var Yr = !1;
  function sd(e, n, t) {
    if (Yr) return e(n, t);
    Yr = !0;
    try {
      var a = e(n);
      return a;
    } finally {
      if (Yr = !1, (Ka !== null || Va !== null) && (Qo(), Ka && (n = Ka, e = Va, Va = Ka = null, id(n), e)))
        for (n = 0; n < e.length; n++) id(e[n]);
    }
  }
  function Mi(e, n) {
    var t = e.stateNode;
    if (t === null) return null;
    var a = t[pn] || null;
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
  var ht = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Qr = !1;
  if (ht)
    try {
      var Oi = {};
      Object.defineProperty(Oi, "passive", {
        get: function() {
          Qr = !0;
        }
      }), window.addEventListener("test", Oi, Oi), window.removeEventListener("test", Oi, Oi);
    } catch {
      Qr = !1;
    }
  var Nt = null, Gr = null, Qs = null;
  function od() {
    if (Qs) return Qs;
    var e, n = Gr, t = n.length, a, i = "value" in Nt ? Nt.value : Nt.textContent, o = i.length;
    for (e = 0; e < t && n[e] === i[e]; e++) ;
    var c = t - e;
    for (a = 1; a <= c && n[t - a] === i[o - a]; a++) ;
    return Qs = i.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Gs(e) {
    var n = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && n === 13 && (e = 13)) : e = n, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ks() {
    return !0;
  }
  function rd() {
    return !1;
  }
  function un(e) {
    function n(t, a, i, o, c) {
      this._reactName = t, this._targetInst = i, this.type = a, this.nativeEvent = o, this.target = c, this.currentTarget = null;
      for (var f in e)
        e.hasOwnProperty(f) && (t = e[f], this[f] = t ? t(o) : o[f]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Ks : rd, this.isPropagationStopped = rd, this;
    }
    return M(n.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var t = this.nativeEvent;
        t && (t.preventDefault ? t.preventDefault() : typeof t.returnValue != "unknown" && (t.returnValue = !1), this.isDefaultPrevented = Ks);
      },
      stopPropagation: function() {
        var t = this.nativeEvent;
        t && (t.stopPropagation ? t.stopPropagation() : typeof t.cancelBubble != "unknown" && (t.cancelBubble = !0), this.isPropagationStopped = Ks);
      },
      persist: function() {
      },
      isPersistent: Ks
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
  }, Vs = un(Et), Ui = M({}, Et, { view: 0, detail: 0 }), ix = un(Ui), Kr, Vr, Bi, Zs = M({}, Ui, {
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
    getModifierState: $r,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Bi && (Bi && e.type === "mousemove" ? (Kr = e.screenX - Bi.screenX, Vr = e.screenY - Bi.screenY) : Vr = Kr = 0, Bi = e), Kr);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Vr;
    }
  }), ld = un(Zs), sx = M({}, Zs, { dataTransfer: 0 }), ox = un(sx), rx = M({}, Ui, { relatedTarget: 0 }), Zr = un(rx), lx = M({}, Et, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), cx = un(lx), ux = M({}, Et, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), dx = un(ux), fx = M({}, Et, { data: 0 }), cd = un(fx), hx = {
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
  }, px = {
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
  }, gx = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function mx(e) {
    var n = this.nativeEvent;
    return n.getModifierState ? n.getModifierState(e) : (e = gx[e]) ? !!n[e] : !1;
  }
  function $r() {
    return mx;
  }
  var vx = M({}, Ui, {
    key: function(e) {
      if (e.key) {
        var n = hx[e.key] || e.key;
        if (n !== "Unidentified") return n;
      }
      return e.type === "keypress" ? (e = Gs(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? px[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: $r,
    charCode: function(e) {
      return e.type === "keypress" ? Gs(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Gs(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), yx = un(vx), bx = M({}, Zs, {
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
  }), ud = un(bx), kx = M({}, Et, { submitter: 0 }), xx = un(kx), wx = M({}, Ui, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: $r
  }), Sx = un(wx), jx = M({}, Et, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), zx = un(jx), Cx = M({}, Zs, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Ax = un(Cx), Rx = M({}, Et, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Tx = un(Rx), Nx = [9, 13, 27, 32], Pr = ht && "CompositionEvent" in window, Li = null;
  ht && "documentMode" in document && (Li = document.documentMode);
  var Ex = ht && "TextEvent" in window && !Li, dd = ht && (!Pr || Li && 8 < Li && 11 >= Li), fd = " ", hd = !1;
  function pd(e, n) {
    switch (e) {
      case "keyup":
        return Nx.indexOf(n.keyCode) !== -1;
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
  function gd(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Za = !1;
  function _x(e, n) {
    switch (e) {
      case "compositionend":
        return gd(n);
      case "keypress":
        return n.which !== 32 ? null : (hd = !0, fd);
      case "textInput":
        return e = n.data, e === fd && hd ? null : e;
      default:
        return null;
    }
  }
  function Dx(e, n) {
    if (Za)
      return e === "compositionend" || !Pr && pd(e, n) ? (e = od(), Qs = Gr = Nt = null, Za = !1, e) : null;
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
        return dd && n.locale !== "ko" ? null : n.data;
      default:
        return null;
    }
  }
  var Mx = {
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
  function md(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n === "input" ? !!Mx[e.type] : n === "textarea";
  }
  function vd(e, n, t, a) {
    Ka ? Va ? Va.push(a) : Va = [a] : Ka = a, n = Po(n, "onChange"), 0 < n.length && (t = new Vs(
      "onChange",
      "change",
      null,
      t,
      a
    ), e.push({ event: t, listeners: n }));
  }
  var qi = null, Hi = null;
  function Ox(e) {
    sp(e, 0);
  }
  function $s(e) {
    var n = Di(e);
    if (Fu(n)) return e;
  }
  function yd(e, n) {
    if (e === "change") return n;
  }
  var bd = !1;
  if (ht) {
    var Xr;
    if (ht) {
      var Jr = "oninput" in document;
      if (!Jr) {
        var kd = document.createElement("div");
        kd.setAttribute("oninput", "return;"), Jr = typeof kd.oninput == "function";
      }
      Xr = Jr;
    } else Xr = !1;
    bd = Xr && (!document.documentMode || 9 < document.documentMode);
  }
  function xd() {
    qi && (qi.detachEvent("onpropertychange", wd), Hi = qi = null);
  }
  function wd(e) {
    if (e.propertyName === "value" && $s(Hi)) {
      var n = [];
      vd(
        n,
        Hi,
        e,
        Hr(e)
      ), sd(Ox, n);
    }
  }
  function Ux(e, n, t) {
    e === "focusin" ? (xd(), qi = n, Hi = t, qi.attachEvent("onpropertychange", wd)) : e === "focusout" && xd();
  }
  function Bx(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return $s(Hi);
  }
  function Lx(e, n) {
    if (e === "click") return $s(n);
  }
  function qx(e, n) {
    if (e === "input" || e === "change")
      return $s(n);
  }
  function Hx(e, n) {
    return e === n && (e !== 0 || 1 / e === 1 / n) || e !== e && n !== n;
  }
  var zn = typeof Object.is == "function" ? Object.is : Hx;
  function Yi(e, n) {
    if (zn(e, n)) return !0;
    if (typeof e != "object" || e === null || typeof n != "object" || n === null)
      return !1;
    var t = Object.keys(e), a = Object.keys(n);
    if (t.length !== a.length) return !1;
    for (a = 0; a < t.length; a++) {
      var i = t[a];
      if (!Tr.call(n, i) || !zn(e[i], n[i]))
        return !1;
    }
    return !0;
  }
  function Ir(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Sd(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function jd(e, n) {
    var t = Sd(e);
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
      t = Sd(t);
    }
  }
  function zd(e, n) {
    return e && n ? e === n ? !0 : e && e.nodeType === 3 ? !1 : n && n.nodeType === 3 ? zd(e, n.parentNode) : "contains" in e ? e.contains(n) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(n) & 16) : !1 : !1;
  }
  function Cd(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var n = Ir(e.document); n instanceof e.HTMLIFrameElement; ) {
      try {
        var t = typeof n.contentWindow.location.href == "string";
      } catch {
        t = !1;
      }
      if (t) e = n.contentWindow;
      else break;
      n = Ir(e.document);
    }
    return n;
  }
  function Fr(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n && (n === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || n === "textarea" || e.contentEditable === "true");
  }
  var Yx = ht && "documentMode" in document && 11 >= document.documentMode, $a = null, Wr = null, Qi = null, el = !1;
  function Ad(e, n, t) {
    var a = t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
    el || $a == null || $a !== Ir(a) || (a = $a, "selectionStart" in a && Fr(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Qi && Yi(Qi, a) || (Qi = a, a = Po(Wr, "onSelect"), 0 < a.length && (n = new Vs(
      "onSelect",
      "select",
      null,
      n,
      t
    ), e.push({ event: n, listeners: a }), n.target = $a)));
  }
  function ca(e, n) {
    var t = {};
    return t[e.toLowerCase()] = n.toLowerCase(), t["Webkit" + e] = "webkit" + n, t["Moz" + e] = "moz" + n, t;
  }
  var Pa = {
    animationend: ca("Animation", "AnimationEnd"),
    animationiteration: ca("Animation", "AnimationIteration"),
    animationstart: ca("Animation", "AnimationStart"),
    transitionrun: ca("Transition", "TransitionRun"),
    transitionstart: ca("Transition", "TransitionStart"),
    transitioncancel: ca("Transition", "TransitionCancel"),
    transitionend: ca("Transition", "TransitionEnd")
  }, nl = {}, Rd = {};
  ht && (Rd = document.createElement("div").style, "AnimationEvent" in window || (delete Pa.animationend.animation, delete Pa.animationiteration.animation, delete Pa.animationstart.animation), "TransitionEvent" in window || delete Pa.transitionend.transition);
  function ua(e) {
    if (nl[e]) return nl[e];
    if (!Pa[e]) return e;
    var n = Pa[e], t;
    for (t in n)
      if (n.hasOwnProperty(t) && t in Rd)
        return nl[e] = n[t];
    return e;
  }
  var Td = ua("animationend"), Nd = ua("animationiteration"), Ed = ua("animationstart"), Qx = ua("transitionrun"), Gx = ua("transitionstart"), Kx = ua("transitioncancel"), _d = ua("transitionend"), Dd = /* @__PURE__ */ new Map(), tl = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  tl.push("scrollEnd");
  function Gn(e, n) {
    Dd.set(e, n), la(n, [e]);
  }
  var Vx = 0;
  function pt(e, n) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (n.autoName !== null) return n.autoName;
    e = $n.identifierPrefix;
    var t = Vx++;
    return e = "_" + e + "t_" + t.toString(32) + "_", n.autoName = e;
  }
  function Md(e) {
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
    return e = Md(e), n = Md(n), n == null ? e === "auto" ? null : e : n === "auto" ? null : n;
  }
  var Ps = typeof reportError == "function" ? reportError : function(e) {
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
  }, Dn = [], Xa = 0, al = 0;
  function Xs() {
    for (var e = Xa, n = al = Xa = 0; n < e; ) {
      var t = Dn[n];
      Dn[n++] = null;
      var a = Dn[n];
      Dn[n++] = null;
      var i = Dn[n];
      Dn[n++] = null;
      var o = Dn[n];
      if (Dn[n++] = null, a !== null && i !== null) {
        var c = a.pending;
        c === null ? i.next = i : (i.next = c.next, c.next = i), a.pending = i;
      }
      o !== 0 && Od(t, i, o);
    }
  }
  function Js(e, n, t, a) {
    Dn[Xa++] = e, Dn[Xa++] = n, Dn[Xa++] = t, Dn[Xa++] = a, al |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function il(e, n, t, a) {
    return Js(e, n, t, a), Is(e);
  }
  function da(e, n) {
    return Js(e, null, null, n), Is(e);
  }
  function Od(e, n, t) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t);
    for (var i = !1, o = e.return; o !== null; )
      o.childLanes |= t, a = o.alternate, a !== null && (a.childLanes |= t), o.tag === 22 && (e = o.stateNode, e === null || e._visibility & 1 || (i = !0)), e = o, o = o.return;
    return e.tag === 3 ? (o = e.stateNode, i && n !== null && (i = 31 - Sn(t), e = o.hiddenUpdates, a = e[i], a === null ? e[i] = [n] : a.push(n), n.lane = t | 536870912), o) : null;
  }
  function Is(e) {
    if (50 < us)
      throw us = 0, Yo = null, Error(u(185));
    for (var n = e.return; n !== null; )
      e = n, n = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Ja = {};
  function Zx(e, n, t, a) {
    this.tag = e, this.key = t, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = n, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function gn(e, n, t, a) {
    return new Zx(e, n, t, a);
  }
  function sl(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function mt(e, n) {
    var t = e.alternate;
    return t === null ? (t = gn(
      e.tag,
      n,
      e.key,
      e.mode
    ), t.elementType = e.elementType, t.type = e.type, t.stateNode = e.stateNode, t.alternate = e, e.alternate = t) : (t.pendingProps = n, t.type = e.type, t.flags = 0, t.subtreeFlags = 0, t.deletions = null), t.flags = e.flags & 1206910976, t.childLanes = e.childLanes, t.lanes = e.lanes, t.child = e.child, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, n = e.dependencies, t.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }, t.sibling = e.sibling, t.index = e.index, t.ref = e.ref, t.refCleanup = e.refCleanup, t;
  }
  function Ud(e, n) {
    e.flags &= 1206910978;
    var t = e.alternate;
    return t === null ? (e.childLanes = 0, e.lanes = n, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, e.type = t.type, n = t.dependencies, e.dependencies = n === null ? null : {
      lanes: n.lanes,
      firstContext: n.firstContext
    }), e;
  }
  function Fs(e, n, t, a, i, o) {
    var c = 0;
    if (a = e, typeof a == "function") sl(a) && (c = 1);
    else if (typeof a == "string")
      c = kw(
        e,
        t,
        In.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case Pe:
          return e = gn(31, t, n, i), e.elementType = Pe, e.lanes = o, e;
        case de:
          return fa(t.children, i, o, n);
        case Ye:
          c = 8, i |= 24;
          break;
        case cn:
          return e = gn(12, t, n, i | 2), e.elementType = cn, e.lanes = o, e;
        case I:
          return e = gn(13, t, n, i), e.elementType = I, e.lanes = o, e;
        case F:
          return e = gn(19, t, n, i), e.elementType = F, e.lanes = o, e;
        case Qn:
        case x:
          return e = i | 32, e = gn(30, t, n, e), e.elementType = x, e.lanes = o, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case X:
                c = 10;
                break e;
              case kn:
                c = 9;
                break e;
              case H:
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
    return n = gn(c, t, n, i), n.elementType = e, n.type = a, n.lanes = o, n;
  }
  function fa(e, n, t, a) {
    return e = gn(7, e, a, n), e.lanes = t, e;
  }
  function ol(e, n, t) {
    return e = gn(6, e, null, n), e.lanes = t, e;
  }
  function Bd(e) {
    var n = gn(18, null, null, 0);
    return n.stateNode = e, n;
  }
  function rl(e, n, t) {
    return n = gn(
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
  var Ld = /* @__PURE__ */ new WeakMap();
  function Mn(e, n) {
    if (typeof e == "object" && e !== null) {
      var t = Ld.get(e);
      return t !== void 0 ? t : (n = {
        value: e,
        source: n,
        stack: _u(n)
      }, Ld.set(e, n), n);
    }
    return {
      value: e,
      source: n,
      stack: _u(n)
    };
  }
  var Ia = [], Fa = 0, Ws = null, Gi = 0, On = [], Un = 0, _t = null, Wn = 1, et = "";
  function vt(e, n) {
    Ia[Fa++] = Gi, Ia[Fa++] = Ws, Ws = e, Gi = n;
  }
  function qd(e, n, t) {
    On[Un++] = Wn, On[Un++] = et, On[Un++] = _t, _t = e;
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
  function eo(e) {
    e.return !== null && (vt(e, 1), qd(e, 1, 0));
  }
  function ll(e) {
    for (; e === Ws; )
      Ws = Ia[--Fa], Ia[Fa] = null, Gi = Ia[--Fa], Ia[Fa] = null;
    for (; e === _t; )
      _t = On[--Un], On[Un] = null, et = On[--Un], On[Un] = null, Wn = On[--Un], On[Un] = null;
  }
  function Hd(e, n) {
    On[Un++] = Wn, On[Un++] = et, On[Un++] = _t, Wn = n.id, et = n.overflow, _t = e;
  }
  var Je = null, _e = null, oe = !1, Dt = null, Bn = !1, cl = Error(u(519));
  function Mt(e) {
    var n = Error(
      u(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ki(Mn(n, e)), cl;
  }
  function Yd(e) {
    var n = e.stateNode, t = e.type, a = e.memoizedProps;
    switch (n[en] = e, n[pn] = a, t) {
      case "dialog":
        ce("cancel", n), ce("close", n);
        break;
      case "iframe":
      case "object":
      case "embed":
        ce("load", n);
        break;
      case "video":
      case "audio":
        for (t = 0; t < fs.length; t++)
          ce(fs[t], n);
        break;
      case "source":
        ce("error", n);
        break;
      case "img":
      case "image":
      case "link":
        ce("error", n), ce("load", n);
        break;
      case "details":
        ce("toggle", n);
        break;
      case "input":
        ce("invalid", n), Wu(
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
        ce("invalid", n);
        break;
      case "textarea":
        ce("invalid", n), nd(n, a.value, a.defaultValue, a.children);
    }
    t = a.children, typeof t != "string" && typeof t != "number" && typeof t != "bigint" || n.textContent === "" + t || a.suppressHydrationWarning === !0 || cp(n.textContent, t) ? (a.popover != null && (ce("beforetoggle", n), ce("toggle", n)), a.onScroll != null && ce("scroll", n), a.onScrollEnd != null && ce("scrollend", n), a.onClick != null && (n.onclick = Fn), n = !0) : n = !1, n || Mt(e, !0);
  }
  function no(e) {
    for (Je = e.return; Je; )
      switch (Je.tag) {
        case 5:
        case 31:
        case 13:
          Bn = !1;
          return;
        case 27:
        case 3:
          Bn = !0;
          return;
        default:
          Je = Je.return;
      }
  }
  function Wa(e) {
    if (e !== Je) return !1;
    if (!oe) return no(e), oe = !0, !1;
    var n = e.tag, t;
    if ((t = n !== 3 && n !== 27) && ((t = n === 5) && (t = e.type, t = !(t !== "form" && t !== "button") || qc(e.type, e.memoizedProps)), t = !t), t && _e && Mt(e), no(e), n === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      _e = Rp(e);
    } else if (n === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      _e = Rp(e);
    } else
      n === 27 ? (n = _e, Jt(e.type) ? (e = Pc, Pc = null, _e = e) : _e = n) : _e = Je ? qn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ha() {
    _e = Je = null, oe = !1;
  }
  function ul() {
    var e = Dt;
    return e !== null && (yn === null ? yn = e : yn.push.apply(
      yn,
      e
    ), Dt = null), e;
  }
  function Ki(e) {
    Dt === null ? Dt = [e] : Dt.push(e);
  }
  var dl = Jn(null), pa = null, yt = null;
  function Ot(e, n, t) {
    Ee(dl, n._currentValue), n._currentValue = t;
  }
  function bt(e) {
    e._currentValue = dl.current, We(dl);
  }
  function to(e, n, t) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & n) !== n ? (e.childLanes |= n, a !== null && (a.childLanes |= n)) : a !== null && (a.childLanes & n) !== n && (a.childLanes |= n), e === t) break;
      e = e.return;
    }
  }
  function fl(e, n, t, a) {
    var i = e.child;
    for (i !== null && (i.return = e); i !== null; ) {
      var o = i.dependencies;
      if (o !== null) {
        var c = i.child;
        o = o.firstContext;
        e: for (; o !== null; ) {
          var f = o;
          o = i;
          for (var g = 0; g < n.length; g++)
            if (f.context === n[g]) {
              o.lanes |= t, f = o.alternate, f !== null && (f.lanes |= t), to(
                o.return,
                t,
                e
              ), a || (c = null);
              break e;
            }
          o = f.next;
        }
      } else if (i.tag === 18) {
        if (c = i.return, c === null) throw Error(u(341));
        c.lanes |= t, o = c.alternate, o !== null && (o.lanes |= t), to(c, t, e), c = null;
      } else
        i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= t, c = i.alternate, c !== null && (c.lanes |= t), to(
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
          var f = i.type;
          zn(i.pendingProps.value, c.value) || (e !== null ? e.push(f) : e = [f]);
        }
      } else if (i === Ts.current) {
        if (c = i.alternate, c === null) throw Error(u(387));
        c.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push(ji) : e = [ji]);
      }
      i = i.return;
    }
    return e !== null && fl(
      n,
      e,
      t,
      a
    ), n.flags |= 262144, e !== null;
  }
  function ao(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!zn(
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
  function nn(e) {
    return Qd(pa, e);
  }
  function io(e, n) {
    return pa === null && ma(e), Qd(e, n);
  }
  function Qd(e, n) {
    var t = n._currentValue;
    if (n = { context: n, memoizedValue: t, next: null }, yt === null) {
      if (e === null) throw Error(u(308));
      yt = n, e.dependencies = { lanes: 0, firstContext: n }, e.flags |= 524288;
    } else yt = yt.next = n;
    return t;
  }
  var $x = typeof AbortController < "u" ? AbortController : function() {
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
  }, Px = s.unstable_scheduleCallback, Xx = s.unstable_NormalPriority, Qe = {
    $$typeof: X,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function hl() {
    return {
      controller: new $x(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Vi(e) {
    e.refCount--, e.refCount === 0 && Px(Xx, function() {
      e.controller.abort();
    });
  }
  function Gd(e, n) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var t = e.transitionTypes;
      for (t === null && (t = e.transitionTypes = []), e = 0; e < n.length; e++) {
        var a = n[e];
        t.indexOf(a) === -1 && t.push(a);
      }
    }
  }
  var Zi = null;
  function Jx(e) {
    var n = e.transitionTypes;
    return e.transitionTypes = null, n;
  }
  var $i = null, pl = 0, va = 0, ei = null;
  function Ix(e, n) {
    if ($i === null) {
      var t = $i = [];
      pl = 0, va = Nc(), ei = {
        status: "pending",
        value: void 0,
        then: function(a) {
          t.push(a);
        }
      };
    }
    return pl++, n.then(Kd, Kd), n;
  }
  function Kd() {
    if (--pl === 0 && (Zi = null, $i !== null)) {
      ei !== null && (ei.status = "fulfilled");
      var e = $i;
      $i = null, va = 0, ei = null;
      for (var n = 0; n < e.length; n++) (0, e[n])();
    }
  }
  function Fx(e, n) {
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
  var Vd = Z.S;
  Z.S = function(e, n) {
    if (Lh = xn(), typeof n == "object" && n !== null && typeof n.then == "function" && Ix(e, n), Zi !== null)
      for (var t = yi; t !== null; )
        Gd(t, Zi), t = t.next;
    if (t = e.types, t !== null) {
      for (var a = yi; a !== null; )
        Gd(a, t), a = a.next;
      if (va !== 0) {
        a = Zi, a === null && (a = Zi = []);
        for (var i = 0; i < t.length; i++) {
          var o = t[i];
          a.indexOf(o) === -1 && a.push(o);
        }
      }
    }
    Vd !== null && Vd(e, n);
  };
  var ya = Jn(null);
  function gl() {
    var e = ya.current;
    return e !== null ? e : Ne.pooledCache;
  }
  function so(e, n) {
    n === null ? Ee(ya, ya.current) : Ee(ya, n.pool);
  }
  function Zd() {
    var e = gl();
    return e === null ? null : { parent: Qe._currentValue, pool: e };
  }
  var ni = Error(u(460)), ml = Error(u(474)), oo = Error(u(542)), ro = { then: function() {
  } };
  function $d(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Pd(e, n, t) {
    switch (t = e[t], t === void 0 ? e.push(n) : t !== n && (n.then(Fn, Fn), n = t), n.status) {
      case "fulfilled":
        return n.value;
      case "rejected":
        throw e = n.reason, Jd(e), e === void 0 && !("reason" in n) ? Error(u(600)) : e;
      default:
        if (typeof n.status == "string") n.then(Fn, Fn);
        else {
          if (e = Ne, e !== null && 100 < e.shellSuspendCounter)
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
            throw e = n.reason, Jd(e), e;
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
  function Xd() {
    if (ka === null) throw Error(u(459));
    var e = ka;
    return ka = null, e;
  }
  function Jd(e) {
    if (e === ni || e === oo)
      throw Error(u(483));
  }
  var ti = null, Pi = 0;
  function lo(e) {
    var n = Pi;
    return Pi += 1, ti === null && (ti = []), Pd(ti, e, n);
  }
  function Ut(e, n) {
    n = n.props.ref, e.ref = n !== void 0 ? n : null;
  }
  function co(e, n) {
    throw n.$$typeof === L ? Error(u(525)) : (e = Object.prototype.toString.call(n), Error(
      u(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : e
      )
    ));
  }
  function Id(e) {
    function n(z, y) {
      if (e) {
        var A = z.deletions;
        A === null ? (z.deletions = [y], z.flags |= 16) : A.push(y);
      }
    }
    function t(z, y) {
      if (!e) return null;
      for (; y !== null; )
        n(z, y), y = y.sibling;
      return null;
    }
    function a(z) {
      for (var y = /* @__PURE__ */ new Map(); z !== null; )
        z.key === null ? y.set(z.index, z) : y.set(z.key, z), z = z.sibling;
      return y;
    }
    function i(z, y) {
      return z = mt(z, y), z.index = 0, z.sibling = null, z;
    }
    function o(z, y, A) {
      return z.index = A, e ? (A = z.alternate, A !== null ? (A = A.index, A < y ? (z.flags |= 2, y) : A) : (z.flags |= 134217730, y)) : (z.flags |= 1048576, y);
    }
    function c(z) {
      return e && z.alternate === null && (z.flags |= 134217730), z;
    }
    function f(z, y, A, E) {
      return y === null || y.tag !== 6 ? (y = ol(A, z.mode, E), y.return = z, y) : (y = i(y, A), y.return = z, y);
    }
    function g(z, y, A, E) {
      var Q = A.type;
      return Q === de ? (z = N(
        z,
        y,
        A.props.children,
        E,
        A.key
      ), Ut(z, A), z) : y !== null && (y.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === me && ba(Q) === y.type) ? (y = i(y, A.props), Ut(y, A), y.return = z, y) : (y = Fs(
        A.type,
        A.key,
        A.props,
        null,
        z.mode,
        E
      ), Ut(y, A), y.return = z, y);
    }
    function C(z, y, A, E) {
      return y === null || y.tag !== 4 || y.stateNode.containerInfo !== A.containerInfo || y.stateNode.implementation !== A.implementation ? (y = rl(A, z.mode, E), y.return = z, y) : (y = i(y, A.children || []), y.return = z, y);
    }
    function N(z, y, A, E, Q) {
      return y === null || y.tag !== 7 ? (y = fa(
        A,
        z.mode,
        E,
        Q
      ), y.return = z, y) : (y = i(y, A), y.return = z, y);
    }
    function _(z, y, A) {
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return y = ol(
          "" + y,
          z.mode,
          A
        ), y.return = z, y;
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case V:
            return A = Fs(
              y.type,
              y.key,
              y.props,
              null,
              z.mode,
              A
            ), Ut(A, y), A.return = z, A;
          case pe:
            return y = rl(
              y,
              z.mode,
              A
            ), y.return = z, y;
          case me:
            return y = ba(y), _(z, y, A);
        }
        if (xe(y) || Y(y))
          return y = fa(
            y,
            z.mode,
            A,
            null
          ), y.return = z, y;
        if (typeof y.then == "function")
          return _(z, lo(y), A);
        if (y.$$typeof === X)
          return _(
            z,
            io(z, y),
            A
          );
        co(z, y);
      }
      return null;
    }
    function j(z, y, A, E) {
      var Q = y !== null ? y.key : null;
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return Q !== null ? null : f(z, y, "" + A, E);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case V:
            return A.key === Q ? g(z, y, A, E) : null;
          case pe:
            return A.key === Q ? C(z, y, A, E) : null;
          case me:
            return A = ba(A), j(z, y, A, E);
        }
        if (xe(A) || Y(A))
          return Q !== null ? null : N(z, y, A, E, null);
        if (typeof A.then == "function")
          return j(
            z,
            y,
            lo(A),
            E
          );
        if (A.$$typeof === X)
          return j(
            z,
            y,
            io(z, A),
            E
          );
        co(z, A);
      }
      return null;
    }
    function T(z, y, A, E, Q) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return z = z.get(A) || null, f(y, z, "" + E, Q);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case V:
            return z = z.get(
              E.key === null ? A : E.key
            ) || null, g(y, z, E, Q);
          case pe:
            return z = z.get(
              E.key === null ? A : E.key
            ) || null, C(y, z, E, Q);
          case me:
            return E = ba(E), T(
              z,
              y,
              A,
              E,
              Q
            );
        }
        if (xe(E) || Y(E))
          return z = z.get(A) || null, N(y, z, E, Q, null);
        if (typeof E.then == "function")
          return T(
            z,
            y,
            A,
            lo(E),
            Q
          );
        if (E.$$typeof === X)
          return T(
            z,
            y,
            A,
            io(y, E),
            Q
          );
        co(y, E);
      }
      return null;
    }
    function q(z, y, A, E) {
      for (var Q = null, he = null, P = y, W = y = 0, Ve = null; P !== null && W < A.length; W++) {
        P.index > W ? (Ve = P, P = null) : Ve = P.sibling;
        var ge = j(
          z,
          P,
          A[W],
          E
        );
        if (ge === null) {
          P === null && (P = Ve);
          break;
        }
        e && P && ge.alternate === null && n(z, P), y = o(ge, y, W), he === null ? Q = ge : he.sibling = ge, he = ge, P = Ve;
      }
      if (W === A.length)
        return t(z, P), oe && vt(z, W), Q;
      if (P === null) {
        for (; W < A.length; W++)
          P = _(z, A[W], E), P !== null && (y = o(
            P,
            y,
            W
          ), he === null ? Q = P : he.sibling = P, he = P);
        return oe && vt(z, W), Q;
      }
      for (P = a(P); W < A.length; W++)
        Ve = T(
          P,
          z,
          W,
          A[W],
          E
        ), Ve !== null && (e && (ge = Ve.alternate, ge !== null && P.delete(ge.key === null ? W : ge.key)), y = o(
          Ve,
          y,
          W
        ), he === null ? Q = Ve : he.sibling = Ve, he = Ve);
      return e && P.forEach(function(na) {
        return n(z, na);
      }), oe && vt(z, W), Q;
    }
    function K(z, y, A, E) {
      if (A == null) throw Error(u(151));
      for (var Q = null, he = null, P = y, W = y = 0, Ve = null, ge = A.next(); P !== null && !ge.done; W++, ge = A.next()) {
        P.index > W ? (Ve = P, P = null) : Ve = P.sibling;
        var na = j(z, P, ge.value, E);
        if (na === null) {
          P === null && (P = Ve);
          break;
        }
        e && P && na.alternate === null && n(z, P), y = o(na, y, W), he === null ? Q = na : he.sibling = na, he = na, P = Ve;
      }
      if (ge.done)
        return t(z, P), oe && vt(z, W), Q;
      if (P === null) {
        for (; !ge.done; W++, ge = A.next())
          ge = _(z, ge.value, E), ge !== null && (y = o(ge, y, W), he === null ? Q = ge : he.sibling = ge, he = ge);
        return oe && vt(z, W), Q;
      }
      for (P = a(P); !ge.done; W++, ge = A.next())
        ge = T(P, z, W, ge.value, E), ge !== null && (e && (Ve = ge.alternate, Ve !== null && P.delete(
          Ve.key === null ? W : Ve.key
        )), y = o(ge, y, W), he === null ? Q = ge : he.sibling = ge, he = ge);
      return e && P.forEach(function(_w) {
        return n(z, _w);
      }), oe && vt(z, W), Q;
    }
    function ae(z, y, A, E) {
      if (typeof A == "object" && A !== null && A.type === de && A.key === null && A.props.ref === void 0 && (A = A.props.children), typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case V:
            e: {
              for (var Q = A.key; y !== null; ) {
                if (y.key === Q) {
                  if (Q = A.type, Q === de) {
                    if (y.tag === 7) {
                      t(
                        z,
                        y.sibling
                      ), E = i(
                        y,
                        A.props.children
                      ), Ut(E, A), E.return = z, z = E;
                      break e;
                    }
                  } else if (y.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === me && ba(Q) === y.type) {
                    t(
                      z,
                      y.sibling
                    ), E = i(y, A.props), Ut(E, A), E.return = z, z = E;
                    break e;
                  }
                  t(z, y);
                  break;
                } else n(z, y);
                y = y.sibling;
              }
              A.type === de ? (E = fa(
                A.props.children,
                z.mode,
                E,
                A.key
              ), Ut(E, A), E.return = z, z = E) : (E = Fs(
                A.type,
                A.key,
                A.props,
                null,
                z.mode,
                E
              ), Ut(E, A), E.return = z, z = E);
            }
            return c(z);
          case pe:
            e: {
              for (Q = A.key; y !== null; ) {
                if (y.key === Q)
                  if (y.tag === 4 && y.stateNode.containerInfo === A.containerInfo && y.stateNode.implementation === A.implementation) {
                    t(
                      z,
                      y.sibling
                    ), E = i(y, A.children || []), E.return = z, z = E;
                    break e;
                  } else {
                    t(z, y);
                    break;
                  }
                else n(z, y);
                y = y.sibling;
              }
              E = rl(A, z.mode, E), E.return = z, z = E;
            }
            return c(z);
          case me:
            return A = ba(A), ae(
              z,
              y,
              A,
              E
            );
        }
        if (xe(A))
          return q(
            z,
            y,
            A,
            E
          );
        if (Y(A)) {
          if (Q = Y(A), typeof Q != "function") throw Error(u(150));
          return A = Q.call(A), K(
            z,
            y,
            A,
            E
          );
        }
        if (typeof A.then == "function")
          return ae(
            z,
            y,
            lo(A),
            E
          );
        if (A.$$typeof === X)
          return ae(
            z,
            y,
            io(z, A),
            E
          );
        co(z, A);
      }
      return typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint" ? (A = "" + A, y !== null && y.tag === 6 ? (t(z, y.sibling), E = i(y, A), E.return = z, z = E) : (t(z, y), E = ol(A, z.mode, E), E.return = z, z = E), c(z)) : t(z, y);
    }
    return function(z, y, A, E) {
      try {
        Pi = 0;
        var Q = ae(
          z,
          y,
          A,
          E
        );
        return ti = null, Q;
      } catch (P) {
        if (P === ni || P === oo) throw P;
        var he = gn(29, P, null, z.mode);
        return he.lanes = E, he.return = z, he;
      } finally {
      }
    };
  }
  var xa = Id(!0), Fd = Id(!1), Bt = !1;
  function vl(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function yl(e, n) {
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
      return i === null ? n.next = n : (n.next = i.next, i.next = n), a.pending = n, n = Is(e), Od(e, null, t), n;
    }
    return Js(e, a, n, t), Is(e);
  }
  function Xi(e, n, t) {
    if (n = n.updateQueue, n !== null && (n = n.shared, (t & 4194048) !== 0)) {
      var a = n.lanes;
      a &= e.pendingLanes, t |= a, n.lanes = t, qu(e, t);
    }
  }
  function bl(e, n) {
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
  var kl = !1;
  function Ji() {
    if (kl) {
      var e = ei;
      if (e !== null) throw e;
    }
  }
  function Ii(e, n, t, a) {
    kl = !1;
    var i = e.updateQueue;
    Bt = !1;
    var o = i.firstBaseUpdate, c = i.lastBaseUpdate, f = i.shared.pending;
    if (f !== null) {
      i.shared.pending = null;
      var g = f, C = g.next;
      g.next = null, c === null ? o = C : c.next = C, c = g;
      var N = e.alternate;
      N !== null && (N = N.updateQueue, f = N.lastBaseUpdate, f !== c && (f === null ? N.firstBaseUpdate = C : f.next = C, N.lastBaseUpdate = g));
    }
    if (o !== null) {
      var _ = i.baseState;
      c = 0, N = C = g = null, f = o;
      do {
        var j = f.lane & -536870913, T = j !== f.lane;
        if (T ? (fe & j) === j : (a & j) === j) {
          j !== 0 && j === va && (kl = !0), N !== null && (N = N.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          e: {
            var q = e, K = f;
            j = n;
            var ae = t;
            switch (K.tag) {
              case 1:
                if (q = K.payload, typeof q == "function") {
                  _ = q.call(ae, _, j);
                  break e;
                }
                _ = q;
                break e;
              case 3:
                q.flags = q.flags & -65537 | 128;
              case 0:
                if (q = K.payload, j = typeof q == "function" ? q.call(ae, _, j) : q, j == null) break e;
                _ = M({}, _, j);
                break e;
              case 2:
                Bt = !0;
            }
          }
          j = f.callback, j !== null && (e.flags |= 64, T && (e.flags |= 8192), T = i.callbacks, T === null ? i.callbacks = [j] : T.push(j));
        } else
          T = {
            lane: j,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, N === null ? (C = N = T, g = _) : N = N.next = T, c |= j;
        if (f = f.next, f === null) {
          if (f = i.shared.pending, f === null)
            break;
          T = f, f = T.next, T.next = null, i.lastBaseUpdate = T, i.shared.pending = null;
        }
      } while (!0);
      N === null && (g = _), i.baseState = g, i.firstBaseUpdate = C, i.lastBaseUpdate = N, o === null && (i.shared.lanes = 0), Zt |= c, e.lanes = c, e.memoizedState = _;
    }
  }
  function Wd(e, n) {
    if (typeof e != "function")
      throw Error(u(191, e));
    e.call(n);
  }
  function ef(e, n) {
    var t = e.callbacks;
    if (t !== null)
      for (e.callbacks = null, e = 0; e < t.length; e++)
        Wd(t[e], n);
  }
  var Ht = Jn(null), uo = Jn(0);
  function nf(e, n) {
    e = jt, Ee(uo, e), Ee(Ht, n), jt = e | n.baseLanes;
  }
  function xl() {
    Ee(uo, jt), Ee(Ht, Ht.current);
  }
  function wl() {
    jt = uo.current, We(Ht), We(uo);
  }
  var tn = Jn(null), ln = null;
  function Yt(e) {
    var n = e.alternate;
    Ee(an, an.current & 1), Ee(tn, e), ln === null && (n === null || Ht.current !== null || n.memoizedState !== null) && (ln = e);
  }
  function Sl(e) {
    Ee(an, an.current), Ee(tn, e), ln === null && (ln = e);
  }
  function tf(e) {
    e.tag === 22 ? (Ee(an, an.current), Ee(tn, e), ln === null && (ln = e)) : Qt();
  }
  function Qt() {
    Ee(an, an.current), Ee(tn, tn.current);
  }
  function Cn(e) {
    We(tn), ln === e && (ln = null), We(an);
  }
  var an = Jn(0);
  function Fi(e, n) {
    Ee(tn, tn.current), Ee(an, n);
  }
  function jl(e) {
    We(an), We(tn), ln === e && (ln = null);
  }
  function fo(e) {
    for (var n = e; n !== null; ) {
      if (n.tag === 13) {
        var t = n.memoizedState;
        if (t !== null && (t = t.dehydrated, t === null || Zc(t) || $c(t)))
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
  var kt = 0, te = null, Re = null, Ge = null, ho = !1, ai = !1, wa = !1, po = 0, Wi = 0, ii = null, Wx = 0;
  function Be() {
    throw Error(u(321));
  }
  function zl(e, n) {
    if (n === null) return !1;
    for (var t = 0; t < n.length && t < e.length; t++)
      if (!zn(e[t], n[t])) return !1;
    return !0;
  }
  function Cl(e, n, t, a, i, o) {
    return kt = o, te = n, n.memoizedState = null, n.updateQueue = null, n.lanes = 0, Z.H = e === null || e.memoizedState === null ? Hf : Yf, wa = !1, o = t(a, i), wa = !1, ai && (o = sf(
      n,
      t,
      a,
      i
    )), af(e), o;
  }
  function af(e) {
    Z.H = xo;
    var n = Re !== null && Re.next !== null;
    if (kt = 0, Ge = Re = te = null, ho = !1, Wi = 0, ii = null, n) throw Error(u(300));
    e === null || Ke || (e = e.dependencies, e !== null && ao(e) && (Ke = !0));
  }
  function sf(e, n, t, a) {
    te = e;
    var i = 0;
    do {
      if (ai && (ii = null), Wi = 0, ai = !1, 25 <= i) throw Error(u(301));
      if (i += 1, Ge = Re = null, e.updateQueue != null) {
        var o = e.updateQueue;
        o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
      }
      Z.H = r1, o = n(t, a);
    } while (ai);
    return o;
  }
  function e1() {
    var e = Z.H, n = e.useState()[0];
    return n = typeof n.then == "function" ? es(n) : n, e = e.useState()[0], (Re !== null ? Re.memoizedState : null) !== e && (te.flags |= 1024), n;
  }
  function Al() {
    var e = po !== 0;
    return po = 0, e;
  }
  function Rl(e, n, t) {
    n.updateQueue = e.updateQueue, n.flags &= -2053, e.lanes &= ~t;
  }
  function Tl(e) {
    if (ho) {
      for (e = e.memoizedState; e !== null; ) {
        var n = e.queue;
        n !== null && (n.pending = null), e = e.next;
      }
      ho = !1;
    }
    kt = 0, Ge = Re = te = null, ai = !1, Wi = po = 0, ii = null;
  }
  function dn() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ge === null ? te.memoizedState = Ge = e : Ge = Ge.next = e, Ge;
  }
  function He() {
    if (Re === null) {
      var e = te.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Re.next;
    var n = Ge === null ? te.memoizedState : Ge.next;
    if (n !== null)
      Ge = n, Re = e;
    else {
      if (e === null)
        throw te.alternate === null ? Error(u(467)) : Error(u(310));
      Re = e, e = {
        memoizedState: Re.memoizedState,
        baseState: Re.baseState,
        baseQueue: Re.baseQueue,
        queue: Re.queue,
        next: null
      }, Ge === null ? te.memoizedState = Ge = e : Ge = Ge.next = e;
    }
    return Ge;
  }
  function go() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function es(e) {
    var n = Wi;
    return Wi += 1, ii === null && (ii = []), e = Pd(ii, e, n), n = te, (Ge === null ? n.memoizedState : Ge.next) === null && (n = n.alternate, Z.H = n === null || n.memoizedState === null ? Hf : Yf), e;
  }
  function mo(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return es(e);
      if (e.$$typeof === S) return;
      if (e.$$typeof === X) return nn(e);
    }
    throw Error(u(438, String(e)));
  }
  function Nl(e) {
    var n = null, t = te.updateQueue;
    if (t !== null && (n = t.memoCache), n == null) {
      var a = te.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (n = {
        data: a.data.map(function(i) {
          return i.slice();
        }),
        index: 0
      })));
    }
    if (n == null && (n = { data: [], index: 0 }), t === null && (t = go(), te.updateQueue = t), t.memoCache = n, t = n.data[n.index], t === void 0)
      for (t = n.data[n.index] = Array(e), a = 0; a < e; a++)
        t[a] = ct;
    return n.index++, t;
  }
  function xt(e, n) {
    return typeof n == "function" ? n(e) : n;
  }
  function vo(e) {
    var n = He();
    return El(n, Re, e);
  }
  function El(e, n, t) {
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
      var f = c = null, g = null, C = n, N = !1;
      do {
        var _ = C.lane & -536870913;
        if (_ !== C.lane ? (fe & _) === _ : (kt & _) === _) {
          var j = C.revertLane;
          if (j === 0)
            g !== null && (g = g.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: C.action,
              hasEagerState: C.hasEagerState,
              eagerState: C.eagerState,
              next: null
            }), _ === va && (N = !0);
          else if ((kt & j) === j) {
            C = C.next, j === va && (N = !0);
            continue;
          } else
            _ = {
              lane: 0,
              revertLane: C.revertLane,
              gesture: null,
              action: C.action,
              hasEagerState: C.hasEagerState,
              eagerState: C.eagerState,
              next: null
            }, g === null ? (f = g = _, c = o) : g = g.next = _, te.lanes |= j, Zt |= j;
          _ = C.action, wa && t(o, _), o = C.hasEagerState ? C.eagerState : t(o, _);
        } else
          j = {
            lane: _,
            revertLane: C.revertLane,
            gesture: C.gesture,
            action: C.action,
            hasEagerState: C.hasEagerState,
            eagerState: C.eagerState,
            next: null
          }, g === null ? (f = g = j, c = o) : g = g.next = j, te.lanes |= _, Zt |= _;
        C = C.next;
      } while (C !== null && C !== n);
      if (g === null ? c = o : g.next = f, !zn(o, e.memoizedState) && (Ke = !0, N && (t = ei, t !== null)))
        throw t;
      e.memoizedState = o, e.baseState = c, e.baseQueue = g, a.lastRenderedState = o;
    }
    return i === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function _l(e) {
    var n = He(), t = n.queue;
    if (t === null) throw Error(u(311));
    t.lastRenderedReducer = e;
    var a = t.dispatch, i = t.pending, o = n.memoizedState;
    if (i !== null) {
      t.pending = null;
      var c = i = i.next;
      do
        o = e(o, c.action), c = c.next;
      while (c !== i);
      zn(o, n.memoizedState) || (Ke = !0), n.memoizedState = o, n.baseQueue === null && (n.baseState = o), t.lastRenderedState = o;
    }
    return [o, a];
  }
  function of(e, n, t) {
    var a = te, i = He(), o = oe;
    if (o) {
      if (t === void 0) throw Error(u(407));
      t = t();
    } else t = n();
    var c = !zn(
      (Re || i).memoizedState,
      t
    );
    if (c && (i.memoizedState = t, Ke = !0), i = i.queue, Ol(cf.bind(null, a, i, e), [
      e
    ]), e = i.getSnapshot !== n || c || Ge !== null && (Ge.memoizedState.tag & 1) !== 0, si(
      e ? 9 : 8,
      { destroy: void 0 },
      lf.bind(null, a, i, t, n),
      null
    ), e) {
      if (a.flags |= 2048, Ne === null) throw Error(u(349));
      o || (kt & 127) !== 0 || rf(a, n, t);
    }
    return t;
  }
  function rf(e, n, t) {
    e.flags |= 16384, e = { getSnapshot: n, value: t }, n = te.updateQueue, n === null ? (n = go(), te.updateQueue = n, n.stores = [e]) : (t = n.stores, t === null ? n.stores = [e] : t.push(e));
  }
  function lf(e, n, t, a) {
    n.value = t, n.getSnapshot = a, uf(n) && df(e);
  }
  function cf(e, n, t) {
    return t(function() {
      uf(n) && df(e);
    });
  }
  function uf(e) {
    var n = e.getSnapshot;
    e = e.value;
    try {
      var t = n();
      return !zn(e, t);
    } catch {
      return !0;
    }
  }
  function df(e) {
    var n = da(e, 2);
    n !== null && bn(n, e, 2);
  }
  function Dl(e) {
    var n = dn();
    if (typeof e == "function") {
      var t = e;
      if (e = t(), wa) {
        Tt(!0);
        try {
          t();
        } finally {
          Tt(!1);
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
  function ff(e, n, t, a) {
    return e.baseState = t, El(
      e,
      Re,
      typeof a == "function" ? a : xt
    );
  }
  function n1(e, n, t, a, i) {
    if (ko(e)) throw Error(u(485));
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
      Z.T !== null ? t(!0) : o.isTransition = !1, a(o), t = n.pending, t === null ? (o.next = n.pending = o, hf(n, o)) : (o.next = t.next, n.pending = t.next = o);
    }
  }
  function hf(e, n) {
    var t = n.action, a = n.payload, i = e.state;
    if (n.isTransition) {
      var o = Z.T, c = {};
      c.types = o !== null ? o.types : null, Z.T = c;
      try {
        var f = t(i, a), g = Z.S;
        g !== null && g(c, f), pf(e, n, f);
      } catch (C) {
        Ml(e, n, C);
      } finally {
        o !== null && c.types !== null && (o.types = c.types), Z.T = o;
      }
    } else
      try {
        o = t(i, a), pf(e, n, o);
      } catch (C) {
        Ml(e, n, C);
      }
  }
  function pf(e, n, t) {
    t !== null && typeof t == "object" && typeof t.then == "function" ? t.then(
      function(a) {
        gf(e, n, a);
      },
      function(a) {
        return Ml(e, n, a);
      }
    ) : gf(e, n, t);
  }
  function gf(e, n, t) {
    n.status = "fulfilled", n.value = t, mf(n), e.state = t, n = e.pending, n !== null && (t = n.next, t === n ? e.pending = null : (t = t.next, n.next = t, hf(e, t)));
  }
  function Ml(e, n, t) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        n.status = "rejected", n.reason = t, mf(n), n = n.next;
      while (n !== a);
    }
    e.action = null;
  }
  function mf(e) {
    e = e.listeners;
    for (var n = 0; n < e.length; n++) (0, e[n])();
  }
  function vf(e, n) {
    return n;
  }
  function yf(e, n) {
    if (oe) {
      var t = Ne.formState;
      if (t !== null) {
        e: {
          var a = te;
          if (oe) {
            if (_e) {
              n: {
                for (var i = _e, o = Bn; i.nodeType !== 8; ) {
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
                _e = qn(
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
    return t = dn(), t.memoizedState = t.baseState = n, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: vf,
      lastRenderedState: n
    }, t.queue = a, t = Bf.bind(
      null,
      te,
      a
    ), a.dispatch = t, a = Dl(!1), o = Hl.bind(
      null,
      te,
      !1,
      a.queue
    ), a = dn(), i = {
      state: n,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = i, t = n1.bind(
      null,
      te,
      i,
      o,
      t
    ), i.dispatch = t, a.memoizedState = e, [n, t, !1];
  }
  function bf(e) {
    var n = He();
    return kf(n, Re, e);
  }
  function kf(e, n, t) {
    if (n = El(
      e,
      n,
      vf
    )[0], e = vo(xt)[0], typeof n == "object" && n !== null && typeof n.then == "function")
      try {
        var a = es(n);
      } catch (c) {
        throw c === ni ? oo : c;
      }
    else a = n;
    n = He();
    var i = n.queue, o = i.dispatch;
    return t !== n.memoizedState && (te.flags |= 2048, si(
      9,
      { destroy: void 0 },
      t1.bind(null, i, t),
      null
    )), [a, o, e];
  }
  function t1(e, n) {
    e.action = n;
  }
  function xf(e) {
    var n = He(), t = Re;
    if (t !== null)
      return kf(n, t, e);
    He(), n = n.memoizedState, t = He();
    var a = t.queue.dispatch;
    return t.memoizedState = e, [n, a, !1];
  }
  function si(e, n, t, a) {
    return e = { tag: e, create: t, deps: a, inst: n, next: null }, n = te.updateQueue, n === null && (n = go(), te.updateQueue = n), t = n.lastEffect, t === null ? n.lastEffect = e.next = e : (a = t.next, t.next = e, e.next = a, n.lastEffect = e), e;
  }
  function wf() {
    return He().memoizedState;
  }
  function yo(e, n, t, a) {
    var i = dn();
    te.flags |= e, i.memoizedState = si(
      1 | n,
      { destroy: void 0 },
      t,
      a === void 0 ? null : a
    );
  }
  function bo(e, n, t, a) {
    var i = He();
    a = a === void 0 ? null : a;
    var o = i.memoizedState.inst;
    Re !== null && a !== null && zl(a, Re.memoizedState.deps) ? i.memoizedState = si(n, o, t, a) : (te.flags |= e, i.memoizedState = si(
      1 | n,
      o,
      t,
      a
    ));
  }
  function Sf(e, n) {
    yo(8390656, 8, e, n);
  }
  function Ol(e, n) {
    bo(2048, 8, e, n);
  }
  function a1(e) {
    te.flags |= 4;
    var n = te.updateQueue;
    if (n === null)
      n = go(), te.updateQueue = n, n.events = [e];
    else {
      var t = n.events;
      t === null ? n.events = [e] : t.push(e);
    }
  }
  function jf(e) {
    var n = He().memoizedState;
    return a1({ ref: n, nextImpl: e }), function() {
      if ((we & 2) !== 0) throw Error(u(440));
      return n.impl.apply(void 0, arguments);
    };
  }
  function zf(e, n) {
    return bo(4, 2, e, n);
  }
  function Cf(e, n) {
    return bo(4, 4, e, n);
  }
  function Af(e, n) {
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
  function Rf(e, n, t) {
    t = t != null ? t.concat([e]) : null, bo(4, 4, Af.bind(null, n, e), t);
  }
  function Ul() {
  }
  function Tf(e, n) {
    var t = He();
    n = n === void 0 ? null : n;
    var a = t.memoizedState;
    return n !== null && zl(n, a[1]) ? a[0] : (t.memoizedState = [e, n], e);
  }
  function Nf(e, n) {
    var t = He();
    n = n === void 0 ? null : n;
    var a = t.memoizedState;
    if (n !== null && zl(n, a[1]))
      return a[0];
    if (a = e(), wa) {
      Tt(!0);
      try {
        e();
      } finally {
        Tt(!1);
      }
    }
    return t.memoizedState = [a, n], a;
  }
  function Bl(e, n, t) {
    return t === void 0 || (kt & 1073741824) !== 0 && (fe & 261930) === 0 ? e.memoizedState = n : (e.memoizedState = t, e = Hh(), te.lanes |= e, Zt |= e, t);
  }
  function Ef(e, n, t, a) {
    return zn(t, n) ? t : Ht.current !== null ? (e = Bl(e, t, a), zn(e, n) || (Ke = !0), e) : (kt & 106) === 0 || (kt & 1073741824) !== 0 && (fe & 261930) === 0 ? (Ke = !0, e.memoizedState = t) : (e = Hh(), te.lanes |= e, Zt |= e, n);
  }
  function _f(e, n, t, a, i) {
    var o = ee.p;
    ee.p = o !== 0 && 8 > o ? o : 8;
    var c = Z.T, f = {};
    f.types = c !== null ? c.types : null, Z.T = f, Hl(e, !1, n, t);
    try {
      var g = i(), C = Z.S;
      if (C !== null && C(f, g), g !== null && typeof g == "object" && typeof g.then == "function") {
        var N = Fx(
          g,
          a
        );
        ns(
          e,
          n,
          N,
          Nn(e)
        );
      } else
        ns(
          e,
          n,
          a,
          Nn(e)
        );
    } catch (_) {
      ns(
        e,
        n,
        { then: function() {
        }, status: "rejected", reason: _ },
        Nn()
      );
    } finally {
      ee.p = o, c !== null && f.types !== null && (c.types = f.types), Z.T = c;
    }
  }
  function i1() {
  }
  function Ll(e, n, t, a) {
    if (e.tag !== 5) throw Error(u(476));
    var i = Df(e).queue;
    _f(
      e,
      i,
      n,
      ut,
      t === null ? i1 : function() {
        return Mf(e), t(a);
      }
    );
  }
  function Df(e) {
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
  function Mf(e) {
    var n = Df(e);
    n.next === null && (n = e.alternate.memoizedState), ns(
      e,
      n.next.queue,
      {},
      Nn()
    );
  }
  function ql() {
    return nn(ji);
  }
  function Of() {
    return He().memoizedState;
  }
  function Uf() {
    return He().memoizedState;
  }
  function s1(e) {
    for (var n = e.return; n !== null; ) {
      switch (n.tag) {
        case 24:
        case 3:
          var t = Nn();
          e = Lt(t);
          var a = qt(n, e, t);
          a !== null && (bn(a, n, t), Xi(a, n, t)), n = { cache: hl() }, e.payload = n;
          return;
      }
      n = n.return;
    }
  }
  function o1(e, n, t) {
    var a = Nn();
    t = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: t,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ko(e) ? Lf(n, t) : (t = il(e, n, t, a), t !== null && (bn(t, e, a), qf(t, n, a)));
  }
  function Bf(e, n, t) {
    var a = Nn();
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
    if (ko(e)) Lf(n, i);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = n.lastRenderedReducer, o !== null))
        try {
          var c = n.lastRenderedState, f = o(c, t);
          if (i.hasEagerState = !0, i.eagerState = f, zn(f, c))
            return Js(e, n, i, 0), Ne === null && Xs(), !1;
        } catch {
        } finally {
        }
      if (t = il(e, n, i, a), t !== null)
        return bn(t, e, a), qf(t, n, a), !0;
    }
    return !1;
  }
  function Hl(e, n, t, a) {
    if (a = {
      lane: 2,
      revertLane: Nc(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ko(e)) {
      if (n) throw Error(u(479));
    } else
      n = il(
        e,
        t,
        a,
        2
      ), n !== null && bn(n, e, 2);
  }
  function ko(e) {
    var n = e.alternate;
    return e === te || n !== null && n === te;
  }
  function Lf(e, n) {
    ai = ho = !0;
    var t = e.pending;
    t === null ? n.next = n : (n.next = t.next, t.next = n), e.pending = n;
  }
  function qf(e, n, t) {
    if ((t & 4194048) !== 0) {
      var a = n.lanes;
      a &= e.pendingLanes, t |= a, n.lanes = t, qu(e, t);
    }
  }
  var xo = {
    readContext: nn,
    use: mo,
    useCallback: Be,
    useContext: Be,
    useEffect: Be,
    useImperativeHandle: Be,
    useLayoutEffect: Be,
    useInsertionEffect: Be,
    useMemo: Be,
    useReducer: Be,
    useRef: Be,
    useState: Be,
    useDebugValue: Be,
    useDeferredValue: Be,
    useTransition: Be,
    useSyncExternalStore: Be,
    useId: Be,
    useHostTransitionStatus: Be,
    useFormState: Be,
    useActionState: Be,
    useOptimistic: Be,
    useMemoCache: Be,
    useCacheRefresh: Be,
    useEffectEvent: Be
  }, Hf = {
    readContext: nn,
    use: mo,
    useCallback: function(e, n) {
      return dn().memoizedState = [
        e,
        n === void 0 ? null : n
      ], e;
    },
    useContext: nn,
    useEffect: Sf,
    useImperativeHandle: function(e, n, t) {
      t = t != null ? t.concat([e]) : null, yo(
        4194308,
        4,
        Af.bind(null, n, e),
        t
      );
    },
    useLayoutEffect: function(e, n) {
      return yo(4194308, 4, e, n);
    },
    useInsertionEffect: function(e, n) {
      yo(4, 2, e, n);
    },
    useMemo: function(e, n) {
      var t = dn();
      n = n === void 0 ? null : n;
      var a = e();
      if (wa) {
        Tt(!0);
        try {
          e();
        } finally {
          Tt(!1);
        }
      }
      return t.memoizedState = [a, n], a;
    },
    useReducer: function(e, n, t) {
      var a = dn();
      if (t !== void 0) {
        var i = t(n);
        if (wa) {
          Tt(!0);
          try {
            t(n);
          } finally {
            Tt(!1);
          }
        }
      } else i = n;
      return a.memoizedState = a.baseState = i, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: i
      }, a.queue = e, e = e.dispatch = o1.bind(
        null,
        te,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var n = dn();
      return e = { current: e }, n.memoizedState = e;
    },
    useState: function(e) {
      e = Dl(e);
      var n = e.queue, t = Bf.bind(null, te, n);
      return n.dispatch = t, [e.memoizedState, t];
    },
    useDebugValue: Ul,
    useDeferredValue: function(e, n) {
      var t = dn();
      return Bl(t, e, n);
    },
    useTransition: function() {
      var e = Dl(!1);
      return e = _f.bind(
        null,
        te,
        e.queue,
        !0,
        !1
      ), dn().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, n, t) {
      var a = te, i = dn();
      if (oe) {
        if (t === void 0)
          throw Error(u(407));
        t = t();
      } else {
        if (t = n(), Ne === null)
          throw Error(u(349));
        (fe & 127) !== 0 || rf(a, n, t);
      }
      i.memoizedState = t;
      var o = { value: t, getSnapshot: n };
      return i.queue = o, Sf(cf.bind(null, a, o, e), [
        e
      ]), a.flags |= 2048, si(
        9,
        { destroy: void 0 },
        lf.bind(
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
      var e = dn(), n = Ne.identifierPrefix;
      if (oe) {
        var t = et, a = Wn;
        t = (a & ~(1 << 32 - Sn(a) - 1)).toString(32) + t, n = "_" + n + "R_" + t, t = po++, 0 < t && (n += "H" + t.toString(32)), n += "_";
      } else
        t = Wx++, n = "_" + n + "r_" + t.toString(32) + "_";
      return e.memoizedState = n;
    },
    useHostTransitionStatus: ql,
    useFormState: yf,
    useActionState: yf,
    useOptimistic: function(e) {
      var n = dn();
      n.memoizedState = n.baseState = e;
      var t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return n.queue = t, n = Hl.bind(
        null,
        te,
        !0,
        t
      ), t.dispatch = n, [e, n];
    },
    useMemoCache: Nl,
    useCacheRefresh: function() {
      return dn().memoizedState = s1.bind(
        null,
        te
      );
    },
    useEffectEvent: function(e) {
      var n = dn(), t = { impl: e };
      return n.memoizedState = t, function() {
        if ((we & 2) !== 0)
          throw Error(u(440));
        return t.impl.apply(void 0, arguments);
      };
    }
  }, Yf = {
    readContext: nn,
    use: mo,
    useCallback: Tf,
    useContext: nn,
    useEffect: Ol,
    useImperativeHandle: Rf,
    useInsertionEffect: zf,
    useLayoutEffect: Cf,
    useMemo: Nf,
    useReducer: vo,
    useRef: wf,
    useState: function() {
      return vo(xt);
    },
    useDebugValue: Ul,
    useDeferredValue: function(e, n) {
      var t = He();
      return Ef(
        t,
        Re.memoizedState,
        e,
        n
      );
    },
    useTransition: function() {
      var e = vo(xt)[0], n = He().memoizedState;
      return [
        typeof e == "boolean" ? e : es(e),
        n
      ];
    },
    useSyncExternalStore: of,
    useId: Of,
    useHostTransitionStatus: ql,
    useFormState: bf,
    useActionState: bf,
    useOptimistic: function(e, n) {
      var t = He();
      return ff(t, Re, e, n);
    },
    useMemoCache: Nl,
    useCacheRefresh: Uf,
    useEffectEvent: jf
  }, r1 = {
    readContext: nn,
    use: mo,
    useCallback: Tf,
    useContext: nn,
    useEffect: Ol,
    useImperativeHandle: Rf,
    useInsertionEffect: zf,
    useLayoutEffect: Cf,
    useMemo: Nf,
    useReducer: _l,
    useRef: wf,
    useState: function() {
      return _l(xt);
    },
    useDebugValue: Ul,
    useDeferredValue: function(e, n) {
      var t = He();
      return Re === null ? Bl(t, e, n) : Ef(
        t,
        Re.memoizedState,
        e,
        n
      );
    },
    useTransition: function() {
      var e = _l(xt)[0], n = He().memoizedState;
      return [
        typeof e == "boolean" ? e : es(e),
        n
      ];
    },
    useSyncExternalStore: of,
    useId: Of,
    useHostTransitionStatus: ql,
    useFormState: xf,
    useActionState: xf,
    useOptimistic: function(e, n) {
      var t = He();
      return Re !== null ? ff(t, Re, e, n) : (t.baseState = e, [e, t.queue.dispatch]);
    },
    useMemoCache: Nl,
    useCacheRefresh: Uf,
    useEffectEvent: jf
  };
  function Yl(e, n, t, a) {
    n = e.memoizedState, t = t(a, n), t = t == null ? n : M({}, n, t), e.memoizedState = t, e.lanes === 0 && (e.updateQueue.baseState = t);
  }
  var Ql = {
    enqueueSetState: function(e, n, t) {
      e = e._reactInternals;
      var a = Nn(), i = Lt(a);
      i.payload = n, t != null && (i.callback = t), n = qt(e, i, a), n !== null && (bn(n, e, a), Xi(n, e, a));
    },
    enqueueReplaceState: function(e, n, t) {
      e = e._reactInternals;
      var a = Nn(), i = Lt(a);
      i.tag = 1, i.payload = n, t != null && (i.callback = t), n = qt(e, i, a), n !== null && (bn(n, e, a), Xi(n, e, a));
    },
    enqueueForceUpdate: function(e, n) {
      e = e._reactInternals;
      var t = Nn(), a = Lt(t);
      a.tag = 2, n != null && (a.callback = n), n = qt(e, a, t), n !== null && (bn(n, e, t), Xi(n, e, t));
    }
  };
  function Qf(e, n, t, a, i, o, c) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, o, c) : n.prototype && n.prototype.isPureReactComponent ? !Yi(t, a) || !Yi(i, o) : !0;
  }
  function Gf(e, n, t, a) {
    e = n.state, typeof n.componentWillReceiveProps == "function" && n.componentWillReceiveProps(t, a), typeof n.UNSAFE_componentWillReceiveProps == "function" && n.UNSAFE_componentWillReceiveProps(t, a), n.state !== e && Ql.enqueueReplaceState(n, n.state, null);
  }
  function Sa(e, n) {
    var t = n;
    if ("ref" in n) {
      t = {};
      for (var a in n)
        a !== "ref" && (t[a] = n[a]);
    }
    if (e = e.defaultProps) {
      t === n && (t = M({}, t));
      for (var i in e)
        t[i] === void 0 && (t[i] = e[i]);
    }
    return t;
  }
  function Kf(e) {
    Ps(e);
  }
  function Vf(e) {
    console.error(e);
  }
  function Zf(e) {
    Ps(e);
  }
  function wo(e, n) {
    try {
      var t = e.onUncaughtError;
      t(n.value, { componentStack: n.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function $f(e, n, t) {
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
  function Gl(e, n, t) {
    return t = Lt(t), t.tag = 3, t.payload = { element: null }, t.callback = function() {
      wo(e, n);
    }, t;
  }
  function Pf(e) {
    return e = Lt(e), e.tag = 3, e;
  }
  function Xf(e, n, t, a) {
    var i = t.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var o = a.value;
      e.payload = function() {
        return i(o);
      }, e.callback = function() {
        $f(n, t, a);
      };
    }
    var c = t.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (e.callback = function() {
      $f(n, t, a), typeof i != "function" && ($t === null ? $t = /* @__PURE__ */ new Set([this]) : $t.add(this));
      var f = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function l1(e, n, t, a, i) {
    if (t.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (n = t.alternate, n !== null && ga(
        n,
        t,
        i,
        !0
      ), t = tn.current, t !== null) {
        switch (t.tag) {
          case 31:
          case 13:
          case 19:
            return ln === null ? Go() : t.alternate === null && Le === 0 && (Le = 3), t.flags &= -257, t.flags |= 65536, t.lanes = i, a === ro ? t.flags |= 16384 : (n = t.updateQueue, n === null ? t.updateQueue = /* @__PURE__ */ new Set([a]) : n.add(a), Ac(e, a, i)), !1;
          case 22:
            return t.flags |= 65536, a === ro ? t.flags |= 16384 : (n = t.updateQueue, n === null ? (n = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, t.updateQueue = n) : (t = n.retryQueue, t === null ? n.retryQueue = /* @__PURE__ */ new Set([a]) : t.add(a)), Ac(e, a, i)), !1;
        }
        throw Error(u(435, t.tag));
      }
      return Ac(e, a, i), Go(), !1;
    }
    if (oe)
      return n = tn.current, n !== null ? ((n.flags & 65536) === 0 && (n.flags |= 256), n.flags |= 65536, n.lanes = i, a !== cl && (e = Error(u(422), { cause: a }), Ki(Mn(e, t)))) : (a !== cl && (n = Error(u(423), {
        cause: a
      }), Ki(
        Mn(n, t)
      )), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, a = Mn(a, t), i = Gl(
        e.stateNode,
        a,
        i
      ), bl(e, i), Le !== 4 && (Le = 2)), !1;
    var o = Error(u(520), { cause: a });
    if (o = Mn(o, t), cs === null ? cs = [o] : cs.push(o), Le !== 4 && (Le = 2), n === null) return !0;
    a = Mn(a, t), t = n;
    do {
      switch (t.tag) {
        case 3:
          return t.flags |= 65536, e = i & -i, t.lanes |= e, e = Gl(t.stateNode, a, e), bl(t, e), !1;
        case 1:
          if (n = t.type, o = t.stateNode, (t.flags & 128) === 0 && (typeof n.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && ($t === null || !$t.has(o))))
            return t.flags |= 65536, i &= -i, t.lanes |= i, i = Pf(i), Xf(
              i,
              e,
              t,
              a
            ), bl(t, i), !1;
          break;
        case 22:
          if (t.memoizedState !== null)
            return t.flags |= 65536, !1;
      }
      t = t.return;
    } while (t !== null);
    return !1;
  }
  var Kl = Error(u(461)), Ke = !1;
  function $e(e, n, t, a) {
    n.child = e === null ? Fd(n, null, t, a) : xa(
      n,
      e.child,
      t,
      a
    );
  }
  function Jf(e, n, t, a, i) {
    t = t.render;
    var o = n.ref;
    if ("ref" in a) {
      var c = {};
      for (var f in a)
        f !== "ref" && (c[f] = a[f]);
    } else c = a;
    return ma(n), a = Cl(
      e,
      n,
      t,
      c,
      o,
      i
    ), f = Al(), e !== null && !Ke ? (Rl(e, n, i), wt(e, n, i)) : (oe && f && eo(n), n.flags |= 1, $e(e, n, a, i), n.child);
  }
  function If(e, n, t, a, i) {
    if (e === null) {
      var o = t.type;
      return typeof o == "function" && !sl(o) && o.defaultProps === void 0 && t.compare === null ? (n.tag = 15, n.type = o, Ff(
        e,
        n,
        o,
        a,
        i
      )) : (e = Fs(
        t.type,
        null,
        a,
        n,
        n.mode,
        i
      ), e.ref = n.ref, e.return = n, n.child = e);
    }
    if (o = e.child, !Fl(e, i)) {
      var c = o.memoizedProps;
      if (t = t.compare, t = t !== null ? t : Yi, t(c, a) && e.ref === n.ref)
        return wt(e, n, i);
    }
    return n.flags |= 1, e = mt(o, a), e.ref = n.ref, e.return = n, n.child = e;
  }
  function Ff(e, n, t, a, i) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (Yi(o, a) && e.ref === n.ref)
        if (Ke = !1, n.pendingProps = a = o, Fl(e, i))
          (e.flags & 131072) !== 0 && (Ke = !0);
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
  function Wf(e, n, t, a) {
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
        return eh(
          e,
          n,
          o,
          t,
          a
        );
      }
      if ((t & 536870912) !== 0)
        n.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && so(
          n,
          o !== null ? o.cachePool : null
        ), o !== null ? nf(n, o) : xl(), tf(n);
      else
        return a = n.lanes = 536870912, eh(
          e,
          n,
          o !== null ? o.baseLanes | t : t,
          t,
          a
        );
    } else
      o !== null ? (so(n, o.cachePool), nf(n, o), Qt(), n.memoizedState = null) : (e !== null && so(n, null), xl(), Qt());
    return $e(e, n, i, t), n.child;
  }
  function ts(e, n) {
    return e !== null && e.tag === 22 || n.stateNode !== null || (n.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.sibling;
  }
  function eh(e, n, t, a, i) {
    var o = gl();
    return o = o === null ? null : { parent: Qe._currentValue, pool: o }, n.memoizedState = {
      baseLanes: t,
      cachePool: o
    }, e !== null && so(n, null), xl(), tf(n), e !== null && ga(e, n, a, !0), n.childLanes = i, null;
  }
  function So(e, n) {
    return n = jo(
      { mode: n.mode, children: n.children },
      e.mode
    ), n.ref = e.ref, e.child = n, n.return = e, n;
  }
  function nh(e, n, t) {
    return xa(n, e.child, null, t), e = So(n, n.pendingProps), e.flags |= 2, Cn(n), n.memoizedState = null, e;
  }
  function c1(e, n, t) {
    var a = n.pendingProps, i = (n.flags & 128) !== 0;
    if (n.flags &= -129, e === null) {
      if (oe) {
        if (a.mode === "hidden")
          return e = So(n, a), n.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, ts(null, e);
        if (Sl(n), (e = _e) ? (e = Ap(
          e,
          Bn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (n.memoizedState = {
          dehydrated: e,
          treeContext: _t !== null ? { id: Wn, overflow: et } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, t = Bd(e), t.return = n, n.child = t, Je = n, _e = null)) : e = null, e === null) throw Mt(n);
        return n.lanes = 536870912, null;
      }
      return So(n, a);
    }
    var o = e.memoizedState;
    if (o !== null) {
      var c = o.dehydrated;
      if (Sl(n), i)
        if (n.flags & 256)
          n.flags &= -257, n = nh(
            e,
            n,
            t
          );
        else if (n.memoizedState !== null)
          n.child = e.child, n.flags |= 128, n = null;
        else throw Error(u(558));
      else if (Ke || ga(e, n, t, !1), i = (t & e.childLanes) !== 0, Ke || i) {
        if (Ht.current === null) {
          if (a = Ne, a !== null && (c = Hu(a, t), c !== 0 && c !== o.retryLane))
            throw o.retryLane = c, da(e, c), bn(a, e, c), Kl;
          Go();
        }
        n = nh(
          e,
          n,
          t
        );
      } else
        e = o.treeContext, _e = qn(c.nextSibling), Je = n, oe = !0, Dt = null, Bn = !1, e !== null && Hd(n, e), n = So(n, a), n.flags |= 134221824;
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
    return ma(n), t = Cl(
      e,
      n,
      t,
      a,
      void 0,
      i
    ), a = Al(), e !== null && !Ke ? (Rl(e, n, i), wt(e, n, i)) : (oe && a && eo(n), n.flags |= 1, $e(e, n, t, i), n.child);
  }
  function th(e, n, t, a, i, o) {
    return ma(n), n.updateQueue = null, t = sf(
      n,
      a,
      t,
      i
    ), af(e), a = Al(), e !== null && !Ke ? (Rl(e, n, o), wt(e, n, o)) : (oe && a && eo(n), n.flags |= 1, $e(e, n, t, o), n.child);
  }
  function ah(e, n, t, a, i) {
    if (ma(n), n.stateNode === null) {
      var o = Ja, c = t.contextType;
      typeof c == "object" && c !== null && (o = nn(c)), o = new t(a, o), n.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = Ql, n.stateNode = o, o._reactInternals = n, o = n.stateNode, o.props = a, o.state = n.memoizedState, o.refs = {}, vl(n), c = t.contextType, o.context = typeof c == "object" && c !== null ? nn(c) : Ja, o.state = n.memoizedState, c = t.getDerivedStateFromProps, typeof c == "function" && (Yl(
        n,
        t,
        c,
        a
      ), o.state = n.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (c = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), c !== o.state && Ql.enqueueReplaceState(o, o.state, null), Ii(n, a, o, i), Ji(), o.state = n.memoizedState), typeof o.componentDidMount == "function" && (n.flags |= 4194308), a = !0;
    } else if (e === null) {
      o = n.stateNode;
      var f = n.memoizedProps, g = Sa(t, f);
      o.props = g;
      var C = o.context, N = t.contextType;
      c = Ja, typeof N == "object" && N !== null && (c = nn(N));
      var _ = t.getDerivedStateFromProps;
      N = typeof _ == "function" || typeof o.getSnapshotBeforeUpdate == "function", f = n.pendingProps !== f, N || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (f || C !== c) && Gf(
        n,
        o,
        a,
        c
      ), Bt = !1;
      var j = n.memoizedState;
      o.state = j, Ii(n, a, o, i), Ji(), C = n.memoizedState, f || j !== C || Bt ? (typeof _ == "function" && (Yl(
        n,
        t,
        _,
        a
      ), C = n.memoizedState), (g = Bt || Qf(
        n,
        t,
        g,
        a,
        j,
        C,
        c
      )) ? (N || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (n.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (n.flags |= 4194308), n.memoizedProps = a, n.memoizedState = C), o.props = a, o.state = C, o.context = c, a = g) : (typeof o.componentDidMount == "function" && (n.flags |= 4194308), a = !1);
    } else {
      o = n.stateNode, yl(e, n), c = n.memoizedProps, N = Sa(t, c), o.props = N, _ = n.pendingProps, j = o.context, C = t.contextType, g = Ja, typeof C == "object" && C !== null && (g = nn(C)), f = t.getDerivedStateFromProps, (C = typeof f == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (c !== _ || j !== g) && Gf(
        n,
        o,
        a,
        g
      ), Bt = !1, j = n.memoizedState, o.state = j, Ii(n, a, o, i), Ji();
      var T = n.memoizedState;
      c !== _ || j !== T || Bt || e !== null && e.dependencies !== null && ao(e.dependencies) ? (typeof f == "function" && (Yl(
        n,
        t,
        f,
        a
      ), T = n.memoizedState), (N = Bt || Qf(
        n,
        t,
        N,
        a,
        j,
        T,
        g
      ) || e !== null && e.dependencies !== null && ao(e.dependencies)) ? (C || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(a, T, g), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(
        a,
        T,
        g
      )), typeof o.componentDidUpdate == "function" && (n.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (n.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || c === e.memoizedProps && j === e.memoizedState || (n.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && j === e.memoizedState || (n.flags |= 1024), n.memoizedProps = a, n.memoizedState = T), o.props = a, o.state = T, o.context = g, a = N) : (typeof o.componentDidUpdate != "function" || c === e.memoizedProps && j === e.memoizedState || (n.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && j === e.memoizedState || (n.flags |= 1024), a = !1);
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
    )) : $e(e, n, t, i), n.memoizedState = o.state, e = n.child) : e = wt(
      e,
      n,
      i
    ), e;
  }
  function ih(e, n, t, a) {
    return ha(), n.flags |= 256, $e(e, n, t, a), n.child;
  }
  var Zl = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function $l(e) {
    return { baseLanes: e, cachePool: Zd() };
  }
  function Pl(e, n, t) {
    return e = e !== null ? e.childLanes & ~t : 0, n && (e |= Tn), e;
  }
  function sh(e, n, t) {
    var a = n.pendingProps, i = !1, o = (n.flags & 128) !== 0, c;
    if ((c = o) || (c = e !== null && e.memoizedState === null ? !1 : (an.current & 2) !== 0), c && (i = !0, n.flags &= -129), c = (n.flags & 32) !== 0, n.flags &= -33, e === null) {
      if (oe) {
        if (i ? Yt(n) : Qt(), (e = _e) ? (e = Ap(
          e,
          Bn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (n.memoizedState = {
          dehydrated: e,
          treeContext: _t !== null ? { id: Wn, overflow: et } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, t = Bd(e), t.return = n, n.child = t, Je = n, _e = null)) : e = null, e === null) throw Mt(n);
        return $c(e) ? n.lanes = 32 : n.lanes = 536870912, null;
      }
      return o = a.children, a = a.fallback, i ? (Qt(), i = n.mode, o = jo(
        { mode: "hidden", children: o },
        i
      ), a = fa(
        a,
        i,
        t,
        null
      ), o.return = n, a.return = n, o.sibling = a, n.child = o, a = n.child, a.memoizedState = $l(t), a.childLanes = Pl(
        e,
        c,
        t
      ), n.memoizedState = Zl, ts(null, a)) : (Yt(n), Xl(n, o));
    }
    var f = e.memoizedState;
    if (f !== null) {
      var g = f.dehydrated;
      if (g !== null)
        return u1(
          e,
          n,
          o,
          c,
          a,
          g,
          f,
          t
        );
    }
    return i ? (Qt(), i = a.fallback, o = n.mode, f = e.child, g = f.sibling, a = mt(f, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = f.subtreeFlags & 1206910976, g !== null ? i = mt(g, i) : (i = fa(
      i,
      o,
      t,
      null
    ), i.flags |= 2), i.return = n, a.return = n, a.sibling = i, n.child = a, ts(null, a), a = n.child, i = e.child.memoizedState, i === null ? i = $l(t) : (o = i.cachePool, o !== null ? (f = Qe._currentValue, o = o.parent !== f ? { parent: f, pool: f } : o) : o = Zd(), i = {
      baseLanes: i.baseLanes | t,
      cachePool: o
    }), a.memoizedState = i, a.childLanes = Pl(
      e,
      c,
      t
    ), n.memoizedState = Zl, ts(e.child, a)) : (Yt(n), t = e.child, e = t.sibling, t = mt(t, {
      mode: "visible",
      children: a.children
    }), t.return = n, t.sibling = null, e !== null && (c = n.deletions, c === null ? (n.deletions = [e], n.flags |= 16) : c.push(e)), n.child = t, n.memoizedState = null, t);
  }
  function Xl(e, n) {
    return n = jo(
      { mode: "visible", children: n },
      e.mode
    ), n.return = e, e.child = n;
  }
  function jo(e, n) {
    return e = gn(22, e, null, n), e.lanes = 0, e;
  }
  function zo(e, n, t) {
    return xa(n, e.child, null, t), e = Xl(
      n,
      n.pendingProps.children
    ), e.flags |= 2, n.memoizedState = null, e;
  }
  function u1(e, n, t, a, i, o, c, f) {
    if (t)
      return n.flags & 256 ? (Yt(n), n.flags &= -257, zo(
        e,
        n,
        f
      )) : n.memoizedState !== null ? (Qt(), n.child = e.child, n.flags |= 128, null) : (Qt(), o = i.fallback, c = n.mode, i = jo(
        { mode: "visible", children: i.children },
        c
      ), o = fa(
        o,
        c,
        f,
        null
      ), o.flags |= 2, i.return = n, o.return = n, i.sibling = o, n.child = i, xa(n, e.child, null, f), i = n.child, i.memoizedState = $l(f), i.childLanes = Pl(
        e,
        a,
        f
      ), n.memoizedState = Zl, ts(null, i));
    if (Yt(n), $c(o)) {
      if (a = o.nextSibling && o.nextSibling.dataset, a) var g = a.dgst;
      return a = g, a !== "" && (i = Error(u(419)), i.stack = "", i.digest = a, Ki({ value: i, source: null, stack: null })), zo(
        e,
        n,
        f
      );
    }
    if (Ke || ga(e, n, f, !1), a = (f & e.childLanes) !== 0, Ke || a) {
      if (Ht.current !== null)
        return zo(
          e,
          n,
          f
        );
      if (a = Ne, a !== null && (i = Hu(
        a,
        f
      ), i !== 0 && i !== c.retryLane))
        throw c.retryLane = i, da(e, i), bn(a, e, i), Kl;
      return Zc(o) || Go(), zo(
        e,
        n,
        f
      );
    }
    return Zc(o) ? (n.flags |= 192, n.child = e.child, null) : (e = c.treeContext, _e = qn(o.nextSibling), Je = n, oe = !0, Dt = null, Bn = !1, e !== null && Hd(n, e), n = Xl(
      n,
      i.children
    ), n.flags |= 134221824, n);
  }
  function oh(e, n, t) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n), to(e.return, n, t);
  }
  function rh(e) {
    for (var n = null; e !== null; ) {
      var t = e.alternate;
      t !== null && fo(t) === null && (n = e), e = e.sibling;
    }
    return n;
  }
  function Co(e, n, t, a, i, o) {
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
  function Il(e, n, t) {
    var a = n.pendingProps, i = a.revealOrder, o = a.tail;
    a = a.children;
    var c = an.current;
    if (n.flags & 128)
      return Fi(n, c), null;
    var f = (c & 2) !== 0;
    if (f ? (c = c & 1 | 2, n.flags |= 128) : c &= 1, Fi(n, c), i === "backwards" && e !== null ? (Jl(e), $e(e, n, a, t), Jl(e)) : $e(e, n, a, t), a = oe ? Gi : 0, !f && e !== null && (e.flags & 128) !== 0)
      e: for (e = n.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && oh(e, t, n);
        else if (e.tag === 19)
          oh(e, t, n);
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
        t = rh(n.child), t === null ? (i = n.child, n.child = null) : (i = t.sibling, t.sibling = null, Jl(n)), Co(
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
          if (e = i.alternate, e !== null && fo(e) === null) {
            n.child = i;
            break;
          }
          e = i.sibling, i.sibling = t, t = i, i = e;
        }
        Co(
          n,
          !0,
          t,
          null,
          o,
          a
        );
        break;
      case "together":
        Co(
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
        t = rh(n.child), t === null ? (i = n.child, n.child = null) : (i = t.sibling, t.sibling = null), Co(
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
  function lh(e, n, t) {
    var a = n.pendingProps;
    return Ot(n, n.type, a.value), $e(e, n, a.children, t), n.child;
  }
  function wt(e, n, t) {
    if (e !== null && (n.dependencies = e.dependencies), Zt |= n.lanes, (t & n.childLanes) === 0)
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
  function Fl(e, n) {
    return (e.lanes & n) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && ao(e)));
  }
  function d1(e, n, t) {
    switch (n.tag) {
      case 3:
        Ns(n, n.stateNode.containerInfo), Ot(n, Qe, e.memoizedState.cache), ha();
        break;
      case 27:
      case 5:
        zr(n);
        break;
      case 4:
        Ns(n, n.stateNode.containerInfo);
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
          return n.flags |= 128, Sl(n), null;
        break;
      case 13:
        var a = n.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Yt(n), n.flags |= 128, null;
          a = ga(
            e,
            n,
            t,
            !1
          );
          var i = n.child.childLanes;
          return a || (t & i) !== 0 ? sh(e, n, t) : (Yt(n), e = wt(
            e,
            n,
            t
          ), e !== null ? e.sibling : null);
        }
        Yt(n);
        break;
      case 19:
        if (n.flags & 128)
          return Il(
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
            return Il(
              e,
              n,
              t
            );
          n.flags |= 128;
        }
        if (i = n.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Fi(n, an.current), a) break;
        return null;
      case 22:
        return n.lanes = 0, Wf(
          e,
          n,
          t,
          n.pendingProps
        );
      case 24:
        Ot(n, Qe, e.memoizedState.cache);
    }
    return wt(e, n, t);
  }
  function ch(e, n, t) {
    if (e !== null)
      if (e.memoizedProps !== n.pendingProps)
        Ke = !0;
      else {
        if (!Fl(e, t) && (n.flags & 128) === 0)
          return Ke = !1, d1(
            e,
            n,
            t
          );
        Ke = (e.flags & 131072) !== 0;
      }
    else
      Ke = !1, oe && (n.flags & 1048576) !== 0 && qd(n, Gi, n.index);
    switch (n.lanes = 0, n.tag) {
      case 16:
        e: {
          var a = n.pendingProps;
          if (e = ba(n.elementType), n.type = e, typeof e == "function")
            sl(e) ? (a = Sa(e, a), n.tag = 1, n = ah(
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
              if (i === H) {
                n.tag = 11, n = Jf(
                  null,
                  n,
                  e,
                  a,
                  t
                );
                break e;
              } else if (i === ke) {
                n.tag = 14, n = If(
                  null,
                  n,
                  e,
                  a,
                  t
                );
                break e;
              } else if (i === X) {
                n.tag = 10, n.type = e, n = lh(
                  null,
                  n,
                  t
                );
                break e;
              }
            }
            throw n = re(e) || e, Error(u(306, n, ""));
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
        ), ah(
          e,
          n,
          a,
          i,
          t
        );
      case 3:
        e: {
          if (Ns(
            n,
            n.stateNode.containerInfo
          ), e === null) throw Error(u(387));
          a = n.pendingProps;
          var o = n.memoizedState;
          i = o.element, yl(e, n), Ii(n, a, null, t);
          var c = n.memoizedState;
          if (a = c.cache, Ot(n, Qe, a), a !== o.cache && fl(
            n,
            [Qe],
            t,
            !0
          ), Ji(), a = c.element, o.isDehydrated)
            if (o = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, n.updateQueue.baseState = o, n.memoizedState = o, n.flags & 256) {
              n = ih(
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
              ), Ki(i), n = ih(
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
              for (_e = qn(e.firstChild), Je = n, oe = !0, Dt = null, Bn = !0, t = Fd(
                n,
                null,
                a,
                t
              ), n.child = t; t; )
                t.flags = t.flags & -3 | 134221824, t = t.sibling;
            }
          else {
            if (ha(), a === i) {
              n = wt(
                e,
                n,
                t
              );
              break e;
            }
            $e(e, n, a, t);
          }
          n = n.child;
        }
        return n;
      case 26:
        return oi(e, n), e === null ? (t = Mp(
          n.type,
          null,
          n.pendingProps,
          null
        )) ? n.memoizedState = t : oe || (n.stateNode = hp(
          n.type,
          n.pendingProps,
          At.current,
          n
        )) : n.memoizedState = Mp(
          n.type,
          e.memoizedProps,
          n.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return zr(n), e === null && oe && (a = n.stateNode = Np(
          n.type,
          n.pendingProps,
          At.current
        ), Je = n, Bn = !0, i = _e, Jt(n.type) ? (Pc = i, _e = qn(a.firstChild)) : _e = i), $e(
          e,
          n,
          n.pendingProps.children,
          t
        ), oi(e, n), e === null && (n.flags |= 4194304), n.child;
      case 5:
        return e === null && oe && ((i = a = _e) && (a = sw(
          a,
          n.type,
          n.pendingProps,
          Bn
        ), a !== null ? (n.stateNode = a, Je = n, _e = qn(a.firstChild), Bn = !1, i = !0) : i = !1), i || Mt(n)), zr(n), i = n.type, o = n.pendingProps, c = e !== null ? e.memoizedProps : null, a = o.children, qc(i, o) ? a = null : c !== null && qc(i, c) && (n.flags |= 32), n.memoizedState !== null && (i = Cl(
          e,
          n,
          e1,
          null,
          null,
          t
        ), ji._currentValue = i), oi(e, n), $e(e, n, a, t), n.child;
      case 6:
        return e === null && oe && ((e = t = _e) && (t = ow(
          t,
          n.pendingProps,
          Bn
        ), t !== null ? (n.stateNode = t, Je = n, _e = null, e = !0) : e = !1), e || Mt(n)), null;
      case 13:
        return sh(e, n, t);
      case 4:
        return Ns(
          n,
          n.stateNode.containerInfo
        ), a = n.pendingProps, e === null ? n.child = xa(
          n,
          null,
          a,
          t
        ) : $e(e, n, a, t), n.child;
      case 11:
        return Jf(
          e,
          n,
          n.type,
          n.pendingProps,
          t
        );
      case 7:
        return a = n.pendingProps, oi(e, n), $e(e, n, a, t), n.child;
      case 8:
        return $e(
          e,
          n,
          n.pendingProps.children,
          t
        ), n.child;
      case 12:
        return $e(
          e,
          n,
          n.pendingProps.children,
          t
        ), n.child;
      case 10:
        return lh(e, n, t);
      case 9:
        return i = n.type._context, a = n.pendingProps.children, ma(n), i = nn(i), a = a(i), n.flags |= 1, $e(e, n, a, t), n.child;
      case 14:
        return If(
          e,
          n,
          n.type,
          n.pendingProps,
          t
        );
      case 15:
        return Ff(
          e,
          n,
          n.type,
          n.pendingProps,
          t
        );
      case 19:
        return Il(e, n, t);
      case 31:
        return c1(e, n, t);
      case 22:
        return Wf(
          e,
          n,
          t,
          n.pendingProps
        );
      case 24:
        return ma(n), a = nn(Qe), e === null ? (i = gl(), i === null && (i = Ne, o = hl(), i.pooledCache = o, o.refCount++, o !== null && (i.pooledCacheLanes |= t), i = o), n.memoizedState = { parent: a, cache: i }, vl(n), Ot(n, Qe, i)) : ((e.lanes & t) !== 0 && (yl(e, n), Ii(n, null, null, t), Ji()), i = e.memoizedState, o = n.memoizedState, i.parent !== a ? (i = { parent: a, cache: a }, n.memoizedState = i, n.lanes === 0 && (n.memoizedState = n.updateQueue.baseState = i), Ot(n, Qe, a)) : (a = o.cache, Ot(n, Qe, a), a !== i.cache && fl(
          n,
          [Qe],
          t,
          !0
        ))), $e(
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
        }), a = n.pendingProps, a.name != null && a.name !== "auto" ? n.flags |= e === null ? 18882560 : 18874368 : oe && eo(n), e !== null && e.memoizedProps.name !== a.name ? n.flags |= 4194816 : oi(e, n), $e(e, n, a.children, t), n.child;
      case 29:
        throw n.pendingProps;
    }
    throw Error(u(156, n.tag));
  }
  function St(e) {
    e.flags |= 4;
  }
  function Wl(e, n, t, a, i) {
    var o;
    if ((o = (e.mode & 32) !== 0) && (o = t === null ? Lp(n, a) : Lp(n, a) && (a.src !== t.src || a.srcSet !== t.srcSet)), o) {
      if (e.flags |= 16777216, (i & 335544128) === i)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Kh()) e.flags |= 8192;
        else
          throw ka = ro, ml;
    } else e.flags &= -16777217;
  }
  function uh(e, n) {
    if (n.type !== "stylesheet" || (n.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !qp(n))
      if (Kh()) e.flags |= 8192;
      else
        throw ka = ro, ml;
  }
  function Ao(e, n) {
    n !== null && (e.flags |= 4), e.flags & 16384 && (n = e.tag !== 22 ? Bu() : 536870912, e.lanes |= n, di |= n);
  }
  function as(e, n) {
    if (!oe)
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
  function De(e) {
    var n = e.alternate !== null && e.alternate.child === e.child, t = 0, a = 0;
    if (n)
      for (var i = e.child; i !== null; )
        t |= i.lanes | i.childLanes, a |= i.subtreeFlags & 1206910976, a |= i.flags & 1206910976, i.return = e, i = i.sibling;
    else
      for (i = e.child; i !== null; )
        t |= i.lanes | i.childLanes, a |= i.subtreeFlags, a |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= a, e.childLanes = t, n;
  }
  function f1(e, n, t) {
    var a = n.pendingProps;
    switch (ll(n), n.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return De(n), null;
      case 1:
        return De(n), null;
      case 3:
        return t = n.stateNode, a = null, e !== null && (a = e.memoizedState.cache), n.memoizedState.cache !== a && (n.flags |= 2048), bt(Qe), Ba(), t.pendingContext && (t.context = t.pendingContext, t.pendingContext = null), (e === null || e.child === null) && (Wa(n) ? St(n) : e === null || e.memoizedState.isDehydrated && (n.flags & 256) === 0 || (n.flags |= 1024, ul())), De(n), null;
      case 26:
        var i = n.type, o = n.memoizedState;
        return e === null ? (St(n), o !== null ? (De(n), uh(n, o)) : (De(n), Wl(
          n,
          i,
          null,
          a,
          t
        ))) : o ? o !== e.memoizedState ? (St(n), De(n), uh(n, o)) : (De(n), n.flags &= -16777217) : (e = e.memoizedProps, e !== a && St(n), De(n), Wl(
          n,
          i,
          e,
          a,
          t
        )), null;
      case 27:
        if (Es(n), t = At.current, i = n.type, e !== null && n.stateNode != null)
          e.memoizedProps !== a && St(n);
        else {
          if (!a) {
            if (n.stateNode === null)
              throw Error(u(166));
            return De(n), n.subtreeFlags &= -33554433, null;
          }
          e = In.current, Wa(n) ? Yd(n) : (e = Np(i, a, t), n.stateNode = e, St(n));
        }
        return De(n), n.subtreeFlags &= -33554433, null;
      case 5:
        if (Es(n), i = n.type, e !== null && n.stateNode != null)
          e.memoizedProps !== a && St(n);
        else {
          if (!a) {
            if (n.stateNode === null)
              throw Error(u(166));
            return De(n), n.subtreeFlags &= -33554433, null;
          }
          if (o = In.current, Wa(n))
            Yd(n);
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
            o[en] = n, o[pn] = a;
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
            e: switch (on(o, i, a), i) {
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
        return De(n), n.subtreeFlags &= -33554433, Wl(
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
            if (e = n.stateNode, t = n.memoizedProps, a = null, i = Je, i !== null)
              switch (i.tag) {
                case 27:
                case 5:
                  a = i.memoizedProps;
              }
            e[en] = n, e = !!(e.nodeValue === t || a !== null && a.suppressHydrationWarning === !0 || cp(e.nodeValue, t)), e || Mt(n, !0);
          } else
            e = ps(e).createTextNode(
              a
            ), e[en] = n, n.stateNode = e;
        }
        return De(n), null;
      case 31:
        if (t = n.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Wa(n), t !== null) {
            if (e === null) {
              if (!a) throw Error(u(318));
              if (e = n.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(557));
              e[en] = n;
            } else
              ha(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            De(n), e = !1;
          } else
            t = ul(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = t), e = !0;
          if (!e)
            return n.flags & 256 ? (Cn(n), n) : (Cn(n), null);
          if ((n.flags & 128) !== 0)
            throw Error(u(558));
        }
        return De(n), null;
      case 13:
        if (a = n.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (i = Wa(n), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(u(318));
              if (i = n.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(u(317));
              i[en] = n;
            } else
              ha(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            De(n), i = !1;
          } else
            i = ul(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return n.flags & 256 ? (Cn(n), n) : (Cn(n), null);
        }
        return Cn(n), (n.flags & 128) !== 0 ? (n.lanes = t, n) : (t = a !== null, e = e !== null && e.memoizedState !== null, t && (a = n.child, i = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (i = a.alternate.memoizedState.cachePool.pool), o = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (o = a.memoizedState.cachePool.pool), o !== i && (a.flags |= 2048)), t !== e && t && (n.child.flags |= 8192), Ao(n, n.updateQueue), De(n), null);
      case 4:
        return Ba(), e === null && Mc(n.stateNode.containerInfo), n.flags |= 67108864, De(n), null;
      case 10:
        return bt(n.type), De(n), null;
      case 19:
        if (jl(n), a = n.memoizedState, a === null) return De(n), null;
        if (i = (n.flags & 128) !== 0, o = a.rendering, o === null)
          if (i) as(a, !1);
          else {
            if (Le !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = n.child; e !== null; ) {
                if (o = fo(e), o !== null) {
                  for (n.flags |= 128, as(a, !1), e = o.updateQueue, n.updateQueue = e, Ao(n, e), n.subtreeFlags = 0, e = t, t = n.child; t !== null; )
                    Ud(t, e), t = t.sibling;
                  return Fi(
                    n,
                    an.current & 1 | 2
                  ), oe && vt(n, a.treeForkCount), n.child;
                }
                e = e.sibling;
              }
            a.tail !== null && xn() > qo && (n.flags |= 128, i = !0, as(a, !1), n.lanes = 4194304);
          }
        else {
          if (!i)
            if (e = fo(o), e !== null) {
              if (n.flags |= 128, i = !0, e = e.updateQueue, n.updateQueue = e, Ao(n, e), as(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !o.alternate && !oe)
                return De(n), null;
            } else
              2 * xn() - a.renderingStartTime > qo && t !== 536870912 && (n.flags |= 128, i = !0, as(a, !1), n.lanes = 4194304);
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
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = xn(), e.sibling = null, o = an.current, o = i ? o & 1 | 2 : o & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !t || oe ? Fi(n, o) : (t = o, Ee(tn, n), Ee(an, t), ln === null && (ln = n)), oe && vt(n, a.treeForkCount), e;
        }
        return De(n), null;
      case 22:
      case 23:
        return Cn(n), wl(), a = n.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (n.flags |= 8192) : a && (n.flags |= 8192), a ? (t & 536870912) !== 0 && (n.flags & 128) === 0 && (De(n), n.subtreeFlags & 6 && (n.flags |= 8192)) : De(n), t = n.updateQueue, t !== null && Ao(n, t.retryQueue), t = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), a = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (a = n.memoizedState.cachePool.pool), a !== t && (n.flags |= 2048), e !== null && We(ya), null;
      case 24:
        return t = null, e !== null && (t = e.memoizedState.cache), n.memoizedState.cache !== t && (n.flags |= 2048), bt(Qe), De(n), null;
      case 25:
        return null;
      case 30:
        return n.flags |= 33554432, De(n), null;
    }
    throw Error(u(156, n.tag));
  }
  function h1(e, n) {
    switch (ll(n), n.tag) {
      case 1:
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 3:
        return bt(Qe), Ba(), e = n.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (n.flags = e & -65537 | 128, n) : null;
      case 26:
      case 27:
      case 5:
        return Es(n), null;
      case 31:
        if (n.memoizedState !== null) {
          if (Cn(n), n.alternate === null)
            throw Error(u(340));
          ha();
        }
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 13:
        if (Cn(n), e = n.memoizedState, e !== null && e.dehydrated !== null) {
          if (n.alternate === null)
            throw Error(u(340));
          ha();
        }
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 19:
        return jl(n), e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, e = n.memoizedState, e !== null && (e.rendering = null, e.tail = null), n.flags |= 4, n) : null;
      case 4:
        return Ba(), null;
      case 10:
        return bt(n.type), null;
      case 22:
      case 23:
        return Cn(n), wl(), e !== null && We(ya), e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 24:
        return bt(Qe), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function dh(e, n) {
    switch (ll(n), n.tag) {
      case 3:
        bt(Qe), Ba();
        break;
      case 26:
      case 27:
      case 5:
        Es(n);
        break;
      case 4:
        Ba();
        break;
      case 31:
        n.memoizedState !== null && Cn(n);
        break;
      case 13:
        Cn(n);
        break;
      case 19:
        jl(n);
        break;
      case 10:
        bt(n.type);
        break;
      case 22:
      case 23:
        Cn(n), wl(), e !== null && We(ya);
        break;
      case 24:
        bt(Qe);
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
    } catch (f) {
      Ce(n, n.return, f);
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
            var c = a.inst, f = c.destroy;
            if (f !== void 0) {
              c.destroy = void 0, i = n;
              var g = t, C = f;
              try {
                C();
              } catch (N) {
                Ce(
                  i,
                  g,
                  N
                );
              }
            }
          }
          a = a.next;
        } while (a !== o);
      }
    } catch (N) {
      Ce(n, n.return, N);
    }
  }
  function fh(e) {
    var n = e.updateQueue;
    if (n !== null) {
      var t = e.stateNode;
      try {
        ef(n, t);
      } catch (a) {
        Ce(e, e.return, a);
      }
    }
  }
  function hh(e, n, t) {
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
            (i.ref === null || i.ref.name !== o) && (i.ref = kp(o)), a = i.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var c = new En(e);
              v(
                e.child,
                !1,
                aw,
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
    } catch (f) {
      Ce(e, n, f);
    }
  }
  function sn(e, n) {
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
  function Ro(e, n) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && n !== null)
      for (var t = 0; t < n.length; t++)
        Cp(
          e.stateNode,
          n[t]
        );
  }
  function ph(e) {
    for (var n = e.return; n !== null && (nc(n) && Cp(e.stateNode, n.stateNode), !ec(n)); )
      n = n.return;
  }
  function ss(e) {
    for (var n = e.return; n !== null && (nc(n) && iw(e.stateNode, n.stateNode), !ec(n)); )
      n = n.return;
  }
  function ec(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function nc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function tc(e) {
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
  function ac(e, n, t) {
    try {
      var a = e.stateNode;
      q1(a, e.type, t, n), a[pn] = n;
    } catch (i) {
      Ce(e, e.return, i);
    }
  }
  function gh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Jt(e.type) || e.tag === 4;
  }
  function ic(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || gh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Jt(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function sc(e, n, t, a) {
    var i = e.tag;
    if (i === 5 || i === 6)
      i = e.stateNode, n ? (t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t).insertBefore(i, n) : (n = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, n.appendChild(i), t = t._reactRootContainer, t != null || n.onclick !== null || (n.onclick = Fn)), Ro(e, a), be = !0;
    else if (i !== 4 && (i === 27 && (Ro(e, a), a = null, Jt(e.type) && (t = e.stateNode, n = null)), e = e.child, e !== null))
      for (sc(
        e,
        n,
        t,
        a
      ), e = e.sibling; e !== null; )
        sc(
          e,
          n,
          t,
          a
        ), e = e.sibling;
  }
  function To(e, n, t, a) {
    var i = e.tag;
    if (i === 5 || i === 6)
      i = e.stateNode, n ? t.insertBefore(i, n) : t.appendChild(i), Ro(e, a), be = !0;
    else if (i !== 4 && (i === 27 && (Ro(e, a), a = null, Jt(e.type) && (t = e.stateNode)), e = e.child, e !== null))
      for (To(
        e,
        n,
        t,
        a
      ), e = e.sibling; e !== null; )
        To(
          e,
          n,
          t,
          a
        ), e = e.sibling;
  }
  function mh(e) {
    var n = e.stateNode, t = e.memoizedProps;
    try {
      for (var a = e.type, i = n.attributes; i.length; )
        n.removeAttributeNode(i[0]);
      on(n, a, t), n[en] = e, n[pn] = t;
    } catch (o) {
      Ce(e, e.return, o);
    }
  }
  var No = !1, An = null;
  function vh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (No = !0);
  }
  var tt = null;
  function yh() {
    var e = tt;
    return tt = null, e;
  }
  var mn = 0;
  function ri(e, n, t, a, i) {
    return mn = 0, bh(
      e.child,
      n,
      t,
      a,
      i
    );
  }
  function bh(e, n, t, a, i) {
    for (var o = !1; e !== null; ) {
      if (e.tag === 5) {
        var c = e.stateNode;
        if (a !== null) {
          var f = Qc(c);
          a.push(f), f.view && (o = !0);
        } else
          o || Qc(c).view && (o = !0);
        No = !0, yp(
          c,
          mn === 0 ? n : n + "_" + mn,
          t
        ), mn++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i || bh(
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
      e.tag === 5 ? bp(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || at(
        e.child,
        n
      )), e = e.sibling;
  }
  function Eo(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Eo(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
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
  function oc(e, n) {
    if (e.tag === 30) {
      var t = e.stateNode, a = e.memoizedProps, i = pt(a, t), o = gt(
        a.default,
        t.paired ? a.share : a.enter
      );
      o !== "none" ? ri(e, i, o, null, !1) ? (Eo(e), t.paired || n || gi(e, a.onEnter)) : at(e.child, !1) : Eo(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        oc(e, n), e = e.sibling;
    else Eo(e);
  }
  function rc(e) {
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
            rc(e);
          }
          e = e.sibling;
        }
    }
  }
  function lc(e) {
    if (e.tag === 30) {
      var n = e.memoizedProps, t = pt(n, e.stateNode), a = An !== null ? An.get(t) : void 0, i = gt(
        n.default,
        a !== void 0 ? n.share : n.exit
      );
      i !== "none" && (ri(e, t, i, null, !1) ? a !== void 0 ? (i = e.stateNode, a.paired = i, i.paired = a, An.delete(t), gi(e, n.onShare)) : gi(e, n.onExit) : at(e.child, !1)), An !== null && rc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        lc(e), e = e.sibling;
    else
      An !== null && rc(e);
  }
  function kh(e) {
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
        (e.subtreeFlags & 33554432) !== 0 && kh(e);
      e = e.sibling;
    }
  }
  function cc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var n = e.stateNode;
            n.paired !== null && (n.paired = null, at(e.child, !1));
          }
          cc(e);
        }
        e = e.sibling;
      }
  }
  function _o(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, at(e.child, !1), cc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        _o(e), e = e.sibling;
    else cc(e);
  }
  function xh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? at(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && xh(e), e = e.sibling;
  }
  function uc(e, n, t, a, i, o, c) {
    for (var f = !1; n !== null; ) {
      if (n.tag === 5) {
        var g = n.stateNode;
        if (o !== null && mn < o.length) {
          var C = o[mn], N = Qc(g);
          (C.view || N.view) && (f = !0);
          var _;
          if (_ = (e.flags & 4) === 0)
            if (N.clip) _ = !0;
            else {
              _ = C.rect;
              var j = N.rect;
              _ = _.y !== j.y || _.x !== j.x || _.height !== j.height || _.width !== j.width;
            }
          _ && (e.flags |= 4), N.abs ? N = !C.abs : (C = C.rect, N = N.rect, N = C.height !== N.height || C.width !== N.width), N && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && yp(
          g,
          mn === 0 ? t : t + "_" + mn,
          i
        ), f && (e.flags & 4) !== 0 || (tt === null && (tt = []), tt.push(
          g,
          mn === 0 ? a : a + "_" + mn,
          n.memoizedProps
        )), mn++;
      } else (n.tag !== 22 || n.memoizedState === null) && (n.tag === 30 && c ? e.flags |= n.flags & 32 : uc(
        e,
        n.child,
        t,
        a,
        i,
        o,
        c
      ) && (f = !0));
      n = n.sibling;
    }
    return f;
  }
  function wh(e, n) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, a = e.stateNode, i = pt(t, a), o = gt(t.default, t.update), c;
        c = e.memoizedState, e.memoizedState = null, a = e;
        var f = e.child;
        mn = 0, i = uc(
          a,
          f,
          i,
          i,
          o,
          c,
          !1
        ), (e.flags & 4) !== 0 && i && gi(e, t.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && wh(e);
      e = e.sibling;
    }
  }
  var Ie = !1, Se = !1, it = !1, dc = !1, Sh = typeof WeakSet == "function" ? WeakSet : Set, Fe = null, st = !1, os = !1, Do = !1, fc = !1;
  function p1(e, n, t) {
    if (e = e.containerInfo, Bc = zi, e = Cd(e), Fr(e)) {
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
            var f = 0, g = -1, C = -1, N = 0, _ = 0, j = e, T = null;
            n: for (; ; ) {
              for (var q; j !== a || o !== 0 && j.nodeType !== 3 || (g = f + o), j !== c || i !== 0 && j.nodeType !== 3 || (C = f + i), j.nodeType === 3 && (f += j.nodeValue.length), (q = j.firstChild) !== null; )
                T = j, j = q;
              for (; ; ) {
                if (j === e) break n;
                if (T === a && ++N === o && (g = f), T === c && ++_ === i && (C = f), (q = j.nextSibling) !== null) break;
                j = T, T = j.parentNode;
              }
              j = q;
            }
            a = g === -1 || C === -1 ? null : { start: g, end: C };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Lc = { focusedElem: e, selectionRange: a }, zi = !1, t = (t & 335544064) === t, Fe = n, n = t ? 9270 : 1024; Fe !== null; ) {
      if (e = Fe, t && (a = e.deletions, a !== null))
        for (o = 0; o < a.length; o++)
          t && lc(a[o]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        t && vh(e), Mo(t);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && t && lc(a), Mo(t);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            t && vh(e), Mo(t);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & n) !== 0 && a !== null ? (a.return = e, Fe = a) : (t && kh(e), Mo(t));
      }
    }
    An = null;
  }
  function Mo(e) {
    for (; Fe !== null; ) {
      var n = Fe, t = e, a = n.alternate, i = n.flags;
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
            } catch (f) {
              Ce(n, n.return, f);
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
        a.return = n.return, Fe = a;
        break;
      }
      Fe = n.return;
    }
  }
  function jh(e, n, t) {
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
        a & 64 && fh(t), a & 512 && nt(t, t.return);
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
            ef(e, n);
          } catch (c) {
            Ce(t, t.return, c);
          }
        }
        break;
      case 27:
        n === null && a & 4 && mh(t);
      case 26:
      case 5:
        ot(e, t), n === null && a & 4 && tc(t), a & 512 && nt(t, t.return);
        break;
      case 12:
        ot(e, t);
        break;
      case 31:
        ot(e, t), a & 4 && Rh(e, t);
        break;
      case 13:
        ot(e, t), a & 4 && Th(e, t), a & 64 && (e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null && (t = C1.bind(
          null,
          t
        ), rw(e, t))));
        break;
      case 22:
        if (a = t.memoizedState !== null || Ie, !a) {
          var o = n !== null && n.memoizedState !== null || Se;
          n = Ie, i = Se, Ie = a, (Se = o) && !i ? (a = 2, (t.subtreeFlags & 8772) !== 0 && (a |= 1), Zn(
            e,
            t,
            a
          )) : ot(e, t), Ie = n, Se = i;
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
  function hc(e, n) {
    for (e = e.child; e !== null; )
      zh(e, n), e = e.sibling;
  }
  function zh(e, n) {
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
        pc(e, n);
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
          var f = e.stateNode;
          n ? vp(f, !0) : vp(e.stateNode, !1);
        } catch (g) {
          Ce(e, e.return, g);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && hc(e, n);
        break;
      default:
        hc(e, n);
    }
  }
  function pc(e, n) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var t = e, a = n;
          switch (t.tag) {
            case 4:
              zh(t, a);
              break e;
            case 22:
              t.memoizedState === null && pc(t, a);
              break e;
            default:
              pc(t, a);
          }
        }
        e = e.sibling;
      }
  }
  function Ch(e) {
    var n = e.alternate;
    n !== null && (e.alternate = null, Ch(n)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (n = e.stateNode, n !== null && Ls(n)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Oe = null, vn = !1;
  function Kn(e, n, t) {
    for (t = t.child; t !== null; )
      Ah(e, n, t), t = t.sibling;
  }
  function Ah(e, n, t) {
    if (wn && typeof wn.onCommitFiberUnmount == "function")
      try {
        wn.onCommitFiberUnmount(Ti, t);
      } catch {
      }
    switch (t.tag) {
      case 26:
        Se || sn(t, n), Kn(
          e,
          n,
          t
        ), t.memoizedState ? t.memoizedState.count-- : t.stateNode && !Se && (t = t.stateNode, t.parentNode.removeChild(t));
        break;
      case 27:
        Se || sn(t, n), ss(t);
        var a = Oe, i = vn;
        Jt(t.type) && (Oe = t.stateNode, vn = !1), Kn(
          e,
          n,
          t
        ), Ep(
          t.stateNode,
          t.type,
          t.memoizedProps
        ), Oe = a, vn = i;
        break;
      case 5:
        Se || sn(t, n), ss(t);
      case 6:
        if (t.tag === 6 && ss(t), a = Oe, i = vn, Oe = null, Kn(
          e,
          n,
          t
        ), Oe = a, vn = i, Oe !== null)
          if (vn)
            try {
              (Oe.nodeType === 9 ? Oe.body : Oe.nodeName === "HTML" ? Oe.ownerDocument.body : Oe).removeChild(t.stateNode), be = !0;
            } catch (o) {
              Ce(
                t,
                n,
                o
              );
            }
          else
            try {
              Oe.removeChild(t.stateNode), be = !0;
            } catch (o) {
              Ce(
                t,
                n,
                o
              );
            }
        break;
      case 18:
        Oe !== null && (vn ? (e = Oe, mp(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          t.stateNode
        ), Ci(e)) : mp(Oe, t.stateNode));
        break;
      case 4:
        a = Oe, i = vn, Oe = t.stateNode.containerInfo, vn = !0, Kn(
          e,
          n,
          t
        ), Oe = a, vn = i;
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
        Se || (sn(t, n), a = t.stateNode, typeof a.componentWillUnmount == "function" && hh(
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
        sn(t, n), Kn(
          e,
          n,
          t
        );
        break;
      case 7:
        Se || sn(t, n), Kn(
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
  function Rh(e, n) {
    if (n.memoizedState === null && (e = n.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Ci(e);
      } catch (t) {
        Ce(n, n.return, t);
      }
    }
  }
  function Th(e, n) {
    if (n.memoizedState === null && (e = n.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Ci(e);
      } catch (t) {
        Ce(n, n.return, t);
      }
  }
  function g1(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var n = e.stateNode;
        return n === null && (n = e.stateNode = new Sh()), n;
      case 22:
        return e = e.stateNode, n = e._retryCache, n === null && (n = e._retryCache = new Sh()), n;
      default:
        throw Error(u(435, e.tag));
    }
  }
  function Oo(e, n) {
    var t = g1(e);
    n.forEach(function(a) {
      if (!t.has(a)) {
        t.add(a);
        var i = A1.bind(null, e, a);
        a.then(i, i);
      }
    });
  }
  function fn(e, n, t) {
    var a = n.deletions;
    if (a !== null)
      for (var i = 0; i < a.length; i++) {
        var o = a[i], c = e, f = n, g = f;
        e: for (; g !== null; ) {
          switch (g.tag) {
            case 27:
              if (Jt(g.type)) {
                Oe = g.stateNode, vn = !1;
                break e;
              }
              break;
            case 5:
              Oe = g.stateNode, vn = !1;
              break e;
            case 3:
            case 4:
              Oe = g.stateNode.containerInfo, vn = !0;
              break e;
          }
          g = g.return;
        }
        if (Oe === null) throw Error(u(160));
        Ah(c, f, o), Oe = null, vn = !1, c = o.alternate, c !== null && (c.return = null), o.return = null;
      }
    if (n.subtreeFlags & 13886)
      for (n = n.child; n !== null; )
        Nh(n, e, t), n = n.sibling;
  }
  var Vn = null;
  function Nh(e, n, t) {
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
        fn(n, e, t), hn(e), i & 4 && (Gt(3, e, e.return), is(3, e), Gt(5, e, e.return));
        break;
      case 1:
        fn(n, e, t), hn(e), i & 512 && (Se || a === null || sn(a, a.return)), i & 64 && Ie && (e = e.updateQueue, e !== null && (n = e.callbacks, n !== null && (t = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = t === null ? n : t.concat(n))));
        break;
      case 26:
        if (o = Vn, fn(n, e, t), hn(e), i & 512 && (Se || a === null || sn(a, a.return)), i & 4)
          if (i = a !== null ? a.memoizedState : null, t = e.memoizedState, a === null)
            if (t === null)
              if (e.stateNode === null)
                if (Ie)
                  e.stateNode = hp(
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
                        a = i.getElementsByTagName("title")[0], (!a || a[_i] || a[en] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = i.createElement(n), i.head.insertBefore(
                          a,
                          i.querySelector("head > title")
                        )), on(a, n, t), a[en] = e, Xe(a), n = a;
                        break e;
                      case "link":
                        if (o = Bp(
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
                        a = i.createElement(n), on(a, n, t), i.head.appendChild(a);
                        break;
                      case "meta":
                        if (o = Bp(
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
                        a = i.createElement(n), on(a, n, t), i.head.appendChild(a);
                        break;
                      default:
                        throw Error(u(468, n));
                    }
                    a[en] = e, Xe(a), n = a;
                  }
                  e.stateNode = n;
                }
              else
                Ie || Fc(o, e.type, e.stateNode);
            else
              e.stateNode = Up(
                o,
                t,
                e.memoizedProps
              );
          else
            i !== t ? (i === null ? (n = a.stateNode, n === null || Se || n.parentNode.removeChild(n)) : i.count--, t === null ? Ie || Fc(o, e.type, e.stateNode) : Up(o, t, e.memoizedProps)) : t === null && e.stateNode !== null && ac(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        fn(n, e, t), hn(e), i & 512 && (Se || a === null || sn(a, a.return)), a !== null && i & 4 && ac(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (o = it, it = !1, fn(n, e, t), it = o, hn(e), i & 512 && (Se || a === null || sn(a, a.return)), e.flags & 32) {
          n = e.stateNode;
          try {
            Ga(n, ""), be = !0;
          } catch (N) {
            Ce(e, e.return, N);
          }
        }
        i & 4 && e.stateNode != null && (n = e.memoizedProps, ac(
          e,
          n,
          a !== null ? a.memoizedProps : n
        )), i & 1024 && (dc = !0);
        break;
      case 6:
        if (fn(n, e, t), hn(e), i & 4) {
          if (e.stateNode === null)
            throw Error(u(162));
          n = e.memoizedProps, t = e.stateNode;
          try {
            t.nodeValue = n, be = !0;
          } catch (N) {
            Ce(e, e.return, N);
          }
        }
        break;
      case 3:
        if (be = !1, Jo = null, o = Vn, Vn = gs(n.containerInfo), fn(n, e, t), Vn = o, hn(e), i & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Ci(n.containerInfo);
          } catch (N) {
            Ce(e, e.return, N);
          }
        dc && (dc = !1, Eh(e)), be = !1;
        break;
      case 4:
        i = it, it = Ie, a = Ju(), o = Vn, Vn = gs(
          e.stateNode.containerInfo
        ), fn(n, e, t), hn(e), Vn = o, be && os && (Do = !0), be = a, it = i;
        break;
      case 12:
        fn(n, e, t), hn(e);
        break;
      case 31:
        fn(n, e, t), hn(e), i & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Oo(e, n)));
        break;
      case 13:
        fn(n, e, t), hn(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Lo = xn()), i & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Oo(e, n)));
        break;
      case 22:
        o = e.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var f = Ie, g = Se, C = it;
        Ie = f || o, it = C || o, Se = g || c, fn(n, e, t), Se = g, it = C, Ie = f, hn(e), i & 8192 && (n = e.stateNode, n._visibility = o ? n._visibility & -2 : n._visibility | 1, !o || a === null || c || Ie || Se || (n = c || Se, t = Ie, a = Se, Ie = o || Ie, Se = n, Kt(e, 2), Ie = t, Se = a), !o && it || hc(e, o)), i & 4 && (n = e.updateQueue, n !== null && (t = n.retryQueue, t !== null && (n.retryQueue = null, Oo(e, t))));
        break;
      case 19:
        fn(n, e, t), hn(e), i & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Oo(e, n)));
        break;
      case 30:
        i & 512 && (Se || a === null || sn(a, a.return)), i = Ju(), o = os, c = (t & 335544064) === t, f = e.memoizedProps, os = c && gt(
          f.default,
          f.update
        ) !== "none", fn(n, e, t), hn(e), c && a !== null && be && (e.flags |= 4), os = o, be = i;
        break;
      case 21:
        break;
      case 7:
        i & 512 && (Se || a === null || sn(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        fn(n, e, t), hn(e);
    }
  }
  function hn(e) {
    var n = e.flags;
    if (n & 2) {
      try {
        for (var t, a = e.return; a !== null; ) {
          if (gh(a)) {
            t = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var i = e.return; i !== null; ) {
          if (nc(i)) {
            var o = i.stateNode;
            a === null ? a = [o] : a.push(o);
          }
          if (ec(i)) break;
          i = i.return;
        }
        var c = a;
        if (t == null) throw Error(u(160));
        switch (t.tag) {
          case 27:
            var f = t.stateNode, g = ic(e);
            To(
              e,
              g,
              f,
              c
            );
            break;
          case 5:
            var C = t.stateNode;
            t.flags & 32 && (Ga(C, ""), t.flags &= -33);
            var N = ic(e);
            To(
              e,
              N,
              C,
              c
            );
            break;
          case 3:
          case 4:
            var _ = t.stateNode.containerInfo, j = ic(e);
            sc(
              e,
              j,
              _,
              c
            );
            break;
          default:
            throw Error(u(161));
        }
      } catch (T) {
        Ce(e, e.return, T);
      }
      e.flags &= -3;
    }
    n & 4096 && (e.flags &= -4097);
  }
  function Eh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var n = e;
        Eh(n), n.tag === 5 && n.flags & 1024 && (n = n.stateNode, zi = !0, n.reset(), zi = !1), e = e.sibling;
      }
  }
  function li(e, n) {
    if (n.subtreeFlags & 9270)
      for (n = n.child; n !== null; )
        _h(n, e), n = n.sibling;
    else wh(n);
  }
  function _h(e, n) {
    var t = e.alternate;
    if (t === null) oc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (fc = st = !1, yh(), li(n, e), !st && !Do) {
            if (e = tt, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                t = e[a];
                var i = e[a + 1];
                bp(t, e[a + 2]), t = t.ownerDocument.documentElement, t !== null && t.animate(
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
            )), fc = !0;
          }
          tt = null;
          break;
        case 5:
          li(n, e);
          break;
        case 4:
          a = st, st = !1, li(n, e), st && (Do = !0), st = a;
          break;
        case 22:
          e.memoizedState === null && (t.memoizedState !== null ? oc(e, !1) : li(n, e));
          break;
        case 30:
          a = st, i = yh(), st = !1, li(n, e), st && (e.flags |= 4);
          var o = e.memoizedProps, c = e.stateNode;
          n = pt(o, c), c = pt(t.memoizedProps, c);
          var f = gt(o.default, o.update);
          f === "none" ? n = !1 : (o = t.memoizedState, t.memoizedState = null, t = e.child, mn = 0, n = uc(
            e,
            t,
            n,
            c,
            f,
            o,
            !0
          ), mn !== (o === null ? 0 : o.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && n ? (gi(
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
        jh(e, n.alternate, n), n = n.sibling;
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
          sn(t, t.return);
          var i = t.stateNode;
          typeof i.componentWillUnmount == "function" && hh(
            t,
            t.return,
            i
          ), Kt(
            t,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Ep(
            t.stateNode,
            t.type,
            t.memoizedProps
          );
        case 5:
          sn(t, t.return), t.tag !== 5 && t.tag !== 27 || ss(t), Kt(
            t,
            a
          );
          break;
        case 6:
          ss(t);
          break;
        case 26:
          sn(t, t.return), i = t.stateNode, t.memoizedState !== null || i === null || Se || i.parentNode.removeChild(i), Kt(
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
          sn(t, t.return), Kt(
            t,
            a
          );
          break;
        case 7:
          sn(t, t.return);
        default:
          Kt(
            t,
            a
          );
      }
      e = e.sibling;
    }
  }
  function Zn(e, n, t) {
    for (t = (n.subtreeFlags & 8772) !== 0 ? t : t & -2, n = n.child; n !== null; ) {
      var a = n.alternate, i = e, o = n, c = o.flags, f = (t & 1) !== 0;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          Zn(
            i,
            o,
            t
          ), is(4, o);
          break;
        case 1:
          if (Zn(
            i,
            o,
            t
          ), a = o, i = a.stateNode, typeof i.componentDidMount == "function")
            try {
              i.componentDidMount();
            } catch (N) {
              Ce(a, a.return, N);
            }
          if (a = o, i = a.updateQueue, i !== null) {
            var g = a.stateNode;
            try {
              var C = i.shared.hiddenCallbacks;
              if (C !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < C.length; i++)
                  Wd(C[i], g);
            } catch (N) {
              Ce(a, a.return, N);
            }
          }
          f && c & 64 && fh(o), nt(o, o.return);
          break;
        case 27:
          (t & 2) !== 0 && mh(o);
        case 5:
          o.tag !== 5 && o.tag !== 27 || ph(o), Zn(
            i,
            o,
            t
          ), f && a === null && c & 4 && tc(o), nt(o, o.return);
          break;
        case 6:
          ph(o);
          break;
        case 26:
          g = o.stateNode, o.memoizedState !== null || g === null || Ie || Fc(
            gs(g.ownerDocument),
            o.type,
            g
          ), Zn(
            i,
            o,
            t
          ), f && a === null && c & 4 && tc(o), nt(o, o.return);
          break;
        case 12:
          Zn(
            i,
            o,
            t
          );
          break;
        case 31:
          Zn(
            i,
            o,
            t
          ), f && c & 4 && Rh(i, o);
          break;
        case 13:
          Zn(
            i,
            o,
            t
          ), f && c & 4 && Th(i, o);
          break;
        case 22:
          o.memoizedState === null && Zn(
            i,
            o,
            t
          ), nt(o, o.return);
          break;
        case 30:
          Zn(
            i,
            o,
            t
          ), nt(o, o.return);
          break;
        case 7:
          nt(o, o.return);
        default:
          Zn(
            i,
            o,
            t
          );
      }
      n = n.sibling;
    }
  }
  function gc(e, n) {
    var t = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), e = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (e = n.memoizedState.cachePool.pool), e !== t && (e != null && e.refCount++, t != null && Vi(t));
  }
  function mc(e, n) {
    e = null, n.alternate !== null && (e = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== e && (n.refCount++, e != null && Vi(e));
  }
  function Ln(e, n, t, a) {
    var i = (t & 335544064) === t;
    if (n.subtreeFlags & (i ? 10262 : 10256))
      for (n = n.child; n !== null; )
        Dh(
          e,
          n,
          t,
          a
        ), n = n.sibling;
    else i && xh(n);
  }
  function Dh(e, n, t, a) {
    var i = (t & 335544064) === t;
    i && n.alternate === null && n.return !== null && n.return.alternate !== null && _o(n);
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
        ), i && fc && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), o & 2048 && (o = null, n.alternate !== null && (o = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== o && (n.refCount++, o != null && Vi(o)));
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
            var c = n.memoizedProps, f = c.id, g = c.onPostCommit;
            typeof g == "function" && g(
              f,
              n.alternate === null ? "mount" : "update",
              o.passiveEffectDuration,
              -0
            );
          } catch (C) {
            Ce(n, n.return, C);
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
        c = n.stateNode, f = n.alternate, n.memoizedState !== null ? (i && f !== null && f.memoizedState === null && _o(f), c._visibility & 2 ? Ln(
          e,
          n,
          t,
          a
        ) : rs(
          e,
          n
        )) : (i && f !== null && f.memoizedState !== null && _o(n), c._visibility & 2 ? Ln(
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
        ))), o & 2048 && gc(f, n);
        break;
      case 24:
        Ln(
          e,
          n,
          t,
          a
        ), o & 2048 && mc(n.alternate, n);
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
      var o = e, c = n, f = t, g = a, C = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          ci(
            o,
            c,
            f,
            g,
            i
          ), is(8, c);
          break;
        case 23:
          break;
        case 22:
          var N = c.stateNode;
          c.memoizedState !== null ? N._visibility & 2 ? ci(
            o,
            c,
            f,
            g,
            i
          ) : rs(
            o,
            c
          ) : (N._visibility |= 2, ci(
            o,
            c,
            f,
            g,
            i
          )), i && C & 2048 && gc(
            c.alternate,
            c
          );
          break;
        case 24:
          ci(
            o,
            c,
            f,
            g,
            i
          ), i && C & 2048 && mc(c.alternate, c);
          break;
        default:
          ci(
            o,
            c,
            f,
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
            rs(t, a), i & 2048 && gc(
              a.alternate,
              a
            );
            break;
          case 24:
            rs(t, a), i & 2048 && mc(a.alternate, a);
            break;
          default:
            rs(t, a);
        }
        n = n.sibling;
      }
  }
  var ja = 8192;
  function za(e, n, t) {
    if (e.subtreeFlags & ja)
      for (e = e.child; e !== null; )
        Mh(
          e,
          n,
          t
        ), e = e.sibling;
  }
  function Mh(e, n, t) {
    switch (e.tag) {
      case 26:
        za(
          e,
          n,
          t
        ), e.flags & ja && (e.memoizedState !== null ? xw(
          t,
          Vn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (n & 335544128) === n && Yp(t, e)));
        break;
      case 5:
        za(
          e,
          n,
          t
        ), e.flags & ja && (e = e.stateNode, (n & 335544128) === n && Yp(t, e));
        break;
      case 3:
      case 4:
        var a = Vn;
        Vn = gs(e.stateNode.containerInfo), za(
          e,
          n,
          t
        ), Vn = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = ja, ja = 16777216, za(
          e,
          n,
          t
        ), ja = a) : za(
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
        za(
          e,
          n,
          t
        );
        break;
      default:
        za(
          e,
          n,
          t
        );
    }
  }
  function Oh(e) {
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
          Fe = a, Bh(
            a,
            e
          );
        }
      Oh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Uh(e), e = e.sibling;
  }
  function Uh(e) {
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
        e.memoizedState !== null && n._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (n._visibility &= -3, Uo(e)) : ls(e);
        break;
      default:
        ls(e);
    }
  }
  function Uo(e) {
    var n = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (n !== null)
        for (var t = 0; t < n.length; t++) {
          var a = n[t];
          Fe = a, Bh(
            a,
            e
          );
        }
      Oh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (n = e, n.tag) {
        case 0:
        case 11:
        case 15:
          Gt(8, n, n.return), Uo(n);
          break;
        case 22:
          t = n.stateNode, t._visibility & 2 && (t._visibility &= -3, Uo(n));
          break;
        default:
          Uo(n);
      }
      e = e.sibling;
    }
  }
  function Bh(e, n) {
    for (; Fe !== null; ) {
      var t = Fe;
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
          Vi(t.memoizedState.cache);
      }
      if (a = t.child, a !== null) a.return = t, Fe = a;
      else
        e: for (t = e; Fe !== null; ) {
          a = Fe;
          var i = a.sibling, o = a.return;
          if (Ch(a), a === t) {
            Fe = null;
            break e;
          }
          if (i !== null) {
            i.return = o, Fe = i;
            break e;
          }
          Fe = o;
        }
    }
  }
  var m1 = {
    getCacheForType: function(e) {
      var n = nn(Qe), t = n.data.get(e);
      return t === void 0 && (t = e(), n.data.set(e, t)), t;
    },
    cacheSignal: function() {
      return nn(Qe).controller.signal;
    }
  }, v1 = typeof WeakMap == "function" ? WeakMap : Map, we = 0, Ne = null, le = null, fe = 0, ze = 0, Rn = null, Vt = !1, ui = !1, vc = !1, jt = 0, Le = 0, Zt = 0, Ca = 0, Bo = 0, Tn = 0, di = 0, cs = null, yn = null, yc = !1, Lo = 0, Lh = 0, qo = 1 / 0, Ho = null, $t = null, Ue = 0, $n = null, Aa = null, rt = 0, bc = 0, kc = null, qh = null, fi = null, hi = null, pi = null, us = 0, Yo = null;
  function Nn() {
    return (we & 2) !== 0 && fe !== 0 ? fe & -fe : Z.T !== null ? Nc() : Yu();
  }
  function Hh() {
    if (Tn === 0)
      if ((fe & 536870912) === 0 || oe) {
        var e = Ms;
        Ms <<= 1, (Ms & 3932160) === 0 && (Ms = 262144), Tn = e;
      } else Tn = 536870912;
    return e = tn.current, e !== null && (e.flags |= 32), Tn;
  }
  function gi(e, n) {
    if (n != null) {
      var t = e.stateNode, a = t.ref;
      a === null && (a = t.ref = kp(
        pt(e.memoizedProps, t)
      )), hi === null && (hi = []), hi.push(n.bind(null, a));
    }
  }
  function bn(e, n, t) {
    (e === Ne && (ze === 2 || ze === 9) || e.cancelPendingCommit !== null) && (mi(e, 0), Pt(
      e,
      fe,
      Tn,
      !1
    )), Ei(e, t), ((we & 2) === 0 || e !== Ne) && (e === Ne && ((we & 2) === 0 && (Ca |= t), Le === 4 && Pt(
      e,
      fe,
      Tn,
      !1
    )), lt(e));
  }
  function Yh(e, n, t) {
    if ((we & 6) !== 0) throw Error(u(327));
    var a = !t && (n & 127) === 0 && (n & e.expiredLanes) === 0 || Ni(e, n), i = a ? k1(e, n) : wc(e, n, !0), o = a;
    do {
      if (i === 0) {
        ui && !a && Pt(e, n, 0, !1);
        break;
      } else {
        if (t = e.current.alternate, o && !y1(t)) {
          i = wc(e, n, !1), o = !1;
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
              var f = e;
              i = cs;
              var g = f.current.memoizedState.isDehydrated;
              if (g && (mi(f, c).flags |= 256), c = wc(
                f,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (vc && !g) {
                  f.errorRecoveryDisabledLanes |= o, Ca |= o, i = 4;
                  break e;
                }
                o = yn, yn = i, o !== null && (yn === null ? yn = o : yn.push.apply(
                  yn,
                  o
                ));
              }
              i = c;
            }
            if (o = !1, i !== 2) continue;
          }
        }
        if (i === 1) {
          mi(e, 0), Pt(e, n, 0, !0);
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
              Pt(
                a,
                n,
                Tn,
                !Vt
              );
              break e;
            case 2:
              yn = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(u(329));
          }
          if ((n & 62914560) === n && (i = Lo + 300 - xn(), 10 < i)) {
            if (Pt(
              a,
              n,
              Tn,
              !Vt
            ), Us(a, 0, !0) !== 0) break e;
            rt = n, a.timeoutHandle = Yc(
              Qh.bind(
                null,
                a,
                t,
                yn,
                Ho,
                yc,
                n,
                Tn,
                Ca,
                di,
                Vt,
                o,
                "Throttled",
                -0,
                0
              ),
              i
            );
            break e;
          }
          Qh(
            a,
            t,
            yn,
            Ho,
            yc,
            n,
            Tn,
            Ca,
            di,
            Vt,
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
  function Qh(e, n, t, a, i, o, c, f, g, C, N, _, j, T) {
    e.timeoutHandle = -1;
    var q = n.subtreeFlags, K = (o & 335544064) === o;
    if (_ = null, (K || q & 8192 || (q & 16785408) === 16785408) && (_ = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Fn
    }, An = null, Mh(
      n,
      o,
      _
    ), K && (q = _, K = e.containerInfo, K = (K.nodeType === 9 ? K : K.ownerDocument).__reactViewTransition, K != null && (q.count++, q.waitingForViewTransition = !0, q = ys.bind(q), K.finished.then(q, q))), q = (o & 62914560) === o ? Lo - xn() : (o & 4194048) === o ? Lh - xn() : 0, q = ww(
      _,
      q
    ), q !== null)) {
      rt = o, e.cancelPendingCommit = q(
        Jh.bind(
          null,
          e,
          n,
          o,
          t,
          a,
          i,
          c,
          f,
          g,
          C,
          N,
          _,
          null,
          j,
          T
        )
      ), Pt(e, o, c, !C);
      return;
    }
    Jh(
      e,
      n,
      o,
      t,
      a,
      i,
      c,
      f,
      g,
      C,
      N,
      _
    );
  }
  function y1(e) {
    for (var n = e; ; ) {
      var t = n.tag;
      if ((t === 0 || t === 11 || t === 15) && n.flags & 16384 && (t = n.updateQueue, t !== null && (t = t.stores, t !== null)))
        for (var a = 0; a < t.length; a++) {
          var i = t[a], o = i.getSnapshot;
          i = i.value;
          try {
            if (!zn(o(), i)) return !1;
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
  function Pt(e, n, t, a) {
    n = Uu(e, n), n &= ~Bo, n &= ~Ca, e.suspendedLanes |= n, e.pingedLanes &= ~n, a && (e.warmLanes |= n), a = e.expirationTimes;
    for (var i = n; 0 < i; ) {
      var o = 31 - Sn(i), c = 1 << o;
      a[o] = -1, i &= ~c;
    }
    t !== 0 && Lu(e, t, n);
  }
  function Qo() {
    return (we & 6) === 0 ? (ds(0), !1) : !0;
  }
  function xc() {
    if (le !== null) {
      if (ze === 0)
        var e = le.return;
      else
        e = le, yt = pa = null, Tl(e), ti = null, Pi = 0, e = le;
      for (; e !== null; )
        dh(e.alternate, e), e = e.return;
      le = null;
    }
  }
  function mi(e, n) {
    var t = e.timeoutHandle;
    return t !== -1 && (e.timeoutHandle = -1, Q1(t)), t = e.cancelPendingCommit, t !== null && (e.cancelPendingCommit = null, t()), rt = 0, xc(), Ne = e, le = t = mt(e.current, null), fe = n, ze = 0, Rn = null, Vt = !1, ui = Ni(e, n), vc = !1, di = Tn = Bo = Ca = Zt = Le = 0, yn = cs = null, yc = !1, jt = Uu(e, n), Xs(), t;
  }
  function Gh(e, n) {
    te = null, Z.H = xo, n === ni || n === oo ? (n = Xd(), ze = 3) : n === ml ? (n = Xd(), ze = 4) : ze = n === Kl ? 8 : n !== null && typeof n == "object" && typeof n.then == "function" ? 6 : 1, Rn = n, le === null && (Le = 1, wo(
      e,
      Mn(n, e.current)
    ));
  }
  function Kh() {
    var e = tn.current;
    return e === null ? !0 : (fe & 4194048) === fe ? ln === null : (fe & 62914560) === fe || (fe & 536870912) !== 0 ? e === ln : !1;
  }
  function Vh() {
    var e = Z.H;
    return Z.H = xo, e === null ? xo : e;
  }
  function Zh() {
    var e = Z.A;
    return Z.A = m1, e;
  }
  function Go() {
    Le = 4, Vt || (fe & 4194048) !== fe && tn.current !== null || (ui = !0), (Zt & 134217727) === 0 && (Ca & 134217727) === 0 || Ne === null || Pt(
      Ne,
      fe,
      Tn,
      !1
    );
  }
  function wc(e, n, t) {
    var a = we;
    we |= 2;
    var i = Vh(), o = Zh();
    (Ne !== e || fe !== n) && (Ho = null, mi(e, n)), n = !1;
    var c = Le;
    e: do
      try {
        if (ze !== 0 && le !== null) {
          var f = le, g = Rn;
          switch (ze) {
            case 8:
              xc(), c = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              tn.current === null && (n = !0);
              var C = ze;
              if (ze = 0, Rn = null, vi(e, f, g, C), t && ui) {
                c = 0;
                break e;
              }
              break;
            default:
              C = ze, ze = 0, Rn = null, vi(e, f, g, C);
          }
        }
        b1(), c = Le;
        break;
      } catch (N) {
        Gh(e, N);
      }
    while (!0);
    return n && e.shellSuspendCounter++, yt = pa = null, we = a, Z.H = i, Z.A = o, le === null && (Ne = null, fe = 0, Xs()), c;
  }
  function b1() {
    for (; le !== null; ) $h(le);
  }
  function k1(e, n) {
    var t = we;
    we |= 2;
    var a = Vh(), i = Zh();
    Ne !== e || fe !== n ? (Ho = null, qo = xn() + 500, mi(e, n)) : ui = Ni(
      e,
      n
    );
    e: do
      try {
        if (ze !== 0 && le !== null) {
          n = le;
          var o = Rn;
          n: switch (ze) {
            case 1:
              ze = 0, Rn = null, vi(e, n, o, 1);
              break;
            case 2:
            case 9:
              if ($d(o)) {
                ze = 0, Rn = null, Ph(n);
                break;
              }
              n = function() {
                ze !== 2 && ze !== 9 || Ne !== e || (ze = 7), lt(e);
              }, o.then(n, n);
              break e;
            case 3:
              ze = 7;
              break e;
            case 4:
              ze = 5;
              break e;
            case 7:
              $d(o) ? (ze = 0, Rn = null, Ph(n)) : (ze = 0, Rn = null, vi(e, n, o, 7));
              break;
            case 5:
              var c = null;
              switch (le.tag) {
                case 26:
                  c = le.memoizedState;
                case 5:
                case 27:
                  var f = le;
                  if (c ? qp(c) : f.stateNode.complete) {
                    ze = 0, Rn = null;
                    var g = f.sibling;
                    if (g !== null) le = g;
                    else {
                      var C = f.return;
                      C !== null ? (le = C, Ko(C)) : le = null;
                    }
                    break n;
                  }
              }
              ze = 0, Rn = null, vi(e, n, o, 5);
              break;
            case 6:
              ze = 0, Rn = null, vi(e, n, o, 6);
              break;
            case 8:
              xc(), Le = 6;
              break e;
            default:
              throw Error(u(462));
          }
        }
        x1();
        break;
      } catch (N) {
        Gh(e, N);
      }
    while (!0);
    return yt = pa = null, Z.H = a, Z.A = i, we = t, le !== null ? 0 : (Ne = null, fe = 0, Xs(), Le);
  }
  function x1() {
    for (; le !== null && !L0(); )
      $h(le);
  }
  function $h(e) {
    var n = ch(e.alternate, e, jt);
    e.memoizedProps = e.pendingProps, n === null ? Ko(e) : le = n;
  }
  function Ph(e) {
    var n = e, t = n.alternate;
    switch (n.tag) {
      case 15:
      case 0:
        n = th(
          t,
          n,
          n.pendingProps,
          n.type,
          void 0,
          fe
        );
        break;
      case 11:
        n = th(
          t,
          n,
          n.pendingProps,
          n.type.render,
          n.ref,
          fe
        );
        break;
      case 5:
        Tl(n);
        var a = n;
        a === Je && (oe ? (no(a), a.tag === 5 && a.stateNode != null && (_e = a.stateNode)) : (no(a), oe = !0));
      default:
        dh(t, n), n = le = Ud(n, jt), n = ch(t, n, jt);
    }
    e.memoizedProps = e.pendingProps, n === null ? Ko(e) : le = n;
  }
  function vi(e, n, t, a) {
    yt = pa = null, Tl(n), ti = null, Pi = 0;
    var i = n.return;
    try {
      if (l1(
        e,
        i,
        n,
        t,
        fe
      )) {
        Le = 1, wo(
          e,
          Mn(t, e.current)
        ), le = null;
        return;
      }
    } catch (o) {
      if (i !== null) throw le = i, o;
      Le = 1, wo(
        e,
        Mn(t, e.current)
      ), le = null;
      return;
    }
    n.flags & 32768 ? (oe || a === 1 ? e = !0 : ui || (fe & 536870912) !== 0 ? e = !1 : (Vt = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = tn.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Xh(n, e)) : Ko(n);
  }
  function Ko(e) {
    var n = e;
    do {
      if ((n.flags & 32768) !== 0) {
        Xh(
          n,
          Vt
        );
        return;
      }
      e = n.return;
      var t = f1(
        n.alternate,
        n,
        jt
      );
      if (t !== null) {
        le = t;
        return;
      }
      if (n = n.sibling, n !== null) {
        le = n;
        return;
      }
      le = n = e;
    } while (n !== null);
    Le === 0 && (Le = 5);
  }
  function Xh(e, n) {
    do {
      var t = h1(e.alternate, e);
      if (t !== null) {
        t.flags &= 32767, le = t;
        return;
      }
      if (t = e.return, t !== null && (t.flags |= 32768, t.subtreeFlags = 0, t.deletions = null), !n && (e = e.sibling, e !== null)) {
        le = e;
        return;
      }
      le = e = t;
    } while (e !== null);
    Le = 6, le = null;
  }
  function Jh(e, n, t, a, i, o, c, f, g, C, N, _) {
    e.cancelPendingCommit = null;
    do
      Vo();
    while (Ue !== 0);
    if ((we & 6) !== 0) throw Error(u(327));
    if (n !== null) {
      if (n === e.current) throw Error(u(177));
      e === Ne && (le = Ne = null, fe = 0), Aa = n, $n = e, rt = t, kc = i, qh = a, w1(
        e,
        n,
        t,
        c,
        f,
        g,
        _
      );
    }
  }
  function w1(e, n, t, a, i, o, c) {
    var f = n.lanes | n.childLanes;
    if (bc = f, f |= al, P0(
      e,
      t,
      f,
      a,
      i,
      o
    ), hi = null, (t & 335544064) === t ? (pi = Jx(e), a = 10262) : (pi = null, a = 10256), (n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, R1(_s, function() {
      return Cc(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), No = !1, a = (n.flags & 13878) !== 0, (n.subtreeFlags & 13878) !== 0 || a) {
      a = Z.T, Z.T = null, i = ee.p, ee.p = 2, o = we, we |= 4;
      try {
        p1(e, n, t);
      } finally {
        we = o, ee.p = i, Z.T = a;
      }
    }
    Ue = 1, No ? fi = P1(
      c,
      e.containerInfo,
      pi,
      Sc,
      jc,
      j1,
      zc,
      Cc,
      S1
    ) : (Sc(), jc(), zc());
  }
  function S1(e) {
    if (Ue !== 0) {
      var n = $n.onRecoverableError;
      n(e, { componentStack: null });
    }
  }
  function j1() {
    Ue === 3 && (Ue = 0, _h(Aa, $n), Ue = 4);
  }
  function Sc() {
    if (Ue === 1) {
      Ue = 0;
      var e = $n, n = Aa, t = rt, a = (n.flags & 13878) !== 0;
      if ((n.subtreeFlags & 13878) !== 0 || a) {
        a = Z.T, Z.T = null;
        var i = ee.p;
        ee.p = 2;
        var o = we;
        we |= 4;
        try {
          os = Do = !1, Nh(n, e, t), t = Lc;
          var c = Cd(e.containerInfo), f = t.focusedElem, g = t.selectionRange;
          if (c !== f && f && f.ownerDocument && zd(
            f.ownerDocument.documentElement,
            f
          )) {
            if (g !== null && Fr(f)) {
              var C = g.start, N = g.end;
              if (N === void 0 && (N = C), "selectionStart" in f)
                f.selectionStart = C, f.selectionEnd = Math.min(
                  N,
                  f.value.length
                );
              else {
                var _ = f.ownerDocument || document, j = _ && _.defaultView || window;
                if (j.getSelection) {
                  var T = j.getSelection(), q = f.textContent.length, K = Math.min(g.start, q), ae = g.end === void 0 ? K : Math.min(g.end, q);
                  !T.extend && K > ae && (c = ae, ae = K, K = c);
                  var z = jd(
                    f,
                    K
                  ), y = jd(
                    f,
                    ae
                  );
                  if (z && y && (T.rangeCount !== 1 || T.anchorNode !== z.node || T.anchorOffset !== z.offset || T.focusNode !== y.node || T.focusOffset !== y.offset)) {
                    var A = _.createRange();
                    A.setStart(z.node, z.offset), T.removeAllRanges(), K > ae ? (T.addRange(A), T.extend(y.node, y.offset)) : (A.setEnd(y.node, y.offset), T.addRange(A));
                  }
                }
              }
            }
            for (_ = [], T = f; T = T.parentNode; )
              T.nodeType === 1 && _.push({
                element: T,
                left: T.scrollLeft,
                top: T.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < _.length; f++) {
              var E = _[f];
              E.element.scrollLeft = E.left, E.element.scrollTop = E.top;
            }
          }
          zi = !!Bc, Lc = Bc = null;
        } finally {
          we = o, ee.p = i, Z.T = a;
        }
      }
      e.current = n, Ue = 2;
    }
  }
  function jc() {
    if (Ue === 2) {
      Ue = 0;
      var e = $n, n = Aa, t = (n.flags & 8772) !== 0;
      if ((n.subtreeFlags & 8772) !== 0 || t) {
        t = Z.T, Z.T = null;
        var a = ee.p;
        ee.p = 2;
        var i = we;
        we |= 4;
        try {
          jh(e, n.alternate, n);
        } finally {
          we = i, ee.p = a, Z.T = t;
        }
      }
      Ue = 3;
    }
  }
  function zc() {
    if (Ue === 4 || Ue === 3) {
      Ue = 0;
      var e = fi;
      fi = null, q0();
      var n = $n, t = Aa, a = rt, i = qh, o = (a & 335544064) === a ? 10262 : 10256;
      if ((t.subtreeFlags & o) !== 0 || (t.flags & o) !== 0 ? Ue = 5 : (Ue = 0, Aa = $n = null, Ih(n, n.pendingLanes)), o = n.pendingLanes, o === 0 && ($t = null), Mr(a), t = t.stateNode, wn && typeof wn.onCommitFiberRoot == "function")
        try {
          wn.onCommitFiberRoot(
            Ti,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (i !== null) {
        t = Z.T, o = ee.p, ee.p = 2, Z.T = null;
        try {
          for (var c = n.onRecoverableError, f = 0; f < i.length; f++) {
            var g = i[f];
            c(g.value, {
              componentStack: g.stack
            });
          }
        } finally {
          Z.T = t, ee.p = o;
        }
      }
      if (i = hi, c = pi, pi = null, i !== null && (hi = null, c === null && (c = []), e !== null))
        for (g = 0; g < i.length; g++)
          t = (0, i[g])(
            c
          ), t !== void 0 && e.finished.finally(t);
      (rt & 3) !== 0 && Vo(), lt(n), o = n.pendingLanes, (a & 261930) !== 0 && (o & 42) !== 0 ? n === Yo ? us++ : (us = 0, Yo = n) : (us = 0, Yo = null), ds(0);
    }
  }
  function Ih(e, n) {
    (e.pooledCacheLanes &= n) === 0 && (n = e.pooledCache, n != null && (e.pooledCache = null, Vi(n)));
  }
  function Vo() {
    return fi !== null && (fi.skipTransition(), fi = null), Sc(), jc(), zc(), Cc();
  }
  function Cc() {
    if (Ue !== 5) return !1;
    var e = $n, n = bc;
    bc = 0;
    var t = Mr(rt), a = Z.T, i = ee.p;
    try {
      ee.p = 32 > t ? 32 : t, Z.T = null, t = kc, kc = null;
      var o = $n, c = rt;
      if (Ue = 0, Aa = $n = null, rt = 0, (we & 6) !== 0) throw Error(u(331));
      var f = we;
      if (we |= 4, Uh(o.current), Dh(
        o,
        o.current,
        c,
        t
      ), we = f, ds(0, !1), wn && typeof wn.onPostCommitFiberRoot == "function")
        try {
          wn.onPostCommitFiberRoot(Ti, o);
        } catch {
        }
      return !0;
    } finally {
      ee.p = i, Z.T = a, Ih(e, n);
    }
  }
  function Fh(e, n, t) {
    n = Mn(t, n), n = Gl(e.stateNode, n, 2), e = qt(e, n, 2), e !== null && (Ei(e, 2), lt(e));
  }
  function Ce(e, n, t) {
    if (e.tag === 3)
      Fh(e, e, t);
    else
      for (; n !== null; ) {
        if (n.tag === 3) {
          Fh(
            n,
            e,
            t
          );
          break;
        } else if (n.tag === 1) {
          var a = n.stateNode;
          if (typeof n.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && ($t === null || !$t.has(a))) {
            e = Mn(t, e), t = Pf(2), a = qt(n, t, 2), a !== null && (Xf(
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
  function Ac(e, n, t) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new v1();
      var i = /* @__PURE__ */ new Set();
      a.set(n, i);
    } else
      i = a.get(n), i === void 0 && (i = /* @__PURE__ */ new Set(), a.set(n, i));
    i.has(t) || (vc = !0, i.add(t), e = z1.bind(null, e, n, t), n.then(e, e));
  }
  function z1(e, n, t) {
    var a = e.pingCache;
    a !== null && a.delete(n), e.pingedLanes |= e.suspendedLanes & t, e.warmLanes &= ~t, Ne === e && (fe & t) === t && ((Le === 4 || Le === 3 && (fe & 62914560) === fe && 300 > xn() - Lo) && (we & 2) === 0 ? mi(e, 0) : Bo |= t, di === fe && (di = 0)), lt(e);
  }
  function Wh(e, n) {
    n === 0 && (n = Bu()), e = da(e, n), e !== null && (Ei(e, n), lt(e));
  }
  function C1(e) {
    var n = e.memoizedState, t = 0;
    n !== null && (t = n.retryLane), Wh(e, t);
  }
  function A1(e, n) {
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
    a !== null && a.delete(n), Wh(e, t);
  }
  function R1(e, n) {
    return Nr(e, n);
  }
  var yi = null, bi = null, Rc = !1, Zo = !1, Tc = !1, Xt = 0;
  function lt(e) {
    e !== bi && e.next === null && (bi === null ? yi = bi = e : bi = bi.next = e), Zo = !0, Rc || (Rc = !0, N1());
  }
  function ds(e, n) {
    if (!Tc && Zo) {
      Tc = !0;
      do
        for (var t = !1, a = yi; a !== null; ) {
          if (e !== 0) {
            var i = a.pendingLanes;
            if (i === 0) var o = 0;
            else {
              var c = a.suspendedLanes, f = a.pingedLanes;
              o = (1 << 31 - Sn(42 | e) + 1) - 1, o &= i & ~(c & ~f), o = o & 201326741 ? o & 201326741 | 1 : o ? o | 2 : 0;
            }
            o !== 0 && (t = !0, ap(a, o));
          } else
            o = fe, o = Us(
              a,
              a === Ne ? o : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (o & 3) === 0 || Ni(a, o) || (t = !0, ap(a, o));
          a = a.next;
        }
      while (t);
      Tc = !1;
    }
  }
  function T1() {
    ep();
  }
  function ep() {
    Zo = Rc = !1;
    var e = 0;
    Xt !== 0 && Y1() && (e = Xt);
    for (var n = xn(), t = null, a = yi; a !== null; ) {
      var i = a.next, o = np(a, n);
      o === 0 ? (a.next = null, t === null ? yi = i : t.next = i, i === null && (bi = t)) : (t = a, (e !== 0 || (o & 3) !== 0) && (Zo = !0)), a = i;
    }
    Ue !== 0 && Ue !== 5 || ds(e), Xt !== 0 && (Xt = 0);
  }
  function np(e, n) {
    for (var t = e.suspendedLanes, a = e.pingedLanes, i = e.expirationTimes, o = e.pendingLanes & -62914561; 0 < o; ) {
      var c = 31 - Sn(o), f = 1 << c, g = i[c];
      g === -1 ? ((f & t) === 0 || (f & a) !== 0) && (i[c] = $0(f, n)) : g <= n && (e.expiredLanes |= f), o &= ~f;
    }
    if (n = Ne, t = fe, t = Us(
      e,
      e === n ? t : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, t === 0 || e === n && (ze === 2 || ze === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && Er(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((t & 3) === 0 || Ni(e, t)) {
      if (n = t & -t, n === e.callbackPriority) return n;
      switch (a !== null && Er(a), Mr(t)) {
        case 2:
        case 8:
          t = Mu;
          break;
        case 32:
          t = _s;
          break;
        case 268435456:
          t = Ou;
          break;
        default:
          t = _s;
      }
      return a = tp.bind(null, e), t = Nr(t, a), e.callbackPriority = n, e.callbackNode = t, n;
    }
    return a !== null && a !== null && Er(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function tp(e, n) {
    if (Ue !== 0 && Ue !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var t = e.callbackNode;
    if (Vo() && e.callbackNode !== t)
      return null;
    var a = fe;
    return a = Us(
      e,
      e === Ne ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (Yh(e, a, n), np(e, xn()), e.callbackNode != null && e.callbackNode === t ? tp.bind(null, e) : null);
  }
  function ap(e, n) {
    if (Vo()) return null;
    Yh(e, n, !0);
  }
  function N1() {
    G1(function() {
      (we & 6) !== 0 ? Nr(
        Du,
        T1
      ) : ep();
    });
  }
  function Nc() {
    if (Xt === 0) {
      var e = va;
      e === 0 && (e = Ds, Ds <<= 1, (Ds & 261888) === 0 && (Ds = 256)), Xt = e;
    }
    return Xt;
  }
  function ip(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Ys(e);
  }
  function E1(e, n, t, a, i) {
    if (n === "submit" && t && t.stateNode === i) {
      var o = ip(
        (i[pn] || null).action
      ), c = a.submitter;
      c && (n = (n = c[pn] || null) ? ip(n.formAction) : c.getAttribute("formAction"), n !== null && (o = n, c = null));
      var f = new Vs(
        "action",
        "action",
        null,
        a,
        i
      );
      e.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Xt !== 0) {
                  var g = new FormData(i, c);
                  Ll(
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
                typeof o == "function" && (f.preventDefault(), g = new FormData(i, c), Ll(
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
  for (var Ec = 0; Ec < tl.length; Ec++) {
    var _c = tl[Ec], _1 = _c.toLowerCase(), D1 = _c[0].toUpperCase() + _c.slice(1);
    Gn(
      _1,
      "on" + D1
    );
  }
  Gn(Td, "onAnimationEnd"), Gn(Nd, "onAnimationIteration"), Gn(Ed, "onAnimationStart"), Gn("dblclick", "onDoubleClick"), Gn("focusin", "onFocus"), Gn("focusout", "onBlur"), Gn(Qx, "onTransitionRun"), Gn(Gx, "onTransitionStart"), Gn(Kx, "onTransitionCancel"), Gn(_d, "onTransitionEnd"), Ya("onMouseEnter", ["mouseout", "mouseover"]), Ya("onMouseLeave", ["mouseout", "mouseover"]), Ya("onPointerEnter", ["pointerout", "pointerover"]), Ya("onPointerLeave", ["pointerout", "pointerover"]), la(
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
  var fs = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), M1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fs)
  );
  function sp(e, n) {
    n = (n & 4) !== 0;
    for (var t = 0; t < e.length; t++) {
      var a = e[t], i = a.event;
      a = a.listeners;
      e: {
        var o = void 0;
        if (n)
          for (var c = a.length - 1; 0 <= c; c--) {
            var f = a[c], g = f.instance, C = f.currentTarget;
            if (f = f.listener, g !== o && i.isPropagationStopped())
              break e;
            o = f, i.currentTarget = C;
            try {
              o(i);
            } catch (N) {
              Ps(N);
            }
            i.currentTarget = null, o = g;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (f = a[c], g = f.instance, C = f.currentTarget, f = f.listener, g !== o && i.isPropagationStopped())
              break e;
            o = f, i.currentTarget = C;
            try {
              o(i);
            } catch (N) {
              Ps(N);
            }
            i.currentTarget = null, o = g;
          }
      }
    }
  }
  function ce(e, n) {
    var t = n[Gu];
    t === void 0 && (t = n[Gu] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    t.has(a) || (op(n, e, 2, !1), t.add(a));
  }
  function Dc(e, n, t) {
    var a = 0;
    n && (a |= 4), op(
      t,
      e,
      a,
      n
    );
  }
  var $o = "_reactListening" + Math.random().toString(36).slice(2);
  function Mc(e) {
    if (!e[$o]) {
      e[$o] = !0, Zu.forEach(function(t) {
        t !== "selectionchange" && (M1.has(t) || Dc(t, !1, e), Dc(t, !0, e));
      });
      var n = e.nodeType === 9 ? e : e.ownerDocument;
      n === null || n[$o] || (n[$o] = !0, Dc("selectionchange", !1, n));
    }
  }
  function op(e, n, t, a) {
    switch (Xp(n)) {
      case 2:
        var i = Cw;
        break;
      case 8:
        i = Aw;
        break;
      default:
        i = eu;
    }
    t = i.bind(
      null,
      n,
      t,
      e
    ), i = void 0, !Qr || n !== "touchstart" && n !== "touchmove" && n !== "wheel" || (i = !0), a ? i !== void 0 ? e.addEventListener(n, t, {
      capture: !0,
      passive: i
    }) : e.addEventListener(n, t, !0) : i !== void 0 ? e.addEventListener(n, t, {
      passive: i
    }) : e.addEventListener(n, t, !1);
  }
  function Oc(e, n, t, a, i) {
    var o = a;
    if ((n & 1) === 0 && (n & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var f = a.stateNode.containerInfo;
          if (f === i) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var g = c.tag;
              if ((g === 3 || g === 4) && c.stateNode.containerInfo === i)
                return;
              c = c.return;
            }
          for (; f !== null; ) {
            if (c = ra(f), c === null) return;
            if (g = c.tag, g === 5 || g === 6 || g === 26 || g === 27) {
              a = o = c;
              continue e;
            }
            f = f.parentNode;
          }
        }
        a = a.return;
      }
    sd(function() {
      var C = o, N = Hr(t), _ = [];
      e: {
        var j = Dd.get(e);
        if (j !== void 0) {
          var T = Vs, q = e;
          switch (e) {
            case "keypress":
              if (Gs(t) === 0) break e;
            case "keydown":
            case "keyup":
              T = yx;
              break;
            case "focusin":
              q = "focus", T = Zr;
              break;
            case "focusout":
              q = "blur", T = Zr;
              break;
            case "beforeblur":
            case "afterblur":
              T = Zr;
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
              T = ld;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              T = ox;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              T = Sx;
              break;
            case Td:
            case Nd:
            case Ed:
              T = cx;
              break;
            case _d:
              T = zx;
              break;
            case "scroll":
            case "scrollend":
              T = ix;
              break;
            case "wheel":
              T = Ax;
              break;
            case "copy":
            case "cut":
            case "paste":
              T = dx;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              T = ud;
              break;
            case "submit":
              T = xx;
              break;
            case "toggle":
            case "beforetoggle":
              T = Tx;
          }
          var K = (n & 4) !== 0, ae = !K && (e === "scroll" || e === "scrollend"), z = K ? j !== null ? j + "Capture" : null : j;
          K = [];
          for (var y = C, A; y !== null; ) {
            var E = y;
            if (A = E.stateNode, E = E.tag, E !== 5 && E !== 26 && E !== 27 || A === null || z === null || (E = Mi(y, z), E != null && K.push(
              hs(y, E, A)
            )), ae) break;
            y = y.return;
          }
          0 < K.length && (j = new T(
            j,
            q,
            null,
            t,
            N
          ), _.push({ event: j, listeners: K }));
        }
      }
      if ((n & 7) === 0) {
        e: {
          if (T = e === "mouseover" || e === "pointerover", j = e === "mouseout" || e === "pointerout", T && t !== qr && (q = t.relatedTarget || t.fromElement) && (ra(q) || q[La]))
            break e;
          (j || T) && (q = N.window === N ? N : (T = N.ownerDocument) ? T.defaultView || T.parentWindow : window, j ? (T = t.relatedTarget || t.toElement, j = C, T = T ? ra(T) : null, T !== null && (ae = m(T), K = T.tag, T !== ae || K !== 5 && K !== 27 && K !== 6) && (T = null)) : (j = null, T = C), j !== T && (K = ld, E = "onMouseLeave", z = "onMouseEnter", y = "mouse", (e === "pointerout" || e === "pointerover") && (K = ud, E = "onPointerLeave", z = "onPointerEnter", y = "pointer"), ae = j == null ? q : Di(j), A = T == null ? q : Di(T), q = new K(
            E,
            y + "leave",
            j,
            t,
            N
          ), q.target = ae, q.relatedTarget = A, E = null, ra(N) === C && (K = new K(
            z,
            y + "enter",
            T,
            t,
            N
          ), K.target = A, K.relatedTarget = ae, E = K), ae = E, K = j && T ? Te(
            j,
            T,
            O1
          ) : null, j !== null && rp(
            _,
            q,
            j,
            K,
            !1
          ), T !== null && ae !== null && rp(
            _,
            ae,
            T,
            K,
            !0
          )));
        }
        e: {
          if (j = C ? Di(C) : window, T = j.nodeName && j.nodeName.toLowerCase(), T === "select" || T === "input" && j.type === "file")
            var Q = yd;
          else if (md(j))
            if (bd)
              Q = qx;
            else {
              Q = Bx;
              var he = Ux;
            }
          else
            T = j.nodeName, !T || T.toLowerCase() !== "input" || j.type !== "checkbox" && j.type !== "radio" ? C && Lr(C.elementType) && (Q = yd) : Q = Lx;
          if (Q && (Q = Q(e, C))) {
            vd(
              _,
              Q,
              t,
              N
            );
            break e;
          }
          he && he(e, j, C);
        }
        switch (he = C ? Di(C) : window, e) {
          case "focusin":
            (md(he) || he.contentEditable === "true") && ($a = he, Wr = C, Qi = null);
            break;
          case "focusout":
            Qi = Wr = $a = null;
            break;
          case "mousedown":
            el = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            el = !1, Ad(_, t, N);
            break;
          case "selectionchange":
            if (Yx) break;
          case "keydown":
          case "keyup":
            Ad(_, t, N);
        }
        var P;
        if (Pr)
          e: {
            switch (e) {
              case "compositionstart":
                var W = "onCompositionStart";
                break e;
              case "compositionend":
                W = "onCompositionEnd";
                break e;
              case "compositionupdate":
                W = "onCompositionUpdate";
                break e;
            }
            W = void 0;
          }
        else
          Za ? pd(e, t) && (W = "onCompositionEnd") : e === "keydown" && t.keyCode === 229 && (W = "onCompositionStart");
        W && (dd && t.locale !== "ko" && (Za || W !== "onCompositionStart" ? W === "onCompositionEnd" && Za && (P = od()) : (Nt = N, Gr = "value" in Nt ? Nt.value : Nt.textContent, Za = !0)), he = Po(C, W), 0 < he.length && (W = new cd(
          W,
          e,
          null,
          t,
          N
        ), _.push({ event: W, listeners: he }), P ? W.data = P : (P = gd(t), P !== null && (W.data = P)))), (P = Ex ? _x(e, t) : Dx(e, t)) && (W = Po(C, "onBeforeInput"), 0 < W.length && (he = new cd(
          "onBeforeInput",
          "beforeinput",
          null,
          t,
          N
        ), _.push({
          event: he,
          listeners: W
        }), he.data = P)), E1(
          _,
          e,
          C,
          t,
          N
        );
      }
      sp(_, n);
    });
  }
  function hs(e, n, t) {
    return {
      instance: e,
      listener: n,
      currentTarget: t
    };
  }
  function Po(e, n) {
    for (var t = n + "Capture", a = []; e !== null; ) {
      var i = e, o = i.stateNode;
      if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || o === null || (i = Mi(e, t), i != null && a.unshift(
        hs(e, i, o)
      ), i = Mi(e, n), i != null && a.push(
        hs(e, i, o)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function O1(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function rp(e, n, t, a, i) {
    for (var o = n._reactName, c = []; t !== null && t !== a; ) {
      var f = t, g = f.alternate, C = f.stateNode;
      if (f = f.tag, g !== null && g === a) break;
      f !== 5 && f !== 26 && f !== 27 || C === null || (g = C, i ? (C = Mi(t, o), C != null && c.unshift(
        hs(t, C, g)
      )) : i || (C = Mi(t, o), C != null && c.push(
        hs(t, C, g)
      ))), t = t.return;
    }
    c.length !== 0 && e.push({ event: n, listeners: c });
  }
  var U1 = /\r\n?/g, B1 = /\u0000|\uFFFD/g;
  function lp(e) {
    return (typeof e == "string" ? e : "" + e).replace(U1, `
`).replace(B1, "");
  }
  function cp(e, n) {
    return n = lp(n), lp(e) === n;
  }
  function Ae(e, n, t, a, i, o) {
    switch (t) {
      case "children":
        if (typeof a == "string")
          n === "body" || n === "textarea" && a === "" || Ga(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          n !== "body" && Ga(e, "" + a);
        else return;
        break;
      case "className":
        Hs(e, "class", a);
        break;
      case "tabIndex":
        Hs(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Hs(e, t, a);
        break;
      case "style":
        ad(e, a, o);
        return;
      case "data":
        if (n !== "object") {
          Hs(e, "data", a);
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
        a = Ys(a), e.setAttribute(t, a);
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
          typeof o == "function" && (t === "formAction" ? (n !== "input" && Ae(e, n, "name", i.name, i, null), Ae(
            e,
            n,
            "formEncType",
            i.formEncType,
            i,
            null
          ), Ae(
            e,
            n,
            "formMethod",
            i.formMethod,
            i,
            null
          ), Ae(
            e,
            n,
            "formTarget",
            i.formTarget,
            i,
            null
          )) : (Ae(e, n, "encType", i.encType, i, null), Ae(e, n, "method", i.method, i, null), Ae(e, n, "target", i.target, i, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(t);
          break;
        }
        a = Ys(a), e.setAttribute(t, a);
        break;
      case "onClick":
        a != null && (e.onclick = Fn);
        return;
      case "onScroll":
        a != null && ce("scroll", e);
        return;
      case "onScrollEnd":
        a != null && ce("scrollend", e);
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
        t = Ys(a), e.setAttributeNS(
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
        ce("beforetoggle", e), ce("toggle", e), qs(e, "popover", a);
        break;
      case "xlinkActuate":
        ft(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        ft(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        ft(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        ft(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        ft(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        ft(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        ft(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        ft(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        ft(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        qs(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N")
          t = tx.get(t) || t, qs(e, t, a);
        else return;
    }
    be = !0;
  }
  function Uc(e, n, t, a, i, o) {
    switch (t) {
      case "style":
        ad(e, a, o);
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
        a != null && ce("scroll", e);
        return;
      case "onScrollEnd":
        a != null && ce("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = Fn);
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
        if (!$u.hasOwnProperty(t))
          e: {
            if (t[0] === "o" && t[1] === "n" && (i = t.endsWith("Capture"), o = t.slice(2, i ? t.length - 7 : void 0), n = e[pn] || null, n = n != null ? n[t] : null, typeof n == "function" && e.removeEventListener(o, n, i), typeof a == "function")) {
              typeof n != "function" && n !== null && (t in e ? e[t] = null : e.hasAttribute(t) && e.removeAttribute(t)), e.addEventListener(o, a, i);
              break e;
            }
            be = !0, t in e ? e[t] = a : a === !0 ? e.setAttribute(t, "") : qs(e, t, a);
          }
        return;
    }
    be = !0;
  }
  function on(e, n, t) {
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
        ce("error", e), ce("load", e);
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
                  Ae(e, n, o, c, t, null);
              }
          }
        i && Ae(e, n, "srcSet", t.srcSet, t, null), a && Ae(e, n, "src", t.src, t, null);
        return;
      case "input":
        ce("invalid", e);
        var f = o = c = i = null, g = null, C = null;
        for (a in t)
          if (t.hasOwnProperty(a)) {
            var N = t[a];
            if (N != null)
              switch (a) {
                case "name":
                  i = N;
                  break;
                case "type":
                  c = N;
                  break;
                case "checked":
                  g = N;
                  break;
                case "defaultChecked":
                  C = N;
                  break;
                case "value":
                  o = N;
                  break;
                case "defaultValue":
                  f = N;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (N != null)
                    throw Error(u(137, n));
                  break;
                default:
                  Ae(e, n, a, N, t, null);
              }
          }
        Wu(
          e,
          o,
          f,
          g,
          C,
          c,
          i,
          !1
        );
        return;
      case "select":
        ce("invalid", e), a = c = o = null;
        for (i in t)
          if (t.hasOwnProperty(i) && (f = t[i], f != null))
            switch (i) {
              case "value":
                o = f;
                break;
              case "defaultValue":
                c = f;
                break;
              case "multiple":
                a = f;
              default:
                Ae(e, n, i, f, t, null);
            }
        n = o, t = c, e.multiple = !!a, n != null ? Qa(e, !!a, n, !1) : t != null && Qa(e, !!a, t, !0);
        return;
      case "textarea":
        ce("invalid", e), o = i = a = null;
        for (c in t)
          if (t.hasOwnProperty(c) && (f = t[c], f != null))
            switch (c) {
              case "value":
                a = f;
                break;
              case "defaultValue":
                i = f;
                break;
              case "children":
                o = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(u(91));
                break;
              default:
                Ae(e, n, c, f, t, null);
            }
        nd(e, a, i, o);
        return;
      case "option":
        for (g in t)
          if (t.hasOwnProperty(g) && (a = t[g], a != null))
            switch (g) {
              case "selected":
                e.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Ae(e, n, g, a, t, null);
            }
        return;
      case "dialog":
        ce("beforetoggle", e), ce("toggle", e), ce("cancel", e), ce("close", e);
        break;
      case "iframe":
      case "object":
        ce("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < fs.length; a++)
          ce(fs[a], e);
        break;
      case "image":
        ce("error", e), ce("load", e);
        break;
      case "details":
        ce("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        ce("error", e), ce("load", e);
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
        for (C in t)
          if (t.hasOwnProperty(C) && (a = t[C], a != null))
            switch (C) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, n));
              default:
                Ae(e, n, C, a, t, null);
            }
        return;
      default:
        if (Lr(n)) {
          for (N in t)
            t.hasOwnProperty(N) && (a = t[N], a !== void 0 && Uc(
              e,
              n,
              N,
              a,
              t,
              void 0
            ));
          return;
        }
    }
    for (f in t)
      t.hasOwnProperty(f) && (a = t[f], a != null && Ae(e, n, f, a, t, null));
  }
  var L1 = {};
  function q1(e, n, t, a) {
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
        var i = null, o = null, c = null, f = null, g = null, C = null, N = null;
        for (T in t) {
          var _ = t[T];
          if (t.hasOwnProperty(T) && _ != null)
            switch (T) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                g = _;
              default:
                a.hasOwnProperty(T) || Ae(e, n, T, null, a, _);
            }
        }
        for (var j in a) {
          var T = a[j];
          if (_ = t[j], a.hasOwnProperty(j) && (T != null || _ != null))
            switch (j) {
              case "type":
                T !== _ && (be = !0), o = T;
                break;
              case "name":
                T !== _ && (be = !0), i = T;
                break;
              case "checked":
                T !== _ && (be = !0), C = T;
                break;
              case "defaultChecked":
                T !== _ && (be = !0), N = T;
                break;
              case "value":
                T !== _ && (be = !0), c = T;
                break;
              case "defaultValue":
                T !== _ && (be = !0), f = T;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (T != null)
                  throw Error(u(137, n));
                break;
              default:
                T !== _ && Ae(
                  e,
                  n,
                  j,
                  T,
                  a,
                  _
                );
            }
        }
        Ur(
          e,
          c,
          f,
          g,
          C,
          N,
          o,
          i
        );
        return;
      case "select":
        T = c = f = j = null;
        for (o in t)
          if (g = t[o], t.hasOwnProperty(o) && g != null)
            switch (o) {
              case "value":
                break;
              case "multiple":
                T = g;
              default:
                a.hasOwnProperty(o) || Ae(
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
                o !== g && (be = !0), f = o;
                break;
              case "multiple":
                o !== g && (be = !0), c = o;
              default:
                o !== g && Ae(
                  e,
                  n,
                  i,
                  o,
                  a,
                  g
                );
            }
        n = f, t = c, a = T, j != null ? Qa(e, !!t, j, !1) : !!a != !!t && (n != null ? Qa(e, !!t, n, !0) : Qa(e, !!t, t ? [] : "", !1));
        return;
      case "textarea":
        T = j = null;
        for (f in t)
          if (i = t[f], t.hasOwnProperty(f) && i != null && !a.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ae(e, n, f, null, a, i);
            }
        for (c in a)
          if (i = a[c], o = t[c], a.hasOwnProperty(c) && (i != null || o != null))
            switch (c) {
              case "value":
                i !== o && (be = !0), j = i;
                break;
              case "defaultValue":
                i !== o && (be = !0), T = i;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(u(91));
                break;
              default:
                i !== o && Ae(e, n, c, i, a, o);
            }
        ed(e, j, T);
        return;
      case "option":
        for (var q in t)
          if (j = t[q], t.hasOwnProperty(q) && j != null && !a.hasOwnProperty(q))
            switch (q) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ae(
                  e,
                  n,
                  q,
                  null,
                  a,
                  j
                );
            }
        for (g in a)
          if (j = a[g], T = t[g], a.hasOwnProperty(g) && j !== T && (j != null || T != null))
            switch (g) {
              case "selected":
                j !== T && (be = !0), e.selected = j && typeof j != "function" && typeof j != "symbol";
                break;
              default:
                Ae(
                  e,
                  n,
                  g,
                  j,
                  a,
                  T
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
        for (var K in t)
          j = t[K], t.hasOwnProperty(K) && j != null && !a.hasOwnProperty(K) && Ae(e, n, K, null, a, j);
        for (C in a)
          if (j = a[C], T = t[C], a.hasOwnProperty(C) && j !== T && (j != null || T != null))
            switch (C) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (j != null)
                  throw Error(u(137, n));
                break;
              default:
                Ae(
                  e,
                  n,
                  C,
                  j,
                  a,
                  T
                );
            }
        return;
      default:
        if (Lr(n)) {
          for (var ae in t)
            j = t[ae], t.hasOwnProperty(ae) && j !== void 0 && !a.hasOwnProperty(ae) && Uc(
              e,
              n,
              ae,
              void 0,
              a,
              j
            );
          for (N in a)
            j = a[N], T = t[N], !a.hasOwnProperty(N) || j === T || j === void 0 && T === void 0 || Uc(
              e,
              n,
              N,
              j,
              a,
              T
            );
          return;
        }
    }
    for (var z in t)
      j = t[z], t.hasOwnProperty(z) && j != null && !a.hasOwnProperty(z) && Ae(e, n, z, null, a, j);
    for (_ in a)
      j = a[_], T = t[_], !a.hasOwnProperty(_) || j === T || j == null && T == null || Ae(e, n, _, j, a, T);
  }
  function up(e) {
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
  function H1() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, n = 0, t = performance.getEntriesByType("resource"), a = 0; a < t.length; a++) {
        var i = t[a], o = i.transferSize, c = i.initiatorType, f = i.duration;
        if (o && f && up(c)) {
          for (c = 0, f = i.responseEnd, a += 1; a < t.length; a++) {
            var g = t[a], C = g.startTime;
            if (C > f) break;
            var N = g.transferSize, _ = g.initiatorType;
            N && up(_) && (g = g.responseEnd, c += N * (g < f ? 1 : (f - C) / (g - C)));
          }
          if (--a, n += 8 * (o + c) / (i.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return n / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Bc = null, Lc = null;
  function ps(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function dp(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function fp(e, n) {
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
  function hp(e, n, t, a) {
    return t = ps(
      t
    ).createElement(e), t[en] = a, t[pn] = n, on(t, e, n), Xe(t), t;
  }
  function qc(e, n) {
    return e === "textarea" || e === "noscript" || typeof n.children == "string" || typeof n.children == "number" || typeof n.children == "bigint" || typeof n.dangerouslySetInnerHTML == "object" && n.dangerouslySetInnerHTML !== null && n.dangerouslySetInnerHTML.__html != null;
  }
  var Hc = null;
  function Y1() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Hc ? !1 : (Hc = e, !0) : (Hc = null, !1);
  }
  var Yc = typeof setTimeout == "function" ? setTimeout : void 0, Q1 = typeof clearTimeout == "function" ? clearTimeout : void 0, pp = typeof Promise == "function" ? Promise : void 0, gp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Yc, G1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof pp < "u" ? function(e) {
    return pp.resolve(null).then(e).catch(K1);
  } : Yc;
  function K1(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Jt(e) {
    return e === "head";
  }
  function mp(e, n) {
    var t = n, a = 0;
    do {
      var i = t.nextSibling;
      if (e.removeChild(t), i && i.nodeType === 8)
        if (t = i.data, t === "/$" || t === "/&") {
          if (a === 0) {
            e.removeChild(i), Ci(n);
            return;
          }
          a--;
        } else if (t === "$" || t === "$?" || t === "$~" || t === "$!" || t === "&")
          a++;
        else if (t === "html")
          Xc(
            e.ownerDocument.documentElement
          );
        else if (t === "head") {
          t = e.ownerDocument.head, Xc(t);
          for (var o = t.firstChild; o; ) {
            var c = o.nextSibling, f = o.nodeName;
            o[_i] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && o.rel.toLowerCase() === "stylesheet" || t.removeChild(o), o = c;
          }
        } else
          t === "body" && Xc(e.ownerDocument.body);
      t = i;
    } while (t);
    Ci(n);
  }
  function vp(e, n) {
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
  function yp(e, n, t) {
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
  function bp(e, n) {
    e = e.style, n = n.style;
    var t = n != null ? n.hasOwnProperty("viewTransitionName") ? n.viewTransitionName : n.hasOwnProperty("view-transition-name") ? n["view-transition-name"] : null : null;
    e.viewTransitionName = t == null || typeof t == "boolean" ? "" : ("" + t).trim(), t = n != null ? n.hasOwnProperty("viewTransitionClass") ? n.viewTransitionClass : n.hasOwnProperty("view-transition-class") ? n["view-transition-class"] : null : null, e.viewTransitionClass = t == null || typeof t == "boolean" ? "" : ("" + t).trim(), e.display === "inline-block" && (n == null ? e.display = e.margin = "" : (t = n.display, e.display = t == null || typeof t == "boolean" ? "" : t, t = n.margin, t != null ? e.margin = t : (t = n.hasOwnProperty("marginTop") ? n.marginTop : n["margin-top"], e.marginTop = t == null || typeof t == "boolean" ? "" : t, n = n.hasOwnProperty("marginBottom") ? n.marginBottom : n["margin-bottom"], e.marginBottom = n == null || typeof n == "boolean" ? "" : n)));
  }
  function V1(e, n, t) {
    return t = t.ownerDocument.defaultView, {
      rect: e,
      abs: n.position === "absolute" || n.position === "fixed",
      clip: n.clipPath !== "none" || n.overflow !== "visible" || n.filter !== "none" || n.mask !== "none" || n.mask !== "none" || n.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= t.innerHeight && e.left <= t.innerWidth
    };
  }
  function Qc(e) {
    var n = e.getBoundingClientRect(), t = getComputedStyle(e);
    return V1(n, t, e);
  }
  function Z1(e) {
    return e.documentElement.clientHeight;
  }
  function $1(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function P1(e, n, t, a, i, o, c, f, g) {
    var C = n.nodeType === 9 ? n : n.ownerDocument;
    try {
      var N = C.startViewTransition({
        update: function() {
          var j = C.defaultView, T = j.navigation && j.navigation.transition, q = C.fonts.status;
          a();
          var K = [];
          if (q === "loaded" && (Z1(C), C.fonts.status === "loading" && K.push(C.fonts.ready)), q = K.length, e !== null)
            for (var ae = e.suspenseyImages, z = 0, y = 0; y < ae.length; y++) {
              var A = ae[y];
              if (!A.complete) {
                var E = A.getBoundingClientRect();
                if (0 < E.bottom && 0 < E.right && E.top < j.innerHeight && E.left < j.innerWidth) {
                  if (z += Hp(A), z > Io) {
                    K.length = q;
                    break;
                  }
                  A = new Promise(
                    $1.bind(A)
                  ), K.push(A);
                }
              }
            }
          if (0 < K.length)
            return j = Promise.race([
              Promise.all(K),
              new Promise(function(Q) {
                return setTimeout(Q, 500);
              })
            ]).then(i, i), (T ? Promise.allSettled([T.finished, j]) : j).then(o, o);
          if (i(), T)
            return T.finished.then(
              o,
              o
            );
          o();
        },
        types: t
      });
      C.__reactViewTransition = N;
      var _ = [];
      return N.ready.then(
        function() {
          for (var j = C.documentElement.getAnimations({
            subtree: !0
          }), T = 0; T < j.length; T++) {
            var q = j[T], K = q.effect, ae = K.pseudoElement;
            if (ae != null && ae.startsWith("::view-transition")) {
              _.push(q), q = K.getKeyframes();
              for (var z = ae = void 0, y = !0, A = 0; A < q.length; A++) {
                var E = q[A], Q = E.width;
                if (ae === void 0) ae = Q;
                else if (ae !== Q) {
                  y = !1;
                  break;
                }
                if (Q = E.height, z === void 0) z = Q;
                else if (z !== Q) {
                  y = !1;
                  break;
                }
                delete E.width, delete E.height, E.transform === "none" && delete E.transform;
              }
              y && ae !== void 0 && z !== void 0 && (K.setKeyframes(q), y = getComputedStyle(
                K.target,
                K.pseudoElement
              ), y.width !== ae || y.height !== z) && (y = q[0], y.width = ae, y.height = z, y = q[q.length - 1], y.width = ae, y.height = z, K.setKeyframes(q));
            }
          }
          c();
        },
        function(j) {
          C.__reactViewTransition === N && (C.__reactViewTransition = null);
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
      ), N.finished.finally(function() {
        for (var j = 0; j < _.length; j++)
          _[j].cancel();
        C.__reactViewTransition === N && (C.__reactViewTransition = null), f();
      }), N;
    } catch {
      return a(), i(), c(), null;
    }
  }
  function Ra(e, n) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + n + ")";
  }
  Ra.prototype.animate = function(e, n) {
    return n = typeof n == "number" ? { duration: n } : M({}, n), n.pseudoElement = this._selector, this._scope.animate(e, n);
  }, Ra.prototype.getAnimations = function() {
    for (var e = this._scope, n = this._selector, t = e.getAnimations({ subtree: !0 }), a = [], i = 0; i < t.length; i++) {
      var o = t[i].effect;
      o !== null && o.target === e && o.pseudoElement === n && a.push(t[i]);
    }
    return a;
  }, Ra.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function kp(e) {
    return {
      name: e,
      group: new Ra("group", e),
      imagePair: new Ra("image-pair", e),
      old: new Ra("old", e),
      new: new Ra("new", e)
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
      if (wp(o, e, n, t) === -1) {
        var c = this, f = n;
        t != null && typeof t != "boolean" && t.once === !0 && (f = function(g) {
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
          attachedListener: f,
          cleanup: i
        }), v(
          this._fragmentFiber.child,
          !1,
          X1,
          e,
          f,
          a
        );
      }
      this._eventListeners = o;
    }
  };
  function X1(e, n, t, a) {
    return J(e).addEventListener(
      n,
      t,
      a
    ), !1;
  }
  En.prototype.removeEventListener = function(e, n, t) {
    var a = this._eventListeners;
    if (a !== null && (n = wp(
      a,
      e,
      n,
      t
    ), n !== -1)) {
      var i = a[n];
      t = i.attachedListener;
      var o = i.cleanup;
      i = ki(i.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        J1,
        e,
        t,
        i
      ), a.splice(n, 1), o !== null && o();
    }
  };
  function J1(e, n, t, a) {
    return J(e).removeEventListener(
      n,
      t,
      a
    ), !1;
  }
  function ki(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function xp(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function wp(e, n, t, a) {
    if (e.length === 0) return -1;
    a = xp(a);
    for (var i = 0; i < e.length; i++) {
      var o = e[i];
      if (o.type === n && o.listener === t && xp(o.optionsOrUseCapture) === a)
        return i;
    }
    return -1;
  }
  En.prototype.dispatchEvent = function(e) {
    var n = D(
      this._fragmentFiber
    );
    if (n === null) return !0;
    n = J(n);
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
    v(
      this._fragmentFiber.child,
      !0,
      Sp,
      e,
      void 0,
      void 0
    );
  };
  function Sp(e, n) {
    return e.tag === 6 ? !1 : (e = J(e), lw(e, n));
  }
  En.prototype.focusLast = function(e) {
    var n = [];
    v(
      this._fragmentFiber.child,
      !0,
      Gc,
      n,
      void 0,
      void 0
    );
    for (var t = n.length - 1; 0 <= t && !Sp(n[t], e); t--) ;
  };
  function Gc(e, n) {
    return n.push(e), !1;
  }
  En.prototype.blur = function() {
    var e = D(
      this._fragmentFiber
    );
    e !== null && (e = J(e), e = ps(e).activeElement, e !== null && v(
      this._fragmentFiber.child,
      !1,
      I1,
      e,
      void 0,
      void 0
    ));
  };
  function I1(e, n) {
    return e.tag === 6 ? !1 : (e = J(e), e === n || e.contains(n) ? (n.blur(), !0) : !1);
  }
  En.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), v(
      this._fragmentFiber.child,
      !1,
      F1,
      e,
      void 0,
      void 0
    );
  };
  function F1(e, n) {
    return e.tag === 6 || (e = J(e), n.observe(e)), !1;
  }
  En.prototype.unobserveUsing = function(e) {
    var n = this._observers;
    if (n !== null && n.has(e)) {
      n.delete(e), v(
        this._fragmentFiber.child,
        !1,
        W1,
        e,
        void 0,
        void 0
      );
      for (var t = n = 0; t < Pn.length; t++) {
        var a = Pn[t];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : Pn[n++] = a;
      }
      Pn.length = n;
    }
  };
  function W1(e, n) {
    return e.tag === 6 || (e = J(e), n.unobserve(e)), !1;
  }
  var Pn = [], Kc = !1;
  function ew(e, n, t) {
    Pn.push({
      fragmentInstance: e,
      observer: n,
      instance: t
    }), Kc || (Kc = !0, cw(function() {
      Kc = !1;
      var a = Pn;
      Pn = [];
      for (var i = 0; i < a.length; i++) {
        var o = a[i];
        o.observer.unobserve(o.instance);
      }
    }));
  }
  En.prototype.getClientRects = function() {
    var e = [];
    return v(
      this._fragmentFiber.child,
      !1,
      nw,
      e,
      void 0,
      void 0
    ), e;
  };
  function nw(e, n) {
    if (e.tag === 6) {
      e = e.stateNode;
      var t = e.ownerDocument.createRange();
      t.selectNodeContents(e), n.push.apply(n, t.getClientRects());
    } else
      e = J(e), n.push.apply(n, e.getClientRects());
    return !1;
  }
  En.prototype.getRootNode = function(e) {
    var n = D(
      this._fragmentFiber
    );
    return n === null ? this : J(n).getRootNode(e);
  }, En.prototype.compareDocumentPosition = function(e) {
    var n = D(
      this._fragmentFiber
    );
    if (n === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var t = [];
    v(
      this._fragmentFiber.child,
      !1,
      Gc,
      t,
      void 0,
      void 0
    );
    var a = J(n);
    if (t.length === 0) {
      if (t = a, O(this._fragmentFiber)) {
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
      return t === e ? i = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (t = $(n)[1], t === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = J(t).compareDocumentPosition(
        e
      ), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    n = J(t[0]), i = J(t[t.length - 1]);
    var o = O(this._fragmentFiber) ? n.parentElement : a;
    if (o == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = o.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY, o = o.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = n.compareDocumentPosition(e), f = i.compareDocumentPosition(e), g = c & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = a && o && c & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, n = a && n === e || o && i === e || g || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && n === e || !o && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, n & Node.DOCUMENT_POSITION_DISCONNECTED || n & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || tw(
      n,
      this._fragmentFiber,
      t[0],
      t[t.length - 1],
      e
    ) ? n : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function tw(e, n, t, a, i) {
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
        for (o = n, n = D(n); o !== null; ) {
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((n = !!o) && !(n = o === t) && (n = Te(
      t,
      o,
      se
    ), n === null ? n = !1 : (v(
      n,
      !0,
      Me,
      o,
      t
    ), o = je, je = null, n = o !== null)), n) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((n = !!o) && !(n = o === a) && (n = Te(
      a,
      o,
      se
    ), n === null ? n = !1 : (v(
      n,
      !0,
      Ze,
      o,
      a
    ), o = je, ye = je = null, n = o !== null)), n) : !1;
  }
  function jp(e, n) {
    var t = e.ownerDocument.createRange();
    t.selectNodeContents(e), e = t.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      n ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  En.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(u(566));
    var n = [];
    v(
      this._fragmentFiber.child,
      !1,
      Gc,
      n,
      void 0,
      void 0
    );
    var t = e !== !1;
    if (n.length === 0) {
      var a = $(
        this._fragmentFiber
      );
      if (a = t ? a[1] || a[0] || D(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = J(a), jp(e, t);
        return;
      }
      if (a = J(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          t = "host" in a ? a.host : null, t !== null && t.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = t ? n.length - 1 : 0; a !== (t ? -1 : n.length); ) {
      var i = n[a];
      i.tag === 6 ? (i = J(i), jp(i, t)) : J(i).scrollIntoView(e), a += t ? -1 : 1;
    }
  };
  function aw(e, n) {
    return e = J(e), zp(e, n), !1;
  }
  function zp(e, n) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(n);
  }
  function Cp(e, n) {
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
      for (var c = 0, f = 0; f < Pn.length; f++) {
        var g = Pn[f];
        (g.fragmentInstance !== n || g.observer !== o || g.instance !== e) && (Pn[c++] = g);
      }
      Pn.length = c, o.observe(e);
    }), zp(e, n));
  }
  function iw(e, n) {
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
      typeof o.rootMargin == "string" ? ew(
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
          Vc(t), Ls(t);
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
  function sw(e, n, t, a) {
    for (; e.nodeType === 1; ) {
      var i = t;
      if (e.nodeName.toLowerCase() !== n.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[_i])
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
  function ow(e, n, t) {
    if (n === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = qn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Ap(e, n) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = qn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Zc(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function $c(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function rw(e, n) {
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
  var Pc = null;
  function Rp(e) {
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
  function Tp(e) {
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
  function lw(e, n) {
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
  function cw(e) {
    gp(function() {
      gp(function(n) {
        return e(n);
      });
    });
  }
  function Np(e, n, t) {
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
  function Ep(e, n, t) {
    for (var a in t) {
      var i = t[a];
      t.hasOwnProperty(a) && i != null && Ae(e, n, a, null, L1, i);
    }
    t.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Fn && (e.onclick = null), Ls(e);
  }
  function Xc(e) {
    for (var n = e.attributes; n.length; )
      e.removeAttributeNode(n[0]);
    Ls(e);
  }
  var Hn = /* @__PURE__ */ new Map(), _p = /* @__PURE__ */ new Set();
  function gs(e) {
    if (typeof e.getRootNode == "function") {
      var n = e.getRootNode();
      if (n.nodeType === 9 || n.nodeType === 11) return n;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var zt = ee.d;
  ee.d = {
    f: uw,
    r: dw,
    D: fw,
    C: hw,
    L: pw,
    m: gw,
    X: vw,
    S: mw,
    M: yw
  };
  function uw() {
    var e = zt.f(), n = Qo();
    return e || n;
  }
  function dw(e) {
    var n = qa(e);
    n !== null && n.tag === 5 && n.type === "form" ? Mf(n) : zt.r(e);
  }
  var xi = typeof document > "u" ? null : document;
  function Dp(e, n, t) {
    var a = xi;
    if (a && typeof n == "string" && n) {
      var i = _n(n);
      i = 'link[rel="' + e + '"][href="' + i + '"]', typeof t == "string" && (i += '[crossorigin="' + t + '"]'), _p.has(i) || (_p.add(i), e = { rel: e, crossOrigin: t, href: n }, a.querySelector(i) === null && (n = a.createElement("link"), on(n, "link", e), Xe(n), a.head.appendChild(n)));
    }
  }
  function fw(e) {
    zt.D(e), Dp("dns-prefetch", e, null);
  }
  function hw(e, n) {
    zt.C(e, n), Dp("preconnect", e, n);
  }
  function pw(e, n, t) {
    zt.L(e, n, t);
    var a = xi;
    if (a && e && n) {
      var i = 'link[rel="preload"][as="' + _n(n) + '"]';
      n === "image" && t && t.imageSrcSet ? (i += '[imagesrcset="' + _n(
        t.imageSrcSet
      ) + '"]', typeof t.imageSizes == "string" && (i += '[imagesizes="' + _n(
        t.imageSizes
      ) + '"]')) : i += '[href="' + _n(e) + '"]';
      var o = i;
      switch (n) {
        case "style":
          o = wi(e);
          break;
        case "script":
          o = Si(e);
      }
      if (!(Hn.has(o) || (e = M(
        {
          rel: "preload",
          href: n === "image" && t && t.imageSrcSet ? void 0 : e,
          as: n
        },
        t
      ), Hn.set(o, e), a.querySelector(i) !== null || n === "style" && a.querySelector(ms(o)) || n === "script" && a.querySelector(vs(o))))) {
        var c = a.createElement("link");
        on(c, "link", e), n === "style" && (c[Bs] = !0, c.onload = c.onerror = function() {
          Vu(c);
        }), Xe(c), a.head.appendChild(c);
      }
    }
  }
  function gw(e, n) {
    zt.m(e, n);
    var t = xi;
    if (t && e) {
      var a = n && typeof n.as == "string" ? n.as : "script", i = 'link[rel="modulepreload"][as="' + _n(a) + '"][href="' + _n(e) + '"]', o = i;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          o = Si(e);
      }
      if (!Hn.has(o) && (e = M({ rel: "modulepreload", href: e }, n), Hn.set(o, e), t.querySelector(i) === null)) {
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
        a = t.createElement("link"), on(a, "link", e), Xe(a), t.head.appendChild(a);
      }
    }
  }
  function mw(e, n, t) {
    zt.S(e, n, t);
    var a = xi;
    if (a && e) {
      var i = Ha(a).hoistableStyles, o = wi(e);
      n = n || "default";
      var c = i.get(o);
      if (!c) {
        var f = { loading: 0, preload: null };
        if (c = a.querySelector(
          ms(o)
        ))
          f.loading = 5;
        else {
          e = M(
            { rel: "stylesheet", href: e, "data-precedence": n },
            t
          ), (t = Hn.get(o)) && Jc(e, t);
          var g = c = a.createElement("link");
          Xe(g), on(g, "link", e), g._p = new Promise(function(C, N) {
            g.onload = C, g.onerror = N;
          }), g.addEventListener("load", function() {
            f.loading |= 1;
          }), g.addEventListener("error", function() {
            f.loading |= 2;
          }), f.loading |= 4, Xo(c, n, a);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: f
        }, i.set(o, c);
      }
    }
  }
  function vw(e, n) {
    zt.X(e, n);
    var t = xi;
    if (t && e) {
      var a = Ha(t).hoistableScripts, i = Si(e), o = a.get(i);
      o || (o = t.querySelector(vs(i)), o || (e = M({ src: e, async: !0 }, n), (n = Hn.get(i)) && Ic(e, n), o = t.createElement("script"), Xe(o), on(o, "link", e), t.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, a.set(i, o));
    }
  }
  function yw(e, n) {
    zt.M(e, n);
    var t = xi;
    if (t && e) {
      var a = Ha(t).hoistableScripts, i = Si(e), o = a.get(i);
      o || (o = t.querySelector(vs(i)), o || (e = M({ src: e, async: !0, type: "module" }, n), (n = Hn.get(i)) && Ic(e, n), o = t.createElement("script"), Xe(o), on(o, "link", e), t.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, a.set(i, o));
    }
  }
  function Mp(e, n, t, a) {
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
          }, Hn.set(e, o)), bw(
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
    return 'href="' + _n(e) + '"';
  }
  function ms(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Op(e) {
    return M({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function bw(e, n, t, a) {
    if (n = e.querySelector(
      'link[rel="preload"][as="style"][' + n + "]"
    )) {
      if (n[Bs] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      n = e.createElement("link"), n[Bs] = !0, n.onload = n.onerror = Vu.bind(null, n), on(n, "link", t), Xe(n), e.head.appendChild(n);
    a.preload = n, n.addEventListener("load", function() {
      return a.loading |= 1;
    }), n.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Si(e) {
    return '[src="' + _n(e) + '"]';
  }
  function vs(e) {
    return "script[async]" + e;
  }
  function Up(e, n, t) {
    if (n.count++, n.instance === null)
      switch (n.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + _n(t.href) + '"]'
          );
          if (a)
            return n.instance = a, Xe(a), a;
          var i = M({}, t, {
            "data-href": t.href,
            "data-precedence": t.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), Xe(a), on(a, "style", i), Xo(a, t.precedence, e), n.instance = a;
        case "stylesheet":
          i = wi(t.href);
          var o = e.querySelector(
            ms(i)
          );
          if (o)
            return n.state.loading |= 4, n.instance = o, Xe(o), o;
          a = Op(t), (i = Hn.get(i)) && Jc(a, i), o = (e.ownerDocument || e).createElement("link"), Xe(o);
          var c = o;
          return c._p = new Promise(function(f, g) {
            c.onload = f, c.onerror = g;
          }), on(o, "link", a), n.state.loading |= 4, Xo(o, t.precedence, e), n.instance = o;
        case "script":
          return o = Si(t.src), (i = e.querySelector(
            vs(o)
          )) ? (n.instance = i, Xe(i), i) : (a = t, (i = Hn.get(o)) && (a = M({}, t), Ic(a, i)), e = e.ownerDocument || e, i = e.createElement("script"), Xe(i), on(i, "link", a), e.head.appendChild(i), n.instance = i);
        case "void":
          return null;
        default:
          throw Error(u(443, n.type));
      }
    else
      n.type === "stylesheet" && (n.state.loading & 4) === 0 && (a = n.instance, n.state.loading |= 4, Xo(a, t.precedence, e));
    return n.instance;
  }
  function Xo(e, n, t) {
    for (var a = t.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), i = a.length ? a[a.length - 1] : null, o = i, c = 0; c < a.length; c++) {
      var f = a[c];
      if (f.dataset.precedence === n) o = f;
      else if (o !== i) break;
    }
    o ? o.parentNode.insertBefore(e, o.nextSibling) : (n = t.nodeType === 9 ? t.head : t, n.insertBefore(e, n.firstChild));
  }
  function Jc(e, n) {
    e.crossOrigin == null && (e.crossOrigin = n.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = n.referrerPolicy), e.title == null && (e.title = n.title);
  }
  function Ic(e, n) {
    e.crossOrigin == null && (e.crossOrigin = n.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = n.referrerPolicy), e.integrity == null && (e.integrity = n.integrity);
  }
  var Jo = null;
  function Bp(e, n, t) {
    if (Jo === null) {
      var a = /* @__PURE__ */ new Map(), i = Jo = /* @__PURE__ */ new Map();
      i.set(t, a);
    } else
      i = Jo, a = i.get(t), a || (a = /* @__PURE__ */ new Map(), i.set(t, a));
    if (a.has(e)) return a;
    for (a.set(e, null), t = t.getElementsByTagName(e), i = 0; i < t.length; i++) {
      var o = t[i];
      if (!(o[_i] || o[en] || e === "link" && o.getAttribute("rel") === "stylesheet") && o.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = o.getAttribute(n) || "";
        c = e + c;
        var f = a.get(c);
        f ? f.push(o) : a.set(c, [o]);
      }
    }
    return a;
  }
  function Fc(e, n, t) {
    e = e.ownerDocument || e, e.head.insertBefore(
      t,
      n === "title" ? e.querySelector("head > title") : null
    );
  }
  function kw(e, n, t) {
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
  function Lp(e, n) {
    return e === "img" && n.src != null && n.src !== "" && n.onLoad == null && n.loading !== "lazy";
  }
  function qp(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Hp(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Yp(e, n) {
    typeof n.decode == "function" && (e.imgCount++, n.complete || (e.imgBytes += Hp(n), e.suspenseyImages.push(n)), e = Sw.bind(e), n.decode().then(e, e));
  }
  function xw(e, n, t, a) {
    if (t.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (t.state.loading & 4) === 0) {
      if (t.instance === null) {
        var i = wi(a.href), o = n.querySelector(
          ms(i)
        );
        if (o) {
          n = o._p, n !== null && typeof n == "object" && typeof n.then == "function" && (e.count++, e = ys.bind(e), n.then(e, e)), t.state.loading |= 4, t.instance = o, Xe(o);
          return;
        }
        o = n.ownerDocument || n, a = Op(a), (i = Hn.get(i)) && Jc(a, i), o = o.createElement("link"), Xe(o);
        var c = o;
        c._p = new Promise(function(f, g) {
          c.onload = f, c.onerror = g;
        }), on(o, "link", a), t.instance = o;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(t, n), (n = t.state.preload) && (t.state.loading & 3) === 0 && (e.count++, t = ys.bind(e), n.addEventListener("load", t), n.addEventListener("error", t));
    }
  }
  var Io = 0;
  function ww(e, n) {
    return e.stylesheets && e.count === 0 && Wo(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(t) {
      var a = setTimeout(function() {
        if (e.stylesheets && Wo(e, e.stylesheets), e.unsuspend) {
          var o = e.unsuspend;
          e.unsuspend = null, o();
        }
      }, 6e4 + n);
      0 < e.imgBytes && Io === 0 && (Io = 62500 * H1());
      var i = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Wo(e, e.stylesheets), e.unsuspend)) {
            var o = e.unsuspend;
            e.unsuspend = null, o();
          }
        },
        (e.imgBytes > Io ? 50 : 800) + n
      );
      return e.unsuspend = t, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(i);
      };
    } : null;
  }
  function Qp(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Wo(e, e.stylesheets);
      else if (e.unsuspend) {
        var n = e.unsuspend;
        e.unsuspend = null, n();
      }
    }
  }
  function ys() {
    this.count--, Qp(this);
  }
  function Sw() {
    this.imgCount--, Qp(this);
  }
  var Fo = null;
  function Wo(e, n) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Fo = /* @__PURE__ */ new Map(), n.forEach(jw, e), Fo = null, ys.call(e));
  }
  function jw(e, n) {
    if (!(n.state.loading & 4)) {
      var t = Fo.get(e);
      if (t) var a = t.get(null);
      else {
        t = /* @__PURE__ */ new Map(), Fo.set(e, t);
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
    $$typeof: X,
    Provider: null,
    Consumer: null,
    _currentValue: ut,
    _currentValue2: ut,
    _threadCount: 0
  };
  function zw(e, n, t, a, i, o, c, f, g) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = _r(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = _r(0), this.hiddenUpdates = _r(null), this.identifierPrefix = a, this.onUncaughtError = i, this.onCaughtError = o, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = g, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Gp(e, n, t, a, i, o, c, f, g, C, N, _) {
    return e = new zw(
      e,
      n,
      t,
      c,
      g,
      C,
      N,
      _,
      f
    ), n = 1, o === !0 && (n |= 24), o = gn(3, null, null, n), e.current = o, o.stateNode = e, n = hl(), n.refCount++, e.pooledCache = n, n.refCount++, o.memoizedState = {
      element: a,
      isDehydrated: t,
      cache: n
    }, vl(o), e;
  }
  function Kp(e) {
    return e ? (e = Ja, e) : Ja;
  }
  function Vp(e, n, t, a, i, o) {
    i = Kp(i), a.context === null ? a.context = i : a.pendingContext = i, a = Lt(n), a.payload = { element: t }, o = o === void 0 ? null : o, o !== null && (a.callback = o), t = qt(e, a, n), t !== null && (bn(t, e, n), Xi(t, e, n));
  }
  function Zp(e, n) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var t = e.retryLane;
      e.retryLane = t !== 0 && t < n ? t : n;
    }
  }
  function Wc(e, n) {
    Zp(e, n), (e = e.alternate) && Zp(e, n);
  }
  function $p(e) {
    if (e.tag === 13 || e.tag === 31) {
      var n = da(e, 67108864);
      n !== null && bn(n, e, 67108864), Wc(e, 67108864);
    }
  }
  function Pp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var n = Nn();
      n = Dr(n);
      var t = da(e, n);
      t !== null && bn(t, e, n), Wc(e, n);
    }
  }
  var zi = !0;
  function Cw(e, n, t, a) {
    var i = Z.T;
    Z.T = null;
    var o = ee.p;
    try {
      ee.p = 2, eu(e, n, t, a);
    } finally {
      ee.p = o, Z.T = i;
    }
  }
  function Aw(e, n, t, a) {
    var i = Z.T;
    Z.T = null;
    var o = ee.p;
    try {
      ee.p = 8, eu(e, n, t, a);
    } finally {
      ee.p = o, Z.T = i;
    }
  }
  function eu(e, n, t, a) {
    if (zi) {
      var i = nu(a);
      if (i === null)
        Oc(
          e,
          n,
          a,
          er,
          t
        ), Jp(e, a);
      else if (Tw(
        i,
        e,
        n,
        t,
        a
      ))
        a.stopPropagation();
      else if (Jp(e, a), n & 4 && -1 < Rw.indexOf(e)) {
        for (; i !== null; ) {
          var o = qa(i);
          if (o !== null)
            switch (o.tag) {
              case 3:
                if (o = o.stateNode, o.current.memoizedState.isDehydrated) {
                  var c = oa(o.pendingLanes);
                  if (c !== 0) {
                    var f = o;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; c; ) {
                      var g = 1 << 31 - Sn(c);
                      f.entanglements[1] |= g, c &= ~g;
                    }
                    lt(o), (we & 6) === 0 && (qo = xn() + 500, ds(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = da(o, 2), f !== null && bn(f, o, 2), Qo(), Wc(o, 2);
            }
          if (o = nu(a), o === null && Oc(
            e,
            n,
            a,
            er,
            t
          ), o === i) break;
          i = o;
        }
        i !== null && a.stopPropagation();
      } else
        Oc(
          e,
          n,
          a,
          null,
          t
        );
    }
  }
  function nu(e) {
    return e = Hr(e), tu(e);
  }
  var er = null;
  function tu(e) {
    if (er = null, e = ra(e), e !== null) {
      var n = m(e);
      if (n === null) e = null;
      else {
        var t = n.tag;
        if (t === 13) {
          if (e = R(n), e !== null) return e;
          e = null;
        } else if (t === 31) {
          if (e = w(n), e !== null) return e;
          e = null;
        } else if (t === 3) {
          if (n.stateNode.current.memoizedState.isDehydrated)
            return n.tag === 3 ? n.stateNode.containerInfo : null;
          e = null;
        } else n !== e && (e = null);
      }
    }
    return er = e, null;
  }
  function Xp(e) {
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
        switch (H0()) {
          case Du:
            return 2;
          case Mu:
            return 8;
          case _s:
          case Y0:
            return 32;
          case Ou:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var au = !1, It = null, Ft = null, Wt = null, bs = /* @__PURE__ */ new Map(), ks = /* @__PURE__ */ new Map(), ea = [], Rw = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Jp(e, n) {
    switch (e) {
      case "focusin":
      case "focusout":
        It = null;
        break;
      case "dragenter":
      case "dragleave":
        Ft = null;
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
    }, n !== null && (n = qa(n), n !== null && $p(n)), e) : (e.eventSystemFlags |= a, n = e.targetContainers, i !== null && n.indexOf(i) === -1 && n.push(i), e);
  }
  function Tw(e, n, t, a, i) {
    switch (n) {
      case "focusin":
        return It = xs(
          It,
          e,
          n,
          t,
          a,
          i
        ), !0;
      case "dragenter":
        return Ft = xs(
          Ft,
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
  function Ip(e) {
    var n = ra(e.target);
    if (n !== null) {
      var t = m(n);
      if (t !== null) {
        if (n = t.tag, n === 13) {
          if (n = R(t), n !== null) {
            e.blockedOn = n, Qu(e.priority, function() {
              Pp(t);
            });
            return;
          }
        } else if (n === 31) {
          if (n = w(t), n !== null) {
            e.blockedOn = n, Qu(e.priority, function() {
              Pp(t);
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
  function nr(e) {
    if (e.blockedOn !== null) return !1;
    for (var n = e.targetContainers; 0 < n.length; ) {
      var t = nu(e.nativeEvent);
      if (t === null) {
        t = e.nativeEvent;
        var a = new t.constructor(
          t.type,
          t
        );
        qr = a, t.target.dispatchEvent(a), qr = null;
      } else
        return n = qa(t), n !== null && $p(n), e.blockedOn = t, !1;
      n.shift();
    }
    return !0;
  }
  function Fp(e, n, t) {
    nr(e) && t.delete(n);
  }
  function Nw() {
    au = !1, It !== null && nr(It) && (It = null), Ft !== null && nr(Ft) && (Ft = null), Wt !== null && nr(Wt) && (Wt = null), bs.forEach(Fp), ks.forEach(Fp);
  }
  function tr(e, n) {
    e.blockedOn === n && (e.blockedOn = null, au || (au = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      Nw
    )));
  }
  var ar = null;
  function Wp(e) {
    ar !== e && (ar = e, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        ar === e && (ar = null);
        for (var n = 0; n < e.length; n += 3) {
          var t = e[n], a = e[n + 1], i = e[n + 2];
          if (typeof a != "function") {
            if (tu(a || t) === null)
              continue;
            break;
          }
          var o = qa(t);
          o !== null && (e.splice(n, 3), n -= 3, Ll(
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
  function Ci(e) {
    function n(g) {
      return tr(g, e);
    }
    It !== null && tr(It, e), Ft !== null && tr(Ft, e), Wt !== null && tr(Wt, e), bs.forEach(n), ks.forEach(n);
    for (var t = 0; t < ea.length; t++) {
      var a = ea[t];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < ea.length && (t = ea[0], t.blockedOn === null); )
      Ip(t), t.blockedOn === null && ea.shift();
    if (t = (e.ownerDocument || e).$$reactFormReplay, t != null)
      for (a = 0; a < t.length; a += 3) {
        var i = t[a], o = t[a + 1], c = i[pn] || null;
        if (typeof o == "function")
          c || Wp(t);
        else if (c) {
          var f = null;
          if (o && o.hasAttribute("formAction")) {
            if (i = o, c = o[pn] || null)
              f = c.formAction;
            else if (tu(i) !== null) continue;
          } else f = c.action;
          typeof f == "function" ? t[a + 1] = f : (t.splice(a, 3), a -= 3), Wp(t);
        }
      }
  }
  function eg() {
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
  function iu(e) {
    this._internalRoot = e;
  }
  ir.prototype.render = iu.prototype.render = function(e) {
    var n = this._internalRoot;
    if (n === null) throw Error(u(409));
    var t = n.current, a = Nn();
    Vp(t, a, e, n, null, null);
  }, ir.prototype.unmount = iu.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var n = e.containerInfo;
      Vp(e.current, 2, null, e, null, null), Qo(), n[La] = null;
    }
  };
  function ir(e) {
    this._internalRoot = e;
  }
  ir.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var n = Yu();
      e = { blockedOn: null, target: e, priority: n };
      for (var t = 0; t < ea.length && n !== 0 && n < ea[t].priority; t++) ;
      ea.splice(t, 0, e), t === 0 && Ip(e);
    }
  };
  var ng = l.version;
  if (ng !== "19.3.0")
    throw Error(
      u(
        527,
        ng,
        "19.3.0"
      )
    );
  ee.findDOMNode = function(e) {
    var n = e._reactInternals;
    if (n === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = b(n), e = e !== null ? k(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Ew = {
    bundleType: 0,
    version: "19.3.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Z,
    reconcilerVersion: "19.3.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var sr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!sr.isDisabled && sr.supportsFiber)
      try {
        Ti = sr.inject(
          Ew
        ), wn = sr;
      } catch {
      }
  }
  return Ss.createRoot = function(e, n) {
    if (!h(e)) throw Error(u(299));
    var t = !1, a = "", i = Kf, o = Vf, c = Zf;
    return n != null && (n.unstable_strictMode === !0 && (t = !0), n.identifierPrefix !== void 0 && (a = n.identifierPrefix), n.onUncaughtError !== void 0 && (i = n.onUncaughtError), n.onCaughtError !== void 0 && (o = n.onCaughtError), n.onRecoverableError !== void 0 && (c = n.onRecoverableError)), n = Gp(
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
      eg
    ), e[La] = n.current, Mc(e), new iu(n);
  }, Ss.hydrateRoot = function(e, n, t) {
    if (!h(e)) throw Error(u(299));
    var a = !1, i = "", o = Kf, c = Vf, f = Zf, g = null;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (c = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError), t.formState !== void 0 && (g = t.formState)), n = Gp(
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
      f,
      eg
    ), n.context = Kp(null), t = n.current, a = Nn(), a = Dr(a), i = Lt(a), i.callback = null, qt(t, i, a), t = a, n.current.lanes = t, Ei(n, t), lt(n), e[La] = n.current, Mc(e), new ir(n);
  }, Ss.version = "19.3.0", Ss;
}
var dg;
function Qw() {
  if (dg) return ru.exports;
  dg = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (l) {
        console.error(l);
      }
  }
  return s(), ru.exports = Yw(), ru.exports;
}
var _a = Qw();
const Da = ":root{--ragbaz-ink: var(--ink, #172b31);--ragbaz-muted: var(--muted, #53656d);--ragbaz-surface: var(--surface, #fff);--ragbaz-inset: var(--bg, #f1f4f5);--ragbaz-edge: var(--line, #bac6cc);--ragbaz-focus: var(--accent, #174f98);--ragbaz-neutral-ink: #52616c;--ragbaz-neutral-bg: #f1f4f5;--ragbaz-active-ink: #174f98;--ragbaz-active-bg: #eaf3ff;--ragbaz-warning-ink: #785100;--ragbaz-warning-bg: #fff6d7;--ragbaz-danger-ink: #8f2544;--ragbaz-danger-bg: #fff0f3;--ragbaz-success-ink: #245b32;--ragbaz-success-bg: #eef9ef;--ragbaz-merged-ink: #67369d;--ragbaz-merged-bg: #f5eefa}@media(prefers-color-scheme:dark){:root{--ragbaz-neutral-ink: #d0dae0;--ragbaz-neutral-bg: #27323a;--ragbaz-active-ink: #b4d3ff;--ragbaz-active-bg: #1c3354;--ragbaz-warning-ink: #ffe29b;--ragbaz-warning-bg: #483911;--ragbaz-danger-ink: #ffb8c8;--ragbaz-danger-bg: #4e2130;--ragbaz-success-ink: #b3e6bc;--ragbaz-success-bg: #203c29;--ragbaz-merged-ink: #ddc4ff;--ragbaz-merged-bg: #39254f}}.ragbaz-icon{width:1.125rem;height:1.125rem;flex-shrink:0;vertical-align:middle}.ragbaz-status-pill{display:inline-flex;align-items:center;gap:.3rem;width:fit-content;max-width:100%;padding:.15rem .5rem;border:1px solid currentColor;border-radius:999px;font:650 .8125rem/1.5 system-ui,sans-serif;vertical-align:middle;overflow-wrap:anywhere;color:var(--ragbaz-neutral-ink);background:var(--ragbaz-neutral-bg)}.ragbaz-status-pill .ragbaz-icon{width:.875rem;height:.875rem}.ragbaz-status-pill[data-tone=active]{color:var(--ragbaz-active-ink);background:var(--ragbaz-active-bg)}.ragbaz-status-pill[data-tone=warning]{color:var(--ragbaz-warning-ink);background:var(--ragbaz-warning-bg)}.ragbaz-status-pill[data-tone=danger],.ragbaz-status-pill[data-tone=closed]{color:var(--ragbaz-danger-ink);background:var(--ragbaz-danger-bg)}.ragbaz-status-pill[data-tone=success]{color:var(--ragbaz-success-ink);background:var(--ragbaz-success-bg)}.ragbaz-status-pill[data-tone=merged]{color:var(--ragbaz-merged-ink);background:var(--ragbaz-merged-bg)}.ragbaz-action-unavailable{color:var(--ragbaz-muted);font-size:.875rem}.ragbaz-reference-links{margin-top:.625rem;border-top:1px dashed var(--ragbaz-edge);padding-top:.5rem}.ragbaz-reference-links ul{list-style:none;padding:0;margin:0;display:grid;gap:.375rem}.ragbaz-reference-link{display:flex;align-items:center;gap:.625rem;width:100%;min-height:44px;padding:.5625rem .6875rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;text-decoration:none;background:var(--ragbaz-surface);color:var(--ragbaz-focus);overflow-wrap:anywhere}.ragbaz-reference-link:hover{background:var(--ragbaz-inset);border-color:var(--ragbaz-focus)}.ragbaz-reference-link>.ragbaz-icon:last-child{margin-left:auto;width:.875rem;height:.875rem}.ragbaz-reference-copy{display:grid;gap:.2rem;min-width:0}.ragbaz-reference-kind{font-size:.75rem;color:var(--ragbaz-muted)}.ragbaz-reference-title{color:var(--ragbaz-ink);font-size:.875rem;font-weight:650}.ragbaz-reference-state{display:flex;flex-wrap:wrap;align-items:center;gap:.375rem;margin:.3125rem 0 .625rem;color:var(--ragbaz-muted);font-size:.75rem}.ragbaz-actor{display:inline-flex;flex-wrap:wrap;align-items:center;gap:.5rem;overflow-wrap:anywhere}.ragbaz-avatar{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;width:1.875rem;height:1.875rem;border-radius:50%;border:1px solid var(--ragbaz-edge);background:var(--ragbaz-inset);color:var(--ragbaz-ink)}.ragbaz-actor-kind{padding:.125rem .375rem;border:1px solid var(--ragbaz-edge);border-radius:.25rem;font-size:.75rem;text-transform:uppercase;color:var(--ragbaz-muted)}.ragbaz-inspector{width:min(760px,92vw);max-height:88dvh;overflow:auto;border:1px solid var(--ragbaz-edge);border-radius:1rem;padding:1.5rem;color:var(--ragbaz-ink);background:var(--ragbaz-surface)}.ragbaz-inspector::backdrop{background:#10232f99}.ragbaz-inspector-header{display:flex;flex-wrap:wrap;gap:1rem;align-items:start;justify-content:space-between;margin-bottom:1.25rem}.ragbaz-inspector-header h2{font-size:1.375rem;margin:0}.ragbaz-inspector-header button{min-height:44px}.ragbaz-inspector :focus-visible,.ragbaz-reference-link:focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:3px}.ragbaz-keyboard-legend dl{display:grid;grid-template-columns:minmax(0,auto) minmax(0,1fr);gap:.75rem 1rem;font-size:.875rem}.ragbaz-keyboard-legend dd{margin:0}.ragbaz-keyboard-legend kbd{display:inline-block;margin:.125rem .25rem .125rem 0;padding:.125rem .375rem;border:1px solid var(--ragbaz-edge);border-bottom-width:2px;border-radius:.25rem;font-size:.8125rem}.ragbaz-evidence-summary{display:inline-flex;flex-wrap:wrap;align-items:center;gap:.5rem}.ragbaz-evidence-summary meter{width:5rem;max-width:100%}.ragbaz-navigation-feedback{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem;padding:.5rem .75rem;border:2px solid var(--ragbaz-warning-ink);background:var(--ragbaz-warning-bg);color:var(--ragbaz-warning-ink)}.ragbaz-terminal-command{max-width:100%;color:var(--ragbaz-ink)}.ragbaz-terminal-command-inline{display:inline-flex;align-items:center;gap:.35rem;padding:.1rem .25rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-inset);vertical-align:middle}.ragbaz-terminal-command-block{display:grid;gap:.35rem;padding:.5rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-inset)}.ragbaz-command-description{margin:0;font-size:.875rem;color:var(--ragbaz-muted)}.ragbaz-command-line{display:flex;align-items:center;gap:.5rem;min-width:0}.ragbaz-command-line pre{flex:1;min-width:0;margin:0;overflow-x:auto;white-space:pre-wrap}.ragbaz-command-text{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.875em;overflow-wrap:anywhere}.ragbaz-command-glyph{width:.875rem;height:.875rem;color:var(--ragbaz-muted)}.ragbaz-copy-control{display:inline-flex;align-items:center;gap:.35rem;min-width:0}.ragbaz-copy-button{display:inline-grid;place-items:center;flex-shrink:0;width:44px;height:44px;padding:0;border:1px solid var(--ragbaz-edge);border-radius:.4rem;background:var(--ragbaz-surface);color:var(--ragbaz-muted)}.ragbaz-copy-button:hover{color:var(--ragbaz-focus);border-color:var(--ragbaz-focus)}.ragbaz-copy-button:focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:2px}.ragbaz-copy-status{font-size:.75rem;color:var(--ragbaz-muted);overflow-wrap:anywhere}.ragbaz-appbar{--ragbaz-appbar-height: 68px;--ragbaz-appbar-panel-width: 20rem;--ragbaz-appbar-z: 40;position:sticky;top:0;z-index:var(--ragbaz-appbar-z);display:flex;align-items:center;gap:1rem;height:var(--ragbaz-appbar-height);min-height:62px;max-height:74px;padding-inline:clamp(.75rem,2.5vw,2rem);border-bottom:1px solid var(--ragbaz-edge);background:var(--ragbaz-surface);color:var(--ragbaz-ink);transition:transform .16s ease}.ragbaz-appbar--hidden{transform:translateY(-110%)}.ragbaz-appbar__hotzone{position:fixed;inset:0 0 auto;height:14px;z-index:calc(var(--ragbaz-appbar-z) + 1)}.ragbaz-appbar__brand{display:flex;align-items:center;gap:.6rem;min-width:0}.ragbaz-appbar__actions{display:flex;align-items:center;gap:.5rem;margin-inline-start:auto}.ragbaz-appbar__menu,.ragbaz-popover{position:relative}.ragbaz-appbar__button{display:inline-grid;place-items:center;width:44px;height:44px;padding:0;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-surface);color:var(--ragbaz-ink);cursor:pointer}.ragbaz-appbar__button:hover{border-color:var(--ragbaz-focus);color:var(--ragbaz-focus)}.ragbaz-appbar__button:focus-visible,.ragbaz-appbar__panel :focus-visible,.ragbaz-popover-panel :focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:2px}.ragbaz-appbar__button .ragbaz-icon{width:1.35rem;height:1.35rem}.ragbaz-appbar__panel,.ragbaz-popover-panel{position:absolute;top:calc(100% + .4rem);right:0;width:var(--ragbaz-popover-width, var(--ragbaz-appbar-panel-width, 20rem));max-width:calc(100vw - 1.5rem);max-height:calc(100dvh - var(--ragbaz-appbar-height, 68px) - 1rem);overflow:auto;padding:.75rem;border:1px solid var(--ragbaz-edge);border-radius:.75rem;background:var(--ragbaz-surface);color:var(--ragbaz-ink);box-shadow:0 12px 32px #10232f24}.ragbaz-popover-panel[data-align=start]{right:auto;left:0}.ragbaz-appbar__panel[hidden],.ragbaz-popover-panel[hidden]{display:none}.ragbaz-appbar__panel :is(button,a,select,input),.ragbaz-popover-panel :is(button,a,select,input){min-height:44px}.ragbaz-appbar__panel :is(button,a),.ragbaz-popover-panel :is(button,a){display:flex;align-items:center;gap:.5rem;width:100%;padding:.55rem .65rem;border:0;border-radius:.4rem;background:transparent;color:inherit;text-align:start;text-decoration:none}.ragbaz-appbar__panel :is(button,a):hover,.ragbaz-popover-panel :is(button,a):hover{background:var(--ragbaz-inset)}.ragbaz-appbar__panel ul,.ragbaz-popover-panel ul{list-style:none;margin:0;padding:0;display:grid;gap:.25rem}.ragbaz-appbar__avatar{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--ragbaz-inset);border:1px solid var(--ragbaz-edge);font:700 .75rem/1 system-ui,sans-serif;letter-spacing:.02em}.ragbaz-appbar__avatar .ragbaz-icon{width:1.1rem;height:1.1rem}.ragbaz-appbar__identity{display:grid;gap:.15rem;padding:.5rem .65rem .75rem;margin-bottom:.5rem;border-bottom:1px solid var(--ragbaz-edge)}.ragbaz-appbar__identity span,.ragbaz-appbar__identity small{color:var(--ragbaz-muted);font-size:.75rem;overflow-wrap:anywhere}@media(max-width:600px){.ragbaz-appbar{padding-inline:.75rem}.ragbaz-appbar__panel{width:min(20rem,calc(100vw - 1.5rem))}}@media(prefers-reduced-motion:reduce){.ragbaz-appbar{transition:none}}@media print{.ragbaz-appbar,.ragbaz-appbar__hotzone{display:none}}@media(forced-colors:active){.ragbaz-status-pill,.ragbaz-reference-link,.ragbaz-avatar,.ragbaz-terminal-command-inline,.ragbaz-terminal-command-block,.ragbaz-copy-button,.ragbaz-appbar,.ragbaz-appbar__button,.ragbaz-appbar__panel,.ragbaz-appbar__avatar{color:CanvasText;background:Canvas;border-color:CanvasText}.ragbaz-navigation-feedback{color:CanvasText;background:Canvas;border-color:Highlight}.ragbaz-copy-button:focus-visible{outline-color:Highlight}}@media(max-width:400px){.ragbaz-keyboard-legend dl{grid-template-columns:minmax(0,1fr);gap:.25rem}.ragbaz-keyboard-legend dd{margin-bottom:.75rem}}.ragbaz-tabs{display:flex;flex-wrap:wrap;gap:.35rem;align-items:center}.ragbaz-tab{display:inline-flex;align-items:center;gap:.35rem;min-height:44px;padding:.5rem .75rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-surface);color:var(--ragbaz-muted);font:inherit;cursor:pointer}.ragbaz-tab:hover{color:var(--ragbaz-focus);border-color:var(--ragbaz-focus)}.ragbaz-tab[aria-selected=true]{color:var(--ragbaz-active-ink);background:var(--ragbaz-active-bg);border-color:currentColor;font-weight:650}.ragbaz-tab:focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:2px}.ragbaz-state-notice{display:block;padding:.6rem .75rem;border-left:3px solid var(--ragbaz-neutral-ink);border-radius:0 .4rem .4rem 0;background:var(--ragbaz-neutral-bg);color:var(--ragbaz-neutral-ink);font:inherit;overflow-wrap:anywhere}.ragbaz-state-notice+.ragbaz-state-notice{margin-top:.5rem}.ragbaz-state-notice-title{display:block;font-weight:700}.ragbaz-state-notice--active{border-color:var(--ragbaz-active-ink);background:var(--ragbaz-active-bg);color:var(--ragbaz-active-ink)}.ragbaz-state-notice--warning{border-color:var(--ragbaz-warning-ink);background:var(--ragbaz-warning-bg);color:var(--ragbaz-warning-ink)}.ragbaz-state-notice--danger{border-color:var(--ragbaz-danger-ink);background:var(--ragbaz-danger-bg);color:var(--ragbaz-danger-ink)}.ragbaz-state-notice--success{border-color:var(--ragbaz-success-ink);background:var(--ragbaz-success-bg);color:var(--ragbaz-success-ink)}@media(forced-colors:active){.ragbaz-tab,.ragbaz-state-notice{color:CanvasText;background:Canvas;border-color:CanvasText}.ragbaz-tab[aria-selected=true]{border-color:Highlight}.ragbaz-tab:focus-visible{outline-color:Highlight}}", Ma = ":root{--bg: #f6f5f1;--surface: #ffffff;--ink: #1b1b1f;--muted: #5b5b66;--line: #dcdad2;--accent: #28634d;--priority-p0: #2f5d22;--priority-p1: #7a5600;--priority-p2: #1b3d55;--priority-p3: #5c5c5c;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:var(--ink);background:var(--bg)}@media(prefers-color-scheme:dark){:root{--bg: #111114;--surface: #1b1b20;--ink: #ecebe6;--muted: #a3a3ad;--line: #2e2e36;--accent: #a6d9bb;--priority-p0: #8fbc6a;--priority-p1: #d9b44a;--priority-p2: #8fb8d4;--priority-p3: #a39a8b}}*{box-sizing:border-box}body{margin:0}a{color:var(--accent)}.dashboard-navigation{display:flex;flex-wrap:wrap;gap:1.25rem;padding:.75rem 0}.dash{max-width:1180px;margin:0 auto;padding:32px 24px 64px}.appbar-brand{display:flex;flex-direction:column;gap:2px;color:var(--ink);text-decoration:none;min-width:0}.appbar-brand strong{font-size:1.05rem;letter-spacing:-.02em;line-height:1.1;white-space:nowrap}.appbar-brand .eyebrow{font-size:10px}.ragbaz-appbar__panel .account{display:grid;gap:.45rem;align-items:stretch;font-size:.85rem}.ragbaz-appbar__panel .account .email{font-weight:650;overflow-wrap:anywhere}.ragbaz-appbar__panel .account :is(button,select){width:100%;border:1px solid var(--line);border-radius:.4rem;background:var(--surface);color:var(--ink);padding:.45rem .55rem;font:inherit}.ragbaz-appbar__panel .account .time-zone{display:grid;gap:.25rem}.ragbaz-appbar__panel .account .status{font-size:.78rem;color:var(--muted)}.ragbaz-appbar__panel mcp-access,.ragbaz-appbar__panel [data-mcp]{display:block}.eyebrow{margin:0;font:600 12px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.12em;color:var(--muted)}h1{margin:4px 0 8px;font-size:40px;line-height:1.1}.lede{margin:0 0 40px;max-width:60ch;color:var(--muted);line-height:1.5}h2{font-size:18px;margin:0 0 16px}.cards{list-style:none;margin:0;padding:0;display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}.card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px}.card h3{margin:0 0 8px;font-size:18px}.card p{margin:0 0 12px;color:var(--muted);line-height:1.5}.dash-header{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;margin-bottom:32px}.muted{color:var(--muted)}.mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px}.hint{color:var(--muted);font-size:14px;margin:8px 0 0}.frog-filters{display:flex;align-items:end;flex-wrap:wrap;gap:12px;margin:12px 0}.frog-filters>label,.frog-filters>div{flex:1 1 180px;min-width:0}.frog-filters select{margin-top:6px}.frog-filters .frog-completed{display:flex;align-items:center;gap:8px;padding-bottom:10px}.frog-completed input{width:auto}.frog-lanes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:16px}.frog-lane{min-width:0;border:1px solid var(--line);border-radius:8px;padding:12px}.frog-lane h5{margin:0 0 12px;font-size:14px}.frog-task{border-top:1px solid var(--line);padding:12px 0;overflow-wrap:anywhere}.frog-task summary{cursor:pointer;line-height:1.6}.frog-task p{font-size:13px;line-height:1.5}@media(max-width:1000px){.frog-lanes{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.frog-lanes{grid-template-columns:minmax(0,1fr)}}.panel{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px;margin:0 0 24px}.panel h2,.panel h3{margin-top:0}label{display:block;font-size:14px;font-weight:600;margin:12px 0 6px}input,select,textarea{font:inherit;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:9px 11px;width:100%}input:focus-visible,select:focus-visible,textarea:focus-visible,button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}button{font:inherit;font-size:15px;cursor:pointer;border-radius:8px;padding:9px 14px;border:1px solid var(--line);background:var(--surface);color:var(--ink)}button.primary{background:var(--accent);border-color:var(--accent);color:var(--bg);font-weight:600}button.link{border:0;background:none;color:var(--accent);padding:8px 0}button:disabled{opacity:.6;cursor:default}.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.row input{flex:1 1 200px;width:auto}.row select{width:auto}.signin{max-width:460px}.signin button.link{text-align:start}.signin form button.primary{margin-top:12px;width:100%}.language{margin-top:12px}.language select{max-width:26rem}[dir=rtl] :is(code,pre,time,input[type=email],input[type=url]){direction:ltr;unicode-bidi:isolate}.status{font-size:14px;margin:8px 0 0;min-height:1em}.status.error{color:#c0392b}.status.sent{color:#2e7d32}@media(prefers-color-scheme:dark){.status.error{color:#ff8a80}.status.sent{color:#9ccc65}}.account{display:flex;gap:12px;align-items:center;flex-wrap:wrap;font-size:15px}.account .email{font-weight:600;word-break:break-all}.account .time-zone{display:inline-flex;gap:6px;align-items:center}.account .time-zone select{max-width:14rem;font:inherit}.card-head{display:flex;justify-content:space-between;align-items:center;gap:8px}.badge{font-size:12px;font-weight:600;letter-spacing:.04em;padding:2px 8px;border-radius:999px;background:var(--accent);color:var(--bg)}.instances{list-style:none;padding:0;margin:0 0 12px;display:grid;gap:8px}button.instance{width:100%;text-align:left;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}.requests .done{color:var(--muted);font-size:14px;margin:0 0 8px}.request-form textarea{margin-bottom:8px}.add-instance{margin-top:8px}.instance-view .back{margin-bottom:8px}.instance-head h2{margin:4px 0;font-size:32px}.instance-head .mono{margin:0 0 12px}.members{width:100%;border-collapse:collapse;margin-bottom:8px}.members td{padding:8px 0;border-bottom:1px solid var(--line);vertical-align:top;word-break:break-all}.members td:last-child{text-align:right}.role{display:inline-flex;align-items:center;gap:2px;margin:0 0 4px 6px;padding:2px 4px 2px 8px;border:1px solid var(--line);border-radius:999px;font-size:13px}.role .x{border:0;background:none;padding:0 4px;font-size:15px;line-height:1;color:var(--muted)}.activity{list-style:none;padding:0;margin:0}.activity li{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:8px 0;border-bottom:1px solid var(--line);font-size:14px}.activity time{color:var(--muted);white-space:nowrap}.tabs{display:flex;gap:4px;flex-wrap:wrap;margin:4px 0 12px}.tab{padding:6px 12px;font-size:14px}.tab.active{border-color:var(--accent);color:var(--accent);font-weight:600}.facts{display:grid;grid-template-columns:max-content 1fr;gap:6px 16px;margin:0}.facts dt{color:var(--muted)}.facts dd{margin:0}.live-list,.requests-list{list-style:none;padding:0;margin:0}.live-list li{display:flex;flex-direction:column;gap:2px;padding:8px 0;border-bottom:1px solid var(--line);font-size:14px}.requests-list .request{padding:12px 0;border-bottom:1px solid var(--line)}.requests-list .request.handled{opacity:.7}.quote{margin:6px 0;padding-left:10px;border-left:3px solid var(--line);color:var(--muted);white-space:pre-wrap}.requests-list .row{margin-top:8px}body{line-height:1.55}.form-fields{border:0;margin:0;padding:0;min-width:0}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}button,input,select{min-height:44px}a:focus-visible,[tabindex]:focus-visible{outline:2px solid var(--accent);outline-offset:4px}.skip-link{position:absolute;top:-100px;left:24px;z-index:5;background:var(--surface);padding:12px}.skip-link:focus{top:8px}.dash-header{padding-bottom:24px;border-bottom:1px solid var(--line);align-items:center}.dash-header h1{font-size:28px;letter-spacing:-.04em}.dash-header .eyebrow span{font-size:22px;color:var(--accent);vertical-align:middle}.overview-intro{margin:40px 0 32px;max-width:680px}.overview-intro h2{font-size:clamp(26px,4vw,40px);line-height:1.15;letter-spacing:-.035em;margin:12px 0}.cards{margin-bottom:32px;align-items:start}.card{border-top:3px solid var(--accent);padding:24px}.instance-head{margin:16px 0 28px;max-width:850px}.instance-head h2{font-size:42px;letter-spacing:-.04em}.workspace{padding:28px}.workspace>.card-head{align-items:flex-start;gap:20px}.workspace h3{font-size:23px;letter-spacing:-.025em;margin:8px 0 24px}.workspace .tabs{gap:20px;border-bottom:1px solid var(--line);margin-bottom:24px;flex-wrap:nowrap}.workspace .tab{border:0;border-radius:0;border-bottom:3px solid transparent;background:transparent;padding:10px 4px}.workspace .tab.active{border-bottom-color:var(--accent)}.work-toolbar{display:grid;grid-template-columns:minmax(0,1fr) 180px;gap:16px}.work-toolbar label{margin-top:0}.empty-state{padding:40px 20px;background:var(--bg);border:1px dashed var(--line);border-radius:8px;color:var(--muted);text-align:center}.change-sets{list-style:none;padding:0;margin:20px 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.change-card,.suite-card{border:1px solid var(--line);border-radius:8px;padding:20px;min-width:0;overflow-wrap:anywhere}.change-card h4{font-size:18px;margin:16px 0}.change-card .mono{color:var(--muted)}.state-label{display:inline-block;border:1px solid var(--line);border-radius:5px;padding:3px 8px;font-size:12px;color:var(--muted)}.change-facts{display:flex;gap:28px;flex-wrap:wrap;margin:0;font-size:14px}.change-facts dt{color:var(--muted);font-size:12px}.change-facts dd{margin:3px 0 0}.attention-reason{margin:18px 0 0;border-top:1px solid var(--line);padding-top:12px;font-size:13px}.stale-notice{border-left:3px solid #a87925;padding:12px 16px;background:var(--bg);font-size:14px}.observation{margin-top:20px}.agenda-entry{border:1px solid var(--line);padding:16px;margin:16px 0;border-radius:8px;display:flex;justify-content:space-between;gap:16px;align-items:center}.agenda-entry h4{margin:0}.agenda-overview{padding:0;list-style:none}.agenda-overview>li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr) minmax(0,1.5fr);gap:16px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line)}.daily-agenda{overflow-wrap:anywhere}.agenda-reading{display:grid;grid-template-columns:minmax(0,1fr) minmax(180px,.4fr);gap:28px}.agenda-roadmap>h4{font-size:21px}.agenda-task,.agenda-concept{padding:12px 0;border-bottom:1px solid var(--line)}.agenda-task summary,.agenda-concept summary{cursor:pointer}.agenda-priority{font-weight:600}.agenda-priority.p0{color:var(--priority-p0)}.agenda-priority.p1{color:var(--priority-p1)}.agenda-priority.p2{color:var(--priority-p2)}.agenda-priority.p3{color:var(--priority-p3)}.agenda-task summary:focus-visible,.agenda-concept summary:focus-visible{outline:2px solid var(--accent);outline-offset:3px}.agenda-task h5,.agenda-reading h5{margin:16px 0 8px;font-size:14px}.agenda-scope{white-space:pre-wrap}.agenda-concept{font-size:14px}.agenda-concept summary{position:relative;color:var(--accent);text-decoration:underline dotted}.agenda-tooltip{position:absolute;bottom:calc(100% + 8px);right:0;max-width:80vw;width:260px;background:var(--ink);color:var(--surface);padding:12px;border-radius:6px;opacity:0;visibility:hidden;pointer-events:none;z-index:2;transition:opacity .18s,visibility .18s}.agenda-concept summary:hover .agenda-tooltip,.agenda-concept summary:focus-visible .agenda-tooltip{opacity:1;visibility:visible}@media(max-width:700px){.agenda-entry{align-items:flex-start;flex-direction:column}.agenda-overview>li,.agenda-reading{grid-template-columns:minmax(0,1fr);gap:8px}.agenda-tooltip{left:0;right:auto}}@media(prefers-reduced-motion:reduce){.agenda-tooltip{transition:none}}.suite-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:20px 0}.suite-card h4{margin:0;font-size:17px}.suite-card p{font-size:14px;color:var(--muted);margin:8px 0 16px}.live-list li{padding:18px 0;gap:8px}@media(max-width:600px){.dash{padding:20px 16px 40px}.workspace,.panel,.card{padding:18px}.workspace h3{font-size:20px}.change-sets,.suite-grid{grid-template-columns:1fr}.work-toolbar{grid-template-columns:1fr;gap:8px}.facts{grid-template-columns:1fr;gap:4px}.facts dd{margin-bottom:12px}.workspace>.card-head{flex-wrap:wrap;gap:0}.workspace .tabs{margin-top:16px;flex-wrap:wrap;gap:12px}.role .x{min-width:44px}.mono{overflow-wrap:anywhere}}.credential{border-left:3px solid var(--accent);padding:12px 16px;background:var(--bg);margin-top:12px}.credential textarea{width:100%;box-sizing:border-box;resize:vertical}.holds .hold{display:block;padding:12px 0;border-bottom:1px solid var(--line)}.hold .card-head{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:baseline}.hold-arguments{list-style:none;margin:6px 0;padding:6px 10px;border-left:3px solid var(--line);font-size:13px;overflow-wrap:anywhere}.risk-high,.risk-critical{color:#b3261e;border-color:currentColor}.decision-actions{margin-top:8px}.decision-form{display:flex;flex-direction:column;gap:8px;margin-top:8px;max-width:40rem}.decision-form label{display:flex;flex-direction:column;gap:4px;font-size:14px}.decision-form textarea{font:inherit}button.danger{background:#b3261e;border-color:#b3261e;color:#fff}.decision-applied{color:#2e7d32}.decision-failed,.decision-expired{color:#b3261e}.review-control{margin-top:8px}.decisions-log{margin-top:16px}.decisions-log summary{cursor:pointer;font-weight:600}.hypo{display:grid;gap:1.5rem}.hypo-header{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:1rem}.hypo-header h1{margin:0;font-size:32px}.hypo-sub{color:var(--muted);margin:.25rem 0 0}.hypo-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1rem}.hypo-card{border:1px solid var(--line);border-radius:.5rem;padding:1rem;display:grid;gap:.5rem;background:var(--surface)}.hypo-card-head{display:flex;justify-content:space-between;gap:.5rem;flex-wrap:wrap}.hypo-card-title{font-weight:600}.hypo-card-meta{color:var(--muted);font-size:.875rem;display:flex;flex-wrap:wrap;gap:.75rem}.hypo-card-actions{display:flex;gap:.75rem;flex-wrap:wrap}.hypo-card-actions a,.hypo-card-actions button{font-size:.875rem}.hypo-detail{border:1px solid var(--line);border-radius:.5rem;background:var(--surface);overflow:hidden}.hypo-detail-head{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:.75rem;padding:.75rem 1rem;border-bottom:1px solid var(--line);background:linear-gradient(to bottom,rgba(0,0,0,.01),transparent)}.hypo-detail-head h3{margin:0}.hypo-detail-meta{display:flex;flex-wrap:wrap;gap:.75rem;color:var(--muted);font-size:.875rem}.hypo-tabs{display:flex;gap:.75rem;flex-wrap:wrap;padding:.5rem 1rem 0}.hypo-tab{border:none;background:transparent;padding:.25rem 0;border-bottom:2px solid transparent;font:inherit;cursor:pointer}.hypo-tab[aria-selected=true]{border-color:var(--accent);font-weight:600}.hypo-body{padding:1rem 1.25rem 1.5rem;max-width:80ch}.hypo-body.tufte{font-family:et-book,Palatino,Palatino Linotype,Book Antiqua,Georgia,serif;line-height:1.8}.hypo-body.tufte h1,.hypo-body.tufte h2,.hypo-body.tufte h3{font-weight:400;font-style:italic}.hypo-body.tufte pre{background:var(--bg);padding:.75rem 1rem;overflow-x:auto;border-radius:.25rem}.hypo-body.tufte code{font-family:Iosevka,JetBrains Mono,monospace;font-size:.9em}.hypo-body.tufte table{width:100%;border-collapse:collapse}.hypo-body.tufte th,.hypo-body.tufte td{border:1px solid var(--line);padding:.4rem .6rem}.hypo-json{overflow:auto;white-space:pre}.hypo .syntax-key{color:var(--accent);font-weight:600}.hypo .syntax-string{color:var(--ink)}.hypo .syntax-literal{color:var(--muted);font-style:italic}.hypo-mvh{display:grid;gap:1rem}.hypo-mvh-section h4{margin:.25rem 0 .5rem}.hypo-mvh-section ul{margin:0;padding-left:1.25rem;display:grid;gap:.25rem}.hypo-mvh-section pre{background:var(--bg);padding:.75rem 1rem;overflow-x:auto;border-radius:.25rem}.hypo-empty{color:var(--muted)}@media(max-width:700px){.hypo-body{padding:.75rem}}.update-help{margin-top:.5rem}.update-help summary{cursor:pointer;font-size:.875rem}.update-help p{margin:.5rem 0 0}.time-details{margin-top:.5rem}.time-details summary{cursor:pointer;font-size:.875rem}.time-details p{margin:.5rem 0 0}.frog-activity{margin-top:.75rem}.frog-activity summary{cursor:pointer;font-size:.875rem}.frog-activity-log{width:100%;border-collapse:collapse;font-size:12px;margin-top:.5rem}.frog-activity-log th,.frog-activity-log td{padding:.25rem .4rem;text-align:left;border-bottom:1px solid var(--line)}.frog-activity-log th{color:var(--muted);font-weight:600}.frog-activity-log td button{padding:0;font-size:inherit}.workspace-actions,.keyboard-strip{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem}.keyboard-strip{justify-content:space-between;margin:.35rem 0 .5rem;font-size:.75rem;color:var(--muted)}.keyboard-strip button{display:inline-flex;align-items:center;gap:.35rem;min-height:44px}.ragbaz-appbar__panel .workspace-settings{display:grid;gap:.8rem}.settings-note{margin:0;font-size:.78rem;color:var(--muted)}.settings-field{display:grid;gap:.35rem;font-size:.85rem}.settings-field select{width:100%;min-height:44px;border:1px solid var(--line);border-radius:.4rem;background:var(--surface);color:var(--ink);font:inherit;padding:.4rem}.settings-toggles{display:grid;gap:.6rem}.settings-toggle{display:flex;gap:.55rem;align-items:start;font-size:.82rem}.settings-toggle input{margin-top:.2rem}.settings-toggle span{display:grid;gap:.2rem}.settings-toggle small{color:var(--muted);line-height:1.35}.frog-nav{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;margin:.65rem 0;padding:.4rem .55rem;border:1px solid var(--line);border-radius:.5rem;transition:opacity .16s ease,transform .16s ease}.frog-nav strong{font-size:.8rem;color:var(--muted)}.frog-nav button{min-height:44px}.frog-nav-settings{margin-inline-start:auto;display:inline-flex;align-items:center;gap:.35rem}.frog-nav--hidden{opacity:0;transform:translateY(-120%);pointer-events:none}.frog-settings{max-width:min(30rem,92vw);border:1px solid var(--line);border-radius:.6rem;padding:1rem;color:var(--ink);background:var(--surface)}.frog-settings h5{margin:0 0 .6rem}.frog-settings label{display:flex;gap:.5rem;align-items:center;font-size:.85rem}.frog-settings button{min-height:44px;margin-top:.75rem}.frog-inspector,.change-inspector{border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:.5rem;padding:.85rem 1rem;margin:.75rem 0;background:var(--surface);overflow-wrap:anywhere}.frog-inspector h5,.change-inspector h4{margin:0}.frog-inspector .card-head,.change-inspector .card-head{gap:.75rem}.frog-card-pills{display:flex;flex-wrap:wrap;gap:.3rem;margin:.4rem 0}.frog-task-head,.change-card-actions{display:flex;align-items:center;flex-wrap:wrap;gap:.35rem;margin:.4rem 0}.frog-inspect,.change-inspect{display:inline-flex;align-items:center;gap:.3rem;min-height:44px}.frog-inspect .ragbaz-icon,.change-inspect .ragbaz-icon,.keyboard-strip .ragbaz-icon{width:1rem;height:1rem}.change-card-actions .review-control{margin-top:0}[data-nav-record]:focus-visible{outline:3px solid var(--accent);outline-offset:2px}details>summary{min-height:32px}@media(forced-colors:active){.frog-nav,.frog-inspector,.change-inspector,.frog-settings{color:CanvasText;background:Canvas;border-color:CanvasText}[data-nav-record]:focus-visible{outline-color:Highlight}}@media(prefers-reduced-motion:reduce){.frog-nav{transition:none}}@media print{.frog-nav,.keyboard-strip,.workspace-actions,.frog-inspect,.change-inspect{display:none}}.page{display:grid;gap:24px}.page>.panel{margin:0}.page-head h1{font-size:32px}.page-head p{max-width:70ch;line-height:1.5;margin:0}.page-index{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:12px;font-size:14px}.section-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:12px}.section-head h2{margin:0}a.button{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);text-decoration:none;white-space:nowrap}.chip{display:inline-block;font-size:12px;font-weight:600;padding:2px 10px;border-radius:999px;border:1px solid var(--line);color:var(--muted);white-space:nowrap}.chip-ok{color:var(--accent);border-color:color-mix(in srgb,var(--accent) 45%,transparent);background:color-mix(in srgb,var(--accent) 10%,transparent)}.chip-warn{color:#8a5a00;border-color:#d9b44a;background:color-mix(in srgb,#d9b44a 16%,transparent)}@media(prefers-color-scheme:dark){.chip-warn{color:#e6c46a}}.pill{display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:600;line-height:1.4;padding:2px 10px;border-radius:999px;border:1px solid var(--line);white-space:nowrap}.pill-danger{color:#8c1d18;border-color:#d08b86;background:color-mix(in srgb,#b3261e 13%,transparent)}.pill-warn{color:#7a4f00;border-color:#d9b44a;background:color-mix(in srgb,#d9b44a 18%,transparent)}.pill-info{color:var(--accent);border-color:color-mix(in srgb,var(--accent) 45%,transparent);background:color-mix(in srgb,var(--accent) 10%,transparent)}.pill-ok{color:#1b6b2f;border-color:#7fbd8c;background:color-mix(in srgb,#2e7d32 10%,transparent)}@media(prefers-color-scheme:dark){.pill-danger{color:#ffb4ab;border-color:#a8554f}.pill-warn{color:#f0d27a;border-color:#8a7333}.pill-ok{color:#9ccc65;border-color:#4f7c45}}.nav-badge{margin-inline-start:6px;vertical-align:middle}.attention-counts{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.attention-checked{margin:4px 0 12px}.attention-list{list-style:none;margin:0;padding:0;display:grid;gap:10px}.attention-item{background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--line);border-radius:8px;padding:12px 16px}.attention-item p{margin:6px 0 0}.attention-item.attention-action-required{border-left-color:#b3261e}.attention-item.attention-degraded{border-left-color:#d9b44a}.attention-item.attention-info{border-left-color:var(--accent)}.attention-head{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.attention-meta{display:flex;gap:6px 14px;flex-wrap:wrap;font-size:13px}.attention-source{font-size:14px}.key-card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px;scroll-margin-top:88px}.key-card-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}.key-card-head h2{margin:0;font-size:20px}.key-summary{color:var(--muted);line-height:1.5;margin:8px 0 16px;max-width:75ch}.key-card>*+*{margin-top:12px}.key-card .row label.grow{flex:1 1 280px;display:grid;gap:4px}.key-card input[readonly]{width:100%;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px}.key-facts{border-collapse:collapse;width:100%;font-size:15px}.key-facts th{text-align:start;font-weight:600;padding-block:6px;padding-inline:0 16px;vertical-align:top;white-space:nowrap;width:1%}.key-facts td{padding:6px 0;line-height:1.5}.access{grid-template-columns:minmax(0,1fr);overflow-wrap:break-word}.key-card fieldset{min-width:0}@media(max-width:480px){.key-facts,.key-facts tbody,.key-facts tr,.key-facts th,.key-facts td{display:block;width:auto}.key-facts th{padding:6px 0 0}.key-facts td{padding-top:0}}.key-list{list-style:none;margin:0;padding:0}.key-list>li{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:space-between;padding:10px 0;border-top:1px solid var(--line)}.key-list>li>div{flex:1 1 260px;line-height:1.5}.scopes{border:1px solid var(--line);border-radius:8px;padding:8px 14px 12px}.scopes legend{font-weight:600;padding:0 4px}.scopes label{display:flex;gap:8px;align-items:center;margin-top:4px}.scopes input,.key-card label>input[type=checkbox]{min-height:auto;width:auto}.once{border:2px solid var(--accent);border-radius:8px;padding:4px 14px}.once pre{overflow-x:auto}details.how>summary{cursor:pointer;color:var(--accent)}details.how ol{line-height:1.6}details.how label{display:block;margin:8px 0}.needs-list{list-style:none;margin:0;padding:0;display:grid;gap:8px}.needs-list>li{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--line);border-radius:8px;padding:12px 16px}.needs-list>li p{margin:4px 0 0}.needs-list>li.needs-urgent{border-left-color:#b3261e}.needs-list>li.needs-warn{border-left-color:#d9b44a}.needs-list>li.needs-info{border-left-color:var(--accent)}.all-clear{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:12px 16px;margin:0}.instance-strip{list-style:none;margin:0;padding:0;display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}.instance-tile{display:grid;gap:6px;justify-items:start;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px;color:var(--ink);text-decoration:none}.instance-tile:hover,.instance-tile:focus-visible{border-color:var(--accent)}.ragbaz-appbar__panel .account-links{list-style:none;margin:0;padding:0;display:grid;gap:.35rem}.ragbaz-appbar__panel .account-links a{display:block;padding:.5rem .55rem;border:1px solid var(--line);border-radius:.4rem;text-decoration:none;color:var(--ink)}.ragbaz-appbar__panel .account-links a[aria-current=page]{border-color:var(--accent);color:var(--accent)}a.button.primary{background:var(--accent);border-color:var(--accent);color:var(--bg);font-weight:600}.instance-chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 0}.instance-about{margin-top:12px}.instance-about p{margin:8px 0}.instance-sections{display:flex;flex-wrap:wrap;gap:4px;border-bottom:1px solid var(--line);margin:0 0 20px}.instance-sections a{padding:10px 14px;text-decoration:none;color:var(--muted);border-bottom:2px solid transparent;margin-bottom:-1px}.instance-sections a[aria-current=page]{color:var(--accent);border-bottom-color:var(--accent);font-weight:600}.section-lede{margin:0 0 16px;max-width:75ch}.history-exports{list-style:none;padding:0;display:grid;gap:.5rem}.history-opened details{border-top:1px solid var(--line);padding:.5rem 0}.history-opened ol{padding-left:1.25rem}.history-text{white-space:pre-wrap}.key-list{list-style:none;padding:0;display:grid;gap:.75rem}.copyable{-webkit-user-select:all;user-select:all;overflow-wrap:anywhere}.case-form{display:grid;gap:14px;justify-items:start;border-top:1px solid var(--line);padding-top:14px}.case-form form{display:grid;gap:14px;justify-items:start;width:100%}.case-form label:not(.case-check){display:grid;gap:4px;width:100%;max-width:40rem}.case-form p{margin:0}.case-check{display:flex;gap:8px;align-items:baseline}.case-fingerprint{font-size:1.15rem;line-height:1.7}.case-opened{border-top:2px solid var(--accent);padding-top:14px;display:grid;gap:12px;justify-items:start}.case-opened>*{width:100%}.case-opened>button{width:auto}.case-opened h3{margin:0}.hw-tabs{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap;margin:1rem 0}.hw-tabs [aria-selected=true]{font-weight:600;border-bottom:2px solid var(--ink)}.hw-tabs input{margin-left:auto;min-width:12rem}.hw-list{list-style:none;padding:0;margin:0;display:grid;gap:.75rem}.hw-project{border:1px solid var(--line);border-radius:.5rem;padding:.75rem 1rem;background:var(--surface)}.hw-row{display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap}.hw-main{display:flex;flex-wrap:wrap;gap:.35rem .5rem;align-items:baseline;min-width:0;flex:1 1 20rem}.hw-key{font-size:1.05rem}.hw-state{text-transform:capitalize;color:var(--muted)}.hw-goal,.hw-next,.hw-meta{flex-basis:100%}.hw-meta{display:flex;flex-wrap:wrap;gap:.25rem 1rem;font-size:.85rem}.hw-actions{display:flex;gap:.5rem;align-items:flex-start}.hw-signal{font-size:.75rem;padding:.05rem .45rem;border-radius:999px;border:1px solid var(--line)}.hw-urgent{border-color:#b3261e;color:#b3261e}.hw-warn{border-color:#8a5a00;color:#8a5a00}.hw-ok{color:var(--muted)}.hw-history ol{margin:.5rem 0;padding-left:1.25rem;font-size:.9rem}.hw-history li:not(.hw-changed){color:var(--muted)}.hw-compare{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap}.hw-diff{display:grid;gap:.25rem;margin:.5rem 0 0}.hw-diff>div{display:grid;grid-template-columns:9rem 1fr;gap:.5rem}.hw-diff dt{color:var(--muted);text-transform:capitalize}.hw-diff dd{margin:0}.hw-diff ins{text-decoration:none;color:#1e6b2f}.hw-diff del{color:#b3261e}.hw-brief{margin-top:.5rem;border-top:1px dashed var(--line);padding-top:.5rem}.hw-brief-head{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap}.hw-brief-head span{margin-right:auto}.hw-brief pre{white-space:pre-wrap;max-height:24rem;overflow:auto;font-size:.85rem}.hw-error{color:#b3261e}.recovery-codes ol{display:grid;grid-template-columns:repeat(auto-fit,minmax(17rem,1fr));gap:.4rem 1.5rem;padding-left:2rem}.recovery-codes code{font-size:1rem;letter-spacing:.04em;-webkit-user-select:all;user-select:all;white-space:nowrap}.recovery-saved{display:flex;align-items:center;gap:.5rem;margin:.75rem 0}.recovery-saved input{width:auto}", Gw = ["blocked", "failed", "denied", "not_ready", "changes_requested"], Kw = ["stale", "unavailable", "degraded", "pending", "waiting", "expired", "unreviewed", "review_required"], Vw = ["passed", "ready", "merged", "done", "released", "approved", "applied"], Zw = ["running", "starting", "active", "in-progress", "in_progress", "review", "evidence", "queued", "sent"];
async function $w(s, l) {
  var u;
  const d = (u = globalThis.navigator) == null ? void 0 : u.clipboard;
  if (!d || typeof d.writeText != "function") return { ok: !1, reason: "unavailable" };
  try {
    return await d.writeText(s), { ok: !0 };
  } catch {
    return { ok: !1, reason: "denied" };
  }
}
function Yg(s) {
  return Gw.includes(s) ? "danger" : Kw.includes(s) ? "warning" : Vw.includes(s) ? "success" : Zw.includes(s) ? "active" : "neutral";
}
function Pw({ current: s, previous: l, threshold: d = 8, grace: u = 60, minScroll: h = 100, pointerInside: m = !1, focusInside: R = !1, menusOpen: w = 0 }) {
  if (!(Math.abs(s - l) < d && s > u))
    return s > l && s > h && !m && !R && w === 0;
}
const Xw = {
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
  return /* @__PURE__ */ r.jsx("svg", { className: `ragbaz-icon ${l}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", focusable: "false", children: Xw[s] });
}
function Jw(s) {
  return s === "merged" ? "merge" : s === "draft" || s === "planned" || s === "idea" ? "draft" : ["closed", "failed", "denied", "abandoned", "blocked", "stopped"].includes(s) ? "close" : ["passed", "ready", "approved", "applied", "done", "released", "finished"].includes(s) ? "check" : ["unknown", "unavailable"].includes(s) ? "unknown" : "clock";
}
function or({ state: s, label: l, source: d, category: u = "state" }) {
  const h = u === "risk" ? { low: "success", medium: "warning", high: "danger", critical: "danger", unknown: "neutral" }[s] ?? "neutral" : u === "priority" ? { low: "neutral", normal: "neutral", high: "warning", critical: "danger", p0: "danger", p1: "warning", p2: "active", p3: "neutral" }[s] ?? "neutral" : s === "merged" ? "merged" : s === "draft" ? "neutral" : s === "closed" ? "closed" : s === "open" ? "success" : s === "ongoing" ? "active" : Yg(s);
  return /* @__PURE__ */ r.jsxs("span", { className: "ragbaz-status-pill", "data-tone": h, "data-state": s, "data-category": u, "aria-label": d ? `${d}: ${l ?? s}` : void 0, children: [
    /* @__PURE__ */ r.jsx(Ea, { name: u === "risk" || u === "priority" ? s === "unknown" ? "unknown" : "issue" : Jw(s) }),
    /* @__PURE__ */ r.jsx("span", { children: l ?? s.replaceAll("_", " ") })
  ] });
}
function ku({ open: s, title: l, children: d, onClose: u }) {
  const h = G.useRef(null), m = G.useId();
  return G.useEffect(() => {
    const R = h.current;
    s && R && !R.open && R.showModal(), !s && (R != null && R.open) && R.close();
  }, [s]), /* @__PURE__ */ r.jsxs("dialog", { ref: h, className: "ragbaz-inspector", "aria-labelledby": m, onClose: () => {
    s && u();
  }, children: [
    /* @__PURE__ */ r.jsxs("header", { className: "ragbaz-inspector-header", children: [
      /* @__PURE__ */ r.jsx("h2", { id: m, children: l }),
      /* @__PURE__ */ r.jsx("button", { type: "button", autoFocus: !0, onClick: () => {
        var R;
        return (R = h.current) == null ? void 0 : R.close();
      }, children: "Close" })
    ] }),
    s && d
  ] });
}
function Iw({ value: s, label: l, successText: d = "Copied", failureText: u = "Copy unavailable — select manually", className: h = "" }) {
  const [m, R] = G.useState("idle"), w = G.useRef(null);
  G.useEffect(() => () => {
    w.current && clearTimeout(w.current);
  }, []);
  async function p() {
    const b = await $w(s);
    w.current && clearTimeout(w.current), R(b.ok ? "copied" : "failed"), w.current = setTimeout(() => R("idle"), 2200);
  }
  return /* @__PURE__ */ r.jsxs("span", { className: `ragbaz-copy-control ${h}`, children: [
    /* @__PURE__ */ r.jsx("button", { className: "ragbaz-copy-button", type: "button", "aria-label": l, title: l, onClick: () => void p(), children: /* @__PURE__ */ r.jsx(Ea, { name: m === "copied" ? "check" : m === "failed" ? "close" : "copy" }) }),
    m === "idle" ? null : /* @__PURE__ */ r.jsx("span", { className: "ragbaz-copy-status", role: "status", "aria-live": "polite", children: m === "copied" ? d : u })
  ] });
}
function xu({ command: s, label: l = "terminal command", description: d, inline: u = !1, className: h = "" }) {
  const m = /* @__PURE__ */ r.jsx(Iw, { value: s, label: `Copy ${l}` });
  return u ? /* @__PURE__ */ r.jsxs("span", { className: `ragbaz-terminal-command ragbaz-terminal-command-inline ${h}`, role: "group", "aria-label": l, children: [
    /* @__PURE__ */ r.jsx(Ea, { name: "terminal", className: "ragbaz-command-glyph" }),
    /* @__PURE__ */ r.jsx("code", { className: "ragbaz-command-text", children: s }),
    m
  ] }) : /* @__PURE__ */ r.jsxs("div", { className: `ragbaz-terminal-command ragbaz-terminal-command-block ${h}`, role: "group", "aria-label": l, children: [
    d ? /* @__PURE__ */ r.jsx("p", { className: "ragbaz-command-description", children: d }) : null,
    /* @__PURE__ */ r.jsxs("div", { className: "ragbaz-command-line", children: [
      /* @__PURE__ */ r.jsx(Ea, { name: "terminal", className: "ragbaz-command-glyph" }),
      /* @__PURE__ */ r.jsx("pre", { children: /* @__PURE__ */ r.jsx("code", { className: "ragbaz-command-text", children: s }) }),
      m
    ] })
  ] });
}
G.createContext(null);
function Fw({ open: s, title: l, onClose: d, mode: u, children: h, inlineClassName: m = "", inlineStyle: R, focusRestoreSelector: w, notFound: p = !1, notFoundContent: b }) {
  const k = G.useRef(!1);
  return G.useEffect(() => {
    if (k.current && !s && w) {
      const v = document.querySelector(w);
      v == null || v.focus();
    }
    k.current = s;
  }, [s, w]), !s || u === "tab" ? null : p ? u === "modal" ? /* @__PURE__ */ r.jsx(ku, { open: !0, title: `${l} (not found)`, onClose: d, children: b ?? /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Not found in this snapshot." }) }) : /* @__PURE__ */ r.jsx(
    "section",
    {
      className: m,
      "aria-label": `${l} (not found)`,
      tabIndex: -1,
      style: R,
      onKeyDown: (v) => {
        v.key === "Escape" && (v.preventDefault(), d());
      },
      children: b ?? /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Not found in this snapshot." })
    }
  ) : u === "modal" ? /* @__PURE__ */ r.jsx(ku, { open: s, title: l, onClose: d, children: h }) : /* @__PURE__ */ r.jsx(
    "section",
    {
      className: m,
      "aria-label": l,
      tabIndex: -1,
      style: R,
      onKeyDown: (v) => {
        v.key === "Escape" && (v.preventDefault(), d());
      },
      children: h
    }
  );
}
Hg.createElement;
const fg = Hg.createElement, Ww = {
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
function hg({ tone: s = "neutral", title: l, children: d, className: u = "", role: h, as: m = "div" }) {
  const R = Ww[s] ?? Yg(s), w = R === "danger" ? "alert" : "status";
  return fg(m, {
    className: ["ragbaz-state-notice", `ragbaz-state-notice--${R}`, u].filter(Boolean).join(" "),
    "data-tone": R,
    role: h === null ? void 0 : h ?? w
  }, l == null ? null : fg("strong", { className: "ragbaz-state-notice-title" }, l), d ?? null);
}
const Qg = "ragbaz.language", eS = "lang", wr = "sv", nS = Object.freeze([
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
].map(Object.freeze)), wu = new Map(nS.map((s) => [s.code, s])), rr = { hr: "bs", sr: "bs", ku: "kmr", sme: "se", fkv: "fit", rmn: "rom", rmf: "rom", "zh-hans": "zh", "zh-cn": "zh", "zh-sg": "zh", "zh-hant": null, "zh-tw": null, "zh-hk": null }, pg = (s) => wu.get(s) || null;
function du(s) {
  if (typeof s != "string" || s.length > 35 || !/^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$/.test(s)) return null;
  const l = s.toLowerCase();
  if (l in rr) return rr[l];
  if (wu.has(l)) return l;
  const d = l.split("-")[0];
  return d in rr ? rr[d] : wu.has(d) ? d : null;
}
function tS({ url: s = null, stored: l = null, browser: d = [], available: u = [wr], defaultLanguage: h = "en" } = {}) {
  const m = s ? du(new URL(s, "https://x.invalid").searchParams.get(eS) || "") : null;
  if (m) return { code: m, source: "url" };
  const R = du(l || "");
  if (R) return { code: R, source: "stored" };
  for (const w of d) {
    const p = du(w);
    if (p && u.includes(p)) return { code: p, source: "browser" };
  }
  return { code: u.includes(h) ? h : u[0] || wr, source: "default" };
}
function Gg(s, l) {
  const d = pg(s) || pg(wr), u = [d.code, ...d.fallback, wr].filter((h, m, R) => R.indexOf(h) === m);
  return l ? u.filter((h) => l.includes(h)) : u;
}
const Kg = /* @__PURE__ */ Object.assign({ "./locales/ar.json": () => Promise.resolve().then(() => ez).then((s) => s.default), "./locales/de.json": () => Promise.resolve().then(() => tz).then((s) => s.default), "./locales/es.json": () => Promise.resolve().then(() => iz).then((s) => s.default), "./locales/fi.json": () => Promise.resolve().then(() => oz).then((s) => s.default), "./locales/fr.json": () => Promise.resolve().then(() => lz).then((s) => s.default), "./locales/ru.json": () => Promise.resolve().then(() => uz).then((s) => s.default), "./locales/zh.json": () => Promise.resolve().then(() => fz).then((s) => s.default) }), aS = (s) => `./locales/${s}.json`, Vg = ["en", "sv", ...Object.keys(Kg).map((s) => s.slice(10, -5))], iS = "dash.language", gg = (s) => {
  try {
    return localStorage.getItem(s);
  } catch {
    return null;
  }
}, sS = (s) => {
  try {
    localStorage.setItem(Qg, s);
  } catch {
  }
};
function oS() {
  if (typeof location > "u") return "en";
  const { code: s, source: l } = tS({
    url: location.href,
    stored: gg(Qg) ?? gg(iS),
    browser: navigator.languages ?? [navigator.language],
    available: Vg
  });
  return l === "url" && sS(s), s;
}
let As = null;
const rS = /* @__PURE__ */ new Set(), lS = (s) => {
  As = s, rS.forEach((l) => l());
};
function cS(s) {
  const l = Gg(s, Vg)[0] ?? "en", d = Kg[aS(l)];
  return d ? (d().then((u) => {
    (As == null ? void 0 : As.chosen) === s && lS({ chosen: s, shown: l, texts: u });
  }, () => {
  }), { chosen: s, shown: "en", texts: null }) : { chosen: s, shown: l, texts: null };
}
const uS = () => As ?? (As = cS(oS())), dS = () => Gg(uS().chosen).map((s, l) => l ? `${s};q=${(1 - l / 10).toFixed(1)}` : s).join(", ");
function Zg(s) {
  const l = new URL(location.href);
  s(l.searchParams), history.replaceState(null, "", l.pathname + l.search + l.hash);
}
function $g(s, l, d) {
  const u = new URL(location.href);
  return u.searchParams.set("view", s), u.searchParams.set(l, d), u.pathname + u.search + u.hash;
}
function mg(s, l) {
  Zg((d) => d.set(s, l));
}
function fS(s) {
  Zg((l) => l.delete(s));
}
const Rs = "UTC", Oa = G.createContext(Rs), Pg = () => G.useContext(Oa), vg = /* @__PURE__ */ new Map();
function Xg(s, l) {
  let d = vg.get(l);
  d || (d = new Intl.DateTimeFormat("en-US", {
    timeZone: l,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }), vg.set(l, d));
  const u = {};
  for (const h of d.formatToParts(s)) u[h.type] = h.value;
  return u.hour === "24" && (u.hour = "00"), u;
}
const yg = /* @__PURE__ */ new Map();
function bg(s, l, d, u) {
  var R;
  const h = `${l}|${d}|${u}`;
  let m = yg.get(h);
  return m || (m = new Intl.DateTimeFormat(d, { timeZone: l, timeZoneName: u }), yg.set(h, m)), ((R = m.formatToParts(s).find((w) => w.type === "timeZoneName")) == null ? void 0 : R.value) ?? "";
}
function hS(s, l) {
  if (l === Rs) return "UTC";
  for (const u of ["en-GB", "en-US"]) {
    const h = bg(s, l, u, "short");
    if (/^[A-Z]{2,5}$/.test(h) && h !== "GMT") return h;
  }
  const d = bg(s, l, "en-US", "shortOffset").replace(/^GMT/, "").replace("−", "-");
  return d ? `UTC${d}` : "UTC";
}
function Sr(s, l) {
  const d = Xg(s, l);
  return `${d.year}-${d.month}-${d.day} ${d.hour}:${d.minute} ${hS(s, l)}`;
}
function pS(s, l) {
  const d = Xg(s, l);
  return `${d.year}-${d.month}-${d.day}`;
}
const Jg = (s) => typeof s == "number" ? new Date(s * 1e3) : new Date(s);
function qe({ at: s, dateOnly: l = !1 }) {
  const d = Pg(), u = Jg(s);
  if (Number.isNaN(u.getTime())) return /* @__PURE__ */ r.jsx(r.Fragment, { children: String(s) });
  const h = l ? pS(u, d) : Sr(u, d), m = d === Rs ? void 0 : Sr(u, Rs);
  return /* @__PURE__ */ r.jsx("time", { dateTime: u.toISOString(), title: m, children: h });
}
function Ta({ at: s }) {
  const l = Jg(s);
  return Number.isNaN(l.getTime()) ? /* @__PURE__ */ r.jsx(r.Fragment, { children: String(s) }) : /* @__PURE__ */ r.jsx("time", { dateTime: l.toISOString(), children: Sr(l, Rs) });
}
function Ig({ at: s }) {
  const l = Pg(), d = new Date(s * 1e3), u = Math.max(0, Math.round(Date.now() / 1e3 - s));
  if (u >= 86400) return /* @__PURE__ */ r.jsx(qe, { at: s });
  const h = u < 45 ? "just now" : u < 3600 ? `${Math.round(u / 60)} min ago` : `${Math.round(u / 3600)} h ago`;
  return /* @__PURE__ */ r.jsx("time", { dateTime: d.toISOString(), title: Sr(d, l), children: h });
}
function kg({ kind: s }) {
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
const gS = [
  ["idea", "Ideas & ready"],
  ["blocked", "Blocked"],
  ["in_progress", "In progress & review"],
  ["done", "Done & cancelled"]
], lr = {
  idea: "Idea / backlog",
  todo: "Todo / not started",
  blocked: "Blocked",
  in_progress: "In progress",
  review: "Review",
  published: "Published",
  done: "Done",
  cancelled: "Cancelled"
}, mS = (s) => s === "done" || s === "cancelled", xg = (s) => ["p0", "p1", "p2", "p3"].includes(s) ? Number(s[1]) : 9;
function Fg({ data: s, resolveRepository: l, inspection: d = "inline", onNavigationFailure: u, deepLink: h = !0, linkedChangeSets: m }) {
  var x;
  const [R, w] = G.useState(""), [p, b] = G.useState(""), [k, v] = G.useState(""), [D, O] = G.useState(!1), [$, ie] = G.useState(Date.now), [J, je] = G.useState(() => h ? new URLSearchParams(location.search).get("task") : null), [ye] = G.useState(() => h && new URLSearchParams(location.search).has("task")), [Me, Ze] = G.useState(() => {
    try {
      const S = JSON.parse(localStorage.getItem("dash.frog.nav.v1") || "{}");
      return { autoHide: (S == null ? void 0 : S.autoHide) === !0 };
    } catch {
      return { autoHide: !1 };
    }
  }), [se, Te] = G.useState(!1), M = G.useId(), L = G.useRef(null);
  G.useEffect(() => {
    const S = setInterval(() => ie(Date.now()), 5e3);
    return () => clearInterval(S);
  }, []), G.useEffect(() => {
    try {
      localStorage.setItem("dash.frog.nav.v1", JSON.stringify(Me));
    } catch {
    }
  }, [Me]), G.useEffect(() => {
    if (!Me.autoHide) return;
    let S = window.scrollY;
    const U = () => {
      var re;
      const Y = Math.max(0, window.scrollY), B = Pw({ current: Y, previous: S });
      B !== void 0 && ((re = L.current) == null || re.classList.toggle("frog-nav--hidden", B), S = Y);
    };
    return addEventListener("scroll", U, { passive: !0 }), () => {
      var Y;
      removeEventListener("scroll", U), (Y = L.current) == null || Y.classList.remove("frog-nav--hidden");
    };
  }, [Me.autoHide]);
  const V = Date.parse(s.sourceObservedAt ?? ""), pe = $ - V, de = s.stale || !Number.isFinite(V) || pe > 3e4 || pe < -5e3, Ye = [...new Set(s.items.map((S) => S.repository))].sort((S, U) => (S ?? "").localeCompare(U ?? "")), cn = s.items.filter((S) => (D || !mS(S.status)) && (!p || JSON.stringify(S.repository) === p) && (!k || S.priority === k) && (!R || [S.title, S.id, S.repository, S.assignee, ...S.tags].join(" ").toLowerCase().includes(R.toLowerCase()))).sort((S, U) => xg(S.priority) - xg(U.priority) || S.id.localeCompare(U.id)), kn = s.items.map((S) => ({ task: S, at: Date.parse(S.updatedAt || S.statusObservedAt || S.createdAt || "") || 0 })).filter((S) => Number.isFinite(S.at) && S.at > 0).sort((S, U) => U.at - S.at).slice(0, 10), X = J ? s.items.find((S) => S.id === J) ?? null : null, H = ye ? "inline" : d;
  function I(S) {
    requestAnimationFrame(() => {
      var B, re;
      const Y = (((B = L.current) == null ? void 0 : B.getRootNode()) ?? document).getElementById(`${M}-task-${encodeURIComponent(S)}`);
      Y && (Y.open = !0, Y.scrollIntoView({ block: "nearest" }), (re = Y.querySelector("[data-nav-record]")) == null || re.focus());
    });
  }
  G.useEffect(() => {
    if (!J) return;
    if (!s.items.find((U) => U.id === J)) {
      u == null || u(`task ${J} is not in this snapshot`);
      return;
    }
    w(""), b(""), v(""), O(!0), I(J);
  }, []);
  function F(S) {
    if (!s.items.find((Y) => Y.id === S)) {
      u == null || u(`task ${S} is not in this snapshot`);
      return;
    }
    je(S), w(""), b(""), v(""), O(!0), h && mg("task", S), I(S);
  }
  function ke() {
    je(null), h && fS("task");
  }
  function me(S) {
    const U = S && (l == null ? void 0 : l(S));
    return U && U.href.startsWith("/") && !U.href.startsWith("//") && !U.href.includes("\\") ? /* @__PURE__ */ r.jsx("a", { href: U.href, children: U.title }) : S ?? "No repository recorded";
  }
  const Pe = (S) => S.map((U, Y) => /* @__PURE__ */ r.jsxs("span", { children: [
    Y ? ", " : "",
    s.items.some((B) => B.id === U) ? /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => F(U), children: U }) : /* @__PURE__ */ r.jsxs("span", { children: [
      U,
      " (not in this snapshot)"
    ] })
  ] }, U));
  function Qn(S) {
    const U = S.title || S.id;
    return d === "tab" ? /* @__PURE__ */ r.jsxs("a", { className: "link frog-inspect", href: $g("frog-kanban", "task", S.id), target: "_blank", rel: "noopener noreferrer", "aria-label": `Inspect ${U} in a new browser tab`, children: [
      /* @__PURE__ */ r.jsx(Ea, { name: "external" }),
      " Inspect in new tab"
    ] }) : /* @__PURE__ */ r.jsxs("button", { type: "button", className: "link frog-inspect", "data-nav-record": !0, "data-task": S.id, "aria-label": `Inspect ${U}`, onClick: () => {
      je(S.id), h && mg("task", S.id);
    }, children: [
      /* @__PURE__ */ r.jsx(Ea, { name: "inspect" }),
      " Inspect"
    ] });
  }
  const ct = X ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsxs("p", { className: "frog-card-pills", children: [
      /* @__PURE__ */ r.jsx(or, { state: X.status, label: lr[X.status] ?? X.status, source: "Frog snapshot" }),
      /* @__PURE__ */ r.jsx(or, { state: X.priority || "p3", category: "priority" })
    ] }),
    /* @__PURE__ */ r.jsx("p", { className: "mono", children: X.id }),
    /* @__PURE__ */ r.jsx("p", { children: me(X.repository) }),
    X.assignee ? /* @__PURE__ */ r.jsxs("p", { children: [
      "Recorded assignee: ",
      X.assignee,
      "."
    ] }) : null,
    X.unmetDependencies.length ? /* @__PURE__ */ r.jsxs("p", { children: [
      "Unmet dependencies: ",
      Pe(X.unmetDependencies)
    ] }) : null,
    X.dependencies.length ? /* @__PURE__ */ r.jsxs("p", { children: [
      "Depends on: ",
      Pe(X.dependencies)
    ] }) : null,
    X.blocks.length ? /* @__PURE__ */ r.jsxs("p", { children: [
      "Blocks: ",
      Pe(X.blocks)
    ] }) : null,
    X.tags.length ? /* @__PURE__ */ r.jsxs("p", { children: [
      "Tags: ",
      X.tags.join(", ")
    ] }) : null,
    (x = m == null ? void 0 : m[X.id]) != null && x.length ? /* @__PURE__ */ r.jsxs("p", { children: [
      "WeftMark Change Sets: ",
      m[X.id].map((S, U) => /* @__PURE__ */ r.jsxs("span", { children: [
        U ? ", " : "",
        /* @__PURE__ */ r.jsx("a", { href: S.href, title: S.title ?? void 0, children: S.id })
      ] }, S.id))
    ] }) : null,
    /* @__PURE__ */ r.jsxs("dl", { className: "facts", children: [
      /* @__PURE__ */ r.jsx("dt", { children: "Record updated" }),
      /* @__PURE__ */ r.jsx("dd", { children: X.updatedAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        /* @__PURE__ */ r.jsx(qe, { at: X.updatedAt }),
        " · ",
        /* @__PURE__ */ r.jsx(Ta, { at: X.updatedAt })
      ] }) : "Unknown" }),
      /* @__PURE__ */ r.jsx("dt", { children: "Created" }),
      /* @__PURE__ */ r.jsx("dd", { children: X.createdAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        /* @__PURE__ */ r.jsx(qe, { at: X.createdAt }),
        " · ",
        /* @__PURE__ */ r.jsx(Ta, { at: X.createdAt })
      ] }) : "Unknown" }),
      /* @__PURE__ */ r.jsx("dt", { children: "Status observed" }),
      /* @__PURE__ */ r.jsx("dd", { children: X.statusObservedAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        /* @__PURE__ */ r.jsx(qe, { at: X.statusObservedAt }),
        " · ",
        /* @__PURE__ */ r.jsx(Ta, { at: X.statusObservedAt })
      ] }) : "Unknown" })
    ] }),
    /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
      "Native record: ",
      /* @__PURE__ */ r.jsx(xu, { command: `frog --json task info ${X.id}`, label: `Frog native record command for ${X.id}`, inline: !0 })
    ] }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Read-only projection. Claim and edit the task in Frog." })
  ] }) : null;
  return s.status !== "ready" ? /* @__PURE__ */ r.jsxs("section", { "aria-label": "Frog tasks", children: [
    /* @__PURE__ */ r.jsxs("h4", { children: [
      /* @__PURE__ */ r.jsx("span", { className: "factory-icon-inline", children: /* @__PURE__ */ r.jsx(kg, { kind: "frog" }) }),
      " Frog tasks ",
      s.status === "disabled" ? "are disabled" : "are unavailable"
    ] }),
    /* @__PURE__ */ r.jsxs(hg, { tone: "stale", className: "stale-notice", children: [
      s.status === "disabled" ? "The instance reports that its Frog source is disabled. Enable it on Rebekah to publish task snapshots." : "The instance reports that its Frog source is unavailable. Check the local Frog server and source response; this view does not provide a more specific cause.",
      " Task state is unknown, not an empty queue."
    ] })
  ] }) : /* @__PURE__ */ r.jsxs("section", { "aria-label": "Frog tasks", children: [
    /* @__PURE__ */ r.jsxs("h4", { children: [
      /* @__PURE__ */ r.jsx("span", { className: "factory-icon-inline", children: /* @__PURE__ */ r.jsx(kg, { kind: "frog" }) }),
      " Frog tasks ",
      /* @__PURE__ */ r.jsx("span", { className: "state-label", children: "Read-only snapshot" })
    ] }),
    /* @__PURE__ */ r.jsxs("p", { className: de ? "stale-notice" : "hint", role: "status", children: [
      de ? "Stale or unknown source time. Recheck the native task state and ownership before acting. " : "Recently observed task snapshot. ",
      "Source observed ",
      s.sourceObservedAt ? /* @__PURE__ */ r.jsx(qe, { at: s.sourceObservedAt }) : "at an unknown time",
      s.revision !== null ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        " · source revision ",
        /* @__PURE__ */ r.jsx("code", { children: s.revision })
      ] }) : null,
      "."
    ] }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Ideas are backlog items; todo means not started. Assignments and readiness are observations, not active claims or locks. Claim, edit and finish work in Frog." }),
    /* @__PURE__ */ r.jsxs("nav", { className: "frog-nav", "aria-label": "Frog task navigation", ref: L, children: [
      /* @__PURE__ */ r.jsx("strong", { children: "Tasks" }),
      kn.slice(0, 5).map(({ task: S }) => /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => F(S.id), children: S.title }, S.id)),
      /* @__PURE__ */ r.jsxs("button", { type: "button", className: "frog-nav-settings", onClick: () => Te(!0), children: [
        /* @__PURE__ */ r.jsx(Ea, { name: "container" }),
        " Navigation"
      ] })
    ] }),
    /* @__PURE__ */ r.jsx(ku, { open: se, title: "Frog navigation", onClose: () => Te(!1), children: /* @__PURE__ */ r.jsxs("div", { className: "frog-settings", children: [
      /* @__PURE__ */ r.jsxs("label", { children: [
        /* @__PURE__ */ r.jsx("input", { type: "checkbox", checked: Me.autoHide, onChange: (S) => Ze({ autoHide: S.target.checked }) }),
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
        /* @__PURE__ */ r.jsx("tbody", { children: kn.map(({ task: S, at: U }) => /* @__PURE__ */ r.jsxs("tr", { children: [
          /* @__PURE__ */ r.jsx("td", { children: /* @__PURE__ */ r.jsx(Ig, { at: Math.floor(U / 1e3) }) }),
          /* @__PURE__ */ r.jsx("td", { children: /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => F(S.id), children: S.title }) }),
          /* @__PURE__ */ r.jsx("td", { children: lr[S.status] ?? S.status })
        ] }, `${S.id}-${U}`)) })
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: "frog-filters", children: [
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("label", { htmlFor: `${M}-query`, children: "Find a task" }),
        /* @__PURE__ */ r.jsx("input", { id: `${M}-query`, type: "search", value: R, onChange: (S) => w(S.target.value), placeholder: "Title, ID, tag, assignee" })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("label", { htmlFor: `${M}-repository`, children: "Repository" }),
        /* @__PURE__ */ r.jsxs("select", { id: `${M}-repository`, value: p, onChange: (S) => b(S.target.value), children: [
          /* @__PURE__ */ r.jsx("option", { value: "", children: "All repositories" }),
          Ye.map((S) => /* @__PURE__ */ r.jsx("option", { value: JSON.stringify(S), children: S ?? "No repository" }, JSON.stringify(S)))
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("label", { htmlFor: `${M}-priority`, children: "Task priority" }),
        /* @__PURE__ */ r.jsxs("select", { id: `${M}-priority`, value: k, onChange: (S) => v(S.target.value), children: [
          /* @__PURE__ */ r.jsx("option", { value: "", children: "All priorities" }),
          ["p0", "p1", "p2", "p3"].map((S) => /* @__PURE__ */ r.jsx("option", { value: S, children: S.toUpperCase() }, S))
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("label", { className: "frog-completed", children: [
        /* @__PURE__ */ r.jsx("input", { type: "checkbox", checked: D, onChange: (S) => O(S.target.checked) }),
        " Include done and cancelled"
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("p", { className: "hint", "aria-live": "polite", children: [
      "Showing ",
      cn.length,
      " of ",
      s.items.length,
      " recorded tasks."
    ] }),
    /* @__PURE__ */ r.jsx(Fw, { open: !!J, title: X ? `Task: ${X.title}` : "Task details", onClose: ke, mode: H, inlineClassName: "frog-inspector", focusRestoreSelector: J ? `[data-task="${CSS.escape(J)}"]` : void 0, notFound: !!J && !X, notFoundContent: /* @__PURE__ */ r.jsxs("p", { className: "stale-notice", role: "status", children: [
      "That task is not in this snapshot. ",
      /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: ke, children: "Close" })
    ] }), children: X ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsxs("div", { className: "card-head", children: [
        /* @__PURE__ */ r.jsx("h5", { children: X.title }),
        /* @__PURE__ */ r.jsx("button", { type: "button", onClick: ke, children: "Close task" })
      ] }),
      ct
    ] }) : null }),
    cn.length ? /* @__PURE__ */ r.jsx("div", { className: "frog-lanes", children: gS.map(([S, U]) => {
      const Y = cn.filter((B) => B.lane === S);
      return /* @__PURE__ */ r.jsxs("section", { className: "frog-lane", "aria-labelledby": `${M}-${S}`, children: [
        /* @__PURE__ */ r.jsxs("h5", { id: `${M}-${S}`, children: [
          U,
          " ",
          /* @__PURE__ */ r.jsxs("span", { className: "muted", children: [
            "(",
            Y.length,
            ")"
          ] })
        ] }),
        Y.map((B) => /* @__PURE__ */ r.jsxs("details", { className: "frog-task", id: `${M}-task-${encodeURIComponent(B.id)}`, children: [
          /* @__PURE__ */ r.jsxs("summary", { children: [
            /* @__PURE__ */ r.jsx("span", { children: B.title }),
            " ",
            /* @__PURE__ */ r.jsx("span", { className: `agenda-priority ${["p0", "p1", "p2", "p3"].includes(B.priority) ? B.priority : "p3"}`, children: B.priority }),
            /* @__PURE__ */ r.jsx("br", {}),
            /* @__PURE__ */ r.jsx("span", { className: "muted", children: lr[B.status] ?? B.status })
          ] }),
          /* @__PURE__ */ r.jsxs("div", { className: "frog-task-head", children: [
            /* @__PURE__ */ r.jsx(or, { state: B.status, label: lr[B.status] ?? B.status, source: "Frog snapshot" }),
            /* @__PURE__ */ r.jsx(or, { state: B.priority || "p3", category: "priority" }),
            Qn(B)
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
          B.status === "todo" && B.ready && !B.unmetDependencies.length ? /* @__PURE__ */ r.jsx("p", { className: "hint", children: de ? "Readiness observation is stale." : "Source reports ready to start; recheck in Frog." }) : null,
          B.unmetDependencies.length ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Unmet dependencies: ",
            Pe(B.unmetDependencies)
          ] }) : null,
          B.dependencies.length ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Depends on: ",
            Pe(B.dependencies)
          ] }) : null,
          B.blocks.length ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Blocks: ",
            Pe(B.blocks)
          ] }) : null,
          B.tags.length ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Tags: ",
            B.tags.join(", ")
          ] }) : null,
          B.updatedAt ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Record updated ",
            /* @__PURE__ */ r.jsx(qe, { at: B.updatedAt }),
            "."
          ] }) : null,
          B.createdAt ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Created ",
            /* @__PURE__ */ r.jsx(qe, { at: B.createdAt }),
            "."
          ] }) : null,
          B.statusObservedAt ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Status observed ",
            /* @__PURE__ */ r.jsx(qe, { at: B.statusObservedAt }),
            "."
          ] }) : null,
          /* @__PURE__ */ r.jsxs("details", { className: "time-details", children: [
            /* @__PURE__ */ r.jsx("summary", { children: "Exact source times (UTC)" }),
            /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
              "Captured: ",
              s.sourceObservedAt ? /* @__PURE__ */ r.jsx(Ta, { at: s.sourceObservedAt }) : "unknown"
            ] }),
            /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
              "Updated: ",
              B.updatedAt ? /* @__PURE__ */ r.jsx(Ta, { at: B.updatedAt }) : "unknown"
            ] }),
            /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
              "Created: ",
              B.createdAt ? /* @__PURE__ */ r.jsx(Ta, { at: B.createdAt }) : "unknown"
            ] }),
            /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
              "Status observed: ",
              B.statusObservedAt ? /* @__PURE__ */ r.jsx(Ta, { at: B.statusObservedAt }) : "unknown"
            ] })
          ] }),
          /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Native record: ",
            /* @__PURE__ */ r.jsx(xu, { command: `frog --json task info ${B.id}`, label: `Frog native record command for ${B.id}`, inline: !0 })
          ] })
        ] }, B.id))
      ] }, S);
    }) }) : /* @__PURE__ */ r.jsx(hg, { tone: "empty", className: "empty-state", children: s.items.length ? "No recorded tasks match these filters." : "This snapshot records no tasks." })
  ] });
}
const wg = /* @__PURE__ */ new Set(["idea", "blocked", "in_progress", "done"]), Na = (s, l = 200) => typeof s == "string" && s.length <= l, vS = (s) => Array.isArray(s) && s.length <= 100 && s.every((l) => Na(l));
function Wg(s, l, d = Math.floor(Date.now() / 1e3)) {
  if (!s || s.source !== "rebekah-gateway" || s.read_only !== !0 || typeof s.stale != "boolean" || !["ready", "disabled", "unavailable"].includes(s.status) || !Array.isArray(s.items) || !Array.isArray(s.lanes)) return !1;
  if (s.status !== "ready") return s.stale && s.items.length === 0 && s.lanes.length === 0 && s.source_observed_at === null && s.revision === null;
  const u = l(s.source_observed_at);
  if (u === null || u > d + 300 || !Number.isSafeInteger(s.revision) || s.revision < 0 || s.lanes.length !== 4 || new Set(s.lanes.map((m) => m == null ? void 0 : m.id)).size !== 4 || s.lanes.some((m) => !wg.has(m == null ? void 0 : m.id) || !Na(m == null ? void 0 : m.title, 100)) || s.items.length > 1e3) return !1;
  const h = /* @__PURE__ */ new Set();
  for (const m of s.items) {
    if (!m || !Na(m.id) || !m.id || h.has(m.id) || !Na(m.title, 500) || !Na(m.status) || !Na(m.priority) || !wg.has(m.lane) || typeof m.ready != "boolean") return !1;
    h.add(m.id);
    for (const R of ["repository", "assignee"]) if (m[R] !== null && !Na(m[R])) return !1;
    for (const R of ["unmet_dependencies", "dependencies", "blocks", "tags"]) if (!vS(m[R])) return !1;
    for (const R of ["created_at", "updated_at", "status_observed_at"]) if (m[R] !== null && l(m[R]) === null) return !1;
  }
  return !0;
}
function em(s) {
  const l = Date.now() - Date.parse(s.source_observed_at);
  return {
    status: s.status,
    readOnly: !0,
    sourceObservedAt: s.source_observed_at,
    revision: s.revision,
    stale: s.stale || s.status !== "ready" || l > 3e4 || l < -5e3,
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
const yS = (s) => {
  if (typeof s != "string") return null;
  const l = Date.parse(s);
  return Number.isFinite(l) ? Math.floor(l / 1e3) : null;
}, Sg = (s) => s.replace(/:root\b/g, ":host"), jg = {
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
function Pz(s, l) {
  const d = s.shadowRoot ?? s.attachShadow({ mode: "open" });
  d.replaceChildren();
  const u = document.createElement("style");
  u.textContent = Sg(Da) + `
` + Sg(Ma) + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif}`;
  const h = document.createElement("div");
  h.className = "frog-board-standalone", d.append(u, h);
  const m = _a.createRoot(h);
  let R = 0, w, p = null;
  const b = () => m.render(
    /* @__PURE__ */ r.jsx(G.StrictMode, { children: p ? /* @__PURE__ */ r.jsx(Fg, { data: p, inspection: "inline", deepLink: !1 }) : /* @__PURE__ */ r.jsx("p", { className: "status", children: "Loading Frog tasks…" }) })
  );
  async function k() {
    var $, ie;
    const D = ++R;
    let O;
    try {
      const J = await l.load();
      if (D !== R) return;
      Wg(J, yS) ? O = { schema: "rebekah.frog-kanban.v1", observedAt: (/* @__PURE__ */ new Date()).toISOString(), ...em(J) } : (($ = l.onError) == null || $.call(l, "The Frog source returned a payload this board does not accept."), O = jg);
    } catch (J) {
      if (D !== R) return;
      (ie = l.onError) == null || ie.call(l, J instanceof Error ? J.message : "Frog tasks could not be loaded."), O = jg;
    }
    p = O, b();
  }
  b(), k();
  const v = l.intervalMs ?? 8e3;
  return v > 0 && (w = setInterval(() => void k(), v)), {
    refresh: k,
    unmount() {
      R += 1, w && clearInterval(w), m.unmount(), d.replaceChildren();
    }
  };
}
const bS = /* @__PURE__ */ new Set(["ready", "not-configured", "unavailable", "contract-mismatch"]), ue = (s, l) => typeof s == "string" && s.length <= l, aa = (s, l) => Array.isArray(s) && s.length <= l, ia = (s) => Number.isSafeInteger(s) && s >= 0, zg = (s, l) => s === null || l(s) !== null, kS = (s, l) => {
  if (s === null) return !0;
  const d = l(s);
  return d !== null && d <= Math.floor(Date.now() / 1e3);
};
function nm(s) {
  if (typeof s != "string" || s.length > 2e3) return null;
  try {
    const l = new URL(s);
    return l.protocol === "https:" && !l.username && !l.password ? l.href : null;
  } catch {
    return null;
  }
}
const xS = (s, l) => {
  if (s == null) return !0;
  if (typeof s != "object" || typeof s.available != "boolean") return !1;
  if (!s.available) return typeof s.reason == "string" && s.reason.length <= 200 && aa(s.change_sets, 20) && s.change_sets.length === 0;
  if (s.reason !== "" || !aa(s.change_sets, 20)) return !1;
  const d = /* @__PURE__ */ new Set();
  return s.change_sets.every((u) => !u || !ue(u.id, 120) || !/^[A-Za-z0-9][A-Za-z0-9._-]{0,119}$/.test(u.id) || d.has(u.id) ? !1 : (d.add(u.id), ue(u.goal, 400) && ue(u.state, 40) && ue(u.readiness, 40) && ue(u.branch, 200) && ue(u.head, 64) && kS(u.observed_at, l) && ia(u.evidence_current) && ia(u.evidence_failed) && ia(u.evidence_obsolete) && ia(u.dirty_paths) && ia(u.scope_collisions)));
}, wS = (s) => s == null ? null : {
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
function tm(s, l) {
  if (!bS.has(s == null ? void 0 : s.status) || !aa(s.items, 10) || !ia(s.collection_error_count) || s.source !== "rebekah-gateway" || typeof s.stale != "boolean") return !1;
  if (s.generation != null) {
    const b = s.generation;
    if (!["none", "ollama-local", "opencode-hosted"].includes(b.provider) || !["online", "offline"].includes(b.network) || !["ready", "fallback"].includes(b.status) || !ue(b.model, 200) || !ue(b.model_digest, 100) || !ue(b.summary, 4e3) || !ue(b.reason, 400)) return !1;
  }
  if (s.status === "contract-mismatch")
    return ue(s.generator_contract, 120) && aa(s.supported_contracts, 16) && s.supported_contracts.every((b) => ue(b, 120));
  if (s.status !== "ready") return s.items.length === 0 && s.source_observed_at === null;
  const d = s.generator;
  if (d != null && (typeof d != "object" || d.revision !== null && !/^[0-9a-f]{40}$/.test(d.revision) || d.dirty !== null && typeof d.dirty != "boolean") || s.generator_contract !== null && s.generator_contract !== void 0 && !ue(s.generator_contract, 120)) return !1;
  const u = l(s.source_observed_at), h = l(s.generated_at), m = l(s.window_start), R = l(s.window_end), w = l(s.observed_at);
  if ([u, h, m, R, w].some((b) => b === null) || !(m < R && R <= u && u <= h && h <= w + 300) || !ue(s.generation_id, 120) || !ue(s.ranking, 400)) return !1;
  const p = /* @__PURE__ */ new Set();
  return s.items.every((b) => !b || !ue(b.id, 100) || !/^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/.test(b.id) || p.has(b.id) || (p.add(b.id), !ue(b.title, 100) || !ue(b.head, 64) || !ia(b.commit_count) || !ia(b.local_path_count) || !zg(b.last_commit_at, l)) || !ue(b.recent_work, 400) || !ue(b.next_move, 400) || !ue(b.note, 3e3) || typeof b.tasks_truncated != "boolean" || !xS(b.governed, l) || !aa(b.tasks, 40) || !aa(b.concepts, 8) ? !1 : b.tasks.every((k) => k && ue(k.id, 120) && ue(k.title, 300) && ue(k.status, 40) && ue(k.priority, 20) && ue(k.owner, 120) && zg(k.updated_at, l) && ue(k.why, 12e3) && ue(k.scope, 12e3) && typeof k.scope_truncated == "boolean" && ue(k.scheduler_note, 2e3) && aa(k.steps, 10) && k.steps.every((v) => ue(v, 2e3)) && aa(k.dependencies, 40) && k.dependencies.every((v) => v && ue(v.id, 120) && ue(v.relation, 40) && ue(v.status, 40))) && b.concepts.every((k) => k && ue(k.id, 80) && ue(k.title, 200) && ue(k.brief, 1e3) && ue(k.description, 6e3) && (k.source_url === null || nm(k.source_url) !== null)));
}
function am(s) {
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
    items: s.items.map((h) => ({
      id: h.id,
      title: h.title,
      commitCount: h.commit_count,
      localPathCount: h.local_path_count,
      head: h.head,
      lastCommitAt: h.last_commit_at,
      recentWork: h.recent_work,
      nextMove: h.next_move,
      note: h.note,
      tasksTruncated: h.tasks_truncated,
      governed: wS(h.governed),
      tasks: h.tasks.map((m) => ({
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
        dependencies: m.dependencies.map((R) => ({ id: R.id, relation: R.relation, status: R.status })),
        schedulerNote: m.scheduler_note
      })),
      concepts: h.concepts.map((m) => ({ id: m.id, title: m.title, brief: m.brief, description: m.description, sourceUrl: nm(m.source_url) }))
    }))
  };
}
const Su = "rebekah.daily-agenda.v1", Cg = 384 * 1024, Ag = (s) => {
  if (typeof s != "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,9})?(?:Z|[+-]\d{2}:\d{2})$/.test(s)) return null;
  const l = Date.parse(s);
  return Number.isFinite(l) ? Math.floor(l / 1e3) : null;
}, Rg = (s, l) => typeof s == "string" && s.length <= l;
function SS() {
  return {
    schema: Su,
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
function jS(s) {
  try {
    if (!s || s.schema !== Su || !Array.isArray(s.items) || s.items.length > 10 || typeof s.observed_at != "string" || Ag(s.observed_at) === null) return null;
    const l = JSON.stringify(s);
    if (typeof l != "string" || l.length > Cg || new TextEncoder().encode(l).length > Cg) return null;
    const d = JSON.parse(l);
    return !tm(d, Ag) || d.status !== "ready" && (d.items.length !== 0 || d.source_observed_at !== null) || d.generator_contract != null && !Rg(d.generator_contract, 120) || d.supported_contracts != null && (!Array.isArray(d.supported_contracts) || d.supported_contracts.length > 16 || !d.supported_contracts.every((u) => Rg(u, 120))) || d.generator != null && (typeof d.generator != "object" || d.generator.revision !== null && !/^[0-9a-f]{40}$/.test(d.generator.revision) || d.generator.dirty !== null && typeof d.generator.dirty != "boolean") ? null : { schema: Su, observedAt: d.observed_at, stale: d.stale, ...am(d) };
  } catch {
    return null;
  }
}
function Tg(s) {
  return typeof s == "string" && /^[A-Za-z0-9][A-Za-z0-9._:-]{0,119}$/.test(s) ? "frog --json task info " + s : null;
}
function zS(s) {
  return s === "p0" || s === "p1" || s === "p2" || s === "p3" ? `agenda-priority ${s}` : "muted";
}
function CS({ data: s }) {
  var p;
  const [l, d] = G.useState(""), [u, h] = G.useState(Date.now()), m = G.useId();
  G.useEffect(() => {
    const b = setInterval(() => h(Date.now()), 6e4);
    return () => clearInterval(b);
  }, []);
  const R = s.stale || s.sourceObservedAt !== null && u - Date.parse(s.sourceObservedAt) > 24 * 3600 * 1e3, w = s.items.find((b) => b.id === l);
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
    /* @__PURE__ */ r.jsxs("p", { className: R ? "stale-notice" : "hint", role: "status", children: [
      R ? "Older than a daily checkpoint or marked stale. Recheck owners and source state before acting. " : "",
      "Git/Frog observed ",
      s.sourceObservedAt ? /* @__PURE__ */ r.jsx(qe, { at: s.sourceObservedAt }) : "at an unknown time",
      ". ",
      s.generatedAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        "Rendered ",
        /* @__PURE__ */ r.jsx(qe, { at: s.generatedAt }),
        "."
      ] }) : null
    ] }),
    /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
      s.ranking,
      ". ",
      s.windowStart && s.windowEnd ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        "Window: ",
        /* @__PURE__ */ r.jsx(qe, { at: s.windowStart }),
        " — ",
        /* @__PURE__ */ r.jsx(qe, { at: s.windowEnd }),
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
    /* @__PURE__ */ r.jsx("div", { id: `${m}-roadmap`, className: "agenda-roadmap", "aria-label": "Selected project roadmap", children: w ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsxs("h4", { children: [
        w.title,
        " · roadmap"
      ] }),
      /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
        "HEAD ",
        /* @__PURE__ */ r.jsx("code", { children: w.head || "unavailable" }),
        ". Check current native scope, ownership and evidence before continuing."
      ] }),
      w.governed ? /* @__PURE__ */ r.jsxs("details", { className: "agenda-governed", children: [
        /* @__PURE__ */ r.jsxs("summary", { children: [
          "Governed work · WeftMark change sets (",
          w.governed.changeSets.length,
          ")"
        ] }),
        /* @__PURE__ */ r.jsx("p", { className: "hint", children: "WeftMark is the authority for change sets, claims, reviews and evidence. This is recorded work, not a plan." }),
        w.governed.available ? w.governed.changeSets.length ? /* @__PURE__ */ r.jsx("ul", { className: "agenda-changesets", children: w.governed.changeSets.map((b) => /* @__PURE__ */ r.jsxs("li", { children: [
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
        ] }, b.id)) }) : /* @__PURE__ */ r.jsx("p", { className: "hint", children: "A ledger exists and records no change set." }) : /* @__PURE__ */ r.jsx("p", { className: "hint", children: w.governed.reason })
      ] }) : null,
      /* @__PURE__ */ r.jsxs("div", { className: "agenda-reading", children: [
        /* @__PURE__ */ r.jsxs("div", { children: [
          w.note ? /* @__PURE__ */ r.jsx("p", { children: w.note }) : null,
          w.tasks.map((b) => /* @__PURE__ */ r.jsxs("details", { className: "agenda-task", children: [
            /* @__PURE__ */ r.jsxs("summary", { children: [
              b.title,
              " ",
              /* @__PURE__ */ r.jsx("span", { className: zS(b.priority), children: b.priority }),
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
                /* @__PURE__ */ r.jsx(qe, { at: b.updatedAt })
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
              /* @__PURE__ */ r.jsx("ol", { children: b.steps.map((k, v) => /* @__PURE__ */ r.jsx("li", { children: k }, v)) })
            ] }) : null,
            b.dependencies.length ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
              /* @__PURE__ */ r.jsx("h5", { children: "Recorded dependency edges" }),
              /* @__PURE__ */ r.jsx("ul", { children: b.dependencies.map((k, v) => /* @__PURE__ */ r.jsxs("li", { children: [
                k.relation,
                ": ",
                /* @__PURE__ */ r.jsx("code", { children: k.id }),
                " · ",
                k.status
              ] }, v)) })
            ] }) : null,
            /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
              "Native record: ",
              Tg(b.id) ? /* @__PURE__ */ r.jsx(xu, { command: Tg(b.id), label: `Frog native record command for ${b.id}`, inline: !0 }) : /* @__PURE__ */ r.jsx("span", { children: "Inspect this task ID in Frog directly." })
            ] })
          ] }, b.id)),
          w.tasksTruncated ? /* @__PURE__ */ r.jsx("p", { className: "stale-notice", children: "More than 40 related records: inspect Frog for the remaining tasks." }) : null
        ] }),
        /* @__PURE__ */ r.jsxs("aside", { "aria-label": "Concept reminders", children: [
          /* @__PURE__ */ r.jsx("h5", { children: "In the margin" }),
          w.concepts.map((b) => /* @__PURE__ */ r.jsxs("details", { className: "agenda-concept", children: [
            /* @__PURE__ */ r.jsxs("summary", { "aria-describedby": `${m}-${w.id}-${b.id}`, children: [
              b.title,
              /* @__PURE__ */ r.jsx("span", { className: "agenda-tooltip", role: "tooltip", id: `${m}-${w.id}-${b.id}`, children: b.brief })
            ] }),
            /* @__PURE__ */ r.jsx("p", { children: b.description }),
            b.sourceUrl ? /* @__PURE__ */ r.jsx("a", { href: b.sourceUrl, rel: "noreferrer", children: "Concept source ↗" }) : null
          ] }, b.id))
        ] })
      ] })
    ] }) : /* @__PURE__ */ r.jsx("p", { className: "empty-state", children: "Choose a next move above to unfold its roadmap and concept reminders." }) })
  ] });
}
const cr = /* @__PURE__ */ new WeakMap();
function Xz(s, l = {}) {
  var b;
  (b = cr.get(s)) == null || b.unmount();
  const d = s.shadowRoot ?? s.attachShadow({ mode: "open" }), u = document.createElement("style");
  u.textContent = (Da + `
` + Ma).replace(/:root\b/g, ":host") + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif;overflow-wrap:anywhere}`;
  const h = document.createElement("div");
  d.replaceChildren(u, h);
  const m = _a.createRoot(h);
  let R = !0, w = "UTC";
  if (l.timeZone)
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: l.timeZone }), w = l.timeZone;
    } catch {
    }
  m.render(/* @__PURE__ */ r.jsx("p", { role: "status", children: "Loading Daily Agenda…" }));
  const p = {
    update(k) {
      if (!R) return !1;
      const v = jS(k);
      return m.render(/* @__PURE__ */ r.jsx(Oa.Provider, { value: w, children: /* @__PURE__ */ r.jsx(CS, { data: v ?? SS() }) })), v !== null;
    },
    unmount() {
      R && (R = !1, m.unmount(), d.replaceChildren(), cr.get(s) === p && cr.delete(s));
    }
  };
  return cr.set(s, p), p;
}
const AS = {
  current: "Current at read",
  stale: "Stale · last observation only",
  "clock-skew": "Clock skew · observation time unreliable",
  "not-configured": "Not configured · host state unknown",
  unavailable: "Unavailable · host state unknown"
}, fu = (s) => s === !0 ? "Yes" : s === !1 ? "No" : "Unknown", RS = (s) => s.health === "healthy" ? s.quality === "json-contract" ? "Contract probe passed" : s.quality === "http-status-only" ? "HTTP answered · status only" : "Probe reported healthy · quality unknown" : s.health === "auth-required" ? "Authentication required · health unknown" : s.health.replaceAll("-", " ");
function TS({ data: s }) {
  return /* @__PURE__ */ r.jsxs("section", { "aria-label": "Host runtime inventory", children: [
    /* @__PURE__ */ r.jsx("h3", { children: "Host runtime inventory" }),
    /* @__PURE__ */ r.jsx("p", { className: "muted", children: "Minotaur observation · read-only · separate from gateway exposure and Ephor supervision." }),
    s ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsxs("p", { role: "status", children: [
        AS[s.status],
        s.observedAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
          " · observed ",
          /* @__PURE__ */ r.jsx(qe, { at: s.observedAt })
        ] }) : null
      ] }),
      s.components.length ? /* @__PURE__ */ r.jsx("div", { className: "suite-grid", children: s.components.map((l) => /* @__PURE__ */ r.jsxs("article", { className: "suite-card", children: [
        /* @__PURE__ */ r.jsx("h4", { children: l.id }),
        /* @__PURE__ */ r.jsx("p", { children: l.state.replaceAll("-", " ") }),
        /* @__PURE__ */ r.jsxs("dl", { className: "facts", children: [
          /* @__PURE__ */ r.jsx("dt", { children: "Installed" }),
          /* @__PURE__ */ r.jsx("dd", { children: fu(l.installed) }),
          /* @__PURE__ */ r.jsx("dt", { children: "Enabled" }),
          /* @__PURE__ */ r.jsx("dd", { children: fu(l.enabled) }),
          /* @__PURE__ */ r.jsx("dt", { children: "Running" }),
          /* @__PURE__ */ r.jsx("dd", { children: fu(l.running) }),
          /* @__PURE__ */ r.jsx("dt", { children: "Health probe" }),
          /* @__PURE__ */ r.jsx("dd", { children: RS(l) })
        ] })
      ] }, l.id)) }) : /* @__PURE__ */ r.jsx("p", { className: "muted", children: "No supported component observations reported." }),
      s.omittedCount > 0 ? /* @__PURE__ */ r.jsxs("p", { className: "muted", children: [
        s.omittedCount,
        " additional or invalid component records omitted; inspect the local console."
      ] }) : null
    ] }) : /* @__PURE__ */ r.jsx("p", { role: "status", children: "No host inventory reported. Host state is unknown." })
  ] });
}
const NS = "ragbaz.runtime-status.v1", Ng = [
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
], ES = /* @__PURE__ */ new Set([
  "not-installed",
  "not-enabled",
  "enabled-but-not-running",
  "running-but-not-enabled",
  "running",
  "running-enable-unknown",
  "unknown"
]), _S = /* @__PURE__ */ new Set(["healthy", "unhealthy", "auth-required", "unreachable", "not-configured"]), DS = /* @__PURE__ */ new Set(["json-contract", "http-status-only"]), ur = (s) => s !== null && typeof s == "object" && !Array.isArray(s), hu = (s) => typeof s == "boolean" ? s : null, pu = (s) => ({ status: s, observedAt: null, components: [], omittedCount: 0 });
function ju(s, l) {
  if (s === void 0) return;
  if (!ur(s) || s.schema !== NS) return pu("unavailable");
  if (s.status === "not-configured" || s.status === "unavailable") return pu(s.status);
  if (!["current", "stale", "clock-skew"].includes(s.status) || l(s.observed_at) === null || !ur(s.components)) return pu("unavailable");
  const d = [];
  let u = 0;
  for (const h of Ng) {
    if (!Object.hasOwn(s.components, h)) continue;
    const m = s.components[h];
    if (!ur(m)) {
      u++;
      continue;
    }
    const R = ur(m.health) ? m.health : {};
    d.push({
      id: h,
      installed: hu(m.installed),
      enabled: hu(m.enabled),
      running: hu(m.running),
      state: ES.has(m.state) ? m.state : "unknown",
      health: _S.has(R.status) ? R.status : "unknown",
      quality: DS.has(R.quality) ? R.quality : null
    });
  }
  return u += Object.keys(s.components).filter((h) => !Ng.includes(h)).length, { status: s.status, observedAt: s.observed_at, components: d, omittedCount: u };
}
function MS(s, l, d) {
  const u = s == null ? void 0 : s.runtime;
  if (!u || u.status !== "current") return s;
  const h = d(u.observedAt), m = h === null ? "unavailable" : h > l ? "clock-skew" : l - h > 120 ? "stale" : "current";
  return m === u.status ? s : { ...s, runtime: { ...u, status: m } };
}
function Yn(s) {
  if (typeof s != "string" || s.length > 40) return null;
  const l = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(Z|([+-])(\d{2}):(\d{2}))$/.exec(s);
  if (!l) return null;
  const [, d, u, h, m, R, w, , , p, b] = l;
  if (Number(u) < 1 || Number(u) > 12 || Number(m) > 23 || Number(R) > 59 || Number(w) > 59 || p !== void 0 && (Number(p) > 23 || Number(b) > 59)) return null;
  const k = /* @__PURE__ */ new Date(0);
  if (k.setUTCFullYear(Number(d), Number(u) - 1, Number(h)), k.setUTCHours(Number(m), Number(R), Number(w), 0), k.getUTCFullYear() !== Number(d) || k.getUTCMonth() !== Number(u) - 1 || k.getUTCDate() !== Number(h)) return null;
  const v = Date.parse(s);
  return Number.isFinite(v) ? Math.floor(v / 1e3) : null;
}
const dr = /* @__PURE__ */ new WeakMap();
function Jz(s, l = {}) {
  var k;
  (k = dr.get(s)) == null || k.unmount();
  const d = s.shadowRoot ?? s.attachShadow({ mode: "open" }), u = document.createElement("style");
  u.textContent = (Da + `
` + Ma).replace(/:root\b/g, ":host") + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif;overflow-wrap:anywhere}`;
  const h = document.createElement("div");
  d.replaceChildren(u, h);
  const m = _a.createRoot(h);
  let R = !0, w = "UTC";
  if (l.timeZone)
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: l.timeZone }), w = l.timeZone;
    } catch {
    }
  const p = (v) => m.render(
    /* @__PURE__ */ r.jsx(Oa.Provider, { value: w, children: /* @__PURE__ */ r.jsx(TS, { data: v }) })
  );
  p();
  const b = {
    update(v) {
      if (!R) return !1;
      let D;
      try {
        const O = JSON.stringify(v);
        if (typeof O != "string" || O.length > 1024 * 1024 || new TextEncoder().encode(O).length > 1024 * 1024) throw new Error("Invalid runtime report");
        D = ju(JSON.parse(O), Yn), D = MS({ runtime: D }, Math.floor(Date.now() / 1e3), Yn).runtime;
      } catch {
        D = ju(null, Yn);
      }
      return p(D), D !== void 0 && D.status !== "unavailable";
    },
    unmount() {
      R && (R = !1, m.unmount(), d.replaceChildren(), dr.get(s) === b && dr.delete(s));
    }
  };
  return dr.set(s, b), b;
}
const OS = {
  current: "Current at read",
  stale: "Stale · last observation only",
  "clock-skew": "Clock skew · observation time unreliable",
  unavailable: "Unavailable · preservation state unknown"
}, US = {
  disabled: "Disabled",
  unavailable: "Unavailable",
  incomplete: "Missing local chunks",
  empty: "No local snapshots",
  present: "Referenced chunks present locally"
};
function fr(s) {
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
function BS({ data: s }) {
  return /* @__PURE__ */ r.jsxs("section", { "aria-label": "Preservation inventory", children: [
    /* @__PURE__ */ r.jsx("h3", { children: "Preservation inventory" }),
    /* @__PURE__ */ r.jsx("p", { className: "muted", children: "RebSync local layer accounting · read-only. This is not a remote backup or recovery verification." }),
    s ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsxs("p", { role: "status", children: [
        OS[s.status],
        s.observedAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
          " · observed ",
          /* @__PURE__ */ r.jsx(qe, { at: s.observedAt })
        ] }) : null
      ] }),
      s.layers.length > 0 ? /* @__PURE__ */ r.jsx("div", { className: "suite-grid", children: s.layers.map((l) => /* @__PURE__ */ r.jsxs("article", { className: "suite-card", children: [
        /* @__PURE__ */ r.jsx("h4", { children: l.layer }),
        /* @__PURE__ */ r.jsx("p", { children: US[l.state] }),
        /* @__PURE__ */ r.jsx("p", { className: "muted", children: l.mirrorConfigured ? "Mirror configured · remote state unknown" : "No mirror reported configured" }),
        l.stats ? /* @__PURE__ */ r.jsxs("dl", { className: "facts", children: [
          /* @__PURE__ */ r.jsx("dt", { children: "Snapshots" }),
          /* @__PURE__ */ r.jsx("dd", { children: l.stats.snapshots }),
          /* @__PURE__ */ r.jsx("dt", { children: "Stored" }),
          /* @__PURE__ */ r.jsx("dd", { children: fr(l.stats.stored_bytes) }),
          /* @__PURE__ */ r.jsx("dt", { children: "Logical" }),
          /* @__PURE__ */ r.jsx("dd", { children: fr(l.stats.logical_bytes) }),
          /* @__PURE__ */ r.jsx("dt", { children: "Missing chunks" }),
          /* @__PURE__ */ r.jsx("dd", { children: l.stats.missing_chunks }),
          /* @__PURE__ */ r.jsx("dt", { children: "Missing bytes" }),
          /* @__PURE__ */ r.jsx("dd", { children: fr(l.stats.missing_bytes) }),
          /* @__PURE__ */ r.jsx("dt", { children: "Orphan bytes" }),
          /* @__PURE__ */ r.jsx("dd", { children: fr(l.stats.orphan_bytes) })
        ] }) : /* @__PURE__ */ r.jsx("p", { className: "muted", children: "Accounting unavailable; not zero." })
      ] }, l.layer)) }) : null
    ] }) : /* @__PURE__ */ r.jsx("p", { role: "status", children: "No preservation observation shared. State unknown." })
  ] });
}
const LS = "rbq.preservation-observation.v1", gu = ["mneme", "frog", "agenda", "git", "hypomnema", "binaries"], Eg = ["snapshots", "logical_bytes", "stored_bytes", "missing_chunks", "missing_bytes", "orphan_bytes"], qS = /* @__PURE__ */ new Set(["disabled", "unavailable", "incomplete", "empty", "present"]), mu = (s) => s !== null && typeof s == "object" && !Array.isArray(s), ta = () => ({ status: "unavailable", observedAt: null, layers: [] });
function zu(s, l) {
  if (s === void 0) return;
  if (!mu(s) || s.schema !== LS || s.status === "unavailable" || !["current", "stale", "clock-skew"].includes(s.status) || l(s.observed_at) === null || !Array.isArray(s.layers) || s.layers.length !== gu.length) return ta();
  const d = /* @__PURE__ */ new Map();
  for (const u of s.layers) {
    if (!mu(u) || !gu.includes(u.layer) || d.has(u.layer) || !qS.has(u.state) || typeof u.mirror_configured != "boolean") return ta();
    let h = null;
    if (u.state === "unavailable") {
      if (u.stats !== null) return ta();
    } else if (!mu(u.stats) || !Eg.every((m) => Number.isSafeInteger(u.stats[m]) && u.stats[m] >= 0) || (h = Object.fromEntries(Eg.map((m) => [m, u.stats[m]])), u.state === "incomplete" && h.missing_chunks === 0 || ["empty", "present"].includes(u.state) && h.missing_chunks !== 0 || u.state === "empty" && h.snapshots !== 0 || u.state === "present" && h.snapshots === 0)) return ta();
    d.set(u.layer, { layer: u.layer, state: u.state, mirrorConfigured: u.mirror_configured, stats: h });
  }
  return { status: s.status, observedAt: s.observed_at, layers: gu.map((u) => d.get(u)) };
}
function HS(s, l, d) {
  const u = s == null ? void 0 : s.preservation;
  if (!u || u.status !== "current") return s;
  const h = d(u.observedAt), m = h === null ? "unavailable" : h > l ? "clock-skew" : l - h > 300 ? "stale" : "current";
  return m === u.status ? s : { ...s, preservation: m === "unavailable" ? ta() : { ...u, status: m } };
}
const hr = /* @__PURE__ */ new WeakMap();
function Iz(s, l = {}) {
  var k;
  (k = hr.get(s)) == null || k.unmount();
  const d = s.shadowRoot ?? s.attachShadow({ mode: "open" }), u = document.createElement("style");
  u.textContent = (Da + `
` + Ma).replace(/:root\b/g, ":host") + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif;overflow-wrap:anywhere}`;
  const h = document.createElement("div");
  d.replaceChildren(u, h);
  const m = _a.createRoot(h);
  let R = !0, w = "UTC";
  if (l.timeZone)
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: l.timeZone }), w = l.timeZone;
    } catch {
    }
  const p = (v) => m.render(
    /* @__PURE__ */ r.jsx(Oa.Provider, { value: w, children: /* @__PURE__ */ r.jsx(BS, { data: v }) })
  );
  p();
  const b = {
    update(v) {
      if (!R) return !1;
      let D;
      try {
        if (v === void 0)
          return p(), !1;
        const O = JSON.stringify(v);
        if (typeof O != "string" || O.length > 16384 || new TextEncoder().encode(O).length > 16384) throw new Error("Invalid preservation report");
        D = zu(JSON.parse(O), Yn), D = HS({ preservation: D }, Math.floor(Date.now() / 1e3), Yn).preservation;
      } catch {
        D = zu(null, Yn);
      }
      return p(D), D !== void 0 && D.status !== "unavailable";
    },
    unmount() {
      R && (R = !1, m.unmount(), d.replaceChildren(), hr.get(s) === b && hr.delete(s));
    }
  };
  return hr.set(s, b), b;
}
const _g = "hypomnema.projects.v1", YS = 72 * 3600, QS = 168 * 3600, im = Object.freeze(["in_progress", "blocked", "review", "paused", "handoff_ready"]), GS = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/, sm = /^[A-Za-z0-9._-]{2,64}$/, om = /^[a-f0-9]{64}$/, sa = (s) => Number.isSafeInteger(s) ? s : null, js = (s, l) => typeof s == "string" ? s.slice(0, l) : null;
function KS(s) {
  return !s || !GS.test(String(s.project_key)) || !sm.test(String(s.bundle_id)) || !om.test(String(s.mvh_hash)) ? null : {
    project_key: s.project_key,
    bundle_id: s.bundle_id,
    instance_id: js(s.instance_id, 64),
    observed_at: sa(s.observed_at),
    received_at: sa(s.received_at),
    mvh_hash: s.mvh_hash,
    goal: js(s.goal, 512),
    worktree: js(s.worktree, 256),
    state: im.includes(s.state) ? s.state : null,
    blocker_count: sa(s.blocker_count),
    dirty: s.dirty === null || s.dirty === void 0 ? null : !!s.dirty,
    branch: js(s.branch, 128),
    head_sha: typeof s.head_sha == "string" && /^[a-f0-9]{7,64}$/.test(s.head_sha) ? s.head_sha : null,
    next_action: js(s.next_action, 300),
    last_verified_at: sa(s.last_verified_at)
  };
}
function VS(s, l) {
  const d = [], u = s.observed_at ?? s.received_at;
  return u != null && l - u > YS && d.push({ kind: "stale", since: u, detail: "No newer handoff for more than three days." }), s.last_verified_at ? l - s.last_verified_at > QS && d.push({ kind: "unverified", since: s.last_verified_at, detail: "Last recorded verification is more than a week old." }) : d.push({ kind: "unverified", since: null, detail: "The handoff records no verification time." }), (s.state === "blocked" || (s.blocker_count ?? 0) > 0) && d.push({ kind: "blocked", since: null, detail: s.blocker_count ? `${s.blocker_count} blocker${s.blocker_count === 1 ? "" : "s"} recorded.` : "State is blocked." }), s.dirty && d.push({ kind: "dirty", since: null, detail: "The worktree had uncommitted changes." }), s.state === null && d.push({ kind: "legacy", since: null, detail: "Pushed before state was recorded; open it to read the handoff." }), d;
}
function ZS(s, l = {}) {
  const d = (h, m, R = !1) => m != null && m.length ? `
## ${h}
${m.map((w) => `- ${R ? "`" + String(w).replace(/`/g, "'") + "`" : w}`).join(`
`)}
` : "", u = (h) => h ? new Date(h * 1e3).toISOString().replace(".000Z", "Z") : "not recorded";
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
  ].filter((h) => h !== null).join(`
`).replace(/\n{3,}/g, `

`).trim() + `
`;
}
function $S(s, { maxProjects: l = 200 } = {}) {
  if (!s || typeof s != "object" || s.schema !== _g || !Array.isArray(s.projects)) return null;
  const d = sa(s.observed_at);
  if (d === null) return null;
  const u = [];
  for (const h of s.projects.slice(0, l)) {
    const m = KS(h == null ? void 0 : h.latest);
    if (!m) continue;
    const R = (Array.isArray(h.history) ? h.history : []).slice(0, 50).map((w) => !w || !sm.test(String(w.bundle_id)) || !om.test(String(w.mvh_hash)) ? null : {
      bundle_id: w.bundle_id,
      observed_at: sa(w.observed_at),
      received_at: sa(w.received_at),
      mvh_hash: w.mvh_hash,
      state: im.includes(w.state) ? w.state : null,
      blocker_count: sa(w.blocker_count),
      changed: !!w.changed
    }).filter(Boolean);
    u.push({
      project_key: m.project_key,
      instance_id: m.instance_id,
      latest: m,
      history: R,
      versions: new Set(R.map((w) => w.mvh_hash)).size || 1,
      signals: VS(m, d)
    });
  }
  return { schema: _g, observed_at: d, trusted: !1, projects: u };
}
const PS = { blocked: "Blocked", stale: "Stale", unverified: "Unverified", dirty: "Uncommitted work", legacy: "Old format" }, XS = { blocked: "urgent", stale: "warn", unverified: "warn", dirty: "info", legacy: "info" };
function vu({ at: s }) {
  return s ? /* @__PURE__ */ r.jsx(qe, { at: s }) : /* @__PURE__ */ r.jsx(r.Fragment, { children: "—" });
}
function JS({ signals: s }) {
  return s.length ? /* @__PURE__ */ r.jsx(r.Fragment, { children: s.map((l) => /* @__PURE__ */ r.jsx("span", { className: `hw-signal hw-${XS[l.kind]}`, title: l.detail, children: PS[l.kind] }, l.kind)) }) : /* @__PURE__ */ r.jsx("span", { className: "hw-signal hw-ok", children: "Current" });
}
function Dg(s) {
  return s == null ? "—" : typeof s == "number" && s > 1e9 ? new Date(s * 1e3).toISOString().replace(".000Z", "Z") : String(s);
}
function IS({ changes: s }) {
  return s.length ? /* @__PURE__ */ r.jsx("dl", { className: "hw-diff", children: s.map((l) => {
    var d, u;
    return /* @__PURE__ */ r.jsxs("div", { children: [
      /* @__PURE__ */ r.jsx("dt", { children: l.field.replace(/_/g, " ") }),
      l.kind === "changed" ? /* @__PURE__ */ r.jsxs("dd", { children: [
        /* @__PURE__ */ r.jsx("del", { children: Dg(l.before) }),
        " → ",
        /* @__PURE__ */ r.jsx("ins", { children: Dg(l.after) })
      ] }) : /* @__PURE__ */ r.jsxs("dd", { children: [
        (d = l.added) == null ? void 0 : d.map((h, m) => /* @__PURE__ */ r.jsx("div", { children: /* @__PURE__ */ r.jsxs("ins", { children: [
          "+ ",
          h
        ] }) }, `a${m}`)),
        (u = l.removed) == null ? void 0 : u.map((h, m) => /* @__PURE__ */ r.jsx("div", { children: /* @__PURE__ */ r.jsxs("del", { children: [
          "− ",
          h
        ] }) }, `r${m}`))
      ] })
    ] }, l.field);
  }) }) : /* @__PURE__ */ r.jsx("p", { className: "muted", children: "No differences between these handoffs." });
}
function FS({ project: s, actions: l }) {
  var Te, M, L;
  const { latest: d, history: u } = s, [h, m] = G.useState(!1), [R, w] = G.useState(((Te = u.find((V, pe) => pe > 0 && V.changed)) == null ? void 0 : Te.bundle_id) ?? ((M = u[1]) == null ? void 0 : M.bundle_id) ?? ""), [p, b] = G.useState(null), [k, v] = G.useState(null), [D, O] = G.useState(null), [$, ie] = G.useState(null), [J, je] = G.useState(!1), ye = async (V, pe) => {
    O(V), ie(null);
    try {
      await pe();
    } catch {
      ie(`Could not ${V}. The bundle may be unavailable or failed its integrity check.`);
    } finally {
      O(null);
    }
  }, Me = () => ye("build the brief", async () => {
    const V = await l.read(d.bundle_id, s.project_key);
    v(ZS(V, { bundle_id: d.bundle_id, observed_at: d.observed_at })), je(!1);
  }), Ze = () => ye("compare", async () => b((await l.compare(s.project_key, R, d.bundle_id)).changes)), se = async () => {
    try {
      await navigator.clipboard.writeText(k ?? ""), je(!0);
    } catch {
      je(!1);
    }
  };
  return /* @__PURE__ */ r.jsxs("li", { className: "hw-project", children: [
    /* @__PURE__ */ r.jsxs("div", { className: "hw-row", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "hw-main", children: [
        /* @__PURE__ */ r.jsx("strong", { className: "hw-key", children: s.project_key }),
        /* @__PURE__ */ r.jsx("span", { className: "hw-state", children: ((L = d.state) == null ? void 0 : L.replace("_", " ")) ?? "unknown" }),
        /* @__PURE__ */ r.jsx(JS, { signals: s.signals }),
        /* @__PURE__ */ r.jsx("div", { className: "hw-goal", children: d.goal ?? "—" }),
        d.next_action ? /* @__PURE__ */ r.jsxs("div", { className: "hw-next", children: [
          /* @__PURE__ */ r.jsx("span", { className: "muted", children: "Next:" }),
          " ",
          d.next_action
        ] }) : null,
        /* @__PURE__ */ r.jsxs("div", { className: "hw-meta muted", children: [
          /* @__PURE__ */ r.jsxs("span", { children: [
            "Observed ",
            /* @__PURE__ */ r.jsx(vu, { at: d.observed_at ?? d.received_at })
          ] }),
          /* @__PURE__ */ r.jsxs("span", { children: [
            "Verified (claimed) ",
            /* @__PURE__ */ r.jsx(vu, { at: d.last_verified_at })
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
        l ? /* @__PURE__ */ r.jsx("button", { type: "button", onClick: Me, disabled: D !== null, children: "Resume brief" }) : null,
        /* @__PURE__ */ r.jsx("button", { type: "button", "aria-expanded": h, onClick: () => m((V) => !V), children: h ? "Hide history" : "History" })
      ] })
    ] }),
    $ ? /* @__PURE__ */ r.jsx("p", { role: "alert", className: "hw-error", children: $ }) : null,
    k !== null ? /* @__PURE__ */ r.jsxs("div", { className: "hw-brief", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "hw-brief-head", children: [
        /* @__PURE__ */ r.jsx("span", { className: "muted", children: "Quoted from the handoff. Read it before acting on it." }),
        /* @__PURE__ */ r.jsx("button", { type: "button", onClick: se, children: J ? "Copied" : "Copy" }),
        /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => v(null), children: "Close" })
      ] }),
      /* @__PURE__ */ r.jsx("pre", { children: k })
    ] }) : null,
    h ? /* @__PURE__ */ r.jsxs("div", { className: "hw-history", children: [
      /* @__PURE__ */ r.jsx("ol", { children: u.map((V) => {
        var pe;
        return /* @__PURE__ */ r.jsxs("li", { className: V.changed ? "hw-changed" : void 0, children: [
          /* @__PURE__ */ r.jsx(vu, { at: V.observed_at ?? V.received_at }),
          " ",
          /* @__PURE__ */ r.jsx("code", { children: V.bundle_id }),
          " ",
          ((pe = V.state) == null ? void 0 : pe.replace("_", " ")) ?? "",
          V.blocker_count ? ` · ${V.blocker_count} blocker${V.blocker_count === 1 ? "" : "s"}` : "",
          V.changed ? "" : " · unchanged"
        ] }, V.bundle_id);
      }) }),
      l && u.length > 1 ? /* @__PURE__ */ r.jsxs("div", { className: "hw-compare", children: [
        /* @__PURE__ */ r.jsxs("label", { children: [
          "Compare latest with ",
          /* @__PURE__ */ r.jsx("select", { value: R, onChange: (V) => {
            w(V.target.value), b(null);
          }, children: u.slice(1).map((V) => /* @__PURE__ */ r.jsx("option", { value: V.bundle_id, children: V.bundle_id }, V.bundle_id)) })
        ] }),
        /* @__PURE__ */ r.jsx("button", { type: "button", onClick: Ze, disabled: !R || D !== null, children: "Compare" })
      ] }) : null,
      p ? /* @__PURE__ */ r.jsx(IS, { changes: p }) : null
    ] }) : null
  ] });
}
function WS({ data: s, actions: l, filter: d = "" }) {
  if (s === void 0) return /* @__PURE__ */ r.jsx("p", { className: "hypo-empty", children: "Loading handoffs…" });
  if (s === null) return /* @__PURE__ */ r.jsx("p", { className: "hypo-empty", children: "Handoffs are unavailable." });
  const u = s.projects.filter((h) => !d || h.project_key.toLowerCase().includes(d.toLowerCase()) || (h.latest.goal ?? "").toLowerCase().includes(d.toLowerCase()));
  return u.length ? /* @__PURE__ */ r.jsx("ul", { className: "hw-list", "aria-label": "Projects with handoffs", children: u.map((h) => /* @__PURE__ */ r.jsx(FS, { project: h, actions: l }, `${h.instance_id}:${h.project_key}`)) }) : /* @__PURE__ */ r.jsx("p", { className: "hypo-empty", children: s.projects.length ? "No project matches." : "No handoffs yet. An instance sends them with mneme evac push." });
}
const ej = 512 * 1024, pr = /* @__PURE__ */ new WeakMap();
function Fz(s, l = {}) {
  var v;
  (v = pr.get(s)) == null || v.unmount();
  const d = s.shadowRoot ?? s.attachShadow({ mode: "open" }), u = document.createElement("style");
  u.textContent = (Da + `
` + Ma).replace(/:root\b/g, ":host") + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif;overflow-wrap:anywhere}`;
  const h = document.createElement("div");
  d.replaceChildren(u, h);
  const m = _a.createRoot(h);
  let R = !0, w = "UTC";
  if (l.timeZone)
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: l.timeZone }), w = l.timeZone;
    } catch {
    }
  const p = l.actions && typeof l.actions.read == "function" && typeof l.actions.compare == "function" ? l.actions : void 0, b = (D) => m.render(
    /* @__PURE__ */ r.jsx(Oa.Provider, { value: w, children: /* @__PURE__ */ r.jsx(WS, { data: D, actions: p }) })
  );
  b();
  const k = {
    update(D) {
      if (!R) return !1;
      if (D === void 0)
        return b(), !1;
      let O = null;
      try {
        const $ = JSON.stringify(D);
        typeof $ == "string" && $.length <= ej && (O = $S(JSON.parse($)));
      } catch {
        O = null;
      }
      return b(O), O !== null;
    },
    unmount() {
      R && (R = !1, m.unmount(), d.replaceChildren(), pr.get(s) === k && pr.delete(s));
    }
  };
  return pr.set(s, k), k;
}
const Mg = "ragbaz.fleet.attention/1", nj = Object.freeze(["action-required", "degraded", "info"]), tj = Object.freeze({
  "action-required": "Action required",
  degraded: "Degraded",
  info: "Informational"
}), aj = 200, Ct = {
  id: 80,
  kind: 48,
  title: 200,
  why: 400,
  consequence: 400,
  action: 300,
  source: 512,
  owner: 160,
  change_set: 160
}, Xn = (s, l) => typeof s == "string" && s.trim() ? s.trim().slice(0, l) : null, Cu = (s) => {
  if (typeof s != "string") return null;
  const l = Date.parse(s);
  return Number.isFinite(l) ? new Date(l).toISOString() : null;
}, ij = (s) => {
  const l = Xn(s, Ct.source);
  if (!l) return null;
  try {
    const d = new URL(l);
    return d.protocol === "https:" || d.protocol === "http:" ? d.href : null;
  } catch {
    return l;
  }
};
function sj(s) {
  if (!s || typeof s != "object") return null;
  const l = nj.includes(s.severity) ? s.severity : null, d = Xn(s.title, Ct.title);
  return !l || !d ? null : {
    id: Xn(s.id, Ct.id) || `${l}:${d.toLowerCase()}`,
    severity: l,
    kind: Xn(s.kind, Ct.kind) || "other",
    title: d,
    why: Xn(s.why, Ct.why),
    consequence: Xn(s.consequence, Ct.consequence),
    action: Xn(s.action, Ct.action),
    source: ij(s.source),
    owner: Xn(s.owner, Ct.owner),
    observed_at: Cu(s.observed_at),
    first_seen: Cu(s.first_seen),
    change_set: Xn(s.change_set, Ct.change_set)
  };
}
function oj(s) {
  if (!s || typeof s != "object") return null;
  const l = Xn(s.id, 32);
  return l ? {
    id: l,
    availability: s.availability === "available" ? "available" : "unavailable",
    checked: Number.isSafeInteger(s.checked) && s.checked >= 0 ? s.checked : null,
    reason: Xn(s.reason, 160)
  } : null;
}
function rj(s) {
  if (!s || typeof s != "object" || s.schema !== Mg) return null;
  const l = Cu(s.observed_at);
  if (!l) return null;
  const d = Array.isArray(s.items) ? s.items.slice(0, aj).map(sj).filter(Boolean) : [], u = Array.isArray(s.sources) ? s.sources.slice(0, 8).map(oj).filter(Boolean) : [], h = s.complete === !0 && u.length > 0 && u.every((m) => m.availability === "available");
  return { schema: Mg, observed_at: l, complete: h, items: d, sources: u };
}
function lj(s) {
  const l = { actionRequired: 0, degraded: 0, info: 0, total: 0 };
  for (const d of (s == null ? void 0 : s.items) || [])
    d.severity === "action-required" ? l.actionRequired += 1 : d.severity === "degraded" ? l.degraded += 1 : l.info += 1, l.total += 1;
  return l;
}
function cj(s) {
  return !!(s && s.complete && s.items.length === 0);
}
const uj = {
  "action-required": "danger",
  degraded: "warn",
  info: "info"
};
function kr({ severity: s, count: l }) {
  return /* @__PURE__ */ r.jsxs("span", { className: `pill pill-${uj[s]}`, children: [
    /* @__PURE__ */ r.jsx("span", { "aria-hidden": "true", children: s === "action-required" ? "▲" : s === "degraded" ? "●" : "·" }),
    " ",
    tj[s],
    l === void 0 ? "" : ` ${l}`
  ] });
}
const Au = (s) => {
  const l = s ? Date.parse(s) / 1e3 : NaN;
  return Number.isFinite(l) ? l : null;
};
function dj({ item: s }) {
  const l = Au(s.observed_at), d = Au(s.first_seen), u = s.source ? /^https?:\/\//.test(s.source) : !1;
  return /* @__PURE__ */ r.jsxs("li", { className: `attention-item attention-${s.severity}`, children: [
    /* @__PURE__ */ r.jsxs("div", { className: "attention-head", children: [
      /* @__PURE__ */ r.jsx(kr, { severity: s.severity }),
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
        /* @__PURE__ */ r.jsx(qe, { at: l })
      ] }) : null,
      d && l && d !== l ? /* @__PURE__ */ r.jsxs("span", { children: [
        "First seen: ",
        /* @__PURE__ */ r.jsx(qe, { at: d })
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
function fj({ data: s, heading: l = "Attention inbox" }) {
  const d = lj(s), u = Au(s == null ? void 0 : s.observed_at), h = ((s == null ? void 0 : s.sources) || []).filter((m) => m.availability !== "available");
  return /* @__PURE__ */ r.jsxs("section", { className: "panel attention-inbox", "aria-labelledby": "attention-heading", children: [
    /* @__PURE__ */ r.jsxs("div", { className: "section-head", children: [
      /* @__PURE__ */ r.jsx("h2", { id: "attention-heading", children: l }),
      s ? /* @__PURE__ */ r.jsxs("div", { className: "attention-counts", children: [
        d.actionRequired ? /* @__PURE__ */ r.jsx(kr, { severity: "action-required", count: d.actionRequired }) : null,
        d.degraded ? /* @__PURE__ */ r.jsx(kr, { severity: "degraded", count: d.degraded }) : null,
        d.info ? /* @__PURE__ */ r.jsx(kr, { severity: "info", count: d.info }) : null,
        d.total === 0 && s.complete ? /* @__PURE__ */ r.jsx("span", { className: "pill pill-ok", children: "All clear" }) : null
      ] }) : null
    ] }),
    /* @__PURE__ */ r.jsx("p", { className: "muted attention-checked", children: s ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      s.complete ? "All configured checks ran." : "Some checks could not run; this is not a complete all-clear.",
      u ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        " Checked ",
        /* @__PURE__ */ r.jsx(qe, { at: u }),
        "."
      ] }) : null
    ] }) : "No attention feed is configured, so this is unknown — not all clear." }),
    s && h.length ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
      "Not checked: ",
      h.map((m) => `${m.id}${m.reason ? ` (${m.reason.replaceAll("_", " ")})` : ""}`).join(", "),
      "."
    ] }) : null,
    s ? cj(s) ? /* @__PURE__ */ r.jsx("p", { className: "all-clear", children: "Nothing needs you right now." }) : s.items.length === 0 ? /* @__PURE__ */ r.jsx("p", { className: "muted", children: "No items were reported, but the feed is incomplete." }) : /* @__PURE__ */ r.jsx("ul", { className: "attention-list", children: s.items.map((m) => /* @__PURE__ */ r.jsx(dj, { item: m }, m.id)) }) : null
  ] });
}
const hj = 512 * 1024, gr = /* @__PURE__ */ new WeakMap();
function Wz(s, l = {}) {
  var v;
  (v = gr.get(s)) == null || v.unmount();
  const d = s.shadowRoot ?? s.attachShadow({ mode: "open" }), u = document.createElement("style");
  u.textContent = (Da + `
` + Ma).replace(/:root\b/g, ":host") + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif;overflow-wrap:anywhere}`;
  const h = document.createElement("div");
  d.replaceChildren(u, h);
  const m = _a.createRoot(h);
  let R = !0, w = "UTC";
  if (l.timeZone)
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: l.timeZone }), w = l.timeZone;
    } catch {
    }
  const p = l.heading || "Attention inbox", b = (D) => m.render(
    /* @__PURE__ */ r.jsx(Oa.Provider, { value: w, children: /* @__PURE__ */ r.jsx(fj, { data: D, heading: p }) })
  );
  b();
  const k = {
    update(D) {
      if (!R) return !1;
      let O = null;
      try {
        const $ = JSON.stringify(D);
        typeof $ == "string" && new TextEncoder().encode($).length <= hj && (O = rj(JSON.parse($)));
      } catch {
        O = null;
      }
      return b(O), O !== null;
    },
    unmount() {
      R && (R = !1, m.unmount(), d.replaceChildren(), gr.get(s) === k && gr.delete(s));
    }
  };
  return gr.set(s, k), k;
}
const pj = '.aspect-shell{--bg:#f4f5f8;--surface:#fff;--surface-2:#eef0f5;--sunken:#e7e9f0;--fg:#1a1c23;--fg-dim:#565b6b;--fg-faint:#8a90a2;--line:#d9dce5;--line-strong:#c2c6d4;--accent:#5b4bd6;--accent-dim:#ded9fa;--accent-fg:#fff;--good:#1f9254;--good-bg:#dcf2e5;--run:#2563c9;--run-bg:#dbe8fb;--warn:#b5720a;--warn-bg:#faeccd;--crit:#c0352f;--crit-bg:#fadedb;--mute:#6b7180;--mute-bg:#e4e6ee;--sec:#8338a8;--sec-bg:#f0ddf7;--radius:10px;--radius-sm:7px;--mono:"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,monospace;--head:"Space Grotesk","Inter",system-ui,sans-serif;--shadow:0 1px 2px rgba(20,22,35,.06),0 8px 24px rgba(20,22,35,.08);display:flex;flex-direction:column;height:100dvh;background:var(--bg);color:var(--fg);font-size:14px;line-height:1.45}@media(prefers-color-scheme:dark){.aspect-shell:not([data-theme=light]){--bg:#0e0f15;--surface:#171923;--surface-2:#1e212d;--sunken:#12141c;--fg:#eceef5;--fg-dim:#a4a9bb;--fg-faint:#6e7489;--line:#2a2e3c;--line-strong:#3a3f52;--accent:#8f82f2;--accent-dim:#2a2556;--accent-fg:#0e0f15;--good:#4cc585;--good-bg:#15321f;--run:#6aa1f5;--run-bg:#132542;--warn:#e0a53f;--warn-bg:#3a2b0e;--crit:#ef6b63;--crit-bg:#3a1512;--mute:#8a90a2;--mute-bg:#242734;--sec:#c98fe4;--sec-bg:#2d1639;--shadow:0 1px 2px rgba(0,0,0,.4),0 10px 30px rgba(0,0,0,.45);color-scheme:dark}}.aspect-shell>.bar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:10px 16px;background:var(--surface);border-bottom:1px solid var(--line)}.aspect-shell .brand{display:flex;align-items:center;gap:9px;font-family:var(--head);font-weight:600;font-size:16px;text-decoration:none;color:var(--fg)}.aspect-shell .logo{width:22px;height:22px;border-radius:6px;background:conic-gradient(from 210deg,var(--accent),#b5a6ff 55%,var(--accent));box-shadow:inset 0 0 0 1px #ffffff40}.aspect-shell .bar-spacer{flex:1}.aspect-shell .bar .hint{font-size:12px;color:var(--fg-faint)}.aspect-shell>.body{flex:1;display:flex;min-height:0}.aspect-shell .rail{width:188px;flex:0 0 188px;background:var(--surface);border-right:1px solid var(--line);padding:12px 10px;display:flex;flex-direction:column;gap:2px;overflow-y:auto}.aspect-shell .rail-h{font-size:10.5px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--fg-faint);padding:8px 10px 5px}.aspect-shell .aspect-btn{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:transparent;border:1px solid transparent;border-radius:var(--radius-sm);padding:8px 10px;color:var(--fg-dim);font-weight:500}.aspect-shell .aspect-btn:hover{background:var(--surface-2);color:var(--fg)}.aspect-shell .aspect-btn[aria-current=true]{background:var(--accent-dim);color:var(--accent);font-weight:600}.aspect-shell .aspect-btn .ico{width:17px;text-align:center;flex:0 0 17px;opacity:.9}.aspect-shell .rail-foot{margin-top:auto;padding:10px;border-top:1px solid var(--line);font-size:11px;color:var(--fg-faint);line-height:1.5}.aspect-shell .aspect-stage{flex:1;min-width:0;display:flex;min-height:0;overflow:hidden}.aspect-shell .pane{min-width:0;display:flex;flex-direction:column;overflow:hidden;border-right:1px solid var(--line)}.aspect-shell .aspect-stage[style*=column] .pane{border-right:0;border-bottom:1px solid var(--line)}.aspect-shell .pane:last-child{border-right:0;border-bottom:0}.aspect-shell .pane:focus-within .pane-head{box-shadow:inset 0 2px 0 var(--accent)}.aspect-shell .pane-head{display:flex;align-items:center;gap:10px;padding:9px 14px;border-bottom:1px solid var(--line);background:var(--surface)}.aspect-shell .pane-head .ico{opacity:.9}.aspect-shell .pane-head .pane-actions{margin-left:auto;display:flex;gap:6px;align-items:center}.aspect-shell .pane-body{flex:1;overflow:auto;padding:14px 16px}.aspect-shell select,.aspect-shell .iconbtn,.aspect-shell button.ctl{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:6px 9px;color:var(--fg);font-size:12.5px}.aspect-shell select{max-width:14rem}.aspect-shell .iconbtn{line-height:1;padding:6px 9px}.aspect-shell .iconbtn:hover,.aspect-shell button.ctl:hover{background:var(--surface-2);border-color:var(--line-strong)}.aspect-shell input[type=range]{width:5rem}.aspect-shell>details{background:var(--surface);border-bottom:1px solid var(--line);padding:0 16px}.aspect-shell>details summary{cursor:pointer;padding:8px 0;font-size:12.5px;color:var(--fg-dim)}.aspect-shell .aspect-tools{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem;padding-bottom:10px}.aspect-shell>details p{font-size:12px;color:var(--fg-faint);margin:0 0 10px}.aspect-shell .pane-body h1,.aspect-shell .pane-body h2,.aspect-shell .pane-body h3{font-family:var(--head);font-weight:600;letter-spacing:-.01em}.aspect-shell .pane-body .hint{font-size:12px;color:var(--fg-faint)}.aspect-shell .pane-body table{width:100%;border-collapse:collapse;font-size:13px}.aspect-shell .pane-body th{text-align:left;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--fg-faint);padding:6px 10px;border-bottom:1px solid var(--line)}.aspect-shell .pane-body td{padding:8px 10px;border-bottom:1px solid var(--line)}.aspect-shell .pane-body tr[data-standing=proven] td:nth-child(2){color:var(--good)}.aspect-shell .pane-body .stale-notice{color:var(--warn)}.aspect-shell .pane-body a{color:var(--accent)}@media(max-width:760px){.aspect-shell>.body{flex-direction:column}.aspect-shell .rail{width:100%;flex:none;flex-direction:row;overflow-x:auto;border-right:0;border-bottom:1px solid var(--line);padding:8px;gap:4px}.aspect-shell .rail-h,.aspect-shell .rail-foot{display:none}.aspect-shell .aspect-btn{width:auto;white-space:nowrap}}', gj = ".lineage{margin-block:1rem;overflow-wrap:anywhere;min-width:0}.lineage summary{cursor:pointer;font-weight:600}.lineage-controls{display:flex;flex-wrap:wrap;align-items:center;gap:.75rem}.lineage-controls>*,.lineage select{max-width:100%}.lineage-scroll{overflow:auto;margin-block:.75rem;border:1px solid var(--line);background:var(--bg)}.lineage .lineage-node{position:absolute;width:200px;height:64px;padding:4px;color:var(--ink);background:var(--surface);border:2px solid var(--line);border-radius:8px}.lineage-node code{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.lineage .lineage-node[data-standing]{border-color:var(--priority-p1);background:color-mix(in srgb,#d9b44a 18%,var(--surface))}.lineage .lineage-node[data-standing=Covered]{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 15%,var(--surface))}.lineage-node[aria-pressed=true]{outline:3px solid var(--ink)}.lineage-node[data-dim=true]:not(:focus,:hover){opacity:.42}.lineage dl>div{display:grid;grid-template-columns:minmax(7rem,24%) 1fr;border-bottom:1px solid var(--line);padding-block:.25rem}.lineage dd{margin:0;font-family:monospace}";
function mr(s, l, d, u, h, m) {
  return { id: s, titleKey: l, icon: d, route: u, requires: h, Component: G.lazy(m) };
}
const vr = (s) => async () => {
  const { Live: l } = await Promise.resolve().then(() => $z);
  return { default: ({ source: d }) => /* @__PURE__ */ r.jsx(l, { source: d, view: s }) };
}, mj = [
  mr("oversight", "Oversight", "⚖️", "/instances/:id?view=oversight", "view", vr("oversight")),
  mr("frog", "Frog board", "📋", "/instances/:id?view=frog-kanban", "view", vr("frog-kanban")),
  mr("evidence", "Evidence", "◆", "/evidence", "view", vr("evidence")),
  mr("lineage", "Lineage", "🧬", "/lineage", "view", vr("provenance"))
], vj = [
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
vj.map((s) => s.id);
function yj(s, l) {
  return rm(l).length ? s.filter((d) => d.requires === "view") : [];
}
function rm(s) {
  return Array.isArray(s) ? s.filter((l) => (l == null ? void 0 : l.type) === "rebekah" && // Dash ids are UUIDs (checked in instances()); an unpaired local gateway
  // names itself with any short safe token (D2: no Dash pairing required).
  typeof l.id == "string" && /^[A-Za-z0-9_-]{1,64}$/.test(l.id) && typeof l.name == "string") : [];
}
function bj(s) {
  const l = /* @__PURE__ */ new Map();
  for (const d of s) {
    const u = typeof d.host == "string" ? d.host : "";
    l.set(u, [...l.get(u) ?? [], d]);
  }
  return [...l].map(([d, u]) => ({ host: d, instances: u }));
}
const kj = 3e5, xj = 3e4;
function wj(s, l, d) {
  const u = { kind: "gap" }, h = s == null ? void 0 : s.data, m = l === "provenance" ? h == null ? void 0 : h.edges : h == null ? void 0 : h.items;
  if (!s || s.view !== l || (h == null ? void 0 : h.schema) !== `rebekah.${l}.v1` || h.stale !== !1 || !Array.isArray(m)) return u;
  const R = d - Date.parse(h.observedAt ?? "");
  if (!(R >= 0 && R <= kj)) return u;
  if (l === "frog-kanban") {
    const w = h, p = d - Date.parse(w.sourceObservedAt ?? "");
    if (w.readOnly !== !0 || w.status !== "ready" || !(p >= 0 && p <= xj)) return u;
  }
  if (l === "oversight") {
    const w = h;
    if (w.enabled !== !0) return { kind: "ephor-off" };
    if (w.count !== w.items.length) return u;
  }
  return { kind: "ok", data: s.data };
}
const lm = ["phone", "tablet", "laptop", "desktop"];
function Og(s) {
  return s < 640 ? "phone" : s < 1024 ? "tablet" : s < 1536 ? "laptop" : "desktop";
}
const cm = [1, 5, 15, 30, 60], Sj = { axis: "row", panes: [{ id: "home", size: 5 }] };
function jj(s, l) {
  var R;
  function d(w) {
    const p = Array.isArray(w == null ? void 0 : w.panes) ? w.panes.slice(0, 4).filter((b, k, v) => l.includes(b == null ? void 0 : b.id) && v.findIndex((D) => (D == null ? void 0 : D.id) === b.id) === k).map(({ id: b, size: k }) => ({ id: b, size: Number.isInteger(k) && k >= 1 && k <= 10 ? k : 5 })) : [];
    return p.length ? { axis: (w == null ? void 0 : w.axis) === "column" ? "column" : "row", panes: p } : l.includes("home") || !l.length ? Sj : { axis: "row", panes: [{ id: l[0], size: 5 }] };
  }
  let u = {};
  try {
    u = JSON.parse(s || "{}") ?? {};
  } catch {
  }
  const h = [];
  if (Array.isArray(u.saved)) for (const w of u.saved.slice(0, 24)) {
    const p = w == null ? void 0 : w.name;
    typeof p == "string" && p.trim() && p.length <= 40 && !h.some((b) => b.name === p) && h.push({ name: p, layout: d(w.layout) });
  }
  const m = {};
  for (const w of lm) {
    const p = (R = u.defaults) == null ? void 0 : R[w];
    h.some((b) => b.name === p) && (m[w] = p);
  }
  return { current: d(u.current), saved: h, defaults: m, idle: cm.find((w) => w === u.idle) ?? 15 };
}
function Ug(s, l, d) {
  var u;
  return l === d ? s.current : ((u = s.saved.find((h) => h.name === s.defaults[d])) == null ? void 0 : u.layout) ?? s.current;
}
function zj(s, l) {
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
        const h = u + l.delta;
        d[h] && ([d[u], d[h]] = [d[h], d[u]]);
        break;
      }
    }
  }
  return { ...s, panes: d };
}
function Cj(s, l, d, u) {
  return l >= s ? null : u ? l + d : s;
}
function Aj(s, l) {
  G.useEffect(() => {
    const d = s * 6e4;
    let u = Date.now() + d, h;
    function m(w) {
      const p = Date.now(), b = Cj(u, p, d, !!w && w.type !== "visibilitychange" && w.type !== "pageshow");
      if (clearTimeout(h), b === null) {
        l();
        return;
      }
      u = b, h = window.setTimeout(m, u - p);
    }
    const R = ["keydown", "pointerdown", "pointermove", "wheel", "visibilitychange", "pageshow"];
    return R.forEach((w) => window.addEventListener(w, m, !0)), m(), () => {
      clearTimeout(h), R.forEach((w) => window.removeEventListener(w, m, !0));
    };
  }, [s, l]);
}
function Rj({ aspects: s, context: l, storageKey: d, lock: u, home: h }) {
  const m = G.useRef([]), R = G.useRef(Og(innerWidth)), [w, p] = G.useState(""), [b, k] = G.useState(!1), [v, D] = G.useState(() => {
    let M = null;
    try {
      M = localStorage.getItem(d);
    } catch {
    }
    const L = jj(M, s.map((V) => V.id));
    return { ...L, current: Ug(L, null, R.current) };
  }), { current: O, saved: $, defaults: ie, idle: J } = v, je = (M) => D((L) => ({ ...L, ...M })), ye = (M) => je({ current: zj(O, M) });
  Aj(J, u), G.useEffect(() => {
    try {
      localStorage.setItem(d, JSON.stringify(v));
    } catch {
      k(!0);
    }
  }, [v, d]), G.useEffect(() => {
    function M() {
      const L = R.current, V = Og(innerWidth);
      L !== V && (R.current = V, D((pe) => ({ ...pe, current: Ug(pe, L, V) })));
    }
    return window.addEventListener("resize", M), () => window.removeEventListener("resize", M);
  }, []), G.useEffect(() => {
    function M(L) {
      var de, Ye, cn, kn;
      if (L.metaKey || L.ctrlKey || L.isComposing || (L.shiftKey && !L.altKey && L.code === "KeyL" && !(L.target instanceof Element && L.target.closest("input,textarea,[contenteditable]")) && (L.preventDefault(), u()), !L.altKey || L.shiftKey || !["Comma", "Period"].includes(L.code))) return;
      L.preventDefault();
      const V = Number(((cn = (Ye = (de = L.target) == null ? void 0 : de.closest) == null ? void 0 : Ye.call(de, "[data-pane]")) == null ? void 0 : cn.getAttribute("data-pane")) ?? 0), pe = O.panes.length;
      (kn = m.current[(V + (L.code === "Comma" ? -1 : 1) + pe) % pe]) == null || kn.focus();
    }
    return window.addEventListener("keydown", M, !0), () => window.removeEventListener("keydown", M, !0);
  }, [O, u]);
  const Me = s.find((M) => !O.panes.some((L) => L.id === M.id)), Ze = $.map((M) => /* @__PURE__ */ r.jsx("option", { children: M.name }, M.name)), se = w.trim(), Te = (M) => {
    var V;
    const L = O.panes.findIndex((pe) => pe.id === M);
    if (L >= 0) {
      (V = m.current[L]) == null || V.focus();
      return;
    }
    O.panes.length < 4 ? ye({ type: "add", id: M }) : ye({ type: "show", index: O.panes.length - 1, id: M });
  };
  return /* @__PURE__ */ r.jsxs("div", { className: "aspect-shell", children: [
    /* @__PURE__ */ r.jsxs("header", { className: "bar", children: [
      h,
      /* @__PURE__ */ r.jsx("button", { className: "ctl", disabled: !Me || O.panes.length === 4, onClick: () => Me && ye({ type: "add", id: Me.id }), children: "+ Pane" }),
      /* @__PURE__ */ r.jsx("button", { className: "ctl", onClick: () => ye({ type: "axis" }), children: O.axis === "row" ? "Stack vertically" : "Arrange horizontally" }),
      /* @__PURE__ */ r.jsxs("select", { "aria-label": "Load layout", value: "", onChange: (M) => {
        const L = $.find((V) => V.name === M.target.value);
        L && (je({ current: L.layout }), p(L.name));
      }, children: [
        /* @__PURE__ */ r.jsx("option", { value: "", children: "Layouts" }),
        Ze
      ] }),
      /* @__PURE__ */ r.jsx("span", { className: "bar-spacer" }),
      /* @__PURE__ */ r.jsx("span", { className: "hint", children: "Alt+, / Alt+. to switch panes" }),
      /* @__PURE__ */ r.jsx("button", { className: "ctl", onClick: u, children: "Lock · Shift+L" })
    ] }),
    /* @__PURE__ */ r.jsxs("details", { children: [
      /* @__PURE__ */ r.jsx("summary", { children: "Layouts and auto-lock" }),
      /* @__PURE__ */ r.jsxs("div", { className: "aspect-tools", children: [
        /* @__PURE__ */ r.jsx("input", { "aria-label": "Layout name", placeholder: "Layout name", maxLength: 40, value: w, onChange: (M) => p(M.target.value) }),
        /* @__PURE__ */ r.jsx(
          "button",
          {
            className: "ctl",
            disabled: !se || $.length >= 24 && !$.some((M) => M.name === se),
            onClick: () => je({ saved: [...$.filter((M) => M.name !== se), { name: se, layout: O }] }),
            children: $.some((M) => M.name === se) ? "Replace layout" : "Save layout"
          }
        ),
        lm.map((M) => /* @__PURE__ */ r.jsxs("label", { children: [
          M,
          " ",
          /* @__PURE__ */ r.jsxs(
            "select",
            {
              value: ie[M] ?? "",
              onChange: (L) => je({ defaults: { ...ie, [M]: L.target.value } }),
              children: [
                /* @__PURE__ */ r.jsx("option", { value: "", children: "Keep current" }),
                Ze
              ]
            }
          )
        ] }, M)),
        /* @__PURE__ */ r.jsxs("label", { children: [
          "Lock after ",
          /* @__PURE__ */ r.jsx("select", { value: J, onChange: (M) => je({ idle: Number(M.target.value) }), children: cm.map((M) => /* @__PURE__ */ r.jsxs("option", { value: M, children: [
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
            "aria-current": O.panes.some((L) => L.id === M.id),
            onClick: () => Te(M.id),
            children: [
              /* @__PURE__ */ r.jsx("span", { className: "ico", "aria-hidden": "true", children: M.icon }),
              M.titleKey
            ]
          },
          M.id
        )),
        /* @__PURE__ */ r.jsx("div", { className: "rail-foot", children: "One graph, many aspects. Views are projections — not screens." })
      ] }),
      /* @__PURE__ */ r.jsx("div", { className: "aspect-stage", style: { flexDirection: O.axis }, children: O.panes.map(({ id: M, size: L }, V) => {
        const pe = s.find((de) => de.id === M);
        return pe ? /* @__PURE__ */ r.jsxs("section", { className: "pane", "data-pane": V, "aria-label": pe.titleKey, style: { flex: L }, children: [
          /* @__PURE__ */ r.jsxs("div", { className: "pane-head", children: [
            /* @__PURE__ */ r.jsx("span", { className: "ico", "aria-hidden": "true", children: pe.icon }),
            /* @__PURE__ */ r.jsx(
              "select",
              {
                className: "ctl",
                ref: (de) => {
                  m.current[V] = de;
                },
                "aria-label": `Pane ${V + 1}`,
                value: M,
                onChange: (de) => ye({ type: "show", index: V, id: de.target.value }),
                children: s.filter((de) => de.id === M || !O.panes.some((Ye) => Ye.id === de.id)).map((de) => /* @__PURE__ */ r.jsx("option", { value: de.id, children: de.titleKey }, de.id))
              }
            ),
            O.panes.length > 1 && /* @__PURE__ */ r.jsxs("div", { className: "pane-actions", children: [
              /* @__PURE__ */ r.jsx(
                "input",
                {
                  "aria-label": "Relative pane size",
                  type: "range",
                  min: "1",
                  max: "10",
                  value: L,
                  onChange: (de) => ye({ type: "size", index: V, size: Number(de.target.value) })
                }
              ),
              /* @__PURE__ */ r.jsx("button", { className: "iconbtn", "aria-label": "Move earlier", disabled: !V, onClick: () => ye({ type: "move", index: V, delta: -1 }), children: "−1" }),
              /* @__PURE__ */ r.jsx("button", { className: "iconbtn", "aria-label": "Move later", disabled: V === O.panes.length - 1, onClick: () => ye({ type: "move", index: V, delta: 1 }), children: "+1" }),
              /* @__PURE__ */ r.jsx("button", { className: "iconbtn", "aria-label": "Close pane", onClick: () => ye({ type: "remove", index: V }), children: "×" })
            ] })
          ] }),
          /* @__PURE__ */ r.jsx("div", { className: "pane-body", children: /* @__PURE__ */ r.jsx(G.Suspense, { fallback: /* @__PURE__ */ r.jsx("p", { role: "status", children: "Loading…" }), children: /* @__PURE__ */ r.jsx(pe.Component, { ...l }) }) })
        ] }, M) : null;
      }) })
    ] })
  ] });
}
const Tj = /* @__PURE__ */ new Set(["proven", "incomplete"]), Nj = (s) => typeof s == "string" && /^[A-Za-z0-9][A-Za-z0-9._/-]{0,119}$/.test(s), yu = (s) => Number.isSafeInteger(s) && s >= 0 && s <= 1e8, Ej = (s) => typeof s == "boolean";
function _j(s) {
  return !s || typeof s != "object" || Array.isArray(s) || !Nj(s.id) || !Tj.has(s.standing) || !yu(s.required) || !yu(s.current) || !yu(s.descendants) || !Ej(s.complete_evidence) || s.standing === "proven" && !(s.complete_evidence && s.required > 0 && s.current >= s.required) ? !1 : Object.keys(s).every((l) => ["id", "standing", "required", "current", "descendants", "complete_evidence"].includes(l));
}
function Dj(s) {
  return !!s && typeof s == "object" && Array.isArray(s.items) && s.items.length <= 200;
}
function Mj(s) {
  const l = /* @__PURE__ */ new Set(), d = [];
  let u = 0;
  for (const h of Array.isArray(s == null ? void 0 : s.items) ? s.items : []) {
    if (d.length >= 200) break;
    if (!_j(h) || l.has(h.id)) {
      u++;
      continue;
    }
    l.add(h.id), d.push({
      id: h.id,
      standing: h.standing,
      required: h.required,
      current: h.current,
      descendants: h.descendants,
      complete_evidence: h.complete_evidence
    });
  }
  return { count: d.length, rejected: u, items: d };
}
const xr = (s, l) => typeof s == "string" && s.length > 0 && s.length <= l, Oj = (s, l) => s === null || xr(s, l), Uj = { target: 100, source: 500, build_command: 500, install_path: 300, note: 500 }, Bj = /^[0-9a-f]{64}$/, Lj = /^[0-9a-f]{40}$/;
function qj(s, l) {
  var d;
  if (!s || s.source !== "rebekah-gateway" || s.read_only !== !0 || !["ready", "disabled", "unavailable"].includes(s.status) || !Array.isArray(s.items)) return !1;
  if (s.status !== "ready") return s.items.length === 0;
  if (s.items.length > 500) return !1;
  for (const u of s.items) {
    if (!u || !xr(u.tool, 64) || !xr(u.version, 64) || !Bj.test(u.sha256) || !xr(u.snapshot_id, 200) || l(u.published_at) === null || u.bytes !== null && !(Number.isSafeInteger(u.bytes) && u.bytes >= 0)) return !1;
    for (const [h, m] of Object.entries(Uj)) if (!Oj(u[h], m)) return !1;
    if (u.source_commit !== null && !(Lj.test(u.source_commit) && ((d = u.source) != null && d.endsWith(`@${u.source_commit}`)))) return !1;
  }
  return !0;
}
function Hj(s) {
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
const Yj = /* @__PURE__ */ new Set(["promotes", "derived_from"]), Bg = (s) => typeof s == "string" && s.length > 0 && s.length <= 200 && !s.includes("://") && !/[\s@]/.test(s), Qj = (s) => s === null || typeof s == "string" && /^[0-9a-f]{1,128}$/.test(s);
function Gj(s) {
  return (s == null ? void 0 : s.schema) === "provenance.edge.v1" && Yj.has(s.kind) && Bg(s.from) && Bg(s.to) && s.from !== s.to && Qj(s.subject ?? null) && typeof s.frog == "boolean" && // A promotes edge is the one anchored to a Frog observation; derived_from
  // carries neither flag. Reject a mislabelled edge rather than show it.
  (s.kind === "promotes" ? s.frog === !0 : s.frog === !1 && (s.subject ?? null) === null);
}
function Kj(s) {
  return Array.isArray(s == null ? void 0 : s.edges) && s.edges.length <= 500;
}
function Vj(s) {
  const l = [], d = /* @__PURE__ */ new Set();
  for (const u of Array.isArray(s == null ? void 0 : s.edges) ? s.edges.slice(0, 500) : []) {
    if (!Gj(u)) continue;
    const h = `${u.kind}\0${u.from}\0${u.to}`;
    d.has(h) || (d.add(h), l.push({ kind: u.kind, from: u.from, to: u.to, subject: u.subject ?? null, frog: u.frog }));
  }
  return {
    count: Number.isInteger(s == null ? void 0 : s.count) ? s.count : l.length,
    rejected: (Array.isArray(s == null ? void 0 : s.edges) ? Math.min(s.edges.length, 500) : 0) - l.length,
    edges: l
  };
}
new TextEncoder();
new TextDecoder();
const ve = (s, l = 200) => typeof s == "string" ? s.slice(0, l) : s == null ? null : String(s).slice(0, l), Ai = (s) => Number.isFinite(s) ? s : null, yr = (s, l = 20) => Array.isArray(s) ? s.slice(0, l).map((d) => ve(d, 120)) : [], Zj = /* @__PURE__ */ new Set(["absent", "disabled", "external", "enabled"]), $j = /^(bridge|mcp:[a-z][a-z0-9-]{0,31})$/;
function Pj(s, l) {
  var h, m, R, w;
  const d = { schema: ve(l == null ? void 0 : l.schema, 80), observedAt: ve(l == null ? void 0 : l.observed_at, 40), stale: !!(l != null && l.stale) };
  if (s === "daily-agenda") return { ...d, ...am(l) };
  if (s === "frog-kanban") return { ...d, ...em(l) };
  if (s === "binaries") return { ...d, ...Hj(l) };
  if (s === "evidence") return { ...d, ...Mj(l) };
  if (s === "provenance") return { ...d, ...Vj(l) };
  if (s === "system")
    return {
      ...d,
      auth: yr(l == null ? void 0 : l.auth, 5),
      backends: Object.keys(l != null && l.backends && typeof l.backends == "object" ? l.backends : {}).slice(0, 20).map((p) => ve(p, 40)),
      ephor: !!((h = l == null ? void 0 : l.ephor) != null && h.exposed),
      // Ephor is opt-in on the instance: absent, disabled, external or
      // enabled. An older gateway sends no state.
      ephorState: Zj.has((m = l == null ? void 0 : l.ephor) == null ? void 0 : m.state) ? l.ephor.state : null,
      ...(l == null ? void 0 : l.runtime) !== void 0 ? { runtime: ju(l.runtime, Yn) } : {},
      ...(l == null ? void 0 : l.preservation) !== void 0 ? { preservation: zu(l.preservation, Yn) } : {}
    };
  const u = Array.isArray(l == null ? void 0 : l.items) ? l.items.slice(0, 200) : [];
  return s === "oversight" ? {
    ...d,
    count: Ai(l == null ? void 0 : l.count) ?? u.length,
    // False when the instance runs without Ephor: nothing can be held.
    // An older gateway omits it, and always had Ephor.
    enabled: (l == null ? void 0 : l.enabled) !== !1,
    decisions: { oversight: !!((R = l == null ? void 0 : l.decisions) != null && R.oversight), review: !!((w = l == null ? void 0 : l.decisions) != null && w.review) },
    items: u.slice(0, 100).map((p) => ({
      requestId: ve(p == null ? void 0 : p.request_id, 80),
      status: ve(p == null ? void 0 : p.status, 40),
      agentClass: ve(p == null ? void 0 : p.agent_class, 80),
      action: ve(p == null ? void 0 : p.action),
      arguments: yr(p == null ? void 0 : p.arguments, 10),
      riskLevel: ve(p == null ? void 0 : p.risk_level, 40),
      riskFlags: yr(p == null ? void 0 : p.risk_flags, 10),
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
      source: $j.test((p == null ? void 0 : p.source) ?? "") ? p.source : null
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
        attention: yr(p == null ? void 0 : p.attention, 10),
        // WeftMark's own task bindings; `frog` marks a task id that is a Frog slug.
        tasks: (Array.isArray(p == null ? void 0 : p.tasks) ? p.tasks : []).slice(0, 20).filter((v) => typeof (v == null ? void 0 : v.id) == "string" && v.id && v.id.length <= 200).map((v) => ({ id: v.id, frog: v.frog === !0, bindingState: ve(v.binding_state, 40) }))
      };
    })
  };
}
const Lg = {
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
}, Xj = 300;
function Jj(s, l, d) {
  if (!Lg[s]) return { ok: !1, error: "unknown_view" };
  if (!l || typeof l != "object" || Array.isArray(l)) return { ok: !1, error: "not_an_object" };
  if (l.schema !== Lg[s]) return { ok: !1, error: "wrong_schema" };
  const u = Yn(l.observed_at);
  return u === null ? { ok: !1, error: "bad_observed_at" } : u > d + Xj ? { ok: !1, error: "observed_in_future" } : s !== "system" && s !== "provenance" && !Array.isArray(l.items) ? { ok: !1, error: "no_items" } : s === "daily-agenda" && !tm(l, Yn) ? { ok: !1, error: "invalid_agenda" } : s === "frog-kanban" && !Wg(l, Yn, d) ? { ok: !1, error: "invalid_frog" } : s === "binaries" && !qj(l, Yn) ? { ok: !1, error: "invalid_binaries" } : s === "evidence" && !Dj(l) ? { ok: !1, error: "invalid_evidence" } : s === "provenance" && !Kj(l) ? { ok: !1, error: "invalid_provenance" } : { ok: !0, data: Pj(s, l), observedAt: u };
}
const br = /* @__PURE__ */ new WeakMap();
function Ij(s) {
  return {
    ...s,
    async read(l, d, u) {
      const h = await s.read(l, d, u);
      if (!h || h.view !== d) return null;
      const m = Jj(d, h.data, Math.floor(Date.now() / 1e3));
      return m.ok ? { view: d, data: m.data } : null;
    }
  };
}
function Fj(s) {
  const l = s;
  return !!l && l.surface === "local" && typeof l.storageKey == "string" && /^[\w.:@-]{1,128}$/.test(l.storageKey) && Array.isArray(l.instances) && typeof l.read == "function" && typeof l.lock == "function";
}
function e2(s, l) {
  var O;
  (O = br.get(s)) == null || O.unmount();
  const d = s.shadowRoot ?? s.attachShadow({ mode: "open" }), u = document.createElement("style");
  u.textContent = [Da, Ma, pj, gj].join(`
`).replace(/:root\b/g, ":host") + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif;overflow-wrap:anywhere}`;
  const h = document.createElement("div");
  d.replaceChildren(u, h);
  const m = _a.createRoot(h);
  let R = !0, w = "UTC";
  if (l.timeZone)
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: l.timeZone }), w = l.timeZone;
    } catch {
    }
  let p = "open", b = null;
  const k = () => {
    const $ = b, ie = $ ? yj(mj, $.instances) : [], J = $ ? p === "ending" ? /* @__PURE__ */ r.jsx("p", { role: "status", children: "Locked. Ending session…" }) : p === "failed" ? /* @__PURE__ */ r.jsxs("section", { className: "panel", children: [
      /* @__PURE__ */ r.jsx("p", { role: "alert", children: "Locked. Session sign-out unconfirmed." }),
      /* @__PURE__ */ r.jsx("button", { onClick: v, children: "Retry sign-out" })
    ] }) : p === "locked" ? /* @__PURE__ */ r.jsxs("section", { className: "panel", children: [
      /* @__PURE__ */ r.jsx("h1", { children: "Workspace locked" }),
      /* @__PURE__ */ r.jsx("p", { children: "Sign in to the console again to continue." })
    ] }) : ie.length ? /* @__PURE__ */ r.jsx(
      Rj,
      {
        aspects: ie,
        context: { source: $ },
        storageKey: "local.shell.v1." + $.storageKey,
        lock: v,
        home: /* @__PURE__ */ r.jsxs("a", { className: "brand", href: $.homeHref ?? "/", children: [
          /* @__PURE__ */ r.jsx("span", { className: "logo", "aria-hidden": "true" }),
          "Console"
        ] })
      }
    ) : /* @__PURE__ */ r.jsx("p", { children: "No instance on this host emits viewable evidence yet." }) : /* @__PURE__ */ r.jsx("p", { role: "status", children: "Console source not available." });
    m.render(/* @__PURE__ */ r.jsx(Oa.Provider, { value: w, children: J }));
  };
  async function v() {
    if (!(!R || !b || p === "ending")) {
      p = "ending", k();
      try {
        p = await b.lock() ? "locked" : "failed";
      } catch {
        p = "failed";
      }
      R && k();
    }
  }
  const D = {
    update($) {
      return R ? (b = Fj($) ? Ij($) : null, k(), b !== null) : !1;
    },
    unmount() {
      R && (R = !1, m.unmount(), d.replaceChildren(), br.get(s) === D && br.delete(s));
    }
  };
  return br.set(s, D), D.update(l.source), D;
}
const n2 = "ragbaz-operator-views.v1", um = "مساحة العمل", dm = "الحساب", fm = "العنوان", hm = "الوكلاء", pm = "الأجهزة", gm = "متصل", mm = "مؤكد", vm = "إلغاء", ym = "الرئيسية", bm = "المثيلات", km = "عمليات التسليم", xm = "القضايا", wm = "السجل", Sm = "Pieces", jm = "الإعدادات", zm = "الموظفون", Cm = "الإشعارات", Am = "مفعّل", Rm = "جارٍ التحقق", Tm = "لا يوجد", Nm = "أُضيف", Em = "البصمة", _m = "اللغة", Dm = "نشط", Mm = "منتهي الصلاحية", Om = "ملغى", Um = "يصل إلى", Bm = "تنتهي الصلاحية", Lm = "الصلاحيات", qm = "المدة", Hm = "اقترن", Ym = "ملغى", Qm = "تنتهي صلاحيته", Gm = "منتهي الصلاحية", Km = "إلغاء الوصول", Vm = "غير معروف", Zm = "تنزيل", $m = "نسخ", Pm = "تم", Xm = "أُنشئت", Jm = "إزالة", Im = "البريد الإلكتروني", Wj = {
  Workspace: um,
  Account: dm,
  "Keys & access": "المفاتيح والوصول",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "كل ما يمكنه التصرف باسمك في مكان واحد. تظهر الرموز والرموز المميزة مرة واحدة عند إصدارها، ولا تُحفظ إلا كبصمات تجزئة. التغييرات التي تتم في Dash مسجلة في سجل نشاطك.",
  "On this page": "في هذه الصفحة",
  "Sign-in": "تسجيل الدخول",
  "Recovery codes": "رموز الاسترداد",
  Address: fm,
  Agents: hm,
  Devices: pm,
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
  connected: gm,
  "not connected": "غير متصل",
  "Manage connection": "إدارة الاتصال",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "أنت لا تملك أي مثيل ولا تديره. المالكون والمشرفون هم من يديرون اتصاله.",
  "Check your new address for a confirmation link.": "ابحث عن رابط التأكيد في عنوانك الجديد.",
  "Sign-in address": "عنوان تسجيل الدخول",
  "Sign-in e-mail address": "البريد الإلكتروني لتسجيل الدخول",
  Confirmed: mm,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "يتم تسجيل الدخول إلى حسابك في ragbaz.cc، الذي يستخدمه Dash وPieces، بروابط تُرسل إلى هذا العنوان. يصبح العنوان الجديد ساريًا بعد تأكيده برابط، ويُخطر العنوان القديم بذلك.",
  "New address": "العنوان الجديد",
  "Send confirmation link": "إرسال رابط التأكيد",
  Cancel: vm,
  "Change address": "تغيير العنوان",
  Home: ym,
  Instances: bm,
  "Fleet CI & artifacts": "CI والمخرجات",
  Handoffs: km,
  Cases: xm,
  History: wm,
  Pieces: Sm,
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
  Settings: jm,
  Staff: zm,
  "Sign out": "تسجيل الخروج",
  "Notifications enabled for this account on this browser.": "تم تفعيل الإشعارات لهذا الحساب في هذا المتصفح.",
  "Notifications disabled on this browser.": "تم إيقاف الإشعارات في هذا المتصفح.",
  Notifications: Cm,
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
  enabled: Am,
  "provider unavailable": "المزوّد غير متاح",
  "Remove subscription": "إزالة الاشتراك",
  "This browser": "هذا المتصفح",
  "Key created. Pin its public key in your Rebekah instance (below).": "تم إنشاء المفتاح. ثبّت مفتاحه العام في مثيل Rebekah لديك (أدناه).",
  "This browser cannot make X25519 keys.": "لا يمكن لهذا المتصفح إنشاء مفاتيح X25519.",
  "Session history keys": "مفاتيح سجل الجلسات",
  Checking: Rm,
  "{n} active": "النشطة: {n}",
  None: Tm,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "يمكن لمثيل Rebekah أن يرسل إليك سجل جلساته مختومًا لأحد هذه المفاتيح. لا يستطيع فتحه إلا متصفح يملك المفتاح الخاص؛ يحفظ Dash النص المشفر ولا يمكنه قراءته.",
  added: Nm,
  "private key in this browser": "المفتاح الخاص في هذا المتصفح",
  "private key in another browser": "المفتاح الخاص في متصفح آخر",
  Fingerprint: Em,
  "Pin it in Rebekah:": "ثبّته في Rebekah:",
  "Revoke (deletes its sealed histories)": "إلغاء المفتاح (يحذف السجلات المختومة له)",
  "Key label": "اسم المفتاح",
  "Label, e.g. laptop": "الاسم، مثل: حاسوب محمول",
  "Create key in this browser": "إنشاء مفتاح في هذا المتصفح",
  "The private key cannot be exported or backed up: clearing this browser’s site data loses it. Then revoke it and create a new one.": "لا يمكن تصدير المفتاح الخاص ولا نسخه احتياطيًا: مسح بيانات الموقع في هذا المتصفح يؤدي إلى فقدانه. عندها ألغه وأنشئ مفتاحًا جديدًا.",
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
  Language: _m,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "لا توجد في Dash نصوص بلغة {language} بعد، لذلك تُعرض بلغة {shown}.",
  "* No texts yet: another language is shown.": "* لا توجد نصوص بعد: تُعرض لغة أخرى.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "هذه النصوص مترجمة آليًا ولم تُراجع. إذا كان شيء ما غير واضح، فالنص الإنجليزي أو السويدي هو المعتمد.",
  "Checking…": "جارٍ التحقق…",
  "Expires soon": "تنتهي الصلاحية قريبًا",
  Active: Dm,
  "Not created": "لم يُنشأ",
  Expired: Mm,
  Revoked: Om,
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
  Reaches: Um,
  "your instances, Frog snapshots and permitted audit logs": "مثيلاتك ولقطات Frog وسجلات التدقيق المسموح بها",
  ", your private artifacts": "، ومخرجاتك الخاصة",
  ", your RBQ repository": "، ومستودع RBQ الخاص بك",
  "your personal handoffs, with the same token. Not a second credential.": "عمليات التسليم الشخصية، بالرمز المميز نفسه. ليست بيانات اعتماد ثانية.",
  Expires: Bm,
  "Copy this now. It is shown only once.": "انسخ هذا الآن. يظهر مرة واحدة فقط.",
  "Put it in your MCP client’s configuration:": "ضعه في إعدادات عميل MCP:",
  Scopes: Lm,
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
  "Original (system)": "الأصلية (النظام)",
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
  For: qm,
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
  paired: Hm,
  revoked: Ym,
  expires: Qm,
  expired: Gm,
  "Revoke {device}": "إلغاء {device}",
  Revoke: Km,
  "Hide {n} revoked or expired": "إخفاء الملغاة أو المنتهية ({n})",
  "Show {n} revoked or expired": "إظهار الملغاة أو المنتهية ({n})",
  Unknown: Vm,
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
  Download: Zm,
  Copy: $m,
  "I have saved the codes": "لقد حفظت الرموز",
  Done: Pm,
  Made: Xm,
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
  Remove: Jm,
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
  Email: Im,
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
  "Tools found · {n}": "الأدوات المطابقة · {n}"
}, ez = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: dm,
  Active: Dm,
  Address: fm,
  Agents: hm,
  Cancel: vm,
  Cases: xm,
  Checking: Rm,
  Confirmed: mm,
  Copy: $m,
  Devices: pm,
  Done: Pm,
  Download: Zm,
  Email: Im,
  Expired: Mm,
  Expires: Bm,
  Fingerprint: Em,
  For: qm,
  Handoffs: km,
  History: wm,
  Home: ym,
  Instances: bm,
  Language: _m,
  Made: Xm,
  None: Tm,
  Notifications: Cm,
  Pieces: Sm,
  Reaches: Um,
  Remove: Jm,
  Revoke: Km,
  Revoked: Om,
  Scopes: Lm,
  Settings: jm,
  Staff: zm,
  Unknown: Vm,
  Workspace: um,
  added: Nm,
  connected: gm,
  default: Wj,
  enabled: Am,
  expired: Gm,
  expires: Qm,
  paired: Hm,
  revoked: Ym
}, Symbol.toStringTag, { value: "Module" })), Fm = "Arbeitsbereich", Wm = "Konto", ev = "Adresse", nv = "Agenten", tv = "Geräte", av = "verbunden", iv = "Bestätigt", sv = "Abbrechen", ov = "Startseite", rv = "Instanzen", lv = "Übergaben", cv = "Fälle", uv = "Verlauf", dv = "Pieces", fv = "Einstellungen", hv = "Personal", pv = "Benachrichtigungen", gv = "aktiviert", mv = "Wird geprüft", vv = "Keine", yv = "hinzugefügt", bv = "Fingerabdruck", kv = "Sprache", xv = "Aktiv", wv = "Abgelaufen", Sv = "Widerrufen", jv = "Zugriff auf", zv = "Läuft ab", Cv = "Berechtigungen", Av = "Für", Rv = "gekoppelt", Tv = "widerrufen", Nv = "läuft ab", Ev = "abgelaufen", _v = "Widerrufen", Dv = "Unbekannt", Mv = "Herunterladen", Ov = "Kopieren", Uv = "Fertig", Bv = "Erstellt", Lv = "Entfernen", qv = "E-Mail", nz = {
  Workspace: Fm,
  Account: Wm,
  "Keys & access": "Schlüssel und Zugriff",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "Alles, was in deinem Namen handeln kann, an einem Ort. Codes und Tokens werden beim Ausstellen einmal angezeigt und nur als Hash gespeichert. Änderungen in Dash stehen in deinem Aktivitätsprotokoll.",
  "On this page": "Auf dieser Seite",
  "Sign-in": "Anmeldung",
  "Recovery codes": "Wiederherstellungscodes",
  Address: ev,
  Agents: nv,
  Devices: tv,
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
  connected: av,
  "not connected": "nicht verbunden",
  "Manage connection": "Verbindung verwalten",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "Du besitzt oder verwaltest keine Instanz. Besitzer und Administratoren verwalten ihre Verbindung.",
  "Check your new address for a confirmation link.": "In deiner neuen Adresse findest du einen Bestätigungslink.",
  "Sign-in address": "Anmeldeadresse",
  "Sign-in e-mail address": "E-Mail-Adresse für die Anmeldung",
  Confirmed: iv,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "Bei deinem ragbaz.cc-Konto, das Dash und Pieces verwenden, meldest du dich über Links an diese Adresse an. Eine neue Adresse gilt, sobald sie per Link bestätigt ist, und die alte wird benachrichtigt.",
  "New address": "Neue Adresse",
  "Send confirmation link": "Bestätigungslink senden",
  Cancel: sv,
  "Change address": "Adresse ändern",
  Home: ov,
  Instances: rv,
  "Fleet CI & artifacts": "CI und Artefakte",
  Handoffs: lv,
  Cases: cv,
  History: uv,
  Pieces: dv,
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
  Settings: fv,
  Staff: hv,
  "Sign out": "Abmelden",
  "Notifications enabled for this account on this browser.": "Benachrichtigungen für dieses Konto sind in diesem Browser aktiviert.",
  "Notifications disabled on this browser.": "Benachrichtigungen sind in diesem Browser deaktiviert.",
  Notifications: pv,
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
  enabled: gv,
  "provider unavailable": "Anbieter nicht verfügbar",
  "Remove subscription": "Abonnement entfernen",
  "This browser": "Dieser Browser",
  "Key created. Pin its public key in your Rebekah instance (below).": "Schlüssel erstellt. Hinterlege seinen öffentlichen Schlüssel in deiner Rebekah-Instanz (siehe unten).",
  "This browser cannot make X25519 keys.": "Dieser Browser kann keine X25519-Schlüssel erstellen.",
  "Session history keys": "Schlüssel für den Sitzungsverlauf",
  Checking: mv,
  "{n} active": "Aktiv: {n}",
  None: vv,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Eine Rebekah-Instanz kann dir ihren Sitzungsverlauf senden, versiegelt für einen dieser Schlüssel. Nur ein Browser mit dem privaten Schlüssel kann ihn öffnen. Dash speichert den verschlüsselten Text und kann ihn nicht lesen.",
  added: yv,
  "private key in this browser": "privater Schlüssel in diesem Browser",
  "private key in another browser": "privater Schlüssel in einem anderen Browser",
  Fingerprint: bv,
  "Pin it in Rebekah:": "In Rebekah hinterlegen:",
  "Revoke (deletes its sealed histories)": "Widerrufen (löscht die dafür versiegelten Verläufe)",
  "Key label": "Name des Schlüssels",
  "Label, e.g. laptop": "Name, z. B. Laptop",
  "Create key in this browser": "Schlüssel in diesem Browser erstellen",
  "The private key cannot be exported or backed up: clearing this browser’s site data loses it. Then revoke it and create a new one.": "Der private Schlüssel kann weder exportiert noch gesichert werden. Wenn du die Websitedaten dieses Browsers löschst, ist er verloren. Widerrufe ihn dann und erstelle einen neuen.",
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
  Language: kv,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "Dash hat noch keine Texte auf {language}, deshalb werden sie auf {shown} angezeigt.",
  "* No texts yet: another language is shown.": "* Noch keine Texte: Es wird eine andere Sprache angezeigt.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "Diese Texte sind maschinell übersetzt und nicht geprüft. Wenn etwas unklar ist, gilt der englische oder schwedische Text.",
  "Checking…": "Wird geprüft…",
  "Expires soon": "Läuft bald ab",
  Active: xv,
  "Not created": "Nicht erstellt",
  Expired: wv,
  Revoked: Sv,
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
  Reaches: jv,
  "your instances, Frog snapshots and permitted audit logs": "deine Instanzen, Frog-Momentaufnahmen und erlaubte Prüfprotokolle",
  ", your private artifacts": ", deine privaten Artefakte",
  ", your RBQ repository": ", dein RBQ-Repository",
  "your personal handoffs, with the same token. Not a second credential.": "deine persönlichen Übergaben, mit demselben Token. Keine zweiten Zugangsdaten.",
  Expires: zv,
  "Copy this now. It is shown only once.": "Kopiere das jetzt. Es wird nur einmal angezeigt.",
  "Put it in your MCP client’s configuration:": "Trage es in die Konfiguration deines MCP-Clients ein:",
  Scopes: Cv,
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
  "Original (system)": "Original (System)",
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
  For: Av,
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
  paired: Rv,
  revoked: Tv,
  expires: Nv,
  expired: Ev,
  "Revoke {device}": "{device} widerrufen",
  Revoke: _v,
  "Hide {n} revoked or expired": "Widerrufene oder abgelaufene ausblenden ({n})",
  "Show {n} revoked or expired": "Widerrufene oder abgelaufene anzeigen ({n})",
  Unknown: Dv,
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
  Download: Mv,
  Copy: Ov,
  "I have saved the codes": "Ich habe die Codes gespeichert",
  Done: Uv,
  Made: Bv,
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
  Remove: Lv,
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
  Email: qv,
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
  "Tools found · {n}": "Gefundene Werkzeuge · {n}"
}, tz = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: Wm,
  Active: xv,
  Address: ev,
  Agents: nv,
  Cancel: sv,
  Cases: cv,
  Checking: mv,
  Confirmed: iv,
  Copy: Ov,
  Devices: tv,
  Done: Uv,
  Download: Mv,
  Email: qv,
  Expired: wv,
  Expires: zv,
  Fingerprint: bv,
  For: Av,
  Handoffs: lv,
  History: uv,
  Home: ov,
  Instances: rv,
  Language: kv,
  Made: Bv,
  None: vv,
  Notifications: pv,
  Pieces: dv,
  Reaches: jv,
  Remove: Lv,
  Revoke: _v,
  Revoked: Sv,
  Scopes: Cv,
  Settings: fv,
  Staff: hv,
  Unknown: Dv,
  Workspace: Fm,
  added: yv,
  connected: av,
  default: nz,
  enabled: gv,
  expired: Ev,
  expires: Nv,
  paired: Rv,
  revoked: Tv
}, Symbol.toStringTag, { value: "Module" })), Hv = "Espacio de trabajo", Yv = "Cuenta", Qv = "Dirección", Gv = "Agentes", Kv = "Dispositivos", Vv = "conectada", Zv = "Confirmada", $v = "Cancelar", Pv = "Inicio", Xv = "Instancias", Jv = "Traspasos", Iv = "Casos", Fv = "Historial", Wv = "Pieces", ey = "Ajustes", ny = "Personal", ty = "Notificaciones", ay = "activado", iy = "Comprobando", sy = "Ninguna", oy = "añadida", ry = "Huella digital", ly = "Idioma", cy = "Activa", uy = "Caducada", dy = "Revocada", fy = "Alcanza", hy = "Caduca", py = "Permisos", gy = "Durante", my = "vinculado", vy = "revocado", yy = "caduca", by = "caducado", ky = "Revocar", xy = "Desconocido", wy = "Descargar", Sy = "Copiar", jy = "Listo", zy = "Creados", Cy = "Eliminar", Ay = "Correo electrónico", az = {
  Workspace: Hv,
  Account: Yv,
  "Keys & access": "Claves y acceso",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "Todo lo que puede actuar en tu nombre, en un solo lugar. Los códigos y tokens se muestran una vez al emitirse y se guardan solo como hash. Los cambios hechos en Dash aparecen en tu registro de actividad.",
  "On this page": "En esta página",
  "Sign-in": "Inicio de sesión",
  "Recovery codes": "Códigos de recuperación",
  Address: Qv,
  Agents: Gv,
  Devices: Kv,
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
  connected: Vv,
  "not connected": "sin conectar",
  "Manage connection": "Gestionar la conexión",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "No eres propietario ni administrador de ninguna instancia. Los propietarios y administradores gestionan su conexión.",
  "Check your new address for a confirmation link.": "Busca un enlace de confirmación en tu nueva dirección.",
  "Sign-in address": "Dirección de inicio de sesión",
  "Sign-in e-mail address": "Correo electrónico para iniciar sesión",
  Confirmed: Zv,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "En tu cuenta de ragbaz.cc, que usan Dash y Pieces, se inicia sesión con enlaces enviados a esta dirección. Una dirección nueva se aplica cuando se confirma con un enlace, y se avisa a la antigua.",
  "New address": "Dirección nueva",
  "Send confirmation link": "Enviar enlace de confirmación",
  Cancel: $v,
  "Change address": "Cambiar la dirección",
  Home: Pv,
  Instances: Xv,
  "Fleet CI & artifacts": "CI y artefactos",
  Handoffs: Jv,
  Cases: Iv,
  History: Fv,
  Pieces: Wv,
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
  Settings: ey,
  Staff: ny,
  "Sign out": "Cerrar sesión",
  "Notifications enabled for this account on this browser.": "Notificaciones activadas para esta cuenta en este navegador.",
  "Notifications disabled on this browser.": "Notificaciones desactivadas en este navegador.",
  Notifications: ty,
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
  enabled: ay,
  "provider unavailable": "proveedor no disponible",
  "Remove subscription": "Eliminar suscripción",
  "This browser": "Este navegador",
  "Key created. Pin its public key in your Rebekah instance (below).": "Clave creada. Fija su clave pública en tu instancia de Rebekah (abajo).",
  "This browser cannot make X25519 keys.": "Este navegador no puede crear claves X25519.",
  "Session history keys": "Claves del historial de sesiones",
  Checking: iy,
  "{n} active": "Activas: {n}",
  None: sy,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Una instancia de Rebekah puede enviarte su historial de sesiones sellado para una de estas claves. Solo puede abrirlo un navegador que tenga la clave privada; Dash guarda el texto cifrado y no puede leerlo.",
  added: oy,
  "private key in this browser": "clave privada en este navegador",
  "private key in another browser": "clave privada en otro navegador",
  Fingerprint: ry,
  "Pin it in Rebekah:": "Fíjala en Rebekah:",
  "Revoke (deletes its sealed histories)": "Revocar (borra sus historiales sellados)",
  "Key label": "Nombre de la clave",
  "Label, e.g. laptop": "Nombre, p. ej. portátil",
  "Create key in this browser": "Crear clave en este navegador",
  "The private key cannot be exported or backed up: clearing this browser’s site data loses it. Then revoke it and create a new one.": "La clave privada no se puede exportar ni copiar: si borras los datos de este sitio en el navegador, se pierde. En ese caso, revócala y crea otra.",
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
  Language: ly,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "Dash aún no tiene textos en {language}, así que se muestran en {shown}.",
  "* No texts yet: another language is shown.": "* Aún sin textos: se muestra otro idioma.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "Estos textos se han traducido automáticamente y no se han revisado. Si algo no está claro, vale el texto en inglés o en sueco.",
  "Checking…": "Comprobando…",
  "Expires soon": "Caduca pronto",
  Active: cy,
  "Not created": "No creada",
  Expired: uy,
  Revoked: dy,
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
  Reaches: fy,
  "your instances, Frog snapshots and permitted audit logs": "tus instancias, las instantáneas de Frog y los registros de auditoría permitidos",
  ", your private artifacts": ", tus artefactos privados",
  ", your RBQ repository": ", tu repositorio RBQ",
  "your personal handoffs, with the same token. Not a second credential.": "tus traspasos personales, con el mismo token. No es una segunda credencial.",
  Expires: hy,
  "Copy this now. It is shown only once.": "Cópialo ahora. Solo se muestra una vez.",
  "Put it in your MCP client’s configuration:": "Ponlo en la configuración de tu cliente MCP:",
  Scopes: py,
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
  "Original (system)": "Original (sistema)",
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
  For: gy,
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
  paired: my,
  revoked: vy,
  expires: yy,
  expired: by,
  "Revoke {device}": "Revocar {device}",
  Revoke: ky,
  "Hide {n} revoked or expired": "Ocultar revocados o caducados ({n})",
  "Show {n} revoked or expired": "Mostrar revocados o caducados ({n})",
  Unknown: xy,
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
  Download: wy,
  Copy: Sy,
  "I have saved the codes": "He guardado los códigos",
  Done: jy,
  Made: zy,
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
  Remove: Cy,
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
  Email: Ay,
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
  "Tools found · {n}": "Herramientas encontradas · {n}"
}, iz = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: Yv,
  Active: cy,
  Address: Qv,
  Agents: Gv,
  Cancel: $v,
  Cases: Iv,
  Checking: iy,
  Confirmed: Zv,
  Copy: Sy,
  Devices: Kv,
  Done: jy,
  Download: wy,
  Email: Ay,
  Expired: uy,
  Expires: hy,
  Fingerprint: ry,
  For: gy,
  Handoffs: Jv,
  History: Fv,
  Home: Pv,
  Instances: Xv,
  Language: ly,
  Made: zy,
  None: sy,
  Notifications: ty,
  Pieces: Wv,
  Reaches: fy,
  Remove: Cy,
  Revoke: ky,
  Revoked: dy,
  Scopes: py,
  Settings: ey,
  Staff: ny,
  Unknown: xy,
  Workspace: Hv,
  added: oy,
  connected: Vv,
  default: az,
  enabled: ay,
  expired: by,
  expires: yy,
  paired: my,
  revoked: vy
}, Symbol.toStringTag, { value: "Module" })), Ry = "Työtila", Ty = "Tili", Ny = "Osoite", Ey = "Agentit", _y = "Laitteet", Dy = "yhdistetty", My = "Vahvistettu", Oy = "Peruuta", Uy = "Etusivu", By = "Instanssit", Ly = "Luovutukset", qy = "Asiat", Hy = "Historia", Yy = "Pieces", Qy = "Asetukset", Gy = "Henkilökunta", Ky = "Ilmoitukset", Vy = "käytössä", Zy = "Tarkistetaan", $y = "Ei yhtään", Py = "lisätty", Xy = "Sormenjälki", Jy = "Kieli", Iy = "Aktiivinen", Fy = "Vanhentunut", Wy = "Peruttu", eb = "Pääsy", nb = "Vanhenee", tb = "Käyttöalueet", ab = "Voimassa", ib = "yhdistetty", sb = "peruttu", ob = "vanhenee", rb = "vanhentunut", lb = "Peru", cb = "Tuntematon", ub = "Lataa", db = "Kopioi", fb = "Valmis", hb = "Luotu", pb = "Poista", gb = "Sähköposti", sz = {
  Workspace: Ry,
  Account: Ty,
  "Keys & access": "Avaimet ja käyttöoikeudet",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "Kaikki, mikä voi toimia sinun nimissäsi, yhdessä paikassa. Koodit ja tunnisteet näytetään kerran luotaessa ja tallennetaan vain tiivisteinä. Dashissa tehdyt muutokset näkyvät toimintalokissasi.",
  "On this page": "Tällä sivulla",
  "Sign-in": "Kirjautuminen",
  "Recovery codes": "Palautuskoodit",
  Address: Ny,
  Agents: Ey,
  Devices: _y,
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
  connected: Dy,
  "not connected": "ei yhdistetty",
  "Manage connection": "Hallitse yhteyttä",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "Et omista etkä ylläpidä yhtään instanssia. Omistajat ja ylläpitäjät hallitsevat yhteyttä.",
  "Check your new address for a confirmation link.": "Etsi vahvistuslinkki uudesta osoitteestasi.",
  "Sign-in address": "Kirjautumisosoite",
  "Sign-in e-mail address": "Sähköpostiosoite kirjautumista varten",
  Confirmed: My,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "Dashin ja Piecesin käyttämälle ragbaz.cc-tilillesi kirjaudutaan tähän osoitteeseen lähetettävillä linkeillä. Uusi osoite tulee voimaan, kun se on vahvistettu linkillä, ja vanhaan osoitteeseen ilmoitetaan asiasta.",
  "New address": "Uusi osoite",
  "Send confirmation link": "Lähetä vahvistuslinkki",
  Cancel: Oy,
  "Change address": "Vaihda osoite",
  Home: Uy,
  Instances: By,
  "Fleet CI & artifacts": "CI ja artefaktit",
  Handoffs: Ly,
  Cases: qy,
  History: Hy,
  Pieces: Yy,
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
  Settings: Qy,
  Staff: Gy,
  "Sign out": "Kirjaudu ulos",
  "Notifications enabled for this account on this browser.": "Tämän tilin ilmoitukset ovat käytössä tässä selaimessa.",
  "Notifications disabled on this browser.": "Ilmoitukset on poistettu käytöstä tässä selaimessa.",
  Notifications: Ky,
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
  enabled: Vy,
  "provider unavailable": "palveluntarjoaja ei käytettävissä",
  "Remove subscription": "Poista tilaus",
  "This browser": "Tämä selain",
  "Key created. Pin its public key in your Rebekah instance (below).": "Avain luotu. Kiinnitä sen julkinen avain Rebekah-instanssiisi (alla).",
  "This browser cannot make X25519 keys.": "Tämä selain ei voi luoda X25519-avaimia.",
  "Session history keys": "Istuntohistorian avaimet",
  Checking: Zy,
  "{n} active": "Aktiivisia: {n}",
  None: $y,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Rebekah-instanssi voi lähettää sinulle istuntohistoriansa sinetöitynä jollekin näistä avaimista. Vain selain, jossa on yksityinen avain, voi avata sen. Dash tallentaa salatun tekstin eikä voi lukea sitä.",
  added: Py,
  "private key in this browser": "yksityinen avain tässä selaimessa",
  "private key in another browser": "yksityinen avain toisessa selaimessa",
  Fingerprint: Xy,
  "Pin it in Rebekah:": "Kiinnitä se Rebekahiin:",
  "Revoke (deletes its sealed histories)": "Peru (poistaa avaimelle sinetöidyt historiat)",
  "Key label": "Avaimen nimi",
  "Label, e.g. laptop": "Nimi, esim. kannettava",
  "Create key in this browser": "Luo avain tässä selaimessa",
  "The private key cannot be exported or backed up: clearing this browser’s site data loses it. Then revoke it and create a new one.": "Yksityistä avainta ei voi viedä eikä varmuuskopioida: jos tyhjennät tämän selaimen sivustotiedot, avain katoaa. Peru se silloin ja luo uusi.",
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
  Language: Jy,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "Dashissa ei ole vielä tekstejä kielellä {language}, joten ne näytetään kielellä {shown}.",
  "* No texts yet: another language is shown.": "* Ei vielä tekstejä: näytetään toinen kieli.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "Nämä tekstit on käännetty koneellisesti, eikä niitä ole tarkistettu. Jos jokin on epäselvää, englannin- tai ruotsinkielinen teksti on voimassa.",
  "Checking…": "Tarkistetaan…",
  "Expires soon": "Vanhenee pian",
  Active: Iy,
  "Not created": "Ei luotu",
  Expired: Fy,
  Revoked: Wy,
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
  Reaches: eb,
  "your instances, Frog snapshots and permitted audit logs": "instanssisi, Frog-tilannekuvat ja sallitut tarkastuslokit",
  ", your private artifacts": ", yksityiset artefaktisi",
  ", your RBQ repository": ", RBQ-arkistosi",
  "your personal handoffs, with the same token. Not a second credential.": "henkilökohtaiset luovutuksesi samalla tunnisteella. Ei toinen tunnus.",
  Expires: nb,
  "Copy this now. It is shown only once.": "Kopioi tämä nyt. Se näytetään vain kerran.",
  "Put it in your MCP client’s configuration:": "Lisää se MCP-asiakkaasi asetuksiin:",
  Scopes: tb,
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
  "Original (system)": "Alkuperäinen (järjestelmä)",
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
  For: ab,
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
  paired: ib,
  revoked: sb,
  expires: ob,
  expired: rb,
  "Revoke {device}": "Peru {device}",
  Revoke: lb,
  "Hide {n} revoked or expired": "Piilota perutut tai vanhentuneet ({n})",
  "Show {n} revoked or expired": "Näytä perutut tai vanhentuneet ({n})",
  Unknown: cb,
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
  Download: ub,
  Copy: db,
  "I have saved the codes": "Olen tallentanut koodit",
  Done: fb,
  Made: hb,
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
  Remove: pb,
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
  Email: gb,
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
  "Tools found · {n}": "Löydetyt työkalut · {n}"
}, oz = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: Ty,
  Active: Iy,
  Address: Ny,
  Agents: Ey,
  Cancel: Oy,
  Cases: qy,
  Checking: Zy,
  Confirmed: My,
  Copy: db,
  Devices: _y,
  Done: fb,
  Download: ub,
  Email: gb,
  Expired: Fy,
  Expires: nb,
  Fingerprint: Xy,
  For: ab,
  Handoffs: Ly,
  History: Hy,
  Home: Uy,
  Instances: By,
  Language: Jy,
  Made: hb,
  None: $y,
  Notifications: Ky,
  Pieces: Yy,
  Reaches: eb,
  Remove: pb,
  Revoke: lb,
  Revoked: Wy,
  Scopes: tb,
  Settings: Qy,
  Staff: Gy,
  Unknown: cb,
  Workspace: Ry,
  added: Py,
  connected: Dy,
  default: sz,
  enabled: Vy,
  expired: rb,
  expires: ob,
  paired: ib,
  revoked: sb
}, Symbol.toStringTag, { value: "Module" })), mb = "Espace de travail", vb = "Compte", yb = "Adresse", bb = "Agents", kb = "Appareils", xb = "connectée", wb = "Confirmée", Sb = "Annuler", jb = "Accueil", zb = "Instances", Cb = "Transferts", Ab = "Dossiers", Rb = "Historique", Tb = "Pieces", Nb = "Paramètres", Eb = "Équipe", _b = "Notifications", Db = "activé", Mb = "Vérification", Ob = "Aucune", Ub = "ajoutée", Bb = "Empreinte", Lb = "Langue", qb = "Actif", Hb = "Expiré", Yb = "Révoqué", Qb = "Donne accès à", Gb = "Expire", Kb = "Autorisations", Vb = "Pendant", Zb = "associé", $b = "révoqué", Pb = "expire", Xb = "expiré", Jb = "Révoquer", Ib = "Inconnu", Fb = "Télécharger", Wb = "Copier", ek = "Terminé", nk = "Créés", tk = "Supprimer", ak = "E-mail", rz = {
  Workspace: mb,
  Account: vb,
  "Keys & access": "Clés et accès",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "Tout ce qui peut agir en votre nom, au même endroit. Les codes et jetons sont affichés une seule fois à leur création et conservés uniquement sous forme de hachage. Les modifications faites dans Dash figurent dans votre journal d’activité.",
  "On this page": "Sur cette page",
  "Sign-in": "Connexion",
  "Recovery codes": "Codes de récupération",
  Address: yb,
  Agents: bb,
  Devices: kb,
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
  connected: xb,
  "not connected": "non connectée",
  "Manage connection": "Gérer la connexion",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "Vous n’êtes ni propriétaire ni administrateur d’une instance. Les propriétaires et administrateurs gèrent sa connexion.",
  "Check your new address for a confirmation link.": "Un lien de confirmation vous attend à votre nouvelle adresse.",
  "Sign-in address": "Adresse de connexion",
  "Sign-in e-mail address": "Adresse e-mail de connexion",
  Confirmed: wb,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "La connexion à votre compte ragbaz.cc, utilisé par Dash et Pieces, se fait par des liens envoyés à cette adresse. Une nouvelle adresse prend effet une fois confirmée par un lien, et l’ancienne en est informée.",
  "New address": "Nouvelle adresse",
  "Send confirmation link": "Envoyer le lien de confirmation",
  Cancel: Sb,
  "Change address": "Changer l’adresse",
  Home: jb,
  Instances: zb,
  "Fleet CI & artifacts": "CI et artefacts",
  Handoffs: Cb,
  Cases: Ab,
  History: Rb,
  Pieces: Tb,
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
  Settings: Nb,
  Staff: Eb,
  "Sign out": "Se déconnecter",
  "Notifications enabled for this account on this browser.": "Notifications activées pour ce compte dans ce navigateur.",
  "Notifications disabled on this browser.": "Notifications désactivées dans ce navigateur.",
  Notifications: _b,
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
  enabled: Db,
  "provider unavailable": "fournisseur indisponible",
  "Remove subscription": "Supprimer l’abonnement",
  "This browser": "Ce navigateur",
  "Key created. Pin its public key in your Rebekah instance (below).": "Clé créée. Épinglez sa clé publique dans votre instance Rebekah (ci-dessous).",
  "This browser cannot make X25519 keys.": "Ce navigateur ne peut pas créer de clés X25519.",
  "Session history keys": "Clés de l’historique des sessions",
  Checking: Mb,
  "{n} active": "Actives : {n}",
  None: Ob,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Une instance Rebekah peut vous envoyer son historique de sessions scellé pour l’une de ces clés. Seul un navigateur qui détient la clé privée peut l’ouvrir ; Dash conserve le texte chiffré et ne peut pas le lire.",
  added: Ub,
  "private key in this browser": "clé privée dans ce navigateur",
  "private key in another browser": "clé privée dans un autre navigateur",
  Fingerprint: Bb,
  "Pin it in Rebekah:": "Épinglez-la dans Rebekah :",
  "Revoke (deletes its sealed histories)": "Révoquer (supprime ses historiques scellés)",
  "Key label": "Nom de la clé",
  "Label, e.g. laptop": "Nom, p. ex. portable",
  "Create key in this browser": "Créer une clé dans ce navigateur",
  "The private key cannot be exported or backed up: clearing this browser’s site data loses it. Then revoke it and create a new one.": "La clé privée ne peut être ni exportée ni sauvegardée : effacer les données de site de ce navigateur la fait perdre. Dans ce cas, révoquez-la et créez-en une nouvelle.",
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
  Language: Lb,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "Dash n’a pas encore de textes en {language} ; ils sont donc affichés en {shown}.",
  "* No texts yet: another language is shown.": "* Pas encore de textes : une autre langue est affichée.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "Ces textes ont été traduits automatiquement et n’ont pas été relus. En cas de doute, le texte anglais ou suédois fait foi.",
  "Checking…": "Vérification…",
  "Expires soon": "Expire bientôt",
  Active: qb,
  "Not created": "Non créé",
  Expired: Hb,
  Revoked: Yb,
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
  Reaches: Qb,
  "your instances, Frog snapshots and permitted audit logs": "vos instances, les instantanés Frog et les journaux d’audit autorisés",
  ", your private artifacts": ", vos artefacts privés",
  ", your RBQ repository": ", votre dépôt RBQ",
  "your personal handoffs, with the same token. Not a second credential.": "vos transferts personnels, avec le même jeton. Ce n’est pas un second identifiant.",
  Expires: Gb,
  "Copy this now. It is shown only once.": "Copiez ceci maintenant. Ce n’est affiché qu’une fois.",
  "Put it in your MCP client’s configuration:": "Placez-le dans la configuration de votre client MCP :",
  Scopes: Kb,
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
  "Original (system)": "Original (système)",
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
  For: Vb,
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
  paired: Zb,
  revoked: $b,
  expires: Pb,
  expired: Xb,
  "Revoke {device}": "Révoquer {device}",
  Revoke: Jb,
  "Hide {n} revoked or expired": "Masquer les révoqués ou expirés ({n})",
  "Show {n} revoked or expired": "Afficher les révoqués ou expirés ({n})",
  Unknown: Ib,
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
  Download: Fb,
  Copy: Wb,
  "I have saved the codes": "J’ai enregistré les codes",
  Done: ek,
  Made: nk,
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
  Remove: tk,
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
  Email: ak,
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
  "Tools found · {n}": "Outils trouvés · {n}"
}, lz = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: vb,
  Active: qb,
  Address: yb,
  Agents: bb,
  Cancel: Sb,
  Cases: Ab,
  Checking: Mb,
  Confirmed: wb,
  Copy: Wb,
  Devices: kb,
  Done: ek,
  Download: Fb,
  Email: ak,
  Expired: Hb,
  Expires: Gb,
  Fingerprint: Bb,
  For: Vb,
  Handoffs: Cb,
  History: Rb,
  Home: jb,
  Instances: zb,
  Language: Lb,
  Made: nk,
  None: Ob,
  Notifications: _b,
  Pieces: Tb,
  Reaches: Qb,
  Remove: tk,
  Revoke: Jb,
  Revoked: Yb,
  Scopes: Kb,
  Settings: Nb,
  Staff: Eb,
  Unknown: Ib,
  Workspace: mb,
  added: Ub,
  connected: xb,
  default: rz,
  enabled: Db,
  expired: Xb,
  expires: Pb,
  paired: Zb,
  revoked: $b
}, Symbol.toStringTag, { value: "Module" })), ik = "Рабочая область", sk = "Аккаунт", ok = "Адрес", rk = "Агенты", lk = "Устройства", ck = "подключён", uk = "Подтверждён", dk = "Отмена", fk = "Главная", hk = "Экземпляры", pk = "Передачи", gk = "Дела", mk = "История", vk = "Pieces", yk = "Настройки", bk = "Персонал", kk = "Уведомления", xk = "включено", wk = "Проверка", Sk = "Нет", jk = "добавлен", zk = "Отпечаток", Ck = "Язык", Ak = "Активен", Rk = "Истёк", Tk = "Отозван", Nk = "Даёт доступ к", Ek = "Истекает", _k = "Права", Dk = "Срок", Mk = "связано", Ok = "отозвано", Uk = "истекает", Bk = "истекло", Lk = "Отозвать", qk = "Неизвестно", Hk = "Скачать", Yk = "Копировать", Qk = "Готово", Gk = "Созданы", Kk = "Удалить", Vk = "Эл. почта", cz = {
  Workspace: ik,
  Account: sk,
  "Keys & access": "Ключи и доступ",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "Всё, что может действовать от вашего имени, в одном месте. Коды и токены показываются один раз при выдаче и хранятся только в виде хешей. Изменения, сделанные в Dash, видны в журнале действий.",
  "On this page": "На этой странице",
  "Sign-in": "Вход",
  "Recovery codes": "Коды восстановления",
  Address: ok,
  Agents: rk,
  Devices: lk,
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
  connected: ck,
  "not connected": "не подключён",
  "Manage connection": "Управлять подключением",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "У вас нет экземпляров, которыми вы владеете или управляете. Подключением управляют владельцы и администраторы.",
  "Check your new address for a confirmation link.": "Ссылка для подтверждения отправлена на новый адрес.",
  "Sign-in address": "Адрес для входа",
  "Sign-in e-mail address": "Адрес эл. почты для входа",
  Confirmed: uk,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "Вход в аккаунт ragbaz.cc, который используют Dash и Pieces, выполняется по ссылкам, отправляемым на этот адрес. Новый адрес начинает действовать после подтверждения по ссылке, а на старый приходит уведомление.",
  "New address": "Новый адрес",
  "Send confirmation link": "Отправить ссылку для подтверждения",
  Cancel: dk,
  "Change address": "Сменить адрес",
  Home: fk,
  Instances: hk,
  "Fleet CI & artifacts": "CI и артефакты",
  Handoffs: pk,
  Cases: gk,
  History: mk,
  Pieces: vk,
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
  Settings: yk,
  Staff: bk,
  "Sign out": "Выйти",
  "Notifications enabled for this account on this browser.": "Уведомления для этого аккаунта включены в этом браузере.",
  "Notifications disabled on this browser.": "Уведомления в этом браузере отключены.",
  Notifications: kk,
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
  enabled: xk,
  "provider unavailable": "провайдер недоступен",
  "Remove subscription": "Удалить подписку",
  "This browser": "Этот браузер",
  "Key created. Pin its public key in your Rebekah instance (below).": "Ключ создан. Закрепите его открытый ключ в своём экземпляре Rebekah (ниже).",
  "This browser cannot make X25519 keys.": "Этот браузер не может создавать ключи X25519.",
  "Session history keys": "Ключи истории сеансов",
  Checking: wk,
  "{n} active": "Активных: {n}",
  None: Sk,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Экземпляр Rebekah может отправить вам историю сеансов, запечатанную для одного из этих ключей. Открыть её может только браузер с закрытым ключом; Dash хранит шифротекст и не может его прочитать.",
  added: jk,
  "private key in this browser": "закрытый ключ в этом браузере",
  "private key in another browser": "закрытый ключ в другом браузере",
  Fingerprint: zk,
  "Pin it in Rebekah:": "Закрепите его в Rebekah:",
  "Revoke (deletes its sealed histories)": "Отозвать (удалит запечатанные для него истории)",
  "Key label": "Название ключа",
  "Label, e.g. laptop": "Название, например «ноутбук»",
  "Create key in this browser": "Создать ключ в этом браузере",
  "The private key cannot be exported or backed up: clearing this browser’s site data loses it. Then revoke it and create a new one.": "Закрытый ключ нельзя экспортировать или скопировать: при очистке данных сайта в этом браузере он теряется. Тогда отзовите его и создайте новый.",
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
  Language: Ck,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "В Dash пока нет текстов на языке {language}, поэтому они показаны на языке {shown}.",
  "* No texts yet: another language is shown.": "* Текстов пока нет: показывается другой язык.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "Эти тексты переведены машиной и не проверены. Если что-то неясно, верным считается английский или шведский текст.",
  "Checking…": "Проверка…",
  "Expires soon": "Скоро истечёт",
  Active: Ak,
  "Not created": "Не создано",
  Expired: Rk,
  Revoked: Tk,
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
  Reaches: Nk,
  "your instances, Frog snapshots and permitted audit logs": "вашим экземплярам, снимкам Frog и разрешённым журналам аудита",
  ", your private artifacts": ", вашим личным артефактам",
  ", your RBQ repository": ", вашему репозиторию RBQ",
  "your personal handoffs, with the same token. Not a second credential.": "вашим личным передачам, с тем же токеном. Это не вторые учётные данные.",
  Expires: Ek,
  "Copy this now. It is shown only once.": "Скопируйте сейчас. Это показывается только один раз.",
  "Put it in your MCP client’s configuration:": "Добавьте это в настройки клиента MCP:",
  Scopes: _k,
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
  "Original (system)": "Исходная (системная)",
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
  For: Dk,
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
  paired: Mk,
  revoked: Ok,
  expires: Uk,
  expired: Bk,
  "Revoke {device}": "Отозвать {device}",
  Revoke: Lk,
  "Hide {n} revoked or expired": "Скрыть отозванные и истёкшие ({n})",
  "Show {n} revoked or expired": "Показать отозванные и истёкшие ({n})",
  Unknown: qk,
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
  Download: Hk,
  Copy: Yk,
  "I have saved the codes": "Коды сохранены",
  Done: Qk,
  Made: Gk,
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
  Remove: Kk,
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
  Email: Vk,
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
  "Tools found · {n}": "Найдено инструментов · {n}"
}, uz = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: sk,
  Active: Ak,
  Address: ok,
  Agents: rk,
  Cancel: dk,
  Cases: gk,
  Checking: wk,
  Confirmed: uk,
  Copy: Yk,
  Devices: lk,
  Done: Qk,
  Download: Hk,
  Email: Vk,
  Expired: Rk,
  Expires: Ek,
  Fingerprint: zk,
  For: Dk,
  Handoffs: pk,
  History: mk,
  Home: fk,
  Instances: hk,
  Language: Ck,
  Made: Gk,
  None: Sk,
  Notifications: kk,
  Pieces: vk,
  Reaches: Nk,
  Remove: Kk,
  Revoke: Lk,
  Revoked: Tk,
  Scopes: _k,
  Settings: yk,
  Staff: bk,
  Unknown: qk,
  Workspace: ik,
  added: jk,
  connected: ck,
  default: cz,
  enabled: xk,
  expired: Bk,
  expires: Uk,
  paired: Mk,
  revoked: Ok
}, Symbol.toStringTag, { value: "Module" })), Zk = "工作区", $k = "账户", Pk = "地址", Xk = "代理", Jk = "设备", Ik = "已连接", Fk = "已确认", Wk = "取消", e0 = "首页", n0 = "实例", t0 = "交接", a0 = "案件", i0 = "历史", s0 = "Pieces", o0 = "设置", r0 = "工作人员", l0 = "通知", c0 = "已启用", u0 = "正在检查", d0 = "无", f0 = "添加于", h0 = "指纹", p0 = "语言", g0 = "有效", m0 = "已过期", v0 = "已撤销", y0 = "可访问", b0 = "过期时间", k0 = "权限范围", x0 = "有效期", w0 = "配对于", S0 = "已撤销", j0 = "过期时间", z0 = "已过期", C0 = "撤销", A0 = "未知", R0 = "下载", T0 = "复制", N0 = "完成", E0 = "生成于", _0 = "移除", D0 = "电子邮件", dz = {
  Workspace: Zk,
  Account: $k,
  "Keys & access": "密钥与访问权限",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "所有能以你的身份操作的凭据都集中在这里。代码和令牌只在签发时显示一次，并且只保存其哈希值。在 Dash 中所做的更改会记录在你的活动日志中。",
  "On this page": "本页内容",
  "Sign-in": "登录",
  "Recovery codes": "恢复代码",
  Address: Pk,
  Agents: Xk,
  Devices: Jk,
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
  connected: Ik,
  "not connected": "未连接",
  "Manage connection": "管理连接",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "你不是任何实例的所有者或管理员。连接由所有者和管理员管理。",
  "Check your new address for a confirmation link.": "请在新邮箱中查收确认链接。",
  "Sign-in address": "登录地址",
  "Sign-in e-mail address": "用于登录的电子邮件地址",
  Confirmed: Fk,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "Dash 和 Pieces 使用的 ragbaz.cc 账户通过发送到此地址的链接登录。新地址经链接确认后生效，旧地址会收到通知。",
  "New address": "新地址",
  "Send confirmation link": "发送确认链接",
  Cancel: Wk,
  "Change address": "更改地址",
  Home: e0,
  Instances: n0,
  "Fleet CI & artifacts": "CI 与制品",
  Handoffs: t0,
  Cases: a0,
  History: i0,
  Pieces: s0,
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
  Settings: o0,
  Staff: r0,
  "Sign out": "退出登录",
  "Notifications enabled for this account on this browser.": "已在此浏览器中为该账户启用通知。",
  "Notifications disabled on this browser.": "已在此浏览器中停用通知。",
  Notifications: l0,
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
  enabled: c0,
  "provider unavailable": "服务商不可用",
  "Remove subscription": "移除订阅",
  "This browser": "此浏览器",
  "Key created. Pin its public key in your Rebekah instance (below).": "密钥已创建。请在你的 Rebekah 实例中固定其公钥（见下文）。",
  "This browser cannot make X25519 keys.": "此浏览器无法创建 X25519 密钥。",
  "Session history keys": "会话历史密钥",
  Checking: u0,
  "{n} active": "{n} 个有效",
  None: d0,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Rebekah 实例可以将其会话历史加密封装到其中一个密钥后发送给你。只有持有私钥的浏览器才能打开；Dash 只保存密文，无法读取。",
  added: f0,
  "private key in this browser": "私钥在此浏览器中",
  "private key in another browser": "私钥在其他浏览器中",
  Fingerprint: h0,
  "Pin it in Rebekah:": "在 Rebekah 中固定：",
  "Revoke (deletes its sealed histories)": "撤销（会删除封装到该密钥的历史）",
  "Key label": "密钥名称",
  "Label, e.g. laptop": "名称，例如：笔记本电脑",
  "Create key in this browser": "在此浏览器中创建密钥",
  "The private key cannot be exported or backed up: clearing this browser’s site data loses it. Then revoke it and create a new one.": "私钥无法导出或备份：清除此浏览器的网站数据后，私钥即丢失。届时请撤销它并创建新密钥。",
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
  Language: p0,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "Dash 目前还没有 {language} 文本，因此以 {shown} 显示。",
  "* No texts yet: another language is shown.": "* 尚无文本：将显示其他语言。",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "这些文本由机器翻译，未经审核。如有不清楚之处，以英文或瑞典文文本为准。",
  "Checking…": "正在检查…",
  "Expires soon": "即将过期",
  Active: g0,
  "Not created": "未创建",
  Expired: m0,
  Revoked: v0,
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
  Reaches: y0,
  "your instances, Frog snapshots and permitted audit logs": "你的实例、Frog 快照和获准查看的审计日志",
  ", your private artifacts": "、你的私有制品",
  ", your RBQ repository": "、你的 RBQ 存储库",
  "your personal handoffs, with the same token. Not a second credential.": "你的个人交接，使用同一令牌，而非第二个凭据。",
  Expires: b0,
  "Copy this now. It is shown only once.": "请立即复制。它只显示一次。",
  "Put it in your MCP client’s configuration:": "将其填入你的 MCP 客户端配置：",
  Scopes: k0,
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
  "Original (system)": "原始（跟随系统）",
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
  For: x0,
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
  paired: w0,
  revoked: S0,
  expires: j0,
  expired: z0,
  "Revoke {device}": "撤销 {device}",
  Revoke: C0,
  "Hide {n} revoked or expired": "隐藏 {n} 个已撤销或已过期的设备",
  "Show {n} revoked or expired": "显示 {n} 个已撤销或已过期的设备",
  Unknown: A0,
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
  Download: R0,
  Copy: T0,
  "I have saved the codes": "我已保存这些代码",
  Done: N0,
  Made: E0,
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
  Remove: _0,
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
  Email: D0,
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
  "Tools found · {n}": "找到的工具 · {n}"
}, fz = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: $k,
  Active: g0,
  Address: Pk,
  Agents: Xk,
  Cancel: Wk,
  Cases: a0,
  Checking: u0,
  Confirmed: Fk,
  Copy: T0,
  Devices: Jk,
  Done: N0,
  Download: R0,
  Email: D0,
  Expired: m0,
  Expires: b0,
  Fingerprint: h0,
  For: x0,
  Handoffs: t0,
  History: i0,
  Home: e0,
  Instances: n0,
  Language: p0,
  Made: E0,
  None: d0,
  Notifications: l0,
  Pieces: s0,
  Reaches: y0,
  Remove: _0,
  Revoke: C0,
  Revoked: v0,
  Scopes: k0,
  Settings: o0,
  Staff: r0,
  Unknown: A0,
  Workspace: Zk,
  added: f0,
  connected: Ik,
  default: dz,
  enabled: c0,
  expired: z0,
  expires: j0,
  paired: w0,
  revoked: S0
}, Symbol.toStringTag, { value: "Module" }));
class Nu extends Error {
  constructor(l, d, u, h = {}) {
    super(u), this.status = l, this.code = d, this.details = h;
  }
}
async function Ru(s, l = {}) {
  const d = await fetch(s, {
    method: l.method ?? (l.body === void 0 ? "GET" : "POST"),
    credentials: "same-origin",
    signal: l.signal,
    headers: { accept: "application/json", "accept-language": dS(), ...l.body === void 0 ? {} : { "content-type": "application/json" } },
    body: l.body === void 0 ? void 0 : JSON.stringify(l.body)
  }), u = await d.json().catch(() => ({}));
  if (!d.ok || (u == null ? void 0 : u.ok) === !1) {
    const h = u && typeof u == "object" && !Array.isArray(u) ? u : {};
    throw new Nu(d.status, (u == null ? void 0 : u.error) ?? "error", (u == null ? void 0 : u.message) ?? (u == null ? void 0 : u.error) ?? `Request failed (${d.status})`, h);
  }
  return u;
}
function zs(s) {
  const l = new Uint8Array(s);
  let d = "";
  for (const h of l)
    d += String.fromCharCode(h);
  return btoa(d).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function M0(s) {
  const l = s.replace(/-/g, "+").replace(/_/g, "/"), d = (4 - l.length % 4) % 4, u = l.padEnd(l.length + d, "="), h = atob(u), m = new ArrayBuffer(h.length), R = new Uint8Array(m);
  for (let w = 0; w < h.length; w++)
    R[w] = h.charCodeAt(w);
  return m;
}
function O0() {
  return hz.stubThis((globalThis == null ? void 0 : globalThis.PublicKeyCredential) !== void 0 && typeof globalThis.PublicKeyCredential == "function");
}
const hz = {
  stubThis: (s) => s
};
function pz(s) {
  const { id: l } = s;
  return {
    ...s,
    id: M0(l),
    /**
     * `descriptor.transports` is an array of our `AuthenticatorTransportFuture` that includes newer
     * transports that TypeScript's DOM lib is ignorant of. Convince TS that our list of transports
     * are fine to pass to WebAuthn since browsers will recognize the new value.
     */
    transports: s.transports
  };
}
function gz(s) {
  return (
    // Consider localhost valid as well since it's okay wrt Secure Contexts
    s === "localhost" || // Support punycode (ACE) or ascii labels and domains
    /^((xn--[a-z0-9-]+|[a-z0-9]+(-[a-z0-9]+)*)\.)+([a-z]{2,}|xn--[a-z0-9-]+)$/i.test(s)
  );
}
class Cs extends Error {
  constructor({ message: l, code: d, cause: u, name: h }) {
    super(l, { cause: u }), Object.defineProperty(this, "code", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), this.name = h ?? u.name, this.code = d;
  }
}
class mz {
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
const U0 = new mz(), vz = ["cross-platform", "platform"];
function yz(s) {
  if (s && !(vz.indexOf(s) < 0))
    return s;
}
function bz() {
  if (!O0())
    return bu.stubThis(new Promise((l) => l(!1)));
  const s = globalThis.PublicKeyCredential;
  return (s == null ? void 0 : s.isConditionalMediationAvailable) === void 0 ? bu.stubThis(new Promise((l) => l(!1))) : bu.stubThis(s.isConditionalMediationAvailable());
}
const bu = {
  stubThis: (s) => s
};
function kz({ error: s, options: l }) {
  const { publicKey: d } = l;
  if (!d)
    throw Error("options was missing required publicKey property");
  if (s.name === "AbortError") {
    if (l.signal instanceof AbortSignal)
      return new Cs({
        message: "Authentication ceremony was sent an abort signal",
        code: "ERROR_CEREMONY_ABORTED",
        cause: s
      });
  } else {
    if (s.name === "NotAllowedError")
      return new Cs({
        message: s.message,
        code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
        cause: s
      });
    if (s.name === "SecurityError") {
      const u = globalThis.location.hostname;
      if (gz(u)) {
        if (d.rpId !== u)
          return new Cs({
            message: `The RP ID "${d.rpId}" is invalid for this domain`,
            code: "ERROR_INVALID_RP_ID",
            cause: s
          });
      } else return new Cs({
        message: `${globalThis.location.hostname} is an invalid domain`,
        code: "ERROR_INVALID_DOMAIN",
        cause: s
      });
    } else if (s.name === "UnknownError")
      return new Cs({
        message: "The authenticator was unable to process the specified options, or could not create a new assertion signature",
        code: "ERROR_AUTHENTICATOR_GENERAL_ERROR",
        cause: s
      });
  }
  return s;
}
async function xz(s) {
  var O, $;
  !s.optionsJSON && s.challenge && (console.warn("startAuthentication() was not called correctly. It will try to continue with the provided options, but this call should be refactored to use the expected call structure instead. See https://simplewebauthn.dev/docs/packages/browser#typeerror-cannot-read-properties-of-undefined-reading-challenge for more information."), s = { optionsJSON: s });
  const { optionsJSON: l, useBrowserAutofill: d = !1, verifyBrowserAutofillInput: u = !0 } = s;
  if (!O0())
    throw new Error("WebAuthn is not supported in this browser");
  let h;
  ((O = l.allowCredentials) == null ? void 0 : O.length) !== 0 && (h = ($ = l.allowCredentials) == null ? void 0 : $.map(pz));
  const m = {
    ...l,
    challenge: M0(l.challenge),
    allowCredentials: h
  }, R = {};
  if (d) {
    if (!await bz())
      throw Error("Browser does not support WebAuthn autofill");
    if (document.querySelectorAll("input[autocomplete$='webauthn']").length < 1 && u)
      throw Error('No <input> with "webauthn" as the only or last value in its `autocomplete` attribute was detected');
    R.mediation = "conditional", m.allowCredentials = [];
  }
  R.publicKey = m, R.signal = U0.createNewAbortSignal();
  let w;
  try {
    w = await navigator.credentials.get(R);
  } catch (ie) {
    throw kz({ error: ie, options: R });
  }
  if (!w)
    throw new Error("Authentication was not completed");
  const { id: p, rawId: b, response: k, type: v } = w;
  let D;
  return k.userHandle && (D = zs(k.userHandle)), {
    id: p,
    rawId: zs(b),
    response: {
      authenticatorData: zs(k.authenticatorData),
      clientDataJSON: zs(k.clientDataJSON),
      signature: zs(k.signature),
      userHandle: D
    },
    type: v,
    clientExtensionResults: w.getClientExtensionResults(),
    authenticatorAttachment: yz(w.authenticatorAttachment)
  };
}
async function wz(s = !1) {
  const { ticket: l, options: d } = await Ru("/api/auth/passkey/login/options", { body: {} }), u = await xz({ optionsJSON: d, useBrowserAutofill: s });
  await Ru("/api/auth/passkey/login/verify", { body: { ticket: l, response: u } });
}
const Sz = () => U0.cancelCeremony();
async function jz(s, l) {
  try {
    return await l();
  } catch (d) {
    if (!(d instanceof Nu) || !["step_up_required", "passkey_required"].includes(d.code) || !s) throw d;
    return Sz(), await wz(!1), l();
  }
}
const zz = "[0-9a-f-]{36}";
function Cz(s) {
  if (!s) return null;
  try {
    const l = decodeURIComponent(s);
    return /^[A-Za-z0-9._:-]{1,80}$/.test(l) ? l : null;
  } catch {
    return null;
  }
}
function Az(s) {
  const l = s.match(new RegExp(`^/instances/(${zz})(?:/approvals/([^/]+))?/?$`));
  if (l) return { page: "instance", id: l[1], focusRequestId: Cz(l[2]) };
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
const Rz = /* @__PURE__ */ new Set();
function Tz(s) {
  var d;
  s !== location.pathname + location.search + location.hash && history.pushState(null, "", s);
  const l = Az(location.pathname);
  Rz.forEach((u) => u(l)), location.hash ? (d = document.getElementById(location.hash.slice(1))) == null || d.scrollIntoView({ block: "start" }) : scrollTo(0, 0);
}
function Nz() {
  return G.useCallback((s) => {
    if (s.defaultPrevented || s.ctrlKey || s.metaKey || s.shiftKey || s.altKey || s.button !== 0) return;
    const l = s.currentTarget;
    if (l.target && l.target !== "_self") return;
    const d = new URL(l.href, location.href);
    d.origin === location.origin && (s.preventDefault(), Tz(d.pathname + d.search + d.hash));
  }, []);
}
function Ez({ to: s, children: l, ...d }) {
  const u = Nz();
  return /* @__PURE__ */ r.jsx("a", { href: s, onClick: u, ...d, children: l });
}
const _z = /* @__PURE__ */ new Set(["queued", "sent"]), Dz = {
  queued: "Waiting for the instance",
  sent: "Sent to the instance",
  applied: "Applied",
  failed: "Not applied",
  expired: "Expired undelivered"
};
function Mz(s) {
  return s instanceof Nu ? s.message : s instanceof Error && s.name === "NotAllowedError" ? "The passkey check was cancelled. Nothing was sent." : "Could not send the decision. Please try again.";
}
async function Oz(s, l, d) {
  return jz(l, () => Ru(`/api/instances/${s}/decisions`, { body: d }));
}
function Uz(s) {
  return s.kind === "oversight.decide" ? s.decision === "approved" ? "Approve" : "Deny" : s.kind === "oversight.defer" ? `Defer ${s.deferMinutes} min` : s.kind === "oversight.escalate" ? `Escalate to ${s.targetQueue}` : s.rationale ? "Request changes" : "Record review";
}
function Bz({ d: s }) {
  return /* @__PURE__ */ r.jsxs("span", { className: `state-label decision-${s.status}`, children: [
    Dz[s.status],
    s.status === "applied" && s.outcome ? ` · ${s.outcome.replaceAll("_", " ")}` : "",
    s.status === "failed" && s.error ? ` · ${s.error.replaceAll("_", " ")}` : ""
  ] });
}
function Lz({
  id: s,
  data: l,
  canDecide: d,
  hasPasskey: u,
  decisions: h,
  onDecided: m,
  focusRequestId: R = null
}) {
  const w = new Map(h.filter((p) => _z.has(p.status)).map((p) => [p.target, p]));
  return G.useEffect(() => {
    if (!R) return;
    const p = document.getElementById(`hold-${R}`);
    p && (p.scrollIntoView({ block: "center" }), p.focus());
  }, [R, l.items]), l.enabled ? l.items.length === 0 ? /* @__PURE__ */ r.jsx("p", { className: "empty-state", children: l.stale ? "Ephor could not be reached. Held actions are unknown; refresh once it is back." : "No agent actions are waiting for a decision." }) : /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    R && !l.items.some((p) => p.requestId === R) ? /* @__PURE__ */ r.jsx("p", { className: "hint", role: "status", children: "The linked hold is not in this snapshot. It may have been decided or expired; check the decision log or refresh." }) : null,
    d && !l.decisions.oversight ? /* @__PURE__ */ r.jsx("p", { className: "stale-notice", role: "status", children: "This instance does not accept decisions from Dash yet. Decide in Rebekah, or update it." }) : null,
    d && l.decisions.oversight && !u ? /* @__PURE__ */ r.jsxs("p", { className: "stale-notice", role: "status", children: [
      "Decisions are confirmed with a passkey, and your account has none yet. ",
      /* @__PURE__ */ r.jsx(Ez, { to: "/access", children: "Add one under Keys & access" }),
      "."
    ] }) : null,
    /* @__PURE__ */ r.jsx("ul", { className: "live-list holds", children: l.items.map((p, b) => /* @__PURE__ */ r.jsx(
      qz,
      {
        id: s,
        hold: p,
        canDecide: d && l.decisions.oversight,
        hasPasskey: u,
        pending: p.requestId ? w.get(p.requestId) : void 0,
        onDecided: m,
        focused: !!(R && p.requestId === R)
      },
      `${p.requestId}-${b}`
    )) })
  ] }) : /* @__PURE__ */ r.jsx("p", { className: "empty-state", children: "Ephor is not enabled on this instance, so no agent actions are held. It is an optional governance integration that an administrator enables in Rebekah." });
}
function qg(s) {
  if (!s) return null;
  if (s === "bridge") return "governance check";
  const l = s.slice(4);
  return `${{ weftmark: "WeftMark", sylvae: "Sylvae" }[l] ?? l} tool call`;
}
function qz({
  id: s,
  hold: l,
  canDecide: d,
  hasPasskey: u,
  pending: h,
  onDecided: m,
  focused: R = !1
}) {
  const [w, p] = G.useState(null), [b, k] = G.useState(""), [v, D] = G.useState(30), [O, $] = G.useState(""), [ie, J] = G.useState(!1), [je, ye] = G.useState(""), Me = l.deadline ? Date.parse(l.deadline) < Date.now() : !1;
  async function Ze(se) {
    if (se.preventDefault(), ie || !w || !l.requestId) return;
    J(!0), ye("");
    const Te = { requestId: l.requestId, rationale: b }, M = w === "approve" || w === "deny" ? { kind: "oversight.decide", decision: w === "approve" ? "approved" : "denied", ...Te } : w === "defer" ? { kind: "oversight.defer", deferMinutes: v, ...Te } : { kind: "oversight.escalate", targetQueue: O, ...Te };
    try {
      await Oz(s, u, M), p(null), k(""), ye("Sent. The instance applies it on its next check-in (within about a minute)."), m();
    } catch (L) {
      ye(Mz(L));
    } finally {
      J(!1);
    }
  }
  return /* @__PURE__ */ r.jsxs("li", { className: "hold", id: l.requestId ? `hold-${l.requestId}` : void 0, tabIndex: R ? -1 : void 0, children: [
    /* @__PURE__ */ r.jsxs("div", { className: "card-head", children: [
      /* @__PURE__ */ r.jsx("strong", { className: "mono", children: l.action ?? "Unknown action" }),
      /* @__PURE__ */ r.jsxs("span", { className: `state-label risk-${l.riskLevel ?? "unknown"}`, children: [
        "risk ",
        l.riskLevel ?? "unknown"
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("p", { className: "muted", children: [
      l.agentClass ?? "Agent",
      qg(l.source) ? ` · ${qg(l.source)}` : "",
      l.riskFlags.length ? ` · ${l.riskFlags.map((se) => se.replaceAll("_", " ")).join(", ")}` : ""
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
    l.arguments.length ? /* @__PURE__ */ r.jsx("ul", { className: "hold-arguments", "aria-label": "Arguments", children: l.arguments.map((se, Te) => /* @__PURE__ */ r.jsx("li", { className: "mono", children: se }, Te)) }) : null,
    /* @__PURE__ */ r.jsx("p", { className: Me ? "stale-notice" : "hint", children: l.deadline ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      Me ? "Deadline passed " : "Decide by ",
      /* @__PURE__ */ r.jsx(qe, { at: l.deadline }),
      Me ? " — it is denied unless decided; approving is no longer possible." : " — denied automatically if nobody decides."
    ] }) : "No deadline reported." }),
    h ? /* @__PURE__ */ r.jsxs("p", { className: "status", role: "status", children: [
      Uz(h),
      " by ",
      h.requestedBy,
      ": ",
      /* @__PURE__ */ r.jsx(Bz, { d: h }),
      " (",
      /* @__PURE__ */ r.jsx(Ig, { at: h.requestedAt }),
      ")"
    ] }) : d ? w ? /* @__PURE__ */ r.jsxs("form", { className: "decision-form", onSubmit: Ze, children: [
      /* @__PURE__ */ r.jsxs("label", { children: [
        "Why? ",
        /* @__PURE__ */ r.jsx("span", { className: "muted", children: "(recorded with the decision)" }),
        /* @__PURE__ */ r.jsx("textarea", { required: !0, maxLength: 2e3, rows: 2, value: b, onChange: (se) => k(se.target.value) })
      ] }),
      w === "defer" ? /* @__PURE__ */ r.jsxs("label", { children: [
        "Extend the deadline by",
        /* @__PURE__ */ r.jsx("select", { value: v, onChange: (se) => D(Number(se.target.value)), children: [15, 30, 60, 240, 1440].map((se) => /* @__PURE__ */ r.jsx("option", { value: se, children: se < 60 ? `${se} minutes` : se === 1440 ? "24 hours" : `${se / 60} hours` }, se)) })
      ] }) : null,
      w === "escalate" ? /* @__PURE__ */ r.jsxs("label", { children: [
        "Review queue",
        /* @__PURE__ */ r.jsx("input", { required: !0, pattern: "[A-Za-z0-9._\\-]{1,80}", placeholder: "e.g. security", value: O, onChange: (se) => $(se.target.value) })
      ] }) : null,
      /* @__PURE__ */ r.jsxs("div", { className: "row", children: [
        /* @__PURE__ */ r.jsx("button", { type: "submit", disabled: ie, className: w === "deny" ? "danger" : void 0, children: ie ? "Sending…" : { approve: "Approve", deny: "Deny", defer: "Defer", escalate: "Escalate" }[w] }),
        /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => p(null), disabled: ie, children: "Cancel" })
      ] })
    ] }) : /* @__PURE__ */ r.jsxs("div", { className: "row decision-actions", children: [
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => p("approve"), disabled: Me, title: Me ? "Past its deadline a hold can only be denied" : void 0, children: "Approve…" }),
      /* @__PURE__ */ r.jsx("button", { type: "button", className: "danger", onClick: () => p("deny"), children: "Deny…" }),
      /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => p("defer"), children: "Defer…" }),
      /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => p("escalate"), children: "Escalate…" })
    ] }) : null,
    je ? /* @__PURE__ */ r.jsx("p", { className: "status", role: "status", children: je }) : null
  ] });
}
function Hz({ data: s, changeSetHref: l = (d) => $g("change-sets", "changeSet", d) }) {
  if (!s) return /* @__PURE__ */ r.jsx("p", { className: "hint", children: "No evidence in this snapshot." });
  const d = s.items.filter((u) => u.standing === "proven").length;
  return /* @__PURE__ */ r.jsxs("section", { className: "evidence", "aria-label": "Evidence", children: [
    /* @__PURE__ */ r.jsxs("p", { role: "status", className: s.stale ? "stale-notice" : "hint", children: [
      s.observedAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        "Observed ",
        /* @__PURE__ */ r.jsx(qe, { at: s.observedAt })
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
function Yz(s, l) {
  const d = (u) => {
    const h = u === "from" ? "to" : "from", m = /* @__PURE__ */ new Set([l]);
    let R = !0;
    for (; R; ) {
      R = !1;
      for (const w of s) m.has(w[u]) && !m.has(w[h]) && (m.add(w[h]), R = !0);
    }
    return m;
  };
  return /* @__PURE__ */ new Set([...d("from"), ...d("to")]);
}
const Qz = ["Change Set", "Task"];
function Gz(s) {
  const l = [], d = [];
  for (const b of s)
    l.includes(b.from) || l.push(b.from), d.includes(b.to) || d.push(b.to);
  l.sort(), d.sort();
  const u = (b, k) => b.map((v, D) => ({ id: v, row: k, x: 16 + D * 220, y: 44 + k * 128 })), h = [...u(l, 0), ...u(d, 1)], m = new Map(h.map((b) => [b.id, b])), R = s.map((b, k) => {
    const v = m.get(b.from), D = m.get(b.to), O = v.x + 90, $ = D.x + 90, ie = (v.y + 30 + D.y) / 2;
    return { ...b, index: k, path: `M${O} ${v.y + 60} C${O} ${ie} ${$} ${ie} ${$} ${D.y}` };
  }), w = Math.max(16 + 220 * Math.max(l.length, d.length, 1), 220);
  return { nodes: h, links: R, width: w, height: 300 };
}
function Kz({ data: s }) {
  const l = G.useId(), [d, u] = G.useState(""), [h, m] = G.useState("");
  if (!s) return /* @__PURE__ */ r.jsx("p", { className: "hint", children: "No lineage in this snapshot." });
  const R = s.edges, w = Gz(R), p = w.nodes.some((k) => k.id === d) ? Yz(R, d) : null, b = w.links.find((k) => String(k.index) === h);
  return /* @__PURE__ */ r.jsxs("section", { className: "lineage", "aria-label": "Lineage", children: [
    /* @__PURE__ */ r.jsxs("p", { role: "status", className: s.stale ? "stale-notice" : "hint", children: [
      s.observedAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        "Observed ",
        /* @__PURE__ */ r.jsx(qe, { at: s.observedAt })
      ] }) : "Observation time unavailable",
      " · ",
      s.count,
      " edges",
      s.rejected ? ` · ${s.rejected} rejected` : "",
      s.stale && " · Stale snapshot"
    ] }),
    w.nodes.length ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsxs("div", { className: "lineage-controls", children: [
        /* @__PURE__ */ r.jsx("button", { type: "button", disabled: !p, onClick: () => u(""), children: "Clear focus" }),
        /* @__PURE__ */ r.jsx("code", { children: p && d })
      ] }),
      /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
        "A change set over the tasks it binds. ",
        /* @__PURE__ */ r.jsx("code", { children: "promotes" }),
        " anchors a Frog observation by its subject digest; ",
        /* @__PURE__ */ r.jsx("code", { children: "derived_from" }),
        " is an internal task. Select a node to trace it both ways."
      ] }),
      /* @__PURE__ */ r.jsx("div", { className: "lineage-scroll", children: /* @__PURE__ */ r.jsxs("div", { style: { position: "relative", width: w.width, height: w.height }, children: [
        /* @__PURE__ */ r.jsxs("svg", { width: w.width, height: w.height, "aria-hidden": "true", children: [
          /* @__PURE__ */ r.jsx("defs", { children: /* @__PURE__ */ r.jsx("marker", { id: l, markerWidth: "7", markerHeight: "7", refX: "7", refY: "3", orient: "auto", children: /* @__PURE__ */ r.jsx("path", { d: "M0 0L7 3L0 6Z", fill: "context-stroke" }) }) }),
          w.links.map((k) => /* @__PURE__ */ r.jsx(
            "path",
            {
              d: k.path,
              fill: "none",
              stroke: k.kind === "promotes" ? "var(--accent, currentColor)" : "var(--muted)",
              strokeWidth: String(k.index) === h ? 5 : 2,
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
        Qz.map((k, v) => /* @__PURE__ */ r.jsx("strong", { style: { position: "absolute", left: 4, top: 24 + v * 128 }, hidden: !w.nodes.some((D) => D.row === v), children: k }, k)),
        w.nodes.map((k) => /* @__PURE__ */ r.jsx(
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
          w.links.map((k) => /* @__PURE__ */ r.jsxs("option", { value: String(k.index), children: [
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
        }).map(([k, v]) => /* @__PURE__ */ r.jsxs("div", { children: [
          /* @__PURE__ */ r.jsx("dt", { children: k }),
          /* @__PURE__ */ r.jsx("dd", { children: v ?? "Absent" })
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
function Vz({ source: s, view: l }) {
  var v, D;
  const d = rm(s.instances), [u, h] = G.useState((v = d[0]) == null ? void 0 : v.id), [m, R] = G.useState(0), w = d.find((O) => O.id === u), p = bj(d), b = (O) => /* @__PURE__ */ r.jsxs("option", { value: O.id, children: [
    O.name,
    " · ",
    O.type
  ] }, O.id), k = w && ((D = s.workspaceHref) == null ? void 0 : D.call(s, w.id, l));
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsxs("label", { children: [
      "Instance ",
      /* @__PURE__ */ r.jsxs("select", { value: (w == null ? void 0 : w.id) ?? "", onChange: (O) => h(O.target.value), children: [
        !w && /* @__PURE__ */ r.jsx("option", { value: "", children: "Choose instance" }),
        p.map(({ host: O, instances: $ }) => O ? /* @__PURE__ */ r.jsx("optgroup", { label: O, children: $.map(b) }, O) : $.map(b))
      ] })
    ] }),
    /* @__PURE__ */ r.jsx("button", { onClick: () => R((O) => O + 1), children: "Refresh" }),
    (w == null ? void 0 : w.connected) === !0 ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      k && /* @__PURE__ */ r.jsx("a", { href: k, children: "Open workspace" }),
      /* @__PURE__ */ r.jsx(Zz, { source: s, id: w.id, view: l }, u + ":" + m)
    ] }) : /* @__PURE__ */ r.jsx("p", { children: "Gateway not available." })
  ] });
}
function Zz({ source: s, id: l, view: d }) {
  const [u, h] = G.useState(), [m, R] = G.useState(Date.now);
  if (G.useEffect(() => {
    const k = new AbortController();
    s.read(l, d, k.signal).then(
      (D) => {
        k.signal.aborted || (R(Date.now()), h(D));
      },
      () => {
        k.signal.aborted || h(null);
      }
    );
    const v = setInterval(() => R(Date.now()), 1e3);
    return () => {
      k.abort(), clearInterval(v);
    };
  }, [s, l, d]), u === void 0) return /* @__PURE__ */ r.jsx("p", { role: "status", children: "Loading…" });
  const w = wj(u, d, m);
  if (w.kind === "ephor-off") return /* @__PURE__ */ r.jsx("p", { children: "Ephor not available." });
  if (w.kind === "gap") return /* @__PURE__ */ r.jsx("p", { role: "status", children: "Evidence stale or not available." });
  const p = w.data, b = s.changeSetHref && ((k) => s.changeSetHref(l, k));
  return d === "evidence" ? /* @__PURE__ */ r.jsx(Hz, { data: p, changeSetHref: b }) : d === "provenance" ? /* @__PURE__ */ r.jsx(Kz, { data: p }) : d === "frog-kanban" ? /* @__PURE__ */ r.jsx(Fg, { data: p, deepLink: !1 }) : /* @__PURE__ */ r.jsx(Lz, { id: l, data: p, canDecide: !1, hasPasskey: !1, decisions: [], onDecided: () => {
  } });
}
const $z = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Live: Vz
}, Symbol.toStringTag, { value: "Module" }));
export {
  n2 as VERSION,
  Wz as mountAttentionInbox,
  Xz as mountDailyAgenda,
  Pz as mountFrogBoard,
  Fz as mountHandoffs,
  e2 as mountOperatorShell,
  Iz as mountPreservationInventory,
  Jz as mountRuntimeInventory
};
