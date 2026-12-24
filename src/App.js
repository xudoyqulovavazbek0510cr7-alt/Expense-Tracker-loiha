import { useMemo, useState } from 'react';
import AdminHeader from './components/AdminHeader';
import AdminLockModal from './components/AdminLockModal';
import EditTransactionModal from './components/EditTransactionModal';
import Footer from './components/Footer';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import TermsModal from './components/TermsModal';
import { LanguageProvider } from './context/LanguageContext';
import { useTransactions } from './hooks/useTransactions';
import AddTransactionPage from './pages/AddTransactionPage';
import AdminPanelPage from './pages/AdminPanelPage';
import AnalyticsPage from './pages/AnalyticsPage';
import AuthPage from './pages/AuthPage';
import BudgetPage from './pages/BudgetPage';
import DashboardPage from './pages/DashboardPage';
import ExpensesPage from './pages/ExpensesPage';
import IncomesPage from './pages/IncomesPage';
import LandingPage from './pages/LandingPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import TransactionsPage from './pages/TransactionsPage';
import {
  calculateSummary,
  filterTransactionsByCriteria,
  filterTransactionsByPeriod,
  getCategoryBreakdown,
  getTimelineData,
} from './utils/calculations';
import { getTodayISO } from './utils/formatters';
import { loadCurrentUser, loadUsers, saveCurrentUser, saveUsers } from './utils/storage';

