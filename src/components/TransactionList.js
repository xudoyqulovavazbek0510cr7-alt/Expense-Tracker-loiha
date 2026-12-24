import { useLanguage } from '../context/LanguageContext';
import TransactionItem from './TransactionItem';

const TransactionList = ({
  transactions,
  onEdit,
  onDelete,
  selectedIds = [],
  onToggleSelect,
}) => {
  const { t } = useLanguage();

  if (transactions.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-sm font-medium text-slate-500">{t.transactionsPage.emptyTitle}</p>
        <p className="text-xs text-slate-400 mt-1">{t.transactionsPage.emptyDesc}</p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-slate-100">
      {transactions.map((transaction) => (
        <TransactionItem
          key={transaction.id}
          transaction={transaction}
          onEdit={onEdit}
          onDelete={onDelete}
          isSelected={selectedIds.includes(transaction.id)}
          onToggleSelect={onToggleSelect}
        />
      ))}
    </div>
  );
};

export default TransactionList;
