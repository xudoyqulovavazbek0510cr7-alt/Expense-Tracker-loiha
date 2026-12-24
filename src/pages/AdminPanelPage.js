import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowLeftRight,
  Ban,
  BarChart3,
  CheckCircle2,
  Database,
  Download,
  Eye,
  LayoutDashboard,
  Plus,
  Settings,
  Shield,
  Target,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { calculateSummary } from '../utils/calculations';
import { formatCurrency, formatDateLabel } from '../utils/formatters';
import {
  loadGoals,
  loadTransactions,
  loadUsers,
  saveTransactions,
  saveUsers,
} from '../utils/storage';

const ADMIN_COPY = {
  uz: {
    tabOverview: 'Umumiy',
    tabUsers: 'Foydalanuvchilar',
    tabTx: 'Tranzaksiyalar',
    tabSystem: 'Tizim',
    totalUsers: 'Foydalanuvchilar',
    totalTx: 'Jami tranzaksiyalar',
    totalVolume: 'Umumiy aylanma',
    totalGoals: 'Faol maqsadlar',
    totalIncome: 'Jami kirim',
    totalExpense: 'Jami chiqim',
    netBalance: 'Sof qoldiq',
    adminsCount: 'Adminlar soni',
    chartUsersTitle: 'Foydalanuvchilar bo‘yicha kirim va chiqim',
    chartRatioTitle: 'Umumiy nisbat',
    noChartData: 'Grafik uchun yetarli ma’lumot yo‘q',
    usersTitle: 'Foydalanuvchilar boshqaruvi',
    usersDesc: 'Rol, bloklash, batafsil ko‘rish va yangi foydalanuvchi qo‘shish',
    addUserBtn: 'Yangi foydalanuvchi',
    exportCsv: 'CSV eksport',
    exportJson: 'JSON eksport',
    filterAll: 'Barchasi',
    filterAdmin: 'Admin',
    filterUser: 'Foydalanuvchi',
    filterBlocked: 'Bloklangan',
    colUser: 'Foydalanuvchi',
    colJoined: 'Sana',
    colTx: 'Yozuvlar',
    colBalance: 'Balans',
    colRole: 'Rol',
    colStatus: 'Holat',
    colActions: 'Amallar',
    statusActive: 'Faol',
    statusBlocked: 'Bloklangan',
    noUsers: 'Foydalanuvchilar topilmadi',
    roleAdmin: 'Admin',
    roleUser: 'Foydalanuvchi',
    you: 'Siz',
    confirmDelete: 'O‘chirish?',
    yes: 'Ha',
    no: 'Yo‘q',
    txTitle: 'Barcha tranzaksiyalar',
    txDesc: 'Tizimdagi barcha foydalanuvchilarning kirim va chiqimlari',
    filterIncome: 'Kirim',
    filterExpense: 'Chiqim',
    colNote: 'Izoh / Kategoriya',
    colType: 'Turi',
    colAmount: 'Summa',
    noTx: 'Tranzaksiyalar topilmadi',
    systemTitle: 'Tizim boshqaruvi va zaxira nusxa',
    backupTitle: 'To‘liq zaxira nusxa (JSON)',
    backupDesc: 'Barcha foydalanuvchilar, ularning tranzaksiyalari va maqsadlarini bitta faylga yuklab oling.',
    backupBtn: 'Zaxira yuklab olish',
    statsBoxTitle: 'Tizim holati',
    statsBoxUsers: 'Ro‘yxatdan o‘tganlar',
    statsBoxBlocked: 'Bloklanganlar',
    statsBoxStorage: 'Saqlash turi',
    modalAddTitle: 'Yangi foydalanuvchi qo‘shish',
    labelName: 'Ism-familiya',
    labelEmail: 'Email',
    labelPass: 'Parol',
    labelRole: 'Rol',
    saveBtn: 'Saqlash',
    cancelBtn: 'Bekor qilish',
    modalDetailTitle: 'Foydalanuvchi ma’lumotlari',
    userGoals: 'Maqsadlar',
    userTransactions: 'Oxirgi tranzaksiyalar',
    closeBtn: 'Yopish',
    toastSaved: 'Muvaffaqiyatli saqlandi',
    toastExported: 'Fayl yuklab olindi',
  },
  ru: {
    tabOverview: 'Обзор',
    tabUsers: 'Пользователи',
    tabTx: 'Транзакции',
    tabSystem: 'Система',
    totalUsers: 'Пользователи',
    totalTx: 'Всего транзакций',
    totalVolume: 'Общий оборот',
    totalGoals: 'Активные цели',
    totalIncome: 'Общий доход',
    totalExpense: 'Общий расход',
    netBalance: 'Чистый баланс',
    adminsCount: 'Админов',
    chartUsersTitle: 'Доходы и расходы по пользователям',
    chartRatioTitle: 'Общее соотношение',
    noChartData: 'Недостаточно данных для графика',
    usersTitle: 'Управление пользователями',
    usersDesc: 'Роли, блокировка, детали и добавление пользователей',
    addUserBtn: 'Новый пользователь',
    exportCsv: 'Экспорт CSV',
    exportJson: 'Экспорт JSON',
    filterAll: 'Все',
    filterAdmin: 'Админ',
    filterUser: 'Пользователь',
    filterBlocked: 'Заблокирован',
    colUser: 'Пользователь',
    colJoined: 'Дата',
    colTx: 'Записи',
    colBalance: 'Баланс',
    colRole: 'Роль',
    colStatus: 'Статус',
    colActions: 'Действия',
    statusActive: 'Активен',
    statusBlocked: 'Заблокирован',
    noUsers: 'Пользователи не найдены',
    roleAdmin: 'Админ',
    roleUser: 'Пользователь',
    you: 'Вы',
    confirmDelete: 'Удалить?',
    yes: 'Да',
    no: 'Нет',
    txTitle: 'Все транзакции',
    txDesc: 'Все доходы и расходы пользователей системы',
    filterIncome: 'Доход',
    filterExpense: 'Расход',
    colNote: 'Примечание / Категория',
    colType: 'Тип',
    colAmount: 'Сумма',
    noTx: 'Транзакции не найдены',
    systemTitle: 'Управление системой и резервные копии',
    backupTitle: 'Полный бэкап (JSON)',
    backupDesc: 'Скачайте всех пользователей, их транзакции и цели в один файл.',
    backupBtn: 'Скачать бэкап',
    statsBoxTitle: 'Состояние системы',
    statsBoxUsers: 'Зарегистрировано',
    statsBoxBlocked: 'Заблокировано',
    statsBoxStorage: 'Тип хранения',
    modalAddTitle: 'Добавить пользователя',
    labelName: 'Имя и фамилия',
    labelEmail: 'Email',
    labelPass: 'Пароль',
    labelRole: 'Роль',
    saveBtn: 'Сохранить',
    cancelBtn: 'Отмена',
    modalDetailTitle: 'Данные пользователя',
    userGoals: 'Цели',
    userTransactions: 'Последние транзакции',
    closeBtn: 'Закрыть',
    toastSaved: 'Успешно сохранено',
    toastExported: 'Файл скачан',
  },
  en: {
    tabOverview: 'Overview',
    tabUsers: 'Users',
    tabTx: 'Transactions',
    tabSystem: 'System',
    totalUsers: 'Users',
    totalTx: 'Total Transactions',
    totalVolume: 'Total Volume',
    totalGoals: 'Active Goals',
    totalIncome: 'Total Income',
    totalExpense: 'Total Expense',
    netBalance: 'Net Balance',
    adminsCount: 'Admins',
    chartUsersTitle: 'Income vs Expense by User',
    chartRatioTitle: 'Overall Ratio',
    noChartData: 'Not enough data for chart',
    usersTitle: 'User Management',
    usersDesc: 'Manage roles, block status, details and add users',
    addUserBtn: 'Add User',
    exportCsv: 'Export CSV',
    exportJson: 'Export JSON',
    filterAll: 'All',
    filterAdmin: 'Admin',
    filterUser: 'User',
    filterBlocked: 'Blocked',
    colUser: 'User',
    colJoined: 'Joined',
    colTx: 'Records',
    colBalance: 'Balance',
    colRole: 'Role',
    colStatus: 'Status',
    colActions: 'Actions',
    statusActive: 'Active',
    statusBlocked: 'Blocked',
    noUsers: 'No users found',
    roleAdmin: 'Admin',
    roleUser: 'User',
    you: 'You',
    confirmDelete: 'Delete?',
    yes: 'Yes',
    no: 'No',
    txTitle: 'All Transactions',
    txDesc: 'Every income and expense across all users',
    filterIncome: 'Income',
    filterExpense: 'Expense',
    colNote: 'Note / Category',
    colType: 'Type',
    colAmount: 'Amount',
    noTx: 'No transactions found',
    systemTitle: 'System Controls & Backup',
    backupTitle: 'Full Backup (JSON)',
    backupDesc: 'Download all users, transactions and goals into one file.',
    backupBtn: 'Download Backup',
    statsBoxTitle: 'System Status',
    statsBoxUsers: 'Registered',
    statsBoxBlocked: 'Blocked',
    statsBoxStorage: 'Storage',
    modalAddTitle: 'Create New User',
    labelName: 'Full Name',
    labelEmail: 'Email',
    labelPass: 'Password',
    labelRole: 'Role',
    saveBtn: 'Save',
    cancelBtn: 'Cancel',
    modalDetailTitle: 'User Details',
    userGoals: 'Goals',
    userTransactions: 'Recent Transactions',
    closeBtn: 'Close',
    toastSaved: 'Saved successfully',
    toastExported: 'File downloaded',
  },
};

