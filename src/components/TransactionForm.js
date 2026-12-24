import { useState } from 'react';
import { AlertTriangle, Calendar, CheckCircle2, PlusCircle, RotateCcw, Zap } from 'lucide-react';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../constants/categories';
import { useLanguage } from '../context/LanguageContext';
import { formatCurrency, getTodayISO } from '../utils/formatters';

const QUICK_AMOUNTS = [10000, 25000, 50000, 100000, 500000];

const QUICK_PRESETS = [
  { key: 'lunch', type: 'expense', amount: 30000, category: 'Food', noteUz: 'Tushlik', noteRu: 'Обед', noteEn: 'Lunch' },
  { key: 'transport', type: 'expense', amount: 10000, category: 'Transport', noteUz: 'Yo\'l haqi', noteRu: 'Проезд', noteEn: 'Transport' },
  { key: 'coffee', type: 'expense', amount: 18000, category: 'Food', noteUz: 'Kofe', noteRu: 'Кофе', noteEn: 'Coffee' },
  { key: 'shopping', type: 'expense', amount: 150000, category: 'Shopping', noteUz: 'Bozorlik', noteRu: 'Покупки', noteEn: 'Shopping' },
  { key: 'salary', type: 'income', amount: 5000000, category: 'Salary', noteUz: 'Oylik maosh', noteRu: 'Зарплата', noteEn: 'Salary' },
  { key: 'freelance', type: 'income', amount: 800000, category: 'Freelance', noteUz: 'Loyiha to\'lovi', noteRu: 'Фриланс', noteEn: 'Freelance' },
];

const getYesterdayISO = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0];
};

