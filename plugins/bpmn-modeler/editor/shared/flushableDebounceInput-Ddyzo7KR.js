import { r as createFlushableDebounceInput } from "./src-BMjhMR6_.js";
function debounceInputFactory() {
	return createFlushableDebounceInput(600);
}
var FlushableDebounceInputModule = { debounceInput: ["factory", debounceInputFactory] };
export { FlushableDebounceInputModule as t };
