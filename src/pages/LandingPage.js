import React, { useEffect, useRef, useState } from "react";
import { LANDING_I18N } from "../constants/landingData";
import LandingNavbar from "../components/landing/LandingNavbar";
import HeroStack from "../components/landing/HeroStack";
import KineticStatement from "../components/landing/KineticStatement";
import InteractiveGallery from "../components/landing/InteractiveGallery";
import ChoreographedShowcase from "../components/landing/ChoreographedShowcase";
import PanoramicEcosystem from "../components/landing/PanoramicEcosystem";
import LandingFooter from "../components/landing/LandingFooter";

function LandingPage({ language, onLanguageChange, theme, onToggleTheme, onOpenAuth }) {
  const [activeSlide, setActiveSlide] = useState(0);

  const rootRef = useRef(null);
  const heroSectionRef = useRef(null);
  const heroBgWordRef = useRef(null);
  const heroIntroCopyRef = useRef(null);
  const heroBottomCtaRef = useRef(null);
  const layerRefs = useRef([]);
  const calloutRefs = useRef([]);

  const kineticSectionRef = useRef(null);
  const kineticTrackRef = useRef(null);
  const chipRefs = useRef([]);

  const showcaseSectionRef = useRef(null);
  const showcaseStickyRef = useRef(null);
  const slideRefs = useRef([]);
  const activeSlideRef = useRef(0);

  const t = LANDING_I18N[language] || LANDING_I18N.uz;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    root.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let smoothScrollY = window.scrollY;
    let rafId = 0;

    const loop = () => {
      smoothScrollY += (window.scrollY - smoothScrollY) * 0.1;

      const heroEl = heroSectionRef.current;
      if (heroEl) {
        const heroHeight = Math.max(1, heroEl.offsetHeight - window.innerHeight);
        const heroProgress = Math.max(0, Math.min(1, smoothScrollY / heroHeight));
        const fadeOut = Math.max(0, 1 - heroProgress * 3.5);

        if (heroIntroCopyRef.current) {
          heroIntroCopyRef.current.style.opacity = String(fadeOut);
        }
        if (heroBottomCtaRef.current) {
          heroBottomCtaRef.current.style.opacity = String(fadeOut);
          heroBottomCtaRef.current.style.pointerEvents = fadeOut < 0.1 ? "none" : "auto";
        }
        if (heroBgWordRef.current) {
          heroBgWordRef.current.style.transform = `translateY(calc(-50% + ${heroProgress * 60}px)) scale(${1 + heroProgress * 0.08})`;
        }

        const spread = window.innerWidth < 640 ? 58 : 78;
        const rotX = 52 - heroProgress * 22;
        const rotZ = -18 + heroProgress * 10;

        layerRefs.current.forEach((layer, i) => {
          if (!layer) return;
          const offsetIndex = i - 2;
          const yCompact = offsetIndex * 10;
          const yExploded = offsetIndex * spread;
          const currentY = yCompact + (yExploded - yCompact) * heroProgress;
          const scale = 1 - Math.abs(offsetIndex) * 0.015;
          layer.style.transform = `translate3d(0, ${currentY}px, ${(4 - i) * 18}px) rotateX(${rotX}deg) rotateZ(${rotZ}deg) scale(${scale})`;
        });

        calloutRefs.current.forEach((c, i) => {
          if (!c) return;
          const show = heroProgress > 0.25 + i * 0.1;
          c.style.opacity = show ? "1" : "0";
          c.style.transform = show ? "translateX(0)" : `translateX(${i % 2 === 0 ? 18 : -18}px)`;
        });
      }

      const kineticEl = kineticSectionRef.current;
      const trackEl = kineticTrackRef.current;
      if (kineticEl && trackEl) {
        const kRect = kineticEl.getBoundingClientRect();
        const kProg = (window.innerHeight - kRect.top) / (window.innerHeight + kRect.height);
        const shiftX = (0.5 - kProg) * 320;
        trackEl.style.transform = `translate3d(${shiftX}px, 0, 0)`;

        const [c1, c2, c3, c4] = chipRefs.current;
        if (c1) c1.style.transform = `translate3d(${shiftX * 0.35}px, ${-kProg * 18}px, 0)`;
        if (c2) c2.style.transform = `translate3d(${-shiftX * 0.3}px, ${kProg * 16}px, 0)`;
        if (c3) c3.style.transform = `translate3d(${-shiftX * 0.4}px, ${-kProg * 14}px, 0)`;
        if (c4) c4.style.transform = `translate3d(${shiftX * 0.25}px, ${kProg * 20}px, 0)`;
      }

      const showcaseEl = showcaseSectionRef.current;
      if (showcaseEl) {
        const sTop = showcaseEl.offsetTop;
        const sScrollable = Math.max(1, showcaseEl.offsetHeight - window.innerHeight);
        const sProg = Math.max(0, Math.min(0.999, (smoothScrollY - sTop) / sScrollable));
        const bandIdx = Math.min(4, Math.floor(sProg * 5));

        if (bandIdx !== activeSlideRef.current) {
          activeSlideRef.current = bandIdx;
          setActiveSlide(bandIdx);
        }

        const localProg = sProg * 5 - bandIdx;
        const activeEl = slideRefs.current[bandIdx];
        if (activeEl) {
          const driftPx = (0.5 - localProg) * 36;
          activeEl.style.setProperty("--word-drift", `${driftPx}px`);
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const jumpToSlide = (idx) => {
    const showcaseEl = showcaseSectionRef.current;
    if (!showcaseEl) return;
    const clamped = Math.max(0, Math.min(4, idx));
    const maxScroll = Math.max(1, showcaseEl.offsetHeight - window.innerHeight);
    const targetY = showcaseEl.offsetTop + ((clamped + 0.5) / 5) * maxScroll;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-[#F4F7FB] dark:bg-[#070B14] text-slate-900 dark:text-slate-100 font-sans antialiased selection:bg-sky-500 selection:text-white transition-colors duration-500"
    >
      <LandingNavbar
        t={t}
        language={language}
        onLanguageChange={onLanguageChange}
        theme={theme}
        onToggleTheme={onToggleTheme}
        onOpenAuth={onOpenAuth}
      />

      <HeroStack
        t={t}
        heroSectionRef={heroSectionRef}
        heroBgWordRef={heroBgWordRef}
        heroIntroCopyRef={heroIntroCopyRef}
        heroBottomCtaRef={heroBottomCtaRef}
        layerRefs={layerRefs}
        calloutRefs={calloutRefs}
        onOpenAuth={onOpenAuth}
      />

      <KineticStatement
        t={t}
        kineticSectionRef={kineticSectionRef}
        kineticTrackRef={kineticTrackRef}
        chipRefs={chipRefs}
      />

      <InteractiveGallery t={t} />

      <section className="py-20 sm:py-28 px-4 text-center relative overflow-hidden">
        <div className="w-64 h-64 rounded-full bg-sky-400/20 blur-3xl mx-auto absolute inset-0 m-auto pointer-events-none" />
        <h2 className="reveal relative z-10 font-serif italic text-4xl sm:text-6xl font-medium text-slate-900 dark:text-white leading-tight">
          {t.chapter_title_1}
          <br />
          {t.chapter_title_2}
        </h2>
      </section>

      <ChoreographedShowcase
        t={t}
        theme={theme}
        activeSlide={activeSlide}
        showcaseSectionRef={showcaseSectionRef}
        showcaseStickyRef={showcaseStickyRef}
        slideRefs={slideRefs}
        onJumpToSlide={jumpToSlide}
        onPrevSlide={() => jumpToSlide(activeSlide - 1)}
        onNextSlide={() => jumpToSlide(activeSlide + 1)}
      />

      <PanoramicEcosystem
        t={t}
        onJumpToSlide={jumpToSlide}
        onOpenAuth={onOpenAuth}
      />

      <LandingFooter t={t} />
    </div>
  );
}

export default LandingPage;