const TransactionForm = ({ onAdd, currentBalance = 0 }) => {
  const { language, t } = useLanguage();
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0].value);
  const [date, setDate] = useState(getTodayISO());
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState({});
  const [savedNotice, setSavedNotice] = useState(false);

  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  const numericAmount = Number(amount) || 0;
  const projectedBalance = type === 'expense' ? currentBalance - numericAmount : currentBalance + numericAmount;
  const willGoNegative = type === 'expense' && numericAmount > 0 && projectedBalance < 0;

  const getPresetNote = (preset) => {
    if (language === 'ru') {
      return preset.noteRu;
    }
    if (language === 'en') {
      return preset.noteEn;
    }
    return preset.noteUz;
  };

  const clearError = (field) => {
    setErrors((prev) => {
      if (!prev[field]) {
        return prev;
      }
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleTypeChange = (nextType) => {
    setType(nextType);
    const nextList = nextType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    setCategory(nextList[0].value);
    setErrors({});
  };

  const applyQuickAmount = (value) => {
    const current = Number(amount) || 0;
    setAmount(String(current + value));
    clearError('amount');
  };

  const applyPreset = (preset) => {
    setType(preset.type);
    setAmount(String(preset.amount));
    setCategory(preset.category);
    setNote(getPresetNote(preset));
    setDate(getTodayISO());
    setErrors({});
  };

  const validate = () => {
    const nextErrors = {};
    const val = Number(amount);

    if (!amount || Number.isNaN(val) || val <= 0) {
      nextErrors.amount = t.form.errAmount;
    }
    if (!category) {
      nextErrors.category = t.form.errCategory;
    }
    if (!date) {
      nextErrors.date = t.form.errDate;
    }
    if (!note || note.trim().length < 2) {
      nextErrors.note = type === 'expense' ? t.form.errNoteExpense : t.form.errNoteIncome;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    onAdd({
      type,
      amount: Number(amount),
      category,
      date,
      note,
    });

    setAmount('');
    setNote('');
    setErrors({});
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-sm space-y-6">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-slate-900">{t.form.title}</h2>
          <p className="text-xs text-slate-500 mt-0.5">{t.form.subtitle}</p>
        </div>

        {(amount || note) && (
          <button
            type="button"
            onClick={() => {
              setAmount('');
              setNote('');
              setErrors({});
            }}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 px-2.5 py-1.5 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t.form.clear}
          </button>
        )}
      </div>

      <div>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-2.5">
          <Zap className="w-3.5 h-3.5 text-amber-500" />
          <span>{t.form.presetsTitle}</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {QUICK_PRESETS.map((preset) => (
            <button
              key={preset.key}
              type="button"
              onClick={() => applyPreset(preset)}
              className="text-left px-3 py-2 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50 transition-all"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-xs font-semibold text-slate-800">{getPresetNote(preset)}</span>
                <span
                  className={`w-2 h-2 rounded-full ${
                    preset.type === 'income' ? 'bg-emerald-500' : 'bg-rose-500'
                  }`}
                />
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">{formatCurrency(preset.amount)}</p>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-100 rounded-2xl">
          <button
            type="button"
            onClick={() => handleTypeChange('expense')}
            className={`py-2.5 text-sm font-semibold rounded-xl transition-all ${
              type === 'expense'
                ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.form.expense}
          </button>
          <button
            type="button"
            onClick={() => handleTypeChange('income')}
            className={`py-2.5 text-sm font-semibold rounded-xl transition-all ${
              type === 'income'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.form.income}
          </button>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            {t.form.amount} <span className="text-rose-500">*</span>
          </label>
          <input
            type="number"
            min="1"
            step="any"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              clearError('amount');
            }}
            placeholder="25000"
            className={`w-full px-4 py-3 text-base font-bold text-slate-900 border rounded-xl focus:outline-none focus:ring-2 transition-colors ${
              errors.amount
                ? 'border-rose-500 bg-rose-50/40 focus:ring-rose-500/20'
                : 'border-slate-200 focus:ring-indigo-500 focus:border-indigo-400'
            }`}
          />
          {errors.amount && (
            <p className="mt-1.5 text-xs font-semibold text-rose-600">{errors.amount}</p>
          )}
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {QUICK_AMOUNTS.map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => applyQuickAmount(val)}
                className="px-3 py-1 text-xs font-semibold bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-700 rounded-lg transition-colors"
              >
                +{(val / 1000).toFixed(0)}k
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-2">
            {t.form.category} <span className="text-rose-500">*</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {categories.map((cat) => {
              const isSelected = category === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => {
                    setCategory(cat.value);
                    clearError('category');
                  }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-left text-xs font-medium transition-all ${
                    isSelected
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span className="truncate">{t.categories[cat.value] || cat.label}</span>
                </button>
              );
            })}
          </div>
          {errors.category && (
            <p className="mt-1.5 text-xs font-semibold text-rose-600">{errors.category}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              {t.form.date} <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="date"
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  clearError('date');
                }}
                className={`w-full pl-9 pr-3 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 transition-colors ${
                  errors.date
                    ? 'border-rose-500 bg-rose-50/40 focus:ring-rose-500/20'
                    : 'border-slate-200 focus:ring-indigo-500'
                }`}
              />
            </div>
            {errors.date && (
              <p className="mt-1.5 text-xs font-semibold text-rose-600">{errors.date}</p>
            )}
            <div className="flex gap-2 mt-2">
              <button
                type="button"
                onClick={() => {
                  setDate(getTodayISO());
                  clearError('date');
                }}
                className="px-2.5 py-1 text-[11px] font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg"
              >
                {t.form.today}
              </button>
              <button
                type="button"
                onClick={() => {
                  setDate(getYesterdayISO());
                  clearError('date');
                }}
                className="px-2.5 py-1 text-[11px] font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg"
              >
                {t.form.yesterday}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              {type === 'expense' ? t.form.noteExpense : t.form.noteIncome}{' '}
              <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => {
                setNote(e.target.value);
                clearError('note');
              }}
              placeholder={
                type === 'expense' ? t.form.noteExpensePlaceholder : t.form.noteIncomePlaceholder
              }
              className={`w-full px-3.5 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 transition-colors ${
                errors.note
                  ? 'border-rose-500 bg-rose-50/40 focus:ring-rose-500/20'
                  : 'border-slate-200 focus:ring-indigo-500'
              }`}
            />
            {errors.note && (
              <p className="mt-1.5 text-xs font-semibold text-rose-600">{errors.note}</p>
            )}
          </div>
        </div>

        {willGoNegative && (
          <div className="flex items-start gap-2.5 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-3.5 py-2.5 rounded-xl">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              {t.form.debtWarning} ({formatCurrency(projectedBalance)}) {t.form.debtSuffix}
            </span>
          </div>
        )}

        {savedNotice && (
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{t.form.savedSuccess}</span>
          </div>
        )}

        <button
          type="submit"
          className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-sm font-semibold rounded-xl flex items-center justify-center gap-2 shadow-md shadow-indigo-500/25 transition-all"
        >
          <PlusCircle className="w-4 h-4" />
          {t.form.submitBtn}
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;
