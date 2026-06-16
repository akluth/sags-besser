import { useEffect, useState } from 'react';
import type { HistoryItem } from '../types';

const STORAGE_KEY = 'sags-besser-history';

export function useLocalHistory() {
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as HistoryItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(0, 10)));
  }, [history]);

  const addHistoryItem = (item: HistoryItem) => {
    setHistory((current) => [item, ...current].slice(0, 10));
  };

  const clearHistory = () => setHistory([]);

  return { history, addHistoryItem, clearHistory };
}
