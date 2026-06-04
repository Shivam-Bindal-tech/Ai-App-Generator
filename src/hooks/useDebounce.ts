import { useEffect, useState } from 'react';

/**
 * Custom React Hook to debounce a value.
 * Useful for throttling heavy operations like parsing/validation during text inputs.
 * 
 * @param value The value to debounce
 * @param delay Time in milliseconds (default: 300ms)
 * @returns The debounced value
 */
export function useDebounce<T>(value: T, delay: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
