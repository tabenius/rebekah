function LS(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default") ? c.default : c;
}
var Tc = { exports: {} }, ls = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var op;
function qS() {
  if (op) return ls;
  op = 1;
  var c = Symbol.for("react.transitional.element"), C = Symbol.for("react.fragment");
  function z(d, M, E) {
    var U = null;
    if (E !== void 0 && (U = "" + E), M.key !== void 0 && (U = "" + M.key), "key" in M) {
      E = {};
      for (var ee in M)
        ee !== "key" && (E[ee] = M[ee]);
    } else E = M;
    return M = E.ref, {
      $$typeof: c,
      type: d,
      key: U,
      ref: M !== void 0 ? M : null,
      props: E
    };
  }
  return ls.Fragment = C, ls.jsx = z, ls.jsxs = z, ls;
}
var rp;
function HS() {
  return rp || (rp = 1, Tc.exports = qS()), Tc.exports;
}
var l = HS(), Rc = { exports: {} }, P = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var lp;
function YS() {
  if (lp) return P;
  lp = 1;
  var c = Symbol.for("react.transitional.element"), C = Symbol.for("react.portal"), z = Symbol.for("react.fragment"), d = Symbol.for("react.strict_mode"), M = Symbol.for("react.profiler"), E = Symbol.for("react.consumer"), U = Symbol.for("react.context"), ee = Symbol.for("react.forward_ref"), oe = Symbol.for("react.suspense"), fe = Symbol.for("react.memo"), B = Symbol.for("react.lazy"), w = Symbol.for("react.activity"), q = Symbol.for("react.view_transition"), ye = Symbol.iterator;
  function Oe(h) {
    return h === null || typeof h != "object" ? null : (h = ye && h[ye] || h["@@iterator"], typeof h == "function" ? h : null);
  }
  var je = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, $ = Object.assign, Ze = {};
  function Fe(h, p, T) {
    this.props = h, this.context = p, this.refs = Ze, this.updater = T || je;
  }
  Fe.prototype.isReactComponent = {}, Fe.prototype.setState = function(h, p) {
    if (typeof h != "object" && typeof h != "function" && h != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, h, p, "setState");
  }, Fe.prototype.forceUpdate = function(h) {
    this.updater.enqueueForceUpdate(this, h, "forceUpdate");
  };
  function da() {
  }
  da.prototype = Fe.prototype;
  function za(h, p, T) {
    this.props = h, this.context = p, this.refs = Ze, this.updater = T || je;
  }
  var Ca = za.prototype = new da();
  Ca.constructor = za, $(Ca, Fe.prototype), Ca.isPureReactComponent = !0;
  var Xe = Array.isArray;
  function K() {
  }
  var ae = { H: null, A: null, T: null, S: null }, fa = Object.prototype.hasOwnProperty;
  function We(h, p, T) {
    var N = T.ref;
    return {
      $$typeof: c,
      type: h,
      key: p,
      ref: N !== void 0 ? N : null,
      props: T
    };
  }
  function Je(h, p) {
    return We(h.type, p, h.props);
  }
  function ea(h) {
    return typeof h == "object" && h !== null && h.$$typeof === c;
  }
  function Ta(h) {
    var p = { "=": "=0", ":": "=2" };
    return "$" + h.replace(/[=:]/g, function(T) {
      return p[T];
    });
  }
  var Ga = /\/+/g;
  function H(h, p) {
    return typeof h == "object" && h !== null && h.key != null ? Ta("" + h.key) : p.toString(36);
  }
  function D(h) {
    switch (h.status) {
      case "fulfilled":
        return h.value;
      case "rejected":
        throw h.reason;
      default:
        switch (typeof h.status == "string" ? h.then(K, K) : (h.status = "pending", h.then(
          function(p) {
            h.status === "pending" && (h.status = "fulfilled", h.value = p);
          },
          function(p) {
            h.status === "pending" && (h.status = "rejected", h.reason = p);
          }
        )), h.status) {
          case "fulfilled":
            return h.value;
          case "rejected":
            throw h.reason;
        }
    }
    throw h;
  }
  function Y(h, p, T, N, R) {
    var I = typeof h;
    (I === "undefined" || I === "boolean") && (h = null);
    var ce = !1;
    if (h === null) ce = !0;
    else
      switch (I) {
        case "bigint":
        case "string":
        case "number":
          ce = !0;
          break;
        case "object":
          switch (h.$$typeof) {
            case c:
            case C:
              ce = !0;
              break;
            case B:
              return ce = h._init, Y(
                ce(h._payload),
                p,
                T,
                N,
                R
              );
          }
      }
    if (ce)
      return R = R(h), ce = N === "" ? "." + H(h, 0) : N, Xe(R) ? (T = "", ce != null && (T = ce.replace(Ga, "$&/") + "/"), Y(R, p, T, "", function(sn) {
        return sn;
      })) : R != null && (ea(R) && (R = Je(
        R,
        T + (R.key == null || h && h.key === R.key ? "" : ("" + R.key).replace(
          Ga,
          "$&/"
        ) + "/") + ce
      )), p.push(R)), 1;
    ce = 0;
    var _ = N === "" ? "." : N + ":";
    if (Xe(h))
      for (var V = 0; V < h.length; V++)
        N = h[V], I = _ + H(N, V), ce += Y(
          N,
          p,
          T,
          I,
          R
        );
    else if (V = Oe(h), typeof V == "function")
      for (h = V.call(h), V = 0; !(N = h.next()).done; )
        N = N.value, I = _ + H(N, V++), ce += Y(
          N,
          p,
          T,
          I,
          R
        );
    else if (I === "object") {
      if (typeof h.then == "function")
        return Y(
          D(h),
          p,
          T,
          N,
          R
        );
      throw p = String(h), Error(
        "Objects are not valid as a React child (found: " + (p === "[object Object]" ? "object with keys {" + Object.keys(h).join(", ") + "}" : p) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ce;
  }
  function Q(h, p, T) {
    if (h == null) return h;
    var N = [], R = 0;
    return Y(h, N, "", "", function(I) {
      return p.call(T, I, R++);
    }), N;
  }
  function le(h) {
    if (h._status === -1) {
      var p = h._result, T = p();
      T.then(
        function(N) {
          (h._status === 0 || h._status === -1) && (h._status = 1, h._result = N, T.status === void 0 && (T.status = "fulfilled", T.value = N));
        },
        function(N) {
          (h._status === 0 || h._status === -1) && (h._status = 2, h._result = N, T.status === void 0 && (T.status = "rejected", T.reason = N));
        }
      ), h._status === -1 && (h._status = 0, h._result = T);
    }
    if (h._status === 1) return h._result.default;
    throw h._result;
  }
  var se = typeof reportError == "function" ? reportError : function(h) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var p = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof h == "object" && h !== null && typeof h.message == "string" ? String(h.message) : String(h),
        error: h
      });
      if (!window.dispatchEvent(p)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", h);
      return;
    }
    console.error(h);
  };
  function Be(h) {
    var p = ae.T, T = {};
    T.types = p !== null ? p.types : null, ae.T = T;
    try {
      var N = h(), R = ae.S;
      R !== null && R(T, N), typeof N == "object" && N !== null && typeof N.then == "function" && N.then(K, se);
    } catch (I) {
      se(I);
    } finally {
      p !== null && T.types !== null && (p.types = T.types), ae.T = p;
    }
  }
  function _a(h) {
    var p = ae.T;
    if (p !== null) {
      var T = p.types;
      T === null ? p.types = [h] : T.indexOf(h) === -1 && T.push(h);
    } else Be(_a.bind(null, h));
  }
  var tn = {
    map: Q,
    forEach: function(h, p, T) {
      Q(
        h,
        function() {
          p.apply(this, arguments);
        },
        T
      );
    },
    count: function(h) {
      var p = 0;
      return Q(h, function() {
        p++;
      }), p;
    },
    toArray: function(h) {
      return Q(h, function(p) {
        return p;
      }) || [];
    },
    only: function(h) {
      if (!ea(h))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return h;
    }
  };
  return P.Activity = w, P.Children = tn, P.Component = Fe, P.Fragment = z, P.Profiler = M, P.PureComponent = za, P.StrictMode = d, P.Suspense = oe, P.ViewTransition = q, P.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ae, P.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(h) {
      return ae.H.useMemoCache(h);
    }
  }, P.addTransitionType = _a, P.cache = function(h) {
    return function() {
      return h.apply(null, arguments);
    };
  }, P.cacheSignal = function() {
    return null;
  }, P.cloneElement = function(h, p, T) {
    if (h == null)
      throw Error(
        "The argument must be a React element, but you passed " + h + "."
      );
    var N = $({}, h.props), R = h.key;
    if (p != null)
      for (I in p.key !== void 0 && (R = "" + p.key), p)
        !fa.call(p, I) || I === "key" || I === "__self" || I === "__source" || I === "ref" && p.ref === void 0 || (N[I] = p[I]);
    var I = arguments.length - 2;
    if (I === 1) N.children = T;
    else if (1 < I) {
      for (var ce = Array(I), _ = 0; _ < I; _++)
        ce[_] = arguments[_ + 2];
      N.children = ce;
    }
    return We(h.type, R, N);
  }, P.createContext = function(h) {
    return h = {
      $$typeof: U,
      _currentValue: h,
      _currentValue2: h,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, h.Provider = h, h.Consumer = {
      $$typeof: E,
      _context: h
    }, h;
  }, P.createElement = function(h, p, T) {
    var N, R = {}, I = null;
    if (p != null)
      for (N in p.key !== void 0 && (I = "" + p.key), p)
        fa.call(p, N) && N !== "key" && N !== "__self" && N !== "__source" && (R[N] = p[N]);
    var ce = arguments.length - 2;
    if (ce === 1) R.children = T;
    else if (1 < ce) {
      for (var _ = Array(ce), V = 0; V < ce; V++)
        _[V] = arguments[V + 2];
      R.children = _;
    }
    if (h && h.defaultProps)
      for (N in ce = h.defaultProps, ce)
        R[N] === void 0 && (R[N] = ce[N]);
    return We(h, I, R);
  }, P.createRef = function() {
    return { current: null };
  }, P.forwardRef = function(h) {
    return { $$typeof: ee, render: h };
  }, P.isValidElement = ea, P.lazy = function(h) {
    return {
      $$typeof: B,
      _payload: { _status: -1, _result: h },
      _init: le
    };
  }, P.memo = function(h, p) {
    return {
      $$typeof: fe,
      type: h,
      compare: p === void 0 ? null : p
    };
  }, P.startTransition = Be, P.unstable_useCacheRefresh = function() {
    return ae.H.useCacheRefresh();
  }, P.use = function(h) {
    return ae.H.use(h);
  }, P.useActionState = function(h, p, T) {
    return ae.H.useActionState(h, p, T);
  }, P.useCallback = function(h, p) {
    return ae.H.useCallback(h, p);
  }, P.useContext = function(h) {
    return ae.H.useContext(h);
  }, P.useDebugValue = function() {
  }, P.useDeferredValue = function(h, p) {
    return ae.H.useDeferredValue(h, p);
  }, P.useEffect = function(h, p) {
    return ae.H.useEffect(h, p);
  }, P.useEffectEvent = function(h) {
    return ae.H.useEffectEvent(h);
  }, P.useId = function() {
    return ae.H.useId();
  }, P.useImperativeHandle = function(h, p, T) {
    return ae.H.useImperativeHandle(h, p, T);
  }, P.useInsertionEffect = function(h, p) {
    return ae.H.useInsertionEffect(h, p);
  }, P.useLayoutEffect = function(h, p) {
    return ae.H.useLayoutEffect(h, p);
  }, P.useMemo = function(h, p) {
    return ae.H.useMemo(h, p);
  }, P.useOptimistic = function(h, p) {
    return ae.H.useOptimistic(h, p);
  }, P.useReducer = function(h, p, T) {
    return ae.H.useReducer(h, p, T);
  }, P.useRef = function(h) {
    return ae.H.useRef(h);
  }, P.useState = function(h) {
    return ae.H.useState(h);
  }, P.useSyncExternalStore = function(h, p, T) {
    return ae.H.useSyncExternalStore(
      h,
      p,
      T
    );
  }, P.useTransition = function() {
    return ae.H.useTransition();
  }, P.version = "19.3.0", P;
}
var cp;
function Oc() {
  return cp || (cp = 1, Rc.exports = YS()), Rc.exports;
}
var ve = Oc();
const Rp = /* @__PURE__ */ LS(ve);
var Ac = { exports: {} }, cs = {}, Ec = { exports: {} }, Dc = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var up;
function QS() {
  return up || (up = 1, (function(c) {
    function C(D, Y) {
      var Q = D.length;
      D.push(Y);
      e: for (; 0 < Q; ) {
        var le = Q - 1 >>> 1, se = D[le];
        if (0 < M(se, Y))
          D[le] = Y, D[Q] = se, Q = le;
        else break e;
      }
    }
    function z(D) {
      return D.length === 0 ? null : D[0];
    }
    function d(D) {
      if (D.length === 0) return null;
      var Y = D[0], Q = D.pop();
      if (Q !== Y) {
        D[0] = Q;
        e: for (var le = 0, se = D.length, Be = se >>> 1; le < Be; ) {
          var _a = 2 * (le + 1) - 1, tn = D[_a], h = _a + 1, p = D[h];
          if (0 > M(tn, Q))
            h < se && 0 > M(p, tn) ? (D[le] = p, D[h] = Q, le = h) : (D[le] = tn, D[_a] = Q, le = _a);
          else if (h < se && 0 > M(p, Q))
            D[le] = p, D[h] = Q, le = h;
          else break e;
        }
      }
      return Y;
    }
    function M(D, Y) {
      var Q = D.sortIndex - Y.sortIndex;
      return Q !== 0 ? Q : D.id - Y.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var E = performance;
      c.unstable_now = function() {
        return E.now();
      };
    } else {
      var U = Date, ee = U.now();
      c.unstable_now = function() {
        return U.now() - ee;
      };
    }
    var oe = [], fe = [], B = 1, w = null, q = 3, ye = !1, Oe = !1, je = !1, $ = !1, Ze = typeof setTimeout == "function" ? setTimeout : null, Fe = typeof clearTimeout == "function" ? clearTimeout : null, da = typeof setImmediate < "u" ? setImmediate : null;
    function za(D) {
      for (var Y = z(fe); Y !== null; ) {
        if (Y.callback === null) d(fe);
        else if (Y.startTime <= D)
          d(fe), Y.sortIndex = Y.expirationTime, C(oe, Y);
        else break;
        Y = z(fe);
      }
    }
    function Ca(D) {
      if (je = !1, za(D), !Oe)
        if (z(oe) !== null)
          Oe = !0, Xe || (Xe = !0, ea());
        else {
          var Y = z(fe);
          Y !== null && H(Ca, Y.startTime - D);
        }
    }
    var Xe = !1, K = -1, ae = 5, fa = -1;
    function We() {
      return $ ? !0 : !(c.unstable_now() - fa < ae);
    }
    function Je() {
      if ($ = !1, Xe) {
        var D = c.unstable_now();
        fa = D;
        var Y = !0;
        try {
          e: {
            Oe = !1, je && (je = !1, Fe(K), K = -1), ye = !0;
            var Q = q;
            try {
              a: {
                for (za(D), w = z(oe); w !== null && !(w.expirationTime > D && We()); ) {
                  var le = w.callback;
                  if (typeof le == "function") {
                    w.callback = null, q = w.priorityLevel;
                    var se = le(
                      w.expirationTime <= D
                    );
                    if (D = c.unstable_now(), typeof se == "function") {
                      w.callback = se, za(D), Y = !0;
                      break a;
                    }
                    w === z(oe) && d(oe), za(D);
                  } else d(oe);
                  w = z(oe);
                }
                if (w !== null) Y = !0;
                else {
                  var Be = z(fe);
                  Be !== null && H(
                    Ca,
                    Be.startTime - D
                  ), Y = !1;
                }
              }
              break e;
            } finally {
              w = null, q = Q, ye = !1;
            }
            Y = void 0;
          }
        } finally {
          Y ? ea() : Xe = !1;
        }
      }
    }
    var ea;
    if (typeof da == "function")
      ea = function() {
        da(Je);
      };
    else if (typeof MessageChannel < "u") {
      var Ta = new MessageChannel(), Ga = Ta.port2;
      Ta.port1.onmessage = Je, ea = function() {
        Ga.postMessage(null);
      };
    } else
      ea = function() {
        Ze(Je, 0);
      };
    function H(D, Y) {
      K = Ze(function() {
        D(c.unstable_now());
      }, Y);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(D) {
      D.callback = null;
    }, c.unstable_forceFrameRate = function(D) {
      0 > D || 125 < D ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ae = 0 < D ? Math.floor(1e3 / D) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return q;
    }, c.unstable_next = function(D) {
      switch (q) {
        case 1:
        case 2:
        case 3:
          var Y = 3;
          break;
        default:
          Y = q;
      }
      var Q = q;
      q = Y;
      try {
        return D();
      } finally {
        q = Q;
      }
    }, c.unstable_requestPaint = function() {
      $ = !0;
    }, c.unstable_runWithPriority = function(D, Y) {
      switch (D) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          D = 3;
      }
      var Q = q;
      q = D;
      try {
        return Y();
      } finally {
        q = Q;
      }
    }, c.unstable_scheduleCallback = function(D, Y, Q) {
      var le = c.unstable_now();
      switch (typeof Q == "object" && Q !== null ? (Q = Q.delay, Q = typeof Q == "number" && 0 < Q ? le + Q : le) : Q = le, D) {
        case 1:
          var se = -1;
          break;
        case 2:
          se = 250;
          break;
        case 5:
          se = 1073741823;
          break;
        case 4:
          se = 1e4;
          break;
        default:
          se = 5e3;
      }
      return se = Q + se, D = {
        id: B++,
        callback: Y,
        priorityLevel: D,
        startTime: Q,
        expirationTime: se,
        sortIndex: -1
      }, Q > le ? (D.sortIndex = Q, C(fe, D), z(oe) === null && D === z(fe) && (je ? (Fe(K), K = -1) : je = !0, H(Ca, Q - le))) : (D.sortIndex = se, C(oe, D), Oe || ye || (Oe = !0, Xe || (Xe = !0, ea()))), D;
    }, c.unstable_shouldYield = We, c.unstable_wrapCallback = function(D) {
      var Y = q;
      return function() {
        var Q = q;
        q = Y;
        try {
          return D.apply(this, arguments);
        } finally {
          q = Q;
        }
      };
    };
  })(Dc)), Dc;
}
var dp;
function GS() {
  return dp || (dp = 1, Ec.exports = QS()), Ec.exports;
}
var Nc = { exports: {} }, $e = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var fp;
function KS() {
  if (fp) return $e;
  fp = 1;
  var c = Oc();
  function C(B) {
    var w = "https://react.dev/errors/" + B;
    if (1 < arguments.length) {
      w += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var q = 2; q < arguments.length; q++)
        w += "&args[]=" + encodeURIComponent(arguments[q]);
    }
    return "Minified React error #" + B + "; visit " + w + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function z() {
  }
  var d = {
    d: {
      f: z,
      r: function() {
        throw Error(C(522));
      },
      D: z,
      C: z,
      L: z,
      m: z,
      X: z,
      S: z,
      M: z
    },
    p: 0,
    findDOMNode: null
  }, M = Symbol.for("react.portal"), E = Symbol.for("react.recoverable"), U = Symbol.for("react.optimistic_key");
  function ee(B, w, q) {
    var ye = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: M,
      key: ye == null ? null : ye === U ? U : "" + ye,
      children: B,
      containerInfo: w,
      implementation: q
    };
  }
  var oe = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function fe(B, w) {
    if (B === "font") return "";
    if (typeof w == "string")
      return w === "use-credentials" ? w : "";
  }
  return $e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = d, $e.browser = function(B) {
    return { $$typeof: E, _reason: B };
  }, $e.createPortal = function(B, w) {
    var q = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!w || w.nodeType !== 1 && w.nodeType !== 9 && w.nodeType !== 11)
      throw Error(C(299));
    return ee(B, w, null, q);
  }, $e.flushSync = function(B) {
    var w = oe.T, q = d.p;
    try {
      if (oe.T = null, d.p = 2, B) return B();
    } finally {
      oe.T = w, d.p = q, d.d.f();
    }
  }, $e.preconnect = function(B, w) {
    typeof B == "string" && (w ? (w = w.crossOrigin, w = typeof w == "string" ? w === "use-credentials" ? w : "" : void 0) : w = null, d.d.C(B, w));
  }, $e.prefetchDNS = function(B) {
    typeof B == "string" && d.d.D(B);
  }, $e.preinit = function(B, w) {
    if (typeof B == "string" && w && typeof w.as == "string") {
      var q = w.as, ye = fe(q, w.crossOrigin), Oe = typeof w.integrity == "string" ? w.integrity : void 0, je = typeof w.fetchPriority == "string" ? w.fetchPriority : void 0;
      q === "style" ? d.d.S(
        B,
        typeof w.precedence == "string" ? w.precedence : void 0,
        {
          crossOrigin: ye,
          integrity: Oe,
          fetchPriority: je
        }
      ) : q === "script" && d.d.X(B, {
        crossOrigin: ye,
        integrity: Oe,
        fetchPriority: je,
        nonce: typeof w.nonce == "string" ? w.nonce : void 0
      });
    }
  }, $e.preinitModule = function(B, w) {
    if (typeof B == "string")
      if (typeof w == "object" && w !== null) {
        if (w.as == null || w.as === "script") {
          var q = fe(
            w.as,
            w.crossOrigin
          );
          d.d.M(B, {
            crossOrigin: q,
            integrity: typeof w.integrity == "string" ? w.integrity : void 0,
            nonce: typeof w.nonce == "string" ? w.nonce : void 0,
            fetchPriority: typeof w.fetchPriority == "string" ? w.fetchPriority : void 0
          });
        }
      } else w == null && d.d.M(B);
  }, $e.preload = function(B, w) {
    if (typeof B == "string" && typeof w == "object" && w !== null && typeof w.as == "string") {
      var q = w.as, ye = fe(q, w.crossOrigin);
      d.d.L(B, q, {
        crossOrigin: ye,
        integrity: typeof w.integrity == "string" ? w.integrity : void 0,
        nonce: typeof w.nonce == "string" ? w.nonce : void 0,
        type: typeof w.type == "string" ? w.type : void 0,
        fetchPriority: typeof w.fetchPriority == "string" ? w.fetchPriority : void 0,
        referrerPolicy: typeof w.referrerPolicy == "string" ? w.referrerPolicy : void 0,
        imageSrcSet: typeof w.imageSrcSet == "string" ? w.imageSrcSet : void 0,
        imageSizes: typeof w.imageSizes == "string" ? w.imageSizes : void 0,
        media: typeof w.media == "string" ? w.media : void 0
      });
    }
  }, $e.preloadModule = function(B, w) {
    if (typeof B == "string")
      if (w) {
        var q = fe(w.as, w.crossOrigin);
        d.d.m(B, {
          as: typeof w.as == "string" && w.as !== "script" ? w.as : void 0,
          crossOrigin: q,
          integrity: typeof w.integrity == "string" ? w.integrity : void 0,
          nonce: typeof w.nonce == "string" ? w.nonce : void 0,
          fetchPriority: typeof w.fetchPriority == "string" ? w.fetchPriority : void 0
        });
      } else d.d.m(B);
  }, $e.requestFormReset = function(B) {
    d.d.r(B);
  }, $e.unstable_batchedUpdates = function(B, w) {
    return B(w);
  }, $e.useFormState = function(B, w, q) {
    return oe.H.useFormState(B, w, q);
  }, $e.useFormStatus = function() {
    return oe.H.useHostTransitionStatus();
  }, $e.version = "19.3.0", $e;
}
var hp;
function VS() {
  if (hp) return Nc.exports;
  hp = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (C) {
        console.error(C);
      }
  }
  return c(), Nc.exports = KS(), Nc.exports;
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
var pp;
function PS() {
  if (pp) return cs;
  pp = 1;
  var c = GS(), C = Oc(), z = VS();
  function d(e) {
    var a = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      a += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        a += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + e + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function M(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function E(e) {
    for (var a = e, n = a; n && !n.alternate; )
      a = n, (a.flags & 4098) !== 0 && (e = a.return), n = a.return;
    for (; a.return; ) a = a.return;
    return a.tag === 3 ? e : null;
  }
  function U(e) {
    if (e.tag === 13) {
      var a = e.memoizedState;
      if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
    }
    return null;
  }
  function ee(e) {
    if (e.tag === 31) {
      var a = e.memoizedState;
      if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
    }
    return null;
  }
  function oe(e) {
    if (E(e) !== e)
      throw Error(d(188));
  }
  function fe(e) {
    var a = e.alternate;
    if (!a) {
      if (a = E(e), a === null) throw Error(d(188));
      return a !== e ? null : e;
    }
    for (var n = e, t = a; ; ) {
      var i = n.return;
      if (i === null) break;
      var s = i.alternate;
      if (s === null) {
        if (t = i.return, t !== null) {
          n = t;
          continue;
        }
        break;
      }
      if (i.child === s.child) {
        for (s = i.child; s; ) {
          if (s === n) return oe(i), e;
          if (s === t) return oe(i), a;
          s = s.sibling;
        }
        throw Error(d(188));
      }
      if (n.return !== t.return) n = i, t = s;
      else {
        for (var o = !1, r = i.child; r; ) {
          if (r === n) {
            o = !0, n = i, t = s;
            break;
          }
          if (r === t) {
            o = !0, t = i, n = s;
            break;
          }
          r = r.sibling;
        }
        if (!o) {
          for (r = s.child; r; ) {
            if (r === n) {
              o = !0, n = s, t = i;
              break;
            }
            if (r === t) {
              o = !0, t = s, n = i;
              break;
            }
            r = r.sibling;
          }
          if (!o) throw Error(d(189));
        }
      }
      if (n.alternate !== t) throw Error(d(190));
    }
    if (n.tag !== 3) throw Error(d(188));
    return n.stateNode.current === n ? e : a;
  }
  function B(e) {
    var a = e.tag;
    if (a === 5 || a === 26 || a === 27 || a === 6) return e;
    for (e = e.child; e !== null; ) {
      if (a = B(e), a !== null) return a;
      e = e.sibling;
    }
    return null;
  }
  function w(e, a, n, t, i, s) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, t, i, s) || (e.tag !== 22 || e.memoizedState === null) && (a || e.tag !== 5 && e.tag !== 27) && w(
        e.child,
        a,
        n,
        t,
        i,
        s
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function q(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function ye(e) {
    var a = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (a = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return a;
  }
  function Oe(e) {
    var a = [null, null], n = q(e);
    return n === null || je(
      a,
      e,
      n.child,
      { foundSelf: !1 }
    ), a;
  }
  function je(e, a, n, t) {
    for (; n !== null; ) {
      if (n === a) t.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (t.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && je(
        e,
        a,
        n.child,
        t
      ))
        return !0;
      n = n.sibling;
    }
    return !1;
  }
  function $(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(d(559));
    }
  }
  var Ze = null, Fe = null;
  function da(e, a, n) {
    return e === n ? !0 : e === a ? (Ze = e, !0) : !1;
  }
  function za(e, a, n) {
    return e === n ? (Fe = e, !1) : e === a ? (Fe !== null && (Ze = e), !0) : !1;
  }
  function Ca(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Xe(e, a, n) {
    for (var t = 0, i = e; i; i = n(i)) t++;
    i = 0;
    for (var s = a; s; s = n(s)) i++;
    for (; 0 < t - i; ) e = n(e), t--;
    for (; 0 < i - t; ) a = n(a), i--;
    for (; t--; ) {
      if (e === a || a !== null && e === a.alternate)
        return e;
      e = n(e), a = n(a);
    }
    return null;
  }
  var K = Object.assign, ae = Symbol.for("react.element"), fa = Symbol.for("react.transitional.element"), We = Symbol.for("react.portal"), Je = Symbol.for("react.fragment"), ea = Symbol.for("react.strict_mode"), Ta = Symbol.for("react.profiler"), Ga = Symbol.for("react.consumer"), H = Symbol.for("react.context"), D = Symbol.for("react.forward_ref"), Y = Symbol.for("react.suspense"), Q = Symbol.for("react.suspense_list"), le = Symbol.for("react.memo"), se = Symbol.for("react.lazy"), Be = Symbol.for("react.activity"), _a = Symbol.for("react.legacy_hidden"), tn = Symbol.for("react.memo_cache_sentinel"), h = Symbol.for("react.view_transition"), p = Symbol.for("react.recoverable"), T = Symbol.iterator;
  function N(e) {
    return e === null || typeof e != "object" ? null : (e = T && e[T] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var R = Symbol.for("react.client.reference");
  function I(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === R ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Je:
        return "Fragment";
      case Ta:
        return "Profiler";
      case ea:
        return "StrictMode";
      case Y:
        return "Suspense";
      case Q:
        return "SuspenseList";
      case Be:
        return "Activity";
      case h:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case We:
          return "Portal";
        case H:
          return e.displayName || "Context";
        case Ga:
          return (e._context.displayName || "Context") + ".Consumer";
        case D:
          var a = e.render;
          return e = e.displayName, e || (e = a.displayName || a.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case le:
          return a = e.displayName || null, a !== null ? a : I(e.type) || "Memo";
        case se:
          a = e._payload, e = e._init;
          try {
            return I(e(a));
          } catch {
          }
      }
    return null;
  }
  var ce = Array.isArray, _ = C.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, V = z.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, sn = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Vo = [], St = -1;
  function Ka(e) {
    return { current: e };
  }
  function He(e) {
    0 > St || (e.current = Vo[St], Vo[St] = null, St--);
  }
  function ke(e, a) {
    St++, Vo[St] = e.current, e.current = a;
  }
  var Va = Ka(null), pi = Ka(null), wn = Ka(null), ds = Ka(null);
  function fs(e, a) {
    switch (ke(wn, a), ke(pi, e), ke(Va, null), a.nodeType) {
      case 9:
      case 11:
        e = (e = a.documentElement) && (e = e.namespaceURI) ? gh(e) : 0;
        break;
      default:
        if (e = a.tagName, a = a.namespaceURI)
          a = gh(a), e = mh(a, e);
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
    He(Va), ke(Va, e);
  }
  function zt() {
    He(Va), He(pi), He(wn);
  }
  function Po(e) {
    var a = e.memoizedState;
    a !== null && (di._currentValue = a.memoizedState, ke(ds, e)), a = Va.current;
    var n = mh(a, e.type);
    a !== n && (ke(pi, e), ke(Va, n));
  }
  function hs(e) {
    pi.current === e && (He(Va), He(pi)), ds.current === e && (He(ds), di._currentValue = sn);
  }
  var $o, Bc;
  function xn(e) {
    if ($o === void 0)
      try {
        throw Error();
      } catch (n) {
        var a = n.stack.trim().match(/\n( *(at )?)/);
        $o = a && a[1] || "", Bc = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + $o + e + Bc;
  }
  var Zo = !1;
  function Xo(e, a) {
    if (!e || Zo) return "";
    Zo = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var t = {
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
                  var g = A;
                }
                Reflect.construct(e, [], S);
              } else {
                try {
                  S.call();
                } catch (A) {
                  g = A;
                }
                S = !1;
                try {
                  var b = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), S = !0, new e();
                } finally {
                  S && (b !== void 0 ? Object.defineProperty(e.prototype, "props", b) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (A) {
                g = A;
              }
              (S = e()) && typeof S.catch == "function" && S.catch(function() {
              });
            }
          } catch (A) {
            if (A && g && typeof A.stack == "string")
              return [A.stack, g.stack];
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
      var s = t.DetermineComponentFrameRoot(), o = s[0], r = s[1];
      if (o && r) {
        var u = o.split(`
`), v = r.split(`
`);
        for (i = t = 0; t < u.length && !u[t].includes("DetermineComponentFrameRoot"); )
          t++;
        for (; i < v.length && !v[i].includes(
          "DetermineComponentFrameRoot"
        ); )
          i++;
        if (t === u.length || i === v.length)
          for (t = u.length - 1, i = v.length - 1; 1 <= t && 0 <= i && u[t] !== v[i]; )
            i--;
        for (; 1 <= t && 0 <= i; t--, i--)
          if (u[t] !== v[i]) {
            if (t !== 1 || i !== 1)
              do
                if (t--, i--, 0 > i || u[t] !== v[i]) {
                  var k = `
` + u[t].replace(" at new ", " at ");
                  return e.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", e.displayName)), k;
                }
              while (1 <= t && 0 <= i);
            break;
          }
      }
    } finally {
      Zo = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? xn(n) : "";
  }
  function Qw(e, a) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return xn(e.type);
      case 16:
        return xn("Lazy");
      case 13:
        return e.child !== a && a !== null ? xn("Suspense Fallback") : xn("Suspense");
      case 19:
        return xn("SuspenseList");
      case 0:
      case 15:
        return Xo(e.type, !1);
      case 11:
        return Xo(e.type.render, !1);
      case 1:
        return Xo(e.type, !0);
      case 31:
        return xn("Activity");
      case 30:
        return xn("ViewTransition");
      default:
        return "";
    }
  }
  function _c(e) {
    try {
      var a = "", n = null;
      do
        a += Qw(e, n), n = e, e = e.return;
      while (e);
      return a;
    } catch (t) {
      return `
Error generating stack: ` + t.message + `
` + t.stack;
    }
  }
  var Jo = Object.prototype.hasOwnProperty, Io = c.unstable_scheduleCallback, Fo = c.unstable_cancelCallback, Gw = c.unstable_shouldYield, Kw = c.unstable_requestPaint, ha = c.unstable_now, Vw = c.unstable_getCurrentPriorityLevel, Uc = c.unstable_ImmediatePriority, Lc = c.unstable_UserBlockingPriority, ps = c.unstable_NormalPriority, Pw = c.unstable_LowPriority, qc = c.unstable_IdlePriority, $w = c.log, Zw = c.unstable_setDisableYieldValue, gi = null, pa = null;
  function Sn(e) {
    if (typeof $w == "function" && Zw(e), pa && typeof pa.setStrictMode == "function")
      try {
        pa.setStrictMode(gi, e);
      } catch {
      }
  }
  var ga = Math.clz32 ? Math.clz32 : Iw, Xw = Math.log, Jw = Math.LN2;
  function Iw(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Xw(e) / Jw | 0) | 0;
  }
  var gs = 256, ms = 262144, vs = 4194304;
  function In(e) {
    var a = e & 42;
    if (a !== 0) return a;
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
  function ys(e, a, n) {
    var t = e.pendingLanes;
    if (t === 0) return 0;
    var i = 0, s = e.suspendedLanes, o = e.pingedLanes;
    e = e.warmLanes;
    var r = t & 134217727;
    return r !== 0 ? (t = r & ~s, t !== 0 ? i = In(t) : (o &= r, o !== 0 ? i = In(o) : n || (n = r & ~e, n !== 0 && (i = In(n))))) : (r = t & ~s, r !== 0 ? i = In(r) : o !== 0 ? i = In(o) : n || (n = t & ~e, n !== 0 && (i = In(n)))), i === 0 ? 0 : a !== 0 && a !== i && (a & s) === 0 && (s = i & -i, n = a & -a, s >= n || s === 32 && (n & 4194048) !== 0) ? a : i;
  }
  function mi(e, a) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & a) === 0;
  }
  function Hc(e, a) {
    (a & 8) !== 0 && (a |= a & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= a; 0 < n; ) {
        var t = 31 - ga(n), i = 1 << t;
        a |= e[t], n &= ~i;
      }
    return a;
  }
  function Fw(e, a) {
    switch (e) {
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
  function Yc() {
    var e = vs;
    return vs <<= 1, (vs & 62914560) === 0 && (vs = 4194304), e;
  }
  function Wo(e) {
    for (var a = [], n = 0; 31 > n; n++) a.push(e);
    return a;
  }
  function vi(e, a) {
    e.pendingLanes |= a, a !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Ww(e, a, n, t, i, s) {
    var o = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var r = e.entanglements, u = e.expirationTimes, v = e.hiddenUpdates;
    for (n = o & ~n; 0 < n; ) {
      var k = 31 - ga(n), S = 1 << k;
      r[k] = 0, u[k] = -1;
      var g = v[k];
      if (g !== null)
        for (v[k] = null, k = 0; k < g.length; k++) {
          var b = g[k];
          b !== null && (b.lane &= -536870913);
        }
      n &= ~S;
    }
    t !== 0 && Qc(e, t, 0), s !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= s & ~(o & ~a));
  }
  function Qc(e, a, n) {
    e.pendingLanes |= a, e.suspendedLanes &= ~a;
    var t = 31 - ga(a);
    e.entangledLanes |= a, e.entanglements[t] = e.entanglements[t] | 1073741824 | n & 261930;
  }
  function Gc(e, a) {
    var n = e.entangledLanes |= a;
    for (e = e.entanglements; n; ) {
      var t = 31 - ga(n), i = 1 << t;
      i & a | e[t] & a && (e[t] |= a), n &= ~i;
    }
  }
  function Kc(e, a) {
    var n = a & -a;
    return n = (n & 42) !== 0 ? 1 : er(n), (n & (e.suspendedLanes | a)) !== 0 ? 0 : n;
  }
  function er(e) {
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
  function ar(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Vc() {
    var e = V.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Wh(e.type));
  }
  function Pc(e, a) {
    var n = V.p;
    try {
      return V.p = e, a();
    } finally {
      V.p = n;
    }
  }
  var on = Math.random().toString(36).slice(2), Ye = "__reactFiber$" + on, sa = "__reactProps$" + on, Ct = "__reactContainer$" + on, $c = "__reactEvents$" + on, e1 = "__reactListeners$" + on, a1 = "__reactHandles$" + on, Zc = "__reactResources$" + on, yi = "__reactMarker$" + on, bs = "__reactLoad$" + on;
  function ks(e) {
    delete e[Ye], delete e[sa], delete e[e1], delete e[a1];
  }
  function Fn(e) {
    var a;
    if (a = e[Ye]) return a;
    for (var n = e.parentNode; n; ) {
      if (a = n[Ct] || n[Ye]) {
        if (n = a.alternate, a.child !== null || n !== null && n.child !== null)
          for (e = Mh(e); e !== null; ) {
            if (n = e[Ye]) return n;
            e = Mh(e);
          }
        return a;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Tt(e) {
    if (e = e[Ye] || e[Ct]) {
      var a = e.tag;
      if (a === 5 || a === 6 || a === 13 || a === 31 || a === 26 || a === 27 || a === 3)
        return e;
    }
    return null;
  }
  function bi(e) {
    var a = e.tag;
    if (a === 5 || a === 26 || a === 27 || a === 6) return e.stateNode;
    throw Error(d(33));
  }
  function Rt(e) {
    var a = e[Zc];
    return a || (a = e[Zc] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), a;
  }
  function _e(e) {
    e[yi] = !0;
  }
  function Xc(e) {
    e[bs] = void 0;
  }
  var Jc = /* @__PURE__ */ new Set(), Ic = {};
  function Wn(e, a) {
    At(e, a), At(e + "Capture", a);
  }
  function At(e, a) {
    for (Ic[e] = a, e = 0; e < a.length; e++)
      Jc.add(a[e]);
  }
  var n1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Fc = {}, Wc = {};
  function t1(e) {
    return Jo.call(Wc, e) ? !0 : Jo.call(Fc, e) ? !1 : n1.test(e) ? Wc[e] = !0 : (Fc[e] = !0, !1);
  }
  var re = !1;
  function eu() {
    var e = re;
    return re = !1, e;
  }
  function ws(e, a, n) {
    if (t1(a))
      if (n === null) e.removeAttribute(a);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(a);
            return;
          case "boolean":
            var t = a.toLowerCase().slice(0, 5);
            if (t !== "data-" && t !== "aria-") {
              e.removeAttribute(a);
              return;
            }
        }
        e.setAttribute(a, n);
      }
  }
  function xs(e, a, n) {
    if (n === null) e.removeAttribute(a);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttribute(a, n);
    }
  }
  function rn(e, a, n, t) {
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
      e.setAttributeNS(a, n, t);
    }
  }
  function ma(e) {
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
  function au(e) {
    var a = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (a === "checkbox" || a === "radio");
  }
  function i1(e, a, n) {
    var t = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      a
    );
    if (!e.hasOwnProperty(a) && typeof t < "u" && typeof t.get == "function" && typeof t.set == "function") {
      var i = t.get, s = t.set;
      return Object.defineProperty(e, a, {
        configurable: !0,
        get: function() {
          return i.call(this);
        },
        set: function(o) {
          n = "" + o, s.call(this, o);
        }
      }), Object.defineProperty(e, a, {
        enumerable: t.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(o) {
          n = "" + o;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[a];
        }
      };
    }
  }
  function nr(e) {
    if (!e._valueTracker) {
      var a = au(e) ? "checked" : "value";
      e._valueTracker = i1(
        e,
        a,
        "" + e[a]
      );
    }
  }
  function nu(e) {
    if (!e) return !1;
    var a = e._valueTracker;
    if (!a) return !0;
    var n = a.getValue(), t = "";
    return e && (t = au(e) ? e.checked ? "true" : "false" : e.value), e = t, e !== n ? (a.setValue(e), !0) : !1;
  }
  var s1 = /[\n"\\]/g;
  function Ra(e) {
    return e.replace(
      s1,
      function(a) {
        return "\\" + a.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function tr(e, a, n, t, i, s, o, r) {
    e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), a != null ? o === "number" ? (a === 0 && e.value === "" || e.value != a) && (e.value = "" + ma(a)) : e.value !== "" + ma(a) && (e.value = "" + ma(a)) : o !== "submit" && o !== "reset" || e.removeAttribute("value"), a != null ? o === "number" && e.value == a ? ir(e, ma(e.value)) : ir(e, ma(a)) : n != null ? ir(e, ma(n)) : t != null && e.removeAttribute("value"), i == null && s != null && (e.defaultChecked = !!s), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" ? e.name = "" + ma(r) : e.removeAttribute("name");
  }
  function tu(e, a, n, t, i, s, o, r) {
    if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.type = s), a != null || n != null) {
      if (!(s !== "submit" && s !== "reset" || a != null)) {
        nr(e);
        return;
      }
      n = n != null ? "" + ma(n) : "", a = a != null ? "" + ma(a) : n, r || a === e.value || (e.value = a), e.defaultValue = a;
    }
    t = t ?? i, t = typeof t != "function" && typeof t != "symbol" && !!t, e.checked = r ? e.checked : !!t, e.defaultChecked = !!t, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), nr(e);
  }
  function ir(e, a) {
    e.defaultValue !== "" + a && (e.defaultValue = "" + a);
  }
  function Et(e, a, n, t) {
    if (e = e.options, a) {
      a = {};
      for (var i = 0; i < n.length; i++)
        a["$" + n[i]] = !0;
      for (n = 0; n < e.length; n++)
        i = a.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && t && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + ma(n), a = null, i = 0; i < e.length; i++) {
        if (e[i].value === n) {
          e[i].selected = !0, t && (e[i].defaultSelected = !0);
          return;
        }
        a !== null || e[i].disabled || (a = e[i]);
      }
      a !== null && (a.selected = !0);
    }
  }
  function iu(e, a, n) {
    if (a != null && (a = "" + ma(a), a !== e.value && (e.value = a), n == null)) {
      e.defaultValue !== a && (e.defaultValue = a);
      return;
    }
    e.defaultValue = n != null ? "" + ma(n) : "";
  }
  function su(e, a, n, t) {
    if (a == null) {
      if (t != null) {
        if (n != null) throw Error(d(92));
        if (ce(t)) {
          if (1 < t.length) throw Error(d(93));
          t = t[0];
        }
        n = t;
      }
      n == null && (n = ""), a = n;
    }
    n = ma(a), e.defaultValue = n, t = e.textContent, t === n && t !== "" && t !== null && (e.value = t), nr(e);
  }
  function Dt(e, a) {
    if (a) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = a;
        return;
      }
    }
    e.textContent = a;
  }
  var o1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function ou(e, a, n) {
    var t = a.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? t ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "" : t ? e.setProperty(a, n) : typeof n != "number" || n === 0 || o1.has(a) ? a === "float" ? e.cssFloat = n : e[a] = ("" + n).trim() : e[a] = n + "px";
  }
  function ru(e, a, n) {
    if (a != null && typeof a != "object")
      throw Error(d(62));
    if (e = e.style, n != null) {
      for (var t in n)
        !n.hasOwnProperty(t) || a != null && a.hasOwnProperty(t) || (t.indexOf("--") === 0 ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "", re = !0);
      for (var i in a)
        t = a[i], a.hasOwnProperty(i) && n[i] !== t && (ou(e, i, t), re = !0);
    } else
      for (var s in a)
        a.hasOwnProperty(s) && ou(e, s, a[s]);
  }
  function sr(e) {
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
  var r1 = /* @__PURE__ */ new Map([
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
  ]), l1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ss(e) {
    return l1.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Pa() {
  }
  var or = null;
  function rr(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Nt = null, jt = null;
  function lu(e) {
    var a = Tt(e);
    if (a && (e = a.stateNode)) {
      var n = e[sa] || null;
      e: switch (e = a.stateNode, a.type) {
        case "input":
          if (tr(
            e,
            n.value,
            n.defaultValue,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name
          ), a = n.name, n.type === "radio" && a != null) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (n = n.querySelectorAll(
              'input[name="' + Ra(
                "" + a
              ) + '"][type="radio"]'
            ), a = 0; a < n.length; a++) {
              var t = n[a];
              if (t !== e && t.form === e.form) {
                var i = t[sa] || null;
                if (!i) throw Error(d(90));
                tr(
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
            for (a = 0; a < n.length; a++)
              t = n[a], t.form === e.form && nu(t);
          }
          break e;
        case "textarea":
          iu(e, n.value, n.defaultValue);
          break e;
        case "select":
          a = n.value, a != null && Et(e, !!n.multiple, a, !1);
      }
    }
  }
  var lr = !1;
  function cu(e, a, n) {
    if (lr) return e(a, n);
    lr = !0;
    try {
      var t = e(a);
      return t;
    } finally {
      if (lr = !1, (Nt !== null || jt !== null) && (zo(), Nt && (a = Nt, e = jt, jt = Nt = null, lu(a), e)))
        for (a = 0; a < e.length; a++) lu(e[a]);
    }
  }
  function ki(e, a) {
    var n = e.stateNode;
    if (n === null) return null;
    var t = n[sa] || null;
    if (t === null) return null;
    n = t[a];
    e: switch (a) {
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
    if (n && typeof n != "function")
      throw Error(
        d(231, a, typeof n)
      );
    return n;
  }
  var ln = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), cr = !1;
  if (ln)
    try {
      var wi = {};
      Object.defineProperty(wi, "passive", {
        get: function() {
          cr = !0;
        }
      }), window.addEventListener("test", wi, wi), window.removeEventListener("test", wi, wi);
    } catch {
      cr = !1;
    }
  var zn = null, ur = null, zs = null;
  function uu() {
    if (zs) return zs;
    var e, a = ur, n = a.length, t, i = "value" in zn ? zn.value : zn.textContent, s = i.length;
    for (e = 0; e < n && a[e] === i[e]; e++) ;
    var o = n - e;
    for (t = 1; t <= o && a[n - t] === i[s - t]; t++) ;
    return zs = i.slice(e, 1 < t ? 1 - t : void 0);
  }
  function Cs(e) {
    var a = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && a === 13 && (e = 13)) : e = a, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ts() {
    return !0;
  }
  function du() {
    return !1;
  }
  function aa(e) {
    function a(n, t, i, s, o) {
      this._reactName = n, this._targetInst = i, this.type = t, this.nativeEvent = s, this.target = o, this.currentTarget = null;
      for (var r in e)
        e.hasOwnProperty(r) && (n = e[r], this[r] = n ? n(s) : s[r]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? Ts : du, this.isPropagationStopped = du, this;
    }
    return K(a.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Ts);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Ts);
      },
      persist: function() {
      },
      isPersistent: Ts
    }), a;
  }
  var Cn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Rs = aa(Cn), xi = K({}, Cn, { view: 0, detail: 0 }), c1 = aa(xi), dr, fr, Si, As = K({}, xi, {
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
    getModifierState: pr,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Si && (Si && e.type === "mousemove" ? (dr = e.screenX - Si.screenX, fr = e.screenY - Si.screenY) : fr = dr = 0, Si = e), dr);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : fr;
    }
  }), fu = aa(As), u1 = K({}, As, { dataTransfer: 0 }), d1 = aa(u1), f1 = K({}, xi, { relatedTarget: 0 }), hr = aa(f1), h1 = K({}, Cn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), p1 = aa(h1), g1 = K({}, Cn, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), m1 = aa(g1), v1 = K({}, Cn, { data: 0 }), hu = aa(v1), y1 = {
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
  }, b1 = {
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
  }, k1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function w1(e) {
    var a = this.nativeEvent;
    return a.getModifierState ? a.getModifierState(e) : (e = k1[e]) ? !!a[e] : !1;
  }
  function pr() {
    return w1;
  }
  var x1 = K({}, xi, {
    key: function(e) {
      if (e.key) {
        var a = y1[e.key] || e.key;
        if (a !== "Unidentified") return a;
      }
      return e.type === "keypress" ? (e = Cs(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? b1[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: pr,
    charCode: function(e) {
      return e.type === "keypress" ? Cs(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Cs(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), S1 = aa(x1), z1 = K({}, As, {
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
  }), pu = aa(z1), C1 = K({}, Cn, { submitter: 0 }), T1 = aa(C1), R1 = K({}, xi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: pr
  }), A1 = aa(R1), E1 = K({}, Cn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), D1 = aa(E1), N1 = K({}, As, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), j1 = aa(N1), M1 = K({}, Cn, {
    newState: 0,
    oldState: 0,
    source: 0
  }), O1 = aa(M1), B1 = [9, 13, 27, 32], gr = ln && "CompositionEvent" in window, zi = null;
  ln && "documentMode" in document && (zi = document.documentMode);
  var _1 = ln && "TextEvent" in window && !zi, gu = ln && (!gr || zi && 8 < zi && 11 >= zi), mu = " ", vu = !1;
  function yu(e, a) {
    switch (e) {
      case "keyup":
        return B1.indexOf(a.keyCode) !== -1;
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
  function bu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Mt = !1;
  function U1(e, a) {
    switch (e) {
      case "compositionend":
        return bu(a);
      case "keypress":
        return a.which !== 32 ? null : (vu = !0, mu);
      case "textInput":
        return e = a.data, e === mu && vu ? null : e;
      default:
        return null;
    }
  }
  function L1(e, a) {
    if (Mt)
      return e === "compositionend" || !gr && yu(e, a) ? (e = uu(), zs = ur = zn = null, Mt = !1, e) : null;
    switch (e) {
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
        return gu && a.locale !== "ko" ? null : a.data;
      default:
        return null;
    }
  }
  var q1 = {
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
  function ku(e) {
    var a = e && e.nodeName && e.nodeName.toLowerCase();
    return a === "input" ? !!q1[e.type] : a === "textarea";
  }
  function wu(e, a, n, t) {
    Nt ? jt ? jt.push(t) : jt = [t] : Nt = t, a = Do(a, "onChange"), 0 < a.length && (n = new Rs(
      "onChange",
      "change",
      null,
      n,
      t
    ), e.push({ event: n, listeners: a }));
  }
  var Ci = null, Ti = null;
  function H1(e) {
    ch(e, 0);
  }
  function Es(e) {
    var a = bi(e);
    if (nu(a)) return e;
  }
  function xu(e, a) {
    if (e === "change") return a;
  }
  var Su = !1;
  if (ln) {
    var mr;
    if (ln) {
      var vr = "oninput" in document;
      if (!vr) {
        var zu = document.createElement("div");
        zu.setAttribute("oninput", "return;"), vr = typeof zu.oninput == "function";
      }
      mr = vr;
    } else mr = !1;
    Su = mr && (!document.documentMode || 9 < document.documentMode);
  }
  function Cu() {
    Ci && (Ci.detachEvent("onpropertychange", Tu), Ti = Ci = null);
  }
  function Tu(e) {
    if (e.propertyName === "value" && Es(Ti)) {
      var a = [];
      wu(
        a,
        Ti,
        e,
        rr(e)
      ), cu(H1, a);
    }
  }
  function Y1(e, a, n) {
    e === "focusin" ? (Cu(), Ci = a, Ti = n, Ci.attachEvent("onpropertychange", Tu)) : e === "focusout" && Cu();
  }
  function Q1(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Es(Ti);
  }
  function G1(e, a) {
    if (e === "click") return Es(a);
  }
  function K1(e, a) {
    if (e === "input" || e === "change")
      return Es(a);
  }
  function V1(e, a) {
    return e === a && (e !== 0 || 1 / e === 1 / a) || e !== e && a !== a;
  }
  var va = typeof Object.is == "function" ? Object.is : V1;
  function Ri(e, a) {
    if (va(e, a)) return !0;
    if (typeof e != "object" || e === null || typeof a != "object" || a === null)
      return !1;
    var n = Object.keys(e), t = Object.keys(a);
    if (n.length !== t.length) return !1;
    for (t = 0; t < n.length; t++) {
      var i = n[t];
      if (!Jo.call(a, i) || !va(e[i], a[i]))
        return !1;
    }
    return !0;
  }
  function yr(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Ru(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Au(e, a) {
    var n = Ru(e);
    e = 0;
    for (var t; n; ) {
      if (n.nodeType === 3) {
        if (t = e + n.textContent.length, e <= a && t >= a)
          return { node: n, offset: a - e };
        e = t;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = Ru(n);
    }
  }
  function Eu(e, a) {
    return e && a ? e === a ? !0 : e && e.nodeType === 3 ? !1 : a && a.nodeType === 3 ? Eu(e, a.parentNode) : "contains" in e ? e.contains(a) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(a) & 16) : !1 : !1;
  }
  function Du(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var a = yr(e.document); a instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof a.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = a.contentWindow;
      else break;
      a = yr(e.document);
    }
    return a;
  }
  function br(e) {
    var a = e && e.nodeName && e.nodeName.toLowerCase();
    return a && (a === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || a === "textarea" || e.contentEditable === "true");
  }
  var P1 = ln && "documentMode" in document && 11 >= document.documentMode, Ot = null, kr = null, Ai = null, wr = !1;
  function Nu(e, a, n) {
    var t = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    wr || Ot == null || Ot !== yr(t) || (t = Ot, "selectionStart" in t && br(t) ? t = { start: t.selectionStart, end: t.selectionEnd } : (t = (t.ownerDocument && t.ownerDocument.defaultView || window).getSelection(), t = {
      anchorNode: t.anchorNode,
      anchorOffset: t.anchorOffset,
      focusNode: t.focusNode,
      focusOffset: t.focusOffset
    }), Ai && Ri(Ai, t) || (Ai = t, t = Do(kr, "onSelect"), 0 < t.length && (a = new Rs(
      "onSelect",
      "select",
      null,
      a,
      n
    ), e.push({ event: a, listeners: t }), a.target = Ot)));
  }
  function et(e, a) {
    var n = {};
    return n[e.toLowerCase()] = a.toLowerCase(), n["Webkit" + e] = "webkit" + a, n["Moz" + e] = "moz" + a, n;
  }
  var Bt = {
    animationend: et("Animation", "AnimationEnd"),
    animationiteration: et("Animation", "AnimationIteration"),
    animationstart: et("Animation", "AnimationStart"),
    transitionrun: et("Transition", "TransitionRun"),
    transitionstart: et("Transition", "TransitionStart"),
    transitioncancel: et("Transition", "TransitionCancel"),
    transitionend: et("Transition", "TransitionEnd")
  }, xr = {}, ju = {};
  ln && (ju = document.createElement("div").style, "AnimationEvent" in window || (delete Bt.animationend.animation, delete Bt.animationiteration.animation, delete Bt.animationstart.animation), "TransitionEvent" in window || delete Bt.transitionend.transition);
  function at(e) {
    if (xr[e]) return xr[e];
    if (!Bt[e]) return e;
    var a = Bt[e], n;
    for (n in a)
      if (a.hasOwnProperty(n) && n in ju)
        return xr[e] = a[n];
    return e;
  }
  var Mu = at("animationend"), Ou = at("animationiteration"), Bu = at("animationstart"), $1 = at("transitionrun"), Z1 = at("transitionstart"), X1 = at("transitioncancel"), _u = at("transitionend"), Uu = /* @__PURE__ */ new Map(), Sr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Sr.push("scrollEnd");
  function Ua(e, a) {
    Uu.set(e, a), Wn(a, [e]);
  }
  var J1 = 0;
  function cn(e, a) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (a.autoName !== null) return a.autoName;
    e = Ya.identifierPrefix;
    var n = J1++;
    return e = "_" + e + "t_" + n.toString(32) + "_", a.autoName = e;
  }
  function Lu(e) {
    if (e == null || typeof e == "string")
      return e;
    var a = null, n = ai;
    if (n !== null)
      for (var t = 0; t < n.length; t++) {
        var i = e[n[t]];
        if (i != null) {
          if (i === "none") return "none";
          a = a == null ? i : a + (" " + i);
        }
      }
    return a ?? e.default;
  }
  function un(e, a) {
    return e = Lu(e), a = Lu(a), a == null ? e === "auto" ? null : e : a === "auto" ? null : a;
  }
  var Ds = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var a = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(a)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, Aa = [], _t = 0, zr = 0;
  function Ns() {
    for (var e = _t, a = zr = _t = 0; a < e; ) {
      var n = Aa[a];
      Aa[a++] = null;
      var t = Aa[a];
      Aa[a++] = null;
      var i = Aa[a];
      Aa[a++] = null;
      var s = Aa[a];
      if (Aa[a++] = null, t !== null && i !== null) {
        var o = t.pending;
        o === null ? i.next = i : (i.next = o.next, o.next = i), t.pending = i;
      }
      s !== 0 && qu(n, i, s);
    }
  }
  function js(e, a, n, t) {
    Aa[_t++] = e, Aa[_t++] = a, Aa[_t++] = n, Aa[_t++] = t, zr |= t, e.lanes |= t, e = e.alternate, e !== null && (e.lanes |= t);
  }
  function Cr(e, a, n, t) {
    return js(e, a, n, t), Ms(e);
  }
  function nt(e, a) {
    return js(e, null, null, a), Ms(e);
  }
  function qu(e, a, n) {
    e.lanes |= n;
    var t = e.alternate;
    t !== null && (t.lanes |= n);
    for (var i = !1, s = e.return; s !== null; )
      s.childLanes |= n, t = s.alternate, t !== null && (t.childLanes |= n), s.tag === 22 && (e = s.stateNode, e === null || e._visibility & 1 || (i = !0)), e = s, s = s.return;
    return e.tag === 3 ? (s = e.stateNode, i && a !== null && (i = 31 - ga(n), e = s.hiddenUpdates, t = e[i], t === null ? e[i] = [a] : t.push(a), a.lane = n | 536870912), s) : null;
  }
  function Ms(e) {
    if (50 < Ji)
      throw Ji = 0, So = null, Error(d(185));
    for (var a = e.return; a !== null; )
      e = a, a = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Ut = {};
  function I1(e, a, n, t) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = a, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = t, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function oa(e, a, n, t) {
    return new I1(e, a, n, t);
  }
  function Tr(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function dn(e, a) {
    var n = e.alternate;
    return n === null ? (n = oa(
      e.tag,
      a,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = a, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, a = e.dependencies, n.dependencies = a === null ? null : { lanes: a.lanes, firstContext: a.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function Hu(e, a) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = a, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, a = n.dependencies, e.dependencies = a === null ? null : {
      lanes: a.lanes,
      firstContext: a.firstContext
    }), e;
  }
  function Os(e, a, n, t, i, s) {
    var o = 0;
    if (t = e, typeof t == "function") Tr(t) && (o = 1);
    else if (typeof t == "string")
      o = CS(
        e,
        n,
        Va.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (t) {
        case Be:
          return e = oa(31, n, a, i), e.elementType = Be, e.lanes = s, e;
        case Je:
          return tt(n.children, i, s, a);
        case ea:
          o = 8, i |= 24;
          break;
        case Ta:
          return e = oa(12, n, a, i | 2), e.elementType = Ta, e.lanes = s, e;
        case Y:
          return e = oa(13, n, a, i), e.elementType = Y, e.lanes = s, e;
        case Q:
          return e = oa(19, n, a, i), e.elementType = Q, e.lanes = s, e;
        case _a:
        case h:
          return e = i | 32, e = oa(30, n, a, e), e.elementType = h, e.lanes = s, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case H:
                o = 10;
                break e;
              case Ga:
                o = 9;
                break e;
              case D:
                o = 11;
                break e;
              case le:
                o = 14;
                break e;
              case se:
                o = 16, t = null;
                break e;
            }
          o = 29, n = Error(
            d(130, e === null ? "null" : typeof e, "")
          ), t = null;
      }
    return a = oa(o, n, a, i), a.elementType = e, a.type = t, a.lanes = s, a;
  }
  function tt(e, a, n, t) {
    return e = oa(7, e, t, a), e.lanes = n, e;
  }
  function Rr(e, a, n) {
    return e = oa(6, e, null, a), e.lanes = n, e;
  }
  function Yu(e) {
    var a = oa(18, null, null, 0);
    return a.stateNode = e, a;
  }
  function Ar(e, a, n) {
    return a = oa(
      4,
      e.children !== null ? e.children : [],
      e.key,
      a
    ), a.lanes = n, a.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, a;
  }
  var Qu = /* @__PURE__ */ new WeakMap();
  function Ea(e, a) {
    if (typeof e == "object" && e !== null) {
      var n = Qu.get(e);
      return n !== void 0 ? n : (a = {
        value: e,
        source: a,
        stack: _c(a)
      }, Qu.set(e, a), a);
    }
    return {
      value: e,
      source: a,
      stack: _c(a)
    };
  }
  var Lt = [], qt = 0, Bs = null, Ei = 0, Da = [], Na = 0, Tn = null, $a = 1, Za = "";
  function fn(e, a) {
    Lt[qt++] = Ei, Lt[qt++] = Bs, Bs = e, Ei = a;
  }
  function Gu(e, a, n) {
    Da[Na++] = $a, Da[Na++] = Za, Da[Na++] = Tn, Tn = e;
    var t = $a;
    e = Za;
    var i = 32 - ga(t) - 1;
    t &= ~(1 << i), n += 1;
    var s = 32 - ga(a) + i;
    if (30 < s) {
      var o = i - i % 5;
      s = (t & (1 << o) - 1).toString(32), t >>= o, i -= o, $a = 1 << 32 - ga(a) + i | n << i | t, Za = s + e;
    } else
      $a = 1 << s | n << i | t, Za = e;
  }
  function _s(e) {
    e.return !== null && (fn(e, 1), Gu(e, 1, 0));
  }
  function Er(e) {
    for (; e === Bs; )
      Bs = Lt[--qt], Lt[qt] = null, Ei = Lt[--qt], Lt[qt] = null;
    for (; e === Tn; )
      Tn = Da[--Na], Da[Na] = null, Za = Da[--Na], Da[Na] = null, $a = Da[--Na], Da[Na] = null;
  }
  function Ku(e, a) {
    Da[Na++] = $a, Da[Na++] = Za, Da[Na++] = Tn, $a = a.id, Za = a.overflow, Tn = e;
  }
  var Ue = null, we = null, J = !1, Rn = null, ja = !1, Dr = Error(d(519));
  function An(e) {
    var a = Error(
      d(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Di(Ea(a, e)), Dr;
  }
  function Vu(e) {
    var a = e.stateNode, n = e.type, t = e.memoizedProps;
    switch (a[Ye] = e, a[sa] = t, n) {
      case "dialog":
        W("cancel", a), W("close", a);
        break;
      case "iframe":
      case "object":
      case "embed":
        W("load", a);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Fi.length; n++)
          W(Fi[n], a);
        break;
      case "source":
        W("error", a);
        break;
      case "img":
      case "image":
      case "link":
        W("error", a), W("load", a);
        break;
      case "details":
        W("toggle", a);
        break;
      case "input":
        W("invalid", a), tu(
          a,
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
        W("invalid", a);
        break;
      case "textarea":
        W("invalid", a), su(a, t.value, t.defaultValue, t.children);
    }
    n = t.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || a.textContent === "" + n || t.suppressHydrationWarning === !0 || hh(a.textContent, n) ? (t.popover != null && (W("beforetoggle", a), W("toggle", a)), t.onScroll != null && W("scroll", a), t.onScrollEnd != null && W("scrollend", a), t.onClick != null && (a.onclick = Pa), a = !0) : a = !1, a || An(e, !0);
  }
  function Us(e) {
    for (Ue = e.return; Ue; )
      switch (Ue.tag) {
        case 5:
        case 31:
        case 13:
          ja = !1;
          return;
        case 27:
        case 3:
          ja = !0;
          return;
        default:
          Ue = Ue.return;
      }
  }
  function Ht(e) {
    if (e !== Ue) return !1;
    if (!J) return Us(e), J = !0, !1;
    var a = e.tag, n;
    if ((n = a !== 3 && a !== 27) && ((n = a === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || oc(e.type, e.memoizedProps)), n = !n), n && we && An(e), Us(e), a === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(d(317));
      we = jh(e);
    } else if (a === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(d(317));
      we = jh(e);
    } else
      a === 27 ? (a = we, Kn(e.type) ? (e = gc, gc = null, we = e) : we = a) : we = Ue ? Oa(e.stateNode.nextSibling) : null;
    return !0;
  }
  function it() {
    we = Ue = null, J = !1;
  }
  function Nr() {
    var e = Rn;
    return e !== null && (ca === null ? ca = e : ca.push.apply(
      ca,
      e
    ), Rn = null), e;
  }
  function Di(e) {
    Rn === null ? Rn = [e] : Rn.push(e);
  }
  var jr = Ka(null), st = null, hn = null;
  function En(e, a, n) {
    ke(jr, a._currentValue), a._currentValue = n;
  }
  function pn(e) {
    e._currentValue = jr.current, He(jr);
  }
  function Ls(e, a, n) {
    for (; e !== null; ) {
      var t = e.alternate;
      if ((e.childLanes & a) !== a ? (e.childLanes |= a, t !== null && (t.childLanes |= a)) : t !== null && (t.childLanes & a) !== a && (t.childLanes |= a), e === n) break;
      e = e.return;
    }
  }
  function Mr(e, a, n, t) {
    var i = e.child;
    for (i !== null && (i.return = e); i !== null; ) {
      var s = i.dependencies;
      if (s !== null) {
        var o = i.child;
        s = s.firstContext;
        e: for (; s !== null; ) {
          var r = s;
          s = i;
          for (var u = 0; u < a.length; u++)
            if (r.context === a[u]) {
              s.lanes |= n, r = s.alternate, r !== null && (r.lanes |= n), Ls(
                s.return,
                n,
                e
              ), t || (o = null);
              break e;
            }
          s = r.next;
        }
      } else if (i.tag === 18) {
        if (o = i.return, o === null) throw Error(d(341));
        o.lanes |= n, s = o.alternate, s !== null && (s.lanes |= n), Ls(o, n, e), o = null;
      } else
        i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= n, o = i.alternate, o !== null && (o.lanes |= n), Ls(
          i.return,
          n,
          e
        ), o = i.child, o = o !== null ? o.sibling : null) : o = i.child;
      if (o !== null) o.return = i;
      else
        for (o = i; o !== null; ) {
          if (o === e) {
            o = null;
            break;
          }
          if (i = o.sibling, i !== null) {
            i.return = o.return, o = i;
            break;
          }
          o = o.return;
        }
      i = o;
    }
  }
  function ot(e, a, n, t) {
    e = null;
    for (var i = a, s = !1; i !== null; ) {
      if (!s) {
        if ((i.flags & 524288) !== 0) s = !0;
        else if ((i.flags & 262144) !== 0) break;
      }
      if (i.tag === 10) {
        var o = i.alternate;
        if (o === null) throw Error(d(387));
        if (o = o.memoizedProps, o !== null) {
          var r = i.type;
          va(i.pendingProps.value, o.value) || (e !== null ? e.push(r) : e = [r]);
        }
      } else if (i === ds.current) {
        if (o = i.alternate, o === null) throw Error(d(387));
        o.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push(di) : e = [di]);
      }
      i = i.return;
    }
    return e !== null && Mr(
      a,
      e,
      n,
      t
    ), a.flags |= 262144, e !== null;
  }
  function qs(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!va(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function rt(e) {
    st = e, hn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Qe(e) {
    return Pu(st, e);
  }
  function Hs(e, a) {
    return st === null && rt(e), Pu(e, a);
  }
  function Pu(e, a) {
    var n = a._currentValue;
    if (a = { context: a, memoizedValue: n, next: null }, hn === null) {
      if (e === null) throw Error(d(308));
      hn = a, e.dependencies = { lanes: 0, firstContext: a }, e.flags |= 524288;
    } else hn = hn.next = a;
    return n;
  }
  var F1 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], a = this.signal = {
      aborted: !1,
      addEventListener: function(n, t) {
        e.push(t);
      }
    };
    this.abort = function() {
      a.aborted = !0, e.forEach(function(n) {
        return n();
      });
    };
  }, W1 = c.unstable_scheduleCallback, ex = c.unstable_NormalPriority, Ae = {
    $$typeof: H,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Or() {
    return {
      controller: new F1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ni(e) {
    e.refCount--, e.refCount === 0 && W1(ex, function() {
      e.controller.abort();
    });
  }
  function $u(e, a) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < a.length; e++) {
        var t = a[e];
        n.indexOf(t) === -1 && n.push(t);
      }
    }
  }
  var ji = null;
  function ax(e) {
    var a = e.transitionTypes;
    return e.transitionTypes = null, a;
  }
  var Mi = null, Br = 0, lt = 0, Yt = null;
  function nx(e, a) {
    if (Mi === null) {
      var n = Mi = [];
      Br = 0, lt = Il(), Yt = {
        status: "pending",
        value: void 0,
        then: function(t) {
          n.push(t);
        }
      };
    }
    return Br++, a.then(Zu, Zu), a;
  }
  function Zu() {
    if (--Br === 0 && (ji = null, Mi !== null)) {
      Yt !== null && (Yt.status = "fulfilled");
      var e = Mi;
      Mi = null, lt = 0, Yt = null;
      for (var a = 0; a < e.length; a++) (0, e[a])();
    }
  }
  function tx(e, a) {
    var n = [], t = {
      status: "pending",
      value: null,
      reason: null,
      then: function(i) {
        n.push(i);
      }
    };
    return e.then(
      function() {
        t.status = "fulfilled", t.value = a;
        for (var i = 0; i < n.length; i++) (0, n[i])(a);
      },
      function(i) {
        for (t.status = "rejected", t.reason = i, i = 0; i < n.length; i++)
          (0, n[i])(void 0);
      }
    ), t;
  }
  var Xu = _.S;
  _.S = function(e, a) {
    if (Qf = ha(), typeof a == "object" && a !== null && typeof a.then == "function" && nx(e, a), ji !== null)
      for (var n = si; n !== null; )
        $u(n, ji), n = n.next;
    if (n = e.types, n !== null) {
      for (var t = si; t !== null; )
        $u(t, n), t = t.next;
      if (lt !== 0) {
        t = ji, t === null && (t = ji = []);
        for (var i = 0; i < n.length; i++) {
          var s = n[i];
          t.indexOf(s) === -1 && t.push(s);
        }
      }
    }
    Xu !== null && Xu(e, a);
  };
  var ct = Ka(null);
  function _r() {
    var e = ct.current;
    return e !== null ? e : be.pooledCache;
  }
  function Ys(e, a) {
    a === null ? ke(ct, ct.current) : ke(ct, a.pool);
  }
  function Ju() {
    var e = _r();
    return e === null ? null : { parent: Ae._currentValue, pool: e };
  }
  var Qt = Error(d(460)), Ur = Error(d(474)), Qs = Error(d(542)), Gs = { then: function() {
  } };
  function Iu(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Fu(e, a, n) {
    switch (n = e[n], n === void 0 ? e.push(a) : n !== a && (a.then(Pa, Pa), a = n), a.status) {
      case "fulfilled":
        return a.value;
      case "rejected":
        throw e = a.reason, ed(e), e === void 0 && !("reason" in a) ? Error(d(600)) : e;
      default:
        if (typeof a.status == "string") a.then(Pa, Pa);
        else {
          if (e = be, e !== null && 100 < e.shellSuspendCounter)
            throw Error(d(482));
          e = a, e.status = "pending", e.then(
            function(t) {
              if (a.status === "pending") {
                var i = a;
                i.status = "fulfilled", i.value = t;
              }
            },
            function(t) {
              if (a.status === "pending") {
                var i = a;
                i.status = "rejected", i.reason = t;
              }
            }
          );
        }
        switch (a.status) {
          case "fulfilled":
            return a.value;
          case "rejected":
            throw e = a.reason, ed(e), e;
        }
        throw dt = a, Qt;
    }
  }
  function ut(e) {
    try {
      var a = e._init;
      return a(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (dt = n, Qt) : n;
    }
  }
  var dt = null;
  function Wu() {
    if (dt === null) throw Error(d(459));
    var e = dt;
    return dt = null, e;
  }
  function ed(e) {
    if (e === Qt || e === Qs)
      throw Error(d(483));
  }
  var Gt = null, Oi = 0;
  function Ks(e) {
    var a = Oi;
    return Oi += 1, Gt === null && (Gt = []), Fu(Gt, e, a);
  }
  function Dn(e, a) {
    a = a.props.ref, e.ref = a !== void 0 ? a : null;
  }
  function Vs(e, a) {
    throw a.$$typeof === ae ? Error(d(525)) : (e = Object.prototype.toString.call(a), Error(
      d(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(a).join(", ") + "}" : e
      )
    ));
  }
  function ad(e) {
    function a(m, f) {
      if (e) {
        var y = m.deletions;
        y === null ? (m.deletions = [f], m.flags |= 16) : y.push(f);
      }
    }
    function n(m, f) {
      if (!e) return null;
      for (; f !== null; )
        a(m, f), f = f.sibling;
      return null;
    }
    function t(m) {
      for (var f = /* @__PURE__ */ new Map(); m !== null; )
        m.key === null ? f.set(m.index, m) : f.set(m.key, m), m = m.sibling;
      return f;
    }
    function i(m, f) {
      return m = dn(m, f), m.index = 0, m.sibling = null, m;
    }
    function s(m, f, y) {
      return m.index = y, e ? (y = m.alternate, y !== null ? (y = y.index, y < f ? (m.flags |= 2, f) : y) : (m.flags |= 134217730, f)) : (m.flags |= 1048576, f);
    }
    function o(m) {
      return e && m.alternate === null && (m.flags |= 134217730), m;
    }
    function r(m, f, y, x) {
      return f === null || f.tag !== 6 ? (f = Rr(y, m.mode, x), f.return = m, f) : (f = i(f, y), f.return = m, f);
    }
    function u(m, f, y, x) {
      var j = y.type;
      return j === Je ? (m = k(
        m,
        f,
        y.props.children,
        x,
        y.key
      ), Dn(m, y), m) : f !== null && (f.elementType === j || typeof j == "object" && j !== null && j.$$typeof === se && ut(j) === f.type) ? (f = i(f, y.props), Dn(f, y), f.return = m, f) : (f = Os(
        y.type,
        y.key,
        y.props,
        null,
        m.mode,
        x
      ), Dn(f, y), f.return = m, f);
    }
    function v(m, f, y, x) {
      return f === null || f.tag !== 4 || f.stateNode.containerInfo !== y.containerInfo || f.stateNode.implementation !== y.implementation ? (f = Ar(y, m.mode, x), f.return = m, f) : (f = i(f, y.children || []), f.return = m, f);
    }
    function k(m, f, y, x, j) {
      return f === null || f.tag !== 7 ? (f = tt(
        y,
        m.mode,
        x,
        j
      ), f.return = m, f) : (f = i(f, y), f.return = m, f);
    }
    function S(m, f, y) {
      if (typeof f == "string" && f !== "" || typeof f == "number" || typeof f == "bigint")
        return f = Rr(
          "" + f,
          m.mode,
          y
        ), f.return = m, f;
      if (typeof f == "object" && f !== null) {
        switch (f.$$typeof) {
          case fa:
            return y = Os(
              f.type,
              f.key,
              f.props,
              null,
              m.mode,
              y
            ), Dn(y, f), y.return = m, y;
          case We:
            return f = Ar(
              f,
              m.mode,
              y
            ), f.return = m, f;
          case se:
            return f = ut(f), S(m, f, y);
        }
        if (ce(f) || N(f))
          return f = tt(
            f,
            m.mode,
            y,
            null
          ), f.return = m, f;
        if (typeof f.then == "function")
          return S(m, Ks(f), y);
        if (f.$$typeof === H)
          return S(
            m,
            Hs(m, f),
            y
          );
        Vs(m, f);
      }
      return null;
    }
    function g(m, f, y, x) {
      var j = f !== null ? f.key : null;
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return j !== null ? null : r(m, f, "" + y, x);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case fa:
            return y.key === j ? u(m, f, y, x) : null;
          case We:
            return y.key === j ? v(m, f, y, x) : null;
          case se:
            return y = ut(y), g(m, f, y, x);
        }
        if (ce(y) || N(y))
          return j !== null ? null : k(m, f, y, x, null);
        if (typeof y.then == "function")
          return g(
            m,
            f,
            Ks(y),
            x
          );
        if (y.$$typeof === H)
          return g(
            m,
            f,
            Hs(m, y),
            x
          );
        Vs(m, y);
      }
      return null;
    }
    function b(m, f, y, x, j) {
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
        return m = m.get(y) || null, r(f, m, "" + x, j);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case fa:
            return m = m.get(
              x.key === null ? y : x.key
            ) || null, u(f, m, x, j);
          case We:
            return m = m.get(
              x.key === null ? y : x.key
            ) || null, v(f, m, x, j);
          case se:
            return x = ut(x), b(
              m,
              f,
              y,
              x,
              j
            );
        }
        if (ce(x) || N(x))
          return m = m.get(y) || null, k(f, m, x, j, null);
        if (typeof x.then == "function")
          return b(
            m,
            f,
            y,
            Ks(x),
            j
          );
        if (x.$$typeof === H)
          return b(
            m,
            f,
            y,
            Hs(f, x),
            j
          );
        Vs(f, x);
      }
      return null;
    }
    function A(m, f, y, x) {
      for (var j = null, te = null, L = f, G = f = 0, Ne = null; L !== null && G < y.length; G++) {
        L.index > G ? (Ne = L, L = null) : Ne = L.sibling;
        var ie = g(
          m,
          L,
          y[G],
          x
        );
        if (ie === null) {
          L === null && (L = Ne);
          break;
        }
        e && L && ie.alternate === null && a(m, L), f = s(ie, f, G), te === null ? j = ie : te.sibling = ie, te = ie, L = Ne;
      }
      if (G === y.length)
        return n(m, L), J && fn(m, G), j;
      if (L === null) {
        for (; G < y.length; G++)
          L = S(m, y[G], x), L !== null && (f = s(
            L,
            f,
            G
          ), te === null ? j = L : te.sibling = L, te = L);
        return J && fn(m, G), j;
      }
      for (L = t(L); G < y.length; G++)
        Ne = b(
          L,
          m,
          G,
          y[G],
          x
        ), Ne !== null && (e && (ie = Ne.alternate, ie !== null && L.delete(ie.key === null ? G : ie.key)), f = s(
          Ne,
          f,
          G
        ), te === null ? j = Ne : te.sibling = Ne, te = Ne);
      return e && L.forEach(function(Xn) {
        return a(m, Xn);
      }), J && fn(m, G), j;
    }
    function O(m, f, y, x) {
      if (y == null) throw Error(d(151));
      for (var j = null, te = null, L = f, G = f = 0, Ne = null, ie = y.next(); L !== null && !ie.done; G++, ie = y.next()) {
        L.index > G ? (Ne = L, L = null) : Ne = L.sibling;
        var Xn = g(m, L, ie.value, x);
        if (Xn === null) {
          L === null && (L = Ne);
          break;
        }
        e && L && Xn.alternate === null && a(m, L), f = s(Xn, f, G), te === null ? j = Xn : te.sibling = Xn, te = Xn, L = Ne;
      }
      if (ie.done)
        return n(m, L), J && fn(m, G), j;
      if (L === null) {
        for (; !ie.done; G++, ie = y.next())
          ie = S(m, ie.value, x), ie !== null && (f = s(ie, f, G), te === null ? j = ie : te.sibling = ie, te = ie);
        return J && fn(m, G), j;
      }
      for (L = t(L); !ie.done; G++, ie = y.next())
        ie = b(L, m, G, ie.value, x), ie !== null && (e && (Ne = ie.alternate, Ne !== null && L.delete(
          Ne.key === null ? G : Ne.key
        )), f = s(ie, f, G), te === null ? j = ie : te.sibling = ie, te = ie);
      return e && L.forEach(function(US) {
        return a(m, US);
      }), J && fn(m, G), j;
    }
    function X(m, f, y, x) {
      if (typeof y == "object" && y !== null && y.type === Je && y.key === null && y.props.ref === void 0 && (y = y.props.children), typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case fa:
            e: {
              for (var j = y.key; f !== null; ) {
                if (f.key === j) {
                  if (j = y.type, j === Je) {
                    if (f.tag === 7) {
                      n(
                        m,
                        f.sibling
                      ), x = i(
                        f,
                        y.props.children
                      ), Dn(x, y), x.return = m, m = x;
                      break e;
                    }
                  } else if (f.elementType === j || typeof j == "object" && j !== null && j.$$typeof === se && ut(j) === f.type) {
                    n(
                      m,
                      f.sibling
                    ), x = i(f, y.props), Dn(x, y), x.return = m, m = x;
                    break e;
                  }
                  n(m, f);
                  break;
                } else a(m, f);
                f = f.sibling;
              }
              y.type === Je ? (x = tt(
                y.props.children,
                m.mode,
                x,
                y.key
              ), Dn(x, y), x.return = m, m = x) : (x = Os(
                y.type,
                y.key,
                y.props,
                null,
                m.mode,
                x
              ), Dn(x, y), x.return = m, m = x);
            }
            return o(m);
          case We:
            e: {
              for (j = y.key; f !== null; ) {
                if (f.key === j)
                  if (f.tag === 4 && f.stateNode.containerInfo === y.containerInfo && f.stateNode.implementation === y.implementation) {
                    n(
                      m,
                      f.sibling
                    ), x = i(f, y.children || []), x.return = m, m = x;
                    break e;
                  } else {
                    n(m, f);
                    break;
                  }
                else a(m, f);
                f = f.sibling;
              }
              x = Ar(y, m.mode, x), x.return = m, m = x;
            }
            return o(m);
          case se:
            return y = ut(y), X(
              m,
              f,
              y,
              x
            );
        }
        if (ce(y))
          return A(
            m,
            f,
            y,
            x
          );
        if (N(y)) {
          if (j = N(y), typeof j != "function") throw Error(d(150));
          return y = j.call(y), O(
            m,
            f,
            y,
            x
          );
        }
        if (typeof y.then == "function")
          return X(
            m,
            f,
            Ks(y),
            x
          );
        if (y.$$typeof === H)
          return X(
            m,
            f,
            Hs(m, y),
            x
          );
        Vs(m, y);
      }
      return typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint" ? (y = "" + y, f !== null && f.tag === 6 ? (n(m, f.sibling), x = i(f, y), x.return = m, m = x) : (n(m, f), x = Rr(y, m.mode, x), x.return = m, m = x), o(m)) : n(m, f);
    }
    return function(m, f, y, x) {
      try {
        Oi = 0;
        var j = X(
          m,
          f,
          y,
          x
        );
        return Gt = null, j;
      } catch (L) {
        if (L === Qt || L === Qs) throw L;
        var te = oa(29, L, null, m.mode);
        return te.lanes = x, te.return = m, te;
      } finally {
      }
    };
  }
  var ft = ad(!0), nd = ad(!1), Nn = !1;
  function Lr(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function qr(e, a) {
    e = e.updateQueue, a.updateQueue === e && (a.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function jn(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Mn(e, a, n) {
    var t = e.updateQueue;
    if (t === null) return null;
    if (t = t.shared, (ue & 2) !== 0) {
      var i = t.pending;
      return i === null ? a.next = a : (a.next = i.next, i.next = a), t.pending = a, a = Ms(e), qu(e, null, n), a;
    }
    return js(e, t, a, n), Ms(e);
  }
  function Bi(e, a, n) {
    if (a = a.updateQueue, a !== null && (a = a.shared, (n & 4194048) !== 0)) {
      var t = a.lanes;
      t &= e.pendingLanes, n |= t, a.lanes = n, Gc(e, n);
    }
  }
  function Hr(e, a) {
    var n = e.updateQueue, t = e.alternate;
    if (t !== null && (t = t.updateQueue, n === t)) {
      var i = null, s = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var o = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          s === null ? i = s = o : s = s.next = o, n = n.next;
        } while (n !== null);
        s === null ? i = s = a : s = s.next = a;
      } else i = s = a;
      n = {
        baseState: t.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: s,
        shared: t.shared,
        callbacks: t.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = a : e.next = a, n.lastBaseUpdate = a;
  }
  var Yr = !1;
  function _i() {
    if (Yr) {
      var e = Yt;
      if (e !== null) throw e;
    }
  }
  function Ui(e, a, n, t) {
    Yr = !1;
    var i = e.updateQueue;
    Nn = !1;
    var s = i.firstBaseUpdate, o = i.lastBaseUpdate, r = i.shared.pending;
    if (r !== null) {
      i.shared.pending = null;
      var u = r, v = u.next;
      u.next = null, o === null ? s = v : o.next = v, o = u;
      var k = e.alternate;
      k !== null && (k = k.updateQueue, r = k.lastBaseUpdate, r !== o && (r === null ? k.firstBaseUpdate = v : r.next = v, k.lastBaseUpdate = u));
    }
    if (s !== null) {
      var S = i.baseState;
      o = 0, k = v = u = null, r = s;
      do {
        var g = r.lane & -536870913, b = g !== r.lane;
        if (b ? (ne & g) === g : (t & g) === g) {
          g !== 0 && g === lt && (Yr = !0), k !== null && (k = k.next = {
            lane: 0,
            tag: r.tag,
            payload: r.payload,
            callback: null,
            next: null
          });
          e: {
            var A = e, O = r;
            g = a;
            var X = n;
            switch (O.tag) {
              case 1:
                if (A = O.payload, typeof A == "function") {
                  S = A.call(X, S, g);
                  break e;
                }
                S = A;
                break e;
              case 3:
                A.flags = A.flags & -65537 | 128;
              case 0:
                if (A = O.payload, g = typeof A == "function" ? A.call(X, S, g) : A, g == null) break e;
                S = K({}, S, g);
                break e;
              case 2:
                Nn = !0;
            }
          }
          g = r.callback, g !== null && (e.flags |= 64, b && (e.flags |= 8192), b = i.callbacks, b === null ? i.callbacks = [g] : b.push(g));
        } else
          b = {
            lane: g,
            tag: r.tag,
            payload: r.payload,
            callback: r.callback,
            next: null
          }, k === null ? (v = k = b, u = S) : k = k.next = b, o |= g;
        if (r = r.next, r === null) {
          if (r = i.shared.pending, r === null)
            break;
          b = r, r = b.next, b.next = null, i.lastBaseUpdate = b, i.shared.pending = null;
        }
      } while (!0);
      k === null && (u = S), i.baseState = u, i.firstBaseUpdate = v, i.lastBaseUpdate = k, s === null && (i.shared.lanes = 0), Hn |= o, e.lanes = o, e.memoizedState = S;
    }
  }
  function td(e, a) {
    if (typeof e != "function")
      throw Error(d(191, e));
    e.call(a);
  }
  function id(e, a) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        td(n[e], a);
  }
  var On = Ka(null), Ps = Ka(0);
  function sd(e, a) {
    e = bn, ke(Ps, e), ke(On, a), bn = e | a.baseLanes;
  }
  function Qr() {
    ke(Ps, bn), ke(On, On.current);
  }
  function Gr() {
    bn = Ps.current, He(On), He(Ps);
  }
  var Ge = Ka(null), Ie = null;
  function Bn(e) {
    var a = e.alternate;
    ke(Ke, Ke.current & 1), ke(Ge, e), Ie === null && (a === null || On.current !== null || a.memoizedState !== null) && (Ie = e);
  }
  function Kr(e) {
    ke(Ke, Ke.current), ke(Ge, e), Ie === null && (Ie = e);
  }
  function od(e) {
    e.tag === 22 ? (ke(Ke, Ke.current), ke(Ge, e), Ie === null && (Ie = e)) : _n();
  }
  function _n() {
    ke(Ke, Ke.current), ke(Ge, Ge.current);
  }
  function ya(e) {
    He(Ge), Ie === e && (Ie = null), He(Ke);
  }
  var Ke = Ka(0);
  function Li(e, a) {
    ke(Ge, Ge.current), ke(Ke, a);
  }
  function Vr(e) {
    He(Ke), He(Ge), Ie === e && (Ie = null);
  }
  function $s(e) {
    for (var a = e; a !== null; ) {
      if (a.tag === 13) {
        var n = a.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || hc(n) || pc(n)))
          return a;
      } else if (a.tag === 19 && a.memoizedProps.revealOrder !== "independent") {
        if ((a.flags & 128) !== 0) return a;
      } else if (a.child !== null) {
        a.child.return = a, a = a.child;
        continue;
      }
      if (a === e) break;
      for (; a.sibling === null; ) {
        if (a.return === null || a.return === e) return null;
        a = a.return;
      }
      a.sibling.return = a.return, a = a.sibling;
    }
    return null;
  }
  var gn = 0, Z = null, me = null, Ee = null, Zs = !1, Kt = !1, ht = !1, Xs = 0, qi = 0, Vt = null, ix = 0;
  function Ce() {
    throw Error(d(321));
  }
  function Pr(e, a) {
    if (a === null) return !1;
    for (var n = 0; n < a.length && n < e.length; n++)
      if (!va(e[n], a[n])) return !1;
    return !0;
  }
  function $r(e, a, n, t, i, s) {
    return gn = s, Z = a, a.memoizedState = null, a.updateQueue = null, a.lanes = 0, _.H = e === null || e.memoizedState === null ? Gd : Kd, ht = !1, s = n(t, i), ht = !1, Kt && (s = ld(
      a,
      n,
      t,
      i
    )), rd(e), s;
  }
  function rd(e) {
    _.H = no;
    var a = me !== null && me.next !== null;
    if (gn = 0, Ee = me = Z = null, Zs = !1, qi = 0, Vt = null, a) throw Error(d(300));
    e === null || De || (e = e.dependencies, e !== null && qs(e) && (De = !0));
  }
  function ld(e, a, n, t) {
    Z = e;
    var i = 0;
    do {
      if (Kt && (Vt = null), qi = 0, Kt = !1, 25 <= i) throw Error(d(301));
      if (i += 1, Ee = me = null, e.updateQueue != null) {
        var s = e.updateQueue;
        s.lastEffect = null, s.events = null, s.stores = null, s.memoCache != null && (s.memoCache.index = 0);
      }
      _.H = fx, s = a(n, t);
    } while (Kt);
    return s;
  }
  function sx() {
    var e = _.H, a = e.useState()[0];
    return a = typeof a.then == "function" ? Hi(a) : a, e = e.useState()[0], (me !== null ? me.memoizedState : null) !== e && (Z.flags |= 1024), a;
  }
  function Zr() {
    var e = Xs !== 0;
    return Xs = 0, e;
  }
  function Xr(e, a, n) {
    a.updateQueue = e.updateQueue, a.flags &= -2053, e.lanes &= ~n;
  }
  function Jr(e) {
    if (Zs) {
      for (e = e.memoizedState; e !== null; ) {
        var a = e.queue;
        a !== null && (a.pending = null), e = e.next;
      }
      Zs = !1;
    }
    gn = 0, Ee = me = Z = null, Kt = !1, qi = Xs = 0, Vt = null;
  }
  function na() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ee === null ? Z.memoizedState = Ee = e : Ee = Ee.next = e, Ee;
  }
  function Re() {
    if (me === null) {
      var e = Z.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = me.next;
    var a = Ee === null ? Z.memoizedState : Ee.next;
    if (a !== null)
      Ee = a, me = e;
    else {
      if (e === null)
        throw Z.alternate === null ? Error(d(467)) : Error(d(310));
      me = e, e = {
        memoizedState: me.memoizedState,
        baseState: me.baseState,
        baseQueue: me.baseQueue,
        queue: me.queue,
        next: null
      }, Ee === null ? Z.memoizedState = Ee = e : Ee = Ee.next = e;
    }
    return Ee;
  }
  function Js() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Hi(e) {
    var a = qi;
    return qi += 1, Vt === null && (Vt = []), e = Fu(Vt, e, a), a = Z, (Ee === null ? a.memoizedState : Ee.next) === null && (a = a.alternate, _.H = a === null || a.memoizedState === null ? Gd : Kd), e;
  }
  function Is(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Hi(e);
      if (e.$$typeof === p) return;
      if (e.$$typeof === H) return Qe(e);
    }
    throw Error(d(438, String(e)));
  }
  function Ir(e) {
    var a = null, n = Z.updateQueue;
    if (n !== null && (a = n.memoCache), a == null) {
      var t = Z.alternate;
      t !== null && (t = t.updateQueue, t !== null && (t = t.memoCache, t != null && (a = {
        data: t.data.map(function(i) {
          return i.slice();
        }),
        index: 0
      })));
    }
    if (a == null && (a = { data: [], index: 0 }), n === null && (n = Js(), Z.updateQueue = n), n.memoCache = a, n = a.data[a.index], n === void 0)
      for (n = a.data[a.index] = Array(e), t = 0; t < e; t++)
        n[t] = tn;
    return a.index++, n;
  }
  function mn(e, a) {
    return typeof a == "function" ? a(e) : a;
  }
  function Fs(e) {
    var a = Re();
    return Fr(a, me, e);
  }
  function Fr(e, a, n) {
    var t = e.queue;
    if (t === null) throw Error(d(311));
    t.lastRenderedReducer = n;
    var i = e.baseQueue, s = t.pending;
    if (s !== null) {
      if (i !== null) {
        var o = i.next;
        i.next = s.next, s.next = o;
      }
      a.baseQueue = i = s, t.pending = null;
    }
    if (s = e.baseState, i === null) e.memoizedState = s;
    else {
      a = i.next;
      var r = o = null, u = null, v = a, k = !1;
      do {
        var S = v.lane & -536870913;
        if (S !== v.lane ? (ne & S) === S : (gn & S) === S) {
          var g = v.revertLane;
          if (g === 0)
            u !== null && (u = u.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: v.action,
              hasEagerState: v.hasEagerState,
              eagerState: v.eagerState,
              next: null
            }), S === lt && (k = !0);
          else if ((gn & g) === g) {
            v = v.next, g === lt && (k = !0);
            continue;
          } else
            S = {
              lane: 0,
              revertLane: v.revertLane,
              gesture: null,
              action: v.action,
              hasEagerState: v.hasEagerState,
              eagerState: v.eagerState,
              next: null
            }, u === null ? (r = u = S, o = s) : u = u.next = S, Z.lanes |= g, Hn |= g;
          S = v.action, ht && n(s, S), s = v.hasEagerState ? v.eagerState : n(s, S);
        } else
          g = {
            lane: S,
            revertLane: v.revertLane,
            gesture: v.gesture,
            action: v.action,
            hasEagerState: v.hasEagerState,
            eagerState: v.eagerState,
            next: null
          }, u === null ? (r = u = g, o = s) : u = u.next = g, Z.lanes |= S, Hn |= S;
        v = v.next;
      } while (v !== null && v !== a);
      if (u === null ? o = s : u.next = r, !va(s, e.memoizedState) && (De = !0, k && (n = Yt, n !== null)))
        throw n;
      e.memoizedState = s, e.baseState = o, e.baseQueue = u, t.lastRenderedState = s;
    }
    return i === null && (t.lanes = 0), [e.memoizedState, t.dispatch];
  }
  function Wr(e) {
    var a = Re(), n = a.queue;
    if (n === null) throw Error(d(311));
    n.lastRenderedReducer = e;
    var t = n.dispatch, i = n.pending, s = a.memoizedState;
    if (i !== null) {
      n.pending = null;
      var o = i = i.next;
      do
        s = e(s, o.action), o = o.next;
      while (o !== i);
      va(s, a.memoizedState) || (De = !0), a.memoizedState = s, a.baseQueue === null && (a.baseState = s), n.lastRenderedState = s;
    }
    return [s, t];
  }
  function cd(e, a, n) {
    var t = Z, i = Re(), s = J;
    if (s) {
      if (n === void 0) throw Error(d(407));
      n = n();
    } else n = a();
    var o = !va(
      (me || i).memoizedState,
      n
    );
    if (o && (i.memoizedState = n, De = !0), i = i.queue, nl(fd.bind(null, t, i, e), [
      e
    ]), e = i.getSnapshot !== a || o || Ee !== null && (Ee.memoizedState.tag & 1) !== 0, Pt(
      e ? 9 : 8,
      { destroy: void 0 },
      dd.bind(null, t, i, n, a),
      null
    ), e) {
      if (t.flags |= 2048, be === null) throw Error(d(349));
      s || (gn & 127) !== 0 || ud(t, a, n);
    }
    return n;
  }
  function ud(e, a, n) {
    e.flags |= 16384, e = { getSnapshot: a, value: n }, a = Z.updateQueue, a === null ? (a = Js(), Z.updateQueue = a, a.stores = [e]) : (n = a.stores, n === null ? a.stores = [e] : n.push(e));
  }
  function dd(e, a, n, t) {
    a.value = n, a.getSnapshot = t, hd(a) && pd(e);
  }
  function fd(e, a, n) {
    return n(function() {
      hd(a) && pd(e);
    });
  }
  function hd(e) {
    var a = e.getSnapshot;
    e = e.value;
    try {
      var n = a();
      return !va(e, n);
    } catch {
      return !0;
    }
  }
  function pd(e) {
    var a = nt(e, 2);
    a !== null && ua(a, e, 2);
  }
  function el(e) {
    var a = na();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), ht) {
        Sn(!0);
        try {
          n();
        } finally {
          Sn(!1);
        }
      }
    }
    return a.memoizedState = a.baseState = e, a.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: mn,
      lastRenderedState: e
    }, a;
  }
  function gd(e, a, n, t) {
    return e.baseState = n, Fr(
      e,
      me,
      typeof t == "function" ? t : mn
    );
  }
  function ox(e, a, n, t, i) {
    if (ao(e)) throw Error(d(485));
    if (e = a.action, e !== null) {
      var s = {
        payload: i,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(o) {
          s.listeners.push(o);
        }
      };
      _.T !== null ? n(!0) : s.isTransition = !1, t(s), n = a.pending, n === null ? (s.next = a.pending = s, md(a, s)) : (s.next = n.next, a.pending = n.next = s);
    }
  }
  function md(e, a) {
    var n = a.action, t = a.payload, i = e.state;
    if (a.isTransition) {
      var s = _.T, o = {};
      o.types = s !== null ? s.types : null, _.T = o;
      try {
        var r = n(i, t), u = _.S;
        u !== null && u(o, r), vd(e, a, r);
      } catch (v) {
        al(e, a, v);
      } finally {
        s !== null && o.types !== null && (s.types = o.types), _.T = s;
      }
    } else
      try {
        s = n(i, t), vd(e, a, s);
      } catch (v) {
        al(e, a, v);
      }
  }
  function vd(e, a, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(t) {
        yd(e, a, t);
      },
      function(t) {
        return al(e, a, t);
      }
    ) : yd(e, a, n);
  }
  function yd(e, a, n) {
    a.status = "fulfilled", a.value = n, bd(a), e.state = n, a = e.pending, a !== null && (n = a.next, n === a ? e.pending = null : (n = n.next, a.next = n, md(e, n)));
  }
  function al(e, a, n) {
    var t = e.pending;
    if (e.pending = null, t !== null) {
      t = t.next;
      do
        a.status = "rejected", a.reason = n, bd(a), a = a.next;
      while (a !== t);
    }
    e.action = null;
  }
  function bd(e) {
    e = e.listeners;
    for (var a = 0; a < e.length; a++) (0, e[a])();
  }
  function kd(e, a) {
    return a;
  }
  function wd(e, a) {
    if (J) {
      var n = be.formState;
      if (n !== null) {
        e: {
          var t = Z;
          if (J) {
            if (we) {
              a: {
                for (var i = we, s = ja; i.nodeType !== 8; ) {
                  if (!s) {
                    i = null;
                    break a;
                  }
                  if (i = Oa(
                    i.nextSibling
                  ), i === null) {
                    i = null;
                    break a;
                  }
                }
                s = i.data, i = s === "F!" || s === "F" ? i : null;
              }
              if (i) {
                we = Oa(
                  i.nextSibling
                ), t = i.data === "F!";
                break e;
              }
            }
            An(t);
          }
          t = !1;
        }
        t && (a = n[0]);
      }
    }
    return n = na(), n.memoizedState = n.baseState = a, t = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: kd,
      lastRenderedState: a
    }, n.queue = t, n = Hd.bind(
      null,
      Z,
      t
    ), t.dispatch = n, t = el(!1), s = rl.bind(
      null,
      Z,
      !1,
      t.queue
    ), t = na(), i = {
      state: a,
      dispatch: null,
      action: e,
      pending: null
    }, t.queue = i, n = ox.bind(
      null,
      Z,
      i,
      s,
      n
    ), i.dispatch = n, t.memoizedState = e, [a, n, !1];
  }
  function xd(e) {
    var a = Re();
    return Sd(a, me, e);
  }
  function Sd(e, a, n) {
    if (a = Fr(
      e,
      a,
      kd
    )[0], e = Fs(mn)[0], typeof a == "object" && a !== null && typeof a.then == "function")
      try {
        var t = Hi(a);
      } catch (o) {
        throw o === Qt ? Qs : o;
      }
    else t = a;
    a = Re();
    var i = a.queue, s = i.dispatch;
    return n !== a.memoizedState && (Z.flags |= 2048, Pt(
      9,
      { destroy: void 0 },
      rx.bind(null, i, n),
      null
    )), [t, s, e];
  }
  function rx(e, a) {
    e.action = a;
  }
  function zd(e) {
    var a = Re(), n = me;
    if (n !== null)
      return Sd(a, n, e);
    Re(), a = a.memoizedState, n = Re();
    var t = n.queue.dispatch;
    return n.memoizedState = e, [a, t, !1];
  }
  function Pt(e, a, n, t) {
    return e = { tag: e, create: n, deps: t, inst: a, next: null }, a = Z.updateQueue, a === null && (a = Js(), Z.updateQueue = a), n = a.lastEffect, n === null ? a.lastEffect = e.next = e : (t = n.next, n.next = e, e.next = t, a.lastEffect = e), e;
  }
  function Cd() {
    return Re().memoizedState;
  }
  function Ws(e, a, n, t) {
    var i = na();
    Z.flags |= e, i.memoizedState = Pt(
      1 | a,
      { destroy: void 0 },
      n,
      t === void 0 ? null : t
    );
  }
  function eo(e, a, n, t) {
    var i = Re();
    t = t === void 0 ? null : t;
    var s = i.memoizedState.inst;
    me !== null && t !== null && Pr(t, me.memoizedState.deps) ? i.memoizedState = Pt(a, s, n, t) : (Z.flags |= e, i.memoizedState = Pt(
      1 | a,
      s,
      n,
      t
    ));
  }
  function Td(e, a) {
    Ws(8390656, 8, e, a);
  }
  function nl(e, a) {
    eo(2048, 8, e, a);
  }
  function lx(e) {
    Z.flags |= 4;
    var a = Z.updateQueue;
    if (a === null)
      a = Js(), Z.updateQueue = a, a.events = [e];
    else {
      var n = a.events;
      n === null ? a.events = [e] : n.push(e);
    }
  }
  function Rd(e) {
    var a = Re().memoizedState;
    return lx({ ref: a, nextImpl: e }), function() {
      if ((ue & 2) !== 0) throw Error(d(440));
      return a.impl.apply(void 0, arguments);
    };
  }
  function Ad(e, a) {
    return eo(4, 2, e, a);
  }
  function Ed(e, a) {
    return eo(4, 4, e, a);
  }
  function Dd(e, a) {
    if (typeof a == "function") {
      e = e();
      var n = a(e);
      return function() {
        typeof n == "function" ? n() : a(null);
      };
    }
    if (a != null)
      return e = e(), a.current = e, function() {
        a.current = null;
      };
  }
  function Nd(e, a, n) {
    n = n != null ? n.concat([e]) : null, eo(4, 4, Dd.bind(null, a, e), n);
  }
  function tl() {
  }
  function jd(e, a) {
    var n = Re();
    a = a === void 0 ? null : a;
    var t = n.memoizedState;
    return a !== null && Pr(a, t[1]) ? t[0] : (n.memoizedState = [e, a], e);
  }
  function Md(e, a) {
    var n = Re();
    a = a === void 0 ? null : a;
    var t = n.memoizedState;
    if (a !== null && Pr(a, t[1]))
      return t[0];
    if (t = e(), ht) {
      Sn(!0);
      try {
        e();
      } finally {
        Sn(!1);
      }
    }
    return n.memoizedState = [t, a], t;
  }
  function il(e, a, n) {
    return n === void 0 || (gn & 1073741824) !== 0 && (ne & 261930) === 0 ? e.memoizedState = a : (e.memoizedState = n, e = Kf(), Z.lanes |= e, Hn |= e, n);
  }
  function Od(e, a, n, t) {
    return va(n, a) ? n : On.current !== null ? (e = il(e, n, t), va(e, a) || (De = !0), e) : (gn & 106) === 0 || (gn & 1073741824) !== 0 && (ne & 261930) === 0 ? (De = !0, e.memoizedState = n) : (e = Kf(), Z.lanes |= e, Hn |= e, a);
  }
  function Bd(e, a, n, t, i) {
    var s = V.p;
    V.p = s !== 0 && 8 > s ? s : 8;
    var o = _.T, r = {};
    r.types = o !== null ? o.types : null, _.T = r, rl(e, !1, a, n);
    try {
      var u = i(), v = _.S;
      if (v !== null && v(r, u), u !== null && typeof u == "object" && typeof u.then == "function") {
        var k = tx(
          u,
          t
        );
        Yi(
          e,
          a,
          k,
          xa(e)
        );
      } else
        Yi(
          e,
          a,
          t,
          xa(e)
        );
    } catch (S) {
      Yi(
        e,
        a,
        { then: function() {
        }, status: "rejected", reason: S },
        xa()
      );
    } finally {
      V.p = s, o !== null && r.types !== null && (o.types = r.types), _.T = o;
    }
  }
  function cx() {
  }
  function sl(e, a, n, t) {
    if (e.tag !== 5) throw Error(d(476));
    var i = _d(e).queue;
    Bd(
      e,
      i,
      a,
      sn,
      n === null ? cx : function() {
        return Ud(e), n(t);
      }
    );
  }
  function _d(e) {
    var a = e.memoizedState;
    if (a !== null) return a;
    a = {
      memoizedState: sn,
      baseState: sn,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: mn,
        lastRenderedState: sn
      },
      next: null
    };
    var n = {};
    return a.next = {
      memoizedState: n,
      baseState: n,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: mn,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = a, e = e.alternate, e !== null && (e.memoizedState = a), a;
  }
  function Ud(e) {
    var a = _d(e);
    a.next === null && (a = e.alternate.memoizedState), Yi(
      e,
      a.next.queue,
      {},
      xa()
    );
  }
  function ol() {
    return Qe(di);
  }
  function Ld() {
    return Re().memoizedState;
  }
  function qd() {
    return Re().memoizedState;
  }
  function ux(e) {
    for (var a = e.return; a !== null; ) {
      switch (a.tag) {
        case 24:
        case 3:
          var n = xa();
          e = jn(n);
          var t = Mn(a, e, n);
          t !== null && (ua(t, a, n), Bi(t, a, n)), a = { cache: Or() }, e.payload = a;
          return;
      }
      a = a.return;
    }
  }
  function dx(e, a, n) {
    var t = xa();
    n = {
      lane: t,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ao(e) ? Yd(a, n) : (n = Cr(e, a, n, t), n !== null && (ua(n, e, t), Qd(n, a, t)));
  }
  function Hd(e, a, n) {
    var t = xa();
    Yi(e, a, n, t);
  }
  function Yi(e, a, n, t) {
    var i = {
      lane: t,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ao(e)) Yd(a, i);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = a.lastRenderedReducer, s !== null))
        try {
          var o = a.lastRenderedState, r = s(o, n);
          if (i.hasEagerState = !0, i.eagerState = r, va(r, o))
            return js(e, a, i, 0), be === null && Ns(), !1;
        } catch {
        } finally {
        }
      if (n = Cr(e, a, i, t), n !== null)
        return ua(n, e, t), Qd(n, a, t), !0;
    }
    return !1;
  }
  function rl(e, a, n, t) {
    if (t = {
      lane: 2,
      revertLane: Il(),
      gesture: null,
      action: t,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ao(e)) {
      if (a) throw Error(d(479));
    } else
      a = Cr(
        e,
        n,
        t,
        2
      ), a !== null && ua(a, e, 2);
  }
  function ao(e) {
    var a = e.alternate;
    return e === Z || a !== null && a === Z;
  }
  function Yd(e, a) {
    Kt = Zs = !0;
    var n = e.pending;
    n === null ? a.next = a : (a.next = n.next, n.next = a), e.pending = a;
  }
  function Qd(e, a, n) {
    if ((n & 4194048) !== 0) {
      var t = a.lanes;
      t &= e.pendingLanes, n |= t, a.lanes = n, Gc(e, n);
    }
  }
  var no = {
    readContext: Qe,
    use: Is,
    useCallback: Ce,
    useContext: Ce,
    useEffect: Ce,
    useImperativeHandle: Ce,
    useLayoutEffect: Ce,
    useInsertionEffect: Ce,
    useMemo: Ce,
    useReducer: Ce,
    useRef: Ce,
    useState: Ce,
    useDebugValue: Ce,
    useDeferredValue: Ce,
    useTransition: Ce,
    useSyncExternalStore: Ce,
    useId: Ce,
    useHostTransitionStatus: Ce,
    useFormState: Ce,
    useActionState: Ce,
    useOptimistic: Ce,
    useMemoCache: Ce,
    useCacheRefresh: Ce,
    useEffectEvent: Ce
  }, Gd = {
    readContext: Qe,
    use: Is,
    useCallback: function(e, a) {
      return na().memoizedState = [
        e,
        a === void 0 ? null : a
      ], e;
    },
    useContext: Qe,
    useEffect: Td,
    useImperativeHandle: function(e, a, n) {
      n = n != null ? n.concat([e]) : null, Ws(
        4194308,
        4,
        Dd.bind(null, a, e),
        n
      );
    },
    useLayoutEffect: function(e, a) {
      return Ws(4194308, 4, e, a);
    },
    useInsertionEffect: function(e, a) {
      Ws(4, 2, e, a);
    },
    useMemo: function(e, a) {
      var n = na();
      a = a === void 0 ? null : a;
      var t = e();
      if (ht) {
        Sn(!0);
        try {
          e();
        } finally {
          Sn(!1);
        }
      }
      return n.memoizedState = [t, a], t;
    },
    useReducer: function(e, a, n) {
      var t = na();
      if (n !== void 0) {
        var i = n(a);
        if (ht) {
          Sn(!0);
          try {
            n(a);
          } finally {
            Sn(!1);
          }
        }
      } else i = a;
      return t.memoizedState = t.baseState = i, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: i
      }, t.queue = e, e = e.dispatch = dx.bind(
        null,
        Z,
        e
      ), [t.memoizedState, e];
    },
    useRef: function(e) {
      var a = na();
      return e = { current: e }, a.memoizedState = e;
    },
    useState: function(e) {
      e = el(e);
      var a = e.queue, n = Hd.bind(null, Z, a);
      return a.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: tl,
    useDeferredValue: function(e, a) {
      var n = na();
      return il(n, e, a);
    },
    useTransition: function() {
      var e = el(!1);
      return e = Bd.bind(
        null,
        Z,
        e.queue,
        !0,
        !1
      ), na().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, a, n) {
      var t = Z, i = na();
      if (J) {
        if (n === void 0)
          throw Error(d(407));
        n = n();
      } else {
        if (n = a(), be === null)
          throw Error(d(349));
        (ne & 127) !== 0 || ud(t, a, n);
      }
      i.memoizedState = n;
      var s = { value: n, getSnapshot: a };
      return i.queue = s, Td(fd.bind(null, t, s, e), [
        e
      ]), t.flags |= 2048, Pt(
        9,
        { destroy: void 0 },
        dd.bind(
          null,
          t,
          s,
          n,
          a
        ),
        null
      ), n;
    },
    useId: function() {
      var e = na(), a = be.identifierPrefix;
      if (J) {
        var n = Za, t = $a;
        n = (t & ~(1 << 32 - ga(t) - 1)).toString(32) + n, a = "_" + a + "R_" + n, n = Xs++, 0 < n && (a += "H" + n.toString(32)), a += "_";
      } else
        n = ix++, a = "_" + a + "r_" + n.toString(32) + "_";
      return e.memoizedState = a;
    },
    useHostTransitionStatus: ol,
    useFormState: wd,
    useActionState: wd,
    useOptimistic: function(e) {
      var a = na();
      a.memoizedState = a.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return a.queue = n, a = rl.bind(
        null,
        Z,
        !0,
        n
      ), n.dispatch = a, [e, a];
    },
    useMemoCache: Ir,
    useCacheRefresh: function() {
      return na().memoizedState = ux.bind(
        null,
        Z
      );
    },
    useEffectEvent: function(e) {
      var a = na(), n = { impl: e };
      return a.memoizedState = n, function() {
        if ((ue & 2) !== 0)
          throw Error(d(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Kd = {
    readContext: Qe,
    use: Is,
    useCallback: jd,
    useContext: Qe,
    useEffect: nl,
    useImperativeHandle: Nd,
    useInsertionEffect: Ad,
    useLayoutEffect: Ed,
    useMemo: Md,
    useReducer: Fs,
    useRef: Cd,
    useState: function() {
      return Fs(mn);
    },
    useDebugValue: tl,
    useDeferredValue: function(e, a) {
      var n = Re();
      return Od(
        n,
        me.memoizedState,
        e,
        a
      );
    },
    useTransition: function() {
      var e = Fs(mn)[0], a = Re().memoizedState;
      return [
        typeof e == "boolean" ? e : Hi(e),
        a
      ];
    },
    useSyncExternalStore: cd,
    useId: Ld,
    useHostTransitionStatus: ol,
    useFormState: xd,
    useActionState: xd,
    useOptimistic: function(e, a) {
      var n = Re();
      return gd(n, me, e, a);
    },
    useMemoCache: Ir,
    useCacheRefresh: qd,
    useEffectEvent: Rd
  }, fx = {
    readContext: Qe,
    use: Is,
    useCallback: jd,
    useContext: Qe,
    useEffect: nl,
    useImperativeHandle: Nd,
    useInsertionEffect: Ad,
    useLayoutEffect: Ed,
    useMemo: Md,
    useReducer: Wr,
    useRef: Cd,
    useState: function() {
      return Wr(mn);
    },
    useDebugValue: tl,
    useDeferredValue: function(e, a) {
      var n = Re();
      return me === null ? il(n, e, a) : Od(
        n,
        me.memoizedState,
        e,
        a
      );
    },
    useTransition: function() {
      var e = Wr(mn)[0], a = Re().memoizedState;
      return [
        typeof e == "boolean" ? e : Hi(e),
        a
      ];
    },
    useSyncExternalStore: cd,
    useId: Ld,
    useHostTransitionStatus: ol,
    useFormState: zd,
    useActionState: zd,
    useOptimistic: function(e, a) {
      var n = Re();
      return me !== null ? gd(n, me, e, a) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: Ir,
    useCacheRefresh: qd,
    useEffectEvent: Rd
  };
  function ll(e, a, n, t) {
    a = e.memoizedState, n = n(t, a), n = n == null ? a : K({}, a, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var cl = {
    enqueueSetState: function(e, a, n) {
      e = e._reactInternals;
      var t = xa(), i = jn(t);
      i.payload = a, n != null && (i.callback = n), a = Mn(e, i, t), a !== null && (ua(a, e, t), Bi(a, e, t));
    },
    enqueueReplaceState: function(e, a, n) {
      e = e._reactInternals;
      var t = xa(), i = jn(t);
      i.tag = 1, i.payload = a, n != null && (i.callback = n), a = Mn(e, i, t), a !== null && (ua(a, e, t), Bi(a, e, t));
    },
    enqueueForceUpdate: function(e, a) {
      e = e._reactInternals;
      var n = xa(), t = jn(n);
      t.tag = 2, a != null && (t.callback = a), a = Mn(e, t, n), a !== null && (ua(a, e, n), Bi(a, e, n));
    }
  };
  function Vd(e, a, n, t, i, s, o) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(t, s, o) : a.prototype && a.prototype.isPureReactComponent ? !Ri(n, t) || !Ri(i, s) : !0;
  }
  function Pd(e, a, n, t) {
    e = a.state, typeof a.componentWillReceiveProps == "function" && a.componentWillReceiveProps(n, t), typeof a.UNSAFE_componentWillReceiveProps == "function" && a.UNSAFE_componentWillReceiveProps(n, t), a.state !== e && cl.enqueueReplaceState(a, a.state, null);
  }
  function pt(e, a) {
    var n = a;
    if ("ref" in a) {
      n = {};
      for (var t in a)
        t !== "ref" && (n[t] = a[t]);
    }
    if (e = e.defaultProps) {
      n === a && (n = K({}, n));
      for (var i in e)
        n[i] === void 0 && (n[i] = e[i]);
    }
    return n;
  }
  function $d(e) {
    Ds(e);
  }
  function Zd(e) {
    console.error(e);
  }
  function Xd(e) {
    Ds(e);
  }
  function to(e, a) {
    try {
      var n = e.onUncaughtError;
      n(a.value, { componentStack: a.stack });
    } catch (t) {
      setTimeout(function() {
        throw t;
      });
    }
  }
  function Jd(e, a, n) {
    try {
      var t = e.onCaughtError;
      t(n.value, {
        componentStack: n.stack,
        errorBoundary: a.tag === 1 ? a.stateNode : null
      });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function ul(e, a, n) {
    return n = jn(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      to(e, a);
    }, n;
  }
  function Id(e) {
    return e = jn(e), e.tag = 3, e;
  }
  function Fd(e, a, n, t) {
    var i = n.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var s = t.value;
      e.payload = function() {
        return i(s);
      }, e.callback = function() {
        Jd(a, n, t);
      };
    }
    var o = n.stateNode;
    o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
      Jd(a, n, t), typeof i != "function" && (Yn === null ? Yn = /* @__PURE__ */ new Set([this]) : Yn.add(this));
      var r = t.stack;
      this.componentDidCatch(t.value, {
        componentStack: r !== null ? r : ""
      });
    });
  }
  function hx(e, a, n, t, i) {
    if (n.flags |= 32768, t !== null && typeof t == "object" && typeof t.then == "function") {
      if (a = n.alternate, a !== null && ot(
        a,
        n,
        i,
        !0
      ), n = Ge.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return Ie === null ? Co() : n.alternate === null && Te === 0 && (Te = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, t === Gs ? n.flags |= 16384 : (a = n.updateQueue, a === null ? n.updateQueue = /* @__PURE__ */ new Set([t]) : a.add(t), Zl(e, t, i)), !1;
          case 22:
            return n.flags |= 65536, t === Gs ? n.flags |= 16384 : (a = n.updateQueue, a === null ? (a = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([t])
            }, n.updateQueue = a) : (n = a.retryQueue, n === null ? a.retryQueue = /* @__PURE__ */ new Set([t]) : n.add(t)), Zl(e, t, i)), !1;
        }
        throw Error(d(435, n.tag));
      }
      return Zl(e, t, i), Co(), !1;
    }
    if (J)
      return a = Ge.current, a !== null ? ((a.flags & 65536) === 0 && (a.flags |= 256), a.flags |= 65536, a.lanes = i, t !== Dr && (e = Error(d(422), { cause: t }), Di(Ea(e, n)))) : (t !== Dr && (a = Error(d(423), {
        cause: t
      }), Di(
        Ea(a, n)
      )), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, t = Ea(t, n), i = ul(
        e.stateNode,
        t,
        i
      ), Hr(e, i), Te !== 4 && (Te = 2)), !1;
    var s = Error(d(520), { cause: t });
    if (s = Ea(s, n), Xi === null ? Xi = [s] : Xi.push(s), Te !== 4 && (Te = 2), a === null) return !0;
    t = Ea(t, n), n = a;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = i & -i, n.lanes |= e, e = ul(n.stateNode, t, e), Hr(n, e), !1;
        case 1:
          if (a = n.type, s = n.stateNode, (n.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (Yn === null || !Yn.has(s))))
            return n.flags |= 65536, i &= -i, n.lanes |= i, i = Id(i), Fd(
              i,
              e,
              n,
              t
            ), Hr(n, i), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var dl = Error(d(461)), De = !1;
  function Me(e, a, n, t) {
    a.child = e === null ? nd(a, null, n, t) : ft(
      a,
      e.child,
      n,
      t
    );
  }
  function Wd(e, a, n, t, i) {
    n = n.render;
    var s = a.ref;
    if ("ref" in t) {
      var o = {};
      for (var r in t)
        r !== "ref" && (o[r] = t[r]);
    } else o = t;
    return rt(a), t = $r(
      e,
      a,
      n,
      o,
      s,
      i
    ), r = Zr(), e !== null && !De ? (Xr(e, a, i), vn(e, a, i)) : (J && r && _s(a), a.flags |= 1, Me(e, a, t, i), a.child);
  }
  function ef(e, a, n, t, i) {
    if (e === null) {
      var s = n.type;
      return typeof s == "function" && !Tr(s) && s.defaultProps === void 0 && n.compare === null ? (a.tag = 15, a.type = s, af(
        e,
        a,
        s,
        t,
        i
      )) : (e = Os(
        n.type,
        null,
        t,
        a,
        a.mode,
        i
      ), e.ref = a.ref, e.return = a, a.child = e);
    }
    if (s = e.child, !bl(e, i)) {
      var o = s.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Ri, n(o, t) && e.ref === a.ref)
        return vn(e, a, i);
    }
    return a.flags |= 1, e = dn(s, t), e.ref = a.ref, e.return = a, a.child = e;
  }
  function af(e, a, n, t, i) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (Ri(s, t) && e.ref === a.ref)
        if (De = !1, a.pendingProps = t = s, bl(e, i))
          (e.flags & 131072) !== 0 && (De = !0);
        else
          return a.lanes = e.lanes, vn(e, a, i);
    }
    return fl(
      e,
      a,
      n,
      t,
      i
    );
  }
  function nf(e, a, n, t) {
    var i = t.children, s = e !== null ? e.memoizedState : null;
    if (e === null && a.stateNode === null && (a.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.mode === "hidden") {
      if ((a.flags & 128) !== 0) {
        if (s = s !== null ? s.baseLanes | n : n, e !== null) {
          for (t = a.child = e.child, i = 0; t !== null; )
            i = i | t.lanes | t.childLanes, t = t.sibling;
          t = i & ~s;
        } else t = 0, a.child = null;
        return tf(
          e,
          a,
          s,
          n,
          t
        );
      }
      if ((n & 536870912) !== 0)
        a.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Ys(
          a,
          s !== null ? s.cachePool : null
        ), s !== null ? sd(a, s) : Qr(), od(a);
      else
        return t = a.lanes = 536870912, tf(
          e,
          a,
          s !== null ? s.baseLanes | n : n,
          n,
          t
        );
    } else
      s !== null ? (Ys(a, s.cachePool), sd(a, s), _n(), a.memoizedState = null) : (e !== null && Ys(a, null), Qr(), _n());
    return Me(e, a, i, n), a.child;
  }
  function Qi(e, a) {
    return e !== null && e.tag === 22 || a.stateNode !== null || (a.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.sibling;
  }
  function tf(e, a, n, t, i) {
    var s = _r();
    return s = s === null ? null : { parent: Ae._currentValue, pool: s }, a.memoizedState = {
      baseLanes: n,
      cachePool: s
    }, e !== null && Ys(a, null), Qr(), od(a), e !== null && ot(e, a, t, !0), a.childLanes = i, null;
  }
  function io(e, a) {
    return a = so(
      { mode: a.mode, children: a.children },
      e.mode
    ), a.ref = e.ref, e.child = a, a.return = e, a;
  }
  function sf(e, a, n) {
    return ft(a, e.child, null, n), e = io(a, a.pendingProps), e.flags |= 2, ya(a), a.memoizedState = null, e;
  }
  function px(e, a, n) {
    var t = a.pendingProps, i = (a.flags & 128) !== 0;
    if (a.flags &= -129, e === null) {
      if (J) {
        if (t.mode === "hidden")
          return e = io(a, t), a.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Qi(null, e);
        if (Kr(a), (e = we) ? (e = Nh(
          e,
          ja
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (a.memoizedState = {
          dehydrated: e,
          treeContext: Tn !== null ? { id: $a, overflow: Za } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Yu(e), n.return = a, a.child = n, Ue = a, we = null)) : e = null, e === null) throw An(a);
        return a.lanes = 536870912, null;
      }
      return io(a, t);
    }
    var s = e.memoizedState;
    if (s !== null) {
      var o = s.dehydrated;
      if (Kr(a), i)
        if (a.flags & 256)
          a.flags &= -257, a = sf(
            e,
            a,
            n
          );
        else if (a.memoizedState !== null)
          a.child = e.child, a.flags |= 128, a = null;
        else throw Error(d(558));
      else if (De || ot(e, a, n, !1), i = (n & e.childLanes) !== 0, De || i) {
        if (On.current === null) {
          if (t = be, t !== null && (o = Kc(t, n), o !== 0 && o !== s.retryLane))
            throw s.retryLane = o, nt(e, o), ua(t, e, o), dl;
          Co();
        }
        a = sf(
          e,
          a,
          n
        );
      } else
        e = s.treeContext, we = Oa(o.nextSibling), Ue = a, J = !0, Rn = null, ja = !1, e !== null && Ku(a, e), a = io(a, t), a.flags |= 134221824;
      return a;
    }
    return e = dn(e.child, {
      mode: t.mode,
      children: t.children
    }), e.ref = a.ref, a.child = e, e.return = a, e;
  }
  function $t(e, a) {
    var n = a.ref;
    if (n === null)
      e !== null && e.ref !== null && (a.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(d(284));
      (e === null || e.ref !== n) && (a.flags |= 4194816);
    }
  }
  function fl(e, a, n, t, i) {
    return rt(a), n = $r(
      e,
      a,
      n,
      t,
      void 0,
      i
    ), t = Zr(), e !== null && !De ? (Xr(e, a, i), vn(e, a, i)) : (J && t && _s(a), a.flags |= 1, Me(e, a, n, i), a.child);
  }
  function of(e, a, n, t, i, s) {
    return rt(a), a.updateQueue = null, n = ld(
      a,
      t,
      n,
      i
    ), rd(e), t = Zr(), e !== null && !De ? (Xr(e, a, s), vn(e, a, s)) : (J && t && _s(a), a.flags |= 1, Me(e, a, n, s), a.child);
  }
  function rf(e, a, n, t, i) {
    if (rt(a), a.stateNode === null) {
      var s = Ut, o = n.contextType;
      typeof o == "object" && o !== null && (s = Qe(o)), s = new n(t, s), a.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = cl, a.stateNode = s, s._reactInternals = a, s = a.stateNode, s.props = t, s.state = a.memoizedState, s.refs = {}, Lr(a), o = n.contextType, s.context = typeof o == "object" && o !== null ? Qe(o) : Ut, s.state = a.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (ll(
        a,
        n,
        o,
        t
      ), s.state = a.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (o = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), o !== s.state && cl.enqueueReplaceState(s, s.state, null), Ui(a, t, s, i), _i(), s.state = a.memoizedState), typeof s.componentDidMount == "function" && (a.flags |= 4194308), t = !0;
    } else if (e === null) {
      s = a.stateNode;
      var r = a.memoizedProps, u = pt(n, r);
      s.props = u;
      var v = s.context, k = n.contextType;
      o = Ut, typeof k == "object" && k !== null && (o = Qe(k));
      var S = n.getDerivedStateFromProps;
      k = typeof S == "function" || typeof s.getSnapshotBeforeUpdate == "function", r = a.pendingProps !== r, k || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (r || v !== o) && Pd(
        a,
        s,
        t,
        o
      ), Nn = !1;
      var g = a.memoizedState;
      s.state = g, Ui(a, t, s, i), _i(), v = a.memoizedState, r || g !== v || Nn ? (typeof S == "function" && (ll(
        a,
        n,
        S,
        t
      ), v = a.memoizedState), (u = Nn || Vd(
        a,
        n,
        u,
        t,
        g,
        v,
        o
      )) ? (k || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (a.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (a.flags |= 4194308), a.memoizedProps = t, a.memoizedState = v), s.props = t, s.state = v, s.context = o, t = u) : (typeof s.componentDidMount == "function" && (a.flags |= 4194308), t = !1);
    } else {
      s = a.stateNode, qr(e, a), o = a.memoizedProps, k = pt(n, o), s.props = k, S = a.pendingProps, g = s.context, v = n.contextType, u = Ut, typeof v == "object" && v !== null && (u = Qe(v)), r = n.getDerivedStateFromProps, (v = typeof r == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (o !== S || g !== u) && Pd(
        a,
        s,
        t,
        u
      ), Nn = !1, g = a.memoizedState, s.state = g, Ui(a, t, s, i), _i();
      var b = a.memoizedState;
      o !== S || g !== b || Nn || e !== null && e.dependencies !== null && qs(e.dependencies) ? (typeof r == "function" && (ll(
        a,
        n,
        r,
        t
      ), b = a.memoizedState), (k = Nn || Vd(
        a,
        n,
        k,
        t,
        g,
        b,
        u
      ) || e !== null && e.dependencies !== null && qs(e.dependencies)) ? (v || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(t, b, u), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(
        t,
        b,
        u
      )), typeof s.componentDidUpdate == "function" && (a.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (a.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || o === e.memoizedProps && g === e.memoizedState || (a.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && g === e.memoizedState || (a.flags |= 1024), a.memoizedProps = t, a.memoizedState = b), s.props = t, s.state = b, s.context = u, t = k) : (typeof s.componentDidUpdate != "function" || o === e.memoizedProps && g === e.memoizedState || (a.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && g === e.memoizedState || (a.flags |= 1024), t = !1);
    }
    return s = t, $t(e, a), t = (a.flags & 128) !== 0, s || t ? (s = a.stateNode, n = t && typeof n.getDerivedStateFromError != "function" ? null : s.render(), a.flags |= 1, e !== null && t ? (a.child = ft(
      a,
      e.child,
      null,
      i
    ), a.child = ft(
      a,
      null,
      n,
      i
    )) : Me(e, a, n, i), a.memoizedState = s.state, e = a.child) : e = vn(
      e,
      a,
      i
    ), e;
  }
  function lf(e, a, n, t) {
    return it(), a.flags |= 256, Me(e, a, n, t), a.child;
  }
  var hl = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function pl(e) {
    return { baseLanes: e, cachePool: Ju() };
  }
  function gl(e, a, n) {
    return e = e !== null ? e.childLanes & ~n : 0, a && (e |= wa), e;
  }
  function cf(e, a, n) {
    var t = a.pendingProps, i = !1, s = (a.flags & 128) !== 0, o;
    if ((o = s) || (o = e !== null && e.memoizedState === null ? !1 : (Ke.current & 2) !== 0), o && (i = !0, a.flags &= -129), o = (a.flags & 32) !== 0, a.flags &= -33, e === null) {
      if (J) {
        if (i ? Bn(a) : _n(), (e = we) ? (e = Nh(
          e,
          ja
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (a.memoizedState = {
          dehydrated: e,
          treeContext: Tn !== null ? { id: $a, overflow: Za } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Yu(e), n.return = a, a.child = n, Ue = a, we = null)) : e = null, e === null) throw An(a);
        return pc(e) ? a.lanes = 32 : a.lanes = 536870912, null;
      }
      return s = t.children, t = t.fallback, i ? (_n(), i = a.mode, s = so(
        { mode: "hidden", children: s },
        i
      ), t = tt(
        t,
        i,
        n,
        null
      ), s.return = a, t.return = a, s.sibling = t, a.child = s, t = a.child, t.memoizedState = pl(n), t.childLanes = gl(
        e,
        o,
        n
      ), a.memoizedState = hl, Qi(null, t)) : (Bn(a), ml(a, s));
    }
    var r = e.memoizedState;
    if (r !== null) {
      var u = r.dehydrated;
      if (u !== null)
        return gx(
          e,
          a,
          s,
          o,
          t,
          u,
          r,
          n
        );
    }
    return i ? (_n(), i = t.fallback, s = a.mode, r = e.child, u = r.sibling, t = dn(r, {
      mode: "hidden",
      children: t.children
    }), t.subtreeFlags = r.subtreeFlags & 1206910976, u !== null ? i = dn(u, i) : (i = tt(
      i,
      s,
      n,
      null
    ), i.flags |= 2), i.return = a, t.return = a, t.sibling = i, a.child = t, Qi(null, t), t = a.child, i = e.child.memoizedState, i === null ? i = pl(n) : (s = i.cachePool, s !== null ? (r = Ae._currentValue, s = s.parent !== r ? { parent: r, pool: r } : s) : s = Ju(), i = {
      baseLanes: i.baseLanes | n,
      cachePool: s
    }), t.memoizedState = i, t.childLanes = gl(
      e,
      o,
      n
    ), a.memoizedState = hl, Qi(e.child, t)) : (Bn(a), n = e.child, e = n.sibling, n = dn(n, {
      mode: "visible",
      children: t.children
    }), n.return = a, n.sibling = null, e !== null && (o = a.deletions, o === null ? (a.deletions = [e], a.flags |= 16) : o.push(e)), a.child = n, a.memoizedState = null, n);
  }
  function ml(e, a) {
    return a = so(
      { mode: "visible", children: a },
      e.mode
    ), a.return = e, e.child = a;
  }
  function so(e, a) {
    return e = oa(22, e, null, a), e.lanes = 0, e;
  }
  function oo(e, a, n) {
    return ft(a, e.child, null, n), e = ml(
      a,
      a.pendingProps.children
    ), e.flags |= 2, a.memoizedState = null, e;
  }
  function gx(e, a, n, t, i, s, o, r) {
    if (n)
      return a.flags & 256 ? (Bn(a), a.flags &= -257, oo(
        e,
        a,
        r
      )) : a.memoizedState !== null ? (_n(), a.child = e.child, a.flags |= 128, null) : (_n(), s = i.fallback, o = a.mode, i = so(
        { mode: "visible", children: i.children },
        o
      ), s = tt(
        s,
        o,
        r,
        null
      ), s.flags |= 2, i.return = a, s.return = a, i.sibling = s, a.child = i, ft(a, e.child, null, r), i = a.child, i.memoizedState = pl(r), i.childLanes = gl(
        e,
        t,
        r
      ), a.memoizedState = hl, Qi(null, i));
    if (Bn(a), pc(s)) {
      if (t = s.nextSibling && s.nextSibling.dataset, t) var u = t.dgst;
      return t = u, t !== "" && (i = Error(d(419)), i.stack = "", i.digest = t, Di({ value: i, source: null, stack: null })), oo(
        e,
        a,
        r
      );
    }
    if (De || ot(e, a, r, !1), t = (r & e.childLanes) !== 0, De || t) {
      if (On.current !== null)
        return oo(
          e,
          a,
          r
        );
      if (t = be, t !== null && (i = Kc(
        t,
        r
      ), i !== 0 && i !== o.retryLane))
        throw o.retryLane = i, nt(e, i), ua(t, e, i), dl;
      return hc(s) || Co(), oo(
        e,
        a,
        r
      );
    }
    return hc(s) ? (a.flags |= 192, a.child = e.child, null) : (e = o.treeContext, we = Oa(s.nextSibling), Ue = a, J = !0, Rn = null, ja = !1, e !== null && Ku(a, e), a = ml(
      a,
      i.children
    ), a.flags |= 134221824, a);
  }
  function uf(e, a, n) {
    e.lanes |= a;
    var t = e.alternate;
    t !== null && (t.lanes |= a), Ls(e.return, a, n);
  }
  function df(e) {
    for (var a = null; e !== null; ) {
      var n = e.alternate;
      n !== null && $s(n) === null && (a = e), e = e.sibling;
    }
    return a;
  }
  function ro(e, a, n, t, i, s) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = {
      isBackwards: a,
      rendering: null,
      renderingStartTime: 0,
      last: t,
      tail: n,
      tailMode: i,
      treeForkCount: s
    } : (o.isBackwards = a, o.rendering = null, o.renderingStartTime = 0, o.last = t, o.tail = n, o.tailMode = i, o.treeForkCount = s);
  }
  function vl(e) {
    var a = e.child;
    for (e.child = null; a !== null; ) {
      var n = a.sibling;
      a.sibling = e.child, e.child = a, a = n;
    }
  }
  function yl(e, a, n) {
    var t = a.pendingProps, i = t.revealOrder, s = t.tail;
    t = t.children;
    var o = Ke.current;
    if (a.flags & 128)
      return Li(a, o), null;
    var r = (o & 2) !== 0;
    if (r ? (o = o & 1 | 2, a.flags |= 128) : o &= 1, Li(a, o), i === "backwards" && e !== null ? (vl(e), Me(e, a, t, n), vl(e)) : Me(e, a, t, n), t = J ? Ei : 0, !r && e !== null && (e.flags & 128) !== 0)
      e: for (e = a.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && uf(e, n, a);
        else if (e.tag === 19)
          uf(e, n, a);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === a) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === a)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (i) {
      case "backwards":
        n = df(a.child), n === null ? (i = a.child, a.child = null) : (i = n.sibling, n.sibling = null, vl(a)), ro(
          a,
          !0,
          i,
          null,
          s,
          t
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, i = a.child, a.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && $s(e) === null) {
            a.child = i;
            break;
          }
          e = i.sibling, i.sibling = n, n = i, i = e;
        }
        ro(
          a,
          !0,
          n,
          null,
          s,
          t
        );
        break;
      case "together":
        ro(
          a,
          !1,
          null,
          null,
          void 0,
          t
        );
        break;
      case "independent":
        a.memoizedState = null;
        break;
      default:
        n = df(a.child), n === null ? (i = a.child, a.child = null) : (i = n.sibling, n.sibling = null), ro(
          a,
          !1,
          i,
          n,
          s,
          t
        );
    }
    return a.child;
  }
  function ff(e, a, n) {
    var t = a.pendingProps;
    return En(a, a.type, t.value), Me(e, a, t.children, n), a.child;
  }
  function vn(e, a, n) {
    if (e !== null && (a.dependencies = e.dependencies), Hn |= a.lanes, (n & a.childLanes) === 0)
      if (e !== null) {
        if (ot(
          e,
          a,
          n,
          !1
        ), (n & a.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && a.child !== e.child)
      throw Error(d(153));
    if (a.child !== null) {
      for (e = a.child, n = dn(e, e.pendingProps), a.child = n, n.return = a; e.sibling !== null; )
        e = e.sibling, n = n.sibling = dn(e, e.pendingProps), n.return = a;
      n.sibling = null;
    }
    return a.child;
  }
  function bl(e, a) {
    return (e.lanes & a) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && qs(e)));
  }
  function mx(e, a, n) {
    switch (a.tag) {
      case 3:
        fs(a, a.stateNode.containerInfo), En(a, Ae, e.memoizedState.cache), it();
        break;
      case 27:
      case 5:
        Po(a);
        break;
      case 4:
        fs(a, a.stateNode.containerInfo);
        break;
      case 10:
        En(
          a,
          a.type,
          a.memoizedProps.value
        );
        break;
      case 31:
        if (a.memoizedState !== null)
          return a.flags |= 128, Kr(a), null;
        break;
      case 13:
        var t = a.memoizedState;
        if (t !== null) {
          if (t.dehydrated !== null)
            return Bn(a), a.flags |= 128, null;
          t = ot(
            e,
            a,
            n,
            !1
          );
          var i = a.child.childLanes;
          return t || (n & i) !== 0 ? cf(e, a, n) : (Bn(a), e = vn(
            e,
            a,
            n
          ), e !== null ? e.sibling : null);
        }
        Bn(a);
        break;
      case 19:
        if (a.flags & 128)
          return yl(
            e,
            a,
            n
          );
        if (i = (e.flags & 128) !== 0, t = (n & a.childLanes) !== 0, t || (ot(
          e,
          a,
          n,
          !1
        ), t = (n & a.childLanes) !== 0), i) {
          if (t)
            return yl(
              e,
              a,
              n
            );
          a.flags |= 128;
        }
        if (i = a.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Li(a, Ke.current), t) break;
        return null;
      case 22:
        return a.lanes = 0, nf(
          e,
          a,
          n,
          a.pendingProps
        );
      case 24:
        En(a, Ae, e.memoizedState.cache);
    }
    return vn(e, a, n);
  }
  function hf(e, a, n) {
    if (e !== null)
      if (e.memoizedProps !== a.pendingProps)
        De = !0;
      else {
        if (!bl(e, n) && (a.flags & 128) === 0)
          return De = !1, mx(
            e,
            a,
            n
          );
        De = (e.flags & 131072) !== 0;
      }
    else
      De = !1, J && (a.flags & 1048576) !== 0 && Gu(a, Ei, a.index);
    switch (a.lanes = 0, a.tag) {
      case 16:
        e: {
          var t = a.pendingProps;
          if (e = ut(a.elementType), a.type = e, typeof e == "function")
            Tr(e) ? (t = pt(e, t), a.tag = 1, a = rf(
              null,
              a,
              e,
              t,
              n
            )) : (a.tag = 0, a = fl(
              null,
              a,
              e,
              t,
              n
            ));
          else {
            if (e != null) {
              var i = e.$$typeof;
              if (i === D) {
                a.tag = 11, a = Wd(
                  null,
                  a,
                  e,
                  t,
                  n
                );
                break e;
              } else if (i === le) {
                a.tag = 14, a = ef(
                  null,
                  a,
                  e,
                  t,
                  n
                );
                break e;
              } else if (i === H) {
                a.tag = 10, a.type = e, a = ff(
                  null,
                  a,
                  n
                );
                break e;
              }
            }
            throw a = I(e) || e, Error(d(306, a, ""));
          }
        }
        return a;
      case 0:
        return fl(
          e,
          a,
          a.type,
          a.pendingProps,
          n
        );
      case 1:
        return t = a.type, i = pt(
          t,
          a.pendingProps
        ), rf(
          e,
          a,
          t,
          i,
          n
        );
      case 3:
        e: {
          if (fs(
            a,
            a.stateNode.containerInfo
          ), e === null) throw Error(d(387));
          t = a.pendingProps;
          var s = a.memoizedState;
          i = s.element, qr(e, a), Ui(a, t, null, n);
          var o = a.memoizedState;
          if (t = o.cache, En(a, Ae, t), t !== s.cache && Mr(
            a,
            [Ae],
            n,
            !0
          ), _i(), t = o.element, s.isDehydrated)
            if (s = {
              element: t,
              isDehydrated: !1,
              cache: o.cache
            }, a.updateQueue.baseState = s, a.memoizedState = s, a.flags & 256) {
              a = lf(
                e,
                a,
                t,
                n
              );
              break e;
            } else if (t !== i) {
              i = Ea(
                Error(d(424)),
                a
              ), Di(i), a = lf(
                e,
                a,
                t,
                n
              );
              break e;
            } else {
              switch (e = a.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (we = Oa(e.firstChild), Ue = a, J = !0, Rn = null, ja = !0, n = nd(
                a,
                null,
                t,
                n
              ), a.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
            }
          else {
            if (it(), t === i) {
              a = vn(
                e,
                a,
                n
              );
              break e;
            }
            Me(e, a, t, n);
          }
          a = a.child;
        }
        return a;
      case 26:
        return $t(e, a), e === null ? (n = Lh(
          a.type,
          null,
          a.pendingProps,
          null
        )) ? a.memoizedState = n : J || (a.stateNode = vh(
          a.type,
          a.pendingProps,
          wn.current,
          a
        )) : a.memoizedState = Lh(
          a.type,
          e.memoizedProps,
          a.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Po(a), e === null && J && (t = a.stateNode = Oh(
          a.type,
          a.pendingProps,
          wn.current
        ), Ue = a, ja = !0, i = we, Kn(a.type) ? (gc = i, we = Oa(t.firstChild)) : we = i), Me(
          e,
          a,
          a.pendingProps.children,
          n
        ), $t(e, a), e === null && (a.flags |= 4194304), a.child;
      case 5:
        return e === null && J && ((i = t = we) && (t = uS(
          t,
          a.type,
          a.pendingProps,
          ja
        ), t !== null ? (a.stateNode = t, Ue = a, we = Oa(t.firstChild), ja = !1, i = !0) : i = !1), i || An(a)), Po(a), i = a.type, s = a.pendingProps, o = e !== null ? e.memoizedProps : null, t = s.children, oc(i, s) ? t = null : o !== null && oc(i, o) && (a.flags |= 32), a.memoizedState !== null && (i = $r(
          e,
          a,
          sx,
          null,
          null,
          n
        ), di._currentValue = i), $t(e, a), Me(e, a, t, n), a.child;
      case 6:
        return e === null && J && ((e = n = we) && (n = dS(
          n,
          a.pendingProps,
          ja
        ), n !== null ? (a.stateNode = n, Ue = a, we = null, e = !0) : e = !1), e || An(a)), null;
      case 13:
        return cf(e, a, n);
      case 4:
        return fs(
          a,
          a.stateNode.containerInfo
        ), t = a.pendingProps, e === null ? a.child = ft(
          a,
          null,
          t,
          n
        ) : Me(e, a, t, n), a.child;
      case 11:
        return Wd(
          e,
          a,
          a.type,
          a.pendingProps,
          n
        );
      case 7:
        return t = a.pendingProps, $t(e, a), Me(e, a, t, n), a.child;
      case 8:
        return Me(
          e,
          a,
          a.pendingProps.children,
          n
        ), a.child;
      case 12:
        return Me(
          e,
          a,
          a.pendingProps.children,
          n
        ), a.child;
      case 10:
        return ff(e, a, n);
      case 9:
        return i = a.type._context, t = a.pendingProps.children, rt(a), i = Qe(i), t = t(i), a.flags |= 1, Me(e, a, t, n), a.child;
      case 14:
        return ef(
          e,
          a,
          a.type,
          a.pendingProps,
          n
        );
      case 15:
        return af(
          e,
          a,
          a.type,
          a.pendingProps,
          n
        );
      case 19:
        return yl(e, a, n);
      case 31:
        return px(e, a, n);
      case 22:
        return nf(
          e,
          a,
          n,
          a.pendingProps
        );
      case 24:
        return rt(a), t = Qe(Ae), e === null ? (i = _r(), i === null && (i = be, s = Or(), i.pooledCache = s, s.refCount++, s !== null && (i.pooledCacheLanes |= n), i = s), a.memoizedState = { parent: t, cache: i }, Lr(a), En(a, Ae, i)) : ((e.lanes & n) !== 0 && (qr(e, a), Ui(a, null, null, n), _i()), i = e.memoizedState, s = a.memoizedState, i.parent !== t ? (i = { parent: t, cache: t }, a.memoizedState = i, a.lanes === 0 && (a.memoizedState = a.updateQueue.baseState = i), En(a, Ae, t)) : (t = s.cache, En(a, Ae, t), t !== i.cache && Mr(
          a,
          [Ae],
          n,
          !0
        ))), Me(
          e,
          a,
          a.pendingProps.children,
          n
        ), a.child;
      case 30:
        return a.stateNode === null && (a.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), t = a.pendingProps, t.name != null && t.name !== "auto" ? a.flags |= e === null ? 18882560 : 18874368 : J && _s(a), e !== null && e.memoizedProps.name !== t.name ? a.flags |= 4194816 : $t(e, a), Me(e, a, t.children, n), a.child;
      case 29:
        throw a.pendingProps;
    }
    throw Error(d(156, a.tag));
  }
  function yn(e) {
    e.flags |= 4;
  }
  function kl(e, a, n, t, i) {
    var s;
    if ((s = (e.mode & 32) !== 0) && (s = n === null ? Qh(a, t) : Qh(a, t) && (t.src !== n.src || t.srcSet !== n.srcSet)), s) {
      if (e.flags |= 16777216, (i & 335544128) === i)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Zf()) e.flags |= 8192;
        else
          throw dt = Gs, Ur;
    } else e.flags &= -16777217;
  }
  function pf(e, a) {
    if (a.type !== "stylesheet" || (a.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Gh(a))
      if (Zf()) e.flags |= 8192;
      else
        throw dt = Gs, Ur;
  }
  function lo(e, a) {
    a !== null && (e.flags |= 4), e.flags & 16384 && (a = e.tag !== 22 ? Yc() : 536870912, e.lanes |= a, Ft |= a);
  }
  function Gi(e, a) {
    if (!J)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n = e.tail, t = null; n !== null; )
            n.alternate !== null && (t = n), n = n.sibling;
          t === null ? a || e.tail === null ? e.tail = null : e.tail.sibling = null : t.sibling = null;
          break;
        default:
          for (a = e.tail, n = null; a !== null; )
            a.alternate !== null && (n = a), a = a.sibling;
          n === null ? e.tail = null : n.sibling = null;
      }
  }
  function xe(e) {
    var a = e.alternate !== null && e.alternate.child === e.child, n = 0, t = 0;
    if (a)
      for (var i = e.child; i !== null; )
        n |= i.lanes | i.childLanes, t |= i.subtreeFlags & 1206910976, t |= i.flags & 1206910976, i.return = e, i = i.sibling;
    else
      for (i = e.child; i !== null; )
        n |= i.lanes | i.childLanes, t |= i.subtreeFlags, t |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= t, e.childLanes = n, a;
  }
  function vx(e, a, n) {
    var t = a.pendingProps;
    switch (Er(a), a.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return xe(a), null;
      case 1:
        return xe(a), null;
      case 3:
        return n = a.stateNode, t = null, e !== null && (t = e.memoizedState.cache), a.memoizedState.cache !== t && (a.flags |= 2048), pn(Ae), zt(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Ht(a) ? yn(a) : e === null || e.memoizedState.isDehydrated && (a.flags & 256) === 0 || (a.flags |= 1024, Nr())), xe(a), null;
      case 26:
        var i = a.type, s = a.memoizedState;
        return e === null ? (yn(a), s !== null ? (xe(a), pf(a, s)) : (xe(a), kl(
          a,
          i,
          null,
          t,
          n
        ))) : s ? s !== e.memoizedState ? (yn(a), xe(a), pf(a, s)) : (xe(a), a.flags &= -16777217) : (e = e.memoizedProps, e !== t && yn(a), xe(a), kl(
          a,
          i,
          e,
          t,
          n
        )), null;
      case 27:
        if (hs(a), n = wn.current, i = a.type, e !== null && a.stateNode != null)
          e.memoizedProps !== t && yn(a);
        else {
          if (!t) {
            if (a.stateNode === null)
              throw Error(d(166));
            return xe(a), a.subtreeFlags &= -33554433, null;
          }
          e = Va.current, Ht(a) ? Vu(a) : (e = Oh(i, t, n), a.stateNode = e, yn(a));
        }
        return xe(a), a.subtreeFlags &= -33554433, null;
      case 5:
        if (hs(a), i = a.type, e !== null && a.stateNode != null)
          e.memoizedProps !== t && yn(a);
        else {
          if (!t) {
            if (a.stateNode === null)
              throw Error(d(166));
            return xe(a), a.subtreeFlags &= -33554433, null;
          }
          if (s = Va.current, Ht(a))
            Vu(a);
          else {
            var o = es(
              wn.current
            );
            switch (s) {
              case 1:
                s = o.createElementNS(
                  "http://www.w3.org/2000/svg",
                  i
                );
                break;
              case 2:
                s = o.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  i
                );
                break;
              default:
                switch (i) {
                  case "svg":
                    s = o.createElementNS(
                      "http://www.w3.org/2000/svg",
                      i
                    );
                    break;
                  case "math":
                    s = o.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      i
                    );
                    break;
                  case "script":
                    s = o.createElement("div"), s.innerHTML = "<script><\/script>", s = s.removeChild(
                      s.firstChild
                    );
                    break;
                  case "select":
                    s = typeof t.is == "string" ? o.createElement("select", {
                      is: t.is
                    }) : o.createElement("select"), t.multiple ? s.multiple = !0 : t.size && (s.size = t.size);
                    break;
                  default:
                    s = typeof t.is == "string" ? o.createElement(i, { is: t.is }) : o.createElement(i);
                }
            }
            s[Ye] = a, s[sa] = t;
            e: for (o = a.child; o !== null; ) {
              if (o.tag === 5 || o.tag === 6)
                s.appendChild(o.stateNode);
              else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
                o.child.return = o, o = o.child;
                continue;
              }
              if (o === a) break e;
              for (; o.sibling === null; ) {
                if (o.return === null || o.return === a)
                  break e;
                o = o.return;
              }
              o.sibling.return = o.return, o = o.sibling;
            }
            a.stateNode = s;
            e: switch (Pe(s, i, t), i) {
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
            t && yn(a);
          }
        }
        return xe(a), a.subtreeFlags &= -33554433, kl(
          a,
          a.type,
          e === null ? null : e.memoizedProps,
          a.pendingProps,
          n
        ), null;
      case 6:
        if (e && a.stateNode != null)
          e.memoizedProps !== t && yn(a);
        else {
          if (typeof t != "string" && a.stateNode === null)
            throw Error(d(166));
          if (e = wn.current, Ht(a)) {
            if (e = a.stateNode, n = a.memoizedProps, t = null, i = Ue, i !== null)
              switch (i.tag) {
                case 27:
                case 5:
                  t = i.memoizedProps;
              }
            e[Ye] = a, e = !!(e.nodeValue === n || t !== null && t.suppressHydrationWarning === !0 || hh(e.nodeValue, n)), e || An(a, !0);
          } else
            e = es(e).createTextNode(
              t
            ), e[Ye] = a, a.stateNode = e;
        }
        return xe(a), null;
      case 31:
        if (n = a.memoizedState, e === null || e.memoizedState !== null) {
          if (t = Ht(a), n !== null) {
            if (e === null) {
              if (!t) throw Error(d(318));
              if (e = a.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(d(557));
              e[Ye] = a;
            } else
              it(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
            xe(a), e = !1;
          } else
            n = Nr(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return a.flags & 256 ? (ya(a), a) : (ya(a), null);
          if ((a.flags & 128) !== 0)
            throw Error(d(558));
        }
        return xe(a), null;
      case 13:
        if (t = a.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (i = Ht(a), t !== null && t.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(d(318));
              if (i = a.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(d(317));
              i[Ye] = a;
            } else
              it(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
            xe(a), i = !1;
          } else
            i = Nr(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return a.flags & 256 ? (ya(a), a) : (ya(a), null);
        }
        return ya(a), (a.flags & 128) !== 0 ? (a.lanes = n, a) : (n = t !== null, e = e !== null && e.memoizedState !== null, n && (t = a.child, i = null, t.alternate !== null && t.alternate.memoizedState !== null && t.alternate.memoizedState.cachePool !== null && (i = t.alternate.memoizedState.cachePool.pool), s = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (s = t.memoizedState.cachePool.pool), s !== i && (t.flags |= 2048)), n !== e && n && (a.child.flags |= 8192), lo(a, a.updateQueue), xe(a), null);
      case 4:
        return zt(), e === null && ac(a.stateNode.containerInfo), a.flags |= 67108864, xe(a), null;
      case 10:
        return pn(a.type), xe(a), null;
      case 19:
        if (Vr(a), t = a.memoizedState, t === null) return xe(a), null;
        if (i = (a.flags & 128) !== 0, s = t.rendering, s === null)
          if (i) Gi(t, !1);
          else {
            if (Te !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = a.child; e !== null; ) {
                if (s = $s(e), s !== null) {
                  for (a.flags |= 128, Gi(t, !1), e = s.updateQueue, a.updateQueue = e, lo(a, e), a.subtreeFlags = 0, e = n, n = a.child; n !== null; )
                    Hu(n, e), n = n.sibling;
                  return Li(
                    a,
                    Ke.current & 1 | 2
                  ), J && fn(a, t.treeForkCount), a.child;
                }
                e = e.sibling;
              }
            t.tail !== null && ha() > wo && (a.flags |= 128, i = !0, Gi(t, !1), a.lanes = 4194304);
          }
        else {
          if (!i)
            if (e = $s(s), e !== null) {
              if (a.flags |= 128, i = !0, e = e.updateQueue, a.updateQueue = e, lo(a, e), Gi(t, !0), t.tail === null && t.tailMode !== "collapsed" && t.tailMode !== "visible" && !s.alternate && !J)
                return xe(a), null;
            } else
              2 * ha() - t.renderingStartTime > wo && n !== 536870912 && (a.flags |= 128, i = !0, Gi(t, !1), a.lanes = 4194304);
          t.isBackwards ? (s.sibling = a.child, a.child = s) : (e = t.last, e !== null ? e.sibling = s : a.child = s, t.last = s);
        }
        if (t.tail !== null) {
          e = t.tail;
          e: {
            for (n = e; n !== null; ) {
              if (n.alternate !== null) {
                n = !1;
                break e;
              }
              n = n.sibling;
            }
            n = !0;
          }
          return t.rendering = e, t.tail = e.sibling, t.renderingStartTime = ha(), e.sibling = null, s = Ke.current, s = i ? s & 1 | 2 : s & 1, t.tailMode === "visible" || t.tailMode === "collapsed" || !n || J ? Li(a, s) : (n = s, ke(Ge, a), ke(Ke, n), Ie === null && (Ie = a)), J && fn(a, t.treeForkCount), e;
        }
        return xe(a), null;
      case 22:
      case 23:
        return ya(a), Gr(), t = a.memoizedState !== null, e !== null ? e.memoizedState !== null !== t && (a.flags |= 8192) : t && (a.flags |= 8192), t ? (n & 536870912) !== 0 && (a.flags & 128) === 0 && (xe(a), a.subtreeFlags & 6 && (a.flags |= 8192)) : xe(a), n = a.updateQueue, n !== null && lo(a, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), t = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (t = a.memoizedState.cachePool.pool), t !== n && (a.flags |= 2048), e !== null && He(ct), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), a.memoizedState.cache !== n && (a.flags |= 2048), pn(Ae), xe(a), null;
      case 25:
        return null;
      case 30:
        return a.flags |= 33554432, xe(a), null;
    }
    throw Error(d(156, a.tag));
  }
  function yx(e, a) {
    switch (Er(a), a.tag) {
      case 1:
        return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
      case 3:
        return pn(Ae), zt(), e = a.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (a.flags = e & -65537 | 128, a) : null;
      case 26:
      case 27:
      case 5:
        return hs(a), null;
      case 31:
        if (a.memoizedState !== null) {
          if (ya(a), a.alternate === null)
            throw Error(d(340));
          it();
        }
        return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
      case 13:
        if (ya(a), e = a.memoizedState, e !== null && e.dehydrated !== null) {
          if (a.alternate === null)
            throw Error(d(340));
          it();
        }
        return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
      case 19:
        return Vr(a), e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, e = a.memoizedState, e !== null && (e.rendering = null, e.tail = null), a.flags |= 4, a) : null;
      case 4:
        return zt(), null;
      case 10:
        return pn(a.type), null;
      case 22:
      case 23:
        return ya(a), Gr(), e !== null && He(ct), e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
      case 24:
        return pn(Ae), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function gf(e, a) {
    switch (Er(a), a.tag) {
      case 3:
        pn(Ae), zt();
        break;
      case 26:
      case 27:
      case 5:
        hs(a);
        break;
      case 4:
        zt();
        break;
      case 31:
        a.memoizedState !== null && ya(a);
        break;
      case 13:
        ya(a);
        break;
      case 19:
        Vr(a);
        break;
      case 10:
        pn(a.type);
        break;
      case 22:
      case 23:
        ya(a), Gr(), e !== null && He(ct);
        break;
      case 24:
        pn(Ae);
    }
  }
  function Ki(e, a) {
    try {
      var n = a.updateQueue, t = n !== null ? n.lastEffect : null;
      if (t !== null) {
        var i = t.next;
        n = i;
        do {
          if ((n.tag & e) === e) {
            t = void 0;
            var s = n.create, o = n.inst;
            t = s(), o.destroy = t;
          }
          n = n.next;
        } while (n !== i);
      }
    } catch (r) {
      pe(a, a.return, r);
    }
  }
  function Un(e, a, n) {
    try {
      var t = a.updateQueue, i = t !== null ? t.lastEffect : null;
      if (i !== null) {
        var s = i.next;
        t = s;
        do {
          if ((t.tag & e) === e) {
            var o = t.inst, r = o.destroy;
            if (r !== void 0) {
              o.destroy = void 0, i = a;
              var u = n, v = r;
              try {
                v();
              } catch (k) {
                pe(
                  i,
                  u,
                  k
                );
              }
            }
          }
          t = t.next;
        } while (t !== s);
      }
    } catch (k) {
      pe(a, a.return, k);
    }
  }
  function mf(e) {
    var a = e.updateQueue;
    if (a !== null) {
      var n = e.stateNode;
      try {
        id(a, n);
      } catch (t) {
        pe(e, e.return, t);
      }
    }
  }
  function vf(e, a, n) {
    n.props = pt(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (t) {
      pe(e, a, t);
    }
  }
  function Xa(e, a) {
    try {
      var n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var t = e.stateNode;
            break;
          case 30:
            var i = e.stateNode, s = cn(e.memoizedProps, i);
            (i.ref === null || i.ref.name !== s) && (i.ref = zh(s)), t = i.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var o = new Sa(e);
              w(
                e.child,
                !1,
                lS,
                o,
                void 0,
                void 0
              ), e.stateNode = o;
            }
            t = e.stateNode;
            break;
          default:
            t = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(t) : n.current = t;
      }
    } catch (r) {
      pe(e, a, r);
    }
  }
  function Ve(e, a) {
    var n = e.ref, t = e.refCleanup;
    if (n !== null)
      if (typeof t == "function")
        try {
          t();
        } catch (i) {
          pe(e, a, i);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (i) {
          pe(e, a, i);
        }
      else n.current = null;
  }
  function co(e, a) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && a !== null)
      for (var n = 0; n < a.length; n++)
        Dh(
          e.stateNode,
          a[n]
        );
  }
  function yf(e) {
    for (var a = e.return; a !== null && (xl(a) && Dh(e.stateNode, a.stateNode), !wl(a)); )
      a = a.return;
  }
  function Vi(e) {
    for (var a = e.return; a !== null && (xl(a) && cS(e.stateNode, a.stateNode), !wl(a)); )
      a = a.return;
  }
  function wl(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function xl(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Sl(e) {
    var a = e.type, n = e.memoizedProps, t = e.stateNode;
    try {
      e: switch (a) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && t.focus();
          break e;
        case "img":
          n.src ? t.src = n.src : n.srcSet && (t.srcset = n.srcSet);
      }
    } catch (i) {
      pe(e, e.return, i);
    }
  }
  function zl(e, a, n) {
    try {
      var t = e.stateNode;
      Kx(t, e.type, n, a), t[sa] = a;
    } catch (i) {
      pe(e, e.return, i);
    }
  }
  function bf(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Kn(e.type) || e.tag === 4;
  }
  function Cl(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || bf(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Kn(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Tl(e, a, n, t) {
    var i = e.tag;
    if (i === 5 || i === 6)
      i = e.stateNode, a ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, a) : (a = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, a.appendChild(i), n = n._reactRootContainer, n != null || a.onclick !== null || (a.onclick = Pa)), co(e, t), re = !0;
    else if (i !== 4 && (i === 27 && (co(e, t), t = null, Kn(e.type) && (n = e.stateNode, a = null)), e = e.child, e !== null))
      for (Tl(
        e,
        a,
        n,
        t
      ), e = e.sibling; e !== null; )
        Tl(
          e,
          a,
          n,
          t
        ), e = e.sibling;
  }
  function uo(e, a, n, t) {
    var i = e.tag;
    if (i === 5 || i === 6)
      i = e.stateNode, a ? n.insertBefore(i, a) : n.appendChild(i), co(e, t), re = !0;
    else if (i !== 4 && (i === 27 && (co(e, t), t = null, Kn(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (uo(
        e,
        a,
        n,
        t
      ), e = e.sibling; e !== null; )
        uo(
          e,
          a,
          n,
          t
        ), e = e.sibling;
  }
  function kf(e) {
    var a = e.stateNode, n = e.memoizedProps;
    try {
      for (var t = e.type, i = a.attributes; i.length; )
        a.removeAttributeNode(i[0]);
      Pe(a, t, n), a[Ye] = e, a[sa] = n;
    } catch (s) {
      pe(e, e.return, s);
    }
  }
  var fo = !1, ba = null;
  function wf(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (fo = !0);
  }
  var Ja = null;
  function xf() {
    var e = Ja;
    return Ja = null, e;
  }
  var ra = 0;
  function Zt(e, a, n, t, i) {
    return ra = 0, Sf(
      e.child,
      a,
      n,
      t,
      i
    );
  }
  function Sf(e, a, n, t, i) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var o = e.stateNode;
        if (t !== null) {
          var r = cc(o);
          t.push(r), r.view && (s = !0);
        } else
          s || cc(o).view && (s = !0);
        fo = !0, xh(
          o,
          ra === 0 ? a : a + "_" + ra,
          n
        ), ra++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i || Sf(
        e.child,
        a,
        n,
        t,
        i
      ) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function Ia(e, a) {
    for (; e !== null; )
      e.tag === 5 ? Sh(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && a || Ia(
        e.child,
        a
      )), e = e.sibling;
  }
  function ho(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (ho(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var a = e.memoizedProps;
          if (a.name == null || a.name === "auto")
            throw Error(d(544));
          var n = a.name;
          a = un(a.default, a.share), a !== "none" && (Zt(
            e,
            n,
            a,
            null,
            !1
          ) || Ia(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Rl(e, a) {
    if (e.tag === 30) {
      var n = e.stateNode, t = e.memoizedProps, i = cn(t, n), s = un(
        t.default,
        n.paired ? t.share : t.enter
      );
      s !== "none" ? Zt(e, i, s, null, !1) ? (ho(e), n.paired || a || ni(e, t.onEnter)) : Ia(e.child, !1) : ho(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Rl(e, a), e = e.sibling;
    else ho(e);
  }
  function Al(e) {
    if (ba !== null && ba.size !== 0) {
      var a = ba;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, t = n.name;
              if (t != null && t !== "auto") {
                var i = a.get(t);
                if (i !== void 0) {
                  var s = un(
                    n.default,
                    n.share
                  );
                  if (s !== "none" && (Zt(
                    e,
                    t,
                    s,
                    null,
                    !1
                  ) ? (s = e.stateNode, i.paired = s, s.paired = i, ni(e, n.onShare)) : Ia(e.child, !1)), a.delete(t), a.size === 0) break;
                }
              }
            }
            Al(e);
          }
          e = e.sibling;
        }
    }
  }
  function El(e) {
    if (e.tag === 30) {
      var a = e.memoizedProps, n = cn(a, e.stateNode), t = ba !== null ? ba.get(n) : void 0, i = un(
        a.default,
        t !== void 0 ? a.share : a.exit
      );
      i !== "none" && (Zt(e, n, i, null, !1) ? t !== void 0 ? (i = e.stateNode, t.paired = i, i.paired = t, ba.delete(n), ni(e, a.onShare)) : ni(e, a.onExit) : Ia(e.child, !1)), ba !== null && Al(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        El(e), e = e.sibling;
    else
      ba !== null && Al(e);
  }
  function zf(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var a = e.memoizedProps, n = cn(a, e.stateNode);
        a = un(a.default, a.update), e.flags &= -5, a !== "none" && Zt(
          e,
          n,
          a,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && zf(e);
      e = e.sibling;
    }
  }
  function Dl(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var a = e.stateNode;
            a.paired !== null && (a.paired = null, Ia(e.child, !1));
          }
          Dl(e);
        }
        e = e.sibling;
      }
  }
  function po(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Ia(e.child, !1), Dl(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        po(e), e = e.sibling;
    else Dl(e);
  }
  function Cf(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Ia(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Cf(e), e = e.sibling;
  }
  function Nl(e, a, n, t, i, s, o) {
    for (var r = !1; a !== null; ) {
      if (a.tag === 5) {
        var u = a.stateNode;
        if (s !== null && ra < s.length) {
          var v = s[ra], k = cc(u);
          (v.view || k.view) && (r = !0);
          var S;
          if (S = (e.flags & 4) === 0)
            if (k.clip) S = !0;
            else {
              S = v.rect;
              var g = k.rect;
              S = S.y !== g.y || S.x !== g.x || S.height !== g.height || S.width !== g.width;
            }
          S && (e.flags |= 4), k.abs ? k = !v.abs : (v = v.rect, k = k.rect, k = v.height !== k.height || v.width !== k.width), k && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && xh(
          u,
          ra === 0 ? n : n + "_" + ra,
          i
        ), r && (e.flags & 4) !== 0 || (Ja === null && (Ja = []), Ja.push(
          u,
          ra === 0 ? t : t + "_" + ra,
          a.memoizedProps
        )), ra++;
      } else (a.tag !== 22 || a.memoizedState === null) && (a.tag === 30 && o ? e.flags |= a.flags & 32 : Nl(
        e,
        a.child,
        n,
        t,
        i,
        s,
        o
      ) && (r = !0));
      a = a.sibling;
    }
    return r;
  }
  function Tf(e, a) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, t = e.stateNode, i = cn(n, t), s = un(n.default, n.update), o;
        o = e.memoizedState, e.memoizedState = null, t = e;
        var r = e.child;
        ra = 0, i = Nl(
          t,
          r,
          i,
          i,
          s,
          o,
          !1
        ), (e.flags & 4) !== 0 && i && ni(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Tf(e);
      e = e.sibling;
    }
  }
  var Le = !1, de = !1, Fa = !1, jl = !1, Rf = typeof WeakSet == "function" ? WeakSet : Set, qe = null, Wa = !1, Pi = !1, go = !1, Ml = !1;
  function bx(e, a, n) {
    if (e = e.containerInfo, ic = fi, e = Du(e), br(e)) {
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
            var s = i.anchorOffset, o = i.focusNode;
            i = i.focusOffset;
            try {
              t.nodeType, o.nodeType;
            } catch {
              t = null;
              break e;
            }
            var r = 0, u = -1, v = -1, k = 0, S = 0, g = e, b = null;
            a: for (; ; ) {
              for (var A; g !== t || s !== 0 && g.nodeType !== 3 || (u = r + s), g !== o || i !== 0 && g.nodeType !== 3 || (v = r + i), g.nodeType === 3 && (r += g.nodeValue.length), (A = g.firstChild) !== null; )
                b = g, g = A;
              for (; ; ) {
                if (g === e) break a;
                if (b === t && ++k === s && (u = r), b === o && ++S === i && (v = r), (A = g.nextSibling) !== null) break;
                g = b, b = g.parentNode;
              }
              g = A;
            }
            t = u === -1 || v === -1 ? null : { start: u, end: v };
          } else t = null;
        }
      t = t || { start: 0, end: 0 };
    } else t = null;
    for (sc = { focusedElem: e, selectionRange: t }, fi = !1, n = (n & 335544064) === n, qe = a, a = n ? 9270 : 1024; qe !== null; ) {
      if (e = qe, n && (t = e.deletions, t !== null))
        for (s = 0; s < t.length; s++)
          n && El(t[s]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && wf(e), mo(n);
      else {
        if (e.tag === 22) {
          if (t = e.alternate, e.memoizedState !== null) {
            t !== null && t.memoizedState === null && n && El(t), mo(n);
            continue;
          } else if (t !== null && t.memoizedState !== null) {
            n && wf(e), mo(n);
            continue;
          }
        }
        t = e.child, (e.subtreeFlags & a) !== 0 && t !== null ? (t.return = e, qe = t) : (n && zf(e), mo(n));
      }
    }
    ba = null;
  }
  function mo(e) {
    for (; qe !== null; ) {
      var a = qe, n = e, t = a.alternate, i = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((i & 1024) !== 0 && t !== null) {
            n = void 0, i = t.memoizedProps, t = t.memoizedState;
            var s = a.stateNode;
            try {
              var o = pt(
                a.type,
                i
              );
              n = s.getSnapshotBeforeUpdate(
                o,
                t
              ), s.__reactInternalSnapshotBeforeUpdate = n;
            } catch (r) {
              pe(a, a.return, r);
            }
          }
          break;
        case 3:
          if ((i & 1024) !== 0) {
            if (t = a.stateNode.containerInfo, n = t.nodeType, n === 9)
              fc(t);
            else if (n === 1)
              switch (t.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  fc(t);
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
          n && t !== null && (n = cn(
            t.memoizedProps,
            t.stateNode
          ), i = a.memoizedProps, i = un(i.default, i.update), i !== "none" && Zt(
            t,
            n,
            i,
            t.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((i & 1024) !== 0) throw Error(d(163));
      }
      if (t = a.sibling, t !== null) {
        t.return = a.return, qe = t;
        break;
      }
      qe = a.return;
    }
  }
  function Af(e, a, n) {
    var t = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        en(e, n), t & 4 && Ki(5, n);
        break;
      case 1:
        if (en(e, n), t & 4)
          if (e = n.stateNode, a === null)
            try {
              e.componentDidMount();
            } catch (o) {
              pe(n, n.return, o);
            }
          else {
            var i = pt(
              n.type,
              a.memoizedProps
            );
            a = a.memoizedState;
            try {
              e.componentDidUpdate(
                i,
                a,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (o) {
              pe(
                n,
                n.return,
                o
              );
            }
          }
        t & 64 && mf(n), t & 512 && Xa(n, n.return);
        break;
      case 3:
        if (en(e, n), t & 64 && (e = n.updateQueue, e !== null)) {
          if (a = null, n.child !== null)
            switch (n.child.tag) {
              case 27:
              case 5:
                a = n.child.stateNode;
                break;
              case 1:
                a = n.child.stateNode;
            }
          try {
            id(e, a);
          } catch (o) {
            pe(n, n.return, o);
          }
        }
        break;
      case 27:
        a === null && t & 4 && kf(n);
      case 26:
      case 5:
        en(e, n), a === null && t & 4 && Sl(n), t & 512 && Xa(n, n.return);
        break;
      case 12:
        en(e, n);
        break;
      case 31:
        en(e, n), t & 4 && jf(e, n);
        break;
      case 13:
        en(e, n), t & 4 && Mf(e, n), t & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Nx.bind(
          null,
          n
        ), fS(e, n))));
        break;
      case 22:
        if (t = n.memoizedState !== null || Le, !t) {
          var s = a !== null && a.memoizedState !== null || de;
          a = Le, i = de, Le = t, (de = s) && !i ? (t = 2, (n.subtreeFlags & 8772) !== 0 && (t |= 1), Ha(
            e,
            n,
            t
          )) : en(e, n), Le = a, de = i;
        }
        break;
      case 30:
        en(e, n), t & 512 && Xa(n, n.return);
        break;
      case 7:
        t & 512 && Xa(n, n.return);
      default:
        en(e, n);
    }
  }
  function Ol(e, a) {
    for (e = e.child; e !== null; )
      Ef(e, a), e = e.sibling;
  }
  function Ef(e, a) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (a) {
            var t = n.style;
            typeof t.setProperty == "function" ? t.setProperty("display", "none", "important") : t.display = "none";
          } else {
            var i = e.stateNode, s = e.memoizedProps.style, o = s != null && s.hasOwnProperty("display") ? s.display : null;
            i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
          }
        } catch (u) {
          pe(e, e.return, u);
        }
        Bl(e, a);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = a ? "" : e.memoizedProps, re = !0;
        } catch (u) {
          pe(e, e.return, u);
        }
        break;
      case 18:
        try {
          var r = e.stateNode;
          a ? wh(r, !0) : wh(e.stateNode, !1);
        } catch (u) {
          pe(e, e.return, u);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Ol(e, a);
        break;
      default:
        Ol(e, a);
    }
  }
  function Bl(e, a) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, t = a;
          switch (n.tag) {
            case 4:
              Ef(n, t);
              break e;
            case 22:
              n.memoizedState === null && Bl(n, t);
              break e;
            default:
              Bl(n, t);
          }
        }
        e = e.sibling;
      }
  }
  function Df(e) {
    var a = e.alternate;
    a !== null && (e.alternate = null, Df(a)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (a = e.stateNode, a !== null && ks(a)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Se = null, la = !1;
  function La(e, a, n) {
    for (n = n.child; n !== null; )
      Nf(e, a, n), n = n.sibling;
  }
  function Nf(e, a, n) {
    if (pa && typeof pa.onCommitFiberUnmount == "function")
      try {
        pa.onCommitFiberUnmount(gi, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        de || Ve(n, a), La(
          e,
          a,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !de && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        de || Ve(n, a), Vi(n);
        var t = Se, i = la;
        Kn(n.type) && (Se = n.stateNode, la = !1), La(
          e,
          a,
          n
        ), Bh(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), Se = t, la = i;
        break;
      case 5:
        de || Ve(n, a), Vi(n);
      case 6:
        if (n.tag === 6 && Vi(n), t = Se, i = la, Se = null, La(
          e,
          a,
          n
        ), Se = t, la = i, Se !== null)
          if (la)
            try {
              (Se.nodeType === 9 ? Se.body : Se.nodeName === "HTML" ? Se.ownerDocument.body : Se).removeChild(n.stateNode), re = !0;
            } catch (s) {
              pe(
                n,
                a,
                s
              );
            }
          else
            try {
              Se.removeChild(n.stateNode), re = !0;
            } catch (s) {
              pe(
                n,
                a,
                s
              );
            }
        break;
      case 18:
        Se !== null && (la ? (e = Se, kh(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), hi(e)) : kh(Se, n.stateNode));
        break;
      case 4:
        t = Se, i = la, Se = n.stateNode.containerInfo, la = !0, La(
          e,
          a,
          n
        ), Se = t, la = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Un(2, n, a), de || Un(4, n, a), La(
          e,
          a,
          n
        );
        break;
      case 1:
        de || (Ve(n, a), t = n.stateNode, typeof t.componentWillUnmount == "function" && vf(
          n,
          a,
          t
        )), La(
          e,
          a,
          n
        );
        break;
      case 21:
        La(
          e,
          a,
          n
        );
        break;
      case 22:
        de = (t = de) || n.memoizedState !== null, La(
          e,
          a,
          n
        ), de = t;
        break;
      case 30:
        Ve(n, a), La(
          e,
          a,
          n
        );
        break;
      case 7:
        de || Ve(n, a), La(
          e,
          a,
          n
        );
        break;
      default:
        La(
          e,
          a,
          n
        );
    }
  }
  function jf(e, a) {
    if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        hi(e);
      } catch (n) {
        pe(a, a.return, n);
      }
    }
  }
  function Mf(e, a) {
    if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        hi(e);
      } catch (n) {
        pe(a, a.return, n);
      }
  }
  function kx(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var a = e.stateNode;
        return a === null && (a = e.stateNode = new Rf()), a;
      case 22:
        return e = e.stateNode, a = e._retryCache, a === null && (a = e._retryCache = new Rf()), a;
      default:
        throw Error(d(435, e.tag));
    }
  }
  function vo(e, a) {
    var n = kx(e);
    a.forEach(function(t) {
      if (!n.has(t)) {
        n.add(t);
        var i = jx.bind(null, e, t);
        t.then(i, i);
      }
    });
  }
  function ta(e, a, n) {
    var t = a.deletions;
    if (t !== null)
      for (var i = 0; i < t.length; i++) {
        var s = t[i], o = e, r = a, u = r;
        e: for (; u !== null; ) {
          switch (u.tag) {
            case 27:
              if (Kn(u.type)) {
                Se = u.stateNode, la = !1;
                break e;
              }
              break;
            case 5:
              Se = u.stateNode, la = !1;
              break e;
            case 3:
            case 4:
              Se = u.stateNode.containerInfo, la = !0;
              break e;
          }
          u = u.return;
        }
        if (Se === null) throw Error(d(160));
        Nf(o, r, s), Se = null, la = !1, o = s.alternate, o !== null && (o.return = null), s.return = null;
      }
    if (a.subtreeFlags & 13886)
      for (a = a.child; a !== null; )
        Of(a, e, n), a = a.sibling;
  }
  var qa = null;
  function Of(e, a, n) {
    var t = e.alternate, i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (i & 4 && (t = e.updateQueue, t = t !== null ? t.events : null, t !== null))
          for (var s = 0; s < t.length; s++) {
            var o = t[s];
            o.ref.impl = o.nextImpl;
          }
        ta(a, e, n), ia(e), i & 4 && (Un(3, e, e.return), Ki(3, e), Un(5, e, e.return));
        break;
      case 1:
        ta(a, e, n), ia(e), i & 512 && (de || t === null || Ve(t, t.return)), i & 64 && Le && (e = e.updateQueue, e !== null && (a = e.callbacks, a !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? a : n.concat(a))));
        break;
      case 26:
        if (s = qa, ta(a, e, n), ia(e), i & 512 && (de || t === null || Ve(t, t.return)), i & 4)
          if (i = t !== null ? t.memoizedState : null, n = e.memoizedState, t === null)
            if (n === null)
              if (e.stateNode === null)
                if (Le)
                  e.stateNode = vh(
                    e.type,
                    e.memoizedProps,
                    a.containerInfo,
                    e
                  );
                else {
                  e: {
                    a = e.type, n = e.memoizedProps, i = s.ownerDocument || s;
                    a: switch (a) {
                      case "title":
                        t = i.getElementsByTagName("title")[0], (!t || t[yi] || t[Ye] || t.namespaceURI === "http://www.w3.org/2000/svg" || t.hasAttribute("itemprop")) && (t = i.createElement(a), i.head.insertBefore(
                          t,
                          i.querySelector("head > title")
                        )), Pe(t, a, n), t[Ye] = e, _e(t), a = t;
                        break e;
                      case "link":
                        if (s = Yh(
                          "link",
                          "href",
                          i
                        ).get(a + (n.href || ""))) {
                          for (o = 0; o < s.length; o++)
                            if (t = s[o], t.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && t.getAttribute("rel") === (n.rel == null ? null : n.rel) && t.getAttribute("title") === (n.title == null ? null : n.title) && t.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              s.splice(o, 1);
                              break a;
                            }
                        }
                        t = i.createElement(a), Pe(t, a, n), i.head.appendChild(t);
                        break;
                      case "meta":
                        if (s = Yh(
                          "meta",
                          "content",
                          i
                        ).get(a + (n.content || ""))) {
                          for (o = 0; o < s.length; o++)
                            if (t = s[o], t.getAttribute("content") === (n.content == null ? null : "" + n.content) && t.getAttribute("name") === (n.name == null ? null : n.name) && t.getAttribute("property") === (n.property == null ? null : n.property) && t.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && t.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              s.splice(o, 1);
                              break a;
                            }
                        }
                        t = i.createElement(a), Pe(t, a, n), i.head.appendChild(t);
                        break;
                      default:
                        throw Error(d(468, a));
                    }
                    t[Ye] = e, _e(t), a = t;
                  }
                  e.stateNode = a;
                }
              else
                Le || bc(s, e.type, e.stateNode);
            else
              e.stateNode = Hh(
                s,
                n,
                e.memoizedProps
              );
          else
            i !== n ? (i === null ? (a = t.stateNode, a === null || de || a.parentNode.removeChild(a)) : i.count--, n === null ? Le || bc(s, e.type, e.stateNode) : Hh(s, n, e.memoizedProps)) : n === null && e.stateNode !== null && zl(
              e,
              e.memoizedProps,
              t.memoizedProps
            );
        break;
      case 27:
        ta(a, e, n), ia(e), i & 512 && (de || t === null || Ve(t, t.return)), t !== null && i & 4 && zl(
          e,
          e.memoizedProps,
          t.memoizedProps
        );
        break;
      case 5:
        if (s = Fa, Fa = !1, ta(a, e, n), Fa = s, ia(e), i & 512 && (de || t === null || Ve(t, t.return)), e.flags & 32) {
          a = e.stateNode;
          try {
            Dt(a, ""), re = !0;
          } catch (k) {
            pe(e, e.return, k);
          }
        }
        i & 4 && e.stateNode != null && (a = e.memoizedProps, zl(
          e,
          a,
          t !== null ? t.memoizedProps : a
        )), i & 1024 && (jl = !0);
        break;
      case 6:
        if (ta(a, e, n), ia(e), i & 4) {
          if (e.stateNode === null)
            throw Error(d(162));
          a = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = a, re = !0;
          } catch (k) {
            pe(e, e.return, k);
          }
        }
        break;
      case 3:
        if (re = !1, jo = null, s = qa, qa = as(a.containerInfo), ta(a, e, n), qa = s, ia(e), i & 4 && t !== null && t.memoizedState.isDehydrated)
          try {
            hi(a.containerInfo);
          } catch (k) {
            pe(e, e.return, k);
          }
        jl && (jl = !1, Bf(e)), re = !1;
        break;
      case 4:
        i = Fa, Fa = Le, t = eu(), s = qa, qa = as(
          e.stateNode.containerInfo
        ), ta(a, e, n), ia(e), qa = s, re && Pi && (go = !0), re = t, Fa = i;
        break;
      case 12:
        ta(a, e, n), ia(e);
        break;
      case 31:
        ta(a, e, n), ia(e), i & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, vo(e, a)));
        break;
      case 13:
        ta(a, e, n), ia(e), e.child.flags & 8192 && e.memoizedState !== null != (t !== null && t.memoizedState !== null) && (ko = ha()), i & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, vo(e, a)));
        break;
      case 22:
        s = e.memoizedState !== null, o = t !== null && t.memoizedState !== null;
        var r = Le, u = de, v = Fa;
        Le = r || s, Fa = v || s, de = u || o, ta(a, e, n), de = u, Fa = v, Le = r, ia(e), i & 8192 && (a = e.stateNode, a._visibility = s ? a._visibility & -2 : a._visibility | 1, !s || t === null || o || Le || de || (a = o || de, n = Le, t = de, Le = s || Le, de = a, Ln(e, 2), Le = n, de = t), !s && Fa || Ol(e, s)), i & 4 && (a = e.updateQueue, a !== null && (n = a.retryQueue, n !== null && (a.retryQueue = null, vo(e, n))));
        break;
      case 19:
        ta(a, e, n), ia(e), i & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, vo(e, a)));
        break;
      case 30:
        i & 512 && (de || t === null || Ve(t, t.return)), i = eu(), s = Pi, o = (n & 335544064) === n, r = e.memoizedProps, Pi = o && un(
          r.default,
          r.update
        ) !== "none", ta(a, e, n), ia(e), o && t !== null && re && (e.flags |= 4), Pi = s, re = i;
        break;
      case 21:
        break;
      case 7:
        i & 512 && (de || t === null || Ve(t, t.return)), t && t.stateNode !== null && (t.stateNode._fragmentFiber = e);
      default:
        ta(a, e, n), ia(e);
    }
  }
  function ia(e) {
    var a = e.flags;
    if (a & 2) {
      try {
        for (var n, t = e.return; t !== null; ) {
          if (bf(t)) {
            n = t;
            break;
          }
          t = t.return;
        }
        t = null;
        for (var i = e.return; i !== null; ) {
          if (xl(i)) {
            var s = i.stateNode;
            t === null ? t = [s] : t.push(s);
          }
          if (wl(i)) break;
          i = i.return;
        }
        var o = t;
        if (n == null) throw Error(d(160));
        switch (n.tag) {
          case 27:
            var r = n.stateNode, u = Cl(e);
            uo(
              e,
              u,
              r,
              o
            );
            break;
          case 5:
            var v = n.stateNode;
            n.flags & 32 && (Dt(v, ""), n.flags &= -33);
            var k = Cl(e);
            uo(
              e,
              k,
              v,
              o
            );
            break;
          case 3:
          case 4:
            var S = n.stateNode.containerInfo, g = Cl(e);
            Tl(
              e,
              g,
              S,
              o
            );
            break;
          default:
            throw Error(d(161));
        }
      } catch (b) {
        pe(e, e.return, b);
      }
      e.flags &= -3;
    }
    a & 4096 && (e.flags &= -4097);
  }
  function Bf(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var a = e;
        Bf(a), a.tag === 5 && a.flags & 1024 && (a = a.stateNode, fi = !0, a.reset(), fi = !1), e = e.sibling;
      }
  }
  function Xt(e, a) {
    if (a.subtreeFlags & 9270)
      for (a = a.child; a !== null; )
        _f(a, e), a = a.sibling;
    else Tf(a);
  }
  function _f(e, a) {
    var n = e.alternate;
    if (n === null) Rl(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Ml = Wa = !1, xf(), Xt(a, e), !Wa && !go) {
            if (e = Ja, e !== null)
              for (var t = 0; t < e.length; t += 3) {
                n = e[t];
                var i = e[t + 1];
                Sh(n, e[t + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + i + ")"
                  }
                );
              }
            e = a.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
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
            )), Ml = !0;
          }
          Ja = null;
          break;
        case 5:
          Xt(a, e);
          break;
        case 4:
          t = Wa, Wa = !1, Xt(a, e), Wa && (go = !0), Wa = t;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? Rl(e, !1) : Xt(a, e));
          break;
        case 30:
          t = Wa, i = xf(), Wa = !1, Xt(a, e), Wa && (e.flags |= 4);
          var s = e.memoizedProps, o = e.stateNode;
          a = cn(s, o), o = cn(n.memoizedProps, o);
          var r = un(s.default, s.update);
          r === "none" ? a = !1 : (s = n.memoizedState, n.memoizedState = null, n = e.child, ra = 0, a = Nl(
            e,
            n,
            a,
            o,
            r,
            s,
            !0
          ), ra !== (s === null ? 0 : s.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && a ? (ni(
            e,
            e.memoizedProps.onUpdate
          ), Ja = i) : i !== null && (i.push.apply(i, Ja), Ja = i), Wa = (e.flags & 32) !== 0 ? !0 : t;
          break;
        default:
          Xt(a, e);
      }
  }
  function en(e, a) {
    if (a.subtreeFlags & 8772)
      for (a = a.child; a !== null; )
        Af(e, a.alternate, a), a = a.sibling;
  }
  function Ln(e, a) {
    for (e = e.child; e !== null; ) {
      var n = e, t = a;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Un(4, n, n.return), Ln(
            n,
            t
          );
          break;
        case 1:
          Ve(n, n.return);
          var i = n.stateNode;
          typeof i.componentWillUnmount == "function" && vf(
            n,
            n.return,
            i
          ), Ln(
            n,
            t
          );
          break;
        case 27:
          (t & 2) !== 0 && Bh(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          Ve(n, n.return), n.tag !== 5 && n.tag !== 27 || Vi(n), Ln(
            n,
            t
          );
          break;
        case 6:
          Vi(n);
          break;
        case 26:
          Ve(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || de || i.parentNode.removeChild(i), Ln(
            n,
            t
          );
          break;
        case 22:
          n.memoizedState === null && Ln(
            n,
            t
          );
          break;
        case 30:
          Ve(n, n.return), Ln(
            n,
            t
          );
          break;
        case 7:
          Ve(n, n.return);
        default:
          Ln(
            n,
            t
          );
      }
      e = e.sibling;
    }
  }
  function Ha(e, a, n) {
    for (n = (a.subtreeFlags & 8772) !== 0 ? n : n & -2, a = a.child; a !== null; ) {
      var t = a.alternate, i = e, s = a, o = s.flags, r = (n & 1) !== 0;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          Ha(
            i,
            s,
            n
          ), Ki(4, s);
          break;
        case 1:
          if (Ha(
            i,
            s,
            n
          ), t = s, i = t.stateNode, typeof i.componentDidMount == "function")
            try {
              i.componentDidMount();
            } catch (k) {
              pe(t, t.return, k);
            }
          if (t = s, i = t.updateQueue, i !== null) {
            var u = t.stateNode;
            try {
              var v = i.shared.hiddenCallbacks;
              if (v !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < v.length; i++)
                  td(v[i], u);
            } catch (k) {
              pe(t, t.return, k);
            }
          }
          r && o & 64 && mf(s), Xa(s, s.return);
          break;
        case 27:
          (n & 2) !== 0 && kf(s);
        case 5:
          s.tag !== 5 && s.tag !== 27 || yf(s), Ha(
            i,
            s,
            n
          ), r && t === null && o & 4 && Sl(s), Xa(s, s.return);
          break;
        case 6:
          yf(s);
          break;
        case 26:
          u = s.stateNode, s.memoizedState !== null || u === null || Le || bc(
            as(u.ownerDocument),
            s.type,
            u
          ), Ha(
            i,
            s,
            n
          ), r && t === null && o & 4 && Sl(s), Xa(s, s.return);
          break;
        case 12:
          Ha(
            i,
            s,
            n
          );
          break;
        case 31:
          Ha(
            i,
            s,
            n
          ), r && o & 4 && jf(i, s);
          break;
        case 13:
          Ha(
            i,
            s,
            n
          ), r && o & 4 && Mf(i, s);
          break;
        case 22:
          s.memoizedState === null && Ha(
            i,
            s,
            n
          ), Xa(s, s.return);
          break;
        case 30:
          Ha(
            i,
            s,
            n
          ), Xa(s, s.return);
          break;
        case 7:
          Xa(s, s.return);
        default:
          Ha(
            i,
            s,
            n
          );
      }
      a = a.sibling;
    }
  }
  function _l(e, a) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (e = a.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Ni(n));
  }
  function Ul(e, a) {
    e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && Ni(e));
  }
  function Ma(e, a, n, t) {
    var i = (n & 335544064) === n;
    if (a.subtreeFlags & (i ? 10262 : 10256))
      for (a = a.child; a !== null; )
        Uf(
          e,
          a,
          n,
          t
        ), a = a.sibling;
    else i && Cf(a);
  }
  function Uf(e, a, n, t) {
    var i = (n & 335544064) === n;
    i && a.alternate === null && a.return !== null && a.return.alternate !== null && po(a);
    var s = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Ma(
          e,
          a,
          n,
          t
        ), s & 2048 && Ki(9, a);
        break;
      case 1:
        Ma(
          e,
          a,
          n,
          t
        );
        break;
      case 3:
        Ma(
          e,
          a,
          n,
          t
        ), i && Ml && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), s & 2048 && (s = null, a.alternate !== null && (s = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== s && (a.refCount++, s != null && Ni(s)));
        break;
      case 12:
        if (s & 2048) {
          Ma(
            e,
            a,
            n,
            t
          ), s = a.stateNode;
          try {
            var o = a.memoizedProps, r = o.id, u = o.onPostCommit;
            typeof u == "function" && u(
              r,
              a.alternate === null ? "mount" : "update",
              s.passiveEffectDuration,
              -0
            );
          } catch (v) {
            pe(a, a.return, v);
          }
        } else
          Ma(
            e,
            a,
            n,
            t
          );
        break;
      case 31:
        Ma(
          e,
          a,
          n,
          t
        );
        break;
      case 13:
        Ma(
          e,
          a,
          n,
          t
        );
        break;
      case 23:
        break;
      case 22:
        o = a.stateNode, r = a.alternate, a.memoizedState !== null ? (i && r !== null && r.memoizedState === null && po(r), o._visibility & 2 ? Ma(
          e,
          a,
          n,
          t
        ) : $i(
          e,
          a
        )) : (i && r !== null && r.memoizedState !== null && po(a), o._visibility & 2 ? Ma(
          e,
          a,
          n,
          t
        ) : (o._visibility |= 2, Jt(
          e,
          a,
          n,
          t,
          (a.subtreeFlags & 10256) !== 0 || !1
        ))), s & 2048 && _l(r, a);
        break;
      case 24:
        Ma(
          e,
          a,
          n,
          t
        ), s & 2048 && Ul(a.alternate, a);
        break;
      case 30:
        i && (s = a.alternate, s !== null && (Ia(s.child, !0), Ia(a.child, !0))), Ma(
          e,
          a,
          n,
          t
        );
        break;
      default:
        Ma(
          e,
          a,
          n,
          t
        );
    }
  }
  function Jt(e, a, n, t, i) {
    for (i = i && ((a.subtreeFlags & 10256) !== 0 || !1), a = a.child; a !== null; ) {
      var s = e, o = a, r = n, u = t, v = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          Jt(
            s,
            o,
            r,
            u,
            i
          ), Ki(8, o);
          break;
        case 23:
          break;
        case 22:
          var k = o.stateNode;
          o.memoizedState !== null ? k._visibility & 2 ? Jt(
            s,
            o,
            r,
            u,
            i
          ) : $i(
            s,
            o
          ) : (k._visibility |= 2, Jt(
            s,
            o,
            r,
            u,
            i
          )), i && v & 2048 && _l(
            o.alternate,
            o
          );
          break;
        case 24:
          Jt(
            s,
            o,
            r,
            u,
            i
          ), i && v & 2048 && Ul(o.alternate, o);
          break;
        default:
          Jt(
            s,
            o,
            r,
            u,
            i
          );
      }
      a = a.sibling;
    }
  }
  function $i(e, a) {
    if (a.subtreeFlags & 10256)
      for (a = a.child; a !== null; ) {
        var n = e, t = a, i = t.flags;
        switch (t.tag) {
          case 22:
            $i(n, t), i & 2048 && _l(
              t.alternate,
              t
            );
            break;
          case 24:
            $i(n, t), i & 2048 && Ul(t.alternate, t);
            break;
          default:
            $i(n, t);
        }
        a = a.sibling;
      }
  }
  var gt = 8192;
  function mt(e, a, n) {
    if (e.subtreeFlags & gt)
      for (e = e.child; e !== null; )
        Lf(
          e,
          a,
          n
        ), e = e.sibling;
  }
  function Lf(e, a, n) {
    switch (e.tag) {
      case 26:
        mt(
          e,
          a,
          n
        ), e.flags & gt && (e.memoizedState !== null ? TS(
          n,
          qa,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (a & 335544128) === a && Vh(n, e)));
        break;
      case 5:
        mt(
          e,
          a,
          n
        ), e.flags & gt && (e = e.stateNode, (a & 335544128) === a && Vh(n, e));
        break;
      case 3:
      case 4:
        var t = qa;
        qa = as(e.stateNode.containerInfo), mt(
          e,
          a,
          n
        ), qa = t;
        break;
      case 22:
        e.memoizedState === null && (t = e.alternate, t !== null && t.memoizedState !== null ? (t = gt, gt = 16777216, mt(
          e,
          a,
          n
        ), gt = t) : mt(
          e,
          a,
          n
        ));
        break;
      case 30:
        if ((e.flags & gt) !== 0 && (t = e.memoizedProps.name, t != null && t !== "auto")) {
          var i = e.stateNode;
          i.paired = null, ba === null && (ba = /* @__PURE__ */ new Map()), ba.set(t, i);
        }
        mt(
          e,
          a,
          n
        );
        break;
      default:
        mt(
          e,
          a,
          n
        );
    }
  }
  function qf(e) {
    var a = e.alternate;
    if (a !== null && (e = a.child, e !== null)) {
      a.child = null;
      do
        a = e.sibling, e.sibling = null, e = a;
      while (e !== null);
    }
  }
  function Zi(e) {
    var a = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (a !== null)
        for (var n = 0; n < a.length; n++) {
          var t = a[n];
          qe = t, Yf(
            t,
            e
          );
        }
      qf(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Hf(e), e = e.sibling;
  }
  function Hf(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Zi(e), e.flags & 2048 && Un(9, e, e.return);
        break;
      case 3:
        Zi(e);
        break;
      case 12:
        Zi(e);
        break;
      case 22:
        var a = e.stateNode;
        e.memoizedState !== null && a._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (a._visibility &= -3, yo(e)) : Zi(e);
        break;
      default:
        Zi(e);
    }
  }
  function yo(e) {
    var a = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (a !== null)
        for (var n = 0; n < a.length; n++) {
          var t = a[n];
          qe = t, Yf(
            t,
            e
          );
        }
      qf(e);
    }
    for (e = e.child; e !== null; ) {
      switch (a = e, a.tag) {
        case 0:
        case 11:
        case 15:
          Un(8, a, a.return), yo(a);
          break;
        case 22:
          n = a.stateNode, n._visibility & 2 && (n._visibility &= -3, yo(a));
          break;
        default:
          yo(a);
      }
      e = e.sibling;
    }
  }
  function Yf(e, a) {
    for (; qe !== null; ) {
      var n = qe;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Un(8, n, a);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var t = n.memoizedState.cachePool.pool;
            t != null && t.refCount++;
          }
          break;
        case 24:
          Ni(n.memoizedState.cache);
      }
      if (t = n.child, t !== null) t.return = n, qe = t;
      else
        e: for (n = e; qe !== null; ) {
          t = qe;
          var i = t.sibling, s = t.return;
          if (Df(t), t === n) {
            qe = null;
            break e;
          }
          if (i !== null) {
            i.return = s, qe = i;
            break e;
          }
          qe = s;
        }
    }
  }
  var wx = {
    getCacheForType: function(e) {
      var a = Qe(Ae), n = a.data.get(e);
      return n === void 0 && (n = e(), a.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return Qe(Ae).controller.signal;
    }
  }, xx = typeof WeakMap == "function" ? WeakMap : Map, ue = 0, be = null, F = null, ne = 0, he = 0, ka = null, qn = !1, It = !1, Ll = !1, bn = 0, Te = 0, Hn = 0, vt = 0, bo = 0, wa = 0, Ft = 0, Xi = null, ca = null, ql = !1, ko = 0, Qf = 0, wo = 1 / 0, xo = null, Yn = null, ze = 0, Ya = null, yt = null, an = 0, Hl = 0, Yl = null, Gf = null, Wt = null, ei = null, ai = null, Ji = 0, So = null;
  function xa() {
    return (ue & 2) !== 0 && ne !== 0 ? ne & -ne : _.T !== null ? Il() : Vc();
  }
  function Kf() {
    if (wa === 0)
      if ((ne & 536870912) === 0 || J) {
        var e = ms;
        ms <<= 1, (ms & 3932160) === 0 && (ms = 262144), wa = e;
      } else wa = 536870912;
    return e = Ge.current, e !== null && (e.flags |= 32), wa;
  }
  function ni(e, a) {
    if (a != null) {
      var n = e.stateNode, t = n.ref;
      t === null && (t = n.ref = zh(
        cn(e.memoizedProps, n)
      )), ei === null && (ei = []), ei.push(a.bind(null, t));
    }
  }
  function ua(e, a, n) {
    (e === be && (he === 2 || he === 9) || e.cancelPendingCommit !== null) && (ti(e, 0), Qn(
      e,
      ne,
      wa,
      !1
    )), vi(e, n), ((ue & 2) === 0 || e !== be) && (e === be && ((ue & 2) === 0 && (vt |= n), Te === 4 && Qn(
      e,
      ne,
      wa,
      !1
    )), nn(e));
  }
  function Vf(e, a, n) {
    if ((ue & 6) !== 0) throw Error(d(327));
    var t = !n && (a & 127) === 0 && (a & e.expiredLanes) === 0 || mi(e, a), i = t ? Cx(e, a) : Gl(e, a, !0), s = t;
    do {
      if (i === 0) {
        It && !t && Qn(e, a, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, s && !Sx(n)) {
          i = Gl(e, a, !1), s = !1;
          continue;
        }
        if (i === 2) {
          if (s = a, e.errorRecoveryDisabledLanes & s)
            var o = 0;
          else
            o = e.pendingLanes & -536870913, o = o !== 0 ? o : o & 536870912 ? 536870912 : 0;
          if (o !== 0) {
            a = o;
            e: {
              var r = e;
              i = Xi;
              var u = r.current.memoizedState.isDehydrated;
              if (u && (ti(r, o).flags |= 256), o = Gl(
                r,
                o,
                !1
              ), o !== 2 && o !== 6) {
                if (Ll && !u) {
                  r.errorRecoveryDisabledLanes |= s, vt |= s, i = 4;
                  break e;
                }
                s = ca, ca = i, s !== null && (ca === null ? ca = s : ca.push.apply(
                  ca,
                  s
                ));
              }
              i = o;
            }
            if (s = !1, i !== 2) continue;
          }
        }
        if (i === 1) {
          ti(e, 0), Qn(e, a, 0, !0);
          break;
        }
        e: {
          switch (t = e, s = i, s) {
            case 0:
            case 1:
              throw Error(d(345));
            case 4:
              if ((a & 4194048) !== a && (a & 62914560) !== a)
                break;
            case 6:
              Qn(
                t,
                a,
                wa,
                !qn
              );
              break e;
            case 2:
              ca = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(d(329));
          }
          if ((a & 62914560) === a && (i = ko + 300 - ha(), 10 < i)) {
            if (Qn(
              t,
              a,
              wa,
              !qn
            ), ys(t, 0, !0) !== 0) break e;
            an = a, t.timeoutHandle = lc(
              Pf.bind(
                null,
                t,
                n,
                ca,
                xo,
                ql,
                a,
                wa,
                vt,
                Ft,
                qn,
                s,
                "Throttled",
                -0,
                0
              ),
              i
            );
            break e;
          }
          Pf(
            t,
            n,
            ca,
            xo,
            ql,
            a,
            wa,
            vt,
            Ft,
            qn,
            s,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    nn(e);
  }
  function Pf(e, a, n, t, i, s, o, r, u, v, k, S, g, b) {
    e.timeoutHandle = -1;
    var A = a.subtreeFlags, O = (s & 335544064) === s;
    if (S = null, (O || A & 8192 || (A & 16785408) === 16785408) && (S = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Pa
    }, ba = null, Lf(
      a,
      s,
      S
    ), O && (A = S, O = e.containerInfo, O = (O.nodeType === 9 ? O : O.ownerDocument).__reactViewTransition, O != null && (A.count++, A.waitingForViewTransition = !0, A = is.bind(A), O.finished.then(A, A))), A = (s & 62914560) === s ? ko - ha() : (s & 4194048) === s ? Qf - ha() : 0, A = RS(
      S,
      A
    ), A !== null)) {
      an = s, e.cancelPendingCommit = A(
        eh.bind(
          null,
          e,
          a,
          s,
          n,
          t,
          i,
          o,
          r,
          u,
          v,
          k,
          S,
          null,
          g,
          b
        )
      ), Qn(e, s, o, !v);
      return;
    }
    eh(
      e,
      a,
      s,
      n,
      t,
      i,
      o,
      r,
      u,
      v,
      k,
      S
    );
  }
  function Sx(e) {
    for (var a = e; ; ) {
      var n = a.tag;
      if ((n === 0 || n === 11 || n === 15) && a.flags & 16384 && (n = a.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var t = 0; t < n.length; t++) {
          var i = n[t], s = i.getSnapshot;
          i = i.value;
          try {
            if (!va(s(), i)) return !1;
          } catch {
            return !1;
          }
        }
      if (n = a.child, a.subtreeFlags & 16384 && n !== null)
        n.return = a, a = n;
      else {
        if (a === e) break;
        for (; a.sibling === null; ) {
          if (a.return === null || a.return === e) return !0;
          a = a.return;
        }
        a.sibling.return = a.return, a = a.sibling;
      }
    }
    return !0;
  }
  function Qn(e, a, n, t) {
    a = Hc(e, a), a &= ~bo, a &= ~vt, e.suspendedLanes |= a, e.pingedLanes &= ~a, t && (e.warmLanes |= a), t = e.expirationTimes;
    for (var i = a; 0 < i; ) {
      var s = 31 - ga(i), o = 1 << s;
      t[s] = -1, i &= ~o;
    }
    n !== 0 && Qc(e, n, a);
  }
  function zo() {
    return (ue & 6) === 0 ? (Ii(0), !1) : !0;
  }
  function Ql() {
    if (F !== null) {
      if (he === 0)
        var e = F.return;
      else
        e = F, hn = st = null, Jr(e), Gt = null, Oi = 0, e = F;
      for (; e !== null; )
        gf(e.alternate, e), e = e.return;
      F = null;
    }
  }
  function ti(e, a) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, $x(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), an = 0, Ql(), be = e, F = n = dn(e.current, null), ne = a, he = 0, ka = null, qn = !1, It = mi(e, a), Ll = !1, Ft = wa = bo = vt = Hn = Te = 0, ca = Xi = null, ql = !1, bn = Hc(e, a), Ns(), n;
  }
  function $f(e, a) {
    Z = null, _.H = no, a === Qt || a === Qs ? (a = Wu(), he = 3) : a === Ur ? (a = Wu(), he = 4) : he = a === dl ? 8 : a !== null && typeof a == "object" && typeof a.then == "function" ? 6 : 1, ka = a, F === null && (Te = 1, to(
      e,
      Ea(a, e.current)
    ));
  }
  function Zf() {
    var e = Ge.current;
    return e === null ? !0 : (ne & 4194048) === ne ? Ie === null : (ne & 62914560) === ne || (ne & 536870912) !== 0 ? e === Ie : !1;
  }
  function Xf() {
    var e = _.H;
    return _.H = no, e === null ? no : e;
  }
  function Jf() {
    var e = _.A;
    return _.A = wx, e;
  }
  function Co() {
    Te = 4, qn || (ne & 4194048) !== ne && Ge.current !== null || (It = !0), (Hn & 134217727) === 0 && (vt & 134217727) === 0 || be === null || Qn(
      be,
      ne,
      wa,
      !1
    );
  }
  function Gl(e, a, n) {
    var t = ue;
    ue |= 2;
    var i = Xf(), s = Jf();
    (be !== e || ne !== a) && (xo = null, ti(e, a)), a = !1;
    var o = Te;
    e: do
      try {
        if (he !== 0 && F !== null) {
          var r = F, u = ka;
          switch (he) {
            case 8:
              Ql(), o = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Ge.current === null && (a = !0);
              var v = he;
              if (he = 0, ka = null, ii(e, r, u, v), n && It) {
                o = 0;
                break e;
              }
              break;
            default:
              v = he, he = 0, ka = null, ii(e, r, u, v);
          }
        }
        zx(), o = Te;
        break;
      } catch (k) {
        $f(e, k);
      }
    while (!0);
    return a && e.shellSuspendCounter++, hn = st = null, ue = t, _.H = i, _.A = s, F === null && (be = null, ne = 0, Ns()), o;
  }
  function zx() {
    for (; F !== null; ) If(F);
  }
  function Cx(e, a) {
    var n = ue;
    ue |= 2;
    var t = Xf(), i = Jf();
    be !== e || ne !== a ? (xo = null, wo = ha() + 500, ti(e, a)) : It = mi(
      e,
      a
    );
    e: do
      try {
        if (he !== 0 && F !== null) {
          a = F;
          var s = ka;
          a: switch (he) {
            case 1:
              he = 0, ka = null, ii(e, a, s, 1);
              break;
            case 2:
            case 9:
              if (Iu(s)) {
                he = 0, ka = null, Ff(a);
                break;
              }
              a = function() {
                he !== 2 && he !== 9 || be !== e || (he = 7), nn(e);
              }, s.then(a, a);
              break e;
            case 3:
              he = 7;
              break e;
            case 4:
              he = 5;
              break e;
            case 7:
              Iu(s) ? (he = 0, ka = null, Ff(a)) : (he = 0, ka = null, ii(e, a, s, 7));
              break;
            case 5:
              var o = null;
              switch (F.tag) {
                case 26:
                  o = F.memoizedState;
                case 5:
                case 27:
                  var r = F;
                  if (o ? Gh(o) : r.stateNode.complete) {
                    he = 0, ka = null;
                    var u = r.sibling;
                    if (u !== null) F = u;
                    else {
                      var v = r.return;
                      v !== null ? (F = v, To(v)) : F = null;
                    }
                    break a;
                  }
              }
              he = 0, ka = null, ii(e, a, s, 5);
              break;
            case 6:
              he = 0, ka = null, ii(e, a, s, 6);
              break;
            case 8:
              Ql(), Te = 6;
              break e;
            default:
              throw Error(d(462));
          }
        }
        Tx();
        break;
      } catch (k) {
        $f(e, k);
      }
    while (!0);
    return hn = st = null, _.H = t, _.A = i, ue = n, F !== null ? 0 : (be = null, ne = 0, Ns(), Te);
  }
  function Tx() {
    for (; F !== null && !Gw(); )
      If(F);
  }
  function If(e) {
    var a = hf(e.alternate, e, bn);
    e.memoizedProps = e.pendingProps, a === null ? To(e) : F = a;
  }
  function Ff(e) {
    var a = e, n = a.alternate;
    switch (a.tag) {
      case 15:
      case 0:
        a = of(
          n,
          a,
          a.pendingProps,
          a.type,
          void 0,
          ne
        );
        break;
      case 11:
        a = of(
          n,
          a,
          a.pendingProps,
          a.type.render,
          a.ref,
          ne
        );
        break;
      case 5:
        Jr(a);
        var t = a;
        t === Ue && (J ? (Us(t), t.tag === 5 && t.stateNode != null && (we = t.stateNode)) : (Us(t), J = !0));
      default:
        gf(n, a), a = F = Hu(a, bn), a = hf(n, a, bn);
    }
    e.memoizedProps = e.pendingProps, a === null ? To(e) : F = a;
  }
  function ii(e, a, n, t) {
    hn = st = null, Jr(a), Gt = null, Oi = 0;
    var i = a.return;
    try {
      if (hx(
        e,
        i,
        a,
        n,
        ne
      )) {
        Te = 1, to(
          e,
          Ea(n, e.current)
        ), F = null;
        return;
      }
    } catch (s) {
      if (i !== null) throw F = i, s;
      Te = 1, to(
        e,
        Ea(n, e.current)
      ), F = null;
      return;
    }
    a.flags & 32768 ? (J || t === 1 ? e = !0 : It || (ne & 536870912) !== 0 ? e = !1 : (qn = e = !0, (t === 2 || t === 9 || t === 3 || t === 6) && (t = Ge.current, t !== null && t.tag === 13 && (t.flags |= 16384))), Wf(a, e)) : To(a);
  }
  function To(e) {
    var a = e;
    do {
      if ((a.flags & 32768) !== 0) {
        Wf(
          a,
          qn
        );
        return;
      }
      e = a.return;
      var n = vx(
        a.alternate,
        a,
        bn
      );
      if (n !== null) {
        F = n;
        return;
      }
      if (a = a.sibling, a !== null) {
        F = a;
        return;
      }
      F = a = e;
    } while (a !== null);
    Te === 0 && (Te = 5);
  }
  function Wf(e, a) {
    do {
      var n = yx(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, F = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !a && (e = e.sibling, e !== null)) {
        F = e;
        return;
      }
      F = e = n;
    } while (e !== null);
    Te = 6, F = null;
  }
  function eh(e, a, n, t, i, s, o, r, u, v, k, S) {
    e.cancelPendingCommit = null;
    do
      Ro();
    while (ze !== 0);
    if ((ue & 6) !== 0) throw Error(d(327));
    if (a !== null) {
      if (a === e.current) throw Error(d(177));
      e === be && (F = be = null, ne = 0), yt = a, Ya = e, an = n, Yl = i, Gf = t, Rx(
        e,
        a,
        n,
        o,
        r,
        u,
        S
      );
    }
  }
  function Rx(e, a, n, t, i, s, o) {
    var r = a.lanes | a.childLanes;
    if (Hl = r, r |= zr, Ww(
      e,
      n,
      r,
      t,
      i,
      s
    ), ei = null, (n & 335544064) === n ? (ai = ax(e), t = 10262) : (ai = null, t = 10256), (a.subtreeFlags & t) !== 0 || (a.flags & t) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Mx(ps, function() {
      return $l(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), fo = !1, t = (a.flags & 13878) !== 0, (a.subtreeFlags & 13878) !== 0 || t) {
      t = _.T, _.T = null, i = V.p, V.p = 2, s = ue, ue |= 4;
      try {
        bx(e, a, n);
      } finally {
        ue = s, V.p = i, _.T = t;
      }
    }
    ze = 1, fo ? Wt = Wx(
      o,
      e.containerInfo,
      ai,
      Kl,
      Vl,
      Ex,
      Pl,
      $l,
      Ax
    ) : (Kl(), Vl(), Pl());
  }
  function Ax(e) {
    if (ze !== 0) {
      var a = Ya.onRecoverableError;
      a(e, { componentStack: null });
    }
  }
  function Ex() {
    ze === 3 && (ze = 0, _f(yt, Ya), ze = 4);
  }
  function Kl() {
    if (ze === 1) {
      ze = 0;
      var e = Ya, a = yt, n = an, t = (a.flags & 13878) !== 0;
      if ((a.subtreeFlags & 13878) !== 0 || t) {
        t = _.T, _.T = null;
        var i = V.p;
        V.p = 2;
        var s = ue;
        ue |= 4;
        try {
          Pi = go = !1, Of(a, e, n), n = sc;
          var o = Du(e.containerInfo), r = n.focusedElem, u = n.selectionRange;
          if (o !== r && r && r.ownerDocument && Eu(
            r.ownerDocument.documentElement,
            r
          )) {
            if (u !== null && br(r)) {
              var v = u.start, k = u.end;
              if (k === void 0 && (k = v), "selectionStart" in r)
                r.selectionStart = v, r.selectionEnd = Math.min(
                  k,
                  r.value.length
                );
              else {
                var S = r.ownerDocument || document, g = S && S.defaultView || window;
                if (g.getSelection) {
                  var b = g.getSelection(), A = r.textContent.length, O = Math.min(u.start, A), X = u.end === void 0 ? O : Math.min(u.end, A);
                  !b.extend && O > X && (o = X, X = O, O = o);
                  var m = Au(
                    r,
                    O
                  ), f = Au(
                    r,
                    X
                  );
                  if (m && f && (b.rangeCount !== 1 || b.anchorNode !== m.node || b.anchorOffset !== m.offset || b.focusNode !== f.node || b.focusOffset !== f.offset)) {
                    var y = S.createRange();
                    y.setStart(m.node, m.offset), b.removeAllRanges(), O > X ? (b.addRange(y), b.extend(f.node, f.offset)) : (y.setEnd(f.node, f.offset), b.addRange(y));
                  }
                }
              }
            }
            for (S = [], b = r; b = b.parentNode; )
              b.nodeType === 1 && S.push({
                element: b,
                left: b.scrollLeft,
                top: b.scrollTop
              });
            for (typeof r.focus == "function" && r.focus(), r = 0; r < S.length; r++) {
              var x = S[r];
              x.element.scrollLeft = x.left, x.element.scrollTop = x.top;
            }
          }
          fi = !!ic, sc = ic = null;
        } finally {
          ue = s, V.p = i, _.T = t;
        }
      }
      e.current = a, ze = 2;
    }
  }
  function Vl() {
    if (ze === 2) {
      ze = 0;
      var e = Ya, a = yt, n = (a.flags & 8772) !== 0;
      if ((a.subtreeFlags & 8772) !== 0 || n) {
        n = _.T, _.T = null;
        var t = V.p;
        V.p = 2;
        var i = ue;
        ue |= 4;
        try {
          Af(e, a.alternate, a);
        } finally {
          ue = i, V.p = t, _.T = n;
        }
      }
      ze = 3;
    }
  }
  function Pl() {
    if (ze === 4 || ze === 3) {
      ze = 0;
      var e = Wt;
      Wt = null, Kw();
      var a = Ya, n = yt, t = an, i = Gf, s = (t & 335544064) === t ? 10262 : 10256;
      if ((n.subtreeFlags & s) !== 0 || (n.flags & s) !== 0 ? ze = 5 : (ze = 0, yt = Ya = null, ah(a, a.pendingLanes)), s = a.pendingLanes, s === 0 && (Yn = null), ar(t), n = n.stateNode, pa && typeof pa.onCommitFiberRoot == "function")
        try {
          pa.onCommitFiberRoot(
            gi,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (i !== null) {
        n = _.T, s = V.p, V.p = 2, _.T = null;
        try {
          for (var o = a.onRecoverableError, r = 0; r < i.length; r++) {
            var u = i[r];
            o(u.value, {
              componentStack: u.stack
            });
          }
        } finally {
          _.T = n, V.p = s;
        }
      }
      if (i = ei, o = ai, ai = null, i !== null && (ei = null, o === null && (o = []), e !== null))
        for (u = 0; u < i.length; u++)
          n = (0, i[u])(
            o
          ), n !== void 0 && e.finished.finally(n);
      (an & 3) !== 0 && Ro(), nn(a), s = a.pendingLanes, (t & 261930) !== 0 && (s & 42) !== 0 ? a === So ? Ji++ : (Ji = 0, So = a) : (Ji = 0, So = null), Ii(0);
    }
  }
  function ah(e, a) {
    (e.pooledCacheLanes &= a) === 0 && (a = e.pooledCache, a != null && (e.pooledCache = null, Ni(a)));
  }
  function Ro() {
    return Wt !== null && (Wt.skipTransition(), Wt = null), Kl(), Vl(), Pl(), $l();
  }
  function $l() {
    if (ze !== 5) return !1;
    var e = Ya, a = Hl;
    Hl = 0;
    var n = ar(an), t = _.T, i = V.p;
    try {
      V.p = 32 > n ? 32 : n, _.T = null, n = Yl, Yl = null;
      var s = Ya, o = an;
      if (ze = 0, yt = Ya = null, an = 0, (ue & 6) !== 0) throw Error(d(331));
      var r = ue;
      if (ue |= 4, Hf(s.current), Uf(
        s,
        s.current,
        o,
        n
      ), ue = r, Ii(0, !1), pa && typeof pa.onPostCommitFiberRoot == "function")
        try {
          pa.onPostCommitFiberRoot(gi, s);
        } catch {
        }
      return !0;
    } finally {
      V.p = i, _.T = t, ah(e, a);
    }
  }
  function nh(e, a, n) {
    a = Ea(n, a), a = ul(e.stateNode, a, 2), e = Mn(e, a, 2), e !== null && (vi(e, 2), nn(e));
  }
  function pe(e, a, n) {
    if (e.tag === 3)
      nh(e, e, n);
    else
      for (; a !== null; ) {
        if (a.tag === 3) {
          nh(
            a,
            e,
            n
          );
          break;
        } else if (a.tag === 1) {
          var t = a.stateNode;
          if (typeof a.type.getDerivedStateFromError == "function" || typeof t.componentDidCatch == "function" && (Yn === null || !Yn.has(t))) {
            e = Ea(n, e), n = Id(2), t = Mn(a, n, 2), t !== null && (Fd(
              n,
              t,
              a,
              e
            ), vi(t, 2), nn(t));
            break;
          }
        }
        a = a.return;
      }
  }
  function Zl(e, a, n) {
    var t = e.pingCache;
    if (t === null) {
      t = e.pingCache = new xx();
      var i = /* @__PURE__ */ new Set();
      t.set(a, i);
    } else
      i = t.get(a), i === void 0 && (i = /* @__PURE__ */ new Set(), t.set(a, i));
    i.has(n) || (Ll = !0, i.add(n), e = Dx.bind(null, e, a, n), a.then(e, e));
  }
  function Dx(e, a, n) {
    var t = e.pingCache;
    t !== null && t.delete(a), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, be === e && (ne & n) === n && ((Te === 4 || Te === 3 && (ne & 62914560) === ne && 300 > ha() - ko) && (ue & 2) === 0 ? ti(e, 0) : bo |= n, Ft === ne && (Ft = 0)), nn(e);
  }
  function th(e, a) {
    a === 0 && (a = Yc()), e = nt(e, a), e !== null && (vi(e, a), nn(e));
  }
  function Nx(e) {
    var a = e.memoizedState, n = 0;
    a !== null && (n = a.retryLane), th(e, n);
  }
  function jx(e, a) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var t = e.stateNode, i = e.memoizedState;
        i !== null && (n = i.retryLane);
        break;
      case 19:
        t = e.stateNode;
        break;
      case 22:
        t = e.stateNode._retryCache;
        break;
      default:
        throw Error(d(314));
    }
    t !== null && t.delete(a), th(e, n);
  }
  function Mx(e, a) {
    return Io(e, a);
  }
  var si = null, oi = null, Xl = !1, Ao = !1, Jl = !1, Gn = 0;
  function nn(e) {
    e !== oi && e.next === null && (oi === null ? si = oi = e : oi = oi.next = e), Ao = !0, Xl || (Xl = !0, Bx());
  }
  function Ii(e, a) {
    if (!Jl && Ao) {
      Jl = !0;
      do
        for (var n = !1, t = si; t !== null; ) {
          if (e !== 0) {
            var i = t.pendingLanes;
            if (i === 0) var s = 0;
            else {
              var o = t.suspendedLanes, r = t.pingedLanes;
              s = (1 << 31 - ga(42 | e) + 1) - 1, s &= i & ~(o & ~r), s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0;
            }
            s !== 0 && (n = !0, rh(t, s));
          } else
            s = ne, s = ys(
              t,
              t === be ? s : 0,
              t.cancelPendingCommit !== null || t.timeoutHandle !== -1
            ), (s & 3) === 0 || mi(t, s) || (n = !0, rh(t, s));
          t = t.next;
        }
      while (n);
      Jl = !1;
    }
  }
  function Ox() {
    ih();
  }
  function ih() {
    Ao = Xl = !1;
    var e = 0;
    Gn !== 0 && Px() && (e = Gn);
    for (var a = ha(), n = null, t = si; t !== null; ) {
      var i = t.next, s = sh(t, a);
      s === 0 ? (t.next = null, n === null ? si = i : n.next = i, i === null && (oi = n)) : (n = t, (e !== 0 || (s & 3) !== 0) && (Ao = !0)), t = i;
    }
    ze !== 0 && ze !== 5 || Ii(e), Gn !== 0 && (Gn = 0);
  }
  function sh(e, a) {
    for (var n = e.suspendedLanes, t = e.pingedLanes, i = e.expirationTimes, s = e.pendingLanes & -62914561; 0 < s; ) {
      var o = 31 - ga(s), r = 1 << o, u = i[o];
      u === -1 ? ((r & n) === 0 || (r & t) !== 0) && (i[o] = Fw(r, a)) : u <= a && (e.expiredLanes |= r), s &= ~r;
    }
    if (a = be, n = ne, n = ys(
      e,
      e === a ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), t = e.callbackNode, n === 0 || e === a && (he === 2 || he === 9) || e.cancelPendingCommit !== null)
      return t !== null && t !== null && Fo(t), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || mi(e, n)) {
      if (a = n & -n, a === e.callbackPriority) return a;
      switch (t !== null && Fo(t), ar(n)) {
        case 2:
        case 8:
          n = Lc;
          break;
        case 32:
          n = ps;
          break;
        case 268435456:
          n = qc;
          break;
        default:
          n = ps;
      }
      return t = oh.bind(null, e), n = Io(n, t), e.callbackPriority = a, e.callbackNode = n, a;
    }
    return t !== null && t !== null && Fo(t), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function oh(e, a) {
    if (ze !== 0 && ze !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (Ro() && e.callbackNode !== n)
      return null;
    var t = ne;
    return t = ys(
      e,
      e === be ? t : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), t === 0 ? null : (Vf(e, t, a), sh(e, ha()), e.callbackNode != null && e.callbackNode === n ? oh.bind(null, e) : null);
  }
  function rh(e, a) {
    if (Ro()) return null;
    Vf(e, a, !0);
  }
  function Bx() {
    Zx(function() {
      (ue & 6) !== 0 ? Io(
        Uc,
        Ox
      ) : ih();
    });
  }
  function Il() {
    if (Gn === 0) {
      var e = lt;
      e === 0 && (e = gs, gs <<= 1, (gs & 261888) === 0 && (gs = 256)), Gn = e;
    }
    return Gn;
  }
  function lh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Ss(e);
  }
  function _x(e, a, n, t, i) {
    if (a === "submit" && n && n.stateNode === i) {
      var s = lh(
        (i[sa] || null).action
      ), o = t.submitter;
      o && (a = (a = o[sa] || null) ? lh(a.formAction) : o.getAttribute("formAction"), a !== null && (s = a, o = null));
      var r = new Rs(
        "action",
        "action",
        null,
        t,
        i
      );
      e.push({
        event: r,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (t.defaultPrevented) {
                if (Gn !== 0) {
                  var u = new FormData(i, o);
                  sl(
                    n,
                    {
                      pending: !0,
                      data: u,
                      method: i.method,
                      action: s
                    },
                    null,
                    u
                  );
                }
              } else
                typeof s == "function" && (r.preventDefault(), u = new FormData(i, o), sl(
                  n,
                  {
                    pending: !0,
                    data: u,
                    method: i.method,
                    action: s
                  },
                  s,
                  u
                ));
            },
            currentTarget: i
          }
        ]
      });
    }
  }
  for (var Fl = 0; Fl < Sr.length; Fl++) {
    var Wl = Sr[Fl], Ux = Wl.toLowerCase(), Lx = Wl[0].toUpperCase() + Wl.slice(1);
    Ua(
      Ux,
      "on" + Lx
    );
  }
  Ua(Mu, "onAnimationEnd"), Ua(Ou, "onAnimationIteration"), Ua(Bu, "onAnimationStart"), Ua("dblclick", "onDoubleClick"), Ua("focusin", "onFocus"), Ua("focusout", "onBlur"), Ua($1, "onTransitionRun"), Ua(Z1, "onTransitionStart"), Ua(X1, "onTransitionCancel"), Ua(_u, "onTransitionEnd"), At("onMouseEnter", ["mouseout", "mouseover"]), At("onMouseLeave", ["mouseout", "mouseover"]), At("onPointerEnter", ["pointerout", "pointerover"]), At("onPointerLeave", ["pointerout", "pointerover"]), Wn(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Wn(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Wn("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Wn(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Wn(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Wn(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Fi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), qx = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Fi)
  );
  function ch(e, a) {
    a = (a & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var t = e[n], i = t.event;
      t = t.listeners;
      e: {
        var s = void 0;
        if (a)
          for (var o = t.length - 1; 0 <= o; o--) {
            var r = t[o], u = r.instance, v = r.currentTarget;
            if (r = r.listener, u !== s && i.isPropagationStopped())
              break e;
            s = r, i.currentTarget = v;
            try {
              s(i);
            } catch (k) {
              Ds(k);
            }
            i.currentTarget = null, s = u;
          }
        else
          for (o = 0; o < t.length; o++) {
            if (r = t[o], u = r.instance, v = r.currentTarget, r = r.listener, u !== s && i.isPropagationStopped())
              break e;
            s = r, i.currentTarget = v;
            try {
              s(i);
            } catch (k) {
              Ds(k);
            }
            i.currentTarget = null, s = u;
          }
      }
    }
  }
  function W(e, a) {
    var n = a[$c];
    n === void 0 && (n = a[$c] = /* @__PURE__ */ new Set());
    var t = e + "__bubble";
    n.has(t) || (uh(a, e, 2, !1), n.add(t));
  }
  function ec(e, a, n) {
    var t = 0;
    a && (t |= 4), uh(
      n,
      e,
      t,
      a
    );
  }
  var Eo = "_reactListening" + Math.random().toString(36).slice(2);
  function ac(e) {
    if (!e[Eo]) {
      e[Eo] = !0, Jc.forEach(function(n) {
        n !== "selectionchange" && (qx.has(n) || ec(n, !1, e), ec(n, !0, e));
      });
      var a = e.nodeType === 9 ? e : e.ownerDocument;
      a === null || a[Eo] || (a[Eo] = !0, ec("selectionchange", !1, a));
    }
  }
  function uh(e, a, n, t) {
    switch (Wh(a)) {
      case 2:
        var i = NS;
        break;
      case 8:
        i = jS;
        break;
      default:
        i = wc;
    }
    n = i.bind(
      null,
      a,
      n,
      e
    ), i = void 0, !cr || a !== "touchstart" && a !== "touchmove" && a !== "wheel" || (i = !0), t ? i !== void 0 ? e.addEventListener(a, n, {
      capture: !0,
      passive: i
    }) : e.addEventListener(a, n, !0) : i !== void 0 ? e.addEventListener(a, n, {
      passive: i
    }) : e.addEventListener(a, n, !1);
  }
  function nc(e, a, n, t, i) {
    var s = t;
    if ((a & 1) === 0 && (a & 2) === 0 && t !== null)
      e: for (; ; ) {
        if (t === null) return;
        var o = t.tag;
        if (o === 3 || o === 4) {
          var r = t.stateNode.containerInfo;
          if (r === i) break;
          if (o === 4)
            for (o = t.return; o !== null; ) {
              var u = o.tag;
              if ((u === 3 || u === 4) && o.stateNode.containerInfo === i)
                return;
              o = o.return;
            }
          for (; r !== null; ) {
            if (o = Fn(r), o === null) return;
            if (u = o.tag, u === 5 || u === 6 || u === 26 || u === 27) {
              t = s = o;
              continue e;
            }
            r = r.parentNode;
          }
        }
        t = t.return;
      }
    cu(function() {
      var v = s, k = rr(n), S = [];
      e: {
        var g = Uu.get(e);
        if (g !== void 0) {
          var b = Rs, A = e;
          switch (e) {
            case "keypress":
              if (Cs(n) === 0) break e;
            case "keydown":
            case "keyup":
              b = S1;
              break;
            case "focusin":
              A = "focus", b = hr;
              break;
            case "focusout":
              A = "blur", b = hr;
              break;
            case "beforeblur":
            case "afterblur":
              b = hr;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              b = fu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              b = d1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              b = A1;
              break;
            case Mu:
            case Ou:
            case Bu:
              b = p1;
              break;
            case _u:
              b = D1;
              break;
            case "scroll":
            case "scrollend":
              b = c1;
              break;
            case "wheel":
              b = j1;
              break;
            case "copy":
            case "cut":
            case "paste":
              b = m1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              b = pu;
              break;
            case "submit":
              b = T1;
              break;
            case "toggle":
            case "beforetoggle":
              b = O1;
          }
          var O = (a & 4) !== 0, X = !O && (e === "scroll" || e === "scrollend"), m = O ? g !== null ? g + "Capture" : null : g;
          O = [];
          for (var f = v, y; f !== null; ) {
            var x = f;
            if (y = x.stateNode, x = x.tag, x !== 5 && x !== 26 && x !== 27 || y === null || m === null || (x = ki(f, m), x != null && O.push(
              Wi(f, x, y)
            )), X) break;
            f = f.return;
          }
          0 < O.length && (g = new b(
            g,
            A,
            null,
            n,
            k
          ), S.push({ event: g, listeners: O }));
        }
      }
      if ((a & 7) === 0) {
        e: {
          if (b = e === "mouseover" || e === "pointerover", g = e === "mouseout" || e === "pointerout", b && n !== or && (A = n.relatedTarget || n.fromElement) && (Fn(A) || A[Ct]))
            break e;
          (g || b) && (A = k.window === k ? k : (b = k.ownerDocument) ? b.defaultView || b.parentWindow : window, g ? (b = n.relatedTarget || n.toElement, g = v, b = b ? Fn(b) : null, b !== null && (X = E(b), O = b.tag, b !== X || O !== 5 && O !== 27 && O !== 6) && (b = null)) : (g = null, b = v), g !== b && (O = fu, x = "onMouseLeave", m = "onMouseEnter", f = "mouse", (e === "pointerout" || e === "pointerover") && (O = pu, x = "onPointerLeave", m = "onPointerEnter", f = "pointer"), X = g == null ? A : bi(g), y = b == null ? A : bi(b), A = new O(
            x,
            f + "leave",
            g,
            n,
            k
          ), A.target = X, A.relatedTarget = y, x = null, Fn(k) === v && (O = new O(
            m,
            f + "enter",
            b,
            n,
            k
          ), O.target = y, O.relatedTarget = X, x = O), X = x, O = g && b ? Xe(
            g,
            b,
            Hx
          ) : null, g !== null && dh(
            S,
            A,
            g,
            O,
            !1
          ), b !== null && X !== null && dh(
            S,
            X,
            b,
            O,
            !0
          )));
        }
        e: {
          if (g = v ? bi(v) : window, b = g.nodeName && g.nodeName.toLowerCase(), b === "select" || b === "input" && g.type === "file")
            var j = xu;
          else if (ku(g))
            if (Su)
              j = K1;
            else {
              j = Q1;
              var te = Y1;
            }
          else
            b = g.nodeName, !b || b.toLowerCase() !== "input" || g.type !== "checkbox" && g.type !== "radio" ? v && sr(v.elementType) && (j = xu) : j = G1;
          if (j && (j = j(e, v))) {
            wu(
              S,
              j,
              n,
              k
            );
            break e;
          }
          te && te(e, g, v);
        }
        switch (te = v ? bi(v) : window, e) {
          case "focusin":
            (ku(te) || te.contentEditable === "true") && (Ot = te, kr = v, Ai = null);
            break;
          case "focusout":
            Ai = kr = Ot = null;
            break;
          case "mousedown":
            wr = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            wr = !1, Nu(S, n, k);
            break;
          case "selectionchange":
            if (P1) break;
          case "keydown":
          case "keyup":
            Nu(S, n, k);
        }
        var L;
        if (gr)
          e: {
            switch (e) {
              case "compositionstart":
                var G = "onCompositionStart";
                break e;
              case "compositionend":
                G = "onCompositionEnd";
                break e;
              case "compositionupdate":
                G = "onCompositionUpdate";
                break e;
            }
            G = void 0;
          }
        else
          Mt ? yu(e, n) && (G = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (G = "onCompositionStart");
        G && (gu && n.locale !== "ko" && (Mt || G !== "onCompositionStart" ? G === "onCompositionEnd" && Mt && (L = uu()) : (zn = k, ur = "value" in zn ? zn.value : zn.textContent, Mt = !0)), te = Do(v, G), 0 < te.length && (G = new hu(
          G,
          e,
          null,
          n,
          k
        ), S.push({ event: G, listeners: te }), L ? G.data = L : (L = bu(n), L !== null && (G.data = L)))), (L = _1 ? U1(e, n) : L1(e, n)) && (G = Do(v, "onBeforeInput"), 0 < G.length && (te = new hu(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          k
        ), S.push({
          event: te,
          listeners: G
        }), te.data = L)), _x(
          S,
          e,
          v,
          n,
          k
        );
      }
      ch(S, a);
    });
  }
  function Wi(e, a, n) {
    return {
      instance: e,
      listener: a,
      currentTarget: n
    };
  }
  function Do(e, a) {
    for (var n = a + "Capture", t = []; e !== null; ) {
      var i = e, s = i.stateNode;
      if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || s === null || (i = ki(e, n), i != null && t.unshift(
        Wi(e, i, s)
      ), i = ki(e, a), i != null && t.push(
        Wi(e, i, s)
      )), e.tag === 3) return t;
      e = e.return;
    }
    return [];
  }
  function Hx(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function dh(e, a, n, t, i) {
    for (var s = a._reactName, o = []; n !== null && n !== t; ) {
      var r = n, u = r.alternate, v = r.stateNode;
      if (r = r.tag, u !== null && u === t) break;
      r !== 5 && r !== 26 && r !== 27 || v === null || (u = v, i ? (v = ki(n, s), v != null && o.unshift(
        Wi(n, v, u)
      )) : i || (v = ki(n, s), v != null && o.push(
        Wi(n, v, u)
      ))), n = n.return;
    }
    o.length !== 0 && e.push({ event: a, listeners: o });
  }
  var Yx = /\r\n?/g, Qx = /\u0000|\uFFFD/g;
  function fh(e) {
    return (typeof e == "string" ? e : "" + e).replace(Yx, `
`).replace(Qx, "");
  }
  function hh(e, a) {
    return a = fh(a), fh(e) === a;
  }
  function ge(e, a, n, t, i, s) {
    switch (n) {
      case "children":
        if (typeof t == "string")
          a === "body" || a === "textarea" && t === "" || Dt(e, t);
        else if (typeof t == "number" || typeof t == "bigint")
          a !== "body" && Dt(e, "" + t);
        else return;
        break;
      case "className":
        xs(e, "class", t);
        break;
      case "tabIndex":
        xs(e, "tabindex", t);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        xs(e, n, t);
        break;
      case "style":
        ru(e, t, s);
        return;
      case "data":
        if (a !== "object") {
          xs(e, "data", t);
          break;
        }
      case "src":
      case "href":
        if (t === "" && (a !== "a" || n !== "href")) {
          e.removeAttribute(n);
          break;
        }
        if (t == null || typeof t == "function" || typeof t == "symbol" || typeof t == "boolean") {
          e.removeAttribute(n);
          break;
        }
        t = Ss(t), e.setAttribute(n, t);
        break;
      case "action":
      case "formAction":
        if (typeof t == "function") {
          e.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof s == "function" && (n === "formAction" ? (a !== "input" && ge(e, a, "name", i.name, i, null), ge(
            e,
            a,
            "formEncType",
            i.formEncType,
            i,
            null
          ), ge(
            e,
            a,
            "formMethod",
            i.formMethod,
            i,
            null
          ), ge(
            e,
            a,
            "formTarget",
            i.formTarget,
            i,
            null
          )) : (ge(e, a, "encType", i.encType, i, null), ge(e, a, "method", i.method, i, null), ge(e, a, "target", i.target, i, null)));
        if (t == null || typeof t == "symbol" || typeof t == "boolean") {
          e.removeAttribute(n);
          break;
        }
        t = Ss(t), e.setAttribute(n, t);
        break;
      case "onClick":
        t != null && (e.onclick = Pa);
        return;
      case "onScroll":
        t != null && W("scroll", e);
        return;
      case "onScrollEnd":
        t != null && W("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (t != null) {
          if (typeof t != "object" || !("__html" in t))
            throw Error(d(61));
          if (n = t.__html, n != null) {
            if (i.children != null) throw Error(d(60));
            (s != null ? s.__html : void 0) !== n && (e.innerHTML = n);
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
        n = Ss(t), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          n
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
        t != null && typeof t != "function" && typeof t != "symbol" ? e.setAttribute(n, t) : e.removeAttribute(n);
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
        t && typeof t != "function" && typeof t != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
        break;
      case "capture":
      case "download":
        t === !0 ? e.setAttribute(n, "") : t !== !1 && t != null && typeof t != "function" && typeof t != "symbol" ? e.setAttribute(n, t) : e.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        t != null && typeof t != "function" && typeof t != "symbol" && !isNaN(t) && 1 <= t ? e.setAttribute(n, t) : e.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        t == null || typeof t == "function" || typeof t == "symbol" || isNaN(t) ? e.removeAttribute(n) : e.setAttribute(n, t);
        break;
      case "popover":
        W("beforetoggle", e), W("toggle", e), ws(e, "popover", t);
        break;
      case "xlinkActuate":
        rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          t
        );
        break;
      case "xlinkArcrole":
        rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          t
        );
        break;
      case "xlinkRole":
        rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          t
        );
        break;
      case "xlinkShow":
        rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          t
        );
        break;
      case "xlinkTitle":
        rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          t
        );
        break;
      case "xlinkType":
        rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          t
        );
        break;
      case "xmlBase":
        rn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          t
        );
        break;
      case "xmlLang":
        rn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          t
        );
        break;
      case "xmlSpace":
        rn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          t
        );
        break;
      case "is":
        ws(e, "is", t);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = r1.get(n) || n, ws(e, n, t);
        else return;
    }
    re = !0;
  }
  function tc(e, a, n, t, i, s) {
    switch (n) {
      case "style":
        ru(e, t, s);
        return;
      case "dangerouslySetInnerHTML":
        if (t != null) {
          if (typeof t != "object" || !("__html" in t))
            throw Error(d(61));
          if (n = t.__html, n != null) {
            if (i.children != null) throw Error(d(60));
            (s != null ? s.__html : void 0) !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof t == "string") Dt(e, t);
        else if (typeof t == "number" || typeof t == "bigint")
          Dt(e, "" + t);
        else return;
        break;
      case "onScroll":
        t != null && W("scroll", e);
        return;
      case "onScrollEnd":
        t != null && W("scrollend", e);
        return;
      case "onClick":
        t != null && (e.onclick = Pa);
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
        if (!Ic.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), s = n.slice(2, i ? n.length - 7 : void 0), a = e[sa] || null, a = a != null ? a[n] : null, typeof a == "function" && e.removeEventListener(s, a, i), typeof t == "function")) {
              typeof a != "function" && a !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(s, t, i);
              break e;
            }
            re = !0, n in e ? e[n] = t : t === !0 ? e.setAttribute(n, "") : ws(e, n, t);
          }
        return;
    }
    re = !0;
  }
  function Pe(e, a, n) {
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
        W("error", e), W("load", e);
        var t = !1, i = !1, s;
        for (s in n)
          if (n.hasOwnProperty(s)) {
            var o = n[s];
            if (o != null)
              switch (s) {
                case "src":
                  t = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(d(137, a));
                default:
                  ge(e, a, s, o, n, null);
              }
          }
        i && ge(e, a, "srcSet", n.srcSet, n, null), t && ge(e, a, "src", n.src, n, null);
        return;
      case "input":
        W("invalid", e);
        var r = s = o = i = null, u = null, v = null;
        for (t in n)
          if (n.hasOwnProperty(t)) {
            var k = n[t];
            if (k != null)
              switch (t) {
                case "name":
                  i = k;
                  break;
                case "type":
                  o = k;
                  break;
                case "checked":
                  u = k;
                  break;
                case "defaultChecked":
                  v = k;
                  break;
                case "value":
                  s = k;
                  break;
                case "defaultValue":
                  r = k;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (k != null)
                    throw Error(d(137, a));
                  break;
                default:
                  ge(e, a, t, k, n, null);
              }
          }
        tu(
          e,
          s,
          r,
          u,
          v,
          o,
          i,
          !1
        );
        return;
      case "select":
        W("invalid", e), t = o = s = null;
        for (i in n)
          if (n.hasOwnProperty(i) && (r = n[i], r != null))
            switch (i) {
              case "value":
                s = r;
                break;
              case "defaultValue":
                o = r;
                break;
              case "multiple":
                t = r;
              default:
                ge(e, a, i, r, n, null);
            }
        a = s, n = o, e.multiple = !!t, a != null ? Et(e, !!t, a, !1) : n != null && Et(e, !!t, n, !0);
        return;
      case "textarea":
        W("invalid", e), s = i = t = null;
        for (o in n)
          if (n.hasOwnProperty(o) && (r = n[o], r != null))
            switch (o) {
              case "value":
                t = r;
                break;
              case "defaultValue":
                i = r;
                break;
              case "children":
                s = r;
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(d(91));
                break;
              default:
                ge(e, a, o, r, n, null);
            }
        su(e, t, i, s);
        return;
      case "option":
        for (u in n)
          if (n.hasOwnProperty(u) && (t = n[u], t != null))
            switch (u) {
              case "selected":
                e.selected = t && typeof t != "function" && typeof t != "symbol";
                break;
              default:
                ge(e, a, u, t, n, null);
            }
        return;
      case "dialog":
        W("beforetoggle", e), W("toggle", e), W("cancel", e), W("close", e);
        break;
      case "iframe":
      case "object":
        W("load", e);
        break;
      case "video":
      case "audio":
        for (t = 0; t < Fi.length; t++)
          W(Fi[t], e);
        break;
      case "image":
        W("error", e), W("load", e);
        break;
      case "details":
        W("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        W("error", e), W("load", e);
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
        for (v in n)
          if (n.hasOwnProperty(v) && (t = n[v], t != null))
            switch (v) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(d(137, a));
              default:
                ge(e, a, v, t, n, null);
            }
        return;
      default:
        if (sr(a)) {
          for (k in n)
            n.hasOwnProperty(k) && (t = n[k], t !== void 0 && tc(
              e,
              a,
              k,
              t,
              n,
              void 0
            ));
          return;
        }
    }
    for (r in n)
      n.hasOwnProperty(r) && (t = n[r], t != null && ge(e, a, r, t, n, null));
  }
  var Gx = {};
  function Kx(e, a, n, t) {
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
        var i = null, s = null, o = null, r = null, u = null, v = null, k = null;
        for (b in n) {
          var S = n[b];
          if (n.hasOwnProperty(b) && S != null)
            switch (b) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                u = S;
              default:
                t.hasOwnProperty(b) || ge(e, a, b, null, t, S);
            }
        }
        for (var g in t) {
          var b = t[g];
          if (S = n[g], t.hasOwnProperty(g) && (b != null || S != null))
            switch (g) {
              case "type":
                b !== S && (re = !0), s = b;
                break;
              case "name":
                b !== S && (re = !0), i = b;
                break;
              case "checked":
                b !== S && (re = !0), v = b;
                break;
              case "defaultChecked":
                b !== S && (re = !0), k = b;
                break;
              case "value":
                b !== S && (re = !0), o = b;
                break;
              case "defaultValue":
                b !== S && (re = !0), r = b;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (b != null)
                  throw Error(d(137, a));
                break;
              default:
                b !== S && ge(
                  e,
                  a,
                  g,
                  b,
                  t,
                  S
                );
            }
        }
        tr(
          e,
          o,
          r,
          u,
          v,
          k,
          s,
          i
        );
        return;
      case "select":
        b = o = r = g = null;
        for (s in n)
          if (u = n[s], n.hasOwnProperty(s) && u != null)
            switch (s) {
              case "value":
                break;
              case "multiple":
                b = u;
              default:
                t.hasOwnProperty(s) || ge(
                  e,
                  a,
                  s,
                  null,
                  t,
                  u
                );
            }
        for (i in t)
          if (s = t[i], u = n[i], t.hasOwnProperty(i) && (s != null || u != null))
            switch (i) {
              case "value":
                s !== u && (re = !0), g = s;
                break;
              case "defaultValue":
                s !== u && (re = !0), r = s;
                break;
              case "multiple":
                s !== u && (re = !0), o = s;
              default:
                s !== u && ge(
                  e,
                  a,
                  i,
                  s,
                  t,
                  u
                );
            }
        a = r, n = o, t = b, g != null ? Et(e, !!n, g, !1) : !!t != !!n && (a != null ? Et(e, !!n, a, !0) : Et(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        b = g = null;
        for (r in n)
          if (i = n[r], n.hasOwnProperty(r) && i != null && !t.hasOwnProperty(r))
            switch (r) {
              case "value":
                break;
              case "children":
                break;
              default:
                ge(e, a, r, null, t, i);
            }
        for (o in t)
          if (i = t[o], s = n[o], t.hasOwnProperty(o) && (i != null || s != null))
            switch (o) {
              case "value":
                i !== s && (re = !0), g = i;
                break;
              case "defaultValue":
                i !== s && (re = !0), b = i;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(d(91));
                break;
              default:
                i !== s && ge(e, a, o, i, t, s);
            }
        iu(e, g, b);
        return;
      case "option":
        for (var A in n)
          if (g = n[A], n.hasOwnProperty(A) && g != null && !t.hasOwnProperty(A))
            switch (A) {
              case "selected":
                e.selected = !1;
                break;
              default:
                ge(
                  e,
                  a,
                  A,
                  null,
                  t,
                  g
                );
            }
        for (u in t)
          if (g = t[u], b = n[u], t.hasOwnProperty(u) && g !== b && (g != null || b != null))
            switch (u) {
              case "selected":
                g !== b && (re = !0), e.selected = g && typeof g != "function" && typeof g != "symbol";
                break;
              default:
                ge(
                  e,
                  a,
                  u,
                  g,
                  t,
                  b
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
        for (var O in n)
          g = n[O], n.hasOwnProperty(O) && g != null && !t.hasOwnProperty(O) && ge(e, a, O, null, t, g);
        for (v in t)
          if (g = t[v], b = n[v], t.hasOwnProperty(v) && g !== b && (g != null || b != null))
            switch (v) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(d(137, a));
                break;
              default:
                ge(
                  e,
                  a,
                  v,
                  g,
                  t,
                  b
                );
            }
        return;
      default:
        if (sr(a)) {
          for (var X in n)
            g = n[X], n.hasOwnProperty(X) && g !== void 0 && !t.hasOwnProperty(X) && tc(
              e,
              a,
              X,
              void 0,
              t,
              g
            );
          for (k in t)
            g = t[k], b = n[k], !t.hasOwnProperty(k) || g === b || g === void 0 && b === void 0 || tc(
              e,
              a,
              k,
              g,
              t,
              b
            );
          return;
        }
    }
    for (var m in n)
      g = n[m], n.hasOwnProperty(m) && g != null && !t.hasOwnProperty(m) && ge(e, a, m, null, t, g);
    for (S in t)
      g = t[S], b = n[S], !t.hasOwnProperty(S) || g === b || g == null && b == null || ge(e, a, S, g, t, b);
  }
  function ph(e) {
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
  function Vx() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, a = 0, n = performance.getEntriesByType("resource"), t = 0; t < n.length; t++) {
        var i = n[t], s = i.transferSize, o = i.initiatorType, r = i.duration;
        if (s && r && ph(o)) {
          for (o = 0, r = i.responseEnd, t += 1; t < n.length; t++) {
            var u = n[t], v = u.startTime;
            if (v > r) break;
            var k = u.transferSize, S = u.initiatorType;
            k && ph(S) && (u = u.responseEnd, o += k * (u < r ? 1 : (r - v) / (u - v)));
          }
          if (--t, a += 8 * (s + o) / (i.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return a / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var ic = null, sc = null;
  function es(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function gh(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function mh(e, a) {
    if (e === 0)
      switch (a) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && a === "foreignObject" ? 0 : e;
  }
  function vh(e, a, n, t) {
    return n = es(
      n
    ).createElement(e), n[Ye] = t, n[sa] = a, Pe(n, e, a), _e(n), n;
  }
  function oc(e, a) {
    return e === "textarea" || e === "noscript" || typeof a.children == "string" || typeof a.children == "number" || typeof a.children == "bigint" || typeof a.dangerouslySetInnerHTML == "object" && a.dangerouslySetInnerHTML !== null && a.dangerouslySetInnerHTML.__html != null;
  }
  var rc = null;
  function Px() {
    var e = window.event;
    return e && e.type === "popstate" ? e === rc ? !1 : (rc = e, !0) : (rc = null, !1);
  }
  var lc = typeof setTimeout == "function" ? setTimeout : void 0, $x = typeof clearTimeout == "function" ? clearTimeout : void 0, yh = typeof Promise == "function" ? Promise : void 0, bh = typeof requestAnimationFrame == "function" ? requestAnimationFrame : lc, Zx = typeof queueMicrotask == "function" ? queueMicrotask : typeof yh < "u" ? function(e) {
    return yh.resolve(null).then(e).catch(Xx);
  } : lc;
  function Xx(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Kn(e) {
    return e === "head";
  }
  function kh(e, a) {
    var n = a, t = 0;
    do {
      var i = n.nextSibling;
      if (e.removeChild(n), i && i.nodeType === 8)
        if (n = i.data, n === "/$" || n === "/&") {
          if (t === 0) {
            e.removeChild(i), hi(a);
            return;
          }
          t--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          t++;
        else if (n === "html")
          mc(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, mc(n);
          for (var s = n.firstChild; s; ) {
            var o = s.nextSibling, r = s.nodeName;
            s[yi] || r === "SCRIPT" || r === "STYLE" || r === "LINK" && s.rel.toLowerCase() === "stylesheet" || n.removeChild(s), s = o;
          }
        } else
          n === "body" && mc(e.ownerDocument.body);
      n = i;
    } while (n);
    hi(a);
  }
  function wh(e, a) {
    var n = e;
    e = 0;
    do {
      var t = n.nextSibling;
      if (n.nodeType === 1 ? a ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (a ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), t && t.nodeType === 8)
        if (n = t.data, n === "/$") {
          if (e === 0) break;
          e--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
      n = t;
    } while (n);
  }
  function xh(e, a, n) {
    if (a = CSS.escape(a) !== a ? "r-" + btoa(a).replace(/=/g, "") : a, e.style.viewTransitionName = a, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (a = e.getClientRects(), a.length === 1) var t = 1;
      else
        for (var i = t = 0; i < a.length; i++) {
          var s = a[i];
          0 < s.width && 0 < s.height && t++;
        }
      t === 1 && (e = e.style, e.display = a.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function Sh(e, a) {
    e = e.style, a = a.style;
    var n = a != null ? a.hasOwnProperty("viewTransitionName") ? a.viewTransitionName : a.hasOwnProperty("view-transition-name") ? a["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = a != null ? a.hasOwnProperty("viewTransitionClass") ? a.viewTransitionClass : a.hasOwnProperty("view-transition-class") ? a["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (a == null ? e.display = e.margin = "" : (n = a.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = a.margin, n != null ? e.margin = n : (n = a.hasOwnProperty("marginTop") ? a.marginTop : a["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, a = a.hasOwnProperty("marginBottom") ? a.marginBottom : a["margin-bottom"], e.marginBottom = a == null || typeof a == "boolean" ? "" : a)));
  }
  function Jx(e, a, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: a.position === "absolute" || a.position === "fixed",
      clip: a.clipPath !== "none" || a.overflow !== "visible" || a.filter !== "none" || a.mask !== "none" || a.mask !== "none" || a.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function cc(e) {
    var a = e.getBoundingClientRect(), n = getComputedStyle(e);
    return Jx(a, n, e);
  }
  function Ix(e) {
    return e.documentElement.clientHeight;
  }
  function Fx(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Wx(e, a, n, t, i, s, o, r, u) {
    var v = a.nodeType === 9 ? a : a.ownerDocument;
    try {
      var k = v.startViewTransition({
        update: function() {
          var g = v.defaultView, b = g.navigation && g.navigation.transition, A = v.fonts.status;
          t();
          var O = [];
          if (A === "loaded" && (Ix(v), v.fonts.status === "loading" && O.push(v.fonts.ready)), A = O.length, e !== null)
            for (var X = e.suspenseyImages, m = 0, f = 0; f < X.length; f++) {
              var y = X[f];
              if (!y.complete) {
                var x = y.getBoundingClientRect();
                if (0 < x.bottom && 0 < x.right && x.top < g.innerHeight && x.left < g.innerWidth) {
                  if (m += Kh(y), m > Mo) {
                    O.length = A;
                    break;
                  }
                  y = new Promise(
                    Fx.bind(y)
                  ), O.push(y);
                }
              }
            }
          if (0 < O.length)
            return g = Promise.race([
              Promise.all(O),
              new Promise(function(j) {
                return setTimeout(j, 500);
              })
            ]).then(i, i), (b ? Promise.allSettled([b.finished, g]) : g).then(s, s);
          if (i(), b)
            return b.finished.then(
              s,
              s
            );
          s();
        },
        types: n
      });
      v.__reactViewTransition = k;
      var S = [];
      return k.ready.then(
        function() {
          for (var g = v.documentElement.getAnimations({
            subtree: !0
          }), b = 0; b < g.length; b++) {
            var A = g[b], O = A.effect, X = O.pseudoElement;
            if (X != null && X.startsWith("::view-transition")) {
              S.push(A), A = O.getKeyframes();
              for (var m = X = void 0, f = !0, y = 0; y < A.length; y++) {
                var x = A[y], j = x.width;
                if (X === void 0) X = j;
                else if (X !== j) {
                  f = !1;
                  break;
                }
                if (j = x.height, m === void 0) m = j;
                else if (m !== j) {
                  f = !1;
                  break;
                }
                delete x.width, delete x.height, x.transform === "none" && delete x.transform;
              }
              f && X !== void 0 && m !== void 0 && (O.setKeyframes(A), f = getComputedStyle(
                O.target,
                O.pseudoElement
              ), f.width !== X || f.height !== m) && (f = A[0], f.width = X, f.height = m, f = A[A.length - 1], f.width = X, f.height = m, O.setKeyframes(A));
            }
          }
          o();
        },
        function(g) {
          v.__reactViewTransition === k && (v.__reactViewTransition = null);
          try {
            if (typeof g == "object" && g !== null)
              switch (g.name) {
                case "InvalidStateError":
                  (g.message === "View transition was skipped because document visibility state is hidden." || g.message === "Skipping view transition because document visibility state has become hidden." || g.message === "Skipping view transition because viewport size changed." || g.message === "Transition was aborted because of invalid state") && (g = null);
              }
            g !== null && u(g);
          } finally {
            t(), i(), o();
          }
        }
      ), k.finished.finally(function() {
        for (var g = 0; g < S.length; g++)
          S[g].cancel();
        v.__reactViewTransition === k && (v.__reactViewTransition = null), r();
      }), k;
    } catch {
      return t(), i(), o(), null;
    }
  }
  function bt(e, a) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + a + ")";
  }
  bt.prototype.animate = function(e, a) {
    return a = typeof a == "number" ? { duration: a } : K({}, a), a.pseudoElement = this._selector, this._scope.animate(e, a);
  }, bt.prototype.getAnimations = function() {
    for (var e = this._scope, a = this._selector, n = e.getAnimations({ subtree: !0 }), t = [], i = 0; i < n.length; i++) {
      var s = n[i].effect;
      s !== null && s.target === e && s.pseudoElement === a && t.push(n[i]);
    }
    return t;
  }, bt.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function zh(e) {
    return {
      name: e,
      group: new bt("group", e),
      imagePair: new bt("image-pair", e),
      old: new bt("old", e),
      new: new bt("new", e)
    };
  }
  function Sa(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Sa.prototype.addEventListener = function(e, a, n) {
    var t = null, i = null;
    if (!(n != null && typeof n != "boolean" && (t = n.signal || null, t !== null && t.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var s = this._eventListeners;
      if (Th(s, e, a, n) === -1) {
        var o = this, r = a;
        n != null && typeof n != "boolean" && n.once === !0 && (r = function(u) {
          o.removeEventListener(
            e,
            a,
            n
          ), typeof a == "function" ? a.call(this, u) : a.handleEvent(u);
        }), t !== null && (i = o.removeEventListener.bind(
          o,
          e,
          a,
          n
        ), t.addEventListener("abort", i, { once: !0 }), i = t.removeEventListener.bind(t, "abort", i)), t = ri(n), s.push({
          type: e,
          listener: a,
          optionsOrUseCapture: n,
          attachedListener: r,
          cleanup: i
        }), w(
          this._fragmentFiber.child,
          !1,
          eS,
          e,
          r,
          t
        );
      }
      this._eventListeners = s;
    }
  };
  function eS(e, a, n, t) {
    return $(e).addEventListener(
      a,
      n,
      t
    ), !1;
  }
  Sa.prototype.removeEventListener = function(e, a, n) {
    var t = this._eventListeners;
    if (t !== null && (a = Th(
      t,
      e,
      a,
      n
    ), a !== -1)) {
      var i = t[a];
      n = i.attachedListener;
      var s = i.cleanup;
      i = ri(i.optionsOrUseCapture), w(
        this._fragmentFiber.child,
        !1,
        aS,
        e,
        n,
        i
      ), t.splice(a, 1), s !== null && s();
    }
  };
  function aS(e, a, n, t) {
    return $(e).removeEventListener(
      a,
      n,
      t
    ), !1;
  }
  function ri(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Ch(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Th(e, a, n, t) {
    if (e.length === 0) return -1;
    t = Ch(t);
    for (var i = 0; i < e.length; i++) {
      var s = e[i];
      if (s.type === a && s.listener === n && Ch(s.optionsOrUseCapture) === t)
        return i;
    }
    return -1;
  }
  Sa.prototype.dispatchEvent = function(e) {
    var a = q(
      this._fragmentFiber
    );
    if (a === null) return !0;
    a = $(a);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var t = a.nodeType === 9 ? a.createComment("") : document.createTextNode("");
      if (n)
        for (var i = 0; i < n.length; i++) {
          var s = n[i];
          t.addEventListener(
            s.type,
            s.attachedListener,
            ri(s.optionsOrUseCapture)
          );
        }
      if (a.appendChild(t), e = t.dispatchEvent(e), n)
        for (i = 0; i < n.length; i++)
          s = n[i], t.removeEventListener(
            s.type,
            s.attachedListener,
            ri(s.optionsOrUseCapture)
          );
      return a.removeChild(t), e;
    }
    return a.dispatchEvent(e);
  }, Sa.prototype.focus = function(e) {
    w(
      this._fragmentFiber.child,
      !0,
      Rh,
      e,
      void 0,
      void 0
    );
  };
  function Rh(e, a) {
    return e.tag === 6 ? !1 : (e = $(e), hS(e, a));
  }
  Sa.prototype.focusLast = function(e) {
    var a = [];
    w(
      this._fragmentFiber.child,
      !0,
      uc,
      a,
      void 0,
      void 0
    );
    for (var n = a.length - 1; 0 <= n && !Rh(a[n], e); n--) ;
  };
  function uc(e, a) {
    return a.push(e), !1;
  }
  Sa.prototype.blur = function() {
    var e = q(
      this._fragmentFiber
    );
    e !== null && (e = $(e), e = es(e).activeElement, e !== null && w(
      this._fragmentFiber.child,
      !1,
      nS,
      e,
      void 0,
      void 0
    ));
  };
  function nS(e, a) {
    return e.tag === 6 ? !1 : (e = $(e), e === a || e.contains(a) ? (a.blur(), !0) : !1);
  }
  Sa.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), w(
      this._fragmentFiber.child,
      !1,
      tS,
      e,
      void 0,
      void 0
    );
  };
  function tS(e, a) {
    return e.tag === 6 || (e = $(e), a.observe(e)), !1;
  }
  Sa.prototype.unobserveUsing = function(e) {
    var a = this._observers;
    if (a !== null && a.has(e)) {
      a.delete(e), w(
        this._fragmentFiber.child,
        !1,
        iS,
        e,
        void 0,
        void 0
      );
      for (var n = a = 0; n < Qa.length; n++) {
        var t = Qa[n];
        t.fragmentInstance === this && t.observer === e ? e.unobserve(t.instance) : Qa[a++] = t;
      }
      Qa.length = a;
    }
  };
  function iS(e, a) {
    return e.tag === 6 || (e = $(e), a.unobserve(e)), !1;
  }
  var Qa = [], dc = !1;
  function sS(e, a, n) {
    Qa.push({
      fragmentInstance: e,
      observer: a,
      instance: n
    }), dc || (dc = !0, pS(function() {
      dc = !1;
      var t = Qa;
      Qa = [];
      for (var i = 0; i < t.length; i++) {
        var s = t[i];
        s.observer.unobserve(s.instance);
      }
    }));
  }
  Sa.prototype.getClientRects = function() {
    var e = [];
    return w(
      this._fragmentFiber.child,
      !1,
      oS,
      e,
      void 0,
      void 0
    ), e;
  };
  function oS(e, a) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), a.push.apply(a, n.getClientRects());
    } else
      e = $(e), a.push.apply(a, e.getClientRects());
    return !1;
  }
  Sa.prototype.getRootNode = function(e) {
    var a = q(
      this._fragmentFiber
    );
    return a === null ? this : $(a).getRootNode(e);
  }, Sa.prototype.compareDocumentPosition = function(e) {
    var a = q(
      this._fragmentFiber
    );
    if (a === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    w(
      this._fragmentFiber.child,
      !1,
      uc,
      n,
      void 0,
      void 0
    );
    var t = $(a);
    if (n.length === 0) {
      if (n = t, ye(this._fragmentFiber)) {
        e: {
          for (a = this._fragmentFiber.return; a !== null; ) {
            if (a.tag === 4) {
              a = a.stateNode.containerInfo;
              break e;
            }
            if (a.tag === 3 || a.tag === 5 || a.tag === 27)
              break;
            a = a.return;
          }
          a = null;
        }
        a != null && (n = a);
      }
      a = this._fragmentFiber;
      var i = t = n.compareDocumentPosition(e);
      return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : t & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = Oe(a)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = $(n).compareDocumentPosition(
        e
      ), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    a = $(n[0]), i = $(n[n.length - 1]);
    var s = ye(this._fragmentFiber) ? a.parentElement : t;
    if (s == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    t = s.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY, s = s.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var o = a.compareDocumentPosition(e), r = i.compareDocumentPosition(e), u = o & Node.DOCUMENT_POSITION_CONTAINED_BY || r & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return r = t && s && o & Node.DOCUMENT_POSITION_FOLLOWING && r & Node.DOCUMENT_POSITION_PRECEDING, a = t && a === e || s && i === e || u || r ? Node.DOCUMENT_POSITION_CONTAINED_BY : !t && a === e || !s && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, a & Node.DOCUMENT_POSITION_DISCONNECTED || a & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || rS(
      a,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? a : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function rS(e, a, n, t, i) {
    var s = Fn(i);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n = !!s)
        e: {
          for (; s !== null; ) {
            if (s.tag === 7 && (s === a || s.alternate === a)) {
              n = !0;
              break e;
            }
            s = s.return;
          }
          n = !1;
        }
      return n;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (s === null)
        return s = i.ownerDocument, i === s || i === s.documentElement || i === s.body;
      e: {
        for (s = a, a = q(a); s !== null; ) {
          if (!(s.tag !== 5 && s.tag !== 3 && s.tag !== 27 || s !== a && s.alternate !== a)) {
            s = !0;
            break e;
          }
          s = s.return;
        }
        s = !1;
      }
      return s;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((a = !!s) && !(a = s === n) && (a = Xe(
      n,
      s,
      Ca
    ), a === null ? a = !1 : (w(
      a,
      !0,
      da,
      s,
      n
    ), s = Ze, Ze = null, a = s !== null)), a) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((a = !!s) && !(a = s === t) && (a = Xe(
      t,
      s,
      Ca
    ), a === null ? a = !1 : (w(
      a,
      !0,
      za,
      s,
      t
    ), s = Ze, Fe = Ze = null, a = s !== null)), a) : !1;
  }
  function Ah(e, a) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      a ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Sa.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(d(566));
    var a = [];
    w(
      this._fragmentFiber.child,
      !1,
      uc,
      a,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (a.length === 0) {
      var t = Oe(
        this._fragmentFiber
      );
      if (t = n ? t[1] || t[0] || q(this._fragmentFiber) : t[0] || t[1], t === null) return;
      if (t.tag === 6) {
        e = $(t), Ah(e, n);
        return;
      }
      if (t = $(t), t.nodeType !== 9) {
        if (t.nodeType === 11) {
          n = "host" in t ? t.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        t.scrollIntoView(e);
      }
    }
    for (t = n ? a.length - 1 : 0; t !== (n ? -1 : a.length); ) {
      var i = a[t];
      i.tag === 6 ? (i = $(i), Ah(i, n)) : $(i).scrollIntoView(e), t += n ? -1 : 1;
    }
  };
  function lS(e, a) {
    return e = $(e), Eh(e, a), !1;
  }
  function Eh(e, a) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(a);
  }
  function Dh(e, a) {
    var n = a._eventListeners;
    if (n !== null)
      for (var t = 0; t < n.length; t++) {
        var i = n[t];
        e.addEventListener(
          i.type,
          i.attachedListener,
          ri(i.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = a._observers, n !== null && n.forEach(function(s) {
      for (var o = 0, r = 0; r < Qa.length; r++) {
        var u = Qa[r];
        (u.fragmentInstance !== a || u.observer !== s || u.instance !== e) && (Qa[o++] = u);
      }
      Qa.length = o, s.observe(e);
    }), Eh(e, a));
  }
  function cS(e, a) {
    var n = a._eventListeners;
    if (n !== null)
      for (var t = 0; t < n.length; t++) {
        var i = n[t];
        e.removeEventListener(
          i.type,
          i.attachedListener,
          ri(i.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = a._observers, n !== null && n.forEach(function(s) {
      typeof s.rootMargin == "string" ? sS(
        a,
        s,
        e
      ) : s.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(a));
  }
  function fc(e) {
    var a = e.firstChild;
    for (a && a.nodeType === 10 && (a = a.nextSibling); a; ) {
      var n = a;
      switch (a = a.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          fc(n), ks(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(n);
    }
  }
  function uS(e, a, n, t) {
    for (; e.nodeType === 1; ) {
      var i = n;
      if (e.nodeName.toLowerCase() !== a.toLowerCase()) {
        if (!t && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (t) {
        if (!e[yi])
          switch (a) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (s = e.getAttribute("rel"), s === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (s !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (s = e.getAttribute("src"), (s !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && s && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (a === "input" && e.type === "hidden") {
        var s = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && e.getAttribute("name") === s)
          return e;
      } else return e;
      if (e = Oa(e.nextSibling), e === null) break;
    }
    return null;
  }
  function dS(e, a, n) {
    if (a === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Oa(e.nextSibling), e === null)) return null;
    return e;
  }
  function Nh(e, a) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = Oa(e.nextSibling), e === null)) return null;
    return e;
  }
  function hc(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function pc(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function fS(e, a) {
    var n = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = a;
    else if (e.data !== "$?" || n.readyState !== "loading")
      a();
    else {
      var t = function() {
        a(), n.removeEventListener("DOMContentLoaded", t);
      };
      n.addEventListener("DOMContentLoaded", t), e._reactRetry = t;
    }
  }
  function Oa(e) {
    for (; e != null; e = e.nextSibling) {
      var a = e.nodeType;
      if (a === 1 || a === 3) break;
      if (a === 8) {
        if (a = e.data, a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&" || a === "F!" || a === "F")
          break;
        if (a === "/$" || a === "/&") return null;
      }
    }
    return e;
  }
  var gc = null;
  function jh(e) {
    e = e.nextSibling;
    for (var a = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (a === 0)
            return Oa(e.nextSibling);
          a--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || a++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Mh(e) {
    e = e.previousSibling;
    for (var a = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (a === 0) return e;
          a--;
        } else n !== "/$" && n !== "/&" || a++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function hS(e, a) {
    function n() {
      t = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var t = !1;
    try {
      e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, a);
    } finally {
      e.ownerDocument.removeEventListener("focus", n, !0);
    }
    return t;
  }
  function pS(e) {
    bh(function() {
      bh(function(a) {
        return e(a);
      });
    });
  }
  function Oh(e, a, n) {
    switch (a = es(n), e) {
      case "html":
        if (e = a.documentElement, !e) throw Error(d(452));
        return e;
      case "head":
        if (e = a.head, !e) throw Error(d(453));
        return e;
      case "body":
        if (e = a.body, !e) throw Error(d(454));
        return e;
      default:
        throw Error(d(451));
    }
  }
  function Bh(e, a, n) {
    for (var t in n) {
      var i = n[t];
      n.hasOwnProperty(t) && i != null && ge(e, a, t, null, Gx, i);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Pa && (e.onclick = null), ks(e);
  }
  function mc(e) {
    for (var a = e.attributes; a.length; )
      e.removeAttributeNode(a[0]);
    ks(e);
  }
  var Ba = /* @__PURE__ */ new Map(), _h = /* @__PURE__ */ new Set();
  function as(e) {
    if (typeof e.getRootNode == "function") {
      var a = e.getRootNode();
      if (a.nodeType === 9 || a.nodeType === 11) return a;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var kn = V.d;
  V.d = {
    f: gS,
    r: mS,
    D: vS,
    C: yS,
    L: bS,
    m: kS,
    X: xS,
    S: wS,
    M: SS
  };
  function gS() {
    var e = kn.f(), a = zo();
    return e || a;
  }
  function mS(e) {
    var a = Tt(e);
    a !== null && a.tag === 5 && a.type === "form" ? Ud(a) : kn.r(e);
  }
  var li = typeof document > "u" ? null : document;
  function Uh(e, a, n) {
    var t = li;
    if (t && typeof a == "string" && a) {
      var i = Ra(a);
      i = 'link[rel="' + e + '"][href="' + i + '"]', typeof n == "string" && (i += '[crossorigin="' + n + '"]'), _h.has(i) || (_h.add(i), e = { rel: e, crossOrigin: n, href: a }, t.querySelector(i) === null && (a = t.createElement("link"), Pe(a, "link", e), _e(a), t.head.appendChild(a)));
    }
  }
  function vS(e) {
    kn.D(e), Uh("dns-prefetch", e, null);
  }
  function yS(e, a) {
    kn.C(e, a), Uh("preconnect", e, a);
  }
  function bS(e, a, n) {
    kn.L(e, a, n);
    var t = li;
    if (t && e && a) {
      var i = 'link[rel="preload"][as="' + Ra(a) + '"]';
      a === "image" && n && n.imageSrcSet ? (i += '[imagesrcset="' + Ra(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (i += '[imagesizes="' + Ra(
        n.imageSizes
      ) + '"]')) : i += '[href="' + Ra(e) + '"]';
      var s = i;
      switch (a) {
        case "style":
          s = ci(e);
          break;
        case "script":
          s = ui(e);
      }
      if (!(Ba.has(s) || (e = K(
        {
          rel: "preload",
          href: a === "image" && n && n.imageSrcSet ? void 0 : e,
          as: a
        },
        n
      ), Ba.set(s, e), t.querySelector(i) !== null || a === "style" && t.querySelector(ns(s)) || a === "script" && t.querySelector(ts(s))))) {
        var o = t.createElement("link");
        Pe(o, "link", e), a === "style" && (o[bs] = !0, o.onload = o.onerror = function() {
          Xc(o);
        }), _e(o), t.head.appendChild(o);
      }
    }
  }
  function kS(e, a) {
    kn.m(e, a);
    var n = li;
    if (n && e) {
      var t = a && typeof a.as == "string" ? a.as : "script", i = 'link[rel="modulepreload"][as="' + Ra(t) + '"][href="' + Ra(e) + '"]', s = i;
      switch (t) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          s = ui(e);
      }
      if (!Ba.has(s) && (e = K({ rel: "modulepreload", href: e }, a), Ba.set(s, e), n.querySelector(i) === null)) {
        switch (t) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(ts(s)))
              return;
        }
        t = n.createElement("link"), Pe(t, "link", e), _e(t), n.head.appendChild(t);
      }
    }
  }
  function wS(e, a, n) {
    kn.S(e, a, n);
    var t = li;
    if (t && e) {
      var i = Rt(t).hoistableStyles, s = ci(e);
      a = a || "default";
      var o = i.get(s);
      if (!o) {
        var r = { loading: 0, preload: null };
        if (o = t.querySelector(
          ns(s)
        ))
          r.loading = 5;
        else {
          e = K(
            { rel: "stylesheet", href: e, "data-precedence": a },
            n
          ), (n = Ba.get(s)) && vc(e, n);
          var u = o = t.createElement("link");
          _e(u), Pe(u, "link", e), u._p = new Promise(function(v, k) {
            u.onload = v, u.onerror = k;
          }), u.addEventListener("load", function() {
            r.loading |= 1;
          }), u.addEventListener("error", function() {
            r.loading |= 2;
          }), r.loading |= 4, No(o, a, t);
        }
        o = {
          type: "stylesheet",
          instance: o,
          count: 1,
          state: r
        }, i.set(s, o);
      }
    }
  }
  function xS(e, a) {
    kn.X(e, a);
    var n = li;
    if (n && e) {
      var t = Rt(n).hoistableScripts, i = ui(e), s = t.get(i);
      s || (s = n.querySelector(ts(i)), s || (e = K({ src: e, async: !0 }, a), (a = Ba.get(i)) && yc(e, a), s = n.createElement("script"), _e(s), Pe(s, "link", e), n.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, t.set(i, s));
    }
  }
  function SS(e, a) {
    kn.M(e, a);
    var n = li;
    if (n && e) {
      var t = Rt(n).hoistableScripts, i = ui(e), s = t.get(i);
      s || (s = n.querySelector(ts(i)), s || (e = K({ src: e, async: !0, type: "module" }, a), (a = Ba.get(i)) && yc(e, a), s = n.createElement("script"), _e(s), Pe(s, "link", e), n.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, t.set(i, s));
    }
  }
  function Lh(e, a, n, t) {
    var i = (i = wn.current) ? as(i) : null;
    if (!i) throw Error(d(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = ci(n.href), a = Rt(
          i
        ).hoistableStyles, t = a.get(n), t || (t = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(n, t)), t) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = ci(n.href);
          var s = Rt(
            i
          ).hoistableStyles, o = s.get(e);
          if (o || (i = i.ownerDocument || i, o = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, s.set(e, o), (s = i.querySelector(
            ns(e)
          )) ? s._p || (o.instance = s, o.state.loading = 5) : (s = Ba.get(e), s || (s = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Ba.set(e, s)), zS(
            i,
            e,
            s,
            o.state
          ))), a && t === null)
            throw Error(d(528, ""));
          return o;
        }
        if (a && t !== null)
          throw Error(d(529, ""));
        return null;
      case "script":
        return a = n.async, n = n.src, typeof n == "string" && a && typeof a != "function" && typeof a != "symbol" ? (n = ui(n), a = Rt(
          i
        ).hoistableScripts, t = a.get(n), t || (t = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, a.set(n, t)), t) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(d(444, e));
    }
  }
  function ci(e) {
    return 'href="' + Ra(e) + '"';
  }
  function ns(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function qh(e) {
    return K({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function zS(e, a, n, t) {
    if (a = e.querySelector(
      'link[rel="preload"][as="style"][' + a + "]"
    )) {
      if (a[bs] !== !0) {
        t.loading = 1;
        return;
      }
    } else
      a = e.createElement("link"), a[bs] = !0, a.onload = a.onerror = Xc.bind(null, a), Pe(a, "link", n), _e(a), e.head.appendChild(a);
    t.preload = a, a.addEventListener("load", function() {
      return t.loading |= 1;
    }), a.addEventListener("error", function() {
      return t.loading |= 2;
    });
  }
  function ui(e) {
    return '[src="' + Ra(e) + '"]';
  }
  function ts(e) {
    return "script[async]" + e;
  }
  function Hh(e, a, n) {
    if (a.count++, a.instance === null)
      switch (a.type) {
        case "style":
          var t = e.querySelector(
            'style[data-href~="' + Ra(n.href) + '"]'
          );
          if (t)
            return a.instance = t, _e(t), t;
          var i = K({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return t = (e.ownerDocument || e).createElement(
            "style"
          ), _e(t), Pe(t, "style", i), No(t, n.precedence, e), a.instance = t;
        case "stylesheet":
          i = ci(n.href);
          var s = e.querySelector(
            ns(i)
          );
          if (s)
            return a.state.loading |= 4, a.instance = s, _e(s), s;
          t = qh(n), (i = Ba.get(i)) && vc(t, i), s = (e.ownerDocument || e).createElement("link"), _e(s);
          var o = s;
          return o._p = new Promise(function(r, u) {
            o.onload = r, o.onerror = u;
          }), Pe(s, "link", t), a.state.loading |= 4, No(s, n.precedence, e), a.instance = s;
        case "script":
          return s = ui(n.src), (i = e.querySelector(
            ts(s)
          )) ? (a.instance = i, _e(i), i) : (t = n, (i = Ba.get(s)) && (t = K({}, n), yc(t, i)), e = e.ownerDocument || e, i = e.createElement("script"), _e(i), Pe(i, "link", t), e.head.appendChild(i), a.instance = i);
        case "void":
          return null;
        default:
          throw Error(d(443, a.type));
      }
    else
      a.type === "stylesheet" && (a.state.loading & 4) === 0 && (t = a.instance, a.state.loading |= 4, No(t, n.precedence, e));
    return a.instance;
  }
  function No(e, a, n) {
    for (var t = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), i = t.length ? t[t.length - 1] : null, s = i, o = 0; o < t.length; o++) {
      var r = t[o];
      if (r.dataset.precedence === a) s = r;
      else if (s !== i) break;
    }
    s ? s.parentNode.insertBefore(e, s.nextSibling) : (a = n.nodeType === 9 ? n.head : n, a.insertBefore(e, a.firstChild));
  }
  function vc(e, a) {
    e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.title == null && (e.title = a.title);
  }
  function yc(e, a) {
    e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.integrity == null && (e.integrity = a.integrity);
  }
  var jo = null;
  function Yh(e, a, n) {
    if (jo === null) {
      var t = /* @__PURE__ */ new Map(), i = jo = /* @__PURE__ */ new Map();
      i.set(n, t);
    } else
      i = jo, t = i.get(n), t || (t = /* @__PURE__ */ new Map(), i.set(n, t));
    if (t.has(e)) return t;
    for (t.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
      var s = n[i];
      if (!(s[yi] || s[Ye] || e === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
        var o = s.getAttribute(a) || "";
        o = e + o;
        var r = t.get(o);
        r ? r.push(s) : t.set(o, [s]);
      }
    }
    return t;
  }
  function bc(e, a, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      a === "title" ? e.querySelector("head > title") : null
    );
  }
  function CS(e, a, n) {
    if (n === 1 || a.itemProp != null) return !1;
    switch (e) {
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
            return e = a.disabled, typeof a.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (a.async && typeof a.async != "function" && typeof a.async != "symbol" && !a.onLoad && !a.onError && a.src && typeof a.src == "string")
          return !0;
    }
    return !1;
  }
  function Qh(e, a) {
    return e === "img" && a.src != null && a.src !== "" && a.onLoad == null && a.loading !== "lazy";
  }
  function Gh(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Kh(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Vh(e, a) {
    typeof a.decode == "function" && (e.imgCount++, a.complete || (e.imgBytes += Kh(a), e.suspenseyImages.push(a)), e = AS.bind(e), a.decode().then(e, e));
  }
  function TS(e, a, n, t) {
    if (n.type === "stylesheet" && (typeof t.media != "string" || matchMedia(t.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var i = ci(t.href), s = a.querySelector(
          ns(i)
        );
        if (s) {
          a = s._p, a !== null && typeof a == "object" && typeof a.then == "function" && (e.count++, e = is.bind(e), a.then(e, e)), n.state.loading |= 4, n.instance = s, _e(s);
          return;
        }
        s = a.ownerDocument || a, t = qh(t), (i = Ba.get(i)) && vc(t, i), s = s.createElement("link"), _e(s);
        var o = s;
        o._p = new Promise(function(r, u) {
          o.onload = r, o.onerror = u;
        }), Pe(s, "link", t), n.instance = s;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, a), (a = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = is.bind(e), a.addEventListener("load", n), a.addEventListener("error", n));
    }
  }
  var Mo = 0;
  function RS(e, a) {
    return e.stylesheets && e.count === 0 && Bo(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var t = setTimeout(function() {
        if (e.stylesheets && Bo(e, e.stylesheets), e.unsuspend) {
          var s = e.unsuspend;
          e.unsuspend = null, s();
        }
      }, 6e4 + a);
      0 < e.imgBytes && Mo === 0 && (Mo = 62500 * Vx());
      var i = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Bo(e, e.stylesheets), e.unsuspend)) {
            var s = e.unsuspend;
            e.unsuspend = null, s();
          }
        },
        (e.imgBytes > Mo ? 50 : 800) + a
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(t), clearTimeout(i);
      };
    } : null;
  }
  function Ph(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Bo(e, e.stylesheets);
      else if (e.unsuspend) {
        var a = e.unsuspend;
        e.unsuspend = null, a();
      }
    }
  }
  function is() {
    this.count--, Ph(this);
  }
  function AS() {
    this.imgCount--, Ph(this);
  }
  var Oo = null;
  function Bo(e, a) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Oo = /* @__PURE__ */ new Map(), a.forEach(ES, e), Oo = null, is.call(e));
  }
  function ES(e, a) {
    if (!(a.state.loading & 4)) {
      var n = Oo.get(e);
      if (n) var t = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Oo.set(e, n);
        for (var i = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), s = 0; s < i.length; s++) {
          var o = i[s];
          (o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), t = o);
        }
        t && n.set(null, t);
      }
      i = a.instance, o = i.getAttribute("data-precedence"), s = n.get(o) || t, s === t && n.set(null, i), n.set(o, i), this.count++, t = is.bind(this), i.addEventListener("load", t), i.addEventListener("error", t), s ? s.parentNode.insertBefore(i, s.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), a.state.loading |= 4;
    }
  }
  var di = {
    $$typeof: H,
    Provider: null,
    Consumer: null,
    _currentValue: sn,
    _currentValue2: sn,
    _threadCount: 0
  };
  function DS(e, a, n, t, i, s, o, r, u) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Wo(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Wo(0), this.hiddenUpdates = Wo(null), this.identifierPrefix = t, this.onUncaughtError = i, this.onCaughtError = s, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = u, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function $h(e, a, n, t, i, s, o, r, u, v, k, S) {
    return e = new DS(
      e,
      a,
      n,
      o,
      u,
      v,
      k,
      S,
      r
    ), a = 1, s === !0 && (a |= 24), s = oa(3, null, null, a), e.current = s, s.stateNode = e, a = Or(), a.refCount++, e.pooledCache = a, a.refCount++, s.memoizedState = {
      element: t,
      isDehydrated: n,
      cache: a
    }, Lr(s), e;
  }
  function Zh(e) {
    return e ? (e = Ut, e) : Ut;
  }
  function Xh(e, a, n, t, i, s) {
    i = Zh(i), t.context === null ? t.context = i : t.pendingContext = i, t = jn(a), t.payload = { element: n }, s = s === void 0 ? null : s, s !== null && (t.callback = s), n = Mn(e, t, a), n !== null && (ua(n, e, a), Bi(n, e, a));
  }
  function Jh(e, a) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < a ? n : a;
    }
  }
  function kc(e, a) {
    Jh(e, a), (e = e.alternate) && Jh(e, a);
  }
  function Ih(e) {
    if (e.tag === 13 || e.tag === 31) {
      var a = nt(e, 67108864);
      a !== null && ua(a, e, 67108864), kc(e, 67108864);
    }
  }
  function Fh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var a = xa();
      a = er(a);
      var n = nt(e, a);
      n !== null && ua(n, e, a), kc(e, a);
    }
  }
  var fi = !0;
  function NS(e, a, n, t) {
    var i = _.T;
    _.T = null;
    var s = V.p;
    try {
      V.p = 2, wc(e, a, n, t);
    } finally {
      V.p = s, _.T = i;
    }
  }
  function jS(e, a, n, t) {
    var i = _.T;
    _.T = null;
    var s = V.p;
    try {
      V.p = 8, wc(e, a, n, t);
    } finally {
      V.p = s, _.T = i;
    }
  }
  function wc(e, a, n, t) {
    if (fi) {
      var i = xc(t);
      if (i === null)
        nc(
          e,
          a,
          t,
          _o,
          n
        ), ep(e, t);
      else if (OS(
        i,
        e,
        a,
        n,
        t
      ))
        t.stopPropagation();
      else if (ep(e, t), a & 4 && -1 < MS.indexOf(e)) {
        for (; i !== null; ) {
          var s = Tt(i);
          if (s !== null)
            switch (s.tag) {
              case 3:
                if (s = s.stateNode, s.current.memoizedState.isDehydrated) {
                  var o = In(s.pendingLanes);
                  if (o !== 0) {
                    var r = s;
                    for (r.pendingLanes |= 2, r.entangledLanes |= 2; o; ) {
                      var u = 1 << 31 - ga(o);
                      r.entanglements[1] |= u, o &= ~u;
                    }
                    nn(s), (ue & 6) === 0 && (wo = ha() + 500, Ii(0));
                  }
                }
                break;
              case 31:
              case 13:
                r = nt(s, 2), r !== null && ua(r, s, 2), zo(), kc(s, 2);
            }
          if (s = xc(t), s === null && nc(
            e,
            a,
            t,
            _o,
            n
          ), s === i) break;
          i = s;
        }
        i !== null && t.stopPropagation();
      } else
        nc(
          e,
          a,
          t,
          null,
          n
        );
    }
  }
  function xc(e) {
    return e = rr(e), Sc(e);
  }
  var _o = null;
  function Sc(e) {
    if (_o = null, e = Fn(e), e !== null) {
      var a = E(e);
      if (a === null) e = null;
      else {
        var n = a.tag;
        if (n === 13) {
          if (e = U(a), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = ee(a), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (a.stateNode.current.memoizedState.isDehydrated)
            return a.tag === 3 ? a.stateNode.containerInfo : null;
          e = null;
        } else a !== e && (e = null);
      }
    }
    return _o = e, null;
  }
  function Wh(e) {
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
        switch (Vw()) {
          case Uc:
            return 2;
          case Lc:
            return 8;
          case ps:
          case Pw:
            return 32;
          case qc:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var zc = !1, Vn = null, Pn = null, $n = null, ss = /* @__PURE__ */ new Map(), os = /* @__PURE__ */ new Map(), Zn = [], MS = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function ep(e, a) {
    switch (e) {
      case "focusin":
      case "focusout":
        Vn = null;
        break;
      case "dragenter":
      case "dragleave":
        Pn = null;
        break;
      case "mouseover":
      case "mouseout":
        $n = null;
        break;
      case "pointerover":
      case "pointerout":
        ss.delete(a.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        os.delete(a.pointerId);
    }
  }
  function rs(e, a, n, t, i, s) {
    return e === null || e.nativeEvent !== s ? (e = {
      blockedOn: a,
      domEventName: n,
      eventSystemFlags: t,
      nativeEvent: s,
      targetContainers: [i]
    }, a !== null && (a = Tt(a), a !== null && Ih(a)), e) : (e.eventSystemFlags |= t, a = e.targetContainers, i !== null && a.indexOf(i) === -1 && a.push(i), e);
  }
  function OS(e, a, n, t, i) {
    switch (a) {
      case "focusin":
        return Vn = rs(
          Vn,
          e,
          a,
          n,
          t,
          i
        ), !0;
      case "dragenter":
        return Pn = rs(
          Pn,
          e,
          a,
          n,
          t,
          i
        ), !0;
      case "mouseover":
        return $n = rs(
          $n,
          e,
          a,
          n,
          t,
          i
        ), !0;
      case "pointerover":
        var s = i.pointerId;
        return ss.set(
          s,
          rs(
            ss.get(s) || null,
            e,
            a,
            n,
            t,
            i
          )
        ), !0;
      case "gotpointercapture":
        return s = i.pointerId, os.set(
          s,
          rs(
            os.get(s) || null,
            e,
            a,
            n,
            t,
            i
          )
        ), !0;
    }
    return !1;
  }
  function ap(e) {
    var a = Fn(e.target);
    if (a !== null) {
      var n = E(a);
      if (n !== null) {
        if (a = n.tag, a === 13) {
          if (a = U(n), a !== null) {
            e.blockedOn = a, Pc(e.priority, function() {
              Fh(n);
            });
            return;
          }
        } else if (a === 31) {
          if (a = ee(n), a !== null) {
            e.blockedOn = a, Pc(e.priority, function() {
              Fh(n);
            });
            return;
          }
        } else if (a === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Uo(e) {
    if (e.blockedOn !== null) return !1;
    for (var a = e.targetContainers; 0 < a.length; ) {
      var n = xc(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var t = new n.constructor(
          n.type,
          n
        );
        or = t, n.target.dispatchEvent(t), or = null;
      } else
        return a = Tt(n), a !== null && Ih(a), e.blockedOn = n, !1;
      a.shift();
    }
    return !0;
  }
  function np(e, a, n) {
    Uo(e) && n.delete(a);
  }
  function BS() {
    zc = !1, Vn !== null && Uo(Vn) && (Vn = null), Pn !== null && Uo(Pn) && (Pn = null), $n !== null && Uo($n) && ($n = null), ss.forEach(np), os.forEach(np);
  }
  function Lo(e, a) {
    e.blockedOn === a && (e.blockedOn = null, zc || (zc = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      BS
    )));
  }
  var qo = null;
  function tp(e) {
    qo !== e && (qo = e, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        qo === e && (qo = null);
        for (var a = 0; a < e.length; a += 3) {
          var n = e[a], t = e[a + 1], i = e[a + 2];
          if (typeof t != "function") {
            if (Sc(t || n) === null)
              continue;
            break;
          }
          var s = Tt(n);
          s !== null && (e.splice(a, 3), a -= 3, sl(
            s,
            {
              pending: !0,
              data: i,
              method: n.method,
              action: t
            },
            t,
            i
          ));
        }
      }
    ));
  }
  function hi(e) {
    function a(u) {
      return Lo(u, e);
    }
    Vn !== null && Lo(Vn, e), Pn !== null && Lo(Pn, e), $n !== null && Lo($n, e), ss.forEach(a), os.forEach(a);
    for (var n = 0; n < Zn.length; n++) {
      var t = Zn[n];
      t.blockedOn === e && (t.blockedOn = null);
    }
    for (; 0 < Zn.length && (n = Zn[0], n.blockedOn === null); )
      ap(n), n.blockedOn === null && Zn.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (t = 0; t < n.length; t += 3) {
        var i = n[t], s = n[t + 1], o = i[sa] || null;
        if (typeof s == "function")
          o || tp(n);
        else if (o) {
          var r = null;
          if (s && s.hasAttribute("formAction")) {
            if (i = s, o = s[sa] || null)
              r = o.formAction;
            else if (Sc(i) !== null) continue;
          } else r = o.action;
          typeof r == "function" ? n[t + 1] = r : (n.splice(t, 3), t -= 3), tp(n);
        }
      }
  }
  function ip() {
    function e(s) {
      s.canIntercept && s.info === "react-transition" && s.intercept({
        handler: function() {
          return new Promise(function(o) {
            return i = o;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function a() {
      i !== null && (i(), i = null), t || setTimeout(n, 20);
    }
    function n() {
      if (!t && !navigation.transition) {
        var s = navigation.currentEntry;
        s && s.url != null && navigation.navigate(s.url, {
          state: s.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var t = !1, i = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", a), navigation.addEventListener("navigateerror", a), setTimeout(n, 100), function() {
        t = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", a), navigation.removeEventListener("navigateerror", a), i !== null && (i(), i = null);
      };
    }
  }
  function Cc(e) {
    this._internalRoot = e;
  }
  Ho.prototype.render = Cc.prototype.render = function(e) {
    var a = this._internalRoot;
    if (a === null) throw Error(d(409));
    var n = a.current, t = xa();
    Xh(n, t, e, a, null, null);
  }, Ho.prototype.unmount = Cc.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var a = e.containerInfo;
      Xh(e.current, 2, null, e, null, null), zo(), a[Ct] = null;
    }
  };
  function Ho(e) {
    this._internalRoot = e;
  }
  Ho.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var a = Vc();
      e = { blockedOn: null, target: e, priority: a };
      for (var n = 0; n < Zn.length && a !== 0 && a < Zn[n].priority; n++) ;
      Zn.splice(n, 0, e), n === 0 && ap(e);
    }
  };
  var sp = C.version;
  if (sp !== "19.3.0")
    throw Error(
      d(
        527,
        sp,
        "19.3.0"
      )
    );
  V.findDOMNode = function(e) {
    var a = e._reactInternals;
    if (a === void 0)
      throw typeof e.render == "function" ? Error(d(188)) : (e = Object.keys(e).join(","), Error(d(268, e)));
    return e = fe(a), e = e !== null ? B(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var _S = {
    bundleType: 0,
    version: "19.3.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: _,
    reconcilerVersion: "19.3.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Yo = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Yo.isDisabled && Yo.supportsFiber)
      try {
        gi = Yo.inject(
          _S
        ), pa = Yo;
      } catch {
      }
  }
  return cs.createRoot = function(e, a) {
    if (!M(e)) throw Error(d(299));
    var n = !1, t = "", i = $d, s = Zd, o = Xd;
    return a != null && (a.unstable_strictMode === !0 && (n = !0), a.identifierPrefix !== void 0 && (t = a.identifierPrefix), a.onUncaughtError !== void 0 && (i = a.onUncaughtError), a.onCaughtError !== void 0 && (s = a.onCaughtError), a.onRecoverableError !== void 0 && (o = a.onRecoverableError)), a = $h(
      e,
      1,
      !1,
      null,
      null,
      n,
      t,
      null,
      i,
      s,
      o,
      ip
    ), e[Ct] = a.current, ac(e), new Cc(a);
  }, cs.hydrateRoot = function(e, a, n) {
    if (!M(e)) throw Error(d(299));
    var t = !1, i = "", s = $d, o = Zd, r = Xd, u = null;
    return n != null && (n.unstable_strictMode === !0 && (t = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onUncaughtError !== void 0 && (s = n.onUncaughtError), n.onCaughtError !== void 0 && (o = n.onCaughtError), n.onRecoverableError !== void 0 && (r = n.onRecoverableError), n.formState !== void 0 && (u = n.formState)), a = $h(
      e,
      1,
      !0,
      a,
      n ?? null,
      t,
      i,
      u,
      s,
      o,
      r,
      ip
    ), a.context = Zh(null), n = a.current, t = xa(), t = er(t), i = jn(t), i.callback = null, Mn(n, i, t), n = t, a.current.lanes = n, vi(a, n), nn(a), e[Ct] = a.current, ac(e), new Ho(a);
  }, cs.version = "19.3.0", cs;
}
var gp;
function $S() {
  if (gp) return Ac.exports;
  gp = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (C) {
        console.error(C);
      }
  }
  return c(), Ac.exports = PS(), Ac.exports;
}
var ZS = $S();
const XS = ":root{--ragbaz-ink: var(--ink, #172b31);--ragbaz-muted: var(--muted, #53656d);--ragbaz-surface: var(--surface, #fff);--ragbaz-inset: var(--bg, #f1f4f5);--ragbaz-edge: var(--line, #bac6cc);--ragbaz-focus: var(--accent, #174f98);--ragbaz-neutral-ink: #52616c;--ragbaz-neutral-bg: #f1f4f5;--ragbaz-active-ink: #174f98;--ragbaz-active-bg: #eaf3ff;--ragbaz-warning-ink: #785100;--ragbaz-warning-bg: #fff6d7;--ragbaz-danger-ink: #8f2544;--ragbaz-danger-bg: #fff0f3;--ragbaz-success-ink: #245b32;--ragbaz-success-bg: #eef9ef;--ragbaz-merged-ink: #67369d;--ragbaz-merged-bg: #f5eefa}@media(prefers-color-scheme:dark){:root{--ragbaz-neutral-ink: #d0dae0;--ragbaz-neutral-bg: #27323a;--ragbaz-active-ink: #b4d3ff;--ragbaz-active-bg: #1c3354;--ragbaz-warning-ink: #ffe29b;--ragbaz-warning-bg: #483911;--ragbaz-danger-ink: #ffb8c8;--ragbaz-danger-bg: #4e2130;--ragbaz-success-ink: #b3e6bc;--ragbaz-success-bg: #203c29;--ragbaz-merged-ink: #ddc4ff;--ragbaz-merged-bg: #39254f}}.ragbaz-icon{width:1.125rem;height:1.125rem;flex-shrink:0;vertical-align:middle}.ragbaz-status-pill{display:inline-flex;align-items:center;gap:.3rem;width:fit-content;max-width:100%;padding:.15rem .5rem;border:1px solid currentColor;border-radius:999px;font:650 .8125rem/1.5 system-ui,sans-serif;vertical-align:middle;overflow-wrap:anywhere;color:var(--ragbaz-neutral-ink);background:var(--ragbaz-neutral-bg)}.ragbaz-status-pill .ragbaz-icon{width:.875rem;height:.875rem}.ragbaz-status-pill[data-tone=active]{color:var(--ragbaz-active-ink);background:var(--ragbaz-active-bg)}.ragbaz-status-pill[data-tone=warning]{color:var(--ragbaz-warning-ink);background:var(--ragbaz-warning-bg)}.ragbaz-status-pill[data-tone=danger],.ragbaz-status-pill[data-tone=closed]{color:var(--ragbaz-danger-ink);background:var(--ragbaz-danger-bg)}.ragbaz-status-pill[data-tone=success]{color:var(--ragbaz-success-ink);background:var(--ragbaz-success-bg)}.ragbaz-status-pill[data-tone=merged]{color:var(--ragbaz-merged-ink);background:var(--ragbaz-merged-bg)}.ragbaz-action-unavailable{color:var(--ragbaz-muted);font-size:.875rem}.ragbaz-reference-links{margin-top:.625rem;border-top:1px dashed var(--ragbaz-edge);padding-top:.5rem}.ragbaz-reference-links ul{list-style:none;padding:0;margin:0;display:grid;gap:.375rem}.ragbaz-reference-link{display:flex;align-items:center;gap:.625rem;width:100%;min-height:44px;padding:.5625rem .6875rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;text-decoration:none;background:var(--ragbaz-surface);color:var(--ragbaz-focus);overflow-wrap:anywhere}.ragbaz-reference-link:hover{background:var(--ragbaz-inset);border-color:var(--ragbaz-focus)}.ragbaz-reference-link>.ragbaz-icon:last-child{margin-left:auto;width:.875rem;height:.875rem}.ragbaz-reference-copy{display:grid;gap:.2rem;min-width:0}.ragbaz-reference-kind{font-size:.75rem;color:var(--ragbaz-muted)}.ragbaz-reference-title{color:var(--ragbaz-ink);font-size:.875rem;font-weight:650}.ragbaz-reference-state{display:flex;flex-wrap:wrap;align-items:center;gap:.375rem;margin:.3125rem 0 .625rem;color:var(--ragbaz-muted);font-size:.75rem}.ragbaz-actor{display:inline-flex;flex-wrap:wrap;align-items:center;gap:.5rem;overflow-wrap:anywhere}.ragbaz-avatar{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;width:1.875rem;height:1.875rem;border-radius:50%;border:1px solid var(--ragbaz-edge);background:var(--ragbaz-inset);color:var(--ragbaz-ink)}.ragbaz-actor-kind{padding:.125rem .375rem;border:1px solid var(--ragbaz-edge);border-radius:.25rem;font-size:.75rem;text-transform:uppercase;color:var(--ragbaz-muted)}.ragbaz-inspector{width:min(760px,92vw);max-height:88dvh;overflow:auto;border:1px solid var(--ragbaz-edge);border-radius:1rem;padding:1.5rem;color:var(--ragbaz-ink);background:var(--ragbaz-surface)}.ragbaz-inspector::backdrop{background:#10232f99}.ragbaz-inspector-header{display:flex;flex-wrap:wrap;gap:1rem;align-items:start;justify-content:space-between;margin-bottom:1.25rem}.ragbaz-inspector-header h2{font-size:1.375rem;margin:0}.ragbaz-inspector-header button{min-height:44px}.ragbaz-inspector :focus-visible,.ragbaz-reference-link:focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:3px}.ragbaz-keyboard-legend dl{display:grid;grid-template-columns:minmax(0,auto) minmax(0,1fr);gap:.75rem 1rem;font-size:.875rem}.ragbaz-keyboard-legend dd{margin:0}.ragbaz-keyboard-legend kbd{display:inline-block;margin:.125rem .25rem .125rem 0;padding:.125rem .375rem;border:1px solid var(--ragbaz-edge);border-bottom-width:2px;border-radius:.25rem;font-size:.8125rem}.ragbaz-evidence-summary{display:inline-flex;flex-wrap:wrap;align-items:center;gap:.5rem}.ragbaz-evidence-summary meter{width:5rem;max-width:100%}.ragbaz-navigation-feedback{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem;padding:.5rem .75rem;border:2px solid var(--ragbaz-warning-ink);background:var(--ragbaz-warning-bg);color:var(--ragbaz-warning-ink)}.ragbaz-terminal-command{max-width:100%;color:var(--ragbaz-ink)}.ragbaz-terminal-command-inline{display:inline-flex;align-items:center;gap:.35rem;padding:.1rem .25rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-inset);vertical-align:middle}.ragbaz-terminal-command-block{display:grid;gap:.35rem;padding:.5rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-inset)}.ragbaz-command-description{margin:0;font-size:.875rem;color:var(--ragbaz-muted)}.ragbaz-command-line{display:flex;align-items:center;gap:.5rem;min-width:0}.ragbaz-command-line pre{flex:1;min-width:0;margin:0;overflow-x:auto;white-space:pre-wrap}.ragbaz-command-text{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.875em;overflow-wrap:anywhere}.ragbaz-command-glyph{width:.875rem;height:.875rem;color:var(--ragbaz-muted)}.ragbaz-copy-control{display:inline-flex;align-items:center;gap:.35rem;min-width:0}.ragbaz-copy-button{display:inline-grid;place-items:center;flex-shrink:0;width:44px;height:44px;padding:0;border:1px solid var(--ragbaz-edge);border-radius:.4rem;background:var(--ragbaz-surface);color:var(--ragbaz-muted)}.ragbaz-copy-button:hover{color:var(--ragbaz-focus);border-color:var(--ragbaz-focus)}.ragbaz-copy-button:focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:2px}.ragbaz-copy-status{font-size:.75rem;color:var(--ragbaz-muted);overflow-wrap:anywhere}.ragbaz-appbar{--ragbaz-appbar-height: 68px;--ragbaz-appbar-panel-width: 20rem;--ragbaz-appbar-z: 40;position:sticky;top:0;z-index:var(--ragbaz-appbar-z);display:flex;align-items:center;gap:1rem;height:var(--ragbaz-appbar-height);min-height:62px;max-height:74px;padding-inline:clamp(.75rem,2.5vw,2rem);border-bottom:1px solid var(--ragbaz-edge);background:var(--ragbaz-surface);color:var(--ragbaz-ink);transition:transform .16s ease}.ragbaz-appbar--hidden{transform:translateY(-110%)}.ragbaz-appbar__hotzone{position:fixed;inset:0 0 auto;height:14px;z-index:calc(var(--ragbaz-appbar-z) + 1)}.ragbaz-appbar__brand{display:flex;align-items:center;gap:.6rem;min-width:0}.ragbaz-appbar__actions{display:flex;align-items:center;gap:.5rem;margin-inline-start:auto}.ragbaz-appbar__menu,.ragbaz-popover{position:relative}.ragbaz-appbar__button{display:inline-grid;place-items:center;width:44px;height:44px;padding:0;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-surface);color:var(--ragbaz-ink);cursor:pointer}.ragbaz-appbar__button:hover{border-color:var(--ragbaz-focus);color:var(--ragbaz-focus)}.ragbaz-appbar__button:focus-visible,.ragbaz-appbar__panel :focus-visible,.ragbaz-popover-panel :focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:2px}.ragbaz-appbar__button .ragbaz-icon{width:1.35rem;height:1.35rem}.ragbaz-appbar__panel,.ragbaz-popover-panel{position:absolute;top:calc(100% + .4rem);right:0;width:var(--ragbaz-popover-width, var(--ragbaz-appbar-panel-width, 20rem));max-width:calc(100vw - 1.5rem);max-height:calc(100dvh - var(--ragbaz-appbar-height, 68px) - 1rem);overflow:auto;padding:.75rem;border:1px solid var(--ragbaz-edge);border-radius:.75rem;background:var(--ragbaz-surface);color:var(--ragbaz-ink);box-shadow:0 12px 32px #10232f24}.ragbaz-popover-panel[data-align=start]{right:auto;left:0}.ragbaz-appbar__panel[hidden],.ragbaz-popover-panel[hidden]{display:none}.ragbaz-appbar__panel :is(button,a,select,input),.ragbaz-popover-panel :is(button,a,select,input){min-height:44px}.ragbaz-appbar__panel :is(button,a),.ragbaz-popover-panel :is(button,a){display:flex;align-items:center;gap:.5rem;width:100%;padding:.55rem .65rem;border:0;border-radius:.4rem;background:transparent;color:inherit;text-align:start;text-decoration:none}.ragbaz-appbar__panel :is(button,a):hover,.ragbaz-popover-panel :is(button,a):hover{background:var(--ragbaz-inset)}.ragbaz-appbar__panel ul,.ragbaz-popover-panel ul{list-style:none;margin:0;padding:0;display:grid;gap:.25rem}.ragbaz-appbar__avatar{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--ragbaz-inset);border:1px solid var(--ragbaz-edge);font:700 .75rem/1 system-ui,sans-serif;letter-spacing:.02em}.ragbaz-appbar__avatar .ragbaz-icon{width:1.1rem;height:1.1rem}.ragbaz-appbar__identity{display:grid;gap:.15rem;padding:.5rem .65rem .75rem;margin-bottom:.5rem;border-bottom:1px solid var(--ragbaz-edge)}.ragbaz-appbar__identity span,.ragbaz-appbar__identity small{color:var(--ragbaz-muted);font-size:.75rem;overflow-wrap:anywhere}@media(max-width:600px){.ragbaz-appbar{padding-inline:.75rem}.ragbaz-appbar__panel{width:min(20rem,calc(100vw - 1.5rem))}}@media(prefers-reduced-motion:reduce){.ragbaz-appbar{transition:none}}@media print{.ragbaz-appbar,.ragbaz-appbar__hotzone{display:none}}@media(forced-colors:active){.ragbaz-status-pill,.ragbaz-reference-link,.ragbaz-avatar,.ragbaz-terminal-command-inline,.ragbaz-terminal-command-block,.ragbaz-copy-button,.ragbaz-appbar,.ragbaz-appbar__button,.ragbaz-appbar__panel,.ragbaz-appbar__avatar{color:CanvasText;background:Canvas;border-color:CanvasText}.ragbaz-navigation-feedback{color:CanvasText;background:Canvas;border-color:Highlight}.ragbaz-copy-button:focus-visible{outline-color:Highlight}}@media(max-width:400px){.ragbaz-keyboard-legend dl{grid-template-columns:minmax(0,1fr);gap:.25rem}.ragbaz-keyboard-legend dd{margin-bottom:.75rem}}.ragbaz-tabs{display:flex;flex-wrap:wrap;gap:.35rem;align-items:center}.ragbaz-tab{display:inline-flex;align-items:center;gap:.35rem;min-height:44px;padding:.5rem .75rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-surface);color:var(--ragbaz-muted);font:inherit;cursor:pointer}.ragbaz-tab:hover{color:var(--ragbaz-focus);border-color:var(--ragbaz-focus)}.ragbaz-tab[aria-selected=true]{color:var(--ragbaz-active-ink);background:var(--ragbaz-active-bg);border-color:currentColor;font-weight:650}.ragbaz-tab:focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:2px}.ragbaz-state-notice{display:block;padding:.6rem .75rem;border-left:3px solid var(--ragbaz-neutral-ink);border-radius:0 .4rem .4rem 0;background:var(--ragbaz-neutral-bg);color:var(--ragbaz-neutral-ink);font:inherit;overflow-wrap:anywhere}.ragbaz-state-notice+.ragbaz-state-notice{margin-top:.5rem}.ragbaz-state-notice-title{display:block;font-weight:700}.ragbaz-state-notice--active{border-color:var(--ragbaz-active-ink);background:var(--ragbaz-active-bg);color:var(--ragbaz-active-ink)}.ragbaz-state-notice--warning{border-color:var(--ragbaz-warning-ink);background:var(--ragbaz-warning-bg);color:var(--ragbaz-warning-ink)}.ragbaz-state-notice--danger{border-color:var(--ragbaz-danger-ink);background:var(--ragbaz-danger-bg);color:var(--ragbaz-danger-ink)}.ragbaz-state-notice--success{border-color:var(--ragbaz-success-ink);background:var(--ragbaz-success-bg);color:var(--ragbaz-success-ink)}@media(forced-colors:active){.ragbaz-tab,.ragbaz-state-notice{color:CanvasText;background:Canvas;border-color:CanvasText}.ragbaz-tab[aria-selected=true]{border-color:Highlight}.ragbaz-tab:focus-visible{outline-color:Highlight}}", JS = ':root{--bg: #f6f5f1;--surface: #ffffff;--ink: #1b1b1f;--muted: #5b5b66;--line: #dcdad2;--accent: #28634d;--priority-p0: #2f5d22;--priority-p1: #7a5600;--priority-p2: #1b3d55;--priority-p3: #5c5c5c;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:var(--ink);background:var(--bg)}@media(prefers-color-scheme:dark){:root:not([data-theme]){--bg: #111114;--surface: #1b1b20;--ink: #ecebe6;--muted: #a3a3ad;--line: #2e2e36;--accent: #a6d9bb;--priority-p0: #8fbc6a;--priority-p1: #d9b44a;--priority-p2: #8fb8d4;--priority-p3: #a39a8b}}:root[data-theme=dark]{--bg: #111114;--surface: #1b1b20;--ink: #ecebe6;--muted: #a3a3ad;--line: #2e2e36;--accent: #a6d9bb;--priority-p0: #8fbc6a;--priority-p1: #d9b44a;--priority-p2: #8fb8d4;--priority-p3: #a39a8b}*{box-sizing:border-box}body{margin:0}a{color:var(--accent)}.dashboard-navigation{display:flex;flex-wrap:wrap;gap:1.25rem;padding:.75rem 0}.dash{max-width:1180px;margin:0 auto;padding:32px 24px 64px}.dash-shell{max-width:none;margin:0;padding:0}.appbar-brand{display:flex;flex-direction:column;gap:2px;color:var(--ink);text-decoration:none;min-width:0}.appbar-brand strong{font-size:1.05rem;letter-spacing:-.02em;line-height:1.1;white-space:nowrap}.appbar-brand .eyebrow{font-size:10px}.ragbaz-appbar__panel .account{display:grid;gap:.45rem;align-items:stretch;font-size:.85rem}.ragbaz-appbar__panel .account .email{font-weight:650;overflow-wrap:anywhere}.ragbaz-appbar__panel .account :is(button,select){width:100%;border:1px solid var(--line);border-radius:.4rem;background:var(--surface);color:var(--ink);padding:.45rem .55rem;font:inherit}.ragbaz-appbar__panel .account .time-zone{display:grid;gap:.25rem}.ragbaz-appbar__panel .account .status{font-size:.78rem;color:var(--muted)}.ragbaz-appbar__panel mcp-access,.ragbaz-appbar__panel [data-mcp]{display:block}.eyebrow{margin:0;font:600 12px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.12em;color:var(--muted)}h1{margin:4px 0 8px;font-size:40px;line-height:1.1}.lede{margin:0 0 40px;max-width:60ch;color:var(--muted);line-height:1.5}h2{font-size:18px;margin:0 0 16px}.cards{list-style:none;margin:0;padding:0;display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}.card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px}.card h3{margin:0 0 8px;font-size:18px}.card p{margin:0 0 12px;color:var(--muted);line-height:1.5}.dash-header{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;margin-bottom:32px}.muted{color:var(--muted)}.mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px}.hint{color:var(--muted);font-size:14px;margin:8px 0 0}.frog-filters{display:flex;align-items:end;flex-wrap:wrap;gap:12px;margin:12px 0}.frog-filters>label,.frog-filters>div{flex:1 1 180px;min-width:0}.frog-filters select{margin-top:6px}.frog-filters .frog-completed{display:flex;align-items:center;gap:8px;padding-bottom:10px}.frog-completed input{width:auto}.frog-lanes{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;margin-top:16px}.frog-lane{min-width:0;border:1px solid var(--line);border-radius:8px;padding:12px}.frog-lane h5{margin:0 0 12px;font-size:14px}.frog-task{border-top:1px solid var(--line);padding:12px 0;overflow-wrap:anywhere}.frog-task summary{cursor:pointer;line-height:1.6}.frog-task p{font-size:13px;line-height:1.5}@media(max-width:1450px){.frog-lanes{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:1000px){.frog-lanes{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.frog-lanes{grid-template-columns:minmax(0,1fr)}}.panel{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px;margin:0 0 24px}.panel h2,.panel h3{margin-top:0}label{display:block;font-size:14px;font-weight:600;margin:12px 0 6px}input,select,textarea{font:inherit;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:9px 11px;width:100%}input:focus-visible,select:focus-visible,textarea:focus-visible,button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}button{font:inherit;font-size:15px;cursor:pointer;border-radius:8px;padding:9px 14px;border:1px solid var(--line);background:var(--surface);color:var(--ink)}button.primary{background:var(--accent);border-color:var(--accent);color:var(--bg);font-weight:600}button.link{border:0;background:none;color:var(--accent);padding:8px 0}button:disabled{opacity:.6;cursor:default}.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.row input{flex:1 1 200px;width:auto}.row select{width:auto}.signin{max-width:460px}.signin button.link{text-align:start}.signin form button.primary{margin-top:12px;width:100%}.language{margin-top:12px}.language select{max-width:26rem}[dir=rtl] :is(code,pre,time,input[type=email],input[type=url]){direction:ltr;unicode-bidi:isolate}.status{font-size:14px;margin:8px 0 0;min-height:1em}.status.error{color:#c0392b}.status.sent{color:#2e7d32}@media(prefers-color-scheme:dark){.status.error{color:#ff8a80}.status.sent{color:#9ccc65}}.account{display:flex;gap:12px;align-items:center;flex-wrap:wrap;font-size:15px}.account .email{font-weight:600;word-break:break-all}.account .time-zone{display:inline-flex;gap:6px;align-items:center}.account .time-zone select{max-width:14rem;font:inherit}.card-head{display:flex;justify-content:space-between;align-items:center;gap:8px}.badge{font-size:12px;font-weight:600;letter-spacing:.04em;padding:2px 8px;border-radius:999px;background:var(--accent);color:var(--bg)}.instances{list-style:none;padding:0;margin:0 0 12px;display:grid;gap:8px}button.instance{width:100%;text-align:left;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}.requests .done{color:var(--muted);font-size:14px;margin:0 0 8px}.request-form textarea{margin-bottom:8px}.add-instance{margin-top:8px}.instance-view .back{margin-bottom:8px}.instance-head h2{margin:4px 0;font-size:32px}.instance-head .mono{margin:0 0 12px}.members{width:100%;border-collapse:collapse;margin-bottom:8px}.members td{padding:8px 0;border-bottom:1px solid var(--line);vertical-align:top;word-break:break-all}.members td:last-child{text-align:right}.role{display:inline-flex;align-items:center;gap:2px;margin:0 0 4px 6px;padding:2px 4px 2px 8px;border:1px solid var(--line);border-radius:999px;font-size:13px}.role .x{border:0;background:none;padding:0 4px;font-size:15px;line-height:1;color:var(--muted)}.activity{list-style:none;padding:0;margin:0}.activity li{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:8px 0;border-bottom:1px solid var(--line);font-size:14px}.activity time{color:var(--muted);white-space:nowrap}.tabs{display:flex;gap:4px;flex-wrap:wrap;margin:4px 0 12px}.tab{padding:6px 12px;font-size:14px}.tab.active{border-color:var(--accent);color:var(--accent);font-weight:600}.facts{display:grid;grid-template-columns:max-content 1fr;gap:6px 16px;margin:0}.facts dt{color:var(--muted)}.facts dd{margin:0}.live-list,.requests-list{list-style:none;padding:0;margin:0}.live-list li{display:flex;flex-direction:column;gap:2px;padding:8px 0;border-bottom:1px solid var(--line);font-size:14px}.requests-list .request{padding:12px 0;border-bottom:1px solid var(--line)}.requests-list .request.handled{opacity:.7}.quote{margin:6px 0;padding-left:10px;border-left:3px solid var(--line);color:var(--muted);white-space:pre-wrap}.requests-list .row{margin-top:8px}body{line-height:1.55}.form-fields{border:0;margin:0;padding:0;min-width:0}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}button,input,select{min-height:44px}input:is([type=checkbox],[type=radio]){width:1.05rem;height:1.05rem;min-height:0;padding:0;margin:0;flex:none;accent-color:var(--accent);vertical-align:-.15em;cursor:pointer}:where(label:has(>input[type=checkbox],>input[type=radio])){display:flex;align-items:center;gap:8px;font-weight:400;min-height:32px;cursor:pointer}a:focus-visible,[tabindex]:focus-visible{outline:2px solid var(--accent);outline-offset:4px}.skip-link{position:absolute;top:-100px;left:24px;z-index:5;background:var(--surface);padding:12px}.skip-link:focus{top:8px}.dash-header{padding-bottom:24px;border-bottom:1px solid var(--line);align-items:center}.dash-header h1{font-size:28px;letter-spacing:-.04em}.dash-header .eyebrow span{font-size:22px;color:var(--accent);vertical-align:middle}.overview-intro{margin:40px 0 32px;max-width:680px}.overview-intro h2{font-size:clamp(26px,4vw,40px);line-height:1.15;letter-spacing:-.035em;margin:12px 0}.cards{margin-bottom:32px;align-items:start}.card{border-top:3px solid var(--accent);padding:24px}.instance-head{margin:16px 0 28px;max-width:850px}.instance-head h2{font-size:42px;letter-spacing:-.04em}.workspace{padding:28px}.workspace>.card-head{align-items:flex-start;gap:20px}.workspace h3{font-size:23px;letter-spacing:-.025em;margin:8px 0 24px}.workspace .tabs{gap:20px;border-bottom:1px solid var(--line);margin-bottom:24px;flex-wrap:nowrap}.workspace .tab{border:0;border-radius:0;border-bottom:3px solid transparent;background:transparent;padding:10px 4px}.workspace .tab.active{border-bottom-color:var(--accent)}.work-toolbar{display:grid;grid-template-columns:minmax(0,1fr) 180px;gap:16px}.work-toolbar label{margin-top:0}.empty-state{padding:40px 20px;background:var(--bg);border:1px dashed var(--line);border-radius:8px;color:var(--muted);text-align:center}.change-sets{list-style:none;padding:0;margin:20px 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.change-card,.suite-card{border:1px solid var(--line);border-radius:8px;padding:20px;min-width:0;overflow-wrap:anywhere}.change-card h4{font-size:18px;margin:16px 0}.change-card .mono{color:var(--muted)}.state-label{display:inline-block;border:1px solid var(--line);border-radius:5px;padding:3px 8px;font-size:12px;color:var(--muted)}.change-facts{display:flex;gap:28px;flex-wrap:wrap;margin:0;font-size:14px}.change-facts dt{color:var(--muted);font-size:12px}.change-facts dd{margin:3px 0 0}.attention-reason{margin:18px 0 0;border-top:1px solid var(--line);padding-top:12px;font-size:13px}.stale-notice{border-left:3px solid #a87925;padding:12px 16px;background:var(--bg);font-size:14px}.observation{margin-top:20px}.agenda-entry{border:1px solid var(--line);padding:16px;margin:16px 0;border-radius:8px;display:flex;justify-content:space-between;gap:16px;align-items:center}.agenda-entry h4{margin:0}.agenda-overview{padding:0;list-style:none}.agenda-overview>li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr) minmax(0,1.5fr);gap:16px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line)}.daily-agenda{overflow-wrap:anywhere}.agenda-reading{display:grid;grid-template-columns:minmax(0,1fr) minmax(180px,.4fr);gap:28px}.agenda-roadmap>h4{font-size:21px}.agenda-task,.agenda-concept{padding:12px 0;border-bottom:1px solid var(--line)}.agenda-task summary,.agenda-concept summary{cursor:pointer}.agenda-priority{font-weight:600}.agenda-priority.p0{color:var(--priority-p0)}.agenda-priority.p1{color:var(--priority-p1)}.agenda-priority.p2{color:var(--priority-p2)}.agenda-priority.p3{color:var(--priority-p3)}.agenda-task summary:focus-visible,.agenda-concept summary:focus-visible{outline:2px solid var(--accent);outline-offset:3px}.agenda-task h5,.agenda-reading h5{margin:16px 0 8px;font-size:14px}.agenda-scope{white-space:pre-wrap}.agenda-concept{font-size:14px}.agenda-concept summary{position:relative;color:var(--accent);text-decoration:underline dotted}.agenda-tooltip{position:absolute;bottom:calc(100% + 8px);right:0;max-width:80vw;width:260px;background:var(--ink);color:var(--surface);padding:12px;border-radius:6px;opacity:0;visibility:hidden;pointer-events:none;z-index:2;transition:opacity .18s,visibility .18s}.agenda-concept summary:hover .agenda-tooltip,.agenda-concept summary:focus-visible .agenda-tooltip{opacity:1;visibility:visible}@media(max-width:700px){.agenda-entry{align-items:flex-start;flex-direction:column}.agenda-overview>li,.agenda-reading{grid-template-columns:minmax(0,1fr);gap:8px}.agenda-tooltip{left:0;right:auto}}@media(prefers-reduced-motion:reduce){.agenda-tooltip{transition:none}}.suite-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:20px 0}.suite-card h4{margin:0;font-size:17px}.suite-card p{font-size:14px;color:var(--muted);margin:8px 0 16px}.live-list li{padding:18px 0;gap:8px}@media(max-width:600px){.dash{padding:20px 16px 40px}.workspace,.panel,.card{padding:18px}.workspace h3{font-size:20px}.change-sets,.suite-grid{grid-template-columns:1fr}.work-toolbar{grid-template-columns:1fr;gap:8px}.facts{grid-template-columns:1fr;gap:4px}.facts dd{margin-bottom:12px}.workspace>.card-head{flex-wrap:wrap;gap:0}.workspace .tabs{margin-top:16px;flex-wrap:wrap;gap:12px}.role .x{min-width:44px}.mono{overflow-wrap:anywhere}}.credential{border-left:3px solid var(--accent);padding:12px 16px;background:var(--bg);margin-top:12px}.credential textarea{width:100%;box-sizing:border-box;resize:vertical}.holds .hold{display:block;padding:12px 0;border-bottom:1px solid var(--line)}.hold .card-head{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:baseline}.hold-arguments{list-style:none;margin:6px 0;padding:6px 10px;border-left:3px solid var(--line);font-size:13px;overflow-wrap:anywhere}.risk-high,.risk-critical{color:#b3261e;border-color:currentColor}.decision-actions{margin-top:8px}.decision-form{display:flex;flex-direction:column;gap:8px;margin-top:8px;max-width:40rem}.decision-form label{display:flex;flex-direction:column;gap:4px;font-size:14px}.decision-form textarea{font:inherit}button.danger{background:#b3261e;border-color:#b3261e;color:#fff}.decision-applied{color:#2e7d32}.decision-failed,.decision-expired{color:#b3261e}.review-control{margin-top:8px}.decisions-log{margin-top:16px}.decisions-log summary{cursor:pointer;font-weight:600}.hypo{display:grid;gap:1.5rem}.hypo-header{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:1rem}.hypo-header h1{margin:0;font-size:32px}.hypo-sub{color:var(--muted);margin:.25rem 0 0}.hypo-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1rem}.hypo-card{border:1px solid var(--line);border-radius:.5rem;padding:1rem;display:grid;gap:.5rem;background:var(--surface)}.hypo-card-head{display:flex;justify-content:space-between;gap:.5rem;flex-wrap:wrap}.hypo-card-title{font-weight:600}.hypo-card-meta{color:var(--muted);font-size:.875rem;display:flex;flex-wrap:wrap;gap:.75rem}.hypo-card-actions{display:flex;gap:.75rem;flex-wrap:wrap}.hypo-card-actions a,.hypo-card-actions button{font-size:.875rem}.hypo-detail{border:1px solid var(--line);border-radius:.5rem;background:var(--surface);overflow:hidden}.hypo-detail-head{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:.75rem;padding:.75rem 1rem;border-bottom:1px solid var(--line);background:linear-gradient(to bottom,rgba(0,0,0,.01),transparent)}.hypo-detail-head h3{margin:0}.hypo-detail-meta{display:flex;flex-wrap:wrap;gap:.75rem;color:var(--muted);font-size:.875rem}.hypo-tabs{display:flex;gap:.75rem;flex-wrap:wrap;padding:.5rem 1rem 0}.hypo-tab{border:none;background:transparent;padding:.25rem 0;border-bottom:2px solid transparent;font:inherit;cursor:pointer}.hypo-tab[aria-selected=true]{border-color:var(--accent);font-weight:600}.hypo-body{padding:1rem 1.25rem 1.5rem;max-width:80ch}.hypo-body.tufte{font-family:et-book,Palatino,Palatino Linotype,Book Antiqua,Georgia,serif;line-height:1.8}.hypo-body.tufte h1,.hypo-body.tufte h2,.hypo-body.tufte h3{font-weight:400;font-style:italic}.hypo-body.tufte pre{background:var(--bg);padding:.75rem 1rem;overflow-x:auto;border-radius:.25rem}.hypo-body.tufte code{font-family:Iosevka,JetBrains Mono,monospace;font-size:.9em}.hypo-body.tufte table{width:100%;border-collapse:collapse}.hypo-body.tufte th,.hypo-body.tufte td{border:1px solid var(--line);padding:.4rem .6rem}.hypo-json{overflow:auto;white-space:pre}.hypo .syntax-key{color:var(--accent);font-weight:600}.hypo .syntax-string{color:var(--ink)}.hypo .syntax-literal{color:var(--muted);font-style:italic}.hypo-mvh{display:grid;gap:1rem}.hypo-mvh-section h4{margin:.25rem 0 .5rem}.hypo-mvh-section ul{margin:0;padding-left:1.25rem;display:grid;gap:.25rem}.hypo-mvh-section pre{background:var(--bg);padding:.75rem 1rem;overflow-x:auto;border-radius:.25rem}.hypo-empty{color:var(--muted)}@media(max-width:700px){.hypo-body{padding:.75rem}}.update-help{margin-top:.5rem}.update-help summary{cursor:pointer;font-size:.875rem}.update-help p{margin:.5rem 0 0}.time-details{margin-top:.5rem}.time-details summary{cursor:pointer;font-size:.875rem}.time-details p{margin:.5rem 0 0}.frog-activity{margin-top:.75rem}.frog-activity summary{cursor:pointer;font-size:.875rem}.frog-activity-log{width:100%;border-collapse:collapse;font-size:12px;margin-top:.5rem}.frog-activity-log th,.frog-activity-log td{padding:.25rem .4rem;text-align:left;border-bottom:1px solid var(--line)}.frog-activity-log th{color:var(--muted);font-weight:600}.frog-activity-log td button{padding:0;font-size:inherit}.workspace-actions,.keyboard-strip{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem}.keyboard-strip{justify-content:space-between;margin:.35rem 0 .5rem;font-size:.75rem;color:var(--muted)}.keyboard-strip button{display:inline-flex;align-items:center;gap:.35rem;min-height:44px}.ragbaz-appbar__panel .workspace-settings{display:grid;gap:.8rem}.settings-note{margin:0;font-size:.78rem;color:var(--muted)}.settings-field{display:grid;gap:.35rem;font-size:.85rem}.settings-field select{width:100%;min-height:44px;border:1px solid var(--line);border-radius:.4rem;background:var(--surface);color:var(--ink);font:inherit;padding:.4rem}.settings-toggles{display:grid;gap:.6rem}.settings-toggle{display:flex;gap:.55rem;align-items:start;font-size:.82rem}.settings-toggle input{margin-top:.2rem}.settings-toggle span{display:grid;gap:.2rem}.settings-toggle small{color:var(--muted);line-height:1.35}.frog-nav{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;margin:.65rem 0;padding:.4rem .55rem;border:1px solid var(--line);border-radius:.5rem;transition:opacity .16s ease,transform .16s ease}.frog-nav strong{font-size:.8rem;color:var(--muted)}.frog-nav button{min-height:44px}.frog-nav-settings{margin-inline-start:auto;display:inline-flex;align-items:center;gap:.35rem}.frog-nav--hidden{opacity:0;transform:translateY(-120%);pointer-events:none}.frog-settings{max-width:min(30rem,92vw);border:1px solid var(--line);border-radius:.6rem;padding:1rem;color:var(--ink);background:var(--surface)}.frog-settings h5{margin:0 0 .6rem}.frog-settings label{display:flex;gap:.5rem;align-items:center;font-size:.85rem}.frog-settings button{min-height:44px;margin-top:.75rem}.frog-inspector,.change-inspector{border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:.5rem;padding:.85rem 1rem;margin:.75rem 0;background:var(--surface);overflow-wrap:anywhere}.frog-inspector h5,.change-inspector h4{margin:0}.frog-inspector .card-head,.change-inspector .card-head{gap:.75rem}.frog-card-pills{display:flex;flex-wrap:wrap;gap:.3rem;margin:.4rem 0}.frog-task-head,.change-card-actions{display:flex;align-items:center;flex-wrap:wrap;gap:.35rem;margin:.4rem 0}.frog-inspect,.change-inspect{display:inline-flex;align-items:center;gap:.3rem;min-height:44px}.frog-inspect .ragbaz-icon,.change-inspect .ragbaz-icon,.keyboard-strip .ragbaz-icon{width:1rem;height:1rem}.change-card-actions .review-control{margin-top:0}[data-nav-record]:focus-visible{outline:3px solid var(--accent);outline-offset:2px}details>summary{min-height:32px}@media(forced-colors:active){.frog-nav,.frog-inspector,.change-inspector,.frog-settings{color:CanvasText;background:Canvas;border-color:CanvasText}[data-nav-record]:focus-visible{outline-color:Highlight}}@media(prefers-reduced-motion:reduce){.frog-nav{transition:none}}@media print{.frog-nav,.keyboard-strip,.workspace-actions,.frog-inspect,.change-inspect{display:none}}.page{display:grid;gap:24px}.page>.panel{margin:0}.page-head h1{font-size:32px}.page-head p{max-width:70ch;line-height:1.5;margin:0}.page-index{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:12px;font-size:14px}.section-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:12px}.section-head h2{margin:0}a.button{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);text-decoration:none;white-space:nowrap}.chip{display:inline-block;font-size:12px;font-weight:600;padding:2px 10px;border-radius:999px;border:1px solid var(--line);color:var(--muted);white-space:nowrap}.chip-ok{color:var(--accent);border-color:color-mix(in srgb,var(--accent) 45%,transparent);background:color-mix(in srgb,var(--accent) 10%,transparent)}.chip-warn{color:#8a5a00;border-color:#d9b44a;background:color-mix(in srgb,#d9b44a 16%,transparent)}@media(prefers-color-scheme:dark){.chip-warn{color:#e6c46a}}.pill{display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:600;line-height:1.4;padding:2px 10px;border-radius:999px;border:1px solid var(--line);white-space:nowrap}.pill-danger{color:#8c1d18;border-color:#d08b86;background:color-mix(in srgb,#b3261e 13%,transparent)}.pill-warn{color:#7a4f00;border-color:#d9b44a;background:color-mix(in srgb,#d9b44a 18%,transparent)}.pill-info{color:var(--accent);border-color:color-mix(in srgb,var(--accent) 45%,transparent);background:color-mix(in srgb,var(--accent) 10%,transparent)}.pill-ok{color:#1b6b2f;border-color:#7fbd8c;background:color-mix(in srgb,#2e7d32 10%,transparent)}@media(prefers-color-scheme:dark){.pill-danger{color:#ffb4ab;border-color:#a8554f}.pill-warn{color:#f0d27a;border-color:#8a7333}.pill-ok{color:#9ccc65;border-color:#4f7c45}}.nav-badge{margin-inline-start:6px;vertical-align:middle}.attention-counts{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.attention-checked{margin:4px 0 12px}.attention-list{list-style:none;margin:0;padding:0;display:grid;gap:10px}.attention-item{background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--line);border-radius:8px;padding:12px 16px}.attention-item p{margin:6px 0 0}.attention-item.attention-action-required{border-left-color:#b3261e}.attention-item.attention-degraded{border-left-color:#d9b44a}.attention-item.attention-info{border-left-color:var(--accent)}.attention-head{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.attention-meta{display:flex;gap:6px 14px;flex-wrap:wrap;font-size:13px}.attention-source{font-size:14px}.key-card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px;scroll-margin-top:88px}.key-card-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}.key-card-head h2{margin:0;font-size:20px}.key-summary{color:var(--muted);line-height:1.5;margin:8px 0 16px;max-width:75ch}.key-card>*+*{margin-top:12px}.key-card .row label.grow{flex:1 1 280px;display:grid;gap:4px}.key-card input[readonly]{width:100%;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px}.key-facts{border-collapse:collapse;width:100%;font-size:15px}.key-facts th{text-align:start;font-weight:600;padding-block:6px;padding-inline:0 16px;vertical-align:top;white-space:nowrap;width:1%}.key-facts td{padding:6px 0;line-height:1.5}.access{grid-template-columns:minmax(0,1fr);overflow-wrap:break-word}.key-card fieldset{min-width:0}@media(max-width:480px){.key-facts,.key-facts tbody,.key-facts tr,.key-facts th,.key-facts td{display:block;width:auto}.key-facts th{padding:6px 0 0}.key-facts td{padding-top:0}}.key-list{list-style:none;margin:0;padding:0}.key-list>li{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:space-between;padding:10px 0;border-top:1px solid var(--line)}.key-list>li>div{flex:1 1 260px;line-height:1.5}.scopes{border:1px solid var(--line);border-radius:8px;padding:8px 14px 12px}.scopes legend{font-weight:600;padding:0 4px}.scopes label{display:flex;gap:8px;align-items:center;margin-top:4px}.scopes input,.key-card label>input[type=checkbox]{min-height:auto;width:auto}.once{border:2px solid var(--accent);border-radius:8px;padding:4px 14px}.once pre{overflow-x:auto}details.how>summary{cursor:pointer;color:var(--accent)}details.how ol{line-height:1.6}details.how label{display:block;margin:8px 0}.needs-list{list-style:none;margin:0;padding:0;display:grid;gap:8px}.needs-list>li{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--line);border-radius:8px;padding:12px 16px}.needs-list>li p{margin:4px 0 0}.needs-list>li.needs-urgent{border-left-color:#b3261e}.needs-list>li.needs-warn{border-left-color:#d9b44a}.needs-list>li.needs-info{border-left-color:var(--accent)}.all-clear{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:12px 16px;margin:0}.instance-strip{list-style:none;margin:0;padding:0;display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}.instance-tile{display:grid;gap:6px;justify-items:start;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px;color:var(--ink);text-decoration:none}.instance-tile:hover,.instance-tile:focus-visible{border-color:var(--accent)}.ragbaz-appbar__panel .account-links{list-style:none;margin:0;padding:0;display:grid;gap:.35rem}.ragbaz-appbar__panel .account-links a{display:block;padding:.5rem .55rem;border:1px solid var(--line);border-radius:.4rem;text-decoration:none;color:var(--ink)}.ragbaz-appbar__panel .account-links a[aria-current=page]{border-color:var(--accent);color:var(--accent)}a.button.primary{background:var(--accent);border-color:var(--accent);color:var(--bg);font-weight:600}.instance-chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 0}.instance-about{margin-top:12px}.instance-about p{margin:8px 0}.instance-sections{display:flex;flex-wrap:wrap;gap:4px;border-bottom:1px solid var(--line);margin:0 0 20px}.instance-sections a{padding:10px 14px;text-decoration:none;color:var(--muted);border-bottom:2px solid transparent;margin-bottom:-1px}.instance-sections a[aria-current=page]{color:var(--accent);border-bottom-color:var(--accent);font-weight:600}.section-lede{margin:0 0 16px;max-width:75ch}.history-exports{list-style:none;padding:0;display:grid;gap:.5rem}.history-opened details{border-top:1px solid var(--line);padding:.5rem 0}.history-opened ol{padding-left:1.25rem}.history-text{white-space:pre-wrap}.key-list{list-style:none;padding:0;display:grid;gap:.75rem}.copyable{-webkit-user-select:all;user-select:all;overflow-wrap:anywhere}.case-form{display:grid;gap:14px;justify-items:start;border-top:1px solid var(--line);padding-top:14px}.case-form form{display:grid;gap:14px;justify-items:start;width:100%}.case-form label:not(.case-check){display:grid;gap:4px;width:100%;max-width:40rem}.case-form p{margin:0}.case-check{display:flex;gap:8px;align-items:baseline}.case-fingerprint{font-size:1.15rem;line-height:1.7}.case-opened{border-top:2px solid var(--accent);padding-top:14px;display:grid;gap:12px;justify-items:start}.case-opened>*{width:100%}.case-opened>button{width:auto}.case-opened h3{margin:0}.hw-tabs{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap;margin:1rem 0}.hw-tabs [aria-selected=true]{font-weight:600;border-bottom:2px solid var(--ink)}.hw-tabs input{margin-left:auto;min-width:12rem}.hw-list{list-style:none;padding:0;margin:0;display:grid;gap:.75rem}.hw-project{border:1px solid var(--line);border-radius:.5rem;padding:.75rem 1rem;background:var(--surface)}.hw-row{display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap}.hw-main{display:flex;flex-wrap:wrap;gap:.35rem .5rem;align-items:baseline;min-width:0;flex:1 1 20rem}.hw-key{font-size:1.05rem}.hw-state{text-transform:capitalize;color:var(--muted)}.hw-goal,.hw-next,.hw-meta{flex-basis:100%}.hw-meta{display:flex;flex-wrap:wrap;gap:.25rem 1rem;font-size:.85rem}.hw-actions{display:flex;gap:.5rem;align-items:flex-start}.hw-signal{font-size:.75rem;padding:.05rem .45rem;border-radius:999px;border:1px solid var(--line)}.hw-urgent{border-color:#b3261e;color:#b3261e}.hw-warn{border-color:#8a5a00;color:#8a5a00}.hw-ok{color:var(--muted)}.hw-history ol{margin:.5rem 0;padding-left:1.25rem;font-size:.9rem}.hw-history li:not(.hw-changed){color:var(--muted)}.hw-compare{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap}.hw-diff{display:grid;gap:.25rem;margin:.5rem 0 0}.hw-diff>div{display:grid;grid-template-columns:9rem 1fr;gap:.5rem}.hw-diff dt{color:var(--muted);text-transform:capitalize}.hw-diff dd{margin:0}.hw-diff ins{text-decoration:none;color:#1e6b2f}.hw-diff del{color:#b3261e}.hw-brief{margin-top:.5rem;border-top:1px dashed var(--line);padding-top:.5rem}.hw-brief-head{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap}.hw-brief-head span{margin-right:auto}.hw-brief pre{white-space:pre-wrap;max-height:24rem;overflow:auto;font-size:.85rem}.hw-error{color:#b3261e}.recovery-codes ol{display:grid;grid-template-columns:repeat(auto-fit,minmax(17rem,1fr));gap:.4rem 1.5rem;padding-left:2rem}.recovery-codes code{font-size:1rem;letter-spacing:.04em;-webkit-user-select:all;user-select:all;white-space:nowrap}.recovery-saved{display:flex;align-items:center;gap:.5rem;margin:.75rem 0}.recovery-saved input{width:auto}.term{text-decoration:underline dotted;text-underline-offset:2px;cursor:help}.term:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:2px}.vocab-help{margin:.25rem 0 .6rem;font-size:.85em;opacity:.72;max-width:64ch;line-height:1.45}.glossary-ref{margin-top:.5rem}.glossary-ref>summary{cursor:pointer;font-size:.85rem;opacity:.8}.glossary-ref>summary:hover{opacity:1}.glossary{margin:.5rem 0 0}.glossary>div{margin-bottom:.55rem}.glossary dt{font-weight:600;font-size:.85rem}.glossary dt .aka{font-weight:400;opacity:.6}.glossary dd{margin:.1rem 0 0;font-size:.82rem;opacity:.8}.term-code{text-decoration:underline dotted;text-underline-offset:2px;cursor:help}.term-code code{color:var(--accent);font-size:.92em}main.dash:not(.dash-shell){isolation:isolate}[data-skin-backdrop] main.dash:not(.dash-shell):before{content:"";position:fixed;top:0;right:0;bottom:0;left:0;z-index:-1;pointer-events:none;opacity:var(--skin-backdrop-opacity, .06)}[data-skin-backdrop=grid] main.dash:not(.dash-shell):before{color:var(--ink, #111);background-image:linear-gradient(currentColor 1px,transparent 1px),linear-gradient(90deg,currentColor 1px,transparent 1px);background-size:24px 24px}[data-skin-backdrop=dots] main.dash:not(.dash-shell):before{color:var(--ink, #111);background-image:radial-gradient(currentColor 1px,transparent 1.6px);background-size:20px 20px}[data-skin-backdrop=weave] main.dash:not(.dash-shell):before{color:var(--ink, #111);background-image:repeating-linear-gradient(45deg,currentColor 0 1px,transparent 1px 11px),repeating-linear-gradient(-45deg,currentColor 0 1px,transparent 1px 11px)}[data-skin-backdrop=topo] main.dash:not(.dash-shell):before{color:var(--accent);background-image:repeating-radial-gradient(circle at 30% 20%,transparent 0 17px,currentColor 17px 18px)}[data-skin-backdrop=mesh] main.dash:not(.dash-shell):before{color:var(--accent);background-image:radial-gradient(45% 45% at 18% 22%,currentColor,transparent),radial-gradient(45% 45% at 82% 64%,currentColor,transparent)}.skins{display:grid;gap:12px}.skins-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.skins-toggle{display:flex;flex-direction:row;align-items:center;gap:8px}.skins-toggle input{width:auto}.skins-manage summary{cursor:pointer;font-weight:600}.skins-list{list-style:none;padding:0;margin:10px 0;display:grid;gap:8px}.skins-list li{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.skins-name{font-weight:600;margin-right:auto}.skins-swatch{width:26px;height:18px;border-radius:4px;border:1px solid var(--line);display:inline-flex;align-items:center;justify-content:center}.skins-swatch i{width:8px;height:8px;border-radius:50%}.skins button.ghost{background:transparent;border:1px solid var(--line);border-radius:6px;padding:4px 8px;font-size:13px;color:var(--ink);cursor:pointer}.skins button.ghost:hover{background:var(--surface)}.skins button.ghost.danger{color:#b3261e}.skins-paste{display:grid;gap:4px;margin-top:10px}.skins-paste input[type=text]{min-width:0;flex:1}.skins-notice{color:var(--muted);font-size:13px}.skins-import-offer{border:1px solid var(--line);border-radius:8px;padding:10px 12px;background:var(--surface)}.skins-import-offer p{margin:0 0 8px}.skin-editor{border:1px solid var(--line);border-radius:8px;padding:12px;margin-top:12px;display:grid;gap:10px;background:var(--surface)}.skin-colors{display:flex;flex-wrap:wrap;gap:12px}.skin-colors label{display:grid;gap:4px;font-size:13px;text-align:center}.skin-colors input[type=color]{width:44px;height:30px;padding:0;border:1px solid var(--line);border-radius:6px;background:none}.skin-preview{border:1px solid var(--line);border-radius:8px;padding:18px;min-height:48px;display:flex;align-items:center;justify-content:center;font-weight:600;isolation:isolate;position:relative;overflow:hidden}.skin-preview[data-skin-backdrop]:before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;z-index:-1;pointer-events:none;opacity:var(--skin-backdrop-opacity, .06)}.skin-preview[data-skin-backdrop=grid]:before{color:currentColor;background-image:linear-gradient(currentColor 1px,transparent 1px),linear-gradient(90deg,currentColor 1px,transparent 1px);background-size:24px 24px}.skin-preview[data-skin-backdrop=dots]:before{background-image:radial-gradient(currentColor 1px,transparent 1.6px);background-size:20px 20px}.skin-preview[data-skin-backdrop=weave]:before{background-image:repeating-linear-gradient(45deg,currentColor 0 1px,transparent 1px 11px),repeating-linear-gradient(-45deg,currentColor 0 1px,transparent 1px 11px)}.skin-preview[data-skin-backdrop=topo]:before{background-image:repeating-radial-gradient(circle at 30% 20%,transparent 0 17px,currentColor 17px 18px)}.skin-preview[data-skin-backdrop=mesh]:before{background-image:radial-gradient(45% 45% at 18% 22%,currentColor,transparent),radial-gradient(45% 45% at 82% 64%,currentColor,transparent)}.store-picker{display:flex;flex-wrap:wrap;gap:8px}.store-picker button[aria-pressed=true]{border-color:var(--accent)}.store-split{display:grid;grid-template-columns:minmax(220px,1fr) minmax(0,2.4fr);gap:16px;align-items:start}@media(max-width:800px){.store-split{grid-template-columns:1fr}}.store-list{list-style:none;margin:0;padding:0 0 0 4px}.store-list ul{list-style:none;margin:0;padding-left:16px}.store-list li{margin:2px 0;overflow-wrap:anywhere}.store-list summary{cursor:pointer}.linkish{background:none;border:0;padding:0;color:var(--accent);cursor:pointer;font:inherit;text-align:left}.linkish[aria-current=true]{font-weight:600;text-decoration:underline}.store-stale{border-left:3px solid var(--accent);padding-left:8px}.store-path{font-size:15px;overflow-wrap:anywhere}.store-text{white-space:pre-wrap;overflow-wrap:anywhere;max-height:75vh;overflow:auto}.store-markdown{line-height:1.6;max-width:80ch;overflow-wrap:anywhere}.store-markdown pre{overflow:auto}', IS = ["blocked", "failed", "denied", "not_ready", "changes_requested"], FS = ["stale", "unavailable", "degraded", "pending", "waiting", "expired", "unreviewed", "review_required"], WS = ["passed", "ready", "merged", "done", "released", "approved", "applied"], ez = ["running", "starting", "active", "in-progress", "in_progress", "review", "evidence", "queued", "sent"];
async function az(c, C) {
  var d;
  const z = (d = globalThis.navigator) == null ? void 0 : d.clipboard;
  if (!z || typeof z.writeText != "function") return { ok: !1, reason: "unavailable" };
  try {
    return await z.writeText(c), { ok: !0 };
  } catch {
    return { ok: !1, reason: "denied" };
  }
}
function Ap(c) {
  return IS.includes(c) ? "danger" : FS.includes(c) ? "warning" : WS.includes(c) ? "success" : ez.includes(c) ? "active" : "neutral";
}
function nz({ current: c, previous: C, threshold: z = 8, grace: d = 60, minScroll: M = 100, pointerInside: E = !1, focusInside: U = !1, menusOpen: ee = 0 }) {
  if (!(Math.abs(c - C) < z && c > d))
    return c > C && c > M && !E && !U && ee === 0;
}
const tz = {
  person: /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("circle", { cx: "12", cy: "7", r: "4" }),
    /* @__PURE__ */ l.jsx("path", { d: "M4 21v-2a8 8 0 0 1 16 0v2" })
  ] }),
  agent: /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("rect", { x: "4", y: "7", width: "16", height: "14", rx: "3" }),
    /* @__PURE__ */ l.jsx("path", { d: "M12 3v4M2 12h2m16 0h2M8 16h8" }),
    /* @__PURE__ */ l.jsx("circle", { cx: "8", cy: "12", r: "1" }),
    /* @__PURE__ */ l.jsx("circle", { cx: "16", cy: "12", r: "1" })
  ] }),
  persona: /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ l.jsx("circle", { cx: "12", cy: "9", r: "3" }),
    /* @__PURE__ */ l.jsx("path", { d: "M6 19a6 6 0 0 1 12 0" })
  ] }),
  terminal: /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2" }),
    /* @__PURE__ */ l.jsx("path", { d: "m7 9 3 3-3 3m5 0h5" })
  ] }),
  copy: /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("rect", { x: "8", y: "8", width: "12", height: "12", rx: "2" }),
    /* @__PURE__ */ l.jsx("path", { d: "M16 8V4H4v12h4" })
  ] }),
  menu: /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx("path", { d: "M4 7h16M4 12h16M4 17h16" }) }),
  process: /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("rect", { x: "3", y: "4", width: "18", height: "13", rx: "2" }),
    /* @__PURE__ */ l.jsx("path", { d: "m7 8 3 3-3 3m6 0h4M8 21h8m-4-4v4" })
  ] }),
  task: /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("rect", { x: "5", y: "4", width: "15", height: "17", rx: "2" }),
    /* @__PURE__ */ l.jsx("path", { d: "M9 3h7v4H9zm0 9h7m-7 5h7M2 12h1m-1 5h1" })
  ] }),
  changeset: /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("path", { d: "m12 2 9 10-9 10L3 12Z" }),
    /* @__PURE__ */ l.jsx("path", { d: "M8 12h8m-4-4v8" })
  ] }),
  evidence: /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("path", { d: "M5 3h10l4 4v14H5Zm10 0v5h4M8 12h8m-8 4h3" }),
    /* @__PURE__ */ l.jsx("path", { d: "m13 17 2 2 4-4" })
  ] }),
  review: /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("path", { d: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" }),
    /* @__PURE__ */ l.jsx("circle", { cx: "12", cy: "12", r: "3" })
  ] }),
  handoff: /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx("path", { d: "M3 7h12m-4-4 4 4-4 4M21 17H9m4-4-4 4 4 4" }) }),
  container: /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }),
    /* @__PURE__ */ l.jsx("path", { d: "M3 9h18M9 9v12" })
  ] }),
  oversight: /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("path", { d: "m12 2 8 4v6c0 5-8 10-8 10S4 17 4 12V6Z" }),
    /* @__PURE__ */ l.jsx("path", { d: "M9 8v7m6-7v7" })
  ] }),
  "pull-request": /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("circle", { cx: "6", cy: "5", r: "2" }),
    /* @__PURE__ */ l.jsx("circle", { cx: "6", cy: "19", r: "2" }),
    /* @__PURE__ */ l.jsx("circle", { cx: "18", cy: "19", r: "2" }),
    /* @__PURE__ */ l.jsx("path", { d: "M6 7v10m12 0V9a4 4 0 0 0-4-4h-2m3-3-3 3 3 3" })
  ] }),
  "merge-request": /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("circle", { cx: "6", cy: "5", r: "2" }),
    /* @__PURE__ */ l.jsx("circle", { cx: "6", cy: "19", r: "2" }),
    /* @__PURE__ */ l.jsx("circle", { cx: "18", cy: "5", r: "2" }),
    /* @__PURE__ */ l.jsx("path", { d: "M6 7v10m12-10c0 6-12 3-12 9" })
  ] }),
  issue: /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("circle", { cx: "12", cy: "12", r: "9" }),
    /* @__PURE__ */ l.jsx("path", { d: "M12 7v6m0 4h.01" })
  ] }),
  commit: /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("path", { d: "M2 12h6m8 0h6" }),
    /* @__PURE__ */ l.jsx("circle", { cx: "12", cy: "12", r: "4" })
  ] }),
  other: /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx("path", { d: "m10 14 4-4m-6 5-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 3 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0" }) }),
  external: /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx("path", { d: "M14 3h7v7m0-7L10 14M10 3H3v18h18v-7" }) }),
  inspect: /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("circle", { cx: "10", cy: "10", r: "7" }),
    /* @__PURE__ */ l.jsx("path", { d: "m15 15 6 6" })
  ] }),
  check: /* @__PURE__ */ l.jsx("path", { d: "m4 12 5 5L20 6" }),
  close: /* @__PURE__ */ l.jsx("path", { d: "m5 5 14 14M19 5 5 19" }),
  clock: /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("circle", { cx: "12", cy: "12", r: "9" }),
    /* @__PURE__ */ l.jsx("path", { d: "M12 6v6l4 2" })
  ] }),
  merge: /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("circle", { cx: "6", cy: "5", r: "2" }),
    /* @__PURE__ */ l.jsx("circle", { cx: "18", cy: "19", r: "2" }),
    /* @__PURE__ */ l.jsx("path", { d: "M6 7c0 8 12 2 12 10M18 3v14" })
  ] }),
  draft: /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("path", { d: "m4 16 12-12 4 4L8 20H4Z" }),
    /* @__PURE__ */ l.jsx("path", { d: "m13 7 4 4" })
  ] }),
  unknown: /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("circle", { cx: "12", cy: "12", r: "9" }),
    /* @__PURE__ */ l.jsx("path", { d: "M9 8a3 3 0 0 1 6 0c0 2-3 2-3 5m0 4h.01" })
  ] })
};
function xt({ name: c, className: C = "" }) {
  return /* @__PURE__ */ l.jsx("svg", { className: `ragbaz-icon ${C}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", focusable: "false", children: tz[c] });
}
function iz(c) {
  return c === "merged" ? "merge" : c === "draft" || c === "planned" || c === "idea" ? "draft" : ["closed", "failed", "denied", "abandoned", "blocked", "stopped"].includes(c) ? "close" : ["passed", "ready", "approved", "applied", "done", "released", "finished"].includes(c) ? "check" : ["unknown", "unavailable"].includes(c) ? "unknown" : "clock";
}
function Qo({ state: c, label: C, source: z, category: d = "state" }) {
  const M = d === "risk" ? { low: "success", medium: "warning", high: "danger", critical: "danger", unknown: "neutral" }[c] ?? "neutral" : d === "priority" ? { low: "neutral", normal: "neutral", high: "warning", critical: "danger", p0: "danger", p1: "warning", p2: "active", p3: "neutral" }[c] ?? "neutral" : c === "merged" ? "merged" : c === "draft" ? "neutral" : c === "closed" ? "closed" : c === "open" ? "success" : c === "ongoing" ? "active" : Ap(c);
  return /* @__PURE__ */ l.jsxs("span", { className: "ragbaz-status-pill", "data-tone": M, "data-state": c, "data-category": d, "aria-label": z ? `${z}: ${C ?? c}` : void 0, children: [
    /* @__PURE__ */ l.jsx(xt, { name: d === "risk" || d === "priority" ? c === "unknown" ? "unknown" : "issue" : iz(c) }),
    /* @__PURE__ */ l.jsx("span", { children: C ?? c.replaceAll("_", " ") })
  ] });
}
function Mc({ open: c, title: C, children: z, onClose: d }) {
  const M = ve.useRef(null), E = ve.useId();
  return ve.useEffect(() => {
    const U = M.current;
    c && U && !U.open && U.showModal(), !c && (U != null && U.open) && U.close();
  }, [c]), /* @__PURE__ */ l.jsxs("dialog", { ref: M, className: "ragbaz-inspector", "aria-labelledby": E, onClose: () => {
    c && d();
  }, children: [
    /* @__PURE__ */ l.jsxs("header", { className: "ragbaz-inspector-header", children: [
      /* @__PURE__ */ l.jsx("h2", { id: E, children: C }),
      /* @__PURE__ */ l.jsx("button", { type: "button", autoFocus: !0, onClick: () => {
        var U;
        return (U = M.current) == null ? void 0 : U.close();
      }, children: "Close" })
    ] }),
    c && z
  ] });
}
function sz({ value: c, label: C, successText: z = "Copied", failureText: d = "Copy unavailable — select manually", className: M = "" }) {
  const [E, U] = ve.useState("idle"), ee = ve.useRef(null);
  ve.useEffect(() => () => {
    ee.current && clearTimeout(ee.current);
  }, []);
  async function oe() {
    const fe = await az(c);
    ee.current && clearTimeout(ee.current), U(fe.ok ? "copied" : "failed"), ee.current = setTimeout(() => U("idle"), 2200);
  }
  return /* @__PURE__ */ l.jsxs("span", { className: `ragbaz-copy-control ${M}`, children: [
    /* @__PURE__ */ l.jsx("button", { className: "ragbaz-copy-button", type: "button", "aria-label": C, title: C, onClick: () => void oe(), children: /* @__PURE__ */ l.jsx(xt, { name: E === "copied" ? "check" : E === "failed" ? "close" : "copy" }) }),
    E === "idle" ? null : /* @__PURE__ */ l.jsx("span", { className: "ragbaz-copy-status", role: "status", "aria-live": "polite", children: E === "copied" ? z : d })
  ] });
}
function mp({ command: c, label: C = "terminal command", description: z, inline: d = !1, className: M = "" }) {
  const E = /* @__PURE__ */ l.jsx(sz, { value: c, label: `Copy ${C}` });
  return d ? /* @__PURE__ */ l.jsxs("span", { className: `ragbaz-terminal-command ragbaz-terminal-command-inline ${M}`, role: "group", "aria-label": C, children: [
    /* @__PURE__ */ l.jsx(xt, { name: "terminal", className: "ragbaz-command-glyph" }),
    /* @__PURE__ */ l.jsx("code", { className: "ragbaz-command-text", children: c }),
    E
  ] }) : /* @__PURE__ */ l.jsxs("div", { className: `ragbaz-terminal-command ragbaz-terminal-command-block ${M}`, role: "group", "aria-label": C, children: [
    z ? /* @__PURE__ */ l.jsx("p", { className: "ragbaz-command-description", children: z }) : null,
    /* @__PURE__ */ l.jsxs("div", { className: "ragbaz-command-line", children: [
      /* @__PURE__ */ l.jsx(xt, { name: "terminal", className: "ragbaz-command-glyph" }),
      /* @__PURE__ */ l.jsx("pre", { children: /* @__PURE__ */ l.jsx("code", { className: "ragbaz-command-text", children: c }) }),
      E
    ] })
  ] });
}
ve.createContext(null);
function oz({ open: c, title: C, onClose: z, mode: d, children: M, inlineClassName: E = "", inlineStyle: U, focusRestoreSelector: ee, notFound: oe = !1, notFoundContent: fe }) {
  const B = ve.useRef(!1);
  return ve.useEffect(() => {
    if (B.current && !c && ee) {
      const w = document.querySelector(ee);
      w == null || w.focus();
    }
    B.current = c;
  }, [c, ee]), !c || d === "tab" ? null : oe ? d === "modal" ? /* @__PURE__ */ l.jsx(Mc, { open: !0, title: `${C} (not found)`, onClose: z, children: fe ?? /* @__PURE__ */ l.jsx("p", { className: "hint", children: "Not found in this snapshot." }) }) : /* @__PURE__ */ l.jsx(
    "section",
    {
      className: E,
      "aria-label": `${C} (not found)`,
      tabIndex: -1,
      style: U,
      onKeyDown: (w) => {
        w.key === "Escape" && (w.preventDefault(), z());
      },
      children: fe ?? /* @__PURE__ */ l.jsx("p", { className: "hint", children: "Not found in this snapshot." })
    }
  ) : d === "modal" ? /* @__PURE__ */ l.jsx(Mc, { open: c, title: C, onClose: z, children: M }) : /* @__PURE__ */ l.jsx(
    "section",
    {
      className: E,
      "aria-label": C,
      tabIndex: -1,
      style: U,
      onKeyDown: (w) => {
        w.key === "Escape" && (w.preventDefault(), z());
      },
      children: M
    }
  );
}
Rp.createElement;
const vp = Rp.createElement, rz = {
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
function jc({ tone: c = "neutral", title: C, children: z, className: d = "", role: M, as: E = "div" }) {
  const U = rz[c] ?? Ap(c), ee = U === "danger" ? "alert" : "status";
  return vp(E, {
    className: ["ragbaz-state-notice", `ragbaz-state-notice--${U}`, d].filter(Boolean).join(" "),
    "data-tone": U,
    role: M === null ? void 0 : M ?? ee
  }, C == null ? null : vp("strong", { className: "ragbaz-state-notice-title" }, C), z ?? null);
}
const lz = Object.freeze([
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
].map(Object.freeze));
new Map(lz.map((c) => [c.code, c]));
const cz = /* @__PURE__ */ Object.assign({ "./locales/ar.json": () => Promise.resolve().then(() => Cz).then((c) => c.default), "./locales/de.json": () => Promise.resolve().then(() => Rz).then((c) => c.default), "./locales/es.json": () => Promise.resolve().then(() => Ez).then((c) => c.default), "./locales/fi.json": () => Promise.resolve().then(() => Nz).then((c) => c.default), "./locales/fr.json": () => Promise.resolve().then(() => Mz).then((c) => c.default), "./locales/ru.json": () => Promise.resolve().then(() => Bz).then((c) => c.default), "./locales/zh.json": () => Promise.resolve().then(() => Uz).then((c) => c.default) });
[...Object.keys(cz).map((c) => c.slice(10, -5))];
function Ep(c) {
  const C = new URL(location.href);
  c(C.searchParams), history.replaceState(null, "", C.pathname + C.search + C.hash);
}
function uz(c, C, z) {
  const d = new URL(location.href);
  return d.searchParams.set("view", c), d.searchParams.set(C, z), d.pathname + d.search + d.hash;
}
function yp(c, C) {
  Ep((z) => z.set(c, C));
}
function dz(c) {
  Ep((C) => C.delete(c));
}
const us = "UTC", fz = ve.createContext(us), Dp = () => ve.useContext(fz), bp = /* @__PURE__ */ new Map();
function Np(c, C) {
  let z = bp.get(C);
  z || (z = new Intl.DateTimeFormat("en-US", {
    timeZone: C,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }), bp.set(C, z));
  const d = {};
  for (const M of z.formatToParts(c)) d[M.type] = M.value;
  return d.hour === "24" && (d.hour = "00"), d;
}
const kp = /* @__PURE__ */ new Map();
function wp(c, C, z, d) {
  var U;
  const M = `${C}|${z}|${d}`;
  let E = kp.get(M);
  return E || (E = new Intl.DateTimeFormat(z, { timeZone: C, timeZoneName: d }), kp.set(M, E)), ((U = E.formatToParts(c).find((ee) => ee.type === "timeZoneName")) == null ? void 0 : U.value) ?? "";
}
function hz(c, C) {
  if (C === us) return "UTC";
  for (const d of ["en-GB", "en-US"]) {
    const M = wp(c, C, d, "short");
    if (/^[A-Z]{2,5}$/.test(M) && M !== "GMT") return M;
  }
  const z = wp(c, C, "en-US", "shortOffset").replace(/^GMT/, "").replace("−", "-");
  return z ? `UTC${z}` : "UTC";
}
function Ko(c, C) {
  const z = Np(c, C);
  return `${z.year}-${z.month}-${z.day} ${z.hour}:${z.minute} ${hz(c, C)}`;
}
function pz(c, C) {
  const z = Np(c, C);
  return `${z.year}-${z.month}-${z.day}`;
}
const jp = (c) => typeof c == "number" ? new Date(c * 1e3) : new Date(c);
function Jn({ at: c, dateOnly: C = !1 }) {
  const z = Dp(), d = jp(c);
  if (Number.isNaN(d.getTime())) return /* @__PURE__ */ l.jsx(l.Fragment, { children: String(c) });
  const M = C ? pz(d, z) : Ko(d, z), E = z === us ? void 0 : Ko(d, us);
  return /* @__PURE__ */ l.jsx("time", { dateTime: d.toISOString(), title: E, children: M });
}
function kt({ at: c }) {
  const C = jp(c);
  return Number.isNaN(C.getTime()) ? /* @__PURE__ */ l.jsx(l.Fragment, { children: String(c) }) : /* @__PURE__ */ l.jsx("time", { dateTime: C.toISOString(), children: Ko(C, us) });
}
function gz({ at: c }) {
  const C = Dp(), z = new Date(c * 1e3), d = Math.max(0, Math.round(Date.now() / 1e3 - c));
  if (d >= 86400) return /* @__PURE__ */ l.jsx(Jn, { at: c });
  const M = d < 45 ? "just now" : d < 3600 ? `${Math.round(d / 60)} min ago` : `${Math.round(d / 3600)} h ago`;
  return /* @__PURE__ */ l.jsx("time", { dateTime: z.toISOString(), title: Ko(z, C), children: M });
}
function xp({ kind: c }) {
  return c === "frog" ? /* @__PURE__ */ l.jsxs("svg", { className: "factory-icon", viewBox: "0 0 160 100", "aria-hidden": "true", children: [
    /* @__PURE__ */ l.jsx("rect", { x: "19", y: "10", width: "122", height: "65", rx: "6", fill: "none", stroke: "currentColor", strokeWidth: "2" }),
    /* @__PURE__ */ l.jsx("path", { d: "M59 11v49M100 11v49M29 24h20m20 0h21m20 0h21M29 36h20m20 0h21m20 0h21M29 47h15m26 0h16", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" }),
    /* @__PURE__ */ l.jsx("path", { d: "M43 75q-4-16 9-20 0-15 14-15 11 0 14 10 4-10 15-10 15 0 15 15 14 6 8 22-7 16-38 16-29 0-37-18Z", fill: "var(--surface, var(--bg))", stroke: "currentColor", strokeWidth: "2.5" }),
    /* @__PURE__ */ l.jsx("circle", { cx: "66", cy: "55", r: "3", fill: "currentColor" }),
    /* @__PURE__ */ l.jsx("circle", { cx: "96", cy: "55", r: "3", fill: "currentColor" }),
    /* @__PURE__ */ l.jsx("path", { d: "M62 75q18 13 37 0", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round" })
  ] }) : c === "keystore" ? /* @__PURE__ */ l.jsxs("svg", { className: "factory-icon", viewBox: "0 0 160 100", "aria-hidden": "true", children: [
    /* @__PURE__ */ l.jsx("rect", { x: "24", y: "12", width: "112", height: "77", rx: "8", fill: "none", stroke: "currentColor", strokeWidth: "3" }),
    /* @__PURE__ */ l.jsx("rect", { x: "36", y: "24", width: "88", height: "53", rx: "5", fill: "none", stroke: "currentColor", strokeWidth: "2" }),
    /* @__PURE__ */ l.jsx("circle", { cx: "68", cy: "48", r: "12", fill: "none", stroke: "currentColor", strokeWidth: "3" }),
    /* @__PURE__ */ l.jsx("path", { d: "M78 56l20 15m-7-6 5-7m-12 2 5-7M28 32h12m-12 32h12", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round" })
  ] }) : ["storage", "mneme", "hypomnema", "git", "agenda"].includes(c) ? /* @__PURE__ */ l.jsxs("svg", { className: "factory-icon", viewBox: "0 0 160 100", "aria-hidden": "true", children: [
    /* @__PURE__ */ l.jsx("ellipse", { cx: "80", cy: "24", rx: "45", ry: "13", fill: "none", stroke: "currentColor", strokeWidth: "3" }),
    /* @__PURE__ */ l.jsx("path", { d: "M35 24v49c0 18 90 18 90 0V24M35 48c0 18 90 18 90 0M35 71c0 18 90 18 90 0", fill: "none", stroke: "currentColor", strokeWidth: "3" }),
    /* @__PURE__ */ l.jsx("path", { d: "M45 42h7m-7 23h7", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round" })
  ] }) : c !== "rebeqah" && c !== "rbq" ? /* @__PURE__ */ l.jsx("svg", { className: "factory-icon", viewBox: "0 0 160 100", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx("path", { d: c === "mouseion" ? "M25 40 80 12l55 28ZM35 45v40m30-40v40m30-40v40m30-40v40M20 88h120" : "M43 15h55l23 23v50H43ZM98 15v24h23M56 53h50M56 65h41M56 77h30", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinejoin: "round" }) }) : /* @__PURE__ */ l.jsxs("svg", { className: "factory-icon factory-longhouse", viewBox: "0 0 160 100", "aria-hidden": "true", children: [
    /* @__PURE__ */ l.jsx("path", { className: "factory-smoke", d: "M100 23c-10-5 10-8 1-15", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" }),
    /* @__PURE__ */ l.jsx("path", { className: "factory-smoke factory-smoke-second", d: "M107 21c-8-6 10-8 3-16", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
    /* @__PURE__ */ l.jsx("path", { d: "M95 40V25h13v26M23 60l13-25h77l23 25M31 61v27h98V61M23 60h113M40 35l-5-9m76 9 4-9", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinejoin: "round" }),
    /* @__PURE__ */ l.jsx("path", { d: "M75 88V66q8-8 16 0v22M43 69h15v12H43ZM109 67v21M38 39l-9 17m21-17-8 17m20-17-7 17m19-17-5 17m17-17-3 17m15-17 1 17m11-17 6 17", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinejoin: "round" })
  ] });
}
const mz = [
  ["idea", "Ideas"],
  ["ready", "Ready"],
  ["blocked", "Blocked"],
  ["in_progress", "In progress"],
  ["review", "Review"],
  ["done", "Done"],
  ["cancelled", "Cancelled"]
];
function vz(c) {
  return c.status === "cancelled" ? "cancelled" : c.lane === "done" ? "done" : c.lane === "blocked" || c.status === "blocked" || c.status === "todo" && c.unmetDependencies.length ? "blocked" : c.status === "review" ? "review" : c.status === "todo" ? "ready" : c.lane;
}
const Go = {
  idea: "Idea / backlog",
  todo: "Todo / not started",
  blocked: "Blocked",
  in_progress: "In progress",
  review: "Review",
  published: "Published",
  done: "Done",
  cancelled: "Cancelled"
}, yz = (c) => c === "done" || c === "cancelled", Sp = (c) => ["p0", "p1", "p2", "p3"].includes(c) ? Number(c[1]) : 9;
function bz({ data: c, resolveRepository: C, inspection: z = "inline", onNavigationFailure: d, deepLink: M = !0, linkedChangeSets: E }) {
  var h;
  const [U, ee] = ve.useState(""), [oe, fe] = ve.useState(""), [B, w] = ve.useState(""), [q, ye] = ve.useState(!1), [Oe, je] = ve.useState(Date.now), [$, Ze] = ve.useState(() => M ? new URLSearchParams(location.search).get("task") : null), [Fe] = ve.useState(() => M && new URLSearchParams(location.search).has("task")), [da, za] = ve.useState(() => {
    try {
      const p = JSON.parse(localStorage.getItem("dash.frog.nav.v1") || "{}");
      return { autoHide: (p == null ? void 0 : p.autoHide) === !0 };
    } catch {
      return { autoHide: !1 };
    }
  }), [Ca, Xe] = ve.useState(!1), K = ve.useId(), ae = ve.useRef(null);
  ve.useEffect(() => {
    const p = setInterval(() => je(Date.now()), 5e3);
    return () => clearInterval(p);
  }, []), ve.useEffect(() => {
    try {
      localStorage.setItem("dash.frog.nav.v1", JSON.stringify(da));
    } catch {
    }
  }, [da]), ve.useEffect(() => {
    if (!da.autoHide) return;
    let p = window.scrollY;
    const T = () => {
      var I;
      const N = Math.max(0, window.scrollY), R = nz({ current: N, previous: p });
      R !== void 0 && ((I = ae.current) == null || I.classList.toggle("frog-nav--hidden", R), p = N);
    };
    return addEventListener("scroll", T, { passive: !0 }), () => {
      var N;
      removeEventListener("scroll", T), (N = ae.current) == null || N.classList.remove("frog-nav--hidden");
    };
  }, [da.autoHide]);
  const fa = Date.parse(c.sourceObservedAt ?? ""), We = Oe - fa, Je = c.stale || !Number.isFinite(fa) || We > 3e4 || We < -5e3, ea = [...new Set(c.items.map((p) => p.repository))].sort((p, T) => (p ?? "").localeCompare(T ?? "")), Ta = c.items.filter((p) => (q || !yz(p.status)) && (!oe || JSON.stringify(p.repository) === oe) && (!B || p.priority === B) && (!U || [p.title, p.id, p.repository, p.assignee, ...p.tags].join(" ").toLowerCase().includes(U.toLowerCase()))).sort((p, T) => Sp(p.priority) - Sp(T.priority) || p.id.localeCompare(T.id)), Ga = c.items.map((p) => ({ task: p, at: Date.parse(p.updatedAt || p.statusObservedAt || p.createdAt || "") || 0 })).filter((p) => Number.isFinite(p.at) && p.at > 0).sort((p, T) => T.at - p.at).slice(0, 10), H = $ ? c.items.find((p) => p.id === $) ?? null : null, D = Fe ? "inline" : z;
  function Y(p) {
    requestAnimationFrame(() => {
      var R, I;
      const N = (((R = ae.current) == null ? void 0 : R.getRootNode()) ?? document).getElementById(`${K}-task-${encodeURIComponent(p)}`);
      N && (N.open = !0, N.scrollIntoView({ block: "nearest" }), (I = N.querySelector("[data-nav-record]")) == null || I.focus());
    });
  }
  ve.useEffect(() => {
    if (!$) return;
    if (!c.items.find((T) => T.id === $)) {
      d == null || d(`task ${$} is not in this snapshot`);
      return;
    }
    ee(""), fe(""), w(""), ye(!0), Y($);
  }, []);
  function Q(p) {
    if (!c.items.find((N) => N.id === p)) {
      d == null || d(`task ${p} is not in this snapshot`);
      return;
    }
    Ze(p), ee(""), fe(""), w(""), ye(!0), M && yp("task", p), Y(p);
  }
  function le() {
    Ze(null), M && dz("task");
  }
  function se(p) {
    const T = p && (C == null ? void 0 : C(p));
    return T && T.href.startsWith("/") && !T.href.startsWith("//") && !T.href.includes("\\") ? /* @__PURE__ */ l.jsx("a", { href: T.href, children: T.title }) : p ?? "No repository recorded";
  }
  const Be = (p) => p.map((T, N) => /* @__PURE__ */ l.jsxs("span", { children: [
    N ? ", " : "",
    c.items.some((R) => R.id === T) ? /* @__PURE__ */ l.jsx("button", { type: "button", className: "link", onClick: () => Q(T), children: T }) : /* @__PURE__ */ l.jsxs("span", { children: [
      T,
      " (not in this snapshot)"
    ] })
  ] }, T));
  function _a(p) {
    const T = p.title || p.id;
    return z === "tab" ? /* @__PURE__ */ l.jsxs("a", { className: "link frog-inspect", href: uz("frog-kanban", "task", p.id), target: "_blank", rel: "noopener noreferrer", "aria-label": `Inspect ${T} in a new browser tab`, children: [
      /* @__PURE__ */ l.jsx(xt, { name: "external" }),
      " Inspect in new tab"
    ] }) : /* @__PURE__ */ l.jsxs("button", { type: "button", className: "link frog-inspect", "data-nav-record": !0, "data-task": p.id, "aria-label": `Inspect ${T}`, onClick: () => {
      Ze(p.id), M && yp("task", p.id);
    }, children: [
      /* @__PURE__ */ l.jsx(xt, { name: "inspect" }),
      " Inspect"
    ] });
  }
  const tn = H ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("p", { className: "frog-card-pills", children: [
      /* @__PURE__ */ l.jsx(Qo, { state: H.status, label: Go[H.status] ?? H.status, source: "Frog snapshot" }),
      /* @__PURE__ */ l.jsx(Qo, { state: H.priority || "p3", category: "priority" })
    ] }),
    /* @__PURE__ */ l.jsx("p", { className: "mono", children: H.id }),
    /* @__PURE__ */ l.jsx("p", { children: se(H.repository) }),
    H.assignee ? /* @__PURE__ */ l.jsxs("p", { children: [
      "Recorded assignee: ",
      H.assignee,
      "."
    ] }) : null,
    H.unmetDependencies.length ? /* @__PURE__ */ l.jsxs("p", { children: [
      "Unmet dependencies: ",
      Be(H.unmetDependencies)
    ] }) : null,
    H.dependencies.length ? /* @__PURE__ */ l.jsxs("p", { children: [
      "Depends on: ",
      Be(H.dependencies)
    ] }) : null,
    H.blocks.length ? /* @__PURE__ */ l.jsxs("p", { children: [
      "Blocks: ",
      Be(H.blocks)
    ] }) : null,
    H.tags.length ? /* @__PURE__ */ l.jsxs("p", { children: [
      "Tags: ",
      H.tags.join(", ")
    ] }) : null,
    (h = E == null ? void 0 : E[H.id]) != null && h.length ? /* @__PURE__ */ l.jsxs("p", { children: [
      "WeftMark Change Sets: ",
      E[H.id].map((p, T) => /* @__PURE__ */ l.jsxs("span", { children: [
        T ? ", " : "",
        /* @__PURE__ */ l.jsx("a", { href: p.href, title: p.title ?? void 0, children: p.id })
      ] }, p.id))
    ] }) : null,
    /* @__PURE__ */ l.jsxs("dl", { className: "facts", children: [
      /* @__PURE__ */ l.jsx("dt", { children: "Record updated" }),
      /* @__PURE__ */ l.jsx("dd", { children: H.updatedAt ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        /* @__PURE__ */ l.jsx(Jn, { at: H.updatedAt }),
        " · ",
        /* @__PURE__ */ l.jsx(kt, { at: H.updatedAt })
      ] }) : "Unknown" }),
      /* @__PURE__ */ l.jsx("dt", { children: "Created" }),
      /* @__PURE__ */ l.jsx("dd", { children: H.createdAt ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        /* @__PURE__ */ l.jsx(Jn, { at: H.createdAt }),
        " · ",
        /* @__PURE__ */ l.jsx(kt, { at: H.createdAt })
      ] }) : "Unknown" }),
      /* @__PURE__ */ l.jsx("dt", { children: "Status observed" }),
      /* @__PURE__ */ l.jsx("dd", { children: H.statusObservedAt ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        /* @__PURE__ */ l.jsx(Jn, { at: H.statusObservedAt }),
        " · ",
        /* @__PURE__ */ l.jsx(kt, { at: H.statusObservedAt })
      ] }) : "Unknown" })
    ] }),
    /* @__PURE__ */ l.jsxs("p", { className: "hint", children: [
      "Native record: ",
      /* @__PURE__ */ l.jsx(mp, { command: `frog --json task info ${H.id}`, label: `Frog native record command for ${H.id}`, inline: !0 })
    ] }),
    /* @__PURE__ */ l.jsx("p", { className: "hint", children: "Read-only projection. Claim and edit the task in Frog." })
  ] }) : null;
  return c.status !== "ready" ? /* @__PURE__ */ l.jsxs("section", { "aria-label": "Frog tasks", children: [
    /* @__PURE__ */ l.jsxs("h4", { children: [
      /* @__PURE__ */ l.jsx("span", { className: "factory-icon-inline", children: /* @__PURE__ */ l.jsx(xp, { kind: "frog" }) }),
      " Frog tasks ",
      c.status === "disabled" ? "are disabled" : "are unavailable"
    ] }),
    /* @__PURE__ */ l.jsxs(jc, { tone: "stale", className: "stale-notice", children: [
      c.status === "disabled" ? "The instance reports that its Frog source is disabled. Enable it on Rebekah to publish task snapshots." : "The instance reports that its Frog source is unavailable. Check the local Frog server and source response; this view does not provide a more specific cause.",
      " Task state is unknown, not an empty queue."
    ] })
  ] }) : /* @__PURE__ */ l.jsxs("section", { "aria-label": "Frog tasks", children: [
    /* @__PURE__ */ l.jsxs("h4", { children: [
      /* @__PURE__ */ l.jsx("span", { className: "factory-icon-inline", children: /* @__PURE__ */ l.jsx(xp, { kind: "frog" }) }),
      " Frog tasks ",
      /* @__PURE__ */ l.jsx("span", { className: "state-label", children: "Read-only snapshot" })
    ] }),
    /* @__PURE__ */ l.jsxs("p", { className: Je ? "stale-notice" : "hint", role: "status", children: [
      Je ? "Stale or unknown source time. Recheck the native task state and ownership before acting. " : "Recently observed task snapshot. ",
      "Source observed ",
      c.sourceObservedAt ? /* @__PURE__ */ l.jsx(Jn, { at: c.sourceObservedAt }) : "at an unknown time",
      c.revision !== null ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        " · source revision ",
        /* @__PURE__ */ l.jsx("code", { children: c.revision })
      ] }) : null,
      "."
    ] }),
    c.truncated === !0 && /* @__PURE__ */ l.jsxs(jc, { tone: "stale", className: "stale-notice", children: [
      "Capped: showing ",
      c.items.length,
      " tasks, the source's limit of ",
      c.limit,
      ". More tasks exist in Frog and are not shown here. Raise ",
      /* @__PURE__ */ l.jsx("code", { children: "FROG_BOARD_LIMIT" }),
      " (1–1000) for the board server (",
      /* @__PURE__ */ l.jsx("code", { children: "frog web serve --model-limit" }),
      ") to see them."
    ] }),
    /* @__PURE__ */ l.jsx("p", { className: "hint", children: "Ideas are backlog items; todo means not started. Assignments and readiness are observations, not active claims or locks. Claim, edit and finish work in Frog." }),
    /* @__PURE__ */ l.jsxs("nav", { className: "frog-nav", "aria-label": "Frog task navigation", ref: ae, children: [
      /* @__PURE__ */ l.jsx("strong", { children: "Tasks" }),
      Ga.slice(0, 5).map(({ task: p }) => /* @__PURE__ */ l.jsx("button", { type: "button", className: "link", onClick: () => Q(p.id), children: p.title }, p.id)),
      /* @__PURE__ */ l.jsxs("button", { type: "button", className: "frog-nav-settings", onClick: () => Xe(!0), children: [
        /* @__PURE__ */ l.jsx(xt, { name: "container" }),
        " Navigation"
      ] })
    ] }),
    /* @__PURE__ */ l.jsx(Mc, { open: Ca, title: "Frog navigation", onClose: () => Xe(!1), children: /* @__PURE__ */ l.jsxs("div", { className: "frog-settings", children: [
      /* @__PURE__ */ l.jsxs("label", { children: [
        /* @__PURE__ */ l.jsx("input", { type: "checkbox", checked: da.autoHide, onChange: (p) => za({ autoHide: p.target.checked }) }),
        " Auto-hide this bar while scrolling down"
      ] }),
      /* @__PURE__ */ l.jsxs("p", { className: "hint", children: [
        "Task details open ",
        z === "tab" ? "in a new browser tab" : z === "modal" ? "in a dialog" : "on this page",
        ". Change this in workspace view settings. No framed view is used."
      ] })
    ] }) }),
    /* @__PURE__ */ l.jsxs("details", { className: "frog-activity", children: [
      /* @__PURE__ */ l.jsx("summary", { children: "Recent activity (last 10)" }),
      /* @__PURE__ */ l.jsxs("table", { className: "frog-activity-log", children: [
        /* @__PURE__ */ l.jsx("thead", { children: /* @__PURE__ */ l.jsxs("tr", { children: [
          /* @__PURE__ */ l.jsx("th", { children: "When" }),
          /* @__PURE__ */ l.jsx("th", { children: "Task" }),
          /* @__PURE__ */ l.jsx("th", { children: "State" })
        ] }) }),
        /* @__PURE__ */ l.jsx("tbody", { children: Ga.map(({ task: p, at: T }) => /* @__PURE__ */ l.jsxs("tr", { children: [
          /* @__PURE__ */ l.jsx("td", { children: /* @__PURE__ */ l.jsx(gz, { at: Math.floor(T / 1e3) }) }),
          /* @__PURE__ */ l.jsx("td", { children: /* @__PURE__ */ l.jsx("button", { type: "button", className: "link", onClick: () => Q(p.id), children: p.title }) }),
          /* @__PURE__ */ l.jsx("td", { children: Go[p.status] ?? p.status })
        ] }, `${p.id}-${T}`)) })
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "frog-filters", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("label", { htmlFor: `${K}-query`, children: "Find a task" }),
        /* @__PURE__ */ l.jsx("input", { id: `${K}-query`, type: "search", value: U, onChange: (p) => ee(p.target.value), placeholder: "Title, ID, tag, assignee" })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("label", { htmlFor: `${K}-repository`, children: "Repository" }),
        /* @__PURE__ */ l.jsxs("select", { id: `${K}-repository`, value: oe, onChange: (p) => fe(p.target.value), children: [
          /* @__PURE__ */ l.jsx("option", { value: "", children: "All repositories" }),
          ea.map((p) => /* @__PURE__ */ l.jsx("option", { value: JSON.stringify(p), children: p ?? "No repository" }, JSON.stringify(p)))
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("label", { htmlFor: `${K}-priority`, children: "Task priority" }),
        /* @__PURE__ */ l.jsxs("select", { id: `${K}-priority`, value: B, onChange: (p) => w(p.target.value), children: [
          /* @__PURE__ */ l.jsx("option", { value: "", children: "All priorities" }),
          ["p0", "p1", "p2", "p3"].map((p) => /* @__PURE__ */ l.jsx("option", { value: p, children: p.toUpperCase() }, p))
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs("label", { className: "frog-completed", children: [
        /* @__PURE__ */ l.jsx("input", { type: "checkbox", checked: q, onChange: (p) => ye(p.target.checked) }),
        " Include done and cancelled"
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("p", { className: "hint", "aria-live": "polite", children: [
      "Showing ",
      Ta.length,
      " of ",
      c.items.length,
      " recorded tasks."
    ] }),
    /* @__PURE__ */ l.jsx(oz, { open: !!$, title: H ? `Task: ${H.title}` : "Task details", onClose: le, mode: D, inlineClassName: "frog-inspector", focusRestoreSelector: $ ? `[data-task="${CSS.escape($)}"]` : void 0, notFound: !!$ && !H, notFoundContent: /* @__PURE__ */ l.jsxs("p", { className: "stale-notice", role: "status", children: [
      "That task is not in this snapshot. ",
      /* @__PURE__ */ l.jsx("button", { type: "button", className: "link", onClick: le, children: "Close" })
    ] }), children: H ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsxs("div", { className: "card-head", children: [
        /* @__PURE__ */ l.jsx("h5", { children: H.title }),
        /* @__PURE__ */ l.jsx("button", { type: "button", onClick: le, children: "Close task" })
      ] }),
      tn
    ] }) : null }),
    Ta.length ? /* @__PURE__ */ l.jsx("div", { className: "frog-lanes", children: mz.filter(([p]) => p !== "cancelled" || q).map(([p, T]) => {
      const N = Ta.filter((R) => vz(R) === p);
      return /* @__PURE__ */ l.jsxs("section", { className: "frog-lane", "aria-labelledby": `${K}-${p}`, children: [
        /* @__PURE__ */ l.jsxs("h5", { id: `${K}-${p}`, children: [
          T,
          " ",
          /* @__PURE__ */ l.jsxs("span", { className: "muted", children: [
            "(",
            N.length,
            ")"
          ] })
        ] }),
        N.map((R) => /* @__PURE__ */ l.jsxs("details", { className: "frog-task", id: `${K}-task-${encodeURIComponent(R.id)}`, children: [
          /* @__PURE__ */ l.jsxs("summary", { children: [
            /* @__PURE__ */ l.jsx("span", { children: R.title }),
            " ",
            /* @__PURE__ */ l.jsx("span", { className: `agenda-priority ${["p0", "p1", "p2", "p3"].includes(R.priority) ? R.priority : "p3"}`, children: R.priority }),
            /* @__PURE__ */ l.jsx("br", {}),
            /* @__PURE__ */ l.jsx("span", { className: "muted", children: Go[R.status] ?? R.status })
          ] }),
          /* @__PURE__ */ l.jsxs("div", { className: "frog-task-head", children: [
            /* @__PURE__ */ l.jsx(Qo, { state: R.status, label: Go[R.status] ?? R.status, source: "Frog snapshot" }),
            /* @__PURE__ */ l.jsx(Qo, { state: R.priority || "p3", category: "priority" }),
            _a(R)
          ] }),
          /* @__PURE__ */ l.jsxs("p", { children: [
            /* @__PURE__ */ l.jsx("code", { children: R.id }),
            /* @__PURE__ */ l.jsx("br", {}),
            se(R.repository)
          ] }),
          /* @__PURE__ */ l.jsxs("p", { className: "hint", children: [
            "Recorded assignee: ",
            R.assignee ?? "unassigned",
            "."
          ] }),
          R.status === "todo" && R.ready && !R.unmetDependencies.length ? /* @__PURE__ */ l.jsx("p", { className: "hint", children: Je ? "Readiness observation is stale." : "Source reports ready to start; recheck in Frog." }) : null,
          R.unmetDependencies.length ? /* @__PURE__ */ l.jsxs("p", { className: "hint", children: [
            "Unmet dependencies: ",
            Be(R.unmetDependencies)
          ] }) : null,
          R.dependencies.length ? /* @__PURE__ */ l.jsxs("p", { className: "hint", children: [
            "Depends on: ",
            Be(R.dependencies)
          ] }) : null,
          R.blocks.length ? /* @__PURE__ */ l.jsxs("p", { className: "hint", children: [
            "Blocks: ",
            Be(R.blocks)
          ] }) : null,
          R.tags.length ? /* @__PURE__ */ l.jsxs("p", { className: "hint", children: [
            "Tags: ",
            R.tags.join(", ")
          ] }) : null,
          R.updatedAt ? /* @__PURE__ */ l.jsxs("p", { className: "hint", children: [
            "Record updated ",
            /* @__PURE__ */ l.jsx(Jn, { at: R.updatedAt }),
            "."
          ] }) : null,
          R.createdAt ? /* @__PURE__ */ l.jsxs("p", { className: "hint", children: [
            "Created ",
            /* @__PURE__ */ l.jsx(Jn, { at: R.createdAt }),
            "."
          ] }) : null,
          R.statusObservedAt ? /* @__PURE__ */ l.jsxs("p", { className: "hint", children: [
            "Status observed ",
            /* @__PURE__ */ l.jsx(Jn, { at: R.statusObservedAt }),
            "."
          ] }) : null,
          /* @__PURE__ */ l.jsxs("details", { className: "time-details", children: [
            /* @__PURE__ */ l.jsx("summary", { children: "Exact source times (UTC)" }),
            /* @__PURE__ */ l.jsxs("p", { className: "hint", children: [
              "Captured: ",
              c.sourceObservedAt ? /* @__PURE__ */ l.jsx(kt, { at: c.sourceObservedAt }) : "unknown"
            ] }),
            /* @__PURE__ */ l.jsxs("p", { className: "hint", children: [
              "Updated: ",
              R.updatedAt ? /* @__PURE__ */ l.jsx(kt, { at: R.updatedAt }) : "unknown"
            ] }),
            /* @__PURE__ */ l.jsxs("p", { className: "hint", children: [
              "Created: ",
              R.createdAt ? /* @__PURE__ */ l.jsx(kt, { at: R.createdAt }) : "unknown"
            ] }),
            /* @__PURE__ */ l.jsxs("p", { className: "hint", children: [
              "Status observed: ",
              R.statusObservedAt ? /* @__PURE__ */ l.jsx(kt, { at: R.statusObservedAt }) : "unknown"
            ] })
          ] }),
          /* @__PURE__ */ l.jsxs("p", { className: "hint", children: [
            "Native record: ",
            /* @__PURE__ */ l.jsx(mp, { command: `frog --json task info ${R.id}`, label: `Frog native record command for ${R.id}`, inline: !0 })
          ] })
        ] }, R.id))
      ] }, p);
    }) }) : /* @__PURE__ */ l.jsx(jc, { tone: "empty", className: "empty-state", children: c.items.length ? "No recorded tasks match these filters." : "This snapshot records no tasks." })
  ] });
}
const zp = /* @__PURE__ */ new Set(["idea", "blocked", "in_progress", "done"]), wt = (c, C = 200) => typeof c == "string" && c.length <= C, kz = (c) => Array.isArray(c) && c.length <= 100 && c.every((C) => wt(C));
function wz(c, C, z = Math.floor(Date.now() / 1e3)) {
  if (!c || c.source !== "rebekah-gateway" || c.read_only !== !0 || typeof c.stale != "boolean" || !["ready", "disabled", "unavailable"].includes(c.status) || !Array.isArray(c.items) || !Array.isArray(c.lanes)) return !1;
  if (c.status !== "ready") return c.stale && c.items.length === 0 && c.lanes.length === 0 && c.source_observed_at === null && c.revision === null;
  const d = C(c.source_observed_at);
  if (d === null || d > z + 300 || !Number.isSafeInteger(c.revision) || c.revision < 0 || c.lanes.length !== 4 || new Set(c.lanes.map((E) => E == null ? void 0 : E.id)).size !== 4 || c.lanes.some((E) => !zp.has(E == null ? void 0 : E.id) || !wt(E == null ? void 0 : E.title, 100)) || c.items.length > 1e3) return !1;
  const M = /* @__PURE__ */ new Set();
  for (const E of c.items) {
    if (!E || !wt(E.id) || !E.id || M.has(E.id) || !wt(E.title, 500) || !wt(E.status) || !wt(E.priority) || !zp.has(E.lane) || typeof E.ready != "boolean") return !1;
    M.add(E.id);
    for (const U of ["repository", "assignee"]) if (E[U] !== null && !wt(E[U])) return !1;
    for (const U of ["unmet_dependencies", "dependencies", "blocks", "tags"]) if (!kz(E[U])) return !1;
    for (const U of ["created_at", "updated_at", "status_observed_at"]) if (E[U] !== null && C(E[U]) === null) return !1;
  }
  return !0;
}
function xz(c) {
  const C = Date.now() - Date.parse(c.source_observed_at);
  return {
    status: c.status,
    readOnly: !0,
    sourceObservedAt: c.source_observed_at,
    revision: c.revision,
    stale: c.stale || c.status !== "ready" || C > 3e4 || C < -5e3,
    // A source that cut its board says so; keep that so no view shows it as whole.
    ...typeof c.truncated == "boolean" && Number.isSafeInteger(c.limit) && c.limit >= 1 && c.limit <= 1e3 ? { truncated: c.truncated, limit: c.limit } : {},
    lanes: c.lanes.map(({ id: z, title: d }) => ({ id: z, title: d })),
    items: c.items.map((z) => ({
      id: z.id,
      title: z.title,
      priority: z.priority,
      status: z.status,
      lane: z.lane,
      repository: z.repository,
      assignee: z.assignee,
      ready: z.ready,
      unmetDependencies: [...z.unmet_dependencies],
      dependencies: [...z.dependencies],
      blocks: [...z.blocks],
      tags: [...z.tags],
      createdAt: z.created_at,
      updatedAt: z.updated_at,
      statusObservedAt: z.status_observed_at
    }))
  };
}
const Lz = "frog-board-standalone.v1", Sz = (c) => {
  if (typeof c != "string") return null;
  const C = Date.parse(c);
  return Number.isFinite(C) ? Math.floor(C / 1e3) : null;
}, Cp = (c) => c.replace(/:root\b/g, ":host"), Tp = {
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
function qz(c, C) {
  const z = c.shadowRoot ?? c.attachShadow({ mode: "open" });
  z.replaceChildren();
  const d = document.createElement("style");
  d.textContent = Cp(XS) + `
` + Cp(JS) + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif}`;
  const M = document.createElement("div");
  M.className = "frog-board-standalone", z.append(d, M);
  const E = ZS.createRoot(M);
  let U = 0, ee, oe = null;
  const fe = () => E.render(
    /* @__PURE__ */ l.jsx(ve.StrictMode, { children: oe ? /* @__PURE__ */ l.jsx(bz, { data: oe, inspection: "inline", deepLink: !1 }) : /* @__PURE__ */ l.jsx("p", { className: "status", children: "Loading Frog tasks…" }) })
  );
  async function B() {
    var Oe, je;
    const q = ++U;
    let ye;
    try {
      const $ = await C.load();
      if (q !== U) return;
      wz($, Sz) ? ye = { schema: "rebekah.frog-kanban.v1", observedAt: (/* @__PURE__ */ new Date()).toISOString(), ...xz($) } : ((Oe = C.onError) == null || Oe.call(C, "The Frog source returned a payload this board does not accept."), ye = Tp);
    } catch ($) {
      if (q !== U) return;
      (je = C.onError) == null || je.call(C, $ instanceof Error ? $.message : "Frog tasks could not be loaded."), ye = Tp;
    }
    oe = ye, fe();
  }
  fe(), B();
  const w = C.intervalMs ?? 8e3;
  return w > 0 && (ee = setInterval(() => void B(), w)), {
    refresh: B,
    unmount() {
      U += 1, ee && clearInterval(ee), E.unmount(), z.replaceChildren();
    }
  };
}
const Mp = "مساحة العمل", Op = "الحساب", Bp = "العنوان", _p = "الوكلاء", Up = "الأجهزة", Lp = "متصل", qp = "مؤكد", Hp = "إلغاء", Yp = "الرئيسية", Qp = "المثيلات", Gp = "عمليات التسليم", Kp = "القضايا", Vp = "السجل", Pp = "Pieces", $p = "الإعدادات", Zp = "الموظفون", Xp = "الإشعارات", Jp = "مفعّل", Ip = "جارٍ التحقق", Fp = "لا يوجد", Wp = "أُضيف", eg = "البصمة", ag = "اللغة", ng = "نشط", tg = "منتهي الصلاحية", ig = "ملغى", sg = "يصل إلى", og = "تنتهي الصلاحية", rg = "الصلاحيات", lg = "المدة", cg = "اقترن", ug = "ملغى", dg = "تنتهي صلاحيته", fg = "منتهي الصلاحية", hg = "إلغاء الوصول", pg = "غير معروف", gg = "تنزيل", mg = "نسخ", vg = "تم", yg = "أُنشئت", bg = "إزالة", kg = "البريد الإلكتروني", wg = "إيقاف", xg = "تلميحات", Sg = "مسرد المصطلحات", zg = "النظام", Cg = "فاتح", Tg = "داكن", Rg = "تجاهل", Ag = "تعديل", Eg = "استيراد", Dg = "لون مميّز", Ng = "الخلفية", jg = "السطح", Mg = "النص", Og = "الحدّ", Bg = "خافت", _g = "الاسم", Ug = "الأساس", Lg = "النسيج", qg = "الشدّة", Hg = "معاينة", Yg = "حرف", zz = {
  Workspace: Mp,
  Account: Op,
  "Keys & access": "المفاتيح والوصول",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "كل ما يمكنه التصرف باسمك في مكان واحد. تظهر الرموز والرموز المميزة مرة واحدة عند إصدارها، ولا تُحفظ إلا كبصمات تجزئة. التغييرات التي تتم في Dash مسجلة في سجل نشاطك.",
  "On this page": "في هذه الصفحة",
  "Sign-in": "تسجيل الدخول",
  "Recovery codes": "رموز الاسترداد",
  Address: Bp,
  Agents: _p,
  Devices: Up,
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
  connected: Lp,
  "not connected": "غير متصل",
  "Manage connection": "إدارة الاتصال",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "أنت لا تملك أي مثيل ولا تديره. المالكون والمشرفون هم من يديرون اتصاله.",
  "Check your new address for a confirmation link.": "ابحث عن رابط التأكيد في عنوانك الجديد.",
  "Sign-in address": "عنوان تسجيل الدخول",
  "Sign-in e-mail address": "البريد الإلكتروني لتسجيل الدخول",
  Confirmed: qp,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "يتم تسجيل الدخول إلى حسابك في ragbaz.cc، الذي يستخدمه Dash وPieces، بروابط تُرسل إلى هذا العنوان. يصبح العنوان الجديد ساريًا بعد تأكيده برابط، ويُخطر العنوان القديم بذلك.",
  "New address": "العنوان الجديد",
  "Send confirmation link": "إرسال رابط التأكيد",
  Cancel: Hp,
  "Change address": "تغيير العنوان",
  Home: Yp,
  Instances: Qp,
  "Fleet CI & artifacts": "CI والمخرجات",
  Handoffs: Gp,
  Cases: Kp,
  History: Vp,
  Pieces: Pp,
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
  Settings: $p,
  Staff: Zp,
  "Sign out": "تسجيل الخروج",
  "Notifications enabled for this account on this browser.": "تم تفعيل الإشعارات لهذا الحساب في هذا المتصفح.",
  "Notifications disabled on this browser.": "تم إيقاف الإشعارات في هذا المتصفح.",
  Notifications: Xp,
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
  enabled: Jp,
  "provider unavailable": "المزوّد غير متاح",
  "Remove subscription": "إزالة الاشتراك",
  "This browser": "هذا المتصفح",
  "Key created. Pin its public key in your Rebekah instance (below).": "تم إنشاء المفتاح. ثبّت مفتاحه العام في مثيل Rebekah لديك (أدناه).",
  "This browser cannot make X25519 keys.": "لا يمكن لهذا المتصفح إنشاء مفاتيح X25519.",
  "Session history keys": "مفاتيح سجل الجلسات",
  Checking: Ip,
  "{n} active": "النشطة: {n}",
  None: Fp,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "يمكن لمثيل Rebekah أن يرسل إليك سجل جلساته مختومًا لأحد هذه المفاتيح. لا يستطيع فتحه إلا متصفح يملك المفتاح الخاص؛ يحفظ Dash النص المشفر ولا يمكنه قراءته.",
  added: Wp,
  "private key in this browser": "المفتاح الخاص في هذا المتصفح",
  "private key in another browser": "المفتاح الخاص في متصفح آخر",
  Fingerprint: eg,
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
  Language: ag,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "لا توجد في Dash نصوص بلغة {language} بعد، لذلك تُعرض بلغة {shown}.",
  "* No texts yet: another language is shown.": "* لا توجد نصوص بعد: تُعرض لغة أخرى.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "هذه النصوص مترجمة آليًا ولم تُراجع. إذا كان شيء ما غير واضح، فالنص الإنجليزي أو السويدي هو المعتمد.",
  "Checking…": "جارٍ التحقق…",
  "Expires soon": "تنتهي الصلاحية قريبًا",
  Active: ng,
  "Not created": "لم يُنشأ",
  Expired: tg,
  Revoked: ig,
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
  Reaches: sg,
  "your instances, Frog snapshots and permitted audit logs": "مثيلاتك ولقطات Frog وسجلات التدقيق المسموح بها",
  ", your private artifacts": "، ومخرجاتك الخاصة",
  ", your RBQ repository": "، ومستودع RBQ الخاص بك",
  "your personal handoffs, with the same token. Not a second credential.": "عمليات التسليم الشخصية، بالرمز المميز نفسه. ليست بيانات اعتماد ثانية.",
  Expires: og,
  "Copy this now. It is shown only once.": "انسخ هذا الآن. يظهر مرة واحدة فقط.",
  "Put it in your MCP client’s configuration:": "ضعه في إعدادات عميل MCP:",
  Scopes: rg,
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
  For: lg,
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
  paired: cg,
  revoked: ug,
  expires: dg,
  expired: fg,
  "Revoke {device}": "إلغاء {device}",
  Revoke: hg,
  "Hide {n} revoked or expired": "إخفاء الملغاة أو المنتهية ({n})",
  "Show {n} revoked or expired": "إظهار الملغاة أو المنتهية ({n})",
  Unknown: pg,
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
  Download: gg,
  Copy: mg,
  "I have saved the codes": "لقد حفظت الرموز",
  Done: vg,
  Made: yg,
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
  Remove: bg,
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
  Email: kg,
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
  Off: wg,
  Tooltips: xg,
  "Rich (tooltips and descriptions)": "غني (تلميحات وأوصاف)",
  "How much the workspace explains its own terms, in this browser. Rich adds hover definitions and short descriptions; Tooltips keeps only the hover definitions; Off shows neither.": "مقدار ما تشرحه مساحة العمل من مصطلحاتها الخاصة، في هذا المتصفح. «غني» يضيف تعريفات عند التحويم وأوصافًا قصيرة؛ «تلميحات» يُبقي تعريفات التحويم فقط؛ «إيقاف» لا يُظهر أيًا منها.",
  Glossary: Sg,
  System: zg,
  Light: Cg,
  Dark: Tg,
  "Check the skin — a name and valid colours are needed.": "تحقق من المظهر — يلزم اسم وألوان صالحة.",
  "That is not a valid skin.": "هذا ليس مظهرًا صالحًا.",
  "Share link copied.": "تم نسخ رابط المشاركة.",
  "Your skins": "مظاهرك",
  "Background texture": "نسيج الخلفية",
  "A shared skin": "مظهر مُشارَك",
  "is in this link.": "موجود في هذا الرابط.",
  "Add it": "أضِفه",
  Dismiss: Rg,
  "No custom skins yet. Build one, or import a shared skin.": "لا توجد مظاهر مخصصة بعد. أنشئ واحدًا أو استورد مظهرًا مُشارَكًا.",
  Edit: Ag,
  "Share link": "رابط المشاركة",
  "New skin": "مظهر جديد",
  "Import file…": "استيراد ملف…",
  "Or paste a share link": "أو الصِق رابط مشاركة",
  Import: Eg,
  Accent: Dg,
  Background: Ng,
  Surface: jg,
  Text: Mg,
  Border: Og,
  Muted: Bg,
  "Skin editor": "محرّر المظاهر",
  Name: _g,
  Base: Ug,
  Texture: Lg,
  Intensity: qg,
  Preview: Hg,
  "Save skin": "حفظ المظهر",
  "Encoded into the share link and file; nothing is uploaded.": "يُشفَّر في رابط المشاركة والملف؛ لا يُرفع أي شيء.",
  chars: Yg,
  'This browser allows notifications, but its push service refused to subscribe. In Brave, turn on "Use Google services for push messaging" under Settings → Privacy and security, then try again.': "يسمح هذا المتصفح بالإشعارات، لكن خدمة الدفع الخاصة به رفضت الاشتراك. في Brave، فعّل «استخدام خدمات Google لرسائل الدفع» ضمن الإعدادات ← الخصوصية والأمان، ثم أعد المحاولة.",
  "On: this browser gets notifications for this account.": "مفعّل: يتلقى هذا المتصفح إشعارات هذا الحساب.",
  "Allowed, but not connected to this account yet.": "مسموح، لكنه غير مرتبط بهذا الحساب بعد.",
  "Off in this browser.": "متوقف في هذا المتصفح.",
  "Blocked in this browser. Allow notifications for this site in the browser's site settings, then reload.": "محظور في هذا المتصفح. اسمح بالإشعارات لهذا الموقع من إعدادات الموقع في المتصفح، ثم أعد التحميل.",
  "Preferred presentation": "العرض المفضل"
}, Cz = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Accent: Dg,
  Account: Op,
  Active: ng,
  Address: Bp,
  Agents: _p,
  Background: Ng,
  Base: Ug,
  Border: Og,
  Cancel: Hp,
  Cases: Kp,
  Checking: Ip,
  Confirmed: qp,
  Copy: mg,
  Dark: Tg,
  Devices: Up,
  Dismiss: Rg,
  Done: vg,
  Download: gg,
  Edit: Ag,
  Email: kg,
  Expired: tg,
  Expires: og,
  Fingerprint: eg,
  For: lg,
  Glossary: Sg,
  Handoffs: Gp,
  History: Vp,
  Home: Yp,
  Import: Eg,
  Instances: Qp,
  Intensity: qg,
  Language: ag,
  Light: Cg,
  Made: yg,
  Muted: Bg,
  Name: _g,
  None: Fp,
  Notifications: Xp,
  Off: wg,
  Pieces: Pp,
  Preview: Hg,
  Reaches: sg,
  Remove: bg,
  Revoke: hg,
  Revoked: ig,
  Scopes: rg,
  Settings: $p,
  Staff: Zp,
  Surface: jg,
  System: zg,
  Text: Mg,
  Texture: Lg,
  Tooltips: xg,
  Unknown: pg,
  Workspace: Mp,
  added: Wp,
  chars: Yg,
  connected: Lp,
  default: zz,
  enabled: Jp,
  expired: fg,
  expires: dg,
  paired: cg,
  revoked: ug
}, Symbol.toStringTag, { value: "Module" })), Qg = "Arbeitsbereich", Gg = "Konto", Kg = "Adresse", Vg = "Agenten", Pg = "Geräte", $g = "verbunden", Zg = "Bestätigt", Xg = "Abbrechen", Jg = "Startseite", Ig = "Instanzen", Fg = "Übergaben", Wg = "Fälle", em = "Verlauf", am = "Pieces", nm = "Einstellungen", tm = "Personal", im = "Benachrichtigungen", sm = "aktiviert", om = "Wird geprüft", rm = "Keine", lm = "hinzugefügt", cm = "Fingerabdruck", um = "Sprache", dm = "Aktiv", fm = "Abgelaufen", hm = "Widerrufen", pm = "Zugriff auf", gm = "Läuft ab", mm = "Berechtigungen", vm = "Für", ym = "gekoppelt", bm = "widerrufen", km = "läuft ab", wm = "abgelaufen", xm = "Widerrufen", Sm = "Unbekannt", zm = "Herunterladen", Cm = "Kopieren", Tm = "Fertig", Rm = "Erstellt", Am = "Entfernen", Em = "E-Mail", Dm = "Aus", Nm = "Tooltips", jm = "Glossar", Mm = "System", Om = "Hell", Bm = "Dunkel", _m = "Verwerfen", Um = "Bearbeiten", Lm = "Importieren", qm = "Akzent", Hm = "Hintergrund", Ym = "Oberfläche", Qm = "Text", Gm = "Rahmen", Km = "Gedämpft", Vm = "Name", Pm = "Basis", $m = "Muster", Zm = "Stärke", Xm = "Vorschau", Jm = "Zeichen", Tz = {
  Workspace: Qg,
  Account: Gg,
  "Keys & access": "Schlüssel und Zugriff",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "Alles, was in deinem Namen handeln kann, an einem Ort. Codes und Tokens werden beim Ausstellen einmal angezeigt und nur als Hash gespeichert. Änderungen in Dash stehen in deinem Aktivitätsprotokoll.",
  "On this page": "Auf dieser Seite",
  "Sign-in": "Anmeldung",
  "Recovery codes": "Wiederherstellungscodes",
  Address: Kg,
  Agents: Vg,
  Devices: Pg,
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
  connected: $g,
  "not connected": "nicht verbunden",
  "Manage connection": "Verbindung verwalten",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "Du besitzt oder verwaltest keine Instanz. Besitzer und Administratoren verwalten ihre Verbindung.",
  "Check your new address for a confirmation link.": "In deiner neuen Adresse findest du einen Bestätigungslink.",
  "Sign-in address": "Anmeldeadresse",
  "Sign-in e-mail address": "E-Mail-Adresse für die Anmeldung",
  Confirmed: Zg,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "Bei deinem ragbaz.cc-Konto, das Dash und Pieces verwenden, meldest du dich über Links an diese Adresse an. Eine neue Adresse gilt, sobald sie per Link bestätigt ist, und die alte wird benachrichtigt.",
  "New address": "Neue Adresse",
  "Send confirmation link": "Bestätigungslink senden",
  Cancel: Xg,
  "Change address": "Adresse ändern",
  Home: Jg,
  Instances: Ig,
  "Fleet CI & artifacts": "CI und Artefakte",
  Handoffs: Fg,
  Cases: Wg,
  History: em,
  Pieces: am,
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
  Settings: nm,
  Staff: tm,
  "Sign out": "Abmelden",
  "Notifications enabled for this account on this browser.": "Benachrichtigungen für dieses Konto sind in diesem Browser aktiviert.",
  "Notifications disabled on this browser.": "Benachrichtigungen sind in diesem Browser deaktiviert.",
  Notifications: im,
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
  enabled: sm,
  "provider unavailable": "Anbieter nicht verfügbar",
  "Remove subscription": "Abonnement entfernen",
  "This browser": "Dieser Browser",
  "Key created. Pin its public key in your Rebekah instance (below).": "Schlüssel erstellt. Hinterlege seinen öffentlichen Schlüssel in deiner Rebekah-Instanz (siehe unten).",
  "This browser cannot make X25519 keys.": "Dieser Browser kann keine X25519-Schlüssel erstellen.",
  "Session history keys": "Schlüssel für den Sitzungsverlauf",
  Checking: om,
  "{n} active": "Aktiv: {n}",
  None: rm,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Eine Rebekah-Instanz kann dir ihren Sitzungsverlauf senden, versiegelt für einen dieser Schlüssel. Nur ein Browser mit dem privaten Schlüssel kann ihn öffnen. Dash speichert den verschlüsselten Text und kann ihn nicht lesen.",
  added: lm,
  "private key in this browser": "privater Schlüssel in diesem Browser",
  "private key in another browser": "privater Schlüssel in einem anderen Browser",
  Fingerprint: cm,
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
  Language: um,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "Dash hat noch keine Texte auf {language}, deshalb werden sie auf {shown} angezeigt.",
  "* No texts yet: another language is shown.": "* Noch keine Texte: Es wird eine andere Sprache angezeigt.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "Diese Texte sind maschinell übersetzt und nicht geprüft. Wenn etwas unklar ist, gilt der englische oder schwedische Text.",
  "Checking…": "Wird geprüft…",
  "Expires soon": "Läuft bald ab",
  Active: dm,
  "Not created": "Nicht erstellt",
  Expired: fm,
  Revoked: hm,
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
  Reaches: pm,
  "your instances, Frog snapshots and permitted audit logs": "deine Instanzen, Frog-Momentaufnahmen und erlaubte Prüfprotokolle",
  ", your private artifacts": ", deine privaten Artefakte",
  ", your RBQ repository": ", dein RBQ-Repository",
  "your personal handoffs, with the same token. Not a second credential.": "deine persönlichen Übergaben, mit demselben Token. Keine zweiten Zugangsdaten.",
  Expires: gm,
  "Copy this now. It is shown only once.": "Kopiere das jetzt. Es wird nur einmal angezeigt.",
  "Put it in your MCP client’s configuration:": "Trage es in die Konfiguration deines MCP-Clients ein:",
  Scopes: mm,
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
  For: vm,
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
  paired: ym,
  revoked: bm,
  expires: km,
  expired: wm,
  "Revoke {device}": "{device} widerrufen",
  Revoke: xm,
  "Hide {n} revoked or expired": "Widerrufene oder abgelaufene ausblenden ({n})",
  "Show {n} revoked or expired": "Widerrufene oder abgelaufene anzeigen ({n})",
  Unknown: Sm,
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
  Download: zm,
  Copy: Cm,
  "I have saved the codes": "Ich habe die Codes gespeichert",
  Done: Tm,
  Made: Rm,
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
  Remove: Am,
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
  Email: Em,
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
  Off: Dm,
  Tooltips: Nm,
  "Rich (tooltips and descriptions)": "Ausführlich (Tooltips und Beschreibungen)",
  "How much the workspace explains its own terms, in this browser. Rich adds hover definitions and short descriptions; Tooltips keeps only the hover definitions; Off shows neither.": "Wie viel der Arbeitsbereich seine eigenen Begriffe erklärt, in diesem Browser. Ausführlich ergänzt Definitionen beim Überfahren und kurze Beschreibungen; Tooltips behält nur die Definitionen beim Überfahren; Aus zeigt keines von beiden.",
  Glossary: jm,
  System: Mm,
  Light: Om,
  Dark: Bm,
  "Check the skin — a name and valid colours are needed.": "Prüfe das Skin — Name und gültige Farben sind nötig.",
  "That is not a valid skin.": "Das ist kein gültiges Skin.",
  "Share link copied.": "Freigabelink kopiert.",
  "Your skins": "Deine Skins",
  "Background texture": "Hintergrundmuster",
  "A shared skin": "Ein geteiltes Skin",
  "is in this link.": "ist in diesem Link.",
  "Add it": "Hinzufügen",
  Dismiss: _m,
  "No custom skins yet. Build one, or import a shared skin.": "Noch keine eigenen Skins. Erstelle eines oder importiere ein geteiltes Skin.",
  Edit: Um,
  "Share link": "Freigabelink",
  "New skin": "Neues Skin",
  "Import file…": "Datei importieren…",
  "Or paste a share link": "Oder Freigabelink einfügen",
  Import: Lm,
  Accent: qm,
  Background: Hm,
  Surface: Ym,
  Text: Qm,
  Border: Gm,
  Muted: Km,
  "Skin editor": "Skin-Editor",
  Name: Vm,
  Base: Pm,
  Texture: $m,
  Intensity: Zm,
  Preview: Xm,
  "Save skin": "Skin speichern",
  "Encoded into the share link and file; nothing is uploaded.": "In den Freigabelink und die Datei kodiert; nichts wird hochgeladen.",
  chars: Jm,
  'This browser allows notifications, but its push service refused to subscribe. In Brave, turn on "Use Google services for push messaging" under Settings → Privacy and security, then try again.': "Dieser Browser erlaubt Benachrichtigungen, aber sein Push-Dienst hat das Abonnement abgelehnt. Aktiviere in Brave unter Einstellungen → Datenschutz und Sicherheit „Google-Dienste für Push-Nachrichten verwenden“ und versuche es erneut.",
  "On: this browser gets notifications for this account.": "An: Dieser Browser erhält Benachrichtigungen für dieses Konto.",
  "Allowed, but not connected to this account yet.": "Erlaubt, aber noch nicht mit diesem Konto verbunden.",
  "Off in this browser.": "In diesem Browser aus.",
  "Blocked in this browser. Allow notifications for this site in the browser's site settings, then reload.": "In diesem Browser blockiert. Erlaube Benachrichtigungen für diese Website in den Website-Einstellungen des Browsers und lade die Seite neu.",
  "Preferred presentation": "Bevorzugte Darstellung"
}, Rz = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Accent: qm,
  Account: Gg,
  Active: dm,
  Address: Kg,
  Agents: Vg,
  Background: Hm,
  Base: Pm,
  Border: Gm,
  Cancel: Xg,
  Cases: Wg,
  Checking: om,
  Confirmed: Zg,
  Copy: Cm,
  Dark: Bm,
  Devices: Pg,
  Dismiss: _m,
  Done: Tm,
  Download: zm,
  Edit: Um,
  Email: Em,
  Expired: fm,
  Expires: gm,
  Fingerprint: cm,
  For: vm,
  Glossary: jm,
  Handoffs: Fg,
  History: em,
  Home: Jg,
  Import: Lm,
  Instances: Ig,
  Intensity: Zm,
  Language: um,
  Light: Om,
  Made: Rm,
  Muted: Km,
  Name: Vm,
  None: rm,
  Notifications: im,
  Off: Dm,
  Pieces: am,
  Preview: Xm,
  Reaches: pm,
  Remove: Am,
  Revoke: xm,
  Revoked: hm,
  Scopes: mm,
  Settings: nm,
  Staff: tm,
  Surface: Ym,
  System: Mm,
  Text: Qm,
  Texture: $m,
  Tooltips: Nm,
  Unknown: Sm,
  Workspace: Qg,
  added: lm,
  chars: Jm,
  connected: $g,
  default: Tz,
  enabled: sm,
  expired: wm,
  expires: km,
  paired: ym,
  revoked: bm
}, Symbol.toStringTag, { value: "Module" })), Im = "Espacio de trabajo", Fm = "Cuenta", Wm = "Dirección", ev = "Agentes", av = "Dispositivos", nv = "conectada", tv = "Confirmada", iv = "Cancelar", sv = "Inicio", ov = "Instancias", rv = "Traspasos", lv = "Casos", cv = "Historial", uv = "Pieces", dv = "Ajustes", fv = "Personal", hv = "Notificaciones", pv = "activado", gv = "Comprobando", mv = "Ninguna", vv = "añadida", yv = "Huella digital", bv = "Idioma", kv = "Activa", wv = "Caducada", xv = "Revocada", Sv = "Alcanza", zv = "Caduca", Cv = "Permisos", Tv = "Durante", Rv = "vinculado", Av = "revocado", Ev = "caduca", Dv = "caducado", Nv = "Revocar", jv = "Desconocido", Mv = "Descargar", Ov = "Copiar", Bv = "Listo", _v = "Creados", Uv = "Eliminar", Lv = "Correo electrónico", qv = "Desactivado", Hv = "Información sobre herramientas", Yv = "Glosario", Qv = "Sistema", Gv = "Claro", Kv = "Oscuro", Vv = "Descartar", Pv = "Editar", $v = "Importar", Zv = "Acento", Xv = "Fondo", Jv = "Superficie", Iv = "Texto", Fv = "Borde", Wv = "Atenuado", ey = "Nombre", ay = "Base", ny = "Textura", ty = "Intensidad", iy = "Vista previa", sy = "caracteres", Az = {
  Workspace: Im,
  Account: Fm,
  "Keys & access": "Claves y acceso",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "Todo lo que puede actuar en tu nombre, en un solo lugar. Los códigos y tokens se muestran una vez al emitirse y se guardan solo como hash. Los cambios hechos en Dash aparecen en tu registro de actividad.",
  "On this page": "En esta página",
  "Sign-in": "Inicio de sesión",
  "Recovery codes": "Códigos de recuperación",
  Address: Wm,
  Agents: ev,
  Devices: av,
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
  connected: nv,
  "not connected": "sin conectar",
  "Manage connection": "Gestionar la conexión",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "No eres propietario ni administrador de ninguna instancia. Los propietarios y administradores gestionan su conexión.",
  "Check your new address for a confirmation link.": "Busca un enlace de confirmación en tu nueva dirección.",
  "Sign-in address": "Dirección de inicio de sesión",
  "Sign-in e-mail address": "Correo electrónico para iniciar sesión",
  Confirmed: tv,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "En tu cuenta de ragbaz.cc, que usan Dash y Pieces, se inicia sesión con enlaces enviados a esta dirección. Una dirección nueva se aplica cuando se confirma con un enlace, y se avisa a la antigua.",
  "New address": "Dirección nueva",
  "Send confirmation link": "Enviar enlace de confirmación",
  Cancel: iv,
  "Change address": "Cambiar la dirección",
  Home: sv,
  Instances: ov,
  "Fleet CI & artifacts": "CI y artefactos",
  Handoffs: rv,
  Cases: lv,
  History: cv,
  Pieces: uv,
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
  Settings: dv,
  Staff: fv,
  "Sign out": "Cerrar sesión",
  "Notifications enabled for this account on this browser.": "Notificaciones activadas para esta cuenta en este navegador.",
  "Notifications disabled on this browser.": "Notificaciones desactivadas en este navegador.",
  Notifications: hv,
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
  enabled: pv,
  "provider unavailable": "proveedor no disponible",
  "Remove subscription": "Eliminar suscripción",
  "This browser": "Este navegador",
  "Key created. Pin its public key in your Rebekah instance (below).": "Clave creada. Fija su clave pública en tu instancia de Rebekah (abajo).",
  "This browser cannot make X25519 keys.": "Este navegador no puede crear claves X25519.",
  "Session history keys": "Claves del historial de sesiones",
  Checking: gv,
  "{n} active": "Activas: {n}",
  None: mv,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Una instancia de Rebekah puede enviarte su historial de sesiones sellado para una de estas claves. Solo puede abrirlo un navegador que tenga la clave privada; Dash guarda el texto cifrado y no puede leerlo.",
  added: vv,
  "private key in this browser": "clave privada en este navegador",
  "private key in another browser": "clave privada en otro navegador",
  Fingerprint: yv,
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
  Language: bv,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "Dash aún no tiene textos en {language}, así que se muestran en {shown}.",
  "* No texts yet: another language is shown.": "* Aún sin textos: se muestra otro idioma.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "Estos textos se han traducido automáticamente y no se han revisado. Si algo no está claro, vale el texto en inglés o en sueco.",
  "Checking…": "Comprobando…",
  "Expires soon": "Caduca pronto",
  Active: kv,
  "Not created": "No creada",
  Expired: wv,
  Revoked: xv,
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
  Reaches: Sv,
  "your instances, Frog snapshots and permitted audit logs": "tus instancias, las instantáneas de Frog y los registros de auditoría permitidos",
  ", your private artifacts": ", tus artefactos privados",
  ", your RBQ repository": ", tu repositorio RBQ",
  "your personal handoffs, with the same token. Not a second credential.": "tus traspasos personales, con el mismo token. No es una segunda credencial.",
  Expires: zv,
  "Copy this now. It is shown only once.": "Cópialo ahora. Solo se muestra una vez.",
  "Put it in your MCP client’s configuration:": "Ponlo en la configuración de tu cliente MCP:",
  Scopes: Cv,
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
  For: Tv,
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
  paired: Rv,
  revoked: Av,
  expires: Ev,
  expired: Dv,
  "Revoke {device}": "Revocar {device}",
  Revoke: Nv,
  "Hide {n} revoked or expired": "Ocultar revocados o caducados ({n})",
  "Show {n} revoked or expired": "Mostrar revocados o caducados ({n})",
  Unknown: jv,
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
  Download: Mv,
  Copy: Ov,
  "I have saved the codes": "He guardado los códigos",
  Done: Bv,
  Made: _v,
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
  Remove: Uv,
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
  Email: Lv,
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
  Off: qv,
  Tooltips: Hv,
  "Rich (tooltips and descriptions)": "Completo (información sobre herramientas y descripciones)",
  "How much the workspace explains its own terms, in this browser. Rich adds hover definitions and short descriptions; Tooltips keeps only the hover definitions; Off shows neither.": "Cuánto explica el espacio de trabajo sus propios términos, en este navegador. Completo añade definiciones al pasar el cursor y descripciones breves; Información sobre herramientas conserva solo las definiciones al pasar el cursor; Desactivado no muestra ninguna.",
  Glossary: Yv,
  System: Qv,
  Light: Gv,
  Dark: Kv,
  "Check the skin — a name and valid colours are needed.": "Revisa el skin: se necesitan un nombre y colores válidos.",
  "That is not a valid skin.": "Eso no es un skin válido.",
  "Share link copied.": "Enlace para compartir copiado.",
  "Your skins": "Tus skins",
  "Background texture": "Textura de fondo",
  "A shared skin": "Un skin compartido",
  "is in this link.": "está en este enlace.",
  "Add it": "Añadirlo",
  Dismiss: Vv,
  "No custom skins yet. Build one, or import a shared skin.": "Aún no hay skins propios. Crea uno o importa un skin compartido.",
  Edit: Pv,
  "Share link": "Enlace para compartir",
  "New skin": "Nuevo skin",
  "Import file…": "Importar archivo…",
  "Or paste a share link": "O pega un enlace para compartir",
  Import: $v,
  Accent: Zv,
  Background: Xv,
  Surface: Jv,
  Text: Iv,
  Border: Fv,
  Muted: Wv,
  "Skin editor": "Editor de skin",
  Name: ey,
  Base: ay,
  Texture: ny,
  Intensity: ty,
  Preview: iy,
  "Save skin": "Guardar skin",
  "Encoded into the share link and file; nothing is uploaded.": "Se codifica en el enlace y el archivo; no se sube nada.",
  chars: sy,
  'This browser allows notifications, but its push service refused to subscribe. In Brave, turn on "Use Google services for push messaging" under Settings → Privacy and security, then try again.': "Este navegador permite notificaciones, pero su servicio push rechazó la suscripción. En Brave, activa «Usar los servicios de Google para mensajes push» en Configuración → Privacidad y seguridad e inténtalo de nuevo.",
  "On: this browser gets notifications for this account.": "Activado: este navegador recibe notificaciones de esta cuenta.",
  "Allowed, but not connected to this account yet.": "Permitido, pero aún no conectado a esta cuenta.",
  "Off in this browser.": "Desactivado en este navegador.",
  "Blocked in this browser. Allow notifications for this site in the browser's site settings, then reload.": "Bloqueado en este navegador. Permite las notificaciones para este sitio en la configuración del sitio del navegador y vuelve a cargar.",
  "Preferred presentation": "Presentación preferida"
}, Ez = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Accent: Zv,
  Account: Fm,
  Active: kv,
  Address: Wm,
  Agents: ev,
  Background: Xv,
  Base: ay,
  Border: Fv,
  Cancel: iv,
  Cases: lv,
  Checking: gv,
  Confirmed: tv,
  Copy: Ov,
  Dark: Kv,
  Devices: av,
  Dismiss: Vv,
  Done: Bv,
  Download: Mv,
  Edit: Pv,
  Email: Lv,
  Expired: wv,
  Expires: zv,
  Fingerprint: yv,
  For: Tv,
  Glossary: Yv,
  Handoffs: rv,
  History: cv,
  Home: sv,
  Import: $v,
  Instances: ov,
  Intensity: ty,
  Language: bv,
  Light: Gv,
  Made: _v,
  Muted: Wv,
  Name: ey,
  None: mv,
  Notifications: hv,
  Off: qv,
  Pieces: uv,
  Preview: iy,
  Reaches: Sv,
  Remove: Uv,
  Revoke: Nv,
  Revoked: xv,
  Scopes: Cv,
  Settings: dv,
  Staff: fv,
  Surface: Jv,
  System: Qv,
  Text: Iv,
  Texture: ny,
  Tooltips: Hv,
  Unknown: jv,
  Workspace: Im,
  added: vv,
  chars: sy,
  connected: nv,
  default: Az,
  enabled: pv,
  expired: Dv,
  expires: Ev,
  paired: Rv,
  revoked: Av
}, Symbol.toStringTag, { value: "Module" })), oy = "Työtila", ry = "Tili", ly = "Osoite", cy = "Agentit", uy = "Laitteet", dy = "yhdistetty", fy = "Vahvistettu", hy = "Peruuta", py = "Etusivu", gy = "Instanssit", my = "Luovutukset", vy = "Asiat", yy = "Historia", by = "Pieces", ky = "Asetukset", wy = "Henkilökunta", xy = "Ilmoitukset", Sy = "käytössä", zy = "Tarkistetaan", Cy = "Ei yhtään", Ty = "lisätty", Ry = "Sormenjälki", Ay = "Kieli", Ey = "Aktiivinen", Dy = "Vanhentunut", Ny = "Peruttu", jy = "Pääsy", My = "Vanhenee", Oy = "Käyttöalueet", By = "Voimassa", _y = "yhdistetty", Uy = "peruttu", Ly = "vanhenee", qy = "vanhentunut", Hy = "Peru", Yy = "Tuntematon", Qy = "Lataa", Gy = "Kopioi", Ky = "Valmis", Vy = "Luotu", Py = "Poista", $y = "Sähköposti", Zy = "Pois", Xy = "Työkaluvihjeet", Jy = "Sanasto", Iy = "Järjestelmä", Fy = "Vaalea", Wy = "Tumma", eb = "Hylkää", ab = "Muokkaa", nb = "Tuo", tb = "Korostus", ib = "Tausta", sb = "Pinta", ob = "Teksti", rb = "Reuna", lb = "Vaimennettu", cb = "Nimi", ub = "Perusta", db = "Kuvio", fb = "Voimakkuus", hb = "Esikatselu", pb = "merkkiä", Dz = {
  Workspace: oy,
  Account: ry,
  "Keys & access": "Avaimet ja käyttöoikeudet",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "Kaikki, mikä voi toimia sinun nimissäsi, yhdessä paikassa. Koodit ja tunnisteet näytetään kerran luotaessa ja tallennetaan vain tiivisteinä. Dashissa tehdyt muutokset näkyvät toimintalokissasi.",
  "On this page": "Tällä sivulla",
  "Sign-in": "Kirjautuminen",
  "Recovery codes": "Palautuskoodit",
  Address: ly,
  Agents: cy,
  Devices: uy,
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
  connected: dy,
  "not connected": "ei yhdistetty",
  "Manage connection": "Hallitse yhteyttä",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "Et omista etkä ylläpidä yhtään instanssia. Omistajat ja ylläpitäjät hallitsevat yhteyttä.",
  "Check your new address for a confirmation link.": "Etsi vahvistuslinkki uudesta osoitteestasi.",
  "Sign-in address": "Kirjautumisosoite",
  "Sign-in e-mail address": "Sähköpostiosoite kirjautumista varten",
  Confirmed: fy,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "Dashin ja Piecesin käyttämälle ragbaz.cc-tilillesi kirjaudutaan tähän osoitteeseen lähetettävillä linkeillä. Uusi osoite tulee voimaan, kun se on vahvistettu linkillä, ja vanhaan osoitteeseen ilmoitetaan asiasta.",
  "New address": "Uusi osoite",
  "Send confirmation link": "Lähetä vahvistuslinkki",
  Cancel: hy,
  "Change address": "Vaihda osoite",
  Home: py,
  Instances: gy,
  "Fleet CI & artifacts": "CI ja artefaktit",
  Handoffs: my,
  Cases: vy,
  History: yy,
  Pieces: by,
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
  Settings: ky,
  Staff: wy,
  "Sign out": "Kirjaudu ulos",
  "Notifications enabled for this account on this browser.": "Tämän tilin ilmoitukset ovat käytössä tässä selaimessa.",
  "Notifications disabled on this browser.": "Ilmoitukset on poistettu käytöstä tässä selaimessa.",
  Notifications: xy,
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
  enabled: Sy,
  "provider unavailable": "palveluntarjoaja ei käytettävissä",
  "Remove subscription": "Poista tilaus",
  "This browser": "Tämä selain",
  "Key created. Pin its public key in your Rebekah instance (below).": "Avain luotu. Kiinnitä sen julkinen avain Rebekah-instanssiisi (alla).",
  "This browser cannot make X25519 keys.": "Tämä selain ei voi luoda X25519-avaimia.",
  "Session history keys": "Istuntohistorian avaimet",
  Checking: zy,
  "{n} active": "Aktiivisia: {n}",
  None: Cy,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Rebekah-instanssi voi lähettää sinulle istuntohistoriansa sinetöitynä jollekin näistä avaimista. Vain selain, jossa on yksityinen avain, voi avata sen. Dash tallentaa salatun tekstin eikä voi lukea sitä.",
  added: Ty,
  "private key in this browser": "yksityinen avain tässä selaimessa",
  "private key in another browser": "yksityinen avain toisessa selaimessa",
  Fingerprint: Ry,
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
  Language: Ay,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "Dashissa ei ole vielä tekstejä kielellä {language}, joten ne näytetään kielellä {shown}.",
  "* No texts yet: another language is shown.": "* Ei vielä tekstejä: näytetään toinen kieli.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "Nämä tekstit on käännetty koneellisesti, eikä niitä ole tarkistettu. Jos jokin on epäselvää, englannin- tai ruotsinkielinen teksti on voimassa.",
  "Checking…": "Tarkistetaan…",
  "Expires soon": "Vanhenee pian",
  Active: Ey,
  "Not created": "Ei luotu",
  Expired: Dy,
  Revoked: Ny,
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
  Reaches: jy,
  "your instances, Frog snapshots and permitted audit logs": "instanssisi, Frog-tilannekuvat ja sallitut tarkastuslokit",
  ", your private artifacts": ", yksityiset artefaktisi",
  ", your RBQ repository": ", RBQ-arkistosi",
  "your personal handoffs, with the same token. Not a second credential.": "henkilökohtaiset luovutuksesi samalla tunnisteella. Ei toinen tunnus.",
  Expires: My,
  "Copy this now. It is shown only once.": "Kopioi tämä nyt. Se näytetään vain kerran.",
  "Put it in your MCP client’s configuration:": "Lisää se MCP-asiakkaasi asetuksiin:",
  Scopes: Oy,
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
  For: By,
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
  paired: _y,
  revoked: Uy,
  expires: Ly,
  expired: qy,
  "Revoke {device}": "Peru {device}",
  Revoke: Hy,
  "Hide {n} revoked or expired": "Piilota perutut tai vanhentuneet ({n})",
  "Show {n} revoked or expired": "Näytä perutut tai vanhentuneet ({n})",
  Unknown: Yy,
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
  Download: Qy,
  Copy: Gy,
  "I have saved the codes": "Olen tallentanut koodit",
  Done: Ky,
  Made: Vy,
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
  Remove: Py,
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
  Email: $y,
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
  Off: Zy,
  Tooltips: Xy,
  "Rich (tooltips and descriptions)": "Rikas (työkaluvihjeet ja kuvaukset)",
  "How much the workspace explains its own terms, in this browser. Rich adds hover definitions and short descriptions; Tooltips keeps only the hover definitions; Off shows neither.": "Kuinka paljon työtila selittää omia termejään tässä selaimessa. Rikas lisää määritelmät osoitettaessa ja lyhyet kuvaukset; Työkaluvihjeet säilyttää vain osoitusmääritelmät; Pois ei näytä kumpaakaan.",
  Glossary: Jy,
  System: Iy,
  Light: Fy,
  Dark: Wy,
  "Check the skin — a name and valid colours are needed.": "Tarkista skini — nimi ja kelvolliset värit tarvitaan.",
  "That is not a valid skin.": "Tämä ei ole kelvollinen skini.",
  "Share link copied.": "Jakolinkki kopioitu.",
  "Your skins": "Omat skinit",
  "Background texture": "Taustakuvio",
  "A shared skin": "Jaettu skini",
  "is in this link.": "on tässä linkissä.",
  "Add it": "Lisää se",
  Dismiss: eb,
  "No custom skins yet. Build one, or import a shared skin.": "Ei vielä omia skinejä. Luo uusi tai tuo jaettu skini.",
  Edit: ab,
  "Share link": "Jakolinkki",
  "New skin": "Uusi skini",
  "Import file…": "Tuo tiedosto…",
  "Or paste a share link": "Tai liitä jakolinkki",
  Import: nb,
  Accent: tb,
  Background: ib,
  Surface: sb,
  Text: ob,
  Border: rb,
  Muted: lb,
  "Skin editor": "Skinimuokkain",
  Name: cb,
  Base: ub,
  Texture: db,
  Intensity: fb,
  Preview: hb,
  "Save skin": "Tallenna skini",
  "Encoded into the share link and file; nothing is uploaded.": "Koodataan jakolinkkiin ja tiedostoon; mitään ei ladata palvelimelle.",
  chars: pb,
  'This browser allows notifications, but its push service refused to subscribe. In Brave, turn on "Use Google services for push messaging" under Settings → Privacy and security, then try again.': "Selain sallii ilmoitukset, mutta sen push-palvelu hylkäsi tilauksen. Ota Bravessa käyttöön ”Käytä Googlen palveluita push-viesteihin” kohdassa Asetukset → Yksityisyys ja turvallisuus ja yritä uudelleen.",
  "On: this browser gets notifications for this account.": "Päällä: tämä selain saa ilmoitukset tälle tilille.",
  "Allowed, but not connected to this account yet.": "Sallittu, mutta ei vielä yhdistetty tähän tiliin.",
  "Off in this browser.": "Pois päältä tässä selaimessa.",
  "Blocked in this browser. Allow notifications for this site in the browser's site settings, then reload.": "Estetty tässä selaimessa. Salli ilmoitukset tälle sivustolle selaimen sivustoasetuksista ja lataa sivu uudelleen.",
  "Preferred presentation": "Ensisijainen esitystapa"
}, Nz = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Accent: tb,
  Account: ry,
  Active: Ey,
  Address: ly,
  Agents: cy,
  Background: ib,
  Base: ub,
  Border: rb,
  Cancel: hy,
  Cases: vy,
  Checking: zy,
  Confirmed: fy,
  Copy: Gy,
  Dark: Wy,
  Devices: uy,
  Dismiss: eb,
  Done: Ky,
  Download: Qy,
  Edit: ab,
  Email: $y,
  Expired: Dy,
  Expires: My,
  Fingerprint: Ry,
  For: By,
  Glossary: Jy,
  Handoffs: my,
  History: yy,
  Home: py,
  Import: nb,
  Instances: gy,
  Intensity: fb,
  Language: Ay,
  Light: Fy,
  Made: Vy,
  Muted: lb,
  Name: cb,
  None: Cy,
  Notifications: xy,
  Off: Zy,
  Pieces: by,
  Preview: hb,
  Reaches: jy,
  Remove: Py,
  Revoke: Hy,
  Revoked: Ny,
  Scopes: Oy,
  Settings: ky,
  Staff: wy,
  Surface: sb,
  System: Iy,
  Text: ob,
  Texture: db,
  Tooltips: Xy,
  Unknown: Yy,
  Workspace: oy,
  added: Ty,
  chars: pb,
  connected: dy,
  default: Dz,
  enabled: Sy,
  expired: qy,
  expires: Ly,
  paired: _y,
  revoked: Uy
}, Symbol.toStringTag, { value: "Module" })), gb = "Espace de travail", mb = "Compte", vb = "Adresse", yb = "Agents", bb = "Appareils", kb = "connectée", wb = "Confirmée", xb = "Annuler", Sb = "Accueil", zb = "Instances", Cb = "Transferts", Tb = "Dossiers", Rb = "Historique", Ab = "Pieces", Eb = "Paramètres", Db = "Équipe", Nb = "Notifications", jb = "activé", Mb = "Vérification", Ob = "Aucune", Bb = "ajoutée", _b = "Empreinte", Ub = "Langue", Lb = "Actif", qb = "Expiré", Hb = "Révoqué", Yb = "Donne accès à", Qb = "Expire", Gb = "Autorisations", Kb = "Pendant", Vb = "associé", Pb = "révoqué", $b = "expire", Zb = "expiré", Xb = "Révoquer", Jb = "Inconnu", Ib = "Télécharger", Fb = "Copier", Wb = "Terminé", ek = "Créés", ak = "Supprimer", nk = "E-mail", tk = "Désactivé", ik = "Info-bulles", sk = "Glossaire", ok = "Système", rk = "Clair", lk = "Sombre", ck = "Ignorer", uk = "Modifier", dk = "Importer", fk = "Accent", hk = "Arrière-plan", pk = "Surface", gk = "Texte", mk = "Bordure", vk = "Atténué", yk = "Nom", bk = "Base", kk = "Texture", wk = "Intensité", xk = "Aperçu", Sk = "caractères", jz = {
  Workspace: gb,
  Account: mb,
  "Keys & access": "Clés et accès",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "Tout ce qui peut agir en votre nom, au même endroit. Les codes et jetons sont affichés une seule fois à leur création et conservés uniquement sous forme de hachage. Les modifications faites dans Dash figurent dans votre journal d’activité.",
  "On this page": "Sur cette page",
  "Sign-in": "Connexion",
  "Recovery codes": "Codes de récupération",
  Address: vb,
  Agents: yb,
  Devices: bb,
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
  connected: kb,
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
  Cancel: xb,
  "Change address": "Changer l’adresse",
  Home: Sb,
  Instances: zb,
  "Fleet CI & artifacts": "CI et artefacts",
  Handoffs: Cb,
  Cases: Tb,
  History: Rb,
  Pieces: Ab,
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
  Notifications: Nb,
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
  enabled: jb,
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
  added: Bb,
  "private key in this browser": "clé privée dans ce navigateur",
  "private key in another browser": "clé privée dans un autre navigateur",
  Fingerprint: _b,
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
  Language: Ub,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "Dash n’a pas encore de textes en {language} ; ils sont donc affichés en {shown}.",
  "* No texts yet: another language is shown.": "* Pas encore de textes : une autre langue est affichée.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "Ces textes ont été traduits automatiquement et n’ont pas été relus. En cas de doute, le texte anglais ou suédois fait foi.",
  "Checking…": "Vérification…",
  "Expires soon": "Expire bientôt",
  Active: Lb,
  "Not created": "Non créé",
  Expired: qb,
  Revoked: Hb,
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
  Reaches: Yb,
  "your instances, Frog snapshots and permitted audit logs": "vos instances, les instantanés Frog et les journaux d’audit autorisés",
  ", your private artifacts": ", vos artefacts privés",
  ", your RBQ repository": ", votre dépôt RBQ",
  "your personal handoffs, with the same token. Not a second credential.": "vos transferts personnels, avec le même jeton. Ce n’est pas un second identifiant.",
  Expires: Qb,
  "Copy this now. It is shown only once.": "Copiez ceci maintenant. Ce n’est affiché qu’une fois.",
  "Put it in your MCP client’s configuration:": "Placez-le dans la configuration de votre client MCP :",
  Scopes: Gb,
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
  For: Kb,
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
  paired: Vb,
  revoked: Pb,
  expires: $b,
  expired: Zb,
  "Revoke {device}": "Révoquer {device}",
  Revoke: Xb,
  "Hide {n} revoked or expired": "Masquer les révoqués ou expirés ({n})",
  "Show {n} revoked or expired": "Afficher les révoqués ou expirés ({n})",
  Unknown: Jb,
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
  Download: Ib,
  Copy: Fb,
  "I have saved the codes": "J’ai enregistré les codes",
  Done: Wb,
  Made: ek,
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
  Remove: ak,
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
  Email: nk,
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
  Off: tk,
  Tooltips: ik,
  "Rich (tooltips and descriptions)": "Complet (info-bulles et descriptions)",
  "How much the workspace explains its own terms, in this browser. Rich adds hover definitions and short descriptions; Tooltips keeps only the hover definitions; Off shows neither.": "Dans quelle mesure l'espace de travail explique ses propres termes, dans ce navigateur. Complet ajoute des définitions au survol et de courtes descriptions ; Info-bulles ne garde que les définitions au survol ; Désactivé n'en affiche aucune.",
  Glossary: sk,
  System: ok,
  Light: rk,
  Dark: lk,
  "Check the skin — a name and valid colours are needed.": "Vérifiez le skin : un nom et des couleurs valides sont requis.",
  "That is not a valid skin.": "Ce n’est pas un skin valide.",
  "Share link copied.": "Lien de partage copié.",
  "Your skins": "Vos skins",
  "Background texture": "Texture de fond",
  "A shared skin": "Un skin partagé",
  "is in this link.": "se trouve dans ce lien.",
  "Add it": "L’ajouter",
  Dismiss: ck,
  "No custom skins yet. Build one, or import a shared skin.": "Aucun skin personnalisé pour l’instant. Créez-en un ou importez un skin partagé.",
  Edit: uk,
  "Share link": "Lien de partage",
  "New skin": "Nouveau skin",
  "Import file…": "Importer un fichier…",
  "Or paste a share link": "Ou collez un lien de partage",
  Import: dk,
  Accent: fk,
  Background: hk,
  Surface: pk,
  Text: gk,
  Border: mk,
  Muted: vk,
  "Skin editor": "Éditeur de skin",
  Name: yk,
  Base: bk,
  Texture: kk,
  Intensity: wk,
  Preview: xk,
  "Save skin": "Enregistrer le skin",
  "Encoded into the share link and file; nothing is uploaded.": "Encodé dans le lien de partage et le fichier ; rien n’est téléversé.",
  chars: Sk,
  'This browser allows notifications, but its push service refused to subscribe. In Brave, turn on "Use Google services for push messaging" under Settings → Privacy and security, then try again.': "Ce navigateur autorise les notifications, mais son service push a refusé l’abonnement. Dans Brave, activez « Utiliser les services Google pour les messages push » dans Paramètres → Confidentialité et sécurité, puis réessayez.",
  "On: this browser gets notifications for this account.": "Activé : ce navigateur reçoit les notifications de ce compte.",
  "Allowed, but not connected to this account yet.": "Autorisé, mais pas encore relié à ce compte.",
  "Off in this browser.": "Désactivé dans ce navigateur.",
  "Blocked in this browser. Allow notifications for this site in the browser's site settings, then reload.": "Bloqué dans ce navigateur. Autorisez les notifications pour ce site dans les paramètres du site du navigateur, puis rechargez.",
  "Preferred presentation": "Présentation préférée"
}, Mz = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Accent: fk,
  Account: mb,
  Active: Lb,
  Address: vb,
  Agents: yb,
  Background: hk,
  Base: bk,
  Border: mk,
  Cancel: xb,
  Cases: Tb,
  Checking: Mb,
  Confirmed: wb,
  Copy: Fb,
  Dark: lk,
  Devices: bb,
  Dismiss: ck,
  Done: Wb,
  Download: Ib,
  Edit: uk,
  Email: nk,
  Expired: qb,
  Expires: Qb,
  Fingerprint: _b,
  For: Kb,
  Glossary: sk,
  Handoffs: Cb,
  History: Rb,
  Home: Sb,
  Import: dk,
  Instances: zb,
  Intensity: wk,
  Language: Ub,
  Light: rk,
  Made: ek,
  Muted: vk,
  Name: yk,
  None: Ob,
  Notifications: Nb,
  Off: tk,
  Pieces: Ab,
  Preview: xk,
  Reaches: Yb,
  Remove: ak,
  Revoke: Xb,
  Revoked: Hb,
  Scopes: Gb,
  Settings: Eb,
  Staff: Db,
  Surface: pk,
  System: ok,
  Text: gk,
  Texture: kk,
  Tooltips: ik,
  Unknown: Jb,
  Workspace: gb,
  added: Bb,
  chars: Sk,
  connected: kb,
  default: jz,
  enabled: jb,
  expired: Zb,
  expires: $b,
  paired: Vb,
  revoked: Pb
}, Symbol.toStringTag, { value: "Module" })), zk = "Рабочая область", Ck = "Аккаунт", Tk = "Адрес", Rk = "Агенты", Ak = "Устройства", Ek = "подключён", Dk = "Подтверждён", Nk = "Отмена", jk = "Главная", Mk = "Экземпляры", Ok = "Передачи", Bk = "Дела", _k = "История", Uk = "Pieces", Lk = "Настройки", qk = "Персонал", Hk = "Уведомления", Yk = "включено", Qk = "Проверка", Gk = "Нет", Kk = "добавлен", Vk = "Отпечаток", Pk = "Язык", $k = "Активен", Zk = "Истёк", Xk = "Отозван", Jk = "Даёт доступ к", Ik = "Истекает", Fk = "Права", Wk = "Срок", e0 = "связано", a0 = "отозвано", n0 = "истекает", t0 = "истекло", i0 = "Отозвать", s0 = "Неизвестно", o0 = "Скачать", r0 = "Копировать", l0 = "Готово", c0 = "Созданы", u0 = "Удалить", d0 = "Эл. почта", f0 = "Выкл", h0 = "Подсказки", p0 = "Глоссарий", g0 = "Система", m0 = "Светлая", v0 = "Тёмная", y0 = "Отклонить", b0 = "Изменить", k0 = "Импорт", w0 = "Акцент", x0 = "Фон", S0 = "Поверхность", z0 = "Текст", C0 = "Граница", T0 = "Приглушённый", R0 = "Имя", A0 = "Основа", E0 = "Текстура", D0 = "Интенсивность", N0 = "Предпросмотр", j0 = "симв.", Oz = {
  Workspace: zk,
  Account: Ck,
  "Keys & access": "Ключи и доступ",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "Всё, что может действовать от вашего имени, в одном месте. Коды и токены показываются один раз при выдаче и хранятся только в виде хешей. Изменения, сделанные в Dash, видны в журнале действий.",
  "On this page": "На этой странице",
  "Sign-in": "Вход",
  "Recovery codes": "Коды восстановления",
  Address: Tk,
  Agents: Rk,
  Devices: Ak,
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
  connected: Ek,
  "not connected": "не подключён",
  "Manage connection": "Управлять подключением",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "У вас нет экземпляров, которыми вы владеете или управляете. Подключением управляют владельцы и администраторы.",
  "Check your new address for a confirmation link.": "Ссылка для подтверждения отправлена на новый адрес.",
  "Sign-in address": "Адрес для входа",
  "Sign-in e-mail address": "Адрес эл. почты для входа",
  Confirmed: Dk,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "Вход в аккаунт ragbaz.cc, который используют Dash и Pieces, выполняется по ссылкам, отправляемым на этот адрес. Новый адрес начинает действовать после подтверждения по ссылке, а на старый приходит уведомление.",
  "New address": "Новый адрес",
  "Send confirmation link": "Отправить ссылку для подтверждения",
  Cancel: Nk,
  "Change address": "Сменить адрес",
  Home: jk,
  Instances: Mk,
  "Fleet CI & artifacts": "CI и артефакты",
  Handoffs: Ok,
  Cases: Bk,
  History: _k,
  Pieces: Uk,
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
  Settings: Lk,
  Staff: qk,
  "Sign out": "Выйти",
  "Notifications enabled for this account on this browser.": "Уведомления для этого аккаунта включены в этом браузере.",
  "Notifications disabled on this browser.": "Уведомления в этом браузере отключены.",
  Notifications: Hk,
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
  enabled: Yk,
  "provider unavailable": "провайдер недоступен",
  "Remove subscription": "Удалить подписку",
  "This browser": "Этот браузер",
  "Key created. Pin its public key in your Rebekah instance (below).": "Ключ создан. Закрепите его открытый ключ в своём экземпляре Rebekah (ниже).",
  "This browser cannot make X25519 keys.": "Этот браузер не может создавать ключи X25519.",
  "Session history keys": "Ключи истории сеансов",
  Checking: Qk,
  "{n} active": "Активных: {n}",
  None: Gk,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Экземпляр Rebekah может отправить вам историю сеансов, запечатанную для одного из этих ключей. Открыть её может только браузер с закрытым ключом; Dash хранит шифротекст и не может его прочитать.",
  added: Kk,
  "private key in this browser": "закрытый ключ в этом браузере",
  "private key in another browser": "закрытый ключ в другом браузере",
  Fingerprint: Vk,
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
  Language: Pk,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "В Dash пока нет текстов на языке {language}, поэтому они показаны на языке {shown}.",
  "* No texts yet: another language is shown.": "* Текстов пока нет: показывается другой язык.",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "Эти тексты переведены машиной и не проверены. Если что-то неясно, верным считается английский или шведский текст.",
  "Checking…": "Проверка…",
  "Expires soon": "Скоро истечёт",
  Active: $k,
  "Not created": "Не создано",
  Expired: Zk,
  Revoked: Xk,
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
  Reaches: Jk,
  "your instances, Frog snapshots and permitted audit logs": "вашим экземплярам, снимкам Frog и разрешённым журналам аудита",
  ", your private artifacts": ", вашим личным артефактам",
  ", your RBQ repository": ", вашему репозиторию RBQ",
  "your personal handoffs, with the same token. Not a second credential.": "вашим личным передачам, с тем же токеном. Это не вторые учётные данные.",
  Expires: Ik,
  "Copy this now. It is shown only once.": "Скопируйте сейчас. Это показывается только один раз.",
  "Put it in your MCP client’s configuration:": "Добавьте это в настройки клиента MCP:",
  Scopes: Fk,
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
  For: Wk,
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
  paired: e0,
  revoked: a0,
  expires: n0,
  expired: t0,
  "Revoke {device}": "Отозвать {device}",
  Revoke: i0,
  "Hide {n} revoked or expired": "Скрыть отозванные и истёкшие ({n})",
  "Show {n} revoked or expired": "Показать отозванные и истёкшие ({n})",
  Unknown: s0,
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
  Download: o0,
  Copy: r0,
  "I have saved the codes": "Коды сохранены",
  Done: l0,
  Made: c0,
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
  Remove: u0,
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
  Email: d0,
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
  Off: f0,
  Tooltips: h0,
  "Rich (tooltips and descriptions)": "Подробно (подсказки и описания)",
  "How much the workspace explains its own terms, in this browser. Rich adds hover definitions and short descriptions; Tooltips keeps only the hover definitions; Off shows neither.": "Насколько рабочее пространство объясняет собственные термины в этом браузере. «Подробно» добавляет определения при наведении и краткие описания; «Подсказки» оставляет только определения при наведении; «Выкл» не показывает ничего.",
  Glossary: p0,
  System: g0,
  Light: m0,
  Dark: v0,
  "Check the skin — a name and valid colours are needed.": "Проверьте скин — нужны имя и допустимые цвета.",
  "That is not a valid skin.": "Это недопустимый скин.",
  "Share link copied.": "Ссылка для общего доступа скопирована.",
  "Your skins": "Ваши скины",
  "Background texture": "Фоновая текстура",
  "A shared skin": "Общий скин",
  "is in this link.": "находится в этой ссылке.",
  "Add it": "Добавить",
  Dismiss: y0,
  "No custom skins yet. Build one, or import a shared skin.": "Пока нет своих скинов. Создайте скин или импортируйте общий.",
  Edit: b0,
  "Share link": "Ссылка для доступа",
  "New skin": "Новый скин",
  "Import file…": "Импортировать файл…",
  "Or paste a share link": "Или вставьте ссылку для доступа",
  Import: k0,
  Accent: w0,
  Background: x0,
  Surface: S0,
  Text: z0,
  Border: C0,
  Muted: T0,
  "Skin editor": "Редактор скинов",
  Name: R0,
  Base: A0,
  Texture: E0,
  Intensity: D0,
  Preview: N0,
  "Save skin": "Сохранить скин",
  "Encoded into the share link and file; nothing is uploaded.": "Кодируется в ссылку и файл; ничего не загружается.",
  chars: j0,
  'This browser allows notifications, but its push service refused to subscribe. In Brave, turn on "Use Google services for push messaging" under Settings → Privacy and security, then try again.': "Браузер разрешает уведомления, но его push-сервис отклонил подписку. В Brave включите «Использовать сервисы Google для push-сообщений» в разделе «Настройки → Конфиденциальность и безопасность» и повторите попытку.",
  "On: this browser gets notifications for this account.": "Включено: этот браузер получает уведомления для этой учётной записи.",
  "Allowed, but not connected to this account yet.": "Разрешено, но ещё не связано с этой учётной записью.",
  "Off in this browser.": "Выключено в этом браузере.",
  "Blocked in this browser. Allow notifications for this site in the browser's site settings, then reload.": "Заблокировано в этом браузере. Разрешите уведомления для этого сайта в настройках сайта в браузере и перезагрузите страницу.",
  "Preferred presentation": "Предпочтительное представление"
}, Bz = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Accent: w0,
  Account: Ck,
  Active: $k,
  Address: Tk,
  Agents: Rk,
  Background: x0,
  Base: A0,
  Border: C0,
  Cancel: Nk,
  Cases: Bk,
  Checking: Qk,
  Confirmed: Dk,
  Copy: r0,
  Dark: v0,
  Devices: Ak,
  Dismiss: y0,
  Done: l0,
  Download: o0,
  Edit: b0,
  Email: d0,
  Expired: Zk,
  Expires: Ik,
  Fingerprint: Vk,
  For: Wk,
  Glossary: p0,
  Handoffs: Ok,
  History: _k,
  Home: jk,
  Import: k0,
  Instances: Mk,
  Intensity: D0,
  Language: Pk,
  Light: m0,
  Made: c0,
  Muted: T0,
  Name: R0,
  None: Gk,
  Notifications: Hk,
  Off: f0,
  Pieces: Uk,
  Preview: N0,
  Reaches: Jk,
  Remove: u0,
  Revoke: i0,
  Revoked: Xk,
  Scopes: Fk,
  Settings: Lk,
  Staff: qk,
  Surface: S0,
  System: g0,
  Text: z0,
  Texture: E0,
  Tooltips: h0,
  Unknown: s0,
  Workspace: zk,
  added: Kk,
  chars: j0,
  connected: Ek,
  default: Oz,
  enabled: Yk,
  expired: t0,
  expires: n0,
  paired: e0,
  revoked: a0
}, Symbol.toStringTag, { value: "Module" })), M0 = "工作区", O0 = "账户", B0 = "地址", _0 = "代理", U0 = "设备", L0 = "已连接", q0 = "已确认", H0 = "取消", Y0 = "首页", Q0 = "实例", G0 = "交接", K0 = "案件", V0 = "历史", P0 = "Pieces", $0 = "设置", Z0 = "工作人员", X0 = "通知", J0 = "已启用", I0 = "正在检查", F0 = "无", W0 = "添加于", ew = "指纹", aw = "语言", nw = "有效", tw = "已过期", iw = "已撤销", sw = "可访问", ow = "过期时间", rw = "权限范围", lw = "有效期", cw = "配对于", uw = "已撤销", dw = "过期时间", fw = "已过期", hw = "撤销", pw = "未知", gw = "下载", mw = "复制", vw = "完成", yw = "生成于", bw = "移除", kw = "电子邮件", ww = "关闭", xw = "工具提示", Sw = "术语表", zw = "系统", Cw = "浅色", Tw = "深色", Rw = "忽略", Aw = "编辑", Ew = "导入", Dw = "强调色", Nw = "背景", jw = "表面", Mw = "文字", Ow = "边框", Bw = "柔和色", _w = "名称", Uw = "基底", Lw = "纹理", qw = "强度", Hw = "预览", Yw = "字符", _z = {
  Workspace: M0,
  Account: O0,
  "Keys & access": "密钥与访问权限",
  "Everything that can act as you, in one place. Codes and tokens are shown once when issued and stored only as hashes. Changes made in Dash are in your activity log.": "所有能以你的身份操作的凭据都集中在这里。代码和令牌只在签发时显示一次，并且只保存其哈希值。在 Dash 中所做的更改会记录在你的活动日志中。",
  "On this page": "本页内容",
  "Sign-in": "登录",
  "Recovery codes": "恢复代码",
  Address: B0,
  Agents: _0,
  Devices: U0,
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
  connected: L0,
  "not connected": "未连接",
  "Manage connection": "管理连接",
  "You don’t own or administer an instance. Owners and admins manage its connection.": "你不是任何实例的所有者或管理员。连接由所有者和管理员管理。",
  "Check your new address for a confirmation link.": "请在新邮箱中查收确认链接。",
  "Sign-in address": "登录地址",
  "Sign-in e-mail address": "用于登录的电子邮件地址",
  Confirmed: q0,
  "Your ragbaz.cc account, which Dash and Pieces use, signs in by links mailed to this address. A new address takes effect once it confirms by a link, and the old one is told.": "Dash 和 Pieces 使用的 ragbaz.cc 账户通过发送到此地址的链接登录。新地址经链接确认后生效，旧地址会收到通知。",
  "New address": "新地址",
  "Send confirmation link": "发送确认链接",
  Cancel: H0,
  "Change address": "更改地址",
  Home: Y0,
  Instances: Q0,
  "Fleet CI & artifacts": "CI 与制品",
  Handoffs: G0,
  Cases: K0,
  History: V0,
  Pieces: P0,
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
  Settings: $0,
  Staff: Z0,
  "Sign out": "退出登录",
  "Notifications enabled for this account on this browser.": "已在此浏览器中为该账户启用通知。",
  "Notifications disabled on this browser.": "已在此浏览器中停用通知。",
  Notifications: X0,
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
  enabled: J0,
  "provider unavailable": "服务商不可用",
  "Remove subscription": "移除订阅",
  "This browser": "此浏览器",
  "Key created. Pin its public key in your Rebekah instance (below).": "密钥已创建。请在你的 Rebekah 实例中固定其公钥（见下文）。",
  "This browser cannot make X25519 keys.": "此浏览器无法创建 X25519 密钥。",
  "Session history keys": "会话历史密钥",
  Checking: I0,
  "{n} active": "{n} 个有效",
  None: F0,
  "A Rebekah instance can send you its session history sealed to one of these keys. Only a browser holding the private key can open it; Dash stores ciphertext and cannot read it.": "Rebekah 实例可以将其会话历史加密封装到其中一个密钥后发送给你。只有持有私钥的浏览器才能打开；Dash 只保存密文，无法读取。",
  added: W0,
  "private key in this browser": "私钥在此浏览器中",
  "private key in another browser": "私钥在其他浏览器中",
  Fingerprint: ew,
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
  Language: aw,
  "Dash has no texts in {language} yet, so they are shown in {shown}.": "Dash 目前还没有 {language} 文本，因此以 {shown} 显示。",
  "* No texts yet: another language is shown.": "* 尚无文本：将显示其他语言。",
  "These texts are machine-translated and have not been reviewed. If something is unclear, the English or Swedish text applies.": "这些文本由机器翻译，未经审核。如有不清楚之处，以英文或瑞典文文本为准。",
  "Checking…": "正在检查…",
  "Expires soon": "即将过期",
  Active: nw,
  "Not created": "未创建",
  Expired: tw,
  Revoked: iw,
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
  Reaches: sw,
  "your instances, Frog snapshots and permitted audit logs": "你的实例、Frog 快照和获准查看的审计日志",
  ", your private artifacts": "、你的私有制品",
  ", your RBQ repository": "、你的 RBQ 存储库",
  "your personal handoffs, with the same token. Not a second credential.": "你的个人交接，使用同一令牌，而非第二个凭据。",
  Expires: ow,
  "Copy this now. It is shown only once.": "请立即复制。它只显示一次。",
  "Put it in your MCP client’s configuration:": "将其填入你的 MCP 客户端配置：",
  Scopes: rw,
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
  For: lw,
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
  paired: cw,
  revoked: uw,
  expires: dw,
  expired: fw,
  "Revoke {device}": "撤销 {device}",
  Revoke: hw,
  "Hide {n} revoked or expired": "隐藏 {n} 个已撤销或已过期的设备",
  "Show {n} revoked or expired": "显示 {n} 个已撤销或已过期的设备",
  Unknown: pw,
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
  Download: gw,
  Copy: mw,
  "I have saved the codes": "我已保存这些代码",
  Done: vw,
  Made: yw,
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
  Remove: bw,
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
  Email: kw,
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
  Off: ww,
  Tooltips: xw,
  "Rich (tooltips and descriptions)": "丰富（工具提示和说明）",
  "How much the workspace explains its own terms, in this browser. Rich adds hover definitions and short descriptions; Tooltips keeps only the hover definitions; Off shows neither.": "在此浏览器中，工作区对自身术语的解释程度。丰富会添加悬停定义和简短说明；工具提示仅保留悬停定义；关闭则都不显示。",
  Glossary: Sw,
  System: zw,
  Light: Cw,
  Dark: Tw,
  "Check the skin — a name and valid colours are needed.": "检查皮肤——需要名称和有效的颜色。",
  "That is not a valid skin.": "这不是有效的皮肤。",
  "Share link copied.": "分享链接已复制。",
  "Your skins": "你的皮肤",
  "Background texture": "背景纹理",
  "A shared skin": "一个分享的皮肤",
  "is in this link.": "在此链接中。",
  "Add it": "添加",
  Dismiss: Rw,
  "No custom skins yet. Build one, or import a shared skin.": "还没有自定义皮肤。创建一个，或导入分享的皮肤。",
  Edit: Aw,
  "Share link": "分享链接",
  "New skin": "新建皮肤",
  "Import file…": "导入文件…",
  "Or paste a share link": "或粘贴分享链接",
  Import: Ew,
  Accent: Dw,
  Background: Nw,
  Surface: jw,
  Text: Mw,
  Border: Ow,
  Muted: Bw,
  "Skin editor": "皮肤编辑器",
  Name: _w,
  Base: Uw,
  Texture: Lw,
  Intensity: qw,
  Preview: Hw,
  "Save skin": "保存皮肤",
  "Encoded into the share link and file; nothing is uploaded.": "编码到分享链接和文件中；不会上传任何内容。",
  chars: Yw,
  'This browser allows notifications, but its push service refused to subscribe. In Brave, turn on "Use Google services for push messaging" under Settings → Privacy and security, then try again.': "此浏览器允许通知，但其推送服务拒绝了订阅。在 Brave 中，请在“设置 → 隐私和安全”下开启“使用 Google 服务进行推送消息”，然后重试。",
  "On: this browser gets notifications for this account.": "已开启：此浏览器会接收此账户的通知。",
  "Allowed, but not connected to this account yet.": "已允许，但尚未关联到此账户。",
  "Off in this browser.": "此浏览器中已关闭。",
  "Blocked in this browser. Allow notifications for this site in the browser's site settings, then reload.": "此浏览器已阻止通知。请在浏览器的网站设置中允许此网站的通知，然后重新加载。",
  "Preferred presentation": "首选呈现方式"
}, Uz = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Accent: Dw,
  Account: O0,
  Active: nw,
  Address: B0,
  Agents: _0,
  Background: Nw,
  Base: Uw,
  Border: Ow,
  Cancel: H0,
  Cases: K0,
  Checking: I0,
  Confirmed: q0,
  Copy: mw,
  Dark: Tw,
  Devices: U0,
  Dismiss: Rw,
  Done: vw,
  Download: gw,
  Edit: Aw,
  Email: kw,
  Expired: tw,
  Expires: ow,
  Fingerprint: ew,
  For: lw,
  Glossary: Sw,
  Handoffs: G0,
  History: V0,
  Home: Y0,
  Import: Ew,
  Instances: Q0,
  Intensity: qw,
  Language: aw,
  Light: Cw,
  Made: yw,
  Muted: Bw,
  Name: _w,
  None: F0,
  Notifications: X0,
  Off: ww,
  Pieces: P0,
  Preview: Hw,
  Reaches: sw,
  Remove: bw,
  Revoke: hw,
  Revoked: iw,
  Scopes: rw,
  Settings: $0,
  Staff: Z0,
  Surface: jw,
  System: zw,
  Text: Mw,
  Texture: Lw,
  Tooltips: xw,
  Unknown: pw,
  Workspace: M0,
  added: W0,
  chars: Yw,
  connected: L0,
  default: _z,
  enabled: J0,
  expired: fw,
  expires: dw,
  paired: cw,
  revoked: uw
}, Symbol.toStringTag, { value: "Module" }));
export {
  Lz as VERSION,
  qz as mountFrogBoard
};
