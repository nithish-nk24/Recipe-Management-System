import React, { memo, useState, useEffect, useRef } from 'react';
import './FilterInput.css';

const NumericFilter = memo(({ placeholder, value: externalValue, onChange, allowDecimals = false }) => {
  const [internalValue, setInternalValue] = useState('');
  const [operator, setOperator] = useState('=');
  const inputRef = useRef(null);
  const isFocusedRef = useRef(false);

  // Parse external value (e.g., "<=400" or ">=4.5")
  useEffect(() => {
    if (externalValue && !isFocusedRef.current) {
      const operators = ['<=', '>=', '<', '>', '='];
      let parsedOp = '=';
      let parsedValue = externalValue;

      for (const op of operators) {
        if (externalValue.startsWith(op)) {
          parsedOp = op;
          parsedValue = externalValue.substring(op.length).trim();
          break;
        }
      }

      setOperator(parsedOp);
      setInternalValue(parsedValue);
    } else if (!externalValue && !isFocusedRef.current) {
      setInternalValue('');
      setOperator('=');
    }
  }, [externalValue]);

  const handleValueChange = (e) => {
    const newValue = e.target.value;
    setInternalValue(newValue);
    
    // Combine operator and value for parent
    if (newValue && newValue !== '') {
      onChange(`${operator}${newValue}`);
    } else {
      onChange('');
    }
  };

  const handleOperatorChange = (e) => {
    const newOperator = e.target.value;
    setOperator(newOperator);
    
    // Combine operator and value for parent
    if (internalValue && internalValue !== '') {
      onChange(`${newOperator}${internalValue}`);
    } else {
      onChange('');
    }
  };

  const handleFocus = () => {
    isFocusedRef.current = true;
  };

  const handleBlur = () => {
    isFocusedRef.current = false;
  };

  return (
    <div className="numeric-filter-wrapper">
      <select
        className="filter-operator"
        value={operator}
        onChange={handleOperatorChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        title="Comparison operator"
      >
        <option value="=">=</option>
        <option value=">">&gt;</option>
        <option value="<">&lt;</option>
        <option value=">=">&gt;=</option>
        <option value="<=">&lt;=</option>
      </select>
      <input
        ref={inputRef}
        type="number"
        className="filter-input filter-numeric"
        placeholder={placeholder}
        value={internalValue}
        onChange={handleValueChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        step={allowDecimals ? '0.1' : '1'}
        min="0"
      />
    </div>
  );
});

NumericFilter.displayName = 'NumericFilter';

export default NumericFilter;

