/**
 * Parse query parameter value that may contain an operator
 * Examples: "<=400" -> { operator: "<=", value: 400 }
 *           ">=4.5" -> { operator: ">=", value: 4.5 }
 *           "pie" -> { operator: null, value: "pie" }
 */
function parseQueryValue(paramValue) {
  if (!paramValue || typeof paramValue !== 'string') {
    return { operator: null, value: paramValue };
  }

  const trimmed = paramValue.trim();
  
  // Check for operators at the start
  if (trimmed.startsWith('<=')) {
    return {
      operator: '<=',
      value: trimmed.substring(2).trim()
    };
  }
  if (trimmed.startsWith('>=')) {
    return {
      operator: '>=',
      value: trimmed.substring(2).trim()
    };
  }
  if (trimmed.startsWith('<')) {
    return {
      operator: '<',
      value: trimmed.substring(1).trim()
    };
  }
  if (trimmed.startsWith('>')) {
    return {
      operator: '>',
      value: trimmed.substring(1).trim()
    };
  }
  if (trimmed.startsWith('=')) {
    return {
      operator: '=',
      value: trimmed.substring(1).trim()
    };
  }

  // No operator found, return as-is
  return {
    operator: null,
    value: trimmed
  };
}

module.exports = {
  parseQueryValue
};


