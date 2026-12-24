import React, { useRef } from "react";
import { SLIDE_AURA_COLORS, SLIDE_BG_DARK, SLIDE_BG_LIGHT } from "../../constants/landingData";

function ChoreographedShowcase({
  t,
  theme,
  activeSlide,
  showcaseSectionRef,
  showcaseStickyRef,
  slideRefs,
  onJumpToSlide,
  onPrevSlide,
  onNextSlide
}) {
  const touchStartXRef = useRef(0);
  const isDark = theme === "dark";
  const safeIdx = Math.max(0, Math.min(4, activeSlide));

  const getSlideClass = (i) => {
    if (i < safeIdx) return "scene-slide is-past px-4";
    if (i === safeIdx) return "scene-slide is-active px-4";
    return "scene-slide is-future px-4";
  };

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.changedTouches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const diff = touchStartXRef.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) onNextSlide();
      else onPrevSlide();
    }
  };

  return (
    <section id="showcase" ref={showcaseSectionRef} className="relative h-[520vh]">
      <div
        ref={showcaseStickyRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{ backgroundColor: isDark ? SLIDE_BG_DARK[safeIdx] : SLIDE_BG_LIGHT[safeIdx] }}
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center transition-colors duration-700"
      >
        <div
          style={{ backgroundColor: SLIDE_AURA_COLORS[safeIdx] }}
          className="absolute w-[360px] h-[360px] sm:w-[620px] sm:h-[620px] rounded-full blur-[125px] opacity-55 dark:opacity-25 pointer-events-none transition-colors duration-700"
        />

        <div
          ref={(el) => {
            slideRefs.current[0] = el;
          }}
          className={getSlideClass(0)}
        >
          <div className="el-word monumental-word absolute text-[22vw] sm:text-[18vw] text-emerald-600/20 dark:text-emerald-400/15">
            SO‘M
          </div>
          <div className="el-orb-1 absolute top-[18%] left-[8%] sm:left-[14%] hidden sm:block">
            <div className="orbit-1 glass-card px-4 py-2 rounded-2xl text-xs font-bold text-emerald-700 dark:text-emerald-300 shadow-lg">
              +150 000 so‘m • Tejamkorlik
            </div>
          </div>
          <div className="el-orb-2 absolute bottom-[22%] right-[8%] sm:right-[14%] hidden sm:block">
            <div className="orbit-2 glass-card w-16 h-16 rounded-full flex items-center justify-center text-sm font-extrabold text-emerald-600 dark:text-emerald-300 shadow-xl">
              UZS
            </div>
          </div>
          <div className="el-orb-3 absolute top-[22%] right-[10%] sm:right-[16%] hidden md:block">
            <div className="orbit-3 glass-card px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-md">
              🧾 Kunlik chek
            </div>
          </div>
          <div className="el-orb-4 absolute bottom-[26%] left-[10%] sm:left-[16%] hidden md:block">
            <div className="orbit-2 glass-card px-3.5 py-2 rounded-2xl text-xs font-bold text-slate-700 dark:text-slate-200 shadow-md">
              💳 Uzcard • Humo
            </div>
          </div>
          <div className="el-note-l hidden lg:block absolute left-10 top-[44%] max-w-[190px]">
            <div className="w-8 h-[1.5px] bg-emerald-500 mb-2" />
            <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">{t.s0_n1_t}</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{t.s0_n1_d}</div>
          </div>
          <div className="el-note-r hidden lg:block absolute right-10 top-[44%] max-w-[190px] text-right">
            <div className="w-8 h-[1.5px] bg-emerald-500 ml-auto mb-2" />
            <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">{t.s0_n2_t}</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{t.s0_n2_d}</div>
          </div>
          <div className="relative z-10 flex flex-col items-center">
            <span className="el-script font-script text-4xl sm:text-5xl text-emerald-600 dark:text-emerald-300 -mb-4 z-20 drop-shadow-sm">
              {t.s0_script}
            </span>
            <div className="el-card glass-card w-[calc(100vw-2.25rem)] max-w-[365px] h-[200px] sm:h-[235px] rounded-[2rem] p-6 flex flex-col justify-between shadow-2xl shadow-emerald-900/15 dark:shadow-black/60 bg-gradient-to-br from-white/95 to-emerald-100/80 dark:from-[#0b2a25]/95 dark:via-[#0d1d29]/95 dark:to-[#091221]/95 dark:border-emerald-400/30">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold tracking-widest uppercase text-emerald-600 dark:text-emerald-400">
                  UZS • O'zbek so'mi
                </span>
                <span className="text-xl">🇺🇿</span>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.s0_bal}</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  18 450 000 so'm
                </div>
              </div>
              <div className="flex justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>Uzcard / Humo</span>
                <span className="text-emerald-600 dark:text-emerald-400">+2.4M bu oy</span>
              </div>
            </div>
            <p className="el-desc mt-6 max-w-md text-center text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
              {t.s0_desc}
            </p>
          </div>
        </div>

        <div
          ref={(el) => {
            slideRefs.current[1] = el;
          }}
          className={getSlideClass(1)}
        >
          <div className="el-word monumental-word absolute text-[20vw] sm:text-[16vw] text-sky-600/20 dark:text-sky-400/15">
            DOLLAR
          </div>
          <div className="el-orb-1 absolute top-[18%] left-[8%] sm:left-[15%] hidden sm:block">
            <div className="orbit-1 glass-card px-4 py-2 rounded-2xl text-xs font-bold text-sky-700 dark:text-sky-300 shadow-lg">
              📈 +$480 Jamg‘arma
            </div>
          </div>
          <div className="el-orb-2 absolute bottom-[22%] right-[8%] sm:right-[15%] hidden sm:block">
            <div className="orbit-2 glass-card w-16 h-16 rounded-full flex items-center justify-center text-2xl font-extrabold text-sky-600 dark:text-sky-300 shadow-xl">
              $
            </div>
          </div>
          <div className="el-orb-3 absolute top-[21%] right-[9%] sm:right-[15%] hidden md:block">
            <div className="orbit-3 glass-card px-4 py-2 rounded-2xl text-xs font-bold text-sky-600 dark:text-sky-300 shadow-lg">
              1 USD = 12 850 so‘m
            </div>
          </div>
          <div className="el-orb-4 absolute bottom-[26%] left-[9%] sm:left-[15%] hidden md:block">
            <div className="orbit-1 glass-card px-3.5 py-2 rounded-2xl text-xs font-semibold shadow-md">
              🌍 Visa • Mastercard
            </div>
          </div>
          <div className="el-note-l hidden lg:block absolute left-10 top-[44%] max-w-[190px]">
            <div className="w-8 h-[1.5px] bg-sky-500 mb-2" />
            <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">{t.s1_n1_t}</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{t.s1_n1_d}</div>
          </div>
          <div className="el-note-r hidden lg:block absolute right-10 top-[44%] max-w-[190px] text-right">
            <div className="w-8 h-[1.5px] bg-sky-500 ml-auto mb-2" />
            <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">{t.s1_n2_t}</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{t.s1_n2_d}</div>
          </div>
          <div className="relative z-10 flex flex-col items-center">
            <span className="el-script font-script text-4xl sm:text-5xl text-sky-600 dark:text-sky-300 -mb-4 z-20 drop-shadow-sm">
              {t.s1_script}
            </span>
            <div className="el-card glass-card w-[calc(100vw-2.25rem)] max-w-[365px] h-[200px] sm:h-[235px] rounded-[2rem] p-6 flex flex-col justify-between shadow-2xl shadow-sky-900/15 dark:shadow-black/60 bg-gradient-to-br from-white/95 to-sky-100/80 dark:from-[#0c233d]/95 dark:via-[#0f1a33]/95 dark:to-[#091221]/95 dark:border-sky-400/30">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold tracking-widest uppercase text-sky-600 dark:text-sky-400">
                  USD • Dollar hisob
                </span>
                <span className="text-xl">🇺🇸</span>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.s1_bal}</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  $4,850.00
                </div>
              </div>
              <div className="flex justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>Visa / Mastercard</span>
                <span className="text-sky-600 dark:text-sky-400">↑ Barqaror o‘sish</span>
              </div>
            </div>
            <p className="el-desc mt-6 max-w-md text-center text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
              {t.s1_desc}
            </p>
          </div>
        </div>

        <div
          ref={(el) => {
            slideRefs.current[2] = el;
          }}
          className={getSlideClass(2)}
        >
          <div className="el-word monumental-word absolute text-[22vw] sm:text-[18vw] text-amber-600/20 dark:text-amber-400/15">
            RUBL
          </div>
          <div className="el-orb-1 absolute top-[18%] left-[9%] sm:left-[16%] hidden sm:block">
            <div className="orbit-1 glass-card w-16 h-16 rounded-full flex items-center justify-center text-2xl font-extrabold text-amber-600 dark:text-amber-300 shadow-xl">
              ₽
            </div>
          </div>
          <div className="el-orb-2 absolute bottom-[22%] right-[8%] sm:right-[15%] hidden sm:block">
            <div className="orbit-2 glass-card px-4 py-2 rounded-2xl text-xs font-bold text-amber-700 dark:text-amber-300 shadow-lg">
              ⚡ Tezkor konvertatsiya
            </div>
          </div>
          <div className="el-orb-3 absolute top-[22%] right-[10%] sm:right-[16%] hidden md:block">
            <div className="orbit-3 glass-card px-3.5 py-2 rounded-2xl text-xs font-bold text-amber-600 dark:text-amber-300 shadow-md">
              ⇄ RUB → UZS
            </div>
          </div>
          <div className="el-orb-4 absolute bottom-[26%] left-[10%] sm:left-[16%] hidden md:block">
            <div className="orbit-2 glass-card px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-md">
              💸 O‘tkazmalar
            </div>
          </div>
          <div className="el-note-l hidden lg:block absolute left-10 top-[44%] max-w-[190px]">
            <div className="w-8 h-[1.5px] bg-amber-500 mb-2" />
            <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">{t.s2_n1_t}</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{t.s2_n1_d}</div>
          </div>
          <div className="el-note-r hidden lg:block absolute right-10 top-[44%] max-w-[190px] text-right">
            <div className="w-8 h-[1.5px] bg-amber-500 ml-auto mb-2" />
            <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">{t.s2_n2_t}</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{t.s2_n2_d}</div>
          </div>
          <div className="relative z-10 flex flex-col items-center">
            <span className="el-script font-script text-4xl sm:text-5xl text-amber-600 dark:text-amber-300 -mb-4 z-20 drop-shadow-sm">
              {t.s2_script}
            </span>
            <div className="el-card glass-card w-[calc(100vw-2.25rem)] max-w-[365px] h-[200px] sm:h-[235px] rounded-[2rem] p-6 flex flex-col justify-between shadow-2xl shadow-amber-900/15 dark:shadow-black/60 bg-gradient-to-br from-white/95 to-amber-100/80 dark:from-[#291c0d]/95 dark:via-[#191625]/95 dark:to-[#091221]/95 dark:border-amber-400/30">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold tracking-widest uppercase text-amber-600 dark:text-amber-400">
                  RUB • Rubl hisob
                </span>
                <span className="text-xl">🇷🇺</span>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.s2_bal}</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  ₽142 600
                </div>
              </div>
              <div className="flex justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>Avto-hisob</span>
                <span className="text-amber-600 dark:text-amber-400">UZS / USD bilan</span>
              </div>
            </div>
            <p className="el-desc mt-6 max-w-md text-center text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
              {t.s2_desc}
            </p>
          </div>
        </div>

        <div
          ref={(el) => {
            slideRefs.current[3] = el;
          }}
          className={getSlideClass(3)}
        >
          <div className="el-word monumental-word absolute text-[20vw] sm:text-[16vw] text-rose-600/20 dark:text-rose-400/15">
            MAQSAD
          </div>
          <div className="el-orb-1 absolute top-[18%] left-[8%] sm:left-[15%] hidden sm:block">
            <div className="orbit-1 glass-card w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-xl">
              🎯
            </div>
          </div>
          <div className="el-orb-2 absolute bottom-[22%] right-[8%] sm:right-[15%] hidden sm:block">
            <div className="orbit-2 glass-card px-4 py-2 rounded-2xl text-xs font-bold text-rose-600 dark:text-rose-300 shadow-lg">
              🏆 Orzular ro‘yxati
            </div>
          </div>
          <div className="el-orb-3 absolute top-[21%] right-[10%] sm:right-[16%] hidden md:block">
            <div className="orbit-3 glass-card px-3.5 py-1.5 rounded-full text-xs font-bold text-rose-600 dark:text-rose-300 shadow-md">
              ✨ 78% bajarildi
            </div>
          </div>
          <div className="el-orb-4 absolute bottom-[26%] left-[10%] sm:left-[16%] hidden md:block">
            <div className="orbit-1 glass-card px-3.5 py-2 rounded-2xl text-xs font-semibold shadow-md">
              📅 Muddat nazorati
            </div>
          </div>
          <div className="el-note-l hidden lg:block absolute left-10 top-[44%] max-w-[190px]">
            <div className="w-8 h-[1.5px] bg-rose-500 mb-2" />
            <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">{t.s3_n1_t}</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{t.s3_n1_d}</div>
          </div>
          <div className="el-note-r hidden lg:block absolute right-10 top-[44%] max-w-[190px] text-right">
            <div className="w-8 h-[1.5px] bg-rose-500 ml-auto mb-2" />
            <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">{t.s3_n2_t}</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{t.s3_n2_d}</div>
          </div>
          <div className="relative z-10 flex flex-col items-center">
            <span className="el-script font-script text-4xl sm:text-5xl text-rose-500 dark:text-rose-300 -mb-4 z-20 drop-shadow-sm">
              {t.s3_script}
            </span>
            <div className="el-card glass-card w-[calc(100vw-2.25rem)] max-w-[365px] h-[200px] sm:h-[235px] rounded-[2rem] p-6 flex flex-col justify-between shadow-2xl shadow-rose-900/15 dark:shadow-black/60 bg-gradient-to-br from-white/95 to-rose-100/80 dark:from-[#2b1222]/95 dark:via-[#1a132a]/95 dark:to-[#091221]/95 dark:border-rose-400/30">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold tracking-widest uppercase text-rose-600 dark:text-rose-400">
                  Maqsad #1
                </span>
                <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-rose-500 text-white">
                  78%
                </span>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mb-2">
                  ✈️ Yevropa sayohati
                </div>
                <div className="w-full h-3 rounded-full bg-rose-200/80 dark:bg-slate-800 overflow-hidden">
                  <div className="w-[78%] h-full rounded-full bg-gradient-to-r from-rose-500 to-pink-500" />
                </div>
              </div>
              <div className="flex justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>$2,340 yig‘ildi</span>
                <span>$3,000 maqsad</span>
              </div>
            </div>
            <p className="el-desc mt-6 max-w-md text-center text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
              {t.s3_desc}
            </p>
          </div>
        </div>

        <div
          ref={(el) => {
            slideRefs.current[4] = el;
          }}
          className={getSlideClass(4)}
        >
          <div className="el-word monumental-word absolute text-[20vw] sm:text-[16vw] text-indigo-600/20 dark:text-indigo-400/15">
            TAHLIL
          </div>
          <div className="el-orb-1 absolute top-[18%] left-[8%] sm:left-[15%] hidden sm:block">
            <div className="orbit-1 glass-card px-4 py-2 rounded-2xl text-xs font-bold text-indigo-600 dark:text-indigo-300 shadow-lg">
              📊 Oylik +24%
            </div>
          </div>
          <div className="el-orb-2 absolute bottom-[22%] right-[8%] sm:right-[15%] hidden sm:block">
            <div className="orbit-2 glass-card px-4 py-2 rounded-2xl text-xs font-bold text-purple-600 dark:text-purple-300 shadow-lg">
              📅 Kun • Hafta • Oy • Yil
            </div>
          </div>
          <div className="el-orb-3 absolute top-[21%] right-[10%] sm:right-[16%] hidden md:block">
            <div className="orbit-3 glass-card w-14 h-14 rounded-full flex items-center justify-center text-xl shadow-lg">
              📈
            </div>
          </div>
          <div className="el-orb-4 absolute bottom-[26%] left-[10%] sm:left-[16%] hidden md:block">
            <div className="orbit-2 glass-card px-3.5 py-1.5 rounded-full text-xs font-bold text-emerald-600 dark:text-emerald-400 shadow-md">
              Sof foyda ↑
            </div>
          </div>
          <div className="el-note-l hidden lg:block absolute left-10 top-[44%] max-w-[190px]">
            <div className="w-8 h-[1.5px] bg-indigo-500 mb-2" />
            <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">{t.s4_n1_t}</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{t.s4_n1_d}</div>
          </div>
          <div className="el-note-r hidden lg:block absolute right-10 top-[44%] max-w-[190px] text-right">
            <div className="w-8 h-[1.5px] bg-indigo-500 ml-auto mb-2" />
            <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">{t.s4_n2_t}</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{t.s4_n2_d}</div>
          </div>
          <div className="relative z-10 flex flex-col items-center">
            <span className="el-script font-script text-4xl sm:text-5xl text-indigo-600 dark:text-indigo-300 -mb-4 z-20 drop-shadow-sm">
              {t.s4_script}
            </span>
            <div className="el-card glass-card w-[calc(100vw-2.25rem)] max-w-[365px] h-[200px] sm:h-[235px] rounded-[2rem] p-6 flex flex-col justify-between shadow-2xl shadow-indigo-900/15 dark:shadow-black/60 bg-gradient-to-br from-white/95 to-indigo-100/80 dark:from-[#19183e]/95 dark:via-[#131730]/95 dark:to-[#091221]/95 dark:border-indigo-400/30">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold tracking-widest uppercase text-indigo-600 dark:text-indigo-400">
                  {t.s4_tag}
                </span>
                <span className="text-xs font-bold text-emerald-600">Sof foyda ↑</span>
              </div>
              <div className="flex items-end justify-between gap-2.5 h-24 pt-2">
                <div className="flex-1 bg-indigo-300 dark:bg-indigo-700 rounded-t-lg h-[45%]" />
                <div className="flex-1 bg-indigo-400 dark:bg-indigo-600 rounded-t-lg h-[70%]" />
                <div className="flex-1 bg-indigo-500 rounded-t-lg h-[55%]" />
                <div className="flex-1 bg-sky-500 rounded-t-lg h-[90%]" />
                <div className="flex-1 bg-emerald-500 rounded-t-lg h-[100%]" />
              </div>
              <div className="flex justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                <span>{t.day_short}</span>
                <span>{t.week_short}</span>
                <span>{t.month_short}</span>
                <span>{t.year_short}</span>
              </div>
            </div>
            <p className="el-desc mt-6 max-w-md text-center text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
              {t.s4_desc}
            </p>
          </div>
        </div>

        <div className="absolute bottom-6 sm:bottom-8 inset-x-0 px-3 sm:px-8 z-30 flex items-center justify-between max-w-5xl mx-auto">
          <div className="text-xs font-bold tracking-widest uppercase text-slate-500 dark:text-slate-400 hidden sm:block">
            <span className="text-slate-900 dark:text-white">{`0${safeIdx + 1}`}</span> / 05
          </div>

          <div className="glass-card rounded-full px-1.5 sm:px-2.5 py-1.5 sm:py-2 flex items-center gap-1 sm:gap-2 shadow-xl mx-auto sm:mx-0 max-w-full overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={onPrevSlide}
              className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 rounded-full flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 transition-colors font-bold text-xs sm:text-sm"
              aria-label="Previous slide"
            >
              ←
            </button>

            <div className="flex items-center gap-0.5 sm:gap-1.5 px-0.5">
              {t.pill_labels.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => onJumpToSlide(i)}
                  className={
                    i === safeIdx
                      ? "px-2 sm:px-3 py-1.5 rounded-full text-[10px] sm:text-[11px] font-bold transition-all bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm whitespace-nowrap"
                      : "px-2 sm:px-2.5 py-1.5 rounded-full text-[10px] sm:text-[11px] font-bold transition-all text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white whitespace-nowrap"
                  }
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onNextSlide}
              className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 rounded-full flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 transition-colors font-bold text-xs sm:text-sm"
              aria-label="Next slide"
            >
              →
            </button>
          </div>

          <div className="text-[11px] font-semibold text-slate-400 hidden md:block">
            Scroll ↓
          </div>
        </div>
      </div>
    </section>
  );
}

export default ChoreographedShowcase;
