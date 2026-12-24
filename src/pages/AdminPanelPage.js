import { useState } from 'react';
import {
  Activity,
  Database,
  Shield,
  Target,
  Trash2,
  UserCheck,
  Users,
} from 'lucide-react';
import { calculateSummary } from '../utils/calculations';
import { formatCurrency, formatDateLabel } from '../utils/formatters';
import {
  loadGoals,
  loadTransactions,
  loadUsers,
  saveUsers,
} from '../utils/storage';

const ADMIN_COPY = {
  uz: {
    totalUsers: 'Foydalanuvchilar',
    totalTx: 'Jami tranzaksiyalar',
    totalVolume: 'Umumiy aylanma',
    totalGoals: 'Faol maqsadlar',
    usersTitle: 'Foydalanuvchilar boshqaruvi',
    usersDesc: 'Ro\'yxatdan o\'tgan foydalanuvchilar va ularning faolligi',
    colUser: 'Foydalanuvchi',
    colJoined: 'Sana',
    colTx: 'Yozuvlar',
    colBalance: 'Balans',
    colRole: 'Rol',
    colActions: 'Amallar',
    noUsers: 'Foydalanuvchilar topilmadi',
    roleAdmin: 'Admin',
    roleUser: 'Foydalanuvchi',
    you: 'Siz',
  },
  ru: {
    totalUsers: 'Пользователи',
    totalTx: 'Всего транзакций',
    totalVolume: 'Общий оборот',
    totalGoals: 'Активные цели',
    usersTitle: 'Управление пользователями',
    usersDesc: 'Зарегистрированные пользователи и их активность',
    colUser: 'Пользователь',
    colJoined: 'Дата',
    colTx: 'Записи',
    colBalance: 'Баланс',
    colRole: 'Роль',
    colActions: 'Действия',
    noUsers: 'Пользователи не найдены',
    roleAdmin: 'Админ',
    roleUser: 'Пользователь',
    you: 'Вы',
  },
  en: {
    totalUsers: 'Users',
    totalTx: 'Total Transactions',
    totalVolume: 'Total Volume',
    totalGoals: 'Active Goals',
    usersTitle: 'User Management',
    usersDesc: 'Registered users and their activity',
    colUser: 'User',
    colJoined: 'Joined',
    colTx: 'Records',
    colBalance: 'Balance',
    colRole: 'Role',
    colActions: 'Actions',
    noUsers: 'No users found',
    roleAdmin: 'Admin',
    roleUser: 'User',
    you: 'You',
  },
};

const AdminPanelPage = ({ searchQuery = '', currentUser, language = 'uz' }) => {
  const [users, setUsers] = useState(() => loadUsers());
  const c = ADMIN_COPY[language] || ADMIN_COPY.uz;

  const enrichedUsers = users.map((u) => {
    const tx = loadTransactions(u.id);
    const goals = loadGoals(u.id);
    const summary = calculateSummary(tx);
    return {
      ...u,
      txCount: tx.length,
      goalsCount: goals.length,
      summary,
    };
  });

  const totalTx = enrichedUsers.reduce((sum, u) => sum + u.txCount, 0);
  const totalGoals = enrichedUsers.reduce((sum, u) => sum + u.goalsCount, 0);
  const totalVolume = enrichedUsers.reduce(
    (sum, u) => sum + u.summary.income + u.summary.expense,
    0
  );

  const query = searchQuery.trim().toLowerCase();
  const filteredUsers = enrichedUsers.filter(
    (u) =>
      !query ||
      (u.fullName || '').toLowerCase().includes(query) ||
      (u.email || '').toLowerCase().includes(query)
  );

  const handleToggleRole = (id) => {
    const next = users.map((u) =>
      u.id === id ? { ...u, role: u.role === 'admin' ? 'user' : 'admin' } : u
    );
    saveUsers(next);
    setUsers(next);
  };

  const handleDeleteUser = (id) => {
    if (id === currentUser?.id) {
      return;
    }
    const next = users.filter((u) => u.id !== id);
    saveUsers(next);
    setUsers(next);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">{c.totalUsers}</p>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{users.length}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">{c.totalTx}</p>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{totalTx}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
            <Database className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-slate-500 dark:text-slate-400">{c.totalVolume}</p>
            <p className="text-lg font-extrabold text-slate-900 dark:text-white truncate">
              {formatCurrency(totalVolume)}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-violet-50 dark:bg-violet-500/15 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">{c.totalGoals}</p>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{totalGoals}</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">{c.usersTitle}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{c.usersDesc}</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 text-xs font-bold">
            {filteredUsers.length}
          </span>
        </div>

        {filteredUsers.length === 0 ? (
          <div className="py-12 text-center text-sm text-slate-400">{c.noUsers}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 bg-slate-50/70 dark:bg-slate-800/40">
                  <th className="py-3 px-5 font-semibold">{c.colUser}</th>
                  <th className="py-3 px-4 font-semibold">{c.colJoined}</th>
                  <th className="py-3 px-4 font-semibold">{c.colTx}</th>
                  <th className="py-3 px-4 font-semibold">{c.colBalance}</th>
                  <th className="py-3 px-4 font-semibold">{c.colRole}</th>
                  <th className="py-3 px-5 font-semibold text-right">{c.colActions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                {filteredUsers.map((u) => {
                  const isSelf = u.id === currentUser?.id;
                  const isAdmin = u.role === 'admin';
                  return (
                    <tr key={u.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                            {(u.fullName || 'U').charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                              {u.fullName}
                              {isSelf && (
                                <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 font-bold">
                                  {c.you}
                                </span>
                              )}
                            </p>
                            <p className="text-xs text-slate-400">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-500 dark:text-slate-400">
                        {u.createdAt ? formatDateLabel(u.createdAt.split('T')[0]) : '-'}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-700 dark:text-slate-300">
                        {u.txCount}
                      </td>
                      <td
                        className={`py-3.5 px-4 font-bold ${
                          u.summary.balance >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {formatCurrency(u.summary.balance)}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                            isAdmin
                              ? 'bg-indigo-50 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {isAdmin ? <Shield className="w-3 h-3" /> : <UserCheck className="w-3 h-3" />}
                          {isAdmin ? c.roleAdmin : c.roleUser}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleToggleRole(u.id)}
                            className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                            title={c.colRole}
                          >
                            <Shield className="w-4 h-4" />
                          </button>
                          {!isSelf && (
                            <button
                              type="button"
                              onClick={() => handleDeleteUser(u.id)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                              aria-label="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanelPage;
