/**
 * Safely evaluates a mathematical expression string.
 * Supports: +, -, *, /, parentheses, decimals, and chained operations.
 * Returns a number rounded to 8 decimal places to avoid floating-point artifacts.
 * Returns null for invalid/empty expressions.
 */

// eslint-disable-next-line no-new-func
const safeEvaluate = (expression) => {
  // Convert display symbols to evaluable operators
  const normalized = expression
    .replace(/×/g, '*')
    .replace(/÷/g, '/');
  // Only allow digits, operators, parentheses, dots, spaces
  const sanitized = normalized.replace(/\s/g, '');
  if (!/^[0-9+\-*/().]+$/.test(sanitized)) {
    return null;
  }

  try {
    // eslint-disable-next-line no-new-func
    const result = new Function(`return ${sanitized}`)();
    if (typeof result !== 'number' || !isFinite(result)) {
      return null;
    }
    return Math.round(result * 100000000) / 100000000;
  } catch {
    return null;
  }
};

/**
 * Formats a number for display.
 * Removes trailing zeros after decimal point.
 */
const formatResult = (num) => {
  if (num === null || num === undefined || isNaN(num)) {
    return 'Error';
  }
  // Zero is a special case
  if (num === 0) {
    return '0';
  }
  // Handle very large or very small numbers
  if (Math.abs(num) >= 1000000000 || Math.abs(num) < 0.0000001) {
    return num.toExponential(4);
  }
  // Remove trailing zeros after decimal point
  return String(num).replace(/\.?0+$/, '');
};

export { safeEvaluate, formatResult };
