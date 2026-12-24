import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
  Wallet,
} from 'lucide-react';
import TermsModal from '../components/TermsModal';
import { loadUsers, saveUsers } from '../utils/storage';

const AuthPage = ({ onAuthSuccess, initialMode = 'login', onBack }) => {
  const [mode, setMode] = useState(initialMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [errors, setErrors] = useState({});
  const [shakeKey, setShakeKey] = useState(0);

  const clearError = (field) => {
    setErrors((prev) => {
      if (!prev[field]) {
        return prev;
      }
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setErrors({});
  };

  const getPasswordStrength = (value) => {
    let score = 0;
    if (value.length >= 6) score += 1;
    if (value.length >= 10) score += 1;
    if (/[A-Z]/.test(value) || /[0-9]/.test(value)) score += 1;
    if (/[^A-Za-z0-9]/.test(value)) score += 1;
    return score;
  };

  const strength = getPasswordStrength(password);
  const strengthLabels = ['', 'Zaif', 'O\'rtacha', 'Yaxshi', 'Kuchli'];
  const strengthColors = ['', 'bg-rose-500', 'bg-amber-500', 'bg-sky-500', 'bg-emerald-500'];

  const validate = () => {
    const nextErrors = {};
    const cleanEmail = email.trim().toLowerCase();

    if (mode === 'register' && fullName.trim().length < 2) {
      nextErrors.fullName = 'Ism-familiyangizni kiriting (kamida 2 ta belgi)';
    }

    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      nextErrors.email = 'To\'g\'ri email manzilini kiriting';
    }

    if (!password || password.length < 6) {
      nextErrors.password = 'Parol kamida 6 ta belgidan iborat bo\'lishi kerak';
    }

    if (mode === 'register') {
      if (confirmPassword !== password) {
        nextErrors.confirmPassword = 'Parollar mos kelmadi';
      }
      if (!acceptedTerms) {
        nextErrors.acceptedTerms = 'Davom etish uchun shartlar va roziliklarni tasdiqlang';
      }
    }

    setErrors(nextErrors);
    const ok = Object.keys(nextErrors).length === 0;
    if (!ok) {
      setShakeKey((prev) => prev + 1);
    }
    return ok;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    const users = loadUsers();

    if (mode === 'login') {
      const found = users.find(
        (u) => u.email.toLowerCase() === cleanEmail && u.password === password
      );
      if (!found) {
        setErrors({ form: 'Email yoki parol noto\'g\'ri. Avval ro\'yxatdan o\'tganingizni tekshiring.' });
        setShakeKey((prev) => prev + 1);
        return;
      }
      onAuthSuccess(found);
      return;
    }

    const exists = users.some((u) => u.email.toLowerCase() === cleanEmail);
    if (exists) {
      setErrors({ email: 'Bu email bilan foydalanuvchi allaqachon ro\'yxatdan o\'tgan' });
      setShakeKey((prev) => prev + 1);
      return;
    }

    const newUser = {
      id: Date.now(),
      fullName: fullName.trim(),
      email: cleanEmail,
      password,
      role: 'user',
      acceptedTerms: true,
      createdAt: new Date().toISOString(),
    };

    saveUsers([newUser, ...users]);
    onAuthSuccess(newUser);
  };

  const inputBase = (hasError) =>
    `w-full pl-10 pr-10 py-2.5 text-sm rounded-xl border transition-all duration-200 outline-none focus:ring-2 ${
      hasError
        ? 'border-rose-500 bg-rose-50/60 dark:!bg-rose-950/30 dark:!border-rose-400/70 focus:ring-rose-500/20 text-slate-900 dark:text-white'
        : 'border-slate-200 dark:!border-white/15 bg-slate-50/80 dark:!bg-white/[0.06] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-indigo-500 dark:focus:!border-sky-400 focus:ring-indigo-500/20 focus:shadow-md focus:shadow-indigo-500/10'
    }`;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F4F7FB] dark:bg-[#070B14] flex items-center justify-center p-4 sm:p-6 transition-colors duration-300">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="animate-orb-drift absolute -top-24 -left-24 h-80 w-80 rounded-full bg-indigo-400/25 dark:bg-indigo-600/25 blur-[110px]" />
        <div className="animate-float-reverse absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-sky-400/25 dark:bg-sky-500/20 blur-[110px]" />
      </div>

      <div className="animate-auth-enter relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden shadow-2xl shadow-slate-900/10 dark:shadow-black/60 border border-white/80 dark:border-white/10 bg-white dark:bg-[#0E1528]">
        <div className="relative overflow-hidden lg:col-span-5 bg-gradient-to-br from-[#121A3A] via-[#261A5E] to-[#3B1F7A] p-7 sm:p-9 text-white flex flex-col justify-between gap-7">
          <div className="animate-float-slow pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sky-400/25 blur-3xl" />
          <div className="animate-float-reverse pointer-events-none absolute -left-12 -bottom-12 h-56 w-56 rounded-full bg-violet-400/30 blur-3xl" />

          <div className="relative flex items-center justify-between gap-3 animate-text-reveal">
            <div className="flex items-center gap-3 group">
              <div className="animate-glow-pulse w-10 h-10 rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center shadow-lg shadow-sky-500/30 group-hover:scale-105 transition-transform">
                <Wallet className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight text-white">Expense Tracker</h1>
                <p className="text-[11px] text-indigo-200/85">Shaxsiy moliya nazorati</p>
              </div>
            </div>
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 px-3 py-1.5 text-[11px] font-semibold text-white transition-all hover:-translate-x-0.5 lg:hidden"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Orqaga
              </button>
            )}
          </div>

          <div className="relative space-y-4 animate-text-reveal" style={{ animationDelay: '0.12s' }}>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-sky-100">
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              Foydalanuvchi kabineti
            </span>
            <h2 className="text-2xl sm:text-[28px] font-extrabold leading-tight text-white">
              Kirim va chiqimlaringizni aqlli boshqaring
            </h2>
            <p className="text-xs sm:text-sm text-indigo-100/80 leading-relaxed">
              Kunlik, oylik va yillik xarajatlaringizni kuzating, byudjet limitlarini belgilang va moliyaviy maqsadlaringizga erishing.
            </p>
          </div>

          <div className="relative space-y-2.5 text-xs text-indigo-100/90 animate-text-reveal" style={{ animationDelay: '0.24s' }}>
            <div className="flex items-center gap-2.5 rounded-2xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 px-3.5 py-2.5 transition-all duration-300 hover:translate-x-1">
              <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" />
              <span>Barcha ma'lumotlar xavfsiz localStorage da saqlanadi</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-2xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 px-3.5 py-2.5 transition-all duration-300 hover:translate-x-1">
              <ShieldCheck className="w-4 h-4 text-sky-300 shrink-0" />
              <span>Trading uslubidagi grafiklar va CSV / PNG eksport</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 lg:px-10 bg-white dark:!bg-[#0E1528] flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto space-y-5">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="hidden lg:inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-sky-300 transition-all hover:-translate-x-0.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Bosh sahifaga qaytish
              </button>
            )}

            <div className="relative grid grid-cols-2 p-1.5 bg-slate-100 dark:!bg-white/[0.06] border border-slate-200/70 dark:border-white/10 rounded-2xl">
              <div
                className={`pointer-events-none absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 shadow-md shadow-indigo-500/30 transition-transform duration-300 ease-out ${
                  mode === 'register' ? 'translate-x-[calc(100%+6px)]' : 'translate-x-0'
                }`}
              />
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`relative z-10 py-2.5 text-sm font-bold rounded-xl transition-colors duration-200 ${
                  mode === 'login'
                    ? 'text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Kirish
              </button>
              <button
                type="button"
                onClick={() => switchMode('register')}
                className={`relative z-10 py-2.5 text-sm font-bold rounded-xl transition-colors duration-200 ${
                  mode === 'register'
                    ? 'text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Ro'yxatdan o'tish
              </button>
            </div>

            <div key={`heading-${mode}`} className="animate-page-enter">
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {mode === 'login' ? 'Xush kelibsiz!' : 'Yangi hisob yaratish'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {mode === 'login'
                  ? 'Davom etish uchun email va parolingizni kiriting'
                  : 'Ma\'lumotlarni to\'ldiring va shartlarga rozilik bering'}
              </p>
            </div>

            <form
              key={`form-${mode}-${shakeKey}`}
              onSubmit={handleSubmit}
              noValidate
              className={`space-y-3.5 ${shakeKey > 0 && Object.keys(errors).length > 0 ? 'animate-auth-shake' : 'animate-page-enter'}`}
            >
              {errors.form && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-400/30 text-xs font-semibold text-rose-600 dark:text-rose-300">
                  {errors.form}
                </div>
              )}

              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Ism-familiya <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        clearError('fullName');
                      }}
                      placeholder="Masalan: Alisher Valiyev"
                      className={inputBase(Boolean(errors.fullName))}
                    />
                  </div>
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-semibold text-rose-500 dark:text-rose-300">
                      {errors.fullName}
                    </p>
                  )}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                  Email manzil <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearError('email');
                      clearError('form');
                    }}
                    placeholder="name@example.com"
                    className={inputBase(Boolean(errors.email))}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-xs font-semibold text-rose-500 dark:text-rose-300">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                  Parol <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      clearError('password');
                      clearError('form');
                    }}
                    placeholder="Kamida 6 ta belgi"
                    className={inputBase(Boolean(errors.password))}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
                    aria-label="Parolni ko'rsatish"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {mode === 'register' && password.length > 0 && (
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="flex-1 grid grid-cols-4 gap-1">
                      {[1, 2, 3, 4].map((level) => (
                        <div
                          key={level}
                          className={`h-1 rounded-full transition-all duration-300 ${
                            strength >= level
                              ? strengthColors[strength]
                              : 'bg-slate-200 dark:bg-white/10'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-300">
                      {strengthLabels[strength]}
                    </span>
                  </div>
                )}
                {errors.password && (
                  <p className="mt-1 text-xs font-semibold text-rose-500 dark:text-rose-300">
                    {errors.password}
                  </p>
                )}
              </div>

              {mode === 'register' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                      Parolni tasdiqlang <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => {
                          setConfirmPassword(e.target.value);
                          clearError('confirmPassword');
                        }}
                        placeholder="Parolni qayta kiriting"
                        className={inputBase(Boolean(errors.confirmPassword))}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
                        aria-label="Tasdiqlash parolini ko'rsatish"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    {errors.confirmPassword && (
                      <p className="mt-1 text-xs font-semibold text-rose-500 dark:text-rose-300">
                        {errors.confirmPassword}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="flex items-start gap-2.5 cursor-pointer select-none">
                      <span
                        role="checkbox"
                        aria-checked={acceptedTerms}
                        tabIndex={0}
                        onClick={() => {
                          setAcceptedTerms((prev) => !prev);
                          clearError('acceptedTerms');
                        }}
                        onKeyDown={(e) => {
                          if (e.key === ' ' || e.key === 'Enter') {
                            e.preventDefault();
                            setAcceptedTerms((prev) => !prev);
                            clearError('acceptedTerms');
                          }
                        }}
                        className={`mt-0.5 flex h-4.5 w-4.5 min-w-[18px] min-h-[18px] items-center justify-center rounded-md border transition-all duration-200 ${
                          acceptedTerms
                            ? 'bg-indigo-600 border-indigo-500 text-white shadow-sm shadow-indigo-500/40 scale-105'
                            : errors.acceptedTerms
                            ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/30'
                            : 'border-slate-300 dark:border-white/25 bg-white dark:bg-white/[0.06]'
                        }`}
                      >
                        {acceptedTerms && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                      <span className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        Men{' '}
                        <button
                          type="button"
                          onClick={() => setShowTermsModal(true)}
                          className="font-semibold text-indigo-600 dark:text-sky-300 hover:text-indigo-700 dark:hover:text-sky-200 underline"
                        >
                          foydalanish shartlari va roziliklar
                        </button>{' '}
                        bilan tanishdim hamda ularga roziman.
                      </span>
                    </label>
                    {errors.acceptedTerms && (
                      <p className="mt-1 text-xs font-semibold text-rose-500 dark:text-rose-300">
                        {errors.acceptedTerms}
                      </p>
                    )}
                  </div>
                </>
              )}

              <button
                type="submit"
                className="group relative overflow-hidden w-full py-3 px-4 bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-600 hover:from-indigo-500 hover:via-violet-500 hover:to-sky-500 text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 active:scale-[0.98] transition-all duration-200"
              >
                <span className="relative z-10">{mode === 'login' ? 'Tizimga kirish' : 'Ro\'yxatdan o\'tish'}</span>
                <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              </button>

              <p className="text-center text-xs text-slate-500 dark:text-slate-400 pt-1">
                {mode === 'login' ? 'Hisobingiz yo\'qmi?' : 'Allaqachon hisobingiz bormi?'}{' '}
                <button
                  type="button"
                  onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}
                  className="font-bold text-indigo-600 dark:text-sky-300 hover:underline"
                >
                  {mode === 'login' ? 'Ro\'yxatdan o\'ting' : 'Kirish'}
                </button>
              </p>
            </form>
          </div>
        </div>
      </div>

      {showTermsModal && (
        <TermsModal
          onAccept={() => {
            setAcceptedTerms(true);
            clearError('acceptedTerms');
          }}
          onClose={() => setShowTermsModal(false)}
        />
      )}
    </div>
  );
};

export default AuthPage;
