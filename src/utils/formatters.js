let activeCurrency = 'UZS';

export const setActiveCurrency = (currency) => {
  activeCurrency = currency || 'UZS';
};

export const formatCurrency = (amount) => {
  const formatted = new Intl.NumberFormat('uz-UZ').format(Number(amount) || 0);
  if (activeCurrency === 'USD') {
    return `$${formatted}`;
  }
  if (activeCurrency === 'RUB') {
    return `${formatted} ₽`;
  }
  return `${formatted} so'm`;
};

export const getTodayISO = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const formatDateLabel = (dateString) => {
  if (!dateString) {
    return '';
  }
  const [year, month, day] = dateString.split('-');
  if (!year || !month || !day) {
    return dateString;
  }
  return `${day}.${month}.${year}`;
};
