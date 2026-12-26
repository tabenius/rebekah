function jh(o) {
  return o && o.__esModule && Object.prototype.hasOwnProperty.call(o, "default") ? o.default : o;
}
var Nf = { exports: {} }, ru = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var um;
function Mh() {
  if (um) return ru;
  um = 1;
  var o = Symbol.for("react.transitional.element"), N = Symbol.for("react.fragment");
  function E(d, D, j) {
    var q = null;
    if (j !== void 0 && (q = "" + j), D.key !== void 0 && (q = "" + D.key), "key" in D) {
      j = {};
      for (var P in D)
        P !== "key" && (j[P] = D[P]);
    } else j = D;
    return D = j.ref, {
      $$typeof: o,
      type: d,
      key: q,
      ref: D !== void 0 ? D : null,
      props: j
    };
  }
  return ru.Fragment = N, ru.jsx = E, ru.jsxs = E, ru;
}
var im;
function Ch() {
  return im || (im = 1, Nf.exports = Mh()), Nf.exports;
}
var r = Ch(), Of = { exports: {} }, V = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var cm;
function Dh() {
  if (cm) return V;
  cm = 1;
  var o = Symbol.for("react.transitional.element"), N = Symbol.for("react.portal"), E = Symbol.for("react.fragment"), d = Symbol.for("react.strict_mode"), D = Symbol.for("react.profiler"), j = Symbol.for("react.consumer"), q = Symbol.for("react.context"), P = Symbol.for("react.forward_ref"), it = Symbol.for("react.suspense"), gt = Symbol.for("react.memo"), R = Symbol.for("react.lazy"), x = Symbol.for("react.activity"), Y = Symbol.for("react.view_transition"), Et = Symbol.iterator;
  function Bt(s) {
    return s === null || typeof s != "object" ? null : (s = Et && s[Et] || s["@@iterator"], typeof s == "function" ? s : null);
  }
  var vt = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, tt = Object.assign, na = {};
  function Ht(s, T, _) {
    this.props = s, this.context = T, this.refs = na, this.updater = _ || vt;
  }
  Ht.prototype.isReactComponent = {}, Ht.prototype.setState = function(s, T) {
    if (typeof s != "object" && typeof s != "function" && s != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, s, T, "setState");
  }, Ht.prototype.forceUpdate = function(s) {
    this.updater.enqueueForceUpdate(this, s, "forceUpdate");
  };
  function le() {
  }
  le.prototype = Ht.prototype;
  function Na(s, T, _) {
    this.props = s, this.context = T, this.refs = na, this.updater = _ || vt;
  }
  var da = Na.prototype = new le();
  da.constructor = Na, tt(da, Ht.prototype), da.isPureReactComponent = !0;
  var _t = Array.isArray;
  function L() {
  }
  var lt = { H: null, A: null, T: null, S: null }, ga = Object.prototype.hasOwnProperty;
  function It(s, T, _) {
    var U = _.ref;
    return {
      $$typeof: o,
      type: s,
      key: T,
      ref: U !== void 0 ? U : null,
      props: _
    };
  }
  function ua(s, T) {
    return It(s.type, T, s.props);
  }
  function Zt(s) {
    return typeof s == "object" && s !== null && s.$$typeof === o;
  }
  function Ha(s) {
    var T = { "=": "=0", ":": "=2" };
    return "$" + s.replace(/[=:]/g, function(_) {
      return T[_];
    });
  }
  var k = /\/+/g;
  function Ct(s, T) {
    return typeof s == "object" && s !== null && s.key != null ? Ha("" + s.key) : T.toString(36);
  }
  function M(s) {
    switch (s.status) {
      case "fulfilled":
        return s.value;
      case "rejected":
        throw s.reason;
      default:
        switch (typeof s.status == "string" ? s.then(L, L) : (s.status = "pending", s.then(
          function(T) {
            s.status === "pending" && (s.status = "fulfilled", s.value = T);
          },
          function(T) {
            s.status === "pending" && (s.status = "rejected", s.reason = T);
          }
        )), s.status) {
          case "fulfilled":
            return s.value;
          case "rejected":
            throw s.reason;
        }
    }
    throw s;
  }
  function G(s, T, _, U, ut) {
    var ct = typeof s;
    (ct === "undefined" || ct === "boolean") && (s = null);
    var ft = !1;
    if (s === null) ft = !0;
    else
      switch (ct) {
        case "bigint":
        case "string":
        case "number":
          ft = !0;
          break;
        case "object":
          switch (s.$$typeof) {
            case o:
            case N:
              ft = !0;
              break;
            case R:
              return ft = s._init, G(
                ft(s._payload),
                T,
                _,
                U,
                ut
              );
          }
      }
    if (ft)
      return ut = ut(s), ft = U === "" ? "." + Ct(s, 0) : U, _t(ut) ? (_ = "", ft != null && (_ = ft.replace(k, "$&/") + "/"), G(ut, T, _, "", function(ne) {
        return ne;
      })) : ut != null && (Zt(ut) && (ut = ua(
        ut,
        _ + (ut.key == null || s && s.key === ut.key ? "" : ("" + ut.key).replace(
          k,
          "$&/"
        ) + "/") + ft
      )), T.push(ut)), 1;
    ft = 0;
    var H = U === "" ? "." : U + ":";
    if (_t(s))
      for (var Z = 0; Z < s.length; Z++)
        U = s[Z], ct = H + Ct(U, Z), ft += G(
          U,
          T,
          _,
          ct,
          ut
        );
    else if (Z = Bt(s), typeof Z == "function")
      for (s = Z.call(s), Z = 0; !(U = s.next()).done; )
        U = U.value, ct = H + Ct(U, Z++), ft += G(
          U,
          T,
          _,
          ct,
          ut
        );
    else if (ct === "object") {
      if (typeof s.then == "function")
        return G(
          M(s),
          T,
          _,
          U,
          ut
        );
      throw T = String(s), Error(
        "Objects are not valid as a React child (found: " + (T === "[object Object]" ? "object with keys {" + Object.keys(s).join(", ") + "}" : T) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ft;
  }
  function Q(s, T, _) {
    if (s == null) return s;
    var U = [], ut = 0;
    return G(s, U, "", "", function(ct) {
      return T.call(_, ct, ut++);
    }), U;
  }
  function st(s) {
    if (s._status === -1) {
      var T = s._result, _ = T();
      _.then(
        function(U) {
          (s._status === 0 || s._status === -1) && (s._status = 1, s._result = U, _.status === void 0 && (_.status = "fulfilled", _.value = U));
        },
        function(U) {
          (s._status === 0 || s._status === -1) && (s._status = 2, s._result = U, _.status === void 0 && (_.status = "rejected", _.reason = U));
        }
      ), s._status === -1 && (s._status = 0, s._result = _);
    }
    if (s._status === 1) return s._result.default;
    throw s._result;
  }
  var $ = typeof reportError == "function" ? reportError : function(s) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var T = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof s == "object" && s !== null && typeof s.message == "string" ? String(s.message) : String(s),
        error: s
      });
      if (!window.dispatchEvent(T)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", s);
      return;
    }
    console.error(s);
  };
  function ma(s) {
    var T = lt.T, _ = {};
    _.types = T !== null ? T.types : null, lt.T = _;
    try {
      var U = s(), ut = lt.S;
      ut !== null && ut(_, U), typeof U == "object" && U !== null && typeof U.then == "function" && U.then(L, $);
    } catch (ct) {
      $(ct);
    } finally {
      T !== null && _.types !== null && (T.types = _.types), lt.T = T;
    }
  }
  function qa(s) {
    var T = lt.T;
    if (T !== null) {
      var _ = T.types;
      _ === null ? T.types = [s] : _.indexOf(s) === -1 && _.push(s);
    } else ma(qa.bind(null, s));
  }
  var O = {
    map: Q,
    forEach: function(s, T, _) {
      Q(
        s,
        function() {
          T.apply(this, arguments);
        },
        _
      );
    },
    count: function(s) {
      var T = 0;
      return Q(s, function() {
        T++;
      }), T;
    },
    toArray: function(s) {
      return Q(s, function(T) {
        return T;
      }) || [];
    },
    only: function(s) {
      if (!Zt(s))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return s;
    }
  };
  return V.Activity = x, V.Children = O, V.Component = Ht, V.Fragment = E, V.Profiler = D, V.PureComponent = Na, V.StrictMode = d, V.Suspense = it, V.ViewTransition = Y, V.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = lt, V.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(s) {
      return lt.H.useMemoCache(s);
    }
  }, V.addTransitionType = qa, V.cache = function(s) {
    return function() {
      return s.apply(null, arguments);
    };
  }, V.cacheSignal = function() {
    return null;
  }, V.cloneElement = function(s, T, _) {
    if (s == null)
      throw Error(
        "The argument must be a React element, but you passed " + s + "."
      );
    var U = tt({}, s.props), ut = s.key;
    if (T != null)
      for (ct in T.key !== void 0 && (ut = "" + T.key), T)
        !ga.call(T, ct) || ct === "key" || ct === "__self" || ct === "__source" || ct === "ref" && T.ref === void 0 || (U[ct] = T[ct]);
    var ct = arguments.length - 2;
    if (ct === 1) U.children = _;
    else if (1 < ct) {
      for (var ft = Array(ct), H = 0; H < ct; H++)
        ft[H] = arguments[H + 2];
      U.children = ft;
    }
    return It(s.type, ut, U);
  }, V.createContext = function(s) {
    return s = {
      $$typeof: q,
      _currentValue: s,
      _currentValue2: s,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, s.Provider = s, s.Consumer = {
      $$typeof: j,
      _context: s
    }, s;
  }, V.createElement = function(s, T, _) {
    var U, ut = {}, ct = null;
    if (T != null)
      for (U in T.key !== void 0 && (ct = "" + T.key), T)
        ga.call(T, U) && U !== "key" && U !== "__self" && U !== "__source" && (ut[U] = T[U]);
    var ft = arguments.length - 2;
    if (ft === 1) ut.children = _;
    else if (1 < ft) {
      for (var H = Array(ft), Z = 0; Z < ft; Z++)
        H[Z] = arguments[Z + 2];
      ut.children = H;
    }
    if (s && s.defaultProps)
      for (U in ft = s.defaultProps, ft)
        ut[U] === void 0 && (ut[U] = ft[U]);
    return It(s, ct, ut);
  }, V.createRef = function() {
    return { current: null };
  }, V.forwardRef = function(s) {
    return { $$typeof: P, render: s };
  }, V.isValidElement = Zt, V.lazy = function(s) {
    return {
      $$typeof: R,
      _payload: { _status: -1, _result: s },
      _init: st
    };
  }, V.memo = function(s, T) {
    return {
      $$typeof: gt,
      type: s,
      compare: T === void 0 ? null : T
    };
  }, V.startTransition = ma, V.unstable_useCacheRefresh = function() {
    return lt.H.useCacheRefresh();
  }, V.use = function(s) {
    return lt.H.use(s);
  }, V.useActionState = function(s, T, _) {
    return lt.H.useActionState(s, T, _);
  }, V.useCallback = function(s, T) {
    return lt.H.useCallback(s, T);
  }, V.useContext = function(s) {
    return lt.H.useContext(s);
  }, V.useDebugValue = function() {
  }, V.useDeferredValue = function(s, T) {
    return lt.H.useDeferredValue(s, T);
  }, V.useEffect = function(s, T) {
    return lt.H.useEffect(s, T);
  }, V.useEffectEvent = function(s) {
    return lt.H.useEffectEvent(s);
  }, V.useId = function() {
    return lt.H.useId();
  }, V.useImperativeHandle = function(s, T, _) {
    return lt.H.useImperativeHandle(s, T, _);
  }, V.useInsertionEffect = function(s, T) {
    return lt.H.useInsertionEffect(s, T);
  }, V.useLayoutEffect = function(s, T) {
    return lt.H.useLayoutEffect(s, T);
  }, V.useMemo = function(s, T) {
    return lt.H.useMemo(s, T);
  }, V.useOptimistic = function(s, T) {
    return lt.H.useOptimistic(s, T);
  }, V.useReducer = function(s, T, _) {
    return lt.H.useReducer(s, T, _);
  }, V.useRef = function(s) {
    return lt.H.useRef(s);
  }, V.useState = function(s) {
    return lt.H.useState(s);
  }, V.useSyncExternalStore = function(s, T, _) {
    return lt.H.useSyncExternalStore(
      s,
      T,
      _
    );
  }, V.useTransition = function() {
    return lt.H.useTransition();
  }, V.version = "19.3.0", V;
}
var rm;
function wf() {
  return rm || (rm = 1, Of.exports = Dh()), Of.exports;
}
var bt = wf();
const Om = /* @__PURE__ */ jh(bt);
var Af = { exports: {} }, fu = {}, jf = { exports: {} }, Mf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var fm;
function wh() {
  return fm || (fm = 1, (function(o) {
    function N(M, G) {
      var Q = M.length;
      M.push(G);
      t: for (; 0 < Q; ) {
        var st = Q - 1 >>> 1, $ = M[st];
        if (0 < D($, G))
          M[st] = G, M[Q] = $, Q = st;
        else break t;
      }
    }
    function E(M) {
      return M.length === 0 ? null : M[0];
    }
    function d(M) {
      if (M.length === 0) return null;
      var G = M[0], Q = M.pop();
      if (Q !== G) {
        M[0] = Q;
        t: for (var st = 0, $ = M.length, ma = $ >>> 1; st < ma; ) {
          var qa = 2 * (st + 1) - 1, O = M[qa], s = qa + 1, T = M[s];
          if (0 > D(O, Q))
            s < $ && 0 > D(T, O) ? (M[st] = T, M[s] = Q, st = s) : (M[st] = O, M[qa] = Q, st = qa);
          else if (s < $ && 0 > D(T, Q))
            M[st] = T, M[s] = Q, st = s;
          else break t;
        }
      }
      return G;
    }
    function D(M, G) {
      var Q = M.sortIndex - G.sortIndex;
      return Q !== 0 ? Q : M.id - G.id;
    }
    if (o.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var j = performance;
      o.unstable_now = function() {
        return j.now();
      };
    } else {
      var q = Date, P = q.now();
      o.unstable_now = function() {
        return q.now() - P;
      };
    }
    var it = [], gt = [], R = 1, x = null, Y = 3, Et = !1, Bt = !1, vt = !1, tt = !1, na = typeof setTimeout == "function" ? setTimeout : null, Ht = typeof clearTimeout == "function" ? clearTimeout : null, le = typeof setImmediate < "u" ? setImmediate : null;
    function Na(M) {
      for (var G = E(gt); G !== null; ) {
        if (G.callback === null) d(gt);
        else if (G.startTime <= M)
          d(gt), G.sortIndex = G.expirationTime, N(it, G);
        else break;
        G = E(gt);
      }
    }
    function da(M) {
      if (vt = !1, Na(M), !Bt)
        if (E(it) !== null)
          Bt = !0, _t || (_t = !0, Zt());
        else {
          var G = E(gt);
          G !== null && Ct(da, G.startTime - M);
        }
    }
    var _t = !1, L = -1, lt = 5, ga = -1;
    function It() {
      return tt ? !0 : !(o.unstable_now() - ga < lt);
    }
    function ua() {
      if (tt = !1, _t) {
        var M = o.unstable_now();
        ga = M;
        var G = !0;
        try {
          t: {
            Bt = !1, vt && (vt = !1, Ht(L), L = -1), Et = !0;
            var Q = Y;
            try {
              a: {
                for (Na(M), x = E(it); x !== null && !(x.expirationTime > M && It()); ) {
                  var st = x.callback;
                  if (typeof st == "function") {
                    x.callback = null, Y = x.priorityLevel;
                    var $ = st(
                      x.expirationTime <= M
                    );
                    if (M = o.unstable_now(), typeof $ == "function") {
                      x.callback = $, Na(M), G = !0;
                      break a;
                    }
                    x === E(it) && d(it), Na(M);
                  } else d(it);
                  x = E(it);
                }
                if (x !== null) G = !0;
                else {
                  var ma = E(gt);
                  ma !== null && Ct(
                    da,
                    ma.startTime - M
                  ), G = !1;
                }
              }
              break t;
            } finally {
              x = null, Y = Q, Et = !1;
            }
            G = void 0;
          }
        } finally {
          G ? Zt() : _t = !1;
        }
      }
    }
    var Zt;
    if (typeof le == "function")
      Zt = function() {
        le(ua);
      };
    else if (typeof MessageChannel < "u") {
      var Ha = new MessageChannel(), k = Ha.port2;
      Ha.port1.onmessage = ua, Zt = function() {
        k.postMessage(null);
      };
    } else
      Zt = function() {
        na(ua, 0);
      };
    function Ct(M, G) {
      L = na(function() {
        M(o.unstable_now());
      }, G);
    }
    o.unstable_IdlePriority = 5, o.unstable_ImmediatePriority = 1, o.unstable_LowPriority = 4, o.unstable_NormalPriority = 3, o.unstable_Profiling = null, o.unstable_UserBlockingPriority = 2, o.unstable_cancelCallback = function(M) {
      M.callback = null;
    }, o.unstable_forceFrameRate = function(M) {
      0 > M || 125 < M ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : lt = 0 < M ? Math.floor(1e3 / M) : 5;
    }, o.unstable_getCurrentPriorityLevel = function() {
      return Y;
    }, o.unstable_next = function(M) {
      switch (Y) {
        case 1:
        case 2:
        case 3:
          var G = 3;
          break;
        default:
          G = Y;
      }
      var Q = Y;
      Y = G;
      try {
        return M();
      } finally {
        Y = Q;
      }
    }, o.unstable_requestPaint = function() {
      tt = !0;
    }, o.unstable_runWithPriority = function(M, G) {
      switch (M) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          M = 3;
      }
      var Q = Y;
      Y = M;
      try {
        return G();
      } finally {
        Y = Q;
      }
    }, o.unstable_scheduleCallback = function(M, G, Q) {
      var st = o.unstable_now();
      switch (typeof Q == "object" && Q !== null ? (Q = Q.delay, Q = typeof Q == "number" && 0 < Q ? st + Q : st) : Q = st, M) {
        case 1:
          var $ = -1;
          break;
        case 2:
          $ = 250;
          break;
        case 5:
          $ = 1073741823;
          break;
        case 4:
          $ = 1e4;
          break;
        default:
          $ = 5e3;
      }
      return $ = Q + $, M = {
        id: R++,
        callback: G,
        priorityLevel: M,
        startTime: Q,
        expirationTime: $,
        sortIndex: -1
      }, Q > st ? (M.sortIndex = Q, N(gt, M), E(it) === null && M === E(gt) && (vt ? (Ht(L), L = -1) : vt = !0, Ct(da, Q - st))) : (M.sortIndex = $, N(it, M), Bt || Et || (Bt = !0, _t || (_t = !0, Zt()))), M;
    }, o.unstable_shouldYield = It, o.unstable_wrapCallback = function(M) {
      var G = Y;
      return function() {
        var Q = Y;
        Y = G;
        try {
          return M.apply(this, arguments);
        } finally {
          Y = Q;
        }
      };
    };
  })(Mf)), Mf;
}
var om;
function Uh() {
  return om || (om = 1, jf.exports = wh()), jf.exports;
}
var Cf = { exports: {} }, Wt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var sm;
function Rh() {
  if (sm) return Wt;
  sm = 1;
  var o = wf();
  function N(R) {
    var x = "https://react.dev/errors/" + R;
    if (1 < arguments.length) {
      x += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var Y = 2; Y < arguments.length; Y++)
        x += "&args[]=" + encodeURIComponent(arguments[Y]);
    }
    return "Minified React error #" + R + "; visit " + x + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function E() {
  }
  var d = {
    d: {
      f: E,
      r: function() {
        throw Error(N(522));
      },
      D: E,
      C: E,
      L: E,
      m: E,
      X: E,
      S: E,
      M: E
    },
    p: 0,
    findDOMNode: null
  }, D = Symbol.for("react.portal"), j = Symbol.for("react.recoverable"), q = Symbol.for("react.optimistic_key");
  function P(R, x, Y) {
    var Et = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: D,
      key: Et == null ? null : Et === q ? q : "" + Et,
      children: R,
      containerInfo: x,
      implementation: Y
    };
  }
  var it = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function gt(R, x) {
    if (R === "font") return "";
    if (typeof x == "string")
      return x === "use-credentials" ? x : "";
  }
  return Wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = d, Wt.browser = function(R) {
    return { $$typeof: j, _reason: R };
  }, Wt.createPortal = function(R, x) {
    var Y = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!x || x.nodeType !== 1 && x.nodeType !== 9 && x.nodeType !== 11)
      throw Error(N(299));
    return P(R, x, null, Y);
  }, Wt.flushSync = function(R) {
    var x = it.T, Y = d.p;
    try {
      if (it.T = null, d.p = 2, R) return R();
    } finally {
      it.T = x, d.p = Y, d.d.f();
    }
  }, Wt.preconnect = function(R, x) {
    typeof R == "string" && (x ? (x = x.crossOrigin, x = typeof x == "string" ? x === "use-credentials" ? x : "" : void 0) : x = null, d.d.C(R, x));
  }, Wt.prefetchDNS = function(R) {
    typeof R == "string" && d.d.D(R);
  }, Wt.preinit = function(R, x) {
    if (typeof R == "string" && x && typeof x.as == "string") {
      var Y = x.as, Et = gt(Y, x.crossOrigin), Bt = typeof x.integrity == "string" ? x.integrity : void 0, vt = typeof x.fetchPriority == "string" ? x.fetchPriority : void 0;
      Y === "style" ? d.d.S(
        R,
        typeof x.precedence == "string" ? x.precedence : void 0,
        {
          crossOrigin: Et,
          integrity: Bt,
          fetchPriority: vt
        }
      ) : Y === "script" && d.d.X(R, {
        crossOrigin: Et,
        integrity: Bt,
        fetchPriority: vt,
        nonce: typeof x.nonce == "string" ? x.nonce : void 0
      });
    }
  }, Wt.preinitModule = function(R, x) {
    if (typeof R == "string")
      if (typeof x == "object" && x !== null) {
        if (x.as == null || x.as === "script") {
          var Y = gt(
            x.as,
            x.crossOrigin
          );
          d.d.M(R, {
            crossOrigin: Y,
            integrity: typeof x.integrity == "string" ? x.integrity : void 0,
            nonce: typeof x.nonce == "string" ? x.nonce : void 0,
            fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0
          });
        }
      } else x == null && d.d.M(R);
  }, Wt.preload = function(R, x) {
    if (typeof R == "string" && typeof x == "object" && x !== null && typeof x.as == "string") {
      var Y = x.as, Et = gt(Y, x.crossOrigin);
      d.d.L(R, Y, {
        crossOrigin: Et,
        integrity: typeof x.integrity == "string" ? x.integrity : void 0,
        nonce: typeof x.nonce == "string" ? x.nonce : void 0,
        type: typeof x.type == "string" ? x.type : void 0,
        fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0,
        referrerPolicy: typeof x.referrerPolicy == "string" ? x.referrerPolicy : void 0,
        imageSrcSet: typeof x.imageSrcSet == "string" ? x.imageSrcSet : void 0,
        imageSizes: typeof x.imageSizes == "string" ? x.imageSizes : void 0,
        media: typeof x.media == "string" ? x.media : void 0
      });
    }
  }, Wt.preloadModule = function(R, x) {
    if (typeof R == "string")
      if (x) {
        var Y = gt(x.as, x.crossOrigin);
        d.d.m(R, {
          as: typeof x.as == "string" && x.as !== "script" ? x.as : void 0,
          crossOrigin: Y,
          integrity: typeof x.integrity == "string" ? x.integrity : void 0,
          nonce: typeof x.nonce == "string" ? x.nonce : void 0,
          fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0
        });
      } else d.d.m(R);
  }, Wt.requestFormReset = function(R) {
    d.d.r(R);
  }, Wt.unstable_batchedUpdates = function(R, x) {
    return R(x);
  }, Wt.useFormState = function(R, x, Y) {
    return it.H.useFormState(R, x, Y);
  }, Wt.useFormStatus = function() {
    return it.H.useHostTransitionStatus();
  }, Wt.version = "19.3.0", Wt;
}
var dm;
function Hh() {
  if (dm) return Cf.exports;
  dm = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (N) {
        console.error(N);
      }
  }
  return o(), Cf.exports = Rh(), Cf.exports;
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
var gm;
function qh() {
  if (gm) return fu;
  gm = 1;
  var o = Uh(), N = wf(), E = Hh();
  function d(t) {
    var a = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      a += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        a += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + t + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function D(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function j(t) {
    for (var a = t, e = a; e && !e.alternate; )
      a = e, (a.flags & 4098) !== 0 && (t = a.return), e = a.return;
    for (; a.return; ) a = a.return;
    return a.tag === 3 ? t : null;
  }
  function q(t) {
    if (t.tag === 13) {
      var a = t.memoizedState;
      if (a === null && (t = t.alternate, t !== null && (a = t.memoizedState)), a !== null) return a.dehydrated;
    }
    return null;
  }
  function P(t) {
    if (t.tag === 31) {
      var a = t.memoizedState;
      if (a === null && (t = t.alternate, t !== null && (a = t.memoizedState)), a !== null) return a.dehydrated;
    }
    return null;
  }
  function it(t) {
    if (j(t) !== t)
      throw Error(d(188));
  }
  function gt(t) {
    var a = t.alternate;
    if (!a) {
      if (a = j(t), a === null) throw Error(d(188));
      return a !== t ? null : t;
    }
    for (var e = t, l = a; ; ) {
      var n = e.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (l = n.return, l !== null) {
          e = l;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === e) return it(n), t;
          if (u === l) return it(n), a;
          u = u.sibling;
        }
        throw Error(d(188));
      }
      if (e.return !== l.return) e = n, l = u;
      else {
        for (var i = !1, c = n.child; c; ) {
          if (c === e) {
            i = !0, e = n, l = u;
            break;
          }
          if (c === l) {
            i = !0, l = n, e = u;
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = u.child; c; ) {
            if (c === e) {
              i = !0, e = u, l = n;
              break;
            }
            if (c === l) {
              i = !0, l = u, e = n;
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(d(189));
        }
      }
      if (e.alternate !== l) throw Error(d(190));
    }
    if (e.tag !== 3) throw Error(d(188));
    return e.stateNode.current === e ? t : a;
  }
  function R(t) {
    var a = t.tag;
    if (a === 5 || a === 26 || a === 27 || a === 6) return t;
    for (t = t.child; t !== null; ) {
      if (a = R(t), a !== null) return a;
      t = t.sibling;
    }
    return null;
  }
  function x(t, a, e, l, n, u) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && e(t, l, n, u) || (t.tag !== 22 || t.memoizedState === null) && (a || t.tag !== 5 && t.tag !== 27) && x(
        t.child,
        a,
        e,
        l,
        n,
        u
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function Y(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function Et(t) {
    var a = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (a = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return a;
  }
  function Bt(t) {
    var a = [null, null], e = Y(t);
    return e === null || vt(
      a,
      t,
      e.child,
      { foundSelf: !1 }
    ), a;
  }
  function vt(t, a, e, l) {
    for (; e !== null; ) {
      if (e === a) l.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (l.foundSelf) return t[1] = e, !0;
        t[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && vt(
        t,
        a,
        e.child,
        l
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function tt(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(d(559));
    }
  }
  var na = null, Ht = null;
  function le(t, a, e) {
    return t === e ? !0 : t === a ? (na = t, !0) : !1;
  }
  function Na(t, a, e) {
    return t === e ? (Ht = t, !1) : t === a ? (Ht !== null && (na = t), !0) : !1;
  }
  function da(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function _t(t, a, e) {
    for (var l = 0, n = t; n; n = e(n)) l++;
    n = 0;
    for (var u = a; u; u = e(u)) n++;
    for (; 0 < l - n; ) t = e(t), l--;
    for (; 0 < n - l; ) a = e(a), n--;
    for (; l--; ) {
      if (t === a || a !== null && t === a.alternate)
        return t;
      t = e(t), a = e(a);
    }
    return null;
  }
  var L = Object.assign, lt = Symbol.for("react.element"), ga = Symbol.for("react.transitional.element"), It = Symbol.for("react.portal"), ua = Symbol.for("react.fragment"), Zt = Symbol.for("react.strict_mode"), Ha = Symbol.for("react.profiler"), k = Symbol.for("react.consumer"), Ct = Symbol.for("react.context"), M = Symbol.for("react.forward_ref"), G = Symbol.for("react.suspense"), Q = Symbol.for("react.suspense_list"), st = Symbol.for("react.memo"), $ = Symbol.for("react.lazy"), ma = Symbol.for("react.activity"), qa = Symbol.for("react.legacy_hidden"), O = Symbol.for("react.memo_cache_sentinel"), s = Symbol.for("react.view_transition"), T = Symbol.for("react.recoverable"), _ = Symbol.iterator;
  function U(t) {
    return t === null || typeof t != "object" ? null : (t = _ && t[_] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var ut = Symbol.for("react.client.reference");
  function ct(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === ut ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case ua:
        return "Fragment";
      case Ha:
        return "Profiler";
      case Zt:
        return "StrictMode";
      case G:
        return "Suspense";
      case Q:
        return "SuspenseList";
      case ma:
        return "Activity";
      case s:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case It:
          return "Portal";
        case Ct:
          return t.displayName || "Context";
        case k:
          return (t._context.displayName || "Context") + ".Consumer";
        case M:
          var a = t.render;
          return t = t.displayName, t || (t = a.displayName || a.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case st:
          return a = t.displayName || null, a !== null ? a : ct(t.type) || "Memo";
        case $:
          a = t._payload, t = t._init;
          try {
            return ct(t(a));
          } catch {
          }
      }
    return null;
  }
  var ft = Array.isArray, H = N.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Z = E.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ne = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Vi = [], Sl = -1;
  function Va(t) {
    return { current: t };
  }
  function Vt(t) {
    0 > Sl || (t.current = Vi[Sl], Vi[Sl] = null, Sl--);
  }
  function zt(t, a) {
    Sl++, Vi[Sl] = t.current, t.current = a;
  }
  var La = Va(null), mn = Va(null), xe = Va(null), su = Va(null);
  function du(t, a) {
    switch (zt(xe, a), zt(mn, t), zt(La, null), a.nodeType) {
      case 9:
      case 11:
        t = (t = a.documentElement) && (t = t.namespaceURI) ? mg(t) : 0;
        break;
      default:
        if (t = a.tagName, a = a.namespaceURI)
          a = mg(a), t = pg(a, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    Vt(La), zt(La, t);
  }
  function Tl() {
    Vt(La), Vt(mn), Vt(xe);
  }
  function Li(t) {
    var a = t.memoizedState;
    a !== null && (sn._currentValue = a.memoizedState, zt(su, t)), a = La.current;
    var e = pg(a, t.type);
    a !== e && (zt(mn, t), zt(La, e));
  }
  function gu(t) {
    mn.current === t && (Vt(La), Vt(mn)), su.current === t && (Vt(su), sn._currentValue = ne);
  }
  var Ki, Uf;
  function ze(t) {
    if (Ki === void 0)
      try {
        throw Error();
      } catch (e) {
        var a = e.stack.trim().match(/\n( *(at )?)/);
        Ki = a && a[1] || "", Uf = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Ki + t + Uf;
  }
  var Ji = !1;
  function ki(t, a) {
    if (!t || Ji) return "";
    Ji = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (a) {
              var S = function() {
                throw Error();
              };
              if (Object.defineProperty(S.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(S, []);
                } catch (A) {
                  var m = A;
                }
                Reflect.construct(t, [], S);
              } else {
                try {
                  S.call();
                } catch (A) {
                  m = A;
                }
                S = !1;
                try {
                  var y = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), S = !0, new t();
                } finally {
                  S && (y !== void 0 ? Object.defineProperty(t.prototype, "props", y) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (A) {
                m = A;
              }
              (S = t()) && typeof S.catch == "function" && S.catch(function() {
              });
            }
          } catch (A) {
            if (A && m && typeof A.stack == "string")
              return [A.stack, m.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = l.DetermineComponentFrameRoot(), i = u[0], c = u[1];
      if (i && c) {
        var f = i.split(`
`), h = c.split(`
`);
        for (n = l = 0; l < f.length && !f[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; n < h.length && !h[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (l === f.length || n === h.length)
          for (l = f.length - 1, n = h.length - 1; 1 <= l && 0 <= n && f[l] !== h[n]; )
            n--;
        for (; 1 <= l && 0 <= n; l--, n--)
          if (f[l] !== h[n]) {
            if (l !== 1 || n !== 1)
              do
                if (l--, n--, 0 > n || f[l] !== h[n]) {
                  var b = `
` + f[l].replace(" at new ", " at ");
                  return t.displayName && b.includes("<anonymous>") && (b = b.replace("<anonymous>", t.displayName)), b;
                }
              while (1 <= l && 0 <= n);
            break;
          }
      }
    } finally {
      Ji = !1, Error.prepareStackTrace = e;
    }
    return (e = t ? t.displayName || t.name : "") ? ze(e) : "";
  }
  function wm(t, a) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return ze(t.type);
      case 16:
        return ze("Lazy");
      case 13:
        return t.child !== a && a !== null ? ze("Suspense Fallback") : ze("Suspense");
      case 19:
        return ze("SuspenseList");
      case 0:
      case 15:
        return ki(t.type, !1);
      case 11:
        return ki(t.type.render, !1);
      case 1:
        return ki(t.type, !0);
      case 31:
        return ze("Activity");
      case 30:
        return ze("ViewTransition");
      default:
        return "";
    }
  }
  function Rf(t) {
    try {
      var a = "", e = null;
      do
        a += wm(t, e), e = t, t = t.return;
      while (t);
      return a;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var Fi = Object.prototype.hasOwnProperty, $i = o.unstable_scheduleCallback, Wi = o.unstable_cancelCallback, Um = o.unstable_shouldYield, Rm = o.unstable_requestPaint, pa = o.unstable_now, Hm = o.unstable_getCurrentPriorityLevel, Hf = o.unstable_ImmediatePriority, qf = o.unstable_UserBlockingPriority, mu = o.unstable_NormalPriority, qm = o.unstable_LowPriority, Bf = o.unstable_IdlePriority, Bm = o.log, Ym = o.unstable_setDisableYieldValue, pn = null, ha = null;
  function Se(t) {
    if (typeof Bm == "function" && Ym(t), ha && typeof ha.setStrictMode == "function")
      try {
        ha.setStrictMode(pn, t);
      } catch {
      }
  }
  var va = Math.clz32 ? Math.clz32 : Xm, Gm = Math.log, Qm = Math.LN2;
  function Xm(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Gm(t) / Qm | 0) | 0;
  }
  var pu = 256, hu = 262144, vu = 4194304;
  function $e(t) {
    var a = t & 42;
    if (a !== 0) return a;
    switch (t & -t) {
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
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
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
        return t;
    }
  }
  function yu(t, a, e) {
    var l = t.pendingLanes;
    if (l === 0) return 0;
    var n = 0, u = t.suspendedLanes, i = t.pingedLanes;
    t = t.warmLanes;
    var c = l & 134217727;
    return c !== 0 ? (l = c & ~u, l !== 0 ? n = $e(l) : (i &= c, i !== 0 ? n = $e(i) : e || (e = c & ~t, e !== 0 && (n = $e(e))))) : (c = l & ~u, c !== 0 ? n = $e(c) : i !== 0 ? n = $e(i) : e || (e = l & ~t, e !== 0 && (n = $e(e)))), n === 0 ? 0 : a !== 0 && a !== n && (a & u) === 0 && (u = n & -n, e = a & -a, u >= e || u === 32 && (e & 4194048) !== 0) ? a : n;
  }
  function hn(t, a) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & a) === 0;
  }
  function Yf(t, a) {
    (a & 8) !== 0 && (a |= a & 32);
    var e = t.entangledLanes;
    if (e !== 0)
      for (t = t.entanglements, e &= a; 0 < e; ) {
        var l = 31 - va(e), n = 1 << l;
        a |= t[l], e &= ~n;
      }
    return a;
  }
  function Zm(t, a) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return a + 250;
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
        return a + 5e3;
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
  function Gf() {
    var t = vu;
    return vu <<= 1, (vu & 62914560) === 0 && (vu = 4194304), t;
  }
  function Ii(t) {
    for (var a = [], e = 0; 31 > e; e++) a.push(t);
    return a;
  }
  function vn(t, a) {
    t.pendingLanes |= a, a !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Vm(t, a, e, l, n, u) {
    var i = t.pendingLanes;
    t.pendingLanes = e, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= e, t.entangledLanes &= e, t.errorRecoveryDisabledLanes &= e, t.shellSuspendCounter = 0;
    var c = t.entanglements, f = t.expirationTimes, h = t.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var b = 31 - va(e), S = 1 << b;
      c[b] = 0, f[b] = -1;
      var m = h[b];
      if (m !== null)
        for (h[b] = null, b = 0; b < m.length; b++) {
          var y = m[b];
          y !== null && (y.lane &= -536870913);
        }
      e &= ~S;
    }
    l !== 0 && Qf(t, l, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(i & ~a));
  }
  function Qf(t, a, e) {
    t.pendingLanes |= a, t.suspendedLanes &= ~a;
    var l = 31 - va(a);
    t.entangledLanes |= a, t.entanglements[l] = t.entanglements[l] | 1073741824 | e & 261930;
  }
  function Xf(t, a) {
    var e = t.entangledLanes |= a;
    for (t = t.entanglements; e; ) {
      var l = 31 - va(e), n = 1 << l;
      n & a | t[l] & a && (t[l] |= a), e &= ~n;
    }
  }
  function Zf(t, a) {
    var e = a & -a;
    return e = (e & 42) !== 0 ? 1 : Pi(e), (e & (t.suspendedLanes | a)) !== 0 ? 0 : e;
  }
  function Pi(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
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
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function tc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Vf() {
    var t = Z.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Ig(t.type));
  }
  function Lf(t, a) {
    var e = Z.p;
    try {
      return Z.p = t, a();
    } finally {
      Z.p = e;
    }
  }
  var ue = Math.random().toString(36).slice(2), Lt = "__reactFiber$" + ue, ia = "__reactProps$" + ue, El = "__reactContainer$" + ue, Kf = "__reactEvents$" + ue, Lm = "__reactListeners$" + ue, Km = "__reactHandles$" + ue, Jf = "__reactResources$" + ue, yn = "__reactMarker$" + ue, bu = "__reactLoad$" + ue;
  function xu(t) {
    delete t[Lt], delete t[ia], delete t[Lm], delete t[Km];
  }
  function We(t) {
    var a;
    if (a = t[Lt]) return a;
    for (var e = t.parentNode; e; ) {
      if (a = e[El] || e[Lt]) {
        if (e = a.alternate, a.child !== null || e !== null && e.child !== null)
          for (t = Dg(t); t !== null; ) {
            if (e = t[Lt]) return e;
            t = Dg(t);
          }
        return a;
      }
      t = e, e = t.parentNode;
    }
    return null;
  }
  function _l(t) {
    if (t = t[Lt] || t[El]) {
      var a = t.tag;
      if (a === 5 || a === 6 || a === 13 || a === 31 || a === 26 || a === 27 || a === 3)
        return t;
    }
    return null;
  }
  function bn(t) {
    var a = t.tag;
    if (a === 5 || a === 26 || a === 27 || a === 6) return t.stateNode;
    throw Error(d(33));
  }
  function Nl(t) {
    var a = t[Jf];
    return a || (a = t[Jf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), a;
  }
  function Yt(t) {
    t[yn] = !0;
  }
  function kf(t) {
    t[bu] = void 0;
  }
  var Ff = /* @__PURE__ */ new Set(), $f = {};
  function Ie(t, a) {
    Ol(t, a), Ol(t + "Capture", a);
  }
  function Ol(t, a) {
    for ($f[t] = a, t = 0; t < a.length; t++)
      Ff.add(a[t]);
  }
  var Jm = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Wf = {}, If = {};
  function km(t) {
    return Fi.call(If, t) ? !0 : Fi.call(Wf, t) ? !1 : Jm.test(t) ? If[t] = !0 : (Wf[t] = !0, !1);
  }
  var rt = !1;
  function Pf() {
    var t = rt;
    return rt = !1, t;
  }
  function zu(t, a, e) {
    if (km(a))
      if (e === null) t.removeAttribute(a);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(a);
            return;
          case "boolean":
            var l = a.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              t.removeAttribute(a);
              return;
            }
        }
        t.setAttribute(a, e);
      }
  }
  function Su(t, a, e) {
    if (e === null) t.removeAttribute(a);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(a);
          return;
      }
      t.setAttribute(a, e);
    }
  }
  function ie(t, a, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttributeNS(a, e, l);
    }
  }
  function ya(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function to(t) {
    var a = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (a === "checkbox" || a === "radio");
  }
  function Fm(t, a, e) {
    var l = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      a
    );
    if (!t.hasOwnProperty(a) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var n = l.get, u = l.set;
      return Object.defineProperty(t, a, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(i) {
          e = "" + i, u.call(this, i);
        }
      }), Object.defineProperty(t, a, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(i) {
          e = "" + i;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[a];
        }
      };
    }
  }
  function ac(t) {
    if (!t._valueTracker) {
      var a = to(t) ? "checked" : "value";
      t._valueTracker = Fm(
        t,
        a,
        "" + t[a]
      );
    }
  }
  function ao(t) {
    if (!t) return !1;
    var a = t._valueTracker;
    if (!a) return !0;
    var e = a.getValue(), l = "";
    return t && (l = to(t) ? t.checked ? "true" : "false" : t.value), t = l, t !== e ? (a.setValue(t), !0) : !1;
  }
  var $m = /[\n"\\]/g;
  function Oa(t) {
    return t.replace(
      $m,
      function(a) {
        return "\\" + a.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function ec(t, a, e, l, n, u, i, c) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), a != null ? i === "number" ? (a === 0 && t.value === "" || t.value != a) && (t.value = "" + ya(a)) : t.value !== "" + ya(a) && (t.value = "" + ya(a)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), a != null ? i === "number" && t.value == a ? lc(t, ya(t.value)) : lc(t, ya(a)) : e != null ? lc(t, ya(e)) : l != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.name = "" + ya(c) : t.removeAttribute("name");
  }
  function eo(t, a, e, l, n, u, i, c) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), a != null || e != null) {
      if (!(u !== "submit" && u !== "reset" || a != null)) {
        ac(t);
        return;
      }
      e = e != null ? "" + ya(e) : "", a = a != null ? "" + ya(a) : e, c || a === t.value || (t.value = a), t.defaultValue = a;
    }
    l = l ?? n, l = typeof l != "function" && typeof l != "symbol" && !!l, t.checked = c ? t.checked : !!l, t.defaultChecked = !!l, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i), ac(t);
  }
  function lc(t, a) {
    t.defaultValue !== "" + a && (t.defaultValue = "" + a);
  }
  function Al(t, a, e, l) {
    if (t = t.options, a) {
      a = {};
      for (var n = 0; n < e.length; n++)
        a["$" + e[n]] = !0;
      for (e = 0; e < t.length; e++)
        n = a.hasOwnProperty("$" + t[e].value), t[e].selected !== n && (t[e].selected = n), n && l && (t[e].defaultSelected = !0);
    } else {
      for (e = "" + ya(e), a = null, n = 0; n < t.length; n++) {
        if (t[n].value === e) {
          t[n].selected = !0, l && (t[n].defaultSelected = !0);
          return;
        }
        a !== null || t[n].disabled || (a = t[n]);
      }
      a !== null && (a.selected = !0);
    }
  }
  function lo(t, a, e) {
    if (a != null && (a = "" + ya(a), a !== t.value && (t.value = a), e == null)) {
      t.defaultValue !== a && (t.defaultValue = a);
      return;
    }
    t.defaultValue = e != null ? "" + ya(e) : "";
  }
  function no(t, a, e, l) {
    if (a == null) {
      if (l != null) {
        if (e != null) throw Error(d(92));
        if (ft(l)) {
          if (1 < l.length) throw Error(d(93));
          l = l[0];
        }
        e = l;
      }
      e == null && (e = ""), a = e;
    }
    e = ya(a), t.defaultValue = e, l = t.textContent, l === e && l !== "" && l !== null && (t.value = l), ac(t);
  }
  function jl(t, a) {
    if (a) {
      var e = t.firstChild;
      if (e && e === t.lastChild && e.nodeType === 3) {
        e.nodeValue = a;
        return;
      }
    }
    t.textContent = a;
  }
  var Wm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function uo(t, a, e) {
    var l = a.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? l ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "" : l ? t.setProperty(a, e) : typeof e != "number" || e === 0 || Wm.has(a) ? a === "float" ? t.cssFloat = e : t[a] = ("" + e).trim() : t[a] = e + "px";
  }
  function io(t, a, e) {
    if (a != null && typeof a != "object")
      throw Error(d(62));
    if (t = t.style, e != null) {
      for (var l in e)
        !e.hasOwnProperty(l) || a != null && a.hasOwnProperty(l) || (l.indexOf("--") === 0 ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "", rt = !0);
      for (var n in a)
        l = a[n], a.hasOwnProperty(n) && e[n] !== l && (uo(t, n, l), rt = !0);
    } else
      for (var u in a)
        a.hasOwnProperty(u) && uo(t, u, a[u]);
  }
  function nc(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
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
  var Im = /* @__PURE__ */ new Map([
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
  ]), Pm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Tu(t) {
    return Pm.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Ka() {
  }
  var uc = null;
  function ic(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ml = null, Cl = null;
  function co(t) {
    var a = _l(t);
    if (a && (t = a.stateNode)) {
      var e = t[ia] || null;
      t: switch (t = a.stateNode, a.type) {
        case "input":
          if (ec(
            t,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), a = e.name, e.type === "radio" && a != null) {
            for (e = t; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + Oa(
                "" + a
              ) + '"][type="radio"]'
            ), a = 0; a < e.length; a++) {
              var l = e[a];
              if (l !== t && l.form === t.form) {
                var n = l[ia] || null;
                if (!n) throw Error(d(90));
                ec(
                  l,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (a = 0; a < e.length; a++)
              l = e[a], l.form === t.form && ao(l);
          }
          break t;
        case "textarea":
          lo(t, e.value, e.defaultValue);
          break t;
        case "select":
          a = e.value, a != null && Al(t, !!e.multiple, a, !1);
      }
    }
  }
  var cc = !1;
  function ro(t, a, e) {
    if (cc) return t(a, e);
    cc = !0;
    try {
      var l = t(a);
      return l;
    } finally {
      if (cc = !1, (Ml !== null || Cl !== null) && (Ti(), Ml && (a = Ml, t = Cl, Cl = Ml = null, co(a), t)))
        for (a = 0; a < t.length; a++) co(t[a]);
    }
  }
  function xn(t, a) {
    var e = t.stateNode;
    if (e === null) return null;
    var l = e[ia] || null;
    if (l === null) return null;
    e = l[a];
    t: switch (a) {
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
        (l = !l.disabled) || (t = t.type, l = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !l;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (e && typeof e != "function")
      throw Error(
        d(231, a, typeof e)
      );
    return e;
  }
  var ce = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), rc = !1;
  if (ce)
    try {
      var zn = {};
      Object.defineProperty(zn, "passive", {
        get: function() {
          rc = !0;
        }
      }), window.addEventListener("test", zn, zn), window.removeEventListener("test", zn, zn);
    } catch {
      rc = !1;
    }
  var Te = null, fc = null, Eu = null;
  function fo() {
    if (Eu) return Eu;
    var t, a = fc, e = a.length, l, n = "value" in Te ? Te.value : Te.textContent, u = n.length;
    for (t = 0; t < e && a[t] === n[t]; t++) ;
    var i = e - t;
    for (l = 1; l <= i && a[e - l] === n[u - l]; l++) ;
    return Eu = n.slice(t, 1 < l ? 1 - l : void 0);
  }
  function _u(t) {
    var a = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && a === 13 && (t = 13)) : t = a, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Nu() {
    return !0;
  }
  function oo() {
    return !1;
  }
  function ta(t) {
    function a(e, l, n, u, i) {
      this._reactName = e, this._targetInst = n, this.type = l, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var c in t)
        t.hasOwnProperty(c) && (e = t[c], this[c] = e ? e(u) : u[c]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Nu : oo, this.isPropagationStopped = oo, this;
    }
    return L(a.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Nu);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Nu);
      },
      persist: function() {
      },
      isPersistent: Nu
    }), a;
  }
  var Ee = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ou = ta(Ee), Sn = L({}, Ee, { view: 0, detail: 0 }), t0 = ta(Sn), oc, sc, Tn, Au = L({}, Sn, {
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
    getModifierState: gc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Tn && (Tn && t.type === "mousemove" ? (oc = t.screenX - Tn.screenX, sc = t.screenY - Tn.screenY) : sc = oc = 0, Tn = t), oc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : sc;
    }
  }), so = ta(Au), a0 = L({}, Au, { dataTransfer: 0 }), e0 = ta(a0), l0 = L({}, Sn, { relatedTarget: 0 }), dc = ta(l0), n0 = L({}, Ee, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), u0 = ta(n0), i0 = L({}, Ee, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), c0 = ta(i0), r0 = L({}, Ee, { data: 0 }), go = ta(r0), f0 = {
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
  }, o0 = {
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
  }, s0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function d0(t) {
    var a = this.nativeEvent;
    return a.getModifierState ? a.getModifierState(t) : (t = s0[t]) ? !!a[t] : !1;
  }
  function gc() {
    return d0;
  }
  var g0 = L({}, Sn, {
    key: function(t) {
      if (t.key) {
        var a = f0[t.key] || t.key;
        if (a !== "Unidentified") return a;
      }
      return t.type === "keypress" ? (t = _u(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? o0[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: gc,
    charCode: function(t) {
      return t.type === "keypress" ? _u(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? _u(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), m0 = ta(g0), p0 = L({}, Au, {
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
  }), mo = ta(p0), h0 = L({}, Ee, { submitter: 0 }), v0 = ta(h0), y0 = L({}, Sn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: gc
  }), b0 = ta(y0), x0 = L({}, Ee, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), z0 = ta(x0), S0 = L({}, Au, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), T0 = ta(S0), E0 = L({}, Ee, {
    newState: 0,
    oldState: 0,
    source: 0
  }), _0 = ta(E0), N0 = [9, 13, 27, 32], mc = ce && "CompositionEvent" in window, En = null;
  ce && "documentMode" in document && (En = document.documentMode);
  var O0 = ce && "TextEvent" in window && !En, po = ce && (!mc || En && 8 < En && 11 >= En), ho = " ", vo = !1;
  function yo(t, a) {
    switch (t) {
      case "keyup":
        return N0.indexOf(a.keyCode) !== -1;
      case "keydown":
        return a.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function bo(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Dl = !1;
  function A0(t, a) {
    switch (t) {
      case "compositionend":
        return bo(a);
      case "keypress":
        return a.which !== 32 ? null : (vo = !0, ho);
      case "textInput":
        return t = a.data, t === ho && vo ? null : t;
      default:
        return null;
    }
  }
  function j0(t, a) {
    if (Dl)
      return t === "compositionend" || !mc && yo(t, a) ? (t = fo(), Eu = fc = Te = null, Dl = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(a.ctrlKey || a.altKey || a.metaKey) || a.ctrlKey && a.altKey) {
          if (a.char && 1 < a.char.length)
            return a.char;
          if (a.which) return String.fromCharCode(a.which);
        }
        return null;
      case "compositionend":
        return po && a.locale !== "ko" ? null : a.data;
      default:
        return null;
    }
  }
  var M0 = {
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
  function xo(t) {
    var a = t && t.nodeName && t.nodeName.toLowerCase();
    return a === "input" ? !!M0[t.type] : a === "textarea";
  }
  function zo(t, a, e, l) {
    Ml ? Cl ? Cl.push(l) : Cl = [l] : Ml = l, a = ji(a, "onChange"), 0 < a.length && (e = new Ou(
      "onChange",
      "change",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }));
  }
  var _n = null, Nn = null;
  function C0(t) {
    rg(t, 0);
  }
  function ju(t) {
    var a = bn(t);
    if (ao(a)) return t;
  }
  function So(t, a) {
    if (t === "change") return a;
  }
  var To = !1;
  if (ce) {
    var pc;
    if (ce) {
      var hc = "oninput" in document;
      if (!hc) {
        var Eo = document.createElement("div");
        Eo.setAttribute("oninput", "return;"), hc = typeof Eo.oninput == "function";
      }
      pc = hc;
    } else pc = !1;
    To = pc && (!document.documentMode || 9 < document.documentMode);
  }
  function _o() {
    _n && (_n.detachEvent("onpropertychange", No), Nn = _n = null);
  }
  function No(t) {
    if (t.propertyName === "value" && ju(Nn)) {
      var a = [];
      zo(
        a,
        Nn,
        t,
        ic(t)
      ), ro(C0, a);
    }
  }
  function D0(t, a, e) {
    t === "focusin" ? (_o(), _n = a, Nn = e, _n.attachEvent("onpropertychange", No)) : t === "focusout" && _o();
  }
  function w0(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return ju(Nn);
  }
  function U0(t, a) {
    if (t === "click") return ju(a);
  }
  function R0(t, a) {
    if (t === "input" || t === "change")
      return ju(a);
  }
  function H0(t, a) {
    return t === a && (t !== 0 || 1 / t === 1 / a) || t !== t && a !== a;
  }
  var ba = typeof Object.is == "function" ? Object.is : H0;
  function On(t, a) {
    if (ba(t, a)) return !0;
    if (typeof t != "object" || t === null || typeof a != "object" || a === null)
      return !1;
    var e = Object.keys(t), l = Object.keys(a);
    if (e.length !== l.length) return !1;
    for (l = 0; l < e.length; l++) {
      var n = e[l];
      if (!Fi.call(a, n) || !ba(t[n], a[n]))
        return !1;
    }
    return !0;
  }
  function vc(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Oo(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Ao(t, a) {
    var e = Oo(t);
    t = 0;
    for (var l; e; ) {
      if (e.nodeType === 3) {
        if (l = t + e.textContent.length, t <= a && l >= a)
          return { node: e, offset: a - t };
        t = l;
      }
      t: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break t;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = Oo(e);
    }
  }
  function jo(t, a) {
    return t && a ? t === a ? !0 : t && t.nodeType === 3 ? !1 : a && a.nodeType === 3 ? jo(t, a.parentNode) : "contains" in t ? t.contains(a) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(a) & 16) : !1 : !1;
  }
  function Mo(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var a = vc(t.document); a instanceof t.HTMLIFrameElement; ) {
      try {
        var e = typeof a.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) t = a.contentWindow;
      else break;
      a = vc(t.document);
    }
    return a;
  }
  function yc(t) {
    var a = t && t.nodeName && t.nodeName.toLowerCase();
    return a && (a === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || a === "textarea" || t.contentEditable === "true");
  }
  var q0 = ce && "documentMode" in document && 11 >= document.documentMode, wl = null, bc = null, An = null, xc = !1;
  function Co(t, a, e) {
    var l = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    xc || wl == null || wl !== vc(l) || (l = wl, "selectionStart" in l && yc(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), An && On(An, l) || (An = l, l = ji(bc, "onSelect"), 0 < l.length && (a = new Ou(
      "onSelect",
      "select",
      null,
      a,
      e
    ), t.push({ event: a, listeners: l }), a.target = wl)));
  }
  function Pe(t, a) {
    var e = {};
    return e[t.toLowerCase()] = a.toLowerCase(), e["Webkit" + t] = "webkit" + a, e["Moz" + t] = "moz" + a, e;
  }
  var Ul = {
    animationend: Pe("Animation", "AnimationEnd"),
    animationiteration: Pe("Animation", "AnimationIteration"),
    animationstart: Pe("Animation", "AnimationStart"),
    transitionrun: Pe("Transition", "TransitionRun"),
    transitionstart: Pe("Transition", "TransitionStart"),
    transitioncancel: Pe("Transition", "TransitionCancel"),
    transitionend: Pe("Transition", "TransitionEnd")
  }, zc = {}, Do = {};
  ce && (Do = document.createElement("div").style, "AnimationEvent" in window || (delete Ul.animationend.animation, delete Ul.animationiteration.animation, delete Ul.animationstart.animation), "TransitionEvent" in window || delete Ul.transitionend.transition);
  function tl(t) {
    if (zc[t]) return zc[t];
    if (!Ul[t]) return t;
    var a = Ul[t], e;
    for (e in a)
      if (a.hasOwnProperty(e) && e in Do)
        return zc[t] = a[e];
    return t;
  }
  var wo = tl("animationend"), Uo = tl("animationiteration"), Ro = tl("animationstart"), B0 = tl("transitionrun"), Y0 = tl("transitionstart"), G0 = tl("transitioncancel"), Ho = tl("transitionend"), qo = /* @__PURE__ */ new Map(), Sc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Sc.push("scrollEnd");
  function Ba(t, a) {
    qo.set(t, a), Ie(a, [t]);
  }
  var Q0 = 0;
  function re(t, a) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (a.autoName !== null) return a.autoName;
    t = Xa.identifierPrefix;
    var e = Q0++;
    return t = "_" + t + "t_" + e.toString(32) + "_", a.autoName = t;
  }
  function Bo(t) {
    if (t == null || typeof t == "string")
      return t;
    var a = null, e = tn;
    if (e !== null)
      for (var l = 0; l < e.length; l++) {
        var n = t[e[l]];
        if (n != null) {
          if (n === "none") return "none";
          a = a == null ? n : a + (" " + n);
        }
      }
    return a ?? t.default;
  }
  function fe(t, a) {
    return t = Bo(t), a = Bo(a), a == null ? t === "auto" ? null : t : a === "auto" ? null : a;
  }
  var Mu = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var a = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(a)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, Aa = [], Rl = 0, Tc = 0;
  function Cu() {
    for (var t = Rl, a = Tc = Rl = 0; a < t; ) {
      var e = Aa[a];
      Aa[a++] = null;
      var l = Aa[a];
      Aa[a++] = null;
      var n = Aa[a];
      Aa[a++] = null;
      var u = Aa[a];
      if (Aa[a++] = null, l !== null && n !== null) {
        var i = l.pending;
        i === null ? n.next = n : (n.next = i.next, i.next = n), l.pending = n;
      }
      u !== 0 && Yo(e, n, u);
    }
  }
  function Du(t, a, e, l) {
    Aa[Rl++] = t, Aa[Rl++] = a, Aa[Rl++] = e, Aa[Rl++] = l, Tc |= l, t.lanes |= l, t = t.alternate, t !== null && (t.lanes |= l);
  }
  function Ec(t, a, e, l) {
    return Du(t, a, e, l), wu(t);
  }
  function al(t, a) {
    return Du(t, null, null, a), wu(t);
  }
  function Yo(t, a, e) {
    t.lanes |= e;
    var l = t.alternate;
    l !== null && (l.lanes |= e);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= e, l = u.alternate, l !== null && (l.childLanes |= e), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && a !== null && (n = 31 - va(e), t = u.hiddenUpdates, l = t[n], l === null ? t[n] = [a] : l.push(a), a.lane = e | 536870912), u) : null;
  }
  function wu(t) {
    if (50 < $n)
      throw $n = 0, Si = null, Error(d(185));
    for (var a = t.return; a !== null; )
      t = a, a = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Hl = {};
  function X0(t, a, e, l) {
    this.tag = t, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = a, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ca(t, a, e, l) {
    return new X0(t, a, e, l);
  }
  function _c(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function oe(t, a) {
    var e = t.alternate;
    return e === null ? (e = ca(
      t.tag,
      a,
      t.key,
      t.mode
    ), e.elementType = t.elementType, e.type = t.type, e.stateNode = t.stateNode, e.alternate = t, t.alternate = e) : (e.pendingProps = a, e.type = t.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = t.flags & 1206910976, e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, a = t.dependencies, e.dependencies = a === null ? null : { lanes: a.lanes, firstContext: a.firstContext }, e.sibling = t.sibling, e.index = t.index, e.ref = t.ref, e.refCleanup = t.refCleanup, e;
  }
  function Go(t, a) {
    t.flags &= 1206910978;
    var e = t.alternate;
    return e === null ? (t.childLanes = 0, t.lanes = a, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = e.childLanes, t.lanes = e.lanes, t.child = e.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, t.type = e.type, a = e.dependencies, t.dependencies = a === null ? null : {
      lanes: a.lanes,
      firstContext: a.firstContext
    }), t;
  }
  function Uu(t, a, e, l, n, u) {
    var i = 0;
    if (l = t, typeof l == "function") _c(l) && (i = 1);
    else if (typeof l == "string")
      i = hh(
        t,
        e,
        La.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (l) {
        case ma:
          return t = ca(31, e, a, n), t.elementType = ma, t.lanes = u, t;
        case ua:
          return el(e.children, n, u, a);
        case Zt:
          i = 8, n |= 24;
          break;
        case Ha:
          return t = ca(12, e, a, n | 2), t.elementType = Ha, t.lanes = u, t;
        case G:
          return t = ca(13, e, a, n), t.elementType = G, t.lanes = u, t;
        case Q:
          return t = ca(19, e, a, n), t.elementType = Q, t.lanes = u, t;
        case qa:
        case s:
          return t = n | 32, t = ca(30, e, a, t), t.elementType = s, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case Ct:
                i = 10;
                break t;
              case k:
                i = 9;
                break t;
              case M:
                i = 11;
                break t;
              case st:
                i = 14;
                break t;
              case $:
                i = 16, l = null;
                break t;
            }
          i = 29, e = Error(
            d(130, t === null ? "null" : typeof t, "")
          ), l = null;
      }
    return a = ca(i, e, a, n), a.elementType = t, a.type = l, a.lanes = u, a;
  }
  function el(t, a, e, l) {
    return t = ca(7, t, l, a), t.lanes = e, t;
  }
  function Nc(t, a, e) {
    return t = ca(6, t, null, a), t.lanes = e, t;
  }
  function Qo(t) {
    var a = ca(18, null, null, 0);
    return a.stateNode = t, a;
  }
  function Oc(t, a, e) {
    return a = ca(
      4,
      t.children !== null ? t.children : [],
      t.key,
      a
    ), a.lanes = e, a.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, a;
  }
  var Xo = /* @__PURE__ */ new WeakMap();
  function ja(t, a) {
    if (typeof t == "object" && t !== null) {
      var e = Xo.get(t);
      return e !== void 0 ? e : (a = {
        value: t,
        source: a,
        stack: Rf(a)
      }, Xo.set(t, a), a);
    }
    return {
      value: t,
      source: a,
      stack: Rf(a)
    };
  }
  var ql = [], Bl = 0, Ru = null, jn = 0, Ma = [], Ca = 0, _e = null, Ja = 1, ka = "";
  function se(t, a) {
    ql[Bl++] = jn, ql[Bl++] = Ru, Ru = t, jn = a;
  }
  function Zo(t, a, e) {
    Ma[Ca++] = Ja, Ma[Ca++] = ka, Ma[Ca++] = _e, _e = t;
    var l = Ja;
    t = ka;
    var n = 32 - va(l) - 1;
    l &= ~(1 << n), e += 1;
    var u = 32 - va(a) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (l & (1 << i) - 1).toString(32), l >>= i, n -= i, Ja = 1 << 32 - va(a) + n | e << n | l, ka = u + t;
    } else
      Ja = 1 << u | e << n | l, ka = t;
  }
  function Hu(t) {
    t.return !== null && (se(t, 1), Zo(t, 1, 0));
  }
  function Ac(t) {
    for (; t === Ru; )
      Ru = ql[--Bl], ql[Bl] = null, jn = ql[--Bl], ql[Bl] = null;
    for (; t === _e; )
      _e = Ma[--Ca], Ma[Ca] = null, ka = Ma[--Ca], Ma[Ca] = null, Ja = Ma[--Ca], Ma[Ca] = null;
  }
  function Vo(t, a) {
    Ma[Ca++] = Ja, Ma[Ca++] = ka, Ma[Ca++] = _e, Ja = a.id, ka = a.overflow, _e = t;
  }
  var Gt = null, St = null, F = !1, Ne = null, Da = !1, jc = Error(d(519));
  function Oe(t) {
    var a = Error(
      d(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Mn(ja(a, t)), jc;
  }
  function Lo(t) {
    var a = t.stateNode, e = t.type, l = t.memoizedProps;
    switch (a[Lt] = t, a[ia] = l, e) {
      case "dialog":
        I("cancel", a), I("close", a);
        break;
      case "iframe":
      case "object":
      case "embed":
        I("load", a);
        break;
      case "video":
      case "audio":
        for (e = 0; e < In.length; e++)
          I(In[e], a);
        break;
      case "source":
        I("error", a);
        break;
      case "img":
      case "image":
      case "link":
        I("error", a), I("load", a);
        break;
      case "details":
        I("toggle", a);
        break;
      case "input":
        I("invalid", a), eo(
          a,
          l.value,
          l.defaultValue,
          l.checked,
          l.defaultChecked,
          l.type,
          l.name,
          !0
        );
        break;
      case "select":
        I("invalid", a);
        break;
      case "textarea":
        I("invalid", a), no(a, l.value, l.defaultValue, l.children);
    }
    e = l.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || a.textContent === "" + e || l.suppressHydrationWarning === !0 || dg(a.textContent, e) ? (l.popover != null && (I("beforetoggle", a), I("toggle", a)), l.onScroll != null && I("scroll", a), l.onScrollEnd != null && I("scrollend", a), l.onClick != null && (a.onclick = Ka), a = !0) : a = !1, a || Oe(t, !0);
  }
  function qu(t) {
    for (Gt = t.return; Gt; )
      switch (Gt.tag) {
        case 5:
        case 31:
        case 13:
          Da = !1;
          return;
        case 27:
        case 3:
          Da = !0;
          return;
        default:
          Gt = Gt.return;
      }
  }
  function Yl(t) {
    if (t !== Gt) return !1;
    if (!F) return qu(t), F = !0, !1;
    var a = t.tag, e;
    if ((e = a !== 3 && a !== 27) && ((e = a === 5) && (e = t.type, e = !(e !== "form" && e !== "button") || uf(t.type, t.memoizedProps)), e = !e), e && St && Oe(t), qu(t), a === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(d(317));
      St = Cg(t);
    } else if (a === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(d(317));
      St = Cg(t);
    } else
      a === 27 ? (a = St, Ze(t.type) ? (t = pf, pf = null, St = t) : St = a) : St = Gt ? Ua(t.stateNode.nextSibling) : null;
    return !0;
  }
  function ll() {
    St = Gt = null, F = !1;
  }
  function Mc() {
    var t = Ne;
    return t !== null && (oa === null ? oa = t : oa.push.apply(
      oa,
      t
    ), Ne = null), t;
  }
  function Mn(t) {
    Ne === null ? Ne = [t] : Ne.push(t);
  }
  var Cc = Va(null), nl = null, de = null;
  function Ae(t, a, e) {
    zt(Cc, a._currentValue), a._currentValue = e;
  }
  function ge(t) {
    t._currentValue = Cc.current, Vt(Cc);
  }
  function Bu(t, a, e) {
    for (; t !== null; ) {
      var l = t.alternate;
      if ((t.childLanes & a) !== a ? (t.childLanes |= a, l !== null && (l.childLanes |= a)) : l !== null && (l.childLanes & a) !== a && (l.childLanes |= a), t === e) break;
      t = t.return;
    }
  }
  function Dc(t, a, e, l) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var i = n.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var c = u;
          u = n;
          for (var f = 0; f < a.length; f++)
            if (c.context === a[f]) {
              u.lanes |= e, c = u.alternate, c !== null && (c.lanes |= e), Bu(
                u.return,
                e,
                t
              ), l || (i = null);
              break t;
            }
          u = c.next;
        }
      } else if (n.tag === 18) {
        if (i = n.return, i === null) throw Error(d(341));
        i.lanes |= e, u = i.alternate, u !== null && (u.lanes |= e), Bu(i, e, t), i = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= e, i = n.alternate, i !== null && (i.lanes |= e), Bu(
          n.return,
          e,
          t
        ), i = n.child, i = i !== null ? i.sibling : null) : i = n.child;
      if (i !== null) i.return = n;
      else
        for (i = n; i !== null; ) {
          if (i === t) {
            i = null;
            break;
          }
          if (n = i.sibling, n !== null) {
            n.return = i.return, i = n;
            break;
          }
          i = i.return;
        }
      n = i;
    }
  }
  function ul(t, a, e, l) {
    t = null;
    for (var n = a, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var i = n.alternate;
        if (i === null) throw Error(d(387));
        if (i = i.memoizedProps, i !== null) {
          var c = n.type;
          ba(n.pendingProps.value, i.value) || (t !== null ? t.push(c) : t = [c]);
        }
      } else if (n === su.current) {
        if (i = n.alternate, i === null) throw Error(d(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(sn) : t = [sn]);
      }
      n = n.return;
    }
    return t !== null && Dc(
      a,
      t,
      e,
      l
    ), a.flags |= 262144, t !== null;
  }
  function Yu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!ba(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function il(t) {
    nl = t, de = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Kt(t) {
    return Ko(nl, t);
  }
  function Gu(t, a) {
    return nl === null && il(t), Ko(t, a);
  }
  function Ko(t, a) {
    var e = a._currentValue;
    if (a = { context: a, memoizedValue: e, next: null }, de === null) {
      if (t === null) throw Error(d(308));
      de = a, t.dependencies = { lanes: 0, firstContext: a }, t.flags |= 524288;
    } else de = de.next = a;
    return e;
  }
  var Z0 = typeof AbortController < "u" ? AbortController : function() {
    var t = [], a = this.signal = {
      aborted: !1,
      addEventListener: function(e, l) {
        t.push(l);
      }
    };
    this.abort = function() {
      a.aborted = !0, t.forEach(function(e) {
        return e();
      });
    };
  }, V0 = o.unstable_scheduleCallback, L0 = o.unstable_NormalPriority, Dt = {
    $$typeof: Ct,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function wc() {
    return {
      controller: new Z0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Cn(t) {
    t.refCount--, t.refCount === 0 && V0(L0, function() {
      t.controller.abort();
    });
  }
  function Jo(t, a) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var e = t.transitionTypes;
      for (e === null && (e = t.transitionTypes = []), t = 0; t < a.length; t++) {
        var l = a[t];
        e.indexOf(l) === -1 && e.push(l);
      }
    }
  }
  var Dn = null;
  function K0(t) {
    var a = t.transitionTypes;
    return t.transitionTypes = null, a;
  }
  var wn = null, Uc = 0, cl = 0, Gl = null;
  function J0(t, a) {
    if (wn === null) {
      var e = wn = [];
      Uc = 0, cl = $r(), Gl = {
        status: "pending",
        value: void 0,
        then: function(l) {
          e.push(l);
        }
      };
    }
    return Uc++, a.then(ko, ko), a;
  }
  function ko() {
    if (--Uc === 0 && (Dn = null, wn !== null)) {
      Gl !== null && (Gl.status = "fulfilled");
      var t = wn;
      wn = null, cl = 0, Gl = null;
      for (var a = 0; a < t.length; a++) (0, t[a])();
    }
  }
  function k0(t, a) {
    var e = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        e.push(n);
      }
    };
    return t.then(
      function() {
        l.status = "fulfilled", l.value = a;
        for (var n = 0; n < e.length; n++) (0, e[n])(a);
      },
      function(n) {
        for (l.status = "rejected", l.reason = n, n = 0; n < e.length; n++)
          (0, e[n])(void 0);
      }
    ), l;
  }
  var Fo = H.S;
  H.S = function(t, a) {
    if (Qd = pa(), typeof a == "object" && a !== null && typeof a.then == "function" && J0(t, a), Dn !== null)
      for (var e = nn; e !== null; )
        Jo(e, Dn), e = e.next;
    if (e = t.types, e !== null) {
      for (var l = nn; l !== null; )
        Jo(l, e), l = l.next;
      if (cl !== 0) {
        l = Dn, l === null && (l = Dn = []);
        for (var n = 0; n < e.length; n++) {
          var u = e[n];
          l.indexOf(u) === -1 && l.push(u);
        }
      }
    }
    Fo !== null && Fo(t, a);
  };
  var rl = Va(null);
  function Rc() {
    var t = rl.current;
    return t !== null ? t : xt.pooledCache;
  }
  function Qu(t, a) {
    a === null ? zt(rl, rl.current) : zt(rl, a.pool);
  }
  function $o() {
    var t = Rc();
    return t === null ? null : { parent: Dt._currentValue, pool: t };
  }
  var Ql = Error(d(460)), Hc = Error(d(474)), Xu = Error(d(542)), Zu = { then: function() {
  } };
  function Wo(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Io(t, a, e) {
    switch (e = t[e], e === void 0 ? t.push(a) : e !== a && (a.then(Ka, Ka), a = e), a.status) {
      case "fulfilled":
        return a.value;
      case "rejected":
        throw t = a.reason, ts(t), t === void 0 && !("reason" in a) ? Error(d(600)) : t;
      default:
        if (typeof a.status == "string") a.then(Ka, Ka);
        else {
          if (t = xt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(d(482));
          t = a, t.status = "pending", t.then(
            function(l) {
              if (a.status === "pending") {
                var n = a;
                n.status = "fulfilled", n.value = l;
              }
            },
            function(l) {
              if (a.status === "pending") {
                var n = a;
                n.status = "rejected", n.reason = l;
              }
            }
          );
        }
        switch (a.status) {
          case "fulfilled":
            return a.value;
          case "rejected":
            throw t = a.reason, ts(t), t;
        }
        throw ol = a, Ql;
    }
  }
  function fl(t) {
    try {
      var a = t._init;
      return a(t._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (ol = e, Ql) : e;
    }
  }
  var ol = null;
  function Po() {
    if (ol === null) throw Error(d(459));
    var t = ol;
    return ol = null, t;
  }
  function ts(t) {
    if (t === Ql || t === Xu)
      throw Error(d(483));
  }
  var Xl = null, Un = 0;
  function Vu(t) {
    var a = Un;
    return Un += 1, Xl === null && (Xl = []), Io(Xl, t, a);
  }
  function je(t, a) {
    a = a.props.ref, t.ref = a !== void 0 ? a : null;
  }
  function Lu(t, a) {
    throw a.$$typeof === lt ? Error(d(525)) : (t = Object.prototype.toString.call(a), Error(
      d(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(a).join(", ") + "}" : t
      )
    ));
  }
  function as(t) {
    function a(p, g) {
      if (t) {
        var v = p.deletions;
        v === null ? (p.deletions = [g], p.flags |= 16) : v.push(g);
      }
    }
    function e(p, g) {
      if (!t) return null;
      for (; g !== null; )
        a(p, g), g = g.sibling;
      return null;
    }
    function l(p) {
      for (var g = /* @__PURE__ */ new Map(); p !== null; )
        p.key === null ? g.set(p.index, p) : g.set(p.key, p), p = p.sibling;
      return g;
    }
    function n(p, g) {
      return p = oe(p, g), p.index = 0, p.sibling = null, p;
    }
    function u(p, g, v) {
      return p.index = v, t ? (v = p.alternate, v !== null ? (v = v.index, v < g ? (p.flags |= 2, g) : v) : (p.flags |= 134217730, g)) : (p.flags |= 1048576, g);
    }
    function i(p) {
      return t && p.alternate === null && (p.flags |= 134217730), p;
    }
    function c(p, g, v, z) {
      return g === null || g.tag !== 6 ? (g = Nc(v, p.mode, z), g.return = p, g) : (g = n(g, v), g.return = p, g);
    }
    function f(p, g, v, z) {
      var C = v.type;
      return C === ua ? (p = b(
        p,
        g,
        v.props.children,
        z,
        v.key
      ), je(p, v), p) : g !== null && (g.elementType === C || typeof C == "object" && C !== null && C.$$typeof === $ && fl(C) === g.type) ? (g = n(g, v.props), je(g, v), g.return = p, g) : (g = Uu(
        v.type,
        v.key,
        v.props,
        null,
        p.mode,
        z
      ), je(g, v), g.return = p, g);
    }
    function h(p, g, v, z) {
      return g === null || g.tag !== 4 || g.stateNode.containerInfo !== v.containerInfo || g.stateNode.implementation !== v.implementation ? (g = Oc(v, p.mode, z), g.return = p, g) : (g = n(g, v.children || []), g.return = p, g);
    }
    function b(p, g, v, z, C) {
      return g === null || g.tag !== 7 ? (g = el(
        v,
        p.mode,
        z,
        C
      ), g.return = p, g) : (g = n(g, v), g.return = p, g);
    }
    function S(p, g, v) {
      if (typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint")
        return g = Nc(
          "" + g,
          p.mode,
          v
        ), g.return = p, g;
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case ga:
            return v = Uu(
              g.type,
              g.key,
              g.props,
              null,
              p.mode,
              v
            ), je(v, g), v.return = p, v;
          case It:
            return g = Oc(
              g,
              p.mode,
              v
            ), g.return = p, g;
          case $:
            return g = fl(g), S(p, g, v);
        }
        if (ft(g) || U(g))
          return g = el(
            g,
            p.mode,
            v,
            null
          ), g.return = p, g;
        if (typeof g.then == "function")
          return S(p, Vu(g), v);
        if (g.$$typeof === Ct)
          return S(
            p,
            Gu(p, g),
            v
          );
        Lu(p, g);
      }
      return null;
    }
    function m(p, g, v, z) {
      var C = g !== null ? g.key : null;
      if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
        return C !== null ? null : c(p, g, "" + v, z);
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case ga:
            return v.key === C ? f(p, g, v, z) : null;
          case It:
            return v.key === C ? h(p, g, v, z) : null;
          case $:
            return v = fl(v), m(p, g, v, z);
        }
        if (ft(v) || U(v))
          return C !== null ? null : b(p, g, v, z, null);
        if (typeof v.then == "function")
          return m(
            p,
            g,
            Vu(v),
            z
          );
        if (v.$$typeof === Ct)
          return m(
            p,
            g,
            Gu(p, v),
            z
          );
        Lu(p, v);
      }
      return null;
    }
    function y(p, g, v, z, C) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return p = p.get(v) || null, c(g, p, "" + z, C);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case ga:
            return p = p.get(
              z.key === null ? v : z.key
            ) || null, f(g, p, z, C);
          case It:
            return p = p.get(
              z.key === null ? v : z.key
            ) || null, h(g, p, z, C);
          case $:
            return z = fl(z), y(
              p,
              g,
              v,
              z,
              C
            );
        }
        if (ft(z) || U(z))
          return p = p.get(v) || null, b(g, p, z, C, null);
        if (typeof z.then == "function")
          return y(
            p,
            g,
            v,
            Vu(z),
            C
          );
        if (z.$$typeof === Ct)
          return y(
            p,
            g,
            v,
            Gu(g, z),
            C
          );
        Lu(g, z);
      }
      return null;
    }
    function A(p, g, v, z) {
      for (var C = null, et = null, B = g, X = g = 0, Rt = null; B !== null && X < v.length; X++) {
        B.index > X ? (Rt = B, B = null) : Rt = B.sibling;
        var nt = m(
          p,
          B,
          v[X],
          z
        );
        if (nt === null) {
          B === null && (B = Rt);
          break;
        }
        t && B && nt.alternate === null && a(p, B), g = u(nt, g, X), et === null ? C = nt : et.sibling = nt, et = nt, B = Rt;
      }
      if (X === v.length)
        return e(p, B), F && se(p, X), C;
      if (B === null) {
        for (; X < v.length; X++)
          B = S(p, v[X], z), B !== null && (g = u(
            B,
            g,
            X
          ), et === null ? C = B : et.sibling = B, et = B);
        return F && se(p, X), C;
      }
      for (B = l(B); X < v.length; X++)
        Rt = y(
          B,
          p,
          X,
          v[X],
          z
        ), Rt !== null && (t && (nt = Rt.alternate, nt !== null && B.delete(nt.key === null ? X : nt.key)), g = u(
          Rt,
          g,
          X
        ), et === null ? C = Rt : et.sibling = Rt, et = Rt);
      return t && B.forEach(function(ke) {
        return a(p, ke);
      }), F && se(p, X), C;
    }
    function w(p, g, v, z) {
      if (v == null) throw Error(d(151));
      for (var C = null, et = null, B = g, X = g = 0, Rt = null, nt = v.next(); B !== null && !nt.done; X++, nt = v.next()) {
        B.index > X ? (Rt = B, B = null) : Rt = B.sibling;
        var ke = m(p, B, nt.value, z);
        if (ke === null) {
          B === null && (B = Rt);
          break;
        }
        t && B && ke.alternate === null && a(p, B), g = u(ke, g, X), et === null ? C = ke : et.sibling = ke, et = ke, B = Rt;
      }
      if (nt.done)
        return e(p, B), F && se(p, X), C;
      if (B === null) {
        for (; !nt.done; X++, nt = v.next())
          nt = S(p, nt.value, z), nt !== null && (g = u(nt, g, X), et === null ? C = nt : et.sibling = nt, et = nt);
        return F && se(p, X), C;
      }
      for (B = l(B); !nt.done; X++, nt = v.next())
        nt = y(B, p, X, nt.value, z), nt !== null && (t && (Rt = nt.alternate, Rt !== null && B.delete(
          Rt.key === null ? X : Rt.key
        )), g = u(nt, g, X), et === null ? C = nt : et.sibling = nt, et = nt);
      return t && B.forEach(function(Ah) {
        return a(p, Ah);
      }), F && se(p, X), C;
    }
    function J(p, g, v, z) {
      if (typeof v == "object" && v !== null && v.type === ua && v.key === null && v.props.ref === void 0 && (v = v.props.children), typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case ga:
            t: {
              for (var C = v.key; g !== null; ) {
                if (g.key === C) {
                  if (C = v.type, C === ua) {
                    if (g.tag === 7) {
                      e(
                        p,
                        g.sibling
                      ), z = n(
                        g,
                        v.props.children
                      ), je(z, v), z.return = p, p = z;
                      break t;
                    }
                  } else if (g.elementType === C || typeof C == "object" && C !== null && C.$$typeof === $ && fl(C) === g.type) {
                    e(
                      p,
                      g.sibling
                    ), z = n(g, v.props), je(z, v), z.return = p, p = z;
                    break t;
                  }
                  e(p, g);
                  break;
                } else a(p, g);
                g = g.sibling;
              }
              v.type === ua ? (z = el(
                v.props.children,
                p.mode,
                z,
                v.key
              ), je(z, v), z.return = p, p = z) : (z = Uu(
                v.type,
                v.key,
                v.props,
                null,
                p.mode,
                z
              ), je(z, v), z.return = p, p = z);
            }
            return i(p);
          case It:
            t: {
              for (C = v.key; g !== null; ) {
                if (g.key === C)
                  if (g.tag === 4 && g.stateNode.containerInfo === v.containerInfo && g.stateNode.implementation === v.implementation) {
                    e(
                      p,
                      g.sibling
                    ), z = n(g, v.children || []), z.return = p, p = z;
                    break t;
                  } else {
                    e(p, g);
                    break;
                  }
                else a(p, g);
                g = g.sibling;
              }
              z = Oc(v, p.mode, z), z.return = p, p = z;
            }
            return i(p);
          case $:
            return v = fl(v), J(
              p,
              g,
              v,
              z
            );
        }
        if (ft(v))
          return A(
            p,
            g,
            v,
            z
          );
        if (U(v)) {
          if (C = U(v), typeof C != "function") throw Error(d(150));
          return v = C.call(v), w(
            p,
            g,
            v,
            z
          );
        }
        if (typeof v.then == "function")
          return J(
            p,
            g,
            Vu(v),
            z
          );
        if (v.$$typeof === Ct)
          return J(
            p,
            g,
            Gu(p, v),
            z
          );
        Lu(p, v);
      }
      return typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint" ? (v = "" + v, g !== null && g.tag === 6 ? (e(p, g.sibling), z = n(g, v), z.return = p, p = z) : (e(p, g), z = Nc(v, p.mode, z), z.return = p, p = z), i(p)) : e(p, g);
    }
    return function(p, g, v, z) {
      try {
        Un = 0;
        var C = J(
          p,
          g,
          v,
          z
        );
        return Xl = null, C;
      } catch (B) {
        if (B === Ql || B === Xu) throw B;
        var et = ca(29, B, null, p.mode);
        return et.lanes = z, et.return = p, et;
      } finally {
      }
    };
  }
  var sl = as(!0), es = as(!1), Me = !1;
  function qc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Bc(t, a) {
    t = t.updateQueue, a.updateQueue === t && (a.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Ce(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function De(t, a, e) {
    var l = t.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (ot & 2) !== 0) {
      var n = l.pending;
      return n === null ? a.next = a : (a.next = n.next, n.next = a), l.pending = a, a = wu(t), Yo(t, null, e), a;
    }
    return Du(t, l, a, e), wu(t);
  }
  function Rn(t, a, e) {
    if (a = a.updateQueue, a !== null && (a = a.shared, (e & 4194048) !== 0)) {
      var l = a.lanes;
      l &= t.pendingLanes, e |= l, a.lanes = e, Xf(t, e);
    }
  }
  function Yc(t, a) {
    var e = t.updateQueue, l = t.alternate;
    if (l !== null && (l = l.updateQueue, e === l)) {
      var n = null, u = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var i = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          u === null ? n = u = i : u = u.next = i, e = e.next;
        } while (e !== null);
        u === null ? n = u = a : u = u.next = a;
      } else n = u = a;
      e = {
        baseState: l.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: l.shared,
        callbacks: l.callbacks
      }, t.updateQueue = e;
      return;
    }
    t = e.lastBaseUpdate, t === null ? e.firstBaseUpdate = a : t.next = a, e.lastBaseUpdate = a;
  }
  var Gc = !1;
  function Hn() {
    if (Gc) {
      var t = Gl;
      if (t !== null) throw t;
    }
  }
  function qn(t, a, e, l) {
    Gc = !1;
    var n = t.updateQueue;
    Me = !1;
    var u = n.firstBaseUpdate, i = n.lastBaseUpdate, c = n.shared.pending;
    if (c !== null) {
      n.shared.pending = null;
      var f = c, h = f.next;
      f.next = null, i === null ? u = h : i.next = h, i = f;
      var b = t.alternate;
      b !== null && (b = b.updateQueue, c = b.lastBaseUpdate, c !== i && (c === null ? b.firstBaseUpdate = h : c.next = h, b.lastBaseUpdate = f));
    }
    if (u !== null) {
      var S = n.baseState;
      i = 0, b = h = f = null, c = u;
      do {
        var m = c.lane & -536870913, y = m !== c.lane;
        if (y ? (at & m) === m : (l & m) === m) {
          m !== 0 && m === cl && (Gc = !0), b !== null && (b = b.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          t: {
            var A = t, w = c;
            m = a;
            var J = e;
            switch (w.tag) {
              case 1:
                if (A = w.payload, typeof A == "function") {
                  S = A.call(J, S, m);
                  break t;
                }
                S = A;
                break t;
              case 3:
                A.flags = A.flags & -65537 | 128;
              case 0:
                if (A = w.payload, m = typeof A == "function" ? A.call(J, S, m) : A, m == null) break t;
                S = L({}, S, m);
                break t;
              case 2:
                Me = !0;
            }
          }
          m = c.callback, m !== null && (t.flags |= 64, y && (t.flags |= 8192), y = n.callbacks, y === null ? n.callbacks = [m] : y.push(m));
        } else
          y = {
            lane: m,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, b === null ? (h = b = y, f = S) : b = b.next = y, i |= m;
        if (c = c.next, c === null) {
          if (c = n.shared.pending, c === null)
            break;
          y = c, c = y.next, y.next = null, n.lastBaseUpdate = y, n.shared.pending = null;
        }
      } while (!0);
      b === null && (f = S), n.baseState = f, n.firstBaseUpdate = h, n.lastBaseUpdate = b, u === null && (n.shared.lanes = 0), Ye |= i, t.lanes = i, t.memoizedState = S;
    }
  }
  function ls(t, a) {
    if (typeof t != "function")
      throw Error(d(191, t));
    t.call(a);
  }
  function ns(t, a) {
    var e = t.callbacks;
    if (e !== null)
      for (t.callbacks = null, t = 0; t < e.length; t++)
        ls(e[t], a);
  }
  var we = Va(null), Ku = Va(0);
  function us(t, a) {
    t = ye, zt(Ku, t), zt(we, a), ye = t | a.baseLanes;
  }
  function Qc() {
    zt(Ku, ye), zt(we, we.current);
  }
  function Xc() {
    ye = Ku.current, Vt(we), Vt(Ku);
  }
  var Jt = Va(null), Pt = null;
  function Ue(t) {
    var a = t.alternate;
    zt(kt, kt.current & 1), zt(Jt, t), Pt === null && (a === null || we.current !== null || a.memoizedState !== null) && (Pt = t);
  }
  function Zc(t) {
    zt(kt, kt.current), zt(Jt, t), Pt === null && (Pt = t);
  }
  function is(t) {
    t.tag === 22 ? (zt(kt, kt.current), zt(Jt, t), Pt === null && (Pt = t)) : Re();
  }
  function Re() {
    zt(kt, kt.current), zt(Jt, Jt.current);
  }
  function xa(t) {
    Vt(Jt), Pt === t && (Pt = null), Vt(kt);
  }
  var kt = Va(0);
  function Bn(t, a) {
    zt(Jt, Jt.current), zt(kt, a);
  }
  function Vc(t) {
    Vt(kt), Vt(Jt), Pt === t && (Pt = null);
  }
  function Ju(t) {
    for (var a = t; a !== null; ) {
      if (a.tag === 13) {
        var e = a.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || gf(e) || mf(e)))
          return a;
      } else if (a.tag === 19 && a.memoizedProps.revealOrder !== "independent") {
        if ((a.flags & 128) !== 0) return a;
      } else if (a.child !== null) {
        a.child.return = a, a = a.child;
        continue;
      }
      if (a === t) break;
      for (; a.sibling === null; ) {
        if (a.return === null || a.return === t) return null;
        a = a.return;
      }
      a.sibling.return = a.return, a = a.sibling;
    }
    return null;
  }
  var me = 0, K = null, yt = null, wt = null, ku = !1, Zl = !1, dl = !1, Fu = 0, Yn = 0, Vl = null, F0 = 0;
  function At() {
    throw Error(d(321));
  }
  function Lc(t, a) {
    if (a === null) return !1;
    for (var e = 0; e < a.length && e < t.length; e++)
      if (!ba(t[e], a[e])) return !1;
    return !0;
  }
  function Kc(t, a, e, l, n, u) {
    return me = u, K = a, a.memoizedState = null, a.updateQueue = null, a.lanes = 0, H.H = t === null || t.memoizedState === null ? Zs : Vs, dl = !1, u = e(l, n), dl = !1, Zl && (u = rs(
      a,
      e,
      l,
      n
    )), cs(t), u;
  }
  function cs(t) {
    H.H = ei;
    var a = yt !== null && yt.next !== null;
    if (me = 0, wt = yt = K = null, ku = !1, Yn = 0, Vl = null, a) throw Error(d(300));
    t === null || Ut || (t = t.dependencies, t !== null && Yu(t) && (Ut = !0));
  }
  function rs(t, a, e, l) {
    K = t;
    var n = 0;
    do {
      if (Zl && (Vl = null), Yn = 0, Zl = !1, 25 <= n) throw Error(d(301));
      if (n += 1, wt = yt = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      H.H = lp, u = a(e, l);
    } while (Zl);
    return u;
  }
  function $0() {
    var t = H.H, a = t.useState()[0];
    return a = typeof a.then == "function" ? Gn(a) : a, t = t.useState()[0], (yt !== null ? yt.memoizedState : null) !== t && (K.flags |= 1024), a;
  }
  function Jc() {
    var t = Fu !== 0;
    return Fu = 0, t;
  }
  function kc(t, a, e) {
    a.updateQueue = t.updateQueue, a.flags &= -2053, t.lanes &= ~e;
  }
  function Fc(t) {
    if (ku) {
      for (t = t.memoizedState; t !== null; ) {
        var a = t.queue;
        a !== null && (a.pending = null), t = t.next;
      }
      ku = !1;
    }
    me = 0, wt = yt = K = null, Zl = !1, Yn = Fu = 0, Vl = null;
  }
  function aa() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return wt === null ? K.memoizedState = wt = t : wt = wt.next = t, wt;
  }
  function Mt() {
    if (yt === null) {
      var t = K.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = yt.next;
    var a = wt === null ? K.memoizedState : wt.next;
    if (a !== null)
      wt = a, yt = t;
    else {
      if (t === null)
        throw K.alternate === null ? Error(d(467)) : Error(d(310));
      yt = t, t = {
        memoizedState: yt.memoizedState,
        baseState: yt.baseState,
        baseQueue: yt.baseQueue,
        queue: yt.queue,
        next: null
      }, wt === null ? K.memoizedState = wt = t : wt = wt.next = t;
    }
    return wt;
  }
  function $u() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Gn(t) {
    var a = Yn;
    return Yn += 1, Vl === null && (Vl = []), t = Io(Vl, t, a), a = K, (wt === null ? a.memoizedState : wt.next) === null && (a = a.alternate, H.H = a === null || a.memoizedState === null ? Zs : Vs), t;
  }
  function Wu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Gn(t);
      if (t.$$typeof === T) return;
      if (t.$$typeof === Ct) return Kt(t);
    }
    throw Error(d(438, String(t)));
  }
  function $c(t) {
    var a = null, e = K.updateQueue;
    if (e !== null && (a = e.memoCache), a == null) {
      var l = K.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (a = {
        data: l.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (a == null && (a = { data: [], index: 0 }), e === null && (e = $u(), K.updateQueue = e), e.memoCache = a, e = a.data[a.index], e === void 0)
      for (e = a.data[a.index] = Array(t), l = 0; l < t; l++)
        e[l] = O;
    return a.index++, e;
  }
  function pe(t, a) {
    return typeof a == "function" ? a(t) : a;
  }
  function Iu(t) {
    var a = Mt();
    return Wc(a, yt, t);
  }
  function Wc(t, a, e) {
    var l = t.queue;
    if (l === null) throw Error(d(311));
    l.lastRenderedReducer = e;
    var n = t.baseQueue, u = l.pending;
    if (u !== null) {
      if (n !== null) {
        var i = n.next;
        n.next = u.next, u.next = i;
      }
      a.baseQueue = n = u, l.pending = null;
    }
    if (u = t.baseState, n === null) t.memoizedState = u;
    else {
      a = n.next;
      var c = i = null, f = null, h = a, b = !1;
      do {
        var S = h.lane & -536870913;
        if (S !== h.lane ? (at & S) === S : (me & S) === S) {
          var m = h.revertLane;
          if (m === 0)
            f !== null && (f = f.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: h.action,
              hasEagerState: h.hasEagerState,
              eagerState: h.eagerState,
              next: null
            }), S === cl && (b = !0);
          else if ((me & m) === m) {
            h = h.next, m === cl && (b = !0);
            continue;
          } else
            S = {
              lane: 0,
              revertLane: h.revertLane,
              gesture: null,
              action: h.action,
              hasEagerState: h.hasEagerState,
              eagerState: h.eagerState,
              next: null
            }, f === null ? (c = f = S, i = u) : f = f.next = S, K.lanes |= m, Ye |= m;
          S = h.action, dl && e(u, S), u = h.hasEagerState ? h.eagerState : e(u, S);
        } else
          m = {
            lane: S,
            revertLane: h.revertLane,
            gesture: h.gesture,
            action: h.action,
            hasEagerState: h.hasEagerState,
            eagerState: h.eagerState,
            next: null
          }, f === null ? (c = f = m, i = u) : f = f.next = m, K.lanes |= S, Ye |= S;
        h = h.next;
      } while (h !== null && h !== a);
      if (f === null ? i = u : f.next = c, !ba(u, t.memoizedState) && (Ut = !0, b && (e = Gl, e !== null)))
        throw e;
      t.memoizedState = u, t.baseState = i, t.baseQueue = f, l.lastRenderedState = u;
    }
    return n === null && (l.lanes = 0), [t.memoizedState, l.dispatch];
  }
  function Ic(t) {
    var a = Mt(), e = a.queue;
    if (e === null) throw Error(d(311));
    e.lastRenderedReducer = t;
    var l = e.dispatch, n = e.pending, u = a.memoizedState;
    if (n !== null) {
      e.pending = null;
      var i = n = n.next;
      do
        u = t(u, i.action), i = i.next;
      while (i !== n);
      ba(u, a.memoizedState) || (Ut = !0), a.memoizedState = u, a.baseQueue === null && (a.baseState = u), e.lastRenderedState = u;
    }
    return [u, l];
  }
  function fs(t, a, e) {
    var l = K, n = Mt(), u = F;
    if (u) {
      if (e === void 0) throw Error(d(407));
      e = e();
    } else e = a();
    var i = !ba(
      (yt || n).memoizedState,
      e
    );
    if (i && (n.memoizedState = e, Ut = !0), n = n.queue, ar(ds.bind(null, l, n, t), [
      t
    ]), t = n.getSnapshot !== a || i || wt !== null && (wt.memoizedState.tag & 1) !== 0, Ll(
      t ? 9 : 8,
      { destroy: void 0 },
      ss.bind(null, l, n, e, a),
      null
    ), t) {
      if (l.flags |= 2048, xt === null) throw Error(d(349));
      u || (me & 127) !== 0 || os(l, a, e);
    }
    return e;
  }
  function os(t, a, e) {
    t.flags |= 16384, t = { getSnapshot: a, value: e }, a = K.updateQueue, a === null ? (a = $u(), K.updateQueue = a, a.stores = [t]) : (e = a.stores, e === null ? a.stores = [t] : e.push(t));
  }
  function ss(t, a, e, l) {
    a.value = e, a.getSnapshot = l, gs(a) && ms(t);
  }
  function ds(t, a, e) {
    return e(function() {
      gs(a) && ms(t);
    });
  }
  function gs(t) {
    var a = t.getSnapshot;
    t = t.value;
    try {
      var e = a();
      return !ba(t, e);
    } catch {
      return !0;
    }
  }
  function ms(t) {
    var a = al(t, 2);
    a !== null && sa(a, t, 2);
  }
  function Pc(t) {
    var a = aa();
    if (typeof t == "function") {
      var e = t;
      if (t = e(), dl) {
        Se(!0);
        try {
          e();
        } finally {
          Se(!1);
        }
      }
    }
    return a.memoizedState = a.baseState = t, a.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: pe,
      lastRenderedState: t
    }, a;
  }
  function ps(t, a, e, l) {
    return t.baseState = e, Wc(
      t,
      yt,
      typeof l == "function" ? l : pe
    );
  }
  function W0(t, a, e, l, n) {
    if (ai(t)) throw Error(d(485));
    if (t = a.action, t !== null) {
      var u = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          u.listeners.push(i);
        }
      };
      H.T !== null ? e(!0) : u.isTransition = !1, l(u), e = a.pending, e === null ? (u.next = a.pending = u, hs(a, u)) : (u.next = e.next, a.pending = e.next = u);
    }
  }
  function hs(t, a) {
    var e = a.action, l = a.payload, n = t.state;
    if (a.isTransition) {
      var u = H.T, i = {};
      i.types = u !== null ? u.types : null, H.T = i;
      try {
        var c = e(n, l), f = H.S;
        f !== null && f(i, c), vs(t, a, c);
      } catch (h) {
        tr(t, a, h);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), H.T = u;
      }
    } else
      try {
        u = e(n, l), vs(t, a, u);
      } catch (h) {
        tr(t, a, h);
      }
  }
  function vs(t, a, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(l) {
        ys(t, a, l);
      },
      function(l) {
        return tr(t, a, l);
      }
    ) : ys(t, a, e);
  }
  function ys(t, a, e) {
    a.status = "fulfilled", a.value = e, bs(a), t.state = e, a = t.pending, a !== null && (e = a.next, e === a ? t.pending = null : (e = e.next, a.next = e, hs(t, e)));
  }
  function tr(t, a, e) {
    var l = t.pending;
    if (t.pending = null, l !== null) {
      l = l.next;
      do
        a.status = "rejected", a.reason = e, bs(a), a = a.next;
      while (a !== l);
    }
    t.action = null;
  }
  function bs(t) {
    t = t.listeners;
    for (var a = 0; a < t.length; a++) (0, t[a])();
  }
  function xs(t, a) {
    return a;
  }
  function zs(t, a) {
    if (F) {
      var e = xt.formState;
      if (e !== null) {
        t: {
          var l = K;
          if (F) {
            if (St) {
              a: {
                for (var n = St, u = Da; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break a;
                  }
                  if (n = Ua(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break a;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                St = Ua(
                  n.nextSibling
                ), l = n.data === "F!";
                break t;
              }
            }
            Oe(l);
          }
          l = !1;
        }
        l && (a = e[0]);
      }
    }
    return e = aa(), e.memoizedState = e.baseState = a, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: xs,
      lastRenderedState: a
    }, e.queue = l, e = Gs.bind(
      null,
      K,
      l
    ), l.dispatch = e, l = Pc(!1), u = ir.bind(
      null,
      K,
      !1,
      l.queue
    ), l = aa(), n = {
      state: a,
      dispatch: null,
      action: t,
      pending: null
    }, l.queue = n, e = W0.bind(
      null,
      K,
      n,
      u,
      e
    ), n.dispatch = e, l.memoizedState = t, [a, e, !1];
  }
  function Ss(t) {
    var a = Mt();
    return Ts(a, yt, t);
  }
  function Ts(t, a, e) {
    if (a = Wc(
      t,
      a,
      xs
    )[0], t = Iu(pe)[0], typeof a == "object" && a !== null && typeof a.then == "function")
      try {
        var l = Gn(a);
      } catch (i) {
        throw i === Ql ? Xu : i;
      }
    else l = a;
    a = Mt();
    var n = a.queue, u = n.dispatch;
    return e !== a.memoizedState && (K.flags |= 2048, Ll(
      9,
      { destroy: void 0 },
      I0.bind(null, n, e),
      null
    )), [l, u, t];
  }
  function I0(t, a) {
    t.action = a;
  }
  function Es(t) {
    var a = Mt(), e = yt;
    if (e !== null)
      return Ts(a, e, t);
    Mt(), a = a.memoizedState, e = Mt();
    var l = e.queue.dispatch;
    return e.memoizedState = t, [a, l, !1];
  }
  function Ll(t, a, e, l) {
    return t = { tag: t, create: e, deps: l, inst: a, next: null }, a = K.updateQueue, a === null && (a = $u(), K.updateQueue = a), e = a.lastEffect, e === null ? a.lastEffect = t.next = t : (l = e.next, e.next = t, t.next = l, a.lastEffect = t), t;
  }
  function _s() {
    return Mt().memoizedState;
  }
  function Pu(t, a, e, l) {
    var n = aa();
    K.flags |= t, n.memoizedState = Ll(
      1 | a,
      { destroy: void 0 },
      e,
      l === void 0 ? null : l
    );
  }
  function ti(t, a, e, l) {
    var n = Mt();
    l = l === void 0 ? null : l;
    var u = n.memoizedState.inst;
    yt !== null && l !== null && Lc(l, yt.memoizedState.deps) ? n.memoizedState = Ll(a, u, e, l) : (K.flags |= t, n.memoizedState = Ll(
      1 | a,
      u,
      e,
      l
    ));
  }
  function Ns(t, a) {
    Pu(8390656, 8, t, a);
  }
  function ar(t, a) {
    ti(2048, 8, t, a);
  }
  function P0(t) {
    K.flags |= 4;
    var a = K.updateQueue;
    if (a === null)
      a = $u(), K.updateQueue = a, a.events = [t];
    else {
      var e = a.events;
      e === null ? a.events = [t] : e.push(t);
    }
  }
  function Os(t) {
    var a = Mt().memoizedState;
    return P0({ ref: a, nextImpl: t }), function() {
      if ((ot & 2) !== 0) throw Error(d(440));
      return a.impl.apply(void 0, arguments);
    };
  }
  function As(t, a) {
    return ti(4, 2, t, a);
  }
  function js(t, a) {
    return ti(4, 4, t, a);
  }
  function Ms(t, a) {
    if (typeof a == "function") {
      t = t();
      var e = a(t);
      return function() {
        typeof e == "function" ? e() : a(null);
      };
    }
    if (a != null)
      return t = t(), a.current = t, function() {
        a.current = null;
      };
  }
  function Cs(t, a, e) {
    e = e != null ? e.concat([t]) : null, ti(4, 4, Ms.bind(null, a, t), e);
  }
  function er() {
  }
  function Ds(t, a) {
    var e = Mt();
    a = a === void 0 ? null : a;
    var l = e.memoizedState;
    return a !== null && Lc(a, l[1]) ? l[0] : (e.memoizedState = [t, a], t);
  }
  function ws(t, a) {
    var e = Mt();
    a = a === void 0 ? null : a;
    var l = e.memoizedState;
    if (a !== null && Lc(a, l[1]))
      return l[0];
    if (l = t(), dl) {
      Se(!0);
      try {
        t();
      } finally {
        Se(!1);
      }
    }
    return e.memoizedState = [l, a], l;
  }
  function lr(t, a, e) {
    return e === void 0 || (me & 1073741824) !== 0 && (at & 261930) === 0 ? t.memoizedState = a : (t.memoizedState = e, t = Zd(), K.lanes |= t, Ye |= t, e);
  }
  function Us(t, a, e, l) {
    return ba(e, a) ? e : we.current !== null ? (t = lr(t, e, l), ba(t, a) || (Ut = !0), t) : (me & 106) === 0 || (me & 1073741824) !== 0 && (at & 261930) === 0 ? (Ut = !0, t.memoizedState = e) : (t = Zd(), K.lanes |= t, Ye |= t, a);
  }
  function Rs(t, a, e, l, n) {
    var u = Z.p;
    Z.p = u !== 0 && 8 > u ? u : 8;
    var i = H.T, c = {};
    c.types = i !== null ? i.types : null, H.T = c, ir(t, !1, a, e);
    try {
      var f = n(), h = H.S;
      if (h !== null && h(c, f), f !== null && typeof f == "object" && typeof f.then == "function") {
        var b = k0(
          f,
          l
        );
        Qn(
          t,
          a,
          b,
          Ea(t)
        );
      } else
        Qn(
          t,
          a,
          l,
          Ea(t)
        );
    } catch (S) {
      Qn(
        t,
        a,
        { then: function() {
        }, status: "rejected", reason: S },
        Ea()
      );
    } finally {
      Z.p = u, i !== null && c.types !== null && (i.types = c.types), H.T = i;
    }
  }
  function tp() {
  }
  function nr(t, a, e, l) {
    if (t.tag !== 5) throw Error(d(476));
    var n = Hs(t).queue;
    Rs(
      t,
      n,
      a,
      ne,
      e === null ? tp : function() {
        return qs(t), e(l);
      }
    );
  }
  function Hs(t) {
    var a = t.memoizedState;
    if (a !== null) return a;
    a = {
      memoizedState: ne,
      baseState: ne,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: pe,
        lastRenderedState: ne
      },
      next: null
    };
    var e = {};
    return a.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: pe,
        lastRenderedState: e
      },
      next: null
    }, t.memoizedState = a, t = t.alternate, t !== null && (t.memoizedState = a), a;
  }
  function qs(t) {
    var a = Hs(t);
    a.next === null && (a = t.alternate.memoizedState), Qn(
      t,
      a.next.queue,
      {},
      Ea()
    );
  }
  function ur() {
    return Kt(sn);
  }
  function Bs() {
    return Mt().memoizedState;
  }
  function Ys() {
    return Mt().memoizedState;
  }
  function ap(t) {
    for (var a = t.return; a !== null; ) {
      switch (a.tag) {
        case 24:
        case 3:
          var e = Ea();
          t = Ce(e);
          var l = De(a, t, e);
          l !== null && (sa(l, a, e), Rn(l, a, e)), a = { cache: wc() }, t.payload = a;
          return;
      }
      a = a.return;
    }
  }
  function ep(t, a, e) {
    var l = Ea();
    e = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ai(t) ? Qs(a, e) : (e = Ec(t, a, e, l), e !== null && (sa(e, t, l), Xs(e, a, l)));
  }
  function Gs(t, a, e) {
    var l = Ea();
    Qn(t, a, e, l);
  }
  function Qn(t, a, e, l) {
    var n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ai(t)) Qs(a, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = a.lastRenderedReducer, u !== null))
        try {
          var i = a.lastRenderedState, c = u(i, e);
          if (n.hasEagerState = !0, n.eagerState = c, ba(c, i))
            return Du(t, a, n, 0), xt === null && Cu(), !1;
        } catch {
        } finally {
        }
      if (e = Ec(t, a, n, l), e !== null)
        return sa(e, t, l), Xs(e, a, l), !0;
    }
    return !1;
  }
  function ir(t, a, e, l) {
    if (l = {
      lane: 2,
      revertLane: $r(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ai(t)) {
      if (a) throw Error(d(479));
    } else
      a = Ec(
        t,
        e,
        l,
        2
      ), a !== null && sa(a, t, 2);
  }
  function ai(t) {
    var a = t.alternate;
    return t === K || a !== null && a === K;
  }
  function Qs(t, a) {
    Zl = ku = !0;
    var e = t.pending;
    e === null ? a.next = a : (a.next = e.next, e.next = a), t.pending = a;
  }
  function Xs(t, a, e) {
    if ((e & 4194048) !== 0) {
      var l = a.lanes;
      l &= t.pendingLanes, e |= l, a.lanes = e, Xf(t, e);
    }
  }
  var ei = {
    readContext: Kt,
    use: Wu,
    useCallback: At,
    useContext: At,
    useEffect: At,
    useImperativeHandle: At,
    useLayoutEffect: At,
    useInsertionEffect: At,
    useMemo: At,
    useReducer: At,
    useRef: At,
    useState: At,
    useDebugValue: At,
    useDeferredValue: At,
    useTransition: At,
    useSyncExternalStore: At,
    useId: At,
    useHostTransitionStatus: At,
    useFormState: At,
    useActionState: At,
    useOptimistic: At,
    useMemoCache: At,
    useCacheRefresh: At,
    useEffectEvent: At
  }, Zs = {
    readContext: Kt,
    use: Wu,
    useCallback: function(t, a) {
      return aa().memoizedState = [
        t,
        a === void 0 ? null : a
      ], t;
    },
    useContext: Kt,
    useEffect: Ns,
    useImperativeHandle: function(t, a, e) {
      e = e != null ? e.concat([t]) : null, Pu(
        4194308,
        4,
        Ms.bind(null, a, t),
        e
      );
    },
    useLayoutEffect: function(t, a) {
      return Pu(4194308, 4, t, a);
    },
    useInsertionEffect: function(t, a) {
      Pu(4, 2, t, a);
    },
    useMemo: function(t, a) {
      var e = aa();
      a = a === void 0 ? null : a;
      var l = t();
      if (dl) {
        Se(!0);
        try {
          t();
        } finally {
          Se(!1);
        }
      }
      return e.memoizedState = [l, a], l;
    },
    useReducer: function(t, a, e) {
      var l = aa();
      if (e !== void 0) {
        var n = e(a);
        if (dl) {
          Se(!0);
          try {
            e(a);
          } finally {
            Se(!1);
          }
        }
      } else n = a;
      return l.memoizedState = l.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, l.queue = t, t = t.dispatch = ep.bind(
        null,
        K,
        t
      ), [l.memoizedState, t];
    },
    useRef: function(t) {
      var a = aa();
      return t = { current: t }, a.memoizedState = t;
    },
    useState: function(t) {
      t = Pc(t);
      var a = t.queue, e = Gs.bind(null, K, a);
      return a.dispatch = e, [t.memoizedState, e];
    },
    useDebugValue: er,
    useDeferredValue: function(t, a) {
      var e = aa();
      return lr(e, t, a);
    },
    useTransition: function() {
      var t = Pc(!1);
      return t = Rs.bind(
        null,
        K,
        t.queue,
        !0,
        !1
      ), aa().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, a, e) {
      var l = K, n = aa();
      if (F) {
        if (e === void 0)
          throw Error(d(407));
        e = e();
      } else {
        if (e = a(), xt === null)
          throw Error(d(349));
        (at & 127) !== 0 || os(l, a, e);
      }
      n.memoizedState = e;
      var u = { value: e, getSnapshot: a };
      return n.queue = u, Ns(ds.bind(null, l, u, t), [
        t
      ]), l.flags |= 2048, Ll(
        9,
        { destroy: void 0 },
        ss.bind(
          null,
          l,
          u,
          e,
          a
        ),
        null
      ), e;
    },
    useId: function() {
      var t = aa(), a = xt.identifierPrefix;
      if (F) {
        var e = ka, l = Ja;
        e = (l & ~(1 << 32 - va(l) - 1)).toString(32) + e, a = "_" + a + "R_" + e, e = Fu++, 0 < e && (a += "H" + e.toString(32)), a += "_";
      } else
        e = F0++, a = "_" + a + "r_" + e.toString(32) + "_";
      return t.memoizedState = a;
    },
    useHostTransitionStatus: ur,
    useFormState: zs,
    useActionState: zs,
    useOptimistic: function(t) {
      var a = aa();
      a.memoizedState = a.baseState = t;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return a.queue = e, a = ir.bind(
        null,
        K,
        !0,
        e
      ), e.dispatch = a, [t, a];
    },
    useMemoCache: $c,
    useCacheRefresh: function() {
      return aa().memoizedState = ap.bind(
        null,
        K
      );
    },
    useEffectEvent: function(t) {
      var a = aa(), e = { impl: t };
      return a.memoizedState = e, function() {
        if ((ot & 2) !== 0)
          throw Error(d(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, Vs = {
    readContext: Kt,
    use: Wu,
    useCallback: Ds,
    useContext: Kt,
    useEffect: ar,
    useImperativeHandle: Cs,
    useInsertionEffect: As,
    useLayoutEffect: js,
    useMemo: ws,
    useReducer: Iu,
    useRef: _s,
    useState: function() {
      return Iu(pe);
    },
    useDebugValue: er,
    useDeferredValue: function(t, a) {
      var e = Mt();
      return Us(
        e,
        yt.memoizedState,
        t,
        a
      );
    },
    useTransition: function() {
      var t = Iu(pe)[0], a = Mt().memoizedState;
      return [
        typeof t == "boolean" ? t : Gn(t),
        a
      ];
    },
    useSyncExternalStore: fs,
    useId: Bs,
    useHostTransitionStatus: ur,
    useFormState: Ss,
    useActionState: Ss,
    useOptimistic: function(t, a) {
      var e = Mt();
      return ps(e, yt, t, a);
    },
    useMemoCache: $c,
    useCacheRefresh: Ys,
    useEffectEvent: Os
  }, lp = {
    readContext: Kt,
    use: Wu,
    useCallback: Ds,
    useContext: Kt,
    useEffect: ar,
    useImperativeHandle: Cs,
    useInsertionEffect: As,
    useLayoutEffect: js,
    useMemo: ws,
    useReducer: Ic,
    useRef: _s,
    useState: function() {
      return Ic(pe);
    },
    useDebugValue: er,
    useDeferredValue: function(t, a) {
      var e = Mt();
      return yt === null ? lr(e, t, a) : Us(
        e,
        yt.memoizedState,
        t,
        a
      );
    },
    useTransition: function() {
      var t = Ic(pe)[0], a = Mt().memoizedState;
      return [
        typeof t == "boolean" ? t : Gn(t),
        a
      ];
    },
    useSyncExternalStore: fs,
    useId: Bs,
    useHostTransitionStatus: ur,
    useFormState: Es,
    useActionState: Es,
    useOptimistic: function(t, a) {
      var e = Mt();
      return yt !== null ? ps(e, yt, t, a) : (e.baseState = t, [t, e.queue.dispatch]);
    },
    useMemoCache: $c,
    useCacheRefresh: Ys,
    useEffectEvent: Os
  };
  function cr(t, a, e, l) {
    a = t.memoizedState, e = e(l, a), e = e == null ? a : L({}, a, e), t.memoizedState = e, t.lanes === 0 && (t.updateQueue.baseState = e);
  }
  var rr = {
    enqueueSetState: function(t, a, e) {
      t = t._reactInternals;
      var l = Ea(), n = Ce(l);
      n.payload = a, e != null && (n.callback = e), a = De(t, n, l), a !== null && (sa(a, t, l), Rn(a, t, l));
    },
    enqueueReplaceState: function(t, a, e) {
      t = t._reactInternals;
      var l = Ea(), n = Ce(l);
      n.tag = 1, n.payload = a, e != null && (n.callback = e), a = De(t, n, l), a !== null && (sa(a, t, l), Rn(a, t, l));
    },
    enqueueForceUpdate: function(t, a) {
      t = t._reactInternals;
      var e = Ea(), l = Ce(e);
      l.tag = 2, a != null && (l.callback = a), a = De(t, l, e), a !== null && (sa(a, t, e), Rn(a, t, e));
    }
  };
  function Ls(t, a, e, l, n, u, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(l, u, i) : a.prototype && a.prototype.isPureReactComponent ? !On(e, l) || !On(n, u) : !0;
  }
  function Ks(t, a, e, l) {
    t = a.state, typeof a.componentWillReceiveProps == "function" && a.componentWillReceiveProps(e, l), typeof a.UNSAFE_componentWillReceiveProps == "function" && a.UNSAFE_componentWillReceiveProps(e, l), a.state !== t && rr.enqueueReplaceState(a, a.state, null);
  }
  function gl(t, a) {
    var e = a;
    if ("ref" in a) {
      e = {};
      for (var l in a)
        l !== "ref" && (e[l] = a[l]);
    }
    if (t = t.defaultProps) {
      e === a && (e = L({}, e));
      for (var n in t)
        e[n] === void 0 && (e[n] = t[n]);
    }
    return e;
  }
  function Js(t) {
    Mu(t);
  }
  function ks(t) {
    console.error(t);
  }
  function Fs(t) {
    Mu(t);
  }
  function li(t, a) {
    try {
      var e = t.onUncaughtError;
      e(a.value, { componentStack: a.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function $s(t, a, e) {
    try {
      var l = t.onCaughtError;
      l(e.value, {
        componentStack: e.stack,
        errorBoundary: a.tag === 1 ? a.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function fr(t, a, e) {
    return e = Ce(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      li(t, a);
    }, e;
  }
  function Ws(t) {
    return t = Ce(t), t.tag = 3, t;
  }
  function Is(t, a, e, l) {
    var n = e.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = l.value;
      t.payload = function() {
        return n(u);
      }, t.callback = function() {
        $s(a, e, l);
      };
    }
    var i = e.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      $s(a, e, l), typeof n != "function" && (Ge === null ? Ge = /* @__PURE__ */ new Set([this]) : Ge.add(this));
      var c = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function np(t, a, e, l, n) {
    if (e.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (a = e.alternate, a !== null && ul(
        a,
        e,
        n,
        !0
      ), e = Jt.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return Pt === null ? Ei() : e.alternate === null && jt === 0 && (jt = 3), e.flags &= -257, e.flags |= 65536, e.lanes = n, l === Zu ? e.flags |= 16384 : (a = e.updateQueue, a === null ? e.updateQueue = /* @__PURE__ */ new Set([l]) : a.add(l), Jr(t, l, n)), !1;
          case 22:
            return e.flags |= 65536, l === Zu ? e.flags |= 16384 : (a = e.updateQueue, a === null ? (a = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, e.updateQueue = a) : (e = a.retryQueue, e === null ? a.retryQueue = /* @__PURE__ */ new Set([l]) : e.add(l)), Jr(t, l, n)), !1;
        }
        throw Error(d(435, e.tag));
      }
      return Jr(t, l, n), Ei(), !1;
    }
    if (F)
      return a = Jt.current, a !== null ? ((a.flags & 65536) === 0 && (a.flags |= 256), a.flags |= 65536, a.lanes = n, l !== jc && (t = Error(d(422), { cause: l }), Mn(ja(t, e)))) : (l !== jc && (a = Error(d(423), {
        cause: l
      }), Mn(
        ja(a, e)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, l = ja(l, e), n = fr(
        t.stateNode,
        l,
        n
      ), Yc(t, n), jt !== 4 && (jt = 2)), !1;
    var u = Error(d(520), { cause: l });
    if (u = ja(u, e), Fn === null ? Fn = [u] : Fn.push(u), jt !== 4 && (jt = 2), a === null) return !0;
    l = ja(l, e), e = a;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, t = n & -n, e.lanes |= t, t = fr(e.stateNode, l, t), Yc(e, t), !1;
        case 1:
          if (a = e.type, u = e.stateNode, (e.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Ge === null || !Ge.has(u))))
            return e.flags |= 65536, n &= -n, e.lanes |= n, n = Ws(n), Is(
              n,
              t,
              e,
              l
            ), Yc(e, n), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var or = Error(d(461)), Ut = !1;
  function qt(t, a, e, l) {
    a.child = t === null ? es(a, null, e, l) : sl(
      a,
      t.child,
      e,
      l
    );
  }
  function Ps(t, a, e, l, n) {
    e = e.render;
    var u = a.ref;
    if ("ref" in l) {
      var i = {};
      for (var c in l)
        c !== "ref" && (i[c] = l[c]);
    } else i = l;
    return il(a), l = Kc(
      t,
      a,
      e,
      i,
      u,
      n
    ), c = Jc(), t !== null && !Ut ? (kc(t, a, n), he(t, a, n)) : (F && c && Hu(a), a.flags |= 1, qt(t, a, l, n), a.child);
  }
  function td(t, a, e, l, n) {
    if (t === null) {
      var u = e.type;
      return typeof u == "function" && !_c(u) && u.defaultProps === void 0 && e.compare === null ? (a.tag = 15, a.type = u, ad(
        t,
        a,
        u,
        l,
        n
      )) : (t = Uu(
        e.type,
        null,
        l,
        a,
        a.mode,
        n
      ), t.ref = a.ref, t.return = a, a.child = t);
    }
    if (u = t.child, !yr(t, n)) {
      var i = u.memoizedProps;
      if (e = e.compare, e = e !== null ? e : On, e(i, l) && t.ref === a.ref)
        return he(t, a, n);
    }
    return a.flags |= 1, t = oe(u, l), t.ref = a.ref, t.return = a, a.child = t;
  }
  function ad(t, a, e, l, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (On(u, l) && t.ref === a.ref)
        if (Ut = !1, a.pendingProps = l = u, yr(t, n))
          (t.flags & 131072) !== 0 && (Ut = !0);
        else
          return a.lanes = t.lanes, he(t, a, n);
    }
    return sr(
      t,
      a,
      e,
      l,
      n
    );
  }
  function ed(t, a, e, l) {
    var n = l.children, u = t !== null ? t.memoizedState : null;
    if (t === null && a.stateNode === null && (a.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((a.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | e : e, t !== null) {
          for (l = a.child = t.child, n = 0; l !== null; )
            n = n | l.lanes | l.childLanes, l = l.sibling;
          l = n & ~u;
        } else l = 0, a.child = null;
        return ld(
          t,
          a,
          u,
          e,
          l
        );
      }
      if ((e & 536870912) !== 0)
        a.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Qu(
          a,
          u !== null ? u.cachePool : null
        ), u !== null ? us(a, u) : Qc(), is(a);
      else
        return l = a.lanes = 536870912, ld(
          t,
          a,
          u !== null ? u.baseLanes | e : e,
          e,
          l
        );
    } else
      u !== null ? (Qu(a, u.cachePool), us(a, u), Re(), a.memoizedState = null) : (t !== null && Qu(a, null), Qc(), Re());
    return qt(t, a, n, e), a.child;
  }
  function Xn(t, a) {
    return t !== null && t.tag === 22 || a.stateNode !== null || (a.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.sibling;
  }
  function ld(t, a, e, l, n) {
    var u = Rc();
    return u = u === null ? null : { parent: Dt._currentValue, pool: u }, a.memoizedState = {
      baseLanes: e,
      cachePool: u
    }, t !== null && Qu(a, null), Qc(), is(a), t !== null && ul(t, a, l, !0), a.childLanes = n, null;
  }
  function ni(t, a) {
    return a = ui(
      { mode: a.mode, children: a.children },
      t.mode
    ), a.ref = t.ref, t.child = a, a.return = t, a;
  }
  function nd(t, a, e) {
    return sl(a, t.child, null, e), t = ni(a, a.pendingProps), t.flags |= 2, xa(a), a.memoizedState = null, t;
  }
  function up(t, a, e) {
    var l = a.pendingProps, n = (a.flags & 128) !== 0;
    if (a.flags &= -129, t === null) {
      if (F) {
        if (l.mode === "hidden")
          return t = ni(a, l), a.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Xn(null, t);
        if (Zc(a), (t = St) ? (t = Mg(
          t,
          Da
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (a.memoizedState = {
          dehydrated: t,
          treeContext: _e !== null ? { id: Ja, overflow: ka } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Qo(t), e.return = a, a.child = e, Gt = a, St = null)) : t = null, t === null) throw Oe(a);
        return a.lanes = 536870912, null;
      }
      return ni(a, l);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if (Zc(a), n)
        if (a.flags & 256)
          a.flags &= -257, a = nd(
            t,
            a,
            e
          );
        else if (a.memoizedState !== null)
          a.child = t.child, a.flags |= 128, a = null;
        else throw Error(d(558));
      else if (Ut || ul(t, a, e, !1), n = (e & t.childLanes) !== 0, Ut || n) {
        if (we.current === null) {
          if (l = xt, l !== null && (i = Zf(l, e), i !== 0 && i !== u.retryLane))
            throw u.retryLane = i, al(t, i), sa(l, t, i), or;
          Ei();
        }
        a = nd(
          t,
          a,
          e
        );
      } else
        t = u.treeContext, St = Ua(i.nextSibling), Gt = a, F = !0, Ne = null, Da = !1, t !== null && Vo(a, t), a = ni(a, l), a.flags |= 134221824;
      return a;
    }
    return t = oe(t.child, {
      mode: l.mode,
      children: l.children
    }), t.ref = a.ref, a.child = t, t.return = a, t;
  }
  function Kl(t, a) {
    var e = a.ref;
    if (e === null)
      t !== null && t.ref !== null && (a.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(d(284));
      (t === null || t.ref !== e) && (a.flags |= 4194816);
    }
  }
  function sr(t, a, e, l, n) {
    return il(a), e = Kc(
      t,
      a,
      e,
      l,
      void 0,
      n
    ), l = Jc(), t !== null && !Ut ? (kc(t, a, n), he(t, a, n)) : (F && l && Hu(a), a.flags |= 1, qt(t, a, e, n), a.child);
  }
  function ud(t, a, e, l, n, u) {
    return il(a), a.updateQueue = null, e = rs(
      a,
      l,
      e,
      n
    ), cs(t), l = Jc(), t !== null && !Ut ? (kc(t, a, u), he(t, a, u)) : (F && l && Hu(a), a.flags |= 1, qt(t, a, e, u), a.child);
  }
  function id(t, a, e, l, n) {
    if (il(a), a.stateNode === null) {
      var u = Hl, i = e.contextType;
      typeof i == "object" && i !== null && (u = Kt(i)), u = new e(l, u), a.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = rr, a.stateNode = u, u._reactInternals = a, u = a.stateNode, u.props = l, u.state = a.memoizedState, u.refs = {}, qc(a), i = e.contextType, u.context = typeof i == "object" && i !== null ? Kt(i) : Hl, u.state = a.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (cr(
        a,
        e,
        i,
        l
      ), u.state = a.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && rr.enqueueReplaceState(u, u.state, null), qn(a, l, u, n), Hn(), u.state = a.memoizedState), typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !0;
    } else if (t === null) {
      u = a.stateNode;
      var c = a.memoizedProps, f = gl(e, c);
      u.props = f;
      var h = u.context, b = e.contextType;
      i = Hl, typeof b == "object" && b !== null && (i = Kt(b));
      var S = e.getDerivedStateFromProps;
      b = typeof S == "function" || typeof u.getSnapshotBeforeUpdate == "function", c = a.pendingProps !== c, b || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c || h !== i) && Ks(
        a,
        u,
        l,
        i
      ), Me = !1;
      var m = a.memoizedState;
      u.state = m, qn(a, l, u, n), Hn(), h = a.memoizedState, c || m !== h || Me ? (typeof S == "function" && (cr(
        a,
        e,
        S,
        l
      ), h = a.memoizedState), (f = Me || Ls(
        a,
        e,
        f,
        l,
        m,
        h,
        i
      )) ? (b || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (a.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), a.memoizedProps = l, a.memoizedState = h), u.props = l, u.state = h, u.context = i, l = f) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !1);
    } else {
      u = a.stateNode, Bc(t, a), i = a.memoizedProps, b = gl(e, i), u.props = b, S = a.pendingProps, m = u.context, h = e.contextType, f = Hl, typeof h == "object" && h !== null && (f = Kt(h)), c = e.getDerivedStateFromProps, (h = typeof c == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== S || m !== f) && Ks(
        a,
        u,
        l,
        f
      ), Me = !1, m = a.memoizedState, u.state = m, qn(a, l, u, n), Hn();
      var y = a.memoizedState;
      i !== S || m !== y || Me || t !== null && t.dependencies !== null && Yu(t.dependencies) ? (typeof c == "function" && (cr(
        a,
        e,
        c,
        l
      ), y = a.memoizedState), (b = Me || Ls(
        a,
        e,
        b,
        l,
        m,
        y,
        f
      ) || t !== null && t.dependencies !== null && Yu(t.dependencies)) ? (h || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, y, f), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        l,
        y,
        f
      )), typeof u.componentDidUpdate == "function" && (a.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (a.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && m === t.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && m === t.memoizedState || (a.flags |= 1024), a.memoizedProps = l, a.memoizedState = y), u.props = l, u.state = y, u.context = f, l = b) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && m === t.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && m === t.memoizedState || (a.flags |= 1024), l = !1);
    }
    return u = l, Kl(t, a), l = (a.flags & 128) !== 0, u || l ? (u = a.stateNode, e = l && typeof e.getDerivedStateFromError != "function" ? null : u.render(), a.flags |= 1, t !== null && l ? (a.child = sl(
      a,
      t.child,
      null,
      n
    ), a.child = sl(
      a,
      null,
      e,
      n
    )) : qt(t, a, e, n), a.memoizedState = u.state, t = a.child) : t = he(
      t,
      a,
      n
    ), t;
  }
  function cd(t, a, e, l) {
    return ll(), a.flags |= 256, qt(t, a, e, l), a.child;
  }
  var dr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function gr(t) {
    return { baseLanes: t, cachePool: $o() };
  }
  function mr(t, a, e) {
    return t = t !== null ? t.childLanes & ~e : 0, a && (t |= Ta), t;
  }
  function rd(t, a, e) {
    var l = a.pendingProps, n = !1, u = (a.flags & 128) !== 0, i;
    if ((i = u) || (i = t !== null && t.memoizedState === null ? !1 : (kt.current & 2) !== 0), i && (n = !0, a.flags &= -129), i = (a.flags & 32) !== 0, a.flags &= -33, t === null) {
      if (F) {
        if (n ? Ue(a) : Re(), (t = St) ? (t = Mg(
          t,
          Da
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (a.memoizedState = {
          dehydrated: t,
          treeContext: _e !== null ? { id: Ja, overflow: ka } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Qo(t), e.return = a, a.child = e, Gt = a, St = null)) : t = null, t === null) throw Oe(a);
        return mf(t) ? a.lanes = 32 : a.lanes = 536870912, null;
      }
      return u = l.children, l = l.fallback, n ? (Re(), n = a.mode, u = ui(
        { mode: "hidden", children: u },
        n
      ), l = el(
        l,
        n,
        e,
        null
      ), u.return = a, l.return = a, u.sibling = l, a.child = u, l = a.child, l.memoizedState = gr(e), l.childLanes = mr(
        t,
        i,
        e
      ), a.memoizedState = dr, Xn(null, l)) : (Ue(a), pr(a, u));
    }
    var c = t.memoizedState;
    if (c !== null) {
      var f = c.dehydrated;
      if (f !== null)
        return ip(
          t,
          a,
          u,
          i,
          l,
          f,
          c,
          e
        );
    }
    return n ? (Re(), n = l.fallback, u = a.mode, c = t.child, f = c.sibling, l = oe(c, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = c.subtreeFlags & 1206910976, f !== null ? n = oe(f, n) : (n = el(
      n,
      u,
      e,
      null
    ), n.flags |= 2), n.return = a, l.return = a, l.sibling = n, a.child = l, Xn(null, l), l = a.child, n = t.child.memoizedState, n === null ? n = gr(e) : (u = n.cachePool, u !== null ? (c = Dt._currentValue, u = u.parent !== c ? { parent: c, pool: c } : u) : u = $o(), n = {
      baseLanes: n.baseLanes | e,
      cachePool: u
    }), l.memoizedState = n, l.childLanes = mr(
      t,
      i,
      e
    ), a.memoizedState = dr, Xn(t.child, l)) : (Ue(a), e = t.child, t = e.sibling, e = oe(e, {
      mode: "visible",
      children: l.children
    }), e.return = a, e.sibling = null, t !== null && (i = a.deletions, i === null ? (a.deletions = [t], a.flags |= 16) : i.push(t)), a.child = e, a.memoizedState = null, e);
  }
  function pr(t, a) {
    return a = ui(
      { mode: "visible", children: a },
      t.mode
    ), a.return = t, t.child = a;
  }
  function ui(t, a) {
    return t = ca(22, t, null, a), t.lanes = 0, t;
  }
  function ii(t, a, e) {
    return sl(a, t.child, null, e), t = pr(
      a,
      a.pendingProps.children
    ), t.flags |= 2, a.memoizedState = null, t;
  }
  function ip(t, a, e, l, n, u, i, c) {
    if (e)
      return a.flags & 256 ? (Ue(a), a.flags &= -257, ii(
        t,
        a,
        c
      )) : a.memoizedState !== null ? (Re(), a.child = t.child, a.flags |= 128, null) : (Re(), u = n.fallback, i = a.mode, n = ui(
        { mode: "visible", children: n.children },
        i
      ), u = el(
        u,
        i,
        c,
        null
      ), u.flags |= 2, n.return = a, u.return = a, n.sibling = u, a.child = n, sl(a, t.child, null, c), n = a.child, n.memoizedState = gr(c), n.childLanes = mr(
        t,
        l,
        c
      ), a.memoizedState = dr, Xn(null, n));
    if (Ue(a), mf(u)) {
      if (l = u.nextSibling && u.nextSibling.dataset, l) var f = l.dgst;
      return l = f, l !== "" && (n = Error(d(419)), n.stack = "", n.digest = l, Mn({ value: n, source: null, stack: null })), ii(
        t,
        a,
        c
      );
    }
    if (Ut || ul(t, a, c, !1), l = (c & t.childLanes) !== 0, Ut || l) {
      if (we.current !== null)
        return ii(
          t,
          a,
          c
        );
      if (l = xt, l !== null && (n = Zf(
        l,
        c
      ), n !== 0 && n !== i.retryLane))
        throw i.retryLane = n, al(t, n), sa(l, t, n), or;
      return gf(u) || Ei(), ii(
        t,
        a,
        c
      );
    }
    return gf(u) ? (a.flags |= 192, a.child = t.child, null) : (t = i.treeContext, St = Ua(u.nextSibling), Gt = a, F = !0, Ne = null, Da = !1, t !== null && Vo(a, t), a = pr(
      a,
      n.children
    ), a.flags |= 134221824, a);
  }
  function fd(t, a, e) {
    t.lanes |= a;
    var l = t.alternate;
    l !== null && (l.lanes |= a), Bu(t.return, a, e);
  }
  function od(t) {
    for (var a = null; t !== null; ) {
      var e = t.alternate;
      e !== null && Ju(e) === null && (a = t), t = t.sibling;
    }
    return a;
  }
  function ci(t, a, e, l, n, u) {
    var i = t.memoizedState;
    i === null ? t.memoizedState = {
      isBackwards: a,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: e,
      tailMode: n,
      treeForkCount: u
    } : (i.isBackwards = a, i.rendering = null, i.renderingStartTime = 0, i.last = l, i.tail = e, i.tailMode = n, i.treeForkCount = u);
  }
  function hr(t) {
    var a = t.child;
    for (t.child = null; a !== null; ) {
      var e = a.sibling;
      a.sibling = t.child, t.child = a, a = e;
    }
  }
  function vr(t, a, e) {
    var l = a.pendingProps, n = l.revealOrder, u = l.tail;
    l = l.children;
    var i = kt.current;
    if (a.flags & 128)
      return Bn(a, i), null;
    var c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, a.flags |= 128) : i &= 1, Bn(a, i), n === "backwards" && t !== null ? (hr(t), qt(t, a, l, e), hr(t)) : qt(t, a, l, e), l = F ? jn : 0, !c && t !== null && (t.flags & 128) !== 0)
      t: for (t = a.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && fd(t, e, a);
        else if (t.tag === 19)
          fd(t, e, a);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === a) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === a)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (n) {
      case "backwards":
        e = od(a.child), e === null ? (n = a.child, a.child = null) : (n = e.sibling, e.sibling = null, hr(a)), ci(
          a,
          !0,
          n,
          null,
          u,
          l
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, n = a.child, a.child = null; n !== null; ) {
          if (t = n.alternate, t !== null && Ju(t) === null) {
            a.child = n;
            break;
          }
          t = n.sibling, n.sibling = e, e = n, n = t;
        }
        ci(
          a,
          !0,
          e,
          null,
          u,
          l
        );
        break;
      case "together":
        ci(
          a,
          !1,
          null,
          null,
          void 0,
          l
        );
        break;
      case "independent":
        a.memoizedState = null;
        break;
      default:
        e = od(a.child), e === null ? (n = a.child, a.child = null) : (n = e.sibling, e.sibling = null), ci(
          a,
          !1,
          n,
          e,
          u,
          l
        );
    }
    return a.child;
  }
  function sd(t, a, e) {
    var l = a.pendingProps;
    return Ae(a, a.type, l.value), qt(t, a, l.children, e), a.child;
  }
  function he(t, a, e) {
    if (t !== null && (a.dependencies = t.dependencies), Ye |= a.lanes, (e & a.childLanes) === 0)
      if (t !== null) {
        if (ul(
          t,
          a,
          e,
          !1
        ), (e & a.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && a.child !== t.child)
      throw Error(d(153));
    if (a.child !== null) {
      for (t = a.child, e = oe(t, t.pendingProps), a.child = e, e.return = a; t.sibling !== null; )
        t = t.sibling, e = e.sibling = oe(t, t.pendingProps), e.return = a;
      e.sibling = null;
    }
    return a.child;
  }
  function yr(t, a) {
    return (t.lanes & a) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Yu(t)));
  }
  function cp(t, a, e) {
    switch (a.tag) {
      case 3:
        du(a, a.stateNode.containerInfo), Ae(a, Dt, t.memoizedState.cache), ll();
        break;
      case 27:
      case 5:
        Li(a);
        break;
      case 4:
        du(a, a.stateNode.containerInfo);
        break;
      case 10:
        Ae(
          a,
          a.type,
          a.memoizedProps.value
        );
        break;
      case 31:
        if (a.memoizedState !== null)
          return a.flags |= 128, Zc(a), null;
        break;
      case 13:
        var l = a.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null)
            return Ue(a), a.flags |= 128, null;
          l = ul(
            t,
            a,
            e,
            !1
          );
          var n = a.child.childLanes;
          return l || (e & n) !== 0 ? rd(t, a, e) : (Ue(a), t = he(
            t,
            a,
            e
          ), t !== null ? t.sibling : null);
        }
        Ue(a);
        break;
      case 19:
        if (a.flags & 128)
          return vr(
            t,
            a,
            e
          );
        if (n = (t.flags & 128) !== 0, l = (e & a.childLanes) !== 0, l || (ul(
          t,
          a,
          e,
          !1
        ), l = (e & a.childLanes) !== 0), n) {
          if (l)
            return vr(
              t,
              a,
              e
            );
          a.flags |= 128;
        }
        if (n = a.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Bn(a, kt.current), l) break;
        return null;
      case 22:
        return a.lanes = 0, ed(
          t,
          a,
          e,
          a.pendingProps
        );
      case 24:
        Ae(a, Dt, t.memoizedState.cache);
    }
    return he(t, a, e);
  }
  function dd(t, a, e) {
    if (t !== null)
      if (t.memoizedProps !== a.pendingProps)
        Ut = !0;
      else {
        if (!yr(t, e) && (a.flags & 128) === 0)
          return Ut = !1, cp(
            t,
            a,
            e
          );
        Ut = (t.flags & 131072) !== 0;
      }
    else
      Ut = !1, F && (a.flags & 1048576) !== 0 && Zo(a, jn, a.index);
    switch (a.lanes = 0, a.tag) {
      case 16:
        t: {
          var l = a.pendingProps;
          if (t = fl(a.elementType), a.type = t, typeof t == "function")
            _c(t) ? (l = gl(t, l), a.tag = 1, a = id(
              null,
              a,
              t,
              l,
              e
            )) : (a.tag = 0, a = sr(
              null,
              a,
              t,
              l,
              e
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === M) {
                a.tag = 11, a = Ps(
                  null,
                  a,
                  t,
                  l,
                  e
                );
                break t;
              } else if (n === st) {
                a.tag = 14, a = td(
                  null,
                  a,
                  t,
                  l,
                  e
                );
                break t;
              } else if (n === Ct) {
                a.tag = 10, a.type = t, a = sd(
                  null,
                  a,
                  e
                );
                break t;
              }
            }
            throw a = ct(t) || t, Error(d(306, a, ""));
          }
        }
        return a;
      case 0:
        return sr(
          t,
          a,
          a.type,
          a.pendingProps,
          e
        );
      case 1:
        return l = a.type, n = gl(
          l,
          a.pendingProps
        ), id(
          t,
          a,
          l,
          n,
          e
        );
      case 3:
        t: {
          if (du(
            a,
            a.stateNode.containerInfo
          ), t === null) throw Error(d(387));
          l = a.pendingProps;
          var u = a.memoizedState;
          n = u.element, Bc(t, a), qn(a, l, null, e);
          var i = a.memoizedState;
          if (l = i.cache, Ae(a, Dt, l), l !== u.cache && Dc(
            a,
            [Dt],
            e,
            !0
          ), Hn(), l = i.element, u.isDehydrated)
            if (u = {
              element: l,
              isDehydrated: !1,
              cache: i.cache
            }, a.updateQueue.baseState = u, a.memoizedState = u, a.flags & 256) {
              a = cd(
                t,
                a,
                l,
                e
              );
              break t;
            } else if (l !== n) {
              n = ja(
                Error(d(424)),
                a
              ), Mn(n), a = cd(
                t,
                a,
                l,
                e
              );
              break t;
            } else {
              switch (t = a.stateNode.containerInfo, t.nodeType) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (St = Ua(t.firstChild), Gt = a, F = !0, Ne = null, Da = !0, e = es(
                a,
                null,
                l,
                e
              ), a.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
            }
          else {
            if (ll(), l === n) {
              a = he(
                t,
                a,
                e
              );
              break t;
            }
            qt(t, a, l, e);
          }
          a = a.child;
        }
        return a;
      case 26:
        return Kl(t, a), t === null ? (e = qg(
          a.type,
          null,
          a.pendingProps,
          null
        )) ? a.memoizedState = e : F || (a.stateNode = hg(
          a.type,
          a.pendingProps,
          xe.current,
          a
        )) : a.memoizedState = qg(
          a.type,
          t.memoizedProps,
          a.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Li(a), t === null && F && (l = a.stateNode = wg(
          a.type,
          a.pendingProps,
          xe.current
        ), Gt = a, Da = !0, n = St, Ze(a.type) ? (pf = n, St = Ua(l.firstChild)) : St = n), qt(
          t,
          a,
          a.pendingProps.children,
          e
        ), Kl(t, a), t === null && (a.flags |= 4194304), a.child;
      case 5:
        return t === null && F && ((n = l = St) && (l = ah(
          l,
          a.type,
          a.pendingProps,
          Da
        ), l !== null ? (a.stateNode = l, Gt = a, St = Ua(l.firstChild), Da = !1, n = !0) : n = !1), n || Oe(a)), Li(a), n = a.type, u = a.pendingProps, i = t !== null ? t.memoizedProps : null, l = u.children, uf(n, u) ? l = null : i !== null && uf(n, i) && (a.flags |= 32), a.memoizedState !== null && (n = Kc(
          t,
          a,
          $0,
          null,
          null,
          e
        ), sn._currentValue = n), Kl(t, a), qt(t, a, l, e), a.child;
      case 6:
        return t === null && F && ((t = e = St) && (e = eh(
          e,
          a.pendingProps,
          Da
        ), e !== null ? (a.stateNode = e, Gt = a, St = null, t = !0) : t = !1), t || Oe(a)), null;
      case 13:
        return rd(t, a, e);
      case 4:
        return du(
          a,
          a.stateNode.containerInfo
        ), l = a.pendingProps, t === null ? a.child = sl(
          a,
          null,
          l,
          e
        ) : qt(t, a, l, e), a.child;
      case 11:
        return Ps(
          t,
          a,
          a.type,
          a.pendingProps,
          e
        );
      case 7:
        return l = a.pendingProps, Kl(t, a), qt(t, a, l, e), a.child;
      case 8:
        return qt(
          t,
          a,
          a.pendingProps.children,
          e
        ), a.child;
      case 12:
        return qt(
          t,
          a,
          a.pendingProps.children,
          e
        ), a.child;
      case 10:
        return sd(t, a, e);
      case 9:
        return n = a.type._context, l = a.pendingProps.children, il(a), n = Kt(n), l = l(n), a.flags |= 1, qt(t, a, l, e), a.child;
      case 14:
        return td(
          t,
          a,
          a.type,
          a.pendingProps,
          e
        );
      case 15:
        return ad(
          t,
          a,
          a.type,
          a.pendingProps,
          e
        );
      case 19:
        return vr(t, a, e);
      case 31:
        return up(t, a, e);
      case 22:
        return ed(
          t,
          a,
          e,
          a.pendingProps
        );
      case 24:
        return il(a), l = Kt(Dt), t === null ? (n = Rc(), n === null && (n = xt, u = wc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= e), n = u), a.memoizedState = { parent: l, cache: n }, qc(a), Ae(a, Dt, n)) : ((t.lanes & e) !== 0 && (Bc(t, a), qn(a, null, null, e), Hn()), n = t.memoizedState, u = a.memoizedState, n.parent !== l ? (n = { parent: l, cache: l }, a.memoizedState = n, a.lanes === 0 && (a.memoizedState = a.updateQueue.baseState = n), Ae(a, Dt, l)) : (l = u.cache, Ae(a, Dt, l), l !== n.cache && Dc(
          a,
          [Dt],
          e,
          !0
        ))), qt(
          t,
          a,
          a.pendingProps.children,
          e
        ), a.child;
      case 30:
        return a.stateNode === null && (a.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), l = a.pendingProps, l.name != null && l.name !== "auto" ? a.flags |= t === null ? 18882560 : 18874368 : F && Hu(a), t !== null && t.memoizedProps.name !== l.name ? a.flags |= 4194816 : Kl(t, a), qt(t, a, l.children, e), a.child;
      case 29:
        throw a.pendingProps;
    }
    throw Error(d(156, a.tag));
  }
  function ve(t) {
    t.flags |= 4;
  }
  function br(t, a, e, l, n) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = e === null ? Qg(a, l) : Qg(a, l) && (l.src !== e.src || l.srcSet !== e.srcSet)), u) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Jd()) t.flags |= 8192;
        else
          throw ol = Zu, Hc;
    } else t.flags &= -16777217;
  }
  function gd(t, a) {
    if (a.type !== "stylesheet" || (a.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !Xg(a))
      if (Jd()) t.flags |= 8192;
      else
        throw ol = Zu, Hc;
  }
  function ri(t, a) {
    a !== null && (t.flags |= 4), t.flags & 16384 && (a = t.tag !== 22 ? Gf() : 536870912, t.lanes |= a, Wl |= a);
  }
  function Zn(t, a) {
    if (!F)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = t.tail, l = null; e !== null; )
            e.alternate !== null && (l = e), e = e.sibling;
          l === null ? a || t.tail === null ? t.tail = null : t.tail.sibling = null : l.sibling = null;
          break;
        default:
          for (a = t.tail, e = null; a !== null; )
            a.alternate !== null && (e = a), a = a.sibling;
          e === null ? t.tail = null : e.sibling = null;
      }
  }
  function Tt(t) {
    var a = t.alternate !== null && t.alternate.child === t.child, e = 0, l = 0;
    if (a)
      for (var n = t.child; n !== null; )
        e |= n.lanes | n.childLanes, l |= n.subtreeFlags & 1206910976, l |= n.flags & 1206910976, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        e |= n.lanes | n.childLanes, l |= n.subtreeFlags, l |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= l, t.childLanes = e, a;
  }
  function rp(t, a, e) {
    var l = a.pendingProps;
    switch (Ac(a), a.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Tt(a), null;
      case 1:
        return Tt(a), null;
      case 3:
        return e = a.stateNode, l = null, t !== null && (l = t.memoizedState.cache), a.memoizedState.cache !== l && (a.flags |= 2048), ge(Dt), Tl(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (t === null || t.child === null) && (Yl(a) ? ve(a) : t === null || t.memoizedState.isDehydrated && (a.flags & 256) === 0 || (a.flags |= 1024, Mc())), Tt(a), null;
      case 26:
        var n = a.type, u = a.memoizedState;
        return t === null ? (ve(a), u !== null ? (Tt(a), gd(a, u)) : (Tt(a), br(
          a,
          n,
          null,
          l,
          e
        ))) : u ? u !== t.memoizedState ? (ve(a), Tt(a), gd(a, u)) : (Tt(a), a.flags &= -16777217) : (t = t.memoizedProps, t !== l && ve(a), Tt(a), br(
          a,
          n,
          t,
          l,
          e
        )), null;
      case 27:
        if (gu(a), e = xe.current, n = a.type, t !== null && a.stateNode != null)
          t.memoizedProps !== l && ve(a);
        else {
          if (!l) {
            if (a.stateNode === null)
              throw Error(d(166));
            return Tt(a), a.subtreeFlags &= -33554433, null;
          }
          t = La.current, Yl(a) ? Lo(a) : (t = wg(n, l, e), a.stateNode = t, ve(a));
        }
        return Tt(a), a.subtreeFlags &= -33554433, null;
      case 5:
        if (gu(a), n = a.type, t !== null && a.stateNode != null)
          t.memoizedProps !== l && ve(a);
        else {
          if (!l) {
            if (a.stateNode === null)
              throw Error(d(166));
            return Tt(a), a.subtreeFlags &= -33554433, null;
          }
          if (u = La.current, Yl(a))
            Lo(a);
          else {
            var i = tu(
              xe.current
            );
            switch (u) {
              case 1:
                u = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                u = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    u = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    u = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    u = i.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof l.is == "string" ? i.createElement("select", {
                      is: l.is
                    }) : i.createElement("select"), l.multiple ? u.multiple = !0 : l.size && (u.size = l.size);
                    break;
                  default:
                    u = typeof l.is == "string" ? i.createElement(n, { is: l.is }) : i.createElement(n);
                }
            }
            u[Lt] = a, u[ia] = l;
            t: for (i = a.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                u.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === a) break t;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === a)
                  break t;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            a.stateNode = u;
            t: switch ($t(u, n, l), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break t;
              case "img":
                l = !0;
                break t;
              default:
                l = !1;
            }
            l && ve(a);
          }
        }
        return Tt(a), a.subtreeFlags &= -33554433, br(
          a,
          a.type,
          t === null ? null : t.memoizedProps,
          a.pendingProps,
          e
        ), null;
      case 6:
        if (t && a.stateNode != null)
          t.memoizedProps !== l && ve(a);
        else {
          if (typeof l != "string" && a.stateNode === null)
            throw Error(d(166));
          if (t = xe.current, Yl(a)) {
            if (t = a.stateNode, e = a.memoizedProps, l = null, n = Gt, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  l = n.memoizedProps;
              }
            t[Lt] = a, t = !!(t.nodeValue === e || l !== null && l.suppressHydrationWarning === !0 || dg(t.nodeValue, e)), t || Oe(a, !0);
          } else
            t = tu(t).createTextNode(
              l
            ), t[Lt] = a, a.stateNode = t;
        }
        return Tt(a), null;
      case 31:
        if (e = a.memoizedState, t === null || t.memoizedState !== null) {
          if (l = Yl(a), e !== null) {
            if (t === null) {
              if (!l) throw Error(d(318));
              if (t = a.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(d(557));
              t[Lt] = a;
            } else
              ll(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
            Tt(a), t = !1;
          } else
            e = Mc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = e), t = !0;
          if (!t)
            return a.flags & 256 ? (xa(a), a) : (xa(a), null);
          if ((a.flags & 128) !== 0)
            throw Error(d(558));
        }
        return Tt(a), null;
      case 13:
        if (l = a.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = Yl(a), l !== null && l.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(d(318));
              if (n = a.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(d(317));
              n[Lt] = a;
            } else
              ll(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
            Tt(a), n = !1;
          } else
            n = Mc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return a.flags & 256 ? (xa(a), a) : (xa(a), null);
        }
        return xa(a), (a.flags & 128) !== 0 ? (a.lanes = e, a) : (e = l !== null, t = t !== null && t.memoizedState !== null, e && (l = a.child, n = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (n = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== n && (l.flags |= 2048)), e !== t && e && (a.child.flags |= 8192), ri(a, a.updateQueue), Tt(a), null);
      case 4:
        return Tl(), t === null && tf(a.stateNode.containerInfo), a.flags |= 67108864, Tt(a), null;
      case 10:
        return ge(a.type), Tt(a), null;
      case 19:
        if (Vc(a), l = a.memoizedState, l === null) return Tt(a), null;
        if (n = (a.flags & 128) !== 0, u = l.rendering, u === null)
          if (n) Zn(l, !1);
          else {
            if (jt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = a.child; t !== null; ) {
                if (u = Ju(t), u !== null) {
                  for (a.flags |= 128, Zn(l, !1), t = u.updateQueue, a.updateQueue = t, ri(a, t), a.subtreeFlags = 0, t = e, e = a.child; e !== null; )
                    Go(e, t), e = e.sibling;
                  return Bn(
                    a,
                    kt.current & 1 | 2
                  ), F && se(a, l.treeForkCount), a.child;
                }
                t = t.sibling;
              }
            l.tail !== null && pa() > xi && (a.flags |= 128, n = !0, Zn(l, !1), a.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = Ju(u), t !== null) {
              if (a.flags |= 128, n = !0, t = t.updateQueue, a.updateQueue = t, ri(a, t), Zn(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !u.alternate && !F)
                return Tt(a), null;
            } else
              2 * pa() - l.renderingStartTime > xi && e !== 536870912 && (a.flags |= 128, n = !0, Zn(l, !1), a.lanes = 4194304);
          l.isBackwards ? (u.sibling = a.child, a.child = u) : (t = l.last, t !== null ? t.sibling = u : a.child = u, l.last = u);
        }
        if (l.tail !== null) {
          t = l.tail;
          t: {
            for (e = t; e !== null; ) {
              if (e.alternate !== null) {
                e = !1;
                break t;
              }
              e = e.sibling;
            }
            e = !0;
          }
          return l.rendering = t, l.tail = t.sibling, l.renderingStartTime = pa(), t.sibling = null, u = kt.current, u = n ? u & 1 | 2 : u & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !e || F ? Bn(a, u) : (e = u, zt(Jt, a), zt(kt, e), Pt === null && (Pt = a)), F && se(a, l.treeForkCount), t;
        }
        return Tt(a), null;
      case 22:
      case 23:
        return xa(a), Xc(), l = a.memoizedState !== null, t !== null ? t.memoizedState !== null !== l && (a.flags |= 8192) : l && (a.flags |= 8192), l ? (e & 536870912) !== 0 && (a.flags & 128) === 0 && (Tt(a), a.subtreeFlags & 6 && (a.flags |= 8192)) : Tt(a), e = a.updateQueue, e !== null && ri(a, e.retryQueue), e = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), l = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (l = a.memoizedState.cachePool.pool), l !== e && (a.flags |= 2048), t !== null && Vt(rl), null;
      case 24:
        return e = null, t !== null && (e = t.memoizedState.cache), a.memoizedState.cache !== e && (a.flags |= 2048), ge(Dt), Tt(a), null;
      case 25:
        return null;
      case 30:
        return a.flags |= 33554432, Tt(a), null;
    }
    throw Error(d(156, a.tag));
  }
  function fp(t, a) {
    switch (Ac(a), a.tag) {
      case 1:
        return t = a.flags, t & 65536 ? (a.flags = t & -65537 | 128, a) : null;
      case 3:
        return ge(Dt), Tl(), t = a.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (a.flags = t & -65537 | 128, a) : null;
      case 26:
      case 27:
      case 5:
        return gu(a), null;
      case 31:
        if (a.memoizedState !== null) {
          if (xa(a), a.alternate === null)
            throw Error(d(340));
          ll();
        }
        return t = a.flags, t & 65536 ? (a.flags = t & -65537 | 128, a) : null;
      case 13:
        if (xa(a), t = a.memoizedState, t !== null && t.dehydrated !== null) {
          if (a.alternate === null)
            throw Error(d(340));
          ll();
        }
        return t = a.flags, t & 65536 ? (a.flags = t & -65537 | 128, a) : null;
      case 19:
        return Vc(a), t = a.flags, t & 65536 ? (a.flags = t & -65537 | 128, t = a.memoizedState, t !== null && (t.rendering = null, t.tail = null), a.flags |= 4, a) : null;
      case 4:
        return Tl(), null;
      case 10:
        return ge(a.type), null;
      case 22:
      case 23:
        return xa(a), Xc(), t !== null && Vt(rl), t = a.flags, t & 65536 ? (a.flags = t & -65537 | 128, a) : null;
      case 24:
        return ge(Dt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function md(t, a) {
    switch (Ac(a), a.tag) {
      case 3:
        ge(Dt), Tl();
        break;
      case 26:
      case 27:
      case 5:
        gu(a);
        break;
      case 4:
        Tl();
        break;
      case 31:
        a.memoizedState !== null && xa(a);
        break;
      case 13:
        xa(a);
        break;
      case 19:
        Vc(a);
        break;
      case 10:
        ge(a.type);
        break;
      case 22:
      case 23:
        xa(a), Xc(), t !== null && Vt(rl);
        break;
      case 24:
        ge(Dt);
    }
  }
  function Vn(t, a) {
    try {
      var e = a.updateQueue, l = e !== null ? e.lastEffect : null;
      if (l !== null) {
        var n = l.next;
        e = n;
        do {
          if ((e.tag & t) === t) {
            l = void 0;
            var u = e.create, i = e.inst;
            l = u(), i.destroy = l;
          }
          e = e.next;
        } while (e !== n);
      }
    } catch (c) {
      pt(a, a.return, c);
    }
  }
  function He(t, a, e) {
    try {
      var l = a.updateQueue, n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        l = u;
        do {
          if ((l.tag & t) === t) {
            var i = l.inst, c = i.destroy;
            if (c !== void 0) {
              i.destroy = void 0, n = a;
              var f = e, h = c;
              try {
                h();
              } catch (b) {
                pt(
                  n,
                  f,
                  b
                );
              }
            }
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (b) {
      pt(a, a.return, b);
    }
  }
  function pd(t) {
    var a = t.updateQueue;
    if (a !== null) {
      var e = t.stateNode;
      try {
        ns(a, e);
      } catch (l) {
        pt(t, t.return, l);
      }
    }
  }
  function hd(t, a, e) {
    e.props = gl(
      t.type,
      t.memoizedProps
    ), e.state = t.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (l) {
      pt(t, a, l);
    }
  }
  function Fa(t, a) {
    try {
      var e = t.ref;
      if (e !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var l = t.stateNode;
            break;
          case 30:
            var n = t.stateNode, u = re(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = Tg(u)), l = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var i = new _a(t);
              x(
                t.child,
                !1,
                Pp,
                i,
                void 0,
                void 0
              ), t.stateNode = i;
            }
            l = t.stateNode;
            break;
          default:
            l = t.stateNode;
        }
        typeof e == "function" ? t.refCleanup = e(l) : e.current = l;
      }
    } catch (c) {
      pt(t, a, c);
    }
  }
  function Ft(t, a) {
    var e = t.ref, l = t.refCleanup;
    if (e !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (n) {
          pt(t, a, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (n) {
          pt(t, a, n);
        }
      else e.current = null;
  }
  function fi(t, a) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && a !== null)
      for (var e = 0; e < a.length; e++)
        jg(
          t.stateNode,
          a[e]
        );
  }
  function vd(t) {
    for (var a = t.return; a !== null && (zr(a) && jg(t.stateNode, a.stateNode), !xr(a)); )
      a = a.return;
  }
  function Ln(t) {
    for (var a = t.return; a !== null && (zr(a) && th(t.stateNode, a.stateNode), !xr(a)); )
      a = a.return;
  }
  function xr(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function zr(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Sr(t) {
    var a = t.type, e = t.memoizedProps, l = t.stateNode;
    try {
      t: switch (a) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && l.focus();
          break t;
        case "img":
          e.src ? l.src = e.src : e.srcSet && (l.srcset = e.srcSet);
      }
    } catch (n) {
      pt(t, t.return, n);
    }
  }
  function Tr(t, a, e) {
    try {
      var l = t.stateNode;
      Rp(l, t.type, e, a), l[ia] = a;
    } catch (n) {
      pt(t, t.return, n);
    }
  }
  function yd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Ze(t.type) || t.tag === 4;
  }
  function Er(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || yd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Ze(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function _r(t, a, e, l) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, a ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(n, a) : (a = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, a.appendChild(n), e = e._reactRootContainer, e != null || a.onclick !== null || (a.onclick = Ka)), fi(t, l), rt = !0;
    else if (n !== 4 && (n === 27 && (fi(t, l), l = null, Ze(t.type) && (e = t.stateNode, a = null)), t = t.child, t !== null))
      for (_r(
        t,
        a,
        e,
        l
      ), t = t.sibling; t !== null; )
        _r(
          t,
          a,
          e,
          l
        ), t = t.sibling;
  }
  function oi(t, a, e, l) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, a ? e.insertBefore(n, a) : e.appendChild(n), fi(t, l), rt = !0;
    else if (n !== 4 && (n === 27 && (fi(t, l), l = null, Ze(t.type) && (e = t.stateNode)), t = t.child, t !== null))
      for (oi(
        t,
        a,
        e,
        l
      ), t = t.sibling; t !== null; )
        oi(
          t,
          a,
          e,
          l
        ), t = t.sibling;
  }
  function bd(t) {
    var a = t.stateNode, e = t.memoizedProps;
    try {
      for (var l = t.type, n = a.attributes; n.length; )
        a.removeAttributeNode(n[0]);
      $t(a, l, e), a[Lt] = t, a[ia] = e;
    } catch (u) {
      pt(t, t.return, u);
    }
  }
  var si = !1, za = null;
  function xd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (si = !0);
  }
  var $a = null;
  function zd() {
    var t = $a;
    return $a = null, t;
  }
  var ra = 0;
  function Jl(t, a, e, l, n) {
    return ra = 0, Sd(
      t.child,
      a,
      e,
      l,
      n
    );
  }
  function Sd(t, a, e, l, n) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (l !== null) {
          var c = ff(i);
          l.push(c), c.view && (u = !0);
        } else
          u || ff(i).view && (u = !0);
        si = !0, zg(
          i,
          ra === 0 ? a : a + "_" + ra,
          e
        ), ra++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || Sd(
        t.child,
        a,
        e,
        l,
        n
      ) && (u = !0));
      t = t.sibling;
    }
    return u;
  }
  function Wa(t, a) {
    for (; t !== null; )
      t.tag === 5 ? Sg(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && a || Wa(
        t.child,
        a
      )), t = t.sibling;
  }
  function di(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (di(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var a = t.memoizedProps;
          if (a.name == null || a.name === "auto")
            throw Error(d(544));
          var e = a.name;
          a = fe(a.default, a.share), a !== "none" && (Jl(
            t,
            e,
            a,
            null,
            !1
          ) || Wa(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Nr(t, a) {
    if (t.tag === 30) {
      var e = t.stateNode, l = t.memoizedProps, n = re(l, e), u = fe(
        l.default,
        e.paired ? l.share : l.enter
      );
      u !== "none" ? Jl(t, n, u, null, !1) ? (di(t), e.paired || a || an(t, l.onEnter)) : Wa(t.child, !1) : di(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Nr(t, a), t = t.sibling;
    else di(t);
  }
  function Or(t) {
    if (za !== null && za.size !== 0) {
      var a = za;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var e = t.memoizedProps, l = e.name;
              if (l != null && l !== "auto") {
                var n = a.get(l);
                if (n !== void 0) {
                  var u = fe(
                    e.default,
                    e.share
                  );
                  if (u !== "none" && (Jl(
                    t,
                    l,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, n.paired = u, u.paired = n, an(t, e.onShare)) : Wa(t.child, !1)), a.delete(l), a.size === 0) break;
                }
              }
            }
            Or(t);
          }
          t = t.sibling;
        }
    }
  }
  function Ar(t) {
    if (t.tag === 30) {
      var a = t.memoizedProps, e = re(a, t.stateNode), l = za !== null ? za.get(e) : void 0, n = fe(
        a.default,
        l !== void 0 ? a.share : a.exit
      );
      n !== "none" && (Jl(t, e, n, null, !1) ? l !== void 0 ? (n = t.stateNode, l.paired = n, n.paired = l, za.delete(e), an(t, a.onShare)) : an(t, a.onExit) : Wa(t.child, !1)), za !== null && Or(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Ar(t), t = t.sibling;
    else
      za !== null && Or(t);
  }
  function Td(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var a = t.memoizedProps, e = re(a, t.stateNode);
        a = fe(a.default, a.update), t.flags &= -5, a !== "none" && Jl(
          t,
          e,
          a,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Td(t);
      t = t.sibling;
    }
  }
  function jr(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var a = t.stateNode;
            a.paired !== null && (a.paired = null, Wa(t.child, !1));
          }
          jr(t);
        }
        t = t.sibling;
      }
  }
  function gi(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, Wa(t.child, !1), jr(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        gi(t), t = t.sibling;
    else jr(t);
  }
  function Ed(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? Wa(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Ed(t), t = t.sibling;
  }
  function Mr(t, a, e, l, n, u, i) {
    for (var c = !1; a !== null; ) {
      if (a.tag === 5) {
        var f = a.stateNode;
        if (u !== null && ra < u.length) {
          var h = u[ra], b = ff(f);
          (h.view || b.view) && (c = !0);
          var S;
          if (S = (t.flags & 4) === 0)
            if (b.clip) S = !0;
            else {
              S = h.rect;
              var m = b.rect;
              S = S.y !== m.y || S.x !== m.x || S.height !== m.height || S.width !== m.width;
            }
          S && (t.flags |= 4), b.abs ? b = !h.abs : (h = h.rect, b = b.rect, b = h.height !== b.height || h.width !== b.width), b && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && zg(
          f,
          ra === 0 ? e : e + "_" + ra,
          n
        ), c && (t.flags & 4) !== 0 || ($a === null && ($a = []), $a.push(
          f,
          ra === 0 ? l : l + "_" + ra,
          a.memoizedProps
        )), ra++;
      } else (a.tag !== 22 || a.memoizedState === null) && (a.tag === 30 && i ? t.flags |= a.flags & 32 : Mr(
        t,
        a.child,
        e,
        l,
        n,
        u,
        i
      ) && (c = !0));
      a = a.sibling;
    }
    return c;
  }
  function _d(t, a) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = t.stateNode, n = re(e, l), u = fe(e.default, e.update), i;
        i = t.memoizedState, t.memoizedState = null, l = t;
        var c = t.child;
        ra = 0, n = Mr(
          l,
          c,
          n,
          n,
          u,
          i,
          !1
        ), (t.flags & 4) !== 0 && n && an(t, e.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && _d(t);
      t = t.sibling;
    }
  }
  var Qt = !1, dt = !1, Ia = !1, Cr = !1, Nd = typeof WeakSet == "function" ? WeakSet : Set, Xt = null, Pa = !1, Kn = !1, mi = !1, Dr = !1;
  function op(t, a, e) {
    if (t = t.containerInfo, lf = dn, t = Mo(t), yc(t)) {
      if ("selectionStart" in t)
        var l = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          l = (l = t.ownerDocument) && l.defaultView || window;
          var n = l.getSelection && l.getSelection();
          if (n && n.rangeCount !== 0) {
            l = n.anchorNode;
            var u = n.anchorOffset, i = n.focusNode;
            n = n.focusOffset;
            try {
              l.nodeType, i.nodeType;
            } catch {
              l = null;
              break t;
            }
            var c = 0, f = -1, h = -1, b = 0, S = 0, m = t, y = null;
            a: for (; ; ) {
              for (var A; m !== l || u !== 0 && m.nodeType !== 3 || (f = c + u), m !== i || n !== 0 && m.nodeType !== 3 || (h = c + n), m.nodeType === 3 && (c += m.nodeValue.length), (A = m.firstChild) !== null; )
                y = m, m = A;
              for (; ; ) {
                if (m === t) break a;
                if (y === l && ++b === u && (f = c), y === i && ++S === n && (h = c), (A = m.nextSibling) !== null) break;
                m = y, y = m.parentNode;
              }
              m = A;
            }
            l = f === -1 || h === -1 ? null : { start: f, end: h };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (nf = { focusedElem: t, selectionRange: l }, dn = !1, e = (e & 335544064) === e, Xt = a, a = e ? 9270 : 1024; Xt !== null; ) {
      if (t = Xt, e && (l = t.deletions, l !== null))
        for (u = 0; u < l.length; u++)
          e && Ar(l[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        e && xd(t), pi(e);
      else {
        if (t.tag === 22) {
          if (l = t.alternate, t.memoizedState !== null) {
            l !== null && l.memoizedState === null && e && Ar(l), pi(e);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            e && xd(t), pi(e);
            continue;
          }
        }
        l = t.child, (t.subtreeFlags & a) !== 0 && l !== null ? (l.return = t, Xt = l) : (e && Td(t), pi(e));
      }
    }
    za = null;
  }
  function pi(t) {
    for (; Xt !== null; ) {
      var a = Xt, e = t, l = a.alternate, n = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && l !== null) {
            e = void 0, n = l.memoizedProps, l = l.memoizedState;
            var u = a.stateNode;
            try {
              var i = gl(
                a.type,
                n
              );
              e = u.getSnapshotBeforeUpdate(
                i,
                l
              ), u.__reactInternalSnapshotBeforeUpdate = e;
            } catch (c) {
              pt(a, a.return, c);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (l = a.stateNode.containerInfo, e = l.nodeType, e === 9)
              df(l);
            else if (e === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  df(l);
                  break;
                default:
                  l.textContent = "";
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
          e && l !== null && (e = re(
            l.memoizedProps,
            l.stateNode
          ), n = a.memoizedProps, n = fe(n.default, n.update), n !== "none" && Jl(
            l,
            e,
            n,
            l.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(d(163));
      }
      if (l = a.sibling, l !== null) {
        l.return = a.return, Xt = l;
        break;
      }
      Xt = a.return;
    }
  }
  function Od(t, a, e) {
    var l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        te(t, e), l & 4 && Vn(5, e);
        break;
      case 1:
        if (te(t, e), l & 4)
          if (t = e.stateNode, a === null)
            try {
              t.componentDidMount();
            } catch (i) {
              pt(e, e.return, i);
            }
          else {
            var n = gl(
              e.type,
              a.memoizedProps
            );
            a = a.memoizedState;
            try {
              t.componentDidUpdate(
                n,
                a,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              pt(
                e,
                e.return,
                i
              );
            }
          }
        l & 64 && pd(e), l & 512 && Fa(e, e.return);
        break;
      case 3:
        if (te(t, e), l & 64 && (t = e.updateQueue, t !== null)) {
          if (a = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                a = e.child.stateNode;
                break;
              case 1:
                a = e.child.stateNode;
            }
          try {
            ns(t, a);
          } catch (i) {
            pt(e, e.return, i);
          }
        }
        break;
      case 27:
        a === null && l & 4 && bd(e);
      case 26:
      case 5:
        te(t, e), a === null && l & 4 && Sr(e), l & 512 && Fa(e, e.return);
        break;
      case 12:
        te(t, e);
        break;
      case 31:
        te(t, e), l & 4 && Cd(t, e);
        break;
      case 13:
        te(t, e), l & 4 && Dd(t, e), l & 64 && (t = e.memoizedState, t !== null && (t = t.dehydrated, t !== null && (e = Sp.bind(
          null,
          e
        ), lh(t, e))));
        break;
      case 22:
        if (l = e.memoizedState !== null || Qt, !l) {
          var u = a !== null && a.memoizedState !== null || dt;
          a = Qt, n = dt, Qt = l, (dt = u) && !n ? (l = 2, (e.subtreeFlags & 8772) !== 0 && (l |= 1), Qa(
            t,
            e,
            l
          )) : te(t, e), Qt = a, dt = n;
        }
        break;
      case 30:
        te(t, e), l & 512 && Fa(e, e.return);
        break;
      case 7:
        l & 512 && Fa(e, e.return);
      default:
        te(t, e);
    }
  }
  function wr(t, a) {
    for (t = t.child; t !== null; )
      Ad(t, a), t = t.sibling;
  }
  function Ad(t, a) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var e = t.stateNode;
          if (a) {
            var l = e.style;
            typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
          } else {
            var n = t.stateNode, u = t.memoizedProps.style, i = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (f) {
          pt(t, t.return, f);
        }
        Ur(t, a);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = a ? "" : t.memoizedProps, rt = !0;
        } catch (f) {
          pt(t, t.return, f);
        }
        break;
      case 18:
        try {
          var c = t.stateNode;
          a ? xg(c, !0) : xg(t.stateNode, !1);
        } catch (f) {
          pt(t, t.return, f);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && wr(t, a);
        break;
      default:
        wr(t, a);
    }
  }
  function Ur(t, a) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var e = t, l = a;
          switch (e.tag) {
            case 4:
              Ad(e, l);
              break t;
            case 22:
              e.memoizedState === null && Ur(e, l);
              break t;
            default:
              Ur(e, l);
          }
        }
        t = t.sibling;
      }
  }
  function jd(t) {
    var a = t.alternate;
    a !== null && (t.alternate = null, jd(a)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (a = t.stateNode, a !== null && xu(a)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Nt = null, fa = !1;
  function Ya(t, a, e) {
    for (e = e.child; e !== null; )
      Md(t, a, e), e = e.sibling;
  }
  function Md(t, a, e) {
    if (ha && typeof ha.onCommitFiberUnmount == "function")
      try {
        ha.onCommitFiberUnmount(pn, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        dt || Ft(e, a), Ya(
          t,
          a,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !dt && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        dt || Ft(e, a), Ln(e);
        var l = Nt, n = fa;
        Ze(e.type) && (Nt = e.stateNode, fa = !1), Ya(
          t,
          a,
          e
        ), Ug(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), Nt = l, fa = n;
        break;
      case 5:
        dt || Ft(e, a), Ln(e);
      case 6:
        if (e.tag === 6 && Ln(e), l = Nt, n = fa, Nt = null, Ya(
          t,
          a,
          e
        ), Nt = l, fa = n, Nt !== null)
          if (fa)
            try {
              (Nt.nodeType === 9 ? Nt.body : Nt.nodeName === "HTML" ? Nt.ownerDocument.body : Nt).removeChild(e.stateNode), rt = !0;
            } catch (u) {
              pt(
                e,
                a,
                u
              );
            }
          else
            try {
              Nt.removeChild(e.stateNode), rt = !0;
            } catch (u) {
              pt(
                e,
                a,
                u
              );
            }
        break;
      case 18:
        Nt !== null && (fa ? (t = Nt, bg(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          e.stateNode
        ), gn(t)) : bg(Nt, e.stateNode));
        break;
      case 4:
        l = Nt, n = fa, Nt = e.stateNode.containerInfo, fa = !0, Ya(
          t,
          a,
          e
        ), Nt = l, fa = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        He(2, e, a), dt || He(4, e, a), Ya(
          t,
          a,
          e
        );
        break;
      case 1:
        dt || (Ft(e, a), l = e.stateNode, typeof l.componentWillUnmount == "function" && hd(
          e,
          a,
          l
        )), Ya(
          t,
          a,
          e
        );
        break;
      case 21:
        Ya(
          t,
          a,
          e
        );
        break;
      case 22:
        dt = (l = dt) || e.memoizedState !== null, Ya(
          t,
          a,
          e
        ), dt = l;
        break;
      case 30:
        Ft(e, a), Ya(
          t,
          a,
          e
        );
        break;
      case 7:
        dt || Ft(e, a), Ya(
          t,
          a,
          e
        );
        break;
      default:
        Ya(
          t,
          a,
          e
        );
    }
  }
  function Cd(t, a) {
    if (a.memoizedState === null && (t = a.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        gn(t);
      } catch (e) {
        pt(a, a.return, e);
      }
    }
  }
  function Dd(t, a) {
    if (a.memoizedState === null && (t = a.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        gn(t);
      } catch (e) {
        pt(a, a.return, e);
      }
  }
  function sp(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var a = t.stateNode;
        return a === null && (a = t.stateNode = new Nd()), a;
      case 22:
        return t = t.stateNode, a = t._retryCache, a === null && (a = t._retryCache = new Nd()), a;
      default:
        throw Error(d(435, t.tag));
    }
  }
  function hi(t, a) {
    var e = sp(t);
    a.forEach(function(l) {
      if (!e.has(l)) {
        e.add(l);
        var n = Tp.bind(null, t, l);
        l.then(n, n);
      }
    });
  }
  function ea(t, a, e) {
    var l = a.deletions;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var u = l[n], i = t, c = a, f = c;
        t: for (; f !== null; ) {
          switch (f.tag) {
            case 27:
              if (Ze(f.type)) {
                Nt = f.stateNode, fa = !1;
                break t;
              }
              break;
            case 5:
              Nt = f.stateNode, fa = !1;
              break t;
            case 3:
            case 4:
              Nt = f.stateNode.containerInfo, fa = !0;
              break t;
          }
          f = f.return;
        }
        if (Nt === null) throw Error(d(160));
        Md(i, c, u), Nt = null, fa = !1, i = u.alternate, i !== null && (i.return = null), u.return = null;
      }
    if (a.subtreeFlags & 13886)
      for (a = a.child; a !== null; )
        wd(a, t, e), a = a.sibling;
  }
  var Ga = null;
  function wd(t, a, e) {
    var l = t.alternate, n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (l = t.updateQueue, l = l !== null ? l.events : null, l !== null))
          for (var u = 0; u < l.length; u++) {
            var i = l[u];
            i.ref.impl = i.nextImpl;
          }
        ea(a, t, e), la(t), n & 4 && (He(3, t, t.return), Vn(3, t), He(5, t, t.return));
        break;
      case 1:
        ea(a, t, e), la(t), n & 512 && (dt || l === null || Ft(l, l.return)), n & 64 && Qt && (t = t.updateQueue, t !== null && (a = t.callbacks, a !== null && (e = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = e === null ? a : e.concat(a))));
        break;
      case 26:
        if (u = Ga, ea(a, t, e), la(t), n & 512 && (dt || l === null || Ft(l, l.return)), n & 4)
          if (n = l !== null ? l.memoizedState : null, e = t.memoizedState, l === null)
            if (e === null)
              if (t.stateNode === null)
                if (Qt)
                  t.stateNode = hg(
                    t.type,
                    t.memoizedProps,
                    a.containerInfo,
                    t
                  );
                else {
                  t: {
                    a = t.type, e = t.memoizedProps, n = u.ownerDocument || u;
                    a: switch (a) {
                      case "title":
                        l = n.getElementsByTagName("title")[0], (!l || l[yn] || l[Lt] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = n.createElement(a), n.head.insertBefore(
                          l,
                          n.querySelector("head > title")
                        )), $t(l, a, e), l[Lt] = t, Yt(l), a = l;
                        break t;
                      case "link":
                        if (u = Gg(
                          "link",
                          "href",
                          n
                        ).get(a + (e.href || ""))) {
                          for (i = 0; i < u.length; i++)
                            if (l = u[i], l.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && l.getAttribute("rel") === (e.rel == null ? null : e.rel) && l.getAttribute("title") === (e.title == null ? null : e.title) && l.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              u.splice(i, 1);
                              break a;
                            }
                        }
                        l = n.createElement(a), $t(l, a, e), n.head.appendChild(l);
                        break;
                      case "meta":
                        if (u = Gg(
                          "meta",
                          "content",
                          n
                        ).get(a + (e.content || ""))) {
                          for (i = 0; i < u.length; i++)
                            if (l = u[i], l.getAttribute("content") === (e.content == null ? null : "" + e.content) && l.getAttribute("name") === (e.name == null ? null : e.name) && l.getAttribute("property") === (e.property == null ? null : e.property) && l.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && l.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              u.splice(i, 1);
                              break a;
                            }
                        }
                        l = n.createElement(a), $t(l, a, e), n.head.appendChild(l);
                        break;
                      default:
                        throw Error(d(468, a));
                    }
                    l[Lt] = t, Yt(l), a = l;
                  }
                  t.stateNode = a;
                }
              else
                Qt || bf(u, t.type, t.stateNode);
            else
              t.stateNode = Yg(
                u,
                e,
                t.memoizedProps
              );
          else
            n !== e ? (n === null ? (a = l.stateNode, a === null || dt || a.parentNode.removeChild(a)) : n.count--, e === null ? Qt || bf(u, t.type, t.stateNode) : Yg(u, e, t.memoizedProps)) : e === null && t.stateNode !== null && Tr(
              t,
              t.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        ea(a, t, e), la(t), n & 512 && (dt || l === null || Ft(l, l.return)), l !== null && n & 4 && Tr(
          t,
          t.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (u = Ia, Ia = !1, ea(a, t, e), Ia = u, la(t), n & 512 && (dt || l === null || Ft(l, l.return)), t.flags & 32) {
          a = t.stateNode;
          try {
            jl(a, ""), rt = !0;
          } catch (b) {
            pt(t, t.return, b);
          }
        }
        n & 4 && t.stateNode != null && (a = t.memoizedProps, Tr(
          t,
          a,
          l !== null ? l.memoizedProps : a
        )), n & 1024 && (Cr = !0);
        break;
      case 6:
        if (ea(a, t, e), la(t), n & 4) {
          if (t.stateNode === null)
            throw Error(d(162));
          a = t.memoizedProps, e = t.stateNode;
          try {
            e.nodeValue = a, rt = !0;
          } catch (b) {
            pt(t, t.return, b);
          }
        }
        break;
      case 3:
        if (rt = !1, Ci = null, u = Ga, Ga = au(a.containerInfo), ea(a, t, e), Ga = u, la(t), n & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            gn(a.containerInfo);
          } catch (b) {
            pt(t, t.return, b);
          }
        Cr && (Cr = !1, Ud(t)), rt = !1;
        break;
      case 4:
        n = Ia, Ia = Qt, l = Pf(), u = Ga, Ga = au(
          t.stateNode.containerInfo
        ), ea(a, t, e), la(t), Ga = u, rt && Kn && (mi = !0), rt = l, Ia = n;
        break;
      case 12:
        ea(a, t, e), la(t);
        break;
      case 31:
        ea(a, t, e), la(t), n & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, hi(t, a)));
        break;
      case 13:
        ea(a, t, e), la(t), t.child.flags & 8192 && t.memoizedState !== null != (l !== null && l.memoizedState !== null) && (bi = pa()), n & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, hi(t, a)));
        break;
      case 22:
        u = t.memoizedState !== null, i = l !== null && l.memoizedState !== null;
        var c = Qt, f = dt, h = Ia;
        Qt = c || u, Ia = h || u, dt = f || i, ea(a, t, e), dt = f, Ia = h, Qt = c, la(t), n & 8192 && (a = t.stateNode, a._visibility = u ? a._visibility & -2 : a._visibility | 1, !u || l === null || i || Qt || dt || (a = i || dt, e = Qt, l = dt, Qt = u || Qt, dt = a, qe(t, 2), Qt = e, dt = l), !u && Ia || wr(t, u)), n & 4 && (a = t.updateQueue, a !== null && (e = a.retryQueue, e !== null && (a.retryQueue = null, hi(t, e))));
        break;
      case 19:
        ea(a, t, e), la(t), n & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, hi(t, a)));
        break;
      case 30:
        n & 512 && (dt || l === null || Ft(l, l.return)), n = Pf(), u = Kn, i = (e & 335544064) === e, c = t.memoizedProps, Kn = i && fe(
          c.default,
          c.update
        ) !== "none", ea(a, t, e), la(t), i && l !== null && rt && (t.flags |= 4), Kn = u, rt = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (dt || l === null || Ft(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = t);
      default:
        ea(a, t, e), la(t);
    }
  }
  function la(t) {
    var a = t.flags;
    if (a & 2) {
      try {
        for (var e, l = t.return; l !== null; ) {
          if (yd(l)) {
            e = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var n = t.return; n !== null; ) {
          if (zr(n)) {
            var u = n.stateNode;
            l === null ? l = [u] : l.push(u);
          }
          if (xr(n)) break;
          n = n.return;
        }
        var i = l;
        if (e == null) throw Error(d(160));
        switch (e.tag) {
          case 27:
            var c = e.stateNode, f = Er(t);
            oi(
              t,
              f,
              c,
              i
            );
            break;
          case 5:
            var h = e.stateNode;
            e.flags & 32 && (jl(h, ""), e.flags &= -33);
            var b = Er(t);
            oi(
              t,
              b,
              h,
              i
            );
            break;
          case 3:
          case 4:
            var S = e.stateNode.containerInfo, m = Er(t);
            _r(
              t,
              m,
              S,
              i
            );
            break;
          default:
            throw Error(d(161));
        }
      } catch (y) {
        pt(t, t.return, y);
      }
      t.flags &= -3;
    }
    a & 4096 && (t.flags &= -4097);
  }
  function Ud(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var a = t;
        Ud(a), a.tag === 5 && a.flags & 1024 && (a = a.stateNode, dn = !0, a.reset(), dn = !1), t = t.sibling;
      }
  }
  function kl(t, a) {
    if (a.subtreeFlags & 9270)
      for (a = a.child; a !== null; )
        Rd(a, t), a = a.sibling;
    else _d(a);
  }
  function Rd(t, a) {
    var e = t.alternate;
    if (e === null) Nr(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Dr = Pa = !1, zd(), kl(a, t), !Pa && !mi) {
            if (t = $a, t !== null)
              for (var l = 0; l < t.length; l += 3) {
                e = t[l];
                var n = t[l + 1];
                Sg(e, t[l + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
                  }
                );
              }
            t = a.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Dr = !0;
          }
          $a = null;
          break;
        case 5:
          kl(a, t);
          break;
        case 4:
          l = Pa, Pa = !1, kl(a, t), Pa && (mi = !0), Pa = l;
          break;
        case 22:
          t.memoizedState === null && (e.memoizedState !== null ? Nr(t, !1) : kl(a, t));
          break;
        case 30:
          l = Pa, n = zd(), Pa = !1, kl(a, t), Pa && (t.flags |= 4);
          var u = t.memoizedProps, i = t.stateNode;
          a = re(u, i), i = re(e.memoizedProps, i);
          var c = fe(u.default, u.update);
          c === "none" ? a = !1 : (u = e.memoizedState, e.memoizedState = null, e = t.child, ra = 0, a = Mr(
            t,
            e,
            a,
            i,
            c,
            u,
            !0
          ), ra !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && a ? (an(
            t,
            t.memoizedProps.onUpdate
          ), $a = n) : n !== null && (n.push.apply(n, $a), $a = n), Pa = (t.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          kl(a, t);
      }
  }
  function te(t, a) {
    if (a.subtreeFlags & 8772)
      for (a = a.child; a !== null; )
        Od(t, a.alternate, a), a = a.sibling;
  }
  function qe(t, a) {
    for (t = t.child; t !== null; ) {
      var e = t, l = a;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          He(4, e, e.return), qe(
            e,
            l
          );
          break;
        case 1:
          Ft(e, e.return);
          var n = e.stateNode;
          typeof n.componentWillUnmount == "function" && hd(
            e,
            e.return,
            n
          ), qe(
            e,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && Ug(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          Ft(e, e.return), e.tag !== 5 && e.tag !== 27 || Ln(e), qe(
            e,
            l
          );
          break;
        case 6:
          Ln(e);
          break;
        case 26:
          Ft(e, e.return), n = e.stateNode, e.memoizedState !== null || n === null || dt || n.parentNode.removeChild(n), qe(
            e,
            l
          );
          break;
        case 22:
          e.memoizedState === null && qe(
            e,
            l
          );
          break;
        case 30:
          Ft(e, e.return), qe(
            e,
            l
          );
          break;
        case 7:
          Ft(e, e.return);
        default:
          qe(
            e,
            l
          );
      }
      t = t.sibling;
    }
  }
  function Qa(t, a, e) {
    for (e = (a.subtreeFlags & 8772) !== 0 ? e : e & -2, a = a.child; a !== null; ) {
      var l = a.alternate, n = t, u = a, i = u.flags, c = (e & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Qa(
            n,
            u,
            e
          ), Vn(4, u);
          break;
        case 1:
          if (Qa(
            n,
            u,
            e
          ), l = u, n = l.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (b) {
              pt(l, l.return, b);
            }
          if (l = u, n = l.updateQueue, n !== null) {
            var f = l.stateNode;
            try {
              var h = n.shared.hiddenCallbacks;
              if (h !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < h.length; n++)
                  ls(h[n], f);
            } catch (b) {
              pt(l, l.return, b);
            }
          }
          c && i & 64 && pd(u), Fa(u, u.return);
          break;
        case 27:
          (e & 2) !== 0 && bd(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || vd(u), Qa(
            n,
            u,
            e
          ), c && l === null && i & 4 && Sr(u), Fa(u, u.return);
          break;
        case 6:
          vd(u);
          break;
        case 26:
          f = u.stateNode, u.memoizedState !== null || f === null || Qt || bf(
            au(f.ownerDocument),
            u.type,
            f
          ), Qa(
            n,
            u,
            e
          ), c && l === null && i & 4 && Sr(u), Fa(u, u.return);
          break;
        case 12:
          Qa(
            n,
            u,
            e
          );
          break;
        case 31:
          Qa(
            n,
            u,
            e
          ), c && i & 4 && Cd(n, u);
          break;
        case 13:
          Qa(
            n,
            u,
            e
          ), c && i & 4 && Dd(n, u);
          break;
        case 22:
          u.memoizedState === null && Qa(
            n,
            u,
            e
          ), Fa(u, u.return);
          break;
        case 30:
          Qa(
            n,
            u,
            e
          ), Fa(u, u.return);
          break;
        case 7:
          Fa(u, u.return);
        default:
          Qa(
            n,
            u,
            e
          );
      }
      a = a.sibling;
    }
  }
  function Rr(t, a) {
    var e = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), t = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (t = a.memoizedState.cachePool.pool), t !== e && (t != null && t.refCount++, e != null && Cn(e));
  }
  function Hr(t, a) {
    t = null, a.alternate !== null && (t = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== t && (a.refCount++, t != null && Cn(t));
  }
  function wa(t, a, e, l) {
    var n = (e & 335544064) === e;
    if (a.subtreeFlags & (n ? 10262 : 10256))
      for (a = a.child; a !== null; )
        Hd(
          t,
          a,
          e,
          l
        ), a = a.sibling;
    else n && Ed(a);
  }
  function Hd(t, a, e, l) {
    var n = (e & 335544064) === e;
    n && a.alternate === null && a.return !== null && a.return.alternate !== null && gi(a);
    var u = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        wa(
          t,
          a,
          e,
          l
        ), u & 2048 && Vn(9, a);
        break;
      case 1:
        wa(
          t,
          a,
          e,
          l
        );
        break;
      case 3:
        wa(
          t,
          a,
          e,
          l
        ), n && Dr && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, a.alternate !== null && (u = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== u && (a.refCount++, u != null && Cn(u)));
        break;
      case 12:
        if (u & 2048) {
          wa(
            t,
            a,
            e,
            l
          ), u = a.stateNode;
          try {
            var i = a.memoizedProps, c = i.id, f = i.onPostCommit;
            typeof f == "function" && f(
              c,
              a.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (h) {
            pt(a, a.return, h);
          }
        } else
          wa(
            t,
            a,
            e,
            l
          );
        break;
      case 31:
        wa(
          t,
          a,
          e,
          l
        );
        break;
      case 13:
        wa(
          t,
          a,
          e,
          l
        );
        break;
      case 23:
        break;
      case 22:
        i = a.stateNode, c = a.alternate, a.memoizedState !== null ? (n && c !== null && c.memoizedState === null && gi(c), i._visibility & 2 ? wa(
          t,
          a,
          e,
          l
        ) : Jn(
          t,
          a
        )) : (n && c !== null && c.memoizedState !== null && gi(a), i._visibility & 2 ? wa(
          t,
          a,
          e,
          l
        ) : (i._visibility |= 2, Fl(
          t,
          a,
          e,
          l,
          (a.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Rr(c, a);
        break;
      case 24:
        wa(
          t,
          a,
          e,
          l
        ), u & 2048 && Hr(a.alternate, a);
        break;
      case 30:
        n && (u = a.alternate, u !== null && (Wa(u.child, !0), Wa(a.child, !0))), wa(
          t,
          a,
          e,
          l
        );
        break;
      default:
        wa(
          t,
          a,
          e,
          l
        );
    }
  }
  function Fl(t, a, e, l, n) {
    for (n = n && ((a.subtreeFlags & 10256) !== 0 || !1), a = a.child; a !== null; ) {
      var u = t, i = a, c = e, f = l, h = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Fl(
            u,
            i,
            c,
            f,
            n
          ), Vn(8, i);
          break;
        case 23:
          break;
        case 22:
          var b = i.stateNode;
          i.memoizedState !== null ? b._visibility & 2 ? Fl(
            u,
            i,
            c,
            f,
            n
          ) : Jn(
            u,
            i
          ) : (b._visibility |= 2, Fl(
            u,
            i,
            c,
            f,
            n
          )), n && h & 2048 && Rr(
            i.alternate,
            i
          );
          break;
        case 24:
          Fl(
            u,
            i,
            c,
            f,
            n
          ), n && h & 2048 && Hr(i.alternate, i);
          break;
        default:
          Fl(
            u,
            i,
            c,
            f,
            n
          );
      }
      a = a.sibling;
    }
  }
  function Jn(t, a) {
    if (a.subtreeFlags & 10256)
      for (a = a.child; a !== null; ) {
        var e = t, l = a, n = l.flags;
        switch (l.tag) {
          case 22:
            Jn(e, l), n & 2048 && Rr(
              l.alternate,
              l
            );
            break;
          case 24:
            Jn(e, l), n & 2048 && Hr(l.alternate, l);
            break;
          default:
            Jn(e, l);
        }
        a = a.sibling;
      }
  }
  var ml = 8192;
  function pl(t, a, e) {
    if (t.subtreeFlags & ml)
      for (t = t.child; t !== null; )
        qd(
          t,
          a,
          e
        ), t = t.sibling;
  }
  function qd(t, a, e) {
    switch (t.tag) {
      case 26:
        pl(
          t,
          a,
          e
        ), t.flags & ml && (t.memoizedState !== null ? vh(
          e,
          Ga,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (a & 335544128) === a && Vg(e, t)));
        break;
      case 5:
        pl(
          t,
          a,
          e
        ), t.flags & ml && (t = t.stateNode, (a & 335544128) === a && Vg(e, t));
        break;
      case 3:
      case 4:
        var l = Ga;
        Ga = au(t.stateNode.containerInfo), pl(
          t,
          a,
          e
        ), Ga = l;
        break;
      case 22:
        t.memoizedState === null && (l = t.alternate, l !== null && l.memoizedState !== null ? (l = ml, ml = 16777216, pl(
          t,
          a,
          e
        ), ml = l) : pl(
          t,
          a,
          e
        ));
        break;
      case 30:
        if ((t.flags & ml) !== 0 && (l = t.memoizedProps.name, l != null && l !== "auto")) {
          var n = t.stateNode;
          n.paired = null, za === null && (za = /* @__PURE__ */ new Map()), za.set(l, n);
        }
        pl(
          t,
          a,
          e
        );
        break;
      default:
        pl(
          t,
          a,
          e
        );
    }
  }
  function Bd(t) {
    var a = t.alternate;
    if (a !== null && (t = a.child, t !== null)) {
      a.child = null;
      do
        a = t.sibling, t.sibling = null, t = a;
      while (t !== null);
    }
  }
  function kn(t) {
    var a = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (a !== null)
        for (var e = 0; e < a.length; e++) {
          var l = a[e];
          Xt = l, Gd(
            l,
            t
          );
        }
      Bd(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Yd(t), t = t.sibling;
  }
  function Yd(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        kn(t), t.flags & 2048 && He(9, t, t.return);
        break;
      case 3:
        kn(t);
        break;
      case 12:
        kn(t);
        break;
      case 22:
        var a = t.stateNode;
        t.memoizedState !== null && a._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (a._visibility &= -3, vi(t)) : kn(t);
        break;
      default:
        kn(t);
    }
  }
  function vi(t) {
    var a = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (a !== null)
        for (var e = 0; e < a.length; e++) {
          var l = a[e];
          Xt = l, Gd(
            l,
            t
          );
        }
      Bd(t);
    }
    for (t = t.child; t !== null; ) {
      switch (a = t, a.tag) {
        case 0:
        case 11:
        case 15:
          He(8, a, a.return), vi(a);
          break;
        case 22:
          e = a.stateNode, e._visibility & 2 && (e._visibility &= -3, vi(a));
          break;
        default:
          vi(a);
      }
      t = t.sibling;
    }
  }
  function Gd(t, a) {
    for (; Xt !== null; ) {
      var e = Xt;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          He(8, e, a);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var l = e.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Cn(e.memoizedState.cache);
      }
      if (l = e.child, l !== null) l.return = e, Xt = l;
      else
        t: for (e = t; Xt !== null; ) {
          l = Xt;
          var n = l.sibling, u = l.return;
          if (jd(l), l === e) {
            Xt = null;
            break t;
          }
          if (n !== null) {
            n.return = u, Xt = n;
            break t;
          }
          Xt = u;
        }
    }
  }
  var dp = {
    getCacheForType: function(t) {
      var a = Kt(Dt), e = a.data.get(t);
      return e === void 0 && (e = t(), a.data.set(t, e)), e;
    },
    cacheSignal: function() {
      return Kt(Dt).controller.signal;
    }
  }, gp = typeof WeakMap == "function" ? WeakMap : Map, ot = 0, xt = null, W = null, at = 0, mt = 0, Sa = null, Be = !1, $l = !1, qr = !1, ye = 0, jt = 0, Ye = 0, hl = 0, yi = 0, Ta = 0, Wl = 0, Fn = null, oa = null, Br = !1, bi = 0, Qd = 0, xi = 1 / 0, zi = null, Ge = null, Ot = 0, Xa = null, vl = null, ae = 0, Yr = 0, Gr = null, Xd = null, Il = null, Pl = null, tn = null, $n = 0, Si = null;
  function Ea() {
    return (ot & 2) !== 0 && at !== 0 ? at & -at : H.T !== null ? $r() : Vf();
  }
  function Zd() {
    if (Ta === 0)
      if ((at & 536870912) === 0 || F) {
        var t = hu;
        hu <<= 1, (hu & 3932160) === 0 && (hu = 262144), Ta = t;
      } else Ta = 536870912;
    return t = Jt.current, t !== null && (t.flags |= 32), Ta;
  }
  function an(t, a) {
    if (a != null) {
      var e = t.stateNode, l = e.ref;
      l === null && (l = e.ref = Tg(
        re(t.memoizedProps, e)
      )), Pl === null && (Pl = []), Pl.push(a.bind(null, l));
    }
  }
  function sa(t, a, e) {
    (t === xt && (mt === 2 || mt === 9) || t.cancelPendingCommit !== null) && (en(t, 0), Qe(
      t,
      at,
      Ta,
      !1
    )), vn(t, e), ((ot & 2) === 0 || t !== xt) && (t === xt && ((ot & 2) === 0 && (hl |= e), jt === 4 && Qe(
      t,
      at,
      Ta,
      !1
    )), ee(t));
  }
  function Vd(t, a, e) {
    if ((ot & 6) !== 0) throw Error(d(327));
    var l = !e && (a & 127) === 0 && (a & t.expiredLanes) === 0 || hn(t, a), n = l ? hp(t, a) : Xr(t, a, !0), u = l;
    do {
      if (n === 0) {
        $l && !l && Qe(t, a, 0, !1);
        break;
      } else {
        if (e = t.current.alternate, u && !mp(e)) {
          n = Xr(t, a, !1), u = !1;
          continue;
        }
        if (n === 2) {
          if (u = a, t.errorRecoveryDisabledLanes & u)
            var i = 0;
          else
            i = t.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            a = i;
            t: {
              var c = t;
              n = Fn;
              var f = c.current.memoizedState.isDehydrated;
              if (f && (en(c, i).flags |= 256), i = Xr(
                c,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (qr && !f) {
                  c.errorRecoveryDisabledLanes |= u, hl |= u, n = 4;
                  break t;
                }
                u = oa, oa = n, u !== null && (oa === null ? oa = u : oa.push.apply(
                  oa,
                  u
                ));
              }
              n = i;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          en(t, 0), Qe(t, a, 0, !0);
          break;
        }
        t: {
          switch (l = t, u = n, u) {
            case 0:
            case 1:
              throw Error(d(345));
            case 4:
              if ((a & 4194048) !== a && (a & 62914560) !== a)
                break;
            case 6:
              Qe(
                l,
                a,
                Ta,
                !Be
              );
              break t;
            case 2:
              oa = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(d(329));
          }
          if ((a & 62914560) === a && (n = bi + 300 - pa(), 10 < n)) {
            if (Qe(
              l,
              a,
              Ta,
              !Be
            ), yu(l, 0, !0) !== 0) break t;
            ae = a, l.timeoutHandle = rf(
              Ld.bind(
                null,
                l,
                e,
                oa,
                zi,
                Br,
                a,
                Ta,
                hl,
                Wl,
                Be,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          Ld(
            l,
            e,
            oa,
            zi,
            Br,
            a,
            Ta,
            hl,
            Wl,
            Be,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ee(t);
  }
  function Ld(t, a, e, l, n, u, i, c, f, h, b, S, m, y) {
    t.timeoutHandle = -1;
    var A = a.subtreeFlags, w = (u & 335544064) === u;
    if (S = null, (w || A & 8192 || (A & 16785408) === 16785408) && (S = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Ka
    }, za = null, qd(
      a,
      u,
      S
    ), w && (A = S, w = t.containerInfo, w = (w.nodeType === 9 ? w : w.ownerDocument).__reactViewTransition, w != null && (A.count++, A.waitingForViewTransition = !0, A = nu.bind(A), w.finished.then(A, A))), A = (u & 62914560) === u ? bi - pa() : (u & 4194048) === u ? Qd - pa() : 0, A = yh(
      S,
      A
    ), A !== null)) {
      ae = u, t.cancelPendingCommit = A(
        Pd.bind(
          null,
          t,
          a,
          u,
          e,
          l,
          n,
          i,
          c,
          f,
          h,
          b,
          S,
          null,
          m,
          y
        )
      ), Qe(t, u, i, !h);
      return;
    }
    Pd(
      t,
      a,
      u,
      e,
      l,
      n,
      i,
      c,
      f,
      h,
      b,
      S
    );
  }
  function mp(t) {
    for (var a = t; ; ) {
      var e = a.tag;
      if ((e === 0 || e === 11 || e === 15) && a.flags & 16384 && (e = a.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var l = 0; l < e.length; l++) {
          var n = e[l], u = n.getSnapshot;
          n = n.value;
          try {
            if (!ba(u(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = a.child, a.subtreeFlags & 16384 && e !== null)
        e.return = a, a = e;
      else {
        if (a === t) break;
        for (; a.sibling === null; ) {
          if (a.return === null || a.return === t) return !0;
          a = a.return;
        }
        a.sibling.return = a.return, a = a.sibling;
      }
    }
    return !0;
  }
  function Qe(t, a, e, l) {
    a = Yf(t, a), a &= ~yi, a &= ~hl, t.suspendedLanes |= a, t.pingedLanes &= ~a, l && (t.warmLanes |= a), l = t.expirationTimes;
    for (var n = a; 0 < n; ) {
      var u = 31 - va(n), i = 1 << u;
      l[u] = -1, n &= ~i;
    }
    e !== 0 && Qf(t, e, a);
  }
  function Ti() {
    return (ot & 6) === 0 ? (Wn(0), !1) : !0;
  }
  function Qr() {
    if (W !== null) {
      if (mt === 0)
        var t = W.return;
      else
        t = W, de = nl = null, Fc(t), Xl = null, Un = 0, t = W;
      for (; t !== null; )
        md(t.alternate, t), t = t.return;
      W = null;
    }
  }
  function en(t, a) {
    var e = t.timeoutHandle;
    return e !== -1 && (t.timeoutHandle = -1, Bp(e)), e = t.cancelPendingCommit, e !== null && (t.cancelPendingCommit = null, e()), ae = 0, Qr(), xt = t, W = e = oe(t.current, null), at = a, mt = 0, Sa = null, Be = !1, $l = hn(t, a), qr = !1, Wl = Ta = yi = hl = Ye = jt = 0, oa = Fn = null, Br = !1, ye = Yf(t, a), Cu(), e;
  }
  function Kd(t, a) {
    K = null, H.H = ei, a === Ql || a === Xu ? (a = Po(), mt = 3) : a === Hc ? (a = Po(), mt = 4) : mt = a === or ? 8 : a !== null && typeof a == "object" && typeof a.then == "function" ? 6 : 1, Sa = a, W === null && (jt = 1, li(
      t,
      ja(a, t.current)
    ));
  }
  function Jd() {
    var t = Jt.current;
    return t === null ? !0 : (at & 4194048) === at ? Pt === null : (at & 62914560) === at || (at & 536870912) !== 0 ? t === Pt : !1;
  }
  function kd() {
    var t = H.H;
    return H.H = ei, t === null ? ei : t;
  }
  function Fd() {
    var t = H.A;
    return H.A = dp, t;
  }
  function Ei() {
    jt = 4, Be || (at & 4194048) !== at && Jt.current !== null || ($l = !0), (Ye & 134217727) === 0 && (hl & 134217727) === 0 || xt === null || Qe(
      xt,
      at,
      Ta,
      !1
    );
  }
  function Xr(t, a, e) {
    var l = ot;
    ot |= 2;
    var n = kd(), u = Fd();
    (xt !== t || at !== a) && (zi = null, en(t, a)), a = !1;
    var i = jt;
    t: do
      try {
        if (mt !== 0 && W !== null) {
          var c = W, f = Sa;
          switch (mt) {
            case 8:
              Qr(), i = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Jt.current === null && (a = !0);
              var h = mt;
              if (mt = 0, Sa = null, ln(t, c, f, h), e && $l) {
                i = 0;
                break t;
              }
              break;
            default:
              h = mt, mt = 0, Sa = null, ln(t, c, f, h);
          }
        }
        pp(), i = jt;
        break;
      } catch (b) {
        Kd(t, b);
      }
    while (!0);
    return a && t.shellSuspendCounter++, de = nl = null, ot = l, H.H = n, H.A = u, W === null && (xt = null, at = 0, Cu()), i;
  }
  function pp() {
    for (; W !== null; ) $d(W);
  }
  function hp(t, a) {
    var e = ot;
    ot |= 2;
    var l = kd(), n = Fd();
    xt !== t || at !== a ? (zi = null, xi = pa() + 500, en(t, a)) : $l = hn(
      t,
      a
    );
    t: do
      try {
        if (mt !== 0 && W !== null) {
          a = W;
          var u = Sa;
          a: switch (mt) {
            case 1:
              mt = 0, Sa = null, ln(t, a, u, 1);
              break;
            case 2:
            case 9:
              if (Wo(u)) {
                mt = 0, Sa = null, Wd(a);
                break;
              }
              a = function() {
                mt !== 2 && mt !== 9 || xt !== t || (mt = 7), ee(t);
              }, u.then(a, a);
              break t;
            case 3:
              mt = 7;
              break t;
            case 4:
              mt = 5;
              break t;
            case 7:
              Wo(u) ? (mt = 0, Sa = null, Wd(a)) : (mt = 0, Sa = null, ln(t, a, u, 7));
              break;
            case 5:
              var i = null;
              switch (W.tag) {
                case 26:
                  i = W.memoizedState;
                case 5:
                case 27:
                  var c = W;
                  if (i ? Xg(i) : c.stateNode.complete) {
                    mt = 0, Sa = null;
                    var f = c.sibling;
                    if (f !== null) W = f;
                    else {
                      var h = c.return;
                      h !== null ? (W = h, _i(h)) : W = null;
                    }
                    break a;
                  }
              }
              mt = 0, Sa = null, ln(t, a, u, 5);
              break;
            case 6:
              mt = 0, Sa = null, ln(t, a, u, 6);
              break;
            case 8:
              Qr(), jt = 6;
              break t;
            default:
              throw Error(d(462));
          }
        }
        vp();
        break;
      } catch (b) {
        Kd(t, b);
      }
    while (!0);
    return de = nl = null, H.H = l, H.A = n, ot = e, W !== null ? 0 : (xt = null, at = 0, Cu(), jt);
  }
  function vp() {
    for (; W !== null && !Um(); )
      $d(W);
  }
  function $d(t) {
    var a = dd(t.alternate, t, ye);
    t.memoizedProps = t.pendingProps, a === null ? _i(t) : W = a;
  }
  function Wd(t) {
    var a = t, e = a.alternate;
    switch (a.tag) {
      case 15:
      case 0:
        a = ud(
          e,
          a,
          a.pendingProps,
          a.type,
          void 0,
          at
        );
        break;
      case 11:
        a = ud(
          e,
          a,
          a.pendingProps,
          a.type.render,
          a.ref,
          at
        );
        break;
      case 5:
        Fc(a);
        var l = a;
        l === Gt && (F ? (qu(l), l.tag === 5 && l.stateNode != null && (St = l.stateNode)) : (qu(l), F = !0));
      default:
        md(e, a), a = W = Go(a, ye), a = dd(e, a, ye);
    }
    t.memoizedProps = t.pendingProps, a === null ? _i(t) : W = a;
  }
  function ln(t, a, e, l) {
    de = nl = null, Fc(a), Xl = null, Un = 0;
    var n = a.return;
    try {
      if (np(
        t,
        n,
        a,
        e,
        at
      )) {
        jt = 1, li(
          t,
          ja(e, t.current)
        ), W = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw W = n, u;
      jt = 1, li(
        t,
        ja(e, t.current)
      ), W = null;
      return;
    }
    a.flags & 32768 ? (F || l === 1 ? t = !0 : $l || (at & 536870912) !== 0 ? t = !1 : (Be = t = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = Jt.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Id(a, t)) : _i(a);
  }
  function _i(t) {
    var a = t;
    do {
      if ((a.flags & 32768) !== 0) {
        Id(
          a,
          Be
        );
        return;
      }
      t = a.return;
      var e = rp(
        a.alternate,
        a,
        ye
      );
      if (e !== null) {
        W = e;
        return;
      }
      if (a = a.sibling, a !== null) {
        W = a;
        return;
      }
      W = a = t;
    } while (a !== null);
    jt === 0 && (jt = 5);
  }
  function Id(t, a) {
    do {
      var e = fp(t.alternate, t);
      if (e !== null) {
        e.flags &= 32767, W = e;
        return;
      }
      if (e = t.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !a && (t = t.sibling, t !== null)) {
        W = t;
        return;
      }
      W = t = e;
    } while (t !== null);
    jt = 6, W = null;
  }
  function Pd(t, a, e, l, n, u, i, c, f, h, b, S) {
    t.cancelPendingCommit = null;
    do
      Ni();
    while (Ot !== 0);
    if ((ot & 6) !== 0) throw Error(d(327));
    if (a !== null) {
      if (a === t.current) throw Error(d(177));
      t === xt && (W = xt = null, at = 0), vl = a, Xa = t, ae = e, Gr = n, Xd = l, yp(
        t,
        a,
        e,
        i,
        c,
        f,
        S
      );
    }
  }
  function yp(t, a, e, l, n, u, i) {
    var c = a.lanes | a.childLanes;
    if (Yr = c, c |= Tc, Vm(
      t,
      e,
      c,
      l,
      n,
      u
    ), Pl = null, (e & 335544064) === e ? (tn = K0(t), l = 10262) : (tn = null, l = 10256), (a.subtreeFlags & l) !== 0 || (a.flags & l) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Ep(mu, function() {
      return Kr(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), si = !1, l = (a.flags & 13878) !== 0, (a.subtreeFlags & 13878) !== 0 || l) {
      l = H.T, H.T = null, n = Z.p, Z.p = 2, u = ot, ot |= 4;
      try {
        op(t, a, e);
      } finally {
        ot = u, Z.p = n, H.T = l;
      }
    }
    Ot = 1, si ? Il = Vp(
      i,
      t.containerInfo,
      tn,
      Zr,
      Vr,
      xp,
      Lr,
      Kr,
      bp
    ) : (Zr(), Vr(), Lr());
  }
  function bp(t) {
    if (Ot !== 0) {
      var a = Xa.onRecoverableError;
      a(t, { componentStack: null });
    }
  }
  function xp() {
    Ot === 3 && (Ot = 0, Rd(vl, Xa), Ot = 4);
  }
  function Zr() {
    if (Ot === 1) {
      Ot = 0;
      var t = Xa, a = vl, e = ae, l = (a.flags & 13878) !== 0;
      if ((a.subtreeFlags & 13878) !== 0 || l) {
        l = H.T, H.T = null;
        var n = Z.p;
        Z.p = 2;
        var u = ot;
        ot |= 4;
        try {
          Kn = mi = !1, wd(a, t, e), e = nf;
          var i = Mo(t.containerInfo), c = e.focusedElem, f = e.selectionRange;
          if (i !== c && c && c.ownerDocument && jo(
            c.ownerDocument.documentElement,
            c
          )) {
            if (f !== null && yc(c)) {
              var h = f.start, b = f.end;
              if (b === void 0 && (b = h), "selectionStart" in c)
                c.selectionStart = h, c.selectionEnd = Math.min(
                  b,
                  c.value.length
                );
              else {
                var S = c.ownerDocument || document, m = S && S.defaultView || window;
                if (m.getSelection) {
                  var y = m.getSelection(), A = c.textContent.length, w = Math.min(f.start, A), J = f.end === void 0 ? w : Math.min(f.end, A);
                  !y.extend && w > J && (i = J, J = w, w = i);
                  var p = Ao(
                    c,
                    w
                  ), g = Ao(
                    c,
                    J
                  );
                  if (p && g && (y.rangeCount !== 1 || y.anchorNode !== p.node || y.anchorOffset !== p.offset || y.focusNode !== g.node || y.focusOffset !== g.offset)) {
                    var v = S.createRange();
                    v.setStart(p.node, p.offset), y.removeAllRanges(), w > J ? (y.addRange(v), y.extend(g.node, g.offset)) : (v.setEnd(g.node, g.offset), y.addRange(v));
                  }
                }
              }
            }
            for (S = [], y = c; y = y.parentNode; )
              y.nodeType === 1 && S.push({
                element: y,
                left: y.scrollLeft,
                top: y.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < S.length; c++) {
              var z = S[c];
              z.element.scrollLeft = z.left, z.element.scrollTop = z.top;
            }
          }
          dn = !!lf, nf = lf = null;
        } finally {
          ot = u, Z.p = n, H.T = l;
        }
      }
      t.current = a, Ot = 2;
    }
  }
  function Vr() {
    if (Ot === 2) {
      Ot = 0;
      var t = Xa, a = vl, e = (a.flags & 8772) !== 0;
      if ((a.subtreeFlags & 8772) !== 0 || e) {
        e = H.T, H.T = null;
        var l = Z.p;
        Z.p = 2;
        var n = ot;
        ot |= 4;
        try {
          Od(t, a.alternate, a);
        } finally {
          ot = n, Z.p = l, H.T = e;
        }
      }
      Ot = 3;
    }
  }
  function Lr() {
    if (Ot === 4 || Ot === 3) {
      Ot = 0;
      var t = Il;
      Il = null, Rm();
      var a = Xa, e = vl, l = ae, n = Xd, u = (l & 335544064) === l ? 10262 : 10256;
      if ((e.subtreeFlags & u) !== 0 || (e.flags & u) !== 0 ? Ot = 5 : (Ot = 0, vl = Xa = null, tg(a, a.pendingLanes)), u = a.pendingLanes, u === 0 && (Ge = null), tc(l), e = e.stateNode, ha && typeof ha.onCommitFiberRoot == "function")
        try {
          ha.onCommitFiberRoot(
            pn,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        e = H.T, u = Z.p, Z.p = 2, H.T = null;
        try {
          for (var i = a.onRecoverableError, c = 0; c < n.length; c++) {
            var f = n[c];
            i(f.value, {
              componentStack: f.stack
            });
          }
        } finally {
          H.T = e, Z.p = u;
        }
      }
      if (n = Pl, i = tn, tn = null, n !== null && (Pl = null, i === null && (i = []), t !== null))
        for (f = 0; f < n.length; f++)
          e = (0, n[f])(
            i
          ), e !== void 0 && t.finished.finally(e);
      (ae & 3) !== 0 && Ni(), ee(a), u = a.pendingLanes, (l & 261930) !== 0 && (u & 42) !== 0 ? a === Si ? $n++ : ($n = 0, Si = a) : ($n = 0, Si = null), Wn(0);
    }
  }
  function tg(t, a) {
    (t.pooledCacheLanes &= a) === 0 && (a = t.pooledCache, a != null && (t.pooledCache = null, Cn(a)));
  }
  function Ni() {
    return Il !== null && (Il.skipTransition(), Il = null), Zr(), Vr(), Lr(), Kr();
  }
  function Kr() {
    if (Ot !== 5) return !1;
    var t = Xa, a = Yr;
    Yr = 0;
    var e = tc(ae), l = H.T, n = Z.p;
    try {
      Z.p = 32 > e ? 32 : e, H.T = null, e = Gr, Gr = null;
      var u = Xa, i = ae;
      if (Ot = 0, vl = Xa = null, ae = 0, (ot & 6) !== 0) throw Error(d(331));
      var c = ot;
      if (ot |= 4, Yd(u.current), Hd(
        u,
        u.current,
        i,
        e
      ), ot = c, Wn(0, !1), ha && typeof ha.onPostCommitFiberRoot == "function")
        try {
          ha.onPostCommitFiberRoot(pn, u);
        } catch {
        }
      return !0;
    } finally {
      Z.p = n, H.T = l, tg(t, a);
    }
  }
  function ag(t, a, e) {
    a = ja(e, a), a = fr(t.stateNode, a, 2), t = De(t, a, 2), t !== null && (vn(t, 2), ee(t));
  }
  function pt(t, a, e) {
    if (t.tag === 3)
      ag(t, t, e);
    else
      for (; a !== null; ) {
        if (a.tag === 3) {
          ag(
            a,
            t,
            e
          );
          break;
        } else if (a.tag === 1) {
          var l = a.stateNode;
          if (typeof a.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Ge === null || !Ge.has(l))) {
            t = ja(e, t), e = Ws(2), l = De(a, e, 2), l !== null && (Is(
              e,
              l,
              a,
              t
            ), vn(l, 2), ee(l));
            break;
          }
        }
        a = a.return;
      }
  }
  function Jr(t, a, e) {
    var l = t.pingCache;
    if (l === null) {
      l = t.pingCache = new gp();
      var n = /* @__PURE__ */ new Set();
      l.set(a, n);
    } else
      n = l.get(a), n === void 0 && (n = /* @__PURE__ */ new Set(), l.set(a, n));
    n.has(e) || (qr = !0, n.add(e), t = zp.bind(null, t, a, e), a.then(t, t));
  }
  function zp(t, a, e) {
    var l = t.pingCache;
    l !== null && l.delete(a), t.pingedLanes |= t.suspendedLanes & e, t.warmLanes &= ~e, xt === t && (at & e) === e && ((jt === 4 || jt === 3 && (at & 62914560) === at && 300 > pa() - bi) && (ot & 2) === 0 ? en(t, 0) : yi |= e, Wl === at && (Wl = 0)), ee(t);
  }
  function eg(t, a) {
    a === 0 && (a = Gf()), t = al(t, a), t !== null && (vn(t, a), ee(t));
  }
  function Sp(t) {
    var a = t.memoizedState, e = 0;
    a !== null && (e = a.retryLane), eg(t, e);
  }
  function Tp(t, a) {
    var e = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var l = t.stateNode, n = t.memoizedState;
        n !== null && (e = n.retryLane);
        break;
      case 19:
        l = t.stateNode;
        break;
      case 22:
        l = t.stateNode._retryCache;
        break;
      default:
        throw Error(d(314));
    }
    l !== null && l.delete(a), eg(t, e);
  }
  function Ep(t, a) {
    return $i(t, a);
  }
  var nn = null, un = null, kr = !1, Oi = !1, Fr = !1, Xe = 0;
  function ee(t) {
    t !== un && t.next === null && (un === null ? nn = un = t : un = un.next = t), Oi = !0, kr || (kr = !0, Np());
  }
  function Wn(t, a) {
    if (!Fr && Oi) {
      Fr = !0;
      do
        for (var e = !1, l = nn; l !== null; ) {
          if (t !== 0) {
            var n = l.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = l.suspendedLanes, c = l.pingedLanes;
              u = (1 << 31 - va(42 | t) + 1) - 1, u &= n & ~(i & ~c), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (e = !0, ig(l, u));
          } else
            u = at, u = yu(
              l,
              l === xt ? u : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (u & 3) === 0 || hn(l, u) || (e = !0, ig(l, u));
          l = l.next;
        }
      while (e);
      Fr = !1;
    }
  }
  function _p() {
    lg();
  }
  function lg() {
    Oi = kr = !1;
    var t = 0;
    Xe !== 0 && qp() && (t = Xe);
    for (var a = pa(), e = null, l = nn; l !== null; ) {
      var n = l.next, u = ng(l, a);
      u === 0 ? (l.next = null, e === null ? nn = n : e.next = n, n === null && (un = e)) : (e = l, (t !== 0 || (u & 3) !== 0) && (Oi = !0)), l = n;
    }
    Ot !== 0 && Ot !== 5 || Wn(t), Xe !== 0 && (Xe = 0);
  }
  function ng(t, a) {
    for (var e = t.suspendedLanes, l = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - va(u), c = 1 << i, f = n[i];
      f === -1 ? ((c & e) === 0 || (c & l) !== 0) && (n[i] = Zm(c, a)) : f <= a && (t.expiredLanes |= c), u &= ~c;
    }
    if (a = xt, e = at, e = yu(
      t,
      t === a ? e : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l = t.callbackNode, e === 0 || t === a && (mt === 2 || mt === 9) || t.cancelPendingCommit !== null)
      return l !== null && l !== null && Wi(l), t.callbackNode = null, t.callbackPriority = 0;
    if ((e & 3) === 0 || hn(t, e)) {
      if (a = e & -e, a === t.callbackPriority) return a;
      switch (l !== null && Wi(l), tc(e)) {
        case 2:
        case 8:
          e = qf;
          break;
        case 32:
          e = mu;
          break;
        case 268435456:
          e = Bf;
          break;
        default:
          e = mu;
      }
      return l = ug.bind(null, t), e = $i(e, l), t.callbackPriority = a, t.callbackNode = e, a;
    }
    return l !== null && l !== null && Wi(l), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function ug(t, a) {
    if (Ot !== 0 && Ot !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var e = t.callbackNode;
    if (Ni() && t.callbackNode !== e)
      return null;
    var l = at;
    return l = yu(
      t,
      t === xt ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l === 0 ? null : (Vd(t, l, a), ng(t, pa()), t.callbackNode != null && t.callbackNode === e ? ug.bind(null, t) : null);
  }
  function ig(t, a) {
    if (Ni()) return null;
    Vd(t, a, !0);
  }
  function Np() {
    Yp(function() {
      (ot & 6) !== 0 ? $i(
        Hf,
        _p
      ) : lg();
    });
  }
  function $r() {
    if (Xe === 0) {
      var t = cl;
      t === 0 && (t = pu, pu <<= 1, (pu & 261888) === 0 && (pu = 256)), Xe = t;
    }
    return Xe;
  }
  function cg(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Tu(t);
  }
  function Op(t, a, e, l, n) {
    if (a === "submit" && e && e.stateNode === n) {
      var u = cg(
        (n[ia] || null).action
      ), i = l.submitter;
      i && (a = (a = i[ia] || null) ? cg(a.formAction) : i.getAttribute("formAction"), a !== null && (u = a, i = null));
      var c = new Ou(
        "action",
        "action",
        null,
        l,
        n
      );
      t.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (Xe !== 0) {
                  var f = new FormData(n, i);
                  nr(
                    e,
                    {
                      pending: !0,
                      data: f,
                      method: n.method,
                      action: u
                    },
                    null,
                    f
                  );
                }
              } else
                typeof u == "function" && (c.preventDefault(), f = new FormData(n, i), nr(
                  e,
                  {
                    pending: !0,
                    data: f,
                    method: n.method,
                    action: u
                  },
                  u,
                  f
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var Wr = 0; Wr < Sc.length; Wr++) {
    var Ir = Sc[Wr], Ap = Ir.toLowerCase(), jp = Ir[0].toUpperCase() + Ir.slice(1);
    Ba(
      Ap,
      "on" + jp
    );
  }
  Ba(wo, "onAnimationEnd"), Ba(Uo, "onAnimationIteration"), Ba(Ro, "onAnimationStart"), Ba("dblclick", "onDoubleClick"), Ba("focusin", "onFocus"), Ba("focusout", "onBlur"), Ba(B0, "onTransitionRun"), Ba(Y0, "onTransitionStart"), Ba(G0, "onTransitionCancel"), Ba(Ho, "onTransitionEnd"), Ol("onMouseEnter", ["mouseout", "mouseover"]), Ol("onMouseLeave", ["mouseout", "mouseover"]), Ol("onPointerEnter", ["pointerout", "pointerover"]), Ol("onPointerLeave", ["pointerout", "pointerover"]), Ie(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ie(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ie("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ie(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ie(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ie(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var In = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Mp = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(In)
  );
  function rg(t, a) {
    a = (a & 4) !== 0;
    for (var e = 0; e < t.length; e++) {
      var l = t[e], n = l.event;
      l = l.listeners;
      t: {
        var u = void 0;
        if (a)
          for (var i = l.length - 1; 0 <= i; i--) {
            var c = l[i], f = c.instance, h = c.currentTarget;
            if (c = c.listener, f !== u && n.isPropagationStopped())
              break t;
            u = c, n.currentTarget = h;
            try {
              u(n);
            } catch (b) {
              Mu(b);
            }
            n.currentTarget = null, u = f;
          }
        else
          for (i = 0; i < l.length; i++) {
            if (c = l[i], f = c.instance, h = c.currentTarget, c = c.listener, f !== u && n.isPropagationStopped())
              break t;
            u = c, n.currentTarget = h;
            try {
              u(n);
            } catch (b) {
              Mu(b);
            }
            n.currentTarget = null, u = f;
          }
      }
    }
  }
  function I(t, a) {
    var e = a[Kf];
    e === void 0 && (e = a[Kf] = /* @__PURE__ */ new Set());
    var l = t + "__bubble";
    e.has(l) || (fg(a, t, 2, !1), e.add(l));
  }
  function Pr(t, a, e) {
    var l = 0;
    a && (l |= 4), fg(
      e,
      t,
      l,
      a
    );
  }
  var Ai = "_reactListening" + Math.random().toString(36).slice(2);
  function tf(t) {
    if (!t[Ai]) {
      t[Ai] = !0, Ff.forEach(function(e) {
        e !== "selectionchange" && (Mp.has(e) || Pr(e, !1, t), Pr(e, !0, t));
      });
      var a = t.nodeType === 9 ? t : t.ownerDocument;
      a === null || a[Ai] || (a[Ai] = !0, Pr("selectionchange", !1, a));
    }
  }
  function fg(t, a, e, l) {
    switch (Ig(a)) {
      case 2:
        var n = Sh;
        break;
      case 8:
        n = Th;
        break;
      default:
        n = zf;
    }
    e = n.bind(
      null,
      a,
      e,
      t
    ), n = void 0, !rc || a !== "touchstart" && a !== "touchmove" && a !== "wheel" || (n = !0), l ? n !== void 0 ? t.addEventListener(a, e, {
      capture: !0,
      passive: n
    }) : t.addEventListener(a, e, !0) : n !== void 0 ? t.addEventListener(a, e, {
      passive: n
    }) : t.addEventListener(a, e, !1);
  }
  function af(t, a, e, l, n) {
    var u = l;
    if ((a & 1) === 0 && (a & 2) === 0 && l !== null)
      t: for (; ; ) {
        if (l === null) return;
        var i = l.tag;
        if (i === 3 || i === 4) {
          var c = l.stateNode.containerInfo;
          if (c === n) break;
          if (i === 4)
            for (i = l.return; i !== null; ) {
              var f = i.tag;
              if ((f === 3 || f === 4) && i.stateNode.containerInfo === n)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = We(c), i === null) return;
            if (f = i.tag, f === 5 || f === 6 || f === 26 || f === 27) {
              l = u = i;
              continue t;
            }
            c = c.parentNode;
          }
        }
        l = l.return;
      }
    ro(function() {
      var h = u, b = ic(e), S = [];
      t: {
        var m = qo.get(t);
        if (m !== void 0) {
          var y = Ou, A = t;
          switch (t) {
            case "keypress":
              if (_u(e) === 0) break t;
            case "keydown":
            case "keyup":
              y = m0;
              break;
            case "focusin":
              A = "focus", y = dc;
              break;
            case "focusout":
              A = "blur", y = dc;
              break;
            case "beforeblur":
            case "afterblur":
              y = dc;
              break;
            case "click":
              if (e.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              y = so;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              y = e0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              y = b0;
              break;
            case wo:
            case Uo:
            case Ro:
              y = u0;
              break;
            case Ho:
              y = z0;
              break;
            case "scroll":
            case "scrollend":
              y = t0;
              break;
            case "wheel":
              y = T0;
              break;
            case "copy":
            case "cut":
            case "paste":
              y = c0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              y = mo;
              break;
            case "submit":
              y = v0;
              break;
            case "toggle":
            case "beforetoggle":
              y = _0;
          }
          var w = (a & 4) !== 0, J = !w && (t === "scroll" || t === "scrollend"), p = w ? m !== null ? m + "Capture" : null : m;
          w = [];
          for (var g = h, v; g !== null; ) {
            var z = g;
            if (v = z.stateNode, z = z.tag, z !== 5 && z !== 26 && z !== 27 || v === null || p === null || (z = xn(g, p), z != null && w.push(
              Pn(g, z, v)
            )), J) break;
            g = g.return;
          }
          0 < w.length && (m = new y(
            m,
            A,
            null,
            e,
            b
          ), S.push({ event: m, listeners: w }));
        }
      }
      if ((a & 7) === 0) {
        t: {
          if (y = t === "mouseover" || t === "pointerover", m = t === "mouseout" || t === "pointerout", y && e !== uc && (A = e.relatedTarget || e.fromElement) && (We(A) || A[El]))
            break t;
          (m || y) && (A = b.window === b ? b : (y = b.ownerDocument) ? y.defaultView || y.parentWindow : window, m ? (y = e.relatedTarget || e.toElement, m = h, y = y ? We(y) : null, y !== null && (J = j(y), w = y.tag, y !== J || w !== 5 && w !== 27 && w !== 6) && (y = null)) : (m = null, y = h), m !== y && (w = so, z = "onMouseLeave", p = "onMouseEnter", g = "mouse", (t === "pointerout" || t === "pointerover") && (w = mo, z = "onPointerLeave", p = "onPointerEnter", g = "pointer"), J = m == null ? A : bn(m), v = y == null ? A : bn(y), A = new w(
            z,
            g + "leave",
            m,
            e,
            b
          ), A.target = J, A.relatedTarget = v, z = null, We(b) === h && (w = new w(
            p,
            g + "enter",
            y,
            e,
            b
          ), w.target = v, w.relatedTarget = J, z = w), J = z, w = m && y ? _t(
            m,
            y,
            Cp
          ) : null, m !== null && og(
            S,
            A,
            m,
            w,
            !1
          ), y !== null && J !== null && og(
            S,
            J,
            y,
            w,
            !0
          )));
        }
        t: {
          if (m = h ? bn(h) : window, y = m.nodeName && m.nodeName.toLowerCase(), y === "select" || y === "input" && m.type === "file")
            var C = So;
          else if (xo(m))
            if (To)
              C = R0;
            else {
              C = w0;
              var et = D0;
            }
          else
            y = m.nodeName, !y || y.toLowerCase() !== "input" || m.type !== "checkbox" && m.type !== "radio" ? h && nc(h.elementType) && (C = So) : C = U0;
          if (C && (C = C(t, h))) {
            zo(
              S,
              C,
              e,
              b
            );
            break t;
          }
          et && et(t, m, h);
        }
        switch (et = h ? bn(h) : window, t) {
          case "focusin":
            (xo(et) || et.contentEditable === "true") && (wl = et, bc = h, An = null);
            break;
          case "focusout":
            An = bc = wl = null;
            break;
          case "mousedown":
            xc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            xc = !1, Co(S, e, b);
            break;
          case "selectionchange":
            if (q0) break;
          case "keydown":
          case "keyup":
            Co(S, e, b);
        }
        var B;
        if (mc)
          t: {
            switch (t) {
              case "compositionstart":
                var X = "onCompositionStart";
                break t;
              case "compositionend":
                X = "onCompositionEnd";
                break t;
              case "compositionupdate":
                X = "onCompositionUpdate";
                break t;
            }
            X = void 0;
          }
        else
          Dl ? yo(t, e) && (X = "onCompositionEnd") : t === "keydown" && e.keyCode === 229 && (X = "onCompositionStart");
        X && (po && e.locale !== "ko" && (Dl || X !== "onCompositionStart" ? X === "onCompositionEnd" && Dl && (B = fo()) : (Te = b, fc = "value" in Te ? Te.value : Te.textContent, Dl = !0)), et = ji(h, X), 0 < et.length && (X = new go(
          X,
          t,
          null,
          e,
          b
        ), S.push({ event: X, listeners: et }), B ? X.data = B : (B = bo(e), B !== null && (X.data = B)))), (B = O0 ? A0(t, e) : j0(t, e)) && (X = ji(h, "onBeforeInput"), 0 < X.length && (et = new go(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          b
        ), S.push({
          event: et,
          listeners: X
        }), et.data = B)), Op(
          S,
          t,
          h,
          e,
          b
        );
      }
      rg(S, a);
    });
  }
  function Pn(t, a, e) {
    return {
      instance: t,
      listener: a,
      currentTarget: e
    };
  }
  function ji(t, a) {
    for (var e = a + "Capture", l = []; t !== null; ) {
      var n = t, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = xn(t, e), n != null && l.unshift(
        Pn(t, n, u)
      ), n = xn(t, a), n != null && l.push(
        Pn(t, n, u)
      )), t.tag === 3) return l;
      t = t.return;
    }
    return [];
  }
  function Cp(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function og(t, a, e, l, n) {
    for (var u = a._reactName, i = []; e !== null && e !== l; ) {
      var c = e, f = c.alternate, h = c.stateNode;
      if (c = c.tag, f !== null && f === l) break;
      c !== 5 && c !== 26 && c !== 27 || h === null || (f = h, n ? (h = xn(e, u), h != null && i.unshift(
        Pn(e, h, f)
      )) : n || (h = xn(e, u), h != null && i.push(
        Pn(e, h, f)
      ))), e = e.return;
    }
    i.length !== 0 && t.push({ event: a, listeners: i });
  }
  var Dp = /\r\n?/g, wp = /\u0000|\uFFFD/g;
  function sg(t) {
    return (typeof t == "string" ? t : "" + t).replace(Dp, `
`).replace(wp, "");
  }
  function dg(t, a) {
    return a = sg(a), sg(t) === a;
  }
  function ht(t, a, e, l, n, u) {
    switch (e) {
      case "children":
        if (typeof l == "string")
          a === "body" || a === "textarea" && l === "" || jl(t, l);
        else if (typeof l == "number" || typeof l == "bigint")
          a !== "body" && jl(t, "" + l);
        else return;
        break;
      case "className":
        Su(t, "class", l);
        break;
      case "tabIndex":
        Su(t, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Su(t, e, l);
        break;
      case "style":
        io(t, l, u);
        return;
      case "data":
        if (a !== "object") {
          Su(t, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (a !== "a" || e !== "href")) {
          t.removeAttribute(e);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(e);
          break;
        }
        l = Tu(l), t.setAttribute(e, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          t.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (e === "formAction" ? (a !== "input" && ht(t, a, "name", n.name, n, null), ht(
            t,
            a,
            "formEncType",
            n.formEncType,
            n,
            null
          ), ht(
            t,
            a,
            "formMethod",
            n.formMethod,
            n,
            null
          ), ht(
            t,
            a,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (ht(t, a, "encType", n.encType, n, null), ht(t, a, "method", n.method, n, null), ht(t, a, "target", n.target, n, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(e);
          break;
        }
        l = Tu(l), t.setAttribute(e, l);
        break;
      case "onClick":
        l != null && (t.onclick = Ka);
        return;
      case "onScroll":
        l != null && I("scroll", t);
        return;
      case "onScrollEnd":
        l != null && I("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(d(61));
          if (e = l.__html, e != null) {
            if (n.children != null) throw Error(d(60));
            (u != null ? u.__html : void 0) !== e && (t.innerHTML = e);
          }
        }
        break;
      case "multiple":
        t.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        t.muted = l && typeof l != "function" && typeof l != "symbol";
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
        if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        e = Tu(l), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          e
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
        l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(e, l) : t.removeAttribute(e);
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
        l && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(e, "") : t.removeAttribute(e);
        break;
      case "capture":
      case "download":
        l === !0 ? t.setAttribute(e, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(e, l) : t.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? t.setAttribute(e, l) : t.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? t.removeAttribute(e) : t.setAttribute(e, l);
        break;
      case "popover":
        I("beforetoggle", t), I("toggle", t), zu(t, "popover", l);
        break;
      case "xlinkActuate":
        ie(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        ie(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        ie(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        ie(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        ie(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        ie(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        ie(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        ie(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        ie(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        zu(t, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = Im.get(e) || e, zu(t, e, l);
        else return;
    }
    rt = !0;
  }
  function ef(t, a, e, l, n, u) {
    switch (e) {
      case "style":
        io(t, l, u);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(d(61));
          if (e = l.__html, e != null) {
            if (n.children != null) throw Error(d(60));
            (u != null ? u.__html : void 0) !== e && (t.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof l == "string") jl(t, l);
        else if (typeof l == "number" || typeof l == "bigint")
          jl(t, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && I("scroll", t);
        return;
      case "onScrollEnd":
        l != null && I("scrollend", t);
        return;
      case "onClick":
        l != null && (t.onclick = Ka);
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
        if (!$f.hasOwnProperty(e))
          t: {
            if (e[0] === "o" && e[1] === "n" && (n = e.endsWith("Capture"), u = e.slice(2, n ? e.length - 7 : void 0), a = t[ia] || null, a = a != null ? a[e] : null, typeof a == "function" && t.removeEventListener(u, a, n), typeof l == "function")) {
              typeof a != "function" && a !== null && (e in t ? t[e] = null : t.hasAttribute(e) && t.removeAttribute(e)), t.addEventListener(u, l, n);
              break t;
            }
            rt = !0, e in t ? t[e] = l : l === !0 ? t.setAttribute(e, "") : zu(t, e, l);
          }
        return;
    }
    rt = !0;
  }
  function $t(t, a, e) {
    switch (a) {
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
        I("error", t), I("load", t);
        var l = !1, n = !1, u;
        for (u in e)
          if (e.hasOwnProperty(u)) {
            var i = e[u];
            if (i != null)
              switch (u) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(d(137, a));
                default:
                  ht(t, a, u, i, e, null);
              }
          }
        n && ht(t, a, "srcSet", e.srcSet, e, null), l && ht(t, a, "src", e.src, e, null);
        return;
      case "input":
        I("invalid", t);
        var c = u = i = n = null, f = null, h = null;
        for (l in e)
          if (e.hasOwnProperty(l)) {
            var b = e[l];
            if (b != null)
              switch (l) {
                case "name":
                  n = b;
                  break;
                case "type":
                  i = b;
                  break;
                case "checked":
                  f = b;
                  break;
                case "defaultChecked":
                  h = b;
                  break;
                case "value":
                  u = b;
                  break;
                case "defaultValue":
                  c = b;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (b != null)
                    throw Error(d(137, a));
                  break;
                default:
                  ht(t, a, l, b, e, null);
              }
          }
        eo(
          t,
          u,
          c,
          f,
          h,
          i,
          n,
          !1
        );
        return;
      case "select":
        I("invalid", t), l = i = u = null;
        for (n in e)
          if (e.hasOwnProperty(n) && (c = e[n], c != null))
            switch (n) {
              case "value":
                u = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                l = c;
              default:
                ht(t, a, n, c, e, null);
            }
        a = u, e = i, t.multiple = !!l, a != null ? Al(t, !!l, a, !1) : e != null && Al(t, !!l, e, !0);
        return;
      case "textarea":
        I("invalid", t), u = n = l = null;
        for (i in e)
          if (e.hasOwnProperty(i) && (c = e[i], c != null))
            switch (i) {
              case "value":
                l = c;
                break;
              case "defaultValue":
                n = c;
                break;
              case "children":
                u = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(d(91));
                break;
              default:
                ht(t, a, i, c, e, null);
            }
        no(t, l, n, u);
        return;
      case "option":
        for (f in e)
          if (e.hasOwnProperty(f) && (l = e[f], l != null))
            switch (f) {
              case "selected":
                t.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                ht(t, a, f, l, e, null);
            }
        return;
      case "dialog":
        I("beforetoggle", t), I("toggle", t), I("cancel", t), I("close", t);
        break;
      case "iframe":
      case "object":
        I("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < In.length; l++)
          I(In[l], t);
        break;
      case "image":
        I("error", t), I("load", t);
        break;
      case "details":
        I("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        I("error", t), I("load", t);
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
        for (h in e)
          if (e.hasOwnProperty(h) && (l = e[h], l != null))
            switch (h) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(d(137, a));
              default:
                ht(t, a, h, l, e, null);
            }
        return;
      default:
        if (nc(a)) {
          for (b in e)
            e.hasOwnProperty(b) && (l = e[b], l !== void 0 && ef(
              t,
              a,
              b,
              l,
              e,
              void 0
            ));
          return;
        }
    }
    for (c in e)
      e.hasOwnProperty(c) && (l = e[c], l != null && ht(t, a, c, l, e, null));
  }
  var Up = {};
  function Rp(t, a, e, l) {
    switch (a) {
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
        var n = null, u = null, i = null, c = null, f = null, h = null, b = null;
        for (y in e) {
          var S = e[y];
          if (e.hasOwnProperty(y) && S != null)
            switch (y) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = S;
              default:
                l.hasOwnProperty(y) || ht(t, a, y, null, l, S);
            }
        }
        for (var m in l) {
          var y = l[m];
          if (S = e[m], l.hasOwnProperty(m) && (y != null || S != null))
            switch (m) {
              case "type":
                y !== S && (rt = !0), u = y;
                break;
              case "name":
                y !== S && (rt = !0), n = y;
                break;
              case "checked":
                y !== S && (rt = !0), h = y;
                break;
              case "defaultChecked":
                y !== S && (rt = !0), b = y;
                break;
              case "value":
                y !== S && (rt = !0), i = y;
                break;
              case "defaultValue":
                y !== S && (rt = !0), c = y;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (y != null)
                  throw Error(d(137, a));
                break;
              default:
                y !== S && ht(
                  t,
                  a,
                  m,
                  y,
                  l,
                  S
                );
            }
        }
        ec(
          t,
          i,
          c,
          f,
          h,
          b,
          u,
          n
        );
        return;
      case "select":
        y = i = c = m = null;
        for (u in e)
          if (f = e[u], e.hasOwnProperty(u) && f != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                y = f;
              default:
                l.hasOwnProperty(u) || ht(
                  t,
                  a,
                  u,
                  null,
                  l,
                  f
                );
            }
        for (n in l)
          if (u = l[n], f = e[n], l.hasOwnProperty(n) && (u != null || f != null))
            switch (n) {
              case "value":
                u !== f && (rt = !0), m = u;
                break;
              case "defaultValue":
                u !== f && (rt = !0), c = u;
                break;
              case "multiple":
                u !== f && (rt = !0), i = u;
              default:
                u !== f && ht(
                  t,
                  a,
                  n,
                  u,
                  l,
                  f
                );
            }
        a = c, e = i, l = y, m != null ? Al(t, !!e, m, !1) : !!l != !!e && (a != null ? Al(t, !!e, a, !0) : Al(t, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        y = m = null;
        for (c in e)
          if (n = e[c], e.hasOwnProperty(c) && n != null && !l.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                ht(t, a, c, null, l, n);
            }
        for (i in l)
          if (n = l[i], u = e[i], l.hasOwnProperty(i) && (n != null || u != null))
            switch (i) {
              case "value":
                n !== u && (rt = !0), m = n;
                break;
              case "defaultValue":
                n !== u && (rt = !0), y = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(d(91));
                break;
              default:
                n !== u && ht(t, a, i, n, l, u);
            }
        lo(t, m, y);
        return;
      case "option":
        for (var A in e)
          if (m = e[A], e.hasOwnProperty(A) && m != null && !l.hasOwnProperty(A))
            switch (A) {
              case "selected":
                t.selected = !1;
                break;
              default:
                ht(
                  t,
                  a,
                  A,
                  null,
                  l,
                  m
                );
            }
        for (f in l)
          if (m = l[f], y = e[f], l.hasOwnProperty(f) && m !== y && (m != null || y != null))
            switch (f) {
              case "selected":
                m !== y && (rt = !0), t.selected = m && typeof m != "function" && typeof m != "symbol";
                break;
              default:
                ht(
                  t,
                  a,
                  f,
                  m,
                  l,
                  y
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
        for (var w in e)
          m = e[w], e.hasOwnProperty(w) && m != null && !l.hasOwnProperty(w) && ht(t, a, w, null, l, m);
        for (h in l)
          if (m = l[h], y = e[h], l.hasOwnProperty(h) && m !== y && (m != null || y != null))
            switch (h) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (m != null)
                  throw Error(d(137, a));
                break;
              default:
                ht(
                  t,
                  a,
                  h,
                  m,
                  l,
                  y
                );
            }
        return;
      default:
        if (nc(a)) {
          for (var J in e)
            m = e[J], e.hasOwnProperty(J) && m !== void 0 && !l.hasOwnProperty(J) && ef(
              t,
              a,
              J,
              void 0,
              l,
              m
            );
          for (b in l)
            m = l[b], y = e[b], !l.hasOwnProperty(b) || m === y || m === void 0 && y === void 0 || ef(
              t,
              a,
              b,
              m,
              l,
              y
            );
          return;
        }
    }
    for (var p in e)
      m = e[p], e.hasOwnProperty(p) && m != null && !l.hasOwnProperty(p) && ht(t, a, p, null, l, m);
    for (S in l)
      m = l[S], y = e[S], !l.hasOwnProperty(S) || m === y || m == null && y == null || ht(t, a, S, m, l, y);
  }
  function gg(t) {
    switch (t) {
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
  function Hp() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, a = 0, e = performance.getEntriesByType("resource"), l = 0; l < e.length; l++) {
        var n = e[l], u = n.transferSize, i = n.initiatorType, c = n.duration;
        if (u && c && gg(i)) {
          for (i = 0, c = n.responseEnd, l += 1; l < e.length; l++) {
            var f = e[l], h = f.startTime;
            if (h > c) break;
            var b = f.transferSize, S = f.initiatorType;
            b && gg(S) && (f = f.responseEnd, i += b * (f < c ? 1 : (c - h) / (f - h)));
          }
          if (--l, a += 8 * (u + i) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return a / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var lf = null, nf = null;
  function tu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function mg(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function pg(t, a) {
    if (t === 0)
      switch (a) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && a === "foreignObject" ? 0 : t;
  }
  function hg(t, a, e, l) {
    return e = tu(
      e
    ).createElement(t), e[Lt] = l, e[ia] = a, $t(e, t, a), Yt(e), e;
  }
  function uf(t, a) {
    return t === "textarea" || t === "noscript" || typeof a.children == "string" || typeof a.children == "number" || typeof a.children == "bigint" || typeof a.dangerouslySetInnerHTML == "object" && a.dangerouslySetInnerHTML !== null && a.dangerouslySetInnerHTML.__html != null;
  }
  var cf = null;
  function qp() {
    var t = window.event;
    return t && t.type === "popstate" ? t === cf ? !1 : (cf = t, !0) : (cf = null, !1);
  }
  var rf = typeof setTimeout == "function" ? setTimeout : void 0, Bp = typeof clearTimeout == "function" ? clearTimeout : void 0, vg = typeof Promise == "function" ? Promise : void 0, yg = typeof requestAnimationFrame == "function" ? requestAnimationFrame : rf, Yp = typeof queueMicrotask == "function" ? queueMicrotask : typeof vg < "u" ? function(t) {
    return vg.resolve(null).then(t).catch(Gp);
  } : rf;
  function Gp(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Ze(t) {
    return t === "head";
  }
  function bg(t, a) {
    var e = a, l = 0;
    do {
      var n = e.nextSibling;
      if (t.removeChild(e), n && n.nodeType === 8)
        if (e = n.data, e === "/$" || e === "/&") {
          if (l === 0) {
            t.removeChild(n), gn(a);
            return;
          }
          l--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          l++;
        else if (e === "html")
          hf(
            t.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = t.ownerDocument.head, hf(e);
          for (var u = e.firstChild; u; ) {
            var i = u.nextSibling, c = u.nodeName;
            u[yn] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && u.rel.toLowerCase() === "stylesheet" || e.removeChild(u), u = i;
          }
        } else
          e === "body" && hf(t.ownerDocument.body);
      e = n;
    } while (e);
    gn(a);
  }
  function xg(t, a) {
    var e = t;
    t = 0;
    do {
      var l = e.nextSibling;
      if (e.nodeType === 1 ? a ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (a ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), l && l.nodeType === 8)
        if (e = l.data, e === "/$") {
          if (t === 0) break;
          t--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || t++;
      e = l;
    } while (e);
  }
  function zg(t, a, e) {
    if (a = CSS.escape(a) !== a ? "r-" + btoa(a).replace(/=/g, "") : a, t.style.viewTransitionName = a, e != null && (t.style.viewTransitionClass = e), e = getComputedStyle(t), e.display === "inline") {
      if (a = t.getClientRects(), a.length === 1) var l = 1;
      else
        for (var n = l = 0; n < a.length; n++) {
          var u = a[n];
          0 < u.width && 0 < u.height && l++;
        }
      l === 1 && (t = t.style, t.display = a.length === 1 ? "inline-block" : "block", t.marginTop = "-" + e.paddingTop, t.marginBottom = "-" + e.paddingBottom);
    }
  }
  function Sg(t, a) {
    t = t.style, a = a.style;
    var e = a != null ? a.hasOwnProperty("viewTransitionName") ? a.viewTransitionName : a.hasOwnProperty("view-transition-name") ? a["view-transition-name"] : null : null;
    t.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = a != null ? a.hasOwnProperty("viewTransitionClass") ? a.viewTransitionClass : a.hasOwnProperty("view-transition-class") ? a["view-transition-class"] : null : null, t.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), t.display === "inline-block" && (a == null ? t.display = t.margin = "" : (e = a.display, t.display = e == null || typeof e == "boolean" ? "" : e, e = a.margin, e != null ? t.margin = e : (e = a.hasOwnProperty("marginTop") ? a.marginTop : a["margin-top"], t.marginTop = e == null || typeof e == "boolean" ? "" : e, a = a.hasOwnProperty("marginBottom") ? a.marginBottom : a["margin-bottom"], t.marginBottom = a == null || typeof a == "boolean" ? "" : a)));
  }
  function Qp(t, a, e) {
    return e = e.ownerDocument.defaultView, {
      rect: t,
      abs: a.position === "absolute" || a.position === "fixed",
      clip: a.clipPath !== "none" || a.overflow !== "visible" || a.filter !== "none" || a.mask !== "none" || a.mask !== "none" || a.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= e.innerHeight && t.left <= e.innerWidth
    };
  }
  function ff(t) {
    var a = t.getBoundingClientRect(), e = getComputedStyle(t);
    return Qp(a, e, t);
  }
  function Xp(t) {
    return t.documentElement.clientHeight;
  }
  function Zp(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Vp(t, a, e, l, n, u, i, c, f) {
    var h = a.nodeType === 9 ? a : a.ownerDocument;
    try {
      var b = h.startViewTransition({
        update: function() {
          var m = h.defaultView, y = m.navigation && m.navigation.transition, A = h.fonts.status;
          l();
          var w = [];
          if (A === "loaded" && (Xp(h), h.fonts.status === "loading" && w.push(h.fonts.ready)), A = w.length, t !== null)
            for (var J = t.suspenseyImages, p = 0, g = 0; g < J.length; g++) {
              var v = J[g];
              if (!v.complete) {
                var z = v.getBoundingClientRect();
                if (0 < z.bottom && 0 < z.right && z.top < m.innerHeight && z.left < m.innerWidth) {
                  if (p += Zg(v), p > Di) {
                    w.length = A;
                    break;
                  }
                  v = new Promise(
                    Zp.bind(v)
                  ), w.push(v);
                }
              }
            }
          if (0 < w.length)
            return m = Promise.race([
              Promise.all(w),
              new Promise(function(C) {
                return setTimeout(C, 500);
              })
            ]).then(n, n), (y ? Promise.allSettled([y.finished, m]) : m).then(u, u);
          if (n(), y)
            return y.finished.then(
              u,
              u
            );
          u();
        },
        types: e
      });
      h.__reactViewTransition = b;
      var S = [];
      return b.ready.then(
        function() {
          for (var m = h.documentElement.getAnimations({
            subtree: !0
          }), y = 0; y < m.length; y++) {
            var A = m[y], w = A.effect, J = w.pseudoElement;
            if (J != null && J.startsWith("::view-transition")) {
              S.push(A), A = w.getKeyframes();
              for (var p = J = void 0, g = !0, v = 0; v < A.length; v++) {
                var z = A[v], C = z.width;
                if (J === void 0) J = C;
                else if (J !== C) {
                  g = !1;
                  break;
                }
                if (C = z.height, p === void 0) p = C;
                else if (p !== C) {
                  g = !1;
                  break;
                }
                delete z.width, delete z.height, z.transform === "none" && delete z.transform;
              }
              g && J !== void 0 && p !== void 0 && (w.setKeyframes(A), g = getComputedStyle(
                w.target,
                w.pseudoElement
              ), g.width !== J || g.height !== p) && (g = A[0], g.width = J, g.height = p, g = A[A.length - 1], g.width = J, g.height = p, w.setKeyframes(A));
            }
          }
          i();
        },
        function(m) {
          h.__reactViewTransition === b && (h.__reactViewTransition = null);
          try {
            if (typeof m == "object" && m !== null)
              switch (m.name) {
                case "InvalidStateError":
                  (m.message === "View transition was skipped because document visibility state is hidden." || m.message === "Skipping view transition because document visibility state has become hidden." || m.message === "Skipping view transition because viewport size changed." || m.message === "Transition was aborted because of invalid state") && (m = null);
              }
            m !== null && f(m);
          } finally {
            l(), n(), i();
          }
        }
      ), b.finished.finally(function() {
        for (var m = 0; m < S.length; m++)
          S[m].cancel();
        h.__reactViewTransition === b && (h.__reactViewTransition = null), c();
      }), b;
    } catch {
      return l(), n(), i(), null;
    }
  }
  function yl(t, a) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + a + ")";
  }
  yl.prototype.animate = function(t, a) {
    return a = typeof a == "number" ? { duration: a } : L({}, a), a.pseudoElement = this._selector, this._scope.animate(t, a);
  }, yl.prototype.getAnimations = function() {
    for (var t = this._scope, a = this._selector, e = t.getAnimations({ subtree: !0 }), l = [], n = 0; n < e.length; n++) {
      var u = e[n].effect;
      u !== null && u.target === t && u.pseudoElement === a && l.push(e[n]);
    }
    return l;
  }, yl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Tg(t) {
    return {
      name: t,
      group: new yl("group", t),
      imagePair: new yl("image-pair", t),
      old: new yl("old", t),
      new: new yl("new", t)
    };
  }
  function _a(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  _a.prototype.addEventListener = function(t, a, e) {
    var l = null, n = null;
    if (!(e != null && typeof e != "boolean" && (l = e.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (_g(u, t, a, e) === -1) {
        var i = this, c = a;
        e != null && typeof e != "boolean" && e.once === !0 && (c = function(f) {
          i.removeEventListener(
            t,
            a,
            e
          ), typeof a == "function" ? a.call(this, f) : a.handleEvent(f);
        }), l !== null && (n = i.removeEventListener.bind(
          i,
          t,
          a,
          e
        ), l.addEventListener("abort", n, { once: !0 }), n = l.removeEventListener.bind(l, "abort", n)), l = cn(e), u.push({
          type: t,
          listener: a,
          optionsOrUseCapture: e,
          attachedListener: c,
          cleanup: n
        }), x(
          this._fragmentFiber.child,
          !1,
          Lp,
          t,
          c,
          l
        );
      }
      this._eventListeners = u;
    }
  };
  function Lp(t, a, e, l) {
    return tt(t).addEventListener(
      a,
      e,
      l
    ), !1;
  }
  _a.prototype.removeEventListener = function(t, a, e) {
    var l = this._eventListeners;
    if (l !== null && (a = _g(
      l,
      t,
      a,
      e
    ), a !== -1)) {
      var n = l[a];
      e = n.attachedListener;
      var u = n.cleanup;
      n = cn(n.optionsOrUseCapture), x(
        this._fragmentFiber.child,
        !1,
        Kp,
        t,
        e,
        n
      ), l.splice(a, 1), u !== null && u();
    }
  };
  function Kp(t, a, e, l) {
    return tt(t).removeEventListener(
      a,
      e,
      l
    ), !1;
  }
  function cn(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function Eg(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function _g(t, a, e, l) {
    if (t.length === 0) return -1;
    l = Eg(l);
    for (var n = 0; n < t.length; n++) {
      var u = t[n];
      if (u.type === a && u.listener === e && Eg(u.optionsOrUseCapture) === l)
        return n;
    }
    return -1;
  }
  _a.prototype.dispatchEvent = function(t) {
    var a = Y(
      this._fragmentFiber
    );
    if (a === null) return !0;
    a = tt(a);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !t.bubbles) {
      var l = a.nodeType === 9 ? a.createComment("") : document.createTextNode("");
      if (e)
        for (var n = 0; n < e.length; n++) {
          var u = e[n];
          l.addEventListener(
            u.type,
            u.attachedListener,
            cn(u.optionsOrUseCapture)
          );
        }
      if (a.appendChild(l), t = l.dispatchEvent(t), e)
        for (n = 0; n < e.length; n++)
          u = e[n], l.removeEventListener(
            u.type,
            u.attachedListener,
            cn(u.optionsOrUseCapture)
          );
      return a.removeChild(l), t;
    }
    return a.dispatchEvent(t);
  }, _a.prototype.focus = function(t) {
    x(
      this._fragmentFiber.child,
      !0,
      Ng,
      t,
      void 0,
      void 0
    );
  };
  function Ng(t, a) {
    return t.tag === 6 ? !1 : (t = tt(t), nh(t, a));
  }
  _a.prototype.focusLast = function(t) {
    var a = [];
    x(
      this._fragmentFiber.child,
      !0,
      of,
      a,
      void 0,
      void 0
    );
    for (var e = a.length - 1; 0 <= e && !Ng(a[e], t); e--) ;
  };
  function of(t, a) {
    return a.push(t), !1;
  }
  _a.prototype.blur = function() {
    var t = Y(
      this._fragmentFiber
    );
    t !== null && (t = tt(t), t = tu(t).activeElement, t !== null && x(
      this._fragmentFiber.child,
      !1,
      Jp,
      t,
      void 0,
      void 0
    ));
  };
  function Jp(t, a) {
    return t.tag === 6 ? !1 : (t = tt(t), t === a || t.contains(a) ? (a.blur(), !0) : !1);
  }
  _a.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), x(
      this._fragmentFiber.child,
      !1,
      kp,
      t,
      void 0,
      void 0
    );
  };
  function kp(t, a) {
    return t.tag === 6 || (t = tt(t), a.observe(t)), !1;
  }
  _a.prototype.unobserveUsing = function(t) {
    var a = this._observers;
    if (a !== null && a.has(t)) {
      a.delete(t), x(
        this._fragmentFiber.child,
        !1,
        Fp,
        t,
        void 0,
        void 0
      );
      for (var e = a = 0; e < Za.length; e++) {
        var l = Za[e];
        l.fragmentInstance === this && l.observer === t ? t.unobserve(l.instance) : Za[a++] = l;
      }
      Za.length = a;
    }
  };
  function Fp(t, a) {
    return t.tag === 6 || (t = tt(t), a.unobserve(t)), !1;
  }
  var Za = [], sf = !1;
  function $p(t, a, e) {
    Za.push({
      fragmentInstance: t,
      observer: a,
      instance: e
    }), sf || (sf = !0, uh(function() {
      sf = !1;
      var l = Za;
      Za = [];
      for (var n = 0; n < l.length; n++) {
        var u = l[n];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  _a.prototype.getClientRects = function() {
    var t = [];
    return x(
      this._fragmentFiber.child,
      !1,
      Wp,
      t,
      void 0,
      void 0
    ), t;
  };
  function Wp(t, a) {
    if (t.tag === 6) {
      t = t.stateNode;
      var e = t.ownerDocument.createRange();
      e.selectNodeContents(t), a.push.apply(a, e.getClientRects());
    } else
      t = tt(t), a.push.apply(a, t.getClientRects());
    return !1;
  }
  _a.prototype.getRootNode = function(t) {
    var a = Y(
      this._fragmentFiber
    );
    return a === null ? this : tt(a).getRootNode(t);
  }, _a.prototype.compareDocumentPosition = function(t) {
    var a = Y(
      this._fragmentFiber
    );
    if (a === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    x(
      this._fragmentFiber.child,
      !1,
      of,
      e,
      void 0,
      void 0
    );
    var l = tt(a);
    if (e.length === 0) {
      if (e = l, Et(this._fragmentFiber)) {
        t: {
          for (a = this._fragmentFiber.return; a !== null; ) {
            if (a.tag === 4) {
              a = a.stateNode.containerInfo;
              break t;
            }
            if (a.tag === 3 || a.tag === 5 || a.tag === 27)
              break;
            a = a.return;
          }
          a = null;
        }
        a != null && (e = a);
      }
      a = this._fragmentFiber;
      var n = l = e.compareDocumentPosition(t);
      return e === t ? n = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = Bt(a)[1], e === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = tt(e).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    a = tt(e[0]), n = tt(e[e.length - 1]);
    var u = Et(this._fragmentFiber) ? a.parentElement : l;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = u.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = a.compareDocumentPosition(t), c = n.compareDocumentPosition(t), f = i & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = l && u && i & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, a = l && a === t || u && n === t || f || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && a === t || !u && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, a & Node.DOCUMENT_POSITION_DISCONNECTED || a & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Ip(
      a,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      t
    ) ? a : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Ip(t, a, e, l, n) {
    var u = We(n);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (e = !!u)
        t: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === a || u.alternate === a)) {
              e = !0;
              break t;
            }
            u = u.return;
          }
          e = !1;
        }
      return e;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = n.ownerDocument, n === u || n === u.documentElement || n === u.body;
      t: {
        for (u = a, a = Y(a); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== a && u.alternate !== a)) {
            u = !0;
            break t;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((a = !!u) && !(a = u === e) && (a = _t(
      e,
      u,
      da
    ), a === null ? a = !1 : (x(
      a,
      !0,
      le,
      u,
      e
    ), u = na, na = null, a = u !== null)), a) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((a = !!u) && !(a = u === l) && (a = _t(
      l,
      u,
      da
    ), a === null ? a = !1 : (x(
      a,
      !0,
      Na,
      u,
      l
    ), u = na, Ht = na = null, a = u !== null)), a) : !1;
  }
  function Og(t, a) {
    var e = t.ownerDocument.createRange();
    e.selectNodeContents(t), t = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      a ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  _a.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(d(566));
    var a = [];
    x(
      this._fragmentFiber.child,
      !1,
      of,
      a,
      void 0,
      void 0
    );
    var e = t !== !1;
    if (a.length === 0) {
      var l = Bt(
        this._fragmentFiber
      );
      if (l = e ? l[1] || l[0] || Y(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        t = tt(l), Og(t, e);
        return;
      }
      if (l = tt(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          e = "host" in l ? l.host : null, e !== null && e.scrollIntoView(t);
          return;
        }
        l.scrollIntoView(t);
      }
    }
    for (l = e ? a.length - 1 : 0; l !== (e ? -1 : a.length); ) {
      var n = a[l];
      n.tag === 6 ? (n = tt(n), Og(n, e)) : tt(n).scrollIntoView(t), l += e ? -1 : 1;
    }
  };
  function Pp(t, a) {
    return t = tt(t), Ag(t, a), !1;
  }
  function Ag(t, a) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(a);
  }
  function jg(t, a) {
    var e = a._eventListeners;
    if (e !== null)
      for (var l = 0; l < e.length; l++) {
        var n = e[l];
        t.addEventListener(
          n.type,
          n.attachedListener,
          cn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (e = a._observers, e !== null && e.forEach(function(u) {
      for (var i = 0, c = 0; c < Za.length; c++) {
        var f = Za[c];
        (f.fragmentInstance !== a || f.observer !== u || f.instance !== t) && (Za[i++] = f);
      }
      Za.length = i, u.observe(t);
    }), Ag(t, a));
  }
  function th(t, a) {
    var e = a._eventListeners;
    if (e !== null)
      for (var l = 0; l < e.length; l++) {
        var n = e[l];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          cn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (e = a._observers, e !== null && e.forEach(function(u) {
      typeof u.rootMargin == "string" ? $p(
        a,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(a));
  }
  function df(t) {
    var a = t.firstChild;
    for (a && a.nodeType === 10 && (a = a.nextSibling); a; ) {
      var e = a;
      switch (a = a.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          df(e), xu(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(e);
    }
  }
  function ah(t, a, e, l) {
    for (; t.nodeType === 1; ) {
      var n = e;
      if (t.nodeName.toLowerCase() !== a.toLowerCase()) {
        if (!l && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (l) {
        if (!t[yn])
          switch (a) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (u !== n.rel || t.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || t.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (u = t.getAttribute("src"), (u !== (n.src == null ? null : n.src) || t.getAttribute("type") !== (n.type == null ? null : n.type) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (a === "input" && t.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === u)
          return t;
      } else return t;
      if (t = Ua(t.nextSibling), t === null) break;
    }
    return null;
  }
  function eh(t, a, e) {
    if (a === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ua(t.nextSibling), t === null)) return null;
    return t;
  }
  function Mg(t, a) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !a || (t = Ua(t.nextSibling), t === null)) return null;
    return t;
  }
  function gf(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function mf(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function lh(t, a) {
    var e = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = a;
    else if (t.data !== "$?" || e.readyState !== "loading")
      a();
    else {
      var l = function() {
        a(), e.removeEventListener("DOMContentLoaded", l);
      };
      e.addEventListener("DOMContentLoaded", l), t._reactRetry = l;
    }
  }
  function Ua(t) {
    for (; t != null; t = t.nextSibling) {
      var a = t.nodeType;
      if (a === 1 || a === 3) break;
      if (a === 8) {
        if (a = t.data, a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&" || a === "F!" || a === "F")
          break;
        if (a === "/$" || a === "/&") return null;
      }
    }
    return t;
  }
  var pf = null;
  function Cg(t) {
    t = t.nextSibling;
    for (var a = 0; t; ) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "/$" || e === "/&") {
          if (a === 0)
            return Ua(t.nextSibling);
          a--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || a++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Dg(t) {
    t = t.previousSibling;
    for (var a = 0; t; ) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (a === 0) return t;
          a--;
        } else e !== "/$" && e !== "/&" || a++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function nh(t, a) {
    function e() {
      l = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var l = !1;
    try {
      t.ownerDocument.addEventListener("focus", e, !0), (t.focus || HTMLElement.prototype.focus).call(t, a);
    } finally {
      t.ownerDocument.removeEventListener("focus", e, !0);
    }
    return l;
  }
  function uh(t) {
    yg(function() {
      yg(function(a) {
        return t(a);
      });
    });
  }
  function wg(t, a, e) {
    switch (a = tu(e), t) {
      case "html":
        if (t = a.documentElement, !t) throw Error(d(452));
        return t;
      case "head":
        if (t = a.head, !t) throw Error(d(453));
        return t;
      case "body":
        if (t = a.body, !t) throw Error(d(454));
        return t;
      default:
        throw Error(d(451));
    }
  }
  function Ug(t, a, e) {
    for (var l in e) {
      var n = e[l];
      e.hasOwnProperty(l) && n != null && ht(t, a, l, null, Up, n);
    }
    e.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Ka && (t.onclick = null), xu(t);
  }
  function hf(t) {
    for (var a = t.attributes; a.length; )
      t.removeAttributeNode(a[0]);
    xu(t);
  }
  var Ra = /* @__PURE__ */ new Map(), Rg = /* @__PURE__ */ new Set();
  function au(t) {
    if (typeof t.getRootNode == "function") {
      var a = t.getRootNode();
      if (a.nodeType === 9 || a.nodeType === 11) return a;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var be = Z.d;
  Z.d = {
    f: ih,
    r: ch,
    D: rh,
    C: fh,
    L: oh,
    m: sh,
    X: gh,
    S: dh,
    M: mh
  };
  function ih() {
    var t = be.f(), a = Ti();
    return t || a;
  }
  function ch(t) {
    var a = _l(t);
    a !== null && a.tag === 5 && a.type === "form" ? qs(a) : be.r(t);
  }
  var rn = typeof document > "u" ? null : document;
  function Hg(t, a, e) {
    var l = rn;
    if (l && typeof a == "string" && a) {
      var n = Oa(a);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof e == "string" && (n += '[crossorigin="' + e + '"]'), Rg.has(n) || (Rg.add(n), t = { rel: t, crossOrigin: e, href: a }, l.querySelector(n) === null && (a = l.createElement("link"), $t(a, "link", t), Yt(a), l.head.appendChild(a)));
    }
  }
  function rh(t) {
    be.D(t), Hg("dns-prefetch", t, null);
  }
  function fh(t, a) {
    be.C(t, a), Hg("preconnect", t, a);
  }
  function oh(t, a, e) {
    be.L(t, a, e);
    var l = rn;
    if (l && t && a) {
      var n = 'link[rel="preload"][as="' + Oa(a) + '"]';
      a === "image" && e && e.imageSrcSet ? (n += '[imagesrcset="' + Oa(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (n += '[imagesizes="' + Oa(
        e.imageSizes
      ) + '"]')) : n += '[href="' + Oa(t) + '"]';
      var u = n;
      switch (a) {
        case "style":
          u = fn(t);
          break;
        case "script":
          u = on(t);
      }
      if (!(Ra.has(u) || (t = L(
        {
          rel: "preload",
          href: a === "image" && e && e.imageSrcSet ? void 0 : t,
          as: a
        },
        e
      ), Ra.set(u, t), l.querySelector(n) !== null || a === "style" && l.querySelector(eu(u)) || a === "script" && l.querySelector(lu(u))))) {
        var i = l.createElement("link");
        $t(i, "link", t), a === "style" && (i[bu] = !0, i.onload = i.onerror = function() {
          kf(i);
        }), Yt(i), l.head.appendChild(i);
      }
    }
  }
  function sh(t, a) {
    be.m(t, a);
    var e = rn;
    if (e && t) {
      var l = a && typeof a.as == "string" ? a.as : "script", n = 'link[rel="modulepreload"][as="' + Oa(l) + '"][href="' + Oa(t) + '"]', u = n;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = on(t);
      }
      if (!Ra.has(u) && (t = L({ rel: "modulepreload", href: t }, a), Ra.set(u, t), e.querySelector(n) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(lu(u)))
              return;
        }
        l = e.createElement("link"), $t(l, "link", t), Yt(l), e.head.appendChild(l);
      }
    }
  }
  function dh(t, a, e) {
    be.S(t, a, e);
    var l = rn;
    if (l && t) {
      var n = Nl(l).hoistableStyles, u = fn(t);
      a = a || "default";
      var i = n.get(u);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = l.querySelector(
          eu(u)
        ))
          c.loading = 5;
        else {
          t = L(
            { rel: "stylesheet", href: t, "data-precedence": a },
            e
          ), (e = Ra.get(u)) && vf(t, e);
          var f = i = l.createElement("link");
          Yt(f), $t(f, "link", t), f._p = new Promise(function(h, b) {
            f.onload = h, f.onerror = b;
          }), f.addEventListener("load", function() {
            c.loading |= 1;
          }), f.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Mi(i, a, l);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: c
        }, n.set(u, i);
      }
    }
  }
  function gh(t, a) {
    be.X(t, a);
    var e = rn;
    if (e && t) {
      var l = Nl(e).hoistableScripts, n = on(t), u = l.get(n);
      u || (u = e.querySelector(lu(n)), u || (t = L({ src: t, async: !0 }, a), (a = Ra.get(n)) && yf(t, a), u = e.createElement("script"), Yt(u), $t(u, "link", t), e.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(n, u));
    }
  }
  function mh(t, a) {
    be.M(t, a);
    var e = rn;
    if (e && t) {
      var l = Nl(e).hoistableScripts, n = on(t), u = l.get(n);
      u || (u = e.querySelector(lu(n)), u || (t = L({ src: t, async: !0, type: "module" }, a), (a = Ra.get(n)) && yf(t, a), u = e.createElement("script"), Yt(u), $t(u, "link", t), e.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(n, u));
    }
  }
  function qg(t, a, e, l) {
    var n = (n = xe.current) ? au(n) : null;
    if (!n) throw Error(d(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = fn(e.href), a = Nl(
          n
        ).hoistableStyles, l = a.get(e), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(e, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          t = fn(e.href);
          var u = Nl(
            n
          ).hoistableStyles, i = u.get(t);
          if (i || (n = n.ownerDocument || n, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, i), (u = n.querySelector(
            eu(t)
          )) ? u._p || (i.instance = u, i.state.loading = 5) : (u = Ra.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Ra.set(t, u)), ph(
            n,
            t,
            u,
            i.state
          ))), a && l === null)
            throw Error(d(528, ""));
          return i;
        }
        if (a && l !== null)
          throw Error(d(529, ""));
        return null;
      case "script":
        return a = e.async, e = e.src, typeof e == "string" && a && typeof a != "function" && typeof a != "symbol" ? (e = on(e), a = Nl(
          n
        ).hoistableScripts, l = a.get(e), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, a.set(e, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(d(444, t));
    }
  }
  function fn(t) {
    return 'href="' + Oa(t) + '"';
  }
  function eu(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Bg(t) {
    return L({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function ph(t, a, e, l) {
    if (a = t.querySelector(
      'link[rel="preload"][as="style"][' + a + "]"
    )) {
      if (a[bu] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      a = t.createElement("link"), a[bu] = !0, a.onload = a.onerror = kf.bind(null, a), $t(a, "link", e), Yt(a), t.head.appendChild(a);
    l.preload = a, a.addEventListener("load", function() {
      return l.loading |= 1;
    }), a.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function on(t) {
    return '[src="' + Oa(t) + '"]';
  }
  function lu(t) {
    return "script[async]" + t;
  }
  function Yg(t, a, e) {
    if (a.count++, a.instance === null)
      switch (a.type) {
        case "style":
          var l = t.querySelector(
            'style[data-href~="' + Oa(e.href) + '"]'
          );
          if (l)
            return a.instance = l, Yt(l), l;
          var n = L({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return l = (t.ownerDocument || t).createElement(
            "style"
          ), Yt(l), $t(l, "style", n), Mi(l, e.precedence, t), a.instance = l;
        case "stylesheet":
          n = fn(e.href);
          var u = t.querySelector(
            eu(n)
          );
          if (u)
            return a.state.loading |= 4, a.instance = u, Yt(u), u;
          l = Bg(e), (n = Ra.get(n)) && vf(l, n), u = (t.ownerDocument || t).createElement("link"), Yt(u);
          var i = u;
          return i._p = new Promise(function(c, f) {
            i.onload = c, i.onerror = f;
          }), $t(u, "link", l), a.state.loading |= 4, Mi(u, e.precedence, t), a.instance = u;
        case "script":
          return u = on(e.src), (n = t.querySelector(
            lu(u)
          )) ? (a.instance = n, Yt(n), n) : (l = e, (n = Ra.get(u)) && (l = L({}, e), yf(l, n)), t = t.ownerDocument || t, n = t.createElement("script"), Yt(n), $t(n, "link", l), t.head.appendChild(n), a.instance = n);
        case "void":
          return null;
        default:
          throw Error(d(443, a.type));
      }
    else
      a.type === "stylesheet" && (a.state.loading & 4) === 0 && (l = a.instance, a.state.loading |= 4, Mi(l, e.precedence, t));
    return a.instance;
  }
  function Mi(t, a, e) {
    for (var l = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = l.length ? l[l.length - 1] : null, u = n, i = 0; i < l.length; i++) {
      var c = l[i];
      if (c.dataset.precedence === a) u = c;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (a = e.nodeType === 9 ? e.head : e, a.insertBefore(t, a.firstChild));
  }
  function vf(t, a) {
    t.crossOrigin == null && (t.crossOrigin = a.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = a.referrerPolicy), t.title == null && (t.title = a.title);
  }
  function yf(t, a) {
    t.crossOrigin == null && (t.crossOrigin = a.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = a.referrerPolicy), t.integrity == null && (t.integrity = a.integrity);
  }
  var Ci = null;
  function Gg(t, a, e) {
    if (Ci === null) {
      var l = /* @__PURE__ */ new Map(), n = Ci = /* @__PURE__ */ new Map();
      n.set(e, l);
    } else
      n = Ci, l = n.get(e), l || (l = /* @__PURE__ */ new Map(), n.set(e, l));
    if (l.has(t)) return l;
    for (l.set(t, null), e = e.getElementsByTagName(t), n = 0; n < e.length; n++) {
      var u = e[n];
      if (!(u[yn] || u[Lt] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = u.getAttribute(a) || "";
        i = t + i;
        var c = l.get(i);
        c ? c.push(u) : l.set(i, [u]);
      }
    }
    return l;
  }
  function bf(t, a, e) {
    t = t.ownerDocument || t, t.head.insertBefore(
      e,
      a === "title" ? t.querySelector("head > title") : null
    );
  }
  function hh(t, a, e) {
    if (e === 1 || a.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof a.precedence != "string" || typeof a.href != "string" || a.href === "")
          break;
        return !0;
      case "link":
        if (typeof a.rel != "string" || typeof a.href != "string" || a.href === "" || a.onLoad || a.onError)
          break;
        switch (a.rel) {
          case "stylesheet":
            return t = a.disabled, typeof a.precedence == "string" && t == null;
          default:
            return !0;
        }
      case "script":
        if (a.async && typeof a.async != "function" && typeof a.async != "symbol" && !a.onLoad && !a.onError && a.src && typeof a.src == "string")
          return !0;
    }
    return !1;
  }
  function Qg(t, a) {
    return t === "img" && a.src != null && a.src !== "" && a.onLoad == null && a.loading !== "lazy";
  }
  function Xg(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Zg(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Vg(t, a) {
    typeof a.decode == "function" && (t.imgCount++, a.complete || (t.imgBytes += Zg(a), t.suspenseyImages.push(a)), t = bh.bind(t), a.decode().then(t, t));
  }
  function vh(t, a, e, l) {
    if (e.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var n = fn(l.href), u = a.querySelector(
          eu(n)
        );
        if (u) {
          a = u._p, a !== null && typeof a == "object" && typeof a.then == "function" && (t.count++, t = nu.bind(t), a.then(t, t)), e.state.loading |= 4, e.instance = u, Yt(u);
          return;
        }
        u = a.ownerDocument || a, l = Bg(l), (n = Ra.get(n)) && vf(l, n), u = u.createElement("link"), Yt(u);
        var i = u;
        i._p = new Promise(function(c, f) {
          i.onload = c, i.onerror = f;
        }), $t(u, "link", l), e.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(e, a), (a = e.state.preload) && (e.state.loading & 3) === 0 && (t.count++, e = nu.bind(t), a.addEventListener("load", e), a.addEventListener("error", e));
    }
  }
  var Di = 0;
  function yh(t, a) {
    return t.stylesheets && t.count === 0 && Ui(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(e) {
      var l = setTimeout(function() {
        if (t.stylesheets && Ui(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + a);
      0 < t.imgBytes && Di === 0 && (Di = 62500 * Hp());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Ui(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > Di ? 50 : 800) + a
      );
      return t.unsuspend = e, function() {
        t.unsuspend = null, clearTimeout(l), clearTimeout(n);
      };
    } : null;
  }
  function Lg(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Ui(t, t.stylesheets);
      else if (t.unsuspend) {
        var a = t.unsuspend;
        t.unsuspend = null, a();
      }
    }
  }
  function nu() {
    this.count--, Lg(this);
  }
  function bh() {
    this.imgCount--, Lg(this);
  }
  var wi = null;
  function Ui(t, a) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, wi = /* @__PURE__ */ new Map(), a.forEach(xh, t), wi = null, nu.call(t));
  }
  function xh(t, a) {
    if (!(a.state.loading & 4)) {
      var e = wi.get(t);
      if (e) var l = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), wi.set(t, e);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var i = n[u];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (e.set(i.dataset.precedence, i), l = i);
        }
        l && e.set(null, l);
      }
      n = a.instance, i = n.getAttribute("data-precedence"), u = e.get(i) || l, u === l && e.set(null, n), e.set(i, n), this.count++, l = nu.bind(this), n.addEventListener("load", l), n.addEventListener("error", l), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), a.state.loading |= 4;
    }
  }
  var sn = {
    $$typeof: Ct,
    Provider: null,
    Consumer: null,
    _currentValue: ne,
    _currentValue2: ne,
    _threadCount: 0
  };
  function zh(t, a, e, l, n, u, i, c, f) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ii(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ii(0), this.hiddenUpdates = Ii(null), this.identifierPrefix = l, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = f, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Kg(t, a, e, l, n, u, i, c, f, h, b, S) {
    return t = new zh(
      t,
      a,
      e,
      i,
      f,
      h,
      b,
      S,
      c
    ), a = 1, u === !0 && (a |= 24), u = ca(3, null, null, a), t.current = u, u.stateNode = t, a = wc(), a.refCount++, t.pooledCache = a, a.refCount++, u.memoizedState = {
      element: l,
      isDehydrated: e,
      cache: a
    }, qc(u), t;
  }
  function Jg(t) {
    return t ? (t = Hl, t) : Hl;
  }
  function kg(t, a, e, l, n, u) {
    n = Jg(n), l.context === null ? l.context = n : l.pendingContext = n, l = Ce(a), l.payload = { element: e }, u = u === void 0 ? null : u, u !== null && (l.callback = u), e = De(t, l, a), e !== null && (sa(e, t, a), Rn(e, t, a));
  }
  function Fg(t, a) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var e = t.retryLane;
      t.retryLane = e !== 0 && e < a ? e : a;
    }
  }
  function xf(t, a) {
    Fg(t, a), (t = t.alternate) && Fg(t, a);
  }
  function $g(t) {
    if (t.tag === 13 || t.tag === 31) {
      var a = al(t, 67108864);
      a !== null && sa(a, t, 67108864), xf(t, 67108864);
    }
  }
  function Wg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var a = Ea();
      a = Pi(a);
      var e = al(t, a);
      e !== null && sa(e, t, a), xf(t, a);
    }
  }
  var dn = !0;
  function Sh(t, a, e, l) {
    var n = H.T;
    H.T = null;
    var u = Z.p;
    try {
      Z.p = 2, zf(t, a, e, l);
    } finally {
      Z.p = u, H.T = n;
    }
  }
  function Th(t, a, e, l) {
    var n = H.T;
    H.T = null;
    var u = Z.p;
    try {
      Z.p = 8, zf(t, a, e, l);
    } finally {
      Z.p = u, H.T = n;
    }
  }
  function zf(t, a, e, l) {
    if (dn) {
      var n = Sf(l);
      if (n === null)
        af(
          t,
          a,
          l,
          Ri,
          e
        ), Pg(t, l);
      else if (_h(
        n,
        t,
        a,
        e,
        l
      ))
        l.stopPropagation();
      else if (Pg(t, l), a & 4 && -1 < Eh.indexOf(t)) {
        for (; n !== null; ) {
          var u = _l(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = $e(u.pendingLanes);
                  if (i !== 0) {
                    var c = u;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var f = 1 << 31 - va(i);
                      c.entanglements[1] |= f, i &= ~f;
                    }
                    ee(u), (ot & 6) === 0 && (xi = pa() + 500, Wn(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = al(u, 2), c !== null && sa(c, u, 2), Ti(), xf(u, 2);
            }
          if (u = Sf(l), u === null && af(
            t,
            a,
            l,
            Ri,
            e
          ), u === n) break;
          n = u;
        }
        n !== null && l.stopPropagation();
      } else
        af(
          t,
          a,
          l,
          null,
          e
        );
    }
  }
  function Sf(t) {
    return t = ic(t), Tf(t);
  }
  var Ri = null;
  function Tf(t) {
    if (Ri = null, t = We(t), t !== null) {
      var a = j(t);
      if (a === null) t = null;
      else {
        var e = a.tag;
        if (e === 13) {
          if (t = q(a), t !== null) return t;
          t = null;
        } else if (e === 31) {
          if (t = P(a), t !== null) return t;
          t = null;
        } else if (e === 3) {
          if (a.stateNode.current.memoizedState.isDehydrated)
            return a.tag === 3 ? a.stateNode.containerInfo : null;
          t = null;
        } else a !== t && (t = null);
      }
    }
    return Ri = t, null;
  }
  function Ig(t) {
    switch (t) {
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
        switch (Hm()) {
          case Hf:
            return 2;
          case qf:
            return 8;
          case mu:
          case qm:
            return 32;
          case Bf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ef = !1, Ve = null, Le = null, Ke = null, uu = /* @__PURE__ */ new Map(), iu = /* @__PURE__ */ new Map(), Je = [], Eh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Pg(t, a) {
    switch (t) {
      case "focusin":
      case "focusout":
        Ve = null;
        break;
      case "dragenter":
      case "dragleave":
        Le = null;
        break;
      case "mouseover":
      case "mouseout":
        Ke = null;
        break;
      case "pointerover":
      case "pointerout":
        uu.delete(a.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        iu.delete(a.pointerId);
    }
  }
  function cu(t, a, e, l, n, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: a,
      domEventName: e,
      eventSystemFlags: l,
      nativeEvent: u,
      targetContainers: [n]
    }, a !== null && (a = _l(a), a !== null && $g(a)), t) : (t.eventSystemFlags |= l, a = t.targetContainers, n !== null && a.indexOf(n) === -1 && a.push(n), t);
  }
  function _h(t, a, e, l, n) {
    switch (a) {
      case "focusin":
        return Ve = cu(
          Ve,
          t,
          a,
          e,
          l,
          n
        ), !0;
      case "dragenter":
        return Le = cu(
          Le,
          t,
          a,
          e,
          l,
          n
        ), !0;
      case "mouseover":
        return Ke = cu(
          Ke,
          t,
          a,
          e,
          l,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return uu.set(
          u,
          cu(
            uu.get(u) || null,
            t,
            a,
            e,
            l,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, iu.set(
          u,
          cu(
            iu.get(u) || null,
            t,
            a,
            e,
            l,
            n
          )
        ), !0;
    }
    return !1;
  }
  function tm(t) {
    var a = We(t.target);
    if (a !== null) {
      var e = j(a);
      if (e !== null) {
        if (a = e.tag, a === 13) {
          if (a = q(e), a !== null) {
            t.blockedOn = a, Lf(t.priority, function() {
              Wg(e);
            });
            return;
          }
        } else if (a === 31) {
          if (a = P(e), a !== null) {
            t.blockedOn = a, Lf(t.priority, function() {
              Wg(e);
            });
            return;
          }
        } else if (a === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Hi(t) {
    if (t.blockedOn !== null) return !1;
    for (var a = t.targetContainers; 0 < a.length; ) {
      var e = Sf(t.nativeEvent);
      if (e === null) {
        e = t.nativeEvent;
        var l = new e.constructor(
          e.type,
          e
        );
        uc = l, e.target.dispatchEvent(l), uc = null;
      } else
        return a = _l(e), a !== null && $g(a), t.blockedOn = e, !1;
      a.shift();
    }
    return !0;
  }
  function am(t, a, e) {
    Hi(t) && e.delete(a);
  }
  function Nh() {
    Ef = !1, Ve !== null && Hi(Ve) && (Ve = null), Le !== null && Hi(Le) && (Le = null), Ke !== null && Hi(Ke) && (Ke = null), uu.forEach(am), iu.forEach(am);
  }
  function qi(t, a) {
    t.blockedOn === a && (t.blockedOn = null, Ef || (Ef = !0, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      Nh
    )));
  }
  var Bi = null;
  function em(t) {
    Bi !== t && (Bi = t, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      function() {
        Bi === t && (Bi = null);
        for (var a = 0; a < t.length; a += 3) {
          var e = t[a], l = t[a + 1], n = t[a + 2];
          if (typeof l != "function") {
            if (Tf(l || e) === null)
              continue;
            break;
          }
          var u = _l(e);
          u !== null && (t.splice(a, 3), a -= 3, nr(
            u,
            {
              pending: !0,
              data: n,
              method: e.method,
              action: l
            },
            l,
            n
          ));
        }
      }
    ));
  }
  function gn(t) {
    function a(f) {
      return qi(f, t);
    }
    Ve !== null && qi(Ve, t), Le !== null && qi(Le, t), Ke !== null && qi(Ke, t), uu.forEach(a), iu.forEach(a);
    for (var e = 0; e < Je.length; e++) {
      var l = Je[e];
      l.blockedOn === t && (l.blockedOn = null);
    }
    for (; 0 < Je.length && (e = Je[0], e.blockedOn === null); )
      tm(e), e.blockedOn === null && Je.shift();
    if (e = (t.ownerDocument || t).$$reactFormReplay, e != null)
      for (l = 0; l < e.length; l += 3) {
        var n = e[l], u = e[l + 1], i = n[ia] || null;
        if (typeof u == "function")
          i || em(e);
        else if (i) {
          var c = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[ia] || null)
              c = i.formAction;
            else if (Tf(n) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? e[l + 1] = c : (e.splice(l, 3), l -= 3), em(e);
        }
      }
  }
  function lm() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(i) {
            return n = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function a() {
      n !== null && (n(), n = null), l || setTimeout(e, 20);
    }
    function e() {
      if (!l && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var l = !1, n = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", a), navigation.addEventListener("navigateerror", a), setTimeout(e, 100), function() {
        l = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", a), navigation.removeEventListener("navigateerror", a), n !== null && (n(), n = null);
      };
    }
  }
  function _f(t) {
    this._internalRoot = t;
  }
  Yi.prototype.render = _f.prototype.render = function(t) {
    var a = this._internalRoot;
    if (a === null) throw Error(d(409));
    var e = a.current, l = Ea();
    kg(e, l, t, a, null, null);
  }, Yi.prototype.unmount = _f.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var a = t.containerInfo;
      kg(t.current, 2, null, t, null, null), Ti(), a[El] = null;
    }
  };
  function Yi(t) {
    this._internalRoot = t;
  }
  Yi.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var a = Vf();
      t = { blockedOn: null, target: t, priority: a };
      for (var e = 0; e < Je.length && a !== 0 && a < Je[e].priority; e++) ;
      Je.splice(e, 0, t), e === 0 && tm(t);
    }
  };
  var nm = N.version;
  if (nm !== "19.3.0")
    throw Error(
      d(
        527,
        nm,
        "19.3.0"
      )
    );
  Z.findDOMNode = function(t) {
    var a = t._reactInternals;
    if (a === void 0)
      throw typeof t.render == "function" ? Error(d(188)) : (t = Object.keys(t).join(","), Error(d(268, t)));
    return t = gt(a), t = t !== null ? R(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Oh = {
    bundleType: 0,
    version: "19.3.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: H,
    reconcilerVersion: "19.3.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Gi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Gi.isDisabled && Gi.supportsFiber)
      try {
        pn = Gi.inject(
          Oh
        ), ha = Gi;
      } catch {
      }
  }
  return fu.createRoot = function(t, a) {
    if (!D(t)) throw Error(d(299));
    var e = !1, l = "", n = Js, u = ks, i = Fs;
    return a != null && (a.unstable_strictMode === !0 && (e = !0), a.identifierPrefix !== void 0 && (l = a.identifierPrefix), a.onUncaughtError !== void 0 && (n = a.onUncaughtError), a.onCaughtError !== void 0 && (u = a.onCaughtError), a.onRecoverableError !== void 0 && (i = a.onRecoverableError)), a = Kg(
      t,
      1,
      !1,
      null,
      null,
      e,
      l,
      null,
      n,
      u,
      i,
      lm
    ), t[El] = a.current, tf(t), new _f(a);
  }, fu.hydrateRoot = function(t, a, e) {
    if (!D(t)) throw Error(d(299));
    var l = !1, n = "", u = Js, i = ks, c = Fs, f = null;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (u = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError), e.formState !== void 0 && (f = e.formState)), a = Kg(
      t,
      1,
      !0,
      a,
      e ?? null,
      l,
      n,
      f,
      u,
      i,
      c,
      lm
    ), a.context = Jg(null), e = a.current, l = Ea(), l = Pi(l), n = Ce(l), n.callback = null, De(e, n, l), e = l, a.current.lanes = e, vn(a, e), ee(a), t[El] = a.current, tf(t), new Yi(a);
  }, fu.version = "19.3.0", fu;
}
var mm;
function Bh() {
  if (mm) return Af.exports;
  mm = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (N) {
        console.error(N);
      }
  }
  return o(), Af.exports = qh(), Af.exports;
}
var Yh = Bh();
const Gh = ":root{--ragbaz-ink: var(--ink, #172b31);--ragbaz-muted: var(--muted, #53656d);--ragbaz-surface: var(--surface, #fff);--ragbaz-inset: var(--bg, #f1f4f5);--ragbaz-edge: var(--line, #bac6cc);--ragbaz-focus: var(--accent, #174f98);--ragbaz-neutral-ink: #52616c;--ragbaz-neutral-bg: #f1f4f5;--ragbaz-active-ink: #174f98;--ragbaz-active-bg: #eaf3ff;--ragbaz-warning-ink: #785100;--ragbaz-warning-bg: #fff6d7;--ragbaz-danger-ink: #8f2544;--ragbaz-danger-bg: #fff0f3;--ragbaz-success-ink: #245b32;--ragbaz-success-bg: #eef9ef;--ragbaz-merged-ink: #67369d;--ragbaz-merged-bg: #f5eefa}@media(prefers-color-scheme:dark){:root{--ragbaz-neutral-ink: #d0dae0;--ragbaz-neutral-bg: #27323a;--ragbaz-active-ink: #b4d3ff;--ragbaz-active-bg: #1c3354;--ragbaz-warning-ink: #ffe29b;--ragbaz-warning-bg: #483911;--ragbaz-danger-ink: #ffb8c8;--ragbaz-danger-bg: #4e2130;--ragbaz-success-ink: #b3e6bc;--ragbaz-success-bg: #203c29;--ragbaz-merged-ink: #ddc4ff;--ragbaz-merged-bg: #39254f}}.ragbaz-icon{width:1.125rem;height:1.125rem;flex-shrink:0;vertical-align:middle}.ragbaz-status-pill{display:inline-flex;align-items:center;gap:.3rem;width:fit-content;max-width:100%;padding:.15rem .5rem;border:1px solid currentColor;border-radius:999px;font:650 .8125rem/1.5 system-ui,sans-serif;vertical-align:middle;overflow-wrap:anywhere;color:var(--ragbaz-neutral-ink);background:var(--ragbaz-neutral-bg)}.ragbaz-status-pill .ragbaz-icon{width:.875rem;height:.875rem}.ragbaz-status-pill[data-tone=active]{color:var(--ragbaz-active-ink);background:var(--ragbaz-active-bg)}.ragbaz-status-pill[data-tone=warning]{color:var(--ragbaz-warning-ink);background:var(--ragbaz-warning-bg)}.ragbaz-status-pill[data-tone=danger],.ragbaz-status-pill[data-tone=closed]{color:var(--ragbaz-danger-ink);background:var(--ragbaz-danger-bg)}.ragbaz-status-pill[data-tone=success]{color:var(--ragbaz-success-ink);background:var(--ragbaz-success-bg)}.ragbaz-status-pill[data-tone=merged]{color:var(--ragbaz-merged-ink);background:var(--ragbaz-merged-bg)}.ragbaz-action-unavailable{color:var(--ragbaz-muted);font-size:.875rem}.ragbaz-reference-links{margin-top:.625rem;border-top:1px dashed var(--ragbaz-edge);padding-top:.5rem}.ragbaz-reference-links ul{list-style:none;padding:0;margin:0;display:grid;gap:.375rem}.ragbaz-reference-link{display:flex;align-items:center;gap:.625rem;width:100%;min-height:44px;padding:.5625rem .6875rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;text-decoration:none;background:var(--ragbaz-surface);color:var(--ragbaz-focus);overflow-wrap:anywhere}.ragbaz-reference-link:hover{background:var(--ragbaz-inset);border-color:var(--ragbaz-focus)}.ragbaz-reference-link>.ragbaz-icon:last-child{margin-left:auto;width:.875rem;height:.875rem}.ragbaz-reference-copy{display:grid;gap:.2rem;min-width:0}.ragbaz-reference-kind{font-size:.75rem;color:var(--ragbaz-muted)}.ragbaz-reference-title{color:var(--ragbaz-ink);font-size:.875rem;font-weight:650}.ragbaz-reference-state{display:flex;flex-wrap:wrap;align-items:center;gap:.375rem;margin:.3125rem 0 .625rem;color:var(--ragbaz-muted);font-size:.75rem}.ragbaz-actor{display:inline-flex;flex-wrap:wrap;align-items:center;gap:.5rem;overflow-wrap:anywhere}.ragbaz-avatar{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;width:1.875rem;height:1.875rem;border-radius:50%;border:1px solid var(--ragbaz-edge);background:var(--ragbaz-inset);color:var(--ragbaz-ink)}.ragbaz-actor-kind{padding:.125rem .375rem;border:1px solid var(--ragbaz-edge);border-radius:.25rem;font-size:.75rem;text-transform:uppercase;color:var(--ragbaz-muted)}.ragbaz-inspector{width:min(760px,92vw);max-height:88dvh;overflow:auto;border:1px solid var(--ragbaz-edge);border-radius:1rem;padding:1.5rem;color:var(--ragbaz-ink);background:var(--ragbaz-surface)}.ragbaz-inspector::backdrop{background:#10232f99}.ragbaz-inspector-header{display:flex;flex-wrap:wrap;gap:1rem;align-items:start;justify-content:space-between;margin-bottom:1.25rem}.ragbaz-inspector-header h2{font-size:1.375rem;margin:0}.ragbaz-inspector-header button{min-height:44px}.ragbaz-inspector :focus-visible,.ragbaz-reference-link:focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:3px}.ragbaz-keyboard-legend dl{display:grid;grid-template-columns:minmax(0,auto) minmax(0,1fr);gap:.75rem 1rem;font-size:.875rem}.ragbaz-keyboard-legend dd{margin:0}.ragbaz-keyboard-legend kbd{display:inline-block;margin:.125rem .25rem .125rem 0;padding:.125rem .375rem;border:1px solid var(--ragbaz-edge);border-bottom-width:2px;border-radius:.25rem;font-size:.8125rem}.ragbaz-evidence-summary{display:inline-flex;flex-wrap:wrap;align-items:center;gap:.5rem}.ragbaz-evidence-summary meter{width:5rem;max-width:100%}.ragbaz-navigation-feedback{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem;padding:.5rem .75rem;border:2px solid var(--ragbaz-warning-ink);background:var(--ragbaz-warning-bg);color:var(--ragbaz-warning-ink)}.ragbaz-terminal-command{max-width:100%;color:var(--ragbaz-ink)}.ragbaz-terminal-command-inline{display:inline-flex;align-items:center;gap:.35rem;padding:.1rem .25rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-inset);vertical-align:middle}.ragbaz-terminal-command-block{display:grid;gap:.35rem;padding:.5rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-inset)}.ragbaz-command-description{margin:0;font-size:.875rem;color:var(--ragbaz-muted)}.ragbaz-command-line{display:flex;align-items:center;gap:.5rem;min-width:0}.ragbaz-command-line pre{flex:1;min-width:0;margin:0;overflow-x:auto;white-space:pre-wrap}.ragbaz-command-text{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.875em;overflow-wrap:anywhere}.ragbaz-command-glyph{width:.875rem;height:.875rem;color:var(--ragbaz-muted)}.ragbaz-copy-control{display:inline-flex;align-items:center;gap:.35rem;min-width:0}.ragbaz-copy-button{display:inline-grid;place-items:center;flex-shrink:0;width:44px;height:44px;padding:0;border:1px solid var(--ragbaz-edge);border-radius:.4rem;background:var(--ragbaz-surface);color:var(--ragbaz-muted)}.ragbaz-copy-button:hover{color:var(--ragbaz-focus);border-color:var(--ragbaz-focus)}.ragbaz-copy-button:focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:2px}.ragbaz-copy-status{font-size:.75rem;color:var(--ragbaz-muted);overflow-wrap:anywhere}.ragbaz-appbar{--ragbaz-appbar-height: 68px;--ragbaz-appbar-panel-width: 20rem;--ragbaz-appbar-z: 40;position:sticky;top:0;z-index:var(--ragbaz-appbar-z);display:flex;align-items:center;gap:1rem;height:var(--ragbaz-appbar-height);min-height:62px;max-height:74px;padding-inline:clamp(.75rem,2.5vw,2rem);border-bottom:1px solid var(--ragbaz-edge);background:var(--ragbaz-surface);color:var(--ragbaz-ink);transition:transform .16s ease}.ragbaz-appbar--hidden{transform:translateY(-110%)}.ragbaz-appbar__hotzone{position:fixed;inset:0 0 auto;height:14px;z-index:calc(var(--ragbaz-appbar-z) + 1)}.ragbaz-appbar__brand{display:flex;align-items:center;gap:.6rem;min-width:0}.ragbaz-appbar__actions{display:flex;align-items:center;gap:.5rem;margin-inline-start:auto}.ragbaz-appbar__menu,.ragbaz-popover{position:relative}.ragbaz-appbar__button{display:inline-grid;place-items:center;width:44px;height:44px;padding:0;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-surface);color:var(--ragbaz-ink);cursor:pointer}.ragbaz-appbar__button:hover{border-color:var(--ragbaz-focus);color:var(--ragbaz-focus)}.ragbaz-appbar__button:focus-visible,.ragbaz-appbar__panel :focus-visible,.ragbaz-popover-panel :focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:2px}.ragbaz-appbar__button .ragbaz-icon{width:1.35rem;height:1.35rem}.ragbaz-appbar__panel,.ragbaz-popover-panel{position:absolute;top:calc(100% + .4rem);right:0;width:var(--ragbaz-popover-width, var(--ragbaz-appbar-panel-width, 20rem));max-width:calc(100vw - 1.5rem);max-height:calc(100dvh - var(--ragbaz-appbar-height, 68px) - 1rem);overflow:auto;padding:.75rem;border:1px solid var(--ragbaz-edge);border-radius:.75rem;background:var(--ragbaz-surface);color:var(--ragbaz-ink);box-shadow:0 12px 32px #10232f24}.ragbaz-popover-panel[data-align=start]{right:auto;left:0}.ragbaz-appbar__panel[hidden],.ragbaz-popover-panel[hidden]{display:none}.ragbaz-appbar__panel :is(button,a,select,input),.ragbaz-popover-panel :is(button,a,select,input){min-height:44px}.ragbaz-appbar__panel :is(button,a),.ragbaz-popover-panel :is(button,a){display:flex;align-items:center;gap:.5rem;width:100%;padding:.55rem .65rem;border:0;border-radius:.4rem;background:transparent;color:inherit;text-align:start;text-decoration:none}.ragbaz-appbar__panel :is(button,a):hover,.ragbaz-popover-panel :is(button,a):hover{background:var(--ragbaz-inset)}.ragbaz-appbar__panel ul,.ragbaz-popover-panel ul{list-style:none;margin:0;padding:0;display:grid;gap:.25rem}.ragbaz-appbar__avatar{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--ragbaz-inset);border:1px solid var(--ragbaz-edge);font:700 .75rem/1 system-ui,sans-serif;letter-spacing:.02em}.ragbaz-appbar__avatar .ragbaz-icon{width:1.1rem;height:1.1rem}.ragbaz-appbar__identity{display:grid;gap:.15rem;padding:.5rem .65rem .75rem;margin-bottom:.5rem;border-bottom:1px solid var(--ragbaz-edge)}.ragbaz-appbar__identity span,.ragbaz-appbar__identity small{color:var(--ragbaz-muted);font-size:.75rem;overflow-wrap:anywhere}@media(max-width:600px){.ragbaz-appbar{padding-inline:.75rem}.ragbaz-appbar__panel{width:min(20rem,calc(100vw - 1.5rem))}}@media(prefers-reduced-motion:reduce){.ragbaz-appbar{transition:none}}@media print{.ragbaz-appbar,.ragbaz-appbar__hotzone{display:none}}@media(forced-colors:active){.ragbaz-status-pill,.ragbaz-reference-link,.ragbaz-avatar,.ragbaz-terminal-command-inline,.ragbaz-terminal-command-block,.ragbaz-copy-button,.ragbaz-appbar,.ragbaz-appbar__button,.ragbaz-appbar__panel,.ragbaz-appbar__avatar{color:CanvasText;background:Canvas;border-color:CanvasText}.ragbaz-navigation-feedback{color:CanvasText;background:Canvas;border-color:Highlight}.ragbaz-copy-button:focus-visible{outline-color:Highlight}}@media(max-width:400px){.ragbaz-keyboard-legend dl{grid-template-columns:minmax(0,1fr);gap:.25rem}.ragbaz-keyboard-legend dd{margin-bottom:.75rem}}.ragbaz-tabs{display:flex;flex-wrap:wrap;gap:.35rem;align-items:center}.ragbaz-tab{display:inline-flex;align-items:center;gap:.35rem;min-height:44px;padding:.5rem .75rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-surface);color:var(--ragbaz-muted);font:inherit;cursor:pointer}.ragbaz-tab:hover{color:var(--ragbaz-focus);border-color:var(--ragbaz-focus)}.ragbaz-tab[aria-selected=true]{color:var(--ragbaz-active-ink);background:var(--ragbaz-active-bg);border-color:currentColor;font-weight:650}.ragbaz-tab:focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:2px}.ragbaz-state-notice{display:block;padding:.6rem .75rem;border-left:3px solid var(--ragbaz-neutral-ink);border-radius:0 .4rem .4rem 0;background:var(--ragbaz-neutral-bg);color:var(--ragbaz-neutral-ink);font:inherit;overflow-wrap:anywhere}.ragbaz-state-notice+.ragbaz-state-notice{margin-top:.5rem}.ragbaz-state-notice-title{display:block;font-weight:700}.ragbaz-state-notice--active{border-color:var(--ragbaz-active-ink);background:var(--ragbaz-active-bg);color:var(--ragbaz-active-ink)}.ragbaz-state-notice--warning{border-color:var(--ragbaz-warning-ink);background:var(--ragbaz-warning-bg);color:var(--ragbaz-warning-ink)}.ragbaz-state-notice--danger{border-color:var(--ragbaz-danger-ink);background:var(--ragbaz-danger-bg);color:var(--ragbaz-danger-ink)}.ragbaz-state-notice--success{border-color:var(--ragbaz-success-ink);background:var(--ragbaz-success-bg);color:var(--ragbaz-success-ink)}@media(forced-colors:active){.ragbaz-tab,.ragbaz-state-notice{color:CanvasText;background:Canvas;border-color:CanvasText}.ragbaz-tab[aria-selected=true]{border-color:Highlight}.ragbaz-tab:focus-visible{outline-color:Highlight}}", Qh = ":root{--bg: #f6f5f1;--surface: #ffffff;--ink: #1b1b1f;--muted: #5b5b66;--line: #dcdad2;--accent: #28634d;--priority-p0: #2f5d22;--priority-p1: #7a5600;--priority-p2: #1b3d55;--priority-p3: #5c5c5c;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:var(--ink);background:var(--bg)}@media(prefers-color-scheme:dark){:root{--bg: #111114;--surface: #1b1b20;--ink: #ecebe6;--muted: #a3a3ad;--line: #2e2e36;--accent: #a6d9bb;--priority-p0: #8fbc6a;--priority-p1: #d9b44a;--priority-p2: #8fb8d4;--priority-p3: #a39a8b}}*{box-sizing:border-box}body{margin:0}a{color:var(--accent)}.dashboard-navigation{display:flex;flex-wrap:wrap;gap:1.25rem;padding:.75rem 0}.dash{max-width:1180px;margin:0 auto;padding:32px 24px 64px}.appbar-brand{display:flex;flex-direction:column;gap:2px;color:var(--ink);text-decoration:none;min-width:0}.appbar-brand strong{font-size:1.05rem;letter-spacing:-.02em;line-height:1.1;white-space:nowrap}.appbar-brand .eyebrow{font-size:10px}.ragbaz-appbar__panel .account{display:grid;gap:.45rem;align-items:stretch;font-size:.85rem}.ragbaz-appbar__panel .account .email{font-weight:650;overflow-wrap:anywhere}.ragbaz-appbar__panel .account :is(button,select){width:100%;border:1px solid var(--line);border-radius:.4rem;background:var(--surface);color:var(--ink);padding:.45rem .55rem;font:inherit}.ragbaz-appbar__panel .account .time-zone{display:grid;gap:.25rem}.ragbaz-appbar__panel .account .status{font-size:.78rem;color:var(--muted)}.ragbaz-appbar__panel mcp-access,.ragbaz-appbar__panel [data-mcp]{display:block}.eyebrow{margin:0;font:600 12px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.12em;color:var(--muted)}h1{margin:4px 0 8px;font-size:40px;line-height:1.1}.lede{margin:0 0 40px;max-width:60ch;color:var(--muted);line-height:1.5}h2{font-size:18px;margin:0 0 16px}.cards{list-style:none;margin:0;padding:0;display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}.card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px}.card h3{margin:0 0 8px;font-size:18px}.card p{margin:0 0 12px;color:var(--muted);line-height:1.5}.dash-header{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;margin-bottom:32px}.muted{color:var(--muted)}.mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px}.hint{color:var(--muted);font-size:14px;margin:8px 0 0}.frog-filters{display:flex;align-items:end;flex-wrap:wrap;gap:12px;margin:12px 0}.frog-filters>label,.frog-filters>div{flex:1 1 180px;min-width:0}.frog-filters select{margin-top:6px}.frog-filters .frog-completed{display:flex;align-items:center;gap:8px;padding-bottom:10px}.frog-completed input{width:auto}.frog-lanes{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;margin-top:16px}.frog-lane{min-width:0;border:1px solid var(--line);border-radius:8px;padding:12px}.frog-lane h5{margin:0 0 12px;font-size:14px}.frog-task{border-top:1px solid var(--line);padding:12px 0;overflow-wrap:anywhere}.frog-task summary{cursor:pointer;line-height:1.6}.frog-task p{font-size:13px;line-height:1.5}@media(max-width:1450px){.frog-lanes{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:1000px){.frog-lanes{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.frog-lanes{grid-template-columns:minmax(0,1fr)}}.panel{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px;margin:0 0 24px}.panel h2,.panel h3{margin-top:0}label{display:block;font-size:14px;font-weight:600;margin:12px 0 6px}input,select,textarea{font:inherit;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:9px 11px;width:100%}input:focus-visible,select:focus-visible,textarea:focus-visible,button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}button{font:inherit;font-size:15px;cursor:pointer;border-radius:8px;padding:9px 14px;border:1px solid var(--line);background:var(--surface);color:var(--ink)}button.primary{background:var(--accent);border-color:var(--accent);color:var(--bg);font-weight:600}button.link{border:0;background:none;color:var(--accent);padding:8px 0}button:disabled{opacity:.6;cursor:default}.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.row input{flex:1 1 200px;width:auto}.row select{width:auto}.signin{max-width:460px}.signin form button.primary{margin-top:12px;width:100%}.status{font-size:14px;margin:8px 0 0;min-height:1em}.status.error{color:#c0392b}.status.sent{color:#2e7d32}@media(prefers-color-scheme:dark){.status.error{color:#ff8a80}.status.sent{color:#9ccc65}}.account{display:flex;gap:12px;align-items:center;flex-wrap:wrap;font-size:15px}.account .email{font-weight:600;word-break:break-all}.account .time-zone{display:inline-flex;gap:6px;align-items:center}.account .time-zone select{max-width:14rem;font:inherit}.card-head{display:flex;justify-content:space-between;align-items:center;gap:8px}.badge{font-size:12px;font-weight:600;letter-spacing:.04em;padding:2px 8px;border-radius:999px;background:var(--accent);color:var(--bg)}.instances{list-style:none;padding:0;margin:0 0 12px;display:grid;gap:8px}button.instance{width:100%;text-align:left;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}.requests .done{color:var(--muted);font-size:14px;margin:0 0 8px}.request-form textarea{margin-bottom:8px}.add-instance{margin-top:8px}.instance-view .back{margin-bottom:8px}.instance-head h2{margin:4px 0;font-size:32px}.instance-head .mono{margin:0 0 12px}.members{width:100%;border-collapse:collapse;margin-bottom:8px}.members td{padding:8px 0;border-bottom:1px solid var(--line);vertical-align:top;word-break:break-all}.members td:last-child{text-align:right}.role{display:inline-flex;align-items:center;gap:2px;margin:0 0 4px 6px;padding:2px 4px 2px 8px;border:1px solid var(--line);border-radius:999px;font-size:13px}.role .x{border:0;background:none;padding:0 4px;font-size:15px;line-height:1;color:var(--muted)}.activity{list-style:none;padding:0;margin:0}.activity li{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:8px 0;border-bottom:1px solid var(--line);font-size:14px}.activity time{color:var(--muted);white-space:nowrap}.tabs{display:flex;gap:4px;flex-wrap:wrap;margin:4px 0 12px}.tab{padding:6px 12px;font-size:14px}.tab.active{border-color:var(--accent);color:var(--accent);font-weight:600}.facts{display:grid;grid-template-columns:max-content 1fr;gap:6px 16px;margin:0}.facts dt{color:var(--muted)}.facts dd{margin:0}.live-list,.requests-list{list-style:none;padding:0;margin:0}.live-list li{display:flex;flex-direction:column;gap:2px;padding:8px 0;border-bottom:1px solid var(--line);font-size:14px}.requests-list .request{padding:12px 0;border-bottom:1px solid var(--line)}.requests-list .request.handled{opacity:.7}.quote{margin:6px 0;padding-left:10px;border-left:3px solid var(--line);color:var(--muted);white-space:pre-wrap}.requests-list .row{margin-top:8px}body{line-height:1.55}.form-fields{border:0;margin:0;padding:0;min-width:0}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}button,input,select{min-height:44px}a:focus-visible,[tabindex]:focus-visible{outline:2px solid var(--accent);outline-offset:4px}.skip-link{position:absolute;top:-100px;left:24px;z-index:5;background:var(--surface);padding:12px}.skip-link:focus{top:8px}.dash-header{padding-bottom:24px;border-bottom:1px solid var(--line);align-items:center}.dash-header h1{font-size:28px;letter-spacing:-.04em}.dash-header .eyebrow span{font-size:22px;color:var(--accent);vertical-align:middle}.overview-intro{margin:40px 0 32px;max-width:680px}.overview-intro h2{font-size:clamp(26px,4vw,40px);line-height:1.15;letter-spacing:-.035em;margin:12px 0}.cards{margin-bottom:32px;align-items:start}.card{border-top:3px solid var(--accent);padding:24px}.instance-head{margin:16px 0 28px;max-width:850px}.instance-head h2{font-size:42px;letter-spacing:-.04em}.workspace{padding:28px}.workspace>.card-head{align-items:flex-start;gap:20px}.workspace h3{font-size:23px;letter-spacing:-.025em;margin:8px 0 24px}.workspace .tabs{gap:20px;border-bottom:1px solid var(--line);margin-bottom:24px;flex-wrap:nowrap}.workspace .tab{border:0;border-radius:0;border-bottom:3px solid transparent;background:transparent;padding:10px 4px}.workspace .tab.active{border-bottom-color:var(--accent)}.work-toolbar{display:grid;grid-template-columns:minmax(0,1fr) 180px;gap:16px}.work-toolbar label{margin-top:0}.empty-state{padding:40px 20px;background:var(--bg);border:1px dashed var(--line);border-radius:8px;color:var(--muted);text-align:center}.change-sets{list-style:none;padding:0;margin:20px 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.change-card,.suite-card{border:1px solid var(--line);border-radius:8px;padding:20px;min-width:0;overflow-wrap:anywhere}.change-card h4{font-size:18px;margin:16px 0}.change-card .mono{color:var(--muted)}.state-label{display:inline-block;border:1px solid var(--line);border-radius:5px;padding:3px 8px;font-size:12px;color:var(--muted)}.change-facts{display:flex;gap:28px;flex-wrap:wrap;margin:0;font-size:14px}.change-facts dt{color:var(--muted);font-size:12px}.change-facts dd{margin:3px 0 0}.attention-reason{margin:18px 0 0;border-top:1px solid var(--line);padding-top:12px;font-size:13px}.stale-notice{border-left:3px solid #a87925;padding:12px 16px;background:var(--bg);font-size:14px}.observation{margin-top:20px}.agenda-entry{border:1px solid var(--line);padding:16px;margin:16px 0;border-radius:8px;display:flex;justify-content:space-between;gap:16px;align-items:center}.agenda-entry h4{margin:0}.agenda-overview{padding:0;list-style:none}.agenda-overview>li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr) minmax(0,1.5fr);gap:16px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line)}.daily-agenda{overflow-wrap:anywhere}.agenda-reading{display:grid;grid-template-columns:minmax(0,1fr) minmax(180px,.4fr);gap:28px}.agenda-roadmap>h4{font-size:21px}.agenda-task,.agenda-concept{padding:12px 0;border-bottom:1px solid var(--line)}.agenda-task summary,.agenda-concept summary{cursor:pointer}.agenda-priority{font-weight:600}.agenda-priority.p0{color:var(--priority-p0)}.agenda-priority.p1{color:var(--priority-p1)}.agenda-priority.p2{color:var(--priority-p2)}.agenda-priority.p3{color:var(--priority-p3)}.agenda-task summary:focus-visible,.agenda-concept summary:focus-visible{outline:2px solid var(--accent);outline-offset:3px}.agenda-task h5,.agenda-reading h5{margin:16px 0 8px;font-size:14px}.agenda-scope{white-space:pre-wrap}.agenda-concept{font-size:14px}.agenda-concept summary{position:relative;color:var(--accent);text-decoration:underline dotted}.agenda-tooltip{position:absolute;bottom:calc(100% + 8px);right:0;max-width:80vw;width:260px;background:var(--ink);color:var(--surface);padding:12px;border-radius:6px;opacity:0;visibility:hidden;pointer-events:none;z-index:2;transition:opacity .18s,visibility .18s}.agenda-concept summary:hover .agenda-tooltip,.agenda-concept summary:focus-visible .agenda-tooltip{opacity:1;visibility:visible}@media(max-width:700px){.agenda-entry{align-items:flex-start;flex-direction:column}.agenda-overview>li,.agenda-reading{grid-template-columns:minmax(0,1fr);gap:8px}.agenda-tooltip{left:0;right:auto}}@media(prefers-reduced-motion:reduce){.agenda-tooltip{transition:none}}.suite-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:20px 0}.suite-card h4{margin:0;font-size:17px}.suite-card p{font-size:14px;color:var(--muted);margin:8px 0 16px}.live-list li{padding:18px 0;gap:8px}@media(max-width:600px){.dash{padding:20px 16px 40px}.workspace,.panel,.card{padding:18px}.workspace h3{font-size:20px}.change-sets,.suite-grid{grid-template-columns:1fr}.work-toolbar{grid-template-columns:1fr;gap:8px}.facts{grid-template-columns:1fr;gap:4px}.facts dd{margin-bottom:12px}.workspace>.card-head{flex-wrap:wrap;gap:0}.workspace .tabs{margin-top:16px;flex-wrap:wrap;gap:12px}.role .x{min-width:44px}.mono{overflow-wrap:anywhere}}.credential{border-left:3px solid var(--accent);padding:12px 16px;background:var(--bg);margin-top:12px}.credential textarea{width:100%;box-sizing:border-box;resize:vertical}.holds .hold{display:block;padding:12px 0;border-bottom:1px solid var(--line)}.hold .card-head{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:baseline}.hold-arguments{list-style:none;margin:6px 0;padding:6px 10px;border-left:3px solid var(--line);font-size:13px;overflow-wrap:anywhere}.risk-high,.risk-critical{color:#b3261e;border-color:currentColor}.decision-actions{margin-top:8px}.decision-form{display:flex;flex-direction:column;gap:8px;margin-top:8px;max-width:40rem}.decision-form label{display:flex;flex-direction:column;gap:4px;font-size:14px}.decision-form textarea{font:inherit}button.danger{background:#b3261e;border-color:#b3261e;color:#fff}.decision-applied{color:#2e7d32}.decision-failed,.decision-expired{color:#b3261e}.review-control{margin-top:8px}.decisions-log{margin-top:16px}.decisions-log summary{cursor:pointer;font-weight:600}.hypo{display:grid;gap:1.5rem}.hypo-header{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:1rem}.hypo-header h1{margin:0;font-size:32px}.hypo-sub{color:var(--muted);margin:.25rem 0 0}.hypo-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1rem}.hypo-card{border:1px solid var(--line);border-radius:.5rem;padding:1rem;display:grid;gap:.5rem;background:var(--surface)}.hypo-card-head{display:flex;justify-content:space-between;gap:.5rem;flex-wrap:wrap}.hypo-card-title{font-weight:600}.hypo-card-meta{color:var(--muted);font-size:.875rem;display:flex;flex-wrap:wrap;gap:.75rem}.hypo-card-actions{display:flex;gap:.75rem;flex-wrap:wrap}.hypo-card-actions a,.hypo-card-actions button{font-size:.875rem}.hypo-detail{border:1px solid var(--line);border-radius:.5rem;background:var(--surface);overflow:hidden}.hypo-detail-head{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:.75rem;padding:.75rem 1rem;border-bottom:1px solid var(--line);background:linear-gradient(to bottom,rgba(0,0,0,.01),transparent)}.hypo-detail-head h3{margin:0}.hypo-detail-meta{display:flex;flex-wrap:wrap;gap:.75rem;color:var(--muted);font-size:.875rem}.hypo-tabs{display:flex;gap:.75rem;flex-wrap:wrap;padding:.5rem 1rem 0}.hypo-tab{border:none;background:transparent;padding:.25rem 0;border-bottom:2px solid transparent;font:inherit;cursor:pointer}.hypo-tab[aria-selected=true]{border-color:var(--accent);font-weight:600}.hypo-body{padding:1rem 1.25rem 1.5rem;max-width:80ch}.hypo-body.tufte{font-family:et-book,Palatino,Palatino Linotype,Book Antiqua,Georgia,serif;line-height:1.8}.hypo-body.tufte h1,.hypo-body.tufte h2,.hypo-body.tufte h3{font-weight:400;font-style:italic}.hypo-body.tufte pre{background:var(--bg);padding:.75rem 1rem;overflow-x:auto;border-radius:.25rem}.hypo-body.tufte code{font-family:Iosevka,JetBrains Mono,monospace;font-size:.9em}.hypo-body.tufte table{width:100%;border-collapse:collapse}.hypo-body.tufte th,.hypo-body.tufte td{border:1px solid var(--line);padding:.4rem .6rem}.hypo-json{overflow:auto;white-space:pre}.hypo .syntax-key{color:var(--accent);font-weight:600}.hypo .syntax-string{color:var(--ink)}.hypo .syntax-literal{color:var(--muted);font-style:italic}.hypo-mvh{display:grid;gap:1rem}.hypo-mvh-section h4{margin:.25rem 0 .5rem}.hypo-mvh-section ul{margin:0;padding-left:1.25rem;display:grid;gap:.25rem}.hypo-mvh-section pre{background:var(--bg);padding:.75rem 1rem;overflow-x:auto;border-radius:.25rem}.hypo-empty{color:var(--muted)}@media(max-width:700px){.hypo-body{padding:.75rem}}.update-help{margin-top:.5rem}.update-help summary{cursor:pointer;font-size:.875rem}.update-help p{margin:.5rem 0 0}.time-details{margin-top:.5rem}.time-details summary{cursor:pointer;font-size:.875rem}.time-details p{margin:.5rem 0 0}.frog-activity{margin-top:.75rem}.frog-activity summary{cursor:pointer;font-size:.875rem}.frog-activity-log{width:100%;border-collapse:collapse;font-size:12px;margin-top:.5rem}.frog-activity-log th,.frog-activity-log td{padding:.25rem .4rem;text-align:left;border-bottom:1px solid var(--line)}.frog-activity-log th{color:var(--muted);font-weight:600}.frog-activity-log td button{padding:0;font-size:inherit}.workspace-actions,.keyboard-strip{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem}.keyboard-strip{justify-content:space-between;margin:.35rem 0 .5rem;font-size:.75rem;color:var(--muted)}.keyboard-strip button{display:inline-flex;align-items:center;gap:.35rem;min-height:44px}.ragbaz-appbar__panel .workspace-settings{display:grid;gap:.8rem}.settings-note{margin:0;font-size:.78rem;color:var(--muted)}.settings-field{display:grid;gap:.35rem;font-size:.85rem}.settings-field select{width:100%;min-height:44px;border:1px solid var(--line);border-radius:.4rem;background:var(--surface);color:var(--ink);font:inherit;padding:.4rem}.settings-toggles{display:grid;gap:.6rem}.settings-toggle{display:flex;gap:.55rem;align-items:start;font-size:.82rem}.settings-toggle input{margin-top:.2rem}.settings-toggle span{display:grid;gap:.2rem}.settings-toggle small{color:var(--muted);line-height:1.35}.frog-nav{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;margin:.65rem 0;padding:.4rem .55rem;border:1px solid var(--line);border-radius:.5rem;transition:opacity .16s ease,transform .16s ease}.frog-nav strong{font-size:.8rem;color:var(--muted)}.frog-nav button{min-height:44px}.frog-nav-settings{margin-inline-start:auto;display:inline-flex;align-items:center;gap:.35rem}.frog-nav--hidden{opacity:0;transform:translateY(-120%);pointer-events:none}.frog-settings{max-width:min(30rem,92vw);border:1px solid var(--line);border-radius:.6rem;padding:1rem;color:var(--ink);background:var(--surface)}.frog-settings h5{margin:0 0 .6rem}.frog-settings label{display:flex;gap:.5rem;align-items:center;font-size:.85rem}.frog-settings button{min-height:44px;margin-top:.75rem}.frog-inspector,.change-inspector{border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:.5rem;padding:.85rem 1rem;margin:.75rem 0;background:var(--surface);overflow-wrap:anywhere}.frog-inspector h5,.change-inspector h4{margin:0}.frog-inspector .card-head,.change-inspector .card-head{gap:.75rem}.frog-card-pills{display:flex;flex-wrap:wrap;gap:.3rem;margin:.4rem 0}.frog-task-head,.change-card-actions{display:flex;align-items:center;flex-wrap:wrap;gap:.35rem;margin:.4rem 0}.frog-inspect,.change-inspect{display:inline-flex;align-items:center;gap:.3rem;min-height:44px}.frog-inspect .ragbaz-icon,.change-inspect .ragbaz-icon,.keyboard-strip .ragbaz-icon{width:1rem;height:1rem}.change-card-actions .review-control{margin-top:0}[data-nav-record]:focus-visible{outline:3px solid var(--accent);outline-offset:2px}details>summary{min-height:32px}@media(forced-colors:active){.frog-nav,.frog-inspector,.change-inspector,.frog-settings{color:CanvasText;background:Canvas;border-color:CanvasText}[data-nav-record]:focus-visible{outline-color:Highlight}}@media(prefers-reduced-motion:reduce){.frog-nav{transition:none}}@media print{.frog-nav,.keyboard-strip,.workspace-actions,.frog-inspect,.change-inspect{display:none}}.page{display:grid;gap:24px}.page>.panel{margin:0}.page-head h1{font-size:32px}.page-head p{max-width:70ch;line-height:1.5;margin:0}.page-index{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:12px;font-size:14px}.section-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:12px}.section-head h2{margin:0}a.button{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);text-decoration:none;white-space:nowrap}.chip{display:inline-block;font-size:12px;font-weight:600;padding:2px 10px;border-radius:999px;border:1px solid var(--line);color:var(--muted);white-space:nowrap}.chip-ok{color:var(--accent);border-color:color-mix(in srgb,var(--accent) 45%,transparent);background:color-mix(in srgb,var(--accent) 10%,transparent)}.chip-warn{color:#8a5a00;border-color:#d9b44a;background:color-mix(in srgb,#d9b44a 16%,transparent)}@media(prefers-color-scheme:dark){.chip-warn{color:#e6c46a}}.key-card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px;scroll-margin-top:88px}.key-card-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}.key-card-head h2{margin:0;font-size:20px}.key-summary{color:var(--muted);line-height:1.5;margin:8px 0 16px;max-width:75ch}.key-card>*+*{margin-top:12px}.key-card .row label.grow{flex:1 1 280px;display:grid;gap:4px}.key-card input[readonly]{width:100%;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px}.key-facts{border-collapse:collapse;width:100%;font-size:15px}.key-facts th{text-align:left;font-weight:600;padding:6px 16px 6px 0;vertical-align:top;white-space:nowrap;width:1%}.key-facts td{padding:6px 0;line-height:1.5}.key-list{list-style:none;margin:0;padding:0}.key-list>li{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:space-between;padding:10px 0;border-top:1px solid var(--line)}.key-list>li>div{flex:1 1 260px;line-height:1.5}.scopes{border:1px solid var(--line);border-radius:8px;padding:8px 14px 12px}.scopes legend{font-weight:600;padding:0 4px}.scopes label{display:flex;gap:8px;align-items:center;margin-top:4px}.scopes input,.key-card label>input[type=checkbox]{min-height:auto;width:auto}.once{border:2px solid var(--accent);border-radius:8px;padding:4px 14px}.once pre{overflow-x:auto}details.how>summary{cursor:pointer;color:var(--accent)}details.how ol{line-height:1.6}details.how label{display:block;margin:8px 0}.needs-list{list-style:none;margin:0;padding:0;display:grid;gap:8px}.needs-list>li{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--line);border-radius:8px;padding:12px 16px}.needs-list>li p{margin:4px 0 0}.needs-list>li.needs-urgent{border-left-color:#b3261e}.needs-list>li.needs-warn{border-left-color:#d9b44a}.needs-list>li.needs-info{border-left-color:var(--accent)}.all-clear{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:12px 16px;margin:0}.instance-strip{list-style:none;margin:0;padding:0;display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}.instance-tile{display:grid;gap:6px;justify-items:start;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px;color:var(--ink);text-decoration:none}.instance-tile:hover,.instance-tile:focus-visible{border-color:var(--accent)}.ragbaz-appbar__panel .account-links{list-style:none;margin:0;padding:0;display:grid;gap:.35rem}.ragbaz-appbar__panel .account-links a{display:block;padding:.5rem .55rem;border:1px solid var(--line);border-radius:.4rem;text-decoration:none;color:var(--ink)}.ragbaz-appbar__panel .account-links a[aria-current=page]{border-color:var(--accent);color:var(--accent)}a.button.primary{background:var(--accent);border-color:var(--accent);color:var(--bg);font-weight:600}.instance-chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 0}.instance-about{margin-top:12px}.instance-about p{margin:8px 0}.instance-sections{display:flex;flex-wrap:wrap;gap:4px;border-bottom:1px solid var(--line);margin:0 0 20px}.instance-sections a{padding:10px 14px;text-decoration:none;color:var(--muted);border-bottom:2px solid transparent;margin-bottom:-1px}.instance-sections a[aria-current=page]{color:var(--accent);border-bottom-color:var(--accent);font-weight:600}.section-lede{margin:0 0 16px;max-width:75ch}", Xh = ["blocked", "failed", "denied", "not_ready", "changes_requested"], Zh = ["stale", "unavailable", "degraded", "pending", "waiting", "expired", "unreviewed", "review_required"], Vh = ["passed", "ready", "merged", "done", "released", "approved", "applied"], Lh = ["running", "starting", "active", "in-progress", "in_progress", "review", "evidence", "queued", "sent"];
async function Kh(o, N) {
  var d;
  const E = (d = globalThis.navigator) == null ? void 0 : d.clipboard;
  if (!E || typeof E.writeText != "function") return { ok: !1, reason: "unavailable" };
  try {
    return await E.writeText(o), { ok: !0 };
  } catch {
    return { ok: !1, reason: "denied" };
  }
}
function Am(o) {
  return Xh.includes(o) ? "danger" : Zh.includes(o) ? "warning" : Vh.includes(o) ? "success" : Lh.includes(o) ? "active" : "neutral";
}
function Jh({ current: o, previous: N, threshold: E = 8, grace: d = 60, minScroll: D = 100, pointerInside: j = !1, focusInside: q = !1, menusOpen: P = 0 }) {
  if (!(Math.abs(o - N) < E && o > d))
    return o > N && o > D && !j && !q && P === 0;
}
const kh = {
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
function zl({ name: o, className: N = "" }) {
  return /* @__PURE__ */ r.jsx("svg", { className: `ragbaz-icon ${N}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", focusable: "false", children: kh[o] });
}
function Fh(o) {
  return o === "merged" ? "merge" : o === "draft" || o === "planned" || o === "idea" ? "draft" : ["closed", "failed", "denied", "abandoned", "blocked", "stopped"].includes(o) ? "close" : ["passed", "ready", "approved", "applied", "done", "released", "finished"].includes(o) ? "check" : ["unknown", "unavailable"].includes(o) ? "unknown" : "clock";
}
function Qi({ state: o, label: N, source: E, category: d = "state" }) {
  const D = d === "risk" ? { low: "success", medium: "warning", high: "danger", critical: "danger", unknown: "neutral" }[o] ?? "neutral" : d === "priority" ? { low: "neutral", normal: "neutral", high: "warning", critical: "danger", p0: "danger", p1: "warning", p2: "active", p3: "neutral" }[o] ?? "neutral" : o === "merged" ? "merged" : o === "draft" ? "neutral" : o === "closed" ? "closed" : o === "open" ? "success" : o === "ongoing" ? "active" : Am(o);
  return /* @__PURE__ */ r.jsxs("span", { className: "ragbaz-status-pill", "data-tone": D, "data-state": o, "data-category": d, "aria-label": E ? `${E}: ${N ?? o}` : void 0, children: [
    /* @__PURE__ */ r.jsx(zl, { name: d === "risk" || d === "priority" ? o === "unknown" ? "unknown" : "issue" : Fh(o) }),
    /* @__PURE__ */ r.jsx("span", { children: N ?? o.replaceAll("_", " ") })
  ] });
}
function Df({ open: o, title: N, children: E, onClose: d }) {
  const D = bt.useRef(null), j = bt.useId();
  return bt.useEffect(() => {
    const q = D.current;
    o && q && !q.open && q.showModal(), !o && (q != null && q.open) && q.close();
  }, [o]), /* @__PURE__ */ r.jsxs("dialog", { ref: D, className: "ragbaz-inspector", "aria-labelledby": j, onClose: () => {
    o && d();
  }, children: [
    /* @__PURE__ */ r.jsxs("header", { className: "ragbaz-inspector-header", children: [
      /* @__PURE__ */ r.jsx("h2", { id: j, children: N }),
      /* @__PURE__ */ r.jsx("button", { type: "button", autoFocus: !0, onClick: () => {
        var q;
        return (q = D.current) == null ? void 0 : q.close();
      }, children: "Close" })
    ] }),
    o && E
  ] });
}
function $h({ value: o, label: N, successText: E = "Copied", failureText: d = "Copy unavailable — select manually", className: D = "" }) {
  const [j, q] = bt.useState("idle"), P = bt.useRef(null);
  bt.useEffect(() => () => {
    P.current && clearTimeout(P.current);
  }, []);
  async function it() {
    const gt = await Kh(o);
    P.current && clearTimeout(P.current), q(gt.ok ? "copied" : "failed"), P.current = setTimeout(() => q("idle"), 2200);
  }
  return /* @__PURE__ */ r.jsxs("span", { className: `ragbaz-copy-control ${D}`, children: [
    /* @__PURE__ */ r.jsx("button", { className: "ragbaz-copy-button", type: "button", "aria-label": N, title: N, onClick: () => void it(), children: /* @__PURE__ */ r.jsx(zl, { name: j === "copied" ? "check" : j === "failed" ? "close" : "copy" }) }),
    j === "idle" ? null : /* @__PURE__ */ r.jsx("span", { className: "ragbaz-copy-status", role: "status", "aria-live": "polite", children: j === "copied" ? E : d })
  ] });
}
function pm({ command: o, label: N = "terminal command", description: E, inline: d = !1, className: D = "" }) {
  const j = /* @__PURE__ */ r.jsx($h, { value: o, label: `Copy ${N}` });
  return d ? /* @__PURE__ */ r.jsxs("span", { className: `ragbaz-terminal-command ragbaz-terminal-command-inline ${D}`, role: "group", "aria-label": N, children: [
    /* @__PURE__ */ r.jsx(zl, { name: "terminal", className: "ragbaz-command-glyph" }),
    /* @__PURE__ */ r.jsx("code", { className: "ragbaz-command-text", children: o }),
    j
  ] }) : /* @__PURE__ */ r.jsxs("div", { className: `ragbaz-terminal-command ragbaz-terminal-command-block ${D}`, role: "group", "aria-label": N, children: [
    E ? /* @__PURE__ */ r.jsx("p", { className: "ragbaz-command-description", children: E }) : null,
    /* @__PURE__ */ r.jsxs("div", { className: "ragbaz-command-line", children: [
      /* @__PURE__ */ r.jsx(zl, { name: "terminal", className: "ragbaz-command-glyph" }),
      /* @__PURE__ */ r.jsx("pre", { children: /* @__PURE__ */ r.jsx("code", { className: "ragbaz-command-text", children: o }) }),
      j
    ] })
  ] });
}
bt.createContext(null);
function Wh({ open: o, title: N, onClose: E, mode: d, children: D, inlineClassName: j = "", inlineStyle: q, focusRestoreSelector: P, notFound: it = !1, notFoundContent: gt }) {
  const R = bt.useRef(!1);
  return bt.useEffect(() => {
    if (R.current && !o && P) {
      const x = document.querySelector(P);
      x == null || x.focus();
    }
    R.current = o;
  }, [o, P]), !o || d === "tab" ? null : it ? d === "modal" ? /* @__PURE__ */ r.jsx(Df, { open: !0, title: `${N} (not found)`, onClose: E, children: gt ?? /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Not found in this snapshot." }) }) : /* @__PURE__ */ r.jsx(
    "section",
    {
      className: j,
      "aria-label": `${N} (not found)`,
      tabIndex: -1,
      style: q,
      onKeyDown: (x) => {
        x.key === "Escape" && (x.preventDefault(), E());
      },
      children: gt ?? /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Not found in this snapshot." })
    }
  ) : d === "modal" ? /* @__PURE__ */ r.jsx(Df, { open: o, title: N, onClose: E, children: D }) : /* @__PURE__ */ r.jsx(
    "section",
    {
      className: j,
      "aria-label": N,
      tabIndex: -1,
      style: q,
      onKeyDown: (x) => {
        x.key === "Escape" && (x.preventDefault(), E());
      },
      children: D
    }
  );
}
Om.createElement;
const hm = Om.createElement, Ih = {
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
function vm({ tone: o = "neutral", title: N, children: E, className: d = "", role: D, as: j = "div" }) {
  const q = Ih[o] ?? Am(o), P = q === "danger" ? "alert" : "status";
  return hm(j, {
    className: ["ragbaz-state-notice", `ragbaz-state-notice--${q}`, d].filter(Boolean).join(" "),
    "data-tone": q,
    role: D === null ? void 0 : D ?? P
  }, N == null ? null : hm("strong", { className: "ragbaz-state-notice-title" }, N), E ?? null);
}
function jm(o) {
  const N = new URL(location.href);
  o(N.searchParams), history.replaceState(null, "", N.pathname + N.search + N.hash);
}
function Ph(o, N, E) {
  const d = new URL(location.href);
  return d.searchParams.set("view", o), d.searchParams.set(N, E), d.pathname + d.search + d.hash;
}
function ym(o, N) {
  jm((E) => E.set(o, N));
}
function tv(o) {
  jm((N) => N.delete(o));
}
const ou = "UTC", av = bt.createContext(ou), Mm = () => bt.useContext(av), bm = /* @__PURE__ */ new Map();
function Cm(o, N) {
  let E = bm.get(N);
  E || (E = new Intl.DateTimeFormat("en-US", {
    timeZone: N,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }), bm.set(N, E));
  const d = {};
  for (const D of E.formatToParts(o)) d[D.type] = D.value;
  return d.hour === "24" && (d.hour = "00"), d;
}
const xm = /* @__PURE__ */ new Map();
function zm(o, N, E, d) {
  var q;
  const D = `${N}|${E}|${d}`;
  let j = xm.get(D);
  return j || (j = new Intl.DateTimeFormat(E, { timeZone: N, timeZoneName: d }), xm.set(D, j)), ((q = j.formatToParts(o).find((P) => P.type === "timeZoneName")) == null ? void 0 : q.value) ?? "";
}
function ev(o, N) {
  if (N === ou) return "UTC";
  for (const d of ["en-GB", "en-US"]) {
    const D = zm(o, N, d, "short");
    if (/^[A-Z]{2,5}$/.test(D) && D !== "GMT") return D;
  }
  const E = zm(o, N, "en-US", "shortOffset").replace(/^GMT/, "").replace("−", "-");
  return E ? `UTC${E}` : "UTC";
}
function Zi(o, N) {
  const E = Cm(o, N);
  return `${E.year}-${E.month}-${E.day} ${E.hour}:${E.minute} ${ev(o, N)}`;
}
function lv(o, N) {
  const E = Cm(o, N);
  return `${E.year}-${E.month}-${E.day}`;
}
const Dm = (o) => typeof o == "number" ? new Date(o * 1e3) : new Date(o);
function Fe({ at: o, dateOnly: N = !1 }) {
  const E = Mm(), d = Dm(o);
  if (Number.isNaN(d.getTime())) return /* @__PURE__ */ r.jsx(r.Fragment, { children: String(o) });
  const D = N ? lv(d, E) : Zi(d, E), j = E === ou ? void 0 : Zi(d, ou);
  return /* @__PURE__ */ r.jsx("time", { dateTime: d.toISOString(), title: j, children: D });
}
function bl({ at: o }) {
  const N = Dm(o);
  return Number.isNaN(N.getTime()) ? /* @__PURE__ */ r.jsx(r.Fragment, { children: String(o) }) : /* @__PURE__ */ r.jsx("time", { dateTime: N.toISOString(), children: Zi(N, ou) });
}
function nv({ at: o }) {
  const N = Mm(), E = new Date(o * 1e3), d = Math.max(0, Math.round(Date.now() / 1e3 - o));
  if (d >= 86400) return /* @__PURE__ */ r.jsx(Fe, { at: o });
  const D = d < 45 ? "just now" : d < 3600 ? `${Math.round(d / 60)} min ago` : `${Math.round(d / 3600)} h ago`;
  return /* @__PURE__ */ r.jsx("time", { dateTime: E.toISOString(), title: Zi(E, N), children: D });
}
function Sm({ kind: o }) {
  return o === "frog" ? /* @__PURE__ */ r.jsxs("svg", { className: "factory-icon", viewBox: "0 0 160 100", "aria-hidden": "true", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "19", y: "10", width: "122", height: "65", rx: "6", fill: "none", stroke: "currentColor", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("path", { d: "M59 11v49M100 11v49M29 24h20m20 0h21m20 0h21M29 36h20m20 0h21m20 0h21M29 47h15m26 0h16", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" }),
    /* @__PURE__ */ r.jsx("path", { d: "M43 75q-4-16 9-20 0-15 14-15 11 0 14 10 4-10 15-10 15 0 15 15 14 6 8 22-7 16-38 16-29 0-37-18Z", fill: "var(--surface, var(--bg))", stroke: "currentColor", strokeWidth: "2.5" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "66", cy: "55", r: "3", fill: "currentColor" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "96", cy: "55", r: "3", fill: "currentColor" }),
    /* @__PURE__ */ r.jsx("path", { d: "M62 75q18 13 37 0", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round" })
  ] }) : o === "keystore" ? /* @__PURE__ */ r.jsxs("svg", { className: "factory-icon", viewBox: "0 0 160 100", "aria-hidden": "true", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "24", y: "12", width: "112", height: "77", rx: "8", fill: "none", stroke: "currentColor", strokeWidth: "3" }),
    /* @__PURE__ */ r.jsx("rect", { x: "36", y: "24", width: "88", height: "53", rx: "5", fill: "none", stroke: "currentColor", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "68", cy: "48", r: "12", fill: "none", stroke: "currentColor", strokeWidth: "3" }),
    /* @__PURE__ */ r.jsx("path", { d: "M78 56l20 15m-7-6 5-7m-12 2 5-7M28 32h12m-12 32h12", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round" })
  ] }) : ["storage", "mneme", "hypomnema", "git", "agenda"].includes(o) ? /* @__PURE__ */ r.jsxs("svg", { className: "factory-icon", viewBox: "0 0 160 100", "aria-hidden": "true", children: [
    /* @__PURE__ */ r.jsx("ellipse", { cx: "80", cy: "24", rx: "45", ry: "13", fill: "none", stroke: "currentColor", strokeWidth: "3" }),
    /* @__PURE__ */ r.jsx("path", { d: "M35 24v49c0 18 90 18 90 0V24M35 48c0 18 90 18 90 0M35 71c0 18 90 18 90 0", fill: "none", stroke: "currentColor", strokeWidth: "3" }),
    /* @__PURE__ */ r.jsx("path", { d: "M45 42h7m-7 23h7", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round" })
  ] }) : o !== "rebeqah" && o !== "rbq" ? /* @__PURE__ */ r.jsx("svg", { className: "factory-icon", viewBox: "0 0 160 100", "aria-hidden": "true", children: /* @__PURE__ */ r.jsx("path", { d: o === "mouseion" ? "M25 40 80 12l55 28ZM35 45v40m30-40v40m30-40v40m30-40v40M20 88h120" : "M43 15h55l23 23v50H43ZM98 15v24h23M56 53h50M56 65h41M56 77h30", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinejoin: "round" }) }) : /* @__PURE__ */ r.jsxs("svg", { className: "factory-icon factory-longhouse", viewBox: "0 0 160 100", "aria-hidden": "true", children: [
    /* @__PURE__ */ r.jsx("path", { className: "factory-smoke", d: "M100 23c-10-5 10-8 1-15", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" }),
    /* @__PURE__ */ r.jsx("path", { className: "factory-smoke factory-smoke-second", d: "M107 21c-8-6 10-8 3-16", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
    /* @__PURE__ */ r.jsx("path", { d: "M95 40V25h13v26M23 60l13-25h77l23 25M31 61v27h98V61M23 60h113M40 35l-5-9m76 9 4-9", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinejoin: "round" }),
    /* @__PURE__ */ r.jsx("path", { d: "M75 88V66q8-8 16 0v22M43 69h15v12H43ZM109 67v21M38 39l-9 17m21-17-8 17m20-17-7 17m19-17-5 17m17-17-3 17m15-17 1 17m11-17 6 17", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinejoin: "round" })
  ] });
}
const uv = [
  ["idea", "Ideas"],
  ["ready", "Ready"],
  ["blocked", "Blocked"],
  ["in_progress", "In progress"],
  ["review", "Review"],
  ["done", "Done"],
  ["cancelled", "Cancelled"]
];
function iv(o) {
  return o.status === "cancelled" ? "cancelled" : o.lane === "done" ? "done" : o.lane === "blocked" || o.status === "blocked" || o.status === "todo" && o.unmetDependencies.length ? "blocked" : o.status === "review" ? "review" : o.status === "todo" ? "ready" : o.lane;
}
const Xi = {
  idea: "Idea / backlog",
  todo: "Todo / not started",
  blocked: "Blocked",
  in_progress: "In progress",
  review: "Review",
  published: "Published",
  done: "Done",
  cancelled: "Cancelled"
}, cv = (o) => o === "done" || o === "cancelled", Tm = (o) => ["p0", "p1", "p2", "p3"].includes(o) ? Number(o[1]) : 9;
function rv({ data: o, resolveRepository: N, inspection: E = "inline", onNavigationFailure: d, deepLink: D = !0 }) {
  const [j, q] = bt.useState(""), [P, it] = bt.useState(""), [gt, R] = bt.useState(""), [x, Y] = bt.useState(!1), [Et, Bt] = bt.useState(Date.now), [vt, tt] = bt.useState(() => D ? new URLSearchParams(location.search).get("task") : null), [na] = bt.useState(() => D && new URLSearchParams(location.search).has("task")), [Ht, le] = bt.useState(() => {
    try {
      const O = JSON.parse(localStorage.getItem("dash.frog.nav.v1") || "{}");
      return { autoHide: (O == null ? void 0 : O.autoHide) === !0 };
    } catch {
      return { autoHide: !1 };
    }
  }), [Na, da] = bt.useState(!1), _t = bt.useId(), L = bt.useRef(null);
  bt.useEffect(() => {
    const O = setInterval(() => Bt(Date.now()), 5e3);
    return () => clearInterval(O);
  }, []), bt.useEffect(() => {
    try {
      localStorage.setItem("dash.frog.nav.v1", JSON.stringify(Ht));
    } catch {
    }
  }, [Ht]), bt.useEffect(() => {
    if (!Ht.autoHide) return;
    let O = window.scrollY;
    const s = () => {
      var U;
      const T = Math.max(0, window.scrollY), _ = Jh({ current: T, previous: O });
      _ !== void 0 && ((U = L.current) == null || U.classList.toggle("frog-nav--hidden", _), O = T);
    };
    return addEventListener("scroll", s, { passive: !0 }), () => {
      var T;
      removeEventListener("scroll", s), (T = L.current) == null || T.classList.remove("frog-nav--hidden");
    };
  }, [Ht.autoHide]);
  const lt = Date.parse(o.sourceObservedAt ?? ""), ga = Et - lt, It = o.stale || !Number.isFinite(lt) || ga > 3e4 || ga < -5e3, ua = [...new Set(o.items.map((O) => O.repository))].sort((O, s) => (O ?? "").localeCompare(s ?? "")), Zt = o.items.filter((O) => (x || !cv(O.status)) && (!P || JSON.stringify(O.repository) === P) && (!gt || O.priority === gt) && (!j || [O.title, O.id, O.repository, O.assignee, ...O.tags].join(" ").toLowerCase().includes(j.toLowerCase()))).sort((O, s) => Tm(O.priority) - Tm(s.priority) || O.id.localeCompare(s.id)), Ha = o.items.map((O) => ({ task: O, at: Date.parse(O.updatedAt || O.statusObservedAt || O.createdAt || "") || 0 })).filter((O) => Number.isFinite(O.at) && O.at > 0).sort((O, s) => s.at - O.at).slice(0, 10), k = vt ? o.items.find((O) => O.id === vt) ?? null : null, Ct = na ? "inline" : E;
  function M(O) {
    requestAnimationFrame(() => {
      var _, U;
      const T = (((_ = L.current) == null ? void 0 : _.getRootNode()) ?? document).getElementById(`${_t}-task-${encodeURIComponent(O)}`);
      T && (T.open = !0, T.scrollIntoView({ block: "nearest" }), (U = T.querySelector("[data-nav-record]")) == null || U.focus());
    });
  }
  bt.useEffect(() => {
    if (!vt) return;
    if (!o.items.find((s) => s.id === vt)) {
      d == null || d(`task ${vt} is not in this snapshot`);
      return;
    }
    q(""), it(""), R(""), Y(!0), M(vt);
  }, []);
  function G(O) {
    if (!o.items.find((T) => T.id === O)) {
      d == null || d(`task ${O} is not in this snapshot`);
      return;
    }
    tt(O), q(""), it(""), R(""), Y(!0), D && ym("task", O), M(O);
  }
  function Q() {
    tt(null), D && tv("task");
  }
  function st(O) {
    const s = O && (N == null ? void 0 : N(O));
    return s && s.href.startsWith("/") && !s.href.startsWith("//") && !s.href.includes("\\") ? /* @__PURE__ */ r.jsx("a", { href: s.href, children: s.title }) : O ?? "No repository recorded";
  }
  const $ = (O) => O.map((s, T) => /* @__PURE__ */ r.jsxs("span", { children: [
    T ? ", " : "",
    o.items.some((_) => _.id === s) ? /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => G(s), children: s }) : /* @__PURE__ */ r.jsxs("span", { children: [
      s,
      " (not in this snapshot)"
    ] })
  ] }, s));
  function ma(O) {
    const s = O.title || O.id;
    return E === "tab" ? /* @__PURE__ */ r.jsxs("a", { className: "link frog-inspect", href: Ph("frog-kanban", "task", O.id), target: "_blank", rel: "noopener noreferrer", "aria-label": `Inspect ${s} in a new browser tab`, children: [
      /* @__PURE__ */ r.jsx(zl, { name: "external" }),
      " Inspect in new tab"
    ] }) : /* @__PURE__ */ r.jsxs("button", { type: "button", className: "link frog-inspect", "data-nav-record": !0, "data-task": O.id, "aria-label": `Inspect ${s}`, onClick: () => {
      tt(O.id), D && ym("task", O.id);
    }, children: [
      /* @__PURE__ */ r.jsx(zl, { name: "inspect" }),
      " Inspect"
    ] });
  }
  const qa = k ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsxs("p", { className: "frog-card-pills", children: [
      /* @__PURE__ */ r.jsx(Qi, { state: k.status, label: Xi[k.status] ?? k.status, source: "Frog snapshot" }),
      /* @__PURE__ */ r.jsx(Qi, { state: k.priority || "p3", category: "priority" })
    ] }),
    /* @__PURE__ */ r.jsx("p", { className: "mono", children: k.id }),
    /* @__PURE__ */ r.jsx("p", { children: st(k.repository) }),
    k.assignee ? /* @__PURE__ */ r.jsxs("p", { children: [
      "Recorded assignee: ",
      k.assignee,
      "."
    ] }) : null,
    k.unmetDependencies.length ? /* @__PURE__ */ r.jsxs("p", { children: [
      "Unmet dependencies: ",
      $(k.unmetDependencies)
    ] }) : null,
    k.dependencies.length ? /* @__PURE__ */ r.jsxs("p", { children: [
      "Depends on: ",
      $(k.dependencies)
    ] }) : null,
    k.blocks.length ? /* @__PURE__ */ r.jsxs("p", { children: [
      "Blocks: ",
      $(k.blocks)
    ] }) : null,
    k.tags.length ? /* @__PURE__ */ r.jsxs("p", { children: [
      "Tags: ",
      k.tags.join(", ")
    ] }) : null,
    /* @__PURE__ */ r.jsxs("dl", { className: "facts", children: [
      /* @__PURE__ */ r.jsx("dt", { children: "Record updated" }),
      /* @__PURE__ */ r.jsx("dd", { children: k.updatedAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        /* @__PURE__ */ r.jsx(Fe, { at: k.updatedAt }),
        " · ",
        /* @__PURE__ */ r.jsx(bl, { at: k.updatedAt })
      ] }) : "Unknown" }),
      /* @__PURE__ */ r.jsx("dt", { children: "Created" }),
      /* @__PURE__ */ r.jsx("dd", { children: k.createdAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        /* @__PURE__ */ r.jsx(Fe, { at: k.createdAt }),
        " · ",
        /* @__PURE__ */ r.jsx(bl, { at: k.createdAt })
      ] }) : "Unknown" }),
      /* @__PURE__ */ r.jsx("dt", { children: "Status observed" }),
      /* @__PURE__ */ r.jsx("dd", { children: k.statusObservedAt ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        /* @__PURE__ */ r.jsx(Fe, { at: k.statusObservedAt }),
        " · ",
        /* @__PURE__ */ r.jsx(bl, { at: k.statusObservedAt })
      ] }) : "Unknown" })
    ] }),
    /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
      "Native record: ",
      /* @__PURE__ */ r.jsx(pm, { command: `frog --json task info ${k.id}`, label: `Frog native record command for ${k.id}`, inline: !0 })
    ] }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Read-only projection. Claim and edit the task in Frog." })
  ] }) : null;
  return o.status !== "ready" ? /* @__PURE__ */ r.jsxs("section", { "aria-label": "Frog tasks", children: [
    /* @__PURE__ */ r.jsxs("h4", { children: [
      /* @__PURE__ */ r.jsx("span", { className: "factory-icon-inline", children: /* @__PURE__ */ r.jsx(Sm, { kind: "frog" }) }),
      " Frog tasks ",
      o.status === "disabled" ? "are disabled" : "are unavailable"
    ] }),
    /* @__PURE__ */ r.jsxs(vm, { tone: "stale", className: "stale-notice", children: [
      o.status === "disabled" ? "The instance reports that its Frog source is disabled. Enable it on Rebekah to publish task snapshots." : "The instance reports that its Frog source is unavailable. Check the local Frog server and source response; this view does not provide a more specific cause.",
      " Task state is unknown, not an empty queue."
    ] })
  ] }) : /* @__PURE__ */ r.jsxs("section", { "aria-label": "Frog tasks", children: [
    /* @__PURE__ */ r.jsxs("h4", { children: [
      /* @__PURE__ */ r.jsx("span", { className: "factory-icon-inline", children: /* @__PURE__ */ r.jsx(Sm, { kind: "frog" }) }),
      " Frog tasks ",
      /* @__PURE__ */ r.jsx("span", { className: "state-label", children: "Read-only snapshot" })
    ] }),
    /* @__PURE__ */ r.jsxs("p", { className: It ? "stale-notice" : "hint", role: "status", children: [
      It ? "Stale or unknown source time. Recheck the native task state and ownership before acting. " : "Recently observed task snapshot. ",
      "Source observed ",
      o.sourceObservedAt ? /* @__PURE__ */ r.jsx(Fe, { at: o.sourceObservedAt }) : "at an unknown time",
      o.revision !== null ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        " · source revision ",
        /* @__PURE__ */ r.jsx("code", { children: o.revision })
      ] }) : null,
      "."
    ] }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Ideas are backlog items; todo means not started. Assignments and readiness are observations, not active claims or locks. Claim, edit and finish work in Frog." }),
    /* @__PURE__ */ r.jsxs("nav", { className: "frog-nav", "aria-label": "Frog task navigation", ref: L, children: [
      /* @__PURE__ */ r.jsx("strong", { children: "Tasks" }),
      Ha.slice(0, 5).map(({ task: O }) => /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => G(O.id), children: O.title }, O.id)),
      /* @__PURE__ */ r.jsxs("button", { type: "button", className: "frog-nav-settings", onClick: () => da(!0), children: [
        /* @__PURE__ */ r.jsx(zl, { name: "container" }),
        " Navigation"
      ] })
    ] }),
    /* @__PURE__ */ r.jsx(Df, { open: Na, title: "Frog navigation", onClose: () => da(!1), children: /* @__PURE__ */ r.jsxs("div", { className: "frog-settings", children: [
      /* @__PURE__ */ r.jsxs("label", { children: [
        /* @__PURE__ */ r.jsx("input", { type: "checkbox", checked: Ht.autoHide, onChange: (O) => le({ autoHide: O.target.checked }) }),
        " Auto-hide this bar while scrolling down"
      ] }),
      /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
        "Task details open ",
        E === "tab" ? "in a new browser tab" : E === "modal" ? "in a dialog" : "on this page",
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
        /* @__PURE__ */ r.jsx("tbody", { children: Ha.map(({ task: O, at: s }) => /* @__PURE__ */ r.jsxs("tr", { children: [
          /* @__PURE__ */ r.jsx("td", { children: /* @__PURE__ */ r.jsx(nv, { at: Math.floor(s / 1e3) }) }),
          /* @__PURE__ */ r.jsx("td", { children: /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: () => G(O.id), children: O.title }) }),
          /* @__PURE__ */ r.jsx("td", { children: Xi[O.status] ?? O.status })
        ] }, `${O.id}-${s}`)) })
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: "frog-filters", children: [
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("label", { htmlFor: `${_t}-query`, children: "Find a task" }),
        /* @__PURE__ */ r.jsx("input", { id: `${_t}-query`, type: "search", value: j, onChange: (O) => q(O.target.value), placeholder: "Title, ID, tag, assignee" })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("label", { htmlFor: `${_t}-repository`, children: "Repository" }),
        /* @__PURE__ */ r.jsxs("select", { id: `${_t}-repository`, value: P, onChange: (O) => it(O.target.value), children: [
          /* @__PURE__ */ r.jsx("option", { value: "", children: "All repositories" }),
          ua.map((O) => /* @__PURE__ */ r.jsx("option", { value: JSON.stringify(O), children: O ?? "No repository" }, JSON.stringify(O)))
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("label", { htmlFor: `${_t}-priority`, children: "Task priority" }),
        /* @__PURE__ */ r.jsxs("select", { id: `${_t}-priority`, value: gt, onChange: (O) => R(O.target.value), children: [
          /* @__PURE__ */ r.jsx("option", { value: "", children: "All priorities" }),
          ["p0", "p1", "p2", "p3"].map((O) => /* @__PURE__ */ r.jsx("option", { value: O, children: O.toUpperCase() }, O))
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("label", { className: "frog-completed", children: [
        /* @__PURE__ */ r.jsx("input", { type: "checkbox", checked: x, onChange: (O) => Y(O.target.checked) }),
        " Include done and cancelled"
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("p", { className: "hint", "aria-live": "polite", children: [
      "Showing ",
      Zt.length,
      " of ",
      o.items.length,
      " recorded tasks."
    ] }),
    /* @__PURE__ */ r.jsx(Wh, { open: !!vt, title: k ? `Task: ${k.title}` : "Task details", onClose: Q, mode: Ct, inlineClassName: "frog-inspector", focusRestoreSelector: vt ? `[data-task="${CSS.escape(vt)}"]` : void 0, notFound: !!vt && !k, notFoundContent: /* @__PURE__ */ r.jsxs("p", { className: "stale-notice", role: "status", children: [
      "That task is not in this snapshot. ",
      /* @__PURE__ */ r.jsx("button", { type: "button", className: "link", onClick: Q, children: "Close" })
    ] }), children: k ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsxs("div", { className: "card-head", children: [
        /* @__PURE__ */ r.jsx("h5", { children: k.title }),
        /* @__PURE__ */ r.jsx("button", { type: "button", onClick: Q, children: "Close task" })
      ] }),
      qa
    ] }) : null }),
    Zt.length ? /* @__PURE__ */ r.jsx("div", { className: "frog-lanes", children: uv.filter(([O]) => O !== "cancelled" || x).map(([O, s]) => {
      const T = Zt.filter((_) => iv(_) === O);
      return /* @__PURE__ */ r.jsxs("section", { className: "frog-lane", "aria-labelledby": `${_t}-${O}`, children: [
        /* @__PURE__ */ r.jsxs("h5", { id: `${_t}-${O}`, children: [
          s,
          " ",
          /* @__PURE__ */ r.jsxs("span", { className: "muted", children: [
            "(",
            T.length,
            ")"
          ] })
        ] }),
        T.map((_) => /* @__PURE__ */ r.jsxs("details", { className: "frog-task", id: `${_t}-task-${encodeURIComponent(_.id)}`, children: [
          /* @__PURE__ */ r.jsxs("summary", { children: [
            /* @__PURE__ */ r.jsx("span", { children: _.title }),
            " ",
            /* @__PURE__ */ r.jsx("span", { className: `agenda-priority ${["p0", "p1", "p2", "p3"].includes(_.priority) ? _.priority : "p3"}`, children: _.priority }),
            /* @__PURE__ */ r.jsx("br", {}),
            /* @__PURE__ */ r.jsx("span", { className: "muted", children: Xi[_.status] ?? _.status })
          ] }),
          /* @__PURE__ */ r.jsxs("div", { className: "frog-task-head", children: [
            /* @__PURE__ */ r.jsx(Qi, { state: _.status, label: Xi[_.status] ?? _.status, source: "Frog snapshot" }),
            /* @__PURE__ */ r.jsx(Qi, { state: _.priority || "p3", category: "priority" }),
            ma(_)
          ] }),
          /* @__PURE__ */ r.jsxs("p", { children: [
            /* @__PURE__ */ r.jsx("code", { children: _.id }),
            /* @__PURE__ */ r.jsx("br", {}),
            st(_.repository)
          ] }),
          /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Recorded assignee: ",
            _.assignee ?? "unassigned",
            "."
          ] }),
          _.status === "todo" && _.ready && !_.unmetDependencies.length ? /* @__PURE__ */ r.jsx("p", { className: "hint", children: It ? "Readiness observation is stale." : "Source reports ready to start; recheck in Frog." }) : null,
          _.unmetDependencies.length ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Unmet dependencies: ",
            $(_.unmetDependencies)
          ] }) : null,
          _.dependencies.length ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Depends on: ",
            $(_.dependencies)
          ] }) : null,
          _.blocks.length ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Blocks: ",
            $(_.blocks)
          ] }) : null,
          _.tags.length ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Tags: ",
            _.tags.join(", ")
          ] }) : null,
          _.updatedAt ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Record updated ",
            /* @__PURE__ */ r.jsx(Fe, { at: _.updatedAt }),
            "."
          ] }) : null,
          _.createdAt ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Created ",
            /* @__PURE__ */ r.jsx(Fe, { at: _.createdAt }),
            "."
          ] }) : null,
          _.statusObservedAt ? /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Status observed ",
            /* @__PURE__ */ r.jsx(Fe, { at: _.statusObservedAt }),
            "."
          ] }) : null,
          /* @__PURE__ */ r.jsxs("details", { className: "time-details", children: [
            /* @__PURE__ */ r.jsx("summary", { children: "Exact source times (UTC)" }),
            /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
              "Captured: ",
              o.sourceObservedAt ? /* @__PURE__ */ r.jsx(bl, { at: o.sourceObservedAt }) : "unknown"
            ] }),
            /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
              "Updated: ",
              _.updatedAt ? /* @__PURE__ */ r.jsx(bl, { at: _.updatedAt }) : "unknown"
            ] }),
            /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
              "Created: ",
              _.createdAt ? /* @__PURE__ */ r.jsx(bl, { at: _.createdAt }) : "unknown"
            ] }),
            /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
              "Status observed: ",
              _.statusObservedAt ? /* @__PURE__ */ r.jsx(bl, { at: _.statusObservedAt }) : "unknown"
            ] })
          ] }),
          /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
            "Native record: ",
            /* @__PURE__ */ r.jsx(pm, { command: `frog --json task info ${_.id}`, label: `Frog native record command for ${_.id}`, inline: !0 })
          ] })
        ] }, _.id))
      ] }, O);
    }) }) : /* @__PURE__ */ r.jsx(vm, { tone: "empty", className: "empty-state", children: o.items.length ? "No recorded tasks match these filters." : "This snapshot records no tasks." })
  ] });
}
const Em = /* @__PURE__ */ new Set(["idea", "blocked", "in_progress", "done"]), xl = (o, N = 200) => typeof o == "string" && o.length <= N, fv = (o) => Array.isArray(o) && o.length <= 100 && o.every((N) => xl(N));
function ov(o, N, E = Math.floor(Date.now() / 1e3)) {
  if (!o || o.source !== "rebekah-gateway" || o.read_only !== !0 || typeof o.stale != "boolean" || !["ready", "disabled", "unavailable"].includes(o.status) || !Array.isArray(o.items) || !Array.isArray(o.lanes)) return !1;
  if (o.status !== "ready") return o.stale && o.items.length === 0 && o.lanes.length === 0 && o.source_observed_at === null && o.revision === null;
  const d = N(o.source_observed_at);
  if (d === null || d > E + 300 || !Number.isSafeInteger(o.revision) || o.revision < 0 || o.lanes.length !== 4 || new Set(o.lanes.map((j) => j == null ? void 0 : j.id)).size !== 4 || o.lanes.some((j) => !Em.has(j == null ? void 0 : j.id) || !xl(j == null ? void 0 : j.title, 100)) || o.items.length > 1e3) return !1;
  const D = /* @__PURE__ */ new Set();
  for (const j of o.items) {
    if (!j || !xl(j.id) || !j.id || D.has(j.id) || !xl(j.title, 500) || !xl(j.status) || !xl(j.priority) || !Em.has(j.lane) || typeof j.ready != "boolean") return !1;
    D.add(j.id);
    for (const q of ["repository", "assignee"]) if (j[q] !== null && !xl(j[q])) return !1;
    for (const q of ["unmet_dependencies", "dependencies", "blocks", "tags"]) if (!fv(j[q])) return !1;
    for (const q of ["created_at", "updated_at", "status_observed_at"]) if (j[q] !== null && N(j[q]) === null) return !1;
  }
  return !0;
}
function sv(o) {
  const N = Date.now() - Date.parse(o.source_observed_at);
  return {
    status: o.status,
    readOnly: !0,
    sourceObservedAt: o.source_observed_at,
    revision: o.revision,
    stale: o.stale || o.status !== "ready" || N > 3e4 || N < -5e3,
    lanes: o.lanes.map(({ id: E, title: d }) => ({ id: E, title: d })),
    items: o.items.map((E) => ({
      id: E.id,
      title: E.title,
      priority: E.priority,
      status: E.status,
      lane: E.lane,
      repository: E.repository,
      assignee: E.assignee,
      ready: E.ready,
      unmetDependencies: [...E.unmet_dependencies],
      dependencies: [...E.dependencies],
      blocks: [...E.blocks],
      tags: [...E.tags],
      createdAt: E.created_at,
      updatedAt: E.updated_at,
      statusObservedAt: E.status_observed_at
    }))
  };
}
const gv = "frog-board-standalone.v1", dv = (o) => {
  if (typeof o != "string") return null;
  const N = Date.parse(o);
  return Number.isFinite(N) ? Math.floor(N / 1e3) : null;
}, _m = (o) => o.replace(/:root\b/g, ":host"), Nm = {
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
function mv(o, N) {
  const E = o.shadowRoot ?? o.attachShadow({ mode: "open" });
  E.replaceChildren();
  const d = document.createElement("style");
  d.textContent = _m(Gh) + `
` + _m(Qh) + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif}`;
  const D = document.createElement("div");
  D.className = "frog-board-standalone", E.append(d, D);
  const j = Yh.createRoot(D);
  let q = 0, P, it = null;
  const gt = () => j.render(
    /* @__PURE__ */ r.jsx(bt.StrictMode, { children: it ? /* @__PURE__ */ r.jsx(rv, { data: it, inspection: "inline", deepLink: !1 }) : /* @__PURE__ */ r.jsx("p", { className: "status", children: "Loading Frog tasks…" }) })
  );
  async function R() {
    var Bt, vt;
    const Y = ++q;
    let Et;
    try {
      const tt = await N.load();
      if (Y !== q) return;
      ov(tt, dv) ? Et = { schema: "rebekah.frog-kanban.v1", observedAt: (/* @__PURE__ */ new Date()).toISOString(), ...sv(tt) } : ((Bt = N.onError) == null || Bt.call(N, "The Frog source returned a payload this board does not accept."), Et = Nm);
    } catch (tt) {
      if (Y !== q) return;
      (vt = N.onError) == null || vt.call(N, tt instanceof Error ? tt.message : "Frog tasks could not be loaded."), Et = Nm;
    }
    it = Et, gt();
  }
  gt(), R();
  const x = N.intervalMs ?? 8e3;
  return x > 0 && (P = setInterval(() => void R(), x)), {
    refresh: R,
    unmount() {
      q += 1, P && clearInterval(P), j.unmount(), E.replaceChildren();
    }
  };
}
export {
  gv as VERSION,
  mv as mountFrogBoard
};
