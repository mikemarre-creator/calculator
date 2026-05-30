# Calculator App — Improvement Plan

## Goal

Upgrade the calculator from a basic 4-operation tool into a polished, feature-rich application with better UX, keyboard support, and a more robust evaluation engine.

---

## Files to Create/Modify

| File | Action | Purpose |
|------|--------|---------|
| `src/App.js` | Modify | Add missing buttons, keyboard support, chained calculations, decimal, backspace, sign toggle, percentage |
| `src/App.css` | Modify | Add styles for new buttons, improve responsive design, add keyboard focus states |
| `src/components/numberButton.js` | Modify | Add `variant` prop for styling different button types (number, operator, utility, equals) |
| `src/utils/calculate.js` | **Create** | Extract calculation logic into a pure utility function for testability |
| `src/utils/calculate.test.js` | **Create** | Unit tests for the calculation logic |
| `public/manifest.json` | Modify | Add proper meta tags for mobile/desktop |

---

## Steps

### ✅ Step 1: Extract calculation logic into a utility — `[src/utils/calculate.js]`
- Create a pure function `safeEvaluate(expression)` that safely evaluates math expressions
- Handle decimal precision, operator chaining, and error cases
- This removes the `new Function` call from the component and makes testing possible
- **Priority: High** — foundation for everything else

### ✅ Step 2: Add missing buttons — `[src/App.js]`, `[src/components/numberButton.js]`
- **Decimal point (.)** — Enter decimal numbers like 3.14
- **Backspace (⌫)** — Delete the last character typed
- **Sign toggle (+/-)** — Flip between positive and negative
- **Percentage (%)** — Divide by 100 (e.g., 200 × 10% = 20)
- Restructure the grid to:
  ```
  | C  | +/- | %   | ÷   |
  | 1  | 2   | 3   | ×   |
  | 4  | 5   | 6   | -   |
  | 7  | 8   | 9   | +   |
  | ⌫  | 0   | .   | =   |
  ```

### ✅ Step 3: Improve button component — `[src/components/numberButton.js]`
- Add `variant` prop: `"number"`, `"operator"`, `"utility"`, `"equals"`
- Each variant gets its own color/style
- Add `aria-label` for accessibility
- Extract button styling from `App.css` into the component

### ✅ Step 4: Enable chained calculations — `[src/App.js]`
- After pressing `=`, the result becomes the first operand
- Pressing an operator continues the chain (e.g., `5 + 3 = 8 × 2 = 16`)
- Update the equation display to show the chain

### ✅ Step 5: Add keyboard support — `[src/App.js]`
- Listen for `keydown` events
- Map keys: `0-9`, `+`, `-`, `*`, `/`, `.`, `Enter` (=), `Backspace`, `Escape` (C), `Delete` (C)
- Add visible focus styles for all buttons (`:focus-visible`)

### ✅ Step 6: Persist history — `[src/App.js]`
- Save history to `localStorage`
- Restore history on page reload
- Clear history button also clears localStorage

### ✅ Step 7: Add copy-to-clipboard — `[src/App.js]`
- Click the result in the display to copy it
- Show a brief "Copied!" tooltip animation on success

### ✅ Step 8: Improve responsive design — `[src/App.css]`
- Make the calculator responsive (use `max-width` instead of fixed `width`)
- Add `@media` queries for mobile screens (400px, 320px)
- Improve touch target sizes for mobile

### ✅ Step 9: Add unit tests — `[src/utils/calculate.test.js]`
- Test basic arithmetic: `2 + 2`, `10 - 3`, `4 × 5`, `20 / 4`
- Test decimals: `1.5 + 2.3`, `0.1 + 0.2`
- Test edge cases: division by zero, empty input, invalid expressions
- Test chained operations
- **27 tests passing**

---

## Dependencies

| Step | Depends On |
|------|-----------|
| Step 2 | Step 1 (utility function) |
| Step 3 | Step 2 (new button variants) |
| Step 4 | Step 1 (utility function) |
| Step 5 | Step 2 (all buttons present) |
| Step 6 | Step 2 |
| Step 7 | Step 4 |
| Step 8 | Independent |
| Step 9 | Step 1 |

**Suggested execution order:** 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9

---

## Notes

- The current `new Function` approach works but is hard to test and has security implications. Moving to a utility function solves both.
- Keyboard support is a quick win that dramatically improves UX.
- localStorage persistence is a small change with high user satisfaction impact.
- No new dependencies are needed — everything can be done with plain React + localStorage.
