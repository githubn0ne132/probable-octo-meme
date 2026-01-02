## 2026-01-02 - [Accessible File Upload Pattern]
**Learning:** Nesting interactive elements like `<input type="file">` inside a `<button>` is invalid HTML and confuses screen readers. The button label often conflicts with the file input's accessible name.
**Action:** Use a hidden file input triggered programmatically via a React `ref` when the visible button is clicked. Ensure the hidden input has `tabIndex={-1}` and `aria-hidden="true"` to prevent keyboard focus issues.
