/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/Admin/Blocks/src/AddOnsTabContent/AddOnInfoModal.js"
/*!*****************************************************************!*\
  !*** ./src/Admin/Blocks/src/AddOnsTabContent/AddOnInfoModal.js ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddOnInfoModal)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _AddOnListItemPrimaryActionButton__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AddOnListItemPrimaryActionButton */ "./src/Admin/Blocks/src/AddOnsTabContent/AddOnListItemPrimaryActionButton.js");
/* harmony import */ var _AddOnRequirements__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./AddOnRequirements */ "./src/Admin/Blocks/src/AddOnsTabContent/AddOnRequirements.js");




function AddOnInfoModal(_ref) {
  var addOn = _ref.addOn,
    onClose = _ref.onClose,
    handleInstall = _ref.handleInstall,
    installing = _ref.installing,
    handleActivate = _ref.handleActivate,
    activating = _ref.activating,
    handleDeactivate = _ref.handleDeactivate,
    deactivating = _ref.deactivating,
    canInstall = _ref.canInstall,
    canActivate = _ref.canActivate;
  if (!addOn) {
    return;
  }
  var ModalTitle = function ModalTitle() {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "1rem"
      }
    }, /*#__PURE__*/React.createElement("h2", {
      style: {
        marginRight: "1rem"
      }
    }, addOn.title), /*#__PURE__*/React.createElement(_AddOnListItemPrimaryActionButton__WEBPACK_IMPORTED_MODULE_2__["default"], {
      installing: installing,
      handleInstall: handleInstall,
      activating: activating,
      handleActivate: handleActivate,
      deactivating: deactivating,
      handleDeactivate: handleDeactivate,
      addOn: addOn,
      canInstall: canInstall,
      canActivate: canActivate
    }));
  };
  return /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Modal, {
    title: ModalTitle(),
    onRequestClose: onClose,
    style: {
      minHeight: "90vh"
    }
  }, /*#__PURE__*/React.createElement(_AddOnRequirements__WEBPACK_IMPORTED_MODULE_3__["default"], {
    addOn: addOn
  }), /*#__PURE__*/React.createElement("div", {
    dangerouslySetInnerHTML: {
      __html: addOn.content
    }
  }), /*#__PURE__*/React.createElement(_AddOnListItemPrimaryActionButton__WEBPACK_IMPORTED_MODULE_2__["default"], {
    installing: installing,
    handleInstall: handleInstall,
    activating: activating,
    handleActivate: handleActivate,
    deactivating: deactivating,
    handleDeactivate: handleDeactivate,
    addOn: addOn,
    canInstall: canInstall,
    canActivate: canActivate
  }), /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
    variant: "secondary",
    onClick: function onClick() {
      return onClose();
    },
    style: {
      marginLeft: "10px"
    }
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Back to all Add-Ons", "matador-jobs")));
}
;

/***/ },

/***/ "./src/Admin/Blocks/src/AddOnsTabContent/AddOnListItemActionButtons.js"
/*!*****************************************************************************!*\
  !*** ./src/Admin/Blocks/src/AddOnsTabContent/AddOnListItemActionButtons.js ***!
  \*****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddOnListItemActionButtons)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _AddOnListItemPrimaryActionButton__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./AddOnListItemPrimaryActionButton */ "./src/Admin/Blocks/src/AddOnsTabContent/AddOnListItemPrimaryActionButton.js");




function AddOnListItemActionButtons(_ref) {
  var installing = _ref.installing,
    handleInstall = _ref.handleInstall,
    activating = _ref.activating,
    handleActivate = _ref.handleActivate,
    deactivating = _ref.deactivating,
    handleDeactivate = _ref.handleDeactivate,
    addOn = _ref.addOn,
    openInfoModal = _ref.openInfoModal,
    canInstall = _ref.canInstall,
    canActivate = _ref.canActivate;
  if (!addOn) {
    return;
  }
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(_AddOnListItemPrimaryActionButton__WEBPACK_IMPORTED_MODULE_3__["default"], {
    installing: installing,
    handleInstall: handleInstall,
    activating: activating,
    handleActivate: handleActivate,
    deactivating: deactivating,
    handleDeactivate: handleDeactivate,
    addOn: addOn,
    canInstall: canInstall,
    canActivate: canActivate
  }), /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
    variant: "secondary",
    onClick: function onClick() {
      return openInfoModal(addOn.id);
    },
    style: {
      textWrap: "wrap"
    }
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("More Info", "matador-jobs")));
}

/***/ },

/***/ "./src/Admin/Blocks/src/AddOnsTabContent/AddOnListItemPrimaryActionButton.js"
/*!***********************************************************************************!*\
  !*** ./src/Admin/Blocks/src/AddOnsTabContent/AddOnListItemPrimaryActionButton.js ***!
  \***********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddOnListItemPrimaryActionButton)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_2__);
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }



function AddOnListItemPrimaryActionButton(_ref) {
  var installing = _ref.installing,
    handleInstall = _ref.handleInstall,
    activating = _ref.activating,
    handleActivate = _ref.handleActivate,
    deactivating = _ref.deactivating,
    handleDeactivate = _ref.handleDeactivate,
    addOn = _ref.addOn,
    canInstall = _ref.canInstall,
    canActivate = _ref.canActivate;
  if (!addOn) {
    return;
  }
  var _useState = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useState)(false),
    _useState2 = _slicedToArray(_useState, 2),
    isBusy = _useState2[0],
    setIsBusy = _useState2[1];
  var _useState3 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useState)(null),
    _useState4 = _slicedToArray(_useState3, 2),
    onClick = _useState4[0],
    setOnClick = _useState4[1];
  var _useState5 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useState)(false),
    _useState6 = _slicedToArray(_useState5, 2),
    disabled = _useState6[0],
    setDisabled = _useState6[1];
  var _useState7 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useState)(""),
    _useState8 = _slicedToArray(_useState7, 2),
    text = _useState8[0],
    setText = _useState8[1];
  var _useState9 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useState)(true),
    _useState0 = _slicedToArray(_useState9, 2),
    shouldDisplay = _useState0[0],
    setShouldDisplay = _useState0[1];
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useEffect)(function () {
    if ("not_installed" === addOn.status) {
      if (canInstall) {
        setIsBusy(installing === addOn.id);
        setOnClick(function () {
          return function () {
            return handleInstall(addOn.id);
          };
        });
        setDisabled(null !== installing);
        setText(installing === addOn.id ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Installing...", "matador-jobs") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Install & Activate", "matador-jobs"));
      } else {
        setDisabled(true);
        setText((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Contact Site Admin", "matador-jobs"));
      }
    }
    if ("installed" === addOn.status) {
      if (canActivate) {
        setIsBusy(activating === addOn.id);
        setOnClick(function () {
          return function () {
            return handleActivate(addOn.id);
          };
        });
        setDisabled(null !== activating);
        setText(activating === addOn.id ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Activating...", "matador-jobs") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Activate", "matador-jobs"));
      } else {
        setDisabled(true);
        setText((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Contact Site Admin", "matador-jobs"));
      }
    }
    if ("active" === addOn.status) {
      if (canActivate) {
        setIsBusy(deactivating === addOn.id);
        setOnClick(function () {
          return function () {
            return handleDeactivate(addOn.id);
          };
        });
        setDisabled(null !== deactivating);
        setText(deactivating === addOn.id ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Deactivating...", "matador-jobs") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Deactivate", "matador-jobs"));
      } else {
        setDisabled(true);
        setText((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Contact Site Admin", "matador-jobs"));
      }
    }
    if ("unable_to_activate" === addOn.status) {
      setShouldDisplay(false);
    }
  }, [installing, activating, deactivating, canInstall, canActivate, addOn]);
  return /*#__PURE__*/React.createElement(React.Fragment, null, shouldDisplay && /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
    variant: "primary",
    isBusy: isBusy,
    onClick: onClick,
    disabled: disabled,
    style: {
      textWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("span", null, text)));
}

/***/ },