const downloadFile = (content, filename, mimeType) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

const AdminPanelPage = ({ searchQuery = '', currentUser, language = 'uz' }) => {
  const [users, setUsers] = useState(() => loadUsers());
  const [activeTab, setActiveTab] = useState('overview');
  const [roleFilter, setRoleFilter] = useState('all');
  const [txTypeFilter, setTxTypeFilter] = useState('all');
  const [confirmDeleteUserId, setConfirmDeleteUserId] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUserForm, setNewUserForm] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'user',
  });
  const [formError, setFormError] = useState('');
  const [toast, setToast] = useState('');

  const c = ADMIN_COPY[language] || ADMIN_COPY.uz;

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const enrichedUsers = useMemo(() => {
    return users.map((u) => {
      const tx = loadTransactions(u.id);
      const goals = loadGoals(u.id);
      const summary = calculateSummary(tx);
      return {
        ...u,
        transactions: tx,
        goals,
        txCount: tx.length,
        goalsCount: goals.length,
        summary,
      };
    });
  }, [users]);

  const allTransactions = useMemo(() => {
    const list = [];
    enrichedUsers.forEach((u) => {
      u.transactions.forEach((tx) => {
        list.push({
          ...tx,
          ownerId: u.id,
          ownerName: u.fullName,
          ownerEmail: u.email,
        });
      });
    });
    return list.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  }, [enrichedUsers]);

  const totalTx = allTransactions.length;
  const totalGoals = enrichedUsers.reduce((sum, u) => sum + u.goalsCount, 0);
  const totalIncome = enrichedUsers.reduce((sum, u) => sum + u.summary.income, 0);
  const totalExpense = enrichedUsers.reduce((sum, u) => sum + u.summary.expense, 0);
  const totalVolume = totalIncome + totalExpense;
  const netBalance = totalIncome - totalExpense;
  const adminsCount = enrichedUsers.filter((u) => u.role === 'admin').length;
  const blockedCount = enrichedUsers.filter((u) => u.blocked).length;

  const query = searchQuery.trim().toLowerCase();

  const filteredUsers = enrichedUsers.filter((u) => {
    const matchesSearch =
      !query ||
      (u.fullName || '').toLowerCase().includes(query) ||
      (u.email || '').toLowerCase().includes(query);
    if (!matchesSearch) return false;
    if (roleFilter === 'admin') return u.role === 'admin';
    if (roleFilter === 'user') return u.role !== 'admin';
    if (roleFilter === 'blocked') return Boolean(u.blocked);
    return true;
  });

  const filteredTx = allTransactions.filter((tx) => {
    const matchesSearch =
      !query ||
      (tx.ownerName || '').toLowerCase().includes(query) ||
      (tx.note || '').toLowerCase().includes(query) ||
      (tx.category || '').toLowerCase().includes(query);
    if (!matchesSearch) return false;
    if (txTypeFilter !== 'all') return tx.type === txTypeFilter;
    return true;
  });

  const barChartData = enrichedUsers.slice(0, 6).map((u) => ({
    name: (u.fullName || 'User').split(' ')[0].slice(0, 10),
    income: u.summary.income,
    expense: u.summary.expense,
  }));

  const pieChartData = [
    { name: c.filterIncome, value: totalIncome, color: '#10b981' },
    { name: c.filterExpense, value: totalExpense, color: '#f43f5e' },
  ].filter((item) => item.value > 0);

  const selectedUser = enrichedUsers.find((u) => u.id === selectedUserId) || null;

  const handleToggleRole = (id) => {
    const next = users.map((u) =>
      u.id === id ? { ...u, role: u.role === 'admin' ? 'user' : 'admin' } : u
    );
    saveUsers(next);
    setUsers(next);
    showToast(c.toastSaved);
  };

  const handleToggleBlock = (id) => {
    if (id === currentUser?.id) return;
    const next = users.map((u) =>
      u.id === id ? { ...u, blocked: !u.blocked } : u
    );
    saveUsers(next);
    setUsers(next);
    showToast(c.toastSaved);
  };

  const handleDeleteUser = (id) => {
    if (id === currentUser?.id) return;
    const next = users.filter((u) => u.id !== id);
    saveUsers(next);
    setUsers(next);
    setConfirmDeleteUserId(null);
    if (selectedUserId === id) setSelectedUserId(null);
    showToast(c.toastSaved);
  };

  const handleDeleteGlobalTx = (ownerId, txId) => {
    const current = loadTransactions(ownerId);
    const updated = current.filter((item) => item.id !== txId);
    saveTransactions(updated, ownerId);
    setUsers((prev) => [...prev]);
    showToast(c.toastSaved);
  };

  const handleAddUser = (e) => {
    e.preventDefault();
    const cleanEmail = newUserForm.email.trim().toLowerCase();
    if (newUserForm.fullName.trim().length < 2) {
      setFormError('Ism kamida 2 ta belgi bo‘lsin');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError('To‘g‘ri email kiriting');
      return;
    }
    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      setFormError('Bu email allaqachon mavjud');
      return;
    }
    if (newUserForm.password.length < 6) {
      setFormError('Parol kamida 6 ta belgi bo‘lsin');
      return;
    }

    const created = {
      id: Date.now(),
      fullName: newUserForm.fullName.trim(),
      email: cleanEmail,
      password: newUserForm.password,
      role: newUserForm.role,
      blocked: false,
      acceptedTerms: true,
      createdAt: new Date().toISOString(),
    };

    const next = [created, ...users];
    saveUsers(next);
    setUsers(next);
    setShowAddModal(false);
    setFormError('');
    setNewUserForm({ fullName: '', email: '', password: '', role: 'user' });
    showToast(c.toastSaved);
  };

  const handleExportUsersCsv = () => {
    const header = 'ID,FullName,Email,Role,Status,Transactions,Income,Expense,Balance\n';
    const rows = filteredUsers
      .map(
        (u) =>
          `${u.id},"${u.fullName}","${u.email}",${u.role || 'user'},${u.blocked ? 'blocked' : 'active'},${u.txCount},${u.summary.income},${u.summary.expense},${u.summary.balance}`
      )
      .join('\n');
    downloadFile(header + rows, 'users-report.csv', 'text/csv;charset=utf-8;');
    showToast(c.toastExported);
  };

  const handleExportFullBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      users: enrichedUsers.map((u) => ({
        id: u.id,
        fullName: u.fullName,
        email: u.email,
        role: u.role || 'user',
        blocked: Boolean(u.blocked),
        createdAt: u.createdAt,
        transactions: u.transactions,
        goals: u.goals,
      })),
    };
    downloadFile(
      JSON.stringify(payload, null, 2),
      'expense-tracker-backup.json',
      'application/json'
    );
    showToast(c.toastExported);
  };

  const handleExportTxCsv = () => {
    const header = 'User,Type,Category,Note,Date,Amount\n';
    const rows = filteredTx
      .map(
        (t) =>
          `"${t.ownerName}",${t.type},"${t.category || ''}","${t.note || ''}",${t.date || ''},${t.amount}`
      )
      .join('\n');
    downloadFile(header + rows, 'all-transactions.csv', 'text/csv;charset=utf-8;');
    showToast(c.toastExported);
  };

  const tabs = [
    { id: 'overview', label: c.tabOverview, icon: LayoutDashboard },
    { id: 'users', label: `${c.tabUsers} (${users.length})`, icon: Users },
    { id: 'transactions', label: `${c.tabTx} (${totalTx})`, icon: ArrowLeftRight },
    { id: 'system', label: c.tabSystem, icon: Settings },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all shrink-0 ${
                active
                  ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25'
                  : 'bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-5 animate-page-enter">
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

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-2xl bg-emerald-50/70 dark:bg-emerald-500/10 border border-emerald-200/70 dark:border-emerald-400/20 p-4">
              <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">{c.totalIncome}</p>
              <p className="text-base sm:text-lg font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5 truncate">
                {formatCurrency(totalIncome)}
              </p>
            </div>
            <div className="rounded-2xl bg-rose-50/70 dark:bg-rose-500/10 border border-rose-200/70 dark:border-rose-400/20 p-4">
              <p className="text-[11px] font-semibold text-rose-700 dark:text-rose-300">{c.totalExpense}</p>
              <p className="text-base sm:text-lg font-extrabold text-rose-600 dark:text-rose-400 mt-0.5 truncate">
                {formatCurrency(totalExpense)}
              </p>
            </div>
            <div className="rounded-2xl bg-sky-50/70 dark:bg-sky-500/10 border border-sky-200/70 dark:border-sky-400/20 p-4">
              <p className="text-[11px] font-semibold text-sky-700 dark:text-sky-300">{c.netBalance}</p>
              <p className="text-base sm:text-lg font-extrabold text-sky-600 dark:text-sky-400 mt-0.5 truncate">
                {formatCurrency(netBalance)}
              </p>
            </div>
            <div className="rounded-2xl bg-indigo-50/70 dark:bg-indigo-500/10 border border-indigo-200/70 dark:border-indigo-400/20 p-4">
              <p className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">{c.adminsCount}</p>
              <p className="text-base sm:text-lg font-extrabold text-indigo-600 dark:text-indigo-300 mt-0.5">
                {adminsCount}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{c.chartUsersTitle}</h3>
              </div>
              {barChartData.length === 0 ? (
                <div className="h-56 flex items-center justify-center text-xs text-slate-400">
                  {c.noChartData}
                </div>
              ) : (
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                      <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                      <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                      <Tooltip formatter={(val) => formatCurrency(val)} />
                      <Bar dataKey="income" name={c.filterIncome} fill="#10b981" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="expense" name={c.filterExpense} fill="#f43f5e" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">{c.chartRatioTitle}</h3>
              {pieChartData.length === 0 ? (
                <div className="h-56 flex items-center justify-center text-xs text-slate-400">
                  {c.noChartData}
                </div>
              ) : (
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieChartData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={52}
                        outerRadius={80}
                        paddingAngle={4}
                      >
                        {pieChartData.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(val) => formatCurrency(val)} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden animate-page-enter">
          <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{c.usersTitle}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{c.usersDesc}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleExportUsersCsv}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                {c.exportCsv}
              </button>
              <button
                type="button"
                onClick={() => {
                  setFormError('');
                  setShowAddModal(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-xs font-bold text-white shadow-sm transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                {c.addUserBtn}
              </button>
            </div>
          </div>

          <div className="px-4 sm:px-5 py-3 border-b border-slate-100 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              { id: 'all', label: c.filterAll },
              { id: 'admin', label: c.filterAdmin },
              { id: 'user', label: c.filterUser },
              { id: 'blocked', label: c.filterBlocked },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setRoleFilter(f.id)}
                className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  roleFilter === f.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {filteredUsers.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-400">{c.noUsers}</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 bg-slate-50/70 dark:bg-slate-800/40">
                    <th className="py-3 px-4 sm:px-5 font-semibold">{c.colUser}</th>
                    <th className="py-3 px-3 font-semibold hidden md:table-cell">{c.colJoined}</th>
                    <th className="py-3 px-3 font-semibold">{c.colTx}</th>
                    <th className="py-3 px-3 font-semibold">{c.colBalance}</th>
                    <th className="py-3 px-3 font-semibold">{c.colRole}</th>
                    <th className="py-3 px-3 font-semibold">{c.colStatus}</th>
                    <th className="py-3 px-4 sm:px-5 font-semibold text-right">{c.colActions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  {filteredUsers.map((u) => {
                    const isSelf = u.id === currentUser?.id;
                    const isAdmin = u.role === 'admin';
                    return (
                      <tr key={u.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                        <td className="py-3 px-4 sm:px-5">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                              {(u.fullName || 'U').charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 truncate">
                                <span className="truncate">{u.fullName}</span>
                                {isSelf && (
                                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 font-bold shrink-0">
                                    {c.you}
                                  </span>
                                )}
                              </p>
                              <p className="text-xs text-slate-400 truncate">{u.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-3 text-xs text-slate-500 dark:text-slate-400 hidden md:table-cell whitespace-nowrap">
                          {u.createdAt ? formatDateLabel(u.createdAt.split('T')[0]) : '-'}
                        </td>
                        <td className="py-3 px-3 font-semibold text-slate-700 dark:text-slate-300">
                          {u.txCount}
                        </td>
                        <td
                          className={`py-3 px-3 font-bold whitespace-nowrap ${
                            u.summary.balance >= 0
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {formatCurrency(u.summary.balance)}
                        </td>
                        <td className="py-3 px-3">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold whitespace-nowrap ${
                              isAdmin
                                ? 'bg-indigo-50 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {isAdmin ? <Shield className="w-3 h-3" /> : <UserCheck className="w-3 h-3" />}
                            {isAdmin ? c.roleAdmin : c.roleUser}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold whitespace-nowrap ${
                              u.blocked
                                ? 'bg-rose-50 dark:bg-rose-500/20 text-rose-600 dark:text-rose-300'
                                : 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                            }`}
                          >
                            {u.blocked ? c.statusBlocked : c.statusActive}
                          </span>
                        </td>
                        <td className="py-3 px-4 sm:px-5 text-right whitespace-nowrap">
                          {confirmDeleteUserId === u.id ? (
                            <div className="inline-flex items-center gap-1.5">
                              <span className="text-[11px] font-bold text-rose-500">{c.confirmDelete}</span>
                              <button
                                type="button"
                                onClick={() => handleDeleteUser(u.id)}
                                className="px-2 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-bold"
                              >
                                {c.yes}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteUserId(null)}
                                className="px-2 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-[11px] font-bold"
                              >
                                {c.no}
                              </button>
                            </div>
                          ) : (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => setSelectedUserId(u.id)}
                                className="p-1.5 text-slate-400 hover:text-sky-600 hover:bg-sky-50 dark:hover:bg-sky-500/15 rounded-lg transition-colors"
                                title={c.modalDetailTitle}
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleToggleRole(u.id)}
                                className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 rounded-lg transition-colors"
                                title={c.colRole}
                              >
                                <Shield className="w-4 h-4" />
                              </button>
                              {!isSelf && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => handleToggleBlock(u.id)}
                                    className="p-1.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-500/15 rounded-lg transition-colors"
                                    title={u.blocked ? c.statusActive : c.statusBlocked}
                                  >
                                    {u.blocked ? <CheckCircle2 className="w-4 h-4" /> : <Ban className="w-4 h-4" />}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteUserId(u.id)}
                                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/15 rounded-lg transition-colors"
                                    aria-label="Delete"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </>
                              )}
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'transactions' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden animate-page-enter">
          <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{c.txTitle}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{c.txDesc}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {['all', 'income', 'expense'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setTxTypeFilter(type)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                    txTypeFilter === type
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {type === 'all' ? c.filterAll : type === 'income' ? c.filterIncome : c.filterExpense}
                </button>
              ))}
              <button
                type="button"
                onClick={handleExportTxCsv}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                {c.exportCsv}
              </button>
            </div>
          </div>

          {filteredTx.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-400">{c.noTx}</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 bg-slate-50/70 dark:bg-slate-800/40">
                    <th className="py-3 px-4 font-semibold">{c.colUser}</th>
                    <th className="py-3 px-3 font-semibold">{c.colNote}</th>
                    <th className="py-3 px-3 font-semibold">{c.colType}</th>
                    <th className="py-3 px-3 font-semibold hidden sm:table-cell">{c.colJoined}</th>
                    <th className="py-3 px-3 font-semibold">{c.colAmount}</th>
                    <th className="py-3 px-4 font-semibold text-right">{c.colActions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  {filteredTx.map((tx) => (
                    <tr key={`${tx.ownerId}-${tx.id}`} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4">
                        <p className="font-semibold text-slate-900 dark:text-white text-xs sm:text-sm truncate max-w-[140px]">
                          {tx.ownerName}
                        </p>
                      </td>
                      <td className="py-3 px-3">
                        <p className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 truncate max-w-[180px]">
                          {tx.note || tx.category || '-'}
                        </p>
                        <p className="text-[11px] text-slate-400">{tx.category}</p>
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                            tx.type === 'income'
                              ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                              : 'bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-300'
                          }`}
                        >
                          {tx.type === 'income' ? c.filterIncome : c.filterExpense}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-xs text-slate-500 hidden sm:table-cell whitespace-nowrap">
                        {tx.date ? formatDateLabel(tx.date) : '-'}
                      </td>
                      <td
                        className={`py-3 px-3 font-bold whitespace-nowrap ${
                          tx.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {tx.type === 'income' ? '+' : '-'}
                        {formatCurrency(tx.amount)}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteGlobalTx(tx.ownerId, tx.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/15 rounded-lg transition-colors"
                          aria-label="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'system' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-page-enter">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                <Download className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{c.backupTitle}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{c.systemTitle}</p>
              </div>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{c.backupDesc}</p>
            <button
              type="button"
              onClick={handleExportFullBackup}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-bold shadow-md transition-all"
            >
              <Download className="w-4 h-4" />
              {c.backupBtn}
            </button>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">{c.statsBoxTitle}</h3>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">{c.statsBoxUsers}</span>
                <span className="font-bold text-slate-900 dark:text-white">{users.length}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">{c.adminsCount}</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-300">{adminsCount}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">{c.statsBoxBlocked}</span>
                <span className="font-bold text-rose-500">{blockedCount}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-500 dark:text-slate-400">{c.statsBoxStorage}</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">localStorage</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-md p-6 shadow-2xl space-y-4 animate-auth-enter">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-indigo-600" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{c.modalAddTitle}</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddUser} className="space-y-3">
              {formError && (
                <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-400/30 text-xs font-semibold text-rose-600 dark:text-rose-300">
                  {formError}
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  {c.labelName}
                </label>
                <input
                  type="text"
                  value={newUserForm.fullName}
                  onChange={(e) => setNewUserForm((p) => ({ ...p, fullName: e.target.value }))}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  {c.labelEmail}
                </label>
                <input
                  type="email"
                  value={newUserForm.email}
                  onChange={(e) => setNewUserForm((p) => ({ ...p, email: e.target.value }))}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  {c.labelPass}
                </label>
                <input
                  type="password"
                  value={newUserForm.password}
                  onChange={(e) => setNewUserForm((p) => ({ ...p, password: e.target.value }))}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  {c.labelRole}
                </label>
                <select
                  value={newUserForm.role}
                  onChange={(e) => setNewUserForm((p) => ({ ...p, role: e.target.value }))}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:border-indigo-500"
                >
                  <option value="user">{c.roleUser}</option>
                  <option value="admin">{c.roleAdmin}</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300"
                >
                  {c.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white"
                >
                  {c.saveBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedUser && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-lg p-6 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto animate-auth-enter">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{selectedUser.fullName}</h3>
                <p className="text-xs text-slate-400">{selectedUser.email}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedUserId(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/15">
                <p className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">{c.filterIncome}</p>
                <p className="text-xs sm:text-sm font-extrabold text-emerald-600 dark:text-emerald-400 truncate">
                  {formatCurrency(selectedUser.summary.income)}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-500/15">
                <p className="text-[10px] font-semibold text-rose-700 dark:text-rose-300">{c.filterExpense}</p>
                <p className="text-xs sm:text-sm font-extrabold text-rose-600 dark:text-rose-400 truncate">
                  {formatCurrency(selectedUser.summary.expense)}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-sky-50 dark:bg-sky-500/15">
                <p className="text-[10px] font-semibold text-sky-700 dark:text-sky-300">{c.colBalance}</p>
                <p className="text-xs sm:text-sm font-extrabold text-sky-600 dark:text-sky-400 truncate">
                  {formatCurrency(selectedUser.summary.balance)}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                {c.userTransactions} ({selectedUser.transactions.length})
              </h4>
              {selectedUser.transactions.length === 0 ? (
                <p className="text-xs text-slate-400 py-2">{c.noTx}</p>
              ) : (
                <div className="space-y-2">
                  {selectedUser.transactions.slice(0, 5).map((tx) => (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs"
                    >
                      <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                        {tx.note || tx.category}
                      </span>
                      <span
                        className={`font-bold shrink-0 ${
                          tx.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'
                        }`}
                      >
                        {tx.type === 'income' ? '+' : '-'}
                        {formatCurrency(tx.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setSelectedUserId(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white text-xs font-bold"
              >
                {c.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white text-xs font-bold shadow-xl">
          ✓ {toast}
        </div>
      )}
    </div>
  );
};

export default AdminPanelPage;
