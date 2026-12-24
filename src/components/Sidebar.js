import { useState } from 'react';
import {
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  PieChart,
  PlusCircle,
  Settings,
  Target,
  TrendingDown,
  TrendingUp,
  Wallet,
  X,
} from 'lucide-react';
import { getTranslations } from '../constants/translations';

const Sidebar = ({
  activePage,
  onNavigate,
  isOpen,
  onClose,
  totalBalance,
  language = 'uz',
  transactionsCount = 0,
  goalsCount = 0,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const t = getTranslations(language);

  const navGroups = [
    {
      title: t.groupMain,
      items: [
        { id: 'dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
        { id: 'add', label: t.nav.add, icon: PlusCircle },
        {
          id: 'transactions',
          label: t.nav.transactions,
          icon: ArrowLeftRight,
          badge: transactionsCount > 0 ? transactionsCount : null,
        },
      ],
    },
    {
      title: t.groupFlow,
      items: [
        { id: 'expenses', label: t.nav.expenses, icon: TrendingDown },
        { id: 'incomes', label: t.nav.incomes, icon: TrendingUp },
        { id: 'analytics', label: t.nav.analytics, icon: PieChart },
      ],
    },
    {
      title: t.groupPlan,
      items: [
        {
          id: 'budget',
          label: t.nav.budget,
          icon: Target,
          badge: goalsCount > 0 ? goalsCount : null,
        },
        { id: 'settings', label: t.nav.settings, icon: Settings },
      ],
    },
  ];

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-slate-950/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 text-slate-100 flex flex-col border-r border-slate-800/80 transition-all duration-200 ease-in-out lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 shrink-0 ${
          collapsed ? 'w-[72px]' : 'w-56'
        } ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          className="hidden lg:flex absolute -right-3 top-4 z-50 w-6 h-6 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white border-2 border-slate-900 shadow-lg items-center justify-center transition-colors"
          aria-label="Sidebar o'lchamini o'zgartirish"
        >
          {collapsed ? (
            <ChevronRight className="w-3.5 h-3.5" />
          ) : (
            <ChevronLeft className="w-3.5 h-3.5" />
          )}
        </button>

        <div className="h-14 px-3.5 flex items-center justify-between border-b border-white/10">
          <div className={`flex items-center gap-2.5 min-w-0 ${collapsed ? 'mx-auto' : ''}`}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center shadow-lg shadow-indigo-500/30 shrink-0">
              <Wallet className="w-4 h-4" />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <h1 className="text-sm font-bold text-white tracking-tight truncate">
                  Expense Tracker
                </h1>
                <span className="text-[10px] text-indigo-300/80 font-medium block truncate">
                  {t.appSubtitle}
                </span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg lg:hidden"
            aria-label="Yopish"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-2.5 py-4 space-y-4 overflow-y-auto">
          {navGroups.map((group) => (
            <div key={group.title} className="space-y-1">
              {!collapsed && (
                <p className="px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400/80">
                  {group.title}
                </p>
              )}

              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    title={item.label}
                    onClick={() => {
                      onNavigate(item.id);
                      onClose();
                    }}
                    className={`w-full flex items-center ${
                      collapsed ? 'justify-center px-2' : 'justify-between px-3'
                    } py-2.5 rounded-xl text-[13px] font-medium transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/25'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className="w-4 h-4 shrink-0" />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </div>
                    {!collapsed && item.badge !== undefined && item.badge !== null && (
                      <span
                        className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
