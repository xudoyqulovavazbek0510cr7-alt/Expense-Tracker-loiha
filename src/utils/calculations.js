import { getCategoryMeta } from '../constants/categories';

export const filterTransactionsByPeriod = (transactions, period, referenceDate) => {
  if (period === 'all' || !referenceDate) {
    return transactions;
  }

  return transactions.filter((item) => {
    if (!item.date) {
      return false;
    }
    if (period === 'daily') {
      return item.date === referenceDate;
    }
    if (period === 'monthly') {
      return item.date.slice(0, 7) === referenceDate.slice(0, 7);
    }
    if (period === 'yearly') {
      return item.date.slice(0, 4) === referenceDate.slice(0, 4);
    }
    return true;
  });
};

export const filterTransactionsByCriteria = (transactions, filters) => {
  const { type, category, search, sortBy } = filters;
  const query = (search || '').trim().toLowerCase();

  const filtered = transactions.filter((item) => {
    if (type !== 'all' && item.type !== type) {
      return false;
    }
    if (category !== 'all' && item.category !== category) {
      return false;
    }
    if (query) {
      const noteMatch = (item.note || '').toLowerCase().includes(query);
      const categoryMatch = (item.category || '').toLowerCase().includes(query);
      return noteMatch || categoryMatch;
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    if (sortBy === 'date-asc') {
      return a.date.localeCompare(b.date);
    }
    if (sortBy === 'amount-desc') {
      return Number(b.amount) - Number(a.amount);
    }
    if (sortBy === 'amount-asc') {
      return Number(a.amount) - Number(b.amount);
    }
    return b.date.localeCompare(a.date);
  });
};

export const calculateSummary = (transactions) => {
  let income = 0;
  let expense = 0;

  transactions.forEach((item) => {
    const value = Number(item.amount) || 0;
    if (item.type === 'income') {
      income += value;
    } else if (item.type === 'expense') {
      expense += value;
    }
  });

  return {
    income,
    expense,
    balance: income - expense,
  };
};

export const getCategoryBreakdown = (transactions, type = 'expense', language = 'uz') => {
  const totals = {};
  let grandTotal = 0;

  transactions
    .filter((item) => item.type === type)
    .forEach((item) => {
      const value = Number(item.amount) || 0;
      totals[item.category] = (totals[item.category] || 0) + value;
      grandTotal += value;
    });

  return Object.entries(totals)
    .map(([category, total]) => {
      const meta = getCategoryMeta(type, category, language);
      return {
        category,
        label: meta.label,
        color: meta.color,
        total,
        percentage: grandTotal > 0 ? Math.round((total / grandTotal) * 100) : 0,
      };
    })
    .sort((a, b) => b.total - a.total);
};

export const getTimelineData = (transactions, period) => {
  const grouped = {};

  transactions.forEach((item) => {
    if (!item.date) {
      return;
    }
    let key = item.date;
    if (period === 'yearly') {
      key = item.date.slice(0, 7);
    } else if (period === 'all') {
      key = item.date.slice(0, 4);
    }

    if (!grouped[key]) {
      grouped[key] = { label: key, income: 0, expense: 0 };
    }

    const value = Number(item.amount) || 0;
    if (item.type === 'income') {
      grouped[key].income += value;
    } else if (item.type === 'expense') {
      grouped[key].expense += value;
    }
  });

  return Object.values(grouped).sort((a, b) => a.label.localeCompare(b.label));
};
