import { useEffect, useRef, useState } from "react";

export default function useDebounce(value: string | number, delay: number) {
  const [currentValue, setCurrentValue] = useState(value);
  const timeoutId = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    timeoutId.current = setTimeout(() => setCurrentValue(value), delay);

    return () => clearTimeout(timeoutId.current!);
  }, [value, delay])

  return currentValue;
}