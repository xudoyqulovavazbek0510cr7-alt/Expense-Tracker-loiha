const STORAGE_KEY = 'expense_tracker_transactions_v1';
const BUDGET_KEY = 'expense_tracker_monthly_budget_v1';
const GOALS_KEY = 'expense_tracker_goals_v1';
const SETTINGS_KEY = 'expense_tracker_settings_v1';
const USERS_KEY = 'expense_tracker_users_v1';
const CURRENT_USER_KEY = 'expense_tracker_current_user_v1';

const DEFAULT_SETTINGS = {
  theme: 'light',
  language: 'uz',
  currency: 'UZS',
};

const getScopedKey = (baseKey, userId) => {
  return userId ? `${baseKey}_${userId}` : baseKey;
};

export const loadTransactions = (userId) => {
  try {
    const raw = localStorage.getItem(getScopedKey(STORAGE_KEY, userId));
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
};

export const saveTransactions = (transactions, userId) => {
  try {
    localStorage.setItem(getScopedKey(STORAGE_KEY, userId), JSON.stringify(transactions));
  } catch (error) {
    return;
  }
};

export const loadMonthlyBudget = (userId) => {
  try {
    const raw = localStorage.getItem(getScopedKey(BUDGET_KEY, userId));
    const num = Number(raw);
    return num > 0 ? num : 0;
  } catch (error) {
    return 0;
  }
};

export const saveMonthlyBudget = (amount, userId) => {
  try {
    localStorage.setItem(getScopedKey(BUDGET_KEY, userId), String(Number(amount) || 0));
  } catch (error) {
    return;
  }
};

export const loadGoals = (userId) => {
  try {
    const raw = localStorage.getItem(getScopedKey(GOALS_KEY, userId));
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
};

export const saveGoals = (goals, userId) => {
  try {
    localStorage.setItem(getScopedKey(GOALS_KEY, userId), JSON.stringify(goals));
  } catch (error) {
    return;
  }
};

export const loadSettings = (userId) => {
  try {
    const raw = localStorage.getItem(getScopedKey(SETTINGS_KEY, userId));
    if (!raw) {
      return DEFAULT_SETTINGS;
    }
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch (error) {
    return DEFAULT_SETTINGS;
  }
};

export const saveSettings = (settings, userId) => {
  try {
    localStorage.setItem(getScopedKey(SETTINGS_KEY, userId), JSON.stringify(settings));
  } catch (error) {
    return;
  }
};

export const loadUsers = () => {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
};

export const saveUsers = (users) => {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch (error) {
    return;
  }
};

export const loadCurrentUser = () => {
  try {
    localStorage.removeItem(CURRENT_USER_KEY);
    const raw = sessionStorage.getItem(CURRENT_USER_KEY);
    if (!raw) {
      return null;
    }
    return JSON.parse(raw);
  } catch (error) {
    return null;
  }
};

export const saveCurrentUser = (user) => {
  try {
    localStorage.removeItem(CURRENT_USER_KEY);
    if (!user) {
      sessionStorage.removeItem(CURRENT_USER_KEY);
      return;
    }
    sessionStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } catch (error) {
    return;
  }
};
