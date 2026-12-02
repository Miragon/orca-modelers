import { _ as outline_default, a as TOGGLE_MODE_EVENT, c as propertiesPanel, d as createSurface, i as ToggleOnIcon, l as minimap, n as base_default, r as ToggleOffIcon, t as callerFeature, u as requireOneKeyPerModdlePrefix, v as NavigatedViewer } from "./callerFeature-C9l203KY.js";
import { b as _defineProperty } from "./editorLayout-CJBzAE-M.js";
import { t as neutralPanel } from "./neutralPanelFeature-DCwrciuR.js";
import { r as domify } from "./EscapeUtil-CIBlLsG4.js";
import { Gt as query, Ut as event, zt as classes } from "./preact.module-DP5l_C-O.js";
// ../../packages/bpmn-modeler/src/composition/presets/bpmnViewer.ts
var _BpmnViewer;
var viewerOver;
function bpmnViewerOver(surface) {
	return viewerOver(surface);
}
var BpmnViewer = class {
	constructor(surface) {
		_defineProperty(this, "surface", void 0);
		this.surface = surface;
	}
	get viewport() {
		return this.surface.viewport;
	}
	get selection() {
		return this.surface.selection;
	}
	get rootElement() {
		return this.surface.rootElement;
	}
	captureViewState() {
		return this.surface.captureViewState();
	}
	applyViewState(state) {
		this.surface.applyViewState(state);
	}
	loadDiagram(xml) {
		return this.surface.loadDiagram(xml);
	}
	reloadDiagram(xml) {
		return this.surface.reloadDiagram(xml);
	}
	exportDiagram() {
		return this.surface.exportDiagram();
	}
	getDiagramSvg() {
		return this.surface.getDiagramSvg();
	}
	setTheme(theme) {
		this.surface.setTheme(theme);
	}
	getService(name) {
		return this.surface.getService(name);
	}
	destroy() {
		this.surface.destroy();
	}
};
_BpmnViewer = BpmnViewer;
viewerOver = (surface) => new _BpmnViewer(surface);
// ../../packages/bpmn-modeler/src/composition/presets/createViewerFrom.ts
async function createViewerFrom(container, options, features) {
	requireOneKeyPerModdlePrefix(features);
	const panel = options.propertiesPanel;
	return bpmnViewerOver(await createSurface(container, {
		base: NavigatedViewer,
		features,
		extraRoots: panel ? [panel.parent] : [],
		theme: options.theme
	}));
}
// ../../packages/bpmn-modeler/src/outline/adapter/in/outlineFeature.ts
function outline() {
	return {
		id: "outline",
		modules: [outline_default]
	};
}
// ../../node_modules/bpmn-js-token-simulation/lib/features/toggle-mode/viewer/ToggleMode.js
function ToggleMode(eventBus, canvas, translate) {
	this._eventBus = eventBus;
	this._canvas = canvas;
	this._translate = translate;
	this._active = false;
	eventBus.on("diagram.init", () => {
		this._canvasParent = this._canvas.getContainer().parentNode;
		this._init();
	});
	eventBus.on("import.parse.start", () => {
		if (this._active) {
			this.toggleMode(false);
			eventBus.once("import.done", () => {
				this.toggleMode(true);
			});
		}
	});
}
ToggleMode.prototype._init = function() {
	this._container = domify(`
    <div class="bts-toggle-mode">
      <span class="bts-label"></span> <span class="bts-toggle">${ToggleOffIcon()}</span>
    </div>
  `);
	this._label = query(".bts-label", this._container);
	this._toggle = query(".bts-toggle", this._container);
	this._label.textContent = this._translate("Token Simulation");
	event.bind(this._container, "click", () => this.toggleMode());
	this._canvas.getContainer().appendChild(this._container);
};
ToggleMode.prototype._toggleIcon = function(active) {
	this._toggle.innerHTML = active ? ToggleOnIcon() : ToggleOffIcon();
};
ToggleMode.prototype.toggleMode = function(active = !this._active) {
	if (active === this._active) return;
	if (active) classes(this._canvasParent).add("simulation");
	else classes(this._canvasParent).remove("simulation");
	this._toggleIcon(active);
	this._eventBus.fire(TOGGLE_MODE_EVENT, { active });
	this._active = active;
};
ToggleMode.$inject = [
	"eventBus",
	"canvas",
	"translate"
];
// ../../node_modules/bpmn-js-token-simulation/lib/viewer.js
var viewer_default = { __depends__: [base_default, {
	__init__: ["toggleMode"],
	toggleMode: ["type", ToggleMode]
}] };
// ../../packages/bpmn-modeler/src/tokenSimulation/adapter/in/readonlyTokenSimulationFeature.ts
function readonlyTokenSimulation() {
	return {
		id: "tokenSimulation",
		modules: [viewer_default]
	};
}
// ../../packages/bpmn-modeler/src/composition/presets/viewerFeatures.ts
function viewerFeatures(container, options, capabilities) {
	const panel = options.propertiesPanel;
	return [
		outline(),
		minimap({ open: false }),
		readonlyTokenSimulation(),
		...panel ? [neutralPanel(), propertiesPanel({
			parent: panel.parent,
			feelPopupContainer: container
		})] : [],
		...capabilities,
		callerFeature(options)
	];
}
// src/adapter/out/viewFeatures.ts
function createViewModeler(container, options) {
	return createViewerFrom(container, options, viewerFeatures(container, options, []));
}
export { createViewModeler };
