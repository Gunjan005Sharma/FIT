import {
  Flame,
  Dumbbell,
  Timer,
  Zap,
  TrendingUp,
  TrendingDown,
  Play,
  Calendar,
  ArrowRight,
  Trophy,
  Target,
} from 'lucide-react';
import type { Workout, StatCard, ActivityDay } from '@/data';
import WorkoutCard from '@/components/WorkoutCard';

interface DashboardProps {
  workouts: Workout[];
  stats: StatCard[];
  weeklyActivity: ActivityDay[];
  onSelectWorkout: (w: Workout) => void;
  onNavigate: (view: 'workouts' | 'progress') => void;
}

const iconMap: Record<string, typeof Flame> = {
  Flame,
  Dumbbell,
  Timer,
  Zap,
};

export default function Dashboard({
  workouts,
  stats,
  weeklyActivity,
  onSelectWorkout,
  onNavigate,
}: DashboardProps) {
  const maxMinutes = Math.max(...weeklyActivity.map((d) => d.minutes));
  const featured = workouts[0];
  const recommended = workouts.slice(1, 4);

  return (
    <div className="space-y-6 p-4 lg:p-8">
      <div className="animate-fade-up">
        <p className="text-sm font-medium text-lime-600">Good morning, Alex</p>
        <h1 className="font-display text-2xl font-bold text-ink-100 sm:text-3xl">
          Let's crush day 13
        </h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => {
          const Icon = iconMap[stat.icon] ?? Flame;
          return (
            <div
              key={stat.label}
              style={{ animationDelay: `${i * 80}ms` }}
              className="card-hover animate-fade-up rounded-2xl border border-ink-700/40 bg-ink-850 p-5"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-500/10">
                  <Icon className="h-5 w-5 text-lime-600" />
                </div>
                <span
                  className={`flex items-center gap-1 text-xs font-semibold ${
                    stat.trend === 'up' ? 'text-lime-600' : stat.trend === 'down' ? 'text-coral-500' : 'text-ink-400'
                  }`}
                >
                  {stat.trend === 'up' ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  {stat.delta}
                </span>
              </div>
              <p className="mb-1 font-display text-2xl font-extrabold text-ink-100">
                {stat.value}
                <span className="ml-1.5 text-sm font-medium text-ink-400">{stat.unit}</span>
              </p>
              <p className="text-xs text-ink-400">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div
          className="card-hover animate-fade-up overflow-hidden rounded-3xl border border-ink-700/40 bg-ink-850 animation-delay-200 lg:col-span-2"
        >
          <div className="relative h-64 overflow-hidden sm:h-72">
            <img
              src={featured.image}
              alt={featured.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="mb-2 flex items-center gap-2">
                <span className="flex items-center gap-1.5 rounded-lg bg-lime-500/15 px-2.5 py-1 text-xs font-semibold text-lime-700 ring-1 ring-lime-500/20">
                  <Calendar className="h-3 w-3" />
                  Today's Workout
                </span>
              </div>
              <h2 className="mb-1 font-display text-2xl font-bold text-white sm:text-3xl">
                {featured.title}
              </h2>
              <p className="mb-4 max-w-md text-sm text-ink-200">{featured.description}</p>
              <div className="flex items-center gap-4 text-sm text-ink-200">
                <span className="flex items-center gap-1.5">
                  <Timer className="h-4 w-4 text-lime-400" />
                  {featured.duration} min
                </span>
                <span className="flex items-center gap-1.5">
                  <Flame className="h-4 w-4 text-coral-400" />
                  {featured.calories} kcal
                </span>
                <span className="flex items-center gap-1.5">
                  <Dumbbell className="h-4 w-4 text-ink-100" />
                  {featured.exercises.length} exercises
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-ink-700 to-ink-850 text-sm font-bold text-lime-600">
                {featured.trainer.split(' ').map((n) => n[0]).join('')}
              </div>
              <div>
                <p className="text-sm font-semibold text-ink-100">{featured.trainer}</p>
                <p className="text-xs text-ink-400">Trainer</p>
              </div>
            </div>
            <button
              onClick={() => onSelectWorkout(featured)}
              className="btn-primary flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm"
            >
              <Play className="h-4 w-4" fill="currentColor" />
              Start Now
            </button>
          </div>
        </div>

        <div
          className="animate-fade-up rounded-3xl border border-ink-700/40 bg-ink-850 p-6 animation-delay-300"
        >
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-ember-500" />
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink-200">
                Weekly Activity
              </h3>
            </div>
          </div>

          <div className="flex items-end justify-between gap-2" style={{ height: '140px' }}>
            {weeklyActivity.map((day) => {
              const h = day.minutes > 0 ? Math.max((day.minutes / maxMinutes) * 100, 8) : 4;
              const isRest = day.minutes === 0;
              return (
                <div key={day.day} className="flex flex-1 flex-col items-center gap-2">
                  <div className="flex w-full flex-1 items-end justify-center">
                    <div
                      className={`w-full max-w-[28px] rounded-lg transition-all duration-500 hover:opacity-80 ${
                        isRest
                          ? 'bg-ink-600'
                          : 'bg-gradient-to-t from-lime-600 to-lime-400'
                      }`}
                      style={{ height: `${h}%` }}
                      title={`${day.minutes} min — ${day.label}`}
                    />
                  </div>
                  <span className="text-xs font-medium text-ink-400">{day.day}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-ink-700/40 pt-5">
            <div>
              <p className="font-display text-xl font-bold text-ink-100">187</p>
              <p className="text-xs text-ink-400">Active minutes</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-lime-600">5/7</p>
              <p className="text-xs text-ink-400">Days completed</p>
            </div>
          </div>
        </div>
      </div>

      <div className="animate-fade-up animation-delay-500">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="font-display text-xl font-bold text-ink-100">Recommended for you</h3>
            <p className="text-sm text-ink-400">Based on your recent activity</p>
          </div>
          <button
            onClick={() => onNavigate('workouts')}
            className="flex items-center gap-1 text-sm font-semibold text-lime-600 hover:text-lime-700"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recommended.map((w, i) => (
            <WorkoutCard key={w.id} workout={w} onClick={() => onSelectWorkout(w)} index={i} />
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="animate-fade-up rounded-3xl border border-ink-700/40 bg-ink-850 p-6 animation-delay-500">
          <div className="mb-4 flex items-center gap-2">
            <Target className="h-5 w-5 text-lime-600" />
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink-200">
              Recent Personal Records
            </h3>
          </div>
          <div className="space-y-3">
            {[
              { ex: 'Back Squat', val: '285 lbs', date: 'Aug 12' },
              { ex: 'Deadlift', val: '365 lbs', date: 'Aug 14' },
              { ex: 'Bench Press', val: '205 lbs', date: 'Aug 10' },
            ].map((pr) => (
              <div
                key={pr.ex}
                className="flex items-center justify-between rounded-xl border border-ink-700/40 bg-ink-800 p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-lime-500/10">
                    <Dumbbell className="h-4 w-4 text-lime-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink-100">{pr.ex}</p>
                    <p className="text-xs text-ink-400">{pr.date}</p>
                  </div>
                </div>
                <p className="font-display text-lg font-bold text-lime-600">{pr.val}</p>
              </div>
            ))}
          </div>
          <button
            onClick={() => onNavigate('progress')}
            className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border border-ink-700/40 bg-ink-800 py-3 text-sm font-semibold text-ink-200 transition-colors hover:bg-ink-700"
          >
            View all records
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="animate-fade-up rounded-3xl border border-ink-700/40 bg-ink-850 p-6 animation-delay-500">
          <div className="mb-4 flex items-center gap-2">
            <Trophy className="h-5 w-5 text-ember-500" />
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink-200">
              Achievements
            </h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { title: 'First Sweat', icon: '🥇', unlocked: true },
              { title: 'Week Warrior', icon: '⚔️', unlocked: true },
              { title: 'Heavy Hitter', icon: '🏋️', unlocked: true },
              { title: 'Consistency King', icon: '👑', unlocked: false },
              { title: 'Century Club', icon: '🏅', unlocked: false },
              { title: 'Iron Will', icon: '🛡️', unlocked: false },
            ].map((ach) => (
              <div
                key={ach.title}
                className={`flex flex-col items-center gap-2 rounded-2xl border p-4 text-center transition-all ${
                  ach.unlocked
                    ? 'border-ember-400/20 bg-ember-400/5'
                    : 'border-ink-700/40 bg-ink-800 opacity-40 grayscale'
                }`}
              >
                <span className="text-2xl">{ach.icon}</span>
                <span className="text-xs font-medium text-ink-200">{ach.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
