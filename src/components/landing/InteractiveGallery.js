import React, { useState } from "react";
import { INITIAL_DEMO_TXS, INITIAL_MINI_GOALS, REPORT_DATA } from "../../constants/landingData";

function InteractiveGallery({ t }) {
  const [demoTxs, setDemoTxs] = useState(INITIAL_DEMO_TXS);
  const [reportPeriod, setReportPeriod] = useState("monthly");
  const [miniGoals, setMiniGoals] = useState(INITIAL_MINI_GOALS);
  const [convInput, setConvInput] = useState("100");
  const [convBase, setConvBase] = useState("USD");

  const addDemoTx = (type) => {
    const newTx =
      type === "in"
        ? { id: Date.now(), icon: "💰", name: "Freelance loyiha", time: "Hozirgina", amt: "+$250.00", type: "in" }
        : { id: Date.now(), icon: "🛒", name: "Supermarket", time: "Hozirgina", amt: "-185 000 so'm", type: "out" };
    setDemoTxs((prev) => [newTx, ...prev].slice(0, 4));
  };

  const boostGoals = () => {
    setMiniGoals((prev) =>
      prev.map((g) => ({
        ...g,
        pct: g.pct >= 100 ? 30 : Math.min(100, g.pct + 10)
      }))
    );
  };

  const rep = REPORT_DATA[reportPeriod];

  const numericVal = parseFloat(convInput) || 0;
  let usd = numericVal;
  if (convBase === "UZS") usd = numericVal / 12800;
  if (convBase === "RUB") usd = numericVal / 96;

  const formattedUZS = Math.round(usd * 12800).toLocaleString("en-US").replace(/,/g, " ");
  const formattedUSD = "$" + usd.toFixed(2);
  const formattedRUB = "₽" + Math.round(usd * 96).toLocaleString("en-US").replace(/,/g, " ");

  return (
    <section id="gallery" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16 reveal">
        <p className="font-script text-2xl sm:text-3xl text-sky-600 dark:text-sky-400 mb-1">
          {t.gal_script}
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-slate-900 dark:text-white mb-4">
          {t.gal_title}
        </h2>
        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">{t.gal_sub}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        <div className="space-y-8 lg:space-y-12">
          <div className="reveal glass-card rounded-[2rem] p-6 sm:p-8 shadow-xl shadow-slate-900/5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                  01
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white">
                  {t.g1_title}
                </h3>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => addDemoTx("in")}
                  className="px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500 hover:text-white transition-all"
                >
                  {t.btn_add_in}
                </button>
                <button
                  type="button"
                  onClick={() => addDemoTx("out")}
                  className="px-3 py-1.5 rounded-full text-xs font-bold bg-rose-500/15 text-rose-600 dark:text-rose-400 hover:bg-rose-500 hover:text-white transition-all"
                >
                  {t.btn_add_out}
                </button>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              {demoTxs.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between p-3 rounded-2xl bg-white/70 dark:bg-white/[0.04] border border-slate-200/60 dark:border-white/10"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/[0.08] flex items-center justify-center text-base">
                      {tx.icon}
                    </span>
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                        {tx.name}
                      </div>
                      <div className="text-[10px] text-slate-400">{tx.time}</div>
                    </div>
                  </div>
                  <div
                    className={`text-xs sm:text-sm font-extrabold ${
                      tx.type === "in"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-rose-500"
                    }`}
                  >
                    {tx.amt}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 text-center">{t.g1_hint}</p>
          </div>

          <div className="reveal glass-card rounded-[2rem] p-6 sm:p-8 shadow-xl shadow-slate-900/5">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-rose-500">
                  03
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white">
                  {t.g3_title}
                </h3>
              </div>
              <button
                type="button"
                onClick={boostGoals}
                className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-rose-500 text-white hover:bg-rose-600 shadow-sm active:scale-95 transition-all"
              >
                {t.btn_boost}
              </button>
            </div>
            <div className="space-y-5">
              {miniGoals.map((g) => (
                <div key={g.id}>
                  <div className="flex justify-between text-xs font-bold mb-1.5">
                    <span className="text-slate-800 dark:text-slate-200">{g.title}</span>
                    <span className="text-sky-600 dark:text-sky-400">{g.pct}%</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
                    <div
                      style={{ width: `${g.pct}%` }}
                      className={`h-full rounded-full bg-gradient-to-r ${g.color} transition-all duration-700`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8 lg:space-y-12 lg:mt-20">
          <div className="reveal glass-card rounded-[2rem] p-6 sm:p-8 shadow-xl shadow-slate-900/5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-indigo-500">
                  02
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white">
                  {t.g2_title}
                </h3>
              </div>
              <div className="flex bg-slate-100 dark:bg-slate-800/80 p-1 rounded-full text-[11px] font-bold">
                {[
                  { key: "daily", label: t.p_day },
                  { key: "weekly", label: t.p_week },
                  { key: "monthly", label: t.p_month },
                  { key: "yearly", label: t.p_year }
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setReportPeriod(item.key)}
                    className={`px-2.5 py-1 rounded-full transition-all ${
                      reportPeriod === item.key ? "bg-indigo-600 text-white" : ""
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 mb-6 text-center">
              <div className="p-3 rounded-2xl bg-emerald-500/10">
                <div className="text-[10px] text-emerald-700 dark:text-emerald-300 font-semibold">
                  {t.card_in}
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5">
                  {rep.inVal}
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-rose-500/10">
                <div className="text-[10px] text-rose-700 dark:text-rose-300 font-semibold">
                  {t.card_out}
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-rose-600 dark:text-rose-400 mt-0.5">
                  {rep.outVal}
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-sky-500/10">
                <div className="text-[10px] text-sky-700 dark:text-sky-300 font-semibold">
                  {t.card_saved}
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-sky-600 dark:text-sky-400 mt-0.5">
                  {rep.savedVal}
                </div>
              </div>
            </div>

            <div className="h-36 flex items-end justify-between gap-2.5 px-2 pt-4">
              {rep.bars.map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className="flex-1 rounded-t-xl bg-gradient-to-t from-indigo-600 to-sky-400 transition-all duration-500"
                />
              ))}
            </div>
          </div>

          <div className="reveal glass-card rounded-[2rem] p-6 sm:p-8 shadow-xl shadow-slate-900/5">
            <div className="mb-5">
              <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-500">
                04
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white">
                {t.g4_title}
              </h3>
            </div>
            <div className="flex items-center gap-2 mb-5">
              <input
                type="number"
                value={convInput}
                min="0"
                onChange={(e) => setConvInput(e.target.value)}
                className="flex-1 min-w-0 px-4 py-3 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 text-sm font-extrabold text-slate-900 dark:text-white outline-none focus:border-emerald-500 transition-colors"
              />
              <select
                value={convBase}
                onChange={(e) => setConvBase(e.target.value)}
                className="px-4 py-3 rounded-2xl bg-slate-900 dark:bg-emerald-500 text-white text-xs font-extrabold outline-none cursor-pointer"
              >
                <option value="USD">USD ($)</option>
                <option value="UZS">UZS (so'm)</option>
                <option value="RUB">RUB (₽)</option>
              </select>
            </div>
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="p-3 rounded-2xl bg-slate-100/80 dark:bg-white/[0.05] dark:border dark:border-white/10">
                <div className="text-[10px] font-bold text-slate-500 dark:text-slate-300">UZS</div>
                <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {formattedUZS}
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-emerald-500/10 dark:bg-emerald-500/15 dark:border dark:border-emerald-400/20">
                <div className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300">USD</div>
                <div className="text-xs sm:text-sm font-extrabold text-emerald-600 dark:text-emerald-300 mt-0.5">
                  {formattedUSD}
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-amber-500/10 dark:bg-amber-500/15 dark:border dark:border-amber-400/20">
                <div className="text-[10px] font-bold text-amber-700 dark:text-amber-300">RUB</div>
                <div className="text-xs sm:text-sm font-extrabold text-amber-600 dark:text-amber-300 mt-0.5">
                  {formattedRUB}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InteractiveGallery;
