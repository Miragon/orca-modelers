import { _ as elementIdsOf, a as layout, b as formatWithoutLayout, c as elementIds, d as createAppendAnything, f as appendMenu, g as wireContentSaved, h as layoutOf, l as nativeCopyPaste, m as lintElementIdConvention, n as tokenSimulation, o as i18n, p as lintHandleOf, r as popupMenuAnnotations, s as flowNavigation, t as lint, u as clipboard, v as appendMenuOf, x as Modeler, y as cleanupWithoutLayout } from "./lintFeature-0X5bFdLs.js";
import { _ as i18n$1, v as _defineProperty } from "./editorLayout-BgVSzneL.js";
import { c as propertiesPanel, d as createSurface, g as initOrTeardown, l as minimap, p as createReporter, t as callerFeature, u as requireOneKeyPerModdlePrefix } from "./callerFeature-Cmed8iHq.js";
import { en as DisposableStore } from "./preact.module-BkzK_Y2e.js";
import "./src-BMjhMR6_.js";
import { t as neutralPanel } from "./neutralPanelFeature-BBA0tUAF.js";
// ../../packages/bpmn-modeler/src/composition/presets/bpmnDesigner.ts
var _BpmnDesigner;
var NO_SUBSCRIPTION = () => void 0;
var designerOver;
function bpmnDesignerOver(surface, options) {
	return designerOver(surface, options);
}
var BpmnDesigner = class {
	constructor(surface, options) {
		_defineProperty(this, "surface", void 0);
		_defineProperty(this, "options", void 0);
		_defineProperty(this, "reporter", void 0);
		_defineProperty(this, "lintHandle", void 0);
		_defineProperty(this, "store", new DisposableStore());
		_defineProperty(this, "deliverPendingContentSave", () => Promise.resolve());
		this.surface = surface;
		this.options = options;
		this.reporter = createReporter({ onError: options.onError });
		this.lintHandle = lintHandleOf(surface, this.reporter);
	}
	attach() {
		const { favouriteBpmnElements, elementIdSettings, linting, onContentSaved } = this.options;
		if (favouriteBpmnElements) this.setFavouriteBpmnElements(favouriteBpmnElements);
		this.setElementIdSettings({
			...elementIdSettings,
			convention: elementIdSettings?.convention ?? lintElementIdConvention(linting)
		});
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
	newDiagram() {
		return this.surface.newDiagram();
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
	async formatDiagram() {
		return layoutOf(this.surface)?.formatDiagram() ?? formatWithoutLayout();
	}
	cleanupDiagram(options) {
		return layoutOf(this.surface)?.cleanupDiagram(options) ?? cleanupWithoutLayout();
	}
	getDiagramSvg() {
		return this.surface.getDiagramSvg();
	}
	setFavouriteBpmnElements(types) {
		appendMenuOf(this.surface)?.setFavourites(types);
	}
	setElementIdSettings(options) {
		elementIdsOf(this.surface)?.configure(options);
	}
	proposeElementIds(unchecked) {
		return elementIdsOf(this.surface)?.propose(unchecked) ?? { rows: [] };
	}
	renameElementIds(unchecked) {
		return elementIdsOf(this.surface)?.rename(unchecked) ?? 0;
	}
	setTheme(theme) {
		this.surface.setTheme(theme);
	}
	getService(name) {
		return this.surface.getService(name);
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
	destroy() {
		this.store.dispose();
		this.surface.destroy();
	}
};
_BpmnDesigner = BpmnDesigner;
designerOver = (surface, options) => initOrTeardown(() => new _BpmnDesigner(surface, options), (designer) => designer.attach());
// ../../packages/bpmn-modeler/src/composition/presets/createDesignerFrom.ts
async function createDesignerFrom(container, options, features) {
	requireOneKeyPerModdlePrefix(features);
	const designer = await bpmnDesignerOver(await createSurface(container, {
		base: Modeler,
		features,
		plugins: options.plugins,
		extraRoots: [options.propertiesPanel.parent],
		theme: options.theme,
		reportMissingEngineModdle: false,
		onWarning: options.onWarning,
		onError: options.onError
	}), options);
	return initOrTeardown(() => designer, () => {
		if (options.locale) i18n$1.setLanguage(options.locale);
	});
}
// ../../packages/bpmn-modeler/src/composition/presets/designerFeatures.ts
function lintFeature(options) {
	return lint({
		linting: options.linting,
		mode: "design",
		onLintResults: options.onLintResults,
		onLintingToggled: options.onLintingToggled,
		nudgeWhenOmitted: false
	});
}
function designerFeatures(container, options, capabilities) {
	return [
		i18n(),
		neutralPanel(),
		propertiesPanel({
			parent: options.propertiesPanel.parent,
			feelPopupContainer: container
		}),
		createAppendAnything(),
		appendMenu(),
		popupMenuAnnotations(),
		flowNavigation(),
		layout(),
		elementIds(),
		minimap({ open: false }),
		tokenSimulation(),
		lintFeature(options),
		...capabilities,
		nativeCopyPaste(),
		...options.clipboard ? [clipboard(options.clipboard)] : [],
		callerFeature(options)
	];
}
// src/adapter/out/designFeatures.ts
function createDesignModeler(container, options) {
	return createDesignerFrom(container, options, designerFeatures(container, options, []));
}
export { createDesignModeler };