/***/ "./src/Admin/Blocks/src/AddOnsTabContent/AddOnListItemStatus.js"
/*!**********************************************************************!*\
  !*** ./src/Admin/Blocks/src/AddOnsTabContent/AddOnListItemStatus.js ***!
  \**********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddOnInfoListItemStatus)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);


function AddOnInfoListItemStatus(_ref) {
  var addOn = _ref.addOn,
    statusColour = _ref.statusColour;
  if (!addOn) {
    return;
  }
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    style: {
      textTransform: "capitalize",
      border: "solid ".concat(statusColour, " 2px"),
      padding: "0.3rem 1rem",
      borderRadius: "50px"
    }
  }, addOn.status.split("_").join(" ")), addOn.is_new && /*#__PURE__*/React.createElement("span", {
    style: {
      backgroundColor: "red",
      borderRadius: "5px",
      color: "white",
      fontWeight: "bold",
      position: "absolute",
      right: "-10px",
      top: "-10px",
      transform: "rotate(45deg)",
      whiteSpace: "nowrap",
      padding: "0.25em 0.5em",
      fontSize: "1rem",
      zIndex: 1,
      textAlign: "center"
    }
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("New", "matador-jobs")));
}
;

/***/ },

/***/ "./src/Admin/Blocks/src/AddOnsTabContent/AddOnListRenderer.js"
/*!********************************************************************!*\
  !*** ./src/Admin/Blocks/src/AddOnsTabContent/AddOnListRenderer.js ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddOnListRenderer)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _AddonList__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./AddonList */ "./src/Admin/Blocks/src/AddOnsTabContent/AddonList.js");


function AddOnListRenderer() {
  var container = document.getElementById("matador-addon-list");
  if (container) {
    var root = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createRoot)(container);
    root.render(/*#__PURE__*/React.createElement(_AddonList__WEBPACK_IMPORTED_MODULE_1__["default"], null));
  }
}

/***/ },

/***/ "./src/Admin/Blocks/src/AddOnsTabContent/AddOnRequirements.js"
/*!********************************************************************!*\
  !*** ./src/Admin/Blocks/src/AddOnsTabContent/AddOnRequirements.js ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddOnRequirements)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_1__);
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }


function AddOnRequirements(_ref) {
  var addOn = _ref.addOn;
  if (!addOn) {
    return;
  }
  var _useState = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.useState)(""),
    _useState2 = _slicedToArray(_useState, 2),
    phpReqs = _useState2[0],
    setPhpReqs = _useState2[1];
  var _useState3 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.useState)(""),
    _useState4 = _slicedToArray(_useState3, 2),
    wpReqs = _useState4[0],
    setWpReqs = _useState4[1];
  var _useState5 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.useState)(""),
    _useState6 = _slicedToArray(_useState5, 2),
    missingPlugins = _useState6[0],
    setMissingPlugins = _useState6[1];
  var _useState7 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState8 = _slicedToArray(_useState7, 2),
    shouldDisplay = _useState8[0],
    setShouldDisplay = _useState8[1];
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.useEffect)(function () {
    if (!Object.hasOwn(addOn, "requirements")) {
      return;
    }
    if (false === addOn.requirements.php_version.requirement_satisfied) {
      var message = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("PHP version ".concat(addOn.requirements.php_version.required_version, " or higher is required. Current version is ").concat(addOn.requirements.php_version.current_version), "matador-jobs");
      setPhpReqs(message);
      setShouldDisplay(true);
    }
    if (false === addOn.requirements.wp_version.requirement_satisfied) {
      var _message = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("WordPress version ".concat(addOn.requirements.wp_version.required_version, " or higher is required. Current version is ").concat(addOn.requirements.wp_version.current_version), "matador-jobs");
      setWpReqs(_message);
      setShouldDisplay(true);
    }
    if (0 < addOn.requirements.required_plugins.missing_plugins.length) {
      var missingPluginsList = addOn.requirements.required_plugins.missing_plugins.join(", ");
      var _message2 = "This Add-On requires the following plugin(s) to be installed and activated: ".concat(missingPluginsList);
      setMissingPlugins(_message2);
      setShouldDisplay(true);
    }
  }, []);
  return /*#__PURE__*/React.createElement(React.Fragment, null, shouldDisplay && /*#__PURE__*/React.createElement("div", {
    style: {
      border: "solid red 2px",
      padding: "1rem",
      borderRadius: "30px"
    }
  }, /*#__PURE__*/React.createElement("h4", null, "Requirements:"), /*#__PURE__*/React.createElement("ul", null, [phpReqs, wpReqs, missingPlugins].map(function (msg, index) {
    if (msg) {
      return /*#__PURE__*/React.createElement("li", {
        key: index
      }, msg);
    }
  }))));
}
;

/***/ },

/***/ "./src/Admin/Blocks/src/AddOnsTabContent/AddonList.js"
/*!************************************************************!*\
  !*** ./src/Admin/Blocks/src/AddOnsTabContent/AddonList.js ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/api-fetch */ "@wordpress/api-fetch");
/* harmony import */ var _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _AddOnInfoModal__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./AddOnInfoModal */ "./src/Admin/Blocks/src/AddOnsTabContent/AddOnInfoModal.js");
/* harmony import */ var _AddOnListItemActionButtons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./AddOnListItemActionButtons */ "./src/Admin/Blocks/src/AddOnsTabContent/AddOnListItemActionButtons.js");
/* harmony import */ var _AddOnListItemStatus__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./AddOnListItemStatus */ "./src/Admin/Blocks/src/AddOnsTabContent/AddOnListItemStatus.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _window$matador_admin;
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }





// Set up the API fetch middleware to use the WordPress API root URL. (Needs to be done manually as we're outside the block editor)
_wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_3___default().use(_wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_3___default().createRootURLMiddleware(((_window$matador_admin = window.matador_admin_scripts_localize) === null || _window$matador_admin === void 0 ? void 0 : _window$matador_admin.wp_rest_base) || "/wp-json/"));
_wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_3___default().use(_wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_3___default().createNonceMiddleware(window.matador_admin_scripts_localize.wp_rest_nonce));



