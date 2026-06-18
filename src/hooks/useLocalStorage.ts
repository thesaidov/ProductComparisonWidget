import { useState } from "react";

export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    const saved = localStorage.getItem(key);

    return saved ? JSON.parse(saved) : initial;
  });

  const update = (newValue: T) => {
    setValue(newValue);

    localStorage.setItem(key, JSON.stringify(newValue));
  };

  return [value, update] as const;
}
