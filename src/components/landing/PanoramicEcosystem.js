import React from "react";

function PanoramicEcosystem({ t, onJumpToSlide, onOpenAuth }) {
  const pillars = [
    {
      idx: 0,
      icon: "🇺🇿",
      title: t.pill_labels[0],
      sub: t.p1_sub,
      bg: "bg-sky-100 dark:bg-sky-500/20 text-sky-600 dark:text-sky-300",
      hoverShadow: "hover:shadow-sky-500/15",
      span: ""
    },
    {
      idx: 1,
      icon: "$",
      title: t.pill_labels[1],
      sub: t.p2_sub,
      bg: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-300",
      hoverShadow: "hover:shadow-emerald-500/15",
      span: ""
    },
    {
      idx: 2,
      icon: "₽",
      title: t.pill_labels[2],
      sub: t.p3_sub,
      bg: "bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-300",
      hoverShadow: "hover:shadow-amber-500/15",
      span: ""
    },
    {
      idx: 3,
      icon: "🎯",
      title: t.pill_labels[3],
      sub: t.p4_sub,
      bg: "bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-300",
      hoverShadow: "hover:shadow-rose-500/15",
      span: ""
    },
    {
      idx: 4,
      icon: "📊",
      title: t.pill_labels[4],
      sub: t.p5_sub,
      bg: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300",
      hoverShadow: "hover:shadow-indigo-500/15",
      span: "col-span-2 sm:col-span-1"
    }
  ];

  return (
    <section id="panoramic" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-14 reveal">
        <p className="font-script text-2xl sm:text-3xl text-sky-600 dark:text-sky-400 mb-1">
          {t.pan_script}
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-slate-900 dark:text-white">
          {t.pan_title}
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 mb-24 reveal">
        {pillars.map((p) => (
          <div
            key={p.idx}
            onClick={() => onJumpToSlide(p.idx)}
            className={`cursor-pointer group glass-card rounded-3xl p-5 text-center ${p.span} hover:-translate-y-3 hover:shadow-2xl ${p.hoverShadow} transition-all duration-300`}
          >
            <div
              className={`w-14 h-14 mx-auto rounded-2xl ${p.bg} flex items-center justify-center text-2xl font-extrabold mb-4 group-hover:scale-110 transition-transform`}
            >
              {p.icon}
            </div>
            <div className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
              {p.title}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{p.sub}</div>
          </div>
        ))}
      </div>

      <div className="reveal relative overflow-hidden rounded-[2.5rem] p-10 sm:p-16 text-center glass-card shadow-2xl bg-gradient-to-br from-white/80 via-sky-50/50 to-indigo-50/60 dark:from-[#0d1730]/95 dark:via-[#0b1224]/95 dark:to-[#13112d]/95 dark:border-sky-400/20">
        <div className="w-72 h-72 rounded-full bg-sky-400/20 dark:bg-sky-500/20 blur-3xl absolute -top-20 -left-20 pointer-events-none" />
        <div className="w-72 h-72 rounded-full bg-indigo-400/20 dark:bg-indigo-500/25 blur-3xl absolute -bottom-20 -right-20 pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-slate-900 dark:text-white mb-4">
            {t.final_cta_title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mb-8">
            {t.final_cta_sub}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenAuth("register")}
              className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-sm text-white bg-slate-900 dark:bg-sky-500 hover:bg-sky-600 dark:hover:bg-sky-400 shadow-xl transition-all"
            >
              {t.btn_register}
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth("login")}
              className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-sm text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:border-sky-500 transition-all"
            >
              {t.btn_login}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PanoramicEcosystem;