var AddonList = function AddonList() {
  var _useState = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)([]),
    _useState2 = _slicedToArray(_useState, 2),
    addons = _useState2[0],
    setAddons = _useState2[1];
  var _useState3 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(true),
    _useState4 = _slicedToArray(_useState3, 2),
    loading = _useState4[0],
    setLoading = _useState4[1];
  var _useState5 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null),
    _useState6 = _slicedToArray(_useState5, 2),
    installing = _useState6[0],
    setInstalling = _useState6[1];
  var _useState7 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null),
    _useState8 = _slicedToArray(_useState7, 2),
    activating = _useState8[0],
    setActivating = _useState8[1];
  var _useState9 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null),
    _useState0 = _slicedToArray(_useState9, 2),
    deactivating = _useState0[0],
    setDeactivating = _useState0[1];
  var _useState1 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(""),
    _useState10 = _slicedToArray(_useState1, 2),
    error = _useState10[0],
    setError = _useState10[1];
  var _useState11 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState12 = _slicedToArray(_useState11, 2),
    canInstall = _useState12[0],
    setCanInstall = _useState12[1];
  var _useState13 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState14 = _slicedToArray(_useState13, 2),
    canActivate = _useState14[0],
    setCanActivate = _useState14[1];
  var _useState15 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)({
      display: false,
      addOn: 0
    }),
    _useState16 = _slicedToArray(_useState15, 2),
    infoModal = _useState16[0],
    setInfoModal = _useState16[1];
  var openInfoModal = function openInfoModal(addOnId) {
    return setInfoModal({
      display: true,
      addOn: addOnId
    });
  };
  var closeInfoModal = function closeInfoModal() {
    return setInfoModal({
      display: false,
      addOn: 0
    });
  };
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    fetchAddons();
  }, [installing, activating, deactivating]);
  var fetchAddons = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var response, errorMessage, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            _context.p = 0;
            _context.n = 1;
            return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_3___default()({
              path: "/matador/v1/addons/index",
              method: "GET"
            });
          case 1:
            response = _context.v;
            if (!response.addons) {
              _context.n = 2;
              break;
            }
            setAddons(Object.entries(response.addons).map(function (_ref2) {
              var _ref3 = _slicedToArray(_ref2, 2),
                id = _ref3[0],
                data = _ref3[1];
              return _objectSpread({
                id: id
              }, data);
            }).reverse());
            setCanInstall(response.can_install_plugins);
            setCanActivate(response.can_activate_plugins);
            _context.n = 3;
            break;
          case 2:
            throw response;
          case 3:
            _context.n = 5;
            break;
          case 4:
            _context.p = 4;
            _t = _context.v;
            errorMessage = _t.message;
            if (!errorMessage) {
              errorMessage = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("An error has occured while fetching the Add-Ons from our website. Please reload the page.", "matador-jobs");
            }
            setError(errorMessage);
          case 5:
            _context.p = 5;
            setLoading(false);
            return _context.f(5);
          case 6:
            return _context.a(2);
        }
      }, _callee, null, [[0, 4, 5, 6]]);
    }));
    return function fetchAddons() {
      return _ref.apply(this, arguments);
    };
  }();
  var handleInstall = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(addonId) {
      var response, activation, _t2;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.p = _context2.n) {
          case 0:
            setInstalling(addonId);
            setError("");
            _context2.p = 1;
            _context2.n = 2;
            return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_3___default()({
              path: "matador/v1/addon/install/".concat(addonId),
              method: "POST"
            });
          case 2:
            response = _context2.v;
            if (!response.success) {
              _context2.n = 4;
              break;
            }
            _context2.n = 3;
            return handleActivate(addonId);
          case 3:
            activation = _context2.v;
          case 4:
            _context2.n = 6;
            break;
          case 5:
            _context2.p = 5;
            _t2 = _context2.v;
            setError(_t2.error);
          case 6:
            _context2.p = 6;
            setInstalling(null);
            return _context2.f(6);
          case 7:
            return _context2.a(2);
        }
      }, _callee2, null, [[1, 5, 6, 7]]);
    }));
    return function handleInstall(_x) {
      return _ref4.apply(this, arguments);
    };
  }();
  var handleActivate = /*#__PURE__*/function () {
    var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(addonId) {
      var response, _t3;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.p = _context3.n) {
          case 0:
            setActivating(addonId);
            setError("");
            _context3.p = 1;
            _context3.n = 2;
            return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_3___default()({
              path: "matador/v1/addon/activate/".concat(addonId),
              method: "POST"
            });
          case 2:
            response = _context3.v;
            _context3.n = 4;
            break;
          case 3:
            _context3.p = 3;
            _t3 = _context3.v;
            setError(_t3.error);
          case 4:
            _context3.p = 4;
            setActivating(null);
            return _context3.f(4);
          case 5:
            return _context3.a(2);
        }
      }, _callee3, null, [[1, 3, 4, 5]]);
    }));
    return function handleActivate(_x2) {
      return _ref5.apply(this, arguments);
    };
  }();
  var handleDeactivate = /*#__PURE__*/function () {
    var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(addonId) {
      var response, _t4;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.p = _context4.n) {
          case 0:
            setDeactivating(addonId);
            setError("");
            _context4.p = 1;
            _context4.n = 2;
            return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_3___default()({
              path: "matador/v1/addon/deactivate/".concat(addonId),
              method: "POST"
            });
          case 2:
            response = _context4.v;
            _context4.n = 4;
            break;
          case 3:
            _context4.p = 3;
            _t4 = _context4.v;
            setError(_t4.error);
          case 4:
            _context4.p = 4;
            setDeactivating(null);
            return _context4.f(4);
          case 5:
            return _context4.a(2);
        }
      }, _callee4, null, [[1, 3, 4, 5]]);
    }));
    return function handleDeactivate(_x3) {
      return _ref6.apply(this, arguments);
    };
  }();
  var cardStatusColour = function cardStatusColour(addOnStatus) {
    var statusColour;
    switch (addOnStatus) {
      case "active":
        statusColour = "#72aee6";
        break;
      case "installed":
        statusColour = "#00a32a94";
        break;
      default:
        statusColour = "#ff000094";
        break;
    }
    return statusColour;
  };
  if (loading) {
    return /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Spinner, null);
  }
  if (error) {
    return /*#__PURE__*/React.createElement("div", {
      className: "notice notice-error"
    }, /*#__PURE__*/React.createElement("p", null, error));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "50px",
      padding: "20px",
      justifyContent: "center",
      alignItems: "center"
    }
  }, infoModal.display && /*#__PURE__*/React.createElement(_AddOnInfoModal__WEBPACK_IMPORTED_MODULE_4__["default"], {
    addOn: addons.find(function (a) {
      return a.id === infoModal.addOn;
    }),
    onClose: closeInfoModal,
    installing: installing,
    handleInstall: handleInstall,
    activating: activating,
    handleActivate: handleActivate,
    deactivating: deactivating,
    handleDeactivate: handleDeactivate,
    canInstall: canInstall,
    canActivate: canActivate
  }), addons.map(function (addon) {
    return /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Card, {
      key: addon.id,
      className: "matador-addon-card",
      style: {
        width: "15vw",
        maxWidth: "275px",
        minWidth: "200px"
      }
    }, /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.CardHeader, null, /*#__PURE__*/React.createElement(_AddOnListItemStatus__WEBPACK_IMPORTED_MODULE_6__["default"], {
      addOn: addon,
      statusColour: cardStatusColour(addon.status)
    })), /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.CardBody, null, /*#__PURE__*/React.createElement("img", {
      src: addon.thumbnail,
      alt: addon.title,
      className: "matador-addon-thumbnail",
      style: {
        width: "100%",
        height: "auto",
        objectFit: "cover"
      }
    })), /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.CardFooter, null, /*#__PURE__*/React.createElement(_AddOnListItemActionButtons__WEBPACK_IMPORTED_MODULE_5__["default"], {
      installing: installing,
      handleInstall: handleInstall,
      activating: activating,
      handleActivate: handleActivate,
      deactivating: deactivating,
      handleDeactivate: handleDeactivate,
      addOn: addon,
      openInfoModal: openInfoModal,
      canInstall: canInstall,
      canActivate: canActivate
    })));
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AddonList);

/***/ },

/***/ "./src/Admin/Blocks/src/AddOnsTabContent/index.js"
/*!********************************************************!*\
  !*** ./src/Admin/Blocks/src/AddOnsTabContent/index.js ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/dom-ready */ "@wordpress/dom-ready");
/* harmony import */ var _wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _AddOnListRenderer__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./AddOnListRenderer */ "./src/Admin/Blocks/src/AddOnsTabContent/AddOnListRenderer.js");


_wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_0___default()(function () {
  (0,_AddOnListRenderer__WEBPACK_IMPORTED_MODULE_1__["default"])();
});

/***/ },

/***/ "./src/Admin/Blocks/src/TaxonomiesViewer/HelpModal.js"
/*!************************************************************!*\
  !*** ./src/Admin/Blocks/src/TaxonomiesViewer/HelpModal.js ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ HelpModal)
/* harmony export */ });
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__);
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }



