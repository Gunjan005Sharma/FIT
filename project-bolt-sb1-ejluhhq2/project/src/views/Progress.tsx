import {
  TrendingUp,
  Dumbbell,
  Timer,
  Flame,
  Trophy,
  Award,
  Calendar,
} from 'lucide-react';
import type { ProgressEntry, ActivityDay, Achievement } from '@/data';
import { personalRecords, achievements } from '@/data';

interface ProgressProps {
  progressData: ProgressEntry[];
  weeklyActivity: ActivityDay[];
  achievements: Achievement[];
}

const achievementIcons: Record<string, string> = {
  Trophy: '🏆',
  Sword: '⚔️',
  Dumbbell: '🏋️',
  Crown: '👑',
  Medal: '🏅',
  Shield: '🛡️',
};

export default function Progress({ progressData, weeklyActivity, achievements }: ProgressProps) {
  const maxVolume = Math.max(...progressData.map((d) => d.volume));
  const maxMinutes = Math.max(...weeklyActivity.map((d) => d.minutes));
  return (
    <div className="space-y-6 p-4 lg:p-8">
      <div className="animate-fade-up">
        <h1 className="font-display text-2xl font-bold text-ink-100 sm:text-3xl">Progress</h1>
        <p className="text-sm text-ink-400">Track your gains over time</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Workouts', value: '47', icon: Dumbbell, bg: 'bg-lime-500/10', text: 'text-lime-600' },
          { label: 'Total Time', value: '38h 22m', icon: Timer, bg: 'bg-sky-500/10', text: 'text-sky-600' },
          { label: 'Total Volume', value: '284k lbs', icon: TrendingUp, bg: 'bg-ember-400/10', text: 'text-ember-600' },
          { label: 'Calories Burned', value: '18.5k', icon: Flame, bg: 'bg-coral-400/10', text: 'text-coral-600' },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              style={{ animationDelay: `${i * 80}ms` }}
              className="card-hover animate-fade-up rounded-2xl border border-ink-700/40 bg-ink-850 p-5"
            >
              <div
                className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${stat.bg}`}
              >
                <Icon className={`h-5 w-5 ${stat.text}`} />
              </div>
              <p className="font-display text-2xl font-extrabold text-ink-100">{stat.value}</p>
              <p className="text-xs text-ink-400">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="animate-fade-up rounded-3xl border border-ink-700/40 bg-ink-850 p-6 lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-ink-100">Volume Progression</h3>
              <p className="text-sm text-ink-400">Total weight lifted per week (lbs)</p>
            </div>
            <span className="flex items-center gap-1.5 rounded-lg bg-lime-500/10 px-3 py-1.5 text-xs font-semibold text-lime-700">
              <TrendingUp className="h-3.5 w-3.5" />
              +56% over 6 weeks
            </span>
          </div>

          <div className="flex items-end justify-between gap-3" style={{ height: '220px' }}>
            {progressData.map((entry) => {
              const h = Math.max((entry.volume / maxVolume) * 100, 8);
              return (
                <div key={entry.week} className="flex flex-1 flex-col items-center gap-2">
                  <div className="group relative flex w-full flex-1 items-end justify-center">
                    <div
                      className="w-full max-w-[40px] rounded-t-xl bg-gradient-to-t from-lime-600/60 to-lime-400 transition-all duration-700 hover:from-lime-600 hover:to-lime-300"
                      style={{ height: `${h}%` }}
                    >
                      <div className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-ink-600 px-2 py-1 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                        {entry.volume.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-ink-400">{entry.week}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="animate-fade-up rounded-3xl border border-ink-700/40 bg-ink-850 p-6 animation-delay-200">
          <div className="mb-5 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-lime-600" />
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink-200">
              This Week
            </h3>
          </div>

          <div className="flex items-end justify-between gap-2" style={{ height: '160px' }}>
            {weeklyActivity.map((day) => {
              const h = day.minutes > 0 ? Math.max((day.minutes / maxMinutes) * 100, 8) : 4;
              const isRest = day.minutes === 0;
              return (
                <div key={day.day} className="flex flex-1 flex-col items-center gap-2">
                  <div className="flex w-full flex-1 items-end justify-center">
                    <div
                      className={`w-full max-w-[24px] rounded-lg transition-all duration-500 ${
                        isRest ? 'bg-ink-600' : 'bg-gradient-to-t from-ink-500 to-lime-400'
                      }`}
                      style={{ height: `${h}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-ink-400">{day.day}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-5 space-y-2 border-t border-ink-700/40 pt-4">
            {weeklyActivity
              .filter((d) => d.minutes > 0)
              .map((d) => (
                <div key={d.day} className="flex items-center justify-between text-xs">
                  <span className="font-medium text-ink-300">{d.day}</span>
                  <span className="text-ink-400">
                    {d.label} • {d.minutes} min
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="animate-fade-up rounded-3xl border border-ink-700/40 bg-ink-850 p-6">
          <div className="mb-5 flex items-center gap-2">
            <Trophy className="h-5 w-5 text-lime-600" />
            <h3 className="font-display text-lg font-bold text-ink-100">Personal Records</h3>
          </div>

          <div className="space-y-3">
            {personalRecords.map((pr) => (
              <div
                key={pr.exercise}
                className="flex items-center justify-between rounded-2xl border border-ink-700/40 bg-ink-800 p-4 transition-colors hover:border-lime-500/20"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime-500/10">
                    <Dumbbell className="h-5 w-5 text-lime-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-ink-100">{pr.exercise}</p>
                    <p className="text-xs text-ink-400">Set on {pr.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-display text-xl font-bold text-lime-600">{pr.weight}</p>
                  <p className="text-xs text-ink-400">{pr.unit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="animate-fade-up rounded-3xl border border-ink-700/40 bg-ink-850 p-6 animation-delay-200">
          <div className="mb-5 flex items-center gap-2">
            <Award className="h-5 w-5 text-ember-500" />
            <h3 className="font-display text-lg font-bold text-ink-100">Achievements</h3>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {achievements.map((ach) => (
              <div
                key={ach.id}
                className={`flex flex-col items-center gap-2 rounded-2xl border p-4 text-center transition-all ${
                  ach.unlocked
                    ? 'border-ember-400/20 bg-ember-400/5 card-hover'
                    : 'border-ink-700/40 bg-ink-800 opacity-40 grayscale'
                }`}
              >
                <span className="text-3xl">{achievementIcons[ach.icon] ?? '🏆'}</span>
                <span className="text-xs font-semibold text-ink-200">{ach.title}</span>
                <span className="text-[10px] text-ink-400">
                  {ach.unlocked && ach.date ? ach.date : 'Locked'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
