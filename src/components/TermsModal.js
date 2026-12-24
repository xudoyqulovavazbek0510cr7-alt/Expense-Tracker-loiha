import { CheckCircle2, FileText, X } from 'lucide-react';

const TermsModal = ({ onAccept, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Shartlar va roziliklar</h3>
              <p className="text-xs text-slate-500">Foydalanuvchi kelishuvi</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition-colors"
            aria-label="Yopish"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto pr-2 space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
            <p className="font-bold text-slate-800 mb-1">1. Ma'lumotlarni saqlash</p>
            <p>
              Siz kiritgan barcha kirim-chiqim yozuvlari, byudjet limitlari va jamg'arma maqsadlari qurilmangizdagi brauzer xotirasida (localStorage) saqlanadi.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
            <p className="font-bold text-slate-800 mb-1">2. Shaxsiy mas'uliyat</p>
            <p>
              Hisobingizga kirish parolini sir saqlash va kiritilgan moliyaviy ma'lumotlarning to'g'riligi uchun foydalanuvchi o'zi mas'uldir.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
            <p className="font-bold text-slate-800 mb-1">3. Maxfiylik va xavfsizlik</p>
            <p>
              Shaxsiy ma'lumotlaringiz uchinchi shaxslarga uzatilmaydi. Istalgan vaqtda Sozlamalar bo'limidan ma'lumotlarni CSV, PNG, JSON formatda yuklab olishingiz yoki o'chirishingiz mumkin.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
          >
            Yopish
          </button>
          <button
            type="button"
            onClick={() => {
              onAccept();
              onClose();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 rounded-xl shadow-sm transition-all"
          >
            <CheckCircle2 className="w-4 h-4" />
            Shartlarga roziman
          </button>
        </div>
      </div>
    </div>
  );
};

export default TermsModal;
