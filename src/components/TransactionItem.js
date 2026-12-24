import { useState } from 'react';
import { Check, CheckSquare, Pencil, Square, Trash2, X } from 'lucide-react';
import { getCategoryMeta } from '../constants/categories';
import { useLanguage } from '../context/LanguageContext';
import { formatCurrency, formatDateLabel } from '../utils/formatters';

const TransactionItem = ({
  transaction,
  onEdit,
  onDelete,
  isSelected = false,
  onToggleSelect,
}) => {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const { language, t } = useLanguage();
  const meta = getCategoryMeta(transaction.type, transaction.category, language);
  const isIncome = transaction.type === 'income';

  const handleRowClick = () => {
    if (onToggleSelect) {
      onToggleSelect(transaction.id);
    }
  };

  return (
    <div
      onClick={handleRowClick}
      className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 py-3.5 px-5 transition-colors ${
        onToggleSelect ? 'cursor-pointer' : ''
      } ${
        isSelected
          ? 'bg-indigo-50/70 border-l-4 border-l-indigo-600'
          : 'hover:bg-slate-50/80'
      }`}
    >
      <div className="flex items-center gap-3.5 min-w-0 flex-1">
        {onToggleSelect && (
          <span className="text-indigo-600 shrink-0">
            {isSelected ? (
              <CheckSquare className="w-4 h-4" />
            ) : (
              <Square className="w-4 h-4 text-slate-300" />
            )}
          </span>
        )}

        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ backgroundColor: `${meta.color}1A` }}
        >
          <span
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: meta.color }}
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold text-slate-900 truncate">
              {transaction.note || meta.label}
            </span>
            <span
              className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: `${meta.color}15`,
                color: meta.color,
              }}
            >
              {meta.label}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            {formatDateLabel(transaction.date)} • {isIncome ? t.form.income : t.form.expense}
          </p>
        </div>
      </div>

      <div
        className="flex items-center gap-3 shrink-0 ml-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <span
          className={`text-sm sm:text-base font-bold ${
            isIncome ? 'text-emerald-600' : 'text-rose-600'
          }`}
        >
          {isIncome ? '+' : '-'}
          {formatCurrency(transaction.amount)}
        </span>

        {confirmDelete ? (
          <div className="flex items-center gap-1 bg-rose-50 border border-rose-200 rounded-xl p-1">
            <button
              type="button"
              onClick={() => onDelete(transaction.id)}
              className="p-1 text-rose-600 hover:bg-rose-100 rounded-lg transition-colors"
              aria-label="Confirm"
            >
              <Check className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="p-1 text-slate-500 hover:bg-slate-200 rounded-lg transition-colors"
              aria-label="Cancel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onEdit(transaction)}
              className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
              aria-label="Edit"
            >
              <Pencil className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
              aria-label="Delete"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionItem;
