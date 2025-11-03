import React, { memo, useState, useEffect, useRef } from 'react';
import './FilterInput.css';

const FilterInput = memo(({ placeholder, value: externalValue, onChange }) => {
  const [internalValue, setInternalValue] = useState(externalValue);
  const inputRef = useRef(null);
  const isFocusedRef = useRef(false);

  // Sync internal value with external value when it changes from outside
  useEffect(() => {
    if (externalValue !== internalValue && !isFocusedRef.current) {
      setInternalValue(externalValue);
    }
  }, [externalValue, internalValue]);

  const handleChange = (e) => {
    const newValue = e.target.value;
    const cursorPos = e.target.selectionStart;
    setInternalValue(newValue);
    onChange(newValue);
    
    // Restore cursor position after state update
    setTimeout(() => {
      if (inputRef.current && isFocusedRef.current) {
        const newPos = Math.min(cursorPos + (newValue.length > internalValue.length ? 1 : 0), newValue.length);
        inputRef.current.setSelectionRange(newPos, newPos);
      }
    }, 0);
  };

  const handleFocus = () => {
    isFocusedRef.current = true;
  };

  const handleBlur = () => {
    isFocusedRef.current = false;
  };

  return (
    <input
      ref={inputRef}
      type="text"
      className="filter-input"
      placeholder={placeholder}
      value={internalValue}
      onChange={handleChange}
      onFocus={handleFocus}
      onBlur={handleBlur}
    />
  );
});

FilterInput.displayName = 'FilterInput';

export default FilterInput;

