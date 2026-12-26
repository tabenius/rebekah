function M1(s) {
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
var ig;
function O1() {
  if (ig) return ws;
  ig = 1;
  var s = Symbol.for("react.transitional.element"), l = Symbol.for("react.fragment");
  function d(u, p, m) {
    var A = null;
    if (m !== void 0 && (A = "" + m), p.key !== void 0 && (A = "" + p.key), "key" in p) {
      m = {};
      for (var v in p)
        v !== "key" && (m[v] = p[v]);
    } else m = p;
    return p = m.ref, {
      $$typeof: s,
      type: u,
      key: A,
      ref: p !== void 0 ? p : null,
      props: m
    };
  }
  return ws.Fragment = l, ws.jsx = d, ws.jsxs = d, ws;
}
var sg;
function U1() {
  return sg || (sg = 1, su.exports = O1()), su.exports;
}
var r = U1(), ou = { exports: {} }, ne = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var og;
function B1() {
  if (og) return ne;
  og = 1;
  var s = Symbol.for("react.transitional.element"), l = Symbol.for("react.portal"), d = Symbol.for("react.fragment"), u = Symbol.for("react.strict_mode"), p = Symbol.for("react.profiler"), m = Symbol.for("react.consumer"), A = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), f = Symbol.for("react.suspense"), b = Symbol.for("react.memo"), x = Symbol.for("react.lazy"), y = Symbol.for("react.activity"), _ = Symbol.for("react.view_transition"), O = Symbol.iterator;
  function $(w) {
    return w === null || typeof w != "object" ? null : (w = O && w[O] || w["@@iterator"], typeof w == "function" ? w : null);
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
  }, I = Object.assign, je = {};
  function ye(w, S, U) {
    this.props = w, this.context = S, this.refs = je, this.updater = U || ie;
  }
  ye.prototype.isReactComponent = {}, ye.prototype.setState = function(w, S) {
    if (typeof w != "object" && typeof w != "function" && w != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, w, S, "setState");
  }, ye.prototype.forceUpdate = function(w) {
    this.updater.enqueueForceUpdate(this, w, "forceUpdate");
  };
  function Me() {
  }
  Me.prototype = ye.prototype;
  function Ze(w, S, U) {
    this.props = w, this.context = S, this.refs = je, this.updater = U || ie;
  }
  var se = Ze.prototype = new Me();
  se.constructor = Ze, I(se, ye.prototype), se.isPureReactComponent = !0;
  var Ne = Array.isArray;
  function M() {
  }
  var L = { H: null, A: null, T: null, S: null }, V = Object.prototype.hasOwnProperty;
  function pe(w, S, U) {
    var Y = U.ref;
    return {
      $$typeof: s,
      type: w,
      key: S,
      ref: Y !== void 0 ? Y : null,
      props: U
    };
  }
  function de(w, S) {
    return pe(w.type, S, w.props);
  }
  function Ye(w) {
    return typeof w == "object" && w !== null && w.$$typeof === s;
  }
  function cn(w) {
    var S = { "=": "=0", ":": "=2" };
    return "$" + w.replace(/[=:]/g, function(U) {
      return S[U];
    });
  }
  var kn = /\/+/g;
  function X(w, S) {
    return typeof w == "object" && w !== null && w.key != null ? cn("" + w.key) : S.toString(36);
  }
  function H(w) {
    switch (w.status) {
      case "fulfilled":
        return w.value;
      case "rejected":
        throw w.reason;
      default:
        switch (typeof w.status == "string" ? w.then(M, M) : (w.status = "pending", w.then(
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
  function J(w, S, U, Y, B) {
    var re = typeof w;
    (re === "undefined" || re === "boolean") && (w = null);
    var xe = !1;
    if (w === null) xe = !0;
    else
      switch (re) {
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
            case x:
              return xe = w._init, J(
                xe(w._payload),
                S,
                U,
                Y,
                B
              );
          }
      }
    if (xe)
      return B = B(w), xe = Y === "" ? "." + X(w, 0) : Y, Ne(B) ? (U = "", xe != null && (U = xe.replace(kn, "$&/") + "/"), J(B, S, U, "", function(ua) {
        return ua;
      })) : B != null && (Ye(B) && (B = de(
        B,
        U + (B.key == null || w && w.key === B.key ? "" : ("" + B.key).replace(
          kn,
          "$&/"
        ) + "/") + xe
      )), S.push(B)), 1;
    xe = 0;
    var Z = Y === "" ? "." : Y + ":";
    if (Ne(w))
      for (var ee = 0; ee < w.length; ee++)
        Y = w[ee], re = Z + X(Y, ee), xe += J(
          Y,
          S,
          U,
          re,
          B
        );
    else if (ee = $(w), typeof ee == "function")
      for (w = ee.call(w), ee = 0; !(Y = w.next()).done; )
        Y = Y.value, re = Z + X(Y, ee++), xe += J(
          Y,
          S,
          U,
          re,
          B
        );
    else if (re === "object") {
      if (typeof w.then == "function")
        return J(
          H(w),
          S,
          U,
          Y,
          B
        );
      throw S = String(w), Error(
        "Objects are not valid as a React child (found: " + (S === "[object Object]" ? "object with keys {" + Object.keys(w).join(", ") + "}" : S) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return xe;
  }
  function F(w, S, U) {
    if (w == null) return w;
    var Y = [], B = 0;
    return J(w, Y, "", "", function(re) {
      return S.call(U, re, B++);
    }), Y;
  }
  function ke(w) {
    if (w._status === -1) {
      var S = w._result, U = S();
      U.then(
        function(Y) {
          (w._status === 0 || w._status === -1) && (w._status = 1, w._result = Y, U.status === void 0 && (U.status = "fulfilled", U.value = Y));
        },
        function(Y) {
          (w._status === 0 || w._status === -1) && (w._status = 2, w._result = Y, U.status === void 0 && (U.status = "rejected", U.reason = Y));
        }
      ), w._status === -1 && (w._status = 0, w._result = U);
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
  function Pe(w) {
    var S = L.T, U = {};
    U.types = S !== null ? S.types : null, L.T = U;
    try {
      var Y = w(), B = L.S;
      B !== null && B(U, Y), typeof Y == "object" && Y !== null && typeof Y.then == "function" && Y.then(M, me);
    } catch (re) {
      me(re);
    } finally {
      S !== null && U.types !== null && (S.types = U.types), L.T = S;
    }
  }
  function Qn(w) {
    var S = L.T;
    if (S !== null) {
      var U = S.types;
      U === null ? S.types = [w] : U.indexOf(w) === -1 && U.push(w);
    } else Pe(Qn.bind(null, w));
  }
  var ca = {
    map: F,
    forEach: function(w, S, U) {
      F(
        w,
        function() {
          S.apply(this, arguments);
        },
        U
      );
    },
    count: function(w) {
      var S = 0;
      return F(w, function() {
        S++;
      }), S;
    },
    toArray: function(w) {
      return F(w, function(S) {
        return S;
      }) || [];
    },
    only: function(w) {
      if (!Ye(w))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return w;
    }
  };
  return ne.Activity = y, ne.Children = ca, ne.Component = ye, ne.Fragment = d, ne.Profiler = p, ne.PureComponent = Ze, ne.StrictMode = u, ne.Suspense = f, ne.ViewTransition = _, ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = L, ne.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(w) {
      return L.H.useMemoCache(w);
    }
  }, ne.addTransitionType = Qn, ne.cache = function(w) {
    return function() {
      return w.apply(null, arguments);
    };
  }, ne.cacheSignal = function() {
    return null;
  }, ne.cloneElement = function(w, S, U) {
    if (w == null)
      throw Error(
        "The argument must be a React element, but you passed " + w + "."
      );
    var Y = I({}, w.props), B = w.key;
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
    return pe(w.type, B, Y);
  }, ne.createContext = function(w) {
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
  }, ne.createElement = function(w, S, U) {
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
    if (w && w.defaultProps)
      for (Y in xe = w.defaultProps, xe)
        B[Y] === void 0 && (B[Y] = xe[Y]);
    return pe(w, re, B);
  }, ne.createRef = function() {
    return { current: null };
  }, ne.forwardRef = function(w) {
    return { $$typeof: v, render: w };
  }, ne.isValidElement = Ye, ne.lazy = function(w) {
    return {
      $$typeof: x,
      _payload: { _status: -1, _result: w },
      _init: ke
    };
  }, ne.memo = function(w, S) {
    return {
      $$typeof: b,
      type: w,
      compare: S === void 0 ? null : S
    };
  }, ne.startTransition = Pe, ne.unstable_useCacheRefresh = function() {
    return L.H.useCacheRefresh();
  }, ne.use = function(w) {
    return L.H.use(w);
  }, ne.useActionState = function(w, S, U) {
    return L.H.useActionState(w, S, U);
  }, ne.useCallback = function(w, S) {
    return L.H.useCallback(w, S);
  }, ne.useContext = function(w) {
    return L.H.useContext(w);
  }, ne.useDebugValue = function() {
  }, ne.useDeferredValue = function(w, S) {
    return L.H.useDeferredValue(w, S);
  }, ne.useEffect = function(w, S) {
    return L.H.useEffect(w, S);
  }, ne.useEffectEvent = function(w) {
    return L.H.useEffectEvent(w);
  }, ne.useId = function() {
    return L.H.useId();
  }, ne.useImperativeHandle = function(w, S, U) {
    return L.H.useImperativeHandle(w, S, U);
  }, ne.useInsertionEffect = function(w, S) {
    return L.H.useInsertionEffect(w, S);
  }, ne.useLayoutEffect = function(w, S) {
    return L.H.useLayoutEffect(w, S);
  }, ne.useMemo = function(w, S) {
    return L.H.useMemo(w, S);
  }, ne.useOptimistic = function(w, S) {
    return L.H.useOptimistic(w, S);
  }, ne.useReducer = function(w, S, U) {
    return L.H.useReducer(w, S, U);
  }, ne.useRef = function(w) {
    return L.H.useRef(w);
  }, ne.useState = function(w) {
    return L.H.useState(w);
  }, ne.useSyncExternalStore = function(w, S, U) {
    return L.H.useSyncExternalStore(
      w,
      S,
      U
    );
  }, ne.useTransition = function() {
    return L.H.useTransition();
  }, ne.version = "19.3.0", ne;
}
var rg;
function Eu() {
  return rg || (rg = 1, ou.exports = B1()), ou.exports;
}
var K = Eu();
const Yg = /* @__PURE__ */ M1(K);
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
var lg;
function L1() {
  return lg || (lg = 1, (function(s) {
    function l(H, J) {
      var F = H.length;
      H.push(J);
      e: for (; 0 < F; ) {
        var ke = F - 1 >>> 1, me = H[ke];
        if (0 < p(me, J))
          H[ke] = J, H[F] = me, F = ke;
        else break e;
      }
    }
    function d(H) {
      return H.length === 0 ? null : H[0];
    }
    function u(H) {
      if (H.length === 0) return null;
      var J = H[0], F = H.pop();
      if (F !== J) {
        H[0] = F;
        e: for (var ke = 0, me = H.length, Pe = me >>> 1; ke < Pe; ) {
          var Qn = 2 * (ke + 1) - 1, ca = H[Qn], w = Qn + 1, S = H[w];
          if (0 > p(ca, F))
            w < me && 0 > p(S, ca) ? (H[ke] = S, H[w] = F, ke = w) : (H[ke] = ca, H[Qn] = F, ke = Qn);
          else if (w < me && 0 > p(S, F))
            H[ke] = S, H[w] = F, ke = w;
          else break e;
        }
      }
      return J;
    }
    function p(H, J) {
      var F = H.sortIndex - J.sortIndex;
      return F !== 0 ? F : H.id - J.id;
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
    var f = [], b = [], x = 1, y = null, _ = 3, O = !1, $ = !1, ie = !1, I = !1, je = typeof setTimeout == "function" ? setTimeout : null, ye = typeof clearTimeout == "function" ? clearTimeout : null, Me = typeof setImmediate < "u" ? setImmediate : null;
    function Ze(H) {
      for (var J = d(b); J !== null; ) {
        if (J.callback === null) u(b);
        else if (J.startTime <= H)
          u(b), J.sortIndex = J.expirationTime, l(f, J);
        else break;
        J = d(b);
      }
    }
    function se(H) {
      if (ie = !1, Ze(H), !$)
        if (d(f) !== null)
          $ = !0, Ne || (Ne = !0, Ye());
        else {
          var J = d(b);
          J !== null && X(se, J.startTime - H);
        }
    }
    var Ne = !1, M = -1, L = 5, V = -1;
    function pe() {
      return I ? !0 : !(s.unstable_now() - V < L);
    }
    function de() {
      if (I = !1, Ne) {
        var H = s.unstable_now();
        V = H;
        var J = !0;
        try {
          e: {
            $ = !1, ie && (ie = !1, ye(M), M = -1), O = !0;
            var F = _;
            try {
              n: {
                for (Ze(H), y = d(f); y !== null && !(y.expirationTime > H && pe()); ) {
                  var ke = y.callback;
                  if (typeof ke == "function") {
                    y.callback = null, _ = y.priorityLevel;
                    var me = ke(
                      y.expirationTime <= H
                    );
                    if (H = s.unstable_now(), typeof me == "function") {
                      y.callback = me, Ze(H), J = !0;
                      break n;
                    }
                    y === d(f) && u(f), Ze(H);
                  } else u(f);
                  y = d(f);
                }
                if (y !== null) J = !0;
                else {
                  var Pe = d(b);
                  Pe !== null && X(
                    se,
                    Pe.startTime - H
                  ), J = !1;
                }
              }
              break e;
            } finally {
              y = null, _ = F, O = !1;
            }
            J = void 0;
          }
        } finally {
          J ? Ye() : Ne = !1;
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
    function X(H, J) {
      M = je(function() {
        H(s.unstable_now());
      }, J);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(H) {
      H.callback = null;
    }, s.unstable_forceFrameRate = function(H) {
      0 > H || 125 < H ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : L = 0 < H ? Math.floor(1e3 / H) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return _;
    }, s.unstable_next = function(H) {
      switch (_) {
        case 1:
        case 2:
        case 3:
          var J = 3;
          break;
        default:
          J = _;
      }
      var F = _;
      _ = J;
      try {
        return H();
      } finally {
        _ = F;
      }
    }, s.unstable_requestPaint = function() {
      I = !0;
    }, s.unstable_runWithPriority = function(H, J) {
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
      var F = _;
      _ = H;
      try {
        return J();
      } finally {
        _ = F;
      }
    }, s.unstable_scheduleCallback = function(H, J, F) {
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
        id: x++,
        callback: J,
        priorityLevel: H,
        startTime: F,
        expirationTime: me,
        sortIndex: -1
      }, F > ke ? (H.sortIndex = F, l(b, H), d(f) === null && H === d(b) && (ie ? (ye(M), M = -1) : ie = !0, X(se, F - ke))) : (H.sortIndex = me, l(f, H), $ || O || ($ = !0, Ne || (Ne = !0, Ye()))), H;
    }, s.unstable_shouldYield = pe, s.unstable_wrapCallback = function(H) {
      var J = _;
      return function() {
        var F = _;
        _ = J;
        try {
          return H.apply(this, arguments);
        } finally {
          _ = F;
        }
      };
    };
  })(cu)), cu;
}
var cg;
function q1() {
  return cg || (cg = 1, lu.exports = L1()), lu.exports;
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
var ug;
function H1() {
  if (ug) return rn;
  ug = 1;
  var s = Eu();
  function l(x) {
    var y = "https://react.dev/errors/" + x;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var _ = 2; _ < arguments.length; _++)
        y += "&args[]=" + encodeURIComponent(arguments[_]);
    }
    return "Minified React error #" + x + "; visit " + y + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  }, p = Symbol.for("react.portal"), m = Symbol.for("react.recoverable"), A = Symbol.for("react.optimistic_key");
  function v(x, y, _) {
    var O = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: p,
      key: O == null ? null : O === A ? A : "" + O,
      children: x,
      containerInfo: y,
      implementation: _
    };
  }
  var f = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function b(x, y) {
    if (x === "font") return "";
    if (typeof y == "string")
      return y === "use-credentials" ? y : "";
  }
  return rn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u, rn.browser = function(x) {
    return { $$typeof: m, _reason: x };
  }, rn.createPortal = function(x, y) {
    var _ = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
      throw Error(l(299));
    return v(x, y, null, _);
  }, rn.flushSync = function(x) {
    var y = f.T, _ = u.p;
    try {
      if (f.T = null, u.p = 2, x) return x();
    } finally {
      f.T = y, u.p = _, u.d.f();
    }
  }, rn.preconnect = function(x, y) {
    typeof x == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, u.d.C(x, y));
  }, rn.prefetchDNS = function(x) {
    typeof x == "string" && u.d.D(x);
  }, rn.preinit = function(x, y) {
    if (typeof x == "string" && y && typeof y.as == "string") {
      var _ = y.as, O = b(_, y.crossOrigin), $ = typeof y.integrity == "string" ? y.integrity : void 0, ie = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      _ === "style" ? u.d.S(
        x,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: O,
          integrity: $,
          fetchPriority: ie
        }
      ) : _ === "script" && u.d.X(x, {
        crossOrigin: O,
        integrity: $,
        fetchPriority: ie,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      });
    }
  }, rn.preinitModule = function(x, y) {
    if (typeof x == "string")
      if (typeof y == "object" && y !== null) {
        if (y.as == null || y.as === "script") {
          var _ = b(
            y.as,
            y.crossOrigin
          );
          u.d.M(x, {
            crossOrigin: _,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
            nonce: typeof y.nonce == "string" ? y.nonce : void 0,
            fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
          });
        }
      } else y == null && u.d.M(x);
  }, rn.preload = function(x, y) {
    if (typeof x == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
      var _ = y.as, O = b(_, y.crossOrigin);
      u.d.L(x, _, {
        crossOrigin: O,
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
  }, rn.preloadModule = function(x, y) {
    if (typeof x == "string")
      if (y) {
        var _ = b(y.as, y.crossOrigin);
        u.d.m(x, {
          as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
          crossOrigin: _,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0,
          nonce: typeof y.nonce == "string" ? y.nonce : void 0,
          fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
        });
      } else u.d.m(x);
  }, rn.requestFormReset = function(x) {
    u.d.r(x);
  }, rn.unstable_batchedUpdates = function(x, y) {
    return x(y);
  }, rn.useFormState = function(x, y, _) {
    return f.H.useFormState(x, y, _);
  }, rn.useFormStatus = function() {
    return f.H.useHostTransitionStatus();
  }, rn.version = "19.3.0", rn;
}
var dg;
function Y1() {
  if (dg) return uu.exports;
  dg = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (l) {
        console.error(l);
      }
  }
  return s(), uu.exports = H1(), uu.exports;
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
var hg;
function Q1() {
  if (hg) return Ss;
  hg = 1;
  var s = q1(), l = Eu(), d = Y1();
  function u(e) {
    var n = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      n += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        n += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + e + "; visit " + n + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function p(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function m(e) {
    for (var n = e, a = n; a && !a.alternate; )
      n = a, (n.flags & 4098) !== 0 && (e = n.return), a = n.return;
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
  function f(e) {
    if (m(e) !== e)
      throw Error(u(188));
  }
  function b(e) {
    var n = e.alternate;
    if (!n) {
      if (n = m(e), n === null) throw Error(u(188));
      return n !== e ? null : e;
    }
    for (var a = e, t = n; ; ) {
      var i = a.return;
      if (i === null) break;
      var o = i.alternate;
      if (o === null) {
        if (t = i.return, t !== null) {
          a = t;
          continue;
        }
        break;
      }
      if (i.child === o.child) {
        for (o = i.child; o; ) {
          if (o === a) return f(i), e;
          if (o === t) return f(i), n;
          o = o.sibling;
        }
        throw Error(u(188));
      }
      if (a.return !== t.return) a = i, t = o;
      else {
        for (var c = !1, h = i.child; h; ) {
          if (h === a) {
            c = !0, a = i, t = o;
            break;
          }
          if (h === t) {
            c = !0, t = i, a = o;
            break;
          }
          h = h.sibling;
        }
        if (!c) {
          for (h = o.child; h; ) {
            if (h === a) {
              c = !0, a = o, t = i;
              break;
            }
            if (h === t) {
              c = !0, t = o, a = i;
              break;
            }
            h = h.sibling;
          }
          if (!c) throw Error(u(189));
        }
      }
      if (a.alternate !== t) throw Error(u(190));
    }
    if (a.tag !== 3) throw Error(u(188));
    return a.stateNode.current === a ? e : n;
  }
  function x(e) {
    var n = e.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return e;
    for (e = e.child; e !== null; ) {
      if (n = x(e), n !== null) return n;
      e = e.sibling;
    }
    return null;
  }
  function y(e, n, a, t, i, o) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && a(e, t, i, o) || (e.tag !== 22 || e.memoizedState === null) && (n || e.tag !== 5 && e.tag !== 27) && y(
        e.child,
        n,
        a,
        t,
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
  function O(e) {
    var n = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (n = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return n;
  }
  function $(e) {
    var n = [null, null], a = _(e);
    return a === null || ie(
      n,
      e,
      a.child,
      { foundSelf: !1 }
    ), n;
  }
  function ie(e, n, a, t) {
    for (; a !== null; ) {
      if (a === n) t.foundSelf = !0;
      else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
        if (t.foundSelf) return e[1] = a, !0;
        e[0] = a;
      } else if ((a.tag !== 22 || a.memoizedState === null) && ie(
        e,
        n,
        a.child,
        t
      ))
        return !0;
      a = a.sibling;
    }
    return !1;
  }
  function I(e) {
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
  function Me(e, n, a) {
    return e === a ? !0 : e === n ? (je = e, !0) : !1;
  }
  function Ze(e, n, a) {
    return e === a ? (ye = e, !1) : e === n ? (ye !== null && (je = e), !0) : !1;
  }
  function se(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Ne(e, n, a) {
    for (var t = 0, i = e; i; i = a(i)) t++;
    i = 0;
    for (var o = n; o; o = a(o)) i++;
    for (; 0 < t - i; ) e = a(e), t--;
    for (; 0 < i - t; ) n = a(n), i--;
    for (; t--; ) {
      if (e === n || n !== null && e === n.alternate)
        return e;
      e = a(e), n = a(n);
    }
    return null;
  }
  var M = Object.assign, L = Symbol.for("react.element"), V = Symbol.for("react.transitional.element"), pe = Symbol.for("react.portal"), de = Symbol.for("react.fragment"), Ye = Symbol.for("react.strict_mode"), cn = Symbol.for("react.profiler"), kn = Symbol.for("react.consumer"), X = Symbol.for("react.context"), H = Symbol.for("react.forward_ref"), J = Symbol.for("react.suspense"), F = Symbol.for("react.suspense_list"), ke = Symbol.for("react.memo"), me = Symbol.for("react.lazy"), Pe = Symbol.for("react.activity"), Qn = Symbol.for("react.legacy_hidden"), ca = Symbol.for("react.memo_cache_sentinel"), w = Symbol.for("react.view_transition"), S = Symbol.for("react.recoverable"), U = Symbol.iterator;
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
      case J:
        return "Suspense";
      case F:
        return "SuspenseList";
      case Pe:
        return "Activity";
      case w:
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
  var xe = Array.isArray, Z = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ee = d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ua = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, jr = [], Ut = -1;
  function In(e) {
    return { current: e };
  }
  function We(e) {
    0 > Ut || (e.current = jr[Ut], jr[Ut] = null, Ut--);
  }
  function Ee(e, n) {
    Ut++, jr[Ut] = e.current, e.current = n;
  }
  var Jn = In(null), Ri = In(null), Aa = In(null), Es = In(null);
  function Ds(e, n) {
    switch (Ee(Aa, n), Ee(Ri, e), Ee(Jn, null), n.nodeType) {
      case 9:
      case 11:
        e = (e = n.documentElement) && (e = e.namespaceURI) ? fp(e) : 0;
        break;
      default:
        if (e = n.tagName, n = n.namespaceURI)
          n = fp(n), e = pp(n, e);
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
    We(Jn), Ee(Jn, e);
  }
  function Bt() {
    We(Jn), We(Ri), We(Aa);
  }
  function zr(e) {
    var n = e.memoizedState;
    n !== null && (ji._currentValue = n.memoizedState, Ee(Es, e)), n = Jn.current;
    var a = pp(n, e.type);
    n !== a && (Ee(Ri, e), Ee(Jn, a));
  }
  function _s(e) {
    Ri.current === e && (We(Jn), We(Ri)), Es.current === e && (We(Es), ji._currentValue = ua);
  }
  var Cr, _u;
  function Ra(e) {
    if (Cr === void 0)
      try {
        throw Error();
      } catch (a) {
        var n = a.stack.trim().match(/\n( *(at )?)/);
        Cr = n && n[1] || "", _u = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Cr + e + _u;
  }
  var Ar = !1;
  function Rr(e, n) {
    if (!e || Ar) return "";
    Ar = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var t = {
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
                } catch (q) {
                  var j = q;
                }
                Reflect.construct(e, [], D);
              } else {
                try {
                  D.call();
                } catch (q) {
                  j = q;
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
              } catch (q) {
                j = q;
              }
              (D = e()) && typeof D.catch == "function" && D.catch(function() {
              });
            }
          } catch (q) {
            if (q && j && typeof q.stack == "string")
              return [q.stack, j.stack];
          }
          return [null, null];
        }
      };
      t.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var i = Object.getOwnPropertyDescriptor(
        t.DetermineComponentFrameRoot,
        "name"
      );
      i && i.configurable && Object.defineProperty(
        t.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var o = t.DetermineComponentFrameRoot(), c = o[0], h = o[1];
      if (c && h) {
        var g = c.split(`
`), C = h.split(`
`);
        for (i = t = 0; t < g.length && !g[t].includes("DetermineComponentFrameRoot"); )
          t++;
        for (; i < C.length && !C[i].includes(
          "DetermineComponentFrameRoot"
        ); )
          i++;
        if (t === g.length || i === C.length)
          for (t = g.length - 1, i = C.length - 1; 1 <= t && 0 <= i && g[t] !== C[i]; )
            i--;
        for (; 1 <= t && 0 <= i; t--, i--)
          if (g[t] !== C[i]) {
            if (t !== 1 || i !== 1)
              do
                if (t--, i--, 0 > i || g[t] !== C[i]) {
                  var T = `
` + g[t].replace(" at new ", " at ");
                  return e.displayName && T.includes("<anonymous>") && (T = T.replace("<anonymous>", e.displayName)), T;
                }
              while (1 <= t && 0 <= i);
            break;
          }
      }
    } finally {
      Ar = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? Ra(a) : "";
  }
  function L0(e, n) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Ra(e.type);
      case 16:
        return Ra("Lazy");
      case 13:
        return e.child !== n && n !== null ? Ra("Suspense Fallback") : Ra("Suspense");
      case 19:
        return Ra("SuspenseList");
      case 0:
      case 15:
        return Rr(e.type, !1);
      case 11:
        return Rr(e.type.render, !1);
      case 1:
        return Rr(e.type, !0);
      case 31:
        return Ra("Activity");
      case 30:
        return Ra("ViewTransition");
      default:
        return "";
    }
  }
  function Mu(e) {
    try {
      var n = "", a = null;
      do
        n += L0(e, a), a = e, e = e.return;
      while (e);
      return n;
    } catch (t) {
      return `
Error generating stack: ` + t.message + `
` + t.stack;
    }
  }
  var Nr = Object.prototype.hasOwnProperty, Tr = s.unstable_scheduleCallback, Er = s.unstable_cancelCallback, q0 = s.unstable_shouldYield, H0 = s.unstable_requestPaint, xn = s.unstable_now, Y0 = s.unstable_getCurrentPriorityLevel, Ou = s.unstable_ImmediatePriority, Uu = s.unstable_UserBlockingPriority, Ms = s.unstable_NormalPriority, Q0 = s.unstable_LowPriority, Bu = s.unstable_IdlePriority, K0 = s.log, G0 = s.unstable_setDisableYieldValue, Ni = null, wn = null;
  function Na(e) {
    if (typeof K0 == "function" && G0(e), wn && typeof wn.setStrictMode == "function")
      try {
        wn.setStrictMode(Ni, e);
      } catch {
      }
  }
  var Sn = Math.clz32 ? Math.clz32 : $0, V0 = Math.log, Z0 = Math.LN2;
  function $0(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (V0(e) / Z0 | 0) | 0;
  }
  var Os = 256, Us = 262144, Bs = 4194304;
  function ot(e) {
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
  function Ls(e, n, a) {
    var t = e.pendingLanes;
    if (t === 0) return 0;
    var i = 0, o = e.suspendedLanes, c = e.pingedLanes;
    e = e.warmLanes;
    var h = t & 134217727;
    return h !== 0 ? (t = h & ~o, t !== 0 ? i = ot(t) : (c &= h, c !== 0 ? i = ot(c) : a || (a = h & ~e, a !== 0 && (i = ot(a))))) : (h = t & ~o, h !== 0 ? i = ot(h) : c !== 0 ? i = ot(c) : a || (a = t & ~e, a !== 0 && (i = ot(a)))), i === 0 ? 0 : n !== 0 && n !== i && (n & o) === 0 && (o = i & -i, a = n & -n, o >= a || o === 32 && (a & 4194048) !== 0) ? n : i;
  }
  function Ti(e, n) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & n) === 0;
  }
  function Lu(e, n) {
    (n & 8) !== 0 && (n |= n & 32);
    var a = e.entangledLanes;
    if (a !== 0)
      for (e = e.entanglements, a &= n; 0 < a; ) {
        var t = 31 - Sn(a), i = 1 << t;
        n |= e[t], a &= ~i;
      }
    return n;
  }
  function P0(e, n) {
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
  function qu() {
    var e = Bs;
    return Bs <<= 1, (Bs & 62914560) === 0 && (Bs = 4194304), e;
  }
  function Dr(e) {
    for (var n = [], a = 0; 31 > a; a++) n.push(e);
    return n;
  }
  function Ei(e, n) {
    e.pendingLanes |= n, n !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function X0(e, n, a, t, i, o) {
    var c = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var h = e.entanglements, g = e.expirationTimes, C = e.hiddenUpdates;
    for (a = c & ~a; 0 < a; ) {
      var T = 31 - Sn(a), D = 1 << T;
      h[T] = 0, g[T] = -1;
      var j = C[T];
      if (j !== null)
        for (C[T] = null, T = 0; T < j.length; T++) {
          var N = j[T];
          N !== null && (N.lane &= -536870913);
        }
      a &= ~D;
    }
    t !== 0 && Hu(e, t, 0), o !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= o & ~(c & ~n));
  }
  function Hu(e, n, a) {
    e.pendingLanes |= n, e.suspendedLanes &= ~n;
    var t = 31 - Sn(n);
    e.entangledLanes |= n, e.entanglements[t] = e.entanglements[t] | 1073741824 | a & 261930;
  }
  function Yu(e, n) {
    var a = e.entangledLanes |= n;
    for (e = e.entanglements; a; ) {
      var t = 31 - Sn(a), i = 1 << t;
      i & n | e[t] & n && (e[t] |= n), a &= ~i;
    }
  }
  function Qu(e, n) {
    var a = n & -n;
    return a = (a & 42) !== 0 ? 1 : _r(a), (a & (e.suspendedLanes | n)) !== 0 ? 0 : a;
  }
  function _r(e) {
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
  function Ku() {
    var e = ee.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Jp(e.type));
  }
  function Gu(e, n) {
    var a = ee.p;
    try {
      return ee.p = e, n();
    } finally {
      ee.p = a;
    }
  }
  var da = Math.random().toString(36).slice(2), en = "__reactFiber$" + da, pn = "__reactProps$" + da, Lt = "__reactContainer$" + da, Vu = "__reactEvents$" + da, I0 = "__reactListeners$" + da, J0 = "__reactHandles$" + da, Zu = "__reactResources$" + da, Di = "__reactMarker$" + da, qs = "__reactLoad$" + da;
  function Hs(e) {
    delete e[en], delete e[pn], delete e[I0], delete e[J0];
  }
  function rt(e) {
    var n;
    if (n = e[en]) return n;
    for (var a = e.parentNode; a; ) {
      if (n = a[Lt] || a[en]) {
        if (a = n.alternate, n.child !== null || a !== null && a.child !== null)
          for (e = Ep(e); e !== null; ) {
            if (a = e[en]) return a;
            e = Ep(e);
          }
        return n;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function qt(e) {
    if (e = e[en] || e[Lt]) {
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
  function Ht(e) {
    var n = e[Zu];
    return n || (n = e[Zu] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), n;
  }
  function Xe(e) {
    e[Di] = !0;
  }
  function $u(e) {
    e[qs] = void 0;
  }
  var Pu = /* @__PURE__ */ new Set(), Xu = {};
  function lt(e, n) {
    Yt(e, n), Yt(e + "Capture", n);
  }
  function Yt(e, n) {
    for (Xu[e] = n, e = 0; e < n.length; e++)
      Pu.add(n[e]);
  }
  var F0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Iu = {}, Ju = {};
  function W0(e) {
    return Nr.call(Ju, e) ? !0 : Nr.call(Iu, e) ? !1 : F0.test(e) ? Ju[e] = !0 : (Iu[e] = !0, !1);
  }
  var be = !1;
  function Fu() {
    var e = be;
    return be = !1, e;
  }
  function Ys(e, n, a) {
    if (W0(n))
      if (a === null) e.removeAttribute(n);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(n);
            return;
          case "boolean":
            var t = n.toLowerCase().slice(0, 5);
            if (t !== "data-" && t !== "aria-") {
              e.removeAttribute(n);
              return;
            }
        }
        e.setAttribute(n, a);
      }
  }
  function Qs(e, n, a) {
    if (a === null) e.removeAttribute(n);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttribute(n, a);
    }
  }
  function ha(e, n, a, t) {
    if (t === null) e.removeAttribute(a);
    else {
      switch (typeof t) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(n, a, t);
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
  function Wu(e) {
    var n = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (n === "checkbox" || n === "radio");
  }
  function ex(e, n, a) {
    var t = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      n
    );
    if (!e.hasOwnProperty(n) && typeof t < "u" && typeof t.get == "function" && typeof t.set == "function") {
      var i = t.get, o = t.set;
      return Object.defineProperty(e, n, {
        configurable: !0,
        get: function() {
          return i.call(this);
        },
        set: function(c) {
          a = "" + c, o.call(this, c);
        }
      }), Object.defineProperty(e, n, {
        enumerable: t.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(c) {
          a = "" + c;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[n];
        }
      };
    }
  }
  function Or(e) {
    if (!e._valueTracker) {
      var n = Wu(e) ? "checked" : "value";
      e._valueTracker = ex(
        e,
        n,
        "" + e[n]
      );
    }
  }
  function ed(e) {
    if (!e) return !1;
    var n = e._valueTracker;
    if (!n) return !0;
    var a = n.getValue(), t = "";
    return e && (t = Wu(e) ? e.checked ? "true" : "false" : e.value), e = t, e !== a ? (n.setValue(e), !0) : !1;
  }
  var nx = /[\n"\\]/g;
  function Dn(e) {
    return e.replace(
      nx,
      function(n) {
        return "\\" + n.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Ur(e, n, a, t, i, o, c, h) {
    e.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? e.type = c : e.removeAttribute("type"), n != null ? c === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + jn(n)) : e.value !== "" + jn(n) && (e.value = "" + jn(n)) : c !== "submit" && c !== "reset" || e.removeAttribute("value"), n != null ? c === "number" && e.value == n ? Br(e, jn(e.value)) : Br(e, jn(n)) : a != null ? Br(e, jn(a)) : t != null && e.removeAttribute("value"), i == null && o != null && (e.defaultChecked = !!o), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.name = "" + jn(h) : e.removeAttribute("name");
  }
  function nd(e, n, a, t, i, o, c, h) {
    if (o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.type = o), n != null || a != null) {
      if (!(o !== "submit" && o !== "reset" || n != null)) {
        Or(e);
        return;
      }
      a = a != null ? "" + jn(a) : "", n = n != null ? "" + jn(n) : a, h || n === e.value || (e.value = n), e.defaultValue = n;
    }
    t = t ?? i, t = typeof t != "function" && typeof t != "symbol" && !!t, e.checked = h ? e.checked : !!t, e.defaultChecked = !!t, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.name = c), Or(e);
  }
  function Br(e, n) {
    e.defaultValue !== "" + n && (e.defaultValue = "" + n);
  }
  function Qt(e, n, a, t) {
    if (e = e.options, n) {
      n = {};
      for (var i = 0; i < a.length; i++)
        n["$" + a[i]] = !0;
      for (a = 0; a < e.length; a++)
        i = n.hasOwnProperty("$" + e[a].value), e[a].selected !== i && (e[a].selected = i), i && t && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + jn(a), n = null, i = 0; i < e.length; i++) {
        if (e[i].value === a) {
          e[i].selected = !0, t && (e[i].defaultSelected = !0);
          return;
        }
        n !== null || e[i].disabled || (n = e[i]);
      }
      n !== null && (n.selected = !0);
    }
  }
  function ad(e, n, a) {
    if (n != null && (n = "" + jn(n), n !== e.value && (e.value = n), a == null)) {
      e.defaultValue !== n && (e.defaultValue = n);
      return;
    }
    e.defaultValue = a != null ? "" + jn(a) : "";
  }
  function td(e, n, a, t) {
    if (n == null) {
      if (t != null) {
        if (a != null) throw Error(u(92));
        if (xe(t)) {
          if (1 < t.length) throw Error(u(93));
          t = t[0];
        }
        a = t;
      }
      a == null && (a = ""), n = a;
    }
    a = jn(n), e.defaultValue = a, t = e.textContent, t === a && t !== "" && t !== null && (e.value = t), Or(e);
  }
  function Kt(e, n) {
    if (n) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = n;
        return;
      }
    }
    e.textContent = n;
  }
  var ax = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function id(e, n, a) {
    var t = n.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? t ? e.setProperty(n, "") : n === "float" ? e.cssFloat = "" : e[n] = "" : t ? e.setProperty(n, a) : typeof a != "number" || a === 0 || ax.has(n) ? n === "float" ? e.cssFloat = a : e[n] = ("" + a).trim() : e[n] = a + "px";
  }
  function sd(e, n, a) {
    if (n != null && typeof n != "object")
      throw Error(u(62));
    if (e = e.style, a != null) {
      for (var t in a)
        !a.hasOwnProperty(t) || n != null && n.hasOwnProperty(t) || (t.indexOf("--") === 0 ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "", be = !0);
      for (var i in n)
        t = n[i], n.hasOwnProperty(i) && a[i] !== t && (id(e, i, t), be = !0);
    } else
      for (var o in n)
        n.hasOwnProperty(o) && id(e, o, n[o]);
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
  ]), ix = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ks(e) {
    return ix.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Fn() {
  }
  var qr = null;
  function Hr(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Gt = null, Vt = null;
  function od(e) {
    var n = qt(e);
    if (n && (e = n.stateNode)) {
      var a = e[pn] || null;
      e: switch (e = n.stateNode, n.type) {
        case "input":
          if (Ur(
            e,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), n = a.name, a.type === "radio" && n != null) {
            for (a = e; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + Dn(
                "" + n
              ) + '"][type="radio"]'
            ), n = 0; n < a.length; n++) {
              var t = a[n];
              if (t !== e && t.form === e.form) {
                var i = t[pn] || null;
                if (!i) throw Error(u(90));
                Ur(
                  t,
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
            for (n = 0; n < a.length; n++)
              t = a[n], t.form === e.form && ed(t);
          }
          break e;
        case "textarea":
          ad(e, a.value, a.defaultValue);
          break e;
        case "select":
          n = a.value, n != null && Qt(e, !!a.multiple, n, !1);
      }
    }
  }
  var Yr = !1;
  function rd(e, n, a) {
    if (Yr) return e(n, a);
    Yr = !0;
    try {
      var t = e(n);
      return t;
    } finally {
      if (Yr = !1, (Gt !== null || Vt !== null) && (Go(), Gt && (n = Gt, e = Vt, Vt = Gt = null, od(n), e)))
        for (n = 0; n < e.length; n++) od(e[n]);
    }
  }
  function Mi(e, n) {
    var a = e.stateNode;
    if (a === null) return null;
    var t = a[pn] || null;
    if (t === null) return null;
    a = t[n];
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
        (t = !t.disabled) || (e = e.type, t = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !t;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function")
      throw Error(
        u(231, n, typeof a)
      );
    return a;
  }
  var fa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Qr = !1;
  if (fa)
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
  var Ta = null, Kr = null, Gs = null;
  function ld() {
    if (Gs) return Gs;
    var e, n = Kr, a = n.length, t, i = "value" in Ta ? Ta.value : Ta.textContent, o = i.length;
    for (e = 0; e < a && n[e] === i[e]; e++) ;
    var c = a - e;
    for (t = 1; t <= c && n[a - t] === i[o - t]; t++) ;
    return Gs = i.slice(e, 1 < t ? 1 - t : void 0);
  }
  function Vs(e) {
    var n = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && n === 13 && (e = 13)) : e = n, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Zs() {
    return !0;
  }
  function cd() {
    return !1;
  }
  function un(e) {
    function n(a, t, i, o, c) {
      this._reactName = a, this._targetInst = i, this.type = t, this.nativeEvent = o, this.target = c, this.currentTarget = null;
      for (var h in e)
        e.hasOwnProperty(h) && (a = e[h], this[h] = a ? a(o) : o[h]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Zs : cd, this.isPropagationStopped = cd, this;
    }
    return M(n.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Zs);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Zs);
      },
      persist: function() {
      },
      isPersistent: Zs
    }), n;
  }
  var Ea = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, $s = un(Ea), Ui = M({}, Ea, { view: 0, detail: 0 }), sx = un(Ui), Gr, Vr, Bi, Ps = M({}, Ui, {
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
      return "movementX" in e ? e.movementX : (e !== Bi && (Bi && e.type === "mousemove" ? (Gr = e.screenX - Bi.screenX, Vr = e.screenY - Bi.screenY) : Vr = Gr = 0, Bi = e), Gr);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Vr;
    }
  }), ud = un(Ps), ox = M({}, Ps, { dataTransfer: 0 }), rx = un(ox), lx = M({}, Ui, { relatedTarget: 0 }), Zr = un(lx), cx = M({}, Ea, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ux = un(cx), dx = M({}, Ea, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), hx = un(dx), fx = M({}, Ea, { data: 0 }), dd = un(fx), px = {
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
  }, gx = {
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
  }, mx = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function vx(e) {
    var n = this.nativeEvent;
    return n.getModifierState ? n.getModifierState(e) : (e = mx[e]) ? !!n[e] : !1;
  }
  function $r() {
    return vx;
  }
  var yx = M({}, Ui, {
    key: function(e) {
      if (e.key) {
        var n = px[e.key] || e.key;
        if (n !== "Unidentified") return n;
      }
      return e.type === "keypress" ? (e = Vs(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? gx[e.keyCode] || "Unidentified" : "";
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
      return e.type === "keypress" ? Vs(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Vs(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), bx = un(yx), kx = M({}, Ps, {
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
  }), hd = un(kx), xx = M({}, Ea, { submitter: 0 }), wx = un(xx), Sx = M({}, Ui, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: $r
  }), jx = un(Sx), zx = M({}, Ea, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Cx = un(zx), Ax = M({}, Ps, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Rx = un(Ax), Nx = M({}, Ea, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Tx = un(Nx), Ex = [9, 13, 27, 32], Pr = fa && "CompositionEvent" in window, Li = null;
  fa && "documentMode" in document && (Li = document.documentMode);
  var Dx = fa && "TextEvent" in window && !Li, fd = fa && (!Pr || Li && 8 < Li && 11 >= Li), pd = " ", gd = !1;
  function md(e, n) {
    switch (e) {
      case "keyup":
        return Ex.indexOf(n.keyCode) !== -1;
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
  function vd(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Zt = !1;
  function _x(e, n) {
    switch (e) {
      case "compositionend":
        return vd(n);
      case "keypress":
        return n.which !== 32 ? null : (gd = !0, pd);
      case "textInput":
        return e = n.data, e === pd && gd ? null : e;
      default:
        return null;
    }
  }
  function Mx(e, n) {
    if (Zt)
      return e === "compositionend" || !Pr && md(e, n) ? (e = ld(), Gs = Kr = Ta = null, Zt = !1, e) : null;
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
        return fd && n.locale !== "ko" ? null : n.data;
      default:
        return null;
    }
  }
  var Ox = {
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
  function yd(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n === "input" ? !!Ox[e.type] : n === "textarea";
  }
  function bd(e, n, a, t) {
    Gt ? Vt ? Vt.push(t) : Vt = [t] : Gt = t, n = Io(n, "onChange"), 0 < n.length && (a = new $s(
      "onChange",
      "change",
      null,
      a,
      t
    ), e.push({ event: a, listeners: n }));
  }
  var qi = null, Hi = null;
  function Ux(e) {
    rp(e, 0);
  }
  function Xs(e) {
    var n = _i(e);
    if (ed(n)) return e;
  }
  function kd(e, n) {
    if (e === "change") return n;
  }
  var xd = !1;
  if (fa) {
    var Xr;
    if (fa) {
      var Ir = "oninput" in document;
      if (!Ir) {
        var wd = document.createElement("div");
        wd.setAttribute("oninput", "return;"), Ir = typeof wd.oninput == "function";
      }
      Xr = Ir;
    } else Xr = !1;
    xd = Xr && (!document.documentMode || 9 < document.documentMode);
  }
  function Sd() {
    qi && (qi.detachEvent("onpropertychange", jd), Hi = qi = null);
  }
  function jd(e) {
    if (e.propertyName === "value" && Xs(Hi)) {
      var n = [];
      bd(
        n,
        Hi,
        e,
        Hr(e)
      ), rd(Ux, n);
    }
  }
  function Bx(e, n, a) {
    e === "focusin" ? (Sd(), qi = n, Hi = a, qi.attachEvent("onpropertychange", jd)) : e === "focusout" && Sd();
  }
  function Lx(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Xs(Hi);
  }
  function qx(e, n) {
    if (e === "click") return Xs(n);
  }
  function Hx(e, n) {
    if (e === "input" || e === "change")
      return Xs(n);
  }
  function Yx(e, n) {
    return e === n && (e !== 0 || 1 / e === 1 / n) || e !== e && n !== n;
  }
  var zn = typeof Object.is == "function" ? Object.is : Yx;
  function Yi(e, n) {
    if (zn(e, n)) return !0;
    if (typeof e != "object" || e === null || typeof n != "object" || n === null)
      return !1;
    var a = Object.keys(e), t = Object.keys(n);
    if (a.length !== t.length) return !1;
    for (t = 0; t < a.length; t++) {
      var i = a[t];
      if (!Nr.call(n, i) || !zn(e[i], n[i]))
        return !1;
    }
    return !0;
  }
  function Jr(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function zd(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Cd(e, n) {
    var a = zd(e);
    e = 0;
    for (var t; a; ) {
      if (a.nodeType === 3) {
        if (t = e + a.textContent.length, e <= n && t >= n)
          return { node: a, offset: n - e };
        e = t;
      }
      e: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = zd(a);
    }
  }
  function Ad(e, n) {
    return e && n ? e === n ? !0 : e && e.nodeType === 3 ? !1 : n && n.nodeType === 3 ? Ad(e, n.parentNode) : "contains" in e ? e.contains(n) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(n) & 16) : !1 : !1;
  }
  function Rd(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var n = Jr(e.document); n instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof n.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = n.contentWindow;
      else break;
      n = Jr(e.document);
    }
    return n;
  }
  function Fr(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n && (n === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || n === "textarea" || e.contentEditable === "true");
  }
  var Qx = fa && "documentMode" in document && 11 >= document.documentMode, $t = null, Wr = null, Qi = null, el = !1;
  function Nd(e, n, a) {
    var t = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    el || $t == null || $t !== Jr(t) || (t = $t, "selectionStart" in t && Fr(t) ? t = { start: t.selectionStart, end: t.selectionEnd } : (t = (t.ownerDocument && t.ownerDocument.defaultView || window).getSelection(), t = {
      anchorNode: t.anchorNode,
      anchorOffset: t.anchorOffset,
      focusNode: t.focusNode,
      focusOffset: t.focusOffset
    }), Qi && Yi(Qi, t) || (Qi = t, t = Io(Wr, "onSelect"), 0 < t.length && (n = new $s(
      "onSelect",
      "select",
      null,
      n,
      a
    ), e.push({ event: n, listeners: t }), n.target = $t)));
  }
  function ct(e, n) {
    var a = {};
    return a[e.toLowerCase()] = n.toLowerCase(), a["Webkit" + e] = "webkit" + n, a["Moz" + e] = "moz" + n, a;
  }
  var Pt = {
    animationend: ct("Animation", "AnimationEnd"),
    animationiteration: ct("Animation", "AnimationIteration"),
    animationstart: ct("Animation", "AnimationStart"),
    transitionrun: ct("Transition", "TransitionRun"),
    transitionstart: ct("Transition", "TransitionStart"),
    transitioncancel: ct("Transition", "TransitionCancel"),
    transitionend: ct("Transition", "TransitionEnd")
  }, nl = {}, Td = {};
  fa && (Td = document.createElement("div").style, "AnimationEvent" in window || (delete Pt.animationend.animation, delete Pt.animationiteration.animation, delete Pt.animationstart.animation), "TransitionEvent" in window || delete Pt.transitionend.transition);
  function ut(e) {
    if (nl[e]) return nl[e];
    if (!Pt[e]) return e;
    var n = Pt[e], a;
    for (a in n)
      if (n.hasOwnProperty(a) && a in Td)
        return nl[e] = n[a];
    return e;
  }
  var Ed = ut("animationend"), Dd = ut("animationiteration"), _d = ut("animationstart"), Kx = ut("transitionrun"), Gx = ut("transitionstart"), Vx = ut("transitioncancel"), Md = ut("transitionend"), Od = /* @__PURE__ */ new Map(), al = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  al.push("scrollEnd");
  function Kn(e, n) {
    Od.set(e, n), lt(n, [e]);
  }
  var Zx = 0;
  function pa(e, n) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (n.autoName !== null) return n.autoName;
    e = $n.identifierPrefix;
    var a = Zx++;
    return e = "_" + e + "t_" + a.toString(32) + "_", n.autoName = e;
  }
  function Ud(e) {
    if (e == null || typeof e == "string")
      return e;
    var n = null, a = pi;
    if (a !== null)
      for (var t = 0; t < a.length; t++) {
        var i = e[a[t]];
        if (i != null) {
          if (i === "none") return "none";
          n = n == null ? i : n + (" " + i);
        }
      }
    return n ?? e.default;
  }
  function ga(e, n) {
    return e = Ud(e), n = Ud(n), n == null ? e === "auto" ? null : e : n === "auto" ? null : n;
  }
  var Is = typeof reportError == "function" ? reportError : function(e) {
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
  }, _n = [], Xt = 0, tl = 0;
  function Js() {
    for (var e = Xt, n = tl = Xt = 0; n < e; ) {
      var a = _n[n];
      _n[n++] = null;
      var t = _n[n];
      _n[n++] = null;
      var i = _n[n];
      _n[n++] = null;
      var o = _n[n];
      if (_n[n++] = null, t !== null && i !== null) {
        var c = t.pending;
        c === null ? i.next = i : (i.next = c.next, c.next = i), t.pending = i;
      }
      o !== 0 && Bd(a, i, o);
    }
  }
  function Fs(e, n, a, t) {
    _n[Xt++] = e, _n[Xt++] = n, _n[Xt++] = a, _n[Xt++] = t, tl |= t, e.lanes |= t, e = e.alternate, e !== null && (e.lanes |= t);
  }
  function il(e, n, a, t) {
    return Fs(e, n, a, t), Ws(e);
  }
  function dt(e, n) {
    return Fs(e, null, null, n), Ws(e);
  }
  function Bd(e, n, a) {
    e.lanes |= a;
    var t = e.alternate;
    t !== null && (t.lanes |= a);
    for (var i = !1, o = e.return; o !== null; )
      o.childLanes |= a, t = o.alternate, t !== null && (t.childLanes |= a), o.tag === 22 && (e = o.stateNode, e === null || e._visibility & 1 || (i = !0)), e = o, o = o.return;
    return e.tag === 3 ? (o = e.stateNode, i && n !== null && (i = 31 - Sn(a), e = o.hiddenUpdates, t = e[i], t === null ? e[i] = [n] : t.push(n), n.lane = a | 536870912), o) : null;
  }
  function Ws(e) {
    if (50 < us)
      throw us = 0, Ko = null, Error(u(185));
    for (var n = e.return; n !== null; )
      e = n, n = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var It = {};
  function $x(e, n, a, t) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = n, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = t, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function gn(e, n, a, t) {
    return new $x(e, n, a, t);
  }
  function sl(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function ma(e, n) {
    var a = e.alternate;
    return a === null ? (a = gn(
      e.tag,
      n,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = n, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 1206910976, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, n = e.dependencies, a.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function Ld(e, n) {
    e.flags &= 1206910978;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = n, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, n = a.dependencies, e.dependencies = n === null ? null : {
      lanes: n.lanes,
      firstContext: n.firstContext
    }), e;
  }
  function eo(e, n, a, t, i, o) {
    var c = 0;
    if (t = e, typeof t == "function") sl(t) && (c = 1);
    else if (typeof t == "string")
      c = x1(
        e,
        a,
        Jn.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (t) {
        case Pe:
          return e = gn(31, a, n, i), e.elementType = Pe, e.lanes = o, e;
        case de:
          return ht(a.children, i, o, n);
        case Ye:
          c = 8, i |= 24;
          break;
        case cn:
          return e = gn(12, a, n, i | 2), e.elementType = cn, e.lanes = o, e;
        case J:
          return e = gn(13, a, n, i), e.elementType = J, e.lanes = o, e;
        case F:
          return e = gn(19, a, n, i), e.elementType = F, e.lanes = o, e;
        case Qn:
        case w:
          return e = i | 32, e = gn(30, a, n, e), e.elementType = w, e.lanes = o, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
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
                c = 16, t = null;
                break e;
            }
          c = 29, a = Error(
            u(130, e === null ? "null" : typeof e, "")
          ), t = null;
      }
    return n = gn(c, a, n, i), n.elementType = e, n.type = t, n.lanes = o, n;
  }
  function ht(e, n, a, t) {
    return e = gn(7, e, t, n), e.lanes = a, e;
  }
  function ol(e, n, a) {
    return e = gn(6, e, null, n), e.lanes = a, e;
  }
  function qd(e) {
    var n = gn(18, null, null, 0);
    return n.stateNode = e, n;
  }
  function rl(e, n, a) {
    return n = gn(
      4,
      e.children !== null ? e.children : [],
      e.key,
      n
    ), n.lanes = a, n.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, n;
  }
  var Hd = /* @__PURE__ */ new WeakMap();
  function Mn(e, n) {
    if (typeof e == "object" && e !== null) {
      var a = Hd.get(e);
      return a !== void 0 ? a : (n = {
        value: e,
        source: n,
        stack: Mu(n)
      }, Hd.set(e, n), n);
    }
    return {
      value: e,
      source: n,
      stack: Mu(n)
    };
  }
  var Jt = [], Ft = 0, no = null, Ki = 0, On = [], Un = 0, Da = null, Wn = 1, ea = "";
  function va(e, n) {
    Jt[Ft++] = Ki, Jt[Ft++] = no, no = e, Ki = n;
  }
  function Yd(e, n, a) {
    On[Un++] = Wn, On[Un++] = ea, On[Un++] = Da, Da = e;
    var t = Wn;
    e = ea;
    var i = 32 - Sn(t) - 1;
    t &= ~(1 << i), a += 1;
    var o = 32 - Sn(n) + i;
    if (30 < o) {
      var c = i - i % 5;
      o = (t & (1 << c) - 1).toString(32), t >>= c, i -= c, Wn = 1 << 32 - Sn(n) + i | a << i | t, ea = o + e;
    } else
      Wn = 1 << o | a << i | t, ea = e;
  }
  function ao(e) {
    e.return !== null && (va(e, 1), Yd(e, 1, 0));
  }
  function ll(e) {
    for (; e === no; )
      no = Jt[--Ft], Jt[Ft] = null, Ki = Jt[--Ft], Jt[Ft] = null;
    for (; e === Da; )
      Da = On[--Un], On[Un] = null, ea = On[--Un], On[Un] = null, Wn = On[--Un], On[Un] = null;
  }
  function Qd(e, n) {
    On[Un++] = Wn, On[Un++] = ea, On[Un++] = Da, Wn = n.id, ea = n.overflow, Da = e;
  }
  var Ie = null, De = null, oe = !1, _a = null, Bn = !1, cl = Error(u(519));
  function Ma(e) {
    var n = Error(
      u(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Gi(Mn(n, e)), cl;
  }
  function Kd(e) {
    var n = e.stateNode, a = e.type, t = e.memoizedProps;
    switch (n[en] = e, n[pn] = t, a) {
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
        for (a = 0; a < hs.length; a++)
          ce(hs[a], n);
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
        ce("invalid", n), nd(
          n,
          t.value,
          t.defaultValue,
          t.checked,
          t.defaultChecked,
          t.type,
          t.name,
          !0
        );
        break;
      case "select":
        ce("invalid", n);
        break;
      case "textarea":
        ce("invalid", n), td(n, t.value, t.defaultValue, t.children);
    }
    a = t.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || n.textContent === "" + a || t.suppressHydrationWarning === !0 || dp(n.textContent, a) ? (t.popover != null && (ce("beforetoggle", n), ce("toggle", n)), t.onScroll != null && ce("scroll", n), t.onScrollEnd != null && ce("scrollend", n), t.onClick != null && (n.onclick = Fn), n = !0) : n = !1, n || Ma(e, !0);
  }
  function to(e) {
    for (Ie = e.return; Ie; )
      switch (Ie.tag) {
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
          Ie = Ie.return;
      }
  }
  function Wt(e) {
    if (e !== Ie) return !1;
    if (!oe) return to(e), oe = !0, !1;
    var n = e.tag, a;
    if ((a = n !== 3 && n !== 27) && ((a = n === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || qc(e.type, e.memoizedProps)), a = !a), a && De && Ma(e), to(e), n === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      De = Tp(e);
    } else if (n === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      De = Tp(e);
    } else
      n === 27 ? (n = De, Ia(e.type) ? (e = Pc, Pc = null, De = e) : De = n) : De = Ie ? qn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ft() {
    De = Ie = null, oe = !1;
  }
  function ul() {
    var e = _a;
    return e !== null && (yn === null ? yn = e : yn.push.apply(
      yn,
      e
    ), _a = null), e;
  }
  function Gi(e) {
    _a === null ? _a = [e] : _a.push(e);
  }
  var dl = In(null), pt = null, ya = null;
  function Oa(e, n, a) {
    Ee(dl, n._currentValue), n._currentValue = a;
  }
  function ba(e) {
    e._currentValue = dl.current, We(dl);
  }
  function io(e, n, a) {
    for (; e !== null; ) {
      var t = e.alternate;
      if ((e.childLanes & n) !== n ? (e.childLanes |= n, t !== null && (t.childLanes |= n)) : t !== null && (t.childLanes & n) !== n && (t.childLanes |= n), e === a) break;
      e = e.return;
    }
  }
  function hl(e, n, a, t) {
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
              o.lanes |= a, h = o.alternate, h !== null && (h.lanes |= a), io(
                o.return,
                a,
                e
              ), t || (c = null);
              break e;
            }
          o = h.next;
        }
      } else if (i.tag === 18) {
        if (c = i.return, c === null) throw Error(u(341));
        c.lanes |= a, o = c.alternate, o !== null && (o.lanes |= a), io(c, a, e), c = null;
      } else
        i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= a, c = i.alternate, c !== null && (c.lanes |= a), io(
          i.return,
          a,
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
  function gt(e, n, a, t) {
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
          zn(i.pendingProps.value, c.value) || (e !== null ? e.push(h) : e = [h]);
        }
      } else if (i === Es.current) {
        if (c = i.alternate, c === null) throw Error(u(387));
        c.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push(ji) : e = [ji]);
      }
      i = i.return;
    }
    return e !== null && hl(
      n,
      e,
      a,
      t
    ), n.flags |= 262144, e !== null;
  }
  function so(e) {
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
  function mt(e) {
    pt = e, ya = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function nn(e) {
    return Gd(pt, e);
  }
  function oo(e, n) {
    return pt === null && mt(e), Gd(e, n);
  }
  function Gd(e, n) {
    var a = n._currentValue;
    if (n = { context: n, memoizedValue: a, next: null }, ya === null) {
      if (e === null) throw Error(u(308));
      ya = n, e.dependencies = { lanes: 0, firstContext: n }, e.flags |= 524288;
    } else ya = ya.next = n;
    return a;
  }
  var Px = typeof AbortController < "u" ? AbortController : function() {
    var e = [], n = this.signal = {
      aborted: !1,
      addEventListener: function(a, t) {
        e.push(t);
      }
    };
    this.abort = function() {
      n.aborted = !0, e.forEach(function(a) {
        return a();
      });
    };
  }, Xx = s.unstable_scheduleCallback, Ix = s.unstable_NormalPriority, Qe = {
    $$typeof: X,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function fl() {
    return {
      controller: new Px(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Vi(e) {
    e.refCount--, e.refCount === 0 && Xx(Ix, function() {
      e.controller.abort();
    });
  }
  function Vd(e, n) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var a = e.transitionTypes;
      for (a === null && (a = e.transitionTypes = []), e = 0; e < n.length; e++) {
        var t = n[e];
        a.indexOf(t) === -1 && a.push(t);
      }
    }
  }
  var Zi = null;
  function Jx(e) {
    var n = e.transitionTypes;
    return e.transitionTypes = null, n;
  }
  var $i = null, pl = 0, vt = 0, ei = null;
  function Fx(e, n) {
    if ($i === null) {
      var a = $i = [];
      pl = 0, vt = Tc(), ei = {
        status: "pending",
        value: void 0,
        then: function(t) {
          a.push(t);
        }
      };
    }
    return pl++, n.then(Zd, Zd), n;
  }
  function Zd() {
    if (--pl === 0 && (Zi = null, $i !== null)) {
      ei !== null && (ei.status = "fulfilled");
      var e = $i;
      $i = null, vt = 0, ei = null;
      for (var n = 0; n < e.length; n++) (0, e[n])();
    }
  }
  function Wx(e, n) {
    var a = [], t = {
      status: "pending",
      value: null,
      reason: null,
      then: function(i) {
        a.push(i);
      }
    };
    return e.then(
      function() {
        t.status = "fulfilled", t.value = n;
        for (var i = 0; i < a.length; i++) (0, a[i])(n);
      },
      function(i) {
        for (t.status = "rejected", t.reason = i, i = 0; i < a.length; i++)
          (0, a[i])(void 0);
      }
    ), t;
  }
  var $d = Z.S;
  Z.S = function(e, n) {
    if (Hf = xn(), typeof n == "object" && n !== null && typeof n.then == "function" && Fx(e, n), Zi !== null)
      for (var a = yi; a !== null; )
        Vd(a, Zi), a = a.next;
    if (a = e.types, a !== null) {
      for (var t = yi; t !== null; )
        Vd(t, a), t = t.next;
      if (vt !== 0) {
        t = Zi, t === null && (t = Zi = []);
        for (var i = 0; i < a.length; i++) {
          var o = a[i];
          t.indexOf(o) === -1 && t.push(o);
        }
      }
    }
    $d !== null && $d(e, n);
  };
  var yt = In(null);
  function gl() {
    var e = yt.current;
    return e !== null ? e : Te.pooledCache;
  }
  function ro(e, n) {
    n === null ? Ee(yt, yt.current) : Ee(yt, n.pool);
  }
  function Pd() {
    var e = gl();
    return e === null ? null : { parent: Qe._currentValue, pool: e };
  }
  var ni = Error(u(460)), ml = Error(u(474)), lo = Error(u(542)), co = { then: function() {
  } };
  function Xd(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Id(e, n, a) {
    switch (a = e[a], a === void 0 ? e.push(n) : a !== n && (n.then(Fn, Fn), n = a), n.status) {
      case "fulfilled":
        return n.value;
      case "rejected":
        throw e = n.reason, Fd(e), e === void 0 && !("reason" in n) ? Error(u(600)) : e;
      default:
        if (typeof n.status == "string") n.then(Fn, Fn);
        else {
          if (e = Te, e !== null && 100 < e.shellSuspendCounter)
            throw Error(u(482));
          e = n, e.status = "pending", e.then(
            function(t) {
              if (n.status === "pending") {
                var i = n;
                i.status = "fulfilled", i.value = t;
              }
            },
            function(t) {
              if (n.status === "pending") {
                var i = n;
                i.status = "rejected", i.reason = t;
              }
            }
          );
        }
        switch (n.status) {
          case "fulfilled":
            return n.value;
          case "rejected":
            throw e = n.reason, Fd(e), e;
        }
        throw kt = n, ni;
    }
  }
  function bt(e) {
    try {
      var n = e._init;
      return n(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (kt = a, ni) : a;
    }
  }
  var kt = null;
  function Jd() {
    if (kt === null) throw Error(u(459));
    var e = kt;
    return kt = null, e;
  }
  function Fd(e) {
    if (e === ni || e === lo)
      throw Error(u(483));
  }
  var ai = null, Pi = 0;
  function uo(e) {
    var n = Pi;
    return Pi += 1, ai === null && (ai = []), Id(ai, e, n);
  }
  function Ua(e, n) {
    n = n.props.ref, e.ref = n !== void 0 ? n : null;
  }
  function ho(e, n) {
    throw n.$$typeof === L ? Error(u(525)) : (e = Object.prototype.toString.call(n), Error(
      u(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : e
      )
    ));
  }
  function Wd(e) {
    function n(z, k) {
      if (e) {
        var R = z.deletions;
        R === null ? (z.deletions = [k], z.flags |= 16) : R.push(k);
      }
    }
    function a(z, k) {
      if (!e) return null;
      for (; k !== null; )
        n(z, k), k = k.sibling;
      return null;
    }
    function t(z) {
      for (var k = /* @__PURE__ */ new Map(); z !== null; )
        z.key === null ? k.set(z.index, z) : k.set(z.key, z), z = z.sibling;
      return k;
    }
    function i(z, k) {
      return z = ma(z, k), z.index = 0, z.sibling = null, z;
    }
    function o(z, k, R) {
      return z.index = R, e ? (R = z.alternate, R !== null ? (R = R.index, R < k ? (z.flags |= 2, k) : R) : (z.flags |= 134217730, k)) : (z.flags |= 1048576, k);
    }
    function c(z) {
      return e && z.alternate === null && (z.flags |= 134217730), z;
    }
    function h(z, k, R, E) {
      return k === null || k.tag !== 6 ? (k = ol(R, z.mode, E), k.return = z, k) : (k = i(k, R), k.return = z, k);
    }
    function g(z, k, R, E) {
      var Q = R.type;
      return Q === de ? (z = T(
        z,
        k,
        R.props.children,
        E,
        R.key
      ), Ua(z, R), z) : k !== null && (k.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === me && bt(Q) === k.type) ? (k = i(k, R.props), Ua(k, R), k.return = z, k) : (k = eo(
        R.type,
        R.key,
        R.props,
        null,
        z.mode,
        E
      ), Ua(k, R), k.return = z, k);
    }
    function C(z, k, R, E) {
      return k === null || k.tag !== 4 || k.stateNode.containerInfo !== R.containerInfo || k.stateNode.implementation !== R.implementation ? (k = rl(R, z.mode, E), k.return = z, k) : (k = i(k, R.children || []), k.return = z, k);
    }
    function T(z, k, R, E, Q) {
      return k === null || k.tag !== 7 ? (k = ht(
        R,
        z.mode,
        E,
        Q
      ), k.return = z, k) : (k = i(k, R), k.return = z, k);
    }
    function D(z, k, R) {
      if (typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint")
        return k = ol(
          "" + k,
          z.mode,
          R
        ), k.return = z, k;
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case V:
            return R = eo(
              k.type,
              k.key,
              k.props,
              null,
              z.mode,
              R
            ), Ua(R, k), R.return = z, R;
          case pe:
            return k = rl(
              k,
              z.mode,
              R
            ), k.return = z, k;
          case me:
            return k = bt(k), D(z, k, R);
        }
        if (xe(k) || Y(k))
          return k = ht(
            k,
            z.mode,
            R,
            null
          ), k.return = z, k;
        if (typeof k.then == "function")
          return D(z, uo(k), R);
        if (k.$$typeof === X)
          return D(
            z,
            oo(z, k),
            R
          );
        ho(z, k);
      }
      return null;
    }
    function j(z, k, R, E) {
      var Q = k !== null ? k.key : null;
      if (typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint")
        return Q !== null ? null : h(z, k, "" + R, E);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case V:
            return R.key === Q ? g(z, k, R, E) : null;
          case pe:
            return R.key === Q ? C(z, k, R, E) : null;
          case me:
            return R = bt(R), j(z, k, R, E);
        }
        if (xe(R) || Y(R))
          return Q !== null ? null : T(z, k, R, E, null);
        if (typeof R.then == "function")
          return j(
            z,
            k,
            uo(R),
            E
          );
        if (R.$$typeof === X)
          return j(
            z,
            k,
            oo(z, R),
            E
          );
        ho(z, R);
      }
      return null;
    }
    function N(z, k, R, E, Q) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return z = z.get(R) || null, h(k, z, "" + E, Q);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case V:
            return z = z.get(
              E.key === null ? R : E.key
            ) || null, g(k, z, E, Q);
          case pe:
            return z = z.get(
              E.key === null ? R : E.key
            ) || null, C(k, z, E, Q);
          case me:
            return E = bt(E), N(
              z,
              k,
              R,
              E,
              Q
            );
        }
        if (xe(E) || Y(E))
          return z = z.get(R) || null, T(k, z, E, Q, null);
        if (typeof E.then == "function")
          return N(
            z,
            k,
            R,
            uo(E),
            Q
          );
        if (E.$$typeof === X)
          return N(
            z,
            k,
            R,
            oo(k, E),
            Q
          );
        ho(k, E);
      }
      return null;
    }
    function q(z, k, R, E) {
      for (var Q = null, fe = null, P = k, W = k = 0, Ve = null; P !== null && W < R.length; W++) {
        P.index > W ? (Ve = P, P = null) : Ve = P.sibling;
        var ge = j(
          z,
          P,
          R[W],
          E
        );
        if (ge === null) {
          P === null && (P = Ve);
          break;
        }
        e && P && ge.alternate === null && n(z, P), k = o(ge, k, W), fe === null ? Q = ge : fe.sibling = ge, fe = ge, P = Ve;
      }
      if (W === R.length)
        return a(z, P), oe && va(z, W), Q;
      if (P === null) {
        for (; W < R.length; W++)
          P = D(z, R[W], E), P !== null && (k = o(
            P,
            k,
            W
          ), fe === null ? Q = P : fe.sibling = P, fe = P);
        return oe && va(z, W), Q;
      }
      for (P = t(P); W < R.length; W++)
        Ve = N(
          P,
          z,
          W,
          R[W],
          E
        ), Ve !== null && (e && (ge = Ve.alternate, ge !== null && P.delete(ge.key === null ? W : ge.key)), k = o(
          Ve,
          k,
          W
        ), fe === null ? Q = Ve : fe.sibling = Ve, fe = Ve);
      return e && P.forEach(function(nt) {
        return n(z, nt);
      }), oe && va(z, W), Q;
    }
    function G(z, k, R, E) {
      if (R == null) throw Error(u(151));
      for (var Q = null, fe = null, P = k, W = k = 0, Ve = null, ge = R.next(); P !== null && !ge.done; W++, ge = R.next()) {
        P.index > W ? (Ve = P, P = null) : Ve = P.sibling;
        var nt = j(z, P, ge.value, E);
        if (nt === null) {
          P === null && (P = Ve);
          break;
        }
        e && P && nt.alternate === null && n(z, P), k = o(nt, k, W), fe === null ? Q = nt : fe.sibling = nt, fe = nt, P = Ve;
      }
      if (ge.done)
        return a(z, P), oe && va(z, W), Q;
      if (P === null) {
        for (; !ge.done; W++, ge = R.next())
          ge = D(z, ge.value, E), ge !== null && (k = o(ge, k, W), fe === null ? Q = ge : fe.sibling = ge, fe = ge);
        return oe && va(z, W), Q;
      }
      for (P = t(P); !ge.done; W++, ge = R.next())
        ge = N(P, z, W, ge.value, E), ge !== null && (e && (Ve = ge.alternate, Ve !== null && P.delete(
          Ve.key === null ? W : Ve.key
        )), k = o(ge, k, W), fe === null ? Q = ge : fe.sibling = ge, fe = ge);
      return e && P.forEach(function(_1) {
        return n(z, _1);
      }), oe && va(z, W), Q;
    }
    function te(z, k, R, E) {
      if (typeof R == "object" && R !== null && R.type === de && R.key === null && R.props.ref === void 0 && (R = R.props.children), typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case V:
            e: {
              for (var Q = R.key; k !== null; ) {
                if (k.key === Q) {
                  if (Q = R.type, Q === de) {
                    if (k.tag === 7) {
                      a(
                        z,
                        k.sibling
                      ), E = i(
                        k,
                        R.props.children
                      ), Ua(E, R), E.return = z, z = E;
                      break e;
                    }
                  } else if (k.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === me && bt(Q) === k.type) {
                    a(
                      z,
                      k.sibling
                    ), E = i(k, R.props), Ua(E, R), E.return = z, z = E;
                    break e;
                  }
                  a(z, k);
                  break;
                } else n(z, k);
                k = k.sibling;
              }
              R.type === de ? (E = ht(
                R.props.children,
                z.mode,
                E,
                R.key
              ), Ua(E, R), E.return = z, z = E) : (E = eo(
                R.type,
                R.key,
                R.props,
                null,
                z.mode,
                E
              ), Ua(E, R), E.return = z, z = E);
            }
            return c(z);
          case pe:
            e: {
              for (Q = R.key; k !== null; ) {
                if (k.key === Q)
                  if (k.tag === 4 && k.stateNode.containerInfo === R.containerInfo && k.stateNode.implementation === R.implementation) {
                    a(
                      z,
                      k.sibling
                    ), E = i(k, R.children || []), E.return = z, z = E;
                    break e;
                  } else {
                    a(z, k);
                    break;
                  }
                else n(z, k);
                k = k.sibling;
              }
              E = rl(R, z.mode, E), E.return = z, z = E;
            }
            return c(z);
          case me:
            return R = bt(R), te(
              z,
              k,
              R,
              E
            );
        }
        if (xe(R))
          return q(
            z,
            k,
            R,
            E
          );
        if (Y(R)) {
          if (Q = Y(R), typeof Q != "function") throw Error(u(150));
          return R = Q.call(R), G(
            z,
            k,
            R,
            E
          );
        }
        if (typeof R.then == "function")
          return te(
            z,
            k,
            uo(R),
            E
          );
        if (R.$$typeof === X)
          return te(
            z,
            k,
            oo(z, R),
            E
          );
        ho(z, R);
      }
      return typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint" ? (R = "" + R, k !== null && k.tag === 6 ? (a(z, k.sibling), E = i(k, R), E.return = z, z = E) : (a(z, k), E = ol(R, z.mode, E), E.return = z, z = E), c(z)) : a(z, k);
    }
    return function(z, k, R, E) {
      try {
        Pi = 0;
        var Q = te(
          z,
          k,
          R,
          E
        );
        return ai = null, Q;
      } catch (P) {
        if (P === ni || P === lo) throw P;
        var fe = gn(29, P, null, z.mode);
        return fe.lanes = E, fe.return = z, fe;
      } finally {
      }
    };
  }
  var xt = Wd(!0), eh = Wd(!1), Ba = !1;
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
  function La(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function qa(e, n, a) {
    var t = e.updateQueue;
    if (t === null) return null;
    if (t = t.shared, (we & 2) !== 0) {
      var i = t.pending;
      return i === null ? n.next = n : (n.next = i.next, i.next = n), t.pending = n, n = Ws(e), Bd(e, null, a), n;
    }
    return Fs(e, t, n, a), Ws(e);
  }
  function Xi(e, n, a) {
    if (n = n.updateQueue, n !== null && (n = n.shared, (a & 4194048) !== 0)) {
      var t = n.lanes;
      t &= e.pendingLanes, a |= t, n.lanes = a, Yu(e, a);
    }
  }
  function bl(e, n) {
    var a = e.updateQueue, t = e.alternate;
    if (t !== null && (t = t.updateQueue, a === t)) {
      var i = null, o = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var c = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          o === null ? i = o = c : o = o.next = c, a = a.next;
        } while (a !== null);
        o === null ? i = o = n : o = o.next = n;
      } else i = o = n;
      a = {
        baseState: t.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: o,
        shared: t.shared,
        callbacks: t.callbacks
      }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = n : e.next = n, a.lastBaseUpdate = n;
  }
  var kl = !1;
  function Ii() {
    if (kl) {
      var e = ei;
      if (e !== null) throw e;
    }
  }
  function Ji(e, n, a, t) {
    kl = !1;
    var i = e.updateQueue;
    Ba = !1;
    var o = i.firstBaseUpdate, c = i.lastBaseUpdate, h = i.shared.pending;
    if (h !== null) {
      i.shared.pending = null;
      var g = h, C = g.next;
      g.next = null, c === null ? o = C : c.next = C, c = g;
      var T = e.alternate;
      T !== null && (T = T.updateQueue, h = T.lastBaseUpdate, h !== c && (h === null ? T.firstBaseUpdate = C : h.next = C, T.lastBaseUpdate = g));
    }
    if (o !== null) {
      var D = i.baseState;
      c = 0, T = C = g = null, h = o;
      do {
        var j = h.lane & -536870913, N = j !== h.lane;
        if (N ? (he & j) === j : (t & j) === j) {
          j !== 0 && j === vt && (kl = !0), T !== null && (T = T.next = {
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: null,
            next: null
          });
          e: {
            var q = e, G = h;
            j = n;
            var te = a;
            switch (G.tag) {
              case 1:
                if (q = G.payload, typeof q == "function") {
                  D = q.call(te, D, j);
                  break e;
                }
                D = q;
                break e;
              case 3:
                q.flags = q.flags & -65537 | 128;
              case 0:
                if (q = G.payload, j = typeof q == "function" ? q.call(te, D, j) : q, j == null) break e;
                D = M({}, D, j);
                break e;
              case 2:
                Ba = !0;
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
          }, T === null ? (C = T = N, g = D) : T = T.next = N, c |= j;
        if (h = h.next, h === null) {
          if (h = i.shared.pending, h === null)
            break;
          N = h, h = N.next, N.next = null, i.lastBaseUpdate = N, i.shared.pending = null;
        }
      } while (!0);
      T === null && (g = D), i.baseState = g, i.firstBaseUpdate = C, i.lastBaseUpdate = T, o === null && (i.shared.lanes = 0), Za |= c, e.lanes = c, e.memoizedState = D;
    }
  }
  function nh(e, n) {
    if (typeof e != "function")
      throw Error(u(191, e));
    e.call(n);
  }
  function ah(e, n) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        nh(a[e], n);
  }
  var Ha = In(null), fo = In(0);
  function th(e, n) {
    e = ja, Ee(fo, e), Ee(Ha, n), ja = e | n.baseLanes;
  }
  function xl() {
    Ee(fo, ja), Ee(Ha, Ha.current);
  }
  function wl() {
    ja = fo.current, We(Ha), We(fo);
  }
  var an = In(null), ln = null;
  function Ya(e) {
    var n = e.alternate;
    Ee(tn, tn.current & 1), Ee(an, e), ln === null && (n === null || Ha.current !== null || n.memoizedState !== null) && (ln = e);
  }
  function Sl(e) {
    Ee(tn, tn.current), Ee(an, e), ln === null && (ln = e);
  }
  function ih(e) {
    e.tag === 22 ? (Ee(tn, tn.current), Ee(an, e), ln === null && (ln = e)) : Qa();
  }
  function Qa() {
    Ee(tn, tn.current), Ee(an, an.current);
  }
  function Cn(e) {
    We(an), ln === e && (ln = null), We(tn);
  }
  var tn = In(0);
  function Fi(e, n) {
    Ee(an, an.current), Ee(tn, n);
  }
  function jl(e) {
    We(tn), We(an), ln === e && (ln = null);
  }
  function po(e) {
    for (var n = e; n !== null; ) {
      if (n.tag === 13) {
        var a = n.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || Zc(a) || $c(a)))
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
  var ka = 0, ae = null, Re = null, Ke = null, go = !1, ti = !1, wt = !1, mo = 0, Wi = 0, ii = null, ew = 0;
  function Be() {
    throw Error(u(321));
  }
  function zl(e, n) {
    if (n === null) return !1;
    for (var a = 0; a < n.length && a < e.length; a++)
      if (!zn(e[a], n[a])) return !1;
    return !0;
  }
  function Cl(e, n, a, t, i, o) {
    return ka = o, ae = n, n.memoizedState = null, n.updateQueue = null, n.lanes = 0, Z.H = e === null || e.memoizedState === null ? Yh : Qh, wt = !1, o = a(t, i), wt = !1, ti && (o = oh(
      n,
      a,
      t,
      i
    )), sh(e), o;
  }
  function sh(e) {
    Z.H = So;
    var n = Re !== null && Re.next !== null;
    if (ka = 0, Ke = Re = ae = null, go = !1, Wi = 0, ii = null, n) throw Error(u(300));
    e === null || Ge || (e = e.dependencies, e !== null && so(e) && (Ge = !0));
  }
  function oh(e, n, a, t) {
    ae = e;
    var i = 0;
    do {
      if (ti && (ii = null), Wi = 0, ti = !1, 25 <= i) throw Error(u(301));
      if (i += 1, Ke = Re = null, e.updateQueue != null) {
        var o = e.updateQueue;
        o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
      }
      Z.H = lw, o = n(a, t);
    } while (ti);
    return o;
  }
  function nw() {
    var e = Z.H, n = e.useState()[0];
    return n = typeof n.then == "function" ? es(n) : n, e = e.useState()[0], (Re !== null ? Re.memoizedState : null) !== e && (ae.flags |= 1024), n;
  }
  function Al() {
    var e = mo !== 0;
    return mo = 0, e;
  }
  function Rl(e, n, a) {
    n.updateQueue = e.updateQueue, n.flags &= -2053, e.lanes &= ~a;
  }
  function Nl(e) {
    if (go) {
      for (e = e.memoizedState; e !== null; ) {
        var n = e.queue;
        n !== null && (n.pending = null), e = e.next;
      }
      go = !1;
    }
    ka = 0, Ke = Re = ae = null, ti = !1, Wi = mo = 0, ii = null;
  }
  function dn() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ke === null ? ae.memoizedState = Ke = e : Ke = Ke.next = e, Ke;
  }
  function He() {
    if (Re === null) {
      var e = ae.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Re.next;
    var n = Ke === null ? ae.memoizedState : Ke.next;
    if (n !== null)
      Ke = n, Re = e;
    else {
      if (e === null)
        throw ae.alternate === null ? Error(u(467)) : Error(u(310));
      Re = e, e = {
        memoizedState: Re.memoizedState,
        baseState: Re.baseState,
        baseQueue: Re.baseQueue,
        queue: Re.queue,
        next: null
      }, Ke === null ? ae.memoizedState = Ke = e : Ke = Ke.next = e;
    }
    return Ke;
  }
  function vo() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function es(e) {
    var n = Wi;
    return Wi += 1, ii === null && (ii = []), e = Id(ii, e, n), n = ae, (Ke === null ? n.memoizedState : Ke.next) === null && (n = n.alternate, Z.H = n === null || n.memoizedState === null ? Yh : Qh), e;
  }
  function yo(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return es(e);
      if (e.$$typeof === S) return;
      if (e.$$typeof === X) return nn(e);
    }
    throw Error(u(438, String(e)));
  }
  function Tl(e) {
    var n = null, a = ae.updateQueue;
    if (a !== null && (n = a.memoCache), n == null) {
      var t = ae.alternate;
      t !== null && (t = t.updateQueue, t !== null && (t = t.memoCache, t != null && (n = {
        data: t.data.map(function(i) {
          return i.slice();
        }),
        index: 0
      })));
    }
    if (n == null && (n = { data: [], index: 0 }), a === null && (a = vo(), ae.updateQueue = a), a.memoCache = n, a = n.data[n.index], a === void 0)
      for (a = n.data[n.index] = Array(e), t = 0; t < e; t++)
        a[t] = ca;
    return n.index++, a;
  }
  function xa(e, n) {
    return typeof n == "function" ? n(e) : n;
  }
  function bo(e) {
    var n = He();
    return El(n, Re, e);
  }
  function El(e, n, a) {
    var t = e.queue;
    if (t === null) throw Error(u(311));
    t.lastRenderedReducer = a;
    var i = e.baseQueue, o = t.pending;
    if (o !== null) {
      if (i !== null) {
        var c = i.next;
        i.next = o.next, o.next = c;
      }
      n.baseQueue = i = o, t.pending = null;
    }
    if (o = e.baseState, i === null) e.memoizedState = o;
    else {
      n = i.next;
      var h = c = null, g = null, C = n, T = !1;
      do {
        var D = C.lane & -536870913;
        if (D !== C.lane ? (he & D) === D : (ka & D) === D) {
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
            }), D === vt && (T = !0);
          else if ((ka & j) === j) {
            C = C.next, j === vt && (T = !0);
            continue;
          } else
            D = {
              lane: 0,
              revertLane: C.revertLane,
              gesture: null,
              action: C.action,
              hasEagerState: C.hasEagerState,
              eagerState: C.eagerState,
              next: null
            }, g === null ? (h = g = D, c = o) : g = g.next = D, ae.lanes |= j, Za |= j;
          D = C.action, wt && a(o, D), o = C.hasEagerState ? C.eagerState : a(o, D);
        } else
          j = {
            lane: D,
            revertLane: C.revertLane,
            gesture: C.gesture,
            action: C.action,
            hasEagerState: C.hasEagerState,
            eagerState: C.eagerState,
            next: null
          }, g === null ? (h = g = j, c = o) : g = g.next = j, ae.lanes |= D, Za |= D;
        C = C.next;
      } while (C !== null && C !== n);
      if (g === null ? c = o : g.next = h, !zn(o, e.memoizedState) && (Ge = !0, T && (a = ei, a !== null)))
        throw a;
      e.memoizedState = o, e.baseState = c, e.baseQueue = g, t.lastRenderedState = o;
    }
    return i === null && (t.lanes = 0), [e.memoizedState, t.dispatch];
  }
  function Dl(e) {
    var n = He(), a = n.queue;
    if (a === null) throw Error(u(311));
    a.lastRenderedReducer = e;
    var t = a.dispatch, i = a.pending, o = n.memoizedState;
    if (i !== null) {
      a.pending = null;
      var c = i = i.next;
      do
        o = e(o, c.action), c = c.next;
      while (c !== i);
      zn(o, n.memoizedState) || (Ge = !0), n.memoizedState = o, n.baseQueue === null && (n.baseState = o), a.lastRenderedState = o;
    }
    return [o, t];
  }
  function rh(e, n, a) {
    var t = ae, i = He(), o = oe;
    if (o) {
      if (a === void 0) throw Error(u(407));
      a = a();
    } else a = n();
    var c = !zn(
      (Re || i).memoizedState,
      a
    );
    if (c && (i.memoizedState = a, Ge = !0), i = i.queue, Ol(uh.bind(null, t, i, e), [
      e
    ]), e = i.getSnapshot !== n || c || Ke !== null && (Ke.memoizedState.tag & 1) !== 0, si(
      e ? 9 : 8,
      { destroy: void 0 },
      ch.bind(null, t, i, a, n),
      null
    ), e) {
      if (t.flags |= 2048, Te === null) throw Error(u(349));
      o || (ka & 127) !== 0 || lh(t, n, a);
    }
    return a;
  }
  function lh(e, n, a) {
    e.flags |= 16384, e = { getSnapshot: n, value: a }, n = ae.updateQueue, n === null ? (n = vo(), ae.updateQueue = n, n.stores = [e]) : (a = n.stores, a === null ? n.stores = [e] : a.push(e));
  }
  function ch(e, n, a, t) {
    n.value = a, n.getSnapshot = t, dh(n) && hh(e);
  }
  function uh(e, n, a) {
    return a(function() {
      dh(n) && hh(e);
    });
  }
  function dh(e) {
    var n = e.getSnapshot;
    e = e.value;
    try {
      var a = n();
      return !zn(e, a);
    } catch {
      return !0;
    }
  }
  function hh(e) {
    var n = dt(e, 2);
    n !== null && bn(n, e, 2);
  }
  function _l(e) {
    var n = dn();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), wt) {
        Na(!0);
        try {
          a();
        } finally {
          Na(!1);
        }
      }
    }
    return n.memoizedState = n.baseState = e, n.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: xa,
      lastRenderedState: e
    }, n;
  }
  function fh(e, n, a, t) {
    return e.baseState = a, El(
      e,
      Re,
      typeof t == "function" ? t : xa
    );
  }
  function aw(e, n, a, t, i) {
    if (wo(e)) throw Error(u(485));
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
      Z.T !== null ? a(!0) : o.isTransition = !1, t(o), a = n.pending, a === null ? (o.next = n.pending = o, ph(n, o)) : (o.next = a.next, n.pending = a.next = o);
    }
  }
  function ph(e, n) {
    var a = n.action, t = n.payload, i = e.state;
    if (n.isTransition) {
      var o = Z.T, c = {};
      c.types = o !== null ? o.types : null, Z.T = c;
      try {
        var h = a(i, t), g = Z.S;
        g !== null && g(c, h), gh(e, n, h);
      } catch (C) {
        Ml(e, n, C);
      } finally {
        o !== null && c.types !== null && (o.types = c.types), Z.T = o;
      }
    } else
      try {
        o = a(i, t), gh(e, n, o);
      } catch (C) {
        Ml(e, n, C);
      }
  }
  function gh(e, n, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(t) {
        mh(e, n, t);
      },
      function(t) {
        return Ml(e, n, t);
      }
    ) : mh(e, n, a);
  }
  function mh(e, n, a) {
    n.status = "fulfilled", n.value = a, vh(n), e.state = a, n = e.pending, n !== null && (a = n.next, a === n ? e.pending = null : (a = a.next, n.next = a, ph(e, a)));
  }
  function Ml(e, n, a) {
    var t = e.pending;
    if (e.pending = null, t !== null) {
      t = t.next;
      do
        n.status = "rejected", n.reason = a, vh(n), n = n.next;
      while (n !== t);
    }
    e.action = null;
  }
  function vh(e) {
    e = e.listeners;
    for (var n = 0; n < e.length; n++) (0, e[n])();
  }
  function yh(e, n) {
    return n;
  }
  function bh(e, n) {
    if (oe) {
      var a = Te.formState;
      if (a !== null) {
        e: {
          var t = ae;
          if (oe) {
            if (De) {
              n: {
                for (var i = De, o = Bn; i.nodeType !== 8; ) {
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
                De = qn(
                  i.nextSibling
                ), t = i.data === "F!";
                break e;
              }
            }
            Ma(t);
          }
          t = !1;
        }
        t && (n = a[0]);
      }
    }
    return a = dn(), a.memoizedState = a.baseState = n, t = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: yh,
      lastRenderedState: n
    }, a.queue = t, a = Lh.bind(
      null,
      ae,
      t
    ), t.dispatch = a, t = _l(!1), o = Hl.bind(
      null,
      ae,
      !1,
      t.queue
    ), t = dn(), i = {
      state: n,
      dispatch: null,
      action: e,
      pending: null
    }, t.queue = i, a = aw.bind(
      null,
      ae,
      i,
      o,
      a
    ), i.dispatch = a, t.memoizedState = e, [n, a, !1];
  }
  function kh(e) {
    var n = He();
    return xh(n, Re, e);
  }
  function xh(e, n, a) {
    if (n = El(
      e,
      n,
      yh
    )[0], e = bo(xa)[0], typeof n == "object" && n !== null && typeof n.then == "function")
      try {
        var t = es(n);
      } catch (c) {
        throw c === ni ? lo : c;
      }
    else t = n;
    n = He();
    var i = n.queue, o = i.dispatch;
    return a !== n.memoizedState && (ae.flags |= 2048, si(
      9,
      { destroy: void 0 },
      tw.bind(null, i, a),
      null
    )), [t, o, e];
  }
  function tw(e, n) {
    e.action = n;
  }
  function wh(e) {
    var n = He(), a = Re;
    if (a !== null)
      return xh(n, a, e);
    He(), n = n.memoizedState, a = He();
    var t = a.queue.dispatch;
    return a.memoizedState = e, [n, t, !1];
  }
  function si(e, n, a, t) {
    return e = { tag: e, create: a, deps: t, inst: n, next: null }, n = ae.updateQueue, n === null && (n = vo(), ae.updateQueue = n), a = n.lastEffect, a === null ? n.lastEffect = e.next = e : (t = a.next, a.next = e, e.next = t, n.lastEffect = e), e;
  }
  function Sh() {
    return He().memoizedState;
  }
  function ko(e, n, a, t) {
    var i = dn();
    ae.flags |= e, i.memoizedState = si(
      1 | n,
      { destroy: void 0 },
      a,
      t === void 0 ? null : t
    );
  }
  function xo(e, n, a, t) {
    var i = He();
    t = t === void 0 ? null : t;
    var o = i.memoizedState.inst;
    Re !== null && t !== null && zl(t, Re.memoizedState.deps) ? i.memoizedState = si(n, o, a, t) : (ae.flags |= e, i.memoizedState = si(
      1 | n,
      o,
      a,
      t
    ));
  }
  function jh(e, n) {
    ko(8390656, 8, e, n);
  }
  function Ol(e, n) {
    xo(2048, 8, e, n);
  }
  function iw(e) {
    ae.flags |= 4;
    var n = ae.updateQueue;
    if (n === null)
      n = vo(), ae.updateQueue = n, n.events = [e];
    else {
      var a = n.events;
      a === null ? n.events = [e] : a.push(e);
    }
  }
  function zh(e) {
    var n = He().memoizedState;
    return iw({ ref: n, nextImpl: e }), function() {
      if ((we & 2) !== 0) throw Error(u(440));
      return n.impl.apply(void 0, arguments);
    };
  }
  function Ch(e, n) {
    return xo(4, 2, e, n);
  }
  function Ah(e, n) {
    return xo(4, 4, e, n);
  }
  function Rh(e, n) {
    if (typeof n == "function") {
      e = e();
      var a = n(e);
      return function() {
        typeof a == "function" ? a() : n(null);
      };
    }
    if (n != null)
      return e = e(), n.current = e, function() {
        n.current = null;
      };
  }
  function Nh(e, n, a) {
    a = a != null ? a.concat([e]) : null, xo(4, 4, Rh.bind(null, n, e), a);
  }
  function Ul() {
  }
  function Th(e, n) {
    var a = He();
    n = n === void 0 ? null : n;
    var t = a.memoizedState;
    return n !== null && zl(n, t[1]) ? t[0] : (a.memoizedState = [e, n], e);
  }
  function Eh(e, n) {
    var a = He();
    n = n === void 0 ? null : n;
    var t = a.memoizedState;
    if (n !== null && zl(n, t[1]))
      return t[0];
    if (t = e(), wt) {
      Na(!0);
      try {
        e();
      } finally {
        Na(!1);
      }
    }
    return a.memoizedState = [t, n], t;
  }
  function Bl(e, n, a) {
    return a === void 0 || (ka & 1073741824) !== 0 && (he & 261930) === 0 ? e.memoizedState = n : (e.memoizedState = a, e = Qf(), ae.lanes |= e, Za |= e, a);
  }
  function Dh(e, n, a, t) {
    return zn(a, n) ? a : Ha.current !== null ? (e = Bl(e, a, t), zn(e, n) || (Ge = !0), e) : (ka & 106) === 0 || (ka & 1073741824) !== 0 && (he & 261930) === 0 ? (Ge = !0, e.memoizedState = a) : (e = Qf(), ae.lanes |= e, Za |= e, n);
  }
  function _h(e, n, a, t, i) {
    var o = ee.p;
    ee.p = o !== 0 && 8 > o ? o : 8;
    var c = Z.T, h = {};
    h.types = c !== null ? c.types : null, Z.T = h, Hl(e, !1, n, a);
    try {
      var g = i(), C = Z.S;
      if (C !== null && C(h, g), g !== null && typeof g == "object" && typeof g.then == "function") {
        var T = Wx(
          g,
          t
        );
        ns(
          e,
          n,
          T,
          Tn(e)
        );
      } else
        ns(
          e,
          n,
          t,
          Tn(e)
        );
    } catch (D) {
      ns(
        e,
        n,
        { then: function() {
        }, status: "rejected", reason: D },
        Tn()
      );
    } finally {
      ee.p = o, c !== null && h.types !== null && (c.types = h.types), Z.T = c;
    }
  }
  function sw() {
  }
  function Ll(e, n, a, t) {
    if (e.tag !== 5) throw Error(u(476));
    var i = Mh(e).queue;
    _h(
      e,
      i,
      n,
      ua,
      a === null ? sw : function() {
        return Oh(e), a(t);
      }
    );
  }
  function Mh(e) {
    var n = e.memoizedState;
    if (n !== null) return n;
    n = {
      memoizedState: ua,
      baseState: ua,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: xa,
        lastRenderedState: ua
      },
      next: null
    };
    var a = {};
    return n.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: xa,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = n, e = e.alternate, e !== null && (e.memoizedState = n), n;
  }
  function Oh(e) {
    var n = Mh(e);
    n.next === null && (n = e.alternate.memoizedState), ns(
      e,
      n.next.queue,
      {},
      Tn()
    );
  }
  function ql() {
    return nn(ji);
  }
  function Uh() {
    return He().memoizedState;
  }
  function Bh() {
    return He().memoizedState;
  }
  function ow(e) {
    for (var n = e.return; n !== null; ) {
      switch (n.tag) {
        case 24:
        case 3:
          var a = Tn();
          e = La(a);
          var t = qa(n, e, a);
          t !== null && (bn(t, n, a), Xi(t, n, a)), n = { cache: fl() }, e.payload = n;
          return;
      }
      n = n.return;
    }
  }
  function rw(e, n, a) {
    var t = Tn();
    a = {
      lane: t,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, wo(e) ? qh(n, a) : (a = il(e, n, a, t), a !== null && (bn(a, e, t), Hh(a, n, t)));
  }
  function Lh(e, n, a) {
    var t = Tn();
    ns(e, n, a, t);
  }
  function ns(e, n, a, t) {
    var i = {
      lane: t,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (wo(e)) qh(n, i);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = n.lastRenderedReducer, o !== null))
        try {
          var c = n.lastRenderedState, h = o(c, a);
          if (i.hasEagerState = !0, i.eagerState = h, zn(h, c))
            return Fs(e, n, i, 0), Te === null && Js(), !1;
        } catch {
        } finally {
        }
      if (a = il(e, n, i, t), a !== null)
        return bn(a, e, t), Hh(a, n, t), !0;
    }
    return !1;
  }
  function Hl(e, n, a, t) {
    if (t = {
      lane: 2,
      revertLane: Tc(),
      gesture: null,
      action: t,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, wo(e)) {
      if (n) throw Error(u(479));
    } else
      n = il(
        e,
        a,
        t,
        2
      ), n !== null && bn(n, e, 2);
  }
  function wo(e) {
    var n = e.alternate;
    return e === ae || n !== null && n === ae;
  }
  function qh(e, n) {
    ti = go = !0;
    var a = e.pending;
    a === null ? n.next = n : (n.next = a.next, a.next = n), e.pending = n;
  }
  function Hh(e, n, a) {
    if ((a & 4194048) !== 0) {
      var t = n.lanes;
      t &= e.pendingLanes, a |= t, n.lanes = a, Yu(e, a);
    }
  }
  var So = {
    readContext: nn,
    use: yo,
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
  }, Yh = {
    readContext: nn,
    use: yo,
    useCallback: function(e, n) {
      return dn().memoizedState = [
        e,
        n === void 0 ? null : n
      ], e;
    },
    useContext: nn,
    useEffect: jh,
    useImperativeHandle: function(e, n, a) {
      a = a != null ? a.concat([e]) : null, ko(
        4194308,
        4,
        Rh.bind(null, n, e),
        a
      );
    },
    useLayoutEffect: function(e, n) {
      return ko(4194308, 4, e, n);
    },
    useInsertionEffect: function(e, n) {
      ko(4, 2, e, n);
    },
    useMemo: function(e, n) {
      var a = dn();
      n = n === void 0 ? null : n;
      var t = e();
      if (wt) {
        Na(!0);
        try {
          e();
        } finally {
          Na(!1);
        }
      }
      return a.memoizedState = [t, n], t;
    },
    useReducer: function(e, n, a) {
      var t = dn();
      if (a !== void 0) {
        var i = a(n);
        if (wt) {
          Na(!0);
          try {
            a(n);
          } finally {
            Na(!1);
          }
        }
      } else i = n;
      return t.memoizedState = t.baseState = i, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: i
      }, t.queue = e, e = e.dispatch = rw.bind(
        null,
        ae,
        e
      ), [t.memoizedState, e];
    },
    useRef: function(e) {
      var n = dn();
      return e = { current: e }, n.memoizedState = e;
    },
    useState: function(e) {
      e = _l(e);
      var n = e.queue, a = Lh.bind(null, ae, n);
      return n.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: Ul,
    useDeferredValue: function(e, n) {
      var a = dn();
      return Bl(a, e, n);
    },
    useTransition: function() {
      var e = _l(!1);
      return e = _h.bind(
        null,
        ae,
        e.queue,
        !0,
        !1
      ), dn().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, n, a) {
      var t = ae, i = dn();
      if (oe) {
        if (a === void 0)
          throw Error(u(407));
        a = a();
      } else {
        if (a = n(), Te === null)
          throw Error(u(349));
        (he & 127) !== 0 || lh(t, n, a);
      }
      i.memoizedState = a;
      var o = { value: a, getSnapshot: n };
      return i.queue = o, jh(uh.bind(null, t, o, e), [
        e
      ]), t.flags |= 2048, si(
        9,
        { destroy: void 0 },
        ch.bind(
          null,
          t,
          o,
          a,
          n
        ),
        null
      ), a;
    },
    useId: function() {
      var e = dn(), n = Te.identifierPrefix;
      if (oe) {
        var a = ea, t = Wn;
        a = (t & ~(1 << 32 - Sn(t) - 1)).toString(32) + a, n = "_" + n + "R_" + a, a = mo++, 0 < a && (n += "H" + a.toString(32)), n += "_";
      } else
        a = ew++, n = "_" + n + "r_" + a.toString(32) + "_";
      return e.memoizedState = n;
    },
    useHostTransitionStatus: ql,
    useFormState: bh,
    useActionState: bh,
    useOptimistic: function(e) {
      var n = dn();
      n.memoizedState = n.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return n.queue = a, n = Hl.bind(
        null,
        ae,
        !0,
        a
      ), a.dispatch = n, [e, n];
    },
    useMemoCache: Tl,
    useCacheRefresh: function() {
      return dn().memoizedState = ow.bind(
        null,
        ae
      );
    },
    useEffectEvent: function(e) {
      var n = dn(), a = { impl: e };
      return n.memoizedState = a, function() {
        if ((we & 2) !== 0)
          throw Error(u(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, Qh = {
    readContext: nn,
    use: yo,
    useCallback: Th,
    useContext: nn,
    useEffect: Ol,
    useImperativeHandle: Nh,
    useInsertionEffect: Ch,
    useLayoutEffect: Ah,
    useMemo: Eh,
    useReducer: bo,
    useRef: Sh,
    useState: function() {
      return bo(xa);
    },
    useDebugValue: Ul,
    useDeferredValue: function(e, n) {
      var a = He();
      return Dh(
        a,
        Re.memoizedState,
        e,
        n
      );
    },
    useTransition: function() {
      var e = bo(xa)[0], n = He().memoizedState;
      return [
        typeof e == "boolean" ? e : es(e),
        n
      ];
    },
    useSyncExternalStore: rh,
    useId: Uh,
    useHostTransitionStatus: ql,
    useFormState: kh,
    useActionState: kh,
    useOptimistic: function(e, n) {
      var a = He();
      return fh(a, Re, e, n);
    },
    useMemoCache: Tl,
    useCacheRefresh: Bh,
    useEffectEvent: zh
  }, lw = {
    readContext: nn,
    use: yo,
    useCallback: Th,
    useContext: nn,
    useEffect: Ol,
    useImperativeHandle: Nh,
    useInsertionEffect: Ch,
    useLayoutEffect: Ah,
    useMemo: Eh,
    useReducer: Dl,
    useRef: Sh,
    useState: function() {
      return Dl(xa);
    },
    useDebugValue: Ul,
    useDeferredValue: function(e, n) {
      var a = He();
      return Re === null ? Bl(a, e, n) : Dh(
        a,
        Re.memoizedState,
        e,
        n
      );
    },
    useTransition: function() {
      var e = Dl(xa)[0], n = He().memoizedState;
      return [
        typeof e == "boolean" ? e : es(e),
        n
      ];
    },
    useSyncExternalStore: rh,
    useId: Uh,
    useHostTransitionStatus: ql,
    useFormState: wh,
    useActionState: wh,
    useOptimistic: function(e, n) {
      var a = He();
      return Re !== null ? fh(a, Re, e, n) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: Tl,
    useCacheRefresh: Bh,
    useEffectEvent: zh
  };
  function Yl(e, n, a, t) {
    n = e.memoizedState, a = a(t, n), a = a == null ? n : M({}, n, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var Ql = {
    enqueueSetState: function(e, n, a) {
      e = e._reactInternals;
      var t = Tn(), i = La(t);
      i.payload = n, a != null && (i.callback = a), n = qa(e, i, t), n !== null && (bn(n, e, t), Xi(n, e, t));
    },
    enqueueReplaceState: function(e, n, a) {
      e = e._reactInternals;
      var t = Tn(), i = La(t);
      i.tag = 1, i.payload = n, a != null && (i.callback = a), n = qa(e, i, t), n !== null && (bn(n, e, t), Xi(n, e, t));
    },
    enqueueForceUpdate: function(e, n) {
      e = e._reactInternals;
      var a = Tn(), t = La(a);
      t.tag = 2, n != null && (t.callback = n), n = qa(e, t, a), n !== null && (bn(n, e, a), Xi(n, e, a));
    }
  };
  function Kh(e, n, a, t, i, o, c) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(t, o, c) : n.prototype && n.prototype.isPureReactComponent ? !Yi(a, t) || !Yi(i, o) : !0;
  }
  function Gh(e, n, a, t) {
    e = n.state, typeof n.componentWillReceiveProps == "function" && n.componentWillReceiveProps(a, t), typeof n.UNSAFE_componentWillReceiveProps == "function" && n.UNSAFE_componentWillReceiveProps(a, t), n.state !== e && Ql.enqueueReplaceState(n, n.state, null);
  }
  function St(e, n) {
    var a = n;
    if ("ref" in n) {
      a = {};
      for (var t in n)
        t !== "ref" && (a[t] = n[t]);
    }
    if (e = e.defaultProps) {
      a === n && (a = M({}, a));
      for (var i in e)
        a[i] === void 0 && (a[i] = e[i]);
    }
    return a;
  }
  function Vh(e) {
    Is(e);
  }
  function Zh(e) {
    console.error(e);
  }
  function $h(e) {
    Is(e);
  }
  function jo(e, n) {
    try {
      var a = e.onUncaughtError;
      a(n.value, { componentStack: n.stack });
    } catch (t) {
      setTimeout(function() {
        throw t;
      });
    }
  }
  function Ph(e, n, a) {
    try {
      var t = e.onCaughtError;
      t(a.value, {
        componentStack: a.stack,
        errorBoundary: n.tag === 1 ? n.stateNode : null
      });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function Kl(e, n, a) {
    return a = La(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      jo(e, n);
    }, a;
  }
  function Xh(e) {
    return e = La(e), e.tag = 3, e;
  }
  function Ih(e, n, a, t) {
    var i = a.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var o = t.value;
      e.payload = function() {
        return i(o);
      }, e.callback = function() {
        Ph(n, a, t);
      };
    }
    var c = a.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (e.callback = function() {
      Ph(n, a, t), typeof i != "function" && ($a === null ? $a = /* @__PURE__ */ new Set([this]) : $a.add(this));
      var h = t.stack;
      this.componentDidCatch(t.value, {
        componentStack: h !== null ? h : ""
      });
    });
  }
  function cw(e, n, a, t, i) {
    if (a.flags |= 32768, t !== null && typeof t == "object" && typeof t.then == "function") {
      if (n = a.alternate, n !== null && gt(
        n,
        a,
        i,
        !0
      ), a = an.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
          case 19:
            return ln === null ? Vo() : a.alternate === null && Le === 0 && (Le = 3), a.flags &= -257, a.flags |= 65536, a.lanes = i, t === co ? a.flags |= 16384 : (n = a.updateQueue, n === null ? a.updateQueue = /* @__PURE__ */ new Set([t]) : n.add(t), Ac(e, t, i)), !1;
          case 22:
            return a.flags |= 65536, t === co ? a.flags |= 16384 : (n = a.updateQueue, n === null ? (n = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([t])
            }, a.updateQueue = n) : (a = n.retryQueue, a === null ? n.retryQueue = /* @__PURE__ */ new Set([t]) : a.add(t)), Ac(e, t, i)), !1;
        }
        throw Error(u(435, a.tag));
      }
      return Ac(e, t, i), Vo(), !1;
    }
    if (oe)
      return n = an.current, n !== null ? ((n.flags & 65536) === 0 && (n.flags |= 256), n.flags |= 65536, n.lanes = i, t !== cl && (e = Error(u(422), { cause: t }), Gi(Mn(e, a)))) : (t !== cl && (n = Error(u(423), {
        cause: t
      }), Gi(
        Mn(n, a)
      )), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, t = Mn(t, a), i = Kl(
        e.stateNode,
        t,
        i
      ), bl(e, i), Le !== 4 && (Le = 2)), !1;
    var o = Error(u(520), { cause: t });
    if (o = Mn(o, a), cs === null ? cs = [o] : cs.push(o), Le !== 4 && (Le = 2), n === null) return !0;
    t = Mn(t, a), a = n;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = i & -i, a.lanes |= e, e = Kl(a.stateNode, t, e), bl(a, e), !1;
        case 1:
          if (n = a.type, o = a.stateNode, (a.flags & 128) === 0 && (typeof n.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && ($a === null || !$a.has(o))))
            return a.flags |= 65536, i &= -i, a.lanes |= i, i = Xh(i), Ih(
              i,
              e,
              a,
              t
            ), bl(a, i), !1;
          break;
        case 22:
          if (a.memoizedState !== null)
            return a.flags |= 65536, !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Gl = Error(u(461)), Ge = !1;
  function $e(e, n, a, t) {
    n.child = e === null ? eh(n, null, a, t) : xt(
      n,
      e.child,
      a,
      t
    );
  }
  function Jh(e, n, a, t, i) {
    a = a.render;
    var o = n.ref;
    if ("ref" in t) {
      var c = {};
      for (var h in t)
        h !== "ref" && (c[h] = t[h]);
    } else c = t;
    return mt(n), t = Cl(
      e,
      n,
      a,
      c,
      o,
      i
    ), h = Al(), e !== null && !Ge ? (Rl(e, n, i), wa(e, n, i)) : (oe && h && ao(n), n.flags |= 1, $e(e, n, t, i), n.child);
  }
  function Fh(e, n, a, t, i) {
    if (e === null) {
      var o = a.type;
      return typeof o == "function" && !sl(o) && o.defaultProps === void 0 && a.compare === null ? (n.tag = 15, n.type = o, Wh(
        e,
        n,
        o,
        t,
        i
      )) : (e = eo(
        a.type,
        null,
        t,
        n,
        n.mode,
        i
      ), e.ref = n.ref, e.return = n, n.child = e);
    }
    if (o = e.child, !Fl(e, i)) {
      var c = o.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Yi, a(c, t) && e.ref === n.ref)
        return wa(e, n, i);
    }
    return n.flags |= 1, e = ma(o, t), e.ref = n.ref, e.return = n, n.child = e;
  }
  function Wh(e, n, a, t, i) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (Yi(o, t) && e.ref === n.ref)
        if (Ge = !1, n.pendingProps = t = o, Fl(e, i))
          (e.flags & 131072) !== 0 && (Ge = !0);
        else
          return n.lanes = e.lanes, wa(e, n, i);
    }
    return Vl(
      e,
      n,
      a,
      t,
      i
    );
  }
  function ef(e, n, a, t) {
    var i = t.children, o = e !== null ? e.memoizedState : null;
    if (e === null && n.stateNode === null && (n.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.mode === "hidden") {
      if ((n.flags & 128) !== 0) {
        if (o = o !== null ? o.baseLanes | a : a, e !== null) {
          for (t = n.child = e.child, i = 0; t !== null; )
            i = i | t.lanes | t.childLanes, t = t.sibling;
          t = i & ~o;
        } else t = 0, n.child = null;
        return nf(
          e,
          n,
          o,
          a,
          t
        );
      }
      if ((a & 536870912) !== 0)
        n.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && ro(
          n,
          o !== null ? o.cachePool : null
        ), o !== null ? th(n, o) : xl(), ih(n);
      else
        return t = n.lanes = 536870912, nf(
          e,
          n,
          o !== null ? o.baseLanes | a : a,
          a,
          t
        );
    } else
      o !== null ? (ro(n, o.cachePool), th(n, o), Qa(), n.memoizedState = null) : (e !== null && ro(n, null), xl(), Qa());
    return $e(e, n, i, a), n.child;
  }
  function as(e, n) {
    return e !== null && e.tag === 22 || n.stateNode !== null || (n.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.sibling;
  }
  function nf(e, n, a, t, i) {
    var o = gl();
    return o = o === null ? null : { parent: Qe._currentValue, pool: o }, n.memoizedState = {
      baseLanes: a,
      cachePool: o
    }, e !== null && ro(n, null), xl(), ih(n), e !== null && gt(e, n, t, !0), n.childLanes = i, null;
  }
  function zo(e, n) {
    return n = Co(
      { mode: n.mode, children: n.children },
      e.mode
    ), n.ref = e.ref, e.child = n, n.return = e, n;
  }
  function af(e, n, a) {
    return xt(n, e.child, null, a), e = zo(n, n.pendingProps), e.flags |= 2, Cn(n), n.memoizedState = null, e;
  }
  function uw(e, n, a) {
    var t = n.pendingProps, i = (n.flags & 128) !== 0;
    if (n.flags &= -129, e === null) {
      if (oe) {
        if (t.mode === "hidden")
          return e = zo(n, t), n.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, as(null, e);
        if (Sl(n), (e = De) ? (e = Np(
          e,
          Bn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (n.memoizedState = {
          dehydrated: e,
          treeContext: Da !== null ? { id: Wn, overflow: ea } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = qd(e), a.return = n, n.child = a, Ie = n, De = null)) : e = null, e === null) throw Ma(n);
        return n.lanes = 536870912, null;
      }
      return zo(n, t);
    }
    var o = e.memoizedState;
    if (o !== null) {
      var c = o.dehydrated;
      if (Sl(n), i)
        if (n.flags & 256)
          n.flags &= -257, n = af(
            e,
            n,
            a
          );
        else if (n.memoizedState !== null)
          n.child = e.child, n.flags |= 128, n = null;
        else throw Error(u(558));
      else if (Ge || gt(e, n, a, !1), i = (a & e.childLanes) !== 0, Ge || i) {
        if (Ha.current === null) {
          if (t = Te, t !== null && (c = Qu(t, a), c !== 0 && c !== o.retryLane))
            throw o.retryLane = c, dt(e, c), bn(t, e, c), Gl;
          Vo();
        }
        n = af(
          e,
          n,
          a
        );
      } else
        e = o.treeContext, De = qn(c.nextSibling), Ie = n, oe = !0, _a = null, Bn = !1, e !== null && Qd(n, e), n = zo(n, t), n.flags |= 134221824;
      return n;
    }
    return e = ma(e.child, {
      mode: t.mode,
      children: t.children
    }), e.ref = n.ref, n.child = e, e.return = n, e;
  }
  function oi(e, n) {
    var a = n.ref;
    if (a === null)
      e !== null && e.ref !== null && (n.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(u(284));
      (e === null || e.ref !== a) && (n.flags |= 4194816);
    }
  }
  function Vl(e, n, a, t, i) {
    return mt(n), a = Cl(
      e,
      n,
      a,
      t,
      void 0,
      i
    ), t = Al(), e !== null && !Ge ? (Rl(e, n, i), wa(e, n, i)) : (oe && t && ao(n), n.flags |= 1, $e(e, n, a, i), n.child);
  }
  function tf(e, n, a, t, i, o) {
    return mt(n), n.updateQueue = null, a = oh(
      n,
      t,
      a,
      i
    ), sh(e), t = Al(), e !== null && !Ge ? (Rl(e, n, o), wa(e, n, o)) : (oe && t && ao(n), n.flags |= 1, $e(e, n, a, o), n.child);
  }
  function sf(e, n, a, t, i) {
    if (mt(n), n.stateNode === null) {
      var o = It, c = a.contextType;
      typeof c == "object" && c !== null && (o = nn(c)), o = new a(t, o), n.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = Ql, n.stateNode = o, o._reactInternals = n, o = n.stateNode, o.props = t, o.state = n.memoizedState, o.refs = {}, vl(n), c = a.contextType, o.context = typeof c == "object" && c !== null ? nn(c) : It, o.state = n.memoizedState, c = a.getDerivedStateFromProps, typeof c == "function" && (Yl(
        n,
        a,
        c,
        t
      ), o.state = n.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (c = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), c !== o.state && Ql.enqueueReplaceState(o, o.state, null), Ji(n, t, o, i), Ii(), o.state = n.memoizedState), typeof o.componentDidMount == "function" && (n.flags |= 4194308), t = !0;
    } else if (e === null) {
      o = n.stateNode;
      var h = n.memoizedProps, g = St(a, h);
      o.props = g;
      var C = o.context, T = a.contextType;
      c = It, typeof T == "object" && T !== null && (c = nn(T));
      var D = a.getDerivedStateFromProps;
      T = typeof D == "function" || typeof o.getSnapshotBeforeUpdate == "function", h = n.pendingProps !== h, T || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (h || C !== c) && Gh(
        n,
        o,
        t,
        c
      ), Ba = !1;
      var j = n.memoizedState;
      o.state = j, Ji(n, t, o, i), Ii(), C = n.memoizedState, h || j !== C || Ba ? (typeof D == "function" && (Yl(
        n,
        a,
        D,
        t
      ), C = n.memoizedState), (g = Ba || Kh(
        n,
        a,
        g,
        t,
        j,
        C,
        c
      )) ? (T || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (n.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (n.flags |= 4194308), n.memoizedProps = t, n.memoizedState = C), o.props = t, o.state = C, o.context = c, t = g) : (typeof o.componentDidMount == "function" && (n.flags |= 4194308), t = !1);
    } else {
      o = n.stateNode, yl(e, n), c = n.memoizedProps, T = St(a, c), o.props = T, D = n.pendingProps, j = o.context, C = a.contextType, g = It, typeof C == "object" && C !== null && (g = nn(C)), h = a.getDerivedStateFromProps, (C = typeof h == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (c !== D || j !== g) && Gh(
        n,
        o,
        t,
        g
      ), Ba = !1, j = n.memoizedState, o.state = j, Ji(n, t, o, i), Ii();
      var N = n.memoizedState;
      c !== D || j !== N || Ba || e !== null && e.dependencies !== null && so(e.dependencies) ? (typeof h == "function" && (Yl(
        n,
        a,
        h,
        t
      ), N = n.memoizedState), (T = Ba || Kh(
        n,
        a,
        T,
        t,
        j,
        N,
        g
      ) || e !== null && e.dependencies !== null && so(e.dependencies)) ? (C || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(t, N, g), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(
        t,
        N,
        g
      )), typeof o.componentDidUpdate == "function" && (n.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (n.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || c === e.memoizedProps && j === e.memoizedState || (n.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && j === e.memoizedState || (n.flags |= 1024), n.memoizedProps = t, n.memoizedState = N), o.props = t, o.state = N, o.context = g, t = T) : (typeof o.componentDidUpdate != "function" || c === e.memoizedProps && j === e.memoizedState || (n.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && j === e.memoizedState || (n.flags |= 1024), t = !1);
    }
    return o = t, oi(e, n), t = (n.flags & 128) !== 0, o || t ? (o = n.stateNode, a = t && typeof a.getDerivedStateFromError != "function" ? null : o.render(), n.flags |= 1, e !== null && t ? (n.child = xt(
      n,
      e.child,
      null,
      i
    ), n.child = xt(
      n,
      null,
      a,
      i
    )) : $e(e, n, a, i), n.memoizedState = o.state, e = n.child) : e = wa(
      e,
      n,
      i
    ), e;
  }
  function of(e, n, a, t) {
    return ft(), n.flags |= 256, $e(e, n, a, t), n.child;
  }
  var Zl = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function $l(e) {
    return { baseLanes: e, cachePool: Pd() };
  }
  function Pl(e, n, a) {
    return e = e !== null ? e.childLanes & ~a : 0, n && (e |= Nn), e;
  }
  function rf(e, n, a) {
    var t = n.pendingProps, i = !1, o = (n.flags & 128) !== 0, c;
    if ((c = o) || (c = e !== null && e.memoizedState === null ? !1 : (tn.current & 2) !== 0), c && (i = !0, n.flags &= -129), c = (n.flags & 32) !== 0, n.flags &= -33, e === null) {
      if (oe) {
        if (i ? Ya(n) : Qa(), (e = De) ? (e = Np(
          e,
          Bn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (n.memoizedState = {
          dehydrated: e,
          treeContext: Da !== null ? { id: Wn, overflow: ea } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = qd(e), a.return = n, n.child = a, Ie = n, De = null)) : e = null, e === null) throw Ma(n);
        return $c(e) ? n.lanes = 32 : n.lanes = 536870912, null;
      }
      return o = t.children, t = t.fallback, i ? (Qa(), i = n.mode, o = Co(
        { mode: "hidden", children: o },
        i
      ), t = ht(
        t,
        i,
        a,
        null
      ), o.return = n, t.return = n, o.sibling = t, n.child = o, t = n.child, t.memoizedState = $l(a), t.childLanes = Pl(
        e,
        c,
        a
      ), n.memoizedState = Zl, as(null, t)) : (Ya(n), Xl(n, o));
    }
    var h = e.memoizedState;
    if (h !== null) {
      var g = h.dehydrated;
      if (g !== null)
        return dw(
          e,
          n,
          o,
          c,
          t,
          g,
          h,
          a
        );
    }
    return i ? (Qa(), i = t.fallback, o = n.mode, h = e.child, g = h.sibling, t = ma(h, {
      mode: "hidden",
      children: t.children
    }), t.subtreeFlags = h.subtreeFlags & 1206910976, g !== null ? i = ma(g, i) : (i = ht(
      i,
      o,
      a,
      null
    ), i.flags |= 2), i.return = n, t.return = n, t.sibling = i, n.child = t, as(null, t), t = n.child, i = e.child.memoizedState, i === null ? i = $l(a) : (o = i.cachePool, o !== null ? (h = Qe._currentValue, o = o.parent !== h ? { parent: h, pool: h } : o) : o = Pd(), i = {
      baseLanes: i.baseLanes | a,
      cachePool: o
    }), t.memoizedState = i, t.childLanes = Pl(
      e,
      c,
      a
    ), n.memoizedState = Zl, as(e.child, t)) : (Ya(n), a = e.child, e = a.sibling, a = ma(a, {
      mode: "visible",
      children: t.children
    }), a.return = n, a.sibling = null, e !== null && (c = n.deletions, c === null ? (n.deletions = [e], n.flags |= 16) : c.push(e)), n.child = a, n.memoizedState = null, a);
  }
  function Xl(e, n) {
    return n = Co(
      { mode: "visible", children: n },
      e.mode
    ), n.return = e, e.child = n;
  }
  function Co(e, n) {
    return e = gn(22, e, null, n), e.lanes = 0, e;
  }
  function Ao(e, n, a) {
    return xt(n, e.child, null, a), e = Xl(
      n,
      n.pendingProps.children
    ), e.flags |= 2, n.memoizedState = null, e;
  }
  function dw(e, n, a, t, i, o, c, h) {
    if (a)
      return n.flags & 256 ? (Ya(n), n.flags &= -257, Ao(
        e,
        n,
        h
      )) : n.memoizedState !== null ? (Qa(), n.child = e.child, n.flags |= 128, null) : (Qa(), o = i.fallback, c = n.mode, i = Co(
        { mode: "visible", children: i.children },
        c
      ), o = ht(
        o,
        c,
        h,
        null
      ), o.flags |= 2, i.return = n, o.return = n, i.sibling = o, n.child = i, xt(n, e.child, null, h), i = n.child, i.memoizedState = $l(h), i.childLanes = Pl(
        e,
        t,
        h
      ), n.memoizedState = Zl, as(null, i));
    if (Ya(n), $c(o)) {
      if (t = o.nextSibling && o.nextSibling.dataset, t) var g = t.dgst;
      return t = g, t !== "" && (i = Error(u(419)), i.stack = "", i.digest = t, Gi({ value: i, source: null, stack: null })), Ao(
        e,
        n,
        h
      );
    }
    if (Ge || gt(e, n, h, !1), t = (h & e.childLanes) !== 0, Ge || t) {
      if (Ha.current !== null)
        return Ao(
          e,
          n,
          h
        );
      if (t = Te, t !== null && (i = Qu(
        t,
        h
      ), i !== 0 && i !== c.retryLane))
        throw c.retryLane = i, dt(e, i), bn(t, e, i), Gl;
      return Zc(o) || Vo(), Ao(
        e,
        n,
        h
      );
    }
    return Zc(o) ? (n.flags |= 192, n.child = e.child, null) : (e = c.treeContext, De = qn(o.nextSibling), Ie = n, oe = !0, _a = null, Bn = !1, e !== null && Qd(n, e), n = Xl(
      n,
      i.children
    ), n.flags |= 134221824, n);
  }
  function lf(e, n, a) {
    e.lanes |= n;
    var t = e.alternate;
    t !== null && (t.lanes |= n), io(e.return, n, a);
  }
  function cf(e) {
    for (var n = null; e !== null; ) {
      var a = e.alternate;
      a !== null && po(a) === null && (n = e), e = e.sibling;
    }
    return n;
  }
  function Ro(e, n, a, t, i, o) {
    var c = e.memoizedState;
    c === null ? e.memoizedState = {
      isBackwards: n,
      rendering: null,
      renderingStartTime: 0,
      last: t,
      tail: a,
      tailMode: i,
      treeForkCount: o
    } : (c.isBackwards = n, c.rendering = null, c.renderingStartTime = 0, c.last = t, c.tail = a, c.tailMode = i, c.treeForkCount = o);
  }
  function Il(e) {
    var n = e.child;
    for (e.child = null; n !== null; ) {
      var a = n.sibling;
      n.sibling = e.child, e.child = n, n = a;
    }
  }
  function Jl(e, n, a) {
    var t = n.pendingProps, i = t.revealOrder, o = t.tail;
    t = t.children;
    var c = tn.current;
    if (n.flags & 128)
      return Fi(n, c), null;
    var h = (c & 2) !== 0;
    if (h ? (c = c & 1 | 2, n.flags |= 128) : c &= 1, Fi(n, c), i === "backwards" && e !== null ? (Il(e), $e(e, n, t, a), Il(e)) : $e(e, n, t, a), t = oe ? Ki : 0, !h && e !== null && (e.flags & 128) !== 0)
      e: for (e = n.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && lf(e, a, n);
        else if (e.tag === 19)
          lf(e, a, n);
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
        a = cf(n.child), a === null ? (i = n.child, n.child = null) : (i = a.sibling, a.sibling = null, Il(n)), Ro(
          n,
          !0,
          i,
          null,
          o,
          t
        );
        break;
      case "unstable_legacy-backwards":
        for (a = null, i = n.child, n.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && po(e) === null) {
            n.child = i;
            break;
          }
          e = i.sibling, i.sibling = a, a = i, i = e;
        }
        Ro(
          n,
          !0,
          a,
          null,
          o,
          t
        );
        break;
      case "together":
        Ro(
          n,
          !1,
          null,
          null,
          void 0,
          t
        );
        break;
      case "independent":
        n.memoizedState = null;
        break;
      default:
        a = cf(n.child), a === null ? (i = n.child, n.child = null) : (i = a.sibling, a.sibling = null), Ro(
          n,
          !1,
          i,
          a,
          o,
          t
        );
    }
    return n.child;
  }
  function uf(e, n, a) {
    var t = n.pendingProps;
    return Oa(n, n.type, t.value), $e(e, n, t.children, a), n.child;
  }
  function wa(e, n, a) {
    if (e !== null && (n.dependencies = e.dependencies), Za |= n.lanes, (a & n.childLanes) === 0)
      if (e !== null) {
        if (gt(
          e,
          n,
          a,
          !1
        ), (a & n.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && n.child !== e.child)
      throw Error(u(153));
    if (n.child !== null) {
      for (e = n.child, a = ma(e, e.pendingProps), n.child = a, a.return = n; e.sibling !== null; )
        e = e.sibling, a = a.sibling = ma(e, e.pendingProps), a.return = n;
      a.sibling = null;
    }
    return n.child;
  }
  function Fl(e, n) {
    return (e.lanes & n) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && so(e)));
  }
  function hw(e, n, a) {
    switch (n.tag) {
      case 3:
        Ds(n, n.stateNode.containerInfo), Oa(n, Qe, e.memoizedState.cache), ft();
        break;
      case 27:
      case 5:
        zr(n);
        break;
      case 4:
        Ds(n, n.stateNode.containerInfo);
        break;
      case 10:
        Oa(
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
        var t = n.memoizedState;
        if (t !== null) {
          if (t.dehydrated !== null)
            return Ya(n), n.flags |= 128, null;
          t = gt(
            e,
            n,
            a,
            !1
          );
          var i = n.child.childLanes;
          return t || (a & i) !== 0 ? rf(e, n, a) : (Ya(n), e = wa(
            e,
            n,
            a
          ), e !== null ? e.sibling : null);
        }
        Ya(n);
        break;
      case 19:
        if (n.flags & 128)
          return Jl(
            e,
            n,
            a
          );
        if (i = (e.flags & 128) !== 0, t = (a & n.childLanes) !== 0, t || (gt(
          e,
          n,
          a,
          !1
        ), t = (a & n.childLanes) !== 0), i) {
          if (t)
            return Jl(
              e,
              n,
              a
            );
          n.flags |= 128;
        }
        if (i = n.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Fi(n, tn.current), t) break;
        return null;
      case 22:
        return n.lanes = 0, ef(
          e,
          n,
          a,
          n.pendingProps
        );
      case 24:
        Oa(n, Qe, e.memoizedState.cache);
    }
    return wa(e, n, a);
  }
  function df(e, n, a) {
    if (e !== null)
      if (e.memoizedProps !== n.pendingProps)
        Ge = !0;
      else {
        if (!Fl(e, a) && (n.flags & 128) === 0)
          return Ge = !1, hw(
            e,
            n,
            a
          );
        Ge = (e.flags & 131072) !== 0;
      }
    else
      Ge = !1, oe && (n.flags & 1048576) !== 0 && Yd(n, Ki, n.index);
    switch (n.lanes = 0, n.tag) {
      case 16:
        e: {
          var t = n.pendingProps;
          if (e = bt(n.elementType), n.type = e, typeof e == "function")
            sl(e) ? (t = St(e, t), n.tag = 1, n = sf(
              null,
              n,
              e,
              t,
              a
            )) : (n.tag = 0, n = Vl(
              null,
              n,
              e,
              t,
              a
            ));
          else {
            if (e != null) {
              var i = e.$$typeof;
              if (i === H) {
                n.tag = 11, n = Jh(
                  null,
                  n,
                  e,
                  t,
                  a
                );
                break e;
              } else if (i === ke) {
                n.tag = 14, n = Fh(
                  null,
                  n,
                  e,
                  t,
                  a
                );
                break e;
              } else if (i === X) {
                n.tag = 10, n.type = e, n = uf(
                  null,
                  n,
                  a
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
          a
        );
      case 1:
        return t = n.type, i = St(
          t,
          n.pendingProps
        ), sf(
          e,
          n,
          t,
          i,
          a
        );
      case 3:
        e: {
          if (Ds(
            n,
            n.stateNode.containerInfo
          ), e === null) throw Error(u(387));
          t = n.pendingProps;
          var o = n.memoizedState;
          i = o.element, yl(e, n), Ji(n, t, null, a);
          var c = n.memoizedState;
          if (t = c.cache, Oa(n, Qe, t), t !== o.cache && hl(
            n,
            [Qe],
            a,
            !0
          ), Ii(), t = c.element, o.isDehydrated)
            if (o = {
              element: t,
              isDehydrated: !1,
              cache: c.cache
            }, n.updateQueue.baseState = o, n.memoizedState = o, n.flags & 256) {
              n = of(
                e,
                n,
                t,
                a
              );
              break e;
            } else if (t !== i) {
              i = Mn(
                Error(u(424)),
                n
              ), Gi(i), n = of(
                e,
                n,
                t,
                a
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
              for (De = qn(e.firstChild), Ie = n, oe = !0, _a = null, Bn = !0, a = eh(
                n,
                null,
                t,
                a
              ), n.child = a; a; )
                a.flags = a.flags & -3 | 134221824, a = a.sibling;
            }
          else {
            if (ft(), t === i) {
              n = wa(
                e,
                n,
                a
              );
              break e;
            }
            $e(e, n, t, a);
          }
          n = n.child;
        }
        return n;
      case 26:
        return oi(e, n), e === null ? (a = Up(
          n.type,
          null,
          n.pendingProps,
          null
        )) ? n.memoizedState = a : oe || (n.stateNode = gp(
          n.type,
          n.pendingProps,
          Aa.current,
          n
        )) : n.memoizedState = Up(
          n.type,
          e.memoizedProps,
          n.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return zr(n), e === null && oe && (t = n.stateNode = Dp(
          n.type,
          n.pendingProps,
          Aa.current
        ), Ie = n, Bn = !0, i = De, Ia(n.type) ? (Pc = i, De = qn(t.firstChild)) : De = i), $e(
          e,
          n,
          n.pendingProps.children,
          a
        ), oi(e, n), e === null && (n.flags |= 4194304), n.child;
      case 5:
        return e === null && oe && ((i = t = De) && (t = o1(
          t,
          n.type,
          n.pendingProps,
          Bn
        ), t !== null ? (n.stateNode = t, Ie = n, De = qn(t.firstChild), Bn = !1, i = !0) : i = !1), i || Ma(n)), zr(n), i = n.type, o = n.pendingProps, c = e !== null ? e.memoizedProps : null, t = o.children, qc(i, o) ? t = null : c !== null && qc(i, c) && (n.flags |= 32), n.memoizedState !== null && (i = Cl(
          e,
          n,
          nw,
          null,
          null,
          a
        ), ji._currentValue = i), oi(e, n), $e(e, n, t, a), n.child;
      case 6:
        return e === null && oe && ((e = a = De) && (a = r1(
          a,
          n.pendingProps,
          Bn
        ), a !== null ? (n.stateNode = a, Ie = n, De = null, e = !0) : e = !1), e || Ma(n)), null;
      case 13:
        return rf(e, n, a);
      case 4:
        return Ds(
          n,
          n.stateNode.containerInfo
        ), t = n.pendingProps, e === null ? n.child = xt(
          n,
          null,
          t,
          a
        ) : $e(e, n, t, a), n.child;
      case 11:
        return Jh(
          e,
          n,
          n.type,
          n.pendingProps,
          a
        );
      case 7:
        return t = n.pendingProps, oi(e, n), $e(e, n, t, a), n.child;
      case 8:
        return $e(
          e,
          n,
          n.pendingProps.children,
          a
        ), n.child;
      case 12:
        return $e(
          e,
          n,
          n.pendingProps.children,
          a
        ), n.child;
      case 10:
        return uf(e, n, a);
      case 9:
        return i = n.type._context, t = n.pendingProps.children, mt(n), i = nn(i), t = t(i), n.flags |= 1, $e(e, n, t, a), n.child;
      case 14:
        return Fh(
          e,
          n,
          n.type,
          n.pendingProps,
          a
        );
      case 15:
        return Wh(
          e,
          n,
          n.type,
          n.pendingProps,
          a
        );
      case 19:
        return Jl(e, n, a);
      case 31:
        return uw(e, n, a);
      case 22:
        return ef(
          e,
          n,
          a,
          n.pendingProps
        );
      case 24:
        return mt(n), t = nn(Qe), e === null ? (i = gl(), i === null && (i = Te, o = fl(), i.pooledCache = o, o.refCount++, o !== null && (i.pooledCacheLanes |= a), i = o), n.memoizedState = { parent: t, cache: i }, vl(n), Oa(n, Qe, i)) : ((e.lanes & a) !== 0 && (yl(e, n), Ji(n, null, null, a), Ii()), i = e.memoizedState, o = n.memoizedState, i.parent !== t ? (i = { parent: t, cache: t }, n.memoizedState = i, n.lanes === 0 && (n.memoizedState = n.updateQueue.baseState = i), Oa(n, Qe, t)) : (t = o.cache, Oa(n, Qe, t), t !== i.cache && hl(
          n,
          [Qe],
          a,
          !0
        ))), $e(
          e,
          n,
          n.pendingProps.children,
          a
        ), n.child;
      case 30:
        return n.stateNode === null && (n.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), t = n.pendingProps, t.name != null && t.name !== "auto" ? n.flags |= e === null ? 18882560 : 18874368 : oe && ao(n), e !== null && e.memoizedProps.name !== t.name ? n.flags |= 4194816 : oi(e, n), $e(e, n, t.children, a), n.child;
      case 29:
        throw n.pendingProps;
    }
    throw Error(u(156, n.tag));
  }
  function Sa(e) {
    e.flags |= 4;
  }
  function Wl(e, n, a, t, i) {
    var o;
    if ((o = (e.mode & 32) !== 0) && (o = a === null ? Hp(n, t) : Hp(n, t) && (t.src !== a.src || t.srcSet !== a.srcSet)), o) {
      if (e.flags |= 16777216, (i & 335544128) === i)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Zf()) e.flags |= 8192;
        else
          throw kt = co, ml;
    } else e.flags &= -16777217;
  }
  function hf(e, n) {
    if (n.type !== "stylesheet" || (n.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Yp(n))
      if (Zf()) e.flags |= 8192;
      else
        throw kt = co, ml;
  }
  function No(e, n) {
    n !== null && (e.flags |= 4), e.flags & 16384 && (n = e.tag !== 22 ? qu() : 536870912, e.lanes |= n, di |= n);
  }
  function ts(e, n) {
    if (!oe)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var a = e.tail, t = null; a !== null; )
            a.alternate !== null && (t = a), a = a.sibling;
          t === null ? n || e.tail === null ? e.tail = null : e.tail.sibling = null : t.sibling = null;
          break;
        default:
          for (n = e.tail, a = null; n !== null; )
            n.alternate !== null && (a = n), n = n.sibling;
          a === null ? e.tail = null : a.sibling = null;
      }
  }
  function _e(e) {
    var n = e.alternate !== null && e.alternate.child === e.child, a = 0, t = 0;
    if (n)
      for (var i = e.child; i !== null; )
        a |= i.lanes | i.childLanes, t |= i.subtreeFlags & 1206910976, t |= i.flags & 1206910976, i.return = e, i = i.sibling;
    else
      for (i = e.child; i !== null; )
        a |= i.lanes | i.childLanes, t |= i.subtreeFlags, t |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= t, e.childLanes = a, n;
  }
  function fw(e, n, a) {
    var t = n.pendingProps;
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
        return _e(n), null;
      case 1:
        return _e(n), null;
      case 3:
        return a = n.stateNode, t = null, e !== null && (t = e.memoizedState.cache), n.memoizedState.cache !== t && (n.flags |= 2048), ba(Qe), Bt(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (Wt(n) ? Sa(n) : e === null || e.memoizedState.isDehydrated && (n.flags & 256) === 0 || (n.flags |= 1024, ul())), _e(n), null;
      case 26:
        var i = n.type, o = n.memoizedState;
        return e === null ? (Sa(n), o !== null ? (_e(n), hf(n, o)) : (_e(n), Wl(
          n,
          i,
          null,
          t,
          a
        ))) : o ? o !== e.memoizedState ? (Sa(n), _e(n), hf(n, o)) : (_e(n), n.flags &= -16777217) : (e = e.memoizedProps, e !== t && Sa(n), _e(n), Wl(
          n,
          i,
          e,
          t,
          a
        )), null;
      case 27:
        if (_s(n), a = Aa.current, i = n.type, e !== null && n.stateNode != null)
          e.memoizedProps !== t && Sa(n);
        else {
          if (!t) {
            if (n.stateNode === null)
              throw Error(u(166));
            return _e(n), n.subtreeFlags &= -33554433, null;
          }
          e = Jn.current, Wt(n) ? Kd(n) : (e = Dp(i, t, a), n.stateNode = e, Sa(n));
        }
        return _e(n), n.subtreeFlags &= -33554433, null;
      case 5:
        if (_s(n), i = n.type, e !== null && n.stateNode != null)
          e.memoizedProps !== t && Sa(n);
        else {
          if (!t) {
            if (n.stateNode === null)
              throw Error(u(166));
            return _e(n), n.subtreeFlags &= -33554433, null;
          }
          if (o = Jn.current, Wt(n))
            Kd(n);
          else {
            var c = ps(
              Aa.current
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
                    o = typeof t.is == "string" ? c.createElement("select", {
                      is: t.is
                    }) : c.createElement("select"), t.multiple ? o.multiple = !0 : t.size && (o.size = t.size);
                    break;
                  default:
                    o = typeof t.is == "string" ? c.createElement(i, { is: t.is }) : c.createElement(i);
                }
            }
            o[en] = n, o[pn] = t;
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
            e: switch (on(o, i, t), i) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                t = !!t.autoFocus;
                break e;
              case "img":
                t = !0;
                break e;
              default:
                t = !1;
            }
            t && Sa(n);
          }
        }
        return _e(n), n.subtreeFlags &= -33554433, Wl(
          n,
          n.type,
          e === null ? null : e.memoizedProps,
          n.pendingProps,
          a
        ), null;
      case 6:
        if (e && n.stateNode != null)
          e.memoizedProps !== t && Sa(n);
        else {
          if (typeof t != "string" && n.stateNode === null)
            throw Error(u(166));
          if (e = Aa.current, Wt(n)) {
            if (e = n.stateNode, a = n.memoizedProps, t = null, i = Ie, i !== null)
              switch (i.tag) {
                case 27:
                case 5:
                  t = i.memoizedProps;
              }
            e[en] = n, e = !!(e.nodeValue === a || t !== null && t.suppressHydrationWarning === !0 || dp(e.nodeValue, a)), e || Ma(n, !0);
          } else
            e = ps(e).createTextNode(
              t
            ), e[en] = n, n.stateNode = e;
        }
        return _e(n), null;
      case 31:
        if (a = n.memoizedState, e === null || e.memoizedState !== null) {
          if (t = Wt(n), a !== null) {
            if (e === null) {
              if (!t) throw Error(u(318));
              if (e = n.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(557));
              e[en] = n;
            } else
              ft(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            _e(n), e = !1;
          } else
            a = ul(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return n.flags & 256 ? (Cn(n), n) : (Cn(n), null);
          if ((n.flags & 128) !== 0)
            throw Error(u(558));
        }
        return _e(n), null;
      case 13:
        if (t = n.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (i = Wt(n), t !== null && t.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(u(318));
              if (i = n.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(u(317));
              i[en] = n;
            } else
              ft(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            _e(n), i = !1;
          } else
            i = ul(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return n.flags & 256 ? (Cn(n), n) : (Cn(n), null);
        }
        return Cn(n), (n.flags & 128) !== 0 ? (n.lanes = a, n) : (a = t !== null, e = e !== null && e.memoizedState !== null, a && (t = n.child, i = null, t.alternate !== null && t.alternate.memoizedState !== null && t.alternate.memoizedState.cachePool !== null && (i = t.alternate.memoizedState.cachePool.pool), o = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (o = t.memoizedState.cachePool.pool), o !== i && (t.flags |= 2048)), a !== e && a && (n.child.flags |= 8192), No(n, n.updateQueue), _e(n), null);
      case 4:
        return Bt(), e === null && Mc(n.stateNode.containerInfo), n.flags |= 67108864, _e(n), null;
      case 10:
        return ba(n.type), _e(n), null;
      case 19:
        if (jl(n), t = n.memoizedState, t === null) return _e(n), null;
        if (i = (n.flags & 128) !== 0, o = t.rendering, o === null)
          if (i) ts(t, !1);
          else {
            if (Le !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = n.child; e !== null; ) {
                if (o = po(e), o !== null) {
                  for (n.flags |= 128, ts(t, !1), e = o.updateQueue, n.updateQueue = e, No(n, e), n.subtreeFlags = 0, e = a, a = n.child; a !== null; )
                    Ld(a, e), a = a.sibling;
                  return Fi(
                    n,
                    tn.current & 1 | 2
                  ), oe && va(n, t.treeForkCount), n.child;
                }
                e = e.sibling;
              }
            t.tail !== null && xn() > Yo && (n.flags |= 128, i = !0, ts(t, !1), n.lanes = 4194304);
          }
        else {
          if (!i)
            if (e = po(o), e !== null) {
              if (n.flags |= 128, i = !0, e = e.updateQueue, n.updateQueue = e, No(n, e), ts(t, !0), t.tail === null && t.tailMode !== "collapsed" && t.tailMode !== "visible" && !o.alternate && !oe)
                return _e(n), null;
            } else
              2 * xn() - t.renderingStartTime > Yo && a !== 536870912 && (n.flags |= 128, i = !0, ts(t, !1), n.lanes = 4194304);
          t.isBackwards ? (o.sibling = n.child, n.child = o) : (e = t.last, e !== null ? e.sibling = o : n.child = o, t.last = o);
        }
        if (t.tail !== null) {
          e = t.tail;
          e: {
            for (a = e; a !== null; ) {
              if (a.alternate !== null) {
                a = !1;
                break e;
              }
              a = a.sibling;
            }
            a = !0;
          }
          return t.rendering = e, t.tail = e.sibling, t.renderingStartTime = xn(), e.sibling = null, o = tn.current, o = i ? o & 1 | 2 : o & 1, t.tailMode === "visible" || t.tailMode === "collapsed" || !a || oe ? Fi(n, o) : (a = o, Ee(an, n), Ee(tn, a), ln === null && (ln = n)), oe && va(n, t.treeForkCount), e;
        }
        return _e(n), null;
      case 22:
      case 23:
        return Cn(n), wl(), t = n.memoizedState !== null, e !== null ? e.memoizedState !== null !== t && (n.flags |= 8192) : t && (n.flags |= 8192), t ? (a & 536870912) !== 0 && (n.flags & 128) === 0 && (_e(n), n.subtreeFlags & 6 && (n.flags |= 8192)) : _e(n), a = n.updateQueue, a !== null && No(n, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), t = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (t = n.memoizedState.cachePool.pool), t !== a && (n.flags |= 2048), e !== null && We(yt), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), n.memoizedState.cache !== a && (n.flags |= 2048), ba(Qe), _e(n), null;
      case 25:
        return null;
      case 30:
        return n.flags |= 33554432, _e(n), null;
    }
    throw Error(u(156, n.tag));
  }
  function pw(e, n) {
    switch (ll(n), n.tag) {
      case 1:
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 3:
        return ba(Qe), Bt(), e = n.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (n.flags = e & -65537 | 128, n) : null;
      case 26:
      case 27:
      case 5:
        return _s(n), null;
      case 31:
        if (n.memoizedState !== null) {
          if (Cn(n), n.alternate === null)
            throw Error(u(340));
          ft();
        }
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 13:
        if (Cn(n), e = n.memoizedState, e !== null && e.dehydrated !== null) {
          if (n.alternate === null)
            throw Error(u(340));
          ft();
        }
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 19:
        return jl(n), e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, e = n.memoizedState, e !== null && (e.rendering = null, e.tail = null), n.flags |= 4, n) : null;
      case 4:
        return Bt(), null;
      case 10:
        return ba(n.type), null;
      case 22:
      case 23:
        return Cn(n), wl(), e !== null && We(yt), e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 24:
        return ba(Qe), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function ff(e, n) {
    switch (ll(n), n.tag) {
      case 3:
        ba(Qe), Bt();
        break;
      case 26:
      case 27:
      case 5:
        _s(n);
        break;
      case 4:
        Bt();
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
        ba(n.type);
        break;
      case 22:
      case 23:
        Cn(n), wl(), e !== null && We(yt);
        break;
      case 24:
        ba(Qe);
    }
  }
  function is(e, n) {
    try {
      var a = n.updateQueue, t = a !== null ? a.lastEffect : null;
      if (t !== null) {
        var i = t.next;
        a = i;
        do {
          if ((a.tag & e) === e) {
            t = void 0;
            var o = a.create, c = a.inst;
            t = o(), c.destroy = t;
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (h) {
      Ce(n, n.return, h);
    }
  }
  function Ka(e, n, a) {
    try {
      var t = n.updateQueue, i = t !== null ? t.lastEffect : null;
      if (i !== null) {
        var o = i.next;
        t = o;
        do {
          if ((t.tag & e) === e) {
            var c = t.inst, h = c.destroy;
            if (h !== void 0) {
              c.destroy = void 0, i = n;
              var g = a, C = h;
              try {
                C();
              } catch (T) {
                Ce(
                  i,
                  g,
                  T
                );
              }
            }
          }
          t = t.next;
        } while (t !== o);
      }
    } catch (T) {
      Ce(n, n.return, T);
    }
  }
  function pf(e) {
    var n = e.updateQueue;
    if (n !== null) {
      var a = e.stateNode;
      try {
        ah(n, a);
      } catch (t) {
        Ce(e, e.return, t);
      }
    }
  }
  function gf(e, n, a) {
    a.props = St(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (t) {
      Ce(e, n, t);
    }
  }
  function na(e, n) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var t = e.stateNode;
            break;
          case 30:
            var i = e.stateNode, o = pa(e.memoizedProps, i);
            (i.ref === null || i.ref.name !== o) && (i.ref = wp(o)), t = i.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var c = new En(e);
              y(
                e.child,
                !1,
                i1,
                c,
                void 0,
                void 0
              ), e.stateNode = c;
            }
            t = e.stateNode;
            break;
          default:
            t = e.stateNode;
        }
        typeof a == "function" ? e.refCleanup = a(t) : a.current = t;
      }
    } catch (h) {
      Ce(e, n, h);
    }
  }
  function sn(e, n) {
    var a = e.ref, t = e.refCleanup;
    if (a !== null)
      if (typeof t == "function")
        try {
          t();
        } catch (i) {
          Ce(e, n, i);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (i) {
          Ce(e, n, i);
        }
      else a.current = null;
  }
  function To(e, n) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && n !== null)
      for (var a = 0; a < n.length; a++)
        Rp(
          e.stateNode,
          n[a]
        );
  }
  function mf(e) {
    for (var n = e.return; n !== null && (nc(n) && Rp(e.stateNode, n.stateNode), !ec(n)); )
      n = n.return;
  }
  function ss(e) {
    for (var n = e.return; n !== null && (nc(n) && s1(e.stateNode, n.stateNode), !ec(n)); )
      n = n.return;
  }
  function ec(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function nc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function ac(e) {
    var n = e.type, a = e.memoizedProps, t = e.stateNode;
    try {
      e: switch (n) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && t.focus();
          break e;
        case "img":
          a.src ? t.src = a.src : a.srcSet && (t.srcset = a.srcSet);
      }
    } catch (i) {
      Ce(e, e.return, i);
    }
  }
  function tc(e, n, a) {
    try {
      var t = e.stateNode;
      Hw(t, e.type, a, n), t[pn] = n;
    } catch (i) {
      Ce(e, e.return, i);
    }
  }
  function vf(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Ia(e.type) || e.tag === 4;
  }
  function ic(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || vf(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Ia(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function sc(e, n, a, t) {
    var i = e.tag;
    if (i === 5 || i === 6)
      i = e.stateNode, n ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(i, n) : (n = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, n.appendChild(i), a = a._reactRootContainer, a != null || n.onclick !== null || (n.onclick = Fn)), To(e, t), be = !0;
    else if (i !== 4 && (i === 27 && (To(e, t), t = null, Ia(e.type) && (a = e.stateNode, n = null)), e = e.child, e !== null))
      for (sc(
        e,
        n,
        a,
        t
      ), e = e.sibling; e !== null; )
        sc(
          e,
          n,
          a,
          t
        ), e = e.sibling;
  }
  function Eo(e, n, a, t) {
    var i = e.tag;
    if (i === 5 || i === 6)
      i = e.stateNode, n ? a.insertBefore(i, n) : a.appendChild(i), To(e, t), be = !0;
    else if (i !== 4 && (i === 27 && (To(e, t), t = null, Ia(e.type) && (a = e.stateNode)), e = e.child, e !== null))
      for (Eo(
        e,
        n,
        a,
        t
      ), e = e.sibling; e !== null; )
        Eo(
          e,
          n,
          a,
          t
        ), e = e.sibling;
  }
  function yf(e) {
    var n = e.stateNode, a = e.memoizedProps;
    try {
      for (var t = e.type, i = n.attributes; i.length; )
        n.removeAttributeNode(i[0]);
      on(n, t, a), n[en] = e, n[pn] = a;
    } catch (o) {
      Ce(e, e.return, o);
    }
  }
  var Do = !1, An = null;
  function bf(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Do = !0);
  }
  var aa = null;
  function kf() {
    var e = aa;
    return aa = null, e;
  }
  var mn = 0;
  function ri(e, n, a, t, i) {
    return mn = 0, xf(
      e.child,
      n,
      a,
      t,
      i
    );
  }
  function xf(e, n, a, t, i) {
    for (var o = !1; e !== null; ) {
      if (e.tag === 5) {
        var c = e.stateNode;
        if (t !== null) {
          var h = Qc(c);
          t.push(h), h.view && (o = !0);
        } else
          o || Qc(c).view && (o = !0);
        Do = !0, kp(
          c,
          mn === 0 ? n : n + "_" + mn,
          a
        ), mn++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i || xf(
        e.child,
        n,
        a,
        t,
        i
      ) && (o = !0));
      e = e.sibling;
    }
    return o;
  }
  function ta(e, n) {
    for (; e !== null; )
      e.tag === 5 ? xp(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || ta(
        e.child,
        n
      )), e = e.sibling;
  }
  function _o(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (_o(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var n = e.memoizedProps;
          if (n.name == null || n.name === "auto")
            throw Error(u(544));
          var a = n.name;
          n = ga(n.default, n.share), n !== "none" && (ri(
            e,
            a,
            n,
            null,
            !1
          ) || ta(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function oc(e, n) {
    if (e.tag === 30) {
      var a = e.stateNode, t = e.memoizedProps, i = pa(t, a), o = ga(
        t.default,
        a.paired ? t.share : t.enter
      );
      o !== "none" ? ri(e, i, o, null, !1) ? (_o(e), a.paired || n || gi(e, t.onEnter)) : ta(e.child, !1) : _o(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        oc(e, n), e = e.sibling;
    else _o(e);
  }
  function rc(e) {
    if (An !== null && An.size !== 0) {
      var n = An;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var a = e.memoizedProps, t = a.name;
              if (t != null && t !== "auto") {
                var i = n.get(t);
                if (i !== void 0) {
                  var o = ga(
                    a.default,
                    a.share
                  );
                  if (o !== "none" && (ri(
                    e,
                    t,
                    o,
                    null,
                    !1
                  ) ? (o = e.stateNode, i.paired = o, o.paired = i, gi(e, a.onShare)) : ta(e.child, !1)), n.delete(t), n.size === 0) break;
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
      var n = e.memoizedProps, a = pa(n, e.stateNode), t = An !== null ? An.get(a) : void 0, i = ga(
        n.default,
        t !== void 0 ? n.share : n.exit
      );
      i !== "none" && (ri(e, a, i, null, !1) ? t !== void 0 ? (i = e.stateNode, t.paired = i, i.paired = t, An.delete(a), gi(e, n.onShare)) : gi(e, n.onExit) : ta(e.child, !1)), An !== null && rc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        lc(e), e = e.sibling;
    else
      An !== null && rc(e);
  }
  function wf(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, a = pa(n, e.stateNode);
        n = ga(n.default, n.update), e.flags &= -5, n !== "none" && ri(
          e,
          a,
          n,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && wf(e);
      e = e.sibling;
    }
  }
  function cc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var n = e.stateNode;
            n.paired !== null && (n.paired = null, ta(e.child, !1));
          }
          cc(e);
        }
        e = e.sibling;
      }
  }
  function Mo(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, ta(e.child, !1), cc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Mo(e), e = e.sibling;
    else cc(e);
  }
  function Sf(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? ta(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Sf(e), e = e.sibling;
  }
  function uc(e, n, a, t, i, o, c) {
    for (var h = !1; n !== null; ) {
      if (n.tag === 5) {
        var g = n.stateNode;
        if (o !== null && mn < o.length) {
          var C = o[mn], T = Qc(g);
          (C.view || T.view) && (h = !0);
          var D;
          if (D = (e.flags & 4) === 0)
            if (T.clip) D = !0;
            else {
              D = C.rect;
              var j = T.rect;
              D = D.y !== j.y || D.x !== j.x || D.height !== j.height || D.width !== j.width;
            }
          D && (e.flags |= 4), T.abs ? T = !C.abs : (C = C.rect, T = T.rect, T = C.height !== T.height || C.width !== T.width), T && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && kp(
          g,
          mn === 0 ? a : a + "_" + mn,
          i
        ), h && (e.flags & 4) !== 0 || (aa === null && (aa = []), aa.push(
          g,
          mn === 0 ? t : t + "_" + mn,
          n.memoizedProps
        )), mn++;
      } else (n.tag !== 22 || n.memoizedState === null) && (n.tag === 30 && c ? e.flags |= n.flags & 32 : uc(
        e,
        n.child,
        a,
        t,
        i,
        o,
        c
      ) && (h = !0));
      n = n.sibling;
    }
    return h;
  }
  function jf(e, n) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var a = e.memoizedProps, t = e.stateNode, i = pa(a, t), o = ga(a.default, a.update), c;
        c = e.memoizedState, e.memoizedState = null, t = e;
        var h = e.child;
        mn = 0, i = uc(
          t,
          h,
          i,
          i,
          o,
          c,
          !1
        ), (e.flags & 4) !== 0 && i && gi(e, a.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && jf(e);
      e = e.sibling;
    }
  }
  var Je = !1, Se = !1, ia = !1, dc = !1, zf = typeof WeakSet == "function" ? WeakSet : Set, Fe = null, sa = !1, os = !1, Oo = !1, hc = !1;
  function gw(e, n, a) {
    if (e = e.containerInfo, Bc = zi, e = Rd(e), Fr(e)) {
      if ("selectionStart" in e)
        var t = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          t = (t = e.ownerDocument) && t.defaultView || window;
          var i = t.getSelection && t.getSelection();
          if (i && i.rangeCount !== 0) {
            t = i.anchorNode;
            var o = i.anchorOffset, c = i.focusNode;
            i = i.focusOffset;
            try {
              t.nodeType, c.nodeType;
            } catch {
              t = null;
              break e;
            }
            var h = 0, g = -1, C = -1, T = 0, D = 0, j = e, N = null;
            n: for (; ; ) {
              for (var q; j !== t || o !== 0 && j.nodeType !== 3 || (g = h + o), j !== c || i !== 0 && j.nodeType !== 3 || (C = h + i), j.nodeType === 3 && (h += j.nodeValue.length), (q = j.firstChild) !== null; )
                N = j, j = q;
              for (; ; ) {
                if (j === e) break n;
                if (N === t && ++T === o && (g = h), N === c && ++D === i && (C = h), (q = j.nextSibling) !== null) break;
                j = N, N = j.parentNode;
              }
              j = q;
            }
            t = g === -1 || C === -1 ? null : { start: g, end: C };
          } else t = null;
        }
      t = t || { start: 0, end: 0 };
    } else t = null;
    for (Lc = { focusedElem: e, selectionRange: t }, zi = !1, a = (a & 335544064) === a, Fe = n, n = a ? 9270 : 1024; Fe !== null; ) {
      if (e = Fe, a && (t = e.deletions, t !== null))
        for (o = 0; o < t.length; o++)
          a && lc(t[o]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        a && bf(e), Uo(a);
      else {
        if (e.tag === 22) {
          if (t = e.alternate, e.memoizedState !== null) {
            t !== null && t.memoizedState === null && a && lc(t), Uo(a);
            continue;
          } else if (t !== null && t.memoizedState !== null) {
            a && bf(e), Uo(a);
            continue;
          }
        }
        t = e.child, (e.subtreeFlags & n) !== 0 && t !== null ? (t.return = e, Fe = t) : (a && wf(e), Uo(a));
      }
    }
    An = null;
  }
  function Uo(e) {
    for (; Fe !== null; ) {
      var n = Fe, a = e, t = n.alternate, i = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((i & 1024) !== 0 && t !== null) {
            a = void 0, i = t.memoizedProps, t = t.memoizedState;
            var o = n.stateNode;
            try {
              var c = St(
                n.type,
                i
              );
              a = o.getSnapshotBeforeUpdate(
                c,
                t
              ), o.__reactInternalSnapshotBeforeUpdate = a;
            } catch (h) {
              Ce(n, n.return, h);
            }
          }
          break;
        case 3:
          if ((i & 1024) !== 0) {
            if (t = n.stateNode.containerInfo, a = t.nodeType, a === 9)
              Vc(t);
            else if (a === 1)
              switch (t.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Vc(t);
                  break;
                default:
                  t.textContent = "";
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
          a && t !== null && (a = pa(
            t.memoizedProps,
            t.stateNode
          ), i = n.memoizedProps, i = ga(i.default, i.update), i !== "none" && ri(
            t,
            a,
            i,
            t.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((i & 1024) !== 0) throw Error(u(163));
      }
      if (t = n.sibling, t !== null) {
        t.return = n.return, Fe = t;
        break;
      }
      Fe = n.return;
    }
  }
  function Cf(e, n, a) {
    var t = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        oa(e, a), t & 4 && is(5, a);
        break;
      case 1:
        if (oa(e, a), t & 4)
          if (e = a.stateNode, n === null)
            try {
              e.componentDidMount();
            } catch (c) {
              Ce(a, a.return, c);
            }
          else {
            var i = St(
              a.type,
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
                a,
                a.return,
                c
              );
            }
          }
        t & 64 && pf(a), t & 512 && na(a, a.return);
        break;
      case 3:
        if (oa(e, a), t & 64 && (e = a.updateQueue, e !== null)) {
          if (n = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                n = a.child.stateNode;
                break;
              case 1:
                n = a.child.stateNode;
            }
          try {
            ah(e, n);
          } catch (c) {
            Ce(a, a.return, c);
          }
        }
        break;
      case 27:
        n === null && t & 4 && yf(a);
      case 26:
      case 5:
        oa(e, a), n === null && t & 4 && ac(a), t & 512 && na(a, a.return);
        break;
      case 12:
        oa(e, a);
        break;
      case 31:
        oa(e, a), t & 4 && Tf(e, a);
        break;
      case 13:
        oa(e, a), t & 4 && Ef(e, a), t & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = Aw.bind(
          null,
          a
        ), l1(e, a))));
        break;
      case 22:
        if (t = a.memoizedState !== null || Je, !t) {
          var o = n !== null && n.memoizedState !== null || Se;
          n = Je, i = Se, Je = t, (Se = o) && !i ? (t = 2, (a.subtreeFlags & 8772) !== 0 && (t |= 1), Zn(
            e,
            a,
            t
          )) : oa(e, a), Je = n, Se = i;
        }
        break;
      case 30:
        oa(e, a), t & 512 && na(a, a.return);
        break;
      case 7:
        t & 512 && na(a, a.return);
      default:
        oa(e, a);
    }
  }
  function fc(e, n) {
    for (e = e.child; e !== null; )
      Af(e, n), e = e.sibling;
  }
  function Af(e, n) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var a = e.stateNode;
          if (n) {
            var t = a.style;
            typeof t.setProperty == "function" ? t.setProperty("display", "none", "important") : t.display = "none";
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
          var h = e.stateNode;
          n ? bp(h, !0) : bp(e.stateNode, !1);
        } catch (g) {
          Ce(e, e.return, g);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && fc(e, n);
        break;
      default:
        fc(e, n);
    }
  }
  function pc(e, n) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var a = e, t = n;
          switch (a.tag) {
            case 4:
              Af(a, t);
              break e;
            case 22:
              a.memoizedState === null && pc(a, t);
              break e;
            default:
              pc(a, t);
          }
        }
        e = e.sibling;
      }
  }
  function Rf(e) {
    var n = e.alternate;
    n !== null && (e.alternate = null, Rf(n)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (n = e.stateNode, n !== null && Hs(n)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Oe = null, vn = !1;
  function Gn(e, n, a) {
    for (a = a.child; a !== null; )
      Nf(e, n, a), a = a.sibling;
  }
  function Nf(e, n, a) {
    if (wn && typeof wn.onCommitFiberUnmount == "function")
      try {
        wn.onCommitFiberUnmount(Ni, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        Se || sn(a, n), Gn(
          e,
          n,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && !Se && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        Se || sn(a, n), ss(a);
        var t = Oe, i = vn;
        Ia(a.type) && (Oe = a.stateNode, vn = !1), Gn(
          e,
          n,
          a
        ), _p(
          a.stateNode,
          a.type,
          a.memoizedProps
        ), Oe = t, vn = i;
        break;
      case 5:
        Se || sn(a, n), ss(a);
      case 6:
        if (a.tag === 6 && ss(a), t = Oe, i = vn, Oe = null, Gn(
          e,
          n,
          a
        ), Oe = t, vn = i, Oe !== null)
          if (vn)
            try {
              (Oe.nodeType === 9 ? Oe.body : Oe.nodeName === "HTML" ? Oe.ownerDocument.body : Oe).removeChild(a.stateNode), be = !0;
            } catch (o) {
              Ce(
                a,
                n,
                o
              );
            }
          else
            try {
              Oe.removeChild(a.stateNode), be = !0;
            } catch (o) {
              Ce(
                a,
                n,
                o
              );
            }
        break;
      case 18:
        Oe !== null && (vn ? (e = Oe, yp(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), Ci(e)) : yp(Oe, a.stateNode));
        break;
      case 4:
        t = Oe, i = vn, Oe = a.stateNode.containerInfo, vn = !0, Gn(
          e,
          n,
          a
        ), Oe = t, vn = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ka(2, a, n), Se || Ka(4, a, n), Gn(
          e,
          n,
          a
        );
        break;
      case 1:
        Se || (sn(a, n), t = a.stateNode, typeof t.componentWillUnmount == "function" && gf(
          a,
          n,
          t
        )), Gn(
          e,
          n,
          a
        );
        break;
      case 21:
        Gn(
          e,
          n,
          a
        );
        break;
      case 22:
        Se = (t = Se) || a.memoizedState !== null, Gn(
          e,
          n,
          a
        ), Se = t;
        break;
      case 30:
        sn(a, n), Gn(
          e,
          n,
          a
        );
        break;
      case 7:
        Se || sn(a, n), Gn(
          e,
          n,
          a
        );
        break;
      default:
        Gn(
          e,
          n,
          a
        );
    }
  }
  function Tf(e, n) {
    if (n.memoizedState === null && (e = n.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Ci(e);
      } catch (a) {
        Ce(n, n.return, a);
      }
    }
  }
  function Ef(e, n) {
    if (n.memoizedState === null && (e = n.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Ci(e);
      } catch (a) {
        Ce(n, n.return, a);
      }
  }
  function mw(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var n = e.stateNode;
        return n === null && (n = e.stateNode = new zf()), n;
      case 22:
        return e = e.stateNode, n = e._retryCache, n === null && (n = e._retryCache = new zf()), n;
      default:
        throw Error(u(435, e.tag));
    }
  }
  function Bo(e, n) {
    var a = mw(e);
    n.forEach(function(t) {
      if (!a.has(t)) {
        a.add(t);
        var i = Rw.bind(null, e, t);
        t.then(i, i);
      }
    });
  }
  function hn(e, n, a) {
    var t = n.deletions;
    if (t !== null)
      for (var i = 0; i < t.length; i++) {
        var o = t[i], c = e, h = n, g = h;
        e: for (; g !== null; ) {
          switch (g.tag) {
            case 27:
              if (Ia(g.type)) {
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
        Nf(c, h, o), Oe = null, vn = !1, c = o.alternate, c !== null && (c.return = null), o.return = null;
      }
    if (n.subtreeFlags & 13886)
      for (n = n.child; n !== null; )
        Df(n, e, a), n = n.sibling;
  }
  var Vn = null;
  function Df(e, n, a) {
    var t = e.alternate, i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (i & 4 && (t = e.updateQueue, t = t !== null ? t.events : null, t !== null))
          for (var o = 0; o < t.length; o++) {
            var c = t[o];
            c.ref.impl = c.nextImpl;
          }
        hn(n, e, a), fn(e), i & 4 && (Ka(3, e, e.return), is(3, e), Ka(5, e, e.return));
        break;
      case 1:
        hn(n, e, a), fn(e), i & 512 && (Se || t === null || sn(t, t.return)), i & 64 && Je && (e = e.updateQueue, e !== null && (n = e.callbacks, n !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? n : a.concat(n))));
        break;
      case 26:
        if (o = Vn, hn(n, e, a), fn(e), i & 512 && (Se || t === null || sn(t, t.return)), i & 4)
          if (i = t !== null ? t.memoizedState : null, a = e.memoizedState, t === null)
            if (a === null)
              if (e.stateNode === null)
                if (Je)
                  e.stateNode = gp(
                    e.type,
                    e.memoizedProps,
                    n.containerInfo,
                    e
                  );
                else {
                  e: {
                    n = e.type, a = e.memoizedProps, i = o.ownerDocument || o;
                    n: switch (n) {
                      case "title":
                        t = i.getElementsByTagName("title")[0], (!t || t[Di] || t[en] || t.namespaceURI === "http://www.w3.org/2000/svg" || t.hasAttribute("itemprop")) && (t = i.createElement(n), i.head.insertBefore(
                          t,
                          i.querySelector("head > title")
                        )), on(t, n, a), t[en] = e, Xe(t), n = t;
                        break e;
                      case "link":
                        if (o = qp(
                          "link",
                          "href",
                          i
                        ).get(n + (a.href || ""))) {
                          for (c = 0; c < o.length; c++)
                            if (t = o[c], t.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && t.getAttribute("rel") === (a.rel == null ? null : a.rel) && t.getAttribute("title") === (a.title == null ? null : a.title) && t.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                              o.splice(c, 1);
                              break n;
                            }
                        }
                        t = i.createElement(n), on(t, n, a), i.head.appendChild(t);
                        break;
                      case "meta":
                        if (o = qp(
                          "meta",
                          "content",
                          i
                        ).get(n + (a.content || ""))) {
                          for (c = 0; c < o.length; c++)
                            if (t = o[c], t.getAttribute("content") === (a.content == null ? null : "" + a.content) && t.getAttribute("name") === (a.name == null ? null : a.name) && t.getAttribute("property") === (a.property == null ? null : a.property) && t.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && t.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                              o.splice(c, 1);
                              break n;
                            }
                        }
                        t = i.createElement(n), on(t, n, a), i.head.appendChild(t);
                        break;
                      default:
                        throw Error(u(468, n));
                    }
                    t[en] = e, Xe(t), n = t;
                  }
                  e.stateNode = n;
                }
              else
                Je || Fc(o, e.type, e.stateNode);
            else
              e.stateNode = Lp(
                o,
                a,
                e.memoizedProps
              );
          else
            i !== a ? (i === null ? (n = t.stateNode, n === null || Se || n.parentNode.removeChild(n)) : i.count--, a === null ? Je || Fc(o, e.type, e.stateNode) : Lp(o, a, e.memoizedProps)) : a === null && e.stateNode !== null && tc(
              e,
              e.memoizedProps,
              t.memoizedProps
            );
        break;
      case 27:
        hn(n, e, a), fn(e), i & 512 && (Se || t === null || sn(t, t.return)), t !== null && i & 4 && tc(
          e,
          e.memoizedProps,
          t.memoizedProps
        );
        break;
      case 5:
        if (o = ia, ia = !1, hn(n, e, a), ia = o, fn(e), i & 512 && (Se || t === null || sn(t, t.return)), e.flags & 32) {
          n = e.stateNode;
          try {
            Kt(n, ""), be = !0;
          } catch (T) {
            Ce(e, e.return, T);
          }
        }
        i & 4 && e.stateNode != null && (n = e.memoizedProps, tc(
          e,
          n,
          t !== null ? t.memoizedProps : n
        )), i & 1024 && (dc = !0);
        break;
      case 6:
        if (hn(n, e, a), fn(e), i & 4) {
          if (e.stateNode === null)
            throw Error(u(162));
          n = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = n, be = !0;
          } catch (T) {
            Ce(e, e.return, T);
          }
        }
        break;
      case 3:
        if (be = !1, Fo = null, o = Vn, Vn = gs(n.containerInfo), hn(n, e, a), Vn = o, fn(e), i & 4 && t !== null && t.memoizedState.isDehydrated)
          try {
            Ci(n.containerInfo);
          } catch (T) {
            Ce(e, e.return, T);
          }
        dc && (dc = !1, _f(e)), be = !1;
        break;
      case 4:
        i = ia, ia = Je, t = Fu(), o = Vn, Vn = gs(
          e.stateNode.containerInfo
        ), hn(n, e, a), fn(e), Vn = o, be && os && (Oo = !0), be = t, ia = i;
        break;
      case 12:
        hn(n, e, a), fn(e);
        break;
      case 31:
        hn(n, e, a), fn(e), i & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Bo(e, n)));
        break;
      case 13:
        hn(n, e, a), fn(e), e.child.flags & 8192 && e.memoizedState !== null != (t !== null && t.memoizedState !== null) && (Ho = xn()), i & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Bo(e, n)));
        break;
      case 22:
        o = e.memoizedState !== null, c = t !== null && t.memoizedState !== null;
        var h = Je, g = Se, C = ia;
        Je = h || o, ia = C || o, Se = g || c, hn(n, e, a), Se = g, ia = C, Je = h, fn(e), i & 8192 && (n = e.stateNode, n._visibility = o ? n._visibility & -2 : n._visibility | 1, !o || t === null || c || Je || Se || (n = c || Se, a = Je, t = Se, Je = o || Je, Se = n, Ga(e, 2), Je = a, Se = t), !o && ia || fc(e, o)), i & 4 && (n = e.updateQueue, n !== null && (a = n.retryQueue, a !== null && (n.retryQueue = null, Bo(e, a))));
        break;
      case 19:
        hn(n, e, a), fn(e), i & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Bo(e, n)));
        break;
      case 30:
        i & 512 && (Se || t === null || sn(t, t.return)), i = Fu(), o = os, c = (a & 335544064) === a, h = e.memoizedProps, os = c && ga(
          h.default,
          h.update
        ) !== "none", hn(n, e, a), fn(e), c && t !== null && be && (e.flags |= 4), os = o, be = i;
        break;
      case 21:
        break;
      case 7:
        i & 512 && (Se || t === null || sn(t, t.return)), t && t.stateNode !== null && (t.stateNode._fragmentFiber = e);
      default:
        hn(n, e, a), fn(e);
    }
  }
  function fn(e) {
    var n = e.flags;
    if (n & 2) {
      try {
        for (var a, t = e.return; t !== null; ) {
          if (vf(t)) {
            a = t;
            break;
          }
          t = t.return;
        }
        t = null;
        for (var i = e.return; i !== null; ) {
          if (nc(i)) {
            var o = i.stateNode;
            t === null ? t = [o] : t.push(o);
          }
          if (ec(i)) break;
          i = i.return;
        }
        var c = t;
        if (a == null) throw Error(u(160));
        switch (a.tag) {
          case 27:
            var h = a.stateNode, g = ic(e);
            Eo(
              e,
              g,
              h,
              c
            );
            break;
          case 5:
            var C = a.stateNode;
            a.flags & 32 && (Kt(C, ""), a.flags &= -33);
            var T = ic(e);
            Eo(
              e,
              T,
              C,
              c
            );
            break;
          case 3:
          case 4:
            var D = a.stateNode.containerInfo, j = ic(e);
            sc(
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
  function _f(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var n = e;
        _f(n), n.tag === 5 && n.flags & 1024 && (n = n.stateNode, zi = !0, n.reset(), zi = !1), e = e.sibling;
      }
  }
  function li(e, n) {
    if (n.subtreeFlags & 9270)
      for (n = n.child; n !== null; )
        Mf(n, e), n = n.sibling;
    else jf(n);
  }
  function Mf(e, n) {
    var a = e.alternate;
    if (a === null) oc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (hc = sa = !1, kf(), li(n, e), !sa && !Oo) {
            if (e = aa, e !== null)
              for (var t = 0; t < e.length; t += 3) {
                a = e[t];
                var i = e[t + 1];
                xp(a, e[t + 2]), a = a.ownerDocument.documentElement, a !== null && a.animate(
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
            )), hc = !0;
          }
          aa = null;
          break;
        case 5:
          li(n, e);
          break;
        case 4:
          t = sa, sa = !1, li(n, e), sa && (Oo = !0), sa = t;
          break;
        case 22:
          e.memoizedState === null && (a.memoizedState !== null ? oc(e, !1) : li(n, e));
          break;
        case 30:
          t = sa, i = kf(), sa = !1, li(n, e), sa && (e.flags |= 4);
          var o = e.memoizedProps, c = e.stateNode;
          n = pa(o, c), c = pa(a.memoizedProps, c);
          var h = ga(o.default, o.update);
          h === "none" ? n = !1 : (o = a.memoizedState, a.memoizedState = null, a = e.child, mn = 0, n = uc(
            e,
            a,
            n,
            c,
            h,
            o,
            !0
          ), mn !== (o === null ? 0 : o.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && n ? (gi(
            e,
            e.memoizedProps.onUpdate
          ), aa = i) : i !== null && (i.push.apply(i, aa), aa = i), sa = (e.flags & 32) !== 0 ? !0 : t;
          break;
        default:
          li(n, e);
      }
  }
  function oa(e, n) {
    if (n.subtreeFlags & 8772)
      for (n = n.child; n !== null; )
        Cf(e, n.alternate, n), n = n.sibling;
  }
  function Ga(e, n) {
    for (e = e.child; e !== null; ) {
      var a = e, t = n;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ka(4, a, a.return), Ga(
            a,
            t
          );
          break;
        case 1:
          sn(a, a.return);
          var i = a.stateNode;
          typeof i.componentWillUnmount == "function" && gf(
            a,
            a.return,
            i
          ), Ga(
            a,
            t
          );
          break;
        case 27:
          (t & 2) !== 0 && _p(
            a.stateNode,
            a.type,
            a.memoizedProps
          );
        case 5:
          sn(a, a.return), a.tag !== 5 && a.tag !== 27 || ss(a), Ga(
            a,
            t
          );
          break;
        case 6:
          ss(a);
          break;
        case 26:
          sn(a, a.return), i = a.stateNode, a.memoizedState !== null || i === null || Se || i.parentNode.removeChild(i), Ga(
            a,
            t
          );
          break;
        case 22:
          a.memoizedState === null && Ga(
            a,
            t
          );
          break;
        case 30:
          sn(a, a.return), Ga(
            a,
            t
          );
          break;
        case 7:
          sn(a, a.return);
        default:
          Ga(
            a,
            t
          );
      }
      e = e.sibling;
    }
  }
  function Zn(e, n, a) {
    for (a = (n.subtreeFlags & 8772) !== 0 ? a : a & -2, n = n.child; n !== null; ) {
      var t = n.alternate, i = e, o = n, c = o.flags, h = (a & 1) !== 0;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          Zn(
            i,
            o,
            a
          ), is(4, o);
          break;
        case 1:
          if (Zn(
            i,
            o,
            a
          ), t = o, i = t.stateNode, typeof i.componentDidMount == "function")
            try {
              i.componentDidMount();
            } catch (T) {
              Ce(t, t.return, T);
            }
          if (t = o, i = t.updateQueue, i !== null) {
            var g = t.stateNode;
            try {
              var C = i.shared.hiddenCallbacks;
              if (C !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < C.length; i++)
                  nh(C[i], g);
            } catch (T) {
              Ce(t, t.return, T);
            }
          }
          h && c & 64 && pf(o), na(o, o.return);
          break;
        case 27:
          (a & 2) !== 0 && yf(o);
        case 5:
          o.tag !== 5 && o.tag !== 27 || mf(o), Zn(
            i,
            o,
            a
          ), h && t === null && c & 4 && ac(o), na(o, o.return);
          break;
        case 6:
          mf(o);
          break;
        case 26:
          g = o.stateNode, o.memoizedState !== null || g === null || Je || Fc(
            gs(g.ownerDocument),
            o.type,
            g
          ), Zn(
            i,
            o,
            a
          ), h && t === null && c & 4 && ac(o), na(o, o.return);
          break;
        case 12:
          Zn(
            i,
            o,
            a
          );
          break;
        case 31:
          Zn(
            i,
            o,
            a
          ), h && c & 4 && Tf(i, o);
          break;
        case 13:
          Zn(
            i,
            o,
            a
          ), h && c & 4 && Ef(i, o);
          break;
        case 22:
          o.memoizedState === null && Zn(
            i,
            o,
            a
          ), na(o, o.return);
          break;
        case 30:
          Zn(
            i,
            o,
            a
          ), na(o, o.return);
          break;
        case 7:
          na(o, o.return);
        default:
          Zn(
            i,
            o,
            a
          );
      }
      n = n.sibling;
    }
  }
  function gc(e, n) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (e = n.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && Vi(a));
  }
  function mc(e, n) {
    e = null, n.alternate !== null && (e = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== e && (n.refCount++, e != null && Vi(e));
  }
  function Ln(e, n, a, t) {
    var i = (a & 335544064) === a;
    if (n.subtreeFlags & (i ? 10262 : 10256))
      for (n = n.child; n !== null; )
        Of(
          e,
          n,
          a,
          t
        ), n = n.sibling;
    else i && Sf(n);
  }
  function Of(e, n, a, t) {
    var i = (a & 335544064) === a;
    i && n.alternate === null && n.return !== null && n.return.alternate !== null && Mo(n);
    var o = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        Ln(
          e,
          n,
          a,
          t
        ), o & 2048 && is(9, n);
        break;
      case 1:
        Ln(
          e,
          n,
          a,
          t
        );
        break;
      case 3:
        Ln(
          e,
          n,
          a,
          t
        ), i && hc && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), o & 2048 && (o = null, n.alternate !== null && (o = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== o && (n.refCount++, o != null && Vi(o)));
        break;
      case 12:
        if (o & 2048) {
          Ln(
            e,
            n,
            a,
            t
          ), o = n.stateNode;
          try {
            var c = n.memoizedProps, h = c.id, g = c.onPostCommit;
            typeof g == "function" && g(
              h,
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
            a,
            t
          );
        break;
      case 31:
        Ln(
          e,
          n,
          a,
          t
        );
        break;
      case 13:
        Ln(
          e,
          n,
          a,
          t
        );
        break;
      case 23:
        break;
      case 22:
        c = n.stateNode, h = n.alternate, n.memoizedState !== null ? (i && h !== null && h.memoizedState === null && Mo(h), c._visibility & 2 ? Ln(
          e,
          n,
          a,
          t
        ) : rs(
          e,
          n
        )) : (i && h !== null && h.memoizedState !== null && Mo(n), c._visibility & 2 ? Ln(
          e,
          n,
          a,
          t
        ) : (c._visibility |= 2, ci(
          e,
          n,
          a,
          t,
          (n.subtreeFlags & 10256) !== 0 || !1
        ))), o & 2048 && gc(h, n);
        break;
      case 24:
        Ln(
          e,
          n,
          a,
          t
        ), o & 2048 && mc(n.alternate, n);
        break;
      case 30:
        i && (o = n.alternate, o !== null && (ta(o.child, !0), ta(n.child, !0))), Ln(
          e,
          n,
          a,
          t
        );
        break;
      default:
        Ln(
          e,
          n,
          a,
          t
        );
    }
  }
  function ci(e, n, a, t, i) {
    for (i = i && ((n.subtreeFlags & 10256) !== 0 || !1), n = n.child; n !== null; ) {
      var o = e, c = n, h = a, g = t, C = c.flags;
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
          var T = c.stateNode;
          c.memoizedState !== null ? T._visibility & 2 ? ci(
            o,
            c,
            h,
            g,
            i
          ) : rs(
            o,
            c
          ) : (T._visibility |= 2, ci(
            o,
            c,
            h,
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
            h,
            g,
            i
          ), i && C & 2048 && mc(c.alternate, c);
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
        var a = e, t = n, i = t.flags;
        switch (t.tag) {
          case 22:
            rs(a, t), i & 2048 && gc(
              t.alternate,
              t
            );
            break;
          case 24:
            rs(a, t), i & 2048 && mc(t.alternate, t);
            break;
          default:
            rs(a, t);
        }
        n = n.sibling;
      }
  }
  var jt = 8192;
  function zt(e, n, a) {
    if (e.subtreeFlags & jt)
      for (e = e.child; e !== null; )
        Uf(
          e,
          n,
          a
        ), e = e.sibling;
  }
  function Uf(e, n, a) {
    switch (e.tag) {
      case 26:
        zt(
          e,
          n,
          a
        ), e.flags & jt && (e.memoizedState !== null ? w1(
          a,
          Vn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (n & 335544128) === n && Kp(a, e)));
        break;
      case 5:
        zt(
          e,
          n,
          a
        ), e.flags & jt && (e = e.stateNode, (n & 335544128) === n && Kp(a, e));
        break;
      case 3:
      case 4:
        var t = Vn;
        Vn = gs(e.stateNode.containerInfo), zt(
          e,
          n,
          a
        ), Vn = t;
        break;
      case 22:
        e.memoizedState === null && (t = e.alternate, t !== null && t.memoizedState !== null ? (t = jt, jt = 16777216, zt(
          e,
          n,
          a
        ), jt = t) : zt(
          e,
          n,
          a
        ));
        break;
      case 30:
        if ((e.flags & jt) !== 0 && (t = e.memoizedProps.name, t != null && t !== "auto")) {
          var i = e.stateNode;
          i.paired = null, An === null && (An = /* @__PURE__ */ new Map()), An.set(t, i);
        }
        zt(
          e,
          n,
          a
        );
        break;
      default:
        zt(
          e,
          n,
          a
        );
    }
  }
  function Bf(e) {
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
        for (var a = 0; a < n.length; a++) {
          var t = n[a];
          Fe = t, qf(
            t,
            e
          );
        }
      Bf(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Lf(e), e = e.sibling;
  }
  function Lf(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ls(e), e.flags & 2048 && Ka(9, e, e.return);
        break;
      case 3:
        ls(e);
        break;
      case 12:
        ls(e);
        break;
      case 22:
        var n = e.stateNode;
        e.memoizedState !== null && n._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (n._visibility &= -3, Lo(e)) : ls(e);
        break;
      default:
        ls(e);
    }
  }
  function Lo(e) {
    var n = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (n !== null)
        for (var a = 0; a < n.length; a++) {
          var t = n[a];
          Fe = t, qf(
            t,
            e
          );
        }
      Bf(e);
    }
    for (e = e.child; e !== null; ) {
      switch (n = e, n.tag) {
        case 0:
        case 11:
        case 15:
          Ka(8, n, n.return), Lo(n);
          break;
        case 22:
          a = n.stateNode, a._visibility & 2 && (a._visibility &= -3, Lo(n));
          break;
        default:
          Lo(n);
      }
      e = e.sibling;
    }
  }
  function qf(e, n) {
    for (; Fe !== null; ) {
      var a = Fe;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Ka(8, a, n);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var t = a.memoizedState.cachePool.pool;
            t != null && t.refCount++;
          }
          break;
        case 24:
          Vi(a.memoizedState.cache);
      }
      if (t = a.child, t !== null) t.return = a, Fe = t;
      else
        e: for (a = e; Fe !== null; ) {
          t = Fe;
          var i = t.sibling, o = t.return;
          if (Rf(t), t === a) {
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
  var vw = {
    getCacheForType: function(e) {
      var n = nn(Qe), a = n.data.get(e);
      return a === void 0 && (a = e(), n.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return nn(Qe).controller.signal;
    }
  }, yw = typeof WeakMap == "function" ? WeakMap : Map, we = 0, Te = null, le = null, he = 0, ze = 0, Rn = null, Va = !1, ui = !1, vc = !1, ja = 0, Le = 0, Za = 0, Ct = 0, qo = 0, Nn = 0, di = 0, cs = null, yn = null, yc = !1, Ho = 0, Hf = 0, Yo = 1 / 0, Qo = null, $a = null, Ue = 0, $n = null, At = null, ra = 0, bc = 0, kc = null, Yf = null, hi = null, fi = null, pi = null, us = 0, Ko = null;
  function Tn() {
    return (we & 2) !== 0 && he !== 0 ? he & -he : Z.T !== null ? Tc() : Ku();
  }
  function Qf() {
    if (Nn === 0)
      if ((he & 536870912) === 0 || oe) {
        var e = Us;
        Us <<= 1, (Us & 3932160) === 0 && (Us = 262144), Nn = e;
      } else Nn = 536870912;
    return e = an.current, e !== null && (e.flags |= 32), Nn;
  }
  function gi(e, n) {
    if (n != null) {
      var a = e.stateNode, t = a.ref;
      t === null && (t = a.ref = wp(
        pa(e.memoizedProps, a)
      )), fi === null && (fi = []), fi.push(n.bind(null, t));
    }
  }
  function bn(e, n, a) {
    (e === Te && (ze === 2 || ze === 9) || e.cancelPendingCommit !== null) && (mi(e, 0), Pa(
      e,
      he,
      Nn,
      !1
    )), Ei(e, a), ((we & 2) === 0 || e !== Te) && (e === Te && ((we & 2) === 0 && (Ct |= a), Le === 4 && Pa(
      e,
      he,
      Nn,
      !1
    )), la(e));
  }
  function Kf(e, n, a) {
    if ((we & 6) !== 0) throw Error(u(327));
    var t = !a && (n & 127) === 0 && (n & e.expiredLanes) === 0 || Ti(e, n), i = t ? xw(e, n) : wc(e, n, !0), o = t;
    do {
      if (i === 0) {
        ui && !t && Pa(e, n, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, o && !bw(a)) {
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
              var h = e;
              i = cs;
              var g = h.current.memoizedState.isDehydrated;
              if (g && (mi(h, c).flags |= 256), c = wc(
                h,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (vc && !g) {
                  h.errorRecoveryDisabledLanes |= o, Ct |= o, i = 4;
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
          mi(e, 0), Pa(e, n, 0, !0);
          break;
        }
        e: {
          switch (t = e, o = i, o) {
            case 0:
            case 1:
              throw Error(u(345));
            case 4:
              if ((n & 4194048) !== n && (n & 62914560) !== n)
                break;
            case 6:
              Pa(
                t,
                n,
                Nn,
                !Va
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
          if ((n & 62914560) === n && (i = Ho + 300 - xn(), 10 < i)) {
            if (Pa(
              t,
              n,
              Nn,
              !Va
            ), Ls(t, 0, !0) !== 0) break e;
            ra = n, t.timeoutHandle = Yc(
              Gf.bind(
                null,
                t,
                a,
                yn,
                Qo,
                yc,
                n,
                Nn,
                Ct,
                di,
                Va,
                o,
                "Throttled",
                -0,
                0
              ),
              i
            );
            break e;
          }
          Gf(
            t,
            a,
            yn,
            Qo,
            yc,
            n,
            Nn,
            Ct,
            di,
            Va,
            o,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    la(e);
  }
  function Gf(e, n, a, t, i, o, c, h, g, C, T, D, j, N) {
    e.timeoutHandle = -1;
    var q = n.subtreeFlags, G = (o & 335544064) === o;
    if (D = null, (G || q & 8192 || (q & 16785408) === 16785408) && (D = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Fn
    }, An = null, Uf(
      n,
      o,
      D
    ), G && (q = D, G = e.containerInfo, G = (G.nodeType === 9 ? G : G.ownerDocument).__reactViewTransition, G != null && (q.count++, q.waitingForViewTransition = !0, q = ys.bind(q), G.finished.then(q, q))), q = (o & 62914560) === o ? Ho - xn() : (o & 4194048) === o ? Hf - xn() : 0, q = S1(
      D,
      q
    ), q !== null)) {
      ra = o, e.cancelPendingCommit = q(
        Ff.bind(
          null,
          e,
          n,
          o,
          a,
          t,
          i,
          c,
          h,
          g,
          C,
          T,
          D,
          null,
          j,
          N
        )
      ), Pa(e, o, c, !C);
      return;
    }
    Ff(
      e,
      n,
      o,
      a,
      t,
      i,
      c,
      h,
      g,
      C,
      T,
      D
    );
  }
  function bw(e) {
    for (var n = e; ; ) {
      var a = n.tag;
      if ((a === 0 || a === 11 || a === 15) && n.flags & 16384 && (a = n.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var t = 0; t < a.length; t++) {
          var i = a[t], o = i.getSnapshot;
          i = i.value;
          try {
            if (!zn(o(), i)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = n.child, n.subtreeFlags & 16384 && a !== null)
        a.return = n, n = a;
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
  function Pa(e, n, a, t) {
    n = Lu(e, n), n &= ~qo, n &= ~Ct, e.suspendedLanes |= n, e.pingedLanes &= ~n, t && (e.warmLanes |= n), t = e.expirationTimes;
    for (var i = n; 0 < i; ) {
      var o = 31 - Sn(i), c = 1 << o;
      t[o] = -1, i &= ~c;
    }
    a !== 0 && Hu(e, a, n);
  }
  function Go() {
    return (we & 6) === 0 ? (ds(0), !1) : !0;
  }
  function xc() {
    if (le !== null) {
      if (ze === 0)
        var e = le.return;
      else
        e = le, ya = pt = null, Nl(e), ai = null, Pi = 0, e = le;
      for (; e !== null; )
        ff(e.alternate, e), e = e.return;
      le = null;
    }
  }
  function mi(e, n) {
    var a = e.timeoutHandle;
    return a !== -1 && (e.timeoutHandle = -1, Kw(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), ra = 0, xc(), Te = e, le = a = ma(e.current, null), he = n, ze = 0, Rn = null, Va = !1, ui = Ti(e, n), vc = !1, di = Nn = qo = Ct = Za = Le = 0, yn = cs = null, yc = !1, ja = Lu(e, n), Js(), a;
  }
  function Vf(e, n) {
    ae = null, Z.H = So, n === ni || n === lo ? (n = Jd(), ze = 3) : n === ml ? (n = Jd(), ze = 4) : ze = n === Gl ? 8 : n !== null && typeof n == "object" && typeof n.then == "function" ? 6 : 1, Rn = n, le === null && (Le = 1, jo(
      e,
      Mn(n, e.current)
    ));
  }
  function Zf() {
    var e = an.current;
    return e === null ? !0 : (he & 4194048) === he ? ln === null : (he & 62914560) === he || (he & 536870912) !== 0 ? e === ln : !1;
  }
  function $f() {
    var e = Z.H;
    return Z.H = So, e === null ? So : e;
  }
  function Pf() {
    var e = Z.A;
    return Z.A = vw, e;
  }
  function Vo() {
    Le = 4, Va || (he & 4194048) !== he && an.current !== null || (ui = !0), (Za & 134217727) === 0 && (Ct & 134217727) === 0 || Te === null || Pa(
      Te,
      he,
      Nn,
      !1
    );
  }
  function wc(e, n, a) {
    var t = we;
    we |= 2;
    var i = $f(), o = Pf();
    (Te !== e || he !== n) && (Qo = null, mi(e, n)), n = !1;
    var c = Le;
    e: do
      try {
        if (ze !== 0 && le !== null) {
          var h = le, g = Rn;
          switch (ze) {
            case 8:
              xc(), c = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              an.current === null && (n = !0);
              var C = ze;
              if (ze = 0, Rn = null, vi(e, h, g, C), a && ui) {
                c = 0;
                break e;
              }
              break;
            default:
              C = ze, ze = 0, Rn = null, vi(e, h, g, C);
          }
        }
        kw(), c = Le;
        break;
      } catch (T) {
        Vf(e, T);
      }
    while (!0);
    return n && e.shellSuspendCounter++, ya = pt = null, we = t, Z.H = i, Z.A = o, le === null && (Te = null, he = 0, Js()), c;
  }
  function kw() {
    for (; le !== null; ) Xf(le);
  }
  function xw(e, n) {
    var a = we;
    we |= 2;
    var t = $f(), i = Pf();
    Te !== e || he !== n ? (Qo = null, Yo = xn() + 500, mi(e, n)) : ui = Ti(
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
              if (Xd(o)) {
                ze = 0, Rn = null, If(n);
                break;
              }
              n = function() {
                ze !== 2 && ze !== 9 || Te !== e || (ze = 7), la(e);
              }, o.then(n, n);
              break e;
            case 3:
              ze = 7;
              break e;
            case 4:
              ze = 5;
              break e;
            case 7:
              Xd(o) ? (ze = 0, Rn = null, If(n)) : (ze = 0, Rn = null, vi(e, n, o, 7));
              break;
            case 5:
              var c = null;
              switch (le.tag) {
                case 26:
                  c = le.memoizedState;
                case 5:
                case 27:
                  var h = le;
                  if (c ? Yp(c) : h.stateNode.complete) {
                    ze = 0, Rn = null;
                    var g = h.sibling;
                    if (g !== null) le = g;
                    else {
                      var C = h.return;
                      C !== null ? (le = C, Zo(C)) : le = null;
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
        ww();
        break;
      } catch (T) {
        Vf(e, T);
      }
    while (!0);
    return ya = pt = null, Z.H = t, Z.A = i, we = a, le !== null ? 0 : (Te = null, he = 0, Js(), Le);
  }
  function ww() {
    for (; le !== null && !q0(); )
      Xf(le);
  }
  function Xf(e) {
    var n = df(e.alternate, e, ja);
    e.memoizedProps = e.pendingProps, n === null ? Zo(e) : le = n;
  }
  function If(e) {
    var n = e, a = n.alternate;
    switch (n.tag) {
      case 15:
      case 0:
        n = tf(
          a,
          n,
          n.pendingProps,
          n.type,
          void 0,
          he
        );
        break;
      case 11:
        n = tf(
          a,
          n,
          n.pendingProps,
          n.type.render,
          n.ref,
          he
        );
        break;
      case 5:
        Nl(n);
        var t = n;
        t === Ie && (oe ? (to(t), t.tag === 5 && t.stateNode != null && (De = t.stateNode)) : (to(t), oe = !0));
      default:
        ff(a, n), n = le = Ld(n, ja), n = df(a, n, ja);
    }
    e.memoizedProps = e.pendingProps, n === null ? Zo(e) : le = n;
  }
  function vi(e, n, a, t) {
    ya = pt = null, Nl(n), ai = null, Pi = 0;
    var i = n.return;
    try {
      if (cw(
        e,
        i,
        n,
        a,
        he
      )) {
        Le = 1, jo(
          e,
          Mn(a, e.current)
        ), le = null;
        return;
      }
    } catch (o) {
      if (i !== null) throw le = i, o;
      Le = 1, jo(
        e,
        Mn(a, e.current)
      ), le = null;
      return;
    }
    n.flags & 32768 ? (oe || t === 1 ? e = !0 : ui || (he & 536870912) !== 0 ? e = !1 : (Va = e = !0, (t === 2 || t === 9 || t === 3 || t === 6) && (t = an.current, t !== null && t.tag === 13 && (t.flags |= 16384))), Jf(n, e)) : Zo(n);
  }
  function Zo(e) {
    var n = e;
    do {
      if ((n.flags & 32768) !== 0) {
        Jf(
          n,
          Va
        );
        return;
      }
      e = n.return;
      var a = fw(
        n.alternate,
        n,
        ja
      );
      if (a !== null) {
        le = a;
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
  function Jf(e, n) {
    do {
      var a = pw(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, le = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !n && (e = e.sibling, e !== null)) {
        le = e;
        return;
      }
      le = e = a;
    } while (e !== null);
    Le = 6, le = null;
  }
  function Ff(e, n, a, t, i, o, c, h, g, C, T, D) {
    e.cancelPendingCommit = null;
    do
      $o();
    while (Ue !== 0);
    if ((we & 6) !== 0) throw Error(u(327));
    if (n !== null) {
      if (n === e.current) throw Error(u(177));
      e === Te && (le = Te = null, he = 0), At = n, $n = e, ra = a, kc = i, Yf = t, Sw(
        e,
        n,
        a,
        c,
        h,
        g,
        D
      );
    }
  }
  function Sw(e, n, a, t, i, o, c) {
    var h = n.lanes | n.childLanes;
    if (bc = h, h |= tl, X0(
      e,
      a,
      h,
      t,
      i,
      o
    ), fi = null, (a & 335544064) === a ? (pi = Jx(e), t = 10262) : (pi = null, t = 10256), (n.subtreeFlags & t) !== 0 || (n.flags & t) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Nw(Ms, function() {
      return Cc(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Do = !1, t = (n.flags & 13878) !== 0, (n.subtreeFlags & 13878) !== 0 || t) {
      t = Z.T, Z.T = null, i = ee.p, ee.p = 2, o = we, we |= 4;
      try {
        gw(e, n, a);
      } finally {
        we = o, ee.p = i, Z.T = t;
      }
    }
    Ue = 1, Do ? hi = Xw(
      c,
      e.containerInfo,
      pi,
      Sc,
      jc,
      zw,
      zc,
      Cc,
      jw
    ) : (Sc(), jc(), zc());
  }
  function jw(e) {
    if (Ue !== 0) {
      var n = $n.onRecoverableError;
      n(e, { componentStack: null });
    }
  }
  function zw() {
    Ue === 3 && (Ue = 0, Mf(At, $n), Ue = 4);
  }
  function Sc() {
    if (Ue === 1) {
      Ue = 0;
      var e = $n, n = At, a = ra, t = (n.flags & 13878) !== 0;
      if ((n.subtreeFlags & 13878) !== 0 || t) {
        t = Z.T, Z.T = null;
        var i = ee.p;
        ee.p = 2;
        var o = we;
        we |= 4;
        try {
          os = Oo = !1, Df(n, e, a), a = Lc;
          var c = Rd(e.containerInfo), h = a.focusedElem, g = a.selectionRange;
          if (c !== h && h && h.ownerDocument && Ad(
            h.ownerDocument.documentElement,
            h
          )) {
            if (g !== null && Fr(h)) {
              var C = g.start, T = g.end;
              if (T === void 0 && (T = C), "selectionStart" in h)
                h.selectionStart = C, h.selectionEnd = Math.min(
                  T,
                  h.value.length
                );
              else {
                var D = h.ownerDocument || document, j = D && D.defaultView || window;
                if (j.getSelection) {
                  var N = j.getSelection(), q = h.textContent.length, G = Math.min(g.start, q), te = g.end === void 0 ? G : Math.min(g.end, q);
                  !N.extend && G > te && (c = te, te = G, G = c);
                  var z = Cd(
                    h,
                    G
                  ), k = Cd(
                    h,
                    te
                  );
                  if (z && k && (N.rangeCount !== 1 || N.anchorNode !== z.node || N.anchorOffset !== z.offset || N.focusNode !== k.node || N.focusOffset !== k.offset)) {
                    var R = D.createRange();
                    R.setStart(z.node, z.offset), N.removeAllRanges(), G > te ? (N.addRange(R), N.extend(k.node, k.offset)) : (R.setEnd(k.node, k.offset), N.addRange(R));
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
          zi = !!Bc, Lc = Bc = null;
        } finally {
          we = o, ee.p = i, Z.T = t;
        }
      }
      e.current = n, Ue = 2;
    }
  }
  function jc() {
    if (Ue === 2) {
      Ue = 0;
      var e = $n, n = At, a = (n.flags & 8772) !== 0;
      if ((n.subtreeFlags & 8772) !== 0 || a) {
        a = Z.T, Z.T = null;
        var t = ee.p;
        ee.p = 2;
        var i = we;
        we |= 4;
        try {
          Cf(e, n.alternate, n);
        } finally {
          we = i, ee.p = t, Z.T = a;
        }
      }
      Ue = 3;
    }
  }
  function zc() {
    if (Ue === 4 || Ue === 3) {
      Ue = 0;
      var e = hi;
      hi = null, H0();
      var n = $n, a = At, t = ra, i = Yf, o = (t & 335544064) === t ? 10262 : 10256;
      if ((a.subtreeFlags & o) !== 0 || (a.flags & o) !== 0 ? Ue = 5 : (Ue = 0, At = $n = null, Wf(n, n.pendingLanes)), o = n.pendingLanes, o === 0 && ($a = null), Mr(t), a = a.stateNode, wn && typeof wn.onCommitFiberRoot == "function")
        try {
          wn.onCommitFiberRoot(
            Ni,
            a,
            void 0,
            (a.current.flags & 128) === 128
          );
        } catch {
        }
      if (i !== null) {
        a = Z.T, o = ee.p, ee.p = 2, Z.T = null;
        try {
          for (var c = n.onRecoverableError, h = 0; h < i.length; h++) {
            var g = i[h];
            c(g.value, {
              componentStack: g.stack
            });
          }
        } finally {
          Z.T = a, ee.p = o;
        }
      }
      if (i = fi, c = pi, pi = null, i !== null && (fi = null, c === null && (c = []), e !== null))
        for (g = 0; g < i.length; g++)
          a = (0, i[g])(
            c
          ), a !== void 0 && e.finished.finally(a);
      (ra & 3) !== 0 && $o(), la(n), o = n.pendingLanes, (t & 261930) !== 0 && (o & 42) !== 0 ? n === Ko ? us++ : (us = 0, Ko = n) : (us = 0, Ko = null), ds(0);
    }
  }
  function Wf(e, n) {
    (e.pooledCacheLanes &= n) === 0 && (n = e.pooledCache, n != null && (e.pooledCache = null, Vi(n)));
  }
  function $o() {
    return hi !== null && (hi.skipTransition(), hi = null), Sc(), jc(), zc(), Cc();
  }
  function Cc() {
    if (Ue !== 5) return !1;
    var e = $n, n = bc;
    bc = 0;
    var a = Mr(ra), t = Z.T, i = ee.p;
    try {
      ee.p = 32 > a ? 32 : a, Z.T = null, a = kc, kc = null;
      var o = $n, c = ra;
      if (Ue = 0, At = $n = null, ra = 0, (we & 6) !== 0) throw Error(u(331));
      var h = we;
      if (we |= 4, Lf(o.current), Of(
        o,
        o.current,
        c,
        a
      ), we = h, ds(0, !1), wn && typeof wn.onPostCommitFiberRoot == "function")
        try {
          wn.onPostCommitFiberRoot(Ni, o);
        } catch {
        }
      return !0;
    } finally {
      ee.p = i, Z.T = t, Wf(e, n);
    }
  }
  function ep(e, n, a) {
    n = Mn(a, n), n = Kl(e.stateNode, n, 2), e = qa(e, n, 2), e !== null && (Ei(e, 2), la(e));
  }
  function Ce(e, n, a) {
    if (e.tag === 3)
      ep(e, e, a);
    else
      for (; n !== null; ) {
        if (n.tag === 3) {
          ep(
            n,
            e,
            a
          );
          break;
        } else if (n.tag === 1) {
          var t = n.stateNode;
          if (typeof n.type.getDerivedStateFromError == "function" || typeof t.componentDidCatch == "function" && ($a === null || !$a.has(t))) {
            e = Mn(a, e), a = Xh(2), t = qa(n, a, 2), t !== null && (Ih(
              a,
              t,
              n,
              e
            ), Ei(t, 2), la(t));
            break;
          }
        }
        n = n.return;
      }
  }
  function Ac(e, n, a) {
    var t = e.pingCache;
    if (t === null) {
      t = e.pingCache = new yw();
      var i = /* @__PURE__ */ new Set();
      t.set(n, i);
    } else
      i = t.get(n), i === void 0 && (i = /* @__PURE__ */ new Set(), t.set(n, i));
    i.has(a) || (vc = !0, i.add(a), e = Cw.bind(null, e, n, a), n.then(e, e));
  }
  function Cw(e, n, a) {
    var t = e.pingCache;
    t !== null && t.delete(n), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, Te === e && (he & a) === a && ((Le === 4 || Le === 3 && (he & 62914560) === he && 300 > xn() - Ho) && (we & 2) === 0 ? mi(e, 0) : qo |= a, di === he && (di = 0)), la(e);
  }
  function np(e, n) {
    n === 0 && (n = qu()), e = dt(e, n), e !== null && (Ei(e, n), la(e));
  }
  function Aw(e) {
    var n = e.memoizedState, a = 0;
    n !== null && (a = n.retryLane), np(e, a);
  }
  function Rw(e, n) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var t = e.stateNode, i = e.memoizedState;
        i !== null && (a = i.retryLane);
        break;
      case 19:
        t = e.stateNode;
        break;
      case 22:
        t = e.stateNode._retryCache;
        break;
      default:
        throw Error(u(314));
    }
    t !== null && t.delete(n), np(e, a);
  }
  function Nw(e, n) {
    return Tr(e, n);
  }
  var yi = null, bi = null, Rc = !1, Po = !1, Nc = !1, Xa = 0;
  function la(e) {
    e !== bi && e.next === null && (bi === null ? yi = bi = e : bi = bi.next = e), Po = !0, Rc || (Rc = !0, Ew());
  }
  function ds(e, n) {
    if (!Nc && Po) {
      Nc = !0;
      do
        for (var a = !1, t = yi; t !== null; ) {
          if (e !== 0) {
            var i = t.pendingLanes;
            if (i === 0) var o = 0;
            else {
              var c = t.suspendedLanes, h = t.pingedLanes;
              o = (1 << 31 - Sn(42 | e) + 1) - 1, o &= i & ~(c & ~h), o = o & 201326741 ? o & 201326741 | 1 : o ? o | 2 : 0;
            }
            o !== 0 && (a = !0, sp(t, o));
          } else
            o = he, o = Ls(
              t,
              t === Te ? o : 0,
              t.cancelPendingCommit !== null || t.timeoutHandle !== -1
            ), (o & 3) === 0 || Ti(t, o) || (a = !0, sp(t, o));
          t = t.next;
        }
      while (a);
      Nc = !1;
    }
  }
  function Tw() {
    ap();
  }
  function ap() {
    Po = Rc = !1;
    var e = 0;
    Xa !== 0 && Qw() && (e = Xa);
    for (var n = xn(), a = null, t = yi; t !== null; ) {
      var i = t.next, o = tp(t, n);
      o === 0 ? (t.next = null, a === null ? yi = i : a.next = i, i === null && (bi = a)) : (a = t, (e !== 0 || (o & 3) !== 0) && (Po = !0)), t = i;
    }
    Ue !== 0 && Ue !== 5 || ds(e), Xa !== 0 && (Xa = 0);
  }
  function tp(e, n) {
    for (var a = e.suspendedLanes, t = e.pingedLanes, i = e.expirationTimes, o = e.pendingLanes & -62914561; 0 < o; ) {
      var c = 31 - Sn(o), h = 1 << c, g = i[c];
      g === -1 ? ((h & a) === 0 || (h & t) !== 0) && (i[c] = P0(h, n)) : g <= n && (e.expiredLanes |= h), o &= ~h;
    }
    if (n = Te, a = he, a = Ls(
      e,
      e === n ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), t = e.callbackNode, a === 0 || e === n && (ze === 2 || ze === 9) || e.cancelPendingCommit !== null)
      return t !== null && t !== null && Er(t), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || Ti(e, a)) {
      if (n = a & -a, n === e.callbackPriority) return n;
      switch (t !== null && Er(t), Mr(a)) {
        case 2:
        case 8:
          a = Uu;
          break;
        case 32:
          a = Ms;
          break;
        case 268435456:
          a = Bu;
          break;
        default:
          a = Ms;
      }
      return t = ip.bind(null, e), a = Tr(a, t), e.callbackPriority = n, e.callbackNode = a, n;
    }
    return t !== null && t !== null && Er(t), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function ip(e, n) {
    if (Ue !== 0 && Ue !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if ($o() && e.callbackNode !== a)
      return null;
    var t = he;
    return t = Ls(
      e,
      e === Te ? t : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), t === 0 ? null : (Kf(e, t, n), tp(e, xn()), e.callbackNode != null && e.callbackNode === a ? ip.bind(null, e) : null);
  }
  function sp(e, n) {
    if ($o()) return null;
    Kf(e, n, !0);
  }
  function Ew() {
    Gw(function() {
      (we & 6) !== 0 ? Tr(
        Ou,
        Tw
      ) : ap();
    });
  }
  function Tc() {
    if (Xa === 0) {
      var e = vt;
      e === 0 && (e = Os, Os <<= 1, (Os & 261888) === 0 && (Os = 256)), Xa = e;
    }
    return Xa;
  }
  function op(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Ks(e);
  }
  function Dw(e, n, a, t, i) {
    if (n === "submit" && a && a.stateNode === i) {
      var o = op(
        (i[pn] || null).action
      ), c = t.submitter;
      c && (n = (n = c[pn] || null) ? op(n.formAction) : c.getAttribute("formAction"), n !== null && (o = n, c = null));
      var h = new $s(
        "action",
        "action",
        null,
        t,
        i
      );
      e.push({
        event: h,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (t.defaultPrevented) {
                if (Xa !== 0) {
                  var g = new FormData(i, c);
                  Ll(
                    a,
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
                typeof o == "function" && (h.preventDefault(), g = new FormData(i, c), Ll(
                  a,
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
  for (var Ec = 0; Ec < al.length; Ec++) {
    var Dc = al[Ec], _w = Dc.toLowerCase(), Mw = Dc[0].toUpperCase() + Dc.slice(1);
    Kn(
      _w,
      "on" + Mw
    );
  }
  Kn(Ed, "onAnimationEnd"), Kn(Dd, "onAnimationIteration"), Kn(_d, "onAnimationStart"), Kn("dblclick", "onDoubleClick"), Kn("focusin", "onFocus"), Kn("focusout", "onBlur"), Kn(Kx, "onTransitionRun"), Kn(Gx, "onTransitionStart"), Kn(Vx, "onTransitionCancel"), Kn(Md, "onTransitionEnd"), Yt("onMouseEnter", ["mouseout", "mouseover"]), Yt("onMouseLeave", ["mouseout", "mouseover"]), Yt("onPointerEnter", ["pointerout", "pointerover"]), Yt("onPointerLeave", ["pointerout", "pointerover"]), lt(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), lt(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), lt("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), lt(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), lt(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), lt(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var hs = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Ow = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(hs)
  );
  function rp(e, n) {
    n = (n & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var t = e[a], i = t.event;
      t = t.listeners;
      e: {
        var o = void 0;
        if (n)
          for (var c = t.length - 1; 0 <= c; c--) {
            var h = t[c], g = h.instance, C = h.currentTarget;
            if (h = h.listener, g !== o && i.isPropagationStopped())
              break e;
            o = h, i.currentTarget = C;
            try {
              o(i);
            } catch (T) {
              Is(T);
            }
            i.currentTarget = null, o = g;
          }
        else
          for (c = 0; c < t.length; c++) {
            if (h = t[c], g = h.instance, C = h.currentTarget, h = h.listener, g !== o && i.isPropagationStopped())
              break e;
            o = h, i.currentTarget = C;
            try {
              o(i);
            } catch (T) {
              Is(T);
            }
            i.currentTarget = null, o = g;
          }
      }
    }
  }
  function ce(e, n) {
    var a = n[Vu];
    a === void 0 && (a = n[Vu] = /* @__PURE__ */ new Set());
    var t = e + "__bubble";
    a.has(t) || (lp(n, e, 2, !1), a.add(t));
  }
  function _c(e, n, a) {
    var t = 0;
    n && (t |= 4), lp(
      a,
      e,
      t,
      n
    );
  }
  var Xo = "_reactListening" + Math.random().toString(36).slice(2);
  function Mc(e) {
    if (!e[Xo]) {
      e[Xo] = !0, Pu.forEach(function(a) {
        a !== "selectionchange" && (Ow.has(a) || _c(a, !1, e), _c(a, !0, e));
      });
      var n = e.nodeType === 9 ? e : e.ownerDocument;
      n === null || n[Xo] || (n[Xo] = !0, _c("selectionchange", !1, n));
    }
  }
  function lp(e, n, a, t) {
    switch (Jp(n)) {
      case 2:
        var i = A1;
        break;
      case 8:
        i = R1;
        break;
      default:
        i = eu;
    }
    a = i.bind(
      null,
      n,
      a,
      e
    ), i = void 0, !Qr || n !== "touchstart" && n !== "touchmove" && n !== "wheel" || (i = !0), t ? i !== void 0 ? e.addEventListener(n, a, {
      capture: !0,
      passive: i
    }) : e.addEventListener(n, a, !0) : i !== void 0 ? e.addEventListener(n, a, {
      passive: i
    }) : e.addEventListener(n, a, !1);
  }
  function Oc(e, n, a, t, i) {
    var o = t;
    if ((n & 1) === 0 && (n & 2) === 0 && t !== null)
      e: for (; ; ) {
        if (t === null) return;
        var c = t.tag;
        if (c === 3 || c === 4) {
          var h = t.stateNode.containerInfo;
          if (h === i) break;
          if (c === 4)
            for (c = t.return; c !== null; ) {
              var g = c.tag;
              if ((g === 3 || g === 4) && c.stateNode.containerInfo === i)
                return;
              c = c.return;
            }
          for (; h !== null; ) {
            if (c = rt(h), c === null) return;
            if (g = c.tag, g === 5 || g === 6 || g === 26 || g === 27) {
              t = o = c;
              continue e;
            }
            h = h.parentNode;
          }
        }
        t = t.return;
      }
    rd(function() {
      var C = o, T = Hr(a), D = [];
      e: {
        var j = Od.get(e);
        if (j !== void 0) {
          var N = $s, q = e;
          switch (e) {
            case "keypress":
              if (Vs(a) === 0) break e;
            case "keydown":
            case "keyup":
              N = bx;
              break;
            case "focusin":
              q = "focus", N = Zr;
              break;
            case "focusout":
              q = "blur", N = Zr;
              break;
            case "beforeblur":
            case "afterblur":
              N = Zr;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              N = ud;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              N = rx;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              N = jx;
              break;
            case Ed:
            case Dd:
            case _d:
              N = ux;
              break;
            case Md:
              N = Cx;
              break;
            case "scroll":
            case "scrollend":
              N = sx;
              break;
            case "wheel":
              N = Rx;
              break;
            case "copy":
            case "cut":
            case "paste":
              N = hx;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              N = hd;
              break;
            case "submit":
              N = wx;
              break;
            case "toggle":
            case "beforetoggle":
              N = Tx;
          }
          var G = (n & 4) !== 0, te = !G && (e === "scroll" || e === "scrollend"), z = G ? j !== null ? j + "Capture" : null : j;
          G = [];
          for (var k = C, R; k !== null; ) {
            var E = k;
            if (R = E.stateNode, E = E.tag, E !== 5 && E !== 26 && E !== 27 || R === null || z === null || (E = Mi(k, z), E != null && G.push(
              fs(k, E, R)
            )), te) break;
            k = k.return;
          }
          0 < G.length && (j = new N(
            j,
            q,
            null,
            a,
            T
          ), D.push({ event: j, listeners: G }));
        }
      }
      if ((n & 7) === 0) {
        e: {
          if (N = e === "mouseover" || e === "pointerover", j = e === "mouseout" || e === "pointerout", N && a !== qr && (q = a.relatedTarget || a.fromElement) && (rt(q) || q[Lt]))
            break e;
          (j || N) && (q = T.window === T ? T : (N = T.ownerDocument) ? N.defaultView || N.parentWindow : window, j ? (N = a.relatedTarget || a.toElement, j = C, N = N ? rt(N) : null, N !== null && (te = m(N), G = N.tag, N !== te || G !== 5 && G !== 27 && G !== 6) && (N = null)) : (j = null, N = C), j !== N && (G = ud, E = "onMouseLeave", z = "onMouseEnter", k = "mouse", (e === "pointerout" || e === "pointerover") && (G = hd, E = "onPointerLeave", z = "onPointerEnter", k = "pointer"), te = j == null ? q : _i(j), R = N == null ? q : _i(N), q = new G(
            E,
            k + "leave",
            j,
            a,
            T
          ), q.target = te, q.relatedTarget = R, E = null, rt(T) === C && (G = new G(
            z,
            k + "enter",
            N,
            a,
            T
          ), G.target = R, G.relatedTarget = te, E = G), te = E, G = j && N ? Ne(
            j,
            N,
            Uw
          ) : null, j !== null && cp(
            D,
            q,
            j,
            G,
            !1
          ), N !== null && te !== null && cp(
            D,
            te,
            N,
            G,
            !0
          )));
        }
        e: {
          if (j = C ? _i(C) : window, N = j.nodeName && j.nodeName.toLowerCase(), N === "select" || N === "input" && j.type === "file")
            var Q = kd;
          else if (yd(j))
            if (xd)
              Q = Hx;
            else {
              Q = Lx;
              var fe = Bx;
            }
          else
            N = j.nodeName, !N || N.toLowerCase() !== "input" || j.type !== "checkbox" && j.type !== "radio" ? C && Lr(C.elementType) && (Q = kd) : Q = qx;
          if (Q && (Q = Q(e, C))) {
            bd(
              D,
              Q,
              a,
              T
            );
            break e;
          }
          fe && fe(e, j, C);
        }
        switch (fe = C ? _i(C) : window, e) {
          case "focusin":
            (yd(fe) || fe.contentEditable === "true") && ($t = fe, Wr = C, Qi = null);
            break;
          case "focusout":
            Qi = Wr = $t = null;
            break;
          case "mousedown":
            el = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            el = !1, Nd(D, a, T);
            break;
          case "selectionchange":
            if (Qx) break;
          case "keydown":
          case "keyup":
            Nd(D, a, T);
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
          Zt ? md(e, a) && (W = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (W = "onCompositionStart");
        W && (fd && a.locale !== "ko" && (Zt || W !== "onCompositionStart" ? W === "onCompositionEnd" && Zt && (P = ld()) : (Ta = T, Kr = "value" in Ta ? Ta.value : Ta.textContent, Zt = !0)), fe = Io(C, W), 0 < fe.length && (W = new dd(
          W,
          e,
          null,
          a,
          T
        ), D.push({ event: W, listeners: fe }), P ? W.data = P : (P = vd(a), P !== null && (W.data = P)))), (P = Dx ? _x(e, a) : Mx(e, a)) && (W = Io(C, "onBeforeInput"), 0 < W.length && (fe = new dd(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          T
        ), D.push({
          event: fe,
          listeners: W
        }), fe.data = P)), Dw(
          D,
          e,
          C,
          a,
          T
        );
      }
      rp(D, n);
    });
  }
  function fs(e, n, a) {
    return {
      instance: e,
      listener: n,
      currentTarget: a
    };
  }
  function Io(e, n) {
    for (var a = n + "Capture", t = []; e !== null; ) {
      var i = e, o = i.stateNode;
      if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || o === null || (i = Mi(e, a), i != null && t.unshift(
        fs(e, i, o)
      ), i = Mi(e, n), i != null && t.push(
        fs(e, i, o)
      )), e.tag === 3) return t;
      e = e.return;
    }
    return [];
  }
  function Uw(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function cp(e, n, a, t, i) {
    for (var o = n._reactName, c = []; a !== null && a !== t; ) {
      var h = a, g = h.alternate, C = h.stateNode;
      if (h = h.tag, g !== null && g === t) break;
      h !== 5 && h !== 26 && h !== 27 || C === null || (g = C, i ? (C = Mi(a, o), C != null && c.unshift(
        fs(a, C, g)
      )) : i || (C = Mi(a, o), C != null && c.push(
        fs(a, C, g)
      ))), a = a.return;
    }
    c.length !== 0 && e.push({ event: n, listeners: c });
  }
  var Bw = /\r\n?/g, Lw = /\u0000|\uFFFD/g;
  function up(e) {
    return (typeof e == "string" ? e : "" + e).replace(Bw, `
`).replace(Lw, "");
  }
  function dp(e, n) {
    return n = up(n), up(e) === n;
  }
  function Ae(e, n, a, t, i, o) {
    switch (a) {
      case "children":
        if (typeof t == "string")
          n === "body" || n === "textarea" && t === "" || Kt(e, t);
        else if (typeof t == "number" || typeof t == "bigint")
          n !== "body" && Kt(e, "" + t);
        else return;
        break;
      case "className":
        Qs(e, "class", t);
        break;
      case "tabIndex":
        Qs(e, "tabindex", t);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Qs(e, a, t);
        break;
      case "style":
        sd(e, t, o);
        return;
      case "data":
        if (n !== "object") {
          Qs(e, "data", t);
          break;
        }
      case "src":
      case "href":
        if (t === "" && (n !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (t == null || typeof t == "function" || typeof t == "symbol" || typeof t == "boolean") {
          e.removeAttribute(a);
          break;
        }
        t = Ks(t), e.setAttribute(a, t);
        break;
      case "action":
      case "formAction":
        if (typeof t == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof o == "function" && (a === "formAction" ? (n !== "input" && Ae(e, n, "name", i.name, i, null), Ae(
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
        if (t == null || typeof t == "symbol" || typeof t == "boolean") {
          e.removeAttribute(a);
          break;
        }
        t = Ks(t), e.setAttribute(a, t);
        break;
      case "onClick":
        t != null && (e.onclick = Fn);
        return;
      case "onScroll":
        t != null && ce("scroll", e);
        return;
      case "onScrollEnd":
        t != null && ce("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (t != null) {
          if (typeof t != "object" || !("__html" in t))
            throw Error(u(61));
          if (a = t.__html, a != null) {
            if (i.children != null) throw Error(u(60));
            (o != null ? o.__html : void 0) !== a && (e.innerHTML = a);
          }
        }
        break;
      case "multiple":
        e.multiple = t && typeof t != "function" && typeof t != "symbol";
        break;
      case "muted":
        e.muted = t && typeof t != "function" && typeof t != "symbol";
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
        if (t == null || typeof t == "function" || typeof t == "boolean" || typeof t == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        a = Ks(t), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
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
        t != null && typeof t != "function" && typeof t != "symbol" ? e.setAttribute(a, t) : e.removeAttribute(a);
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
        t && typeof t != "function" && typeof t != "symbol" ? e.setAttribute(a, "") : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        t === !0 ? e.setAttribute(a, "") : t !== !1 && t != null && typeof t != "function" && typeof t != "symbol" ? e.setAttribute(a, t) : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        t != null && typeof t != "function" && typeof t != "symbol" && !isNaN(t) && 1 <= t ? e.setAttribute(a, t) : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        t == null || typeof t == "function" || typeof t == "symbol" || isNaN(t) ? e.removeAttribute(a) : e.setAttribute(a, t);
        break;
      case "popover":
        ce("beforetoggle", e), ce("toggle", e), Ys(e, "popover", t);
        break;
      case "xlinkActuate":
        ha(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          t
        );
        break;
      case "xlinkArcrole":
        ha(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          t
        );
        break;
      case "xlinkRole":
        ha(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          t
        );
        break;
      case "xlinkShow":
        ha(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          t
        );
        break;
      case "xlinkTitle":
        ha(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          t
        );
        break;
      case "xlinkType":
        ha(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          t
        );
        break;
      case "xmlBase":
        ha(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          t
        );
        break;
      case "xmlLang":
        ha(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          t
        );
        break;
      case "xmlSpace":
        ha(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          t
        );
        break;
      case "is":
        Ys(e, "is", t);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N")
          a = tx.get(a) || a, Ys(e, a, t);
        else return;
    }
    be = !0;
  }
  function Uc(e, n, a, t, i, o) {
    switch (a) {
      case "style":
        sd(e, t, o);
        return;
      case "dangerouslySetInnerHTML":
        if (t != null) {
          if (typeof t != "object" || !("__html" in t))
            throw Error(u(61));
          if (a = t.__html, a != null) {
            if (i.children != null) throw Error(u(60));
            (o != null ? o.__html : void 0) !== a && (e.innerHTML = a);
          }
        }
        break;
      case "children":
        if (typeof t == "string") Kt(e, t);
        else if (typeof t == "number" || typeof t == "bigint")
          Kt(e, "" + t);
        else return;
        break;
      case "onScroll":
        t != null && ce("scroll", e);
        return;
      case "onScrollEnd":
        t != null && ce("scrollend", e);
        return;
      case "onClick":
        t != null && (e.onclick = Fn);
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
        if (!Xu.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (i = a.endsWith("Capture"), o = a.slice(2, i ? a.length - 7 : void 0), n = e[pn] || null, n = n != null ? n[a] : null, typeof n == "function" && e.removeEventListener(o, n, i), typeof t == "function")) {
              typeof n != "function" && n !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(o, t, i);
              break e;
            }
            be = !0, a in e ? e[a] = t : t === !0 ? e.setAttribute(a, "") : Ys(e, a, t);
          }
        return;
    }
    be = !0;
  }
  function on(e, n, a) {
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
        var t = !1, i = !1, o;
        for (o in a)
          if (a.hasOwnProperty(o)) {
            var c = a[o];
            if (c != null)
              switch (o) {
                case "src":
                  t = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(u(137, n));
                default:
                  Ae(e, n, o, c, a, null);
              }
          }
        i && Ae(e, n, "srcSet", a.srcSet, a, null), t && Ae(e, n, "src", a.src, a, null);
        return;
      case "input":
        ce("invalid", e);
        var h = o = c = i = null, g = null, C = null;
        for (t in a)
          if (a.hasOwnProperty(t)) {
            var T = a[t];
            if (T != null)
              switch (t) {
                case "name":
                  i = T;
                  break;
                case "type":
                  c = T;
                  break;
                case "checked":
                  g = T;
                  break;
                case "defaultChecked":
                  C = T;
                  break;
                case "value":
                  o = T;
                  break;
                case "defaultValue":
                  h = T;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (T != null)
                    throw Error(u(137, n));
                  break;
                default:
                  Ae(e, n, t, T, a, null);
              }
          }
        nd(
          e,
          o,
          h,
          g,
          C,
          c,
          i,
          !1
        );
        return;
      case "select":
        ce("invalid", e), t = c = o = null;
        for (i in a)
          if (a.hasOwnProperty(i) && (h = a[i], h != null))
            switch (i) {
              case "value":
                o = h;
                break;
              case "defaultValue":
                c = h;
                break;
              case "multiple":
                t = h;
              default:
                Ae(e, n, i, h, a, null);
            }
        n = o, a = c, e.multiple = !!t, n != null ? Qt(e, !!t, n, !1) : a != null && Qt(e, !!t, a, !0);
        return;
      case "textarea":
        ce("invalid", e), o = i = t = null;
        for (c in a)
          if (a.hasOwnProperty(c) && (h = a[c], h != null))
            switch (c) {
              case "value":
                t = h;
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
                Ae(e, n, c, h, a, null);
            }
        td(e, t, i, o);
        return;
      case "option":
        for (g in a)
          if (a.hasOwnProperty(g) && (t = a[g], t != null))
            switch (g) {
              case "selected":
                e.selected = t && typeof t != "function" && typeof t != "symbol";
                break;
              default:
                Ae(e, n, g, t, a, null);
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
        for (t = 0; t < hs.length; t++)
          ce(hs[t], e);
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
        for (C in a)
          if (a.hasOwnProperty(C) && (t = a[C], t != null))
            switch (C) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, n));
              default:
                Ae(e, n, C, t, a, null);
            }
        return;
      default:
        if (Lr(n)) {
          for (T in a)
            a.hasOwnProperty(T) && (t = a[T], t !== void 0 && Uc(
              e,
              n,
              T,
              t,
              a,
              void 0
            ));
          return;
        }
    }
    for (h in a)
      a.hasOwnProperty(h) && (t = a[h], t != null && Ae(e, n, h, t, a, null));
  }
  var qw = {};
  function Hw(e, n, a, t) {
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
        var i = null, o = null, c = null, h = null, g = null, C = null, T = null;
        for (N in a) {
          var D = a[N];
          if (a.hasOwnProperty(N) && D != null)
            switch (N) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                g = D;
              default:
                t.hasOwnProperty(N) || Ae(e, n, N, null, t, D);
            }
        }
        for (var j in t) {
          var N = t[j];
          if (D = a[j], t.hasOwnProperty(j) && (N != null || D != null))
            switch (j) {
              case "type":
                N !== D && (be = !0), o = N;
                break;
              case "name":
                N !== D && (be = !0), i = N;
                break;
              case "checked":
                N !== D && (be = !0), C = N;
                break;
              case "defaultChecked":
                N !== D && (be = !0), T = N;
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
                N !== D && Ae(
                  e,
                  n,
                  j,
                  N,
                  t,
                  D
                );
            }
        }
        Ur(
          e,
          c,
          h,
          g,
          C,
          T,
          o,
          i
        );
        return;
      case "select":
        N = c = h = j = null;
        for (o in a)
          if (g = a[o], a.hasOwnProperty(o) && g != null)
            switch (o) {
              case "value":
                break;
              case "multiple":
                N = g;
              default:
                t.hasOwnProperty(o) || Ae(
                  e,
                  n,
                  o,
                  null,
                  t,
                  g
                );
            }
        for (i in t)
          if (o = t[i], g = a[i], t.hasOwnProperty(i) && (o != null || g != null))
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
                o !== g && Ae(
                  e,
                  n,
                  i,
                  o,
                  t,
                  g
                );
            }
        n = h, a = c, t = N, j != null ? Qt(e, !!a, j, !1) : !!t != !!a && (n != null ? Qt(e, !!a, n, !0) : Qt(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        N = j = null;
        for (h in a)
          if (i = a[h], a.hasOwnProperty(h) && i != null && !t.hasOwnProperty(h))
            switch (h) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ae(e, n, h, null, t, i);
            }
        for (c in t)
          if (i = t[c], o = a[c], t.hasOwnProperty(c) && (i != null || o != null))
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
                i !== o && Ae(e, n, c, i, t, o);
            }
        ad(e, j, N);
        return;
      case "option":
        for (var q in a)
          if (j = a[q], a.hasOwnProperty(q) && j != null && !t.hasOwnProperty(q))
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
                  t,
                  j
                );
            }
        for (g in t)
          if (j = t[g], N = a[g], t.hasOwnProperty(g) && j !== N && (j != null || N != null))
            switch (g) {
              case "selected":
                j !== N && (be = !0), e.selected = j && typeof j != "function" && typeof j != "symbol";
                break;
              default:
                Ae(
                  e,
                  n,
                  g,
                  j,
                  t,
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
        for (var G in a)
          j = a[G], a.hasOwnProperty(G) && j != null && !t.hasOwnProperty(G) && Ae(e, n, G, null, t, j);
        for (C in t)
          if (j = t[C], N = a[C], t.hasOwnProperty(C) && j !== N && (j != null || N != null))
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
                  t,
                  N
                );
            }
        return;
      default:
        if (Lr(n)) {
          for (var te in a)
            j = a[te], a.hasOwnProperty(te) && j !== void 0 && !t.hasOwnProperty(te) && Uc(
              e,
              n,
              te,
              void 0,
              t,
              j
            );
          for (T in t)
            j = t[T], N = a[T], !t.hasOwnProperty(T) || j === N || j === void 0 && N === void 0 || Uc(
              e,
              n,
              T,
              j,
              t,
              N
            );
          return;
        }
    }
    for (var z in a)
      j = a[z], a.hasOwnProperty(z) && j != null && !t.hasOwnProperty(z) && Ae(e, n, z, null, t, j);
    for (D in t)
      j = t[D], N = a[D], !t.hasOwnProperty(D) || j === N || j == null && N == null || Ae(e, n, D, j, t, N);
  }
  function hp(e) {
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
  function Yw() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, n = 0, a = performance.getEntriesByType("resource"), t = 0; t < a.length; t++) {
        var i = a[t], o = i.transferSize, c = i.initiatorType, h = i.duration;
        if (o && h && hp(c)) {
          for (c = 0, h = i.responseEnd, t += 1; t < a.length; t++) {
            var g = a[t], C = g.startTime;
            if (C > h) break;
            var T = g.transferSize, D = g.initiatorType;
            T && hp(D) && (g = g.responseEnd, c += T * (g < h ? 1 : (h - C) / (g - C)));
          }
          if (--t, n += 8 * (o + c) / (i.duration / 1e3), e++, 10 < e) break;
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
  function fp(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function pp(e, n) {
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
  function gp(e, n, a, t) {
    return a = ps(
      a
    ).createElement(e), a[en] = t, a[pn] = n, on(a, e, n), Xe(a), a;
  }
  function qc(e, n) {
    return e === "textarea" || e === "noscript" || typeof n.children == "string" || typeof n.children == "number" || typeof n.children == "bigint" || typeof n.dangerouslySetInnerHTML == "object" && n.dangerouslySetInnerHTML !== null && n.dangerouslySetInnerHTML.__html != null;
  }
  var Hc = null;
  function Qw() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Hc ? !1 : (Hc = e, !0) : (Hc = null, !1);
  }
  var Yc = typeof setTimeout == "function" ? setTimeout : void 0, Kw = typeof clearTimeout == "function" ? clearTimeout : void 0, mp = typeof Promise == "function" ? Promise : void 0, vp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Yc, Gw = typeof queueMicrotask == "function" ? queueMicrotask : typeof mp < "u" ? function(e) {
    return mp.resolve(null).then(e).catch(Vw);
  } : Yc;
  function Vw(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Ia(e) {
    return e === "head";
  }
  function yp(e, n) {
    var a = n, t = 0;
    do {
      var i = a.nextSibling;
      if (e.removeChild(a), i && i.nodeType === 8)
        if (a = i.data, a === "/$" || a === "/&") {
          if (t === 0) {
            e.removeChild(i), Ci(n);
            return;
          }
          t--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          t++;
        else if (a === "html")
          Xc(
            e.ownerDocument.documentElement
          );
        else if (a === "head") {
          a = e.ownerDocument.head, Xc(a);
          for (var o = a.firstChild; o; ) {
            var c = o.nextSibling, h = o.nodeName;
            o[Di] || h === "SCRIPT" || h === "STYLE" || h === "LINK" && o.rel.toLowerCase() === "stylesheet" || a.removeChild(o), o = c;
          }
        } else
          a === "body" && Xc(e.ownerDocument.body);
      a = i;
    } while (a);
    Ci(n);
  }
  function bp(e, n) {
    var a = e;
    e = 0;
    do {
      var t = a.nextSibling;
      if (a.nodeType === 1 ? n ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (n ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), t && t.nodeType === 8)
        if (a = t.data, a === "/$") {
          if (e === 0) break;
          e--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || e++;
      a = t;
    } while (a);
  }
  function kp(e, n, a) {
    if (n = CSS.escape(n) !== n ? "r-" + btoa(n).replace(/=/g, "") : n, e.style.viewTransitionName = n, a != null && (e.style.viewTransitionClass = a), a = getComputedStyle(e), a.display === "inline") {
      if (n = e.getClientRects(), n.length === 1) var t = 1;
      else
        for (var i = t = 0; i < n.length; i++) {
          var o = n[i];
          0 < o.width && 0 < o.height && t++;
        }
      t === 1 && (e = e.style, e.display = n.length === 1 ? "inline-block" : "block", e.marginTop = "-" + a.paddingTop, e.marginBottom = "-" + a.paddingBottom);
    }
  }
  function xp(e, n) {
    e = e.style, n = n.style;
    var a = n != null ? n.hasOwnProperty("viewTransitionName") ? n.viewTransitionName : n.hasOwnProperty("view-transition-name") ? n["view-transition-name"] : null : null;
    e.viewTransitionName = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), a = n != null ? n.hasOwnProperty("viewTransitionClass") ? n.viewTransitionClass : n.hasOwnProperty("view-transition-class") ? n["view-transition-class"] : null : null, e.viewTransitionClass = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), e.display === "inline-block" && (n == null ? e.display = e.margin = "" : (a = n.display, e.display = a == null || typeof a == "boolean" ? "" : a, a = n.margin, a != null ? e.margin = a : (a = n.hasOwnProperty("marginTop") ? n.marginTop : n["margin-top"], e.marginTop = a == null || typeof a == "boolean" ? "" : a, n = n.hasOwnProperty("marginBottom") ? n.marginBottom : n["margin-bottom"], e.marginBottom = n == null || typeof n == "boolean" ? "" : n)));
  }
  function Zw(e, n, a) {
    return a = a.ownerDocument.defaultView, {
      rect: e,
      abs: n.position === "absolute" || n.position === "fixed",
      clip: n.clipPath !== "none" || n.overflow !== "visible" || n.filter !== "none" || n.mask !== "none" || n.mask !== "none" || n.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= a.innerHeight && e.left <= a.innerWidth
    };
  }
  function Qc(e) {
    var n = e.getBoundingClientRect(), a = getComputedStyle(e);
    return Zw(n, a, e);
  }
  function $w(e) {
    return e.documentElement.clientHeight;
  }
  function Pw(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Xw(e, n, a, t, i, o, c, h, g) {
    var C = n.nodeType === 9 ? n : n.ownerDocument;
    try {
      var T = C.startViewTransition({
        update: function() {
          var j = C.defaultView, N = j.navigation && j.navigation.transition, q = C.fonts.status;
          t();
          var G = [];
          if (q === "loaded" && ($w(C), C.fonts.status === "loading" && G.push(C.fonts.ready)), q = G.length, e !== null)
            for (var te = e.suspenseyImages, z = 0, k = 0; k < te.length; k++) {
              var R = te[k];
              if (!R.complete) {
                var E = R.getBoundingClientRect();
                if (0 < E.bottom && 0 < E.right && E.top < j.innerHeight && E.left < j.innerWidth) {
                  if (z += Qp(R), z > Wo) {
                    G.length = q;
                    break;
                  }
                  R = new Promise(
                    Pw.bind(R)
                  ), G.push(R);
                }
              }
            }
          if (0 < G.length)
            return j = Promise.race([
              Promise.all(G),
              new Promise(function(Q) {
                return setTimeout(Q, 500);
              })
            ]).then(i, i), (N ? Promise.allSettled([N.finished, j]) : j).then(o, o);
          if (i(), N)
            return N.finished.then(
              o,
              o
            );
          o();
        },
        types: a
      });
      C.__reactViewTransition = T;
      var D = [];
      return T.ready.then(
        function() {
          for (var j = C.documentElement.getAnimations({
            subtree: !0
          }), N = 0; N < j.length; N++) {
            var q = j[N], G = q.effect, te = G.pseudoElement;
            if (te != null && te.startsWith("::view-transition")) {
              D.push(q), q = G.getKeyframes();
              for (var z = te = void 0, k = !0, R = 0; R < q.length; R++) {
                var E = q[R], Q = E.width;
                if (te === void 0) te = Q;
                else if (te !== Q) {
                  k = !1;
                  break;
                }
                if (Q = E.height, z === void 0) z = Q;
                else if (z !== Q) {
                  k = !1;
                  break;
                }
                delete E.width, delete E.height, E.transform === "none" && delete E.transform;
              }
              k && te !== void 0 && z !== void 0 && (G.setKeyframes(q), k = getComputedStyle(
                G.target,
                G.pseudoElement
              ), k.width !== te || k.height !== z) && (k = q[0], k.width = te, k.height = z, k = q[q.length - 1], k.width = te, k.height = z, G.setKeyframes(q));
            }
          }
          c();
        },
        function(j) {
          C.__reactViewTransition === T && (C.__reactViewTransition = null);
          try {
            if (typeof j == "object" && j !== null)
              switch (j.name) {
                case "InvalidStateError":
                  (j.message === "View transition was skipped because document visibility state is hidden." || j.message === "Skipping view transition because document visibility state has become hidden." || j.message === "Skipping view transition because viewport size changed." || j.message === "Transition was aborted because of invalid state") && (j = null);
              }
            j !== null && g(j);
          } finally {
            t(), i(), c();
          }
        }
      ), T.finished.finally(function() {
        for (var j = 0; j < D.length; j++)
          D[j].cancel();
        C.__reactViewTransition === T && (C.__reactViewTransition = null), h();
      }), T;
    } catch {
      return t(), i(), c(), null;
    }
  }
  function Rt(e, n) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + n + ")";
  }
  Rt.prototype.animate = function(e, n) {
    return n = typeof n == "number" ? { duration: n } : M({}, n), n.pseudoElement = this._selector, this._scope.animate(e, n);
  }, Rt.prototype.getAnimations = function() {
    for (var e = this._scope, n = this._selector, a = e.getAnimations({ subtree: !0 }), t = [], i = 0; i < a.length; i++) {
      var o = a[i].effect;
      o !== null && o.target === e && o.pseudoElement === n && t.push(a[i]);
    }
    return t;
  }, Rt.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function wp(e) {
    return {
      name: e,
      group: new Rt("group", e),
      imagePair: new Rt("image-pair", e),
      old: new Rt("old", e),
      new: new Rt("new", e)
    };
  }
  function En(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  En.prototype.addEventListener = function(e, n, a) {
    var t = null, i = null;
    if (!(a != null && typeof a != "boolean" && (t = a.signal || null, t !== null && t.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var o = this._eventListeners;
      if (jp(o, e, n, a) === -1) {
        var c = this, h = n;
        a != null && typeof a != "boolean" && a.once === !0 && (h = function(g) {
          c.removeEventListener(
            e,
            n,
            a
          ), typeof n == "function" ? n.call(this, g) : n.handleEvent(g);
        }), t !== null && (i = c.removeEventListener.bind(
          c,
          e,
          n,
          a
        ), t.addEventListener("abort", i, { once: !0 }), i = t.removeEventListener.bind(t, "abort", i)), t = ki(a), o.push({
          type: e,
          listener: n,
          optionsOrUseCapture: a,
          attachedListener: h,
          cleanup: i
        }), y(
          this._fragmentFiber.child,
          !1,
          Iw,
          e,
          h,
          t
        );
      }
      this._eventListeners = o;
    }
  };
  function Iw(e, n, a, t) {
    return I(e).addEventListener(
      n,
      a,
      t
    ), !1;
  }
  En.prototype.removeEventListener = function(e, n, a) {
    var t = this._eventListeners;
    if (t !== null && (n = jp(
      t,
      e,
      n,
      a
    ), n !== -1)) {
      var i = t[n];
      a = i.attachedListener;
      var o = i.cleanup;
      i = ki(i.optionsOrUseCapture), y(
        this._fragmentFiber.child,
        !1,
        Jw,
        e,
        a,
        i
      ), t.splice(n, 1), o !== null && o();
    }
  };
  function Jw(e, n, a, t) {
    return I(e).removeEventListener(
      n,
      a,
      t
    ), !1;
  }
  function ki(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Sp(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function jp(e, n, a, t) {
    if (e.length === 0) return -1;
    t = Sp(t);
    for (var i = 0; i < e.length; i++) {
      var o = e[i];
      if (o.type === n && o.listener === a && Sp(o.optionsOrUseCapture) === t)
        return i;
    }
    return -1;
  }
  En.prototype.dispatchEvent = function(e) {
    var n = _(
      this._fragmentFiber
    );
    if (n === null) return !0;
    n = I(n);
    var a = this._eventListeners;
    if (a !== null && 0 < a.length || !e.bubbles) {
      var t = n.nodeType === 9 ? n.createComment("") : document.createTextNode("");
      if (a)
        for (var i = 0; i < a.length; i++) {
          var o = a[i];
          t.addEventListener(
            o.type,
            o.attachedListener,
            ki(o.optionsOrUseCapture)
          );
        }
      if (n.appendChild(t), e = t.dispatchEvent(e), a)
        for (i = 0; i < a.length; i++)
          o = a[i], t.removeEventListener(
            o.type,
            o.attachedListener,
            ki(o.optionsOrUseCapture)
          );
      return n.removeChild(t), e;
    }
    return n.dispatchEvent(e);
  }, En.prototype.focus = function(e) {
    y(
      this._fragmentFiber.child,
      !0,
      zp,
      e,
      void 0,
      void 0
    );
  };
  function zp(e, n) {
    return e.tag === 6 ? !1 : (e = I(e), c1(e, n));
  }
  En.prototype.focusLast = function(e) {
    var n = [];
    y(
      this._fragmentFiber.child,
      !0,
      Kc,
      n,
      void 0,
      void 0
    );
    for (var a = n.length - 1; 0 <= a && !zp(n[a], e); a--) ;
  };
  function Kc(e, n) {
    return n.push(e), !1;
  }
  En.prototype.blur = function() {
    var e = _(
      this._fragmentFiber
    );
    e !== null && (e = I(e), e = ps(e).activeElement, e !== null && y(
      this._fragmentFiber.child,
      !1,
      Fw,
      e,
      void 0,
      void 0
    ));
  };
  function Fw(e, n) {
    return e.tag === 6 ? !1 : (e = I(e), e === n || e.contains(n) ? (n.blur(), !0) : !1);
  }
  En.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), y(
      this._fragmentFiber.child,
      !1,
      Ww,
      e,
      void 0,
      void 0
    );
  };
  function Ww(e, n) {
    return e.tag === 6 || (e = I(e), n.observe(e)), !1;
  }
  En.prototype.unobserveUsing = function(e) {
    var n = this._observers;
    if (n !== null && n.has(e)) {
      n.delete(e), y(
        this._fragmentFiber.child,
        !1,
        e1,
        e,
        void 0,
        void 0
      );
      for (var a = n = 0; a < Pn.length; a++) {
        var t = Pn[a];
        t.fragmentInstance === this && t.observer === e ? e.unobserve(t.instance) : Pn[n++] = t;
      }
      Pn.length = n;
    }
  };
  function e1(e, n) {
    return e.tag === 6 || (e = I(e), n.unobserve(e)), !1;
  }
  var Pn = [], Gc = !1;
  function n1(e, n, a) {
    Pn.push({
      fragmentInstance: e,
      observer: n,
      instance: a
    }), Gc || (Gc = !0, u1(function() {
      Gc = !1;
      var t = Pn;
      Pn = [];
      for (var i = 0; i < t.length; i++) {
        var o = t[i];
        o.observer.unobserve(o.instance);
      }
    }));
  }
  En.prototype.getClientRects = function() {
    var e = [];
    return y(
      this._fragmentFiber.child,
      !1,
      a1,
      e,
      void 0,
      void 0
    ), e;
  };
  function a1(e, n) {
    if (e.tag === 6) {
      e = e.stateNode;
      var a = e.ownerDocument.createRange();
      a.selectNodeContents(e), n.push.apply(n, a.getClientRects());
    } else
      e = I(e), n.push.apply(n, e.getClientRects());
    return !1;
  }
  En.prototype.getRootNode = function(e) {
    var n = _(
      this._fragmentFiber
    );
    return n === null ? this : I(n).getRootNode(e);
  }, En.prototype.compareDocumentPosition = function(e) {
    var n = _(
      this._fragmentFiber
    );
    if (n === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var a = [];
    y(
      this._fragmentFiber.child,
      !1,
      Kc,
      a,
      void 0,
      void 0
    );
    var t = I(n);
    if (a.length === 0) {
      if (a = t, O(this._fragmentFiber)) {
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
        n != null && (a = n);
      }
      n = this._fragmentFiber;
      var i = t = a.compareDocumentPosition(e);
      return a === e ? i = Node.DOCUMENT_POSITION_CONTAINS : t & Node.DOCUMENT_POSITION_CONTAINED_BY && (a = $(n)[1], a === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = I(a).compareDocumentPosition(
        e
      ), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    n = I(a[0]), i = I(a[a.length - 1]);
    var o = O(this._fragmentFiber) ? n.parentElement : t;
    if (o == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    t = o.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY, o = o.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = n.compareDocumentPosition(e), h = i.compareDocumentPosition(e), g = c & Node.DOCUMENT_POSITION_CONTAINED_BY || h & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return h = t && o && c & Node.DOCUMENT_POSITION_FOLLOWING && h & Node.DOCUMENT_POSITION_PRECEDING, n = t && n === e || o && i === e || g || h ? Node.DOCUMENT_POSITION_CONTAINED_BY : !t && n === e || !o && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, n & Node.DOCUMENT_POSITION_DISCONNECTED || n & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || t1(
      n,
      this._fragmentFiber,
      a[0],
      a[a.length - 1],
      e
    ) ? n : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function t1(e, n, a, t, i) {
    var o = rt(i);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (a = !!o)
        e: {
          for (; o !== null; ) {
            if (o.tag === 7 && (o === n || o.alternate === n)) {
              a = !0;
              break e;
            }
            o = o.return;
          }
          a = !1;
        }
      return a;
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((n = !!o) && !(n = o === a) && (n = Ne(
      a,
      o,
      se
    ), n === null ? n = !1 : (y(
      n,
      !0,
      Me,
      o,
      a
    ), o = je, je = null, n = o !== null)), n) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((n = !!o) && !(n = o === t) && (n = Ne(
      t,
      o,
      se
    ), n === null ? n = !1 : (y(
      n,
      !0,
      Ze,
      o,
      t
    ), o = je, ye = je = null, n = o !== null)), n) : !1;
  }
  function Cp(e, n) {
    var a = e.ownerDocument.createRange();
    a.selectNodeContents(e), e = a.getBoundingClientRect(), window.scrollTo(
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
      Kc,
      n,
      void 0,
      void 0
    );
    var a = e !== !1;
    if (n.length === 0) {
      var t = $(
        this._fragmentFiber
      );
      if (t = a ? t[1] || t[0] || _(this._fragmentFiber) : t[0] || t[1], t === null) return;
      if (t.tag === 6) {
        e = I(t), Cp(e, a);
        return;
      }
      if (t = I(t), t.nodeType !== 9) {
        if (t.nodeType === 11) {
          a = "host" in t ? t.host : null, a !== null && a.scrollIntoView(e);
          return;
        }
        t.scrollIntoView(e);
      }
    }
    for (t = a ? n.length - 1 : 0; t !== (a ? -1 : n.length); ) {
      var i = n[t];
      i.tag === 6 ? (i = I(i), Cp(i, a)) : I(i).scrollIntoView(e), t += a ? -1 : 1;
    }
  };
  function i1(e, n) {
    return e = I(e), Ap(e, n), !1;
  }
  function Ap(e, n) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(n);
  }
  function Rp(e, n) {
    var a = n._eventListeners;
    if (a !== null)
      for (var t = 0; t < a.length; t++) {
        var i = a[t];
        e.addEventListener(
          i.type,
          i.attachedListener,
          ki(i.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (a = n._observers, a !== null && a.forEach(function(o) {
      for (var c = 0, h = 0; h < Pn.length; h++) {
        var g = Pn[h];
        (g.fragmentInstance !== n || g.observer !== o || g.instance !== e) && (Pn[c++] = g);
      }
      Pn.length = c, o.observe(e);
    }), Ap(e, n));
  }
  function s1(e, n) {
    var a = n._eventListeners;
    if (a !== null)
      for (var t = 0; t < a.length; t++) {
        var i = a[t];
        e.removeEventListener(
          i.type,
          i.attachedListener,
          ki(i.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (a = n._observers, a !== null && a.forEach(function(o) {
      typeof o.rootMargin == "string" ? n1(
        n,
        o,
        e
      ) : o.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(n));
  }
  function Vc(e) {
    var n = e.firstChild;
    for (n && n.nodeType === 10 && (n = n.nextSibling); n; ) {
      var a = n;
      switch (n = n.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Vc(a), Hs(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(a);
    }
  }
  function o1(e, n, a, t) {
    for (; e.nodeType === 1; ) {
      var i = a;
      if (e.nodeName.toLowerCase() !== n.toLowerCase()) {
        if (!t && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (t) {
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
  function r1(e, n, a) {
    if (n === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = qn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Np(e, n) {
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
  function l1(e, n) {
    var a = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = n;
    else if (e.data !== "$?" || a.readyState !== "loading")
      n();
    else {
      var t = function() {
        n(), a.removeEventListener("DOMContentLoaded", t);
      };
      a.addEventListener("DOMContentLoaded", t), e._reactRetry = t;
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
  function Tp(e) {
    e = e.nextSibling;
    for (var n = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (n === 0)
            return qn(e.nextSibling);
          n--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || n++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Ep(e) {
    e = e.previousSibling;
    for (var n = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (n === 0) return e;
          n--;
        } else a !== "/$" && a !== "/&" || n++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function c1(e, n) {
    function a() {
      t = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var t = !1;
    try {
      e.ownerDocument.addEventListener("focus", a, !0), (e.focus || HTMLElement.prototype.focus).call(e, n);
    } finally {
      e.ownerDocument.removeEventListener("focus", a, !0);
    }
    return t;
  }
  function u1(e) {
    vp(function() {
      vp(function(n) {
        return e(n);
      });
    });
  }
  function Dp(e, n, a) {
    switch (n = ps(a), e) {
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
  function _p(e, n, a) {
    for (var t in a) {
      var i = a[t];
      a.hasOwnProperty(t) && i != null && Ae(e, n, t, null, qw, i);
    }
    a.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Fn && (e.onclick = null), Hs(e);
  }
  function Xc(e) {
    for (var n = e.attributes; n.length; )
      e.removeAttributeNode(n[0]);
    Hs(e);
  }
  var Hn = /* @__PURE__ */ new Map(), Mp = /* @__PURE__ */ new Set();
  function gs(e) {
    if (typeof e.getRootNode == "function") {
      var n = e.getRootNode();
      if (n.nodeType === 9 || n.nodeType === 11) return n;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var za = ee.d;
  ee.d = {
    f: d1,
    r: h1,
    D: f1,
    C: p1,
    L: g1,
    m: m1,
    X: y1,
    S: v1,
    M: b1
  };
  function d1() {
    var e = za.f(), n = Go();
    return e || n;
  }
  function h1(e) {
    var n = qt(e);
    n !== null && n.tag === 5 && n.type === "form" ? Oh(n) : za.r(e);
  }
  var xi = typeof document > "u" ? null : document;
  function Op(e, n, a) {
    var t = xi;
    if (t && typeof n == "string" && n) {
      var i = Dn(n);
      i = 'link[rel="' + e + '"][href="' + i + '"]', typeof a == "string" && (i += '[crossorigin="' + a + '"]'), Mp.has(i) || (Mp.add(i), e = { rel: e, crossOrigin: a, href: n }, t.querySelector(i) === null && (n = t.createElement("link"), on(n, "link", e), Xe(n), t.head.appendChild(n)));
    }
  }
  function f1(e) {
    za.D(e), Op("dns-prefetch", e, null);
  }
  function p1(e, n) {
    za.C(e, n), Op("preconnect", e, n);
  }
  function g1(e, n, a) {
    za.L(e, n, a);
    var t = xi;
    if (t && e && n) {
      var i = 'link[rel="preload"][as="' + Dn(n) + '"]';
      n === "image" && a && a.imageSrcSet ? (i += '[imagesrcset="' + Dn(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (i += '[imagesizes="' + Dn(
        a.imageSizes
      ) + '"]')) : i += '[href="' + Dn(e) + '"]';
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
          href: n === "image" && a && a.imageSrcSet ? void 0 : e,
          as: n
        },
        a
      ), Hn.set(o, e), t.querySelector(i) !== null || n === "style" && t.querySelector(ms(o)) || n === "script" && t.querySelector(vs(o))))) {
        var c = t.createElement("link");
        on(c, "link", e), n === "style" && (c[qs] = !0, c.onload = c.onerror = function() {
          $u(c);
        }), Xe(c), t.head.appendChild(c);
      }
    }
  }
  function m1(e, n) {
    za.m(e, n);
    var a = xi;
    if (a && e) {
      var t = n && typeof n.as == "string" ? n.as : "script", i = 'link[rel="modulepreload"][as="' + Dn(t) + '"][href="' + Dn(e) + '"]', o = i;
      switch (t) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          o = Si(e);
      }
      if (!Hn.has(o) && (e = M({ rel: "modulepreload", href: e }, n), Hn.set(o, e), a.querySelector(i) === null)) {
        switch (t) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(vs(o)))
              return;
        }
        t = a.createElement("link"), on(t, "link", e), Xe(t), a.head.appendChild(t);
      }
    }
  }
  function v1(e, n, a) {
    za.S(e, n, a);
    var t = xi;
    if (t && e) {
      var i = Ht(t).hoistableStyles, o = wi(e);
      n = n || "default";
      var c = i.get(o);
      if (!c) {
        var h = { loading: 0, preload: null };
        if (c = t.querySelector(
          ms(o)
        ))
          h.loading = 5;
        else {
          e = M(
            { rel: "stylesheet", href: e, "data-precedence": n },
            a
          ), (a = Hn.get(o)) && Ic(e, a);
          var g = c = t.createElement("link");
          Xe(g), on(g, "link", e), g._p = new Promise(function(C, T) {
            g.onload = C, g.onerror = T;
          }), g.addEventListener("load", function() {
            h.loading |= 1;
          }), g.addEventListener("error", function() {
            h.loading |= 2;
          }), h.loading |= 4, Jo(c, n, t);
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
  function y1(e, n) {
    za.X(e, n);
    var a = xi;
    if (a && e) {
      var t = Ht(a).hoistableScripts, i = Si(e), o = t.get(i);
      o || (o = a.querySelector(vs(i)), o || (e = M({ src: e, async: !0 }, n), (n = Hn.get(i)) && Jc(e, n), o = a.createElement("script"), Xe(o), on(o, "link", e), a.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, t.set(i, o));
    }
  }
  function b1(e, n) {
    za.M(e, n);
    var a = xi;
    if (a && e) {
      var t = Ht(a).hoistableScripts, i = Si(e), o = t.get(i);
      o || (o = a.querySelector(vs(i)), o || (e = M({ src: e, async: !0, type: "module" }, n), (n = Hn.get(i)) && Jc(e, n), o = a.createElement("script"), Xe(o), on(o, "link", e), a.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, t.set(i, o));
    }
  }
  function Up(e, n, a, t) {
    var i = (i = Aa.current) ? gs(i) : null;
    if (!i) throw Error(u(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (a = wi(a.href), n = Ht(
          i
        ).hoistableStyles, t = n.get(a), t || (t = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, n.set(a, t)), t) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = wi(a.href);
          var o = Ht(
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
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, Hn.set(e, o)), k1(
            i,
            e,
            o,
            c.state
          ))), n && t === null)
            throw Error(u(528, ""));
          return c;
        }
        if (n && t !== null)
          throw Error(u(529, ""));
        return null;
      case "script":
        return n = a.async, a = a.src, typeof a == "string" && n && typeof n != "function" && typeof n != "symbol" ? (a = Si(a), n = Ht(
          i
        ).hoistableScripts, t = n.get(a), t || (t = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, n.set(a, t)), t) : { type: "void", instance: null, count: 0, state: null };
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
  function Bp(e) {
    return M({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function k1(e, n, a, t) {
    if (n = e.querySelector(
      'link[rel="preload"][as="style"][' + n + "]"
    )) {
      if (n[qs] !== !0) {
        t.loading = 1;
        return;
      }
    } else
      n = e.createElement("link"), n[qs] = !0, n.onload = n.onerror = $u.bind(null, n), on(n, "link", a), Xe(n), e.head.appendChild(n);
    t.preload = n, n.addEventListener("load", function() {
      return t.loading |= 1;
    }), n.addEventListener("error", function() {
      return t.loading |= 2;
    });
  }
  function Si(e) {
    return '[src="' + Dn(e) + '"]';
  }
  function vs(e) {
    return "script[async]" + e;
  }
  function Lp(e, n, a) {
    if (n.count++, n.instance === null)
      switch (n.type) {
        case "style":
          var t = e.querySelector(
            'style[data-href~="' + Dn(a.href) + '"]'
          );
          if (t)
            return n.instance = t, Xe(t), t;
          var i = M({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return t = (e.ownerDocument || e).createElement(
            "style"
          ), Xe(t), on(t, "style", i), Jo(t, a.precedence, e), n.instance = t;
        case "stylesheet":
          i = wi(a.href);
          var o = e.querySelector(
            ms(i)
          );
          if (o)
            return n.state.loading |= 4, n.instance = o, Xe(o), o;
          t = Bp(a), (i = Hn.get(i)) && Ic(t, i), o = (e.ownerDocument || e).createElement("link"), Xe(o);
          var c = o;
          return c._p = new Promise(function(h, g) {
            c.onload = h, c.onerror = g;
          }), on(o, "link", t), n.state.loading |= 4, Jo(o, a.precedence, e), n.instance = o;
        case "script":
          return o = Si(a.src), (i = e.querySelector(
            vs(o)
          )) ? (n.instance = i, Xe(i), i) : (t = a, (i = Hn.get(o)) && (t = M({}, a), Jc(t, i)), e = e.ownerDocument || e, i = e.createElement("script"), Xe(i), on(i, "link", t), e.head.appendChild(i), n.instance = i);
        case "void":
          return null;
        default:
          throw Error(u(443, n.type));
      }
    else
      n.type === "stylesheet" && (n.state.loading & 4) === 0 && (t = n.instance, n.state.loading |= 4, Jo(t, a.precedence, e));
    return n.instance;
  }
  function Jo(e, n, a) {
    for (var t = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), i = t.length ? t[t.length - 1] : null, o = i, c = 0; c < t.length; c++) {
      var h = t[c];
      if (h.dataset.precedence === n) o = h;
      else if (o !== i) break;
    }
    o ? o.parentNode.insertBefore(e, o.nextSibling) : (n = a.nodeType === 9 ? a.head : a, n.insertBefore(e, n.firstChild));
  }
  function Ic(e, n) {
    e.crossOrigin == null && (e.crossOrigin = n.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = n.referrerPolicy), e.title == null && (e.title = n.title);
  }
  function Jc(e, n) {
    e.crossOrigin == null && (e.crossOrigin = n.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = n.referrerPolicy), e.integrity == null && (e.integrity = n.integrity);
  }
  var Fo = null;
  function qp(e, n, a) {
    if (Fo === null) {
      var t = /* @__PURE__ */ new Map(), i = Fo = /* @__PURE__ */ new Map();
      i.set(a, t);
    } else
      i = Fo, t = i.get(a), t || (t = /* @__PURE__ */ new Map(), i.set(a, t));
    if (t.has(e)) return t;
    for (t.set(e, null), a = a.getElementsByTagName(e), i = 0; i < a.length; i++) {
      var o = a[i];
      if (!(o[Di] || o[en] || e === "link" && o.getAttribute("rel") === "stylesheet") && o.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = o.getAttribute(n) || "";
        c = e + c;
        var h = t.get(c);
        h ? h.push(o) : t.set(c, [o]);
      }
    }
    return t;
  }
  function Fc(e, n, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      n === "title" ? e.querySelector("head > title") : null
    );
  }
  function x1(e, n, a) {
    if (a === 1 || n.itemProp != null) return !1;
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
  function Hp(e, n) {
    return e === "img" && n.src != null && n.src !== "" && n.onLoad == null && n.loading !== "lazy";
  }
  function Yp(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Qp(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Kp(e, n) {
    typeof n.decode == "function" && (e.imgCount++, n.complete || (e.imgBytes += Qp(n), e.suspenseyImages.push(n)), e = j1.bind(e), n.decode().then(e, e));
  }
  function w1(e, n, a, t) {
    if (a.type === "stylesheet" && (typeof t.media != "string" || matchMedia(t.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var i = wi(t.href), o = n.querySelector(
          ms(i)
        );
        if (o) {
          n = o._p, n !== null && typeof n == "object" && typeof n.then == "function" && (e.count++, e = ys.bind(e), n.then(e, e)), a.state.loading |= 4, a.instance = o, Xe(o);
          return;
        }
        o = n.ownerDocument || n, t = Bp(t), (i = Hn.get(i)) && Ic(t, i), o = o.createElement("link"), Xe(o);
        var c = o;
        c._p = new Promise(function(h, g) {
          c.onload = h, c.onerror = g;
        }), on(o, "link", t), a.instance = o;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, n), (n = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = ys.bind(e), n.addEventListener("load", a), n.addEventListener("error", a));
    }
  }
  var Wo = 0;
  function S1(e, n) {
    return e.stylesheets && e.count === 0 && nr(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var t = setTimeout(function() {
        if (e.stylesheets && nr(e, e.stylesheets), e.unsuspend) {
          var o = e.unsuspend;
          e.unsuspend = null, o();
        }
      }, 6e4 + n);
      0 < e.imgBytes && Wo === 0 && (Wo = 62500 * Yw());
      var i = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && nr(e, e.stylesheets), e.unsuspend)) {
            var o = e.unsuspend;
            e.unsuspend = null, o();
          }
        },
        (e.imgBytes > Wo ? 50 : 800) + n
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(t), clearTimeout(i);
      };
    } : null;
  }
  function Gp(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) nr(e, e.stylesheets);
      else if (e.unsuspend) {
        var n = e.unsuspend;
        e.unsuspend = null, n();
      }
    }
  }
  function ys() {
    this.count--, Gp(this);
  }
  function j1() {
    this.imgCount--, Gp(this);
  }
  var er = null;
  function nr(e, n) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, er = /* @__PURE__ */ new Map(), n.forEach(z1, e), er = null, ys.call(e));
  }
  function z1(e, n) {
    if (!(n.state.loading & 4)) {
      var a = er.get(e);
      if (a) var t = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), er.set(e, a);
        for (var i = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), o = 0; o < i.length; o++) {
          var c = i[o];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (a.set(c.dataset.precedence, c), t = c);
        }
        t && a.set(null, t);
      }
      i = n.instance, c = i.getAttribute("data-precedence"), o = a.get(c) || t, o === t && a.set(null, i), a.set(c, i), this.count++, t = ys.bind(this), i.addEventListener("load", t), i.addEventListener("error", t), o ? o.parentNode.insertBefore(i, o.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), n.state.loading |= 4;
    }
  }
  var ji = {
    $$typeof: X,
    Provider: null,
    Consumer: null,
    _currentValue: ua,
    _currentValue2: ua,
    _threadCount: 0
  };
  function C1(e, n, a, t, i, o, c, h, g) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Dr(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Dr(0), this.hiddenUpdates = Dr(null), this.identifierPrefix = t, this.onUncaughtError = i, this.onCaughtError = o, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = g, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Vp(e, n, a, t, i, o, c, h, g, C, T, D) {
    return e = new C1(
      e,
      n,
      a,
      c,
      g,
      C,
      T,
      D,
      h
    ), n = 1, o === !0 && (n |= 24), o = gn(3, null, null, n), e.current = o, o.stateNode = e, n = fl(), n.refCount++, e.pooledCache = n, n.refCount++, o.memoizedState = {
      element: t,
      isDehydrated: a,
      cache: n
    }, vl(o), e;
  }
  function Zp(e) {
    return e ? (e = It, e) : It;
  }
  function $p(e, n, a, t, i, o) {
    i = Zp(i), t.context === null ? t.context = i : t.pendingContext = i, t = La(n), t.payload = { element: a }, o = o === void 0 ? null : o, o !== null && (t.callback = o), a = qa(e, t, n), a !== null && (bn(a, e, n), Xi(a, e, n));
  }
  function Pp(e, n) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < n ? a : n;
    }
  }
  function Wc(e, n) {
    Pp(e, n), (e = e.alternate) && Pp(e, n);
  }
  function Xp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var n = dt(e, 67108864);
      n !== null && bn(n, e, 67108864), Wc(e, 67108864);
    }
  }
  function Ip(e) {
    if (e.tag === 13 || e.tag === 31) {
      var n = Tn();
      n = _r(n);
      var a = dt(e, n);
      a !== null && bn(a, e, n), Wc(e, n);
    }
  }
  var zi = !0;
  function A1(e, n, a, t) {
    var i = Z.T;
    Z.T = null;
    var o = ee.p;
    try {
      ee.p = 2, eu(e, n, a, t);
    } finally {
      ee.p = o, Z.T = i;
    }
  }
  function R1(e, n, a, t) {
    var i = Z.T;
    Z.T = null;
    var o = ee.p;
    try {
      ee.p = 8, eu(e, n, a, t);
    } finally {
      ee.p = o, Z.T = i;
    }
  }
  function eu(e, n, a, t) {
    if (zi) {
      var i = nu(t);
      if (i === null)
        Oc(
          e,
          n,
          t,
          ar,
          a
        ), Fp(e, t);
      else if (T1(
        i,
        e,
        n,
        a,
        t
      ))
        t.stopPropagation();
      else if (Fp(e, t), n & 4 && -1 < N1.indexOf(e)) {
        for (; i !== null; ) {
          var o = qt(i);
          if (o !== null)
            switch (o.tag) {
              case 3:
                if (o = o.stateNode, o.current.memoizedState.isDehydrated) {
                  var c = ot(o.pendingLanes);
                  if (c !== 0) {
                    var h = o;
                    for (h.pendingLanes |= 2, h.entangledLanes |= 2; c; ) {
                      var g = 1 << 31 - Sn(c);
                      h.entanglements[1] |= g, c &= ~g;
                    }
                    la(o), (we & 6) === 0 && (Yo = xn() + 500, ds(0));
                  }
                }
                break;
              case 31:
              case 13:
                h = dt(o, 2), h !== null && bn(h, o, 2), Go(), Wc(o, 2);
            }
          if (o = nu(t), o === null && Oc(
            e,
            n,
            t,
            ar,
            a
          ), o === i) break;
          i = o;
        }
        i !== null && t.stopPropagation();
      } else
        Oc(
          e,
          n,
          t,
          null,
          a
        );
    }
  }
  function nu(e) {
    return e = Hr(e), au(e);
  }
  var ar = null;
  function au(e) {
    if (ar = null, e = rt(e), e !== null) {
      var n = m(e);
      if (n === null) e = null;
      else {
        var a = n.tag;
        if (a === 13) {
          if (e = A(n), e !== null) return e;
          e = null;
        } else if (a === 31) {
          if (e = v(n), e !== null) return e;
          e = null;
        } else if (a === 3) {
          if (n.stateNode.current.memoizedState.isDehydrated)
            return n.tag === 3 ? n.stateNode.containerInfo : null;
          e = null;
        } else n !== e && (e = null);
      }
    }
    return ar = e, null;
  }
  function Jp(e) {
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
        switch (Y0()) {
          case Ou:
            return 2;
          case Uu:
            return 8;
          case Ms:
          case Q0:
            return 32;
          case Bu:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var tu = !1, Ja = null, Fa = null, Wa = null, bs = /* @__PURE__ */ new Map(), ks = /* @__PURE__ */ new Map(), et = [], N1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Fp(e, n) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ja = null;
        break;
      case "dragenter":
      case "dragleave":
        Fa = null;
        break;
      case "mouseover":
      case "mouseout":
        Wa = null;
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
  function xs(e, n, a, t, i, o) {
    return e === null || e.nativeEvent !== o ? (e = {
      blockedOn: n,
      domEventName: a,
      eventSystemFlags: t,
      nativeEvent: o,
      targetContainers: [i]
    }, n !== null && (n = qt(n), n !== null && Xp(n)), e) : (e.eventSystemFlags |= t, n = e.targetContainers, i !== null && n.indexOf(i) === -1 && n.push(i), e);
  }
  function T1(e, n, a, t, i) {
    switch (n) {
      case "focusin":
        return Ja = xs(
          Ja,
          e,
          n,
          a,
          t,
          i
        ), !0;
      case "dragenter":
        return Fa = xs(
          Fa,
          e,
          n,
          a,
          t,
          i
        ), !0;
      case "mouseover":
        return Wa = xs(
          Wa,
          e,
          n,
          a,
          t,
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
            a,
            t,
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
            a,
            t,
            i
          )
        ), !0;
    }
    return !1;
  }
  function Wp(e) {
    var n = rt(e.target);
    if (n !== null) {
      var a = m(n);
      if (a !== null) {
        if (n = a.tag, n === 13) {
          if (n = A(a), n !== null) {
            e.blockedOn = n, Gu(e.priority, function() {
              Ip(a);
            });
            return;
          }
        } else if (n === 31) {
          if (n = v(a), n !== null) {
            e.blockedOn = n, Gu(e.priority, function() {
              Ip(a);
            });
            return;
          }
        } else if (n === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function tr(e) {
    if (e.blockedOn !== null) return !1;
    for (var n = e.targetContainers; 0 < n.length; ) {
      var a = nu(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var t = new a.constructor(
          a.type,
          a
        );
        qr = t, a.target.dispatchEvent(t), qr = null;
      } else
        return n = qt(a), n !== null && Xp(n), e.blockedOn = a, !1;
      n.shift();
    }
    return !0;
  }
  function eg(e, n, a) {
    tr(e) && a.delete(n);
  }
  function E1() {
    tu = !1, Ja !== null && tr(Ja) && (Ja = null), Fa !== null && tr(Fa) && (Fa = null), Wa !== null && tr(Wa) && (Wa = null), bs.forEach(eg), ks.forEach(eg);
  }
  function ir(e, n) {
    e.blockedOn === n && (e.blockedOn = null, tu || (tu = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      E1
    )));
  }
  var sr = null;
  function ng(e) {
    sr !== e && (sr = e, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        sr === e && (sr = null);
        for (var n = 0; n < e.length; n += 3) {
          var a = e[n], t = e[n + 1], i = e[n + 2];
          if (typeof t != "function") {
            if (au(t || a) === null)
              continue;
            break;
          }
          var o = qt(a);
          o !== null && (e.splice(n, 3), n -= 3, Ll(
            o,
            {
              pending: !0,
              data: i,
              method: a.method,
              action: t
            },
            t,
            i
          ));
        }
      }
    ));
  }
  function Ci(e) {
    function n(g) {
      return ir(g, e);
    }
    Ja !== null && ir(Ja, e), Fa !== null && ir(Fa, e), Wa !== null && ir(Wa, e), bs.forEach(n), ks.forEach(n);
    for (var a = 0; a < et.length; a++) {
      var t = et[a];
      t.blockedOn === e && (t.blockedOn = null);
    }
    for (; 0 < et.length && (a = et[0], a.blockedOn === null); )
      Wp(a), a.blockedOn === null && et.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (t = 0; t < a.length; t += 3) {
        var i = a[t], o = a[t + 1], c = i[pn] || null;
        if (typeof o == "function")
          c || ng(a);
        else if (c) {
          var h = null;
          if (o && o.hasAttribute("formAction")) {
            if (i = o, c = o[pn] || null)
              h = c.formAction;
            else if (au(i) !== null) continue;
          } else h = c.action;
          typeof h == "function" ? a[t + 1] = h : (a.splice(t, 3), t -= 3), ng(a);
        }
      }
  }
  function ag() {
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
      i !== null && (i(), i = null), t || setTimeout(a, 20);
    }
    function a() {
      if (!t && !navigation.transition) {
        var o = navigation.currentEntry;
        o && o.url != null && navigation.navigate(o.url, {
          state: o.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var t = !1, i = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", n), navigation.addEventListener("navigateerror", n), setTimeout(a, 100), function() {
        t = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", n), navigation.removeEventListener("navigateerror", n), i !== null && (i(), i = null);
      };
    }
  }
  function iu(e) {
    this._internalRoot = e;
  }
  or.prototype.render = iu.prototype.render = function(e) {
    var n = this._internalRoot;
    if (n === null) throw Error(u(409));
    var a = n.current, t = Tn();
    $p(a, t, e, n, null, null);
  }, or.prototype.unmount = iu.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var n = e.containerInfo;
      $p(e.current, 2, null, e, null, null), Go(), n[Lt] = null;
    }
  };
  function or(e) {
    this._internalRoot = e;
  }
  or.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var n = Ku();
      e = { blockedOn: null, target: e, priority: n };
      for (var a = 0; a < et.length && n !== 0 && n < et[a].priority; a++) ;
      et.splice(a, 0, e), a === 0 && Wp(e);
    }
  };
  var tg = l.version;
  if (tg !== "19.3.0")
    throw Error(
      u(
        527,
        tg,
        "19.3.0"
      )
    );
  ee.findDOMNode = function(e) {
    var n = e._reactInternals;
    if (n === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = b(n), e = e !== null ? x(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var D1 = {
    bundleType: 0,
    version: "19.3.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Z,
    reconcilerVersion: "19.3.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var rr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!rr.isDisabled && rr.supportsFiber)
      try {
        Ni = rr.inject(
          D1
        ), wn = rr;
      } catch {
      }
  }
  return Ss.createRoot = function(e, n) {
    if (!p(e)) throw Error(u(299));
    var a = !1, t = "", i = Vh, o = Zh, c = $h;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (t = n.identifierPrefix), n.onUncaughtError !== void 0 && (i = n.onUncaughtError), n.onCaughtError !== void 0 && (o = n.onCaughtError), n.onRecoverableError !== void 0 && (c = n.onRecoverableError)), n = Vp(
      e,
      1,
      !1,
      null,
      null,
      a,
      t,
      null,
      i,
      o,
      c,
      ag
    ), e[Lt] = n.current, Mc(e), new iu(n);
  }, Ss.hydrateRoot = function(e, n, a) {
    if (!p(e)) throw Error(u(299));
    var t = !1, i = "", o = Vh, c = Zh, h = $h, g = null;
    return a != null && (a.unstable_strictMode === !0 && (t = !0), a.identifierPrefix !== void 0 && (i = a.identifierPrefix), a.onUncaughtError !== void 0 && (o = a.onUncaughtError), a.onCaughtError !== void 0 && (c = a.onCaughtError), a.onRecoverableError !== void 0 && (h = a.onRecoverableError), a.formState !== void 0 && (g = a.formState)), n = Vp(
      e,
      1,
      !0,
      n,
      a ?? null,
      t,
      i,
      g,
      o,
      c,
      h,
      ag
    ), n.context = Zp(null), a = n.current, t = Tn(), t = _r(t), i = La(t), i.callback = null, qa(a, i, t), a = t, n.current.lanes = a, Ei(n, a), la(n), e[Lt] = n.current, Mc(e), new or(n);
  }, Ss.version = "19.3.0", Ss;
}
var fg;
function K1() {
  if (fg) return ru.exports;
  fg = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (l) {
        console.error(l);
      }
  }
  return s(), ru.exports = Q1(), ru.exports;
}
var Dt = K1();
const _t = ":root{--ragbaz-ink: var(--ink, #172b31);--ragbaz-muted: var(--muted, #53656d);--ragbaz-surface: var(--surface, #fff);--ragbaz-inset: var(--bg, #f1f4f5);--ragbaz-edge: var(--line, #bac6cc);--ragbaz-focus: var(--accent, #174f98);--ragbaz-neutral-ink: #52616c;--ragbaz-neutral-bg: #f1f4f5;--ragbaz-active-ink: #174f98;--ragbaz-active-bg: #eaf3ff;--ragbaz-warning-ink: #785100;--ragbaz-warning-bg: #fff6d7;--ragbaz-danger-ink: #8f2544;--ragbaz-danger-bg: #fff0f3;--ragbaz-success-ink: #245b32;--ragbaz-success-bg: #eef9ef;--ragbaz-merged-ink: #67369d;--ragbaz-merged-bg: #f5eefa}@media(prefers-color-scheme:dark){:root{--ragbaz-neutral-ink: #d0dae0;--ragbaz-neutral-bg: #27323a;--ragbaz-active-ink: #b4d3ff;--ragbaz-active-bg: #1c3354;--ragbaz-warning-ink: #ffe29b;--ragbaz-warning-bg: #483911;--ragbaz-danger-ink: #ffb8c8;--ragbaz-danger-bg: #4e2130;--ragbaz-success-ink: #b3e6bc;--ragbaz-success-bg: #203c29;--ragbaz-merged-ink: #ddc4ff;--ragbaz-merged-bg: #39254f}}.ragbaz-icon{width:1.125rem;height:1.125rem;flex-shrink:0;vertical-align:middle}.ragbaz-status-pill{display:inline-flex;align-items:center;gap:.3rem;width:fit-content;max-width:100%;padding:.15rem .5rem;border:1px solid currentColor;border-radius:999px;font:650 .8125rem/1.5 system-ui,sans-serif;vertical-align:middle;overflow-wrap:anywhere;color:var(--ragbaz-neutral-ink);background:var(--ragbaz-neutral-bg)}.ragbaz-status-pill .ragbaz-icon{width:.875rem;height:.875rem}.ragbaz-status-pill[data-tone=active]{color:var(--ragbaz-active-ink);background:var(--ragbaz-active-bg)}.ragbaz-status-pill[data-tone=warning]{color:var(--ragbaz-warning-ink);background:var(--ragbaz-warning-bg)}.ragbaz-status-pill[data-tone=danger],.ragbaz-status-pill[data-tone=closed]{color:var(--ragbaz-danger-ink);background:var(--ragbaz-danger-bg)}.ragbaz-status-pill[data-tone=success]{color:var(--ragbaz-success-ink);background:var(--ragbaz-success-bg)}.ragbaz-status-pill[data-tone=merged]{color:var(--ragbaz-merged-ink);background:var(--ragbaz-merged-bg)}.ragbaz-action-unavailable{color:var(--ragbaz-muted);font-size:.875rem}.ragbaz-reference-links{margin-top:.625rem;border-top:1px dashed var(--ragbaz-edge);padding-top:.5rem}.ragbaz-reference-links ul{list-style:none;padding:0;margin:0;display:grid;gap:.375rem}.ragbaz-reference-link{display:flex;align-items:center;gap:.625rem;width:100%;min-height:44px;padding:.5625rem .6875rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;text-decoration:none;background:var(--ragbaz-surface);color:var(--ragbaz-focus);overflow-wrap:anywhere}.ragbaz-reference-link:hover{background:var(--ragbaz-inset);border-color:var(--ragbaz-focus)}.ragbaz-reference-link>.ragbaz-icon:last-child{margin-left:auto;width:.875rem;height:.875rem}.ragbaz-reference-copy{display:grid;gap:.2rem;min-width:0}.ragbaz-reference-kind{font-size:.75rem;color:var(--ragbaz-muted)}.ragbaz-reference-title{color:var(--ragbaz-ink);font-size:.875rem;font-weight:650}.ragbaz-reference-state{display:flex;flex-wrap:wrap;align-items:center;gap:.375rem;margin:.3125rem 0 .625rem;color:var(--ragbaz-muted);font-size:.75rem}.ragbaz-actor{display:inline-flex;flex-wrap:wrap;align-items:center;gap:.5rem;overflow-wrap:anywhere}.ragbaz-avatar{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;width:1.875rem;height:1.875rem;border-radius:50%;border:1px solid var(--ragbaz-edge);background:var(--ragbaz-inset);color:var(--ragbaz-ink)}.ragbaz-actor-kind{padding:.125rem .375rem;border:1px solid var(--ragbaz-edge);border-radius:.25rem;font-size:.75rem;text-transform:uppercase;color:var(--ragbaz-muted)}.ragbaz-inspector{width:min(760px,92vw);max-height:88dvh;overflow:auto;border:1px solid var(--ragbaz-edge);border-radius:1rem;padding:1.5rem;color:var(--ragbaz-ink);background:var(--ragbaz-surface)}.ragbaz-inspector::backdrop{background:#10232f99}.ragbaz-inspector-header{display:flex;flex-wrap:wrap;gap:1rem;align-items:start;justify-content:space-between;margin-bottom:1.25rem}.ragbaz-inspector-header h2{font-size:1.375rem;margin:0}.ragbaz-inspector-header button{min-height:44px}.ragbaz-inspector :focus-visible,.ragbaz-reference-link:focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:3px}.ragbaz-keyboard-legend dl{display:grid;grid-template-columns:minmax(0,auto) minmax(0,1fr);gap:.75rem 1rem;font-size:.875rem}.ragbaz-keyboard-legend dd{margin:0}.ragbaz-keyboard-legend kbd{display:inline-block;margin:.125rem .25rem .125rem 0;padding:.125rem .375rem;border:1px solid var(--ragbaz-edge);border-bottom-width:2px;border-radius:.25rem;font-size:.8125rem}.ragbaz-evidence-summary{display:inline-flex;flex-wrap:wrap;align-items:center;gap:.5rem}.ragbaz-evidence-summary meter{width:5rem;max-width:100%}.ragbaz-navigation-feedback{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem;padding:.5rem .75rem;border:2px solid var(--ragbaz-warning-ink);background:var(--ragbaz-warning-bg);color:var(--ragbaz-warning-ink)}.ragbaz-terminal-command{max-width:100%;color:var(--ragbaz-ink)}.ragbaz-terminal-command-inline{display:inline-flex;align-items:center;gap:.35rem;padding:.1rem .25rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-inset);vertical-align:middle}.ragbaz-terminal-command-block{display:grid;gap:.35rem;padding:.5rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-inset)}.ragbaz-command-description{margin:0;font-size:.875rem;color:var(--ragbaz-muted)}.ragbaz-command-line{display:flex;align-items:center;gap:.5rem;min-width:0}.ragbaz-command-line pre{flex:1;min-width:0;margin:0;overflow-x:auto;white-space:pre-wrap}.ragbaz-command-text{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.875em;overflow-wrap:anywhere}.ragbaz-command-glyph{width:.875rem;height:.875rem;color:var(--ragbaz-muted)}.ragbaz-copy-control{display:inline-flex;align-items:center;gap:.35rem;min-width:0}.ragbaz-copy-button{display:inline-grid;place-items:center;flex-shrink:0;width:44px;height:44px;padding:0;border:1px solid var(--ragbaz-edge);border-radius:.4rem;background:var(--ragbaz-surface);color:var(--ragbaz-muted)}.ragbaz-copy-button:hover{color:var(--ragbaz-focus);border-color:var(--ragbaz-focus)}.ragbaz-copy-button:focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:2px}.ragbaz-copy-status{font-size:.75rem;color:var(--ragbaz-muted);overflow-wrap:anywhere}.ragbaz-appbar{--ragbaz-appbar-height: 68px;--ragbaz-appbar-panel-width: 20rem;--ragbaz-appbar-z: 40;position:sticky;top:0;z-index:var(--ragbaz-appbar-z);display:flex;align-items:center;gap:1rem;height:var(--ragbaz-appbar-height);min-height:62px;max-height:74px;padding-inline:clamp(.75rem,2.5vw,2rem);border-bottom:1px solid var(--ragbaz-edge);background:var(--ragbaz-surface);color:var(--ragbaz-ink);transition:transform .16s ease}.ragbaz-appbar--hidden{transform:translateY(-110%)}.ragbaz-appbar__hotzone{position:fixed;inset:0 0 auto;height:14px;z-index:calc(var(--ragbaz-appbar-z) + 1)}.ragbaz-appbar__brand{display:flex;align-items:center;gap:.6rem;min-width:0}.ragbaz-appbar__actions{display:flex;align-items:center;gap:.5rem;margin-inline-start:auto}.ragbaz-appbar__menu,.ragbaz-popover{position:relative}.ragbaz-appbar__button{display:inline-grid;place-items:center;width:44px;height:44px;padding:0;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-surface);color:var(--ragbaz-ink);cursor:pointer}.ragbaz-appbar__button:hover{border-color:var(--ragbaz-focus);color:var(--ragbaz-focus)}.ragbaz-appbar__button:focus-visible,.ragbaz-appbar__panel :focus-visible,.ragbaz-popover-panel :focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:2px}.ragbaz-appbar__button .ragbaz-icon{width:1.35rem;height:1.35rem}.ragbaz-appbar__panel,.ragbaz-popover-panel{position:absolute;top:calc(100% + .4rem);right:0;width:var(--ragbaz-popover-width, var(--ragbaz-appbar-panel-width, 20rem));max-width:calc(100vw - 1.5rem);max-height:calc(100dvh - var(--ragbaz-appbar-height, 68px) - 1rem);overflow:auto;padding:.75rem;border:1px solid var(--ragbaz-edge);border-radius:.75rem;background:var(--ragbaz-surface);color:var(--ragbaz-ink);box-shadow:0 12px 32px #10232f24}.ragbaz-popover-panel[data-align=start]{right:auto;left:0}.ragbaz-appbar__panel[hidden],.ragbaz-popover-panel[hidden]{display:none}.ragbaz-appbar__panel :is(button,a,select,input),.ragbaz-popover-panel :is(button,a,select,input){min-height:44px}.ragbaz-appbar__panel :is(button,a),.ragbaz-popover-panel :is(button,a){display:flex;align-items:center;gap:.5rem;width:100%;padding:.55rem .65rem;border:0;border-radius:.4rem;background:transparent;color:inherit;text-align:start;text-decoration:none}.ragbaz-appbar__panel :is(button,a):hover,.ragbaz-popover-panel :is(button,a):hover{background:var(--ragbaz-inset)}.ragbaz-appbar__panel ul,.ragbaz-popover-panel ul{list-style:none;margin:0;padding:0;display:grid;gap:.25rem}.ragbaz-appbar__avatar{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--ragbaz-inset);border:1px solid var(--ragbaz-edge);font:700 .75rem/1 system-ui,sans-serif;letter-spacing:.02em}.ragbaz-appbar__avatar .ragbaz-icon{width:1.1rem;height:1.1rem}.ragbaz-appbar__identity{display:grid;gap:.15rem;padding:.5rem .65rem .75rem;margin-bottom:.5rem;border-bottom:1px solid var(--ragbaz-edge)}.ragbaz-appbar__identity span,.ragbaz-appbar__identity small{color:var(--ragbaz-muted);font-size:.75rem;overflow-wrap:anywhere}@media(max-width:600px){.ragbaz-appbar{padding-inline:.75rem}.ragbaz-appbar__panel{width:min(20rem,calc(100vw - 1.5rem))}}@media(prefers-reduced-motion:reduce){.ragbaz-appbar{transition:none}}@media print{.ragbaz-appbar,.ragbaz-appbar__hotzone{display:none}}@media(forced-colors:active){.ragbaz-status-pill,.ragbaz-reference-link,.ragbaz-avatar,.ragbaz-terminal-command-inline,.ragbaz-terminal-command-block,.ragbaz-copy-button,.ragbaz-appbar,.ragbaz-appbar__button,.ragbaz-appbar__panel,.ragbaz-appbar__avatar{color:CanvasText;background:Canvas;border-color:CanvasText}.ragbaz-navigation-feedback{color:CanvasText;background:Canvas;border-color:Highlight}.ragbaz-copy-button:focus-visible{outline-color:Highlight}}@media(max-width:400px){.ragbaz-keyboard-legend dl{grid-template-columns:minmax(0,1fr);gap:.25rem}.ragbaz-keyboard-legend dd{margin-bottom:.75rem}}.ragbaz-tabs{display:flex;flex-wrap:wrap;gap:.35rem;align-items:center}.ragbaz-tab{display:inline-flex;align-items:center;gap:.35rem;min-height:44px;padding:.5rem .75rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-surface);color:var(--ragbaz-muted);font:inherit;cursor:pointer}.ragbaz-tab:hover{color:var(--ragbaz-focus);border-color:var(--ragbaz-focus)}.ragbaz-tab[aria-selected=true]{color:var(--ragbaz-active-ink);background:var(--ragbaz-active-bg);border-color:currentColor;font-weight:650}.ragbaz-tab:focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:2px}.ragbaz-state-notice{display:block;padding:.6rem .75rem;border-left:3px solid var(--ragbaz-neutral-ink);border-radius:0 .4rem .4rem 0;background:var(--ragbaz-neutral-bg);color:var(--ragbaz-neutral-ink);font:inherit;overflow-wrap:anywhere}.ragbaz-state-notice+.ragbaz-state-notice{margin-top:.5rem}.ragbaz-state-notice-title{display:block;font-weight:700}.ragbaz-state-notice--active{border-color:var(--ragbaz-active-ink);background:var(--ragbaz-active-bg);color:var(--ragbaz-active-ink)}.ragbaz-state-notice--warning{border-color:var(--ragbaz-warning-ink);background:var(--ragbaz-warning-bg);color:var(--ragbaz-warning-ink)}.ragbaz-state-notice--danger{border-color:var(--ragbaz-danger-ink);background:var(--ragbaz-danger-bg);color:var(--ragbaz-danger-ink)}.ragbaz-state-notice--success{border-color:var(--ragbaz-success-ink);background:var(--ragbaz-success-bg);color:var(--ragbaz-success-ink)}@media(forced-colors:active){.ragbaz-tab,.ragbaz-state-notice{color:CanvasText;background:Canvas;border-color:CanvasText}.ragbaz-tab[aria-selected=true]{border-color:Highlight}.ragbaz-tab:focus-visible{outline-color:Highlight}}", Mt = ":root{--bg: #f6f5f1;--surface: #ffffff;--ink: #1b1b1f;--muted: #5b5b66;--line: #dcdad2;--accent: #28634d;--priority-p0: #2f5d22;--priority-p1: #7a5600;--priority-p2: #1b3d55;--priority-p3: #5c5c5c;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:var(--ink);background:var(--bg)}@media(prefers-color-scheme:dark){:root{--bg: #111114;--surface: #1b1b20;--ink: #ecebe6;--muted: #a3a3ad;--line: #2e2e36;--accent: #a6d9bb;--priority-p0: #8fbc6a;--priority-p1: #d9b44a;--priority-p2: #8fb8d4;--priority-p3: #a39a8b}}*{box-sizing:border-box}body{margin:0}a{color:var(--accent)}.dashboard-navigation{display:flex;flex-wrap:wrap;gap:1.25rem;padding:.75rem 0}.dash{max-width:1180px;margin:0 auto;padding:32px 24px 64px}.appbar-brand{display:flex;flex-direction:column;gap:2px;color:var(--ink);text-decoration:none;min-width:0}.appbar-brand strong{font-size:1.05rem;letter-spacing:-.02em;line-height:1.1;white-space:nowrap}.appbar-brand .eyebrow{font-size:10px}.ragbaz-appbar__panel .account{display:grid;gap:.45rem;align-items:stretch;font-size:.85rem}.ragbaz-appbar__panel .account .email{font-weight:650;overflow-wrap:anywhere}.ragbaz-appbar__panel .account :is(button,select){width:100%;border:1px solid var(--line);border-radius:.4rem;background:var(--surface);color:var(--ink);padding:.45rem .55rem;font:inherit}.ragbaz-appbar__panel .account .time-zone{display:grid;gap:.25rem}.ragbaz-appbar__panel .account .status{font-size:.78rem;color:var(--muted)}.ragbaz-appbar__panel mcp-access,.ragbaz-appbar__panel [data-mcp]{display:block}.eyebrow{margin:0;font:600 12px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.12em;color:var(--muted)}h1{margin:4px 0 8px;font-size:40px;line-height:1.1}.lede{margin:0 0 40px;max-width:60ch;color:var(--muted);line-height:1.5}h2{font-size:18px;margin:0 0 16px}.cards{list-style:none;margin:0;padding:0;display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}.card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px}.card h3{margin:0 0 8px;font-size:18px}.card p{margin:0 0 12px;color:var(--muted);line-height:1.5}.dash-header{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;margin-bottom:32px}.muted{color:var(--muted)}.mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px}.hint{color:var(--muted);font-size:14px;margin:8px 0 0}.frog-filters{display:flex;align-items:end;flex-wrap:wrap;gap:12px;margin:12px 0}.frog-filters>label,.frog-filters>div{flex:1 1 180px;min-width:0}.frog-filters select{margin-top:6px}.frog-filters .frog-completed{display:flex;align-items:center;gap:8px;padding-bottom:10px}.frog-completed input{width:auto}.frog-lanes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:16px}.frog-lane{min-width:0;border:1px solid var(--line);border-radius:8px;padding:12px}.frog-lane h5{margin:0 0 12px;font-size:14px}.frog-task{border-top:1px solid var(--line);padding:12px 0;overflow-wrap:anywhere}.frog-task summary{cursor:pointer;line-height:1.6}.frog-task p{font-size:13px;line-height:1.5}@media(max-width:1000px){.frog-lanes{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.frog-lanes{grid-template-columns:minmax(0,1fr)}}.panel{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px;margin:0 0 24px}.panel h2,.panel h3{margin-top:0}label{display:block;font-size:14px;font-weight:600;margin:12px 0 6px}input,select,textarea{font:inherit;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:9px 11px;width:100%}input:focus-visible,select:focus-visible,textarea:focus-visible,button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}button{font:inherit;font-size:15px;cursor:pointer;border-radius:8px;padding:9px 14px;border:1px solid var(--line);background:var(--surface);color:var(--ink)}button.primary{background:var(--accent);border-color:var(--accent);color:var(--bg);font-weight:600}button.link{border:0;background:none;color:var(--accent);padding:8px 0}button:disabled{opacity:.6;cursor:default}.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.row input{flex:1 1 200px;width:auto}.row select{width:auto}.signin{max-width:460px}.signin button.link{text-align:start}.signin form button.primary{margin-top:12px;width:100%}.language{margin-top:12px}.language select{max-width:26rem}[dir=rtl] :is(code,pre,time,input[type=email],input[type=url]){direction:ltr;unicode-bidi:isolate}.status{font-size:14px;margin:8px 0 0;min-height:1em}.status.error{color:#c0392b}.status.sent{color:#2e7d32}@media(prefers-color-scheme:dark){.status.error{color:#ff8a80}.status.sent{color:#9ccc65}}.account{display:flex;gap:12px;align-items:center;flex-wrap:wrap;font-size:15px}.account .email{font-weight:600;word-break:break-all}.account .time-zone{display:inline-flex;gap:6px;align-items:center}.account .time-zone select{max-width:14rem;font:inherit}.card-head{display:flex;justify-content:space-between;align-items:center;gap:8px}.badge{font-size:12px;font-weight:600;letter-spacing:.04em;padding:2px 8px;border-radius:999px;background:var(--accent);color:var(--bg)}.instances{list-style:none;padding:0;margin:0 0 12px;display:grid;gap:8px}button.instance{width:100%;text-align:left;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}.requests .done{color:var(--muted);font-size:14px;margin:0 0 8px}.request-form textarea{margin-bottom:8px}.add-instance{margin-top:8px}.instance-view .back{margin-bottom:8px}.instance-head h2{margin:4px 0;font-size:32px}.instance-head .mono{margin:0 0 12px}.members{width:100%;border-collapse:collapse;margin-bottom:8px}.members td{padding:8px 0;border-bottom:1px solid var(--line);vertical-align:top;word-break:break-all}.members td:last-child{text-align:right}.role{display:inline-flex;align-items:center;gap:2px;margin:0 0 4px 6px;padding:2px 4px 2px 8px;border:1px solid var(--line);border-radius:999px;font-size:13px}.role .x{border:0;background:none;padding:0 4px;font-size:15px;line-height:1;color:var(--muted)}.activity{list-style:none;padding:0;margin:0}.activity li{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:8px 0;border-bottom:1px solid var(--line);font-size:14px}.activity time{color:var(--muted);white-space:nowrap}.tabs{display:flex;gap:4px;flex-wrap:wrap;margin:4px 0 12px}.tab{padding:6px 12px;font-size:14px}.tab.active{border-color:var(--accent);color:var(--accent);font-weight:600}.facts{display:grid;grid-template-columns:max-content 1fr;gap:6px 16px;margin:0}.facts dt{color:var(--muted)}.facts dd{margin:0}.live-list,.requests-list{list-style:none;padding:0;margin:0}.live-list li{display:flex;flex-direction:column;gap:2px;padding:8px 0;border-bottom:1px solid var(--line);font-size:14px}.requests-list .request{padding:12px 0;border-bottom:1px solid var(--line)}.requests-list .request.handled{opacity:.7}.quote{margin:6px 0;padding-left:10px;border-left:3px solid var(--line);color:var(--muted);white-space:pre-wrap}.requests-list .row{margin-top:8px}body{line-height:1.55}.form-fields{border:0;margin:0;padding:0;min-width:0}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}button,input,select{min-height:44px}a:focus-visible,[tabindex]:focus-visible{outline:2px solid var(--accent);outline-offset:4px}.skip-link{position:absolute;top:-100px;left:24px;z-index:5;background:var(--surface);padding:12px}.skip-link:focus{top:8px}.dash-header{padding-bottom:24px;border-bottom:1px solid var(--line);align-items:center}.dash-header h1{font-size:28px;letter-spacing:-.04em}.dash-header .eyebrow span{font-size:22px;color:var(--accent);vertical-align:middle}.overview-intro{margin:40px 0 32px;max-width:680px}.overview-intro h2{font-size:clamp(26px,4vw,40px);line-height:1.15;letter-spacing:-.035em;margin:12px 0}.cards{margin-bottom:32px;align-items:start}.card{border-top:3px solid var(--accent);padding:24px}.instance-head{margin:16px 0 28px;max-width:850px}.instance-head h2{font-size:42px;letter-spacing:-.04em}.workspace{padding:28px}.workspace>.card-head{align-items:flex-start;gap:20px}.workspace h3{font-size:23px;letter-spacing:-.025em;margin:8px 0 24px}.workspace .tabs{gap:20px;border-bottom:1px solid var(--line);margin-bottom:24px;flex-wrap:nowrap}.workspace .tab{border:0;border-radius:0;border-bottom:3px solid transparent;background:transparent;padding:10px 4px}.workspace .tab.active{border-bottom-color:var(--accent)}.work-toolbar{display:grid;grid-template-columns:minmax(0,1fr) 180px;gap:16px}.work-toolbar label{margin-top:0}.empty-state{padding:40px 20px;background:var(--bg);border:1px dashed var(--line);border-radius:8px;color:var(--muted);text-align:center}.change-sets{list-style:none;padding:0;margin:20px 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.change-card,.suite-card{border:1px solid var(--line);border-radius:8px;padding:20px;min-width:0;overflow-wrap:anywhere}.change-card h4{font-size:18px;margin:16px 0}.change-card .mono{color:var(--muted)}.state-label{display:inline-block;border:1px solid var(--line);border-radius:5px;padding:3px 8px;font-size:12px;color:var(--muted)}.change-facts{display:flex;gap:28px;flex-wrap:wrap;margin:0;font-size:14px}.change-facts dt{color:var(--muted);font-size:12px}.change-facts dd{margin:3px 0 0}.attention-reason{margin:18px 0 0;border-top:1px solid var(--line);padding-top:12px;font-size:13px}.stale-notice{border-left:3px solid #a87925;padding:12px 16px;background:var(--bg);font-size:14px}.observation{margin-top:20px}.agenda-entry{border:1px solid var(--line);padding:16px;margin:16px 0;border-radius:8px;display:flex;justify-content:space-between;gap:16px;align-items:center}.agenda-entry h4{margin:0}.agenda-overview{padding:0;list-style:none}.agenda-overview>li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr) minmax(0,1.5fr);gap:16px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line)}.daily-agenda{overflow-wrap:anywhere}.agenda-reading{display:grid;grid-template-columns:minmax(0,1fr) minmax(180px,.4fr);gap:28px}.agenda-roadmap>h4{font-size:21px}.agenda-task,.agenda-concept{padding:12px 0;border-bottom:1px solid var(--line)}.agenda-task summary,.agenda-concept summary{cursor:pointer}.agenda-priority{font-weight:600}.agenda-priority.p0{color:var(--priority-p0)}.agenda-priority.p1{color:var(--priority-p1)}.agenda-priority.p2{color:var(--priority-p2)}.agenda-priority.p3{color:var(--priority-p3)}.agenda-task summary:focus-visible,.agenda-concept summary:focus-visible{outline:2px solid var(--accent);outline-offset:3px}.agenda-task h5,.agenda-reading h5{margin:16px 0 8px;font-size:14px}.agenda-scope{white-space:pre-wrap}.agenda-concept{font-size:14px}.agenda-concept summary{position:relative;color:var(--accent);text-decoration:underline dotted}.agenda-tooltip{position:absolute;bottom:calc(100% + 8px);right:0;max-width:80vw;width:260px;background:var(--ink);color:var(--surface);padding:12px;border-radius:6px;opacity:0;visibility:hidden;pointer-events:none;z-index:2;transition:opacity .18s,visibility .18s}.agenda-concept summary:hover .agenda-tooltip,.agenda-concept summary:focus-visible .agenda-tooltip{opacity:1;visibility:visible}@media(max-width:700px){.agenda-entry{align-items:flex-start;flex-direction:column}.agenda-overview>li,.agenda-reading{grid-template-columns:minmax(0,1fr);gap:8px}.agenda-tooltip{left:0;right:auto}}@media(prefers-reduced-motion:reduce){.agenda-tooltip{transition:none}}.suite-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:20px 0}.suite-card h4{margin:0;font-size:17px}.suite-card p{font-size:14px;color:var(--muted);margin:8px 0 16px}.live-list li{padding:18px 0;gap:8px}@media(max-width:600px){.dash{padding:20px 16px 40px}.workspace,.panel,.card{padding:18px}.workspace h3{font-size:20px}.change-sets,.suite-grid{grid-template-columns:1fr}.work-toolbar{grid-template-columns:1fr;gap:8px}.facts{grid-template-columns:1fr;gap:4px}.facts dd{margin-bottom:12px}.workspace>.card-head{flex-wrap:wrap;gap:0}.workspace .tabs{margin-top:16px;flex-wrap:wrap;gap:12px}.role .x{min-width:44px}.mono{overflow-wrap:anywhere}}.credential{border-left:3px solid var(--accent);padding:12px 16px;background:var(--bg);margin-top:12px}.credential textarea{width:100%;box-sizing:border-box;resize:vertical}.holds .hold{display:block;padding:12px 0;border-bottom:1px solid var(--line)}.hold .card-head{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:baseline}.hold-arguments{list-style:none;margin:6px 0;padding:6px 10px;border-left:3px solid var(--line);font-size:13px;overflow-wrap:anywhere}.risk-high,.risk-critical{color:#b3261e;border-color:currentColor}.decision-actions{margin-top:8px}.decision-form{display:flex;flex-direction:column;gap:8px;margin-top:8px;max-width:40rem}.decision-form label{display:flex;flex-direction:column;gap:4px;font-size:14px}.decision-form textarea{font:inherit}button.danger{background:#b3261e;border-color:#b3261e;color:#fff}.decision-applied{color:#2e7d32}.decision-failed,.decision-expired{color:#b3261e}.review-control{margin-top:8px}.decisions-log{margin-top:16px}.decisions-log summary{cursor:pointer;font-weight:600}.hypo{display:grid;gap:1.5rem}.hypo-header{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:1rem}.hypo-header h1{margin:0;font-size:32px}.hypo-sub{color:var(--muted);margin:.25rem 0 0}.hypo-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1rem}.hypo-card{border:1px solid var(--line);border-radius:.5rem;padding:1rem;display:grid;gap:.5rem;background:var(--surface)}.hypo-card-head{display:flex;justify-content:space-between;gap:.5rem;flex-wrap:wrap}.hypo-card-title{font-weight:600}.hypo-card-meta{color:var(--muted);font-size:.875rem;display:flex;flex-wrap:wrap;gap:.75rem}.hypo-card-actions{display:flex;gap:.75rem;flex-wrap:wrap}.hypo-card-actions a,.hypo-card-actions button{font-size:.875rem}.hypo-detail{border:1px solid var(--line);border-radius:.5rem;background:var(--surface);overflow:hidden}.hypo-detail-head{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:.75rem;padding:.75rem 1rem;border-bottom:1px solid var(--line);background:linear-gradient(to bottom,rgba(0,0,0,.01),transparent)}.hypo-detail-head h3{margin:0}.hypo-detail-meta{display:flex;flex-wrap:wrap;gap:.75rem;color:var(--muted);font-size:.875rem}.hypo-tabs{display:flex;gap:.75rem;flex-wrap:wrap;padding:.5rem 1rem 0}.hypo-tab{border:none;background:transparent;padding:.25rem 0;border-bottom:2px solid transparent;font:inherit;cursor:pointer}.hypo-tab[aria-selected=true]{border-color:var(--accent);font-weight:600}.hypo-body{padding:1rem 1.25rem 1.5rem;max-width:80ch}.hypo-body.tufte{font-family:et-book,Palatino,Palatino Linotype,Book Antiqua,Georgia,serif;line-height:1.8}.hypo-body.tufte h1,.hypo-body.tufte h2,.hypo-body.tufte h3{font-weight:400;font-style:italic}.hypo-body.tufte pre{background:var(--bg);padding:.75rem 1rem;overflow-x:auto;border-radius:.25rem}.hypo-body.tufte code{font-family:Iosevka,JetBrains Mono,monospace;font-size:.9em}.hypo-body.tufte table{width:100%;border-collapse:collapse}.hypo-body.tufte th,.hypo-body.tufte td{border:1px solid var(--line);padding:.4rem .6rem}.hypo-json{overflow:auto;white-space:pre}.hypo .syntax-key{color:var(--accent);font-weight:600}.hypo .syntax-string{color:var(--ink)}.hypo .syntax-literal{color:var(--muted);font-style:italic}.hypo-mvh{display:grid;gap:1rem}.hypo-mvh-section h4{margin:.25rem 0 .5rem}.hypo-mvh-section ul{margin:0;padding-left:1.25rem;display:grid;gap:.25rem}.hypo-mvh-section pre{background:var(--bg);padding:.75rem 1rem;overflow-x:auto;border-radius:.25rem}.hypo-empty{color:var(--muted)}@media(max-width:700px){.hypo-body{padding:.75rem}}.update-help{margin-top:.5rem}.update-help summary{cursor:pointer;font-size:.875rem}.update-help p{margin:.5rem 0 0}.time-details{margin-top:.5rem}.time-details summary{cursor:pointer;font-size:.875rem}.time-details p{margin:.5rem 0 0}.frog-activity{margin-top:.75rem}.frog-activity summary{cursor:pointer;font-size:.875rem}.frog-activity-log{width:100%;border-collapse:collapse;font-size:12px;margin-top:.5rem}.frog-activity-log th,.frog-activity-log td{padding:.25rem .4rem;text-align:left;border-bottom:1px solid var(--line)}.frog-activity-log th{color:var(--muted);font-weight:600}.frog-activity-log td button{padding:0;font-size:inherit}.workspace-actions,.keyboard-strip{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem}.keyboard-strip{justify-content:space-between;margin:.35rem 0 .5rem;font-size:.75rem;color:var(--muted)}.keyboard-strip button{display:inline-flex;align-items:center;gap:.35rem;min-height:44px}.ragbaz-appbar__panel .workspace-settings{display:grid;gap:.8rem}.settings-note{margin:0;font-size:.78rem;color:var(--muted)}.settings-field{display:grid;gap:.35rem;font-size:.85rem}.settings-field select{width:100%;min-height:44px;border:1px solid var(--line);border-radius:.4rem;background:var(--surface);color:var(--ink);font:inherit;padding:.4rem}.settings-toggles{display:grid;gap:.6rem}.settings-toggle{display:flex;gap:.55rem;align-items:start;font-size:.82rem}.settings-toggle input{margin-top:.2rem}.settings-toggle span{display:grid;gap:.2rem}.settings-toggle small{color:var(--muted);line-height:1.35}.frog-nav{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;margin:.65rem 0;padding:.4rem .55rem;border:1px solid var(--line);border-radius:.5rem;transition:opacity .16s ease,transform .16s ease}.frog-nav strong{font-size:.8rem;color:var(--muted)}.frog-nav button{min-height:44px}.frog-nav-settings{margin-inline-start:auto;display:inline-flex;align-items:center;gap:.35rem}.frog-nav--hidden{opacity:0;transform:translateY(-120%);pointer-events:none}.frog-settings{max-width:min(30rem,92vw);border:1px solid var(--line);border-radius:.6rem;padding:1rem;color:var(--ink);background:var(--surface)}.frog-settings h5{margin:0 0 .6rem}.frog-settings label{display:flex;gap:.5rem;align-items:center;font-size:.85rem}.frog-settings button{min-height:44px;margin-top:.75rem}.frog-inspector,.change-inspector{border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:.5rem;padding:.85rem 1rem;margin:.75rem 0;background:var(--surface);overflow-wrap:anywhere}.frog-inspector h5,.change-inspector h4{margin:0}.frog-inspector .card-head,.change-inspector .card-head{gap:.75rem}.frog-card-pills{display:flex;flex-wrap:wrap;gap:.3rem;margin:.4rem 0}.frog-task-head,.change-card-actions{display:flex;align-items:center;flex-wrap:wrap;gap:.35rem;margin:.4rem 0}.frog-inspect,.change-inspect{display:inline-flex;align-items:center;gap:.3rem;min-height:44px}.frog-inspect .ragbaz-icon,.change-inspect .ragbaz-icon,.keyboard-strip .ragbaz-icon{width:1rem;height:1rem}.change-card-actions .review-control{margin-top:0}[data-nav-record]:focus-visible{outline:3px solid var(--accent);outline-offset:2px}details>summary{min-height:32px}@media(forced-colors:active){.frog-nav,.frog-inspector,.change-inspector,.frog-settings{color:CanvasText;background:Canvas;border-color:CanvasText}[data-nav-record]:focus-visible{outline-color:Highlight}}@media(prefers-reduced-motion:reduce){.frog-nav{transition:none}}@media print{.frog-nav,.keyboard-strip,.workspace-actions,.frog-inspect,.change-inspect{display:none}}.page{display:grid;gap:24px}.page>.panel{margin:0}.page-head h1{font-size:32px}.page-head p{max-width:70ch;line-height:1.5;margin:0}.page-index{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:12px;font-size:14px}.section-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:12px}.section-head h2{margin:0}a.button{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);text-decoration:none;white-space:nowrap}.chip{display:inline-block;font-size:12px;font-weight:600;padding:2px 10px;border-radius:999px;border:1px solid var(--line);color:var(--muted);white-space:nowrap}.chip-ok{color:var(--accent);border-color:color-mix(in srgb,var(--accent) 45%,transparent);background:color-mix(in srgb,var(--accent) 10%,transparent)}.chip-warn{color:#8a5a00;border-color:#d9b44a;background:color-mix(in srgb,#d9b44a 16%,transparent)}@media(prefers-color-scheme:dark){.chip-warn{color:#e6c46a}}.pill{display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:600;line-height:1.4;padding:2px 10px;border-radius:999px;border:1px solid var(--line);white-space:nowrap}.pill-danger{color:#8c1d18;border-color:#d08b86;background:color-mix(in srgb,#b3261e 13%,transparent)}.pill-warn{color:#7a4f00;border-color:#d9b44a;background:color-mix(in srgb,#d9b44a 18%,transparent)}.pill-info{color:var(--accent);border-color:color-mix(in srgb,var(--accent) 45%,transparent);background:color-mix(in srgb,var(--accent) 10%,transparent)}.pill-ok{color:#1b6b2f;border-color:#7fbd8c;background:color-mix(in srgb,#2e7d32 10%,transparent)}@media(prefers-color-scheme:dark){.pill-danger{color:#ffb4ab;border-color:#a8554f}.pill-warn{color:#f0d27a;border-color:#8a7333}.pill-ok{color:#9ccc65;border-color:#4f7c45}}.nav-badge{margin-inline-start:6px;vertical-align:middle}.attention-counts{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.attention-checked{margin:4px 0 12px}.attention-list{list-style:none;margin:0;padding:0;display:grid;gap:10px}.attention-item{background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--line);border-radius:8px;padding:12px 16px}.attention-item p{margin:6px 0 0}.attention-item.attention-action-required{border-left-color:#b3261e}.attention-item.attention-degraded{border-left-color:#d9b44a}.attention-item.attention-info{border-left-color:var(--accent)}.attention-head{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.attention-meta{display:flex;gap:6px 14px;flex-wrap:wrap;font-size:13px}.attention-source{font-size:14px}.key-card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px;scroll-margin-top:88px}.key-card-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}.key-card-head h2{margin:0;font-size:20px}.key-summary{color:var(--muted);line-height:1.5;margin:8px 0 16px;max-width:75ch}.key-card>*+*{margin-top:12px}.key-card .row label.grow{flex:1 1 280px;display:grid;gap:4px}.key-card input[readonly]{width:100%;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px}.key-facts{border-collapse:collapse;width:100%;font-size:15px}.key-facts th{text-align:start;font-weight:600;padding-block:6px;padding-inline:0 16px;vertical-align:top;white-space:nowrap;width:1%}.key-facts td{padding:6px 0;line-height:1.5}.access{grid-template-columns:minmax(0,1fr);overflow-wrap:break-word}.key-card fieldset{min-width:0}@media(max-width:480px){.key-facts,.key-facts tbody,.key-facts tr,.key-facts th,.key-facts td{display:block;width:auto}.key-facts th{padding:6px 0 0}.key-facts td{padding-top:0}}.key-list{list-style:none;margin:0;padding:0}.key-list>li{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:space-between;padding:10px 0;border-top:1px solid var(--line)}.key-list>li>div{flex:1 1 260px;line-height:1.5}.scopes{border:1px solid var(--line);border-radius:8px;padding:8px 14px 12px}.scopes legend{font-weight:600;padding:0 4px}.scopes label{display:flex;gap:8px;align-items:center;margin-top:4px}.scopes input,.key-card label>input[type=checkbox]{min-height:auto;width:auto}.once{border:2px solid var(--accent);border-radius:8px;padding:4px 14px}.once pre{overflow-x:auto}details.how>summary{cursor:pointer;color:var(--accent)}details.how ol{line-height:1.6}details.how label{display:block;margin:8px 0}.needs-list{list-style:none;margin:0;padding:0;display:grid;gap:8px}.needs-list>li{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--line);border-radius:8px;padding:12px 16px}.needs-list>li p{margin:4px 0 0}.needs-list>li.needs-urgent{border-left-color:#b3261e}.needs-list>li.needs-warn{border-left-color:#d9b44a}.needs-list>li.needs-info{border-left-color:var(--accent)}.all-clear{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:12px 16px;margin:0}.instance-strip{list-style:none;margin:0;padding:0;display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}.instance-tile{display:grid;gap:6px;justify-items:start;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px;color:var(--ink);text-decoration:none}.instance-tile:hover,.instance-tile:focus-visible{border-color:var(--accent)}.ragbaz-appbar__panel .account-links{list-style:none;margin:0;padding:0;display:grid;gap:.35rem}.ragbaz-appbar__panel .account-links a{display:block;padding:.5rem .55rem;border:1px solid var(--line);border-radius:.4rem;text-decoration:none;color:var(--ink)}.ragbaz-appbar__panel .account-links a[aria-current=page]{border-color:var(--accent);color:var(--accent)}a.button.primary{background:var(--accent);border-color:var(--accent);color:var(--bg);font-weight:600}.instance-chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 0}.instance-about{margin-top:12px}.instance-about p{margin:8px 0}.instance-sections{display:flex;flex-wrap:wrap;gap:4px;border-bottom:1px solid var(--line);margin:0 0 20px}.instance-sections a{padding:10px 14px;text-decoration:none;color:var(--muted);border-bottom:2px solid transparent;margin-bottom:-1px}.instance-sections a[aria-current=page]{color:var(--accent);border-bottom-color:var(--accent);font-weight:600}.section-lede{margin:0 0 16px;max-width:75ch}.history-exports{list-style:none;padding:0;display:grid;gap:.5rem}.history-opened details{border-top:1px solid var(--line);padding:.5rem 0}.history-opened ol{padding-left:1.25rem}.history-text{white-space:pre-wrap}.key-list{list-style:none;padding:0;display:grid;gap:.75rem}.copyable{-webkit-user-select:all;user-select:all;overflow-wrap:anywhere}.case-form{display:grid;gap:14px;justify-items:start;border-top:1px solid var(--line);padding-top:14px}.case-form form{display:grid;gap:14px;justify-items:start;width:100%}.case-form label:not(.case-check){display:grid;gap:4px;width:100%;max-width:40rem}.case-form p{margin:0}.case-check{display:flex;gap:8px;align-items:baseline}.case-fingerprint{font-size:1.15rem;line-height:1.7}.case-opened{border-top:2px solid var(--accent);padding-top:14px;display:grid;gap:12px;justify-items:start}.case-opened>*{width:100%}.case-opened>button{width:auto}.case-opened h3{margin:0}.hw-tabs{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap;margin:1rem 0}.hw-tabs [aria-selected=true]{font-weight:600;border-bottom:2px solid var(--ink)}.hw-tabs input{margin-left:auto;min-width:12rem}.hw-list{list-style:none;padding:0;margin:0;display:grid;gap:.75rem}.hw-project{border:1px solid var(--line);border-radius:.5rem;padding:.75rem 1rem;background:var(--surface)}.hw-row{display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap}.hw-main{display:flex;flex-wrap:wrap;gap:.35rem .5rem;align-items:baseline;min-width:0;flex:1 1 20rem}.hw-key{font-size:1.05rem}.hw-state{text-transform:capitalize;color:var(--muted)}.hw-goal,.hw-next,.hw-meta{flex-basis:100%}.hw-meta{display:flex;flex-wrap:wrap;gap:.25rem 1rem;font-size:.85rem}.hw-actions{display:flex;gap:.5rem;align-items:flex-start}.hw-signal{font-size:.75rem;padding:.05rem .45rem;border-radius:999px;border:1px solid var(--line)}.hw-urgent{border-color:#b3261e;color:#b3261e}.hw-warn{border-color:#8a5a00;color:#8a5a00}.hw-ok{color:var(--muted)}.hw-history ol{margin:.5rem 0;padding-left:1.25rem;font-size:.9rem}.hw-history li:not(.hw-changed){color:var(--muted)}.hw-compare{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap}.hw-diff{display:grid;gap:.25rem;margin:.5rem 0 0}.hw-diff>div{display:grid;grid-template-columns:9rem 1fr;gap:.5rem}.hw-diff dt{color:var(--muted);text-transform:capitalize}.hw-diff dd{margin:0}.hw-diff ins{text-decoration:none;color:#1e6b2f}.hw-diff del{color:#b3261e}.hw-brief{margin-top:.5rem;border-top:1px dashed var(--line);padding-top:.5rem}.hw-brief-head{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap}.hw-brief-head span{margin-right:auto}.hw-brief pre{white-space:pre-wrap;max-height:24rem;overflow:auto;font-size:.85rem}.hw-error{color:#b3261e}.recovery-codes ol{display:grid;grid-template-columns:repeat(auto-fit,minmax(17rem,1fr));gap:.4rem 1.5rem;padding-left:2rem}.recovery-codes code{font-size:1rem;letter-spacing:.04em;-webkit-user-select:all;user-select:all;white-space:nowrap}.recovery-saved{display:flex;align-items:center;gap:.5rem;margin:.75rem 0}.recovery-saved input{width:auto}", G1 = ["blocked", "failed", "denied", "not_ready", "changes_requested"], V1 = ["stale", "unavailable", "degraded", "pending", "waiting", "expired", "unreviewed", "review_required"], Z1 = ["passed", "ready", "merged", "done", "released", "approved", "applied"], $1 = ["running", "starting", "active", "in-progress", "in_progress", "review", "evidence", "queued", "sent"];
async function P1(s, l) {
  var u;
  const d = (u = globalThis.navigator) == null ? void 0 : u.clipboard;
  if (!d || typeof d.writeText != "function") return { ok: !1, reason: "unavailable" };
  try {
    return await d.writeText(s), { ok: !0 };
  } catch {
    return { ok: !1, reason: "denied" };
  }
}
function Qg(s) {
  return G1.includes(s) ? "danger" : V1.includes(s) ? "warning" : Z1.includes(s) ? "success" : $1.includes(s) ? "active" : "neutral";
}
function X1({ current: s, previous: l, threshold: d = 8, grace: u = 60, minScroll: p = 100, pointerInside: m = !1, focusInside: A = !1, menusOpen: v = 0 }) {
  if (!(Math.abs(s - l) < d && s > u))
    return s > l && s > p && !m && !A && v === 0;
}
const I1 = {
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
function Et({ name: s, className: l = "" }) {
  return /* @__PURE__ */ r.jsx("svg", { className: `ragbaz-icon ${l}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", focusable: "false", children: I1[s] });
}
function J1(s) {
  return s === "merged" ? "merge" : s === "draft" || s === "planned" || s === "idea" ? "draft" : ["closed", "failed", "denied", "abandoned", "blocked", "stopped"].includes(s) ? "close" : ["passed", "ready", "approved", "applied", "done", "released", "finished"].includes(s) ? "check" : ["unknown", "unavailable"].includes(s) ? "unknown" : "clock";
}
function lr({ state: s, label: l, source: d, category: u = "state" }) {
  const p = u === "risk" ? { low: "success", medium: "warning", high: "danger", critical: "danger", unknown: "neutral" }[s] ?? "neutral" : u === "priority" ? { low: "neutral", normal: "neutral", high: "warning", critical: "danger", p0: "danger", p1: "warning", p2: "active", p3: "neutral" }[s] ?? "neutral" : s === "merged" ? "merged" : s === "draft" ? "neutral" : s === "closed" ? "closed" : s === "open" ? "success" : s === "ongoing" ? "active" : Qg(s);
  return /* @__PURE__ */ r.jsxs("span", { className: "ragbaz-status-pill", "data-tone": p, "data-state": s, "data-category": u, "aria-label": d ? `${d}: ${l ?? s}` : void 0, children: [
    /* @__PURE__ */ r.jsx(Et, { name: u === "risk" || u === "priority" ? s === "unknown" ? "unknown" : "issue" : J1(s) }),
    /* @__PURE__ */ r.jsx("span", { children: l ?? s.replaceAll("_", " ") })
  ] });
}
function xu({ open: s, title: l, children: d, onClose: u }) {
  const p = K.useRef(null), m = K.useId();
  return K.useEffect(() => {
    const A = p.current;
    s && A && !A.open && A.showModal(), !s && (A != null && A.open) && A.close();
  }, [s]), /* @__PURE__ */ r.jsxs("dialog", { ref: p, className: "ragbaz-inspector", "aria-labelledby": m, onClose: () => {
    s && u();
  }, children: [
    /* @__PURE__ */ r.jsxs("header", { className: "ragbaz-inspector-header", children: [
      /* @__PURE__ */ r.jsx("h2", { id: m, children: l }),
      /* @__PURE__ */ r.jsx("button", { type: "button", autoFocus: !0, onClick: () => {
        var A;
        return (A = p.current) == null ? void 0 : A.close();
      }, children: "Close" })
    ] }),
    s && d
  ] });
}
function F1({ value: s, label: l, successText: d = "Copied", failureText: u = "Copy unavailable — select manually", className: p = "" }) {
  const [m, A] = K.useState("idle"), v = K.useRef(null);
  K.useEffect(() => () => {
    v.current && clearTimeout(v.current);
  }, []);
  async function f() {
    const b = await P1(s);
    v.current && clearTimeout(v.current), A(b.ok ? "copied" : "failed"), v.current = setTimeout(() => A("idle"), 2200);
  }
  return /* @__PURE__ */ r.jsxs("span", { className: `ragbaz-copy-control ${p}`, children: [
    /* @__PURE__ */ r.jsx("button", { className: "ragbaz-copy-button", type: "button", "aria-label": l, title: l, onClick: () => void f(), children: /* @__PURE__ */ r.jsx(Et, { name: m === "copied" ? "check" : m === "failed" ? "close" : "copy" }) }),
    m === "idle" ? null : /* @__PURE__ */ r.jsx("span", { className: "ragbaz-copy-status", role: "status", "aria-live": "polite", children: m === "copied" ? d : u })
  ] });
}
function wu({ command: s, label: l = "terminal command", description: d, inline: u = !1, className: p = "" }) {
  const m = /* @__PURE__ */ r.jsx(F1, { value: s, label: `Copy ${l}` });
  return u ? /* @__PURE__ */ r.jsxs("span", { className: `ragbaz-terminal-command ragbaz-terminal-command-inline ${p}`, role: "group", "aria-label": l, children: [
    /* @__PURE__ */ r.jsx(Et, { name: "terminal", className: "ragbaz-command-glyph" }),
    /* @__PURE__ */ r.jsx("code", { className: "ragbaz-command-text", children: s }),
    m
  ] }) : /* @__PURE__ */ r.jsxs("div", { className: `ragbaz-terminal-command ragbaz-terminal-command-block ${p}`, role: "group", "aria-label": l, children: [
    d ? /* @__PURE__ */ r.jsx("p", { className: "ragbaz-command-description", children: d }) : null,
    /* @__PURE__ */ r.jsxs("div", { className: "ragbaz-command-line", children: [
      /* @__PURE__ */ r.jsx(Et, { name: "terminal", className: "ragbaz-command-glyph" }),
      /* @__PURE__ */ r.jsx("pre", { children: /* @__PURE__ */ r.jsx("code", { className: "ragbaz-command-text", children: s }) }),
      m
    ] })
  ] });
}
K.createContext(null);
function W1({ open: s, title: l, onClose: d, mode: u, children: p, inlineClassName: m = "", inlineStyle: A, focusRestoreSelector: v, notFound: f = !1, notFoundContent: b }) {
  const x = K.useRef(!1);
  return K.useEffect(() => {
    if (x.current && !s && v) {
      const y = document.querySelector(v);
      y == null || y.focus();
    }
    x.current = s;
  }, [s, v]), !s || u === "tab" ? null : f ? u === "modal" ? /* @__PURE__ */ r.jsx(xu, { open: !0, title: `${l} (not found)`, onClose: d, children: b ?? /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Not found in this snapshot." }) }) : /* @__PURE__ */ r.jsx(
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
  ) : u === "modal" ? /* @__PURE__ */ r.jsx(xu, { open: s, title: l, onClose: d, children: p }) : /* @__PURE__ */ r.jsx(
    "section",
    {
      className: m,
      "aria-label": l,
      tabIndex: -1,
      style: A,
      onKeyDown: (y) => {
        y.key === "Escape" && (y.preventDefault(), d());
      },
      children: p
    }
  );
}
Yg.createElement;
const pg = Yg.createElement, eS = {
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
function du({ tone: s = "neutral", title: l, children: d, className: u = "", role: p, as: m = "div" }) {
  const A = eS[s] ?? Qg(s), v = A === "danger" ? "alert" : "status";
  return pg(m, {
    className: ["ragbaz-state-notice", `ragbaz-state-notice--${A}`, u].filter(Boolean).join(" "),
    "data-tone": A,
    role: p === null ? void 0 : p ?? v
  }, l == null ? null : pg("strong", { className: "ragbaz-state-notice-title" }, l), d ?? null);
}
const Kg = "ragbaz.language", nS = "lang", wr = "sv", aS = Object.freeze([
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
].map(Object.freeze)), Su = new Map(aS.map((s) => [s.code, s])), cr = { hr: "bs", sr: "bs", ku: "kmr", sme: "se", fkv: "fit", rmn: "rom", rmf: "rom", "zh-hans": "zh", "zh-cn": "zh", "zh-sg": "zh", "zh-hant": null, "zh-tw": null, "zh-hk": null }, gg = (s) => Su.get(s) || null;
function hu(s) {
  if (typeof s != "string" || s.length > 35 || !/^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$/.test(s)) return null;
  const l = s.toLowerCase();
  if (l in cr) return cr[l];
  if (Su.has(l)) return l;
  const d = l.split("-")[0];
  return d in cr ? cr[d] : Su.has(d) ? d : null;
}
function tS({ url: s = null, stored: l = null, browser: d = [], available: u = [wr], defaultLanguage: p = "en" } = {}) {
  const m = s ? hu(new URL(s, "https://x.invalid").searchParams.get(nS) || "") : null;
  if (m) return { code: m, source: "url" };
  const A = hu(l || "");
  if (A) return { code: A, source: "stored" };
  for (const v of d) {
    const f = hu(v);
    if (f && u.includes(f)) return { code: f, source: "browser" };
  }
  return { code: u.includes(p) ? p : u[0] || wr, source: "default" };
}
function Gg(s, l) {
  const d = gg(s) || gg(wr), u = [d.code, ...d.fallback, wr].filter((p, m, A) => A.indexOf(p) === m);
  return l ? u.filter((p) => l.includes(p)) : u;
}
const Vg = /* @__PURE__ */ Object.assign({ "./locales/ar.json": () => Promise.resolve().then(() => az).then((s) => s.default), "./locales/de.json": () => Promise.resolve().then(() => iz).then((s) => s.default), "./locales/es.json": () => Promise.resolve().then(() => oz).then((s) => s.default), "./locales/fi.json": () => Promise.resolve().then(() => lz).then((s) => s.default), "./locales/fr.json": () => Promise.resolve().then(() => uz).then((s) => s.default), "./locales/ru.json": () => Promise.resolve().then(() => hz).then((s) => s.default), "./locales/zh.json": () => Promise.resolve().then(() => pz).then((s) => s.default) }), iS = (s) => `./locales/${s}.json`, Zg = ["en", "sv", ...Object.keys(Vg).map((s) => s.slice(10, -5))], sS = "dash.language", mg = (s) => {
  try {
    return localStorage.getItem(s);
  } catch {
    return null;
  }
}, oS = (s) => {
  try {
    localStorage.setItem(Kg, s);
  } catch {
  }
};
function rS() {
  if (typeof location > "u") return "en";
  const { code: s, source: l } = tS({
    url: location.href,
    stored: mg(Kg) ?? mg(sS),
    browser: navigator.languages ?? [navigator.language],
    available: Zg
  });
  return l === "url" && oS(s), s;
}
let Ns = null;
const lS = /* @__PURE__ */ new Set(), cS = (s) => {
  Ns = s, lS.forEach((l) => l());
};
function uS(s) {
  const l = Gg(s, Zg)[0] ?? "en", d = Vg[iS(l)];
  return d ? (d().then((u) => {
    (Ns == null ? void 0 : Ns.chosen) === s && cS({ chosen: s, shown: l, texts: u });
  }, () => {
  }), { chosen: s, shown: "en", texts: null }) : { chosen: s, shown: l, texts: null };
}
const dS = () => Ns ?? (Ns = uS(rS())), hS = () => Gg(dS().chosen).map((s, l) => l ? `${s};q=${(1 - l / 10).toFixed(1)}` : s).join(", ");
function $g(s) {
  const l = new URL(location.href);
  s(l.searchParams), history.replaceState(null, "", l.pathname + l.search + l.hash);
}
function Pg(s, l, d) {
  const u = new URL(location.href);
  return u.searchParams.set("view", s), u.searchParams.set(l, d), u.pathname + u.search + u.hash;
}
function vg(s, l) {
  $g((d) => d.set(s, l));
}
function fS(s) {
  $g((l) => l.delete(s));
}
const Ts = "UTC", Ot = K.createContext(Ts), Xg = () => K.useContext(Ot), yg = /* @__PURE__ */ new Map();
function Ig(s, l) {
  let d = yg.get(l);
  d || (d = new Intl.DateTimeFormat("en-US", {
    timeZone: l,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }), yg.set(l, d));
  const u = {};
  for (const p of d.formatToParts(s)) u[p.type] = p.value;
  return u.hour === "24" && (u.hour = "00"), u;
}
const bg = /* @__PURE__ */ new Map();
function kg(s, l, d, u) {
  var A;
  const p = `${l}|${d}|${u}`;
  let m = bg.get(p);
  return m || (m = new Intl.DateTimeFormat(d, { timeZone: l, timeZoneName: u }), bg.set(p, m)), ((A = m.formatToParts(s).find((v) => v.type === "timeZoneName")) == null ? void 0 : A.value) ?? "";
}
function pS(s, l) {
  if (l === Ts) return "UTC";
  for (const u of ["en-GB", "en-US"]) {
    const p = kg(s, l, u, "short");
    if (/^[A-Z]{2,5}$/.test(p) && p !== "GMT") return p;
  }
  const d = kg(s, l, "en-US", "shortOffset").replace(/^GMT/, "").replace("−", "-");
  return d ? `UTC${d}` : "UTC";
}
function Sr(s, l) {
  const d = Ig(s, l);
  return `${d.year}-${d.month}-${d.day} ${d.hour}:${d.minute} ${pS(s, l)}`;
}
function gS(s, l) {
  const d = Ig(s, l);
  return `${d.year}-${d.month}-${d.day}`;
}
const Jg = (s) => typeof s == "number" ? new Date(s * 1e3) : new Date(s);
function qe({ at: s, dateOnly: l = !1 }) {
  const d = Xg(), u = Jg(s);
  if (Number.isNaN(u.getTime())) return /* @__PURE__ */ r.jsx(r.Fragment, { children: String(s) });
  const p = l ? gS(u, d) : Sr(u, d), m = d === Ts ? void 0 : Sr(u, Ts);
  return /* @__PURE__ */ r.jsx("time", { dateTime: u.toISOString(), title: m, children: p });
}
function Nt({ at: s }) {
  const l = Jg(s);
  return Number.isNaN(l.getTime()) ? /* @__PURE__ */ r.jsx(r.Fragment, { children: String(s) }) : /* @__PURE__ */ r.jsx("time", { dateTime: l.toISOString(), children: Sr(l, Ts) });
}
function Fg({ at: s }) {
  const l = Xg(), d = new Date(s * 1e3), u = Math.max(0, Math.round(Date.now() / 1e3 - s));
  if (u >= 86400) return /* @__PURE__ */ r.jsx(qe, { at: s });
  const p = u < 45 ? "just now" : u < 3600 ? `${Math.round(u / 60)} min ago` : `${Math.round(u / 3600)} h ago`;
  return /* @__PURE__ */ r.jsx("time", { dateTime: d.toISOString(), title: Sr(d, l), children: p });
}
function xg({ kind: s }) {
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
const mS = [
  ["idea", "Ideas & ready"],
  ["blocked", "Blocked"],
  ["in_progress", "In progress & review"],
  ["done", "Done & cancelled"]
], ur = {
  idea: "Idea / backlog",
  todo: "Todo / not started",
  blocked: "Blocked",
  in_progress: "In progress",
  review: "Review",
  published: "Published",
  done: "Done",
  cancelled: "Cancelled"
}, vS = (s) => s === "done" || s === "cancelled", wg = (s) => ["p0", "p1", "p2", "p3"].includes(s) ? Number(s[1]) : 9;
function Wg({ data: s, resolveRepository: l, inspection: d = "inline", onNavigationFailure: u, deepLink: p = !0, linkedChangeSets: m }) {
  var w;
  const [A, v] = K.useState(""), [f, b] = K.useState(""), [x, y] = K.useState(""), [_, O] = K.useState(!1), [$, ie] = K.useState(Date.now), [I, je] = K.useState(() => p ? new URLSearchParams(location.search).get("task") : null), [ye] = K.useState(() => p && new URLSearchParams(location.search).has("task")), [Me, Ze] = K.useState(() => {
    try {
      const S = JSON.parse(localStorage.getItem("dash.frog.nav.v1") || "{}");
      return { autoHide: (S == null ? void 0 : S.autoHide) === !0 };
    } catch {
      return { autoHide: !1 };
    }
  }), [se, Ne] = K.useState(!1), M = K.useId(), L = K.useRef(null);
  K.useEffect(() => {
    const S = setInterval(() => ie(Date.now()), 5e3);
    return () => clearInterval(S);
  }, []), K.useEffect(() => {
    try {
      localStorage.setItem("dash.frog.nav.v1", JSON.stringify(Me));
    } catch {
    }
  }, [Me]), K.useEffect(() => {
    if (!Me.autoHide) return;
    let S = window.scrollY;
    const U = () => {
      var re;
      const Y = Math.max(0, window.scrollY), B = X1({ current: Y, previous: S });
      B !== void 0 && ((re = L.current) == null || re.classList.toggle("frog-nav--hidden", B), S = Y);
    };
    return addEventListener("scroll", U, { passive: !0 }), () => {
      var Y;
      removeEventListener("scroll", U), (Y = L.current) == null || Y.classList.remove("frog-nav--hidden");
    };
  }, [Me.autoHide]);
  const V = Date.parse(s.sourceObservedAt ?? ""), pe = $ - V, de = s.stale || !Number.isFinite(V) || pe > 3e4 || pe < -5e3, Ye = [...new Set(s.items.map((S) => S.repository))].sort((S, U) => (S ?? "").localeCompare(U ?? "")), cn = s.items.filter((S) => (_ || !vS(S.status)) && (!f || JSON.stringify(S.repository) === f) && (!x || S.priority === x) && (!A || [S.title, S.id, S.repository, S.assignee, ...S.tags].join(" ").toLowerCase().includes(A.toLowerCase()))).sort((S, U) => wg(S.priority) - wg(U.priority) || S.id.localeCompare(U.id)), kn = s.items.map((S) => ({ task: S, at: Date.parse(S.updatedAt || S.statusObservedAt || S.createdAt || "") || 0 })).filter((S) => Number.isFinite(S.at) && S.at > 0).sort((S, U) => U.at - S.at).slice(0, 10), X = I ? s.items.find((S) => S.id === I) ?? null : null, H = ye ? "inline" : d;
  function J(S) {
    requestAnimationFrame(() => {
      var B, re;
      const Y = (((B = L.current) == null ? void 0 : B.getRootNode()) ?? document).getElementById(`${M}-task-${encodeURIComponent(S)}`);
      Y && (Y.open = !0, Y.scrollIntoView({ block: "nearest" }), (re = Y.querySelector("[data-nav-record]")) == null || re.focus());
    });
  }
  K.useEffect(() => {
    if (!I) return;
    if (!s.items.find((U) => U.id === I)) {
      u == null || u(`task ${I} is not in this snapshot`);
      return;
    }
    v(""), b(""), y(""), O(!0), J(I);
  }, []);
  function F(S) {
    if (!s.items.find((Y) => Y.id === S)) {
      u == null || u(`task ${S} is not in this snapshot`);
      return;
    }
    je(S), v(""), b(""), y(""), O(!0), p && vg("task", S), J(S);
  }
  function ke() {
    je(null), p && fS("task");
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
    return d === "tab" ? /* @__PURE__ */ r.jsxs("a", { className: "link frog-inspect", href: Pg("frog-kanban", "task", S.id), target: "_blank", rel: "noopener noreferrer", "aria-label": `Inspect ${U} in a new browser tab`, children: [
      /* @__PURE__ */ r.jsx(Et, { name: "external" }),
      " Inspect in new tab"
    ] }) : /* @__PURE__ */ r.jsxs("button", { type: "button", className: "link frog-inspect", "data-nav-record": !0, "data-task": S.id, "aria-label": `Inspect ${U}`, onClick: () => {
      je(S.id), p && vg("task", S.id);
    }, children: [
      /* @__PURE__ */ r.jsx(Et, { name: "inspect" }),
      " Inspect"
    ] });
  }
  const ca = X ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsxs("p", { className: "frog-card-pills", children: [
      /* @__PURE__ */ r.jsx(lr, { state: X.status, label: ur[X.status] ?? X.status, source: "Frog snapshot" }),
      /* @__PURE__ */ r.jsx(lr, { state: X.priority || "p3", category: "priority" })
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
    (w = m == null ? void 0 : m[X.id]) != null && w.length ? /* @__PURE__ */ r.jsxs("p", { children: [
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
        /* @__PURE__ */ r.jsx(Nt, { at: X.updatedAt })
      ] }) : "Unknown" }),
      /* @__PURE__ */ r.jsx("dt", { children: "Created" }),
      /* @__PURE__ */ r.jsx("dd", { children: X.createdAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        /* @__PURE__ */ r.jsx(qe, { at: X.createdAt }),
        " · ",
        /* @__PURE__ */ r.jsx(Nt, { at: X.createdAt })
      ] }) : "Unknown" }),
      /* @__PURE__ */ r.jsx("dt", { children: "Status observed" }),
      /* @__PURE__ */ r.jsx("dd", { children: X.statusObservedAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        /* @__PURE__ */ r.jsx(qe, { at: X.statusObservedAt }),
        " · ",
        /* @__PURE__ */ r.jsx(Nt, { at: X.statusObservedAt })
      ] }) : "Unknown" })
    ] }),
    /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
      "Native record: ",
      /* @__PURE__ */ r.jsx(wu, { command: `frog --json task info ${X.id}`, label: `Frog native record command for ${X.id}`, inline: !0 })
    ] }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Read-only projection. Claim and edit the task in Frog." })
  ] }) : null;
  return s.status !== "ready" ? /* @__PURE__ */ r.jsxs("section", { "aria-label": "Frog tasks", children: [
    /* @__PURE__ */ r.jsxs("h4", { children: [
      /* @__PURE__ */ r.jsx("span", { className: "factory-icon-inline", children: /* @__PURE__ */ r.jsx(xg, { kind: "frog" }) }),
      " Frog tasks ",
      s.status === "disabled" ? "are disabled" : "are unavailable"
    ] }),
    /* @__PURE__ */ r.jsxs(du, { tone: "stale", className: "stale-notice", children: [
      s.status === "disabled" ? "The instance reports that its Frog source is disabled. Enable it on Rebekah to publish task snapshots." : "The instance reports that its Frog source is unavailable. Check the local Frog server and source response; this view does not provide a more specific cause.",
      " Task state is unknown, not an empty queue."
    ] })
  ] }) : /* @__PURE__ */ r.jsxs("section", { "aria-label": "Frog tasks", children: [
    /* @__PURE__ */ r.jsxs("h4", { children: [
      /* @__PURE__ */ r.jsx("span", { className: "factory-icon-inline", children: /* @__PURE__ */ r.jsx(xg, { kind: "frog" }) }),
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
    s.truncated === !0 && /* @__PURE__ */ r.jsxs(du, { tone: "stale", className: "stale-notice", children: [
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
    /* @__PURE__ */ r.jsxs("nav", { className: "frog-nav", "aria-label": "Frog task navigation", ref: L, children: [
      /* @__PURE__ */ r.jsx("strong", { children: "Tasks" }),
      kn.slice(0, 5).map(({ task: S }) => /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => F(S.id), children: S.title }, S.id)),
      /* @__PURE__ */ r.jsxs("button", { type: "button", className: "frog-nav-settings", onClick: () => Ne(!0), children: [
        /* @__PURE__ */ r.jsx(Et, { name: "container" }),
        " Navigation"
      ] })
    ] }),
    /* @__PURE__ */ r.jsx(xu, { open: se, title: "Frog navigation", onClose: () => Ne(!1), children: /* @__PURE__ */ r.jsxs("div", { className: "frog-settings", children: [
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
          /* @__PURE__ */ r.jsx("td", { children: /* @__PURE__ */ r.jsx(Fg, { at: Math.floor(U / 1e3) }) }),
          /* @__PURE__ */ r.jsx("td", { children: /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => F(S.id), children: S.title }) }),
          /* @__PURE__ */ r.jsx("td", { children: ur[S.status] ?? S.status })
        ] }, `${S.id}-${U}`)) })
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: "frog-filters", children: [
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("label", { htmlFor: `${M}-query`, children: "Find a task" }),
        /* @__PURE__ */ r.jsx("input", { id: `${M}-query`, type: "search", value: A, onChange: (S) => v(S.target.value), placeholder: "Title, ID, tag, assignee" })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("label", { htmlFor: `${M}-repository`, children: "Repository" }),
        /* @__PURE__ */ r.jsxs("select", { id: `${M}-repository`, value: f, onChange: (S) => b(S.target.value), children: [
          /* @__PURE__ */ r.jsx("option", { value: "", children: "All repositories" }),
          Ye.map((S) => /* @__PURE__ */ r.jsx("option", { value: JSON.stringify(S), children: S ?? "No repository" }, JSON.stringify(S)))
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("label", { htmlFor: `${M}-priority`, children: "Task priority" }),
        /* @__PURE__ */ r.jsxs("select", { id: `${M}-priority`, value: x, onChange: (S) => y(S.target.value), children: [
          /* @__PURE__ */ r.jsx("option", { value: "", children: "All priorities" }),
          ["p0", "p1", "p2", "p3"].map((S) => /* @__PURE__ */ r.jsx("option", { value: S, children: S.toUpperCase() }, S))
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("label", { className: "frog-completed", children: [
        /* @__PURE__ */ r.jsx("input", { type: "checkbox", checked: _, onChange: (S) => O(S.target.checked) }),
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
    /* @__PURE__ */ r.jsx(W1, { open: !!I, title: X ? `Task: ${X.title}` : "Task details", onClose: ke, mode: H, inlineClassName: "frog-inspector", focusRestoreSelector: I ? `[data-task="${CSS.escape(I)}"]` : void 0, notFound: !!I && !X, notFoundContent: /* @__PURE__ */ r.jsxs("p", { className: "stale-notice", role: "status", children: [
      "That task is not in this snapshot. ",
      /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: ke, children: "Close" })
    ] }), children: X ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsxs("div", { className: "card-head", children: [
        /* @__PURE__ */ r.jsx("h5", { children: X.title }),
        /* @__PURE__ */ r.jsx("button", { type: "button", onClick: ke, children: "Close task" })
      ] }),
      ca
    ] }) : null }),
    cn.length ? /* @__PURE__ */ r.jsx("div", { className: "frog-lanes", children: mS.map(([S, U]) => {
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
            /* @__PURE__ */ r.jsx("span", { className: "muted", children: ur[B.status] ?? B.status })
          ] }),
          /* @__PURE__ */ r.jsxs("div", { className: "frog-task-head", children: [
            /* @__PURE__ */ r.jsx(lr, { state: B.status, label: ur[B.status] ?? B.status, source: "Frog snapshot" }),
            /* @__PURE__ */ r.jsx(lr, { state: B.priority || "p3", category: "priority" }),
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
              s.sourceObservedAt ? /* @__PURE__ */ r.jsx(Nt, { at: s.sourceObservedAt }) : "unknown"
            ] }),
            /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
              "Updated: ",
              B.updatedAt ? /* @__PURE__ */ r.jsx(Nt, { at: B.updatedAt }) : "unknown"
            ] }),
            /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
              "Created: ",
              B.createdAt ? /* @__PURE__ */ r.jsx(Nt, { at: B.createdAt }) : "unknown"
            ] }),
            /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
              "Status observed: ",
              B.statusObservedAt ? /* @__PURE__ */ r.jsx(Nt, { at: B.statusObservedAt }) : "unknown"
            ] })
          ] }),
          /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Native record: ",
            /* @__PURE__ */ r.jsx(wu, { command: `frog --json task info ${B.id}`, label: `Frog native record command for ${B.id}`, inline: !0 })
          ] })
        ] }, B.id))
      ] }, S);
    }) }) : /* @__PURE__ */ r.jsx(du, { tone: "empty", className: "empty-state", children: s.items.length ? "No recorded tasks match these filters." : "This snapshot records no tasks." })
  ] });
}
const Sg = /* @__PURE__ */ new Set(["idea", "blocked", "in_progress", "done"]), Tt = (s, l = 200) => typeof s == "string" && s.length <= l, yS = (s) => Array.isArray(s) && s.length <= 100 && s.every((l) => Tt(l));
function em(s, l, d = Math.floor(Date.now() / 1e3)) {
  if (!s || s.source !== "rebekah-gateway" || s.read_only !== !0 || typeof s.stale != "boolean" || !["ready", "disabled", "unavailable"].includes(s.status) || !Array.isArray(s.items) || !Array.isArray(s.lanes)) return !1;
  if (s.status !== "ready") return s.stale && s.items.length === 0 && s.lanes.length === 0 && s.source_observed_at === null && s.revision === null;
  const u = l(s.source_observed_at);
  if (u === null || u > d + 300 || !Number.isSafeInteger(s.revision) || s.revision < 0 || s.lanes.length !== 4 || new Set(s.lanes.map((m) => m == null ? void 0 : m.id)).size !== 4 || s.lanes.some((m) => !Sg.has(m == null ? void 0 : m.id) || !Tt(m == null ? void 0 : m.title, 100)) || s.items.length > 1e3) return !1;
  const p = /* @__PURE__ */ new Set();
  for (const m of s.items) {
    if (!m || !Tt(m.id) || !m.id || p.has(m.id) || !Tt(m.title, 500) || !Tt(m.status) || !Tt(m.priority) || !Sg.has(m.lane) || typeof m.ready != "boolean") return !1;
    p.add(m.id);
    for (const A of ["repository", "assignee"]) if (m[A] !== null && !Tt(m[A])) return !1;
    for (const A of ["unmet_dependencies", "dependencies", "blocks", "tags"]) if (!yS(m[A])) return !1;
    for (const A of ["created_at", "updated_at", "status_observed_at"]) if (m[A] !== null && l(m[A]) === null) return !1;
  }
  return !0;
}
function nm(s) {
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
const bS = (s) => {
  if (typeof s != "string") return null;
  const l = Date.parse(s);
  return Number.isFinite(l) ? Math.floor(l / 1e3) : null;
}, jg = (s) => s.replace(/:root\b/g, ":host"), zg = {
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
function eC(s, l) {
  const d = s.shadowRoot ?? s.attachShadow({ mode: "open" });
  d.replaceChildren();
  const u = document.createElement("style");
  u.textContent = jg(_t) + `
` + jg(Mt) + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif}`;
  const p = document.createElement("div");
  p.className = "frog-board-standalone", d.append(u, p);
  const m = Dt.createRoot(p);
  let A = 0, v, f = null;
  const b = () => m.render(
    /* @__PURE__ */ r.jsx(K.StrictMode, { children: f ? /* @__PURE__ */ r.jsx(Wg, { data: f, inspection: "inline", deepLink: !1 }) : /* @__PURE__ */ r.jsx("p", { className: "status", children: "Loading Frog tasks…" }) })
  );
  async function x() {
    var $, ie;
    const _ = ++A;
    let O;
    try {
      const I = await l.load();
      if (_ !== A) return;
      em(I, bS) ? O = { schema: "rebekah.frog-kanban.v1", observedAt: (/* @__PURE__ */ new Date()).toISOString(), ...nm(I) } : (($ = l.onError) == null || $.call(l, "The Frog source returned a payload this board does not accept."), O = zg);
    } catch (I) {
      if (_ !== A) return;
      (ie = l.onError) == null || ie.call(l, I instanceof Error ? I.message : "Frog tasks could not be loaded."), O = zg;
    }
    f = O, b();
  }
  b(), x();
  const y = l.intervalMs ?? 8e3;
  return y > 0 && (v = setInterval(() => void x(), y)), {
    refresh: x,
    unmount() {
      A += 1, v && clearInterval(v), m.unmount(), d.replaceChildren();
    }
  };
}
const kS = /* @__PURE__ */ new Set(["ready", "not-configured", "unavailable", "contract-mismatch"]), ue = (s, l) => typeof s == "string" && s.length <= l, tt = (s, l) => Array.isArray(s) && s.length <= l, it = (s) => Number.isSafeInteger(s) && s >= 0, Cg = (s, l) => s === null || l(s) !== null, xS = (s, l) => {
  if (s === null) return !0;
  const d = l(s);
  return d !== null && d <= Math.floor(Date.now() / 1e3);
};
function am(s) {
  if (typeof s != "string" || s.length > 2e3) return null;
  try {
    const l = new URL(s);
    return l.protocol === "https:" && !l.username && !l.password ? l.href : null;
  } catch {
    return null;
  }
}
const wS = (s, l) => {
  if (s == null) return !0;
  if (typeof s != "object" || typeof s.available != "boolean") return !1;
  if (!s.available) return typeof s.reason == "string" && s.reason.length <= 200 && tt(s.change_sets, 20) && s.change_sets.length === 0;
  if (s.reason !== "" || !tt(s.change_sets, 20)) return !1;
  const d = /* @__PURE__ */ new Set();
  return s.change_sets.every((u) => !u || !ue(u.id, 120) || !/^[A-Za-z0-9][A-Za-z0-9._-]{0,119}$/.test(u.id) || d.has(u.id) ? !1 : (d.add(u.id), ue(u.goal, 400) && ue(u.state, 40) && ue(u.readiness, 40) && ue(u.branch, 200) && ue(u.head, 64) && xS(u.observed_at, l) && it(u.evidence_current) && it(u.evidence_failed) && it(u.evidence_obsolete) && it(u.dirty_paths) && it(u.scope_collisions)));
}, SS = (s) => s == null ? null : {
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
  if (!kS.has(s == null ? void 0 : s.status) || !tt(s.items, 10) || !it(s.collection_error_count) || s.source !== "rebekah-gateway" || typeof s.stale != "boolean") return !1;
  if (s.generation != null) {
    const b = s.generation;
    if (!["none", "ollama-local", "opencode-hosted"].includes(b.provider) || !["online", "offline"].includes(b.network) || !["ready", "fallback"].includes(b.status) || !ue(b.model, 200) || !ue(b.model_digest, 100) || !ue(b.summary, 4e3) || !ue(b.reason, 400)) return !1;
  }
  if (s.status === "contract-mismatch")
    return ue(s.generator_contract, 120) && tt(s.supported_contracts, 16) && s.supported_contracts.every((b) => ue(b, 120));
  if (s.status !== "ready") return s.items.length === 0 && s.source_observed_at === null;
  const d = s.generator;
  if (d != null && (typeof d != "object" || d.revision !== null && !/^[0-9a-f]{40}$/.test(d.revision) || d.dirty !== null && typeof d.dirty != "boolean") || s.generator_contract !== null && s.generator_contract !== void 0 && !ue(s.generator_contract, 120)) return !1;
  const u = l(s.source_observed_at), p = l(s.generated_at), m = l(s.window_start), A = l(s.window_end), v = l(s.observed_at);
  if ([u, p, m, A, v].some((b) => b === null) || !(m < A && A <= u && u <= p && p <= v + 300) || !ue(s.generation_id, 120) || !ue(s.ranking, 400)) return !1;
  const f = /* @__PURE__ */ new Set();
  return s.items.every((b) => !b || !ue(b.id, 100) || !/^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/.test(b.id) || f.has(b.id) || (f.add(b.id), !ue(b.title, 100) || !ue(b.head, 64) || !it(b.commit_count) || !it(b.local_path_count) || !Cg(b.last_commit_at, l)) || !ue(b.recent_work, 400) || !ue(b.next_move, 400) || !ue(b.note, 3e3) || typeof b.tasks_truncated != "boolean" || !wS(b.governed, l) || !tt(b.tasks, 40) || !tt(b.concepts, 8) ? !1 : b.tasks.every((x) => x && ue(x.id, 120) && ue(x.title, 300) && ue(x.status, 40) && ue(x.priority, 20) && ue(x.owner, 120) && Cg(x.updated_at, l) && ue(x.why, 12e3) && ue(x.scope, 12e3) && typeof x.scope_truncated == "boolean" && ue(x.scheduler_note, 2e3) && tt(x.steps, 10) && x.steps.every((y) => ue(y, 2e3)) && tt(x.dependencies, 40) && x.dependencies.every((y) => y && ue(y.id, 120) && ue(y.relation, 40) && ue(y.status, 40))) && b.concepts.every((x) => x && ue(x.id, 80) && ue(x.title, 200) && ue(x.brief, 1e3) && ue(x.description, 6e3) && (x.source_url === null || am(x.source_url) !== null)));
}
function im(s) {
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
    items: s.items.map((p) => ({
      id: p.id,
      title: p.title,
      commitCount: p.commit_count,
      localPathCount: p.local_path_count,
      head: p.head,
      lastCommitAt: p.last_commit_at,
      recentWork: p.recent_work,
      nextMove: p.next_move,
      note: p.note,
      tasksTruncated: p.tasks_truncated,
      governed: SS(p.governed),
      tasks: p.tasks.map((m) => ({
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
      concepts: p.concepts.map((m) => ({ id: m.id, title: m.title, brief: m.brief, description: m.description, sourceUrl: am(m.source_url) }))
    }))
  };
}
const ju = "rebekah.daily-agenda.v1", Ag = 384 * 1024, Rg = (s) => {
  if (typeof s != "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,9})?(?:Z|[+-]\d{2}:\d{2})$/.test(s)) return null;
  const l = Date.parse(s);
  return Number.isFinite(l) ? Math.floor(l / 1e3) : null;
}, Ng = (s, l) => typeof s == "string" && s.length <= l;
function jS() {
  return {
    schema: ju,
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
function zS(s) {
  try {
    if (!s || s.schema !== ju || !Array.isArray(s.items) || s.items.length > 10 || typeof s.observed_at != "string" || Rg(s.observed_at) === null) return null;
    const l = JSON.stringify(s);
    if (typeof l != "string" || l.length > Ag || new TextEncoder().encode(l).length > Ag) return null;
    const d = JSON.parse(l);
    return !tm(d, Rg) || d.status !== "ready" && (d.items.length !== 0 || d.source_observed_at !== null) || d.generator_contract != null && !Ng(d.generator_contract, 120) || d.supported_contracts != null && (!Array.isArray(d.supported_contracts) || d.supported_contracts.length > 16 || !d.supported_contracts.every((u) => Ng(u, 120))) || d.generator != null && (typeof d.generator != "object" || d.generator.revision !== null && !/^[0-9a-f]{40}$/.test(d.generator.revision) || d.generator.dirty !== null && typeof d.generator.dirty != "boolean") ? null : { schema: ju, observedAt: d.observed_at, stale: d.stale, ...im(d) };
  } catch {
    return null;
  }
}
function Tg(s) {
  return typeof s == "string" && /^[A-Za-z0-9][A-Za-z0-9._:-]{0,119}$/.test(s) ? "frog --json task info " + s : null;
}
function CS(s) {
  return s === "p0" || s === "p1" || s === "p2" || s === "p3" ? `agenda-priority ${s}` : "muted";
}
function AS({ data: s }) {
  var f;
  const [l, d] = K.useState(""), [u, p] = K.useState(Date.now()), m = K.useId();
  K.useEffect(() => {
    const b = setInterval(() => p(Date.now()), 6e4);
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
        ((f = s.generation) == null ? void 0 : f.model) ?? "not recorded (legacy edition)"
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
    /* @__PURE__ */ r.jsx("ol", { className: "agenda-overview", "aria-label": "Active project agenda", children: s.items.map((b, x) => /* @__PURE__ */ r.jsxs("li", { children: [
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("span", { className: "mono", children: String(x + 1).padStart(2, "0") }),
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
              /* @__PURE__ */ r.jsx("span", { className: CS(b.priority), children: b.priority }),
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
              /* @__PURE__ */ r.jsx("ol", { children: b.steps.map((x, y) => /* @__PURE__ */ r.jsx("li", { children: x }, y)) })
            ] }) : null,
            b.dependencies.length ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
              /* @__PURE__ */ r.jsx("h5", { children: "Recorded dependency edges" }),
              /* @__PURE__ */ r.jsx("ul", { children: b.dependencies.map((x, y) => /* @__PURE__ */ r.jsxs("li", { children: [
                x.relation,
                ": ",
                /* @__PURE__ */ r.jsx("code", { children: x.id }),
                " · ",
                x.status
              ] }, y)) })
            ] }) : null,
            /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
              "Native record: ",
              Tg(b.id) ? /* @__PURE__ */ r.jsx(wu, { command: Tg(b.id), label: `Frog native record command for ${b.id}`, inline: !0 }) : /* @__PURE__ */ r.jsx("span", { children: "Inspect this task ID in Frog directly." })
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
const dr = /* @__PURE__ */ new WeakMap();
function nC(s, l = {}) {
  var b;
  (b = dr.get(s)) == null || b.unmount();
  const d = s.shadowRoot ?? s.attachShadow({ mode: "open" }), u = document.createElement("style");
  u.textContent = (_t + `
` + Mt).replace(/:root\b/g, ":host") + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif;overflow-wrap:anywhere}`;
  const p = document.createElement("div");
  d.replaceChildren(u, p);
  const m = Dt.createRoot(p);
  let A = !0, v = "UTC";
  if (l.timeZone)
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: l.timeZone }), v = l.timeZone;
    } catch {
    }
  m.render(/* @__PURE__ */ r.jsx("p", { role: "status", children: "Loading Daily Agenda…" }));
  const f = {
    update(x) {
      if (!A) return !1;
      const y = zS(x);
      return m.render(/* @__PURE__ */ r.jsx(Ot.Provider, { value: v, children: /* @__PURE__ */ r.jsx(AS, { data: y ?? jS() }) })), y !== null;
    },
    unmount() {
      A && (A = !1, m.unmount(), d.replaceChildren(), dr.get(s) === f && dr.delete(s));
    }
  };
  return dr.set(s, f), f;
}
const RS = {
  current: "Current at read",
  stale: "Stale · last observation only",
  "clock-skew": "Clock skew · observation time unreliable",
  "not-configured": "Not configured · host state unknown",
  unavailable: "Unavailable · host state unknown"
}, fu = (s) => s === !0 ? "Yes" : s === !1 ? "No" : "Unknown", NS = (s) => s.health === "healthy" ? s.quality === "json-contract" ? "Contract probe passed" : s.quality === "http-status-only" ? "HTTP answered · status only" : "Probe reported healthy · quality unknown" : s.health === "auth-required" ? "Authentication required · health unknown" : s.health.replaceAll("-", " ");
function TS({ data: s }) {
  return /* @__PURE__ */ r.jsxs("section", { "aria-label": "Host runtime inventory", children: [
    /* @__PURE__ */ r.jsx("h3", { children: "Host runtime inventory" }),
    /* @__PURE__ */ r.jsx("p", { className: "muted", children: "Minotaur observation · read-only · separate from gateway exposure and Ephor supervision." }),
    s ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsxs("p", { role: "status", children: [
        RS[s.status],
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
          /* @__PURE__ */ r.jsx("dd", { children: NS(l) })
        ] })
      ] }, l.id)) }) : /* @__PURE__ */ r.jsx("p", { className: "muted", children: "No supported component observations reported." }),
      s.omittedCount > 0 ? /* @__PURE__ */ r.jsxs("p", { className: "muted", children: [
        s.omittedCount,
        " additional or invalid component records omitted; inspect the local console."
      ] }) : null
    ] }) : /* @__PURE__ */ r.jsx("p", { role: "status", children: "No host inventory reported. Host state is unknown." })
  ] });
}
const ES = "ragbaz.runtime-status.v1", Eg = [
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
], DS = /* @__PURE__ */ new Set([
  "not-installed",
  "not-enabled",
  "enabled-but-not-running",
  "running-but-not-enabled",
  "running",
  "running-enable-unknown",
  "unknown"
]), _S = /* @__PURE__ */ new Set(["healthy", "unhealthy", "auth-required", "unreachable", "not-configured"]), MS = /* @__PURE__ */ new Set(["json-contract", "http-status-only"]), hr = (s) => s !== null && typeof s == "object" && !Array.isArray(s), pu = (s) => typeof s == "boolean" ? s : null, gu = (s) => ({ status: s, observedAt: null, components: [], omittedCount: 0 });
function zu(s, l) {
  if (s === void 0) return;
  if (!hr(s) || s.schema !== ES) return gu("unavailable");
  if (s.status === "not-configured" || s.status === "unavailable") return gu(s.status);
  if (!["current", "stale", "clock-skew"].includes(s.status) || l(s.observed_at) === null || !hr(s.components)) return gu("unavailable");
  const d = [];
  let u = 0;
  for (const p of Eg) {
    if (!Object.hasOwn(s.components, p)) continue;
    const m = s.components[p];
    if (!hr(m)) {
      u++;
      continue;
    }
    const A = hr(m.health) ? m.health : {};
    d.push({
      id: p,
      installed: pu(m.installed),
      enabled: pu(m.enabled),
      running: pu(m.running),
      state: DS.has(m.state) ? m.state : "unknown",
      health: _S.has(A.status) ? A.status : "unknown",
      quality: MS.has(A.quality) ? A.quality : null
    });
  }
  return u += Object.keys(s.components).filter((p) => !Eg.includes(p)).length, { status: s.status, observedAt: s.observed_at, components: d, omittedCount: u };
}
function OS(s, l, d) {
  const u = s == null ? void 0 : s.runtime;
  if (!u || u.status !== "current") return s;
  const p = d(u.observedAt), m = p === null ? "unavailable" : p > l ? "clock-skew" : l - p > 120 ? "stale" : "current";
  return m === u.status ? s : { ...s, runtime: { ...u, status: m } };
}
function Yn(s) {
  if (typeof s != "string" || s.length > 40) return null;
  const l = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(Z|([+-])(\d{2}):(\d{2}))$/.exec(s);
  if (!l) return null;
  const [, d, u, p, m, A, v, , , f, b] = l;
  if (Number(u) < 1 || Number(u) > 12 || Number(m) > 23 || Number(A) > 59 || Number(v) > 59 || f !== void 0 && (Number(f) > 23 || Number(b) > 59)) return null;
  const x = /* @__PURE__ */ new Date(0);
  if (x.setUTCFullYear(Number(d), Number(u) - 1, Number(p)), x.setUTCHours(Number(m), Number(A), Number(v), 0), x.getUTCFullYear() !== Number(d) || x.getUTCMonth() !== Number(u) - 1 || x.getUTCDate() !== Number(p)) return null;
  const y = Date.parse(s);
  return Number.isFinite(y) ? Math.floor(y / 1e3) : null;
}
const fr = /* @__PURE__ */ new WeakMap();
function aC(s, l = {}) {
  var x;
  (x = fr.get(s)) == null || x.unmount();
  const d = s.shadowRoot ?? s.attachShadow({ mode: "open" }), u = document.createElement("style");
  u.textContent = (_t + `
` + Mt).replace(/:root\b/g, ":host") + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif;overflow-wrap:anywhere}`;
  const p = document.createElement("div");
  d.replaceChildren(u, p);
  const m = Dt.createRoot(p);
  let A = !0, v = "UTC";
  if (l.timeZone)
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: l.timeZone }), v = l.timeZone;
    } catch {
    }
  const f = (y) => m.render(
    /* @__PURE__ */ r.jsx(Ot.Provider, { value: v, children: /* @__PURE__ */ r.jsx(TS, { data: y }) })
  );
  f();
  const b = {
    update(y) {
      if (!A) return !1;
      let _;
      try {
        const O = JSON.stringify(y);
        if (typeof O != "string" || O.length > 1024 * 1024 || new TextEncoder().encode(O).length > 1024 * 1024) throw new Error("Invalid runtime report");
        _ = zu(JSON.parse(O), Yn), _ = OS({ runtime: _ }, Math.floor(Date.now() / 1e3), Yn).runtime;
      } catch {
        _ = zu(null, Yn);
      }
      return f(_), _ !== void 0 && _.status !== "unavailable";
    },
    unmount() {
      A && (A = !1, m.unmount(), d.replaceChildren(), fr.get(s) === b && fr.delete(s));
    }
  };
  return fr.set(s, b), b;
}
const US = {
  current: "Current at read",
  stale: "Stale · last observation only",
  "clock-skew": "Clock skew · observation time unreliable",
  unavailable: "Unavailable · preservation state unknown"
}, BS = {
  disabled: "Disabled",
  unavailable: "Unavailable",
  incomplete: "Missing local chunks",
  empty: "No local snapshots",
  present: "Referenced chunks present locally"
};
function pr(s) {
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
function LS({ data: s }) {
  return /* @__PURE__ */ r.jsxs("section", { "aria-label": "Preservation inventory", children: [
    /* @__PURE__ */ r.jsx("h3", { children: "Preservation inventory" }),
    /* @__PURE__ */ r.jsx("p", { className: "muted", children: "RebSync local layer accounting · read-only. This is not a remote backup or recovery verification." }),
    s ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsxs("p", { role: "status", children: [
        US[s.status],
        s.observedAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
          " · observed ",
          /* @__PURE__ */ r.jsx(qe, { at: s.observedAt })
        ] }) : null
      ] }),
      s.layers.length > 0 ? /* @__PURE__ */ r.jsx("div", { className: "suite-grid", children: s.layers.map((l) => /* @__PURE__ */ r.jsxs("article", { className: "suite-card", children: [
        /* @__PURE__ */ r.jsx("h4", { children: l.layer }),
        /* @__PURE__ */ r.jsx("p", { children: BS[l.state] }),
        /* @__PURE__ */ r.jsx("p", { className: "muted", children: l.mirrorConfigured ? "Mirror configured · remote state unknown" : "No mirror reported configured" }),
        l.stats ? /* @__PURE__ */ r.jsxs("dl", { className: "facts", children: [
          /* @__PURE__ */ r.jsx("dt", { children: "Snapshots" }),
          /* @__PURE__ */ r.jsx("dd", { children: l.stats.snapshots }),
          /* @__PURE__ */ r.jsx("dt", { children: "Stored" }),
          /* @__PURE__ */ r.jsx("dd", { children: pr(l.stats.stored_bytes) }),
          /* @__PURE__ */ r.jsx("dt", { children: "Logical" }),
          /* @__PURE__ */ r.jsx("dd", { children: pr(l.stats.logical_bytes) }),
          /* @__PURE__ */ r.jsx("dt", { children: "Missing chunks" }),
          /* @__PURE__ */ r.jsx("dd", { children: l.stats.missing_chunks }),
          /* @__PURE__ */ r.jsx("dt", { children: "Missing bytes" }),
          /* @__PURE__ */ r.jsx("dd", { children: pr(l.stats.missing_bytes) }),
          /* @__PURE__ */ r.jsx("dt", { children: "Orphan bytes" }),
          /* @__PURE__ */ r.jsx("dd", { children: pr(l.stats.orphan_bytes) })
        ] }) : /* @__PURE__ */ r.jsx("p", { className: "muted", children: "Accounting unavailable; not zero." })
      ] }, l.layer)) }) : null
    ] }) : /* @__PURE__ */ r.jsx("p", { role: "status", children: "No preservation observation shared. State unknown." })
  ] });
}
const qS = "rbq.preservation-observation.v1", mu = ["mneme", "frog", "agenda", "git", "hypomnema", "binaries"], Dg = ["snapshots", "logical_bytes", "stored_bytes", "missing_chunks", "missing_bytes", "orphan_bytes"], HS = /* @__PURE__ */ new Set(["disabled", "unavailable", "incomplete", "empty", "present"]), vu = (s) => s !== null && typeof s == "object" && !Array.isArray(s), at = () => ({ status: "unavailable", observedAt: null, layers: [] });
function Cu(s, l) {
  if (s === void 0) return;
  if (!vu(s) || s.schema !== qS || s.status === "unavailable" || !["current", "stale", "clock-skew"].includes(s.status) || l(s.observed_at) === null || !Array.isArray(s.layers) || s.layers.length !== mu.length) return at();
  const d = /* @__PURE__ */ new Map();
  for (const u of s.layers) {
    if (!vu(u) || !mu.includes(u.layer) || d.has(u.layer) || !HS.has(u.state) || typeof u.mirror_configured != "boolean") return at();
    let p = null;
    if (u.state === "unavailable") {
      if (u.stats !== null) return at();
    } else if (!vu(u.stats) || !Dg.every((m) => Number.isSafeInteger(u.stats[m]) && u.stats[m] >= 0) || (p = Object.fromEntries(Dg.map((m) => [m, u.stats[m]])), u.state === "incomplete" && p.missing_chunks === 0 || ["empty", "present"].includes(u.state) && p.missing_chunks !== 0 || u.state === "empty" && p.snapshots !== 0 || u.state === "present" && p.snapshots === 0)) return at();
    d.set(u.layer, { layer: u.layer, state: u.state, mirrorConfigured: u.mirror_configured, stats: p });
  }
  return { status: s.status, observedAt: s.observed_at, layers: mu.map((u) => d.get(u)) };
}
function YS(s, l, d) {
  const u = s == null ? void 0 : s.preservation;
  if (!u || u.status !== "current") return s;
  const p = d(u.observedAt), m = p === null ? "unavailable" : p > l ? "clock-skew" : l - p > 300 ? "stale" : "current";
  return m === u.status ? s : { ...s, preservation: m === "unavailable" ? at() : { ...u, status: m } };
}
const gr = /* @__PURE__ */ new WeakMap();
function tC(s, l = {}) {
  var x;
  (x = gr.get(s)) == null || x.unmount();
  const d = s.shadowRoot ?? s.attachShadow({ mode: "open" }), u = document.createElement("style");
  u.textContent = (_t + `
` + Mt).replace(/:root\b/g, ":host") + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif;overflow-wrap:anywhere}`;
  const p = document.createElement("div");
  d.replaceChildren(u, p);
  const m = Dt.createRoot(p);
  let A = !0, v = "UTC";
  if (l.timeZone)
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: l.timeZone }), v = l.timeZone;
    } catch {
    }
  const f = (y) => m.render(
    /* @__PURE__ */ r.jsx(Ot.Provider, { value: v, children: /* @__PURE__ */ r.jsx(LS, { data: y }) })
  );
  f();
  const b = {
    update(y) {
      if (!A) return !1;
      let _;
      try {
        if (y === void 0)
          return f(), !1;
        const O = JSON.stringify(y);
        if (typeof O != "string" || O.length > 16384 || new TextEncoder().encode(O).length > 16384) throw new Error("Invalid preservation report");
        _ = Cu(JSON.parse(O), Yn), _ = YS({ preservation: _ }, Math.floor(Date.now() / 1e3), Yn).preservation;
      } catch {
        _ = Cu(null, Yn);
      }
      return f(_), _ !== void 0 && _.status !== "unavailable";
    },
    unmount() {
      A && (A = !1, m.unmount(), d.replaceChildren(), gr.get(s) === b && gr.delete(s));
    }
  };
  return gr.set(s, b), b;
}
const _g = "hypomnema.projects.v1", QS = 72 * 3600, KS = 168 * 3600, sm = Object.freeze(["in_progress", "blocked", "review", "paused", "handoff_ready"]), GS = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/, om = /^[A-Za-z0-9._-]{2,64}$/, rm = /^[a-f0-9]{64}$/, st = (s) => Number.isSafeInteger(s) ? s : null, js = (s, l) => typeof s == "string" ? s.slice(0, l) : null;
function VS(s) {
  return !s || !GS.test(String(s.project_key)) || !om.test(String(s.bundle_id)) || !rm.test(String(s.mvh_hash)) ? null : {
    project_key: s.project_key,
    bundle_id: s.bundle_id,
    instance_id: js(s.instance_id, 64),
    observed_at: st(s.observed_at),
    received_at: st(s.received_at),
    mvh_hash: s.mvh_hash,
    goal: js(s.goal, 512),
    worktree: js(s.worktree, 256),
    state: sm.includes(s.state) ? s.state : null,
    blocker_count: st(s.blocker_count),
    dirty: s.dirty === null || s.dirty === void 0 ? null : !!s.dirty,
    branch: js(s.branch, 128),
    head_sha: typeof s.head_sha == "string" && /^[a-f0-9]{7,64}$/.test(s.head_sha) ? s.head_sha : null,
    next_action: js(s.next_action, 300),
    last_verified_at: st(s.last_verified_at)
  };
}
function ZS(s, l) {
  const d = [], u = s.observed_at ?? s.received_at;
  return u != null && l - u > QS && d.push({ kind: "stale", since: u, detail: "No newer handoff for more than three days." }), s.last_verified_at ? l - s.last_verified_at > KS && d.push({ kind: "unverified", since: s.last_verified_at, detail: "Last recorded verification is more than a week old." }) : d.push({ kind: "unverified", since: null, detail: "The handoff records no verification time." }), (s.state === "blocked" || (s.blocker_count ?? 0) > 0) && d.push({ kind: "blocked", since: null, detail: s.blocker_count ? `${s.blocker_count} blocker${s.blocker_count === 1 ? "" : "s"} recorded.` : "State is blocked." }), s.dirty && d.push({ kind: "dirty", since: null, detail: "The worktree had uncommitted changes." }), s.state === null && d.push({ kind: "legacy", since: null, detail: "Pushed before state was recorded; open it to read the handoff." }), d;
}
function $S(s, l = {}) {
  const d = (p, m, A = !1) => m != null && m.length ? `
## ${p}
${m.map((v) => `- ${A ? "`" + String(v).replace(/`/g, "'") + "`" : v}`).join(`
`)}
` : "", u = (p) => p ? new Date(p * 1e3).toISOString().replace(".000Z", "Z") : "not recorded";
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
  ].filter((p) => p !== null).join(`
`).replace(/\n{3,}/g, `

`).trim() + `
`;
}
function PS(s, { maxProjects: l = 200 } = {}) {
  if (!s || typeof s != "object" || s.schema !== _g || !Array.isArray(s.projects)) return null;
  const d = st(s.observed_at);
  if (d === null) return null;
  const u = [];
  for (const p of s.projects.slice(0, l)) {
    const m = VS(p == null ? void 0 : p.latest);
    if (!m) continue;
    const A = (Array.isArray(p.history) ? p.history : []).slice(0, 50).map((v) => !v || !om.test(String(v.bundle_id)) || !rm.test(String(v.mvh_hash)) ? null : {
      bundle_id: v.bundle_id,
      observed_at: st(v.observed_at),
      received_at: st(v.received_at),
      mvh_hash: v.mvh_hash,
      state: sm.includes(v.state) ? v.state : null,
      blocker_count: st(v.blocker_count),
      changed: !!v.changed
    }).filter(Boolean);
    u.push({
      project_key: m.project_key,
      instance_id: m.instance_id,
      latest: m,
      history: A,
      versions: new Set(A.map((v) => v.mvh_hash)).size || 1,
      signals: ZS(m, d)
    });
  }
  return { schema: _g, observed_at: d, trusted: !1, projects: u };
}
const XS = { blocked: "Blocked", stale: "Stale", unverified: "Unverified", dirty: "Uncommitted work", legacy: "Old format" }, IS = { blocked: "urgent", stale: "warn", unverified: "warn", dirty: "info", legacy: "info" };
function yu({ at: s }) {
  return s ? /* @__PURE__ */ r.jsx(qe, { at: s }) : /* @__PURE__ */ r.jsx(r.Fragment, { children: "—" });
}
function JS({ signals: s }) {
  return s.length ? /* @__PURE__ */ r.jsx(r.Fragment, { children: s.map((l) => /* @__PURE__ */ r.jsx("span", { className: `hw-signal hw-${IS[l.kind]}`, title: l.detail, children: XS[l.kind] }, l.kind)) }) : /* @__PURE__ */ r.jsx("span", { className: "hw-signal hw-ok", children: "Current" });
}
function Mg(s) {
  return s == null ? "—" : typeof s == "number" && s > 1e9 ? new Date(s * 1e3).toISOString().replace(".000Z", "Z") : String(s);
}
function FS({ changes: s }) {
  return s.length ? /* @__PURE__ */ r.jsx("dl", { className: "hw-diff", children: s.map((l) => {
    var d, u;
    return /* @__PURE__ */ r.jsxs("div", { children: [
      /* @__PURE__ */ r.jsx("dt", { children: l.field.replace(/_/g, " ") }),
      l.kind === "changed" ? /* @__PURE__ */ r.jsxs("dd", { children: [
        /* @__PURE__ */ r.jsx("del", { children: Mg(l.before) }),
        " → ",
        /* @__PURE__ */ r.jsx("ins", { children: Mg(l.after) })
      ] }) : /* @__PURE__ */ r.jsxs("dd", { children: [
        (d = l.added) == null ? void 0 : d.map((p, m) => /* @__PURE__ */ r.jsx("div", { children: /* @__PURE__ */ r.jsxs("ins", { children: [
          "+ ",
          p
        ] }) }, `a${m}`)),
        (u = l.removed) == null ? void 0 : u.map((p, m) => /* @__PURE__ */ r.jsx("div", { children: /* @__PURE__ */ r.jsxs("del", { children: [
          "− ",
          p
        ] }) }, `r${m}`))
      ] })
    ] }, l.field);
  }) }) : /* @__PURE__ */ r.jsx("p", { className: "muted", children: "No differences between these handoffs." });
}
function WS({ project: s, actions: l }) {
  var Ne, M, L;
  const { latest: d, history: u } = s, [p, m] = K.useState(!1), [A, v] = K.useState(((Ne = u.find((V, pe) => pe > 0 && V.changed)) == null ? void 0 : Ne.bundle_id) ?? ((M = u[1]) == null ? void 0 : M.bundle_id) ?? ""), [f, b] = K.useState(null), [x, y] = K.useState(null), [_, O] = K.useState(null), [$, ie] = K.useState(null), [I, je] = K.useState(!1), ye = async (V, pe) => {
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
    y($S(V, { bundle_id: d.bundle_id, observed_at: d.observed_at })), je(!1);
  }), Ze = () => ye("compare", async () => b((await l.compare(s.project_key, A, d.bundle_id)).changes)), se = async () => {
    try {
      await navigator.clipboard.writeText(x ?? ""), je(!0);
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
            /* @__PURE__ */ r.jsx(yu, { at: d.observed_at ?? d.received_at })
          ] }),
          /* @__PURE__ */ r.jsxs("span", { children: [
            "Verified (claimed) ",
            /* @__PURE__ */ r.jsx(yu, { at: d.last_verified_at })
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
        l ? /* @__PURE__ */ r.jsx("button", { type: "button", onClick: Me, disabled: _ !== null, children: "Resume brief" }) : null,
        /* @__PURE__ */ r.jsx("button", { type: "button", "aria-expanded": p, onClick: () => m((V) => !V), children: p ? "Hide history" : "History" })
      ] })
    ] }),
    $ ? /* @__PURE__ */ r.jsx("p", { role: "alert", className: "hw-error", children: $ }) : null,
    x !== null ? /* @__PURE__ */ r.jsxs("div", { className: "hw-brief", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "hw-brief-head", children: [
        /* @__PURE__ */ r.jsx("span", { className: "muted", children: "Quoted from the handoff. Read it before acting on it." }),
        /* @__PURE__ */ r.jsx("button", { type: "button", onClick: se, children: I ? "Copied" : "Copy" }),
        /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => y(null), children: "Close" })
      ] }),
      /* @__PURE__ */ r.jsx("pre", { children: x })
    ] }) : null,
    p ? /* @__PURE__ */ r.jsxs("div", { className: "hw-history", children: [
      /* @__PURE__ */ r.jsx("ol", { children: u.map((V) => {
        var pe;
        return /* @__PURE__ */ r.jsxs("li", { className: V.changed ? "hw-changed" : void 0, children: [
          /* @__PURE__ */ r.jsx(yu, { at: V.observed_at ?? V.received_at }),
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
          /* @__PURE__ */ r.jsx("select", { value: A, onChange: (V) => {
            v(V.target.value), b(null);
          }, children: u.slice(1).map((V) => /* @__PURE__ */ r.jsx("option", { value: V.bundle_id, children: V.bundle_id }, V.bundle_id)) })
        ] }),
        /* @__PURE__ */ r.jsx("button", { type: "button", onClick: Ze, disabled: !A || _ !== null, children: "Compare" })
      ] }) : null,
      f ? /* @__PURE__ */ r.jsx(FS, { changes: f }) : null
    ] }) : null
  ] });
}
function ej({ data: s, actions: l, filter: d = "" }) {
  if (s === void 0) return /* @__PURE__ */ r.jsx("p", { className: "hypo-empty", children: "Loading handoffs…" });
  if (s === null) return /* @__PURE__ */ r.jsx("p", { className: "hypo-empty", children: "Handoffs are unavailable." });
  const u = s.projects.filter((p) => !d || p.project_key.toLowerCase().includes(d.toLowerCase()) || (p.latest.goal ?? "").toLowerCase().includes(d.toLowerCase()));
  return u.length ? /* @__PURE__ */ r.jsx("ul", { className: "hw-list", "aria-label": "Projects with handoffs", children: u.map((p) => /* @__PURE__ */ r.jsx(WS, { project: p, actions: l }, `${p.instance_id}:${p.project_key}`)) }) : /* @__PURE__ */ r.jsx("p", { className: "hypo-empty", children: s.projects.length ? "No project matches." : "No handoffs yet. An instance sends them with mneme evac push." });
}
const nj = 512 * 1024, mr = /* @__PURE__ */ new WeakMap();
function iC(s, l = {}) {
  var y;
  (y = mr.get(s)) == null || y.unmount();
  const d = s.shadowRoot ?? s.attachShadow({ mode: "open" }), u = document.createElement("style");
  u.textContent = (_t + `
` + Mt).replace(/:root\b/g, ":host") + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif;overflow-wrap:anywhere}`;
  const p = document.createElement("div");
  d.replaceChildren(u, p);
  const m = Dt.createRoot(p);
  let A = !0, v = "UTC";
  if (l.timeZone)
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: l.timeZone }), v = l.timeZone;
    } catch {
    }
  const f = l.actions && typeof l.actions.read == "function" && typeof l.actions.compare == "function" ? l.actions : void 0, b = (_) => m.render(
    /* @__PURE__ */ r.jsx(Ot.Provider, { value: v, children: /* @__PURE__ */ r.jsx(ej, { data: _, actions: f }) })
  );
  b();
  const x = {
    update(_) {
      if (!A) return !1;
      if (_ === void 0)
        return b(), !1;
      let O = null;
      try {
        const $ = JSON.stringify(_);
        typeof $ == "string" && $.length <= nj && (O = PS(JSON.parse($)));
      } catch {
        O = null;
      }
      return b(O), O !== null;
    },
    unmount() {
      A && (A = !1, m.unmount(), d.replaceChildren(), mr.get(s) === x && mr.delete(s));
    }
  };
  return mr.set(s, x), x;
}
const Og = "ragbaz.fleet.attention/1", aj = Object.freeze(["action-required", "degraded", "info"]), tj = Object.freeze({
  "action-required": "Action required",
  degraded: "Degraded",
  info: "Informational"
}), ij = 200, Ca = {
  id: 80,
  kind: 48,
  title: 200,
  why: 400,
  consequence: 400,
  action: 300,
  source: 512,
  owner: 160,
  change_set: 160
}, Xn = (s, l) => typeof s == "string" && s.trim() ? s.trim().slice(0, l) : null, Au = (s) => {
  if (typeof s != "string") return null;
  const l = Date.parse(s);
  return Number.isFinite(l) ? new Date(l).toISOString() : null;
}, sj = (s) => {
  const l = Xn(s, Ca.source);
  if (!l) return null;
  try {
    const d = new URL(l);
    return d.protocol === "https:" || d.protocol === "http:" ? d.href : null;
  } catch {
    return l;
  }
};
function oj(s) {
  if (!s || typeof s != "object") return null;
  const l = aj.includes(s.severity) ? s.severity : null, d = Xn(s.title, Ca.title);
  return !l || !d ? null : {
    id: Xn(s.id, Ca.id) || `${l}:${d.toLowerCase()}`,
    severity: l,
    kind: Xn(s.kind, Ca.kind) || "other",
    title: d,
    why: Xn(s.why, Ca.why),
    consequence: Xn(s.consequence, Ca.consequence),
    action: Xn(s.action, Ca.action),
    source: sj(s.source),
    owner: Xn(s.owner, Ca.owner),
    observed_at: Au(s.observed_at),
    first_seen: Au(s.first_seen),
    change_set: Xn(s.change_set, Ca.change_set)
  };
}
function rj(s) {
  if (!s || typeof s != "object") return null;
  const l = Xn(s.id, 32);
  return l ? {
    id: l,
    availability: s.availability === "available" ? "available" : "unavailable",
    checked: Number.isSafeInteger(s.checked) && s.checked >= 0 ? s.checked : null,
    reason: Xn(s.reason, 160)
  } : null;
}
function lj(s) {
  if (!s || typeof s != "object" || s.schema !== Og) return null;
  const l = Au(s.observed_at);
  if (!l) return null;
  const d = Array.isArray(s.items) ? s.items.slice(0, ij).map(oj).filter(Boolean) : [], u = Array.isArray(s.sources) ? s.sources.slice(0, 8).map(rj).filter(Boolean) : [], p = s.complete === !0 && u.length > 0 && u.every((m) => m.availability === "available");
  return { schema: Og, observed_at: l, complete: p, items: d, sources: u };
}
function cj(s) {
  const l = { actionRequired: 0, degraded: 0, info: 0, total: 0 };
  for (const d of (s == null ? void 0 : s.items) || [])
    d.severity === "action-required" ? l.actionRequired += 1 : d.severity === "degraded" ? l.degraded += 1 : l.info += 1, l.total += 1;
  return l;
}
function uj(s) {
  return !!(s && s.complete && s.items.length === 0);
}
const dj = {
  "action-required": "danger",
  degraded: "warn",
  info: "info"
};
function kr({ severity: s, count: l }) {
  return /* @__PURE__ */ r.jsxs("span", { className: `pill pill-${dj[s]}`, children: [
    /* @__PURE__ */ r.jsx("span", { "aria-hidden": "true", children: s === "action-required" ? "▲" : s === "degraded" ? "●" : "·" }),
    " ",
    tj[s],
    l === void 0 ? "" : ` ${l}`
  ] });
}
const Ru = (s) => {
  const l = s ? Date.parse(s) / 1e3 : NaN;
  return Number.isFinite(l) ? l : null;
};
function hj({ item: s }) {
  const l = Ru(s.observed_at), d = Ru(s.first_seen), u = s.source ? /^https?:\/\//.test(s.source) : !1;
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
  const d = cj(s), u = Ru(s == null ? void 0 : s.observed_at), p = ((s == null ? void 0 : s.sources) || []).filter((m) => m.availability !== "available");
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
    s && p.length ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
      "Not checked: ",
      p.map((m) => `${m.id}${m.reason ? ` (${m.reason.replaceAll("_", " ")})` : ""}`).join(", "),
      "."
    ] }) : null,
    s ? uj(s) ? /* @__PURE__ */ r.jsx("p", { className: "all-clear", children: "Nothing needs you right now." }) : s.items.length === 0 ? /* @__PURE__ */ r.jsx("p", { className: "muted", children: "No items were reported, but the feed is incomplete." }) : /* @__PURE__ */ r.jsx("ul", { className: "attention-list", children: s.items.map((m) => /* @__PURE__ */ r.jsx(hj, { item: m }, m.id)) }) : null
  ] });
}
const pj = 512 * 1024, vr = /* @__PURE__ */ new WeakMap();
function sC(s, l = {}) {
  var y;
  (y = vr.get(s)) == null || y.unmount();
  const d = s.shadowRoot ?? s.attachShadow({ mode: "open" }), u = document.createElement("style");
  u.textContent = (_t + `
` + Mt).replace(/:root\b/g, ":host") + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif;overflow-wrap:anywhere}`;
  const p = document.createElement("div");
  d.replaceChildren(u, p);
  const m = Dt.createRoot(p);
  let A = !0, v = "UTC";
  if (l.timeZone)
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: l.timeZone }), v = l.timeZone;
    } catch {
    }
  const f = l.heading || "Attention inbox", b = (_) => m.render(
    /* @__PURE__ */ r.jsx(Ot.Provider, { value: v, children: /* @__PURE__ */ r.jsx(fj, { data: _, heading: f }) })
  );
  b();
  const x = {
    update(_) {
      if (!A) return !1;
      let O = null;
      try {
        const $ = JSON.stringify(_);
        typeof $ == "string" && new TextEncoder().encode($).length <= pj && (O = lj(JSON.parse($)));
      } catch {
        O = null;
      }
      return b(O), O !== null;
    },
    unmount() {
      A && (A = !1, m.unmount(), d.replaceChildren(), vr.get(s) === x && vr.delete(s));
    }
  };
  return vr.set(s, x), x;
}
const gj = '.aspect-shell{--bg:#f4f5f8;--surface:#fff;--surface-2:#eef0f5;--sunken:#e7e9f0;--fg:#1a1c23;--fg-dim:#565b6b;--fg-faint:#8a90a2;--line:#d9dce5;--line-strong:#c2c6d4;--accent:#5b4bd6;--accent-dim:#ded9fa;--accent-fg:#fff;--good:#1f9254;--good-bg:#dcf2e5;--run:#2563c9;--run-bg:#dbe8fb;--warn:#b5720a;--warn-bg:#faeccd;--crit:#c0352f;--crit-bg:#fadedb;--mute:#6b7180;--mute-bg:#e4e6ee;--sec:#8338a8;--sec-bg:#f0ddf7;--radius:10px;--radius-sm:7px;--mono:"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,monospace;--head:"Space Grotesk","Inter",system-ui,sans-serif;--shadow:0 1px 2px rgba(20,22,35,.06),0 8px 24px rgba(20,22,35,.08);display:flex;flex-direction:column;height:var(--shell-height,100dvh);background:var(--bg);color:var(--fg);font-size:14px;line-height:1.45}@media(prefers-color-scheme:dark){.aspect-shell:not([data-theme=light]){--bg:#0e0f15;--surface:#171923;--surface-2:#1e212d;--sunken:#12141c;--fg:#eceef5;--fg-dim:#a4a9bb;--fg-faint:#6e7489;--line:#2a2e3c;--line-strong:#3a3f52;--accent:#8f82f2;--accent-dim:#2a2556;--accent-fg:#0e0f15;--good:#4cc585;--good-bg:#15321f;--run:#6aa1f5;--run-bg:#132542;--warn:#e0a53f;--warn-bg:#3a2b0e;--crit:#ef6b63;--crit-bg:#3a1512;--mute:#8a90a2;--mute-bg:#242734;--sec:#c98fe4;--sec-bg:#2d1639;--shadow:0 1px 2px rgba(0,0,0,.4),0 10px 30px rgba(0,0,0,.45);color-scheme:dark}}.aspect-shell>.bar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:10px 16px;background:var(--surface);border-bottom:1px solid var(--line)}.aspect-shell .brand{display:flex;align-items:center;gap:9px;font-family:var(--head);font-weight:600;font-size:16px;text-decoration:none;color:var(--fg)}.aspect-shell .logo{width:22px;height:22px;border-radius:6px;background:conic-gradient(from 210deg,var(--accent),#b5a6ff 55%,var(--accent));box-shadow:inset 0 0 0 1px #ffffff40}.aspect-shell .bar-spacer{flex:1}.aspect-shell .bar .hint{font-size:12px;color:var(--fg-faint)}.aspect-shell>.body{flex:1;display:flex;min-height:0}.aspect-shell .rail{width:188px;flex:0 0 188px;background:var(--surface);border-right:1px solid var(--line);padding:12px 10px;display:flex;flex-direction:column;gap:2px;overflow-y:auto}.aspect-shell .rail-h{font-size:10.5px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--fg-faint);padding:8px 10px 5px}.aspect-shell .aspect-btn{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:transparent;border:1px solid transparent;border-radius:var(--radius-sm);padding:8px 10px;color:var(--fg-dim);font-weight:500}.aspect-shell .aspect-btn:hover{background:var(--surface-2);color:var(--fg)}.aspect-shell .aspect-btn[aria-current=true]{background:var(--accent-dim);color:var(--accent);font-weight:600}.aspect-shell .aspect-btn .ico{width:17px;text-align:center;flex:0 0 17px;opacity:.9}.aspect-shell .rail-foot{margin-top:auto;padding:10px;border-top:1px solid var(--line);font-size:11px;color:var(--fg-faint);line-height:1.5}.aspect-shell .aspect-stage{flex:1;min-width:0;display:flex;min-height:0;overflow:hidden}.aspect-shell .pane{container-type:inline-size;min-width:0;display:flex;flex-direction:column;overflow:hidden;border-right:1px solid var(--line)}.aspect-shell .aspect-stage[style*=column] .pane{border-right:0;border-bottom:1px solid var(--line)}.aspect-shell .pane:last-child{border-right:0;border-bottom:0}.aspect-shell .pane:focus-within .pane-head{box-shadow:inset 0 2px 0 var(--accent)}.aspect-shell .pane-head{display:flex;align-items:center;gap:10px;padding:9px 14px;border-bottom:1px solid var(--line);background:var(--surface)}.aspect-shell .pane-head .ico{opacity:.9}.aspect-shell .pane-head .pane-actions{margin-left:auto;display:flex;gap:4px;align-items:center;flex:none}.aspect-shell .pane-title{flex:1 1 auto;min-width:6.5rem;max-width:none;width:auto;border:1px solid transparent;background:transparent;font-family:var(--head);font-weight:600;font-size:14.5px;padding:4px 6px;color:var(--fg);cursor:pointer}.aspect-shell .pane-title:hover,.aspect-shell .pane-title:focus-visible{border-color:var(--line);background:var(--surface-2)}.aspect-shell .pane-actions .iconbtn{min-width:28px;padding:5px 7px;color:var(--fg-dim)}@container (max-width: 340px){.aspect-shell .pane-actions input[type=range]{display:none}.aspect-shell .pane-head{gap:6px;padding:8px 10px}}.aspect-shell .pane-body{flex:1;overflow:auto;padding:14px 16px}.aspect-shell select,.aspect-shell .iconbtn,.aspect-shell button.ctl{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:6px 9px;color:var(--fg);font-size:12.5px}.aspect-shell select{max-width:14rem}.aspect-shell button.ctl,.aspect-shell .iconbtn,.aspect-shell select{min-height:30px;height:auto;line-height:1.2}.aspect-shell .iconbtn{min-width:30px;display:inline-flex;align-items:center;justify-content:center}@media(pointer:coarse){.aspect-shell button.ctl,.aspect-shell .iconbtn,.aspect-shell select{min-height:44px;min-width:44px}}.aspect-shell .iconbtn{line-height:1;padding:6px 9px}.aspect-shell .iconbtn:hover,.aspect-shell button.ctl:hover{background:var(--surface-2);border-color:var(--line-strong)}.aspect-shell input[type=range]{width:5rem}.aspect-shell .live{display:flex;flex-direction:column;gap:12px}.aspect-shell .live-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:12.5px;color:var(--fg-dim)}.aspect-shell .live-bar .bar-spacer{flex:1}.aspect-shell .live-instance{display:flex;align-items:center;gap:6px;font-weight:500}.aspect-shell .live-open{font-size:12.5px}.aspect-shell .notice{border:1px solid var(--line);border-left:3px solid var(--mute);background:var(--surface);border-radius:var(--radius-sm);padding:10px 12px;display:grid;gap:4px}.aspect-shell .notice strong{font-family:var(--head);font-weight:600;font-size:14px}.aspect-shell .notice p{margin:0;color:var(--fg-dim);font-size:12.5px;line-height:1.5}.aspect-shell .notice .notice-at{color:var(--fg-faint);font-size:11.5px}.aspect-shell .notice[data-tone=warn]{border-left-color:var(--warn);background:color-mix(in srgb,var(--warn-bg) 45%,var(--surface))}.aspect-shell .notice[data-tone=crit]{border-left-color:var(--crit);background:color-mix(in srgb,var(--crit-bg) 45%,var(--surface))}.aspect-shell .notice-loading{color:var(--fg-faint);font-size:12.5px}.aspect-shell>details{background:var(--surface);border-bottom:1px solid var(--line);padding:0 16px}.aspect-shell>details summary{cursor:pointer;padding:8px 0;font-size:12.5px;color:var(--fg-dim)}.aspect-shell .aspect-tools{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem;padding-bottom:10px}.aspect-shell>details p{font-size:12px;color:var(--fg-faint);margin:0 0 10px}.aspect-shell .pane-body h1,.aspect-shell .pane-body h2,.aspect-shell .pane-body h3{font-family:var(--head);font-weight:600;letter-spacing:-.01em}.aspect-shell .pane-body .hint{font-size:12px;color:var(--fg-faint)}.aspect-shell .pane-body table{width:100%;border-collapse:collapse;font-size:13px}.aspect-shell .pane-body th{text-align:left;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--fg-faint);padding:6px 10px;border-bottom:1px solid var(--line)}.aspect-shell .pane-body td{padding:8px 10px;border-bottom:1px solid var(--line)}.aspect-shell .pane-body tr[data-standing=proven] td:nth-child(2){color:var(--good)}.aspect-shell .pane-body .stale-notice{color:var(--warn)}.aspect-shell .pane-body a{color:var(--accent)}@media(max-width:760px){.aspect-shell>.body{flex-direction:column}.aspect-shell .rail{width:100%;flex:none;flex-direction:row;overflow-x:auto;border-right:0;border-bottom:1px solid var(--line);padding:8px;gap:4px}.aspect-shell .rail-h,.aspect-shell .rail-foot{display:none}.aspect-shell .aspect-btn{width:auto;white-space:nowrap}}', mj = ".lineage{margin-block:1rem;overflow-wrap:anywhere;min-width:0}.lineage summary{cursor:pointer;font-weight:600}.lineage-controls{display:flex;flex-wrap:wrap;align-items:center;gap:.75rem}.lineage-controls>*,.lineage select{max-width:100%}.lineage-scroll{overflow:auto;margin-block:.75rem;border:1px solid var(--line);background:var(--bg)}.lineage .lineage-node{position:absolute;width:200px;height:64px;padding:4px;color:var(--ink);background:var(--surface);border:2px solid var(--line);border-radius:8px}.lineage-node code{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.lineage .lineage-node[data-standing]{border-color:var(--priority-p1);background:color-mix(in srgb,#d9b44a 18%,var(--surface))}.lineage .lineage-node[data-standing=Covered]{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 15%,var(--surface))}.lineage-node[aria-pressed=true]{outline:3px solid var(--ink)}.lineage-node[data-dim=true]:not(:focus,:hover){opacity:.42}.lineage dl>div{display:grid;grid-template-columns:minmax(7rem,24%) 1fr;border-bottom:1px solid var(--line);padding-block:.25rem}.lineage dd{margin:0;font-family:monospace}";
function zs(s, l, d, u, p, m) {
  return { id: s, titleKey: l, icon: d, route: u, requires: p, Component: K.lazy(m) };
}
const Cs = (s) => async () => {
  const { Live: l } = await Promise.resolve().then(() => Wz);
  return { default: ({ source: d }) => /* @__PURE__ */ r.jsx(l, { source: d, view: s }) };
}, vj = [
  zs("oversight", "Oversight", "⚖️", "/instances/:id?view=oversight", "view", Cs("oversight")),
  zs("frog", "Frog board", "📋", "/instances/:id?view=frog-kanban", "view", Cs("frog-kanban")),
  zs("spine", "Change sets", "▤", "/instances/:id?view=change-sets", "view", Cs("change-sets")),
  zs("evidence", "Evidence", "◆", "/evidence", "view", Cs("evidence")),
  zs("lineage", "Lineage", "🧬", "/lineage", "view", Cs("provenance"))
], yj = [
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
yj.map((s) => s.id);
function bj(s, l) {
  return lm(l).length ? s.filter((d) => d.requires === "view") : [];
}
function lm(s) {
  return Array.isArray(s) ? s.filter((l) => (l == null ? void 0 : l.type) === "rebekah" && // Dash ids are UUIDs (checked in instances()); an unpaired local gateway
  // names itself with any short safe token (D2: no Dash pairing required).
  typeof l.id == "string" && /^[A-Za-z0-9_-]{1,64}$/.test(l.id) && typeof l.name == "string") : [];
}
function kj(s) {
  const l = /* @__PURE__ */ new Map();
  for (const d of s) {
    const u = typeof d.host == "string" ? d.host : "";
    l.set(u, [...l.get(u) ?? [], d]);
  }
  return [...l].map(([d, u]) => ({ host: d, instances: u }));
}
const xj = 3e5, wj = 3e4, Sj = {
  oversight: "rebekah.oversight.v1",
  "frog-kanban": "rebekah.frog-kanban.v1",
  evidence: "rebekah.evidence.v1",
  provenance: "rebekah.provenance.v1",
  "change-sets": "rebekah.change-set-list.v1"
};
function jj(s, l, d) {
  if (!s || s.view !== l) return { kind: "gap", reason: "unavailable" };
  const u = s.data, p = l === "provenance" ? u == null ? void 0 : u.edges : u == null ? void 0 : u.items;
  if ((u == null ? void 0 : u.schema) !== Sj[l] || typeof u.stale != "boolean" || !Array.isArray(p))
    return { kind: "gap", reason: "malformed" };
  const m = typeof u.observedAt == "string" ? u.observedAt : "", A = (f) => ({ kind: "gap", reason: f, ...m ? { observedAt: m } : {} });
  if (l === "frog-kanban" && u.status === "disabled") return A("not-configured");
  if (l === "frog-kanban" && u.status === "unavailable") return A("source-down");
  if (u.stale) return A("stale");
  const v = d - Date.parse(m);
  if (Number.isNaN(v)) return { kind: "gap", reason: "malformed" };
  if (v < 0) return A("future");
  if (v > xj) return A("old");
  if (l === "frog-kanban") {
    const f = u, b = d - Date.parse(f.sourceObservedAt ?? "");
    if (f.readOnly !== !0 || f.status !== "ready") return A("incomplete");
    if (!(b >= 0 && b <= wj)) return A("old");
  }
  if (l === "oversight") {
    const f = u;
    if (f.enabled !== !0) return { kind: "ephor-off", observedAt: m };
    if (f.count !== f.items.length) return A("incomplete");
  }
  return { kind: "ok", data: s.data, observedAt: m };
}
const cm = ["phone", "tablet", "laptop", "desktop"];
function Ug(s) {
  return s < 640 ? "phone" : s < 1024 ? "tablet" : s < 1536 ? "laptop" : "desktop";
}
const um = [1, 5, 15, 30, 60], zj = { axis: "row", panes: [{ id: "home", size: 5 }] };
function Cj(s, l) {
  var A;
  function d(v) {
    const f = Array.isArray(v == null ? void 0 : v.panes) ? v.panes.slice(0, 4).filter((b, x, y) => l.includes(b == null ? void 0 : b.id) && y.findIndex((_) => (_ == null ? void 0 : _.id) === b.id) === x).map(({ id: b, size: x }) => ({ id: b, size: Number.isInteger(x) && x >= 1 && x <= 10 ? x : 5 })) : [];
    return f.length ? { axis: (v == null ? void 0 : v.axis) === "column" ? "column" : "row", panes: f } : l.includes("home") || !l.length ? zj : { axis: "row", panes: [{ id: l[0], size: 5 }] };
  }
  let u = {};
  try {
    u = JSON.parse(s || "{}") ?? {};
  } catch {
  }
  const p = [];
  if (Array.isArray(u.saved)) for (const v of u.saved.slice(0, 24)) {
    const f = v == null ? void 0 : v.name;
    typeof f == "string" && f.trim() && f.length <= 40 && !p.some((b) => b.name === f) && p.push({ name: f, layout: d(v.layout) });
  }
  const m = {};
  for (const v of cm) {
    const f = (A = u.defaults) == null ? void 0 : A[v];
    p.some((b) => b.name === f) && (m[v] = f);
  }
  return { current: d(u.current), saved: p, defaults: m, idle: um.find((v) => v === u.idle) ?? 15 };
}
function Bg(s, l, d) {
  var u;
  return l === d ? s.current : ((u = s.saved.find((p) => p.name === s.defaults[d])) == null ? void 0 : u.layout) ?? s.current;
}
function Aj(s, l) {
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
        const p = u + l.delta;
        d[p] && ([d[u], d[p]] = [d[p], d[u]]);
        break;
      }
    }
  }
  return { ...s, panes: d };
}
function Rj(s, l, d, u) {
  return l >= s ? null : u ? l + d : s;
}
function Nj(s, l) {
  K.useEffect(() => {
    const d = s * 6e4;
    let u = Date.now() + d, p;
    function m(v) {
      const f = Date.now(), b = Rj(u, f, d, !!v && v.type !== "visibilitychange" && v.type !== "pageshow");
      if (clearTimeout(p), b === null) {
        l();
        return;
      }
      u = b, p = window.setTimeout(m, u - f);
    }
    const A = ["keydown", "pointerdown", "pointermove", "wheel", "visibilitychange", "pageshow"];
    return A.forEach((v) => window.addEventListener(v, m, !0)), m(), () => {
      clearTimeout(p), A.forEach((v) => window.removeEventListener(v, m, !0));
    };
  }, [s, l]);
}
function Tj({ aspects: s, context: l, storageKey: d, lock: u, home: p }) {
  const m = K.useRef([]), A = K.useRef(Ug(innerWidth)), [v, f] = K.useState(""), [b, x] = K.useState(!1), [y, _] = K.useState(() => {
    let M = null;
    try {
      M = localStorage.getItem(d);
    } catch {
    }
    const L = Cj(M, s.map((V) => V.id));
    return { ...L, current: Bg(L, null, A.current) };
  }), { current: O, saved: $, defaults: ie, idle: I } = y, je = (M) => _((L) => ({ ...L, ...M })), ye = (M) => je({ current: Aj(O, M) });
  Nj(I, u), K.useEffect(() => {
    try {
      localStorage.setItem(d, JSON.stringify(y));
    } catch {
      x(!0);
    }
  }, [y, d]), K.useEffect(() => {
    function M() {
      const L = A.current, V = Ug(innerWidth);
      L !== V && (A.current = V, _((pe) => ({ ...pe, current: Bg(pe, L, V) })));
    }
    return window.addEventListener("resize", M), () => window.removeEventListener("resize", M);
  }, []), K.useEffect(() => {
    function M(L) {
      var de, Ye, cn, kn;
      if (L.metaKey || L.ctrlKey || L.isComposing || (L.shiftKey && !L.altKey && L.code === "KeyL" && !(L.target instanceof Element && L.target.closest("input,textarea,[contenteditable]")) && (L.preventDefault(), u()), !L.altKey || L.shiftKey || !["Comma", "Period"].includes(L.code))) return;
      L.preventDefault();
      const V = Number(((cn = (Ye = (de = L.target) == null ? void 0 : de.closest) == null ? void 0 : Ye.call(de, "[data-pane]")) == null ? void 0 : cn.getAttribute("data-pane")) ?? 0), pe = O.panes.length;
      (kn = m.current[(V + (L.code === "Comma" ? -1 : 1) + pe) % pe]) == null || kn.focus();
    }
    return window.addEventListener("keydown", M, !0), () => window.removeEventListener("keydown", M, !0);
  }, [O, u]);
  const Me = s.find((M) => !O.panes.some((L) => L.id === M.id)), Ze = $.map((M) => /* @__PURE__ */ r.jsx("option", { children: M.name }, M.name)), se = v.trim(), Ne = (M) => {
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
      p,
      /* @__PURE__ */ r.jsx("button", { className: "ctl", disabled: !Me || O.panes.length === 4, onClick: () => Me && ye({ type: "add", id: Me.id }), children: "+ Pane" }),
      /* @__PURE__ */ r.jsx("button", { className: "ctl", onClick: () => ye({ type: "axis" }), children: O.axis === "row" ? "Stack vertically" : "Arrange horizontally" }),
      /* @__PURE__ */ r.jsxs("select", { "aria-label": "Load layout", value: "", onChange: (M) => {
        const L = $.find((V) => V.name === M.target.value);
        L && (je({ current: L.layout }), f(L.name));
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
        /* @__PURE__ */ r.jsx("input", { "aria-label": "Layout name", placeholder: "Layout name", maxLength: 40, value: v, onChange: (M) => f(M.target.value) }),
        /* @__PURE__ */ r.jsx(
          "button",
          {
            className: "ctl",
            disabled: !se || $.length >= 24 && !$.some((M) => M.name === se),
            onClick: () => je({ saved: [...$.filter((M) => M.name !== se), { name: se, layout: O }] }),
            children: $.some((M) => M.name === se) ? "Replace layout" : "Save layout"
          }
        ),
        cm.map((M) => /* @__PURE__ */ r.jsxs("label", { children: [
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
          /* @__PURE__ */ r.jsx("select", { value: I, onChange: (M) => je({ idle: Number(M.target.value) }), children: um.map((M) => /* @__PURE__ */ r.jsxs("option", { value: M, children: [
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
            onClick: () => Ne(M.id),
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
                className: "pane-title",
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
              /* @__PURE__ */ r.jsx("button", { className: "iconbtn", "aria-label": "Move earlier", title: "Move earlier", disabled: !V, onClick: () => ye({ type: "move", index: V, delta: -1 }), children: O.axis === "row" ? "←" : "↑" }),
              /* @__PURE__ */ r.jsx("button", { className: "iconbtn", "aria-label": "Move later", title: "Move later", disabled: V === O.panes.length - 1, onClick: () => ye({ type: "move", index: V, delta: 1 }), children: O.axis === "row" ? "→" : "↓" }),
              /* @__PURE__ */ r.jsx("button", { className: "iconbtn", "aria-label": "Close pane", title: "Close pane", onClick: () => ye({ type: "remove", index: V }), children: "×" })
            ] })
          ] }),
          /* @__PURE__ */ r.jsx("div", { className: "pane-body", children: /* @__PURE__ */ r.jsx(K.Suspense, { fallback: /* @__PURE__ */ r.jsx("p", { role: "status", children: "Loading…" }), children: /* @__PURE__ */ r.jsx(pe.Component, { ...l }) }) })
        ] }, M) : null;
      }) })
    ] })
  ] });
}
const Ej = /* @__PURE__ */ new Set(["proven", "incomplete"]), Dj = (s) => typeof s == "string" && /^[A-Za-z0-9][A-Za-z0-9._/-]{0,119}$/.test(s), bu = (s) => Number.isSafeInteger(s) && s >= 0 && s <= 1e8, _j = (s) => typeof s == "boolean";
function Mj(s) {
  return !s || typeof s != "object" || Array.isArray(s) || !Dj(s.id) || !Ej.has(s.standing) || !bu(s.required) || !bu(s.current) || !bu(s.descendants) || !_j(s.complete_evidence) || s.standing === "proven" && !(s.complete_evidence && s.required > 0 && s.current >= s.required) ? !1 : Object.keys(s).every((l) => ["id", "standing", "required", "current", "descendants", "complete_evidence"].includes(l));
}
function Oj(s) {
  return !!s && typeof s == "object" && Array.isArray(s.items) && s.items.length <= 200;
}
function Uj(s) {
  const l = /* @__PURE__ */ new Set(), d = [];
  let u = 0;
  for (const p of Array.isArray(s == null ? void 0 : s.items) ? s.items : []) {
    if (d.length >= 200) break;
    if (!Mj(p) || l.has(p.id)) {
      u++;
      continue;
    }
    l.add(p.id), d.push({
      id: p.id,
      standing: p.standing,
      required: p.required,
      current: p.current,
      descendants: p.descendants,
      complete_evidence: p.complete_evidence
    });
  }
  return { count: d.length, rejected: u, items: d };
}
const xr = (s, l) => typeof s == "string" && s.length > 0 && s.length <= l, Bj = (s, l) => s === null || xr(s, l), Lj = { target: 100, source: 500, build_command: 500, install_path: 300, note: 500 }, qj = /^[0-9a-f]{64}$/, Hj = /^[0-9a-f]{40}$/;
function Yj(s, l) {
  var d;
  if (!s || s.source !== "rebekah-gateway" || s.read_only !== !0 || !["ready", "disabled", "unavailable"].includes(s.status) || !Array.isArray(s.items)) return !1;
  if (s.status !== "ready") return s.items.length === 0;
  if (s.items.length > 500) return !1;
  for (const u of s.items) {
    if (!u || !xr(u.tool, 64) || !xr(u.version, 64) || !qj.test(u.sha256) || !xr(u.snapshot_id, 200) || l(u.published_at) === null || u.bytes !== null && !(Number.isSafeInteger(u.bytes) && u.bytes >= 0)) return !1;
    for (const [p, m] of Object.entries(Lj)) if (!Bj(u[p], m)) return !1;
    if (u.source_commit !== null && !(Hj.test(u.source_commit) && ((d = u.source) != null && d.endsWith(`@${u.source_commit}`)))) return !1;
  }
  return !0;
}
function Qj(s) {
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
const Kj = /* @__PURE__ */ new Set(["promotes", "derived_from"]), Lg = (s) => typeof s == "string" && s.length > 0 && s.length <= 200 && !s.includes("://") && !/[\s@]/.test(s), Gj = (s) => s === null || typeof s == "string" && /^[0-9a-f]{1,128}$/.test(s);
function Vj(s) {
  return (s == null ? void 0 : s.schema) === "provenance.edge.v1" && Kj.has(s.kind) && Lg(s.from) && Lg(s.to) && s.from !== s.to && Gj(s.subject ?? null) && typeof s.frog == "boolean" && // A promotes edge is the one anchored to a Frog observation; derived_from
  // carries neither flag. Reject a mislabelled edge rather than show it.
  (s.kind === "promotes" ? s.frog === !0 : s.frog === !1 && (s.subject ?? null) === null);
}
function Zj(s) {
  return Array.isArray(s == null ? void 0 : s.edges) && s.edges.length <= 500;
}
function $j(s) {
  const l = [], d = /* @__PURE__ */ new Set();
  for (const u of Array.isArray(s == null ? void 0 : s.edges) ? s.edges.slice(0, 500) : []) {
    if (!Vj(u)) continue;
    const p = `${u.kind}\0${u.from}\0${u.to}`;
    d.has(p) || (d.add(p), l.push({ kind: u.kind, from: u.from, to: u.to, subject: u.subject ?? null, frog: u.frog }));
  }
  return {
    count: Number.isInteger(s == null ? void 0 : s.count) ? s.count : l.length,
    rejected: (Array.isArray(s == null ? void 0 : s.edges) ? Math.min(s.edges.length, 500) : 0) - l.length,
    edges: l
  };
}
new TextEncoder();
new TextDecoder();
const ve = (s, l = 200) => typeof s == "string" ? s.slice(0, l) : s == null ? null : String(s).slice(0, l), Ai = (s) => Number.isFinite(s) ? s : null, yr = (s, l = 20) => Array.isArray(s) ? s.slice(0, l).map((d) => ve(d, 120)) : [], Pj = /* @__PURE__ */ new Set(["absent", "disabled", "external", "enabled"]), Xj = /^(bridge|mcp:[a-z][a-z0-9-]{0,31})$/;
function Ij(s, l) {
  var p, m, A, v;
  const d = { schema: ve(l == null ? void 0 : l.schema, 80), observedAt: ve(l == null ? void 0 : l.observed_at, 40), stale: !!(l != null && l.stale) };
  if (s === "daily-agenda") return { ...d, ...im(l) };
  if (s === "frog-kanban") return { ...d, ...nm(l) };
  if (s === "binaries") return { ...d, ...Qj(l) };
  if (s === "evidence") return { ...d, ...Uj(l) };
  if (s === "provenance") return { ...d, ...$j(l) };
  if (s === "system")
    return {
      ...d,
      auth: yr(l == null ? void 0 : l.auth, 5),
      backends: Object.keys(l != null && l.backends && typeof l.backends == "object" ? l.backends : {}).slice(0, 20).map((f) => ve(f, 40)),
      ephor: !!((p = l == null ? void 0 : l.ephor) != null && p.exposed),
      // Ephor is opt-in on the instance: absent, disabled, external or
      // enabled. An older gateway sends no state.
      ephorState: Pj.has((m = l == null ? void 0 : l.ephor) == null ? void 0 : m.state) ? l.ephor.state : null,
      ...(l == null ? void 0 : l.runtime) !== void 0 ? { runtime: zu(l.runtime, Yn) } : {},
      ...(l == null ? void 0 : l.preservation) !== void 0 ? { preservation: Cu(l.preservation, Yn) } : {}
    };
  const u = Array.isArray(l == null ? void 0 : l.items) ? l.items.slice(0, 200) : [];
  return s === "oversight" ? {
    ...d,
    count: Ai(l == null ? void 0 : l.count) ?? u.length,
    // False when the instance runs without Ephor: nothing can be held.
    // An older gateway omits it, and always had Ephor.
    enabled: (l == null ? void 0 : l.enabled) !== !1,
    decisions: { oversight: !!((A = l == null ? void 0 : l.decisions) != null && A.oversight), review: !!((v = l == null ? void 0 : l.decisions) != null && v.review) },
    items: u.slice(0, 100).map((f) => ({
      requestId: ve(f == null ? void 0 : f.request_id, 80),
      status: ve(f == null ? void 0 : f.status, 40),
      agentClass: ve(f == null ? void 0 : f.agent_class, 80),
      action: ve(f == null ? void 0 : f.action),
      arguments: yr(f == null ? void 0 : f.arguments, 10),
      riskLevel: ve(f == null ? void 0 : f.risk_level, 40),
      riskFlags: yr(f == null ? void 0 : f.risk_flags, 10),
      deadline: ve(f == null ? void 0 : f.deadline, 40),
      entryId: ve(f == null ? void 0 : f.entry_id, 80),
      // The chain the hold sits on: which session raised it, the hash of the
      // entry that recorded it, and whether that entry still verifies.
      // An older gateway omits all three; its validity is unknown.
      sessionId: ve(f == null ? void 0 : f.session_id, 80),
      entryHash: typeof (f == null ? void 0 : f.entry_hash) == "string" && /^[0-9a-f]{64}$/i.test(f.entry_hash) ? f.entry_hash : null,
      chainValid: typeof (f == null ? void 0 : f.chain_valid) == "boolean" ? f.chain_valid : null,
      // Which Ephor surface holds it: "bridge", or the MCP gate in front of
      // a service's tools ("mcp:weftmark"). Display only: the instance
      // routes each decision itself.
      source: Xj.test((f == null ? void 0 : f.source) ?? "") ? f.source : null
    }))
  } : s === "attention" ? {
    ...d,
    count: Ai(l == null ? void 0 : l.count) ?? u.length,
    items: u.map((f) => ({ id: ve(f == null ? void 0 : f.id, 120), kind: ve(f == null ? void 0 : f.kind, 40), title: ve(f == null ? void 0 : f.title), lane: ve(f == null ? void 0 : f.lane, 40), reason: ve(f == null ? void 0 : f.reason) }))
  } : s === "change-requests" ? {
    ...d,
    enabled: (l == null ? void 0 : l.enabled) !== !1,
    count: Ai(l == null ? void 0 : l.count) ?? u.length,
    items: u.map((f) => ({
      id: ve(f == null ? void 0 : f.id, 80),
      title: ve(f == null ? void 0 : f.title),
      state: ve(f == null ? void 0 : f.state, 40),
      sourceBranch: ve(f == null ? void 0 : f.source_branch, 80),
      targetBranch: ve(f == null ? void 0 : f.target_branch, 80),
      webUrl: ve(f == null ? void 0 : f.web_url, 200),
      author: ve(f == null ? void 0 : f.author, 80),
      draft: !!(f != null && f.draft),
      updatedAt: ve(f == null ? void 0 : f.updated_at, 40),
      repository: ve(f == null ? void 0 : f.repository, 120),
      provider: ve(f == null ? void 0 : f.provider, 40)
    }))
  } : {
    ...d,
    count: Ai(l == null ? void 0 : l.count) ?? u.length,
    items: u.map((f) => {
      var b, x;
      return {
        id: ve(f == null ? void 0 : f.id, 120),
        title: ve(f == null ? void 0 : f.title),
        lane: ve(f == null ? void 0 : f.lane, 40),
        state: ve(f == null ? void 0 : f.lifecycle_state, 40),
        readiness: ve(f == null ? void 0 : f.readiness, 40),
        evidence: { total: Ai((b = f == null ? void 0 : f.evidence) == null ? void 0 : b.total), current: Ai((x = f == null ? void 0 : f.evidence) == null ? void 0 : x.current) },
        attention: yr(f == null ? void 0 : f.attention, 10),
        // WeftMark's own task bindings; `frog` marks a task id that is a Frog slug.
        tasks: (Array.isArray(f == null ? void 0 : f.tasks) ? f.tasks : []).slice(0, 20).filter((y) => typeof (y == null ? void 0 : y.id) == "string" && y.id && y.id.length <= 200).map((y) => ({ id: y.id, frog: y.frog === !0, bindingState: ve(y.binding_state, 40) }))
      };
    })
  };
}
const qg = {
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
}, Jj = 300;
function Fj(s, l, d) {
  if (!qg[s]) return { ok: !1, error: "unknown_view" };
  if (!l || typeof l != "object" || Array.isArray(l)) return { ok: !1, error: "not_an_object" };
  if (l.schema !== qg[s]) return { ok: !1, error: "wrong_schema" };
  const u = Yn(l.observed_at);
  return u === null ? { ok: !1, error: "bad_observed_at" } : u > d + Jj ? { ok: !1, error: "observed_in_future" } : s !== "system" && s !== "provenance" && !Array.isArray(l.items) ? { ok: !1, error: "no_items" } : s === "daily-agenda" && !tm(l, Yn) ? { ok: !1, error: "invalid_agenda" } : s === "frog-kanban" && !em(l, Yn, d) ? { ok: !1, error: "invalid_frog" } : s === "binaries" && !Yj(l, Yn) ? { ok: !1, error: "invalid_binaries" } : s === "evidence" && !Oj(l) ? { ok: !1, error: "invalid_evidence" } : s === "provenance" && !Zj(l) ? { ok: !1, error: "invalid_provenance" } : { ok: !0, data: Ij(s, l), observedAt: u };
}
const br = /* @__PURE__ */ new WeakMap();
function Wj(s) {
  return {
    ...s,
    async read(l, d, u) {
      const p = await s.read(l, d, u);
      if (!p || p.view !== d) return null;
      const m = Fj(d, p.data, Math.floor(Date.now() / 1e3));
      return m.ok ? { view: d, data: m.data } : null;
    }
  };
}
function ez(s) {
  const l = s;
  return !!l && l.surface === "local" && typeof l.storageKey == "string" && /^[\w.:@-]{1,128}$/.test(l.storageKey) && Array.isArray(l.instances) && typeof l.read == "function" && typeof l.lock == "function";
}
function oC(s, l) {
  var O;
  (O = br.get(s)) == null || O.unmount();
  const d = s.shadowRoot ?? s.attachShadow({ mode: "open" }), u = document.createElement("style");
  u.textContent = [_t, Mt, gj, mj].join(`
`).replace(/:root\b/g, ":host") + `
:host{display:block;height:100%;color:var(--ink);background:transparent;font-family:system-ui,sans-serif;overflow-wrap:anywhere}
.shell-root{height:100%}`;
  const p = document.createElement("div");
  p.className = "shell-root", d.replaceChildren(u, p);
  const m = Dt.createRoot(p);
  let A = !0, v = "UTC";
  if (l.timeZone)
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: l.timeZone }), v = l.timeZone;
    } catch {
    }
  let f = "open", b = null;
  const x = () => {
    const $ = b, ie = $ ? bj(vj, $.instances) : [], I = $ ? f === "ending" ? /* @__PURE__ */ r.jsx("p", { role: "status", children: "Locked. Ending session…" }) : f === "failed" ? /* @__PURE__ */ r.jsxs("section", { className: "panel", children: [
      /* @__PURE__ */ r.jsx("p", { role: "alert", children: "Locked. Session sign-out unconfirmed." }),
      /* @__PURE__ */ r.jsx("button", { onClick: y, children: "Retry sign-out" })
    ] }) : f === "locked" ? /* @__PURE__ */ r.jsxs("section", { className: "panel", children: [
      /* @__PURE__ */ r.jsx("h1", { children: "Workspace locked" }),
      /* @__PURE__ */ r.jsx("p", { children: "Sign in to the console again to continue." })
    ] }) : ie.length ? /* @__PURE__ */ r.jsx(
      Tj,
      {
        aspects: ie,
        context: { source: $ },
        storageKey: "local.shell.v1." + $.storageKey,
        lock: y,
        home: /* @__PURE__ */ r.jsxs("a", { className: "brand", href: $.homeHref ?? "/", children: [
          /* @__PURE__ */ r.jsx("span", { className: "logo", "aria-hidden": "true" }),
          "Console"
        ] })
      }
    ) : /* @__PURE__ */ r.jsx("p", { children: "No instance on this host emits viewable evidence yet." }) : /* @__PURE__ */ r.jsx("p", { role: "status", children: "Console source not available." });
    m.render(/* @__PURE__ */ r.jsx(Ot.Provider, { value: v, children: I }));
  };
  async function y() {
    if (!(!A || !b || f === "ending")) {
      f = "ending", x();
      try {
        f = await b.lock() ? "locked" : "failed";
      } catch {
        f = "failed";
      }
      A && x();
    }
  }
  const _ = {
    update($) {
      return A ? (b = ez($) ? Wj($) : null, x(), b !== null) : !1;
    },
    unmount() {
      A && (A = !1, m.unmount(), d.replaceChildren(), br.get(s) === _ && br.delete(s));
    }
  };
  return br.set(s, _), _.update(l.source), _;
}
const rC = "ragbaz-operator-views.v1", dm = "مساحة العمل", hm = "الحساب", fm = "العنوان", pm = "الوكلاء", gm = "الأجهزة", mm = "متصل", vm = "مؤكد", ym = "إلغاء", bm = "الرئيسية", km = "المثيلات", xm = "عمليات التسليم", wm = "القضايا", Sm = "السجل", jm = "Pieces", zm = "الإعدادات", Cm = "الموظفون", Am = "الإشعارات", Rm = "مفعّل", Nm = "جارٍ التحقق", Tm = "لا يوجد", Em = "أُضيف", Dm = "البصمة", _m = "اللغة", Mm = "نشط", Om = "منتهي الصلاحية", Um = "ملغى", Bm = "يصل إلى", Lm = "تنتهي الصلاحية", qm = "الصلاحيات", Hm = "المدة", Ym = "اقترن", Qm = "ملغى", Km = "تنتهي صلاحيته", Gm = "منتهي الصلاحية", Vm = "إلغاء الوصول", Zm = "غير معروف", $m = "تنزيل", Pm = "نسخ", Xm = "تم", Im = "أُنشئت", Jm = "إزالة", Fm = "البريد الإلكتروني", nz = {
  Workspace: dm,
  Account: hm,
  "Keys & access": "المفاتيح والوصول",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "كل ما يمكنه التصرف باسمك في مكان واحد. تظهر الرموز والرموز المميزة مرة واحدة عند إصدارها، ولا تُحفظ إلا كبصمات تجزئة. التغييرات التي تتم في Dash مسجلة في سجل نشاطك.",
  "On this page": "في هذه الصفحة",
  "Sign-in": "تسجيل الدخول",
  "Recovery codes": "رموز الاسترداد",
  Address: fm,
  Agents: pm,
  Devices: gm,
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
  connected: mm,
  "not connected": "غير متصل",
  "Manage connection": "إدارة الاتصال",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "أنت لا تملك أي مثيل ولا تديره. المالكون والمشرفون هم من يديرون اتصاله.",
  "Check your new address for a confirmation link.": "ابحث عن رابط التأكيد في عنوانك الجديد.",
  "Sign-in address": "عنوان تسجيل الدخول",
  "Sign-in e-mail address": "البريد الإلكتروني لتسجيل الدخول",
  Confirmed: vm,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "يتم تسجيل الدخول إلى حسابك في ragbaz.cc، الذي يستخدمه Dash وPieces، بروابط تُرسل إلى هذا العنوان. يصبح العنوان الجديد ساريًا بعد تأكيده برابط، ويُخطر العنوان القديم بذلك.",
  "New address": "العنوان الجديد",
  "Send confirmation link": "إرسال رابط التأكيد",
  Cancel: ym,
  "Change address": "تغيير العنوان",
  Home: bm,
  Instances: km,
  "Fleet CI & artifacts": "CI والمخرجات",
  Handoffs: xm,
  Cases: wm,
  History: Sm,
  Pieces: jm,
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
  Settings: zm,
  Staff: Cm,
  "Sign out": "تسجيل الخروج",
  "Notifications enabled for this account on this browser.": "تم تفعيل الإشعارات لهذا الحساب في هذا المتصفح.",
  "Notifications disabled on this browser.": "تم إيقاف الإشعارات في هذا المتصفح.",
  Notifications: Am,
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
  enabled: Rm,
  "provider unavailable": "المزوّد غير متاح",
  "Remove subscription": "إزالة الاشتراك",
  "This browser": "هذا المتصفح",
  "Key created. Pin its public key in your Rebekah instance (below).": "تم إنشاء المفتاح. ثبّت مفتاحه العام في مثيل Rebekah لديك (أدناه).",
  "This browser cannot make X25519 keys.": "لا يمكن لهذا المتصفح إنشاء مفاتيح X25519.",
  "Session history keys": "مفاتيح سجل الجلسات",
  Checking: Nm,
  "{n} active": "النشطة: {n}",
  None: Tm,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "يمكن لمثيل Rebekah أن يرسل إليك سجل جلساته مختومًا لأحد هذه المفاتيح. لا يستطيع فتحه إلا متصفح يملك المفتاح الخاص؛ يحفظ Dash النص المشفر ولا يمكنه قراءته.",
  added: Em,
  "private key in this browser": "المفتاح الخاص في هذا المتصفح",
  "private key in another browser": "المفتاح الخاص في متصفح آخر",
  Fingerprint: Dm,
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
  Language: _m,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "لا توجد في Dash نصوص بلغة {language} بعد، لذلك تُعرض بلغة {shown}.",
  "* No texts yet: another language is shown.": "* لا توجد نصوص بعد: تُعرض لغة أخرى.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "هذه النصوص مترجمة آليًا ولم تُراجع. إذا كان شيء ما غير واضح، فالنص الإنجليزي أو السويدي هو المعتمد.",
  "Checking…": "جارٍ التحقق…",
  "Expires soon": "تنتهي الصلاحية قريبًا",
  Active: Mm,
  "Not created": "لم يُنشأ",
  Expired: Om,
  Revoked: Um,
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
  Reaches: Bm,
  "your instances, Frog snapshots and permitted audit logs": "مثيلاتك ولقطات Frog وسجلات التدقيق المسموح بها",
  ", your private artifacts": "، ومخرجاتك الخاصة",
  ", your RBQ repository": "، ومستودع RBQ الخاص بك",
  "your personal handoffs, with the same token. Not a second credential.": "عمليات التسليم الشخصية، بالرمز المميز نفسه. ليست بيانات اعتماد ثانية.",
  Expires: Lm,
  "Copy this now. It is shown only once.": "انسخ هذا الآن. يظهر مرة واحدة فقط.",
  "Put it in your MCP client’s configuration:": "ضعه في إعدادات عميل MCP:",
  Scopes: qm,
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
  For: Hm,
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
  paired: Ym,
  revoked: Qm,
  expires: Km,
  expired: Gm,
  "Revoke {device}": "إلغاء {device}",
  Revoke: Vm,
  "Hide {n} revoked or expired": "إخفاء الملغاة أو المنتهية ({n})",
  "Show {n} revoked or expired": "إظهار الملغاة أو المنتهية ({n})",
  Unknown: Zm,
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
  Download: $m,
  Copy: Pm,
  "I have saved the codes": "لقد حفظت الرموز",
  Done: Xm,
  Made: Im,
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
  Email: Fm,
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
  "Use several keys (one per browser), all pinned in Rebekah, or create a key with a backup file and import it in another browser. A key created without a backup cannot be exported: clearing this browser’s site data loses it.": "استخدم عدة مفاتيح (مفتاح لكل متصفح) مثبتة كلها في Rebekah، أو أنشئ مفتاحًا مع ملف نسخة احتياطية واستورده في متصفح آخر. لا يمكن تصدير مفتاح أُنشئ دون نسخة احتياطية: مسح بيانات موقع هذا المتصفح يفقده."
}, az = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: hm,
  Active: Mm,
  Address: fm,
  Agents: pm,
  Cancel: ym,
  Cases: wm,
  Checking: Nm,
  Confirmed: vm,
  Copy: Pm,
  Devices: gm,
  Done: Xm,
  Download: $m,
  Email: Fm,
  Expired: Om,
  Expires: Lm,
  Fingerprint: Dm,
  For: Hm,
  Handoffs: xm,
  History: Sm,
  Home: bm,
  Instances: km,
  Language: _m,
  Made: Im,
  None: Tm,
  Notifications: Am,
  Pieces: jm,
  Reaches: Bm,
  Remove: Jm,
  Revoke: Vm,
  Revoked: Um,
  Scopes: qm,
  Settings: zm,
  Staff: Cm,
  Unknown: Zm,
  Workspace: dm,
  added: Em,
  connected: mm,
  default: nz,
  enabled: Rm,
  expired: Gm,
  expires: Km,
  paired: Ym,
  revoked: Qm
}, Symbol.toStringTag, { value: "Module" })), Wm = "Arbeitsbereich", ev = "Konto", nv = "Adresse", av = "Agenten", tv = "Geräte", iv = "verbunden", sv = "Bestätigt", ov = "Abbrechen", rv = "Startseite", lv = "Instanzen", cv = "Übergaben", uv = "Fälle", dv = "Verlauf", hv = "Pieces", fv = "Einstellungen", pv = "Personal", gv = "Benachrichtigungen", mv = "aktiviert", vv = "Wird geprüft", yv = "Keine", bv = "hinzugefügt", kv = "Fingerabdruck", xv = "Sprache", wv = "Aktiv", Sv = "Abgelaufen", jv = "Widerrufen", zv = "Zugriff auf", Cv = "Läuft ab", Av = "Berechtigungen", Rv = "Für", Nv = "gekoppelt", Tv = "widerrufen", Ev = "läuft ab", Dv = "abgelaufen", _v = "Widerrufen", Mv = "Unbekannt", Ov = "Herunterladen", Uv = "Kopieren", Bv = "Fertig", Lv = "Erstellt", qv = "Entfernen", Hv = "E-Mail", tz = {
  Workspace: Wm,
  Account: ev,
  "Keys & access": "Schlüssel und Zugriff",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "Alles, was in deinem Namen handeln kann, an einem Ort. Codes und Tokens werden beim Ausstellen einmal angezeigt und nur als Hash gespeichert. Änderungen in Dash stehen in deinem Aktivitätsprotokoll.",
  "On this page": "Auf dieser Seite",
  "Sign-in": "Anmeldung",
  "Recovery codes": "Wiederherstellungscodes",
  Address: nv,
  Agents: av,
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
  connected: iv,
  "not connected": "nicht verbunden",
  "Manage connection": "Verbindung verwalten",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "Du besitzt oder verwaltest keine Instanz. Besitzer und Administratoren verwalten ihre Verbindung.",
  "Check your new address for a confirmation link.": "In deiner neuen Adresse findest du einen Bestätigungslink.",
  "Sign-in address": "Anmeldeadresse",
  "Sign-in e-mail address": "E-Mail-Adresse für die Anmeldung",
  Confirmed: sv,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "Bei deinem ragbaz.cc-Konto, das Dash und Pieces verwenden, meldest du dich über Links an diese Adresse an. Eine neue Adresse gilt, sobald sie per Link bestätigt ist, und die alte wird benachrichtigt.",
  "New address": "Neue Adresse",
  "Send confirmation link": "Bestätigungslink senden",
  Cancel: ov,
  "Change address": "Adresse ändern",
  Home: rv,
  Instances: lv,
  "Fleet CI & artifacts": "CI und Artefakte",
  Handoffs: cv,
  Cases: uv,
  History: dv,
  Pieces: hv,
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
  Staff: pv,
  "Sign out": "Abmelden",
  "Notifications enabled for this account on this browser.": "Benachrichtigungen für dieses Konto sind in diesem Browser aktiviert.",
  "Notifications disabled on this browser.": "Benachrichtigungen sind in diesem Browser deaktiviert.",
  Notifications: gv,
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
  enabled: mv,
  "provider unavailable": "Anbieter nicht verfügbar",
  "Remove subscription": "Abonnement entfernen",
  "This browser": "Dieser Browser",
  "Key created. Pin its public key in your Rebekah instance (below).": "Schlüssel erstellt. Hinterlege seinen öffentlichen Schlüssel in deiner Rebekah-Instanz (siehe unten).",
  "This browser cannot make X25519 keys.": "Dieser Browser kann keine X25519-Schlüssel erstellen.",
  "Session history keys": "Schlüssel für den Sitzungsverlauf",
  Checking: vv,
  "{n} active": "Aktiv: {n}",
  None: yv,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Eine Rebekah-Instanz kann dir ihren Sitzungsverlauf senden, versiegelt für einen dieser Schlüssel. Nur ein Browser mit dem privaten Schlüssel kann ihn öffnen. Dash speichert den verschlüsselten Text und kann ihn nicht lesen.",
  added: bv,
  "private key in this browser": "privater Schlüssel in diesem Browser",
  "private key in another browser": "privater Schlüssel in einem anderen Browser",
  Fingerprint: kv,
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
  Language: xv,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "Dash hat noch keine Texte auf {language}, deshalb werden sie auf {shown} angezeigt.",
  "* No texts yet: another language is shown.": "* Noch keine Texte: Es wird eine andere Sprache angezeigt.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "Diese Texte sind maschinell übersetzt und nicht geprüft. Wenn etwas unklar ist, gilt der englische oder schwedische Text.",
  "Checking…": "Wird geprüft…",
  "Expires soon": "Läuft bald ab",
  Active: wv,
  "Not created": "Nicht erstellt",
  Expired: Sv,
  Revoked: jv,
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
  Reaches: zv,
  "your instances, Frog snapshots and permitted audit logs": "deine Instanzen, Frog-Momentaufnahmen und erlaubte Prüfprotokolle",
  ", your private artifacts": ", deine privaten Artefakte",
  ", your RBQ repository": ", dein RBQ-Repository",
  "your personal handoffs, with the same token. Not a second credential.": "deine persönlichen Übergaben, mit demselben Token. Keine zweiten Zugangsdaten.",
  Expires: Cv,
  "Copy this now. It is shown only once.": "Kopiere das jetzt. Es wird nur einmal angezeigt.",
  "Put it in your MCP client’s configuration:": "Trage es in die Konfiguration deines MCP-Clients ein:",
  Scopes: Av,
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
  For: Rv,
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
  paired: Nv,
  revoked: Tv,
  expires: Ev,
  expired: Dv,
  "Revoke {device}": "{device} widerrufen",
  Revoke: _v,
  "Hide {n} revoked or expired": "Widerrufene oder abgelaufene ausblenden ({n})",
  "Show {n} revoked or expired": "Widerrufene oder abgelaufene anzeigen ({n})",
  Unknown: Mv,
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
  Download: Ov,
  Copy: Uv,
  "I have saved the codes": "Ich habe die Codes gespeichert",
  Done: Bv,
  Made: Lv,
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
  Remove: qv,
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
  Email: Hv,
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
  "Use several keys (one per browser), all pinned in Rebekah, or create a key with a backup file and import it in another browser. A key created without a backup cannot be exported: clearing this browser’s site data loses it.": "Nutze mehrere Schlüssel (einen pro Browser), alle in Rebekah hinterlegt, oder erstelle einen Schlüssel mit Sicherungsdatei und importiere ihn in einem anderen Browser. Ein ohne Sicherung erstellter Schlüssel lässt sich nicht exportieren: Löschen der Websitedaten dieses Browsers verliert ihn."
}, iz = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: ev,
  Active: wv,
  Address: nv,
  Agents: av,
  Cancel: ov,
  Cases: uv,
  Checking: vv,
  Confirmed: sv,
  Copy: Uv,
  Devices: tv,
  Done: Bv,
  Download: Ov,
  Email: Hv,
  Expired: Sv,
  Expires: Cv,
  Fingerprint: kv,
  For: Rv,
  Handoffs: cv,
  History: dv,
  Home: rv,
  Instances: lv,
  Language: xv,
  Made: Lv,
  None: yv,
  Notifications: gv,
  Pieces: hv,
  Reaches: zv,
  Remove: qv,
  Revoke: _v,
  Revoked: jv,
  Scopes: Av,
  Settings: fv,
  Staff: pv,
  Unknown: Mv,
  Workspace: Wm,
  added: bv,
  connected: iv,
  default: tz,
  enabled: mv,
  expired: Dv,
  expires: Ev,
  paired: Nv,
  revoked: Tv
}, Symbol.toStringTag, { value: "Module" })), Yv = "Espacio de trabajo", Qv = "Cuenta", Kv = "Dirección", Gv = "Agentes", Vv = "Dispositivos", Zv = "conectada", $v = "Confirmada", Pv = "Cancelar", Xv = "Inicio", Iv = "Instancias", Jv = "Traspasos", Fv = "Casos", Wv = "Historial", ey = "Pieces", ny = "Ajustes", ay = "Personal", ty = "Notificaciones", iy = "activado", sy = "Comprobando", oy = "Ninguna", ry = "añadida", ly = "Huella digital", cy = "Idioma", uy = "Activa", dy = "Caducada", hy = "Revocada", fy = "Alcanza", py = "Caduca", gy = "Permisos", my = "Durante", vy = "vinculado", yy = "revocado", by = "caduca", ky = "caducado", xy = "Revocar", wy = "Desconocido", Sy = "Descargar", jy = "Copiar", zy = "Listo", Cy = "Creados", Ay = "Eliminar", Ry = "Correo electrónico", sz = {
  Workspace: Yv,
  Account: Qv,
  "Keys & access": "Claves y acceso",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "Todo lo que puede actuar en tu nombre, en un solo lugar. Los códigos y tokens se muestran una vez al emitirse y se guardan solo como hash. Los cambios hechos en Dash aparecen en tu registro de actividad.",
  "On this page": "En esta página",
  "Sign-in": "Inicio de sesión",
  "Recovery codes": "Códigos de recuperación",
  Address: Kv,
  Agents: Gv,
  Devices: Vv,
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
  connected: Zv,
  "not connected": "sin conectar",
  "Manage connection": "Gestionar la conexión",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "No eres propietario ni administrador de ninguna instancia. Los propietarios y administradores gestionan su conexión.",
  "Check your new address for a confirmation link.": "Busca un enlace de confirmación en tu nueva dirección.",
  "Sign-in address": "Dirección de inicio de sesión",
  "Sign-in e-mail address": "Correo electrónico para iniciar sesión",
  Confirmed: $v,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "En tu cuenta de ragbaz.cc, que usan Dash y Pieces, se inicia sesión con enlaces enviados a esta dirección. Una dirección nueva se aplica cuando se confirma con un enlace, y se avisa a la antigua.",
  "New address": "Dirección nueva",
  "Send confirmation link": "Enviar enlace de confirmación",
  Cancel: Pv,
  "Change address": "Cambiar la dirección",
  Home: Xv,
  Instances: Iv,
  "Fleet CI & artifacts": "CI y artefactos",
  Handoffs: Jv,
  Cases: Fv,
  History: Wv,
  Pieces: ey,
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
  Settings: ny,
  Staff: ay,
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
  enabled: iy,
  "provider unavailable": "proveedor no disponible",
  "Remove subscription": "Eliminar suscripción",
  "This browser": "Este navegador",
  "Key created. Pin its public key in your Rebekah instance (below).": "Clave creada. Fija su clave pública en tu instancia de Rebekah (abajo).",
  "This browser cannot make X25519 keys.": "Este navegador no puede crear claves X25519.",
  "Session history keys": "Claves del historial de sesiones",
  Checking: sy,
  "{n} active": "Activas: {n}",
  None: oy,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Una instancia de Rebekah puede enviarte su historial de sesiones sellado para una de estas claves. Solo puede abrirlo un navegador que tenga la clave privada; Dash guarda el texto cifrado y no puede leerlo.",
  added: ry,
  "private key in this browser": "clave privada en este navegador",
  "private key in another browser": "clave privada en otro navegador",
  Fingerprint: ly,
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
  Language: cy,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "Dash aún no tiene textos en {language}, así que se muestran en {shown}.",
  "* No texts yet: another language is shown.": "* Aún sin textos: se muestra otro idioma.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "Estos textos se han traducido automáticamente y no se han revisado. Si algo no está claro, vale el texto en inglés o en sueco.",
  "Checking…": "Comprobando…",
  "Expires soon": "Caduca pronto",
  Active: uy,
  "Not created": "No creada",
  Expired: dy,
  Revoked: hy,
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
  Expires: py,
  "Copy this now. It is shown only once.": "Cópialo ahora. Solo se muestra una vez.",
  "Put it in your MCP client’s configuration:": "Ponlo en la configuración de tu cliente MCP:",
  Scopes: gy,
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
  For: my,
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
  paired: vy,
  revoked: yy,
  expires: by,
  expired: ky,
  "Revoke {device}": "Revocar {device}",
  Revoke: xy,
  "Hide {n} revoked or expired": "Ocultar revocados o caducados ({n})",
  "Show {n} revoked or expired": "Mostrar revocados o caducados ({n})",
  Unknown: wy,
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
  Download: Sy,
  Copy: jy,
  "I have saved the codes": "He guardado los códigos",
  Done: zy,
  Made: Cy,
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
  Remove: Ay,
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
  Email: Ry,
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
  "Use several keys (one per browser), all pinned in Rebekah, or create a key with a backup file and import it in another browser. A key created without a backup cannot be exported: clearing this browser’s site data loses it.": "Usa varias claves (una por navegador), todas fijadas en Rebekah, o crea una clave con archivo de copia e impórtala en otro navegador. Una clave creada sin copia no se puede exportar: borrar los datos del sitio en este navegador la pierde."
}, oz = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: Qv,
  Active: uy,
  Address: Kv,
  Agents: Gv,
  Cancel: Pv,
  Cases: Fv,
  Checking: sy,
  Confirmed: $v,
  Copy: jy,
  Devices: Vv,
  Done: zy,
  Download: Sy,
  Email: Ry,
  Expired: dy,
  Expires: py,
  Fingerprint: ly,
  For: my,
  Handoffs: Jv,
  History: Wv,
  Home: Xv,
  Instances: Iv,
  Language: cy,
  Made: Cy,
  None: oy,
  Notifications: ty,
  Pieces: ey,
  Reaches: fy,
  Remove: Ay,
  Revoke: xy,
  Revoked: hy,
  Scopes: gy,
  Settings: ny,
  Staff: ay,
  Unknown: wy,
  Workspace: Yv,
  added: ry,
  connected: Zv,
  default: sz,
  enabled: iy,
  expired: ky,
  expires: by,
  paired: vy,
  revoked: yy
}, Symbol.toStringTag, { value: "Module" })), Ny = "Työtila", Ty = "Tili", Ey = "Osoite", Dy = "Agentit", _y = "Laitteet", My = "yhdistetty", Oy = "Vahvistettu", Uy = "Peruuta", By = "Etusivu", Ly = "Instanssit", qy = "Luovutukset", Hy = "Asiat", Yy = "Historia", Qy = "Pieces", Ky = "Asetukset", Gy = "Henkilökunta", Vy = "Ilmoitukset", Zy = "käytössä", $y = "Tarkistetaan", Py = "Ei yhtään", Xy = "lisätty", Iy = "Sormenjälki", Jy = "Kieli", Fy = "Aktiivinen", Wy = "Vanhentunut", eb = "Peruttu", nb = "Pääsy", ab = "Vanhenee", tb = "Käyttöalueet", ib = "Voimassa", sb = "yhdistetty", ob = "peruttu", rb = "vanhenee", lb = "vanhentunut", cb = "Peru", ub = "Tuntematon", db = "Lataa", hb = "Kopioi", fb = "Valmis", pb = "Luotu", gb = "Poista", mb = "Sähköposti", rz = {
  Workspace: Ny,
  Account: Ty,
  "Keys & access": "Avaimet ja käyttöoikeudet",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "Kaikki, mikä voi toimia sinun nimissäsi, yhdessä paikassa. Koodit ja tunnisteet näytetään kerran luotaessa ja tallennetaan vain tiivisteinä. Dashissa tehdyt muutokset näkyvät toimintalokissasi.",
  "On this page": "Tällä sivulla",
  "Sign-in": "Kirjautuminen",
  "Recovery codes": "Palautuskoodit",
  Address: Ey,
  Agents: Dy,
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
  connected: My,
  "not connected": "ei yhdistetty",
  "Manage connection": "Hallitse yhteyttä",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "Et omista etkä ylläpidä yhtään instanssia. Omistajat ja ylläpitäjät hallitsevat yhteyttä.",
  "Check your new address for a confirmation link.": "Etsi vahvistuslinkki uudesta osoitteestasi.",
  "Sign-in address": "Kirjautumisosoite",
  "Sign-in e-mail address": "Sähköpostiosoite kirjautumista varten",
  Confirmed: Oy,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "Dashin ja Piecesin käyttämälle ragbaz.cc-tilillesi kirjaudutaan tähän osoitteeseen lähetettävillä linkeillä. Uusi osoite tulee voimaan, kun se on vahvistettu linkillä, ja vanhaan osoitteeseen ilmoitetaan asiasta.",
  "New address": "Uusi osoite",
  "Send confirmation link": "Lähetä vahvistuslinkki",
  Cancel: Uy,
  "Change address": "Vaihda osoite",
  Home: By,
  Instances: Ly,
  "Fleet CI & artifacts": "CI ja artefaktit",
  Handoffs: qy,
  Cases: Hy,
  History: Yy,
  Pieces: Qy,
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
  Settings: Ky,
  Staff: Gy,
  "Sign out": "Kirjaudu ulos",
  "Notifications enabled for this account on this browser.": "Tämän tilin ilmoitukset ovat käytössä tässä selaimessa.",
  "Notifications disabled on this browser.": "Ilmoitukset on poistettu käytöstä tässä selaimessa.",
  Notifications: Vy,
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
  enabled: Zy,
  "provider unavailable": "palveluntarjoaja ei käytettävissä",
  "Remove subscription": "Poista tilaus",
  "This browser": "Tämä selain",
  "Key created. Pin its public key in your Rebekah instance (below).": "Avain luotu. Kiinnitä sen julkinen avain Rebekah-instanssiisi (alla).",
  "This browser cannot make X25519 keys.": "Tämä selain ei voi luoda X25519-avaimia.",
  "Session history keys": "Istuntohistorian avaimet",
  Checking: $y,
  "{n} active": "Aktiivisia: {n}",
  None: Py,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Rebekah-instanssi voi lähettää sinulle istuntohistoriansa sinetöitynä jollekin näistä avaimista. Vain selain, jossa on yksityinen avain, voi avata sen. Dash tallentaa salatun tekstin eikä voi lukea sitä.",
  added: Xy,
  "private key in this browser": "yksityinen avain tässä selaimessa",
  "private key in another browser": "yksityinen avain toisessa selaimessa",
  Fingerprint: Iy,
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
  Language: Jy,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "Dashissa ei ole vielä tekstejä kielellä {language}, joten ne näytetään kielellä {shown}.",
  "* No texts yet: another language is shown.": "* Ei vielä tekstejä: näytetään toinen kieli.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "Nämä tekstit on käännetty koneellisesti, eikä niitä ole tarkistettu. Jos jokin on epäselvää, englannin- tai ruotsinkielinen teksti on voimassa.",
  "Checking…": "Tarkistetaan…",
  "Expires soon": "Vanhenee pian",
  Active: Fy,
  "Not created": "Ei luotu",
  Expired: Wy,
  Revoked: eb,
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
  Reaches: nb,
  "your instances, Frog snapshots and permitted audit logs": "instanssisi, Frog-tilannekuvat ja sallitut tarkastuslokit",
  ", your private artifacts": ", yksityiset artefaktisi",
  ", your RBQ repository": ", RBQ-arkistosi",
  "your personal handoffs, with the same token. Not a second credential.": "henkilökohtaiset luovutuksesi samalla tunnisteella. Ei toinen tunnus.",
  Expires: ab,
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
  For: ib,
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
  paired: sb,
  revoked: ob,
  expires: rb,
  expired: lb,
  "Revoke {device}": "Peru {device}",
  Revoke: cb,
  "Hide {n} revoked or expired": "Piilota perutut tai vanhentuneet ({n})",
  "Show {n} revoked or expired": "Näytä perutut tai vanhentuneet ({n})",
  Unknown: ub,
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
  Download: db,
  Copy: hb,
  "I have saved the codes": "Olen tallentanut koodit",
  Done: fb,
  Made: pb,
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
  Remove: gb,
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
  Email: mb,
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
  "Use several keys (one per browser), all pinned in Rebekah, or create a key with a backup file and import it in another browser. A key created without a backup cannot be exported: clearing this browser’s site data loses it.": "Käytä useita avaimia (yksi selainta kohden), kaikki kiinnitettyinä Rebekahiin, tai luo avain varmuuskopiotiedostolla ja tuo se toiseen selaimeen. Ilman varmuuskopiota luotua avainta ei voi viedä: tämän selaimen sivustotietojen tyhjentäminen hävittää sen."
}, lz = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: Ty,
  Active: Fy,
  Address: Ey,
  Agents: Dy,
  Cancel: Uy,
  Cases: Hy,
  Checking: $y,
  Confirmed: Oy,
  Copy: hb,
  Devices: _y,
  Done: fb,
  Download: db,
  Email: mb,
  Expired: Wy,
  Expires: ab,
  Fingerprint: Iy,
  For: ib,
  Handoffs: qy,
  History: Yy,
  Home: By,
  Instances: Ly,
  Language: Jy,
  Made: pb,
  None: Py,
  Notifications: Vy,
  Pieces: Qy,
  Reaches: nb,
  Remove: gb,
  Revoke: cb,
  Revoked: eb,
  Scopes: tb,
  Settings: Ky,
  Staff: Gy,
  Unknown: ub,
  Workspace: Ny,
  added: Xy,
  connected: My,
  default: rz,
  enabled: Zy,
  expired: lb,
  expires: rb,
  paired: sb,
  revoked: ob
}, Symbol.toStringTag, { value: "Module" })), vb = "Espace de travail", yb = "Compte", bb = "Adresse", kb = "Agents", xb = "Appareils", wb = "connectée", Sb = "Confirmée", jb = "Annuler", zb = "Accueil", Cb = "Instances", Ab = "Transferts", Rb = "Dossiers", Nb = "Historique", Tb = "Pieces", Eb = "Paramètres", Db = "Équipe", _b = "Notifications", Mb = "activé", Ob = "Vérification", Ub = "Aucune", Bb = "ajoutée", Lb = "Empreinte", qb = "Langue", Hb = "Actif", Yb = "Expiré", Qb = "Révoqué", Kb = "Donne accès à", Gb = "Expire", Vb = "Autorisations", Zb = "Pendant", $b = "associé", Pb = "révoqué", Xb = "expire", Ib = "expiré", Jb = "Révoquer", Fb = "Inconnu", Wb = "Télécharger", ek = "Copier", nk = "Terminé", ak = "Créés", tk = "Supprimer", ik = "E-mail", cz = {
  Workspace: vb,
  Account: yb,
  "Keys & access": "Clés et accès",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "Tout ce qui peut agir en votre nom, au même endroit. Les codes et jetons sont affichés une seule fois à leur création et conservés uniquement sous forme de hachage. Les modifications faites dans Dash figurent dans votre journal d’activité.",
  "On this page": "Sur cette page",
  "Sign-in": "Connexion",
  "Recovery codes": "Codes de récupération",
  Address: bb,
  Agents: kb,
  Devices: xb,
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
  connected: wb,
  "not connected": "non connectée",
  "Manage connection": "Gérer la connexion",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "Vous n’êtes ni propriétaire ni administrateur d’une instance. Les propriétaires et administrateurs gèrent sa connexion.",
  "Check your new address for a confirmation link.": "Un lien de confirmation vous attend à votre nouvelle adresse.",
  "Sign-in address": "Adresse de connexion",
  "Sign-in e-mail address": "Adresse e-mail de connexion",
  Confirmed: Sb,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "La connexion à votre compte ragbaz.cc, utilisé par Dash et Pieces, se fait par des liens envoyés à cette adresse. Une nouvelle adresse prend effet une fois confirmée par un lien, et l’ancienne en est informée.",
  "New address": "Nouvelle adresse",
  "Send confirmation link": "Envoyer le lien de confirmation",
  Cancel: jb,
  "Change address": "Changer l’adresse",
  Home: zb,
  Instances: Cb,
  "Fleet CI & artifacts": "CI et artefacts",
  Handoffs: Ab,
  Cases: Rb,
  History: Nb,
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
  Settings: Eb,
  Staff: Db,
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
  enabled: Mb,
  "provider unavailable": "fournisseur indisponible",
  "Remove subscription": "Supprimer l’abonnement",
  "This browser": "Ce navigateur",
  "Key created. Pin its public key in your Rebekah instance (below).": "Clé créée. Épinglez sa clé publique dans votre instance Rebekah (ci-dessous).",
  "This browser cannot make X25519 keys.": "Ce navigateur ne peut pas créer de clés X25519.",
  "Session history keys": "Clés de l’historique des sessions",
  Checking: Ob,
  "{n} active": "Actives : {n}",
  None: Ub,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Une instance Rebekah peut vous envoyer son historique de sessions scellé pour l’une de ces clés. Seul un navigateur qui détient la clé privée peut l’ouvrir ; Dash conserve le texte chiffré et ne peut pas le lire.",
  added: Bb,
  "private key in this browser": "clé privée dans ce navigateur",
  "private key in another browser": "clé privée dans un autre navigateur",
  Fingerprint: Lb,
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
  Language: qb,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "Dash n’a pas encore de textes en {language} ; ils sont donc affichés en {shown}.",
  "* No texts yet: another language is shown.": "* Pas encore de textes : une autre langue est affichée.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "Ces textes ont été traduits automatiquement et n’ont pas été relus. En cas de doute, le texte anglais ou suédois fait foi.",
  "Checking…": "Vérification…",
  "Expires soon": "Expire bientôt",
  Active: Hb,
  "Not created": "Non créé",
  Expired: Yb,
  Revoked: Qb,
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
  Reaches: Kb,
  "your instances, Frog snapshots and permitted audit logs": "vos instances, les instantanés Frog et les journaux d’audit autorisés",
  ", your private artifacts": ", vos artefacts privés",
  ", your RBQ repository": ", votre dépôt RBQ",
  "your personal handoffs, with the same token. Not a second credential.": "vos transferts personnels, avec le même jeton. Ce n’est pas un second identifiant.",
  Expires: Gb,
  "Copy this now. It is shown only once.": "Copiez ceci maintenant. Ce n’est affiché qu’une fois.",
  "Put it in your MCP client’s configuration:": "Placez-le dans la configuration de votre client MCP :",
  Scopes: Vb,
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
  For: Zb,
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
  paired: $b,
  revoked: Pb,
  expires: Xb,
  expired: Ib,
  "Revoke {device}": "Révoquer {device}",
  Revoke: Jb,
  "Hide {n} revoked or expired": "Masquer les révoqués ou expirés ({n})",
  "Show {n} revoked or expired": "Afficher les révoqués ou expirés ({n})",
  Unknown: Fb,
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
  Download: Wb,
  Copy: ek,
  "I have saved the codes": "J’ai enregistré les codes",
  Done: nk,
  Made: ak,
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
  Email: ik,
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
  "Use several keys (one per browser), all pinned in Rebekah, or create a key with a backup file and import it in another browser. A key created without a backup cannot be exported: clearing this browser’s site data loses it.": "Utilisez plusieurs clés (une par navigateur), toutes épinglées dans Rebekah, ou créez une clé avec un fichier de sauvegarde et importez-la dans un autre navigateur. Une clé créée sans sauvegarde ne peut pas être exportée : effacer les données du site dans ce navigateur la fait perdre."
}, uz = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: yb,
  Active: Hb,
  Address: bb,
  Agents: kb,
  Cancel: jb,
  Cases: Rb,
  Checking: Ob,
  Confirmed: Sb,
  Copy: ek,
  Devices: xb,
  Done: nk,
  Download: Wb,
  Email: ik,
  Expired: Yb,
  Expires: Gb,
  Fingerprint: Lb,
  For: Zb,
  Handoffs: Ab,
  History: Nb,
  Home: zb,
  Instances: Cb,
  Language: qb,
  Made: ak,
  None: Ub,
  Notifications: _b,
  Pieces: Tb,
  Reaches: Kb,
  Remove: tk,
  Revoke: Jb,
  Revoked: Qb,
  Scopes: Vb,
  Settings: Eb,
  Staff: Db,
  Unknown: Fb,
  Workspace: vb,
  added: Bb,
  connected: wb,
  default: cz,
  enabled: Mb,
  expired: Ib,
  expires: Xb,
  paired: $b,
  revoked: Pb
}, Symbol.toStringTag, { value: "Module" })), sk = "Рабочая область", ok = "Аккаунт", rk = "Адрес", lk = "Агенты", ck = "Устройства", uk = "подключён", dk = "Подтверждён", hk = "Отмена", fk = "Главная", pk = "Экземпляры", gk = "Передачи", mk = "Дела", vk = "История", yk = "Pieces", bk = "Настройки", kk = "Персонал", xk = "Уведомления", wk = "включено", Sk = "Проверка", jk = "Нет", zk = "добавлен", Ck = "Отпечаток", Ak = "Язык", Rk = "Активен", Nk = "Истёк", Tk = "Отозван", Ek = "Даёт доступ к", Dk = "Истекает", _k = "Права", Mk = "Срок", Ok = "связано", Uk = "отозвано", Bk = "истекает", Lk = "истекло", qk = "Отозвать", Hk = "Неизвестно", Yk = "Скачать", Qk = "Копировать", Kk = "Готово", Gk = "Созданы", Vk = "Удалить", Zk = "Эл. почта", dz = {
  Workspace: sk,
  Account: ok,
  "Keys & access": "Ключи и доступ",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "Всё, что может действовать от вашего имени, в одном месте. Коды и токены показываются один раз при выдаче и хранятся только в виде хешей. Изменения, сделанные в Dash, видны в журнале действий.",
  "On this page": "На этой странице",
  "Sign-in": "Вход",
  "Recovery codes": "Коды восстановления",
  Address: rk,
  Agents: lk,
  Devices: ck,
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
  connected: uk,
  "not connected": "не подключён",
  "Manage connection": "Управлять подключением",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "У вас нет экземпляров, которыми вы владеете или управляете. Подключением управляют владельцы и администраторы.",
  "Check your new address for a confirmation link.": "Ссылка для подтверждения отправлена на новый адрес.",
  "Sign-in address": "Адрес для входа",
  "Sign-in e-mail address": "Адрес эл. почты для входа",
  Confirmed: dk,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "Вход в аккаунт ragbaz.cc, который используют Dash и Pieces, выполняется по ссылкам, отправляемым на этот адрес. Новый адрес начинает действовать после подтверждения по ссылке, а на старый приходит уведомление.",
  "New address": "Новый адрес",
  "Send confirmation link": "Отправить ссылку для подтверждения",
  Cancel: hk,
  "Change address": "Сменить адрес",
  Home: fk,
  Instances: pk,
  "Fleet CI & artifacts": "CI и артефакты",
  Handoffs: gk,
  Cases: mk,
  History: vk,
  Pieces: yk,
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
  Settings: bk,
  Staff: kk,
  "Sign out": "Выйти",
  "Notifications enabled for this account on this browser.": "Уведомления для этого аккаунта включены в этом браузере.",
  "Notifications disabled on this browser.": "Уведомления в этом браузере отключены.",
  Notifications: xk,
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
  enabled: wk,
  "provider unavailable": "провайдер недоступен",
  "Remove subscription": "Удалить подписку",
  "This browser": "Этот браузер",
  "Key created. Pin its public key in your Rebekah instance (below).": "Ключ создан. Закрепите его открытый ключ в своём экземпляре Rebekah (ниже).",
  "This browser cannot make X25519 keys.": "Этот браузер не может создавать ключи X25519.",
  "Session history keys": "Ключи истории сеансов",
  Checking: Sk,
  "{n} active": "Активных: {n}",
  None: jk,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Экземпляр Rebekah может отправить вам историю сеансов, запечатанную для одного из этих ключей. Открыть её может только браузер с закрытым ключом; Dash хранит шифротекст и не может его прочитать.",
  added: zk,
  "private key in this browser": "закрытый ключ в этом браузере",
  "private key in another browser": "закрытый ключ в другом браузере",
  Fingerprint: Ck,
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
  Language: Ak,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "В Dash пока нет текстов на языке {language}, поэтому они показаны на языке {shown}.",
  "* No texts yet: another language is shown.": "* Текстов пока нет: показывается другой язык.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "Эти тексты переведены машиной и не проверены. Если что-то неясно, верным считается английский или шведский текст.",
  "Checking…": "Проверка…",
  "Expires soon": "Скоро истечёт",
  Active: Rk,
  "Not created": "Не создано",
  Expired: Nk,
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
  Reaches: Ek,
  "your instances, Frog snapshots and permitted audit logs": "вашим экземплярам, снимкам Frog и разрешённым журналам аудита",
  ", your private artifacts": ", вашим личным артефактам",
  ", your RBQ repository": ", вашему репозиторию RBQ",
  "your personal handoffs, with the same token. Not a second credential.": "вашим личным передачам, с тем же токеном. Это не вторые учётные данные.",
  Expires: Dk,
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
  For: Mk,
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
  paired: Ok,
  revoked: Uk,
  expires: Bk,
  expired: Lk,
  "Revoke {device}": "Отозвать {device}",
  Revoke: qk,
  "Hide {n} revoked or expired": "Скрыть отозванные и истёкшие ({n})",
  "Show {n} revoked or expired": "Показать отозванные и истёкшие ({n})",
  Unknown: Hk,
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
  Download: Yk,
  Copy: Qk,
  "I have saved the codes": "Коды сохранены",
  Done: Kk,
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
  Remove: Vk,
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
  Email: Zk,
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
  "Use several keys (one per browser), all pinned in Rebekah, or create a key with a backup file and import it in another browser. A key created without a backup cannot be exported: clearing this browser’s site data loses it.": "Используйте несколько ключей (по одному на браузер), все закреплённые в Rebekah, или создайте ключ с файлом резервной копии и импортируйте его в другом браузере. Ключ, созданный без резервной копии, нельзя экспортировать: очистка данных сайта в этом браузере его уничтожит."
}, hz = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: ok,
  Active: Rk,
  Address: rk,
  Agents: lk,
  Cancel: hk,
  Cases: mk,
  Checking: Sk,
  Confirmed: dk,
  Copy: Qk,
  Devices: ck,
  Done: Kk,
  Download: Yk,
  Email: Zk,
  Expired: Nk,
  Expires: Dk,
  Fingerprint: Ck,
  For: Mk,
  Handoffs: gk,
  History: vk,
  Home: fk,
  Instances: pk,
  Language: Ak,
  Made: Gk,
  None: jk,
  Notifications: xk,
  Pieces: yk,
  Reaches: Ek,
  Remove: Vk,
  Revoke: qk,
  Revoked: Tk,
  Scopes: _k,
  Settings: bk,
  Staff: kk,
  Unknown: Hk,
  Workspace: sk,
  added: zk,
  connected: uk,
  default: dz,
  enabled: wk,
  expired: Lk,
  expires: Bk,
  paired: Ok,
  revoked: Uk
}, Symbol.toStringTag, { value: "Module" })), $k = "工作区", Pk = "账户", Xk = "地址", Ik = "代理", Jk = "设备", Fk = "已连接", Wk = "已确认", e0 = "取消", n0 = "首页", a0 = "实例", t0 = "交接", i0 = "案件", s0 = "历史", o0 = "Pieces", r0 = "设置", l0 = "工作人员", c0 = "通知", u0 = "已启用", d0 = "正在检查", h0 = "无", f0 = "添加于", p0 = "指纹", g0 = "语言", m0 = "有效", v0 = "已过期", y0 = "已撤销", b0 = "可访问", k0 = "过期时间", x0 = "权限范围", w0 = "有效期", S0 = "配对于", j0 = "已撤销", z0 = "过期时间", C0 = "已过期", A0 = "撤销", R0 = "未知", N0 = "下载", T0 = "复制", E0 = "完成", D0 = "生成于", _0 = "移除", M0 = "电子邮件", fz = {
  Workspace: $k,
  Account: Pk,
  "Keys & access": "密钥与访问权限",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "所有能以你的身份操作的凭据都集中在这里。代码和令牌只在签发时显示一次，并且只保存其哈希值。在 Dash 中所做的更改会记录在你的活动日志中。",
  "On this page": "本页内容",
  "Sign-in": "登录",
  "Recovery codes": "恢复代码",
  Address: Xk,
  Agents: Ik,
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
  connected: Fk,
  "not connected": "未连接",
  "Manage connection": "管理连接",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "你不是任何实例的所有者或管理员。连接由所有者和管理员管理。",
  "Check your new address for a confirmation link.": "请在新邮箱中查收确认链接。",
  "Sign-in address": "登录地址",
  "Sign-in e-mail address": "用于登录的电子邮件地址",
  Confirmed: Wk,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "Dash 和 Pieces 使用的 ragbaz.cc 账户通过发送到此地址的链接登录。新地址经链接确认后生效，旧地址会收到通知。",
  "New address": "新地址",
  "Send confirmation link": "发送确认链接",
  Cancel: e0,
  "Change address": "更改地址",
  Home: n0,
  Instances: a0,
  "Fleet CI & artifacts": "CI 与制品",
  Handoffs: t0,
  Cases: i0,
  History: s0,
  Pieces: o0,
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
  Settings: r0,
  Staff: l0,
  "Sign out": "退出登录",
  "Notifications enabled for this account on this browser.": "已在此浏览器中为该账户启用通知。",
  "Notifications disabled on this browser.": "已在此浏览器中停用通知。",
  Notifications: c0,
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
  enabled: u0,
  "provider unavailable": "服务商不可用",
  "Remove subscription": "移除订阅",
  "This browser": "此浏览器",
  "Key created. Pin its public key in your Rebekah instance (below).": "密钥已创建。请在你的 Rebekah 实例中固定其公钥（见下文）。",
  "This browser cannot make X25519 keys.": "此浏览器无法创建 X25519 密钥。",
  "Session history keys": "会话历史密钥",
  Checking: d0,
  "{n} active": "{n} 个有效",
  None: h0,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Rebekah 实例可以将其会话历史加密封装到其中一个密钥后发送给你。只有持有私钥的浏览器才能打开；Dash 只保存密文，无法读取。",
  added: f0,
  "private key in this browser": "私钥在此浏览器中",
  "private key in another browser": "私钥在其他浏览器中",
  Fingerprint: p0,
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
  Language: g0,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "Dash 目前还没有 {language} 文本，因此以 {shown} 显示。",
  "* No texts yet: another language is shown.": "* 尚无文本：将显示其他语言。",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "这些文本由机器翻译，未经审核。如有不清楚之处，以英文或瑞典文文本为准。",
  "Checking…": "正在检查…",
  "Expires soon": "即将过期",
  Active: m0,
  "Not created": "未创建",
  Expired: v0,
  Revoked: y0,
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
  Reaches: b0,
  "your instances, Frog snapshots and permitted audit logs": "你的实例、Frog 快照和获准查看的审计日志",
  ", your private artifacts": "、你的私有制品",
  ", your RBQ repository": "、你的 RBQ 存储库",
  "your personal handoffs, with the same token. Not a second credential.": "你的个人交接，使用同一令牌，而非第二个凭据。",
  Expires: k0,
  "Copy this now. It is shown only once.": "请立即复制。它只显示一次。",
  "Put it in your MCP client’s configuration:": "将其填入你的 MCP 客户端配置：",
  Scopes: x0,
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
  For: w0,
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
  paired: S0,
  revoked: j0,
  expires: z0,
  expired: C0,
  "Revoke {device}": "撤销 {device}",
  Revoke: A0,
  "Hide {n} revoked or expired": "隐藏 {n} 个已撤销或已过期的设备",
  "Show {n} revoked or expired": "显示 {n} 个已撤销或已过期的设备",
  Unknown: R0,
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
  Download: N0,
  Copy: T0,
  "I have saved the codes": "我已保存这些代码",
  Done: E0,
  Made: D0,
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
  Email: M0,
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
  "Use several keys (one per browser), all pinned in Rebekah, or create a key with a backup file and import it in another browser. A key created without a backup cannot be exported: clearing this browser’s site data loses it.": "使用多个密钥（每个浏览器一个），并全部固定到 Rebekah；或创建带备份文件的密钥并在另一个浏览器中导入。没有备份而创建的密钥无法导出：清除此浏览器的站点数据会使其丢失。"
}, pz = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: Pk,
  Active: m0,
  Address: Xk,
  Agents: Ik,
  Cancel: e0,
  Cases: i0,
  Checking: d0,
  Confirmed: Wk,
  Copy: T0,
  Devices: Jk,
  Done: E0,
  Download: N0,
  Email: M0,
  Expired: v0,
  Expires: k0,
  Fingerprint: p0,
  For: w0,
  Handoffs: t0,
  History: s0,
  Home: n0,
  Instances: a0,
  Language: g0,
  Made: D0,
  None: h0,
  Notifications: c0,
  Pieces: o0,
  Reaches: b0,
  Remove: _0,
  Revoke: A0,
  Revoked: y0,
  Scopes: x0,
  Settings: r0,
  Staff: l0,
  Unknown: R0,
  Workspace: $k,
  added: f0,
  connected: Fk,
  default: fz,
  enabled: u0,
  expired: C0,
  expires: z0,
  paired: S0,
  revoked: j0
}, Symbol.toStringTag, { value: "Module" }));
class Du extends Error {
  constructor(l, d, u, p = {}) {
    super(u), this.status = l, this.code = d, this.details = p;
  }
}
async function Nu(s, l = {}) {
  const d = await fetch(s, {
    method: l.method ?? (l.body === void 0 ? "GET" : "POST"),
    credentials: "same-origin",
    signal: l.signal,
    headers: { accept: "application/json", "accept-language": hS(), ...l.body === void 0 ? {} : { "content-type": "application/json" } },
    body: l.body === void 0 ? void 0 : JSON.stringify(l.body)
  }), u = await d.json().catch(() => ({}));
  if (!d.ok || (u == null ? void 0 : u.ok) === !1) {
    const p = u && typeof u == "object" && !Array.isArray(u) ? u : {};
    throw new Du(d.status, (u == null ? void 0 : u.error) ?? "error", (u == null ? void 0 : u.message) ?? (u == null ? void 0 : u.error) ?? `Request failed (${d.status})`, p);
  }
  return u;
}
function As(s) {
  const l = new Uint8Array(s);
  let d = "";
  for (const p of l)
    d += String.fromCharCode(p);
  return btoa(d).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function O0(s) {
  const l = s.replace(/-/g, "+").replace(/_/g, "/"), d = (4 - l.length % 4) % 4, u = l.padEnd(l.length + d, "="), p = atob(u), m = new ArrayBuffer(p.length), A = new Uint8Array(m);
  for (let v = 0; v < p.length; v++)
    A[v] = p.charCodeAt(v);
  return m;
}
function U0() {
  return gz.stubThis((globalThis == null ? void 0 : globalThis.PublicKeyCredential) !== void 0 && typeof globalThis.PublicKeyCredential == "function");
}
const gz = {
  stubThis: (s) => s
};
function mz(s) {
  const { id: l } = s;
  return {
    ...s,
    id: O0(l),
    /**
     * `descriptor.transports` is an array of our `AuthenticatorTransportFuture` that includes newer
     * transports that TypeScript's DOM lib is ignorant of. Convince TS that our list of transports
     * are fine to pass to WebAuthn since browsers will recognize the new value.
     */
    transports: s.transports
  };
}
function vz(s) {
  return (
    // Consider localhost valid as well since it's okay wrt Secure Contexts
    s === "localhost" || // Support punycode (ACE) or ascii labels and domains
    /^((xn--[a-z0-9-]+|[a-z0-9]+(-[a-z0-9]+)*)\.)+([a-z]{2,}|xn--[a-z0-9-]+)$/i.test(s)
  );
}
class Rs extends Error {
  constructor({ message: l, code: d, cause: u, name: p }) {
    super(l, { cause: u }), Object.defineProperty(this, "code", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), this.name = p ?? u.name, this.code = d;
  }
}
class yz {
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
const B0 = new yz(), bz = ["cross-platform", "platform"];
function kz(s) {
  if (s && !(bz.indexOf(s) < 0))
    return s;
}
function xz() {
  if (!U0())
    return ku.stubThis(new Promise((l) => l(!1)));
  const s = globalThis.PublicKeyCredential;
  return (s == null ? void 0 : s.isConditionalMediationAvailable) === void 0 ? ku.stubThis(new Promise((l) => l(!1))) : ku.stubThis(s.isConditionalMediationAvailable());
}
const ku = {
  stubThis: (s) => s
};
function wz({ error: s, options: l }) {
  const { publicKey: d } = l;
  if (!d)
    throw Error("options was missing required publicKey property");
  if (s.name === "AbortError") {
    if (l.signal instanceof AbortSignal)
      return new Rs({
        message: "Authentication ceremony was sent an abort signal",
        code: "ERROR_CEREMONY_ABORTED",
        cause: s
      });
  } else {
    if (s.name === "NotAllowedError")
      return new Rs({
        message: s.message,
        code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
        cause: s
      });
    if (s.name === "SecurityError") {
      const u = globalThis.location.hostname;
      if (vz(u)) {
        if (d.rpId !== u)
          return new Rs({
            message: `The RP ID "${d.rpId}" is invalid for this domain`,
            code: "ERROR_INVALID_RP_ID",
            cause: s
          });
      } else return new Rs({
        message: `${globalThis.location.hostname} is an invalid domain`,
        code: "ERROR_INVALID_DOMAIN",
        cause: s
      });
    } else if (s.name === "UnknownError")
      return new Rs({
        message: "The authenticator was unable to process the specified options, or could not create a new assertion signature",
        code: "ERROR_AUTHENTICATOR_GENERAL_ERROR",
        cause: s
      });
  }
  return s;
}
async function Sz(s) {
  var O, $;
  !s.optionsJSON && s.challenge && (console.warn("startAuthentication() was not called correctly. It will try to continue with the provided options, but this call should be refactored to use the expected call structure instead. See https://simplewebauthn.dev/docs/packages/browser#typeerror-cannot-read-properties-of-undefined-reading-challenge for more information."), s = { optionsJSON: s });
  const { optionsJSON: l, useBrowserAutofill: d = !1, verifyBrowserAutofillInput: u = !0 } = s;
  if (!U0())
    throw new Error("WebAuthn is not supported in this browser");
  let p;
  ((O = l.allowCredentials) == null ? void 0 : O.length) !== 0 && (p = ($ = l.allowCredentials) == null ? void 0 : $.map(mz));
  const m = {
    ...l,
    challenge: O0(l.challenge),
    allowCredentials: p
  }, A = {};
  if (d) {
    if (!await xz())
      throw Error("Browser does not support WebAuthn autofill");
    if (document.querySelectorAll("input[autocomplete$='webauthn']").length < 1 && u)
      throw Error('No <input> with "webauthn" as the only or last value in its `autocomplete` attribute was detected');
    A.mediation = "conditional", m.allowCredentials = [];
  }
  A.publicKey = m, A.signal = B0.createNewAbortSignal();
  let v;
  try {
    v = await navigator.credentials.get(A);
  } catch (ie) {
    throw wz({ error: ie, options: A });
  }
  if (!v)
    throw new Error("Authentication was not completed");
  const { id: f, rawId: b, response: x, type: y } = v;
  let _;
  return x.userHandle && (_ = As(x.userHandle)), {
    id: f,
    rawId: As(b),
    response: {
      authenticatorData: As(x.authenticatorData),
      clientDataJSON: As(x.clientDataJSON),
      signature: As(x.signature),
      userHandle: _
    },
    type: y,
    clientExtensionResults: v.getClientExtensionResults(),
    authenticatorAttachment: kz(v.authenticatorAttachment)
  };
}
async function jz(s = !1) {
  const { ticket: l, options: d } = await Nu("/api/auth/passkey/login/options", { body: {} }), u = await Sz({ optionsJSON: d, useBrowserAutofill: s });
  await Nu("/api/auth/passkey/login/verify", { body: { ticket: l, response: u } });
}
const zz = () => B0.cancelCeremony();
async function Cz(s, l) {
  try {
    return await l();
  } catch (d) {
    if (!(d instanceof Du) || !["step_up_required", "passkey_required"].includes(d.code) || !s) throw d;
    return zz(), await jz(!1), l();
  }
}
const Az = "[0-9a-f-]{36}";
function Rz(s) {
  if (!s) return null;
  try {
    const l = decodeURIComponent(s);
    return /^[A-Za-z0-9._:-]{1,80}$/.test(l) ? l : null;
  } catch {
    return null;
  }
}
function Nz(s) {
  const l = s.match(new RegExp(`^/instances/(${Az})(?:/approvals/([^/]+))?/?$`));
  if (l) return { page: "instance", id: l[1], focusRequestId: Rz(l[2]) };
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
const Tz = /* @__PURE__ */ new Set();
function Ez(s) {
  var d;
  s !== location.pathname + location.search + location.hash && history.pushState(null, "", s);
  const l = Nz(location.pathname);
  Tz.forEach((u) => u(l)), location.hash ? (d = document.getElementById(location.hash.slice(1))) == null || d.scrollIntoView({ block: "start" }) : scrollTo(0, 0);
}
function Dz() {
  return K.useCallback((s) => {
    if (s.defaultPrevented || s.ctrlKey || s.metaKey || s.shiftKey || s.altKey || s.button !== 0) return;
    const l = s.currentTarget;
    if (l.target && l.target !== "_self") return;
    const d = new URL(l.href, location.href);
    d.origin === location.origin && (s.preventDefault(), Ez(d.pathname + d.search + d.hash));
  }, []);
}
function _z({ to: s, children: l, ...d }) {
  const u = Dz();
  return /* @__PURE__ */ r.jsx("a", { href: s, onClick: u, ...d, children: l });
}
const Mz = /* @__PURE__ */ new Set(["queued", "sent"]), Oz = {
  queued: "Waiting for the instance",
  sent: "Sent to the instance",
  applied: "Applied",
  failed: "Not applied",
  expired: "Expired undelivered"
};
function Uz(s) {
  return s instanceof Du ? s.message : s instanceof Error && s.name === "NotAllowedError" ? "The passkey check was cancelled. Nothing was sent." : "Could not send the decision. Please try again.";
}
async function Bz(s, l, d) {
  return Cz(l, () => Nu(`/api/instances/${s}/decisions`, { body: d }));
}
function Lz(s) {
  return s.kind === "oversight.decide" ? s.decision === "approved" ? "Approve" : "Deny" : s.kind === "oversight.defer" ? `Defer ${s.deferMinutes} min` : s.kind === "oversight.escalate" ? `Escalate to ${s.targetQueue}` : s.rationale ? "Request changes" : "Record review";
}
function qz({ d: s }) {
  return /* @__PURE__ */ r.jsxs("span", { className: `state-label decision-${s.status}`, children: [
    Oz[s.status],
    s.status === "applied" && s.outcome ? ` · ${s.outcome.replaceAll("_", " ")}` : "",
    s.status === "failed" && s.error ? ` · ${s.error.replaceAll("_", " ")}` : ""
  ] });
}
function Hz({
  id: s,
  data: l,
  canDecide: d,
  hasPasskey: u,
  decisions: p,
  onDecided: m,
  focusRequestId: A = null
}) {
  const v = new Map(p.filter((f) => Mz.has(f.status)).map((f) => [f.target, f]));
  return K.useEffect(() => {
    if (!A) return;
    const f = document.getElementById(`hold-${A}`);
    f && (f.scrollIntoView({ block: "center" }), f.focus());
  }, [A, l.items]), l.enabled ? l.items.length === 0 ? /* @__PURE__ */ r.jsx("p", { className: "empty-state", children: l.stale ? "Ephor could not be reached. Held actions are unknown; refresh once it is back." : "No agent actions are waiting for a decision." }) : /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    A && !l.items.some((f) => f.requestId === A) ? /* @__PURE__ */ r.jsx("p", { className: "hint", role: "status", children: "The linked hold is not in this snapshot. It may have been decided or expired; check the decision log or refresh." }) : null,
    d && !l.decisions.oversight ? /* @__PURE__ */ r.jsx("p", { className: "stale-notice", role: "status", children: "This instance does not accept decisions from Dash yet. Decide in Rebekah, or update it." }) : null,
    d && l.decisions.oversight && !u ? /* @__PURE__ */ r.jsxs("p", { className: "stale-notice", role: "status", children: [
      "Decisions are confirmed with a passkey, and your account has none yet. ",
      /* @__PURE__ */ r.jsx(_z, { to: "/access", children: "Add one under Keys & access" }),
      "."
    ] }) : null,
    /* @__PURE__ */ r.jsx("ul", { className: "live-list holds", children: l.items.map((f, b) => /* @__PURE__ */ r.jsx(
      Yz,
      {
        id: s,
        hold: f,
        canDecide: d && l.decisions.oversight,
        hasPasskey: u,
        pending: f.requestId ? v.get(f.requestId) : void 0,
        onDecided: m,
        focused: !!(A && f.requestId === A)
      },
      `${f.requestId}-${b}`
    )) })
  ] }) : /* @__PURE__ */ r.jsx("p", { className: "empty-state", children: "Ephor is not enabled on this instance, so no agent actions are held. It is an optional governance integration that an administrator enables in Rebekah." });
}
function Hg(s) {
  if (!s) return null;
  if (s === "bridge") return "governance check";
  const l = s.slice(4);
  return `${{ weftmark: "WeftMark", sylvae: "Sylvae" }[l] ?? l} tool call`;
}
function Yz({
  id: s,
  hold: l,
  canDecide: d,
  hasPasskey: u,
  pending: p,
  onDecided: m,
  focused: A = !1
}) {
  const [v, f] = K.useState(null), [b, x] = K.useState(""), [y, _] = K.useState(30), [O, $] = K.useState(""), [ie, I] = K.useState(!1), [je, ye] = K.useState(""), Me = l.deadline ? Date.parse(l.deadline) < Date.now() : !1;
  async function Ze(se) {
    if (se.preventDefault(), ie || !v || !l.requestId) return;
    I(!0), ye("");
    const Ne = { requestId: l.requestId, rationale: b }, M = v === "approve" || v === "deny" ? { kind: "oversight.decide", decision: v === "approve" ? "approved" : "denied", ...Ne } : v === "defer" ? { kind: "oversight.defer", deferMinutes: y, ...Ne } : { kind: "oversight.escalate", targetQueue: O, ...Ne };
    try {
      await Bz(s, u, M), f(null), x(""), ye("Sent. The instance applies it on its next check-in (within about a minute)."), m();
    } catch (L) {
      ye(Uz(L));
    } finally {
      I(!1);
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
      Hg(l.source) ? ` · ${Hg(l.source)}` : "",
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
    l.arguments.length ? /* @__PURE__ */ r.jsx("ul", { className: "hold-arguments", "aria-label": "Arguments", children: l.arguments.map((se, Ne) => /* @__PURE__ */ r.jsx("li", { className: "mono", children: se }, Ne)) }) : null,
    /* @__PURE__ */ r.jsx("p", { className: Me ? "stale-notice" : "hint", children: l.deadline ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      Me ? "Deadline passed " : "Decide by ",
      /* @__PURE__ */ r.jsx(qe, { at: l.deadline }),
      Me ? " — it is denied unless decided; approving is no longer possible." : " — denied automatically if nobody decides."
    ] }) : "No deadline reported." }),
    p ? /* @__PURE__ */ r.jsxs("p", { className: "status", role: "status", children: [
      Lz(p),
      " by ",
      p.requestedBy,
      ": ",
      /* @__PURE__ */ r.jsx(qz, { d: p }),
      " (",
      /* @__PURE__ */ r.jsx(Fg, { at: p.requestedAt }),
      ")"
    ] }) : d ? v ? /* @__PURE__ */ r.jsxs("form", { className: "decision-form", onSubmit: Ze, children: [
      /* @__PURE__ */ r.jsxs("label", { children: [
        "Why? ",
        /* @__PURE__ */ r.jsx("span", { className: "muted", children: "(recorded with the decision)" }),
        /* @__PURE__ */ r.jsx("textarea", { required: !0, maxLength: 2e3, rows: 2, value: b, onChange: (se) => x(se.target.value) })
      ] }),
      v === "defer" ? /* @__PURE__ */ r.jsxs("label", { children: [
        "Extend the deadline by",
        /* @__PURE__ */ r.jsx("select", { value: y, onChange: (se) => _(Number(se.target.value)), children: [15, 30, 60, 240, 1440].map((se) => /* @__PURE__ */ r.jsx("option", { value: se, children: se < 60 ? `${se} minutes` : se === 1440 ? "24 hours" : `${se / 60} hours` }, se)) })
      ] }) : null,
      v === "escalate" ? /* @__PURE__ */ r.jsxs("label", { children: [
        "Review queue",
        /* @__PURE__ */ r.jsx("input", { required: !0, pattern: "[A-Za-z0-9._\\-]{1,80}", placeholder: "e.g. security", value: O, onChange: (se) => $(se.target.value) })
      ] }) : null,
      /* @__PURE__ */ r.jsxs("div", { className: "row", children: [
        /* @__PURE__ */ r.jsx("button", { type: "submit", disabled: ie, className: v === "deny" ? "danger" : void 0, children: ie ? "Sending…" : { approve: "Approve", deny: "Deny", defer: "Defer", escalate: "Escalate" }[v] }),
        /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => f(null), disabled: ie, children: "Cancel" })
      ] })
    ] }) : /* @__PURE__ */ r.jsxs("div", { className: "row decision-actions", children: [
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => f("approve"), disabled: Me, title: Me ? "Past its deadline a hold can only be denied" : void 0, children: "Approve…" }),
      /* @__PURE__ */ r.jsx("button", { type: "button", className: "danger", onClick: () => f("deny"), children: "Deny…" }),
      /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => f("defer"), children: "Defer…" }),
      /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => f("escalate"), children: "Escalate…" })
    ] }) : null,
    je ? /* @__PURE__ */ r.jsx("p", { className: "status", role: "status", children: je }) : null
  ] });
}
function Qz({ data: s, changeSetHref: l = (d) => Pg("change-sets", "changeSet", d) }) {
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
function Kz(s, l) {
  const d = (u) => {
    const p = u === "from" ? "to" : "from", m = /* @__PURE__ */ new Set([l]);
    let A = !0;
    for (; A; ) {
      A = !1;
      for (const v of s) m.has(v[u]) && !m.has(v[p]) && (m.add(v[p]), A = !0);
    }
    return m;
  };
  return /* @__PURE__ */ new Set([...d("from"), ...d("to")]);
}
const Gz = ["Change Set", "Task"];
function Vz(s) {
  const l = [], d = [];
  for (const b of s)
    l.includes(b.from) || l.push(b.from), d.includes(b.to) || d.push(b.to);
  l.sort(), d.sort();
  const u = (b, x) => b.map((y, _) => ({ id: y, row: x, x: 16 + _ * 220, y: 44 + x * 128 })), p = [...u(l, 0), ...u(d, 1)], m = new Map(p.map((b) => [b.id, b])), A = s.map((b, x) => {
    const y = m.get(b.from), _ = m.get(b.to), O = y.x + 90, $ = _.x + 90, ie = (y.y + 30 + _.y) / 2;
    return { ...b, index: x, path: `M${O} ${y.y + 60} C${O} ${ie} ${$} ${ie} ${$} ${_.y}` };
  }), v = Math.max(16 + 220 * Math.max(l.length, d.length, 1), 220);
  return { nodes: p, links: A, width: v, height: 300 };
}
function Zz({ data: s }) {
  const l = K.useId(), [d, u] = K.useState(""), [p, m] = K.useState("");
  if (!s) return /* @__PURE__ */ r.jsx("p", { className: "hint", children: "No lineage in this snapshot." });
  const A = s.edges, v = Vz(A), f = v.nodes.some((x) => x.id === d) ? Kz(A, d) : null, b = v.links.find((x) => String(x.index) === p);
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
    v.nodes.length ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsxs("div", { className: "lineage-controls", children: [
        /* @__PURE__ */ r.jsx("button", { type: "button", disabled: !f, onClick: () => u(""), children: "Clear focus" }),
        /* @__PURE__ */ r.jsx("code", { children: f && d })
      ] }),
      /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
        "A change set over the tasks it binds. ",
        /* @__PURE__ */ r.jsx("code", { children: "promotes" }),
        " anchors a Frog observation by its subject digest; ",
        /* @__PURE__ */ r.jsx("code", { children: "derived_from" }),
        " is an internal task. Select a node to trace it both ways."
      ] }),
      /* @__PURE__ */ r.jsx("div", { className: "lineage-scroll", children: /* @__PURE__ */ r.jsxs("div", { style: { position: "relative", width: v.width, height: v.height }, children: [
        /* @__PURE__ */ r.jsxs("svg", { width: v.width, height: v.height, "aria-hidden": "true", children: [
          /* @__PURE__ */ r.jsx("defs", { children: /* @__PURE__ */ r.jsx("marker", { id: l, markerWidth: "7", markerHeight: "7", refX: "7", refY: "3", orient: "auto", children: /* @__PURE__ */ r.jsx("path", { d: "M0 0L7 3L0 6Z", fill: "context-stroke" }) }) }),
          v.links.map((x) => /* @__PURE__ */ r.jsx(
            "path",
            {
              d: x.path,
              fill: "none",
              stroke: x.kind === "promotes" ? "var(--accent, currentColor)" : "var(--muted)",
              strokeWidth: String(x.index) === p ? 5 : 2,
              strokeDasharray: x.kind === "derived_from" ? "4 4" : void 0,
              opacity: f && (!f.has(x.from) || !f.has(x.to)) ? 0.18 : 1,
              markerEnd: `url(#${l})`,
              onClick: () => m(String(x.index)),
              style: { cursor: "pointer" },
              children: /* @__PURE__ */ r.jsx("title", { children: x.kind })
            },
            x.index
          ))
        ] }),
        Gz.map((x, y) => /* @__PURE__ */ r.jsx("strong", { style: { position: "absolute", left: 4, top: 24 + y * 128 }, hidden: !v.nodes.some((_) => _.row === y), children: x }, x)),
        v.nodes.map((x) => /* @__PURE__ */ r.jsx(
          "button",
          {
            type: "button",
            title: x.id,
            className: "lineage-node",
            "data-dim": !!f && !f.has(x.id),
            style: { left: x.x, top: x.y },
            "aria-pressed": d === x.id,
            onClick: () => u(x.id),
            children: /* @__PURE__ */ r.jsx("code", { children: x.id })
          },
          x.id
        ))
      ] }) }),
      /* @__PURE__ */ r.jsxs("label", { children: [
        "Inspect edge",
        /* @__PURE__ */ r.jsxs("select", { value: b ? String(b.index) : "", onChange: (x) => m(x.target.value), children: [
          /* @__PURE__ */ r.jsx("option", { value: "", children: "—" }),
          v.links.map((x) => /* @__PURE__ */ r.jsxs("option", { value: String(x.index), children: [
            x.index + 1,
            ". ",
            x.from,
            " → ",
            x.to,
            " · ",
            x.kind
          ] }, x.index))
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
        }).map(([x, y]) => /* @__PURE__ */ r.jsxs("div", { children: [
          /* @__PURE__ */ r.jsx("dt", { children: x }),
          /* @__PURE__ */ r.jsx("dd", { children: y ?? "Absent" })
        ] }, x)) }),
        /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Projected read-only from WeftMark. These edges carry no hash, timestamp or signature." }),
        /* @__PURE__ */ r.jsx("div", { className: "lineage-controls", children: [b.from, b.to].map((x) => /* @__PURE__ */ r.jsxs("button", { type: "button", onClick: () => u(x), children: [
          "Focus ",
          x
        ] }, x)) })
      ] })
    ] }) : /* @__PURE__ */ r.jsx("p", { children: "No accepted edges." })
  ] });
}
function $z({ data: s }) {
  const [l, d] = K.useState(""), [u, p] = K.useState("all"), m = Array.from(new Set(s.items.map((v) => v.lane).filter((v) => !!v))), A = s.items.filter((v) => (u === "all" || v.lane === u) && `${v.title ?? ""} ${v.id ?? ""}`.toLowerCase().includes(l.toLowerCase()));
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsxs("div", { className: "work-toolbar", children: [
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("label", { htmlFor: "spine-search", children: "Find a Change Set" }),
        /* @__PURE__ */ r.jsx("input", { id: "spine-search", type: "search", placeholder: "Search by title or ID", value: l, onChange: (v) => d(v.target.value) })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("label", { htmlFor: "spine-lane", children: "Workflow" }),
        /* @__PURE__ */ r.jsxs("select", { id: "spine-lane", value: u, onChange: (v) => p(v.target.value), children: [
          /* @__PURE__ */ r.jsx("option", { value: "all", children: "All stages" }),
          m.map((v) => /* @__PURE__ */ r.jsx("option", { value: v, children: v }, v))
        ] })
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("p", { className: "hint", role: "status", children: [
      A.length,
      " of ",
      s.items.length,
      " Change Sets",
      s.stale ? " · stale data" : ""
    ] }),
    s.items.length === 0 ? /* @__PURE__ */ r.jsx("p", { className: "empty-state", children: s.stale ? "Work is unavailable. Restore the connection and refresh." : "No Change Sets yet. Work created in WeftMark will appear here." }) : A.length === 0 ? /* @__PURE__ */ r.jsxs("p", { className: "empty-state", children: [
      "No Change Sets match these filters.",
      " ",
      /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => {
        d(""), p("all");
      }, children: "Clear filters" })
    ] }) : /* @__PURE__ */ r.jsx("ul", { className: "change-sets", children: A.map((v, f) => {
      var b, x;
      return /* @__PURE__ */ r.jsxs("li", { className: "change-card", children: [
        /* @__PURE__ */ r.jsxs("div", { className: "card-head", children: [
          /* @__PURE__ */ r.jsx("span", { className: "mono", children: v.id ?? "ID unavailable" }),
          /* @__PURE__ */ r.jsx("span", { className: "state-label", children: v.lane ?? "Stage unknown" })
        ] }),
        /* @__PURE__ */ r.jsx("h4", { children: v.title ?? "Untitled Change Set" }),
        /* @__PURE__ */ r.jsxs("dl", { className: "change-facts", children: [
          /* @__PURE__ */ r.jsxs("div", { children: [
            /* @__PURE__ */ r.jsx("dt", { children: "Reported readiness" }),
            /* @__PURE__ */ r.jsx("dd", { children: ((b = v.readiness) == null ? void 0 : b.replaceAll("_", " ")) ?? "Unknown" })
          ] }),
          /* @__PURE__ */ r.jsxs("div", { children: [
            /* @__PURE__ */ r.jsx("dt", { children: "Current evidence" }),
            /* @__PURE__ */ r.jsx("dd", { children: v.evidence.total != null ? `${v.evidence.current ?? "—"} / ${v.evidence.total}` : "Unknown" })
          ] })
        ] }),
        v.attention.length ? /* @__PURE__ */ r.jsx("p", { className: "attention-reason", children: v.attention.map((y) => y.replaceAll("_", " ")).join(" · ") }) : null,
        (x = v.tasks) != null && x.length ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
          "Tasks: ",
          v.tasks.map((y, _) => /* @__PURE__ */ r.jsxs("span", { children: [
            _ ? ", " : "",
            /* @__PURE__ */ r.jsx("span", { className: "mono", children: y.id }),
            y.frog ? " 📋" : ""
          ] }, y.id))
        ] }) : null
      ] }, `${v.id}-${f}`);
    }) }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Projected snapshot, not a mutation surface." })
  ] });
}
function Pz({ source: s, view: l }) {
  var y, _;
  const d = lm(s.instances), [u, p] = K.useState((y = d[0]) == null ? void 0 : y.id), [m, A] = K.useState(0), v = d.find((O) => O.id === u), f = kj(d), b = (O) => /* @__PURE__ */ r.jsxs("option", { value: O.id, children: [
    O.name,
    " · ",
    O.type
  ] }, O.id), x = v && ((_ = s.workspaceHref) == null ? void 0 : _.call(s, v.id, l));
  return /* @__PURE__ */ r.jsxs("div", { className: "live", children: [
    /* @__PURE__ */ r.jsxs("div", { className: "live-bar", children: [
      d.length > 1 ? /* @__PURE__ */ r.jsxs("label", { className: "live-instance", children: [
        "Instance ",
        /* @__PURE__ */ r.jsxs("select", { value: (v == null ? void 0 : v.id) ?? "", onChange: (O) => p(O.target.value), children: [
          !v && /* @__PURE__ */ r.jsx("option", { value: "", children: "Choose instance" }),
          f.map(({ host: O, instances: $ }) => O ? /* @__PURE__ */ r.jsx("optgroup", { label: O, children: $.map(b) }, O) : $.map(b))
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
      x && /* @__PURE__ */ r.jsx("a", { className: "live-open", href: x, children: "Open workspace" }),
      /* @__PURE__ */ r.jsx("button", { className: "iconbtn", "aria-label": "Refresh", title: "Refresh", onClick: () => A((O) => O + 1), children: "↻" })
    ] }),
    (v == null ? void 0 : v.connected) === !0 ? /* @__PURE__ */ r.jsx(Fz, { source: s, id: v.id, view: l }, u + ":" + m) : /* @__PURE__ */ r.jsx(Tu, { tone: "mute", title: "Gateway not available.", detail: "This instance is not connected, so no view can be read." })
  ] });
}
function Tu({ tone: s, title: l, detail: d, at: u }) {
  return /* @__PURE__ */ r.jsxs("div", { className: "notice", "data-tone": s, role: "status", children: [
    /* @__PURE__ */ r.jsx("strong", { children: l }),
    /* @__PURE__ */ r.jsx("p", { children: d }),
    u && /* @__PURE__ */ r.jsxs("p", { className: "notice-at", children: [
      "Observed ",
      /* @__PURE__ */ r.jsx("time", { dateTime: u, children: Xz(u) })
    ] })
  ] });
}
const Xz = (s) => {
  const l = new Date(s);
  return isNaN(l.getTime()) ? s : l.toISOString().replace("T", " ").replace(/:\d\d\.\d+Z$/, " UTC");
}, Iz = { oversight: "Oversight", "frog-kanban": "Frog", evidence: "Evidence", provenance: "Lineage", "change-sets": "Change sets" }, Jz = {
  unavailable: (s) => ({ tone: "mute", title: `${s} not available.`, detail: "The host returned no readable view. Nothing is inferred from the silence." }),
  malformed: (s) => ({ tone: "crit", title: `${s} refused.`, detail: "The view did not match its schema or failed validation, so it is not shown." }),
  "not-configured": () => ({ tone: "mute", title: "Frog is not configured on this host.", detail: "The gateway reports no Frog backend. Tasks appear here once one is exposed." }),
  "source-down": () => ({ tone: "warn", title: "Frog backend unavailable.", detail: "The gateway could not read Frog just now. Retry with ↻." }),
  stale: (s) => ({ tone: "warn", title: `${s} is stale.`, detail: "The host marked this snapshot stale, so it is not shown as current." }),
  old: (s) => ({ tone: "warn", title: `${s} is too old.`, detail: "The snapshot is older than its freshness window. Refresh, or check that the host is still observing." }),
  future: (s) => ({ tone: "crit", title: `${s} is from the future.`, detail: "Its timestamp is ahead of this clock, so it is not trusted. Check clock sync." }),
  incomplete: (s) => ({ tone: "warn", title: `${s} is incomplete.`, detail: "Counts or readiness did not add up, so the view is withheld rather than shown partially." })
};
function Fz({ source: s, id: l, view: d }) {
  const [u, p] = K.useState(), [m, A] = K.useState(Date.now);
  if (K.useEffect(() => {
    const x = new AbortController();
    s.read(l, d, x.signal).then(
      (_) => {
        x.signal.aborted || (A(Date.now()), p(_));
      },
      () => {
        x.signal.aborted || p(null);
      }
    );
    const y = setInterval(() => A(Date.now()), 1e3);
    return () => {
      x.abort(), clearInterval(y);
    };
  }, [s, l, d]), u === void 0) return /* @__PURE__ */ r.jsx("p", { className: "notice-loading", role: "status", children: "Loading…" });
  const v = jj(u, d, m);
  if (v.kind === "ephor-off") return /* @__PURE__ */ r.jsx(
    Tu,
    {
      tone: "mute",
      title: "Ephor not available.",
      detail: "Oversight holds come from Ephor, which is opt-in on this instance. Nothing can be held without it.",
      at: v.observedAt
    }
  );
  if (v.kind === "gap") return /* @__PURE__ */ r.jsx(Tu, { ...Jz[v.reason](Iz[d]), at: v.observedAt });
  const f = v.data, b = s.changeSetHref && ((x) => s.changeSetHref(l, x));
  return d === "evidence" ? /* @__PURE__ */ r.jsx(Qz, { data: f, changeSetHref: b }) : d === "change-sets" ? /* @__PURE__ */ r.jsx($z, { data: f }) : d === "provenance" ? /* @__PURE__ */ r.jsx(Zz, { data: f }) : d === "frog-kanban" ? /* @__PURE__ */ r.jsx(Wg, { data: f, deepLink: !1 }) : /* @__PURE__ */ r.jsx(Hz, { id: l, data: f, canDecide: !1, hasPasskey: !1, decisions: [], onDecided: () => {
  } });
}
const Wz = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Live: Pz
}, Symbol.toStringTag, { value: "Module" }));
export {
  rC as VERSION,
  sC as mountAttentionInbox,
  nC as mountDailyAgenda,
  eC as mountFrogBoard,
  iC as mountHandoffs,
  oC as mountOperatorShell,
  tC as mountPreservationInventory,
  aC as mountRuntimeInventory
};