function HelpModal() {
  var _useState = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState2 = _slicedToArray(_useState, 2),
    isOpen = _useState2[0],
    setOpen = _useState2[1];
  var openModal = function openModal() {
    return setOpen(true);
  };
  var closeModal = function closeModal() {
    return setOpen(false);
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.Button, {
    id: "tax-help-btn",
    variant: "secondary",
    onClick: function onClick() {
      return openModal();
    }
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Help", "matador-jobs")), isOpen && /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.Modal, {
    title: /*#__PURE__*/React.createElement("h1", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Matador Jobs – Job Taxonomies Overview", "job taxonomies help page title", "matador-jobs")),
    onRequestClose: closeModal
  }, /*#__PURE__*/React.createElement("p", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Matador Jobs uses WordPress taxonomies to classify and organize job listings. These allow jobs to be grouped, filtered, searched, and displayed in a structured way across your site.", "job taxonomies help page intro paragraph", "matador-jobs")), /*#__PURE__*/React.createElement("p", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Taxonomy terms are created from job data during the sync routine. Each taxonomy is mapped to a field in your ATS and the terms within the taxonomy are created from the values found in that field. By default this will be a direct value to value mapping, though it is possible to hook into this process and implement more complex behavior (e.g. any job type value that contains the word \"contract\" should simply be mapped as \"Contract\". Resulting in values like \"Contract to Hire\" & \"Temp Contract\" being mapped to the \"Contract\" Job Type term in WordPress).", "job taxonomies help taxonomy explanation", "matador-jobs")), /*#__PURE__*/React.createElement("div", {
    className: "notice notice-info inline"
  }, /*#__PURE__*/React.createElement("p", null, /*#__PURE__*/React.createElement("strong", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Tip:", "job taxonomies help tip label", "matador-jobs")), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)(" Seeing typos or other unwanted variants appearing among taxonomy terms? This is often due to inaccurate data in your ATS that needs a bit of a tidy up. It's usually best to do this within the ATS, but there are ways to clean it up on job sync if needed. Reach out to us for more info.", "job taxonomies help tip notice", "matador-jobs"))), /*#__PURE__*/React.createElement("h2", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Default Job Taxonomies", "job taxonomies help section heading", "matador-jobs")), /*#__PURE__*/React.createElement("table", {
    className: "widefat striped"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Taxonomy", "job taxonomies help table header", "matador-jobs")), /*#__PURE__*/React.createElement("th", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Purpose", "job taxonomies help table header", "matador-jobs")))), /*#__PURE__*/React.createElement("tbody", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("strong", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Category", "job taxonomies help taxonomy name", "matador-jobs"))), /*#__PURE__*/React.createElement("td", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Group jobs by role or function (e.g. \"Accounting\", \"Marketing\").", "job taxonomies help taxonomy description", "matador-jobs"))), /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("strong", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Type", "job taxonomies help taxonomy name", "matador-jobs"))), /*#__PURE__*/React.createElement("td", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Group jobs by employment type (full-time, part-time, contract, etc.).", "job taxonomies help taxonomy description", "matador-jobs"))), /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("strong", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Localities", "job taxonomies help taxonomy name", "matador-jobs"))), /*#__PURE__*/React.createElement("td", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Group jobs by city or other forms of municipalities.", "job taxonomies help taxonomy description", "matador-jobs"))), /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("strong", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Regions", "job taxonomies help taxonomy name", "matador-jobs"))), /*#__PURE__*/React.createElement("td", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Group jobs by \"state\", \"province\", \"county\" or other 1st-level administrative divisions in a country", "job taxonomies help taxonomy description", "matador-jobs"))), /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("strong", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Countries", "job taxonomies help taxonomy name", "matador-jobs"))), /*#__PURE__*/React.createElement("td", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Group jobs by country", "job taxonomies help taxonomy description", "matador-jobs"))))), /*#__PURE__*/React.createElement("h2", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Custom & Additional Taxonomies", "job taxonomies help section heading", "matador-jobs")), /*#__PURE__*/React.createElement("p", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Matador allows you to add or extend job taxonomies in two ways:", "job taxonomies help intro text", "matador-jobs")), /*#__PURE__*/React.createElement("ol", null, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("p", null, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.createInterpolateElement)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("The <link1>Job Object Customizer</link1> add-on can import extra fields - <link2>Full instructions here.</link2>", "job taxonomies help list item with links", "matador-jobs"), {
    link1: /*#__PURE__*/React.createElement("a", {
      href: "https://matadorjobs.com/products/job-object-customizer/",
      target: "_blank",
      rel: "noreferrer"
    }),
    link2: /*#__PURE__*/React.createElement("a", {
      href: "https://docs.matadorjobs.com/articles/job-object-customizer-extension/",
      target: "_blank",
      rel: "noreferrer"
    })
  }))), /*#__PURE__*/React.createElement("li", null, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.createInterpolateElement)(/* Translators: <code>: filter name in code tags */
  (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("The <code>matador_job_taxonomies</code> filter lets you define custom taxonomies programmatically.", "job taxonomies help list item with code", "matador-jobs"), {
    code: /*#__PURE__*/React.createElement("code", null)
  }))), /*#__PURE__*/React.createElement("div", {
    "class": "notice notice-info inline"
  }, /*#__PURE__*/React.createElement("p", null, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.createInterpolateElement)(/* Translators: <example>: "Example" label in bold */
  (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("<example></example> You could add a custom \"Industry\" taxonomy to classify jobs beyond standard categories like \"Engineering\" or \"Finance.\"", "job taxonomies help example notice", "matador-jobs"), {
    example: /*#__PURE__*/React.createElement("strong", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Example:", "example label", "matador-jobs"))
  }))), /*#__PURE__*/React.createElement("h2", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("How to use Taxonomies on your site", "job taxonomies help section heading", "matador-jobs")), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.createInterpolateElement)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("<label></label> our blocks, shortcodes and Elementor widgets all leverage taxonomies for filtering job search results. <link>See here for more info</link>", "job taxonomies help list item with link", "matador-jobs"), {
    label: /*#__PURE__*/React.createElement("strong", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Search & Filters:", "job taxonomies help feature label", "matador-jobs")),
    link: /*#__PURE__*/React.createElement("a", {
      href: "https://docs.matadorjobs.com/collection/appearance-styling-theming/",
      target: "_blank",
      rel: "noreferrer"
    })
  })), /*#__PURE__*/React.createElement("li", null, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.createInterpolateElement)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("<label></label> Terms can also appear as links, filters, or plain text values using blocks, shortcodes or our Elementor Widgets. <link>See here for more info</link>", "job taxonomies help list item with link", "matador-jobs"), {
    label: /*#__PURE__*/React.createElement("strong", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Display:", "job taxonomies help feature label", "matador-jobs")),
    link: /*#__PURE__*/React.createElement("a", {
      href: "https://docs.matadorjobs.com/collection/appearance-styling-theming/",
      target: "_blank",
      rel: "noreferrer"
    })
  })), /*#__PURE__*/React.createElement("li", null, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.createInterpolateElement)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("<label></label> Each taxonomy has its own archive slug and archive pages for SEO. <link>See here for more info</link>", "job taxonomies help list item with link", "matador-jobs"), {
    label: /*#__PURE__*/React.createElement("strong", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("URLs:", "job taxonomies help feature label", "matador-jobs")),
    link: /*#__PURE__*/React.createElement("a", {
      href: "https://docs.matadorjobs.com/articles/job-listings-tab-settings/",
      target: "_blank",
      rel: "noreferrer"
    })
  }))), /*#__PURE__*/React.createElement("div", {
    className: "notice notice-warning inline"
  }, /*#__PURE__*/React.createElement("p", null, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.createInterpolateElement)(/* Translators: <note>: "Note" label in bold */
  (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("<note></note> Changing taxonomy slugs may affect your job archive URLs. Be sure to flush permalinks after making changes.", "job taxonomies help warning notice", "matador-jobs"), {
    note: /*#__PURE__*/React.createElement("strong", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)("Note:", "job taxonomies help note label", "matador-jobs"))
  })))));
}

/***/ },

/***/ "./src/Admin/Blocks/src/TaxonomiesViewer/TaxonomiesViewer.js"
/*!*******************************************************************!*\
  !*** ./src/Admin/Blocks/src/TaxonomiesViewer/TaxonomiesViewer.js ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_core_data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/core-data */ "@wordpress/core-data");
/* harmony import */ var _wordpress_core_data__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_core_data__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_notices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/notices */ "@wordpress/notices");
/* harmony import */ var _wordpress_notices__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_notices__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _wordpress_preferences__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/preferences */ "@wordpress/preferences");
/* harmony import */ var _wordpress_preferences__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_preferences__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _HelpModal_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./HelpModal.js */ "./src/Admin/Blocks/src/TaxonomiesViewer/HelpModal.js");
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }








