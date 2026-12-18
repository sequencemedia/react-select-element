"use strict";

require("core-js/modules/es.array.from.js");
require("core-js/modules/es.array.slice.js");
require("core-js/modules/es.function.name.js");
require("core-js/modules/es.object.assign.js");
require("core-js/modules/es.object.get-own-property-descriptor.js");
require("core-js/modules/es.regexp.exec.js");
require("core-js/modules/es.regexp.to-string.js");
require("core-js/modules/es.weak-map.js");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = SelectElement;
require("core-js/modules/es.symbol.js");
require("core-js/modules/es.symbol.description.js");
require("core-js/modules/es.symbol.iterator.js");
require("core-js/modules/es.array.iterator.js");
require("core-js/modules/es.object.to-string.js");
require("core-js/modules/es.string.iterator.js");
require("core-js/modules/web.dom-collections.iterator.js");
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _nanoid = require("nanoid");
var _common = require("#common");
var _Disabled = _interopRequireDefault(require("./Disabled"));
var _ReadOnly = _interopRequireDefault(require("./ReadOnly"));
var _Select = _interopRequireDefault(require("./Select"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function SelectElement(props) {
  var _useState = (0, _react.useState)(function () {
      var id = props.id;
      return id !== null && id !== void 0 ? id : (0, _nanoid.nanoid)();
    }),
    _useState2 = _slicedToArray(_useState, 1),
    id = _useState2[0];
  var _useState3 = (0, _react.useState)(function () {
      return (0, _common.getSelectIndex)(props);
    }),
    _useState4 = _slicedToArray(_useState3, 2),
    selectIndex = _useState4[0],
    setSelectIndex = _useState4[1];
  var _useState5 = (0, _react.useState)(0),
    _useState6 = _slicedToArray(_useState5, 2),
    activeIndex = _useState6[0],
    setActiveIndex = _useState6[1];
  var selectOptionRef = (0, _react.useRef)();
  var optionsRef = (0, _react.useRef)();
  var activeOptionRef = (0, _react.useRef)();
  var handleSelectIndexChange = (0, _react.useCallback)(function onSelectIndexChange(index) {
    /*
     * Is the index different to the index stored in state?
     */
    if (index !== selectIndex) {
      var onChange = props.onChange;

      /*
       *  Always invoke 'onChange' if it is available
       */
      if (onChange instanceof Function) onChange(index);

      /*
       *  Update the state
       */
      setSelectIndex(index);
    }
  }, [
  // eslint-disable-line @eslint-react/exhaustive-deps -- Props
  selectIndex]);
  var handleActiveIndexChange = (0, _react.useCallback)(function onActiveIndexChange(index) {
    if (index !== activeIndex) setActiveIndex(index);
  }, [activeIndex]);
  var _props$disabled = props.disabled,
    disabled = _props$disabled === void 0 ? false : _props$disabled;
  if (disabled) {
    return /*#__PURE__*/_react.default.createElement(_Disabled.default, _extends({
      id: id,
      selectIndex: selectIndex,
      activeIndex: activeIndex,
      selectOptionRef: selectOptionRef,
      optionsRef: optionsRef,
      activeOptionRef: activeOptionRef
    }, props));
  }
  var _props$readOnly = props.readOnly,
    readOnly = _props$readOnly === void 0 ? false : _props$readOnly;
  if (readOnly) {
    return /*#__PURE__*/_react.default.createElement(_ReadOnly.default, _extends({
      id: id,
      selectIndex: selectIndex,
      activeIndex: activeIndex,
      selectOptionRef: selectOptionRef,
      optionsRef: optionsRef,
      activeOptionRef: activeOptionRef
    }, props));
  }
  return /*#__PURE__*/_react.default.createElement(_Select.default, _extends({
    id: id,
    selectIndex: selectIndex,
    handleSelectIndexChange: handleSelectIndexChange,
    activeIndex: activeIndex,
    handleActiveIndexChange: handleActiveIndexChange,
    selectOptionRef: selectOptionRef,
    optionsRef: optionsRef,
    activeOptionRef: activeOptionRef
  }, props));
}
SelectElement.propTypes = {
  id: _propTypes.default.string,
  defaultIndex: _propTypes.default.oneOfType([_propTypes.default.number, _propTypes.default.string]),
  index: _propTypes.default.oneOfType([_propTypes.default.number, _propTypes.default.string]),
  tabIndex: _propTypes.default.number,
  accessKey: _propTypes.default.string,
  options: _propTypes.default.arrayOf(_propTypes.default.shape({
    text: _propTypes.default.oneOfType([_propTypes.default.number, _propTypes.default.string, _propTypes.default.bool])
  })),
  onChange: _propTypes.default.func,
  disabled: _propTypes.default.bool,
  readOnly: _propTypes.default.bool,
  children: _propTypes.default.node
};