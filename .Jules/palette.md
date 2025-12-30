## 2025-05-18 - [Accessible File Upload]
**Learning:** File inputs nested inside buttons are semantically invalid and create accessibility issues.
**Action:** Use a hidden `input type="file"` triggered by a separate visible `Button` via `ref` and `onClick`. This ensures valid HTML and proper screen reader behavior.
