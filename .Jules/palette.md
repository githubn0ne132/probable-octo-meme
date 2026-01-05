## 2025-01-24 - File Upload Accessibility
**Learning:** Nesting an `<input type="file">` inside a `<button>` is invalid HTML and causes accessibility issues for screen readers. The browser may also behave unexpectedly with click events.
**Action:** Use a hidden `<input>` element triggered by a `ref` and `onClick` handler on the visible button. Ensure the hidden input has `aria-hidden="true"` and `tabIndex={-1}` to remove it from the accessibility tree, while the button handles the focus and label.
