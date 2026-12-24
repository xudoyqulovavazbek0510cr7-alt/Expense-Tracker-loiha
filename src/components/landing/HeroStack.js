import React from "react";

function HeroStack({
  t,
  heroSectionRef,
  heroBgWordRef,
  heroIntroCopyRef,
  heroBottomCtaRef,
  layerRefs,
  calloutRefs,
  onOpenAuth
}) {
  return (
    <section id="hero-stack" ref={heroSectionRef} className="relative h-[260vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center px-4">
        <div className="absolute w-[340px] h-[340px] sm:w-[580px] sm:h-[580px] rounded-full bg-sky-300/25 dark:bg-indigo-500/20 blur-[110px] pointer-events-none" />

        <div
          ref={heroBgWordRef}
          className="monumental-word absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[15vw] sm:text-[13.5vw] text-[#5EA3D0]/35 dark:text-sky-300/20 whitespace-nowrap transition-transform duration-100"
        >
          EXPENSE
        </div>

        <div
          ref={heroIntroCopyRef}
          className="absolute top-24 sm:top-28 inset-x-0 text-center px-4 z-20 transition-opacity duration-300"
        >
          <p className="font-script text-2xl sm:text-3xl text-sky-600 dark:text-sky-300 mb-1">
            {t.hero_script}
          </p>
          <p className="max-w-xl mx-auto text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
            {t.hero_tagline}
          </p>
        </div>

        <div className="stack-stage relative w-full max-w-5xl h-[420px] sm:h-[500px] flex items-center justify-center z-10 mt-6">
          <div
            ref={(el) => {
              layerRefs.current[4] = el;
            }}
            className="stack-layer glass-card absolute w-[calc(100vw-3rem)] max-w-[320px] h-[140px] sm:h-[175px] rounded-3xl p-4 sm:p-5 flex flex-col justify-between bg-gradient-to-br from-amber-50/90 to-orange-100/70 dark:from-[#261a0e]/95 dark:via-[#181524]/95 dark:to-[#0f1629]/95 dark:border-amber-400/25"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                {t.l5_tag}
              </span>
              <span className="text-xs font-bold text-amber-600 dark:text-amber-300">2026</span>
            </div>
            <div className="flex items-end gap-2 h-14 px-2">
              <div className="flex-1 bg-amber-400/75 dark:bg-amber-400/60 rounded-t-md h-[45%]" />
              <div className="flex-1 bg-orange-400/80 dark:bg-orange-400/70 rounded-t-md h-[80%]" />
              <div className="flex-1 bg-amber-500/90 dark:bg-amber-300/80 rounded-t-md h-[60%]" />
              <div className="flex-1 bg-sky-500/80 dark:bg-sky-400/85 rounded-t-md h-[95%]" />
              <div className="flex-1 bg-emerald-500/80 dark:bg-emerald-400/85 rounded-t-md h-[75%]" />
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-300 flex justify-between">
              <span>{t.l5_sub}</span>
              <span className="font-bold text-slate-800 dark:text-emerald-300">+38.4%</span>
            </div>
          </div>

          <div
            ref={(el) => {
              layerRefs.current[3] = el;
            }}
            className="stack-layer glass-card absolute w-[calc(100vw-3rem)] max-w-[320px] h-[140px] sm:h-[175px] rounded-3xl p-4 sm:p-5 flex flex-col justify-between bg-gradient-to-br from-rose-50/90 to-pink-100/70 dark:from-[#291321]/95 dark:via-[#191327]/95 dark:to-[#0f1629]/95 dark:border-rose-400/25"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-300">
                {t.l4_tag}
              </span>
              <span className="text-sm">🎯</span>
            </div>
            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5 text-slate-900 dark:text-white">
                <span>MacBook Pro M4</span>
                <span className="text-rose-600 dark:text-rose-300">78%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-rose-200/70 dark:bg-white/10 overflow-hidden">
                <div className="w-[78%] h-full rounded-full bg-gradient-to-r from-rose-500 to-pink-400" />
              </div>
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-300">$1,560 / $2,000</div>
          </div>

          <div
            ref={(el) => {
              layerRefs.current[2] = el;
            }}
            className="stack-layer glass-card absolute w-[calc(100vw-3rem)] max-w-[320px] h-[140px] sm:h-[175px] rounded-3xl p-4 sm:p-5 flex flex-col justify-between bg-gradient-to-br from-indigo-50/90 to-violet-100/70 dark:from-[#19183a]/95 dark:via-[#13172f]/95 dark:to-[#0c1428]/95 dark:border-indigo-400/25"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                {t.l3_tag}
              </span>
              <div className="flex gap-1 text-[9px] font-bold">
                <span className="px-1.5 py-0.5 rounded bg-indigo-500 text-white">1K</span>
                <span className="px-1.5 py-0.5 rounded bg-indigo-200/70 dark:bg-white/10 dark:text-slate-200">1H</span>
                <span className="px-1.5 py-0.5 rounded bg-indigo-200/70 dark:bg-white/10 dark:text-slate-200">1O</span>
                <span className="px-1.5 py-0.5 rounded bg-indigo-200/70 dark:bg-white/10 dark:text-slate-200">1Y</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2 rounded-xl bg-white/60 dark:bg-white/[0.06] dark:border dark:border-white/10">
                <div className="text-[10px] text-slate-500 dark:text-slate-300">{t.card_in}</div>
                <div className="text-xs font-extrabold text-emerald-600 dark:text-emerald-300">+$2,450</div>
              </div>
              <div className="p-2 rounded-xl bg-white/60 dark:bg-white/[0.06] dark:border dark:border-white/10">
                <div className="text-[10px] text-slate-500 dark:text-slate-300">{t.card_out}</div>
                <div className="text-xs font-extrabold text-rose-600 dark:text-rose-300">-$1,120</div>
              </div>
            </div>
            <div className="text-[10px] text-indigo-700/80 dark:text-indigo-300 font-medium">
              {t.l3_sub}
            </div>
          </div>

          <div
            ref={(el) => {
              layerRefs.current[1] = el;
            }}
            className="stack-layer glass-card absolute w-[calc(100vw-3rem)] max-w-[320px] h-[140px] sm:h-[175px] rounded-3xl p-4 sm:p-5 flex flex-col justify-between bg-gradient-to-br from-emerald-50/90 to-teal-100/70 dark:from-[#0b2724]/95 dark:via-[#0d1d29]/95 dark:to-[#0c1428]/95 dark:border-emerald-400/25"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                {t.l2_tag}
              </span>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-300">UZS • USD • RUB</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex-1 text-center py-2 rounded-xl bg-white/70 dark:bg-white/[0.06] dark:border dark:border-white/10">
                <div className="text-[10px] text-slate-500 dark:text-slate-300">UZS</div>
                <div className="text-xs font-extrabold text-slate-900 dark:text-white">18.4M</div>
              </div>
              <div className="flex-1 text-center py-2 rounded-xl bg-white/70 dark:bg-white/[0.06] dark:border dark:border-white/10">
                <div className="text-[10px] text-slate-500 dark:text-slate-300">USD</div>
                <div className="text-xs font-extrabold text-emerald-600 dark:text-emerald-300">$1,430</div>
              </div>
              <div className="flex-1 text-center py-2 rounded-xl bg-white/70 dark:bg-white/[0.06] dark:border dark:border-white/10">
                <div className="text-[10px] text-slate-500 dark:text-slate-300">RUB</div>
                <div className="text-xs font-extrabold text-sky-600 dark:text-sky-300">₽137K</div>
              </div>
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-300">{t.l2_sub}</div>
          </div>

          <div
            ref={(el) => {
              layerRefs.current[0] = el;
            }}
            className="stack-layer glass-card absolute w-[calc(100vw-3rem)] max-w-[320px] h-[140px] sm:h-[175px] rounded-3xl p-4 sm:p-5 flex flex-col justify-between bg-gradient-to-br from-sky-50/95 to-blue-100/80 dark:from-[#0c223c]/95 dark:via-[#111936]/95 dark:to-[#0c1428]/95 dark:border-sky-400/35"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-extrabold tracking-tight text-slate-900 dark:text-white">
                  Expense Tracker
                </span>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500 text-white">UZS</span>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-sky-200/75">
                {t.l1_bal}
              </div>
              <div className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                18 450 000 <span className="text-xs font-semibold text-sky-600 dark:text-sky-300">so'm</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] font-semibold">
              <span className="text-emerald-600 dark:text-emerald-300">+5 400 000</span>
              <span className="text-rose-500 dark:text-rose-300">-1 250 000</span>
            </div>
          </div>

          <div
            ref={(el) => {
              calloutRefs.current[0] = el;
            }}
            className="hidden md:flex items-center gap-3 absolute right-2 lg:right-8 top-[8%] max-w-[230px] opacity-0 transition-all duration-300"
          >
            <div className="w-12 h-[1px] bg-sky-500/60" />
            <div>
              <div className="text-xs font-extrabold text-slate-900 dark:text-white">{t.c1_title}</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">{t.c1_desc}</div>
            </div>
          </div>

          <div
            ref={(el) => {
              calloutRefs.current[1] = el;
            }}
            className="hidden md:flex items-center gap-3 absolute left-2 lg:left-8 top-[26%] max-w-[230px] text-right opacity-0 transition-all duration-300"
          >
            <div>
              <div className="text-xs font-extrabold text-slate-900 dark:text-white">{t.c2_title}</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">{t.c2_desc}</div>
            </div>
            <div className="w-12 h-[1px] bg-emerald-500/60" />
          </div>

          <div
            ref={(el) => {
              calloutRefs.current[2] = el;
            }}
            className="hidden md:flex items-center gap-3 absolute right-2 lg:right-8 top-[47%] max-w-[230px] opacity-0 transition-all duration-300"
          >
            <div className="w-12 h-[1px] bg-indigo-500/60" />
            <div>
              <div className="text-xs font-extrabold text-slate-900 dark:text-white">{t.c3_title}</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">{t.c3_desc}</div>
            </div>
          </div>

          <div
            ref={(el) => {
              calloutRefs.current[3] = el;
            }}
            className="hidden md:flex items-center gap-3 absolute left-2 lg:left-8 top-[68%] max-w-[230px] text-right opacity-0 transition-all duration-300"
          >
            <div>
              <div className="text-xs font-extrabold text-slate-900 dark:text-white">{t.c4_title}</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">{t.c4_desc}</div>
            </div>
            <div className="w-12 h-[1px] bg-rose-500/60" />
          </div>

          <div
            ref={(el) => {
              calloutRefs.current[4] = el;
            }}
            className="hidden md:flex items-center gap-3 absolute right-2 lg:right-8 top-[85%] max-w-[230px] opacity-0 transition-all duration-300"
          >
            <div className="w-12 h-[1px] bg-amber-500/60" />
            <div>
              <div className="text-xs font-extrabold text-slate-900 dark:text-white">{t.c5_title}</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">{t.c5_desc}</div>
            </div>
          </div>
        </div>

        <div
          ref={heroBottomCtaRef}
          className="absolute bottom-8 sm:bottom-10 inset-x-0 flex flex-col items-center gap-3 z-20 transition-opacity duration-300"
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenAuth("register")}
              className="px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-slate-900 dark:bg-sky-500 hover:bg-sky-600 dark:hover:bg-sky-400 shadow-lg transition-all"
            >
              {t.cta_start}
            </button>
            <a
              href="#gallery"
              className="px-5 py-3 rounded-full text-xs sm:text-sm font-semibold glass-card text-slate-800 dark:text-slate-200 hover:border-sky-400 transition-all"
            >
              {t.cta_how}
            </a>
          </div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-slate-400 animate-bounce mt-1">
            {t.scroll_hint}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroStack;
