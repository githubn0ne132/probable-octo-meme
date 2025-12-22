## 2025-05-18 - Nested Interactive Elements & Feedback Loops
**Learning:** Nested interactive elements (like `<input>` inside `<button>`) cause invalid HTML and unpredictable behavior across browsers/assistive tech.
**Action:** Always decouple triggers from hidden inputs. Use `useRef` to trigger the hidden input programmatically via the visible button's `onClick` handler. Also, users need clear feedback loops (Upload -> Loading -> Success/Error) especially when toast notifications aren't available. A self-resetting button state is a lightweight alternative to global toast systems.
