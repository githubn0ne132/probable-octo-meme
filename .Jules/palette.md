## 2025-05-23 - [Fixing Invalid HTML in Upload Component]
**Learning:** Nesting an interactive `<input type="file">` inside a `<button>` is invalid HTML and causes accessibility issues for screen readers and keyboard navigation.
**Action:** Use a hidden `<input>` triggered via a `useRef` and `onClick` handler on the visible button.
