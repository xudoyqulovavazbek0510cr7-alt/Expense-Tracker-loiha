import {
  ArrowLeft,
  Globe,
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
    <header className="sticky top-0 z-30 bg-slate-950/95 backdrop-blur-xl border-b border-slate-800 text-white shadow-lg shadow-slate-950/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 shrink-0">
            <Shield className="w-5 h-5 text-white" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="px-2 py-0.5 rounded-md bg-indigo-500/20 border border-indigo-400/30 text-[10px] font-extrabold tracking-wider text-indigo-300">
                {t.admin.badge}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {t.admin.systemOnline}
              </span>
            </div>
            <h1 className="text-base sm:text-lg font-bold text-white tracking-tight truncate mt-0.5">
              {t.admin.title}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          <div className="relative hidden md:flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.admin.searchPlaceholder}
              className="w-52 lg:w-64 pl-9 pr-8 py-1.5 text-xs sm:text-sm bg-slate-900 border border-slate-700 focus:border-indigo-500 rounded-xl text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 text-slate-400 hover:text-white"
                aria-label="Clear"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="inline-flex items-center gap-0.5 rounded-xl bg-slate-900 p-1 border border-slate-800">
            <Globe className="w-3.5 h-3.5 text-indigo-400 ml-1.5 mr-1 hidden sm:block" />
            {LANG_OPTIONS.map((lang) => (
              <button
                key={lang.value}
                type="button"
                onClick={() => onLanguageChange(lang.value)}
                className={`px-2 py-1 text-xs font-bold rounded-lg transition-all ${
                  language === lang.value
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center rounded-xl bg-slate-900 p-1 border border-slate-800">
            <button
              type="button"
              onClick={() => theme !== 'light' && onToggleTheme()}
              className={`p-1.5 rounded-lg transition-all ${
                theme === 'light'
                  ? 'bg-slate-800 text-amber-400 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              aria-label="Light mode"
            >
              <Sun className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => theme !== 'dark' && onToggleTheme()}
              className={`p-1.5 rounded-lg transition-all ${
                theme === 'dark'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              aria-label="Dark mode"
            >
              <Moon className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-100 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.admin.backToApp}</span>
          </button>

          {currentUser && (
            <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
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
    </header>
  );
};

export default AdminHeader;
