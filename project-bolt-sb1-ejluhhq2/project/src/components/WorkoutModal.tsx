import { useState } from 'react';
import {
  X,
  Clock,
  Flame,
  Dumbbell,
  Play,
  Target,
  Timer,
  CheckCircle2,
} from 'lucide-react';
import type { Workout } from '@/data';

interface WorkoutModalProps {
  workout: Workout | null;
  onClose: () => void;
}

export default function WorkoutModal({ workout, onClose }: WorkoutModalProps) {
  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState<Set<number>>(new Set());

  if (!workout) return null;

  const toggleComplete = (idx: number) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const progress = Math.round((completed.size / workout.exercises.length) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="absolute inset-0 bg-ink-500/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-ink-700/40 bg-ink-850 animate-scale-in">
        <div className="relative h-56 shrink-0 overflow-hidden">
          <img
            src={workout.image}
            alt={workout.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/40 to-transparent" />

          <button
            onClick={onClose}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl bg-ink-500/40 text-ink-100 backdrop-blur-md transition-colors hover:bg-ink-500/60"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6">
            <div className="mb-2 flex gap-2">
              <span className="rounded-lg bg-lime-500/15 px-2.5 py-1 text-xs font-semibold text-lime-700 ring-1 ring-lime-500/20">
                {workout.category}
              </span>
              <span className="rounded-lg bg-ink-700/60 px-2.5 py-1 text-xs font-semibold text-ink-100 ring-1 ring-ink-600/40">
                {workout.difficulty}
              </span>
            </div>
            <h2 className="font-display text-2xl font-bold text-white">{workout.title}</h2>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="mb-6 grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-ink-700/40 bg-ink-800 p-4 text-center">
              <Clock className="mx-auto mb-1.5 h-5 w-5 text-lime-600" />
              <p className="font-display text-lg font-bold text-ink-100">{workout.duration}</p>
              <p className="text-xs text-ink-400">minutes</p>
            </div>
            <div className="rounded-2xl border border-ink-700/40 bg-ink-800 p-4 text-center">
              <Flame className="mx-auto mb-1.5 h-5 w-5 text-coral-500" />
              <p className="font-display text-lg font-bold text-ink-100">{workout.calories}</p>
              <p className="text-xs text-ink-400">kcal</p>
            </div>
            <div className="rounded-2xl border border-ink-700/40 bg-ink-800 p-4 text-center">
              <Dumbbell className="mx-auto mb-1.5 h-5 w-5 text-ink-300" />
              <p className="font-display text-lg font-bold text-ink-100">{workout.exercises.length}</p>
              <p className="text-xs text-ink-400">exercises</p>
            </div>
          </div>

          <p className="mb-6 text-sm leading-relaxed text-ink-400">{workout.description}</p>

          <div className="mb-4 flex items-center gap-2">
            <Target className="h-4 w-4 text-lime-600" />
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink-200">
              Equipment Needed
            </h3>
          </div>
          <div className="mb-6 flex flex-wrap gap-2">
            {workout.equipment.map((eq) => (
              <span
                key={eq}
                className="rounded-lg border border-ink-700/40 bg-ink-800 px-3 py-1.5 text-xs font-medium text-ink-200"
              >
                {eq}
              </span>
            ))}
          </div>

          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Timer className="h-4 w-4 text-lime-600" />
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink-200">
                Exercises
              </h3>
            </div>
            {started && (
              <span className="text-xs font-semibold text-lime-600">
                {completed.size} / {workout.exercises.length} done
              </span>
            )}
          </div>

          {started && (
            <div className="mb-4 h-2 overflow-hidden rounded-full bg-ink-600">
              <div
                className="h-full rounded-full bg-gradient-to-r from-lime-400 to-lime-500 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}

          <div className="space-y-2">
            {workout.exercises.map((ex, idx) => {
              const done = completed.has(idx);
              return (
                <button
                  key={idx}
                  onClick={() => started && toggleComplete(idx)}
                  disabled={!started}
                  className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all ${
                    done
                      ? 'border-lime-500/30 bg-lime-500/5'
                      : 'border-ink-700/40 bg-ink-800 hover:border-ink-600/60'
                  } ${started ? 'cursor-pointer' : 'cursor-default'}`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors ${
                      done
                        ? 'bg-lime-500 text-white'
                        : 'bg-ink-600 text-ink-300'
                    }`}
                  >
                    {done ? <CheckCircle2 className="h-5 w-5" /> : idx + 1}
                  </div>
                  <div className="flex-1">
                    <p className={`font-semibold ${done ? 'text-lime-700' : 'text-ink-100'}`}>
                      {ex.name}
                    </p>
                    <p className="text-xs text-ink-400">{ex.muscle}</p>
                  </div>
                  <div className="flex gap-4 text-right">
                    <div>
                      <p className="text-xs text-ink-500">Sets</p>
                      <p className="text-sm font-semibold text-ink-200">{ex.sets}</p>
                    </div>
                    <div>
                      <p className="text-xs text-ink-500">Reps</p>
                      <p className="text-sm font-semibold text-ink-200">{ex.reps}</p>
                    </div>
                    <div className="hidden sm:block">
                      <p className="text-xs text-ink-500">Rest</p>
                      <p className="text-sm font-semibold text-ink-200">{ex.rest}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="shrink-0 border-t border-ink-700/40 p-4">
          {!started ? (
            <button
              onClick={() => setStarted(true)}
              className="btn-primary flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-base"
            >
              <Play className="h-5 w-5" fill="currentColor" />
              Start Workout
            </button>
          ) : completed.size === workout.exercises.length ? (
            <button
              onClick={onClose}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-lime-500/15 py-3.5 text-base font-semibold text-lime-700 ring-1 ring-lime-500/30 transition-colors hover:bg-lime-500/20"
            >
              <CheckCircle2 className="h-5 w-5" />
              Workout Complete — Finish
            </button>
          ) : (
            <button
              onClick={() => setStarted(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-ink-700/40 bg-ink-800 py-3.5 text-base font-semibold text-ink-200 transition-colors hover:bg-ink-700"
            >
              Pause Session
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
