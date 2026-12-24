import { AlertTriangle, ArrowDownLeft, ArrowUpRight, Wallet } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { formatCurrency } from '../utils/formatters';

const BalanceCards = ({ summary }) => {
  const { t } = useLanguage();
  const isInDebt = summary.balance < 0;

  return (
    <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div
        className={`rounded-2xl p-5 text-white shadow-lg transition-all hover:-translate-y-0.5 ${
          isInDebt
            ? 'bg-gradient-to-br from-rose-600 via-red-600 to-rose-700 shadow-rose-500/25'
            : 'bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-600 shadow-indigo-500/20'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-white/90">{t.balance.totalBalance}</span>
            {isInDebt && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/20 text-[11px] font-bold text-white">
                <AlertTriangle className="w-3 h-3" />
                {t.balance.inDebt}
              </span>
            )}
          </div>
          <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center">
            <Wallet className="w-5 h-5 text-white" />
          </div>
        </div>
        <p className="mt-3 text-2xl font-bold tracking-tight">
          {formatCurrency(summary.balance)}
        </p>
        <p className="mt-1 text-xs text-white/80">
          {isInDebt ? t.balance.debtDesc : t.balance.normalDesc}
        </p>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-emerald-100 dark:border-slate-800 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {t.balance.totalIncome}
          </span>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <ArrowDownLeft className="w-5 h-5" />
          </div>
        </div>
        <p className="mt-3 text-2xl font-bold text-emerald-600 dark:text-emerald-400 tracking-tight">
          {formatCurrency(summary.income)}
        </p>
        <p className="mt-1 text-xs text-slate-400">{t.balance.incomeDesc}</p>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-rose-100 dark:border-slate-800 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {t.balance.totalExpense}
          </span>
          <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center">
            <ArrowUpRight className="w-5 h-5" />
          </div>
        </div>
        <p className="mt-3 text-2xl font-bold text-rose-600 dark:text-rose-400 tracking-tight">
          {formatCurrency(summary.expense)}
        </p>
        <p className="mt-1 text-xs text-slate-400">{t.balance.expenseDesc}</p>
      </div>
    </section>
  );
};

export default BalanceCards;
