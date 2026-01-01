## 2025-05-18 - [Accessible File Upload]
**Learning:** File inputs nested inside buttons cause invalid HTML and accessibility issues for screen readers. Using a hidden input triggered by a button click via ref separates concerns and improves accessibility.
**Action:** Always use the hidden input + visible button pattern for file uploads, using `useRef` to bridge the interaction.
