"use client";

import { useState, useEffect } from "react";

export interface HistoryItem {
  id: string;
  foodId: string;
  name: string;
  isHealthy: boolean;
  accepted: boolean;
  timestamp: number;
}

export function useHistory() {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("smartbite_history");
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  const addDecision = (foodId: string, name: string, isHealthy: boolean, accepted: boolean) => {
    const newItem: HistoryItem = {
      id: Math.random().toString(36).substring(7),
      foodId,
      name,
      isHealthy,
      accepted,
      timestamp: Date.now(),
    };

    const updated = [newItem, ...history].slice(0, 10);
    setHistory(updated);
    localStorage.setItem("smartbite_history", JSON.stringify(updated));
  };

  const stats = {
    healthy: history.filter((h) => h.isHealthy).length,
    unhealthy: history.filter((h) => !h.isHealthy).length,
    recent: history.slice(0, 5),
  };

  return { history, addDecision, stats };
}