var TaxonomiesViewer = function TaxonomiesViewer() {
  var _matadorAdminData, _taxonomies$activeTab;
  var DEBOUNCE_DELAY = 400;
  var _ref = (_matadorAdminData = matadorAdminData) !== null && _matadorAdminData !== void 0 ? _matadorAdminData : "matador-job-listings",
    postTypeKeyJobListing = _ref.postTypeKeyJobListing;
  var siteId = window.location.hostname.replace(/\./g, "_");
  var _useState = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useState)(0),
    _useState2 = _slicedToArray(_useState, 2),
    activeTab = _useState2[0],
    setActiveTab = _useState2[1];
  var _useState3 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useState)([]),
    _useState4 = _slicedToArray(_useState3, 2),
    selectedTerms = _useState4[0],
    setSelectedTerms = _useState4[1];
  var _useState5 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useState)(""),
    _useState6 = _slicedToArray(_useState5, 2),
    bulkAction = _useState6[0],
    setBulkAction = _useState6[1];
  var _useState7 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useState)(""),
    _useState8 = _slicedToArray(_useState7, 2),
    searchTerm = _useState8[0],
    setSearchTerm = _useState8[1];
  var _useState9 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useState)(null),
    _useState0 = _slicedToArray(_useState9, 2),
    termsWithMeta = _useState0[0],
    setTermsWithMeta = _useState0[1];
  var _useState1 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useState)({}),
    _useState10 = _slicedToArray(_useState1, 2),
    relatedTerms = _useState10[0],
    setRelatedTerms = _useState10[1];
  var _useState11 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useState)(1),
    _useState12 = _slicedToArray(_useState11, 2),
    currentPage = _useState12[0],
    setCurrentPage = _useState12[1];
  var _useState13 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useState)(false),
    _useState14 = _slicedToArray(_useState13, 2),
    showColumnSelector = _useState14[0],
    setShowColumnSelector = _useState14[1];
  var defaultPerPage = (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_0__.useSelect)(function (select) {
    var _select$get, _select;
    return (_select$get = (_select = select(_wordpress_preferences__WEBPACK_IMPORTED_MODULE_4__.store)) === null || _select === void 0 ? void 0 : _select.get("core", "perPage")) !== null && _select$get !== void 0 ? _select$get : 20;
  }, []);

  // Load perPage from localStorage or use default
  var getStoredPerPage = function getStoredPerPage() {
    try {
      var stored = localStorage.getItem("matador_".concat(siteId, "_taxonomies_per_page"));
      return stored ? parseInt(stored, 10) : defaultPerPage;
    } catch (error) {
      return defaultPerPage;
    }
  };
  var _useState15 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useState)(getStoredPerPage),
    _useState16 = _slicedToArray(_useState15, 2),
    perPage = _useState16[0],
    setPerPage = _useState16[1];
  var getStoredVisibleColumns = function getStoredVisibleColumns(taxonomySlug) {
    try {
      var stored = localStorage.getItem("matador_".concat(siteId, "_taxonomies_columns_").concat(taxonomySlug));
      return stored ? JSON.parse(stored) : {
        description: true,
        slug: true,
        count: true
      };
    } catch (error) {
      return {
        description: true,
        slug: true,
        count: true
      };
    }
  };
  var _useState17 = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useState)({
      description: true,
      slug: true,
      count: true
    }),
    _useState18 = _slicedToArray(_useState17, 2),
    visibleColumns = _useState18[0],
    setVisibleColumns = _useState18[1];
  var _useDispatch = (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_0__.useDispatch)(_wordpress_core_data__WEBPACK_IMPORTED_MODULE_1__.store),
    deleteEntityRecord = _useDispatch.deleteEntityRecord;
  var _useDispatch2 = (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_0__.useDispatch)(_wordpress_notices__WEBPACK_IMPORTED_MODULE_3__.store),
    createSuccessNotice = _useDispatch2.createSuccessNotice,
    createErrorNotice = _useDispatch2.createErrorNotice;
  var _useSelect = (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_0__.useSelect)(function (select) {
      var taxonomiesList = select(_wordpress_core_data__WEBPACK_IMPORTED_MODULE_1__.store).getTaxonomies({
        type: postTypeKeyJobListing
      });
      var termsList = null;
      var total = 0;
      if (taxonomiesList && taxonomiesList[activeTab]) {
        var queryParams = {
          per_page: perPage,
          page: currentPage,
          context: "edit",
          _fields: "id,name,slug,description,count,meta"
        };
        if (searchTerm) {
          queryParams.search = searchTerm;
        }
        termsList = select(_wordpress_core_data__WEBPACK_IMPORTED_MODULE_1__.store).getEntityRecords("taxonomy", taxonomiesList[activeTab].slug, queryParams);
        var totalItems = select(_wordpress_core_data__WEBPACK_IMPORTED_MODULE_1__.store).getEntityRecordsTotalItems("taxonomy", taxonomiesList[activeTab].slug, queryParams);
        total = totalItems || 0;
      }
      return {
        taxonomies: taxonomiesList,
        terms: termsList,
        totalTerms: total
      };
    }, [activeTab, searchTerm, currentPage, perPage]),
    taxonomies = _useSelect.taxonomies,
    terms = _useSelect.terms,
    totalTerms = _useSelect.totalTerms;
  var totalPages = Math.ceil(totalTerms / perPage);

  // Load visible columns when taxonomy changes
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useEffect)(function () {
    if (taxonomies && taxonomies[activeTab]) {
      var stored = getStoredVisibleColumns(taxonomies[activeTab].slug);
      setVisibleColumns(stored);
    }
  }, [activeTab, taxonomies]);

  // Fetch term meta separately if not included in REST response
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useEffect)(function () {
    if (!terms || !taxonomies || !taxonomies[activeTab]) {
      setTermsWithMeta(null);
      return;
    }
    var fetchTermMeta = /*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
        var enrichedTerms, _t2;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              _context2.p = 0;
              _context2.n = 1;
              return Promise.all(terms.map(/*#__PURE__*/function () {
                var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(term) {
                  var _wpApiSettings, response, _t;
                  return _regenerator().w(function (_context) {
                    while (1) switch (_context.p = _context.n) {
                      case 0:
                        _context.p = 0;
                        _context.n = 1;
                        return fetch("/wp-json/wp/v2/".concat(taxonomies[activeTab].rest_base, "/").concat(term.id, "?context=edit"), {
                          credentials: "same-origin",
                          headers: {
                            "X-WP-Nonce": ((_wpApiSettings = wpApiSettings) === null || _wpApiSettings === void 0 ? void 0 : _wpApiSettings.nonce) || ""
                          }
                        });
                      case 1:
                        response = _context.v;
                        if (!response.ok) {
                          _context.n = 3;
                          break;
                        }
                        _context.n = 2;
                        return response.json();
                      case 2:
                        return _context.a(2, _context.v);
                      case 3:
                        _context.n = 5;
                        break;
                      case 4:
                        _context.p = 4;
                        _t = _context.v;
                        console.error("Error fetching meta for term ".concat(term.id, ":"), _t);
                      case 5:
                        return _context.a(2, term);
                    }
                  }, _callee, null, [[0, 4]]);
                }));
                return function (_x) {
                  return _ref3.apply(this, arguments);
                };
              }()));
            case 1:
              enrichedTerms = _context2.v;
              setTermsWithMeta(enrichedTerms);
              _context2.n = 3;
              break;
            case 2:
              _context2.p = 2;
              _t2 = _context2.v;
              console.error("Error fetching term meta:", _t2);
              setTermsWithMeta(terms);
            case 3:
              return _context2.a(2);
          }
        }, _callee2, null, [[0, 2]]);
      }));
      return function fetchTermMeta() {
        return _ref2.apply(this, arguments);
      };
    }();
    fetchTermMeta();
  }, [terms, taxonomies, activeTab]);

  // Fetch related terms (e.g. the region of a country)
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useEffect)(function () {
    if (!termsWithMeta) {
      return;
    }
    var fetchRelatedTerms = /*#__PURE__*/function () {
      var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
        var relatedTermsMap, termIdsToFetch, fetchPromises, _t4;
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.p = _context4.n) {
            case 0:
              relatedTermsMap = _objectSpread({}, relatedTerms);
              termIdsToFetch = new Set();
              termsWithMeta.forEach(function (term) {
                var metaData = term.meta;
                if (metaData && metaData.country) {
                  var countryId = metaData.country;
                  if (Array.isArray(countryId)) {
                    countryId = countryId[0];
                  }
                  if (countryId && !isNaN(countryId) && !relatedTermsMap[countryId]) {
                    termIdsToFetch.add(parseInt(countryId));
                  }
                }
              });
              if (!(0 < termIdsToFetch.size)) {
                _context4.n = 4;
                break;
              }
              _context4.p = 1;
              fetchPromises = Array.from(termIdsToFetch).map(/*#__PURE__*/function () {
                var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(termId) {
                  var _wpApiSettings2, response, _t3;
                  return _regenerator().w(function (_context3) {
                    while (1) switch (_context3.p = _context3.n) {
                      case 0:
                        _context3.p = 0;
                        _context3.n = 1;
                        return fetch("/wp-json/wp/v2/matador-countries/".concat(termId), {
                          credentials: "same-origin",
                          headers: {
                            "X-WP-Nonce": ((_wpApiSettings2 = wpApiSettings) === null || _wpApiSettings2 === void 0 ? void 0 : _wpApiSettings2.nonce) || ""
                          }
                        });
                      case 1:
                        response = _context3.v;
                        if (!response.ok) {
                          _context3.n = 3;
                          break;
                        }
                        _context3.n = 2;
                        return response.json();
                      case 2:
                        relatedTermsMap[termId] = _context3.v;
                      case 3:
                        _context3.n = 5;
                        break;
                      case 4:
                        _context3.p = 4;
                        _t3 = _context3.v;
                        console.error("Error fetching related term ".concat(termId, ":"), _t3);
                      case 5:
                        return _context3.a(2);
                    }
                  }, _callee3, null, [[0, 4]]);
                }));
                return function (_x2) {
                  return _ref5.apply(this, arguments);
                };
              }());
              _context4.n = 2;
              return Promise.all(fetchPromises);
            case 2:
              setRelatedTerms(relatedTermsMap);
              _context4.n = 4;
              break;
            case 3:
              _context4.p = 3;
              _t4 = _context4.v;
              console.error("Error fetching related terms:", _t4);
            case 4:
              return _context4.a(2);
          }
        }, _callee4, null, [[1, 3]]);
      }));
      return function fetchRelatedTerms() {
        return _ref4.apply(this, arguments);
      };
    }();
    fetchRelatedTerms();
  }, [termsWithMeta]);
  var metaKeys = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useMemo)(function () {
    var termsToCheck = termsWithMeta || terms;
    if (!termsToCheck || 0 === termsToCheck.length) {
      return [];
    }
    var keys = new Set();
    termsToCheck.forEach(function (term) {
      var metaData = term.all_meta || term.meta;
      if (metaData) {
        Object.keys(metaData).forEach(function (key) {
          return keys.add(key);
        });
      }
    });
    return Array.from(keys).sort();
  }, [termsWithMeta, terms]);

  // Initialize visible columns for meta keys when they change
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useEffect)(function () {
    if (!taxonomies || !taxonomies[activeTab]) {
      return;
    }
    setVisibleColumns(function (prev) {
      var newColumns = _objectSpread({}, prev);
      metaKeys.forEach(function (key) {
        if (!(key in newColumns)) {
          newColumns[key] = true;
        }
      });
      return newColumns;
    });
  }, [metaKeys]);
  var activeTaxonomy = (_taxonomies$activeTab = taxonomies === null || taxonomies === void 0 ? void 0 : taxonomies[activeTab]) !== null && _taxonomies$activeTab !== void 0 ? _taxonomies$activeTab : null;
  var displayTerms = termsWithMeta || terms;
  var getTaxonomyPageUrl = function getTaxonomyPageUrl() {
    return "/wp-admin/edit-tags.php?taxonomy=".concat(activeTaxonomy === null || activeTaxonomy === void 0 ? void 0 : activeTaxonomy.slug, "&post_type=").concat(postTypeKeyJobListing);
  };
  var getTermEditUrl = function getTermEditUrl(term) {
    return "/wp-admin/term.php?taxonomy=".concat(activeTaxonomy === null || activeTaxonomy === void 0 ? void 0 : activeTaxonomy.slug, "&tag_ID=").concat(term.id, "&post_type=").concat(postTypeKeyJobListing);
  };
  var getFilteredPostsUrl = function getFilteredPostsUrl(term) {
    return "/wp-admin/edit.php?post_type=".concat(postTypeKeyJobListing, "&").concat(activeTaxonomy === null || activeTaxonomy === void 0 ? void 0 : activeTaxonomy.slug, "=").concat(term.slug);
  };
  var _formatMetaValue = function formatMetaValue(value, metaKey) {
    if (null === value || value === undefined || "" === value) {
      return "—";
    }
    if ("country" === metaKey) {
      var countryId = parseInt(value);
      if (!isNaN(countryId) && relatedTerms[countryId]) {
        var countryTerm = relatedTerms[countryId];
        var editLink = "/wp-admin/term.php?taxonomy=matador-countries&tag_ID=".concat(countryTerm.id);
        return /*#__PURE__*/React.createElement("a", {
          href: editLink
        }, countryTerm.name);
      }
      return "Country ID: ".concat(countryId);
    }
    if (Array.isArray(value)) {
      if (1 === value.length) {
        return _formatMetaValue(value[0], metaKey);
      }
      return value.map(function (v, i) {
        return /*#__PURE__*/React.createElement("span", {
          key: i
        }, _formatMetaValue(v, metaKey), i < value.length - 1 ? ", " : "");
      });
    }
    if ("object" === _typeof(value)) {
      return JSON.stringify(value);
    }
    return String(value);
  };
  var getTermMeta = function getTermMeta(term, metaKey) {
    var metaData = term.meta;
    if (!metaData || !metaData[metaKey]) {
      return "—";
    }
    var value = metaData[metaKey];
    if (Array.isArray(value) && 0 < value.length) {
      value = value[0];
    }
    return _formatMetaValue(value, metaKey);
  };
  var handleTermToggle = function handleTermToggle(termId) {
    setSelectedTerms(function (prev) {
      return prev.includes(termId) ? prev.filter(function (id) {
        return id !== termId;
      }) : [].concat(_toConsumableArray(prev), [termId]);
    });
  };
  var handleSelectAll = function handleSelectAll(e) {
    if (e.target.checked) {
      setSelectedTerms(displayTerms.map(function (term) {
        return term.id;
      }));
    } else {
      setSelectedTerms([]);
    }
  };
  var handleSearch = function handleSearch(e) {
    setSearchTerm(e.target.value);
    setSelectedTerms([]);
    setCurrentPage(1);
  };
  var handlePageChange = function handlePageChange(newPage) {
    if (1 <= newPage && newPage <= totalPages) {
      setCurrentPage(newPage);
      setSelectedTerms([]);
    }
  };
  var handlePerPageChange = function handlePerPageChange(e) {
    var rawValue = parseInt(e.target.value, 10);
    if (isNaN(rawValue)) {
      return;
    }
    var newValue = Math.max(1, Math.min(rawValue, 100));
    setPerPage(newValue);
    try {
      localStorage.setItem("matador_".concat(siteId, "_taxonomies_per_page"), newValue.toString());
    } catch (error) {
      console.error("Error saving perPage to localStorage:", error);
    }
  };
  var handleColumnToggle = function handleColumnToggle(columnKey) {
    if (!taxonomies || !taxonomies[activeTab]) {
      return;
    }
    var newColumns = _objectSpread(_objectSpread({}, visibleColumns), {}, _defineProperty({}, columnKey, !visibleColumns[columnKey]));
    setVisibleColumns(newColumns);
    try {
      localStorage.setItem("matador_".concat(siteId, "_taxonomies_columns_").concat(taxonomies[activeTab].slug), JSON.stringify(newColumns));
    } catch (error) {
      console.error("Error saving column visibility to localStorage:", error);
    }
  };
  var handleBulkActionApply = /*#__PURE__*/function () {
    var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
      var confirmed, deletePromises, _t5;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.p = _context5.n) {
          case 0:
            if (!("delete" === bulkAction)) {
              _context5.n = 4;
              break;
            }
            confirmed = window.confirm(
            // Translators: Placeholder is the number of terms to be deleted.
            (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("Are you sure you want to delete ".concat(selectedTerms.length, " term(s)?"), "matador-jobs"));
            if (confirmed) {
              _context5.n = 1;
              break;
            }
            return _context5.a(2);
          case 1:
            _context5.p = 1;
            deletePromises = selectedTerms.map(function (termId) {
              return deleteEntityRecord("taxonomy", activeTaxonomy === null || activeTaxonomy === void 0 ? void 0 : activeTaxonomy.slug, termId, {
                force: true
              });
            });
            _context5.n = 2;
            return Promise.all(deletePromises);
          case 2:
            setSelectedTerms([]);
            setBulkAction("");

            // Translators: Placeholder is number of deleted terms.
            createSuccessNotice((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("Deleted ".concat(selectedTerms.length, " term(s)."), "matador-jobs"), {
              type: "snackbar"
            });
            _context5.n = 4;
            break;
          case 3:
            _context5.p = 3;
            _t5 = _context5.v;
            createErrorNotice((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("Error deleting terms.", "matador-jobs"), {
              type: "snackbar"
            });
          case 4:
            return _context5.a(2);
        }
      }, _callee5, null, [[1, 3]]);
    }));
    return function handleBulkActionApply() {
      return _ref6.apply(this, arguments);
    };
  }();
  var allSelected = 0 < (displayTerms === null || displayTerms === void 0 ? void 0 : displayTerms.length) && selectedTerms.length === displayTerms.length;
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useEffect)(function () {
    if (!perPage) {
      return;
    }
    var timeout = setTimeout(function () {
      setCurrentPage(1);
      setSelectedTerms([]);
    }, DEBOUNCE_DELAY);
    return function () {
      return clearTimeout(timeout);
    };
  }, [perPage]);
  var PaginationControls = function PaginationControls() {
    if (1 >= totalPages) {
      return null;
    }
    var pageNumbers = [];
    var maxVisible = 5;
    var startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    var endPage = Math.min(totalPages, startPage + maxVisible - 1);
    if (endPage - startPage < maxVisible - 1) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }
    for (var i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }
    return /*#__PURE__*/React.createElement("div", {
      className: "tablenav-pages"
    }, /*#__PURE__*/React.createElement("span", {
      className: "displaying-num"
    }, totalTerms, " ", (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__._n)("term", "terms", totalTerms, "matador-jobs")), /*#__PURE__*/React.createElement("span", {
      className: "pagination-links"
    }, /*#__PURE__*/React.createElement("button", {
      className: "button first-page",
      disabled: 1 === currentPage,
      onClick: function onClick() {
        return handlePageChange(1);
      }
    }, "\xAB"), /*#__PURE__*/React.createElement("button", {
      className: "button prev-page",
      disabled: 1 === currentPage,
      onClick: function onClick() {
        return handlePageChange(currentPage - 1);
      }
    }, "\u2039"), /*#__PURE__*/React.createElement("span", {
      className: "paging-input"
    }, pageNumbers.map(function (page) {
      return /*#__PURE__*/React.createElement("button", {
        key: page,
        className: "button ".concat(page === currentPage ? "current" : ""),
        onClick: function onClick() {
          return handlePageChange(page);
        },
        style: {
          fontWeight: page === currentPage ? "bold" : "normal"
        }
      }, page);
    })), /*#__PURE__*/React.createElement("button", {
      className: "button next-page",
      disabled: currentPage === totalPages,
      onClick: function onClick() {
        return handlePageChange(currentPage + 1);
      }
    }, "\u203A"), /*#__PURE__*/React.createElement("button", {
      className: "button last-page",
      disabled: currentPage === totalPages,
      onClick: function onClick() {
        return handlePageChange(totalPages);
      }
    }, "\xBB")));
  };
  var ColumnSelector = function ColumnSelector() {
    var standardColumns = [{
      key: "description",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("Description", "matador-jobs")
    }, {
      key: "slug",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("Slug", "matador-jobs")
    }, {
      key: "count",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("Count", "matador-jobs")
    }];
    var metaColumns = metaKeys.map(function (key) {
      return {
        key: key,
        label: key.replace(/_/g, " ").replace(/\b\w/g, function (l) {
          return l.toUpperCase();
        })
      };
    });
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative",
        display: "inline-block"
      }
    }, /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_6__.Button, {
      onClick: function onClick() {
        return setShowColumnSelector(!showColumnSelector);
      },
      variant: "secondary",
      text: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("Columns", "matador-jobs")
    }), showColumnSelector && /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_6__.Popover, {
      position: "bottom right",
      onClose: function onClose() {
        return setShowColumnSelector(false);
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "16px",
        minWidth: "200px"
      }
    }, /*#__PURE__*/React.createElement("h4", {
      style: {
        margin: "0 0 12px 0"
      }
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("Show Columns", "matador-jobs")), /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: "12px"
      }
    }, /*#__PURE__*/React.createElement("strong", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("Standard Columns", "matador-jobs")), standardColumns.map(function (col) {
      var _visibleColumns$col$k;
      return /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_6__.CheckboxControl, {
        key: col.key,
        label: col.label,
        checked: (_visibleColumns$col$k = visibleColumns[col.key]) !== null && _visibleColumns$col$k !== void 0 ? _visibleColumns$col$k : true,
        onChange: function onChange() {
          return handleColumnToggle(col.key);
        }
      });
    })), 0 < metaColumns.length && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("Meta Columns", "matador-jobs")), metaColumns.map(function (col) {
      var _visibleColumns$col$k2;
      return /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_6__.CheckboxControl, {
        key: col.key,
        label: col.label,
        checked: (_visibleColumns$col$k2 = visibleColumns[col.key]) !== null && _visibleColumns$col$k2 !== void 0 ? _visibleColumns$col$k2 : true,
        onChange: function onChange() {
          return handleColumnToggle(col.key);
        }
      });
    })))));
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "taxonomy-tabs"
  }, (!taxonomies || 0 === taxonomies.length) && /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_6__.Spinner, null), /*#__PURE__*/React.createElement("h2", {
    className: "matador-nav-tabs nav-tab-wrapper"
  }, taxonomies === null || taxonomies === void 0 ? void 0 : taxonomies.map(function (taxonomy, index) {
    return /*#__PURE__*/React.createElement("a", {
      key: taxonomy.slug,
      className: "nav-tab ".concat(index === activeTab ? "nav-tab-active" : ""),
      onClick: function onClick() {
        setActiveTab(index);
        setSelectedTerms([]);
        setSearchTerm("");
        setCurrentPage(1);
      }
    }, taxonomy.name);
  })), /*#__PURE__*/React.createElement("div", {
    className: "matador-taxonomies-tab tab-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "matador-taxonomies-tab-header"
  }, /*#__PURE__*/React.createElement("h3", null, activeTaxonomy === null || activeTaxonomy === void 0 ? void 0 : activeTaxonomy.name), /*#__PURE__*/React.createElement("div", {
    className: "matador-taxonomies-tab-header-actions"
  }, /*#__PURE__*/React.createElement(ColumnSelector, null), /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_6__.Button, {
    id: "tax-page-btn",
    href: getTaxonomyPageUrl(),
    variant: "secondary",
    text: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("View Taxonomy Page", "matador-jobs")
  }), /*#__PURE__*/React.createElement(_HelpModal_js__WEBPACK_IMPORTED_MODULE_7__["default"], null))), /*#__PURE__*/React.createElement("div", {
    className: "matador-taxonomies-tab-search"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("input", {
    type: "search",
    placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("Search terms...", "matador-jobs"),
    value: searchTerm,
    onChange: handleSearch
  }), searchTerm && /*#__PURE__*/React.createElement("button", {
    className: "button",
    onClick: function onClick() {
      return setSearchTerm("");
    }
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("Clear Search", "matador-jobs"))), /*#__PURE__*/React.createElement("div", {
    className: "alignleft actions bulkactions"
  }, /*#__PURE__*/React.createElement("select", {
    name: "matador-taxonomies-bulk-actions",
    value: bulkAction,
    onChange: function onChange(e) {
      return setBulkAction(e.target.value);
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("Bulk Actions", "matador-jobs")), /*#__PURE__*/React.createElement("option", {
    value: "delete"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("Delete", "matador-jobs"))), /*#__PURE__*/React.createElement("button", {
    className: "button action",
    onClick: handleBulkActionApply,
    disabled: !bulkAction || 0 === selectedTerms.length
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("Apply", "matador-jobs")))), !displayTerms && /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_6__.Spinner, null), displayTerms && 0 < displayTerms.length && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "top matador-taxonomies-tab-tablenav"
  }, /*#__PURE__*/React.createElement("div", {
    className: "alignleft actions"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "per-page-input"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("Terms per page", "matador-jobs")), /*#__PURE__*/React.createElement("input", {
    id: "per-page-input",
    type: "number",
    min: 1,
    max: 100,
    value: perPage,
    onChange: handlePerPageChange
  })), /*#__PURE__*/React.createElement(PaginationControls, null)), /*#__PURE__*/React.createElement("table", {
    className: "wp-list-table widefat fixed striped matador-taxonomies-tab-table"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    className: "manage-column column-cb check-column"
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: allSelected,
    onChange: handleSelectAll
  })), /*#__PURE__*/React.createElement("th", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("Name", "matador-jobs")), visibleColumns.description && /*#__PURE__*/React.createElement("th", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("Description", "matador-jobs")), visibleColumns.slug && /*#__PURE__*/React.createElement("th", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("Slug", "matador-jobs")), visibleColumns.count && /*#__PURE__*/React.createElement("th", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("Count", "matador-jobs")), metaKeys.filter(function (key) {
    return visibleColumns[key];
  }).map(function (key) {
    return /*#__PURE__*/React.createElement("th", {
      key: key
    }, key.replace(/_/g, " ").replace(/\b\w/g, function (l) {
      return l.toUpperCase();
    }));
  }))), /*#__PURE__*/React.createElement("tbody", null, displayTerms.map(function (term) {
    return /*#__PURE__*/React.createElement("tr", {
      key: term.id
    }, /*#__PURE__*/React.createElement("th", {
      scope: "row",
      className: "check-column"
    }, /*#__PURE__*/React.createElement("input", {
      type: "checkbox",
      checked: selectedTerms.includes(term.id),
      onChange: function onChange() {
        return handleTermToggle(term.id);
      }
    })), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("a", {
      href: getTermEditUrl(term)
    }, term.name)), visibleColumns.description && /*#__PURE__*/React.createElement("td", null, term.description || "—"), visibleColumns.slug && /*#__PURE__*/React.createElement("td", null, term.slug), visibleColumns.count && /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("a", {
      href: getFilteredPostsUrl(term)
    }, term.count)), metaKeys.filter(function (key) {
      return visibleColumns[key];
    }).map(function (key) {
      return /*#__PURE__*/React.createElement("td", {
        key: key
      }, getTermMeta(term, key));
    }));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "tablenav bottom matador-taxonomies-tab-tablenav"
  }, /*#__PURE__*/React.createElement(PaginationControls, null))), displayTerms && 0 === displayTerms.length && /*#__PURE__*/React.createElement("p", {
    className: "matador-taxonomies-tab-table"
  }, searchTerm ?
  // Translators: placeholder is the keyword being used to search the terms.
  (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("No terms found matching \"".concat(searchTerm, "\"."), "matador-jobs") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)("No terms found for this taxonomy.", "matador-jobs"))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (TaxonomiesViewer);

