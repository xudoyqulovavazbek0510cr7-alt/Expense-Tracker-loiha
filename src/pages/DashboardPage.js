import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Database,
  Flame,
  PieChart,
  PiggyBank,
  PlusCircle,
  Target,
  TrendingUp,
} from 'lucide-react';
import BalanceCards from '../components/BalanceCards';
import HeroBanner from '../components/HeroBanner';
import { useLanguage } from '../context/LanguageContext';
import { createDemoTransactions } from '../utils/exportData';
import { formatCurrency } from '../utils/formatters';

const DashboardPage = ({
  summary,
  monthlyBudget,
  categoryBreakdown,
  transactions,
  goals,
  onNavigate,
  onImportDemo,
}) => {
  const { t } = useLanguage();
  const expenseCount = transactions.filter((item) => item.type === 'expense').length;
  const avgExpense = expenseCount > 0 ? Math.round(summary.expense / expenseCount) : 0;
  const savingsRate =
    summary.income > 0
      ? Math.max(0, Math.round(((summary.income - summary.expense) / summary.income) * 100))
      : 0;
  const topCategory = categoryBreakdown[0];
  const budgetPercent =
    monthlyBudget > 0 ? Math.min(100, Math.round((summary.expense / monthlyBudget) * 100)) : 0;
  const isOverBudget = monthlyBudget > 0 && summary.expense > monthlyBudget;

  const totalFlow = summary.income + summary.expense;
  const incomeShare = totalFlow > 0 ? Math.round((summary.income / totalFlow) * 100) : 50;
  const expenseShare = totalFlow > 0 ? 100 - incomeShare : 50;

  return (
    <div className="space-y-6">
      <HeroBanner onNavigate={onNavigate} />

      <BalanceCards summary={summary} />

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.dashboard.topExpense}</p>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
              {topCategory ? `${topCategory.label} (${topCategory.percentage}%)` : t.dashboard.noData}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <PiggyBank className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.dashboard.savingsRate}</p>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {savingsRate}% {t.dashboard.savedPercent}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
            <Activity className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.dashboard.avgExpense}</p>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
              {formatCurrency(avgExpense)}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center justify-between gap-2">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.dashboard.totalActions}</p>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {transactions.length} {t.dashboard.recordsCount}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            {transactions.length === 0 && (
              <button
                type="button"
                onClick={() => onImportDemo(createDemoTransactions())}
                className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 hover:bg-emerald-100 dark:hover:bg-emerald-500/25 text-emerald-600 dark:text-emerald-400 transition-colors"
                title={t.settingsPage.loadDemo}
              >
                <Database className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate('add')}
              className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shadow-sm"
              title={t.transactionsPage.newRecord}
            >
              <PlusCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {totalFlow > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t.dashboard.cashFlowTitle}
            </span>
            <div className="flex items-center gap-4 text-xs font-semibold">
              <span className="text-emerald-600 dark:text-emerald-400">
                {t.form.income}: {incomeShare}%
              </span>
              <span className="text-rose-600 dark:text-rose-400">
                {t.form.expense}: {expenseShare}%
              </span>
            </div>
          </div>
          <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
              style={{ width: `${incomeShare}%` }}
            />
            <div
              className="h-full bg-gradient-to-r from-rose-500 to-pink-500 transition-all duration-500"
              style={{ width: `${expenseShare}%` }}
            />
          </div>
        </div>
      )}

      {monthlyBudget > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.dashboard.budgetControl}
              </span>
              {isOverBudget && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/15 px-2 py-0.5 rounded-full">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  {t.dashboard.overLimit}
                </span>
              )}
            </div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
              {formatCurrency(summary.expense)} / {formatCurrency(monthlyBudget)} ({budgetPercent}%)
            </span>
          </div>

          <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                isOverBudget
                  ? 'bg-rose-600'
                  : budgetPercent >= 80
                  ? 'bg-amber-500'
                  : 'bg-emerald-500'
              }`}
              style={{ width: `${budgetPercent}%` }}
            />
          </div>
        </div>
      )}

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between gap-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
              <PieChart className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {t.dashboard.quickNavTitle}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.dashboard.quickNavDesc}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onNavigate('transactions')}
              className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 hover:border-indigo-400 dark:hover:border-indigo-500 hover:bg-indigo-50/40 dark:hover:bg-indigo-500/10 transition-all text-left"
            >
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {t.dashboard.txTitle}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {t.dashboard.txDesc}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('analytics')}
              className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 hover:border-indigo-400 dark:hover:border-indigo-500 hover:bg-indigo-50/40 dark:hover:bg-indigo-500/10 transition-all text-left"
            >
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {t.dashboard.chartsTitle}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {t.dashboard.chartsDesc}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('expenses')}
              className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 hover:border-rose-400 dark:hover:border-rose-500 hover:bg-rose-50/40 dark:hover:bg-rose-500/10 transition-all text-left"
            >
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {t.dashboard.expensesTitle}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {t.dashboard.expensesDesc}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('incomes')}
              className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 hover:border-emerald-400 dark:hover:border-emerald-500 hover:bg-emerald-50/40 dark:hover:bg-emerald-500/10 transition-all text-left"
            >
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {t.nav.incomes}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {t.flowPages.incomeShare}
                </p>
              </div>
              <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {t.dashboard.goalsTitle}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('budget')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700"
            >
              {t.dashboard.manage}
            </button>
          </div>

          {goals.length === 0 ? (
            <div className="py-8 text-center space-y-3">
              <p className="text-xs text-slate-400">{t.dashboard.noGoals}</p>
              <button
                type="button"
                onClick={() => onNavigate('budget')}
                className="px-3.5 py-2 text-xs font-semibold bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-500/25 rounded-xl transition-colors"
              >
                {t.dashboard.addGoal}
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              {goals.slice(0, 3).map((goal) => {
                const percent = Math.min(100, Math.round((goal.saved / goal.target) * 100));
                return (
                  <div key={goal.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                        {goal.title}
                      </span>
                      <span className="font-bold text-indigo-600 dark:text-indigo-400">
                        {percent}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-violet-600 rounded-full"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
