## 2025-05-23 - [Accessible File Upload]
**Learning:** Nesting an `<input type="file">` inside a `<button>` creates invalid HTML and confuses screen readers, as the button role conflicts with the nested interactive control.
**Action:** Use a hidden `<input>` triggered via `ref` and `onClick` on a visible `<Button>`. This preserves semantic validity and ensures proper keyboard/screen reader interaction.
