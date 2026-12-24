import React from "react";

function KineticStatement({ t, kineticSectionRef, kineticTrackRef, chipRefs }) {
  return (
    <section
      id="kinetic-section"
      ref={kineticSectionRef}
      className="relative py-24 sm:py-36 overflow-hidden border-y border-slate-200/70 dark:border-slate-800/70"
    >
      <div
        ref={(el) => {
          chipRefs.current[0] = el;
        }}
        className="glass-card px-4 py-2 rounded-full text-xs font-bold text-emerald-600 dark:text-emerald-400 shadow-md absolute top-10 left-[10%] z-10"
      >
        +5 400 000 so'm
      </div>
      <div
        ref={(el) => {
          chipRefs.current[1] = el;
        }}
        className="glass-card px-4 py-2 rounded-full text-xs font-bold text-rose-500 shadow-md absolute bottom-12 left-[28%] z-10"
      >
        -$45.00 • Kafe
      </div>
      <div
        ref={(el) => {
          chipRefs.current[2] = el;
        }}
        className="glass-card px-4 py-2 rounded-full text-xs font-bold text-sky-600 dark:text-sky-400 shadow-md absolute top-14 right-[15%] z-10"
      >
        ₽12 500 • O'tkazma
      </div>
      <div
        ref={(el) => {
          chipRefs.current[3] = el;
        }}
        className="glass-card px-4 py-2 rounded-full text-xs font-bold text-amber-600 dark:text-amber-400 shadow-md absolute bottom-10 right-[12%] z-10"
      >
        🎯 Maqsad: 82%
      </div>

      <div ref={kineticTrackRef} className="whitespace-nowrap will-change-transform">
        <h2 className="font-serif italic font-medium text-4xl sm:text-6xl lg:text-7xl text-slate-800 dark:text-slate-100 tracking-tight px-8">
          {t.kinetic_text}
        </h2>
      </div>
    </section>
  );
}

export default KineticStatement;
