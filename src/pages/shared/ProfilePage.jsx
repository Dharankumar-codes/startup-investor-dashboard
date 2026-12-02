import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FiUser, FiSave, FiMapPin, FiMail, FiCheckCircle } from 'react-icons/fi';
import Toast from '../../components/common/Toast';

export default function ProfilePage() {
  const { currentUser, updateProfile } = useAuth();
  const [toastMsg, setToastMsg] = useState('');

  const [name, setName] = useState(currentUser?.name || '');
  const [title, setTitle] = useState(currentUser?.title || '');
  const [location, setLocation] = useState(currentUser?.location || '');
  const [bio, setBio] = useState(currentUser?.bio || '');
  const [linkedin, setLinkedin] = useState(currentUser?.linkedin || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({ name, title, location, bio, linkedin });
    setToastMsg("Profile updated successfully!");
  };

  if (!currentUser) return null;

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-16">
      <Toast message={toastMsg} onClose={() => setToastMsg('')} />

      {/* Header */}
      <div className="pb-6 border-b border-slate-800">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-extrabold mb-2">
          <FiUser className="w-4 h-4" />
          <span>User Profile & Settings</span>
        </div>
        <h1 className="text-3xl font-black text-white tracking-tight">
          Manage Account Profile
        </h1>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6 text-xs">
        
        {/* Avatar & Role Header */}
        <div className="flex items-center gap-5 pb-6 border-b border-slate-800">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-20 h-20 rounded-2xl object-cover border-2 border-slate-700 shadow-xl"
          />
          <div>
            <h2 className="text-xl font-extrabold text-white">{currentUser.name}</h2>
            <span className="text-xs text-emerald-400 font-bold block">{currentUser.email}</span>
            <span className="inline-block mt-2 px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-extrabold uppercase tracking-wider">
              {currentUser.role} Role
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-bold text-slate-400 uppercase mb-1">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-400 uppercase mb-1">Title / Firm Name</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-bold text-slate-400 uppercase mb-1">Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-400 uppercase mb-1">LinkedIn Profile URL</label>
            <input
              type="url"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
            />
          </div>
        </div>

        <div>
          <label className="block font-bold text-slate-400 uppercase mb-1">Bio / Focus Statement</label>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-500/20"
          >
            <FiSave className="w-4 h-4" />
            <span>Save Profile Updates</span>
          </button>
        </div>

      </form>
    </div>
  );
}
