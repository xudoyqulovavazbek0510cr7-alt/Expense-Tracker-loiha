import { ArrowDownLeft, ArrowUpRight, ShieldCheck, Wallet } from 'lucide-react';
import TransactionForm from '../components/TransactionForm';
import { useLanguage } from '../context/LanguageContext';
import { formatCurrency, getTodayISO } from '../utils/formatters';

const AddTransactionPage = ({ transactions, currentBalance, onAdd }) => {
  const { t } = useLanguage();
  const today = getTodayISO();
  const todayTransactions = transactions.filter((item) => item.date === today);
  const todayIncome = todayTransactions
    .filter((item) => item.type === 'income')
    .reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  const todayExpense = todayTransactions
    .filter((item) => item.type === 'expense')
    .reduce((sum, item) => sum + (Number(item.amount) || 0), 0);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      <div className="xl:col-span-7">
        <TransactionForm onAdd={onAdd} currentBalance={currentBalance} />
      </div>

      <div className="xl:col-span-5 space-y-5">
        <div
          className={`rounded-2xl p-5 text-white shadow-md ${
            currentBalance < 0
              ? 'bg-gradient-to-br from-rose-600 to-red-700'
              : 'bg-gradient-to-br from-indigo-600 to-violet-600'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-white/85">{t.form.currentAccount}</span>
            <Wallet className="w-5 h-5 text-white/90" />
          </div>
          <p className="mt-2 text-2xl font-bold">{formatCurrency(currentBalance)}</p>
          <p className="mt-1 text-xs text-white/80">
            {currentBalance < 0 ? t.form.inDebtMsg : t.form.autoSaveMsg}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border border-emerald-100 p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">{t.form.todayIncome}</span>
              <ArrowDownLeft className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="mt-2 text-lg font-bold text-emerald-600">
              {formatCurrency(todayIncome)}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-rose-100 p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">{t.form.todayExpense}</span>
              <ArrowUpRight className="w-4 h-4 text-rose-600" />
            </div>
            <p className="mt-2 text-lg font-bold text-rose-600">
              {formatCurrency(todayExpense)}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-indigo-600" />
            <h3 className="text-sm font-bold text-slate-900">{t.form.rulesTitle}</h3>
          </div>
          <ul className="space-y-2 text-xs text-slate-600 list-disc pl-4">
            {t.form.rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AddTransactionPage;
