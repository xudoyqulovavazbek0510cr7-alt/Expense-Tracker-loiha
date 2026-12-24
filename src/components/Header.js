import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  ChevronDown,
  Globe,
  LogOut,
  Menu,
  Moon,
  Plus,
  Search,
  Settings,
  Shield,
  Sparkles,
  Sun,
  User,
  X,
} from 'lucide-react';
import { PERIOD_OPTIONS } from '../constants/categories';
import { useLanguage } from '../context/LanguageContext';
import { formatCurrency } from '../utils/formatters';

const LANG_OPTIONS = [
  { value: 'uz', label: 'UZ' },
  { value: 'ru', label: 'RU' },
  { value: 'en', label: 'EN' },
];

const Header = ({
  activePage,
  period,
  onPeriodChange,
  onOpenSidebar,
  onNavigate,
  searchQuery,
  onSearchChange,
  balance,
  onLanguageChange,
  theme = 'light',
  onToggleTheme,
  monthlyBudget = 0,
  expenseTotal = 0,
  currentUser,
  onLogout,
  onOpenAdmin,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const notifRef = useRef(null);
  const userMenuRef = useRef(null);

  const { language, t } = useLanguage();
  const title = t.nav[activePage] || 'Expense Tracker';
  const userInitial = currentUser?.fullName?.trim()?.charAt(0)?.toUpperCase() || 'U';

  const alerts = [];
  if (balance < 0) {
    alerts.push({
      id: 'debt',
      title: t.header.debtAlertTitle,
      desc: `${t.header.debtAlertDesc}: ${formatCurrency(balance)}`,
      tone: 'rose',
    });
  }
  if (monthlyBudget > 0 && expenseTotal > monthlyBudget) {
    alerts.push({
      id: 'budget-over',
      title: t.header.budgetAlertTitle,
      desc: `${formatCurrency(expenseTotal)} / ${formatCurrency(monthlyBudget)}`,
      tone: 'amber',
    });
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-20 bg-white/85 backdrop-blur-xl border-b border-slate-200/80 shadow-sm shadow-slate-900/5">
      <div className="px-3 sm:px-5 lg:px-6 h-14 flex items-center justify-between gap-2 overflow-visible">
        <div className="flex items-center gap-2 min-w-0 shrink-0">
          <button
            type="button"
            onClick={onOpenSidebar}
            className="p-1.5 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors lg:hidden"
            aria-label="Menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight truncate whitespace-nowrap">
              {title}
            </h2>
            <span className="hidden 2xl:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-gradient-to-r from-indigo-50 to-violet-50 text-indigo-600 border border-indigo-200/60 shrink-0">
              <Sparkles className="w-3 h-3" />
              {t.periods[period]}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <div className="relative hidden xl:flex items-center shrink-0">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (activePage !== 'transactions' && e.target.value.trim()) {
                  onNavigate('transactions');
                }
              }}
              placeholder={t.header.quickSearch}
              className="w-32 2xl:w-44 pl-8 pr-7 py-1.5 text-xs bg-slate-100/80 border border-slate-200/60 focus:border-indigo-400 focus:bg-white rounded-xl text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2 text-slate-400 hover:text-slate-600"
                aria-label="Clear"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          <div className="hidden sm:inline-flex rounded-xl bg-slate-100/90 p-0.5 border border-slate-200/70 shrink-0">
            {PERIOD_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => onPeriodChange(option.value)}
                className={`px-2 py-1 text-[11px] font-semibold rounded-lg transition-all whitespace-nowrap ${
                  period === option.value
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.periods[option.value] || option.label}
              </button>
            ))}
          </div>

          <div className="hidden md:inline-flex items-center gap-0.5 rounded-xl bg-slate-100/90 p-0.5 border border-slate-200/70 shrink-0">
            <Globe className="w-3 h-3 text-indigo-600 ml-1 mr-0.5 hidden 2xl:block" />
            {LANG_OPTIONS.map((lang) => (
              <button
                key={lang.value}
                type="button"
                onClick={() => onLanguageChange(lang.value)}
                className={`px-1.5 py-1 text-[11px] font-bold rounded-lg transition-all ${
                  language === lang.value
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center rounded-xl bg-slate-100/90 p-0.5 border border-slate-200/70 shrink-0">
            <button
              type="button"
              onClick={() => theme !== 'light' && onToggleTheme()}
              title={t.header.lightTooltip}
              className={`p-1 rounded-lg transition-all ${
                theme === 'light'
                  ? 'bg-white text-amber-500 shadow-sm'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
              aria-label="Light mode"
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => theme !== 'dark' && onToggleTheme()}
              title={t.header.darkTooltip}
              className={`p-1 rounded-lg transition-all ${
                theme === 'dark'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
              aria-label="Dark mode"
            >
              <Moon className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="relative shrink-0" ref={notifRef}>
            <button
              type="button"
              onClick={() => setShowNotifications((prev) => !prev)}
              className="relative p-1.5 rounded-xl border border-slate-200/80 bg-white hover:bg-slate-50 text-slate-600 hover:text-indigo-600 transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {alerts.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {alerts.length}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-white border border-slate-200 shadow-xl p-3 space-y-2 z-50">
                <p className="text-xs font-bold text-slate-900 px-1">{t.header.notifications}</p>
                {alerts.length === 0 ? (
                  <p className="text-xs text-slate-500 py-4 text-center">{t.header.noAlerts}</p>
                ) : (
                  alerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-2.5 rounded-xl border text-xs ${
                        alert.tone === 'rose'
                          ? 'bg-rose-50 border-rose-200 text-rose-800'
                          : 'bg-amber-50 border-amber-200 text-amber-800'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-bold">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <span>{alert.title}</span>
                      </div>
                      <p className="mt-0.5 text-[11px] opacity-90">{alert.desc}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('add')}
            className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-xs font-semibold rounded-xl shadow-md shadow-indigo-500/25 transition-all whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.header.quickNew}</span>
          </button>

          {currentUser && (
            <div className="relative shrink-0" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setShowUserMenu((prev) => !prev)}
                className="flex items-center gap-1.5 pl-1 pr-1.5 py-0.5 rounded-xl border border-slate-200/80 bg-white hover:bg-slate-50 transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {userInitial}
                </div>
                <span className="hidden 2xl:inline text-xs font-semibold text-slate-700 max-w-[90px] truncate">
                  {currentUser.fullName}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white border border-slate-200 shadow-xl p-2 space-y-1 z-50">
                  <div className="px-3 py-2 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {currentUser.fullName}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">{currentUser.email}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('profile');
                      setShowUserMenu(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                  >
                    <User className="w-4 h-4 text-indigo-600" />
                    {t.header.profile}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('settings');
                      setShowUserMenu(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                  >
                    <Settings className="w-4 h-4 text-slate-600" />
                    {t.nav.settings}
                  </button>

                  {onOpenAdmin && (
                    <button
                      type="button"
                      onClick={() => {
                        setShowUserMenu(false);
                        onOpenAdmin();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-indigo-600 hover:bg-indigo-50 transition-colors"
                    >
                      <Shield className="w-4 h-4" />
                      {t.admin.openAdmin}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setShowUserMenu(false);
                      onLogout();
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    {t.header.logout}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="md:hidden px-3 pb-2.5 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar border-t border-slate-100/80 dark:border-slate-800/80 pt-2">
        <div className="sm:hidden inline-flex rounded-xl bg-slate-100/90 p-0.5 border border-slate-200/70 shrink-0">
          {PERIOD_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => onPeriodChange(option.value)}
              className={`px-2 py-1 text-[11px] font-semibold rounded-lg transition-all whitespace-nowrap ${
                period === option.value
                  ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.periods[option.value] || option.label}
            </button>
          ))}
        </div>

        <div className="inline-flex items-center gap-0.5 rounded-xl bg-slate-100/90 p-0.5 border border-slate-200/70 shrink-0 ml-auto">
          {LANG_OPTIONS.map((lang) => (
            <button
              key={lang.value}
              type="button"
              onClick={() => onLanguageChange(lang.value)}
              className={`px-2 py-1 text-[11px] font-bold rounded-lg transition-all ${
                language === lang.value
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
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

export default Header;
