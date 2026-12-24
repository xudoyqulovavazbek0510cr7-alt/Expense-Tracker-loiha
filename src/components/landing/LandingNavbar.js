import React, { useState, useEffect, useRef } from "react";
import { ChevronDown, Moon, Sun, Wallet } from "lucide-react";

function LandingNavbar({ t, language, onLanguageChange, theme, onToggleTheme, onOpenAuth }) {
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleLangSelect = (code) => {
    onLanguageChange(code);
    setLangOpen(false);
  };

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-2.5 sm:px-6 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto glass-card rounded-full px-3 sm:px-6 min-h-[52px] sm:h-16 py-1.5 sm:py-0 flex items-center justify-between gap-2 sm:gap-3 shadow-lg shadow-slate-900/5 dark:shadow-black/40 transition-all">
        <a href="#hero-stack" className="flex items-center gap-2 group shrink-0">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-sky-500/30 group-hover:scale-105 transition-transform">
            <Wallet className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <span className="font-serif font-bold text-lg sm:text-2xl tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
            Expense<span className="text-sky-600 dark:text-sky-400 italic">Tracker</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold uppercase tracking-widest text-slate-600 dark:text-slate-300">
          <a href="#hero-stack" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">{t.nav_layers}</a>
          <a href="#showcase" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">{t.nav_currencies}</a>
          <a href="#gallery" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">{t.nav_reports}</a>
          <a href="#panoramic" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">{t.nav_goals}</a>
          <a href="#footer" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">{t.nav_contact}</a>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              className="px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-bold bg-slate-100/90 dark:bg-slate-800/90 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors flex items-center gap-1"
            >
              <span>{language.toUpperCase()}</span>
              <ChevronDown className="w-3 h-3 opacity-60" />
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-2 w-32 rounded-2xl glass-card shadow-xl py-1.5 z-50">
                <button
                  type="button"
                  onClick={() => handleLangSelect("uz")}
                  className="w-full text-left px-3.5 py-2 text-xs font-semibold hover:bg-sky-50 dark:hover:bg-slate-800/80 flex justify-between"
                >
                  <span>🇺🇿 O'zbek</span>
                  {language === "uz" && <span className="text-sky-600">✓</span>}
                </button>
                <button
                  type="button"
                  onClick={() => handleLangSelect("ru")}
                  className="w-full text-left px-3.5 py-2 text-xs font-semibold hover:bg-sky-50 dark:hover:bg-slate-800/80 flex justify-between"
                >
                  <span>🇷🇺 Русский</span>
                  {language === "ru" && <span className="text-sky-600">✓</span>}
                </button>
                <button
                  type="button"
                  onClick={() => handleLangSelect("en")}
                  className="w-full text-left px-3.5 py-2 text-xs font-semibold hover:bg-sky-50 dark:hover:bg-slate-800/80 flex justify-between"
                >
                  <span>🇬🇧 English</span>
                  {language === "en" && <span className="text-sky-600">✓</span>}
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className="flex items-center gap-0.5 rounded-full bg-slate-100/90 dark:bg-slate-800/90 p-1 transition-all"
            aria-label="Toggle Theme"
          >
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full transition-all ${
                theme !== "dark"
                  ? "bg-white text-amber-500 shadow-sm"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
            </span>
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full transition-all ${
                theme === "dark"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-slate-400"
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenAuth("login")}
            className="hidden sm:inline-flex px-4 py-2 rounded-full text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {t.btn_login}
          </button>
          <button
            type="button"
            onClick={() => onOpenAuth("register")}
            className="px-3 sm:px-5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-bold text-white bg-slate-900 dark:bg-sky-500 hover:bg-sky-600 dark:hover:bg-sky-400 shadow-md transition-all whitespace-nowrap shrink-0"
          >
            {t.btn_register}
          </button>
        </div>
      </div>
    </header>
  );
}

export default LandingNavbar;
