/**
 * Converts a value to a number, handling NaN and invalid values
 * Returns null if the value is NaN, undefined, null, or invalid
 */
function safeParseNumber(value) {
  if (value === null || value === undefined || value === '') {
    return null;
  }
  
  const num = typeof value === 'number' ? value : parseFloat(value);
  
  if (isNaN(num) || !isFinite(num)) {
    return null;
  }
  
  return num;
}

/**
 * Converts a value to an integer, handling NaN and invalid values
 * Returns null if the value is NaN, undefined, null, or invalid
 */
function safeParseInt(value) {
  if (value === null || value === undefined || value === '') {
    return null;
  }
  
  const num = typeof value === 'number' ? value : parseInt(value);
  
  if (isNaN(num) || !isFinite(num)) {
    return null;
  }
  
  return num;
}

module.exports = {
  safeParseNumber,
  safeParseInt
};