/***/ },

/***/ "./src/Admin/Blocks/src/TaxonomiesViewer/index.js"
/*!********************************************************!*\
  !*** ./src/Admin/Blocks/src/TaxonomiesViewer/index.js ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/dom-ready */ "@wordpress/dom-ready");
/* harmony import */ var _wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _TaxonomiesViewer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./TaxonomiesViewer */ "./src/Admin/Blocks/src/TaxonomiesViewer/TaxonomiesViewer.js");



_wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_0___default()(function () {
  var container = document.getElementById("matador-admin-taxonomies-screen");
  if (container) {
    var root = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.createRoot)(container);
    root.render(/*#__PURE__*/React.createElement(_TaxonomiesViewer__WEBPACK_IMPORTED_MODULE_2__["default"], null));
  }
});

/***/ },

/***/ "./src/Admin/Blocks/src/job-listing-post-editor-bullhorn-buttons/index.js"
/*!********************************************************************************!*\
  !*** ./src/Admin/Blocks/src/job-listing-post-editor-bullhorn-buttons/index.js ***!
  \********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_plugins__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/plugins */ "@wordpress/plugins");
/* harmony import */ var _wordpress_plugins__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_plugins__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/editor */ "@wordpress/editor");
/* harmony import */ var _wordpress_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_5__);
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
/**
 * WordPress dependencies
 */






