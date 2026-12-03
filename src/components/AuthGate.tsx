import React, { useState } from 'react';
import { Delete, KeyRound, Lock, Mail, ShieldCheck, UserCheck } from 'lucide-react';
import { useRuqaiya } from '../context/RuqaiyaContext';
import { ASSET_BOSS_AVATAR } from '../data/presets';

export const AuthGate: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state, updateState, notify, isPinLocked, unlockPin, resetPinViaEmail } = useRuqaiya();
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [emailInput, setEmailInput] = useState(state.owner.email);
  const [passwordInput, setPasswordInput] = useState('');
  const [pinEntry, setPinEntry] = useState('');

  if (!state.owner.isLoggedIn) {
    const handleGoogleLogin = () => {
      updateState(
        (prev) => ({
          ...prev,
          owner: {
            ...prev.owner,
            name: prev.owner.name || 'Rubel',
            username: prev.owner.username || '@rubelislam',
            email: prev.owner.email || 'boss@rubel.dev',
            avatarUrl: prev.owner.avatarUrl || ASSET_BOSS_AVATAR,
            isLoggedIn: true,
            loginMethod: 'google',
          },
        }),
        'Welcome Boss Rubel!'
      );
    };

    const handleEmailLogin = (e: React.FormEvent) => {
      e.preventDefault();
      if (!emailInput.trim()) return;
      updateState(
        (prev) => ({
          ...prev,
          owner: {
            ...prev.owner,
            email: emailInput.trim(),
            name: prev.owner.name || 'Rubel',
            username: prev.owner.username || '@rubelislam',
            isLoggedIn: true,
            loginMethod: 'email',
          },
        }),
        'Welcome Boss Rubel!'
      );
    };

    const handleGuestLogin = () => {
      updateState(
        (prev) => ({
          ...prev,
          owner: {
            ...prev.owner,
            name: 'Rubel',
            username: '@rubelislam',
            isLoggedIn: true,
            loginMethod: 'guest',
          },
        }),
        'Guest hisabe dhuklam Boss!'
      );
    };

    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-[#08070e] p-4 text-slate-100">
        <div className="grid w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-[#110f1d] shadow-2xl lg:grid-cols-2">
          {/* Portrait showcase */}
          <div className="relative flex min-h-[280px] flex-col justify-end overflow-hidden bg-gradient-to-br from-violet-950 via-[#150f29] to-slate-950 p-6 lg:min-h-[540px]">
            <img
              src={state.home.portraitUrl}
              alt={state.assistant.name}
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover object-top opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0914] via-[#0b0914]/45 to-transparent" />
            <div className="relative z-10 space-y-2">
              <p className="text-xs font-medium tracking-widest text-violet-300 uppercase">
                Ruqaiya Pro V23 · Version 5.0
              </p>
              <h1 className="font-display text-3xl font-bold tracking-tight text-white">
                RUQAIYA AI
              </h1>
              <p className="text-sm text-slate-200">
                {state.home.headlineLeft} — {state.home.headlineRight}
              </p>
            </div>
          </div>

          {/* Login actions */}
          <div className="flex flex-col justify-center p-6 sm:p-10">
            <div className="mb-6 space-y-1.5">
              <h2 className="font-display text-2xl font-bold text-white">
                Boss Rubel Sign In
              </h2>
              <p className="text-sm text-slate-400">
                Everything stays local on your device. Sign in once to unlock your workspace.
              </p>
            </div>

            {!showEmailForm ? (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="flex min-h-[48px] w-full items-center justify-center gap-3 rounded-xl bg-white px-4 text-sm font-semibold text-slate-950 transition-colors hover:bg-slate-100"
                >
                  <ShieldCheck className="h-4 w-4 text-violet-600" />
                  <span>Continue with Google</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowEmailForm(true)}
                  className="flex min-h-[48px] w-full items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/5 px-4 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  <Mail className="h-4 w-4 text-violet-300" />
                  <span>Continue with Email</span>
                </button>

                <button
                  type="button"
                  onClick={handleGuestLogin}
                  className="flex min-h-[48px] w-full items-center justify-center gap-3 rounded-xl border border-violet-500/30 bg-violet-600/15 px-4 text-sm font-medium text-violet-200 transition-colors hover:bg-violet-600/25"
                >
                  <UserCheck className="h-4 w-4" />
                  <span>Continue as Guest</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleEmailLogin} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Boss Email
                  </label>
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="boss@rubel.dev"
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-black/40 px-3.5 text-sm text-white focus:border-violet-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Enter password"
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-black/40 px-3.5 text-sm text-white focus:border-violet-400 focus:outline-none"
                  />
                </div>
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShowEmailForm(false)}
                    className="min-h-[44px] flex-1 rounded-xl border border-white/15 px-4 text-sm font-medium text-slate-300 hover:bg-white/5"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="min-h-[44px] flex-1 rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white hover:bg-violet-500"
                  >
                    Sign In
                  </button>
                </div>
              </form>
            )}

            <p className="mt-6 text-xs text-slate-500">
              Opens without external API keys · Offline Devil Brain always ready.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (isPinLocked) {
    const pushDigit = (d: string) => {
      if (pinEntry.length >= 4) return;
      const next = pinEntry + d;
      setPinEntry(next);
      if (next.length === 4) {
        const ok = unlockPin(next);
        if (!ok) {
          setTimeout(() => setPinEntry(''), 300);
        }
      }
    };

    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-[#08070e] p-6 text-slate-100">
        <div className="w-full max-w-xs space-y-6 rounded-3xl border border-white/10 bg-[#12101d] p-6 text-center shadow-2xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-600/20 text-violet-300">
            <Lock className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-white">Boss PIN Lock</h2>
            <p className="mt-1 text-xs text-slate-400">
              Enter 4-digit PIN to unlock {state.assistant.name}
            </p>
          </div>

          <div className="flex justify-center gap-3 py-2">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={`h-3.5 w-3.5 rounded-full border transition-colors ${
                  pinEntry.length > i
                    ? 'border-violet-400 bg-violet-400'
                    : 'border-white/25 bg-transparent'
                }`}
              />
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
              <button
                key={digit}
                type="button"
                onClick={() => pushDigit(digit)}
                className="min-h-[48px] rounded-xl border border-white/10 bg-white/5 font-mono text-lg font-semibold text-white hover:bg-white/15 active:scale-95"
              >
                {digit}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                resetPinViaEmail();
                notify('PIN reset via email!', 'success');
              }}
              className="flex min-h-[48px] items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xs font-medium text-violet-300 hover:bg-white/10"
            >
              <KeyRound className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => pushDigit('0')}
              className="min-h-[48px] rounded-xl border border-white/10 bg-white/5 font-mono text-lg font-semibold text-white hover:bg-white/15 active:scale-95"
            >
              0
            </button>
            <button
              type="button"
              onClick={() => setPinEntry((p) => p.slice(0, -1))}
              className="flex min-h-[48px] items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
              aria-label="Delete digit"
            >
              <Delete className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={resetPinViaEmail}
            className="text-xs font-medium text-violet-300 hover:underline"
          >
            Forgot PIN? Reset via {state.owner.email}
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
