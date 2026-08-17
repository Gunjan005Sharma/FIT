import {
  User,
  Target,
  Settings,
  Bell,
  Globe,
  Sun,
  LogOut,
  ChevronRight,
  Calendar,
  TrendingUp,
  Award,
} from 'lucide-react';
import { trainers } from '@/data';

export default function Profile() {
  return (
    <div className="space-y-6 p-4 lg:p-8">
      <div className="animate-fade-up">
        <h1 className="font-display text-2xl font-bold text-ink-100 sm:text-3xl">Profile</h1>
        <p className="text-sm text-ink-400">Manage your account and preferences</p>
      </div>

      <div className="animate-fade-up overflow-hidden rounded-3xl border border-ink-700/40 bg-gradient-to-br from-ink-850 to-ink-800">
        <div className="relative h-32 overflow-hidden bg-gradient-to-r from-lime-600/20 via-lime-400/10 to-transparent">
          <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        </div>
        <div className="px-6 pb-6">
          <div className="-mt-12 mb-4 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-ink-700 to-ink-850 font-display text-3xl font-extrabold text-lime-600 ring-4 ring-ink-850">
                A
              </div>
              <div className="pb-2">
                <h2 className="font-display text-2xl font-bold text-ink-100">Alex Carter</h2>
                <p className="text-sm text-ink-400">Member since June 2026</p>
              </div>
            </div>
            <button className="btn-primary flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm">
              <Settings className="h-4 w-4" />
              Edit Profile
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-ink-700/40 pt-5">
            <div className="text-center">
              <p className="font-display text-2xl font-extrabold text-ink-100">47</p>
              <p className="text-xs text-ink-400">Workouts</p>
            </div>
            <div className="text-center">
              <p className="font-display text-2xl font-extrabold text-lime-600">12</p>
              <p className="text-xs text-ink-400">Day streak</p>
            </div>
            <div className="text-center">
              <p className="font-display text-2xl font-extrabold text-ember-500">8</p>
              <p className="text-xs text-ink-400">Badges</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="animate-fade-up rounded-3xl border border-ink-700/40 bg-ink-850 p-6">
          <div className="mb-5 flex items-center gap-2">
            <Target className="h-5 w-5 text-lime-600" />
            <h3 className="font-display text-lg font-bold text-ink-100">Fitness Goals</h3>
          </div>

          <div className="space-y-4">
            {[
              { label: 'Weekly Workouts', current: 5, target: 6, unit: 'sessions' },
              { label: 'Monthly Volume', current: 12840, target: 15000, unit: 'lbs' },
              { label: 'Body Weight Goal', current: 178, target: 175, unit: 'lbs' },
            ].map((goal) => {
              const pct = Math.min(Math.round((goal.current / goal.target) * 100), 100);
              return (
                <div key={goal.label}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium text-ink-200">{goal.label}</span>
                    <span className="text-ink-400">
                      {goal.current.toLocaleString()} / {goal.target.toLocaleString()} {goal.unit}
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-ink-600">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-lime-500 to-lime-400 transition-all duration-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="mt-1 text-right text-xs text-ink-500">{pct}%</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="animate-fade-up rounded-3xl border border-ink-700/40 bg-ink-850 p-6 animation-delay-200">
          <div className="mb-5 flex items-center gap-2">
            <User className="h-5 w-5 text-lime-600" />
            <h3 className="font-display text-lg font-bold text-ink-100">Body Stats</h3>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Height', value: "5'11", unit: 'ft' },
              { label: 'Weight', value: '178', unit: 'lbs' },
              { label: 'Body Fat', value: '14.2', unit: '%' },
              { label: 'Resting HR', value: '58', unit: 'bpm' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-ink-700/40 bg-ink-800 p-4"
              >
                <p className="text-xs text-ink-400">{stat.label}</p>
                <p className="mt-1 font-display text-xl font-bold text-ink-100">
                  {stat.value}
                  <span className="ml-1 text-sm font-medium text-ink-400">{stat.unit}</span>
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-2xl border border-lime-500/15 bg-lime-500/5 p-4">
            <TrendingUp className="h-5 w-5 shrink-0 text-lime-600" />
            <p className="text-xs text-ink-300">
              <span className="font-semibold text-lime-700">Down 6 lbs</span> since you started. Keep it up!
            </p>
          </div>
        </div>
      </div>

      <div className="animate-fade-up rounded-3xl border border-ink-700/40 bg-ink-850 p-6">
        <div className="mb-5 flex items-center gap-2">
          <Award className="h-5 w-5 text-lime-600" />
          <h3 className="font-display text-lg font-bold text-ink-100">Your Trainers</h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.map((t) => (
            <div
              key={t.name}
              className="card-hover overflow-hidden rounded-2xl border border-ink-700/40 bg-ink-800"
            >
              <div className="relative h-28 overflow-hidden">
                <img src={t.image} alt={t.name} className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-800 to-transparent" />
              </div>
              <div className="p-4">
                <p className="font-semibold text-ink-100">{t.name}</p>
                <p className="text-xs text-lime-600">{t.specialty}</p>
                <p className="mt-1 text-xs text-ink-400">{t.workouts} workouts</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="animate-fade-up rounded-3xl border border-ink-700/40 bg-ink-850 p-6">
        <h3 className="mb-4 font-display text-lg font-bold text-ink-100">Preferences</h3>
        <div className="space-y-1">
          {[
            { icon: Bell, label: 'Notifications', hint: 'Workout reminders and alerts' },
            { icon: Globe, label: 'Units', hint: 'Imperial (lbs, ft)' },
            { icon: Sun, label: 'Appearance', hint: 'Light mode' },
            { icon: Calendar, label: 'Schedule', hint: 'Mon — Sun' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className="flex w-full items-center gap-4 rounded-2xl p-4 text-left transition-colors hover:bg-ink-700/40"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-800">
                  <Icon className="h-5 w-5 text-ink-300" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-ink-100">{item.label}</p>
                  <p className="text-xs text-ink-400">{item.hint}</p>
                </div>
                <ChevronRight className="h-5 w-5 text-ink-500" />
              </button>
            );
          })}
        </div>

        <div className="mt-4 border-t border-ink-700/40 pt-4">
          <button className="flex w-full items-center gap-4 rounded-2xl p-4 text-left transition-colors hover:bg-coral-500/5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-coral-500/10">
              <LogOut className="h-5 w-5 text-coral-500" />
            </div>
            <p className="text-sm font-semibold text-coral-600">Sign Out</p>
          </button>
        </div>
      </div>
    </div>
  );
}
