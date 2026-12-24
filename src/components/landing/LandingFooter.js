import React, { useState } from "react";
import { Wallet } from "lucide-react";
import { SOCIAL_LINKS } from "../../constants/landingData";

function LandingFooter({ t }) {
  const [email, setEmail] = useState("");
  const [toastOpen, setToastOpen] = useState(false);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setToastOpen(true);
    setEmail("");
    setTimeout(() => setToastOpen(false), 3000);
  };

  return (
    <>
      <footer
        id="footer"
        className="relative mt-20 overflow-hidden bg-gradient-to-br from-[#1E2B5E] via-[#1B2552] to-[#131A3D] dark:from-[#1E2B5E] dark:via-[#1A2450] dark:to-[#141D42] text-slate-100 border-t-2 border-sky-400/50 shadow-[0_-24px_60px_-20px_rgba(56,189,248,0.28)]"
      >
        <div className="h-[2px] w-full bg-gradient-to-r from-indigo-400/40 via-sky-300 to-indigo-400/40" />
        <div className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-64 w-[680px] rounded-full bg-sky-400/20 blur-[110px]" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-indigo-400/20 blur-[90px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
            <div className="lg:col-span-4 space-y-5">
              <a href="#hero-stack" className="inline-flex items-center gap-2.5 group">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-sky-500/35 group-hover:scale-105 transition-transform">
                  <Wallet className="w-5 h-5" />
                </div>
                <span className="font-serif font-bold text-2xl tracking-tight text-white">
                  Expense<span className="text-sky-300 italic">Tracker</span>
                </span>
              </a>
              <p className="text-sm text-slate-300/85 leading-relaxed max-w-sm">
                {t.footer_desc}
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={SOCIAL_LINKS.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-slate-200 hover:bg-sky-500/20 hover:border-sky-400/40 hover:text-sky-300 hover:-translate-y-1 hover:shadow-lg transition-all"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                  </svg>
                </a>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-slate-200 hover:bg-rose-500/20 hover:border-rose-400/40 hover:text-rose-300 hover:-translate-y-1 hover:shadow-lg transition-all"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href={SOCIAL_LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-slate-200 hover:bg-red-500/20 hover:border-red-400/40 hover:text-red-300 hover:-translate-y-1 hover:shadow-lg transition-all"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-slate-200 hover:bg-white/15 hover:border-white/30 hover:text-white hover:-translate-y-1 hover:shadow-lg transition-all"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-white">
                {t.f_col_plat}
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-300/80">
                <li><a href="#gallery" className="hover:text-sky-300 transition-colors">{t.f_link_io}</a></li>
                <li><a href="#gallery" className="hover:text-sky-300 transition-colors">{t.f_link_conv}</a></li>
                <li><a href="#gallery" className="hover:text-sky-300 transition-colors">{t.f_link_rep}</a></li>
                <li><a href="#panoramic" className="hover:text-sky-300 transition-colors">{t.f_link_goals}</a></li>
                <li><a href="#showcase" className="hover:text-sky-300 transition-colors">{t.f_link_stats}</a></li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-white">
                {t.f_col_info}
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-300/80">
                <li><a href="#hero-stack" className="hover:text-sky-300 transition-colors">{t.f_link_about}</a></li>
                <li><a href="#hero-stack" className="hover:text-sky-300 transition-colors">{t.f_link_sec}</a></li>
                <li><a href="#gallery" className="hover:text-sky-300 transition-colors">{t.f_link_faq}</a></li>
                <li><a href="#footer" className="hover:text-sky-300 transition-colors">{t.f_link_priv}</a></li>
                <li><a href="#footer" className="hover:text-sky-300 transition-colors">{t.f_link_terms}</a></li>
              </ul>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-white">
                {t.f_col_contact}
              </h4>
              <div className="space-y-2 text-sm text-slate-300/85">
                <div className="flex items-center gap-2.5">
                  <span className="text-sky-400">✉</span>
                  <span>support@expensetracker.uz</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-sky-400">✈</span>
                  <span>@expensetracker_bot</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-sky-400">📍</span>
                  <span>{t.f_loc}</span>
                </div>
              </div>

              <form onSubmit={handleNewsletter} className="pt-2">
                <label className="block text-xs font-semibold text-slate-300/80 mb-2">
                  {t.f_news_label}
                </label>
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="flex-1 min-w-0 px-4 py-2.5 rounded-full text-xs bg-white/10 dark:!bg-white/10 border border-white/20 dark:!border-white/25 outline-none focus:border-sky-300 text-white placeholder:text-indigo-200/70"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-full text-xs font-bold text-slate-950 bg-sky-400 hover:bg-sky-300 transition-all shrink-0 shadow-md shadow-sky-500/20"
                  >
                    {t.f_news_btn}
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300/75">
            <div>{t.footer_copy}</div>

            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-white/[0.07] font-bold text-slate-100 border border-white/10">
                UZS
              </span>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 font-bold text-emerald-300 border border-emerald-400/25">
                USD
              </span>
              <span className="px-2.5 py-1 rounded-full bg-amber-500/15 font-bold text-amber-300 border border-amber-400/25">
                RUB
              </span>
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.08] border border-white/15 font-bold text-white hover:bg-sky-500/20 hover:border-sky-400/40 hover:text-sky-300 hover:-translate-y-0.5 transition-all"
            >
              {t.f_top}
            </button>
          </div>
        </div>
      </footer>

      <div
        className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl glass-card shadow-2xl text-xs font-bold text-emerald-600 dark:text-emerald-400 pointer-events-none transition-all duration-300 ${
          toastOpen ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
        }`}
      >
        {t.f_toast}
      </div>
    </>
  );
}

export default LandingFooter;
