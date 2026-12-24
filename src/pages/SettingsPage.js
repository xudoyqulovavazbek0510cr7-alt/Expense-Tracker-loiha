import { useState } from 'react';
import {
  Coins,
  Database,
  Download,
  FileJson,
  Globe,
  HardDrive,
  Image as ImageIcon,
  Moon,
  Printer,
  Sun,
  Trash2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  createDemoTransactions,
  exportTransactionsToCSV,
  exportTransactionsToJSON,
  exportTransactionsToPNG,
} from '../utils/exportData';
import { formatCurrency } from '../utils/formatters';

const LANGUAGES = [
  { value: 'uz', label: 'O\'zbekcha' },
  { value: 'ru', label: 'Русский' },
  { value: 'en', label: 'English' },
];

const CURRENCIES = [
  { value: 'UZS', label: 'UZS (so\'m)' },
  { value: 'USD', label: 'USD ($)' },
  { value: 'RUB', label: 'RUB (₽)' },
];

const SettingsPage = ({
  transactions,
  monthlyBudget,
  settings,
  onUpdateSettings,
  onImportDemo,
  onClearAll,
}) => {
  const [savedMsg, setSavedMsg] = useState('');
  const { t } = useLanguage();

  const showNotice = (msg) => {
    setSavedMsg(msg);
    setTimeout(() => setSavedMsg(''), 2500);
  };

  const handleLoadDemo = () => {
    onImportDemo(createDemoTransactions());
    showNotice(t.settingsPage.loadDemo);
  };

  const handleExport = (fn, label) => {
    const ok = fn(transactions);
    if (ok) {
      showNotice(label);
    }
  };

  const handleClear = () => {
    if (window.confirm(t.settingsPage.clearAll + '?')) {
      onClearAll();
      showNotice(t.settingsPage.clearAll);
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      {savedMsg && (
        <div className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-sm font-medium text-emerald-700">
          {savedMsg}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5">
            {settings.theme === 'dark' ? (
              <Moon className="w-5 h-5 text-indigo-500" />
            ) : (
              <Sun className="w-5 h-5 text-amber-500" />
            )}
            <h3 className="text-base font-bold text-slate-900">{t.settingsPage.appearance}</h3>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onUpdateSettings({ theme: 'light' })}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border text-sm font-semibold transition-all ${
                settings.theme === 'light'
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Sun className="w-4 h-4" />
              {t.settingsPage.lightMode}
            </button>

            <button
              type="button"
              onClick={() => onUpdateSettings({ theme: 'dark' })}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border text-sm font-semibold transition-all ${
                settings.theme === 'dark'
                  ? 'border-indigo-500 bg-indigo-600 text-white shadow-sm'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Moon className="w-4 h-4" />
              {t.settingsPage.darkMode}
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5">
            <Globe className="w-5 h-5 text-indigo-600" />
            <h3 className="text-base font-bold text-slate-900">{t.settingsPage.languageLabel}</h3>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.value}
                type="button"
                onClick={() => {
                  onUpdateSettings({ language: lang.value });
                  showNotice(lang.label);
                }}
                className={`px-3 py-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${
                  settings.language === lang.value
                    ? 'border-indigo-500 bg-indigo-600 text-white shadow-sm'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2.5">
          <Coins className="w-5 h-5 text-emerald-600" />
          <h3 className="text-base font-bold text-slate-900">{t.settingsPage.currencyLabel}</h3>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {CURRENCIES.map((cur) => (
            <button
              key={cur.value}
              type="button"
              onClick={() => {
                onUpdateSettings({ currency: cur.value });
                showNotice(cur.label);
              }}
              className={`px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${
                settings.currency === cur.value
                  ? 'border-emerald-500 bg-emerald-600 text-white shadow-sm'
                  : 'border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {cur.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2.5">
          <HardDrive className="w-5 h-5 text-indigo-600" />
          <h3 className="text-base font-semibold text-slate-900">{t.settingsPage.storageTitle}</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
            <p className="text-xs text-slate-500">{t.settingsPage.savedTx}</p>
            <p className="text-xl font-bold text-slate-900 mt-1">{transactions.length}</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
            <p className="text-xs text-slate-500">{t.settingsPage.monthlyLimit}</p>
            <p className="text-xl font-bold text-slate-900 mt-1">
              {monthlyBudget > 0 ? formatCurrency(monthlyBudget) : t.settingsPage.notSet}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">{t.settingsPage.exportTitle}</h3>
          <p className="text-xs text-slate-500 mt-1">{t.settingsPage.exportDesc}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            type="button"
            disabled={transactions.length === 0}
            onClick={() => handleExport(exportTransactionsToCSV, 'CSV')}
            className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Download className="w-4 h-4 text-indigo-600" />
            CSV
          </button>

          <button
            type="button"
            disabled={transactions.length === 0}
            onClick={() => handleExport(exportTransactionsToPNG, 'PNG')}
            className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ImageIcon className="w-4 h-4 text-violet-600" />
            PNG
          </button>

          <button
            type="button"
            disabled={transactions.length === 0}
            onClick={() => handleExport(exportTransactionsToJSON, 'JSON')}
            className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <FileJson className="w-4 h-4 text-emerald-600" />
            JSON
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <Printer className="w-4 h-4 text-slate-600" />
            PDF
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">{t.settingsPage.manageTitle}</h3>
          <p className="text-xs text-slate-500 mt-1">{t.settingsPage.manageDesc}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleLoadDemo}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <Database className="w-4 h-4 text-emerald-600" />
            {t.settingsPage.loadDemo}
          </button>

          <button
            type="button"
            disabled={transactions.length === 0}
            onClick={handleClear}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-rose-200 text-sm font-medium text-rose-600 hover:bg-rose-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            {t.settingsPage.clearAll}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