function App() {
  const [currentUser, setCurrentUser] = useState(() => loadCurrentUser());

  const {
    transactions,
    monthlyBudget,
    setMonthlyBudget,
    goals,
    settings,
    updateSettings,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    importDemoTransactions,
    clearAllTransactions,
    addGoal,
    contributeGoal,
    deleteGoal,
  } = useTransactions(currentUser?.id);

  const [activePage, setActivePage] = useState('dashboard');
  const [authMode, setAuthMode] = useState(null);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [showAdminLock, setShowAdminLock] = useState(false);
  const [adminSearch, setAdminSearch] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [period, setPeriod] = useState('monthly');
  const [referenceDate, setReferenceDate] = useState(getTodayISO());
  const [filters, setFilters] = useState({
    search: '',
    type: 'all',
    category: 'all',
    sortBy: 'date-desc',
  });
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [showTermsModal, setShowTermsModal] = useState(false);

  const periodTransactions = useMemo(
    () => filterTransactionsByPeriod(transactions, period, referenceDate),
    [transactions, period, referenceDate]
  );

  const visibleTransactions = useMemo(
    () => filterTransactionsByCriteria(periodTransactions, filters),
    [periodTransactions, filters]
  );

  const summary = useMemo(
    () => calculateSummary(periodTransactions),
    [periodTransactions]
  );

  const totalSummary = useMemo(
    () => calculateSummary(transactions),
    [transactions]
  );

  const handleAddTransaction = (data) => {
    addTransaction(data);
    if (data.date && period !== 'all') {
      setReferenceDate(data.date);
    }
  };

  const categoryBreakdown = useMemo(
    () => getCategoryBreakdown(periodTransactions, 'expense', settings.language),
    [periodTransactions, settings.language]
  );

  const timelineData = useMemo(
    () => getTimelineData(periodTransactions, period),
    [periodTransactions, period]
  );

  const handleAuthSuccess = (user) => {
    saveCurrentUser(user);
    setCurrentUser(user);
    setAuthMode(null);
  };

  const handleLogout = () => {
    saveCurrentUser(null);
    setCurrentUser(null);
    setAuthMode(null);
    setActivePage('dashboard');
  };

  const handleUpdateProfile = (patch) => {
    if (!currentUser) {
      return;
    }
    const updatedUser = { ...currentUser, ...patch };
    const users = loadUsers().map((u) => (u.id === currentUser.id ? updatedUser : u));
    saveUsers(users);
    saveCurrentUser(updatedUser);
    setCurrentUser(updatedUser);
  };

  if (!currentUser) {
    if (!authMode) {
      return (
        <LandingPage
          language={settings.language}
          onLanguageChange={(lang) => updateSettings({ language: lang })}
          theme={settings.theme}
          onToggleTheme={() =>
            updateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' })
          }
          onOpenAuth={(mode) => setAuthMode(mode)}
        />
      );
    }

    return (
      <AuthPage
        initialMode={authMode}
        onBack={() => setAuthMode(null)}
        onAuthSuccess={handleAuthSuccess}
      />
    );
  }

  if (isAdminMode) {
    return (
      <LanguageProvider language={settings.language}>
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
          <AdminHeader
            searchQuery={adminSearch}
            onSearchChange={setAdminSearch}
            onLanguageChange={(lang) => updateSettings({ language: lang })}
            theme={settings.theme}
            onToggleTheme={() =>
              updateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' })
            }
            onExitAdmin={() => setIsAdminMode(false)}
            currentUser={currentUser}
            onLogout={() => {
              setIsAdminMode(false);
              handleLogout();
            }}
          />

          <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
            <AdminPanelPage
              searchQuery={adminSearch}
              currentUser={currentUser}
              language={settings.language}
            />
          </main>
        </div>
      </LanguageProvider>
    );
  }

  const renderPage = () => {
    if (activePage === 'transactions') {
      return (
        <TransactionsPage
          transactions={visibleTransactions}
          filters={filters}
          onFilterChange={setFilters}
          onEdit={setEditingTransaction}
          onDelete={deleteTransaction}
          onNavigate={setActivePage}
        />
      );
    }

    if (activePage === 'add') {
      return (
        <AddTransactionPage
          transactions={transactions}
          currentBalance={totalSummary.balance}
          onAdd={handleAddTransaction}
        />
      );
    }

    if (activePage === 'expenses') {
      return (
        <ExpensesPage
          transactions={periodTransactions}
          period={period}
          onNavigate={setActivePage}
        />
      );
    }

    if (activePage === 'incomes') {
      return (
        <IncomesPage
          transactions={periodTransactions}
          period={period}
          onNavigate={setActivePage}
        />
      );
    }

    if (activePage === 'analytics') {
      return (
        <AnalyticsPage
          summary={summary}
          categoryBreakdown={categoryBreakdown}
          timelineData={timelineData}
          transactions={periodTransactions}
        />
      );
    }

    if (activePage === 'budget') {
      return (
        <BudgetPage
          summary={summary}
          monthlyBudget={monthlyBudget}
          onSaveBudget={setMonthlyBudget}
          goals={goals}
          onAddGoal={addGoal}
          onContributeGoal={contributeGoal}
          onDeleteGoal={deleteGoal}
        />
      );
    }

    if (activePage === 'profile') {
      return (
        <ProfilePage
          currentUser={currentUser}
          onUpdateProfile={handleUpdateProfile}
          totalSummary={totalSummary}
          transactionsCount={transactions.length}
          goalsCount={goals.length}
        />
      );
    }

    if (activePage === 'settings') {
      return (
        <SettingsPage
          transactions={transactions}
          monthlyBudget={monthlyBudget}
          settings={settings}
          onUpdateSettings={updateSettings}
          onImportDemo={importDemoTransactions}
          onClearAll={clearAllTransactions}
        />
      );
    }

    return (
      <DashboardPage
        summary={summary}
        monthlyBudget={monthlyBudget}
        categoryBreakdown={categoryBreakdown}
        timelineData={timelineData}
        transactions={periodTransactions}
        goals={goals}
        onEdit={setEditingTransaction}
        onDelete={deleteTransaction}
        onNavigate={setActivePage}
        onImportDemo={importDemoTransactions}
      />
    );
  };

  return (
    <LanguageProvider language={settings.language}>
      <div className="min-h-screen bg-slate-50 text-slate-900 flex">
        <Sidebar
          activePage={activePage}
          onNavigate={setActivePage}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          totalBalance={summary.balance}
          language={settings.language}
          transactionsCount={transactions.length}
          goalsCount={goals.length}
        />

        <div className="flex-1 flex flex-col min-w-0">
          <Header
            activePage={activePage}
            period={period}
            onPeriodChange={setPeriod}
            onOpenSidebar={() => setIsSidebarOpen(true)}
            onNavigate={setActivePage}
            searchQuery={filters.search}
            onSearchChange={(value) => setFilters((prev) => ({ ...prev, search: value }))}
            balance={summary.balance}
            onLanguageChange={(lang) => updateSettings({ language: lang })}
            theme={settings.theme}
            onToggleTheme={() =>
              updateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' })
            }
            monthlyBudget={monthlyBudget}
            expenseTotal={summary.expense}
            currentUser={currentUser}
            onLogout={handleLogout}
            onOpenAdmin={() => setShowAdminLock(true)}
          />

          <main className="flex-1 p-3 sm:p-5 lg:p-6 max-w-7xl w-full mx-auto">
            <div key={activePage} className="animate-page-enter">
              {renderPage()}
            </div>
          </main>

          <Footer
            onNavigate={setActivePage}
            onOpenTerms={() => setShowTermsModal(true)}
          />
        </div>

        {editingTransaction && (
          <EditTransactionModal
            transaction={editingTransaction}
            onSave={updateTransaction}
            onClose={() => setEditingTransaction(null)}
          />
        )}

        {showTermsModal && (
          <TermsModal
            onAccept={() => setShowTermsModal(false)}
            onClose={() => setShowTermsModal(false)}
          />
        )}

        {showAdminLock && (
          <AdminLockModal
            onUnlock={() => {
              setShowAdminLock(false);
              setIsAdminMode(true);
            }}
            onClose={() => setShowAdminLock(false)}
          />
        )}
      </div>
    </LanguageProvider>
  );
}

export default App;
