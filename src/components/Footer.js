import { ArrowUp, ShieldCheck, Wallet } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Footer = ({ onNavigate, onOpenTerms }) => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-auto border-t border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs text-slate-500 dark:text-slate-400">
          <div className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0">
            <Wallet className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold text-slate-800 dark:text-slate-200">Expense Tracker</span>
          <span>•</span>
          <span>© {currentYear} {t.footer.rights}</span>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
          <button
            type="button"
            onClick={onOpenTerms}
            className="inline-flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            {t.footer.terms}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            {t.footer.profile}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('settings')}
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            {t.footer.settings}
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-500/20 text-slate-700 dark:text-slate-200 transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            {t.footer.backToTop}
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
