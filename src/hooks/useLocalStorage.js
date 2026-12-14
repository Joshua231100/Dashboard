import { useState, useEffect, useDebugValue } from "react";
export function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : (JSON.parse(value) ?? fallback);
  } catch {
    return fallback;
  }
}
export function usePersistValue(key, value) {
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* Storage may be blocked. */
    }
  }, [key, value]);
  useDebugValue(key);
}
export function useLocalStorage(key, fallback) {
  const [value, setValue] = useState(() => readStorage(key, fallback));
  usePersistValue(key, value);
  useDebugValue(value, (v) => `${key}: ${JSON.stringify(v)}`);
  return [value, setValue];
}
