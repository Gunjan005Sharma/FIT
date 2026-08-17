import { Clock, Flame, Dumbbell, ChevronRight } from 'lucide-react';
import type { Workout } from '@/data';

interface WorkoutCardProps {
  workout: Workout;
  onClick: () => void;
  index?: number;
}

const difficultyColors: Record<string, string> = {
  Beginner: 'text-lime-700 bg-lime-500/10 border-lime-500/20',
  Intermediate: 'text-ember-600 bg-ember-400/10 border-ember-400/20',
  Advanced: 'text-coral-600 bg-coral-400/10 border-coral-400/20',
};

const categoryColors: Record<string, string> = {
  Strength: 'text-lime-600',
  Cardio: 'text-sky-600',
  Mobility: 'text-violet-600',
  HIIT: 'text-coral-600',
  Yoga: 'text-teal-600',
};

export default function WorkoutCard({ workout, onClick, index = 0 }: WorkoutCardProps) {
  return (
    <button
      onClick={onClick}
      style={{ animationDelay: `${index * 60}ms` }}
      className="group card-hover animate-fade-up relative flex flex-col overflow-hidden rounded-2xl border border-ink-700/40 bg-ink-850 text-left"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={workout.image}
          alt={workout.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/30 to-transparent" />

        <div className="absolute left-3 top-3 flex gap-2">
          <span
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${difficultyColors[workout.difficulty]}`}
          >
            {workout.difficulty}
          </span>
        </div>

        <div className="absolute bottom-3 left-3 right-3">
          <span className={`text-xs font-semibold uppercase tracking-wider ${categoryColors[workout.category]}`}>
            {workout.category}
          </span>
          <h3 className="font-display text-lg font-bold text-white">{workout.title}</h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="mb-3 line-clamp-2 text-sm text-ink-400">{workout.description}</p>

        <div className="mt-auto flex items-center gap-4 text-xs text-ink-400">
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-ink-400" />
            {workout.duration} min
          </span>
          <span className="flex items-center gap-1.5">
            <Flame className="h-3.5 w-3.5 text-coral-500" />
            {workout.calories} kcal
          </span>
          <span className="flex items-center gap-1.5">
            <Dumbbell className="h-3.5 w-3.5 text-ink-400" />
            {workout.exercises.length} ex
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-ink-700/40 pt-3">
          <span className="text-xs font-medium text-ink-400">{workout.trainer}</span>
          <span className="flex items-center gap-1 text-xs font-semibold text-lime-600 transition-transform group-hover:translate-x-0.5">
            Start
            <ChevronRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </button>
  );
}
