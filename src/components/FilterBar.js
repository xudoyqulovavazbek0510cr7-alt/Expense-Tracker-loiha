import { RotateCcw, Search } from 'lucide-react';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../constants/categories';
import { useLanguage } from '../context/LanguageContext';

const FilterBar = ({ filters, onFilterChange }) => {
  const { t } = useLanguage();
  const allCategories = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES].filter(
    (item, index, self) => self.findIndex((x) => x.value === item.value) === index
  );

  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.type !== 'all' ||
    filters.category !== 'all' ||
    (filters.sortBy && filters.sortBy !== 'date-desc');

  const handleReset = () => {
    onFilterChange({
      search: '',
      type: 'all',
      category: 'all',
      sortBy: 'date-desc',
    });
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
            placeholder={t.transactionsPage.searchPlaceholder}
            className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
          />
        </div>

        <select
          value={filters.type}
          onChange={(e) => onFilterChange({ ...filters, type: e.target.value })}
          className="px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
        >
          <option value="all">{t.transactionsPage.allTypes}</option>
          <option value="expense">{t.transactionsPage.expensesOnly}</option>
          <option value="income">{t.transactionsPage.incomesOnly}</option>
        </select>

        <select
          value={filters.category}
          onChange={(e) => onFilterChange({ ...filters, category: e.target.value })}
          className="px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
        >
          <option value="all">{t.transactionsPage.allCategories}</option>
          {allCategories.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {t.categories[cat.value] || cat.label}
            </option>
          ))}
        </select>

        <select
          value={filters.sortBy || 'date-desc'}
          onChange={(e) => onFilterChange({ ...filters, sortBy: e.target.value })}
          className="px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
        >
          <option value="date-desc">{t.transactionsPage.sortDateDesc}</option>
          <option value="date-asc">{t.transactionsPage.sortDateAsc}</option>
          <option value="amount-desc">{t.transactionsPage.sortAmountDesc}</option>
          <option value="amount-asc">{t.transactionsPage.sortAmountAsc}</option>
        </select>
      </div>

      {hasActiveFilters && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 px-2.5 py-1 rounded-lg hover:bg-indigo-50 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t.transactionsPage.resetFilters}
          </button>
        </div>
      )}
    </div>
  );
};

export default FilterBar;
