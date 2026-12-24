import { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  CheckSquare,
  Download,
  FileJson,
  Image as ImageIcon,
  ListFilter,
  PlusCircle,
  Printer,
  X,
} from 'lucide-react';
import FilterBar from '../components/FilterBar';
import TransactionList from '../components/TransactionList';
import { useLanguage } from '../context/LanguageContext';
import { calculateSummary } from '../utils/calculations';
import {
  exportTransactionsToCSV,
  exportTransactionsToJSON,
  exportTransactionsToPNG,
} from '../utils/exportData';
import { formatCurrency } from '../utils/formatters';

const TransactionsPage = ({
  transactions,
  filters,
  onFilterChange,
  onEdit,
  onDelete,
  onNavigate,
}) => {
  const { t } = useLanguage();
  const [selectedIds, setSelectedIds] = useState([]);
  const [exportMsg, setExportMsg] = useState('');
  const filteredSummary = calculateSummary(transactions);

  const validSelectedIds = selectedIds.filter((id) =>
    transactions.some((item) => item.id === id)
  );
  const selectedTransactions = transactions.filter((item) =>
    validSelectedIds.includes(item.id)
  );

  const handleToggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (validSelectedIds.length === transactions.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(transactions.map((item) => item.id));
    }
  };

  const handleExportSelected = (fn, label) => {
    if (selectedTransactions.length === 0) {
      return;
    }
    const ok = fn(selectedTransactions);
    if (ok) {
      setExportMsg(`${selectedTransactions.length} — ${label}`);
      setTimeout(() => setExportMsg(''), 2500);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <ListFilter className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500">{t.transactionsPage.foundCount}</p>
            <p className="text-lg font-bold text-slate-900">{transactions.length}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-emerald-100 p-4 shadow-sm flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <ArrowDownLeft className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-slate-500">{t.transactionsPage.filteredIncome}</p>
            <p className="text-lg font-bold text-emerald-600 truncate">
              {formatCurrency(filteredSummary.income)}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-rose-100 p-4 shadow-sm flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
            <ArrowUpRight className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-slate-500">{t.transactionsPage.filteredExpense}</p>
            <p className="text-lg font-bold text-rose-600 truncate">
              {formatCurrency(filteredSummary.expense)}
            </p>
          </div>
        </div>
      </div>

      {exportMsg && (
        <div className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border bg-emerald-50 border-emerald-200 text-emerald-700">
          {exportMsg}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-200 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-slate-900">{t.transactionsPage.allTitle}</h3>
              <p className="text-xs text-slate-500 mt-0.5">{t.transactionsPage.selectHint}</p>
            </div>

            <div className="flex items-center gap-2">
              {transactions.length > 0 && (
                <button
                  type="button"
                  onClick={handleSelectAll}
                  className="inline-flex items-center gap-1.5 px-3 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-xl transition-colors"
                >
                  <CheckSquare className="w-3.5 h-3.5 text-indigo-600" />
                  {validSelectedIds.length === transactions.length
                    ? t.transactionsPage.deselectAll
                    : t.transactionsPage.selectAll}
                </button>
              )}

              <button
                type="button"
                onClick={() => onNavigate('add')}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-sm shadow-indigo-500/20 transition-all"
              >
                <PlusCircle className="w-4 h-4" />
                {t.transactionsPage.newRecord}
              </button>
            </div>
          </div>

          <FilterBar filters={filters} onFilterChange={onFilterChange} />

          {selectedTransactions.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-indigo-50/80 border border-indigo-200">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs font-bold">
                  {selectedTransactions.length} {t.transactionsPage.selectedBadge}
                </span>
                <span className="text-xs font-medium text-indigo-900">
                  {t.transactionsPage.chooseFormat}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleExportSelected(exportTransactionsToCSV, 'CSV')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-indigo-200 hover:bg-indigo-100 text-slate-800 text-xs font-semibold rounded-xl transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-indigo-600" />
                  CSV
                </button>

                <button
                  type="button"
                  onClick={() => handleExportSelected(exportTransactionsToPNG, 'PNG')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-indigo-200 hover:bg-indigo-100 text-slate-800 text-xs font-semibold rounded-xl transition-colors"
                >
                  <ImageIcon className="w-3.5 h-3.5 text-violet-600" />
                  PNG
                </button>

                <button
                  type="button"
                  onClick={() => handleExportSelected(exportTransactionsToJSON, 'JSON')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-indigo-200 hover:bg-indigo-100 text-slate-800 text-xs font-semibold rounded-xl transition-colors"
                >
                  <FileJson className="w-3.5 h-3.5 text-emerald-600" />
                  JSON
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-indigo-200 hover:bg-indigo-100 text-slate-800 text-xs font-semibold rounded-xl transition-colors"
                >
                  <Printer className="w-3.5 h-3.5 text-slate-600" />
                  PDF
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedIds([])}
                  className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-white rounded-lg transition-colors"
                  aria-label="Clear"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        <TransactionList
          transactions={transactions}
          onEdit={onEdit}
          onDelete={onDelete}
          selectedIds={validSelectedIds}
          onToggleSelect={handleToggleSelect}
        />
      </div>
    </div>
  );
};

export default TransactionsPage;
