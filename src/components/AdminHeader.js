import {
  ArrowLeft,
  LogOut,
  Moon,
  Search,
  Shield,
  Sun,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const LANG_OPTIONS = [
  { value: 'uz', label: 'UZ' },
  { value: 'ru', label: 'RU' },
  { value: 'en', label: 'EN' },
];

const AdminHeader = ({
  searchQuery,
  onSearchChange,
  onLanguageChange,
  theme = 'light',
  onToggleTheme,
  onExitAdmin,
  currentUser,
  onLogout,
}) => {
  const { language, t } = useLanguage();
  const userInitial = currentUser?.fullName?.trim()?.charAt(0)?.toUpperCase() || 'A';

  return (
    <header className="sticky top-0 z-30 bg-slate-950/95 backdrop-blur-xl border-b border-slate-800/90 text-white shadow-lg shadow-slate-950/30">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 h-14 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 shrink-0">
            <Shield className="w-4 h-4 text-white" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-bold text-white tracking-tight truncate">
                {t.admin.title}
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-400/25 text-[10px] font-bold text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {t.admin.systemOnline}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <div className="relative hidden lg:flex items-center shrink-0">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.admin.searchPlaceholder}
              className="w-44 xl:w-56 pl-8 pr-7 py-1.5 text-xs bg-slate-900 border border-slate-700/80 focus:border-indigo-500 rounded-xl text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2 text-slate-400 hover:text-white"
                aria-label="Clear"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          <div className="hidden sm:inline-flex items-center gap-0.5 rounded-xl bg-slate-900 p-0.5 border border-slate-800 shrink-0">
            {LANG_OPTIONS.map((lang) => (
              <button
                key={lang.value}
                type="button"
                onClick={() => onLanguageChange(lang.value)}
                className={`px-1.5 py-1 text-[11px] font-bold rounded-lg transition-all ${
                  language === lang.value
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center rounded-xl bg-slate-900 p-0.5 border border-slate-800 shrink-0">
            <button
              type="button"
              onClick={() => theme !== 'light' && onToggleTheme()}
              className={`p-1 rounded-lg transition-all ${
                theme === 'light'
                  ? 'bg-slate-800 text-amber-400 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              aria-label="Light mode"
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => theme !== 'dark' && onToggleTheme()}
              className={`p-1 rounded-lg transition-all ${
                theme === 'dark'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              aria-label="Dark mode"
            >
              <Moon className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-100 transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{t.admin.backToApp}</span>
          </button>

          {currentUser && (
            <div className="flex items-center gap-1.5 pl-1.5 border-l border-slate-800 shrink-0">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                {userInitial}
              </div>
              <button
                type="button"
                onClick={onLogout}
                title={t.header.logout}
                className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-900 rounded-lg transition-colors"
                aria-label="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="lg:hidden px-3 pb-2.5 flex items-center gap-2 border-t border-slate-800/70 pt-2">
        <div className="relative flex-1 min-w-0">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.admin.searchPlaceholder}
            className="w-full pl-8 pr-7 py-1.5 text-xs bg-slate-900 border border-slate-700/80 focus:border-indigo-500 rounded-xl text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              aria-label="Clear"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        <div className="sm:hidden inline-flex items-center gap-0.5 rounded-xl bg-slate-900 p-0.5 border border-slate-800 shrink-0">
          {LANG_OPTIONS.map((lang) => (
            <button
              key={lang.value}
              type="button"
              onClick={() => onLanguageChange(lang.value)}
              className={`px-1.5 py-1 text-[10px] font-bold rounded-lg transition-all ${
                language === lang.value
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
