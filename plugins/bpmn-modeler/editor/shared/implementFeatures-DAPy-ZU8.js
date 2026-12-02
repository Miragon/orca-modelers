const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./c7EngineModules-BOvT69OW.js","./domain-CMW0tGk2.js","./src-BMjhMR6_.js","./rolldown-runtime-DQp2zzRu.js","./EscapeUtil-B1jzPlMc.js","./preact.module-BkzK_Y2e.js","./upstreamPanel-uwCCJbIx.js","./callerFeature-Cmed8iHq.js","./editorLayout-BgVSzneL.js","./editorLayout-B6XCd1fi.css","../bpmn/main.js","./bpmn-nsym8ws0.css","./index.esm-wDi0KdHD.js","./dist-b5TRn15K.js","./flushableDebounceInput-Ddyzo7KR.js","./c8EngineModules-CK6LNbjZ.js","./clipboard-DbZmZsjX.js","./lib-Jph8VxqV.js"])))=>i.map(i=>d[i]);
import "./src-BMjhMR6_.js";
import { S as isNumber, _ as init_dist, i as assign } from "./EscapeUtil-B1jzPlMc.js";
import { S as elementIdSettingsOf, _ as elementIdsOf, a as layout, b as formatWithoutLayout, c as elementIds, d as createAppendAnything, f as appendMenu, g as wireContentSaved, h as layoutOf, i as POPUP_MENU_ANNOTATION_OVERRIDES, l as nativeCopyPaste, m as lintElementIdConvention, n as tokenSimulation, o as i18n, p as lintHandleOf, r as popupMenuAnnotations, s as flowNavigation, t as lint, u as clipboard, v as appendMenuOf, x as Modeler, y as cleanupWithoutLayout } from "./lintFeature-0X5bFdLs.js";
import { _ as i18n$1, u as fitCanvasToContent, v as _defineProperty } from "./editorLayout-BgVSzneL.js";
import { c as propertiesPanel, d as createSurface, f as normalizeMode, g as initOrTeardown, l as minimap, m as DIAGRAM_TEMPLATE, p as createReporter, t as callerFeature, u as requireOneKeyPerModdlePrefix } from "./callerFeature-Cmed8iHq.js";
import { f as isEngine, o as ENGINE_EXECUTION_PLATFORM, t as __vitePreload } from "../bpmn/main.js";
import { i as isAny, r as is, t as getBusinessObject } from "./domain-CMW0tGk2.js";
import { Ct as append, Dt as clear, Gt as query, Q as getMid, Tt as attr, en as DisposableStore, in as UnsupportedEngineError, kt as create, nn as subscribe } from "./preact.module-BkzK_Y2e.js";
import { k as quantize$1 } from "./clipboard-DbZmZsjX.js";
var VERSIONS = {
	c7: [
		"7.24.0",
		"7.23.0",
		"7.22.0",
		"7.21.0",
		"7.20.0",
		"7.19.0",
		"7.18.0",
		"7.17.0"
	],
	c8: [
		"8.10.0",
		"8.9.0",
		"8.8.0",
		"8.7.0",
		"8.6.0",
		"8.5.0",
		"8.4.0",
		"8.3.0",
		"8.2.0",
		"8.1.0",
		"8.0.0"
	]
};
function getLatestVersion(platform) {
	return getVersions(platform)[0];
}
function getVersions(platform) {
	return VERSIONS[platform];
}
// ../../libs/modeler-types/src/scripting/domain/scriptSurface.ts
var SCRIPT_SURFACES = {
	"script-task": {
		listenerType: void 0,
		propertyNames: {
			content: "script",
			format: "scriptFormat"
		}
	},
	"execution-listener": {
		listenerType: "camunda:ExecutionListener",
		propertyNames: {
			content: "value",
			format: "scriptFormat"
		}
	},
	"task-listener": {
		listenerType: "camunda:TaskListener",
		propertyNames: {
			content: "value",
			format: "scriptFormat"
		}
	}
};
function scriptPropertyName(kind, field) {
	return SCRIPT_SURFACES[kind].propertyNames[field];
}
function describeScriptSurface(elementId, kind, listenerIndex) {
	const { listenerType } = SCRIPT_SURFACES[kind];
	if (listenerType === void 0) return elementId;
	return `${listenerType} #${listenerIndex} on ${elementId}`;
}
function findListenerAt(element, kind, listenerIndex) {
	if (listenerIndex === void 0) return;
	const { listenerType } = SCRIPT_SURFACES[kind];
	return (element?.extensionElements?.values ?? []).filter((listener) => listener.$type === listenerType)[listenerIndex];
}
function resolveScriptWriteTarget(element, kind, listenerIndex, field) {
	const propertyName = scriptPropertyName(kind, field);
	if (kind === "script-task") {
		if (element.$type !== "bpmn:ScriptTask") return;
		return {
			moddleElement: element,
			propertyName
		};
	}
	const script = findListenerAt(element, kind, listenerIndex)?.script;
	if (!script) return;
	return {
		moddleElement: script,
		propertyName
	};
}
// ../../libs/modeler-types/src/engine/domain/initialDiagram.ts
function initialDiagram(engine, executionPlatformVersion) {
	return `<?xml version="1.0" encoding="UTF-8"?><bpmn:definitions xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:modeler="http://camunda.org/schema/modeler/1.0" targetNamespace="http://bpmn.io/schema/bpmn" id="Definitions_1" modeler:executionPlatform="${ENGINE_EXECUTION_PLATFORM[engine]}" modeler:executionPlatformVersion="${executionPlatformVersion}"><bpmn:process id="Process_1" isExecutable="true"><bpmn:startEvent id="StartEvent_1"/></bpmn:process><bpmndi:BPMNDiagram id="BPMNDiagram_1"><bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="Process_1"><bpmndi:BPMNShape id="_BPMNShape_StartEvent_2" bpmnElement="StartEvent_1"><dc:Bounds height="36.0" width="36.0" x="173.0" y="102.0"/></bpmndi:BPMNShape></bpmndi:BPMNPlane></bpmndi:BPMNDiagram></bpmn:definitions>`;
}
// ../../libs/inline-scripting/src/scriptModel.ts
var LEGACY_SCRIPT_TASK_FORMAT_ATTRIBUTE = "camunda:scriptFormat";
function readScriptField(holder, kind, field) {
	const propertyName = scriptPropertyName(kind, field);
	return holder?.get?.(propertyName) ?? holder?.[propertyName];
}
function readScriptTaskFormat(bo) {
	return readScriptField(bo, "script-task", "format") || bo?.get?.(LEGACY_SCRIPT_TASK_FORMAT_ATTRIBUTE) || "";
}
function collectInlineScriptTasks(elementRegistry) {
	const scripts = [];
	for (const element of elementRegistry.getAll()) {
		if (element.type === "label") continue;
		const bo = element.businessObject;
		if (!bo || bo.$type !== "bpmn:ScriptTask") continue;
		if (bo.get?.("camunda:resource") || bo.resource) continue;
		scripts.push({
			elementId: element.id,
			scriptFormat: readScriptTaskFormat(bo),
			content: readScriptField(bo, "script-task", "content") ?? ""
		});
	}
	return scripts;
}
// ../../libs/inline-scripting/src/scriptingNames.ts
var OPEN_SCRIPT_EDITORS_STORE = "openScriptEditorsStore";
// ../../libs/inline-scripting/src/surfaceScripts.ts
function writeSurfaceScriptField(injector, { elementId, kind, listenerIndex }, field, value) {
	const element = injector.get("elementRegistry").get(elementId);
	if (!element) return "elementNotFound";
	if (field === "content") injector.get("scriptSourceWatcher", false)?.noteApplied(elementId, kind, listenerIndex, value);
	const target = resolveScriptWriteTarget(element.businessObject, kind, listenerIndex, field);
	if (!target) return "noInlineScript";
	injector.get("modeling").updateModdleProperties(element, target.moddleElement, { [target.propertyName]: value });
	return "written";
}
function hasSurfaceInlineScripting(injector) {
	return injector.get(OPEN_SCRIPT_EDITORS_STORE, false) !== null;
}
function applyOpenScriptEditors(injector, refs) {
	injector.get(OPEN_SCRIPT_EDITORS_STORE, false)?.set(refs);
}
// ../../packages/bpmn-modeler/src/alignToOrigin/domain/alignToOriginNames.ts
var ALIGN_TO_ORIGIN = "alignToOrigin";
// ../../packages/bpmn-modeler/src/alignToOrigin/service/alignToOriginAccessor.ts
function alignToOriginOf(surface) {
	const service = surface.getService("injector").get(ALIGN_TO_ORIGIN, false);
	if (!service) return;
	return { align: () => {
		service.align();
	} };
}
// ../../libs/code-link/src/implementationStatus.ts
var CODE_LINK_MAP_CLIENT = "codeLinkMapClient";
function hasSurfaceCodeLink(injector) {
	return injector.get(CODE_LINK_MAP_CLIENT, false) !== null;
}
function applyImplementationStatus(injector, resolved) {
	injector.get(CODE_LINK_MAP_CLIENT, false)?.applyStatus(resolved);
}
// ../../packages/bpmn-modeler/src/codeLink/service/codeLinkAccessor.ts
function codeLinkOf(surface) {
	const injector = surface.getService("injector");
	if (!hasSurfaceCodeLink(injector)) return;
	return { applyImplementationStatus: (resolved) => applyImplementationStatus(injector, resolved) };
}
// ../../packages/bpmn-modeler/src/elementTemplates/domain/elementTemplateNames.ts
var ELEMENT_TEMPLATE_OFFER = "elementTemplateOffer";
var ELEMENT_TEMPLATES_LOADER = "elementTemplatesLoader";
var ELEMENT_TEMPLATES_ERRORS = "elementTemplates.errors";
// ../../packages/bpmn-modeler/src/elementTemplates/service/elementTemplatesAccessor.ts
function elementTemplatesOf(surface) {
	const injector = surface.getService("injector");
	const loader = injector.get(ELEMENT_TEMPLATES_LOADER, false);
	const offer = injector.get(ELEMENT_TEMPLATE_OFFER, false);
	if (!loader || !offer) return;
	return {
		setTemplates: (templates) => {
			loader.setTemplates(templates);
		},
		setHidden: (refs) => {
			offer.setHidden(refs);
		},
		onErrors: (listener) => subscribe(surface.getService("eventBus"), ELEMENT_TEMPLATES_ERRORS, (event) => {
			listener(event.errors ?? []);
		})
	};
}
// ../../packages/bpmn-modeler/src/inlineScripting/service/inlineScriptingAccessor.ts
function inlineScriptingOf(surface) {
	const injector = surface.getService("injector");
	if (!hasSurfaceInlineScripting(injector)) return;
	return {
		collectScriptTasks: () => collectInlineScriptTasks(injector.get("elementRegistry")),
		writeScriptField: (script, field, value) => writeSurfaceScriptField(injector, script, field, value),
		applyOpenScriptEditors: (refs) => applyOpenScriptEditors(injector, refs)
	};
}
// ../../packages/bpmn-modeler/src/transactionBoundaries/domain/transactionBoundaryNames.ts
var TRANSACTION_BOUNDARY_VISIBILITY = "transactionBoundaryVisibility";
// ../../packages/bpmn-modeler/src/transactionBoundaries/service/transactionBoundariesAccessor.ts
function transactionBoundariesOf(surface) {
	const visibility = surface.getService("injector").get(TRANSACTION_BOUNDARY_VISIBILITY, false);
	if (!visibility) return;
	return { setVisible: (visible) => {
		visibility.setVisible(visible);
	} };
}
// ../../packages/bpmn-modeler/src/composition/presets/bpmnModeler.ts
var NO_SUBSCRIPTION = () => void 0;
var DEFAULT_SETTINGS = {
	alignToOrigin: false,
	showTransactionBoundaries: true,
	colorTheme: "automatic"
};
var SurfaceHandoff = class {
	constructor(surface) {
		_defineProperty(this, "surface", void 0);
		this.surface = surface;
	}
};
var attachModeler;
function bpmnModelerOver(container, surface, options) {
	return initOrTeardown(() => new BpmnModeler(container, options, new SurfaceHandoff(surface)), attachModeler);
}
var BpmnModeler = class {
	constructor(_container, options, wiring) {
		_defineProperty(this, "options", void 0);
		_defineProperty(this, "settings", { ...DEFAULT_SETTINGS });
		_defineProperty(this, "reporter", void 0);
		_defineProperty(this, "lintHandle", void 0);
		_defineProperty(this, "store", new DisposableStore());
		_defineProperty(this, "deliverPendingContentSave", () => Promise.resolve());
		_defineProperty(this, "surface", void 0);
		this.options = options;
		if (!(wiring instanceof SurfaceHandoff)) throw new Error("Create a BpmnModeler with createModeler()");
		this.surface = wiring.surface;
		this.reporter = createReporter({
			onWarning: options.onWarning,
			onError: options.onError
		});
		this.lintHandle = lintHandleOf(this.surface, this.reporter);
	}
	attach() {
		elementIdsOf(this.surface)?.configure({
			...elementIdSettingsOf(this.settings),
			convention: lintElementIdConvention(this.options.linting)
		});
		transactionBoundariesOf(this.surface)?.setVisible(this.settings.showTransactionBoundaries);
		const onElementTemplatesErrors = this.options.onElementTemplatesErrors;
		const templates = elementTemplatesOf(this.surface);
		if (onElementTemplatesErrors && templates) this.store.add(templates.onErrors(onElementTemplatesErrors));
		const onContentSaved = this.options.onContentSaved;
		if (onContentSaved) this.deliverPendingContentSave = wireContentSaved({
			store: this.store,
			eventBus: this.surface.getService("eventBus"),
			exportDiagram: () => this.exportDiagram(),
			onContentSaved,
			reporter: this.reporter
		});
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
	applyLintResults(results) {
		this.lintHandle.applyLintResults(results);
	}
	applyLintingDisabled() {
		this.lintHandle.applyLintingDisabled();
	}
	startInPageLinting(config, configToken) {
		this.lintHandle.startInPageLinting(config, configToken);
	}
	destroy() {
		this.store.dispose();
		this.surface.destroy();
	}
	onCommandStackChanged(listener) {
		return this.surface.onCommandStackChanged(listener);
	}
	onFormatted(listener) {
		return layoutOf(this.surface)?.onFormatted(listener) ?? NO_SUBSCRIPTION;
	}
	hasPendingInput() {
		return this.surface.hasPendingInput();
	}
	flushPendingInput() {
		this.surface.flushPendingInput();
	}
	flushContentSaved() {
		return this.deliverPendingContentSave();
	}
	getDefinitions() {
		return this.surface.getService("bpmnjs").getDefinitions();
	}
	collectInlineScriptTasks() {
		return collectInlineScriptTasks(this.getService("elementRegistry"));
	}
	newDiagram() {
		return this.surface.newDiagram();
	}
	loadDiagram(bpmn) {
		return this.surface.loadDiagram(bpmn);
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
	async formatDiagram() {
		return layoutOf(this.surface)?.formatDiagram() ?? formatWithoutLayout();
	}
	cleanupDiagram(options) {
		return layoutOf(this.surface)?.cleanupDiagram(options) ?? cleanupWithoutLayout();
	}
	setElementTemplates(templates) {
		elementTemplatesOf(this.surface)?.setTemplates(templates);
	}
	setHiddenElementTemplates(refs) {
		elementTemplatesOf(this.surface)?.setHidden(refs);
	}
	setSettings(settings) {
		if (!settings) return;
		this.surface.getService("injector");
		this.settings = {
			...this.settings,
			...settings
		};
		if (settings.showTransactionBoundaries !== void 0) transactionBoundariesOf(this.surface)?.setVisible(settings.showTransactionBoundaries);
		if (settings.favouriteBpmnElements !== void 0) appendMenuOf(this.surface)?.setFavourites(settings.favouriteBpmnElements);
		elementIdsOf(this.surface)?.configure(elementIdSettingsOf(settings));
	}
	setFavouriteBpmnElements(types) {
		this.setSettings({ favouriteBpmnElements: [...types] });
	}
	setElementIdSettings({ followName, ...options }) {
		if (followName !== void 0) this.setSettings({ elementIdsFollowName: followName });
		elementIdsOf(this.surface)?.configure(options);
	}
	proposeElementIds(unchecked) {
		return elementIdsOf(this.surface)?.propose(unchecked) ?? { rows: [] };
	}
	renameElementIds(unchecked) {
		return elementIdsOf(this.surface)?.rename(unchecked) ?? 0;
	}
	alignElementsToOrigin() {
		if (this.settings.alignToOrigin) alignToOriginOf(this.surface)?.align();
	}
	getService(name) {
		return this.surface.getService(name);
	}
	updateScriptFormat(elementId, kind, listenerIndex, scriptFormat) {
		this.writeScriptField({
			elementId,
			kind,
			listenerIndex
		}, "format", scriptFormat);
	}
	updateScriptContent(elementId, kind, listenerIndex, content) {
		this.writeScriptField({
			elementId,
			kind,
			listenerIndex
		}, "content", content);
	}
	writeScriptField(script, field, value) {
		const outcome = writeSurfaceScriptField(this.injector(), script, field, value);
		if (outcome === "elementNotFound") this.reporter.warn(`Element not found: ${script.elementId}`);
		else if (outcome === "noInlineScript") {
			const { elementId, kind, listenerIndex } = script;
			this.reporter.warn(`${describeScriptSurface(elementId, kind, listenerIndex)} has no inline script`);
		}
	}
	applyOpenScriptEditors(refs) {
		inlineScriptingOf(this.surface)?.applyOpenScriptEditors(refs);
	}
	setTheme(theme) {
		this.surface.setTheme(theme);
	}
	setMode(mode) {
		this.surface.setMode(mode);
	}
	getMode() {
		return this.surface.getMode();
	}
	applyImplementationStatus(resolved) {
		codeLinkOf(this.surface)?.applyImplementationStatus(resolved);
	}
	injector() {
		return this.surface.getService("injector");
	}
};
attachModeler = (modeler) => modeler.attach();
// ../../packages/bpmn-modeler/src/composition/presets/createModelerFrom.ts
async function createModelerFrom(container, options, featureEntries) {
	const features = await Promise.all(featureEntries);
	requireOneKeyPerModdlePrefix(features);
	const modeler = await bpmnModelerOver(container, await createSurface(container, {
		base: Modeler,
		features,
		plugins: options.plugins,
		mode: normalizeMode(options.mode),
		extraRoots: panelRoots(container, options.propertiesPanel),
		theme: options.theme,
		reportMissingEngineModdle: false,
		handleGlobalEscape: options.handleGlobalEscape,
		onWarning: options.onWarning,
		onError: options.onError,
		onModeChanged: options.onModeChanged
	}), options);
	return initOrTeardown(() => modeler, (built) => {
		if (options.elementTemplates) built.setElementTemplates(options.elementTemplates);
		if (options.settings) built.setSettings(options.settings);
		if (options.locale) i18n$1.setLanguage(options.locale);
	});
}
function panelRoots(container, { parent, feelPopupContainer }) {
	return !feelPopupContainer || container.contains(feelPopupContainer) || parent.contains(feelPopupContainer) ? [parent] : [parent, feelPopupContainer];
}
// ../../node_modules/@bpmn-io/align-to-origin/lib/align-to-origin.js
init_dist();
var DEFAULT_OPTIONS = {
	offset: {
		x: 150,
		y: 75
	},
	tolerance: 50,
	alignOnSave: true
};
var HIGHER_PRIORITY = 1250;
function AlignToOrigin(config, injector, eventBus, commandStack, canvas, modeling) {
	function applyDefaults(config) {
		var c = assign({}, DEFAULT_OPTIONS, config || {});
		if (isNumber(c.offset)) c.offset = {
			x: c.offset,
			y: c.offset
		};
		return c;
	}
	config = applyDefaults(config);
	function computeAdjustment(origin, config) {
		var offset = config.offset, tolerance = config.tolerance;
		var adjustment = {};
		["x", "y"].forEach(function(axis) {
			var delta = -origin[axis] + offset[axis];
			var gridSnapping = injector.get("gridSnapping", false);
			if (gridSnapping) delta = quantize(delta, gridSnapping.getGridSpacing());
			adjustment[axis] = Math.abs(delta) < tolerance ? 0 : delta;
		});
		return adjustment;
	}
	function align() {
		var bounds = canvas.viewbox().inner;
		var elements = canvas.getRootElement().children;
		if (!elements.length) return;
		var delta = computeAdjustment(bounds, config);
		if (delta.x === 0 && delta.y === 0) return;
		commandStack.execute("elements.alignToOrigin", {
			elements,
			delta
		});
	}
	function bindOnSave() {
		var parent = injector.get("_parent", false);
		var localEvents = eventBus;
		var parentEvents = parent && parent._eventBus;
		(parentEvents || localEvents).on("saveXML.start", HIGHER_PRIORITY, align);
		if (parentEvents) localEvents.on("diagram.destroy", function() {
			parentEvents.off("saveXML.start", align);
		});
	}
	function movementCompensator(direction) {
		return function(context) {
			eventBus.once("commandStack.changed", function() {
				var delta = context.delta;
				var scale = canvas.viewbox().scale;
				canvas.scroll({
					dx: direction * delta.x * scale,
					dy: direction * delta.y * scale
				});
			});
		};
	}
	commandStack.register("elements.alignToOrigin", {
		preExecute: function(context) {
			var delta = context.delta, elements = context.elements;
			modeling.moveElements(elements, delta);
		},
		execute: movementCompensator(-1),
		revert: movementCompensator(1)
	});
	if (config.alignOnSave) bindOnSave();
	this.align = align;
	this.computeAdjustment = computeAdjustment;
	this._config = config;
}
AlignToOrigin.$inject = [
	"config.alignToOrigin",
	"injector",
	"eventBus",
	"commandStack",
	"canvas",
	"modeling"
];
function quantize(value, quantum, fn) {
	if (!fn) fn = "round";
	return Math[fn](value / quantum) * quantum;
}
// ../../node_modules/@bpmn-io/align-to-origin/lib/index.js
var lib_default = {
	__init__: ["alignToOrigin"],
	alignToOrigin: ["type", AlignToOrigin]
};
// ../../packages/bpmn-modeler/src/alignToOrigin/adapter/in/alignToOriginFeature.ts
function alignToOrigin() {
	return {
		id: "alignToOrigin",
		modules: [lib_default],
		config: { alignToOrigin: {
			alignOnSave: false,
			offset: 150,
			tolerance: 50
		} }
	};
}
// ../../packages/bpmn-modeler/src/drilldownFit/adapter/in/drilldownFitModule.ts
var AFTER_DRILLDOWN_CENTERING = 500;
var DrilldownFit = class {
	constructor(eventBus, canvas) {
		_defineProperty(this, "canvas", void 0);
		_defineProperty(this, "seen", new Set());
		this.canvas = canvas;
		eventBus.on("root.set", AFTER_DRILLDOWN_CENTERING, ({ element }) => this.onRootSet(element));
		eventBus.on("diagram.clear", () => this.seen.clear());
	}
	onRootSet(root) {
		if (!root || !isSubProcessPlane(root) || this.seen.has(root.id)) return;
		this.seen.add(root.id);
		fitCanvasToContent(this.canvas);
	}
};
_defineProperty(DrilldownFit, "$inject", ["eventBus", "canvas"]);
function isSubProcessPlane(root) {
	const businessObject = root.businessObject;
	return typeof businessObject?.$instanceOf === "function" && businessObject.$instanceOf("bpmn:SubProcess");
}
var DrilldownFitModule = {
	__init__: ["drilldownFit"],
	drilldownFit: ["type", DrilldownFit]
};
// ../../packages/bpmn-modeler/src/drilldownFit/adapter/in/drilldownFitFeature.ts
function drilldownFit() {
	return {
		id: "drilldownFit",
		modules: [DrilldownFitModule]
	};
}
// ../../packages/bpmn-modeler/src/engines/domain/popupMenuAnnotationOverrides.ts
var JAVA_IMPLEMENTATION_KEYWORDS = ["Java delegate", "External task"];
var JOB_WORKER_KEYWORDS = ["Job worker"];
var C7_POPUP_MENU_ANNOTATIONS = {
	descriptions: { "service-task": "Automated work carried out by a Java delegate, expression, or external task" },
	additionalKeywords: {
		"service-task": JAVA_IMPLEMENTATION_KEYWORDS,
		"send-task": JAVA_IMPLEMENTATION_KEYWORDS,
		"message-intermediate-throw": JAVA_IMPLEMENTATION_KEYWORDS,
		"message-end": JAVA_IMPLEMENTATION_KEYWORDS
	}
};
var C8_POPUP_MENU_ANNOTATIONS = {
	descriptions: { "service-task": "Automated work carried out by a job worker or connector" },
	additionalKeywords: {
		"service-task": JOB_WORKER_KEYWORDS,
		"script-task": JOB_WORKER_KEYWORDS,
		"send-task": JOB_WORKER_KEYWORDS,
		"message-intermediate-throw": JOB_WORKER_KEYWORDS,
		"message-end": JOB_WORKER_KEYWORDS
	}
};
// ../../packages/bpmn-modeler/src/kernel/domain/engineNames.ts
var ENGINE_FEATURE_NAMES = {
	c7: "camunda7Engine",
	c8: "camunda8Engine"
};
// ../../packages/bpmn-modeler/src/engines/adapter/in/engineFeature.ts
function engineFeature(id, engine, { modules, moddleExtensions, propertiesPanelDefaults }, overrides, { engineVersion }) {
	const version = engineVersion ?? getLatestVersion(engine);
	const template = { newDiagramXml: () => initialDiagram(engine, version) };
	return {
		id,
		modules: [
			...modules,
			{ [DIAGRAM_TEMPLATE]: ["value", template] },
			{ [POPUP_MENU_ANNOTATION_OVERRIDES]: ["value", overrides] },
			{ [ENGINE_FEATURE_NAMES[engine]]: ["value", engine] }
		],
		moddleExtensions,
		config: { propertiesPanel: propertiesPanelDefaults }
	};
}
// ../../packages/bpmn-modeler/src/engines/adapter/in/camunda7Feature.ts
async function camunda7(options = {}) {
	const { c7EngineModules } = await __vitePreload(async () => {
		const { c7EngineModules } = await import("./c7EngineModules-BOvT69OW.js");
		return { c7EngineModules };
	}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]), import.meta.url);
	return engineFeature("camunda7", "c7", c7EngineModules, C7_POPUP_MENU_ANNOTATIONS, options);
}
// ../../packages/bpmn-modeler/src/engines/adapter/in/camunda8Feature.ts
async function camunda8(options = {}) {
	const { c8EngineModules } = await __vitePreload(async () => {
		const { c8EngineModules } = await import("./c8EngineModules-CK6LNbjZ.js");
		return { c8EngineModules };
	}, __vite__mapDeps([15,1,2,3,4,5,6,7,8,9,10,11,12,13,14,16]), import.meta.url);
	return engineFeature("camunda8", "c8", c8EngineModules, C8_POPUP_MENU_ANNOTATIONS, options);
}
// ../../node_modules/bpmn-js-executable-fix/src/ExecutableFix.js
function fixIsExecutable(eventBus) {
	function fixIfProcess(element) {
		if (element.labelTarget) return;
		var bo = getBusinessObject(element);
		if (is(bo, "bpmn:Participant")) bo = bo.processRef;
		if (is(bo, "bpmn:Process")) bo.isExecutable = !!bo.isExecutable;
	}
	eventBus.on(["shape.added", "root.added"], function(event) {
		fixIfProcess(event.element);
	});
	eventBus.on("elements.changed", function(event) {
		event.elements.forEach(function(element) {
			fixIfProcess(element);
		});
	});
}
fixIsExecutable.$inject = ["eventBus"];
// ../../node_modules/bpmn-js-executable-fix/index.js
var bpmn_js_executable_fix_default = { __init__: [fixIsExecutable] };
// ../../packages/bpmn-modeler/src/executableFix/adapter/in/executableFixFeature.ts
function executableFix() {
	return {
		id: "executableFix",
		modules: [bpmn_js_executable_fix_default]
	};
}
// ../../node_modules/diagram-js-grid/dist/index.js
var GRID_COLOR = "#ccc";
var LAYER_NAME = "djs-grid";
var GRID_DIMENSIONS = {
	width: 1e5,
	height: 1e5
};
function Grid(canvas, eventBus) {
	this._canvas = canvas;
	var self = this;
	eventBus.on("diagram.init", function() {
		self._init();
		self.toggle(true);
	});
	eventBus.on("gridSnapping.toggle", function(event) {
		var active = event.active;
		self.toggle(active);
		self._centerGridAroundViewbox();
	});
	eventBus.on("canvas.viewbox.changed", function(context) {
		var viewbox = context.viewbox;
		self._centerGridAroundViewbox(viewbox);
	});
}
Grid.prototype._init = function() {
	var defs = query("defs", this._canvas._svg);
	if (!defs) {
		defs = create("defs");
		append(this._canvas._svg, defs);
	}
	var pattern = this._pattern = create("pattern");
	var patternId = "djs-grid-pattern-" + randomNumber();
	attr(pattern, {
		id: patternId,
		width: 10,
		height: 10,
		patternUnits: "userSpaceOnUse"
	});
	var circle = this._circle = create("circle");
	attr(circle, {
		cx: .5,
		cy: .5,
		r: .5,
		fill: GRID_COLOR
	});
	append(pattern, circle);
	append(defs, pattern);
	var grid = this._gfx = create("rect");
	attr(grid, {
		x: -5e4,
		y: -5e4,
		width: GRID_DIMENSIONS.width,
		height: GRID_DIMENSIONS.height,
		fill: `url(#${patternId})`
	});
};
Grid.prototype._centerGridAroundViewbox = function(viewbox) {
	if (!viewbox) viewbox = this._canvas.viewbox();
	var mid = getMid(viewbox);
	attr(this._gfx, {
		x: -5e4 + quantize$1(mid.x, 10),
		y: -5e4 + quantize$1(mid.y, 10)
	});
};
Grid.prototype.isVisible = function() {
	return this._visible;
};
Grid.prototype.toggle = function(visible) {
	if (typeof visible === "undefined") visible = !this._visible;
	if (visible === this._visible) return;
	var parent = this._getParent();
	if (visible) append(parent, this._gfx);
	else clear(parent);
	this._visible = visible;
};
Grid.prototype._getParent = function() {
	return this._canvas.getLayer(LAYER_NAME, -2);
};
Grid.$inject = ["canvas", "eventBus"];
function randomNumber() {
	return Math.trunc(Math.random() * 1e6);
}
var index = {
	__init__: ["grid"],
	grid: ["type", Grid]
};
// ../../packages/bpmn-modeler/src/grid/adapter/in/gridFeature.ts
function grid() {
	return {
		id: "grid",
		modules: [index]
	};
}
// ../../packages/bpmn-modeler/src/transactionBoundaries/adapter/in/TransactionBoundaryVisibility.ts
var TRANSACTION_BOUNDARY_RESHOW_PRIORITY = 300;
var TransactionBoundaryVisibility = class {
	constructor(eventBus, transactionBoundaries) {
		_defineProperty(this, "transactionBoundaries", void 0);
		_defineProperty(this, "visible", true);
		_defineProperty(this, "diagramImported", false);
		this.transactionBoundaries = transactionBoundaries;
		eventBus.on("import.done", TRANSACTION_BOUNDARY_RESHOW_PRIORITY, (event) => {
			if (event.error) return;
			this.diagramImported = true;
			if (this.visible) this.transactionBoundaries.show();
		});
	}
	setVisible(visible) {
		this.visible = visible;
		if (!this.diagramImported || visible === this.transactionBoundaries.active) return;
		if (visible) this.transactionBoundaries.show();
		else this.transactionBoundaries.hide();
	}
};
_defineProperty(TransactionBoundaryVisibility, "$inject", ["eventBus", "transactionBoundaries"]);
var TransactionBoundaryVisibilityModule = {
	__init__: [TRANSACTION_BOUNDARY_VISIBILITY],
	[TRANSACTION_BOUNDARY_VISIBILITY]: ["type", TransactionBoundaryVisibility]
};
// ../../packages/bpmn-modeler/src/transactionBoundaries/adapter/in/transactionBoundariesFeature.ts
async function transactionBoundaries() {
	const { default: TransactionBoundariesModule } = await __vitePreload(async () => {
		const { default: TransactionBoundariesModule } = await import("./lib-Jph8VxqV.js");
		return { default: TransactionBoundariesModule };
	}, __vite__mapDeps([17,4,3]), import.meta.url);
	return {
		id: "transactionBoundaries",
		modules: [TransactionBoundariesModule, TransactionBoundaryVisibilityModule]
	};
}
// ../../packages/bpmn-modeler/src/composition/presets/editingSegments.ts
var ENGINE_FEATURES = {
	c7: camunda7,
	c8: camunda8
};
var ENGINE_ONLY_FEATURES = {
	c7: () => [transactionBoundaries()],
	c8: () => []
};
function lintFeature(options) {
	return lint({
		linting: options.linting,
		engine: options.engine,
		mode: normalizeMode(options.mode),
		onLintResults: options.onLintResults,
		onLintingToggled: options.onLintingToggled
	});
}
function editingEngineOf({ engine }) {
	if (!isEngine(engine)) throw new UnsupportedEngineError(engine);
	return engine;
}
function canvasBasics() {
	return [
		minimap(),
		executableFix(),
		nativeCopyPaste()
	];
}
function engineBasics(options) {
	return [ENGINE_FEATURES[editingEngineOf(options)]({ engineVersion: options.engineVersion }), createAppendAnything()];
}
function editingTools(container, options, capabilities) {
	const engine = editingEngineOf(options);
	return [
		alignToOrigin(),
		grid(),
		i18n(),
		tokenSimulation(),
		lintFeature(options),
		appendMenu(),
		popupMenuAnnotations(),
		flowNavigation(),
		layout(),
		elementIds(),
		propertiesPanel({
			parent: options.propertiesPanel.parent,
			feelPopupContainer: options.propertiesPanel.feelPopupContainer ?? container,
			mode: normalizeMode(options.mode)
		}),
		drilldownFit(),
		...ENGINE_ONLY_FEATURES[engine](),
		...capabilities,
		...options.clipboard ? [clipboard(options.clipboard)] : [],
		callerFeature(options)
	];
}
// ../../packages/bpmn-modeler/src/templateUnlinking/domain/templateUnlinking.ts
var TEMPLATE_LINKS = {
	c7: {
		idAttribute: "camunda:modelerTemplate",
		elementAttributes: ["camunda:modelerTemplate", "camunda:modelerTemplateVersion"],
		followsToReferencedElements: false
	},
	c8: {
		idAttribute: "zeebe:modelerTemplate",
		elementAttributes: [
			"zeebe:modelerTemplate",
			"zeebe:modelerTemplateVersion",
			"zeebe:modelerTemplateIcon"
		],
		followsToReferencedElements: true
	}
};
function templateIdAttribute(engine) {
	return TEMPLATE_LINKS[engine].idAttribute;
}
function unlinkedTemplateProperties(engine) {
	return Object.fromEntries(TEMPLATE_LINKS[engine].elementAttributes.map((attribute) => [attribute, void 0]));
}
function referencedElementOutcome(engine, { templated, keptByReplacement }) {
	if (!TEMPLATE_LINKS[engine].followsToReferencedElements || !templated) return "keep";
	return keptByReplacement ? "unlink" : "remove";
}
// ../../packages/bpmn-modeler/src/templateUnlinking/adapter/in/TemplateUnlinkOnReplace.ts
function referringObject(shape) {
	const businessObject = getBusinessObject(shape);
	if (is(businessObject, "bpmn:Event")) return businessObject.get("eventDefinitions")?.[0];
	return isAny(businessObject, ["bpmn:ReceiveTask", "bpmn:SendTask"]) ? businessObject : void 0;
}
function referencedElementOf(shape) {
	const referring = referringObject(shape);
	return referring?.get("messageRef") ?? referring?.get("signalRef");
}
var TemplateUnlinkOnReplace = class {
	constructor(eventBus, modeling, canvas, config) {
		_defineProperty(this, "modeling", void 0);
		_defineProperty(this, "canvas", void 0);
		_defineProperty(this, "config", void 0);
		this.modeling = modeling;
		this.canvas = canvas;
		this.config = config;
		eventBus.on("commandStack.shape.replace.postExecuted", ({ context }) => {
			this.unlink(context.oldShape, context.newShape);
		});
	}
	unlink(oldShape, newShape) {
		const { engine } = this.config;
		const idAttribute = templateIdAttribute(engine);
		if (!getBusinessObject(oldShape).get(idAttribute)) return;
		this.modeling.updateProperties(newShape, unlinkedTemplateProperties(engine));
		const kept = referencedElementOf(newShape);
		const referenced = new Set([kept, referencedElementOf(oldShape)]);
		for (const element of referenced) {
			if (!element) continue;
			const outcome = referencedElementOutcome(engine, {
				templated: Boolean(element.get(idAttribute)),
				keptByReplacement: element === kept
			});
			if (outcome === "unlink") this.modeling.updateModdleProperties(newShape, element, { [idAttribute]: void 0 });
			else if (outcome === "remove") this.removeRootElement(element);
		}
	}
	removeRootElement(element) {
		const definitions = element.$parent;
		const rootElements = definitions?.get("rootElements");
		if (!definitions || !rootElements?.includes(element)) return;
		this.modeling.updateModdleProperties(this.canvas.getRootElement(), definitions, { rootElements: rootElements.filter((rootElement) => rootElement !== element) });
	}
};
_defineProperty(TemplateUnlinkOnReplace, "$inject", [
	"eventBus",
	"modeling",
	"canvas",
	"config.templateUnlinking"
]);
var TemplateUnlinkOnReplaceModule = {
	__init__: ["templateUnlinkOnReplace"],
	templateUnlinkOnReplace: ["type", TemplateUnlinkOnReplace]
};
// ../../packages/bpmn-modeler/src/templateUnlinking/adapter/in/templateUnlinkingFeature.ts
function templateUnlinking(engine) {
	return {
		id: "templateUnlinking",
		modules: [TemplateUnlinkOnReplaceModule],
		config: { templateUnlinking: { engine } }
	};
}
// src/adapter/out/implementFeatures.ts
function implementFeatures(container, options) {
	return [
		...canvasBasics(),
		...engineBasics(options),
		templateUnlinking(options.engine),
		...editingTools(container, options, [])
	];
}
function createImplementModeler(container, options) {
	return createModelerFrom(container, options, implementFeatures(container, options));
}
export { createImplementModeler };
