import { getCategoryMeta } from '../constants/categories';
import { calculateSummary } from './calculations';
import { formatCurrency, formatDateLabel } from './formatters';

const triggerDownload = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 1000);
};

export const exportTransactionsToCSV = (transactions) => {
  if (!transactions || transactions.length === 0) {
    return false;
  }

  const headers = ['ID', 'Tur', 'Summa', 'Kategoriya', 'Sana', 'Izoh'];
  const rows = transactions.map((item) => [
    item.id,
    item.type === 'income' ? 'Kirim' : 'Chiqim',
    item.amount,
    getCategoryMeta(item.type, item.category).label,
    item.date,
    `"${(item.note || '').replace(/"/g, '""')}"`,
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  triggerDownload(blob, `expense-tracker-${new Date().toISOString().split('T')[0]}.csv`);
  return true;
};

export const exportTransactionsToJSON = (transactions) => {
  if (!transactions || transactions.length === 0) {
    return false;
  }

  const jsonContent = JSON.stringify(transactions, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
  triggerDownload(blob, `expense-tracker-${new Date().toISOString().split('T')[0]}.json`);
  return true;
};

export const exportTransactionsToPNG = (transactions) => {
  if (!transactions || transactions.length === 0) {
    return false;
  }

  const visibleRows = transactions.slice(0, 14);
  const width = 1000;
  const headerHeight = 220;
  const rowHeight = 44;
  const height = headerHeight + visibleRows.length * rowHeight + 80;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, width, height);

  const grad = ctx.createLinearGradient(0, 0, width, 140);
  grad.addColorStop(0, '#312e81');
  grad.addColorStop(1, '#4f46e5');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, 120);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 28px system-ui, -apple-system, sans-serif';
  ctx.fillText('Expense Tracker — Moliyaviy Hisobot', 40, 58);

  ctx.fillStyle = '#c7d2fe';
  ctx.font = '14px system-ui, -apple-system, sans-serif';
  ctx.fillText(
    `Sana: ${new Date().toISOString().split('T')[0]}   |   Jami yozuvlar: ${transactions.length} ta`,
    40,
    88
  );

  const summary = calculateSummary(transactions);
  const cards = [
    { label: 'Umumiy balans', value: formatCurrency(summary.balance), color: summary.balance < 0 ? '#e11d48' : '#4f46e5' },
    { label: 'Jami kirim', value: formatCurrency(summary.income), color: '#059669' },
    { label: 'Jami chiqim', value: formatCurrency(summary.expense), color: '#e11d48' },
  ];

  cards.forEach((card, idx) => {
    const x = 40 + idx * 310;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x, 140, 290, 62);
    ctx.strokeStyle = '#e2e8f0';
    ctx.strokeRect(x, 140, 290, 62);

    ctx.fillStyle = '#64748b';
    ctx.font = '12px system-ui, -apple-system, sans-serif';
    ctx.fillText(card.label, x + 16, 162);

    ctx.fillStyle = card.color;
    ctx.font = 'bold 18px system-ui, -apple-system, sans-serif';
    ctx.fillText(card.value, x + 16, 188);
  });

  visibleRows.forEach((item, index) => {
    const y = headerHeight + index * rowHeight;
    ctx.fillStyle = index % 2 === 0 ? '#ffffff' : '#f1f5f9';
    ctx.fillRect(40, y, width - 80, rowHeight);

    const meta = getCategoryMeta(item.type, item.category);
    const isIncome = item.type === 'income';

    ctx.fillStyle = '#475569';
    ctx.font = '13px system-ui, -apple-system, sans-serif';
    ctx.fillText(formatDateLabel(item.date), 56, y + 27);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 13px system-ui, -apple-system, sans-serif';
    ctx.fillText((item.note || meta.label).slice(0, 32), 170, y + 27);

    ctx.fillStyle = '#64748b';
    ctx.font = '13px system-ui, -apple-system, sans-serif';
    ctx.fillText(meta.label, 520, y + 27);

    ctx.fillStyle = isIncome ? '#059669' : '#e11d48';
    ctx.font = 'bold 14px system-ui, -apple-system, sans-serif';
    const amountText = `${isIncome ? '+' : '-'}${formatCurrency(item.amount)}`;
    ctx.fillText(amountText, 760, y + 27);
  });

  canvas.toBlob((blob) => {
    if (blob) {
      triggerDownload(blob, `expense-tracker-${new Date().toISOString().split('T')[0]}.png`);
    }
  }, 'image/png');

  return true;
};

export const createDemoTransactions = () => {
  const today = new Date();
  const formatOffset = (daysAgo) => {
    const d = new Date(today);
    d.setDate(d.getDate() - daysAgo);
    return d.toISOString().split('T')[0];
  };

  return [
    { id: 1001, type: 'income', amount: 6500000, category: 'Salary', date: formatOffset(12), note: 'Oylik maosh' },
    { id: 1002, type: 'income', amount: 1200000, category: 'Freelance', date: formatOffset(5), note: 'Web sayt dizayni' },
    { id: 1003, type: 'expense', amount: 45000, category: 'Food', date: formatOffset(0), note: 'Tushlik' },
    { id: 1004, type: 'expense', amount: 18000, category: 'Transport', date: formatOffset(0), note: 'Taksi' },
    { id: 1005, type: 'expense', amount: 320000, category: 'Shopping', date: formatOffset(1), note: 'Kiyim-kechak' },
    { id: 1006, type: 'expense', amount: 240000, category: 'Bills', date: formatOffset(2), note: 'Internet va elektr' },
    { id: 1007, type: 'expense', amount: 150000, category: 'Food', date: formatOffset(3), note: 'Bozorlik' },
    { id: 1008, type: 'expense', amount: 95000, category: 'Health', date: formatOffset(4), note: 'Dorixona' },
    { id: 1009, type: 'expense', amount: 120000, category: 'Entertainment', date: formatOffset(6), note: 'Kino va kofe' },
    { id: 1010, type: 'expense', amount: 400000, category: 'Education', date: formatOffset(8), note: 'Kurs to\'lovi' },
  ];
};