var BullhornButtons = function BullhornButtons() {
  var ATS_ID_META_KEY = "_matador_source_id";
  var ATS_SOURCE_META_KEY = "_matador_source";
  var meta = (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_3__.useSelect)(function (select) {
    return select("core/editor").getEditedPostAttribute("meta");
  });
  var jobId = meta[ATS_ID_META_KEY],
    jobSource = meta[ATS_SOURCE_META_KEY];
  var _matadorAdminData = matadorAdminData,
    clientClusterURL = _matadorAdminData.clientClusterURL,
    wpNonce = _matadorAdminData.wpNonce;
  var _useState = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_5__.useState)(false),
    _useState2 = _slicedToArray(_useState, 2),
    isSyncing = _useState2[0],
    setIsSyncing = _useState2[1];
  var syncJob = function syncJob(id, nonce) {
    setIsSyncing(true);
    fetch(ajaxurl, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams({
        "action": "matador_api_job_sync",
        "nonce": nonce,
        "bhid": id
      })
    }).then(function (response) {
      setIsSyncing(false);
      window.location.reload();
    });
  };
  return /*#__PURE__*/React.createElement(_wordpress_editor__WEBPACK_IMPORTED_MODULE_2__.PluginDocumentSettingPanel, {
    name: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("ATS Actions", "matador-jobs"),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("ATS Actions", "matador-jobs"),
    className: "matador-buttons"
  }, /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.__experimentalHStack, null, /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.Button, {
    variant: "primary",
    id: "matador-sync-job",
    "data-bhid": jobId,
    "data-nonce": wpNonce,
    onClick: function onClick() {
      return syncJob(jobId, wpNonce);
    }
  }, isSyncing ? /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.Spinner, null) : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Sync this Job", "matador-jobs")), "bullhorn" === jobSource && /*#__PURE__*/React.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.Button, {
    variant: "secondary",
    href: "".concat(clientClusterURL, "BullhornSTAFFING/OpenWindow.cfm?Entity=JobOrder&id=").concat(jobId),
    target: "_blank"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Edit this Job", "matador-jobs"))));
};
(0,_wordpress_plugins__WEBPACK_IMPORTED_MODULE_1__.registerPlugin)("matador-jobs-job-listing-post-editor-bullhorn-buttons", {
  render: BullhornButtons
});

