## 2025-12-25 - Invisible File Input Overlay
**Learning:** Using an opacity-0 file input overlay on a button creates accessibility issues because the focus ring is often invisible (it's on the invisible input) and the screen reader experience is confusing.
**Action:** Use a hidden file input (display: none or visually hidden) and trigger it programmatically via a ref when the visible button is clicked. This ensures the visible button receives focus and handles keyboard interaction.
