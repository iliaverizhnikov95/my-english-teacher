import { useRef, useEffect } from "react";

export function useTimer() {
  const timerRef = useRef(null);

  const delay = (fn, ms) => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(fn, ms);
  };

  const cancel = () => {
    clearTimeout(timerRef.current);
  };

  useEffect(() => {
    return () => clearTimeout(timerRef.current); // cleanup on unmount
  }, []);

  return { delay, cancel };
}