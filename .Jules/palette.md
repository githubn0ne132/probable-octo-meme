## 2025-12-21 - Accessible File Uploads
**Learning:** Nesting `input type="file"` inside a button is invalid HTML and creates accessibility issues (focus, screen readers).
**Action:** Use a hidden input triggered by a ref on the button. Ensure the button has a descriptive `aria-label` and handles focus states correctly.
