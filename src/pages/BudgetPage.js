import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  PiggyBank,
  Plus,
  RotateCcw,
  Save,
  Target,
  Trash2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { formatCurrency } from '../utils/formatters';

const GOAL_QUICK_AMOUNTS = [50000, 100000, 500000];

const BudgetPage = ({
  summary,
  monthlyBudget,
  onSaveBudget,
  goals,
  onAddGoal,
  onContributeGoal,
  onDeleteGoal,
}) => {
  const { t } = useLanguage();
  const [budgetInput, setBudgetInput] = useState(monthlyBudget ? String(monthlyBudget) : '');
  const [budgetMsg, setBudgetMsg] = useState('');
  const [goalTitle, setGoalTitle] = useState('');
  const [goalTarget, setGoalTarget] = useState('');
  const [goalError, setGoalError] = useState('');
  const [contributionInputs, setContributionInputs] = useState({});

  const remainingBudget = monthlyBudget - summary.expense;
  const budgetPercent =
    monthlyBudget > 0 ? Math.min(100, Math.round((summary.expense / monthlyBudget) * 100)) : 0;
  const isOverBudget = monthlyBudget > 0 && summary.expense > monthlyBudget;
  const dailyAllowance =
    monthlyBudget > 0 && remainingBudget > 0 ? Math.round(remainingBudget / 30) : 0;

  const totalGoalsTarget = goals.reduce((sum, g) => sum + (Number(g.target) || 0), 0);
  const totalGoalsSaved = goals.reduce((sum, g) => sum + (Number(g.saved) || 0), 0);

  const handleBudgetSubmit = (e) => {
    e.preventDefault();
    const numeric = Number(budgetInput) || 0;
    onSaveBudget(numeric > 0 ? numeric : 0);
    setBudgetMsg(t.budgetPage.saveLimit);
    setTimeout(() => setBudgetMsg(''), 2500);
  };

  const handleGoalSubmit = (e) => {
    e.preventDefault();
    if (!goalTitle.trim() || goalTitle.trim().length < 2) {
      setGoalError(t.budgetPage.goalName);
      return;
    }
    if (!Number(goalTarget) || Number(goalTarget) <= 0) {
      setGoalError(t.form.errAmount);
      return;
    }
    onAddGoal({ title: goalTitle, target: Number(goalTarget), saved: 0 });
    setGoalTitle('');
    setGoalTarget('');
    setGoalError('');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">{t.budgetPage.monthlyLimitTitle}</h3>
            <p className="text-xs text-slate-500 mt-0.5">{t.budgetPage.monthlyLimitDesc}</p>
          </div>
          {isOverBudget && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-600 text-xs font-bold">
              <AlertTriangle className="w-3.5 h-3.5" />
              {t.dashboard.overLimit}: {formatCurrency(Math.abs(remainingBudget))}
            </span>
          )}
        </div>

        <form onSubmit={handleBudgetSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="number"
            min="0"
            step="any"
            value={budgetInput}
            onChange={(e) => setBudgetInput(e.target.value)}
            placeholder="3000000"
            className="flex-1 px-4 py-2.5 text-sm font-semibold border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-sm font-semibold rounded-xl shadow-sm transition-all"
          >
            <Save className="w-4 h-4" />
            {t.budgetPage.saveLimit}
          </button>
          {monthlyBudget > 0 && (
            <button
              type="button"
              onClick={() => {
                setBudgetInput('');
                onSaveBudget(0);
              }}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium rounded-xl transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              {t.transactionsPage.cancel}
            </button>
          )}
        </form>

        {budgetMsg && <p className="text-xs font-semibold text-emerald-600">{budgetMsg}</p>}

        {monthlyBudget > 0 && (
          <div className="space-y-4 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                <p className="text-xs text-slate-500">{t.budgetPage.spent}</p>
                <p className="text-base font-bold text-rose-600 mt-0.5">
                  {formatCurrency(summary.expense)}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                <p className="text-xs text-slate-500">
                  {remainingBudget >= 0 ? t.budgetPage.remaining : t.budgetPage.overSpent}
                </p>
                <p
                  className={`text-base font-bold mt-0.5 ${
                    remainingBudget >= 0 ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  {formatCurrency(remainingBudget)}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                <p className="text-xs text-slate-500">{t.budgetPage.dailyNorm}</p>
                <p className="text-base font-bold text-indigo-600 mt-0.5">
                  {formatCurrency(dailyAllowance)}
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                <span>{t.budgetPage.progressLabel}</span>
                <span>{budgetPercent}%</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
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
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">{t.budgetPage.newGoalTitle}</h3>
              <p className="text-xs text-slate-500">{t.budgetPage.newGoalDesc}</p>
            </div>
          </div>

          <form onSubmit={handleGoalSubmit} noValidate className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.budgetPage.goalName} <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={goalTitle}
                onChange={(e) => {
                  setGoalTitle(e.target.value);
                  setGoalError('');
                }}
                placeholder="MacBook"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.budgetPage.goalTarget} <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                min="1"
                value={goalTarget}
                onChange={(e) => {
                  setGoalTarget(e.target.value);
                  setGoalError('');
                }}
                placeholder="8000000"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {goalError && <p className="text-xs font-semibold text-rose-600">{goalError}</p>}

            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-sm font-semibold rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <Plus className="w-4 h-4" />
              {t.budgetPage.addGoalBtn}
            </button>
          </form>

          {goals.length > 0 && (
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500">{t.budgetPage.totalSavedLabel}</span>
              <span className="font-bold text-indigo-600">
                {formatCurrency(totalGoalsSaved)} / {formatCurrency(totalGoalsTarget)}
              </span>
            </div>
          )}
        </div>

        <div className="lg:col-span-8 space-y-4">
          {goals.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center shadow-sm space-y-2">
              <PiggyBank className="w-10 h-10 text-indigo-300 mx-auto" />
              <p className="text-sm font-semibold text-slate-600">{t.budgetPage.noGoalsTitle}</p>
              <p className="text-xs text-slate-400">{t.budgetPage.noGoalsDesc}</p>
            </div>
          ) : (
            goals.map((goal) => {
              const percent = Math.min(100, Math.round((goal.saved / goal.target) * 100));
              const isCompleted = goal.saved >= goal.target;
              const remainingGoal = Math.max(0, goal.target - goal.saved);
              const addVal = contributionInputs[goal.id] || '';

              return (
                <div
                  key={goal.id}
                  className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-base font-bold text-slate-900">{goal.title}</h4>
                        {isCompleted && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {t.budgetPage.completed}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        {t.budgetPage.collected}:{' '}
                        <span className="font-semibold text-slate-800">{formatCurrency(goal.saved)}</span> •{' '}
                        {t.budgetPage.target}:{' '}
                        <span className="font-semibold text-slate-800">{formatCurrency(goal.target)}</span>
                        {!isCompleted && ` • ${t.budgetPage.left}: ${formatCurrency(remainingGoal)}`}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onDeleteGoal(goal.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      aria-label="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-end text-xs font-bold text-indigo-600">
                      {percent}%
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          isCompleted
                            ? 'bg-emerald-500'
                            : 'bg-gradient-to-r from-indigo-500 to-violet-600'
                        }`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>

                  {!isCompleted && (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <div className="flex gap-1.5">
                        {GOAL_QUICK_AMOUNTS.map((val) => (
                          <button
                            key={val}
                            type="button"
                            onClick={() => onContributeGoal(goal.id, val)}
                            className="px-2.5 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-700 rounded-lg transition-colors"
                          >
                            +{(val / 1000).toFixed(0)}k
                          </button>
                        ))}
                      </div>

                      <div className="flex-1 flex gap-2 min-w-[180px]">
                        <input
                          type="number"
                          min="1"
                          value={addVal}
                          onChange={(e) =>
                            setContributionInputs({ ...contributionInputs, [goal.id]: e.target.value })
                          }
                          placeholder={t.budgetPage.otherAmount}
                          className="flex-1 px-3 py-1.5 text-xs sm:text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            onContributeGoal(goal.id, addVal);
                            setContributionInputs({ ...contributionInputs, [goal.id]: '' });
                          }}
                          className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold rounded-xl transition-colors"
                        >
                          {t.budgetPage.addBtn}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default BudgetPage;
