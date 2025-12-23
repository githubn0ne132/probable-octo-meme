## 2025-02-23 - Nested Interactive Elements Anti-Pattern
**Learning:** Placing an `<input type="file">` inside a `<button>` creates invalid HTML and accessibility issues. Screen readers get confused by nested interactive controls, and keyboard navigation becomes unpredictable (focus might land on the invisible input or the button).
**Action:** Use a ref to trigger the hidden file input's click method from the button's onClick handler. Keep the input as a sibling to the button.
