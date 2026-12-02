import "./editorLayout-CJBzAE-M.js";
import { P as some, _ as init_dist } from "./EscapeUtil-CIBlLsG4.js";
// ../../node_modules/bpmn-js/lib/util/ModelUtil.js
init_dist();
function is(element, type) {
	var bo = getBusinessObject(element);
	return bo && typeof bo.$instanceOf === "function" && bo.$instanceOf(type);
}
function isAny(element, types) {
	return some(types, function(t) {
		return is(element, t);
	});
}
function getBusinessObject(element) {
	return element && element.businessObject || element;
}
function getDi(element) {
	return element && element.di;
}
export { isAny as i, getDi as n, is as r, getBusinessObject as t };
