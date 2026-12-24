import { useEffect, useState } from 'react';
import { setActiveCurrency } from '../utils/formatters';
import {
  loadGoals,
  loadMonthlyBudget,
  loadSettings,
  loadTransactions,
  saveGoals,
  saveMonthlyBudget,
  saveSettings,
  saveTransactions,
} from '../utils/storage';

export const useTransactions = (userId) => {
  const [transactions, setTransactions] = useState(() => loadTransactions(userId));
  const [monthlyBudget, setMonthlyBudget] = useState(() => loadMonthlyBudget(userId));
  const [goals, setGoals] = useState(() => loadGoals(userId));
  const [settings, setSettings] = useState(() => loadSettings(userId));

  useEffect(() => {
    setTransactions(loadTransactions(userId));
    setMonthlyBudget(loadMonthlyBudget(userId));
    setGoals(loadGoals(userId));
    setSettings(loadSettings(userId));
  }, [userId]);

  useEffect(() => {
    saveTransactions(transactions, userId);
  }, [transactions, userId]);

  useEffect(() => {
    saveMonthlyBudget(monthlyBudget, userId);
  }, [monthlyBudget, userId]);

  useEffect(() => {
    saveGoals(goals, userId);
  }, [goals, userId]);

  useEffect(() => {
    saveSettings(settings, userId);
    setActiveCurrency(settings.currency);
    document.documentElement.classList.toggle('dark', settings.theme === 'dark');
  }, [settings, userId]);

  const updateSettings = (patch) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const addTransaction = (data) => {
    const newTransaction = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      type: data.type,
      amount: Number(data.amount),
      category: data.category,
      date: data.date,
      note: (data.note || '').trim(),
    };
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  const updateTransaction = (id, updatedData) => {
    setTransactions((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              type: updatedData.type,
              amount: Number(updatedData.amount),
              category: updatedData.category,
              date: updatedData.date,
              note: (updatedData.note || '').trim(),
            }
          : item
      )
    );
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  };

  const importDemoTransactions = (demoList) => {
    setTransactions((prev) => [...demoList, ...prev]);
  };

  const clearAllTransactions = () => {
    setTransactions([]);
  };

  const addGoal = (goal) => {
    const newGoal = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      title: goal.title.trim(),
      target: Number(goal.target),
      saved: Number(goal.saved) || 0,
    };
    setGoals((prev) => [newGoal, ...prev]);
  };

  const contributeGoal = (id, amount) => {
    const addValue = Number(amount) || 0;
    if (addValue <= 0) {
      return;
    }
    setGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, saved: g.saved + addValue } : g))
    );
  };

  const deleteGoal = (id) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  };

  return {
    transactions,
    monthlyBudget,
    setMonthlyBudget,
    goals,
    settings,
    updateSettings,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    importDemoTransactions,
    clearAllTransactions,
    addGoal,
    contributeGoal,
    deleteGoal,
  };
};
