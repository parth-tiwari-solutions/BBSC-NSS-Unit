import React, { useState } from 'react';
import { X, LogIn, UserPlus } from 'lucide-react';
import { AuthSession, UserRole } from '../types/nss';
import { OfficialNssLogo } from './KonarkEmblem';

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onLogin: (session: AuthSession) => void;
}

interface StoredAccount {
  email: string;
  password: string;
  role: UserRole;
  displayName: string;
  title: string;
  designation?: string;
}

const ACCOUNTS_STORAGE_KEY = 'nss_bbsc_portal_accounts_v1';

const DEFAULT_ACCOUNTS: StoredAccount[] = [
  {
    email: 'admin@bbsc.edu',
    password: 'Admin@123',
    role: 'administrator',
    displayName: 'Dr. Deepak Dhote',
    title: 'NSS Programme Officer',
    designation: 'Administrator',
  },
  {
    email: 'teacher@bbsc.edu',
    password: 'Teacher@123',
    role: 'teacher',
    displayName: 'Faculty Coordinator',
    title: 'NSS Faculty Member',
    designation: 'Teacher',
  },
  {
    email: 'student@bbsc.edu',
    password: 'Student@123',
    role: 'student',
    displayName: 'NSS Student Volunteer',
    title: 'Student Volunteer',
    designation: 'Volunteer',
  },
];

function loadAccounts(): StoredAccount[] {
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (!raw) return DEFAULT_ACCOUNTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_ACCOUNTS;
  } catch {
    return DEFAULT_ACCOUNTS;
  }
}

export const LoginModal: React.FC<LoginModalProps> = ({ open, onClose, onLogin }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<'student' | 'teacher'>('student');
  const [error, setError] = useState('');

  if (!open) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const accounts = loadAccounts();
    const matched = accounts.find(
      (acc) =>
        acc.email.toLowerCase() === email.trim().toLowerCase() &&
        acc.password === password
    );

    if (!matched) {
      setError('Invalid email or password.');
      return;
    }

    onLogin({
      role: matched.role,
      displayName: matched.displayName,
      title: matched.title,
      designation: matched.designation,
    });
    setEmail('');
    setPassword('');
    onClose();
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = fullName.trim();

    if (!cleanName || !cleanEmail || !password) {
      setError('Please fill in all fields.');
      return;
    }

    const accounts = loadAccounts();
    if (accounts.some((acc) => acc.email.toLowerCase() === cleanEmail)) {
      setError('An account with this email already exists.');
      return;
    }

    const created: StoredAccount = {
      email: cleanEmail,
      password,
      role,
      displayName: cleanName,
      title: role === 'teacher' ? 'NSS Faculty Member' : 'NSS Student Volunteer',
      designation: role === 'teacher' ? 'Teacher' : 'Volunteer',
    };

    try {
      window.localStorage.setItem(
        ACCOUNTS_STORAGE_KEY,
        JSON.stringify([...accounts, created])
      );
    } catch {
      // Ignore storage errors
    }

    onLogin({
      role: created.role,
      displayName: created.displayName,
      title: created.title,
      designation: created.designation,
    });
    setFullName('');
    setEmail('');
    setPassword('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-md w-full p-6 space-y-5 shadow-xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b pb-3">
          <div className="flex items-center gap-2.5">
            <OfficialNssLogo size={34} showMotto={false} />
            <div>
              <h2 className="font-serif text-lg font-bold text-[#003399]">
                {mode === 'login' ? 'Portal Login' : 'Create Account'}
              </h2>
              <p className="text-xs text-slate-500">
                BBSC NSS Unit Portal
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toggle Login / Create Account */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
              mode === 'login'
                ? 'bg-white text-[#003399] shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
            }}
            className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
              mode === 'register'
                ? 'bg-white text-[#003399] shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Create Account
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        {mode === 'login' ? (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#003399] text-white text-sm font-semibold hover:bg-[#002266] transition-colors"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In</span>
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Role
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as 'student' | 'teacher')}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#003399] text-white text-sm font-semibold hover:bg-[#002266] transition-colors"
            >
              <UserPlus className="w-4 h-4" />
              <span>Create Account</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};