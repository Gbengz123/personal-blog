import { useEffect, useState } from 'react';

// A custom hook that debounces a value by a specified delay baiscally updating the value only after a certain delay.
function useDebounce(value: string, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebounced(value);
    }, delay);

    return () => clearTimeout(timeout);
  }, [value, delay]);

  return debounced;
}

export default useDebounce;
