import { Activity, ArrowUpRight, Flame, PlusCircle, Receipt, TrendingDown } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { getCategoryMeta } from '../constants/categories';
import { useLanguage } from '../context/LanguageContext';
import { getCategoryBreakdown } from '../utils/calculations';
import { formatCurrency, formatDateLabel } from '../utils/formatters';

const MONTH_NAMES = {
  uz: ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn', 'Iyl', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'],
  ru: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

const buildExpenseTrend = (expenses, period, language) => {
  if (period === 'daily') {
    return expenses.map((item, idx) => ({
      label: `#${idx + 1} ${(item.note || item.category).slice(0, 10)}`,
      amount: Number(item.amount) || 0,
    }));
  }

  const months = MONTH_NAMES[language] || MONTH_NAMES.uz;
  const grouped = {};
  expenses.forEach((item) => {
    if (!item.date) {
      return;
    }
    let key = item.date;
    let displayLabel = formatDateLabel(item.date);

    if (period === 'yearly') {
      key = item.date.slice(0, 7);
      const monthIdx = Number(item.date.slice(5, 7)) - 1;
      displayLabel = `${months[monthIdx] || key} ${item.date.slice(0, 4)}`;
    } else if (period === 'all') {
      key = item.date.slice(0, 4);
      displayLabel = key;
    }

    if (!grouped[key]) {
      grouped[key] = { key, label: displayLabel, amount: 0 };
    }
    grouped[key].amount += Number(item.amount) || 0;
  });

  return Object.values(grouped).sort((a, b) => a.key.localeCompare(b.key));
};

const ExpensesPage = ({ transactions, period = 'monthly', onNavigate }) => {
  const { language, t } = useLanguage();
  const expenses = transactions.filter((item) => item.type === 'expense');
  const totalExpense = expenses.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  const avgExpense = expenses.length > 0 ? Math.round(totalExpense / expenses.length) : 0;
  const breakdown = getCategoryBreakdown(expenses, 'expense', language);
  const topCategory = breakdown[0];

  const topFiveExpenses = [...expenses]
    .sort((a, b) => Number(b.amount) - Number(a.amount))
    .slice(0, 5);

  const trendData = buildExpenseTrend(expenses, period, language);
  const peakAmount = trendData.reduce((max, d) => Math.max(max, d.amount), 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-rose-600 via-red-600 to-pink-600 rounded-2xl p-6 text-white shadow-lg shadow-rose-500/20">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center">
            <TrendingDown className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-rose-100 font-medium">
              {t.periods[period]} • {t.flowPages.totalExpenses}
            </p>
            <p className="text-2xl sm:text-3xl font-bold mt-0.5">{formatCurrency(totalExpense)}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('add')}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-rose-600 hover:bg-rose-50 text-sm font-semibold rounded-xl transition-colors shadow-sm"
        >
          <PlusCircle className="w-4 h-4" />
          {t.flowPages.addExpense}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
            <Receipt className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500">{t.flowPages.expenseCount}</p>
            <p className="text-lg font-bold text-slate-900">{expenses.length}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <ArrowUpRight className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-slate-500">{t.flowPages.avgOneExpense}</p>
            <p className="text-lg font-bold text-slate-900 truncate">{formatCurrency(avgExpense)}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-slate-500">{t.flowPages.topArea}</p>
            <p className="text-lg font-bold text-slate-900 truncate">
              {topCategory ? `${topCategory.label} (${topCategory.percentage}%)` : t.dashboard.noData}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-slate-950 rounded-3xl border border-slate-800 p-5 sm:p-6 text-white shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400 flex items-center justify-center">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">{t.flowPages.expenseChartTitle}</h3>
                <span className="px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-300 text-[11px] font-bold">
                  {t.periods[period]}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {t.flowPages.peakExpense}: {formatCurrency(peakAmount)}
              </p>
            </div>
          </div>

          <div className="text-right">
            <p className="text-xs text-slate-400">{t.flowPages.periodTotal}</p>
            <p className="text-lg font-bold text-rose-400">{formatCurrency(totalExpense)}</p>
          </div>
        </div>

        {trendData.length === 0 ? (
          <div className="h-64 flex items-center justify-center text-sm text-slate-500">
            {t.flowPages.noPeriodExpenses}
          </div>
        ) : (
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="expenseTradingGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  axisLine={{ stroke: '#334155' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                  formatter={(value) => [formatCurrency(value), t.form.expense]}
                />
                <Area
                  type="monotone"
                  dataKey="amount"
                  stroke="#fb7185"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#expenseTradingGrad)"
                  activeDot={{ r: 6, fill: '#f43f5e', stroke: '#ffffff', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 mb-4">{t.flowPages.categoryShare}</h3>
          {breakdown.length === 0 ? (
            <p className="text-sm text-slate-400 py-16 text-center">{t.flowPages.noExpenses}</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={breakdown}
                      dataKey="total"
                      nameKey="label"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={3}
                      isAnimationActive={true}
                      animationDuration={1200}
                    >
                      {breakdown.map((entry) => (
                        <Cell key={entry.category} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => formatCurrency(value)} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3">
                {breakdown.map((item) => (
                  <div key={item.category} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="font-medium text-slate-700 truncate">{item.label}</span>
                      </div>
                      <span className="font-bold text-slate-900">{item.percentage}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-900">{t.flowPages.topFiveExpenses}</h3>
            <button
              type="button"
              onClick={() => onNavigate('transactions')}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
            >
              {t.flowPages.editAll}
            </button>
          </div>

          {topFiveExpenses.length === 0 ? (
            <p className="text-sm text-slate-400 py-16 text-center">{t.flowPages.noExpenses}</p>
          ) : (
            <div className="space-y-2.5">
              {topFiveExpenses.map((item, idx) => {
                const meta = getCategoryMeta('expense', item.category, language);
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-200/80 bg-slate-50/50"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xs font-bold text-slate-400 w-5">#{idx + 1}</span>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-semibold text-slate-800 truncate">
                          {item.note || meta.label}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {meta.label} • {formatDateLabel(item.date)}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-rose-600 shrink-0">
                      -{formatCurrency(item.amount)}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExpensesPage;
