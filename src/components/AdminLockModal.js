import { useEffect, useState } from 'react';
import { Eye, EyeOff, Lock, ShieldAlert, ShieldCheck, X } from 'lucide-react';

const MAX_ATTEMPTS = 5;
const LOCK_SECONDS = 30;

const hashPassword = async (value) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(value);
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
};

const AdminLockModal = ({ onUnlock, onClose }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [lockedFor, setLockedFor] = useState(0);
  const [shakeKey, setShakeKey] = useState(0);
  const [checking, setChecking] = useState(false);

  const expectedHash = (process.env.REACT_APP_ADMIN_PASS_HASH || '').trim().toLowerCase();
  const isConfigured = expectedHash.length === 64;

  useEffect(() => {
    if (lockedFor <= 0) return undefined;
    const timer = setInterval(() => {
      setLockedFor((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [lockedFor]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isConfigured || lockedFor > 0 || checking) return;

    if (!password.trim()) {
      setError('Admin parolini kiriting');
      setShakeKey((prev) => prev + 1);
      return;
    }

    setChecking(true);
    try {
      const enteredHash = await hashPassword(password);
      if (enteredHash === expectedHash) {
        setError('');
        setPassword('');
        onUnlock();
      } else {
        const nextAttempts = attempts + 1;
        setAttempts(nextAttempts);
        setShakeKey((prev) => prev + 1);
        if (nextAttempts >= MAX_ATTEMPTS) {
          setLockedFor(LOCK_SECONDS);
          setAttempts(0);
          setError(`Juda ko‘p xato urinish! ${LOCK_SECONDS} soniyadan keyin urinib ko‘ring.`);
        } else {
          setError(`Parol noto‘g‘ri! (${MAX_ATTEMPTS - nextAttempts} ta urinish qoldi)`);
        }
      }
    } catch {
      setError('Tekshirishda xatolik yuz berdi');
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4">
      <div
        key={shakeKey}
        className={`w-full max-w-sm rounded-3xl bg-white dark:bg-[#0E1528] border border-slate-200 dark:border-white/10 shadow-2xl p-6 space-y-5 ${
          shakeKey > 0 ? 'animate-auth-shake' : 'animate-auth-enter'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center shadow-lg shadow-indigo-500/30">
              {isConfigured ? (
                <ShieldCheck className="w-5 h-5" />
              ) : (
                <ShieldAlert className="w-5 h-5" />
              )}
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Admin Panel himoyasi
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Kirish uchun maxfiy parolni kiriting
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!isConfigured ? (
          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-400/30 text-xs text-amber-800 dark:text-amber-200 space-y-2 leading-relaxed">
            <p className="font-bold">Admin paroli hali sozlanmagan!</p>
            <p>
              Xavfsizlik uchun parol kod ichida saqlanmaydi. Vercel sozlamalariga{' '}
              <code className="px-1.5 py-0.5 rounded bg-amber-200/70 dark:bg-black/30 font-mono text-[11px]">
                REACT_APP_ADMIN_PASS_HASH
              </code>{' '}
              (SHA-256) ni qo‘shib qayta deploy qiling.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-400/30 text-xs font-semibold text-rose-600 dark:text-rose-300">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Maxfiy parol
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  disabled={lockedFor > 0}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  autoFocus
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/[0.06] text-slate-900 dark:text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                  aria-label="Parolni ko'rsatish"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={lockedFor > 0 || checking}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 text-white text-sm font-bold shadow-lg shadow-indigo-500/30 transition-all"
            >
              {lockedFor > 0
                ? `Bloklandi (${lockedFor}s)`
                : checking
                ? 'Tekshirilmoqda...'
                : 'Kirish'}
            </button>
          </form>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2 rounded-xl bg-slate-100 dark:bg-white/[0.06] hover:bg-slate-200 dark:hover:bg-white/10 text-xs font-semibold text-slate-600 dark:text-slate-300 transition-colors"
        >
          Bekor qilish
        </button>
      </div>
    </div>
  );
};

export default AdminLockModal;
