import { C as isObject, _ as init_dist, i as assign, p as forEach } from "./EscapeUtil-CIBlLsG4.js";
// ../../node_modules/camunda-transaction-boundaries/lib/Util.js
init_dist();
function asTRBL(bounds) {
	return {
		top: bounds.y,
		right: bounds.x + (bounds.width || 0),
		bottom: bounds.y + (bounds.height || 0),
		left: bounds.x
	};
}
function getOrientation(rect, reference, padding) {
	padding = padding || 0;
	if (!isObject(padding)) padding = {
		x: padding,
		y: padding
	};
	var rectOrientation = asTRBL(rect), referenceOrientation = asTRBL(reference);
	var top = rectOrientation.bottom + padding.y <= referenceOrientation.top, right = rectOrientation.left - padding.x >= referenceOrientation.right, bottom = rectOrientation.top - padding.y >= referenceOrientation.bottom, left = rectOrientation.right + padding.x <= referenceOrientation.left;
	var vertical = top ? "top" : bottom ? "bottom" : null, horizontal = left ? "left" : right ? "right" : null;
	if (horizontal && vertical) return vertical + "-" + horizontal;
	else return horizontal || vertical || "intersect";
}
// ../../node_modules/camunda-transaction-boundaries/lib/TransactionBoundaries.js
init_dist();
function TransactionBoundaries(elementRegistry, overlays, eventBus, canvas) {
	this._overlays = overlays;
	this._elementRegistry = elementRegistry;
	this._canvas = canvas;
	this.active = false;
	this._renderedMarks = new Map();
	var self = this;
	eventBus.on("elements.changed", function() {
		if (self.active) self._sync();
	});
	eventBus.on("diagram.clear", function() {
		self._renderedMarks.clear();
	});
	eventBus.on("shape.remove", function(event) {
		self._renderedMarks.delete(event.element);
	});
}
TransactionBoundaries.$inject = [
	"elementRegistry",
	"overlays",
	"eventBus",
	"canvas"
];
TransactionBoundaries.prototype._getTransactionBoundaries = function(element) {
	var businessObject = element.businessObject, loopCharacteristics = businessObject.loopCharacteristics, eventDefinitions = businessObject.eventDefinitions || [], eventDefinitionType = eventDefinitions.length && eventDefinitions[0].$type;
	var isWaitStateTask = element.type === "bpmn:ReceiveTask" || element.type === "bpmn:UserTask" || element.type === "bpmn:ServiceTask" && businessObject.type === "external";
	var isWaitStateGateway = false;
	var isWaitStateEvent = element.type === "bpmn:IntermediateCatchEvent" && (eventDefinitionType === "bpmn:MessageEventDefinition" || eventDefinitionType === "bpmn:TimerEventDefinition" || eventDefinitionType === "bpmn:SignalEventDefinition" || eventDefinitionType === "bpmn:ConditionalEventDefinition");
	var isAsyncAfter = businessObject.asyncAfter || loopCharacteristics && loopCharacteristics.asyncAfter;
	var isAsyncBefore = businessObject.asyncBefore || loopCharacteristics && loopCharacteristics.asyncBefore;
	var boundariesBefore = isWaitStateTask || isWaitStateEvent || isWaitStateGateway || isAsyncBefore, boundariesAfter = isAsyncAfter;
	if (boundariesBefore || boundariesAfter) return {
		before: !!boundariesBefore,
		after: !!boundariesAfter
	};
};
TransactionBoundaries.prototype._getTransactionBoundaryElements = function() {
	var transactionBoundaryElements = [];
	var self = this;
	this._elementRegistry.forEach(function(element) {
		if (element.type === "label") return;
		var transactionBoundaries = self._getTransactionBoundaries(element);
		if (transactionBoundaries) transactionBoundaryElements.push(assign({ shape: element }, { boundaries: transactionBoundaries }));
	});
	return transactionBoundaryElements;
};
TransactionBoundaries.prototype._getMark = function(shape, waypoint) {
	var orientation = getOrientation(waypoint, shape, -7);
	if (orientation === "intersect") orientation = getOrientation(waypoint, shape, -20);
	var strokeWidth = 3, defaultLength = 20, margin = 0;
	var position = {};
	var height;
	var width;
	if (/left/.test(orientation)) {
		width = strokeWidth;
		height = defaultLength;
		position.left = -width - margin;
		position.top = waypoint.y - shape.y - defaultLength / 2;
	} else if (/right/.test(orientation)) {
		width = strokeWidth;
		height = defaultLength;
		position.right = shape.x + shape.width - waypoint.x - margin;
		position.top = waypoint.y - shape.y - defaultLength / 2;
	} else if (orientation === "top") {
		width = defaultLength;
		height = strokeWidth;
		position.left = waypoint.x - shape.x - defaultLength / 2;
		position.top = -height - margin;
	} else if (orientation === "bottom") {
		width = defaultLength;
		height = strokeWidth;
		position.bottom = -margin;
		position.left = waypoint.x - shape.x - defaultLength / 2;
	}
	return {
		position,
		width,
		height
	};
};
TransactionBoundaries.prototype._addOverlay = function(shape, mark) {
	return this._overlays.add(shape, "transaction-boundaries", {
		position: mark.position,
		html: "<div class=\"transaction-boundary bio-theme-parent\" style=\"width: " + mark.width + "px; height: " + mark.height + "px;\"> </div>"
	});
};
TransactionBoundaries.prototype._getMarks = function(shape, boundaries) {
	var marks = [];
	var self = this;
	if (boundaries.before) {
		if (shape.incoming.length > 0) forEach(shape.incoming, function(connection) {
			if (connection.type !== "bpmn:SequenceFlow") return;
			var waypoint = connection.waypoints[connection.waypoints.length - 1];
			marks.push(self._getMark(shape, waypoint));
		});
		else marks.push(self._getMark(shape, {
			x: shape.x,
			y: shape.y + shape.height / 2
		}));
	}
	if (boundaries.after) {
		if (shape.outgoing.length > 0) forEach(shape.outgoing, function(connection) {
			if (connection.type !== "bpmn:SequenceFlow") return;
			var waypoint = connection.waypoints[0];
			marks.push(self._getMark(shape, waypoint));
		});
		else marks.push(self._getMark(shape, {
			x: shape.x + shape.width,
			y: shape.y + shape.height / 2
		}));
	}
	return marks;
};
TransactionBoundaries.prototype._sync = function() {
	var self = this;
	var staleShapes = new Set(this._renderedMarks.keys());
	forEach(this._getTransactionBoundaryElements(), function(element) {
		var shape = element.shape, marks = self._getMarks(shape, element.boundaries), key = JSON.stringify(marks), root = self._canvas.findRoot(shape), rendered = self._renderedMarks.get(shape);
		staleShapes.delete(shape);
		if (rendered && rendered.key === key && rendered.root === root) return;
		if (rendered) self._removeOverlays(rendered.overlayIds);
		self._renderedMarks.set(shape, {
			key,
			root,
			overlayIds: marks.map(function(mark) {
				return self._addOverlay(shape, mark);
			})
		});
	});
	staleShapes.forEach(function(shape) {
		self._removeOverlays(self._renderedMarks.get(shape).overlayIds);
		self._renderedMarks.delete(shape);
	});
};
TransactionBoundaries.prototype._removeOverlays = function(overlayIds) {
	var overlays = this._overlays;
	overlayIds.forEach(function(overlayId) {
		overlays.remove(overlayId);
	});
};
TransactionBoundaries.prototype.show = function() {
	this.active = true;
	this._sync();
};
TransactionBoundaries.prototype.hide = function() {
	this._overlays.remove({ type: "transaction-boundaries" });
	this._renderedMarks.clear();
	this.active = false;
};
TransactionBoundaries.prototype.toggle = function() {
	this.active ? this.hide() : this.show();
};
// ../../node_modules/camunda-transaction-boundaries/lib/index.js
var lib_default = {
	__init__: ["transactionBoundaries"],
	"transactionBoundaries": ["type", TransactionBoundaries]
};
export { lib_default as default };