/***/ },

/***/ "@wordpress/api-fetch"
/*!**********************************!*\
  !*** external ["wp","apiFetch"] ***!
  \**********************************/
(module) {

module.exports = window["wp"]["apiFetch"];

/***/ },

/***/ "@wordpress/components"
/*!************************************!*\
  !*** external ["wp","components"] ***!
  \************************************/
(module) {

module.exports = window["wp"]["components"];

/***/ },

/***/ "@wordpress/core-data"
/*!**********************************!*\
  !*** external ["wp","coreData"] ***!
  \**********************************/
(module) {

module.exports = window["wp"]["coreData"];

/***/ },

/***/ "@wordpress/data"
/*!******************************!*\
  !*** external ["wp","data"] ***!
  \******************************/
(module) {

module.exports = window["wp"]["data"];

/***/ },

/***/ "@wordpress/dom-ready"
/*!**********************************!*\
  !*** external ["wp","domReady"] ***!
  \**********************************/
(module) {

module.exports = window["wp"]["domReady"];

/***/ },

/***/ "@wordpress/editor"
/*!********************************!*\
  !*** external ["wp","editor"] ***!
  \********************************/
(module) {

module.exports = window["wp"]["editor"];

/***/ },

/***/ "@wordpress/element"
/*!*********************************!*\
  !*** external ["wp","element"] ***!
  \*********************************/
(module) {

module.exports = window["wp"]["element"];

/***/ },

/***/ "@wordpress/i18n"
/*!******************************!*\
  !*** external ["wp","i18n"] ***!
  \******************************/
(module) {

module.exports = window["wp"]["i18n"];

/***/ },

/***/ "@wordpress/notices"
/*!*********************************!*\
  !*** external ["wp","notices"] ***!
  \*********************************/
(module) {

module.exports = window["wp"]["notices"];

/***/ },

/***/ "@wordpress/plugins"
/*!*********************************!*\
  !*** external ["wp","plugins"] ***!
  \*********************************/
(module) {

module.exports = window["wp"]["plugins"];

/***/ },

/***/ "@wordpress/preferences"
/*!*************************************!*\
  !*** external ["wp","preferences"] ***!
  \*************************************/
(module) {

module.exports = window["wp"]["preferences"];

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!***************************************!*\
  !*** ./src/Admin/Blocks/src/index.js ***!
  \***************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _job_listing_post_editor_bullhorn_buttons__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./job-listing-post-editor-bullhorn-buttons */ "./src/Admin/Blocks/src/job-listing-post-editor-bullhorn-buttons/index.js");
/* harmony import */ var _AddOnsTabContent_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./AddOnsTabContent/index.js */ "./src/Admin/Blocks/src/AddOnsTabContent/index.js");
/* harmony import */ var _TaxonomiesViewer_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./TaxonomiesViewer/index.js */ "./src/Admin/Blocks/src/TaxonomiesViewer/index.js");



})();

/******/ })()
;
//# sourceMappingURL=index.js.map