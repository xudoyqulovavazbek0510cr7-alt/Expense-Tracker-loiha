import { getTranslations } from './translations';

export const EXPENSE_CATEGORIES = [
  { value: 'Food', label: 'Oziq-ovqat', color: '#ef4444' },
  { value: 'Transport', label: 'Transport', color: '#f97316' },
  { value: 'Bills', label: 'Kommunal & To\'lovlar', color: '#eab308' },
  { value: 'Shopping', label: 'Xaridlar', color: '#ec4899' },
  { value: 'Health', label: 'Sog\'liq', color: '#14b8a6' },
  { value: 'Entertainment', label: 'Ko\'ngilochar', color: '#8b5cf6' },
  { value: 'Education', label: 'Ta\'lim', color: '#3b82f6' },
  { value: 'Other', label: 'Boshqa', color: '#64748b' },
];

export const INCOME_CATEGORIES = [
  { value: 'Salary', label: 'Maosh', color: '#10b981' },
  { value: 'Freelance', label: 'Frilans', color: '#06b6d4' },
  { value: 'Business', label: 'Biznes', color: '#6366f1' },
  { value: 'Gift', label: 'Sovg\'a', color: '#f59e0b' },
  { value: 'Other', label: 'Boshqa', color: '#64748b' },
];

export const PERIOD_OPTIONS = [
  { value: 'daily', label: 'Kunlik' },
  { value: 'monthly', label: 'Oylik' },
  { value: 'yearly', label: 'Yillik' },
  { value: 'all', label: 'Barchasi' },
];

export const getCategoryMeta = (type, categoryValue, language = 'uz') => {
  const list = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  const found = list.find((item) => item.value === categoryValue);
  const t = getTranslations(language);
  const translatedLabel = t.categories?.[categoryValue];

  return {
    value: categoryValue,
    label: translatedLabel || found?.label || categoryValue,
    color: found?.color || '#64748b',
  };
};
