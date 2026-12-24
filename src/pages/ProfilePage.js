import { useState } from 'react';
import { Calendar, CheckCircle2, Lock, Mail, Save, ShieldCheck, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { formatCurrency, formatDateLabel } from '../utils/formatters';

const ProfilePage = ({ currentUser, onUpdateProfile, totalSummary, transactionsCount, goalsCount }) => {
  const { t } = useLanguage();
  const [fullName, setFullName] = useState(currentUser?.fullName || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [profileMsg, setProfileMsg] = useState('');
  const [passwordMsg, setPasswordMsg] = useState('');
  const [error, setError] = useState('');

  const userInitial = currentUser?.fullName?.trim()?.charAt(0)?.toUpperCase() || 'U';
  const joinedDate = currentUser?.createdAt
    ? formatDateLabel(currentUser.createdAt.split('T')[0])
    : '-';

  const handleProfileSave = (e) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setError(t.profilePage.fullName);
      return;
    }
    setError('');
    onUpdateProfile({ fullName: fullName.trim() });
    setProfileMsg(t.profilePage.saveBtn);
    setTimeout(() => setProfileMsg(''), 2500);
  };

  const handlePasswordSave = (e) => {
    e.preventDefault();
    if (currentPassword !== currentUser?.password) {
      setError(t.profilePage.currentPass);
      return;
    }
    if (newPassword.length < 6) {
      setError(t.profilePage.newPass);
      return;
    }
    if (newPassword !== confirmPassword) {
      setError(t.profilePage.confirmPass);
      return;
    }
    setError('');
    onUpdateProfile({ password: newPassword });
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPasswordMsg(t.profilePage.changePassBtn);
    setTimeout(() => setPasswordMsg(''), 2500);
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 rounded-3xl p-6 text-white shadow-lg flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/25 flex items-center justify-center text-2xl font-extrabold">
            {userInitial}
          </div>
          <div>
            <h3 className="text-xl font-bold">{currentUser?.fullName}</h3>
            <p className="text-xs sm:text-sm text-indigo-100 flex items-center gap-1.5 mt-0.5">
              <Mail className="w-3.5 h-3.5" />
              {currentUser?.email}
            </p>
            <p className="text-[11px] text-indigo-200 flex items-center gap-1.5 mt-1">
              <Calendar className="w-3.5 h-3.5" />
              {t.profilePage.joinedDate}: {joinedDate}
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 border border-white/20 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4 text-emerald-300" />
          {t.profilePage.activeUser}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm">
          <p className="text-xs text-slate-500">{t.profilePage.totalBalance}</p>
          <p
            className={`mt-1 text-lg font-bold ${
              totalSummary.balance >= 0 ? 'text-emerald-600' : 'text-rose-600'
            }`}
          >
            {formatCurrency(totalSummary.balance)}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm">
          <p className="text-xs text-slate-500">{t.profilePage.totalTx}</p>
          <p className="mt-1 text-lg font-bold text-slate-900">{transactionsCount}</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm">
          <p className="text-xs text-slate-500">{t.profilePage.goalsCount}</p>
          <p className="mt-1 text-lg font-bold text-indigo-600">{goalsCount}</p>
        </div>
      </div>

      {error && (
        <div className="px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm font-semibold text-rose-600">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-indigo-600" />
            <h4 className="text-base font-bold text-slate-900">{t.profilePage.personalInfo}</h4>
          </div>

          <form onSubmit={handleProfileSave} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.profilePage.fullName}
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.profilePage.email}
              </label>
              <input
                type="email"
                disabled
                value={currentUser?.email || ''}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 text-slate-500 cursor-not-allowed"
              />
            </div>

            {profileMsg && (
              <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                <CheckCircle2 className="w-4 h-4" />
                {profileMsg}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              <Save className="w-4 h-4" />
              {t.profilePage.saveBtn}
            </button>
          </form>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-indigo-600" />
            <h4 className="text-base font-bold text-slate-900">{t.profilePage.changePassTitle}</h4>
          </div>

          <form onSubmit={handlePasswordSave} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.profilePage.currentPass}
              </label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.profilePage.newPass}
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.profilePage.confirmPass}
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {passwordMsg && (
              <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                <CheckCircle2 className="w-4 h-4" />
                {passwordMsg}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              <Save className="w-4 h-4" />
              {t.profilePage.changePassBtn}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
