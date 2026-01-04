## 2025-05-23 - [Accessible File Upload Pattern]

**Learning:** Nesting a hidden `<input type="file" />` inside a `<Button>` component results in invalid HTML (interactive inside interactive) and poor accessibility/keyboard navigation. The button triggers the input via click bubbling, but screen readers may not announce the file input correctly, and keyboard users might struggle to trigger it.
**Action:** Use a "Trigger + Ref" pattern:

1. Render the `<input type="file" />` as a hidden sibling (using `hidden` or `sr-only`).
2. Render a standard `<Button>` as the visible trigger.
3. Use a React `ref` on the input and an `onClick` handler on the button to programmatically call `inputRef.current.click()`.
4. Ensure the button has proper `aria-label` or text, and manage loading/error states explicitly.
