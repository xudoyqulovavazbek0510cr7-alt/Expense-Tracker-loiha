import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const SLIDE_MEDIA = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=80',
    gradient: 'from-slate-950/85 via-indigo-950/75 to-indigo-900/40',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80',
    gradient: 'from-slate-950/85 via-violet-950/75 to-purple-900/40',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=1400&q=80',
    gradient: 'from-slate-950/85 via-emerald-950/60 to-emerald-900/20',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80',
    gradient: 'from-slate-950/85 via-blue-950/75 to-cyan-900/40',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=1400&q=80',
    gradient: 'from-slate-950/85 via-fuchsia-950/75 to-pink-900/40',
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80',
    gradient: 'from-slate-950/85 via-slate-900/75 to-indigo-950/40',
  },
  {
    id: 7,
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1400&q=80',
    gradient: 'from-slate-950/85 via-amber-950/75 to-orange-900/40',
  },
];

const HeroBanner = ({ onNavigate }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [failedImages, setFailedImages] = useState({});
  const { t } = useLanguage();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDE_MEDIA.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + SLIDE_MEDIA.length) % SLIDE_MEDIA.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % SLIDE_MEDIA.length);
  };

  const currentMedia = SLIDE_MEDIA[currentIndex];
  const currentText = t.banner.slides[currentIndex] || t.banner.slides[0];

  return (
    <section className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl shadow-slate-900/10 border border-slate-200/60 bg-slate-900 min-h-[205px] sm:min-h-[235px] flex items-end">
      {!failedImages[currentMedia.id] && (
        <img
          src={currentMedia.image}
          alt={currentText.slogan}
          onError={() =>
            setFailedImages((prev) => ({ ...prev, [currentMedia.id]: true }))
          }
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
        />
      )}

      <div
        className={`absolute inset-0 bg-gradient-to-r ${currentMedia.gradient} transition-all duration-700`}
      />

      <button
        type="button"
        onClick={handlePrev}
        aria-label="Prev"
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 hover:bg-white/35 backdrop-blur-md border border-white/30 text-white flex items-center justify-center cursor-pointer transition-all"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={handleNext}
        aria-label="Next"
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 hover:bg-white/35 backdrop-blur-md border border-white/30 text-white flex items-center justify-center cursor-pointer transition-all"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="relative z-10 w-full p-5 sm:p-7 lg:p-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-xl space-y-2.5 px-8 sm:px-10">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[11px] font-semibold text-indigo-100">
            <Sparkles className="w-3 h-3 text-amber-300" />
            {currentText.badge} • {currentIndex + 1} / {SLIDE_MEDIA.length}
          </span>

          <h2 className="text-lg sm:text-2xl lg:text-[28px] font-extrabold text-white leading-tight tracking-tight">
            {currentText.slogan}
          </h2>

          <p className="text-xs sm:text-[13px] text-slate-200/90 max-w-lg">
            {currentText.description}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('add')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white text-xs sm:text-[13px] font-semibold shadow-lg shadow-indigo-500/30 transition-all"
            >
              {t.banner.addExpense}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('analytics')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white text-xs sm:text-[13px] font-semibold transition-all"
            >
              {t.banner.viewCharts}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 self-center md:self-end px-6 sm:px-0">
          {SLIDE_MEDIA.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Slide ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'w-8 bg-white'
                  : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
