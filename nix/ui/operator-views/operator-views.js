function Vp(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Mo = { exports: {} }, su = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var sm;
function Lp() {
  if (sm) return su;
  sm = 1;
  var r = Symbol.for("react.transitional.element"), b = Symbol.for("react.fragment");
  function S(s, w, N) {
    var U = null;
    if (N !== void 0 && (U = "" + N), w.key !== void 0 && (U = "" + w.key), "key" in w) {
      N = {};
      for (var B in w)
        B !== "key" && (N[B] = w[B]);
    } else N = w;
    return w = N.ref, {
      $$typeof: r,
      type: s,
      key: U,
      ref: w !== void 0 ? w : null,
      props: N
    };
  }
  return su.Fragment = b, su.jsx = S, su.jsxs = S, su;
}
var dm;
function kp() {
  return dm || (dm = 1, Mo.exports = Lp()), Mo.exports;
}
var c = kp(), wo = { exports: {} }, k = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var gm;
function Kp() {
  if (gm) return k;
  gm = 1;
  var r = Symbol.for("react.transitional.element"), b = Symbol.for("react.portal"), S = Symbol.for("react.fragment"), s = Symbol.for("react.strict_mode"), w = Symbol.for("react.profiler"), N = Symbol.for("react.consumer"), U = Symbol.for("react.context"), B = Symbol.for("react.forward_ref"), K = Symbol.for("react.suspense"), _ = Symbol.for("react.memo"), M = Symbol.for("react.lazy"), x = Symbol.for("react.activity"), X = Symbol.for("react.view_transition"), Ee = Symbol.iterator;
  function Ye(d) {
    return d === null || typeof d != "object" ? null : (d = Ee && d[Ee] || d["@@iterator"], typeof d == "function" ? d : null);
  }
  var be = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, le = Object.assign, ut = {};
  function qe(d, j, A) {
    this.props = d, this.context = j, this.refs = ut, this.updater = A || be;
  }
  qe.prototype.isReactComponent = {}, qe.prototype.setState = function(d, j) {
    if (typeof d != "object" && typeof d != "function" && d != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, d, j, "setState");
  }, qe.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function ua() {
  }
  ua.prototype = qe.prototype;
  function At(d, j, A) {
    this.props = d, this.context = j, this.refs = ut, this.updater = A || be;
  }
  var gt = At.prototype = new ua();
  gt.constructor = At, le(gt, qe.prototype), gt.isPureReactComponent = !0;
  var je = Array.isArray;
  function J() {
  }
  var ie = { H: null, A: null, T: null, S: null }, mt = Object.prototype.hasOwnProperty;
  function Pe(d, j, A) {
    var q = A.ref;
    return {
      $$typeof: r,
      type: d,
      key: j,
      ref: q !== void 0 ? q : null,
      props: A
    };
  }
  function it(d, j) {
    return Pe(d.type, j, d.props);
  }
  function Ve(d) {
    return typeof d == "object" && d !== null && d.$$typeof === r;
  }
  function Bt(d) {
    var j = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(A) {
      return j[A];
    });
  }
  var W = /\/+/g;
  function Ce(d, j) {
    return typeof d == "object" && d !== null && d.key != null ? Bt("" + d.key) : j.toString(36);
  }
  function D(d) {
    switch (d.status) {
      case "fulfilled":
        return d.value;
      case "rejected":
        throw d.reason;
      default:
        switch (typeof d.status == "string" ? d.then(J, J) : (d.status = "pending", d.then(
          function(j) {
            d.status === "pending" && (d.status = "fulfilled", d.value = j);
          },
          function(j) {
            d.status === "pending" && (d.status = "rejected", d.reason = j);
          }
        )), d.status) {
          case "fulfilled":
            return d.value;
          case "rejected":
            throw d.reason;
        }
    }
    throw d;
  }
  function Q(d, j, A, q, re) {
    var oe = typeof d;
    (oe === "undefined" || oe === "boolean") && (d = null);
    var de = !1;
    if (d === null) de = !0;
    else
      switch (oe) {
        case "bigint":
        case "string":
        case "number":
          de = !0;
          break;
        case "object":
          switch (d.$$typeof) {
            case r:
            case b:
              de = !0;
              break;
            case M:
              return de = d._init, Q(
                de(d._payload),
                j,
                A,
                q,
                re
              );
          }
      }
    if (de)
      return re = re(d), de = q === "" ? "." + Ce(d, 0) : q, je(re) ? (A = "", de != null && (A = de.replace(W, "$&/") + "/"), Q(re, j, A, "", function(ia) {
        return ia;
      })) : re != null && (Ve(re) && (re = it(
        re,
        A + (re.key == null || d && d.key === re.key ? "" : ("" + re.key).replace(
          W,
          "$&/"
        ) + "/") + de
      )), j.push(re)), 1;
    de = 0;
    var Y = q === "" ? "." : q + ":";
    if (je(d))
      for (var L = 0; L < d.length; L++)
        q = d[L], oe = Y + Ce(q, L), de += Q(
          q,
          j,
          A,
          oe,
          re
        );
    else if (L = Ye(d), typeof L == "function")
      for (d = L.call(d), L = 0; !(q = d.next()).done; )
        q = q.value, oe = Y + Ce(q, L++), de += Q(
          q,
          j,
          A,
          oe,
          re
        );
    else if (oe === "object") {
      if (typeof d.then == "function")
        return Q(
          D(d),
          j,
          A,
          q,
          re
        );
      throw j = String(d), Error(
        "Objects are not valid as a React child (found: " + (j === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : j) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return de;
  }
  function Z(d, j, A) {
    if (d == null) return d;
    var q = [], re = 0;
    return Q(d, q, "", "", function(oe) {
      return j.call(A, oe, re++);
    }), q;
  }
  function me(d) {
    if (d._status === -1) {
      var j = d._result, A = j();
      A.then(
        function(q) {
          (d._status === 0 || d._status === -1) && (d._status = 1, d._result = q, A.status === void 0 && (A.status = "fulfilled", A.value = q));
        },
        function(q) {
          (d._status === 0 || d._status === -1) && (d._status = 2, d._result = q, A.status === void 0 && (A.status = "rejected", A.reason = q));
        }
      ), d._status === -1 && (d._status = 0, d._result = A);
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var P = typeof reportError == "function" ? reportError : function(d) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var j = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof d == "object" && d !== null && typeof d.message == "string" ? String(d.message) : String(d),
        error: d
      });
      if (!window.dispatchEvent(j)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", d);
      return;
    }
    console.error(d);
  };
  function ht(d) {
    var j = ie.T, A = {};
    A.types = j !== null ? j.types : null, ie.T = A;
    try {
      var q = d(), re = ie.S;
      re !== null && re(A, q), typeof q == "object" && q !== null && typeof q.then == "function" && q.then(J, P);
    } catch (oe) {
      P(oe);
    } finally {
      j !== null && A.types !== null && (j.types = A.types), ie.T = j;
    }
  }
  function Yt(d) {
    var j = ie.T;
    if (j !== null) {
      var A = j.types;
      A === null ? j.types = [d] : A.indexOf(d) === -1 && A.push(d);
    } else ht(Yt.bind(null, d));
  }
  var O = {
    map: Z,
    forEach: function(d, j, A) {
      Z(
        d,
        function() {
          j.apply(this, arguments);
        },
        A
      );
    },
    count: function(d) {
      var j = 0;
      return Z(d, function() {
        j++;
      }), j;
    },
    toArray: function(d) {
      return Z(d, function(j) {
        return j;
      }) || [];
    },
    only: function(d) {
      if (!Ve(d))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return d;
    }
  };
  return k.Activity = x, k.Children = O, k.Component = qe, k.Fragment = S, k.Profiler = w, k.PureComponent = At, k.StrictMode = s, k.Suspense = K, k.ViewTransition = X, k.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ie, k.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(d) {
      return ie.H.useMemoCache(d);
    }
  }, k.addTransitionType = Yt, k.cache = function(d) {
    return function() {
      return d.apply(null, arguments);
    };
  }, k.cacheSignal = function() {
    return null;
  }, k.cloneElement = function(d, j, A) {
    if (d == null)
      throw Error(
        "The argument must be a React element, but you passed " + d + "."
      );
    var q = le({}, d.props), re = d.key;
    if (j != null)
      for (oe in j.key !== void 0 && (re = "" + j.key), j)
        !mt.call(j, oe) || oe === "key" || oe === "__self" || oe === "__source" || oe === "ref" && j.ref === void 0 || (q[oe] = j[oe]);
    var oe = arguments.length - 2;
    if (oe === 1) q.children = A;
    else if (1 < oe) {
      for (var de = Array(oe), Y = 0; Y < oe; Y++)
        de[Y] = arguments[Y + 2];
      q.children = de;
    }
    return Pe(d.type, re, q);
  }, k.createContext = function(d) {
    return d = {
      $$typeof: U,
      _currentValue: d,
      _currentValue2: d,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, d.Provider = d, d.Consumer = {
      $$typeof: N,
      _context: d
    }, d;
  }, k.createElement = function(d, j, A) {
    var q, re = {}, oe = null;
    if (j != null)
      for (q in j.key !== void 0 && (oe = "" + j.key), j)
        mt.call(j, q) && q !== "key" && q !== "__self" && q !== "__source" && (re[q] = j[q]);
    var de = arguments.length - 2;
    if (de === 1) re.children = A;
    else if (1 < de) {
      for (var Y = Array(de), L = 0; L < de; L++)
        Y[L] = arguments[L + 2];
      re.children = Y;
    }
    if (d && d.defaultProps)
      for (q in de = d.defaultProps, de)
        re[q] === void 0 && (re[q] = de[q]);
    return Pe(d, oe, re);
  }, k.createRef = function() {
    return { current: null };
  }, k.forwardRef = function(d) {
    return { $$typeof: B, render: d };
  }, k.isValidElement = Ve, k.lazy = function(d) {
    return {
      $$typeof: M,
      _payload: { _status: -1, _result: d },
      _init: me
    };
  }, k.memo = function(d, j) {
    return {
      $$typeof: _,
      type: d,
      compare: j === void 0 ? null : j
    };
  }, k.startTransition = ht, k.unstable_useCacheRefresh = function() {
    return ie.H.useCacheRefresh();
  }, k.use = function(d) {
    return ie.H.use(d);
  }, k.useActionState = function(d, j, A) {
    return ie.H.useActionState(d, j, A);
  }, k.useCallback = function(d, j) {
    return ie.H.useCallback(d, j);
  }, k.useContext = function(d) {
    return ie.H.useContext(d);
  }, k.useDebugValue = function() {
  }, k.useDeferredValue = function(d, j) {
    return ie.H.useDeferredValue(d, j);
  }, k.useEffect = function(d, j) {
    return ie.H.useEffect(d, j);
  }, k.useEffectEvent = function(d) {
    return ie.H.useEffectEvent(d);
  }, k.useId = function() {
    return ie.H.useId();
  }, k.useImperativeHandle = function(d, j, A) {
    return ie.H.useImperativeHandle(d, j, A);
  }, k.useInsertionEffect = function(d, j) {
    return ie.H.useInsertionEffect(d, j);
  }, k.useLayoutEffect = function(d, j) {
    return ie.H.useLayoutEffect(d, j);
  }, k.useMemo = function(d, j) {
    return ie.H.useMemo(d, j);
  }, k.useOptimistic = function(d, j) {
    return ie.H.useOptimistic(d, j);
  }, k.useReducer = function(d, j, A) {
    return ie.H.useReducer(d, j, A);
  }, k.useRef = function(d) {
    return ie.H.useRef(d);
  }, k.useState = function(d) {
    return ie.H.useState(d);
  }, k.useSyncExternalStore = function(d, j, A) {
    return ie.H.useSyncExternalStore(
      d,
      j,
      A
    );
  }, k.useTransition = function() {
    return ie.H.useTransition();
  }, k.version = "19.3.0", k;
}
var mm;
function Yo() {
  return mm || (mm = 1, wo.exports = Kp()), wo.exports;
}
var se = Yo();
const qm = /* @__PURE__ */ Vp(se);
var Co = { exports: {} }, du = {}, Do = { exports: {} }, Uo = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var hm;
function Jp() {
  return hm || (hm = 1, (function(r) {
    function b(D, Q) {
      var Z = D.length;
      D.push(Q);
      e: for (; 0 < Z; ) {
        var me = Z - 1 >>> 1, P = D[me];
        if (0 < w(P, Q))
          D[me] = Q, D[Z] = P, Z = me;
        else break e;
      }
    }
    function S(D) {
      return D.length === 0 ? null : D[0];
    }
    function s(D) {
      if (D.length === 0) return null;
      var Q = D[0], Z = D.pop();
      if (Z !== Q) {
        D[0] = Z;
        e: for (var me = 0, P = D.length, ht = P >>> 1; me < ht; ) {
          var Yt = 2 * (me + 1) - 1, O = D[Yt], d = Yt + 1, j = D[d];
          if (0 > w(O, Z))
            d < P && 0 > w(j, O) ? (D[me] = j, D[d] = Z, me = d) : (D[me] = O, D[Yt] = Z, me = Yt);
          else if (d < P && 0 > w(j, Z))
            D[me] = j, D[d] = Z, me = d;
          else break e;
        }
      }
      return Q;
    }
    function w(D, Q) {
      var Z = D.sortIndex - Q.sortIndex;
      return Z !== 0 ? Z : D.id - Q.id;
    }
    if (r.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var N = performance;
      r.unstable_now = function() {
        return N.now();
      };
    } else {
      var U = Date, B = U.now();
      r.unstable_now = function() {
        return U.now() - B;
      };
    }
    var K = [], _ = [], M = 1, x = null, X = 3, Ee = !1, Ye = !1, be = !1, le = !1, ut = typeof setTimeout == "function" ? setTimeout : null, qe = typeof clearTimeout == "function" ? clearTimeout : null, ua = typeof setImmediate < "u" ? setImmediate : null;
    function At(D) {
      for (var Q = S(_); Q !== null; ) {
        if (Q.callback === null) s(_);
        else if (Q.startTime <= D)
          s(_), Q.sortIndex = Q.expirationTime, b(K, Q);
        else break;
        Q = S(_);
      }
    }
    function gt(D) {
      if (be = !1, At(D), !Ye)
        if (S(K) !== null)
          Ye = !0, je || (je = !0, Ve());
        else {
          var Q = S(_);
          Q !== null && Ce(gt, Q.startTime - D);
        }
    }
    var je = !1, J = -1, ie = 5, mt = -1;
    function Pe() {
      return le ? !0 : !(r.unstable_now() - mt < ie);
    }
    function it() {
      if (le = !1, je) {
        var D = r.unstable_now();
        mt = D;
        var Q = !0;
        try {
          e: {
            Ye = !1, be && (be = !1, qe(J), J = -1), Ee = !0;
            var Z = X;
            try {
              t: {
                for (At(D), x = S(K); x !== null && !(x.expirationTime > D && Pe()); ) {
                  var me = x.callback;
                  if (typeof me == "function") {
                    x.callback = null, X = x.priorityLevel;
                    var P = me(
                      x.expirationTime <= D
                    );
                    if (D = r.unstable_now(), typeof P == "function") {
                      x.callback = P, At(D), Q = !0;
                      break t;
                    }
                    x === S(K) && s(K), At(D);
                  } else s(K);
                  x = S(K);
                }
                if (x !== null) Q = !0;
                else {
                  var ht = S(_);
                  ht !== null && Ce(
                    gt,
                    ht.startTime - D
                  ), Q = !1;
                }
              }
              break e;
            } finally {
              x = null, X = Z, Ee = !1;
            }
            Q = void 0;
          }
        } finally {
          Q ? Ve() : je = !1;
        }
      }
    }
    var Ve;
    if (typeof ua == "function")
      Ve = function() {
        ua(it);
      };
    else if (typeof MessageChannel < "u") {
      var Bt = new MessageChannel(), W = Bt.port2;
      Bt.port1.onmessage = it, Ve = function() {
        W.postMessage(null);
      };
    } else
      Ve = function() {
        ut(it, 0);
      };
    function Ce(D, Q) {
      J = ut(function() {
        D(r.unstable_now());
      }, Q);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(D) {
      D.callback = null;
    }, r.unstable_forceFrameRate = function(D) {
      0 > D || 125 < D ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ie = 0 < D ? Math.floor(1e3 / D) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return X;
    }, r.unstable_next = function(D) {
      switch (X) {
        case 1:
        case 2:
        case 3:
          var Q = 3;
          break;
        default:
          Q = X;
      }
      var Z = X;
      X = Q;
      try {
        return D();
      } finally {
        X = Z;
      }
    }, r.unstable_requestPaint = function() {
      le = !0;
    }, r.unstable_runWithPriority = function(D, Q) {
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
      var Z = X;
      X = D;
      try {
        return Q();
      } finally {
        X = Z;
      }
    }, r.unstable_scheduleCallback = function(D, Q, Z) {
      var me = r.unstable_now();
      switch (typeof Z == "object" && Z !== null ? (Z = Z.delay, Z = typeof Z == "number" && 0 < Z ? me + Z : me) : Z = me, D) {
        case 1:
          var P = -1;
          break;
        case 2:
          P = 250;
          break;
        case 5:
          P = 1073741823;
          break;
        case 4:
          P = 1e4;
          break;
        default:
          P = 5e3;
      }
      return P = Z + P, D = {
        id: M++,
        callback: Q,
        priorityLevel: D,
        startTime: Z,
        expirationTime: P,
        sortIndex: -1
      }, Z > me ? (D.sortIndex = Z, b(_, D), S(K) === null && D === S(_) && (be ? (qe(J), J = -1) : be = !0, Ce(gt, Z - me))) : (D.sortIndex = P, b(K, D), Ye || Ee || (Ye = !0, je || (je = !0, Ve()))), D;
    }, r.unstable_shouldYield = Pe, r.unstable_wrapCallback = function(D) {
      var Q = X;
      return function() {
        var Z = X;
        X = Q;
        try {
          return D.apply(this, arguments);
        } finally {
          X = Z;
        }
      };
    };
  })(Uo)), Uo;
}
var pm;
function Fp() {
  return pm || (pm = 1, Do.exports = Jp()), Do.exports;
}
var Ro = { exports: {} }, Ie = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var vm;
function $p() {
  if (vm) return Ie;
  vm = 1;
  var r = Yo();
  function b(M) {
    var x = "https://react.dev/errors/" + M;
    if (1 < arguments.length) {
      x += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var X = 2; X < arguments.length; X++)
        x += "&args[]=" + encodeURIComponent(arguments[X]);
    }
    return "Minified React error #" + M + "; visit " + x + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function S() {
  }
  var s = {
    d: {
      f: S,
      r: function() {
        throw Error(b(522));
      },
      D: S,
      C: S,
      L: S,
      m: S,
      X: S,
      S,
      M: S
    },
    p: 0,
    findDOMNode: null
  }, w = Symbol.for("react.portal"), N = Symbol.for("react.recoverable"), U = Symbol.for("react.optimistic_key");
  function B(M, x, X) {
    var Ee = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: w,
      key: Ee == null ? null : Ee === U ? U : "" + Ee,
      children: M,
      containerInfo: x,
      implementation: X
    };
  }
  var K = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function _(M, x) {
    if (M === "font") return "";
    if (typeof x == "string")
      return x === "use-credentials" ? x : "";
  }
  return Ie.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s, Ie.browser = function(M) {
    return { $$typeof: N, _reason: M };
  }, Ie.createPortal = function(M, x) {
    var X = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!x || x.nodeType !== 1 && x.nodeType !== 9 && x.nodeType !== 11)
      throw Error(b(299));
    return B(M, x, null, X);
  }, Ie.flushSync = function(M) {
    var x = K.T, X = s.p;
    try {
      if (K.T = null, s.p = 2, M) return M();
    } finally {
      K.T = x, s.p = X, s.d.f();
    }
  }, Ie.preconnect = function(M, x) {
    typeof M == "string" && (x ? (x = x.crossOrigin, x = typeof x == "string" ? x === "use-credentials" ? x : "" : void 0) : x = null, s.d.C(M, x));
  }, Ie.prefetchDNS = function(M) {
    typeof M == "string" && s.d.D(M);
  }, Ie.preinit = function(M, x) {
    if (typeof M == "string" && x && typeof x.as == "string") {
      var X = x.as, Ee = _(X, x.crossOrigin), Ye = typeof x.integrity == "string" ? x.integrity : void 0, be = typeof x.fetchPriority == "string" ? x.fetchPriority : void 0;
      X === "style" ? s.d.S(
        M,
        typeof x.precedence == "string" ? x.precedence : void 0,
        {
          crossOrigin: Ee,
          integrity: Ye,
          fetchPriority: be
        }
      ) : X === "script" && s.d.X(M, {
        crossOrigin: Ee,
        integrity: Ye,
        fetchPriority: be,
        nonce: typeof x.nonce == "string" ? x.nonce : void 0
      });
    }
  }, Ie.preinitModule = function(M, x) {
    if (typeof M == "string")
      if (typeof x == "object" && x !== null) {
        if (x.as == null || x.as === "script") {
          var X = _(
            x.as,
            x.crossOrigin
          );
          s.d.M(M, {
            crossOrigin: X,
            integrity: typeof x.integrity == "string" ? x.integrity : void 0,
            nonce: typeof x.nonce == "string" ? x.nonce : void 0,
            fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0
          });
        }
      } else x == null && s.d.M(M);
  }, Ie.preload = function(M, x) {
    if (typeof M == "string" && typeof x == "object" && x !== null && typeof x.as == "string") {
      var X = x.as, Ee = _(X, x.crossOrigin);
      s.d.L(M, X, {
        crossOrigin: Ee,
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
  }, Ie.preloadModule = function(M, x) {
    if (typeof M == "string")
      if (x) {
        var X = _(x.as, x.crossOrigin);
        s.d.m(M, {
          as: typeof x.as == "string" && x.as !== "script" ? x.as : void 0,
          crossOrigin: X,
          integrity: typeof x.integrity == "string" ? x.integrity : void 0,
          nonce: typeof x.nonce == "string" ? x.nonce : void 0,
          fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0
        });
      } else s.d.m(M);
  }, Ie.requestFormReset = function(M) {
    s.d.r(M);
  }, Ie.unstable_batchedUpdates = function(M, x) {
    return M(x);
  }, Ie.useFormState = function(M, x, X) {
    return K.H.useFormState(M, x, X);
  }, Ie.useFormStatus = function() {
    return K.H.useHostTransitionStatus();
  }, Ie.version = "19.3.0", Ie;
}
var ym;
function Wp() {
  if (ym) return Ro.exports;
  ym = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (b) {
        console.error(b);
      }
  }
  return r(), Ro.exports = $p(), Ro.exports;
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
var bm;
function Ip() {
  if (bm) return du;
  bm = 1;
  var r = Fp(), b = Yo(), S = Wp();
  function s(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function w(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function N(e) {
    for (var t = e, a = t; a && !a.alternate; )
      t = a, (t.flags & 4098) !== 0 && (e = t.return), a = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function U(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function B(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function K(e) {
    if (N(e) !== e)
      throw Error(s(188));
  }
  function _(e) {
    var t = e.alternate;
    if (!t) {
      if (t = N(e), t === null) throw Error(s(188));
      return t !== e ? null : e;
    }
    for (var a = e, l = t; ; ) {
      var n = a.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (l = n.return, l !== null) {
          a = l;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === a) return K(n), e;
          if (u === l) return K(n), t;
          u = u.sibling;
        }
        throw Error(s(188));
      }
      if (a.return !== l.return) a = n, l = u;
      else {
        for (var i = !1, o = n.child; o; ) {
          if (o === a) {
            i = !0, a = n, l = u;
            break;
          }
          if (o === l) {
            i = !0, l = n, a = u;
            break;
          }
          o = o.sibling;
        }
        if (!i) {
          for (o = u.child; o; ) {
            if (o === a) {
              i = !0, a = u, l = n;
              break;
            }
            if (o === l) {
              i = !0, l = u, a = n;
              break;
            }
            o = o.sibling;
          }
          if (!i) throw Error(s(189));
        }
      }
      if (a.alternate !== l) throw Error(s(190));
    }
    if (a.tag !== 3) throw Error(s(188));
    return a.stateNode.current === a ? e : t;
  }
  function M(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = M(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function x(e, t, a, l, n, u) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && a(e, l, n, u) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && x(
        e.child,
        t,
        a,
        l,
        n,
        u
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function X(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function Ee(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function Ye(e) {
    var t = [null, null], a = X(e);
    return a === null || be(
      t,
      e,
      a.child,
      { foundSelf: !1 }
    ), t;
  }
  function be(e, t, a, l) {
    for (; a !== null; ) {
      if (a === t) l.foundSelf = !0;
      else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
        if (l.foundSelf) return e[1] = a, !0;
        e[0] = a;
      } else if ((a.tag !== 22 || a.memoizedState === null) && be(
        e,
        t,
        a.child,
        l
      ))
        return !0;
      a = a.sibling;
    }
    return !1;
  }
  function le(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(s(559));
    }
  }
  var ut = null, qe = null;
  function ua(e, t, a) {
    return e === a ? !0 : e === t ? (ut = e, !0) : !1;
  }
  function At(e, t, a) {
    return e === a ? (qe = e, !1) : e === t ? (qe !== null && (ut = e), !0) : !1;
  }
  function gt(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function je(e, t, a) {
    for (var l = 0, n = e; n; n = a(n)) l++;
    n = 0;
    for (var u = t; u; u = a(u)) n++;
    for (; 0 < l - n; ) e = a(e), l--;
    for (; 0 < n - l; ) t = a(t), n--;
    for (; l--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = a(e), t = a(t);
    }
    return null;
  }
  var J = Object.assign, ie = Symbol.for("react.element"), mt = Symbol.for("react.transitional.element"), Pe = Symbol.for("react.portal"), it = Symbol.for("react.fragment"), Ve = Symbol.for("react.strict_mode"), Bt = Symbol.for("react.profiler"), W = Symbol.for("react.consumer"), Ce = Symbol.for("react.context"), D = Symbol.for("react.forward_ref"), Q = Symbol.for("react.suspense"), Z = Symbol.for("react.suspense_list"), me = Symbol.for("react.memo"), P = Symbol.for("react.lazy"), ht = Symbol.for("react.activity"), Yt = Symbol.for("react.legacy_hidden"), O = Symbol.for("react.memo_cache_sentinel"), d = Symbol.for("react.view_transition"), j = Symbol.for("react.recoverable"), A = Symbol.iterator;
  function q(e) {
    return e === null || typeof e != "object" ? null : (e = A && e[A] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var re = Symbol.for("react.client.reference");
  function oe(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === re ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case it:
        return "Fragment";
      case Bt:
        return "Profiler";
      case Ve:
        return "StrictMode";
      case Q:
        return "Suspense";
      case Z:
        return "SuspenseList";
      case ht:
        return "Activity";
      case d:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Pe:
          return "Portal";
        case Ce:
          return e.displayName || "Context";
        case W:
          return (e._context.displayName || "Context") + ".Consumer";
        case D:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case me:
          return t = e.displayName || null, t !== null ? t : oe(e.type) || "Memo";
        case P:
          t = e._payload, e = e._init;
          try {
            return oe(e(t));
          } catch {
          }
      }
    return null;
  }
  var de = Array.isArray, Y = b.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, L = S.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ia = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Ji = [], El = -1;
  function kt(e) {
    return { current: e };
  }
  function Le(e) {
    0 > El || (e.current = Ji[El], Ji[El] = null, El--);
  }
  function Se(e, t) {
    El++, Ji[El] = e.current, e.current = t;
  }
  var Kt = kt(null), vn = kt(null), Sa = kt(null), mu = kt(null);
  function hu(e, t) {
    switch (Se(Sa, t), Se(vn, e), Se(Kt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? xg(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = xg(t), e = zg(t, e);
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
    Le(Kt), Se(Kt, e);
  }
  function jl() {
    Le(Kt), Le(vn), Le(Sa);
  }
  function Fi(e) {
    var t = e.memoizedState;
    t !== null && (mn._currentValue = t.memoizedState, Se(mu, e)), t = Kt.current;
    var a = zg(t, e.type);
    t !== a && (Se(vn, e), Se(Kt, a));
  }
  function pu(e) {
    vn.current === e && (Le(Kt), Le(vn)), mu.current === e && (Le(mu), mn._currentValue = ia);
  }
  var $i, Go;
  function _a(e) {
    if ($i === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        $i = t && t[1] || "", Go = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + $i + e + Go;
  }
  var Wi = !1;
  function Ii(e, t) {
    if (!e || Wi) return "";
    Wi = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var E = function() {
                throw Error();
              };
              if (Object.defineProperty(E.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(E, []);
                } catch (C) {
                  var m = C;
                }
                Reflect.construct(e, [], E);
              } else {
                try {
                  E.call();
                } catch (C) {
                  m = C;
                }
                E = !1;
                try {
                  var y = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), E = !0, new e();
                } finally {
                  E && (y !== void 0 ? Object.defineProperty(e.prototype, "props", y) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (C) {
                m = C;
              }
              (E = e()) && typeof E.catch == "function" && E.catch(function() {
              });
            }
          } catch (C) {
            if (C && m && typeof C.stack == "string")
              return [C.stack, m.stack];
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
      var u = l.DetermineComponentFrameRoot(), i = u[0], o = u[1];
      if (i && o) {
        var f = i.split(`
`), p = o.split(`
`);
        for (n = l = 0; l < f.length && !f[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; n < p.length && !p[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (l === f.length || n === p.length)
          for (l = f.length - 1, n = p.length - 1; 1 <= l && 0 <= n && f[l] !== p[n]; )
            n--;
        for (; 1 <= l && 0 <= n; l--, n--)
          if (f[l] !== p[n]) {
            if (l !== 1 || n !== 1)
              do
                if (l--, n--, 0 > n || f[l] !== p[n]) {
                  var z = `
` + f[l].replace(" at new ", " at ");
                  return e.displayName && z.includes("<anonymous>") && (z = z.replace("<anonymous>", e.displayName)), z;
                }
              while (1 <= l && 0 <= n);
            break;
          }
      }
    } finally {
      Wi = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? _a(a) : "";
  }
  function Jm(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return _a(e.type);
      case 16:
        return _a("Lazy");
      case 13:
        return e.child !== t && t !== null ? _a("Suspense Fallback") : _a("Suspense");
      case 19:
        return _a("SuspenseList");
      case 0:
      case 15:
        return Ii(e.type, !1);
      case 11:
        return Ii(e.type.render, !1);
      case 1:
        return Ii(e.type, !0);
      case 31:
        return _a("Activity");
      case 30:
        return _a("ViewTransition");
      default:
        return "";
    }
  }
  function Xo(e) {
    try {
      var t = "", a = null;
      do
        t += Jm(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var Pi = Object.prototype.hasOwnProperty, ec = r.unstable_scheduleCallback, tc = r.unstable_cancelCallback, Fm = r.unstable_shouldYield, $m = r.unstable_requestPaint, pt = r.unstable_now, Wm = r.unstable_getCurrentPriorityLevel, Qo = r.unstable_ImmediatePriority, Zo = r.unstable_UserBlockingPriority, vu = r.unstable_NormalPriority, Im = r.unstable_LowPriority, Vo = r.unstable_IdlePriority, Pm = r.log, eh = r.unstable_setDisableYieldValue, yn = null, vt = null;
  function Ta(e) {
    if (typeof Pm == "function" && eh(e), vt && typeof vt.setStrictMode == "function")
      try {
        vt.setStrictMode(yn, e);
      } catch {
      }
  }
  var yt = Math.clz32 ? Math.clz32 : lh, th = Math.log, ah = Math.LN2;
  function lh(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (th(e) / ah | 0) | 0;
  }
  var yu = 256, bu = 262144, xu = 4194304;
  function Pa(e) {
    var t = e & 42;
    if (t !== 0) return t;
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
  function zu(e, t, a) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var n = 0, u = e.suspendedLanes, i = e.pingedLanes;
    e = e.warmLanes;
    var o = l & 134217727;
    return o !== 0 ? (l = o & ~u, l !== 0 ? n = Pa(l) : (i &= o, i !== 0 ? n = Pa(i) : a || (a = o & ~e, a !== 0 && (n = Pa(a))))) : (o = l & ~u, o !== 0 ? n = Pa(o) : i !== 0 ? n = Pa(i) : a || (a = l & ~e, a !== 0 && (n = Pa(a)))), n === 0 ? 0 : t !== 0 && t !== n && (t & u) === 0 && (u = n & -n, a = t & -t, u >= a || u === 32 && (a & 4194048) !== 0) ? t : n;
  }
  function bn(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Lo(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var a = e.entangledLanes;
    if (a !== 0)
      for (e = e.entanglements, a &= t; 0 < a; ) {
        var l = 31 - yt(a), n = 1 << l;
        t |= e[l], a &= ~n;
      }
    return t;
  }
  function nh(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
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
        return t + 5e3;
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
  function ko() {
    var e = xu;
    return xu <<= 1, (xu & 62914560) === 0 && (xu = 4194304), e;
  }
  function ac(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function xn(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function uh(e, t, a, l, n, u) {
    var i = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var o = e.entanglements, f = e.expirationTimes, p = e.hiddenUpdates;
    for (a = i & ~a; 0 < a; ) {
      var z = 31 - yt(a), E = 1 << z;
      o[z] = 0, f[z] = -1;
      var m = p[z];
      if (m !== null)
        for (p[z] = null, z = 0; z < m.length; z++) {
          var y = m[z];
          y !== null && (y.lane &= -536870913);
        }
      a &= ~E;
    }
    l !== 0 && Ko(e, l, 0), u !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(i & ~t));
  }
  function Ko(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - yt(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | a & 261930;
  }
  function Jo(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var l = 31 - yt(a), n = 1 << l;
      n & t | e[l] & t && (e[l] |= t), a &= ~n;
    }
  }
  function Fo(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : lc(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function lc(e) {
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
  function nc(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function $o() {
    var e = L.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : nm(e.type));
  }
  function Wo(e, t) {
    var a = L.p;
    try {
      return L.p = e, t();
    } finally {
      L.p = a;
    }
  }
  var ca = Math.random().toString(36).slice(2), ke = "__reactFiber$" + ca, ct = "__reactProps$" + ca, Nl = "__reactContainer$" + ca, Io = "__reactEvents$" + ca, ih = "__reactListeners$" + ca, ch = "__reactHandles$" + ca, Po = "__reactResources$" + ca, zn = "__reactMarker$" + ca, Su = "__reactLoad$" + ca;
  function _u(e) {
    delete e[ke], delete e[ct], delete e[ih], delete e[ch];
  }
  function el(e) {
    var t;
    if (t = e[ke]) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[Nl] || a[ke]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = Bg(e); e !== null; ) {
            if (a = e[ke]) return a;
            e = Bg(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function Al(e) {
    if (e = e[ke] || e[Nl]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Sn(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(s(33));
  }
  function Ol(e) {
    var t = e[Po];
    return t || (t = e[Po] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Ge(e) {
    e[zn] = !0;
  }
  function ef(e) {
    e[Su] = void 0;
  }
  var tf = /* @__PURE__ */ new Set(), af = {};
  function tl(e, t) {
    Ml(e, t), Ml(e + "Capture", t);
  }
  function Ml(e, t) {
    for (af[e] = t, e = 0; e < t.length; e++)
      tf.add(t[e]);
  }
  var rh = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), lf = {}, nf = {};
  function oh(e) {
    return Pi.call(nf, e) ? !0 : Pi.call(lf, e) ? !1 : rh.test(e) ? nf[e] = !0 : (lf[e] = !0, !1);
  }
  var fe = !1;
  function uf() {
    var e = fe;
    return fe = !1, e;
  }
  function Tu(e, t, a) {
    if (oh(t))
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var l = t.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, a);
      }
  }
  function Eu(e, t, a) {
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
      e.setAttribute(t, a);
    }
  }
  function ra(e, t, a, l) {
    if (l === null) e.removeAttribute(a);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(t, a, l);
    }
  }
  function bt(e) {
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
  function cf(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function fh(e, t, a) {
    var l = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var n = l.get, u = l.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(i) {
          a = "" + i, u.call(this, i);
        }
      }), Object.defineProperty(e, t, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(i) {
          a = "" + i;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function uc(e) {
    if (!e._valueTracker) {
      var t = cf(e) ? "checked" : "value";
      e._valueTracker = fh(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function rf(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), l = "";
    return e && (l = cf(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== a ? (t.setValue(e), !0) : !1;
  }
  var sh = /[\n"\\]/g;
  function Ot(e) {
    return e.replace(
      sh,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function ic(e, t, a, l, n, u, i, o) {
    e.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? e.type = i : e.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + bt(t)) : e.value !== "" + bt(t) && (e.value = "" + bt(t)) : i !== "submit" && i !== "reset" || e.removeAttribute("value"), t != null ? i === "number" && e.value == t ? cc(e, bt(e.value)) : cc(e, bt(t)) : a != null ? cc(e, bt(a)) : l != null && e.removeAttribute("value"), n == null && u != null && (e.defaultChecked = !!u), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.name = "" + bt(o) : e.removeAttribute("name");
  }
  function of(e, t, a, l, n, u, i, o) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || a != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        uc(e);
        return;
      }
      a = a != null ? "" + bt(a) : "", t = t != null ? "" + bt(t) : a, o || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? n, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = o ? e.checked : !!l, e.defaultChecked = !!l, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.name = i), uc(e);
  }
  function cc(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function wl(e, t, a, l) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < a.length; n++)
        t["$" + a[n]] = !0;
      for (a = 0; a < e.length; a++)
        n = t.hasOwnProperty("$" + e[a].value), e[a].selected !== n && (e[a].selected = n), n && l && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + bt(a), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === a) {
          e[n].selected = !0, l && (e[n].defaultSelected = !0);
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function ff(e, t, a) {
    if (t != null && (t = "" + bt(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + bt(a) : "";
  }
  function sf(e, t, a, l) {
    if (t == null) {
      if (l != null) {
        if (a != null) throw Error(s(92));
        if (de(l)) {
          if (1 < l.length) throw Error(s(93));
          l = l[0];
        }
        a = l;
      }
      a == null && (a = ""), t = a;
    }
    a = bt(t), e.defaultValue = a, l = e.textContent, l === a && l !== "" && l !== null && (e.value = l), uc(e);
  }
  function Cl(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var dh = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function df(e, t, a) {
    var l = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, a) : typeof a != "number" || a === 0 || dh.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function gf(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(s(62));
    if (e = e.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "", fe = !0);
      for (var n in t)
        l = t[n], t.hasOwnProperty(n) && a[n] !== l && (df(e, n, l), fe = !0);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && df(e, u, t[u]);
  }
  function rc(e) {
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
  var gh = /* @__PURE__ */ new Map([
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
  ]), mh = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ju(e) {
    return mh.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Jt() {
  }
  var oc = null;
  function fc(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Dl = null, Ul = null;
  function mf(e) {
    var t = Al(e);
    if (t && (e = t.stateNode)) {
      var a = e[ct] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (ic(
            e,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), t = a.name, a.type === "radio" && t != null) {
            for (a = e; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + Ot(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var l = a[t];
              if (l !== e && l.form === e.form) {
                var n = l[ct] || null;
                if (!n) throw Error(s(90));
                ic(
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
            for (t = 0; t < a.length; t++)
              l = a[t], l.form === e.form && rf(l);
          }
          break e;
        case "textarea":
          ff(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && wl(e, !!a.multiple, t, !1);
      }
    }
  }
  var sc = !1;
  function hf(e, t, a) {
    if (sc) return e(t, a);
    sc = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (sc = !1, (Dl !== null || Ul !== null) && (ji(), Dl && (t = Dl, e = Ul, Ul = Dl = null, mf(t), e)))
        for (t = 0; t < e.length; t++) mf(e[t]);
    }
  }
  function _n(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var l = a[ct] || null;
    if (l === null) return null;
    a = l[t];
    e: switch (t) {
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
        (l = !l.disabled) || (e = e.type, l = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !l;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function")
      throw Error(
        s(231, t, typeof a)
      );
    return a;
  }
  var oa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), dc = !1;
  if (oa)
    try {
      var Tn = {};
      Object.defineProperty(Tn, "passive", {
        get: function() {
          dc = !0;
        }
      }), window.addEventListener("test", Tn, Tn), window.removeEventListener("test", Tn, Tn);
    } catch {
      dc = !1;
    }
  var Ea = null, gc = null, Nu = null;
  function pf() {
    if (Nu) return Nu;
    var e, t = gc, a = t.length, l, n = "value" in Ea ? Ea.value : Ea.textContent, u = n.length;
    for (e = 0; e < a && t[e] === n[e]; e++) ;
    var i = a - e;
    for (l = 1; l <= i && t[a - l] === n[u - l]; l++) ;
    return Nu = n.slice(e, 1 < l ? 1 - l : void 0);
  }
  function Au(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ou() {
    return !0;
  }
  function vf() {
    return !1;
  }
  function tt(e) {
    function t(a, l, n, u, i) {
      this._reactName = a, this._targetInst = n, this.type = l, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var o in e)
        e.hasOwnProperty(o) && (a = e[o], this[o] = a ? a(u) : u[o]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Ou : vf, this.isPropagationStopped = vf, this;
    }
    return J(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Ou);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Ou);
      },
      persist: function() {
      },
      isPersistent: Ou
    }), t;
  }
  var ja = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Mu = tt(ja), En = J({}, ja, { view: 0, detail: 0 }), hh = tt(En), mc, hc, jn, wu = J({}, En, {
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
    getModifierState: vc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== jn && (jn && e.type === "mousemove" ? (mc = e.screenX - jn.screenX, hc = e.screenY - jn.screenY) : hc = mc = 0, jn = e), mc);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : hc;
    }
  }), yf = tt(wu), ph = J({}, wu, { dataTransfer: 0 }), vh = tt(ph), yh = J({}, En, { relatedTarget: 0 }), pc = tt(yh), bh = J({}, ja, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), xh = tt(bh), zh = J({}, ja, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Sh = tt(zh), _h = J({}, ja, { data: 0 }), bf = tt(_h), Th = {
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
  }, Eh = {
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
  }, jh = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Nh(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = jh[e]) ? !!t[e] : !1;
  }
  function vc() {
    return Nh;
  }
  var Ah = J({}, En, {
    key: function(e) {
      if (e.key) {
        var t = Th[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Au(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Eh[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: vc,
    charCode: function(e) {
      return e.type === "keypress" ? Au(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Au(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Oh = tt(Ah), Mh = J({}, wu, {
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
  }), xf = tt(Mh), wh = J({}, ja, { submitter: 0 }), Ch = tt(wh), Dh = J({}, En, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: vc
  }), Uh = tt(Dh), Rh = J({}, ja, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Hh = tt(Rh), qh = J({}, wu, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Bh = tt(qh), Yh = J({}, ja, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Gh = tt(Yh), Xh = [9, 13, 27, 32], yc = oa && "CompositionEvent" in window, Nn = null;
  oa && "documentMode" in document && (Nn = document.documentMode);
  var Qh = oa && "TextEvent" in window && !Nn, zf = oa && (!yc || Nn && 8 < Nn && 11 >= Nn), Sf = " ", _f = !1;
  function Tf(e, t) {
    switch (e) {
      case "keyup":
        return Xh.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Ef(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Rl = !1;
  function Zh(e, t) {
    switch (e) {
      case "compositionend":
        return Ef(t);
      case "keypress":
        return t.which !== 32 ? null : (_f = !0, Sf);
      case "textInput":
        return e = t.data, e === Sf && _f ? null : e;
      default:
        return null;
    }
  }
  function Vh(e, t) {
    if (Rl)
      return e === "compositionend" || !yc && Tf(e, t) ? (e = pf(), Nu = gc = Ea = null, Rl = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return zf && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Lh = {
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
  function jf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Lh[e.type] : t === "textarea";
  }
  function Nf(e, t, a, l) {
    Dl ? Ul ? Ul.push(l) : Ul = [l] : Dl = l, t = Ci(t, "onChange"), 0 < t.length && (a = new Mu(
      "onChange",
      "change",
      null,
      a,
      l
    ), e.push({ event: a, listeners: t }));
  }
  var An = null, On = null;
  function kh(e) {
    mg(e, 0);
  }
  function Cu(e) {
    var t = Sn(e);
    if (rf(t)) return e;
  }
  function Af(e, t) {
    if (e === "change") return t;
  }
  var Of = !1;
  if (oa) {
    var bc;
    if (oa) {
      var xc = "oninput" in document;
      if (!xc) {
        var Mf = document.createElement("div");
        Mf.setAttribute("oninput", "return;"), xc = typeof Mf.oninput == "function";
      }
      bc = xc;
    } else bc = !1;
    Of = bc && (!document.documentMode || 9 < document.documentMode);
  }
  function wf() {
    An && (An.detachEvent("onpropertychange", Cf), On = An = null);
  }
  function Cf(e) {
    if (e.propertyName === "value" && Cu(On)) {
      var t = [];
      Nf(
        t,
        On,
        e,
        fc(e)
      ), hf(kh, t);
    }
  }
  function Kh(e, t, a) {
    e === "focusin" ? (wf(), An = t, On = a, An.attachEvent("onpropertychange", Cf)) : e === "focusout" && wf();
  }
  function Jh(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Cu(On);
  }
  function Fh(e, t) {
    if (e === "click") return Cu(t);
  }
  function $h(e, t) {
    if (e === "input" || e === "change")
      return Cu(t);
  }
  function Wh(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var xt = typeof Object.is == "function" ? Object.is : Wh;
  function Mn(e, t) {
    if (xt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), l = Object.keys(t);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var n = a[l];
      if (!Pi.call(t, n) || !xt(e[n], t[n]))
        return !1;
    }
    return !0;
  }
  function zc(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Df(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Uf(e, t) {
    var a = Df(e);
    e = 0;
    for (var l; a; ) {
      if (a.nodeType === 3) {
        if (l = e + a.textContent.length, e <= t && l >= t)
          return { node: a, offset: t - e };
        e = l;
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
      a = Df(a);
    }
  }
  function Rf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Rf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Hf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = zc(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = zc(e.document);
    }
    return t;
  }
  function Sc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Ih = oa && "documentMode" in document && 11 >= document.documentMode, Hl = null, _c = null, wn = null, Tc = !1;
  function qf(e, t, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Tc || Hl == null || Hl !== zc(l) || (l = Hl, "selectionStart" in l && Sc(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), wn && Mn(wn, l) || (wn = l, l = Ci(_c, "onSelect"), 0 < l.length && (t = new Mu(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: l }), t.target = Hl)));
  }
  function al(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var ql = {
    animationend: al("Animation", "AnimationEnd"),
    animationiteration: al("Animation", "AnimationIteration"),
    animationstart: al("Animation", "AnimationStart"),
    transitionrun: al("Transition", "TransitionRun"),
    transitionstart: al("Transition", "TransitionStart"),
    transitioncancel: al("Transition", "TransitionCancel"),
    transitionend: al("Transition", "TransitionEnd")
  }, Ec = {}, Bf = {};
  oa && (Bf = document.createElement("div").style, "AnimationEvent" in window || (delete ql.animationend.animation, delete ql.animationiteration.animation, delete ql.animationstart.animation), "TransitionEvent" in window || delete ql.transitionend.transition);
  function ll(e) {
    if (Ec[e]) return Ec[e];
    if (!ql[e]) return e;
    var t = ql[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in Bf)
        return Ec[e] = t[a];
    return e;
  }
  var Yf = ll("animationend"), Gf = ll("animationiteration"), Xf = ll("animationstart"), Ph = ll("transitionrun"), e0 = ll("transitionstart"), t0 = ll("transitioncancel"), Qf = ll("transitionend"), Zf = /* @__PURE__ */ new Map(), jc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  jc.push("scrollEnd");
  function Gt(e, t) {
    Zf.set(e, t), tl(t, [e]);
  }
  var a0 = 0;
  function fa(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Vt.identifierPrefix;
    var a = a0++;
    return e = "_" + e + "t_" + a.toString(32) + "_", t.autoName = e;
  }
  function Vf(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, a = ln;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var n = e[a[l]];
        if (n != null) {
          if (n === "none") return "none";
          t = t == null ? n : t + (" " + n);
        }
      }
    return t ?? e.default;
  }
  function sa(e, t) {
    return e = Vf(e), t = Vf(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Du = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, Mt = [], Bl = 0, Nc = 0;
  function Uu() {
    for (var e = Bl, t = Nc = Bl = 0; t < e; ) {
      var a = Mt[t];
      Mt[t++] = null;
      var l = Mt[t];
      Mt[t++] = null;
      var n = Mt[t];
      Mt[t++] = null;
      var u = Mt[t];
      if (Mt[t++] = null, l !== null && n !== null) {
        var i = l.pending;
        i === null ? n.next = n : (n.next = i.next, i.next = n), l.pending = n;
      }
      u !== 0 && Lf(a, n, u);
    }
  }
  function Ru(e, t, a, l) {
    Mt[Bl++] = e, Mt[Bl++] = t, Mt[Bl++] = a, Mt[Bl++] = l, Nc |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function Ac(e, t, a, l) {
    return Ru(e, t, a, l), Hu(e);
  }
  function nl(e, t) {
    return Ru(e, null, null, t), Hu(e);
  }
  function Lf(e, t, a) {
    e.lanes |= a;
    var l = e.alternate;
    l !== null && (l.lanes |= a);
    for (var n = !1, u = e.return; u !== null; )
      u.childLanes |= a, l = u.alternate, l !== null && (l.childLanes |= a), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (n = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, n && t !== null && (n = 31 - yt(a), e = u.hiddenUpdates, l = e[n], l === null ? e[n] = [t] : l.push(t), t.lane = a | 536870912), u) : null;
  }
  function Hu(e) {
    if (50 < Pn)
      throw Pn = 0, Ei = null, Error(s(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Yl = {};
  function l0(e, t, a, l) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function rt(e, t, a, l) {
    return new l0(e, t, a, l);
  }
  function Oc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function da(e, t) {
    var a = e.alternate;
    return a === null ? (a = rt(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 1206910976, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function kf(e, t) {
    e.flags &= 1206910978;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function qu(e, t, a, l, n, u) {
    var i = 0;
    if (l = e, typeof l == "function") Oc(l) && (i = 1);
    else if (typeof l == "string")
      i = wp(
        e,
        a,
        Kt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (l) {
        case ht:
          return e = rt(31, a, t, n), e.elementType = ht, e.lanes = u, e;
        case it:
          return ul(a.children, n, u, t);
        case Ve:
          i = 8, n |= 24;
          break;
        case Bt:
          return e = rt(12, a, t, n | 2), e.elementType = Bt, e.lanes = u, e;
        case Q:
          return e = rt(13, a, t, n), e.elementType = Q, e.lanes = u, e;
        case Z:
          return e = rt(19, a, t, n), e.elementType = Z, e.lanes = u, e;
        case Yt:
        case d:
          return e = n | 32, e = rt(30, a, t, e), e.elementType = d, e.lanes = u, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case Ce:
                i = 10;
                break e;
              case W:
                i = 9;
                break e;
              case D:
                i = 11;
                break e;
              case me:
                i = 14;
                break e;
              case P:
                i = 16, l = null;
                break e;
            }
          i = 29, a = Error(
            s(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = rt(i, a, t, n), t.elementType = e, t.type = l, t.lanes = u, t;
  }
  function ul(e, t, a, l) {
    return e = rt(7, e, l, t), e.lanes = a, e;
  }
  function Mc(e, t, a) {
    return e = rt(6, e, null, t), e.lanes = a, e;
  }
  function Kf(e) {
    var t = rt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function wc(e, t, a) {
    return t = rt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = a, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Jf = /* @__PURE__ */ new WeakMap();
  function wt(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = Jf.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: Xo(t)
      }, Jf.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Xo(t)
    };
  }
  var Gl = [], Xl = 0, Bu = null, Cn = 0, Ct = [], Dt = 0, Na = null, Ft = 1, $t = "";
  function ga(e, t) {
    Gl[Xl++] = Cn, Gl[Xl++] = Bu, Bu = e, Cn = t;
  }
  function Ff(e, t, a) {
    Ct[Dt++] = Ft, Ct[Dt++] = $t, Ct[Dt++] = Na, Na = e;
    var l = Ft;
    e = $t;
    var n = 32 - yt(l) - 1;
    l &= ~(1 << n), a += 1;
    var u = 32 - yt(t) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (l & (1 << i) - 1).toString(32), l >>= i, n -= i, Ft = 1 << 32 - yt(t) + n | a << n | l, $t = u + e;
    } else
      Ft = 1 << u | a << n | l, $t = e;
  }
  function Yu(e) {
    e.return !== null && (ga(e, 1), Ff(e, 1, 0));
  }
  function Cc(e) {
    for (; e === Bu; )
      Bu = Gl[--Xl], Gl[Xl] = null, Cn = Gl[--Xl], Gl[Xl] = null;
    for (; e === Na; )
      Na = Ct[--Dt], Ct[Dt] = null, $t = Ct[--Dt], Ct[Dt] = null, Ft = Ct[--Dt], Ct[Dt] = null;
  }
  function $f(e, t) {
    Ct[Dt++] = Ft, Ct[Dt++] = $t, Ct[Dt++] = Na, Ft = t.id, $t = t.overflow, Na = e;
  }
  var Xe = null, _e = null, I = !1, Aa = null, Ut = !1, Dc = Error(s(519));
  function Oa(e) {
    var t = Error(
      s(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Dn(wt(t, e)), Dc;
  }
  function Wf(e) {
    var t = e.stateNode, a = e.type, l = e.memoizedProps;
    switch (t[ke] = e, t[ct] = l, a) {
      case "dialog":
        te("cancel", t), te("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        te("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < tu.length; a++)
          te(tu[a], t);
        break;
      case "source":
        te("error", t);
        break;
      case "img":
      case "image":
      case "link":
        te("error", t), te("load", t);
        break;
      case "details":
        te("toggle", t);
        break;
      case "input":
        te("invalid", t), of(
          t,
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
        te("invalid", t);
        break;
      case "textarea":
        te("invalid", t), sf(t, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || l.suppressHydrationWarning === !0 || yg(t.textContent, a) ? (l.popover != null && (te("beforetoggle", t), te("toggle", t)), l.onScroll != null && te("scroll", t), l.onScrollEnd != null && te("scrollend", t), l.onClick != null && (t.onclick = Jt), t = !0) : t = !1, t || Oa(e, !0);
  }
  function Gu(e) {
    for (Xe = e.return; Xe; )
      switch (Xe.tag) {
        case 5:
        case 31:
        case 13:
          Ut = !1;
          return;
        case 27:
        case 3:
          Ut = !0;
          return;
        default:
          Xe = Xe.return;
      }
  }
  function Ql(e) {
    if (e !== Xe) return !1;
    if (!I) return Gu(e), I = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || oo(e.type, e.memoizedProps)), a = !a), a && _e && Oa(e), Gu(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      _e = qg(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      _e = qg(e);
    } else
      t === 27 ? (t = _e, La(e.type) ? (e = bo, bo = null, _e = e) : _e = t) : _e = Xe ? Ht(e.stateNode.nextSibling) : null;
    return !0;
  }
  function il() {
    _e = Xe = null, I = !1;
  }
  function Uc() {
    var e = Aa;
    return e !== null && (st === null ? st = e : st.push.apply(
      st,
      e
    ), Aa = null), e;
  }
  function Dn(e) {
    Aa === null ? Aa = [e] : Aa.push(e);
  }
  var Rc = kt(null), cl = null, ma = null;
  function Ma(e, t, a) {
    Se(Rc, t._currentValue), t._currentValue = a;
  }
  function ha(e) {
    e._currentValue = Rc.current, Le(Rc);
  }
  function Xu(e, t, a) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function Hc(e, t, a, l) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var i = n.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var o = u;
          u = n;
          for (var f = 0; f < t.length; f++)
            if (o.context === t[f]) {
              u.lanes |= a, o = u.alternate, o !== null && (o.lanes |= a), Xu(
                u.return,
                a,
                e
              ), l || (i = null);
              break e;
            }
          u = o.next;
        }
      } else if (n.tag === 18) {
        if (i = n.return, i === null) throw Error(s(341));
        i.lanes |= a, u = i.alternate, u !== null && (u.lanes |= a), Xu(i, a, e), i = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= a, i = n.alternate, i !== null && (i.lanes |= a), Xu(
          n.return,
          a,
          e
        ), i = n.child, i = i !== null ? i.sibling : null) : i = n.child;
      if (i !== null) i.return = n;
      else
        for (i = n; i !== null; ) {
          if (i === e) {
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
  function rl(e, t, a, l) {
    e = null;
    for (var n = t, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var i = n.alternate;
        if (i === null) throw Error(s(387));
        if (i = i.memoizedProps, i !== null) {
          var o = n.type;
          xt(n.pendingProps.value, i.value) || (e !== null ? e.push(o) : e = [o]);
        }
      } else if (n === mu.current) {
        if (i = n.alternate, i === null) throw Error(s(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(mn) : e = [mn]);
      }
      n = n.return;
    }
    return e !== null && Hc(
      t,
      e,
      a,
      l
    ), t.flags |= 262144, e !== null;
  }
  function Qu(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!xt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function ol(e) {
    cl = e, ma = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Ke(e) {
    return If(cl, e);
  }
  function Zu(e, t) {
    return cl === null && ol(e), If(e, t);
  }
  function If(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, ma === null) {
      if (e === null) throw Error(s(308));
      ma = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else ma = ma.next = t;
    return a;
  }
  var n0 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(a, l) {
        e.push(l);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(a) {
        return a();
      });
    };
  }, u0 = r.unstable_scheduleCallback, i0 = r.unstable_NormalPriority, De = {
    $$typeof: Ce,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function qc() {
    return {
      controller: new n0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Un(e) {
    e.refCount--, e.refCount === 0 && u0(i0, function() {
      e.controller.abort();
    });
  }
  function Pf(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var a = e.transitionTypes;
      for (a === null && (a = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var l = t[e];
        a.indexOf(l) === -1 && a.push(l);
      }
    }
  }
  var Rn = null;
  function c0(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Hn = null, Bc = 0, fl = 0, Zl = null;
  function r0(e, t) {
    if (Hn === null) {
      var a = Hn = [];
      Bc = 0, fl = eo(), Zl = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return Bc++, t.then(es, es), t;
  }
  function es() {
    if (--Bc === 0 && (Rn = null, Hn !== null)) {
      Zl !== null && (Zl.status = "fulfilled");
      var e = Hn;
      Hn = null, fl = 0, Zl = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function o0(e, t) {
    var a = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        a.push(n);
      }
    };
    return e.then(
      function() {
        l.status = "fulfilled", l.value = t;
        for (var n = 0; n < a.length; n++) (0, a[n])(t);
      },
      function(n) {
        for (l.status = "rejected", l.reason = n, n = 0; n < a.length; n++)
          (0, a[n])(void 0);
      }
    ), l;
  }
  var ts = Y.S;
  Y.S = function(e, t) {
    if (Kd = pt(), typeof t == "object" && t !== null && typeof t.then == "function" && r0(e, t), Rn !== null)
      for (var a = rn; a !== null; )
        Pf(a, Rn), a = a.next;
    if (a = e.types, a !== null) {
      for (var l = rn; l !== null; )
        Pf(l, a), l = l.next;
      if (fl !== 0) {
        l = Rn, l === null && (l = Rn = []);
        for (var n = 0; n < a.length; n++) {
          var u = a[n];
          l.indexOf(u) === -1 && l.push(u);
        }
      }
    }
    ts !== null && ts(e, t);
  };
  var sl = kt(null);
  function Yc() {
    var e = sl.current;
    return e !== null ? e : ze.pooledCache;
  }
  function Vu(e, t) {
    t === null ? Se(sl, sl.current) : Se(sl, t.pool);
  }
  function as() {
    var e = Yc();
    return e === null ? null : { parent: De._currentValue, pool: e };
  }
  var Vl = Error(s(460)), Gc = Error(s(474)), Lu = Error(s(542)), ku = { then: function() {
  } };
  function ls(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function ns(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(Jt, Jt), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, is(e), e === void 0 && !("reason" in t) ? Error(s(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Jt, Jt);
        else {
          if (e = ze, e !== null && 100 < e.shellSuspendCounter)
            throw Error(s(482));
          e = t, e.status = "pending", e.then(
            function(l) {
              if (t.status === "pending") {
                var n = t;
                n.status = "fulfilled", n.value = l;
              }
            },
            function(l) {
              if (t.status === "pending") {
                var n = t;
                n.status = "rejected", n.reason = l;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, is(e), e;
        }
        throw gl = t, Vl;
    }
  }
  function dl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (gl = a, Vl) : a;
    }
  }
  var gl = null;
  function us() {
    if (gl === null) throw Error(s(459));
    var e = gl;
    return gl = null, e;
  }
  function is(e) {
    if (e === Vl || e === Lu)
      throw Error(s(483));
  }
  var Ll = null, qn = 0;
  function Ku(e) {
    var t = qn;
    return qn += 1, Ll === null && (Ll = []), ns(Ll, e, t);
  }
  function wa(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Ju(e, t) {
    throw t.$$typeof === ie ? Error(s(525)) : (e = Object.prototype.toString.call(t), Error(
      s(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function cs(e) {
    function t(h, g) {
      if (e) {
        var v = h.deletions;
        v === null ? (h.deletions = [g], h.flags |= 16) : v.push(g);
      }
    }
    function a(h, g) {
      if (!e) return null;
      for (; g !== null; )
        t(h, g), g = g.sibling;
      return null;
    }
    function l(h) {
      for (var g = /* @__PURE__ */ new Map(); h !== null; )
        h.key === null ? g.set(h.index, h) : g.set(h.key, h), h = h.sibling;
      return g;
    }
    function n(h, g) {
      return h = da(h, g), h.index = 0, h.sibling = null, h;
    }
    function u(h, g, v) {
      return h.index = v, e ? (v = h.alternate, v !== null ? (v = v.index, v < g ? (h.flags |= 2, g) : v) : (h.flags |= 134217730, g)) : (h.flags |= 1048576, g);
    }
    function i(h) {
      return e && h.alternate === null && (h.flags |= 134217730), h;
    }
    function o(h, g, v, T) {
      return g === null || g.tag !== 6 ? (g = Mc(v, h.mode, T), g.return = h, g) : (g = n(g, v), g.return = h, g);
    }
    function f(h, g, v, T) {
      var R = v.type;
      return R === it ? (h = z(
        h,
        g,
        v.props.children,
        T,
        v.key
      ), wa(h, v), h) : g !== null && (g.elementType === R || typeof R == "object" && R !== null && R.$$typeof === P && dl(R) === g.type) ? (g = n(g, v.props), wa(g, v), g.return = h, g) : (g = qu(
        v.type,
        v.key,
        v.props,
        null,
        h.mode,
        T
      ), wa(g, v), g.return = h, g);
    }
    function p(h, g, v, T) {
      return g === null || g.tag !== 4 || g.stateNode.containerInfo !== v.containerInfo || g.stateNode.implementation !== v.implementation ? (g = wc(v, h.mode, T), g.return = h, g) : (g = n(g, v.children || []), g.return = h, g);
    }
    function z(h, g, v, T, R) {
      return g === null || g.tag !== 7 ? (g = ul(
        v,
        h.mode,
        T,
        R
      ), g.return = h, g) : (g = n(g, v), g.return = h, g);
    }
    function E(h, g, v) {
      if (typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint")
        return g = Mc(
          "" + g,
          h.mode,
          v
        ), g.return = h, g;
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case mt:
            return v = qu(
              g.type,
              g.key,
              g.props,
              null,
              h.mode,
              v
            ), wa(v, g), v.return = h, v;
          case Pe:
            return g = wc(
              g,
              h.mode,
              v
            ), g.return = h, g;
          case P:
            return g = dl(g), E(h, g, v);
        }
        if (de(g) || q(g))
          return g = ul(
            g,
            h.mode,
            v,
            null
          ), g.return = h, g;
        if (typeof g.then == "function")
          return E(h, Ku(g), v);
        if (g.$$typeof === Ce)
          return E(
            h,
            Zu(h, g),
            v
          );
        Ju(h, g);
      }
      return null;
    }
    function m(h, g, v, T) {
      var R = g !== null ? g.key : null;
      if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
        return R !== null ? null : o(h, g, "" + v, T);
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case mt:
            return v.key === R ? f(h, g, v, T) : null;
          case Pe:
            return v.key === R ? p(h, g, v, T) : null;
          case P:
            return v = dl(v), m(h, g, v, T);
        }
        if (de(v) || q(v))
          return R !== null ? null : z(h, g, v, T, null);
        if (typeof v.then == "function")
          return m(
            h,
            g,
            Ku(v),
            T
          );
        if (v.$$typeof === Ce)
          return m(
            h,
            g,
            Zu(h, v),
            T
          );
        Ju(h, v);
      }
      return null;
    }
    function y(h, g, v, T, R) {
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return h = h.get(v) || null, o(g, h, "" + T, R);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case mt:
            return h = h.get(
              T.key === null ? v : T.key
            ) || null, f(g, h, T, R);
          case Pe:
            return h = h.get(
              T.key === null ? v : T.key
            ) || null, p(g, h, T, R);
          case P:
            return T = dl(T), y(
              h,
              g,
              v,
              T,
              R
            );
        }
        if (de(T) || q(T))
          return h = h.get(v) || null, z(g, h, T, R, null);
        if (typeof T.then == "function")
          return y(
            h,
            g,
            v,
            Ku(T),
            R
          );
        if (T.$$typeof === Ce)
          return y(
            h,
            g,
            v,
            Zu(g, T),
            R
          );
        Ju(g, T);
      }
      return null;
    }
    function C(h, g, v, T) {
      for (var R = null, ue = null, G = g, V = g = 0, He = null; G !== null && V < v.length; V++) {
        G.index > V ? (He = G, G = null) : He = G.sibling;
        var ce = m(
          h,
          G,
          v[V],
          T
        );
        if (ce === null) {
          G === null && (G = He);
          break;
        }
        e && G && ce.alternate === null && t(h, G), g = u(ce, g, V), ue === null ? R = ce : ue.sibling = ce, ue = ce, G = He;
      }
      if (V === v.length)
        return a(h, G), I && ga(h, V), R;
      if (G === null) {
        for (; V < v.length; V++)
          G = E(h, v[V], T), G !== null && (g = u(
            G,
            g,
            V
          ), ue === null ? R = G : ue.sibling = G, ue = G);
        return I && ga(h, V), R;
      }
      for (G = l(G); V < v.length; V++)
        He = y(
          G,
          h,
          V,
          v[V],
          T
        ), He !== null && (e && (ce = He.alternate, ce !== null && G.delete(ce.key === null ? V : ce.key)), g = u(
          He,
          g,
          V
        ), ue === null ? R = He : ue.sibling = He, ue = He);
      return e && G.forEach(function($a) {
        return t(h, $a);
      }), I && ga(h, V), R;
    }
    function H(h, g, v, T) {
      if (v == null) throw Error(s(151));
      for (var R = null, ue = null, G = g, V = g = 0, He = null, ce = v.next(); G !== null && !ce.done; V++, ce = v.next()) {
        G.index > V ? (He = G, G = null) : He = G.sibling;
        var $a = m(h, G, ce.value, T);
        if ($a === null) {
          G === null && (G = He);
          break;
        }
        e && G && $a.alternate === null && t(h, G), g = u($a, g, V), ue === null ? R = $a : ue.sibling = $a, ue = $a, G = He;
      }
      if (ce.done)
        return a(h, G), I && ga(h, V), R;
      if (G === null) {
        for (; !ce.done; V++, ce = v.next())
          ce = E(h, ce.value, T), ce !== null && (g = u(ce, g, V), ue === null ? R = ce : ue.sibling = ce, ue = ce);
        return I && ga(h, V), R;
      }
      for (G = l(G); !ce.done; V++, ce = v.next())
        ce = y(G, h, V, ce.value, T), ce !== null && (e && (He = ce.alternate, He !== null && G.delete(
          He.key === null ? V : He.key
        )), g = u(ce, g, V), ue === null ? R = ce : ue.sibling = ce, ue = ce);
      return e && G.forEach(function(Zp) {
        return t(h, Zp);
      }), I && ga(h, V), R;
    }
    function $(h, g, v, T) {
      if (typeof v == "object" && v !== null && v.type === it && v.key === null && v.props.ref === void 0 && (v = v.props.children), typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case mt:
            e: {
              for (var R = v.key; g !== null; ) {
                if (g.key === R) {
                  if (R = v.type, R === it) {
                    if (g.tag === 7) {
                      a(
                        h,
                        g.sibling
                      ), T = n(
                        g,
                        v.props.children
                      ), wa(T, v), T.return = h, h = T;
                      break e;
                    }
                  } else if (g.elementType === R || typeof R == "object" && R !== null && R.$$typeof === P && dl(R) === g.type) {
                    a(
                      h,
                      g.sibling
                    ), T = n(g, v.props), wa(T, v), T.return = h, h = T;
                    break e;
                  }
                  a(h, g);
                  break;
                } else t(h, g);
                g = g.sibling;
              }
              v.type === it ? (T = ul(
                v.props.children,
                h.mode,
                T,
                v.key
              ), wa(T, v), T.return = h, h = T) : (T = qu(
                v.type,
                v.key,
                v.props,
                null,
                h.mode,
                T
              ), wa(T, v), T.return = h, h = T);
            }
            return i(h);
          case Pe:
            e: {
              for (R = v.key; g !== null; ) {
                if (g.key === R)
                  if (g.tag === 4 && g.stateNode.containerInfo === v.containerInfo && g.stateNode.implementation === v.implementation) {
                    a(
                      h,
                      g.sibling
                    ), T = n(g, v.children || []), T.return = h, h = T;
                    break e;
                  } else {
                    a(h, g);
                    break;
                  }
                else t(h, g);
                g = g.sibling;
              }
              T = wc(v, h.mode, T), T.return = h, h = T;
            }
            return i(h);
          case P:
            return v = dl(v), $(
              h,
              g,
              v,
              T
            );
        }
        if (de(v))
          return C(
            h,
            g,
            v,
            T
          );
        if (q(v)) {
          if (R = q(v), typeof R != "function") throw Error(s(150));
          return v = R.call(v), H(
            h,
            g,
            v,
            T
          );
        }
        if (typeof v.then == "function")
          return $(
            h,
            g,
            Ku(v),
            T
          );
        if (v.$$typeof === Ce)
          return $(
            h,
            g,
            Zu(h, v),
            T
          );
        Ju(h, v);
      }
      return typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint" ? (v = "" + v, g !== null && g.tag === 6 ? (a(h, g.sibling), T = n(g, v), T.return = h, h = T) : (a(h, g), T = Mc(v, h.mode, T), T.return = h, h = T), i(h)) : a(h, g);
    }
    return function(h, g, v, T) {
      try {
        qn = 0;
        var R = $(
          h,
          g,
          v,
          T
        );
        return Ll = null, R;
      } catch (G) {
        if (G === Vl || G === Lu) throw G;
        var ue = rt(29, G, null, h.mode);
        return ue.lanes = T, ue.return = h, ue;
      } finally {
      }
    };
  }
  var ml = cs(!0), rs = cs(!1), Ca = !1;
  function Xc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Qc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Da(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Ua(e, t, a) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (ge & 2) !== 0) {
      var n = l.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), l.pending = t, t = Hu(e), Lf(e, null, a), t;
    }
    return Ru(e, l, t, a), Hu(e);
  }
  function Bn(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, Jo(e, a);
    }
  }
  function Zc(e, t) {
    var a = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var n = null, u = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var i = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          u === null ? n = u = i : u = u.next = i, a = a.next;
        } while (a !== null);
        u === null ? n = u = t : u = u.next = t;
      } else n = u = t;
      a = {
        baseState: l.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
  }
  var Vc = !1;
  function Yn() {
    if (Vc) {
      var e = Zl;
      if (e !== null) throw e;
    }
  }
  function Gn(e, t, a, l) {
    Vc = !1;
    var n = e.updateQueue;
    Ca = !1;
    var u = n.firstBaseUpdate, i = n.lastBaseUpdate, o = n.shared.pending;
    if (o !== null) {
      n.shared.pending = null;
      var f = o, p = f.next;
      f.next = null, i === null ? u = p : i.next = p, i = f;
      var z = e.alternate;
      z !== null && (z = z.updateQueue, o = z.lastBaseUpdate, o !== i && (o === null ? z.firstBaseUpdate = p : o.next = p, z.lastBaseUpdate = f));
    }
    if (u !== null) {
      var E = n.baseState;
      i = 0, z = p = f = null, o = u;
      do {
        var m = o.lane & -536870913, y = m !== o.lane;
        if (y ? (ne & m) === m : (l & m) === m) {
          m !== 0 && m === fl && (Vc = !0), z !== null && (z = z.next = {
            lane: 0,
            tag: o.tag,
            payload: o.payload,
            callback: null,
            next: null
          });
          e: {
            var C = e, H = o;
            m = t;
            var $ = a;
            switch (H.tag) {
              case 1:
                if (C = H.payload, typeof C == "function") {
                  E = C.call($, E, m);
                  break e;
                }
                E = C;
                break e;
              case 3:
                C.flags = C.flags & -65537 | 128;
              case 0:
                if (C = H.payload, m = typeof C == "function" ? C.call($, E, m) : C, m == null) break e;
                E = J({}, E, m);
                break e;
              case 2:
                Ca = !0;
            }
          }
          m = o.callback, m !== null && (e.flags |= 64, y && (e.flags |= 8192), y = n.callbacks, y === null ? n.callbacks = [m] : y.push(m));
        } else
          y = {
            lane: m,
            tag: o.tag,
            payload: o.payload,
            callback: o.callback,
            next: null
          }, z === null ? (p = z = y, f = E) : z = z.next = y, i |= m;
        if (o = o.next, o === null) {
          if (o = n.shared.pending, o === null)
            break;
          y = o, o = y.next, y.next = null, n.lastBaseUpdate = y, n.shared.pending = null;
        }
      } while (!0);
      z === null && (f = E), n.baseState = f, n.firstBaseUpdate = p, n.lastBaseUpdate = z, u === null && (n.shared.lanes = 0), Xa |= i, e.lanes = i, e.memoizedState = E;
    }
  }
  function os(e, t) {
    if (typeof e != "function")
      throw Error(s(191, e));
    e.call(t);
  }
  function fs(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        os(a[e], t);
  }
  var Ra = kt(null), Fu = kt(0);
  function ss(e, t) {
    e = xa, Se(Fu, e), Se(Ra, t), xa = e | t.baseLanes;
  }
  function Lc() {
    Se(Fu, xa), Se(Ra, Ra.current);
  }
  function kc() {
    xa = Fu.current, Le(Ra), Le(Fu);
  }
  var Je = kt(null), et = null;
  function Ha(e) {
    var t = e.alternate;
    Se(Fe, Fe.current & 1), Se(Je, e), et === null && (t === null || Ra.current !== null || t.memoizedState !== null) && (et = e);
  }
  function Kc(e) {
    Se(Fe, Fe.current), Se(Je, e), et === null && (et = e);
  }
  function ds(e) {
    e.tag === 22 ? (Se(Fe, Fe.current), Se(Je, e), et === null && (et = e)) : qa();
  }
  function qa() {
    Se(Fe, Fe.current), Se(Je, Je.current);
  }
  function zt(e) {
    Le(Je), et === e && (et = null), Le(Fe);
  }
  var Fe = kt(0);
  function Xn(e, t) {
    Se(Je, Je.current), Se(Fe, t);
  }
  function Jc(e) {
    Le(Fe), Le(Je), et === e && (et = null);
  }
  function $u(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || vo(a) || yo(a)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var pa = 0, F = null, xe = null, Ue = null, Wu = !1, kl = !1, hl = !1, Iu = 0, Qn = 0, Kl = null, f0 = 0;
  function Oe() {
    throw Error(s(321));
  }
  function Fc(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!xt(e[a], t[a])) return !1;
    return !0;
  }
  function $c(e, t, a, l, n, u) {
    return pa = u, F = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Y.H = e === null || e.memoizedState === null ? Fs : $s, hl = !1, u = a(l, n), hl = !1, kl && (u = ms(
      t,
      a,
      l,
      n
    )), gs(e), u;
  }
  function gs(e) {
    Y.H = ui;
    var t = xe !== null && xe.next !== null;
    if (pa = 0, Ue = xe = F = null, Wu = !1, Qn = 0, Kl = null, t) throw Error(s(300));
    e === null || Re || (e = e.dependencies, e !== null && Qu(e) && (Re = !0));
  }
  function ms(e, t, a, l) {
    F = e;
    var n = 0;
    do {
      if (kl && (Kl = null), Qn = 0, kl = !1, 25 <= n) throw Error(s(301));
      if (n += 1, Ue = xe = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      Y.H = y0, u = t(a, l);
    } while (kl);
    return u;
  }
  function s0() {
    var e = Y.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Zn(t) : t, e = e.useState()[0], (xe !== null ? xe.memoizedState : null) !== e && (F.flags |= 1024), t;
  }
  function Wc() {
    var e = Iu !== 0;
    return Iu = 0, e;
  }
  function Ic(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function Pc(e) {
    if (Wu) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Wu = !1;
    }
    pa = 0, Ue = xe = F = null, kl = !1, Qn = Iu = 0, Kl = null;
  }
  function at() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ue === null ? F.memoizedState = Ue = e : Ue = Ue.next = e, Ue;
  }
  function we() {
    if (xe === null) {
      var e = F.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = xe.next;
    var t = Ue === null ? F.memoizedState : Ue.next;
    if (t !== null)
      Ue = t, xe = e;
    else {
      if (e === null)
        throw F.alternate === null ? Error(s(467)) : Error(s(310));
      xe = e, e = {
        memoizedState: xe.memoizedState,
        baseState: xe.baseState,
        baseQueue: xe.baseQueue,
        queue: xe.queue,
        next: null
      }, Ue === null ? F.memoizedState = Ue = e : Ue = Ue.next = e;
    }
    return Ue;
  }
  function Pu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Zn(e) {
    var t = Qn;
    return Qn += 1, Kl === null && (Kl = []), e = ns(Kl, e, t), t = F, (Ue === null ? t.memoizedState : Ue.next) === null && (t = t.alternate, Y.H = t === null || t.memoizedState === null ? Fs : $s), e;
  }
  function ei(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Zn(e);
      if (e.$$typeof === j) return;
      if (e.$$typeof === Ce) return Ke(e);
    }
    throw Error(s(438, String(e)));
  }
  function er(e) {
    var t = null, a = F.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var l = F.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = Pu(), F.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), l = 0; l < e; l++)
        a[l] = O;
    return t.index++, a;
  }
  function va(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function ti(e) {
    var t = we();
    return tr(t, xe, e);
  }
  function tr(e, t, a) {
    var l = e.queue;
    if (l === null) throw Error(s(311));
    l.lastRenderedReducer = a;
    var n = e.baseQueue, u = l.pending;
    if (u !== null) {
      if (n !== null) {
        var i = n.next;
        n.next = u.next, u.next = i;
      }
      t.baseQueue = n = u, l.pending = null;
    }
    if (u = e.baseState, n === null) e.memoizedState = u;
    else {
      t = n.next;
      var o = i = null, f = null, p = t, z = !1;
      do {
        var E = p.lane & -536870913;
        if (E !== p.lane ? (ne & E) === E : (pa & E) === E) {
          var m = p.revertLane;
          if (m === 0)
            f !== null && (f = f.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: p.action,
              hasEagerState: p.hasEagerState,
              eagerState: p.eagerState,
              next: null
            }), E === fl && (z = !0);
          else if ((pa & m) === m) {
            p = p.next, m === fl && (z = !0);
            continue;
          } else
            E = {
              lane: 0,
              revertLane: p.revertLane,
              gesture: null,
              action: p.action,
              hasEagerState: p.hasEagerState,
              eagerState: p.eagerState,
              next: null
            }, f === null ? (o = f = E, i = u) : f = f.next = E, F.lanes |= m, Xa |= m;
          E = p.action, hl && a(u, E), u = p.hasEagerState ? p.eagerState : a(u, E);
        } else
          m = {
            lane: E,
            revertLane: p.revertLane,
            gesture: p.gesture,
            action: p.action,
            hasEagerState: p.hasEagerState,
            eagerState: p.eagerState,
            next: null
          }, f === null ? (o = f = m, i = u) : f = f.next = m, F.lanes |= E, Xa |= E;
        p = p.next;
      } while (p !== null && p !== t);
      if (f === null ? i = u : f.next = o, !xt(u, e.memoizedState) && (Re = !0, z && (a = Zl, a !== null)))
        throw a;
      e.memoizedState = u, e.baseState = i, e.baseQueue = f, l.lastRenderedState = u;
    }
    return n === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function ar(e) {
    var t = we(), a = t.queue;
    if (a === null) throw Error(s(311));
    a.lastRenderedReducer = e;
    var l = a.dispatch, n = a.pending, u = t.memoizedState;
    if (n !== null) {
      a.pending = null;
      var i = n = n.next;
      do
        u = e(u, i.action), i = i.next;
      while (i !== n);
      xt(u, t.memoizedState) || (Re = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), a.lastRenderedState = u;
    }
    return [u, l];
  }
  function hs(e, t, a) {
    var l = F, n = we(), u = I;
    if (u) {
      if (a === void 0) throw Error(s(407));
      a = a();
    } else a = t();
    var i = !xt(
      (xe || n).memoizedState,
      a
    );
    if (i && (n.memoizedState = a, Re = !0), n = n.queue, ur(ys.bind(null, l, n, e), [
      e
    ]), e = n.getSnapshot !== t || i || Ue !== null && (Ue.memoizedState.tag & 1) !== 0, Jl(
      e ? 9 : 8,
      { destroy: void 0 },
      vs.bind(null, l, n, a, t),
      null
    ), e) {
      if (l.flags |= 2048, ze === null) throw Error(s(349));
      u || (pa & 127) !== 0 || ps(l, t, a);
    }
    return a;
  }
  function ps(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = F.updateQueue, t === null ? (t = Pu(), F.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function vs(e, t, a, l) {
    t.value = a, t.getSnapshot = l, bs(t) && xs(e);
  }
  function ys(e, t, a) {
    return a(function() {
      bs(t) && xs(e);
    });
  }
  function bs(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !xt(e, a);
    } catch {
      return !0;
    }
  }
  function xs(e) {
    var t = nl(e, 2);
    t !== null && dt(t, e, 2);
  }
  function lr(e) {
    var t = at();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), hl) {
        Ta(!0);
        try {
          a();
        } finally {
          Ta(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: va,
      lastRenderedState: e
    }, t;
  }
  function zs(e, t, a, l) {
    return e.baseState = a, tr(
      e,
      xe,
      typeof l == "function" ? l : va
    );
  }
  function d0(e, t, a, l, n) {
    if (ni(e)) throw Error(s(485));
    if (e = t.action, e !== null) {
      var u = {
        payload: n,
        action: e,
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
      Y.T !== null ? a(!0) : u.isTransition = !1, l(u), a = t.pending, a === null ? (u.next = t.pending = u, Ss(t, u)) : (u.next = a.next, t.pending = a.next = u);
    }
  }
  function Ss(e, t) {
    var a = t.action, l = t.payload, n = e.state;
    if (t.isTransition) {
      var u = Y.T, i = {};
      i.types = u !== null ? u.types : null, Y.T = i;
      try {
        var o = a(n, l), f = Y.S;
        f !== null && f(i, o), _s(e, t, o);
      } catch (p) {
        nr(e, t, p);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), Y.T = u;
      }
    } else
      try {
        u = a(n, l), _s(e, t, u);
      } catch (p) {
        nr(e, t, p);
      }
  }
  function _s(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        Ts(e, t, l);
      },
      function(l) {
        return nr(e, t, l);
      }
    ) : Ts(e, t, a);
  }
  function Ts(e, t, a) {
    t.status = "fulfilled", t.value = a, Es(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, Ss(e, a)));
  }
  function nr(e, t, a) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = a, Es(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function Es(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function js(e, t) {
    return t;
  }
  function Ns(e, t) {
    if (I) {
      var a = ze.formState;
      if (a !== null) {
        e: {
          var l = F;
          if (I) {
            if (_e) {
              t: {
                for (var n = _e, u = Ut; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break t;
                  }
                  if (n = Ht(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                _e = Ht(
                  n.nextSibling
                ), l = n.data === "F!";
                break e;
              }
            }
            Oa(l);
          }
          l = !1;
        }
        l && (t = a[0]);
      }
    }
    return a = at(), a.memoizedState = a.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: js,
      lastRenderedState: t
    }, a.queue = l, a = ks.bind(
      null,
      F,
      l
    ), l.dispatch = a, l = lr(!1), u = fr.bind(
      null,
      F,
      !1,
      l.queue
    ), l = at(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = n, a = d0.bind(
      null,
      F,
      n,
      u,
      a
    ), n.dispatch = a, l.memoizedState = e, [t, a, !1];
  }
  function As(e) {
    var t = we();
    return Os(t, xe, e);
  }
  function Os(e, t, a) {
    if (t = tr(
      e,
      t,
      js
    )[0], e = ti(va)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = Zn(t);
      } catch (i) {
        throw i === Vl ? Lu : i;
      }
    else l = t;
    t = we();
    var n = t.queue, u = n.dispatch;
    return a !== t.memoizedState && (F.flags |= 2048, Jl(
      9,
      { destroy: void 0 },
      g0.bind(null, n, a),
      null
    )), [l, u, e];
  }
  function g0(e, t) {
    e.action = t;
  }
  function Ms(e) {
    var t = we(), a = xe;
    if (a !== null)
      return Os(t, a, e);
    we(), t = t.memoizedState, a = we();
    var l = a.queue.dispatch;
    return a.memoizedState = e, [t, l, !1];
  }
  function Jl(e, t, a, l) {
    return e = { tag: e, create: a, deps: l, inst: t, next: null }, t = F.updateQueue, t === null && (t = Pu(), F.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (l = a.next, a.next = e, e.next = l, t.lastEffect = e), e;
  }
  function ws() {
    return we().memoizedState;
  }
  function ai(e, t, a, l) {
    var n = at();
    F.flags |= e, n.memoizedState = Jl(
      1 | t,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function li(e, t, a, l) {
    var n = we();
    l = l === void 0 ? null : l;
    var u = n.memoizedState.inst;
    xe !== null && l !== null && Fc(l, xe.memoizedState.deps) ? n.memoizedState = Jl(t, u, a, l) : (F.flags |= e, n.memoizedState = Jl(
      1 | t,
      u,
      a,
      l
    ));
  }
  function Cs(e, t) {
    ai(8390656, 8, e, t);
  }
  function ur(e, t) {
    li(2048, 8, e, t);
  }
  function m0(e) {
    F.flags |= 4;
    var t = F.updateQueue;
    if (t === null)
      t = Pu(), F.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function Ds(e) {
    var t = we().memoizedState;
    return m0({ ref: t, nextImpl: e }), function() {
      if ((ge & 2) !== 0) throw Error(s(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Us(e, t) {
    return li(4, 2, e, t);
  }
  function Rs(e, t) {
    return li(4, 4, e, t);
  }
  function Hs(e, t) {
    if (typeof t == "function") {
      e = e();
      var a = t(e);
      return function() {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function qs(e, t, a) {
    a = a != null ? a.concat([e]) : null, li(4, 4, Hs.bind(null, t, e), a);
  }
  function ir() {
  }
  function Bs(e, t) {
    var a = we();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    return t !== null && Fc(t, l[1]) ? l[0] : (a.memoizedState = [e, t], e);
  }
  function Ys(e, t) {
    var a = we();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    if (t !== null && Fc(t, l[1]))
      return l[0];
    if (l = e(), hl) {
      Ta(!0);
      try {
        e();
      } finally {
        Ta(!1);
      }
    }
    return a.memoizedState = [l, t], l;
  }
  function cr(e, t, a) {
    return a === void 0 || (pa & 1073741824) !== 0 && (ne & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = Fd(), F.lanes |= e, Xa |= e, a);
  }
  function Gs(e, t, a, l) {
    return xt(a, t) ? a : Ra.current !== null ? (e = cr(e, a, l), xt(e, t) || (Re = !0), e) : (pa & 106) === 0 || (pa & 1073741824) !== 0 && (ne & 261930) === 0 ? (Re = !0, e.memoizedState = a) : (e = Fd(), F.lanes |= e, Xa |= e, t);
  }
  function Xs(e, t, a, l, n) {
    var u = L.p;
    L.p = u !== 0 && 8 > u ? u : 8;
    var i = Y.T, o = {};
    o.types = i !== null ? i.types : null, Y.T = o, fr(e, !1, t, a);
    try {
      var f = n(), p = Y.S;
      if (p !== null && p(o, f), f !== null && typeof f == "object" && typeof f.then == "function") {
        var z = o0(
          f,
          l
        );
        Vn(
          e,
          t,
          z,
          Et(e)
        );
      } else
        Vn(
          e,
          t,
          l,
          Et(e)
        );
    } catch (E) {
      Vn(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: E },
        Et()
      );
    } finally {
      L.p = u, i !== null && o.types !== null && (i.types = o.types), Y.T = i;
    }
  }
  function h0() {
  }
  function rr(e, t, a, l) {
    if (e.tag !== 5) throw Error(s(476));
    var n = Qs(e).queue;
    Xs(
      e,
      n,
      t,
      ia,
      a === null ? h0 : function() {
        return Zs(e), a(l);
      }
    );
  }
  function Qs(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ia,
      baseState: ia,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: va,
        lastRenderedState: ia
      },
      next: null
    };
    var a = {};
    return t.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: va,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Zs(e) {
    var t = Qs(e);
    t.next === null && (t = e.alternate.memoizedState), Vn(
      e,
      t.next.queue,
      {},
      Et()
    );
  }
  function or() {
    return Ke(mn);
  }
  function Vs() {
    return we().memoizedState;
  }
  function Ls() {
    return we().memoizedState;
  }
  function p0(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = Et();
          e = Da(a);
          var l = Ua(t, e, a);
          l !== null && (dt(l, t, a), Bn(l, t, a)), t = { cache: qc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function v0(e, t, a) {
    var l = Et();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ni(e) ? Ks(t, a) : (a = Ac(e, t, a, l), a !== null && (dt(a, e, l), Js(a, t, l)));
  }
  function ks(e, t, a) {
    var l = Et();
    Vn(e, t, a, l);
  }
  function Vn(e, t, a, l) {
    var n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ni(e)) Ks(t, n);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var i = t.lastRenderedState, o = u(i, a);
          if (n.hasEagerState = !0, n.eagerState = o, xt(o, i))
            return Ru(e, t, n, 0), ze === null && Uu(), !1;
        } catch {
        } finally {
        }
      if (a = Ac(e, t, n, l), a !== null)
        return dt(a, e, l), Js(a, t, l), !0;
    }
    return !1;
  }
  function fr(e, t, a, l) {
    if (l = {
      lane: 2,
      revertLane: eo(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ni(e)) {
      if (t) throw Error(s(479));
    } else
      t = Ac(
        e,
        a,
        l,
        2
      ), t !== null && dt(t, e, 2);
  }
  function ni(e) {
    var t = e.alternate;
    return e === F || t !== null && t === F;
  }
  function Ks(e, t) {
    kl = Wu = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function Js(e, t, a) {
    if ((a & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, Jo(e, a);
    }
  }
  var ui = {
    readContext: Ke,
    use: ei,
    useCallback: Oe,
    useContext: Oe,
    useEffect: Oe,
    useImperativeHandle: Oe,
    useLayoutEffect: Oe,
    useInsertionEffect: Oe,
    useMemo: Oe,
    useReducer: Oe,
    useRef: Oe,
    useState: Oe,
    useDebugValue: Oe,
    useDeferredValue: Oe,
    useTransition: Oe,
    useSyncExternalStore: Oe,
    useId: Oe,
    useHostTransitionStatus: Oe,
    useFormState: Oe,
    useActionState: Oe,
    useOptimistic: Oe,
    useMemoCache: Oe,
    useCacheRefresh: Oe,
    useEffectEvent: Oe
  }, Fs = {
    readContext: Ke,
    use: ei,
    useCallback: function(e, t) {
      return at().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Ke,
    useEffect: Cs,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, ai(
        4194308,
        4,
        Hs.bind(null, t, e),
        a
      );
    },
    useLayoutEffect: function(e, t) {
      return ai(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      ai(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = at();
      t = t === void 0 ? null : t;
      var l = e();
      if (hl) {
        Ta(!0);
        try {
          e();
        } finally {
          Ta(!1);
        }
      }
      return a.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, a) {
      var l = at();
      if (a !== void 0) {
        var n = a(t);
        if (hl) {
          Ta(!0);
          try {
            a(t);
          } finally {
            Ta(!1);
          }
        }
      } else n = t;
      return l.memoizedState = l.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, l.queue = e, e = e.dispatch = v0.bind(
        null,
        F,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = at();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = lr(e);
      var t = e.queue, a = ks.bind(null, F, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: ir,
    useDeferredValue: function(e, t) {
      var a = at();
      return cr(a, e, t);
    },
    useTransition: function() {
      var e = lr(!1);
      return e = Xs.bind(
        null,
        F,
        e.queue,
        !0,
        !1
      ), at().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var l = F, n = at();
      if (I) {
        if (a === void 0)
          throw Error(s(407));
        a = a();
      } else {
        if (a = t(), ze === null)
          throw Error(s(349));
        (ne & 127) !== 0 || ps(l, t, a);
      }
      n.memoizedState = a;
      var u = { value: a, getSnapshot: t };
      return n.queue = u, Cs(ys.bind(null, l, u, e), [
        e
      ]), l.flags |= 2048, Jl(
        9,
        { destroy: void 0 },
        vs.bind(
          null,
          l,
          u,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var e = at(), t = ze.identifierPrefix;
      if (I) {
        var a = $t, l = Ft;
        a = (l & ~(1 << 32 - yt(l) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = Iu++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = f0++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: or,
    useFormState: Ns,
    useActionState: Ns,
    useOptimistic: function(e) {
      var t = at();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = fr.bind(
        null,
        F,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: er,
    useCacheRefresh: function() {
      return at().memoizedState = p0.bind(
        null,
        F
      );
    },
    useEffectEvent: function(e) {
      var t = at(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((ge & 2) !== 0)
          throw Error(s(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, $s = {
    readContext: Ke,
    use: ei,
    useCallback: Bs,
    useContext: Ke,
    useEffect: ur,
    useImperativeHandle: qs,
    useInsertionEffect: Us,
    useLayoutEffect: Rs,
    useMemo: Ys,
    useReducer: ti,
    useRef: ws,
    useState: function() {
      return ti(va);
    },
    useDebugValue: ir,
    useDeferredValue: function(e, t) {
      var a = we();
      return Gs(
        a,
        xe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = ti(va)[0], t = we().memoizedState;
      return [
        typeof e == "boolean" ? e : Zn(e),
        t
      ];
    },
    useSyncExternalStore: hs,
    useId: Vs,
    useHostTransitionStatus: or,
    useFormState: As,
    useActionState: As,
    useOptimistic: function(e, t) {
      var a = we();
      return zs(a, xe, e, t);
    },
    useMemoCache: er,
    useCacheRefresh: Ls,
    useEffectEvent: Ds
  }, y0 = {
    readContext: Ke,
    use: ei,
    useCallback: Bs,
    useContext: Ke,
    useEffect: ur,
    useImperativeHandle: qs,
    useInsertionEffect: Us,
    useLayoutEffect: Rs,
    useMemo: Ys,
    useReducer: ar,
    useRef: ws,
    useState: function() {
      return ar(va);
    },
    useDebugValue: ir,
    useDeferredValue: function(e, t) {
      var a = we();
      return xe === null ? cr(a, e, t) : Gs(
        a,
        xe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = ar(va)[0], t = we().memoizedState;
      return [
        typeof e == "boolean" ? e : Zn(e),
        t
      ];
    },
    useSyncExternalStore: hs,
    useId: Vs,
    useHostTransitionStatus: or,
    useFormState: Ms,
    useActionState: Ms,
    useOptimistic: function(e, t) {
      var a = we();
      return xe !== null ? zs(a, xe, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: er,
    useCacheRefresh: Ls,
    useEffectEvent: Ds
  };
  function sr(e, t, a, l) {
    t = e.memoizedState, a = a(l, t), a = a == null ? t : J({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var dr = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var l = Et(), n = Da(l);
      n.payload = t, a != null && (n.callback = a), t = Ua(e, n, l), t !== null && (dt(t, e, l), Bn(t, e, l));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var l = Et(), n = Da(l);
      n.tag = 1, n.payload = t, a != null && (n.callback = a), t = Ua(e, n, l), t !== null && (dt(t, e, l), Bn(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = Et(), l = Da(a);
      l.tag = 2, t != null && (l.callback = t), t = Ua(e, l, a), t !== null && (dt(t, e, a), Bn(t, e, a));
    }
  };
  function Ws(e, t, a, l, n, u, i) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, i) : t.prototype && t.prototype.isPureReactComponent ? !Mn(a, l) || !Mn(n, u) : !0;
  }
  function Is(e, t, a, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, l), t.state !== e && dr.enqueueReplaceState(t, t.state, null);
  }
  function pl(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var l in t)
        l !== "ref" && (a[l] = t[l]);
    }
    if (e = e.defaultProps) {
      a === t && (a = J({}, a));
      for (var n in e)
        a[n] === void 0 && (a[n] = e[n]);
    }
    return a;
  }
  function Ps(e) {
    Du(e);
  }
  function ed(e) {
    console.error(e);
  }
  function td(e) {
    Du(e);
  }
  function ii(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function ad(e, t, a) {
    try {
      var l = e.onCaughtError;
      l(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function gr(e, t, a) {
    return a = Da(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      ii(e, t);
    }, a;
  }
  function ld(e) {
    return e = Da(e), e.tag = 3, e;
  }
  function nd(e, t, a, l) {
    var n = a.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = l.value;
      e.payload = function() {
        return n(u);
      }, e.callback = function() {
        ad(t, a, l);
      };
    }
    var i = a.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (e.callback = function() {
      ad(t, a, l), typeof n != "function" && (Qa === null ? Qa = /* @__PURE__ */ new Set([this]) : Qa.add(this));
      var o = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: o !== null ? o : ""
      });
    });
  }
  function b0(e, t, a, l, n) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = a.alternate, t !== null && rl(
        t,
        a,
        n,
        !0
      ), a = Je.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
          case 19:
            return et === null ? Ni() : a.alternate === null && Me === 0 && (Me = 3), a.flags &= -257, a.flags |= 65536, a.lanes = n, l === ku ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), Wr(e, l, n)), !1;
          case 22:
            return a.flags |= 65536, l === ku ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), Wr(e, l, n)), !1;
        }
        throw Error(s(435, a.tag));
      }
      return Wr(e, l, n), Ni(), !1;
    }
    if (I)
      return t = Je.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, l !== Dc && (e = Error(s(422), { cause: l }), Dn(wt(e, a)))) : (l !== Dc && (t = Error(s(423), {
        cause: l
      }), Dn(
        wt(t, a)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, l = wt(l, a), n = gr(
        e.stateNode,
        l,
        n
      ), Zc(e, n), Me !== 4 && (Me = 2)), !1;
    var u = Error(s(520), { cause: l });
    if (u = wt(u, a), In === null ? In = [u] : In.push(u), Me !== 4 && (Me = 2), t === null) return !0;
    l = wt(l, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = n & -n, a.lanes |= e, e = gr(a.stateNode, l, e), Zc(a, e), !1;
        case 1:
          if (t = a.type, u = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Qa === null || !Qa.has(u))))
            return a.flags |= 65536, n &= -n, a.lanes |= n, n = ld(n), nd(
              n,
              e,
              a,
              l
            ), Zc(a, n), !1;
          break;
        case 22:
          if (a.memoizedState !== null)
            return a.flags |= 65536, !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var mr = Error(s(461)), Re = !1;
  function Be(e, t, a, l) {
    t.child = e === null ? rs(t, null, a, l) : ml(
      t,
      e.child,
      a,
      l
    );
  }
  function ud(e, t, a, l, n) {
    a = a.render;
    var u = t.ref;
    if ("ref" in l) {
      var i = {};
      for (var o in l)
        o !== "ref" && (i[o] = l[o]);
    } else i = l;
    return ol(t), l = $c(
      e,
      t,
      a,
      i,
      u,
      n
    ), o = Wc(), e !== null && !Re ? (Ic(e, t, n), ya(e, t, n)) : (I && o && Yu(t), t.flags |= 1, Be(e, t, l, n), t.child);
  }
  function id(e, t, a, l, n) {
    if (e === null) {
      var u = a.type;
      return typeof u == "function" && !Oc(u) && u.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = u, cd(
        e,
        t,
        u,
        l,
        n
      )) : (e = qu(
        a.type,
        null,
        l,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !Sr(e, n)) {
      var i = u.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Mn, a(i, l) && e.ref === t.ref)
        return ya(e, t, n);
    }
    return t.flags |= 1, e = da(u, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function cd(e, t, a, l, n) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (Mn(u, l) && e.ref === t.ref)
        if (Re = !1, t.pendingProps = l = u, Sr(e, n))
          (e.flags & 131072) !== 0 && (Re = !0);
        else
          return t.lanes = e.lanes, ya(e, t, n);
    }
    return hr(
      e,
      t,
      a,
      l,
      n
    );
  }
  function rd(e, t, a, l) {
    var n = l.children, u = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | a : a, e !== null) {
          for (l = t.child = e.child, n = 0; l !== null; )
            n = n | l.lanes | l.childLanes, l = l.sibling;
          l = n & ~u;
        } else l = 0, t.child = null;
        return od(
          e,
          t,
          u,
          a,
          l
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Vu(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? ss(t, u) : Lc(), ds(t);
      else
        return l = t.lanes = 536870912, od(
          e,
          t,
          u !== null ? u.baseLanes | a : a,
          a,
          l
        );
    } else
      u !== null ? (Vu(t, u.cachePool), ss(t, u), qa(), t.memoizedState = null) : (e !== null && Vu(t, null), Lc(), qa());
    return Be(e, t, n, a), t.child;
  }
  function Ln(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function od(e, t, a, l, n) {
    var u = Yc();
    return u = u === null ? null : { parent: De._currentValue, pool: u }, t.memoizedState = {
      baseLanes: a,
      cachePool: u
    }, e !== null && Vu(t, null), Lc(), ds(t), e !== null && rl(e, t, l, !0), t.childLanes = n, null;
  }
  function ci(e, t) {
    return t = ri(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function fd(e, t, a) {
    return ml(t, e.child, null, a), e = ci(t, t.pendingProps), e.flags |= 2, zt(t), t.memoizedState = null, e;
  }
  function x0(e, t, a) {
    var l = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (I) {
        if (l.mode === "hidden")
          return e = ci(t, l), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Ln(null, e);
        if (Kc(t), (e = _e) ? (e = Hg(
          e,
          Ut
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Na !== null ? { id: Ft, overflow: $t } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Kf(e), a.return = t, t.child = a, Xe = t, _e = null)) : e = null, e === null) throw Oa(t);
        return t.lanes = 536870912, null;
      }
      return ci(t, l);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if (Kc(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = fd(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(s(558));
      else if (Re || rl(e, t, a, !1), n = (a & e.childLanes) !== 0, Re || n) {
        if (Ra.current === null) {
          if (l = ze, l !== null && (i = Fo(l, a), i !== 0 && i !== u.retryLane))
            throw u.retryLane = i, nl(e, i), dt(l, e, i), mr;
          Ni();
        }
        t = fd(
          e,
          t,
          a
        );
      } else
        e = u.treeContext, _e = Ht(i.nextSibling), Xe = t, I = !0, Aa = null, Ut = !1, e !== null && $f(t, e), t = ci(t, l), t.flags |= 134221824;
      return t;
    }
    return e = da(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Fl(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(s(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function hr(e, t, a, l, n) {
    return ol(t), a = $c(
      e,
      t,
      a,
      l,
      void 0,
      n
    ), l = Wc(), e !== null && !Re ? (Ic(e, t, n), ya(e, t, n)) : (I && l && Yu(t), t.flags |= 1, Be(e, t, a, n), t.child);
  }
  function sd(e, t, a, l, n, u) {
    return ol(t), t.updateQueue = null, a = ms(
      t,
      l,
      a,
      n
    ), gs(e), l = Wc(), e !== null && !Re ? (Ic(e, t, u), ya(e, t, u)) : (I && l && Yu(t), t.flags |= 1, Be(e, t, a, u), t.child);
  }
  function dd(e, t, a, l, n) {
    if (ol(t), t.stateNode === null) {
      var u = Yl, i = a.contextType;
      typeof i == "object" && i !== null && (u = Ke(i)), u = new a(l, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = dr, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = l, u.state = t.memoizedState, u.refs = {}, Xc(t), i = a.contextType, u.context = typeof i == "object" && i !== null ? Ke(i) : Yl, u.state = t.memoizedState, i = a.getDerivedStateFromProps, typeof i == "function" && (sr(
        t,
        a,
        i,
        l
      ), u.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && dr.enqueueReplaceState(u, u.state, null), Gn(t, l, u, n), Yn(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      u = t.stateNode;
      var o = t.memoizedProps, f = pl(a, o);
      u.props = f;
      var p = u.context, z = a.contextType;
      i = Yl, typeof z == "object" && z !== null && (i = Ke(z));
      var E = a.getDerivedStateFromProps;
      z = typeof E == "function" || typeof u.getSnapshotBeforeUpdate == "function", o = t.pendingProps !== o, z || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (o || p !== i) && Is(
        t,
        u,
        l,
        i
      ), Ca = !1;
      var m = t.memoizedState;
      u.state = m, Gn(t, l, u, n), Yn(), p = t.memoizedState, o || m !== p || Ca ? (typeof E == "function" && (sr(
        t,
        a,
        E,
        l
      ), p = t.memoizedState), (f = Ca || Ws(
        t,
        a,
        f,
        l,
        m,
        p,
        i
      )) ? (z || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = p), u.props = l, u.state = p, u.context = i, l = f) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      u = t.stateNode, Qc(e, t), i = t.memoizedProps, z = pl(a, i), u.props = z, E = t.pendingProps, m = u.context, p = a.contextType, f = Yl, typeof p == "object" && p !== null && (f = Ke(p)), o = a.getDerivedStateFromProps, (p = typeof o == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== E || m !== f) && Is(
        t,
        u,
        l,
        f
      ), Ca = !1, m = t.memoizedState, u.state = m, Gn(t, l, u, n), Yn();
      var y = t.memoizedState;
      i !== E || m !== y || Ca || e !== null && e.dependencies !== null && Qu(e.dependencies) ? (typeof o == "function" && (sr(
        t,
        a,
        o,
        l
      ), y = t.memoizedState), (z = Ca || Ws(
        t,
        a,
        z,
        l,
        m,
        y,
        f
      ) || e !== null && e.dependencies !== null && Qu(e.dependencies)) ? (p || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, y, f), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        l,
        y,
        f
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = y), u.props = l, u.state = y, u.context = f, l = z) : (typeof u.componentDidUpdate != "function" || i === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return u = l, Fl(e, t), l = (t.flags & 128) !== 0, u || l ? (u = t.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && l ? (t.child = ml(
      t,
      e.child,
      null,
      n
    ), t.child = ml(
      t,
      null,
      a,
      n
    )) : Be(e, t, a, n), t.memoizedState = u.state, e = t.child) : e = ya(
      e,
      t,
      n
    ), e;
  }
  function gd(e, t, a, l) {
    return il(), t.flags |= 256, Be(e, t, a, l), t.child;
  }
  var pr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function vr(e) {
    return { baseLanes: e, cachePool: as() };
  }
  function yr(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= Tt), e;
  }
  function md(e, t, a) {
    var l = t.pendingProps, n = !1, u = (t.flags & 128) !== 0, i;
    if ((i = u) || (i = e !== null && e.memoizedState === null ? !1 : (Fe.current & 2) !== 0), i && (n = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (I) {
        if (n ? Ha(t) : qa(), (e = _e) ? (e = Hg(
          e,
          Ut
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Na !== null ? { id: Ft, overflow: $t } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Kf(e), a.return = t, t.child = a, Xe = t, _e = null)) : e = null, e === null) throw Oa(t);
        return yo(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return u = l.children, l = l.fallback, n ? (qa(), n = t.mode, u = ri(
        { mode: "hidden", children: u },
        n
      ), l = ul(
        l,
        n,
        a,
        null
      ), u.return = t, l.return = t, u.sibling = l, t.child = u, l = t.child, l.memoizedState = vr(a), l.childLanes = yr(
        e,
        i,
        a
      ), t.memoizedState = pr, Ln(null, l)) : (Ha(t), br(t, u));
    }
    var o = e.memoizedState;
    if (o !== null) {
      var f = o.dehydrated;
      if (f !== null)
        return z0(
          e,
          t,
          u,
          i,
          l,
          f,
          o,
          a
        );
    }
    return n ? (qa(), n = l.fallback, u = t.mode, o = e.child, f = o.sibling, l = da(o, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = o.subtreeFlags & 1206910976, f !== null ? n = da(f, n) : (n = ul(
      n,
      u,
      a,
      null
    ), n.flags |= 2), n.return = t, l.return = t, l.sibling = n, t.child = l, Ln(null, l), l = t.child, n = e.child.memoizedState, n === null ? n = vr(a) : (u = n.cachePool, u !== null ? (o = De._currentValue, u = u.parent !== o ? { parent: o, pool: o } : u) : u = as(), n = {
      baseLanes: n.baseLanes | a,
      cachePool: u
    }), l.memoizedState = n, l.childLanes = yr(
      e,
      i,
      a
    ), t.memoizedState = pr, Ln(e.child, l)) : (Ha(t), a = e.child, e = a.sibling, a = da(a, {
      mode: "visible",
      children: l.children
    }), a.return = t, a.sibling = null, e !== null && (i = t.deletions, i === null ? (t.deletions = [e], t.flags |= 16) : i.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function br(e, t) {
    return t = ri(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function ri(e, t) {
    return e = rt(22, e, null, t), e.lanes = 0, e;
  }
  function oi(e, t, a) {
    return ml(t, e.child, null, a), e = br(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function z0(e, t, a, l, n, u, i, o) {
    if (a)
      return t.flags & 256 ? (Ha(t), t.flags &= -257, oi(
        e,
        t,
        o
      )) : t.memoizedState !== null ? (qa(), t.child = e.child, t.flags |= 128, null) : (qa(), u = n.fallback, i = t.mode, n = ri(
        { mode: "visible", children: n.children },
        i
      ), u = ul(
        u,
        i,
        o,
        null
      ), u.flags |= 2, n.return = t, u.return = t, n.sibling = u, t.child = n, ml(t, e.child, null, o), n = t.child, n.memoizedState = vr(o), n.childLanes = yr(
        e,
        l,
        o
      ), t.memoizedState = pr, Ln(null, n));
    if (Ha(t), yo(u)) {
      if (l = u.nextSibling && u.nextSibling.dataset, l) var f = l.dgst;
      return l = f, l !== "" && (n = Error(s(419)), n.stack = "", n.digest = l, Dn({ value: n, source: null, stack: null })), oi(
        e,
        t,
        o
      );
    }
    if (Re || rl(e, t, o, !1), l = (o & e.childLanes) !== 0, Re || l) {
      if (Ra.current !== null)
        return oi(
          e,
          t,
          o
        );
      if (l = ze, l !== null && (n = Fo(
        l,
        o
      ), n !== 0 && n !== i.retryLane))
        throw i.retryLane = n, nl(e, n), dt(l, e, n), mr;
      return vo(u) || Ni(), oi(
        e,
        t,
        o
      );
    }
    return vo(u) ? (t.flags |= 192, t.child = e.child, null) : (e = i.treeContext, _e = Ht(u.nextSibling), Xe = t, I = !0, Aa = null, Ut = !1, e !== null && $f(t, e), t = br(
      t,
      n.children
    ), t.flags |= 134221824, t);
  }
  function hd(e, t, a) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), Xu(e.return, t, a);
  }
  function pd(e) {
    for (var t = null; e !== null; ) {
      var a = e.alternate;
      a !== null && $u(a) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function fi(e, t, a, l, n, u) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: a,
      tailMode: n,
      treeForkCount: u
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = l, i.tail = a, i.tailMode = n, i.treeForkCount = u);
  }
  function xr(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var a = t.sibling;
      t.sibling = e.child, e.child = t, t = a;
    }
  }
  function zr(e, t, a) {
    var l = t.pendingProps, n = l.revealOrder, u = l.tail;
    l = l.children;
    var i = Fe.current;
    if (t.flags & 128)
      return Xn(t, i), null;
    var o = (i & 2) !== 0;
    if (o ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, Xn(t, i), n === "backwards" && e !== null ? (xr(e), Be(e, t, l, a), xr(e)) : Be(e, t, l, a), l = I ? Cn : 0, !o && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && hd(e, a, t);
        else if (e.tag === 19)
          hd(e, a, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (n) {
      case "backwards":
        a = pd(t.child), a === null ? (n = t.child, t.child = null) : (n = a.sibling, a.sibling = null, xr(t)), fi(
          t,
          !0,
          n,
          null,
          u,
          l
        );
        break;
      case "unstable_legacy-backwards":
        for (a = null, n = t.child, t.child = null; n !== null; ) {
          if (e = n.alternate, e !== null && $u(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = a, a = n, n = e;
        }
        fi(
          t,
          !0,
          a,
          null,
          u,
          l
        );
        break;
      case "together":
        fi(
          t,
          !1,
          null,
          null,
          void 0,
          l
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        a = pd(t.child), a === null ? (n = t.child, t.child = null) : (n = a.sibling, a.sibling = null), fi(
          t,
          !1,
          n,
          a,
          u,
          l
        );
    }
    return t.child;
  }
  function vd(e, t, a) {
    var l = t.pendingProps;
    return Ma(t, t.type, l.value), Be(e, t, l.children, a), t.child;
  }
  function ya(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), Xa |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (rl(
          e,
          t,
          a,
          !1
        ), (a & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(s(153));
    if (t.child !== null) {
      for (e = t.child, a = da(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = da(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function Sr(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Qu(e)));
  }
  function S0(e, t, a) {
    switch (t.tag) {
      case 3:
        hu(t, t.stateNode.containerInfo), Ma(t, De, e.memoizedState.cache), il();
        break;
      case 27:
      case 5:
        Fi(t);
        break;
      case 4:
        hu(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ma(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Kc(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null)
            return Ha(t), t.flags |= 128, null;
          l = rl(
            e,
            t,
            a,
            !1
          );
          var n = t.child.childLanes;
          return l || (a & n) !== 0 ? md(e, t, a) : (Ha(t), e = ya(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        }
        Ha(t);
        break;
      case 19:
        if (t.flags & 128)
          return zr(
            e,
            t,
            a
          );
        if (n = (e.flags & 128) !== 0, l = (a & t.childLanes) !== 0, l || (rl(
          e,
          t,
          a,
          !1
        ), l = (a & t.childLanes) !== 0), n) {
          if (l)
            return zr(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Xn(t, Fe.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, rd(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        Ma(t, De, e.memoizedState.cache);
    }
    return ya(e, t, a);
  }
  function yd(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        Re = !0;
      else {
        if (!Sr(e, a) && (t.flags & 128) === 0)
          return Re = !1, S0(
            e,
            t,
            a
          );
        Re = (e.flags & 131072) !== 0;
      }
    else
      Re = !1, I && (t.flags & 1048576) !== 0 && Ff(t, Cn, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = dl(t.elementType), t.type = e, typeof e == "function")
            Oc(e) ? (l = pl(e, l), t.tag = 1, t = dd(
              null,
              t,
              e,
              l,
              a
            )) : (t.tag = 0, t = hr(
              null,
              t,
              e,
              l,
              a
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === D) {
                t.tag = 11, t = ud(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (n === me) {
                t.tag = 14, t = id(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (n === Ce) {
                t.tag = 10, t.type = e, t = vd(
                  null,
                  t,
                  a
                );
                break e;
              }
            }
            throw t = oe(e) || e, Error(s(306, t, ""));
          }
        }
        return t;
      case 0:
        return hr(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return l = t.type, n = pl(
          l,
          t.pendingProps
        ), dd(
          e,
          t,
          l,
          n,
          a
        );
      case 3:
        e: {
          if (hu(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(s(387));
          l = t.pendingProps;
          var u = t.memoizedState;
          n = u.element, Qc(e, t), Gn(t, l, null, a);
          var i = t.memoizedState;
          if (l = i.cache, Ma(t, De, l), l !== u.cache && Hc(
            t,
            [De],
            a,
            !0
          ), Yn(), l = i.element, u.isDehydrated)
            if (u = {
              element: l,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = gd(
                e,
                t,
                l,
                a
              );
              break e;
            } else if (l !== n) {
              n = wt(
                Error(s(424)),
                t
              ), Dn(n), t = gd(
                e,
                t,
                l,
                a
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (_e = Ht(e.firstChild), Xe = t, I = !0, Aa = null, Ut = !0, a = rs(
                t,
                null,
                l,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 134221824, a = a.sibling;
            }
          else {
            if (il(), l === n) {
              t = ya(
                e,
                t,
                a
              );
              break e;
            }
            Be(e, t, l, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Fl(e, t), e === null ? (a = Zg(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : I || (t.stateNode = Sg(
          t.type,
          t.pendingProps,
          Sa.current,
          t
        )) : t.memoizedState = Zg(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Fi(t), e === null && I && (l = t.stateNode = Yg(
          t.type,
          t.pendingProps,
          Sa.current
        ), Xe = t, Ut = !0, n = _e, La(t.type) ? (bo = n, _e = Ht(l.firstChild)) : _e = n), Be(
          e,
          t,
          t.pendingProps.children,
          a
        ), Fl(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && I && ((n = l = _e) && (l = pp(
          l,
          t.type,
          t.pendingProps,
          Ut
        ), l !== null ? (t.stateNode = l, Xe = t, _e = Ht(l.firstChild), Ut = !1, n = !0) : n = !1), n || Oa(t)), Fi(t), n = t.type, u = t.pendingProps, i = e !== null ? e.memoizedProps : null, l = u.children, oo(n, u) ? l = null : i !== null && oo(n, i) && (t.flags |= 32), t.memoizedState !== null && (n = $c(
          e,
          t,
          s0,
          null,
          null,
          a
        ), mn._currentValue = n), Fl(e, t), Be(e, t, l, a), t.child;
      case 6:
        return e === null && I && ((e = a = _e) && (a = vp(
          a,
          t.pendingProps,
          Ut
        ), a !== null ? (t.stateNode = a, Xe = t, _e = null, e = !0) : e = !1), e || Oa(t)), null;
      case 13:
        return md(e, t, a);
      case 4:
        return hu(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = ml(
          t,
          null,
          l,
          a
        ) : Be(e, t, l, a), t.child;
      case 11:
        return ud(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return l = t.pendingProps, Fl(e, t), Be(e, t, l, a), t.child;
      case 8:
        return Be(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return Be(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return vd(e, t, a);
      case 9:
        return n = t.type._context, l = t.pendingProps.children, ol(t), n = Ke(n), l = l(n), t.flags |= 1, Be(e, t, l, a), t.child;
      case 14:
        return id(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return cd(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return zr(e, t, a);
      case 31:
        return x0(e, t, a);
      case 22:
        return rd(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return ol(t), l = Ke(De), e === null ? (n = Yc(), n === null && (n = ze, u = qc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= a), n = u), t.memoizedState = { parent: l, cache: n }, Xc(t), Ma(t, De, n)) : ((e.lanes & a) !== 0 && (Qc(e, t), Gn(t, null, null, a), Yn()), n = e.memoizedState, u = t.memoizedState, n.parent !== l ? (n = { parent: l, cache: l }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), Ma(t, De, l)) : (l = u.cache, Ma(t, De, l), l !== n.cache && Hc(
          t,
          [De],
          a,
          !0
        ))), Be(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), l = t.pendingProps, l.name != null && l.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : I && Yu(t), e !== null && e.memoizedProps.name !== l.name ? t.flags |= 4194816 : Fl(e, t), Be(e, t, l.children, a), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(s(156, t.tag));
  }
  function ba(e) {
    e.flags |= 4;
  }
  function _r(e, t, a, l, n) {
    var u;
    if ((u = (e.mode & 32) !== 0) && (u = a === null ? Kg(t, l) : Kg(t, l) && (l.src !== a.src || l.srcSet !== a.srcSet)), u) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Pd()) e.flags |= 8192;
        else
          throw gl = ku, Gc;
    } else e.flags &= -16777217;
  }
  function bd(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Jg(t))
      if (Pd()) e.flags |= 8192;
      else
        throw gl = ku, Gc;
  }
  function si(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? ko() : 536870912, e.lanes |= t, en |= t);
  }
  function kn(e, t) {
    if (!I)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var a = e.tail, l = null; a !== null; )
            a.alternate !== null && (l = a), a = a.sibling;
          l === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null;
          break;
        default:
          for (t = e.tail, a = null; t !== null; )
            t.alternate !== null && (a = t), t = t.sibling;
          a === null ? e.tail = null : a.sibling = null;
      }
  }
  function Te(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, l = 0;
    if (t)
      for (var n = e.child; n !== null; )
        a |= n.lanes | n.childLanes, l |= n.subtreeFlags & 1206910976, l |= n.flags & 1206910976, n.return = e, n = n.sibling;
    else
      for (n = e.child; n !== null; )
        a |= n.lanes | n.childLanes, l |= n.subtreeFlags, l |= n.flags, n.return = e, n = n.sibling;
    return e.subtreeFlags |= l, e.childLanes = a, t;
  }
  function _0(e, t, a) {
    var l = t.pendingProps;
    switch (Cc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Te(t), null;
      case 1:
        return Te(t), null;
      case 3:
        return a = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), ha(De), jl(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (Ql(t) ? ba(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Uc())), Te(t), null;
      case 26:
        var n = t.type, u = t.memoizedState;
        return e === null ? (ba(t), u !== null ? (Te(t), bd(t, u)) : (Te(t), _r(
          t,
          n,
          null,
          l,
          a
        ))) : u ? u !== e.memoizedState ? (ba(t), Te(t), bd(t, u)) : (Te(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && ba(t), Te(t), _r(
          t,
          n,
          e,
          l,
          a
        )), null;
      case 27:
        if (pu(t), a = Sa.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && ba(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(s(166));
            return Te(t), t.subtreeFlags &= -33554433, null;
          }
          e = Kt.current, Ql(t) ? Wf(t) : (e = Yg(n, l, a), t.stateNode = e, ba(t));
        }
        return Te(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (pu(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && ba(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(s(166));
            return Te(t), t.subtreeFlags &= -33554433, null;
          }
          if (u = Kt.current, Ql(t))
            Wf(t);
          else {
            var i = lu(
              Sa.current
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
            u[ke] = t, u[ct] = l;
            e: for (i = t.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                u.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === t) break e;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === t)
                  break e;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            t.stateNode = u;
            e: switch (We(u, n, l), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break e;
              case "img":
                l = !0;
                break e;
              default:
                l = !1;
            }
            l && ba(t);
          }
        }
        return Te(t), t.subtreeFlags &= -33554433, _r(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && ba(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(s(166));
          if (e = Sa.current, Ql(t)) {
            if (e = t.stateNode, a = t.memoizedProps, l = null, n = Xe, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  l = n.memoizedProps;
              }
            e[ke] = t, e = !!(e.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || yg(e.nodeValue, a)), e || Oa(t, !0);
          } else
            e = lu(e).createTextNode(
              l
            ), e[ke] = t, t.stateNode = e;
        }
        return Te(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = Ql(t), a !== null) {
            if (e === null) {
              if (!l) throw Error(s(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(557));
              e[ke] = t;
            } else
              il(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Te(t), e = !1;
          } else
            a = Uc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (zt(t), t) : (zt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(s(558));
        }
        return Te(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = Ql(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(s(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(s(317));
              n[ke] = t;
            } else
              il(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Te(t), n = !1;
          } else
            n = Uc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (zt(t), t) : (zt(t), null);
        }
        return zt(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = l !== null, e = e !== null && e.memoizedState !== null, a && (l = t.child, n = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (n = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== n && (l.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), si(t, t.updateQueue), Te(t), null);
      case 4:
        return jl(), e === null && no(t.stateNode.containerInfo), t.flags |= 67108864, Te(t), null;
      case 10:
        return ha(t.type), Te(t), null;
      case 19:
        if (Jc(t), l = t.memoizedState, l === null) return Te(t), null;
        if (n = (t.flags & 128) !== 0, u = l.rendering, u === null)
          if (n) kn(l, !1);
          else {
            if (Me !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = $u(e), u !== null) {
                  for (t.flags |= 128, kn(l, !1), e = u.updateQueue, t.updateQueue = e, si(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    kf(a, e), a = a.sibling;
                  return Xn(
                    t,
                    Fe.current & 1 | 2
                  ), I && ga(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && pt() > _i && (t.flags |= 128, n = !0, kn(l, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = $u(u), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, si(t, e), kn(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !u.alternate && !I)
                return Te(t), null;
            } else
              2 * pt() - l.renderingStartTime > _i && a !== 536870912 && (t.flags |= 128, n = !0, kn(l, !1), t.lanes = 4194304);
          l.isBackwards ? (u.sibling = t.child, t.child = u) : (e = l.last, e !== null ? e.sibling = u : t.child = u, l.last = u);
        }
        if (l.tail !== null) {
          e = l.tail;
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
          return l.rendering = e, l.tail = e.sibling, l.renderingStartTime = pt(), e.sibling = null, u = Fe.current, u = n ? u & 1 | 2 : u & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !a || I ? Xn(t, u) : (a = u, Se(Je, t), Se(Fe, a), et === null && (et = t)), I && ga(t, l.treeForkCount), e;
        }
        return Te(t), null;
      case 22:
      case 23:
        return zt(t), kc(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (Te(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Te(t), a = t.updateQueue, a !== null && si(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (t.flags |= 2048), e !== null && Le(sl), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), ha(De), Te(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Te(t), null;
    }
    throw Error(s(156, t.tag));
  }
  function T0(e, t) {
    switch (Cc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return ha(De), jl(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return pu(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (zt(t), t.alternate === null)
            throw Error(s(340));
          il();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (zt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(s(340));
          il();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Jc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return jl(), null;
      case 10:
        return ha(t.type), null;
      case 22:
      case 23:
        return zt(t), kc(), e !== null && Le(sl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return ha(De), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function xd(e, t) {
    switch (Cc(t), t.tag) {
      case 3:
        ha(De), jl();
        break;
      case 26:
      case 27:
      case 5:
        pu(t);
        break;
      case 4:
        jl();
        break;
      case 31:
        t.memoizedState !== null && zt(t);
        break;
      case 13:
        zt(t);
        break;
      case 19:
        Jc(t);
        break;
      case 10:
        ha(t.type);
        break;
      case 22:
      case 23:
        zt(t), kc(), e !== null && Le(sl);
        break;
      case 24:
        ha(De);
    }
  }
  function Kn(e, t) {
    try {
      var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var n = l.next;
        a = n;
        do {
          if ((a.tag & e) === e) {
            l = void 0;
            var u = a.create, i = a.inst;
            l = u(), i.destroy = l;
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (o) {
      ve(t, t.return, o);
    }
  }
  function Ba(e, t, a) {
    try {
      var l = t.updateQueue, n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        l = u;
        do {
          if ((l.tag & e) === e) {
            var i = l.inst, o = i.destroy;
            if (o !== void 0) {
              i.destroy = void 0, n = t;
              var f = a, p = o;
              try {
                p();
              } catch (z) {
                ve(
                  n,
                  f,
                  z
                );
              }
            }
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (z) {
      ve(t, t.return, z);
    }
  }
  function zd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        fs(t, a);
      } catch (l) {
        ve(e, e.return, l);
      }
    }
  }
  function Sd(e, t, a) {
    a.props = pl(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      ve(e, t, l);
    }
  }
  function Wt(e, t) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var l = e.stateNode;
            break;
          case 30:
            var n = e.stateNode, u = fa(e.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = Og(u)), l = n.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var i = new jt(e);
              x(
                e.child,
                !1,
                mp,
                i,
                void 0,
                void 0
              ), e.stateNode = i;
            }
            l = e.stateNode;
            break;
          default:
            l = e.stateNode;
        }
        typeof a == "function" ? e.refCleanup = a(l) : a.current = l;
      }
    } catch (o) {
      ve(e, t, o);
    }
  }
  function $e(e, t) {
    var a = e.ref, l = e.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (n) {
          ve(e, t, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (n) {
          ve(e, t, n);
        }
      else a.current = null;
  }
  function di(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var a = 0; a < t.length; a++)
        Rg(
          e.stateNode,
          t[a]
        );
  }
  function _d(e) {
    for (var t = e.return; t !== null && (Er(t) && Rg(e.stateNode, t.stateNode), !Tr(t)); )
      t = t.return;
  }
  function Jn(e) {
    for (var t = e.return; t !== null && (Er(t) && hp(e.stateNode, t.stateNode), !Tr(t)); )
      t = t.return;
  }
  function Tr(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Er(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function jr(e) {
    var t = e.type, a = e.memoizedProps, l = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && l.focus();
          break e;
        case "img":
          a.src ? l.src = a.src : a.srcSet && (l.srcset = a.srcSet);
      }
    } catch (n) {
      ve(e, e.return, n);
    }
  }
  function Nr(e, t, a) {
    try {
      var l = e.stateNode;
      $0(l, e.type, a, t), l[ct] = t;
    } catch (n) {
      ve(e, e.return, n);
    }
  }
  function Td(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && La(e.type) || e.tag === 4;
  }
  function Ar(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Td(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && La(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Or(e, t, a, l) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(n, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(n), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Jt)), di(e, l), fe = !0;
    else if (n !== 4 && (n === 27 && (di(e, l), l = null, La(e.type) && (a = e.stateNode, t = null)), e = e.child, e !== null))
      for (Or(
        e,
        t,
        a,
        l
      ), e = e.sibling; e !== null; )
        Or(
          e,
          t,
          a,
          l
        ), e = e.sibling;
  }
  function gi(e, t, a, l) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? a.insertBefore(n, t) : a.appendChild(n), di(e, l), fe = !0;
    else if (n !== 4 && (n === 27 && (di(e, l), l = null, La(e.type) && (a = e.stateNode)), e = e.child, e !== null))
      for (gi(
        e,
        t,
        a,
        l
      ), e = e.sibling; e !== null; )
        gi(
          e,
          t,
          a,
          l
        ), e = e.sibling;
  }
  function Ed(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var l = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      We(t, l, a), t[ke] = e, t[ct] = a;
    } catch (u) {
      ve(e, e.return, u);
    }
  }
  var mi = !1, St = null;
  function jd(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (mi = !0);
  }
  var It = null;
  function Nd() {
    var e = It;
    return It = null, e;
  }
  var ot = 0;
  function $l(e, t, a, l, n) {
    return ot = 0, Ad(
      e.child,
      t,
      a,
      l,
      n
    );
  }
  function Ad(e, t, a, l, n) {
    for (var u = !1; e !== null; ) {
      if (e.tag === 5) {
        var i = e.stateNode;
        if (l !== null) {
          var o = go(i);
          l.push(o), o.view && (u = !0);
        } else
          u || go(i).view && (u = !0);
        mi = !0, Ng(
          i,
          ot === 0 ? t : t + "_" + ot,
          a
        ), ot++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || Ad(
        e.child,
        t,
        a,
        l,
        n
      ) && (u = !0));
      e = e.sibling;
    }
    return u;
  }
  function Pt(e, t) {
    for (; e !== null; )
      e.tag === 5 ? Ag(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Pt(
        e.child,
        t
      )), e = e.sibling;
  }
  function hi(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (hi(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(s(544));
          var a = t.name;
          t = sa(t.default, t.share), t !== "none" && ($l(
            e,
            a,
            t,
            null,
            !1
          ) || Pt(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Mr(e, t) {
    if (e.tag === 30) {
      var a = e.stateNode, l = e.memoizedProps, n = fa(l, a), u = sa(
        l.default,
        a.paired ? l.share : l.enter
      );
      u !== "none" ? $l(e, n, u, null, !1) ? (hi(e), a.paired || t || nn(e, l.onEnter)) : Pt(e.child, !1) : hi(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Mr(e, t), e = e.sibling;
    else hi(e);
  }
  function wr(e) {
    if (St !== null && St.size !== 0) {
      var t = St;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var a = e.memoizedProps, l = a.name;
              if (l != null && l !== "auto") {
                var n = t.get(l);
                if (n !== void 0) {
                  var u = sa(
                    a.default,
                    a.share
                  );
                  if (u !== "none" && ($l(
                    e,
                    l,
                    u,
                    null,
                    !1
                  ) ? (u = e.stateNode, n.paired = u, u.paired = n, nn(e, a.onShare)) : Pt(e.child, !1)), t.delete(l), t.size === 0) break;
                }
              }
            }
            wr(e);
          }
          e = e.sibling;
        }
    }
  }
  function Cr(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, a = fa(t, e.stateNode), l = St !== null ? St.get(a) : void 0, n = sa(
        t.default,
        l !== void 0 ? t.share : t.exit
      );
      n !== "none" && ($l(e, a, n, null, !1) ? l !== void 0 ? (n = e.stateNode, l.paired = n, n.paired = l, St.delete(a), nn(e, t.onShare)) : nn(e, t.onExit) : Pt(e.child, !1)), St !== null && wr(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Cr(e), e = e.sibling;
    else
      St !== null && wr(e);
  }
  function Od(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, a = fa(t, e.stateNode);
        t = sa(t.default, t.update), e.flags &= -5, t !== "none" && $l(
          e,
          a,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Od(e);
      e = e.sibling;
    }
  }
  function Dr(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Pt(e.child, !1));
          }
          Dr(e);
        }
        e = e.sibling;
      }
  }
  function pi(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Pt(e.child, !1), Dr(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        pi(e), e = e.sibling;
    else Dr(e);
  }
  function Md(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Pt(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Md(e), e = e.sibling;
  }
  function Ur(e, t, a, l, n, u, i) {
    for (var o = !1; t !== null; ) {
      if (t.tag === 5) {
        var f = t.stateNode;
        if (u !== null && ot < u.length) {
          var p = u[ot], z = go(f);
          (p.view || z.view) && (o = !0);
          var E;
          if (E = (e.flags & 4) === 0)
            if (z.clip) E = !0;
            else {
              E = p.rect;
              var m = z.rect;
              E = E.y !== m.y || E.x !== m.x || E.height !== m.height || E.width !== m.width;
            }
          E && (e.flags |= 4), z.abs ? z = !p.abs : (p = p.rect, z = z.rect, z = p.height !== z.height || p.width !== z.width), z && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Ng(
          f,
          ot === 0 ? a : a + "_" + ot,
          n
        ), o && (e.flags & 4) !== 0 || (It === null && (It = []), It.push(
          f,
          ot === 0 ? l : l + "_" + ot,
          t.memoizedProps
        )), ot++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i ? e.flags |= t.flags & 32 : Ur(
        e,
        t.child,
        a,
        l,
        n,
        u,
        i
      ) && (o = !0));
      t = t.sibling;
    }
    return o;
  }
  function wd(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var a = e.memoizedProps, l = e.stateNode, n = fa(a, l), u = sa(a.default, a.update), i;
        i = e.memoizedState, e.memoizedState = null, l = e;
        var o = e.child;
        ot = 0, n = Ur(
          l,
          o,
          n,
          n,
          u,
          i,
          !1
        ), (e.flags & 4) !== 0 && n && nn(e, a.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && wd(e);
      e = e.sibling;
    }
  }
  var Qe = !1, he = !1, ea = !1, Rr = !1, Cd = typeof WeakSet == "function" ? WeakSet : Set, Ze = null, ta = !1, Fn = !1, vi = !1, Hr = !1;
  function E0(e, t, a) {
    if (e = e.containerInfo, co = hn, e = Hf(e), Sc(e)) {
      if ("selectionStart" in e)
        var l = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          l = (l = e.ownerDocument) && l.defaultView || window;
          var n = l.getSelection && l.getSelection();
          if (n && n.rangeCount !== 0) {
            l = n.anchorNode;
            var u = n.anchorOffset, i = n.focusNode;
            n = n.focusOffset;
            try {
              l.nodeType, i.nodeType;
            } catch {
              l = null;
              break e;
            }
            var o = 0, f = -1, p = -1, z = 0, E = 0, m = e, y = null;
            t: for (; ; ) {
              for (var C; m !== l || u !== 0 && m.nodeType !== 3 || (f = o + u), m !== i || n !== 0 && m.nodeType !== 3 || (p = o + n), m.nodeType === 3 && (o += m.nodeValue.length), (C = m.firstChild) !== null; )
                y = m, m = C;
              for (; ; ) {
                if (m === e) break t;
                if (y === l && ++z === u && (f = o), y === i && ++E === n && (p = o), (C = m.nextSibling) !== null) break;
                m = y, y = m.parentNode;
              }
              m = C;
            }
            l = f === -1 || p === -1 ? null : { start: f, end: p };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (ro = { focusedElem: e, selectionRange: l }, hn = !1, a = (a & 335544064) === a, Ze = t, t = a ? 9270 : 1024; Ze !== null; ) {
      if (e = Ze, a && (l = e.deletions, l !== null))
        for (u = 0; u < l.length; u++)
          a && Cr(l[u]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        a && jd(e), yi(a);
      else {
        if (e.tag === 22) {
          if (l = e.alternate, e.memoizedState !== null) {
            l !== null && l.memoizedState === null && a && Cr(l), yi(a);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            a && jd(e), yi(a);
            continue;
          }
        }
        l = e.child, (e.subtreeFlags & t) !== 0 && l !== null ? (l.return = e, Ze = l) : (a && Od(e), yi(a));
      }
    }
    St = null;
  }
  function yi(e) {
    for (; Ze !== null; ) {
      var t = Ze, a = e, l = t.alternate, n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && l !== null) {
            a = void 0, n = l.memoizedProps, l = l.memoizedState;
            var u = t.stateNode;
            try {
              var i = pl(
                t.type,
                n
              );
              a = u.getSnapshotBeforeUpdate(
                i,
                l
              ), u.__reactInternalSnapshotBeforeUpdate = a;
            } catch (o) {
              ve(t, t.return, o);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (l = t.stateNode.containerInfo, a = l.nodeType, a === 9)
              po(l);
            else if (a === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  po(l);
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
          a && l !== null && (a = fa(
            l.memoizedProps,
            l.stateNode
          ), n = t.memoizedProps, n = sa(n.default, n.update), n !== "none" && $l(
            l,
            a,
            n,
            l.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(s(163));
      }
      if (l = t.sibling, l !== null) {
        l.return = t.return, Ze = l;
        break;
      }
      Ze = t.return;
    }
  }
  function Dd(e, t, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        aa(e, a), l & 4 && Kn(5, a);
        break;
      case 1:
        if (aa(e, a), l & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (i) {
              ve(a, a.return, i);
            }
          else {
            var n = pl(
              a.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                n,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              ve(
                a,
                a.return,
                i
              );
            }
          }
        l & 64 && zd(a), l & 512 && Wt(a, a.return);
        break;
      case 3:
        if (aa(e, a), l & 64 && (e = a.updateQueue, e !== null)) {
          if (t = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            fs(e, t);
          } catch (i) {
            ve(a, a.return, i);
          }
        }
        break;
      case 27:
        t === null && l & 4 && Ed(a);
      case 26:
      case 5:
        aa(e, a), t === null && l & 4 && jr(a), l & 512 && Wt(a, a.return);
        break;
      case 12:
        aa(e, a);
        break;
      case 31:
        aa(e, a), l & 4 && qd(e, a);
        break;
      case 13:
        aa(e, a), l & 4 && Bd(e, a), l & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = q0.bind(
          null,
          a
        ), yp(e, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || Qe, !l) {
          var u = t !== null && t.memoizedState !== null || he;
          t = Qe, n = he, Qe = l, (he = u) && !n ? (l = 2, (a.subtreeFlags & 8772) !== 0 && (l |= 1), Zt(
            e,
            a,
            l
          )) : aa(e, a), Qe = t, he = n;
        }
        break;
      case 30:
        aa(e, a), l & 512 && Wt(a, a.return);
        break;
      case 7:
        l & 512 && Wt(a, a.return);
      default:
        aa(e, a);
    }
  }
  function qr(e, t) {
    for (e = e.child; e !== null; )
      Ud(e, t), e = e.sibling;
  }
  function Ud(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var a = e.stateNode;
          if (t) {
            var l = a.style;
            typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
          } else {
            var n = e.stateNode, u = e.memoizedProps.style, i = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (f) {
          ve(e, e.return, f);
        }
        Br(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, fe = !0;
        } catch (f) {
          ve(e, e.return, f);
        }
        break;
      case 18:
        try {
          var o = e.stateNode;
          t ? jg(o, !0) : jg(e.stateNode, !1);
        } catch (f) {
          ve(e, e.return, f);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && qr(e, t);
        break;
      default:
        qr(e, t);
    }
  }
  function Br(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var a = e, l = t;
          switch (a.tag) {
            case 4:
              Ud(a, l);
              break e;
            case 22:
              a.memoizedState === null && Br(a, l);
              break e;
            default:
              Br(a, l);
          }
        }
        e = e.sibling;
      }
  }
  function Rd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Rd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && _u(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ne = null, ft = !1;
  function Xt(e, t, a) {
    for (a = a.child; a !== null; )
      Hd(e, t, a), a = a.sibling;
  }
  function Hd(e, t, a) {
    if (vt && typeof vt.onCommitFiberUnmount == "function")
      try {
        vt.onCommitFiberUnmount(yn, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        he || $e(a, t), Xt(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && !he && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        he || $e(a, t), Jn(a);
        var l = Ne, n = ft;
        La(a.type) && (Ne = a.stateNode, ft = !1), Xt(
          e,
          t,
          a
        ), Gg(
          a.stateNode,
          a.type,
          a.memoizedProps
        ), Ne = l, ft = n;
        break;
      case 5:
        he || $e(a, t), Jn(a);
      case 6:
        if (a.tag === 6 && Jn(a), l = Ne, n = ft, Ne = null, Xt(
          e,
          t,
          a
        ), Ne = l, ft = n, Ne !== null)
          if (ft)
            try {
              (Ne.nodeType === 9 ? Ne.body : Ne.nodeName === "HTML" ? Ne.ownerDocument.body : Ne).removeChild(a.stateNode), fe = !0;
            } catch (u) {
              ve(
                a,
                t,
                u
              );
            }
          else
            try {
              Ne.removeChild(a.stateNode), fe = !0;
            } catch (u) {
              ve(
                a,
                t,
                u
              );
            }
        break;
      case 18:
        Ne !== null && (ft ? (e = Ne, Eg(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), pn(e)) : Eg(Ne, a.stateNode));
        break;
      case 4:
        l = Ne, n = ft, Ne = a.stateNode.containerInfo, ft = !0, Xt(
          e,
          t,
          a
        ), Ne = l, ft = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ba(2, a, t), he || Ba(4, a, t), Xt(
          e,
          t,
          a
        );
        break;
      case 1:
        he || ($e(a, t), l = a.stateNode, typeof l.componentWillUnmount == "function" && Sd(
          a,
          t,
          l
        )), Xt(
          e,
          t,
          a
        );
        break;
      case 21:
        Xt(
          e,
          t,
          a
        );
        break;
      case 22:
        he = (l = he) || a.memoizedState !== null, Xt(
          e,
          t,
          a
        ), he = l;
        break;
      case 30:
        $e(a, t), Xt(
          e,
          t,
          a
        );
        break;
      case 7:
        he || $e(a, t), Xt(
          e,
          t,
          a
        );
        break;
      default:
        Xt(
          e,
          t,
          a
        );
    }
  }
  function qd(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        pn(e);
      } catch (a) {
        ve(t, t.return, a);
      }
    }
  }
  function Bd(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        pn(e);
      } catch (a) {
        ve(t, t.return, a);
      }
  }
  function j0(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Cd()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Cd()), t;
      default:
        throw Error(s(435, e.tag));
    }
  }
  function bi(e, t) {
    var a = j0(e);
    t.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var n = B0.bind(null, e, l);
        l.then(n, n);
      }
    });
  }
  function lt(e, t, a) {
    var l = t.deletions;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var u = l[n], i = e, o = t, f = o;
        e: for (; f !== null; ) {
          switch (f.tag) {
            case 27:
              if (La(f.type)) {
                Ne = f.stateNode, ft = !1;
                break e;
              }
              break;
            case 5:
              Ne = f.stateNode, ft = !1;
              break e;
            case 3:
            case 4:
              Ne = f.stateNode.containerInfo, ft = !0;
              break e;
          }
          f = f.return;
        }
        if (Ne === null) throw Error(s(160));
        Hd(i, o, u), Ne = null, ft = !1, i = u.alternate, i !== null && (i.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Yd(t, e, a), t = t.sibling;
  }
  var Qt = null;
  function Yd(e, t, a) {
    var l = e.alternate, n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (l = e.updateQueue, l = l !== null ? l.events : null, l !== null))
          for (var u = 0; u < l.length; u++) {
            var i = l[u];
            i.ref.impl = i.nextImpl;
          }
        lt(t, e, a), nt(e), n & 4 && (Ba(3, e, e.return), Kn(3, e), Ba(5, e, e.return));
        break;
      case 1:
        lt(t, e, a), nt(e), n & 512 && (he || l === null || $e(l, l.return)), n & 64 && Qe && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? t : a.concat(t))));
        break;
      case 26:
        if (u = Qt, lt(t, e, a), nt(e), n & 512 && (he || l === null || $e(l, l.return)), n & 4)
          if (n = l !== null ? l.memoizedState : null, a = e.memoizedState, l === null)
            if (a === null)
              if (e.stateNode === null)
                if (Qe)
                  e.stateNode = Sg(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, a = e.memoizedProps, n = u.ownerDocument || u;
                    t: switch (t) {
                      case "title":
                        l = n.getElementsByTagName("title")[0], (!l || l[zn] || l[ke] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = n.createElement(t), n.head.insertBefore(
                          l,
                          n.querySelector("head > title")
                        )), We(l, t, a), l[ke] = e, Ge(l), t = l;
                        break e;
                      case "link":
                        if (u = kg(
                          "link",
                          "href",
                          n
                        ).get(t + (a.href || ""))) {
                          for (i = 0; i < u.length; i++)
                            if (l = u[i], l.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && l.getAttribute("rel") === (a.rel == null ? null : a.rel) && l.getAttribute("title") === (a.title == null ? null : a.title) && l.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                              u.splice(i, 1);
                              break t;
                            }
                        }
                        l = n.createElement(t), We(l, t, a), n.head.appendChild(l);
                        break;
                      case "meta":
                        if (u = kg(
                          "meta",
                          "content",
                          n
                        ).get(t + (a.content || ""))) {
                          for (i = 0; i < u.length; i++)
                            if (l = u[i], l.getAttribute("content") === (a.content == null ? null : "" + a.content) && l.getAttribute("name") === (a.name == null ? null : a.name) && l.getAttribute("property") === (a.property == null ? null : a.property) && l.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && l.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                              u.splice(i, 1);
                              break t;
                            }
                        }
                        l = n.createElement(t), We(l, t, a), n.head.appendChild(l);
                        break;
                      default:
                        throw Error(s(468, t));
                    }
                    l[ke] = e, Ge(l), t = l;
                  }
                  e.stateNode = t;
                }
              else
                Qe || _o(u, e.type, e.stateNode);
            else
              e.stateNode = Lg(
                u,
                a,
                e.memoizedProps
              );
          else
            n !== a ? (n === null ? (t = l.stateNode, t === null || he || t.parentNode.removeChild(t)) : n.count--, a === null ? Qe || _o(u, e.type, e.stateNode) : Lg(u, a, e.memoizedProps)) : a === null && e.stateNode !== null && Nr(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        lt(t, e, a), nt(e), n & 512 && (he || l === null || $e(l, l.return)), l !== null && n & 4 && Nr(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (u = ea, ea = !1, lt(t, e, a), ea = u, nt(e), n & 512 && (he || l === null || $e(l, l.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Cl(t, ""), fe = !0;
          } catch (z) {
            ve(e, e.return, z);
          }
        }
        n & 4 && e.stateNode != null && (t = e.memoizedProps, Nr(
          e,
          t,
          l !== null ? l.memoizedProps : t
        )), n & 1024 && (Rr = !0);
        break;
      case 6:
        if (lt(t, e, a), nt(e), n & 4) {
          if (e.stateNode === null)
            throw Error(s(162));
          t = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = t, fe = !0;
          } catch (z) {
            ve(e, e.return, z);
          }
        }
        break;
      case 3:
        if (fe = !1, Ui = null, u = Qt, Qt = nu(t.containerInfo), lt(t, e, a), Qt = u, nt(e), n & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            pn(t.containerInfo);
          } catch (z) {
            ve(e, e.return, z);
          }
        Rr && (Rr = !1, Gd(e)), fe = !1;
        break;
      case 4:
        n = ea, ea = Qe, l = uf(), u = Qt, Qt = nu(
          e.stateNode.containerInfo
        ), lt(t, e, a), nt(e), Qt = u, fe && Fn && (vi = !0), fe = l, ea = n;
        break;
      case 12:
        lt(t, e, a), nt(e);
        break;
      case 31:
        lt(t, e, a), nt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, bi(e, t)));
        break;
      case 13:
        lt(t, e, a), nt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Si = pt()), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, bi(e, t)));
        break;
      case 22:
        u = e.memoizedState !== null, i = l !== null && l.memoizedState !== null;
        var o = Qe, f = he, p = ea;
        Qe = o || u, ea = p || u, he = f || i, lt(t, e, a), he = f, ea = p, Qe = o, nt(e), n & 8192 && (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, !u || l === null || i || Qe || he || (t = i || he, a = Qe, l = he, Qe = u || Qe, he = t, Ya(e, 2), Qe = a, he = l), !u && ea || qr(e, u)), n & 4 && (t = e.updateQueue, t !== null && (a = t.retryQueue, a !== null && (t.retryQueue = null, bi(e, a))));
        break;
      case 19:
        lt(t, e, a), nt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, bi(e, t)));
        break;
      case 30:
        n & 512 && (he || l === null || $e(l, l.return)), n = uf(), u = Fn, i = (a & 335544064) === a, o = e.memoizedProps, Fn = i && sa(
          o.default,
          o.update
        ) !== "none", lt(t, e, a), nt(e), i && l !== null && fe && (e.flags |= 4), Fn = u, fe = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (he || l === null || $e(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = e);
      default:
        lt(t, e, a), nt(e);
    }
  }
  function nt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, l = e.return; l !== null; ) {
          if (Td(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var n = e.return; n !== null; ) {
          if (Er(n)) {
            var u = n.stateNode;
            l === null ? l = [u] : l.push(u);
          }
          if (Tr(n)) break;
          n = n.return;
        }
        var i = l;
        if (a == null) throw Error(s(160));
        switch (a.tag) {
          case 27:
            var o = a.stateNode, f = Ar(e);
            gi(
              e,
              f,
              o,
              i
            );
            break;
          case 5:
            var p = a.stateNode;
            a.flags & 32 && (Cl(p, ""), a.flags &= -33);
            var z = Ar(e);
            gi(
              e,
              z,
              p,
              i
            );
            break;
          case 3:
          case 4:
            var E = a.stateNode.containerInfo, m = Ar(e);
            Or(
              e,
              m,
              E,
              i
            );
            break;
          default:
            throw Error(s(161));
        }
      } catch (y) {
        ve(e, e.return, y);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Gd(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Gd(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, hn = !0, t.reset(), hn = !1), e = e.sibling;
      }
  }
  function Wl(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Xd(t, e), t = t.sibling;
    else wd(t);
  }
  function Xd(e, t) {
    var a = e.alternate;
    if (a === null) Mr(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Hr = ta = !1, Nd(), Wl(t, e), !ta && !vi) {
            if (e = It, e !== null)
              for (var l = 0; l < e.length; l += 3) {
                a = e[l];
                var n = e[l + 1];
                Ag(a, e[l + 2]), a = a.ownerDocument.documentElement, a !== null && a.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
                  }
                );
              }
            e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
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
            )), Hr = !0;
          }
          It = null;
          break;
        case 5:
          Wl(t, e);
          break;
        case 4:
          l = ta, ta = !1, Wl(t, e), ta && (vi = !0), ta = l;
          break;
        case 22:
          e.memoizedState === null && (a.memoizedState !== null ? Mr(e, !1) : Wl(t, e));
          break;
        case 30:
          l = ta, n = Nd(), ta = !1, Wl(t, e), ta && (e.flags |= 4);
          var u = e.memoizedProps, i = e.stateNode;
          t = fa(u, i), i = fa(a.memoizedProps, i);
          var o = sa(u.default, u.update);
          o === "none" ? t = !1 : (u = a.memoizedState, a.memoizedState = null, a = e.child, ot = 0, t = Ur(
            e,
            a,
            t,
            i,
            o,
            u,
            !0
          ), ot !== (u === null ? 0 : u.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (nn(
            e,
            e.memoizedProps.onUpdate
          ), It = n) : n !== null && (n.push.apply(n, It), It = n), ta = (e.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          Wl(t, e);
      }
  }
  function aa(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Dd(e, t.alternate, t), t = t.sibling;
  }
  function Ya(e, t) {
    for (e = e.child; e !== null; ) {
      var a = e, l = t;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ba(4, a, a.return), Ya(
            a,
            l
          );
          break;
        case 1:
          $e(a, a.return);
          var n = a.stateNode;
          typeof n.componentWillUnmount == "function" && Sd(
            a,
            a.return,
            n
          ), Ya(
            a,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && Gg(
            a.stateNode,
            a.type,
            a.memoizedProps
          );
        case 5:
          $e(a, a.return), a.tag !== 5 && a.tag !== 27 || Jn(a), Ya(
            a,
            l
          );
          break;
        case 6:
          Jn(a);
          break;
        case 26:
          $e(a, a.return), n = a.stateNode, a.memoizedState !== null || n === null || he || n.parentNode.removeChild(n), Ya(
            a,
            l
          );
          break;
        case 22:
          a.memoizedState === null && Ya(
            a,
            l
          );
          break;
        case 30:
          $e(a, a.return), Ya(
            a,
            l
          );
          break;
        case 7:
          $e(a, a.return);
        default:
          Ya(
            a,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Zt(e, t, a) {
    for (a = (t.subtreeFlags & 8772) !== 0 ? a : a & -2, t = t.child; t !== null; ) {
      var l = t.alternate, n = e, u = t, i = u.flags, o = (a & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Zt(
            n,
            u,
            a
          ), Kn(4, u);
          break;
        case 1:
          if (Zt(
            n,
            u,
            a
          ), l = u, n = l.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (z) {
              ve(l, l.return, z);
            }
          if (l = u, n = l.updateQueue, n !== null) {
            var f = l.stateNode;
            try {
              var p = n.shared.hiddenCallbacks;
              if (p !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < p.length; n++)
                  os(p[n], f);
            } catch (z) {
              ve(l, l.return, z);
            }
          }
          o && i & 64 && zd(u), Wt(u, u.return);
          break;
        case 27:
          (a & 2) !== 0 && Ed(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || _d(u), Zt(
            n,
            u,
            a
          ), o && l === null && i & 4 && jr(u), Wt(u, u.return);
          break;
        case 6:
          _d(u);
          break;
        case 26:
          f = u.stateNode, u.memoizedState !== null || f === null || Qe || _o(
            nu(f.ownerDocument),
            u.type,
            f
          ), Zt(
            n,
            u,
            a
          ), o && l === null && i & 4 && jr(u), Wt(u, u.return);
          break;
        case 12:
          Zt(
            n,
            u,
            a
          );
          break;
        case 31:
          Zt(
            n,
            u,
            a
          ), o && i & 4 && qd(n, u);
          break;
        case 13:
          Zt(
            n,
            u,
            a
          ), o && i & 4 && Bd(n, u);
          break;
        case 22:
          u.memoizedState === null && Zt(
            n,
            u,
            a
          ), Wt(u, u.return);
          break;
        case 30:
          Zt(
            n,
            u,
            a
          ), Wt(u, u.return);
          break;
        case 7:
          Wt(u, u.return);
        default:
          Zt(
            n,
            u,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Yr(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && Un(a));
  }
  function Gr(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Un(e));
  }
  function Rt(e, t, a, l) {
    var n = (a & 335544064) === a;
    if (t.subtreeFlags & (n ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Qd(
          e,
          t,
          a,
          l
        ), t = t.sibling;
    else n && Md(t);
  }
  function Qd(e, t, a, l) {
    var n = (a & 335544064) === a;
    n && t.alternate === null && t.return !== null && t.return.alternate !== null && pi(t);
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Rt(
          e,
          t,
          a,
          l
        ), u & 2048 && Kn(9, t);
        break;
      case 1:
        Rt(
          e,
          t,
          a,
          l
        );
        break;
      case 3:
        Rt(
          e,
          t,
          a,
          l
        ), n && Hr && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), u & 2048 && (u = null, t.alternate !== null && (u = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== u && (t.refCount++, u != null && Un(u)));
        break;
      case 12:
        if (u & 2048) {
          Rt(
            e,
            t,
            a,
            l
          ), u = t.stateNode;
          try {
            var i = t.memoizedProps, o = i.id, f = i.onPostCommit;
            typeof f == "function" && f(
              o,
              t.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (p) {
            ve(t, t.return, p);
          }
        } else
          Rt(
            e,
            t,
            a,
            l
          );
        break;
      case 31:
        Rt(
          e,
          t,
          a,
          l
        );
        break;
      case 13:
        Rt(
          e,
          t,
          a,
          l
        );
        break;
      case 23:
        break;
      case 22:
        i = t.stateNode, o = t.alternate, t.memoizedState !== null ? (n && o !== null && o.memoizedState === null && pi(o), i._visibility & 2 ? Rt(
          e,
          t,
          a,
          l
        ) : $n(
          e,
          t
        )) : (n && o !== null && o.memoizedState !== null && pi(t), i._visibility & 2 ? Rt(
          e,
          t,
          a,
          l
        ) : (i._visibility |= 2, Il(
          e,
          t,
          a,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Yr(o, t);
        break;
      case 24:
        Rt(
          e,
          t,
          a,
          l
        ), u & 2048 && Gr(t.alternate, t);
        break;
      case 30:
        n && (u = t.alternate, u !== null && (Pt(u.child, !0), Pt(t.child, !0))), Rt(
          e,
          t,
          a,
          l
        );
        break;
      default:
        Rt(
          e,
          t,
          a,
          l
        );
    }
  }
  function Il(e, t, a, l, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, i = t, o = a, f = l, p = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Il(
            u,
            i,
            o,
            f,
            n
          ), Kn(8, i);
          break;
        case 23:
          break;
        case 22:
          var z = i.stateNode;
          i.memoizedState !== null ? z._visibility & 2 ? Il(
            u,
            i,
            o,
            f,
            n
          ) : $n(
            u,
            i
          ) : (z._visibility |= 2, Il(
            u,
            i,
            o,
            f,
            n
          )), n && p & 2048 && Yr(
            i.alternate,
            i
          );
          break;
        case 24:
          Il(
            u,
            i,
            o,
            f,
            n
          ), n && p & 2048 && Gr(i.alternate, i);
          break;
        default:
          Il(
            u,
            i,
            o,
            f,
            n
          );
      }
      t = t.sibling;
    }
  }
  function $n(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, l = t, n = l.flags;
        switch (l.tag) {
          case 22:
            $n(a, l), n & 2048 && Yr(
              l.alternate,
              l
            );
            break;
          case 24:
            $n(a, l), n & 2048 && Gr(l.alternate, l);
            break;
          default:
            $n(a, l);
        }
        t = t.sibling;
      }
  }
  var vl = 8192;
  function yl(e, t, a) {
    if (e.subtreeFlags & vl)
      for (e = e.child; e !== null; )
        Zd(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function Zd(e, t, a) {
    switch (e.tag) {
      case 26:
        yl(
          e,
          t,
          a
        ), e.flags & vl && (e.memoizedState !== null ? Cp(
          a,
          Qt,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && $g(a, e)));
        break;
      case 5:
        yl(
          e,
          t,
          a
        ), e.flags & vl && (e = e.stateNode, (t & 335544128) === t && $g(a, e));
        break;
      case 3:
      case 4:
        var l = Qt;
        Qt = nu(e.stateNode.containerInfo), yl(
          e,
          t,
          a
        ), Qt = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = vl, vl = 16777216, yl(
          e,
          t,
          a
        ), vl = l) : yl(
          e,
          t,
          a
        ));
        break;
      case 30:
        if ((e.flags & vl) !== 0 && (l = e.memoizedProps.name, l != null && l !== "auto")) {
          var n = e.stateNode;
          n.paired = null, St === null && (St = /* @__PURE__ */ new Map()), St.set(l, n);
        }
        yl(
          e,
          t,
          a
        );
        break;
      default:
        yl(
          e,
          t,
          a
        );
    }
  }
  function Vd(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Wn(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          Ze = l, kd(
            l,
            e
          );
        }
      Vd(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Ld(e), e = e.sibling;
  }
  function Ld(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Wn(e), e.flags & 2048 && Ba(9, e, e.return);
        break;
      case 3:
        Wn(e);
        break;
      case 12:
        Wn(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, xi(e)) : Wn(e);
        break;
      default:
        Wn(e);
    }
  }
  function xi(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          Ze = l, kd(
            l,
            e
          );
        }
      Vd(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Ba(8, t, t.return), xi(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, xi(t));
          break;
        default:
          xi(t);
      }
      e = e.sibling;
    }
  }
  function kd(e, t) {
    for (; Ze !== null; ) {
      var a = Ze;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Ba(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Un(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, Ze = l;
      else
        e: for (a = e; Ze !== null; ) {
          l = Ze;
          var n = l.sibling, u = l.return;
          if (Rd(l), l === a) {
            Ze = null;
            break e;
          }
          if (n !== null) {
            n.return = u, Ze = n;
            break e;
          }
          Ze = u;
        }
    }
  }
  var N0 = {
    getCacheForType: function(e) {
      var t = Ke(De), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return Ke(De).controller.signal;
    }
  }, A0 = typeof WeakMap == "function" ? WeakMap : Map, ge = 0, ze = null, ee = null, ne = 0, pe = 0, _t = null, Ga = !1, Pl = !1, Xr = !1, xa = 0, Me = 0, Xa = 0, bl = 0, zi = 0, Tt = 0, en = 0, In = null, st = null, Qr = !1, Si = 0, Kd = 0, _i = 1 / 0, Ti = null, Qa = null, Ae = 0, Vt = null, xl = null, la = 0, Zr = 0, Vr = null, Jd = null, tn = null, an = null, ln = null, Pn = 0, Ei = null;
  function Et() {
    return (ge & 2) !== 0 && ne !== 0 ? ne & -ne : Y.T !== null ? eo() : $o();
  }
  function Fd() {
    if (Tt === 0)
      if ((ne & 536870912) === 0 || I) {
        var e = bu;
        bu <<= 1, (bu & 3932160) === 0 && (bu = 262144), Tt = e;
      } else Tt = 536870912;
    return e = Je.current, e !== null && (e.flags |= 32), Tt;
  }
  function nn(e, t) {
    if (t != null) {
      var a = e.stateNode, l = a.ref;
      l === null && (l = a.ref = Og(
        fa(e.memoizedProps, a)
      )), an === null && (an = []), an.push(t.bind(null, l));
    }
  }
  function dt(e, t, a) {
    (e === ze && (pe === 2 || pe === 9) || e.cancelPendingCommit !== null) && (un(e, 0), Za(
      e,
      ne,
      Tt,
      !1
    )), xn(e, a), ((ge & 2) === 0 || e !== ze) && (e === ze && ((ge & 2) === 0 && (bl |= a), Me === 4 && Za(
      e,
      ne,
      Tt,
      !1
    )), na(e));
  }
  function $d(e, t, a) {
    if ((ge & 6) !== 0) throw Error(s(327));
    var l = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || bn(e, t), n = l ? w0(e, t) : kr(e, t, !0), u = l;
    do {
      if (n === 0) {
        Pl && !l && Za(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, u && !O0(a)) {
          n = kr(e, t, !1), u = !1;
          continue;
        }
        if (n === 2) {
          if (u = t, e.errorRecoveryDisabledLanes & u)
            var i = 0;
          else
            i = e.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            t = i;
            e: {
              var o = e;
              n = In;
              var f = o.current.memoizedState.isDehydrated;
              if (f && (un(o, i).flags |= 256), i = kr(
                o,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (Xr && !f) {
                  o.errorRecoveryDisabledLanes |= u, bl |= u, n = 4;
                  break e;
                }
                u = st, st = n, u !== null && (st === null ? st = u : st.push.apply(
                  st,
                  u
                ));
              }
              n = i;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          un(e, 0), Za(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, u = n, u) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Za(
                l,
                t,
                Tt,
                !Ga
              );
              break e;
            case 2:
              st = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((t & 62914560) === t && (n = Si + 300 - pt(), 10 < n)) {
            if (Za(
              l,
              t,
              Tt,
              !Ga
            ), zu(l, 0, !0) !== 0) break e;
            la = t, l.timeoutHandle = so(
              Wd.bind(
                null,
                l,
                a,
                st,
                Ti,
                Qr,
                t,
                Tt,
                bl,
                en,
                Ga,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          Wd(
            l,
            a,
            st,
            Ti,
            Qr,
            t,
            Tt,
            bl,
            en,
            Ga,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    na(e);
  }
  function Wd(e, t, a, l, n, u, i, o, f, p, z, E, m, y) {
    e.timeoutHandle = -1;
    var C = t.subtreeFlags, H = (u & 335544064) === u;
    if (E = null, (H || C & 8192 || (C & 16785408) === 16785408) && (E = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Jt
    }, St = null, Zd(
      t,
      u,
      E
    ), H && (C = E, H = e.containerInfo, H = (H.nodeType === 9 ? H : H.ownerDocument).__reactViewTransition, H != null && (C.count++, C.waitingForViewTransition = !0, C = cu.bind(C), H.finished.then(C, C))), C = (u & 62914560) === u ? Si - pt() : (u & 4194048) === u ? Kd - pt() : 0, C = Dp(
      E,
      C
    ), C !== null)) {
      la = u, e.cancelPendingCommit = C(
        ug.bind(
          null,
          e,
          t,
          u,
          a,
          l,
          n,
          i,
          o,
          f,
          p,
          z,
          E,
          null,
          m,
          y
        )
      ), Za(e, u, i, !p);
      return;
    }
    ug(
      e,
      t,
      u,
      a,
      l,
      n,
      i,
      o,
      f,
      p,
      z,
      E
    );
  }
  function O0(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var l = 0; l < a.length; l++) {
          var n = a[l], u = n.getSnapshot;
          n = n.value;
          try {
            if (!xt(u(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = t.child, t.subtreeFlags & 16384 && a !== null)
        a.return = t, t = a;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Za(e, t, a, l) {
    t = Lo(e, t), t &= ~zi, t &= ~bl, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var u = 31 - yt(n), i = 1 << u;
      l[u] = -1, n &= ~i;
    }
    a !== 0 && Ko(e, a, t);
  }
  function ji() {
    return (ge & 6) === 0 ? (eu(0), !1) : !0;
  }
  function Lr() {
    if (ee !== null) {
      if (pe === 0)
        var e = ee.return;
      else
        e = ee, ma = cl = null, Pc(e), Ll = null, qn = 0, e = ee;
      for (; e !== null; )
        xd(e.alternate, e), e = e.return;
      ee = null;
    }
  }
  function un(e, t) {
    var a = e.timeoutHandle;
    return a !== -1 && (e.timeoutHandle = -1, P0(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), la = 0, Lr(), ze = e, ee = a = da(e.current, null), ne = t, pe = 0, _t = null, Ga = !1, Pl = bn(e, t), Xr = !1, en = Tt = zi = bl = Xa = Me = 0, st = In = null, Qr = !1, xa = Lo(e, t), Uu(), a;
  }
  function Id(e, t) {
    F = null, Y.H = ui, t === Vl || t === Lu ? (t = us(), pe = 3) : t === Gc ? (t = us(), pe = 4) : pe = t === mr ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, _t = t, ee === null && (Me = 1, ii(
      e,
      wt(t, e.current)
    ));
  }
  function Pd() {
    var e = Je.current;
    return e === null ? !0 : (ne & 4194048) === ne ? et === null : (ne & 62914560) === ne || (ne & 536870912) !== 0 ? e === et : !1;
  }
  function eg() {
    var e = Y.H;
    return Y.H = ui, e === null ? ui : e;
  }
  function tg() {
    var e = Y.A;
    return Y.A = N0, e;
  }
  function Ni() {
    Me = 4, Ga || (ne & 4194048) !== ne && Je.current !== null || (Pl = !0), (Xa & 134217727) === 0 && (bl & 134217727) === 0 || ze === null || Za(
      ze,
      ne,
      Tt,
      !1
    );
  }
  function kr(e, t, a) {
    var l = ge;
    ge |= 2;
    var n = eg(), u = tg();
    (ze !== e || ne !== t) && (Ti = null, un(e, t)), t = !1;
    var i = Me;
    e: do
      try {
        if (pe !== 0 && ee !== null) {
          var o = ee, f = _t;
          switch (pe) {
            case 8:
              Lr(), i = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Je.current === null && (t = !0);
              var p = pe;
              if (pe = 0, _t = null, cn(e, o, f, p), a && Pl) {
                i = 0;
                break e;
              }
              break;
            default:
              p = pe, pe = 0, _t = null, cn(e, o, f, p);
          }
        }
        M0(), i = Me;
        break;
      } catch (z) {
        Id(e, z);
      }
    while (!0);
    return t && e.shellSuspendCounter++, ma = cl = null, ge = l, Y.H = n, Y.A = u, ee === null && (ze = null, ne = 0, Uu()), i;
  }
  function M0() {
    for (; ee !== null; ) ag(ee);
  }
  function w0(e, t) {
    var a = ge;
    ge |= 2;
    var l = eg(), n = tg();
    ze !== e || ne !== t ? (Ti = null, _i = pt() + 500, un(e, t)) : Pl = bn(
      e,
      t
    );
    e: do
      try {
        if (pe !== 0 && ee !== null) {
          t = ee;
          var u = _t;
          t: switch (pe) {
            case 1:
              pe = 0, _t = null, cn(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (ls(u)) {
                pe = 0, _t = null, lg(t);
                break;
              }
              t = function() {
                pe !== 2 && pe !== 9 || ze !== e || (pe = 7), na(e);
              }, u.then(t, t);
              break e;
            case 3:
              pe = 7;
              break e;
            case 4:
              pe = 5;
              break e;
            case 7:
              ls(u) ? (pe = 0, _t = null, lg(t)) : (pe = 0, _t = null, cn(e, t, u, 7));
              break;
            case 5:
              var i = null;
              switch (ee.tag) {
                case 26:
                  i = ee.memoizedState;
                case 5:
                case 27:
                  var o = ee;
                  if (i ? Jg(i) : o.stateNode.complete) {
                    pe = 0, _t = null;
                    var f = o.sibling;
                    if (f !== null) ee = f;
                    else {
                      var p = o.return;
                      p !== null ? (ee = p, Ai(p)) : ee = null;
                    }
                    break t;
                  }
              }
              pe = 0, _t = null, cn(e, t, u, 5);
              break;
            case 6:
              pe = 0, _t = null, cn(e, t, u, 6);
              break;
            case 8:
              Lr(), Me = 6;
              break e;
            default:
              throw Error(s(462));
          }
        }
        C0();
        break;
      } catch (z) {
        Id(e, z);
      }
    while (!0);
    return ma = cl = null, Y.H = l, Y.A = n, ge = a, ee !== null ? 0 : (ze = null, ne = 0, Uu(), Me);
  }
  function C0() {
    for (; ee !== null && !Fm(); )
      ag(ee);
  }
  function ag(e) {
    var t = yd(e.alternate, e, xa);
    e.memoizedProps = e.pendingProps, t === null ? Ai(e) : ee = t;
  }
  function lg(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = sd(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          ne
        );
        break;
      case 11:
        t = sd(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          ne
        );
        break;
      case 5:
        Pc(t);
        var l = t;
        l === Xe && (I ? (Gu(l), l.tag === 5 && l.stateNode != null && (_e = l.stateNode)) : (Gu(l), I = !0));
      default:
        xd(a, t), t = ee = kf(t, xa), t = yd(a, t, xa);
    }
    e.memoizedProps = e.pendingProps, t === null ? Ai(e) : ee = t;
  }
  function cn(e, t, a, l) {
    ma = cl = null, Pc(t), Ll = null, qn = 0;
    var n = t.return;
    try {
      if (b0(
        e,
        n,
        t,
        a,
        ne
      )) {
        Me = 1, ii(
          e,
          wt(a, e.current)
        ), ee = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw ee = n, u;
      Me = 1, ii(
        e,
        wt(a, e.current)
      ), ee = null;
      return;
    }
    t.flags & 32768 ? (I || l === 1 ? e = !0 : Pl || (ne & 536870912) !== 0 ? e = !1 : (Ga = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = Je.current, l !== null && l.tag === 13 && (l.flags |= 16384))), ng(t, e)) : Ai(t);
  }
  function Ai(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        ng(
          t,
          Ga
        );
        return;
      }
      e = t.return;
      var a = _0(
        t.alternate,
        t,
        xa
      );
      if (a !== null) {
        ee = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        ee = t;
        return;
      }
      ee = t = e;
    } while (t !== null);
    Me === 0 && (Me = 5);
  }
  function ng(e, t) {
    do {
      var a = T0(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, ee = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        ee = e;
        return;
      }
      ee = e = a;
    } while (e !== null);
    Me = 6, ee = null;
  }
  function ug(e, t, a, l, n, u, i, o, f, p, z, E) {
    e.cancelPendingCommit = null;
    do
      Oi();
    while (Ae !== 0);
    if ((ge & 6) !== 0) throw Error(s(327));
    if (t !== null) {
      if (t === e.current) throw Error(s(177));
      e === ze && (ee = ze = null, ne = 0), xl = t, Vt = e, la = a, Vr = n, Jd = l, D0(
        e,
        t,
        a,
        i,
        o,
        f,
        E
      );
    }
  }
  function D0(e, t, a, l, n, u, i) {
    var o = t.lanes | t.childLanes;
    if (Zr = o, o |= Nc, uh(
      e,
      a,
      o,
      l,
      n,
      u
    ), an = null, (a & 335544064) === a ? (ln = c0(e), l = 10262) : (ln = null, l = 10256), (t.subtreeFlags & l) !== 0 || (t.flags & l) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Y0(vu, function() {
      return $r(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), mi = !1, l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
      l = Y.T, Y.T = null, n = L.p, L.p = 2, u = ge, ge |= 4;
      try {
        E0(e, t, a);
      } finally {
        ge = u, L.p = n, Y.T = l;
      }
    }
    Ae = 1, mi ? tn = up(
      i,
      e.containerInfo,
      ln,
      Kr,
      Jr,
      R0,
      Fr,
      $r,
      U0
    ) : (Kr(), Jr(), Fr());
  }
  function U0(e) {
    if (Ae !== 0) {
      var t = Vt.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function R0() {
    Ae === 3 && (Ae = 0, Xd(xl, Vt), Ae = 4);
  }
  function Kr() {
    if (Ae === 1) {
      Ae = 0;
      var e = Vt, t = xl, a = la, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = Y.T, Y.T = null;
        var n = L.p;
        L.p = 2;
        var u = ge;
        ge |= 4;
        try {
          Fn = vi = !1, Yd(t, e, a), a = ro;
          var i = Hf(e.containerInfo), o = a.focusedElem, f = a.selectionRange;
          if (i !== o && o && o.ownerDocument && Rf(
            o.ownerDocument.documentElement,
            o
          )) {
            if (f !== null && Sc(o)) {
              var p = f.start, z = f.end;
              if (z === void 0 && (z = p), "selectionStart" in o)
                o.selectionStart = p, o.selectionEnd = Math.min(
                  z,
                  o.value.length
                );
              else {
                var E = o.ownerDocument || document, m = E && E.defaultView || window;
                if (m.getSelection) {
                  var y = m.getSelection(), C = o.textContent.length, H = Math.min(f.start, C), $ = f.end === void 0 ? H : Math.min(f.end, C);
                  !y.extend && H > $ && (i = $, $ = H, H = i);
                  var h = Uf(
                    o,
                    H
                  ), g = Uf(
                    o,
                    $
                  );
                  if (h && g && (y.rangeCount !== 1 || y.anchorNode !== h.node || y.anchorOffset !== h.offset || y.focusNode !== g.node || y.focusOffset !== g.offset)) {
                    var v = E.createRange();
                    v.setStart(h.node, h.offset), y.removeAllRanges(), H > $ ? (y.addRange(v), y.extend(g.node, g.offset)) : (v.setEnd(g.node, g.offset), y.addRange(v));
                  }
                }
              }
            }
            for (E = [], y = o; y = y.parentNode; )
              y.nodeType === 1 && E.push({
                element: y,
                left: y.scrollLeft,
                top: y.scrollTop
              });
            for (typeof o.focus == "function" && o.focus(), o = 0; o < E.length; o++) {
              var T = E[o];
              T.element.scrollLeft = T.left, T.element.scrollTop = T.top;
            }
          }
          hn = !!co, ro = co = null;
        } finally {
          ge = u, L.p = n, Y.T = l;
        }
      }
      e.current = t, Ae = 2;
    }
  }
  function Jr() {
    if (Ae === 2) {
      Ae = 0;
      var e = Vt, t = xl, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = Y.T, Y.T = null;
        var l = L.p;
        L.p = 2;
        var n = ge;
        ge |= 4;
        try {
          Dd(e, t.alternate, t);
        } finally {
          ge = n, L.p = l, Y.T = a;
        }
      }
      Ae = 3;
    }
  }
  function Fr() {
    if (Ae === 4 || Ae === 3) {
      Ae = 0;
      var e = tn;
      tn = null, $m();
      var t = Vt, a = xl, l = la, n = Jd, u = (l & 335544064) === l ? 10262 : 10256;
      if ((a.subtreeFlags & u) !== 0 || (a.flags & u) !== 0 ? Ae = 5 : (Ae = 0, xl = Vt = null, ig(t, t.pendingLanes)), u = t.pendingLanes, u === 0 && (Qa = null), nc(l), a = a.stateNode, vt && typeof vt.onCommitFiberRoot == "function")
        try {
          vt.onCommitFiberRoot(
            yn,
            a,
            void 0,
            (a.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        a = Y.T, u = L.p, L.p = 2, Y.T = null;
        try {
          for (var i = t.onRecoverableError, o = 0; o < n.length; o++) {
            var f = n[o];
            i(f.value, {
              componentStack: f.stack
            });
          }
        } finally {
          Y.T = a, L.p = u;
        }
      }
      if (n = an, i = ln, ln = null, n !== null && (an = null, i === null && (i = []), e !== null))
        for (f = 0; f < n.length; f++)
          a = (0, n[f])(
            i
          ), a !== void 0 && e.finished.finally(a);
      (la & 3) !== 0 && Oi(), na(t), u = t.pendingLanes, (l & 261930) !== 0 && (u & 42) !== 0 ? t === Ei ? Pn++ : (Pn = 0, Ei = t) : (Pn = 0, Ei = null), eu(0);
    }
  }
  function ig(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Un(t)));
  }
  function Oi() {
    return tn !== null && (tn.skipTransition(), tn = null), Kr(), Jr(), Fr(), $r();
  }
  function $r() {
    if (Ae !== 5) return !1;
    var e = Vt, t = Zr;
    Zr = 0;
    var a = nc(la), l = Y.T, n = L.p;
    try {
      L.p = 32 > a ? 32 : a, Y.T = null, a = Vr, Vr = null;
      var u = Vt, i = la;
      if (Ae = 0, xl = Vt = null, la = 0, (ge & 6) !== 0) throw Error(s(331));
      var o = ge;
      if (ge |= 4, Ld(u.current), Qd(
        u,
        u.current,
        i,
        a
      ), ge = o, eu(0, !1), vt && typeof vt.onPostCommitFiberRoot == "function")
        try {
          vt.onPostCommitFiberRoot(yn, u);
        } catch {
        }
      return !0;
    } finally {
      L.p = n, Y.T = l, ig(e, t);
    }
  }
  function cg(e, t, a) {
    t = wt(a, t), t = gr(e.stateNode, t, 2), e = Ua(e, t, 2), e !== null && (xn(e, 2), na(e));
  }
  function ve(e, t, a) {
    if (e.tag === 3)
      cg(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          cg(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Qa === null || !Qa.has(l))) {
            e = wt(a, e), a = ld(2), l = Ua(t, a, 2), l !== null && (nd(
              a,
              l,
              t,
              e
            ), xn(l, 2), na(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function Wr(e, t, a) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new A0();
      var n = /* @__PURE__ */ new Set();
      l.set(t, n);
    } else
      n = l.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), l.set(t, n));
    n.has(a) || (Xr = !0, n.add(a), e = H0.bind(null, e, t, a), t.then(e, e));
  }
  function H0(e, t, a) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, ze === e && (ne & a) === a && ((Me === 4 || Me === 3 && (ne & 62914560) === ne && 300 > pt() - Si) && (ge & 2) === 0 ? un(e, 0) : zi |= a, en === ne && (en = 0)), na(e);
  }
  function rg(e, t) {
    t === 0 && (t = ko()), e = nl(e, t), e !== null && (xn(e, t), na(e));
  }
  function q0(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), rg(e, a);
  }
  function B0(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var l = e.stateNode, n = e.memoizedState;
        n !== null && (a = n.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      case 22:
        l = e.stateNode._retryCache;
        break;
      default:
        throw Error(s(314));
    }
    l !== null && l.delete(t), rg(e, a);
  }
  function Y0(e, t) {
    return ec(e, t);
  }
  var rn = null, on = null, Ir = !1, Mi = !1, Pr = !1, Va = 0;
  function na(e) {
    e !== on && e.next === null && (on === null ? rn = on = e : on = on.next = e), Mi = !0, Ir || (Ir = !0, X0());
  }
  function eu(e, t) {
    if (!Pr && Mi) {
      Pr = !0;
      do
        for (var a = !1, l = rn; l !== null; ) {
          if (e !== 0) {
            var n = l.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = l.suspendedLanes, o = l.pingedLanes;
              u = (1 << 31 - yt(42 | e) + 1) - 1, u &= n & ~(i & ~o), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (a = !0, dg(l, u));
          } else
            u = ne, u = zu(
              l,
              l === ze ? u : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (u & 3) === 0 || bn(l, u) || (a = !0, dg(l, u));
          l = l.next;
        }
      while (a);
      Pr = !1;
    }
  }
  function G0() {
    og();
  }
  function og() {
    Mi = Ir = !1;
    var e = 0;
    Va !== 0 && I0() && (e = Va);
    for (var t = pt(), a = null, l = rn; l !== null; ) {
      var n = l.next, u = fg(l, t);
      u === 0 ? (l.next = null, a === null ? rn = n : a.next = n, n === null && (on = a)) : (a = l, (e !== 0 || (u & 3) !== 0) && (Mi = !0)), l = n;
    }
    Ae !== 0 && Ae !== 5 || eu(e), Va !== 0 && (Va = 0);
  }
  function fg(e, t) {
    for (var a = e.suspendedLanes, l = e.pingedLanes, n = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - yt(u), o = 1 << i, f = n[i];
      f === -1 ? ((o & a) === 0 || (o & l) !== 0) && (n[i] = nh(o, t)) : f <= t && (e.expiredLanes |= o), u &= ~o;
    }
    if (t = ze, a = ne, a = zu(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, a === 0 || e === t && (pe === 2 || pe === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && tc(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || bn(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (l !== null && tc(l), nc(a)) {
        case 2:
        case 8:
          a = Zo;
          break;
        case 32:
          a = vu;
          break;
        case 268435456:
          a = Vo;
          break;
        default:
          a = vu;
      }
      return l = sg.bind(null, e), a = ec(a, l), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return l !== null && l !== null && tc(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function sg(e, t) {
    if (Ae !== 0 && Ae !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (Oi() && e.callbackNode !== a)
      return null;
    var l = ne;
    return l = zu(
      e,
      e === ze ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : ($d(e, l, t), fg(e, pt()), e.callbackNode != null && e.callbackNode === a ? sg.bind(null, e) : null);
  }
  function dg(e, t) {
    if (Oi()) return null;
    $d(e, t, !0);
  }
  function X0() {
    ep(function() {
      (ge & 6) !== 0 ? ec(
        Qo,
        G0
      ) : og();
    });
  }
  function eo() {
    if (Va === 0) {
      var e = fl;
      e === 0 && (e = yu, yu <<= 1, (yu & 261888) === 0 && (yu = 256)), Va = e;
    }
    return Va;
  }
  function gg(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ju(e);
  }
  function Q0(e, t, a, l, n) {
    if (t === "submit" && a && a.stateNode === n) {
      var u = gg(
        (n[ct] || null).action
      ), i = l.submitter;
      i && (t = (t = i[ct] || null) ? gg(t.formAction) : i.getAttribute("formAction"), t !== null && (u = t, i = null));
      var o = new Mu(
        "action",
        "action",
        null,
        l,
        n
      );
      e.push({
        event: o,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (Va !== 0) {
                  var f = new FormData(n, i);
                  rr(
                    a,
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
                typeof u == "function" && (o.preventDefault(), f = new FormData(n, i), rr(
                  a,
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
  for (var to = 0; to < jc.length; to++) {
    var ao = jc[to], Z0 = ao.toLowerCase(), V0 = ao[0].toUpperCase() + ao.slice(1);
    Gt(
      Z0,
      "on" + V0
    );
  }
  Gt(Yf, "onAnimationEnd"), Gt(Gf, "onAnimationIteration"), Gt(Xf, "onAnimationStart"), Gt("dblclick", "onDoubleClick"), Gt("focusin", "onFocus"), Gt("focusout", "onBlur"), Gt(Ph, "onTransitionRun"), Gt(e0, "onTransitionStart"), Gt(t0, "onTransitionCancel"), Gt(Qf, "onTransitionEnd"), Ml("onMouseEnter", ["mouseout", "mouseover"]), Ml("onMouseLeave", ["mouseout", "mouseover"]), Ml("onPointerEnter", ["pointerout", "pointerover"]), Ml("onPointerLeave", ["pointerout", "pointerover"]), tl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), tl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), tl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), tl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), tl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), tl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var tu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), L0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tu)
  );
  function mg(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var l = e[a], n = l.event;
      l = l.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var i = l.length - 1; 0 <= i; i--) {
            var o = l[i], f = o.instance, p = o.currentTarget;
            if (o = o.listener, f !== u && n.isPropagationStopped())
              break e;
            u = o, n.currentTarget = p;
            try {
              u(n);
            } catch (z) {
              Du(z);
            }
            n.currentTarget = null, u = f;
          }
        else
          for (i = 0; i < l.length; i++) {
            if (o = l[i], f = o.instance, p = o.currentTarget, o = o.listener, f !== u && n.isPropagationStopped())
              break e;
            u = o, n.currentTarget = p;
            try {
              u(n);
            } catch (z) {
              Du(z);
            }
            n.currentTarget = null, u = f;
          }
      }
    }
  }
  function te(e, t) {
    var a = t[Io];
    a === void 0 && (a = t[Io] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    a.has(l) || (hg(t, e, 2, !1), a.add(l));
  }
  function lo(e, t, a) {
    var l = 0;
    t && (l |= 4), hg(
      a,
      e,
      l,
      t
    );
  }
  var wi = "_reactListening" + Math.random().toString(36).slice(2);
  function no(e) {
    if (!e[wi]) {
      e[wi] = !0, tf.forEach(function(a) {
        a !== "selectionchange" && (L0.has(a) || lo(a, !1, e), lo(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[wi] || (t[wi] = !0, lo("selectionchange", !1, t));
    }
  }
  function hg(e, t, a, l) {
    switch (nm(t)) {
      case 2:
        var n = qp;
        break;
      case 8:
        n = Bp;
        break;
      default:
        n = Eo;
    }
    a = n.bind(
      null,
      t,
      a,
      e
    ), n = void 0, !dc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0), l ? n !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: n
    }) : e.addEventListener(t, a, !0) : n !== void 0 ? e.addEventListener(t, a, {
      passive: n
    }) : e.addEventListener(t, a, !1);
  }
  function uo(e, t, a, l, n) {
    var u = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var i = l.tag;
        if (i === 3 || i === 4) {
          var o = l.stateNode.containerInfo;
          if (o === n) break;
          if (i === 4)
            for (i = l.return; i !== null; ) {
              var f = i.tag;
              if ((f === 3 || f === 4) && i.stateNode.containerInfo === n)
                return;
              i = i.return;
            }
          for (; o !== null; ) {
            if (i = el(o), i === null) return;
            if (f = i.tag, f === 5 || f === 6 || f === 26 || f === 27) {
              l = u = i;
              continue e;
            }
            o = o.parentNode;
          }
        }
        l = l.return;
      }
    hf(function() {
      var p = u, z = fc(a), E = [];
      e: {
        var m = Zf.get(e);
        if (m !== void 0) {
          var y = Mu, C = e;
          switch (e) {
            case "keypress":
              if (Au(a) === 0) break e;
            case "keydown":
            case "keyup":
              y = Oh;
              break;
            case "focusin":
              C = "focus", y = pc;
              break;
            case "focusout":
              C = "blur", y = pc;
              break;
            case "beforeblur":
            case "afterblur":
              y = pc;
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
              y = yf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              y = vh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              y = Uh;
              break;
            case Yf:
            case Gf:
            case Xf:
              y = xh;
              break;
            case Qf:
              y = Hh;
              break;
            case "scroll":
            case "scrollend":
              y = hh;
              break;
            case "wheel":
              y = Bh;
              break;
            case "copy":
            case "cut":
            case "paste":
              y = Sh;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              y = xf;
              break;
            case "submit":
              y = Ch;
              break;
            case "toggle":
            case "beforetoggle":
              y = Gh;
          }
          var H = (t & 4) !== 0, $ = !H && (e === "scroll" || e === "scrollend"), h = H ? m !== null ? m + "Capture" : null : m;
          H = [];
          for (var g = p, v; g !== null; ) {
            var T = g;
            if (v = T.stateNode, T = T.tag, T !== 5 && T !== 26 && T !== 27 || v === null || h === null || (T = _n(g, h), T != null && H.push(
              au(g, T, v)
            )), $) break;
            g = g.return;
          }
          0 < H.length && (m = new y(
            m,
            C,
            null,
            a,
            z
          ), E.push({ event: m, listeners: H }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (y = e === "mouseover" || e === "pointerover", m = e === "mouseout" || e === "pointerout", y && a !== oc && (C = a.relatedTarget || a.fromElement) && (el(C) || C[Nl]))
            break e;
          (m || y) && (C = z.window === z ? z : (y = z.ownerDocument) ? y.defaultView || y.parentWindow : window, m ? (y = a.relatedTarget || a.toElement, m = p, y = y ? el(y) : null, y !== null && ($ = N(y), H = y.tag, y !== $ || H !== 5 && H !== 27 && H !== 6) && (y = null)) : (m = null, y = p), m !== y && (H = yf, T = "onMouseLeave", h = "onMouseEnter", g = "mouse", (e === "pointerout" || e === "pointerover") && (H = xf, T = "onPointerLeave", h = "onPointerEnter", g = "pointer"), $ = m == null ? C : Sn(m), v = y == null ? C : Sn(y), C = new H(
            T,
            g + "leave",
            m,
            a,
            z
          ), C.target = $, C.relatedTarget = v, T = null, el(z) === p && (H = new H(
            h,
            g + "enter",
            y,
            a,
            z
          ), H.target = v, H.relatedTarget = $, T = H), $ = T, H = m && y ? je(
            m,
            y,
            k0
          ) : null, m !== null && pg(
            E,
            C,
            m,
            H,
            !1
          ), y !== null && $ !== null && pg(
            E,
            $,
            y,
            H,
            !0
          )));
        }
        e: {
          if (m = p ? Sn(p) : window, y = m.nodeName && m.nodeName.toLowerCase(), y === "select" || y === "input" && m.type === "file")
            var R = Af;
          else if (jf(m))
            if (Of)
              R = $h;
            else {
              R = Jh;
              var ue = Kh;
            }
          else
            y = m.nodeName, !y || y.toLowerCase() !== "input" || m.type !== "checkbox" && m.type !== "radio" ? p && rc(p.elementType) && (R = Af) : R = Fh;
          if (R && (R = R(e, p))) {
            Nf(
              E,
              R,
              a,
              z
            );
            break e;
          }
          ue && ue(e, m, p);
        }
        switch (ue = p ? Sn(p) : window, e) {
          case "focusin":
            (jf(ue) || ue.contentEditable === "true") && (Hl = ue, _c = p, wn = null);
            break;
          case "focusout":
            wn = _c = Hl = null;
            break;
          case "mousedown":
            Tc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Tc = !1, qf(E, a, z);
            break;
          case "selectionchange":
            if (Ih) break;
          case "keydown":
          case "keyup":
            qf(E, a, z);
        }
        var G;
        if (yc)
          e: {
            switch (e) {
              case "compositionstart":
                var V = "onCompositionStart";
                break e;
              case "compositionend":
                V = "onCompositionEnd";
                break e;
              case "compositionupdate":
                V = "onCompositionUpdate";
                break e;
            }
            V = void 0;
          }
        else
          Rl ? Tf(e, a) && (V = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (V = "onCompositionStart");
        V && (zf && a.locale !== "ko" && (Rl || V !== "onCompositionStart" ? V === "onCompositionEnd" && Rl && (G = pf()) : (Ea = z, gc = "value" in Ea ? Ea.value : Ea.textContent, Rl = !0)), ue = Ci(p, V), 0 < ue.length && (V = new bf(
          V,
          e,
          null,
          a,
          z
        ), E.push({ event: V, listeners: ue }), G ? V.data = G : (G = Ef(a), G !== null && (V.data = G)))), (G = Qh ? Zh(e, a) : Vh(e, a)) && (V = Ci(p, "onBeforeInput"), 0 < V.length && (ue = new bf(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          z
        ), E.push({
          event: ue,
          listeners: V
        }), ue.data = G)), Q0(
          E,
          e,
          p,
          a,
          z
        );
      }
      mg(E, t);
    });
  }
  function au(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function Ci(e, t) {
    for (var a = t + "Capture", l = []; e !== null; ) {
      var n = e, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = _n(e, a), n != null && l.unshift(
        au(e, n, u)
      ), n = _n(e, t), n != null && l.push(
        au(e, n, u)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function k0(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function pg(e, t, a, l, n) {
    for (var u = t._reactName, i = []; a !== null && a !== l; ) {
      var o = a, f = o.alternate, p = o.stateNode;
      if (o = o.tag, f !== null && f === l) break;
      o !== 5 && o !== 26 && o !== 27 || p === null || (f = p, n ? (p = _n(a, u), p != null && i.unshift(
        au(a, p, f)
      )) : n || (p = _n(a, u), p != null && i.push(
        au(a, p, f)
      ))), a = a.return;
    }
    i.length !== 0 && e.push({ event: t, listeners: i });
  }
  var K0 = /\r\n?/g, J0 = /\u0000|\uFFFD/g;
  function vg(e) {
    return (typeof e == "string" ? e : "" + e).replace(K0, `
`).replace(J0, "");
  }
  function yg(e, t) {
    return t = vg(t), vg(e) === t;
  }
  function ye(e, t, a, l, n, u) {
    switch (a) {
      case "children":
        if (typeof l == "string")
          t === "body" || t === "textarea" && l === "" || Cl(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          t !== "body" && Cl(e, "" + l);
        else return;
        break;
      case "className":
        Eu(e, "class", l);
        break;
      case "tabIndex":
        Eu(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Eu(e, a, l);
        break;
      case "style":
        gf(e, l, u);
        return;
      case "data":
        if (t !== "object") {
          Eu(e, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (t !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = ju(l), e.setAttribute(a, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (a === "formAction" ? (t !== "input" && ye(e, t, "name", n.name, n, null), ye(
            e,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), ye(
            e,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), ye(
            e,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (ye(e, t, "encType", n.encType, n, null), ye(e, t, "method", n.method, n, null), ye(e, t, "target", n.target, n, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = ju(l), e.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (e.onclick = Jt);
        return;
      case "onScroll":
        l != null && te("scroll", e);
        return;
      case "onScrollEnd":
        l != null && te("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(s(61));
          if (a = l.__html, a != null) {
            if (n.children != null) throw Error(s(60));
            (u != null ? u.__html : void 0) !== a && (e.innerHTML = a);
          }
        }
        break;
      case "multiple":
        e.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        e.muted = l && typeof l != "function" && typeof l != "symbol";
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
          e.removeAttribute("xlink:href");
          break;
        }
        a = ju(l), e.setAttributeNS(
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
        l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, l) : e.removeAttribute(a);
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
        l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, "") : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        l === !0 ? e.setAttribute(a, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, l) : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? e.setAttribute(a, l) : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? e.removeAttribute(a) : e.setAttribute(a, l);
        break;
      case "popover":
        te("beforetoggle", e), te("toggle", e), Tu(e, "popover", l);
        break;
      case "xlinkActuate":
        ra(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        ra(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        ra(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        ra(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        ra(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        ra(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        ra(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        ra(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        ra(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        Tu(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N")
          a = gh.get(a) || a, Tu(e, a, l);
        else return;
    }
    fe = !0;
  }
  function io(e, t, a, l, n, u) {
    switch (a) {
      case "style":
        gf(e, l, u);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(s(61));
          if (a = l.__html, a != null) {
            if (n.children != null) throw Error(s(60));
            (u != null ? u.__html : void 0) !== a && (e.innerHTML = a);
          }
        }
        break;
      case "children":
        if (typeof l == "string") Cl(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          Cl(e, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && te("scroll", e);
        return;
      case "onScrollEnd":
        l != null && te("scrollend", e);
        return;
      case "onClick":
        l != null && (e.onclick = Jt);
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
        if (!af.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (n = a.endsWith("Capture"), u = a.slice(2, n ? a.length - 7 : void 0), t = e[ct] || null, t = t != null ? t[a] : null, typeof t == "function" && e.removeEventListener(u, t, n), typeof l == "function")) {
              typeof t != "function" && t !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(u, l, n);
              break e;
            }
            fe = !0, a in e ? e[a] = l : l === !0 ? e.setAttribute(a, "") : Tu(e, a, l);
          }
        return;
    }
    fe = !0;
  }
  function We(e, t, a) {
    switch (t) {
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
        te("error", e), te("load", e);
        var l = !1, n = !1, u;
        for (u in a)
          if (a.hasOwnProperty(u)) {
            var i = a[u];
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
                  throw Error(s(137, t));
                default:
                  ye(e, t, u, i, a, null);
              }
          }
        n && ye(e, t, "srcSet", a.srcSet, a, null), l && ye(e, t, "src", a.src, a, null);
        return;
      case "input":
        te("invalid", e);
        var o = u = i = n = null, f = null, p = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var z = a[l];
            if (z != null)
              switch (l) {
                case "name":
                  n = z;
                  break;
                case "type":
                  i = z;
                  break;
                case "checked":
                  f = z;
                  break;
                case "defaultChecked":
                  p = z;
                  break;
                case "value":
                  u = z;
                  break;
                case "defaultValue":
                  o = z;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (z != null)
                    throw Error(s(137, t));
                  break;
                default:
                  ye(e, t, l, z, a, null);
              }
          }
        of(
          e,
          u,
          o,
          f,
          p,
          i,
          n,
          !1
        );
        return;
      case "select":
        te("invalid", e), l = i = u = null;
        for (n in a)
          if (a.hasOwnProperty(n) && (o = a[n], o != null))
            switch (n) {
              case "value":
                u = o;
                break;
              case "defaultValue":
                i = o;
                break;
              case "multiple":
                l = o;
              default:
                ye(e, t, n, o, a, null);
            }
        t = u, a = i, e.multiple = !!l, t != null ? wl(e, !!l, t, !1) : a != null && wl(e, !!l, a, !0);
        return;
      case "textarea":
        te("invalid", e), u = n = l = null;
        for (i in a)
          if (a.hasOwnProperty(i) && (o = a[i], o != null))
            switch (i) {
              case "value":
                l = o;
                break;
              case "defaultValue":
                n = o;
                break;
              case "children":
                u = o;
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(s(91));
                break;
              default:
                ye(e, t, i, o, a, null);
            }
        sf(e, l, n, u);
        return;
      case "option":
        for (f in a)
          if (a.hasOwnProperty(f) && (l = a[f], l != null))
            switch (f) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                ye(e, t, f, l, a, null);
            }
        return;
      case "dialog":
        te("beforetoggle", e), te("toggle", e), te("cancel", e), te("close", e);
        break;
      case "iframe":
      case "object":
        te("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < tu.length; l++)
          te(tu[l], e);
        break;
      case "image":
        te("error", e), te("load", e);
        break;
      case "details":
        te("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        te("error", e), te("load", e);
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
        for (p in a)
          if (a.hasOwnProperty(p) && (l = a[p], l != null))
            switch (p) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(s(137, t));
              default:
                ye(e, t, p, l, a, null);
            }
        return;
      default:
        if (rc(t)) {
          for (z in a)
            a.hasOwnProperty(z) && (l = a[z], l !== void 0 && io(
              e,
              t,
              z,
              l,
              a,
              void 0
            ));
          return;
        }
    }
    for (o in a)
      a.hasOwnProperty(o) && (l = a[o], l != null && ye(e, t, o, l, a, null));
  }
  var F0 = {};
  function $0(e, t, a, l) {
    switch (t) {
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
        var n = null, u = null, i = null, o = null, f = null, p = null, z = null;
        for (y in a) {
          var E = a[y];
          if (a.hasOwnProperty(y) && E != null)
            switch (y) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = E;
              default:
                l.hasOwnProperty(y) || ye(e, t, y, null, l, E);
            }
        }
        for (var m in l) {
          var y = l[m];
          if (E = a[m], l.hasOwnProperty(m) && (y != null || E != null))
            switch (m) {
              case "type":
                y !== E && (fe = !0), u = y;
                break;
              case "name":
                y !== E && (fe = !0), n = y;
                break;
              case "checked":
                y !== E && (fe = !0), p = y;
                break;
              case "defaultChecked":
                y !== E && (fe = !0), z = y;
                break;
              case "value":
                y !== E && (fe = !0), i = y;
                break;
              case "defaultValue":
                y !== E && (fe = !0), o = y;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (y != null)
                  throw Error(s(137, t));
                break;
              default:
                y !== E && ye(
                  e,
                  t,
                  m,
                  y,
                  l,
                  E
                );
            }
        }
        ic(
          e,
          i,
          o,
          f,
          p,
          z,
          u,
          n
        );
        return;
      case "select":
        y = i = o = m = null;
        for (u in a)
          if (f = a[u], a.hasOwnProperty(u) && f != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                y = f;
              default:
                l.hasOwnProperty(u) || ye(
                  e,
                  t,
                  u,
                  null,
                  l,
                  f
                );
            }
        for (n in l)
          if (u = l[n], f = a[n], l.hasOwnProperty(n) && (u != null || f != null))
            switch (n) {
              case "value":
                u !== f && (fe = !0), m = u;
                break;
              case "defaultValue":
                u !== f && (fe = !0), o = u;
                break;
              case "multiple":
                u !== f && (fe = !0), i = u;
              default:
                u !== f && ye(
                  e,
                  t,
                  n,
                  u,
                  l,
                  f
                );
            }
        t = o, a = i, l = y, m != null ? wl(e, !!a, m, !1) : !!l != !!a && (t != null ? wl(e, !!a, t, !0) : wl(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        y = m = null;
        for (o in a)
          if (n = a[o], a.hasOwnProperty(o) && n != null && !l.hasOwnProperty(o))
            switch (o) {
              case "value":
                break;
              case "children":
                break;
              default:
                ye(e, t, o, null, l, n);
            }
        for (i in l)
          if (n = l[i], u = a[i], l.hasOwnProperty(i) && (n != null || u != null))
            switch (i) {
              case "value":
                n !== u && (fe = !0), m = n;
                break;
              case "defaultValue":
                n !== u && (fe = !0), y = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(s(91));
                break;
              default:
                n !== u && ye(e, t, i, n, l, u);
            }
        ff(e, m, y);
        return;
      case "option":
        for (var C in a)
          if (m = a[C], a.hasOwnProperty(C) && m != null && !l.hasOwnProperty(C))
            switch (C) {
              case "selected":
                e.selected = !1;
                break;
              default:
                ye(
                  e,
                  t,
                  C,
                  null,
                  l,
                  m
                );
            }
        for (f in l)
          if (m = l[f], y = a[f], l.hasOwnProperty(f) && m !== y && (m != null || y != null))
            switch (f) {
              case "selected":
                m !== y && (fe = !0), e.selected = m && typeof m != "function" && typeof m != "symbol";
                break;
              default:
                ye(
                  e,
                  t,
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
        for (var H in a)
          m = a[H], a.hasOwnProperty(H) && m != null && !l.hasOwnProperty(H) && ye(e, t, H, null, l, m);
        for (p in l)
          if (m = l[p], y = a[p], l.hasOwnProperty(p) && m !== y && (m != null || y != null))
            switch (p) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (m != null)
                  throw Error(s(137, t));
                break;
              default:
                ye(
                  e,
                  t,
                  p,
                  m,
                  l,
                  y
                );
            }
        return;
      default:
        if (rc(t)) {
          for (var $ in a)
            m = a[$], a.hasOwnProperty($) && m !== void 0 && !l.hasOwnProperty($) && io(
              e,
              t,
              $,
              void 0,
              l,
              m
            );
          for (z in l)
            m = l[z], y = a[z], !l.hasOwnProperty(z) || m === y || m === void 0 && y === void 0 || io(
              e,
              t,
              z,
              m,
              l,
              y
            );
          return;
        }
    }
    for (var h in a)
      m = a[h], a.hasOwnProperty(h) && m != null && !l.hasOwnProperty(h) && ye(e, t, h, null, l, m);
    for (E in l)
      m = l[E], y = a[E], !l.hasOwnProperty(E) || m === y || m == null && y == null || ye(e, t, E, m, l, y);
  }
  function bg(e) {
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
  function W0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var n = a[l], u = n.transferSize, i = n.initiatorType, o = n.duration;
        if (u && o && bg(i)) {
          for (i = 0, o = n.responseEnd, l += 1; l < a.length; l++) {
            var f = a[l], p = f.startTime;
            if (p > o) break;
            var z = f.transferSize, E = f.initiatorType;
            z && bg(E) && (f = f.responseEnd, i += z * (f < o ? 1 : (o - p) / (f - p)));
          }
          if (--l, t += 8 * (u + i) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var co = null, ro = null;
  function lu(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function xg(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function zg(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function Sg(e, t, a, l) {
    return a = lu(
      a
    ).createElement(e), a[ke] = l, a[ct] = t, We(a, e, t), Ge(a), a;
  }
  function oo(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var fo = null;
  function I0() {
    var e = window.event;
    return e && e.type === "popstate" ? e === fo ? !1 : (fo = e, !0) : (fo = null, !1);
  }
  var so = typeof setTimeout == "function" ? setTimeout : void 0, P0 = typeof clearTimeout == "function" ? clearTimeout : void 0, _g = typeof Promise == "function" ? Promise : void 0, Tg = typeof requestAnimationFrame == "function" ? requestAnimationFrame : so, ep = typeof queueMicrotask == "function" ? queueMicrotask : typeof _g < "u" ? function(e) {
    return _g.resolve(null).then(e).catch(tp);
  } : so;
  function tp(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function La(e) {
    return e === "head";
  }
  function Eg(e, t) {
    var a = t, l = 0;
    do {
      var n = a.nextSibling;
      if (e.removeChild(a), n && n.nodeType === 8)
        if (a = n.data, a === "/$" || a === "/&") {
          if (l === 0) {
            e.removeChild(n), pn(t);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          l++;
        else if (a === "html")
          xo(
            e.ownerDocument.documentElement
          );
        else if (a === "head") {
          a = e.ownerDocument.head, xo(a);
          for (var u = a.firstChild; u; ) {
            var i = u.nextSibling, o = u.nodeName;
            u[zn] || o === "SCRIPT" || o === "STYLE" || o === "LINK" && u.rel.toLowerCase() === "stylesheet" || a.removeChild(u), u = i;
          }
        } else
          a === "body" && xo(e.ownerDocument.body);
      a = n;
    } while (a);
    pn(t);
  }
  function jg(e, t) {
    var a = e;
    e = 0;
    do {
      var l = a.nextSibling;
      if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), l && l.nodeType === 8)
        if (a = l.data, a === "/$") {
          if (e === 0) break;
          e--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || e++;
      a = l;
    } while (a);
  }
  function Ng(e, t, a) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, a != null && (e.style.viewTransitionClass = a), a = getComputedStyle(e), a.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var l = 1;
      else
        for (var n = l = 0; n < t.length; n++) {
          var u = t[n];
          0 < u.width && 0 < u.height && l++;
        }
      l === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + a.paddingTop, e.marginBottom = "-" + a.paddingBottom);
    }
  }
  function Ag(e, t) {
    e = e.style, t = t.style;
    var a = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), a = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (a = t.display, e.display = a == null || typeof a == "boolean" ? "" : a, a = t.margin, a != null ? e.margin = a : (a = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = a == null || typeof a == "boolean" ? "" : a, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function ap(e, t, a) {
    return a = a.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= a.innerHeight && e.left <= a.innerWidth
    };
  }
  function go(e) {
    var t = e.getBoundingClientRect(), a = getComputedStyle(e);
    return ap(t, a, e);
  }
  function lp(e) {
    return e.documentElement.clientHeight;
  }
  function np(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function up(e, t, a, l, n, u, i, o, f) {
    var p = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var z = p.startViewTransition({
        update: function() {
          var m = p.defaultView, y = m.navigation && m.navigation.transition, C = p.fonts.status;
          l();
          var H = [];
          if (C === "loaded" && (lp(p), p.fonts.status === "loading" && H.push(p.fonts.ready)), C = H.length, e !== null)
            for (var $ = e.suspenseyImages, h = 0, g = 0; g < $.length; g++) {
              var v = $[g];
              if (!v.complete) {
                var T = v.getBoundingClientRect();
                if (0 < T.bottom && 0 < T.right && T.top < m.innerHeight && T.left < m.innerWidth) {
                  if (h += Fg(v), h > Ri) {
                    H.length = C;
                    break;
                  }
                  v = new Promise(
                    np.bind(v)
                  ), H.push(v);
                }
              }
            }
          if (0 < H.length)
            return m = Promise.race([
              Promise.all(H),
              new Promise(function(R) {
                return setTimeout(R, 500);
              })
            ]).then(n, n), (y ? Promise.allSettled([y.finished, m]) : m).then(u, u);
          if (n(), y)
            return y.finished.then(
              u,
              u
            );
          u();
        },
        types: a
      });
      p.__reactViewTransition = z;
      var E = [];
      return z.ready.then(
        function() {
          for (var m = p.documentElement.getAnimations({
            subtree: !0
          }), y = 0; y < m.length; y++) {
            var C = m[y], H = C.effect, $ = H.pseudoElement;
            if ($ != null && $.startsWith("::view-transition")) {
              E.push(C), C = H.getKeyframes();
              for (var h = $ = void 0, g = !0, v = 0; v < C.length; v++) {
                var T = C[v], R = T.width;
                if ($ === void 0) $ = R;
                else if ($ !== R) {
                  g = !1;
                  break;
                }
                if (R = T.height, h === void 0) h = R;
                else if (h !== R) {
                  g = !1;
                  break;
                }
                delete T.width, delete T.height, T.transform === "none" && delete T.transform;
              }
              g && $ !== void 0 && h !== void 0 && (H.setKeyframes(C), g = getComputedStyle(
                H.target,
                H.pseudoElement
              ), g.width !== $ || g.height !== h) && (g = C[0], g.width = $, g.height = h, g = C[C.length - 1], g.width = $, g.height = h, H.setKeyframes(C));
            }
          }
          i();
        },
        function(m) {
          p.__reactViewTransition === z && (p.__reactViewTransition = null);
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
      ), z.finished.finally(function() {
        for (var m = 0; m < E.length; m++)
          E[m].cancel();
        p.__reactViewTransition === z && (p.__reactViewTransition = null), o();
      }), z;
    } catch {
      return l(), n(), i(), null;
    }
  }
  function zl(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  zl.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : J({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, zl.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, a = e.getAnimations({ subtree: !0 }), l = [], n = 0; n < a.length; n++) {
      var u = a[n].effect;
      u !== null && u.target === e && u.pseudoElement === t && l.push(a[n]);
    }
    return l;
  }, zl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Og(e) {
    return {
      name: e,
      group: new zl("group", e),
      imagePair: new zl("image-pair", e),
      old: new zl("old", e),
      new: new zl("new", e)
    };
  }
  function jt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  jt.prototype.addEventListener = function(e, t, a) {
    var l = null, n = null;
    if (!(a != null && typeof a != "boolean" && (l = a.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (wg(u, e, t, a) === -1) {
        var i = this, o = t;
        a != null && typeof a != "boolean" && a.once === !0 && (o = function(f) {
          i.removeEventListener(
            e,
            t,
            a
          ), typeof t == "function" ? t.call(this, f) : t.handleEvent(f);
        }), l !== null && (n = i.removeEventListener.bind(
          i,
          e,
          t,
          a
        ), l.addEventListener("abort", n, { once: !0 }), n = l.removeEventListener.bind(l, "abort", n)), l = fn(a), u.push({
          type: e,
          listener: t,
          optionsOrUseCapture: a,
          attachedListener: o,
          cleanup: n
        }), x(
          this._fragmentFiber.child,
          !1,
          ip,
          e,
          o,
          l
        );
      }
      this._eventListeners = u;
    }
  };
  function ip(e, t, a, l) {
    return le(e).addEventListener(
      t,
      a,
      l
    ), !1;
  }
  jt.prototype.removeEventListener = function(e, t, a) {
    var l = this._eventListeners;
    if (l !== null && (t = wg(
      l,
      e,
      t,
      a
    ), t !== -1)) {
      var n = l[t];
      a = n.attachedListener;
      var u = n.cleanup;
      n = fn(n.optionsOrUseCapture), x(
        this._fragmentFiber.child,
        !1,
        cp,
        e,
        a,
        n
      ), l.splice(t, 1), u !== null && u();
    }
  };
  function cp(e, t, a, l) {
    return le(e).removeEventListener(
      t,
      a,
      l
    ), !1;
  }
  function fn(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Mg(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function wg(e, t, a, l) {
    if (e.length === 0) return -1;
    l = Mg(l);
    for (var n = 0; n < e.length; n++) {
      var u = e[n];
      if (u.type === t && u.listener === a && Mg(u.optionsOrUseCapture) === l)
        return n;
    }
    return -1;
  }
  jt.prototype.dispatchEvent = function(e) {
    var t = X(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = le(t);
    var a = this._eventListeners;
    if (a !== null && 0 < a.length || !e.bubbles) {
      var l = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (a)
        for (var n = 0; n < a.length; n++) {
          var u = a[n];
          l.addEventListener(
            u.type,
            u.attachedListener,
            fn(u.optionsOrUseCapture)
          );
        }
      if (t.appendChild(l), e = l.dispatchEvent(e), a)
        for (n = 0; n < a.length; n++)
          u = a[n], l.removeEventListener(
            u.type,
            u.attachedListener,
            fn(u.optionsOrUseCapture)
          );
      return t.removeChild(l), e;
    }
    return t.dispatchEvent(e);
  }, jt.prototype.focus = function(e) {
    x(
      this._fragmentFiber.child,
      !0,
      Cg,
      e,
      void 0,
      void 0
    );
  };
  function Cg(e, t) {
    return e.tag === 6 ? !1 : (e = le(e), bp(e, t));
  }
  jt.prototype.focusLast = function(e) {
    var t = [];
    x(
      this._fragmentFiber.child,
      !0,
      mo,
      t,
      void 0,
      void 0
    );
    for (var a = t.length - 1; 0 <= a && !Cg(t[a], e); a--) ;
  };
  function mo(e, t) {
    return t.push(e), !1;
  }
  jt.prototype.blur = function() {
    var e = X(
      this._fragmentFiber
    );
    e !== null && (e = le(e), e = lu(e).activeElement, e !== null && x(
      this._fragmentFiber.child,
      !1,
      rp,
      e,
      void 0,
      void 0
    ));
  };
  function rp(e, t) {
    return e.tag === 6 ? !1 : (e = le(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  jt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), x(
      this._fragmentFiber.child,
      !1,
      op,
      e,
      void 0,
      void 0
    );
  };
  function op(e, t) {
    return e.tag === 6 || (e = le(e), t.observe(e)), !1;
  }
  jt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), x(
        this._fragmentFiber.child,
        !1,
        fp,
        e,
        void 0,
        void 0
      );
      for (var a = t = 0; a < Lt.length; a++) {
        var l = Lt[a];
        l.fragmentInstance === this && l.observer === e ? e.unobserve(l.instance) : Lt[t++] = l;
      }
      Lt.length = t;
    }
  };
  function fp(e, t) {
    return e.tag === 6 || (e = le(e), t.unobserve(e)), !1;
  }
  var Lt = [], ho = !1;
  function sp(e, t, a) {
    Lt.push({
      fragmentInstance: e,
      observer: t,
      instance: a
    }), ho || (ho = !0, xp(function() {
      ho = !1;
      var l = Lt;
      Lt = [];
      for (var n = 0; n < l.length; n++) {
        var u = l[n];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  jt.prototype.getClientRects = function() {
    var e = [];
    return x(
      this._fragmentFiber.child,
      !1,
      dp,
      e,
      void 0,
      void 0
    ), e;
  };
  function dp(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var a = e.ownerDocument.createRange();
      a.selectNodeContents(e), t.push.apply(t, a.getClientRects());
    } else
      e = le(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  jt.prototype.getRootNode = function(e) {
    var t = X(
      this._fragmentFiber
    );
    return t === null ? this : le(t).getRootNode(e);
  }, jt.prototype.compareDocumentPosition = function(e) {
    var t = X(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var a = [];
    x(
      this._fragmentFiber.child,
      !1,
      mo,
      a,
      void 0,
      void 0
    );
    var l = le(t);
    if (a.length === 0) {
      if (a = l, Ee(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (a = t);
      }
      t = this._fragmentFiber;
      var n = l = a.compareDocumentPosition(e);
      return a === e ? n = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (a = Ye(t)[1], a === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (e = le(a).compareDocumentPosition(
        e
      ), n = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = le(a[0]), n = le(a[a.length - 1]);
    var u = Ee(this._fragmentFiber) ? t.parentElement : l;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = t.compareDocumentPosition(e), o = n.compareDocumentPosition(e), f = i & Node.DOCUMENT_POSITION_CONTAINED_BY || o & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return o = l && u && i & Node.DOCUMENT_POSITION_FOLLOWING && o & Node.DOCUMENT_POSITION_PRECEDING, t = l && t === e || u && n === e || f || o ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && t === e || !u && n === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || gp(
      t,
      this._fragmentFiber,
      a[0],
      a[a.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function gp(e, t, a, l, n) {
    var u = el(n);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (a = !!u)
        e: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === t || u.alternate === t)) {
              a = !0;
              break e;
            }
            u = u.return;
          }
          a = !1;
        }
      return a;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = n.ownerDocument, n === u || n === u.documentElement || n === u.body;
      e: {
        for (u = t, t = X(t); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== t && u.alternate !== t)) {
            u = !0;
            break e;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!u) && !(t = u === a) && (t = je(
      a,
      u,
      gt
    ), t === null ? t = !1 : (x(
      t,
      !0,
      ua,
      u,
      a
    ), u = ut, ut = null, t = u !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!u) && !(t = u === l) && (t = je(
      l,
      u,
      gt
    ), t === null ? t = !1 : (x(
      t,
      !0,
      At,
      u,
      l
    ), u = ut, qe = ut = null, t = u !== null)), t) : !1;
  }
  function Dg(e, t) {
    var a = e.ownerDocument.createRange();
    a.selectNodeContents(e), e = a.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  jt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(s(566));
    var t = [];
    x(
      this._fragmentFiber.child,
      !1,
      mo,
      t,
      void 0,
      void 0
    );
    var a = e !== !1;
    if (t.length === 0) {
      var l = Ye(
        this._fragmentFiber
      );
      if (l = a ? l[1] || l[0] || X(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        e = le(l), Dg(e, a);
        return;
      }
      if (l = le(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          a = "host" in l ? l.host : null, a !== null && a.scrollIntoView(e);
          return;
        }
        l.scrollIntoView(e);
      }
    }
    for (l = a ? t.length - 1 : 0; l !== (a ? -1 : t.length); ) {
      var n = t[l];
      n.tag === 6 ? (n = le(n), Dg(n, a)) : le(n).scrollIntoView(e), l += a ? -1 : 1;
    }
  };
  function mp(e, t) {
    return e = le(e), Ug(e, t), !1;
  }
  function Ug(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function Rg(e, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var n = a[l];
        e.addEventListener(
          n.type,
          n.attachedListener,
          fn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(u) {
      for (var i = 0, o = 0; o < Lt.length; o++) {
        var f = Lt[o];
        (f.fragmentInstance !== t || f.observer !== u || f.instance !== e) && (Lt[i++] = f);
      }
      Lt.length = i, u.observe(e);
    }), Ug(e, t));
  }
  function hp(e, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var n = a[l];
        e.removeEventListener(
          n.type,
          n.attachedListener,
          fn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(u) {
      typeof u.rootMargin == "string" ? sp(
        t,
        u,
        e
      ) : u.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function po(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          po(a), _u(a);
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
  function pp(e, t, a, l) {
    for (; e.nodeType === 1; ) {
      var n = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[zn])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (u = e.getAttribute("rel"), u === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (u !== n.rel || e.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || e.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (u = e.getAttribute("src"), (u !== (n.src == null ? null : n.src) || e.getAttribute("type") !== (n.type == null ? null : n.type) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && u && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === u)
          return e;
      } else return e;
      if (e = Ht(e.nextSibling), e === null) break;
    }
    return null;
  }
  function vp(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = Ht(e.nextSibling), e === null)) return null;
    return e;
  }
  function Hg(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Ht(e.nextSibling), e === null)) return null;
    return e;
  }
  function vo(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function yo(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function yp(e, t) {
    var a = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || a.readyState !== "loading")
      t();
    else {
      var l = function() {
        t(), a.removeEventListener("DOMContentLoaded", l);
      };
      a.addEventListener("DOMContentLoaded", l), e._reactRetry = l;
    }
  }
  function Ht(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var bo = null;
  function qg(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return Ht(e.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Bg(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return e;
          t--;
        } else a !== "/$" && a !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function bp(e, t) {
    function a() {
      l = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var l = !1;
    try {
      e.ownerDocument.addEventListener("focus", a, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", a, !0);
    }
    return l;
  }
  function xp(e) {
    Tg(function() {
      Tg(function(t) {
        return e(t);
      });
    });
  }
  function Yg(e, t, a) {
    switch (t = lu(a), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(s(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(s(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(s(454));
        return e;
      default:
        throw Error(s(451));
    }
  }
  function Gg(e, t, a) {
    for (var l in a) {
      var n = a[l];
      a.hasOwnProperty(l) && n != null && ye(e, t, l, null, F0, n);
    }
    a.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Jt && (e.onclick = null), _u(e);
  }
  function xo(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    _u(e);
  }
  var qt = /* @__PURE__ */ new Map(), Xg = /* @__PURE__ */ new Set();
  function nu(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var za = L.d;
  L.d = {
    f: zp,
    r: Sp,
    D: _p,
    C: Tp,
    L: Ep,
    m: jp,
    X: Ap,
    S: Np,
    M: Op
  };
  function zp() {
    var e = za.f(), t = ji();
    return e || t;
  }
  function Sp(e) {
    var t = Al(e);
    t !== null && t.tag === 5 && t.type === "form" ? Zs(t) : za.r(e);
  }
  var sn = typeof document > "u" ? null : document;
  function Qg(e, t, a) {
    var l = sn;
    if (l && typeof t == "string" && t) {
      var n = Ot(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof a == "string" && (n += '[crossorigin="' + a + '"]'), Xg.has(n) || (Xg.add(n), e = { rel: e, crossOrigin: a, href: t }, l.querySelector(n) === null && (t = l.createElement("link"), We(t, "link", e), Ge(t), l.head.appendChild(t)));
    }
  }
  function _p(e) {
    za.D(e), Qg("dns-prefetch", e, null);
  }
  function Tp(e, t) {
    za.C(e, t), Qg("preconnect", e, t);
  }
  function Ep(e, t, a) {
    za.L(e, t, a);
    var l = sn;
    if (l && e && t) {
      var n = 'link[rel="preload"][as="' + Ot(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (n += '[imagesrcset="' + Ot(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (n += '[imagesizes="' + Ot(
        a.imageSizes
      ) + '"]')) : n += '[href="' + Ot(e) + '"]';
      var u = n;
      switch (t) {
        case "style":
          u = dn(e);
          break;
        case "script":
          u = gn(e);
      }
      if (!(qt.has(u) || (e = J(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), qt.set(u, e), l.querySelector(n) !== null || t === "style" && l.querySelector(uu(u)) || t === "script" && l.querySelector(iu(u))))) {
        var i = l.createElement("link");
        We(i, "link", e), t === "style" && (i[Su] = !0, i.onload = i.onerror = function() {
          ef(i);
        }), Ge(i), l.head.appendChild(i);
      }
    }
  }
  function jp(e, t) {
    za.m(e, t);
    var a = sn;
    if (a && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + Ot(l) + '"][href="' + Ot(e) + '"]', u = n;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = gn(e);
      }
      if (!qt.has(u) && (e = J({ rel: "modulepreload", href: e }, t), qt.set(u, e), a.querySelector(n) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(iu(u)))
              return;
        }
        l = a.createElement("link"), We(l, "link", e), Ge(l), a.head.appendChild(l);
      }
    }
  }
  function Np(e, t, a) {
    za.S(e, t, a);
    var l = sn;
    if (l && e) {
      var n = Ol(l).hoistableStyles, u = dn(e);
      t = t || "default";
      var i = n.get(u);
      if (!i) {
        var o = { loading: 0, preload: null };
        if (i = l.querySelector(
          uu(u)
        ))
          o.loading = 5;
        else {
          e = J(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = qt.get(u)) && zo(e, a);
          var f = i = l.createElement("link");
          Ge(f), We(f, "link", e), f._p = new Promise(function(p, z) {
            f.onload = p, f.onerror = z;
          }), f.addEventListener("load", function() {
            o.loading |= 1;
          }), f.addEventListener("error", function() {
            o.loading |= 2;
          }), o.loading |= 4, Di(i, t, l);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: o
        }, n.set(u, i);
      }
    }
  }
  function Ap(e, t) {
    za.X(e, t);
    var a = sn;
    if (a && e) {
      var l = Ol(a).hoistableScripts, n = gn(e), u = l.get(n);
      u || (u = a.querySelector(iu(n)), u || (e = J({ src: e, async: !0 }, t), (t = qt.get(n)) && So(e, t), u = a.createElement("script"), Ge(u), We(u, "link", e), a.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(n, u));
    }
  }
  function Op(e, t) {
    za.M(e, t);
    var a = sn;
    if (a && e) {
      var l = Ol(a).hoistableScripts, n = gn(e), u = l.get(n);
      u || (u = a.querySelector(iu(n)), u || (e = J({ src: e, async: !0, type: "module" }, t), (t = qt.get(n)) && So(e, t), u = a.createElement("script"), Ge(u), We(u, "link", e), a.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(n, u));
    }
  }
  function Zg(e, t, a, l) {
    var n = (n = Sa.current) ? nu(n) : null;
    if (!n) throw Error(s(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (a = dn(a.href), t = Ol(
          n
        ).hoistableStyles, l = t.get(a), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = dn(a.href);
          var u = Ol(
            n
          ).hoistableStyles, i = u.get(e);
          if (i || (n = n.ownerDocument || n, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, i), (u = n.querySelector(
            uu(e)
          )) ? u._p || (i.instance = u, i.state.loading = 5) : (u = qt.get(e), u || (u = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, qt.set(e, u)), Mp(
            n,
            e,
            u,
            i.state
          ))), t && l === null)
            throw Error(s(528, ""));
          return i;
        }
        if (t && l !== null)
          throw Error(s(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (a = gn(a), t = Ol(
          n
        ).hoistableScripts, l = t.get(a), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(s(444, e));
    }
  }
  function dn(e) {
    return 'href="' + Ot(e) + '"';
  }
  function uu(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Vg(e) {
    return J({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Mp(e, t, a, l) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Su] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Su] = !0, t.onload = t.onerror = ef.bind(null, t), We(t, "link", a), Ge(t), e.head.appendChild(t);
    l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function gn(e) {
    return '[src="' + Ot(e) + '"]';
  }
  function iu(e) {
    return "script[async]" + e;
  }
  function Lg(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + Ot(a.href) + '"]'
          );
          if (l)
            return t.instance = l, Ge(l), l;
          var n = J({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), Ge(l), We(l, "style", n), Di(l, a.precedence, e), t.instance = l;
        case "stylesheet":
          n = dn(a.href);
          var u = e.querySelector(
            uu(n)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, Ge(u), u;
          l = Vg(a), (n = qt.get(n)) && zo(l, n), u = (e.ownerDocument || e).createElement("link"), Ge(u);
          var i = u;
          return i._p = new Promise(function(o, f) {
            i.onload = o, i.onerror = f;
          }), We(u, "link", l), t.state.loading |= 4, Di(u, a.precedence, e), t.instance = u;
        case "script":
          return u = gn(a.src), (n = e.querySelector(
            iu(u)
          )) ? (t.instance = n, Ge(n), n) : (l = a, (n = qt.get(u)) && (l = J({}, a), So(l, n)), e = e.ownerDocument || e, n = e.createElement("script"), Ge(n), We(n, "link", l), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(s(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, Di(l, a.precedence, e));
    return t.instance;
  }
  function Di(e, t, a) {
    for (var l = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = l.length ? l[l.length - 1] : null, u = n, i = 0; i < l.length; i++) {
      var o = l[i];
      if (o.dataset.precedence === t) u = o;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function zo(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function So(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Ui = null;
  function kg(e, t, a) {
    if (Ui === null) {
      var l = /* @__PURE__ */ new Map(), n = Ui = /* @__PURE__ */ new Map();
      n.set(a, l);
    } else
      n = Ui, l = n.get(a), l || (l = /* @__PURE__ */ new Map(), n.set(a, l));
    if (l.has(e)) return l;
    for (l.set(e, null), a = a.getElementsByTagName(e), n = 0; n < a.length; n++) {
      var u = a[n];
      if (!(u[zn] || u[ke] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = u.getAttribute(t) || "";
        i = e + i;
        var o = l.get(i);
        o ? o.push(u) : l.set(i, [u]);
      }
    }
    return l;
  }
  function _o(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function wp(e, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Kg(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Jg(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Fg(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function $g(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Fg(t), e.suspenseyImages.push(t)), e = Up.bind(e), t.decode().then(e, e));
  }
  function Cp(e, t, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var n = dn(l.href), u = t.querySelector(
          uu(n)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = cu.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = u, Ge(u);
          return;
        }
        u = t.ownerDocument || t, l = Vg(l), (n = qt.get(n)) && zo(l, n), u = u.createElement("link"), Ge(u);
        var i = u;
        i._p = new Promise(function(o, f) {
          i.onload = o, i.onerror = f;
        }), We(u, "link", l), a.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = cu.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var Ri = 0;
  function Dp(e, t) {
    return e.stylesheets && e.count === 0 && qi(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (e.stylesheets && qi(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Ri === 0 && (Ri = 62500 * W0());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && qi(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > Ri ? 50 : 800) + t
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(n);
      };
    } : null;
  }
  function Wg(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) qi(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function cu() {
    this.count--, Wg(this);
  }
  function Up() {
    this.imgCount--, Wg(this);
  }
  var Hi = null;
  function qi(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Hi = /* @__PURE__ */ new Map(), t.forEach(Rp, e), Hi = null, cu.call(e));
  }
  function Rp(e, t) {
    if (!(t.state.loading & 4)) {
      var a = Hi.get(e);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), Hi.set(e, a);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var i = n[u];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (a.set(i.dataset.precedence, i), l = i);
        }
        l && a.set(null, l);
      }
      n = t.instance, i = n.getAttribute("data-precedence"), u = a.get(i) || l, u === l && a.set(null, n), a.set(i, n), this.count++, l = cu.bind(this), n.addEventListener("load", l), n.addEventListener("error", l), u ? u.parentNode.insertBefore(n, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var mn = {
    $$typeof: Ce,
    Provider: null,
    Consumer: null,
    _currentValue: ia,
    _currentValue2: ia,
    _threadCount: 0
  };
  function Hp(e, t, a, l, n, u, i, o, f) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ac(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ac(0), this.hiddenUpdates = ac(null), this.identifierPrefix = l, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = f, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Ig(e, t, a, l, n, u, i, o, f, p, z, E) {
    return e = new Hp(
      e,
      t,
      a,
      i,
      f,
      p,
      z,
      E,
      o
    ), t = 1, u === !0 && (t |= 24), u = rt(3, null, null, t), e.current = u, u.stateNode = e, t = qc(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: t
    }, Xc(u), e;
  }
  function Pg(e) {
    return e ? (e = Yl, e) : Yl;
  }
  function em(e, t, a, l, n, u) {
    n = Pg(n), l.context === null ? l.context = n : l.pendingContext = n, l = Da(t), l.payload = { element: a }, u = u === void 0 ? null : u, u !== null && (l.callback = u), a = Ua(e, l, t), a !== null && (dt(a, e, t), Bn(a, e, t));
  }
  function tm(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function To(e, t) {
    tm(e, t), (e = e.alternate) && tm(e, t);
  }
  function am(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = nl(e, 67108864);
      t !== null && dt(t, e, 67108864), To(e, 67108864);
    }
  }
  function lm(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Et();
      t = lc(t);
      var a = nl(e, t);
      a !== null && dt(a, e, t), To(e, t);
    }
  }
  var hn = !0;
  function qp(e, t, a, l) {
    var n = Y.T;
    Y.T = null;
    var u = L.p;
    try {
      L.p = 2, Eo(e, t, a, l);
    } finally {
      L.p = u, Y.T = n;
    }
  }
  function Bp(e, t, a, l) {
    var n = Y.T;
    Y.T = null;
    var u = L.p;
    try {
      L.p = 8, Eo(e, t, a, l);
    } finally {
      L.p = u, Y.T = n;
    }
  }
  function Eo(e, t, a, l) {
    if (hn) {
      var n = jo(l);
      if (n === null)
        uo(
          e,
          t,
          l,
          Bi,
          a
        ), um(e, l);
      else if (Gp(
        n,
        e,
        t,
        a,
        l
      ))
        l.stopPropagation();
      else if (um(e, l), t & 4 && -1 < Yp.indexOf(e)) {
        for (; n !== null; ) {
          var u = Al(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = Pa(u.pendingLanes);
                  if (i !== 0) {
                    var o = u;
                    for (o.pendingLanes |= 2, o.entangledLanes |= 2; i; ) {
                      var f = 1 << 31 - yt(i);
                      o.entanglements[1] |= f, i &= ~f;
                    }
                    na(u), (ge & 6) === 0 && (_i = pt() + 500, eu(0));
                  }
                }
                break;
              case 31:
              case 13:
                o = nl(u, 2), o !== null && dt(o, u, 2), ji(), To(u, 2);
            }
          if (u = jo(l), u === null && uo(
            e,
            t,
            l,
            Bi,
            a
          ), u === n) break;
          n = u;
        }
        n !== null && l.stopPropagation();
      } else
        uo(
          e,
          t,
          l,
          null,
          a
        );
    }
  }
  function jo(e) {
    return e = fc(e), No(e);
  }
  var Bi = null;
  function No(e) {
    if (Bi = null, e = el(e), e !== null) {
      var t = N(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (e = U(t), e !== null) return e;
          e = null;
        } else if (a === 31) {
          if (e = B(t), e !== null) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Bi = e, null;
  }
  function nm(e) {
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
        switch (Wm()) {
          case Qo:
            return 2;
          case Zo:
            return 8;
          case vu:
          case Im:
            return 32;
          case Vo:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ao = !1, ka = null, Ka = null, Ja = null, ru = /* @__PURE__ */ new Map(), ou = /* @__PURE__ */ new Map(), Fa = [], Yp = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function um(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        ka = null;
        break;
      case "dragenter":
      case "dragleave":
        Ka = null;
        break;
      case "mouseover":
      case "mouseout":
        Ja = null;
        break;
      case "pointerover":
      case "pointerout":
        ru.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ou.delete(t.pointerId);
    }
  }
  function fu(e, t, a, l, n, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: u,
      targetContainers: [n]
    }, t !== null && (t = Al(t), t !== null && am(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function Gp(e, t, a, l, n) {
    switch (t) {
      case "focusin":
        return ka = fu(
          ka,
          e,
          t,
          a,
          l,
          n
        ), !0;
      case "dragenter":
        return Ka = fu(
          Ka,
          e,
          t,
          a,
          l,
          n
        ), !0;
      case "mouseover":
        return Ja = fu(
          Ja,
          e,
          t,
          a,
          l,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return ru.set(
          u,
          fu(
            ru.get(u) || null,
            e,
            t,
            a,
            l,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, ou.set(
          u,
          fu(
            ou.get(u) || null,
            e,
            t,
            a,
            l,
            n
          )
        ), !0;
    }
    return !1;
  }
  function im(e) {
    var t = el(e.target);
    if (t !== null) {
      var a = N(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = U(a), t !== null) {
            e.blockedOn = t, Wo(e.priority, function() {
              lm(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = B(a), t !== null) {
            e.blockedOn = t, Wo(e.priority, function() {
              lm(a);
            });
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Yi(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = jo(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        oc = l, a.target.dispatchEvent(l), oc = null;
      } else
        return t = Al(a), t !== null && am(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function cm(e, t, a) {
    Yi(e) && a.delete(t);
  }
  function Xp() {
    Ao = !1, ka !== null && Yi(ka) && (ka = null), Ka !== null && Yi(Ka) && (Ka = null), Ja !== null && Yi(Ja) && (Ja = null), ru.forEach(cm), ou.forEach(cm);
  }
  function Gi(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ao || (Ao = !0, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      Xp
    )));
  }
  var Xi = null;
  function rm(e) {
    Xi !== e && (Xi = e, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      function() {
        Xi === e && (Xi = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], l = e[t + 1], n = e[t + 2];
          if (typeof l != "function") {
            if (No(l || a) === null)
              continue;
            break;
          }
          var u = Al(a);
          u !== null && (e.splice(t, 3), t -= 3, rr(
            u,
            {
              pending: !0,
              data: n,
              method: a.method,
              action: l
            },
            l,
            n
          ));
        }
      }
    ));
  }
  function pn(e) {
    function t(f) {
      return Gi(f, e);
    }
    ka !== null && Gi(ka, e), Ka !== null && Gi(Ka, e), Ja !== null && Gi(Ja, e), ru.forEach(t), ou.forEach(t);
    for (var a = 0; a < Fa.length; a++) {
      var l = Fa[a];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < Fa.length && (a = Fa[0], a.blockedOn === null); )
      im(a), a.blockedOn === null && Fa.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var n = a[l], u = a[l + 1], i = n[ct] || null;
        if (typeof u == "function")
          i || rm(a);
        else if (i) {
          var o = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[ct] || null)
              o = i.formAction;
            else if (No(n) !== null) continue;
          } else o = i.action;
          typeof o == "function" ? a[l + 1] = o : (a.splice(l, 3), l -= 3), rm(a);
        }
      }
  }
  function om() {
    function e(u) {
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
    function t() {
      n !== null && (n(), n = null), l || setTimeout(a, 20);
    }
    function a() {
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
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
        l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), n !== null && (n(), n = null);
      };
    }
  }
  function Oo(e) {
    this._internalRoot = e;
  }
  Qi.prototype.render = Oo.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    var a = t.current, l = Et();
    em(a, l, e, t, null, null);
  }, Qi.prototype.unmount = Oo.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      em(e.current, 2, null, e, null, null), ji(), t[Nl] = null;
    }
  };
  function Qi(e) {
    this._internalRoot = e;
  }
  Qi.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = $o();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < Fa.length && t !== 0 && t < Fa[a].priority; a++) ;
      Fa.splice(a, 0, e), a === 0 && im(e);
    }
  };
  var fm = b.version;
  if (fm !== "19.3.0")
    throw Error(
      s(
        527,
        fm,
        "19.3.0"
      )
    );
  L.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = _(t), e = e !== null ? M(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Qp = {
    bundleType: 0,
    version: "19.3.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Y,
    reconcilerVersion: "19.3.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Zi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Zi.isDisabled && Zi.supportsFiber)
      try {
        yn = Zi.inject(
          Qp
        ), vt = Zi;
      } catch {
      }
  }
  return du.createRoot = function(e, t) {
    if (!w(e)) throw Error(s(299));
    var a = !1, l = "", n = Ps, u = ed, i = td;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Ig(
      e,
      1,
      !1,
      null,
      null,
      a,
      l,
      null,
      n,
      u,
      i,
      om
    ), e[Nl] = t.current, no(e), new Oo(t);
  }, du.hydrateRoot = function(e, t, a) {
    if (!w(e)) throw Error(s(299));
    var l = !1, n = "", u = Ps, i = ed, o = td, f = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (n = a.identifierPrefix), a.onUncaughtError !== void 0 && (u = a.onUncaughtError), a.onCaughtError !== void 0 && (i = a.onCaughtError), a.onRecoverableError !== void 0 && (o = a.onRecoverableError), a.formState !== void 0 && (f = a.formState)), t = Ig(
      e,
      1,
      !0,
      t,
      a ?? null,
      l,
      n,
      f,
      u,
      i,
      o,
      om
    ), t.context = Pg(null), a = t.current, l = Et(), l = lc(l), n = Da(l), n.callback = null, Ua(a, n, l), a = l, t.current.lanes = a, xn(t, a), na(t), e[Nl] = t.current, no(e), new Qi(t);
  }, du.version = "19.3.0", du;
}
var xm;
function Pp() {
  if (xm) return Co.exports;
  xm = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (b) {
        console.error(b);
      }
  }
  return r(), Co.exports = Ip(), Co.exports;
}
var Bm = Pp();
const Ym = ":root{--ragbaz-ink: var(--ink, #172b31);--ragbaz-muted: var(--muted, #53656d);--ragbaz-surface: var(--surface, #fff);--ragbaz-inset: var(--bg, #f1f4f5);--ragbaz-edge: var(--line, #bac6cc);--ragbaz-focus: var(--accent, #174f98);--ragbaz-neutral-ink: #52616c;--ragbaz-neutral-bg: #f1f4f5;--ragbaz-active-ink: #174f98;--ragbaz-active-bg: #eaf3ff;--ragbaz-warning-ink: #785100;--ragbaz-warning-bg: #fff6d7;--ragbaz-danger-ink: #8f2544;--ragbaz-danger-bg: #fff0f3;--ragbaz-success-ink: #245b32;--ragbaz-success-bg: #eef9ef;--ragbaz-merged-ink: #67369d;--ragbaz-merged-bg: #f5eefa}@media(prefers-color-scheme:dark){:root{--ragbaz-neutral-ink: #d0dae0;--ragbaz-neutral-bg: #27323a;--ragbaz-active-ink: #b4d3ff;--ragbaz-active-bg: #1c3354;--ragbaz-warning-ink: #ffe29b;--ragbaz-warning-bg: #483911;--ragbaz-danger-ink: #ffb8c8;--ragbaz-danger-bg: #4e2130;--ragbaz-success-ink: #b3e6bc;--ragbaz-success-bg: #203c29;--ragbaz-merged-ink: #ddc4ff;--ragbaz-merged-bg: #39254f}}.ragbaz-icon{width:1.125rem;height:1.125rem;flex-shrink:0;vertical-align:middle}.ragbaz-status-pill{display:inline-flex;align-items:center;gap:.3rem;width:fit-content;max-width:100%;padding:.15rem .5rem;border:1px solid currentColor;border-radius:999px;font:650 .8125rem/1.5 system-ui,sans-serif;vertical-align:middle;overflow-wrap:anywhere;color:var(--ragbaz-neutral-ink);background:var(--ragbaz-neutral-bg)}.ragbaz-status-pill .ragbaz-icon{width:.875rem;height:.875rem}.ragbaz-status-pill[data-tone=active]{color:var(--ragbaz-active-ink);background:var(--ragbaz-active-bg)}.ragbaz-status-pill[data-tone=warning]{color:var(--ragbaz-warning-ink);background:var(--ragbaz-warning-bg)}.ragbaz-status-pill[data-tone=danger],.ragbaz-status-pill[data-tone=closed]{color:var(--ragbaz-danger-ink);background:var(--ragbaz-danger-bg)}.ragbaz-status-pill[data-tone=success]{color:var(--ragbaz-success-ink);background:var(--ragbaz-success-bg)}.ragbaz-status-pill[data-tone=merged]{color:var(--ragbaz-merged-ink);background:var(--ragbaz-merged-bg)}.ragbaz-action-unavailable{color:var(--ragbaz-muted);font-size:.875rem}.ragbaz-reference-links{margin-top:.625rem;border-top:1px dashed var(--ragbaz-edge);padding-top:.5rem}.ragbaz-reference-links ul{list-style:none;padding:0;margin:0;display:grid;gap:.375rem}.ragbaz-reference-link{display:flex;align-items:center;gap:.625rem;width:100%;min-height:44px;padding:.5625rem .6875rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;text-decoration:none;background:var(--ragbaz-surface);color:var(--ragbaz-focus);overflow-wrap:anywhere}.ragbaz-reference-link:hover{background:var(--ragbaz-inset);border-color:var(--ragbaz-focus)}.ragbaz-reference-link>.ragbaz-icon:last-child{margin-left:auto;width:.875rem;height:.875rem}.ragbaz-reference-copy{display:grid;gap:.2rem;min-width:0}.ragbaz-reference-kind{font-size:.75rem;color:var(--ragbaz-muted)}.ragbaz-reference-title{color:var(--ragbaz-ink);font-size:.875rem;font-weight:650}.ragbaz-reference-state{display:flex;flex-wrap:wrap;align-items:center;gap:.375rem;margin:.3125rem 0 .625rem;color:var(--ragbaz-muted);font-size:.75rem}.ragbaz-actor{display:inline-flex;flex-wrap:wrap;align-items:center;gap:.5rem;overflow-wrap:anywhere}.ragbaz-avatar{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;width:1.875rem;height:1.875rem;border-radius:50%;border:1px solid var(--ragbaz-edge);background:var(--ragbaz-inset);color:var(--ragbaz-ink)}.ragbaz-actor-kind{padding:.125rem .375rem;border:1px solid var(--ragbaz-edge);border-radius:.25rem;font-size:.75rem;text-transform:uppercase;color:var(--ragbaz-muted)}.ragbaz-inspector{width:min(760px,92vw);max-height:88dvh;overflow:auto;border:1px solid var(--ragbaz-edge);border-radius:1rem;padding:1.5rem;color:var(--ragbaz-ink);background:var(--ragbaz-surface)}.ragbaz-inspector::backdrop{background:#10232f99}.ragbaz-inspector-header{display:flex;flex-wrap:wrap;gap:1rem;align-items:start;justify-content:space-between;margin-bottom:1.25rem}.ragbaz-inspector-header h2{font-size:1.375rem;margin:0}.ragbaz-inspector-header button{min-height:44px}.ragbaz-inspector :focus-visible,.ragbaz-reference-link:focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:3px}.ragbaz-keyboard-legend dl{display:grid;grid-template-columns:minmax(0,auto) minmax(0,1fr);gap:.75rem 1rem;font-size:.875rem}.ragbaz-keyboard-legend dd{margin:0}.ragbaz-keyboard-legend kbd{display:inline-block;margin:.125rem .25rem .125rem 0;padding:.125rem .375rem;border:1px solid var(--ragbaz-edge);border-bottom-width:2px;border-radius:.25rem;font-size:.8125rem}.ragbaz-evidence-summary{display:inline-flex;flex-wrap:wrap;align-items:center;gap:.5rem}.ragbaz-evidence-summary meter{width:5rem;max-width:100%}.ragbaz-navigation-feedback{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem;padding:.5rem .75rem;border:2px solid var(--ragbaz-warning-ink);background:var(--ragbaz-warning-bg);color:var(--ragbaz-warning-ink)}.ragbaz-terminal-command{max-width:100%;color:var(--ragbaz-ink)}.ragbaz-terminal-command-inline{display:inline-flex;align-items:center;gap:.35rem;padding:.1rem .25rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-inset);vertical-align:middle}.ragbaz-terminal-command-block{display:grid;gap:.35rem;padding:.5rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-inset)}.ragbaz-command-description{margin:0;font-size:.875rem;color:var(--ragbaz-muted)}.ragbaz-command-line{display:flex;align-items:center;gap:.5rem;min-width:0}.ragbaz-command-line pre{flex:1;min-width:0;margin:0;overflow-x:auto;white-space:pre-wrap}.ragbaz-command-text{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.875em;overflow-wrap:anywhere}.ragbaz-command-glyph{width:.875rem;height:.875rem;color:var(--ragbaz-muted)}.ragbaz-copy-control{display:inline-flex;align-items:center;gap:.35rem;min-width:0}.ragbaz-copy-button{display:inline-grid;place-items:center;flex-shrink:0;width:44px;height:44px;padding:0;border:1px solid var(--ragbaz-edge);border-radius:.4rem;background:var(--ragbaz-surface);color:var(--ragbaz-muted)}.ragbaz-copy-button:hover{color:var(--ragbaz-focus);border-color:var(--ragbaz-focus)}.ragbaz-copy-button:focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:2px}.ragbaz-copy-status{font-size:.75rem;color:var(--ragbaz-muted);overflow-wrap:anywhere}.ragbaz-appbar{--ragbaz-appbar-height: 68px;--ragbaz-appbar-panel-width: 20rem;--ragbaz-appbar-z: 40;position:sticky;top:0;z-index:var(--ragbaz-appbar-z);display:flex;align-items:center;gap:1rem;height:var(--ragbaz-appbar-height);min-height:62px;max-height:74px;padding-inline:clamp(.75rem,2.5vw,2rem);border-bottom:1px solid var(--ragbaz-edge);background:var(--ragbaz-surface);color:var(--ragbaz-ink);transition:transform .16s ease}.ragbaz-appbar--hidden{transform:translateY(-110%)}.ragbaz-appbar__hotzone{position:fixed;inset:0 0 auto;height:14px;z-index:calc(var(--ragbaz-appbar-z) + 1)}.ragbaz-appbar__brand{display:flex;align-items:center;gap:.6rem;min-width:0}.ragbaz-appbar__actions{display:flex;align-items:center;gap:.5rem;margin-inline-start:auto}.ragbaz-appbar__menu,.ragbaz-popover{position:relative}.ragbaz-appbar__button{display:inline-grid;place-items:center;width:44px;height:44px;padding:0;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-surface);color:var(--ragbaz-ink);cursor:pointer}.ragbaz-appbar__button:hover{border-color:var(--ragbaz-focus);color:var(--ragbaz-focus)}.ragbaz-appbar__button:focus-visible,.ragbaz-appbar__panel :focus-visible,.ragbaz-popover-panel :focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:2px}.ragbaz-appbar__button .ragbaz-icon{width:1.35rem;height:1.35rem}.ragbaz-appbar__panel,.ragbaz-popover-panel{position:absolute;top:calc(100% + .4rem);right:0;width:var(--ragbaz-popover-width, var(--ragbaz-appbar-panel-width, 20rem));max-width:calc(100vw - 1.5rem);max-height:calc(100dvh - var(--ragbaz-appbar-height, 68px) - 1rem);overflow:auto;padding:.75rem;border:1px solid var(--ragbaz-edge);border-radius:.75rem;background:var(--ragbaz-surface);color:var(--ragbaz-ink);box-shadow:0 12px 32px #10232f24}.ragbaz-popover-panel[data-align=start]{right:auto;left:0}.ragbaz-appbar__panel[hidden],.ragbaz-popover-panel[hidden]{display:none}.ragbaz-appbar__panel :is(button,a,select,input),.ragbaz-popover-panel :is(button,a,select,input){min-height:44px}.ragbaz-appbar__panel :is(button,a),.ragbaz-popover-panel :is(button,a){display:flex;align-items:center;gap:.5rem;width:100%;padding:.55rem .65rem;border:0;border-radius:.4rem;background:transparent;color:inherit;text-align:start;text-decoration:none}.ragbaz-appbar__panel :is(button,a):hover,.ragbaz-popover-panel :is(button,a):hover{background:var(--ragbaz-inset)}.ragbaz-appbar__panel ul,.ragbaz-popover-panel ul{list-style:none;margin:0;padding:0;display:grid;gap:.25rem}.ragbaz-appbar__avatar{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--ragbaz-inset);border:1px solid var(--ragbaz-edge);font:700 .75rem/1 system-ui,sans-serif;letter-spacing:.02em}.ragbaz-appbar__avatar .ragbaz-icon{width:1.1rem;height:1.1rem}.ragbaz-appbar__identity{display:grid;gap:.15rem;padding:.5rem .65rem .75rem;margin-bottom:.5rem;border-bottom:1px solid var(--ragbaz-edge)}.ragbaz-appbar__identity span,.ragbaz-appbar__identity small{color:var(--ragbaz-muted);font-size:.75rem;overflow-wrap:anywhere}@media(max-width:600px){.ragbaz-appbar{padding-inline:.75rem}.ragbaz-appbar__panel{width:min(20rem,calc(100vw - 1.5rem))}}@media(prefers-reduced-motion:reduce){.ragbaz-appbar{transition:none}}@media print{.ragbaz-appbar,.ragbaz-appbar__hotzone{display:none}}@media(forced-colors:active){.ragbaz-status-pill,.ragbaz-reference-link,.ragbaz-avatar,.ragbaz-terminal-command-inline,.ragbaz-terminal-command-block,.ragbaz-copy-button,.ragbaz-appbar,.ragbaz-appbar__button,.ragbaz-appbar__panel,.ragbaz-appbar__avatar{color:CanvasText;background:Canvas;border-color:CanvasText}.ragbaz-navigation-feedback{color:CanvasText;background:Canvas;border-color:Highlight}.ragbaz-copy-button:focus-visible{outline-color:Highlight}}@media(max-width:400px){.ragbaz-keyboard-legend dl{grid-template-columns:minmax(0,1fr);gap:.25rem}.ragbaz-keyboard-legend dd{margin-bottom:.75rem}}.ragbaz-tabs{display:flex;flex-wrap:wrap;gap:.35rem;align-items:center}.ragbaz-tab{display:inline-flex;align-items:center;gap:.35rem;min-height:44px;padding:.5rem .75rem;border:1px solid var(--ragbaz-edge);border-radius:.5rem;background:var(--ragbaz-surface);color:var(--ragbaz-muted);font:inherit;cursor:pointer}.ragbaz-tab:hover{color:var(--ragbaz-focus);border-color:var(--ragbaz-focus)}.ragbaz-tab[aria-selected=true]{color:var(--ragbaz-active-ink);background:var(--ragbaz-active-bg);border-color:currentColor;font-weight:650}.ragbaz-tab:focus-visible{outline:3px solid var(--ragbaz-focus);outline-offset:2px}.ragbaz-state-notice{display:block;padding:.6rem .75rem;border-left:3px solid var(--ragbaz-neutral-ink);border-radius:0 .4rem .4rem 0;background:var(--ragbaz-neutral-bg);color:var(--ragbaz-neutral-ink);font:inherit;overflow-wrap:anywhere}.ragbaz-state-notice+.ragbaz-state-notice{margin-top:.5rem}.ragbaz-state-notice-title{display:block;font-weight:700}.ragbaz-state-notice--active{border-color:var(--ragbaz-active-ink);background:var(--ragbaz-active-bg);color:var(--ragbaz-active-ink)}.ragbaz-state-notice--warning{border-color:var(--ragbaz-warning-ink);background:var(--ragbaz-warning-bg);color:var(--ragbaz-warning-ink)}.ragbaz-state-notice--danger{border-color:var(--ragbaz-danger-ink);background:var(--ragbaz-danger-bg);color:var(--ragbaz-danger-ink)}.ragbaz-state-notice--success{border-color:var(--ragbaz-success-ink);background:var(--ragbaz-success-bg);color:var(--ragbaz-success-ink)}@media(forced-colors:active){.ragbaz-tab,.ragbaz-state-notice{color:CanvasText;background:Canvas;border-color:CanvasText}.ragbaz-tab[aria-selected=true]{border-color:Highlight}.ragbaz-tab:focus-visible{outline-color:Highlight}}", Gm = ":root{--bg: #f6f5f1;--surface: #ffffff;--ink: #1b1b1f;--muted: #5b5b66;--line: #dcdad2;--accent: #28634d;--priority-p0: #2f5d22;--priority-p1: #7a5600;--priority-p2: #1b3d55;--priority-p3: #5c5c5c;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:var(--ink);background:var(--bg)}@media(prefers-color-scheme:dark){:root{--bg: #111114;--surface: #1b1b20;--ink: #ecebe6;--muted: #a3a3ad;--line: #2e2e36;--accent: #a6d9bb;--priority-p0: #8fbc6a;--priority-p1: #d9b44a;--priority-p2: #8fb8d4;--priority-p3: #a39a8b}}*{box-sizing:border-box}body{margin:0}a{color:var(--accent)}.dashboard-navigation{display:flex;flex-wrap:wrap;gap:1.25rem;padding:.75rem 0}.dash{max-width:1180px;margin:0 auto;padding:32px 24px 64px}.appbar-brand{display:flex;flex-direction:column;gap:2px;color:var(--ink);text-decoration:none;min-width:0}.appbar-brand strong{font-size:1.05rem;letter-spacing:-.02em;line-height:1.1;white-space:nowrap}.appbar-brand .eyebrow{font-size:10px}.ragbaz-appbar__panel .account{display:grid;gap:.45rem;align-items:stretch;font-size:.85rem}.ragbaz-appbar__panel .account .email{font-weight:650;overflow-wrap:anywhere}.ragbaz-appbar__panel .account :is(button,select){width:100%;border:1px solid var(--line);border-radius:.4rem;background:var(--surface);color:var(--ink);padding:.45rem .55rem;font:inherit}.ragbaz-appbar__panel .account .time-zone{display:grid;gap:.25rem}.ragbaz-appbar__panel .account .status{font-size:.78rem;color:var(--muted)}.ragbaz-appbar__panel mcp-access,.ragbaz-appbar__panel [data-mcp]{display:block}.eyebrow{margin:0;font:600 12px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.12em;color:var(--muted)}h1{margin:4px 0 8px;font-size:40px;line-height:1.1}.lede{margin:0 0 40px;max-width:60ch;color:var(--muted);line-height:1.5}h2{font-size:18px;margin:0 0 16px}.cards{list-style:none;margin:0;padding:0;display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}.card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px}.card h3{margin:0 0 8px;font-size:18px}.card p{margin:0 0 12px;color:var(--muted);line-height:1.5}.dash-header{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;margin-bottom:32px}.muted{color:var(--muted)}.mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px}.hint{color:var(--muted);font-size:14px;margin:8px 0 0}.frog-filters{display:flex;align-items:end;flex-wrap:wrap;gap:12px;margin:12px 0}.frog-filters>label,.frog-filters>div{flex:1 1 180px;min-width:0}.frog-filters select{margin-top:6px}.frog-filters .frog-completed{display:flex;align-items:center;gap:8px;padding-bottom:10px}.frog-completed input{width:auto}.frog-lanes{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;margin-top:16px}.frog-lane{min-width:0;border:1px solid var(--line);border-radius:8px;padding:12px}.frog-lane h5{margin:0 0 12px;font-size:14px}.frog-task{border-top:1px solid var(--line);padding:12px 0;overflow-wrap:anywhere}.frog-task summary{cursor:pointer;line-height:1.6}.frog-task p{font-size:13px;line-height:1.5}@media(max-width:1450px){.frog-lanes{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:1000px){.frog-lanes{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.frog-lanes{grid-template-columns:minmax(0,1fr)}}.panel{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px;margin:0 0 24px}.panel h2,.panel h3{margin-top:0}label{display:block;font-size:14px;font-weight:600;margin:12px 0 6px}input,select,textarea{font:inherit;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:9px 11px;width:100%}input:focus-visible,select:focus-visible,textarea:focus-visible,button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}button{font:inherit;font-size:15px;cursor:pointer;border-radius:8px;padding:9px 14px;border:1px solid var(--line);background:var(--surface);color:var(--ink)}button.primary{background:var(--accent);border-color:var(--accent);color:var(--bg);font-weight:600}button.link{border:0;background:none;color:var(--accent);padding:8px 0}button:disabled{opacity:.6;cursor:default}.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.row input{flex:1 1 200px;width:auto}.row select{width:auto}.signin{max-width:460px}.signin form button.primary{margin-top:12px;width:100%}.status{font-size:14px;margin:8px 0 0;min-height:1em}.status.error{color:#c0392b}.status.sent{color:#2e7d32}@media(prefers-color-scheme:dark){.status.error{color:#ff8a80}.status.sent{color:#9ccc65}}.account{display:flex;gap:12px;align-items:center;flex-wrap:wrap;font-size:15px}.account .email{font-weight:600;word-break:break-all}.account .time-zone{display:inline-flex;gap:6px;align-items:center}.account .time-zone select{max-width:14rem;font:inherit}.card-head{display:flex;justify-content:space-between;align-items:center;gap:8px}.badge{font-size:12px;font-weight:600;letter-spacing:.04em;padding:2px 8px;border-radius:999px;background:var(--accent);color:var(--bg)}.instances{list-style:none;padding:0;margin:0 0 12px;display:grid;gap:8px}button.instance{width:100%;text-align:left;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}.requests .done{color:var(--muted);font-size:14px;margin:0 0 8px}.request-form textarea{margin-bottom:8px}.add-instance{margin-top:8px}.instance-view .back{margin-bottom:8px}.instance-head h2{margin:4px 0;font-size:32px}.instance-head .mono{margin:0 0 12px}.members{width:100%;border-collapse:collapse;margin-bottom:8px}.members td{padding:8px 0;border-bottom:1px solid var(--line);vertical-align:top;word-break:break-all}.members td:last-child{text-align:right}.role{display:inline-flex;align-items:center;gap:2px;margin:0 0 4px 6px;padding:2px 4px 2px 8px;border:1px solid var(--line);border-radius:999px;font-size:13px}.role .x{border:0;background:none;padding:0 4px;font-size:15px;line-height:1;color:var(--muted)}.activity{list-style:none;padding:0;margin:0}.activity li{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:8px 0;border-bottom:1px solid var(--line);font-size:14px}.activity time{color:var(--muted);white-space:nowrap}.tabs{display:flex;gap:4px;flex-wrap:wrap;margin:4px 0 12px}.tab{padding:6px 12px;font-size:14px}.tab.active{border-color:var(--accent);color:var(--accent);font-weight:600}.facts{display:grid;grid-template-columns:max-content 1fr;gap:6px 16px;margin:0}.facts dt{color:var(--muted)}.facts dd{margin:0}.live-list,.requests-list{list-style:none;padding:0;margin:0}.live-list li{display:flex;flex-direction:column;gap:2px;padding:8px 0;border-bottom:1px solid var(--line);font-size:14px}.requests-list .request{padding:12px 0;border-bottom:1px solid var(--line)}.requests-list .request.handled{opacity:.7}.quote{margin:6px 0;padding-left:10px;border-left:3px solid var(--line);color:var(--muted);white-space:pre-wrap}.requests-list .row{margin-top:8px}body{line-height:1.55}.form-fields{border:0;margin:0;padding:0;min-width:0}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}button,input,select{min-height:44px}a:focus-visible,[tabindex]:focus-visible{outline:2px solid var(--accent);outline-offset:4px}.skip-link{position:absolute;top:-100px;left:24px;z-index:5;background:var(--surface);padding:12px}.skip-link:focus{top:8px}.dash-header{padding-bottom:24px;border-bottom:1px solid var(--line);align-items:center}.dash-header h1{font-size:28px;letter-spacing:-.04em}.dash-header .eyebrow span{font-size:22px;color:var(--accent);vertical-align:middle}.overview-intro{margin:40px 0 32px;max-width:680px}.overview-intro h2{font-size:clamp(26px,4vw,40px);line-height:1.15;letter-spacing:-.035em;margin:12px 0}.cards{margin-bottom:32px;align-items:start}.card{border-top:3px solid var(--accent);padding:24px}.instance-head{margin:16px 0 28px;max-width:850px}.instance-head h2{font-size:42px;letter-spacing:-.04em}.workspace{padding:28px}.workspace>.card-head{align-items:flex-start;gap:20px}.workspace h3{font-size:23px;letter-spacing:-.025em;margin:8px 0 24px}.workspace .tabs{gap:20px;border-bottom:1px solid var(--line);margin-bottom:24px;flex-wrap:nowrap}.workspace .tab{border:0;border-radius:0;border-bottom:3px solid transparent;background:transparent;padding:10px 4px}.workspace .tab.active{border-bottom-color:var(--accent)}.work-toolbar{display:grid;grid-template-columns:minmax(0,1fr) 180px;gap:16px}.work-toolbar label{margin-top:0}.empty-state{padding:40px 20px;background:var(--bg);border:1px dashed var(--line);border-radius:8px;color:var(--muted);text-align:center}.change-sets{list-style:none;padding:0;margin:20px 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.change-card,.suite-card{border:1px solid var(--line);border-radius:8px;padding:20px;min-width:0;overflow-wrap:anywhere}.change-card h4{font-size:18px;margin:16px 0}.change-card .mono{color:var(--muted)}.state-label{display:inline-block;border:1px solid var(--line);border-radius:5px;padding:3px 8px;font-size:12px;color:var(--muted)}.change-facts{display:flex;gap:28px;flex-wrap:wrap;margin:0;font-size:14px}.change-facts dt{color:var(--muted);font-size:12px}.change-facts dd{margin:3px 0 0}.attention-reason{margin:18px 0 0;border-top:1px solid var(--line);padding-top:12px;font-size:13px}.stale-notice{border-left:3px solid #a87925;padding:12px 16px;background:var(--bg);font-size:14px}.observation{margin-top:20px}.agenda-entry{border:1px solid var(--line);padding:16px;margin:16px 0;border-radius:8px;display:flex;justify-content:space-between;gap:16px;align-items:center}.agenda-entry h4{margin:0}.agenda-overview{padding:0;list-style:none}.agenda-overview>li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr) minmax(0,1.5fr);gap:16px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line)}.daily-agenda{overflow-wrap:anywhere}.agenda-reading{display:grid;grid-template-columns:minmax(0,1fr) minmax(180px,.4fr);gap:28px}.agenda-roadmap>h4{font-size:21px}.agenda-task,.agenda-concept{padding:12px 0;border-bottom:1px solid var(--line)}.agenda-task summary,.agenda-concept summary{cursor:pointer}.agenda-priority{font-weight:600}.agenda-priority.p0{color:var(--priority-p0)}.agenda-priority.p1{color:var(--priority-p1)}.agenda-priority.p2{color:var(--priority-p2)}.agenda-priority.p3{color:var(--priority-p3)}.agenda-task summary:focus-visible,.agenda-concept summary:focus-visible{outline:2px solid var(--accent);outline-offset:3px}.agenda-task h5,.agenda-reading h5{margin:16px 0 8px;font-size:14px}.agenda-scope{white-space:pre-wrap}.agenda-concept{font-size:14px}.agenda-concept summary{position:relative;color:var(--accent);text-decoration:underline dotted}.agenda-tooltip{position:absolute;bottom:calc(100% + 8px);right:0;max-width:80vw;width:260px;background:var(--ink);color:var(--surface);padding:12px;border-radius:6px;opacity:0;visibility:hidden;pointer-events:none;z-index:2;transition:opacity .18s,visibility .18s}.agenda-concept summary:hover .agenda-tooltip,.agenda-concept summary:focus-visible .agenda-tooltip{opacity:1;visibility:visible}@media(max-width:700px){.agenda-entry{align-items:flex-start;flex-direction:column}.agenda-overview>li,.agenda-reading{grid-template-columns:minmax(0,1fr);gap:8px}.agenda-tooltip{left:0;right:auto}}@media(prefers-reduced-motion:reduce){.agenda-tooltip{transition:none}}.suite-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:20px 0}.suite-card h4{margin:0;font-size:17px}.suite-card p{font-size:14px;color:var(--muted);margin:8px 0 16px}.live-list li{padding:18px 0;gap:8px}@media(max-width:600px){.dash{padding:20px 16px 40px}.workspace,.panel,.card{padding:18px}.workspace h3{font-size:20px}.change-sets,.suite-grid{grid-template-columns:1fr}.work-toolbar{grid-template-columns:1fr;gap:8px}.facts{grid-template-columns:1fr;gap:4px}.facts dd{margin-bottom:12px}.workspace>.card-head{flex-wrap:wrap;gap:0}.workspace .tabs{margin-top:16px;flex-wrap:wrap;gap:12px}.role .x{min-width:44px}.mono{overflow-wrap:anywhere}}.credential{border-left:3px solid var(--accent);padding:12px 16px;background:var(--bg);margin-top:12px}.credential textarea{width:100%;box-sizing:border-box;resize:vertical}.holds .hold{display:block;padding:12px 0;border-bottom:1px solid var(--line)}.hold .card-head{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:baseline}.hold-arguments{list-style:none;margin:6px 0;padding:6px 10px;border-left:3px solid var(--line);font-size:13px;overflow-wrap:anywhere}.risk-high,.risk-critical{color:#b3261e;border-color:currentColor}.decision-actions{margin-top:8px}.decision-form{display:flex;flex-direction:column;gap:8px;margin-top:8px;max-width:40rem}.decision-form label{display:flex;flex-direction:column;gap:4px;font-size:14px}.decision-form textarea{font:inherit}button.danger{background:#b3261e;border-color:#b3261e;color:#fff}.decision-applied{color:#2e7d32}.decision-failed,.decision-expired{color:#b3261e}.review-control{margin-top:8px}.decisions-log{margin-top:16px}.decisions-log summary{cursor:pointer;font-weight:600}.hypo{display:grid;gap:1.5rem}.hypo-header{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:1rem}.hypo-header h1{margin:0;font-size:32px}.hypo-sub{color:var(--muted);margin:.25rem 0 0}.hypo-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1rem}.hypo-card{border:1px solid var(--line);border-radius:.5rem;padding:1rem;display:grid;gap:.5rem;background:var(--surface)}.hypo-card-head{display:flex;justify-content:space-between;gap:.5rem;flex-wrap:wrap}.hypo-card-title{font-weight:600}.hypo-card-meta{color:var(--muted);font-size:.875rem;display:flex;flex-wrap:wrap;gap:.75rem}.hypo-card-actions{display:flex;gap:.75rem;flex-wrap:wrap}.hypo-card-actions a,.hypo-card-actions button{font-size:.875rem}.hypo-detail{border:1px solid var(--line);border-radius:.5rem;background:var(--surface);overflow:hidden}.hypo-detail-head{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:.75rem;padding:.75rem 1rem;border-bottom:1px solid var(--line);background:linear-gradient(to bottom,rgba(0,0,0,.01),transparent)}.hypo-detail-head h3{margin:0}.hypo-detail-meta{display:flex;flex-wrap:wrap;gap:.75rem;color:var(--muted);font-size:.875rem}.hypo-tabs{display:flex;gap:.75rem;flex-wrap:wrap;padding:.5rem 1rem 0}.hypo-tab{border:none;background:transparent;padding:.25rem 0;border-bottom:2px solid transparent;font:inherit;cursor:pointer}.hypo-tab[aria-selected=true]{border-color:var(--accent);font-weight:600}.hypo-body{padding:1rem 1.25rem 1.5rem;max-width:80ch}.hypo-body.tufte{font-family:et-book,Palatino,Palatino Linotype,Book Antiqua,Georgia,serif;line-height:1.8}.hypo-body.tufte h1,.hypo-body.tufte h2,.hypo-body.tufte h3{font-weight:400;font-style:italic}.hypo-body.tufte pre{background:var(--bg);padding:.75rem 1rem;overflow-x:auto;border-radius:.25rem}.hypo-body.tufte code{font-family:Iosevka,JetBrains Mono,monospace;font-size:.9em}.hypo-body.tufte table{width:100%;border-collapse:collapse}.hypo-body.tufte th,.hypo-body.tufte td{border:1px solid var(--line);padding:.4rem .6rem}.hypo-json{overflow:auto;white-space:pre}.hypo .syntax-key{color:var(--accent);font-weight:600}.hypo .syntax-string{color:var(--ink)}.hypo .syntax-literal{color:var(--muted);font-style:italic}.hypo-mvh{display:grid;gap:1rem}.hypo-mvh-section h4{margin:.25rem 0 .5rem}.hypo-mvh-section ul{margin:0;padding-left:1.25rem;display:grid;gap:.25rem}.hypo-mvh-section pre{background:var(--bg);padding:.75rem 1rem;overflow-x:auto;border-radius:.25rem}.hypo-empty{color:var(--muted)}@media(max-width:700px){.hypo-body{padding:.75rem}}.update-help{margin-top:.5rem}.update-help summary{cursor:pointer;font-size:.875rem}.update-help p{margin:.5rem 0 0}.time-details{margin-top:.5rem}.time-details summary{cursor:pointer;font-size:.875rem}.time-details p{margin:.5rem 0 0}.frog-activity{margin-top:.75rem}.frog-activity summary{cursor:pointer;font-size:.875rem}.frog-activity-log{width:100%;border-collapse:collapse;font-size:12px;margin-top:.5rem}.frog-activity-log th,.frog-activity-log td{padding:.25rem .4rem;text-align:left;border-bottom:1px solid var(--line)}.frog-activity-log th{color:var(--muted);font-weight:600}.frog-activity-log td button{padding:0;font-size:inherit}.workspace-actions,.keyboard-strip{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem}.keyboard-strip{justify-content:space-between;margin:.35rem 0 .5rem;font-size:.75rem;color:var(--muted)}.keyboard-strip button{display:inline-flex;align-items:center;gap:.35rem;min-height:44px}.ragbaz-appbar__panel .workspace-settings{display:grid;gap:.8rem}.settings-note{margin:0;font-size:.78rem;color:var(--muted)}.settings-field{display:grid;gap:.35rem;font-size:.85rem}.settings-field select{width:100%;min-height:44px;border:1px solid var(--line);border-radius:.4rem;background:var(--surface);color:var(--ink);font:inherit;padding:.4rem}.settings-toggles{display:grid;gap:.6rem}.settings-toggle{display:flex;gap:.55rem;align-items:start;font-size:.82rem}.settings-toggle input{margin-top:.2rem}.settings-toggle span{display:grid;gap:.2rem}.settings-toggle small{color:var(--muted);line-height:1.35}.frog-nav{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;margin:.65rem 0;padding:.4rem .55rem;border:1px solid var(--line);border-radius:.5rem;transition:opacity .16s ease,transform .16s ease}.frog-nav strong{font-size:.8rem;color:var(--muted)}.frog-nav button{min-height:44px}.frog-nav-settings{margin-inline-start:auto;display:inline-flex;align-items:center;gap:.35rem}.frog-nav--hidden{opacity:0;transform:translateY(-120%);pointer-events:none}.frog-settings{max-width:min(30rem,92vw);border:1px solid var(--line);border-radius:.6rem;padding:1rem;color:var(--ink);background:var(--surface)}.frog-settings h5{margin:0 0 .6rem}.frog-settings label{display:flex;gap:.5rem;align-items:center;font-size:.85rem}.frog-settings button{min-height:44px;margin-top:.75rem}.frog-inspector,.change-inspector{border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:.5rem;padding:.85rem 1rem;margin:.75rem 0;background:var(--surface);overflow-wrap:anywhere}.frog-inspector h5,.change-inspector h4{margin:0}.frog-inspector .card-head,.change-inspector .card-head{gap:.75rem}.frog-card-pills{display:flex;flex-wrap:wrap;gap:.3rem;margin:.4rem 0}.frog-task-head,.change-card-actions{display:flex;align-items:center;flex-wrap:wrap;gap:.35rem;margin:.4rem 0}.frog-inspect,.change-inspect{display:inline-flex;align-items:center;gap:.3rem;min-height:44px}.frog-inspect .ragbaz-icon,.change-inspect .ragbaz-icon,.keyboard-strip .ragbaz-icon{width:1rem;height:1rem}.change-card-actions .review-control{margin-top:0}[data-nav-record]:focus-visible{outline:3px solid var(--accent);outline-offset:2px}details>summary{min-height:32px}@media(forced-colors:active){.frog-nav,.frog-inspector,.change-inspector,.frog-settings{color:CanvasText;background:Canvas;border-color:CanvasText}[data-nav-record]:focus-visible{outline-color:Highlight}}@media(prefers-reduced-motion:reduce){.frog-nav{transition:none}}@media print{.frog-nav,.keyboard-strip,.workspace-actions,.frog-inspect,.change-inspect{display:none}}.page{display:grid;gap:24px}.page>.panel{margin:0}.page-head h1{font-size:32px}.page-head p{max-width:70ch;line-height:1.5;margin:0}.page-index{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:12px;font-size:14px}.section-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:12px}.section-head h2{margin:0}a.button{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);text-decoration:none;white-space:nowrap}.chip{display:inline-block;font-size:12px;font-weight:600;padding:2px 10px;border-radius:999px;border:1px solid var(--line);color:var(--muted);white-space:nowrap}.chip-ok{color:var(--accent);border-color:color-mix(in srgb,var(--accent) 45%,transparent);background:color-mix(in srgb,var(--accent) 10%,transparent)}.chip-warn{color:#8a5a00;border-color:#d9b44a;background:color-mix(in srgb,#d9b44a 16%,transparent)}@media(prefers-color-scheme:dark){.chip-warn{color:#e6c46a}}.key-card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px;scroll-margin-top:88px}.key-card-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}.key-card-head h2{margin:0;font-size:20px}.key-summary{color:var(--muted);line-height:1.5;margin:8px 0 16px;max-width:75ch}.key-card>*+*{margin-top:12px}.key-card .row label.grow{flex:1 1 280px;display:grid;gap:4px}.key-card input[readonly]{width:100%;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px}.key-facts{border-collapse:collapse;width:100%;font-size:15px}.key-facts th{text-align:left;font-weight:600;padding:6px 16px 6px 0;vertical-align:top;white-space:nowrap;width:1%}.key-facts td{padding:6px 0;line-height:1.5}.key-list{list-style:none;margin:0;padding:0}.key-list>li{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:space-between;padding:10px 0;border-top:1px solid var(--line)}.key-list>li>div{flex:1 1 260px;line-height:1.5}.scopes{border:1px solid var(--line);border-radius:8px;padding:8px 14px 12px}.scopes legend{font-weight:600;padding:0 4px}.scopes label{display:flex;gap:8px;align-items:center;margin-top:4px}.scopes input,.key-card label>input[type=checkbox]{min-height:auto;width:auto}.once{border:2px solid var(--accent);border-radius:8px;padding:4px 14px}.once pre{overflow-x:auto}details.how>summary{cursor:pointer;color:var(--accent)}details.how ol{line-height:1.6}details.how label{display:block;margin:8px 0}.needs-list{list-style:none;margin:0;padding:0;display:grid;gap:8px}.needs-list>li{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--line);border-radius:8px;padding:12px 16px}.needs-list>li p{margin:4px 0 0}.needs-list>li.needs-urgent{border-left-color:#b3261e}.needs-list>li.needs-warn{border-left-color:#d9b44a}.needs-list>li.needs-info{border-left-color:var(--accent)}.all-clear{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:12px 16px;margin:0}.instance-strip{list-style:none;margin:0;padding:0;display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}.instance-tile{display:grid;gap:6px;justify-items:start;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px;color:var(--ink);text-decoration:none}.instance-tile:hover,.instance-tile:focus-visible{border-color:var(--accent)}.ragbaz-appbar__panel .account-links{list-style:none;margin:0;padding:0;display:grid;gap:.35rem}.ragbaz-appbar__panel .account-links a{display:block;padding:.5rem .55rem;border:1px solid var(--line);border-radius:.4rem;text-decoration:none;color:var(--ink)}.ragbaz-appbar__panel .account-links a[aria-current=page]{border-color:var(--accent);color:var(--accent)}a.button.primary{background:var(--accent);border-color:var(--accent);color:var(--bg);font-weight:600}.instance-chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 0}.instance-about{margin-top:12px}.instance-about p{margin:8px 0}.instance-sections{display:flex;flex-wrap:wrap;gap:4px;border-bottom:1px solid var(--line);margin:0 0 20px}.instance-sections a{padding:10px 14px;text-decoration:none;color:var(--muted);border-bottom:2px solid transparent;margin-bottom:-1px}.instance-sections a[aria-current=page]{color:var(--accent);border-bottom-color:var(--accent);font-weight:600}.section-lede{margin:0 0 16px;max-width:75ch}", ev = ["blocked", "failed", "denied", "not_ready", "changes_requested"], tv = ["stale", "unavailable", "degraded", "pending", "waiting", "expired", "unreviewed", "review_required"], av = ["passed", "ready", "merged", "done", "released", "approved", "applied"], lv = ["running", "starting", "active", "in-progress", "in_progress", "review", "evidence", "queued", "sent"];
async function nv(r, b) {
  var s;
  const S = (s = globalThis.navigator) == null ? void 0 : s.clipboard;
  if (!S || typeof S.writeText != "function") return { ok: !1, reason: "unavailable" };
  try {
    return await S.writeText(r), { ok: !0 };
  } catch {
    return { ok: !1, reason: "denied" };
  }
}
function Xm(r) {
  return ev.includes(r) ? "danger" : tv.includes(r) ? "warning" : av.includes(r) ? "success" : lv.includes(r) ? "active" : "neutral";
}
function uv({ current: r, previous: b, threshold: S = 8, grace: s = 60, minScroll: w = 100, pointerInside: N = !1, focusInside: U = !1, menusOpen: B = 0 }) {
  if (!(Math.abs(r - b) < S && r > s))
    return r > b && r > w && !N && !U && B === 0;
}
const iv = {
  person: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("circle", { cx: "12", cy: "7", r: "4" }),
    /* @__PURE__ */ c.jsx("path", { d: "M4 21v-2a8 8 0 0 1 16 0v2" })
  ] }),
  agent: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("rect", { x: "4", y: "7", width: "16", height: "14", rx: "3" }),
    /* @__PURE__ */ c.jsx("path", { d: "M12 3v4M2 12h2m16 0h2M8 16h8" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "8", cy: "12", r: "1" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "16", cy: "12", r: "1" })
  ] }),
  persona: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "12", cy: "9", r: "3" }),
    /* @__PURE__ */ c.jsx("path", { d: "M6 19a6 6 0 0 1 12 0" })
  ] }),
  terminal: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2" }),
    /* @__PURE__ */ c.jsx("path", { d: "m7 9 3 3-3 3m5 0h5" })
  ] }),
  copy: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("rect", { x: "8", y: "8", width: "12", height: "12", rx: "2" }),
    /* @__PURE__ */ c.jsx("path", { d: "M16 8V4H4v12h4" })
  ] }),
  menu: /* @__PURE__ */ c.jsx(c.Fragment, { children: /* @__PURE__ */ c.jsx("path", { d: "M4 7h16M4 12h16M4 17h16" }) }),
  process: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("rect", { x: "3", y: "4", width: "18", height: "13", rx: "2" }),
    /* @__PURE__ */ c.jsx("path", { d: "m7 8 3 3-3 3m6 0h4M8 21h8m-4-4v4" })
  ] }),
  task: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("rect", { x: "5", y: "4", width: "15", height: "17", rx: "2" }),
    /* @__PURE__ */ c.jsx("path", { d: "M9 3h7v4H9zm0 9h7m-7 5h7M2 12h1m-1 5h1" })
  ] }),
  changeset: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("path", { d: "m12 2 9 10-9 10L3 12Z" }),
    /* @__PURE__ */ c.jsx("path", { d: "M8 12h8m-4-4v8" })
  ] }),
  evidence: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("path", { d: "M5 3h10l4 4v14H5Zm10 0v5h4M8 12h8m-8 4h3" }),
    /* @__PURE__ */ c.jsx("path", { d: "m13 17 2 2 4-4" })
  ] }),
  review: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("path", { d: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "12", cy: "12", r: "3" })
  ] }),
  handoff: /* @__PURE__ */ c.jsx(c.Fragment, { children: /* @__PURE__ */ c.jsx("path", { d: "M3 7h12m-4-4 4 4-4 4M21 17H9m4-4-4 4 4 4" }) }),
  container: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }),
    /* @__PURE__ */ c.jsx("path", { d: "M3 9h18M9 9v12" })
  ] }),
  oversight: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("path", { d: "m12 2 8 4v6c0 5-8 10-8 10S4 17 4 12V6Z" }),
    /* @__PURE__ */ c.jsx("path", { d: "M9 8v7m6-7v7" })
  ] }),
  "pull-request": /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("circle", { cx: "6", cy: "5", r: "2" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "6", cy: "19", r: "2" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "18", cy: "19", r: "2" }),
    /* @__PURE__ */ c.jsx("path", { d: "M6 7v10m12 0V9a4 4 0 0 0-4-4h-2m3-3-3 3 3 3" })
  ] }),
  "merge-request": /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("circle", { cx: "6", cy: "5", r: "2" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "6", cy: "19", r: "2" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "18", cy: "5", r: "2" }),
    /* @__PURE__ */ c.jsx("path", { d: "M6 7v10m12-10c0 6-12 3-12 9" })
  ] }),
  issue: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("circle", { cx: "12", cy: "12", r: "9" }),
    /* @__PURE__ */ c.jsx("path", { d: "M12 7v6m0 4h.01" })
  ] }),
  commit: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("path", { d: "M2 12h6m8 0h6" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "12", cy: "12", r: "4" })
  ] }),
  other: /* @__PURE__ */ c.jsx(c.Fragment, { children: /* @__PURE__ */ c.jsx("path", { d: "m10 14 4-4m-6 5-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 3 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0" }) }),
  external: /* @__PURE__ */ c.jsx(c.Fragment, { children: /* @__PURE__ */ c.jsx("path", { d: "M14 3h7v7m0-7L10 14M10 3H3v18h18v-7" }) }),
  inspect: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("circle", { cx: "10", cy: "10", r: "7" }),
    /* @__PURE__ */ c.jsx("path", { d: "m15 15 6 6" })
  ] }),
  check: /* @__PURE__ */ c.jsx("path", { d: "m4 12 5 5L20 6" }),
  close: /* @__PURE__ */ c.jsx("path", { d: "m5 5 14 14M19 5 5 19" }),
  clock: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("circle", { cx: "12", cy: "12", r: "9" }),
    /* @__PURE__ */ c.jsx("path", { d: "M12 6v6l4 2" })
  ] }),
  merge: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("circle", { cx: "6", cy: "5", r: "2" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "18", cy: "19", r: "2" }),
    /* @__PURE__ */ c.jsx("path", { d: "M6 7c0 8 12 2 12 10M18 3v14" })
  ] }),
  draft: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("path", { d: "m4 16 12-12 4 4L8 20H4Z" }),
    /* @__PURE__ */ c.jsx("path", { d: "m13 7 4 4" })
  ] }),
  unknown: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("circle", { cx: "12", cy: "12", r: "9" }),
    /* @__PURE__ */ c.jsx("path", { d: "M9 8a3 3 0 0 1 6 0c0 2-3 2-3 5m0 4h.01" })
  ] })
};
function Tl({ name: r, className: b = "" }) {
  return /* @__PURE__ */ c.jsx("svg", { className: `ragbaz-icon ${b}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", focusable: "false", children: iv[r] });
}
function cv(r) {
  return r === "merged" ? "merge" : r === "draft" || r === "planned" || r === "idea" ? "draft" : ["closed", "failed", "denied", "abandoned", "blocked", "stopped"].includes(r) ? "close" : ["passed", "ready", "approved", "applied", "done", "released", "finished"].includes(r) ? "check" : ["unknown", "unavailable"].includes(r) ? "unknown" : "clock";
}
function Vi({ state: r, label: b, source: S, category: s = "state" }) {
  const w = s === "risk" ? { low: "success", medium: "warning", high: "danger", critical: "danger", unknown: "neutral" }[r] ?? "neutral" : s === "priority" ? { low: "neutral", normal: "neutral", high: "warning", critical: "danger", p0: "danger", p1: "warning", p2: "active", p3: "neutral" }[r] ?? "neutral" : r === "merged" ? "merged" : r === "draft" ? "neutral" : r === "closed" ? "closed" : r === "open" ? "success" : r === "ongoing" ? "active" : Xm(r);
  return /* @__PURE__ */ c.jsxs("span", { className: "ragbaz-status-pill", "data-tone": w, "data-state": r, "data-category": s, "aria-label": S ? `${S}: ${b ?? r}` : void 0, children: [
    /* @__PURE__ */ c.jsx(Tl, { name: s === "risk" || s === "priority" ? r === "unknown" ? "unknown" : "issue" : cv(r) }),
    /* @__PURE__ */ c.jsx("span", { children: b ?? r.replaceAll("_", " ") })
  ] });
}
function Ho({ open: r, title: b, children: S, onClose: s }) {
  const w = se.useRef(null), N = se.useId();
  return se.useEffect(() => {
    const U = w.current;
    r && U && !U.open && U.showModal(), !r && (U != null && U.open) && U.close();
  }, [r]), /* @__PURE__ */ c.jsxs("dialog", { ref: w, className: "ragbaz-inspector", "aria-labelledby": N, onClose: () => {
    r && s();
  }, children: [
    /* @__PURE__ */ c.jsxs("header", { className: "ragbaz-inspector-header", children: [
      /* @__PURE__ */ c.jsx("h2", { id: N, children: b }),
      /* @__PURE__ */ c.jsx("button", { type: "button", autoFocus: !0, onClick: () => {
        var U;
        return (U = w.current) == null ? void 0 : U.close();
      }, children: "Close" })
    ] }),
    r && S
  ] });
}
function rv({ value: r, label: b, successText: S = "Copied", failureText: s = "Copy unavailable — select manually", className: w = "" }) {
  const [N, U] = se.useState("idle"), B = se.useRef(null);
  se.useEffect(() => () => {
    B.current && clearTimeout(B.current);
  }, []);
  async function K() {
    const _ = await nv(r);
    B.current && clearTimeout(B.current), U(_.ok ? "copied" : "failed"), B.current = setTimeout(() => U("idle"), 2200);
  }
  return /* @__PURE__ */ c.jsxs("span", { className: `ragbaz-copy-control ${w}`, children: [
    /* @__PURE__ */ c.jsx("button", { className: "ragbaz-copy-button", type: "button", "aria-label": b, title: b, onClick: () => void K(), children: /* @__PURE__ */ c.jsx(Tl, { name: N === "copied" ? "check" : N === "failed" ? "close" : "copy" }) }),
    N === "idle" ? null : /* @__PURE__ */ c.jsx("span", { className: "ragbaz-copy-status", role: "status", "aria-live": "polite", children: N === "copied" ? S : s })
  ] });
}
function qo({ command: r, label: b = "terminal command", description: S, inline: s = !1, className: w = "" }) {
  const N = /* @__PURE__ */ c.jsx(rv, { value: r, label: `Copy ${b}` });
  return s ? /* @__PURE__ */ c.jsxs("span", { className: `ragbaz-terminal-command ragbaz-terminal-command-inline ${w}`, role: "group", "aria-label": b, children: [
    /* @__PURE__ */ c.jsx(Tl, { name: "terminal", className: "ragbaz-command-glyph" }),
    /* @__PURE__ */ c.jsx("code", { className: "ragbaz-command-text", children: r }),
    N
  ] }) : /* @__PURE__ */ c.jsxs("div", { className: `ragbaz-terminal-command ragbaz-terminal-command-block ${w}`, role: "group", "aria-label": b, children: [
    S ? /* @__PURE__ */ c.jsx("p", { className: "ragbaz-command-description", children: S }) : null,
    /* @__PURE__ */ c.jsxs("div", { className: "ragbaz-command-line", children: [
      /* @__PURE__ */ c.jsx(Tl, { name: "terminal", className: "ragbaz-command-glyph" }),
      /* @__PURE__ */ c.jsx("pre", { children: /* @__PURE__ */ c.jsx("code", { className: "ragbaz-command-text", children: r }) }),
      N
    ] })
  ] });
}
se.createContext(null);
function ov({ open: r, title: b, onClose: S, mode: s, children: w, inlineClassName: N = "", inlineStyle: U, focusRestoreSelector: B, notFound: K = !1, notFoundContent: _ }) {
  const M = se.useRef(!1);
  return se.useEffect(() => {
    if (M.current && !r && B) {
      const x = document.querySelector(B);
      x == null || x.focus();
    }
    M.current = r;
  }, [r, B]), !r || s === "tab" ? null : K ? s === "modal" ? /* @__PURE__ */ c.jsx(Ho, { open: !0, title: `${b} (not found)`, onClose: S, children: _ ?? /* @__PURE__ */ c.jsx("p", { className: "hint", children: "Not found in this snapshot." }) }) : /* @__PURE__ */ c.jsx(
    "section",
    {
      className: N,
      "aria-label": `${b} (not found)`,
      tabIndex: -1,
      style: U,
      onKeyDown: (x) => {
        x.key === "Escape" && (x.preventDefault(), S());
      },
      children: _ ?? /* @__PURE__ */ c.jsx("p", { className: "hint", children: "Not found in this snapshot." })
    }
  ) : s === "modal" ? /* @__PURE__ */ c.jsx(Ho, { open: r, title: b, onClose: S, children: w }) : /* @__PURE__ */ c.jsx(
    "section",
    {
      className: N,
      "aria-label": b,
      tabIndex: -1,
      style: U,
      onKeyDown: (x) => {
        x.key === "Escape" && (x.preventDefault(), S());
      },
      children: w
    }
  );
}
qm.createElement;
const zm = qm.createElement, fv = {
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
function Sm({ tone: r = "neutral", title: b, children: S, className: s = "", role: w, as: N = "div" }) {
  const U = fv[r] ?? Xm(r), B = U === "danger" ? "alert" : "status";
  return zm(N, {
    className: ["ragbaz-state-notice", `ragbaz-state-notice--${U}`, s].filter(Boolean).join(" "),
    "data-tone": U,
    role: w === null ? void 0 : w ?? B
  }, b == null ? null : zm("strong", { className: "ragbaz-state-notice-title" }, b), S ?? null);
}
function Qm(r) {
  const b = new URL(location.href);
  r(b.searchParams), history.replaceState(null, "", b.pathname + b.search + b.hash);
}
function sv(r, b, S) {
  const s = new URL(location.href);
  return s.searchParams.set("view", r), s.searchParams.set(b, S), s.pathname + s.search + s.hash;
}
function _m(r, b) {
  Qm((S) => S.set(r, b));
}
function dv(r) {
  Qm((b) => b.delete(r));
}
const gu = "UTC", Zm = se.createContext(gu), Vm = () => se.useContext(Zm), Tm = /* @__PURE__ */ new Map();
function Lm(r, b) {
  let S = Tm.get(b);
  S || (S = new Intl.DateTimeFormat("en-US", {
    timeZone: b,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }), Tm.set(b, S));
  const s = {};
  for (const w of S.formatToParts(r)) s[w.type] = w.value;
  return s.hour === "24" && (s.hour = "00"), s;
}
const Em = /* @__PURE__ */ new Map();
function jm(r, b, S, s) {
  var U;
  const w = `${b}|${S}|${s}`;
  let N = Em.get(w);
  return N || (N = new Intl.DateTimeFormat(S, { timeZone: b, timeZoneName: s }), Em.set(w, N)), ((U = N.formatToParts(r).find((B) => B.type === "timeZoneName")) == null ? void 0 : U.value) ?? "";
}
function gv(r, b) {
  if (b === gu) return "UTC";
  for (const s of ["en-GB", "en-US"]) {
    const w = jm(r, b, s, "short");
    if (/^[A-Z]{2,5}$/.test(w) && w !== "GMT") return w;
  }
  const S = jm(r, b, "en-US", "shortOffset").replace(/^GMT/, "").replace("−", "-");
  return S ? `UTC${S}` : "UTC";
}
function Ki(r, b) {
  const S = Lm(r, b);
  return `${S.year}-${S.month}-${S.day} ${S.hour}:${S.minute} ${gv(r, b)}`;
}
function mv(r, b) {
  const S = Lm(r, b);
  return `${S.year}-${S.month}-${S.day}`;
}
const km = (r) => typeof r == "number" ? new Date(r * 1e3) : new Date(r);
function Nt({ at: r, dateOnly: b = !1 }) {
  const S = Vm(), s = km(r);
  if (Number.isNaN(s.getTime())) return /* @__PURE__ */ c.jsx(c.Fragment, { children: String(r) });
  const w = b ? mv(s, S) : Ki(s, S), N = S === gu ? void 0 : Ki(s, gu);
  return /* @__PURE__ */ c.jsx("time", { dateTime: s.toISOString(), title: N, children: w });
}
function Sl({ at: r }) {
  const b = km(r);
  return Number.isNaN(b.getTime()) ? /* @__PURE__ */ c.jsx(c.Fragment, { children: String(r) }) : /* @__PURE__ */ c.jsx("time", { dateTime: b.toISOString(), children: Ki(b, gu) });
}
function hv({ at: r }) {
  const b = Vm(), S = new Date(r * 1e3), s = Math.max(0, Math.round(Date.now() / 1e3 - r));
  if (s >= 86400) return /* @__PURE__ */ c.jsx(Nt, { at: r });
  const w = s < 45 ? "just now" : s < 3600 ? `${Math.round(s / 60)} min ago` : `${Math.round(s / 3600)} h ago`;
  return /* @__PURE__ */ c.jsx("time", { dateTime: S.toISOString(), title: Ki(S, b), children: w });
}
function Nm({ kind: r }) {
  return r === "frog" ? /* @__PURE__ */ c.jsxs("svg", { className: "factory-icon", viewBox: "0 0 160 100", "aria-hidden": "true", children: [
    /* @__PURE__ */ c.jsx("rect", { x: "19", y: "10", width: "122", height: "65", rx: "6", fill: "none", stroke: "currentColor", strokeWidth: "2" }),
    /* @__PURE__ */ c.jsx("path", { d: "M59 11v49M100 11v49M29 24h20m20 0h21m20 0h21M29 36h20m20 0h21m20 0h21M29 47h15m26 0h16", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" }),
    /* @__PURE__ */ c.jsx("path", { d: "M43 75q-4-16 9-20 0-15 14-15 11 0 14 10 4-10 15-10 15 0 15 15 14 6 8 22-7 16-38 16-29 0-37-18Z", fill: "var(--surface, var(--bg))", stroke: "currentColor", strokeWidth: "2.5" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "66", cy: "55", r: "3", fill: "currentColor" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "96", cy: "55", r: "3", fill: "currentColor" }),
    /* @__PURE__ */ c.jsx("path", { d: "M62 75q18 13 37 0", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round" })
  ] }) : r === "keystore" ? /* @__PURE__ */ c.jsxs("svg", { className: "factory-icon", viewBox: "0 0 160 100", "aria-hidden": "true", children: [
    /* @__PURE__ */ c.jsx("rect", { x: "24", y: "12", width: "112", height: "77", rx: "8", fill: "none", stroke: "currentColor", strokeWidth: "3" }),
    /* @__PURE__ */ c.jsx("rect", { x: "36", y: "24", width: "88", height: "53", rx: "5", fill: "none", stroke: "currentColor", strokeWidth: "2" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "68", cy: "48", r: "12", fill: "none", stroke: "currentColor", strokeWidth: "3" }),
    /* @__PURE__ */ c.jsx("path", { d: "M78 56l20 15m-7-6 5-7m-12 2 5-7M28 32h12m-12 32h12", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round" })
  ] }) : ["storage", "mneme", "hypomnema", "git", "agenda"].includes(r) ? /* @__PURE__ */ c.jsxs("svg", { className: "factory-icon", viewBox: "0 0 160 100", "aria-hidden": "true", children: [
    /* @__PURE__ */ c.jsx("ellipse", { cx: "80", cy: "24", rx: "45", ry: "13", fill: "none", stroke: "currentColor", strokeWidth: "3" }),
    /* @__PURE__ */ c.jsx("path", { d: "M35 24v49c0 18 90 18 90 0V24M35 48c0 18 90 18 90 0M35 71c0 18 90 18 90 0", fill: "none", stroke: "currentColor", strokeWidth: "3" }),
    /* @__PURE__ */ c.jsx("path", { d: "M45 42h7m-7 23h7", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round" })
  ] }) : r !== "rebeqah" && r !== "rbq" ? /* @__PURE__ */ c.jsx("svg", { className: "factory-icon", viewBox: "0 0 160 100", "aria-hidden": "true", children: /* @__PURE__ */ c.jsx("path", { d: r === "mouseion" ? "M25 40 80 12l55 28ZM35 45v40m30-40v40m30-40v40m30-40v40M20 88h120" : "M43 15h55l23 23v50H43ZM98 15v24h23M56 53h50M56 65h41M56 77h30", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinejoin: "round" }) }) : /* @__PURE__ */ c.jsxs("svg", { className: "factory-icon factory-longhouse", viewBox: "0 0 160 100", "aria-hidden": "true", children: [
    /* @__PURE__ */ c.jsx("path", { className: "factory-smoke", d: "M100 23c-10-5 10-8 1-15", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" }),
    /* @__PURE__ */ c.jsx("path", { className: "factory-smoke factory-smoke-second", d: "M107 21c-8-6 10-8 3-16", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
    /* @__PURE__ */ c.jsx("path", { d: "M95 40V25h13v26M23 60l13-25h77l23 25M31 61v27h98V61M23 60h113M40 35l-5-9m76 9 4-9", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinejoin: "round" }),
    /* @__PURE__ */ c.jsx("path", { d: "M75 88V66q8-8 16 0v22M43 69h15v12H43ZM109 67v21M38 39l-9 17m21-17-8 17m20-17-7 17m19-17-5 17m17-17-3 17m15-17 1 17m11-17 6 17", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinejoin: "round" })
  ] });
}
const pv = [
  ["idea", "Ideas"],
  ["ready", "Ready"],
  ["blocked", "Blocked"],
  ["in_progress", "In progress"],
  ["review", "Review"],
  ["done", "Done"],
  ["cancelled", "Cancelled"]
];
function vv(r) {
  return r.status === "cancelled" ? "cancelled" : r.lane === "done" ? "done" : r.lane === "blocked" || r.status === "blocked" || r.status === "todo" && r.unmetDependencies.length ? "blocked" : r.status === "review" ? "review" : r.status === "todo" ? "ready" : r.lane;
}
const Li = {
  idea: "Idea / backlog",
  todo: "Todo / not started",
  blocked: "Blocked",
  in_progress: "In progress",
  review: "Review",
  published: "Published",
  done: "Done",
  cancelled: "Cancelled"
}, yv = (r) => r === "done" || r === "cancelled", Am = (r) => ["p0", "p1", "p2", "p3"].includes(r) ? Number(r[1]) : 9;
function bv({ data: r, resolveRepository: b, inspection: S = "inline", onNavigationFailure: s, deepLink: w = !0 }) {
  const [N, U] = se.useState(""), [B, K] = se.useState(""), [_, M] = se.useState(""), [x, X] = se.useState(!1), [Ee, Ye] = se.useState(Date.now), [be, le] = se.useState(() => w ? new URLSearchParams(location.search).get("task") : null), [ut] = se.useState(() => w && new URLSearchParams(location.search).has("task")), [qe, ua] = se.useState(() => {
    try {
      const O = JSON.parse(localStorage.getItem("dash.frog.nav.v1") || "{}");
      return { autoHide: (O == null ? void 0 : O.autoHide) === !0 };
    } catch {
      return { autoHide: !1 };
    }
  }), [At, gt] = se.useState(!1), je = se.useId(), J = se.useRef(null);
  se.useEffect(() => {
    const O = setInterval(() => Ye(Date.now()), 5e3);
    return () => clearInterval(O);
  }, []), se.useEffect(() => {
    try {
      localStorage.setItem("dash.frog.nav.v1", JSON.stringify(qe));
    } catch {
    }
  }, [qe]), se.useEffect(() => {
    if (!qe.autoHide) return;
    let O = window.scrollY;
    const d = () => {
      var q;
      const j = Math.max(0, window.scrollY), A = uv({ current: j, previous: O });
      A !== void 0 && ((q = J.current) == null || q.classList.toggle("frog-nav--hidden", A), O = j);
    };
    return addEventListener("scroll", d, { passive: !0 }), () => {
      var j;
      removeEventListener("scroll", d), (j = J.current) == null || j.classList.remove("frog-nav--hidden");
    };
  }, [qe.autoHide]);
  const ie = Date.parse(r.sourceObservedAt ?? ""), mt = Ee - ie, Pe = r.stale || !Number.isFinite(ie) || mt > 3e4 || mt < -5e3, it = [...new Set(r.items.map((O) => O.repository))].sort((O, d) => (O ?? "").localeCompare(d ?? "")), Ve = r.items.filter((O) => (x || !yv(O.status)) && (!B || JSON.stringify(O.repository) === B) && (!_ || O.priority === _) && (!N || [O.title, O.id, O.repository, O.assignee, ...O.tags].join(" ").toLowerCase().includes(N.toLowerCase()))).sort((O, d) => Am(O.priority) - Am(d.priority) || O.id.localeCompare(d.id)), Bt = r.items.map((O) => ({ task: O, at: Date.parse(O.updatedAt || O.statusObservedAt || O.createdAt || "") || 0 })).filter((O) => Number.isFinite(O.at) && O.at > 0).sort((O, d) => d.at - O.at).slice(0, 10), W = be ? r.items.find((O) => O.id === be) ?? null : null, Ce = ut ? "inline" : S;
  function D(O) {
    requestAnimationFrame(() => {
      var A, q;
      const j = (((A = J.current) == null ? void 0 : A.getRootNode()) ?? document).getElementById(`${je}-task-${encodeURIComponent(O)}`);
      j && (j.open = !0, j.scrollIntoView({ block: "nearest" }), (q = j.querySelector("[data-nav-record]")) == null || q.focus());
    });
  }
  se.useEffect(() => {
    if (!be) return;
    if (!r.items.find((d) => d.id === be)) {
      s == null || s(`task ${be} is not in this snapshot`);
      return;
    }
    U(""), K(""), M(""), X(!0), D(be);
  }, []);
  function Q(O) {
    if (!r.items.find((j) => j.id === O)) {
      s == null || s(`task ${O} is not in this snapshot`);
      return;
    }
    le(O), U(""), K(""), M(""), X(!0), w && _m("task", O), D(O);
  }
  function Z() {
    le(null), w && dv("task");
  }
  function me(O) {
    const d = O && (b == null ? void 0 : b(O));
    return d && d.href.startsWith("/") && !d.href.startsWith("//") && !d.href.includes("\\") ? /* @__PURE__ */ c.jsx("a", { href: d.href, children: d.title }) : O ?? "No repository recorded";
  }
  const P = (O) => O.map((d, j) => /* @__PURE__ */ c.jsxs("span", { children: [
    j ? ", " : "",
    r.items.some((A) => A.id === d) ? /* @__PURE__ */ c.jsx("button", { type: "button", className: "link", onClick: () => Q(d), children: d }) : /* @__PURE__ */ c.jsxs("span", { children: [
      d,
      " (not in this snapshot)"
    ] })
  ] }, d));
  function ht(O) {
    const d = O.title || O.id;
    return S === "tab" ? /* @__PURE__ */ c.jsxs("a", { className: "link frog-inspect", href: sv("frog-kanban", "task", O.id), target: "_blank", rel: "noopener noreferrer", "aria-label": `Inspect ${d} in a new browser tab`, children: [
      /* @__PURE__ */ c.jsx(Tl, { name: "external" }),
      " Inspect in new tab"
    ] }) : /* @__PURE__ */ c.jsxs("button", { type: "button", className: "link frog-inspect", "data-nav-record": !0, "data-task": O.id, "aria-label": `Inspect ${d}`, onClick: () => {
      le(O.id), w && _m("task", O.id);
    }, children: [
      /* @__PURE__ */ c.jsx(Tl, { name: "inspect" }),
      " Inspect"
    ] });
  }
  const Yt = W ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("p", { className: "frog-card-pills", children: [
      /* @__PURE__ */ c.jsx(Vi, { state: W.status, label: Li[W.status] ?? W.status, source: "Frog snapshot" }),
      /* @__PURE__ */ c.jsx(Vi, { state: W.priority || "p3", category: "priority" })
    ] }),
    /* @__PURE__ */ c.jsx("p", { className: "mono", children: W.id }),
    /* @__PURE__ */ c.jsx("p", { children: me(W.repository) }),
    W.assignee ? /* @__PURE__ */ c.jsxs("p", { children: [
      "Recorded assignee: ",
      W.assignee,
      "."
    ] }) : null,
    W.unmetDependencies.length ? /* @__PURE__ */ c.jsxs("p", { children: [
      "Unmet dependencies: ",
      P(W.unmetDependencies)
    ] }) : null,
    W.dependencies.length ? /* @__PURE__ */ c.jsxs("p", { children: [
      "Depends on: ",
      P(W.dependencies)
    ] }) : null,
    W.blocks.length ? /* @__PURE__ */ c.jsxs("p", { children: [
      "Blocks: ",
      P(W.blocks)
    ] }) : null,
    W.tags.length ? /* @__PURE__ */ c.jsxs("p", { children: [
      "Tags: ",
      W.tags.join(", ")
    ] }) : null,
    /* @__PURE__ */ c.jsxs("dl", { className: "facts", children: [
      /* @__PURE__ */ c.jsx("dt", { children: "Record updated" }),
      /* @__PURE__ */ c.jsx("dd", { children: W.updatedAt ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsx(Nt, { at: W.updatedAt }),
        " · ",
        /* @__PURE__ */ c.jsx(Sl, { at: W.updatedAt })
      ] }) : "Unknown" }),
      /* @__PURE__ */ c.jsx("dt", { children: "Created" }),
      /* @__PURE__ */ c.jsx("dd", { children: W.createdAt ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsx(Nt, { at: W.createdAt }),
        " · ",
        /* @__PURE__ */ c.jsx(Sl, { at: W.createdAt })
      ] }) : "Unknown" }),
      /* @__PURE__ */ c.jsx("dt", { children: "Status observed" }),
      /* @__PURE__ */ c.jsx("dd", { children: W.statusObservedAt ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsx(Nt, { at: W.statusObservedAt }),
        " · ",
        /* @__PURE__ */ c.jsx(Sl, { at: W.statusObservedAt })
      ] }) : "Unknown" })
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
      "Native record: ",
      /* @__PURE__ */ c.jsx(qo, { command: `frog --json task info ${W.id}`, label: `Frog native record command for ${W.id}`, inline: !0 })
    ] }),
    /* @__PURE__ */ c.jsx("p", { className: "hint", children: "Read-only projection. Claim and edit the task in Frog." })
  ] }) : null;
  return r.status !== "ready" ? /* @__PURE__ */ c.jsxs("section", { "aria-label": "Frog tasks", children: [
    /* @__PURE__ */ c.jsxs("h4", { children: [
      /* @__PURE__ */ c.jsx("span", { className: "factory-icon-inline", children: /* @__PURE__ */ c.jsx(Nm, { kind: "frog" }) }),
      " Frog tasks ",
      r.status === "disabled" ? "are disabled" : "are unavailable"
    ] }),
    /* @__PURE__ */ c.jsxs(Sm, { tone: "stale", className: "stale-notice", children: [
      r.status === "disabled" ? "The instance reports that its Frog source is disabled. Enable it on Rebekah to publish task snapshots." : "The instance reports that its Frog source is unavailable. Check the local Frog server and source response; this view does not provide a more specific cause.",
      " Task state is unknown, not an empty queue."
    ] })
  ] }) : /* @__PURE__ */ c.jsxs("section", { "aria-label": "Frog tasks", children: [
    /* @__PURE__ */ c.jsxs("h4", { children: [
      /* @__PURE__ */ c.jsx("span", { className: "factory-icon-inline", children: /* @__PURE__ */ c.jsx(Nm, { kind: "frog" }) }),
      " Frog tasks ",
      /* @__PURE__ */ c.jsx("span", { className: "state-label", children: "Read-only snapshot" })
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: Pe ? "stale-notice" : "hint", role: "status", children: [
      Pe ? "Stale or unknown source time. Recheck the native task state and ownership before acting. " : "Recently observed task snapshot. ",
      "Source observed ",
      r.sourceObservedAt ? /* @__PURE__ */ c.jsx(Nt, { at: r.sourceObservedAt }) : "at an unknown time",
      r.revision !== null ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        " · source revision ",
        /* @__PURE__ */ c.jsx("code", { children: r.revision })
      ] }) : null,
      "."
    ] }),
    /* @__PURE__ */ c.jsx("p", { className: "hint", children: "Ideas are backlog items; todo means not started. Assignments and readiness are observations, not active claims or locks. Claim, edit and finish work in Frog." }),
    /* @__PURE__ */ c.jsxs("nav", { className: "frog-nav", "aria-label": "Frog task navigation", ref: J, children: [
      /* @__PURE__ */ c.jsx("strong", { children: "Tasks" }),
      Bt.slice(0, 5).map(({ task: O }) => /* @__PURE__ */ c.jsx("button", { type: "button", className: "link", onClick: () => Q(O.id), children: O.title }, O.id)),
      /* @__PURE__ */ c.jsxs("button", { type: "button", className: "frog-nav-settings", onClick: () => gt(!0), children: [
        /* @__PURE__ */ c.jsx(Tl, { name: "container" }),
        " Navigation"
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(Ho, { open: At, title: "Frog navigation", onClose: () => gt(!1), children: /* @__PURE__ */ c.jsxs("div", { className: "frog-settings", children: [
      /* @__PURE__ */ c.jsxs("label", { children: [
        /* @__PURE__ */ c.jsx("input", { type: "checkbox", checked: qe.autoHide, onChange: (O) => ua({ autoHide: O.target.checked }) }),
        " Auto-hide this bar while scrolling down"
      ] }),
      /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
        "Task details open ",
        S === "tab" ? "in a new browser tab" : S === "modal" ? "in a dialog" : "on this page",
        ". Change this in workspace view settings. No framed view is used."
      ] })
    ] }) }),
    /* @__PURE__ */ c.jsxs("details", { className: "frog-activity", children: [
      /* @__PURE__ */ c.jsx("summary", { children: "Recent activity (last 10)" }),
      /* @__PURE__ */ c.jsxs("table", { className: "frog-activity-log", children: [
        /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("th", { children: "When" }),
          /* @__PURE__ */ c.jsx("th", { children: "Task" }),
          /* @__PURE__ */ c.jsx("th", { children: "State" })
        ] }) }),
        /* @__PURE__ */ c.jsx("tbody", { children: Bt.map(({ task: O, at: d }) => /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("td", { children: /* @__PURE__ */ c.jsx(hv, { at: Math.floor(d / 1e3) }) }),
          /* @__PURE__ */ c.jsx("td", { children: /* @__PURE__ */ c.jsx("button", { type: "button", className: "link", onClick: () => Q(O.id), children: O.title }) }),
          /* @__PURE__ */ c.jsx("td", { children: Li[O.status] ?? O.status })
        ] }, `${O.id}-${d}`)) })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "frog-filters", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("label", { htmlFor: `${je}-query`, children: "Find a task" }),
        /* @__PURE__ */ c.jsx("input", { id: `${je}-query`, type: "search", value: N, onChange: (O) => U(O.target.value), placeholder: "Title, ID, tag, assignee" })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("label", { htmlFor: `${je}-repository`, children: "Repository" }),
        /* @__PURE__ */ c.jsxs("select", { id: `${je}-repository`, value: B, onChange: (O) => K(O.target.value), children: [
          /* @__PURE__ */ c.jsx("option", { value: "", children: "All repositories" }),
          it.map((O) => /* @__PURE__ */ c.jsx("option", { value: JSON.stringify(O), children: O ?? "No repository" }, JSON.stringify(O)))
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("label", { htmlFor: `${je}-priority`, children: "Task priority" }),
        /* @__PURE__ */ c.jsxs("select", { id: `${je}-priority`, value: _, onChange: (O) => M(O.target.value), children: [
          /* @__PURE__ */ c.jsx("option", { value: "", children: "All priorities" }),
          ["p0", "p1", "p2", "p3"].map((O) => /* @__PURE__ */ c.jsx("option", { value: O, children: O.toUpperCase() }, O))
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("label", { className: "frog-completed", children: [
        /* @__PURE__ */ c.jsx("input", { type: "checkbox", checked: x, onChange: (O) => X(O.target.checked) }),
        " Include done and cancelled"
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: "hint", "aria-live": "polite", children: [
      "Showing ",
      Ve.length,
      " of ",
      r.items.length,
      " recorded tasks."
    ] }),
    /* @__PURE__ */ c.jsx(ov, { open: !!be, title: W ? `Task: ${W.title}` : "Task details", onClose: Z, mode: Ce, inlineClassName: "frog-inspector", focusRestoreSelector: be ? `[data-task="${CSS.escape(be)}"]` : void 0, notFound: !!be && !W, notFoundContent: /* @__PURE__ */ c.jsxs("p", { className: "stale-notice", role: "status", children: [
      "That task is not in this snapshot. ",
      /* @__PURE__ */ c.jsx("button", { type: "button", className: "link", onClick: Z, children: "Close" })
    ] }), children: W ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsxs("div", { className: "card-head", children: [
        /* @__PURE__ */ c.jsx("h5", { children: W.title }),
        /* @__PURE__ */ c.jsx("button", { type: "button", onClick: Z, children: "Close task" })
      ] }),
      Yt
    ] }) : null }),
    Ve.length ? /* @__PURE__ */ c.jsx("div", { className: "frog-lanes", children: pv.filter(([O]) => O !== "cancelled" || x).map(([O, d]) => {
      const j = Ve.filter((A) => vv(A) === O);
      return /* @__PURE__ */ c.jsxs("section", { className: "frog-lane", "aria-labelledby": `${je}-${O}`, children: [
        /* @__PURE__ */ c.jsxs("h5", { id: `${je}-${O}`, children: [
          d,
          " ",
          /* @__PURE__ */ c.jsxs("span", { className: "muted", children: [
            "(",
            j.length,
            ")"
          ] })
        ] }),
        j.map((A) => /* @__PURE__ */ c.jsxs("details", { className: "frog-task", id: `${je}-task-${encodeURIComponent(A.id)}`, children: [
          /* @__PURE__ */ c.jsxs("summary", { children: [
            /* @__PURE__ */ c.jsx("span", { children: A.title }),
            " ",
            /* @__PURE__ */ c.jsx("span", { className: `agenda-priority ${["p0", "p1", "p2", "p3"].includes(A.priority) ? A.priority : "p3"}`, children: A.priority }),
            /* @__PURE__ */ c.jsx("br", {}),
            /* @__PURE__ */ c.jsx("span", { className: "muted", children: Li[A.status] ?? A.status })
          ] }),
          /* @__PURE__ */ c.jsxs("div", { className: "frog-task-head", children: [
            /* @__PURE__ */ c.jsx(Vi, { state: A.status, label: Li[A.status] ?? A.status, source: "Frog snapshot" }),
            /* @__PURE__ */ c.jsx(Vi, { state: A.priority || "p3", category: "priority" }),
            ht(A)
          ] }),
          /* @__PURE__ */ c.jsxs("p", { children: [
            /* @__PURE__ */ c.jsx("code", { children: A.id }),
            /* @__PURE__ */ c.jsx("br", {}),
            me(A.repository)
          ] }),
          /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
            "Recorded assignee: ",
            A.assignee ?? "unassigned",
            "."
          ] }),
          A.status === "todo" && A.ready && !A.unmetDependencies.length ? /* @__PURE__ */ c.jsx("p", { className: "hint", children: Pe ? "Readiness observation is stale." : "Source reports ready to start; recheck in Frog." }) : null,
          A.unmetDependencies.length ? /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
            "Unmet dependencies: ",
            P(A.unmetDependencies)
          ] }) : null,
          A.dependencies.length ? /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
            "Depends on: ",
            P(A.dependencies)
          ] }) : null,
          A.blocks.length ? /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
            "Blocks: ",
            P(A.blocks)
          ] }) : null,
          A.tags.length ? /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
            "Tags: ",
            A.tags.join(", ")
          ] }) : null,
          A.updatedAt ? /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
            "Record updated ",
            /* @__PURE__ */ c.jsx(Nt, { at: A.updatedAt }),
            "."
          ] }) : null,
          A.createdAt ? /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
            "Created ",
            /* @__PURE__ */ c.jsx(Nt, { at: A.createdAt }),
            "."
          ] }) : null,
          A.statusObservedAt ? /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
            "Status observed ",
            /* @__PURE__ */ c.jsx(Nt, { at: A.statusObservedAt }),
            "."
          ] }) : null,
          /* @__PURE__ */ c.jsxs("details", { className: "time-details", children: [
            /* @__PURE__ */ c.jsx("summary", { children: "Exact source times (UTC)" }),
            /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
              "Captured: ",
              r.sourceObservedAt ? /* @__PURE__ */ c.jsx(Sl, { at: r.sourceObservedAt }) : "unknown"
            ] }),
            /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
              "Updated: ",
              A.updatedAt ? /* @__PURE__ */ c.jsx(Sl, { at: A.updatedAt }) : "unknown"
            ] }),
            /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
              "Created: ",
              A.createdAt ? /* @__PURE__ */ c.jsx(Sl, { at: A.createdAt }) : "unknown"
            ] }),
            /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
              "Status observed: ",
              A.statusObservedAt ? /* @__PURE__ */ c.jsx(Sl, { at: A.statusObservedAt }) : "unknown"
            ] })
          ] }),
          /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
            "Native record: ",
            /* @__PURE__ */ c.jsx(qo, { command: `frog --json task info ${A.id}`, label: `Frog native record command for ${A.id}`, inline: !0 })
          ] })
        ] }, A.id))
      ] }, O);
    }) }) : /* @__PURE__ */ c.jsx(Sm, { tone: "empty", className: "empty-state", children: r.items.length ? "No recorded tasks match these filters." : "This snapshot records no tasks." })
  ] });
}
const Om = /* @__PURE__ */ new Set(["idea", "blocked", "in_progress", "done"]), _l = (r, b = 200) => typeof r == "string" && r.length <= b, xv = (r) => Array.isArray(r) && r.length <= 100 && r.every((b) => _l(b));
function zv(r, b, S = Math.floor(Date.now() / 1e3)) {
  if (!r || r.source !== "rebekah-gateway" || r.read_only !== !0 || typeof r.stale != "boolean" || !["ready", "disabled", "unavailable"].includes(r.status) || !Array.isArray(r.items) || !Array.isArray(r.lanes)) return !1;
  if (r.status !== "ready") return r.stale && r.items.length === 0 && r.lanes.length === 0 && r.source_observed_at === null && r.revision === null;
  const s = b(r.source_observed_at);
  if (s === null || s > S + 300 || !Number.isSafeInteger(r.revision) || r.revision < 0 || r.lanes.length !== 4 || new Set(r.lanes.map((N) => N == null ? void 0 : N.id)).size !== 4 || r.lanes.some((N) => !Om.has(N == null ? void 0 : N.id) || !_l(N == null ? void 0 : N.title, 100)) || r.items.length > 1e3) return !1;
  const w = /* @__PURE__ */ new Set();
  for (const N of r.items) {
    if (!N || !_l(N.id) || !N.id || w.has(N.id) || !_l(N.title, 500) || !_l(N.status) || !_l(N.priority) || !Om.has(N.lane) || typeof N.ready != "boolean") return !1;
    w.add(N.id);
    for (const U of ["repository", "assignee"]) if (N[U] !== null && !_l(N[U])) return !1;
    for (const U of ["unmet_dependencies", "dependencies", "blocks", "tags"]) if (!xv(N[U])) return !1;
    for (const U of ["created_at", "updated_at", "status_observed_at"]) if (N[U] !== null && b(N[U]) === null) return !1;
  }
  return !0;
}
function Sv(r) {
  const b = Date.now() - Date.parse(r.source_observed_at);
  return {
    status: r.status,
    readOnly: !0,
    sourceObservedAt: r.source_observed_at,
    revision: r.revision,
    stale: r.stale || r.status !== "ready" || b > 3e4 || b < -5e3,
    lanes: r.lanes.map(({ id: S, title: s }) => ({ id: S, title: s })),
    items: r.items.map((S) => ({
      id: S.id,
      title: S.title,
      priority: S.priority,
      status: S.status,
      lane: S.lane,
      repository: S.repository,
      assignee: S.assignee,
      ready: S.ready,
      unmetDependencies: [...S.unmet_dependencies],
      dependencies: [...S.dependencies],
      blocks: [...S.blocks],
      tags: [...S.tags],
      createdAt: S.created_at,
      updatedAt: S.updated_at,
      statusObservedAt: S.status_observed_at
    }))
  };
}
const _v = (r) => {
  if (typeof r != "string") return null;
  const b = Date.parse(r);
  return Number.isFinite(b) ? Math.floor(b / 1e3) : null;
}, Mm = (r) => r.replace(/:root\b/g, ":host"), wm = {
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
function Uv(r, b) {
  const S = r.shadowRoot ?? r.attachShadow({ mode: "open" });
  S.replaceChildren();
  const s = document.createElement("style");
  s.textContent = Mm(Ym) + `
` + Mm(Gm) + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif}`;
  const w = document.createElement("div");
  w.className = "frog-board-standalone", S.append(s, w);
  const N = Bm.createRoot(w);
  let U = 0, B, K = null;
  const _ = () => N.render(
    /* @__PURE__ */ c.jsx(se.StrictMode, { children: K ? /* @__PURE__ */ c.jsx(bv, { data: K, inspection: "inline", deepLink: !1 }) : /* @__PURE__ */ c.jsx("p", { className: "status", children: "Loading Frog tasks…" }) })
  );
  async function M() {
    var Ye, be;
    const X = ++U;
    let Ee;
    try {
      const le = await b.load();
      if (X !== U) return;
      zv(le, _v) ? Ee = { schema: "rebekah.frog-kanban.v1", observedAt: (/* @__PURE__ */ new Date()).toISOString(), ...Sv(le) } : ((Ye = b.onError) == null || Ye.call(b, "The Frog source returned a payload this board does not accept."), Ee = wm);
    } catch (le) {
      if (X !== U) return;
      (be = b.onError) == null || be.call(b, le instanceof Error ? le.message : "Frog tasks could not be loaded."), Ee = wm;
    }
    K = Ee, _();
  }
  _(), M();
  const x = b.intervalMs ?? 8e3;
  return x > 0 && (B = setInterval(() => void M(), x)), {
    refresh: M,
    unmount() {
      U += 1, B && clearInterval(B), N.unmount(), S.replaceChildren();
    }
  };
}
const Tv = /* @__PURE__ */ new Set(["ready", "not-configured", "unavailable", "contract-mismatch"]), ae = (r, b) => typeof r == "string" && r.length <= b, Wa = (r, b) => Array.isArray(r) && r.length <= b, Ia = (r) => Number.isSafeInteger(r) && r >= 0, Cm = (r, b) => r === null || b(r) !== null, Ev = (r, b) => {
  if (r === null) return !0;
  const S = b(r);
  return S !== null && S <= Math.floor(Date.now() / 1e3);
};
function Km(r) {
  if (typeof r != "string" || r.length > 2e3) return null;
  try {
    const b = new URL(r);
    return b.protocol === "https:" && !b.username && !b.password ? b.href : null;
  } catch {
    return null;
  }
}
const jv = (r, b) => {
  if (r == null) return !0;
  if (typeof r != "object" || typeof r.available != "boolean") return !1;
  if (!r.available) return typeof r.reason == "string" && r.reason.length <= 200 && Wa(r.change_sets, 20) && r.change_sets.length === 0;
  if (r.reason !== "" || !Wa(r.change_sets, 20)) return !1;
  const S = /* @__PURE__ */ new Set();
  return r.change_sets.every((s) => !s || !ae(s.id, 120) || !/^[A-Za-z0-9][A-Za-z0-9._-]{0,119}$/.test(s.id) || S.has(s.id) ? !1 : (S.add(s.id), ae(s.goal, 400) && ae(s.state, 40) && ae(s.readiness, 40) && ae(s.branch, 200) && ae(s.head, 64) && Ev(s.observed_at, b) && Ia(s.evidence_current) && Ia(s.evidence_failed) && Ia(s.evidence_obsolete) && Ia(s.dirty_paths) && Ia(s.scope_collisions)));
}, Nv = (r) => r == null ? null : {
  available: r.available,
  reason: r.reason,
  changeSets: r.change_sets.map((b) => ({
    id: b.id,
    goal: b.goal,
    state: b.state,
    readiness: b.readiness,
    branch: b.branch,
    head: b.head,
    observedAt: b.observed_at ?? null,
    evidenceCurrent: b.evidence_current,
    evidenceFailed: b.evidence_failed,
    evidenceObsolete: b.evidence_obsolete,
    dirtyPaths: b.dirty_paths,
    scopeCollisions: b.scope_collisions
  }))
};
function Av(r, b) {
  if (!Tv.has(r == null ? void 0 : r.status) || !Wa(r.items, 10) || !Ia(r.collection_error_count) || r.source !== "rebekah-gateway" || typeof r.stale != "boolean") return !1;
  if (r.generation != null) {
    const _ = r.generation;
    if (!["none", "ollama-local", "opencode-hosted"].includes(_.provider) || !["online", "offline"].includes(_.network) || !["ready", "fallback"].includes(_.status) || !ae(_.model, 200) || !ae(_.model_digest, 100) || !ae(_.summary, 4e3) || !ae(_.reason, 400)) return !1;
  }
  if (r.status === "contract-mismatch")
    return ae(r.generator_contract, 120) && Wa(r.supported_contracts, 16) && r.supported_contracts.every((_) => ae(_, 120));
  if (r.status !== "ready") return r.items.length === 0 && r.source_observed_at === null;
  const S = r.generator;
  if (S != null && (typeof S != "object" || S.revision !== null && !/^[0-9a-f]{40}$/.test(S.revision) || S.dirty !== null && typeof S.dirty != "boolean") || r.generator_contract !== null && r.generator_contract !== void 0 && !ae(r.generator_contract, 120)) return !1;
  const s = b(r.source_observed_at), w = b(r.generated_at), N = b(r.window_start), U = b(r.window_end), B = b(r.observed_at);
  if ([s, w, N, U, B].some((_) => _ === null) || !(N < U && U <= s && s <= w && w <= B + 300) || !ae(r.generation_id, 120) || !ae(r.ranking, 400)) return !1;
  const K = /* @__PURE__ */ new Set();
  return r.items.every((_) => !_ || !ae(_.id, 100) || !/^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/.test(_.id) || K.has(_.id) || (K.add(_.id), !ae(_.title, 100) || !ae(_.head, 64) || !Ia(_.commit_count) || !Ia(_.local_path_count) || !Cm(_.last_commit_at, b)) || !ae(_.recent_work, 400) || !ae(_.next_move, 400) || !ae(_.note, 3e3) || typeof _.tasks_truncated != "boolean" || !jv(_.governed, b) || !Wa(_.tasks, 40) || !Wa(_.concepts, 8) ? !1 : _.tasks.every((M) => M && ae(M.id, 120) && ae(M.title, 300) && ae(M.status, 40) && ae(M.priority, 20) && ae(M.owner, 120) && Cm(M.updated_at, b) && ae(M.why, 12e3) && ae(M.scope, 12e3) && typeof M.scope_truncated == "boolean" && ae(M.scheduler_note, 2e3) && Wa(M.steps, 10) && M.steps.every((x) => ae(x, 2e3)) && Wa(M.dependencies, 40) && M.dependencies.every((x) => x && ae(x.id, 120) && ae(x.relation, 40) && ae(x.status, 40))) && _.concepts.every((M) => M && ae(M.id, 80) && ae(M.title, 200) && ae(M.brief, 1e3) && ae(M.description, 6e3) && (M.source_url === null || Km(M.source_url) !== null)));
}
function Ov(r) {
  var S, s;
  const b = {
    generatorContract: r.generator_contract ?? null,
    supportedContracts: Array.isArray(r.supported_contracts) ? r.supported_contracts : [],
    generatorRevision: ((S = r.generator) == null ? void 0 : S.revision) ?? null,
    generatorDirty: ((s = r.generator) == null ? void 0 : s.dirty) ?? null
  };
  return r.status !== "ready" ? {
    status: r.status,
    sourceObservedAt: null,
    generatedAt: null,
    generationId: null,
    windowStart: null,
    windowEnd: null,
    ranking: null,
    collectionErrorCount: r.collection_error_count,
    items: [],
    generation: null,
    ...b
  } : {
    status: r.status,
    sourceObservedAt: r.source_observed_at ?? null,
    generatedAt: r.generated_at ?? null,
    generationId: r.generation_id ?? null,
    windowStart: r.window_start ?? null,
    windowEnd: r.window_end ?? null,
    ranking: r.ranking ?? null,
    collectionErrorCount: r.collection_error_count,
    ...b,
    generation: r.generation == null ? null : {
      provider: r.generation.provider,
      model: r.generation.model,
      modelDigest: r.generation.model_digest,
      network: r.generation.network,
      status: r.generation.status,
      summary: r.generation.summary,
      reason: r.generation.reason
    },
    items: r.items.map((w) => ({
      id: w.id,
      title: w.title,
      commitCount: w.commit_count,
      localPathCount: w.local_path_count,
      head: w.head,
      lastCommitAt: w.last_commit_at,
      recentWork: w.recent_work,
      nextMove: w.next_move,
      note: w.note,
      tasksTruncated: w.tasks_truncated,
      governed: Nv(w.governed),
      tasks: w.tasks.map((N) => ({
        id: N.id,
        title: N.title,
        status: N.status,
        priority: N.priority,
        owner: N.owner,
        updatedAt: N.updated_at,
        why: N.why,
        scope: N.scope,
        scopeTruncated: N.scope_truncated,
        steps: N.steps,
        dependencies: N.dependencies.map((U) => ({ id: U.id, relation: U.relation, status: U.status })),
        schedulerNote: N.scheduler_note
      })),
      concepts: w.concepts.map((N) => ({ id: N.id, title: N.title, brief: N.brief, description: N.description, sourceUrl: Km(N.source_url) }))
    }))
  };
}
const Bo = "rebekah.daily-agenda.v1", Dm = 384 * 1024, Um = (r) => {
  if (typeof r != "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,9})?(?:Z|[+-]\d{2}:\d{2})$/.test(r)) return null;
  const b = Date.parse(r);
  return Number.isFinite(b) ? Math.floor(b / 1e3) : null;
}, Rm = (r, b) => typeof r == "string" && r.length <= b;
function Mv() {
  return {
    schema: Bo,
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
function wv(r) {
  try {
    if (!r || r.schema !== Bo || !Array.isArray(r.items) || r.items.length > 10 || typeof r.observed_at != "string" || Um(r.observed_at) === null) return null;
    const b = JSON.stringify(r);
    if (typeof b != "string" || b.length > Dm || new TextEncoder().encode(b).length > Dm) return null;
    const S = JSON.parse(b);
    return !Av(S, Um) || S.status !== "ready" && (S.items.length !== 0 || S.source_observed_at !== null) || S.generator_contract != null && !Rm(S.generator_contract, 120) || S.supported_contracts != null && (!Array.isArray(S.supported_contracts) || S.supported_contracts.length > 16 || !S.supported_contracts.every((s) => Rm(s, 120))) || S.generator != null && (typeof S.generator != "object" || S.generator.revision !== null && !/^[0-9a-f]{40}$/.test(S.generator.revision) || S.generator.dirty !== null && typeof S.generator.dirty != "boolean") ? null : { schema: Bo, observedAt: S.observed_at, stale: S.stale, ...Ov(S) };
  } catch {
    return null;
  }
}
function Hm(r) {
  return typeof r == "string" && /^[A-Za-z0-9][A-Za-z0-9._:-]{0,119}$/.test(r) ? "frog --json task info " + r : null;
}
function Cv(r) {
  return r === "p0" || r === "p1" || r === "p2" || r === "p3" ? `agenda-priority ${r}` : "muted";
}
function Dv({ data: r }) {
  var K;
  const [b, S] = se.useState(""), [s, w] = se.useState(Date.now()), N = se.useId();
  se.useEffect(() => {
    const _ = setInterval(() => w(Date.now()), 6e4);
    return () => clearInterval(_);
  }, []);
  const U = r.stale || r.sourceObservedAt !== null && s - Date.parse(r.sourceObservedAt) > 24 * 3600 * 1e3, B = r.items.find((_) => _.id === b);
  return r.status !== "ready" ? r.status === "contract-mismatch" ? /* @__PURE__ */ c.jsxs("div", { className: "empty-state", role: "status", children: [
    /* @__PURE__ */ c.jsx("h4", { children: "Daily Agenda needs a newer gateway" }),
    /* @__PURE__ */ c.jsx("p", { children: "The generated edition is intact but this reader does not understand it, so nothing is shown rather than something wrong." }),
    /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
      "Edition contract: ",
      /* @__PURE__ */ c.jsx("code", { children: r.generatorContract }),
      ". This gateway supports: ",
      r.supportedContracts.length ? r.supportedContracts.join(", ") : "none recorded",
      ". Update the instance image; the report on disk needs no change."
    ] })
  ] }) : /* @__PURE__ */ c.jsxs("div", { className: "empty-state", role: "status", children: [
    /* @__PURE__ */ c.jsxs("h4", { children: [
      "Daily Agenda ",
      r.status === "not-configured" ? "is not configured" : "is unavailable"
    ] }),
    /* @__PURE__ */ c.jsx("p", { children: r.status === "not-configured" ? "Ask the instance operator to mount the generated agenda directory read-only and set REBEKAH_DAILY_AGENDA_DIR." : "The latest edition could not be read or verified. Ask the operator to finish generation, then reload." })
  ] }) : /* @__PURE__ */ c.jsxs("div", { className: "daily-agenda", children: [
    /* @__PURE__ */ c.jsx("p", { className: "muted", children: "A Git-week overview and Frog roadmap. Activity is not priority; suggestions do not assign or complete native tasks." }),
    /* @__PURE__ */ c.jsxs("p", { className: U ? "stale-notice" : "hint", role: "status", children: [
      U ? "Older than a daily checkpoint or marked stale. Recheck owners and source state before acting. " : "",
      "Git/Frog observed ",
      r.sourceObservedAt ? /* @__PURE__ */ c.jsx(Nt, { at: r.sourceObservedAt }) : "at an unknown time",
      ". ",
      r.generatedAt ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        "Rendered ",
        /* @__PURE__ */ c.jsx(Nt, { at: r.generatedAt }),
        "."
      ] }) : null
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
      r.ranking,
      ". ",
      r.windowStart && r.windowEnd ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        "Window: ",
        /* @__PURE__ */ c.jsx(Nt, { at: r.windowStart }),
        " — ",
        /* @__PURE__ */ c.jsx(Nt, { at: r.windowEnd }),
        "."
      ] }) : null,
      " Local counts are current changed/untracked paths, not dated work."
    ] }),
    r.generatorRevision ? /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
      "Generated by ",
      /* @__PURE__ */ c.jsx("code", { children: r.generatorRevision.slice(0, 12) }),
      r.generatorDirty ? " (uncommitted changes present)" : "",
      " under contract ",
      /* @__PURE__ */ c.jsx("code", { children: r.generatorContract ?? "unrecorded" }),
      "."
    ] }) : null,
    r.collectionErrorCount > 0 ? /* @__PURE__ */ c.jsxs("p", { className: "stale-notice", role: "status", children: [
      "Incomplete collection: ",
      r.collectionErrorCount,
      " source failures in this edition."
    ] }) : null,
    /* @__PURE__ */ c.jsxs("details", { className: "agenda-report", children: [
      /* @__PURE__ */ c.jsxs("summary", { children: [
        "Daily agent report · LLM: ",
        ((K = r.generation) == null ? void 0 : K.model) ?? "not recorded (legacy edition)"
      ] }),
      r.generation ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
          "Provider: ",
          r.generation.provider,
          " · Internet at generation: ",
          r.generation.network,
          " · ",
          r.generation.reason
        ] }),
        r.generation.modelDigest ? /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
          "Model digest: ",
          /* @__PURE__ */ c.jsx("code", { children: r.generation.modelDigest })
        ] }) : null,
        /* @__PURE__ */ c.jsx("p", { className: "agenda-scope", children: r.generation.summary || "No LLM summary available; the evidence report is still available below." }),
        /* @__PURE__ */ c.jsx("p", { className: "hint", children: r.generation.status === "ready" ? "Model-generated editorial; check against the native records below." : "No model produced this narrative; the evidence report stands on its own." })
      ] }) : /* @__PURE__ */ c.jsx("p", { children: "No model provenance was recorded for this edition." })
    ] }),
    /* @__PURE__ */ c.jsx("ol", { className: "agenda-overview", "aria-label": "Active project agenda", children: r.items.map((_, M) => /* @__PURE__ */ c.jsxs("li", { children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("span", { className: "mono", children: String(M + 1).padStart(2, "0") }),
        " ",
        /* @__PURE__ */ c.jsx("strong", { children: _.title }),
        /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
          _.commitCount,
          " commits · ",
          _.localPathCount,
          " local paths",
          _.governed && _.governed.changeSets.length ? ` · ${_.governed.changeSets.length} change set${_.governed.changeSets.length === 1 ? "" : "s"}` : ""
        ] })
      ] }),
      /* @__PURE__ */ c.jsx("p", { children: _.recentWork }),
      /* @__PURE__ */ c.jsx("button", { type: "button", "aria-pressed": _.id === b, "aria-controls": `${N}-roadmap`, onClick: () => S(_.id), children: _.nextMove })
    ] }, _.id)) }),
    /* @__PURE__ */ c.jsx("div", { id: `${N}-roadmap`, className: "agenda-roadmap", "aria-label": "Selected project roadmap", children: B ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsxs("h4", { children: [
        B.title,
        " · roadmap"
      ] }),
      /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
        "HEAD ",
        /* @__PURE__ */ c.jsx("code", { children: B.head || "unavailable" }),
        ". Check current native scope, ownership and evidence before continuing."
      ] }),
      B.governed ? /* @__PURE__ */ c.jsxs("details", { className: "agenda-governed", children: [
        /* @__PURE__ */ c.jsxs("summary", { children: [
          "Governed work · WeftMark change sets (",
          B.governed.changeSets.length,
          ")"
        ] }),
        /* @__PURE__ */ c.jsx("p", { className: "hint", children: "WeftMark is the authority for change sets, claims, reviews and evidence. This is recorded work, not a plan." }),
        B.governed.available ? B.governed.changeSets.length ? /* @__PURE__ */ c.jsx("ul", { className: "agenda-changesets", children: B.governed.changeSets.map((_) => /* @__PURE__ */ c.jsxs("li", { children: [
          /* @__PURE__ */ c.jsx("code", { children: _.id }),
          " · ",
          _.state,
          " · ",
          _.readiness,
          " · evidence ",
          _.evidenceCurrent,
          " current",
          _.evidenceFailed ? `, ${_.evidenceFailed} failed` : "",
          /* @__PURE__ */ c.jsx("br", {}),
          /* @__PURE__ */ c.jsx("span", { className: "muted", children: _.goal }),
          _.dirtyPaths ? /* @__PURE__ */ c.jsxs("p", { className: "stale-notice", children: [
            _.dirtyPaths,
            " uncommitted path(s); evidence binds to the observed head, not the worktree."
          ] }) : null,
          _.readiness !== "ready" && _.readiness !== "approved" ? /* @__PURE__ */ c.jsx("p", { className: "stale-notice", children: "Not reviewed. A recorded receipt is not a review decision." }) : null
        ] }, _.id)) }) : /* @__PURE__ */ c.jsx("p", { className: "hint", children: "A ledger exists and records no change set." }) : /* @__PURE__ */ c.jsx("p", { className: "hint", children: B.governed.reason })
      ] }) : null,
      /* @__PURE__ */ c.jsxs("div", { className: "agenda-reading", children: [
        /* @__PURE__ */ c.jsxs("div", { children: [
          B.note ? /* @__PURE__ */ c.jsx("p", { children: B.note }) : null,
          B.tasks.map((_) => /* @__PURE__ */ c.jsxs("details", { className: "agenda-task", children: [
            /* @__PURE__ */ c.jsxs("summary", { children: [
              _.title,
              " ",
              /* @__PURE__ */ c.jsx("span", { className: Cv(_.priority), children: _.priority }),
              " ",
              /* @__PURE__ */ c.jsxs("span", { className: "muted", children: [
                "· ",
                _.status
              ] })
            ] }),
            /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
              /* @__PURE__ */ c.jsx("code", { children: _.id }),
              " · ",
              _.owner ? `assigned to ${_.owner}` : "unassigned",
              _.updatedAt ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                " · record updated ",
                /* @__PURE__ */ c.jsx(Nt, { at: _.updatedAt })
              ] }) : null
            ] }),
            /* @__PURE__ */ c.jsxs("p", { children: [
              /* @__PURE__ */ c.jsx("strong", { children: "Why." }),
              " ",
              _.why || "No rationale recorded."
            ] }),
            /* @__PURE__ */ c.jsx("h5", { children: "Full recorded scope" }),
            /* @__PURE__ */ c.jsx("p", { className: "agenda-scope", children: _.scope || "No scope recorded." }),
            _.scopeTruncated ? /* @__PURE__ */ c.jsx("p", { className: "stale-notice", children: "Scope exceeds this view’s limit; inspect the full Frog record." }) : null,
            /* @__PURE__ */ c.jsx("p", { className: "hint", children: _.schedulerNote }),
            _.steps.length ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
              /* @__PURE__ */ c.jsx("h5", { children: "Suggested execution slices · editorial" }),
              /* @__PURE__ */ c.jsx("ol", { children: _.steps.map((M, x) => /* @__PURE__ */ c.jsx("li", { children: M }, x)) })
            ] }) : null,
            _.dependencies.length ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
              /* @__PURE__ */ c.jsx("h5", { children: "Recorded dependency edges" }),
              /* @__PURE__ */ c.jsx("ul", { children: _.dependencies.map((M, x) => /* @__PURE__ */ c.jsxs("li", { children: [
                M.relation,
                ": ",
                /* @__PURE__ */ c.jsx("code", { children: M.id }),
                " · ",
                M.status
              ] }, x)) })
            ] }) : null,
            /* @__PURE__ */ c.jsxs("p", { className: "hint", children: [
              "Native record: ",
              Hm(_.id) ? /* @__PURE__ */ c.jsx(qo, { command: Hm(_.id), label: `Frog native record command for ${_.id}`, inline: !0 }) : /* @__PURE__ */ c.jsx("span", { children: "Inspect this task ID in Frog directly." })
            ] })
          ] }, _.id)),
          B.tasksTruncated ? /* @__PURE__ */ c.jsx("p", { className: "stale-notice", children: "More than 40 related records: inspect Frog for the remaining tasks." }) : null
        ] }),
        /* @__PURE__ */ c.jsxs("aside", { "aria-label": "Concept reminders", children: [
          /* @__PURE__ */ c.jsx("h5", { children: "In the margin" }),
          B.concepts.map((_) => /* @__PURE__ */ c.jsxs("details", { className: "agenda-concept", children: [
            /* @__PURE__ */ c.jsxs("summary", { "aria-describedby": `${N}-${B.id}-${_.id}`, children: [
              _.title,
              /* @__PURE__ */ c.jsx("span", { className: "agenda-tooltip", role: "tooltip", id: `${N}-${B.id}-${_.id}`, children: _.brief })
            ] }),
            /* @__PURE__ */ c.jsx("p", { children: _.description }),
            _.sourceUrl ? /* @__PURE__ */ c.jsx("a", { href: _.sourceUrl, rel: "noreferrer", children: "Concept source ↗" }) : null
          ] }, _.id))
        ] })
      ] })
    ] }) : /* @__PURE__ */ c.jsx("p", { className: "empty-state", children: "Choose a next move above to unfold its roadmap and concept reminders." }) })
  ] });
}
const ki = /* @__PURE__ */ new WeakMap();
function Rv(r, b = {}) {
  var _;
  (_ = ki.get(r)) == null || _.unmount();
  const S = r.shadowRoot ?? r.attachShadow({ mode: "open" }), s = document.createElement("style");
  s.textContent = (Ym + `
` + Gm).replace(/:root\b/g, ":host") + `
:host{display:block;color:var(--ink);background:var(--bg);font-family:system-ui,sans-serif;overflow-wrap:anywhere}`;
  const w = document.createElement("div");
  S.replaceChildren(s, w);
  const N = Bm.createRoot(w);
  let U = !0, B = "UTC";
  if (b.timeZone)
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: b.timeZone }), B = b.timeZone;
    } catch {
    }
  N.render(/* @__PURE__ */ c.jsx("p", { role: "status", children: "Loading Daily Agenda…" }));
  const K = {
    update(M) {
      if (!U) return !1;
      const x = wv(M);
      return N.render(/* @__PURE__ */ c.jsx(Zm.Provider, { value: B, children: /* @__PURE__ */ c.jsx(Dv, { data: x ?? Mv() }) })), x !== null;
    },
    unmount() {
      U && (U = !1, N.unmount(), S.replaceChildren(), ki.get(r) === K && ki.delete(r));
    }
  };
  return ki.set(r, K), K;
}
const Hv = "ragbaz-operator-views.v1";
export {
  Hv as VERSION,
  Rv as mountDailyAgenda,
  Uv as mountFrogBoard
};
